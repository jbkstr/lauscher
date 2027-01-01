/**
 * Lauscher • Lokale Meilensteine, Musiker-Titel & Bonus-Themes
 * 100 % lokal im Profil gespeichert, abschaltbar, ohne Punktestand- oder Serien-Zwang.
 * Texte liegen ko-lokalisiert für alle 12 Sprachen in i18n/achievements.js.
 */

// Zum Testen aller Meilensteine & Bonus-Themes: dev/lauscher-dev-profile.json über „Profil laden“
// einspielen (erzeugt von scripts/build-dev-profile.py).
"use strict";

const ACHIEVEMENT_GROUPS = ["explore", "music", "craft", "exams", "habit"];

const ACHIEVEMENT_DEFAULT_MIX_IDS = new Set(["mix_warmup", "mix_intervals", "mix_groove"]);

const ACHIEVEMENT_TOOL_VIEWS = new Set([
  "metronome",
  "tuner",
  "drone",
  "freeplay",
  "fretboard",
  "piano-guide",
  "circle",
  "capo",
  "transpose",
  "nashville"
]);

const ACHIEVEMENT_INTERVAL_MODES = ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"];
const ACHIEVEMENT_BAND_MIX_MODES = ["prod-eq-mix", "prod-balance", "prod-reverb", "prod-comp"];
const ACHIEVEMENT_TRITONE_LEVELS = ["5", "13"]; // „Alle Intervalle“ und „Bis zur Oktave mit Tritonus“

// Höchste Stufen für „Gipfelstürmer“, wo die Übung mehrere Reihen hat. Sonst gilt die letzte Stufe der Registry.
const ACHIEVEMENT_HIGHEST_LEVELS = {
  ...Object.fromEntries(ACHIEVEMENT_INTERVAL_MODES.map(mode => [mode, ["5"]])),
  solfege: ["8", "16"],
  melody: ["long-major", "long-minor"]
};

const ACHIEVEMENT_LASTING_STAGE = 3; // Auffrischung nach der 90-Tage-Pause bestanden (NODE_REFRESH_INTERVAL_DAYS)

// Jedes Bonus-Theme hat ein eigenes Bühnenbild (css/tutorials-notation-themes.css), eine Kurzbeschreibung und
// eine kleine Erkennungsmelodie für den Freischalt-Moment: [Startzeit s, Töne, Dauer s].
// Mit milestones zählen nur diese Meilensteine, sonst alle. requiredCount nennt, wie viele davon es braucht.
const ACHIEVEMENT_PRODUCTION_IDS = ["prod-studio-ear", "soundstage-ear", "soundstage-architect", "studio-mix-console", "studio-mix-complete"];

const ACHIEVEMENT_BONUS_THEMES = [
  {
    id: "mitternacht",
    requiredCount: 5,
    nameKey: "themeMidnight",
    taglineKey: "taglineMidnight",
    jingle: [
      [0, ["D3", "F4", "A4", "C5", "E5"], 0.6],
      [0.5, ["G2", "F4", "B4", "E5"], 0.6],
      [1.0, ["C3", "E4", "G4", "B4", "D5"], 2.0]
    ]
  },
  {
    id: "konzertsaal",
    requiredCount: 10,
    nameKey: "themeConcert",
    taglineKey: "taglineConcert",
    jingle: [
      [0, ["C4"], 0.5], [0.14, ["E4"], 0.5], [0.28, ["G4"], 0.5], [0.42, ["C5"], 0.7],
      [0.78, ["C3", "G3", "E4", "G4", "C5"], 1.8]
    ]
  },
  {
    id: "analogstudio",
    requiredCount: 3,
    milestones: ACHIEVEMENT_PRODUCTION_IDS,
    nameKey: "themeStudio",
    taglineKey: "taglineStudio",
    jingle: [
      // Je Akkord rastet der Regler im Freischalt-Fenster einmal weiter (@keyframes studioUnlockKnob)
      [0.36, ["F3", "A3", "C4", "E4", "G4"], 0.55],
      [0.80, ["G3", "B3", "E4", "F4", "A4"], 0.55],
      [1.24, ["C3", "G3", "D4", "E4", "B4"], 2.0]
    ]
  },
  {
    id: "klangkosmos",
    requiredCount: 25,
    nameKey: "themeCosmos",
    taglineKey: "taglineCosmos",
    jingle: [
      [0, ["C4"], 0.5], [0.16, ["G4"], 0.5], [0.32, ["D5"], 0.5],
      [0.48, ["F#5"], 0.55], [0.64, ["B5"], 0.7],
      [0.98, ["C3", "G3", "D4", "E4", "F#4", "B4"], 2.2]
    ]
  }
];

const ACHIEVEMENT_TITLES = [
  { id: "title-explorer",      milestoneId: "category-explorer" },
  { id: "title-allworlds",     milestoneId: "all-categories" },
  { id: "title-scholar",       milestoneId: "knowledge-scholar" },
  { id: "title-ear",           milestoneId: "streak-10" },
  { id: "title-virtuoso",      milestoneId: "streak-20" },
  { id: "title-harmony",       milestoneId: "cadence-architect" },
  { id: "title-modes",         milestoneId: "modes-traveler" },
  { id: "title-studio",        milestoneId: "prod-studio-ear" },
  { id: "title-soundstage",    milestoneId: "soundstage-architect" },
  { id: "title-reader",        milestoneId: "three-clefs" },
  { id: "title-groove",        milestoneId: "blind-groove" },
  { id: "title-meter",         milestoneId: "odd-meter-master" },
  { id: "title-voice",         milestoneId: "sing-session" },
  { id: "title-player",        milestoneId: "active-player" },
  { id: "title-allrounder",    milestoneId: "exam-allrounder" },
  { id: "title-gold",          milestoneId: "exam-perfect" },
  { id: "title-master",        milestoneId: "exam-six-categories" },
  { id: "title-kapellmeister", milestoneId: "exam-complete-all" },
  { id: "title-steady",        milestoneId: "days-7" },
  { id: "title-grandmaster",   milestoneId: "mastered-areas" }
];

// ---------- Sichere Stufen (Häkchen aus profile.levelStats) ----------

/**
 * Sichere Stufen für die Können-Meilensteine: [{ mode, level, category, refreshStage }]. Varianten derselben Stufe
 * (Kadenz an letzter oder zufälliger Stelle, Tonart-Gruppen beim Notenlesen, Melodie-Stile) zählen nur einmal.
 */
function getMasteredLevels() {
  const found = new Map();
  for (const [nodeKey, rec] of Object.entries(state?.profile?.levelStats || {})) {
    if (!Array.isArray(rec) || rec[4] !== 1) continue;
    const parts = nodeKey.split(":");
    const mode = parts[0] === "rhythm-tap-read" ? "rhythm-tap" : parts[0];
    if (!getExerciseModeSpec(mode)) continue;
    const levelKey = parts.slice(0, mode === "melody" ? 4 : 2).join(":");
    const refreshStage = Math.max(Number(rec[5]) || 0, found.get(levelKey)?.refreshStage || 0);
    found.set(levelKey, { mode, level: parts[1], category: MODE_CATEGORY_MAP[mode], refreshStage });
  }
  return [...found.values()];
}

function countMasteredLevels(levels, modes) {
  return levels.filter(entry => modes.includes(entry.mode)).length;
}

function countMasteredModes(levels, modes) {
  return modes.filter(mode => levels.some(entry => entry.mode === mode)).length;
}

function hasMasteredLevel(levels, modes, allowedLevels = null) {
  return levels.some(entry => modes.includes(entry.mode) && (!allowedLevels || allowedLevels.includes(entry.level))) ? 1 : 0;
}

function isHighestExerciseLevel({ mode, level }) {
  const all = getExerciseModeSpec(mode).levels;
  const highest = ACHIEVEMENT_HIGHEST_LEVELS[mode] || [String(all[all.length - 1])];
  return all.length > 1 && highest.includes(level);
}

