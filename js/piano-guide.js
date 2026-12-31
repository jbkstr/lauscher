// =====================================================
// WERKZEUG: KLAVIATUR (#viewPianoGuide)
// Klavier-Pendant zum Gitarren-Griffbrett mit demselben Aufbau
// (Reiter → Bühne → Instrument → Parameter):
//   1. Akkorde & Umkehrungen (alle Griffbrett-Akkordtypen, Grundstellung bis
//      3. Umkehrung, Slash-Notation, Fingersatz rechte Hand, Akkord & Arpeggio),
//      nach einem Wechsel zwischen Dur und Moll „Vorher“ und „Jetzt“ mit markiertem Ton
//   2. Akkord finden (Tasten frei antippen → Live-Erkennung wie im Freien Spiel)
//   3. Tonleitern & Modi (Charaktertöne, Schrittformel, Auf-/Abwärts & Begleitakkord)
// Das Markup steht statisch in index.html. Nutzt FB_CHORD_QUALITIES & FB_SCALES
// (js/fretboard.js) sowie Notennamen, Mini-Notensystem & Akkordanalyse aus js/freeplay.js.
// =====================================================
"use strict";

const PG_MIN_MIDI = 48; // C3
const PG_MAX_MIDI = 76; // E5 (29 Tasten = 17 weiße Tasten: jede 9er-Umkehrung passt)
const PG_BLACK_PCS = new Set([1, 3, 6, 8, 10]);
const PG_WHITE_KEY_COUNT = 17;
const PG_REVERSE_MAX_NOTES = 7;
const PG_COMPARE_ENABLED = true;
const PG_COMPARE_QUALITIES = Object.freeze(["maj", "min"]);

const PG_ASCII_NOTES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

const PG_INTERVAL_LABELS = {
  0: "1",
  1: "♭2",
  2: "2",
  3: "♭3",
  4: "3",
  5: "4",
  6: "♭5",
  7: "5",
  8: "♯5",
  9: "6",
  10: "♭7",
  11: "7",
  13: "♭9",
  14: "9",
  15: "♯9"
};

let _pgPlayTimers = [];
let _pgBound = false;

function getPianoGuideState() {
  if (!state.pianoGuideState) {
    state.pianoGuideState = {
      tab: "chords",       // "chords" | "reverse" | "scales"
      rootPc: 0,           // 0..11
      rootLetter: null,    // Stammbuchstabe aus „Akkord finden“ (Des statt Cis), sonst nach getFreeplayRootLetter
      qualityId: "maj",    // ID aus FB_CHORD_QUALITIES
      inversion: 0,        // 0..3
      compare: null,       // { before, now }: Akkordtypen des letzten Wechsels zwischen Dur und Moll
      scaleId: "major",    // ID aus FB_SCALES
      labelMode: "notes",  // "notes" | "intervals" | "fingers"
      reverseMidis: []     // sortierte MIDI-Nummern
    };
  }
  const pg = state.pianoGuideState;
  if (!["chords", "scales", "reverse"].includes(pg.tab)) pg.tab = "chords";
  pg.rootPc = ((parseInt(pg.rootPc, 10) || 0) % 12 + 12) % 12;
  if (!["notes", "intervals", "fingers"].includes(pg.labelMode)) pg.labelMode = "notes";
  if (!Array.isArray(pg.reverseMidis)) pg.reverseMidis = [];
  return pg;
}

function pgText(key, fallback) {
  const txt = typeof getStaticI18nText === "function" ? getStaticI18nText(key) : null;
  return txt || fallback;
}

function clearPianoGuideTimers() {
  _pgPlayTimers.forEach(t => clearTimeout(t));
  _pgPlayTimers = [];
}

function stopPianoGuideSession() {
  clearPianoGuideTimers();
  if (typeof audioEngine !== "undefined" && typeof audioEngine.stopPlayback === "function") {
    audioEngine.stopPlayback();
  }
}

function pgMidiToAsciiNote(midi) {
  const pc = ((midi % 12) + 12) % 12;
  const oct = Math.floor(midi / 12) - 1;
  return `${PG_ASCII_NOTES[pc]}${oct}`;
}

function pgGetChordQualityDef(qualityId) {
  if (typeof FB_CHORD_QUALITIES !== "undefined") {
    return FB_CHORD_QUALITIES.find(q => q.id === qualityId) || FB_CHORD_QUALITIES[0];
  }
  return { id: "maj", btn: "Dur", btnEn: "Maj", suffix: "", intervals: [0, 4, 7], required: [0, 4, 7] };
}

function pgGetScaleDef(scaleId) {
  if (typeof FB_SCALES !== "undefined") {
    return FB_SCALES.find(s => s.id === scaleId) || FB_SCALES.find(s => s.id === "major") || FB_SCALES[0];
  }
  return { id: "major", de: "Dur (Ionisch)", en: "Major (Ionian)", intervals: [0, 2, 4, 5, 7, 9, 11], degrees: ["1", "2", "3", "4", "5", "6", "7"], charOffsets: [11], companion: "maj7", isMinor: false };
}

/**
 * Liefert die musikalisch sinnvoll geordneten Klavier-Intervalle (in Halbtönen ab Grundton),
 * z. B. 9er-Akkorde mit echter None (+14) statt Sekund-Cluster (+2).
 */
function getPianoOrderedIntervals(q) {
  if (!q) return [0, 4, 7];
  const map = {
    "add9":  [0, 4, 7, 14],
    "madd9": [0, 3, 7, 14],
    "9":     [0, 4, 7, 10, 14],
    "maj9":  [0, 4, 7, 11, 14],
    "m9":    [0, 3, 7, 10, 14],
    "7b9":   [0, 4, 7, 10, 13],
    "7s9":   [0, 4, 7, 10, 15],
    "69":    [0, 4, 7, 9, 14]
  };
  if (map[q.id]) return map[q.id].slice();
  return (q.intervals || [0, 4, 7]).slice().sort((a, b) => a - b);
}

function getPianoIntervalLabel(semitoneOffset, q) {
  if (q && q.id === "dim7" && semitoneOffset === 9) return "𝄫7";
  if (q && q.id === "aug" && semitoneOffset === 8) return "♯5";
  if (q && (q.id === "dim" || q.id === "m7b5" || q.id === "dim7") && semitoneOffset === 6) return "♭5";
  return PG_INTERVAL_LABELS[semitoneOffset] || PG_INTERVAL_LABELS[semitoneOffset % 12] || "";
}

