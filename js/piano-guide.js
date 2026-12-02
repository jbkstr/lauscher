// =====================================================
// WERKZEUG: KLAVIATUR-NACHSCHLAGEWERK (#viewPianoGuide)
// Klavier-Pendant zum Gitarren-Griffbrett:
//   1. Akkorde & Umkehrungen (24 Typen, Grundstellung bis 3. Umkehrung,
//      Slash-Notation, rechte Hand Fingersatz, Akkord & Arpeggio)
//   2. Tonleitern & Modi (14 Skalen über die Klaviatur, Charaktertöne,
//      Schrittformel, Auf-/Abwärts-Vorspiel & Begleitakkord)
//   3. Rückwärtssuche (Tasten frei antippen → Live-Akkord- & Umkehrungserkennung)
// Nutzt FB_CHORD_QUALITIES & FB_SCALES aus js/fretboard.js.
// =====================================================
"use strict";

const PG_MIN_MIDI = 48; // C3
const PG_MAX_MIDI = 76; // E5 (29 Tasten = 17 weiße Tasten: jede 9er-Umkehrung passt)
const PG_BLACK_PCS = new Set([1, 3, 6, 8, 10]);

const PG_ASCII_NOTES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const PG_SHARP_LABELS_INTL = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const PG_FLAT_LABELS_INTL  = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"];
const PG_FLAT_ROOTS = new Set([1, 3, 5, 8, 10]); // Db, Eb, F, Ab, Bb bevorzugen b-Vorzeichen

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

function getPianoGuideState() {
  if (!state.pianoGuideState) {
    state.pianoGuideState = {
      tab: "chords",      // "chords" | "scales" | "reverse"
      rootPc: 0,          // 0..11
      qualityId: "maj",   // ID aus FB_CHORD_QUALITIES
      inversion: 0,       // 0..3
      scaleId: "major",   // ID aus FB_SCALES
      showIntervals: false,
      reverseMidis: []    // sortierte MIDI-Nummern
    };
  }
  const pg = state.pianoGuideState;
  if (!["chords", "scales", "reverse"].includes(pg.tab)) pg.tab = "chords";
  pg.rootPc = ((parseInt(pg.rootPc, 10) || 0) % 12 + 12) % 12;
  if (!Array.isArray(pg.reverseMidis)) pg.reverseMidis = [];
  return pg;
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

function pgFormatPc(pc, preferFlat = true) {
  const idx = ((pc % 12) + 12) % 12;
  const raw = preferFlat ? PG_FLAT_LABELS_INTL[idx] : PG_SHARP_LABELS_INTL[idx];
  return typeof formatNnsPitch === "function" ? formatNnsPitch(raw) : raw;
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
      fr: "État fondamental", es: "Posición fundamental", it: "Stato fondamentale",
      pl: "Postać zasadnicza", tr: "Kök pozisyonu", uk: "Основний вид",
      ur: "بنیادی پوزیشن", ar: "الوضع الأساسي"
    });
  }
  if (invIdx === 1) {
    return tr("1. Umkehrung", "1st Inversion", {
      fr: "1er renversement", es: "1.ª inversión", it: "1° rivolto",
      pl: "1. przewrót", tr: "1. Çevrim", uk: "1-ше обернення",
      ur: "پہلی الٹ پوزیشن", ar: "الانقلاب الأول"
    });
  }
  if (invIdx === 2) {
    return tr("2. Umkehrung", "2nd Inversion", {
      fr: "2e renversement", es: "2.ª inversión", it: "2° rivolto",
      pl: "2. przewrót", tr: "2. Çevrim", uk: "2-ге обернення",
      ur: "دوسری الٹ پوزیشن", ar: "الانقلاب الثاني"
    });
  }
  return tr("3. Umkehrung", "3rd Inversion", {
    fr: "3e renversement", es: "3.ª inversión", it: "3° rivolto",
    pl: "3. przewrót", tr: "3. Çevrim", uk: "3-тє обернення",
    ur: "تیسری الٹ پوزیشن", ar: "الانقلاب الثالث"
  });
}

/**
 * Berechnet ein spielbares Klavier-Voicing für Grundton, Akkordtyp und Umkehrung (0..3)
 * garantiert innerhalb [PG_MIN_MIDI .. PG_MAX_MIDI].
 */
