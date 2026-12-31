/**
 * Lauscher • Übe-Überblick (Phase 1, Schritt 3)
 * - Übe-Kalender im Konto (#spaceOverviewCard) aus achievements.stats.practiceDays / practiceDaySeconds
 *   (aktive Übezeit, unten gemessen; ältere Tage ohne Zeitangabe über practiceDayCounts)
 * - „Gerade knifflig“: die am häufigsten verwechselten Paare aus profile.reviewConfusions
 *   (Startseite #homeTrickyHint, Konto #spaceTrickyList)
 * - Vergleichs-Drill (state.focusDrill): FOCUS_DRILL_TASKS Aufgaben, in denen die beiden Elemente
 *   bevorzugt drankommen. Greift über pickSessionReviewKey() (js/review-memory.js) in allen Übungen mit Review-Pool.
 *   In Übungen mit eigener Antwort-Auswahl stehen in den ersten FOCUS_DRILL_PAIR_TASKS Aufgaben nur die beiden zur Wahl.
 * - Schalter „Fortschrittshinweise“ (profile.showProgressHints) blendet Knifflig-Hinweise, Stufen-Marker und Serie aus.
 */
"use strict";

const FOCUS_DRILL_TASKS = 8;
const FOCUS_DRILL_PAIR_TASKS = 4;            // davon zuerst nur mit den beiden Antworten (0 = gleich die ganze Stufe)
const FOCUS_DRILL_PICK_CHANCE = 0.6;        // Anteil der Aufgaben, die eines der beiden Fokus-Elemente abfragen
const TRICKY_MIN_SCORE = 1.5;                // Summe beider Richtungen (1 = eine frische Verwechslung)
const TRICKY_HOME_MIN_SCORE = 2;             // Startseite nur bei klarem Kandidaten
const PRACTICE_CALENDAR_MAX_MONTHS_BACK = 12;
// Farbstufen im Übe-Kalender (bewusst nirgends angezeigt): mittel ab 10, voll ab 20 Minuten aktiver Übezeit.
// Tage von vor der Zeitmessung haben nur die Aufgabenzahl – dort entsprechend streng (≈ 10 s pro Aufgabe).
const PRACTICE_CALENDAR_TIME_LEVELS_SEC = [10 * 60, 20 * 60];
const PRACTICE_CALENDAR_LEGACY_COUNT_LEVELS = [60, 120];

// Aktive Übezeit: Jede Eingabe in einer Übe-Ansicht ist ein Lebenszeichen. Gutgeschrieben wird die Zeit
// seit dem vorigen Lebenszeichen, höchstens PRACTICE_TIME_MAX_GAP_MS am Stück – liegengelassene Übungen
// oder ein Handy in der Tasche zählen so nicht weiter. Gespeichert wird gesammelt (practice-time-Event).
const PRACTICE_TIME_VIEWS = new Set(["exercise", "warmup"]);
const PRACTICE_TIME_MAX_GAP_MS = 45000;
const PRACTICE_TIME_FLUSH_MS = 30000;
let _practiceTimeLastSignalMs = 0;           // 0 = keine laufende Übe-Phase
let _practiceTimePendingMs = 0;
let _practiceTimeLastFlushMs = 0;

function isPracticeTimeTrackingView() {
  if (typeof document !== "undefined" && document.hidden) return false;
  return PRACTICE_TIME_VIEWS.has(state?.currentView);
}

/** Gesammelte Übezeit ins Profil schreiben (löst ggf. Zeit-Meilensteine aus) */
function flushPracticeTime(now = Date.now()) {
  _practiceTimeLastFlushMs = now;
  const seconds = Math.floor(_practiceTimePendingMs / 1000);
  if (seconds < 1) return false;
  _practiceTimePendingMs -= seconds * 1000;
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "practice-time", seconds, ts: now });
  }
  return true;
}

/** Nicht gespeicherte Übezeit verwerfen (Übungsstatistik aus- oder umgeschaltet, js/practice-stats.js) */
function discardPendingPracticeTime() {
  _practiceTimeLastSignalMs = 0;
  _practiceTimePendingMs = 0;
}

/** Lebenszeichen: Tipp, Taste, MIDI-Ton oder gelöste Aufgabe.
 *  deferFlush: nur sammeln (Aufruf aus recordAchievementEvent heraus, dort nicht verschachtelt speichern) */
function notePracticeTimeActivity(now = Date.now(), options = {}) {
  if (!isPracticeStatsEnabled()) {
    discardPendingPracticeTime();
    return;
  }
  if (!isPracticeTimeTrackingView()) {
    // Übe-Ansicht verlassen oder im Hintergrund: Phase beenden, Rest sichern
    _practiceTimeLastSignalMs = 0;
    if (_practiceTimePendingMs >= 1000 && !options.deferFlush) flushPracticeTime(now);
    return;
  }
  if (_practiceTimeLastSignalMs > 0) {
    const gap = now - _practiceTimeLastSignalMs;
    if (gap > 0) _practiceTimePendingMs += Math.min(gap, PRACTICE_TIME_MAX_GAP_MS);
  }
  _practiceTimeLastSignalMs = now;
  if (!options.deferFlush && _practiceTimePendingMs >= 1000 && now - _practiceTimeLastFlushMs >= PRACTICE_TIME_FLUSH_MS) {
    flushPracticeTime(now);
  }
}

/** Übe-Phase beenden (Ansichtswechsel, App im Hintergrund) und den Rest speichern */
function endPracticeTimePhase(now = Date.now()) {
  if (_practiceTimeLastSignalMs > 0 && !(typeof document !== "undefined" && document.hidden)) {
    // Die Zeit bis zum Verlassen zählt mit (gedeckelt wie ein normales Lebenszeichen)
    const gap = now - _practiceTimeLastSignalMs;
    if (gap > 0) _practiceTimePendingMs += Math.min(gap, PRACTICE_TIME_MAX_GAP_MS);
  }
  _practiceTimeLastSignalMs = 0;
  if (_practiceTimePendingMs >= 1000) flushPracticeTime(now);
}

if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      _practiceTimeLastSignalMs = 0;
      if (_practiceTimePendingMs >= 1000) flushPracticeTime();
    }
  });
}
if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("pagehide", () => {
    _practiceTimeLastSignalMs = 0;
    if (_practiceTimePendingMs >= 1000) flushPracticeTime();
  });
}

let _practiceCalendarMonthOffset = 0;        // 0 = aktueller Monat, -1 = Vormonat …
let _practiceDaySheetKey = null;             // "JJJJ-MM-TT" im geöffneten Tages-Überblick-Fenster

// ---------- Übungen, die Knifflig-Hinweise & Drill unterstützen ----------
// mode: zu startende Übung, setting: Stufen-Einstellung, levels: in Frage kommende Stufen,
// pool(lvl): abgefragte Schlüssel dieser Stufe, label(key): kurze Bezeichnung
function makeIntervalFocusConfig(mode) {
  return {
    mode,
    setting: "intervalDifficulty",
    levels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13],
    pool: lvl => getIntervalPoolForLevel(lvl),
    label: key => getLocalizedIntervalDef(key)?.label
  };
}

function makeChordFocusConfig(mode) {
  return {
    mode,
    setting: "chordDifficulty",
    levels: getExerciseModeSpec(mode).levels,
    pool: lvl => CHORD_LEVEL_POOLS[lvl] || [],
    label: key => getLocalizedChordDef(key)?.label
  };
}

function makeCadenceFocusConfig(mode, isMinor) {
  return {
    mode,
    setting: "difficulty",
    levels: [1, 2, 3, 4, 5],
    pool: lvl => getCadencePoolForLevel(lvl, isMinor),
    // Anzeige wie in der Übung: römische Stufe bzw. Funktionssymbol (Schlüssel bleibt intern)
    label: key => formatDegreeDisplaySymbol(key)
  };
}

function makeCadenceEndingFocusConfig(mode, isMinor) {
  return {
    mode,
    setting: "cadenceEndingDifficulty",
    levels: [...getExerciseModeSpec(mode).levels],
    pool: lvl => getCadenceEndingPoolForLevel(lvl),
    label: key => getLocalizedCadenceEndingDef(key, isMinor ? "minor" : "major")?.short || key
  };
}

function makeSolfegeFocusConfig(isMinor, scale) {
  return {
    mode: "solfege",
    setting: "solfegeDifficulty",
    levels: scale === "harmonic-minor" ? [18] : isMinor ? [9, 10, 11, 12, 13, 14, 15, 16] : [1, 2, 3, 4, 5, 6, 7, 8],
    pool: lvl => getSolfegeActiveSteps(getSolfegeLevelConfig(lvl)).map(st => st.key),
    label: key => {
      const step = getSolfegeScaleSteps(isMinor ? "minor" : "major", scale).find(st => st.key === key);
      if (!step) return key;
      const name = getSolfegeSyllableName(step.syllable, isMinor ? "minor" : "major");
      return key === "Do_high" ? `${name} ↑` : name;
    }
  };
}