function getPianoRightHandFingering(noteCount, inversionIdx) {
  if (noteCount === 2) return "1 – 5";
  if (noteCount === 3) {
    if (inversionIdx === 1) return "1 – 2 – 5";
    return "1 – 3 – 5";
  }
  if (noteCount === 4) {
    if (inversionIdx === 1) return "1 – 2 – 4 – 5";
    if (inversionIdx === 2) return "1 – 2 – 3 – 5";
    return "1 – 2 – 3 – 5";
  }
  return "1 – 2 – 3 – 4 – 5";
}

function getPianoInversionLabel(invIdx) {
  if (invIdx === 0) {
    return tr("Grundstellung", "Root Position", {
      fr: "État fondamental", es: "Posición fundamental", it: "Stato fondamentale", nl: "Grondligging", da: "Grundstilling", no: "Grunnstilling",
      pl: "Postać zasadnicza",
      cs: "Základní tvar", tr: "Kök pozisyonu", uk: "Основний вид",
      ur: "بنیادی پوزیشن", ar: "الوضع الأساسي", sv: "Grundläge", el: "Ευθεία κατάσταση", fi: "Perusmuoto", pt: "Estado fundamental", ja: "基本形", ko: "기본위치", hu: "Alaphelyzet"
    });
  }
  if (invIdx === 1) {
    return tr("1. Umkehrung", "1st Inversion", {
      fr: "1er renversement", es: "1.ª inversión", it: "1° rivolto", nl: "1e omkering", da: "1. omvending", no: "1. omvending",
      pl: "1. przewrót",
      cs: "1. obrat", tr: "1. Çevrim", uk: "1-ше обернення",
      ur: "پہلی الٹ پوزیشن", ar: "الانقلاب الأول", sv: "1:a omvändningen", el: "1η αναστροφή", fi: "1. käännös", pt: "1ª inversão", ja: "第1転回形", ko: "첫째자리바꿈", hu: "1. fordítás"
    });
  }
  if (invIdx === 2) {
    return tr("2. Umkehrung", "2nd Inversion", {
      fr: "2e renversement", es: "2.ª inversión", it: "2° rivolto", nl: "2e omkering", da: "2. omvending", no: "2. omvending",
      pl: "2. przewrót",
      cs: "2. obrat", tr: "2. Çevrim", uk: "2-ге обернення",
      ur: "دوسری الٹ پوزیشن", ar: "الانقلاب الثاني", sv: "2:a omvändningen", el: "2η αναστροφή", fi: "2. käännös", pt: "2ª inversão", ja: "第2転回形", ko: "둘째자리바꿈", hu: "2. fordítás"
    });
  }
  return tr("3. Umkehrung", "3rd Inversion", {
    fr: "3e renversement", es: "3.ª inversión", it: "3° rivolto", nl: "3e omkering", da: "3. omvending", no: "3. omvending",
    pl: "3. przewrót",
    cs: "3. obrat", tr: "3. Çevrim", uk: "3-тє обернення",
    ur: "تیسری الٹ پوزیشن", ar: "الانقلاب الثالث", sv: "3:e omvändningen", el: "3η αναστροφή", fi: "3. käännös", pt: "3ª inversão", ja: "第3転回形", ko: "셋째자리바꿈", hu: "3. fordítás"
  });
}

/**
 * Berechnet ein spielbares Klavier-Voicing für Grundton, Akkordtyp und Umkehrung (0..3)
 * garantiert innerhalb [PG_MIN_MIDI .. PG_MAX_MIDI].
 */
function computePianoChordVoicing(rootPc, qualityId, inversionIdx = 0, rootLetter = null) {
  const safeRoot = ((rootPc % 12) + 12) % 12;
  const q = pgGetChordQualityDef(qualityId);
  const ordered = getPianoOrderedIntervals(q);
  const maxInv = Math.min(3, Math.max(0, ordered.length - 1));
  const safeInv = Math.max(0, Math.min(maxInv, parseInt(inversionIdx, 10) || 0));

  // Basis-Voicing aufbauen:
  // Grundstellung nutzt echte geordnete Intervalle (z. B. +14 für None);
  // Umkehrungen platzieren die übrigen Akkordtöne in enger, einhändig greifbarer Lage über dem Basston.
  let notes;
  if (safeInv === 0) {
    notes = ordered.map(off => ({
      midi: PG_MIN_MIDI + safeRoot + off,
      offset: off
    }));
  } else {
    const bassOff = ordered[safeInv];
    const bassPcVal = (safeRoot + bassOff) % 12;
    let bassMidi = PG_MIN_MIDI + bassPcVal;
    // As/C eine Oktave höher: So liegt es direkt über As-Moll/Ces, nur die Terz unterscheidet beide
    if (q.id === "maj" && bassOff === 4 && bassMidi === PG_MIN_MIDI) bassMidi += 12;
    notes = ordered.map(off => {
      if (off === bassOff) return { midi: bassMidi, offset: off };
      const delta = ((off - bassOff) % 12 + 12) % 12 || 12;
      return { midi: bassMidi + delta, offset: off };
    }).sort((a, b) => a.midi - b.midi);
  }

  // Sicherstellen, dass alles sauber in [PG_MIN_MIDI .. PG_MAX_MIDI] liegt
  while (notes[notes.length - 1].midi > PG_MAX_MIDI && notes[0].midi - 12 >= PG_MIN_MIDI) {
    notes = notes.map(n => ({ ...n, midi: n.midi - 12 }));
  }
  while (notes[0].midi < PG_MIN_MIDI && notes[notes.length - 1].midi + 12 <= PG_MAX_MIDI) {
    notes = notes.map(n => ({ ...n, midi: n.midi + 12 }));
  }

  // Jeder Ton liegt auf dem Stammton seiner Stufe (♭7 über C = B, nie Ais). Schreibweise wie Griffbrett & Freies Spiel
  const roles = ordered.map(off => getPianoIntervalLabel(off, q));
  const letters = getFreeplayNoteLetters(safeRoot, getFreeplayRootLetter(safeRoot, ordered, roles, rootLetter), ordered, roles);
  const baseSymbol = `${formatFreeplayNote(safeRoot, letters)}${q.suffix || ""}`;
  const bassPc = ((notes[0].midi % 12) + 12) % 12;
  const bassLabel = formatFreeplayNote(bassPc, letters);
  const slashSymbol = bassPc !== safeRoot ? `${baseSymbol}/${bassLabel}` : baseSymbol;

  const tones = notes.map((n, idx) => {
    const pc = ((n.midi % 12) + 12) % 12;
    return {
      midi: n.midi,
      pc,
      offset: n.offset,
      noteName: formatFreeplayNote(pc, letters),
      intervalLabel: getPianoIntervalLabel(n.offset, q),
      isRoot: pc === safeRoot,
      isBass: idx === 0
    };
  });

  return {
    rootPc: safeRoot,
    quality: q,
    inversion: safeInv,
    maxInversion: maxInv,
    symbol: baseSymbol,
    slashSymbol,
    letters,
    bassPc,
    midis: tones.map(t => t.midi),
    tones,
    fingering: getPianoRightHandFingering(tones.length, safeInv)
  };
}

