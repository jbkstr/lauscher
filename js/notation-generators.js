// Aufgaben für Notenlesen, Akkorde in Noten, Klaviersystem, Symbole und Notentheorie
"use strict";

function isNotationGrandMode(mode) {
  return mode === "notation-grand";
}

function isNotationChordMode(mode) {
  return mode === "notation-chords";
}

function getNotationPlayNotes(item) {
  if (Array.isArray(item?.playNotes) && item.playNotes.length > 0) return item.playNotes;
  return item?.noteName ? [item.noteName] : [];
}

// Akkorde lesen (Multiple Choice): Stufe 1 Violin, 2 Bass, 3 + Umkehrungen, 4 Alle Typen & Septakkorde
const NOTATION_CHORD_LEVELS = {
  1: {
    clefs: ["treble"],
    inversions: false,
    sevenths: false,
    minStep: -2,
    maxStep: 10,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2"]
  },
  2: {
    clefs: ["bass"],
    inversions: false,
    sevenths: false,
    minStep: -2,
    maxStep: 10,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2"]
  },
  3: {
    clefs: ["treble", "bass"],
    inversions: true,
    sevenths: false,
    minStep: -2,
    maxStep: 10,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2"]
  },
  4: {
    clefs: ["treble", "bass"],
    inversions: true,
    sevenths: true,
    minStep: -3,
    maxStep: 11,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2", "7", "maj7", "m7", "m7b5", "dim7", "mMaj7"]
  }
};

const NOTATION_CHORD_SPECS = {
  maj:   { suffix: "",        steps: [[0, 0], [2, 4], [4, 7]],         isSeventh: false },
  min:   { suffix: "m",       steps: [[0, 0], [2, 3], [4, 7]],         isSeventh: false },
  dim:   { suffix: "°",       steps: [[0, 0], [2, 3], [4, 6]],         isSeventh: false },
  aug:   { suffix: "+",       steps: [[0, 0], [2, 4], [4, 8]],         isSeventh: false },
  sus4:  { suffix: "sus4",    steps: [[0, 0], [3, 5], [4, 7]],         isSeventh: false },
  sus2:  { suffix: "sus2",    steps: [[0, 0], [1, 2], [4, 7]],         isSeventh: false },
  "7":   { suffix: "7",       steps: [[0, 0], [2, 4], [4, 7], [6, 10]], isSeventh: true },
  maj7:  { suffix: "maj7",    steps: [[0, 0], [2, 4], [4, 7], [6, 11]], isSeventh: true },
  m7:    { suffix: "m7",      steps: [[0, 0], [2, 3], [4, 7], [6, 10]], isSeventh: true },
  m7b5:  { suffix: "m7♭5",    steps: [[0, 0], [2, 3], [4, 6], [6, 10]], isSeventh: true },
  dim7:  { suffix: "°7",      steps: [[0, 0], [2, 3], [4, 6], [6, 9]],  isSeventh: true },
  mMaj7: { suffix: "m(maj7)", steps: [[0, 0], [2, 3], [4, 7], [6, 11]], isSeventh: true }
};

const NOTATION_CHORD_QUALITY_ORDER = [
  "maj", "min", "dim", "aug", "sus4", "sus2", "7", "maj7", "m7", "m7b5", "dim7", "mMaj7"
];

const NOTATION_CHORD_FAMILIES_TRIAD = {
  maj:  [["maj", "min", "dim", "sus4"], ["maj", "min", "aug", "sus4"], ["maj", "min", "sus4", "sus2"]],
  min:  [["maj", "min", "dim", "sus4"], ["maj", "min", "dim", "sus2"], ["maj", "min", "aug", "sus4"]],
  dim:  [["maj", "min", "dim", "sus4"], ["min", "dim", "aug", "sus2"]],
  aug:  [["maj", "min", "aug", "sus4"], ["maj", "dim", "aug", "sus2"]],
  sus4: [["maj", "min", "sus4", "sus2"], ["maj", "min", "dim", "sus4"]],
  sus2: [["maj", "min", "sus4", "sus2"], ["maj", "min", "aug", "sus2"]]
};

const NOTATION_CHORD_FAMILIES_FULL = {
  maj:   [["maj", "min", "7", "sus4"], ["maj", "min", "maj7", "sus4"], ["maj", "7", "maj7", "m7"]],
  min:   [["maj", "min", "7", "sus4"], ["min", "m7", "m7b5", "mMaj7"], ["maj", "min", "m7", "7"]],
  dim:   [["maj", "min", "dim", "7"], ["min", "dim", "m7b5", "dim7"]],
  aug:   [["maj", "min", "aug", "7"], ["maj", "aug", "maj7", "7"]],
  sus4:  [["maj", "min", "7", "sus4"], ["maj", "sus4", "sus2", "7"]],
  sus2:  [["maj", "min", "sus4", "sus2"], ["maj", "sus2", "sus4", "7"]],
  "7":   [["maj", "min", "7", "sus4"], ["7", "maj7", "m7", "sus4"], ["maj", "7", "maj7", "m7"]],
  maj7:  [["maj", "7", "maj7", "m7"], ["maj", "maj7", "m7", "mMaj7"]],
  m7:    [["maj", "min", "7", "m7"], ["min", "m7", "m7b5", "dim7"], ["7", "maj7", "m7", "sus4"]],
  m7b5:  [["min", "m7", "m7b5", "dim7"], ["dim", "m7", "m7b5", "7"]],
  dim7:  [["dim", "m7", "m7b5", "dim7"], ["min", "dim", "m7b5", "dim7"]],
  mMaj7: [["min", "m7", "maj7", "mMaj7"], ["maj", "min", "maj7", "mMaj7"]]
};

function makeNotationChordChoiceKey(letter = "C", acc = 0, qualityKey = "maj") {
  const safeLetter = NOTATION_LETTER_PC[letter] !== undefined ? letter : "C";
  const safeAcc = acc > 0 ? 1 : (acc < 0 ? -1 : 0);
  const safeQual = NOTATION_CHORD_SPECS[qualityKey] ? qualityKey : "maj";
  return `${safeLetter}:${safeAcc}|${safeQual}`;
}

function parseNotationChordChoiceKey(choiceKey) {
  const raw = String(choiceKey || "C:0|maj");
  const [rootPart, qualPart] = raw.split("|");
  const [rawLetter, rawAcc] = (rootPart || "C:0").split(":");
  const letter = NOTATION_LETTER_PC[rawLetter] !== undefined ? rawLetter : "C";
  const accNum = parseInt(rawAcc, 10);
  const acc = accNum > 0 ? 1 : (accNum < 0 ? -1 : 0);
  const qualityKey = NOTATION_CHORD_SPECS[qualPart] ? qualPart : "maj";
  return { letter, acc, qualityKey };
}