// ---------- Katalog ----------
// getValue(stats, levels): levels = getMasteredLevels(). „Sicher“ heißt überall dasselbe wie das Häkchen der Stufe.
// retired: nicht mehr erreichbar und nur noch für alle sichtbar, die ihn haben. Nie löschen, sonst fehlt er in der
// Zahl der Meilensteine und ein Bonus-Theme könnte sich wieder sperren.
const ACHIEVEMENTS_CATALOG = [
  // ===== 1. ENTDECKER (8) =====
  {
    id: "first-sound",
    group: "explore",
    icon: "note",
    target: 1,
    getValue: (stats) => (Number(stats.solvedCount) || 0) > 0 || stats.categoriesTried?.length ? 1 : 0
  },
  {
    id: "category-explorer",
    group: "explore",
    icon: "compass",
    titleRewardId: "title-explorer",
    target: 5,
    getValue: (stats) => Math.min(5, (stats.categoriesTried || []).length)
  },
  {
    id: "all-categories",
    group: "explore",
    icon: "globe",
    titleRewardId: "title-allworlds",
    target: 9,
    getValue: (stats) => Math.min(9, (stats.categoriesTried || []).length)
  },
  {
    id: "knowledge-reader",
    group: "explore",
    icon: "book",
    target: 4,
    getValue: (stats) => Math.min(4, (stats.knowledgeSeen || []).length)
  },
  {
    id: "knowledge-scholar",
    group: "explore",
    icon: "library",
    titleRewardId: "title-scholar",
    target: 12,
    getValue: (stats) => Math.min(12, (stats.knowledgeSeen || []).length)
  },
  {
    id: "tool-explorer",
    group: "explore",
    icon: "tuning",
    target: 3,
    getValue: (stats) => Math.min(3, (stats.toolsUsed || []).length)
  },
  {
    id: "all-tools",
    group: "explore",
    icon: "wrench",
    target: 7,
    getValue: (stats) => Math.min(7, (stats.toolsUsed || []).length)
  },
  {
    id: "listen-only",
    group: "explore",
    icon: "ear",
    target: 1,
    getValue: (stats) => stats.usedListenOnly ? 1 : 0
  },

  // ===== 2. GEHÖR & HARMONIE (21) =====
  {
    id: "mastered-first",
    group: "music",
    icon: "goal-mastered",
    target: 1,
    getValue: (_stats, levels) => Math.min(1, levels.length)
  },
  {
    id: "mastered-five",
    group: "music",
    icon: "goal-foundation",
    target: 5,
    getValue: (_stats, levels) => Math.min(5, levels.length)
  },
  {
    id: "mastered-areas",
    group: "music",
    icon: "goal-areas",
    titleRewardId: "title-grandmaster",
    target: 5,
    getValue: (_stats, levels) => Math.min(5, new Set(levels.map(entry => entry.category)).size)
  },
  {
    id: "mastered-lasting",
    group: "music",
    icon: "goal-lasting",
    target: 1,
    getValue: (_stats, levels) => levels.some(entry => entry.refreshStage >= ACHIEVEMENT_LASTING_STAGE) ? 1 : 0
  },
  {
    id: "streak-5",
    group: "music",
    icon: "wave",
    target: 5,
    getValue: (stats) => Math.min(5, Number(stats.maxSessionStreak) || 0)
  },
  {
    id: "streak-10",
    group: "music",
    icon: "spark",
    titleRewardId: "title-ear",
    target: 10,
    getValue: (stats) => Math.min(10, Number(stats.maxSessionStreak) || 0)
  },
  {
    id: "streak-20",
    group: "music",
    icon: "crown",
    titleRewardId: "title-virtuoso",
    target: 20,
    getValue: (stats) => Math.min(20, Number(stats.maxSessionStreak) || 0)
  },
  {
    id: "tritone-tamer",
    group: "music",
    icon: "bolt",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ACHIEVEMENT_INTERVAL_MODES, ACHIEVEMENT_TRITONE_LEVELS)
  },
  {
    id: "interval-all-directions",
    group: "music",
    icon: "arrows",
    target: 4,
    getValue: (_stats, levels) => countMasteredModes(levels, ACHIEVEMENT_INTERVAL_MODES)
  },
  {
    id: "chord-inversions-pro",
    group: "music",
    icon: "layers",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["chord-inversions", "chord-type-inversion"])
  },
  {
    id: "cadence-minor-ear",
    group: "music",
    icon: "moon",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["cadence-minor", "cadence-endings-minor"])
  },
  {
    id: "cadence-architect",
    group: "music",
    icon: "cadence",
    titleRewardId: "title-harmony",
    target: 3,
    getValue: (_stats, levels) => Math.min(3, countMasteredLevels(levels, ["cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor"]))
  },
  {
    id: "modes-traveler",
    group: "music",
    icon: "prism",
    titleRewardId: "title-modes",
    target: 3,
    getValue: (_stats, levels) => countMasteredModes(levels, ["modes-scale", "modes-char", "modes-cadence"])
  },
  {
    id: "melody-catcher",
    group: "music",
    icon: "melody",
    target: 10,
    getValue: (stats) => Math.min(10, Number(stats.cleanMelodiesSolved) || 0)
  },
  {
    id: "solfege-deep",
    group: "music",
    icon: "stairs",
    target: 3,
    getValue: (_stats, levels) => Math.min(3, countMasteredLevels(levels, ["solfege"]))
  },
  {
    id: "prod-studio-ear",
    group: "music",
    icon: "sliders",
    titleRewardId: "title-studio",
    target: 2,
    getValue: (_stats, levels) => countMasteredModes(levels, ["prod-tone", "prod-eq-noise"])
  },
  {
    id: "soundstage-ear",
    group: "music",
    icon: "headphones",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["prod-soundstage"])
  },
  {
    id: "soundstage-architect",
    group: "music",
    icon: "soundstage",
    titleRewardId: "title-soundstage",
    target: 1,
    getValue: (stats) => stats.soundstagePerfectMultiDone ? 1 : 0
  },
  {
    id: "studio-mix-console",
    group: "music",
    icon: "sliders",
    target: 2,
    getValue: (_stats, levels) => Math.min(2, countMasteredModes(levels, ACHIEVEMENT_BAND_MIX_MODES))
  },
  {
    id: "studio-mix-complete",
    group: "music",
    icon: "knob",
    target: 4,
    getValue: (_stats, levels) => countMasteredModes(levels, ACHIEVEMENT_BAND_MIX_MODES)
  },
  {
    id: "peak-challenge",
    group: "music",
    icon: "mountain",
    target: 1,
    getValue: (_stats, levels) => levels.some(isHighestExerciseLevel) ? 1 : 0
  },
  {
    id: "comeback-ear",
    group: "music",
    icon: "refresh",
    target: 5,
    getValue: (stats) => Math.min(5, Number(stats.reviewComebacksSolved) || 0)
  },

  // ===== 3. NOTATION, RHYTHMUS & AKTIV (10) =====
  {
    id: "three-clefs",
    group: "craft",
    icon: "clef",
    titleRewardId: "title-reader",
    target: 3,
    getValue: (_stats, levels) => countMasteredModes(levels, ["notation-treble", "notation-bass", "notation-alto"])
  },
  {
    id: "score-pilot",
    group: "craft",
    icon: "coda",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["notation-symbols"], ["4", "5"]) // Stufen mit Ablauf-Aufgaben
  },
  {
    id: "grand-staff-reader",
    group: "craft",
    icon: "grandstaff",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["notation-grand"])
  },
  {
    id: "chord-sight-reader",
    group: "craft",
    icon: "chordstaff",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["notation-chords"])
  },
  {
    id: "odd-meter-master",
    group: "craft",
    icon: "metronome",
    titleRewardId: "title-meter",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["rhythm-meter"], ["3"]) // einzige Stufe mit 5/4 und 7/8
  },
  {
    id: "rhythm-allrounder",
    group: "craft",
    icon: "drum",
    target: 4,
    getValue: (_stats, levels) => countMasteredModes(levels, ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"])
  },
  {
    id: "blind-groove",
    group: "craft",
    icon: "pulse",
    titleRewardId: "title-groove",
    target: 1,
    getValue: (stats) => Math.min(1, Number(stats.blindGroovesPassed) || 0)
  },
  {
    id: "sing-session",
    group: "craft",
    icon: "voice",
    titleRewardId: "title-voice",
    target: 1,
    getValue: (stats) => Math.min(1, Number(stats.singSessionsCompleted) || 0)
  },
  {
    id: "pitch-singer",
    group: "craft",
    icon: "target",
    target: 1,
    getValue: (_stats, levels) => levels.some(entry => isSingMatchMode(entry.mode)) ? 1 : 0
  },
  {
    id: "active-player",
    group: "craft",
    icon: "piano",
    titleRewardId: "title-player",
    target: 1,
    getValue: (_stats, levels) => hasMasteredLevel(levels, ["midi-chord", "midi-scale"])
  },

  // ===== 4. PRÜFUNGEN (8) =====
  {
    id: "exam-first",
    group: "exams",
    icon: "medal",
    target: 1,
    getValue: (stats) => Math.min(1, (stats.examCategoriesPassed || []).length)
  },
  {
    id: "exam-allrounder",
    group: "exams",
    icon: "laurel",
    titleRewardId: "title-allrounder",
    target: 3,
    getValue: (stats) => Math.min(3, (stats.examCategoriesPassed || []).length)
  },
  {
    id: "exam-perfect",
    group: "exams",
    icon: "star",
    titleRewardId: "title-gold",
    target: 1,
    getValue: (stats) => stats.perfectExamDone ? 1 : 0
  },
  {
    id: "exam-notation-pro",
    group: "exams",
    icon: "score",
    target: 1,
    getValue: (stats) => stats.notationSymbolsExamPassed ? 1 : 0
  },
  {
    id: "exam-five-total",
    group: "exams",
    icon: "ribbon",
    target: 5,
    getValue: (stats) => Math.min(5, (stats.examLevelsPassed || []).length)
  },
  {
    id: "exam-strict-pass",
    group: "exams",
    icon: "shield",
    target: 1,
    getValue: (stats) => stats.strictExamPassed ? 1 : 0
  },
  {
    id: "exam-six-categories",
    group: "exams",
    icon: "trophy",
    titleRewardId: "title-master",
    target: 6,
    getValue: (stats) => Math.min(6, (stats.examCategoriesPassed || []).length)
  },
  {
    id: "exam-complete-all",
    group: "exams",
    icon: "baton",
    titleRewardId: "title-kapellmeister",
    target: 9,
    getValue: (stats) => Math.min(9, (stats.examCategoriesPassed || []).length)
  },

  // ===== 5. GEWOHNHEIT & STIL =====
  {
    id: "path-first-stage",
    group: "habit",
    icon: "compass",
    target: 1,
    getValue: () => Math.min(1, typeof countCompletedLearningPathStages === "function" ? countCompletedLearningPathStages() : 0)
  },
  {
    id: "path-first-complete",
    group: "habit",
    icon: "medal",
    target: 1,
    getValue: () => Math.min(1, typeof countCompletedLearningPaths === "function" ? countCompletedLearningPaths() : 0)
  },
  {
    id: "path-three-complete",
    group: "habit",
    icon: "trophy",
    target: 3,
    getValue: () => Math.min(3, typeof countCompletedLearningPaths === "function" ? countCompletedLearningPaths() : 0)
  },
  {
    id: "days-3",
    needsStats: true,
    group: "habit",
    icon: "calendar",
    target: 3,
    getValue: (stats) => Math.min(3, (stats.practiceDays || []).length)
  },
  {
    id: "days-7",
    needsStats: true,
    group: "habit",
    icon: "calendar",
    titleRewardId: "title-steady",
    target: 7,
    getValue: (stats) => Math.min(7, (stats.practiceDays || []).length)
  },
  {
    id: "days-21",
    needsStats: true,
    group: "habit",
    icon: "sun",
    target: 21,
    getValue: (stats) => Math.min(21, (stats.practiceDays || []).length)
  },
  {
    id: "days-50",
    needsStats: true,
    group: "habit",
    icon: "constellation",
    target: 50,
    getValue: (stats) => Math.min(50, (stats.practiceDays || []).length)
  },
  // Aktive Übezeit an einem einzigen Tag (bestPracticeDaySeconds, gemessen in js/practice-insights.js).
  // hideProgressValue: Fortschritt nur als Balken – die gemessenen Minuten bleiben bewusst im Hintergrund.
  {
    id: "day-time-15",
    needsStats: true,
    group: "habit",
    icon: "hourglass",
    hideProgressValue: true,
    target: 15,
    getValue: (stats) => Math.min(15, Math.floor((Number(stats.bestPracticeDaySeconds) || 0) / 60))
  },
  {
    id: "day-time-30",
    needsStats: true,
    group: "habit",
    icon: "stopwatch",
    hideProgressValue: true,
    target: 30,
    getValue: (stats) => Math.min(30, Math.floor((Number(stats.bestPracticeDaySeconds) || 0) / 60))
  },
  {
    id: "day-time-60",
    needsStats: true,
    retired: true,
    group: "habit",
    icon: "clock",
    hideProgressValue: true,
    target: 60,
    getValue: (stats) => Math.min(60, Math.floor((Number(stats.bestPracticeDaySeconds) || 0) / 60))
  },
  {
    id: "day-time-120",
    needsStats: true,
    retired: true,
    group: "habit",
    icon: "clockstar",
    hideProgressValue: true,
    target: 120,
    getValue: (stats) => Math.min(120, Math.floor((Number(stats.bestPracticeDaySeconds) || 0) / 60))
  },
  {
    id: "solved-50",
    needsStats: true,
    retired: true,
    group: "habit",
    icon: "flame",
    target: 50,
    getValue: (stats) => Math.min(50, Number(stats.solvedCount) || 0)
  },
  {
    id: "solved-250",
    needsStats: true,
    group: "habit",
    icon: "gem",
    target: 250,
    getValue: (stats) => Math.min(250, Number(stats.solvedCount) || 0)
  },
  {
    id: "solved-1000",
    needsStats: true,
    group: "habit",
    icon: "infinity",
    target: 1000,
    getValue: (stats) => Math.min(1000, Number(stats.solvedCount) || 0)
  },
  {
    id: "personal-style",
    group: "habit",
    icon: "palette",
    target: 1,
    getValue: (stats) => stats.personalStyleCreated ? 1 : 0
  }
];

