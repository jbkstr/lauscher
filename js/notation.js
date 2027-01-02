/* =====================================================
   NOTATION (NOTENLESEN) • SCHLÜSSEL, HILFSLINIEN & SVG
   ===================================================== */
"use strict";

const NOTATION_LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const NOTATION_LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NOTATION_GERMAN_SPELLED = {
  C: { "-1": "Ces", 0: "C", 1: "Cis" },
  D: { "-1": "Des", 0: "D", 1: "Dis" },
  E: { "-1": "Es",  0: "E", 1: "Eis" },
  F: { "-1": "Fes", 0: "F", 1: "Fis" },
  G: { "-1": "Ges", 0: "G", 1: "Gis" },
  A: { "-1": "As",  0: "A", 1: "Ais" },
  B: { "-1": "B",   0: "H", 1: "His" }
};
const NOTATION_SHARP_ELIGIBLE = new Set(["C", "D", "F", "G", "A"]);
const NOTATION_FLAT_ELIGIBLE  = new Set(["D", "E", "G", "A", "B"]);
const NOTATION_QUEUE_SIZE = 6;
const NOTATION_INTERVAL_CLEFS = ["treble", "bass", "alto"];
const NOTATION_ACTIVE_CLEFS = [...NOTATION_INTERVAL_CLEFS, "tenor"];

const NOTATION_CLEFS = {
  treble: {
    id: "treble",
    mode: "notation-treble",
    anchorDiatonicIndex: 32, // G4 = 4*7 + 4
    anchorStep: 2,           // 2. Linie von unten
    anchorMidi: 67,
    anchorNote: "G4",
    active: true
  },
  bass: {
    id: "bass",
    mode: "notation-bass",
    anchorDiatonicIndex: 24, // F3 = 3*7 + 3
    anchorStep: 6,           // 4. Linie von unten
    anchorMidi: 53,
    anchorNote: "F3",
    active: true
  },
  alto: {
    id: "alto",
    mode: "notation-alto",
    anchorDiatonicIndex: 28, // C4 = 4*7 + 0
    anchorStep: 4,           // 3. (mittlere) Linie
    anchorMidi: 60,
    anchorNote: "C4",
    active: true
  },
  tenor: {
    id: "tenor",
    mode: "notation-tenor",
    anchorDiatonicIndex: 28, // C4 = 4*7 + 0
    anchorStep: 6,           // 4. Linie von unten
    anchorMidi: 60,
    anchorNote: "C4",
    active: true
  }
};

const NOTATION_LEVELS = {
  1: { level: 1, minStep: -1, maxStep: 9,  maxLedgers: 0, allowAccidentals: false },
  2: { level: 2, minStep: -4, maxStep: 12, maxLedgers: 2, allowAccidentals: false },
  3: { level: 3, minStep: -7, maxStep: 15, maxLedgers: 3, allowAccidentals: false },
  4: { level: 4, minStep: -7, maxStep: 15, maxLedgers: 3, allowAccidentals: true }
};

const NOTATION_SHARP_ORDER = ["F", "C", "G", "D", "A", "E", "B"];
const NOTATION_FLAT_ORDER  = ["B", "E", "A", "D", "G", "C", "F"];
const NOTATION_KEY_PHRASE_LEN = 8;

const NOTATION_KEY_SIGNATURES = {
  none: { id: "none", rootKey: "C",  type: "none",  count: 0, tier: "base" },
  G:    { id: "G",    rootKey: "G",  type: "sharp", count: 1, tier: "easy" },
  D:    { id: "D",    rootKey: "D",  type: "sharp", count: 2, tier: "easy" },
  A:    { id: "A",    rootKey: "A",  type: "sharp", count: 3, tier: "medium" },
  E:    { id: "E",    rootKey: "E",  type: "sharp", count: 4, tier: "medium" },
  B:    { id: "B",    rootKey: "B",  type: "sharp", count: 5, tier: "hard" },
  "F#": { id: "F#",   rootKey: "F#", type: "sharp", count: 6, tier: "hard" },
  F:    { id: "F",    rootKey: "F",  type: "flat",  count: 1, tier: "easy" },
  Bb:   { id: "Bb",   rootKey: "Bb", type: "flat",  count: 2, tier: "easy" },
  Eb:   { id: "Eb",   rootKey: "Eb", type: "flat",  count: 3, tier: "medium" },
  Ab:   { id: "Ab",   rootKey: "Ab", type: "flat",  count: 4, tier: "medium" },
  Db:   { id: "Db",   rootKey: "Db", type: "flat",  count: 5, tier: "hard" },
  Gb:   { id: "Gb",   rootKey: "Gb", type: "flat",  count: 6, tier: "hard" }
};

const NOTATION_KEY_POOLS = {
  easy:   ["G", "D", "F", "Bb"],
  medium: ["A", "E", "Eb", "Ab"],
  hard:   ["B", "F#", "Db", "Gb"],
  all:    ["G", "D", "A", "E", "B", "F#", "F", "Bb", "Eb", "Ab", "Db", "Gb"]
};

const NOTATION_SHARP_KEY_ORDER = ["G", "D", "A", "E", "B", "F#"];
const NOTATION_FLAT_KEY_ORDER  = ["F", "Bb", "Eb", "Ab", "Db", "Gb"];

// Klassische Gravur-Positionen (staffStep) der Generalvorzeichen je Notenschlüssel
const NOTATION_KEY_SIG_STEPS = {
  treble: { sharps: [8, 5, 9, 6, 3, 7, 4], flats: [4, 7, 3, 6, 2, 5, 1] },
  bass:   { sharps: [6, 3, 7, 4, 1, 5, 2], flats: [2, 5, 1, 4, 0, 3, -1] },
  alto:   { sharps: [7, 4, 8, 5, 2, 6, 3], flats: [3, 6, 2, 5, 1, 4, 0] },
  tenor:  { sharps: [2, 6, 3, 7, 4, 8, 5], flats: [5, 8, 4, 7, 3, 6, 2] }
};

function normalizeNotationKeySigId(raw) {
  if (!raw || raw === "C" || raw === "none") return "none";
  return Object.prototype.hasOwnProperty.call(NOTATION_KEY_SIGNATURES, raw) ? raw : "none";
}

function normalizeNotationKeyMode(raw) {
  if (!raw || raw === "C" || raw === "none") return "none";
  if (Object.prototype.hasOwnProperty.call(NOTATION_KEY_POOLS, raw)) return raw;
  return normalizeNotationKeySigId(raw);
}

function isNotationKeyPoolMode(keyMode = "none") {
  return Object.prototype.hasOwnProperty.call(NOTATION_KEY_POOLS, keyMode);
}

function resolveNotationKeySignatureId(keyMode = "none", excludeId = null) {
  const safeMode = normalizeNotationKeyMode(keyMode);
  if (safeMode === "none") return "none";
  if (isNotationKeyPoolMode(safeMode)) {
    const pool = NOTATION_KEY_POOLS[safeMode];
    const filtered = excludeId && pool.length > 1 ? pool.filter(id => id !== excludeId) : pool;
    const pickFrom = filtered.length > 0 ? filtered : pool;
    return pickFrom[Math.floor(Math.random() * pickFrom.length)];
  }
  return safeMode;
}

function getKeySignatureDef(keySigId = "none") {
  const safeId = normalizeNotationKeySigId(keySigId);
  return NOTATION_KEY_SIGNATURES[safeId] || NOTATION_KEY_SIGNATURES.none;
}

function getKeySignatureAlteredLetters(keySigId = "none") {
  const def = getKeySignatureDef(keySigId);
  if (def.type === "sharp") return NOTATION_SHARP_ORDER.slice(0, def.count);
  if (def.type === "flat") return NOTATION_FLAT_ORDER.slice(0, def.count);
  return [];
}

function getKeySignatureAccidentalForLetter(keySigId = "none", letter = "C") {
  const def = getKeySignatureDef(keySigId);
  if (def.type === "none" || !letter) return 0;
  const altered = getKeySignatureAlteredLetters(def.id);
  if (!altered.includes(letter)) return 0;
  return def.type === "sharp" ? 1 : -1;
}

function getNotationKeySignatureSteps(clefId = "treble", keySigId = "none") {
  const def = getKeySignatureDef(keySigId);
  if (def.type === "none" || def.count <= 0) return [];
  const stepTbl = NOTATION_KEY_SIG_STEPS[clefId] || NOTATION_KEY_SIG_STEPS.treble;
  const steps = def.type === "sharp" ? stepTbl.sharps : stepTbl.flats;
  const letters = getKeySignatureAlteredLetters(def.id);
  const acc = def.type === "sharp" ? 1 : -1;
  return letters.map((lt, idx) => ({
    letter: lt,
    accidental: acc,
    staffStep: steps[idx]
  }));
}

function getLocalizedNotationKeySigName(keySigId = "none", shortZero = false) {
  const safeId = normalizeNotationKeySigId(keySigId);
  if (safeId === "none") {
    return shortZero ? tr("C-Dur (0)", "C Maj (0)") : tr("Ohne (C-Dur)", "None (C Major)");
  }
  if (safeId === "Gb") {
    const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
    return isolateKeyNameNote(tr(useIntl ? "G♭-Dur" : "Ges-Dur", "G♭ Major", { fr: "Sol♭ majeur", es: "Sol♭ mayor", it: "Sol♭ maggiore", nl: "G♭ majeur", da: useIntl ? "g♭-dur" : "ges-dur", no: useIntl ? "G♭-dur" : "Gess-dur", pl: useIntl ? "G♭-dur" : "Ges-dur", cs: useIntl ? "G♭ dur" : "Ges dur", tr: "G♭ Majör", uk: "Соль♭ мажор", ur: useIntl ? "G♭ میجر" : "Ges میجر", ar: useIntl ? "G♭ كبير" : "Ges كبير", sv: useIntl ? "G♭-dur" : "Gess-dur", el: "Σολ♭ μείζονα", fi: useIntl ? "G♭-duuri" : "Ges-duuri", pt: "Sol♭ maior", ja: "変ト長調", ko: "내림사장조", hu: useIntl ? "G♭-dúr" : "Gesz-dúr" }));
  }
  return getKeyDisplayName(safeId);
}

function getLocalizedNotationKeySigBadge(keySigId = "none", includeAccNames = false) {
  const def = getKeySignatureDef(keySigId);
  if (def.type === "none" || def.count === 0) return "0";
  const sym = def.type === "sharp" ? "♯" : "♭";
  const head = `${def.count}${sym}`;
  if (!includeAccNames) return head;
  const acc = def.type === "sharp" ? 1 : -1;
  const accList = getKeySignatureAlteredLetters(def.id)
    .map(lt => formatSpelledNotationNote(lt, acc, 4, false))
    .join(", ");
  return `${head}: ${accList}`;
}

function getLocalizedNotationKeyModeLabel(keyMode = "none", compact = false, minor = false) {
  const mode = normalizeNotationKeyMode(keyMode);
  if (mode === "none") return getLocalizedNotationKeySigName("none", compact);
  if (mode === "easy") return compact ? tr("Tonarten 1–2 ♯/♭", "Keys 1–2 ♯/♭") : tr("Leicht (1–2 ♯/♭)", "Easy (1–2 ♯/♭)");
  if (mode === "medium") return compact ? tr("Tonarten 3–4 ♯/♭", "Keys 3–4 ♯/♭") : tr("Mittel (3–4 ♯/♭)", "Medium (3–4 ♯/♭)");
  if (mode === "hard") return compact ? tr("Tonarten 5–6 ♯/♭", "Keys 5–6 ♯/♭") : tr("Schwer (5–6 ♯/♭)", "Hard (5–6 ♯/♭)");
  if (mode === "all") return compact ? tr("Alle Tonarten", "All Keys") : tr("Alle 12 Tonarten (1–6 ♯/♭)", "All 12 Keys (1–6 ♯/♭)");
  return `${minor ? notationKeyLabel(mode, true) : getLocalizedNotationKeySigName(mode)} (${getLocalizedNotationKeySigBadge(mode, false)})`;
}

function getLocalizedExerciseNotationKeyLabel(mode, level, keyMode = "none", compact = false) {
  const minor = typeof doesExerciseModeUseMinorKey === "function" && doesExerciseModeUseMinorKey(mode, level);
  return getLocalizedNotationKeyModeLabel(keyMode, compact, minor);
}

function getNotationMaxLevel(mode) {
  return Math.max(...(getExerciseModeSpec(mode)?.levels || [4]));
}

function isNotationMode(mode = state?.settings?.mode) {
  // Blattsingen und Tabulatur stehen unter Notation, haben aber einen eigenen Ablauf.
  const spec = getExerciseModeSpec(mode);
  return spec?.category === "notation" && spec.kind !== "sing" && !isTabMode(mode);
}

function isNotationSymbolsMode(mode = state?.settings?.mode) {
  return mode === "notation-symbols";
}

function isNotationRhythmEntryMode(mode = state?.settings?.mode) {
  return mode === "notation-rhythm-entry";
}

function isNotationMelodyDictationMode(mode = state?.settings?.mode) {
  return mode === "notation-melody-dictation";
}

function isNotationTwoVoiceMode(mode = state?.settings?.mode) {
  return mode === "notation-two-voice";
}

function isNotationStaffMode(mode = state?.settings?.mode) {
  return isNotationMode(mode) && !isNotationSymbolsMode(mode) && !isNotationTheoryMode(mode) && !isScaleBuildMode(mode) && !isNotationRhythmEntryMode(mode) && !isNotationTwoVoiceMode(mode);
}

function getNotationClefFromMode(mode = state?.settings?.mode) {
  if (mode === "notation-bass") return "bass";
  if (mode === "notation-alto") return "alto";
  if (mode === "notation-tenor") return "tenor";
  return "treble";
}

function getLocalizedNotationClefName(clefId) {
  const names = {
    treble: tr("Violinschlüssel", "Treble Clef"),
    bass:   tr("Bassschlüssel", "Bass Clef"),
    alto:   tr("Altschlüssel", "Alto Clef"),
    tenor:  tr("Tenorschlüssel", "Tenor Clef"),
    grand:  tr("Doppelsystem", "Grand Staff")
  };
  return names[clefId] || names.treble;
}

function getLocalizedNotationClefAnchorHint(clefId) {
  const hints = {
    treble: tr("G4 (g') • 2. Linie", "G4 • Line 2"),
    bass:   tr("F3 (f) • 4. Linie", "F3 • Line 4"),
    alto:   tr("C4 (c') • Mittellinie", "C4 • Center Line"),
    tenor:  tr("C4 (c') • 4. Linie", "C4 • Line 4")
  };
  return hints[clefId] || hints.treble;
}

function formatSpelledNotationNote(letter, accidental = 0, octave = 4, includeOctave = true) {
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  const safeLetter = NOTATION_LETTER_PC[letter] !== undefined ? letter : "C";
  const safeAcc = accidental > 0 ? 1 : (accidental < 0 ? -1 : 0);
  let base = "";
  if (useIntl) {
    const accSym = safeAcc === 1 ? "♯" : (safeAcc === -1 ? "♭" : "");
    base = `${safeLetter}${accSym}`;
  } else {
    base = (NOTATION_GERMAN_SPELLED[safeLetter] && NOTATION_GERMAN_SPELLED[safeLetter][String(safeAcc)]) || safeLetter;
  }
  if (accidental === 2) base += useIntl ? "♯" : "is";
  if (!useIntl) base = localizeGermanNoteName(base);
  return includeOctave ? `${base}${octave}` : base;
}

// Oktavgenaue Beschriftung: deutsche Notation in Helmholtz-Schreibweise (c', fis'', H, A₁),
// internationale Notation in wissenschaftlicher Schreibweise (C4, F♯5, B2).
function formatNotationOctaveName(letter, accidental = 0, octave = 4) {
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  const base = formatSpelledNotationNote(letter, accidental, octave, false);
  return useIntl ? `${base}${octave}` : formatHelmholtzNoteName(base, octave);
}

// Wissenschaftliche Schreibweise immer mit internationalen Buchstaben (C4, F♯5, B♭3)
function formatNotationScientificName(letter, accidental = 0, octave = 4) {
  const safeLetter = NOTATION_LETTER_PC[letter] !== undefined ? letter : "C";
  const accSym = accidental === 2 ? "♯♯" : accidental > 0 ? "♯" : (accidental < 0 ? "♭" : "");
  return `${safeLetter}${accSym}${octave}`;
}

function getLedgerLinesForStep(staffStep) {
  if (!Number.isFinite(staffStep)) return [];
  if (staffStep <= -2) {
    return [-2, -4, -6].filter(s => s >= staffStep);
  }
  if (staffStep >= 10) {
    return [10, 12, 14].filter(s => s <= staffStep);
  }
  return [];
}

// Nur die sichtbare Geometrie vorlesen. Auch die Zwischenräume außerhalb
// des Systems unterscheiden sich von den Hilfslinien unmittelbar daneben.
function notationReadingPosition(step) {
  if (step === -1) return tr("Unter der 1. Linie", "Space below Line 1");
  if (step === 9) return tr("Über der 5. Linie", "Space above Line 5");
  if (step < 0 || step > 8) {
    const n = Math.floor((step < 0 ? -step : step - 8) / 2);
    if (step < 0) return step % 2
      ? tf("Unter der {n}. Hilfslinie unten", "Below lower ledger line {n}", { n })
      : tf("Auf der {n}. Hilfslinie unten", "On lower ledger line {n}", { n });
    return step % 2
      ? tf("Über der {n}. Hilfslinie oben", "Above upper ledger line {n}", { n })
      : tf("Auf der {n}. Hilfslinie oben", "On upper ledger line {n}", { n });
  }
  const n = Math.floor(step / 2) + 1;
  return step % 2
    ? tf("{n}. Zwischenraum von unten", "Space {n} from the bottom", { n })
    : tf("{n}. Linie von unten", "Line {n} from the bottom", { n });
}

function notationReadingNote(note) {
  const position = notationReadingPosition(note.staffStep);
  // Wie buildNotationNoteGlyph: ein implizites Vorzeichen wird nicht gezeichnet.
  const sign = note.shownAccidental ?? note.accidental;
  if (!sign) return position;
  const name = sign === "nat" ? tr("Auflösungszeichen", "Natural")
    : sign === "double-sharp" ? tr("Doppelkreuz", "Double sharp")
      : sign === 1 ? tr("Kreuz", "Sharp") : tr("Be", "Flat");
  return position + ", " + name;
}

function notationReadingStaff(clefId, keySigId, notes, simultaneous = false) {
  const parts = [getLocalizedNotationClefName(clefId)];
  const signature = getNotationKeySignatureSteps(clefId, keySigId);
  if (signature.length) {
    const signs = signature.map(notationReadingNote).join(", ");
    parts.push(tf("Vorzeichen der Tonart: {signs}", "Key signature: {signs}", { signs }));
  } else if (!notes.length) {
    parts.push(tr("Keine Vorzeichen", "No key signature accidentals"));
  }
  if (notes.length > 1) {
    parts.push(simultaneous ? tr("Gleichzeitig von unten nach oben", "Together, from bottom to top")
      : tr("Nacheinander von links nach rechts", "In order from left to right"));
  }
  const ordered = simultaneous ? [...notes].sort((a, b) => a.staffStep - b.staffStep) : notes;
  return parts.concat(ordered.map(notationReadingNote)).join(". ");
}

function notationReadingDescription(ex, clefId, keySigId) {
  // Die Warteschlange enthält auch künftige Aufgaben. Nur das markierte
  // Notenbild beschreiben, bei melodischen Intervallen beide markierten Töne.
  const first = ex.notationQueue?.[0];
  if (!first) return "";
  if (first.isGrandMulti) {
    return [["treble", first.trebleTones], ["bass", first.bassTones]]
      .filter(([, tones]) => tones?.length)
      .map(([clef, tones]) => notationReadingStaff(clef, keySigId, tones, true)).join(". ");
  }
  const notes = first.isChord ? first.chordTones : ex.isIntervalReading ? ex.notationQueue : [first];
  return notationReadingStaff(clefId, keySigId, notes, first.isChord);
}

function getNotationLedgerDescription(staffStep) {
  const ledgers = getLedgerLinesForStep(staffStep);
  if (ledgers.length === 0) {
    if (staffStep === -1) return tr("Unter der 1. Linie", "Space below Line 1");
    if (staffStep === 9) return tr("Über der 5. Linie", "Space above Line 5");
    return tr("Im 5-Linien-System", "Inside the 5-line staff");
  }
  const n = ledgers.length;
  const besideLine = staffStep % 2 !== 0; // Zwischenraum hinter der letzten Hilfslinie
  if (staffStep < 0) {
    return besideLine
      ? tf("Unter der {n}. Hilfslinie", "Below ledger line {n}", { n })
      : tf("{n}. Hilfslinie unten", "{n} ledger line(s) below", { n });
  }
  return besideLine
    ? tf("Über der {n}. Hilfslinie", "Above ledger line {n}", { n })
    : tf("{n}. Hilfslinie oben", "{n} ledger line(s) above", { n });
}

/**
 * Nächste Linie, von der aus man eine Note abzählen kann: die Schlüssellinie oder eine der beiden Außenlinien.
 * steps zählt Linien und Zwischenräume (negativ = nach unten), 0 heißt: Die Note liegt auf der Schlüssellinie.
 */
function getNotationAnchorLine({ clefId, staffStep, keySignatureId }) {
  const clefStep = (NOTATION_CLEFS[clefId] || NOTATION_CLEFS.treble).anchorStep;
  const step = staffStep === clefStep ? clefStep
    : [clefStep, 0, 8].filter(s => s !== staffStep).sort((a, b) => Math.abs(staffStep - a) - Math.abs(staffStep - b))[0];
  const { letter } = getNotationNoteFromStaffStep(clefId, step);
  const note = getNotationNoteFromStaffStep(clefId, step, getKeySignatureAccidentalForLetter(keySignatureId || "none", letter), keySignatureId || "none");
  return { step, line: step / 2 + 1, name: note.shortName, steps: staffStep - step };
}

function getNotationAnchorText({ line, name, steps }) {
  if (!steps) return tr("Genau diese Linie zeigt dir der Schlüssel an.", "This is the very line the clef marks.");
  const vars = { line, name, n: Math.abs(steps) };
  if (vars.n === 1) return steps > 0
    ? tf("Auf der {line}. Linie liegt {name}. Gehe von dort 1 Schritt nach oben.", "Line {line} is {name}. Go up 1 step from there.", vars)
    : tf("Auf der {line}. Linie liegt {name}. Gehe von dort 1 Schritt nach unten.", "Line {line} is {name}. Go down 1 step from there.", vars);
  return steps > 0
    ? tf("Auf der {line}. Linie liegt {name}. Gehe von dort {n} Schritte nach oben.", "Line {line} is {name}. Go up {n} steps from there.", vars)
    : tf("Auf der {line}. Linie liegt {name}. Gehe von dort {n} Schritte nach unten.", "Line {line} is {name}. Go down {n} steps from there.", vars);
}