function formatNotationChordSymbol(letter = "C", acc = 0, qualityKey = "maj") {
  const rootName = formatSpelledNotationNote(letter, acc, 4, false);
  const suffix = NOTATION_CHORD_SPECS[qualityKey]?.suffix ?? "";
  return `${rootName}${suffix}`;
}

function getNotationChordChoiceItem(choiceKey) {
  const { letter, acc, qualityKey } = parseNotationChordChoiceKey(choiceKey);
  const symbol = formatNotationChordSymbol(letter, acc, qualityKey);
  const def = getLocalizedChordDef(qualityKey);
  const spelled = spellNotationChord(letter, acc, qualityKey);
  const midiNotes = spelled
    ? spelled.toneSpecs.map((ts, idx) => 60 + ((ts.pc - spelled.rootPc + 12) % 12) + (idx > 0 && ts.deg >= 7 ? 12 : 0))
    : [60, 64, 67];
  return {
    key: makeNotationChordChoiceKey(letter, acc, qualityKey),
    symbol: symbol,
    roman: symbol,
    short: def.short || symbol,
    label: `${symbol} • ${def.label || def.short}`,
    rootLetter: letter,
    rootAcc: acc,
    rootPc: ((NOTATION_LETTER_PC[letter] + acc) % 12 + 12) % 12,
    qualityKey: qualityKey,
    notes: midiNotes.map(m => midiToNote(m))
  };
}

function spellNotationChord(letter, acc, qualityKey) {
  const spec = NOTATION_CHORD_SPECS[qualityKey];
  if (!spec || NOTATION_LETTER_PC[letter] === undefined) return null;
  const safeAcc = acc > 0 ? 1 : (acc < 0 ? -1 : 0);
  const rootPc = ((NOTATION_LETTER_PC[letter] + safeAcc) % 12 + 12) % 12;
  const rootIdx = NOTATION_LETTERS.indexOf(letter);
  const toneSpecs = [];
  for (const [degOff, semiOff] of spec.steps) {
    const tIdx = (rootIdx + degOff) % 7;
    const tLetter = NOTATION_LETTERS[tIdx];
    const targetPc = (rootPc + semiOff) % 12;
    const toneAcc = ((targetPc - NOTATION_LETTER_PC[tLetter] + 18) % 12) - 6;
    if (Math.abs(toneAcc) > 1) return null;
    toneSpecs.push({ deg: degOff, letterIdx: tIdx, letter: tLetter, acc: toneAcc, pc: targetPc });
  }
  return { letter, acc: safeAcc, rootPc, qualityKey, toneSpecs };
}

function getNotationInversionLabel(inversion) {
  if (inversion === 1) return tr("1. Umkehrung", "1st inversion");
  if (inversion === 2) return tr("2. Umkehrung", "2nd inversion");
  if (inversion === 3) return tr("3. Umkehrung", "3rd inversion");
  return tr("Grundstellung", "Root position");
}

function pickNotationChordQualityFamily(level, targetQualityKey, rootLetter, rootAcc) {
  const cfg = NOTATION_CHORD_LEVELS[level] || NOTATION_CHORD_LEVELS[1];
  const validInPool = cfg.qualities.filter(q => Boolean(spellNotationChord(rootLetter, rootAcc, q)));
  const familyMap = cfg.sevenths ? NOTATION_CHORD_FAMILIES_FULL : NOTATION_CHORD_FAMILIES_TRIAD;
  const templates = familyMap[targetQualityKey] || [];
  const validTemplates = templates.filter(tpl => tpl.every(q => validInPool.includes(q)));
  let group = validTemplates.length > 0
    ? [...validTemplates[Math.floor(Math.random() * validTemplates.length)]]
    : [targetQualityKey];

  for (const q of validInPool) {
    if (group.length >= 4) break;
    if (!group.includes(q)) group.push(q);
  }
  group = group.slice(0, 4);
  group.sort((a, b) => NOTATION_CHORD_QUALITY_ORDER.indexOf(a) - NOTATION_CHORD_QUALITY_ORDER.indexOf(b));
  return group;
}

function pickNotationChordDistractorRoot(targetChord, qualityGroup, keySig, lowestTone, inversion) {
  const { letter: rootLetter, acc: rootAcc, rootPc } = targetChord;
  const rootIdx = NOTATION_LETTERS.indexOf(rootLetter);
  const candidates = [];
  const seen = new Set([`${rootLetter}:${rootAcc}`]);
  const pushCandidate = (letter, acc) => {
    const k = `${letter}:${acc}`;
    if (seen.has(k) || NOTATION_LETTER_PC[letter] === undefined) return;
    const candPc = ((NOTATION_LETTER_PC[letter] + acc) % 12 + 12) % 12;
    if (candPc === rootPc) return;
    seen.add(k);
    candidates.push({ letter, acc });
  };

  // Bei Umkehrungen zuerst den Basston als verlockenden Alternativ-Grundton anbieten
  if (inversion > 0 && lowestTone && lowestTone.letter) {
    pushCandidate(lowestTone.letter, lowestTone.accidental || 0);
    if (keySig !== "none") {
      pushCandidate(lowestTone.letter, getKeySignatureAccidentalForLetter(keySig, lowestTone.letter));
    }
  }

  // Nachbartöne (+1/-1) und Terz-/Schlüssel-Sprünge (+2/-2)
  const stepDeltas = [1, -1, 2, -2, 3, -3, 4, -4];
  // Reihenfolge leicht durchmischen, damit nicht immer derselbe Abstand gewinnt
  for (let i = stepDeltas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [stepDeltas[i], stepDeltas[j]] = [stepDeltas[j], stepDeltas[i]];
  }
  for (const d of stepDeltas) {
    const l = NOTATION_LETTERS[(rootIdx + d + 7) % 7];
    const sigAcc = keySig !== "none" ? getKeySignatureAccidentalForLetter(keySig, l) : 0;
    pushCandidate(l, sigAcc);
    if (sigAcc !== 0) pushCandidate(l, 0);
  }
  // Rückfall auf Stammtöne
  NOTATION_LETTERS.forEach(l => pushCandidate(l, 0));

  // Kein zweiter richtiger Name: E–A–H ist zugleich Esus4 und Asus2, auch C+ und E+ bestehen aus denselben Tönen.
  const getToneSet = chord => chord.toneSpecs.map(tone => tone.pc).sort((a, b) => a - b).join();
  const targetToneSet = getToneSet(targetChord);
  for (const cand of candidates) {
    const chords = qualityGroup.map(q => spellNotationChord(cand.letter, cand.acc, q));
    if (chords.every(chord => chord && getToneSet(chord) !== targetToneSet)) return cand;
  }
  return null;
}