function makeChoicesFocusConfig(mode, setting, levelTable, labelOf) {
  return {
    mode,
    setting,
    levels: Object.keys(levelTable).map(Number),
    pool: lvl => levelTable[lvl]?.choices || [],
    label: labelOf
  };
}

let _focusScopeConfig = null;
function getFocusScopeConfig(scope) {
  const registeredFocus = getExerciseModeHandler(scope, "focusScope");
  if (registeredFocus) {
    return typeof registeredFocus === "function" ? registeredFocus(scope) : registeredFocus;
  }
  if (isNotationTheoryMode(scope)) {
    const spec = getExerciseModeSpec(scope);
    return { mode: scope, setting: getExerciseModeLevelSettingKey(scope), levels: spec.levels,
      pool: lvl => getNotationTheoryPool(scope, lvl), label: key => getNotationTheoryChoice(scope, key).label };
  }
  if (scope === "notation-chord-build") {
    const spec = getExerciseModeSpec(scope);
    return { mode: scope, setting: spec.levelSettingKey, levels: spec.levels,
      pool: chordEntryPool, label: key => getLocalizedChordDef(key).short };
  }
  if (isNotationIntervalMode(scope) || isNotationBuildMode(scope)) {
    const spec = getExerciseModeSpec(scope);
    return { mode: scope, setting: spec.levelSettingKey, levels: spec.levels,
      pool: isNotationBuildMode(scope) ? notationBuildPool : getNotationIntervalPool, label: key => getNotationIntervalChoice(key).label };
  }
  if (!_focusScopeConfig) {
    const modeLabel = key => {
      const def = getLocalizedModeDef(key);
      return def?.baseRoman || def?.roman || key;
    };
    _focusScopeConfig = {
      "interval-melodic": makeIntervalFocusConfig("interval-melodic"),
      "interval-melodic-down": makeIntervalFocusConfig("interval-melodic-down"),
      "interval-harmonic": makeIntervalFocusConfig("interval-harmonic"),
      "interval-drone": makeIntervalFocusConfig("interval-drone"),
      "chord-arp-up": makeChordFocusConfig("chord-arp-up"),
      "chord-arp-down": makeChordFocusConfig("chord-arp-down"),
      "interval-chords": makeChordFocusConfig("interval-chords"),
      "chord-inversions": makeChoicesFocusConfig("chord-inversions", "chordInversionDifficulty", CHORD_INVERSION_LEVELS,
        key => getLocalizedChordInversionDef(key)?.short),
      "chord-type-inversion": makeChoicesFocusConfig("chord-type-inversion", "chordTypeInversionDifficulty", CHORD_TYPE_INVERSION_LEVELS,
        key => getChordTypeInversionChoiceItem(key)?.short || key),
      "cadence": makeCadenceFocusConfig("cadence", false),
      "cadence-minor": makeCadenceFocusConfig("cadence-minor", true),
      "cadence-endings": makeCadenceEndingFocusConfig("cadence-endings", false),
      "cadence-endings-minor": makeCadenceEndingFocusConfig("cadence-endings-minor", true),
      "solfege": makeSolfegeFocusConfig(false),
      "solfege-minor": makeSolfegeFocusConfig(true),
      "solfege-harmonic-minor": makeSolfegeFocusConfig(true, "harmonic-minor"),
      "rhythm-meter": {
        mode: "rhythm-meter",
        setting: "rhythmMeterDifficulty",
        levels: Object.keys(RHYTHM_METER_LEVELS).map(Number),
        pool: lvl => RHYTHM_METER_LEVELS[lvl] || [],
        label: key => getLocalizedRhythmMeter(key)?.symbol || key
      },
      "prod-tone": makeChoicesFocusConfig("prod-tone", "prodToneDifficulty", PROD_TONE_LEVELS,
        key => getLocalizedProdFreq(key)?.symbol || key),
      "prod-eq-noise": makeChoicesFocusConfig("prod-eq-noise", "prodEqNoiseDifficulty", PROD_EQ_NOISE_LEVELS,
        key => getLocalizedProdFreq(key)?.symbol || key),
      "modes-scale": makeChoicesFocusConfig("modes-scale", "modesScaleDifficulty", MODE_SCALE_LEVELS, modeLabel),
      "modes-char": makeChoicesFocusConfig("modes-char", "modesCharDifficulty", MODE_CHAR_LEVELS, modeLabel),
      "modes-cadence": makeChoicesFocusConfig("modes-cadence", "modesCadenceDifficulty", MODE_CADENCE_LEVELS, modeLabel)
    };
  }
  return _focusScopeConfig[scope] || null;
}

function isProgressHintsEnabled() {
  return state?.profile?.showProgressHints !== false;
}

function getFocusScopeAllowedLevels(cfg) {
  if (!cfg || !Array.isArray(cfg.levels)) return [];
  if (typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled()) {
    if (typeof isModeAllowedInExplorerMix === "function" && !isModeAllowedInExplorerMix(cfg.mode)) {
      return [];
    }
    const maxLvl = typeof EXPLORER_MODE_POLICY === "object"
      ? EXPLORER_MODE_POLICY.maxLevelsByMode?.[cfg.mode]
      : null;
    if (typeof maxLvl !== "number") return [];
    const filtered = typeof getExplorerAllowedLevelsForMix === "function"
      ? getExplorerAllowedLevelsForMix(cfg.mode, cfg.levels)
      : cfg.levels;
    return filtered.filter(lvl => isLevelWithinExplorerLimit(cfg.mode, lvl));
  }
  return cfg.levels;
}

// ---------- „Gerade knifflig“ ----------
/**
 * Die stärksten Verwechslungs-Paare (beide Richtungen zusammengezählt), höchstes zuerst:
 * [{ scope, keys: [a, b], score }]. Nur Paare, deren beide Elemente noch in einer Stufe gemeinsam vorkommen.
 */
function getTrickySpots(limit = 3, minScore = TRICKY_MIN_SCORE) {
  const all = state?.profile?.reviewConfusions;
  if (!all || typeof all !== "object") return [];
  const today = getReviewWeightDay();
  const spots = [];
  Object.keys(all).forEach(scope => {
    const cfg = getFocusScopeConfig(scope);
    const bucket = all[scope];
    if (!cfg || !bucket || typeof bucket !== "object") return;
    if (!getFocusScopeAllowedLevels(cfg).length) return;
    const pairs = new Map();
    Object.keys(bucket).forEach(pairKey => {
      const [target, chosen] = pairKey.split(">");
      if (!target || !chosen) return;
      const keys = [target, chosen].sort();
      const id = keys.join("|");
      const score = getEffectiveReviewWeight(bucket[pairKey], today);
      const entry = pairs.get(id) || { scope, keys, score: 0, lead: target, leadScore: -1 };
      entry.score += score;
      // Zuerst nennen: das Element, das häufiger gesucht und verfehlt wurde
      if (score > entry.leadScore) {
        entry.lead = target;
        entry.leadScore = score;
      }
      pairs.set(id, entry);
    });
    pairs.forEach(entry => {
      if (entry.score < minScore) return;
      if (getFocusDrillLevel(scope, entry.keys) == null) return;
      const other = entry.keys.find(k => k !== entry.lead) ?? entry.keys[1];
      spots.push({ scope, keys: [entry.lead, other], score: Math.round(entry.score * 100) / 100 });
    });
  });
  spots.sort((a, b) => b.score - a.score);
  return spots.slice(0, Math.max(0, limit));
}

function getTrickySpotLabels(spot) {
  const cfg = getFocusScopeConfig(spot?.scope);
  if (!cfg) return null;
  const labelOf = key => {
    try {
      return String(cfg.label(key) || key);
    } catch (_) {
      return String(key);
    }
  };
  let exerciseLabel = "";
  try {
    exerciseLabel = getLocalizedMixModeLabel(cfg.mode) || "";
  } catch (_) {
    exerciseLabel = "";
  }
  if (spot.scope === "solfege-harmonic-minor") exerciseLabel = `${exerciseLabel} (${tr("Harmonisch Moll", "Harmonic Minor")})`;
  if (spot.scope === "solfege-minor") exerciseLabel = `${exerciseLabel} (${tr("Moll", "Minor")})`;
  return {
    a: labelOf(spot.keys[0]),
    b: labelOf(spot.keys[1]),
    exercise: exerciseLabel
  };
}

function getTrickySpotPairText(labels) {
  return `${labels.a} ↔ ${labels.b}`;
}

