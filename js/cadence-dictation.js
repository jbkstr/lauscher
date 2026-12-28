/**
 * Lauscher • Akkordfolgen-Diktat (C5 / Phase 5d: cadence-dictation).
 *
 * Führt in fünf Stufen von zwei Schlussakkorden in Grundstellung über drei Akkorde mit
 * ersten Umkehrungen und vierstimmige Kadenzen mit Bass bis zu zwölf zusammenhängenden
 * Akkorden (3×4) mit Symbolen, Stellung, Bass und Oberstimme in Dur und Moll.
 * Nutzt die gemeinsame Zeitachse, getrennte Stimmen-Historien und satztreue Wiedergabe
 * aus js/voice-dictation.js sowie Stimmführung und Symbolanzeige aus js/notation.js.
 */
"use strict";

const CADENCE_DICT_MODE_ID = "cadence-dictation";
const CADENCE_DICT_MAX_LEVEL = 5;
const CADENCE_DICT_DEFAULT_BPM = 68;

// Kanonische Zerlegung aller im B6-Vokabular genutzten Stufenschlüssel für
// getrennte Bewertung von Akkord, Stellung (Umkehrung) und Septime sowie eindeutige Auswahl.
const CADENCE_DICT_DEGREE_META = Object.freeze({
  "I":        Object.freeze({ root: "I",   family: "I",      inv: 0, seventh: false, tonality: "major" }),
  "I6":       Object.freeze({ root: "I",   family: "I",      inv: 1, seventh: false, tonality: "major" }),
  "I64":      Object.freeze({ root: "I",   family: "I",      inv: 2, seventh: false, tonality: "major" }),
  "ii":       Object.freeze({ root: "ii",  family: "ii",     inv: 0, seventh: false, tonality: "major" }),
  "ii6":      Object.freeze({ root: "ii",  family: "ii",     inv: 1, seventh: false, tonality: "major" }),
  "ii65":     Object.freeze({ root: "ii",  family: "ii7",    inv: 1, seventh: true,  tonality: "major" }),
  "IV":       Object.freeze({ root: "IV",  family: "IV",     inv: 0, seventh: false, tonality: "major" }),
  "V":        Object.freeze({ root: "V",   family: "V",      inv: 0, seventh: false, tonality: "both" }),
  "V6":       Object.freeze({ root: "V",   family: "V",      inv: 1, seventh: false, tonality: "both" }),
  "V7":       Object.freeze({ root: "V",   family: "V7",     inv: 0, seventh: true,  tonality: "both" }),
  "V65":      Object.freeze({ root: "V",   family: "V7",     inv: 1, seventh: true,  tonality: "both" }),
  "vi":       Object.freeze({ root: "vi",  family: "vi",     inv: 0, seventh: false, tonality: "major" }),
  "i":        Object.freeze({ root: "i",   family: "i",      inv: 0, seventh: false, tonality: "minor" }),
  "i6":       Object.freeze({ root: "i",   family: "i",      inv: 1, seventh: false, tonality: "minor" }),
  "i64":      Object.freeze({ root: "i",   family: "i",      inv: 2, seventh: false, tonality: "minor" }),
  "iio":      Object.freeze({ root: "iio", family: "iio",    inv: 0, seventh: false, tonality: "minor" }),
  "iio6":     Object.freeze({ root: "iio", family: "iio",    inv: 1, seventh: false, tonality: "minor" }),
  "ii7b5":    Object.freeze({ root: "iio", family: "ii7b5",  inv: 0, seventh: true,  tonality: "minor" }),
  "ii7b5_65": Object.freeze({ root: "iio", family: "ii7b5",  inv: 1, seventh: true,  tonality: "minor" }),
  "iv":       Object.freeze({ root: "iv",  family: "iv",     inv: 0, seventh: false, tonality: "minor" }),
  "VI":       Object.freeze({ root: "VI",  family: "VI",     inv: 0, seventh: false, tonality: "minor" })
});

const CADENCE_DICT_LEVEL_SPECS = Object.freeze({
  1: Object.freeze({
    level: 1,
    length: 2,
    sectionSize: 2,
    askInversion: false,
    requiredVoices: Object.freeze([]),
    pools: Object.freeze({
      major: Object.freeze(["I", "ii", "IV", "V", "vi"])
    })
  }),
  2: Object.freeze({
    level: 2,
    length: 3,
    sectionSize: 3,
    askInversion: true,
    requiredVoices: Object.freeze([]),
    pools: Object.freeze({
      major: Object.freeze(["I", "I6", "ii6", "IV", "V", "V6", "vi"])
    })
  }),
  3: Object.freeze({
    level: 3,
    length: 4,
    sectionSize: 4,
    askInversion: true,
    requiredVoices: Object.freeze(["lower"]),
    pools: Object.freeze({
      major: Object.freeze(["I", "I6", "I64", "ii6", "IV", "V", "V6", "vi"]),
      minor: Object.freeze(["i", "i6", "i64", "iio6", "iv", "V", "V6", "VI"])
    })
  }),
  4: Object.freeze({
    level: 4,
    length: 4,
    sectionSize: 4,
    askInversion: true,
    requiredVoices: Object.freeze(["lower", "upper"]),
    pools: Object.freeze({
      major: Object.freeze(["I", "I6", "I64", "ii6", "ii65", "IV", "V", "V6", "V7", "V65", "vi"]),
      minor: Object.freeze(["i", "i6", "i64", "iio6", "ii7b5_65", "iv", "V", "V6", "V7", "V65", "VI"])
    })
  }),
  5: Object.freeze({
    level: 5,
    length: 12,
    sectionSize: 4,
    askInversion: true,
    requiredVoices: Object.freeze(["lower", "upper"]),
    pools: Object.freeze({
      major: Object.freeze(["I", "I6", "I64", "ii6", "ii65", "IV", "V", "V6", "V7", "V65", "vi"]),
      minor: Object.freeze(["i", "i6", "i64", "iio6", "ii7b5_65", "iv", "V", "V6", "V7", "V65", "VI"])
    })
  })
});

// Geprüfte Vorlagen aus dem B6-Vokabular (Stufen 1–5).
// Alle Folgen werden einmalig über voiceCadenceProgression(..., { resolveDominant: true }) gesetzt
// und automatisiert auf Stimmführung, Parallelen, Leitton, Septime, Tonraum und Übergänge 4→5 / 8→9 geprüft.
const CADENCE_DICT_TEMPLATES = Object.freeze([
  // ── Stufe 1: Zwei Schlussakkorde in Dur, Grundstellung ──
  { id: "cd1_auth",    level: 1, tonality: "major", keys: ["C", "F", "G", "D"], degrees: ["V", "I"] },
  { id: "cd1_plagal",  level: 1, tonality: "major", keys: ["C", "F", "G", "D"], degrees: ["IV", "I"] },
  { id: "cd1_decep",   level: 1, tonality: "major", keys: ["C", "F", "G", "D"], degrees: ["V", "vi"] },
  { id: "cd1_half_iv", level: 1, tonality: "major", keys: ["C", "F", "G", "D"], degrees: ["IV", "V"] },
  { id: "cd1_half_i",  level: 1, tonality: "major", keys: ["C", "F", "G", "D"], degrees: ["I", "V"] },
  { id: "cd1_half_ii", level: 1, tonality: "major", keys: ["C", "F", "G", "D"], degrees: ["ii", "V"] },

  // ── Stufe 2: Drei Akkorde in Dur, erste Umkehrungen ──
  { id: "cd2_i6_iv_v", level: 2, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I6", "IV", "V"] },
  { id: "cd2_ii6_v_i", level: 2, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["ii6", "V", "I"] },
  { id: "cd2_v6_i_iv", level: 2, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["V6", "I", "IV"] },
  { id: "cd2_i_v6_i",  level: 2, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "V6", "I"] },
  { id: "cd2_iv_v_vi", level: 2, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["IV", "V", "vi"] },

  // ── Stufe 3: Vier Akkorde in Dur oder Moll (+ Bass) ──
  { id: "cd3_maj_cad",    level: 3, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "IV", "V", "I"] },
  { id: "cd3_maj_i6_ii6", level: 3, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "I6", "ii6", "V"] },
  { id: "cd3_maj_i64",    level: 3, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "ii6", "I64", "V"] },
  { id: "cd3_maj_v6",     level: 3, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "V6", "I", "IV"] },
  { id: "cd3_min_cad",    level: 3, tonality: "minor", keys: ["A", "D", "E", "G"],       degrees: ["i", "iv", "V", "i"] },
  { id: "cd3_min_iio6",   level: 3, tonality: "minor", keys: ["A", "D", "E", "G"],       degrees: ["i", "iio6", "i64", "V"] },
  { id: "cd3_min_decep",  level: 3, tonality: "minor", keys: ["A", "D", "E", "G"],       degrees: ["i", "i6", "V", "VI"] },

  // ── Stufe 4: Vier Akkorde inkl. V7 / V65 / ii65 (+ Bass & Oberstimme) ──
  { id: "cd4_maj_v7",      level: 4, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "ii65", "V7", "I"] },
  { id: "cd4_maj_v65",     level: 4, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "V65", "I", "IV"] },
  { id: "cd4_maj_i64_v7",  level: 4, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["ii6", "I64", "V7", "I"] },
  { id: "cd4_maj_decep_v", level: 4, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "ii65", "V", "vi"] },
  { id: "cd4_maj_v65_vi",  level: 4, tonality: "major", keys: ["C", "F", "G", "D", "Bb"], degrees: ["I", "vi", "V65", "I"] },
  { id: "cd4_min_v7",      level: 4, tonality: "minor", keys: ["A", "D", "E", "G"],       degrees: ["i", "ii7b5_65", "V7", "i"] },
  { id: "cd4_min_i64_v7",  level: 4, tonality: "minor", keys: ["A", "D", "E", "G"],       degrees: ["iio6", "i64", "V7", "i"] },
  { id: "cd4_min_v65",     level: 4, tonality: "minor", keys: ["A", "D", "E", "G"],       degrees: ["i", "V65", "i", "iv"] },

  // ── Stufe 5: Zwölf Akkorde (3×4 Abschnitte) als ein zusammenhängender Satz ──
  {
    id: "cd5_maj_period1", level: 5, tonality: "major", keys: ["C", "F", "G", "D"],
    degrees: ["I", "I6", "IV", "V",  "I", "V6", "I", "vi",  "ii6", "I64", "V7", "I"]
  },
  {
    id: "cd5_maj_period2", level: 5, tonality: "major", keys: ["C", "F", "G", "D"],
    degrees: ["I", "V65", "I", "IV",  "I6", "ii65", "V", "vi",  "IV", "I64", "V7", "I"]
  },
  {
    id: "cd5_maj_period3", level: 5, tonality: "major", keys: ["C", "F", "G", "Bb"],
    degrees: ["I", "IV", "I6", "V",  "vi", "ii6", "V7", "I",  "I6", "ii65", "V7", "I"]
  },
  {
    id: "cd5_min_period1", level: 5, tonality: "minor", keys: ["A", "D", "E", "G"],
    degrees: ["i", "i6", "iv", "V",  "i", "V6", "i", "VI",  "iio6", "i64", "V7", "i"]
  },
  {
    id: "cd5_min_period2", level: 5, tonality: "minor", keys: ["A", "D", "E", "G"],
    degrees: ["i", "V65", "i", "iv",  "i6", "ii7b5_65", "V", "VI",  "iv", "i64", "V7", "i"]
  },
  {
    id: "cd5_min_period3", level: 5, tonality: "minor", keys: ["A", "D", "E", "G"],
    degrees: ["i", "iv", "i6", "V",  "VI", "iio6", "V7", "i",  "i6", "ii7b5_65", "V7", "i"]
  }
]);

const _cadenceDictLastTemplateByLevel = new Map();

// =====================================================================
// Beschriftungen, Stufen & Symbol-Hilfen
// =====================================================================

function isCadenceDictationMode(mode) {
  return mode === CADENCE_DICT_MODE_ID;
}

function clampCadenceDictationLevel(raw) {
  const n = parseInt(raw, 10);
  return Number.isFinite(n) && n >= 1 && n <= CADENCE_DICT_MAX_LEVEL ? n : 1;
}

function getCadenceDictationLevelSpec(level) {
  return CADENCE_DICT_LEVEL_SPECS[clampCadenceDictationLevel(level)];
}

function cadenceDictationTitle() {
  return tr("Akkordfolgen-Diktat", "Chord Progression Dictation");
}

function cadenceDictationHint() {
  return tr(
    "Höre vierstimmige Akkordfolgen und notiere Symbole, Stellung sowie Bass und Oberstimme.",
    "Listen to four-part chord progressions and notate symbols, inversions, bass and soprano."
  );
}

function cadenceDictationLevelLabel(level) {
  const lvl = clampCadenceDictationLevel(level);
  const labels = {
    1: tr("2 Schlussakkorde (Dur)", "2 Cadence Chords (Major)"),
    2: tr("3 Akkorde · Umkehrungen", "3 Chords · Inversions"),
    3: tr("4 Akkorde · mit Bass", "4 Chords · with Bass"),
    4: tr("4 Akkorde · Außenstimmen", "4 Chords · Outer Voices"),
    5: tr("12 Akkorde · 3 Abschnitte", "12 Chords · 3 Sections")
  };
  return labels[lvl] || labels[1];
}