function buildNotationChordItem(ex, prevItem = null) {
  const lvl = Math.max(1, Math.min(4, parseInt(ex.level, 10) || 1));
  const cfg = NOTATION_CHORD_LEVELS[lvl] || NOTATION_CHORD_LEVELS[1];
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const extraRoots = [
    { letter: "F", acc: 1 },
    { letter: "B", acc: -1 },
    { letter: "E", acc: -1 },
    { letter: "A", acc: -1 },
    { letter: "C", acc: 1 }
  ];

  for (let attempt = 0; attempt < 60; attempt++) {
    const clefId = cfg.clefs[Math.floor(Math.random() * cfg.clefs.length)];
    let qualityKey = cfg.qualities[Math.floor(Math.random() * cfg.qualities.length)];
    // Gewichtung: gebräuchliche Typen (Dur, Moll, Dom.7, Maj7, Moll7, Sus4) etwas häufiger
    if (lvl === 4 && Math.random() < 0.45) {
      const coreL4 = ["maj", "min", "7", "sus4", "m7", "maj7"];
      qualityKey = coreL4[Math.floor(Math.random() * coreL4.length)];
    } else if (lvl <= 3 && Math.random() < 0.35) {
      const coreTriad = ["maj", "min", "sus4", "dim"];
      qualityKey = coreTriad[Math.floor(Math.random() * coreTriad.length)];
    }

    let rootLetter = NOTATION_LETTERS[Math.floor(Math.random() * 7)];
    let rootAcc = 0;
    if (keySig !== "none") {
      rootAcc = Math.random() < 0.8
        ? getKeySignatureAccidentalForLetter(keySig, rootLetter)
        : 0;
    } else if ((lvl >= 3 && Math.random() < 0.24) || (lvl === 2 && Math.random() < 0.14)) {
      const pick = extraRoots[Math.floor(Math.random() * extraRoots.length)];
      rootLetter = pick.letter;
      rootAcc = pick.acc;
    }

    // Eindeutige Standard-Grundtöne bevorzugen (keine theoretischen Eis/His/Ces/Fes-Grundtöne)
    if (
      (rootAcc === 1 && (rootLetter === "E" || rootLetter === "B")) ||
      (rootAcc === -1 && (rootLetter === "C" || rootLetter === "F"))
    ) {
      rootAcc = 0;
    }

    const spelled = spellNotationChord(rootLetter, rootAcc, qualityKey);
    if (!spelled) continue;

    const qualityGroup = pickNotationChordQualityFamily(lvl, qualityKey, rootLetter, rootAcc);
    if (qualityGroup.length < 4) continue;

    const size = spelled.toneSpecs.length;
    const inversion = cfg.inversions && Math.random() < 0.65
      ? Math.floor(Math.random() * size)
      : 0;
    const voiced = spelled.toneSpecs.slice(inversion).concat(spelled.toneSpecs.slice(0, inversion));

    const offsets = [0];
    for (let i = 1; i < voiced.length; i++) {
      let d = (voiced[i].letterIdx - voiced[i - 1].letterIdx + 7) % 7;
      if (d === 0) d = 7;
      offsets.push(offsets[i - 1] + d);
    }
    const span = offsets[offsets.length - 1];
    const lowSteps = [];
    for (let s = cfg.minStep; s + span <= cfg.maxStep; s++) {
      const probe = getNotationNoteFromStaffStep(clefId, s, 0);
      if (NOTATION_LETTERS.indexOf(probe.letter) === voiced[0].letterIdx) lowSteps.push(s);
    }
    if (lowSteps.length === 0) continue;
    const baseStep = lowSteps[Math.floor(Math.random() * lowSteps.length)];

    const tones = offsets.map((o, idx) =>
      getNotationNoteFromStaffStep(clefId, baseStep + o, voiced[idx].acc, keySig)
    );
    const symbol = formatNotationChordSymbol(rootLetter, rootAcc, qualityKey);
    const targetChoiceKey = makeNotationChordChoiceKey(rootLetter, rootAcc, qualityKey);

    if (prevItem?.isChord && prevItem.key === targetChoiceKey && prevItem.staffStep === baseStep && attempt < 45) {
      continue;
    }

    const distractorRoot = pickNotationChordDistractorRoot(spelled, qualityGroup, keySig, tones[0], inversion);
    if (!distractorRoot) continue;

    const groupA = qualityGroup.map(q => makeNotationChordChoiceKey(rootLetter, rootAcc, q));
    const groupB = qualityGroup.map(q => makeNotationChordChoiceKey(distractorRoot.letter, distractorRoot.acc, q));
    const choices = Math.random() < 0.5 ? [...groupA, ...groupB] : [...groupB, ...groupA];

    const toneNames = tones.map(t => t.shortName).join(" – ");
    const invDesc = getNotationInversionLabel(inversion);
    return {
      ...tones[0],
      isChord: true,
      key: targetChoiceKey,
      qualityKey: qualityKey,
      rootLetter: rootLetter,
      rootAcc: rootAcc,
      rootPc: spelled.rootPc,
      chordTones: tones,
      pcs: [...new Set(tones.map(t => t.pc))],
      playNotes: tones.map(t => t.noteName),
      chordSymbol: symbol,
      inversion: inversion,
      inversionDesc: invDesc,
      chordSize: size,
      choices: choices,
      displayName: symbol,
      shortName: symbol,
      toneNames: toneNames,
      ledgerDesc: getNotationLedgerDescription(tones[0].staffStep)
    };
  }

  // Rückfall: E-Dur im Violinschlüssel gegen D-Dur-Familie
  const fbTones = [
    getNotationNoteFromStaffStep("treble", 0, 0, keySig),
    getNotationNoteFromStaffStep("treble", 2, 1, keySig),
    getNotationNoteFromStaffStep("treble", 4, 0, keySig)
  ];
  const fbKey = makeNotationChordChoiceKey("E", 0, "maj");
  const fbGroup = ["maj", "min", "dim", "sus4"];
  const fbSymbol = formatNotationChordSymbol("E", 0, "maj");
  return {
    ...fbTones[0],
    isChord: true,
    key: fbKey,
    qualityKey: "maj",
    rootLetter: "E",
    rootAcc: 0,
    rootPc: 4,
    chordTones: fbTones,
    pcs: fbTones.map(t => t.pc),
    playNotes: fbTones.map(t => t.noteName),
    chordSymbol: fbSymbol,
    inversion: 0,
    inversionDesc: getNotationInversionLabel(0),
    chordSize: 3,
    choices: [
      ...fbGroup.map(q => makeNotationChordChoiceKey("E", 0, q)),
      ...fbGroup.map(q => makeNotationChordChoiceKey("G", 0, q))
    ],
    displayName: fbSymbol,
    shortName: fbSymbol,
    toneNames: fbTones.map(t => t.shortName).join(" – "),
    ledgerDesc: getNotationLedgerDescription(fbTones[0].staffStep)
  };
}