// ---------- Vergleichs-Drill ----------
/** Stufe, auf der beide Elemente abgefragt werden: die aktuelle, sonst die niedrigste passende (null = keine) */
function getFocusDrillLevel(scope, keys) {
  const cfg = getFocusScopeConfig(scope);
  if (!cfg || !Array.isArray(keys) || keys.length !== 2) return null;
  const allowedLevels = getFocusScopeAllowedLevels(cfg);
  if (!allowedLevels.length) return null;
  const hasBoth = lvl => {
    try {
      const pool = cfg.pool(lvl) || [];
      return keys.every(k => pool.includes(k));
    } catch (_) {
      return false;
    }
  };
  const current = parseInt(state?.settings?.[cfg.setting], 10);
  const isSameMode = state?.settings?.mode === cfg.mode;
  if (isSameMode && allowedLevels.includes(current) && hasBoth(current)) return current;
  const found = allowedLevels.find(hasBoth);
  return found ?? null;
}

/** Drill endet ohne Abschluss-Hinweis: Was dabei sicher wurde, steht dann im Toast */
function cancelFocusDrill() {
  const drill = state.focusDrill;
  state.focusDrill = null;
  showLevelChangesToast(drill);
}

/** Teil 1 des Vergleichs: Nur diese beiden Antworten stehen zur Wahl (js/answer-selection.js), sonst null */
function getFocusDrillPairKeys() {
  const drill = state.focusDrill;
  if (!(drill?.pairLeft > 0) || !drill.nodeKey || state.exam?.active || state.listenOnly?.active) return null;
  return drill.nodeKey === getPracticeNodeKeyFromSettings() ? drill.keys : null;
}

/** Übung auf anderem Weg neu geöffnet: wieder alle Antworten */
function endFocusDrillPairs() {
  if (state.focusDrill) state.focusDrill.pairLeft = null;
}

/** Aufruf bei jeder neuen Aufgabe: Mit der ersten nach Teil 1 sind alle Antworten der Stufe zurück */
function announceFocusDrillWholeStage() {
  if (state.focusDrill?.pairLeft !== 0) return;
  endFocusDrillPairs();
  showAppToast(tr("Jetzt sind wieder alle Antworten dabei.", "Now all the answers are back."), "success", 4000);
}

/** „Vergleichen“ bei „Gerade knifflig“: Für Dur und Moll am Einstieg sowie Quarte und Quinte kommt zuerst die Hörhilfe (js/listening-aid.js) */
function openTrickySpot(spot) {
  const kind = getListeningAidForSpot(spot);
  if (kind && openListeningAid({ kind, spot })) return true;
  return startFocusDrill(spot);
}

function startFocusDrill(spot, { skipHistoryPush = false } = {}) {
  if (!spot || state.exam?.active) return false;
  const cfg = getFocusScopeConfig(spot.scope);
  const level = getFocusDrillLevel(spot.scope, spot.keys);
  if (!cfg || level == null) return false;

  const labels = getTrickySpotLabels(spot);
  state.settings[cfg.setting] = level;
  state.setMode(cfg.mode);
  state.focusDrill = {
    scope: spot.scope,
    keys: [...spot.keys],
    remaining: FOCUS_DRILL_TASKS,
    total: FOCUS_DRILL_TASKS,
    pairLeft: FOCUS_DRILL_PAIR_TASKS || null, // zählt in Teil 1 herunter, 0 = Wechsel steht an, null = vorbei
    lastKey: null,
    solved: 0,
    firstTry: 0,
    pairSolved: 0,
    pairFirstTry: 0,
    results: {},
    nodeKey: getPracticeNodeKeyFromSettings() || ""
  };
  state.answerSelection = null;
  state.exerciseReturnView = state.currentView === "space" ? "space" : "home";
  switchView("exercise", { skipHistoryPush, startsFocusDrill: true });
  if (labels && typeof showAppToast === "function") {
    const pair = getTrickySpotPairText(labels);
    if (state.currentExercise?.answerSelection) {
      showAppToast(tf("Zuerst nur {pair}, danach wieder alle.", "First just {pair}, then all of them again.", { pair }), "success", 5000);
    } else {
      showAppToast(tf("Vergleich: {pair}", "Comparison: {pair}", { pair }), "success");
    }
  }
  return true;
}

/** Aufruf aus pickSessionReviewKey(): Schlüssel des Drills oder null (= normale Auswahl) */
function pickFocusDrillKey(scope, pool, lastKey = null) {
  const drill = state?.focusDrill;
  if (!drill || drill.scope !== scope || state.exam?.active || state.listenOnly?.active) return null;
  const present = drill.keys.filter(k => pool.includes(k));
  if (!present.length) return null;
  if (isAnswerSelectionDraw() && getFocusDrillPairKeys()) {
    // Ein Vergleich braucht beide: Kam bisher nur eine dran, ist die letzte Aufgabe von Teil 1 die andere
    const unheard = present.filter(k => !drill.results?.[k]?.length);
    if (drill.pairLeft === 1 && unheard.length === 1) return unheard[0];
    return present[Math.floor(Math.random() * present.length)];
  }
  if (Math.random() >= FOCUS_DRILL_PICK_CHANCE) return null;
  const fresh = present.filter(k => k !== lastKey);
  // Kennt die Stufe nur zwei Antworten, wäre „nie die vorige“ schon die Lösung
  const options = fresh.length && pool.length > 2 ? fresh : present;
  const key = options[Math.floor(Math.random() * options.length)];
  drill.lastKey = key;
  return key;
}

/** Überspringen unterbricht die laufende Trefferfolge des betroffenen Klangs im Vergleichs-Drill. */
function noteFocusDrillSkipped(ex) {
  const drill = state?.focusDrill;
  if (!drill || state.exam?.active || !ex || ex.reviewScope !== drill.scope || ex.reviewKey == null) return;
  const results = drill.results || (drill.results = {});
  results[String(ex.reviewKey)] = [];
}

/** Auswertung für den Abschluss eines eigenständigen Vergleichs-Drills (ohne Anzeige-Seiteneffekte). */
function buildFocusDrillCompletionFeedback(drill) {
  const fallback = tr("Vergleich geschafft – weiter wie gewohnt.", "Comparison done – back to normal practice.");
  if (!drill) return fallback;
  const highlightsOn = typeof DAILY_ROUND_HIGHLIGHTS_ENABLED === "undefined" || DAILY_ROUND_HIGHLIGHTS_ENABLED;
  if (!highlightsOn || !isProgressHintsEnabled()) return fallback;

  const cfg = getFocusScopeConfig(drill.scope);
  const labels = getTrickySpotLabels({ scope: drill.scope, keys: drill.keys });
  const pairText = labels ? getTrickySpotPairText(labels) : "";
  const exerciseLabel = labels?.exercise || cfg?.exercise?.() || "";

  // 1. Geübte Stufe wurde in diesem Drill sicher oder aufgefrischt
  const [changeLine] = getLevelChangeLines(drill);
  if (changeLine) return changeLine;

  // 2. Ein Klang (bevorzugt aus dem Ziel-Paar) erst falsch, dann zweimal hintereinander auf Anhieb erkannt
  const results = drill.results || {};
  const orderedKeys = [...(Array.isArray(drill.keys) ? drill.keys.map(String) : []),
    ...Object.keys(results).filter(k => !(Array.isArray(drill.keys) && drill.keys.map(String).includes(k)))];
  for (const key of orderedKeys) {
    const seq = results[key];
    if (!Array.isArray(seq) || !seq.includes(0) || seq.slice(-2).join("") !== "11") continue;
    let label = "";
    try { label = cfg ? String(cfg.label(key) || "") : ""; } catch (_) { label = ""; }
    if (label) {
      return tf("{item} hast du zuletzt zweimal auf Anhieb erkannt.", "You recognized {item} on the first try both times after a mix-up.", { item: label });
    }
  }

  // 3. Alle gelösten Aufgaben des Ziel-Paars (bzw. des gesamten Drills) saßen auf Anhieb
  const pairSolved = Number(drill.pairSolved) || 0;
  const pairFirstTry = Number(drill.pairFirstTry) || 0;
  const solved = Number(drill.solved) || 0;
  const firstTry = Number(drill.firstTry) || 0;
  if (pairSolved >= 2 && pairFirstTry === pairSolved && pairText) {
    return tf("{block} · Du hast alle {n} Aufgaben auf Anhieb gelöst.", "{block} · You got all {n} tasks right on the first try.", {
      block: pairText,
      n: pairSolved
    });
  }
  if (solved >= 2 && firstTry === solved && (pairText || exerciseLabel)) {
    return tf("{block} · Du hast alle {n} Aufgaben auf Anhieb gelöst.", "{block} · You got all {n} tasks right on the first try.", {
      block: pairText || exerciseLabel,
      n: solved
    });
  }

  // 4. Gemischtes Ergebnis im Ziel-Paar mit mindestens einem Ersttreffer: sachlich und konkret
  if (pairSolved >= 2 && pairFirstTry > 0 && pairText) {
    return `${tf("Vergleich: {pair}", "Comparison: {pair}", { pair: pairText })} · ${tf("Auf Anhieb richtig: {first} von {done}", "Right on the first try: {first} of {done}", { first: pairFirstTry, done: pairSolved })}`;
  }

  return fallback;
}