function cadenceDictationLevelSub(level) {
  const lvl = clampCadenceDictationLevel(level);
  const subs = {
    1: tr("Grundstellung · nur Symbole", "Root position · symbols only"),
    2: tr("Dur · Symbole mit 1. Umkehrung", "Major · symbols with 1st inversion"),
    3: tr("Dur & Moll · Symbole, Stellung & notierter Bass", "Major & minor · symbols, inversion & notated bass"),
    4: tr("Mit V⁷ & Umkehrungen · Symbole, Bass & Oberstimme", "With V⁷ & inversions · symbols, bass & soprano"),
    5: tr("Zusammenhängender Satz (3×4) · Symbole & Außenstimmen", "Continuous 3×4 phrase · symbols & outer voices")
  };
  return subs[lvl] || subs[1];
}

function decomposeCadenceDegree(degKey) {
  const meta = CADENCE_DICT_DEGREE_META[degKey];
  if (!meta) return null;
  return { key: degKey, ...meta };
}

function getCadenceDictationPool(level, tonality = "major") {
  const spec = getCadenceDictationLevelSpec(level);
  const pool = spec.pools[tonality] || spec.pools.major || [];
  return [...pool];
}

function formatCadenceDictationSymbol(degKey) {
  if (!degKey) return "?";
  return typeof formatDegreeDisplaySymbol === "function"
    ? formatDegreeDisplaySymbol(degKey)
    : (HARMONIC_DATA.degrees[degKey]?.roman || String(degKey));
}

function getCadenceDictationInversionShort(inv) {
  if (inv === 1) return tr("1. Umk. (⁶)", "1st inv. (⁶)");
  if (inv === 2) return tr("Quartsext (⁶₄)", "Six-four (⁶₄)");
  return tr("Grundst.", "Root pos.");
}

function getCadenceDictationInversionSpoken(inv) {
  if (inv === 1) return tr("1. Umkehrung (Terz im Bass)", "1st inversion (third in bass)");
  if (inv === 2) return tr("2. Umkehrung (Quinte im Bass)", "2nd inversion (fifth in bass)");
  return tr("Grundstellung (Grundton im Bass)", "Root position (root in bass)");
}

/**
 * Eindeutige Anzeige-Signatur je B6-Schlüssel für den gewählten Anzeigemodus („roman“ | „functions“).
 * Durch die explizite Stellung (inv) bleiben selbst im Funktionsmodus sonst gleich lautende
 * Symbole (z. B. iio vs. iio6 als s⁶) eindeutig unterscheidbar.
 */
function getCadenceDictationOptionSignature(degKey, labelMode = null, { includeInversion = true } = {}) {
  const meta = decomposeCadenceDegree(degKey);
  if (!meta) return "";
  const useFunctions = labelMode
    ? labelMode === "functions"
    : (typeof isHarmonyFunctionLabelsActive === "function" && isHarmonyFunctionLabelsActive());
  const roman = HARMONIC_DATA.degrees[degKey]?.roman || String(degKey);
  const symbol = useFunctions ? (localizeFunctionSymbol(DEGREE_FUNCTION_SYMBOLS[degKey]) || roman) : roman;
  return includeInversion ? `${symbol}|inv${meta.inv}` : symbol;
}

/**
 * Baut die kompakten Akkord-Familien (Knöpfe der ersten Reihe) aus dem aktuellen Stufen-Pool.
 * Jede Familie fasst Grundstellung und Umkehrungen derselben Harmonie zusammen; der Quartsextvorhalt
 * I⁶₄/i⁶₄ ist sowohl über I/i als auch (im Funktions- und Stufenmodus) über V/D per ⁶₄ erreichbar.
 */
function getCadenceDictationChordFamilies(level, tonality = "major") {
  const pool = getCadenceDictationPool(level, tonality);
  const order = tonality === "minor"
    ? ["i", "iio", "ii7b5", "iv", "V", "V7", "VI"]
    : ["I", "ii", "ii7", "IV", "V", "V7", "vi"];
  const families = [];
  for (const familyId of order) {
    const keys = pool.filter(k => CADENCE_DICT_DEGREE_META[k]?.family === familyId);
    if (!keys.length) continue;
    const defaultKey = keys.find(k => CADENCE_DICT_DEGREE_META[k]?.inv === 0) || keys[0];
    families.push({ id: familyId, keys, defaultKey });
  }
  return families;
}

/** Alle im Pool verfügbaren Stellungs-Optionen für eine gewählte Akkord-Familie (inkl. ⁶₄-Brücke bei V/D). */
function getCadenceDictationInversionChoices(level, tonality, currentDegreeKey) {
  const spec = getCadenceDictationLevelSpec(level);
  if (!spec.askInversion) return [];
  const pool = getCadenceDictationPool(level, tonality);
  const meta = decomposeCadenceDegree(currentDegreeKey);
  const cad64Key = tonality === "minor" ? "i64" : "I64";
  const hasCad64 = pool.includes(cad64Key);
  const familyKeys = meta
    ? pool.filter(k => CADENCE_DICT_DEGREE_META[k]?.family === meta.family)
    : [];

  const inv0Key = familyKeys.find(k => CADENCE_DICT_DEGREE_META[k]?.inv === 0) || null;
  const inv1Key = familyKeys.find(k => CADENCE_DICT_DEGREE_META[k]?.inv === 1) || null;
  let inv2Key = familyKeys.find(k => CADENCE_DICT_DEGREE_META[k]?.inv === 2) || null;
  // In der Funktionstheorie heißt I⁶₄/i⁶₄ „D⁶₄“: daher auch direkt aus V/D erreichbar.
  if (!inv2Key && hasCad64 && (!meta || meta.family === "V" || meta.family === "I" || meta.family === "i")) {
    inv2Key = cad64Key;
  }

  const out = [
    { inv: 0, key: inv0Key, short: getCadenceDictationInversionShort(0), spoken: getCadenceDictationInversionSpoken(0) },
    { inv: 1, key: inv1Key, short: getCadenceDictationInversionShort(1), spoken: getCadenceDictationInversionSpoken(1) }
  ];
  if (hasCad64) {
    out.push({ inv: 2, key: inv2Key, short: getCadenceDictationInversionShort(2), spoken: getCadenceDictationInversionSpoken(2) });
  }
  return out;
}

function getCadenceDictationFieldName(field) {
  if (field === "lower") return tr("Bass", "Bass");
  if (field === "upper") return tr("Oberstimme", "Soprano", { hu: "Szoprán" });
  if (field === "inversion") return tr("Stellung", "Inversion");
  return tr("Symbol", "Symbol");
}

// =====================================================================
// Reine Bewertungslogik (Symbol, Stellung, Septime, Bass & Oberstimme)
// =====================================================================

function evaluateCadenceDictationSymbol(expectedKey, actualKey, { askInversion = true } = {}) {
  if (!actualKey) {
    return { ok: false, chordOk: false, inversionOk: false, seventhOk: false, detail: "missing" };
  }
  if (expectedKey === actualKey) {
    return { ok: true, chordOk: true, inversionOk: true, seventhOk: true, detail: "exact" };
  }
  const exp = decomposeCadenceDegree(expectedKey);
  const act = decomposeCadenceDegree(actualKey);
  if (!exp || !act) {
    return { ok: false, chordOk: false, inversionOk: false, seventhOk: false, detail: "wrong-chord" };
  }

  const chordOk = exp.root === act.root;
  const inversionOk = !askInversion || exp.inv === act.inv;
  const seventhOk = exp.seventh === act.seventh;

  if (!askInversion && chordOk && seventhOk) {
    return { ok: true, chordOk: true, inversionOk: true, seventhOk: true, detail: "exact" };
  }
  if (chordOk && seventhOk && !inversionOk) {
    return { ok: false, chordOk: true, inversionOk: false, seventhOk: true, detail: "wrong-inversion" };
  }
  if (chordOk && inversionOk && !seventhOk) {
    return { ok: false, chordOk: true, inversionOk: true, seventhOk: false, detail: exp.seventh ? "missing-seventh" : "extra-seventh" };
  }
  if (chordOk && !inversionOk && !seventhOk) {
    return { ok: false, chordOk: true, inversionOk: false, seventhOk: false, detail: "wrong-inversion-and-seventh" };
  }
  return { ok: false, chordOk: false, inversionOk: false, seventhOk: false, detail: "wrong-chord" };
}

function makeEmptyCadenceVoiceBars(score) {
  return Array.from({ length: score.barCount }, () =>
    Array.from({ length: score.sectionSize }, () => ({
      kind: "empty",
      base: "quarter",
      dotted: false,
      ticks: MELODY_DICT_BASE_TICKS.quarter,
      tiedToNext: false,
      staffStep: null,
      sign: 0,
      accidental: null
    }))
  );
}

/** Bewertet eine einzelne notierte Stimme (Bass oder Oberstimme) positionsgenau gegen den gehörten Satz. */
function evaluateCadenceDictationVoicePositions(score, voiceId, draftBars) {
  const { clefId, bars: targetBars } = score.voices[voiceId];
  const sectionSize = score.sectionSize || 4;
  const perPosition = [];
  for (let b = 0; b < targetBars.length; b++) {
    const targetResolved = resolveMelodyDictationBar(score.keySig, targetBars[b], { clefId, draftMode: false });
    const draftBar = Array.from(draftBars[b] || []);
    const draftResolved = resolveMelodyDictationBar(score.keySig, draftBar, { clefId, draftMode: true });
    for (let s = 0; s < sectionSize; s++) {
      const pos = b * sectionSize + s;
      const targetEv = targetResolved[s];
      const draftEv = draftResolved[s];
      if (!draftEv || draftEv.kind === "empty" || !draftEv.note) {
        perPosition[pos] = { ok: false, status: "missing", detail: "missing", redundant: false };
        continue;
      }
      const targetNote = targetEv.note;
      const draftNote = draftEv.note;
      const sameMidi = draftNote.midi === targetNote.midi;
      const sameSpell = draftEv.staffStep === targetEv.staffStep && draftNote.accidental === targetNote.accidental;
      if (sameMidi && sameSpell) {
        const redundant = Boolean(draftEv.redundantAccidental);
        perPosition[pos] = { ok: true, status: redundant ? "redundant" : "correct", detail: redundant ? "redundant" : "exact", redundant };
      } else if (sameMidi && !sameSpell) {
        perPosition[pos] = { ok: false, status: "wrong", detail: "enharmonic", redundant: false };
      } else if (draftEv.staffStep === targetEv.staffStep) {
        perPosition[pos] = { ok: false, status: "wrong", detail: "accidental", redundant: false };
      } else if (((draftNote.midi - targetNote.midi) % 12 + 12) % 12 === 0) {
        perPosition[pos] = { ok: false, status: "wrong", detail: draftNote.midi > targetNote.midi ? "octave-high" : "octave-low", redundant: false };
      } else {
        perPosition[pos] = { ok: false, status: "wrong", detail: draftNote.midi > targetNote.midi ? "too-high" : "too-low", redundant: false };
      }
    }
  }
  return perPosition;
}

function formatCadencePitchErrorReason(detail) {
  if (detail === "enharmonic") return tr("enharmonische Schreibweise", "enharmonic spelling");
  if (detail === "accidental") return tr("Vorzeichen prüfen", "check accidental");
  if (detail === "octave-high") return tr("eine Oktave zu hoch", "an octave too high");
  if (detail === "octave-low") return tr("eine Oktave zu tief", "an octave too low");
  if (detail === "too-high") return tr("zu hoch", "too high");
  if (detail === "too-low") return tr("zu tief", "too low");
  return tr("Tonhöhe prüfen", "check pitch");
}

function formatCadenceSymbolErrorReason(symRes) {
  if (!symRes) return tr("Symbol prüfen", "check symbol");
  if (symRes.detail === "wrong-inversion") return tr("Akkord stimmt, Stellung prüfen", "chord right, check inversion");
  if (symRes.detail === "missing-seventh") return tr("Akkord stimmt, Septime fehlt", "chord right, missing 7th");
  if (symRes.detail === "extra-seventh") return tr("Akkord stimmt, ohne Septime", "chord right, no 7th");
  if (symRes.detail === "wrong-inversion-and-seventh") return tr("Akkord stimmt, Stellung & Septime prüfen", "chord right, check inversion & 7th");
  return tr("Akkord prüfen", "check chord");
}

/**
 * Vollständige reine Bewertung einer Akkordfolgen-Aufgabe.
 * Unvollständige Eingaben liefern status: "incomplete" (ohne Fehlversuch).
 * Bei vollständiger Abgabe werden Symbol/Stellung, Bass und Oberstimme je Position
 * unabhängig voneinander geprüft.
 */