const ACHIEVEMENT_VALID_IDS = new Set(ACHIEVEMENTS_CATALOG.map(a => a.id));
const ACHIEVEMENT_VALID_TITLE_IDS = new Set(ACHIEVEMENT_TITLES.map(t => t.id));
let _achievementsActiveFilter = "all";
let _achievementsActiveStatus = "all";

function getAchievementLanguageCode() {
  if (typeof getAppLanguage === "function") return getAppLanguage();
  return state?.settings?.language || "de";
}

function pickAchievementLang(map, fallback = "") {
  if (!map || typeof map !== "object") return fallback;
  const lang = getAchievementLanguageCode();
  return map[lang] || map.en || map.de || fallback;
}

function formatAchievementUI(key, vars = null) {
  const dict = typeof ACHIEVEMENTS_UI_I18N !== "undefined" ? ACHIEVEMENTS_UI_I18N : null;
  let text = pickAchievementLang(dict?.[key], "");
  if (vars && typeof vars === "object") {
    Object.keys(vars).forEach(k => {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
    });
  }
  return text;
}

function getLocalizedAchievementCopy(id) {
  const dict = typeof ACHIEVEMENTS_I18N !== "undefined" ? ACHIEVEMENTS_I18N : null;
  const entry = dict?.[id];
  return {
    title: pickAchievementLang(entry?.title, id),
    desc: pickAchievementLang(entry?.desc, "")
  };
}

function getLocalizedAchievementTitleLabel(titleId) {
  const dict = typeof ACHIEVEMENT_TITLES_I18N !== "undefined" ? ACHIEVEMENT_TITLES_I18N : null;
  const entry = dict?.[titleId] || dict?.none;
  return pickAchievementLang(entry, "");
}

function getLocalDateKey(ts = Date.now()) {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// ---------- ÜBUNGSTAGE (Kalender) ----------
// practiceDays: Liste der Übungstage ("JJJJ-MM-TT", lokal), sortiert. Bei vollem Speicher fällt der älteste
// Tag heraus (früher wurden ab 400 Tagen keine neuen mehr aufgenommen). practiceDayCounts: gelöste
// Aufgaben pro Tag für den Übe-Kalender (nur die jüngsten Tage), z. B. { "2026-12-02": 14 }.
const PRACTICE_DAYS_MAX = 400;
const PRACTICE_DAY_COUNTS_MAX_DAYS = 120;
const PRACTICE_DAY_COUNT_MAX = 9999;
// practiceDaySeconds: aktive Übezeit pro Tag in Sekunden (js/practice-insights.js misst sie), nur die
// jüngsten Tage; bestPracticeDaySeconds merkt den längsten Tag dauerhaft für die Zeit-Meilensteine.
const PRACTICE_DAY_SECONDS_MAX_DAYS = 120;
const PRACTICE_DAY_SECONDS_MAX = 86400;
const PRACTICE_DAY_LOG_MAX_DAYS = 120;
const PRACTICE_DAY_LOG_MAX_MODES = 36;
const PRACTICE_DAY_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
const PRACTICE_DAY_MODE_KEY_RE = /^[a-z0-9-]{1,40}$/;

function sanitizePracticeDayList(raw) {
  if (!Array.isArray(raw)) return [];
  const days = Array.from(new Set(raw.filter(v => typeof v === "string" && PRACTICE_DAY_KEY_RE.test(v)))).sort();
  return days.slice(-PRACTICE_DAYS_MAX);
}

function sanitizePracticeDayCounts(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const entries = Object.entries(raw)
    .filter(([day, n]) => PRACTICE_DAY_KEY_RE.test(day) && Number.isFinite(Number(n)) && Number(n) >= 1)
    .map(([day, n]) => [day, Math.min(PRACTICE_DAY_COUNT_MAX, Math.round(Number(n)))])
    .sort((a, b) => (a[0] < b[0] ? -1 : 1));
  return Object.fromEntries(entries.slice(-PRACTICE_DAY_COUNTS_MAX_DAYS));
}

function sanitizePracticeDaySeconds(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const entries = Object.entries(raw)
    .filter(([day, n]) => PRACTICE_DAY_KEY_RE.test(day) && Number.isFinite(Number(n)) && Number(n) >= 1)
    .map(([day, n]) => [day, Math.min(PRACTICE_DAY_SECONDS_MAX, Math.round(Number(n)))])
    .sort((a, b) => (a[0] < b[0] ? -1 : 1));
  return Object.fromEntries(entries.slice(-PRACTICE_DAY_SECONDS_MAX_DAYS));
}

// Tages-Protokoll: modes[mode] = [gelöst, auf Anhieb]. „Auf Anhieb“ darf Bruchteile enthalten
// (Melodie mit 1 von 4 Tönen falsch = 0,75), gespeichert auf 2 Nachkommastellen.
function roundPracticeDayFirstTry(value) {
  return Math.round(value * 100) / 100;
}

function getPracticeDayFirstTryCredit(entry) {
  if (entry.firstTry !== false) return 1;
  const credit = Number(entry.firstTryCredit);
  return Number.isFinite(credit) ? Math.max(0, Math.min(1, credit)) : 0;
}

function sanitizePracticeDayLog(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = [];
  for (const [day, entry] of Object.entries(raw)) {
    if (!PRACTICE_DAY_KEY_RE.test(day) || !entry || typeof entry !== "object" || Array.isArray(entry)) continue;
    const modes = {};
    if (entry.modes && typeof entry.modes === "object" && !Array.isArray(entry.modes)) {
      let modeCount = 0;
      for (const [modeKey, pair] of Object.entries(entry.modes)) {
        if (modeCount >= PRACTICE_DAY_LOG_MAX_MODES) break;
        if (!PRACTICE_DAY_MODE_KEY_RE.test(modeKey) || !Array.isArray(pair)) continue;
        const solved = Math.min(PRACTICE_DAY_COUNT_MAX, Math.max(0, Math.round(Number(pair[0]) || 0)));
        if (solved < 1) continue;
        const firstTry = Math.min(solved, Math.max(0, roundPracticeDayFirstTry(Number(pair[1]) || 0)));
        modes[modeKey] = [solved, firstTry];
        modeCount += 1;
      }
    }
    const warmups = Math.min(99, Math.max(0, Math.round(Number(entry.warmups) || 0)));
    const dailyRound = Boolean(entry.dailyRound);
    if (Object.keys(modes).length === 0 && warmups === 0 && !dailyRound) continue;
    const clean = {};
    if (Object.keys(modes).length > 0) clean.modes = modes;
    if (warmups > 0) clean.warmups = warmups;
    if (dailyRound) clean.dailyRound = true;
    out.push([day, clean]);
  }
  out.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  return Object.fromEntries(out.slice(-PRACTICE_DAY_LOG_MAX_DAYS));
}

function sanitizeUniqueStringList(raw, maxLen = 64, itemFilter = null) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const clean = item.trim().slice(0, 64);
    if (!clean || seen.has(clean)) continue;
    if (typeof itemFilter === "function" && !itemFilter(clean)) continue;
    seen.add(clean);
    out.push(clean);
    if (out.length >= maxLen) break;
  }
  return out;
}

function createDefaultAchievementsData() {
  return {
    unlocked: {},
    keptTitles: [], // Titel, deren Bedingung sich geändert hat, für alle, die sie vorher hatten
    keptThemes: [], // Bonus-Themes, die heute mehr Meilensteine brauchen, für alle, die sie vorher hatten
    stats: {
      solvedCount: 0,
      maxSessionStreak: 0,
      categoriesTried: [],
      knowledgeSeen: [],
      toolsUsed: [],
      usedListenOnly: false,
      singSessionsCompleted: 0,
      blindGroovesPassed: 0,
      examCategoriesPassed: [],
      perfectExamDone: false,
      notationSymbolsExamPassed: false,
      practiceDays: [],
      practiceDayCounts: {},
      practiceDayLog: {},
      practiceDaySeconds: {},
      bestPracticeDaySeconds: 0,
      dailyRoundsCompleted: 0,
      lastDailyRoundDay: "",
      lastDailyRoundRefreshDay: "",
      returnGreetedFor: "",
      personalStyleCreated: false,
      // Erweiterte Musik-, Aktiv- & Prüfungs-Statistiken
      cleanMelodiesSolved: 0,
      soundstagePerfectMultiDone: false,
      reviewComebacksSolved: 0,
      examLevelsPassed: [],
      strictExamPassed: false
    }
  };
}

function sanitizeAchievementsData(raw) {
  const def = createDefaultAchievementsData();
  if (!raw || typeof raw !== "object") return def;

  const unlocked = {};
  if (raw.unlocked && typeof raw.unlocked === "object") {
    Object.keys(raw.unlocked).forEach(id => {
      if (!ACHIEVEMENT_VALID_IDS.has(id)) return;
      const ts = Number(raw.unlocked[id]);
      if (Number.isFinite(ts) && ts > 0) {
        unlocked[id] = Math.round(ts);
      }
    });
  }

  const s = raw.stats && typeof raw.stats === "object" ? raw.stats : {};
  const clampInt = (v, max = 100000) => {
    const n = parseInt(v, 10);
    return Number.isFinite(n) && n > 0 ? Math.min(max, n) : 0;
  };
  const practiceDaySeconds = sanitizePracticeDaySeconds(s.practiceDaySeconds);
  const bestPracticeDaySeconds = Math.max(
    clampInt(s.bestPracticeDaySeconds, PRACTICE_DAY_SECONDS_MAX),
    ...Object.values(practiceDaySeconds)
  );

  return {
    unlocked,
    keptTitles: sanitizeUniqueStringList(raw.keptTitles, 8, v => ACHIEVEMENT_VALID_TITLE_IDS.has(v)),
    keptThemes: sanitizeUniqueStringList(raw.keptThemes, 4, v => ACHIEVEMENT_BONUS_THEMES.some(t => t.id === v)),
    stats: {
      solvedCount: clampInt(s.solvedCount, 1000000),
      maxSessionStreak: clampInt(s.maxSessionStreak, 10000),
      categoriesTried: sanitizeUniqueStringList(s.categoriesTried, 24),
      knowledgeSeen: sanitizeUniqueStringList(s.knowledgeSeen, 64),
      toolsUsed: sanitizeUniqueStringList(s.toolsUsed, 16, v => ACHIEVEMENT_TOOL_VIEWS.has(v)),
      usedListenOnly: Boolean(s.usedListenOnly),
      singSessionsCompleted: clampInt(s.singSessionsCompleted, 10000),
      blindGroovesPassed: clampInt(s.blindGroovesPassed, 10000),
      examCategoriesPassed: sanitizeUniqueStringList(s.examCategoriesPassed, 24),
      perfectExamDone: Boolean(s.perfectExamDone),
      notationSymbolsExamPassed: Boolean(s.notationSymbolsExamPassed),
      practiceDays: sanitizePracticeDayList(s.practiceDays),
      practiceDayCounts: sanitizePracticeDayCounts(s.practiceDayCounts),
      practiceDayLog: sanitizePracticeDayLog(s.practiceDayLog),
      practiceDaySeconds,
      bestPracticeDaySeconds,
      dailyRoundsCompleted: clampInt(s.dailyRoundsCompleted, 100000),
      lastDailyRoundDay: typeof s.lastDailyRoundDay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.lastDailyRoundDay) ? s.lastDailyRoundDay : "",
      lastDailyRoundRefreshDay: typeof s.lastDailyRoundRefreshDay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.lastDailyRoundRefreshDay) ? s.lastDailyRoundRefreshDay : "",
      returnGreetedFor: typeof s.returnGreetedFor === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.returnGreetedFor) ? s.returnGreetedFor : "",
      personalStyleCreated: Boolean(s.personalStyleCreated),
      cleanMelodiesSolved: clampInt(s.cleanMelodiesSolved, 100000),
      soundstagePerfectMultiDone: Boolean(s.soundstagePerfectMultiDone),
      reviewComebacksSolved: clampInt(s.reviewComebacksSolved, 100000),
      examLevelsPassed: sanitizeUniqueStringList(s.examLevelsPassed, 64, v => Boolean(getExamRefreshPreset(v))),
      strictExamPassed: Boolean(s.strictExamPassed)
    }
  };
}