function pickNotationGrandClef(ex) {
  const hist = Array.isArray(ex.grandClefHistory) ? ex.grandClefHistory : [];
  let clefId = Math.random() < 0.5 ? "treble" : "bass";
  // Höchstens zwei Noten hintereinander im selben System
  if (hist.length >= 2 && hist[hist.length - 1] === hist[hist.length - 2]) {
    clefId = hist[hist.length - 1] === "treble" ? "bass" : "treble";
  }
  ex.grandClefHistory = [...hist.slice(-3), clefId];
  return clefId;
}

function findNotationStaffStepsForLetter(clefId, letterIdx, minStep, maxStep) {
  const res = [];
  for (let s = minStep; s <= maxStep; s++) {
    const probe = getNotationNoteFromStaffStep(clefId, s, 0);
    if (NOTATION_LETTERS.indexOf(probe.letter) === letterIdx) res.push(s);
  }
  return res;
}

function buildNotationGrandMultiEntry(trebleTones, bassTones, keySig, chordSymbol = "") {
  const sortedBass = [...bassTones].sort((a, b) => a.midi - b.midi);
  const sortedTreble = [...trebleTones].sort((a, b) => a.midi - b.midi);
  const allTones = [...sortedBass, ...sortedTreble].sort((a, b) => a.midi - b.midi);
  const targetMidis = [...new Set(allTones.map(t => t.midi))].sort((a, b) => a - b);
  const pcs = [...new Set(allTones.map(t => t.pc))];
  const lhText = sortedBass.map(t => t.displayName).join("–");
  const rhText = sortedTreble.map(t => t.displayName).join("–");
  const handSummary = `${lhText} + ${rhText}`;
  const displayName = chordSymbol ? `${chordSymbol} (${handSummary})` : handSummary;

  return {
    ...allTones[0],
    isGrandMulti: true,
    isChord: true,
    clefId: "grand",
    keySignatureId: keySig,
    trebleTones: sortedTreble,
    bassTones: sortedBass,
    chordTones: allTones,
    targetMidis,
    pcs,
    playNotes: allTones.map(t => t.noteName),
    chordSymbol: chordSymbol || "",
    displayName,
    shortName: chordSymbol || handSummary,
    toneNames: allTones.map(t => t.displayName).join(" · "),
    handSummary,
    key: `grand:${targetMidis.join(",")}`
  };
}

function pickNotationGrandSingleNote(ex, prevNote = null) {
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const clefId = pickNotationGrandClef(ex);
  if ((ex.level || 1) === 1) {
    return pickRandomNotationNoteItem(clefId, 1, prevNote, keySig);
  }
  // Stufe 2: ±2 Hilfslinien + Versetzungszeichen (♯/♭)
  for (let attempt = 0; attempt < 24; attempt++) {
    const step = -4 + Math.floor(Math.random() * 17); // -4..12 (±2 Hilfslinien)
    const probe = getNotationNoteFromStaffStep(clefId, step, 0, keySig);
    let acc = getKeySignatureAccidentalForLetter(keySig, probe.letter);
    if (keySig === "none" && Math.random() < 0.36) {
      acc = Math.random() < 0.5 ? 1 : -1;
      // Doppelte Enharmonik (Eis/His/Ces/Fes) vermeiden
      if ((probe.letter === "E" || probe.letter === "B") && acc === 1) acc = 0;
      if ((probe.letter === "C" || probe.letter === "F") && acc === -1) acc = 0;
    } else if (keySig !== "none" && Math.random() < 0.14) {
      acc = acc === 0 ? (Math.random() < 0.5 ? 1 : -1) : 0;
      if ((probe.letter === "E" || probe.letter === "B") && acc === 1) acc = getKeySignatureAccidentalForLetter(keySig, probe.letter);
      if ((probe.letter === "C" || probe.letter === "F") && acc === -1) acc = getKeySignatureAccidentalForLetter(keySig, probe.letter);
    }
    const item = getNotationNoteFromStaffStep(clefId, step, acc, keySig);
    if (prevNote && prevNote.midi === item.midi && attempt < 18) continue;
    return item;
  }
  return pickRandomNotationNoteItem(clefId, 2, prevNote, keySig);
}

const GRAND_STAFF_CHORD_ROOTS_EASY = [
  { letter: "C", acc: 0 }, { letter: "D", acc: 0 }, { letter: "E", acc: 0 },
  { letter: "F", acc: 0 }, { letter: "G", acc: 0 }, { letter: "A", acc: 0 },
  { letter: "B", acc: -1 }, { letter: "E", acc: -1 }
];
const GRAND_STAFF_CHORD_ROOTS_ALL = [
  ...GRAND_STAFF_CHORD_ROOTS_EASY,
  { letter: "B", acc: 0 }, { letter: "A", acc: -1 }, { letter: "D", acc: -1 }, { letter: "F", acc: 1 }
];

function buildNotationGrandDyadItem(ex, prevNote = null, extended = false) {
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const bassMin = extended ? -2 : 0;
  const bassMax = extended ? 9 : 8;
  const trebleMin = extended ? -3 : -2;
  const trebleMax = extended ? 10 : 8;
  // Harmonisch angenehme Zweihand-Abstände in diatonischen Stufen (Terz, Quarte, Quinte, Sexte, Oktave, Dezime)
  const goodSemiMod = new Set([0, 3, 4, 5, 7, 8, 9]);

  for (let attempt = 0; attempt < 48; attempt++) {
    const bStep = bassMin + Math.floor(Math.random() * (bassMax - bassMin + 1));
    const tStep = trebleMin + Math.floor(Math.random() * (trebleMax - trebleMin + 1));
    const bProbe = getNotationNoteFromStaffStep("bass", bStep, 0, keySig);
    const tProbe = getNotationNoteFromStaffStep("treble", tStep, 0, keySig);
    let bAcc = getKeySignatureAccidentalForLetter(keySig, bProbe.letter);
    let tAcc = getKeySignatureAccidentalForLetter(keySig, tProbe.letter);
    if (extended && keySig === "none") {
      if (Math.random() < 0.24 && !["E", "B"].includes(bProbe.letter)) bAcc = 1;
      if (Math.random() < 0.24 && !["C", "F"].includes(tProbe.letter)) tAcc = -1;
    }
    const bTone = getNotationNoteFromStaffStep("bass", bStep, bAcc, keySig);
    const tTone = getNotationNoteFromStaffStep("treble", tStep, tAcc, keySig);
    const diff = tTone.midi - bTone.midi;
    if (diff < 7 || diff > 24) continue;
    if (!goodSemiMod.has(((diff % 12) + 12) % 12) && attempt < 36) continue;
    if (prevNote?.isGrandMulti && prevNote.targetMidis?.join(",") === `${bTone.midi},${tTone.midi}` && attempt < 40) continue;
    return buildNotationGrandMultiEntry([tTone], [bTone], keySig);
  }
  const fbBass = getNotationNoteFromStaffStep("bass", 3, 0, keySig);
  const fbTreble = getNotationNoteFromStaffStep("treble", 0, 0, keySig);
  return buildNotationGrandMultiEntry([fbTreble], [fbBass], keySig);
}