/** Aufruf aus recordExerciseStreakSuccess() (js/exercise-stage.js): einmal pro gelöster Aufgabe */
function noteFocusDrillSolved(ex) {
  const drill = state?.focusDrill;
  if (!drill || state.exam?.active) return;
  // Andere Übung gewählt: Drill endet still
  if (!ex || ex.reviewScope !== drill.scope) {
    cancelFocusDrill();
    return;
  }
  const firstTry = !ex.hadWrongAttempt;
  drill.solved = (drill.solved || 0) + 1;
  if (firstTry) drill.firstTry = (drill.firstTry || 0) + 1;
  if (ex.reviewKey != null) {
    const keyStr = String(ex.reviewKey);
    const results = drill.results || (drill.results = {});
    const seq = results[keyStr] || (results[keyStr] = []);
    seq.push(firstTry ? 1 : 0);
    if (Array.isArray(drill.keys) && drill.keys.map(String).includes(keyStr)) {
      drill.pairSolved = (drill.pairSolved || 0) + 1;
      if (firstTry) drill.pairFirstTry = (drill.pairFirstTry || 0) + 1;
    }
  }
  if (drill.pairLeft > 0 && ex.answerSelection) drill.pairLeft -= 1;
  drill.remaining -= 1;
  if (drill.remaining > 0) return;
  state.focusDrill = null;
  // Drill als Teil der Tagesrunde: kein eigener Abschluss-Hinweis
  if (drill.silent) return;
  if (typeof showAppToast === "function") {
    showAppToast(buildFocusDrillCompletionFeedback(drill), "success", 4600);
  }
}

// ---------- Startseite: eine kompakte Zeile in der Hero-Karte ----------
function renderHomeTrickyHint() {
  const btn = document.getElementById("homeTrickyHint");
  if (!btn) return;
  const spot = isProgressHintsEnabled() && !state.exam?.active
    ? getTrickySpots(1, TRICKY_HOME_MIN_SCORE)[0]
    : null;
  const labels = spot ? getTrickySpotLabels(spot) : null;
  btn.classList.toggle("hidden", !labels);
  if (!labels) {
    btn._trickySpot = null;
    return;
  }
  btn._trickySpot = spot;
  const pairEl = document.getElementById("homeTrickyPair");
  const contextEl = document.getElementById("homeTrickyContext");
  const actionEl = document.getElementById("homeTrickyAction");
  const kicker = getStaticI18nText("space.trickyTitle") || tr("Gerade knifflig", "Tricky right now");
  const action = tr("Vergleichen", "Compare");
  if (pairEl) pairEl.textContent = getTrickySpotPairText(labels);
  if (contextEl) contextEl.textContent = labels.exercise ? `${kicker} · ${labels.exercise}` : kicker;
  if (actionEl) actionEl.textContent = action;
  btn.setAttribute("aria-label", [action, getTrickySpotPairText(labels), labels.exercise].filter(Boolean).join(" – "));
}

// ---------- Konto: Übe-Überblick ----------
function getPracticeCalendarLocale() {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  return lang || "de";
}

/** Erster Wochentag (0 = Sonntag … 6 = Samstag) nach Sprache, Rückfall Montag */
function getPracticeCalendarFirstWeekday(locale) {
  try {
    const loc = new Intl.Locale(locale);
    const info = typeof loc.getWeekInfo === "function" ? loc.getWeekInfo() : loc.weekInfo;
    const first = Number(info?.firstDay);
    if (first >= 1 && first <= 7) return first % 7;
  } catch (_) {
    // ältere Browser: Montag
  }
  return 1;
}

function formatPracticeCalendarDate(date, options) {
  try {
    return new Intl.DateTimeFormat(getPracticeCalendarLocale(), options).format(date);
  } catch (_) {
    return date.toDateString();
  }
}

/** Farbstufe 1–3 eines geübten Tages: aktive Übezeit, für ältere Tage ohne Zeitangabe die Aufgabenzahl */
function getPracticeDayLevel(seconds, count = 0) {
  const secs = Number(seconds) || 0;
  const [mid, full] = secs > 0 ? PRACTICE_CALENDAR_TIME_LEVELS_SEC : PRACTICE_CALENDAR_LEGACY_COUNT_LEVELS;
  const value = secs > 0 ? secs : (Number(count) || 0);
  if (value >= full) return 3;
  if (value >= mid) return 2;
  return 1;
}

function parsePracticeDayKey(key) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ""));
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

function shiftPracticeDayKey(key, deltaDays) {
  const d = parsePracticeDayKey(key);
  if (!d) return null;
  d.setDate(d.getDate() + (Number(deltaDays) || 0));
  return getLocalDateKey(d.getTime());
}

function getPracticeDayRangeBounds(nowDate = new Date()) {
  const minDate = new Date(nowDate.getFullYear(), nowDate.getMonth() - PRACTICE_CALENDAR_MAX_MONTHS_BACK, 1);
  return {
    minKey: getLocalDateKey(minDate.getTime()),
    maxKey: getLocalDateKey(nowDate.getTime())
  };
}

// Bis 0.66 landeten Schlussarten unter ihrem Aufgabentyp im Tages-Protokoll
const PRACTICE_DAY_MODE_ALIASES = Object.freeze({ "cadence-ending": "cadence-endings" });

/** Ausgeblendete Bereiche (Entdecker-Modus) bleiben im Tages-Überblick sichtbar, führen aber nirgends hin */
function canOpenPracticeDayCategory(categoryKey) {
  return !isExplorerModeEnabled() || !EXPLORER_MODE_POLICY.hiddenCategories.includes(categoryKey);
}

function getPracticeCalendarExamDays() {
  const set = new Set();
  const history = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  for (const entry of history) {
    if (!entry || !entry.completedAt) continue;
    const key = getLocalDateKey(entry.completedAt);
    if (key) set.add(key);
  }
  return set;
}