function ensureProfileAchievements() {
  if (!state || !state.profile) return createDefaultAchievementsData();
  if (!state.profile.achievements || typeof state.profile.achievements !== "object" || !state.profile.achievements.stats) {
    state.profile.achievements = sanitizeAchievementsData(state.profile.achievements);
  }
  return state.profile.achievements;
}

/** Auslaufende Meilensteine sieht nur, wer sie hat. Ohne Übungsstatistik gilt das auch für die, die sie brauchen (needsStats). */
function getVisibleAchievements(data) {
  const statsOn = isPracticeStatsEnabled();
  return ACHIEVEMENTS_CATALOG.filter(item => data.unlocked[item.id] || !(item.retired || (item.needsStats && !statsOn)));
}

function getUnlockedAchievementIds() {
  const data = ensureProfileAchievements();
  return Object.keys(data.unlocked).filter(id => ACHIEVEMENT_VALID_IDS.has(id));
}

function getUnlockedAchievementCount() {
  return getUnlockedAchievementIds().length;
}

/** So viele Meilensteine zählen für dieses Bonus-Theme, auf Wunsch ohne die gerade erst erreichten. */
function getBonusThemeCount(themeDef, withoutIds = []) {
  return getUnlockedAchievementIds()
    .filter(id => !withoutIds.includes(id) && (!themeDef.milestones || themeDef.milestones.includes(id))).length;
}

function isBonusThemeUnlocked(themeDef, count = getBonusThemeCount(themeDef)) {
  return count >= themeDef.requiredCount || Boolean(ensureProfileAchievements().keptThemes?.includes(themeDef.id));
}

/** „Ab 10 Meilensteinen“ oder bei Themes mit eigenen Meilensteinen der Stand: „1/3 Produktions-Meilensteine“ */
function getBonusThemeLockText(themeDef) {
  return themeDef.milestones
    ? formatAchievementUI("lockAtProduction", { done: getBonusThemeCount(themeDef), n: themeDef.requiredCount })
    : formatAchievementUI("lockAt", { n: themeDef.requiredCount });
}

function getBonusThemeLockInfo(themeId) {
  const def = ACHIEVEMENT_BONUS_THEMES.find(t => t.id === themeId);
  if (!def) {
    return { isBonus: false, unlocked: true, requiredCount: 0, currentCount: 0, remaining: 0, label: "", lockText: "", needMoreText: "" };
  }
  const currentCount = getBonusThemeCount(def);
  const unlocked = isBonusThemeUnlocked(def, currentCount);
  const remaining = Math.max(0, def.requiredCount - currentCount);
  return {
    isBonus: true,
    unlocked,
    requiredCount: def.requiredCount,
    currentCount,
    remaining,
    label: formatAchievementUI(def.nameKey),
    lockText: getBonusThemeLockText(def),
    needMoreText: formatAchievementUI(def.milestones ? "lockNeedMoreProduction" : "lockNeedMore", { n: remaining })
  };
}

/* ---------- Freischalt-Moment für Bonus-Themes ---------- */

let _bonusThemeRevealTimer = null;
let _bonusThemeRevealId = null;

function showBonusThemeUnlockToast(themeDef) {
  if (typeof queueAppToast !== "function") return;
  queueAppToast(`${formatAchievementUI("bonusToast")} ${formatAchievementUI(themeDef.nameKey)}`, "success", 4200);
}

/** Wartet kurz, damit die Erfolgs-Animation der Übung erst ausspielen kann. */
function scheduleBonusThemeUnlockReveal(themeDef) {
  if (!themeDef) return;
  if (_bonusThemeRevealTimer) clearTimeout(_bonusThemeRevealTimer);
  _bonusThemeRevealTimer = setTimeout(() => {
    _bonusThemeRevealTimer = null;
    openBonusThemeUnlockModal(themeDef);
  }, 950);
}

function playBonusThemeJingle(themeDef) {
  if (typeof audioEngine === "undefined" || !audioEngine.isInitialized || !audioEngine.rawCtx) return;
  if (state.master?.muted || !Array.isArray(themeDef?.jingle)) return;
  const t0 = (audioEngine.rawCtx.currentTime || 0) + 0.05;
  themeDef.jingle.forEach(([offset, notes, dur]) => {
    try {
      audioEngine.playStep(notes, dur, null, "interval", { atTime: t0 + offset, legato: false });
    } catch (_) {}
  });
}

function openBonusThemeUnlockModal(themeDef) {
  const backdrop = document.getElementById("themeUnlockBackdrop");
  const blockedByOtherModal = typeof getOpenModalName === "function" && getOpenModalName();
  const busyInExam = Boolean(state.exam?.active);
  if (!backdrop || typeof setModalVisibility !== "function" || blockedByOtherModal || busyInExam) {
    showBonusThemeUnlockToast(themeDef);
    return;
  }
  _bonusThemeRevealId = themeDef.id;
  backdrop.dataset.unlockTheme = themeDef.id;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("themeUnlockTag", formatAchievementUI("unlockTitle"));
  setText("themeUnlockName", formatAchievementUI(themeDef.nameKey));
  setText("themeUnlockTagline", formatAchievementUI(themeDef.taglineKey));
  setText("themeUnlockEarned", formatAchievementUI(themeDef.milestones ? "unlockEarnedProduction" : "unlockEarned", { n: themeDef.requiredCount }));
  setText("themeUnlockApplyBtn", formatAchievementUI("unlockApply"));
  setText("themeUnlockLaterBtn", formatAchievementUI("unlockLater"));
  const isActive = state.settings?.theme === themeDef.id;
  document.getElementById("themeUnlockApplyBtn")?.classList.toggle("hidden", isActive);
  if (typeof stopPlayback === "function") stopPlayback();
  setModalVisibility("themeUnlock");
  if (typeof pushAppHistory === "function") pushAppHistory("themeUnlock");
  playBonusThemeJingle(themeDef);
}

function applyRevealedBonusTheme() {
  const themeId = _bonusThemeRevealId;
  if (typeof closeActiveModal === "function") closeActiveModal();
  if (!themeId || typeof setThemePreference !== "function") return;
  setThemePreference(themeId);
  const def = ACHIEVEMENT_BONUS_THEMES.find(t => t.id === themeId);
  if (def && typeof queueAppToast === "function") {
    queueAppToast(`✦ ${formatAchievementUI(def.nameKey)}`, "success", 2600);
  }
}

function initBonusThemeUnlockModal() {
  document.getElementById("themeUnlockApplyBtn")?.addEventListener("click", () => applyRevealedBonusTheme());
  document.getElementById("themeUnlockLaterBtn")?.addEventListener("click", () => {
    if (typeof closeActiveModal === "function") closeActiveModal();
  });
}

function getUnlockedAchievementTitles() {
  const data = ensureProfileAchievements();
  return ACHIEVEMENT_TITLES.filter(t => data.unlocked[t.milestoneId] || data.keptTitles?.includes(t.id));
}

function getActiveProfileTitleLabel() {
  if (!state?.profile || state.profile.showAchievements === false) return "";
  const selectedId = typeof state.profile.selectedTitleId === "string" ? state.profile.selectedTitleId : "";
  if (!selectedId || !ACHIEVEMENT_VALID_TITLE_IDS.has(selectedId)) return "";
  const unlocked = getUnlockedAchievementTitles();
  if (!unlocked.some(t => t.id === selectedId)) return "";
  return getLocalizedAchievementTitleLabel(selectedId);
}

function evaluateAchievementUnlocks(data, now = Date.now()) {
  const newlyUnlocked = [];
  const levels = getMasteredLevels();
  for (const item of ACHIEVEMENTS_CATALOG) {
    if (item.retired || data.unlocked[item.id]) continue;
    const val = item.getValue(data.stats, levels);
    if (val >= item.target) {
      data.unlocked[item.id] = now;
      newlyUnlocked.push(item);
    }
  }
  return newlyUnlocked;
}

function addUniqueStatItem(arr, value, maxLen = 64) {
  if (!Array.isArray(arr) || !value) return false;
  if (arr.includes(value)) return false;
  if (arr.length >= maxLen) return false;
  arr.push(value);
  return true;
}

// Die vier addPracticeDay…-Funktionen schreiben nur mit eingeschalteter Übungsstatistik (js/practice-stats.js)
function addPracticeDay(stats, ts = Date.now()) {
  if (!isPracticeStatsEnabled()) return false;
  const key = getLocalDateKey(ts);
  if (!key) return false;
  if (!Array.isArray(stats.practiceDays)) stats.practiceDays = [];
  const days = stats.practiceDays;
  if (days.includes(key)) return false;
  days.push(key);
  days.sort();
  if (days.length > PRACTICE_DAYS_MAX) days.splice(0, days.length - PRACTICE_DAYS_MAX);
  return days.includes(key); // ein sehr alter Tag (z. B. rückwirkend) fällt bei vollem Speicher gleich wieder heraus
}

// Gelöste Aufgaben eines Tages für den Übe-Kalender mitzählen
function addPracticeDayCount(stats, amount = 1, ts = Date.now()) {
  if (!isPracticeStatsEnabled()) return false;
  const key = getLocalDateKey(ts);
  const n = Math.round(Number(amount));
  if (!key || !Number.isFinite(n) || n < 1) return false;
  if (!stats.practiceDayCounts || typeof stats.practiceDayCounts !== "object" || Array.isArray(stats.practiceDayCounts)) {
    stats.practiceDayCounts = {};
  }
  const counts = stats.practiceDayCounts;
  counts[key] = Math.min(PRACTICE_DAY_COUNT_MAX, (Number(counts[key]) || 0) + n);
  const keys = Object.keys(counts);
  if (keys.length > PRACTICE_DAY_COUNTS_MAX_DAYS) {
    keys.sort().slice(0, keys.length - PRACTICE_DAY_COUNTS_MAX_DAYS).forEach(k => { delete counts[k]; });
  }
  return true;
}