function buildNotationGrandChordVoicingItem(ex, prevNote = null, allowSevenths = false) {
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const rootsPool = allowSevenths ? GRAND_STAFF_CHORD_ROOTS_ALL : GRAND_STAFF_CHORD_ROOTS_EASY;
  const qualities = allowSevenths
    ? ["maj", "min", "maj7", "dom7", "min7"]
    : ["maj", "min"];

  for (let attempt = 0; attempt < 60; attempt++) {
    const rSpec = rootsPool[Math.floor(Math.random() * rootsPool.length)];
    const qKey = qualities[Math.floor(Math.random() * qualities.length)];
    const spelled = spellNotationChord(rSpec.letter, rSpec.acc, qKey);
    if (!spelled || !Array.isArray(spelled.toneSpecs) || spelled.toneSpecs.length < 3) continue;

    const specs = spelled.toneSpecs;
    const isSeventh = specs.length >= 4;
    let bassSpecs;
    let trebleSpecs;

    if (isSeventh) {
      // Vierklang auf beide Hände aufgeteilt: (1+5) links + (3+7) rechts oder (1+7) links + (3+5) rechts
      if (Math.random() < 0.55) {
        bassSpecs = [specs[0], specs[2]];
        trebleSpecs = [specs[1], specs[3]];
      } else {
        bassSpecs = [specs[0], specs[3]];
        trebleSpecs = [specs[1], specs[2]];
      }
    } else if (Math.random() < 0.5) {
      // Klassisches Klavier-Voicing: Basston links + Dreiklang rechts (inkl. Umkehrung)
      const inv = Math.floor(Math.random() * 3);
      bassSpecs = [specs[0]];
      trebleSpecs = specs.slice(inv).concat(specs.slice(0, inv));
    } else {
      // Offene 3-stimmige Verteilung auf beide Hände: (1+5) links + (3) rechts oder (1) links + (3+5) rechts
      if (Math.random() < 0.6) {
        bassSpecs = [specs[0], specs[2]];
        trebleSpecs = [specs[1]];
      } else {
        bassSpecs = [specs[0]];
        trebleSpecs = [specs[1], specs[2]];
      }
    }

    const buildHandTones = (clefId, handSpecs, minStep, maxStep) => {
      const offsets = [0];
      for (let i = 1; i < handSpecs.length; i++) {
        let d = (handSpecs[i].letterIdx - handSpecs[i - 1].letterIdx + 7) % 7;
        if (d === 0) d = 7;
        offsets.push(offsets[i - 1] + d);
      }
      const span = offsets[offsets.length - 1];
      if (span > 7) return null; // pro Hand höchstens eine Oktave Spannweite
      const candidates = findNotationStaffStepsForLetter(clefId, handSpecs[0].letterIdx, minStep, maxStep - span);
      if (candidates.length === 0) return null;
      const baseStep = candidates[Math.floor(Math.random() * candidates.length)];
      return offsets.map((o, idx) => getNotationNoteFromStaffStep(clefId, baseStep + o, handSpecs[idx].acc, keySig));
    };

    const bassTones = buildHandTones("bass", bassSpecs, -1, 8);
    const trebleTones = buildHandTones("treble", trebleSpecs, -2, 9);
    if (!bassTones || !trebleTones) continue;
    // Keine überkreuzten Hände
    if (trebleTones[0].midi <= bassTones[bassTones.length - 1].midi + 1) continue;

    const symbol = formatNotationChordSymbol(rSpec.letter, rSpec.acc, qKey);
    const entry = buildNotationGrandMultiEntry(trebleTones, bassTones, keySig, symbol);
    if (prevNote?.isGrandMulti && prevNote.key === entry.key && attempt < 48) continue;
    return entry;
  }

  // Rückfall: C-Dur (C3 links + E4–G4 rechts)
  const fbBass = [getNotationNoteFromStaffStep("bass", 3, 0, keySig)];
  const fbTreble = [
    getNotationNoteFromStaffStep("treble", 0, 0, keySig),
    getNotationNoteFromStaffStep("treble", 2, 0, keySig)
  ];
  return buildNotationGrandMultiEntry(fbTreble, fbBass, keySig, "C");
}

function buildNotationGrandItem(ex, prevNote = null) {
  const lvl = Math.max(1, Math.min(5, parseInt(ex?.level, 10) || 1));
  if (lvl <= 2) return pickNotationGrandSingleNote(ex, prevNote);
  if (lvl === 3) return buildNotationGrandDyadItem(ex, prevNote, false);
  if (lvl === 4) return buildNotationGrandChordVoicingItem(ex, prevNote, false);
  // Stufe 5: Meisterstufe Blattspiel – Mix aus Zweiklängen, Dreiklängen & Septakkorden in beiden Systemen
  const roll = Math.random();
  if (roll < 0.22) return buildNotationGrandDyadItem(ex, prevNote, true);
  return buildNotationGrandChordVoicingItem(ex, prevNote, true);
}

function buildNextNotationQueueNote(ex, prevNote = null) {
  if (isNotationChordMode(ex.type)) return buildNotationChordItem(ex, prevNote);
  if (isNotationGrandMode(ex.type)) {
    return buildNotationGrandItem(ex, prevNote);
  }
  let clefId = ex.baseClefId || "treble";
  if (ex.isMixedClef && !state.exam?.active) {
    // Im Schlüssel-Mix alle 3 Noten geordnet den Schlüssel wechseln (mit kleinem Wechsel-Schlüssel)
    ex.mixedCounter = (ex.mixedCounter || 0);
    if (prevNote && ex.mixedCounter > 0 && ex.mixedCounter % 3 === 0) {
      const nextIdx = ((ex.mixedClefCursor || 0) + 1) % NOTATION_ACTIVE_CLEFS.length;
      ex.mixedClefCursor = nextIdx;
    }
    clefId = NOTATION_ACTIVE_CLEFS[ex.mixedClefCursor || 0];
    ex.mixedCounter += 1;
  }
  return pickRandomNotationNoteItem(clefId, ex.level, prevNote, ex.keySignatureId || "none");
}

