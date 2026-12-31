/**
 * Lauscher • Profil-Defaults, EXERCISE_MODE_REGISTRY, Musik-Kataloge & Profil-Migration
 * (Themes & Maskottchen liegen in js/themes-mascot.js; Zitate in i18n/quotes.js.)
 */

"use strict";

const PERSONAL_PROFILE_STORAGE_KEY = "lauschebaer_profile_v1";
// Unveränderter Text eines Profils, das sich nicht vollständig lesen ließ (siehe loadUserProfile)
const PROFILE_RESCUE_STORAGE_KEY = "lauschebaer_profile_rescue_v1";
const PROFILE_ROLE_DEFAULT = "self";
const PROFILE_ROLE_OPTIONS = {
  self:     { key: "self",     label: "Selbstlerner",      hint: "Ich übe eigenständig für mich" },
  student:  { key: "student",  label: "Schüler / Student", hint: "Ich habe Unterricht oder studiere Musik" },
  teacher:  { key: "teacher",  label: "Lehrkraft",         hint: "Ich unterrichte und gebe Aufgaben auf" },
  parent:   { key: "parent",   label: "Eltern / Familie",  hint: "Ich begleite ein Kind beim Üben" },
  ensemble: { key: "ensemble", label: "Band / Chor",       hint: "Ich musiziere gemeinsam mit anderen" }
};
const PROFILE_INSTRUMENT_OPTIONS = ["Klavier", "Gitarre", "Gesang", "Bass", "Percussion", "Streicher", "Bläser", "Produktion"];
const PROFILE_FOCUS_OPTIONS = {
  allround:   { key: "allround",   label: "Allrounder",           hint: "Quer durch alle Übungen",          mode: "cadence" },
  harmony:    { key: "harmony",    label: "Akkorde & Harmonie",   hint: "Kadenzen & Mehrklänge schärfen",   mode: "cadence" },
  melody:     { key: "melody",     label: "Melodie & Gehör",      hint: "Solfège & Melodie-Linien üben",    mode: "melody" },
  rhythm:     { key: "rhythm",     label: "Rhythmus & Groove",    hint: "Metrum, Klopfen & Mikro-Timing",   mode: "rhythm-tap" },
  notation:   { key: "notation",   label: "Notation & Lesen",     hint: "Violin-, Bass-, Altschlüssel & Hilfslinien", mode: "notation-treble" },
  production: { key: "production", label: "Produktion & Mixing",  hint: "Frequenzen, EQ im Noise & Stereobild üben",    mode: "prod-eq-noise" },
  modes:      { key: "modes",      label: "Tonleitern & Modi",    hint: "Kirchentonarten & Charaktertöne",  mode: "modes-scale" }
};
const PROFILE_FOCUS_CATEGORY_MAP = {
  allround:   [],
  harmony:    ["chords", "cadence"],
  melody:     ["interval", "solfege", "melody"],
  rhythm:     ["rhythm"],
  notation:   ["notation"],
  production: ["production"],
  modes:      ["modes"]
};
// Gemerkte Übungs-Einführungen. Die Grenze schützt nur vor aufgeblähten Profilen und liegt weit über der Zahl der Gruppen.
const SEEN_TUTORIALS_MAX = 96;

function getFocusedHomeCategories(profile = state?.profile) {
  const focusKeys = getResolvedProfileFocuses(profile);
  const cats = new Set();
  focusKeys.forEach(fk => {
    if (fk === "allround") return;
    (PROFILE_FOCUS_CATEGORY_MAP[fk] || []).forEach(cat => cats.add(cat));
  });
  return cats;
}

function normalizeProfileFocuses(rawFocuses, fallbackFocus) {
  const validKeys = Object.keys(PROFILE_FOCUS_OPTIONS);
  const src = Array.isArray(rawFocuses)
    ? rawFocuses
    : (typeof rawFocuses === "string" ? [rawFocuses] : []);
  const set = new Set(src.filter(k => Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, k)));
  if (set.size === 0 && Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, fallbackFocus)) {
    set.add(fallbackFocus);
  }
  const specific = validKeys.filter(k => k !== "allround" && set.has(k));
  return specific.length > 0 ? specific : ["allround"];
}

function getResolvedProfileFocuses(profile = state?.profile) {
  if (!profile) return ["allround"];
  const arr = Array.isArray(profile.focuses) ? normalizeProfileFocuses(profile.focuses) : null;
  if (!arr) return normalizeProfileFocuses(null, profile.focus);
  const singlePrimary = arr[0] || "allround";
  if (arr.length <= 1 && typeof profile.focus === "string" && Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, profile.focus) && profile.focus !== singlePrimary) {
    return [profile.focus];
  }
  return arr;
}

function toggleProfileFocusValue(currentList, nextKey) {
  const validKeys = Object.keys(PROFILE_FOCUS_OPTIONS);
  if (nextKey === "allround" || !Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, nextKey)) {
    return ["allround"];
  }
  const set = new Set((currentList || []).filter(k => k !== "allround" && Object.prototype.hasOwnProperty.call(PROFILE_FOCUS_OPTIONS, k)));
  if (set.has(nextKey)) set.delete(nextKey);
  else set.add(nextKey);
  const next = validKeys.filter(k => k !== "allround" && set.has(k));
  return next.length > 0 ? next : ["allround"];
}

// Zentrale deklarative Registry für alle Übungsmodi (Single Source of Truth).
// Daraus werden MIX_MODE_CATALOG, SING_MATCH_MODE_CATALOG, MIDI_PLAY_MODE_CATALOG, MODE_CATEGORY_MAP,
// PRACTICE_LEVEL_KEYS, PRACTICE_NODE_LEVEL_SETTING, EXPLORER_MODE_POLICY.maxLevelsByMode und
// DAILY_ROUND_MODE_LEVELS automatisch abgeleitet – verhindert „vergessener Modus“-Bugs.
// Prüfungsnahe Intervall-Umfänge: gemeinsame Quelle für Übestufen 11–13 (js/generators.js)
// und die gleichnamigen Prüfungsvorlagen in EXAM_CATEGORY_LEVELS (examGroup: "range").
const INTERVAL_RANGE_LEVEL_POOLS = Object.freeze({
  11: Object.freeze(["m2", "M2", "m3", "M3", "P4", "P5"]),
  12: Object.freeze(["m2", "M2", "m3", "M3", "P4", "P5", "m6", "M6", "m7", "M7", "P8"]),
  13: Object.freeze(["m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6", "m7", "M7", "P8"])
});

// Einstieg vor Stufe 1 der Akkordtypen: nur Dur und Moll. Die Nummer ist angehängt statt vorangestellt, damit
// gespeicherter Fortschritt, Mixe und Hausaufgaben-Links ihre Stufe behalten. Angezeigt wird sie nie als „Stufe 6“.
const CHORD_ENTRY_LEVEL = 6;