// Aktive Übezeit eines Tages aufaddieren (Sekunden); hält auch den längsten Übetag fest
function addPracticeDaySeconds(stats, seconds, ts = Date.now()) {
  if (!isPracticeStatsEnabled()) return false;
  const key = getLocalDateKey(ts);
  const n = Math.round(Number(seconds));
  if (!key || !stats || !Number.isFinite(n) || n < 1) return false;
  if (!stats.practiceDaySeconds || typeof stats.practiceDaySeconds !== "object" || Array.isArray(stats.practiceDaySeconds)) {
    stats.practiceDaySeconds = {};
  }
  const secs = stats.practiceDaySeconds;
  const before = Number(secs[key]) || 0;
  secs[key] = Math.min(PRACTICE_DAY_SECONDS_MAX, before + n);
  if (stats === state.profile?.achievements?.stats) {
    queueHomeStaffArrival(key, before, secs[key]);
  }
  const keys = Object.keys(secs);
  if (keys.length > PRACTICE_DAY_SECONDS_MAX_DAYS) {
    keys.sort().slice(0, keys.length - PRACTICE_DAY_SECONDS_MAX_DAYS).forEach(k => { delete secs[k]; });
  }
  if (secs[key] && secs[key] > (Number(stats.bestPracticeDaySeconds) || 0)) {
    stats.bestPracticeDaySeconds = secs[key];
  }
  return true;
}

// Kompaktes Tages-Protokoll für das Tages-Überblick-Fenster im Übe-Kalender (letzte 120 Tage)
function addPracticeDayLogEntry(stats, entry, ts = Date.now()) {
  if (!isPracticeStatsEnabled()) return false;
  const key = getLocalDateKey(ts);
  if (!key || !stats || !entry || typeof entry !== "object") return false;
  if (!stats.practiceDayLog || typeof stats.practiceDayLog !== "object" || Array.isArray(stats.practiceDayLog)) {
    stats.practiceDayLog = {};
  }
  const log = stats.practiceDayLog;
  let dayRec = log[key];
  if (!dayRec || typeof dayRec !== "object" || Array.isArray(dayRec)) {
    dayRec = {};
    log[key] = dayRec;
  }
  let changed = false;
  if (typeof entry.mode === "string" && PRACTICE_DAY_MODE_KEY_RE.test(entry.mode)) {
    if (!dayRec.modes || typeof dayRec.modes !== "object" || Array.isArray(dayRec.modes)) {
      dayRec.modes = {};
    }
    const modeKeys = Object.keys(dayRec.modes);
    if (dayRec.modes[entry.mode] || modeKeys.length < PRACTICE_DAY_LOG_MAX_MODES) {
      const prev = Array.isArray(dayRec.modes[entry.mode]) ? dayRec.modes[entry.mode] : [0, 0];
      const solved = Math.min(PRACTICE_DAY_COUNT_MAX, (Number(prev[0]) || 0) + 1);
      const firstTry = Math.min(solved, roundPracticeDayFirstTry((Number(prev[1]) || 0) + getPracticeDayFirstTryCredit(entry)));
      dayRec.modes[entry.mode] = [solved, firstTry];
      changed = true;
    }
  }
  if (entry.warmup) {
    dayRec.warmups = Math.min(99, (Number(dayRec.warmups) || 0) + 1);
    changed = true;
  }
  if (entry.dailyRound) {
    dayRec.dailyRound = true;
    changed = true;
  }
  if (changed) {
    const keys = Object.keys(log);
    if (keys.length > PRACTICE_DAY_LOG_MAX_DAYS) {
      keys.sort().slice(0, keys.length - PRACTICE_DAY_LOG_MAX_DAYS).forEach(k => { delete log[k]; });
    }
  }
  return changed;
}

/** Bestandene Prüfungsstufe merken („kategorie:stufen-id“). Eigene Zusammenstellungen haben keine feste Stufe. */
function addPassedExamLevel(stats, key) {
  if (!getExamRefreshPreset(key)) return false;
  stats.examLevelsPassed ||= [];
  return addUniqueStatItem(stats.examLevelsPassed, key, 64);
}

function isStrictExamConfig(feedbackMode, maxReplays) {
  const replays = Number(maxReplays);
  return feedbackMode === "blind" && Number.isFinite(replays) && replays > 0 && replays <= 2;
}

function syncRetroactiveAchievements(options = {}) {
  if (!state?.profile) return [];
  const data = ensureProfileAchievements();
  const stats = data.stats;
  let dirty = false;

  // 1. Prüfungsverlauf rückwirkend anrechnen. Übungstage und Aufgabenzahl gehören zur Übungsstatistik und werden nie nachgetragen
  const history = Array.isArray(state.profile.examHistory) ? state.profile.examHistory : [];
  for (const entry of history) {
    if (!entry || typeof entry !== "object") continue;
    const pct = Number(entry.percent) || 0;
    const passed = isExamPassed(pct);
    if (passed) {
      if (entry.categoryKey) {
        if (addUniqueStatItem(stats.examCategoriesPassed, String(entry.categoryKey), 24)) dirty = true;
        if (addUniqueStatItem(stats.categoriesTried, String(entry.categoryKey), 24)) dirty = true;
      }
      if (isStrictExamConfig(entry.feedbackMode, entry.maxReplays) && !stats.strictExamPassed) {
        stats.strictExamPassed = true;
        dirty = true;
      }
    }
    if (pct >= 100 && !stats.perfectExamDone) {
      stats.perfectExamDone = true;
      dirty = true;
    }
    if (passed && entry.levelId === "notation_l7" && !stats.notationSymbolsExamPassed) {
      stats.notationSymbolsExamPassed = true;
      dirty = true;
    }
  }

  // examRefresh kennt jede bestandene Prüfungsstufe, der Verlauf nur die letzten 25 Prüfungen
  for (const key of Object.keys(state.profile.examRefresh || {})) {
    if (addPassedExamLevel(stats, key)) dirty = true;
  }

  // 2. Eigene Farbthemes oder selbst angelegte Übe-Mixe rückwirkend anrechnen
  const hasCustomTheme = Array.isArray(state.profile.customThemes)
    && state.profile.customThemes.some(Boolean);
  const hasCustomMix = Array.isArray(state.profile.mixes)
    && state.profile.mixes.some(m => m && m.id && !ACHIEVEMENT_DEFAULT_MIX_IDS.has(m.id));
  const hasSavedExercise = Array.isArray(state.profile.savedExercises)
    && state.profile.savedExercises.length > 0;
  if ((hasCustomTheme || hasCustomMix || hasSavedExercise) && !stats.personalStyleCreated) {
    stats.personalStyleCreated = true;
    dirty = true;
  }

  const newlyUnlocked = evaluateAchievementUnlocks(data, Date.now());
  if (dirty || newlyUnlocked.length > 0) {
    if (typeof saveUserProfile === "function" && options.save !== false) {
      saveUserProfile(state.profile);
    }
    if (typeof applyThemeAndAppearance === "function") {
      applyThemeAndAppearance();
    }
  }
  return newlyUnlocked;
}

/** Bonus-Themes, die gerade durch diese Meilensteine dazugekommen sind, das mit eigenen Meilensteinen zuerst */
function getNewlyUnlockedBonusThemes(newlyUnlocked) {
  const newIds = newlyUnlocked.map(item => item.id);
  return ACHIEVEMENT_BONUS_THEMES
    .filter(t => isBonusThemeUnlocked(t) && !isBonusThemeUnlocked(t, getBonusThemeCount(t, newIds)))
    .sort((a, b) => Number(Boolean(b.milestones)) - Number(Boolean(a.milestones)));
}

/** Ein Hinweis für alle neuen Meilensteine. Nennt die Bühne gerade eine sichere Stufe, kommt er danach. */
function showNewAchievementsToast(newlyUnlocked) {
  if (!newlyUnlocked.length || state.profile.showAchievements === false || typeof queueAppToast !== "function") return;
  // Am Ende von Runde und Mix stehen sie im Rückblick, statt über ihm zu liegen
  if (collectRoundEndMilestones(newlyUnlocked.map(({ id }) => `${formatAchievementUI("toastPrefix")} ${getLocalizedAchievementCopy(id).title}`))) return;
  const { title } = getLocalizedAchievementCopy(newlyUnlocked[newlyUnlocked.length - 1].id);
  const more = newlyUnlocked.length > 1 ? ` ${formatAchievementUI("toastMore", { n: newlyUnlocked.length - 1 })}` : "";
  afterStageMoment(() => queueAppToast(`${formatAchievementUI("toastPrefix")} ${title}${more}`, "success", 3800));
}