function evaluateCadenceDictation(ex) {
  const total = ex.degrees.length;
  const sectionSize = ex.sectionSize || 4;
  const requiredVoices = ex.requiredVoices || [];
  const missing = [];

  for (let i = 0; i < total; i++) {
    const section = Math.floor(i / sectionSize);
    const slot = i % sectionSize;
    if (!ex.draftSymbols[i]) {
      missing.push({ section, pos: i, field: "symbol" });
    }
    for (const vid of requiredVoices) {
      const ev = ex.editor.drafts[vid]?.[section]?.[slot];
      if (!ev || ev.kind === "empty" || ev.staffStep == null) {
        missing.push({ section, pos: i, field: vid });
      }
    }
  }

  if (missing.length > 0) {
    const first = missing[0];
    const secPrefix = ex.sectionCount > 1
      ? `${tf("Abschnitt {s}", "Section {s}", { s: first.section + 1 })}, `
      : "";
    const notice = tf(
      "Noch offen: {sec}Position {p} ({field})",
      "Still open: {sec}Position {p} ({field})",
      { sec: secPrefix, p: first.pos + 1, field: getCadenceDictationFieldName(first.field) }
    );
    return {
      status: "incomplete",
      missing,
      firstMissing: first,
      notice,
      positions: [],
      wrongSections: [],
      errors: []
    };
  }

  const lowerPos = requiredVoices.includes("lower")
    ? evaluateCadenceDictationVoicePositions(ex.score, "lower", ex.editor.drafts.lower)
    : null;
  const upperPos = requiredVoices.includes("upper")
    ? evaluateCadenceDictationVoicePositions(ex.score, "upper", ex.editor.drafts.upper)
    : null;

  const positions = [];
  const errors = [];
  const wrongSectionSet = new Set();
  let hasRedundant = false;

  for (let i = 0; i < total; i++) {
    const section = Math.floor(i / sectionSize);
    const symbolRes = evaluateCadenceDictationSymbol(ex.degrees[i], ex.draftSymbols[i], {
      askInversion: ex.askInversion
    });
    const lowerRes = lowerPos ? lowerPos[i] : { ok: true, status: "skipped", detail: "skipped", redundant: false };
    const upperRes = upperPos ? upperPos[i] : { ok: true, status: "skipped", detail: "skipped", redundant: false };
    if (lowerRes.redundant || upperRes.redundant) hasRedundant = true;

    const posErrors = [];
    if (!symbolRes.ok) {
      const errField = symbolRes.chordOk && !symbolRes.inversionOk && symbolRes.seventhOk ? "inversion" : "symbol";
      const reason = formatCadenceSymbolErrorReason(symbolRes);
      posErrors.push({
        section,
        pos: i,
        field: "symbol",
        subField: errField,
        detail: symbolRes.detail,
        reason,
        label: tf("Position {p}: {reason}", "Position {p}: {reason}", { p: i + 1, reason })
      });
    }
    if (requiredVoices.includes("lower") && !lowerRes.ok) {
      const reason = formatCadencePitchErrorReason(lowerRes.detail);
      posErrors.push({
        section,
        pos: i,
        field: "lower",
        subField: "lower",
        detail: lowerRes.detail,
        reason,
        label: tf("Position {p}, Bass: {reason}", "Position {p}, Bass: {reason}", { p: i + 1, reason })
      });
    }
    if (requiredVoices.includes("upper") && !upperRes.ok) {
      const reason = formatCadencePitchErrorReason(upperRes.detail);
      posErrors.push({
        section,
        pos: i,
        field: "upper",
        subField: "upper",
        detail: upperRes.detail,
        reason,
        label: tf("Position {p}, Oberstimme: {reason}", "Position {p}, Soprano: {reason}", { p: i + 1, reason })
      });
    }

    const ok = posErrors.length === 0;
    if (!ok) {
      wrongSectionSet.add(section);
      errors.push(...posErrors);
    }

    positions.push({
      pos: i,
      section,
      expectedDegree: ex.degrees[i],
      actualDegree: ex.draftSymbols[i],
      symbolRes,
      lowerRes,
      upperRes,
      ok
    });
  }

  const wrongSections = Array.from(wrongSectionSet).sort((a, b) => a - b);
  const status = errors.length > 0 ? "wrong" : (hasRedundant ? "redundant" : "correct");
  return {
    status,
    missing: [],
    firstMissing: null,
    notice: "",
    positions,
    wrongSections,
    errors
  };
}

// =====================================================================
// Aufgabenerzeugung
// =====================================================================

function pickCadenceDictationTemplate(level) {
  const lvl = clampCadenceDictationLevel(level);
  const pool = CADENCE_DICT_TEMPLATES.filter(t => t.level === lvl);
  const lastId = _cadenceDictLastTemplateByLevel.get(lvl);
  const candidates = pool.length > 1 ? pool.filter(t => t.id !== lastId) : pool;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
  _cadenceDictLastTemplateByLevel.set(lvl, chosen.id);
  return chosen;
}

function createCadenceDictationExercise({ level = 1, template = null, keyCode = null, isTutorialDemo = false } = {}) {
  const lvl = clampCadenceDictationLevel(level);
  const spec = getCadenceDictationLevelSpec(lvl);
  const tpl = template || pickCadenceDictationTemplate(lvl);
  const chosenKey = keyCode && HARMONIC_DATA.roots[keyCode]
    ? keyCode
    : tpl.keys[Math.floor(Math.random() * tpl.keys.length)];
  const score = createVoiceCadenceScore(tpl.degrees, chosenKey, tpl.tonality, { resolveDominant: true });
  const editor = createVoiceDictationEditor(score);
  editor.drafts.lower = makeEmptyCadenceVoiceBars(score);
  editor.drafts.upper = makeEmptyCadenceVoiceBars(score);
  editor.activeId = spec.requiredVoices[0] || "lower";
  selectVoiceDictationPosition(editor, editor.activeId, 0, 0);

  const keyDisplayName = typeof getKeyDisplayName === "function"
    ? getKeyDisplayName(chosenKey, tpl.tonality)
    : notationKeyLabel(score.keySig, tpl.tonality === "minor");

  return {
    type: CADENCE_DICT_MODE_ID,
    isCadenceDictation: true,
    bars: [],
    level: lvl,
    templateId: tpl.id,
    tonality: tpl.tonality,
    keyCode: chosenKey,
    keySignatureId: score.keySig,
    keyName: keyDisplayName,
    degrees: [...tpl.degrees],
    length: tpl.degrees.length,
    sectionSize: score.sectionSize,
    sectionCount: score.barCount,
    askInversion: spec.askInversion,
    requiredVoices: [...spec.requiredVoices],
    score,
    editor,
    draftSymbols: Array.from({ length: tpl.degrees.length }, () => null),
    symbolHistory: [],
    activeSection: 0,
    activePos: 0,
    activeField: "symbol", // "symbol" | "lower" | "upper"
    entryResult: null,     // null | "correct" | "redundant" | "skip"
    lastEval: null,
    editedSinceEval: new Set(), // "Position:Feld" – dort gilt das Urteil aus lastEval nicht mehr
    inputNotice: "",
    errorItems: [],
    wrongSections: [],
    mixWarning: null,
    usedHelp: false,
    hadWrongAttempt: false,
    hasPlayedFull: false,
    playingStep: null,
    playingSection: null,
    playingTonic: false,
    activePlaybackView: "full",
    isSolved: false,
    isTutorialDemo: Boolean(isTutorialDemo),
    targetItem: { key: `${tpl.id}:${chosenKey}`, label: cadenceDictationTitle() }
  };
}

function generateCadenceDictationExercise() {
  const level = clampCadenceDictationLevel(state.settings?.cadenceDictationLevel || 1);
  state.currentExercise = createCadenceDictationExercise({ level });
  state.exerciseSolved = false;
  state.currentKey = state.currentExercise.keyCode;
}

// =====================================================================
// Zustands-Operationen (Positions-, Abschnitts-, Feldwahl & Undo)
// =====================================================================

function syncCadenceDictationEditorCursor(ex) {
  const section = Math.floor(ex.activePos / ex.sectionSize);
  const slot = ex.activePos % ex.sectionSize;
  ex.activeSection = section;
  const voiceId = ex.activeField === "upper" || ex.activeField === "lower"
    ? ex.activeField
    : (ex.requiredVoices[0] || "lower");
  selectVoiceDictationPosition(ex.editor, voiceId, section, slot * ex.score.ticksPerBeat);
}

function selectCadenceDictationPosition(ex, posIdx, { field = null } = {}) {
  if (!ex || !ex.isCadenceDictation) return;
  const clamped = Math.max(0, Math.min(ex.length - 1, Number(posIdx) || 0));
  ex.activePos = clamped;
  if (field === "symbol" || (field && ex.requiredVoices.includes(field))) {
    ex.activeField = field;
  }
  syncCadenceDictationEditorCursor(ex);
  syncCadenceDictationUI(ex);
}

function selectCadenceDictationSection(ex, sectionIdx) {
  if (!ex || !ex.isCadenceDictation) return;
  const sec = Math.max(0, Math.min(ex.sectionCount - 1, Number(sectionIdx) || 0));
  if (sec === ex.activeSection) return;
  const slotInSec = ex.activePos % ex.sectionSize;
  const nextPos = Math.min(ex.length - 1, sec * ex.sectionSize + slotInSec);
  ex.activeSection = sec;
  ex.activePos = nextPos;
  syncCadenceDictationEditorCursor(ex);
  syncCadenceDictationUI(ex);
}

function selectCadenceDictationField(ex, field) {
  if (!ex || !ex.isCadenceDictation) return;
  if (field !== "symbol" && !ex.requiredVoices.includes(field)) return;
  if (ex.activeField === field) return;
  ex.activeField = field;
  syncCadenceDictationEditorCursor(ex);
  syncCadenceDictationUI(ex);
}

// Eine Eingabe entwertet das Urteil der letzten Prüfung nur für ihr eigenes Feld, alle anderen Marken bleiben stehen
function forgetCadenceDictationResult(ex, pos, field) {
  ex.editedSinceEval.add(`${pos}:${field}`);
  ex.errorItems = ex.errorItems.filter(e => e.pos !== pos || e.field !== field);
  ex.wrongSections = ex.wrongSections.filter(section => ex.errorItems.some(e => e.section === section));
}

function getCadenceDictationFieldStatus(ex, pos, field) {
  const posEval = ex.lastEval?.positions?.[pos];
  if (ex.entryResult || !posEval || ex.editedSinceEval.has(`${pos}:${field}`)) return "";
  return posEval[`${field}Res`].ok ? "correct" : "wrong";
}

function getCadenceDictationPosStatus(ex, pos) {
  const fields = ["symbol", ...ex.requiredVoices].map(field => getCadenceDictationFieldStatus(ex, pos, field));
  if (fields.includes("wrong")) return "wrong";
  return fields.every(status => status === "correct") ? "correct" : "";
}

function getCadenceDictationSectionStatus(ex, secIdx) {
  const from = secIdx * ex.sectionSize;
  const count = Math.min(ex.length, from + ex.sectionSize) - from;
  const statuses = Array.from({ length: count }, (_, i) => getCadenceDictationPosStatus(ex, from + i));
  if (statuses.includes("wrong")) return "wrong";
  return statuses.every(status => status === "correct") ? "correct" : "";
}

function getCadenceDictationPosLabel(ex, pos, degreeKey = ex.draftSymbols[pos]) {
  const sym = degreeKey ? formatCadenceDictationSymbol(degreeKey) : tr("offen", "empty");
  return formatEntryStatusLabel(tf("Akkord {p}: {sym}", "Chord {p}: {sym}", { p: pos + 1, sym }), getCadenceDictationPosStatus(ex, pos));
}

function setCadenceDictationSymbol(ex, posIdx, degreeKey) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return false;
  const idx = Math.max(0, Math.min(ex.length - 1, Number(posIdx)));
  if (!degreeKey || !HARMONIC_DATA.degrees[degreeKey]) return false;
  if (ex.draftSymbols[idx] === degreeKey) {
    ex.activePos = idx;
    syncCadenceDictationEditorCursor(ex);
    syncCadenceDictationUI(ex);
    return false;
  }
  ex.symbolHistory.push({ pos: idx, prev: ex.draftSymbols[idx] });
  if (ex.symbolHistory.length > 80) ex.symbolHistory.shift();
  ex.draftSymbols[idx] = degreeKey;
  forgetCadenceDictationResult(ex, idx, "symbol");
  ex.activePos = idx;
  ex.activeField = "symbol";
  ex.inputNotice = "";
  syncCadenceDictationEditorCursor(ex);
  syncCadenceDictationUI(ex);
  return true;
}

function clearCadenceDictationSymbol(ex, posIdx = ex.activePos) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return false;
  const idx = Math.max(0, Math.min(ex.length - 1, Number(posIdx)));
  if (ex.draftSymbols[idx] == null) return false;
  ex.symbolHistory.push({ pos: idx, prev: ex.draftSymbols[idx] });
  if (ex.symbolHistory.length > 80) ex.symbolHistory.shift();
  ex.draftSymbols[idx] = null;
  forgetCadenceDictationResult(ex, idx, "symbol");
  ex.inputNotice = "";
  syncCadenceDictationUI(ex);
  return true;
}

function getCadenceDictationDraftEvent(ex, voiceId, posIdx) {
  const sec = Math.floor(posIdx / ex.sectionSize);
  const slot = posIdx % ex.sectionSize;
  return ex.editor.drafts[voiceId]?.[sec]?.[slot] || null;
}

function setCadenceDictationPitch(ex, voiceId, posIdx, staffStep, sign = null) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return false;
  if (!ex.requiredVoices.includes(voiceId)) return false;
  const idx = Math.max(0, Math.min(ex.length - 1, Number(posIdx)));
  const clampedStep = Math.max(-4, Math.min(12, Math.round(Number(staffStep))));
  const sec = Math.floor(idx / ex.sectionSize);
  const slot = idx % ex.sectionSize;
  ex.activePos = idx;
  ex.activeField = voiceId;
  syncCadenceDictationEditorCursor(ex);
  const bar = cloneVoiceDictationBar(ex.editor.drafts[voiceId][sec]);
  const cur = bar[slot];
  const nextSign = sign != null ? sign : (cur?.kind === "note" ? (cur.sign || 0) : 0);
  bar[slot] = {
    kind: "note",
    base: "quarter",
    dotted: false,
    ticks: MELODY_DICT_BASE_TICKS.quarter,
    tiedToNext: false,
    staffStep: clampedStep,
    sign: nextSign,
    accidental: null
  };
  replaceVoiceDictationBar(ex.editor, bar);
  forgetCadenceDictationResult(ex, idx, voiceId);
  ex.editor.views[voiceId].cursorStep = clampedStep;
  ex.inputNotice = "";
  syncCadenceDictationUI(ex);
  return true;
}