const EXERCISE_MODE_REGISTRY = Object.freeze({
  // Stufe 5 (B6): Umkehrungen & Quartsextvorhalt – in Tagesrunde und Entdecker-Modus bewusst nicht enthalten
  "cadence": Object.freeze({
    label: "Kadenzen", category: "cadence", kind: "mix",
    levelSettingKey: "difficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  "cadence-minor": Object.freeze({
    label: "Kadenzen (Moll)", category: "cadence", kind: "mix",
    levelSettingKey: "difficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  // Schlussarten (B6): Ganz-, Halb-, Trug- und Plagalschluss benennen (prüfungsnah, im Entdecker-Modus ausgeblendet)
  "modulation": Object.freeze({
    label: "Modulation erkennen", category: "cadence", kind: "mix",
    levelSettingKey: "modulationLevel", practiceNodeLevelKey: "modulationLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "cadence-endings": Object.freeze({
    label: "Schlussarten", category: "cadence", kind: "mix",
    levelSettingKey: "cadenceEndingDifficulty", practiceNodeLevelKey: "cadenceEndingDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "cadence-endings-minor": Object.freeze({
    label: "Schlussarten (Moll)", category: "cadence", kind: "mix",
    levelSettingKey: "cadenceEndingDifficulty", practiceNodeLevelKey: "cadenceEndingDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "jazz-progressions": Object.freeze({
    label: "Jazzverbindungen", category: "cadence", kind: "mix",
    levelSettingKey: "jazzProgressionLevel", practiceNodeLevelKey: "jazzProgressionLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "melody-chords": Object.freeze({
    label: "Welcher Akkord passt?", category: "cadence", kind: "mix",
    levelSettingKey: "melodyChordsLevel", practiceNodeLevelKey: "melodyChordsLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "cadence-dictation": Object.freeze({
    label: "Akkordfolgen-Diktat", category: "cadence", kind: "mix",
    levelSettingKey: "cadenceDictationLevel", practiceNodeLevelKey: "cadenceDictationLevel",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "interval-melodic": Object.freeze({
    label: "Melodische Intervalle (Aufwärts)", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: 3, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "interval-melodic-down": Object.freeze({
    label: "Melodische Intervalle (Abwärts)", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: 3, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "interval-harmonic": Object.freeze({
    label: "Harmonische Intervalle", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: 3, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "interval-drone": Object.freeze({
    label: "Intervalle über Grundton-Fläche", category: "interval", kind: "mix",
    levelSettingKey: "intervalDifficulty", practiceNodeLevelKey: "intervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 6, 7, 8, 9, 5])
  }),
  "intonation": Object.freeze({
    label: "Intonation", category: "interval", kind: "mix",
    levelSettingKey: "intonationDifficulty", practiceNodeLevelKey: "intonationDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 5])
  }),
  "chord-arp-up": Object.freeze({
    label: "Akkord-Arpeggio (Aufwärts ↗)", category: "chords", kind: "mix",
    levelSettingKey: "chordDifficulty", practiceNodeLevelKey: "chordDifficulty",
    entryLevel: CHORD_ENTRY_LEVEL, levels: Object.freeze([CHORD_ENTRY_LEVEL, 1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([CHORD_ENTRY_LEVEL, 1, 2, 3, 4])
  }),
  "chord-arp-down": Object.freeze({
    label: "Akkord-Arpeggio (Abwärts ↘)", category: "chords", kind: "mix",
    levelSettingKey: "chordDifficulty", practiceNodeLevelKey: "chordDifficulty",
    entryLevel: CHORD_ENTRY_LEVEL, levels: Object.freeze([CHORD_ENTRY_LEVEL, 1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([CHORD_ENTRY_LEVEL, 1, 2, 3, 4])
  }),
  "interval-chords": Object.freeze({
    label: "Akkorde (Gleichzeitig)", category: "chords", kind: "mix",
    levelSettingKey: "chordDifficulty", practiceNodeLevelKey: "chordDifficulty",
    entryLevel: CHORD_ENTRY_LEVEL, levels: Object.freeze([CHORD_ENTRY_LEVEL, 1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([CHORD_ENTRY_LEVEL, 1, 2, 3, 4])
  }),
  "jazz-voicings": Object.freeze({
    label: "Jazz-Voicings", category: "chords", kind: "mix",
    levelSettingKey: "jazzVoicingLevel", practiceNodeLevelKey: "jazzVoicingLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "chord-inversions": Object.freeze({
    label: "Akkordumkehrungen", category: "chords", kind: "mix",
    levelSettingKey: "chordInversionDifficulty", practiceNodeLevelKey: "chordInversionDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  // Akkordtyp und Stellung gemeinsam bestimmen (prüfungsnah, z. B. Aufnahmeprüfung Musikhochschule)
  "chord-type-inversion": Object.freeze({
    label: "Akkordtyp + Stellung", category: "chords", kind: "mix",
    levelSettingKey: "chordTypeInversionDifficulty", practiceNodeLevelKey: "chordTypeInversionDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "solfege": Object.freeze({
    label: "Tonstufen hören", category: "solfege", kind: "mix",
    levelSettingKey: "solfegeDifficulty", practiceNodeLevelKey: "solfegeDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]), supportsBpm: true,
    explorerMaxLevel: 4, dailyRoundLevels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18])
  }),
  "melody": Object.freeze({
    label: "Melodie-Phrasen", category: "melody", kind: "mix",
    levelSettingKey: "melodyRange", practiceNodeLevelKey: null,
    levels: Object.freeze(["do-fa", "sol-do", "full", "harmonic-minor", "long-major", "long-minor"]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "phrase-errors": Object.freeze({
    label: "Fehlerhören", category: "melody", kind: "mix",
    levelSettingKey: "phraseErrorLevel", practiceNodeLevelKey: "phraseErrorLevel",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "phrase-features": Object.freeze({
    label: "Musikalische Merkmale", category: "melody", kind: "mix",
    levelSettingKey: "phraseFeatureLevel", practiceNodeLevelKey: "phraseFeatureLevel",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "voice-listening": Object.freeze({
    label: "Stimmen heraushören", category: "melody", kind: "mix",
    levelSettingKey: "voiceListeningLevel", practiceNodeLevelKey: "voiceListeningLevel",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "aural-pulse": Object.freeze({
    label: "Puls und Echo", category: "rhythm", kind: "mix",
    levelSettingKey: "auralPulseLevel", practiceNodeLevelKey: "auralPulseLevel",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "aural-features": Object.freeze({
    label: "Zwei Hörfragen", category: "melody", kind: "mix",
    levelSettingKey: "auralFeatureLevel", practiceNodeLevelKey: "auralFeatureLevel",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "aural-cadence": Object.freeze({
    label: "Schluss und Akkorde", category: "cadence", kind: "mix",
    levelSettingKey: "auralCadenceLevel", practiceNodeLevelKey: "auralCadenceLevel",
    levels: Object.freeze([1, 2]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "jazz-phrases": Object.freeze({
    label: "Jazzphrasen", category: "melody", kind: "mix",
    levelSettingKey: "jazzPhraseLevel", practiceNodeLevelKey: "jazzPhraseLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "rhythm-meter": Object.freeze({
    label: "Taktart & Metrum erkennen", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmMeterDifficulty", practiceNodeLevelKey: "rhythmMeterDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "rhythm-dictation": Object.freeze({
    label: "Rhythmus-Diktat", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmDictationDifficulty", practiceNodeLevelKey: "rhythmDictationDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: true,
    explorerMaxLevel: 1, dailyRoundLevels: Object.freeze([1, 2, 3, 4])
  }),
  "rhythm-tap": Object.freeze({
    label: "Rhythmus nachklopfen", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmTapDifficulty", practiceNodeLevelKey: "rhythmTapDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "rhythm-groove": Object.freeze({
    label: "Groove, Akzente & Mikro-Timing", category: "rhythm", kind: "mix",
    levelSettingKey: "rhythmGrooveDifficulty", practiceNodeLevelKey: "rhythmGrooveDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "prod-tone": Object.freeze({
    label: "Frequenzen erkennen", category: "production", kind: "mix",
    levelSettingKey: "prodToneDifficulty", practiceNodeLevelKey: "prodToneDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "prod-eq-noise": Object.freeze({
    label: "EQ-Boost im Pink Noise", category: "production", kind: "mix",
    levelSettingKey: "prodEqNoiseDifficulty", practiceNodeLevelKey: "prodEqNoiseDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "prod-soundstage": Object.freeze({
    label: "Stereobild & Panorama", category: "production", kind: "mix",
    levelSettingKey: "prodSoundstageDifficulty", practiceNodeLevelKey: "prodSoundstageDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "prod-eq-mix": Object.freeze({
    label: "EQ im Band-Mix", category: "production", kind: "mix",
    levelSettingKey: "prodEqMixDifficulty", practiceNodeLevelKey: "prodEqMixDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "prod-balance": Object.freeze({
    label: "Lautstärke-Balance", category: "production", kind: "mix",
    levelSettingKey: "prodBalanceDifficulty", practiceNodeLevelKey: "prodBalanceDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "prod-reverb": Object.freeze({
    label: "Halltiefe & Raum", category: "production", kind: "mix",
    levelSettingKey: "prodReverbDifficulty", practiceNodeLevelKey: "prodReverbDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "prod-comp": Object.freeze({
    label: "Kompression & Dynamik", category: "production", kind: "mix",
    levelSettingKey: "prodCompDifficulty", practiceNodeLevelKey: "prodCompDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "modes-scale": Object.freeze({
    label: "Modus / Tonleiter erkennen", category: "modes", kind: "mix",
    levelSettingKey: "modesScaleDifficulty", practiceNodeLevelKey: "modesScaleDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "modes-char": Object.freeze({
    label: "Charakterton & Klangfarbe", category: "modes", kind: "mix",
    levelSettingKey: "modesCharDifficulty", practiceNodeLevelKey: "modesCharDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2, 3])
  }),
  "modes-cadence": Object.freeze({
    label: "Modale Kadenzen & Akkordpendel", category: "modes", kind: "mix",
    levelSettingKey: "modesCadenceDifficulty", practiceNodeLevelKey: "modesCadenceDifficulty",
    levels: Object.freeze([1, 2]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: Object.freeze([1, 2])
  }),
  "notation-treble": Object.freeze({
    label: "Violinschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "notation-bass": Object.freeze({
    label: "Bassschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "notation-alto": Object.freeze({
    label: "Altschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-tenor": Object.freeze({
    label: "Tenorschlüssel", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-key-id": Object.freeze({
    notationTheory: true,
    label: "Tonart bestimmen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-scales": Object.freeze({
    notationTheory: true,
    label: "Tonleiter erkennen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-meter": Object.freeze({
    notationTheory: true,
    label: "Taktart lesen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-mixed": Object.freeze({
    label: "Alle Schlüssel gemischt", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-grand": Object.freeze({
    label: "Doppelsystem", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "notation-interval-melodic": Object.freeze({
    label: "Intervalle lesen • Melodisch", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-interval-harmonic": Object.freeze({
    label: "Intervalle lesen • Harmonisch", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-interval-mixed": Object.freeze({
    label: "Intervalle lesen • Gemischt", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-build-melodic": Object.freeze({
    label: "Intervalle bilden • Melodisch", category: "notation", intervalBuild: true, kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-build-harmonic": Object.freeze({
    label: "Intervalle bilden • Harmonisch", category: "notation", intervalBuild: true, kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-build-mixed": Object.freeze({
    label: "Intervalle bilden • Gemischt", category: "notation", intervalBuild: true, kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-melody-entry": Object.freeze({
    label: "Melodielücken", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-rhythm-entry": Object.freeze({
    label: "Rhythmus notieren", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-melody-dictation": Object.freeze({
    label: "Melodiediktat (frei)", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-two-voice": Object.freeze({
    label: "Zweistimmiges Diktat", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-chord-build": Object.freeze({
    label: "Akkorde bilden", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-scale-build": Object.freeze({
    label: "Tonleitern bilden", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5, 6]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-chords": Object.freeze({
    label: "Akkorde lesen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "notation-symbols": Object.freeze({
    label: "Symbole & Spielanweisungen", category: "notation", kind: "mix",
    levelSettingKey: "notationDifficulty", practiceNodeLevelKey: null,
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "tab-read": Object.freeze({
    label: "Tabulatur • Tabs lesen", category: "notation", kind: "mix",
    levelSettingKey: "tabReadLevel", practiceNodeLevelKey: "tabReadLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "tab-ear": Object.freeze({
    label: "Tabulatur • Tab nach Gehör", category: "notation", kind: "mix",
    levelSettingKey: "tabEarLevel", practiceNodeLevelKey: "tabEarLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "tab-symbols": Object.freeze({
    label: "Tabulatur • Spielzeichen", category: "notation", kind: "mix",
    levelSettingKey: "tabSymbolsLevel", practiceNodeLevelKey: "tabSymbolsLevel",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "tab-chords": Object.freeze({
    label: "Tabulatur • Akkorde im Tab", category: "notation", kind: "mix",
    levelSettingKey: "tabChordsLevel", practiceNodeLevelKey: "tabChordsLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "tab-place": Object.freeze({
    label: "Tabulatur • Griffe setzen", category: "notation", kind: "mix",
    levelSettingKey: "tabPlaceLevel", practiceNodeLevelKey: "tabPlaceLevel",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "tab-dictation": Object.freeze({
    label: "Tabulatur • Tab-Diktat", category: "notation", kind: "mix",
    levelSettingKey: "tabDictationLevel", practiceNodeLevelKey: "tabDictationLevel",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  // Unterübungen „… treffen“ (Mikrofon, js/sing-match.js – nicht in MIX_MODE_CATALOG)
  "sing-interval": Object.freeze({
    label: "Intervalle treffen", category: "interval", kind: "sing",
    levelSettingKey: "singIntervalDifficulty", practiceNodeLevelKey: "singIntervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9]), supportsBpm: false,
    explorerMaxLevel: 3, dailyRoundLevels: null
  }),
  "sing-degree": Object.freeze({
    label: "Stufen treffen", category: "solfege", kind: "sing",
    levelSettingKey: "singDegreeDifficulty", practiceNodeLevelKey: "singDegreeDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "sing-voice": Object.freeze({
    label: "Eine Stimme nachsingen", category: "melody", kind: "sing",
    levelSettingKey: "singVoiceDifficulty", practiceNodeLevelKey: "singVoiceDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "sing-sight": Object.freeze({
    label: "Vom Blatt singen", category: "notation", kind: "sing",
    levelSettingKey: "singSightDifficulty", practiceNodeLevelKey: "singSightDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  "sing-melody": Object.freeze({
    label: "Melodien treffen", category: "melody", kind: "sing",
    levelSettingKey: "singMelodyDifficulty", practiceNodeLevelKey: "singMelodyDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  // Aktive MIDI-Spielübungen (js/midi-play.js – nicht in MIX_MODE_CATALOG)
  "midi-interval": Object.freeze({
    label: "Intervalle spielen", category: "interval", kind: "midi",
    levelSettingKey: "midiIntervalDifficulty", practiceNodeLevelKey: "midiIntervalDifficulty",
    levels: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9]), supportsBpm: false,
    explorerMaxLevel: 3, dailyRoundLevels: null
  }),
  "midi-chord": Object.freeze({
    label: "Akkorde greifen", category: "chords", kind: "midi",
    levelSettingKey: "midiChordDifficulty", practiceNodeLevelKey: "midiChordDifficulty",
    levels: Object.freeze([1, 2, 3, 4]), supportsBpm: false,
    explorerMaxLevel: 2, dailyRoundLevels: null
  }),
  "midi-scale": Object.freeze({
    label: "Tonleitern & Modi spielen", category: "modes", kind: "midi",
    levelSettingKey: "midiScaleDifficulty", practiceNodeLevelKey: "midiScaleDifficulty",
    levels: Object.freeze([1, 2, 3]), supportsBpm: false,
    explorerMaxLevel: null, dailyRoundLevels: null
  }),
  // Individuelle Intervall-Auswahl (kein Übe-Mix, 1 virtuelle Stufe)
  "interval-custom": Object.freeze({
    label: "Freie Tonart & Modi", category: "interval", kind: "custom",
    levelSettingKey: null, practiceNodeLevelKey: null,
    levels: Object.freeze([1]), supportsBpm: true,
    explorerMaxLevel: null, dailyRoundLevels: null
  })
});

// Auch beim initialen Profilimport verfügbar, noch vor notation.js.
const NOTATION_THEORY_MODES = Object.freeze(
  Object.keys(EXERCISE_MODE_REGISTRY).filter(mode => EXERCISE_MODE_REGISTRY[mode].notationTheory)
);

function isNotationTheoryMode(mode) {
  return NOTATION_THEORY_MODES.includes(mode);
}

const NOTATION_BUILD_MODES = Object.freeze(
  Object.keys(EXERCISE_MODE_REGISTRY).filter(mode => EXERCISE_MODE_REGISTRY[mode].intervalBuild)
);

function isNotationBuildMode(mode) {
  return NOTATION_BUILD_MODES.includes(mode);
}

function isNotationEntryMode(mode) {
  return isNotationBuildMode(mode) || mode === "notation-chord-build" || mode === "notation-melody-entry" || isScaleBuildMode(mode);
}

/** „Tonleitern bilden“: Jede Aufgabe bringt ihre Tonart selbst mit, deshalb ohne einstellbares Generalvorzeichen */
function isScaleBuildMode(mode) {
  return mode === "notation-scale-build";
}

const NOTATION_INTERVAL_MODES = Object.freeze(
  Object.keys(EXERCISE_MODE_REGISTRY).filter(mode => mode.startsWith("notation-interval-"))
);

/** Tab-Übungen stehen unter „Notation“, haben aber weder Schlüssel noch Vorzeichen (isNotationMode nimmt sie aus). */
const TAB_MODES = Object.freeze(
  Object.keys(EXERCISE_MODE_REGISTRY).filter(mode => mode.startsWith("tab-"))
);

/** Tab-Übungen, die es für Gitarre und Bass gibt */
const TAB_INSTRUMENT_MODES = Object.freeze(["tab-read", "tab-ear", "tab-place", "tab-dictation"]);

/** Gibt es diese Stufe für den Bass? Die Akkordstufen von „Griffe setzen“ gehören zur Gitarre. */
function hasTabInstrumentChoice(mode, level) {
  return TAB_INSTRUMENT_MODES.includes(mode) && !(mode === "tab-place" && Number(level) > 2);
}

function isTabMode(mode) {
  return TAB_MODES.includes(mode);
}

/** Leseübungen beginnen ohne Klang, der Ton kommt auf Wunsch oder nach der Antwort. level zählt nur bei „Spielzeichen“ */
function startsExerciseSilently(mode, level = getExerciseModeCurrentLevel(mode)) {
  if (mode === "tab-symbols" && Number(level) === 3) return false; // „Nach Gehör“
  return isNotationMode(mode) || ["tab-read", "tab-symbols", "tab-chords", "tab-place"].includes(mode);
}

function getExerciseModeSpec(mode) {
  return Object.prototype.hasOwnProperty.call(EXERCISE_MODE_REGISTRY, String(mode || ""))
    ? EXERCISE_MODE_REGISTRY[String(mode)]
    : null;
}

/**
 * Zentrale Hook-Registry für entkoppelte Übungsmodi.
 * Ein Modus-Modul registriert hier seine Verhaltens-Hooks an einer Stelle statt
 * über generators.js, playback.js, exercises.js, practice-insights.js & tutorial.js verteilt.
 */
const EXERCISE_MODE_HOOK_NAMES = Object.freeze([
  "generate",
  "resolveKey",
  "play",
  "playCompare",
  "successEcho",
  "listenOnlyReveal",
  "render",
  "renderAnswer",
  "syncHeader",
  "evaluate",
  "playReference",
  "referenceButtonLabel",
  "focusScope",
  "tutorialGroup",
  "tutorialMeta",
  "tutorialRecipe",
  "streakScope",
  "refreshLabels",
  "usesMinorKeySignature",
  "levelLabel"
]);

// Historischer Aufgabentyp-Alias: „cadence-endings“ und „cadence-endings-minor“ erzeugen ex.type === "cadence-ending"
const EXERCISE_TYPE_MODE_ALIASES = Object.freeze({
  "cadence-ending": "cadence-endings"
});

const EXERCISE_MODE_HANDLERS = Object.create(null);

function registerExerciseMode(modeOrModes, handlers) {
  const modes = Array.isArray(modeOrModes) ? modeOrModes : [modeOrModes];
  if (!handlers || typeof handlers !== "object") {
    throw new Error("registerExerciseMode: handlers muss ein Objekt sein.");
  }
  const hookKeys = Object.keys(handlers);
  for (const hook of hookKeys) {
    if (!EXERCISE_MODE_HOOK_NAMES.includes(hook)) {
      throw new Error(`registerExerciseMode: unbekannter Hook "${hook}"`);
    }
  }
  for (const rawMode of modes) {
    const mode = String(rawMode || "");
    if (!getExerciseModeSpec(mode)) {
      throw new Error(`registerExerciseMode: Modus "${mode}" fehlt in EXERCISE_MODE_REGISTRY`);
    }
    if (!EXERCISE_MODE_HANDLERS[mode]) {
      EXERCISE_MODE_HANDLERS[mode] = Object.create(null);
    }
    for (const hook of hookKeys) {
      if (handlers[hook] !== undefined) {
        EXERCISE_MODE_HANDLERS[mode][hook] = handlers[hook];
      }
    }
  }
}

function getExerciseModeHandlers(mode) {
  const rawKey = String(mode || "");
  const key = Object.prototype.hasOwnProperty.call(EXERCISE_TYPE_MODE_ALIASES, rawKey)
    ? EXERCISE_TYPE_MODE_ALIASES[rawKey]
    : rawKey;
  return Object.prototype.hasOwnProperty.call(EXERCISE_MODE_HANDLERS, key)
    ? EXERCISE_MODE_HANDLERS[key]
    : null;
}

function getExerciseModeHandler(mode, hookName) {
  const entry = getExerciseModeHandlers(mode);
  return entry && entry[hookName] !== undefined ? entry[hookName] : null;
}

function doesExerciseModeUseMinorKey(mode, level) {
  const fn = getExerciseModeHandler(mode, "usesMinorKeySignature");
  return typeof fn === "function" ? Boolean(fn(level, mode)) : false;
}

function isAuralMode(mode) {
  return mode === "aural-pulse" || mode === "aural-features" || mode === "aural-cadence";
}

function getExerciseModeLevelLabel(mode, level) {
  const fn = getExerciseModeHandler(mode, "levelLabel");
  return typeof fn === "function" ? fn(level, mode) : "";
}

function findRegisteredTutorialMeta(groupId, ex) {
  if (ex?.type) {
    const direct = getExerciseModeHandler(ex.type, "tutorialMeta");
    if (typeof direct === "function") return direct(ex, groupId || ex.type);
    if (direct && typeof direct === "object") return direct;
  }
  if (!groupId) return null;
  for (const mode of Object.keys(EXERCISE_MODE_HANDLERS)) {
    const entry = EXERCISE_MODE_HANDLERS[mode];
    if (!entry || !entry.tutorialMeta) continue;
    const grp = typeof entry.tutorialGroup === "string"
      ? entry.tutorialGroup
      : (typeof entry.tutorialGroup === "function" ? entry.tutorialGroup(ex || { type: mode }) : mode);
    if (grp === groupId) {
      return typeof entry.tutorialMeta === "function" ? entry.tutorialMeta(ex, groupId) : entry.tutorialMeta;
    }
  }
  return null;
}

function findRegisteredTutorialRecipe(groupId) {
  if (!groupId) return null;
  for (const mode of Object.keys(EXERCISE_MODE_HANDLERS)) {
    const entry = EXERCISE_MODE_HANDLERS[mode];
    if (!entry || !entry.tutorialRecipe) continue;
    // Eine Übung mit mehreren Einführungen (je nach Stufe) gibt eine Liste, jede nennt ihre Gruppe selbst
    if (Array.isArray(entry.tutorialRecipe)) {
      const recipe = entry.tutorialRecipe.find(item => item.groupId === groupId);
      if (recipe) return recipe;
      continue;
    }
    const grp = typeof entry.tutorialGroup === "string" ? entry.tutorialGroup : mode;
    if (grp === groupId) return entry.tutorialRecipe;
  }
  return null;
}

function getExerciseModeLevelSettingKey(mode) {
  return getExerciseModeSpec(mode)?.levelSettingKey || null;
}

function getExerciseModeCurrentLevel(mode, settings = (typeof state !== "undefined" ? state?.settings : null)) {
  const spec = getExerciseModeSpec(mode);
  if (!settings || !spec) return 1;
  if (!spec.levelSettingKey) return spec.levels[0] ?? 1;
  const val = settings[spec.levelSettingKey];
  return val != null ? val : (spec.levels[0] ?? 1);
}

/** Ist das die Einstiegsstufe, die im Lernweg vor Stufe 1 liegt (Registry-Feld `entryLevel`)? */
function isExerciseEntryLevel(mode, level) {
  const entry = getExerciseModeSpec(mode)?.entryLevel;
  return entry !== undefined && Number(level) === entry;
}

function doesExerciseModeSupportBpm(mode) {
  return Boolean(getExerciseModeSpec(mode)?.supportsBpm);
}

function buildModeSubCatalog(kind) {
  const out = {};
  for (const [mode, spec] of Object.entries(EXERCISE_MODE_REGISTRY)) {
    if (spec.kind === kind) {
      out[mode] = { label: spec.label, levels: spec.levels.slice() };
    }
  }
  return out;
}

const MIX_MODE_CATALOG = buildModeSubCatalog("mix");
const SING_MATCH_MODE_CATALOG = buildModeSubCatalog("sing");
const MIDI_PLAY_MODE_CATALOG = buildModeSubCatalog("midi");

function isSingMatchMode(mode) {
  return getExerciseModeSpec(mode)?.kind === "sing";
}

function isMidiPlayMode(mode) {
  return getExerciseModeSpec(mode)?.kind === "midi";
}

const SAVED_EXERCISES_MAX = 24;
const MIX_MAX_STEPS = 8;
const MIX_STEP_LIMIT_TYPES = ["tasks", "minutes"];
const MIX_STEP_DEFAULT_TASKS = 5;
const MIX_STEP_DEFAULT_MINUTES = 2;
const MIX_STEP_MIN_LIMIT = 1;
const MIX_STEP_MAX_LIMIT = 30;
const LEGACY_DEFAULT_MIX_IDS = new Set(["mix_warmup", "mix_intervals", "mix_groove"]);

function createDefaultMixes() {
  return [
    {
      id: "mix_warmup",
      title: "Morgen-Warmup",
      steps: [
        { mode: "solfege", level: 3, bpm: 0, limitType: "tasks", limitValue: 4 },
        { mode: "interval-melodic", level: 2, bpm: 0, limitType: "tasks", limitValue: 4 },
        { mode: "chord-arp-up", level: 1, bpm: 0, limitType: "tasks", limitValue: 4 }
      ]
    },
    {
      id: "mix_intervals",
      title: "Intervall-Fokus",
      steps: [
        { mode: "interval-melodic", level: 2, bpm: 0, limitType: "tasks", limitValue: 5 },
        { mode: "interval-melodic-down", level: 2, bpm: 0, limitType: "tasks", limitValue: 5 },
        { mode: "interval-harmonic", level: 2, bpm: 0, limitType: "minutes", limitValue: 2 }
      ]
    },
    {
      id: "mix_groove",
      title: "Timing & Blindflug",
      steps: [
        { mode: "rhythm-meter", level: 1, bpm: 0, limitType: "tasks", limitValue: 4 },
        { mode: "rhythm-tap", level: 4, bpm: 85, limitType: "minutes", limitValue: 2 }
      ]
    }
  ];
}

// Gemischte Prüfungen: jede Quelle trägt ihre eigenen Stufen- und Aufgabenoptionen.
const MIXED_EXAM_PRESETS = [
  {
    id: "mixed_d1_final", levelNumber: 1,
    title: () => tr("Kombi-Prüfung · Grundstufe", "Combined Exam · Foundation"),
    desc: () => tr("Takt, Intervalle bis zur Quinte, Noten und Dreiklänge.", "Meter, intervals up to the fifth, notes and triads."),
    slots: [
      { mode: "rhythm-meter", apply: { rhythmMeterDifficulty: 1 }, weight: 2 },
      { mode: "interval-melodic", apply: { intervalDifficulty: 11 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[11], weight: 3 },
      { mode: "notation-treble", apply: { notationDifficulty: 2 }, weight: 2 },
      { mode: "notation-key-id", apply: { notationDifficulty: 1 }, weight: 1 },
      { mode: "interval-chords", apply: { chordDifficulty: 1 }, weight: 2 },
      { mode: "notation-chords", apply: { notationDifficulty: 1 }, weight: 2 }
    ]
  },
  {
    id: "mixed_d2_final", levelNumber: 2,
    title: () => tr("Kombi-Prüfung · Aufbaustufe", "Combined Exam · Intermediate"),
    desc: () => tr("Rhythmusdiktat, Intervalle bis zur Oktave, Melodien, Tonarten und Akkorde.", "Rhythm dictation, intervals up to the octave, melodies, keys and chords."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 2 }, weight: 2 },
      { mode: "interval-harmonic", apply: { intervalDifficulty: 12 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[12], weight: 3 },
      { mode: "melody", apply: { melodyRange: "full", melodyStyle: "dictation" }, weight: 2, maxReplays: 2 },
      { mode: "notation-key-id", apply: { notationDifficulty: 3 }, weight: 1 },
      { mode: "notation-chords", apply: { notationDifficulty: 2 }, weight: 1 },
      { mode: "interval-chords", apply: { chordDifficulty: 2 }, weight: 1 }
    ]
  },
  {
    id: "mixed_d3_final", levelNumber: 3,
    title: () => tr("Kombi-Prüfung · Oberstufe", "Combined Exam · Advanced"),
    desc: () => tr("Tritonus, Umkehrungen, Septakkorde und Melodiediktat.", "Tritone, inversions, seventh chords and melodic dictation."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 8 }, weight: 2 },
      { mode: "interval-melodic-down", apply: { intervalDifficulty: 13 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13], weight: 2 },
      { mode: "chord-inversions", apply: { chordInversionDifficulty: 4 }, weight: 2 },
      { mode: "notation-chords", apply: { notationDifficulty: 4 }, weight: 2 },
      { mode: "melody", apply: { melodyRange: "long-minor", melodyStyle: "dictation", melodyKeyMode: "random" }, weight: 2, maxReplays: 2 }
    ]
  },
  {
    id: "mixed_school_final", levelNumber: 4, realExamDictation: true,
    title: () => tr("Kombi-Prüfung · Leistungsfach", "Combined Exam · Advanced School"),
    desc: () => tr("Hördiktate, Akkordtypen, Kadenzen und Schlussarten.", "Dictation, chord qualities, cadences and endings."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 8 }, weight: 2 },
      { mode: "interval-melodic", apply: { intervalDifficulty: 13, intervalMelodicThenHarmonic: true }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13], weight: 2 },
      { mode: "melody", apply: { melodyRange: "long-major", melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" }, weight: 2, maxReplays: 2 },
      { mode: "chord-type-inversion", apply: { chordTypeInversionDifficulty: 2 }, weight: 2 },
      { mode: "cadence-endings-minor", apply: { cadenceEndingDifficulty: 2 }, weight: 1 },
      { mode: "notation-interval-mixed", apply: { notationDifficulty: 7 }, weight: 1 }
    ]
  },
  {
    id: "mixed_college_final", levelNumber: 5, realExamDictation: true,
    title: () => tr("Kombi-Prüfung · Hochschulgrundlagen", "Combined Exam · College Foundations"),
    desc: () => tr("Intervalle, Akkordumkehrungen, Modulationen und Diktate.", "Intervals, chord voicings, modulations and dictation."),
    slots: [
      { mode: "rhythm-dictation", apply: { rhythmDictationDifficulty: 8 }, weight: 1 },
      { mode: "interval-harmonic", apply: { intervalDifficulty: 13 }, fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13], weight: 1 },
      { mode: "melody", apply: { melodyRange: "long-minor", melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" }, weight: 2, maxReplays: 2 },
      { mode: "chord-type-inversion", apply: { chordTypeInversionDifficulty: 4 }, weight: 2 },
      { mode: "cadence-minor", apply: { difficulty: 5, cadencePos: "random" }, weight: 1 },
      { mode: "modulation", apply: { modulationLevel: 4 }, weight: 1 },
      { mode: "notation-interval-mixed", apply: { notationDifficulty: 8 }, weight: 1 },
      { mode: "solfege", apply: { solfegeDifficulty: 18 }, weight: 1 }
    ]
  }
].map(preset => ({
  ...preset, category: "mixed", defaultCount: 10,
  modes: [...new Set(preset.slots.map(slot => slot.mode))]
}));

const EXAM_CATEGORY_LEVELS = {
  interval: {
    accent: "peach",
    presets: [
      {
        id: "interval_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Dur Grundlagen", en: "Level 1 • Major Foundations" },
        desc: {
          de: "Prime, gr. Terz, Quinte & Oktave (Aufwärts, Abwärts, Harmonisch & Grundton-Fläche)",
          en: "Unison, Maj 3rd, 5th & Octave (Ascending, Descending, Harmonic & Root Pad)"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 1, keyMode: "fixed" }
      },
      {
        id: "interval_dur_halves",
        levelNumber: 2,
        title: { de: "Stufe 2 • Dur-Intervalle 1–4 & 5–8", en: "Level 2 • Major Intervals 1–4 & 5–8" },
        desc: {
          de: "Prime bis Quarte & Quinte bis Oktave im Wechsel über leichte Tonarten",
          en: "Unison to 4th & 5th to octave alternating across easy keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        difficultyCycle: [2, 3],
        apply: { intervalDifficulty: 2, keyMode: "easy" }
      },
      {
        id: "interval_l2",
        levelNumber: 3,
        title: { de: "Stufe 3 • Alle Dur-Intervalle (1–8)", en: "Level 3 • All Major Intervals (1–8)" },
        desc: {
          de: "Alle 8 diatonischen Dur-Intervalle gemischt über leichte Tonarten (inkl. Grundton-Fläche)",
          en: "All 8 diatonic major intervals mixed across easy keys (incl. root pad)"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 4, keyMode: "easy" }
      },
      {
        id: "interval_minor_l1",
        levelNumber: 1,
        badge: { de: "Moll • Stufe 1", en: "Minor • Level 1" },
        title: { de: "Moll • Grundlagen", en: "Minor • Foundations" },
        desc: {
          de: "Prime, kl. Terz, Quinte & Oktave (Aufwärts, Abwärts, Harmonisch & Grundton-Fläche)",
          en: "Unison, Min 3rd, 5th & Octave (Ascending, Descending, Harmonic & Root Pad)"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 6, keyMode: "fixed" }
      },
      {
        id: "interval_minor_halves",
        levelNumber: 2,
        badge: { de: "Moll • Stufe 2", en: "Minor • Level 2" },
        title: { de: "Moll • Intervalle 1–4 & 5–8", en: "Minor • Intervals 1–4 & 5–8" },
        desc: {
          de: "Prime bis Quarte & Quinte bis Oktave im Wechsel über leichte Tonarten",
          en: "Unison to 4th & 5th to octave alternating across easy keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        difficultyCycle: [7, 8],
        apply: { intervalDifficulty: 7, keyMode: "easy" }
      },
      {
        id: "interval_minor_l2",
        levelNumber: 3,
        badge: { de: "Moll • Stufe 3", en: "Minor • Level 3" },
        title: { de: "Moll • Alle Intervalle (1–8)", en: "Minor • All Intervals (1–8)" },
        desc: {
          de: "Alle 8 Intervalle in Natürlich Moll inkl. kl. Terz, kl. Sexte & kl. Septime",
          en: "All 8 natural minor intervals incl. min 3rd, min 6th & min 7th"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 9, keyMode: "easy" }
      },
      {
        id: "interval_major_minor",
        levelNumber: 4,
        title: { de: "Stufe 4 • Dur & Moll gemischt", en: "Level 4 • Major & Minor Mixed" },
        desc: {
          de: "Alle 11 Dur- & Moll-Intervalle direkt gemischt (kl./gr. Terz, Sexte & Septime) in allen 12 Tonarten",
          en: "All 11 major & minor intervals mixed head-to-head (min/maj 3rd, 6th & 7th) across all 12 keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        fixedIntervalPool: ["P1", "M2", "m3", "M3", "P4", "P5", "m6", "M6", "m7", "M7", "P8"],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_l3",
        levelNumber: 5,
        title: { de: "Stufe 5 • Chromatisch (Alle 15 Intervalle)", en: "Level 5 • Chromatic (All 15 Intervals)" },
        desc: {
          de: "Gesamtes chromatisches Spektrum inkl. kl. Sekunde, Tritonus, kl./gr. Intervalle & Nonen",
          en: "Full chromatic spectrum incl. min 2nd, tritone, minor/major intervals & ninths"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      // Prüfungsnahe Intervall-Umfänge (eigener Abschnitt „Nach Umfang“, js/exam.js): genau die Mengen,
      // die D1–D3 und die Abitur-Gehörbildung verlangen – ohne Prime, auf- und abwärts sowie zusammen
      {
        id: "interval_range_5th",
        levelNumber: 1,
        examGroup: "range",
        title: { de: "Bis zur Quinte", en: "Up to the fifth" },
        desc: {
          de: "Kleine Sekunde bis reine Quinte (ohne Tritonus), aufwärts, abwärts & zusammen in allen Tonarten",
          en: "Minor second to perfect fifth (without the tritone), ascending, descending & harmonic in all keys"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic"],
        fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[11],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_range_octave",
        levelNumber: 2,
        examGroup: "range",
        title: { de: "Bis zur Oktave", en: "Up to the octave" },
        desc: {
          de: "Alle kleinen, großen & reinen Intervalle bis zur Oktave (ohne Tritonus), aufwärts, abwärts & zusammen",
          en: "All minor, major & perfect intervals up to the octave (no tritone), ascending, descending & harmonic"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic"],
        fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[12],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_range_tritone",
        levelNumber: 3,
        examGroup: "range",
        title: { de: "Bis zur Oktave mit Tritonus", en: "Up to the octave with tritone" },
        desc: {
          de: "Kleine Sekunde bis Oktave inklusive Tritonus, aufwärts, abwärts & zusammen",
          en: "Minor second to octave including the tritone, ascending, descending & harmonic"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic"],
        fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13],
        apply: { intervalDifficulty: 5, keyMode: "all" }
      },
      {
        id: "interval_custom",
        levelNumber: 6,
        badge: { de: "Freie Wahl", en: "Custom" },
        isCustomIntervalExam: true,
        title: { de: "Freie Tonart & Modi", en: "Custom Key & Modes" },
        desc: {
          de: "Prüfe deine selbst gewählte Tonart, Skala/Kirchentonart & Tonleiter-Ausschnitt unter Prüfungsbedingungen",
          en: "Test your chosen root key, scale/mode & scale range under full exam conditions"
        },
        modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"],
        apply: { intervalDifficulty: 10 }
      },
      {
        id: "midi_interval_l1",
        levelNumber: 1,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 1", en: "Play • Level 1" },
        title: { de: "Intervalle spielen • Grundlagen", en: "Play Intervals • Foundations" },
        desc: {
          de: "Prime, gr. Terz, Quinte & Oktave aufwärts auf dem Keyboard oder der Bildschirm-Klaviatur",
          en: "Unison, Maj 3rd, 5th & octave ascending on your keyboard or the on-screen keyboard"
        },
        modes: ["midi-interval"],
        apply: { midiIntervalDifficulty: 1, midiIntervalDirection: "up" }
      },
      {
        id: "midi_interval_l2",
        levelNumber: 2,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 2", en: "Play • Level 2" },
        title: { de: "Intervalle spielen • Alle Oktav-Intervalle", en: "Play Intervals • Full Octave" },
        desc: {
          de: "Alle 12 Intervalle bis zur Oktave aufwärts & abwärts gemischt spielen",
          en: "Play all 12 intervals up to the octave in mixed ascending & descending directions"
        },
        modes: ["midi-interval"],
        fixedIntervalPool: INTERVAL_RANGE_LEVEL_POOLS[13],
        apply: { midiIntervalDifficulty: 5, midiIntervalDirection: "mixed" }
      },
      {
        id: "midi_interval_l3",
        levelNumber: 3,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 3", en: "Play • Level 3" },
        title: { de: "Intervalle spielen • Profi (inkl. Nonen)", en: "Play Intervals • Pro (incl. Ninths)" },
        desc: {
          de: "Alle Intervalle inkl. Tritonus, kl. & gr. None in gemischten Richtungen",
          en: "All intervals incl. tritone, minor & major ninth in mixed directions"
        },
        modes: ["midi-interval"],
        apply: { midiIntervalDifficulty: 5, midiIntervalDirection: "mixed" }
      }
    ]
  },
  chords: {
    accent: "sage",
    presets: [
      {
        id: "chords_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Basis-Dreiklänge & Umkehrungen", en: "Level 1 • Basic Triads & Inversions" },
        desc: {
          de: "Dur, Moll, Vermindert, Übermäßig & Dreiklang-Umkehrungen (Arp ↗/↘, Akkord & Bass)",
          en: "Major, Minor, Diminished, Augmented & Triad Inversions (Arp ↗/↘, Block & Bass)"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 1, chordInversionDifficulty: 1, keyMode: "fixed" }
      },
      {
        id: "chords_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Septakkorde & Umkehrungen", en: "Level 2 • Seventh Chords & Inversions" },
        desc: {
          de: "Dreiklänge, sus4, Maj7, Dom7 & m7 sowie 1./2. Umkehrung in leichten Tonarten",
          en: "Triads, sus4, Maj7, Dom7 & m7 plus 1st/2nd inversions in easy keys"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 2, chordInversionDifficulty: 2, keyMode: "easy" }
      },
      {
        id: "chords_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Alle Vierklänge", en: "Level 3 • All Seventh Chords" },
        desc: {
          de: "Vollständiges Akkord- & Umkehrungsspektrum (inkl. m7, m7♭5 & 3. Umkehrung)",
          en: "Full chord quality & inversion spectrum (incl. m7, m7♭5 & 3rd inversion)"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 3, chordInversionDifficulty: 3, keyMode: "easy" }
      },
      {
        id: "chords_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Profi-Harmonik", en: "Level 4 • Pro Harmony" },
        desc: {
          de: "Alle Akkordtypen & Umkehrungen in allen 12 Tonarten",
          en: "All chord types & inversions modulated across all 12 keys"
        },
        modes: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
        apply: { chordDifficulty: 3, chordInversionDifficulty: 3, keyMode: "all" }
      },
      // Prüfungsnah (examGroup "range", eigener Abschnitt, im Entdecker-Modus ausgeblendet):
      // gleiche Inhalte wie die Übestufen Akkorde 5 und „Akkordtyp + Stellung“ 2 und 4
      {
        id: "chords_exam_spectrum",
        levelNumber: 1,
        examGroup: "range",
        title: { de: "Akkordtypen vierstimmig", en: "Four-part chord qualities" },
        desc: {
          de: "Dur, Moll, übermäßig, D7, maj7, m7, °7 sowie Dur und Moll mit großer Sexte – Grundstellung, enge Lage, alle Tonarten",
          en: "Major, minor, augmented, dom7, maj7, m7, °7 plus major and minor with added sixth – root position, close voicing, all keys"
        },
        modes: ["interval-chords"],
        apply: { chordDifficulty: 5, keyMode: "all" }
      },
      {
        id: "chords_exam_type_inv_triads",
        levelNumber: 2,
        examGroup: "range",
        title: { de: "Dreiklänge: Typ + Stellung", en: "Triads: quality + inversion" },
        desc: {
          de: "Dur, Moll und vermindert in Grundstellung, Sext- oder Quartsextakkord – vierstimmig in enger und weiter Lage",
          en: "Major, minor and diminished in root position, first or second inversion – four-part in close and open voicing"
        },
        modes: ["chord-type-inversion"],
        apply: { chordTypeInversionDifficulty: 2, keyMode: "all" }
      },
      {
        id: "chords_exam_type_inv_all",
        levelNumber: 3,
        examGroup: "range",
        title: { de: "Drei- und Vierklänge: Typ + Stellung", en: "Triads & sevenths: quality + inversion" },
        desc: {
          de: "Dreiklänge sowie D7, maj7, m7 und ø7 mit allen Umkehrungen – vierstimmig in enger und weiter Lage",
          en: "Triads plus dom7, maj7, m7 and ø7 with all inversions – four-part in close and open voicing"
        },
        modes: ["chord-type-inversion"],
        apply: { chordTypeInversionDifficulty: 4, keyMode: "all" }
      },
      {
        id: "midi_chord_l1",
        levelNumber: 1,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 1", en: "Play • Level 1" },
        title: { de: "Akkorde greifen • Dur & Moll", en: "Play Chords • Major & Minor" },
        desc: {
          de: "Dur- und Moll-Dreiklänge direkt auf dem Keyboard oder der Bildschirm-Klaviatur greifen",
          en: "Play major and minor triads directly on your keyboard or the on-screen keyboard"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 1 }
      },
      {
        id: "midi_chord_l2",
        levelNumber: 2,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 2", en: "Play • Level 2" },
        title: { de: "Akkorde greifen • Alle Dreiklänge", en: "Play Chords • All Triads" },
        desc: {
          de: "Dur, Moll, vermindert & übermäßig in allen Tonarten greifen",
          en: "Play major, minor, diminished & augmented triads across all keys"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 2 }
      },
      {
        id: "midi_chord_l3",
        levelNumber: 3,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 3", en: "Play • Level 3" },
        title: { de: "Akkorde greifen • Umkehrungen", en: "Play Chords • Inversions" },
        desc: {
          de: "Dreiklänge in Grundstellung, 1. und 2. Umkehrung mit Basston-Prüfung",
          en: "Triads in root position, 1st and 2nd inversion with bass-note check"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 3 }
      },
      {
        id: "midi_chord_l4",
        levelNumber: 4,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 4", en: "Play • Level 4" },
        title: { de: "Akkorde greifen • Vierklänge (Sept)", en: "Play Chords • 7th Chords" },
        desc: {
          de: "Maj7, Dominant-Sept, Moll-7 & Halbvermindert-7 sicher greifen",
          en: "Play Maj7, Dom7, Min7 & Half-diminished 7th chords"
        },
        modes: ["midi-chord"],
        apply: { midiChordDifficulty: 4 }
      }
    ]
  },
  cadence: {
    accent: "sage",
    presets: [
      {
        id: "cadence_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Grundfunktionen", en: "Level 1 • Primary Functions" },
        desc: {
          de: "I, IV, V & vi an fester Zielposition (Takt 4) in C-Dur",
          en: "I, IV, V & vi on fixed target bar 4 in C Major"
        },
        modes: ["cadence"],
        apply: { difficulty: 1, cadencePos: "last", keyMode: "fixed" }
      },
      {
        id: "cadence_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Erweiterte Diatonik", en: "Level 2 • Extended Diatonic" },
        desc: {
          de: "I, ii, iii, IV, V & vi in leichten Tonarten",
          en: "I, ii, iii, IV, V & vi across easy keys"
        },
        modes: ["cadence"],
        apply: { difficulty: 2, cadencePos: "last", keyMode: "easy" }
      },
      {
        id: "cadence_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • V7 & Zwischendominante", en: "Level 3 • V7 & Secondary Dominant" },
        desc: {
          de: "7 Stufen inkl. V7 & V/V mit wechselndem Ziel-Takt (1–4)",
          en: "7 degrees incl. V7 & V/V with randomized target bar (1–4)"
        },
        modes: ["cadence"],
        apply: { difficulty: 3, cadencePos: "random", keyMode: "easy" }
      },
      {
        id: "cadence_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Meister-Harmonik", en: "Level 4 • Master Harmony" },
        desc: {
          de: "9 Akkorde inkl. ♭II7 (Tritonus-Substitut), zufälliger Takt & alle 12 Tonarten",
          en: "9 chords incl. ♭II7 (tritone substitute), random bar & all 12 keys"
        },
        modes: ["cadence"],
        apply: { difficulty: 4, cadencePos: "random", keyMode: "all" }
      },
      {
        id: "cadence_minor_l1",
        levelNumber: 1,
        title: { de: "Moll • Grundfunktionen", en: "Minor • Primary Functions" },
        desc: {
          de: "i, iv, V & VI an fester Zielposition (Takt 4) in c-Moll",
          en: "i, iv, V & VI on fixed target bar 4 in C minor"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 1, cadencePos: "last", keyMode: "fixed" }
      },
      {
        id: "cadence_minor_l2",
        levelNumber: 2,
        title: { de: "Moll • Erweiterte Diatonik", en: "Minor • Extended Diatonic" },
        desc: {
          de: "Alle leitereigenen Moll-Stufen inkl. v & V in leichten Tonarten",
          en: "All diatonic minor degrees incl. v & V across easy keys"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 2, cadencePos: "last", keyMode: "easy" }
      },
      {
        id: "cadence_minor_l3",
        levelNumber: 3,
        title: { de: "Moll • V7, V/V & Neapolitaner", en: "Minor • V7, V/V & Neapolitan" },
        desc: {
          de: "8 Stufen inkl. V7, V/V & N6 mit wechselndem Ziel-Takt (1–4)",
          en: "8 degrees incl. V7, V/V & N6 with randomized target bar (1–4)"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 3, cadencePos: "random", keyMode: "easy" }
      },
      {
        id: "cadence_minor_l4",
        levelNumber: 4,
        title: { de: "Moll • Meister-Harmonik", en: "Minor • Master Harmony" },
        desc: {
          de: "Moll-ii–V (iiø7), ♭II7, zufälliger Takt & alle 12 Tonarten",
          en: "Minor ii–V (iiø7), ♭II7, random bar & all 12 keys"
        },
        modes: ["cadence-minor"],
        apply: { difficulty: 4, cadencePos: "random", keyMode: "all" }
      },
      // Prüfungsnah (B6, examGroup "range", eigener Abschnitt, im Entdecker-Modus ausgeblendet):
      // gleiche Inhalte wie die Schlussarten-Stufen 1, 2 und 4 bzw. Kadenz-Stufe 5, jeweils Dur und Moll gemischt
      {
        id: "cadence_endings_open",
        levelNumber: 1,
        examGroup: "range",
        title: { de: "Ganz- oder Halbschluss", en: "Authentic or half cadence" },
        desc: {
          de: "Schluss auf der Tonika oder offen auf der Dominante – Grundstellung, Dur und Moll",
          en: "Ending on the tonic or left open on the dominant – root position, major and minor"
        },
        modes: ["cadence-endings", "cadence-endings-minor"],
        apply: { cadenceEndingDifficulty: 1, keyMode: "easy" }
      },
      {
        id: "cadence_endings_three",
        levelNumber: 2,
        examGroup: "range",
        title: { de: "Ganz-, Halb- oder Trugschluss", en: "Authentic, half or deceptive" },
        desc: {
          de: "Drei Schlussarten in Grundstellung, Dur und Moll in leichten Tonarten",
          en: "Three cadence types in root position, major and minor in easy keys"
        },
        modes: ["cadence-endings", "cadence-endings-minor"],
        apply: { cadenceEndingDifficulty: 2, keyMode: "easy" }
      },
      {
        id: "cadence_endings_all",
        levelNumber: 3,
        examGroup: "range",
        title: { de: "Alle vier Schlussarten mit Umkehrungen", en: "All four cadences with inversions" },
        desc: {
          de: "Ganz-, Halb-, Trug- und Plagalschluss mit I⁶, ii⁶, Quartsextvorhalt und V⁷ – alle 12 Tonarten",
          en: "Authentic, half, deceptive and plagal with I⁶, ii⁶, cadential six-four and V⁷ – all 12 keys"
        },
        modes: ["cadence-endings", "cadence-endings-minor"],
        apply: { cadenceEndingDifficulty: 4, keyMode: "all" }
      },
      {
        id: "cadence_inversions",
        levelNumber: 4,
        examGroup: "range",
        title: { de: "Kadenzakkorde mit Stellung", en: "Cadence chords with position" },
        desc: {
          de: "Akkord und Umkehrung bestimmen: I⁶, I⁶₄, ii⁶, ii⁶₅, V⁶, V⁶₅ u. a. an zufälliger Stelle, Dur und Moll",
          en: "Name chord and inversion: I⁶, I⁶₄, ii⁶, ii⁶₅, V⁶, V⁶₅ and more in a random bar, major and minor"
        },
        modes: ["cadence", "cadence-minor"],
        apply: { difficulty: 5, cadencePos: "random", keyMode: "easy" }
      }
    ]
  },
  solfege: {
    accent: "peach",
    presets: [
      {
        id: "solfege_dur_halves",
        levelNumber: 1,
        title: { de: "Stufe 1 • Dur Hälften (Do–Fa & Sol–Do)", en: "Level 1 • Major Halves (Do–Fa & Sol–Do)" },
        desc: {
          de: "Untere (Do–Fa) & obere (Sol–Do) Tonleiter-Hälfte im Wechsel in C-Dur (1 Oktave)",
          en: "Lower (Do–Fa) & upper (Sol–Do) scale halves alternating in C Major (1 octave)"
        },
        modes: ["solfege"],
        difficultyCycle: [1, 2],
        apply: { solfegeDifficulty: 1 }
      },
      {
        id: "solfege_l1",
        levelNumber: 2,
        title: { de: "Stufe 2 • Dur-Tonleiter (C-Dur, 1 Okt.)", en: "Level 2 • Major Scale (C Major, 1 Oct.)" },
        desc: {
          de: "Alle 7 Dur-Stufen (Do–Ti) mit fester C-Dur-Kadenz in einer Oktave",
          en: "All 7 major degrees (Do–Ti) anchored in C Major within 1 octave"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 3 }
      },
      {
        id: "solfege_l4",
        levelNumber: 3,
        title: { de: "Stufe 3 • Dur Feste Tonart (Mehrere Okt.)", en: "Level 3 • Major Fixed Key (Multi-Oct.)" },
        desc: {
          de: "Alle 7 Dur-Stufen in einer konstanten Nicht-C-Tonart über mehrere Oktaven",
          en: "All 7 major degrees in a steady non-C key across multiple octaves"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 6 }
      },
      {
        id: "solfege_l6",
        levelNumber: 4,
        title: { de: "Stufe 4 • Dur Tonartwechsel (Mehrere Okt.)", en: "Level 4 • Major Key Changes (Multi-Oct.)" },
        desc: {
          de: "Jede Frage wechselt in eine neue Dur-Tonart & Oktavlage",
          en: "Every question shifts to a new major key & octave register"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 8 }
      },
      {
        id: "solfege_minor_halves",
        levelNumber: 1,
        badge: { de: "Moll • Stufe 1", en: "Minor • Level 1" },
        title: { de: "Moll • Hälften (Do–Fa & Sol–Do)", en: "Minor • Halves (Do–Fa & Sol–Do)" },
        desc: {
          de: "Untere (Do–Fa) & obere (Sol–Do) Moll-Hälfte im Wechsel in c-Moll (1 Oktave)",
          en: "Lower (Do–Fa) & upper (Sol–Do) minor halves alternating in C Minor (1 octave)"
        },
        modes: ["solfege"],
        difficultyCycle: [9, 10],
        apply: { solfegeDifficulty: 9 }
      },
      {
        id: "solfege_minor_l1",
        levelNumber: 2,
        badge: { de: "Moll • Stufe 2", en: "Minor • Level 2" },
        title: { de: "Moll • Ganze Tonleiter (c-Moll, 1 Okt.)", en: "Minor • Full Scale (C Minor, 1 Oct.)" },
        desc: {
          de: "Alle 7 Stufen in Natürlich Moll (Do–Re–Me–Fa–Sol–Le–Te) in c-Moll",
          en: "All 7 Natural Minor degrees (Do–Re–Me–Fa–Sol–Le–Te) anchored in C Minor"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 11 }
      },
      {
        id: "solfege_minor_l3",
        levelNumber: 3,
        badge: { de: "Moll • Stufe 3", en: "Minor • Level 3" },
        title: { de: "Moll • Feste Tonart (Mehrere Okt.)", en: "Minor • Fixed Key (Multi-Oct.)" },
        desc: {
          de: "Alle 7 Moll-Stufen in einer konstanten Nicht-c-Tonart über mehrere Oktaven",
          en: "All 7 minor degrees in a steady non-C minor key across multiple octaves"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 14 }
      },
      {
        id: "solfege_minor_l4",
        levelNumber: 4,
        badge: { de: "Moll • Stufe 4", en: "Minor • Level 4" },
        title: { de: "Moll • Tonartwechsel (Mehrere Okt.)", en: "Minor • Key Changes (Multi-Oct.)" },
        desc: {
          de: "Jede Frage wechselt in eine neue Moll-Tonart & Oktavlage",
          en: "Every question shifts to a new minor key & octave register"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 16 }
      },
      {
        id: "solfege_major_minor",
        levelNumber: 5,
        badge: { de: "Meister", en: "Master" },
        title: { de: "Dur & Moll im Wechsel", en: "Major & Minor Mixed" },
        desc: {
          de: "Jede Frage wechselt zwischen Dur- (I–vi–IV–V) & Moll-Tonarten (i–VI–iv–V)",
          en: "Every question alternates between rotating Major (I–vi–IV–V) & Minor (i–VI–iv–V) keys"
        },
        modes: ["solfege"],
        difficultyCycle: [7, 15],
        apply: { solfegeDifficulty: 7 }
      },
      {
        id: "solfege_custom",
        levelNumber: 6,
        badge: { de: "Freie Wahl", en: "Custom" },
        isCustomSolfegeExam: true,
        title: { de: "Eigene Tonart (Dur & Moll)", en: "Custom Key (Major & Minor)" },
        desc: {
          de: "Prüfe deine selbst gewählte Dur- oder Moll-Tonart, Tonraum & Oktave unter Prüfungsbedingungen",
          en: "Test your chosen major or minor key, scale range & octave under full exam conditions"
        },
        modes: ["solfege"],
        apply: { solfegeDifficulty: 17 }
      }
    ]
  },
  modes: {
    accent: "sage",
    presets: [
      {
        id: "modes_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Basis-Modi", en: "Level 1 • Core Modes" },
        desc: {
          de: "Ionisch, Äolisch, Dorisch & Mixolydisch, beim Charakterton auch Lydisch",
          en: "Ionian, Aeolian, Dorian & Mixolydian, plus Lydian for the color tone"
        },
        modes: ["modes-scale", "modes-char", "modes-cadence"],
        apply: { modesScaleDifficulty: 1, modesCharDifficulty: 1, modesCadenceDifficulty: 1 }
      },
      {
        id: "modes_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Erweiterte Modi", en: "Level 2 • Extended Modes" },
        desc: {
          de: "Zusätzlich Lydisch, Phrygisch & Lokrisch in leichten Tonarten",
          en: "Adds Lydian, Phrygian & Locrian across easy root pitches"
        },
        modes: ["modes-scale", "modes-char", "modes-cadence"],
        apply: { modesScaleDifficulty: 2, modesCharDifficulty: 2, modesCadenceDifficulty: 2 }
      },
      {
        id: "modes_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Alle 7 Modi + Harmonisch Moll", en: "Level 3 • All 7 Modes + Harmonic Minor" },
        desc: {
          de: "Zusätzlich Harmonisch Moll, mit freien Grundtönen",
          en: "Adds Harmonic Minor over rotating root notes"
        },
        modes: ["modes-scale", "modes-char", "modes-cadence"],
        apply: { modesScaleDifficulty: 3, modesCharDifficulty: 3, modesCadenceDifficulty: 2, keyMode: "random" }
      },
      {
        id: "midi_scale_l1",
        levelNumber: 1,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 1", en: "Play • Level 1" },
        title: { de: "Tonleitern spielen • Dur & Moll", en: "Play Scales • Major & Minor" },
        desc: {
          de: "Dur- und natürliche Moll-Tonleitern komplett aufwärts durchspielen (anteilige Wertung)",
          en: "Play major and natural minor scales ascending in full (partial credit per step)"
        },
        modes: ["midi-scale"],
        apply: { midiScaleDifficulty: 1 }
      },
      {
        id: "midi_scale_l2",
        levelNumber: 2,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 2", en: "Play • Level 2" },
        title: { de: "Modi spielen • Alle 7 Kirchentonarten", en: "Play Modes • All 7 Church Modes" },
        desc: {
          de: "Ionisch bis Lokrisch aufwärts durchspielen mit stufengenauer Fehler-Rückschau",
          en: "Play Ionian through Locrian ascending with step-by-step error review"
        },
        modes: ["midi-scale"],
        apply: { midiScaleDifficulty: 2 }
      },
      {
        id: "midi_scale_l3",
        levelNumber: 3,
        examGroup: "play",
        badge: { de: "Spielen • Stufe 3", en: "Play • Level 3" },
        title: { de: "Skalen spielen • Erweitert (+ Pent./Harm.)", en: "Play Scales • Extended (+ Pent./Harm.)" },
        desc: {
          de: "Alle Kirchentonarten plus Pentatonik, Harmonisch & Melodisch Moll durchspielen",
          en: "Play all church modes plus pentatonic, harmonic & melodic minor"
        },
        modes: ["midi-scale"],
        apply: { midiScaleDifficulty: 3 }
      }
    ]
  },
  melody: {
    accent: "peach",
    presets: [
      {
        id: "melody_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Do–Fa (C-Dur)", en: "Level 1 • Do–Fa (C Major)" },
        desc: {
          de: "Rhythmische 4–5-Ton-Melodien im unteren Tetrachord (1 Oktave, C-Dur)",
          en: "Rhythmic 4–5 note melodies in the lower tetrachord (single octave, C Major)"
        },
        modes: ["melody"],
        apply: { melodyRange: "do-fa", melodyKeyMode: "fixed", melodyOctaveMode: "single", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Sol–Do (C-Dur)", en: "Level 2 • Sol–Do (C Major)" },
        desc: {
          de: "Rhythmische 4–6-Ton-Melodien im oberen Tetrachord inkl. Leitton Ti",
          en: "Rhythmic 4–6 note melodies in the upper tetrachord incl. leading tone Ti"
        },
        modes: ["melody"],
        apply: { melodyRange: "sol-do", melodyKeyMode: "fixed", melodyOctaveMode: "single", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Ganze Tonart (Zufallstonarten)", en: "Level 3 • Full Scale (Random Keys)" },
        desc: {
          de: "Rhythmische 4–6-Ton-Phrasen Do–Do mit wechselnden Tonarten (1 Oktave)",
          en: "Rhythmic 4–6 note phrases Do–Do across randomized keys (single octave)"
        },
        modes: ["melody"],
        apply: { melodyRange: "full", melodyKeyMode: "random", melodyOctaveMode: "single", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Meister (Mehrere Oktaven)", en: "Level 4 • Master (Multi-Octave)" },
        desc: {
          de: "Alle Töne, wechselnde Tonarten, Oktavlagen & echte Phrasen-Rhythmik",
          en: "Full scale, random keys, octave registers & expressive phrase rhythms"
        },
        modes: ["melody"],
        apply: { melodyRange: "full", melodyKeyMode: "random", melodyOctaveMode: "multi", melodyStyle: "rhythmic", melodyPulse: true }
      },
      {
        id: "melody_l5",
        levelNumber: 5,
        title: { de: "Stufe 5 • Kombi-Melodiediktat", en: "Level 5 • Full Melody Dictation" },
        desc: {
          de: "Tonhöhe & Rhythmus gemeinsam heraushören (4–6 Töne, Do–Do)",
          en: "Identify both pitch & note values together (4–6 notes, Do–Do)"
        },
        modes: ["melody"],
        apply: { melodyRange: "full", melodyKeyMode: "random", melodyOctaveMode: "single", melodyStyle: "dictation", melodyPulse: true }
      }
    ]
  },
  rhythm: {
    accent: "lilac",
    presets: [
      {
        id: "rhythm_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Puls & Grundbausteine", en: "Level 1 • Pulse & Basics" },
        desc: {
          de: "Basis-Taktarten, Viertel/Achtel-Diktat, Nachklopfen & Groove-Stile",
          en: "Core meters, quarter/eighth dictation, tap-back & groove styles"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 1, rhythmDictationDifficulty: 1, rhythmTapDifficulty: 1, rhythmGrooveDifficulty: 1 }
      },
      {
        id: "rhythm_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Synkopen & Offbeats", en: "Level 2 • Syncopation & Offbeats" },
        desc: {
          de: "Pausen, Triolen, 6/8 & 2/4 sowie Offbeat-Akzente",
          en: "Rests, triplets, 6/8 & 2/4 meters plus offbeat accents"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 2, rhythmDictationDifficulty: 2, rhythmTapDifficulty: 2, rhythmGrooveDifficulty: 2 }
      },
      {
        id: "rhythm_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Triolen, 16tel & Pocket", en: "Level 3 • Triplets, 16ths & Pocket" },
        desc: {
          de: "Komplexe Diktate, Präzisions-Tap (±70 ms) & Mikro-Timing",
          en: "Complex dictation, precision tap (±70 ms) & micro-timing"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 3, rhythmDictationDifficulty: 3, rhythmTapDifficulty: 3, rhythmGrooveDifficulty: 3 }
      },
      {
        id: "rhythm_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Profi & Blindflug", en: "Level 4 • Pro & Blind Mode" },
        desc: {
          de: "Ungerade Takte (5/4, 7/8), feinstes Mikro-Timing & Blindflug-Klopfen",
          en: "Odd meters (5/4, 7/8), fine micro-timing & blind-mode tapping"
        },
        modes: ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"],
        apply: { rhythmMeterDifficulty: 3, rhythmDictationDifficulty: 3, rhythmTapDifficulty: 4, rhythmGrooveDifficulty: 4 }
      }
    ]
  },
  production: {
    accent: "lilac",
    presets: [
      {
        id: "prod_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Hauptbänder", en: "Level 1 • Main Bands" },
        desc: {
          de: "5 Sinustöne und 6 EQ-Bänder im Pink Noise, 125 Hz bis 4 kHz (+10 dB)",
          en: "5 sine tones and 6 EQ bands in pink noise, 125 Hz to 4 kHz (+10 dB)"
        },
        modes: ["prod-tone", "prod-eq-noise"],
        apply: { prodToneDifficulty: 1, prodEqNoiseDifficulty: 1 }
      },
      {
        id: "prod_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • 8 Oktavbänder", en: "Level 2 • 8 Octave Bands" },
        desc: {
          de: "Klassische 8 Studio-Bänder mit mittlerem EQ-Boost (+8,5 dB • Q 2,6)",
          en: "Classic 8 studio octave bands with moderate boost (+8.5 dB • Q 2.6)"
        },
        modes: ["prod-tone", "prod-eq-noise"],
        apply: { prodToneDifficulty: 2, prodEqNoiseDifficulty: 2 }
      },
      {
        id: "prod_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • ISO-Terzbänder", en: "Level 3 • ISO Third-Octaves" },
        desc: {
          de: "Chirurgisches Mixing: 12 Töne und 10 EQ-Bänder mit schmalem Q 4,2 (+7 dB)",
          en: "Surgical mixing: 12 tones and 10 EQ bands with narrow Q 4.2 (+7 dB)"
        },
        modes: ["prod-tone", "prod-eq-noise"],
        apply: { prodToneDifficulty: 3, prodEqNoiseDifficulty: 3 }
      },
      {
        id: "prod_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Stereobild & Panorama", en: "Level 4 • Soundstage & Panorama" },
        desc: {
          de: "Instrumente im 7-Zonen-Stereobild voller Studio-Mixes orten",
          en: "Pinpoint instruments across 7 stereo zones inside full studio mixes"
        },
        modes: ["prod-soundstage"],
        apply: { prodSoundstageDifficulty: 2 }
      },
      {
        id: "prod_l5",
        levelNumber: 5,
        title: { de: "Stufe 5 • Studio-Mix: EQ & Balance", en: "Level 5 • Studio Mix: EQ & Balance" },
        desc: {
          de: "EQ-Boost/Cut und Lautstärke-Balance direkt im Band-Mix hören",
          en: "Hear EQ boost/cut and volume balance directly inside the band mix"
        },
        modes: ["prod-eq-mix", "prod-balance"],
        apply: { prodEqMixDifficulty: 2, prodBalanceDifficulty: 2 }
      },
      {
        id: "prod_l6",
        levelNumber: 6,
        title: { de: "Stufe 6 • Mixing-Praxis: Raum & Dynamik", en: "Level 6 • Mixing Practice: Space & Dynamics" },
        desc: {
          de: "Raumgrößen, Hallfahnen und Kompressions-Stärke im Band-Mix erkennen",
          en: "Recognize room sizes, reverb tails, and compression amount in the band mix"
        },
        modes: ["prod-reverb", "prod-comp"],
        apply: { prodReverbDifficulty: 3, prodCompDifficulty: 2 }
      }
    ]
  },
  notation: {
    accent: "lilac",
    presets: [
      {
        id: "notation_l1",
        levelNumber: 1,
        title: { de: "Stufe 1 • Violin & Bass (Im System)", en: "Level 1 • Treble & Bass (On Staff)" },
        desc: {
          de: "5 Linien & 4 Zwischenräume ohne Hilfslinien (Stammtöne)",
          en: "5 lines & 4 spaces with no ledger lines (natural notes)"
        },
        modes: ["notation-treble", "notation-bass"],
        apply: { notationDifficulty: 1, notationKeyMode: "none" }
      },
      {
        id: "notation_l2",
        levelNumber: 2,
        title: { de: "Stufe 2 • Alle Schlüssel (±2 Hilfslinien)", en: "Level 2 • All Clefs (±2 Ledgers)" },
        desc: {
          de: "Violinschlüssel, Bassschlüssel & Altschlüssel bis zu 2 Hilfslinien",
          en: "Treble, Bass & Alto clefs with up to 2 ledger lines"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 2, notationKeyMode: "none" }
      },
      {
        id: "notation_l3",
        levelNumber: 3,
        title: { de: "Stufe 3 • Bis 3 Hilfslinien (Alle Schlüssel)", en: "Level 3 • Up to 3 Ledger Lines (All Clefs)" },
        desc: {
          de: "Voller Umfang mit bis zu 3 Hilfslinien nach oben und unten",
          en: "Full range with up to 3 ledger lines above and below the staff"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 3, notationKeyMode: "none" }
      },
      {
        id: "notation_l4",
        levelNumber: 4,
        title: { de: "Stufe 4 • Meisterprüfung (3 Hilfslinien + ♯/♭)", en: "Level 4 • Mastery (3 Ledgers + ♯/♭)" },
        desc: {
          de: "Alle 3 Schlüssel, bis 3 Hilfslinien beidseitig & Vorzeichen (♯/♭)",
          en: "All 3 clefs, up to 3 ledger lines both ways & accidentals (♯/♭)"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 4, notationKeyMode: "none" }
      },
      {
        id: "notation_l5",
        levelNumber: 5,
        title: { de: "Stufe 5 • Blattspiel Tonarten (1–2 ♯/♭)", en: "Level 5 • Key Signatures (1–2 ♯/♭)" },
        desc: {
          de: "G-, D-, F- & B-Dur im Notensystem (±2 Hilfslinien) mit vorgegebenen Vorzeichen",
          en: "G, D, F & Bb Major key signatures on the staff (±2 ledgers)"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 2, notationKeyMode: "easy" }
      },
      {
        id: "notation_l6",
        levelNumber: 6,
        title: { de: "Stufe 6 • Alle Tonarten + ♮ (1–6 ♯/♭)", en: "Level 6 • All Key Signatures + ♮ (1–6 ♯/♭)" },
        desc: {
          de: "Alle 12 Vorzeichen-Tonarten (±3 Hilfslinien) inklusive Auflösungszeichen (♮)",
          en: "All 12 key signatures (±3 ledgers) including natural signs (♮)"
        },
        modes: ["notation-treble", "notation-bass", "notation-alto"],
        apply: { notationDifficulty: 4, notationKeyMode: "all" }
      },
      {
        id: "notation_l7",
        levelNumber: 7,
        title: { de: "Stufe 7 • Symbole, Begriffe & Ablauf", en: "Level 7 • Symbols, Terms & Roadmaps" },
        desc: {
          de: "Dynamik, Tempo, Artikulation, Verzierungen, Coda, Segno & Spielreihenfolgen",
          en: "Dynamics, tempo, articulation, ornaments, Coda, Segno & score roadmaps"
        },
        modes: ["notation-symbols"],
        apply: { notationDifficulty: 5, notationKeyMode: "none" }
      },
      {
        id: "notation_l8",
        levelNumber: 8,
        title: { de: "Stufe 8 • Intervalle lesen", en: "Level 8 • Reading intervals" },
        desc: {
          de: "Melodische und harmonische Intervalle bis zur Oktave in drei Schlüsseln",
          en: "Melodic and harmonic intervals up to the octave in three clefs"
        },
        modes: ["notation-interval-melodic", "notation-interval-harmonic"],
        apply: { notationDifficulty: 6, notationKeyMode: "easy" }
      }
    ]
  },
  mixed: { accent: "lilac", presets: MIXED_EXAM_PRESETS }
};

// Prüfungs-Snapshots (Wiedergabe & Notenbild in der Auswertung) haben je Übungsart eine andere Form.
// Statt eines Schemas pro Art gelten strukturelle Grenzen: nur JSON-Grundtypen, begrenzte Tiefe/Länge,
// harmlose Schlüsselnamen. Felder, die als Bezeichner in SVG/HTML oder Nachschlage-Tabellen landen,
// dürfen nur aus einfachen Zeichen bestehen (kein Markup aus manipulierten Sicherungen).
const EXAM_SNAPSHOT_LIMITS = Object.freeze({ maxDepth: 4, maxKeys: 40, maxArray: 128, maxString: 240, maxNodes: 2500 });
const EXAM_SNAPSHOT_KEY_RE = /^[A-Za-z][A-Za-z0-9_]{0,39}$/;
const EXAM_SNAPSHOT_ID_FIELDS = new Set([
  "type", "clefId", "keySignatureId", "svgKey", "flowScenarioId", "promptKind", "melodyStyle",
  "grooveKind", "activeTimeSig", "chordKey", "currentKey", "chosenKey", "targetKey", "cellKey", "rhythmKey"
]);
const EXAM_SNAPSHOT_ID_RE = /^[\p{L}\p{N}_#.+\-/:♭♯]{0,48}$/u;

function sanitizeExamAudioSnapshot(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const L = EXAM_SNAPSHOT_LIMITS;
  let nodes = 0;
  const clean = (value, depth, key) => {
    if (++nodes > L.maxNodes) return undefined;
    if (value === null) return null;
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
    if (typeof value === "string") {
      if (key && EXAM_SNAPSHOT_ID_FIELDS.has(key)) return EXAM_SNAPSHOT_ID_RE.test(value) ? value : undefined;
      return value.slice(0, L.maxString);
    }
    if (typeof value !== "object" || depth >= L.maxDepth) return undefined;
    if (Array.isArray(value)) {
      const arr = [];
      for (const item of value.slice(0, L.maxArray)) {
        const c = clean(item, depth + 1, key);
        arr.push(c === undefined ? null : c);
      }
      return arr;
    }
    const obj = {};
    let count = 0;
    for (const k of Object.keys(value)) {
      if (count >= L.maxKeys) break;
      if (!EXAM_SNAPSHOT_KEY_RE.test(k)) continue;
      const c = clean(value[k], depth + 1, k);
      if (c === undefined) continue;
      obj[k] = c;
      count++;
    }
    return obj;
  };
  const out = clean(raw, 0, "");
  return out && nodes <= L.maxNodes ? out : null;
}

function sanitizeExamReviewItem(raw, idx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const mode = String(raw.mode || "cadence").slice(0, 36);
  const status = ["correct", "partial", "wrong", "skipped"].includes(raw.status) ? raw.status : "wrong";
  const scoreNum = Number(raw.score);
  const score = Number.isFinite(scoreNum) ? Math.max(0, Math.min(1, Math.round(scoreNum * 100) / 100)) : 0;
  const audioSnapshot = sanitizeExamAudioSnapshot(raw.audioSnapshot);
  return {
    qIndex: Math.max(1, parseInt(raw.qIndex, 10) || (idx + 1)),
    mode: mode,
    status: status,
    score: score,
    chosenKey: raw.chosenKey !== undefined && raw.chosenKey !== null ? String(raw.chosenKey).slice(0, 40) : null,
    targetKey: raw.targetKey !== undefined && raw.targetKey !== null ? String(raw.targetKey).slice(0, 40) : null,
    chosenLabel: String(raw.chosenLabel || "").slice(0, 140),
    targetLabel: String(raw.targetLabel || "").slice(0, 140),
    detailNote: String(raw.detailNote || "").slice(0, 120),
    audioSnapshot: audioSnapshot
  };
}

function sanitizeExamHistoryEntry(raw, idx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const categoryKey = Object.prototype.hasOwnProperty.call(EXAM_CATEGORY_LEVELS, raw.categoryKey)
    ? raw.categoryKey
    : null;
  if (!categoryKey) return null;
  const presets = EXAM_CATEGORY_LEVELS[categoryKey].presets;
  const preset = presets.find(p => p.id === raw.levelId) || presets[0];
  const totalQuestions = Math.max(1, Math.min(50, parseInt(raw.totalQuestions, 10) || 10));
  const earnedNum = Number(raw.earnedScore);
  const earnedScore = Number.isFinite(earnedNum)
    ? Math.max(0, Math.min(totalQuestions, Math.round(earnedNum * 100) / 100))
    : 0;
  const percent = Math.max(0, Math.min(100, Math.round(Number.isFinite(Number(raw.percent)) ? Number(raw.percent) : (earnedScore / totalQuestions) * 100)));
  const breakdown = Array.isArray(raw.moduleBreakdown)
    ? raw.moduleBreakdown.map(b => {
        if (!b || typeof b !== "object" || !b.mode) return null;
        const tot = Math.max(1, parseInt(b.total, 10) || 1);
        const er = Math.max(0, Math.min(tot, Math.round((Number(b.earned) || 0) * 100) / 100));
        return {
          mode: String(b.mode).slice(0, 36),
          total: tot,
          earned: er,
          correct: Math.max(0, Math.min(tot, parseInt(b.correct, 10) || 0))
        };
      }).filter(Boolean).slice(0, 10)
    : [];
  const reviewItems = Array.isArray(raw.reviewItems)
    ? raw.reviewItems.map((it, i) => sanitizeExamReviewItem(it, i)).filter(Boolean).slice(0, 50)
    : [];
  const completedAtNum = Number(raw.completedAt);
  const completedAt = Number.isFinite(completedAtNum) && completedAtNum > 0
    ? Math.round(completedAtNum)
    : (Date.parse(raw.completedAt) || Date.now());
  return {
    id: String(raw.id || `exam_${completedAt}_${idx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48),
    categoryKey: categoryKey,
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    totalQuestions: totalQuestions,
    earnedScore: earnedScore,
    correctCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.correctCount, 10) || 0)),
    partialCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.partialCount, 10) || 0)),
    wrongCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.wrongCount, 10) || 0)),
    percent: percent,
    durationSec: Math.max(0, Math.min(7200, Math.round(Number(raw.durationSec) || 0))),
    feedbackMode: raw.feedbackMode === "instant" ? "instant" : "blind",
    maxReplays: raw.maxReplays === 0 ? 0 : 2,
    ...(raw.realExam === true ? { realExam: true } : {}),
    completedAt: completedAt,
    moduleBreakdown: breakdown,
    reviewItems: reviewItems
  };
}

function sanitizeExamHistoryArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((e, i) => sanitizeExamHistoryEntry(e, i)).filter(Boolean).slice(0, 25);
}

// ---------- WIEDERHOLUNGSPRÜFUNG (profile.examRefresh, Logik in js/exam.js) ----------
// Bestandene Prüfungen (isExamPassed) bekommen einen eigenen, vom 25er-Verlauf unabhängigen
// Eintrag je Kategorie & Stufe: { "kategorie:stufen-id": [stufe, fällig-tag, bestanden-tag] }. Stufe = Index in
// EXAM_REFRESH_INTERVAL_DAYS (oder EXAM_REFRESH_INTERVAL_DAYS.length mit fällig-tag = 0 für dauerhaft verfestigt),
// Tage wie in profile.levelStats (lokale Kalendertage seit 1970). Ab dem Fällig-Tag fragt die Prüfungskarte
// freiwillig nach einer Wiederholung. Eigene Auswahl-Prüfungen (Intervalle/Solfège) zählen nicht, weil ihr Inhalt
// jedes Mal ein anderer sein kann.
const EXAM_REFRESH_INTERVAL_DAYS = [60, 180];

// Einzige Bestehensgrenze: gilt für das Ergebnis, die Lernpfade, die Wiederholungen, Meilensteine und Erinnerungen
const EXAM_PASS_PERCENT = 80;

function isExamPassed(percent) {
  return Number(percent) >= EXAM_PASS_PERCENT;
}

function getExamRefreshKey(categoryKey, levelId) {
  return `${categoryKey}:${levelId}`;
}

function isExamPresetRefreshable(preset) {
  return Boolean(preset && !preset.isCustomIntervalExam && !preset.isCustomSolfegeExam);
}

/** Preset zu einem examRefresh-Schlüssel (null = unbekannt oder nicht wiederholbar) */
function getExamRefreshPreset(key) {
  const sep = String(key || "").indexOf(":");
  if (sep < 1) return null;
  const categoryKey = key.slice(0, sep);
  const levelId = key.slice(sep + 1);
  if (!Object.prototype.hasOwnProperty.call(EXAM_CATEGORY_LEVELS, categoryKey)) return null;
  const preset = EXAM_CATEGORY_LEVELS[categoryKey].presets.find(p => p.id === levelId);
  return isExamPresetRefreshable(preset) ? preset : null;
}

function sanitizeExamRefresh(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const doneStage = EXAM_REFRESH_INTERVAL_DAYS.length;
  const maxStage = doneStage - 1;
  const clean = {};
  Object.keys(raw).forEach(key => {
    const rec = raw[key];
    if (!getExamRefreshPreset(key) || !Array.isArray(rec) || rec.length !== 3) return;
    const [stage, due, passedDay] = rec;
    if (!Number.isInteger(passedDay) || passedDay <= 0) return;
    if (stage === doneStage && due === 0) {
      clean[key] = [doneStage, 0, passedDay];
      return;
    }
    if (!Number.isInteger(due) || due <= 0) return;
    const cleanStage = Number.isInteger(stage) && stage >= 0 && stage <= maxStage
      ? stage
      : (stage === doneStage ? maxStage : 0);
    clean[key] = [cleanStage, due, passedDay];
  });
  return clean;
}

/**
 * Lokaler Kalendertag als Tages-Integer (Tage seit 1970 für das lokale Datum). Einzige Quelle für
 * getLevelStatsDay (js/categories.js) – steht hier, weil die Profil-Migration schon beim Laden läuft.
 * Nie Math.floor(ms / 86400000): Das wäre der UTC-Tag und läge östlich von UTC nach Mitternacht einen Tag zurück.
 */
function getLocalCalendarDayIndex(nowMs = Date.now()) {
  let d = new Date(nowMs);
  if (Number.isNaN(d.getTime())) d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

/**
 * Schema 3: Wiederholungs-Plan aus dem bisherigen Prüfungsverlauf ableiten (letzte bestandene Prüfung je Stufe).
 * Fällig frühestens EXAM_REFRESH_INTERVAL_DAYS[0] Tage nach dem Bestehen, sonst verteilt über die nächsten 3 Wochen.
 */
function deriveExamRefreshFromHistory(history, today = getLocalCalendarDayIndex()) {
  if (!Array.isArray(history)) return {};
  const lastPass = {};
  history.forEach(entry => {
    if (!entry || typeof entry !== "object") return;
    const key = getExamRefreshKey(entry.categoryKey, entry.levelId);
    const pct = Number(entry.percent);
    const at = Number(entry.completedAt);
    if (!getExamRefreshPreset(key) || !isExamPassed(pct) || !(at > 0)) return;
    const day = getLocalCalendarDayIndex(at);
    if (!lastPass[key] || day > lastPass[key]) lastPass[key] = day;
  });
  const keys = Object.keys(lastPass).sort((a, b) => lastPass[a] - lastPass[b]);
  const out = {};
  keys.forEach((key, idx) => {
    const spread = Math.floor(idx * NODE_REFRESH_MIGRATION_SPREAD_DAYS / keys.length);
    out[key] = [0, Math.max(lastPass[key] + EXAM_REFRESH_INTERVAL_DAYS[0], today + 1 + spread), lastPass[key]];
  });
  return out;
}

const METRONOME_MIN_BPM = 30;
const METRONOME_MAX_BPM = 240;
const METRONOME_DEFAULT_BPM = 120;
const METRONOME_MIN_BEATS = 1;
const METRONOME_MAX_BEATS = 16;
const METRONOME_BEAT_STATES = ["normal", "accent", "muted"];
const METRONOME_SHUFFLE = "shuffle";
const METRONOME_VALID_SUBDIVISIONS = [1, 2, 3, 4, METRONOME_SHUFFLE];

// Unterteilung aus Profil/Knopf lesen: 1–4 Klicks pro Schlag oder „shuffle“
function normalizeMetronomeSubdivision(raw) {
  if (raw === METRONOME_SHUFFLE) return METRONOME_SHUFFLE;
  const num = parseInt(raw, 10);
  return METRONOME_VALID_SUBDIVISIONS.includes(num) ? num : 1;
}

// Klick-Zeitpunkte innerhalb eines Schlags (Anteil 0–1).
// Shuffle = geswingte Achtel im Triolen-Feeling: lang–kurz (1. und 3. Triolen-Achtel)
function getMetronomeSubOffsets(sub) {
  if (sub === METRONOME_SHUFFLE) return [0, 2 / 3];
  const n = normalizeMetronomeSubdivision(sub);
  return Array.from({ length: n }, (_, i) => i / n);
}

function getMetronomeShortestStepSec(sub, bpm) {
  const offsets = getMetronomeSubOffsets(sub).concat([1]);
  let minGap = 1;
  for (let i = 1; i < offsets.length; i++) minGap = Math.min(minGap, offsets[i] - offsets[i - 1]);
  return (60 / clampMetronomeBpm(bpm)) * minGap;
}

function clampMetronomeBpm(bpm) {
  const num = Math.round(Number(bpm) || METRONOME_DEFAULT_BPM);
  return Math.max(METRONOME_MIN_BPM, Math.min(METRONOME_MAX_BPM, num));
}

function getDefaultMeterBeats(beatCount) {
  const n = Math.max(METRONOME_MIN_BEATS, Math.min(METRONOME_MAX_BEATS, parseInt(beatCount, 10) || 4));
  const out = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) out.push("accent");
    else if (n === 5 && i === 3) out.push("accent");
    else if (n === 6 && i === 3) out.push("accent");
    else if (n === 7 && (i === 2 || i === 4)) out.push("accent");
    else out.push("normal");
  }
  return out;
}

function sanitizeMetronomeBeatsArray(rawBeats) {
  if (!Array.isArray(rawBeats) || rawBeats.length === 0) {
    return getDefaultMeterBeats(4);
  }
  return rawBeats
    .slice(0, METRONOME_MAX_BEATS)
    .map(v => (METRONOME_BEAT_STATES.includes(v) ? v : "normal"));
}

function createDefaultMetronomeProfiles() {
  const t = typeof tr === "function" ? tr : ((de) => de);
  return [
    {
      id: "metro_default_4_4",
      name: t("4/4 Standard", "4/4 Standard"),
      bpm: 120,
      beats: ["accent", "normal", "normal", "normal"],
      subdivision: 1
    },
    {
      id: "metro_default_3_4",
      name: t("3/4 Walzer", "3/4 Waltz"),
      bpm: 104,
      beats: ["accent", "normal", "normal"],
      subdivision: 1
    },
    {
      id: "metro_default_gap_4_4",
      name: t("4/4 Gap (3 stumm)", "4/4 Gap (Beat 3 mute)"),
      bpm: 96,
      beats: ["accent", "normal", "muted", "normal"],
      subdivision: 1
    }
  ];
}

const METRONOME_SOUND_PROFILES = Object.freeze(["standard", "woodblock", "cowbell", "rimshot"]);
const DEFAULT_METRONOME_SOUND = "standard";

const METRONOME_SOUND_PERCUSSION_MAP = Object.freeze({
  standard:  Object.freeze({ accent: "accent",         normal: "tick",         sub: "tick" }),
  woodblock: Object.freeze({ accent: "wood_accent",    normal: "wood_tick",    sub: "wood_sub" }),
  cowbell:   Object.freeze({ accent: "cowbell_accent", normal: "cowbell_tick", sub: "cowbell_sub" }),
  rimshot:   Object.freeze({ accent: "rimshot_accent", normal: "rimshot_tick", sub: "rimshot_sub" })
});

const METRONOME_SOUND_I18N_KEYS = Object.freeze({
  standard:  "metro.soundStandard",
  woodblock: "metro.soundWoodblock",
  cowbell:   "metro.soundCowbell",
  rimshot:   "metro.soundRimshot"
});

const METRONOME_SOUND_FALLBACK_LABELS = Object.freeze({
  standard:  { de: "Standard-Klick", en: "Standard Click" },
  woodblock: { de: "Woodblock",      en: "Woodblock" },
  cowbell:   { de: "Cowbell",        en: "Cowbell" },
  rimshot:   { de: "Rimshot",        en: "Rimshot" }
});

function normalizeMetronomeSoundProfile(raw) {
  return METRONOME_SOUND_PROFILES.includes(raw) ? raw : DEFAULT_METRONOME_SOUND;
}

function getMetronomeSoundLabel(soundKey) {
  const key = normalizeMetronomeSoundProfile(soundKey);
  const i18nKey = METRONOME_SOUND_I18N_KEYS[key];
  if (typeof getStaticI18nText === "function" && i18nKey) {
    const localized = getStaticI18nText(i18nKey);
    if (localized) return localized;
  }
  const fb = METRONOME_SOUND_FALLBACK_LABELS[key] || METRONOME_SOUND_FALLBACK_LABELS.standard;
  return typeof tr === "function" ? tr(fb.de, fb.en) : fb.de;
}

function resolveMetronomePercussionKind(soundProfile, beatState, subIdx = 0) {
  const key = normalizeMetronomeSoundProfile(soundProfile);
  const map = METRONOME_SOUND_PERCUSSION_MAP[key] || METRONOME_SOUND_PERCUSSION_MAP.standard;
  if (subIdx > 0) return map.sub;
  return beatState === "accent" ? map.accent : map.normal;
}

function sanitizeMetronomeProfileEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const beats = sanitizeMetronomeBeatsArray(raw.beats);
  const bpm = clampMetronomeBpm(raw.bpm);
  const subdivision = normalizeMetronomeSubdivision(raw.subdivision);
  const sound = METRONOME_SOUND_PROFILES.includes(raw.sound) ? raw.sound : null;
  const fallbackName = `${beats.length}/4 · ${bpm} BPM`;
  const name = truncateUserText(raw.name || "", 32) || fallbackName;
  return {
    id: String(raw.id || `metro_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) || `metro_${fallbackIdx}`,
    name,
    bpm,
    beats,
    subdivision,
    sound
  };
}

const DEFAULT_METRONOME_MIX = Object.freeze({
  master: 1.0,
  accent: 1.0,
  normal: 0.8
});

function sanitizeMetronomeMixValue(val, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.round(Math.max(0, Math.min(1, num)) * 100) / 100;
}

function sanitizeMetronomeMix(raw) {
  const src = (raw && typeof raw === "object") ? raw : {};
  return {
    master: sanitizeMetronomeMixValue(src.master, DEFAULT_METRONOME_MIX.master),
    accent: sanitizeMetronomeMixValue(src.accent, DEFAULT_METRONOME_MIX.accent),
    normal: sanitizeMetronomeMixValue(src.normal, DEFAULT_METRONOME_MIX.normal)
  };
}

const REVERB_INSTRUMENT_KEYS = ["piano", "guitar", "strings", "brass", "voice", "bass"];
const STEM_REVERB_PRESETS = Object.freeze({
  dry:     Object.freeze({ piano: 0.00, guitar: 0.00, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 }),
  natural: Object.freeze({ piano: 0.24, guitar: 0.28, strings: 0.34, brass: 0.40, voice: 0.40, bass: 0.06 }),
  concert: Object.freeze({ piano: 0.48, guitar: 0.60, strings: 0.66, brass: 0.80, voice: 0.74, bass: 0.16 })
});
const LEGACY_STEM_REVERB_PRESETS_V1 = Object.freeze({
  natural: Object.freeze({ piano: 0.24, guitar: 0.22, strings: 0.34, brass: 0.26, voice: 0.30, bass: 0.06 }),
  concert: Object.freeze({ piano: 0.48, guitar: 0.42, strings: 0.56, brass: 0.46, voice: 0.52, bass: 0.16 })
});
const DEFAULT_PIANO_SOUND = Object.freeze({
  character: "natural",
  tone: "focus",
  reverb: 0.06,
  instruments: { ...STEM_REVERB_PRESETS.natural, piano: 0.06 }
});
const PIANO_REVERB_BY_CHAR = Object.freeze({
  dry: 0.0,
  natural: 0.24,
  concert: 0.48
});
const DEFAULT_DRONE_MIX = Object.freeze({
  pad: 0.50,
  tone: 1.00
});
const DEFAULT_BREAK_REMINDER_ENABLED = true;
const DEFAULT_BREAK_REMINDER_MINUTES = 15;
const BREAK_REMINDER_MIN_MINUTES = 5;
const BREAK_REMINDER_MAX_MINUTES = 30;

function sanitizeBreakReminderMinutes(val) {
  const num = parseInt(val, 10);
  if (!Number.isFinite(num)) return DEFAULT_BREAK_REMINDER_MINUTES;
  return Math.max(BREAK_REMINDER_MIN_MINUTES, Math.min(BREAK_REMINDER_MAX_MINUTES, num));
}

function sanitizePianoSound(raw) {
  const src = (raw && typeof raw === "object") ? raw : DEFAULT_PIANO_SOUND;
  const legacyTone = ["dry", "concert"].includes(src.legacyTone) ? src.legacyTone : null;
  const tone = ["focus", "natural", "warm"].includes(src.tone) || (legacyTone && src.tone === legacyTone)
    ? src.tone : DEFAULT_PIANO_SOUND.tone;
  const charKey = Object.prototype.hasOwnProperty.call(PIANO_REVERB_BY_CHAR, src.character)
    ? src.character
    : DEFAULT_PIANO_SOUND.character;
  const presetMap = STEM_REVERB_PRESETS[charKey] || STEM_REVERB_PRESETS.natural;
  const rawInstMap = (src.instruments && typeof src.instruments === "object") ? src.instruments : {};
  const instruments = {};
  REVERB_INSTRUMENT_KEYS.forEach(stemKey => {
    const rawVal = Object.prototype.hasOwnProperty.call(rawInstMap, stemKey)
      ? rawInstMap[stemKey]
      : (stemKey === "piano" ? src.reverb : undefined);
    instruments[stemKey] = sanitizeMetronomeMixValue(rawVal, presetMap[stemKey] ?? DEFAULT_PIANO_SOUND.reverb);
  });
  return {
    character: charKey,
    tone,
    ...(legacyTone ? { legacyTone } : {}),
    reverb: instruments.piano,
    instruments: instruments
  };
}

// Ältere Raumklang-Standards wandern einmalig auf die neuen Standardwerte (Merker: pianoSoundDefaultV2),
// solange der Nutzer die Hall-Regler nicht manuell angepasst hat.
function migratePianoSoundDefaults(raw) {
  const ps = raw?.pianoSound;
  if (raw?.pianoSoundDefaultV2 || !ps || typeof ps !== "object") return ps;
  const charKey = ps.character === "concert" ? "concert" : (ps.character === "natural" ? "natural" : "");
  const legacyMap = charKey ? LEGACY_STEM_REVERB_PRESETS_V1[charKey] : null;
  const nextMap = charKey ? STEM_REVERB_PRESETS[charKey] : null;
  if (!legacyMap || !nextMap) return ps;
  if (ps.reverb != null && Number(ps.reverb) !== legacyMap.piano) return ps;
  const inst = (ps.instruments && typeof ps.instruments === "object") ? ps.instruments : null;
  if (!inst) return { ...ps, instruments: { ...nextMap } };
  const matchesLegacy = REVERB_INSTRUMENT_KEYS.every(stemKey => {
    if (!Object.prototype.hasOwnProperty.call(inst, stemKey)) return true;
    const num = Number(inst[stemKey]);
    return Number.isFinite(num) && Math.abs(num - legacyMap[stemKey]) < 0.001;
  });
  if (!matchesLegacy) return ps;
  return { ...ps, reverb: nextMap.piano, instruments: { ...nextMap } };
}

// Ältere Flächen-Standards (70 % bzw. 60 %) wandern einmalig auf den neuen Standard 50 % (Merker: droneMixDefaultV3).
const LEGACY_DRONE_PAD_DEFAULTS = [0.70, 0.60];
function migrateDroneMixDefault(raw) {
  const mix = raw?.droneMix;
  if (raw?.droneMixDefaultV3 || !mix || typeof mix !== "object") return mix;
  const padNum = Number(mix.pad);
  if (LEGACY_DRONE_PAD_DEFAULTS.some(def => Math.abs(padNum - def) < 0.001)) {
    return { ...mix, pad: DEFAULT_DRONE_MIX.pad };
  }
  return mix;
}

function sanitizeDroneMix(raw) {
  const src = (raw && typeof raw === "object") ? raw : {};
  return {
    pad: sanitizeMetronomeMixValue(src.pad, DEFAULT_DRONE_MIX.pad),
    tone: sanitizeMetronomeMixValue(src.tone, DEFAULT_DRONE_MIX.tone)
  };
}

// Struktur-Version des gespeicherten Profils (lauschebaer_profile_v1). Ändert sich die Struktur so, dass
// alte Daten umgebaut werden müssen: hochzählen und in migrateUserProfileSchema() einen Schritt ergänzen.
// 1 = alles vor Einführung des Felds, 2 = eigene Themes nur noch im Profil (Theme-Speicher ist reiner Cache),
// 3 = Auffrisch-Plan für sichere Stufen in profile.levelStats & Wiederholungsprüfungen (profile.examRefresh),
// 4 = Gemerkte Übungen (profile.savedExercises) & mehrstufige Übungsreihen in profile.mixes (steps[]),
// 5 = Frühere Maskottchen-Accessoire-Felder (companionAccessory / companionAccessories) entfernt.
// 6 = Klavierklang unabhängig vom Raumcharakter.
// 7 = Anzeige-Option für Kadenz-Stufen (profile.harmonyLabels: "roman" | "functions"), Standard römisch.
// 8 = separate Stufen für Fehlerhören und musikalische Merkmale.
// 9 = eigene Stufe für Modulationen.
// 10 = eigene Stufe für Stimmen hören, 11 = eigene Stufe für Akkordfolgen-Diktate.
// 12 = vollständige Durchgänge des persönlichen Hörvergleichs.
// 13 = eigene Stufe für Jazz-Voicings.
// 14 = eigene Stufe für Jazzverbindungen.
// 15 = zweites Hörvergleich-Thema (kleine/große Terz) in profile.hearingComparisons.
// 16 = eigene Stufe für Jazzphrasen.
// 17 = drei Hörübungen und Stimmen nachsingen.
// 18 = Titel „Klang-Meister“ gibt es für sichere Stufen statt für 1.000 Aufgaben (achievements.keptTitles).
// 19 = Schalter „Als Tab“ im Griffbrett (fretboardTab).
// 20 = eigene Stufe für „Tabs lesen“, 21 = eigene Stufe für „Tab nach Gehör“,
// 22 = eigene Stufe für „Spielzeichen“, 23 = eigene Stufe für „Akkorde im Tab“,
// 24 = Gitarre oder Bass in Tab-Übungen (tabInstrument), 25 = eigene Stufe für „Griffe setzen“,
// 26 = eigene Stufe für „Tab-Diktat“, 27 = eigene Stufen für Studio-Übungen auf Band-Loops,
// 28 = bestandene Kurztests aus den Lernpfaden (pathChecks).
// 29 = gemerkte Klangwahl (instrumentMix, js/instrument-mix.js).
// 30 = eigene Stufe für „Welcher Akkord passt?“, 31 = begrüßte Pause (achievements.stats.returnGreetedFor).
// 32 = Konzertsaal braucht 10 statt 5 Meilensteine (achievements.keptThemes),
// 33 = Analog-Studio braucht 3 Produktions-Meilensteine statt 20 beliebiger (achievements.keptThemes).
const PROFILE_SCHEMA_VERSION = 34;

/** Schema 3: Auffrisch-Plan für sichere Stufen (Einträge mit 5 Werten), fällig verteilt ab morgen */
function migrateLevelStatsRefreshPlan(rawStats, today = getLocalCalendarDayIndex()) {
  if (!rawStats || typeof rawStats !== "object" || Array.isArray(rawStats)) return rawStats;
  const out = { ...rawStats };
  const mastered = Object.keys(out)
    .filter(key => Array.isArray(out[key]) && out[key].length === 5 && out[key][4] === 1 && Number.isInteger(out[key][2]))
    .sort((a, b) => out[a][2] - out[b][2]);
  mastered.forEach((key, idx) => {
    const rec = out[key];
    const spread = Math.floor(idx * NODE_REFRESH_MIGRATION_SPREAD_DAYS / mastered.length);
    const due = Math.max(rec[2] + NODE_REFRESH_INTERVAL_DAYS[0], today + 1 + spread);
    out[key] = [...rec, 0, due, 0];
  });
  return out;
}

/**
 * Bringt ein gespeichertes bzw. importiertes Roh-Profil schrittweise auf PROFILE_SCHEMA_VERSION.
 * Läuft vor sanitizeUserProfile(). options.legacyCustomThemes: Alt-Themes aus dem Theme-Speicher dieses
 * Geräts (nur beim Laden, nie beim Import einer Sicherung – die ersetzt alles).
 */
function migrateUserProfileSchema(raw, options = {}) {
  if (!raw || typeof raw !== "object") return raw;
  const out = { ...raw };
  const stored = Number(raw.schemaVersion);
  let version = Number.isInteger(stored) && stored >= 1 ? stored : 1;
  if (version < 2) {
    // 1 → 2: Eigene Themes lagen teils nur im Theme-Speicher. Lücken im Profil einmalig daraus füllen.
    const legacy = Array.isArray(options.legacyCustomThemes) ? options.legacyCustomThemes : null;
    if (legacy) {
      const slots = Array.isArray(out.customThemes) ? out.customThemes.slice(0, 3) : [];
      for (let i = 0; i < 3; i++) {
        if (!slots[i] && legacy[i]) slots[i] = legacy[i];
        else if (!slots[i]) slots[i] = null;
      }
      out.customThemes = slots;
    }
    version = 2;
  }
  if (version < 3) {
    // 2 → 3: Sichere Stufen bekommen einen Auffrisch-Plan. Damit nach dem Update nicht alles auf einmal
    // fällig ist, werden sie über die nächsten 3 Wochen verteilt – am längsten nicht geübte zuerst.
    if (out.levelStats) out.levelStats = migrateLevelStatsRefreshPlan(out.levelStats);
    // Bestandene Prüfungen aus dem Verlauf bekommen ihren Wiederholungs-Plan
    if (!out.examRefresh && Array.isArray(out.examHistory)) out.examRefresh = deriveExamRefreshFromHistory(out.examHistory);
    version = 3;
  }
  if (version < 4) {
    // 3 → 4: Bisherige Einzel-Mixe werden verlustfrei migriert:
    // - Selbst angelegte Einzel-Übungen wandern zusätzlich in profile.savedExercises, damit sie sofort einzeln
    //   und als Bausteine in neuen Übungsreihen bereitstehen.
    // - Unveränderte Standard-Mixe (mix_warmup, mix_intervals, mix_groove ohne steps) werden auf die neuen
    //   mehrstufigen Standard-Mixe aktualisiert.
    if (Array.isArray(out.mixes)) {
      const defaultsById = new Map(createDefaultMixes().map(m => [m.id, m]));
      const migratedSaved = Array.isArray(out.savedExercises) ? [...out.savedExercises] : [];
      const migratedMixes = out.mixes.map((m, idx) => {
        if (!m || typeof m !== "object") return null;
        if (Array.isArray(m.steps) && m.steps.length > 0) return m;
        const id = String(m.id || "");
        if (LEGACY_DEFAULT_MIX_IDS.has(id) && defaultsById.has(id)) {
          return defaultsById.get(id);
        }
        // Selbst angelegte Einzel-Übung als gemerkte Übung sichern
        migratedSaved.push({
          ...m,
          id: `ex_${id || `migrated_${idx}`}`
        });
        return m;
      }).filter(Boolean);
      out.mixes = migratedMixes;
      if (!Array.isArray(out.savedExercises) && migratedSaved.length > 0) {
        out.savedExercises = migratedSaved;
      }
    }
    version = 4;
  }
  if (version < 5) {
    // 4 → 5: Lauscher-Looks / Accessoires sind entfallen – Alt-Felder aus bestehenden Profilen bereinigen
    delete out.companionAccessory;
    delete out.companionAccessories;
    version = 5;
  }
  if (version < 6) {
    // Bis Schema 5 bestimmte der Raum auch den Anschlag. Alte Farben erhalten,
    // selbst wenn später auf einen der neuen Klänge gewechselt wird.
    const ps = out.pianoSound || {};
    const tone = ["dry", "concert"].includes(ps.character) ? ps.character : "natural";
    out.pianoSound = { ...ps, tone, ...(tone === "natural" ? {} : { legacyTone: tone }) };
    version = 6;
  }
  if (version < 7) {
    // 6 → 7: Kadenzen zeigen wahlweise Funktionssymbole. Bestehende Profile behalten die gewohnten
    // römischen Stufen; nur ein bereits gültiger Wert bleibt erhalten.
    out.harmonyLabels = out.harmonyLabels === "functions" ? "functions" : "roman";
    version = 7;
  }
  if (version < 8) {
    // Die beiden Hörübungen speichern ihre Stufen getrennt vom Melodieumfang.
    // Sicherungen ohne Übungsstand dürfen beim Import keinen Stand vortäuschen.
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { phraseErrorLevel: 1, phraseFeatureLevel: 1, ...out.practice };
    }
    version = 8;
  }
  if (version < 9) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { modulationLevel: 1, ...out.practice };
    }
    version = 9;
  }
  if (version < 10) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { voiceListeningLevel: 1, ...out.practice };
    }
    version = 10;
  }
  if (version < 11) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { cadenceDictationLevel: 1, ...out.practice };
    }
    version = 11;
  }
  if (version < 12) {
    out.hearingComparisons = {};
    version = 12;
  }
  if (version < 13) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { jazzVoicingLevel: 1, ...out.practice };
    }
    version = 13;
  }
  if (version < 14) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { jazzProgressionLevel: 1, ...out.practice };
    }
    version = 14;
  }
  if (version < 15) {
    version = 15;
  }
  if (version < 16) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { jazzPhraseLevel: 1, ...out.practice };
    }
    version = 16;
  }
  if (version < 17) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = {
        auralPulseLevel: 1, auralFeatureLevel: 1, auralCadenceLevel: 1, singVoiceDifficulty: 1,
        ...out.practice
      };
    }
    version = 17;
  }
  if (version < 18) {
    // Wer „Klang-Meister“ für 1.000 gelöste Aufgaben schon hat, behält ihn
    if (Number(out.achievements?.unlocked?.["solved-1000"]) > 0) {
      out.achievements = { ...out.achievements, keptTitles: ["title-grandmaster"] };
    }
    version = 18;
  }
  if (version < 19) {
    version = 19;
  }
  if (version < 20) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabReadLevel: 1, ...out.practice };
    }
    version = 20;
  }
  if (version < 21) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabEarLevel: 1, ...out.practice };
    }
    version = 21;
  }
  if (version < 22) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabSymbolsLevel: 1, ...out.practice };
    }
    version = 22;
  }
  if (version < 23) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabChordsLevel: 1, ...out.practice };
    }
    version = 23;
  }
  if (version < 24) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabInstrument: "", ...out.practice };
    }
    version = 24;
  }
  if (version < 25) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabPlaceLevel: 1, ...out.practice };
    }
    version = 25;
  }
  if (version < 26) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabDictationLevel: 1, ...out.practice };
    }
    version = 26;
  }
  if (version < 27) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { prodEqMixDifficulty: 1, prodBalanceDifficulty: 1, prodReverbDifficulty: 1, prodCompDifficulty: 1, ...out.practice };
    }
    version = 27;
  }
  if (version < 28) {
    if (!out.pathChecks) out.pathChecks = {};
    version = 28;
  }
  if (version < 29) {
    if (!out.instrumentMix) out.instrumentMix = { preset: "piano" };
    version = 29;
  }
  if (version < 30) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { melodyChordsLevel: 1, ...out.practice };
    }
    version = 30;
  }
  if (version < 31) {
    const { achievements } = out;
    if (achievements?.stats && typeof achievements.stats === "object") {
      out.achievements = { ...achievements, stats: { returnGreetedFor: "", ...achievements.stats } };
    }
    version = 31;
  }
  if (version < 32) {
    // Wer „Konzertsaal“ mit 5 Meilensteinen schon hat, behält ihn
    if (Object.values(out.achievements?.unlocked || {}).filter(ts => Number(ts) > 0).length >= 5) {
      out.achievements = { ...out.achievements, keptThemes: ["konzertsaal"] };
    }
    version = 32;
  }
  if (version < 33) {
    // Wer „Analog-Studio“ mit 20 beliebigen Meilensteinen schon hat, behält es
    if (Object.values(out.achievements?.unlocked || {}).filter(ts => Number(ts) > 0).length >= 20) {
      const kept = Array.isArray(out.achievements.keptThemes) ? out.achievements.keptThemes : [];
      out.achievements = { ...out.achievements, keptThemes: [...kept, "analogstudio"] };
    }
    version = 33;
  }
  if (version < 34) {
    // Früher wechselte der Ausgangston der Intervalle von Anfang an. Wer sie schon geübt hat, braucht dazu keine Ankündigung
    const { levelStats } = out;
    if (levelStats && typeof levelStats === "object" && Object.keys(levelStats).some(key => /^interval-melodic(-down)?:/.test(key))) {
      out.intervalRootChangeSeen = true;
    }
    version = 34;
  }
  out.schemaVersion = version;
  return out;
}

const VALID_INTERVAL_DISTANCE_HELP = ["off", "semitones", "keys", "frets"];

function sanitizeIntervalDistanceHelp(raw) {
  const val = String(raw || "").trim().toLowerCase();
  return VALID_INTERVAL_DISTANCE_HELP.includes(val) ? val : "off";
}

const VALID_HOME_QUICK_MIX_MODES = ["auto", "custom"];
function sanitizeHomeQuickMixMode(raw, fallback = "auto") {
  const val = String(raw || "").trim().toLowerCase();
  if (VALID_HOME_QUICK_MIX_MODES.includes(val)) return val;
  return VALID_HOME_QUICK_MIX_MODES.includes(fallback) ? fallback : "auto";
}

function createDefaultProfile() {
  return {
    schemaVersion: PROFILE_SCHEMA_VERSION,
    name: "",
    role: PROFILE_ROLE_DEFAULT,
    instruments: [],
    focus: "allround",
    focuses: ["allround"],
    notation: "de",
    notationManual: false,
    intervalNotation: "de",
    intervalNotationManual: false,
    intervalDistanceHelp: "off",
    intervalDistanceHelpManual: false,
    exerciseHints: false,
    exerciseHintsManual: false,
    // Tempo in BPM oder nur „langsam … schnell“ (Einstellungen → Übungen & Lernhilfen, js/tempo-display.js);
    // ohne eigene Wahl entscheidet der Entdecker-Modus (dort ohne BPM)
    tempoShowBpm: true,
    tempoShowBpmManual: false,
    solfegeLabels: "syllables",
    // Kadenz-Anzeige: römische Stufen (Standard) oder Funktionssymbole (B6, Schema 7)
    harmonyLabels: "roman",
    breakReminderEnabled: DEFAULT_BREAK_REMINDER_ENABLED,
    breakReminderMinutes: DEFAULT_BREAK_REMINDER_MINUTES,
    savedExercises: [],
    mixes: createDefaultMixes(),
    metronomeProfiles: createDefaultMetronomeProfiles(),
    metronomeMix: sanitizeMetronomeMix(DEFAULT_METRONOME_MIX),
    metronomeSound: DEFAULT_METRONOME_SOUND,
    instrumentMix: sanitizeInstrumentMix(null),
    pianoSound: sanitizePianoSound(DEFAULT_PIANO_SOUND),
    pianoSoundDefaultV2: true,
    droneMix: sanitizeDroneMix(DEFAULT_DRONE_MIX),
    droneMixDefaultV2: true,
    droneMixDefaultV3: true,
    customThemes: [null, null, null],
    examHistory: [],
    examRefresh: {},
    hasPracticed: false,
    showHomeQuickMixes: false,
    homeQuickMixMode: "auto",
    singAlongTips: true,
    singAlongPause: false,
    singAlongIntroCounts: {},
    singAlongIntroDone: false,
    singVoiceRange: "",
    exerciseTutorials: true,
    seenTutorials: [],
    modesRootHintSeen: false,
    chordRootHintSeen: false,
    chordRootChangeSeen: false,
    intervalRootChangeSeen: false,
    majorMinorBreakSeen: false,
    cadenceKeyHintSeen: false,
    tuner: {},
    fretboardTab: false,
    showAchievements: true,
    showProgressHints: true,
    showCategoryDetails: false,
    // Lauschebär-Sticker auf der Übungsbühne (Einstellungen → Optik & Farbschema)
    showStageSticker: true,
    // Untere Glas-Kapsel deckend zeigen (Einstellungen → Optik & Farbschema)
    reduceTransparency: false,
    dailyRoundLength: 12,
    weeklyGoalDays: 0,
    // Aktiver Lernpfad (js/learning-paths.js); der Fortschritt selbst wird nur abgeleitet
    learningPath: { activeId: "", startedDay: 0 },
    hearingComparisons: {},
    selectedTitleId: "",
    achievements: typeof createDefaultAchievementsData === "function"
      ? createDefaultAchievementsData()
      : { unlocked: {}, stats: {} },
    practice: {},
    reviewWeights: {},
    reviewConfusions: {},
    levelStats: {},
    pathChecks: {}
  };
}

// ---------- SCHWÄCHEN-GEWICHTE (profile.reviewWeights) ----------
// Pro Übung (Scope, z. B. "interval-melodic", "notation-symbols:2") und Element ein Gewicht samt Tag
// der letzten Änderung: { scope: { key: [gewicht, tag] } }. Fehler erhöhen, Treffer senken es; es klingt
// mit den Tagen ab. Steuert nur, wie oft die Zufallsauswahl ein Element zieht (js/generators.js).
// Bleibt lokal und wandert mit in die Profil-Sicherung.
const REVIEW_WEIGHT_MAX = 4;
const REVIEW_WEIGHT_MIN = 0.15;           // darunter wird ein Eintrag gelöscht
const REVIEW_WEIGHTS_MAX_SCOPES = 120;
const REVIEW_WEIGHTS_MAX_KEYS_PER_SCOPE = 32;

// Gemeinsame Prüfung für abklingende Werte je Übung: { scope: { key: [wert, tag] } }
function sanitizeDecayingScopeMap(raw, { isValidKey, maxKeysPerScope }) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const today = Math.floor(Date.now() / 86400000);
  // Abgeklungene Einträge (siehe getEffectiveReviewWeight, Halbwertszeit 4 Tage) beim Laden aufräumen
  const effectiveWeight = (rec) => rec[0] * Math.pow(0.5, Math.max(0, today - rec[1]) / 4);
  const scopes = [];
  Object.entries(raw).forEach(([scope, entries]) => {
    if (!/^[a-z0-9:-]{2,40}$/.test(scope) || !entries || typeof entries !== "object" || Array.isArray(entries)) return;
    const clean = Object.entries(entries)
      .filter(([key, rec]) => isValidKey(key) && Array.isArray(rec) && rec.length === 2 &&
        Number.isFinite(rec[0]) && rec[0] >= REVIEW_WEIGHT_MIN && Number.isInteger(rec[1]) && rec[1] > 0 && effectiveWeight(rec) >= REVIEW_WEIGHT_MIN)
      .map(([key, rec]) => [key, [Math.min(REVIEW_WEIGHT_MAX, Math.round(rec[0] * 100) / 100), rec[1]]])
      .sort((a, b) => b[1][0] - a[1][0]) // bei zu vielen Einträgen die stärksten behalten
      .slice(0, maxKeysPerScope);
    if (!clean.length) return;
    let peak = 0;
    let newestDay = 0;
    clean.forEach(([, rec]) => {
      const eff = effectiveWeight(rec);
      if (eff > peak) peak = eff;
      if (rec[1] > newestDay) newestDay = rec[1];
    });
    scopes.push({ scope, clean, peak, newestDay });
  });
  // Bei Überlauf die aktuell wichtigsten Scopes behalten (höchstes wirksames Gewicht, dann jüngster Tag)
  const kept = scopes.length > REVIEW_WEIGHTS_MAX_SCOPES
    ? scopes.slice().sort((a, b) => (b.peak - a.peak) || (b.newestDay - a.newestDay)).slice(0, REVIEW_WEIGHTS_MAX_SCOPES)
    : scopes;
  const out = {};
  kept.forEach(({ scope, clean }) => { out[scope] = Object.fromEntries(clean); });
  return out;
}

function sanitizeReviewWeights(raw) {
  return sanitizeDecayingScopeMap(raw, {
    isValidKey: key => key.length >= 1 && key.length <= 64,
    maxKeysPerScope: REVIEW_WEIGHTS_MAX_KEYS_PER_SCOPE
  });
}

// ---------- VERWECHSLUNGEN (profile.reviewConfusions) ----------
// Welche Antwort beim Üben für welche gehalten wurde: { scope: { "gesucht>gewählt": [gewicht, tag] } }.
// Gleiche Regeln wie die Schwächen-Gewichte (Halbwertszeit 4 Tage, Obergrenze 4). Grundlage für Hinweise
// wie „Kleine & große Sexte verwechselst du gerade öfter“. Nur beim Üben, nie in Prüfungen.
const REVIEW_CONFUSIONS_MAX_PAIRS_PER_SCOPE = 24;
const REVIEW_CONFUSION_KEY_RE = /^[^>]{1,64}>[^>]{1,64}$/;

function sanitizeReviewConfusions(raw) {
  return sanitizeDecayingScopeMap(raw, {
    isValidKey: key => REVIEW_CONFUSION_KEY_RE.test(key) && key.split(">")[0] !== key.split(">")[1],
    maxKeysPerScope: REVIEW_CONFUSIONS_MAX_PAIRS_PER_SCOPE
  });
}

// ---------- ÜBUNGSSTAND ----------
// Zuletzt gewählte Übung sowie Stufe & Optionen je Übung. Liegt im Profil (profile.practice),
// überdauert Neustarts („Weiterüben“ macht dort weiter) und wandert mit in die Profil-Sicherung.
// Hier nur die strukturelle Prüfung (läuft schon beim Laden des Profils, bevor notation.js/
// generators.js geladen sind); die Feinprüfung gegen die Musik-Kataloge macht
// applyPracticeProgressToSettings() in js/state.js.

// Stufen-Schlüssel in state.settings → Übung aus EXERCISE_MODE_REGISTRY mit maximaler Stufenliste (Obergrenze)
const PRACTICE_LEVEL_KEYS = (() => {
  const out = {};
  for (const [mode, spec] of Object.entries(EXERCISE_MODE_REGISTRY)) {
    const key = spec.levelSettingKey;
    if (!key || key === "melodyRange") continue;
    const prevMode = out[key];
    const prevLen = prevMode ? EXERCISE_MODE_REGISTRY[prevMode].levels.length : -1;
    if (!prevMode || spec.levels.length > prevLen) {
      out[key] = mode;
    }
  }
  return out;
})();

const PRACTICE_PITCH_CLASS_VALUES = Array.from({ length: 12 }, (_, pc) => String(pc));

// Akkordübungen mit wählbarem Grundton (state.settings.chordRoot). Standard "0" = C, bei Akkorden aufwärts, abwärts und
// gleichzeitig „Automatisch“ (getChordAutoRootKeys, js/generators.js). "C" = dort fest C.
const CHORD_ROOT_FIXED_C = "C";
const CHORD_ROOT_MODES = Object.freeze(["jazz-voicings", "chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion"]);
const RHYTHM_DICTATION_GUIDED_MODES = Object.freeze(["rhythm-dictation", "notation-rhythm-entry", "notation-melody-dictation"]);
const EXERCISE_CONFIG_ALLOWED_KEY_MODES = Object.freeze(["fixed", "easy", "all"]);
const EXERCISE_CONFIG_ALLOWED_TIME_SIGS = Object.freeze(["4/4", "3/4", "6/8", "odd", "random"]);

// Optionen: Liste = erlaubte Werte, "bool" = Wahrheitswert, RegExp = Format (Feinprüfung später)
const PRACTICE_OPTION_RULES = {
  cadencePos: ["last", "random"],
  keyMode: EXERCISE_CONFIG_ALLOWED_KEY_MODES,
  timeSig: EXERCISE_CONFIG_ALLOWED_TIME_SIGS,
  intervalCustomRoot: ["random", ...PRACTICE_PITCH_CLASS_VALUES],
  intervalCustomScale: ["ionian", "aeolian", "harm_minor", "mel_minor", "dorian", "phrygian", "lydian", "mixolydian", "locrian", "chromatic"],
  intervalCustomScope: ["triad", "lower", "upper", "full"],
  intervalMelodicThenHarmonic: "bool",
  solfegeCustomKey: ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"],
  solfegeCustomTonality: ["major", "minor"],
  solfegeCustomRange: ["do-fa", "sol-do", "full"],
  solfegeCustomOctave: ["single", "multi"],
  melodyRange: EXERCISE_MODE_REGISTRY.melody.levels,
  melodyKeyMode: ["fixed", "random"],
  melodyOctaveMode: ["single", "multi"],
  melodyStyle: ["steady", "rhythmic", "dictation"],
  melodyPulse: "bool",
  modesRootPad: "bool",
  modesRoot: ["auto", "random", ...PRACTICE_PITCH_CLASS_VALUES],
  chordRoot: ["random", CHORD_ROOT_FIXED_C, ...PRACTICE_PITCH_CLASS_VALUES],
  rhythmTapReadMode: "bool",
  rhythmTapClick: "bool",
  rhythmDictationGuided: "bool",
  notationKeyMode: /^[A-Za-z0-9#_-]{1,24}$/,
  notationKeyTrainerClef: /^notation-[a-z]{3,10}$/,
  singIntervalDirection: ["up", "down", "mixed"],
  midiIntervalDirection: ["up", "down", "mixed"],
  tabInstrument: ["", "guitar", "bass"]
};

function getPracticeValidModes() {
  return Object.keys(EXERCISE_MODE_REGISTRY);
}

function sanitizePracticeProgress(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  if (typeof raw.mode === "string" && getExerciseModeSpec(raw.mode)) {
    out.mode = raw.mode;
  }
  Object.entries(PRACTICE_LEVEL_KEYS).forEach(([key, catalogMode]) => {
    const levels = getExerciseModeSpec(catalogMode)?.levels || [];
    const lvl = parseInt(raw[key], 10);
    if (levels.includes(lvl)) out[key] = lvl;
  });
  const trainerLvl = parseInt(raw.notationKeyTrainerLevel, 10);
  if (trainerLvl >= 1 && trainerLvl <= 3) out.notationKeyTrainerLevel = trainerLvl;
  Object.entries(PRACTICE_OPTION_RULES).forEach(([key, rule]) => {
    const val = raw[key];
    if (rule === "bool") {
      if (typeof val === "boolean") out[key] = val;
    } else if (Array.isArray(rule)) {
      if (typeof val === "string" && rule.includes(val)) out[key] = val;
    } else if (rule instanceof RegExp) {
      if (typeof val === "string" && rule.test(val)) out[key] = val;
    }
  });
  // Eigene Intervall-Auswahl: null (= aus der Tonleiter) oder 2–8 Intervall-Kürzel (mehr = zurück zur Tonleiter)
  if (Array.isArray(raw.intervalCustomPool)) {
    const pool = Array.from(new Set(raw.intervalCustomPool
      .filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k))));
    if (pool.length >= 2 && pool.length <= 8) out.intervalCustomPool = pool;
  }
  return out;
}