function recordAchievementEvent(event) {
  if (!event || typeof event !== "object" || !state?.profile) return [];
  const data = ensureProfileAchievements();
  const stats = data.stats;
  let dirty = false;
  if (["exercise-solved", "exam-completed", "warmup-finished", "listening-session"].includes(event.type)) noteReminderPracticeToday();

  switch (event.type) {
    case "exercise-solved": {
      // Gelöste Aufgaben sind auch ohne Tipp ein Lebenszeichen (Mikrofon-Übungen, MIDI)
      if (typeof notePracticeTimeActivity === "function") notePracticeTimeActivity(Date.now(), { deferFlush: true });
      if (isPracticeStatsEnabled()) stats.solvedCount = Math.min(1000000, (Number(stats.solvedCount) || 0) + 1);
      dirty = true;
      if (addPracticeDay(stats)) dirty = true;
      addPracticeDayCount(stats, 1);

      const mode = typeof event.mode === "string" ? event.mode : "";
      if (mode) addPracticeDayLogEntry(stats, { mode, firstTry: event.firstTry !== false, firstTryCredit: event.firstTryCredit });
      const cat = event.categoryKey
        || (typeof MODE_CATEGORY_MAP !== "undefined" && MODE_CATEGORY_MAP[mode])
        || "";
      if (cat && addUniqueStatItem(stats.categoriesTried, cat, 24)) dirty = true;

      const streak = parseInt(event.streak, 10) || 0;
      // Zähler für Könnens-Meilensteine laufen nur bis zu ihrem Ziel (js/practice-stats.js)
      if (Math.min(SKILL_COUNTER_GOALS.maxSessionStreak, streak) > stats.maxSessionStreak) {
        stats.maxSessionStreak = Math.min(SKILL_COUNTER_GOALS.maxSessionStreak, streak);
        dirty = true;
      }

      if (event.isBlindTap) {
        stats.blindGroovesPassed = countUpToGoal(stats.blindGroovesPassed, SKILL_COUNTER_GOALS.blindGroovesPassed);
        dirty = true;
      }
      if (mode === "melody" && event.firstTry !== false) {
        stats.cleanMelodiesSolved = countUpToGoal(stats.cleanMelodiesSolved, SKILL_COUNTER_GOALS.cleanMelodiesSolved);
      }
      if (event.isSoundstagePerfectMulti) stats.soundstagePerfectMultiDone = true;
      break;
    }

    case "review-comeback": {
      stats.reviewComebacksSolved = countUpToGoal(stats.reviewComebacksSolved, SKILL_COUNTER_GOALS.reviewComebacksSolved);
      dirty = true;
      break;
    }

    case "exam-completed": {
      if (addPracticeDay(stats)) dirty = true;
      if (addPracticeDayCount(stats, event.questionCount)) dirty = true;
      const pct = Number(event.percent) || 0;
      const passed = isExamPassed(pct);
      if (event.categoryKey && addUniqueStatItem(stats.categoriesTried, String(event.categoryKey), 24)) {
        dirty = true;
      }
      if (passed) {
        if (addPassedExamLevel(stats, getExamRefreshKey(event.categoryKey, event.levelId))) dirty = true;
        if (event.categoryKey && addUniqueStatItem(stats.examCategoriesPassed, String(event.categoryKey), 24)) {
          dirty = true;
        }
        if (isStrictExamConfig(event.feedbackMode, event.maxReplays) && !stats.strictExamPassed) {
          stats.strictExamPassed = true;
          dirty = true;
        }
      }
      if (pct >= 100 && !stats.perfectExamDone) {
        stats.perfectExamDone = true;
        dirty = true;
      }
      if (passed && event.levelId === "notation_l7" && !stats.notationSymbolsExamPassed) {
        stats.notationSymbolsExamPassed = true;
        dirty = true;
      }
      break;
    }

    case "practice-time": {
      if (addPracticeDaySeconds(stats, event.seconds, Number(event.ts) || Date.now())) dirty = true;
      break;
    }

    case "warmup-finished": {
      stats.singSessionsCompleted = countUpToGoal(stats.singSessionsCompleted, SKILL_COUNTER_GOALS.singSessionsCompleted);
      addPracticeDay(stats);
      addPracticeDayLogEntry(stats, { warmup: true });
      dirty = true;
      break;
    }

    // „Heute nur hören“ (js/listening-pause.js) zählt als Übungstag mit Übezeit, aber nie für eine Stufe
    case "listening-session": {
      if (addPracticeDay(stats)) dirty = true;
      if (addPracticeDaySeconds(stats, event.seconds)) dirty = true;
      break;
    }

    case "listen-only": {
      if (!stats.usedListenOnly) {
        stats.usedListenOnly = true;
        dirty = true;
      }
      break;
    }

    case "knowledge-seen": {
      const key = typeof event.key === "string" ? event.key.trim() : "";
      if (key && addUniqueStatItem(stats.knowledgeSeen, key, 64)) {
        dirty = true;
      }
      break;
    }

    case "tool-used": {
      const tool = typeof event.tool === "string" ? event.tool.trim() : "";
      if (ACHIEVEMENT_TOOL_VIEWS.has(tool) && addUniqueStatItem(stats.toolsUsed, tool, 16)) {
        dirty = true;
      }
      break;
    }

    case "personal-style": {
      if (!stats.personalStyleCreated) {
        stats.personalStyleCreated = true;
        dirty = true;
      }
      break;
    }

    default:
      return [];
  }

  const newlyUnlocked = evaluateAchievementUnlocks(data, Date.now());
  if (!dirty && newlyUnlocked.length === 0) return [];

  if (typeof saveUserProfile === "function") {
    saveUserProfile(state.profile);
  }

  if (newlyUnlocked.length > 0) {
    const [newTheme, ...moreThemes] = getNewlyUnlockedBonusThemes(newlyUnlocked);
    if (newTheme && typeof applyThemeAndAppearance === "function") applyThemeAndAppearance();
    if (newTheme && state.profile.showAchievements !== false
        && !collectRoundEndMilestones([newTheme, ...moreThemes].map(t => `${formatAchievementUI("bonusToast")} ${formatAchievementUI(t.nameKey)}`))) {
      // Das Bonusfenster würde den Antwort-Timer vor der Wahl zum Tagesabschluss stoppen.
      if (state.currentExercise?.isSolved && shouldOfferPathDayEnd()) showBonusThemeUnlockToast(newTheme);
      else scheduleBonusThemeUnlockReveal(newTheme);
      moreThemes.forEach(showBonusThemeUnlockToast);
    } else {
      showNewAchievementsToast(newlyUnlocked);
    }

    if (state.currentView === "space") {
      renderSpaceAchievementsCard();
      renderProfileTitleSelector();
    }
  } else if (state.currentView === "space") {
    renderSpaceAchievementsCard();
  }

  return newlyUnlocked;
}

function buildAchievementIconSVG(iconKey) {
  const icons = {
    note: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="9.2" cy="17.8" rx="3.8" ry="2.6" transform="rotate(-20 9.2 17.8)" fill="currentColor"/><path d="M12.6 17V5.2l6.2-1.4v4.2l-6.2 1.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2"/><polygon points="15.4,8.6 13.3,13.3 8.6,15.4 10.7,10.7" fill="currentColor"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.4" stroke="currentColor" stroke-width="1.9"/><ellipse cx="12" cy="12" rx="4" ry="8.4" stroke="currentColor" stroke-width="1.7"/><line x1="3.8" y1="12" x2="20.2" y2="12" stroke="currentColor" stroke-width="1.7"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 6.2A2.5 2.5 0 0 1 7 4.2h4.2v14.8H7a2.5 2.5 0 0 0-2.5 2V6.2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M19.5 6.2A2.5 2.5 0 0 0 17 4.2h-4.2v14.8H17a2.5 2.5 0 0 1 2.5 2V6.2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
    library: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.2" y="5" width="4" height="14" rx="1" stroke="currentColor" stroke-width="1.9"/><rect x="10" y="4" width="4" height="15" rx="1" stroke="currentColor" stroke-width="1.9"/><path d="M16 6.2l3.6-1 1.6 12.8-3.6 1L16 6.2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    tuning: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.5 4.2v6.6a3.5 3.5 0 0 0 7 0V4.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><line x1="12" y1="14.3" x2="12" y2="20.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="20.2" r="1.4" fill="currentColor"/></svg>`,
    wrench: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.7 6.3a4.3 4.3 0 0 0-5.4 5.4l-4.5 4.5a1.6 1.6 0 1 0 2.3 2.3l4.5-4.5a4.3 4.3 0 0 0 5.4-5.4l-2.4 2.4-2.3-2.3 2.4-2.4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    ear: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 10.5a4.8 4.8 0 0 1 9.6 0c0 3.2-2.4 4.2-3.2 6-.5 1.1-1.3 2.3-2.9 2.3a2.4 2.4 0 0 1-2.4-2.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10.4 10.6a2 2 0 0 1 3.9.4c0 1.4-1.2 2-1.8 2.9" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    wave: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 13c2-4.8 4-4.8 6 0s4 4.8 6 0 3.5-4.4 5 0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5l2.1 5.9 5.9 2.1-5.9 2.1-2.1 5.9-2.1-5.9-5.9-2.1 5.9-2.1L12 3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 17.5L5.8 7.5l4.4 4L12 6l1.8 5.5 4.4-4 1.8 10H4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    arrows: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 17L19 7M14 7h5v5M5 7l14 10M14 17h5v-5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,4 20,8.5 12,13 4,8.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M4 12.6L12 17l8-4.4M4 16.4L12 20.5l8-4.1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.8 14.5A7.2 7.2 0 0 1 9.5 5.2a7.5 7.5 0 1 0 9.3 9.3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
    cadence: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6.2" cy="16" r="2.3" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="9" r="2.3" stroke="currentColor" stroke-width="1.9"/><circle cx="17.8" cy="14" r="2.3" stroke="currentColor" stroke-width="1.9"/><path d="M8 14.2l2.4-3.4M13.9 10.6l2.1 2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    prism: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,4.2 20.2,18.5 3.8,18.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="12" y1="4.2" x2="12" y2="18.5" stroke="currentColor" stroke-width="1.6"/></svg>`,
    melody: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6.5" cy="16.8" r="2.3" fill="currentColor"/><circle cx="13" cy="14.2" r="2.3" fill="currentColor"/><circle cx="18.5" cy="9.5" r="2.1" fill="currentColor"/><path d="M8.6 16.2V8.2l11.6-2.8V9.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    stairs: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 18.5h4.5v-4.2h4.5V10h4.5V5.8h2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    knob: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="13" r="5.6" stroke="currentColor" stroke-width="2"/><path d="M12 13l3-4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M4.2 17.5h.01M3.4 12h.01M6 6.6h.01M12 4h.01M18 6.6h.01M20.6 12h.01M19.8 17.5h.01" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><line x1="6.5" y1="5" x2="6.5" y2="19" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="17.5" y1="5" x2="17.5" y2="19" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="6.5" cy="14.5" r="2.2" fill="currentColor"/><circle cx="12" cy="9" r="2.2" fill="currentColor"/><circle cx="17.5" cy="13" r="2.2" fill="currentColor"/></svg>`,
    headphones: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.2 13a7.8 7.8 0 0 1 15.6 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="3.5" y="13" width="3.8" height="6.2" rx="1.8" stroke="currentColor" stroke-width="1.9"/><rect x="16.7" y="13" width="3.8" height="6.2" rx="1.8" stroke="currentColor" stroke-width="1.9"/></svg>`,
    soundstage: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 17.5a8.5 8.5 0 0 1 17 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M7.2 17.5a4.8 4.8 0 0 1 9.6 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="17.5" r="1.8" fill="currentColor"/><circle cx="7.4" cy="11" r="1.5" fill="currentColor"/><circle cx="16.8" cy="11.4" r="1.5" fill="currentColor"/></svg>`,
    mountain: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 18.5L10 7.2l4.1 6.5 2.4-3.2 4 8H3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 8.5A7.5 7.5 0 0 0 6.2 7.2L4.5 9M5 15.5A7.5 7.5 0 0 0 17.8 16.8l1.7-1.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="4.5,5.2 4.5,9 8.3,9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="19.5,18.8 19.5,15 15.7,15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    clef: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.5 17.5c2.6-.2 4-2.1 3.7-4.5-.4-2.4-2.7-3.2-4.7-2.4-2 .8-2.6 2.9-1.5 4.4.7.9 1.9 1.1 2.7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M13.5 17.5c-3.8.1-5.8-2.2-5.6-5.3.3-3.3 4-5.2 6.2-7.6 1-1.1 1-2.5-.2-2.6-1.2-.1-1.7 1.2-1.6 3.1l.6 14.5c.1 1.7-1.1 2.8-2.6 2.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    coda: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="12" rx="5.5" ry="6.8" stroke="currentColor" stroke-width="2"/><line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    grandstaff: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 4.5c-2 .5-2 3.5-2 5.2 0 1.4-.7 2-1.5 2.3.8.3 1.5.9 1.5 2.3 0 1.7 0 4.7 2 5.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><line x1="9" y1="7" x2="20" y2="7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><line x1="9" y1="10.2" x2="20" y2="10.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><line x1="9" y1="14" x2="20" y2="14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><line x1="9" y1="17.2" x2="20" y2="17.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    chordstaff: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><line x1="4" y1="8" x2="20" y2="8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="4" y1="16" x2="20" y2="16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="11" cy="16" r="2.1" fill="currentColor"/><circle cx="11" cy="12" r="2.1" fill="currentColor"/><circle cx="11" cy="8" r="2.1" fill="currentColor"/><line x1="13" y1="16" x2="13" y2="4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    metronome: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 19.5h9l-2.3-14.5h-4.4L7.5 19.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="12" y1="16" x2="17.2" y2="7.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.3" cy="10.4" r="1.5" fill="currentColor"/></svg>`,
    drum: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="9" rx="7.5" ry="3.2" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 9v6.2c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V9" stroke="currentColor" stroke-width="1.9"/><line x1="8" y1="11.8" x2="8" y2="17.4" stroke="currentColor" stroke-width="1.6"/><line x1="16" y1="11.8" x2="16" y2="17.4" stroke="currentColor" stroke-width="1.6"/></svg>`,
    voice: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8.8" y="4" width="6.4" height="10.2" rx="3.2" stroke="currentColor" stroke-width="2"/><path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="17.6" x2="12" y2="20.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="4.3" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>`,
    piano: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" stroke-width="1.9"/><line x1="9.2" y1="5.5" x2="9.2" y2="18.5" stroke="currentColor" stroke-width="1.5"/><line x1="14.8" y1="5.5" x2="14.8" y2="18.5" stroke="currentColor" stroke-width="1.5"/><rect x="7.6" y="5.5" width="3.2" height="7.5" rx="0.6" fill="currentColor"/><rect x="13.2" y="5.5" width="3.2" height="7.5" rx="0.6" fill="currentColor"/></svg>`,
    pulse: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 12h3.8l2.2-5.5 3.6 11 2.4-5.5h5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.5 3.5L6.5 13h5l-1 7.5 7-9.5h-5l1-7.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
    medal: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="14" r="5.5" stroke="currentColor" stroke-width="2"/><path d="M8.8 9.2L6.8 4h10.4l-2 5.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
    laurel: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 18.5C4.8 15.5 4.8 9.5 8.2 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16.5 18.5c2.7-3 2.7-9-.7-12.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="2"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4l2.4 5 5.5.7-4 3.9 1 5.4-4.9-2.6L7.1 19l1-5.4-4-3.9 5.5-.7L12 4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
    score: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="4" y1="11.5" x2="20" y2="11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="4" y1="16" x2="20" y2="16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="13.8" r="2.2" fill="currentColor"/><line x1="12" y1="13.5" x2="12" y2="5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    ribbon: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="9.5" r="5" stroke="currentColor" stroke-width="1.9"/><path d="M9.2 13.8L7.8 20l4.2-2 4.2 2-1.4-6.2" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.8l7 2.8v5.2c0 4.2-2.9 7.3-7 8.4-4.1-1.1-7-4.2-7-8.4V6.6l7-2.8Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><polyline points="9,12.2 11.2,14.4 15.5,9.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 4.5h10v4.8a5 5 0 0 1-10 0V4.5Z" stroke="currentColor" stroke-width="1.9"/><path d="M7 6.5H4.5a2 2 0 0 0 0 4H7M17 6.5h2.5a2 2 0 0 1 0 4H17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="12" y1="14.3" x2="12" y2="18.5" stroke="currentColor" stroke-width="2"/><line x1="8.2" y1="19" x2="15.8" y2="19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    baton: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><line x1="5" y1="19" x2="18.5" y2="5.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="5.5" cy="18.5" r="2.1" fill="currentColor"/><path d="M15 4.2l1.2-1.2M20 9l1.2-1.2M19.8 4.2l.8-.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5" stroke="currentColor" stroke-width="2"/><line x1="4" y1="10" x2="20" y2="10" stroke="currentColor" stroke-width="1.8"/><line x1="8.5" y1="3.5" x2="8.5" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="15.5" y1="3.5" x2="15.5" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="2"/><line x1="12" y1="3.5" x2="12" y2="5.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="18.2" x2="12" y2="20.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="3.5" y1="12" x2="5.8" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="18.2" y1="12" x2="20.5" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="6" y1="6" x2="7.6" y2="7.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="16.4" y1="16.4" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="18" y1="6" x2="16.4" y2="7.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="7.6" y1="16.4" x2="6" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    constellation: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="5.5" cy="15.5" r="1.8" fill="currentColor"/><circle cx="10.5" cy="8" r="2" fill="currentColor"/><circle cx="16.5" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="6.2" r="1.6" fill="currentColor"/><path d="M6.8 14.1L9.5 9.6M12.2 9.1l2.8 1.9M17.4 10.3l1.1-2.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.4 3.8c1.5 3.1 5.1 5.2 5.1 9.5a5.5 5.5 0 1 1-11 0c0-2.5 1.3-4.6 3-6.1.1 1.7 1.1 2.7 2.2 2.9-.5-2.1-.2-4.4.7-6.3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    gem: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="6.5,5 17.5,5 20.5,10 12,19.5 3.5,10" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="3.5" y1="10" x2="20.5" y2="10" stroke="currentColor" stroke-width="1.6"/></svg>`,
    infinity: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 8.5a3.5 3.5 0 1 0 0 7c3 0 6-7 9-7a3.5 3.5 0 1 1 0 7c-3 0-6-7-9-7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    hourglass: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 4h10M7 20h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 4v2.6c0 1.7 1.2 3 2.6 4.1L12 12l1.4-1.3C14.8 9.6 16 8.3 16 6.6V4M8 20v-2.6c0-1.7 1.2-3 2.6-4.1L12 12l1.4 1.3c1.4 1.1 2.6 2.4 2.6 4.1V20" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M10 18.2h4l-2-1.8-2 1.8Z" fill="currentColor"/></svg>`,
    stopwatch: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="13.5" r="7" stroke="currentColor" stroke-width="2"/><path d="M10 3.5h4M12 3.5v3M18 6.8l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 13.5V9.6A3.9 3.9 0 0 1 15.9 13.5H12Z" fill="currentColor"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.2" stroke="currentColor" stroke-width="2"/><path d="M12 7.2V12l3.2 2.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    clockstar: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.6 13.2A8 8 0 1 1 11 4.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M11.6 8.2V12.4l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.8 2.8l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4a8 8 0 1 0 0 16h1.3a2.2 2.2 0 0 0 1.6-3.7c-.7-.8-.2-2 .8-2H17a3 3 0 0 0 3-3A7.3 7.3 0 0 0 12 4Z" stroke="currentColor" stroke-width="2"/><circle cx="8.5" cy="11" r="1.2" fill="currentColor"/><circle cx="11.5" cy="8.2" r="1.2" fill="currentColor"/><circle cx="15.2" cy="9.4" r="1.2" fill="currentColor"/></svg>`
  };
  return icons[iconKey] || getLauscherIconSVG(iconKey) || icons.note;
}