function renderPracticeCalendar() {
  const host = document.getElementById("spacePracticeCalendar");
  if (!host) return;
  const stats = state?.profile?.achievements?.stats || {};
  const days = new Set(Array.isArray(stats.practiceDays) ? stats.practiceDays : []);
  const counts = stats.practiceDayCounts && typeof stats.practiceDayCounts === "object" ? stats.practiceDayCounts : {};
  const daySeconds = stats.practiceDaySeconds && typeof stats.practiceDaySeconds === "object" ? stats.practiceDaySeconds : {};
  const examDays = getPracticeCalendarExamDays();

  const now = new Date();
  const todayKey = getLocalDateKey(now.getTime());
  _practiceCalendarMonthOffset = Math.max(-PRACTICE_CALENDAR_MAX_MONTHS_BACK, Math.min(0, _practiceCalendarMonthOffset));
  const monthStart = new Date(now.getFullYear(), now.getMonth() + _practiceCalendarMonthOffset, 1);
  const year = monthStart.getFullYear();
  const month = monthStart.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const locale = getPracticeCalendarLocale();
  const firstWeekday = getPracticeCalendarFirstWeekday(locale);
  const leading = (monthStart.getDay() - firstWeekday + 7) % 7;

  const monthLabel = formatPracticeCalendarDate(monthStart, { month: "long", year: "numeric" });
  let practicedInMonth = 0;
  let tasksInMonth = 0;
  const cells = [];
  for (let i = 0; i < leading; i++) cells.push(`<span class="practice-cal-day is-empty" aria-hidden="true"></span>`);
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const key = getLocalDateKey(date.getTime());
    const isFuture = key > todayKey;
    const hasExam = examDays.has(key);
    const practiced = days.has(key);
    const count = Number(counts[key]) || 0;
    if (practiced) practicedInMonth += 1;
    tasksInMonth += count;
    const level = practiced ? getPracticeDayLevel(daySeconds[key], count) : 0;
    const dateLabel = formatPracticeCalendarDate(date, { weekday: "long", day: "numeric", month: "long" });
    const detail = practiced
      ? (count > 0 ? tf("Gelöste Aufgaben: {n}", "Solved tasks: {n}", { n: count }) : tr("Geübt", "Practiced"))
      : (hasExam ? tr("Mit Prüfung", "With exam") : tr("Kein Eintrag", "No entry"));
    const cls = [
      "practice-cal-day",
      level ? `is-practiced lvl-${level}` : "",
      hasExam ? "has-exam" : "",
      key === todayKey ? "is-today" : "",
      isFuture ? "is-future" : ""
    ].filter(Boolean).join(" ");
    const aria = isFuture ? dateLabel : `${dateLabel}: ${detail}`;
    if (isFuture) {
      cells.push(`<button type="button" class="${cls}" disabled aria-label="${escapeHtml(aria)}"><span class="practice-cal-num" aria-hidden="true">${d}</span></button>`);
    } else {
      const dotHtml = hasExam ? `<span class="practice-cal-exam-dot" aria-hidden="true"></span>` : "";
      cells.push(`<button type="button" class="${cls}" data-practice-cal-day="${escapeHtml(key)}" aria-label="${escapeHtml(aria)}" title="${escapeHtml(aria)}"><span class="practice-cal-num" aria-hidden="true">${d}</span>${dotHtml}</button>`);
    }
  }

  // Wochentags-Köpfe (schmal) ab dem ersten Wochentag der Sprache; vorgelesen steht der Wochentag im Namen jedes Tages
  const refSunday = new Date(2024, 0, 7); // ein Sonntag
  const heads = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(refSunday);
    date.setDate(refSunday.getDate() + ((firstWeekday + i) % 7));
    const narrow = formatPracticeCalendarDate(date, { weekday: "narrow" });
    return `<span class="practice-cal-head" aria-hidden="true">${escapeHtml(narrow)}</span>`;
  }).join("");

  const isCurrentMonth = _practiceCalendarMonthOffset === 0;
  const isOldest = _practiceCalendarMonthOffset <= -PRACTICE_CALENDAR_MAX_MONTHS_BACK;
  // Kopf: Monat + Zusammenfassung links, Blätter-Knöpfe rechts
  const summary = tasksInMonth > 0
    ? tf("Übungstage: {days} · Aufgaben: {tasks}", "Practice days: {days} · Tasks: {tasks}", { days: practicedInMonth, tasks: tasksInMonth })
    : tf("Übungstage: {n}", "Practice days: {n}", { n: practicedInMonth });
  const chevron = (dir) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${dir < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"}"/></svg>`;
  host.innerHTML = `
    <div class="practice-cal-nav">
      <span class="practice-cal-titles" aria-live="polite">
        <span class="practice-cal-month">${escapeHtml(monthLabel)}</span>
        <span class="practice-cal-summary">${escapeHtml(summary)}</span>
      </span>
      <button type="button" class="practice-cal-nav-btn" data-practice-cal-step="-1" aria-label="${escapeHtml(tr("Vorheriger Monat", "Previous month"))}"${isOldest ? " disabled" : ""}>${chevron(-1)}</button>
      <button type="button" class="practice-cal-nav-btn" data-practice-cal-step="1" aria-label="${escapeHtml(tr("Nächster Monat", "Next month"))}"${isCurrentMonth ? " disabled" : ""}>${chevron(1)}</button>
    </div>
    <div class="practice-cal-grid" role="group" aria-label="${escapeHtml(monthLabel)}">
      <div class="practice-cal-row">${heads}</div>
      <div class="practice-cal-row practice-cal-days">${cells.join("")}</div>
    </div>
    <div class="practice-cal-legend" aria-hidden="true">
      <span class="practice-cal-legend-exam">
        <span class="practice-cal-legend-dot"></span>
        <span>${escapeHtml(tr("Mit Prüfung", "With exam"))}</span>
      </span>
      <span class="practice-cal-legend-scale">
        <span>${escapeHtml(tr("wenig", "less"))}</span>
        <span class="practice-cal-swatch lvl-1"></span>
        <span class="practice-cal-swatch lvl-2"></span>
        <span class="practice-cal-swatch lvl-3"></span>
        <span>${escapeHtml(tr("viel", "more"))}</span>
      </span>
    </div>`;

  host.querySelectorAll("[data-practice-cal-step]").forEach(btn => {
    btn.addEventListener("click", () => {
      _practiceCalendarMonthOffset += Number(btn.dataset.practiceCalStep) || 0;
      renderPracticeCalendar();
    });
  });

  host.querySelectorAll("[data-practice-cal-day]").forEach(btn => {
    btn.addEventListener("click", () => {
      openPracticeDaySheet(btn.dataset.practiceCalDay);
    });
  });
}

function openPracticeDaySheet(dayKey) {
  const { minKey, maxKey } = getPracticeDayRangeBounds();
  const clean = parsePracticeDayKey(dayKey) ? dayKey : maxKey;
  _practiceDaySheetKey = clean < minKey ? minKey : (clean > maxKey ? maxKey : clean);
  if (typeof openAccountSheet === "function") {
    openAccountSheet("day");
  }
}

// ---------- Tages-Überblick: seitlich wischen blättert zwischen den Tagen ----------
// Der Tagesinhalt folgt dem Finger und rastet beim nächsten bzw. vorigen Tag ein (weit genug oder
// schnell genug gewischt). Am Rand des Zeitraums federt er nur zurück. Maus bleibt bei den ‹/›-Knöpfen.
const PRACTICE_DAY_SWIPE_MIN_FRACTION = 0.22;   // Anteil der Breite, ab dem ein langsamer Wisch umblättert
const PRACTICE_DAY_SWIPE_MIN_VELOCITY = 0.45;   // px/ms, ab dem ein kurzer Wisch umblättert
const PRACTICE_DAY_SWIPE_EDGE_PX = 24;          // Bildschirmrand bleibt der iOS-Zurück-Geste vorbehalten
const PRACTICE_DAY_SLIDE_OUT_MS = 150;
const PRACTICE_DAY_SLIDE_IN_MS = 230;
let _practiceDaySlideToken = 0;
let _practiceDaySwipeSuppressClickUntil = 0;

function isPracticeDayMotionReduced() {
  try {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (_) {
    return false;
  }
}

function isPracticeDayRtl() {
  return document.documentElement?.dir === "rtl";
}

/** Wisch nach links blättert vor (in RTL zurück) – wie die Lage der ‹/›-Knöpfe. */
function getPracticeDayStepForSwipe(dx) {
  return (dx < 0) !== isPracticeDayRtl() ? 1 : -1;
}

function canStepPracticeDay(step) {
  const { minKey, maxKey } = getPracticeDayRangeBounds();
  const next = shiftPracticeDayKey(_practiceDaySheetKey || maxKey, step);
  return Boolean(next && next >= minKey && next <= maxKey);
}

/** Wechselt mit Schiebe-Animation zum Nachbartag (step −1/+1). Gibt false zurück, wenn es dort keinen Tag gibt. */
function stepPracticeDaySheetAnimated(step, opts = {}) {
  const host = document.getElementById("spacePracticeDaySheet");
  if (!host || !canStepPracticeDay(step)) return false;
  const { maxKey } = getPracticeDayRangeBounds();
  const next = shiftPracticeDayKey(_practiceDaySheetKey || maxKey, step);
  _practiceDaySheetKey = next;
  const token = ++_practiceDaySlideToken;
  const finish = () => {
    if (typeof opts.afterRender === "function") opts.afterRender();
  };
  const body = host.querySelector("[data-day-body]");
  if (!body || isPracticeDayMotionReduced()) {
    renderPracticeDaySheet(next);
    finish();
    return true;
  }
  const width = host.clientWidth || 320;
  // Vorblättern schiebt den alten Tag zur Seite des „Zurück“-Knopfs hinaus
  const outSign = (step > 0) !== isPracticeDayRtl() ? -1 : 1;
  body.style.transition = `transform ${PRACTICE_DAY_SLIDE_OUT_MS}ms ease-in, opacity ${PRACTICE_DAY_SLIDE_OUT_MS}ms ease-in`;
  body.style.transform = `translateX(${outSign * width}px)`;
  body.style.opacity = "0";
  window.setTimeout(() => {
    if (token !== _practiceDaySlideToken) return;
    renderPracticeDaySheet(next);
    const fresh = host.querySelector("[data-day-body]");
    if (fresh) {
      fresh.style.transition = "none";
      fresh.style.transform = `translateX(${-outSign * Math.round(width * 0.35)}px)`;
      fresh.style.opacity = "0";
      void fresh.offsetWidth;
      fresh.style.transition = `transform ${PRACTICE_DAY_SLIDE_IN_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${PRACTICE_DAY_SLIDE_IN_MS}ms ease-out`;
      fresh.style.transform = "";
      fresh.style.opacity = "";
      window.setTimeout(() => {
        if (token === _practiceDaySlideToken) fresh.style.transition = "";
      }, PRACTICE_DAY_SLIDE_IN_MS + 20);
    }
    finish();
  }, PRACTICE_DAY_SLIDE_OUT_MS);
  return true;
}

function bindPracticeDaySheetSwipe(host) {
  if (!host || host.dataset.daySwipeBound === "1") return;
  host.dataset.daySwipeBound = "1";
  let drag = null;

  const springBack = (body) => {
    if (!body) return;
    body.style.transition = isPracticeDayMotionReduced() ? "none" : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)";
    body.style.transform = "";
  };

  host.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || !e.isPrimary) return;
    if (e.target?.closest?.("[data-day-step]")) return;
    const body = host.querySelector("[data-day-body]");
    if (!body) return;
    const vw = window.innerWidth || document.documentElement?.clientWidth || 390;
    if (e.clientX < PRACTICE_DAY_SWIPE_EDGE_PX || e.clientX > vw - PRACTICE_DAY_SWIPE_EDGE_PX) return;
    drag = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastT: e.timeStamp,
      vx: 0,
      engaged: false,
      body,
      width: host.clientWidth || 320
    };
  });

  host.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.engaged) {
      if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
        drag = null; // senkrecht: normales Scrollen
        return;
      }
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      drag.engaged = true;
      _practiceDaySlideToken++; // laufende Blätter-Animation abbrechen
      try { host.setPointerCapture(e.pointerId); } catch (_) {}
      drag.body.style.transition = "none";
      drag.body.style.opacity = "";
    }
    const dt = Math.max(1, e.timeStamp - drag.lastT);
    drag.vx = 0.7 * ((e.clientX - drag.lastX) / dt) + 0.3 * drag.vx;
    drag.lastX = e.clientX;
    drag.lastT = e.timeStamp;
    // Am Rand des Zeitraums nur gedämpft mitziehen
    const shown = canStepPracticeDay(getPracticeDayStepForSwipe(dx)) ? dx : dx * 0.28;
    drag.body.style.transform = `translateX(${shown}px)`;
  });

  const endDrag = (e, cancelled) => {
    if (!drag || e.pointerId !== drag.id) return;
    const cur = drag;
    drag = null;
    if (!cur.engaged) return;
    _practiceDaySwipeSuppressClickUntil = Date.now() + 350;
    const dx = e.clientX - cur.startX;
    const far = Math.abs(dx) > cur.width * PRACTICE_DAY_SWIPE_MIN_FRACTION;
    const fast = Math.abs(cur.vx) > PRACTICE_DAY_SWIPE_MIN_VELOCITY && Math.sign(cur.vx) === Math.sign(dx);
    if (!cancelled && (far || fast) && stepPracticeDaySheetAnimated(getPracticeDayStepForSwipe(dx))) return;
    springBack(cur.body);
  };
  host.addEventListener("pointerup", (e) => endDrag(e, false));
  host.addEventListener("pointercancel", (e) => endDrag(e, true));

  // Nach einem Wisch keinen versehentlichen Tipp auf eine Zeile auslösen
  host.addEventListener("click", (e) => {
    if (Date.now() < _practiceDaySwipeSuppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
}

function renderPracticeDaySheet(dayKeyOverride = null) {
  const host = document.getElementById("spacePracticeDaySheet");
  if (!host) return;
  const now = new Date();
  const { minKey, maxKey } = getPracticeDayRangeBounds(now);
  let key = dayKeyOverride || _practiceDaySheetKey || maxKey;
  if (!parsePracticeDayKey(key)) key = maxKey;
  if (key < minKey) key = minKey;
  if (key > maxKey) key = maxKey;
  _practiceDaySheetKey = key;

  const dateObj = parsePracticeDayKey(key) || now;
  const isToday = key === maxKey;
  const dateLabel = formatPracticeCalendarDate(dateObj, { weekday: "long", day: "numeric", month: "long" });
  const canPrev = key > minKey;
  const canNext = key < maxKey;

  const stats = state?.profile?.achievements?.stats || {};
  const daysSet = new Set(Array.isArray(stats.practiceDays) ? stats.practiceDays : []);
  const dayCount = Number(stats.practiceDayCounts?.[key]) || 0;
  const log = stats.practiceDayLog && typeof stats.practiceDayLog === "object" ? stats.practiceDayLog[key] : null;
  const rawModes = log && log.modes && typeof log.modes === "object" ? log.modes : {};

  // Prüfungen dieses Tages (neueste zuerst)
  const history = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  const dayExams = history
    .filter(e => e && e.completedAt && getLocalDateKey(e.completedAt) === key)
    .sort((a, b) => (Number(b.completedAt) || 0) - (Number(a.completedAt) || 0));

  // Freigeschaltete Meilensteine dieses Tages
  const unlockedMap = state?.profile?.achievements?.unlocked || {};
  const dayAchievements = Object.entries(unlockedMap)
    .filter(([, ts]) => Number.isFinite(Number(ts)) && getLocalDateKey(Number(ts)) === key)
    .map(([id]) => (typeof getLocalizedAchievementCopy === "function" ? getLocalizedAchievementCopy(id).title : id))
    .filter(Boolean);

  const warmups = Number(log?.warmups) || 0;
  const dailyRoundDone = Boolean(log?.dailyRound);

  // Geübte Modi nach Kategorie gruppieren
  const byCategory = new Map();
  let logSolvedTotal = 0;
  let logFirstTryTotal = 0;
  for (const [loggedMode, pair] of Object.entries(rawModes)) {
    if (!Array.isArray(pair)) continue;
    const solved = Number(pair[0]) || 0;
    const firstTry = Math.min(solved, Number(pair[1]) || 0);
    if (solved < 1) continue;
    logSolvedTotal += solved;
    logFirstTryTotal += firstTry;
    const modeKey = PRACTICE_DAY_MODE_ALIASES[loggedMode] || loggedMode;
    const catKey = MODE_CATEGORY_MAP[modeKey];
    // Unbekannte Übung (z. B. aus der Sicherung einer neueren Version): zählt mit, bekommt aber keinen falschen Bereich
    if (!catKey) continue;
    let group = byCategory.get(catKey);
    if (!group) {
      group = { catKey, solved: 0, firstTry: 0, modes: [] };
      byCategory.set(catKey, group);
    }
    group.solved += solved;
    group.firstTry += firstTry;
    const known = group.modes.find(m => m.modeKey === modeKey);
    if (known) known.solved += solved;
    else group.modes.push({ modeKey, solved });
  }
  const categoryRows = [...byCategory.values()].sort((a, b) => b.solved - a.solved);

  const examQuestionTotal = dayExams.reduce((s, e) => s + (Number(e.totalQuestions) || 0), 0);
  const totalTasks = Math.max(dayCount, logSolvedTotal + examQuestionTotal);
  const practiced = daysSet.has(key) || totalTasks > 0 || dayExams.length > 0 || warmups > 0 || dailyRoundDone;
  // „Heute nur hören“: Übezeit ohne Aufgaben. Ein eigenes Profilfeld braucht es dafür nicht
  const listenedOnly = daysSet.has(key) && Number(stats.practiceDaySeconds?.[key]) > 0
    && totalTasks === 0 && dayExams.length === 0 && warmups === 0 && !dailyRoundDone;

  const pctClsOf = (p) => (p >= 80 ? "is-ok" : (p >= 50 ? "is-mid" : "is-low"));
  const chevSvg = (dir) => `<svg class="practice-day-chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${dir < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"}"/></svg>`;
  const checkSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.6l4.6 4.6L19 7.5"/></svg>`;
  const musicSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;
  const starSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.4l2.55 5.18 5.72.83-4.14 4.03.98 5.7L12 16.45l-5.11 2.69.98-5.7-4.14-4.03 5.72-.83L12 3.4Z"/></svg>`;
  const leafSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 4.8C13.4 4.8 7 8.4 6.2 15.2c-.2 1.7.7 3.1 2.4 3.2 6.8.3 10.9-5.8 10.9-13.6Z" fill="currentColor" fill-opacity="0.16"/><path d="M5.5 19.5c2.4-2.8 5.6-5.7 9.6-8.2"/></svg>`;
  const infoSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>`;

  const stepperHtml = `
    <div class="practice-day-stepper">
      <button type="button" class="practice-day-step-btn" data-day-step="-1" ${canPrev ? "" : "disabled"} aria-label="${escapeHtml(tr("Vorheriger Tag", "Previous day"))}">${chevSvg(-1)}</button>
      <div class="practice-day-step-date">
        <span>${escapeHtml(dateLabel)}</span>
        ${isToday ? `<span class="practice-day-pill t-sage">${escapeHtml(tr("Heute", "Today"))}</span>` : ""}
      </div>
      <button type="button" class="practice-day-step-btn" data-day-step="1" ${canNext ? "" : "disabled"} aria-label="${escapeHtml(tr("Nächster Tag", "Next day"))}">${chevSvg(1)}</button>
    </div>
  `;

  const examsSectionHtml = dayExams.length > 0
    ? `
      <section class="practice-day-section">
        <div class="exam-sec-head">
          <h4 class="exam-sec-title">${escapeHtml(dayExams.length === 1
            ? tr("Prüfung an diesem Tag", "Exam on this day")
            : tf("Prüfungen an diesem Tag ({n})", "Exams on this day ({n})", { n: dayExams.length }))}</h4>
        </div>
        <div class="exam-card-group">
          ${dayExams.map(entry => {
            const tile = typeof getAccountCategoryTileHtml === "function" ? getAccountCategoryTileHtml(entry.categoryKey) : "";
            const timeStr = formatPracticeCalendarDate(new Date(Number(entry.completedAt) || Date.now()), { hour: "2-digit", minute: "2-digit" });
            const durStr = typeof formatExamDuration === "function" ? formatExamDuration(entry.durationSec) : "";
            const pctCls = getExamPercentClass(entry.percent);
            return `
              <button type="button" class="practice-day-row" data-day-open-exam="${escapeHtml(entry.id)}">
                ${tile}
                <span class="practice-day-row-body">
                  <span class="practice-day-row-title">${escapeHtml(getExamEntryTitle(entry))}</span>
                  <span class="practice-day-row-sub">${escapeHtml(`${timeStr} · ${entry.totalQuestions} ${tr("Fragen", "Questions")}${durStr ? ` · ${durStr}` : ""}`)}</span>
                </span>
                <span class="practice-day-row-stat">
                  <b class="${pctCls}">${escapeHtml(`${entry.percent} %`)}</b>
                </span>
                ${chevSvg(1)}
              </button>
            `;
          }).join("")}
        </div>
      </section>
    `
    : "";

  const highlights = [];
  if (dailyRoundDone) {
    highlights.push(`<span class="practice-day-pill t-sage">${checkSvg}<span>${escapeHtml(tr("Tagesrunde geschafft", "Daily round done"))}</span></span>`);
  }
  if (warmups > 0) {
    highlights.push(`<span class="practice-day-pill t-lilac">${musicSvg}<span>${escapeHtml(tf("{n}× Einsingen", "{n}× Warm-up", { n: warmups }))}</span></span>`);
  }
  if (listenedOnly) {
    highlights.push(`<span class="practice-day-pill t-lilac">${musicSvg}<span>${escapeHtml(tr("Musik gehört", "Listened to music"))}</span></span>`);
  }
  dayAchievements.slice(0, 3).forEach(title => {
    highlights.push(`<span class="practice-day-pill t-peach">${starSvg}<span>${escapeHtml(tf("Meilenstein: {title}", "Milestone: {title}", { title }))}</span></span>`);
  });
  const highlightsHtml = highlights.length > 0
    ? `<div class="practice-day-highlights">${highlights.join("")}</div>`
    : "";

  let bodyHtml = "";
  if (!practiced) {
    const canStartDaily = isToday && typeof openDailyRoundStart === "function" && state?.profile?.hasPracticed !== false;
    bodyHtml = `
      <div class="practice-day-info-card">
        <span class="exam-row-tile t-sage" aria-hidden="true">${leafSvg}</span>
        <div class="practice-day-row-body">
          <span class="practice-day-row-title">${escapeHtml(tr("Kein Eintrag", "No entry"))}</span>
          <span class="practice-day-row-sub">${escapeHtml(tr(
            "Für diesen Tag ist keine Übung gespeichert. Pausentage gehören zum Gehörtraining dazu.",
            "No practice is saved for this day. Rest days are a welcome part of ear training."
          ))}</span>
        </div>
      </div>
      ${canStartDaily ? `
        <button type="button" class="practice-day-cta-btn" data-day-start-daily="1">
          ${escapeHtml(tr("Tagesrunde starten", "Start daily round"))}
        </button>
      ` : ""}
    `;
  } else {
    const hasDetailedLog = logSolvedTotal > 0;
    const firstTryPct = hasDetailedLog ? Math.round((logFirstTryTotal / logSolvedTotal) * 100) : null;
    const areaCount = categoryRows.length > 0
      ? categoryRows.length
      : new Set(dayExams.map(e => e.categoryKey).filter(Boolean)).size;
    const thirdVal = areaCount > 0 ? String(areaCount) : String(dayExams.length);
    const thirdLbl = areaCount > 0
      ? (areaCount === 1 ? tr("Bereich", "Area") : tr("Bereiche", "Areas"))
      : tr("Prüfungen", "Exams");

    const metricsHtml = listenedOnly ? "" : `
      <div class="exam-metrics-strip practice-day-metrics">
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(String(totalTasks))}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Aufgaben", "Tasks"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val ${firstTryPct !== null ? pctClsOf(firstTryPct) : "is-muted"}">${escapeHtml(firstTryPct !== null ? `${firstTryPct} %` : "–")}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Auf Anhieb", "First try"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(thirdVal)}</span>
          <span class="exam-metric-lbl">${escapeHtml(thirdLbl)}</span>
        </div>
      </div>
    `;

    const catsSectionHtml = categoryRows.length > 0
      ? `
        <section class="practice-day-section">
          <div class="exam-sec-head">
            <h4 class="exam-sec-title">${escapeHtml(tr("Geübte Bereiche", "Practiced areas"))}</h4>
          </div>
          <div class="exam-card-group">
            ${categoryRows.map(group => {
              const pct = Math.round((group.firstTry / Math.max(1, group.solved)) * 100);
              const modeNames = group.modes
                .sort((a, b) => b.solved - a.solved)
                .map(m => getLocalizedExamModeName(m.modeKey))
                .join(" · ");
              const tile = typeof getAccountCategoryTileHtml === "function" ? getAccountCategoryTileHtml(group.catKey) : "";
              const canOpen = canOpenPracticeDayCategory(group.catKey);
              return `
                ${canOpen ? `<button type="button" class="practice-day-row" data-day-open-cat="${escapeHtml(group.catKey)}">` : `<div class="practice-day-row is-static">`}
                  ${tile}
                  <span class="practice-day-row-body">
                    <span class="practice-day-row-title">${escapeHtml(getCategoryTitle(group.catKey))}</span>
                    <span class="practice-day-row-sub">${escapeHtml(modeNames)}</span>
                  </span>
                  <span class="practice-day-row-stat">
                    <b class="${pctClsOf(pct)}">${escapeHtml(`${pct} %`)}</b>
                    <small>${escapeHtml(tf("{n} Aufg.", "{n} tasks", { n: group.solved }))}</small>
                  </span>
                  ${canOpen ? `${chevSvg(1)}</button>` : "</div>"}
              `;
            }).join("")}
          </div>
        </section>
      `
      : "";

    const legacyNoticeHtml = (!hasDetailedLog && dayExams.length === 0 && warmups === 0 && !dailyRoundDone && !listenedOnly)
      ? `
        <div class="practice-day-info-card">
          <span class="exam-row-tile t-grey" aria-hidden="true">${infoSvg}</span>
          <div class="practice-day-row-body">
            <span class="practice-day-row-title">${escapeHtml(tr("Älterer Übungstag", "Earlier practice day"))}</span>
            <span class="practice-day-row-sub">${escapeHtml(tr(
              "Bereiche und Trefferquote sind für diesen Tag nicht gespeichert.",
              "Areas and first-try accuracy are not saved for this day."
            ))}</span>
          </div>
        </div>
      `
      : "";

    bodyHtml = `
      ${metricsHtml}
      ${highlightsHtml}
      ${catsSectionHtml}
      ${examsSectionHtml}
      ${legacyNoticeHtml}
    `;
  }

  host.innerHTML = `${stepperHtml}<div class="practice-day-body" data-day-body>${bodyHtml}</div>`;
  bindPracticeDaySheetSwipe(host);

  host.querySelectorAll("[data-day-step]").forEach(btn => {
    btn.addEventListener("click", () => {
      const dir = btn.dataset.dayStep;
      stepPracticeDaySheetAnimated(Number(dir) || 0, {
        afterRender: () => host.querySelector(`[data-day-step="${dir}"]:not([disabled])`)?.focus()
      });
    });
  });

  host.querySelectorAll("[data-day-open-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.dayOpenCat;
      if (typeof dismissAccountSheetForNavigation === "function") dismissAccountSheetForNavigation();
      if (typeof openCategoryPage === "function" && cat) openCategoryPage(cat);
    });
  });

  host.querySelectorAll("[data-day-open-exam]").forEach(btn => {
    btn.addEventListener("click", () => {
      const examId = btn.dataset.dayOpenExam;
      if (typeof dismissAccountSheetForNavigation === "function") dismissAccountSheetForNavigation();
      if (typeof openExamResultView === "function" && examId) {
        openExamResultView(examId, { returnView: "space" });
      }
    });
  });

  host.querySelector("[data-day-start-daily]")?.addEventListener("click", () => {
    if (typeof dismissAccountSheetForNavigation === "function") dismissAccountSheetForNavigation();
    if (typeof openDailyRoundStart === "function") openDailyRoundStart();
  });
}

function renderSpaceTrickyList() {
  const wrap = document.getElementById("spaceTrickyWrap");
  const list = document.getElementById("spaceTrickyList");
  if (!wrap || !list) return;
  const spots = isProgressHintsEnabled() ? getTrickySpots(3) : [];
  wrap.classList.toggle("hidden", !spots.length);
  if (!spots.length) {
    list.innerHTML = "";
    return;
  }
  const action = tr("Vergleichen", "Compare");
  const drillHint = tf("Vergleich mit {n} Aufgaben", "Comparison with {n} tasks", { n: FOCUS_DRILL_TASKS });
  list.innerHTML = spots.map((spot, idx) => {
    const labels = getTrickySpotLabels(spot);
    if (!labels) return "";
    const pair = getTrickySpotPairText(labels);
    return `
      <li>
        <button type="button" class="account-row account-tricky-row" data-tricky-idx="${idx}" aria-label="${escapeHtml(`${action}: ${pair}`)}">
          <span class="account-row-tile tile-peach" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h12l-3-3M17 17H5l3 3"/></svg></span>
          <span class="account-row-text">
            <span class="account-row-title">${escapeHtml(pair)}</span>
            <span class="account-row-sub">${escapeHtml(`${labels.exercise} · ${drillHint}`)}</span>
          </span>
          <svg class="account-row-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </li>`;
  }).join("");
  list.querySelectorAll("[data-tricky-idx]").forEach(btn => {
    btn.addEventListener("click", () => openTrickySpot(spots[Number(btn.dataset.trickyIdx)]));
  });
}