// ---------- STAND PRO STUFE (profile.levelStats) ----------
// Pro Übungsstufe (Schlüssel wie getExerciseNodeKey in js/categories.js, z. B. "interval-melodic:3",
// "cadence:2:last"): [gelöst, jüngste Ergebnisse, tag, übungstage, sicher]. „Jüngste Ergebnisse“ sind die
// bis zu 20 zuletzt gelösten Aufgaben als Bitfeld (Bit 0 = jüngste, 1 = auf Anhieb richtig); Tag = lokaler
// Kalendertag (Tage seit 1970, getLocalCalendarDayIndex) der letzten Aufgabe; Übungstage = an wie vielen Tagen die Stufe geübt wurde; sicher = 0/1
// (gemerkt, damit das Häkchen erst bei echtem Rückschritt wieder verschwindet, siehe js/categories.js).
// Ältere Einträge mit nur 3 Werten gelten als 1 Übungstag, nicht sicher. Nur beim Üben.
// Ab Schema 3 folgt der Auffrisch-Plan sicherer Stufen (js/categories.js, Wiederholen mit wachsenden Abständen):
// [..., auffrisch-stufe, fällig-tag, check-aufgaben]. Auffrisch-Stufe = Index in NODE_REFRESH_INTERVAL_DAYS,
// fällig-tag = Tag (wie oben), ab dem die Stufe wieder dran ist, check-aufgaben = wie viele Aufgaben des
// laufenden Auffrisch-Checks schon gelöst sind (ihre Ergebnisse stehen in den jüngsten Bits). Nicht sichere
// Stufen tragen [0, 0, 0].
// Platz für alle Stufen und Varianten (inkl. Notenlesen-Vorzeichengruppen und Melodie-Stile).
const LEVEL_STATS_MAX_ENTRIES = 1000;
const LEVEL_STATS_WINDOW = 20;
const LEVEL_STATS_WINDOW_MASK = (1 << LEVEL_STATS_WINDOW) - 1;
const LEVEL_STATS_SOLVED_MAX = 1000000;
// Weiter zählt keine Stufe: 20 Aufgaben braucht das Häkchen, 75 der Klang vertrauter Intervalle
// (INTERVAL_FAMILIAR_COUNT × 15 Intervalle der größten Stufe). Mehr wäre Nutzungsstatistik (js/practice-stats.js).
const LEVEL_STATS_COUNT_GOAL = 75;
const LEVEL_STATS_KEY_RE = /^[a-z0-9:-]{3,48}$/;
const LEVEL_STATS_DAYS_MAX = 9999;
// Auffrisch-Abstände in Tagen: nach dem Sicher-Werden 14 Tage, nach jedem bestandenen kurzen Check der nächste;
// nach dem letzten Check (stage === NODE_REFRESH_INTERVAL_DAYS.length, due === 0) gilt die Stufe als dauerhaft verfestigt.
const NODE_REFRESH_INTERVAL_DAYS = [14, 35, 90, 180];
const NODE_REFRESH_CHECK_TASKS = 3;            // so viele Aufgaben umfasst ein kurzer Auffrisch-Check
const NODE_REFRESH_MIGRATION_SPREAD_DAYS = 21; // Schema 3: vorhandene sichere Stufen über 3 Wochen verteilen