function formatAchievementDate(ts) {
  if (!ts) return "";
  try {
    const lang = getAchievementLanguageCode();
    return new Date(ts).toLocaleDateString(lang === "de" ? "de-DE" : lang, {
      day: "2-digit",
      month: "short"
    });
  } catch (e) {
    return "";
  }
}

function setAchievementsEnabled(enabled) {
  if (!state?.profile) return;
  state.profile.showAchievements = Boolean(enabled);
  if (typeof saveUserProfile === "function") {
    saveUserProfile(state.profile);
  }
  renderSpaceAchievementsCard();
  renderProfileTitleSelector();
}

function setSelectedProfileTitle(titleId) {
  if (!state?.profile) return;
  const clean = typeof titleId === "string" && ACHIEVEMENT_VALID_TITLE_IDS.has(titleId) ? titleId : "";
  const unlocked = getUnlockedAchievementTitles();
  state.profile.selectedTitleId = unlocked.some(t => t.id === clean) ? clean : "";
  if (typeof saveUserProfile === "function") {
    saveUserProfile(state.profile);
  }
  renderProfileTitleSelector();
}

function renderProfileTitleSelector() {
  const badgeEl = document.getElementById("spaceProfileTitleBadge");
  const fieldEl = document.getElementById("profileTitleField");
  const hostEl = document.getElementById("profileTitleDropdown");
  const labelEl = document.getElementById("profileTitleLabel");

  const enabled = state?.profile?.showAchievements !== false;
  const unlockedTitles = enabled ? getUnlockedAchievementTitles() : [];
  const activeLabel = getActiveProfileTitleLabel();

  if (badgeEl) {
    if (activeLabel) {
      badgeEl.textContent = activeLabel;
      badgeEl.classList.remove("hidden");
    } else {
      badgeEl.textContent = "";
      badgeEl.classList.add("hidden");
    }
  }

  if (labelEl) {
    labelEl.textContent = formatAchievementUI("titleLabel");
  }

  if (!fieldEl || !hostEl) return;
  if (!enabled || unlockedTitles.length === 0) {
    fieldEl.classList.add("hidden");
    hostEl.innerHTML = "";
    return;
  }

  fieldEl.classList.remove("hidden");
  const currentId = typeof state.profile.selectedTitleId === "string" ? state.profile.selectedTitleId : "";
  const selectedKey = unlockedTitles.some(t => t.id === currentId) ? currentId : "";
  const options = [
    { key: "", label: getLocalizedAchievementTitleLabel("none") },
    ...unlockedTitles.map(t => ({
      key: t.id,
      label: getLocalizedAchievementTitleLabel(t.id)
    }))
  ];

  if (typeof renderProfileSingleDropdown === "function") {
    renderProfileSingleDropdown({
      containerEl: hostEl,
      key: "profile-title",
      options,
      selectedKey,
      ariaLabelledBy: "profileTitleLabel",
      onSelect: (nextId) => {
        setSelectedProfileTitle(nextId);
      }
    });
  }
}

function getNextUpAchievements(data, limit = 2) {
  const candidates = [];
  const levels = getMasteredLevels();
  for (const item of getVisibleAchievements(data)) {
    if (data.unlocked[item.id]) continue;
    const val = Math.min(item.target, Number(item.getValue(data.stats, levels)) || 0);
    if (val <= 0 || item.target <= 1) continue;
    const ratio = val / item.target;
    candidates.push({ item, val, ratio });
  }
  candidates.sort((a, b) => (b.ratio - a.ratio) || (a.item.target - b.item.target));
  return candidates.slice(0, limit);
}