function nudgeCadenceDictationPitch(ex, delta) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return false;
  if (!ex.requiredVoices.includes(ex.activeField)) return false;
  const voiceId = ex.activeField;
  const cur = getCadenceDictationDraftEvent(ex, voiceId, ex.activePos);
  const baseStep = cur?.kind === "note" && cur.staffStep != null
    ? cur.staffStep
    : (ex.editor.views[voiceId]?.cursorStep ?? 4);
  const nextStep = cur?.kind === "note" && cur.staffStep != null ? baseStep + delta : baseStep;
  return setCadenceDictationPitch(ex, voiceId, ex.activePos, nextStep);
}

function setCadenceDictationAccidental(ex, sign) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return false;
  if (!ex.requiredVoices.includes(ex.activeField)) return false;
  const voiceId = ex.activeField;
  const cur = getCadenceDictationDraftEvent(ex, voiceId, ex.activePos);
  const step = cur?.kind === "note" && cur.staffStep != null
    ? cur.staffStep
    : (ex.editor.views[voiceId]?.cursorStep ?? 4);
  const nextSign = cur?.kind === "note" && cur.sign === sign ? 0 : sign;
  return setCadenceDictationPitch(ex, voiceId, ex.activePos, step, nextSign);
}

function clearCadenceDictationPitch(ex) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return false;
  if (!ex.requiredVoices.includes(ex.activeField)) return false;
  const voiceId = ex.activeField;
  const sec = Math.floor(ex.activePos / ex.sectionSize);
  const slot = ex.activePos % ex.sectionSize;
  const cur = ex.editor.drafts[voiceId]?.[sec]?.[slot];
  if (!cur || cur.kind === "empty") return false;
  syncCadenceDictationEditorCursor(ex);
  const bar = cloneVoiceDictationBar(ex.editor.drafts[voiceId][sec]);
  bar[slot] = {
    kind: "empty",
    base: "quarter",
    dotted: false,
    ticks: MELODY_DICT_BASE_TICKS.quarter,
    tiedToNext: false,
    staffStep: null,
    sign: 0,
    accidental: null
  };
  replaceVoiceDictationBar(ex.editor, bar);
  forgetCadenceDictationResult(ex, ex.activePos, voiceId);
  ex.inputNotice = "";
  syncCadenceDictationUI(ex);
  return true;
}

function undoCadenceDictationEdit(ex) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return false;
  if (ex.activeField === "symbol") {
    const prev = ex.symbolHistory.pop();
    if (!prev) return false;
    ex.draftSymbols[prev.pos] = prev.prev;
    forgetCadenceDictationResult(ex, prev.pos, "symbol");
    ex.activePos = prev.pos;
    ex.inputNotice = "";
    syncCadenceDictationEditorCursor(ex);
    syncCadenceDictationUI(ex);
    return true;
  }
  if (!ex.requiredVoices.includes(ex.activeField)) return false;
  syncCadenceDictationEditorCursor(ex);
  const ok = undoVoiceDictationEdit(ex.editor);
  if (!ok) return false;
  const slot = Math.floor(ex.editor.tick / ex.score.ticksPerBeat);
  ex.activeSection = ex.editor.bar;
  ex.activePos = Math.min(ex.length - 1, ex.editor.bar * ex.sectionSize + slot);
  forgetCadenceDictationResult(ex, ex.activePos, ex.activeField);
  ex.inputNotice = "";
  syncCadenceDictationUI(ex);
  return true;
}

function canUndoCadenceDictation(ex) {
  if (!ex || ex.entryResult) return false;
  if (ex.activeField === "symbol") return ex.symbolHistory.length > 0;
  return Boolean(ex.editor.history[ex.activeField]?.length);
}

// =====================================================================
// Prüfen, Abschluss, Weiter & Überspringen
// =====================================================================

function getCadenceDictationErrorCountText(ex) {
  return tf("Noch {n} Felder prüfen – richtige Positionen bleiben erhalten.", "Check {n} fields — correct positions stay intact.", { n: ex.errorItems.length });
}

function finishCadenceDictation(ex = state.currentExercise, skip = false) {
  if (!ex || !ex.isCadenceDictation || ex.entryResult) return null;

  if (!skip) {
    const evalRes = evaluateCadenceDictation(ex);
    if (evalRes.status === "incomplete") {
      ex.inputNotice = evalRes.notice;
      if (evalRes.firstMissing) {
        ex.activePos = evalRes.firstMissing.pos;
        ex.activeField = evalRes.firstMissing.field;
        syncCadenceDictationEditorCursor(ex);
      }
      syncCadenceDictationUI(ex);
      announceForScreenReader(evalRes.notice);
      return evalRes;
    }

    ex.lastEval = evalRes;
    ex.editedSinceEval.clear();
    if (evalRes.status === "wrong") {
      ex.hadWrongAttempt = true;
      if (!ex.isTutorialDemo) resetExerciseStreakOnAttempt(ex);
      ex.inputNotice = "";
      ex.errorItems = evalRes.errors;
      ex.wrongSections = evalRes.wrongSections;
      const firstErr = evalRes.errors[0];
      if (firstErr) {
        ex.activePos = firstErr.pos;
        ex.activeField = firstErr.field;
        syncCadenceDictationEditorCursor(ex);
      }
      syncCadenceDictationUI(ex);
      const secSummary = ex.sectionCount > 1 && evalRes.wrongSections.length
        ? `${tf("Betroffene Abschnitte: {list}", "Affected sections: {list}", {
            list: evalRes.wrongSections.map(s => s + 1).join(", ")
          })} · `
        : "";
      announceForScreenReader(secSummary + (firstErr
        ? [firstErr.label, ex.errorItems.length > 1 ? getCadenceDictationErrorCountText(ex) : ""].filter(Boolean).join(". ")
        : tr("Bitte Eingaben prüfen.", "Please check your entries.")));
      return evalRes;
    }

    ex.entryResult = evalRes.status; // "correct" oder "redundant"
  } else {
    ex.entryResult = "skip";
  }

  stopPlayback({ preserveStage: true });
  ex.inputNotice = "";
  ex.errorItems = [];
  ex.wrongSections = [];
  ex.mixWarning = null;
  ex.isSolved = !skip;
  state.exerciseSolved = !skip;

  if (ex.isTutorialDemo) {
    prepareAudioNonBlocking();
    renderCadenceDictationView({ ex });
    completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
    return { status: ex.entryResult };
  }

  if (skip) {
    resetExerciseStreakOnAttempt(ex);
  } else {
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
  }

  syncCadenceDictationUI(ex);
  const withAudio = !skip && shouldPlayCorrectAnswerAudio()
    && playCadenceDictationPassage(ex, { mode: "full", asSolution: true }) === "playing";
  document.querySelector("[data-entry-check]")?.focus({ preventScroll: true });
  announceForScreenReader(
    skip
      ? tr("Übersprungen – Musterlösung angezeigt.", "Skipped — solution shown.")
      : ex.entryResult === "redundant"
        ? tr("Richtig! Hinweis: Mindestens ein Vorzeichen war überflüssig.", "Correct! Note: at least one accidental was redundant.")
        : tr("Akkordfolge richtig gelöst!", "Chord progression solved!")
  );
  if (!skip && !withAudio) scheduleCadenceDictationAdvance(ex, false);
  return { status: ex.entryResult };
}

function scheduleCadenceDictationAdvance(ex, withAudio) {
  if (!state.settings.autoNextAfterCorrect || ex.isTutorialDemo || !["correct", "redundant"].includes(ex.entryResult)) return;
  const target = ex.targetItem;
  const delay = (withAudio ? 550 : 1200) + (ex.entryResult === "redundant" ? 500 : 0);
  audioEngine.registerTimer(() => {
    if (state.currentView !== "exercise" || state.exam?.active || !state.settings.autoNextAfterCorrect) return;
    if (state.currentExercise === ex && ex.targetItem === target) advanceCadenceDictation(ex);
  }, holdForStageMoment(delay));
}

function advanceCadenceDictation(ex = state.currentExercise) {
  if (!ex || !ex.isCadenceDictation || ex !== state.currentExercise || !ex.entryResult) return;
  stopPlayback({ preserveStage: true });
  if (typeof handlePracticeMixNotationAdvance === "function"
      && handlePracticeMixNotationAdvance(ex, ex.entryResult === "skip" ? "skip" : "correct")) {
    return;
  }
  generateExercise();
  document.querySelector("#degreeButtonsGrid button")?.focus({ preventScroll: true });
}

function skipCadenceDictation() {
  const ex = state.currentExercise;
  if (!ex || !ex.isCadenceDictation) return;
  if (ex.entryResult) advanceCadenceDictation(ex);
  else finishCadenceDictation(ex, true);
}

// =====================================================================
// Wiedergabe (Gesamtfolge, Abschnitt, Tonika, Hilfe & Vergleich)
// =====================================================================

function getCadenceDictationBpm() {
  const raw = Number(state.activeBpm || state.settings?.bpm || CADENCE_DICT_DEFAULT_BPM);
  return Number.isFinite(raw) && raw >= 40 && raw <= 180 ? raw : CADENCE_DICT_DEFAULT_BPM;
}

function handleCadenceDictationPlaybackStatus(ex, status, modeLabel) {
  if (!ex) return;
  if (status === "needs-chord-stem" || status === "muted") {
    ex.mixWarning = status;
    syncCadenceDictationUI(ex);
    if (status === "needs-chord-stem") {
      announceForScreenReader(tr(
        "Im Mixer ist nur der Bass aktiv. Bitte ein Akkordinstrument dazuschalten.",
        "Only bass is active in the mixer. Please enable a chord instrument."
      ));
    } else {
      announceForScreenReader(tr("Der Ton ist stummgeschaltet.", "Audio is muted."));
    }
    return;
  }
  ex.mixWarning = null;
  ex.activePlaybackView = modeLabel;
  if (state.currentExercise === ex) {
    renderCadenceDictationStage(ex);
    renderCadenceDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  }
}

function playCadenceDictationPassage(ex = state.currentExercise, { mode = "full", sectionIndex = null, asHelp = false, asSolution = false } = {}) {
  if (!ex || !ex.isCadenceDictation) return "invalid";
  // Der erste Durchlauf spielt immer die vollständige Folge.
  const effectiveSection = mode === "section"
    ? (ex.hasPlayedFull || ex.entryResult ? (sectionIndex != null ? sectionIndex : ex.activeSection) : null)
    : (sectionIndex != null ? sectionIndex : null);
  const voiceIds = mode === "outer" ? ["upper", "lower"]
    : mode === "upper" ? ["upper"]
    : mode === "lower" ? ["lower"]
    : null;

  if (asHelp && !ex.entryResult) {
    ex.usedHelp = true;
    ex.hadWrongAttempt = true;
  }

  const isFull = effectiveSection == null && !voiceIds;
  const withTonic = isFull && !ex.hasPlayedFull && !ex.entryResult;
  const status = playVoiceDictation(ex.score, getCadenceDictationBpm(), {
    voiceIds,
    barIndex: effectiveSection,
    tonic: withTonic ? getCadenceDictationTonic(ex) : null,
    onBarChange: activeBar => {
      if (state.currentExercise !== ex) return;
      // Gehört ist die Aufgabe erst ab hier: Wer schon während der Tonika stoppt, bekommt sie noch einmal
      if (ex.playingTonic) setDictationTonicPlaying(ex, false);
      if (isFull) ex.hasPlayedFull = true;
      ex.playingSection = activeBar;
      renderCadenceDictationView({ ex });
    },
    onStepChange: stepIdx => {
      if (state.currentExercise !== ex) return;
      ex.playingStep = stepIdx;
      renderCadenceDictationView({ ex });
    },
    onEnded: () => {
      if (state.currentExercise !== ex) return;
      ex.playingStep = null;
      ex.playingSection = null;
      renderCadenceDictationView({ ex });
      if (ex.isTutorialDemo) {
        onExerciseTutorialPlaybackEnded(ex);
      } else if (["correct", "redundant"].includes(ex.entryResult)) {
        scheduleCadenceDictationAdvance(ex, true);
      }
    }
  });
  if (withTonic && status === "playing") setDictationTonicPlaying(ex, true);
  // Kann die Lösung nicht klingen (stumm, nur Bass), bleibt der Erfolg auf der Bühne statt eines Mixer-Hinweises
  if (asSolution && status !== "playing") return status;
  handleCadenceDictationPlaybackStatus(ex, status, mode);
  return status;
}

function playCadenceDictationSection(ex = state.currentExercise) {
  if (!ex || !ex.isCadenceDictation) return "invalid";
  if (ex.sectionCount <= 1 || (!ex.hasPlayedFull && !ex.entryResult)) {
    return playCadenceDictationPassage(ex, { mode: "full" });
  }
  return playCadenceDictationPassage(ex, { mode: "section", sectionIndex: ex.activeSection });
}