/**
 * Auffrisch-Felder eines levelStats-Eintrags: [stufe, fällig-tag, check-aufgaben]. Sichere Stufen ohne Plan
 * (Einträge mit 5 Werten) sind 14 Tage nach dem letzten Üben fällig; nicht sichere tragen keinen Plan.
 * Dauerhaft verfestigte Stufen tragen [NODE_REFRESH_INTERVAL_DAYS.length, 0, 0].
 */
function sanitizeNodeRefreshFields(rec, mastered) {
  if (!mastered) return [0, 0, 0];
  const doneStage = NODE_REFRESH_INTERVAL_DAYS.length;
  const maxStage = doneStage - 1;
  if (rec[5] === doneStage && rec[6] === 0) return [doneStage, 0, 0];
  const stage = Number.isInteger(rec[5]) && rec[5] >= 0 && rec[5] <= maxStage
    ? rec[5]
    : (rec[5] === doneStage && Number.isInteger(rec[6]) && rec[6] > 0 ? maxStage : 0);
  const due = Number.isInteger(rec[6]) && rec[6] > 0 ? rec[6] : rec[2] + NODE_REFRESH_INTERVAL_DAYS[0];
  const rawCheck = Number.isInteger(rec[7]) ? rec[7] : 0;
  const check = rawCheck >= 0 && rawCheck < NODE_REFRESH_CHECK_TASKS
    ? rawCheck
    : (rawCheck >= NODE_REFRESH_CHECK_TASKS && rawCheck < 5 ? NODE_REFRESH_CHECK_TASKS - 1 : 0);
  return [stage, due, check];
}