/**
 * Die Notenreihe hat keine Taktstriche: Ein Versetzungszeichen gilt also für alle folgenden Noten an derselben Stelle.
 * Weicht eine davon ab (F nach Fis), bekommt sie ihr eigenes Zeichen und behält es beim Weiterrücken.
 */
function markNotationQueueSigns(ex) {
  const valid = new Map();
  const mark = tone => {
    const place = `${tone.clefId}|${tone.staffStep}`;
    const needsSign = !tone.shownAccidental && valid.has(place) && valid.get(place) !== tone.accidental;
    valid.set(place, tone.accidental);
    return needsSign ? { ...tone, shownAccidental: tone.accidental || "nat" } : tone;
  };
  ex.notationQueue.forEach((item, idx, queue) => {
    if (item.isGrandMulti) {
      const trebleTones = item.trebleTones.map(mark);
      const bassTones = item.bassTones.map(mark);
      queue[idx] = { ...item, trebleTones, bassTones, chordTones: [...bassTones, ...trebleTones].sort((a, b) => a.midi - b.midi) };
    } else if (item.isChord) {
      const chordTones = item.chordTones.map(mark);
      queue[idx] = { ...item, chordTones, shownAccidental: chordTones[0].shownAccidental };
    } else {
      queue[idx] = mark(item);
    }
  });
}

function populateNotationExerciseQueue(ex) {
  if (!ex) return;
  if (ex.isNotationEntry) return populateNotationBuild(ex);
  if (ex.isIntervalReading) return populateNotationInterval(ex);
  const isGrandMultiLvl = Boolean(ex.isGrandStaff && (ex.level || 1) >= 3);
  const queueLen = state.exam?.active ? 1 : ((ex.isChordReading || isGrandMultiLvl) ? 5 : NOTATION_QUEUE_SIZE);
  ex.notationQueue = [];
  ex.mixedCounter = 0;
  for (let i = 0; i < queueLen; i++) {
    const prev = i > 0 ? ex.notationQueue[i - 1] : null;
    ex.notationQueue.push(buildNextNotationQueueNote(ex, prev));
  }
  markNotationQueueSigns(ex);
  ex.targetItem = ex.notationQueue[0] || null;
  ex.choices = ex.isChordReading && Array.isArray(ex.targetItem?.choices) ? [...ex.targetItem.choices] : [];
  ex.keyName = getLocalizedNotationClefName(ex.targetItem?.clefId || ex.baseClefId || "treble");
}

const _notationSymbolsRecentIds = [];

function shuffleNotationArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateNotationSymbolsExercise(levelOverride = null) {
  const lvl = Math.max(1, Math.min(5, parseInt(levelOverride ?? state.settings.notationDifficulty, 10) || 1));
  const scope = `notation-symbols:${lvl}`;
  // Heruntergezählt wird nur einmal pro Aufgabe, in pickSessionReviewKey()

  const levelPool = lvl === 5
    ? NOTATION_TERMS_CATALOG
    : NOTATION_TERMS_CATALOG.filter(item => item.level === lvl);
  const allowFlow = lvl === 4 || lvl === 5;
  const flowChance = lvl === 4 ? 0.34 : 0.18;

  // Fällige Wiederholung aus dem Sitzungs-Gedächtnis bevorzugen
  const allReviewKeys = [
    ...levelPool.map(e => `term:${e.id}`),
    ...(allowFlow ? NOTATION_FLOW_SCENARIOS.map(s => `flow:${s.id}`) : [])
  ];
  const lastId = _notationSymbolsRecentIds[_notationSymbolsRecentIds.length - 1] || null;
  const dueReviewKey = pickSessionReviewKey(scope, allReviewKeys, lastId);

  let chosenFlow = null;
  let chosenEntry = null;

  if (dueReviewKey && dueReviewKey.startsWith("flow:") && allowFlow) {
    const fid = dueReviewKey.slice(5);
    chosenFlow = NOTATION_FLOW_SCENARIOS.find(s => s.id === fid) || null;
  } else if (dueReviewKey && dueReviewKey.startsWith("term:")) {
    const tid = dueReviewKey.slice(5);
    chosenEntry = levelPool.find(e => e.id === tid) || null;
  }

  if (!chosenFlow && !chosenEntry) {
    if (allowFlow && Math.random() < flowChance) {
      const flowCandidates = NOTATION_FLOW_SCENARIOS.filter(s => !_notationSymbolsRecentIds.slice(-3).includes(`flow:${s.id}`));
      const pool = flowCandidates.length ? flowCandidates : NOTATION_FLOW_SCENARIOS;
      chosenFlow = pickWeightedReviewItem(scope, pool, s => `flow:${s.id}`);
    } else {
      const recentWindow = Math.min(6, Math.max(2, Math.floor(levelPool.length / 2)));
      const recentSlice = _notationSymbolsRecentIds.slice(-recentWindow);
      const fresh = levelPool.filter(e => !recentSlice.includes(`term:${e.id}`));
      const pool = fresh.length ? fresh : levelPool;
      chosenEntry = pickWeightedReviewItem(scope, pool, e => `term:${e.id}`);
    }
  }

  let ex;
  if (chosenFlow) {
    const recentKey = `flow:${chosenFlow.id}`;
    _notationSymbolsRecentIds.push(recentKey);
    if (_notationSymbolsRecentIds.length > 16) _notationSymbolsRecentIds.shift();

    const flowTxt = getNotationFlowText(chosenFlow.id);
    const choiceObjs = shuffleNotationArray([
      { key: chosenFlow.correctOrder, text: chosenFlow.correctOrder, isCorrect: true },
      ...chosenFlow.wrongOrders.slice(0, 3).map(ord => ({ key: ord, text: ord, isCorrect: false }))
    ]);

    ex = {
      type: "notation-symbols",
      isNotationSymbols: true,
      level: lvl,
      promptKind: "flow-order",
      reviewScope: scope,
      reviewKey: recentKey,
      flowScenarioId: chosenFlow.id,
      promptTitle: flowTxt.title,
      promptQuestion: flowTxt.prompt,
      choices: choiceObjs.map(c => c.key),
      symbolChoiceMeta: Object.fromEntries(choiceObjs.map(c => [c.key, {
        key: c.key,
        text: c.text,
        isFlowOrder: true
      }])),
      targetItem: {
        key: chosenFlow.correctOrder,
        displayName: chosenFlow.correctOrder,
        termLabel: flowTxt.title,
        explanation: flowTxt.desc,
        tip: "",
        flowScenarioId: chosenFlow.id
      },
      isSolved: false,
      hintRevealed: false,
      notationPanelState: "",
      advanceTimerId: null,
      advanceToken: 0,
      bars: []
    };
  } else {
    const entry = chosenEntry || levelPool[0];
    const recentKey = `term:${entry.id}`;
    _notationSymbolsRecentIds.push(recentKey);
    if (_notationSymbolsRecentIds.length > 16) _notationSymbolsRecentIds.shift();

    // Fragetyp wählen: „meaning-to-symbol“ (~38 % wenn visuell starkes Symbol & genug Symbol-Distraktoren im Pool)
    const symbolCandidatesPool = levelPool.filter(e => e.id !== entry.id && e.canBeSymbolChoice);
    const useMeaningToSymbol = Boolean(entry.canBeSymbolChoice && symbolCandidatesPool.length >= 3 && Math.random() < 0.38);
    const promptKind = useMeaningToSymbol ? "meaning-to-symbol" : "symbol-to-meaning";

    // 3 plausible Distraktoren bauen (zuerst confusables, dann gleiche Gruppe, dann Gesamtpool)
    const distractors = [];
    const addCandidate = (cand) => {
      if (!cand || cand.id === entry.id) return;
      if (distractors.some(d => d.id === cand.id)) return;
      if (useMeaningToSymbol && !cand.canBeSymbolChoice) return;
      // Sicherstellen, dass keine zwei Kacheln denselben Text haben
      const candTxt = getNotationTermText(cand.id).short;
      const entryTxt = getNotationTermText(entry.id).short;
      if (!useMeaningToSymbol && (candTxt === entryTxt || distractors.some(d => getNotationTermText(d.id).short === candTxt))) return;
      distractors.push(cand);
    };

    shuffleNotationArray(entry.confusables || []).forEach(cid => {
      if (distractors.length < 3) addCandidate(getNotationTermEntry(cid));
    });
    if (distractors.length < 3) {
      shuffleNotationArray(levelPool.filter(e => e.group === entry.group)).forEach(c => {
        if (distractors.length < 3) addCandidate(c);
      });
    }
    if (distractors.length < 3) {
      shuffleNotationArray(NOTATION_TERMS_CATALOG.filter(e => e.group === entry.group)).forEach(c => {
        if (distractors.length < 3) addCandidate(c);
      });
    }
    if (distractors.length < 3) {
      shuffleNotationArray(NOTATION_TERMS_CATALOG).forEach(c => {
        if (distractors.length < 3) addCandidate(c);
      });
    }

    const allEntries = shuffleNotationArray([entry, ...distractors.slice(0, 3)]);
    const targetTxt = getNotationTermText(entry.id);

    const choiceMeta = {};
    allEntries.forEach(item => {
      const itemTxt = getNotationTermText(item.id);
      choiceMeta[item.id] = {
        key: item.id,
        term: getNotationTermTitle(item),
        abbr: item.abbr,
        svgKey: item.svgKey,
        short: itemTxt.short,
        isSvgChoice: useMeaningToSymbol
      };
    });

    ex = {
      type: "notation-symbols",
      isNotationSymbols: true,
      level: lvl,
      promptKind: promptKind,
      reviewScope: scope,
      reviewKey: recentKey,
      termId: entry.id,
      svgKey: entry.svgKey,
      group: entry.group,
      promptTitle: getNotationTermTitle(entry),
      promptAbbr: entry.abbr,
      promptQuestion: useMeaningToSymbol ? targetTxt.short : "",
      choices: allEntries.map(e => e.id),
      symbolChoiceMeta: choiceMeta,
      targetItem: {
        key: entry.id,
        displayName: useMeaningToSymbol ? `${getNotationTermTitle(entry)} (${entry.abbr})` : targetTxt.short,
        termLabel: getNotationTermTitle(entry),
        abbr: entry.abbr,
        shortMeaning: targetTxt.short,
        explanation: targetTxt.desc,
        tip: targetTxt.tip,
        svgKey: entry.svgKey
      },
      isSolved: false,
      hintRevealed: false,
      notationPanelState: "",
      advanceTimerId: null,
      advanceToken: 0,
      bars: []
    };
  }

  state.currentExercise = ex;
}