function playCadenceDictationHelp(ex = state.currentExercise) {
  if (!ex || !ex.isCadenceDictation) return "invalid";
  const helpMode = ex.requiredVoices.includes("upper") ? "outer" : "lower";
  const sec = ex.sectionCount > 1 && ex.hasPlayedFull ? ex.activeSection : null;
  return playCadenceDictationPassage(ex, { mode: helpMode, sectionIndex: sec, asHelp: !ex.entryResult });
}

/** Grundakkord im Satz der Aufgabe, für den Knopf und vor dem ersten Abspielen */
function getCadenceDictationTonic(ex) {
  const rootMidi = HARMONIC_DATA.roots[ex.keyCode]?.midi || 60;
  const voiced = voiceCadenceProgression([ex.tonality === "minor" ? "i" : "I"], rootMidi)[0];
  return voiced
    ? { notes: voiced.midis.map(midiToNote), bass: midiToNote(voiced.bassMidi) }
    : { notes: [midiToNote(rootMidi)], bass: midiToNote(rootMidi - 12) };
}

/** Wiedergabe beendet oder gestoppt: Markierung und Tonika-Anzeige löschen (aus updatePlayButtonUI) */
function clearCadenceDictationMarks(ex) {
  if (ex.playingStep == null && ex.playingSection == null && !ex.playingTonic) return;
  ex.playingStep = null;
  ex.playingSection = null;
  setDictationTonicPlaying(ex, false);
  renderCadenceDictationView({ ex });
}

function playCadenceDictationTonic(ex = state.currentExercise) {
  if (!ex || !ex.isCadenceDictation) return "invalid";
  stopPlayback({ preserveStage: true });
  prepareAudioNonBlocking();
  const mix = audioEngine.getVoiceDictationMixStatus();
  if (state.master.muted || !state.master.volume) {
    handleCadenceDictationPlaybackStatus(ex, "muted", "full");
    return "muted";
  }
  if (mix !== "ready") {
    handleCadenceDictationPlaybackStatus(ex, mix, "full");
    return mix;
  }
  ex.mixWarning = null;
  const { notes, bass } = getCadenceDictationTonic(ex);
  const id = audioEngine.playbackId;
  state.isPlaying = true;
  updatePlayButtonUI(true);
  audioEngine.playStep(notes, DICTATION_TONIC_SEC, bass, "cadence", { exactVoices: true, guitarVoicing: false, legato: false });
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== id) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
  }, DICTATION_TONIC_SEC * 1000);
  setDictationTonicPlaying(ex, true);
  renderCadenceDictationStage(ex);
  return "playing";
}

// =====================================================================
// Notensystem-SVG (Stufe 3–5: großes Einzel-System je Stimme, Lösung: gesamt)
// =====================================================================

function resolveCadenceVoiceBar(ex, voiceId, sectionIdx, { showSolution = false } = {}) {
  const { clefId, bars } = ex.score.voices[voiceId];
  const raw = showSolution ? bars[sectionIdx] : ex.editor.drafts[voiceId][sectionIdx];
  return resolveMelodyDictationBar(ex.keySignatureId, raw, { clefId, draftMode: !showSolution });
}

function buildCadenceEmptySlotSvg(slotIdx, { xStart, xEnd, sectionSize, selected }) {
  const span = (xEnd - xStart) / Math.max(1, sectionSize);
  const cx = xStart + (slotIdx + 0.5) * span;
  return `<g class="cd-empty-slot${selected ? " is-selected" : ""}" data-cd-slot="${slotIdx}">
    <ellipse class="cd-ghost-note${selected ? " is-selected" : ""}" cx="${cx.toFixed(1)}" cy="88" rx="6.2" ry="4.5" transform="rotate(-16 ${cx.toFixed(1)} 88)"/>
  </g>`;
}

function buildCadenceStaffBand(ex, voiceId, { sectionIdx, yShift, bandTop, bandHeight, startX, headerW, barW, endX, showSolution, showBeatLabels = false }) {
  const { clefId } = ex.score.voices[voiceId];
  const isActive = !showSolution && ex.activeField === voiceId;
  const sectionSize = ex.sectionSize || 4;
  const resolved = resolveCadenceVoiceBar(ex, voiceId, sectionIdx, { showSolution });

  const hasErr = !showSolution && ex.errorItems.some(e => e.section === sectionIdx && e.field === voiceId);
  const isCorrect = ["correct", "redundant"].includes(ex.entryResult);

  let staffLines = "";
  for (let s = 0; s <= 8; s += 2) {
    const y = notationStepToY(s);
    staffLines += `<line class="notation-staff-line" x1="${startX}" y1="${y}" x2="${endX}" y2="${y}"/>`;
  }
  const sigItems = getNotationKeySignatureSteps(clefId, ex.keySignatureId);
  const sigStartX = startX + 38;
  const sigPitch = sigItems.length > 3 ? 9.2 : 10.0;
  const sigHtml = sigItems.map((ks, i) =>
    getNotationAccidentalGlyphSVG(ks.accidental, sigStartX + i * sigPitch, notationStepToY(ks.staffStep), 0.85)
  ).join("");
  const xStart = headerW + 10;
  const xEnd = headerW + barW - 10;
  const selectedSlot = (!showSolution && ex.activeSection === sectionIdx) ? (ex.activePos % sectionSize) : -1;

  let eventsSvg = "";
  const slotWidth = (xEnd - xStart) / Math.max(1, sectionSize);
  resolved.forEach((ev, slotIdx) => {
    const globalPos = sectionIdx * sectionSize + slotIdx;
    const isSel = !showSolution && slotIdx === selectedSlot;
    const isPlayingSlot = ex.playingStep === globalPos;
    const slotXStart = xStart + slotIdx * slotWidth;
    const slotXEnd = slotXStart + slotWidth;
    const cx = slotXStart + slotWidth / 2;
    const slotStatus = getCadenceDictationFieldStatus(ex, globalPos, voiceId);
    const slotErr = slotStatus === "wrong";

    if (isPlayingSlot || isSel || slotErr) {
      const colCls = isPlayingSlot
        ? "cd-col-highlight is-playing"
        : slotErr
          ? "cd-col-highlight is-wrong"
          : "cd-col-highlight is-selected";
      eventsSvg += `<rect class="${colCls}" x="${(slotXStart + 3).toFixed(1)}" y="46" width="${Math.max(22, slotWidth - 6).toFixed(1)}" height="${showBeatLabels ? 96 : 76}" rx="8" data-cd-slot="${slotIdx}"/>`;
    }

    if (ev.kind === "empty") {
      eventsSvg += buildCadenceEmptySlotSvg(slotIdx, { xStart, xEnd, sectionSize, selected: isSel });
    } else {
      eventsSvg += buildMelodyDictationBarSvg([ev], {
        ticksPerBeat: ex.score.ticksPerBeat,
        barTicks: ex.score.ticksPerBeat,
        xStart: cx,
        xEnd: cx + slotWidth,
        clefId,
        barIdx: sectionIdx,
        selectedIndex: null,
        interactive: true
      }).replace(/data-melody-event="0"/g, `data-cd-slot="${slotIdx}"`);
    }

    eventsSvg += buildEntryStatusMarkSVG(slotStatus, slotXEnd - 14, 57, 9);

    if (showBeatLabels) {
      const symKey = showSolution ? ex.degrees[globalPos] : ex.draftSymbols[globalPos];
      const symText = symKey ? formatCadenceDictationSymbol(symKey) : "?";
      const lblCls = `cd-beat-label${isSel ? " is-selected" : ""}${slotErr ? " is-wrong" : ""}`;
      eventsSvg += `<text class="${lblCls}" x="${cx.toFixed(1)}" y="137" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700" data-cd-slot="${slotIdx}">${escapeHtml(`${globalPos + 1} · ${symText}`)}</text>`;
    }
  });

  const barEndX = headerW + barW;
  const barlineSvg = sectionIdx === ex.sectionCount - 1
    ? `<line x1="${(barEndX - 5).toFixed(1)}" y1="64" x2="${(barEndX - 5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.3"/>
       <line x1="${(barEndX - 1.5).toFixed(1)}" y1="64" x2="${(barEndX - 1.5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="3.2"/>`
    : `<line class="melody-barline" x1="${barEndX.toFixed(1)}" y1="64" x2="${barEndX.toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.4"/>`;

  const voiceLabel = voiceId === "upper" ? tr("Oberstimme", "Soprano", { hu: "Szoprán" }) : tr("Bass", "Bass");

  const cls = [
    "cd-staff-band",
    isActive ? "is-active" : "",
    hasErr ? "is-wrong" : "",
    isCorrect ? "is-correct" : ""
  ].filter(Boolean).join(" ");

  return `<g class="${cls}" data-cd-band="${voiceId}" data-cd-yshift="${yShift}" transform="translate(0 ${yShift})">
    <text class="cd-band-tag" x="${startX + 2}" y="${bandTop + 12}" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700">${escapeHtml(voiceLabel)}</text>
    ${staffLines}
    ${getNotationClefGlyphSVG(clefId, startX + 7, 1, 1)}
    ${sigHtml ? `<g class="notation-keysig-layer">${sigHtml}</g>` : ""}
    ${barlineSvg}
    ${eventsSvg}
  </g>`;
}

function buildCadenceDictationStaffSVG(ex, { voiceMode = null } = {}) {
  if (!ex || !ex.requiredVoices.length) return "";
  const showSolution = Boolean(ex.entryResult);
  const sectionIdx = ex.activeSection;
  const startX = 12;

  // Während der Eingabe von Bass oder Oberstimme zeigen wir nur das eine aktive System
  // groß und gut lesbar inkl. ausgerichteter Akkordnummern/-symbole darunter.
  // In der Lösung (oder bei expliziter Gesamtansicht) erscheinen beide geforderten Stimmen.
  const activeVoiceOnly = !showSolution && (voiceMode || (ex.activeField === "lower" || ex.activeField === "upper" ? ex.activeField : null));
  const voicesToDraw = activeVoiceOnly && ex.requiredVoices.includes(activeVoiceOnly)
    ? [activeVoiceOnly]
    : (ex.requiredVoices.includes("upper") ? ["upper", "lower"] : ["lower"]);

  const maxSigCount = Math.max(
    ...voicesToDraw.map(vid => getNotationKeySignatureSteps(ex.score.voices[vid].clefId, ex.keySignatureId).length)
  );
  const sigRight = maxSigCount ? startX + 40 + (maxSigCount - 1) * 10.0 + 8 : startX + 36;
  const headerW = sigRight + 14;
  const barW = 248;
  const endX = headerW + barW;
  const width = endX + 10;

  if (voicesToDraw.length === 1) {
    const showBeatLabels = !showSolution;
    const bandTop = 26;
    const bandHeight = showBeatLabels ? 122 : 104;
    const yShift = -bandTop + 4;
    const totalHeight = bandHeight + 6;
    const singleSvg = buildCadenceStaffBand(ex, voicesToDraw[0], {
      sectionIdx, yShift, bandTop, bandHeight, startX, headerW, barW, endX, showSolution, showBeatLabels
    });
    return `<svg class="notation-staff-svg cd-staff-svg is-single-staff" viewBox="0 0 ${width} ${totalHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(cadenceDictationStaffDescription(ex))}" dir="ltr">${singleSvg}</svg>`;
  }

  const upperTop = 24;
  const upperHeight = 104;
  const upperShift = -upperTop + 4;

  const lowerTop = 24;
  const lowerHeight = 104;
  const gap = 8;
  const lowerBandY = 4 + upperHeight + gap;
  const lowerShift = lowerBandY - lowerTop;
  const totalHeight = lowerBandY + lowerHeight + 4;

  const braceTopY = upperShift + notationStepToY(8);
  const braceBotY = lowerShift + notationStepToY(0);
  const braceSvg = `<line class="tv-system-brace" x1="${startX}" y1="${braceTopY.toFixed(1)}" x2="${startX}" y2="${braceBotY.toFixed(1)}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`;

  const upperSvg = buildCadenceStaffBand(ex, "upper", {
    sectionIdx, yShift: upperShift, bandTop: upperTop, bandHeight: upperHeight, startX, headerW, barW, endX, showSolution, showBeatLabels: false
  });
  const lowerSvg = buildCadenceStaffBand(ex, "lower", {
    sectionIdx, yShift: lowerShift, bandTop: lowerTop, bandHeight: lowerHeight, startX, headerW, barW, endX, showSolution, showBeatLabels: false
  });

  return `<svg class="notation-staff-svg cd-staff-svg" viewBox="0 0 ${width} ${totalHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(cadenceDictationStaffDescription(ex))}" dir="ltr">
    ${upperSvg}
    ${lowerSvg}
    ${braceSvg}
  </svg>`;
}

function cadenceDictationStaffDescription(ex) {
  const showSolution = Boolean(ex.entryResult);
  const secStart = ex.activeSection * ex.sectionSize;
  const parts = [cadenceDictationTitle(), ex.keyName];
  if (ex.sectionCount > 1) {
    parts.push(tf("Abschnitt {s}", "Section {s}", { s: ex.activeSection + 1 }));
  }
  for (const vid of (ex.requiredVoices.includes("upper") ? ["upper", "lower"] : ["lower"])) {
    const resolved = resolveCadenceVoiceBar(ex, vid, ex.activeSection, { showSolution });
    const items = resolved.map((ev, s) => {
      const p = secStart + s + 1;
      if (ev.kind === "empty" || !ev.note) return tf("Pos. {p} leer", "Pos. {p} empty", { p });
      return formatEntryStatusLabel(`${p}: ${ev.note.displayName}`, getCadenceDictationFieldStatus(ex, p - 1, vid));
    });
    parts.push(`${getCadenceDictationFieldName(vid)}: ${items.join(", ")}`);
  }
  return parts.join(" · ");
}