function sanitizeLevelStats(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const clean = Object.entries(raw)
    .filter(([key, rec]) => LEVEL_STATS_KEY_RE.test(key) && Array.isArray(rec) && (rec.length === 3 || rec.length === 5 || rec.length === 8) &&
      Number.isInteger(rec[0]) && rec[0] >= 1 &&
      Number.isInteger(rec[1]) && rec[1] >= 0 && rec[1] <= LEVEL_STATS_WINDOW_MASK &&
      Number.isInteger(rec[2]) && rec[2] > 0)
    .map(([key, rec]) => {
      const solved = Math.min(LEVEL_STATS_SOLVED_MAX, rec[0]);
      // Nur so viele Ergebnis-Bits, wie Aufgaben gelöst wurden
      const bits = rec[1] & ((1 << Math.min(solved, LEVEL_STATS_WINDOW)) - 1);
      const rawDays = Number.isInteger(rec[3]) ? rec[3] : 1;
      const days = Math.max(1, Math.min(LEVEL_STATS_DAYS_MAX, solved, rawDays));
      const mastered = rec[4] === 1 ? 1 : 0;
      return [key, [solved, bits, rec[2], days, mastered, ...sanitizeNodeRefreshFields(rec, mastered)]];
    });
  if (clean.length > LEVEL_STATS_MAX_ENTRIES) {
    // Sichere Stufen zuletzt verdrängen, damit lange Auffrisch-Abstände (90/180 Tage) erhalten bleiben
    clean.sort((a, b) => (b[1][4] - a[1][4]) || (b[1][2] - a[1][2]));
    clean.length = LEVEL_STATS_MAX_ENTRIES;
  }
  return Object.fromEntries(clean);
}