function renderSpaceOverviewCard() {
  if (!document.getElementById("spaceOverviewCard") || !state?.profile) return;
  // Ohne Übungsstatistik bleibt nur, was früher gespeichert wurde. Ein leerer Kalender sähe aus wie „nie geübt“
  const statsOn = isPracticeStatsEnabled();
  const showCalendar = statsOn || hasStoredPracticeStats();
  document.getElementById("spacePracticeCalendar")?.classList.toggle("hidden", !showCalendar);
  document.getElementById("spaceCalendarTapHint")?.classList.toggle("hidden", !showCalendar);
  document.getElementById("spaceWeeklyGoalWrap")?.classList.toggle("hidden", !statsOn);
  document.getElementById("spacePracticeStatsBtn")?.classList.toggle("hidden", statsOn);
  if (showCalendar) renderPracticeCalendar();
  renderSpaceWeeklyGoal();
  if (typeof renderSpaceHearingComparison === "function") renderSpaceHearingComparison();
  renderSpaceTrickyList();
}

// ---------- Flexibles Wochenziel (Phase 1, Schritt 7a) ----------
/** 0 = kein Wochenziel. Ohne Übungsstatistik pausiert es, die Einstellung im Profil bleibt. */
function getWeeklyGoalDays() {
  if (!isPracticeStatsEnabled()) return 0;
  const raw = state?.profile?.weeklyGoalDays;
  return typeof sanitizeWeeklyGoalDays === "function" ? sanitizeWeeklyGoalDays(raw) : 0;
}