// =====================================================================
// Bühne, Obermodul & Antwort-UI
// =====================================================================

function renderCadenceDictationStage(ex) {
  const card = document.getElementById("centralStageCard");
  if (!card) return;
  card.classList.add("has-entry-question");
  const sub = document.getElementById("stageSubtext");
  const main = document.getElementById("stageMainText");
  const desc = document.getElementById("stageFunctionText");

  const metaParts = [ex.keyName, tf("Akkord {p}/{n}", "Chord {p}/{n}", { p: ex.activePos + 1, n: ex.length })];
  if (ex.sectionCount > 1) {
    metaParts.push(tf("Abschnitt {s}/{t}", "Section {s}/{t}", { s: ex.activeSection + 1, t: ex.sectionCount }));
  }
  const metaSub = metaParts.join(" · ");

  if (ex.mixWarning === "needs-chord-stem") {
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    if (sub) sub.textContent = tr("INSTRUMENT WÄHLEN", "CHOOSE INSTRUMENT");
    if (main) main.textContent = tr("Nur Bass aktiv", "Bass only active");
    if (desc) desc.textContent = tr(
      "Schalte im Mixer Klavier, Gitarre oder Streicher hinzu, um die Akkorde zu hören.",
      "Enable piano, guitar, or strings in the mixer to hear the chords."
    );
    renderStageStreakUI();
    return;
  }

  if (ex.mixWarning === "muted") {
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    if (sub) sub.textContent = tr("TON STUMM", "AUDIO MUTED");
    if (main) main.textContent = tr("Lautstärke ist aus", "Volume is muted");
    if (desc) desc.textContent = tr(
      "Schalte den Ton im Mixer wieder ein, um die Akkordfolge zu hören.",
      "Unmute audio in the mixer to hear the progression."
    );
    renderStageStreakUI();
    return;
  }

  if (ex.entryResult === "correct" || ex.entryResult === "redundant") {
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    if (sub) sub.textContent = metaSub;
    if (main) main.textContent = ex.entryResult === "redundant"
      ? tr("Richtig! (Warnvorzeichen)", "Correct! (redundant accidental)")
      : tr("Akkordfolge richtig!", "Progression correct!");
    if (desc) desc.textContent = tr(
      "Vergleiche unten Satz, Außenstimmen, Bass oder Oberstimme.",
      "Compare full texture, outer voices, bass or soprano below."
    );
    renderStageStreakUI();
    return;
  }

  if (ex.entryResult === "skip") {
    setCentralStageMode("stage-idle");
    updateStageMascot("idle");
    if (sub) sub.textContent = metaSub;
    if (main) main.textContent = tr("Übersprungen", "Skipped");
    if (desc) desc.textContent = tr(
      "Musterlösung angezeigt – höre Satz oder Einzelstimmen unten nach.",
      "Solution shown — replay the full texture or individual voices below."
    );
    renderStageStreakUI();
    return;
  }

  if (ex.inputNotice) {
    setCentralStageMode("stage-idle");
    updateStageMascot("question");
    if (sub) sub.textContent = metaSub;
    if (main) main.textContent = ex.inputNotice;
    if (desc) desc.textContent = tr("Erst vollständige Abgaben werden gewertet.", "Only complete submissions are graded.");
    renderStageStreakUI();
    return;
  }

  if (ex.errorItems.length > 0) {
    setCentralStageMode("stage-wrong");
    updateStageMascot("sad");
    const activeErr = ex.errorItems.find(e => e.pos === ex.activePos && e.field === ex.activeField)
      || ex.errorItems.find(e => e.pos === ex.activePos)
      || ex.errorItems[0];
    if (sub) sub.textContent = ex.sectionCount > 1 && ex.wrongSections.length
      ? tf("Abschnitte prüfen: {list}", "Check sections: {list}", { list: ex.wrongSections.map(s => s + 1).join(", ") })
      : metaSub;
    if (main) main.textContent = activeErr.label;
    if (desc) desc.textContent = ex.errorItems.length > 1
      ? getCadenceDictationErrorCountText(ex)
      : tr("Korrigiere das markierte Feld – alles Übrige stimmt.", "Adjust the highlighted field — everything else is right.");
    renderStageStreakUI();
    return;
  }

  if (ex.playingTonic) return showDictationTonicStage(ex);

  setCentralStageMode(state.isPlaying ? "stage-playing" : "stage-idle");
  updateStageMascot(state.isPlaying ? "listening" : "idle");
  if (sub) sub.textContent = metaSub;
  if (main) {
    main.textContent = ex.requiredVoices.length
      ? tf("Position {p} · {field}", "Position {p} · {field}", { p: ex.activePos + 1, field: getCadenceDictationFieldName(ex.activeField) })
      : tf("Position {p} wählen", "Choose Position {p}", { p: ex.activePos + 1 });
  }
  if (desc) {
    desc.textContent = !ex.hasPlayedFull
      ? tr("Abspielen: erst die Tonika, dann die ganze Folge.", "Play: first the tonic, then the whole progression.")
      : ex.activeField === "symbol"
        ? (ex.askInversion
          ? tr("Akkord und Stellung für die aktive Position wählen.", "Pick chord and inversion for the active position.")
          : tr("Harmonisches Symbol für die aktive Position wählen.", "Pick the harmonic symbol for the active position."))
        : tr("Tippe im Notensystem auf die Tonhöhe oder nutze ↑/↓.", "Tap the pitch on the staff or use ↑/↓.");
  }
  renderStageStreakUI();
}

function isCadenceSectionComplete(ex, secIdx) {
  const start = secIdx * ex.sectionSize;
  const end = Math.min(ex.length, start + ex.sectionSize);
  for (let i = start; i < end; i++) {
    if (!ex.draftSymbols[i]) return false;
    const slot = i % ex.sectionSize;
    for (const vid of ex.requiredVoices) {
      const ev = ex.editor.drafts[vid]?.[secIdx]?.[slot];
      if (!ev || ev.kind === "empty" || ev.staffStep == null) return false;
    }
  }
  return true;
}

function renderCadenceDictationView({ ex = state.currentExercise } = {}) {
  if (!ex || !ex.isCadenceDictation) return;
  const barsGrid = document.getElementById("barsGrid");
  if (barsGrid) {
    const showSolution = Boolean(ex.entryResult);
    const editingVoice = !showSolution && (ex.activeField === "lower" || ex.activeField === "upper") && ex.requiredVoices.includes(ex.activeField);
    const showCards = showSolution || !editingVoice;
    const showStaff = ex.requiredVoices.length > 0 && (showSolution || editingVoice);
    barsGrid.className = `bars-grid is-cadence-dictation${showStaff ? " has-staff" : " is-symbols-only"}${editingVoice ? " is-editing-voice" : ""}${showSolution ? " is-solution" : ""}`;

    const mixCtaHtml = ex.mixWarning === "needs-chord-stem" || ex.mixWarning === "muted"
      ? `<div class="tv-mix-banner"><button type="button" class="cd-soft-btn cd-open-mixer-btn" data-cd-open-mixer="1">${escapeHtml(tr("Mixer öffnen", "Open Mixer"))}</button></div>`
      : "";

    // Abschnittsleiste (Stufe 5: 3 Abschnitte zu 4 Positionen, Nummern 1–12 bleiben stabil)
    let sectionBarHtml = "";
    if (ex.sectionCount > 1) {
      const secBtns = Array.from({ length: ex.sectionCount }, (_, secIdx) => {
        const from = secIdx * ex.sectionSize + 1;
        const to = Math.min(ex.length, from + ex.sectionSize - 1);
        const active = secIdx === ex.activeSection;
        const status = getCadenceDictationSectionStatus(ex, secIdx);
        const complete = status !== "wrong" && isCadenceSectionComplete(ex, secIdx);
        const isPlaying = ex.playingSection === secIdx;
        const cls = [
          "cd-segment-btn", "cd-section-btn",
          complete ? "is-complete" : "",
          isPlaying ? "is-playing" : ""
        ].filter(Boolean).join(" ") + getEntryStatusClass(status);
        const label = formatEntryStatusLabel(
          tf("Abschnitt {s}: Akkorde {a} bis {b}", "Section {s}: chords {a} to {b}", { s: secIdx + 1, a: from, b: to }), status);
        return `<button type="button" class="${cls}" data-cd-section="${secIdx}" aria-pressed="${active}" aria-label="${escapeHtml(nameWithVisibleText(`${from}–${to}`, label))}"><span dir="ltr">${from}–${to}</span></button>`;
      }).join("");
      sectionBarHtml = `<div class="cd-segment-tray cd-section-bar" role="group" aria-label="${escapeHtml(tr("Abschnitte", "Sections"))}">${secBtns}</div>`;
    }

    // Ruhige Akkord-Karten im Lauscher-Design (bei Symbol-Eingabe & Lösung)
    let cardsHtml = "";
    if (showCards) {
      const secStart = ex.activeSection * ex.sectionSize;
      const secEnd = Math.min(ex.length, secStart + ex.sectionSize);
      const posCards = [];
      for (let pos = secStart; pos < secEnd; pos++) {
        const isSelected = !showSolution && pos === ex.activePos;
        const isPlaying = ex.playingStep === pos;
        const shownKey = showSolution ? ex.degrees[pos] : ex.draftSymbols[pos];
        const symText = shownKey ? formatCadenceDictationSymbol(shownKey) : "?";
        const posStatus = getCadenceDictationPosStatus(ex, pos);
        const symStatus = getCadenceDictationFieldStatus(ex, pos, "symbol");
        const symErr = symStatus === "wrong";
        const symPartial = symErr && ex.lastEval.positions[pos].symbolRes.chordOk;
        const lowFilled = ex.requiredVoices.includes("lower") && getCadenceDictationDraftEvent(ex, "lower", pos)?.kind === "note";
        const upFilled = ex.requiredVoices.includes("upper") && getCadenceDictationDraftEvent(ex, "upper", pos)?.kind === "note";
        const lowStatus = getCadenceDictationFieldStatus(ex, pos, "lower");
        const upStatus = getCadenceDictationFieldStatus(ex, pos, "upper");
        const cls = [
          "cd-pos-card",
          isSelected ? "is-selected" : "",
          isPlaying ? "is-playing" : "",
          showSolution ? "is-correct" : ""
        ].filter(Boolean).join(" ") + getEntryStatusClass(posStatus);

        // Ruhige kleine Statuspunkte (ohne Buchstaben-Kreise) ab Stufe 3
        const dots = [];
        if (!showSolution && ex.requiredVoices.length) {
          dots.push(`<span class="cd-dot${symErr ? (symPartial ? " is-warn" : " is-err") : (shownKey ? (symStatus === "correct" ? " is-ok" : " is-filled") : "")}"></span>`);
          if (ex.requiredVoices.includes("lower")) {
            dots.push(`<span class="cd-dot${lowStatus === "wrong" ? " is-err" : (lowFilled ? (lowStatus === "correct" ? " is-ok" : " is-filled") : "")}"></span>`);
          }
          if (ex.requiredVoices.includes("upper")) {
            dots.push(`<span class="cd-dot${upStatus === "wrong" ? " is-err" : (upFilled ? (upStatus === "correct" ? " is-ok" : " is-filled") : "")}"></span>`);
          }
        }
        posCards.push(`<button type="button" class="${cls}" data-cd-pos="${pos}" aria-pressed="${isSelected}" aria-label="${escapeHtml(getCadenceDictationPosLabel(ex, pos, shownKey))}">
          <span class="cd-pos-num">${pos + 1}</span>
          <span class="cd-pos-sym" dir="ltr">${escapeHtml(symText)}</span>
          ${dots.length ? `<span class="cd-pos-dots" aria-hidden="true">${dots.join("")}</span>` : ""}
        </button>`);
      }
      cardsHtml = `<div class="cd-pos-strip" style="--cd-cols:${secEnd - secStart}" role="group" aria-label="${escapeHtml(tr("Akkordpositionen", "Chord positions"))}">${posCards.join("")}</div>`;
    }

    const staffHtml = showStaff
      ? `<div class="notation-staff-panel cd-staff-panel${ex.errorItems.length && !showSolution ? " is-wrong" : ""}${["correct", "redundant"].includes(ex.entryResult) ? " is-correct" : ""}">${buildCadenceDictationStaffSVG(ex)}</div>`
      : "";

    const restoreFocus = rememberControlFocus(barsGrid, { fallback: ['[data-cd-pos][aria-pressed="true"]', "[data-entry-check]"] });
    barsGrid.innerHTML = `${mixCtaHtml}${sectionBarHtml}${cardsHtml}${staffHtml}`;
    restoreFocus();

    barsGrid.querySelector("[data-cd-open-mixer]")?.addEventListener("click", () => {
      openMixerModal();
    });

    barsGrid.querySelectorAll("[data-cd-section]").forEach(btn => {
      btn.addEventListener("click", () => selectCadenceDictationSection(ex, Number(btn.dataset.cdSection)));
    });

    barsGrid.querySelectorAll("[data-cd-pos]").forEach(btn => {
      btn.addEventListener("click", () => selectCadenceDictationPosition(ex, Number(btn.dataset.cdPos)));
    });

    const svg = barsGrid.querySelector(".cd-staff-svg");
    if (svg && !showSolution) {
      svg.classList.add("entry-staff");
      svg.addEventListener("click", ev => {
        const band = ev.target.closest("[data-cd-band]");
        if (!band) return;
        const voiceId = band.dataset.cdBand;
        if (!ex.requiredVoices.includes(voiceId)) return;
        const ctm = svg.getScreenCTM?.();
        if (!ctm) return;
        const pt = svg.createSVGPoint();
        pt.x = ev.clientX;
        pt.y = ev.clientY;
        const local = pt.matrixTransform(ctm.inverse());
        const yShift = Number(band.dataset.cdYshift || 0);
        const step = Math.max(-4, Math.min(12, Math.round((112 - (local.y - yShift)) / 6)));

        const slotEl = ev.target.closest("[data-cd-slot]");
        let slotIdx;
        if (slotEl) {
          slotIdx = Number(slotEl.dataset.cdSlot);
        } else {
          const vb = svg.viewBox.baseVal;
          const xStart = vb.width - 258 + 10;
          const xEnd = vb.width - 20;
          const rel = Math.max(0, Math.min(0.999, (local.x - xStart) / Math.max(1, xEnd - xStart)));
          slotIdx = Math.floor(rel * ex.sectionSize);
        }
        const targetPos = Math.min(ex.length - 1, ex.activeSection * ex.sectionSize + slotIdx);
        if (ev.target.classList?.contains("cd-beat-label")) {
          selectCadenceDictationPosition(ex, targetPos);
          return;
        }
        setCadenceDictationPitch(ex, voiceId, targetPos, step);
      });
    }
  }

  const moduleTitleEl = document.getElementById("moduleTitleText");
  const targetBadgeEl = document.getElementById("targetBarBadge");
  const promptEl = document.getElementById("inputPromptText");
  const tonicRow = document.getElementById("tonicRefRow");
  const tonicBtn = document.getElementById("tonicRefBtn");
  const tonicLabel = document.getElementById("tonicRefLabel");
  const repeatBtn = document.getElementById("repeatToneBtn");

  if (moduleTitleEl) moduleTitleEl.textContent = cadenceDictationTitle();
  if (targetBadgeEl) {
    targetBadgeEl.textContent = `${ex.keyName} · ${tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level })}`;
  }
  if (promptEl) {
    promptEl.textContent = ex.entryResult
      ? tr("Musterlösung:", "Solution:")
      : ex.requiredVoices.length
        ? tf("Position {p} · {field}:", "Position {p} · {field}:", { p: ex.activePos + 1, field: getCadenceDictationFieldName(ex.activeField) })
        : tf("Position {p} wählen:", "Choose position {p}:", { p: ex.activePos + 1 });
  }
  if (tonicRow) tonicRow.classList.remove("hidden");
  if (tonicLabel) tonicLabel.textContent = tr("Tonika", "Tonic");
  if (tonicBtn) {
    tonicBtn.classList.remove("hidden");
    tonicBtn.title = tr("Tonika abspielen", "Play tonic chord");
  }
  if (repeatBtn) {
    const showSecBtn = ex.sectionCount > 1;
    repeatBtn.classList.toggle("hidden", !showSecBtn);
    if (showSecBtn) {
      const repeatLabel = repeatBtn.querySelector("span");
      if (repeatLabel) repeatLabel.textContent = tf("Abschn. {s}", "Sec. {s}", { s: ex.activeSection + 1 });
      repeatBtn.title = tf("Abschnitt {s} im Satz wiederholen", "Replay section {s}", { s: ex.activeSection + 1 });
    }
  }

  if (!ex.isTutorialDemo) {
    renderCadenceDictationStage(ex);
  }
}