// ---------- KURZTESTS IM LERNPFAD (profile.pathChecks, js/path-check.js) ----------
// Pro Stufe (Schlüssel wie levelStats): [tag, rest]. rest > 0 = bestanden, so viele geübte Aufgaben fehlen noch, bis wieder
// das Üben zählt. rest 0 = nicht bestanden, der Tag sperrt den nächsten Versuch bis morgen.
function sanitizePathChecks(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(Object.entries(raw)
    .filter(([key, rec]) => LEVEL_STATS_KEY_RE.test(key) && Array.isArray(rec) && rec.length === 2 &&
      Number.isInteger(rec[0]) && rec[0] > 0 &&
      Number.isInteger(rec[1]) && rec[1] >= 0 && rec[1] <= LEVEL_STATS_WINDOW)
    .sort((a, b) => b[1][0] - a[1][0])
    .slice(0, LEVEL_STATS_MAX_ENTRIES)
    .map(([key, rec]) => [key, [...rec]]));
}

/**
 * Bereinigt eine vollständige Übungskonfiguration (Modus, Stufe, optionales Tempo & modusspezifische Optionen).
 * Wird für gemerkte Übungen, Mix-Schritte und geteilte Übungen genutzt.
 */
function sanitizeExerciseConfig(raw, options = {}) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const fallbackMode = options.fallbackMode || null;
  const spec = typeof raw.mode === "string" ? getExerciseModeSpec(raw.mode) : null;
  const mode = spec ? raw.mode : (fallbackMode && getExerciseModeSpec(fallbackMode) ? fallbackMode : null);
  if (!mode) return null;

  const validLevels = getExerciseModeSpec(mode)?.levels || [];
  let level = validLevels[0] ?? 1;
  if (mode === "melody") {
    const mr = raw.melodyRange || raw.level;
    level = validLevels.includes(mr) ? mr : "do-fa";
  } else if (mode === "interval-custom") {
    level = 1;
  } else {
    const parsed = parseInt(raw.level, 10);
    level = validLevels.includes(parsed) ? parsed : (validLevels[0] ?? 1);
  }

  const out = { mode, level };

  const bpmNum = parseInt(raw.bpm, 10);
  out.bpm = (doesExerciseModeSupportBpm(mode) && Number.isFinite(bpmNum) && bpmNum >= 55 && bpmNum <= 160) ? bpmNum : 0;

  if (mode === "cadence-endings" || mode === "cadence-endings-minor") {
    if (EXERCISE_CONFIG_ALLOWED_KEY_MODES.includes(raw.keyMode) && raw.keyMode !== "fixed") {
      out.keyMode = raw.keyMode;
    }
  }

  if (mode === "cadence" || mode === "cadence-minor") {
    if (raw.cadencePos === "random") out.cadencePos = "random";
    if (EXERCISE_CONFIG_ALLOWED_KEY_MODES.includes(raw.keyMode) && raw.keyMode !== "fixed") {
      out.keyMode = raw.keyMode;
    }
    const ts = raw.timeSignature || raw.timeSig;
    if (EXERCISE_CONFIG_ALLOWED_TIME_SIGS.includes(ts) && ts !== "4/4") {
      out.timeSignature = ts;
    }
  }

  if (mode === "interval-melodic" || mode === "interval-melodic-down" || mode === "interval-custom") {
    if (raw.intervalMelodicThenHarmonic === true) out.intervalMelodicThenHarmonic = true;
  }

  if (mode === "interval-custom") {
    if (PRACTICE_OPTION_RULES.intervalCustomRoot.includes(raw.intervalCustomRoot)) {
      out.intervalCustomRoot = raw.intervalCustomRoot;
    }
    if (PRACTICE_OPTION_RULES.intervalCustomScale.includes(raw.intervalCustomScale)) {
      out.intervalCustomScale = raw.intervalCustomScale;
    }
    if (PRACTICE_OPTION_RULES.intervalCustomScope.includes(raw.intervalCustomScope)) {
      out.intervalCustomScope = raw.intervalCustomScope;
    }
    if (Array.isArray(raw.intervalCustomPool)) {
      const pool = Array.from(new Set(raw.intervalCustomPool
        .filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k))));
      if (pool.length >= 2 && pool.length <= 8) out.intervalCustomPool = pool;
    }
  }

  if (mode === "solfege" && level === 17) {
    if (PRACTICE_OPTION_RULES.solfegeCustomKey.includes(raw.solfegeCustomKey)) {
      out.solfegeCustomKey = raw.solfegeCustomKey;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomTonality.includes(raw.solfegeCustomTonality)) {
      out.solfegeCustomTonality = raw.solfegeCustomTonality;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomRange.includes(raw.solfegeCustomRange)) {
      out.solfegeCustomRange = raw.solfegeCustomRange;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomOctave.includes(raw.solfegeCustomOctave)) {
      out.solfegeCustomOctave = raw.solfegeCustomOctave;
    }
  }

  if (mode === "melody") {
    out.melodyRange = level;
    if (PRACTICE_OPTION_RULES.melodyKeyMode.includes(raw.melodyKeyMode) && raw.melodyKeyMode !== "fixed") {
      out.melodyKeyMode = raw.melodyKeyMode;
    }
    if (PRACTICE_OPTION_RULES.melodyOctaveMode.includes(raw.melodyOctaveMode) && raw.melodyOctaveMode !== "single") {
      out.melodyOctaveMode = raw.melodyOctaveMode;
    }
    if (PRACTICE_OPTION_RULES.melodyStyle.includes(raw.melodyStyle) && raw.melodyStyle !== "steady") {
      out.melodyStyle = raw.melodyStyle;
    }
    if (raw.melodyPulse === false) {
      out.melodyPulse = false;
    }
  }

  if (mode === "rhythm-tap") {
    if (raw.rhythmTapReadMode === true) out.rhythmTapReadMode = true;
    if (raw.rhythmTapClick === false) out.rhythmTapClick = false;
  }
  if (RHYTHM_DICTATION_GUIDED_MODES.includes(mode) && raw.rhythmDictationGuided === true) {
    out.rhythmDictationGuided = true;
  }

  if (mode.startsWith("modes-")) {
    if (PRACTICE_OPTION_RULES.modesRoot.includes(raw.modesRoot) && raw.modesRoot !== "auto") {
      out.modesRoot = raw.modesRoot;
    }
    if (raw.modesRootPad === true) out.modesRootPad = true;
  }

  if (CHORD_ROOT_MODES.includes(mode) && PRACTICE_OPTION_RULES.chordRoot.includes(raw.chordRoot) && raw.chordRoot !== "0") {
    out.chordRoot = raw.chordRoot;
  }

  const supportsNotationKeyMode = typeof isNotationStaffMode === "function"
    ? isNotationStaffMode(mode)
    : (mode.startsWith("notation-") && !isNotationTheoryMode(mode) && !isScaleBuildMode(mode) && mode !== "notation-symbols" && mode !== "notation-rhythm-entry" && mode !== "notation-two-voice");
  if (supportsNotationKeyMode && raw.notationKeyMode) {
    const nkm = typeof normalizeNotationKeyMode === "function"
      ? normalizeNotationKeyMode(raw.notationKeyMode)
      : String(raw.notationKeyMode).slice(0, 16);
    if (nkm && nkm !== "none") out.notationKeyMode = nkm;
  }

  if (mode === "sing-interval" && PRACTICE_OPTION_RULES.singIntervalDirection.includes(raw.singIntervalDirection) && raw.singIntervalDirection !== "up") {
    out.singIntervalDirection = raw.singIntervalDirection;
  }
  if (mode === "midi-interval" && PRACTICE_OPTION_RULES.midiIntervalDirection.includes(raw.midiIntervalDirection) && raw.midiIntervalDirection !== "up") {
    out.midiIntervalDirection = raw.midiIntervalDirection;
  }
  // Gitarre ist der Standard und steht nicht dabei. So bleiben ältere Einträge und Links gültig.
  if (hasTabInstrumentChoice(mode, out.level) && raw.tabInstrument === "bass") out.tabInstrument = "bass";

  return out;
}