function getNotationNoteFromStaffStep(clefId = "treble", staffStep = 4, accidental = 0, keySignatureId = "none", shownAccidental = undefined) {
  const clef = NOTATION_CLEFS[clefId] || NOTATION_CLEFS.treble;
  const clampedStep = Math.max(-7, Math.min(15, Math.round(staffStep)));
  const safeAcc = accidental === 2 ? 2 : accidental > 0 ? 1 : (accidental < 0 ? -1 : 0);
  const safeKeySig = normalizeNotationKeySigId(keySignatureId);
  const diatonicIndex = clef.anchorDiatonicIndex + (clampedStep - clef.anchorStep);
  const octave = Math.floor(diatonicIndex / 7);
  const letterIdx = ((diatonicIndex % 7) + 7) % 7;
  const letter = NOTATION_LETTERS[letterIdx];
  const baseMidi = (octave + 1) * 12 + NOTATION_LETTER_PC[letter];
  const midi = baseMidi + safeAcc;
  const pc = ((midi % 12) + 12) % 12;
  const ledgerSteps = getLedgerLinesForStep(clampedStep);
  const keySigAcc = getKeySignatureAccidentalForLetter(safeKeySig, letter);

  let resolvedShownAcc = 0;
  if (shownAccidental !== undefined && shownAccidental !== null) {
    resolvedShownAcc = (shownAccidental === "nat" || shownAccidental === 2)
      ? "nat"
      : (shownAccidental > 0 ? 1 : (shownAccidental < 0 ? -1 : 0));
  } else if (safeKeySig === "none") {
    resolvedShownAcc = safeAcc;
  } else if (safeAcc === keySigAcc) {
    resolvedShownAcc = 0;
  } else if (safeAcc === 0 && keySigAcc !== 0) {
    resolvedShownAcc = "nat";
  } else {
    resolvedShownAcc = safeAcc;
  }

  if (shownAccidental === "double-sharp" || resolvedShownAcc === 2) resolvedShownAcc = "double-sharp";
  return {
    clefId: clef.id,
    staffStep: clampedStep,
    letter: letter,
    accidental: safeAcc,
    keySignatureId: safeKeySig,
    keySigAccidental: keySigAcc,
    shownAccidental: resolvedShownAcc,
    octave: octave,
    midi: midi,
    pc: pc,
    noteName: midiToNote(midi),
    displayName: formatSpelledNotationNote(letter, safeAcc, octave, true),
    shortName: formatSpelledNotationNote(letter, safeAcc, octave, false),
    octaveName: formatNotationOctaveName(letter, safeAcc, octave),
    helmholtzName: formatHelmholtzNoteName(formatSpelledNotationNote(letter, safeAcc, octave, false), octave),
    scientificName: formatNotationScientificName(letter, safeAcc, octave),
    ledgerSteps: ledgerSteps,
    ledgerCount: ledgerSteps.length,
    ledgerDesc: getNotationLedgerDescription(clampedStep)
  };
}

function pickRandomNotationNoteItem(clefId, level = 1, prevItem = null, keySignatureId = "none") {
  const lvl = Math.max(1, Math.min(4, parseInt(level, 10) || 1));
  const cfg = NOTATION_LEVELS[lvl] || NOTATION_LEVELS[1];
  const safeKeySig = normalizeNotationKeySigId(keySignatureId);
  const hasKeySig = safeKeySig !== "none";
  const allSteps = [];
  for (let s = cfg.minStep; s <= cfg.maxStep; s++) {
    allSteps.push(s);
  }

  // Bei Stufe 3 & 4 die äußeren Hilfslinien etwas häufiger trainieren, statt fast immer in der Mitte zu bleiben
  let candidatePool = allSteps;
  if (lvl >= 3 && Math.random() < 0.56) {
    const outerSteps = allSteps.filter(s => s <= -2 || s >= 10);
    if (outerSteps.length > 0) candidatePool = outerSteps;
  }

  // Bei aktiver Tonart ~54% gezielt Töne wählen, die vom Generalvorzeichen verändert werden (sonst z. B. F# bei G-Dur zu selten)
  if (hasKeySig && Math.random() < 0.54) {
    const sigSteps = candidatePool.filter(s => {
      const probe = getNotationNoteFromStaffStep(clefId, s, 0);
      return getKeySignatureAccidentalForLetter(safeKeySig, probe.letter) !== 0;
    });
    if (sigSteps.length > 0) candidatePool = sigSteps;
  }

  for (let attempt = 0; attempt < 28; attempt++) {
    const step = candidatePool[Math.floor(Math.random() * candidatePool.length)];
    const probe = getNotationNoteFromStaffStep(clefId, step, 0);
    const keySigAcc = hasKeySig ? getKeySignatureAccidentalForLetter(safeKeySig, probe.letter) : 0;
    let acc = keySigAcc;

    if (hasKeySig) {
      if (cfg.allowAccidentals && Math.random() < 0.36) {
        if (keySigAcc !== 0) {
          acc = 0; // Auflösungszeichen (♮)
        } else {
          const accChoices = [];
          if (NOTATION_SHARP_ELIGIBLE.has(probe.letter)) accChoices.push(1);
          if (NOTATION_FLAT_ELIGIBLE.has(probe.letter)) accChoices.push(-1);
          if (accChoices.length > 0) {
            acc = accChoices[Math.floor(Math.random() * accChoices.length)];
          }
        }
      }
    } else if (cfg.allowAccidentals && Math.random() < 0.44) {
      const accChoices = [];
      if (NOTATION_SHARP_ELIGIBLE.has(probe.letter)) accChoices.push(1);
      if (NOTATION_FLAT_ELIGIBLE.has(probe.letter)) accChoices.push(-1);
      if (accChoices.length > 0) {
        acc = accChoices[Math.floor(Math.random() * accChoices.length)];
      }
    }

    const candidate = getNotationNoteFromStaffStep(clefId, step, acc, safeKeySig);
    const sameAsPrev = prevItem &&
      prevItem.clefId === candidate.clefId &&
      prevItem.staffStep === candidate.staffStep &&
      prevItem.accidental === candidate.accidental &&
      (prevItem.keySignatureId || "none") === candidate.keySignatureId;
    if (!sameAsPrev || attempt >= 22) {
      return candidate;
    }
  }
  const fbProbe = getNotationNoteFromStaffStep(clefId, 4, 0);
  const fbAcc = hasKeySig ? getKeySignatureAccidentalForLetter(safeKeySig, fbProbe.letter) : 0;
  return getNotationNoteFromStaffStep(clefId, 4, fbAcc, safeKeySig);
}

function getNotationClefGlyphSVG(clefId = "treble", x = 22, scale = 1, opacity = 1) {
  const opAttr = opacity < 1 ? ` opacity="${opacity}"` : "";
  if (clefId === "bass") {
    const by = scale === 1 ? "0" : (76 * (1 - scale)).toFixed(1);
    return `<g transform="translate(${(x - 22).toFixed(1)}, ${by}) scale(${scale})"${opAttr}>
      <circle cx="25" cy="76" r="4.1" fill="currentColor"/>
      <path d="M24.5 76 C23 67.5, 31 63.2, 37.5 66.2 C43.8 69.2, 43.2 84.5, 34 95 C28 102, 21.5 106, 17.5 108.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="48" cy="70" r="2.4" fill="currentColor"/>
      <circle cx="48" cy="82" r="2.4" fill="currentColor"/>
    </g>`;
  }
  if (clefId === "alto" || clefId === "tenor") {
    const centerY = clefId === "tenor" ? 76 : 88;
    const cy = scale === 1 ? "0" : (centerY * (1 - scale)).toFixed(1);
    const topY = centerY - 24;
    const botY = centerY + 24;
    return `<g transform="translate(${(x - 20).toFixed(1)}, ${cy}) scale(${scale})"${opAttr}>
      <rect x="20" y="${topY}" width="4.4" height="48" rx="1" fill="currentColor"/>
      <line x1="27.5" y1="${topY}" x2="27.5" y2="${botY}" stroke="currentColor" stroke-width="1.7"/>
      <path d="M29 ${centerY} C32 ${centerY - 7}, 42.5 ${centerY - 6.5}, 43.5 ${centerY - 14.5} C44.5 ${centerY - 21}, 39 ${centerY - 24}, 33 ${centerY - 22.5} C30.5 ${centerY - 21.8}, 30 ${centerY - 19}, 32.5 ${centerY - 17.5}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M29 ${centerY} C32 ${centerY + 7}, 42.5 ${centerY + 6.5}, 43.5 ${centerY + 14.5} C44.5 ${centerY + 21}, 39 ${centerY + 24}, 33 ${centerY + 22.5} C30.5 ${centerY + 21.8}, 30 ${centerY + 19}, 32.5 ${centerY + 17.5}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
    </g>`;
  }
  // Violinschlüssel (G-Schlüssel: Spirale um 2. Linie G4 y = 100 / localY = 58, Bauch auf 1. Linie y = 112 / localY = 70, Bogendach an 3. Linie y = 88 / localY = 46, Kreuzung an 4. Linie y = 76 / localY = 34)
  const ty = scale === 1 ? "42" : (100 - 58 * scale).toFixed(1);
  return `<g transform="translate(${x.toFixed(1)}, ${ty}) scale(${scale})"${opAttr} fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17.6 59.2 C15.6 62.2, 12.0 61.8, 10.2 58.6 C8.0 54.2, 9.2 48.0, 13.6 46.8 C18.2 45.6, 23.2 49.2, 23.8 56.8 C24.4 64.2, 20.8 70.0, 14.4 70.0 C7.5 70.0, 2.9 63.2, 3.4 54.0 C3.8 44.2, 14.6 35.8, 18.8 21.0 C20.6 14.2, 20.0 4.8, 16.5 4.4 C13.7 4.0, 12.6 9.5, 12.8 17.5 L13.6 79.8 C13.8 86.0, 10.8 88.6, 7.8 88.0 C5.8 87.6, 4.8 85.6, 5.2 83.4" stroke-width="2.4"/>
    <circle cx="6.0" cy="82.8" r="2.35" fill="currentColor" stroke="none"/>
  </g>`;
}

function getNotationAccidentalGlyphSVG(accidental, x, y, scale = 1) {
  const scAttr = scale !== 1 ? ` scale(${scale})` : "";
  if (accidental === "double-sharp") {
    return `<path transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})${scAttr}" d="M-5 -5L5 5M-5 5L5 -5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square"/>`;
  }
  if (accidental === 1) {
    return `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})${scAttr}" stroke="currentColor" stroke-linecap="round">
      <line x1="-2.8" y1="-9" x2="-2.8" y2="9" stroke-width="1.5"/>
      <line x1="2.8" y1="-10" x2="2.8" y2="8" stroke-width="1.5"/>
      <line x1="-6" y1="-2.2" x2="6" y2="-4.2" stroke-width="2.3"/>
      <line x1="-6" y1="3.8" x2="6" y2="1.8" stroke-width="2.3"/>
    </g>`;
  }
  if (accidental === -1) {
    return `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})${scAttr}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <line x1="-2.5" y1="-13.5" x2="-2.5" y2="4.2" stroke-width="1.65"/>
      <path d="M-2.5 -0.8 C1.2 -3.6, 5.2 -1.8, 4.8 1.5 C4.3 4.2, 0.2 5.2, -2.5 4.2" stroke-width="1.9"/>
    </g>`;
  }
  if (accidental === "nat" || accidental === 2) {
    return `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})${scAttr}" stroke="currentColor" stroke-linecap="round">
      <line x1="-2.7" y1="-10.8" x2="-2.7" y2="5.4" stroke-width="1.55"/>
      <line x1="2.7" y1="-5.4" x2="2.7" y2="10.8" stroke-width="1.55"/>
      <line x1="-2.7" y1="-2.5" x2="2.7" y2="-4.1" stroke-width="2.15"/>
      <line x1="-2.7" y1="4.1" x2="2.7" y2="2.5" stroke-width="2.15"/>
    </g>`;
  }
  return "";
}

function notationStepToY(staffStep) {
  return 88 + (4 - staffStep) * 6;
}

/**
 * Gemeinsamer Notensystem-SVG-Renderer für Übungs-Warteschlange, Prüfungs-Rückschau und Wissensmodul.
 */
/**
 * Zeichnet einen Einzelton oder einen Akkord (item.chordTones) an Position nx.
 * Koordinaten im Einzelsystem (Linien y=64…112). Liefert Markup und Tinten-Grenzen.
 */
function buildNotationNoteGlyph(item, nx, opts = {}) {
  const tones = item?.isChord && Array.isArray(item.chordTones) && item.chordTones.length
    ? [...item.chordTones].sort((a, b) => a.staffStep - b.staffStep)
    : [item];
  const found = new Set((opts.foundPcs || []).map(Number));
  const foundMidis = Array.isArray(opts.foundMidis) && opts.foundMidis.length > 0
    ? new Set(opts.foundMidis.map(Number))
    : null;
  let minY = Infinity;
  let maxY = -Infinity;

  // Hilfslinien (Vereinigung aller Töne)
  const ledgerSteps = new Set();
  tones.forEach(t => getLedgerLinesForStep(t.staffStep).forEach(ls => ledgerSteps.add(ls)));

  // Sekunden im Akkord: oberen Notenkopf seitlich versetzen
  const headX = [];
  tones.forEach((t, i) => {
    const prev = i > 0 ? tones[i - 1] : null;
    const shifted = prev && (t.staffStep - prev.staffStep === 1 || (t.entryDraft && t.staffStep === prev.staffStep)) && headX[i - 1] === nx;
    headX.push(shifted ? nx + 12.6 : nx);
  });
  const hasShift = headX.some(x => x !== nx);
  const ledgerHalf = hasShift ? 19 : 12.5;
  const ledgerHtml = [...ledgerSteps].map(ls => {
    const ly = notationStepToY(ls);
    return `<line class="notation-ledger-line" x1="${nx - 12.5}" y1="${ly}" x2="${nx + ledgerHalf}" y2="${ly}"/>`;
  }).join("");

  // Vorzeichen: von oben nach unten, bei engem Abstand nach links gestaffelt
  let accHtml = "";
  let lastAccStep = null;
  let accCol = 0;
  [...tones].reverse().forEach(t => {
    const drawnAcc = t.shownAccidental !== undefined ? t.shownAccidental : t.accidental;
    if (!drawnAcc) return;
    const col = (lastAccStep !== null && lastAccStep - t.staffStep < 6) ? accCol + 1 : 0;
    const ty = notationStepToY(t.staffStep);
    accHtml += getNotationAccidentalGlyphSVG(drawnAcc, nx - 14.5 - col * 9, ty);
    const accTopY = drawnAcc === -1 ? (ty - 15) : (ty - 11);
    const accBotY = drawnAcc === -1 ? (ty + 7) : (ty + 11);
    minY = Math.min(minY, accTopY);
    maxY = Math.max(maxY, accBotY);
    lastAccStep = t.staffStep;
    accCol = col;
  });

  // Hals: Richtung nach mittlerer Lage; am äußeren Notenkopf angesetzt
  const lowY = notationStepToY(tones[0].staffStep);
  const highY = notationStepToY(tones[tones.length - 1].staffStep);
  const avgStep = tones.reduce((s, t) => s + t.staffStep, 0) / tones.length;
  const stemDown = avgStep >= 4;
  const stemX = stemDown ? (nx - 6.3) : (nx + 6.3);
  const stemY1 = stemDown ? (highY + 1) : (lowY - 1);
  const stemY2 = stemDown ? (lowY + 28) : (highY - 28);

  const headsHtml = tones.map((t, i) => {
    const ty = notationStepToY(t.staffStep);
    const hx = headX[i];
    minY = Math.min(minY, ty - 7);
    maxY = Math.max(maxY, ty + 7);
    const isFound = Boolean(
      (item?.isChord || opts.highlightFound) &&
      (foundMidis ? foundMidis.has(Number(t.midi)) : found.has(Number(t.pc)))
    );
    const fill = t.entryWrong ? "var(--status-err-text)" : t.entryActive ? "var(--sage-strong)" : t.entryDraft ? "none" : isFound ? "var(--sage-strong, #2E6F4E)" : "currentColor";
    return `<ellipse${t.entryDraft ? ' stroke="currentColor" stroke-width="2.4"' : ""}${isFound ? ' class="notation-chord-found"' : ""} cx="${hx.toFixed(1)}" cy="${ty.toFixed(1)}" rx="7.0" ry="5.1" transform="rotate(-18 ${hx.toFixed(1)} ${ty.toFixed(1)})" fill="${fill}"/>`;
  }).join("");

  minY = Math.min(minY, stemDown ? stemY1 : stemY2 - 1);
  maxY = Math.max(maxY, stemDown ? stemY2 + 1 : stemY1);

  const html = `${ledgerHtml}
        ${accHtml}
        <line x1="${stemX.toFixed(1)}" y1="${stemY1.toFixed(1)}" x2="${stemX.toFixed(1)}" y2="${stemY2.toFixed(1)}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
        ${headsHtml}`;
  return { html, minY, maxY };
}

const NOTATION_GRAND_STAFF_OFFSET = 96; // vertikaler Abstand Violin- → Bass-System (SVG-Einheiten)

/**
 * Doppelsystem (Klaviersystem): Violinschlüssel oben, Bassschlüssel unten, mit Klammer.
 * Noten tragen ihr clefId ("treble" | "bass") und werden im passenden System gezeichnet.
 */
function buildNotationGrandStaffSVG(notes, options = {}) {
  const list = Array.isArray(notes) ? notes : [notes].filter(Boolean);
  const off = NOTATION_GRAND_STAFF_OFFSET;
  const keySigId = normalizeNotationKeySigId(options.keySignatureId || "none");
  const trebleSig = getNotationKeySignatureSteps("treble", keySigId);
  const bassSig = getNotationKeySignatureSteps("bass", keySigId);
  const keySigCount = Math.max(trebleSig.length, bassSig.length);
  const hasMulti = list.some(it => it && it.isGrandMulti);
  const baseWidth = hasMulti ? 364 : 340;
  const width = Number(options.width) || (baseWidth + (keySigCount > 0 ? Math.min(52, keySigCount * 8 + 4) : 0));
  const startX = 18;
  const endX = width - 8;
  const highlightFirst = options.highlightFirst !== false;

  const staffLines = (dy) => [0, 2, 4, 6, 8].map(st => {
    const ly = notationStepToY(st) + dy;
    return `<line class="notation-staff-line" x1="${startX}" y1="${ly}" x2="${endX}" y2="${ly}"/>`;
  }).join("");

  const topY = notationStepToY(8);
  const bottomY = notationStepToY(0) + off;
  const braceX = startX - 7;
  const midY = (topY + bottomY) / 2;
  const braceHtml = `
    <line x1="${startX}" y1="${topY}" x2="${startX}" y2="${bottomY}" stroke="currentColor" stroke-width="1.6"/>
    <path d="M ${braceX + 4} ${topY} C ${braceX - 3} ${topY + 18}, ${braceX + 3} ${midY - 18}, ${braceX - 3} ${midY} C ${braceX + 3} ${midY + 18}, ${braceX - 3} ${bottomY - 18}, ${braceX + 4} ${bottomY}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`;

  const clefX = startX + 10;
  const clefHtml = `${getNotationClefGlyphSVG("treble", clefX, 1, 1)}
    <g transform="translate(0 ${off})">${getNotationClefGlyphSVG("bass", clefX, 1, 1)}</g>`;

  const keySigPitch = keySigCount > 4 ? 9.5 : 10.5;
  const keySigStartX = startX + 46;
  const sigMarkup = (items) => items.map((ks, idx) =>
    getNotationAccidentalGlyphSVG(ks.accidental, keySigStartX + idx * keySigPitch, notationStepToY(ks.staffStep), 0.88)
  ).join("");
  const keySigHtml = keySigCount > 0
    ? `<g class="notation-keysig-layer">${sigMarkup(trebleSig)}<g transform="translate(0 ${off})">${sigMarkup(bassSig)}</g></g>`
    : "";
  const keySigRightEdge = keySigCount > 0 ? (keySigStartX + (keySigCount - 1) * keySigPitch + 8) : (startX + 46);

  let inkMinY = topY - 22;
  let inkMaxY = bottomY + 10;

  const firstNoteX = Math.max(startX + (hasMulti ? 82 : 74), Math.round(keySigRightEdge + (hasMulti ? 28 : 22)));
  const maxSpacing = hasMulti ? 58 : 46;
  const minSpacing = hasMulti ? 40 : 30;
  const spacing = list.length > 1
    ? Math.min(maxSpacing, Math.max(minSpacing, Math.floor((endX - firstNoteX - 18) / Math.max(1, list.length - 1))))
    : 0;

  const notesHtml = list.map((item, idx) => {
    if (!item) return "";
    const nx = firstNoteX + idx * spacing;
    const isTarget = highlightFirst && idx === 0;
    const fadeOp = isTarget ? 1 : Math.max(0.64, 0.78 - idx * 0.028);
    const glyphOpts = {
      foundPcs: isTarget ? options.foundPcs : null,
      foundMidis: isTarget ? options.foundMidis : null,
      highlightFound: isTarget
    };

    if (item.isGrandMulti) {
      let inner = "";
      if (Array.isArray(item.trebleTones) && item.trebleTones.length > 0) {
        const tg = buildNotationNoteGlyph({ isChord: true, chordTones: item.trebleTones }, nx, glyphOpts);
        inkMinY = Math.min(inkMinY, tg.minY);
        inkMaxY = Math.max(inkMaxY, tg.maxY);
        inner += `<g class="notation-grand-treble">${tg.html}</g>`;
      }
      if (Array.isArray(item.bassTones) && item.bassTones.length > 0) {
        const bg = buildNotationNoteGlyph({ isChord: true, chordTones: item.bassTones }, nx, glyphOpts);
        inkMinY = Math.min(inkMinY, bg.minY + off);
        inkMaxY = Math.max(inkMaxY, bg.maxY + off);
        inner += `<g class="notation-grand-bass" transform="translate(0 ${off})">${bg.html}</g>`;
      }
      return `<g class="notation-note-group is-grand-multi ${isTarget ? "is-target" : "is-upcoming"}" opacity="${fadeOp.toFixed(2)}">${inner}</g>`;
    }

    const dy = item.clefId === "bass" ? off : 0;
    const glyph = buildNotationNoteGlyph(item, nx, glyphOpts);
    inkMinY = Math.min(inkMinY, glyph.minY + dy);
    inkMaxY = Math.max(inkMaxY, glyph.maxY + dy);
    return `<g class="notation-note-group ${isTarget ? "is-target" : "is-upcoming"}" opacity="${fadeOp.toFixed(2)}" transform="translate(0 ${dy})">${glyph.html}</g>`;
  }).join("");

  const vbTop = Math.floor(inkMinY - 4);
  const vbHeight = Math.ceil(inkMaxY + 4) - vbTop;
  return `<svg class="${options.className || "notation-staff-svg"} is-grand-staff" viewBox="0 ${vbTop} ${width} ${vbHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(options.ariaLabel || tr("Doppelsystem (Violin- und Bassschlüssel)", "Grand staff (treble and bass clef)"))}">
    ${staffLines(0)}
    ${staffLines(off)}
    ${braceHtml}
    ${clefHtml}
    ${keySigHtml}
    <g class="notation-notes-layer${options.didShift ? " did-shift" : ""}">
      ${notesHtml}
    </g>
  </svg>`;
}

// Beschriftung unter einer Note: labelDual zeigt Helmholtz (c') über wissenschaftlich (C4),
// labelOctave den oktavgenauen Namen nach Notations-Einstellung, sonst Tonname (mit/ohne Oktavzahl).
function buildNotationNoteLabelSVG(item, nx, options = {}) {
  const x = nx.toFixed(1);
  if (options.labelDual) {
    return `<text x="${x}" y="168" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">${escapeHtml(item.helmholtzName)}</text>
        <text x="${x}" y="183" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">${escapeHtml(item.scientificName)}</text>`;
  }
  const text = options.labelOctave ? item.octaveName : (options.labelShort ? item.shortName : item.displayName);
  return `<text x="${x}" y="170" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">${escapeHtml(text)}</text>`;
}