function computePianoChordVoicing(rootPc, qualityId, inversionIdx = 0) {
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
    const bassMidi = PG_MIN_MIDI + bassPcVal;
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

  const preferFlat = PG_FLAT_ROOTS.has(safeRoot) || q.id === "min" || q.id === "m7" || q.id === "dim" || q.id === "dim7" || q.id === "m7b5";
  const rootLabel = pgFormatPc(safeRoot, preferFlat);
  const baseSymbol = `${rootLabel}${q.suffix || ""}`;
  const bassPc = ((notes[0].midi % 12) + 12) % 12;
  const bassLabel = pgFormatPc(bassPc, preferFlat);
  const slashSymbol = bassPc !== safeRoot ? `${baseSymbol}/${bassLabel}` : baseSymbol;

  const tones = notes.map((n, idx) => {
    const pc = ((n.midi % 12) + 12) % 12;
    return {
      midi: n.midi,
      pc,
      offset: n.offset,
      noteName: pgFormatPc(pc, preferFlat),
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
    bassPc,
    midis: tones.map(t => t.midi),
    tones,
    fingering: getPianoRightHandFingering(tones.length, safeInv)
  };
}

function computePianoScaleNotes(rootPc, scaleId) {
  const safeRoot = ((rootPc % 12) + 12) % 12;
  const scale = pgGetScaleDef(scaleId);
  const preferFlat = PG_FLAT_ROOTS.has(safeRoot) || Boolean(scale.isMinor);
  const baseMidi = PG_MIN_MIDI + safeRoot;
  const runMidis = [...scale.intervals, 12].map(off => baseMidi + off);

  const pcMap = new Map();
  scale.intervals.forEach((off, idx) => {
    const pc = (safeRoot + off) % 12;
    pcMap.set(pc, {
      pc,
      offset: off,
      degree: scale.degrees?.[idx] || String(idx + 1),
      noteName: pgFormatPc(pc, preferFlat),
      isRoot: off === 0,
      isChar: Array.isArray(scale.charOffsets) && scale.charOffsets.includes(off)
    });
  });

  // Ganz-/Halbton-Schrittformel berechnen
  const stepTokens = [];
  const fullSteps = [...scale.intervals, 12];
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  for (let i = 0; i < fullSteps.length - 1; i++) {
    const diff = fullSteps[i + 1] - fullSteps[i];
    if (diff === 1) stepTokens.push(lang === "de" ? "H" : "H");
    else if (diff === 2) stepTokens.push(lang === "de" ? "G" : "W");
    else if (diff === 3) stepTokens.push(lang === "de" ? "1½" : "1½");
    else stepTokens.push(String(diff));
  }

  return {
    rootPc: safeRoot,
    rootLabel: pgFormatPc(safeRoot, preferFlat),
    scale,
    preferFlat,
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

      const preferFlat = PG_FLAT_ROOTS.has(rootPc) || q.id === "min" || q.id === "m7" || q.id === "dim" || q.id === "dim7" || q.id === "m7b5";
      const rootLabel = pgFormatPc(rootPc, preferFlat);
      const baseSymbol = `${rootLabel}${q.suffix || ""}`;
      const bassLabel = pgFormatPc(bassPc, preferFlat);
      const slashSymbol = isRootInBass ? baseSymbol : `${baseSymbol}/${bassLabel}`;
      const qLabel = typeof getFretboardQualityLabel === "function" ? getFretboardQualityLabel(q) : (q.de || q.suffix);

      candidates.push({
        score,
        rootPc,
        qualityId: q.id,
        bassPc,
        symbol: baseSymbol,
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

function playPianoGuideNote(midi, durSec = 1.0) {
  if (typeof prepareAudioNonBlocking === "function") {
    prepareAudioNonBlocking();
  }
  const noteName = pgMidiToAsciiNote(midi);
  if (typeof audioEngine !== "undefined") {
    if (typeof audioEngine.playInstrumentSample === "function") {
      audioEngine.playInstrumentSample("piano", [noteName], durSec, 0, 0.92);
    } else if (typeof audioEngine.playStep === "function") {
      audioEngine.playStep([noteName], durSec, null, "melody");
    }
  }
  flashPianoGuideKey(midi, 320);
}

function playPianoGuideChord(midis, arpeggio = false) {
  if (!Array.isArray(midis) || !midis.length) return;
  clearPianoGuideTimers();
  if (typeof prepareAudioNonBlocking === "function") {
    prepareAudioNonBlocking();
  }
  if (!arpeggio) {
    const names = midis.map(pgMidiToAsciiNote);
    if (typeof audioEngine !== "undefined") {
      if (typeof audioEngine.playInstrumentSample === "function") {
        audioEngine.playInstrumentSample("piano", names, 1.5, 16, 0.9);
      } else if (typeof audioEngine.playStep === "function") {
        audioEngine.playStep(names, 1.4, null, "cadence");
      }
    }
    midis.forEach(m => flashPianoGuideKey(m, 550));
    return;
  }

  midis.forEach((m, idx) => {
    const tid = setTimeout(() => {
      playPianoGuideNote(m, 0.95);
    }, idx * 145);
    _pgPlayTimers.push(tid);
  });
}

function playPianoGuideScale(runMidis, descending = false) {
  if (!Array.isArray(runMidis) || !runMidis.length) return;
  clearPianoGuideTimers();
  const seq = descending ? runMidis.slice().reverse() : runMidis.slice();
  seq.forEach((m, idx) => {
    const tid = setTimeout(() => {
      playPianoGuideNote(m, idx === seq.length - 1 ? 0.95 : 0.42);
    }, idx * 185);
    _pgPlayTimers.push(tid);
  });
}

function flashPianoGuideKey(midi, ms = 320) {
  const el = document.querySelector(`#pianoGuideToolContent [data-pg-midi="${midi}"]`);
  if (!el) return;
  el.classList.remove("pg-key-flash");
  void el.offsetWidth;
  el.classList.add("pg-key-flash");
  setTimeout(() => el.classList.remove("pg-key-flash"), ms);
}

/**
 * Baut die interaktive 29-Tasten-Klaviatur (C3–E5, 17 weiße Tasten).
 * Immer dir="ltr" (Klaviatur verläuft auch in RTL-Sprachen von tief links nach hoch rechts).
 */
function renderPianoGuideKeyboardHTML(keyMetaMap, showIntervals = false) {
  const whites = [];
  const blacks = [];
  let whiteIdx = 0;

  for (let midi = PG_MIN_MIDI; midi <= PG_MAX_MIDI; midi++) {
    const pc = midi % 12;
    const isBlack = PG_BLACK_PCS.has(pc);
    const meta = keyMetaMap.get(midi) || null;
    const oct = Math.floor(midi / 12) - 1;
    const noteLabel = meta?.noteName || pgFormatPc(pc, true);
    const badgeText = meta
      ? (showIntervals && meta.intervalLabel ? meta.intervalLabel : noteLabel)
      : (pc === 0 ? `C${oct}` : "");
    const roleClass = meta
      ? (meta.isRoot ? " is-root" : (meta.isChar ? " is-char" : " is-active"))
      : "";
    const bassClass = meta?.isBass && !meta?.isRoot ? " is-bass" : "";

    if (!isBlack) {
      whites.push(`
        <button type="button"
                class="pg-key pg-white${roleClass}${bassClass}"
                data-pg-midi="${midi}"
                aria-label="${escapeHtml(noteLabel)}${oct}"
                aria-pressed="${Boolean(meta)}">
          ${badgeText ? `<span class="pg-key-badge">${escapeHtml(badgeText)}</span>` : ""}
        </button>
      `);
      whiteIdx++;
    } else {
      // Position relativ zu 17 weißen Tasten (in %)
      const leftPct = ((whiteIdx - 0.31) / 17) * 100;
      blacks.push(`
        <button type="button"
                class="pg-key pg-black${roleClass}${bassClass}"
                data-pg-midi="${midi}"
                style="left:${leftPct.toFixed(3)}%"
                aria-label="${escapeHtml(noteLabel)}${oct}"
                aria-pressed="${Boolean(meta)}">
          ${badgeText ? `<span class="pg-key-badge">${escapeHtml(badgeText)}</span>` : ""}
        </button>
      `);
    }
  }

  return `
    <div class="pg-keyboard-scroll" id="pgKeyboardScroll" dir="ltr" data-no-swipe="true">
      <div class="pg-keyboard" role="group" aria-label="${escapeHtml(tr("Klaviatur C3 bis E5", "Piano keyboard C3 to E5", {
        fr: "Clavier de Do3 à Mi5", es: "Teclado de Do3 a Mi5", it: "Tastiera da Do3 a Mi5",
        pl: "Klawiatura od C3 do E5", tr: "C3 – E5 Piyano Klavyesi", uk: "Клавіатура від C3 до E5",
        ur: "پیانو کی بورڈ C3 سے E5", ar: "لوحة مفاتيح البيانو من C3 إلى E5"
      }))}">
        <div class="pg-whites">${whites.join("")}</div>
        <div class="pg-blacks">${blacks.join("")}</div>
      </div>
    </div>
  `;
}

function centerPianoGuideKeyboardOnMidis(midis) {
  const scroller = document.getElementById("pgKeyboardScroll");
  if (!scroller || !Array.isArray(midis) || !midis.length) return;
  if (scroller.scrollWidth <= scroller.clientWidth + 2) return;
  const firstEl = scroller.querySelector(`[data-pg-midi="${midis[0]}"]`);
  const lastEl = scroller.querySelector(`[data-pg-midi="${midis[midis.length - 1]}"]`);
  if (!firstEl || !lastEl) return;
  const centerX = (firstEl.offsetLeft + lastEl.offsetLeft + lastEl.offsetWidth) / 2;
  scroller.scrollLeft = Math.max(0, Math.round(centerX - scroller.clientWidth / 2));
}

function renderPianoGuideView() {
  const container = document.getElementById("pianoGuideToolContent");
  if (!container) return;

  const pg = getPianoGuideState();
  const qualities = typeof FB_CHORD_QUALITIES !== "undefined" ? FB_CHORD_QUALITIES : [];
  const scales = typeof FB_SCALES !== "undefined" ? FB_SCALES : [];

  const tabChordsLbl = tr("Akkorde", "Chords", {
    fr: "Accords", es: "Acordes", it: "Accordi", pl: "Akordy",
    tr: "Akorlar", uk: "Акорди", ur: "کورڈز", ar: "التآلفات"
  });
  const tabScalesLbl = tr("Tonleitern", "Scales", {
    fr: "Gammes", es: "Escalas", it: "Scale", pl: "Skale",
    tr: "Gamlar", uk: "Гами", ur: "اسکیلز", ar: "السلالم"
  });
  const tabReverseLbl = tr("Rückwärtssuche", "Reverse Finder", {
    fr: "Recherche inverse", es: "Buscador inverso", it: "Ricerca inversa", pl: "Wyszukiwarka",
    tr: "Ters Arama", uk: "Пошук акорду", ur: "الٹا تلاش کنندہ", ar: "التعرّف العكسي"
  });

  // Je nach aktivem Reiter Tasten-Markierungen & Body zusammenbauen
  const keyMetaMap = new Map();
  let focusMidis = [];
  let tabSpecificHtml = "";

  if (pg.tab === "chords") {
    const voicing = computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion);
    pg.inversion = voicing.inversion;
    focusMidis = voicing.midis;
    voicing.tones.forEach(t => keyMetaMap.set(t.midi, t));
    const qLabel = typeof getFretboardQualityLabel === "function" ? getFretboardQualityLabel(voicing.quality) : (voicing.quality.de || "");

    tabSpecificHtml = `
      <div class="pg-summary-bar">
        <div class="pg-summary-main">
          <strong class="pg-chord-symbol" dir="ltr">${escapeHtml(voicing.slashSymbol)}</strong>
          <span class="pg-chord-meta">${escapeHtml(qLabel)} · ${escapeHtml(getPianoInversionLabel(voicing.inversion))}</span>
        </div>
        <div class="pg-action-btns">
          <button type="button" class="btn-tool" id="pgPlayChordBtn">${tr("▶ Akkord", "▶ Chord", {
            fr: "▶ Accord", es: "▶ Acorde", it: "▶ Accordo", pl: "▶ Akord",
            tr: "▶ Akor", uk: "▶ Акорд", ur: "▶ کورڈ", ar: "▶ التآلف"
          })}</button>
          <button type="button" class="btn-tool" id="pgPlayArpBtn">${tr("↗ Arpeggio", "↗ Arpeggio", {
            fr: "↗ Arpège", es: "↗ Arpegio", it: "↗ Arpeggio", pl: "↗ Arpeggio",
            tr: "↗ Arpej", uk: "↗ Арпеджіо", ur: "↗ آرپیجیو", ar: "↗ أربيجيو"
          })}</button>
        </div>
      </div>

      ${renderPianoGuideKeyboardHTML(keyMetaMap, pg.showIntervals)}

      <div class="pg-info-strip">
        <div class="pg-tone-chips">
          ${voicing.tones.map(t => `
            <span class="pg-tone-chip${t.isRoot ? " is-root" : ""}" dir="ltr">
              <strong>${escapeHtml(t.noteName)}</strong>
              <small>${escapeHtml(t.intervalLabel)}</small>
            </span>
          `).join("")}
        </div>
        <div class="pg-meta-right">
          <span class="pg-finger-badge" dir="ltr">${tr("Rechte Hand:", "Right Hand:", {
            fr: "Main droite :", es: "Mano derecha:", it: "Mano destra:", pl: "Prawa ręka:",
            tr: "Sağ el:", uk: "Права рука:", ur: "دایاں ہاتھ:", ar: "اليد اليمنى:"
          })} <strong>${escapeHtml(voicing.fingering)}</strong></span>
          <button type="button" class="pg-label-toggle" id="pgLabelToggleBtn">
            ${pg.showIntervals
              ? tr("Tasten: Intervalle", "Keys: Intervals", {
                fr: "Touches : Intervalles", es: "Teclas: Intervalos", it: "Tasti: Intervalli",
                pl: "Klawisze: Interwały", tr: "Tuşlar: Aralıklar", uk: "Клавіші: Інтервали",
                ur: "چابیاں: انٹرولز", ar: "المفاتيح: المسافات"
              })
              : tr("Tasten: Noten", "Keys: Notes", {
                fr: "Touches : Notes", es: "Teclas: Notas", it: "Tasti: Note",
                pl: "Klawisze: Nuty", tr: "Tuşlar: Notalar", uk: "Клавіші: Ноти",
                ur: "چابیاں: نوٹس", ar: "المفاتيح: النغمات"
              })}
          </button>
        </div>
      </div>

      <!-- Umkehrungen -->
      <div class="drone-control-group">
        <div class="drone-control-label">${tr("Umkehrung", "Inversion", {
          fr: "Renversement", es: "Inversión", it: "Rivolto", pl: "Przewrót",
          tr: "Çevrim", uk: "Обернення", ur: "الٹ پوزیشن", ar: "الانقلاب"
        })}</div>
        <div class="drone-pill-row">
          ${Array.from({ length: voicing.maxInversion + 1 }, (_, i) => `
            <button type="button"
                    class="drone-pill-btn${i === voicing.inversion ? " active" : ""}"
                    data-pg-inv="${i}"
                    aria-pressed="${i === voicing.inversion}">${escapeHtml(getPianoInversionLabel(i))}</button>
          `).join("")}
        </div>
      </div>

      <!-- Grundton -->
      <div class="drone-control-group">
        <div class="drone-control-label">${tr("Grundton", "Root Note", {
          fr: "Fondamentale", es: "Tónica", it: "Fondamentale", pl: "Dźwięk podstawowy",
          tr: "Kök Ses", uk: "Основний тон", ur: "بنیادی سُر", ar: "النغمة الأساسية"
        })}</div>
        <div class="drone-note-grid" role="radiogroup">
          ${Array.from({ length: 12 }, (_, pc) => `
            <button type="button"
                    class="drone-note-btn${pc === pg.rootPc ? " active" : ""}"
                    data-pg-root="${pc}"
                    role="radio"
                    aria-checked="${pc === pg.rootPc}"
                    dir="ltr">${escapeHtml(pgFormatPc(pc, true))}</button>
          `).join("")}
        </div>
      </div>

      <!-- Akkordtyp -->
      <div class="drone-control-group">
        <div class="drone-control-label">${tr("Akkordtyp", "Chord Type", {
          fr: "Type d’accord", es: "Tipo de acorde", it: "Tipo di accordo", pl: "Rodzaj akordu",
          tr: "Akor Türü", uk: "Тип акорду", ur: "کورڈ کی قسم", ar: "نوع التآلف"
        })}</div>
        <div class="pg-quality-grid">
          ${qualities.map(q => {
            const btnLbl = tr(q.btn, q.btnEn || q.btn);
            const active = q.id === pg.qualityId;
            return `
              <button type="button"
                      class="pg-quality-btn${active ? " active" : ""}"
                      data-pg-quality="${q.id}"
                      aria-pressed="${active}"
                      dir="ltr">${escapeHtml(btnLbl)}</button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  } else if (pg.tab === "scales") {
    const sc = computePianoScaleNotes(pg.rootPc, pg.scaleId);
    focusMidis = sc.runMidis;
    // Alle Oktaven auf der 29-Tasten-Klaviatur einfärben
    for (let midi = PG_MIN_MIDI; midi <= PG_MAX_MIDI; midi++) {
      const info = sc.pcMap.get(midi % 12);
      if (info) {
        keyMetaMap.set(midi, {
          midi,
          pc: info.pc,
          noteName: info.noteName,
          intervalLabel: info.degree,
          isRoot: info.isRoot,
          isChar: info.isChar,
          isBass: false
        });
      }
    }
    const scaleTitle = `${sc.rootLabel} ${tr(sc.scale.de, sc.scale.en)}`;

    tabSpecificHtml = `
      <div class="pg-summary-bar">
        <div class="pg-summary-main">
          <strong class="pg-chord-symbol">${escapeHtml(scaleTitle)}</strong>
          <span class="pg-chord-meta" dir="ltr">${escapeHtml(sc.stepFormula)}</span>
        </div>
        <div class="pg-action-btns">
          <button type="button" class="btn-tool" id="pgPlayScaleUpBtn">${tr("↗ Aufwärts", "↗ Ascending", {
            fr: "↗ Ascendante", es: "↗ Ascendente", it: "↗ Ascendente", pl: "↗ W górę",
            tr: "↗ Çıkıcı", uk: "↗ Вгору", ur: "↗ اوپر کی طرف", ar: "↗ صعوداً"
          })}</button>
          <button type="button" class="btn-tool" id="pgPlayScaleDownBtn">${tr("↘ Abwärts", "↘ Descending", {
            fr: "↘ Descendante", es: "↘ Descendente", it: "↘ Discendente", pl: "↘ W dół",
            tr: "↘ İnici", uk: "↘ Вниз", ur: "↘ نیچے کی طرف", ar: "↘ هبوطاً"
          })}</button>
          <button type="button" class="btn-tool" id="pgPlayScaleChordBtn">${tr("▶ Begleitakkord", "▶ Backing Chord", {
            fr: "▶ Accord d’appui", es: "▶ Acorde base", it: "▶ Accordo base", pl: "▶ Akord bazowy",
            tr: "▶ Eşlik akoru", uk: "▶ Акорд ладу", ur: "▶ ساتھی کورڈ", ar: "▶ التآلف المرافق"
          })}</button>
        </div>
      </div>

      ${renderPianoGuideKeyboardHTML(keyMetaMap, pg.showIntervals)}

      <div class="pg-info-strip">
        <div class="pg-tone-chips">
          ${sc.scale.intervals.map((off, idx) => {
            const pc = (sc.rootPc + off) % 12;
            const info = sc.pcMap.get(pc);
            return `
              <span class="pg-tone-chip${info.isRoot ? " is-root" : (info.isChar ? " is-char" : "")}" dir="ltr">
                <strong>${escapeHtml(info.noteName)}</strong>
                <small>${escapeHtml(sc.scale.degrees[idx] || "")}</small>
              </span>
            `;
          }).join("")}
        </div>
        <div class="pg-meta-right">
          <button type="button" class="pg-label-toggle" id="pgLabelToggleBtn">
            ${pg.showIntervals
              ? tr("Tasten: Stufen", "Keys: Degrees", {
                fr: "Touches : Degrés", es: "Teclas: Grados", it: "Tasti: Gradi",
                pl: "Klawisze: Stopnie", tr: "Tuşlar: Dereceler", uk: "Клавіші: Щаблі",
                ur: "چابیاں: درجات", ar: "المفاتيح: الدرجات"
              })
              : tr("Tasten: Noten", "Keys: Notes", {
                fr: "Touches : Notes", es: "Teclas: Notas", it: "Tasti: Note",
                pl: "Klawisze: Nuty", tr: "Tuşlar: Notalar", uk: "Клавіші: Ноти",
                ur: "چابیاں: نوٹس", ar: "المفاتيح: النغمات"
              })}
          </button>
        </div>
      </div>

      <!-- Grundton -->
      <div class="drone-control-group">
        <div class="drone-control-label">${tr("Grundton", "Root Note", {
          fr: "Fondamentale", es: "Tónica", it: "Fondamentale", pl: "Dźwięk podstawowy",
          tr: "Kök Ses", uk: "Основний тон", ur: "بنیادی سُر", ar: "النغمة الأساسية"
        })}</div>
        <div class="drone-note-grid" role="radiogroup">
          ${Array.from({ length: 12 }, (_, pc) => `
            <button type="button"
                    class="drone-note-btn${pc === pg.rootPc ? " active" : ""}"
                    data-pg-root="${pc}"
                    role="radio"
                    aria-checked="${pc === pg.rootPc}"
                    dir="ltr">${escapeHtml(pgFormatPc(pc, true))}</button>
          `).join("")}
        </div>
      </div>

      <!-- Tonleiter / Modus -->
      <div class="drone-control-group">
        <div class="drone-control-label">${tr("Tonleiter / Modus", "Scale / Mode", {
          fr: "Gamme / Mode", es: "Escala / Modo", it: "Scala / Modo", pl: "Skala / Modus",
          tr: "Gam / Mod", uk: "Гама / Лад", ur: "اسکیل / موڈ", ar: "السلم / المقام"
        })}</div>
        <div class="drone-pill-row">
          ${scales.map(s => `
            <button type="button"
                    class="drone-pill-btn${s.id === pg.scaleId ? " active" : ""}"
                    data-pg-scale="${s.id}"
                    aria-pressed="${s.id === pg.scaleId}">${escapeHtml(tr(s.de, s.en))}</button>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    // Rückwärtssuche (Reverse Chord Finder)
    const selected = pg.reverseMidis.slice().sort((a, b) => a - b);
    focusMidis = selected.length ? selected : [60];
    selected.forEach((midi, idx) => {
      const pc = midi % 12;
      keyMetaMap.set(midi, {
        midi,
        pc,
        noteName: pgFormatPc(pc, true),
        intervalLabel: pgFormatPc(pc, true),
        isRoot: idx === 0,
        isChar: false,
        isBass: idx === 0
      });
    });
    const matches = identifyPianoChordsFromMidis(selected);

    tabSpecificHtml = `
      <div class="pg-summary-bar">
        <div class="pg-summary-main">
          <strong class="pg-chord-symbol">${selected.length
            ? escapeHtml(selected.map(m => pgFormatPc(m % 12, true)).join(" – "))
            : escapeHtml(tr("Tasten antippen …", "Tap piano keys …", {
              fr: "Touchez des touches …", es: "Pulsa teclas …", it: "Tocca i tasti …",
              pl: "Dotknij klawiszy …", tr: "Tuşlara dokun …", uk: "Натисніть клавіші …",
              ur: "چابیاں دبائیں …", ar: "اضغط على المفاتيح …"
            }))}</strong>
          <span class="pg-chord-meta">${tr(
            "Tippe mindestens 2 Tasten an, um Akkorde und Umkehrungen live zu erkennen.",
            "Tap at least 2 keys to detect chords and inversions live.",
            {
              fr: "Touchez au moins 2 touches pour identifier accords et renversements en direct.",
              es: "Pulsa al menos 2 teclas para detectar acordes e inversiones en directo.",
              it: "Tocca almeno 2 tasti per riconoscere accordi e rivolti dal vivo.",
              pl: "Dotknij co najmniej 2 klawiszy, aby rozpoznać akordy i przewroty.",
              tr: "Akorları ve çevrimleri canlı tanımak için en az 2 tuşa dokun.",
              uk: "Натисніть щонайменше 2 клавіші, щоб визначити акорди й обернення.",
              ur: "کورڈز اور انورژنز پہچاننے کے لیے کم از کم 2 چابیاں دبائیں۔",
              ar: "اضغط على مفتاحين على الأقل للتعرّف الفوري على التآلفات والانقلابات."
            }
          )}</span>
        </div>
        <div class="pg-action-btns">
          <button type="button" class="btn-tool" id="pgReversePlayBtn"${selected.length ? "" : " disabled"}>${tr("▶ Zusammen hören", "▶ Hear Together", {
            fr: "▶ Écouter ensemble", es: "▶ Escuchar juntos", it: "▶ Ascolta insieme", pl: "▶ Posłuchaj razem",
            tr: "▶ Birlikte dinle", uk: "▶ Послухати разом", ur: "▶ اکٹھے سنیں", ar: "▶ استمع معاً"
          })}</button>
          <button type="button" class="btn-tool" id="pgReverseClearBtn"${selected.length ? "" : " disabled"}>${tr("Leeren", "Clear", {
            fr: "Effacer", es: "Limpiar", it: "Pulisci", pl: "Wyczyść",
            tr: "Temizle", uk: "Очистити", ur: "صاف کریں", ar: "مسح"
          })}</button>
        </div>
      </div>

      ${renderPianoGuideKeyboardHTML(keyMetaMap, false)}

      <div class="pg-reverse-results">
        ${selected.length < 2
          ? `<div class="pg-reverse-empty">${tr("Wähle 2 oder mehr Tasten auf der Klaviatur oben.", "Select 2 or more keys on the keyboard above.", {
            fr: "Sélectionnez au moins 2 touches sur le clavier ci-dessus.",
            es: "Selecciona 2 o más teclas en el teclado de arriba.",
            it: "Seleziona 2 o più tasti sulla tastiera qui sopra.",
            pl: "Zaznacz 2 lub więcej klawiszy na klawiaturze powyżej.",
            tr: "Yukarıdaki klavyeden 2 veya daha fazla tuş seç.",
            uk: "Виберіть 2 або більше клавіш на клавіатурі вище.",
            ur: "اوپر کی بورڈ پر 2 یا زیادہ چابیاں منتخب کریں۔",
            ar: "اختر مفتاحين أو أكثر على لوحة المفاتيح أعلاه."
          })}</div>`
          : matches.length === 0
            ? `<div class="pg-reverse-empty">${tr("Keine Standard-Akkordform erkannt – probiere einen Ton hinzuzufügen oder wegzunehmen.", "No standard chord matched — try adding or removing a note.", {
              fr: "Aucun accord standard reconnu — essayez d’ajouter ou retirer une note.",
              es: "No se reconoció ningún acorde estándar; prueba añadir o quitar una nota.",
              it: "Nessun accordo standard riconosciuto: prova ad aggiungere o togliere una nota.",
              pl: "Nie rozpoznano standardowego akordu — spróbuj dodać lub usunąć dźwięk.",
              tr: "Standart bir akor eşleşmedi — bir nota eklemeyi veya çıkarmayı dene.",
              uk: "Стандартного акорду не знайдено — спробуйте додати або прибрати ноту.",
              ur: "کوئی معیاری کورڈ نہیں ملا — کوئی سُر شامل یا کم کر کے دیکھیں۔",
              ar: "لم يتم التعرّف على تآلف قياسي — جرّب إضافة نغمة أو إزالتها."
            })}</div>`
            : matches.map((m, idx) => `
              <button type="button" class="pg-match-card${idx === 0 ? " is-best" : ""}"
                      data-pg-jump-root="${m.rootPc}"
                      data-pg-jump-quality="${m.qualityId}"
                      data-pg-jump-inv="${m.inversionIdx}">
                <span class="pg-match-symbol" dir="ltr">${escapeHtml(m.slashSymbol)}</span>
                <span class="pg-match-meta">${escapeHtml(m.qualityLabel)}${!m.isRootInBass ? ` · ${escapeHtml(m.inversionLabel)}` : ""}</span>
                <span class="pg-match-arrow" aria-hidden="true">→</span>
              </button>
            `).join("")}
      </div>
    `;
  }

  container.innerHTML = `
    <section class="k-card pg-card">
      <div class="pg-header-row">
        <span class="k-card-tag tag-peach">${tr("Klaviatur-Nachschlagewerk", "Piano Reference", {
          fr: "Référence clavier", es: "Referencia de piano", it: "Guida tastiera",
          pl: "Przewodnik klawiatury", tr: "Piyano Rehberi", uk: "Довідник клавіатури",
          ur: "پیانو رہنما", ar: "مرجع البيانو"
        })}</span>
        <div class="nns-mode-toggle pg-tab-bar" role="tablist">
          <button type="button" class="nns-mode-btn${pg.tab === "chords" ? " active" : ""}" data-pg-tab="chords" role="tab" aria-selected="${pg.tab === "chords"}">${escapeHtml(tabChordsLbl)}</button>
          <button type="button" class="nns-mode-btn${pg.tab === "scales" ? " active" : ""}" data-pg-tab="scales" role="tab" aria-selected="${pg.tab === "scales"}">${escapeHtml(tabScalesLbl)}</button>
          <button type="button" class="nns-mode-btn${pg.tab === "reverse" ? " active" : ""}" data-pg-tab="reverse" role="tab" aria-selected="${pg.tab === "reverse"}">${escapeHtml(tabReverseLbl)}</button>
        </div>
      </div>
      ${tabSpecificHtml}
    </section>
  `;

  bindPianoGuideViewEvents(container, focusMidis);
  requestAnimationFrame(() => centerPianoGuideKeyboardOnMidis(focusMidis));
}

function bindPianoGuideViewEvents(container) {
  const pg = getPianoGuideState();

  container.querySelectorAll("[data-pg-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      clearPianoGuideTimers();
      const nextTab = btn.dataset.pgTab;
      if (nextTab && pg.tab !== nextTab) {
        pg.tab = nextTab;
        renderPianoGuideView();
      }
    });
  });

  // Tasten-Klicks
  container.querySelectorAll("[data-pg-midi]").forEach(btn => {
    btn.addEventListener("click", () => {
      const midi = parseInt(btn.dataset.pgMidi || "60", 10);
      playPianoGuideNote(midi, 0.95);
      if (pg.tab === "reverse") {
        const idx = pg.reverseMidis.indexOf(midi);
        if (idx >= 0) pg.reverseMidis.splice(idx, 1);
        else if (pg.reverseMidis.length < 7) pg.reverseMidis.push(midi);
        pg.reverseMidis.sort((a, b) => a - b);
        renderPianoGuideView();
      }
    });
  });

  // Grundton
  container.querySelectorAll("[data-pg-root]").forEach(btn => {
    btn.addEventListener("click", () => {
      clearPianoGuideTimers();
      pg.rootPc = parseInt(btn.dataset.pgRoot || "0", 10);
      renderPianoGuideView();
      if (pg.tab === "chords") {
        playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, false);
      }
    });
  });

  // Akkordtyp
  container.querySelectorAll("[data-pg-quality]").forEach(btn => {
    btn.addEventListener("click", () => {
      clearPianoGuideTimers();
      pg.qualityId = btn.dataset.pgQuality || "maj";
      pg.inversion = 0;
      renderPianoGuideView();
      playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, false);
    });
  });

  // Umkehrung
  container.querySelectorAll("[data-pg-inv]").forEach(btn => {
    btn.addEventListener("click", () => {
      clearPianoGuideTimers();
      pg.inversion = parseInt(btn.dataset.pgInv || "0", 10);
      renderPianoGuideView();
      playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, false);
    });
  });

  // Tonleiter
  container.querySelectorAll("[data-pg-scale]").forEach(btn => {
    btn.addEventListener("click", () => {
      clearPianoGuideTimers();
      pg.scaleId = btn.dataset.pgScale || "major";
      renderPianoGuideView();
    });
  });

  // Noten / Intervalle umschalten
  container.querySelector("#pgLabelToggleBtn")?.addEventListener("click", () => {
    pg.showIntervals = !pg.showIntervals;
    renderPianoGuideView();
  });

  // Audio-Buttons
  container.querySelector("#pgPlayChordBtn")?.addEventListener("click", () => {
    playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, false);
  });

  container.querySelector("#pgPlayArpBtn")?.addEventListener("click", () => {
    playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, true);
  });

  container.querySelector("#pgPlayScaleUpBtn")?.addEventListener("click", () => {
    playPianoGuideScale(computePianoScaleNotes(pg.rootPc, pg.scaleId).runMidis, false);
  });

  container.querySelector("#pgPlayScaleDownBtn")?.addEventListener("click", () => {
    playPianoGuideScale(computePianoScaleNotes(pg.rootPc, pg.scaleId).runMidis, true);
  });

  container.querySelector("#pgPlayScaleChordBtn")?.addEventListener("click", () => {
    const sc = computePianoScaleNotes(pg.rootPc, pg.scaleId);
    const compId = sc.scale.companion || "maj";
    playPianoGuideChord(computePianoChordVoicing(pg.rootPc, compId, 0).midis, false);
  });

  container.querySelector("#pgReversePlayBtn")?.addEventListener("click", () => {
    if (pg.reverseMidis.length) playPianoGuideChord(pg.reverseMidis, false);
  });

  container.querySelector("#pgReverseClearBtn")?.addEventListener("click", () => {
    clearPianoGuideTimers();
    pg.reverseMidis = [];
    renderPianoGuideView();
  });

  // Sprung aus Rückwärtssuche direkt in den Akkord-Reiter
  container.querySelectorAll("[data-pg-jump-quality]").forEach(btn => {
    btn.addEventListener("click", () => {
      clearPianoGuideTimers();
      pg.rootPc = parseInt(btn.dataset.pgJumpRoot || "0", 10);
      pg.qualityId = btn.dataset.pgJumpQuality || "maj";
      pg.inversion = parseInt(btn.dataset.pgJumpInv || "0", 10);
      pg.tab = "chords";
      renderPianoGuideView();
      playPianoGuideChord(computePianoChordVoicing(pg.rootPc, pg.qualityId, pg.inversion).midis, false);
    });
  });
}

function openPianoGuideView(returnView = "tools") {
  state.pianoGuideReturnView = returnView;
  switchView("piano-guide");
}