// Konto-Karte: Fortschritt zum nächsten Bonus-Theme + die drei neuesten Meilensteine.
// Die ganze Sammlung (Bonus-Themes, „Kurz vor dem Ziel“, Filter & Karten) steht im Konto-Blatt.
function renderSpaceAchievementsCard() {
  const card = document.getElementById("spaceAchievementsCard");
  if (!card || !state?.profile) return;

  const enabled = state.profile.showAchievements !== false;
  const data = ensureProfileAchievements();
  const totalCount = getVisibleAchievements(data).length;
  const unlockedCount = getUnlockedAchievementCount();

  document.getElementById("spaceAchievementsSwitch")?.setAttribute("aria-checked", String(enabled));

  const counterBadge = document.getElementById("spaceAchievementsCountBadge");
  if (counterBadge) {
    counterBadge.textContent = `${unlockedCount} / ${totalCount}`;
    counterBadge.classList.toggle("hidden", !enabled);
  }

  const bodyEl = document.getElementById("spaceAchievementsBody");
  const hiddenNoteEl = document.getElementById("spaceAchievementsHiddenNote");
  if (!bodyEl || !hiddenNoteEl) return;

  if (!enabled) {
    bodyEl.classList.add("hidden");
    hiddenNoteEl.textContent = formatAchievementUI("hiddenNote");
    hiddenNoteEl.classList.remove("hidden");
    return;
  }

  hiddenNoteEl.classList.add("hidden");
  bodyEl.classList.remove("hidden");

  // Nächstes Bonus-Theme (oder alle freigeschaltet → Gesamtfortschritt)
  const lockedThemes = ACHIEVEMENT_BONUS_THEMES.filter(t => !isBonusThemeUnlocked(t));
  const nextTheme = lockedThemes.find(t => !t.milestones) || lockedThemes[0] || null;
  const nextTitle = nextTheme ? formatAchievementUI(nextTheme.nameKey) : formatAchievementUI("allThemesTitle");
  const nextSub = nextTheme
    ? (nextTheme.milestones ? getBonusThemeLockText(nextTheme) : formatAchievementUI("nextThemeSub", { n: nextTheme.requiredCount - unlockedCount }))
    : `${unlockedCount} / ${totalCount}`;
  const nextPct = nextTheme
    ? Math.round((getBonusThemeCount(nextTheme) / nextTheme.requiredCount) * 100)
    : (totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0);

  // Die drei zuletzt freigeschalteten Meilensteine
  const recent = ACHIEVEMENTS_CATALOG
    .filter(item => Boolean(data.unlocked[item.id]))
    .sort((a, b) => (Number(data.unlocked[b.id]) || 0) - (Number(data.unlocked[a.id]) || 0))
    .slice(0, 3);
  const recentHtml = recent.length > 0 ? `
      <div class="ach-recent-grid">
        ${recent.map(item => {
          const copy = getLocalizedAchievementCopy(item.id);
          return `
          <div class="ach-recent-tile" title="${escapeHtml(copy.desc)}">
            <span class="ach-recent-icon" aria-hidden="true">${buildAchievementIconSVG(item.icon)}</span>
            <span class="ach-recent-title">${escapeHtml(copy.title)}</span>
          </div>`;
        }).join("")}
      </div>` : "";

  bodyEl.innerHTML = `
    <div class="account-card account-card-pad ach-overview-card">
      <div class="ach-next-theme">
        <span class="account-row-tile tile-lilac" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="3"/><path d="M3 14l5-4 4 3 3-2 6 4"/></svg>
        </span>
        <span class="account-row-text">
          <span class="account-row-title">${escapeHtml(nextTitle)}</span>
          <span class="account-row-sub">${escapeHtml(nextSub)}</span>
          <span class="ach-next-bar" aria-hidden="true"><span style="width:${nextPct}%"></span></span>
        </span>
      </div>
      ${recentHtml}
    </div>
    <div class="account-card account-card-group">
      <button type="button" class="account-row account-row-link" data-account-sheet-open="achievements">
        <span class="account-row-title">${escapeHtml(formatAchievementUI("expandSummary", { unlocked: unlockedCount, total: totalCount }))}</span>
        <svg class="account-row-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
      </button>
    </div>
  `;

  renderSpaceAchievementsCollection();
}

// Volle Sammlung im Konto-Blatt (#spaceAchievementsCollection)
function renderSpaceAchievementsCollection() {
  const hostEl = document.getElementById("spaceAchievementsCollection");
  if (!hostEl || !state?.profile) return;
  const data = ensureProfileAchievements();

  // Bonus-Themes als ruhige Liste
  const bonusRowsHtml = ACHIEVEMENT_BONUS_THEMES.map(themeDef => {
    const unlocked = isBonusThemeUnlocked(themeDef);
    const name = formatAchievementUI(themeDef.nameKey);
    const meta = unlocked
      ? formatAchievementUI("unlockedWord")
      : getBonusThemeLockText(themeDef);
    // Welche Meilensteine zählen, solange das Theme noch zu ist
    const hint = !unlocked && themeDef.milestones
      ? themeDef.milestones.map(id => `${data.unlocked[id] ? "✓\u00A0" : ""}${getLocalizedAchievementCopy(id).title}`).join("\u00A0· ")
      : "";
    return `
      <li class="ach-bonus-item ${unlocked ? "is-unlocked" : ""}">
        <span class="ach-bonus-dot" aria-hidden="true"></span>
        <span class="ach-bonus-name">${escapeHtml(name)}</span>
        <span class="ach-bonus-meta">${escapeHtml(meta)}</span>
        ${hint ? `<span class="ach-bonus-hint">${escapeHtml(hint)}</span>` : ""}
      </li>
    `;
  }).join("");

  // „Kurz vor dem Ziel“-Vorschau (bis zu 2 begonnene, noch offene Meilensteine)
  const nextUpList = getNextUpAchievements(data, 2);
  const nextUpHtml = nextUpList.length > 0 ? `
    <div class="ach-nextup-block">
      <span class="ach-bonus-label">${escapeHtml(formatAchievementUI("nextUpHeading"))}</span>
      <div class="ach-nextup-list">
        ${nextUpList.map(({ item, val, ratio }) => {
          const copy = getLocalizedAchievementCopy(item.id);
          const itemPct = Math.round(ratio * 100);
          return `
            <div class="ach-nextup-item">
              <span class="ach-nextup-icon" aria-hidden="true">${buildAchievementIconSVG(item.icon)}</span>
              <div class="ach-nextup-body">
                <div class="ach-nextup-head">
                  <span class="ach-nextup-title">${escapeHtml(copy.title)}</span>
                  ${item.hideProgressValue ? "" : `<span class="ach-item-ratio">${val}/${item.target}</span>`}
                </div>
                <div class="ach-item-bar"><span style="width:${itemPct}%"></span></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  ` : "";

  const visible = getVisibleAchievements(data);
  const levels = getMasteredLevels();
  const countGroup = (groupKey) => {
    const items = groupKey === "all" ? visible : visible.filter(i => i.group === groupKey);
    const done = items.filter(i => Boolean(data.unlocked[i.id])).length;
    return { done, total: items.length };
  };

  const groupDefs = [
    { key: "all",     label: formatAchievementUI("groupAll") },
    { key: "explore", label: formatAchievementUI("groupExplore") },
    { key: "music",   label: formatAchievementUI("groupMusic") },
    { key: "craft",   label: formatAchievementUI("groupCraft") },
    { key: "exams",   label: formatAchievementUI("groupExams") },
    { key: "habit",   label: formatAchievementUI("groupHabit") }
  ];

  const filterHtml = groupDefs.map(g => {
    const c = countGroup(g.key);
    return `
      <button type="button" class="k-filter-pill ach-group-pill ${_achievementsActiveFilter === g.key ? "active" : ""}" data-ach-filter="${g.key}" aria-pressed="${_achievementsActiveFilter === g.key}">
        <span>${escapeHtml(g.label)}</span>
        <span class="ach-pill-count">${c.done}/${c.total}</span>
      </button>
    `;
  }).join("");

  const statusDefs = [
    { key: "all",      label: formatAchievementUI("statusAll") },
    { key: "open",     label: formatAchievementUI("statusOpen") },
    { key: "unlocked", label: formatAchievementUI("statusUnlocked") }
  ];

  const statusHtml = statusDefs.map(s => `
    <button type="button" class="ach-status-btn ${_achievementsActiveStatus === s.key ? "active" : ""}" data-ach-status="${s.key}" aria-pressed="${_achievementsActiveStatus === s.key}">
      ${escapeHtml(s.label)}
    </button>
  `).join("");

  const visibleItems = visible.filter(item => {
    const inGroup = _achievementsActiveFilter === "all" || item.group === _achievementsActiveFilter;
    if (!inGroup) return false;
    const isUnlocked = Boolean(data.unlocked[item.id]);
    if (_achievementsActiveStatus === "open") return !isUnlocked;
    if (_achievementsActiveStatus === "unlocked") return isUnlocked;
    return true;
  });

  const cardsHtml = visibleItems.length > 0 ? visibleItems.map(item => {
    const unlockedTs = data.unlocked[item.id] || 0;
    const isUnlocked = Boolean(unlockedTs);
    const copy = getLocalizedAchievementCopy(item.id);
    const currentVal = isUnlocked ? item.target : Math.min(item.target, item.getValue(data.stats, levels));
    const showProgress = !isUnlocked && item.target > 1;
    const progressPct = item.target > 0 ? Math.round((currentVal / item.target) * 100) : 0;
    const rewardTitle = item.titleRewardId ? getLocalizedAchievementTitleLabel(item.titleRewardId) : "";
    const dateStr = isUnlocked ? formatAchievementDate(unlockedTs) : "";

    return `
      <article class="ach-card ${isUnlocked ? "is-unlocked" : "is-locked"}">
        <div class="ach-icon-wrap" aria-hidden="true">${buildAchievementIconSVG(item.icon)}</div>
        <div class="ach-card-body">
          <div class="ach-card-top">
            <h4 class="ach-card-title">${escapeHtml(copy.title)}</h4>
            ${dateStr ? `<span class="ach-card-date">${escapeHtml(dateStr)}</span>` : ""}
          </div>
          <p class="ach-card-desc">${escapeHtml(copy.desc)}</p>
          ${showProgress ? `
            <div class="ach-item-progress">
              <div class="ach-item-bar"><span style="width:${progressPct}%"></span></div>
              ${item.hideProgressValue ? "" : `<span class="ach-item-ratio">${currentVal}/${item.target}</span>`}
            </div>
          ` : ""}
          ${rewardTitle ? `
            <span class="ach-reward-chip">${escapeHtml(rewardTitle)}</span>
          ` : ""}
        </div>
      </article>
    `;
  }).join("") : `<p class="ach-empty-note">${escapeHtml(formatAchievementUI("emptyFilter"))}</p>`;

  hostEl.innerHTML = `
    <div class="ach-bonus-block">
      <span class="ach-bonus-label">${escapeHtml(formatAchievementUI("bonusHeading"))}</span>
      <ul class="ach-bonus-list">${bonusRowsHtml}</ul>
    </div>
    ${nextUpHtml}
    <div class="ach-filter-bar">
      <div class="ach-filter-row" role="group">${filterHtml}</div>
      <div class="ach-status-row" role="group">${statusHtml}</div>
    </div>
    <div class="ach-grid">${cardsHtml}</div>
  `;

  hostEl.querySelectorAll("[data-ach-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      _achievementsActiveFilter = btn.dataset.achFilter || "all";
      renderSpaceAchievementsCollection();
    });
  });

  hostEl.querySelectorAll("[data-ach-status]").forEach(btn => {
    btn.addEventListener("click", () => {
      _achievementsActiveStatus = btn.dataset.achStatus || "all";
      renderSpaceAchievementsCollection();
    });
  });
}

function initAchievementsSystem() {
  if (!state?.profile) return;
  // Schon Geschafftes zählt nach einem Update sofort (z. B. Stufen, die bereits sicher sind)
  const newlyUnlocked = syncRetroactiveAchievements({ save: true });
  const newThemes = getNewlyUnlockedBonusThemes(newlyUnlocked);
  showNewAchievementsToast(newlyUnlocked);
  if (state.profile.showAchievements !== false) newThemes.forEach(showBonusThemeUnlockToast);

  const achSwitch = document.getElementById("spaceAchievementsSwitch");
  if (achSwitch && achSwitch.dataset.achBound !== "1") {
    achSwitch.dataset.achBound = "1";
    achSwitch.addEventListener("click", () => {
      setAchievementsEnabled(state.profile?.showAchievements === false);
    });
  }

  initBonusThemeUnlockModal();
  renderProfileTitleSelector();
  renderSpaceAchievementsCard();
}