function computePianoScaleNotes(rootPc, scaleId, rootLetter = null) {
  const safeRoot = ((rootPc % 12) + 12) % 12;
  const scale = pgGetScaleDef(scaleId);
  const letters = getFreeplayNoteLetters(safeRoot, getFreeplayRootLetter(safeRoot, scale.intervals, scale.degrees, rootLetter), scale.intervals, scale.degrees);
  const baseMidi = PG_MIN_MIDI + safeRoot;
  const runMidis = [...scale.intervals, 12].map(off => baseMidi + off);

  const pcMap = new Map();
  scale.intervals.forEach((off, idx) => {
    const pc = (safeRoot + off) % 12;
    pcMap.set(pc, {
      pc,
      offset: off,
      degree: scale.degrees?.[idx] || String(idx + 1),
      noteName: formatFreeplayNote(pc, letters),
      isRoot: off === 0,
      isChar: Array.isArray(scale.charOffsets) && scale.charOffsets.includes(off)
    });
  });

  // Ganz-/Halbton-Schrittformel berechnen
  const stepTokens = [];
  const fullSteps = [...scale.intervals, 12];
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  // Schwedisch und Norwegisch: Halb- und Ganzton beginnen beide mit H (halvton/halvtone, helton/heltone), deshalb stehen dort Zahlen
  const [halfToken, wholeToken] = lang === "ja" ? ["半", "全"] : lang === "ko" ? ["반", "온"] : ["da", "sv", "no", "fi", "cs", "hu"].includes(lang) ? ["½", "1"]
    : lang === "pt" ? ["st", "T"] // semitom, tom
      : ["H", lang === "de" ? "G" : "W"];
  for (let i = 0; i < fullSteps.length - 1; i++) {
    const diff = fullSteps[i + 1] - fullSteps[i];
    if (diff === 1) stepTokens.push(halfToken);
    else if (diff === 2) stepTokens.push(wholeToken);
    else if (diff === 3) stepTokens.push("1½");
    else stepTokens.push(String(diff));
  }

  return {
    rootPc: safeRoot,
    rootLabel: formatFreeplayNote(safeRoot, letters),
    scale,
    letters,
    runMidis,
    pcMap,
    stepFormula: stepTokens.join(" – ")
  };
}

/**
 * Erkennt Akkorde & Umkehrungen (Slash-Akkorde) anhand beliebig angetippter MIDI-Tasten.
 */