function renderCadenceDictationControls({ ex = state.currentExercise, btnGrid = document.getElementById("degreeButtonsGrid") } = {}) {
  if (!ex || !ex.isCadenceDictation || !btnGrid) return;
  const resolved = Boolean(ex.entryResult);

  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "cadence-dict-grid", "dictation-grid");
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ['[data-cd-nav-pos][aria-pressed="true"]', "[data-entry-check]"] });
  btnGrid.innerHTML = "";

  if (!resolved) {
    // 1. Positionswahl direkt im Eingabebereich (‹ [1][2][3][4] ›, blättert bei 12 Akkorden automatisch weiter)
    const navRow = document.createElement("div");
    navRow.className = "cd-nav-bar";
    // Bei der Symbol-Eingabe stehen dieselben Positionen oben als Karten: Wird es eng, entfällt die Leiste (CSS)
    navRow.classList.toggle("is-doubled", ex.requiredVoices.length > 0 && ex.activeField === "symbol");

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "cd-soft-btn cd-step-btn";
    prevBtn.dataset.cdStepPos = "-1";
    prevBtn.textContent = "‹";
    prevBtn.setAttribute("aria-label", tr("Vorheriger Akkord", "Previous chord"));
    prevBtn.disabled = ex.activePos <= 0;
    const stepPosition = dir => {
      selectCadenceDictationPosition(ex, Math.max(0, Math.min(ex.length - 1, ex.activePos + dir)));
      announceForScreenReader(getCadenceDictationPosLabel(ex, ex.activePos));
    };
    prevBtn.addEventListener("click", () => stepPosition(-1));

    const posTray = document.createElement("div");
    posTray.className = "cd-segment-tray cd-pos-nav-tray";
    posTray.setAttribute("role", "group");
    posTray.setAttribute("aria-label", tr("Akkordpositionen", "Chord positions"));
    const secStart = ex.activeSection * ex.sectionSize;
    const secEnd = Math.min(ex.length, secStart + ex.sectionSize);
    for (let pos = secStart; pos < secEnd; pos++) {
      const btn = document.createElement("button");
      btn.type = "button";
      const status = getCadenceDictationPosStatus(ex, pos);
      const isFilled = Boolean(ex.draftSymbols[pos]) && ex.requiredVoices.every(v => getCadenceDictationDraftEvent(ex, v, pos)?.kind === "note");
      btn.className = `cd-segment-btn cd-pos-nav-btn${isFilled && status !== "wrong" ? " is-complete" : ""}${getEntryStatusClass(status)}`;
      btn.dataset.cdNavPos = String(pos);
      btn.setAttribute("aria-pressed", String(pos === ex.activePos));
      const sym = ex.draftSymbols[pos] ? formatCadenceDictationSymbol(ex.draftSymbols[pos]) : "";
      btn.innerHTML = `<span class="cd-nav-num">${pos + 1}</span>${sym ? `<span class="cd-nav-sym" dir="ltr">${escapeHtml(sym)}</span>` : ""}`;
      btn.setAttribute("aria-label", getCadenceDictationPosLabel(ex, pos));
      btn.addEventListener("click", () => selectCadenceDictationPosition(ex, pos));
      posTray.appendChild(btn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "cd-soft-btn cd-step-btn";
    nextBtn.dataset.cdStepPos = "1";
    nextBtn.textContent = "›";
    nextBtn.setAttribute("aria-label", tr("Nächster Akkord", "Next chord"));
    nextBtn.disabled = ex.activePos >= ex.length - 1;
    nextBtn.addEventListener("click", () => stepPosition(1));

    navRow.appendChild(prevBtn);
    navRow.appendChild(posTray);
    navRow.appendChild(nextBtn);
    btnGrid.appendChild(navRow);

    // 2. Feld-Umschaltung (Stufe 3–5: Symbol | Bass | Oberstimme) + Hilfe im hellen App-Design
    if (ex.requiredVoices.length > 0) {
      const modeRow = document.createElement("div");
      modeRow.className = "cd-mode-row";

      const fieldGroup = document.createElement("div");
      fieldGroup.className = "cd-segment-tray cd-field-switch";
      fieldGroup.setAttribute("role", "group");
      fieldGroup.setAttribute("aria-label", tr("Eingabefeld", "Input field"));
      const fields = ["symbol", ...ex.requiredVoices];
      fields.forEach(fid => {
        const btn = document.createElement("button");
        btn.type = "button";
        const status = getCadenceDictationFieldStatus(ex, ex.activePos, fid);
        btn.className = "cd-segment-btn cd-field-btn" + getEntryStatusClass(status);
        btn.dataset.cdField = fid;
        btn.setAttribute("aria-pressed", String(ex.activeField === fid));
        btn.textContent = getCadenceDictationFieldName(fid);
        if (status) btn.setAttribute("aria-label", formatEntryStatusLabel(btn.textContent, status));
        btn.addEventListener("click", () => selectCadenceDictationField(ex, fid));
        fieldGroup.appendChild(btn);
      });
      modeRow.appendChild(fieldGroup);

      const helpBtn = document.createElement("button");
      helpBtn.type = "button";
      helpBtn.className = `cd-soft-btn cd-help-btn${ex.usedHelp ? " is-used" : ""}`;
      helpBtn.dataset.cdHelp = "1";
      helpBtn.textContent = ex.requiredVoices.includes("upper")
        ? tr("Hilfe: Außen", "Help: Outer")
        : tr("Hilfe: Bass", "Help: Bass");
      helpBtn.title = ex.requiredVoices.includes("upper")
        ? tr("Hilfe: Außenstimmen allein anhören (ohne Ersttreffer)", "Help: listen to outer voices alone (no first-try credit)")
        : tr("Hilfe: Bassstimme allein anhören (ohne Ersttreffer)", "Help: listen to bass line alone (no first-try credit)");
      helpBtn.addEventListener("click", () => playCadenceDictationHelp(ex));
      modeRow.appendChild(helpBtn);

      btnGrid.appendChild(modeRow);
    }

    // 3. Haupt-Eingabefeld (helle .degree-btn Akkordkarten + Stellung oder Tonhöhen-Steuerung)
    if (ex.activeField === "symbol") {
      const currentKey = ex.draftSymbols[ex.activePos];
      const currentMeta = decomposeCadenceDegree(currentKey);
      const families = getCadenceDictationChordFamilies(ex.level, ex.tonality);

      const chordRow = document.createElement("div");
      chordRow.className = "cd-chord-row";
      chordRow.setAttribute("role", "group");
      chordRow.setAttribute("aria-label", tr("Akkord wählen", "Choose chord"));
      families.forEach(fam => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "degree-btn cd-chord-btn";
        btn.dataset.cdFamily = fam.id;
        btn.dataset.cdDefaultKey = fam.defaultKey;
        const isActive = currentMeta?.family === fam.id;
        btn.classList.toggle("is-selected", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
        const shown = isActive && currentKey ? formatCadenceDictationSymbol(currentKey) : formatCadenceDictationSymbol(fam.defaultKey);
        btn.innerHTML = `<span class="cd-chord-sym" dir="ltr">${escapeHtml(shown)}</span>`;
        btn.addEventListener("click", () => {
          let targetKey = fam.defaultKey;
          if (currentMeta && currentMeta.family !== fam.id) {
            const sameInv = fam.keys.find(k => CADENCE_DICT_DEGREE_META[k]?.inv === currentMeta.inv);
            if (sameInv) targetKey = sameInv;
          } else if (isActive && currentKey) {
            targetKey = currentKey;
          }
          setCadenceDictationSymbol(ex, ex.activePos, targetKey);
        });
        chordRow.appendChild(btn);
      });
      btnGrid.appendChild(chordRow);

      if (ex.askInversion) {
        const invChoices = getCadenceDictationInversionChoices(ex.level, ex.tonality, currentKey);
        const invRow = document.createElement("div");
        invRow.className = "cd-segment-tray cd-inv-row";
        invRow.setAttribute("role", "group");
        invRow.setAttribute("aria-label", tr("Stellung / Umkehrung wählen", "Choose inversion / position"));
        invChoices.forEach(opt => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cd-segment-btn cd-inv-btn";
          btn.dataset.cdInv = String(opt.inv);
          if (opt.key) btn.dataset.cdKey = opt.key;
          const isSelected = Boolean(opt.key && currentKey === opt.key);
          btn.setAttribute("aria-pressed", String(isSelected));
          btn.disabled = !opt.key;
          const symSuffix = opt.key ? ` · ${formatCadenceDictationSymbol(opt.key)}` : "";
          btn.innerHTML = `<span>${escapeHtml(opt.short)}</span>${symSuffix ? `<span class="cd-inv-sym" dir="ltr">${escapeHtml(symSuffix)}</span>` : ""}`;
          btn.setAttribute("aria-label", nameWithVisibleText(`${opt.short}${symSuffix}`, opt.spoken));
          btn.addEventListener("click", () => {
            if (opt.key) setCadenceDictationSymbol(ex, ex.activePos, opt.key);
          });
          invRow.appendChild(btn);
        });
        btnGrid.appendChild(invRow);
      }
    } else {
      const curEv = getCadenceDictationDraftEvent(ex, ex.activeField, ex.activePos);
      const curSign = curEv?.kind === "note" ? (curEv.sign || 0) : 0;
      const pitchRow = document.createElement("div");
      pitchRow.className = "entry-controls cd-pitch-row";

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "cd-pitch-btn";
      downBtn.dataset.cdStep = "-1";
      downBtn.textContent = "↓";
      downBtn.setAttribute("aria-label", tr("Einen Schritt tiefer", "One step down"));
      downBtn.addEventListener("click", () => nudgeCadenceDictationPitch(ex, -1));

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "cd-pitch-btn";
      upBtn.dataset.cdStep = "1";
      upBtn.textContent = "↑";
      upBtn.setAttribute("aria-label", tr("Einen Schritt höher", "One step up"));
      upBtn.addEventListener("click", () => nudgeCadenceDictationPitch(ex, 1));

      pitchRow.appendChild(downBtn);
      pitchRow.appendChild(upBtn);

      [
        { sign: -1, label: "♭", aria: tr("Be", "Flat") },
        { sign: "nat", label: "♮", aria: tr("Auflösungszeichen", "Natural") },
        { sign: 1, label: "♯", aria: tr("Kreuz", "Sharp") }
      ].forEach(acc => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cd-pitch-btn";
        b.dataset.cdAcc = String(acc.sign);
        b.setAttribute("aria-pressed", String(curSign === acc.sign));
        b.setAttribute("aria-label", acc.aria);
        b.textContent = acc.label;
        b.addEventListener("click", () => setCadenceDictationAccidental(ex, acc.sign));
        pitchRow.appendChild(b);
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "cd-pitch-btn";
      delBtn.dataset.cdClearPitch = "1";
      delBtn.textContent = "⌫";
      delBtn.disabled = !curEv || curEv.kind === "empty";
      delBtn.setAttribute("aria-label", tr("Note löschen", "Clear note"));
      delBtn.addEventListener("click", () => clearCadenceDictationPitch(ex));
      pitchRow.appendChild(delBtn);

      btnGrid.appendChild(pitchRow);
    }
  } else {
    // Nach Lösung: ruhiger Vergleichs-Umschalter im hellen Segmented-Design
    const cmpGroup = document.createElement("div");
    cmpGroup.className = "cd-segment-tray cd-compare-group";
    cmpGroup.setAttribute("role", "group");
    cmpGroup.setAttribute("aria-label", tr("Wiedergabe vergleichen", "Compare playback"));
    const views = [
      { id: "full", label: tr("Satz", "Full") },
      ...(ex.requiredVoices.includes("upper") ? [{ id: "outer", label: tr("Außen", "Outer") }] : []),
      { id: "lower", label: tr("Bass", "Bass") },
      ...(ex.requiredVoices.includes("upper") ? [{ id: "upper", label: tr("Oben", "Top") }] : [])
    ];
    views.forEach(v => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cd-segment-btn cd-compare-btn";
      btn.dataset.cdCompare = v.id;
      btn.setAttribute("aria-pressed", String(ex.activePlaybackView === v.id));
      btn.textContent = v.label;
      btn.addEventListener("click", () => {
        const sec = ex.sectionCount > 1 ? ex.activeSection : null;
        playCadenceDictationPassage(ex, { mode: v.id, sectionIndex: sec });
      });
      cmpGroup.appendChild(btn);
    });
    btnGrid.appendChild(cmpGroup);
  }

  // 4. Fußzeile: helle Sekundärknöpfe + ein einziger Primär-CTA (Prüfen / Weiter)
  const footer = document.createElement("div");
  footer.className = "entry-footer cd-footer";

  if (!resolved) {
    const undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "cd-soft-btn";
    undoBtn.dataset.cdUndo = "1";
    undoBtn.textContent = tr("Rückgängig", "Undo");
    undoBtn.disabled = !canUndoCadenceDictation(ex);
    undoBtn.addEventListener("click", () => undoCadenceDictationEdit(ex));
    footer.appendChild(undoBtn);

    if (ex.requiredVoices.length === 0) {
      const helpBtn = document.createElement("button");
      helpBtn.type = "button";
      helpBtn.className = `cd-soft-btn cd-help-btn${ex.usedHelp ? " is-used" : ""}`;
      helpBtn.dataset.cdHelp = "1";
      helpBtn.textContent = tr("Hilfe: Bass", "Help: Bass");
      helpBtn.title = tr("Hilfe: Bassstimme allein anhören (ohne Ersttreffer)", "Help: listen to bass line alone (no first-try credit)");
      helpBtn.addEventListener("click", () => playCadenceDictationHelp(ex));
      footer.appendChild(helpBtn);
    }

    // Auch der letzte Fehler braucht den Knopf, solange er an einer anderen Stelle steht
    if (ex.errorItems.length > 1 || ex.errorItems.some(e => e.pos !== ex.activePos || e.field !== ex.activeField)) {
      const jumpBtn = document.createElement("button");
      jumpBtn.type = "button";
      jumpBtn.className = "cd-soft-btn cd-error-jump-btn";
      jumpBtn.dataset.cdNextError = "1";
      jumpBtn.textContent = tf("Fehler ({n})", "Errors ({n})", { n: ex.errorItems.length });
      jumpBtn.addEventListener("click", () => {
        const curIdx = ex.errorItems.findIndex(e => e.pos === ex.activePos && e.field === ex.activeField);
        const next = ex.errorItems[(curIdx + 1) % ex.errorItems.length];
        if (next) selectCadenceDictationPosition(ex, next.pos, { field: next.field });
      });
      footer.appendChild(jumpBtn);
    }
  }

  const checkBtn = document.createElement("button");
  checkBtn.type = "button";
  checkBtn.className = "btn-primary-action";
  checkBtn.dataset.entryCheck = "1";
  checkBtn.textContent = resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  checkBtn.addEventListener("click", () => {
    if (resolved) advanceCadenceDictation(ex);
    else finishCadenceDictation(ex, false);
  });
  footer.appendChild(checkBtn);
  btnGrid.appendChild(footer);

  // Tastaturbedienung (an den Zeilen, nicht am gemeinsamen Raster: Dort bliebe sie nach einem Moduswechsel hängen)
  if (!resolved) {
    const onKeyDown = createEntryKeyHandler({
      step: (dir, target) => {
        selectCadenceDictationPosition(ex, (ex.activePos + dir + ex.length) % ex.length);
        if (target?.dataset?.cdNavPos != null) {
          btnGrid.querySelector(`[data-cd-nav-pos="${ex.activePos}"]`)?.focus({ preventScroll: true });
        } else {
          announceForScreenReader(getCadenceDictationPosLabel(ex, ex.activePos));
        }
      },
      nudge: dir => nudgeCadenceDictationPitch(ex, dir),
      remove: () => {
        if (ex.activeField === "symbol") clearCadenceDictationSymbol(ex, ex.activePos);
        else clearCadenceDictationPitch(ex);
      },
      undo: () => undoCadenceDictationEdit(ex)
    });
    Array.from(btnGrid.children || []).forEach(row => row.addEventListener("keydown", onKeyDown));
  }
  restoreFocus();
}