function refreshNotationSymbolExerciseLocalization(ex) {
  if (!ex || !ex.isNotationSymbols) return;
  if (ex.promptKind === "flow-order" && ex.flowScenarioId) {
    const flowTxt = getNotationFlowText(ex.flowScenarioId);
    ex.promptTitle = flowTxt.title;
    ex.promptQuestion = flowTxt.prompt;
    if (ex.targetItem) {
      ex.targetItem.termLabel = flowTxt.title;
      ex.targetItem.explanation = flowTxt.desc;
    }
    return;
  }
  const entry = getNotationTermEntry(ex.termId);
  if (!entry) return;
  const targetTxt = getNotationTermText(entry.id);
  const useMeaningToSymbol = ex.promptKind === "meaning-to-symbol";
  ex.promptQuestion = useMeaningToSymbol ? targetTxt.short : "";
  if (ex.targetItem) {
    ex.targetItem.displayName = useMeaningToSymbol ? `${getNotationTermTitle(entry)} (${entry.abbr})` : targetTxt.short;
    ex.targetItem.shortMeaning = targetTxt.short;
    ex.targetItem.explanation = targetTxt.desc;
    ex.targetItem.tip = targetTxt.tip;
  }
  if (ex.symbolChoiceMeta) {
    Object.keys(ex.symbolChoiceMeta).forEach(cid => {
      const cEntry = getNotationTermEntry(cid);
      if (cEntry) {
        ex.symbolChoiceMeta[cid].short = getNotationTermText(cid).short;
      }
    });
  }
}