function buildNotationStaffSVG(notes, options = {}) {
  const list = Array.isArray(notes) ? notes : [notes].filter(Boolean);
  const firstClef = options.clefId || list[0]?.clefId || "treble";
  const keySigId = normalizeNotationKeySigId(options.keySignatureId !== undefined ? options.keySignatureId : (list[0]?.keySignatureId || "none"));
  const keySigItems = getNotationKeySignatureSteps(firstClef, keySigId);
  const keySigCount = keySigItems.length;
  const isExerciseStaff = options.level != null;
  const isChordStaff = Boolean(options.isChordStaff || (list.length > 0 && list.some(it => it?.isChord)));
  const defaultWidth = isExerciseStaff
    ? ((isChordStaff && list.length > 1 ? 356 : 320) + (keySigCount > 0 ? Math.min(52, keySigCount * 8 + 4) : 0))
    : 360;
  const width = Number(options.width) || defaultWidth;
  const height = Number(options.height) || 176;
  const startX = Number(options.startX) || (isExerciseStaff ? 8 : 12);
  const endX = width - (isExerciseStaff ? 8 : 10);
  const highlightFirst = options.highlightFirst !== false;
  const highlightAll = Boolean(options.highlightAll);
  const showChangeClefs = options.showChangeClefs !== false;
  const didShift = Boolean(options.didShift);
  const clsName = options.className || "notation-staff-svg";

  const getClefYBounds = (cId, sc = 1) => {
    if (cId === "bass") return [62, 111];
    if (cId === "alto" || cId === "tenor") {
      return cId === "tenor" ? [51, 101] : [63, 113];
    }
    return [42 + 4 * sc, 42 + 88 * sc];
  };

  let [inkMinY, inkMaxY] = getClefYBounds(firstClef, 1);
  inkMinY = Math.min(inkMinY, 64);
  inkMaxY = Math.max(inkMaxY, 112);

  // Fünf Stammlinien (Schritt 0, 2, 4, 6, 8)
  const staffLinesHtml = [0, 2, 4, 6, 8].map(st => {
    const ly = notationStepToY(st);
    return `<line class="notation-staff-line" x1="${startX}" y1="${ly}" x2="${endX}" y2="${ly}"/>`;
  }).join("");

  // Optionale Anker-Linien-Betonung (z. B. für Erklärgrafiken im Wissensmodul)
  const anchorStep = (NOTATION_CLEFS[firstClef] || NOTATION_CLEFS.treble).anchorStep;
  const markedStep = Number.isFinite(options.markedLineStep) ? options.markedLineStep : options.highlightAnchorLine ? anchorStep : null;
  const anchorHighlightHtml = markedStep !== null
    ? `<line class="notation-marked-line" x1="${startX}" y1="${notationStepToY(markedStep)}" x2="${endX}" y2="${notationStepToY(markedStep)}" stroke="var(--peach-strong)" stroke-width="2.1" opacity="0.68"/>`
    : "";

  const clefMarkup = getNotationClefGlyphSVG(firstClef, startX + (isExerciseStaff ? 8 : 10), 1, 1);

  // Generalvorzeichen direkt rechts neben dem Notenschlüssel rendern
  const keySigPitch = keySigCount > 4 ? 9.5 : 10.5;
  const keySigScale = isExerciseStaff || options.compact ? 0.88 : 0.92;
  const keySigStartX = startX + (isExerciseStaff ? 44 : 46);
  const keySigMarkup = keySigItems.map((ks, idx) => {
    const kx = keySigStartX + idx * keySigPitch;
    const ky = notationStepToY(ks.staffStep);
    inkMinY = Math.min(inkMinY, ks.accidental === -1 ? (ky - 13) : (ky - 10));
    inkMaxY = Math.max(inkMaxY, ky + 9);
    const glyph = getNotationAccidentalGlyphSVG(ks.accidental, kx, ky, keySigScale);
    return options.hintLetter === ks.letter
      ? `<g style="color:var(--status-warn-text)"><circle cx="${kx}" cy="${ky}" r="11" fill="currentColor" opacity=".18"/>${glyph}</g>`
      : glyph;
  }).join("");
  const keySigRightEdge = keySigCount > 0 ? (keySigStartX + (keySigCount - 1) * keySigPitch + 8) : (startX + 46);

  // X-Koordinaten pro Note berechnen
  let positions = Array.isArray(options.xPositions) ? options.xPositions : null;
  if (!positions && list.length > 0) {
    if (list.length === 1) {
      const minSingleX = keySigCount > 0 ? Math.round(keySigRightEdge + 22) : Math.round(width * 0.56);
      const baseSingleX = Number(options.firstNoteX) || Math.round(width * 0.56);
      positions = [Math.min(endX - 18, Math.max(baseSingleX, minSingleX))];
    } else {
      const chordPad = isChordStaff ? 14 : 0;
      const minMultiX = keySigCount > 0 ? Math.round(keySigRightEdge + 20 + (isChordStaff ? 8 : 0)) : (startX + (isExerciseStaff ? 68 + chordPad : 86));
      const firstNoteX = Math.max(Number(options.firstNoteX) || (startX + (isExerciseStaff ? 68 + chordPad : 86)), minMultiX);
      const maxSpace = isChordStaff ? 60 : 46;
      const minSpace = isChordStaff ? 42 : 30;
      const spacing = Number(options.noteSpacing) || (isExerciseStaff
        ? Math.min(maxSpace, Math.max(minSpace, Math.floor((endX - firstNoteX - 18) / Math.max(1, list.length - 1))))
        : Math.min(48, Math.max(34, Math.floor((endX - firstNoteX - 18) / Math.max(1, list.length - 1)))));
      positions = list.map((_, i) => firstNoteX + i * spacing);
    }
  } else if (!positions) {
    positions = [];
  }

  const notesHtml = list.map((item, idx) => {
    if (!item) return "";
    const nx = positions[idx] || (startX + 86 + idx * 46);
    const ny = notationStepToY(item.staffStep);
    const isTarget = highlightAll || (highlightFirst && idx === 0);
    const prevClef = idx > 0 ? list[idx - 1]?.clefId : firstClef;

    let changeClefHtml = "";
    if (showChangeClefs && idx > 0 && item.clefId && prevClef && item.clefId !== prevClef) {
      changeClefHtml = getNotationClefGlyphSVG(item.clefId, nx - 27, 0.72, 0.78);
      const [cMin, cMax] = getClefYBounds(item.clefId, 0.72);
      inkMinY = Math.min(inkMinY, cMin);
      inkMaxY = Math.max(inkMaxY, cMax);
    }

    const glyph = buildNotationNoteGlyph(item, nx, { foundPcs: isTarget ? options.foundPcs : null });
    inkMinY = Math.min(inkMinY, glyph.minY, ny - 7);
    inkMaxY = Math.max(inkMaxY, glyph.maxY, ny + 7);

    // Realistische Notenschrift ohne Einrahmung: aktive Note vorn leicht klarer (1.0), Folge-Noten minimal ruhiger
    const fadeOp = isTarget ? 1 : Math.max(0.64, 0.78 - idx * 0.028);
    const grpClass = `notation-note-group ${isTarget ? "is-target" : "is-upcoming"}`;

    // Nur die Note wird ruhiger, ihre Beschriftung bleibt voll lesbar
    return `${changeClefHtml}
      <g class="${grpClass}">
        <g opacity="${fadeOp.toFixed(2)}">${glyph.html}</g>
        ${options.showLabels ? buildNotationNoteLabelSVG(item, nx, options) : ""}
      </g>`;
  }).join("");

  let vbTop = 0;
  let vbHeight = height;
  if (options.fixedStaff) {
    vbTop = options.fixedStaff.top ?? 22;
    vbHeight = options.fixedStaff.height ?? 132;
  } else if (options.level != null || options.compact) {
    const isEmptyCompact = Boolean(options.compact && list.length === 0);
    const lvl = Number(options.level) || 1;
    const padY = isEmptyCompact ? 2 : 4;
    const baseTop = isEmptyCompact ? 44 : (lvl <= 1 ? 26 : lvl === 2 ? 18 : 6);
    const baseBottom = isEmptyCompact ? 132 : (lvl <= 1 ? 148 : lvl === 2 ? 156 : 168);
    vbTop = Math.min(baseTop, Math.floor(inkMinY - padY));
    const vbBottom = Math.max(baseBottom, Math.ceil(inkMaxY + padY), options.showLabels ? 176 : 0);
    vbHeight = vbBottom - vbTop;
  }

  return `<svg class="${clsName}" viewBox="0 ${vbTop} ${width} ${vbHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(options.ariaLabel || tr("Notensystem", "Musical staff"))}">
    ${options.underlayHtml || ""}
    ${staffLinesHtml}
    ${anchorHighlightHtml}
    ${clefMarkup}
    ${keySigMarkup ? `<g class="notation-keysig-layer">${keySigMarkup}</g>` : ""}
    <g class="notation-notes-layer${didShift ? " did-shift" : ""}">
      ${notesHtml}
    </g>
  </svg>`;
}

function buildNotationMiniStaffSVG(snapshot) {
  if (!snapshot) return "";
  const snapKeySig = normalizeNotationKeySigId(snapshot.keySignatureId || "none");
  const clefId = snapshot.clefId || "treble";
  let item = null;
  if (snapshot.isChord && Array.isArray(snapshot.chordTonesSpec) && snapshot.chordTonesSpec.length > 0) {
    const tones = snapshot.chordTonesSpec.map(sp =>
      getNotationNoteFromStaffStep(
        clefId,
        Number.isFinite(Number(sp.step)) ? Number(sp.step) : 4,
        Number(sp.acc) || 0,
        snapKeySig,
        sp.shownAcc
      )
    );
    if (snapshot.melodic && tones.length === 2) {
      return buildNotationStaffSVG(tones, { clefId, keySignatureId: snapKeySig, width: 220,
        firstNoteX: 132, highlightAll: true, className: "notation-mini-staff-svg" });
    }
    item = { ...tones[0], isChord: true, chordTones: tones };
  } else {
    item = getNotationNoteFromStaffStep(
      clefId,
      Number.isFinite(Number(snapshot.staffStep)) ? Number(snapshot.staffStep) : 4,
      Number(snapshot.accidental) || 0,
      snapKeySig,
      snapshot.shownAccidental
    );
  }
  return buildNotationStaffSVG([item], {
    clefId: item.clefId,
    keySignatureId: snapKeySig,
    width: 220,
    height: 176,
    firstNoteX: 132,
    highlightFirst: true,
    showChangeClefs: false,
    isChordStaff: Boolean(item.isChord),
    className: "notation-mini-staff-svg"
  });
}

function buildNotationKnowledgeStaffSVG(clefId, stepsOrSpecs, options = {}) {
  const keySigId = normalizeNotationKeySigId(options.keySignatureId || "none");
  const list = (Array.isArray(stepsOrSpecs) ? stepsOrSpecs : [stepsOrSpecs]).map(entry => {
    if (typeof entry === "number") {
      const defAcc = keySigId !== "none"
        ? getKeySignatureAccidentalForLetter(keySigId, getNotationNoteFromStaffStep(clefId, entry, 0).letter)
        : 0;
      return getNotationNoteFromStaffStep(clefId, entry, defAcc, keySigId);
    }
    return getNotationNoteFromStaffStep(clefId, entry.step ?? 4, entry.accidental ?? 0, keySigId, entry.shownAccidental);
  });
  return buildNotationStaffSVG(list, {
    clefId: clefId,
    keySignatureId: keySigId,
    width: options.width || 300,
    height: options.height || (options.labelDual ? 190 : 176),
    startX: 10,
    firstNoteX: list.length === 1 ? 160 : (keySigId !== "none" ? 114 : 88),
    noteSpacing: options.noteSpacing || 48,
    highlightFirst: false,
    highlightAll: Boolean(options.highlightAll),
    highlightAnchorLine: Boolean(options.highlightAnchorLine),
    showLabels: options.showLabels !== false,
    labelShort: Boolean(options.labelShort),
    // Wissensmodul: standardmäßig oktavgenaue Notennamen (c', fis'' bzw. C4, F♯5) statt bloßer Tonnamen
    labelOctave: options.labelOctave !== false,
    labelDual: Boolean(options.labelDual),
    className: options.className || "notation-knowledge-svg"
  });
}

const SOLFEGE_SCALE_STEPS = [
  { key: "Do_low",  syllable: "Do",  label: "Grundton (Do)",       semitones: 0,  resolveOffsets: [0] },
  { key: "Re",      syllable: "Re",  label: "2. Stufe (Re → Do)",  semitones: 2,  resolveOffsets: [2, 0] },
  { key: "Mi",      syllable: "Mi",  label: "3. Stufe (Mi → Do)",  semitones: 4,  resolveOffsets: [4, 2, 0] },
  { key: "Fa",      syllable: "Fa",  label: "4. Stufe (Fa → Do)",  semitones: 5,  resolveOffsets: [5, 4, 2, 0] },
  { key: "Sol",     syllable: "Sol", label: "5. Stufe (Sol → Do)", semitones: 7,  resolveOffsets: [7, 9, 11, 12] },
  { key: "La",      syllable: "La",  label: "6. Stufe (La → Do)",  semitones: 9,  resolveOffsets: [9, 11, 12] },
  { key: "Ti",      syllable: "Ti",  label: "7. Stufe (Ti → Do)",  semitones: 11, resolveOffsets: [11, 12] },
  { key: "Do_high", syllable: "Do",  label: "Obere Tonika (Do)",   semitones: 12, resolveOffsets: [12] }
];

const SOLFEGE_MINOR_SCALE_STEPS = [
  { key: "Do_low",  syllable: "Do",  label: "Grundton (Do)",        semitones: 0,  resolveOffsets: [0] },
  { key: "Re",      syllable: "Re",  label: "2. Stufe (Re → Do)",   semitones: 2,  resolveOffsets: [2, 0] },
  { key: "Me",      syllable: "Me",  label: "♭3. Stufe (Me → Do)",  semitones: 3,  resolveOffsets: [3, 2, 0] },
  { key: "Fa",      syllable: "Fa",  label: "4. Stufe (Fa → Do)",   semitones: 5,  resolveOffsets: [5, 3, 2, 0] },
  { key: "Sol",     syllable: "Sol", label: "5. Stufe (Sol → Do)",  semitones: 7,  resolveOffsets: [7, 8, 10, 12] },
  { key: "Le",      syllable: "Le",  label: "♭6. Stufe (Le → Do)",  semitones: 8,  resolveOffsets: [8, 10, 12] },
  { key: "Te",      syllable: "Te",  label: "♭7. Stufe (Te → Do)",  semitones: 10, resolveOffsets: [10, 12] },
  { key: "Do_high", syllable: "Do",  label: "Obere Tonika (Do)",    semitones: 12, resolveOffsets: [12] }
];

// Harmonisch Moll: Le bleibt tief, Ti führt im Halbton zum oberen Do.
const SOLFEGE_HARMONIC_MINOR_STEPS = SOLFEGE_MINOR_SCALE_STEPS.map(step => {
  if (step.key === "Te") return SOLFEGE_SCALE_STEPS.find(s => s.key === "Ti");
  return { ...step, resolveOffsets: step.resolveOffsets.map(offset => offset === 10 ? 11 : offset) };
});

function getSolfegeScaleSteps(tonality = "major", scale) {
  if (scale === "harmonic-minor") return SOLFEGE_HARMONIC_MINOR_STEPS;
  return tonality === "minor" ? SOLFEGE_MINOR_SCALE_STEPS : SOLFEGE_SCALE_STEPS;
}

const MELODY_RANGE_CONFIG = {
  "do-fa":  { label: "Do–Fa",        semitones: [0, 2, 4, 5],               badge: "Do–Fa" },
  "sol-do": { label: "Sol–Do",       semitones: [7, 9, 11, 12],             badge: "Sol–Do" },
  "full":   { label: "Ganze Tonart", semitones: [0, 2, 4, 5, 7, 9, 11, 12], badge: "Do–Do" },
  "harmonic-minor": {
    label: "Harmonisch Moll", badge: "Do–Do", tonality: "minor",
    semitones: SOLFEGE_HARMONIC_MINOR_STEPS.map(step => step.semitones)
  }
};

// Eigene Fortschrittsstufen, gleicher Tonvorrat und gleiche Antwortklaviatur.
MELODY_RANGE_CONFIG["long-major"] = { ...MELODY_RANGE_CONFIG.full, longPhrase: true };
MELODY_RANGE_CONFIG["long-minor"] = { ...MELODY_RANGE_CONFIG["harmonic-minor"], longPhrase: true };

const MELODY_RHYTHM_VALUES = {
  eighth:        { key: "eighth",        beats: 0.5, short: "1/8",  symbol: "♪",  de: "Achtel",         en: "Eighth" },
  quarter:       { key: "quarter",       beats: 1.0, short: "1/4",  symbol: "♩",  de: "Viertel",        en: "Quarter" },
  dottedQuarter: { key: "dottedQuarter", beats: 1.5, short: "1/4.", symbol: "♩.", de: "Punkt. Viertel", en: "Dotted 1/4" },
  half:          { key: "half",          beats: 2.0, short: "1/2",  symbol: "𝅗𝅥",  de: "Halbe",          en: "Half" }
};

const MELODY_RHYTHM_ORDER = ["eighth", "quarter", "dottedQuarter", "half"];

function getLocalizedMelodyRhythmValue(key) {
  const def = MELODY_RHYTHM_VALUES[key] || MELODY_RHYTHM_VALUES.quarter;
  return { ...def, label: tr(def.de, def.en) };
}

function getMelodyNoteValueSVG(rhythmKey, width = 18, height = 18) {
  let body = "";
  const filledHead = `<ellipse cx="8" cy="14" rx="3.4" ry="2.3" transform="rotate(-18 8 14)" fill="currentColor"/>`;
  const hollowHead = `<ellipse cx="8" cy="14" rx="3.4" ry="2.3" transform="rotate(-18 8 14)" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
  const stem = `<line x1="11" y1="13.5" x2="11" y2="2.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/>`;
  if (rhythmKey === "eighth") {
    body = filledHead + stem + `<path d="M11 2.5 C15 4.2 16 7.5 14 10" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" fill="none"/>`;
  } else if (rhythmKey === "dottedQuarter") {
    body = filledHead + stem + `<circle cx="14.5" cy="14.2" r="1.55" fill="currentColor"/>`;
  } else if (rhythmKey === "half") {
    body = hollowHead + stem;
  } else {
    body = filledHead + stem;
  }
  return `<svg class="melody-note-svg" width="${width}" height="${height}" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}

function getMelodyRestSVG(width = 11, height = 14) {
  return `<svg class="melody-note-svg" width="${width}" height="${height}" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5 3 L9 7 L5 10.5 L9 14.5 C6 14.5 4.5 16 6.5 17.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
}

// Im 6/8-Takt entspricht ein Puls einer punktierten Viertel, sonst einer Viertel.
function melodyDurationInBeats(rhythm, meter) {
  return MELODY_RHYTHM_VALUES[rhythm].beats / (meter === "6/8" ? 1.5 : 1);
}

function makeLongMelodyTemplate(meter, bars, steady = false) {
  const beatsPerBar = meter === "6/8" ? 2 : Number(meter[0]);
  const values = { e: "eighth", q: "quarter", d: "dottedQuarter", h: "half" };
  const steps = [];
  bars.forEach((bar, index) => {
    let offset = index * beatsPerBar;
    for (const token of bar) {
      const rhythm = values[token];
      const beats = melodyDurationInBeats(rhythm, meter);
      steps.push({ offset, beats, rhythm });
      offset += beats;
    }
  });
  return {
    id: `long_${meter.replace("/", "")}_${bars.join("_")}`,
    longPhrase: true, steady, meter, beatsPerBar, totalBeats: bars.length * beatsPerBar,
    hasRest: false, steps
  };
}