function syncCadenceDictationUI(ex = state.currentExercise) {
  if (!ex || !ex.isCadenceDictation || state.currentExercise !== ex) return;
  renderCadenceDictationView({ ex });
  renderCadenceDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout();
}

function refreshCadenceDictationLabels(ex) {
  if (!ex || !ex.isCadenceDictation) return;
  ex.keyName = typeof getKeyDisplayName === "function"
    ? getKeyDisplayName(ex.keyCode, ex.tonality)
    : notationKeyLabel(ex.keySignatureId, ex.tonality === "minor");
  // Bestehende Antworten (B6-Schlüssel) bleiben beim Darstellungswechsel unverändert.
  syncCadenceDictationUI(ex);
}

// =====================================================================
// Kategorieseite (Kadenzen → Akkordfolgen-Diktat)
// =====================================================================

function renderCadenceDictationCategoryLevels(container, title, desc) {
  const levels = getExerciseModeSpec(CADENCE_DICT_MODE_ID).levels;
  container.innerHTML = `
    ${typeof renderHarmonyLabelsSegment === "function" ? renderHarmonyLabelsSegment() : ""}
    <div class="subpage-section">
      <h3 class="subpage-section-title">${escapeHtml(title)}</h3>
      <p class="subpage-section-desc">${escapeHtml(desc)}</p>
      <div class="subpage-nodes-grid">
        ${levels.map(lvl => `
          <button class="subpage-node-btn" data-launch-cadence-dictation="${lvl}">
            <div class="node-circle ${lvl <= 2 ? "circle-sage" : lvl <= 4 ? "circle-peach" : "circle-lilac"}">${lvl}</div>
            <span class="node-title">${escapeHtml(`${formatLevelName(lvl)} · ${cadenceDictationLevelLabel(lvl)}`)}</span>
            <span class="node-sub">${escapeHtml(cadenceDictationLevelSub(lvl))}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;
  if (typeof bindHarmonyLabelsSegment === "function") bindHarmonyLabelsSegment(container);
  container.querySelectorAll("[data-launch-cadence-dictation]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyModeAndLevelFromConfig({ mode: CADENCE_DICT_MODE_ID, level: Number(btn.dataset.launchCadenceDictation) });
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
}

// =====================================================================
// Tutorial-Demo & Modus-Registrierung
// =====================================================================

function cadenceDictationDemo(base = {}) {
  const demo = createCadenceDictationExercise({
    level: 1,
    template: CADENCE_DICT_TEMPLATES[0],
    keyCode: "C",
    isTutorialDemo: true
  });
  return { ...base, ...demo };
}

function buildCadenceDictationTutorialSvg() {
  const sample = createCadenceDictationExercise({
    level: 4,
    template: CADENCE_DICT_TEMPLATES.find(t => t.id === "cd4_maj_v7") || CADENCE_DICT_TEMPLATES[0],
    keyCode: "C",
    isTutorialDemo: true
  });
  sample.entryResult = "correct";
  return buildCadenceDictationStaffSVG(sample);
}

registerExerciseMode(CADENCE_DICT_MODE_ID, {
  generate: generateCadenceDictationExercise,
  play: ({ ex }) => {
    playCadenceDictationPassage(ex, { mode: "full" });
  },
  render: renderCadenceDictationView,
  renderAnswer: renderCadenceDictationControls,
  levelLabel: cadenceDictationLevelLabel,
  refreshLabels: refreshCadenceDictationLabels,
  streakScope: (mode, settings) => `${mode}:${clampCadenceDictationLevel(settings.cadenceDictationLevel)}`,
  tutorialGroup: CADENCE_DICT_MODE_ID,
  tutorialMeta: () => ({ title: cadenceDictationTitle(), intro: cadenceDictationHint(), listen: cadenceDictationTitle(), answerPrompt: cadenceDictationHint }),
  tutorialRecipe: {
    groupId: CADENCE_DICT_MODE_ID,
    title: cadenceDictationTitle,
    get lens() {
      return {
        ...((typeof TUTORIAL_RECIPES !== "undefined" && TUTORIAL_RECIPES.cadence?.lens) || {}),
        ideaTitle: () => tr("Akkordfolgen mit Stellung & Außenstimmen notieren", "Notate progressions with inversions & outer voices"),
        ideaText: cadenceDictationHint,
        ideaMascotNote: () => tr(
          "Höre erst die Tonika und die ganze Folge. Danach arbeitest du Position für Position ab.",
          "Listen to the tonic and full progression first, then work through position by position."
        ),
        ideaSvg: buildCadenceDictationTutorialSvg,
        trickTitle: () => tr("So löst du Akkordfolgen sicher", "How to solve chord progressions reliably"),
        tricks: () => [
          tr(
            "Höre zuerst die Basslinie: Sie verrät Grundstellung, Umkehrung und Quartsextvorhalt. Prüfe danach Akkord und Oberstimme.",
            "Follow the bass line first: it reveals root position, inversions and six-four chords. Then verify chord and soprano."
          ),
          tr(
            "Bei zwölf Akkorden bleiben Nummern 1–12, Eingaben und Hinweise über alle drei Abschnitte erhalten. Korrekte Felder bleiben stehen.",
            "With twelve chords, numbers 1–12, drafts and feedback stay intact across all three sections. Correct fields stay saved."
          )
        ],
        startCta: () => tr("Gemeinsam üben", "Practice together")
      };
    },
    buildCuratedExample: cadenceDictationDemo,
    guided: {
      mode: "entry",
      listenTitle: () => tr("Schlusswendung anhören", "Listen to the cadence"),
      listenText: () => tr(
        "Höre erst die Tonika und dann die beiden Schlussakkorde in C-Dur (Dominante → Tonika).",
        "Listen to the tonic first, then the two cadence chords in C major (dominant → tonic)."
      ),
      actTitle: () => tr("Beide Symbole eintragen", "Enter both symbols"),
      actText: () => tr(
        "Wähle für Position 1 die Dominante (V / D), für Position 2 die Tonika (I / T) und tippe auf „Prüfen“.",
        "Choose the dominant (V / D) for position 1, the tonic (I / T) for position 2, then press “Check”."
      ),
      doneTitle: () => tr("Richtig gehört!", "Heard it right!"),
      doneText: () => `${formatCadenceDictationSymbol("V")} → ${formatCadenceDictationSymbol("I")}`,
      playConfirmation: ex => playCadenceDictationPassage(ex, { mode: "full" })
    },
    scaffold: {
      anchorText: () => tr("Erst Tonika und ganze Folge hören, dann Position für Position eintragen.", "Listen to tonic and full sequence first, then enter position by position."),
      tipText: () => tr("Nutze bei Bedarf die Hilfe für Bass oder Außenstimmen.", "Use the bass or outer-voices help if needed."),
      ahaText: () => tr("Stark! Vergleiche jetzt Satz, Bass und Oberstimme direkt miteinander.", "Great! Now compare full texture, bass and soprano directly.")
    }
  }
});