/** Stabile Signatur einer Übungskonfiguration (ohne id/title), um Duplikate beim Merken zu erkennen. */
function getExerciseConfigSignature(raw) {
  const clean = sanitizeExerciseConfig(raw);
  if (!clean) return "";
  const sorted = {};
  Object.keys(clean).sort().forEach(k => {
    const v = clean[k];
    sorted[k] = Array.isArray(v) ? [...v].sort() : v;
  });
  return JSON.stringify(sorted);
}

function getDefaultExerciseLabelForCatalog(mode) {
  const spec = getExerciseModeSpec(mode);
  if (spec && spec.label) return spec.label;
  return String(mode || "");
}

// Frühere deutsche Standardnamen: Gespeicherte Übungen und Mix-Schritte tragen sie als Titel. Beim Laden bekommen
// sie den heutigen Namen, sonst gälten sie als selbst vergeben und blieben in jeder Sprache deutsch.
const LEGACY_EXERCISE_LABELS = Object.freeze({
  "interval-melodic": "Intervalle (Aufwärts)",
  "interval-melodic-down": "Intervalle (Abwärts)",
  "interval-harmonic": "Intervalle (Gleichz.)",
  "interval-drone": "Intervalle (Grundton-Fläche)",
  "intonation": "Intonation (zu hoch / zu tief)",
  "chord-arp-up": "Akkorde (Arpeggio ↗)",
  "chord-arp-down": "Akkorde (Arpeggio ↘)",
  "interval-chords": "Akkorde (Gleichz.)",
  "solfege": "Solfège",
  "rhythm-meter": "Rhythmus • Taktart",
  "rhythm-dictation": "Rhythmus • Diktat",
  "rhythm-tap": "Rhythmus • Nachklopfen",
  "rhythm-groove": "Rhythmus • Groove",
  "prod-tone": "Frequenzen • Reinton",
  "prod-eq-noise": "EQ • Boost im Noise",
  "prod-eq-mix": "EQ im Band-Mix (Boost & Cut)",
  "modes-scale": "Modi • Tonleitern erkennen",
  "modes-char": "Modi • Charakterton",
  "modes-cadence": "Modi • Kadenzen & Akkordpendel",
  "notation-treble": "Notation • Violinschlüssel",
  "notation-bass": "Notation • Bassschlüssel",
  "notation-alto": "Notation • Altschlüssel",
  "notation-tenor": "Notation • Tenorschlüssel",
  "notation-key-id": "Notation • Tonart bestimmen",
  "notation-scales": "Notation • Tonleiter erkennen",
  "notation-meter": "Notation • Taktart lesen",
  "notation-mixed": "Notation • Schlüssel-Mix",
  "notation-grand": "Notation • Doppelsystem",
  "notation-melody-entry": "Notation • Melodielücken",
  "notation-rhythm-entry": "Notation • Rhythmus notieren",
  "notation-melody-dictation": "Notation • Melodiediktat (frei)",
  "notation-two-voice": "Notation • Zweistimmiges Diktat",
  "notation-chord-build": "Notation • Akkorde bilden",
  "notation-chords": "Notation • Akkorde lesen",
  "notation-symbols": "Notation • Symbole & Begriffe",
  "interval-custom": "Intervalle (Eigene Auswahl)"
});

function sanitizeExerciseTitle(rawTitle, mode) {
  const title = truncateUserText(rawTitle || "", 36);
  return title === LEGACY_EXERCISE_LABELS[mode] ? getDefaultExerciseLabelForCatalog(mode) : title;
}

function sanitizeSavedExerciseEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const cfg = sanitizeExerciseConfig(raw);
  if (!cfg) return null;
  const idStr = String(raw.id || `ex_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const titleStr = sanitizeExerciseTitle(raw.title, cfg.mode) || getDefaultExerciseLabelForCatalog(cfg.mode);
  return {
    id: idStr || `ex_${Date.now()}_${fallbackIdx}`,
    title: titleStr,
    ...cfg
  };
}

function sanitizeMixStep(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const cfg = sanitizeExerciseConfig(raw, { fallbackMode: raw.fallbackMode || null });
  if (!cfg) return null;
  const limitType = raw.limitType === "minutes" ? "minutes" : "tasks";
  const defaultVal = limitType === "minutes" ? MIX_STEP_DEFAULT_MINUTES : MIX_STEP_DEFAULT_TASKS;
  const parsedVal = parseInt(raw.limitValue, 10);
  const limitValue = Number.isFinite(parsedVal)
    ? Math.max(MIX_STEP_MIN_LIMIT, Math.min(MIX_STEP_MAX_LIMIT, parsedVal))
    : defaultVal;
  const titleStr = sanitizeExerciseTitle(raw.title, cfg.mode) || getDefaultExerciseLabelForCatalog(cfg.mode);
  const out = {
    title: titleStr,
    ...cfg,
    limitType,
    limitValue
  };
  if (typeof raw.savedExerciseId === "string" && raw.savedExerciseId) {
    const cleanRef = raw.savedExerciseId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
    if (cleanRef) out.savedExerciseId = cleanRef;
  }
  return out;
}

function sanitizeMixEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  let steps = [];
  if (Array.isArray(raw.steps) && raw.steps.length > 0) {
    steps = raw.steps.map((s, idx) => sanitizeMixStep(s, idx)).filter(Boolean).slice(0, MIX_MAX_STEPS);
  } else {
    // Alt-Format (Schema ≤ 3): einzelne Übung direkt auf dem Mix-Objekt → in 1-Schritt-Reihe umwandeln
    const legacyMode = typeof raw.mode === "string" && getExerciseModeSpec(raw.mode) ? raw.mode : "cadence";
    const singleStep = sanitizeMixStep({
      ...raw,
      mode: legacyMode,
      limitType: raw.limitType === "minutes" ? "minutes" : "tasks",
      limitValue: raw.limitValue ?? MIX_STEP_DEFAULT_TASKS
    }, 0);
    if (singleStep) steps = [singleStep];
  }
  if (steps.length === 0) return null;
  const idStr = String(raw.id || `mix_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const firstStep = steps[0];
  const titleStr = sanitizeExerciseTitle(raw.title, firstStep.mode) || firstStep.title || getDefaultExerciseLabelForCatalog(firstStep.mode);
  return {
    id: idStr || `mix_${Date.now()}_${fallbackIdx}`,
    title: titleStr,
    steps
  };
}

// Erlaubte Stufen für das flexible Wochenziel (0 = Aus, sonst 2–7 Tage pro Woche)
const WEEKLY_GOAL_OPTIONS = [0, 2, 3, 4, 5, 7];

function sanitizeWeeklyGoalDays(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return 0;
  const rounded = Math.round(n);
  if (rounded === 0) return 0;
  if (rounded >= 2 && rounded <= 7 && n === rounded) return rounded;
  return 0;
}

