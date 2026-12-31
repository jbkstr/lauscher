/**
 * Lauscher • Übungs-Generatoren aller Kategorien (generateExercise) & Texte bei Sprachwechsel
 */
"use strict";

function randomIntInclusive(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function resolveSolfegeExerciseKey({ prevKey }) {
  const sCfg = getSolfegeLevelConfig(getExerciseModeCurrentLevel("solfege"));
  if (sCfg.keyMode === "fixed") return "C";
  if (sCfg.keyMode === "session") {
    if (!state.solfegeSessionKey || state.solfegeSessionKey === "C") {
      state.solfegeSessionKey = pickRandomNonCKey();
    }
    return state.solfegeSessionKey;
  }
  if (sCfg.keyMode === "custom") {
    const customKey = state.settings.solfegeCustomKey || "C";
    if (customKey === "random") return pickRandomAnyKey(prevKey);
    return HARMONIC_DATA.roots[customKey] ? customKey : "C";
  }
  // Tonartwechsel: Neue zufällige Nicht-C-Tonart nach jeder Antwort
  return pickRandomNonCKey(prevKey);
}

function resolveMelodyExerciseKey({ prevKey }) {
  return state.settings.melodyKeyMode === "random" ? pickRandomAnyKey(prevKey) : "C";
}

function resolveChordExerciseKey({ prevKey }) {
  // Akkordübungen: wählbarer Grundton (Standard C); Prüfungen bleiben bei den Tonarten der Stufe (keyMode)
  return state.exam?.active ? null : resolveChordRootKey(prevKey);
}

function resolveDefaultExerciseKey() {
  if (state.settings.keyMode === "fixed") return "C";
  if (state.settings.keyMode === "easy") {
    const pool = ["C", "G", "F", "D", "Bb"];
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const keys = Object.keys(HARMONIC_DATA.roots);
  return keys[Math.floor(Math.random() * keys.length)];
}

function generateExercise() {
  // Tagesrunde & Übe-Mix: Teilwechsel bzw. Ende (dann keine neue Aufgabe)
  if (typeof beforeDailyRoundExercise === "function" && beforeDailyRoundExercise() !== null) return;
  if (typeof beforePracticeMixExercise === "function" && beforePracticeMixExercise() === "ended") return;
  const registeredResolveKey = getExerciseModeHandler(state.settings.mode, "resolveKey");
  const resolvedKey = typeof registeredResolveKey === "function"
    ? registeredResolveKey({ mode: state.settings.mode, prevKey: state.currentKey })
    : null;
  state.currentKey = resolvedKey || resolveDefaultExerciseKey();

  if (!CADENCE_TIME_SIG_PICKER_ENABLED) {
    state.activeTimeSig = "4/4";
  } else if (state.settings.timeSig === "random") {
    const sigs = ["4/4", "3/4", "6/8", "odd"];
    state.activeTimeSig = sigs[Math.floor(Math.random() * sigs.length)];
  } else {
    state.activeTimeSig = state.settings.timeSig;
  }

  if (state.settings.randomBpm) {
    const steps = [65, 75, 85, 95, 105, 115, 125, 135];
    state.activeBpm = steps[Math.floor(Math.random() * steps.length)];
  } else {
    state.activeBpm = state.settings.bpm;
  }

  const rootMidi = HARMONIC_DATA.roots[state.currentKey].midi;
  const registeredGenerate = getExerciseModeHandler(state.settings.mode, "generate");

  clearAnswerPool();
  if (typeof registeredGenerate === "function") {
    const generated = registeredGenerate({ mode: state.settings.mode, rootMidi });
    if (generated && typeof generated === "object") {
      state.currentExercise = generated;
    }
  } else {
    generateIntervalExercise(rootMidi, state.settings.mode);
  }
  attachAnswerSelection(state.currentExercise);

  state.solfegeAnswered = false;
  state.melodyCompleted = false;
  state.rhythmDictationCompleted = false;
  state.rhythmTapSession = null;
  state.exerciseSolved = false;
  state.lastAnswerWasWrong = false;
  state.wrongAnswerData = null;
  if (typeof syncExerciseStreakScope === "function") {
    syncExerciseStreakScope();
  }
  if (state.streakState) {
    state.streakState.activeNoticeMilestone = 0;
  }
  cancelHumPause();
  if (typeof resetMidiPlayRuntimeState === "function") resetMidiPlayRuntimeState();
  if (typeof onSingMatchExerciseGenerated === "function") onSingMatchExerciseGenerated(state.currentExercise);
  markSingAlongIntroForExercise(state.currentExercise);
  renderUI();
  if (typeof onExerciseGeneratedForScaffold === "function") onExerciseGeneratedForScaffold(state.currentExercise);
  // Die beim Start vorbereitete Aufgabe ist noch keine Wahl: Bis zur ersten Übung folgt der Einstieg den Schwerpunkten
  if (state.profile?.hasPracticed !== false) rememberPracticeProgress();
  if (typeof afterDailyRoundExerciseGenerated === "function") afterDailyRoundExerciseGenerated(state.currentExercise);
  if (typeof afterPracticeMixExerciseGenerated === "function") afterPracticeMixExerciseGenerated(state.currentExercise);
  announceFocusDrillWholeStage();
  announceChordRootChange(state.currentExercise);
  announceMelodicRootChange(state.currentExercise);
}

// Moll-Kadenzen: gleiche Stufen-Logik wie Dur, Stufen bezogen auf die Moll-Tonika.
// V/V7 = harmonisches Moll (Leitton), v = natürliches Moll.
const MINOR_CADENCE_POOLS = {
  1: ["i", "iv", "V", "VI"],
  2: ["i", "iio", "III", "iv", "v", "V", "VI", "VII"],
  3: ["i", "iio", "iv", "V", "V7", "VI", "V/V", "N6"],
  4: ["i", "ii7b5", "III", "iv", "V7", "VI", "VII", "V/V", "bII7"]
};
// Übersetzung der Dur-Grundmuster (Stufe 1) in ihre Moll-Entsprechung
const MAJOR_TO_MINOR_L1 = { "I": "i", "IV": "iv", "V": "V", "vi": "VI" };

// Taktart-Auswahl in Kadenz-Übungen: abgeschaltet, weil sie bei 4 Akkorden pro Aufgabe nur das
// Tempo verändert (gleicher Effekt wie die Tempo-Auswahl). Solange aus, laufen Kadenzen immer in 4/4.
const CADENCE_TIME_SIG_PICKER_ENABLED = false;

function isCadenceMode(mode) {
  return mode === "cadence" || mode === "cadence-minor";
}

function isMinorCadenceMode(mode) {
  return mode === "cadence-minor";
}

/** Schlussarten (B6): eigener Modus je Tongeschlecht, Aufgabentyp „cadence-ending“ */
function isCadenceEndingMode(mode) {
  return mode === "cadence-endings" || mode === "cadence-endings-minor";
}

function isMinorCadenceEndingMode(mode) {
  return mode === "cadence-endings-minor";
}

/** Gemeinsame Kadenz-Wiedergabe (Takt-Timing, Legato, Tonart-Pille) für Stufen- und Schlussarten-Aufgaben */
function isCadenceExerciseType(type) {
  return type === "cadence" || type === "cadence-ending";
}

function getCadenceTonicKey(tonality = "major") {
  return tonality === "minor" ? "i" : "I";
}

// B6 – Kadenz-Stufe 5: Umkehrungen & Quartsextvorhalt. Antwort = Akkord samt Stellung.
const CADENCE_INVERSION_POOLS = Object.freeze({
  major: Object.freeze(["I", "I6", "I64", "ii6", "ii65", "IV", "V", "V6", "V7", "V65", "vi"]),
  minor: Object.freeze(["i", "i6", "i64", "iio6", "ii7b5_65", "iv", "V", "V6", "V7", "V65", "VI"])
});
const CADENCE_INVERSION_MAJOR_TO_MINOR = Object.freeze({
  "I": "i", "I6": "i6", "I64": "i64", "ii": "iio6", "ii6": "iio6", "ii65": "ii7b5_65", "iii": "III",
  "IV": "iv", "iv": "iv", "V": "V", "V6": "V6", "V7": "V7", "V65": "V65", "vi": "VI"
});
// Erlaubte Fortschreitungen (Dur-Schlüssel) für idiomatische Folgen: Quartsextvorhalt nur vor V/V7,
// Sextakkorde der Dominante lösen in die Tonika, Subdominant-Sextakkorde gehen zur Dominante.
const CADENCE_INVERSION_NEXT = Object.freeze({
  "I":    ["I6", "IV", "ii6", "ii65", "V", "V6", "V65", "vi"],
  "I6":   ["IV", "ii6", "ii65", "I64", "V", "V7", "I"],
  "I64":  ["V", "V7"],
  "ii6":  ["I64", "V", "V7"],
  "ii65": ["I64", "V", "V7"],
  "IV":   ["I", "I6", "ii6", "I64", "V", "V7"],
  "V":    ["I", "I6", "vi"],
  "V6":   ["I"],
  "V7":   ["I", "vi"],
  "V65":  ["I"],
  "vi":   ["IV", "ii6", "ii65", "V", "V7"]
});

/** Alle 4er-Folgen der Stufe 5 mit Ziel `target` an Position `targetIndex` (Dur-Schlüssel) */
function listCadenceInversionPatterns(targetMajor, targetIndex) {
  const out = [];
  const seq = [];
  const walk = (pos) => {
    if (pos === 4) {
      if (seq[3] === "I64") return;
      if (targetIndex > 0 ? seq[0] !== "I" : !seq.slice(1).includes("I")) return;
      out.push([...seq]);
      return;
    }
    const prev = pos > 0 ? seq[pos - 1] : null;
    const candidates = pos === targetIndex
      ? [targetMajor]
      : (pos === 0 ? CADENCE_INVERSION_POOLS.major : (CADENCE_INVERSION_NEXT[prev] || []));
    candidates.forEach(k => {
      if (prev && (k === prev || !(CADENCE_INVERSION_NEXT[prev] || []).includes(k))) return;
      seq[pos] = k;
      walk(pos + 1);
    });
  };
  walk(0);
  return out;
}

function toMinorCadenceKey(key) {
  return CADENCE_INVERSION_MAJOR_TO_MINOR[key] || key;
}

/** Anzeige-Felder eines Kadenz-Takts aus Stufen-Schlüssel und Satz */
function buildCadenceBarFromVoicing(degKey, voiced) {
  const def = getLocalizedDegreeDef(degKey);
  return {
    key: degKey,
    symbol: def.roman,
    label: def.label,
    short: def.short,
    notes: voiced.notes,
    bass: voiced.bass
  };
}

/** Stufen-Auswahl einer Kadenz-Stufe (Dur bzw. Moll) – auch für den Vergleichs-Drill (js/practice-insights.js) */
function getCadencePoolForLevel(level, isMinor = false) {
  if (Number(level) === 5) return [...CADENCE_INVERSION_POOLS[isMinor ? "minor" : "major"]];
  const lvl = Math.max(1, Math.min(4, Number(level) || 1));
  if (isMinor) return [...MINOR_CADENCE_POOLS[lvl]];
  if (lvl === 2) return ["I", "ii", "iii", "IV", "V", "vi"];
  if (lvl === 3) return ["I", "ii", "IV", "V", "V7", "vi", "V/V"];
  if (lvl === 4) return ["I", "ii", "iii", "IV", "V", "V7", "vi", "V/V", "bII7"];
  return ["I", "IV", "V", "vi"];
}

/** Kadenz-Aufgabe aus fertiger Stufenfolge. */
function buildCadenceExercise({ raw, rootMidi, keyCode, isMinor, targetIndex, choices }) {
  const bars = raw.map(degKey => {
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

  return {
    type: "cadence",
    tonality: isMinor ? "minor" : "major",
    keyName: getKeyDisplayName(keyCode, isMinor ? "minor" : "major"),
    targetIndex,
    targetItem: bars[targetIndex],
    bars,
    choices,
    reviewScope: isMinor ? "cadence-minor" : "cadence",
    reviewKey: bars[targetIndex].key
  };
}

function generateCadenceExercise(rootMidi, tonality = "major") {
  if (Number(state.settings.difficulty) === 5) {
    generateCadenceInversionExercise(rootMidi, tonality);
    return;
  }
  const isMinor = tonality === "minor";
  const tonic = getCadenceTonicKey(tonality);
  const available = getCadencePoolForLevel(state.settings.difficulty, isMinor);

  const isRandomPos = state.settings.cadencePos === "random";
  const targetIndex = isRandomPos ? Math.floor(Math.random() * 4) : 3;

  // Der letzte Takt deckt alle vier angebotenen Stufen ab, vi als Trugschluss
  const cadencesL1 = [
    ["I", "IV", "V", "I"],
    ["I", "vi", "IV", "V"],
    ["I", "V", "vi", "IV"],
    ["I", "IV", "I", "V"],
    ["I", "IV", "V", "vi"]
  ];

  // Erweiterter L1-Pool für Zufallstakte: deckt an jeder Position 1–4 alle Stufen (I, IV, V, vi) gleichmäßig ab
  const cadencesL1RandomPool = [
    ...cadencesL1,
    ["I", "I", "IV", "V"],
    ["I", "V", "I", "vi"],
    ["I", "IV", "vi", "I"],
    ["vi", "IV", "I", "V"],
    ["IV", "V", "I", "I"],
    ["IV", "I", "V", "I"],
    ["V", "I", "IV", "I"],
    ["V", "vi", "IV", "I"]
  ];

  const toTonality = (pattern) => (isMinor ? pattern.map(k => MAJOR_TO_MINOR_L1[k] || k) : pattern);
  const l1Patterns = cadencesL1.map(toTonality);
  const l1RandomPool = cadencesL1RandomPool.map(toTonality);

  // Sitzungs-Gedächtnis: Eine fällige verwechselte Stufe landet gezielt an der gesuchten Position.
  // Sonst bleibt alles zufällig wie bisher, nur Stufen in der Wartezeit werden dort ausgelassen.
  const reviewScope = isMinor ? "cadence-minor" : "cadence";
  const lastTargetKey = getLastTargetKeyForType("cadence");
  const isFixedL1 = state.settings.difficulty === 1 && !isRandomPos;
  const targetPool = limitAnswerPool(isFixedL1 ? available.filter(k => l1Patterns.some(p => p[3] === k)) : available);
  const reviewChord = pickSessionReviewKey(reviewScope, targetPool, lastTargetKey);
  const freeTargets = filterCoolingSessionReviewKeys(reviewScope, targetPool, lastTargetKey);
  const pickTargetChord = () => reviewChord ?? pickWeightedReviewItem(reviewScope, freeTargets);

  let raw;
  if (state.settings.difficulty === 1) {
    if (!isRandomPos) {
      const wantedTargets = reviewChord || isAnswerSelectionDraw() ? [pickTargetChord()] : freeTargets;
      const fitting = l1Patterns.filter(p => wantedTargets.includes(p[3]));
      const patternPool = fitting.length ? fitting : l1Patterns;
      raw = pickWeightedReviewItem(reviewScope, patternPool, p => p[3]);
    } else {
      const wantedChord = pickTargetChord();
      const matches = l1RandomPool.filter(p =>
        p[targetIndex] === wantedChord && (targetIndex > 0 || p.slice(1).includes(tonic))
      );
      raw = matches.length
        ? matches[Math.floor(Math.random() * matches.length)]
        : l1RandomPool[Math.floor(Math.random() * l1RandomPool.length)];
    }
  } else if (!isRandomPos) {
    raw = [tonic, ...Array.from({ length: 2 }, () => available[Math.floor(Math.random() * available.length)]), pickTargetChord()];
  } else {
    raw = Array.from({ length: 4 }, () => available[Math.floor(Math.random() * available.length)]);
    raw[targetIndex] = pickTargetChord();
    if (targetIndex > 0) {
      raw[0] = tonic;
    } else if (![1, 2, 3].some(i => raw[i] === tonic)) {
      // Wenn Takt 1 gesucht ist, sorgt mindestens eine sichtbare Tonika in Takt 2–4 für klaren Kontext
      raw[1 + Math.floor(Math.random() * 3)] = tonic;
    }
  }

  state.currentExercise = buildCadenceExercise({
    raw,
    rootMidi,
    keyCode: state.currentKey,
    isMinor,
    targetIndex,
    choices: isAnswerSelectionDraw() ? targetPool : available
  });
}

/**
 * Kadenz-Stufe 5 (B6): idiomatische Folge mit Umkehrungen (I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶, V⁶₅ …) im
 * vierstimmigen Satz mit geführtem Bass. Gesucht ist Akkord samt Stellung an Takt 4 bzw. zufälligem Takt.
 */
function generateCadenceInversionExercise(rootMidi, tonality = "major") {
  const isMinor = tonality === "minor";
  const available = getCadencePoolForLevel(5, isMinor);
  const isRandomPos = state.settings.cadencePos === "random";
  const reviewScope = isMinor ? "cadence-minor" : "cadence";
  const lastTargetKey = getLastTargetKeyForType("cadence");
  const toMajor = key => CADENCE_INVERSION_POOLS.major[CADENCE_INVERSION_POOLS.minor.indexOf(key)] || key;
  // Ein Quartsextvorhalt ohne nachfolgende Dominante wäre unidiomatisch: nicht als Schlussakkord gesucht
  const isSuspension = k => toMajor(k) === "I64";
  const choices = limitAnswerPool(isRandomPos ? available : available.filter(k => !isSuspension(k)));
  // Nicht jeder Akkord kann in jedem Takt stehen. Bei eigener Auswahl wird deshalb nur ein Takt gesucht, der zu allen
  // gewählten passt, sonst verriete er die Antwort. Takt 1 passt immer.
  const positions = [0, 1, 2, 3].filter(index => !isAnswerSelectionDraw()
    || choices.every(k => listCadenceInversionPatterns(toMajor(k), index).length));
  const targetIndex = isRandomPos ? positions[Math.floor(Math.random() * positions.length)] : 3;
  const targetPool = choices.filter(k => !(targetIndex === 3 && isSuspension(k)));
  const targetKey = pickTargetKeyWithSessionReview(reviewScope, targetPool, lastTargetKey) ?? targetPool[0];
  let patterns = listCadenceInversionPatterns(toMajor(targetKey), targetIndex);
  if (!patterns.length) patterns = listCadenceInversionPatterns("V", 3);
  const pattern = patterns[Math.floor(Math.random() * patterns.length)];
  const raw = isMinor ? pattern.map(toMinorCadenceKey) : pattern;
  const voiced = voiceCadenceProgression(raw, rootMidi);
  const bars = raw.map((degKey, i) => buildCadenceBarFromVoicing(degKey, voiced[i]));

  state.currentExercise = {
    type: "cadence",
    tonality: isMinor ? "minor" : "major",
    keyName: getKeyDisplayName(state.currentKey, isMinor ? "minor" : "major"),
    targetIndex,
    targetItem: bars[targetIndex],
    bars,
    choices: isAnswerSelectionDraw() ? choices : available,
    reviewScope,
    reviewKey: bars[targetIndex].key,
    cadenceLevel: 5,
    rootMidi,
    voiceLed: true
  };
}

// ---------- B6: Schlussarten ----------
// Vorlagen in Dur-Schlüsseln; das letzte Akkordpaar bestimmt eindeutig die Schlussart.
// basic = Grundstellung (ab Stufe 1), seventh = mit V7 (ab Stufe 2), inv = Umkehrungen & Quartsextvorhalt (Stufe 4).
const CADENCE_ENDING_TEMPLATES = Object.freeze({
  authentic: Object.freeze({
    basic: [["I", "IV", "V", "I"], ["I", "ii", "V", "I"], ["I", "vi", "V", "I"]],
    seventh: [["I", "IV", "V7", "I"], ["I", "ii", "V7", "I"], ["I", "vi", "V7", "I"]],
    inv: [["IV", "I64", "V", "I"], ["ii6", "I64", "V7", "I"], ["I", "ii65", "V7", "I"], ["I6", "IV", "V7", "I"], ["I", "ii6", "V", "I"], ["ii65", "I64", "V", "I"]]
  }),
  half: Object.freeze({
    basic: [["I", "IV", "I", "V"], ["I", "vi", "IV", "V"], ["I", "IV", "ii", "V"], ["I", "vi", "ii", "V"]],
    seventh: [],
    inv: [["I", "IV", "I64", "V"], ["I", "ii6", "I64", "V"], ["I6", "ii65", "I64", "V"], ["I", "V6", "I", "V"], ["I", "vi", "ii6", "V"]]
  }),
  deceptive: Object.freeze({
    basic: [["I", "IV", "V", "vi"], ["I", "ii", "V", "vi"]],
    seventh: [["I", "IV", "V7", "vi"], ["I", "ii", "V7", "vi"]],
    inv: [["IV", "I64", "V", "vi"], ["ii6", "I64", "V7", "vi"], ["I", "ii65", "V7", "vi"], ["I6", "IV", "V", "vi"]]
  }),
  plagal: Object.freeze({
    basic: [["I", "V", "IV", "I"], ["I", "vi", "IV", "I"], ["I", "iii", "IV", "I"]],
    seventh: [],
    inv: [["I", "I6", "IV", "I"], ["I6", "vi", "IV", "I"], ["I", "IV", "iv", "I"]]
  })
});

const CADENCE_ENDING_LEVEL_KEYS = Object.freeze({
  1: Object.freeze(["authentic", "half"]),
  2: Object.freeze(["authentic", "half", "deceptive"]),
  3: Object.freeze(["authentic", "half", "deceptive", "plagal"]),
  4: Object.freeze(["authentic", "half", "deceptive", "plagal"])
});

// Die letzten beiden Takte werden verdeckt; Takt 1–2 bleiben als Kontext sichtbar
const CADENCE_ENDING_HIDDEN_INDICES = Object.freeze([2, 3]);

function getCadenceEndingLevel(settings = state.settings) {
  const lvl = parseInt(settings?.cadenceEndingDifficulty, 10);
  return CADENCE_ENDING_LEVEL_KEYS[lvl] ? lvl : 1;
}

function getCadenceEndingPoolForLevel(level) {
  return [...(CADENCE_ENDING_LEVEL_KEYS[level] || CADENCE_ENDING_LEVEL_KEYS[1])];
}

/** Erkennt die Schlussart einer 4er-Folge allein am letzten Akkordpaar (Dur- oder Moll-Schlüssel) */
function classifyCadenceEnding(degKeys) {
  const keys = Array.isArray(degKeys) ? degKeys : [];
  const last = keys[keys.length - 1];
  const prev = keys[keys.length - 2];
  const isDom = k => k === "V" || k === "V7";
  const isTonic = k => k === "I" || k === "i";
  if (last === "V") return "half";
  if (isDom(prev) && isTonic(last)) return "authentic";
  if (isDom(prev) && (last === "vi" || last === "VI")) return "deceptive";
  if ((prev === "IV" || prev === "iv") && isTonic(last)) return "plagal";
  return null;
}

/** Vorlagen einer Schlussart für Stufe und Tongeschlecht (Moll: Dur-Dominante, ii → ii°⁶, Duplikate entfernt) */
function getCadenceEndingPatterns(endingKey, level, tonality = "major") {
  const tpl = CADENCE_ENDING_TEMPLATES[endingKey];
  if (!tpl) return [];
  let list = [...tpl.basic];
  if (level >= 2) list = list.concat(tpl.seventh);
  if (level >= 4) list = list.concat(tpl.inv);
  const mapped = tonality === "minor" ? list.map(p => p.map(toMinorCadenceKey)) : list.map(p => [...p]);
  const seen = new Set();
  return mapped.filter(p => {
    if (p.some((k, i) => i > 0 && k === p[i - 1])) return false;
    // In Moll klänge der Rückschritt V → iv (Leitton abwärts, übermäßige Sekunde) nicht idiomatisch
    if (tonality === "minor" && p.some((k, i) => i > 0 && k === "iv" && (p[i - 1] === "V" || p[i - 1] === "V7"))) return false;
    const id = p.join("|");
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

/**
 * Hörvergleich nach einem Fehler: dieselben Kontext-Takte 1–2 mit dem Schluss der gewählten Schlussart.
 * Bevorzugt eine Vorlage derselben Stufe mit gleichem Anfang, sonst ein kanonisches Schlusspaar.
 */
function buildCadenceEndingAlternativeKeys(ex, endingKey) {
  const keys = Array.isArray(ex?.degreeKeys) ? ex.degreeKeys : [];
  if (keys.length !== 4 || !CADENCE_ENDING_TEMPLATES[endingKey]) return null;
  if (classifyCadenceEnding(keys) === endingKey) return [...keys];
  const tonality = ex.tonality === "minor" ? "minor" : "major";
  const level = Number(ex.endingLevel) || 4;
  const same = getCadenceEndingPatterns(endingKey, Math.max(level, 2), tonality)
    .find(p => p[0] === keys[0] && p[1] === keys[1]);
  if (same) return same;
  const m = k => (tonality === "minor" ? toMinorCadenceKey(k) : k);
  const pairs = {
    authentic: [["V", "I"], ["V7", "I"]],
    half: [["IV", "V"], ["ii", "V"], ["I", "V"]],
    deceptive: [["V", "vi"], ["V7", "vi"]],
    plagal: [["IV", "I"], ["iv", "I"]]
  }[endingKey].map(pair => pair.map(m));
  const pair = pairs.find(p => p[0] !== keys[1]) || pairs[0];
  return [keys[0], keys[1], ...pair];
}

/**
 * Schlussarten (B6): vier Takte im vierstimmigen Satz, Takt 3–4 verdeckt. Gesucht ist die Art des Schlusses.
 * Stufe 1 Ganz-/Halbschluss, 2 + Trugschluss, 3 + Plagalschluss, 4 alle mit Umkehrungen & Quartsextvorhalt.
 */
function generateCadenceEndingExercise(rootMidi, tonality = "major") {
  const isMinor = tonality === "minor";
  const level = getCadenceEndingLevel();
  const available = limitAnswerPool(getCadenceEndingPoolForLevel(level));
  const reviewScope = isMinor ? "cadence-endings-minor" : "cadence-endings";
  const lastTargetKey = getLastTargetKeyForType("cadence-ending");
  const endingKey = pickTargetKeyWithSessionReview(reviewScope, available, lastTargetKey) ?? available[0];
  const patterns = getCadenceEndingPatterns(endingKey, level, tonality);
  // Auf Stufe 4 kommen Umkehrungs-Vorlagen bevorzugt dran, damit die Stufe hält, was sie verspricht
  const invPatterns = level >= 4
    ? patterns.filter(p => p.some(k => HARMONIC_DATA.degrees[k]?.upper))
    : [];
  const source = invPatterns.length && Math.random() < 0.65 ? invPatterns : patterns;
  const raw = source[Math.floor(Math.random() * source.length)];
  const voiced = voiceCadenceProgression(raw, rootMidi);
  const bars = raw.map((degKey, i) => buildCadenceBarFromVoicing(degKey, voiced[i]));
  const def = getLocalizedCadenceEndingDef(endingKey, tonality);

  state.currentExercise = {
    type: "cadence-ending",
    tonality: isMinor ? "minor" : "major",
    keyName: getKeyDisplayName(state.currentKey, isMinor ? "minor" : "major"),
    targetIndex: CADENCE_ENDING_HIDDEN_INDICES[0],
    hiddenIndices: [...CADENCE_ENDING_HIDDEN_INDICES],
    targetItem: { ...def, notes: bars[3].notes, bass: bars[3].bass },
    bars,
    degreeKeys: [...raw],
    choices: available,
    reviewScope,
    reviewKey: endingKey,
    endingLevel: level,
    rootMidi,
    voiceLed: true
  };
}

let lastMelodicRootMidi = null;

/** Stammbuchstabe des zweiten Tons. Die Zahl im Intervall zählt die Stammtöne mit: kleine Terz über As ist Ces, nicht H. */
function getIntervalTargetLetter(key, rootMidi, rootLetter, directionSign = 1) {
  const letterFor = number => normalizeLetter(rootLetter + directionSign * (number - 1));
  if (key !== "TT") return letterFor(Number(key.slice(1)));
  // Der Tritonus ist übermäßige Quarte oder verminderte Quinte, hier steht die leichter lesbare
  const targetMidi = rootMidi + directionSign * HARMONIC_DATA.intervals.TT.semitones;
  return getSpellingEffort(targetMidi, letterFor(5)) < getSpellingEffort(targetMidi, letterFor(4)) ? letterFor(5) : letterFor(4);
}

/** Stammbuchstabe des Ausgangstons, passend zu allen Intervallen der Auswahl. Nur nach dem gesuchten gewählt, verriete er die Antwort. */
function pickIntervalRootLetter(rootMidi, keys, directionSign = 1) {
  return pickRootLetter(rootMidi, letter => keys.reduce((sum, key) => sum + getSpellingEffort(
    rootMidi + directionSign * HARMONIC_DATA.intervals[key].semitones,
    getIntervalTargetLetter(key, rootMidi, letter, directionSign)
  ), 0));
}

/** stage: Ausgangstöne nach getAutoRootStage, ohne Angabe alle zwölf */
function getMelodicRootMidis(isDown, stage = AUTO_ROOT_STAGE_ALL) {
  // Sinnvoller mittlerer Tonraum (auf dem Handy & im Ensemble klar hörbar, max. None innerhalb E3–Fis5):
  // Aufwärts: F3 (53) – E4 (64), Abwärts: Fis4 (66) – F5 (77)
  const minMidi = isDown ? 66 : 53;
  const all = Array.from({ length: 12 }, (_, i) => minMidi + i);
  if (stage === AUTO_ROOT_STAGE_ALL) return all;
  const pcs = stage === AUTO_ROOT_STAGE_ONLY_C ? [0] : AUTO_ROOT_NEAR_KEYS.map(key => HARMONIC_DATA.roots[key].midi % 12);
  return all.filter(midi => pcs.includes(midi % 12));
}

function pickMelodicRootMidi(isDown, midis = getMelodicRootMidis(isDown)) {
  const candidates = midis.filter(midi => midi !== lastMelodicRootMidi);
  const picked = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : midis[0];
  lastMelodicRootMidi = picked;
  return picked;
}

function getMelodicIntervalTiming(bpm = state.activeBpm) {
  const safeBpm = Math.max(40, Math.min(220, Number(bpm) || 90));
  const beatSec = 60 / safeBpm;
  const stepMs = Math.round(beatSec * 1000);
  const note1DurSec = Math.max(0.24, beatSec * 1.05);
  const note2DurSec = Math.max(0.32, beatSec * 1.28);
  const cycleMs = Math.round(beatSec * 2.55 * 1000);
  return { beatSec, stepMs, note1DurSec, note2DurSec, cycleMs };
}

/**
 * Tempoabhängige Dauern & Pausen für „erst nacheinander, dann zusammen“:
 * Ton 1 → Ton 2 (melodisch) → deutliche Atempause → beide Töne gleichzeitig (harmonisch).
 */
function getMelodicThenHarmonicIntervalTiming(bpm = state.activeBpm) {
  const { beatSec, stepMs, note1DurSec } = getMelodicIntervalTiming(bpm);
  const note2DurSec = Math.max(0.30, beatSec * 1.1);
  const pauseMs = Math.max(180, Math.round(beatSec * 0.35 * 1000));
  const harmonicDelayMs = stepMs + Math.round(note2DurSec * 1000) + pauseMs;
  const harmonicDurSec = Math.max(0.75, Math.min(1.85, beatSec * 1.55));
  const tailMs = Math.max(220, Math.round(beatSec * 0.45 * 1000));
  const cycleMs = harmonicDelayMs + Math.round(harmonicDurSec * 1000) + tailMs;
  return { beatSec, stepMs, note1DurSec, note2DurSec, pauseMs, harmonicDelayMs, harmonicDurSec, cycleMs };
}

function getDroneIntervalTiming(bpm = state.activeBpm) {
  const safeBpm = Math.max(40, Math.min(220, Number(bpm) || 90));
  const beatSec = 60 / safeBpm;
  const delayMs = Math.max(680, Math.min(1850, Math.round(beatSec * 1.75 * 1000)));
  const pianoDurSec = Math.max(0.85, Math.min(2.2, beatSec * 2.15));
  const padDurSec = Math.max(2.0, Number((delayMs / 1000 + pianoDurSec * 0.92).toFixed(2)));
  const cycleMs = Math.round(padDurSec * 1000 + 380);
  return { beatSec, delayMs, pianoDurSec, padDurSec, cycleMs };
}

/**
 * Berechnet kompakte, musikalisch gebundene Schrittabstände und Kadenzdauern
 * (~1,5–2 Schläge je Stufe mit längerem Schlussakkord, skaliert über BPM & Taktart).
 */
function getCadenceStepTiming(bpm = state.activeBpm, timeSig = state.activeTimeSig) {
  const safeBpm = Math.max(40, Math.min(220, Number(bpm) || CADENCE_DEFAULT_BPM));
  const beatSec = 60 / safeBpm;
  let stepBeats = 1.8;
  let finalHoldBeats = 2.4;
  if (timeSig === "3/4" || timeSig === "6/8") {
    stepBeats = 1.5;
    finalHoldBeats = 2.1;
  } else if (timeSig === "odd") {
    stepBeats = 2.0;
    finalHoldBeats = 2.6;
  }
  const stepSec = stepBeats * beatSec;
  const stepMs = Math.round(stepSec * 1000);
  const finalHoldSec = finalHoldBeats * beatSec;
  const finalHoldMs = Math.round(finalHoldSec * 1000);
  const stepDurSec = Math.max(0.34, stepSec * 1.06);
  const finalDurSec = Math.max(0.62, finalHoldSec * 0.98);
  return { beatSec, stepBeats, finalHoldBeats, stepMs, finalHoldMs, stepDurSec, finalDurSec };
}

const INTERVAL_SCALE_PRESETS = {
  ionian:     { id: "ionian",     pool: ["P1", "M2", "M3", "P4", "P5", "M6", "M7", "P8"], triad: ["P1", "M3", "P5", "P8"] },
  aeolian:    { id: "aeolian",    pool: ["P1", "M2", "m3", "P4", "P5", "m6", "m7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  harm_minor: { id: "harm_minor", pool: ["P1", "M2", "m3", "P4", "P5", "m6", "M7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  mel_minor:  { id: "mel_minor",  pool: ["P1", "M2", "m3", "P4", "P5", "M6", "M7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  dorian:     { id: "dorian",     pool: ["P1", "M2", "m3", "P4", "P5", "M6", "m7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  phrygian:   { id: "phrygian",   pool: ["P1", "m2", "m3", "P4", "P5", "m6", "m7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  lydian:     { id: "lydian",     pool: ["P1", "M2", "M3", "TT", "P5", "M6", "M7", "P8"], triad: ["P1", "M3", "P5", "P8"] },
  mixolydian: { id: "mixolydian", pool: ["P1", "M2", "M3", "P4", "P5", "M6", "m7", "P8"], triad: ["P1", "M3", "P5", "P8"] },
  locrian:    { id: "locrian",    pool: ["P1", "m2", "m3", "P4", "TT", "m6", "m7", "P8"], triad: ["P1", "m3", "TT", "P8"] },
  chromatic:  { id: "chromatic",  pool: ["P1", "m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6", "m7", "M7", "P8", "m9", "M9"], triad: ["P1", "m3", "M3", "P5", "P8"] }
};

function getLocalizedIntervalCustomScaleLabel(scaleId = state?.settings?.intervalCustomScale || "ionian") {
  const map = {
    ionian:     tr("Dur (Ionisch)", "Major (Ionian)"),
    aeolian:    tr("Natürlich Moll", "Natural Minor"),
    harm_minor: tr("Harmonisch Moll", "Harmonic Minor"),
    mel_minor:  tr("Melodisch Moll", "Melodic Minor"),
    dorian:     tr("Dorisch", "Dorian"),
    phrygian:   tr("Phrygisch", "Phrygian"),
    lydian:     tr("Lydisch", "Lydian"),
    mixolydian: tr("Mixolydisch", "Mixolydian"),
    locrian:    tr("Lokrisch", "Locrian"),
    chromatic:  tr("Chromatisch", "Chromatic")
  };
  return map[scaleId] || map.ionian;
}

function getLocalizedIntervalCustomScopeLabel(scope = state?.settings?.intervalCustomScope || "full") {
  const map = {
    triad: tr("Einsteiger (1/3/5/8)", "Beginner (1/3/5/8)"),
    lower: tr("Untere Hälfte (1–4)", "Lower Half (1–4)"),
    upper: tr("Obere Hälfte (5–8)", "Upper Half (5–8)"),
    full:  tr("Ganze Tonleiter (1–8)", "Full Scale (1–8)")
  };
  return map[scope] || map.full;
}

// Eigenes Intervall-Training: 2–8 aktive Intervalle; Dezimen gibt es nur hier, nicht in den festen Stufen
const INTERVAL_CUSTOM_MIN_POOL = 2;
const INTERVAL_CUSTOM_MAX_POOL = 8;
const INTERVAL_CUSTOM_ONLY_KEYS = new Set(["m10", "M10"]);

/** Intervalle der festen Stufen (Prime bis große None, ohne die Dezimen des eigenen Trainings). */
function getStandardIntervalKeys() {
  return Object.keys(HARMONIC_DATA.intervals).filter(k => !INTERVAL_CUSTOM_ONLY_KEYS.has(k));
}

function isValidIntervalCustomPoolSize(n) {
  return n >= INTERVAL_CUSTOM_MIN_POOL && n <= INTERVAL_CUSTOM_MAX_POOL;
}

/** Wählbare Umfänge je Tonleiter: Chromatisch hätte als „ganze Tonleiter“ mehr als 8 Intervalle. */
function getIntervalCustomScopeIds(scaleId = "ionian") {
  return scaleId === "chromatic" ? ["triad", "lower", "upper"] : ["triad", "lower", "upper", "full"];
}

function getEffectiveIntervalCustomScope(scaleId = "ionian", scope = "full") {
  const ids = getIntervalCustomScopeIds(scaleId);
  if (ids.includes(scope)) return scope;
  return ids.includes("full") ? "full" : "lower";
}

/** Abwärts zählt der obere Grundton: Dieselben Tonleitertöne bilden dort andere Intervalle (C–E aufwärts, c–E abwärts). */
function getDescendingScalePool(pool) {
  const semitones = new Set(pool.map(key => 12 - HARMONIC_DATA.intervals[key].semitones));
  return getStandardIntervalKeys().filter(key => semitones.has(HARMONIC_DATA.intervals[key].semitones));
}

function getIntervalCustomDefaultPool(scaleId = "ionian", rawScope = "full", mode = null) {
  const preset = INTERVAL_SCALE_PRESETS[scaleId] || INTERVAL_SCALE_PRESETS.ionian;
  if (mode === "interval-melodic-down" && preset.id !== "chromatic") {
    return getDescendingScalePool(getIntervalCustomDefaultPool(scaleId, rawScope));
  }
  const scope = getEffectiveIntervalCustomScope(preset.id, rawScope);
  if (scope === "triad") return [...preset.triad];
  if (scope === "lower") {
    return preset.id === "chromatic"
      ? ["P1", "m2", "M2", "m3", "M3", "P4", "TT"]
      : preset.pool.slice(0, 4);
  }
  if (scope === "upper") {
    return preset.id === "chromatic"
      ? ["P5", "m6", "M6", "m7", "M7", "P8", "m9", "M9"]
      : preset.pool.slice(4, 8);
  }
  return [...preset.pool];
}

/** Selbst angetippte Intervalle, null = Vorgabe aus Tonleiter und Umfang. */
function getManualIntervalCustomPool() {
  const custom = state?.settings?.intervalCustomPool;
  if (!Array.isArray(custom)) return null;
  const valid = Object.keys(HARMONIC_DATA.intervals).filter(k => custom.includes(k));
  return isValidIntervalCustomPoolSize(valid.length) ? valid : null;
}

function getActiveIntervalCustomPool(mode = null) {
  return getManualIntervalCustomPool() || getIntervalCustomDefaultPool(
    state?.settings?.intervalCustomScale || "ionian",
    state?.settings?.intervalCustomScope || "full",
    mode
  );
}

/** Liegen alle Zieltöne in der gewählten Tonleiter? Sonst darf ihr Name nicht bei der Aufgabe stehen. */
function isIntervalCustomPoolInScale(mode = null) {
  const preset = INTERVAL_SCALE_PRESETS[state?.settings?.intervalCustomScale] || INTERVAL_SCALE_PRESETS.ionian;
  if (preset.id === "chromatic") return true;
  const semitones = key => HARMONIC_DATA.intervals[key].semitones;
  const scalePcs = new Set(preset.pool.map(key => semitones(key) % 12));
  const sign = mode === "interval-melodic-down" ? -1 : 1;
  return getActiveIntervalCustomPool(mode).every(key => scalePcs.has(normalizePitchClass(sign * semitones(key))));
}

function getIntervalCustomScaleDisplay(mode = null) {
  return isIntervalCustomPoolInScale(mode) ? getLocalizedIntervalCustomScaleLabel() : tr("Eigene Auswahl", "Custom selection");
}

/** Welche Intervalle abwärts an die Stelle der angezeigten treten, "" wenn es dieselben sind (eigene Auswahl, Chromatisch). */
function getIntervalCustomDownHint(formatKey = key => getLocalizedIntervalDef(key).short) {
  const down = getActiveIntervalCustomPool("interval-melodic-down");
  const up = getActiveIntervalCustomPool();
  if (down.length === up.length && down.every(key => up.includes(key))) return "";
  return tf("Abwärts vom Grundton sind es andere Intervalle: {list}", "Going down from the root, they are different intervals: {list}", {
    list: down.map(formatKey).join(" • ")
  });
}

/** Stammbuchstabe des selbst gewählten Grundtons. Er hängt nur von der Tonleiter ab: cis- statt des-Moll, gis- statt as-Phrygisch. */
function getIntervalCustomRootLetter(pc) {
  const { id, pool } = INTERVAL_SCALE_PRESETS[state?.settings?.intervalCustomScale] || INTERVAL_SCALE_PRESETS.ionian;
  const minorKey = ["harm_minor", "mel_minor"].includes(id) ? INTERVAL_SCALE_PRESETS.aeolian.pool : []; // auch sie: cis- statt des-Moll
  return pickIntervalRootLetter(MODES_ROOT_MIDI_BY_PC[pc], [...pool, ...minorKey]);
}

function getIntervalCustomRootLabel(rootSetting = state?.settings?.intervalCustomRoot ?? "random") {
  const v = String(rootSetting ?? "random");
  if (/^(?:[0-9]|1[01])$/.test(v)) {
    return spellMidiOnLetter(MODES_ROOT_MIDI_BY_PC[Number(v)], getIntervalCustomRootLetter(Number(v)), false);
  }
  return tr("Zufall", "Random");
}

function getIntervalCustomBadgeLabel(mode = null) {
  return `${getIntervalCustomRootLabel()} • ${getIntervalCustomScaleDisplay(mode)}`;
}

function getIntervalCustomSummaryLabel(mode = null) {
  return `${getIntervalCustomScaleDisplay(mode)} (${getIntervalCustomRootLabel()})`;
}

/** Intervall-Auswahl je Stufe (gemeinsam für Intervall-Übungen und „Intervalle treffen“), im eigenen Training je Richtung. */
function getIntervalPoolForLevel(lvl, mode = null) {
  if (lvl === 2) return ["P1", "M2", "M3", "P4"];
  if (lvl === 3) return ["P5", "M6", "M7", "P8"];
  if (lvl === 4) return ["P1", "M2", "M3", "P4", "P5", "M6", "M7", "P8"];
  if (lvl === 5) return getStandardIntervalKeys();
  if (lvl === 6) return ["P1", "m3", "P5", "P8"];
  if (lvl === 7) return ["P1", "M2", "m3", "P4"];
  if (lvl === 8) return ["P5", "m6", "m7", "P8"];
  if (lvl === 9) return ["P1", "M2", "m3", "P4", "P5", "m6", "m7", "P8"];
  if (lvl === 10) return getActiveIntervalCustomPool(mode);
  if (typeof INTERVAL_RANGE_LEVEL_POOLS === "object" && Object.prototype.hasOwnProperty.call(INTERVAL_RANGE_LEVEL_POOLS, lvl)) {
    return [...INTERVAL_RANGE_LEVEL_POOLS[lvl]];
  }
  return ["P1", "M3", "P5", "P8"];
}

/** Prüfungsstufen mit eigener Intervall-Auswahl (Hören und Spielen), sonst null. */
function getExamIntervalPool() {
  const pool = state.exam?.active ? state.exam.fixedIntervalPool : null;
  return Array.isArray(pool) && pool.length >= 2 ? [...pool] : null;
}

/** Intervall-Aufgabe aus fester Antwort und festem Ausgangston. Auch die Einführung baut ihr Beispiel damit. */
function buildIntervalExercise({ intervalMode, pool, chosenKey, effectiveRootMidi, refLetter: chosenRefLetter = null, playHarmonicAfter = false }) {
  const targetDef = getLocalizedIntervalDef(chosenKey);
  const isMelodicDown = intervalMode === "interval-melodic-down";
  const isMelodic = isMelodicDown || intervalMode === "interval-melodic";
  const isDrone = intervalMode === "interval-drone";
  const directionSign = isMelodicDown ? -1 : 1;
  const targetMidi = effectiveRootMidi + directionSign * targetDef.semitones;

  const refNoteName = midiToNote(effectiveRootMidi);
  const targetNoteName = midiToNote(targetMidi);
  const padLowNoteName = midiToNote(effectiveRootMidi - 12);
  const padNotes = [padLowNoteName, refNoteName];

  const refLetter = chosenRefLetter ?? pickIntervalRootLetter(effectiveRootMidi, pool, directionSign);
  const targetLetter = getIntervalTargetLetter(chosenKey, effectiveRootMidi, refLetter, directionSign);
  const refDisplayNote = spellMidiOnLetter(effectiveRootMidi, refLetter, true);
  const targetDisplayNote = spellMidiOnLetter(targetMidi, targetLetter, true);

  let bars = [];
  let targetIdx = 0;

  if (isMelodic) {
    bars = [
      {
        symbol: refDisplayNote,
        label: isMelodicDown ? tr("Ausgangston (Hoch)", "Starting Note (High)") : tr("Ausgangston (Ton 1)", "Starting Note (Note 1)"),
        short: tr("Ausgangston", "Starting Note"),
        notes: [refNoteName],
        bass: null
      },
      {
        symbol: targetDisplayNote,
        label: targetDef.label,
        short: targetDef.short,
        notes: [targetNoteName],
        bass: null,
        key: chosenKey
      }
    ];
    targetIdx = 1;
  } else if (isDrone) {
    bars = [
      {
        symbol: refDisplayNote,
        label: tr("Grundton (Streicher-Fläche)", "Root (Strings Pad)"),
        short: tr("Streicher-Fläche", "Strings Pad"),
        notes: padNotes,
        bass: null
      },
      {
        symbol: targetDisplayNote,
        label: targetDef.label,
        short: targetDef.short,
        notes: [targetNoteName],
        bass: null,
        key: chosenKey
      }
    ];
    targetIdx = 1;
  } else {
    bars = [
      { symbol: `${refDisplayNote} + ${targetDisplayNote}`, label: targetDef.label, short: targetDef.short, notes: [refNoteName, targetNoteName], bass: null, key: chosenKey }
    ];
    targetIdx = 0;
  }

  return {
    type: intervalMode,
    effectiveRootMidi: effectiveRootMidi,
    targetMidi: targetMidi,
    refLetter,
    targetLetter,
    isMelodic: isMelodic,
    isMelodicDown: isMelodicDown,
    playHarmonicAfter: playHarmonicAfter,
    isDrone: isDrone,
    padNotes: padNotes,
    keyName: `${tr("Ausgangston", "Starting note")} ${refDisplayNote.replace(/[0-9]/g, "")}`,
    targetIndex: targetIdx,
    targetItem: {
      ...targetDef,
      key: chosenKey,
      rootMidi: effectiveRootMidi,
      directionSign: directionSign,
      refNote: refNoteName,
      targetNote: targetNoteName,
      padNotes: padNotes,
      displayMain: bars[targetIdx].symbol,
      notes: [refNoteName, targetNoteName]
    },
    bars: bars,
    choices: pool,
    reviewScope: intervalMode,
    reviewKey: chosenKey
  };
}

function generateIntervalExercise(rootMidi, intervalMode) {
  const lvl = parseInt(state.settings.intervalDifficulty, 10) || 1;
  const pool = limitAnswerPool(getExamIntervalPool() || getIntervalPoolForLevel(lvl, intervalMode));

  const chosenKey = pickTargetKeyWithSessionReview(intervalMode, pool, getLastTargetKeyForType(intervalMode));
  const isMelodicDown = intervalMode === "interval-melodic-down";
  const isMelodic = isMelodicDown || intervalMode === "interval-melodic";
  const isDrone = intervalMode === "interval-drone";
  const isExplorer = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  const playHarmonicAfter = Boolean(isMelodic && state.settings.intervalMelodicThenHarmonic && !isExplorer);

  let effectiveRootMidi = rootMidi;
  if (isMelodic) effectiveRootMidi = pickMelodicRootMidi(isMelodicDown, getMelodicRootMidis(isMelodicDown, getMelodicTaskRootStage(lvl)));
  else if (isDrone) effectiveRootMidi = pickMelodicRootMidi(false);
  let refLetter = null;
  if (lvl === 10 && (!state.exam?.active || state.exam?.useCustomIntervalRoot)) {
    const customRoot = String(state.settings.intervalCustomRoot ?? "random");
    if (/^(?:[0-9]|1[01])$/.test(customRoot)) {
      const baseMidi = MODES_ROOT_MIDI_BY_PC[Number(customRoot)] || 60;
      effectiveRootMidi = isMelodicDown && baseMidi < 64 ? baseMidi + 12 : baseMidi;
      refLetter = getIntervalCustomRootLetter(Number(customRoot)); // selbst gewählt: heißt wie in der Auswahl
    } else if (!isMelodic && !isDrone) {
      effectiveRootMidi = MODES_ROOT_MIDI_BY_PC[Math.floor(Math.random() * 12)];
    }
  }
  state.currentExercise = buildIntervalExercise({ intervalMode, pool, chosenKey, effectiveRootMidi, refLetter, playHarmonicAfter });
}

// ---------- „… treffen“: Aufgaben zum Nachsingen (Auswertung per Mikrofon in js/sing-match.js) ----------
let lastSingMatchRootMidi = null;

function pickSingMatchRootMidi(minRoot, maxRoot) {
  let lo = Math.round(minRoot);
  let hi = Math.round(maxRoot);
  if (hi < lo) {
    const mid = Math.round((lo + hi) / 2);
    lo = mid;
    hi = mid;
  }
  const candidates = [];
  for (let m = lo; m <= hi; m++) {
    if (m !== lastSingMatchRootMidi) candidates.push(m);
  }
  const picked = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : lo;
  lastSingMatchRootMidi = picked;
  return picked;
}

function generateSingIntervalExercise() {
  const levels = SING_MATCH_MODE_CATALOG["sing-interval"].levels;
  const lvlRaw = parseInt(state.settings.singIntervalDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;
  const pool = getIntervalPoolForLevel(lvl);
  const dirSetting = state.settings.singIntervalDirection || "up";
  const isDown = dirSetting === "down" || (dirSetting === "mixed" && Math.random() < 0.5);
  const sign = isDown ? -1 : 1;

  const chosenKey = pickTargetKeyWithSessionReview("sing-interval", pool, getLastTargetKeyForType("sing-interval"));
  const def = getLocalizedIntervalDef(chosenKey);
  const semis = def.semitones;
  const [voiceLo, voiceHi] = getSingMatchVoiceSpan();
  const rootMidi = isDown
    ? pickSingMatchRootMidi(voiceLo + semis, voiceHi)
    : pickSingMatchRootMidi(voiceLo, voiceHi - semis);
  const targetMidi = rootMidi + sign * semis;

  const rootPc = ((rootMidi % 12) + 12) % 12;
  // Das Intervall steht wie bei „Intervalle spielen“ in der Aufgabe, der Ausgangston richtet sich nach ihm
  const refLetter = pickIntervalRootLetter(rootMidi, [chosenKey], sign);
  const targetLetter = getIntervalTargetLetter(chosenKey, rootMidi, refLetter, sign);
  const refDisplay = spellMidiOnLetter(rootMidi, refLetter, true);
  const targetDisplay = spellMidiOnLetter(targetMidi, targetLetter, true);
  const arrow = semis ? (isDown ? "↘" : "↗") : ""; // eine Prime hat keine Richtung
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "sing-interval",
    isSingMatch: true,
    rootMidi,
    targetMidi,
    directionSign: sign,
    keyName: `${tr("Ausgangston", "Starting note")} ${refDisplay.replace(/[0-9]/g, "")}`,
    targetIndex: 1,
    targetItem: {
      ...def,
      key: chosenKey,
      rootMidi,
      targetMidi,
      directionSign: sign,
      refNote: midiToNote(rootMidi),
      targetNote: midiToNote(targetMidi),
      displayMain: targetDisplay,
      notes: [midiToNote(rootMidi), midiToNote(targetMidi)]
    },
    bars: [
      { symbol: refDisplay, label: tr("Ausgangston", "Starting Note"), short: "♪", notes: [midiToNote(rootMidi)], bass: null },
      { symbol: targetDisplay, label: def.label, short: def.short, notes: [midiToNote(targetMidi)], bass: null, key: chosenKey }
    ],
    choices: pool,
    reviewScope: "sing-interval",
    reviewKey: chosenKey,
    singTask: {
      kind: "interval",
      refMidi: rootMidi,
      targetMidi,
      refLetter,
      targetLetter,
      taskMain: `${def.short} ${arrow}`.trim(),
      taskLabel: def.label
    }
  };
}

// ---------- Phase-2 MIDI-Spielübungen ----------

let _lastMidiPlayKey = null;

/** Tonname in den Spielübungen, international mit ♯/♭ wie auf der Bildschirm-Klaviatur. */
function spellMidiPlayNote(midi, letterIdx, withOctave = true) {
  return withAccidentalSigns(spellMidiOnLetter(midi, letterIdx, withOctave));
}

/** Stammbuchstabe je Tonklasse einer Spielaufgabe, damit gespielte Töne genauso heißen wie in der Lösung. */
function getMidiTaskNoteLetters(midis, letters) {
  return Object.fromEntries(midis.map((midi, i) => [normalizePitchClass(midi), letters[i]]));
}

function generateMidiIntervalExercise() {
  const levels = MIDI_PLAY_MODE_CATALOG["midi-interval"].levels;
  const lvlRaw = parseInt(state.settings.midiIntervalDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;
  const pool = getExamIntervalPool() || getIntervalPoolForLevel(lvl);
  const dirSetting = state.settings.midiIntervalDirection || "up";
  const isDown = dirSetting === "down" || (dirSetting === "mixed" && Math.random() < 0.5);
  const sign = isDown ? -1 : 1;

  const chosenKey = pickTargetKeyWithSessionReview("midi-interval", pool, getLastTargetKeyForType("midi-interval"));
  const def = getLocalizedIntervalDef(chosenKey);
  const semis = def.semitones;
  // Bequemer Klavier-Mittelbereich: C3 (48) bis G5 (79)
  const lo = isDown ? 52 + semis : 52;
  const hi = isDown ? 74 : 74 - semis;
  const rootMidi = lo + Math.floor(Math.random() * Math.max(1, hi - lo + 1));
  const targetMidi = rootMidi + sign * semis;
  const rootPc = ((rootMidi % 12) + 12) % 12;
  // Das Intervall steht in der Aufgabe, der Ausgangston darf sich deshalb nach ihm richten (Fis–Ais, aber Ges–F)
  const rootLetter = pickIntervalRootLetter(rootMidi, [chosenKey], sign);
  const targetLetter = getIntervalTargetLetter(chosenKey, rootMidi, rootLetter, sign);
  const refDisplay = spellMidiPlayNote(rootMidi, rootLetter);
  const targetDisplay = spellMidiPlayNote(targetMidi, targetLetter);
  const arrow = semis ? (isDown ? "↘" : "↗") : ""; // eine Prime hat keine Richtung
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "midi-interval",
    isMidiPlay: true,
    level: lvl,
    rootMidi,
    targetMidi,
    directionSign: sign,
    keyName: `${tr("Ausgangston", "Starting note")} ${refDisplay}`,
    targetIndex: 1,
    targetItem: {
      ...def,
      key: chosenKey,
      rootMidi,
      targetMidi,
      refNote: midiToNote(rootMidi),
      targetNote: midiToNote(targetMidi),
      displayMain: targetDisplay,
      notes: [midiToNote(rootMidi), midiToNote(targetMidi)]
    },
    bars: [
      { symbol: refDisplay, label: tr("Ausgangston", "Starting Note"), short: "♪", notes: [midiToNote(rootMidi)], bass: null },
      { symbol: `${def.short} ${arrow}`.trim(), label: def.label, short: def.short, notes: [midiToNote(targetMidi)], bass: null, key: chosenKey }
    ],
    choices: pool,
    reviewScope: "midi-interval",
    reviewKey: chosenKey,
    midiTask: {
      kind: "interval",
      rootMidi,
      targetMidi,
      directionSign: sign,
      directionArrow: arrow,
      rootLabel: refDisplay,
      targetLabel: targetDisplay,
      noteLetters: getMidiTaskNoteLetters([rootMidi, targetMidi], [rootLetter, targetLetter]),
      intervalKey: chosenKey,
      intervalName: def.label,
      intervalShort: def.short
    }
  };
}

const MIDI_CHORD_DEFINITIONS = {
  maj:  { intervals: [0, 4, 7],     suffix: "",     labelDe: "Dur",          labelEn: "Major" },
  min:  { intervals: [0, 3, 7],     suffix: "m",    labelDe: "Moll",         labelEn: "Minor" },
  dim:  { intervals: [0, 3, 6],     suffix: "°",    labelDe: "Vermindert",   labelEn: "Diminished" },
  aug:  { intervals: [0, 4, 8],     suffix: "+",    labelDe: "Übermäßig",    labelEn: "Augmented" },
  maj7: { intervals: [0, 4, 7, 11], suffix: "maj7", labelDe: "Major 7",      labelEn: "Major 7" },
  dom7: { intervals: [0, 4, 7, 10], suffix: "7",    labelDe: "Dominant 7",   labelEn: "Dominant 7" },
  min7: { intervals: [0, 3, 7, 10], suffix: "m7",   labelDe: "Moll 7",       labelEn: "Minor 7" },
  m7b5: { intervals: [0, 3, 6, 10], suffix: "ø7",   labelDe: "Halbverm. 7",  labelEn: "Half-dim. 7" }
};

function generateMidiChordExercise() {
  const levels = MIDI_PLAY_MODE_CATALOG["midi-chord"].levels;
  const lvlRaw = parseInt(state.settings.midiChordDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;

  const easyRoots = [0, 2, 4, 5, 7, 9, 10]; // C, D, E, F, G, A, B/Bb
  const allRoots = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  let qualities = ["maj", "min"];
  let roots = easyRoots;
  let allowInversions = false;
  if (lvl === 2) {
    qualities = ["maj", "min", "dim", "aug"];
    roots = allRoots;
  } else if (lvl === 3) {
    qualities = ["maj", "min"];
    roots = easyRoots;
    allowInversions = true;
  } else if (lvl === 4) {
    qualities = ["maj7", "dom7", "min7", "m7b5"];
    roots = allRoots;
  }

  let rootPc = roots[Math.floor(Math.random() * roots.length)];
  let qKey = qualities[Math.floor(Math.random() * qualities.length)];
  let inversion = allowInversions ? Math.floor(Math.random() * 3) : 0;
  let comboKey = `${rootPc}_${qKey}_${inversion}`;
  for (let tries = 0; tries < 6 && comboKey === _lastMidiPlayKey; tries++) {
    rootPc = roots[Math.floor(Math.random() * roots.length)];
    qKey = qualities[Math.floor(Math.random() * qualities.length)];
    inversion = allowInversions ? Math.floor(Math.random() * 3) : 0;
    comboKey = `${rootPc}_${qKey}_${inversion}`;
  }
  _lastMidiPlayKey = comboKey;

  const qDef = MIDI_CHORD_DEFINITIONS[qKey] || MIDI_CHORD_DEFINITIONS.maj;
  const rootMidi = 60 + rootPc - (rootPc >= 8 ? 12 : 0); // G3 (55) bis G4 (67)
  let midis = qDef.intervals.map(semi => rootMidi + semi);
  for (let inv = 0; inv < inversion; inv++) {
    midis[0] += 12;
    midis.sort((a, b) => a - b);
  }

  // Terzschichtung: Terz, Quinte und Septime stehen je zwei Stammtöne höher, auch in Umkehrungen
  const rootLetter = pickRootLetterForTones(rootMidi, qDef.intervals, [1, 3, 5, 7]);
  const letterOf = midi => normalizeLetter(rootLetter + 2 * qDef.intervals.indexOf(normalizePitchClass(midi - rootMidi)));
  const nameOf = midi => spellMidiPlayNote(midi, letterOf(midi), false);
  const rootName = nameOf(rootMidi);
  const bassMidi = midis[0];
  const bassPc = ((bassMidi % 12) + 12) % 12;
  const bassName = nameOf(bassMidi);
  const chordSym = `${rootName}${qDef.suffix}`;
  const invLabels = [
    tr("Grundstellung", "Root Position"),
    tr("1. Umkehrung", "1st Inversion"),
    tr("2. Umkehrung", "2nd Inversion")
  ];
  const invLabel = allowInversions ? invLabels[inversion] : "";
  const chordLabel = allowInversions && inversion > 0 ? `${chordSym}/${bassName}` : chordSym;
  const toneNamesDisplay = midis.map(nameOf).join(" – ");
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "midi-chord",
    isMidiPlay: true,
    level: lvl,
    rootMidi: bassMidi,
    keyName: chordLabel,
    targetIndex: 0,
    targetItem: {
      key: comboKey,
      label: `${rootName}-${tr(qDef.labelDe, qDef.labelEn)}`,
      displayMain: chordLabel,
      notes: midis.map(m => midiToNote(m))
    },
    bars: [
      { symbol: chordLabel, label: invLabel || tr(qDef.labelDe, qDef.labelEn), short: chordSym, notes: midis.map(m => midiToNote(m)), bass: null, key: comboKey }
    ],
    choices: [],
    reviewScope: "midi-chord",
    reviewKey: qKey,
    midiTask: {
      kind: "chord",
      rootMidi: bassMidi,
      targetMidis: midis,
      qualityKey: qKey,
      chordLabel,
      inversion,
      inversionLabel: invLabel,
      inversionDesc: allowInversions ? `${invLabel} (${tr("Bass", "Bass")}: ${bassName})` : "",
      requireBassPc: allowInversions ? bassPc : null,
      expectedBassName: bassName,
      toneNamesDisplay,
      noteLetters: getMidiTaskNoteLetters(midis, midis.map(letterOf))
    }
  };
}

const MIDI_EXTRA_SCALES = {
  mel_minor:  { intervals: [0, 2, 3, 5, 7, 9, 11, 12], labelDe: "Melodisch Moll",  labelEn: "Melodic Minor" },
  pent_major: { intervals: [0, 2, 4, 7, 9, 12],        degrees: [1, 2, 3, 5, 6, 8], labelDe: "Dur-Pentatonik",  labelEn: "Major Pentatonic" },
  pent_minor: { intervals: [0, 3, 5, 7, 10, 12],       degrees: [1, 3, 4, 5, 7, 8], labelDe: "Moll-Pentatonik", labelEn: "Minor Pentatonic" }
};

function generateMidiScaleExercise() {
  const levels = MIDI_PLAY_MODE_CATALOG["midi-scale"].levels;
  const lvlRaw = parseInt(state.settings.midiScaleDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;

  let scalePool = ["ionian", "aeolian"];
  let roots = [0, 2, 4, 5, 7, 9]; // C, D, E, F, G, A
  if (lvl === 2) {
    scalePool = ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"];
    roots = [0, 2, 4, 5, 7, 9];
  } else if (lvl === 3) {
    scalePool = ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian", "harm_minor", "mel_minor", "pent_major", "pent_minor"];
    roots = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  }

  let scaleKey = scalePool[Math.floor(Math.random() * scalePool.length)];
  let rootPc = roots[Math.floor(Math.random() * roots.length)];
  let comboKey = `scale_${rootPc}_${scaleKey}`;
  for (let tries = 0; tries < 6 && comboKey === _lastMidiPlayKey; tries++) {
    scaleKey = scalePool[Math.floor(Math.random() * scalePool.length)];
    rootPc = roots[Math.floor(Math.random() * roots.length)];
    comboKey = `scale_${rootPc}_${scaleKey}`;
  }
  _lastMidiPlayKey = comboKey;

  const extra = MIDI_EXTRA_SCALES[scaleKey];
  const modeDef = extra ? null : (getLocalizedModeDef(scaleKey) || getLocalizedModeDef("ionian"));
  const intervals = extra ? [...extra.intervals] : [...modeDef.intervals];
  // baseRoman: Name ohne angehängte Stufe („Lydisch“ statt „Lydisch (4)“). Harmonisch Moll hat dort nur eine Abkürzung
  const scaleName = extra ? tr(extra.labelDe, extra.labelEn)
    : scaleKey === "harm_minor" ? tr("Harmonisch Moll", "Harmonic Minor")
    : (modeDef.baseRoman || modeDef.roman || modeDef.short || scaleKey);

  const rootMidi = 60 + rootPc - (rootPc >= 9 ? 12 : 0); // A3 (57) bis G#4 (68)
  // Jeder Schritt ein neuer Stammton. Harmonisch und melodisch Moll heißen wie ihre Tonart: gis-Moll (5 ♯), nicht as-Moll (7 ♭)
  const degrees = extra?.degrees || [1, 2, 3, 4, 5, 6, 7, 8];
  const keyIntervals = ["harm_minor", "mel_minor"].includes(scaleKey) ? MODES_TRAINING_DATA.aeolian.intervals : intervals;
  const rootLetter = pickRootLetterForTones(rootMidi, keyIntervals, degrees);
  const rootName = spellMidiPlayNote(rootMidi, rootLetter, false);
  const scaleMidis = intervals.map(semi => rootMidi + semi);
  const scaleLetters = scaleMidis.map((_, i) => normalizeLetter(rootLetter + degrees[i] - 1));
  const scaleNoteNames = scaleMidis.map((m, i) => spellMidiPlayNote(m, scaleLetters[i], false));
  const scaleTitle = formatScaleTitle(rootName, scaleName);
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "midi-scale",
    isMidiPlay: true,
    level: lvl,
    rootMidi,
    keyName: scaleTitle,
    targetIndex: 0,
    targetItem: {
      key: comboKey,
      label: scaleTitle,
      displayMain: scaleTitle,
      notes: scaleMidis.map(m => midiToNote(m))
    },
    bars: [
      { symbol: scaleTitle, label: tr("Tonleiter aufwärts", "Ascending Scale"), short: scaleName, notes: scaleMidis.map(m => midiToNote(m)), bass: null, key: comboKey }
    ],
    choices: [],
    reviewScope: "midi-scale",
    reviewKey: scaleKey,
    midiTask: {
      kind: "scale",
      rootMidi,
      rootPc,
      rootName,
      scaleKey,
      scaleName,
      scaleTitle,
      scaleIntervals: intervals,
      scaleMidis,
      scaleNoteNames,
      noteLetters: getMidiTaskNoteLetters(scaleMidis, scaleLetters),
      currentStep: 0,
      anchorMidi: null
    }
  };
}

// Stufen für „Stufen treffen“: Tonvorrat & Tongeschlecht
const SING_DEGREE_LEVELS = {
  1: { tonality: "major", keys: ["Do_low", "Mi", "Sol"] },
  2: { tonality: "major", keys: ["Do_low", "Re", "Mi", "Fa"] },
  3: { tonality: "major", keys: ["Sol", "La", "Ti", "Do_high"] },
  4: { tonality: "major", keys: null },
  5: { tonality: "minor", keys: null },
  6: { tonality: "minor", scale: "harmonic-minor", keys: null }
};

function getSingDegreeLevelConfig(level = state?.settings?.singDegreeDifficulty) {
  const lvl = parseInt(level, 10);
  return SING_DEGREE_LEVELS[lvl] || SING_DEGREE_LEVELS[1];
}

function getSingDegreeStepLabel(step, tonality) {
  return getSolfegeDisplayLabel(step?.syllable || "Do", tonality);
}

function generateSingDegreeExercise() {
  const cfg = getSingDegreeLevelConfig(getExerciseModeCurrentLevel("sing-degree"));
  const tonality = cfg.tonality;
  const steps = getSolfegeScaleSteps(tonality, cfg.scale);
  const activeSteps = cfg.keys ? steps.filter(st => cfg.keys.includes(st.key)) : steps;
  const activeKeys = activeSteps.map(st => st.key);
  const reviewScope = cfg.scale ? `sing-degree-${cfg.scale}` : tonality === "minor" ? "sing-degree-minor" : "sing-degree";
  const chosenKey = pickTargetKeyWithSessionReview(reviewScope, activeKeys, getLastTargetKeyForType("sing-degree"));
  const step = activeSteps.find(st => st.key === chosenKey) || activeSteps[0];

  // Tonika passend zur Stimmlage: Do bis obere Do muss bequem singbar sein; pro Sitzung gleiche Tonart
  const [voiceLo, voiceHi] = getSingMatchVoiceSpan();
  const maxTonic = Math.max(voiceLo, voiceHi - 12);
  let tonicMidi = Number(state.singDegreeSessionTonic);
  if (!Number.isFinite(tonicMidi) || tonicMidi < voiceLo || tonicMidi > maxTonic || state.singDegreeSessionTonality !== tonality) {
    tonicMidi = pickSingMatchRootMidi(voiceLo, maxTonic);
    state.singDegreeSessionTonic = tonicMidi;
    state.singDegreeSessionTonality = tonality;
  }
  const targetMidi = tonicMidi + step.semitones;
  const keyInfo = getWarmupKeyNameFromMidi(tonicMidi, tonality);
  state.currentKey = keyInfo.keyCode;

  // Kadenz-Lage für die Akkorde (mittlere Lage, unabhängig von der Stimmlage)
  const tonicPc = ((tonicMidi % 12) + 12) % 12;
  const cadenceRootMidi = 55 + ((tonicPc - 55 % 12 + 12) % 12);
  const degreeKeys = tonality === "minor" ? ["i", "iv", "V", "i"] : ["I", "IV", "V", "I"];
  const cadenceChords = degreeKeys.map(dk => {
    const n = buildChordNotes(cadenceRootMidi, HARMONIC_DATA.degrees[dk]);
    return { notes: n.chordNotes, bass: n.bassNote };
  });
  const stepLabel = getSingDegreeStepLabel(step, tonality);

  state.currentExercise = {
    type: "sing-degree",
    isSingMatch: true,
    rootMidi: tonicMidi,
    targetMidi,
    scale: cfg.scale,
    tonality,
    keyCode: keyInfo.keyCode,
    keyName: keyInfo.keyName,
    targetIndex: 1,
    cadenceChords,
    targetItem: {
      ...step,
      label: getLocalizedSolfegeStepLabel(step.key, step.label),
      key: step.key,
      midi: targetMidi,
      targetMidi,
      refNote: midiToNote(tonicMidi),
      targetNote: midiToNote(targetMidi),
      displayMain: stepLabel
    },
    bars: [
      { symbol: keyInfo.keyName, label: tr("Tonart", "Key"), short: `${getSolfegeDisplayLabel("Do", tonality)} = ${midiToGermanNote(tonicMidi, keyInfo.preferFlat).replace(/[0-9]/g, "")}`, notes: [midiToNote(tonicMidi)], bass: null },
      { symbol: stepLabel, label: getLocalizedSolfegeStepLabel(step.key, step.label), short: stepLabel, notes: [midiToNote(targetMidi)], bass: null, key: step.key }
    ],
    choices: activeKeys,
    reviewScope,
    reviewKey: step.key,
    singTask: {
      kind: "degree",
      refMidi: tonicMidi,
      targetMidi,
      preferFlat: keyInfo.preferFlat,
      taskMain: stepLabel,
      taskLabel: getLocalizedSolfegeStepLabel(step.key, step.label),
      scaleSteps: steps
    }
  };
}

/** Akkord-Aufgabe (Klang oder Arpeggio) aus fester Antwort. */
function buildChordExercise({ chordMode, pool, chosenKey, chordLevel, rootMidi, rootKey }) {
  const targetDef = getLocalizedChordDef(chosenKey);
  // Stufe 5: vierstimmig in enger Lage (Dreiklänge mit Grundton-Verdopplung), sonst wie bisher
  const voicing = getChordQualityVoicing(chosenKey, chordLevel);
  const chordNotes = voicing.offsets.map(s => midiToNote(rootMidi + s));
  const refNoteName = midiToNote(rootMidi);
  const notesDisplay = formatChordGermanNotes(rootMidi, voicing.offsets, rootKey, voicing.degrees);

  return {
    type: chordMode,
    offsets: voicing.offsets,
    toneDegrees: voicing.degrees,
    chordLevel,
    rootKey,
    keyName: getChordExerciseKeyName(rootMidi, rootKey),
    targetIndex: 0,
    targetItem: {
      ...targetDef,
      key: chosenKey,
      rootMidi,
      refNote: refNoteName,
      targetNote: chordNotes[1] || refNoteName,
      displayMain: notesDisplay,
      notes: chordNotes
    },
    bars: [{ symbol: notesDisplay, label: targetDef.label, short: targetDef.short, notes: chordNotes, bass: null, key: chosenKey }],
    choices: pool,
    reviewScope: chordMode,
    reviewKey: chosenKey
  };
}

function getChordExerciseKeyName(rootMidi, rootKey) {
  return `${getChordRootLabel()} ${midiToGermanNote(rootMidi, FLAT_KEYS.has(rootKey)).replace(/[0-9]/g, "")}`;
}

function generateChordExercise(rootMidi, chordMode = "interval-chords") {
  const chordLevel = state.settings.chordDifficulty || 1;
  const pool = limitAnswerPool(CHORD_LEVEL_POOLS[chordLevel] || CHORD_LEVEL_POOLS[1]);
  const chosenKey = pickTargetKeyWithSessionReview(chordMode, pool, getLastTargetKeyForType(chordMode));
  state.currentExercise = buildChordExercise({ chordMode, pool, chosenKey, chordLevel, rootMidi, rootKey: state.currentKey });
}

/** Umkehrungs-Aufgabe aus festem Akkord und fester Stellung. */
function buildChordInversionExercise({ level, choices, chosenKey, chordKey, rootMidi, rootKey }) {
  const invDef = getLocalizedChordInversionDef(chosenKey);
  const chordDef = getLocalizedChordDef(chordKey);
  // Stufen 5/6: vierstimmig in enger bzw. weiter Lage, sonst dreistimmig eng wie bisher
  const spacing = (CHORD_INVERSION_LEVELS[level] || CHORD_INVERSION_LEVELS[1]).voicing || "triad";
  const invData = buildChordVoicingForSpacing(rootMidi, chordKey, invDef.stepIndex, spacing, rootKey);
  const solvedShort = `${invData.slashTitle} • ${invDef.short}`;
  const fullLabel = `${invDef.label} • ${invData.slashTitle} (${chordDef.short})`;

  return {
    type: "chord-inversions",
    chordKey,
    inversionLevel: level,
    voicing: spacing,
    rootKey,
    keyName: getChordExerciseKeyName(rootMidi, rootKey),
    targetIndex: 0,
    targetItem: {
      ...invDef,
      label: fullLabel,
      key: chosenKey,
      chordKey,
      rootMidi,
      bassMidi: invData.bassMidi,
      bassNote: invData.bassNote,
      refNote: midiToNote(rootMidi),
      displayMain: invData.noteDisplay,
      slashTitle: invData.slashTitle,
      notes: invData.notes,
      midis: invData.midis,
      toneDegrees: invData.degrees
    },
    bars: [{ symbol: invData.noteDisplay, label: fullLabel, short: solvedShort, notes: invData.notes, bass: null, key: chosenKey }],
    choices,
    reviewScope: "chord-inversions",
    reviewKey: chosenKey
  };
}

function generateChordInversionExercise(rootMidi) {
  const level = state.settings.chordInversionDifficulty || 1;
  const cfg = CHORD_INVERSION_LEVELS[level] || CHORD_INVERSION_LEVELS[1];
  const chordKey = cfg.chordKeys[Math.floor(Math.random() * cfg.chordKeys.length)];
  const choices = limitAnswerPool(cfg.choices);
  const chosenKey = pickTargetKeyWithSessionReview("chord-inversions", choices, getLastTargetKeyForType("chord-inversions"));
  state.currentExercise = buildChordInversionExercise({ level, choices, chosenKey, chordKey, rootMidi, rootKey: state.currentKey });
}

/** Lokalisierte Texte einer „Typ + Stellung“-Aufgabe (auch für den Sprachwechsel). */
function buildChordTypeInversionTexts(key, rootMidi, rootKey, midis, bassMidi, degrees) {
  const item = getChordTypeInversionChoiceItem(key);
  if (!item) return null;
  const noteDisplay = formatChordMidiNoteList(midis, rootMidi, rootKey, degrees).join(" · ");
  const slashTitle = formatInversionChordTitle(rootMidi, rootKey, item.chordKey, bassMidi, item.stepIndex);
  return {
    item,
    noteDisplay,
    slashTitle,
    solvedShort: `${slashTitle} • ${item.short}`,
    fullLabel: `${item.typeShort} · ${item.inversionLabel}`
  };
}

/** Aufgabe „Akkordtyp + Stellung“ aus fester Antwort. */
function buildChordTypeInversionExercise({ level, choices, chosenKey, spacing, rootMidi, rootKey }) {
  const cfg = CHORD_TYPE_INVERSION_LEVELS[level] || CHORD_TYPE_INVERSION_LEVELS[1];
  const parsed = parseChordTypeInversionKey(chosenKey) || parseChordTypeInversionKey(cfg.choices[0]);
  const voicing = buildChordVoicingForSpacing(rootMidi, parsed.chordKey, parsed.stepIndex, spacing, rootKey);
  const texts = buildChordTypeInversionTexts(chosenKey, rootMidi, rootKey, voicing.midis, voicing.bassMidi, voicing.degrees);
  return {
    type: "chord-type-inversion",
    level,
    chordKey: parsed.chordKey,
    inversionStep: parsed.stepIndex,
    voicing: voicing.spacing || spacing,
    rootKey,
    keyName: getChordExerciseKeyName(rootMidi, rootKey),
    targetIndex: 0,
    targetItem: {
      ...texts.item,
      key: chosenKey,
      symbol: texts.slashTitle,
      label: texts.fullLabel,
      rootMidi,
      bassMidi: voicing.bassMidi,
      bassNote: voicing.bassNote,
      refNote: midiToNote(rootMidi),
      displayMain: texts.noteDisplay,
      slashTitle: texts.slashTitle,
      notes: voicing.notes,
      midis: voicing.midis,
      toneDegrees: voicing.degrees
    },
    bars: [{ symbol: texts.noteDisplay, label: texts.fullLabel, short: texts.solvedShort, notes: voicing.notes, bass: null, key: chosenKey }],
    choices,
    typeChoices: [...cfg.chordKeys],
    inversionChoices: [...cfg.inversionKeys],
    reviewScope: "chord-type-inversion",
    reviewKey: chosenKey
  };
}

/**
 * „Akkordtyp + Stellung“: Gefragt sind beide Merkmale zugleich (z. B. „Moll, 1. Umkehrung“).
 * Der Antwortschlüssel verbindet beide Teile („min|inv1“), damit Sitzungs-Gedächtnis, Schwächen-
 * Gewichte, Verwechslungen und Prüfungs-Rückschau unverändert mit einem Schlüssel arbeiten.
 */
function generateChordTypeInversionExercise(rootMidi) {
  const level = getExerciseModeCurrentLevel("chord-type-inversion");
  const cfg = CHORD_TYPE_INVERSION_LEVELS[level] || CHORD_TYPE_INVERSION_LEVELS[1];
  const chosenKey = pickTargetKeyWithSessionReview("chord-type-inversion", [...cfg.choices], getLastTargetKeyForType("chord-type-inversion"));
  const spacing = cfg.voicings[Math.floor(Math.random() * cfg.voicings.length)] || "triad";
  state.currentExercise = buildChordTypeInversionExercise({ level, choices: [...cfg.choices], chosenKey, spacing, rootMidi, rootKey: state.currentKey });
}

function buildRhythmMeterExercise({ level, pool, chosenKey }) {
  const targetDef = getLocalizedRhythmMeter(chosenKey) || getLocalizedRhythmMeter("4/4");
  const bar = { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey };
  return {
    type: "rhythm-meter",
    level,
    keyName: tr("Metrum", "Meter"),
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
    bars: [bar, { ...bar }],
    choices: pool,
    reviewScope: "rhythm-meter",
    reviewKey: chosenKey
  };
}

function generateRhythmMeterExercise() {
  const level = state.settings.rhythmMeterDifficulty || 1;
  const pool = limitAnswerPool(RHYTHM_METER_LEVELS[level] || RHYTHM_METER_LEVELS[1]);
  const chosenKey = pickTargetKeyWithSessionReview("rhythm-meter", pool, getLastTargetKeyForType("rhythm-meter"));
  state.currentExercise = buildRhythmMeterExercise({ level, pool, chosenKey });
}

// Produktion: wie bei den Modi nie zweimal dasselbe Band hintereinander, verwechselte Bänder kommen gezielt wieder
function pickProdChoiceWithSessionReview(exType, choices) {
  const prevKey = state.currentExercise?.type === exType ? state.currentExercise.targetItem?.key : null;
  const candidates = choices.length > 1 && !isAnswerSelectionDraw() ? choices.filter(k => k !== prevKey) : choices;
  const reviewKey = pickSessionReviewKey(exType, choices, prevKey);
  const freeCandidates = filterCoolingSessionReviewKeys(exType, candidates, prevKey);
  return reviewKey ?? (pickWeightedReviewItem(exType, freeCandidates) || choices[0]);
}

function buildProdToneExercise({ level, choices, chosenKey }) {
  const targetDef = getLocalizedProdFreq(chosenKey) || getLocalizedProdFreq("1000");
  return {
    type: "prod-tone",
    level,
    levelLabel: getLocalizedProdLevelLabel("tone", level),
    keyName: tr("Sinuston", "Sine Wave"),
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
    bars: [
      { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }
    ],
    choices,
    reviewScope: "prod-tone",
    reviewKey: chosenKey
  };
}

function generateProdToneExercise() {
  const level = state.settings.prodToneDifficulty || 1;
  const choices = limitAnswerPool((PROD_TONE_LEVELS[level] || PROD_TONE_LEVELS[1]).choices);
  const chosenKey = pickProdChoiceWithSessionReview("prod-tone", choices);
  state.currentExercise = buildProdToneExercise({ level, choices, chosenKey });
}

function formatEqParamsLabel(boostDb, q) {
  const commaLabel = `+${String(boostDb).replace(".", ",")} dB • Q ${String(q).replace(".", ",")}`;
  return tr(commaLabel, `+${boostDb} dB • Q ${q}`, { fr: commaLabel, es: commaLabel, it: commaLabel, da: commaLabel, no: commaLabel, pl: commaLabel, cs: commaLabel, tr: commaLabel, uk: commaLabel, ur: `+${boostDb} dB • Q ${q}`, ar: `+${boostDb} dB • Q ${q}`, sv: `+${boostDb} dB • Q ${q}`, el: commaLabel, fi: commaLabel, pt: commaLabel, ja: `+${boostDb} dB • Q ${q}`, ko: `+${boostDb} dB • Q ${q}`, hu: commaLabel });
}

function buildProdEqNoiseExercise({ level, choices, chosenKey }) {
  const cfg = PROD_EQ_NOISE_LEVELS[level] || PROD_EQ_NOISE_LEVELS[1];
  const targetDef = getLocalizedProdFreq(chosenKey) || getLocalizedProdFreq("1000");
  return {
    type: "prod-eq-noise",
    level,
    levelLabel: getLocalizedProdLevelLabel("eq", level),
    boostDb: cfg.boostDb,
    q: cfg.q,
    noiseBypassed: false,
    keyName: formatEqParamsLabel(cfg.boostDb, cfg.q),
    targetIndex: 1,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
    bars: [
      { symbol: tr("Neutral", "Neutral"), short: tr("ohne EQ", "no EQ"), label: tr("Tippen für neutrales Rauschen", "Tap for neutral noise"), key: "ref" },
      { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }
    ],
    choices,
    reviewScope: "prod-eq-noise",
    reviewKey: chosenKey
  };
}

function generateProdEqNoiseExercise() {
  const level = state.settings.prodEqNoiseDifficulty || 1;
  const choices = limitAnswerPool((PROD_EQ_NOISE_LEVELS[level] || PROD_EQ_NOISE_LEVELS[1]).choices);
  const chosenKey = pickProdChoiceWithSessionReview("prod-eq-noise", choices);
  state.currentExercise = buildProdEqNoiseExercise({ level, choices, chosenKey });
}

/** Nächste Aufgabe von selbst vorspielen. Kündigt sie den wechselnden Grund- oder Ausgangston an, bleibt zuerst Zeit zum Lesen. */
function playNextExercise() {
  const ex = state.currentExercise;
  if (!ex?.announcesRootChange) {
    playSequence();
    return;
  }
  audioEngine.registerTimer(() => {
    if (state.currentExercise === ex && !ex.isSolved && !state.isPlaying && state.currentView === "exercise" && !getOpenModalName()) playSequence();
  }, ROOT_CHANGE_READ_MS);
}

function buildModesExercise(exType, level, levelCfg) {
  const prevKey = state.currentExercise?.type === exType ? state.currentExercise.targetItem?.key : null;
  const choices = limitAnswerPool(levelCfg.choices);
  const candidates = choices.length > 1 && !isAnswerSelectionDraw()
    ? choices.filter(k => k !== prevKey)
    : choices;
  const reviewKey = pickSessionReviewKey(exType, choices, prevKey);
  const freeCandidates = filterCoolingSessionReviewKeys(exType, candidates, prevKey);
  const chosenKey = reviewKey ?? (pickWeightedReviewItem(exType, freeCandidates) || choices[0]);
  const targetDef = getLocalizedModeDef(chosenKey) || getLocalizedModeDef("ionian");

  const rootMidi = resolveModesRootMidi(levelCfg);
  const rootLabel = getModesRootDisplayName(rootMidi);
  const preferFlat = ["dorian", "phrygian", "mixolydian", "aeolian", "locrian", "harm_minor"].includes(chosenKey)
    || [58, 63, 65].includes(rootMidi);
  const toNote = (semi) => midiToNote(rootMidi + semi, preferFlat);

  const modeKind = exType === "modes-char"
    ? "char"
    : (exType === "modes-cadence" ? "cadence" : "scale");
  const kindLabel = modeKind === "char"
    ? tr("Charakterton", "Color Tone")
    : (modeKind === "cadence" ? tr("Kadenz", "Chord Loop", { ja: "コードループ", ko: "코드 루프", hu: "Akkordkör" }) : tr("Tonleiter", "Scale"));

  state.currentExercise = {
    type: exType,
    level: level,
    modeKind: modeKind,
    chosenKey: chosenKey,
    reviewScope: exType,
    reviewKey: chosenKey,
    levelLabel: getLocalizedModeLevelLabel(modeKind, level),
    rootMidi: rootMidi,
    rootLabel: rootLabel,
    keyName: `${tr("Grundton", "Root")} ${rootLabel}`,
    anchorBass: midiToNote(rootMidi - 12, preferFlat),
    anchorNotes: [midiToNote(rootMidi - 12, preferFlat), toNote(0), toNote(7)],
    scaleNotes: targetDef.intervals.map(toNote),
    charNotes: targetDef.charTurn.map(toNote),
    vampChords: targetDef.vampOffsets.map(ch => ch.map(toNote)),
    targetIndex: 1,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
    bars: [
      { symbol: `${rootLabel}5`, short: tr("Anker-Quinte", "Anchor Fifth"), label: tf("Neutraler Ausgangsklang ({root}5)", "Neutral open fifth ({root}5)", { root: rootLabel }), key: "ref" },
      { symbol: targetDef.roman, short: targetDef.short, label: `${kindLabel} (${rootLabel})`, key: chosenKey }
    ],
    choices
  };
}

function generateModesScaleExercise() {
  const lvl = state.settings.modesScaleDifficulty || 1;
  buildModesExercise("modes-scale", lvl, MODE_SCALE_LEVELS[lvl] || MODE_SCALE_LEVELS[1]);
}

function generateModesCharExercise() {
  const lvl = state.settings.modesCharDifficulty || 1;
  buildModesExercise("modes-char", lvl, MODE_CHAR_LEVELS[lvl] || MODE_CHAR_LEVELS[1]);
}

function generateModesCadenceExercise() {
  const lvl = state.settings.modesCadenceDifficulty || 1;
  buildModesExercise("modes-cadence", lvl, MODE_CADENCE_LEVELS[lvl] || MODE_CADENCE_LEVELS[1]);
}

function buildRhythmDictationExercise({ level, pool, pickedKeys }) {
  const cfg = RHYTHM_BAR_LEVELS[level];
  const rhythmSlots = pickedKeys.map((cellKey, index) => ({
    index,
    cellKey,
    cell: getLocalizedRhythmCell(cellKey),
    solved: false
  }));
  return {
    type: "rhythm-dictation",
    level,
    byBar: Boolean(cfg),
    meterKey: cfg?.meter || "4/4",
    beatsPerBar: cfg?.beats || 4,
    keyName: cfg?.meter || "4/4",
    targetIndex: 0,
    targetItem: rhythmSlots[0].cell,
    rhythmSlots,
    rhythmStep: 0,
    bars: rhythmSlots.map((_, i) => {
      const label = cfg ? tf("Takt {n}", "Bar {n}", { n: i + 1 }) : `${tr("Schlag", "Beat")} ${i + 1}`;
      return { symbol: "?", short: label, label };
    }),
    choices: pool
  };
}

function generateRhythmDictationExercise() {
  const lvl = getExerciseModeCurrentLevel("rhythm-dictation");
  const cfg = RHYTHM_BAR_LEVELS[lvl];
  const pool = RHYTHM_DICTATION_LEVELS[lvl] || RHYTHM_DICTATION_LEVELS[1];

  const count = cfg?.count || 4;
  let pickedKeys = null;
  for (let attempt = 0; attempt < 24; attempt++) {
    const candidate = [];
    for (let i = 0; i < count; i++) {
      let avail = pool;
      if (lvl === 1 && i === 0) {
        avail = pool.filter(k => k !== "rest");
      }
      candidate.push(avail[Math.floor(Math.random() * avail.length)]);
    }
    const distinct = new Set(candidate);
    const totalHits = candidate.reduce((sum, k) => sum + RHYTHM_DICTATION_CELLS[k].offsets.length, 0);
    if (distinct.size >= 2 && totalHits >= 2) {
      pickedKeys = candidate;
      break;
    }
  }
  if (!pickedKeys) {
    pickedKeys = Array.from({ length: count }, (_, i) => pool[i % pool.length]);
  }

  state.currentExercise = buildRhythmDictationExercise({ level: lvl, pool, pickedKeys });
}

/** Nachklopf-Aufgabe aus fertigem Muster. */
function buildRhythmTapExercise({ level, readMode, meterKey, pickedKeys, toleranceMs, blind }) {
  const tapSlots = pickedKeys.map((cellKey, index) => ({
    index,
    cellKey,
    cell: getLocalizedRhythmCell(cellKey)
  }));
  return {
    type: "rhythm-tap",
    level,
    readMode,
    levelLabel: getLocalizedRhythmTapLevel(level).label,
    meterKey,
    beatsPerBar: tapSlots.length,
    toleranceMs,
    blind,
    tapSlots,
    tapEvaluated: false,
    lastEvaluation: null,
    targetIndex: 0,
    targetItem: tapSlots[0].cell,
    bars: tapSlots.map((s, i) => ({ symbol: String(i + 1), short: s.cell.short, label: s.cell.label })),
    choices: []
  };
}

function generateRhythmTapExercise() {
  const lvl = state.settings.rhythmTapDifficulty || 1;
  const cfg = RHYTHM_TAP_LEVELS[lvl] || RHYTHM_TAP_LEVELS[1];
  const meterKey = cfg.meters[Math.floor(Math.random() * cfg.meters.length)];
  const beatsPerBar = meterKey === "3/4" ? 3 : 4;

  let pickedKeys = null;
  for (let attempt = 0; attempt < 24; attempt++) {
    const candidate = [];
    let tripletCount = 0;
    for (let i = 0; i < beatsPerBar; i++) {
      let avail = cfg.cells.slice();
      if (lvl === 1 && i === 0) avail = avail.filter(k => k !== "rest");
      if (tripletCount >= 1) avail = avail.filter(k => k !== "triplet");
      const k = avail[Math.floor(Math.random() * avail.length)];
      if (k === "triplet") tripletCount++;
      candidate.push(k);
    }
    const totalHits = candidate.reduce((s, k) => s + RHYTHM_DICTATION_CELLS[k].offsets.length, 0);
    if (totalHits >= 2 && totalHits <= 7) {
      pickedKeys = candidate;
      break;
    }
  }
  if (!pickedKeys) {
    pickedKeys = beatsPerBar === 3 ? ["quarter", "rest", "quarter"] : ["quarter", "rest", "quarter", "quarter"];
  }

  // Vom Blatt: Toleranz nie größer als 35 % des kleinsten Notenabstands, damit jeder Tap eindeutig einer Note zugeordnet wird
  const readMode = Boolean(state.settings.rhythmTapReadMode);
  let toleranceMs = cfg.toleranceMs;
  if (readMode) {
    const beatMsNow = 60000 / (state.activeBpm || state.settings.bpm || 90);
    const onsets = [];
    pickedKeys.forEach((k, beatIdx) => RHYTHM_DICTATION_CELLS[k].offsets.forEach(off => onsets.push((beatIdx + off) * beatMsNow)));
    let minGap = Infinity;
    for (let i = 1; i < onsets.length; i++) minGap = Math.min(minGap, onsets[i] - onsets[i - 1]);
    if (Number.isFinite(minGap)) toleranceMs = Math.max(45, Math.min(cfg.toleranceMs, Math.round(minGap * 0.35)));
  }

  state.currentExercise = buildRhythmTapExercise({ level: lvl, readMode, meterKey, pickedKeys, toleranceMs, blind: cfg.blind });
}

/** Groove-Aufgabe: „style“ (Stil), „offbeat“ (Akzent im Takt) oder „micro“ (vor, auf oder nach dem Schlag). */
function buildRhythmGrooveExercise({ level, grooveKind, pool, chosenKey, microMagMs }) {
  const getDef = { style: getLocalizedRhythmGroove, offbeat: getLocalizedRhythmOffbeat, micro: getLocalizedRhythmMicroTiming }[grooveKind];
  const targetDef = getDef(chosenKey);
  const bar = { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey };
  const ex = {
    type: "rhythm-groove",
    level,
    grooveKind,
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
    choices: pool
  };
  if (grooveKind === "style") {
    return { ...ex, keyName: tr("4/4 Groove", "4/4 Groove"), bars: [bar, { ...bar }] };
  }
  if (grooveKind === "offbeat") {
    const refBar = { symbol: "1–4", short: tr("Puls", "Pulse"), label: tr("Referenz-Takt", "Reference Bar"), key: "ref" };
    return { ...ex, keyName: tr("Akzent-Takt", "Accent Bar"), targetIndex: 1, bars: [refBar, bar] };
  }
  return { ...ex, microMagMs, keyName: level >= 4 ? tr("Profi ±28 ms", "Pro ±28 ms") : tr("Pocket ±55 ms", "Pocket ±55 ms"), bars: [bar] };
}

const RHYTHM_GROOVE_POOLS = Object.freeze({
  style: Object.freeze(["march", "backbeat", "syncopation", "swing", "poly32"]),
  offbeat: Object.freeze(["1", "1+", "2", "2+", "3", "3+", "4", "4+"]),
  micro: Object.freeze(["early", "pocket", "late"])
});

function generateRhythmGrooveExercise() {
  const level = state.settings.rhythmGrooveDifficulty || 1;
  const grooveKind = level === 1 ? "style" : (level === 2 ? "offbeat" : "micro");
  const pool = limitAnswerPool([...RHYTHM_GROOVE_POOLS[grooveKind]]);
  const chosenKey = pool[Math.floor(Math.random() * pool.length)];
  let microMagMs = 0;
  if (grooveKind === "micro" && chosenKey !== "pocket") {
    // Stufe 3 (Mittel: 48–66 ms) & Stufe 4 (Profi: 24–34 ms)
    const minMag = level >= 4 ? 24 : 48;
    const maxMag = level >= 4 ? 34 : 66;
    microMagMs = minMag + Math.floor(Math.random() * (maxMag - minMag + 1));
  }
  state.currentExercise = buildRhythmGrooveExercise({ level, grooveKind, pool, chosenKey, microMagMs });
}

/**
 * Erstellt eine Solfège-Aufgabe für alle 6 Schwierigkeitsstufen:
 * - Stufe 1: C-Dur, 1 Oktave (mittlere Höhe)
 * - Stufe 2: Nicht C-Dur (fest für Sitzung), 1 Oktave
 * - Stufe 3: C-Dur, mehrere Oktaven
 * - Stufe 4: Nicht C-Dur (fest für Sitzung), mehrere Oktaven
 * - Stufe 5: Nicht C-Dur (neu nach jeder Antwort), 1 Oktave
 * - Stufe 6: Nicht C-Dur (neu nach jeder Antwort), mehrere Oktaven
 */
// Kreispfeil („nochmal/neu/wechseln“) als Linien-Icon. Das Zeichen „↻“ fehlt in der App-Schrift Lauscher Sans
// und erschien auf Mobilgeräten/in der App als fremdes Emoji-/Systemsymbol.
const REFRESH_ICON_SVG = '<svg class="inline-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.35-5.66"/><path d="M20 4.5v4.6h-4.6"/></svg>';

// Solfège „Mehrere Oktaven“: drei feste Tonlagen (je 12 Halbtöne, jede Tonstufe passt genau einmal hinein).
// Tief ≈ um C3, mittel ≈ um C4, hoch ≈ um C5 – unabhängig davon, wo die Tonart auf der Klaviatur liegt.
const SOLFEGE_OCTAVE_BANDS = {
  low:  { min: 43, max: 54 },   // G2 – Fis3
  mid:  { min: 55, max: 66 },   // G3 – Fis4
  high: { min: 67, max: 78 }    // G4 – Fis5
};
let solfegeOctaveBag = [];
let lastSolfegeOctaveBand = null;

/**
 * Gemischte, aber gleichmäßige Lagen: In jedem Dreierblock kommt jede Lage genau einmal vor
 * (Reihenfolge zufällig, keine direkte Wiederholung über die Blockgrenze).
 */
function nextSolfegeOctaveBand() {
  if (!solfegeOctaveBag.length) {
    const bag = Object.keys(SOLFEGE_OCTAVE_BANDS);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    if (bag[0] === lastSolfegeOctaveBand) bag.push(bag.shift());
    solfegeOctaveBag = bag;
  }
  lastSolfegeOctaveBand = solfegeOctaveBag.shift();
  return lastSolfegeOctaveBand;
}

/** Oktavverschiebung (Vielfaches von 12), die den Klaviatur-Ton in die gewünschte Lage bringt. */
function getSolfegeOctaveShiftForBand(keyboardMidi, bandKey) {
  const band = SOLFEGE_OCTAVE_BANDS[bandKey];
  if (!band) return 0;
  for (let shift = -36; shift <= 36; shift += 12) {
    const m = keyboardMidi + shift;
    if (m >= band.min && m <= band.max) return shift;
  }
  return 0;
}

/** Abgefragte Solfège-Stufen einer Stufen-Konfiguration (getSolfegeLevelConfig) */
function getSolfegeActiveSteps(sCfg) {
  const scaleSteps = getSolfegeScaleSteps(sCfg?.tonality, sCfg?.scale);
  if (sCfg?.range === "do-fa") return scaleSteps.slice(0, 4);
  if (sCfg?.range === "sol-do") return scaleSteps.slice(4, 8);
  return scaleSteps;
}

/** Solfège-Aufgabe zu fester Stufe. `octaveShift` verschiebt nur den Klang, nicht die Klaviatur. */
function buildSolfegeExercise({ sCfg, tonality, activeSteps, chosenStep, rootMidi, keyCode, octaveShift = 0, isMultiOctave = sCfg.isMultiOctave, reviewScope }) {
  const keyboardMidi = rootMidi + chosenStep.semitones;
  const playedMidi = keyboardMidi + octaveShift;
  const { firstWhite, lastWhite } = getSolfegeKeyboardBounds(rootMidi);
  const frameNames = [firstWhite, lastWhite].map(midi => getWhiteNoteLabel(((midi % 12) + 12) % 12));

  return {
    type: "solfege",
    rootMidi,
    keyCode,
    tonality,
    scale: sCfg.scale,
    solfegeRange: sCfg.range,
    activeSemitones: activeSteps.map(st => st.semitones),
    isCustomSolfege: sCfg.isCustom,
    keyName: `${getKeyDisplayName(keyCode, tonality)} (${frameNames.join("–")})`,
    isMultiOctave,
    targetIndex: 4,
    reviewScope,
    reviewKey: chosenStep.key,
    targetItem: {
      ...chosenStep,
      label: getLocalizedSolfegeStepLabel(chosenStep.key, chosenStep.label),
      midi: keyboardMidi,
      playedMidi,
      noteName: midiToNote(playedMidi),
      resolveMidis: chosenStep.resolveOffsets.map(off => rootMidi + off),
      audioResolveMidis: chosenStep.resolveOffsets.map(off => rootMidi + off + octaveShift)
    },
    bars: buildContextCadenceBars(rootMidi, tonality)
  };
}

function generateSolfegeExercise(rootMidi) {
  const sCfg = getSolfegeLevelConfig(getExerciseModeCurrentLevel("solfege"));
  const tonality = sCfg.tonality;
  const activeKeys = limitAnswerPool(getSolfegeActiveSteps(sCfg).map(st => st.key));
  const activeSteps = getSolfegeActiveSteps(sCfg).filter(st => activeKeys.includes(st.key));
  const reviewScope = sCfg.scale ? `solfege-${sCfg.scale}` : tonality === "minor" ? "solfege-minor" : "solfege";

  // Typ ist immer "solfege" (auch in Moll), der Scope unterscheidet nur das Gedächtnis
  const solfegeLastKey = getLastTargetKeyForType("solfege");
  const solfegeReviewKey = pickSessionReviewKey(reviewScope, activeKeys, solfegeLastKey);
  const solfegeFreeKeys = filterCoolingSessionReviewKeys(reviewScope, activeKeys, solfegeLastKey);
  const solfegeKey = solfegeReviewKey ?? pickWeightedReviewItem(reviewScope, solfegeFreeKeys);
  const chosenStep = activeSteps.find(st => st.key === solfegeKey) || activeSteps[0];

  // Bei „Mehrere Oktaven“ erklingt der abgefragte Ton in einer von drei festen Lagen
  // (tief/mittel/hoch, gleichmäßig rotiert), während die Klaviatur 1 Oktave zeigt.
  const octaveShift = sCfg.isMultiOctave
    ? getSolfegeOctaveShiftForBand(rootMidi + chosenStep.semitones, nextSolfegeOctaveBand())
    : 0;
  state.currentExercise = buildSolfegeExercise({ sCfg, tonality, activeSteps, chosenStep, rootMidi, keyCode: state.currentKey, octaveShift, reviewScope });
}

// Tonraum und Rhythmusvorlage bleiben unabhängig von der Solfège-Eingabe.
function generateMelodyExercise(rootMidi) {
  const melodyStyle = state.settings.melodyStyle || "rhythmic";
  const range = getExerciseModeCurrentLevel("melody");
  const rangeCfg = getLocalizedMelodyRange(range) || getLocalizedMelodyRange("do-fa");
  const isMultiOctave = state.settings.melodyOctaveMode === "multi";
  const isRandomKey = state.settings.melodyKeyMode === "random";
  const allowedSemitones = new Set(rangeCfg.semitones);
  const tonality = rangeCfg.tonality || "major";
  const scale = tonality === "minor" ? "harmonic-minor" : "major";
  const pool = getSolfegeScaleSteps(tonality, scale).filter(step => allowedSemitones.has(step.semitones));

  const template = pickMelodyPhraseTemplate(range, melodyStyle);
  const generatedSteps = generateMusicalMelodySteps(pool, template, isMultiOctave, rootMidi);

  const beatsPerBar = template.beatsPerBar || 4;

  const melodySlots = generatedSteps.map((entry, idx) => {
    const step = entry.step;
    const stepTiming = template.steps[idx] || { offset: idx * 2, beats: 2, rhythm: "half" };
    const beatOffset = Number(stepTiming.offset) || 0;
    const durationBeats = Number(stepTiming.beats) || 2;
    const rhythmKey = stepTiming.rhythm || "half";
    const barIndex = Math.floor((beatOffset + 0.0001) / beatsPerBar);
    const prevBarIndex = idx > 0
      ? Math.floor(((template.steps[idx - 1]?.offset || 0) + 0.0001) / beatsPerBar)
      : 0;
    const beatInBar = beatOffset - barIndex * beatsPerBar;
    const isDownbeat = Math.abs(beatInBar) < 0.01;
    const isOnBeat = Math.abs(beatInBar - Math.round(beatInBar)) < 0.05;
    const velocity = isDownbeat ? 0.96 : (isOnBeat ? 0.84 : 0.72);

    const keyboardMidi = rootMidi + step.semitones;
    const playedMidi = keyboardMidi + (entry.octaveShift || 0);
    return {
      index: idx,
      key: step.key,
      syllable: step.syllable,
      label: getLocalizedSolfegeStepLabel(step.key, step.label),
      midi: keyboardMidi,
      playedMidi: playedMidi,
      noteName: midiToNote(playedMidi),
      germanNote: getKeyNoteName({ keyCode: state.currentKey, tonality }, playedMidi, MELODY_DEGREE_INDEX[step.key]),
      beatOffset: beatOffset,
      durationBeats: durationBeats,
      rhythmKey: rhythmKey,
      restBeforeBeats: Number(stepTiming.restBefore) || 0,
      barIndex: barIndex,
      barDivider: idx > 0 && barIndex > prevBarIndex,
      isDownbeat: isDownbeat,
      velocity: velocity,
      pitchSolved: false,
      rhythmSolved: melodyStyle !== "dictation",
      solved: false
    };
  });

  const { firstWhite: leftFrameMidi, lastWhite: rightFrameMidi } = getSolfegeKeyboardBounds(rootMidi);
  const leftFrameName = getWhiteNoteLabel(((leftFrameMidi % 12) + 12) % 12);
  const rightFrameName = getWhiteNoteLabel(((rightFrameMidi % 12) + 12) % 12);
  const keyBaseName = getKeyDisplayName(state.currentKey, tonality);

  state.currentExercise = {
    type: "melody",
    tonality,
    scale,
    melodyStyle: melodyStyle,
    templateId: template.id,
    meterKey: template.meter || "4/4",
    beatsPerBar: beatsPerBar,
    totalMelodyBeats: Number(template.totalBeats) || 8,
    totalSlots: melodySlots.length,
    rootMidi: rootMidi,
    keyCode: state.currentKey,
    range: range,
    rangeLabel: rangeCfg.label,
    isRandomKey: isRandomKey,
    isMultiOctave: isMultiOctave,
      keyName: `${keyBaseName} (${leftFrameName}–${rightFrameName})`,
      activeSemitones: rangeCfg.semitones,
      cadenceBars: buildContextCadenceBars(rootMidi, tonality),
      melodySlots: melodySlots,
      melodyStep: 0,
      bars: melodySlots
    };
  }

function refreshCadenceEndingExerciseLabels(ex) {
  ex.keyName = getKeyDisplayName(state.currentKey, ex.tonality || "major");
  (ex.bars || []).forEach(bar => {
    const def = getLocalizedDegreeDef(bar.key);
    if (def) {
      bar.symbol = def.roman;
      bar.label = def.label;
      bar.short = def.short;
    }
  });
  const endDef = getLocalizedCadenceEndingDef(ex.targetItem?.key, ex.tonality);
  if (endDef && ex.targetItem) Object.assign(ex.targetItem, endDef);
}

function refreshCadenceExerciseLabels(ex) {
  ex.keyName = getKeyDisplayName(state.currentKey, ex.tonality || "major");
  (ex.bars || []).forEach(bar => {
    const def = getLocalizedDegreeDef(bar.key);
    if (def) {
      bar.symbol = def.roman;
      bar.label = def.label;
      bar.short = def.short;
    }
  });
}

function refreshChordQualityExerciseLabels(ex) {
  const def = getLocalizedChordDef(ex.targetItem?.key);
  if (!def) return;
  const rootMidi = ex.targetItem.rootMidi;
  const rootKey = ex.rootKey || state.currentKey;
  const notesDisplay = formatChordGermanNotes(rootMidi, ex.offsets || def.offsets, rootKey, ex.toneDegrees || getChordToneDegrees(ex.targetItem?.key));
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(rootKey)).replace(/[0-9]/g, "");
  ex.keyName = `${getChordRootLabel()} ${rootDisplay}`;
  Object.assign(ex.targetItem, def, { displayMain: notesDisplay });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = notesDisplay;
    ex.bars[0].label = def.label;
    ex.bars[0].short = def.short;
  }
}

function refreshChordInversionsExerciseLabels(ex) {
  const invDef = getLocalizedChordInversionDef(ex.targetItem?.key);
  const chordDef = getLocalizedChordDef(ex.chordKey);
  if (!invDef || !chordDef) return;
  const rootMidi = ex.targetItem.rootMidi;
  const rootKey = ex.rootKey || state.currentKey;
  const midis = ex.targetItem.midis || [];
  const noteDisplay = formatChordMidiNoteList(midis, rootMidi, rootKey, ex.targetItem.toneDegrees || null).join(" · ");
  const slashTitle = formatInversionChordTitle(rootMidi, rootKey, ex.chordKey, ex.targetItem.bassMidi, invDef.stepIndex);
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(rootKey)).replace(/[0-9]/g, "");
  const solvedShort = `${slashTitle} • ${invDef.short}`;
  const fullLabel = `${invDef.label} • ${slashTitle} (${chordDef.short})`;
  ex.keyName = `${getChordRootLabel()} ${rootDisplay}`;
  Object.assign(ex.targetItem, invDef, {
    label: fullLabel,
    displayMain: noteDisplay,
    slashTitle: slashTitle
  });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = noteDisplay;
    ex.bars[0].label = fullLabel;
    ex.bars[0].short = solvedShort;
  }
}

function refreshChordTypeInversionExerciseLabels(ex) {
  const rootMidi = ex.targetItem?.rootMidi;
  const rootKey = ex.rootKey || state.currentKey;
  const texts = buildChordTypeInversionTexts(ex.targetItem?.key, rootMidi, rootKey, ex.targetItem?.midis || [], ex.targetItem?.bassMidi, ex.targetItem?.toneDegrees || null);
  if (!texts) return;
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(rootKey)).replace(/[0-9]/g, "");
  ex.keyName = `${getChordRootLabel()} ${rootDisplay}`;
  Object.assign(ex.targetItem, texts.item, {
    key: ex.targetItem.key,
    symbol: texts.slashTitle,
    label: texts.fullLabel,
    displayMain: texts.noteDisplay,
    slashTitle: texts.slashTitle
  });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = texts.noteDisplay;
    ex.bars[0].label = texts.fullLabel;
    ex.bars[0].short = texts.solvedShort;
  }
}

function refreshIntervalExerciseLabels(ex) {
  const def = getLocalizedIntervalDef(ex.targetItem?.key);
  if (!def) return;
  const refDisplayNote = spellMidiOnLetter(ex.effectiveRootMidi, ex.refLetter, true);
  const targetDisplayNote = spellMidiOnLetter(ex.targetMidi, ex.targetLetter, true);
  ex.keyName = `${tr("Ausgangston", "Starting note")} ${refDisplayNote.replace(/[0-9]/g, "")}`;
  if (ex.isMelodic && ex.bars?.length >= 2) {
    ex.bars[0].symbol = refDisplayNote;
    ex.bars[0].short = tr("Ausgangston", "Starting Note");
    ex.bars[0].label = ex.isMelodicDown ? tr("Ausgangston (Hoch)", "Starting Note (High)") : tr("Ausgangston (Ton 1)", "Starting Note (Note 1)");
    ex.bars[1].symbol = targetDisplayNote;
    ex.bars[1].short = def.short;
    ex.bars[1].label = def.label;
  } else if (ex.type === "interval-drone" && ex.bars?.length >= 2) {
    ex.bars[0].symbol = refDisplayNote;
    ex.bars[0].short = tr("Streicher-Fläche", "Strings Pad");
    ex.bars[0].label = tr("Grundton (Streicher-Fläche)", "Root (Strings Pad)");
    ex.bars[1].symbol = targetDisplayNote;
    ex.bars[1].short = def.short;
    ex.bars[1].label = def.label;
  } else if (ex.bars?.[0]) {
    ex.bars[0].symbol = `${refDisplayNote} + ${targetDisplayNote}`;
    ex.bars[0].short = def.short;
    ex.bars[0].label = def.label;
  }
  Object.assign(ex.targetItem, def, { displayMain: ex.bars[ex.targetIndex]?.symbol || targetDisplayNote });
  if (state.wrongAnswerData && state.wrongAnswerData.target === ex.targetItem && state.wrongAnswerData.chosen?.key) {
    const refreshedChosen = getLocalizedIntervalDef(state.wrongAnswerData.chosen.key);
    if (refreshedChosen) {
      state.wrongAnswerData.chosen = { ...state.wrongAnswerData.chosen, ...refreshedChosen };
    }
  }
}

function refreshRhythmMeterExerciseLabels(ex) {
  const def = getLocalizedRhythmMeter(ex.targetItem?.key);
  if (!def) return;
  ex.keyName = tr("Metrum", "Meter");
  Object.assign(ex.targetItem, def, { displayMain: def.symbol });
  (ex.bars || []).forEach(b => {
    b.symbol = def.symbol;
    b.short = def.short;
    b.label = def.label;
  });
}

function refreshProdToneExerciseLabels(ex) {
  const def = getLocalizedProdFreq(ex.targetItem?.key);
  if (!def) return;
  ex.levelLabel = getLocalizedProdLevelLabel("tone", ex.level);
  ex.keyName = tr("Sinuston", "Sine Wave");
  Object.assign(ex.targetItem, def, { displayMain: def.symbol });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = def.symbol;
    ex.bars[0].short = def.short;
    ex.bars[0].label = def.label;
  }
}

function refreshProdEqNoiseExerciseLabels(ex) {
  const def = getLocalizedProdFreq(ex.targetItem?.key);
  if (!def) return;
  ex.levelLabel = getLocalizedProdLevelLabel("eq", ex.level);
  ex.keyName = formatEqParamsLabel(ex.boostDb, ex.q);
  Object.assign(ex.targetItem, def, { displayMain: def.symbol });
  if (ex.bars?.[0]) {
    ex.bars[0].short = tr("ohne EQ", "no EQ");
    ex.bars[0].label = tr("Tippen für neutrales Rauschen", "Tap for neutral noise");
  }
  if (ex.bars?.[1]) {
    ex.bars[1].symbol = def.symbol;
    ex.bars[1].short = def.short;
    ex.bars[1].label = def.label;
  }
}

function refreshModesExerciseLabels(ex) {
  const key = ex.chosenKey || ex.targetItem?.key;
  const def = getLocalizedModeDef(key);
  if (!def) return;
  const modeKind = ex.modeKind || (ex.type === "modes-char" ? "char" : (ex.type === "modes-cadence" ? "cadence" : "scale"));
  const kindLabel = modeKind === "char"
    ? tr("Charakterton", "Color Tone")
    : (modeKind === "cadence" ? tr("Kadenz", "Chord Loop", { ja: "コードループ", ko: "코드 루프", hu: "Akkordkör" }) : tr("Tonleiter", "Scale"));
  ex.levelLabel = getLocalizedModeLevelLabel(modeKind, ex.level);
  ex.keyName = `${tr("Grundton", "Root")} ${ex.rootLabel}`;
  Object.assign(ex.targetItem, def, { displayMain: def.roman });
  if (ex.bars?.[0]) {
    ex.bars[0].short = tr("Anker-Quinte", "Anchor Fifth");
    ex.bars[0].label = tf("Neutraler Ausgangsklang ({root}5)", "Neutral open fifth ({root}5)", { root: ex.rootLabel });
  }
  if (ex.bars?.[1]) {
    ex.bars[1].symbol = def.roman;
    ex.bars[1].short = def.short;
    ex.bars[1].label = `${kindLabel} (${ex.rootLabel})`;
  }
}

function refreshRhythmDictationExerciseLabels(ex) {
  ex.keyName = ex.meterKey || "4/4";
  (ex.rhythmSlots || []).forEach((slot, i) => {
    const cell = getLocalizedRhythmCell(slot.cellKey);
    if (cell) slot.cell = cell;
    if (ex.bars?.[i]) {
      ex.bars[i].short = ex.byBar ? tf("Takt {n}", "Bar {n}", { n: i + 1 }) : `${tr("Schlag", "Beat")} ${i + 1}`;
      ex.bars[i].label = ex.bars[i].short;
    }
  });
  const curSlot = ex.rhythmSlots?.[ex.rhythmStep || 0];
  if (curSlot) ex.targetItem = curSlot.cell;
}

function refreshRhythmTapExerciseLabels(ex) {
  ex.levelLabel = getLocalizedRhythmTapLevel(ex.level)?.label || ex.levelLabel;
  (ex.tapSlots || []).forEach((slot, i) => {
    const cell = getLocalizedRhythmCell(slot.cellKey);
    if (cell) {
      slot.cell = cell;
      if (ex.bars?.[i]) {
        ex.bars[i].short = cell.short;
        ex.bars[i].label = cell.label;
      }
    }
  });
  if (ex.tapSlots?.[0]) ex.targetItem = ex.tapSlots[0].cell;
}

function refreshRhythmGrooveExerciseLabels(ex) {
  const key = ex.targetItem?.key;
  if (ex.grooveKind === "style") {
    const def = getLocalizedRhythmGroove(key);
    if (!def) return;
    ex.keyName = tr("4/4 Groove", "4/4 Groove");
    Object.assign(ex.targetItem, def, { displayMain: def.roman });
    (ex.bars || []).forEach(b => {
      b.symbol = def.roman;
      b.short = def.short;
      b.label = def.label;
    });
  } else if (ex.grooveKind === "offbeat") {
    const def = getLocalizedRhythmOffbeat(key);
    if (!def) return;
    ex.keyName = tr("Akzent-Takt", "Accent Bar");
    Object.assign(ex.targetItem, def, { displayMain: def.roman });
    if (ex.bars?.[0]) {
      ex.bars[0].short = tr("Puls", "Pulse");
      ex.bars[0].label = tr("Referenz-Takt", "Reference Bar");
    }
    if (ex.bars?.[1]) {
      ex.bars[1].symbol = def.roman;
      ex.bars[1].short = def.short;
      ex.bars[1].label = def.label;
    }
  } else {
    const def = getLocalizedRhythmMicroTiming(key);
    if (!def) return;
    ex.keyName = ex.level >= 4 ? tr("Profi ±28 ms", "Pro ±28 ms") : tr("Pocket ±55 ms", "Pocket ±55 ms");
    Object.assign(ex.targetItem, def, { displayMain: def.roman });
    if (ex.bars?.[0]) {
      ex.bars[0].symbol = def.roman;
      ex.bars[0].short = def.short;
      ex.bars[0].label = def.label;
    }
  }
}

function refreshSolfegeExerciseLabels(ex) {
  const keyCode = ex.keyCode || state.currentKey;
  const tonality = ex.tonality || "major";
  const { firstWhite: leftFrameMidi, lastWhite: rightFrameMidi } = getSolfegeKeyboardBounds(ex.rootMidi);
  const leftFrameName = getWhiteNoteLabel(((leftFrameMidi % 12) + 12) % 12);
  const rightFrameName = getWhiteNoteLabel(((rightFrameMidi % 12) + 12) % 12);
  ex.keyName = `${getKeyDisplayName(keyCode, tonality)} (${leftFrameName}–${rightFrameName})`;
  if (ex.targetItem?.key) {
    const baseStep = getSolfegeScaleSteps(tonality, ex.scale).find(s => s.key === ex.targetItem.key);
    ex.targetItem.label = getLocalizedSolfegeStepLabel(ex.targetItem.key, baseStep?.label || ex.targetItem.label);
  }
  ex.bars = buildContextCadenceBars(ex.rootMidi, tonality);
}

function refreshMelodyExerciseLabels(ex) {
  const keyCode = ex.keyCode || state.currentKey;
  const rangeCfg = getLocalizedMelodyRange(ex.range) || getLocalizedMelodyRange("do-fa");
  const { firstWhite: leftFrameMidi, lastWhite: rightFrameMidi } = getSolfegeKeyboardBounds(ex.rootMidi);
  const leftFrameName = getWhiteNoteLabel(((leftFrameMidi % 12) + 12) % 12);
  const rightFrameName = getWhiteNoteLabel(((rightFrameMidi % 12) + 12) % 12);
  ex.rangeLabel = rangeCfg.label;
  ex.keyName = `${getKeyDisplayName(keyCode, ex.tonality)} (${leftFrameName}–${rightFrameName})`;
  ex.cadenceBars = buildContextCadenceBars(ex.rootMidi, ex.tonality);
  (ex.melodySlots || []).forEach(slot => {
    const baseStep = getSolfegeScaleSteps(ex.tonality, ex.scale).find(s => s.key === slot.key);
    slot.label = getLocalizedSolfegeStepLabel(slot.key, baseStep?.label || slot.label);
    slot.germanNote = getKeyNoteName(ex, slot.playedMidi, MELODY_DEGREE_INDEX[slot.key]);
  });
}

function refreshExerciseLocalization(ex) {
  if (typeof renderStageStreakUI === "function") renderStageStreakUI();
  if (!ex) return;
  const registeredRefresh = getExerciseModeHandler(ex.type, "refreshLabels");
  if (typeof registeredRefresh === "function") {
    registeredRefresh(ex);
  }
}