const MELODY_PHRASE_TEMPLATES = [
  makeLongMelodyTemplate("4/4", ["hh", "hh", "hh"], true),
  makeLongMelodyTemplate("4/4", ["hh", "hh", "hh", "hh"], true),
  makeLongMelodyTemplate("3/4", ["qqq", "deq"]),
  makeLongMelodyTemplate("6/8", ["eeed", "qed"]),
  makeLongMelodyTemplate("4/4", ["qeeh", "deqq"]),
  makeLongMelodyTemplate("3/4", ["qqq", "qeeq", "qh"]),
  makeLongMelodyTemplate("6/8", ["qeqe", "eeed", "dd"]),
  makeLongMelodyTemplate("4/4", ["qqh", "hqq", "deh", "hh"]),
  makeLongMelodyTemplate("6/8", ["eeed", "dqe", "qed", "dd"]),
  makeLongMelodyTemplate("4/4", ["hqq", "qqh", "deh", "qqh"]),
  // 4-Ton-Phrasen (ohne Pause, sowohl für Rhythmic als auch Dictation)
  { id: "p4_44_song1", meter: "4/4", beatsPerBar: 4, totalBeats: 4, hasRest: false, steps: [
    { offset: 0.0, beats: 1.5, rhythm: "dottedQuarter" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 1.0, rhythm: "quarter" },
    { offset: 3.0, beats: 1.0, rhythm: "quarter" }
  ] },
  { id: "p4_44_run1", meter: "4/4", beatsPerBar: 4, totalBeats: 4, hasRest: false, steps: [
    { offset: 0.0, beats: 1.0, rhythm: "quarter" },
    { offset: 1.0, beats: 0.5, rhythm: "eighth" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p4_44_lift1", meter: "4/4", beatsPerBar: 4, totalBeats: 4, hasRest: false, steps: [
    { offset: 0.0, beats: 0.5, rhythm: "eighth" },
    { offset: 0.5, beats: 0.5, rhythm: "eighth" },
    { offset: 1.0, beats: 1.0, rhythm: "quarter" },
    { offset: 2.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p4_44_sync1", meter: "4/4", beatsPerBar: 4, totalBeats: 4, hasRest: false, steps: [
    { offset: 0.0, beats: 0.5, rhythm: "eighth" },
    { offset: 0.5, beats: 1.0, rhythm: "quarter" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p4_44_breath1", meter: "4/4", beatsPerBar: 4, totalBeats: 8, hasRest: true, steps: [
    { offset: 0.0, beats: 1.0, rhythm: "quarter" },
    { offset: 1.0, beats: 2.0, rhythm: "half" },
    { offset: 4.0, beats: 2.0, rhythm: "half", restBefore: 1.0 },
    { offset: 6.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p4_34_sarabande", meter: "3/4", beatsPerBar: 3, totalBeats: 6, hasRest: false, steps: [
    { offset: 0.0, beats: 2.0, rhythm: "half" },
    { offset: 2.0, beats: 1.0, rhythm: "quarter" },
    { offset: 3.0, beats: 1.0, rhythm: "quarter" },
    { offset: 4.0, beats: 2.0, rhythm: "half" }
  ] },

  // 5-Ton-Phrasen
  { id: "p5_44_flow1", meter: "4/4", beatsPerBar: 4, totalBeats: 4, hasRest: false, steps: [
    { offset: 0.0, beats: 1.0, rhythm: "quarter" },
    { offset: 1.0, beats: 0.5, rhythm: "eighth" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 1.0, rhythm: "quarter" },
    { offset: 3.0, beats: 1.0, rhythm: "quarter" }
  ] },
  { id: "p5_44_drive", meter: "4/4", beatsPerBar: 4, totalBeats: 4, hasRest: false, steps: [
    { offset: 0.0, beats: 0.5, rhythm: "eighth" },
    { offset: 0.5, beats: 0.5, rhythm: "eighth" },
    { offset: 1.0, beats: 0.5, rhythm: "eighth" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p5_44_arc", meter: "4/4", beatsPerBar: 4, totalBeats: 8, hasRest: false, steps: [
    { offset: 0.0, beats: 1.5, rhythm: "dottedQuarter" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 2.0, rhythm: "half" },
    { offset: 4.0, beats: 2.0, rhythm: "half" },
    { offset: 6.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p5_44_pausePhrase", meter: "4/4", beatsPerBar: 4, totalBeats: 8, hasRest: true, steps: [
    { offset: 0.0, beats: 1.5, rhythm: "dottedQuarter" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 1.0, rhythm: "quarter" },
    { offset: 4.0, beats: 2.0, rhythm: "half", restBefore: 1.0 },
    { offset: 6.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p5_34_waltz", meter: "3/4", beatsPerBar: 3, totalBeats: 6, hasRest: false, steps: [
    { offset: 0.0, beats: 1.5, rhythm: "dottedQuarter" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 1.0, rhythm: "quarter" },
    { offset: 3.0, beats: 1.0, rhythm: "quarter" },
    { offset: 4.0, beats: 2.0, rhythm: "half" }
  ] },

  // 6-Ton-Phrasen
  { id: "p6_44_qa", meter: "4/4", beatsPerBar: 4, totalBeats: 8, hasRest: false, steps: [
    { offset: 0.0, beats: 1.0, rhythm: "quarter" },
    { offset: 1.0, beats: 0.5, rhythm: "eighth" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 2.0, rhythm: "half" },
    { offset: 4.0, beats: 2.0, rhythm: "half" },
    { offset: 6.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p6_44_chant", meter: "4/4", beatsPerBar: 4, totalBeats: 8, hasRest: true, steps: [
    { offset: 0.0, beats: 1.0, rhythm: "quarter" },
    { offset: 1.0, beats: 1.0, rhythm: "quarter" },
    { offset: 2.0, beats: 1.0, rhythm: "quarter" },
    { offset: 4.0, beats: 1.5, rhythm: "dottedQuarter", restBefore: 1.0 },
    { offset: 5.5, beats: 0.5, rhythm: "eighth" },
    { offset: 6.0, beats: 2.0, rhythm: "half" }
  ] },
  { id: "p6_44_eighths", meter: "4/4", beatsPerBar: 4, totalBeats: 4, hasRest: false, steps: [
    { offset: 0.0, beats: 1.0, rhythm: "quarter" },
    { offset: 1.0, beats: 0.5, rhythm: "eighth" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 0.5, rhythm: "eighth" },
    { offset: 2.5, beats: 0.5, rhythm: "eighth" },
    { offset: 3.0, beats: 1.0, rhythm: "quarter" }
  ] },
  { id: "p6_34_song", meter: "3/4", beatsPerBar: 3, totalBeats: 6, hasRest: false, steps: [
    { offset: 0.0, beats: 1.5, rhythm: "dottedQuarter" },
    { offset: 1.5, beats: 0.5, rhythm: "eighth" },
    { offset: 2.0, beats: 1.0, rhythm: "quarter" },
    { offset: 3.0, beats: 0.5, rhythm: "eighth" },
    { offset: 3.5, beats: 0.5, rhythm: "eighth" },
    { offset: 4.0, beats: 2.0, rhythm: "half" }
  ] }
];

function pickMelodyPhraseTemplate(range, style) {
  if (MELODY_RANGE_CONFIG[range]?.longPhrase) {
    const pool = MELODY_PHRASE_TEMPLATES.filter(t => t.longPhrase && t.steady === (style === "steady"));
    return pool[Math.floor(Math.random() * pool.length)];
  }
  if (style === "steady") {
    return {
      id: "steady_4_half",
      meter: "4/4",
      beatsPerBar: 4,
      totalBeats: 8,
      hasRest: false,
      steps: [
        { offset: 0, beats: 2, rhythm: "half" },
        { offset: 2, beats: 2, rhythm: "half" },
        { offset: 4, beats: 2, rhythm: "half" },
        { offset: 6, beats: 2, rhythm: "half" }
      ]
    };
  }
  const allowedCounts = range === "do-fa" ? [4, 5] : [4, 5, 6];
  const allowRests = style !== "dictation";
  const candidates = MELODY_PHRASE_TEMPLATES.filter(t =>
    !t.longPhrase && allowedCounts.includes(t.steps.length) && (allowRests || !t.hasRest)
  );
  const pool = candidates.length > 0 ? candidates : MELODY_PHRASE_TEMPLATES;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Übermäßige Sekunde in harmonisch Moll (Le–Ti, z. B. As–H in c-Moll). In Diktaten und beim Nachsingen unüblich,
 * deshalb führen Melodien den Leitton über den Grundton oder die Quinte. Stufen ab Do = 0, auch negativ oder über der Oktave.
 */
function isAugmentedSecondMove(from, to) {
  const a = ((from % 7) + 7) % 7;
  const b = ((to % 7) + 7) % 7;
  return (a === 5 && b === 6) || (a === 6 && b === 5);
}

function isHarmonicMinorPool(pool) {
  return pool.some(step => step.key === "Le") && pool.some(step => step.key === "Ti");
}

/**
 * Mögliche Schritte und Terzsprünge vom letzten Ton aus. In harmonisch Moll ohne übermäßige Sekunde. Weil der Leitton
 * dadurch fast nur noch zum Grundton führt, bleibt dort auch das Pendeln (Ti–Do–Ti–Do) aus.
 */
function getLongMelodyMoves(degrees, low, high, isHarmonicMinor) {
  const prev = degrees[degrees.length - 1];
  const isSwinging = degrees.length >= 3 && degrees[degrees.length - 3] === prev;
  return [-2, -1, -1, 1, 1, 2].filter(move => {
    const next = prev + move;
    if (next < low || next > high) return false;
    if (!isHarmonicMinor) return true;
    return !isAugmentedSecondMove(prev, next) && !(isSwinging && next === degrees[degrees.length - 2]);
  });
}

// Diatonische Stufen ab Do = 0. Die Dreiklangsbrechung legt den Tonraum
// fest, danach führen Schritte und kleine Sprünge zur nächsten Tonika.
function generateLongMelodySteps(pool, count, wide) {
  const openings = wide
    ? [[0, 2, 4, 7, 9], [9, 7, 4, 2, 0], [-3, 0, 2, 4, 7], [7, 4, 2, 0, -3]]
    : [[0, 2, 4], [4, 2, 0], [7, 4, 2], [2, 4, 7], [0, 4, 2], [4, 7, 4]];
  const degrees = [...openings[Math.floor(Math.random() * openings.length)]];
  const low = Math.min(0, ...degrees);
  const high = Math.max(7, ...degrees);
  const isHarmonicMinor = isHarmonicMinorPool(pool);
  while (degrees.length < count - 1) {
    const prev = degrees[degrees.length - 1];
    const moves = getLongMelodyMoves(degrees, low, high, isHarmonicMinor);
    degrees.push(prev + moves[Math.floor(Math.random() * moves.length)]);
  }
  const last = degrees[degrees.length - 1];
  degrees.push(last === 0 || last === 7 ? 4 : last < 4 ? 0 : 7);
  return degrees.map(degree => {
    if (degree < 0) return { step: pool[degree + 7], octaveShift: -12 };
    if (degree > 7) return { step: pool[degree - 7], octaveShift: 12 };
    return { step: pool[degree], octaveShift: 0 };
  });
}

function generateMusicalMelodySteps(pool, template, isMultiOctave, rootMidi) {
  if (template.longPhrase) return generateLongMelodySteps(pool, template.steps.length, isMultiOctave);
  const count = template.steps.length;
  const maxIdx = pool.length - 1;
  const pickWeightedIdx = (items) => {
    const totalW = items.reduce((s, x) => s + x.w, 0);
    let r = Math.random() * totalW;
    for (let i = 0; i < items.length; i++) {
      r -= items[i].w;
      if (r <= 0) return items[i].idx;
    }
    return items[items.length - 1].idx;
  };

  // Startton: stabiler Ruheton im Tonvorrat (Do, Mi, Sol, Do2) bevorzugt
  const anchorKeys = new Set(["Do_low", "Mi", "Me", "Sol", "Do_high"]);
  const startCandidates = pool.map((st, idx) => ({
    idx,
    w: anchorKeys.has(st.key) ? 3.2 : 1.0
  }));
  const indices = [pickWeightedIdx(startCandidates)];
  const isHarmonicMinor = isHarmonicMinorPool(pool);
  let lastMove = 0;

  for (let i = 1; i < count; i++) {
    const prevIdx = indices[i - 1];
    const stepTiming = template.steps[i];
    const isLast = i === count - 1;
    const isFast = stepTiming.beats <= 0.5;
    const candidates = [];

    for (let cIdx = 0; cIdx <= maxIdx; cIdx++) {
      if (isHarmonicMinor && isAugmentedSecondMove(prevIdx, cIdx)) continue;
      const diff = cIdx - prevIdx;
      const absDiff = Math.abs(diff);
      let w = 0.3;

      if (absDiff === 0) {
        // Tonwiederholungen besonders auf schnellen Achteln musikalisch natürlich, sonst sparsam
        w = isFast && i < count - 1 ? 1.8 : 0.45;
      } else if (absDiff === 1) {
        // Stufenweise Sekund-Bewegung bildet das Rückgrat singbarer Melodien
        w = 4.6;
        if (Math.abs(lastMove) >= 2 && Math.sign(diff) !== Math.sign(lastMove)) {
          w *= 1.85; // Gegenbewegung nach Sprung
        }
      } else if (absDiff === 2) {
        // Terzsprung
        w = 2.1;
        if (Math.abs(lastMove) >= 2 && Math.sign(diff) === Math.sign(lastMove)) {
          w *= 0.45;
        }
      } else if (absDiff === 3) {
        w = 0.9;
      } else {
        w = 0.35;
      }

      // Phrasenschluss: ruhende Endung (Do, Mi, Sol) oder offener Halbschluss (Re, Sol) bevorzugen
      if (isLast) {
        const key = pool[cIdx].key;
        if (key === "Do_low" || key === "Do_high" || key === "Sol") w *= 2.4;
        else if (key === "Mi" || key === "Me" || key === "Re") w *= 1.5;
        if (absDiff === 0 && stepTiming.beats >= 1.5) w *= 0.35;
      }

      candidates.push({ idx: cIdx, w });
    }

    const pickedIdx = pickWeightedIdx(candidates);
    lastMove = pickedIdx - prevIdx;
    indices.push(pickedIdx);
  }

  // Sicherstellen, dass nicht alle Töne identisch sind
  if (pool.length > 1 && indices.every(idx => idx === indices[0])) {
    indices[count - 1] = indices[0] > 0 ? indices[0] - 1 : 1;
  }

  // Mehr-Oktav-Modus: zusammenhängende Register-Abschnitte statt wildem Zickzack
  const octaveShifts = new Array(count).fill(0);
  if (isMultiOctave) {
    const regChoices = [-12, 0, 12];
    let curShift = regChoices[Math.floor(Math.random() * regChoices.length)];
    for (let i = 0; i < count; i++) {
      const valid = getValidOctaveShifts(rootMidi + pool[indices[i]].semitones);
      if (!valid.includes(curShift)) {
        curShift = valid.includes(0) ? 0 : valid[0];
      }
      // Optionale Register-Verlagerung an einer Phrasenmitte / Auftaktstelle
      if (i === Math.floor(count / 2) && Math.random() < 0.72) {
        const alt = valid.filter(s => s !== curShift);
        if (alt.length > 0) curShift = alt[Math.floor(Math.random() * alt.length)];
      }
      octaveShifts[i] = curShift;
    }
    if (octaveShifts.every(s => s === 0)) {
      const idx = Math.floor(Math.random() * count);
      const nonZero = getValidOctaveShifts(rootMidi + pool[indices[idx]].semitones).filter(s => s !== 0);
      if (nonZero.length > 0) {
        octaveShifts[idx] = nonZero[Math.floor(Math.random() * nonZero.length)];
      }
    }
  }

  return indices.map((poolIdx, i) => ({
    step: pool[poolIdx],
    octaveShift: octaveShifts[i]
  }));
}

function buildContextCadenceBars(rootMidi, tonality = "major") {
  const degKeys = tonality === "minor" ? ["i", "VI", "iv", "V"] : ["I", "vi", "IV", "V"];
  return degKeys.map(degKey => {
    const def = getLocalizedDegreeDef(degKey);
    const n = buildChordNotes(rootMidi, def);
    return {
      key: degKey,
      symbol: def.roman,
      label: def.label,
      short: def.short,
      notes: n.chordNotes,
      bass: n.bassNote
    };
  });
}

function getValidOctaveShifts(keyboardMidi, minMidi = 45, maxMidi = 84) {
  return [-12, 0, 12].filter(shift => {
    const m = keyboardMidi + shift;
    return m >= minMidi && m <= maxMidi;
  });
}

// Tonnamen-Tabellen, midiToNote & midiToGermanNote liegen zentral in js/music-utils.js
const FLAT_KEYS = new Set(["F", "Bb", "Eb", "Ab", "Db"]);

const HARMONIC_DATA = {
  roots: {
    "C":  { midi: 60, name: "C-Dur" },
    "G":  { midi: 67, name: "G-Dur" },
    "D":  { midi: 62, name: "D-Dur" },
    "F":  { midi: 65, name: "F-Dur" },
    "Bb": { midi: 58, name: "B-Dur" },
    "Eb": { midi: 63, name: "Es-Dur" },
    "Ab": { midi: 56, name: "As-Dur" },
    "A":  { midi: 57, name: "A-Dur" },
    "E":  { midi: 64, name: "E-Dur" },
    "B":  { midi: 59, name: "H-Dur" },
    "F#": { midi: 66, name: "Fis-Dur" },
    "Db": { midi: 61, name: "Des-Dur" }
  },

  degrees: {
    "I":     { roman: "I",     label: "Tonika",           short: "Tonika",     semitones: 0,  type: "maj",  bassOffset: 0 },
    "I7":    { roman: "I7",    label: "Tonika-Dom.7",     short: "I7",         semitones: 0,  type: "dom7", bassOffset: 0 },
    "Imaj7": { roman: "Imaj7", label: "Tonika-Maj7",      short: "Imaj7",      semitones: 0,  type: "maj7", bassOffset: 0 },
    "ii":    { roman: "ii",    label: "Subdominant-Parallele", semitones: 2,  type: "min",  bassOffset: 2 },
    "iii":   { roman: "iii",   label: "Dominant-Parallele", semitones: 4,  type: "min",  bassOffset: 4 },
    "III7":  { roman: "III7",  label: "Zwischendom. III", short: "III7",       semitones: 4,  type: "dom7", bassOffset: 4 },
    "IV":    { roman: "IV",    label: "Subdominante",     short: "Subdom.",    semitones: 5,  type: "maj",  bassOffset: 5 },
    "IV7":   { roman: "IV7",   label: "Subdom.-Dom.7",    short: "IV7",        semitones: 5,  type: "dom7", bassOffset: 5 },
    "iv":    { roman: "iv",    label: "Moll-Subdominante", semitones: 5,  type: "min",  bassOffset: 5 },
    "V":     { roman: "V",     label: "Dominante",        short: "Dominante",  semitones: 7,  type: "maj",  bassOffset: 7 },
    "V7":    { roman: "V7",    label: "Dominant-7",       short: "Dom. 7",     semitones: 7,  type: "dom7", bassOffset: 7 },
    "Vsus4": { roman: "Vsus4", label: "Dom.-Vorhalt",     short: "Vsus4",      semitones: 7,  type: "sus4", bassOffset: 7 },
    "vi":    { roman: "vi",    label: "Tonika-Parallele", semitones: 9,  type: "min",  bassOffset: 9 },
    "bVI":   { roman: "♭VI",   label: "Modal-♭VI",        short: "♭VI",        semitones: 8,  type: "maj",  bassOffset: 8 },
    "bVII":  { roman: "♭VII",  label: "Modal-♭VII",       short: "♭VII",       semitones: 10, type: "maj",  bassOffset: 10 },
    "V/V":   { roman: "V/V",   label: "Doppeldominante", semitones: 2,  type: "maj",  bassOffset: 2 },
    "bII7":  { roman: "♭II7",  label: "Tritonussubstitution", semitones: 1,  type: "dom7", bassOffset: 1 },

    // Stufen für Moll-Kadenzen (Funktionsbezeichnungen bezogen auf die Moll-Tonika)
    "i":     { roman: "i",     label: "Moll-Tonika",      short: "Tonika",     semitones: 0,  type: "min",  bassOffset: 0 },
    "iio":   { roman: "ii°",   label: "Verminderte II", semitones: 2, type: "dim",  bassOffset: 2 },
    "ii7b5": { roman: "iiø7",  label: "Halbverminderte II", semitones: 2,  type: "m7b5", bassOffset: 2 },
    "III":   { roman: "III",   label: "Tonika-Parallele", semitones: 3,  type: "maj",  bassOffset: 3 },
    "v":     { roman: "v",     label: "Moll-Dominante", semitones: 7,  type: "min",  bassOffset: 7 },
    "VI":    { roman: "VI",    label: "Tonika-Gegenklang", semitones: 8,  type: "maj",  bassOffset: 8 },
    "VII":   { roman: "VII",   label: "Dominant-Parallele", semitones: 10, type: "maj",  bassOffset: 10 },
    "N6":    { roman: "N6",    label: "Neapolitaner (♭II⁶)", semitones: 1,  type: "maj",  bassOffset: 5 },

    // B6: Kadenz-Umkehrungen (Stufe 5 und Schlussarten). bassOffset = Basston über der Tonika,
    // upper = Oberstimmen über dem Akkordgrundton (Grundlage für den Satz: keine Leitton- oder
    // Terzverdopplung im Sextakkord, im Quartsextvorhalt die Quinte verdoppelt).
    "I6":    { roman: "I⁶",    label: "Tonika-Sextakkord", short: "Terz im Bass",  semitones: 0,  type: "maj",  bassOffset: 4,  upper: [0, 7, 12], upperAlt: [0, 7, 19] },
    "I64":   { roman: "I⁶₄",   label: "Quartsextvorhalt",  short: "Quinte im Bass", semitones: 0, type: "maj",  bassOffset: 7,  upper: [0, 4, 7] },
    "ii6":   { roman: "ii⁶",   label: "Sextakkord der Subdominant-Parallele", semitones: 2,  type: "min",  bassOffset: 5,  upper: [0, 3, 7] },
    "ii65":  { roman: "ii⁶₅",  label: "Subdominante mit Sixte ajoutée", semitones: 2, type: "m7", bassOffset: 5, upper: [0, 7, 10] },
    "V6":    { roman: "V⁶",    label: "Dominant-Sextakkord", short: "Leitton im Bass", semitones: 7, type: "maj", bassOffset: 11, upper: [0, 7, 12], upperAlt: [0, 7, 19] },
    "V65":   { roman: "V⁶₅",   label: "Dominant-Quintsextakkord", semitones: 7,  type: "dom7", bassOffset: 11, upper: [0, 7, 10] },
    "i6":    { roman: "i⁶",    label: "Moll-Tonika-Sextakkord", short: "Terz im Bass", semitones: 0, type: "min", bassOffset: 3, upper: [0, 7, 12], upperAlt: [0, 7, 19] },
    "i64":   { roman: "i⁶₄",   label: "Quartsextvorhalt (Moll)", short: "Quinte im Bass", semitones: 0, type: "min", bassOffset: 7, upper: [0, 3, 7] },
    "iio6":  { roman: "ii°⁶",  label: "Verminderter Sextakkord", semitones: 2,  type: "dim",  bassOffset: 5,  upper: [0, 3, 6] },
    "ii7b5_65": { roman: "iiø⁶₅", label: "Halbverminderter Quintsextakkord", semitones: 2, type: "m7b5", bassOffset: 5, upper: [0, 6, 10] }
  },

  intervals: {
    "P1": { symbol: "P1", label: "Reine Prime",     short: "Prime",     semitones: 0 },
    "m2": { symbol: "m2", label: "Kleine Sekunde",  short: "kl. Sek.",  semitones: 1 },
    "M2": { symbol: "M2", label: "Große Sekunde",   short: "gr. Sek.",  semitones: 2 },
    "m3": { symbol: "m3", label: "Kleine Terz",     short: "kl. Terz",  semitones: 3 },
    "M3": { symbol: "M3", label: "Große Terz",      short: "gr. Terz",  semitones: 4 },
    "P4": { symbol: "P4", label: "Reine Quarte",    short: "Quarte",    semitones: 5 },
    "TT": { symbol: "TT", label: "Tritonus",        short: "Tritonus",  semitones: 6 },
    "P5": { symbol: "P5", label: "Reine Quinte",    short: "Quinte",    semitones: 7 },
    "m6": { symbol: "m6", label: "Kleine Sexte",    short: "kl. Sexte", semitones: 8 },
    "M6": { symbol: "M6", label: "Große Sexte",     short: "gr. Sexte", semitones: 9 },
    "m7": { symbol: "m7", label: "Kleine Septime",  short: "kl. Sept.", semitones: 10 },
    "M7": { symbol: "M7", label: "Große Septime",   short: "gr. Sept.", semitones: 11 },
    "P8": { symbol: "P8", label: "Reine Oktave",    short: "Oktave",    semitones: 12 },
    "m9": { symbol: "m9", label: "Kleine None",     short: "kl. None",  semitones: 13 },
    "M9": { symbol: "M9", label: "Große None",      short: "gr. None",  semitones: 14 },
    // Dezimen im eigenen Intervall-Training und beim Intervalllesen
    "m10": { symbol: "m10", label: "Kleine Dezime", short: "kl. Dezime", semitones: 15 },
    "M10": { symbol: "M10", label: "Große Dezime",  short: "gr. Dezime", semitones: 16 }
  },

  chords: {
    "maj":   { symbol: "maj",     label: "Dur-Dreiklang (1–3–5)",         short: "Dur",        offsets: [0, 4, 7] },
    "min":   { symbol: "m",       label: "Moll-Dreiklang (1–♭3–5)",       short: "Moll",       offsets: [0, 3, 7] },
    "dim":   { symbol: "dim",     label: "Verminderter Dreiklang (1–♭3–♭5)", short: "Vermindert", offsets: [0, 3, 6] },
    "aug":   { symbol: "aug",     label: "Übermäßiger Dreiklang (1–3–♯5)", short: "Übermäßig", offsets: [0, 4, 8] },
    "sus4":  { symbol: "sus4",    label: "Quartvorhalt (1–4–5)",          short: "Vorhalt",    offsets: [0, 5, 7] },
    "7":     { symbol: "7",       label: "Dominantseptakkord (1–3–5–♭7)", short: "Dom. 7",     offsets: [0, 4, 7, 10] },
    "maj7":  { symbol: "maj7",    label: "Großer Septakkord (1–3–5–7)",   short: "Major 7",    offsets: [0, 4, 7, 11] },
    "m7":    { symbol: "m7",      label: "Moll-Septakkord (1–♭3–5–♭7)",   short: "Moll 7",     offsets: [0, 3, 7, 10] },
    "sus2":  { symbol: "sus2",    label: "Sekundvorhalt (1–2–5)",         short: "Sus 2",      offsets: [0, 2, 7] },
    "m7b5":  { symbol: "m7♭5",    label: "Halbvermindert (1–♭3–♭5–♭7)",   short: "Halbverm.",  offsets: [0, 3, 6, 10] },
    "dim7":  { symbol: "°7",      label: "Vollvermindert (1–♭3–♭5–♭♭7)",  short: "Vollverm.",  offsets: [0, 3, 6, 9] },
    "mMaj7": { symbol: "m(maj7)", label: "Moll-Major-7 (1–♭3–5–7)",       short: "Moll-Maj7",  offsets: [0, 3, 7, 11] },
    "maj9":  { symbol: "maj9",    label: "Major-9 (1–3–5–7–9)",           short: "Major 9",    offsets: [0, 4, 7, 11, 14] },
    "7b9":   { symbol: "7♭9",     label: "Dominant-7♭9 (1–3–5–♭7–♭9)",   short: "Dom. 7♭9",   offsets: [0, 4, 7, 10, 13] },
    "7s9":   { symbol: "7♯9",     label: "Dominant-7♯9 (1–3–5–♭7–♯9)",   short: "Jazz 7♯9",   offsets: [0, 4, 7, 10, 15] },
    // Sixte ajoutée: Dur- bzw. Moll-Dreiklang mit hinzugefügter großer Sexte (BW-Abitur, Aufnahmeprüfungen)
    "6":     { symbol: "6",       label: "Dur mit großer Sexte (1–3–5–6)",  short: "Dur 6",    offsets: [0, 4, 7, 9] },
    "m6":    { symbol: "m6",      label: "Moll mit großer Sexte (1–♭3–5–6)", short: "Moll 6",  offsets: [0, 3, 7, 9] }
  },

  chordInversions: {
    "inv0": { symbol: "Bass: 1", label: "Grundstellung (Grundton im Bass)", short: "Grundstellung", stepIndex: 0 },
    "inv1": { symbol: "Bass: 3", label: "1. Umkehrung (Terz im Bass)",      short: "1. Umkehrung",  stepIndex: 1 },
    "inv2": { symbol: "Bass: 5", label: "2. Umkehrung (Quinte im Bass)",    short: "2. Umkehrung",  stepIndex: 2 },
    "inv3": { symbol: "Bass: 7", label: "3. Umkehrung (Septime im Bass)",   short: "3. Umkehrung",  stepIndex: 3 }
  },

  // Solfège-Stufen für C-Dur (inklusive Auflösungsweg zur Tonika)
  solfegeScale: [
    { key: "Do_low",  syllable: "Do",  label: "Grundton (Do)",        midi: 60, semitones: 0,  resolveMidis: [60] },
    { key: "Re",      syllable: "Re",  label: "2. Stufe (Re → Do)",   midi: 62, semitones: 2,  resolveMidis: [62, 60] },
    { key: "Mi",      syllable: "Mi",  label: "3. Stufe (Mi → Do)",   midi: 64, semitones: 4,  resolveMidis: [64, 62, 60] },
    { key: "Fa",      syllable: "Fa",  label: "4. Stufe (Fa → Do)",   midi: 65, semitones: 5,  resolveMidis: [65, 64, 62, 60] },
    { key: "Sol",     syllable: "Sol", label: "5. Stufe (Sol → Do)",  midi: 67, semitones: 7,  resolveMidis: [67, 69, 71, 72] },
    { key: "La",      syllable: "La",  label: "6. Stufe (La → Do)",   midi: 69, semitones: 9,  resolveMidis: [69, 71, 72] },
    { key: "Ti",      syllable: "Ti",  label: "7. Stufe (Ti → Do)",   midi: 71, semitones: 11, resolveMidis: [71, 72] },
    { key: "Do_high", syllable: "Do",  label: "Obere Tonika (Do)",    midi: 72, semitones: 12, resolveMidis: [72] }
  ]
};

function buildChordNotes(rootMidi, degreeDef) {
  const rootNote = rootMidi + degreeDef.semitones;
  let offsets = [0, 4, 7];
  if (degreeDef.type === "min") offsets = [0, 3, 7];
  if (degreeDef.type === "dom7") offsets = [0, 4, 7, 10];
  if (degreeDef.type === "maj7") offsets = [0, 4, 7, 11];
  if (degreeDef.type === "sus4") offsets = [0, 5, 7];
  if (degreeDef.type === "dim") offsets = [0, 3, 6];
  if (degreeDef.type === "m7b5") offsets = [0, 3, 6, 10];

  if (degreeDef.type === "m7") offsets = [0, 3, 7, 10];

  // Umkehrungs-Stufen (B6): Oberstimmen nach Satzregel, Basston = geforderter Umkehrungston,
  // immer tiefster Ton und nicht höher als a (57), damit die Lage nicht dünn wird.
  if (Array.isArray(degreeDef.upper)) {
    const upperRoot = rootNote > 67 ? rootNote - 12 : rootNote;
    const upperMidis = degreeDef.upper.map(s => upperRoot + s).sort((a, b) => a - b);
    let bassMidi = rootMidi - 12 + degreeDef.bassOffset;
    while (bassMidi > 57 || bassMidi > upperMidis[0] - 3) bassMidi -= 12;
    return {
      chordNotes: upperMidis.map(m => midiToNote(m)),
      bassNote: midiToNote(bassMidi)
    };
  }

  const chordNotes = offsets.map(s => midiToNote(rootNote + s));
  const bassNote = midiToNote(rootMidi - 12 + degreeDef.bassOffset);
  return { chordNotes, bassNote };
}

/** Akkordtöne einer Kadenz-Stufe relativ zum Akkordgrundton (Grundstellung, ohne Lage) */
function getCadenceDegreeChordOffsets(degreeDef) {
  switch (degreeDef?.type) {
    case "min": return [0, 3, 7];
    case "dim": return [0, 3, 6];
    case "sus4": return [0, 5, 7];
    case "dom7": return [0, 4, 7, 10];
    case "maj7": return [0, 4, 7, 11];
    case "m7": return [0, 3, 7, 10];
    case "m7b5": return [0, 3, 6, 10];
    default: return [0, 4, 7];
  }
}

/**
 * Tonklassen der drei Oberstimmen einer Kadenz-Stufe (Bass separat). Umkehrungs-Stufen geben ihre
 * Verdopplung über `upper` vor. Grundstellungs-Dreiklänge: Grundton, Terz, Quinte (Grundton im Bass
 * verdoppelt). Vierklänge in Grundstellung: Terz, Quinte, Septime. Varianten erlauben dem Satz eine
 * verdoppelte Terz (z. B. vi bzw. VI im Trugschluss, damit keine Quintparallelen entstehen), nur nicht in der
 * Dominante: Dort wäre es der Leitton.
 */
function getCadenceUpperVoiceOptions(degreeDef) {
  if (!degreeDef) return [[0, 4, 7]];
  const root = degreeDef.semitones || 0;
  if (Array.isArray(degreeDef.upper)) {
    // Sextakkorde: Grundton oder Quinte verdoppeln (nie den Basston = Terz bzw. Leitton)
    return [degreeDef.upper, degreeDef.upperAlt].filter(Array.isArray).map(list => list.map(s => root + s));
  }
  const tones = getCadenceDegreeChordOffsets(degreeDef);
  const bassIsRoot = ((degreeDef.bassOffset - root) % 12 + 12) % 12 === 0;
  if (tones.length >= 4) {
    const upper = bassIsRoot ? tones.slice(1) : tones.slice(0, 3);
    return [upper.map(s => root + s)];
  }
  const base = tones.map(s => root + s);
  if (!bassIsRoot || normalizePitchClass(root + tones[1]) === 11) return [base];
  // Grundstellungs-Dreiklang: zusätzlich mit verdoppelter Terz, der Grundton steht dann nur im Bass
  return [base, [root + tones[1], root + tones[2], root + tones[1] + 12]];
}

const CADENCE_VOICING_BASS_RANGE = Object.freeze([40, 57]);   // E – a
const CADENCE_VOICING_UPPER_RANGE = Object.freeze([53, 79]);  // f – g²

/**
 * Vierstimmiger Satz für eine ganze Kadenz (B6: Umkehrungen & Schlussarten): Der Bass führt die geforderten
 * Basstöne (Umkehrung!) in der Lage E–a möglichst schrittweise, die drei Oberstimmen bewegen sich so wenig
 * wie möglich und vermeiden offene Quint- und Oktavparallelen. Deterministisch (gleiche Eingabe → gleicher Satz),
 * damit Hörvergleiche mit einer anderen Stufe an derselben Stelle denselben Kontext behalten.
 * Ergebnis je Akkord: { notes: [Oberstimmen tief → hoch], bass, midis, bassMidi }.
 */
// Bei einer Modulation bleibt die zuvor gesetzte Ausgangskadenz für alle Hörvergleiche gleich.
function voiceCadenceProgression(degKeys, rootMidi, { previousChord = null, resolveDominant = false } = {}) {
  const rootPc = ((rootMidi % 12) + 12) % 12;
  const [bassLo, bassHi] = CADENCE_VOICING_BASS_RANGE;
  const [upLo, upHi] = CADENCE_VOICING_UPPER_RANGE;
  const isPerfectInterval = (a, b) => {
    const iv = (((b - a) % 12) + 12) % 12;
    return iv === 0 || iv === 7;
  };

  // 1. Mögliche Lagen je Akkord: Basston (Umkehrung!) + drei Oberstimmen in enger bis halbweiter Lage
  const statesPerChord = degKeys.map((degKey, chordIdx) => {
    const def = HARMONIC_DATA.degrees[degKey];
    // Vor der vollständigen Schluss-Tonika lässt der V7 die Quinte aus.
    // So kann der Grundton als gemeinsamer Ton liegen bleiben.
    const options = resolveDominant && degKey === "V7"
      ? [[7, 11, 17]]
      : getCadenceUpperVoiceOptions(def);
    const bassPc = (rootPc + (def?.bassOffset || 0)) % 12;
    const states = [];
    for (let bassMidi = bassLo; bassMidi <= bassHi; bassMidi++) {
      if (bassMidi % 12 !== bassPc) continue;
      options.forEach((option, optIdx) => {
        const pcs = option.map(st => (((rootPc + st) % 12) + 12) % 12);
        const placements = pcs.map(pcVal => {
          const list = [];
          for (let m = upLo; m <= upHi; m++) if (m % 12 === pcVal) list.push(m);
          return list;
        });
        placements[0].forEach(a => placements[1].forEach(b => placements[2].forEach(c => {
          const voices = [a, b, c].sort((x, y) => x - y);
          if (voices[0] === voices[1] || voices[1] === voices[2]) return;
          if (voices[2] - voices[0] > 12) return;
          if (voices[0] - bassMidi < 5) return;
          // Grundkosten: Lage (Mitte um g¹), Verdopplungs-Variante, Anfang nahe der gewohnten Lage
          let base = optIdx * 1.5 + Math.abs((voices[0] + voices[1] + voices[2]) / 3 - 66) * 0.15;
          if (chordIdx === 0 && !previousChord) base += Math.abs(voices[2] - 72) * 0.6 + Math.abs(bassMidi - 48) * 0.3;
          states.push({ bassMidi, voices, base });
        })));
      });
    }
    return states;
  });

  // 2. Übergangskosten: Stimmbewegung + offene Quint-/Oktavparallelen (alle Stimmpaare inkl. Bass)
  const transition = (prev, cur, index = 0) => {
    let cost = Math.abs(cur.bassMidi - prev.bassMidi) * 0.35;
    cur.voices.forEach((v, i) => {
      const step = Math.abs(v - prev.voices[i]);
      cost += step;
      // Übermäßige Sekunde zwischen kleiner Sexte und Leitton, in c-Moll As–H
      if (step === 3 && normalizePitchClass(Math.min(v, prev.voices[i]) - rootPc) === 8) cost += 100;
    });
    if (["V", "V7"].includes(degKeys[index - 1]) && ["vi", "VI"].includes(degKeys[index])) {
      // Trugschluss: Der Bass steigt nur einen Schritt, ein Leitton in der Oberstimme steigt zum Grundton.
      const bassStep = cur.bassMidi - prev.bassMidi;
      if (bassStep < 1 || bassStep > 2) cost += 100;
      if (normalizePitchClass(prev.voices[2] - rootPc) === 11 && cur.voices[2] !== prev.voices[2] + 1) cost += 100;
    }
    if (resolveDominant && ["I64", "i64"].includes(degKeys[index - 1]) && prev.bassMidi !== cur.bassMidi) {
      cost += 100; // Der Bass des Quartsextvorhalts bleibt zur Dominante liegen.
    }
    if (resolveDominant && index > 0 && degKeys[index - 1] === "V7") {
      const third = degKeys[index] === "i" ? 3 : 4;
      prev.voices.forEach((note, i) => {
        const pc = normalizePitchClass(note - rootPc);
        const step = pc === 11 ? 1 : pc === 5 ? third - 5 : 0;
        if (cur.voices[i] !== note + step) cost += 100;
      });
    }
    const prevAll = [prev.bassMidi, ...prev.voices];
    const curAll = [cur.bassMidi, ...cur.voices];
    for (let i = 0; i < 4; i++) {
      for (let j = i + 1; j < 4; j++) {
        const moved = curAll[i] !== prevAll[i] || curAll[j] !== prevAll[j];
        const sameDir = Math.sign(curAll[i] - prevAll[i]) === Math.sign(curAll[j] - prevAll[j]);
        if (moved && sameDir && isPerfectInterval(prevAll[i], prevAll[j]) && isPerfectInterval(curAll[i], curAll[j])
            && ((curAll[j] - curAll[i]) % 12 + 12) % 12 === ((prevAll[j] - prevAll[i]) % 12 + 12) % 12) {
          cost += 50;
        }
      }
    }
    return cost;
  };

  // 3. Günstigster Weg über die ganze Folge (dynamische Programmierung, deterministisch)
  const previous = previousChord && { bassMidi: previousChord.bassMidi, voices: previousChord.midis };
  let layer = statesPerChord[0].map(st => ({
    st, total: st.base + (previous ? transition(previous, st) : 0), from: null
  }));
  const layers = [layer];
  for (let k = 1; k < statesPerChord.length; k++) {
    layer = statesPerChord[k].map(st => {
      let bestPrev = null;
      layers[k - 1].forEach(node => {
        const total = node.total + transition(node.st, st, k) + st.base;
        if (!bestPrev || total < bestPrev.total - 1e-9) bestPrev = { total, node };
      });
      return { st, total: bestPrev ? bestPrev.total : st.base, from: bestPrev ? bestPrev.node : null };
    });
    layers.push(layer);
  }
  let node = layer.reduce((best, n) => (!best || n.total < best.total - 1e-9 ? n : best), null);
  const path = [];
  while (node) { path.unshift(node.st); node = node.from; }

  return degKeys.map((degKey, i) => {
    const st = path[i] || { bassMidi: bassLo, voices: [bassLo + 12, bassLo + 16, bassLo + 19] };
    return {
      key: degKey,
      midis: st.voices,
      bassMidi: st.bassMidi,
      notes: st.voices.map(m => midiToNote(m)),
      bass: midiToNote(st.bassMidi)
    };
  });
}

const CHORD_LEVEL_POOLS = {
  [CHORD_ENTRY_LEVEL]: ["maj", "min"],
  1: ["maj", "min", "dim", "aug"],
  2: ["maj", "min", "dim", "aug", "sus4", "7", "maj7", "m7"],
  3: ["maj", "min", "dim", "aug", "sus4", "7", "maj7", "m7", "sus2", "m7b5", "dim7", "mMaj7"],
  4: ["maj", "min", "dim", "aug", "sus4", "7", "maj7", "m7", "sus2", "m7b5", "dim7", "mMaj7", "maj9", "7b9", "7s9"],
  // Prüfungsnahes Spektrum (angelehnt an die Akkord-Höraufgabe im BW-Leistungsfach): Dur, Moll, übermäßig,
  // D7, maj7, m7, verminderter Septakkord und Sixte ajoutée in Dur und Moll – vierstimmig, enge Lage.
  5: ["maj", "min", "aug", "7", "maj7", "m7", "dim7", "6", "m6"]
};

// Stufen der Akkordtypen, die vierstimmig in enger Lage erklingen: Dreiklänge mit Grundton-Verdopplung
// in der Oktave (1–3–5–8), Vierklänge unverändert. Grundtöne liegen zwischen As und G (56–67),
// damit bleibt der Klang zwischen g und c³.
const CHORD_FOUR_VOICE_LEVELS = new Set([5]);

// Generische Tonstufe je Akkordton (1 = Grundton, 3 = Terz …) für die buchstabengenaue Schreibung
// (z. B. As-Moll = As · Ces · Es, C°7 = C · Es · Ges · Heses, E+ = E · Gis · His).
const CHORD_TONE_DEGREES = Object.freeze({
  maj: [1, 3, 5], min: [1, 3, 5], dim: [1, 3, 5], aug: [1, 3, 5], sus4: [1, 4, 5], sus2: [1, 2, 5],
  "7": [1, 3, 5, 7], maj7: [1, 3, 5, 7], m7: [1, 3, 5, 7], m7b5: [1, 3, 5, 7], dim7: [1, 3, 5, 7], mMaj7: [1, 3, 5, 7],
  maj9: [1, 3, 5, 7, 9], "7b9": [1, 3, 5, 7, 9], "7s9": [1, 3, 5, 7, 9],
  "6": [1, 3, 5, 6], m6: [1, 3, 5, 6]
});

function getChordToneDegrees(chordKey) {
  const def = HARMONIC_DATA.chords[chordKey];
  const deg = CHORD_TONE_DEGREES[chordKey];
  return def && deg && deg.length === def.offsets.length ? deg : null;
}

/**
 * Klingende Offsets (Halbtöne über dem Grundton) und Tonstufen eines Akkordtyps auf einer Stufe.
 * Stufe 5 (vierstimmig, enge Lage): Dreiklänge mit Grundton oben verdoppelt, Vierklänge unverändert.
 */
function getChordQualityVoicing(chordKey, level = 1) {
  const def = HARMONIC_DATA.chords[chordKey] || HARMONIC_DATA.chords.maj;
  const degrees = getChordToneDegrees(chordKey) || null;
  const offsets = [...def.offsets];
  const outDegrees = degrees ? [...degrees] : null;
  if (CHORD_FOUR_VOICE_LEVELS.has(Number(level)) && offsets.length === 3) {
    offsets.push(12);
    if (outDegrees) outDegrees.push(1);
  }
  return { offsets, degrees: outDegrees };
}

const CHORD_FLAT_SEMITONES = new Set([1, 3, 6, 10, 13]);
const CHORD_SHARP_SEMITONES = new Set([8, 15]);

function formatChordMidiHeuristicName(m, rootMidi, rootKey) {
  const semi = ((m - rootMidi) % 12 + 12) % 12;
  let useFlat = FLAT_KEYS.has(rootKey);
  if (CHORD_SHARP_SEMITONES.has(semi)) useFlat = false;
  else if (CHORD_FLAT_SEMITONES.has(semi)) useFlat = true;
  return midiToGermanNote(m, useFlat);
}

/**
 * Buchstabengenauer Name eines Akkordtons (mit Oktavzahl, wenn withOctave). Grundlage ist der
 * Grundton-Schlüssel (z. B. „Ab“) und die Tonstufe; ohne passende Angaben greift die bisherige
 * Halbton-Regel (♭ für ♭3/♭5/♭7/♭9, ♯ für ♯5/♯9, sonst nach Tonart).
 */
function spellChordToneName(midi, rootMidi, rootKey, degree, withOctave = true) {
  const root = parseSpelledRootKey(rootKey);
  const rootMatches = root && normalizePitchClass(SPELLED_LETTER_PCS[root.letterIdx] + root.accidental) === normalizePitchClass(rootMidi);
  if (rootMatches && Number.isInteger(degree) && degree >= 1) {
    const name = spellMidiOnLetter(midi, root.letterIdx + degree - 1, withOctave);
    if (name) return name;
  }
  const fallback = formatChordMidiHeuristicName(midi, rootMidi, rootKey);
  return withOctave ? fallback : fallback.replace(/-?\d+$/, "");
}

/**
 * Hinter einem Doppelvorzeichen steht die Taste dazu: „Heses4 (A)“. Umbenennen darf die Übung den Grundton nicht:
 * Er steht schon vor der Antwort da, und „Dis“ statt „Es“ verriete den verminderten Akkord.
 */
function formatChordMidiNoteList(midis, rootMidi, rootKey, degrees = null) {
  const rootLetter = parseSpelledRootKey(rootKey)?.letterIdx ?? 0;
  return midis.map((m, i) => {
    if (!Array.isArray(degrees) || !Number.isInteger(degrees[i])) return formatChordMidiHeuristicName(m, rootMidi, rootKey);
    const name = spellChordToneName(m, rootMidi, rootKey, degrees[i], true);
    if (getSpellingEffort(m, rootLetter + degrees[i] - 1) !== DOUBLE_ACCIDENTAL_EFFORT) return name;
    return `${name}\u00a0(${spellMidiOnLetter(m, USUAL_ROOT_LETTERS[normalizePitchClass(m)], false)})`;
  });
}

function formatChordGermanNotes(rootMidi, offsets, rootKey, degrees = null) {
  return formatChordMidiNoteList(offsets.map(semi => rootMidi + semi), rootMidi, rootKey, degrees).join(" · ");
}

const CHORD_INVERSION_LEVELS = {
  1: { chordKeys: ["maj"],             choices: ["inv0", "inv1", "inv2"] },
  2: { chordKeys: ["maj", "min"],      choices: ["inv0", "inv1", "inv2"] },
  3: { chordKeys: ["7", "maj7", "m7"], choices: ["inv0", "inv1", "inv2", "inv3"] },
  // Ab Stufe 4 auch der verminderte Dreiklang. Seine Stellungen klingen verschieden (Grundstellung
  // kl. Terz + kl. Terz, Sextakkord kl. Terz + Tritonus, Quartsextakkord Tritonus + kl. Terz).
  // Übermäßig bleibt bewusst außen vor: Er teilt die Oktave in drei gleiche große Terzen, jede
  // Umkehrung klingt (enharmonisch) wie ein anderer übermäßiger Dreiklang in Grundstellung –
  // ohne tonalen Zusammenhang ist die Stellung nicht hörbar, nur lesbar.
  4: { chordKeys: ["maj", "min", "dim"], choices: ["inv0", "inv1", "inv2"] },
  5: { chordKeys: ["maj", "min", "dim"], choices: ["inv0", "inv1", "inv2"], voicing: "close" },
  6: { chordKeys: ["maj", "min", "dim"], choices: ["inv0", "inv1", "inv2"], voicing: "open" }
};

// Kombinierte Abfrage „Akkordtyp + Stellung“ (Modus chord-type-inversion). Nur Akkorde, deren
// Stellungen eindeutig hörbar sind: kein übermäßiger Dreiklang und kein verminderter Septakkord
// (beide symmetrisch), keine Sixte ajoutée (C6 = Am7 mit C im Bass, Cm6 = Aø7 mit C im Bass).
// voicings: "triad" = dreistimmig eng (wie Stufe 1–4), "close"/"open" = vierstimmig enge/weite Lage.
const CHORD_TYPE_INVERSION_LEVELS = (() => {
  const raw = {
    1: { chordKeys: ["maj", "min", "dim"], voicings: ["triad"] },
    2: { chordKeys: ["maj", "min", "dim"], voicings: ["close", "open"] },
    3: { chordKeys: ["7", "maj7", "m7", "m7b5"], voicings: ["close"] },
    4: { chordKeys: ["maj", "min", "dim", "7", "maj7", "m7", "m7b5"], voicings: ["close", "open"] }
  };
  const out = {};
  Object.keys(raw).forEach(lvl => {
    const cfg = raw[lvl];
    const maxSize = Math.max(...cfg.chordKeys.map(k => HARMONIC_DATA.chords[k].offsets.length));
    const inversionKeys = ["inv0", "inv1", "inv2", "inv3"].slice(0, maxSize);
    const choices = [];
    cfg.chordKeys.forEach(chordKey => {
      const size = HARMONIC_DATA.chords[chordKey].offsets.length;
      inversionKeys.slice(0, size).forEach(invKey => choices.push(`${chordKey}|${invKey}`));
    });
    out[lvl] = Object.freeze({
      chordKeys: Object.freeze([...cfg.chordKeys]),
      inversionKeys: Object.freeze(inversionKeys),
      voicings: Object.freeze([...cfg.voicings]),
      choices: Object.freeze(choices)
    });
  });
  return Object.freeze(out);
})();

// Kurzbezeichnungen der Stufen (Kopfzeile, Übe-Mix, Hausaufgabe, Fortschritt) – eine Quelle für state.js & profile.js
function getChordQualityLevelShortLabels() {
  return {
    1: tr("Dreiklänge", "Triads"),
    2: tr("Sept & Sus", "7th & Sus"),
    3: tr("Erweitert", "Extended"),
    4: tr("Jazz & Optionstöne", "Jazz Tensions"),
    5: tr("Prüfungsnah vierstimmig", "Exam-style four-part"),
    [CHORD_ENTRY_LEVEL]: tr("Dur oder Moll", "Major or minor")
  };
}

function getChordInversionLevelShortLabels() {
  return {
    1: tr("Dur-Dreiklang", "Major Triad"),
    2: tr("Dur & Moll", "Major & Minor"),
    3: tr("Septakkorde (4)", "7th Chords (4)"),
    4: tr("Dur, Moll & vermindert", "Major, minor & diminished"),
    5: tr("Vierstimmig, enge Lage", "Four-part, close voicing"),
    6: tr("Vierstimmig, weite Lage", "Four-part, open voicing")
  };
}

/** Kurzbezeichnungen der Schlussarten-Stufen (Kopfzeile, Mixe, Hausaufgaben) */
function getCadenceEndingLevelShortLabels() {
  return {
    1: tr("Ganz- & Halbschluss", "Authentic & half"),
    2: tr("+ Trugschluss", "+ Deceptive"),
    3: tr("Alle vier", "All four"),
    4: tr("Mit Umkehrungen", "With inversions")
  };
}

function getChordTypeInversionLevelShortLabels() {
  return {
    1: tr("Dreiklänge", "Triads"),
    2: tr("Dreiklänge vierstimmig", "Four-part triads"),
    3: tr("Septakkorde", "Seventh chords"),
    4: tr("Drei- & Vierklänge", "Triads & sevenths")
  };
}

function parseChordTypeInversionKey(key) {
  const m = /^([A-Za-z0-9]+)\|(inv[0-3])$/.exec(String(key || ""));
  if (!m || !HARMONIC_DATA.chords[m[1]] || !HARMONIC_DATA.chordInversions[m[2]]) return null;
  const stepIndex = HARMONIC_DATA.chordInversions[m[2]].stepIndex;
  if (stepIndex >= HARMONIC_DATA.chords[m[1]].offsets.length) return null;
  return { chordKey: m[1], inversionKey: m[2], stepIndex };
}

function isChordArpeggioMode(mode) {
  return mode === "chord-arp-up" || mode === "chord-arp-down";
}

function isChordTypeInversionMode(mode) {
  return mode === "chord-type-inversion";
}

function isBlockChordMode(mode) {
  return mode === "interval-chords" || mode === "chord-inversions" || isChordTypeInversionMode(mode);
}

function isChordQualityMode(mode) {
  return mode === "interval-chords" || isChordArpeggioMode(mode);
}

function isChordMode(mode) {
  return isChordQualityMode(mode) || mode === "chord-inversions" || isChordTypeInversionMode(mode);
}

// Akkordsymbol-Zusatz hinter dem Grundton (Cm, C°, C+, Cø7 …) für Schrägstrich-Titel wie „Cm/Es“
const CHORD_SLASH_SUFFIX = Object.freeze({
  maj: "", min: "m", dim: "°", aug: "+", sus4: "sus4", sus2: "sus2",
  "7": "7", maj7: "maj7", m7: "m7", m7b5: "ø7", dim7: "°7", mMaj7: "m(maj7)",
  maj9: "maj9", "7b9": "7♭9", "7s9": "7♯9", "6": "6", m6: "m6"
});

function formatInversionChordTitle(rootMidi, rootKey, chordKey, bassMidi, inversionStep) {
  const degrees = getChordToneDegrees(chordKey) || [1, 3, 5, 7];
  const rootName = spellChordToneName(rootMidi, rootMidi, rootKey, 1, false);
  const suffix = Object.prototype.hasOwnProperty.call(CHORD_SLASH_SUFFIX, chordKey) ? CHORD_SLASH_SUFFIX[chordKey] : chordKey;
  if (inversionStep === 0) return `${rootName}${suffix}`;
  const bassName = spellChordToneName(bassMidi, rootMidi, rootKey, degrees[inversionStep], false);
  return `${rootName}${suffix}/${bassName}`;
}

function buildChordInversionNotes(rootMidi, chordKey, inversionStep, rootKey = "C") {
  const chordDef = HARMONIC_DATA.chords[chordKey] || HARMONIC_DATA.chords["maj"];
  const baseOffsets = chordDef.offsets;
  const baseDegrees = getChordToneDegrees(chordKey);
  const len = baseOffsets.length;
  const step = ((inversionStep % len) + len) % len;
  const rotatedOffsets = [
    ...baseOffsets.slice(step),
    ...baseOffsets.slice(0, step).map(o => o + 12)
  ];
  const degrees = baseDegrees ? [...baseDegrees.slice(step), ...baseDegrees.slice(0, step)] : null;
  let midis = rotatedOffsets.map(o => rootMidi + o);
  while (midis[0] > 63) midis = midis.map(m => m - 12);
  while (midis[0] < 52) midis = midis.map(m => m + 12);
  const bassMidi = midis[0];
  return {
    midis,
    degrees,
    bassMidi,
    bassNote: midiToNote(bassMidi),
    notes: midis.map(m => midiToNote(m)),
    noteDisplay: formatChordMidiNoteList(midis, rootMidi, rootKey, degrees).join(" · "),
    slashTitle: formatInversionChordTitle(rootMidi, rootKey, chordKey, bassMidi, step)
  };
}

// ---------- Vierstimmiger Satz (enge & weite Lage) ----------
// Gut hörbarer Mittelbereich g bis c³ (55–84). Nur wenn eine weite Lage dort nicht unterzubringen ist
// (z. B. Fis-Dur in Grundstellung), darf der Bass bis e (52) hinunter.
const CHORD_FOUR_VOICE_TOP = 84;
const CHORD_FOUR_VOICE_BASS_MIN = 55;
const CHORD_FOUR_VOICE_BASS_FALLBACK_MIN = 52;
const CHORD_FOUR_VOICE_BASS_MAX = 67;
// Tenor mindestens eine kleine Terz über dem Bass: keine dumpfen Sekunden unten, Terzen erst ab e
// (oberhalb der üblichen Tiefengrenze für Terzen um c)
const CHORD_FOUR_VOICE_MIN_BASS_GAP = 3;
const CHORD_FOUR_VOICE_MAX_BASS_GAP = 19;
const CHORD_FOUR_VOICE_BASS_TARGET = 58;
const CHORD_FOUR_VOICE_SOPRANO_TARGET = 74;

function hasChordToneBetween(lo, hi, chordPcs) {
  for (let m = lo + 1; m < hi; m++) {
    if (chordPcs.has(normalizePitchClass(m))) return true;
  }
  return false;
}

/**
 * Vierstimmiger Akkord mit Basston nach Umkehrung und drei Oberstimmen in enger („close“: Oberstimmen
 * innerhalb einer Oktave) oder weiter Lage („open“: Oberstimmen über eine Oktave gespreizt, zwischen
 * Nachbarstimmen liegt jeweils ein Akkordton, Abstand höchstens eine Oktave).
 * Dreiklänge: Die Oberstimmen enthalten alle drei Akkordtöne, verdoppelt wird der Basston – in enger
 * Lage geht es nicht anders, im Quartsextakkord ist es die Regel-Verdopplung der Quinte, beim
 * verminderten Sextakkord die bevorzugte Terz-Verdopplung. Vierklänge: alle vier Töne, keiner doppelt.
 * Deterministisch: Unter allen gültigen Lagen gewinnt die mit Bass nahe a/b und Sopran nahe d''.
 */
function buildFourVoiceChordVoicing(rootMidi, chordKey, inversionStep = 0, spacing = "close", rootKey = "C") {
  const def = HARMONIC_DATA.chords[chordKey] || HARMONIC_DATA.chords.maj;
  const offsets = def.offsets.slice(0, 4);
  const degreesAll = (getChordToneDegrees(chordKey) || [1, 3, 5, 7]).slice(0, offsets.length);
  const n = offsets.length;
  const step = ((Math.round(Number(inversionStep)) || 0) % n + n) % n;
  const isOpen = spacing === "open";
  const pcOf = i => normalizePitchClass(rootMidi + offsets[i]);
  const chordPcs = new Set(offsets.map((_, i) => pcOf(i)));
  const upperIdx = n === 3 ? [0, 1, 2] : [0, 1, 2, 3].filter(i => i !== step);

  const collect = (bassMin) => {
    let best = null;
    for (let bass = bassMin; bass <= CHORD_FOUR_VOICE_BASS_MAX; bass++) {
      if (normalizePitchClass(bass) !== pcOf(step)) continue;
      const options = upperIdx.map(i => {
        const list = [];
        for (let m = bass + CHORD_FOUR_VOICE_MIN_BASS_GAP; m <= CHORD_FOUR_VOICE_TOP; m++) {
          if (normalizePitchClass(m) === pcOf(i)) list.push(m);
        }
        return list;
      });
      options[0].forEach(a => options[1].forEach(b => options[2].forEach(c => {
        const voices = [{ m: a, i: upperIdx[0] }, { m: b, i: upperIdx[1] }, { m: c, i: upperIdx[2] }]
          .sort((x, y) => x.m - y.m);
        const [u1, u2, u3] = voices.map(v => v.m);
        if (u1 === u2 || u2 === u3) return;
        if (u1 - bass < CHORD_FOUR_VOICE_MIN_BASS_GAP || u1 - bass > CHORD_FOUR_VOICE_MAX_BASS_GAP) return;
        if (isOpen) {
          if (u3 - u1 <= 12 || u2 - u1 > 12 || u3 - u2 > 12) return;
          if (!hasChordToneBetween(u1, u2, chordPcs) || !hasChordToneBetween(u2, u3, chordPcs)) return;
        } else if (u3 - u1 >= 12) {
          return;
        }
        const score = Math.abs(bass - CHORD_FOUR_VOICE_BASS_TARGET)
          + 0.6 * Math.abs(u3 - CHORD_FOUR_VOICE_SOPRANO_TARGET)
          + 0.05 * (u1 - bass);
        if (!best || score < best.score - 1e-9) {
          best = { score, bass, voices };
        }
      })));
    }
    return best;
  };

  const best = collect(CHORD_FOUR_VOICE_BASS_MIN) || collect(CHORD_FOUR_VOICE_BASS_FALLBACK_MIN);
  if (!best) {
    // Rückfall (sollte nie greifen): dreistimmige Umkehrung
    const fb = buildChordInversionNotes(rootMidi, chordKey, step, rootKey);
    return { ...fb, spacing: "triad" };
  }
  const midis = [best.bass, ...best.voices.map(v => v.m)];
  const degrees = [degreesAll[step], ...best.voices.map(v => degreesAll[v.i])];
  return {
    midis,
    degrees,
    bassMidi: best.bass,
    bassNote: midiToNote(best.bass),
    notes: midis.map(m => midiToNote(m)),
    noteDisplay: formatChordMidiNoteList(midis, rootMidi, rootKey, degrees).join(" · "),
    slashTitle: formatInversionChordTitle(rootMidi, rootKey, chordKey, best.bass, step),
    spacing: isOpen ? "open" : "close"
  };
}

/** Klang einer Umkehrung je Lage: "triad" = dreistimmig eng (Stufen 1–4), sonst vierstimmig. */
function buildChordVoicingForSpacing(rootMidi, chordKey, inversionStep, spacing = "triad", rootKey = "C") {
  if (spacing === "close" || spacing === "open") {
    return buildFourVoiceChordVoicing(rootMidi, chordKey, inversionStep, spacing, rootKey);
  }
  return { ...buildChordInversionNotes(rootMidi, chordKey, inversionStep, rootKey), spacing: "triad" };
}

const RHYTHM_METERS = {
  "4/4": { key: "4/4", symbol: "4/4", roman: "4/4", short: "4er-Takt",    label: "4/4-Takt (4 Viertel)",     stepUnit: "quarter", beats: 4 },
  "3/4": { key: "3/4", symbol: "3/4", roman: "3/4", short: "3er-Walzer",  label: "3/4-Takt (Walzer)",        stepUnit: "quarter", beats: 3 },
  "2/4": { key: "2/4", symbol: "2/4", roman: "2/4", short: "2er-Marsch",  label: "2/4-Takt (Marsch)",        stepUnit: "quarter", beats: 2 },
  "6/8": { key: "6/8", symbol: "6/8", roman: "6/8", short: "Wiegetakt",   label: "6/8-Takt (2×3 Achtel)",    stepUnit: "eighth",  beats: 6 },
  "5/4": { key: "5/4", symbol: "5/4", roman: "5/4", short: "3 + 2 Takt",  label: "5/4-Takt (Ungerade 3+2)",  stepUnit: "quarter", beats: 5 },
  "7/8": { key: "7/8", symbol: "7/8", roman: "7/8", short: "2+2+3 Takt",  label: "7/8-Takt (Ungerade 7/8)",  stepUnit: "eighth",  beats: 7 }
};

const RHYTHM_METER_LEVELS = {
  1: ["4/4", "3/4"],
  2: ["2/4", "3/4", "4/4", "6/8"],
  3: ["4/4", "3/4", "6/8", "5/4", "7/8"]
};

function getRhythmMeterTiming(meterKey, bpm) {
  const def = RHYTHM_METERS[meterKey] || RHYTHM_METERS["4/4"];
  const beatMs = 60000 / bpm;
  const stepMs = def.stepUnit === "eighth" ? beatMs * 0.52 : beatMs;
  const barMs = def.beats * stepMs;
  return { def, stepMs, barMs };
}

function buildRhythmMeterEvents(meterKey, bpm, barsCount = 2, accentOnly = false) {
  const { def, stepMs, barMs } = getRhythmMeterTiming(meterKey, bpm);
  const events = [];

  for (let bar = 0; bar < barsCount; bar++) {
    const barOffset = bar * barMs;
    for (let b = 0; b < def.beats; b++) {
      const t = Math.round(barOffset + b * stepMs);
      if (b === 0) {
        events.push([t, accentOnly ? "accent" : "kick", 0.95]);
        if (!accentOnly) events.push([t, "accent", 0.85]);
      } else if (accentOnly) {
        events.push([t, "tick", 0.55]);
      } else if (meterKey === "4/4") {
        if (b === 2) events.push([t, "snare", 0.72]);
        events.push([t, b === 2 ? "tick" : "hat", b === 2 ? 0.65 : 0.72]);
      } else if (meterKey === "3/4") {
        events.push([t, "hat", 0.68], [t, "tick", 0.58]);
      } else if (meterKey === "2/4") {
        events.push([t, "snare", 0.74], [t, "tick", 0.62]);
      } else if (meterKey === "6/8") {
        if (b === 3) {
          events.push([t, "snare", 0.68], [t, "tick", 0.7]);
        } else {
          events.push([t, "hat", 0.56]);
        }
      } else if (meterKey === "5/4") {
        if (b === 3) {
          events.push([t, "snare", 0.74], [t, "tick", 0.68]);
        } else {
          events.push([t, "hat", 0.62], [t, "tick", 0.52]);
        }
      } else if (meterKey === "7/8") {
        if (b === 2) events.push([t, "snare", 0.7]);
        else if (b === 4) events.push([t, "tick", 0.78]);
        else events.push([t, "hat", 0.56]);
      }
    }
  }
  return { events, barMs, totalMs: barsCount * barMs };
}

const RHYTHM_DICTATION_CELLS = {
  quarter:          { key: "quarter",          symbol: "♩",     short: "Viertel",       label: "Viertelnote (1 Schlag)",            offsets: [0] },
  eighth2:          { key: "eighth2",          symbol: "♫",     short: "2 Achtel",      label: "Achtelpaar (1-und)",                offsets: [0, 0.5] },
  rest:             { key: "rest",             symbol: "Pause", short: "Pause",         label: "Viertelpause (Stille)",             offsets: [] },
  offbeat:          { key: "offbeat",          symbol: "und",   short: "Offbeat",       label: "Achtelpause + Achtel („und“)",      offsets: [0.5] },
  triplet:          { key: "triplet",          symbol: "3×♪",   short: "Triole",        label: "Achteltriole (3 gleichmäßige)",     offsets: [0, 1 / 3, 2 / 3] },
  eighths16:        { key: "eighths16",        symbol: "♪♬",   short: "Lang–kurz–kurz", label: "Achtel + zwei Sechzehntel",         offsets: [0, 0.5, 0.75] },
  sixteenths8:      { key: "sixteenths8",      symbol: "♬♪",   short: "Kurz–kurz–lang", label: "Zwei Sechzehntel + Achtel",         offsets: [0, 0.25, 0.5] },
  sixteenth4:       { key: "sixteenth4",       symbol: "♬",     short: "4×16tel",       label: "Vier Sechzehntel",                  offsets: [0, 0.25, 0.5, 0.75] },
  dotEighth16:      { key: "dotEighth16",      symbol: "♩.♬",  short: "Lang–kurz",     label: "Punktierte Achtel + Sechzehntel",   offsets: [0, 0.75] },
  sixteenDotEighth: { key: "sixteenDotEighth", symbol: "♬♩.",  short: "Kurz–lang",     label: "Sechzehntel + punktierte Achtel",   offsets: [0, 0.25] },
  sync16:           { key: "sync16",           symbol: "Synk.", short: "16tel-Synkope",   label: "16tel-Pause + 16tel-Synkopen",      offsets: [0.25, 0.75] }
};

const RHYTHM_DICTATION_LEVELS = {
  1: ["quarter", "eighth2", "rest"],
  2: ["quarter", "eighth2", "rest", "offbeat", "triplet"],
  3: ["quarter", "eighth2", "rest", "triplet", "eighths16", "sixteenths8", "sixteenth4"],
  4: ["quarter", "eighth2", "rest", "offbeat", "triplet", "dotEighth16", "sixteenDotEighth", "sync16"]
};

// Ab Stufe 5 entspricht eine Kachel einem Takt. Längen in Achteln,
// negative Werte sind Pausen, tie verbindet eine Note mit der nächsten.
const RHYTHM_BAR_LEVELS = {
  5: { meter: "2/4", count: 2, patterns: [
    { values: [4] }, { values: [2, 2] }, { values: [3, 1] }, { values: [-2, 1, 1] }
  ] },
  6: { meter: "3/4", count: 3, patterns: [
    { values: [4, 2] }, { values: [2, 4] }, { values: [3, 3] }, { values: [2, -2, 2] }
  ] },
  7: { meter: "6/8", count: 4, patterns: [
    { values: [3, 3] }, { values: [1, 1, 1, 3] }, { values: [3, 2, 1] },
    { values: [2, 1, 1, 1, 1] }, { values: [1, 2, 3] }, { values: [2, 1, 1, 2], tie: 1 }
  ] },
  8: { meter: "4/4", count: 4, noRests: true, patterns: [
    { values: [8] }, { values: [4, 4] }, { values: [2, 2, 4] },
    { values: [3, 1, 2, 2] }, { values: [2, 2, 2, 2], tie: 1 }, { values: [1, 1, 2, 3, 1] }
  ] }
};

function getRhythmBarLevelLabel(level) {
  const cfg = RHYTHM_BAR_LEVELS[level];
  const title = `${cfg.count} × ${cfg.meter}`;
  return cfg.noRests ? `${title} · ${tr("Ohne Pausen", "No rests")}` : title;
}

function rhythmBarPosition(ex, index = ex.rhythmStep) {
  return `${tf("Takt {n}", "Bar {n}", { n: index + 1 })} / ${ex.rhythmSlots.length}`;
}

function getRhythmBarPrompt() {
  return tr("Wähle für jeden Takt das passende Notenbild.", "Choose the matching rhythm for each bar.");
}

for (const [level, cfg] of Object.entries(RHYTHM_BAR_LEVELS)) {
  const unit = cfg.meter === "6/8" ? 3 : 2;
  cfg.beats = cfg.meter === "6/8" ? 2 : Number(cfg.meter[0]);
  RHYTHM_DICTATION_LEVELS[level] = cfg.patterns.map(({ values, tie }, index) => {
    const short = "ABCDEF"[index];
    const key = `bar${level}${short}`;
    const offsets = [];
    const durations = [];
    let cursor = 0;
    values.forEach((value, i) => {
      if (value > 0 && tie !== i - 1) {
        offsets.push(cursor / unit);
        durations.push((value + (tie === i ? values[i + 1] : 0)) / unit);
      }
      cursor += Math.abs(value);
    });
    RHYTHM_DICTATION_CELLS[key] = { key, short, symbol: short, values, tie, offsets, durations, unit };
    return key;
  });
}

function getRhythmBarLabel(cell) {
  const names = { 1: "eighth", 2: "quarter", 3: "dottedQuarter", 4: "half" };
  return cell.values.map((value, i) => {
    if (value < 0) return getLocalizedRhythmCell("rest").short;
    if (value === 8) return tr("Ganze Note", "Whole note");
    const label = getLocalizedMelodyRhythmValue(names[value]).label;
    return i === cell.tie ? `${label} (${getNotationTermTitle("tie")})` : label;
  }).join(", ");
}

const RHYTHM_TAP_SHIFT_EARLY_MS = 50;  // so viel gleichmäßiger Versatz zählt nicht als Fehler
const RHYTHM_TAP_SHIFT_LATE_MS = 90;
const RHYTHM_TAP_LEVELS = {
  1: { label: "Puls-Anker",        toleranceMs: 115, meters: ["4/4"],       cells: ["quarter", "rest"],                               blind: false },
  2: { label: "Achtel & 3/4",      toleranceMs: 90,  meters: ["4/4", "3/4"], cells: ["quarter", "rest", "eighth2"],                   blind: false },
  3: { label: "Synkopen & Triolen", toleranceMs: 70, meters: ["4/4"],       cells: ["quarter", "rest", "eighth2", "offbeat", "triplet"], blind: false },
  4: { label: "Blindflug",         toleranceMs: 80,  meters: ["4/4"],       cells: ["quarter", "rest", "eighth2", "offbeat"],          blind: true  }
};

// Merkwörter: eine Silbe je Ton (Rhythmus-Rad, „Rhythmus nachklopfen“). Sprachen ohne Eintrag zeigen keine.
const RHYTHM_CUE_WORDS = Object.freeze({
  de: Object.freeze({ quarter: "Brot", eighth2: "Ap-fel", triplet: "A-na-nas", sayAlong: "Sprich die Wörter mit." }),
  en: Object.freeze({ quarter: "Drum", eighth2: "Cof-fee", triplet: "El-e-phant", sayAlong: "Say the words as you tap." })
});

function rhythmGlyphParts() {
  const head = (cx, cy = 21) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="3.4" ry="2.4" transform="rotate(-18 ${cx} ${cy})" fill="currentColor"/>`;
  const stem = (x, yBottom = 20.5, yTop = 5.5) =>
    `<line x1="${x}" y1="${yBottom}" x2="${x}" y2="${yTop}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`;
  const quarterRestPath = (ox = 0, scale = 1) =>
    `<g transform="translate(${ox},0) scale(${scale})">
      <path d="M22 5.5 L26.5 10.5 L21.5 14.5 L26.5 19.5 C23 19.5 21 21.5 23.5 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </g>`;

  return { head, stem, quarterRestPath };
}

function buildRhythmValueGlyphs(values, unit, tie) {
  const { head, stem, quarterRestPath } = rhythmGlyphParts();
  const spacing = 13;
  const span = Math.max(36, values.length * spacing + 5);
  const x = i => (span - 4 - (values.length - 1) * spacing) / 2 + i * spacing;
  let pos = 0;
  const glyphs = values.map((value, i) => {
    const cx = x(i);
    const before = pos;
    pos += Math.abs(value);
    if (value < 0) return quarterRestPath(cx - 23);
    let glyph = value >= 4
      ? `<ellipse cx="${cx}" cy="21" rx="${value === 8 ? 4.7 : 3.5}" ry="2.6" stroke="currentColor" stroke-width="1.7"/>`
      : head(cx);
    if (value !== 8) glyph += stem(cx + 2.9);
    if (value === 3) glyph += `<circle cx="${cx + 6}" cy="20" r="1.45" fill="currentColor"/>`;
    if (value === 1) {
      const beam = values[i + 1] === 1 && pos % unit !== 0;
      if (beam) glyph += `<path d="M${cx + 2.9} 6h${spacing}" stroke="currentColor" stroke-width="3"/>`;
      else if (values[i - 1] !== 1 || before % unit === 0) {
        glyph += `<path d="M${cx + 2.9} 5q6 4 3 10" stroke="currentColor" stroke-width="2"/>`;
      }
    }
    if (tie === i) glyph += `<path d="M${cx} 25q6.5 6 13 0" stroke="currentColor" stroke-width="1.6"/>`;
    return glyph;
  }).join("");
  return { glyphs, span };
}

function getRhythmCellSVG(cellKey, width = 44, height = 26) {
  const cell = RHYTHM_DICTATION_CELLS[cellKey];
  if (cell?.values) {
    const { values, unit, tie } = cell;
    const { glyphs, span } = buildRhythmValueGlyphs(values, unit, tie);
    return `<svg class="rhythm-glyph-svg" width="${width}" height="${height}" viewBox="0 0 ${span} 30" fill="none" aria-hidden="true">${glyphs}</svg>`;
  }

  const { head, stem, quarterRestPath } = rhythmGlyphParts();
  let body = "";
  switch (cellKey) {
    case "quarter":
      body = head(22) + stem(24.9);
      break;
    case "rest":
      body = quarterRestPath(0, 1);
      break;
    case "eighth2":
      body = head(14) + stem(16.9) + head(31) + stem(33.9) +
        `<line x1="16.9" y1="5.5" x2="33.9" y2="5.5" stroke="currentColor" stroke-width="3" stroke-linecap="butt"/>`;
      break;
    case "offbeat":
      body = `<circle cx="13" cy="11" r="1.8" fill="currentColor"/>
        <path d="M13 12.2 C16 12.8 18 11.2 19 10 L14.8 22.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>` +
        head(30) + stem(32.9) +
        `<path d="M32.9 5.5 C36.5 7.5 37.5 10.5 35.5 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`;
      break;
    case "triplet":
      body = `<text x="24" y="7.5" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="900" font-family="'Lauscher Sans', sans-serif">3</text>` +
        head(10, 22) + stem(12.6, 21.5, 10) +
        head(22, 22) + stem(24.6, 21.5, 10) +
        head(34, 22) + stem(36.6, 21.5, 10) +
        `<line x1="12.6" y1="10" x2="36.6" y2="10" stroke="currentColor" stroke-width="2.8" stroke-linecap="butt"/>`;
      break;
    case "eighths16":
      body = head(9.5) + stem(12.1) + head(23.5) + stem(26.1) + head(35) + stem(37.6) +
        `<line x1="12.1" y1="5.5" x2="37.6" y2="5.5" stroke="currentColor" stroke-width="2.8"/>` +
        `<line x1="26.1" y1="10" x2="37.6" y2="10" stroke="currentColor" stroke-width="2.4"/>`;
      break;
    case "sixteenths8":
      body = head(9.5) + stem(12.1) + head(21) + stem(23.6) + head(35) + stem(37.6) +
        `<line x1="12.1" y1="5.5" x2="37.6" y2="5.5" stroke="currentColor" stroke-width="2.8"/>` +
        `<line x1="12.1" y1="10" x2="23.6" y2="10" stroke="currentColor" stroke-width="2.4"/>`;
      break;
    case "sixteenth4":
      body = head(8) + stem(10.5) + head(18) + stem(20.5) + head(28) + stem(30.5) + head(38) + stem(40.5) +
        `<line x1="10.5" y1="5.5" x2="40.5" y2="5.5" stroke="currentColor" stroke-width="2.8"/>` +
        `<line x1="10.5" y1="9.8" x2="40.5" y2="9.8" stroke="currentColor" stroke-width="2.4"/>`;
      break;
    case "dotEighth16":
      body = head(11.5) + stem(14.3) + `<circle cx="18.2" cy="21" r="1.6" fill="currentColor"/>` +
        head(33.5) + stem(36.3) +
        `<line x1="14.3" y1="5.5" x2="36.3" y2="5.5" stroke="currentColor" stroke-width="2.8"/>` +
        `<line x1="29.5" y1="10" x2="36.3" y2="10" stroke="currentColor" stroke-width="2.4"/>`;
      break;
    case "sixteenDotEighth":
      body = head(11) + stem(13.8) + head(28.5) + stem(31.3) + `<circle cx="35.6" cy="21" r="1.6" fill="currentColor"/>` +
        `<line x1="13.8" y1="5.5" x2="31.3" y2="5.5" stroke="currentColor" stroke-width="2.8"/>` +
        `<line x1="13.8" y1="10" x2="20.6" y2="10" stroke="currentColor" stroke-width="2.4"/>`;
      break;
    case "sync16":
      body = `<circle cx="10.5" cy="11" r="1.5" fill="currentColor"/>
        <circle cx="9.2" cy="15.5" r="1.5" fill="currentColor"/>
        <path d="M10.5 11.5 C13 12 14.5 10.8 15.2 9.8 L11.5 22.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>` +
        head(22.5) + stem(25.2) + head(36) + stem(38.7) +
        `<line x1="25.2" y1="5.5" x2="38.7" y2="5.5" stroke="currentColor" stroke-width="2.8"/>` +
        `<line x1="31.9" y1="10" x2="38.7" y2="10" stroke="currentColor" stroke-width="2.4"/>`;
      break;
    default:
      body = head(22) + stem(24.9);
  }

  return `<svg class="rhythm-glyph-svg" width="${width}" height="${height}" viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}

const RHYTHM_GROOVE_STYLES = {
  march:       { key: "march",       symbol: "1 & 3",  roman: "Marsch",   short: "Betonung 1 & 3",     label: "Marsch (Betonung auf 1 & 3)" },
  backbeat:    { key: "backbeat",    symbol: "2 & 4",  roman: "Backbeat", short: "Pop/Rock 2 & 4",     label: "Backbeat (Snare auf 2 & 4)" },
  syncopation: { key: "syncopation", symbol: "Off",    roman: "Synkope",  short: "Betonte „und“",      label: "Synkopen-Groove (Offbeats)" },
  swing:       { key: "swing",       symbol: "Swing",  roman: "Swing",    short: "Federnde Triole",    label: "Swing / Shuffle (triolisch)" },
  poly32:      { key: "poly32",      symbol: "3 : 2",  roman: "3 vs. 2",  short: "Polyrhythmus",       label: "Polyrhythmik (3 gegen 2)" }
};

const RHYTHM_OFFBEAT_POSITIONS = {
  "1":  { key: "1",  symbol: "1",   roman: "1",     short: "Onbeat 1",   label: "Schlag 1 (Onbeat)",     beatPos: 0 },
  "1+": { key: "1+", symbol: "1+",  roman: "1-und", short: "Offbeat",    label: "1-und (Offbeat)",       beatPos: 0.5 },
  "2":  { key: "2",  symbol: "2",   roman: "2",     short: "Onbeat 2",   label: "Schlag 2 (Onbeat)",     beatPos: 1 },
  "2+": { key: "2+", symbol: "2+",  roman: "2-und", short: "Offbeat",    label: "2-und (Offbeat)",       beatPos: 1.5 },
  "3":  { key: "3",  symbol: "3",   roman: "3",     short: "Onbeat 3",   label: "Schlag 3 (Onbeat)",     beatPos: 2 },
  "3+": { key: "3+", symbol: "3+",  roman: "3-und", short: "Offbeat",    label: "3-und (Offbeat)",       beatPos: 2.5 },
  "4":  { key: "4",  symbol: "4",   roman: "4",     short: "Onbeat 4",   label: "Schlag 4 (Onbeat)",     beatPos: 3 },
  "4+": { key: "4+", symbol: "4+",  roman: "4-und", short: "Offbeat",    label: "4-und (Offbeat)",       beatPos: 3.5 }
};

const RHYTHM_MICRO_TIMING_OPTIONS = {
  early:  { key: "early",  symbol: "↖", roman: "↖ Früh",  short: "Treibend",      label: "Zu früh (treibend vor dem Beat)" },
  pocket: { key: "pocket", symbol: "◎", roman: "◎ Exakt", short: "In the Pocket", label: "Exakt auf dem Beat („In the Pocket“)" },
  late:   { key: "late",   symbol: "↘", roman: "↘ Spät",  short: "Laid-back",     label: "Zu spät (zurückgelehnt / laid-back)" }
};

// Versatz der Snare beim Vergleich, wenn die Aufgabe selbst keinen hat (Lösung „Exakt“)
const RHYTHM_MICRO_COMPARE_MS = 56;

function buildRhythmGrooveEvents(ex, overrideKey = null, bpm = 90) {
  const beatMs = 60000 / bpm;
  const events = [];
  const subMode = ex.grooveKind; // 'style' | 'offbeat' | 'micro'
  const key = overrideKey || ex.targetItem.key;

  if (subMode === "style") {
    for (let bar = 0; bar < 2; bar++) {
      const bo = bar * 4 * beatMs;
      if (key === "march") {
        for (let b = 0; b < 4; b++) {
          events.push([Math.round(bo + b * beatMs), "hat", 0.5]);
          if (b === 0 || b === 2) events.push([Math.round(bo + b * beatMs), "snare", 0.85], [Math.round(bo + b * beatMs), "kick", 0.85]);
          else events.push([Math.round(bo + b * beatMs), "tick", 0.45]);
        }
      } else if (key === "backbeat") {
        for (let b = 0; b < 4; b++) {
          events.push([Math.round(bo + b * beatMs), "hat", 0.55]);
          events.push([Math.round(bo + (b + 0.5) * beatMs), "hat", 0.4]);
          if (b === 0 || b === 2) events.push([Math.round(bo + b * beatMs), "kick", 0.9]);
          else events.push([Math.round(bo + b * beatMs), "snare", 0.88]);
        }
      } else if (key === "syncopation") {
        for (let b = 0; b < 4; b++) {
          events.push([Math.round(bo + b * beatMs), b % 2 === 0 ? "kick" : "hat", 0.55]);
          events.push([Math.round(bo + (b + 0.5) * beatMs), "clave", 0.92]);
          if (b === 1 || b === 3) events.push([Math.round(bo + (b + 0.5) * beatMs), "snare", 0.72]);
        }
      } else if (key === "swing") {
        for (let b = 0; b < 4; b++) {
          events.push([Math.round(bo + b * beatMs), "hat", 0.78]);
          events.push([Math.round(bo + (b + 2 / 3) * beatMs), "hat", 0.58]);
          if (b === 0 || b === 2) events.push([Math.round(bo + b * beatMs), "kick", 0.82]);
          else events.push([Math.round(bo + b * beatMs), "snare", 0.68]);
        }
      } else if (key === "poly32") {
        // Pro Halbtakt (2 Beats): 2 Kicks vs 3 Claves
        for (let half = 0; half < 2; half++) {
          const ho = bo + half * 2 * beatMs;
          events.push([Math.round(ho), "kick", 0.9]);
          events.push([Math.round(ho + beatMs), "kick", 0.85]);
          events.push([Math.round(ho), "clave", 0.92]);
          events.push([Math.round(ho + (2 / 3) * beatMs), "clave", 0.85]);
          events.push([Math.round(ho + (4 / 3) * beatMs), "clave", 0.85]);
        }
      }
    }
    return { events, totalMs: 8 * beatMs, barMs: 4 * beatMs };
  }

  if (subMode === "offbeat") {
    const posDef = RHYTHM_OFFBEAT_POSITIONS[key] || RHYTHM_OFFBEAT_POSITIONS["1+"];
    // Takt 1 etabliert 1-2-3-4 Puls, Takt 2 spielt Groove + Cowbell-Akzent an Zielposition
    for (let bar = 0; bar < 2; bar++) {
      const bo = bar * 4 * beatMs;
      for (let b = 0; b < 4; b++) {
        events.push([Math.round(bo + b * beatMs), b % 2 === 0 ? "kick" : "hat", 0.6]);
        events.push([Math.round(bo + (b + 0.5) * beatMs), "hat", 0.32]);
        if (bar === 0 && b === 0) events.push([Math.round(bo), "accent", 0.55]);
      }
    }
    const targetMs = Math.round(4 * beatMs + posDef.beatPos * beatMs);
    events.push([targetMs, "cowbell", 1.0], [targetMs, "clave", 0.9]);
    return { events, totalMs: 8 * beatMs, barMs: 4 * beatMs };
  }

  // subMode === "micro" (Stufe 3 & 4)
  const sign = key === "early" ? -1 : (key === "late" ? 1 : 0);
  const mag = overrideKey ? (ex.microMagMs || RHYTHM_MICRO_COMPARE_MS) : ex.microMagMs;
  const shiftMs = sign * mag;

  for (let bar = 0; bar < 2; bar++) {
    const bo = bar * 4 * beatMs;
    for (let b = 0; b < 4; b++) {
      const t = bo + b * beatMs;
      events.push([Math.round(t), "hat", 0.45]);
      events.push([Math.round(t + 0.5 * beatMs), "hat", 0.34]);
      if (b === 0 || b === 2) {
        events.push([Math.round(t), "kick", 0.9]);
      } else {
        events.push([Math.round(Math.max(10, t + shiftMs)), "snare", 0.92]);
      }
    }
  }
  return { events, totalMs: 8 * beatMs, barMs: 4 * beatMs };
}

/** Ein Takt zum Vergleichen: beim Offbeat-Groove der zweite (dort liegt der Unterschied), sonst der erste */
function buildRhythmGrooveCompareEvents(ex, key, bpm = 90) {
  const { events, barMs } = buildRhythmGrooveEvents(ex, key, bpm);
  return ex.grooveKind === "offbeat"
    ? events.filter(([t]) => t >= barMs - 10).map(([t, sound, vel]) => [Math.max(0, Math.round(t - barMs)), sound, vel])
    : events.filter(([t]) => t < barMs - 10);
}

/** Einzelner Schlag des Diktats zwischen Vorpuls und Endpuls, damit auch Pausen und Offbeats einzuordnen sind */
function buildRhythmDictationBeatEvents(cell, beatIndex, beatMs) {
  return [
    [0, "tick", 0.56],
    [Math.round(beatMs), beatIndex === 0 ? "accent" : "tick", 0.34],
    ...cell.offsets.map(off => [Math.round((1 + off) * beatMs), "clave", 0.96]),
    [Math.round(2 * beatMs), "tick", 0.28]
  ];
}

/** Ordnet Taps den Zielzeitpunkten zu, der kleinste Abstand zuerst. Je Ziel { tapIdx, diff } oder null. */
function matchRhythmTaps(expectedMs, tapsMs, windowMs, shiftMs = 0) {
  const pairs = [];
  expectedMs.forEach((targetMs, expIdx) => {
    tapsMs.forEach((tapMs, tapIdx) => {
      const diff = tapMs - shiftMs - targetMs;
      if (Math.abs(diff) <= windowMs) pairs.push({ expIdx, tapIdx, diff });
    });
  });
  pairs.sort((a, b) => Math.abs(a.diff) - Math.abs(b.diff));
  const matches = expectedMs.map(() => null);
  const usedTaps = new Set();
  pairs.forEach(({ expIdx, tapIdx, diff }) => {
    if (matches[expIdx] || usedTaps.has(tapIdx)) return;
    usedTaps.add(tapIdx);
    matches[expIdx] = { tapIdx, diff };
  });
  return matches;
}

/**
 * Kleinster gleichmäßiger Versatz, mit dem die meisten Taps treffen. Wer im Takt bleibt, aber durch Kopfhörer, Gerät
 * oder Gewohnheit immer gleich viel zu früh oder zu spät ankommt, soll daran nicht scheitern.
 */
function findRhythmTapShift(expectedMs, tapsMs, windowMs, earlyMs, lateMs) {
  const countHits = shift => matchRhythmTaps(expectedMs, tapsMs, windowMs, shift).filter(Boolean).length;
  let best = 0;
  let bestHits = countHits(0);
  for (let step = 10; step <= Math.max(earlyMs, lateMs) && bestHits < tapsMs.length; step += 10) {
    for (const shift of [step, -step]) {
      if (shift > lateMs || -shift > earlyMs) continue;
      const hits = countHits(shift);
      if (hits > bestHits) {
        best = shift;
        bestHits = hits;
      }
    }
  }
  return best;
}

/** Auf Stufe 1 und 2 geht es um den Puls, die Zahl in Millisekunden erscheint erst ab Stufe 3 */
function isRhythmTapToleranceShown(ex) {
  return Number(ex?.level) >= 3;
}

function getRhythmTapToleranceText(ex) {
  return isRhythmTapToleranceShown(ex) ? tf("Toleranz ±{tol} ms", "Tolerance ±{tol} ms", { tol: ex.toleranceMs }) : "";
}

/** Kopfzeile über dem Klopf-Raster: Taktart, ab Stufe 3 mit Toleranz */
function getRhythmTapHeaderBadge(ex) {
  return isRhythmTapToleranceShown(ex) ? `${ex.meterKey} • ±${ex.toleranceMs} ms` : ex.meterKey;
}

/**
 * Bewertet angetippte Zeitpunkte (ms relativ zum Start der Spieler-Zählzeit) gegen erwartete Zielzeitpunkte.
 * Minimum-Distance-Matching, damit ein leicht verschobener Schlag keine Nachbarn verdrängt.
 * diffMs bleibt der gemessene Abstand, nur die Einstufung rechnet einen gleichmäßigen Versatz heraus.
 * Mit barMs zählt ein Schlag auf die nächste Eins nicht als zu viel: Wer im Puls bleibt, klopft dort von selbst weiter.
 */
function evaluateRhythmTaps(expectedEvents, actualTapsMs, toleranceMs, { barMs = Infinity } = {}) {
  const maxWindow = toleranceMs * 1.35;
  const exactWindow = toleranceMs * 0.65;
  const expectedMs = expectedEvents.map(ev => ev.relMs);
  const minGapMs = expectedMs.reduce((gap, t, i) => i ? Math.min(gap, t - expectedMs[i - 1]) : gap, Infinity);
  const shiftMs = findRhythmTapShift(expectedMs, actualTapsMs, maxWindow,
    Math.min(RHYTHM_TAP_SHIFT_EARLY_MS, minGapMs * 0.25), Math.min(RHYTHM_TAP_SHIFT_LATE_MS, minGapMs * 0.4));
  const matches = matchRhythmTaps(expectedMs, actualTapsMs, maxWindow, shiftMs);
  const usedTaps = new Set(matches.map(match => match?.tapIdx));
  const expResults = expectedEvents.map((ev, i) => ({
    ...ev,
    status: !matches[i] ? "missed" : Math.abs(matches[i].diff) <= exactWindow ? "exact" : "close",
    diffMs: matches[i] ? Math.round(matches[i].diff + shiftMs) : null
  }));

  const extraTapsMs = actualTapsMs.filter((tapMs, idx) => !usedTaps.has(idx) && tapMs - shiftMs < barMs - maxWindow);
  const exactCount = expResults.filter(r => r.status === "exact").length;
  const closeCount = expResults.filter(r => r.status === "close").length;
  const missedCount = expResults.filter(r => r.status === "missed").length;
  const extraCount = extraTapsMs.length;
  const matchedDiffs = expResults.filter(r => r.diffMs !== null).map(r => r.diffMs);
  const avgDiffMs = matchedDiffs.length > 0
    ? Math.round(matchedDiffs.reduce((s, v) => s + v, 0) / matchedDiffs.length)
    : null;

  return {
    expResults,
    extraCount,
    extraTapsMs,
    exactCount,
    closeCount,
    missedCount,
    avgDiffMs,
    passed: missedCount === 0 && extraCount === 0
  };
}

/**
 * Was bei einer Klopfrunde nicht stimmte: "empty", "early", "late", "missing", "extra", "mixed" oder null.
 * Ein Schlag neben dem Zeitfenster gehört zum nächsten verfehlten Ziel, solange er höchstens einen halben Schlag entfernt ist.
 * offBeats nennt dazu die betroffenen Zählzeiten mit Abstand in ms (negativ = zu früh).
 */
function diagnoseRhythmTaps(res, beatMs) {
  if (res.passed) return { kind: null, offBeats: [] };
  if (!res.extraCount && !res.exactCount && !res.closeCount) return { kind: "empty", offBeats: [] };
  const missed = res.expResults.filter(r => r.status === "missed");
  const offBeats = matchRhythmTaps(missed.map(r => r.relMs), res.extraTapsMs, beatMs / 2)
    .flatMap((match, i) => match ? [{ beatIdx: missed[i].beatIdx, diffMs: Math.round(match.diff) }] : []);
  if (offBeats.length) {
    const early = offBeats.filter(o => o.diffMs < 0).length;
    return { kind: early === offBeats.length ? "early" : early ? "mixed" : "late", offBeats };
  }
  return { kind: res.missedCount ? "missing" : "extra", offBeats };
}

/** Beschriftung einer Zählzeit, auf der ein Schlag fehlt */
function getRhythmTapMissLabel({ offBeats }, beatIdx) {
  const off = offBeats.find(o => o.beatIdx === beatIdx);
  return !off ? tr("Verpasst", "Missed") : off.diffMs < 0 ? tr("Zu früh", "Early") : tr("Zu spät", "Late");
}

function getRhythmTapHint({ kind, offBeats }) {
  const beat = offBeats[0]?.beatIdx + 1;
  switch (kind) {
    case "empty": return tr("Kein Schlag angekommen. Klopfe nach dem Vorzähler mit.", "No taps received. Join in after the count-in.");
    case "early": return offBeats.length > 1
      ? tr("Du klopfst zu früh. Warte den Schlag ab.", "You’re tapping too early. Wait for the beat.")
      : tf("Zu früh bei Schlag {n}. Warte ihn ab.", "Too early on beat {n}. Wait for it.", { n: beat });
    case "late": return offBeats.length > 1
      ? tr("Du klopfst zu spät. Zähle innerlich mit.", "You’re tapping too late. Count along in your head.")
      : tf("Zu spät bei Schlag {n}. Zähle innerlich mit.", "Too late on beat {n}. Count along in your head.", { n: beat });
    case "mixed": return tr("Mal zu früh, mal zu spät. Zähle gleichmäßig mit.", "Sometimes early, sometimes late. Keep a steady count.");
    case "missing": return tr("Es fehlen Schläge.", "Some taps are missing.");
    default: return tr("Du hast zu oft getippt.", "You tapped too many times.");
  }
}

const RHYTHM_TAP_CUE_MAX_LEVEL = 2; // ab Stufe 3 kommt der Offbeat vor, für den es kein Merkwort gibt

/** Merkwörter der Sprache, sobald eine Runde danebenging (ex.showCueWords). Sie bleiben bis zur nächsten Aufgabe stehen. */
function getRhythmTapCueWords(ex) {
  return ex.showCueWords && ex.level <= RHYTHM_TAP_CUE_MAX_LEVEL ? RHYTHM_CUE_WORDS[getAppLanguage()] || null : null;
}

/** Zeile über den Noten: „Schlag 2“ oder nach einem Fehler das Merkwort */
function updateRhythmTapBeatTag(tag, ex, idx) {
  const words = getRhythmTapCueWords(ex);
  tag.classList.toggle("is-cue-word", Boolean(words));
  tag.textContent = words ? words[ex.tapSlots[idx].cellKey] || "–" : tf("Schlag {n}", "Beat {n}", { n: idx + 1 });
}

const PROD_FREQUENCIES = {
  "63":    { key: "63",    freqHz: 63,    symbol: "63 Hz",   roman: "63 Hz",   short: "Subbass",  label: "63 Hz – Subbass & Kick-Fundament" },
  "125":   { key: "125",   freqHz: 125,   symbol: "125 Hz",  roman: "125 Hz",  short: "Bass",     label: "125 Hz – Bass-Druck & Wärme" },
  "250":   { key: "250",   freqHz: 250,   symbol: "250 Hz",  roman: "250 Hz",  short: "Fülle",    label: "250 Hz – Tiefmitten („Matsch“-Zone)" },
  "500":   { key: "500",   freqHz: 500,   symbol: "500 Hz",  roman: "500 Hz",  short: "Holz",     label: "500 Hz – Untere Mitten („Karton“)" },
  "800":   { key: "800",   freqHz: 800,   symbol: "800 Hz",  roman: "800 Hz",  short: "Mitten",   label: "800 Hz – Nasale Mitten & Holz" },
  "1000":  { key: "1000",  freqHz: 1000,  symbol: "1 kHz",   roman: "1 kHz",   short: "Kern",     label: "1 kHz – Zentrales Mittelband" },
  "1600":  { key: "1600",  freqHz: 1600,  symbol: "1,6 kHz", roman: "1,6 kHz", short: "Attack",   label: "1,6 kHz – Obermitten & Ansprache" },
  "2000":  { key: "2000",  freqHz: 2000,  symbol: "2 kHz",   roman: "2 kHz",   short: "Präsenz",  label: "2 kHz – Stimm-Fokus & Präsenz" },
  "2500":  { key: "2500",  freqHz: 2500,  symbol: "2,5 kHz", roman: "2,5 kHz", short: "Kante",    label: "2,5 kHz – Biss & Durchsetzungskraft" },
  "4000":  { key: "4000",  freqHz: 4000,  symbol: "4 kHz",   roman: "4 kHz",   short: "Direkt",   label: "4 kHz – Direktheit & Konsonanten" },
  "6300":  { key: "6300",  freqHz: 6300,  symbol: "6,3 kHz", roman: "6,3 kHz", short: "S-Laute",  label: "6,3 kHz – Sibilanz & Definition" },
  "8000":  { key: "8000",  freqHz: 8000,  symbol: "8 kHz",   roman: "8 kHz",   short: "Brillanz", label: "8 kHz – Höhen-Glanz & Frische" },
  "12000": { key: "12000", freqHz: 12000, symbol: "12 kHz",  roman: "12 kHz",  short: "Luft",     label: "12 kHz – Super-Höhen & „Air“-Band" }
};

const PROD_TONE_LEVELS = {
  1: { label: "5 Bänder (Basis)", choices: ["125", "250", "1000", "2000", "4000"] },
  2: { label: "8 Oktavbänder",    choices: ["63", "125", "250", "500", "1000", "2000", "4000", "8000"] },
  3: { label: "12 Bänder",        choices: ["63", "125", "250", "500", "800", "1000", "1600", "2500", "4000", "6300", "8000", "12000"] }
};

const PROD_EQ_NOISE_LEVELS = {
  1: { label: "Breiter EQ",  boostDb: 10.0, q: 1.6, choices: ["125", "250", "500", "1000", "2000", "4000"] },
  2: { label: "Oktav-EQ",    boostDb: 8.5,  q: 2.6, choices: ["63", "125", "250", "500", "1000", "2000", "4000", "8000"] },
  3: { label: "Chirurgisch", boostDb: 7.0,  q: 4.2, choices: ["63", "125", "250", "500", "800", "1000", "1600", "2500", "4000", "8000"] }
};

const MODES_TRAINING_DATA = {
  "ionian": {
    key: "ionian", degree: 1, roman: "Ionisch", short: "Dur (1 2 3 4 5 6 7)",
    label: "Ionisch (Dur-Tonleiter)",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    charTurn: [0, 4, 5, 7, 11, 12],
    vampOffsets: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]]
  },
  "dorian": {
    key: "dorian", degree: 2, roman: "Dorisch", short: "Moll mit ♮6",
    label: "Dorisch (1 2 ♭3 4 5 6 ♭7)",
    intervals: [0, 2, 3, 5, 7, 9, 10, 12],
    charTurn: [0, 3, 7, 9, 10, 7],
    vampOffsets: [[0, 3, 7, 10], [5, 9, 12]]
  },
  "phrygian": {
    key: "phrygian", degree: 3, roman: "Phrygisch", short: "Moll mit ♭2",
    label: "Phrygisch (1 ♭2 ♭3 4 5 ♭6 ♭7)",
    intervals: [0, 1, 3, 5, 7, 8, 10, 12],
    charTurn: [0, 3, 7, 8, 1, 0],
    vampOffsets: [[0, 3, 7], [1, 5, 8]]
  },
  "lydian": {
    key: "lydian", degree: 4, roman: "Lydisch", short: "Dur mit ♯4",
    label: "Lydisch (1 2 3 ♯4 5 6 7)",
    intervals: [0, 2, 4, 6, 7, 9, 11, 12],
    charTurn: [0, 4, 7, 6, 7, 11],
    vampOffsets: [[0, 4, 7, 11], [2, 6, 9]]
  },
  "mixolydian": {
    key: "mixolydian", degree: 5, roman: "Mixolydisch", short: "Dur mit ♭7",
    label: "Mixolydisch (1 2 3 4 5 6 ♭7)",
    intervals: [0, 2, 4, 5, 7, 9, 10, 12],
    charTurn: [0, 4, 7, 10, 9, 7],
    vampOffsets: [[0, 4, 7], [-2, 2, 5]]
  },
  "aeolian": {
    key: "aeolian", degree: 6, roman: "Äolisch", short: "Natürliches Moll (♭6, ♭7)",
    label: "Äolisch (1 2 ♭3 4 5 ♭6 ♭7)",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    // Die 2 unterscheidet Äolisch von Phrygisch, die ♭7 von harmonisch Moll. Im Pendel bringt sie der dritte Akkord.
    charTurn: [0, 2, 3, 10, 8, 7],
    vampOffsets: [[0, 3, 7], [-4, 0, 3], [-2, 2, 5]]
  },
  "locrian": {
    key: "locrian", degree: 7, roman: "Lokrisch", short: "Moll mit ♭2 & ♭5",
    label: "Lokrisch (1 ♭2 ♭3 4 ♭5 ♭6 ♭7)",
    intervals: [0, 1, 3, 5, 6, 8, 10, 12],
    charTurn: [0, 3, 6, 1, 0],
    vampOffsets: [[0, 3, 6, 10], [1, 5, 8]]
  },
  "harm_minor": {
    key: "harm_minor", roman: "Harm. Moll", short: "Moll mit ♮7",
    label: "Harmonisch Moll (♭6 & Leitton 7)",
    intervals: [0, 2, 3, 5, 7, 8, 11, 12],
    charTurn: [0, 3, 7, 8, 11, 12],
    vampOffsets: [[0, 3, 7], [7, 11, 14, 17]]
  }
};

const MODE_SCALE_LEVELS = {
  1: { label: "4 Grund-Modi",      randomRoot: false, choices: ["ionian", "aeolian", "dorian", "mixolydian"] },
  2: { label: "Alle 7 Modi (C)",   randomRoot: false, choices: ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"] },
  3: { label: "Alle 7 + Grundton", randomRoot: true,  choices: ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"] }
};

const MODE_CHAR_LEVELS = {
  1: { label: "Dur-Modi",           randomRoot: false, choices: ["ionian", "lydian", "mixolydian"] },
  2: { label: "Moll-Modi",          randomRoot: false, choices: ["aeolian", "dorian", "phrygian", "locrian"] },
  3: { label: "Alle + Harm. Moll",  randomRoot: true,  choices: ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian", "harm_minor"] }
};

const MODE_CADENCE_LEVELS = {
  1: { label: "4 Standard-Akkordpendel",   randomRoot: false, choices: ["ionian", "dorian", "mixolydian", "aeolian"] },
  2: { label: "Alle 6 modalen Akkordpendel", randomRoot: true,  choices: ["ionian", "dorian", "mixolydian", "aeolian", "lydian", "phrygian"] }
};

/**
 * Antwort „Akkordtyp + Stellung“ (Schlüssel „min|inv1“) als ein Eintrag: Bezeichnungen beider Teile
 * plus die Teil-Schlüssel für Kacheln, Auswertung und Hörvergleich.
 */
function getChordTypeInversionChoiceItem(key) {
  const parsed = parseChordTypeInversionKey(key);
  if (!parsed) return null;
  const typeDef = getLocalizedChordDef(parsed.chordKey);
  const invDef = getLocalizedChordInversionDef(parsed.inversionKey);
  if (!typeDef || !invDef) return null;
  return {
    key,
    chordKey: parsed.chordKey,
    inversionKey: parsed.inversionKey,
    stepIndex: parsed.stepIndex,
    offsets: [...typeDef.offsets],
    // Kurzform „Dur · 1. Umkehrung“ (Hörpaar, Rückschau, Tricky-Hinweise); ausführlich im label
    symbol: `${typeDef.short} · ${invDef.short}`,
    short: `${typeDef.short} · ${invDef.short}`,
    label: `${typeDef.label} · ${invDef.label}`,
    typeShort: typeDef.short,
    typeLabel: typeDef.label,
    inversionShort: invDef.short,
    inversionLabel: invDef.label
  };
}

// ---------- B6: Funktionssymbole (Anzeige-Option, nur Darstellung) ----------
// Deutsche Funktionstheorie (Riemann/Maler) statt römischer Stufen. Interne Schlüssel bleiben unverändert;
// Hochzahlen = hinzugefügte bzw. Vorhalts-Töne, Tiefzahl nach dem Buchstaben = Basston (T₃ = Terz im Bass).
// Schreibweisen wie im Nashville-Werkzeug (js/nashville.js): Dur-Parallelen „Tp/Sp/Dp“, Moll „tP/sP/dP“.
const DEGREE_FUNCTION_SYMBOLS = Object.freeze({
  "I": "T", "I7": "T⁷", "Imaj7": "Tmaj7", "ii": "Sp", "iii": "Dp", "III7": "(D⁷)", "IV": "S", "IV7": "S⁷",
  "iv": "s", "V": "D", "V7": "D⁷", "Vsus4": "D⁴", "vi": "Tp", "bVI": "sP", "bVII": "dP", "V/V": "DD", "bII7": "subD⁷",
  "i": "t", "iio": "s⁶", "ii7b5": "s⁶₅", "III": "tP", "v": "d", "VI": "tG", "VII": "dP", "N6": "N",
  "I6": "T₃", "I64": "D⁶₄", "ii6": "S⁶", "ii65": "S⁶₅", "V6": "D₃", "V65": "D⁷₃",
  "i6": "t₃", "i64": "D⁶₄", "iio6": "s⁶", "ii7b5_65": "s⁶₅"
});

// In Brasilien (Koellreutter) heißen die Parallelen „relativa“ und die Gegenklänge „antirrelativa“: Tr, Sr, Dr, Ta, in Moll tR, tA.
const FUNCTION_SYMBOLS_BRAZILIAN = Object.freeze({
  "Tp": "Tr", "Sp": "Sr", "Dp": "Dr", "Tg": "Ta", "tP": "tR", "sP": "sR", "dP": "dR", "tG": "tA"
});

/** Funktionssymbol in der Schreibweise der App-Sprache; auch für Doppelnamen wie „Dp / Tg“. */
function localizeFunctionSymbol(symbol) {
  if (getAppLanguage() !== "pt") return symbol;
  return String(symbol || "").split(" / ").map(part => FUNCTION_SYMBOLS_BRAZILIAN[part] || part).join(" / ");
}

/**
 * Zweite Zeile unter dem Symbol einer Kadenz-Stufe: Sie erklärt es, statt es zu wiederholen („V/V“ → „Doppeldominante“).
 * Dur und Moll getrennt: Die Tonika-Parallele ist in Dur vi (Tp), in Moll III (tP). Namen wie im Nashville-Werkzeug und
 * passend zu den Symbolen oben.
 */
function getDegreeCaption(degKey) {
  switch (degKey) {
    case "ii":    return tr("Subdom.-Parallele", "Supertonic");
    case "iii":   return tr("Dominant-Parallele", "Mediant");
    case "vi":    return tr("Tonika-Parallele", "Relative minor");
    case "iv":    return tr("Moll-Subdom.", "Minor subdom.");
    case "V/V":   return tr("Doppeldominante", "Secondary dominant");
    case "bII7":  return tr("Tritonussubstitution", "Tritone substitution");
    case "iio":   return tr("Vermindert", "Diminished");
    case "ii7b5": return tr("Halbvermindert", "Half-diminished");
    case "III":   return tr("Tonika-Parallele", "Relative major");
    case "v":     return tr("Moll-Dominante", "Minor dominant");
    case "VI":    return tr("Tonika-Gegenklang", "Submediant");
    case "VII":   return tr("Dominant-Parallele", "Subtonic");
    case "N6":    return tr("Neapolitaner", "Neapolitan");
    // Umkehrungen nennen wie I⁶ und V⁶ den Ton im Bass
    case "ii6":
    case "ii65":
    case "iio6":
    case "ii7b5_65": return getLocalizedDegreeDef("I6").short;
    case "V65":      return getLocalizedDegreeDef("V6").short;
    default:         return "";
  }
}

/** Weicher Trennstrich für lange Zusammensetzungen: „Doppel-dominante“ und „Väli-dominantti“ stehen in schmalen Kacheln zweizeilig. */
function addCaptionBreak(caption) {
  return caption.replace(/^(Doppel|Tritonus|Halb|Neapo|Väli|Puoli|Molli|Harha|Sub(?=mediantti))(?=[a-zä])/, "$1\u00ad");
}

function isHarmonyFunctionLabelsActive() {
  return typeof state !== "undefined" && state?.profile?.harmonyLabels === "functions";
}

/** Anzeige-Symbol einer Kadenz-Stufe gemäß Einstellung (römisch oder Funktion); Schlüssel bleibt intern. */
function formatDegreeDisplaySymbol(degKey, romanFallback = null) {
  const roman = romanFallback || HARMONIC_DATA.degrees[degKey]?.roman || String(degKey || "");
  if (isHarmonyFunctionLabelsActive() && DEGREE_FUNCTION_SYMBOLS[degKey]) return localizeFunctionSymbol(DEGREE_FUNCTION_SYMBOLS[degKey]);
  // In Urdu/Arabisch rückte ein führendes ♭ sonst hinter die Stufe
  return roman.startsWith("♭") && ["ur", "ar"].includes(getAppLanguage()) ? `\u2066${roman}\u2069` : roman;
}

// ---------- B6: Schlussarten ----------
// Erkennungsmerkmal ist allein das letzte Akkordpaar (Takt 3 → 4): V/V7 → I (Ganzschluss), … → V (Halbschluss),
// V/V7 → vi bzw. VI (Trugschluss), IV/iv → I (Plagalschluss). In Moll immer mit Dur-Dominante (Leitton).
const CADENCE_ENDING_KEYS = Object.freeze(["authentic", "half", "deceptive", "plagal"]);

const CADENCE_ENDING_DEFS = Object.freeze({
  authentic: Object.freeze({ key: "authentic", label: "Ganzschluss", short: "Ganzschluss", formula: { major: ["V", "I"], minor: ["V", "i"] } }),
  half:      Object.freeze({ key: "half",      label: "Halbschluss", short: "Halbschluss", formula: { major: [null, "V"], minor: [null, "V"] } }),
  deceptive: Object.freeze({ key: "deceptive", label: "Trugschluss", short: "Trugschluss", formula: { major: ["V", "vi"], minor: ["V", "VI"] } }),
  plagal:    Object.freeze({ key: "plagal",    label: "Plagalschluss", short: "Plagalschluss", formula: { major: ["IV", "I"], minor: ["iv", "i"] } })
});

function isCadenceEndingKey(key) {
  return Object.prototype.hasOwnProperty.call(CADENCE_ENDING_DEFS, key);
}

/** Formel einer Schlussart als Anzeige, z. B. „V → I“ bzw. „D → T“ (Halbschluss: „… → V“) */
function formatCadenceEndingFormula(endingKey, tonality = "major") {
  const def = CADENCE_ENDING_DEFS[endingKey];
  if (!def) return "";
  const pair = def.formula[tonality === "minor" ? "minor" : "major"];
  const text = pair.map(k => (k ? formatDegreeDisplaySymbol(k) : "…")).join(" → ");
  // In Urdu/Arabisch die Formel als links-nach-rechts isolieren, sonst kippt „… → V“ in „V → …“
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  return lang === "ar" || lang === "ur" ? `\u2066${text}\u2069` : text;
}

function getLocalizedCadenceEndingDef(endingKey, tonality = null) {
  const base = CADENCE_ENDING_DEFS[endingKey];
  if (!base) return null;
  const loc = typeof localizeEntryByTable === "function" ? localizeEntryByTable(base, "cadenceEndings", endingKey) : base;
  const ton = tonality || state?.currentExercise?.tonality || "major";
  const formula = formatCadenceEndingFormula(endingKey, ton);
  return {
    key: endingKey,
    label: loc.label,
    short: loc.short,
    name: loc.short,
    formula,
    symbol: formula,
    roman: formula
  };
}

function getChoiceItem(exType, choiceKey) {
  if (isPhraseListeningMode(exType)) return phraseChoice(choiceKey);
  if (isNotationTheoryMode(exType)) return getNotationTheoryChoice(exType, choiceKey);
  if (exType === "cadence") return getLocalizedDegreeDef(choiceKey);
  if (exType === "cadence-ending" || exType === "cadence-endings" || exType === "cadence-endings-minor") {
    const ton = exType === "cadence-endings-minor" ? "minor" : (exType === "cadence-endings" ? "major" : null);
    return getLocalizedCadenceEndingDef(choiceKey, ton);
  }
  if (exType === "cadence-minor") return getLocalizedDegreeDef(choiceKey);
  if (isNotationIntervalMode(exType)) return getNotationIntervalChoice(choiceKey);
  if (isNotationChordMode(exType)) return getNotationChordChoiceItem(choiceKey);
  if (isChordQualityMode(exType) || exType === "jazz-voicings") return getLocalizedChordDef(choiceKey);
  if (exType === "chord-inversions") return getLocalizedChordInversionDef(choiceKey);
  if (isChordTypeInversionMode(exType)) return getChordTypeInversionChoiceItem(choiceKey);
  if (exType === "rhythm-meter") return getLocalizedRhythmMeter(choiceKey);
  if (exType === "rhythm-dictation") return getLocalizedRhythmCell(choiceKey);
  if (exType === "rhythm-groove") {
    if (RHYTHM_GROOVE_STYLES[choiceKey]) return getLocalizedRhythmGroove(choiceKey);
    if (RHYTHM_OFFBEAT_POSITIONS[choiceKey]) return getLocalizedRhythmOffbeat(choiceKey);
    return getLocalizedRhythmMicroTiming(choiceKey);
  }
  if (exType === "prod-tone" || exType === "prod-eq-noise") {
    return getLocalizedProdFreq(choiceKey);
  }
  if (exType === "intonation" && typeof getIntonationChoiceItem === "function") {
    return getIntonationChoiceItem(choiceKey);
  }
  if (exType === "prod-soundstage" && typeof getSoundstageZoneDef === "function") {
    const z = getSoundstageZoneDef(choiceKey, state?.currentExercise?.level || 2);
    return {
      key: z.key,
      symbol: z.short,
      short: z.short,
      label: typeof formatSoundstagePanLabel === "function" ? formatSoundstagePanLabel(z.pct) : z.short
    };
  }
  if (exType === "prod-eq-mix" && typeof parseStudioEqChoiceKey === "function") {
    const parsed = parseStudioEqChoiceKey(choiceKey);
    const def = getLocalizedProdFreq(parsed.bandKey) || { symbol: `${parsed.bandKey}\u00A0Hz`, short: "" };
    const hasDir = String(choiceKey || "").includes(":");
    const dirShort = hasDir && typeof getStudioEqDirectionLabel === "function"
      ? getStudioEqDirectionLabel(parsed.direction, true)
      : def.short;
    return {
      key: String(choiceKey),
      symbol: def.symbol,
      short: dirShort,
      label: hasDir ? `${def.symbol} · ${dirShort}` : `${def.symbol} · ${def.short}`
    };
  }
  if (exType === "prod-balance" && typeof getProdBalanceZoneDef === "function") {
    const z = getProdBalanceZoneDef(choiceKey, state?.currentExercise?.level || 2);
    const dbText = typeof formatStudioDb === "function" ? formatStudioDb(z.db) : `${z.db}\u00A0dB`;
    const subText = typeof getProdBalanceZoneSubLabel === "function" ? getProdBalanceZoneSubLabel(z.db) : "";
    return {
      key: z.key,
      symbol: dbText,
      short: subText || dbText,
      label: subText ? `${dbText} (${subText})` : dbText
    };
  }
  if (exType === "prod-reverb" && typeof getProdReverbOptionShort === "function") {
    const lvl = state?.currentExercise?.level || 1;
    const short = getProdReverbOptionShort(choiceKey, lvl);
    const sub = typeof getProdReverbOptionSub === "function" ? getProdReverbOptionSub(choiceKey, lvl) : "";
    return {
      key: String(choiceKey),
      symbol: short,
      short: sub || short,
      label: sub && sub !== short ? `${short} (${sub})` : short
    };
  }
  if (exType === "prod-comp" && typeof getProdCompChoiceShort === "function") {
    const lvl = state?.currentExercise?.level || 2;
    const short = getProdCompChoiceShort(choiceKey, lvl);
    const sub = typeof getProdCompChoiceSub === "function" ? getProdCompChoiceSub(choiceKey, lvl) : "";
    return {
      key: String(choiceKey),
      symbol: short,
      short: sub || short,
      label: sub && sub !== short ? `${short} (${sub})` : short
    };
  }
  if (exType.startsWith("modes-")) {
    return getLocalizedModeDef(choiceKey);
  }
  return getLocalizedIntervalDef(choiceKey);
}

function computeBalancedRows(items) {
  const n = items.length;
  if (n <= 4) {
    return { rows: [items], maxCols: n };
  }
  if (n <= 8) {
    const r1 = Math.ceil(n / 2);
    return {
      rows: [items.slice(0, r1), items.slice(r1)],
      maxCols: r1
    };
  }
  const r1 = Math.ceil(n / 3);
  const rem = n - r1;
  const r2 = Math.ceil(rem / 2);
  return {
    rows: [
      items.slice(0, r1),
      items.slice(r1, r1 + r2),
      items.slice(r1 + r2)
    ],
    maxCols: r1
  };
}

// Einlinien-System. Balken reichen nur bis zum Ende der jeweiligen Schlaggruppe.
function buildNotationMeterSVG(groups) {
  let x = 7;
  const ink = groups.map(values => {
    const unit = values.reduce((n, value) => n + Math.abs(value), 0);
    const { glyphs, span } = buildRhythmValueGlyphs(values, unit);
    const group = `<g transform="translate(${x} 3)" data-eighths="${unit}">
      ${glyphs}
      <path d="M2 28v3h${span - 4}v-3" stroke="currentColor" stroke-width="1.2"/>
    </g>`;
    x += span + 3;
    return group;
  }).join("");
  const values = { 1: tr("Achtelnote", "Eighth note"), 2: tr("Viertelnote", "Quarter note"),
    3: tr("Punktierte Viertelnote", "Dotted quarter note"), 4: tr("Halbe Note", "Half note"),
    "-2": tr("Viertelpause", "Quarter rest") };
  const description = groups.map(group => tf("Klammer: {notes}", "Bracket: {notes}", {
    notes: group.map(value => values[value]).join(", ")
  })).join(". ");
  return `<svg class="notation-staff-svg theory-meter" viewBox="0 0 ${x + 4} 40" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(description)}">
    <path d="M3 24H${x}" stroke="currentColor" opacity=".45"/>
    <path d="M3 17v14M${x} 17v14" stroke="currentColor" stroke-width="1.3"/>${ink}
  </svg>`;
}