function identifyPianoChordsFromMidis(selectedMidis) {
  if (!Array.isArray(selectedMidis) || selectedMidis.length < 2) return [];
  const sorted = [...new Set(selectedMidis)].sort((a, b) => a - b);
  const bassPc = ((sorted[0] % 12) + 12) % 12;
  const selectedPcs = [...new Set(sorted.map(m => ((m % 12) + 12) % 12))];
  if (selectedPcs.length < 2) return [];

  const qualities = typeof FB_CHORD_QUALITIES !== "undefined" ? FB_CHORD_QUALITIES : [];
  const candidates = [];

  for (let rootPc = 0; rootPc < 12; rootPc++) {
    if (!selectedPcs.includes(rootPc)) continue;
    const relSet = new Set(selectedPcs.map(pc => (pc - rootPc + 12) % 12));

    for (const q of qualities) {
      const qSet = new Set(q.intervals.map(x => x % 12));
      const req = (q.required || q.intervals).map(x => x % 12);

      // Alle gespielten Töne müssen zum Akkord gehören
      let extraCount = 0;
      relSet.forEach(r => { if (!qSet.has(r)) extraCount++; });
      if (extraCount > 0) continue;

      // Alle Pflicht-Intervalle müssen vorhanden sein
      const hasAllRequired = req.every(r => relSet.has(r));
      if (!hasAllRequired) continue;

      const missingCount = qSet.size - relSet.size;
      const isExact = missingCount === 0;
      const isRootInBass = rootPc === bassPc;

      // Umkehrungs-Index bestimmen
      const ordered = getPianoOrderedIntervals(q);
      const bassOffset = (bassPc - rootPc + 12) % 12;
      const invPos = ordered.findIndex(off => (off % 12) === bassOffset);
      const inversionIdx = invPos >= 0 ? Math.min(3, invPos) : 0;

      let score = 100;
      if (isExact) score += 25;
      else score -= missingCount * 14;
      if (isRootInBass) score += 18;
      // Einfachere, geläufigere Akkordtypen bei Gleichstand bevorzugen
      const qRank = qualities.indexOf(q);
      score -= qRank * 0.4;

      const spelling = getFreeplayChordSpelling(rootPc, q, bassPc);
      const slashSymbol = isRootInBass ? spelling.symbol : spelling.slashSymbol;
      const qLabel = typeof getFretboardQualityLabel === "function" ? getFretboardQualityLabel(q) : (q.de || q.suffix);

      candidates.push({
        score,
        rootPc,
        rootLetter: spelling.rootLetter,
        qualityId: q.id,
        bassPc,
        symbol: spelling.symbol,
        slashSymbol,
        qualityLabel: qLabel,
        isExact,
        isRootInBass,
        inversionIdx,
        inversionLabel: getPianoInversionLabel(inversionIdx)
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates.slice(0, 6);
}

// ---------- Dur und Moll vergleichen ----------

/** Neuer Akkordtyp. Zwischen Dur und Moll bleibt die Umkehrung stehen, damit sich nur die Terz ändert. */
function setPianoGuideQuality(pg, qualityId) {
  const isChange = qualityId !== pg.qualityId;
  if (PG_COMPARE_ENABLED && isChange && [pg.qualityId, qualityId].every(id => PG_COMPARE_QUALITIES.includes(id))) {
    pg.compare = { before: pg.qualityId, now: qualityId };
  } else {
    if (isChange) pg.compare = null;
    pg.inversion = 0;
  }
  pg.qualityId = qualityId;
}

/**
 * Beide Akkorde des Vergleichs, jedes Mal neu aus Grundton und Umkehrung berechnet. Sie unterscheiden sich nur in der Terz.
 * changed ist der geänderte Ton des Akkords, der gerade zu sehen ist.
 */
function getPianoGuideComparison(pg) {
  if (!pg.compare || pg.tab !== "chords") return null;
  const [before, now] = [pg.compare.before, pg.compare.now].map(id => computePianoChordVoicing(pg.rootPc, id, pg.inversion, pg.rootLetter));
  const third = voicing => voicing.tones.find(t => t.offset === 3 || t.offset === 4);
  const side = pg.qualityId === pg.compare.before ? "before" : "now";
  return { before, now, side, from: third(before), to: third(now), changed: third(side === "before" ? before : now) };
}

function renderPianoGuideComparison(comparison) {
  const btns = document.getElementById("pgCompareBtns");
  const text = document.getElementById("pgCompareText");
  if (!btns || !text) return;
  btns.classList.toggle("hidden", !comparison);
  if (!comparison) {
    text.textContent = "";
    return;
  }
  btns.setAttribute("aria-label", tr("Dur und Moll vergleichen", "Compare major and minor"));
  document.getElementById("pgCompareBeforeLabel").textContent = tr("Vorher:", "Before:");
  document.getElementById("pgCompareNowLabel").textContent = tr("Jetzt:", "Now:");
  document.getElementById("pgCompareBeforeChord").textContent = comparison.before.slashSymbol;
  document.getElementById("pgCompareNowChord").textContent = comparison.now.slashSymbol;
  btns.querySelectorAll("[data-pg-compare]").forEach(btn => {
    const active = btn.dataset.pgCompare === comparison.side;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  const name = offset => isolateKeyNameNote(comparison.now.tones.find(t => t.offset === offset).noteName);
  const sentence = tf("{from} wird zu {to}. {root} und {fifth} bleiben liegen.", "{from} becomes {to}. {root} and {fifth} stay the same.", {
    from: isolateKeyNameNote(comparison.from.noteName), to: isolateKeyNameNote(comparison.to.noteName), root: name(0), fifth: name(7)
  });
  // Nur bei neuem Inhalt schreiben, sonst sagen Bildschirmleser den Satz bei jedem Umschalten noch einmal
  if (text.textContent !== sentence) text.textContent = sentence;
}

/** Spielt den gewählten Akkord. Beim Wechsel zwischen Dur und Moll klingt der andere nicht mehr hinein. */
function playPianoGuideSelectedChord(pg) {
  if (pg.compare) audioEngine.stopPlayback();
  playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, false);
}

/** Über den Parametern kommt oder geht eine Zeile: Der gerade getippte Knopf bleibt unter dem Finger. */
function keepPianoGuideParamsInPlace(render) {
  const view = document.getElementById("viewPianoGuide");
  const card = document.getElementById("pgChordParamsCard");
  const before = card.getBoundingClientRect().top;
  render();
  const shift = card.getBoundingClientRect().top - before;
  if (shift) view.scrollTop += shift;
}

// ---------- Klang ----------

function playPianoGuideNote(midi, durSec = 1.0) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  const noteName = pgMidiToAsciiNote(midi);
  if (typeof audioEngine !== "undefined") {
    if (typeof audioEngine.playInstrumentSample === "function") {
      audioEngine.playInstrumentSample("piano", [noteName], durSec, 0, 0.92);
    } else if (typeof audioEngine.playStep === "function") {
      audioEngine.playStep([noteName], durSec, null, "melody");
    }
  }
  if (typeof markSessionActivity === "function") markSessionActivity();
  flashPianoGuideKey(midi, 260);
}

function playPianoGuideChord(midis, arpeggio = false) {
  if (!Array.isArray(midis) || !midis.length) return;
  clearPianoGuideTimers();
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (!arpeggio) {
    const names = midis.map(pgMidiToAsciiNote);
    if (typeof audioEngine !== "undefined") {
      if (typeof audioEngine.playInstrumentSample === "function") {
        audioEngine.playInstrumentSample("piano", names, 1.5, 16, 0.9);
      } else if (typeof audioEngine.playStep === "function") {
        audioEngine.playStep(names, 1.4, null, "cadence");
      }
    }
    if (typeof markSessionActivity === "function") markSessionActivity();
    midis.forEach(m => flashPianoGuideKey(m, 420));
    return;
  }
  midis.forEach((m, idx) => {
    _pgPlayTimers.push(setTimeout(() => {
      if (state.currentView !== "piano-guide") return;
      playPianoGuideNote(m, idx === midis.length - 1 ? 1.2 : 0.9);
    }, idx * 150));
  });
}

// Tonleiter auf- und wieder abwärts (Grundton oben nur einmal)
function playPianoGuideScale(runMidis) {
  if (!Array.isArray(runMidis) || !runMidis.length) return;
  clearPianoGuideTimers();
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  const seq = runMidis.concat(runMidis.slice(0, -1).reverse());
  seq.forEach((m, idx) => {
    _pgPlayTimers.push(setTimeout(() => {
      if (state.currentView !== "piano-guide") return;
      playPianoGuideNote(m, idx === seq.length - 1 ? 1.1 : 0.42);
    }, idx * 190));
  });
}

function flashPianoGuideKey(midi, ms = 260) {
  const el = document.querySelector(`#pgKeyboardHost [data-pg-midi="${midi}"]`);
  if (!el) return;
  el.classList.remove("is-pressed");
  void el.offsetWidth;
  el.classList.add("is-pressed");
  setTimeout(() => el.classList.remove("is-pressed"), ms);
}

// ---------- Ansicht ----------

/**
 * Baut die Klaviatur C3–E5 (17 weiße Tasten) im Stil des Freien Spiels.
 * keyMeta: Map midi → { role: "root" | "tone" | "char", label, isChanged }
 * Immer LTR (Klaviatur verläuft auch in RTL-Sprachen von tief links nach hoch rechts).
 */
function renderPianoGuideKeyboard(keyMeta, letters = FREEPLAY_ROOT_LETTERS) {
  const host = document.getElementById("pgKeyboardHost");
  if (!host) return;
  const whites = [];
  const blacks = [];
  let whiteIdx = 0;
  const blackWidthPct = (100 / PG_WHITE_KEY_COUNT) * 0.62;

  for (let midi = PG_MIN_MIDI; midi <= PG_MAX_MIDI; midi++) {
    const pc = midi % 12;
    const meta = keyMeta.get(midi) || null;
    const roleCls = meta
      ? (meta.role === "root" ? " is-active is-root-key" : (meta.role === "char" ? " is-active is-char-key" : " is-active"))
      : "";
    const mark = meta?.isChanged ? `<span class="pg-changed-mark" aria-hidden="true"></span>` : "";
    const noteName = formatFreeplayNote(midi, letters, true);
    const ariaName = meta ? nameWithVisibleText(meta.label, noteName) : noteName; // „♭3: Es3“ bei Stufen und Fingern

    if (!PG_BLACK_PCS.has(pc)) {
      const isC = pc === 0;
      const label = meta ? meta.label : (isC ? `C${Math.floor(midi / 12) - 1}` : "");
      whites.push(`
        <button type="button" class="freeplay-kb-white pg-key${isC ? " is-c-key" : ""}${roleCls}" data-pg-midi="${midi}" aria-label="${escapeHtml(ariaName)}" aria-pressed="${Boolean(meta)}">
          ${mark}${label ? `<span class="freeplay-kb-white-label${label.length > 4 ? " is-long" : ""}">${escapeHtml(label)}</span>` : ""}
        </button>`);
      whiteIdx++;
    } else {
      const label = meta ? meta.label : "";
      blacks.push(`
        <button type="button" class="freeplay-kb-black pg-key${roleCls}" data-pg-midi="${midi}" style="left:${((whiteIdx / PG_WHITE_KEY_COUNT) * 100).toFixed(3)}%;width:${blackWidthPct.toFixed(3)}%" aria-label="${escapeHtml(ariaName)}" aria-pressed="${Boolean(meta)}">
          ${mark}${label ? `<span class="freeplay-kb-black-label">${escapeHtml(label)}</span>` : ""}
        </button>`);
    }
  }

  host.innerHTML = `
    <div class="freeplay-kb pg-kb" role="group" aria-label="${escapeHtml(tr("Klaviatur C3 bis E5", "Piano keyboard C3 to E5", {
      fr: "Clavier de Do3 à Mi5", es: "Teclado de Do3 a Mi5", it: "Tastiera da Do3 a Mi5", nl: "Klavier C3 tot E5", da: "Klaviatur C3 til E5", no: "Klaviatur C3 til E5",
      pl: "Klawiatura od C3 do E5",
      cs: "Klaviatura C3 až E5", tr: "C3 – E5 Piyano Klavyesi", uk: "Клавіатура від C3 до E5",
      ur: "پیانو کی بورڈ C3 سے E5", ar: "لوحة مفاتيح البيانو من C3 إلى E5", sv: "Klaviatur C3 till E5", el: "Πλήκτρα πιάνου C3 έως E5", fi: "Koskettimisto C3–E5", pt: "Teclado de C3 a E5", ja: "ピアノの鍵盤 C3〜E5", ko: "건반 C3~E5", hu: "Billentyűzet C3-tól E5-ig"
    }))}">
      ${whites.join("")}
      ${blacks.join("")}
    </div>`;
}

function centerPianoGuideKeyboardOnMidis(midis) {
  const scroller = document.getElementById("pgKeyboardScroll");
  if (!scroller || !Array.isArray(midis) || !midis.length) return;
  if (scroller.scrollWidth <= scroller.clientWidth + 2) return;
  const sorted = midis.slice().sort((a, b) => a - b);
  const firstEl = scroller.querySelector(`[data-pg-midi="${sorted[0]}"]`);
  const lastEl = scroller.querySelector(`[data-pg-midi="${sorted[sorted.length - 1]}"]`);
  if (!firstEl || !lastEl) return;
  const left = Math.min(firstEl.offsetLeft, lastEl.offsetLeft);
  const right = Math.max(firstEl.offsetLeft + firstEl.offsetWidth, lastEl.offsetLeft + lastEl.offsetWidth);
  const target = Math.round((left + right) / 2 - scroller.clientWidth / 2);
  scroller.scrollTo({ left: Math.max(0, target), behavior: getScrollBehavior() });
}

function renderPianoGuideRootGrid(hostId, activePc, letters) {
  const host = document.getElementById(hostId);
  if (!host) return;
  host.innerHTML = Array.from({ length: 12 }, (_, pc) => {
    const active = pc === activePc;
    const label = formatFreeplayNote(pc, active ? letters : FREEPLAY_ROOT_LETTERS);
    return `<button type="button" class="fb-root-btn${active ? " active" : ""}" aria-pressed="${active}" data-pg-root="${pc}">${escapeHtml(isolateKeyNameNote(label))}</button>`;
  }).join("");
}

function renderPianoGuideQualityGrid(pg) {
  const host = document.getElementById("pgQualityGrid");
  if (!host || typeof FB_CHORD_QUALITIES === "undefined") return;
  host.innerHTML = FB_CHORD_QUALITIES.map(q => {
    const active = q.id === pg.qualityId;
    const lbl = q.id === "maj" ? tr(q.btn, q.btnEn) : q.btn;
    return `<button type="button" class="fb-quality-btn${active ? " active" : ""}" aria-pressed="${active}" data-pg-quality="${q.id}" aria-label="${escapeHtml(nameWithVisibleText(lbl, getFretboardQualityLabel(q) || lbl))}" title="${escapeHtml(getFretboardQualityLabel(q) || lbl)}">${escapeHtml(lbl)}</button>`;
  }).join("");
}

function renderPianoGuideScaleGrid(pg) {
  const host = document.getElementById("pgScaleTypeGrid");
  if (!host || typeof FB_SCALES === "undefined") return;
  host.innerHTML = FB_SCALES.map(sc => {
    const active = sc.id === pg.scaleId;
    return `
      <button type="button" class="fb-scale-btn${active ? " active" : ""}" aria-pressed="${active}" data-pg-scale="${sc.id}">
        <span class="fb-scale-btn-name">${escapeHtml(tr(sc.de, sc.en))}</span>
        <span class="fb-scale-btn-formula" dir="ltr">${escapeHtml(sc.degrees.join("–"))}</span>
      </button>`;
  }).join("");
}

function renderPianoGuideNotePills(items) {
  const row = document.getElementById("pgNotesRow");
  if (!row) return;
  if (!items.length) {
    row.innerHTML = `<span class="freeplay-notes-placeholder">${escapeHtml(tr("Noch keine Töne ausgewählt", "No notes selected yet"))}</span>`;
    return;
  }
  row.innerHTML = items.map(it => `
    <button type="button" class="freeplay-note-pill${it.isRoot ? " is-root" : ""}" data-pg-pill-midi="${it.midi}" dir="ltr">
      ${it.isChanged ? `<span class="pg-changed-mark" aria-hidden="true"></span>` : ""}<span>${escapeHtml(it.label)}</span>
      ${it.role ? `<span class="freeplay-note-pill-role">${escapeHtml(it.role)}</span>` : ""}
    </button>
  `).join("");
}

function setPianoGuideStage({ badge, badgeClass, title, sub }) {
  const badgeEl = document.getElementById("pgTypeBadge");
  if (badgeEl) {
    badgeEl.textContent = badge;
    badgeEl.className = `k-card-tag ${badgeClass}`;
  }
  const titleEl = document.getElementById("pgMainTitle");
  if (titleEl) titleEl.textContent = title;
  const subEl = document.getElementById("pgSubInfo");
  if (subEl) subEl.textContent = sub;
}

function setPianoGuideActions({ primary, secondary, primaryDisabled = false, secondaryDisabled = false, showClear = false }) {
  const pLbl = document.getElementById("pgPrimaryLabel");
  const sLbl = document.getElementById("pgSecondaryLabel");
  const pBtn = document.getElementById("pgPrimaryBtn");
  const sBtn = document.getElementById("pgSecondaryBtn");
  const cBtn = document.getElementById("pgClearBtn");
  if (pLbl) pLbl.textContent = primary;
  if (sLbl) sLbl.textContent = secondary;
  if (pBtn) pBtn.disabled = primaryDisabled;
  if (sBtn) sBtn.disabled = secondaryDisabled;
  if (cBtn) {
    cBtn.classList.toggle("hidden", !showClear);
    cBtn.disabled = !showClear;
  }
}

function renderPianoGuideChordsTab(pg) {
  const voicing = computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion, pg.rootLetter);
  pg.inversion = voicing.inversion;
  const qLabel = typeof getFretboardQualityLabel === "function" ? getFretboardQualityLabel(voicing.quality) : (voicing.quality.de || "");
  const fingers = voicing.fingering.split(" – ");
  const comparison = getPianoGuideComparison(pg);
  const changedMidi = comparison?.changed.midi ?? null;

  setPianoGuideStage({
    badge: voicing.inversion > 0 ? tr("Umkehrung", "Inversion") : tr("Akkord", "Chord"),
    badgeClass: voicing.inversion > 0 ? "tag-lilac" : "tag-peach",
    title: voicing.slashSymbol,
    sub: `${qLabel} • ${getPianoInversionLabel(voicing.inversion)}`
  });

  const keyMeta = new Map();
  voicing.tones.forEach((t, idx) => {
    const label = pg.labelMode === "intervals" ? t.intervalLabel
      : (pg.labelMode === "fingers" ? (fingers[idx] || "") : t.noteName);
    keyMeta.set(t.midi, { role: t.isRoot ? "root" : "tone", label, isChanged: t.midi === changedMidi });
  });
  renderPianoGuideKeyboard(keyMeta, voicing.letters);

  renderPianoGuideNotePills(voicing.tones.map(t => ({
    midi: t.midi,
    label: formatFreeplayNote(t.midi, voicing.letters, true),
    role: t.intervalLabel,
    isRoot: t.isRoot,
    isChanged: t.midi === changedMidi
  })));
  if (typeof renderFreeplayMiniStaff === "function") {
    renderFreeplayMiniStaff(voicing.midis, voicing.rootPc, voicing.letters, "pgStaffBox", { changedMidi });
  }
  renderPianoGuideComparison(comparison);

  setPianoGuideActions({
    primary: pgText("freeplay.playChord", "▶ Akkord"),
    secondary: pgText("freeplay.playArp", "↗ Arpeggio")
  });

  const readout = document.getElementById("pgFingerReadout");
  if (readout) {
    readout.classList.remove("hidden");
    readout.textContent = `${pgText("pg.rightHand", "Rechte Hand")}: ${fingers.join(" · ")}`;
  }

  const invHost = document.getElementById("pgInversionPills");
  if (invHost) {
    invHost.classList.remove("hidden");
    invHost.setAttribute("aria-label", tr("Umkehrungen", "Inversions"));
    invHost.innerHTML = Array.from({ length: voicing.maxInversion + 1 }, (_, i) => {
      const active = i === voicing.inversion;
      return `<button type="button" class="fb-voicing-pill${active ? " active" : ""}" aria-pressed="${active}" data-pg-inv="${i}">${escapeHtml(getPianoInversionLabel(i))}</button>`;
    }).join("");
  }

  return voicing.midis;
}

function renderPianoGuideReverseTab(pg) {
  const selected = pg.reverseMidis.slice().sort((a, b) => a - b);
  const analysis = typeof analyzeFreeplayMidis === "function" ? analyzeFreeplayMidis(selected) : null;

  if (!selected.length || !analysis) {
    setPianoGuideStage({
      badge: tr("Umkehrsuche", "Reverse Finder"),
      badgeClass: "tag-lilac",
      title: pgText("pg.emptyTitle", "Tippe Tasten an"),
      sub: pgText("pg.emptySub", "Wähle Töne auf der Klaviatur – hier erscheint live der erkannte Akkord.")
    });
  } else {
    setPianoGuideStage(analysis);
  }

  const roleByMidi = new Map((analysis?.noteRoles || []).map(n => [n.midi, n]));
  const keyMeta = new Map();
  selected.forEach(midi => {
    const info = roleByMidi.get(midi);
    const label = pg.labelMode === "intervals" ? (info?.role || "") : formatFreeplayNote(midi, analysis?.letters);
    keyMeta.set(midi, { role: info?.isRoot && selected.length >= 2 ? "root" : "tone", label });
  });
  renderPianoGuideKeyboard(keyMeta, analysis?.letters);

  renderPianoGuideNotePills((analysis?.noteRoles || []).map(n => ({ midi: n.midi, label: n.label, role: n.role, isRoot: n.isRoot })));
  if (typeof renderFreeplayMiniStaff === "function") {
    renderFreeplayMiniStaff(selected, analysis?.rootPc ?? null, analysis?.letters, "pgStaffBox");
  }

  // Erkannte Akkorde direkt im Akkord-Reiter (mit passender Umkehrung) öffnen
  const altRow = document.getElementById("pgAltRow");
  if (altRow) {
    const matches = selected.length >= 2 ? identifyPianoChordsFromMidis(selected).slice(0, 4) : [];
    if (matches.length) {
      altRow.classList.remove("hidden");
      altRow.innerHTML = `
        <span class="fb-alt-label">${escapeHtml(pgText("pg.openAsChord", "Im Akkord-Reiter öffnen:"))}</span>
        ${matches.map(m => `
          <button type="button" class="fb-alt-chip" dir="ltr" data-pg-jump-root="${m.rootPc}" data-pg-jump-letter="${m.rootLetter}" data-pg-jump-quality="${m.qualityId}" data-pg-jump-inv="${m.inversionIdx}">${escapeHtml(m.slashSymbol)} →</button>
        `).join("")}`;
    } else {
      altRow.classList.add("hidden");
      altRow.innerHTML = "";
    }
  }

  setPianoGuideActions({
    primary: pgText("freeplay.playChord", "▶ Akkord"),
    secondary: pgText("freeplay.playArp", "↗ Arpeggio"),
    primaryDisabled: selected.length === 0,
    secondaryDisabled: selected.length < 2,
    showClear: selected.length > 0
  });

  document.getElementById("pgFingerReadout")?.classList.add("hidden");
  const invHost = document.getElementById("pgInversionPills");
  if (invHost) {
    invHost.classList.add("hidden");
    invHost.innerHTML = "";
  }
  return selected.length ? selected : [60];
}

function renderPianoGuideScalesTab(pg) {
  const sc = computePianoScaleNotes(pg.rootPc, pg.scaleId, pg.rootLetter);
  const scaleName = tr(sc.scale.de, sc.scale.en);

  setPianoGuideStage({
    badge: tr("Tonleiter", "Scale"),
    badgeClass: "tag-sage",
    title: formatScaleTitle(sc.rootLabel, scaleName),
    sub: sc.stepFormula
  });

  // Ganze Klaviatur einfärben: Grundton, Charaktertöne, übrige Leitertöne
  const keyMeta = new Map();
  for (let midi = PG_MIN_MIDI; midi <= PG_MAX_MIDI; midi++) {
    const info = sc.pcMap.get(midi % 12);
    if (!info) continue;
    keyMeta.set(midi, {
      role: info.isRoot ? "root" : (info.isChar ? "char" : "tone"),
      label: pg.labelMode === "intervals" ? info.degree : info.noteName
    });
  }
  renderPianoGuideKeyboard(keyMeta, sc.letters);

  renderPianoGuideNotePills(sc.scale.intervals.map(off => {
    const info = sc.pcMap.get((sc.rootPc + off) % 12);
    return { midi: PG_MIN_MIDI + sc.rootPc + off, label: info.noteName, role: info.degree, isRoot: info.isRoot };
  }));
  if (typeof renderFreeplayMiniStaff === "function") {
    renderFreeplayMiniStaff(sc.runMidis, sc.rootPc, sc.letters, "pgStaffBox", {
      octaveShift: 12,
      forceTreble: true,
      spreadHorizontal: true
    });
  }

  setPianoGuideActions({
    primary: tr("▶ Tonleiter spielen", "▶ Play Scale"),
    secondary: tr("▶ Begleit-Akkord", "▶ Backing Chord")
  });

  document.getElementById("pgFingerReadout")?.classList.add("hidden");
  const invHost = document.getElementById("pgInversionPills");
  if (invHost) {
    invHost.classList.add("hidden");
    invHost.innerHTML = "";
  }
  return sc.runMidis;
}

function renderPianoGuideView(options = {}) {
  if (!document.getElementById("viewPianoGuide")) return;
  initPianoGuideEventListeners();
  const pg = getPianoGuideState();

  // Finger-Beschriftung gibt es nur bei Akkorden
  const effectiveMode = pg.tab !== "chords" && pg.labelMode === "fingers" ? "notes" : pg.labelMode;
  if (effectiveMode !== pg.labelMode) pg.labelMode = effectiveMode;

  document.querySelectorAll("#viewPianoGuide [data-pg-tab]").forEach(btn => {
    const active = btn.dataset.pgTab === pg.tab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("#viewPianoGuide [data-pg-label-mode]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.pgLabelMode === pg.labelMode);
    btn.setAttribute("aria-pressed", String(btn.dataset.pgLabelMode === pg.labelMode));
  });
  document.getElementById("pgFingerModeBtn")?.classList.toggle("hidden", pg.tab !== "chords");

  document.getElementById("pgChordParamsCard")?.classList.toggle("hidden", pg.tab !== "chords");
  document.getElementById("pgReverseParamsCard")?.classList.toggle("hidden", pg.tab !== "reverse");
  document.getElementById("pgScaleParamsCard")?.classList.toggle("hidden", pg.tab !== "scales");
  if (pg.tab !== "reverse") document.getElementById("pgAltRow")?.classList.add("hidden");
  if (pg.tab !== "chords") renderPianoGuideComparison(null);

  const hint = document.getElementById("pgKbHint");
  if (hint) {
    hint.textContent = pg.tab === "reverse"
      ? pgText("pg.hintReverse", "Tippe Tasten an – nochmal tippen nimmt sie weg.")
      : pgText("pg.hintPlay", "Tippe Tasten zum Anhören.");
  }

  let focusMidis;
  if (pg.tab === "chords") {
    renderPianoGuideRootGrid("pgChordRootGrid", pg.rootPc, computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion, pg.rootLetter).letters);
    renderPianoGuideQualityGrid(pg);
    focusMidis = renderPianoGuideChordsTab(pg);
  } else if (pg.tab === "scales") {
    renderPianoGuideRootGrid("pgScaleRootGrid", pg.rootPc, computePianoScaleNotes(pg.rootPc, pg.scaleId, pg.rootLetter).letters);
    renderPianoGuideScaleGrid(pg);
    focusMidis = renderPianoGuideScalesTab(pg);
  } else {
    focusMidis = renderPianoGuideReverseTab(pg);
  }

  if (options.autoScroll !== false) {
    requestAnimationFrame(() => centerPianoGuideKeyboardOnMidis(focusMidis));
  }
}

function jumpPianoGuideToChord(rootPc, rootLetter, qualityId, inversion) {
  const pg = getPianoGuideState();
  pg.rootPc = ((rootPc % 12) + 12) % 12;
  pg.rootLetter = rootLetter;
  pg.qualityId = qualityId || "maj";
  pg.compare = null;
  pg.inversion = Math.max(0, parseInt(inversion, 10) || 0);
  pg.tab = "chords";
  renderPianoGuideView();
  playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, false);
}

function initPianoGuideEventListeners() {
  if (_pgBound) return;
  const view = document.getElementById("viewPianoGuide");
  if (!view) return;
  _pgBound = true;

  // Alle Knöpfe per Delegation, da Raster & Klaviatur neu aufgebaut werden
  view.addEventListener("click", (e) => {
    const pg = getPianoGuideState();
    const el = e.target.closest("button");
    if (!el || !view.contains(el)) return;

    if (el.dataset.pgTab) {
      if (pg.tab !== el.dataset.pgTab) {
        clearPianoGuideTimers();
        pg.tab = el.dataset.pgTab;
        renderPianoGuideView();
      }
      return;
    }
    if (el.dataset.pgLabelMode) {
      pg.labelMode = el.dataset.pgLabelMode;
      renderPianoGuideView({ autoScroll: false });
      return;
    }
    if (el.dataset.pgMidi) {
      const midi = Number(el.dataset.pgMidi);
      playPianoGuideNote(midi, 0.95);
      if (pg.tab === "reverse") {
        const idx = pg.reverseMidis.indexOf(midi);
        if (idx >= 0) pg.reverseMidis.splice(idx, 1);
        else if (pg.reverseMidis.length < PG_REVERSE_MAX_NOTES) pg.reverseMidis.push(midi);
        pg.reverseMidis.sort((a, b) => a - b);
        renderPianoGuideView({ autoScroll: false });
        flashPianoGuideKey(midi, 260);
      }
      return;
    }
    if (el.dataset.pgPillMidi) {
      playPianoGuideNote(Number(el.dataset.pgPillMidi), 0.95);
      return;
    }
    if (el.dataset.pgRoot) {
      clearPianoGuideTimers();
      const pc = Number(el.dataset.pgRoot);
      if (pc !== pg.rootPc) {
        pg.rootLetter = null;
        pg.compare = null;
      }
      pg.rootPc = pc;
      keepPianoGuideParamsInPlace(() => renderPianoGuideView());
      if (pg.tab === "chords") playPianoGuideSelectedChord(pg);
      return;
    }
    if (el.dataset.pgQuality) {
      clearPianoGuideTimers();
      setPianoGuideQuality(pg, el.dataset.pgQuality);
      keepPianoGuideParamsInPlace(() => renderPianoGuideView());
      playPianoGuideSelectedChord(pg);
      return;
    }
    if (el.dataset.pgCompare) {
      if (!pg.compare) return;
      clearPianoGuideTimers();
      pg.qualityId = pg.compare[el.dataset.pgCompare];
      renderPianoGuideView({ autoScroll: false });
      playPianoGuideSelectedChord(pg);
      return;
    }
    if (el.dataset.pgInv) {
      clearPianoGuideTimers();
      pg.inversion = Number(el.dataset.pgInv);
      renderPianoGuideView();
      playPianoGuideSelectedChord(pg);
      return;
    }
    if (el.dataset.pgScale) {
      clearPianoGuideTimers();
      pg.scaleId = el.dataset.pgScale;
      renderPianoGuideView();
      return;
    }
    if (el.dataset.pgJumpQuality) {
      clearPianoGuideTimers();
      jumpPianoGuideToChord(Number(el.dataset.pgJumpRoot), Number(el.dataset.pgJumpLetter), el.dataset.pgJumpQuality, Number(el.dataset.pgJumpInv));
      return;
    }

    if (el.id === "pgPrimaryBtn" || el.id === "pgSecondaryBtn") {
      const isPrimary = el.id === "pgPrimaryBtn";
      if (pg.tab === "scales") {
        const sc = computePianoScaleNotes(pg.rootPc, pg.scaleId);
        if (isPrimary) playPianoGuideScale(sc.runMidis);
        else playPianoGuideChord(computePianoChordVoicing(pg.rootPc, sc.scale.companion || "maj", 0).midis, false);
      } else {
        const midis = pg.tab === "chords"
          ? computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis
          : pg.reverseMidis.slice().sort((a, b) => a - b);
        playPianoGuideChord(midis, !isPrimary);
      }
      return;
    }
    if (el.id === "pgClearBtn") {
      clearPianoGuideTimers();
      pg.reverseMidis = [];
      renderPianoGuideView({ autoScroll: false });
    }
  });
}
if (typeof registerAudioSession === "function") {
  registerAudioSession("piano-guide", {
    order: 210,
    stop: () => stopPianoGuideSession(),
    blocksPwaUpdate: false
  });
}