function generateNotationExercise(modeOverride = state.settings.mode) {
  if (state.currentExercise?.isChordReading || state.currentExercise?.isIntervalReading) {
    cancelNotationTileAdvance(state.currentExercise);
  }
  if (state.currentExercise?.isNotationSymbols && typeof cancelNotationSymbolAdvance === "function") {
    cancelNotationSymbolAdvance(state.currentExercise);
  }
  const mode = isNotationMode(modeOverride) ? modeOverride : "notation-treble";
  if (isNotationTheoryMode(mode)) {
    state.currentExercise = generateNotationTheoryExercise(mode);
    return;
  }
  if (isNotationSymbolsMode(mode)) {
    generateNotationSymbolsExercise();
    return;
  }
  const isGrand = isNotationGrandMode(mode);
  const maxLvl = getNotationMaxLevel(mode);
  const lvl = Math.max(1, Math.min(maxLvl, parseInt(getExerciseModeCurrentLevel(mode), 10) || 1));
  const keyMode = normalizeNotationKeyMode(state.settings.notationKeyMode);
  const initialKeySig = resolveNotationKeySignatureId(keyMode);
  const isMixed = mode === "notation-mixed";
  const initialClef = isMixed
    ? NOTATION_ACTIVE_CLEFS[Math.floor(Math.random() * NOTATION_ACTIVE_CLEFS.length)]
    : (isNotationChordMode(mode) ? (NOTATION_CHORD_LEVELS[lvl]?.clefs?.[0] || "treble") : getNotationClefFromMode(mode));
  const lvlCfg = NOTATION_LEVELS[Math.min(4, lvl)] || NOTATION_LEVELS[1];

  const ex = {
    type: mode,
    level: lvl,
    notationKeyMode: keyMode,
    keySignatureId: initialKeySig,
    keySignaturePhraseProgress: 0,
    keySignaturePhraseLength: NOTATION_KEY_PHRASE_LEN,
    allowAccidentals: Boolean(lvlCfg.allowAccidentals || (isGrand && lvl >= 2) || initialKeySig !== "none"),
    isMixedClef: isMixed,
    isGrandStaff: isGrand,
    isChordReading: isNotationChordMode(mode),
    isNotationEntry: isNotationEntryMode(mode),
    isMelodyEntry: mode === "notation-melody-entry",
    isChordBuilding: mode === "notation-chord-build",
    isIntervalReading: isNotationIntervalMode(mode),
    chordFoundPcs: [],
    grandFoundMidis: [],
    chordAdvanceLock: false,
    chordAdvanceToken: 0,
    chordAdvanceTimerId: null,
    choices: [],
    grandClefHistory: [],
    baseClefId: initialClef,
    mixedClefCursor: Math.max(0, NOTATION_ACTIVE_CLEFS.indexOf(initialClef)),
    mixedCounter: 0,
    rootMidi: 60,
    notationQueue: [],
    notationSolvedCount: 0,
    notationSkippedCount: 0,
    notationDidShift: false,
    notationPanelState: "",
    notationLastFeedback: null,
    targetItem: null,
    bars: []
  };

  populateNotationExerciseQueue(ex);
  state.currentExercise = ex;
}

function refreshNotationQueueLocalization(ex) {
  if (!ex || !Array.isArray(ex.notationQueue)) return;
  if (ex.isNotationEntry) return updateNotationEntryQueue(ex);
  if (ex.isIntervalReading) return localizeNotationInterval(ex);
  const exSig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  ex.notationQueue = ex.notationQueue.map(n => {
    if (n?.isGrandMulti && Array.isArray(n.trebleTones) && Array.isArray(n.bassTones)) {
      const sig = n.keySignatureId || exSig;
      const trebleTones = n.trebleTones.map(t =>
        getNotationNoteFromStaffStep("treble", t.staffStep, t.accidental, sig, t.shownAccidental)
      );
      const bassTones = n.bassTones.map(t =>
        getNotationNoteFromStaffStep("bass", t.staffStep, t.accidental, sig, t.shownAccidental)
      );
      return buildNotationGrandMultiEntry(trebleTones, bassTones, sig, n.chordSymbol || "");
    }
    if (n?.isChord && Array.isArray(n.chordTones)) {
      const sig = n.keySignatureId || exSig;
      const tones = n.chordTones.map(t =>
        getNotationNoteFromStaffStep(t.clefId, t.staffStep, t.accidental, sig, t.shownAccidental)
      );
      const symbol = formatNotationChordSymbol(n.rootLetter || "C", n.rootAcc || 0, n.qualityKey || "maj");
      return {
        ...tones[0],
        isChord: true,
        key: n.key,
        qualityKey: n.qualityKey,
        rootLetter: n.rootLetter,
        rootAcc: n.rootAcc,
        rootPc: n.rootPc,
        chordTones: tones,
        pcs: [...new Set(tones.map(t => t.pc))],
        playNotes: tones.map(t => t.noteName),
        chordSymbol: symbol,
        inversion: n.inversion || 0,
        inversionDesc: getNotationInversionLabel(n.inversion || 0),
        chordSize: tones.length,
        choices: Array.isArray(n.choices) ? [...n.choices] : [],
        displayName: symbol,
        shortName: symbol,
        toneNames: tones.map(t => t.shortName).join(" – "),
        ledgerDesc: getNotationLedgerDescription(tones[0].staffStep)
      };
    }
    return getNotationNoteFromStaffStep(n.clefId, n.staffStep, n.accidental, n.keySignatureId || exSig, n.shownAccidental);
  });
  ex.targetItem = ex.notationQueue[0] || null;
  if (ex.isChordReading && ex.targetItem) {
    ex.choices = Array.isArray(ex.targetItem.choices) ? [...ex.targetItem.choices] : [];
  }
  if (ex.targetItem) {
    ex.keyName = getLocalizedNotationClefName(ex.targetItem.clefId);
  }
}

function generateNotationTheoryExercise(mode) {
  const level = Math.min(getNotationMaxLevel(mode), Number(getExerciseModeCurrentLevel(mode)) || 1);
  const pool = getNotationTheoryPool(mode, level);
  const last = getLastTargetKeyForType(mode);
  const fresh = pool.filter(k => k !== last);
  const key = state.listenOnly?.active || state.exam?.active
    ? fresh[Math.floor(Math.random() * fresh.length)]
    : pickTargetKeyWithSessionReview(mode, pool.length === 2 ? pool : fresh, last);
  const ex = {
    type: mode, level, reviewScope: mode, reviewKey: key, targetItem: getNotationTheoryChoice(mode, key),
    bars: [], isSolved: false
  };
  let alternatives = pool.filter(k => k !== key);
  if (mode === "notation-key-id") {
    const [kind, signature] = key.split(":");
    ex.minor = kind === "minor";
    ex.keySignatureId = signature;
    ex.baseClefId = level === 1 || level === 3 || Math.random() < 0.5 ? "treble" : "bass";
    alternatives = alternatives.filter(k => k.startsWith(kind + ":"));
  } else if (mode === "notation-scales") {
    // Natürliche Grundtöne C4 bis A4 erfordern in keiner Leiter Doppelvorzeichen.
    ex.rootStep = Math.floor(Math.random() * 6) - 2;
  } else {
    ex.meterVariant = Math.floor(Math.random() * 4);
    ex.groups = notationMeterBar(key, ex.meterVariant);
  }
  // Im Drill den Vergleichspartner anbieten. Bei gleicher Taktsumme zählt die Gruppierung.
  const drill = state.focusDrill?.scope === mode ? state.focusDrill.keys : [];
  const rank = candidate => {
    if (drill.includes(candidate)) return 0;
    if (mode === "notation-meter") {
      const sum = meter => NOTATION_METER_GROUPS[meter].reduce((a, b) => a + b, 0);
      if (sum(key) === sum(candidate)) return 1;
    }
    return 2;
  };
  const sorted = shuffleNotationArray(alternatives).sort((a, b) => rank(a) - rank(b));
  ex.choices = shuffleNotationArray([key, ...sorted.slice(0, 3)]);
  return ex;
}