/**
 * Zählt die Übungstage in der aktuellen Kalenderwoche (Wochenstart nach App-Sprache).
 * Für Tests lassen sich Datum, Übungstage-Liste und Wochenstart direkt übergeben.
 */
function getCurrentWeekPracticeStats(nowDate = new Date(), practiceDaysInput = null, firstWeekdayOverride = null) {
  const ref = nowDate instanceof Date && !Number.isNaN(nowDate.getTime()) ? nowDate : new Date();
  const rawDays = Array.isArray(practiceDaysInput)
    ? practiceDaysInput
    : (Array.isArray(state?.profile?.achievements?.stats?.practiceDays) ? state.profile.achievements.stats.practiceDays : []);
  const daySet = new Set(rawDays);
  const todayKey = getLocalDateKey(ref.getTime());
  const firstWeekday = (typeof firstWeekdayOverride === "number" && firstWeekdayOverride >= 0 && firstWeekdayOverride <= 6)
    ? firstWeekdayOverride
    : getPracticeCalendarFirstWeekday(getPracticeCalendarLocale());
  const offset = (ref.getDay() - firstWeekday + 7) % 7;

  let practicedCount = 0;
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - offset + i);
    const key = getLocalDateKey(date.getTime());
    const practiced = daySet.has(key);
    if (practiced) practicedCount += 1;
    return {
      date,
      key,
      practiced,
      isToday: key === todayKey,
      isFuture: key > todayKey
    };
  });
  return { firstWeekday, practicedCount, days, todayKey };
}