// Aktiver Lernpfad: nur Format prüfen – ob die ID (noch) im Katalog steht, entscheidet getActiveLearningPath()
function sanitizeLearningPathState(raw) {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const id = typeof src.activeId === "string" && /^[a-z0-9-]{2,40}$/.test(src.activeId) ? src.activeId : "";
  const day = Number(src.startedDay);
  return {
    activeId: id,
    startedDay: id && Number.isInteger(day) && day > 0 && day < 1e6 ? day : 0
  };
}

function sanitizeUserProfile(raw) {
  const def = createDefaultProfile();
  if (!raw || typeof raw !== "object") return def;

  const validRole = (typeof raw.role === "string" && Object.prototype.hasOwnProperty.call(PROFILE_ROLE_OPTIONS, raw.role))
    ? raw.role
    : PROFILE_ROLE_DEFAULT;
  const validInstruments = Array.isArray(raw.instruments)
    ? Array.from(new Set(
        raw.instruments
          .map(i => (i === "Schlagzeug" ? "Percussion" : i))
          .filter(i => PROFILE_INSTRUMENT_OPTIONS.includes(i))
      )).slice(0, PROFILE_INSTRUMENT_OPTIONS.length)
    : def.instruments;
  const focuses = normalizeProfileFocuses(raw.focuses, raw.focus);
  const breakEnabled = raw.breakReminderEnabled === undefined ? DEFAULT_BREAK_REMINDER_ENABLED : Boolean(raw.breakReminderEnabled);
  const breakMinutes = sanitizeBreakReminderMinutes(raw.breakReminderMinutes);

  let savedExercises = def.savedExercises;
  if (Array.isArray(raw.savedExercises)) {
    savedExercises = raw.savedExercises.map((e, idx) => sanitizeSavedExerciseEntry(e, idx)).filter(Boolean).slice(0, SAVED_EXERCISES_MAX);
  }

  let mixes = def.mixes;
  if (Array.isArray(raw.mixes)) {
    mixes = raw.mixes.map((m, idx) => sanitizeMixEntry(m, idx)).filter(Boolean).slice(0, 16);
  }

  let metronomeProfiles = def.metronomeProfiles;
  if (Array.isArray(raw.metronomeProfiles)) {
    metronomeProfiles = raw.metronomeProfiles
      .map((mp, idx) => sanitizeMetronomeProfileEntry(mp, idx))
      .filter(Boolean)
      .slice(0, 16);
  }

  const customThemes = Array.isArray(raw.customThemes)
    ? sanitizeCustomThemesArray(raw.customThemes)
    : def.customThemes;

  const examHistory = Array.isArray(raw.examHistory)
    ? sanitizeExamHistoryArray(raw.examHistory)
    : [];

  return {
    schemaVersion: PROFILE_SCHEMA_VERSION,
    name: truncateUserText(raw.name || "", 24),
    role: validRole,
    instruments: validInstruments,
    focus: focuses[0] || "allround",
    focuses: focuses,
    notation: raw.notation === "intl" ? "intl" : "de",
    notationManual: Boolean(raw.notationManual),
    intervalNotation: raw.intervalNotation === "intl" ? "intl" : "de",
    intervalNotationManual: Boolean(raw.intervalNotationManual),
    intervalDistanceHelp: sanitizeIntervalDistanceHelp(raw.intervalDistanceHelp),
    intervalDistanceHelpManual: Boolean(raw.intervalDistanceHelpManual),
    exerciseHints: Boolean(raw.exerciseHints),
    exerciseHintsManual: Boolean(raw.exerciseHintsManual),
    tempoShowBpm: raw.tempoShowBpm !== false,
    tempoShowBpmManual: Boolean(raw.tempoShowBpmManual),
    solfegeLabels: raw.solfegeLabels === "numbers" ? "numbers" : "syllables",
    harmonyLabels: raw.harmonyLabels === "functions" ? "functions" : "roman",
    breakReminderEnabled: breakEnabled,
    breakReminderMinutes: breakMinutes,
    savedExercises: savedExercises,
    mixes: mixes,
    metronomeProfiles: metronomeProfiles,
    metronomeMix: sanitizeMetronomeMix(raw.metronomeMix),
    metronomeSound: normalizeMetronomeSoundProfile(raw.metronomeSound),
    instrumentMix: sanitizeInstrumentMix(raw.instrumentMix),
    pianoSound: sanitizePianoSound(migratePianoSoundDefaults(raw)),
    pianoSoundDefaultV2: true,
    droneMix: sanitizeDroneMix(migrateDroneMixDefault(raw)),
    droneMixDefaultV2: true,
    droneMixDefaultV3: true,
    customThemes: customThemes,
    examHistory: examHistory,
    examRefresh: sanitizeExamRefresh(raw.examRefresh),
    // Ältere Profile (vor Einführung des Felds) gelten als „schon geübt“
    hasPracticed: raw.hasPracticed === undefined ? true : Boolean(raw.hasPracticed),
    showHomeQuickMixes: Boolean(raw.showHomeQuickMixes),
    homeQuickMixMode: sanitizeHomeQuickMixMode(raw.homeQuickMixMode, raw.showHomeQuickMixes ? "custom" : "auto"),
    singAlongTips: raw.singAlongTips !== false,
    singAlongPause: Boolean(raw.singAlongPause),
    singAlongIntroCounts: (raw.singAlongIntroCounts && typeof raw.singAlongIntroCounts === "object")
      ? Object.fromEntries(Object.entries(raw.singAlongIntroCounts)
          .filter(([k, v]) => /^[a-z-]{3,32}$/.test(k) && Number.isFinite(Number(v)))
          .map(([k, v]) => [k, Math.max(0, Math.min(99, Math.round(Number(v))))]))
      : {},
    singAlongIntroDone: Boolean(raw.singAlongIntroDone),
    // Stimmlage für „… treffen“ ("" = noch nicht gewählt)
    singVoiceRange: ["mixed", "soprano", "alto", "tenor", "bass"].includes(raw.singVoiceRange) ? raw.singVoiceRange : "",
    exerciseTutorials: raw.exerciseTutorials !== false,
    seenTutorials: Array.isArray(raw.seenTutorials)
      ? Array.from(new Set(raw.seenTutorials.filter(k => typeof k === "string" && /^[a-z0-9-]{2,32}$/.test(k)))).slice(-SEEN_TUTORIALS_MAX)
      : [],
    modesRootHintSeen: Boolean(raw.modesRootHintSeen),
    chordRootHintSeen: Boolean(raw.chordRootHintSeen),
    chordRootChangeSeen: Boolean(raw.chordRootChangeSeen),
    intervalRootChangeSeen: Boolean(raw.intervalRootChangeSeen),
    majorMinorBreakSeen: Boolean(raw.majorMinorBreakSeen),
    cadenceKeyHintSeen: Boolean(raw.cadenceKeyHintSeen),
    tuner: sanitizeTunerPrefs(raw.tuner),
    fretboardTab: raw.fretboardTab === true,
    showAchievements: raw.showAchievements !== false,
    showProgressHints: raw.showProgressHints !== false,
    showCategoryDetails: raw.showCategoryDetails === true,
    showStageSticker: raw.showStageSticker !== false,
    reduceTransparency: raw.reduceTransparency === true,
    // Tagesrunde: Kurz 6 / Normal 12 / Lang 21 Aufgaben (gleiche Werte wie DAILY_ROUND_LENGTHS in js/daily-round.js)
    dailyRoundLength: [6, 12, 21].includes(Number(raw.dailyRoundLength)) ? Number(raw.dailyRoundLength) : 12,
    weeklyGoalDays: sanitizeWeeklyGoalDays(raw.weeklyGoalDays),
    learningPath: sanitizeLearningPathState(raw.learningPath),
    hearingComparisons: sanitizeHearingComparisons(raw.hearingComparisons),
    selectedTitleId: typeof raw.selectedTitleId === "string" && /^[a-z0-9-]{2,32}$/.test(raw.selectedTitleId)
      ? raw.selectedTitleId
      : "",
    achievements: typeof sanitizeAchievementsData === "function"
      ? sanitizeAchievementsData(raw.achievements)
      : (raw.achievements && typeof raw.achievements === "object" ? raw.achievements : { unlocked: {}, stats: {} }),
    practice: sanitizePracticeProgress(raw.practice),
    reviewWeights: sanitizeReviewWeights(raw.reviewWeights),
    reviewConfusions: sanitizeReviewConfusions(raw.reviewConfusions),
    levelStats: sanitizeLevelStats(raw.levelStats),
    pathChecks: sanitizePathChecks(raw.pathChecks)
  };
}

// ---------- Beschädigtes Profil ----------
// Lässt sich das gespeicherte Profil nicht vollständig lesen, übernimmt loadUserProfile() jedes noch lesbare Feld und
// hebt den alten Text unverändert als Kopie auf, bevor ihn das nächste Speichern ersetzt. Das Konto zeigt die Kopie,
// bis sie wiederhergestellt oder gelöscht ist (js/profile.js, „Kopie eines beschädigten Profils“).
let _profileRescuePending = false; // Lesen fehlgeschlagen, Kopie noch nicht angelegt
let _profileDamageFound = false;   // in dieser Sitzung aufgefallen → Hinweis nach dem Start

function getProfileRescueCopy() {
  try {
    return (typeof localStorage !== "undefined" && localStorage.getItem(PROFILE_RESCUE_STORAGE_KEY)) || "";
  } catch (_err) {
    return "";
  }
}

/** Legt die Kopie an, falls eine aussteht. false: noch nicht möglich, das Profil darf dann nicht überschrieben werden. */
function keepProfileRescueCopy() {
  if (!_profileRescuePending) return true;
  try {
    const raw = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY) || "";
    // Ohne ein einziges ausgefülltes Feld gibt es nichts zu retten; eine ausführlichere ältere Kopie bleibt stehen
    if (/"\w+"\s*:\s*[^\s,}]/.test(raw) && raw.length > getProfileRescueCopy().length) {
      localStorage.setItem(PROFILE_RESCUE_STORAGE_KEY, raw);
    }
    _profileRescuePending = false;
    return true;
  } catch (_err) {
    return false;
  }
}

/** Kopie bewusst aufgeben (gelöscht, wiederhergestellt oder alles zurückgesetzt). */
function clearProfileRescueCopy() {
  _profileRescuePending = false;
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(PROFILE_RESCUE_STORAGE_KEY);
  } catch (_err) {}
}

function readStoredUserProfile(parsed) {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new TypeError("profile is not an object");
  const needsLegacyThemes = !(Number(parsed.schemaVersion) >= 2);
  return sanitizeUserProfile(migrateUserProfileSchema(parsed, {
    legacyCustomThemes: needsLegacyThemes ? loadLegacyCustomThemesFromStorage() : null
  }));
}

/** Feld für Feld: Ein einzelner Fehler (kaputter Wert, Fehler in einer Teilprüfung) kostet nur dieses Feld. */
function rescueReadableProfileFields(parsed) {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const { schemaVersion, ...fields } = parsed;
  let kept = { schemaVersion };
  let rescued = null;
  for (const [key, value] of Object.entries(fields)) {
    try {
      const next = { ...kept, [key]: value };
      rescued = readStoredUserProfile(next);
      kept = next;
    } catch (_err) {}
  }
  return rescued;
}

// Merkt sich den zuletzt geladenen bzw. geschriebenen Profil-String dieses Tabs,
// um gleichzeitige Änderungen aus einem anderen Tab nicht still zu überschreiben (B-19).
let _lastPersistedProfileJson = null;

function notePersistedProfileRaw(rawJson) {
  _lastPersistedProfileJson = typeof rawJson === "string" ? rawJson : null;
}

function getLastPersistedProfileRaw() {
  return _lastPersistedProfileJson;
}

/**
 * Führt Fortschritte aus einem anderen Tab (remoteProfile) nicht-destruktiv mit dem lokalen
 * Stand (localProfile) zusammen, damit paralleles Üben in zwei Tabs keinen Fortschritt verliert.
 */
function mergeExternalProfileChanges(localProfile, remoteProfile) {
  if (!localProfile || !remoteProfile || typeof remoteProfile !== "object") return localProfile;
  const merged = sanitizeUserProfile(localProfile);
  const remote = sanitizeUserProfile(remoteProfile);

  // 1) Stufen-Fortschritt: fehlende oder deutlich weiter fortgeschrittene / sicherere Stufen retten
  const localStats = merged.levelStats || {};
  const remoteStats = remote.levelStats || {};
  for (const [key, rRec] of Object.entries(remoteStats)) {
    const lRec = localStats[key];
    if (!lRec) {
      localStats[key] = rRec.slice();
    } else {
      const rBetter = (rRec[4] > lRec[4])
        || (rRec[4] === lRec[4] && (rRec[2] > lRec[2] || (rRec[2] === lRec[2] && rRec[0] > lRec[0])));
      if (rBetter) localStats[key] = rRec.slice();
    }
  }
  merged.levelStats = sanitizeLevelStats(localStats);
  for (const [key, rec] of Object.entries(remote.pathChecks)) {
    const own = merged.pathChecks[key];
    if (!own || rec[0] > own[0] || (rec[0] === own[0] && rec[1] > own[1])) merged.pathChecks[key] = rec;
  }

  // 2) Meilensteine & Tageswerte (Vereinigungsmenge bzw. Maximum je Tag)
  const lAch = merged.achievements || { unlocked: {}, stats: {} };
  const rAch = remote.achievements || { unlocked: {}, stats: {} };
  const unlocked = { ...(rAch.unlocked || {}), ...(lAch.unlocked || {}) };
  for (const [id, rVal] of Object.entries(rAch.unlocked || {})) {
    const lVal = lAch.unlocked?.[id];
    if (lVal && rVal && typeof lVal === "number" && typeof rVal === "number") {
      unlocked[id] = Math.min(lVal, rVal);
    }
  }
  const lAStats = lAch.stats || {};
  const rAStats = rAch.stats || {};
  const daySet = new Set([
    ...(Array.isArray(lAStats.practiceDays) ? lAStats.practiceDays : []),
    ...(Array.isArray(rAStats.practiceDays) ? rAStats.practiceDays : [])
  ]);
  const mergeDayMap = (a, b) => {
    const out = { ...(b || {}), ...(a || {}) };
    for (const [k, v] of Object.entries(b || {})) {
      if (Number.isFinite(v)) out[k] = Math.max(Number(out[k]) || 0, v);
    }
    return out;
  };
  merged.achievements = typeof sanitizeAchievementsData === "function"
    ? sanitizeAchievementsData({
        ...lAch,
        unlocked,
        stats: {
          ...rAStats,
          ...lAStats,
          practiceDays: Array.from(daySet).sort(),
          practiceDayCounts: mergeDayMap(lAStats.practiceDayCounts, rAStats.practiceDayCounts),
          practiceDaySeconds: mergeDayMap(lAStats.practiceDaySeconds, rAStats.practiceDaySeconds),
          totalSolved: Math.max(Number(lAStats.totalSolved) || 0, Number(rAStats.totalSolved) || 0),
          bestPracticeDaySeconds: Math.max(Number(lAStats.bestPracticeDaySeconds) || 0, Number(rAStats.bestPracticeDaySeconds) || 0)
        }
      })
    : lAch;

  // 3) Prüfungsverlauf (fehlende Prüfungs-IDs erhalten)
  const seenExamIds = new Set((merged.examHistory || []).map(e => e?.id).filter(Boolean));
  const extraExams = (remote.examHistory || []).filter(e => e?.id && !seenExamIds.has(e.id));
  if (extraExams.length) {
    merged.examHistory = sanitizeExamHistoryArray([...(merged.examHistory || []), ...extraExams]);
  }

  // 4) Gesehene Tutorials (Vereinigungsmenge)
  if (Array.isArray(remote.seenTutorials) && remote.seenTutorials.length) {
    merged.seenTutorials = Array.from(new Set([...(remote.seenTutorials || []), ...(merged.seenTutorials || [])])).slice(-SEEN_TUTORIALS_MAX);
  }

  return merged;
}

function loadUserProfile() {
  let parsed = null;
  try {
    if (typeof localStorage === "undefined") {
      _lastPersistedProfileJson = null;
      return createDefaultProfile();
    }
    const raw = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY);
    if (raw) {
      parsed = JSON.parse(raw);
      const loaded = readStoredUserProfile(parsed);
      _lastPersistedProfileJson = raw;
      return loaded;
    }
    _lastPersistedProfileJson = null;
  } catch (_err) {
    _lastPersistedProfileJson = null;
    _profileDamageFound = true;
    _profileRescuePending = true;
    keepProfileRescueCopy();
    const rescued = rescueReadableProfileFields(parsed);
    if (rescued) return rescued;
  }
  // Kein (lesbares) Profil, aber evtl. Alt-Themes aus einer sehr frühen Version
  const def = createDefaultProfile();
  def.customThemes = loadLegacyCustomThemesFromStorage();
  return def;
}

// Die Start-Aufgabe, die app.js beim Laden im Hintergrund erzeugt, darf nichts speichern: Bei einem Erststart
// stünde sonst schon ein Profil im Speicher, isFirstRunOnboardingNeeded() wäre falsch und der Willkommens-
// Assistent würde übersprungen (u. a. nach dem Neuinstallieren der Android-App). Änderungen bleiben im
// Arbeitsspeicher und landen mit dem nächsten echten Speichern im Profil.
let _profilePersistSuspendDepth = 0;

function runWithoutProfilePersist(fn) {
  _profilePersistSuspendDepth += 1;
  try {
    return fn();
  } finally {
    _profilePersistSuspendDepth -= 1;
  }
}

function buildPersistedUserProfile(profile) {
  const sanitized = sanitizeUserProfile(profile);
  const compactThemes = sanitized.customThemes.map(t => t ? {
    id: t.id,
    slotIndex: t.slotIndex,
    name: t.name,
    colors: t.colors,
    updatedAt: t.updatedAt
  } : null);
  return {
    sanitized,
    persisted: { ...sanitized, customThemes: compactThemes }
  };
}

/**
 * Speichert das Profil. Rückgabe true, wenn das Profil selbst sicher im localStorage steht
 * (der Theme-Darstellungs-Cache zählt nicht). options.silent: keinen allgemeinen Speicher-Hinweis zeigen.
 * options.requireWrite: aufgeschobenes Speichern gilt nicht als bestätigter Schreibvorgang.
 */
function saveUserProfile(profile, options = null) {
  if (_profilePersistSuspendDepth > 0) return !options?.requireWrite;
  let sanitized = null;
  try {
    if (typeof localStorage === "undefined") return false;
    let sourceProfile = profile;
    if (!options?.forceOverwrite && _lastPersistedProfileJson !== null) {
      const currentRaw = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY);
      if (currentRaw && currentRaw !== _lastPersistedProfileJson) {
        try {
          const remoteProfile = readStoredUserProfile(JSON.parse(currentRaw));
          sourceProfile = mergeExternalProfileChanges(profile, remoteProfile);
        } catch (_mergeErr) {}
      }
    }
    const built = buildPersistedUserProfile(sourceProfile);
    sanitized = built.sanitized;
    // Ein beschädigter alter Stand wird erst ersetzt, wenn seine Kopie sicher liegt
    if (!keepProfileRescueCopy()) throw new Error("profile copy missing");
    const serialized = JSON.stringify(built.persisted);
    localStorage.setItem(PERSONAL_PROFILE_STORAGE_KEY, serialized);
    _lastPersistedProfileJson = serialized;
    if (sourceProfile !== profile && profile && typeof profile === "object") {
      Object.assign(profile, sanitized);
    }
  } catch (_err) {
    if (!options?.silent) notifyStorageSaveFailed();
    return false;
  }
  try {
    saveCustomThemesToStorage(sanitized.customThemes);
    syncNativeStorageMirror();
    if (typeof scheduleLocalRemindersContentRefresh === "function") scheduleLocalRemindersContentRefresh();
    if (typeof scheduleAndroidWidgetSync === "function") scheduleAndroidWidgetSync();
  } catch (_cacheErr) {}
  return true;
}

function formatSessionMMSS(totalSec) {
  const safe = Math.max(0, Math.floor(Number(totalSec) || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveEffectiveAppearance(pref) {
  if (pref === "light" || pref === "dark") return pref;
  const prefersDark =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

const CADENCE_DEFAULT_BPM = 120;
const SOLFEGE_DEFAULT_BPM = 120;
const CHORD_ARPEGGIO_DEFAULT_BPM = 80;
const EXERCISE_DEFAULT_BPM = 90;
const WARMUP_DEFAULT_BPM = 80;
const SOLFEGE_LOOP_INTERVAL_MS = 3000;

const MODE_CATEGORY_MAP = Object.fromEntries(
  Object.entries(EXERCISE_MODE_REGISTRY).map(([mode, spec]) => [mode, spec.category])
);

/**
 * Liefert den Kategorie-Schlüssel (z. B. "interval", "chords") für einen Übungsmodus.
 */
function getCategoryForMode(mode) {
  return MODE_CATEGORY_MAP[mode] || "cadence";
}

/**
 * Liefert den lokalisierten Überbegriff einer Kategorie für Top-Bar und Navigation.
 */
function getCategoryTitle(categoryKey) {
  const catNames = {
    mixed: tr("Kombi-Prüfungen", "Combined Exams"),
    cadence: tr("Kadenzen", "Cadences"),
    interval: tr("Intervalle", "Intervals"),
    chords: tr("Akkorde", "Chords"),
    melody: tr("Melodien", "Melodies"),
    solfege: tr("Solfège", "Solfège"),
    rhythm: tr("Rhythmus", "Rhythm"),
    notation: tr("Notation", "Notation"),
    production: tr("Produktion", "Production"),
    modes: tr("Tonleitern & Modi", "Scales & Modes"),
    warmup: tr("Singen", "Singing")
  };
  return catNames[categoryKey] || tr("Übungen", "Exercises");
}