function setWeeklyGoalDays(days) {
  if (!state?.profile) return;
  const next = typeof sanitizeWeeklyGoalDays === "function" ? sanitizeWeeklyGoalDays(days) : 0;
  state.profile.weeklyGoalDays = next;
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  renderSpaceWeeklyGoal();
  if (typeof renderHomeDailyRoundRow === "function") renderHomeDailyRoundRow();
  if (typeof renderDailyRoundWeekStrip === "function") renderDailyRoundWeekStrip();
}

function renderSpaceWeeklyGoal() {
  const wrap = document.getElementById("spaceWeeklyGoalWrap");
  if (!wrap) return;
  const goal = getWeeklyGoalDays();
  const progressEl = document.getElementById("spaceWeeklyGoalProgress");
  const statusEl = document.getElementById("spaceWeeklyGoalStatus");
  const badgeEl = document.getElementById("spaceWeeklyGoalBadge");
  const dotsEl = document.getElementById("spaceWeeklyGoalDots");

  const subEl = document.getElementById("spaceWeeklyGoalSub");
  if (goal > 0) {
    const week = getCurrentWeekPracticeStats();
    const reached = week.practicedCount >= goal;
    if (subEl) subEl.classList.add("hidden");
    if (progressEl) {
      progressEl.classList.remove("hidden");
      progressEl.classList.toggle("is-reached", reached);
    }
    if (statusEl) {
      statusEl.classList.remove("hidden");
      statusEl.textContent = tf("Diese Woche: {done} von {goal} Tagen", "This week: {done} of {goal} days", {
        done: week.practicedCount,
        goal
      });
    }
    if (badgeEl) {
      badgeEl.textContent = reached ? tr("Wochenziel erreicht ✓", "Weekly goal reached ✓") : "";
      badgeEl.classList.toggle("hidden", !reached);
    }
    if (dotsEl) {
      // Sieben Balken für die laufende Woche: geübte Tage gefüllt, heute markiert
      dotsEl.innerHTML = week.days.map(day =>
        `<span class="weekly-goal-day${day.practiced ? " is-done" : ""}${day.isToday ? " is-today" : ""}"></span>`
      ).join("");
    }
  } else {
    if (subEl) subEl.classList.remove("hidden");
    if (progressEl) {
      progressEl.classList.add("hidden");
      progressEl.classList.remove("is-reached");
    }
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.classList.add("hidden");
    }
    if (badgeEl) {
      badgeEl.textContent = "";
      badgeEl.classList.add("hidden");
    }
    if (dotsEl) dotsEl.innerHTML = "";
  }

  wrap.querySelectorAll("[data-weekly-goal]").forEach(btn => {
    const val = Number(btn.dataset.weeklyGoal) || 0;
    const active = val === goal;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
    if (val > 0) {
      btn.setAttribute("aria-label", tf("{n} Tage pro Woche", "{n} days per week", { n: val }));
    }
  });
}

// ---------- Einstellung „Fortschrittshinweise“ ----------
function syncProgressHintsSettingsUI() {
  const enabled = isProgressHintsEnabled();
  document.querySelectorAll("[data-progress-hints]").forEach(btn => {
    const active = (btn.dataset.progressHints === "on") === enabled;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-progress-hints-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(enabled));
  });
}

function setProgressHintsEnabled(enabled) {
  if (!state?.profile) return;
  state.profile.showProgressHints = Boolean(enabled);
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  syncProgressHintsSettingsUI();
  refreshHomeStaff();
  renderHomeTrickyHint();
  renderSpaceTrickyList();
  renderStageStreakUI();
  if (typeof renderHomeDailyRoundRow === "function") renderHomeDailyRoundRow();
  if (typeof refreshCategoryNodeProgress === "function") refreshCategoryNodeProgress();
}

function initPracticeInsights() {
  document.querySelectorAll("[data-progress-hints]").forEach(btn => {
    if (btn.dataset.progressHintsBound === "1") return;
    btn.dataset.progressHintsBound = "1";
    btn.addEventListener("click", () => setProgressHintsEnabled(btn.dataset.progressHints === "on"));
  });
  document.querySelectorAll("[data-progress-hints-switch]").forEach(btn => {
    if (btn.dataset.progressHintsBound === "1") return;
    btn.dataset.progressHintsBound = "1";
    btn.addEventListener("click", () => setProgressHintsEnabled(!isProgressHintsEnabled()));
  });
  document.querySelectorAll("[data-weekly-goal]").forEach(btn => {
    if (btn.dataset.weeklyGoalBound === "1") return;
    btn.dataset.weeklyGoalBound = "1";
    btn.addEventListener("click", () => setWeeklyGoalDays(Number(btn.dataset.weeklyGoal) || 0));
  });
  const homeBtn = document.getElementById("homeTrickyHint");
  if (homeBtn && homeBtn.dataset.trickyBound !== "1") {
    homeBtn.dataset.trickyBound = "1";
    homeBtn.addEventListener("click", () => {
      if (homeBtn._trickySpot) openTrickySpot(homeBtn._trickySpot);
    });
  }
  syncProgressHintsSettingsUI();
  renderHomeTrickyHint();
}
