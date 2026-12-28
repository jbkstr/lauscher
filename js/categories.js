/**
 * Lauscher • Kategorie-Übersichten (#viewCategory) & Kategorie-Hilfeseiten (#viewCategoryHelp)
 */

/**
 * Baut die Auswahl-Unterseite (#viewCategory) für den gewählten Übungstyp auf
 */
// Einsteiger-Übungen (zentral gepflegt): Schlüssel siehe getExerciseNodeKey()
"use strict";

const BEGINNER_EXERCISES = new Set([
  "cadence:1:last",
  "interval-melodic:1",
  "interval-melodic-down:1",
  "interval-harmonic:1",
  "interval-drone:1",
  "interval-melodic:6",
  "interval-melodic-down:6",
  "interval-harmonic:6",
  "interval-drone:6",
  `chord-arp-up:${CHORD_ENTRY_LEVEL}`,
  `chord-arp-down:${CHORD_ENTRY_LEVEL}`,
  `interval-chords:${CHORD_ENTRY_LEVEL}`,
  "melody:do-fa:fixed:single",
  "solfege:1",
  "solfege:2",
  "solfege:9",
  "rhythm-meter:1",
  "rhythm-dictation:1",
  "rhythm-tap:1",
  "notation-treble:1"
]);

function getExerciseNodeKey(btn) {
  const d = btn?.dataset || {};
  if (d.launchCadence) return `${d.cadenceTonality === "minor" ? "cadence-minor" : "cadence"}:${d.launchCadence}:${d.cadencePos}`;
  if (d.launchCadenceEnding) return `${d.cadenceTonality === "minor" ? "cadence-endings-minor" : "cadence-endings"}:${d.launchCadenceEnding}`;
  if (d.launchInt) return `${d.launchInt}:${d.intLvl}`;
  if (d.launchInton) return `intonation:${d.launchInton}`;
  if (d.launchChord) return `${d.launchChord}:${d.chordLvl}`;
  if (d.launchPhrase) return d.launchPhrase + ":" + d.phraseLevel;
  if (d.launchMelody) return `melody:${d.launchMelody}:${d.melodyKey}:${d.melodyOctave}`;
  if (d.launchSolfege) return `solfege:${d.launchSolfege}`;
  if (d.launchSingInt) return `sing-interval:${d.launchSingInt}`;
  if (d.launchMidiInt) return `midi-interval:${d.launchMidiInt}`;
  if (d.launchSingDegree) return `sing-degree:${d.launchSingDegree}`;
  if (d.launchAural) return d.launchAural + ":" + d.levelNum;
  if (d.launchSingMelody) return `sing-melody:${d.launchSingMelody}`;
  if (d.launchVoiceListening) return `voice-listening:${d.launchVoiceListening}`;
  if (d.launchJazzPhrases) return `jazz-phrases:${d.launchJazzPhrases}`;
  if (d.launchJazzProgression) return `jazz-progressions:${d.launchJazzProgression}`;
  if (d.launchCadenceDictation) return `cadence-dictation:${d.launchCadenceDictation}`;
  if (d.launchRhythm) return `${d.launchRhythm}${d.rhythmRead === "1" ? "-read" : ""}:${d.rhythmLvl}`;
  if (d.launchProd) return `${d.launchProd}:${d.prodLvl}`;
  if (d.launchModes) return `${d.launchModes}:${d.modesLvl}`;
  if (d.launchNotationKey) return getNotationProgressNodeKey(d.notationMode, d.notationLvl, d.notationKeymodeLaunch);
  if (d.launchNotation) return getNotationProgressNodeKey(d.launchNotation, d.notationLvl, d.notationKeygroup);
  return null;
}

// Notenlesen: Fortschritt je Tonart-Gruppe. Einzeltonarten zählen zu ihrer Gruppe (z. B. D-Dur → „leicht“),
// ohne Generalvorzeichen bleibt der bisherige Schlüssel (z. B. „notation-treble:2“). Symbole kennen keine Tonart.
function getNotationKeyProgressGroup(keyMode) {
  const safe = typeof normalizeNotationKeyMode === "function" ? normalizeNotationKeyMode(keyMode) : String(keyMode || "none");
  if (safe === "none") return "none";
  if (typeof isNotationKeyPoolMode === "function" && isNotationKeyPoolMode(safe)) return safe;
  const pools = typeof NOTATION_KEY_POOLS === "object" ? NOTATION_KEY_POOLS : {};
  return ["easy", "medium", "hard"].find(group => pools[group]?.includes(safe)) || "all";
}

function getNotationProgressNodeKey(mode, level, keyMode) {
  if (!mode || level == null) return null;
  const group = !isNotationStaffMode(mode) ? "none" : getNotationKeyProgressGroup(keyMode);
  return group === "none" ? `${mode}:${level}` : `${mode}:${level}:${group}`;
}

// ---------- STAND PRO STUFE (profile.levelStats, Format & Prüfung in js/catalogs.js) ----------
// Fortschritts-Schlüssel einer Stufe: wie getExerciseNodeKey, bei Melodien zusätzlich mit Stil
// (gleichmäßig / rhythmisch / Diktat), da jeder Stil eigene Stufen-Knöpfe hat.
function getExerciseProgressNodeKey(btn) {
  const base = getExerciseNodeKey(btn);
  if (!base) return null;
  const style = btn?.dataset?.melodyStyle;
  return base.startsWith("melody:") && style ? `${base}:${style}` : base;
}

// Abgeleitet aus der zentralen EXERCISE_MODE_REGISTRY (js/catalogs.js)
const PRACTICE_NODE_LEVEL_SETTING = Object.fromEntries(
  Object.entries(EXERCISE_MODE_REGISTRY)
    .filter(([, spec]) => Boolean(spec.practiceNodeLevelKey))
    .map(([mode, spec]) => [mode, spec.practiceNodeLevelKey])
);

/**
 * Fortschritts-Schlüssel der gerade eingestellten Übung – muss zu getExerciseProgressNodeKey(btn) passen
 * (ein Logik-Test vergleicht beide). null für Übungen ohne eigenen Fortschritts-Schlüssel (eigene Intervall-Auswahl).
 * „… treffen“ und „Intervalle spielen“ zählen je Stufe, unabhängig von der Richtung. Notenlesen mit Generalvorzeichen zählt je Tonart-Gruppe (getNotationProgressNodeKey).
 */
function getPracticeNodeKeyFromSettings(s = state?.settings) {
  if (!s) return null;
  const mode = String(s.mode || "");
  if (mode === "cadence" || mode === "cadence-minor") {
    return `${mode}:${s.difficulty}:${s.cadencePos === "random" ? "random" : "last"}`;
  }
  if (mode === "melody") {
    return `melody:${s.melodyRange}:${s.melodyKeyMode}:${s.melodyOctaveMode}:${s.melodyStyle || "rhythmic"}`;
  }
  if (typeof isNotationMode === "function" && isNotationMode(mode)) {
    return getNotationProgressNodeKey(mode, getExerciseModeCurrentLevel(mode, s), s.notationKeyMode);
  }
  const levelKey = PRACTICE_NODE_LEVEL_SETTING[mode];
  if (!levelKey || s[levelKey] == null) return null;
  if (mode === "solfege") return `solfege:${s[levelKey]}`;
  const readSuffix = mode === "rhythm-tap" && s.rhythmTapReadMode ? "-read" : "";
  return `${mode}${readSuffix}:${s[levelKey]}`;
}

function getLevelStatsDay(nowMs = Date.now()) {
  return getLocalCalendarDayIndex(nowMs); // js/catalogs.js (gleiche Zählung auch in der Profil-Migration)
}

// Eine gelöste Übungsaufgabe für ihre Stufe zählen (firstTry: ohne Fehlversuch gelöst)
function recordPracticeNodeResult(firstTry, nodeKey = getPracticeNodeKeyFromSettings()) {
  if (!state?.profile || state.exam?.active || isPathCheckActive() || !nodeKey || !LEVEL_STATS_KEY_RE.test(nodeKey)) return;
  if (!state.profile.levelStats || typeof state.profile.levelStats !== "object" || Array.isArray(state.profile.levelStats)) {
    state.profile.levelStats = {};
  }
  const all = state.profile.levelStats;
  const prev = Array.isArray(all[nodeKey]) ? all[nodeKey] : null;
  const today = getLevelStatsDay();
  const solved = countUpToGoal(prev?.[0], LEVEL_STATS_COUNT_GOAL);
  const bits = (((prev?.[1] || 0) << 1) | (firstTry ? 1 : 0)) & LEVEL_STATS_WINDOW_MASK;
  const prevDays = prev ? (Number.isInteger(prev[3]) ? prev[3] : 1) : 0;
  const days = prev && prev[2] === today ? prevDays : countUpToGoal(prevDays, NODE_MASTERED_MIN_DAYS);
  const wasMastered = prev?.[4] === 1;
  const mastered = getNextNodeMasteredFlag(wasMastered, solved, bits, days);
  const refresh = getNextNodeRefreshState(wasMastered, mastered, prev ? prev.slice(5, 8) : null, bits, today);
  delete all[nodeKey]; // neu einfügen, damit die Reihenfolge „zuletzt geübt“ abbildet
  all[nodeKey] = [solved, bits, today, days, mastered ? 1 : 0, ...refresh];
  const keys = Object.keys(all);
  if (keys.length > LEVEL_STATS_MAX_ENTRIES) {
    // Niemals die gerade geübte Stufe verdrängen; sonst erst älteste unsichere, dann älteste sichere Stufen
    keys.filter(k => k !== nodeKey)
      .sort((a, b) => (all[a][4] - all[b][4]) || (all[a][2] - all[b][2]))
      .slice(0, keys.length - LEVEL_STATS_MAX_ENTRIES)
      .forEach(k => { delete all[k]; });
  }
  if (typeof scheduleReviewWeightsSave === "function") scheduleReviewWeightsSave();
  // Bühne oder Rückblick nennen den Wechsel (js/stage-moments.js)
  const change = getLevelChangeKind(wasMastered, mastered, prev?.[5] || 0, refresh[0]);
  const isOnStage = change ? noteLevelChange(nodeKey, change) : false;
  if (typeof noteLearningPathNodeResult === "function") noteLearningPathNodeResult(nodeKey, wasMastered, mastered, isOnStage);
  notePathCheckPractice(nodeKey);
}

/** Was die gerade gelöste Aufgabe am Stand ihrer Stufe geändert hat: neu sicher, Auffrischung bestanden, dauerhaft verfestigt */
function getLevelChangeKind(wasMastered, mastered, stageBefore, stageAfter) {
  if (!mastered) return null;
  if (!wasMastered) return "mastered";
  if (stageAfter <= stageBefore) return null;
  return stageAfter >= NODE_REFRESH_INTERVAL_DAYS.length ? "lasting" : "refreshed";
}

function countRecentFirstTry(solved, bits) {
  const recentTotal = Math.min(solved, LEVEL_STATS_WINDOW);
  let rest = bits & ((1 << recentTotal) - 1);
  let recentFirstTry = 0;
  while (rest) {
    recentFirstTry += rest & 1;
    rest >>>= 1;
  }
  return { recentTotal, recentFirstTry };
}

// Stand einer Stufe: gelöst gesamt, Anzahl der jüngsten Aufgaben (max. 20) und davon auf Anhieb richtig,
// Übungstage, ob die Stufe als sicher gilt und ihr Auffrisch-Plan
function getPracticeNodeStats(nodeKey) {
  const rec = nodeKey ? state?.profile?.levelStats?.[nodeKey] : null;
  if (!Array.isArray(rec)) return null;
  const { recentTotal, recentFirstTry } = countRecentFirstTry(rec[0], rec[1]);
  const mastered = rec[4] === 1;
  const refreshStage = mastered && Number.isInteger(rec[5]) ? rec[5] : 0;
  const refreshDueDay = mastered && Number.isInteger(rec[6]) ? rec[6] : 0;
  const refreshCheck = mastered && Number.isInteger(rec[7]) ? rec[7] : 0;
  const refreshDone = mastered && refreshStage >= NODE_REFRESH_INTERVAL_DAYS.length && refreshDueDay === 0;
  const today = getLevelStatsDay();
  return {
    solved: rec[0],
    recentTotal,
    recentFirstTry,
    lastDay: rec[2],
    days: Number.isInteger(rec[3]) ? rec[3] : 1,
    mastered,
    refreshStage,
    refreshDueDay,
    refreshCheck,
    refreshDone,
    needsRefresh: isNodeRefreshNeeded(mastered, refreshDueDay, refreshCheck, rec[2], today)
      && !isPracticeNodeSuperseded(nodeKey, state?.profile?.levelStats, today)
  };
}

// ---------- AUFFRISCHEN (Wiederholen mit wachsenden Abständen + Frontier-Prinzip) ----------
// Sichere Stufen kommen nach NODE_REFRESH_INTERVAL_DAYS (js/catalogs.js: 14 → 35 → 90 → 180 Tage) wieder
// dran und gelten nach bestandenem letztem Check als dauerhaft verfestigt (stage === length, due === 0).
// Ab dem Fällig-Tag zählen die nächsten NODE_REFRESH_CHECK_TASKS (3) gelösten Aufgaben als kurzer Check:
// mindestens NODE_REFRESH_CHECK_MIN_FIRST_TRY (2) auf Anhieb richtig → nächster, längerer Abstand; sonst eine
// Intervallstufe sanft zurück. Das Häkchen bleibt dabei – es verschwindet weiter nur nach der 75-%-Regel.
// Höhere Stufen derselben Reihe überdecken niedrigere (Frontier-Prinzip), sodass Grundlagen nicht mehr einzeln
// aufgefrischt werden müssen, sobald man darüber sicher oder aktiv unterwegs ist.
const NODE_REFRESH_CHECK_MIN_FIRST_TRY = 2;
const NODE_REFRESH_IDLE_DAYS = 14;
const NODE_REFRESH_NOTATION_KEY_ORDER = Object.freeze({ none: 0, easy: 1, medium: 2, hard: 3, all: 4 });
const NODE_REFRESH_INTERVAL_MODES = new Set([
  "interval-melodic",
  "interval-melodic-down",
  "interval-harmonic",
  "interval-drone"
]);

/** Prüft, ob higherKey den Stoff von lowerKey inhaltlich mit abdeckt (Frontier-Prinzip). */
function doesPracticeNodeCover(higherKey, lowerKey) {
  if (!higherKey || !lowerKey || higherKey === lowerKey) return false;
  const hParts = String(higherKey).split(":");
  const lParts = String(lowerKey).split(":");
  const mode = hParts[0];
  if (mode !== lParts[0]) return false;

  if (NODE_REFRESH_INTERVAL_MODES.has(mode)) {
    const h = parseInt(hParts[1], 10);
    const l = parseInt(lParts[1], 10);
    if (!Number.isInteger(h) || !Number.isInteger(l)) return false;
    if (h === 5) return l >= 1 && l <= 13 && l !== 5 && l !== 10;
    if (h === 4) return l >= 1 && l <= 3;
    if (h === 9) return l >= 6 && l <= 8;
    if (h === 13) return l === 11 || l === 12;
    if (h === 12) return l === 11;
    return false;
  }

  if (mode === "solfege") {
    const h = parseInt(hParts[1], 10);
    const l = parseInt(lParts[1], 10);
    if (!Number.isInteger(h) || !Number.isInteger(l)) return false;
    if (h >= 3 && h <= 8) return l === 1 || l === 2 || (l >= 3 && l < h);
    if (h >= 11 && h <= 16) return l === 9 || l === 10 || (l >= 11 && l < h);
    return false;
  }

  if (mode === "cadence" || mode === "cadence-minor") {
    const hLvl = parseInt(hParts[1], 10);
    const lLvl = parseInt(lParts[1], 10);
    const hPos = hParts[2] || "last";
    const lPos = lParts[2] || "last";
    if (!(hLvl >= 1 && hLvl <= 4 && lLvl >= 1 && lLvl <= 4)) return false;
    const posCovers = hPos === lPos || (hPos === "random" && lPos === "last");
    return hLvl >= lLvl && posCovers && (hLvl > lLvl || hPos !== lPos);
  }

  if (mode === "melody") {
    const [, hRange, hKey, hOct, hStyle = "rhythmic"] = hParts;
    const [, lRange, lKey, lOct, lStyle = "rhythmic"] = lParts;
    if (hStyle !== lStyle) return false;
    const rangeCovers = hRange === lRange
      || (hRange === "full" && (lRange === "do-fa" || lRange === "sol-do"))
      || (hRange === "long-major" && (lRange === "do-fa" || lRange === "sol-do" || lRange === "full"))
      || (hRange === "long-minor" && lRange === "harmonic-minor");
    if (!rangeCovers) return false;
    const keyRank = k => (k === "random" ? 2 : 1);
    const octRank = o => (o === "multi" ? 2 : 1);
    return keyRank(hKey) >= keyRank(lKey) && octRank(hOct) >= octRank(lOct);
  }

  if (mode.startsWith("notation-")) {
    const hLvl = parseInt(hParts[1], 10);
    const lLvl = parseInt(lParts[1], 10);
    if (!Number.isInteger(hLvl) || !Number.isInteger(lLvl)) return false;
    const hGrp = NODE_REFRESH_NOTATION_KEY_ORDER[hParts[2] || "none"];
    const lGrp = NODE_REFRESH_NOTATION_KEY_ORDER[lParts[2] || "none"];
    if (hGrp == null || lGrp == null) return false;
    return hLvl >= lLvl && hGrp >= lGrp && (hLvl > lLvl || hGrp > lGrp);
  }

  // „Nach Gehör“ übt andere Fähigkeiten als das Lesen und ersetzt dessen Auffrischung nicht
  if (mode === "tab-symbols" && hParts[1] === "3") return false;

  if (hParts.length === 2 && lParts.length === 2 && /^\d+$/.test(hParts[1]) && /^\d+$/.test(lParts[1])) {
    // Die Einstiegsstufe trägt eine angehängte Nummer, liegt aber vor Stufe 1
    if (isExerciseEntryLevel(mode, hParts[1])) return false;
    if (isExerciseEntryLevel(mode, lParts[1])) return true;
    return parseInt(hParts[1], 10) > parseInt(lParts[1], 10);
  }
  return false;
}

/**
 * Eine Stufe gilt als überdeckt, wenn eine inhaltlich höhere Stufe derselben Reihe bereits sicher ist
 * oder innerhalb der letzten NODE_REFRESH_IDLE_DAYS aktiv geübt wurde.
 */
function isPracticeNodeSuperseded(nodeKey, allStats = state?.profile?.levelStats, today = getLevelStatsDay()) {
  if (!nodeKey || !allStats || typeof allStats !== "object") return false;
  for (const otherKey of Object.keys(allStats)) {
    if (otherKey === nodeKey) continue;
    const rec = allStats[otherKey];
    if (!Array.isArray(rec) || !(rec[0] >= 1)) continue;
    if (!doesPracticeNodeCover(otherKey, nodeKey)) continue;
    const otherMastered = rec[4] === 1;
    const otherActive = Number.isInteger(rec[2]) && (today - rec[2]) < NODE_REFRESH_IDLE_DAYS;
    if (otherMastered || otherActive) return true;
  }
  return false;
}

/**
 * Ist die Einstiegsstufe schon überholt? Ja, sobald eine höhere Stufe derselben Übung sicher ist oder nur höhere
 * Stufen geübt sind. So schickt eine nachträglich ergänzte Einstiegsstufe niemanden zurück.
 */
function isEntryLevelOutgrown(nodeKey) {
  const higher = getHigherPracticeNodeStatuses(nodeKey);
  return higher.includes("mastered") || (getPracticeNodeStatus(nodeKey) === null && higher.includes("started"));
}

/** Stand aller geübten Stufen, die nodeKey inhaltlich mit abdecken */
function getHigherPracticeNodeStatuses(nodeKey) {
  return Object.keys(state?.profile?.levelStats || {})
    .filter(key => doesPracticeNodeCover(key, nodeKey))
    .map(getPracticeNodeStatus);
}

/** Neue Auffrisch-Felder [stufe, fällig-tag, check-aufgaben] nach einer gelösten Aufgabe (bits inkl. dieser) */
function getNextNodeRefreshState(wasMastered, mastered, prevRefresh, bits, today) {
  if (!mastered) return [0, 0, 0];
  const intervals = NODE_REFRESH_INTERVAL_DAYS;
  const doneStage = intervals.length;
  const prev = Array.isArray(prevRefresh) ? prevRefresh : [];
  const stage = Number.isInteger(prev[0]) ? prev[0] : 0;
  const due = Number.isInteger(prev[1]) ? prev[1] : 0;
  const check = Number.isInteger(prev[2]) ? prev[2] : 0;
  // Bereits dauerhaft verfestigt → bleibt ruhig erledigt
  if (wasMastered && stage >= doneStage && due === 0) return [doneStage, 0, 0];
  // Gerade sicher geworden (oder Eintrag ohne Plan): erster Abstand
  if (!wasMastered || !(due > 0)) return [0, today + intervals[0], 0];
  if (today < due) return [stage, due, 0];
  const done = check + 1;
  if (done < NODE_REFRESH_CHECK_TASKS) return [stage, due, done];
  const { recentFirstTry } = countRecentFirstTry(NODE_REFRESH_CHECK_TASKS, bits);
  if (recentFirstTry >= NODE_REFRESH_CHECK_MIN_FIRST_TRY) {
    if (stage >= intervals.length - 1) return [doneStage, 0, 0];
    const next = stage + 1;
    return [next, today + intervals[next], 0];
  }
  const back = Math.max(0, stage - 1);
  return [back, today + intervals[back], 0];
}

/** Fällig und länger nicht geübt (bzw. Check schon angefangen) → sanft erinnern */
function isNodeRefreshNeeded(mastered, dueDay, check, lastDay, today = getLevelStatsDay()) {
  if (!mastered || !(dueDay > 0) || today < dueDay) return false;
  return check > 0 || today - lastDay >= NODE_REFRESH_IDLE_DAYS;
}

/** Stufe ohne Druck aufs nächste Intervall verschieben („Später“-Knopf) */
function snoozePracticeNodeRefresh(nodeKey, today = getLevelStatsDay()) {
  const all = state?.profile?.levelStats;
  const rec = nodeKey && all ? all[nodeKey] : null;
  if (!Array.isArray(rec) || rec[4] !== 1) return false;
  const intervals = NODE_REFRESH_INTERVAL_DAYS;
  const doneStage = intervals.length;
  const stage = Number.isInteger(rec[5]) ? rec[5] : 0;
  if (stage >= doneStage && rec[6] === 0) return false;
  const safeStage = Math.max(0, Math.min(intervals.length - 1, stage));
  all[nodeKey] = [rec[0], rec[1], rec[2], rec[3], rec[4], safeStage, today + intervals[safeStage], 0];
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  else if (typeof scheduleReviewWeightsSave === "function") scheduleReviewWeightsSave();
  return true;
}

/**
 * Nach einer bestandenen Prüfung: sichere Übungsstufen, die in targetKeys liegen oder davon überdeckt werden,
 * gleich mit auffrischen (fällige rücken eine Stufe weiter, noch nicht fällige schieben ihren Termin nach hinten).
 */
function markPracticeNodesFresh(targetKeys, today = getLevelStatsDay()) {
  const all = state?.profile?.levelStats;
  if (!all || typeof all !== "object" || !Array.isArray(targetKeys) || !targetKeys.length) return 0;
  const uniqueTargets = [...new Set(targetKeys.filter(Boolean))];
  if (!uniqueTargets.length) return 0;
  const intervals = NODE_REFRESH_INTERVAL_DAYS;
  const doneStage = intervals.length;
  let updated = 0;
  for (const key of Object.keys(all)) {
    const rec = all[key];
    if (!Array.isArray(rec) || rec[4] !== 1) continue;
    const stage = Number.isInteger(rec[5]) ? rec[5] : 0;
    const due = Number.isInteger(rec[6]) ? rec[6] : 0;
    if (stage >= doneStage && due === 0) continue;
    const covered = uniqueTargets.some(target => target === key || doesPracticeNodeCover(target, key));
    if (!covered) continue;
    const safeStage = Math.max(0, Math.min(intervals.length - 1, stage));
    if (due > 0 && today >= due) {
      if (safeStage >= intervals.length - 1) {
        all[key] = [rec[0], rec[1], rec[2], rec[3], rec[4], doneStage, 0, 0];
      } else {
        const next = safeStage + 1;
        all[key] = [rec[0], rec[1], rec[2], rec[3], rec[4], next, today + intervals[next], 0];
      }
    } else {
      const nextDue = Math.max(due, today + intervals[safeStage]);
      all[key] = [rec[0], rec[1], rec[2], rec[3], rec[4], safeStage, nextDue, 0];
    }
    updated += 1;
  }
  return updated;
}

/** Alle Stufen, die gerade aufgefrischt werden wollen – am längsten überfällige zuerst */
function getPracticeNodesNeedingRefresh(filterFn = null) {
  const all = state?.profile?.levelStats;
  if (!all || typeof all !== "object") return [];
  const today = getLevelStatsDay();
  return Object.keys(all)
    .map(key => ({ nodeKey: key, stats: getPracticeNodeStats(key) }))
    .filter(item => item.stats?.needsRefresh && (!filterFn || filterFn(item.nodeKey)))
    .map(item => ({ ...item, overdueDays: today - item.stats.refreshDueDay }))
    .sort((a, b) => b.overdueDays - a.overdueDays || a.stats.lastDay - b.stats.lastDay);
}

// ---------- STUFEN-MARKER (angespielt / sicher) & „ALS NÄCHSTES“ ----------
// „Sicher“ wird erreicht mit mindestens NODE_MASTERED_MIN_SOLVED gelösten Aufgaben, an mindestens
// NODE_MASTERED_MIN_DAYS verschiedenen Tagen, und von den letzten LEVEL_STATS_WINDOW (20) mindestens
// NODE_MASTERED_MIN_FIRST_TRY auf Anhieb richtig (85 %). Es bleibt, bis die Quote unter
// NODE_MASTERED_KEEP_FIRST_TRY (75 %) fällt – ein schlechter Tag nimmt das Häkchen nicht gleich weg.
// Ausblendbar über „Fortschrittshinweise“.
const NODE_MASTERED_MIN_SOLVED = 20;
const NODE_MASTERED_MIN_DAYS = 2;
const NODE_MASTERED_MIN_FIRST_TRY = 17;
const NODE_MASTERED_KEEP_FIRST_TRY = 15;
const NODE_MASTERED_CHECK_SVG = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 12.5 10 17.5 19 7.5"/></svg>`;

/** Neuer Sicher-Merker nach einer gelösten Aufgabe (Erreichen streng, Verlieren erst bei echtem Rückschritt) */
function getNextNodeMasteredFlag(wasMastered, solved, bits, days) {
  const { recentTotal, recentFirstTry } = countRecentFirstTry(solved, bits);
  if (wasMastered) return recentTotal < LEVEL_STATS_WINDOW || recentFirstTry >= NODE_MASTERED_KEEP_FIRST_TRY;
  return solved >= NODE_MASTERED_MIN_SOLVED
    && days >= NODE_MASTERED_MIN_DAYS
    && recentTotal >= LEVEL_STATS_WINDOW
    && recentFirstTry >= NODE_MASTERED_MIN_FIRST_TRY;
}

/**
 * Weg einer geübten (noch nicht sicheren) Stufe bis zum Häkchen: Füllung des Rings in Prozent und ein kurzer
 * Text, was noch fehlt. „Noch mind. n“ ist eine Untergrenze: Im vollen 20er-Fenster ersetzt jede neue Aufgabe
 * die älteste. Ohne zweiten Übungstag bleibt der Ring knapp vor voll.
 */
function getNodeMasteryProgress(stats) {
  const solved = Math.max(0, stats?.solved || 0);
  const firstTry = Math.max(0, stats?.recentFirstTry || 0);
  const days = Math.max(1, stats?.days || 1);
  const remaining = Math.max(0, NODE_MASTERED_MIN_SOLVED - solved, NODE_MASTERED_MIN_FIRST_TRY - firstTry);
  let frac = Math.min(
    Math.min(solved, NODE_MASTERED_MIN_SOLVED) / NODE_MASTERED_MIN_SOLVED,
    Math.min(firstTry, NODE_MASTERED_MIN_FIRST_TRY) / NODE_MASTERED_MIN_FIRST_TRY
  );
  if (days < NODE_MASTERED_MIN_DAYS) frac = Math.min(frac, 0.9);
  const pct = Math.round(Math.max(0.08, Math.min(0.95, frac)) * 100);
  const label = remaining > 0
    ? tf("Geübt · bis zum Häkchen noch mind. {n}", "Practiced · at least {n} more to the checkmark", { n: remaining })
    : (days < NODE_MASTERED_MIN_DAYS
        ? tr("Geübt · bis zum Häkchen fehlt noch ein weiterer Übungstag", "Practiced · one more practice day to the checkmark")
        : tr("Geübt", "Practiced"));
  return { pct, remaining, label };
}

/** null (nie gelöst), "started" oder "mastered" */
function getPracticeNodeStatus(nodeKey) {
  const st = getPracticeNodeStats(nodeKey);
  if (!st || st.solved < 1) return null;
  return st.mastered ? "mastered" : "started";
}

/**
 * Stufen-Karten (.subpage-node-btn) im Clean-Design einmalig zu gruppierten Listen-Zeilen strukturieren:
 * [40px-Kachel] [Titel + Beschreibung] [Fortschritts-Signal] [Chevron ›]. Idempotent.
 */
function enhanceCategoryLevelRows(container) {
  if (!container) return;
  container.querySelectorAll(".subpage-node-btn").forEach(btn => {
    if (btn.querySelector(".node-row-body")) return;
    const body = document.createElement("span");
    body.className = "node-row-body";
    const titleEl = btn.querySelector(".node-title");
    const subEl = btn.querySelector(".node-sub");
    if (titleEl) body.appendChild(titleEl);
    if (subEl) body.appendChild(subEl);
    const trail = document.createElement("span");
    trail.className = "node-row-trail";
    btn.appendChild(body);
    btn.appendChild(trail);
    btn.insertAdjacentHTML("beforeend", CATEGORY_CHEVRON_SVG);
  });
}

/**
 * Marker auf den Stufen-Zeilen: Ring = schon geübt, Häkchen = sitzt sicher, höchstens ein Chip = Auffrischen.
 * Pro Abschnitt höchstens ein „Als Nächstes“: die erste nicht sichere Stufe nach der höchsten sicheren.
 * Ohne sichere Stufe führt die „Start“-Markierung. Mehrfach aufrufbar.
 */
function markExerciseNodeProgress(container) {
  if (!container) return;
  enhanceCategoryLevelRows(container);
  if (state.activeCategory === "warmup") syncWarmupCategoryOptions(container);
  container.querySelectorAll(".node-progress-mark, .node-progress-sr, .node-next-badge, .node-refresh-chip, .node-refresh-hint, .node-variant-note").forEach(el => el.remove());
  container.querySelectorAll(".subpage-node-btn").forEach(btn => btn.classList.remove("is-started", "is-mastered", "is-refresh", "is-next"));
  syncCategoryProgressResetButton(container);
  if (typeof isProgressHintsEnabled === "function" && !isProgressHintsEnabled()) return;

  const statusLabels = {
    mastered: tr("Sitzt sicher", "Mastered"),
    refresh: tr("Sitzt sicher · mal wieder anhören?", "Mastered · time for a refresher?")
  };
  const nextLabel = escapeHtml(tr("Als Nächstes", "Up next"));
  const refreshChipLabel = escapeHtml(tr("Auffrischen", "Refresh"));
  const gridsData = [];
  const refreshCandidates = [];
  container.querySelectorAll(".subpage-nodes-grid").forEach(grid => {
    const nodes = [...grid.querySelectorAll(".subpage-node-btn")].map(btn => {
      const key = getExerciseProgressNodeKey(btn);
      const stats = key ? getPracticeNodeStats(key) : null;
      const status = stats && stats.solved >= 1 ? (stats.mastered ? "mastered" : "started") : null;
      return { btn, key, status, stats };
    });
    nodes.forEach(item => {
      if (item.status === "mastered" && item.stats.needsRefresh) {
        refreshCandidates.push({ ...item, grid });
      }
    });
    gridsData.push({ grid, nodes });
  });

  // Höchstens eine Stufe pro Kategorie-Ansicht aktiv zum Auffrischen markieren (die am längsten überfällige)
  const primaryRefresh = refreshCandidates.length
    ? refreshCandidates.reduce((best, n) =>
      (n.stats.refreshDueDay < best.stats.refreshDueDay ||
        (n.stats.refreshDueDay === best.stats.refreshDueDay && n.stats.lastDay < best.stats.lastDay)) ? n : best)
    : null;

  gridsData.forEach(({ nodes }) => {
    let lastMastered = -1;
    nodes.forEach(({ btn, status, stats }, idx) => {
      const variantNote = renderMelodyVariantNote(btn);
      if (variantNote) btn.querySelector(".node-row-body")?.insertAdjacentHTML("beforeend", variantNote);
      if (!status) return;
      if (status === "mastered") lastMastered = idx;
      const refresh = Boolean(primaryRefresh && primaryRefresh.btn === btn);
      btn.classList.add(`is-${status}`);
      btn.classList.toggle("is-refresh", refresh);
      const trail = btn.querySelector(".node-row-trail") || btn;
      if (refresh) {
        trail.insertAdjacentHTML("beforeend",
          `<span class="node-refresh-chip" aria-hidden="true">${refreshChipLabel}</span>` +
          `<span class="node-progress-sr visually-hidden">, ${escapeHtml(statusLabels.refresh)}</span>`);
      } else if (status === "started") {
        const progress = getNodeMasteryProgress(stats);
        trail.insertAdjacentHTML("beforeend",
          `<span class="node-progress-mark is-started" aria-hidden="true" style="--node-progress: ${progress.pct}%" title="${escapeHtml(progress.label)}"></span>` +
          `<span class="node-progress-sr visually-hidden">, ${escapeHtml(progress.label)}</span>`);
      } else {
        trail.insertAdjacentHTML("beforeend",
          `<span class="node-progress-mark is-mastered" aria-hidden="true">${NODE_MASTERED_CHECK_SVG}</span>` +
          `<span class="node-progress-sr visually-hidden">, ${escapeHtml(statusLabels.mastered)}</span>`);
      }
    });
    if (lastMastered < 0) return;
    const next = nodes.slice(lastMastered + 1).find(n => n.key && n.status !== "mastered");
    if (!next || next.btn.classList.contains("is-beginner")) return;
    next.btn.classList.add("is-next");
    const nextTrail = next.btn.querySelector(".node-row-trail") || next.btn;
    nextTrail.insertAdjacentHTML("beforeend", `<span class="node-next-badge">${nextLabel}</span>`);
  });
  renderNodeRefreshHint(primaryRefresh, gridsData[0]?.grid || null);
}

/** Ruhiger Satz über den Stufen-Kacheln für höchstens eine fällige Stufe, mit „Jetzt auffrischen“ und „Später“ */
function renderNodeRefreshHint(primaryRefresh, firstGrid = null) {
  if (!primaryRefresh) return;
  const anchorGrid = firstGrid || primaryRefresh.grid;
  if (!anchorGrid) return;
  const nodeTitle = primaryRefresh.btn?.querySelector(".node-title")?.textContent?.trim() || "";
  const text = nodeTitle
    ? tf("Mal wieder anhören: {name}", "Time for a quick refresher: {name}", { name: nodeTitle })
    : tr("Eine Stufe hast du länger nicht gehört.", "There's a level you haven't heard in a while.");
  const hint = document.createElement("div");
  hint.className = "node-refresh-hint";
  hint.innerHTML =
    `<span class="node-refresh-hint-text">${escapeHtml(text)}</span>` +
    `<span class="node-refresh-hint-actions">` +
      `<button type="button" class="node-refresh-hint-snooze">${escapeHtml(tr("Später", "Later"))}</button>` +
      `<button type="button" class="node-refresh-hint-btn">${escapeHtml(tr("Jetzt auffrischen", "Refresh now"))}</button>` +
    `</span>`;
  hint.querySelector(".node-refresh-hint-btn")?.addEventListener("click", () => primaryRefresh.btn.click());
  hint.querySelector(".node-refresh-hint-snooze")?.addEventListener("click", () => {
    snoozePracticeNodeRefresh(primaryRefresh.key);
    refreshCategoryNodeProgress();
    if (typeof announceForScreenReader === "function") {
      announceForScreenReader(tr("Auffrischen für später vorgemerkt.", "Refresher snoozed for later."));
    }
  });
  anchorGrid.insertAdjacentElement("beforebegin", hint);
}

/** Marker der offenen Kategorie-Seite auffrischen (nach einer Übung oder bei geändertem Schalter) */
function refreshCategoryNodeProgress() {
  markExerciseNodeProgress(document.getElementById("categoryPageContent"));
}

// ---------- GEZIELTES ZURÜCKSETZEN DES ÜBUNGSFORTSCHRITTS (profile.levelStats) ----------
const ENABLE_EXERCISE_PROGRESS_RESET = true;
let _exerciseProgressResetUndoToken = 0;
let _pendingExerciseProgressUndo = null;
let _exerciseProgressResetUndoToastActive = false;
let _exerciseProgressResetOpenScopeSignature = "";

/** Alle offenen Rückgängig-Aktionen verwerfen (z. B. nach Profilwechsel, Import oder Profil-Reset). */
function invalidateExerciseProgressResetUndo() {
  _exerciseProgressResetUndoToken += 1;
  _pendingExerciseProgressUndo = null;
  if (_exerciseProgressResetUndoToastActive) {
    _exerciseProgressResetUndoToastActive = false;
    if (typeof hideAppToast === "function") hideAppToast();
  }
}

function getCategoryProgressResetScopeTitle(container, options = {}) {
  const category = options.category ?? state?.activeCategory ?? "";
  const sectionId = options.sectionId ?? state?.activeCategorySection ?? null;
  const baseTitle = String(
    options.sectionTitle
    ?? state?.activeCategorySectionTitle
    ?? (typeof getCategoryTitle === "function" ? getCategoryTitle(category) : "")
    ?? ""
  ).replace(/\s+/g, " ").trim();
  const firstBtn = options.firstBtn || null;
  if (!baseTitle) return "";

  if (category === "notation") {
    if (sectionId === "notation-keys") {
      const clefPill = container?.querySelector?.("[data-notation-trainer-clef].active");
      const rangePill = container?.querySelector?.("[data-notation-trainer-lvl].active");
      const modeFromBtn = firstBtn?.dataset?.notationMode || "";
      let clefLabel = clefPill?.textContent?.replace(/\s+/g, " ").trim() || "";
      if (!clefLabel && modeFromBtn) {
        if (modeFromBtn === "notation-mixed") clefLabel = tr("Schlüssel-Mix", "Mixed");
        else if (modeFromBtn === "notation-grand") clefLabel = tr("Doppelsystem", "Grand Staff");
        else if (typeof getLocalizedNotationClefName === "function" && typeof getNotationClefFromMode === "function") {
          clefLabel = getLocalizedNotationClefName(getNotationClefFromMode(modeFromBtn));
        }
      }
      const rangeLabel = rangePill?.textContent?.replace(/\s+/g, " ").trim()
        || (firstBtn?.dataset?.notationLvl ? tf("Stufe {n}", "Level {n}", { n: firstBtn.dataset.notationLvl }) : "");
      return [baseTitle, clefLabel, rangeLabel].filter(Boolean).join(" · ");
    }
    const launchMode = firstBtn?.dataset?.launchNotation || "";
    if (launchMode) {
      const parts = [baseTitle];
      if ((sectionId === "notation-intervals" || sectionId === "notation-build") && typeof getNotationIntervalVariant === "function") {
        const variant = getNotationIntervalVariant(launchMode);
        if (variant) parts.push(variant);
      }
      if (typeof isNotationStaffMode === "function" && isNotationStaffMode(launchMode)) {
        const keyGroup = firstBtn?.dataset?.notationKeygroup || "none";
        const keyLabel = typeof getLocalizedNotationKeyModeLabel === "function"
          ? getLocalizedNotationKeyModeLabel(keyGroup, false)
          : keyGroup;
        if (keyLabel) parts.push(keyLabel);
      }
      return parts.filter(Boolean).join(" · ");
    }
  }
  if (category === "melody" && firstBtn?.dataset?.launchMelody) {
    const { melodyKey, melodyOctave } = firstBtn.dataset;
    return [baseTitle, getMelodyKeyModeLabel(melodyKey), getMelodyOctaveModeLabel(melodyOctave)].join(" · ");
  }
  return baseTitle;
}

/**
 * Wertet die sichtbaren Stufen-Zeilen unter #categoryPageContent aus und liefert eindeutige
 * Fortschrittsschlüssel, lokalisierte Beschriftungen und geübte Stufen (unabhängig von showProgressHints).
 */
function collectCategoryProgressResetModel(container, options = {}) {
  const category = options.category ?? state?.activeCategory ?? "";
  const sectionId = options.sectionId !== undefined ? options.sectionId : (state?.activeCategorySection || null);
  const levelStats = options.levelStats !== undefined ? options.levelStats : state?.profile?.levelStats;
  const empty = {
    supported: false,
    category,
    sectionId,
    scopeTitle: "",
    scopeSignature: "",
    totalCount: 0,
    practicedCount: 0,
    allKeys: [],
    items: [],
    practicedItems: []
  };
  if (!ENABLE_EXERCISE_PROGRESS_RESET || !container || !sectionId) return empty;
  const buttons = typeof container.querySelectorAll === "function"
    ? [...container.querySelectorAll(".subpage-node-btn")]
    : [];
  if (!buttons.length) return empty;

  const seenKeys = new Set();
  const rawItems = [];
  let firstValidBtn = null;
  for (const btn of buttons) {
    const key = getExerciseProgressNodeKey(btn);
    if (!key || !LEVEL_STATS_KEY_RE.test(key) || seenKeys.has(key)) continue;
    seenKeys.add(key);
    if (!firstValidBtn) firstValidBtn = btn;
    const rawTitle = (btn.querySelector?.(".node-title")?.textContent || "").replace(/\s+/g, " ").trim();
    const rawSub = (btn.querySelector?.(".node-sub")?.textContent || "").replace(/\s+/g, " ").trim();
    const sectionEl = typeof btn.closest === "function" ? btn.closest(".subpage-section") : null;
    const headingEl = sectionEl?.querySelector?.(".subpage-section-title");
    const sectionHeading = (headingEl?.textContent || "").replace(/\s+/g, " ").trim();
    rawItems.push({ key, rawTitle, rawSub, sectionHeading });
  }
  if (!rawItems.length) return empty;

  const titleCounts = new Map();
  rawItems.forEach(item => {
    titleCounts.set(item.rawTitle, (titleCounts.get(item.rawTitle) || 0) + 1);
  });

  const qualified = rawItems.map(item => {
    const needsSection = !item.rawTitle || (titleCounts.get(item.rawTitle) || 0) > 1;
    let baseLabel = item.rawTitle;
    if (needsSection && item.sectionHeading && item.sectionHeading !== item.rawTitle) {
      baseLabel = item.rawTitle ? `${item.sectionHeading} · ${item.rawTitle}` : item.sectionHeading;
    }
    return { ...item, baseLabel, titleWasUnique: !needsSection };
  });

  const baseCounts = new Map();
  qualified.forEach(item => {
    baseCounts.set(item.baseLabel, (baseCounts.get(item.baseLabel) || 0) + 1);
  });

  const finalLabels = qualified.map((item, idx) => {
    if ((baseCounts.get(item.baseLabel) || 0) <= 1 && item.baseLabel) {
      return { ...item, label: item.baseLabel };
    }
    const withSub = item.rawSub ? `${item.baseLabel} (${item.rawSub})` : `${item.baseLabel || item.key} (${idx + 1})`;
    return { ...item, label: withSub };
  });

  const finalLabelCounts = new Map();
  finalLabels.forEach(item => {
    finalLabelCounts.set(item.label, (finalLabelCounts.get(item.label) || 0) + 1);
  });
  const dedupedLabels = finalLabels.map((item, idx) => (
    (finalLabelCounts.get(item.label) || 0) > 1
      ? { ...item, label: `${item.label} (${idx + 1})` }
      : item
  ));

  const colonPrefixCounts = new Map();
  dedupedLabels.forEach(item => {
    if (item.titleWasUnique && item.label.includes(":")) {
      const prefix = item.label.split(":")[0].trim();
      if (prefix) colonPrefixCounts.set(prefix, (colonPrefixCounts.get(prefix) || 0) + 1);
    }
  });

  const items = dedupedLabels.map(item => {
    let shortLabel = item.label;
    if (item.titleWasUnique && item.label.includes(":")) {
      const prefix = item.label.split(":")[0].trim();
      if (prefix && colonPrefixCounts.get(prefix) === 1) shortLabel = prefix;
    }
    const rec = levelStats && typeof levelStats === "object" && !Array.isArray(levelStats)
      ? levelStats[item.key]
      : null;
    const practiced = Array.isArray(rec) && rec[0] >= 1;
    return {
      key: item.key,
      label: item.label,
      shortLabel,
      practiced
    };
  });

  const practicedItems = items.filter(i => i.practiced);
  const allKeys = items.map(i => i.key);
  const scopeTitle = getCategoryProgressResetScopeTitle(container, {
    category,
    sectionId,
    sectionTitle: options.sectionTitle,
    firstBtn: firstValidBtn
  });
  const scopeSignature = `${category}|${sectionId}|${allKeys.join(",")}`;
  return {
    supported: true,
    category,
    sectionId,
    scopeTitle,
    scopeSignature,
    totalCount: items.length,
    practicedCount: practicedItems.length,
    allKeys,
    items,
    practicedItems
  };
}

/**
 * Entfernt ausschließlich die angegebenen vorhandenen Einträge aus profile.levelStats und speichert sofort.
 * Sichert nur die entfernten Datensätze samt ursprünglicher Schlüsselreihenfolge für ein sicheres Rückgängig.
 */
function resetExerciseProgressKeys(targetKeys, options = {}) {
  const profile = options.profile || state?.profile;
  if (!profile || !profile.levelStats || typeof profile.levelStats !== "object" || Array.isArray(profile.levelStats)) {
    return { ok: false, removedCount: 0, removedKeys: [], error: "empty" };
  }
  const current = profile.levelStats;
  const originalOrder = Object.keys(current);
  const validTargets = [];
  const seen = new Set();
  for (const key of (Array.isArray(targetKeys) ? targetKeys : [])) {
    if (typeof key !== "string" || !LEVEL_STATS_KEY_RE.test(key) || seen.has(key)) continue;
    if (!Object.prototype.hasOwnProperty.call(current, key)) continue;
    seen.add(key);
    validTargets.push(key);
  }
  if (!validTargets.length) {
    return { ok: false, removedCount: 0, removedKeys: [], error: "empty" };
  }

  const removeSet = new Set(validTargets);
  const removedEntries = {};
  const nextLevelStats = {};
  for (const key of originalOrder) {
    const val = current[key];
    if (removeSet.has(key)) {
      removedEntries[key] = Array.isArray(val) ? val.slice() : val;
    } else {
      nextLevelStats[key] = val;
    }
  }

  const prevLevelStats = current;
  const prevPathChecks = profile.pathChecks || {};
  const targetSet = new Set(targetKeys);
  const removedPathChecks = Object.fromEntries(Object.entries(prevPathChecks).filter(([key]) => targetSet.has(key)));
  profile.levelStats = nextLevelStats;
  profile.pathChecks = Object.fromEntries(Object.entries(prevPathChecks).filter(([key]) => !targetSet.has(key)));
  const saved = typeof saveUserProfile === "function"
    ? saveUserProfile(profile, { requireWrite: true, forceOverwrite: true, silent: Boolean(options.silent) })
    : false;
  if (!saved) {
    profile.levelStats = prevLevelStats;
    profile.pathChecks = prevPathChecks;
    return { ok: false, removedCount: 0, removedKeys: [], error: "storage" };
  }

  _exerciseProgressResetUndoToken += 1;
  const snapshot = {
    token: _exerciseProgressResetUndoToken,
    profileRef: profile,
    originalOrder,
    removedEntries,
    removedPathChecks,
    used: false
  };
  _pendingExerciseProgressUndo = snapshot;
  return {
    ok: true,
    removedCount: validTargets.length,
    removedKeys: validTargets,
    snapshot,
    undo: () => restoreExerciseProgressSnapshot(snapshot, options)
  };
}

/**
 * Stellt zuvor gelöschte Einträge in ihrer ursprünglichen Schlüsselreihenfolge wieder her.
 * Zwischenzeitlich neu erspielte Ergebnisse (auch für zurückgesetzte Stufen) und fremde Änderungen bleiben erhalten.
 */
function restoreExerciseProgressSnapshot(snapshot, options = {}) {
  const profile = state?.profile;
  if (
    !snapshot
    || snapshot.used
    || snapshot.token !== _exerciseProgressResetUndoToken
    || !profile
    || profile !== snapshot.profileRef
  ) {
    return { ok: false, restoredCount: 0, restoredKeys: [], error: "stale" };
  }
  const current = (profile.levelStats && typeof profile.levelStats === "object" && !Array.isArray(profile.levelStats))
    ? profile.levelStats
    : {};
  const originalOrder = Array.isArray(snapshot.originalOrder) ? snapshot.originalOrder : [];
  const originalSet = new Set(originalOrder);
  const removedEntries = snapshot.removedEntries || {};
  const toRestoreSet = new Set(
    Object.keys(removedEntries).filter(k => !Object.prototype.hasOwnProperty.call(current, k))
  );

  const orderedKeys = Object.keys(current);
  for (let i = 0; i < originalOrder.length; i++) {
    const key = originalOrder[i];
    if (!toRestoreSet.has(key)) continue;
    let insertAt = -1;
    // Direkt vor dem nächsten ursprünglichen Nachfolger einfügen, der noch existiert
    for (let j = i + 1; j < originalOrder.length; j++) {
      const idx = orderedKeys.indexOf(originalOrder[j]);
      if (idx !== -1) {
        insertAt = idx;
        break;
      }
    }
    if (insertAt === -1) {
      // Sonst direkt nach dem letzten ursprünglichen Vorgänger (vor komplett neu hinzugekommenen Schlüsseln)
      for (let j = i - 1; j >= 0; j--) {
        const idx = orderedKeys.indexOf(originalOrder[j]);
        if (idx !== -1) {
          insertAt = idx + 1;
          break;
        }
      }
    }
    if (insertAt === -1) {
      // Weder Nachfolger noch Vorgänger im Profil: vor neu erspielten Schlüsseln einfügen
      const firstNewIdx = orderedKeys.findIndex(k => !originalSet.has(k));
      insertAt = firstNewIdx === -1 ? orderedKeys.length : firstNewIdx;
    }
    orderedKeys.splice(insertAt, 0, key);
  }

  const restoredLevelStats = {};
  const restoredKeys = [];
  for (const key of orderedKeys) {
    if (Object.prototype.hasOwnProperty.call(current, key)) {
      restoredLevelStats[key] = current[key];
    } else if (toRestoreSet.has(key)) {
      const rec = removedEntries[key];
      restoredLevelStats[key] = Array.isArray(rec) ? rec.slice() : rec;
      restoredKeys.push(key);
    }
  }

  const prevLevelStats = profile.levelStats;
  const prevPathChecks = profile.pathChecks || {};
  profile.levelStats = restoredLevelStats;
  profile.pathChecks = { ...snapshot.removedPathChecks, ...prevPathChecks };
  const saved = typeof saveUserProfile === "function"
    ? saveUserProfile(profile, { requireWrite: true, forceOverwrite: true, silent: Boolean(options.silent) })
    : false;
  if (!saved) {
    profile.levelStats = prevLevelStats;
    profile.pathChecks = prevPathChecks;
    return { ok: false, restoredCount: 0, restoredKeys: [], error: "storage" };
  }

  snapshot.used = true;
  if (_pendingExerciseProgressUndo === snapshot) _pendingExerciseProgressUndo = null;
  _exerciseProgressResetUndoToastActive = false;
  return { ok: true, restoredCount: restoredKeys.length, restoredKeys };
}

function isCategoryProgressResetOpen() {
  if (typeof document === "undefined") return false;
  const pop = document.getElementById("categoryProgressResetPopover");
  return Boolean(pop && !pop.classList.contains("hidden"));
}

function positionCategoryProgressResetPopover() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const pop = document.getElementById("categoryProgressResetPopover");
  const btn = document.getElementById("categoryProgressResetBtn");
  const bar = pop?.parentElement;
  if (!pop || !btn || !bar || pop.classList.contains("hidden")) return;
  const barRect = bar.getBoundingClientRect?.();
  const btnRect = btn.getBoundingClientRect?.();
  if (!barRect || !btnRect || !(barRect.width > 0) || !(btnRect.width > 0)) return;
  const isRtl = document.documentElement?.getAttribute?.("dir") === "rtl";
  const vw = window.innerWidth || barRect.width;
  if (vw <= 540) {
    pop.style.insetInlineEnd = "0px";
    return;
  }
  const offsetEnd = isRtl
    ? Math.max(0, Math.round(btnRect.left - barRect.left))
    : Math.max(0, Math.round(barRect.right - btnRect.right));
  const popWidth = pop.offsetWidth || 338;
  const maxOffset = Math.max(0, Math.floor(barRect.width - popWidth));
  pop.style.insetInlineEnd = `${Math.min(offsetEnd, maxOffset)}px`;
}

function closeCategoryProgressResetPopover(options = {}) {
  if (typeof document === "undefined") return;
  const pop = document.getElementById("categoryProgressResetPopover");
  const btn = document.getElementById("categoryProgressResetBtn");
  const wasOpen = Boolean(pop && !pop.classList.contains("hidden"));
  closeCategoryProgressResetDropdown();
  if (pop) pop.classList.add("hidden");
  if (btn) {
    btn.classList.remove("chip-open");
    btn.setAttribute("aria-expanded", "false");
  }
  _exerciseProgressResetOpenScopeSignature = "";
  if (wasOpen && options.restoreFocus && btn && !btn.disabled && !btn.classList.contains("hidden")) {
    btn.focus?.({ preventScroll: true });
  }
}

const CATEGORY_PROGRESS_RESET_DROPDOWN_KEY = "category-progress-reset";

// Stufen-Auswahl im App-Stil; das versteckte <select> bleibt die Quelle für den gewählten Wert
function renderCategoryProgressResetDropdown() {
  if (typeof document === "undefined" || typeof renderProfileSingleDropdown !== "function") return;
  const host = document.getElementById("categoryProgressResetDropdown");
  const select = document.getElementById("categoryProgressResetSelect");
  if (!host || !select) return;
  const options = Array.from(select.options || []).map(opt => ({ key: opt.value, label: opt.textContent }));
  renderProfileSingleDropdown({
    containerEl: host,
    key: CATEGORY_PROGRESS_RESET_DROPDOWN_KEY,
    options,
    selectedKey: select.value,
    onToggle: () => renderCategoryProgressResetDropdown(),
    onSelect: (nextKey) => {
      select.value = nextKey;
      renderCategoryProgressResetDropdown();
      select.dispatchEvent(new Event("change"));
    }
  });
  const name = select.getAttribute("aria-label") || "";
  const chosen = options.find(opt => opt.key === select.value);
  host.querySelector(".multi-dropdown-trigger")?.setAttribute("aria-label", chosen ? `${name}: ${chosen.label}` : name);
  host.querySelector(".multi-dropdown-menu")?.setAttribute("aria-label", name);
}

// Schließt nur die offene Stufen-Liste, das Fenster selbst bleibt stehen (true = es war eine offen)
function closeCategoryProgressResetDropdown() {
  if (typeof _openProfileDropdownKey === "undefined" || _openProfileDropdownKey !== CATEGORY_PROGRESS_RESET_DROPDOWN_KEY) return false;
  _openProfileDropdownKey = null;
  renderCategoryProgressResetDropdown();
  return true;
}

function updateCategoryProgressResetActionLabel(model) {
  if (typeof document === "undefined" || !model) return;
  const modeAll = document.getElementById("categoryProgressResetModeAll");
  const select = document.getElementById("categoryProgressResetSelect");
  const dropdown = document.getElementById("categoryProgressResetDropdown");
  const applyLabel = document.getElementById("categoryProgressResetApplyLabel");
  if (!applyLabel) return;
  const singleLevelOnly = model.totalCount <= 1;
  const isAll = !singleLevelOnly && Boolean(modeAll?.checked);
  if (dropdown) dropdown.classList.toggle("hidden", singleLevelOnly || isAll);
  if (singleLevelOnly) {
    applyLabel.textContent = tr("Fortschritt zurücksetzen", "Reset progress");
    return;
  }
  if (isAll) {
    applyLabel.textContent = tf("Alle {n} Stufen zurücksetzen", "Reset all {n} levels", { n: model.totalCount });
    return;
  }
  const chosenKey = select?.value || model.practicedItems[0]?.key || "";
  const chosen = model.practicedItems.find(item => item.key === chosenKey) || model.practicedItems[0];
  const target = chosen?.shortLabel || chosen?.label || tr("Fortschritt", "Progress");
  applyLabel.textContent = tf("{target} zurücksetzen", "Reset {target}", { target });
}

function renderCategoryProgressResetPopover(model) {
  if (typeof document === "undefined" || !model) return;
  const scopeEl = document.getElementById("categoryProgressResetScope");
  const optionsEl = document.getElementById("categoryProgressResetOptions");
  const modeOne = document.getElementById("categoryProgressResetModeOne");
  const modeAll = document.getElementById("categoryProgressResetModeAll");
  const allLabel = document.getElementById("categoryProgressResetAllLabel");
  const allText = document.getElementById("categoryProgressResetAllText");
  const select = document.getElementById("categoryProgressResetSelect");
  const applyBtn = document.getElementById("categoryProgressResetApplyBtn");

  if (scopeEl) scopeEl.textContent = model.scopeTitle;
  const singleLevelOnly = model.totalCount <= 1;
  if (optionsEl) optionsEl.classList.toggle("hidden", singleLevelOnly);
  if (allLabel) allLabel.classList.toggle("hidden", singleLevelOnly);
  if (allText && !singleLevelOnly) {
    allText.textContent = tf("Alle {n} Stufen", "All {n} levels", { n: model.totalCount });
  }
  if (select) {
    const prevValue = select.value;
    select.innerHTML = "";
    model.practicedItems.forEach(item => {
      const opt = document.createElement("option");
      opt.value = item.key;
      opt.textContent = item.label;
      select.appendChild(opt);
    });
    const nextValue = model.practicedItems.some(item => item.key === prevValue)
      ? prevValue
      : (model.practicedItems[0]?.key || "");
    select.value = nextValue;
    renderCategoryProgressResetDropdown();
  }
  if (singleLevelOnly && modeOne) modeOne.checked = true;
  if (modeAll && singleLevelOnly) modeAll.checked = false;
  if (applyBtn) applyBtn.disabled = model.practicedCount === 0;
  updateCategoryProgressResetActionLabel(model);
}

function syncCategoryProgressResetButton(container = null) {
  if (typeof document === "undefined") return null;
  const btn = document.getElementById("categoryProgressResetBtn");
  const root = container || document.getElementById("categoryPageContent");
  const isCategoryView = state?.currentView === "category";
  const model = isCategoryView
    ? collectCategoryProgressResetModel(root)
    : collectCategoryProgressResetModel(null);

  if (btn) {
    const show = Boolean(ENABLE_EXERCISE_PROGRESS_RESET && isCategoryView && model.supported);
    btn.classList.toggle("hidden", !show);
    btn.disabled = !show || model.practicedCount === 0;
    if (!show || btn.disabled) {
      if (isCategoryProgressResetOpen()) closeCategoryProgressResetPopover({ restoreFocus: false });
    }
  }
  if (isCategoryProgressResetOpen()) {
    if (!model.supported || model.practicedCount === 0 || (_exerciseProgressResetOpenScopeSignature && _exerciseProgressResetOpenScopeSignature !== model.scopeSignature)) {
      closeCategoryProgressResetPopover({ restoreFocus: false });
    } else {
      renderCategoryProgressResetPopover(model);
    }
  }
  return model;
}

function openCategoryProgressResetPopover() {
  if (typeof document === "undefined" || !ENABLE_EXERCISE_PROGRESS_RESET) return false;
  if (state?.currentView !== "category") return false;
  const root = document.getElementById("categoryPageContent");
  const model = collectCategoryProgressResetModel(root);
  if (!model.supported || model.practicedCount === 0) {
    syncCategoryProgressResetButton(root);
    return false;
  }
  if (typeof closeTransientPopovers === "function") closeTransientPopovers();
  const pop = document.getElementById("categoryProgressResetPopover");
  const btn = document.getElementById("categoryProgressResetBtn");
  const modeOne = document.getElementById("categoryProgressResetModeOne");
  const modeAll = document.getElementById("categoryProgressResetModeAll");
  const applyBtn = document.getElementById("categoryProgressResetApplyBtn");
  if (!pop || !btn) return false;

  if (modeOne) modeOne.checked = true;
  if (modeAll) modeAll.checked = false;
  _exerciseProgressResetOpenScopeSignature = model.scopeSignature;
  renderCategoryProgressResetPopover(model);
  pop.classList.remove("hidden");
  btn.classList.add("chip-open");
  btn.setAttribute("aria-expanded", "true");
  positionCategoryProgressResetPopover();
  const focusTarget = model.totalCount <= 1 ? applyBtn : modeOne;
  focusTarget?.focus?.({ preventScroll: true });
  return true;
}

function refreshAfterExerciseProgressChange() {
  if (typeof document === "undefined") return;
  if (state?.currentView === "category") {
    refreshCategoryNodeProgress();
  } else {
    syncCategoryProgressResetButton();
    if (state?.currentView === "home") {
      if (typeof renderHomeQuickMixBar === "function") renderHomeQuickMixBar();
      if (typeof renderDailyRoundStartPane === "function") renderDailyRoundStartPane();
    } else if (state?.currentView === "paths") {
      if (typeof renderLearningPathsView === "function") renderLearningPathsView();
    } else if (state?.currentView === "path-detail") {
      if (typeof renderLearningPathDetailView === "function") renderLearningPathDetailView();
    } else if (state?.currentView === "space") {
      if (typeof renderProfileAccountView === "function") renderProfileAccountView();
    }
  }
  if (typeof getOpenModalName === "function" && getOpenModalName() === "daily-round" && typeof renderDailyRoundStartPane === "function") {
    renderDailyRoundStartPane();
  }
}

function applyCategoryProgressResetSelection() {
  if (typeof document === "undefined" || !ENABLE_EXERCISE_PROGRESS_RESET) return { ok: false, error: "disabled" };
  if (state?.currentView !== "category") {
    closeCategoryProgressResetPopover({ restoreFocus: false });
    return { ok: false, error: "view" };
  }
  const root = document.getElementById("categoryPageContent");
  const model = collectCategoryProgressResetModel(root);
  if (!model.supported || model.practicedCount === 0 || (_exerciseProgressResetOpenScopeSignature && _exerciseProgressResetOpenScopeSignature !== model.scopeSignature)) {
    closeCategoryProgressResetPopover({ restoreFocus: false });
    syncCategoryProgressResetButton(root);
    return { ok: false, error: "stale" };
  }

  const singleLevelOnly = model.totalCount <= 1;
  const modeAll = document.getElementById("categoryProgressResetModeAll");
  const select = document.getElementById("categoryProgressResetSelect");
  const isAll = !singleLevelOnly && Boolean(modeAll?.checked);

  let targetKeys = [];
  let toastMessage = "";
  if (singleLevelOnly) {
    targetKeys = [model.practicedItems[0].key];
    toastMessage = tr("Fortschritt zurückgesetzt.", "Progress reset.");
  } else if (isAll) {
    targetKeys = model.allKeys;
    toastMessage = tf("Alle {n} Stufen zurückgesetzt.", "All {n} levels reset.", { n: model.totalCount });
  } else {
    const selectedKey = select?.value || "";
    const chosen = model.practicedItems.find(item => item.key === selectedKey);
    if (!chosen) {
      renderCategoryProgressResetPopover(model);
      return { ok: false, error: "empty" };
    }
    targetKeys = [chosen.key];
    toastMessage = tf("{target} zurückgesetzt.", "{target} reset.", { target: chosen.shortLabel || chosen.label });
  }

  const result = resetExerciseProgressKeys(targetKeys);
  if (!result.ok) return result;

  closeCategoryProgressResetPopover({ restoreFocus: false });
  refreshAfterExerciseProgressChange();
  if (typeof showUndoToast === "function") {
    _exerciseProgressResetUndoToastActive = true;
    showUndoToast(toastMessage, () => {
      const undone = result.undo();
      if (!undone.ok) return;
      refreshAfterExerciseProgressChange();
      if (state?.currentView === "category") {
        const triggerBtn = document.getElementById("categoryProgressResetBtn");
        if (triggerBtn && !triggerBtn.disabled && !triggerBtn.classList.contains("hidden")) {
          triggerBtn.focus?.({ preventScroll: true });
        }
      }
      if (typeof announceForScreenReader === "function") {
        announceForScreenReader(tr("Fortschritt wiederhergestellt.", "Progress restored."));
      }
    }, { returnFocus: "#categoryProgressResetBtn" });
    const undoBtn = document.querySelector("#appToast .app-toast-action");
    if (undoBtn) undoBtn.focus?.({ preventScroll: true });
  }
  return result;
}

function initCategoryProgressResetUI() {
  if (typeof document === "undefined" || initCategoryProgressResetUI._bound) return;
  initCategoryProgressResetUI._bound = true;

  const triggerBtn = document.getElementById("categoryProgressResetBtn");
  const pop = document.getElementById("categoryProgressResetPopover");
  const closeBtn = document.getElementById("categoryProgressResetCloseBtn");
  const modeOne = document.getElementById("categoryProgressResetModeOne");
  const modeAll = document.getElementById("categoryProgressResetModeAll");
  const select = document.getElementById("categoryProgressResetSelect");
  const applyBtn = document.getElementById("categoryProgressResetApplyBtn");

  triggerBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isCategoryProgressResetOpen()) {
      closeCategoryProgressResetPopover({ restoreFocus: true });
    } else {
      openCategoryProgressResetPopover();
    }
  });

  closeBtn?.addEventListener("click", () => {
    closeCategoryProgressResetPopover({ restoreFocus: true });
  });

  const onSelectionChange = () => {
    if (!isCategoryProgressResetOpen()) return;
    const model = collectCategoryProgressResetModel(document.getElementById("categoryPageContent"));
    if (!model.supported || model.practicedCount === 0) {
      closeCategoryProgressResetPopover({ restoreFocus: false });
      syncCategoryProgressResetButton();
      return;
    }
    updateCategoryProgressResetActionLabel(model);
  };

  modeOne?.addEventListener("change", onSelectionChange);
  modeAll?.addEventListener("change", onSelectionChange);
  select?.addEventListener("change", onSelectionChange);

  applyBtn?.addEventListener("click", () => {
    applyCategoryProgressResetSelection();
  });

  document.addEventListener("click", (e) => {
    if (!isCategoryProgressResetOpen()) return;
    if (pop?.contains(e.target) || triggerBtn?.contains(e.target)) return;
    closeCategoryProgressResetPopover({ restoreFocus: false });
  });

  window.addEventListener("resize", () => {
    if (isCategoryProgressResetOpen()) positionCategoryProgressResetPopover();
  });
}

function markBeginnerExerciseNodes(container) {
  if (!container) return;
  renderCategoryLevelTiles(container);
  enhanceCategoryLevelRows(container);
  const label = escapeHtml(tr("Start", "Start"));
  container.querySelectorAll(".subpage-node-btn").forEach(btn => {
    if (!BEGINNER_EXERCISES.has(getExerciseNodeKey(btn))) return;
    if (btn.querySelector(".node-beginner-badge")) return;
    btn.classList.add("is-beginner");
    const trail = btn.querySelector(".node-row-trail") || btn;
    trail.insertAdjacentHTML("beforeend", `<span class="node-beginner-badge">${label}</span>`);
  });
  markExerciseNodeProgress(container);
  mountCategoryDetailsToggle(container);
}

const CATEGORY_CHEVRON_SVG = `<svg class="category-type-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>`;

function formatStackedParenTitle(title) {
  const s = String(title || "").trim();
  const m = s.match(/^(.+?)(?:\s+(?=\()|(?=（))(\([^)]+\)|（[^）]+）)$/);
  if (!m) return s;
  return `<span class="stacked-title-main">${m[1]}</span><span class="stacked-title-paren">${m[2]}</span>`;
}

/**
 * Kompakt-/Detail-Ansicht für die Übungs-Auswahlseiten (#viewCategory).
 * Standardmäßig (showCategoryDetails === false) werden lange Beschreibungen ausgeblendet
 * und nur Symbol, Titel sowie die kompakte Stufenzahl angezeigt.
 */
function isCategoryDetailsEnabled() {
  return state?.profile?.showCategoryDetails === true;
}

function getCompactCategoryMeta(meta) {
  if (!meta || typeof meta !== "string") return "";
  return meta.split(/\s*[•·]\s*/)[0].trim();
}

// Kachel-Beschriftungen (z. B. „Mineur“, „Podstawy“) schrumpfen, wenn sie in einer Sprache nicht in die
// 40-px-Kachel passen: erst compact, dann dense. Nur reine Text-Kacheln; automatisch gesetzte Stufen werden
// bei jedem Aufruf neu bestimmt (Details an/aus ändert die Kachelgröße).
const NODE_CIRCLE_FIT_STEPS = ["node-circle-compact", "node-circle-dense"];

function fitCategoryNodeCircleLabels(container) {
  if (!container) return;
  container.querySelectorAll(".node-circle").forEach(el => {
    if (el.children.length || !el.textContent.trim()) return;
    const added = (el.dataset.autoFit || "").split(" ").filter(Boolean);
    if (added.length) el.classList.remove(...added);
    if (!el.clientWidth) {
      delete el.dataset.autoFit;
      return;
    }
    const overflows = () => el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > el.clientHeight + 0.5;
    const now = [];
    for (const step of NODE_CIRCLE_FIT_STEPS) {
      if (!overflows()) break;
      if (el.classList.contains(step)) continue;
      el.classList.add(step);
      now.push(step);
    }
    if (now.length) el.dataset.autoFit = now.join(" ");
    else delete el.dataset.autoFit;
  });
}

function syncCategoryDetailsUI() {
  const enabled = isCategoryDetailsEnabled();
  // Gleiche Einstellung für Übungsauswahl und Wissens-Listen (Theorie, Artikel, Instrumente)
  ["viewCategory", "viewKnowledge"].forEach(id => {
    document.getElementById(id)?.classList.toggle("show-category-details", enabled);
  });
  fitCategoryNodeCircleLabels(document.getElementById("categoryPageContent"));
  const labelText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsLabel") || "Details")
    : "Details";
  const ariaText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsToggleAria") || "Beschreibungen auf Auswahlseiten ein- oder ausblenden")
    : "Beschreibungen auf Auswahlseiten ein- oder ausblenden";

  document.querySelectorAll("[data-category-details-toggle]").forEach(btn => {
    btn.classList.toggle("is-active", enabled);
    btn.setAttribute("aria-checked", String(enabled));
    btn.setAttribute("aria-label", nameWithVisibleText(labelText, ariaText));
    const lbl = btn.querySelector(".category-details-inline-label");
    if (lbl) lbl.textContent = labelText;
  });
  document.querySelectorAll("[data-category-details-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(enabled));
  });
}

/** Kleiner „Details“-Schalter für Abschnitts-Köpfe (Übungsauswahl & Wissens-Listen) */
function createCategoryDetailsToggleButton() {
  const labelText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsLabel") || "Details")
    : "Details";
  const ariaText = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("category.detailsToggleAria") || "Beschreibungen auf Auswahlseiten ein- oder ausblenden")
    : "Beschreibungen auf Auswahlseiten ein- oder ausblenden";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "category-details-inline-toggle";
  btn.setAttribute("role", "switch");
  btn.setAttribute("aria-checked", String(isCategoryDetailsEnabled()));
  btn.setAttribute("aria-label", nameWithVisibleText(labelText, ariaText));
  btn.dataset.categoryDetailsToggle = "1";
  btn.innerHTML =
    `<span class="category-details-inline-label">${escapeHtml(labelText)}</span>` +
    `<span class="category-details-mini-switch" aria-hidden="true"></span>`;
  btn.addEventListener("click", () => setCategoryDetailsEnabled(!isCategoryDetailsEnabled()));
  return btn;
}

function mountCategoryDetailsToggle(container) {
  if (!container) return;
  if (container.querySelector("[data-category-details-toggle]")) {
    syncCategoryDetailsUI();
    return;
  }

  const btn = createCategoryDetailsToggleButton();

  const firstGroup = container.querySelector(".cat-group:not(.cat-footer-group)");
  if (firstGroup) {
    let head = firstGroup.querySelector(":scope > .cat-sec-head");
    if (!head) {
      const headingText = typeof getStaticI18nText === "function"
        ? (getStaticI18nText("category.exerciseTypesHeading") || "Aufgabentypen")
        : "Aufgabentypen";
      head = document.createElement("div");
      head.className = "cat-sec-head";
      head.innerHTML = `<h3>${escapeHtml(headingText)}</h3>`;
      firstGroup.insertBefore(head, firstGroup.firstChild);
    }
    head.appendChild(btn);
    syncCategoryDetailsUI();
    return;
  }

  const firstSection = container.querySelector(".subpage-section");
  if (firstSection) {
    const headRow = firstSection.querySelector(":scope > .subpage-section-head-row");
    if (headRow) {
      // Pille & Schalter teilen sich eine Gruppe, damit sie bei schmalen Geräten nie getrennt umbrechen
      const trail = headRow.querySelector(":scope > .subpage-section-head-trail") || headRow;
      trail.appendChild(btn);
      syncCategoryDetailsUI();
      return;
    }
    const titleEl = firstSection.querySelector(":scope > .subpage-section-title");
    if (titleEl) {
      const head = document.createElement("div");
      head.className = "cat-sec-head cat-sec-head-subpage";
      titleEl.parentNode.insertBefore(head, titleEl);
      head.appendChild(titleEl);
      head.appendChild(btn);
      syncCategoryDetailsUI();
      return;
    }
  }

  syncCategoryDetailsUI();
}

function setCategoryDetailsEnabled(enabled) {
  if (!state?.profile) return;
  state.profile.showCategoryDetails = Boolean(enabled);
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  syncCategoryDetailsUI();
}

function initCategoryDetailsToggle() {
  document.querySelectorAll("[data-category-details-switch]").forEach(btn => {
    if (btn.dataset.categoryDetailsBound === "1") return;
    btn.dataset.categoryDetailsBound = "1";
    btn.addEventListener("click", () => setCategoryDetailsEnabled(!isCategoryDetailsEnabled()));
  });
  syncCategoryDetailsUI();
}

/* ---------- Icon-Regelwerk (js/icons.js) ----------
 * Typ-Kachel = Tätigkeit (volle Pastellfläche der Kategorie, Icon in Tinte),
 * Stufen-Kachel = Ziffer (zarte Fläche, Farbe = Schwierigkeit: Salbei → Pfirsich → Flieder).
 */
const CATEGORY_TILE_TONES = Object.freeze({
  interval: "peach", chords: "sage", cadence: "sage", solfege: "peach", modes: "sage",
  melody: "peach", rhythm: "lilac", notation: "lilac", warmup: "peach", production: "lilac"
});

// Abschnitts-ID → Icon-ID aus LAUSCHER_ICON_PATHS
const CATEGORY_TYPE_ICONS = Object.freeze({
  cadence: {
    "major-last": "type-bars-last", "minor-last": "type-bars-last", "major-random": "type-shuffle", "minor-random": "type-shuffle",
    modulation: "type-pendulum", "major-endings": "type-cadence-ending", "minor-endings": "type-cadence-ending",
    "aural-cadence": "type-stack2", "jazz-progressions": "type-stack2", "cadence-dictation": "type-dictation"
  },
  interval: {
    "interval-melodic": "type-up", "interval-melodic-down": "type-down", "interval-harmonic": "type-stack2",
    "interval-drone": "type-drone", "intonation": "type-intonation", "interval-custom": "type-custom",
    "notation-intervals": "type-interval-read", "sing-interval": "type-mic", "midi-interval": "type-play"
  },
  chords: {
    "chord-arp-up": "type-arp-up", "chord-arp-down": "type-arp-down", "interval-chords": "type-stack3",
    "jazz-voicings": "type-stack2", "chord-inversions": "type-inversion", "chord-type-inversion": "type-chord-inversion", "midi-chord": "type-play"
  },
  melody: { "aural-features": "type-notes-rhythm", "sing-voice": "type-mic", "phrase-errors": "type-dictation", "phrase-features": "type-notes-rhythm", "voice-listening": "type-stack2", "jazz-phrases": "type-notes-rhythm", steady: "type-notes-even", rhythmic: "type-notes-rhythm", dictation: "type-dictation", "sing-melody": "type-mic" },
  solfege: { major: "cat-degrees", minor: "cat-degrees", custom: "type-custom", "sing-degree": "type-mic" },
  rhythm: {
    "rhythm-meter": "type-meter", "rhythm-dictation": "type-dictation", "rhythm-groove": "type-groove",
    "aural-pulse": "type-tap",
    "rhythm-tap": "type-tap", "rhythm-tap-read": "type-tap-read"
  },
  production: { "prod-tone": "type-sine", "prod-eq-noise": "type-eq", "prod-soundstage": "type-stereo", "prod-eq-mix": "type-eq", "prod-balance": "type-faders", "prod-reverb": "type-reverb", "prod-comp": "type-comp" },
  modes: { "modes-scale": "cat-ladder", "modes-char": "type-ladder-accent", "modes-cadence": "type-pendulum", "midi-scale": "type-play" },
  notation: {
    "notation-treble": "type-clef-treble", "notation-bass": "type-clef-bass",
    "notation-alto": "type-clef-alto", "notation-tenor": "type-clef-tenor",
    "notation-mixed": "type-clef-mixed", "notation-grand": "type-grand-staff",
    "notation-intervals": "type-interval-read", "notation-build": "type-up",
    "notation-chords": "type-chord-read", "notation-chord-build": "type-stack3",
    "notation-melody-entry": "type-dictation", "notation-rhythm-entry": "type-notes-rhythm",
    "sing-sight": "type-mic", "notation-melody-dictation": "type-dictation", "notation-two-voice": "type-dictation",
    "notation-keys": "type-key-signature", "notation-key-id": "type-key-signature",
    "notation-scales": "type-notes-even", "notation-meter": "type-meter", "notation-symbols": "type-symbols",
    "tab-read": "type-tab"
  },
  warmup: {
    "arpeggio-focus": "type-arp-up", "scales-focus": "cat-ladder", "breath-intensive": "type-breath",
    "siren-flow": "type-siren", "quick-3min": "type-bolt", "full-5min": "type-timer", "breath-choir": "type-choir"
  }
});

function getCategoryTypeIconSVG(categoryKey, sectionId) {
  const iconId = CATEGORY_TYPE_ICONS[categoryKey]?.[sectionId];
  if (!iconId) return "";
  return typeof getLauscherIconSVG === "function" ? getLauscherIconSVG(iconId) : "";
}

/** Typ-Kachel eines Abschnitts; ohne Eintrag im Register bleibt fallbackHtml stehen */
function renderCategoryTypeTile(categoryKey, sectionId, fallbackHtml = "") {
  const svg = getCategoryTypeIconSVG(categoryKey, sectionId);
  if (!svg) return fallbackHtml;
  const tone = CATEGORY_TILE_TONES[categoryKey] || "sage";
  return `<div class="node-circle node-type-icon tone-${tone}" aria-hidden="true">${svg}</div>`;
}

const LEVEL_TILE_TIERS = ["tier-1", "tier-2", "tier-3"];

/**
 * Stufen-Kacheln einer Kategorie-Seite: Ziffer statt Kürzel. Die Ziffer kommt aus dem Titel
 * („Stufe 3: …“, „Moll 2: …“, in allen Sprachen mit ASCII-Ziffer), sonst aus der Position.
 * Farbe nach Schwierigkeit relativ zur höchsten Ziffer der Seite. Idempotent; Typ-Kacheln
 * (.node-type-icon, z. B. Einsing-Programme) bleiben unberührt.
 */
function renderCategoryLevelTiles(container) {
  if (!container) return;
  const entries = [];
  container.querySelectorAll(".subpage-nodes-grid").forEach(grid => {
    [...grid.querySelectorAll(".subpage-node-btn")].forEach((btn, idx) => {
      const tile = btn.querySelector(".node-circle");
      if (!tile || tile.classList.contains("node-type-icon")) return;
      // Die Einstiegsstufe steht vor Stufe 1 und behält ihr Kürzel
      if (isExerciseEntryLevel(btn.dataset.launchChord, btn.dataset.chordLvl)) {
        entries.push({ tile, num: 1, text: tile.textContent });
        return;
      }
      const title = btn.querySelector(".node-title")?.textContent || "";
      const match = title.match(/(\d+)\s*[:：]/);
      const num = Number(btn.dataset.levelNum) || (match ? Number(match[1]) : idx + 1);
      entries.push({ tile, num, text: String(num) });
    });
  });
  if (!entries.length) return;
  const maxNum = Math.max(...entries.map(e => e.num));
  entries.forEach(({ tile, num, text }) => {
    const tier = maxNum <= 1 ? 0 : Math.min(2, Math.floor((num - 1) * 3 / maxNum));
    const cls = `node-circle node-level-num ${LEVEL_TILE_TIERS[tier]}${text === String(num) ? "" : " is-abbr"}`;
    if (tile.className === cls && tile.textContent === text) return;
    tile.className = cls;
    tile.textContent = text;
    tile.setAttribute("aria-hidden", "true");
    delete tile.dataset.autoFit;
  });
}

/* ---------- Dur/Moll als Segment-Leiste (Kadenzen & Solfège) ---------- */
const _categoryTonalityPref = { cadence: null, solfege: null };

function getCategoryTonalityPref(categoryKey) {
  if (_categoryTonalityPref[categoryKey]) return _categoryTonalityPref[categoryKey];
  if (categoryKey === "cadence") {
    return state.settings?.mode === "cadence-minor" || state.settings?.mode === "cadence-endings-minor" ? "minor" : "major";
  }
  if (categoryKey === "solfege") return Number(state.settings?.solfegeDifficulty) > 8 ? "minor" : "major";
  return "major";
}

function isCategorySectionAllowed(categoryKey, sectionId) {
  if (typeof isExplorerModeEnabled !== "function" || !isExplorerModeEnabled()) return true;
  const allowed = EXPLORER_MODE_POLICY?.allowedSections?.[categoryKey];
  return !Array.isArray(allowed) || allowed.includes(sectionId);
}

/** Abschnitts-ID im bevorzugten Tongeschlecht – im Entdecker-Modus nur, wenn erlaubt */
function pickCategoryTonalitySectionId(categoryKey, idFor) {
  const pref = getCategoryTonalityPref(categoryKey);
  const order = pref === "minor" ? ["minor", "major"] : ["major", "minor"];
  return order.map(idFor).find(id => isCategorySectionAllowed(categoryKey, id)) || idFor(order[0]);
}

function renderCategoryTonalitySegment(categoryKey, current, idFor) {
  const options = ["major", "minor"].filter(t => isCategorySectionAllowed(categoryKey, idFor(t)));
  if (options.length < 2) return "";
  return `
    <div class="notation-key-toolbar category-tonality-toolbar">
      <div class="notation-key-quick-group">
        <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Tongeschlecht", "Tonality"))}">
          ${options.map(t => `
            <button type="button" class="k-filter-pill${t === current ? " active" : ""}" data-category-tonality="${escapeHtml(idFor(t))}" data-tonality="${t}" aria-pressed="${t === current}">${escapeHtml(t === "minor" ? tr("Moll", "Minor") : tr("Dur", "Major"))}</button>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function bindCategoryTonalitySegment(container, categoryKey) {
  container.querySelectorAll("[data-category-tonality]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;
      _categoryTonalityPref[categoryKey] = btn.dataset.tonality === "minor" ? "minor" : "major";
      openCategoryPage(categoryKey, { sectionId: btn.dataset.categoryTonality, skipHistoryPush: true });
    });
  });
}

function renderCategoryTypeMenu(container, categoryKey, items, options = {}) {
  const visibleItems = typeof filterExplorerCategoryItems === "function"
    ? filterExplorerCategoryItems(categoryKey, items)
    : items;

  const groups = [];
  visibleItems.forEach(item => {
    const label = item.group || "";
    const last = groups[groups.length - 1];
    if (!last || last.label !== label) {
      groups.push({ label, items: [item] });
    } else {
      last.items.push(item);
    }
  });
  const showGroupHeads = groups.length > 1 || (groups.length === 1 && Boolean(groups[0].label));

  container.innerHTML = `
    ${options.introHtml || ""}
    ${groups.map(grp => `
      <section class="cat-group">
        ${showGroupHeads && grp.label ? `<div class="cat-sec-head"><h3>${escapeHtml(grp.label)}</h3></div>` : ""}
        <div class="category-types-list">
          ${grp.items.map(item => {
            const compactMeta = getCompactCategoryMeta(item.meta);
            return `
            <button type="button" class="category-type-card" data-open-cat-section="${escapeHtml(item.id)}">
              <span class="category-type-badge-wrap" aria-hidden="true">${renderCategoryTypeTile(categoryKey, item.id, item.badgeHtml || "")}</span>
              <span class="category-type-body">
                <span class="category-type-title">${item.titleHtml || item.title}</span>
                <span class="category-type-desc">${item.desc}</span>
                ${item.meta ? `<span class="category-type-meta">${escapeHtml(item.meta)}</span>` : ""}
              </span>
              ${compactMeta ? `<span class="category-type-meta-compact">${escapeHtml(compactMeta)}</span>` : ""}
              ${CATEGORY_CHEVRON_SVG}
            </button>
          `;
          }).join("")}
        </div>
        ${options.groupEndHtml?.[grp.label] || ""}
      </section>
    `).join("")}
  `;

  container.querySelectorAll("[data-open-cat-section]").forEach(btn => {
    btn.addEventListener("click", () => {
      const sectionId = btn.dataset.openCatSection;
      openCategoryPage(sectionId === "notation-intervals" ? "notation" : categoryKey, { sectionId });
    });
  });
}

/**
 * B6: Umschalter „Stufen (I–V) | Funktionen (T–S–D)“ auf den Kadenz-Stufenseiten. Gleiche Einstellung wie in den
 * App-Einstellungen (profile.harmonyLabels); ändert nur die Anzeige, nie Schlüssel oder Fortschritt.
 */
function renderHarmonyLabelsSegment() {
  const cur = state?.profile?.harmonyLabels === "functions" ? "functions" : "roman";
  const opts = [
    { key: "roman", label: tr("Stufen (I–V)", "Degrees (I–V)") },
    { key: "functions", label: tr("Funktionen (T–S–D)", "Functions (T–S–D)") }
  ];
  return `
    <div class="notation-key-toolbar category-harmony-labels-toolbar">
      <div class="notation-key-quick-group">
        <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(tr("Akkordbezeichnung", "Chord labels"))}">
          ${opts.map(o => `
            <button type="button" class="k-filter-pill${o.key === cur ? " active" : ""}" data-category-harmony-labels="${o.key}" aria-pressed="${o.key === cur}">${escapeHtml(o.label)}</button>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function bindHarmonyLabelsSegment(container) {
  container.querySelectorAll("[data-category-harmony-labels]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;
      setHarmonyLabelsPreference(btn.dataset.categoryHarmonyLabels);
      container.querySelectorAll("[data-category-harmony-labels]").forEach(b => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    });
  });
}

/** Einheitliche Ein/Aus-Optionskarte im Clean-Design (weißer Block + .account-switch) für Übungs-Unterseiten */
function renderCategorySwitchCard({ id, title, sub = "", checked = false, dataAttr = "" }) {
  const safeId = escapeHtml(id);
  const labelId = `${safeId}Label`;
  const subId = `${safeId}Sub`;
  return `
    <div class="category-option-card">
      <div class="category-option-row" data-category-switch-row>
        <div class="category-option-text">
          <span class="category-option-title" id="${labelId}">${escapeHtml(title)}</span>
          ${sub ? `<span class="category-option-sub" id="${subId}">${escapeHtml(sub)}</span>` : ""}
        </div>
        <button
          type="button"
          class="account-switch"
          role="switch"
          aria-checked="${checked ? "true" : "false"}"
          aria-labelledby="${labelId}"
          ${sub ? `aria-describedby="${subId}"` : ""}
          ${dataAttr}
        ></button>
      </div>
    </div>
  `;
}

function bindCategorySwitchCard(container, selector, onToggle) {
  const sw = container?.querySelector(selector);
  if (!sw) return;
  const row = sw.closest("[data-category-switch-row]");
  sw.addEventListener("click", () => {
    const next = sw.getAttribute("aria-checked") !== "true";
    sw.setAttribute("aria-checked", String(next));
    onToggle(next);
  });
  if (row) {
    row.addEventListener("click", event => {
      if (event.target.closest("button, a, input, select")) return;
      sw.click();
    });
  }
}

/** Speichert die Anzeige-Option für Kadenz-Stufen und zeichnet offene Ansichten neu */
function setHarmonyLabelsPreference(value) {
  if (!state?.profile) return;
  const next = value === "functions" ? "functions" : "roman";
  if (state.profile.harmonyLabels === next) return;
  state.profile.harmonyLabels = next;
  saveUserProfile(state.profile);
  if (typeof applyProfileDisplayChanges === "function") applyProfileDisplayChanges();
  if (typeof syncHarmonyLabelsSettingsUI === "function") syncHarmonyLabelsSettingsUI();
}

function syncHarmonyLabelsSettingsUI() {
  const cur = state?.profile?.harmonyLabels === "functions" ? "functions" : "roman";
  document.querySelectorAll("[data-harmony-labels]").forEach(btn => {
    const active = btn.dataset.harmonyLabels === cur;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderCadenceCategoryPage(container, activeSection, categoryKey) {
  const CADENCE_LEVELS = [
    { level: 1, title: tr("Stufe 1: Basis", "Level 1: Basics"),              sub: tr("I, IV, V und vi", "I, IV, V & vi") },
    { level: 2, title: tr("Stufe 2: Diatonisch", "Level 2: Diatonic"),       sub: tr("Alle leitereigenen Stufen", "All diatonic scale degrees") },
    { level: 3, title: tr("Stufe 3: Erweitert", "Level 3: Extended"),        sub: tr("Mit Zwischendominante & V7", "With secondary dominant & V7") },
    { level: 4, title: tr("Stufe 4: Jazz & Tritonus", "Level 4: Jazz & Tritone"), sub: tr("Inklusive Tritonussubstitution", "Including tritone substitution") }
  ];

  const MINOR_CADENCE_LEVELS = [
    { level: 1, title: tr("Stufe 1: Basis", "Level 1: Basics"),              sub: tr("i, iv, V und VI", "i, iv, V & VI") },
    { level: 2, title: tr("Stufe 2: Diatonisch", "Level 2: Diatonic"),       sub: tr("Alle leitereigenen Stufen inkl. v und V", "All diatonic degrees incl. v & V") },
    { level: 3, title: tr("Stufe 3: Erweitert", "Level 3: Extended"),        sub: tr("Mit V7, V/V & Neapolitaner", "With V7, V/V & Neapolitan") },
    { level: 4, title: tr("Stufe 4: Jazz & Tritonus", "Level 4: Jazz & Tritone"), sub: tr("Moll-ii–V & Tritonussubstitution", "Minor ii–V & tritone substitution") }
  ];

  // B6: Stufe 5 (Umkehrungen) steht als eigener Abschnitt unter den Stufen 1–4 (eigene „Als Nächstes“-Folge)
  const INVERSION_LEVEL = {
    level: 5,
    title: tr("Stufe 5: Umkehrungen", "Level 5: Inversions"),
    sub: tr("I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶ & V⁶₅ – Akkord samt Stellung", "I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶ & V⁶₅ – chord and position")
  };
  const MINOR_INVERSION_LEVEL = {
    level: 5,
    title: tr("Stufe 5: Umkehrungen", "Level 5: Inversions"),
    sub: tr("i⁶, i⁶₄–V, ii°⁶, iiø⁶₅, V⁶ & V⁶₅ – Akkord samt Stellung", "i⁶, i⁶₄–V, ii°⁶, iiø⁶₅, V⁶ & V⁶₅ – chord and position")
  };
  const ENDING_LEVELS = [
    { level: 1, title: tr("Stufe 1: Ganz- oder Halbschluss", "Level 1: Authentic or Half"), sub: tr("Endet die Phrase auf der Tonika oder offen auf der Dominante?", "Does the phrase end on the tonic or stay open on the dominant?") },
    { level: 2, title: tr("Stufe 2: + Trugschluss", "Level 2: + Deceptive"), sub: tr("Die Dominante biegt überraschend auf die Parallele ab", "The dominant swerves surprisingly to the relative chord") },
    { level: 3, title: tr("Stufe 3: Alle vier Schlussarten", "Level 3: All Four Cadences"), sub: tr("Dazu der Plagalschluss (Subdominante → Tonika)", "Plus the plagal cadence (subdominant → tonic)") },
    { level: 4, title: tr("Stufe 4: Mit Umkehrungen", "Level 4: With Inversions"), sub: tr("Alle vier mit Sextakkorden, Quartsextvorhalt und V⁷", "All four with first inversions, cadential six-four and V⁷") }
  ];

  // Dur und Moll sind keine eigenen Typen: Die Auswahl zeigt „Ziel: Takt 4“ und „Zufälliger Takt“,
  // Dur/Moll wählt die Segment-Leiste auf der Stufen-Seite. Die vier Abschnitts-IDs bleiben (Verlauf, Mixe, Entdecker).
  const levelsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("cadence").levels.length })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const endingsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("cadence-endings").levels.length })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const CADENCE_TYPES = [
    {
      id: "major-last",
      posMode: "last",
      tonality: "major",
      title: tr("Letzter Akkord gesucht", "Find the Last Chord"),
      headerTitle: tr("Dur • Letzter Akkord gesucht", "Major • Find the Last Chord"),
      sectionTitle: tr("Übungen zu Kadenzen • Letzter Akkord gesucht", "Cadence Exercises • Find the Last Chord"),
      desc: tr("Höre drei Takte Kontext und bestimme den Akkord in Takt 4", "Listen to three bars of context and identify the chord in bar 4"),
      meta: levelsMeta
    },
    {
      id: "major-random",
      posMode: "random",
      tonality: "major",
      title: tr("Zufälliger Takt", "Random Bar"),
      headerTitle: tr("Dur • Zufälliger Takt", "Major • Random Bar"),
      sectionTitle: tr("Übungen zu Kadenzen • Zufälliger Takt", "Cadence Exercises • Random Bar"),
      desc: tr("Der fehlende Akkord steht an einer zufälligen Stelle (Takt 1–4)", "The missing chord appears in a random position (Bars 1–4)"),
      meta: levelsMeta
    },
    {
      id: "minor-last",
      posMode: "last",
      tonality: "minor",
      title: tr("Letzter Akkord gesucht", "Find the Last Chord"),
      headerTitle: tr("Moll • Letzter Akkord gesucht", "Minor • Find the Last Chord"),
      sectionTitle: tr("Moll-Kadenzen • Letzter Akkord gesucht", "Minor Cadences • Find the Last Chord"),
      desc: tr("Dieselben Übungen in Moll-Tonarten: Höre drei Takte Kontext und bestimme den Akkord in Takt 4", "The same exercises in minor keys: listen to three bars of context and identify the chord in bar 4"),
      meta: levelsMeta
    },
    {
      id: "minor-random",
      posMode: "random",
      tonality: "minor",
      title: tr("Zufälliger Takt", "Random Bar"),
      headerTitle: tr("Moll • Zufälliger Takt", "Minor • Random Bar"),
      sectionTitle: tr("Moll-Kadenzen • Zufälliger Takt", "Minor Cadences • Random Bar"),
      desc: tr("Der fehlende Moll-Akkord steht an einer zufälligen Stelle (Takt 1–4)", "The missing minor-key chord appears in a random position (Bars 1–4)"),
      meta: levelsMeta
    },
    {
      id: "major-endings",
      posMode: "endings",
      tonality: "major",
      title: tr("Schlussarten", "Cadence Endings"),
      headerTitle: tr("Dur • Schlussarten", "Major • Cadence Endings"),
      sectionTitle: tr("Schlussarten erkennen", "Identify Cadence Endings"),
      desc: tr("Höre vier Takte und benenne, wie die Phrase endet: Ganz-, Halb-, Trug- oder Plagalschluss", "Listen to four bars and name how the phrase ends: authentic, half, deceptive or plagal"),
      meta: endingsMeta
    },
    {
      id: "minor-endings",
      posMode: "endings",
      tonality: "minor",
      title: tr("Schlussarten", "Cadence Endings"),
      headerTitle: tr("Moll • Schlussarten", "Minor • Cadence Endings"),
      sectionTitle: tr("Schlussarten in Moll", "Cadence Endings in Minor"),
      desc: tr("Dieselben Schlussarten in Moll-Tonarten – immer mit Dur-Dominante und Leitton", "The same cadence endings in minor keys – always with a major dominant and leading tone"),
      meta: endingsMeta
    }
  ];

  if (activeSection === "modulation") {
    state.activeCategorySectionTitle = getLocalizedMixModeLabel(activeSection);
    renderPhraseLevels(container, activeSection);
    return;
  }
  if (activeSection === "aural-cadence") return renderAuralLevels(container, activeSection);
  if (activeSection === "jazz-progressions") {
    state.activeCategorySectionTitle = getLocalizedMixModeLabel(activeSection);
    renderJazzProgressionLevels(container);
    return;
  }
  if (activeSection === "cadence-dictation") {
    const title = getLocalizedMixModeLabel("cadence-dictation");
    state.activeCategorySectionTitle = title;
    renderCadenceDictationCategoryLevels(container, title, cadenceDictationHint());
    return;
  }
  const selectedCad = activeSection ? CADENCE_TYPES.find(t => t.id === activeSection) : null;
  if (!selectedCad) {
    state.activeCategorySection = null;
    const menuItems = ["last", "random", "endings"].map(pos => {
      const id = pickCategoryTonalitySectionId(categoryKey, t => `${t}-${pos}`);
      return CADENCE_TYPES.find(t => t.id === id);
    });
    menuItems.push({
      id: "modulation", title: getLocalizedMixModeLabel("modulation"), desc: phraseHint("modulation"),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("modulation").levels.length })
    });
    menuItems.push(auralSection("aural-cadence"));
    menuItems.push({
      id: "jazz-progressions", title: getLocalizedMixModeLabel("jazz-progressions"),
      desc: jazzProgressionHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("jazz-progressions").levels.length }),
      isBeginner: false
    });
    menuItems.push({
      id: "cadence-dictation",
      title: getLocalizedMixModeLabel("cadence-dictation"),
      desc: cadenceDictationHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("cadence-dictation").levels.length }),
      isBeginner: false
    });
    renderCategoryTypeMenu(container, categoryKey, menuItems);
  } else {
    _categoryTonalityPref.cadence = selectedCad.tonality;
    state.activeCategorySectionTitle = selectedCad.headerTitle;
    if (selectedCad.posMode === "endings") {
      container.innerHTML = `
        ${renderCategoryTonalitySegment(categoryKey, selectedCad.tonality, t => `${t}-endings`)}
        ${renderHarmonyLabelsSegment()}
        <div class="subpage-section">
          <h3 class="subpage-section-title">${selectedCad.sectionTitle}</h3>
          <p class="subpage-section-desc">${selectedCad.desc}</p>
          <div class="subpage-nodes-grid">
            ${ENDING_LEVELS.map(lv => `
              <button class="subpage-node-btn" data-launch-cadence-ending="${lv.level}" data-cadence-tonality="${selectedCad.tonality}" data-level-num="${lv.level}">
                <div class="node-circle"></div>
                <span class="node-title">${lv.title}</span>
                <span class="node-sub">${lv.sub}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
      bindCategoryTonalitySegment(container, categoryKey);
      bindHarmonyLabelsSegment(container);
      container.querySelectorAll("[data-launch-cadence-ending]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.setMode(btn.dataset.cadenceTonality === "minor" ? "cadence-endings-minor" : "cadence-endings");
          state.setCadenceEndingDifficulty(btn.dataset.launchCadenceEnding);
          state.exerciseReturnView = "category";
          switchView("exercise");
        });
      });
      return;
    }
    const levels = selectedCad.tonality === "minor" ? MINOR_CADENCE_LEVELS : CADENCE_LEVELS;
    const invLevel = selectedCad.tonality === "minor" ? MINOR_INVERSION_LEVEL : INVERSION_LEVEL;
    const isRandom = selectedCad.posMode === "random";
    const renderLevelBtn = lv => `
            <button class="subpage-node-btn" data-launch-cadence="${lv.level}" data-cadence-pos="${selectedCad.posMode}" data-cadence-tonality="${selectedCad.tonality}">
              <div class="node-circle"></div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${isRandom ? `${lv.sub} ${tr("(Zufallstakt)", "(Random Bar)")}` : lv.sub}</span>
            </button>
          `;
    container.innerHTML = `
      ${renderCategoryTonalitySegment(categoryKey, selectedCad.tonality, t => `${t}-${selectedCad.posMode}`)}
      ${renderHarmonyLabelsSegment()}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedCad.sectionTitle}</h3>
        <p class="subpage-section-desc">${selectedCad.desc}</p>
        <div class="subpage-nodes-grid">
          ${levels.map(renderLevelBtn).join("")}
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Umkehrungen &amp; Quartsextvorhalt", "Inversions &amp; Cadential Six-Four")}</h3>
        <p class="subpage-section-desc">${tr("Welcher Akkord – und welcher Ton liegt im Bass? Vierstimmiger Satz mit geführter Bassstimme", "Which chord – and which note is in the bass? Four-part writing with a moving bass line")}</p>
        <div class="subpage-nodes-grid">
          ${renderLevelBtn(invLevel)}
        </div>
      </div>
    `;
    bindCategoryTonalitySegment(container, categoryKey);
    bindHarmonyLabelsSegment(container);

    container.querySelectorAll("[data-launch-cadence]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode(btn.dataset.cadenceTonality === "minor" ? "cadence-minor" : "cadence");
        state.setDifficulty(btn.dataset.launchCadence);
        state.setCadencePos(btn.dataset.cadencePos);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function buildIntervalCategoryCatalog() {
  const INTERVAL_PLAY_SECTIONS = [
    {
      mode: "interval-melodic",
      title: tr("Melodische Intervalle (Aufwärts)", "Melodic Intervals (Ascending)"),
      desc: tr("Zwei Töne erklingen nacheinander vom Ausgangston nach oben", "Two notes played one after another, upward from the starting note"),
      circle: "circle-peach",
      dir: "up",
      isBeginner: true
    },
    {
      mode: "interval-melodic-down",
      title: tr("Melodische Intervalle (Abwärts)", "Melodic Intervals (Descending)"),
      desc: tr("Zwei Töne erklingen nacheinander vom Ausgangston nach unten", "Two notes played one after another, downward from the starting note"),
      circle: "circle-peach",
      dir: "down",
      isBeginner: true
    },
    {
      mode: "interval-harmonic",
      title: tr("Harmonische Intervalle", "Harmonic Intervals"),
      desc: tr("Beide Töne erklingen gleichzeitig als Zusammenklang", "Both notes sounded simultaneously in harmony"),
      circle: "circle-lilac",
      dir: null,
      isBeginner: true
    },
    {
      mode: "interval-drone",
      title: tr("Intervalle über Grundton-Fläche", "Intervals Over Root Pad"),
      desc: tr("Eine warme Streicher-Fläche hält den Grundton – nach kurzer Verzögerung erklingt der gesuchte Intervallton auf dem Klavier darüber", "A warm strings pad sustains the root pitch — after a short delay, piano plays the target interval tone above it"),
      circle: "circle-sage",
      dir: null,
      isBeginner: true
    }
  ];

  const groupListen = tr("Hören", "Listening", {
    fr: "Écoute", es: "Escucha", it: "Ascolto", nl: "Luisteren", da: "Lytning", no: "Lytting", pl: "Słuchanie", cs: "Poslech",
    tr: "Dinleme", uk: "Слухання", ur: "سننا", ar: "الاستماع", sv: "Lyssna", el: "Ακρόαση", fi: "Kuuntelu", pt: "Escuta", ja: "聴く", ko: "듣기", hu: "Hallgatás"
  });
  const groupActiveFree = tr("Aktiv & Frei", "Active & Custom", {
    fr: "Actif & libre", es: "Activo y libre", it: "Attivo e libero", nl: "Actief & Vrij", da: "Aktivt & frit", no: "Aktivt & fritt", pl: "Aktywne i własne", cs: "Aktivně a volně",
    tr: "Aktif ve serbest", uk: "Активно й вільно", ur: "فعال اور آزاد", ar: "نشط وحر", sv: "Aktivt och fritt", el: "Ενεργά και ελεύθερα", fi: "Aktiivinen ja vapaa", pt: "Ativo e livre", ja: "自分で演奏・自由設定", ko: "직접 연주와 자유 설정", hu: "Aktív és szabad"
  });

  const INTERVAL_TYPE_ITEMS = [
    ...INTERVAL_PLAY_SECTIONS.map(sec => ({
      id: sec.mode,
      group: groupListen,
      title: sec.title,
      desc: sec.desc,
      meta: tr("12 Stufen • Dur, Moll, Umfang & Chromatisch", "12 Levels • Major, Minor, Range & Chromatic"),
      isBeginner: sec.isBeginner
    })),
    {
      id: "intonation",
      group: groupListen,
      title: tr("Intonation: zu tief, sauber, zu hoch", "Intonation: Flat, In Tune, Sharp"),
      desc: tr(
        "Über einem Bordun erklingt ein zweiter Ton – ist er zu tief, sauber oder zu hoch? Schärft das Gehör für Schwebungen, wie es Streicher, Bläser und Chöre brauchen.",
        "A second tone sounds over a drone — is it flat, in tune or sharp? Trains your ear for beating, just as string, wind and choir musicians need it."
      ),
      meta: tr("5 Stufen • 35 bis 5 Cent", "5 Levels • 35 down to 5 cents"),
      isBeginner: false
    },
    { ...getNotationIntervalMenuItem(), group: groupActiveFree },
    {
      id: "interval-custom",
      group: groupActiveFree,
      title: tr("Freie Tonart & Modi", "Custom Key & Modes"),
      desc: tr(
        "Wähle deinen festen Grundton (oder Zufall), eine Tonleiter bzw. Kirchentonart und passe die abgefragten Intervalle beliebig an.",
        "Choose a fixed root key (or random), pick any scale or church mode, and customize which intervals are tested."
      ),
      meta: tr("Frei wählbar • alle 4 Spielarten", "Custom • all 4 playback modes"),
      isBeginner: false
    },
    {
      id: "sing-interval",
      group: groupActiveFree,
      title: getSingMatchModeTitle("sing-interval"),
      desc: tr(
        "Der Ausgangston erklingt, du singst das angezeigte Intervall – Lauscher hört über das Mikrofon zu und sagt dir, ob du getroffen hast.",
        "The root note plays, you sing the interval shown — Lauscher listens through the microphone and tells you whether you hit it."
      ),
      meta: tr("9 Stufen • mit Mikrofon", "9 Levels • with microphone"),
      isBeginner: false
    },
    {
      id: "midi-interval",
      group: groupActiveFree,
      title: typeof getMidiPlayModeTitle === "function" ? getMidiPlayModeTitle("midi-interval") : tr("Intervalle spielen", "Play Intervals"),
      desc: tr(
        "Der Ausgangston erklingt, du spielst das angezeigte Intervall auf deinem Keyboard oder Digitalpiano – ohne Instrument auf der Bildschirm-Klaviatur.",
        "The root note plays and you play the shown interval on your keyboard or digital piano — or on the on-screen keyboard without one."
      ),
      meta: tr("9 Stufen • Keyboard oder Bildschirm", "9 Levels • Keyboard or screen"),
      isBeginner: false
    }
  ];

  const getSectionCardGroups = (sec) => {
    return {
      major: [
        {
          lvl: 1,
          title: tr("Stufe 1: Einsteiger", "Level 1: Beginner"),
          sub: tr("Prime, gr. Terz, Quinte, Oktave", "Unison, Maj 3rd, 5th & Octave")
        },
        {
          lvl: 2,
          title: tr("Stufe 2: Dur 1–4", "Level 2: Major 1–4"),
          sub: tr("Untere Hälfte: Prime, gr. Sek., gr. Terz, Quarte", "Lower half: Unison, Maj 2nd, Maj 3rd, 4th")
        },
        {
          lvl: 3,
          title: tr("Stufe 3: Dur 5–8", "Level 3: Major 5–8"),
          sub: tr("Obere Hälfte: Quinte, gr. Sexte, gr. Sept., Oktave", "Upper half: 5th, Maj 6th, Maj 7th, Octave")
        },
        {
          lvl: 4,
          title: tr("Stufe 4: Dur-Tonleiter", "Level 4: Major Scale"),
          sub: tr("Alle 8 diatonischen Dur-Intervalle", "All 8 diatonic major intervals")
        }
      ],
      minor: [
        {
          lvl: 6,
          title: tr("Moll 1: Einsteiger", "Minor 1: Beginner"),
          sub: tr("Prime, kl. Terz, Quinte, Oktave", "Unison, Min 3rd, 5th & Octave")
        },
        {
          lvl: 7,
          title: tr("Moll 2: Moll 1–4", "Minor 2: Minor 1–4"),
          sub: tr("Untere Hälfte: Prime, gr. Sek., kl. Terz, Quarte", "Lower half: Unison, Maj 2nd, Min 3rd, 4th")
        },
        {
          lvl: 8,
          title: tr("Moll 3: Moll 5–8", "Minor 3: Minor 5–8"),
          sub: tr("Obere Hälfte: Quinte, kl. Sexte, kl. Sept., Oktave", "Upper half: 5th, Min 6th, Min 7th, Octave")
        },
        {
          lvl: 9,
          title: tr("Moll 4: Moll-Tonleiter", "Minor 4: Minor Scale"),
          sub: tr("Alle 8 Intervalle in natürlichem Moll", "All 8 natural minor intervals")
        }
      ],
      chromatic: [
        {
          lvl: 5,
          title: tr("Stufe 5: Chromatisch", "Level 5: Chromatic"),
          sub: tr("Alle 15 Intervalle bis zur None", "All 15 intervals up to a 9th")
        }
      ],
      range: [
        {
          lvl: 11,
          tileNum: 1,
          title: tr("Umfang 1: Bis zur Quinte", "Range 1: Up to the fifth"),
          sub: tr("kl. Sekunde bis reine Quinte (6 Intervalle)", "Minor 2nd to perfect 5th (6 intervals)")
        },
        {
          lvl: 12,
          tileNum: 2,
          title: tr("Umfang 2: Bis zur Oktave", "Range 2: Up to the octave"),
          sub: tr("kl. Sekunde bis Oktave ohne Tritonus (11 Intervalle)", "Minor 2nd to octave without tritone (11 intervals)")
        },
        {
          lvl: 13,
          tileNum: 3,
          title: tr("Umfang 3: Bis zur Oktave + Tritonus", "Range 3: Up to the octave + tritone"),
          sub: tr("kl. Sekunde bis Oktave inkl. Tritonus (12 Intervalle)", "Minor 2nd to octave incl. tritone (12 intervals)")
        }
      ]
    };
  };

  return { INTERVAL_PLAY_SECTIONS, INTERVAL_TYPE_ITEMS, getSectionCardGroups };
}

function renderIntervalSingSubpage(container, selectedIntItem, getSectionCardGroups) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const renderSingIntervalSubpage = () => {
    const curDir = ["up", "down", "mixed"].includes(state.settings.singIntervalDirection) ? state.settings.singIntervalDirection : "up";
    const sec = { circle: "circle-sage", dir: curDir === "mixed" ? null : curDir };
    const groups = getSectionCardGroups(sec);
    const renderSingCards = (cards) => cards.map(card => `
      <button class="subpage-node-btn" data-launch-sing-int="${card.lvl}">
        <div class="node-circle"></div>
        <span class="node-title">${card.title}</span>
        <span class="node-sub">${card.sub}</span>
      </button>
    `).join("");
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedIntItem.title)}</h3>
        <p class="subpage-section-desc">${selectedIntItem.desc}</p>
        <div class="notation-key-toolbar">
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("Richtung:", "Direction:")}</span>
            <div class="notation-key-quick-row">
              ${["up", "down", "mixed"].map(dir => `
                <button type="button" class="k-filter-pill${curDir === dir ? " active" : ""}" data-sing-int-dir="${dir}" aria-pressed="${curDir === dir}">
                  ${escapeHtml(getSingIntervalDirectionLabel(dir))}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Dur-Intervalle", "Major Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderSingCards(groups.major)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Moll-Intervalle", "Minor Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderSingCards(groups.minor)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Chromatisch (Alle 15 Intervalle)", "Chromatic (All 15 Intervals)")}</h3>
        <div class="subpage-nodes-grid">${renderSingCards(groups.chromatic)}</div>
      </div>
    `;
    container.querySelectorAll("[data-sing-int-dir]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.singIntervalDirection = btn.dataset.singIntDir;
        if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
        renderSingIntervalSubpage();
      });
    });
    container.querySelectorAll("[data-launch-sing-int]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("sing-interval");
        state.setSingMatchLevel("sing-interval", btn.dataset.launchSingInt);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
    markBeginnerExerciseNodes(container);
    markExerciseNodeProgress(container);
  };
  renderSingIntervalSubpage();
}

function renderIntervalMidiSubpage(container, selectedIntItem, getSectionCardGroups) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const renderMidiIntervalSubpage = () => {
    const curDir = ["up", "down", "mixed"].includes(state.settings.midiIntervalDirection) ? state.settings.midiIntervalDirection : "up";
    const sec = { circle: "circle-lilac", dir: curDir === "mixed" ? null : curDir };
    const groups = getSectionCardGroups(sec);
    const renderMidiCards = (cards) => cards.map(card => `
      <button class="subpage-node-btn" data-launch-midi-int="${card.lvl}">
        <div class="node-circle"></div>
        <span class="node-title">${card.title}</span>
        <span class="node-sub">${card.sub}</span>
      </button>
    `).join("");
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedIntItem.title)}</h3>
        <p class="subpage-section-desc">${selectedIntItem.desc}</p>
        <div class="notation-key-toolbar">
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("Richtung:", "Direction:")}</span>
            <div class="notation-key-quick-row">
              ${["up", "down", "mixed"].map(dir => `
                <button type="button" class="k-filter-pill${curDir === dir ? " active" : ""}" data-midi-int-dir="${dir}" aria-pressed="${curDir === dir}">
                  ${escapeHtml(getMidiIntervalDirectionLabel(dir))}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Dur-Intervalle", "Major Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderMidiCards(groups.major)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Moll-Intervalle", "Minor Intervals")}</h3>
        <div class="subpage-nodes-grid">${renderMidiCards(groups.minor)}</div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Chromatisch (Alle 15 Intervalle)", "Chromatic (All 15 Intervals)")}</h3>
        <div class="subpage-nodes-grid">${renderMidiCards(groups.chromatic)}</div>
      </div>
    `;
    container.querySelectorAll("[data-midi-int-dir]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.midiIntervalDirection = btn.dataset.midiIntDir;
        if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
        renderMidiIntervalSubpage();
      });
    });
    container.querySelectorAll("[data-launch-midi-int]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("midi-interval");
        state.setMidiPlayLevel("midi-interval", btn.dataset.launchMidiInt);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
    markBeginnerExerciseNodes(container);
    markExerciseNodeProgress(container);
  };
  renderMidiIntervalSubpage();
}

function renderIntervalIntonationSubpage(container, selectedIntItem) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const intonCards = Object.keys(INTONATION_LEVELS).map(Number).map(lvl => {
    const cfg = INTONATION_LEVELS[lvl];
    const refText = cfg.ref === "chord"
      ? tr("im Dur- & Moll-Akkord", "within major & minor chords")
      : tr("über dem Bordun", "over a drone");
    return `
      <button class="subpage-node-btn" data-launch-inton="${lvl}">
        <div class="node-circle circle-lilac node-circle-compact node-circle-nowrap" dir="ltr">±${cfg.cents[1]}</div>
        <span class="node-title">${tf("Stufe {lvl}: {lbl}", "Level {lvl}: {lbl}", { lvl, lbl: getIntonationLevelLabel(lvl) })}</span>
        <span class="node-sub">${getIntonationCentsRangeLabel(lvl)} • ${refText}</span>
      </button>
    `;
  }).join("");
  const intonationTheoryHeading = escapeHtml(tr("Theorie", "Theory", {
    fr: "Théorie", es: "Teoría", it: "Teoria", nl: "Theorie", da: "Teori", no: "Teori", pl: "Teoria", cs: "Teorie",
    tr: "Teori", uk: "Теорія", ur: "تھیوری", ar: "النظرية", sv: "Teori", el: "Θεωρία", fi: "Teoria", pt: "Teoria", ja: "理論", ko: "이론", hu: "Elmélet"
  }));
  const intonationTheoryTitle = escapeHtml(tr("Wissen: Intonation", "Theory: Intonation", {
    fr: "Théorie : Intonation", es: "Teoría: Entonación", it: "Teoria: Intonazione", nl: "Theorie: Intonatie", da: "Teori: Intonation", no: "Teori: Intonasjon",
    pl: "Teoria: Intonacja",
    cs: "Znalosti: Intonace", tr: "Teori: Entonasyon", uk: "Теорія: Інтонація",
    ur: "تھیوری: انٹونیشن", ar: "النظرية: التنغيم", sv: "Kunskap: Intonation", el: "Γνώσεις: Τονική ακρίβεια", fi: "Tietopankki: Intonaatio", pt: "Teoria: Afinação", ja: "理論：音の合い具合", ko: "지식: 인토네이션", hu: "Tudástár: intonáció"
  }));
  const intonationTheorySub = escapeHtml(getTheoryExamplesLabel());
  container.innerHTML = `
    <div class="subpage-section">
      <h3 class="subpage-section-title">${escapeHtml(selectedIntItem.title)}</h3>
      <p class="subpage-section-desc">${tr(
        "„Sauber“ heißt hier rein gestimmt zum Bezug (Terz 5:4, Quinte 3:2) – so intonieren Streicher, Bläser und Chöre über einem liegenden Ton. Mit Kopfhörern hörst du die Schwebung am deutlichsten.",
        "“In tune” means justly tuned to the reference (third 5:4, fifth 3:2) — the way strings, winds and choirs tune against a sustained tone. Headphones make the beating easiest to hear."
      )}</p>
      <div class="subpage-nodes-grid">${intonCards}</div>
    </div>
    <section class="cat-group cat-footer-group">
      <div class="cat-sec-head"><h3>${intonationTheoryHeading}</h3></div>
      <div class="category-types-list category-footer-card">
        <button id="openIntonationKnowledgeRefBtn" class="category-footer-row category-help-btn" type="button">
          <span class="category-footer-tile t-lilac" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </span>
          <span class="category-type-body">
            <span class="category-type-title">${intonationTheoryTitle}</span>
            <span class="category-type-desc">${intonationTheorySub}</span>
          </span>
          ${CATEGORY_CHEVRON_SVG}
        </button>
      </div>
    </section>
  `;
  container.querySelectorAll("[data-launch-inton]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.setIntonationLevel(btn.dataset.launchInton);
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
  document.getElementById("openIntonationKnowledgeRefBtn")?.addEventListener("click", () => {
    if (typeof openKnowledgeRef === "function") {
      openKnowledgeRef("intonation", { returnView: "category" });
    }
  });
}

function renderIntervalCustomSubpage(container, selectedIntItem) {
  state.activeCategorySectionTitle = selectedIntItem.title;
  const renderCustomIntervalSubpage = () => {
    const curRoot = String(state.settings.intervalCustomRoot ?? "random");
    const curScale = String(state.settings.intervalCustomScale || "ionian");
    const curScope = getEffectiveIntervalCustomScope(curScale, String(state.settings.intervalCustomScope || "full"));
    const activePool = getActiveIntervalCustomPool();
    const hasManualPool = Array.isArray(state.settings.intervalCustomPool)
      && isValidIntervalCustomPoolSize(state.settings.intervalCustomPool.length);
    const poolIsFull = activePool.length >= INTERVAL_CUSTOM_MAX_POOL;
    const rootOptions = ["random", ...Array.from({ length: 12 }, (_, pc) => String(pc))];
    const scaleIds = Object.keys(INTERVAL_SCALE_PRESETS);
    const scopeIds = getIntervalCustomScopeIds(curScale);
    const allIntervals = Object.keys(HARMONIC_DATA.intervals);
    const summaryBadge = getIntervalCustomBadgeLabel();

    container.innerHTML = `
      <div class="subpage-section">
        <div class="subpage-section-head-row">
          <h3 class="subpage-section-title">${tr("Freie Tonart & Modi (Eigenes Intervall-Training)", "Custom Key & Modes (Custom Interval Trainer)")}</h3>
          <div class="subpage-section-head-trail">
            <span class="subpage-section-key-pill">${escapeHtml(summaryBadge)}</span>
          </div>
        </div>
        <p class="subpage-section-desc">${tr(
          "Wähle deinen festen Grundton (oder Zufall), eine Tonleiter bzw. Kirchentonart und passe die abgefragten Intervalle beliebig an.",
          "Choose a fixed root key (or random), pick any scale or church mode, and customize which intervals are tested."
        )}</p>
        <div class="notation-key-toolbar">
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("1. Grundton / Tonart:", "1. Root / Key:")}</span>
            <div class="notation-key-quick-row">
              ${rootOptions.map(opt => `
                <button type="button" class="k-filter-pill${curRoot === opt ? " active" : ""}" aria-pressed="${curRoot === opt}" data-int-custom-root="${opt}">
                  ${escapeHtml(getIntervalCustomRootLabel(opt))}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("2. Tonleiter / Modus:", "2. Scale / Mode:")}</span>
            <div class="notation-key-quick-row">
              ${scaleIds.map(sid => `
                <button type="button" class="k-filter-pill${curScale === sid ? " active" : ""}" aria-pressed="${curScale === sid}" data-int-custom-scale="${sid}">
                  ${escapeHtml(getLocalizedIntervalCustomScaleLabel(sid))}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("3. Umfang / Ausschnitt:", "3. Scale Range:")}</span>
            <div class="notation-key-quick-row">
              ${scopeIds.map(sc => `
                <button type="button" class="k-filter-pill${curScope === sc && !hasManualPool ? " active" : ""}" aria-pressed="${curScope === sc && !hasManualPool}" data-int-custom-scope="${sc}">
                  ${escapeHtml(getLocalizedIntervalCustomScopeLabel(sc))}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="notation-key-quick-group">
            <span class="notation-key-quick-label">${tr("4. Aktive Intervalle (antippen zum An-/Abwählen, 2 bis 8):", "4. Active Intervals (tap to toggle, 2 to 8):")} <span class="int-custom-pool-count">${activePool.length}/${INTERVAL_CUSTOM_MAX_POOL}</span></span>
            <div class="notation-key-quick-row">
              ${allIntervals.map(intKey => {
                const def = getLocalizedIntervalDef(intKey);
                const isOn = activePool.includes(intKey);
                const isCapped = !isOn && poolIsFull;
                return `
                  <button type="button" class="k-filter-pill${isOn ? " active" : ""}${isCapped ? " is-capped" : ""}" data-int-custom-toggle="${intKey}" aria-pressed="${isOn}"${isCapped ? ' aria-disabled="true"' : ""}>
                    ${escapeHtml(def.short)}
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        ${renderCategorySwitchCard({
          id: "intCustomPlayCombo",
          title: tr("Nacheinander + zusammen", "Melodic + harmonic"),
          sub: tr("Aufwärts & abwärts: erst nacheinander, dann zusammen vorspielen", "Ascending & descending: play melodically first, then together"),
          checked: Boolean(state.settings.intervalMelodicThenHarmonic),
          dataAttr: "data-int-play-combo"
        })}

        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-int="interval-melodic" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-melodic")}
            <span class="node-title">${tr("Aufwärts (Eigene Auswahl)", "Ascending (Custom)")}</span>
            <span class="node-sub">${escapeHtml(summaryBadge)} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-int="interval-melodic-down" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-melodic-down")}
            <span class="node-title">${tr("Abwärts (Eigene Auswahl)", "Descending (Custom)")}</span>
            <span class="node-sub">${escapeHtml(summaryBadge)} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-int="interval-harmonic" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-harmonic")}
            <span class="node-title">${tr("Harmonisch (Eigene Auswahl)", "Harmonic (Custom)")}</span>
            <span class="node-sub">${escapeHtml(summaryBadge)} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-int="interval-drone" data-int-lvl="10">
            ${renderCategoryTypeTile("interval", "interval-drone")}
            <span class="node-title">${tr("Grundton-Fläche (Eigene Auswahl)", "Root Pad (Custom)")}</span>
            <span class="node-sub">${escapeHtml(summaryBadge)} • ${activePool.length} ${tr("Intervalle", "Intervals")}</span>
          </button>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-int-custom-root]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.intervalCustomRoot = btn.dataset.intCustomRoot;
        renderCustomIntervalSubpage();
      });
    });

    container.querySelectorAll("[data-int-custom-scale]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.intervalCustomScale = btn.dataset.intCustomScale;
        state.settings.intervalCustomScope = getEffectiveIntervalCustomScope(btn.dataset.intCustomScale, state.settings.intervalCustomScope);
        state.settings.intervalCustomPool = null;
        renderCustomIntervalSubpage();
      });
    });

    container.querySelectorAll("[data-int-custom-scope]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.settings.intervalCustomScope = btn.dataset.intCustomScope;
        state.settings.intervalCustomPool = null;
        renderCustomIntervalSubpage();
      });
    });

    container.querySelectorAll("[data-int-custom-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.intCustomToggle;
        const cur = getActiveIntervalCustomPool();
        let next;
        if (cur.includes(key)) {
          if (cur.length <= INTERVAL_CUSTOM_MIN_POOL) return;
          next = cur.filter(k => k !== key);
        } else {
          if (cur.length >= INTERVAL_CUSTOM_MAX_POOL) {
            showAppToast(tf(
              "Höchstens {n} Intervalle gleichzeitig – wähle erst eines ab.",
              "At most {n} intervals at once – deselect one first.",
              { n: INTERVAL_CUSTOM_MAX_POOL }
            ), "error");
            return;
          }
          next = Object.keys(HARMONIC_DATA.intervals).filter(k => cur.includes(k) || k === key);
        }
        state.settings.intervalCustomPool = next;
        renderCustomIntervalSubpage();
      });
    });

    bindCategorySwitchCard(container, "[data-int-play-combo]", next => {
      state.settings.intervalMelodicThenHarmonic = next;
      if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
    });

    container.querySelectorAll("[data-launch-int]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode(btn.dataset.launchInt);
        state.setIntervalDifficulty(btn.dataset.intLvl);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
    markBeginnerExerciseNodes(container);
  };
  renderCustomIntervalSubpage();
}

function renderIntervalStandardSubpage(container, selectedIntItem, INTERVAL_PLAY_SECTIONS, getSectionCardGroups) {
  const sec = INTERVAL_PLAY_SECTIONS.find(s => s.mode === selectedIntItem.id);
  state.activeCategorySectionTitle = sec.title;
  const isMelodicSec = sec.mode === "interval-melodic" || sec.mode === "interval-melodic-down";
  const showComboOption = isMelodicSec && !(typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled());
  const groups = getSectionCardGroups(sec);
  const renderIntCards = (cards) => cards.map(card => `
    <button class="subpage-node-btn" data-launch-int="${sec.mode}" data-int-lvl="${card.lvl}"${card.tileNum ? ` data-level-num="${card.tileNum}"` : ""}>
      <div class="node-circle"></div>
      <span class="node-title">${card.title}</span>
      <span class="node-sub">${card.sub}</span>
    </button>
  `).join("");

  container.innerHTML = `
    ${showComboOption ? renderCategorySwitchCard({
      id: "intMelodicPlayCombo",
      title: tr("Nacheinander + zusammen", "Melodic + harmonic"),
      sub: tr("Erst nacheinander, dann zusammen vorspielen", "Play melodically first, then together"),
      checked: Boolean(state.settings.intervalMelodicThenHarmonic),
      dataAttr: "data-int-play-combo"
    }) : ""}
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Dur-Intervalle", "Major Intervals")}</h3>
      <p class="subpage-section-desc">${sec.desc}</p>
      <div class="subpage-nodes-grid">${renderIntCards(groups.major)}</div>
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Moll-Intervalle", "Minor Intervals")}</h3>
      <p class="subpage-section-desc">${tr("Derselbe Aufbau in Natürlich Moll (mit kl. Terz, kl. Sexte & kl. Septime)", "The same progression in Natural Minor (with min 3rd, min 6th & min 7th)")}</p>
      <div class="subpage-nodes-grid">${renderIntCards(groups.minor)}</div>
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Nach Umfang (prüfungsnah)", "By range (exam-style)")}</h3>
      <p class="subpage-section-desc">${tr("Feste Intervallmengen ohne Prime – genau wie in den Umfangs-Prüfungen", "Fixed interval sets without unison — matching the range-based exams")}</p>
      <div class="subpage-nodes-grid">${renderIntCards(groups.range)}</div>
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Chromatisch (Alle 15 Intervalle)", "Chromatic (All 15 Intervals)")}</h3>
      <p class="subpage-section-desc">${tr("Volles Spektrum inkl. kl. Sekunde, Tritonus, kl./gr. Intervalle & Nonen", "Full spectrum incl. min 2nd, tritone, minor/major intervals & ninths")}</p>
      <div class="subpage-nodes-grid">${renderIntCards(groups.chromatic)}</div>
    </div>
  `;

  bindCategorySwitchCard(container, "[data-int-play-combo]", next => {
    state.settings.intervalMelodicThenHarmonic = next;
    if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
  });

  container.querySelectorAll("[data-launch-int]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.setMode(btn.dataset.launchInt);
      state.setIntervalDifficulty(btn.dataset.intLvl);
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
}

function renderIntervalCategoryPage(container, activeSection, categoryKey) {
  const { INTERVAL_PLAY_SECTIONS, INTERVAL_TYPE_ITEMS, getSectionCardGroups } = buildIntervalCategoryCatalog();
  const selectedIntItem = activeSection ? INTERVAL_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  if (!selectedIntItem) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, INTERVAL_TYPE_ITEMS);
  } else if (selectedIntItem.id === "sing-interval") {
    renderIntervalSingSubpage(container, selectedIntItem, getSectionCardGroups);
  } else if (selectedIntItem.id === "midi-interval") {
    renderIntervalMidiSubpage(container, selectedIntItem, getSectionCardGroups);
  } else if (selectedIntItem.id === "intonation") {
    renderIntervalIntonationSubpage(container, selectedIntItem);
  } else if (selectedIntItem.id === "interval-custom") {
    renderIntervalCustomSubpage(container, selectedIntItem);
  } else {
    renderIntervalStandardSubpage(container, selectedIntItem, INTERVAL_PLAY_SECTIONS, getSectionCardGroups);
  }
}

function renderChordsCategoryPage(container, activeSection, categoryKey) {
  const CHORD_QUALITY_SECTIONS = [
    {
      mode: "chord-arp-up",
      circleClass: "circle-sage",
      isBeginner: true,
      title: tr("Akkord-Arpeggio (Aufwärts ↗)", "Chord Arpeggio (Ascending ↗)"),
      desc: tr("Akkordtöne erklingen nacheinander von unten nach oben – ideal zum Heraushören einzelner Terzen &amp; Septimen", "Chord tones roll upward note by note — ideal for hearing every 3rd, 5th &amp; 7th clearly")
    },
    {
      mode: "chord-arp-down",
      circleClass: "circle-lilac",
      isBeginner: true,
      title: tr("Akkord-Arpeggio (Abwärts ↘)", "Chord Arpeggio (Descending ↘)"),
      desc: tr("Akkordtöne erklingen nacheinander von oben nach unten", "Chord tones cascade downward from top to bottom")
    },
    {
      mode: "interval-chords",
      circleClass: "circle-peach",
      isBeginner: true,
      title: tr("Akkorde (Gleichzeitig)", "Chords (Simultaneous)"),
      desc: tr("Drei bis fünf Töne gleichzeitig als Vollklang – von einfachen Dreiklängen bis zu Jazz-Akkorden", "Three to five notes sounded together as one chord — from simple triads to jazz voicings")
    }
  ];
  const CHORD_QUALITY_LEVELS = [
    { lvl: CHORD_ENTRY_LEVEL, badge: tr("D/m", "M/m"), title: tr("Einstieg: Dur oder Moll", "Starter level: Major or minor"), sub: tr("Nur zwei Klangfarben: hell oder weich?", "Just two colors: bright or soft?") },
    { lvl: 1, badge: "Δ",   title: tr("Stufe 1: Dreiklänge", "Level 1: Triads"),                            sub: tr("Dur, Moll, Vermindert &amp; Übermäßig", "Major, Minor, Diminished &amp; Augmented") },
    { lvl: 2, badge: "7",   title: tr("Stufe 2: Sept &amp; Sus", "Level 2: 7ths &amp; Sus"),                 sub: "+ sus4, Dom. 7, maj7 &amp; m7" },
    { lvl: 3, badge: "7♭5", title: tr("Stufe 3: Erweitert", "Level 3: Extended"),                            sub: tr("+ sus2, Halb- &amp; Vollverm., m(maj7)", "+ sus2, Half- &amp; Full-Dim, m(maj7)") },
    { lvl: 4, badge: "7♯9", title: tr("Stufe 4: Jazz &amp; Optionstöne", "Level 4: Jazz &amp; Tensions"),   sub: "+ maj9, 7♭9 &amp; 7♯9" }
  ];
  // Prüfungsnah: eigener Abschnitt (eigene „Als Nächstes“-Folge), Kachel-Ziffer 5 wie die Stufe
  const CHORD_QUALITY_EXAM_LEVELS = [
    {
      lvl: 5,
      title: tr("Stufe 5: Prüfungsnah vierstimmig", "Level 5: Exam-style four-part"),
      sub: tr("Dur, Moll, übermäßig, D7, maj7, m7, °7 + Sixte ajoutée (6, m6)", "Major, minor, augmented, dom7, maj7, m7, °7 + added sixth (6, m6)")
    }
  ];

  const chordListenGroup = tr("Hören", "Listening", {
    fr: "Écoute", es: "Escucha", it: "Ascolto", nl: "Luisteren", da: "Lytning", no: "Lytting", pl: "Słuchanie", cs: "Poslech",
    tr: "Dinleme", uk: "Слухання", ur: "سننا", ar: "الاستماع", sv: "Lyssna", el: "Ακρόαση", fi: "Kuuntelu", pt: "Escuta", ja: "聴く", ko: "듣기", hu: "Hallgatás"
  });
  const chordActiveGroup = tr("Aktiv spielen", "Play Active", {
    fr: "Jouer", es: "Tocar", it: "Suonare", nl: "Actief spelen", da: "Spil aktivt", no: "Spill aktivt", pl: "Granie", cs: "Aktivní hraní",
    tr: "Çalma", uk: "Грати", ur: "بجانا", ar: "العزف", sv: "Spela själv", el: "Παίξε ενεργά", fi: "Soita itse", pt: "Tocar", ja: "自分で弾く", ko: "직접 연주", hu: "Játssz te is"
  });

  const CHORD_TYPE_ITEMS = [
    ...CHORD_QUALITY_SECTIONS.map(sec => ({
      id: sec.mode,
      group: chordListenGroup,
      title: sec.title,
      titleHtml: (sec.mode === "chord-arp-up" || sec.mode === "chord-arp-down")
        ? formatStackedParenTitle(sec.title.replace(/\s+([↗↘]\))/, "\u00A0$1"))
        : undefined,
      desc: sec.desc,
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec(sec.mode).levels.length }),
      isBeginner: sec.isBeginner
    })),
    {
      id: "jazz-voicings",
      group: chordListenGroup,
      title: getLocalizedMixModeLabel("jazz-voicings"),
      desc: tr("Höre Terz, Septime und Optionstöne in verschiedenen Lagen.", "Hear thirds, sevenths and tensions in different voicings."),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("jazz-voicings").levels.length }),
      isBeginner: false
    },
    {
      id: "chord-inversions",
      group: chordListenGroup,
      title: tr("Akkordumkehrungen", "Chord Inversions"),
      desc: tr("Erkenne, welcher Akkordton ganz unten im Bass liegt (Grundstellung, 1., 2. oder 3. Umkehrung)", "Identify which chord tone sits lowest in the bass (Root Position, 1st, 2nd or 3rd Inversion)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("chord-inversions").levels.length }),
      isBeginner: false
    },
    {
      id: "chord-type-inversion",
      group: chordListenGroup,
      title: tr("Akkordtyp + Stellung", "Chord Quality + Inversion"),
      desc: tr("Bestimme beides zugleich: Welcher Akkord erklingt – und in welcher Stellung?", "Name both at once: which chord quality – and in which inversion?"),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("chord-type-inversion").levels.length }),
      isBeginner: false
    },
    {
      id: "midi-chord",
      group: chordActiveGroup,
      title: typeof getMidiPlayModeTitle === "function" ? getMidiPlayModeTitle("midi-chord") : tr("Akkorde greifen", "Play Chords"),
      desc: tr(
        "Greife den angezeigten Akkord (inkl. Umkehrungen & Vierklängen) auf deinem Keyboard oder Digitalpiano – ohne Instrument auf der Bildschirm-Klaviatur.",
        "Play the shown chord (including inversions & 7th chords) on your keyboard or digital piano — or on the on-screen keyboard without one."
      ),
      meta: tr("4 Stufen • Keyboard oder Bildschirm", "4 Levels • Keyboard or screen"),
      isBeginner: false
    }
  ];

  const selectedChordType = activeSection ? CHORD_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  if (!selectedChordType) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, CHORD_TYPE_ITEMS);
  } else if (selectedChordType.id === "jazz-voicings") {
    state.activeCategorySectionTitle = selectedChordType.title;
    renderJazzVoicingLevels(container, selectedChordType);
  } else if (selectedChordType.id === "midi-chord") {
    state.activeCategorySectionTitle = selectedChordType.title;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedChordType.title)}</h3>
        <p class="subpage-section-desc">${selectedChordType.desc}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="1">
            <div class="node-circle circle-lilac">Δ/m</div>
            <span class="node-title">${tr("Stufe 1: Dur &amp; Moll", "Level 1: Major &amp; Minor")}</span>
            <span class="node-sub">${tr("Dur- &amp; Moll-Dreiklänge in leichten Tonarten", "Major &amp; minor triads in easy keys")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="2">
            <div class="node-circle circle-lilac">°/+</div>
            <span class="node-title">${tr("Stufe 2: Alle Dreiklänge", "Level 2: All Triads")}</span>
            <span class="node-sub">${tr("Dur, Moll, Vermindert &amp; Übermäßig in allen 12 Tonarten", "Major, minor, diminished &amp; augmented in all 12 keys")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="3">
            <div class="node-circle circle-lilac node-circle-compact node-circle-nowrap">1/3/5</div>
            <span class="node-title">${tr("Stufe 3: Umkehrungen", "Level 3: Inversions")}</span>
            <span class="node-sub">${tr("Grundstellung, 1. &amp; 2. Umkehrung – Basston wird geprüft!", "Root pos., 1st &amp; 2nd inversion — bass note is checked!")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="midi-chord" data-chord-lvl="4">
            <div class="node-circle circle-lilac">7</div>
            <span class="node-title">${tr("Stufe 4: Vierklänge (Sept)", "Level 4: 7th Chords")}</span>
            <span class="node-sub">maj7, 7, m7 &amp; ø7</span>
          </button>
        </div>
      </div>
    `;
  } else if (selectedChordType.id === "chord-inversions") {
    state.activeCategorySectionTitle = selectedChordType.title;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Akkordumkehrungen", "Chord Inversions")}</h3>
        <p class="subpage-section-desc">${tr("Erkenne, welcher Akkordton ganz unten im Bass liegt (Grundstellung, 1., 2. oder 3. Umkehrung)", "Identify which chord tone sits lowest in the bass (Root Position, 1st, 2nd or 3rd Inversion)")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="1">
            <div class="node-circle circle-sage">1/3/5</div>
            <span class="node-title">${tr("Stufe 1: Dur-Dreiklang", "Level 1: Major Triad")}</span>
            <span class="node-sub">${tr("Grundstellung, 1. &amp; 2. Umkehrung", "Root Pos., 1st &amp; 2nd Inversion")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="2">
            <div class="node-circle circle-sage">${tr("D/m", "M/m")}</div>
            <span class="node-title">${tr("Stufe 2: Dur &amp; Moll", "Level 2: Major &amp; Minor")}</span>
            <span class="node-sub">${tr("Beide Dreiklangsfarben gemischt", "Major &amp; minor triads mixed")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="3">
            <div class="node-circle circle-sage">1–7</div>
            <span class="node-title">${tr("Stufe 3: Septakkorde (4)", "Level 3: 7th Chords (4)")}</span>
            <span class="node-sub">${tr("Vierstimmig inkl. 3. Umkehrung (Bass: 7)", "Four-note chords incl. 3rd Inv. (Bass: 7)")}</span>
          </button>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Vermindert &amp; vierstimmiger Satz", "Diminished &amp; four-part voicing")}</h3>
        <p class="subpage-section-desc">${tr("Jetzt auch der verminderte Dreiklang – danach vierstimmig mit verdoppeltem Ton in enger und weiter Lage", "Now with the diminished triad too – then in four parts with a doubled note in close and open voicing")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="4" data-level-num="4">
            <div class="node-circle"></div>
            <span class="node-title">${tr("Stufe 4: Dur, Moll &amp; vermindert", "Level 4: Major, Minor &amp; Diminished")}</span>
            <span class="node-sub">${tr("Grundstellung, Sext- &amp; Quartsextakkord", "Root position, first &amp; second inversion")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="5" data-level-num="5">
            <div class="node-circle"></div>
            <span class="node-title">${tr("Stufe 5: Vierstimmig, enge Lage", "Level 5: Four-Part, Close Voicing")}</span>
            <span class="node-sub">${tr("Oberstimmen innerhalb einer Oktave über dem Bass", "Upper voices within an octave above the bass")}</span>
          </button>
          <button class="subpage-node-btn" data-launch-chord="chord-inversions" data-chord-lvl="6" data-level-num="6">
            <div class="node-circle"></div>
            <span class="node-title">${tr("Stufe 6: Vierstimmig, weite Lage", "Level 6: Four-Part, Open Voicing")}</span>
            <span class="node-sub">${tr("Oberstimmen über mehr als eine Oktave gespreizt", "Upper voices spread over more than an octave")}</span>
          </button>
        </div>
      </div>
    `;
  } else if (selectedChordType.id === "chord-type-inversion") {
    state.activeCategorySectionTitle = selectedChordType.title;
    const typeInvLevels = [
      { lvl: 1, title: tr("Stufe 1: Dreiklänge", "Level 1: Triads"), sub: tr("Dur, Moll &amp; vermindert × Grundstellung, 1. &amp; 2. Umkehrung", "Major, minor &amp; diminished × root position, 1st &amp; 2nd inversion") },
      { lvl: 2, title: tr("Stufe 2: Dreiklänge vierstimmig", "Level 2: Four-Part Triads"), sub: tr("Wie Stufe 1 – in enger und weiter Lage", "As level 1 – in close and open voicing") },
      { lvl: 3, title: tr("Stufe 3: Septakkorde", "Level 3: Seventh Chords"), sub: tr("D7, maj7, m7 &amp; ø7 inkl. 3. Umkehrung", "Dom7, maj7, m7 &amp; ø7 incl. 3rd inversion") },
      { lvl: 4, title: tr("Stufe 4: Drei- &amp; Vierklänge", "Level 4: Triads &amp; Sevenths"), sub: tr("Alle sieben Akkordtypen, enge &amp; weite Lage", "All seven chord qualities, close &amp; open voicing") }
    ];
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedChordType.title)}</h3>
        <p class="subpage-section-desc">${tr("Tippe zuerst den Akkordtyp, dann die Stellung (oder umgekehrt) – richtig ist es erst, wenn beides stimmt.", "Tap the chord quality, then the inversion (or the other way round) – it only counts when both are right.")}</p>
        <div class="subpage-nodes-grid">
          ${typeInvLevels.map(lv => `
            <button class="subpage-node-btn" data-launch-chord="chord-type-inversion" data-chord-lvl="${lv.lvl}" data-level-num="${lv.lvl}">
              <div class="node-circle"></div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${lv.sub}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    const sec = CHORD_QUALITY_SECTIONS.find(s => s.mode === selectedChordType.id);
    state.activeCategorySectionTitle = sec.title;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedChordType.titleHtml || sec.title}</h3>
        <p class="subpage-section-desc">${sec.desc}</p>
        <div class="subpage-nodes-grid">
          ${CHORD_QUALITY_LEVELS.map(lv => `
            <button class="subpage-node-btn" data-launch-chord="${sec.mode}" data-chord-lvl="${lv.lvl}">
              <div class="node-circle ${sec.circleClass}">${lv.badge}</div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${lv.sub}</span>
            </button>
          `).join("")}
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Prüfungsnah", "Exam-style")}</h3>
        <p class="subpage-section-desc">${tr("Grundstellung, vierstimmig in enger Lage – das Akkordspektrum vieler Musikprüfungen", "Root position, four-part in close voicing – the chord range of many music exams")}</p>
        <div class="subpage-nodes-grid">
          ${CHORD_QUALITY_EXAM_LEVELS.map(lv => `
            <button class="subpage-node-btn" data-launch-chord="${sec.mode}" data-chord-lvl="${lv.lvl}" data-level-num="${lv.lvl}">
              <div class="node-circle"></div>
              <span class="node-title">${lv.title}</span>
              <span class="node-sub">${lv.sub}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (selectedChordType) {
    container.querySelectorAll("[data-launch-chord]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.launchChord;
        if (mode === "jazz-voicings") {
          applyModeAndLevelFromConfig({ mode, level: Number(btn.dataset.chordLvl) });
        } else {
          state.setMode(mode);
          if (mode === "chord-inversions") {
            state.setChordInversionDifficulty(btn.dataset.chordLvl);
          } else if (mode === "chord-type-inversion") {
            state.setChordTypeInversionDifficulty(btn.dataset.chordLvl);
          } else if (mode === "midi-chord") {
            state.setMidiPlayLevel("midi-chord", btn.dataset.chordLvl);
          } else {
            state.setChordDifficulty(btn.dataset.chordLvl);
          }
        }
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

// ---------- MELODIEN: Tonart und Umfang als Umschalter über den sechs Stufen ----------
// Der Fortschritt zählt je Variante (melody:Tonraum:Tonart:Umfang:Stil). Was in den ausgeblendeten Varianten
// schon geübt ist, steht deshalb als Zeile an der Stufe (renderMelodyVariantNote).

function getMelodyVariants() {
  const octaveModes = isExplorerModeEnabled() ? ["single"] : ["single", "multi"];
  return octaveModes.flatMap(octaveMode => ["fixed", "random"].map(keyMode => ({ keyMode, octaveMode })));
}

/** Zuletzt gewählte Variante. Mehrere Oktaven gibt es im Entdecker-Modus nicht. */
function getSelectedMelodyVariant() {
  return {
    keyMode: state.settings.melodyKeyMode === "random" ? "random" : "fixed",
    octaveMode: state.settings.melodyOctaveMode === "multi" && !isExplorerModeEnabled() ? "multi" : "single"
  };
}

/** Ohne tonality für alle Stufen zugleich („C-Dur / c-Moll“) */
function getMelodyKeyModeLabel(keyMode, tonality = null) {
  if (keyMode === "random") return tr("Zufallstonarten", "Random keys");
  return (tonality ? [tonality] : ["major", "minor"]).map(t => getKeyDisplayName("C", t)).join(" / ");
}

function getMelodyOctaveModeLabel(octaveMode) {
  return octaveMode === "multi" ? tr("Mehrere Oktaven", "Multi-Octave") : tr("1 Oktave", "1 Octave");
}

function renderMelodyVariantToolbar(variant) {
  const renderRow = (label, attr, options, current) => `
    <div class="notation-key-quick-group">
      <span class="notation-key-quick-label" aria-hidden="true">${escapeHtml(label)}</span>
      <div class="notation-key-quick-row" role="group" aria-label="${escapeHtml(label)}">
        ${options.map(([id, text]) => `
          <button type="button" class="k-filter-pill${id === current ? " active" : ""}" ${attr}="${id}" aria-pressed="${id === current}">${escapeHtml(text)}</button>
        `).join("")}
      </div>
    </div>`;
  const variants = getMelodyVariants();
  const keyModes = [...new Set(variants.map(v => v.keyMode))];
  const octaveModes = [...new Set(variants.map(v => v.octaveMode))];
  return `
    <div class="notation-key-toolbar melody-variant-toolbar">
      ${renderRow(tr("Tonart", "Key"), "data-melody-key-mode", keyModes.map(id => [id, getMelodyKeyModeLabel(id)]), variant.keyMode)}
      ${octaveModes.length > 1
        ? renderRow(tr("Umfang", "Range"), "data-melody-octave-mode", octaveModes.map(id => [id, getMelodyOctaveModeLabel(id)]), variant.octaveMode)
        : ""}
    </div>`;
}

function bindMelodyVariantToolbar(container, categoryKey, sectionId) {
  const bindRow = (attr, apply) => {
    container.querySelectorAll(`[${attr}]`).forEach(btn => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute(attr);
        const { keyMode, octaveMode } = { ...getSelectedMelodyVariant(), ...apply(value) };
        state.setMelodyConfig(state.settings.melodyRange, keyMode, octaveMode);
        openCategoryPage(categoryKey, { sectionId, skipHistoryPush: true });
        container.querySelector(`[${attr}="${value}"]`)?.focus({ preventScroll: true });
      });
    });
  };
  bindRow("data-melody-key-mode", keyMode => ({ keyMode }));
  bindRow("data-melody-octave-mode", octaveMode => ({ octaveMode }));
}

/** Zeile „Auch geübt: …“ an einer Melodie-Stufe, leer ohne Fortschritt in einer anderen Variante */
function renderMelodyVariantNote(btn) {
  const { launchMelody: range, melodyKey, melodyOctave, melodyStyle } = btn?.dataset || {};
  if (!range) return "";
  const tonality = MELODY_RANGE_CONFIG[range]?.tonality || "major";
  const chips = getMelodyVariants()
    .filter(v => v.keyMode !== melodyKey || v.octaveMode !== melodyOctave)
    .map(v => ({ ...v, status: getPracticeNodeStatus(`melody:${range}:${v.keyMode}:${v.octaveMode}:${melodyStyle}`) }))
    .filter(v => v.status)
    .map(({ keyMode, octaveMode, status }) => {
      const label = `${getMelodyKeyModeLabel(keyMode, tonality)}, ${getMelodyOctaveModeLabel(octaveMode)}`;
      return status === "mastered"
        ? `<span class="node-variant-chip is-mastered">${NODE_MASTERED_CHECK_SVG}${escapeHtml(label)}<span class="visually-hidden"> (${escapeHtml(tr("Sitzt sicher", "Mastered"))})</span></span>`
        : `<span class="node-variant-chip">${escapeHtml(label)}</span>`;
    });
  if (!chips.length) return "";
  return `<span class="node-variant-note"><span class="visually-hidden">, </span>${escapeHtml(tr("Auch geübt:", "Also practiced:"))} ${chips.join(" ")}</span>`;
}

function renderMelodyCategoryPage(container, activeSection, categoryKey) {
  const levelsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("melody").levels.length })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const MELODY_TYPE_ITEMS = [
    {
      id: "steady",
      title: tr("Gleichmäßig (Basis)", "Steady (Basics)"),
      desc: tr("4–8 gleichlange halbe Noten – voller Fokus auf Tonhöhen & Solfège-Stufen", "4–8 steady half notes — full focus on pitch & Solfège degrees"),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "rhythmic",
      title: tr("Rhythmische Melodie", "Rhythmic Melody"),
      desc: tr("4–12 Töne in echten Phrasen (4/4, 3/4 & 6/8) – der Rhythmus ist sichtbar vorgegeben", "4–12 notes in musical phrases (4/4, 3/4 & 6/8) — rhythm is shown as a guide"),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "dictation",
      title: tr("Kombi-Diktat", "Full Dictation"),
      desc: tr("Tonhöhe UND Notenlänge (♪, ♩, ♩., 𝅗𝅥) gemeinsam nach Gehör heraushören", "Identify both pitch AND note duration (♪, ♩, ♩., 𝅗𝅥) together by ear")
        .replace("(♪, ♩, ♩., 𝅗𝅥)", '<span class="nowrap-group">(♪, ♩, ♩., 𝅗𝅥)</span>'),
      meta: levelsMeta,
      isBeginner: false
    },
    ...MELODY_LISTENING_MODES.map(id => ({
      id, title: getLocalizedMixModeLabel(id), desc: phraseHint(id),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec(id).levels.length })
    })),
    auralSection("aural-features"),
    auralSection("sing-voice"),
    {
      id: "voice-listening",
      title: getLocalizedMixModeLabel("voice-listening"),
      desc: tr(
        "Zwei- und dreistimmige Sätze hören und die angesagte Ober-, Unter- oder Mittelstimme aus drei Notenbeispielen auswählen.",
        "Listen to two- and three-part textures and pick the announced upper, lower, or middle voice from three notated choices."
      ),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("voice-listening").levels.length }),
      isBeginner: false
    },
    {
      id: "jazz-phrases",
      title: getLocalizedMixModeLabel("jazz-phrases"),
      desc: jazzPhrasesHint(),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("jazz-phrases").levels.length }),
      isBeginner: false
    },
    {
      id: "sing-melody",
      title: getSingMatchModeTitle("sing-melody"),
      desc: tr(
        "Lauscher spielt 3 bis 5 langsame Töne vor, du singst die Melodie nach – mit Rückmeldung pro Ton über das Mikrofon.",
        "Lauscher plays 3 to 5 slow notes, you sing the melody back — with note-by-note microphone feedback."
      ),
      meta: tr("5 Stufen • mit Mikrofon", "5 Levels • with microphone"),
      isBeginner: false
    }
  ];

  const getMelodyRangeDesc = (range, style) => {
    if (MELODY_RANGE_CONFIG[range]?.longPhrase) {
      return style === "steady"
        ? tr("6 oder 8 Halbe mit Dreiklangssprüngen", "6 or 8 half notes with triad leaps")
        : tr("6–12 Töne mit Dreiklangssprüngen in 2–4 Takten (3/4, 4/4 oder 6/8)", "6–12 notes with triad leaps across 2–4 bars (3/4, 4/4 or 6/8)");
    }
    if (range === "harmonic-minor") return `<span dir="ltr">${getHarmonicMinorSolfegeRow()} · ${getSolfegeSyllableName("Do", "minor")}</span>`;
    if (style === "steady") {
      if (range === "do-fa") return tr("4 halbe Noten aus Do, Re, Mi und Fa – ideal für den Einstieg", "4 half notes from Do, Re, Mi, and Fa — ideal for getting started");
      if (range === "sol-do") return tr("4 halbe Noten im oberen Spannungsraum (Sol, La, Ti, Do)", "4 half notes in the upper tetrachord (Sol, La, Ti, Do)");
      return tr("4 halbe Noten über alle sieben Solfège-Stufen (Do bis Do)", "4 half notes across all seven Solfège degrees (Do to Do)");
    }
    if (style === "dictation") {
      if (range === "do-fa") return tr("4–5 Töne (Do–Fa): Erkenne Tonstufe UND Notenlänge (♪, ♩, ♩., 𝅗𝅥)", "4–5 notes (Do–Fa): identify pitch AND note duration (♪, ♩, ♩., 𝅗𝅥)")
        .replace("(♪, ♩, ♩., 𝅗𝅥)", '<span class="nowrap-group">(♪, ♩, ♩., 𝅗𝅥)</span>');
      if (range === "sol-do") return tr("4–6 Töne (Sol–Do): Rhythmus und Tonhöhe gemeinsam im Puls erfassen", "4–6 notes (Sol–Do): capture rhythm and pitch together in pulse");
      return tr("4–6 Töne über die ganze Tonart – vollständiges Melodiediktat", "4–6 notes across the full scale — complete melody dictation");
    }
    if (range === "do-fa") return tr("Musikalische 4–5-Ton-Phrasen aus Do, Re, Mi und Fa (4/4 & 3/4)", "Musical 4–5 note phrases from Do, Re, Mi, and Fa (4/4 & 3/4)");
    if (range === "sol-do") return tr("Rhythmische 4–6-Ton-Phrasen im oberen Raum (Sol, La, Ti, Do)", "Rhythmic 4–6 note phrases in the upper tetrachord (Sol, La, Ti, Do)");
    return tr("Ausdrucksstarke 4–6-Ton-Melodien über alle Stufen (Do bis Do)", "Expressive 4–6 note melodies across all scale degrees (Do to Do)");
  };

  const MELODY_SECTIONS = [
    { range: "do-fa",  title: tr("Stufe 1: Do – Fa", "Level 1: Do – Fa") },
    { range: "sol-do", title: tr("Stufe 2: Sol – Do", "Level 2: Sol – Do") },
    { range: "full",   title: tr("Stufe 3: Ganze Tonart", "Level 3: Full Key") },
    { range: "harmonic-minor", title: `${formatLevelName(4)} · ${tr("Harmonisch Moll", "Harmonic Minor")}` },
    ...["long-major", "long-minor"].map((range, i) => ({
      range, title: `${formatLevelName(5 + i)} · ${getLocalizedMelodyRange(range).label}`
    }))
  ];

  const selectedMelType = activeSection ? MELODY_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  if (!selectedMelType) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, MELODY_TYPE_ITEMS);
  } else {
    if (isPhraseListeningMode(activeSection)) {
      state.activeCategorySectionTitle = selectedMelType.title;
      renderPhraseLevels(container, activeSection);
      return;
    }
    if (activeSection === "aural-features" || activeSection === "sing-voice") return renderAuralLevels(container, activeSection);
    if (selectedMelType.id === "voice-listening") {
      state.activeCategorySectionTitle = selectedMelType.title;
      renderVoiceListeningCategoryLevels(container, selectedMelType.title, selectedMelType.desc);
      return;
    }
    if (selectedMelType.id === "jazz-phrases") {
      state.activeCategorySectionTitle = selectedMelType.title;
      renderJazzPhraseCategoryLevels(container, selectedMelType.title, selectedMelType.desc);
      return;
    }
    if (selectedMelType.id === "sing-melody") {
      state.activeCategorySectionTitle = selectedMelType.title;
      const singMelodyLevels = getExerciseModeSpec("sing-melody").levels;
      container.innerHTML = `
        <div class="subpage-section">
          <h3 class="subpage-section-title">${escapeHtml(selectedMelType.title)}</h3>
          <p class="subpage-section-desc">${escapeHtml(selectedMelType.desc)}</p>
          <div class="subpage-nodes-grid">
            ${singMelodyLevels.map(lvl => `
              <button class="subpage-node-btn" data-launch-sing-melody="${lvl}">
                <div class="node-circle"></div>
                <span class="node-title">${escapeHtml(`${formatLevelName(lvl)} · ${getSingMelodyLevelLabel(lvl)}`)}</span>
                <span class="node-sub">${escapeHtml(getSingMelodyLevelDesc(lvl))}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
      container.querySelectorAll("[data-launch-sing-melody]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.setMode("sing-melody");
          state.setSingMatchLevel("sing-melody", btn.dataset.launchSingMelody);
          state.exerciseReturnView = "category";
          switchView("exercise");
        });
      });
      return;
    }
    state.settings.melodyStyle = selectedMelType.id;
    state.activeCategorySectionTitle = selectedMelType.title;
    const variant = getSelectedMelodyVariant();
    container.innerHTML = `
      ${renderMelodyVariantToolbar(variant)}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedMelType.title)}</h3>
        <p class="subpage-section-desc">${selectedMelType.desc}</p>
        <div class="subpage-nodes-grid">
          ${MELODY_SECTIONS.map(sec => `
            <button class="subpage-node-btn"
              data-launch-melody="${sec.range}"
              data-melody-key="${variant.keyMode}"
              data-melody-octave="${variant.octaveMode}"
              data-melody-style="${selectedMelType.id}">
              <div class="node-circle"></div>
              <span class="node-title">${sec.title}</span>
              <span class="node-sub">${getMelodyRangeDesc(sec.range, selectedMelType.id)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    bindMelodyVariantToolbar(container, categoryKey, activeSection);

    container.querySelectorAll("[data-launch-melody]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("melody");
        state.setMelodyConfig(
          btn.dataset.launchMelody,
          btn.dataset.melodyKey,
          btn.dataset.melodyOctave,
          selectedMelType.id
        );
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function renderSolfegeCategoryPage(container, activeSection, categoryKey) {
  // Eigene Tonart (17) hat einen separaten Menüeintrag.
  const levelsMeta = `${tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("solfege").levels.length - 1 })} • ${tr("Dur & Moll", "Major & Minor")}`;
  const SOLFEGE_TYPE_ITEMS = [
    {
      id: "major",
      title: tr("Tonstufen hören", "Hear Scale Degrees"),
      headerTitle: tr("Solfège • Dur", "Solfège • Major"),
      desc: tr("Höre die Dur-Kadenz (I–vi–IV–V) und erkenne die gespielte Tonstufe auf der Klaviatur", "Hear the major cadence (I–vi–IV–V) and identify the target scale degree on the keyboard"),
      menuDesc: tr("Eine Kadenz stellt die Tonart ein – erkenne die Stufe, die danach erklingt. In Dur oder Moll.", "A cadence sets the key – identify the degree that follows. In major or minor."),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "minor",
      title: tr("Tonstufen hören", "Hear Scale Degrees"),
      headerTitle: tr("Solfège • Moll", "Solfège • Minor"),
      desc: tr("Höre die Moll-Kadenz (i–VI–iv–V) und erkenne die gespielte Tonstufe in Natürlich Moll", "Hear the minor cadence (i–VI–iv–V) and identify the target degree in Natural Minor"),
      menuDesc: tr("Eine Kadenz stellt die Tonart ein – erkenne die Stufe, die danach erklingt. In Dur oder Moll.", "A cadence sets the key – identify the degree that follows. In major or minor."),
      meta: levelsMeta,
      isBeginner: true
    },
    {
      id: "custom",
      title: tr("Eigene Tonart (Dur & Moll)", "Custom Key (Major & Minor)"),
      titleHtml: formatStackedParenTitle(tr("Eigene Tonart (Dur & Moll)", "Custom Key (Major & Minor)")),
      desc: tr("Wähle beliebige Dur- oder Moll-Tonart, Tonraum & Oktavlage frei – auch direkt in der Übung jederzeit anpassbar", "Choose any major or minor key, scale half & octave register freely — also adjustable anytime inside the exercise"),
      meta: tr("Frei wählbar • Dur & Moll", "Custom • Major & Minor"),
      isBeginner: false
    },
    {
      id: "sing-degree",
      title: getSingMatchModeTitle("sing-degree"),
      desc: tr(
        "Eine Kadenz stellt die Tonart ein, dann singst du die angezeigte Stufe – Lauscher hört über das Mikrofon zu.",
        "A cadence sets the key, then you sing the degree shown — Lauscher listens through the microphone."
      ),
      meta: tr("6 Stufen • mit Mikrofon", "6 Levels • with microphone"),
      isBeginner: false
    }
  ];

  const bindSolfegeLaunchButtons = (root) => {
    root.querySelectorAll("[data-launch-solfege]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("solfege");
        state.setSolfegeDifficulty(btn.dataset.launchSolfege);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  };

  const selectedSolfType = activeSection ? SOLFEGE_TYPE_ITEMS.find(t => t.id === activeSection) : null;
  if (!selectedSolfType) {
    state.activeCategorySection = null;
    // Dur und Moll teilen sich einen Eintrag; die Segment-Leiste auf der Stufen-Seite wechselt
    const hearId = pickCategoryTonalitySectionId(categoryKey, t => t);
    const menuItems = SOLFEGE_TYPE_ITEMS
      .filter(item => item.id !== (hearId === "major" ? "minor" : "major"))
      .map(item => (item.menuDesc ? { ...item, desc: item.menuDesc } : item));
    renderCategoryTypeMenu(container, categoryKey, menuItems);
  } else if (selectedSolfType.id === "sing-degree") {
    state.activeCategorySectionTitle = selectedSolfType.title;
    const singDegreeCards = [
      { lvl: 1, title: tr("Stufe 1: Dreiklang", "Level 1: Triad") },
      { lvl: 2, title: tr("Stufe 2: Untere Hälfte", "Level 2: Lower Half") },
      { lvl: 3, title: tr("Stufe 3: Obere Hälfte", "Level 3: Upper Half") },
      { lvl: 4, title: tr("Stufe 4: Dur-Tonleiter", "Level 4: Major Scale") },
      { lvl: 5, title: tr("Stufe 5: Moll-Tonleiter", "Level 5: Minor Scale") },
      { lvl: 6, title: `${formatLevelName(6)} · ${tr("Harmonisch Moll", "Harmonic Minor")}` }
    ];
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${escapeHtml(selectedSolfType.title)}</h3>
        <p class="subpage-section-desc">${selectedSolfType.desc}</p>
        <div class="subpage-nodes-grid">
          ${singDegreeCards.map(card => `
            <button class="subpage-node-btn" data-launch-sing-degree="${card.lvl}">
              <div class="node-circle"></div>
              <span class="node-title">${card.title}</span>
              <span class="node-sub">${escapeHtml(card.lvl === 6 ? getHarmonicMinorSolfegeRow() : getSingDegreeLevelLabel(card.lvl))}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    container.querySelectorAll("[data-launch-sing-degree]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setMode("sing-degree");
        state.setSingMatchLevel("sing-degree", btn.dataset.launchSingDegree);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  } else if (selectedSolfType.id === "major") {
    _categoryTonalityPref.solfege = "major";
    state.activeCategorySectionTitle = selectedSolfType.headerTitle;
    container.innerHTML = `
      ${renderCategoryTonalitySegment(categoryKey, "major", t => t)}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Solfège • Dur", "Solfège • Major")}</h3>
        <p class="subpage-section-desc">${tr("Höre die Dur-Kadenz (I–vi–IV–V) und erkenne die gespielte Tonstufe auf der Klaviatur", "Hear the major cadence (I–vi–IV–V) and identify the target scale degree on the keyboard")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-solfege="1">
            <div class="node-circle circle-sage node-circle-compact">${getSolfegeRangeName("do-fa")}</div>
            <span class="node-title">${tr("Stufe 1: Do–Fa (C-Dur)", "Level 1: Do–Fa (C Major)")}</span>
            <span class="node-sub">${tr("Untere Hälfte (4 Töne), feste Tonart C-Dur", "Lower half (4 notes), fixed key C Major")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="2">
            <div class="node-circle circle-sage node-circle-compact">${getSolfegeRangeName("sol-do")}</div>
            <span class="node-title">${tr("Stufe 2: Sol–Do (C-Dur)", "Level 2: Sol–Do (C Major)")}</span>
            <span class="node-sub">${tr("Obere Hälfte (4 Töne), feste Tonart C-Dur", "Upper half (4 notes), fixed key C Major")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="3">
            <div class="node-circle circle-sage">C • 1</div>
            <span class="node-title">${tr("Stufe 3: C-Dur (1 Oktave)", "Level 3: C Major (1 Octave)")}</span>
            <span class="node-sub">${tr("Ganze Tonleiter, mittlere Höhe, feste Tonart C-Dur", "Full scale, middle register, fixed key C Major")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="4">
            <div class="node-circle circle-sage">? • 1</div>
            <span class="node-title">${tr("Stufe 4: Zufällige Tonart (1 Okt.)", "Level 4: Random Key (1 Oct.)")}</span>
            <span class="node-sub">${tr("Nicht C-Dur, fest für diese Sitzung", "Non-C key, fixed for this session")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="5">
            <div class="node-circle circle-peach">C • ∞</div>
            <span class="node-title">${tr("Stufe 5: C-Dur (Mehrere Oktaven)", "Level 5: C Major (Multi-Octave)")}</span>
            <span class="node-sub">${tr("Feste Tonart C-Dur, wechselnde Oktaven", "Fixed key C Major, shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="6">
            <div class="node-circle circle-peach">? • ∞</div>
            <span class="node-title">${tr("Stufe 6: Zufällige Tonart (Mehrere Okt.)", "Level 6: Random Key (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Nicht C-Dur (fest), wechselnde Oktaven", "Non-C key (fixed), shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="7">
            <div class="node-circle circle-lilac">${REFRESH_ICON_SVG} • 1</div>
            <span class="node-title">${tr("Stufe 7: Tonartwechsel (1 Oktave)", "Level 7: Key Changes (1 Octave)")}</span>
            <span class="node-sub">${tr("Neue Tonart nach jeder Antwort, 1 Okt.", "New key after every answer, 1 oct.")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="8">
            <div class="node-circle circle-lilac">${REFRESH_ICON_SVG} • ∞</div>
            <span class="node-title">${tr("Stufe 8: Tonartwechsel (Mehrere Okt.)", "Level 8: Key Changes (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Neue Tonart & Oktave nach jeder Antwort", "New key & octave after every answer")}</span>
          </button>
        </div>
      </div>
    `;
    bindSolfegeLaunchButtons(container);
    bindCategoryTonalitySegment(container, categoryKey);
  } else if (selectedSolfType.id === "minor") {
    _categoryTonalityPref.solfege = "minor";
    state.activeCategorySectionTitle = selectedSolfType.headerTitle;
    container.innerHTML = `
      ${renderCategoryTonalitySegment(categoryKey, "minor", t => t)}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Solfège • Moll", "Solfège • Minor")}</h3>
        <p class="subpage-section-desc">${tr("Höre die Moll-Kadenz (i–VI–iv–V) und erkenne die gespielte Tonstufe in Natürlich Moll", "Hear the minor cadence (i–VI–iv–V) and identify the target degree in Natural Minor")}</p>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-solfege="9">
            <div class="node-circle circle-lilac node-circle-compact">${getSolfegeRangeName("do-fa", "minor")}</div>
            <span class="node-title">${tr("Moll 1: Do–Fa (c-Moll)", "Minor 1: Do–Fa (C Minor)")}</span>
            <span class="node-sub">${tr("Untere Hälfte (Do, Re, Me, Fa), feste Tonart c-Moll", "Lower half (Do, Re, Me, Fa), fixed key C Minor")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="10">
            <div class="node-circle circle-lilac node-circle-compact">${getSolfegeRangeName("sol-do", "minor")}</div>
            <span class="node-title">${tr("Moll 2: Sol–Do (c-Moll)", "Minor 2: Sol–Do (C Minor)")}</span>
            <span class="node-sub">${tr("Obere Hälfte (Sol, Le, Te, Do), feste Tonart c-Moll", "Upper half (Sol, Le, Te, Do), fixed key C Minor")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="11">
            <div class="node-circle circle-lilac">c • 1</div>
            <span class="node-title">${tr("Moll 3: c-Moll (1 Oktave)", "Minor 3: C Minor (1 Octave)")}</span>
            <span class="node-sub">${tr("Ganze Moll-Tonleiter, mittlere Höhe, feste Tonart c-Moll", "Full minor scale, middle register, fixed key C Minor")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="12">
            <div class="node-circle circle-lilac">? • 1</div>
            <span class="node-title">${tr("Moll 4: Zufällige Tonart (1 Okt.)", "Minor 4: Random Key (1 Oct.)")}</span>
            <span class="node-sub">${tr("Nicht c-Moll, fest für diese Sitzung", "Non-C minor key, fixed for this session")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="13">
            <div class="node-circle circle-peach">c • ∞</div>
            <span class="node-title">${tr("Moll 5: c-Moll (Mehrere Oktaven)", "Minor 5: C Minor (Multi-Octave)")}</span>
            <span class="node-sub">${tr("Feste Tonart c-Moll, wechselnde Oktaven", "Fixed key C Minor, shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="14">
            <div class="node-circle circle-peach">? • ∞</div>
            <span class="node-title">${tr("Moll 6: Zufällige Tonart (Mehrere Okt.)", "Minor 6: Random Key (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Nicht c-Moll (fest), wechselnde Oktaven", "Non-C minor key (fixed), shifting octaves")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="15">
            <div class="node-circle circle-sage">${REFRESH_ICON_SVG} • 1</div>
            <span class="node-title">${tr("Moll 7: Tonartwechsel (1 Oktave)", "Minor 7: Key Changes (1 Octave)")}</span>
            <span class="node-sub">${tr("Neue Moll-Tonart nach jeder Antwort, 1 Okt.", "New minor key after every answer, 1 oct.")}</span>
          </button>

          <button class="subpage-node-btn" data-launch-solfege="16">
            <div class="node-circle circle-sage">${REFRESH_ICON_SVG} • ∞</div>
            <span class="node-title">${tr("Moll 8: Tonartwechsel (Mehrere Okt.)", "Minor 8: Key Changes (Multi-Oct.)")}</span>
            <span class="node-sub">${tr("Neue Moll-Tonart & Oktave nach jeder Antwort", "New minor key & octave after every answer")}</span>
          </button>
        </div>
      </div>
      <div class="subpage-section">
        <h3 class="subpage-section-title">${tr("Harmonisch Moll", "Harmonic Minor")}</h3>
        <div class="subpage-nodes-grid">
          <button class="subpage-node-btn" data-launch-solfege="18">
            <div class="node-circle circle-lilac">c • 1</div>
            <span class="node-title">${tr("c-Moll, 1 Oktave", "C Minor, 1 Octave")}</span>
            <span class="node-sub" dir="ltr">${getHarmonicMinorSolfegeRow()}</span>
          </button>
        </div>
      </div>
    `;
    bindSolfegeLaunchButtons(container);
    bindCategoryTonalitySegment(container, categoryKey);
  } else {
    state.activeCategorySectionTitle = selectedSolfType.title;
    const renderSolfegeCustomSection = () => {
      const curTonality = state.settings.solfegeCustomTonality === "minor" ? "minor" : "major";
      const curKey = String(state.settings.solfegeCustomKey || "C");
      const curRange = ["do-fa", "sol-do", "full"].includes(state.settings.solfegeCustomRange)
        ? state.settings.solfegeCustomRange
        : "full";
      const curOct = state.settings.solfegeCustomOctave === "multi" ? "multi" : "single";
      const keyOrder = ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];
      const rangeDefs = [
        { id: "do-fa",  label: adaptSolfegeRangeText(tr("Do–Fa (Untere Hälfte)", "Do–Fa (Lower Half)"), curTonality) },
        { id: "sol-do", label: adaptSolfegeRangeText(tr("Sol–Do (Obere Hälfte)", "Sol–Do (Upper Half)"), curTonality) },
        { id: "full",   label: adaptSolfegeRangeText(tr("Ganze Tonart (Do–Do)", "Full Scale (Do–Do)"), curTonality) }
      ];
      const summaryKey = curKey === "random"
        ? `${tr("Zufall", "Random")} (${curTonality === "minor" ? tr("Moll", "Minor") : tr("Dur", "Major")})`
        : getKeyDisplayName(curKey, curTonality);
      const summaryRange = getSolfegeRangeName(curRange, curTonality);
      const summaryOct = curOct === "multi" ? tr("Mehrere Okt.", "Multi-Oct.") : tr("1 Oktave", "1 Octave");

      container.innerHTML = `
        <div class="subpage-section">
          <h3 class="subpage-section-title">${tr("Eigene Tonart (Dur & Moll)", "Custom Key (Major & Minor)")}</h3>
          <p class="subpage-section-desc">${tr("Wähle beliebige Dur- oder Moll-Tonart, Tonraum & Oktavlage frei – auch direkt in der Übung jederzeit anpassbar", "Choose any major or minor key, scale half & octave register freely — also adjustable anytime inside the exercise")}</p>
          <div class="notation-key-toolbar">
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("1. Tongeschlecht:", "1. Tonality:")}</span>
              <div class="notation-key-quick-row">
                <button type="button" class="k-filter-pill${curTonality === "major" ? " active" : ""}" aria-pressed="${curTonality === "major"}" data-solf-custom-tonality="major">${tr("Dur", "Major")}</button>
                <button type="button" class="k-filter-pill${curTonality === "minor" ? " active" : ""}" aria-pressed="${curTonality === "minor"}" data-solf-custom-tonality="minor">${tr("Moll", "Minor")}</button>
              </div>
            </div>
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("2. Tonart:", "2. Key:")}</span>
              <div class="notation-key-quick-row">
                ${keyOrder.map(k => {
                  const lbl = k === "random" ? tr("Zufall", "Random") : getKeyDisplayName(k, curTonality);
                  return `<button type="button" class="k-filter-pill${k === curKey ? " active" : ""}" aria-pressed="${k === curKey}" data-solf-custom-key="${k}">${escapeHtml(lbl)}</button>`;
                }).join("")}
              </div>
            </div>
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("3. Tonraum:", "3. Scale Range:")}</span>
              <div class="notation-key-quick-row solfege-range-row">
                ${rangeDefs.map(r => `
                  <button type="button" class="k-filter-pill${r.id === curRange ? " active" : ""}" aria-pressed="${r.id === curRange}" data-solf-custom-range="${r.id}">${escapeHtml(r.label)}</button>
                `).join("")}
              </div>
            </div>
            <div class="notation-key-quick-group">
              <span class="notation-key-quick-label">${tr("4. Oktavlage:", "4. Octave Register:")}</span>
              <div class="notation-key-quick-row">
                <button type="button" class="k-filter-pill${curOct === "single" ? " active" : ""}" aria-pressed="${curOct === "single"}" data-solf-custom-oct="single">${tr("1 Oktave", "1 Octave")}</button>
                <button type="button" class="k-filter-pill${curOct === "multi" ? " active" : ""}" aria-pressed="${curOct === "multi"}" data-solf-custom-oct="multi">${tr("Mehrere Oktaven", "Multi-Octave")}</button>
              </div>
            </div>
          </div>

          <div class="subpage-nodes-grid" style="margin-top: 0.7rem;">
            <button class="subpage-node-btn" data-launch-solfege="17">
              <div class="node-circle circle-peach node-circle-compact">${tr("Frei", "Free")}</div>
              <span class="node-title">${tr("Solfège mit eigener Tonart starten", "Start Custom Key Solfège")}</span>
              <span class="node-sub">${escapeHtml(`${summaryKey} • ${summaryRange} • ${summaryOct}`)}</span>
            </button>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-solf-custom-tonality]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomTonality = btn.dataset.solfCustomTonality === "minor" ? "minor" : "major";
          renderSolfegeCustomSection();
        });
      });
      container.querySelectorAll("[data-solf-custom-key]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomKey = btn.dataset.solfCustomKey;
          renderSolfegeCustomSection();
        });
      });
      container.querySelectorAll("[data-solf-custom-range]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomRange = btn.dataset.solfCustomRange;
          renderSolfegeCustomSection();
        });
      });
      container.querySelectorAll("[data-solf-custom-oct]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.settings.solfegeCustomOctave = btn.dataset.solfCustomOct === "multi" ? "multi" : "single";
          renderSolfegeCustomSection();
        });
      });
      bindSolfegeLaunchButtons(container);
      markBeginnerExerciseNodes(container);
    };
    renderSolfegeCustomSection();
  }

}

function renderRhythmCategoryPage(container, activeSection, categoryKey) {
  const RHYTHM_SECTIONS = [
    {
      id: "rhythm-meter",
      title: tr("Taktart &amp; Metrum erkennen", "Time Signature &amp; Meter"),
      plainTitle: tr("Taktart & Metrum erkennen", "Time Signature & Meter"),
      desc: tr("Höre zwei Takte Percussion und erkenne den Grundschlag sowie die Takt-Betonung", "Hear two bars of percussion and identify the pulse and barline accent"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-meter" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Basis", "Level 1: Basics")}</span>
          <span class="node-sub">${tr("4/4-Takt vs. 3/4-Walzer", "4/4 Common Time vs. 3/4 Waltz")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-meter" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Unterteilung", "Level 2: Subdivisions")}</span>
          <span class="node-sub">${tr("2/4, 3/4, 4/4 &amp; 6/8-Wiegetakt", "2/4, 3/4, 4/4 &amp; compound 6/8")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-meter" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Ungerade Takte", "Level 3: Odd Meters")}</span>
          <span class="node-sub">${tr("Inklusive 5/4 (3+2) &amp; 7/8", "Including 5/4 (3+2) &amp; 7/8")}</span>
        </button>
      `
    },
    {
      id: "rhythm-dictation",
      title: tr("Rhythmus-Diktat", "Rhythm Dictation"),
      plainTitle: tr("Rhythmus-Diktat", "Rhythm Dictation"),
      desc: tr("Wähle erst einzelne Schläge, ab Stufe 5 ganze Takte nach Gehör.", "Identify individual beats by ear, then whole bars from level 5."),
      meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec("rhythm-dictation").levels.length }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Puls &amp; Pausen", "Level 1: Pulse &amp; Rests")}</span>
          <span class="node-sub">${tr("Viertel, Achtelpaar &amp; Pause", "Quarters, eighth-note pairs &amp; rests")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Offbeat &amp; Triolen", "Level 2: Offbeats &amp; Triplets")}</span>
          <span class="node-sub">${tr("+ „und“-Offbeat &amp; Achteltriole", "+ “and” offbeats &amp; eighth triplets")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Sechzehntel", "Level 3: Sixteenth Notes")}</span>
          <span class="node-sub">${tr("Vierer-, Achtel- &amp; 16tel-Kombis", "Four-16ths, 8th &amp; 16th combinations")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="4">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 4: Punkt. &amp; Synkopen", "Level 4: Dotted &amp; Syncopation")}</span>
          <span class="node-sub">${tr("Punktierte Achtel &amp; 16tel-Synkopen", "Dotted eighths &amp; 16th syncopations")}</span>
        </button>
        ${Object.keys(RHYTHM_BAR_LEVELS).map(level => `
          <button class="subpage-node-btn" data-launch-rhythm="rhythm-dictation" data-rhythm-lvl="${level}">
            <div class="node-circle"></div>
            <span class="node-title">${formatLevelName(level)} · ${getRhythmBarLevelLabel(level)}</span>
            <span class="node-sub">${getRhythmBarPrompt()}</span>
          </button>
        `).join("")}
      `
    },
    auralSection("aural-pulse"),
    {
      id: "rhythm-tap",
      title: tr("Rhythmus nachklopfen (Tap-Pad)", "Rhythm Tap-Back (Tap Pad)"),
      plainTitle: tr("Rhythmus nachklopfen (Tap-Pad)", "Rhythm Tap-Back (Tap Pad)"),
      desc: tr("1 Takt Vorzähler, 1 Takt Vorgabe – dann klopfst du den Rhythmus direkt auf dem Pad nach", "1 bar count-in, 1 bar prompt — then tap the rhythm back directly on the pad"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Puls-Anker", "Level 1: Pulse Anchor")}</span>
          <span class="node-sub">${tr("Viertel &amp; Pausen im 4/4-Takt", "Quarter notes &amp; rests in 4/4 time")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Achtel &amp; 3/4", "Level 2: Eighths &amp; 3/4")}</span>
          <span class="node-sub">${tr("Achtelpaare im 4/4 &amp; 3/4-Walzer", "Eighth pairs in 4/4 &amp; 3/4 waltz")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Synkopen &amp; Triolen", "Level 3: Syncopation &amp; Triplets")}</span>
          <span class="node-sub">${tr("Präzises Timing mit Offbeats &amp; Triolen", "Tight timing with offbeats &amp; triplets")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-lvl="4">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 4: Blindflug", "Level 4: Blind Mode")}</span>
          <span class="node-sub">${tr("Klick verstummt während deiner Runde", "Metronome drops out during your turn")}</span>
        </button>
      `
    },
    {
      id: "rhythm-tap-read",
      title: tr("Rhythmus vom Blatt tappen", "Tap Rhythms from Notation"),
      plainTitle: tr("Rhythmus vom Blatt tappen", "Tap Rhythms from Notation"),
      desc: tr("Der Rhythmus steht im Notensystem – ohne Vorspielen. Nach 1 Takt Vorzähler tippst du ihn zum Metronom auf das Pad.", "The rhythm is written on the staff — no demo. After a 1-bar count-in, tap it on the pad along with the metronome."),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="1">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 1: Viertel &amp; Pausen", "Level 1: Quarters &amp; Rests")}</span>
          <span class="node-sub">${tr("Vom Blatt im 4/4-Takt", "Sight-read in 4/4 time")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="2">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 2: Achtel &amp; 3/4", "Level 2: Eighths &amp; 3/4")}</span>
          <span class="node-sub">${tr("Achtelpaare im 4/4 &amp; 3/4", "Eighth pairs in 4/4 &amp; 3/4")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="3">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 3: Synkopen &amp; Triolen", "Level 3: Syncopation &amp; Triplets")}</span>
          <span class="node-sub">${tr("Offbeats &amp; Triolen lesen und tappen", "Read and tap offbeats &amp; triplets")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-tap" data-rhythm-read="1" data-rhythm-lvl="4">
          <div class="node-circle"></div>
          <span class="node-title">${tr("Stufe 4: Ohne Metronom", "Level 4: No Metronome")}</span>
          <span class="node-sub">${tr("Nach dem Vorzähler hältst du das Tempo allein", "After the count-in you keep the tempo yourself")}</span>
        </button>
      `
    },
    {
      id: "rhythm-groove",
      title: tr("Groove, Akzente &amp; Mikro-Timing", "Groove, Accents &amp; Micro-Timing"),
      plainTitle: tr("Groove, Akzente & Mikro-Timing", "Groove, Accents & Micro-Timing"),
      desc: tr("Spüre Groove-Stile, Offbeat-Akzente und feinste Verschiebungen im Band-Kontext", "Feel groove styles, offbeat accents, and subtle timing shifts in a band context"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="1">
          <div class="node-circle circle-peach node-circle-compact">Groove</div>
          <span class="node-title">${tr("Stufe 1: Groove-Stile", "Level 1: Groove Styles")}</span>
          <span class="node-sub">${tr("Marsch, Backbeat, Swing &amp; 3 gegen 2", "March, Backbeat, Swing &amp; 3-against-2")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="2">
          <div class="node-circle circle-peach">1 + 2</div>
          <span class="node-title">${tr("Stufe 2: Offbeat-Spürsinn", "Level 2: Offbeat Radar")}</span>
          <span class="node-sub">${tr("Exakten Cowbell-Akzent lokalisieren", "Pinpoint the exact cowbell accent")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="3">
          <div class="node-circle circle-peach node-circle-stack"><span>±55</span><span class="node-stack-sub">ms</span></div>
          <span class="node-title">${tr("Stufe 3: Mikro-Timing", "Level 3: Micro-Timing")}</span>
          <span class="node-sub">${tr("Zu früh, exakt („Pocket“) oder zu spät?", "Ahead, in the pocket, or laid back?")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-rhythm="rhythm-groove" data-rhythm-lvl="4">
          <div class="node-circle circle-peach node-circle-stack"><span>±28</span><span class="node-stack-sub">ms</span></div>
          <span class="node-title">${tr("Stufe 4: Profi-Timing", "Level 4: Pro Timing")}</span>
          <span class="node-sub">${tr("Feinste Abweichungen sicher heraushören", "Hear the tiniest timing shifts cleanly")}</span>
        </button>
      `
    }
  ].map(item => ({ ...item, titleHtml: formatStackedParenTitle(item.title) }));

  const rhythmListenGroup = tr("Hören & Takt", "Listening & Meter", {
    fr: "Écoute & mesure", es: "Escucha y compás", it: "Ascolto e metro", nl: "Luisteren & Maat", da: "Lytning & takt", no: "Lytting & takt", pl: "Słuchanie i metrum", cs: "Poslech a takt",
    tr: "Dinleme ve ölçü", uk: "Слухання й такт", ur: "سننا اور تال", ar: "الاستماع والإيقاع", sv: "Lyssna och takt", el: "Ακρόαση και μέτρο", fi: "Kuuntelu ja tahti", pt: "Escuta e compasso", ja: "聴く・拍子", ko: "듣기와 박자", hu: "Hallgatás és ütem"
  });
  const rhythmTapGroup = tr("Aktiv klopfen", "Tap Along", {
    fr: "Frapper le rythme", es: "Marcar el ritmo", it: "Batti il ritmo", nl: "Actief meetikken", da: "Klap med", no: "Klapp med", pl: "Wystukiwanie", cs: "Aktivní ťukání",
    tr: "Ritim vurma", uk: "Відстукування", ur: "تالی / ٹیپ", ar: "النقر الإيقاعي", sv: "Tryck själv", el: "Χτύπα μαζί", fi: "Taputa mukana", pt: "Bater junto", ja: "叩いて返す", ko: "직접 치기", hu: "Kopogj te is"
  });
  if (activeSection === "aural-pulse") return renderAuralLevels(container, activeSection);
  const selectedRhythm = activeSection ? RHYTHM_SECTIONS.find(s => s.id === activeSection) : null;
  if (!selectedRhythm) {
    state.activeCategorySection = null;
    const listenIds = new Set(["rhythm-meter", "rhythm-dictation", "rhythm-groove"]);
    const groupedRhythm = [
      ...RHYTHM_SECTIONS.filter(s => listenIds.has(s.id)).map(s => ({ ...s, group: rhythmListenGroup })),
      ...RHYTHM_SECTIONS.filter(s => !listenIds.has(s.id)).map(s => ({ ...s, group: rhythmTapGroup }))
    ];
    renderCategoryTypeMenu(container, categoryKey, groupedRhythm);
  } else {
    state.activeCategorySectionTitle = selectedRhythm.plainTitle;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedRhythm.titleHtml || selectedRhythm.title}</h3>
        <p class="subpage-section-desc">${selectedRhythm.desc}</p>
        ${selectedRhythm.id === "rhythm-dictation" && !isExplorerModeEnabled() ? renderCategorySwitchCard({
          id: "rhythmGuidedDictation",
          title: tr("Geführtes Vorspielen", "Guided playback"),
          sub: tr("Ab Stufe 5 erst alles, dann Takt für Takt, dann wieder alles abspielen", "From level 5, play the whole phrase, then each bar, then the whole phrase again"),
          checked: Boolean(state.settings.rhythmDictationGuided),
          dataAttr: "data-guided-dictation"
        }) : ""}
        <div class="subpage-nodes-grid">${selectedRhythm.cardsHtml}</div>
      </div>
    `;

    bindCategorySwitchCard(container, "[data-guided-dictation]", next => {
      state.settings.rhythmDictationGuided = next;
      rememberPracticeProgress();
    });
    container.querySelectorAll("[data-launch-rhythm]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setRhythmLevel(btn.dataset.launchRhythm, btn.dataset.rhythmLvl, btn.dataset.rhythmRead === "1");
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function renderProductionCategoryPage(container, activeSection, categoryKey) {
  const safetyBannerHtml = `
    <div class="prod-safety-banner">
      <strong>${tr("Schone deine Ohren:", "Protect your ears:")}</strong> ${tr("Die App begrenzt die Lautstärke automatisch und blendet Töne sanft ein und aus. Stell dein Gerät trotzdem auf eine angenehme, nicht zu laute Stufe – am besten mit Kopfhörern.", "The app limits the volume automatically and fades sounds in and out gently. Still, keep your device at a comfortable, not-too-loud level – ideally with headphones.")}
    </div>
  `;
  const PROD_SECTIONS = [
    {
      id: "prod-tone",
      group: tr("Grundlagen", "Fundamentals"),
      title: tr("Frequenzen erkennen (Reinton / Sinus)", "Frequency Recognition (Sine Wave)"),
      plainTitle: tr("Frequenzen erkennen (Sinus)", "Frequency Recognition (Sine)"),
      desc: tr("Trainiere dein absolutes Frequenz-Gefühl vom Subbass (63 Hz) bis in die Air-Höhen (12 kHz)", "Train absolute frequency recall from sub-bass (63 Hz) up to the air band (12 kHz)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-tone" data-prod-lvl="1">
          <div class="node-circle circle-sage node-circle-compact">5× Hz</div>
          <span class="node-title">${tr("Stufe 1: Basis", "Level 1: Basics")}</span>
          <span class="node-sub">125 Hz, 250 Hz, 1k, 2k, 4k</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-tone" data-prod-lvl="2">
          <div class="node-circle circle-sage node-circle-compact">${tr("8× Okt", "8× Oct")}</div>
          <span class="node-title">${tr("Stufe 2: Oktavbänder", "Level 2: Octave Bands")}</span>
          <span class="node-sub">${tr("63 Hz bis 8 kHz (Standard-EQ)", "63 Hz to 8 kHz (standard EQ)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-tone" data-prod-lvl="3">
          <div class="node-circle circle-sage node-circle-compact">12× Hz</div>
          <span class="node-title">${tr("Stufe 3: Profi-Raster", "Level 3: Pro Grid")}</span>
          <span class="node-sub">${tr("12 Bänder inkl. 800 Hz, 1,6k &amp; 12k", "12 bands incl. 800 Hz, 1.6k &amp; 12k")}</span>
        </button>
      `
    },
    {
      id: "prod-eq-noise",
      group: tr("Grundlagen", "Fundamentals"),
      title: tr("EQ-Boost im Pink Noise (Fortgeschritten)", "EQ Boost in Pink Noise (Advanced)"),
      plainTitle: tr("EQ-Boost im Pink Noise", "EQ Boost in Pink Noise"),
      desc: tr("Erst erklingt neutrales Rauschen, dann hebt ein Equalizer genau eine Frequenz an", "First you hear neutral noise, then an equalizer boosts exactly one frequency"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-eq-noise" data-prod-lvl="1">
          <div class="node-circle circle-lilac node-circle-compact">+10 dB</div>
          <span class="node-title">${tr("Stufe 1: Breiter EQ", "Level 1: Wide EQ")}</span>
          <span class="node-sub">${tr("Q 1,6 • 6 zentrale Mix-Bänder", "Q 1.6 • 6 core mix bands")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-noise" data-prod-lvl="2">
          <div class="node-circle circle-lilac node-circle-compact">${tr("+8,5 dB", "+8.5 dB")}</div>
          <span class="node-title">${tr("Stufe 2: Oktav-EQ", "Level 2: Octave EQ")}</span>
          <span class="node-sub">${tr("Q 2,6 • 8 Bänder (63 Hz – 8 kHz)", "Q 2.6 • 8 bands (63 Hz – 8 kHz)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-noise" data-prod-lvl="3">
          <div class="node-circle circle-lilac node-circle-compact">+7 dB</div>
          <span class="node-title">${tr("Stufe 3: Chirurgisch", "Level 3: Surgical")}</span>
          <span class="node-sub">${tr("Q 4,2 • 10 schmale Resonanzen", "Q 4.2 • 10 narrow resonances")}</span>
        </button>
      `
    },
    {
      id: "prod-soundstage",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Stereobild & Panorama", "Soundstage & Panorama"),
      plainTitle: tr("Stereobild & Panorama", "Soundstage & Panorama"),
      desc: tr("Orte einzelne Instrumente im nuancierten Panorama voller Studio-Mixes (am besten mit Kopfhörern)", "Pinpoint instruments across the nuanced stereo field of full studio mixes (best with headphones)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="1">
          <div class="node-circle circle-peach node-circle-compact">5× L/R</div>
          <span class="node-title">${tr("Stufe 1: 5 Zonen", "Level 1: 5 Zones")}</span>
          <span class="node-sub">${tr("L 100 · L 50 · C · R 50 · R 100", "L 100 · L 50 · C · R 50 · R 100")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="2">
          <div class="node-circle circle-peach node-circle-compact">7× L/R</div>
          <span class="node-title">${tr("Stufe 2: 7 Nuancen", "Level 2: 7 Nuances")}</span>
          <span class="node-sub">${tr("L 100 · L 65 · L 30 · C · R 30 · R 65 · R 100", "L 100 · L 65 · L 30 · C · R 30 · R 65 · R 100")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="3">
          <div class="node-circle circle-peach node-circle-compact">±15%</div>
          <span class="node-title">${tr("Stufe 3: Stufenlos", "Level 3: Continuous")}</span>
          <span class="node-sub">${tr("Freier Stereo-Regler im vollen Mix", "Free stereo slider inside a full mix")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-soundstage" data-prod-lvl="4">
          <div class="node-circle circle-peach node-circle-compact">3× Mix</div>
          <span class="node-title">${tr("Stufe 4: Ganze Bühne", "Level 4: Full Stage")}</span>
          <span class="node-sub">${tr("3 Instrumente gleichzeitig einordnen", "Map 3 instruments simultaneously")}</span>
        </button>
      `
    },
    {
      id: "prod-eq-mix",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("EQ im Band-Mix (Boost & Cut)", "EQ in Band Mix (Boost & Cut)"),
      plainTitle: tr("EQ im Band-Mix", "EQ in Band Mix"),
      desc: tr("Erkenne Anhebungen (+ Boost) und Absenkungen (− Cut) direkt in laufenden Band-Mixes mit Live-A/B-Vergleich", "Spot boosts (+ Boost) and cuts (− Cut) directly inside full band mixes with instant A/B comparison"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="1">
          <div class="node-circle circle-lilac node-circle-compact">+8 dB</div>
          <span class="node-title">${tr("Stufe 1: Boost im Mix", "Level 1: Boost in Mix")}</span>
          <span class="node-sub">${tr("5 Hauptbänder • +8 dB Anhebung", "5 core bands • +8 dB boost")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="2">
          <div class="node-circle circle-lilac node-circle-compact">±8 dB</div>
          <span class="node-title">${tr("Stufe 2: Boost oder Cut", "Level 2: Boost or Cut")}</span>
          <span class="node-sub">${tr("5 Hauptbänder • angehoben oder abgesenkt", "5 core bands • boosted or cut")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="3">
          <div class="node-circle circle-lilac node-circle-compact">7× ±</div>
          <span class="node-title">${tr("Stufe 3: Fein im Mix", "Level 3: Fine in Mix")}</span>
          <span class="node-sub">${tr("7 Bänder (125 Hz – 8 kHz) • schmaleres Q", "7 bands (125 Hz – 8 kHz) • narrower Q")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-eq-mix" data-prod-lvl="4">
          <div class="node-circle circle-lilac node-circle-compact">Spur</div>
          <span class="node-title">${tr("Stufe 4: Einzelspur im Mix", "Level 4: Single Track in Mix")}</span>
          <span class="node-sub">${tr("EQ auf einem Instrument mitten in der Band", "EQ on one instrument inside the band")}</span>
        </button>
      `
    },
    {
      id: "prod-balance",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Lautstärke-Balance", "Volume Balance"),
      plainTitle: tr("Lautstärke-Balance", "Volume Balance"),
      desc: tr("Höre Pegelunterschiede in dB heraus und gleiche einzelne oder zwei Spuren live per Fader an die Referenz an", "Spot level shifts in dB and match one or two tracks live with faders against the reference"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="1">
          <div class="node-circle circle-sage node-circle-compact">±6 dB</div>
          <span class="node-title">${tr("Stufe 1: 5 Pegel-Zonen", "Level 1: 5 Level Zones")}</span>
          <span class="node-sub">${tr("−6 · −3 · 0 · +3 · +6 dB im Band-Mix", "−6 · −3 · 0 · +3 · +6 dB in band mix")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="2">
          <div class="node-circle circle-sage node-circle-compact">±1,5 dB</div>
          <span class="node-title">${tr("Stufe 2: 7 feine Stufen", "Level 2: 7 Fine Steps")}</span>
          <span class="node-sub">${tr("Feine Nuancen bis ±1,5 dB im A/B-Vergleich", "Fine nuances down to ±1.5 dB in A/B")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="3">
          <div class="node-circle circle-sage node-circle-compact">Fader</div>
          <span class="node-title">${tr("Stufe 3: Live-Fader", "Level 3: Live Fader")}</span>
          <span class="node-sub">${tr("1 Spur live auf Referenz abgleichen (±1,5 dB)", "Match 1 track live to reference (±1.5 dB)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-balance" data-prod-lvl="4">
          <div class="node-circle circle-sage node-circle-compact">2× Mix</div>
          <span class="node-title">${tr("Stufe 4: 2-Spur-Fader", "Level 4: 2-Track Faders")}</span>
          <span class="node-sub">${tr("2 Instrumente gleichzeitig live einpegeln", "Balance 2 instruments live simultaneously")}</span>
        </button>
      `
    },
    {
      id: "prod-reverb",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Halltiefe & Raum", "Reverb Depth & Space"),
      plainTitle: tr("Halltiefe & Raum", "Reverb Depth & Space"),
      desc: tr("Höre die dritte Dimension im Mix: wie nah oder tief ein Instrument im Raum steht und wie groß die Hallfahne klingt", "Hear the third dimension in a mix: how close or far back an instrument sits and how large the room sounds"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="1">
          <div class="node-circle circle-peach node-circle-compact">3× Tief</div>
          <span class="node-title">${tr("Stufe 1: 3 Tiefen-Ebenen", "Level 1: 3 Depth Layers")}</span>
          <span class="node-sub">${tr("Vorn (trocken) · Mitte · Hinten im Mix", "Close (dry) · Mid · Far back in mix")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="2">
          <div class="node-circle circle-peach node-circle-compact">4× Tief</div>
          <span class="node-title">${tr("Stufe 2: 4 Tiefen-Stufen", "Level 2: 4 Depth Steps")}</span>
          <span class="node-sub">${tr("Klar gestaffelt von Trocken bis Kathedrale", "Clearly staged from Dry to Far Back")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="3">
          <div class="node-circle circle-peach node-circle-compact">Raum</div>
          <span class="node-title">${tr("Stufe 3: Raumgröße", "Level 3: Room Size")}</span>
          <span class="node-sub">${tr("Trocken · Kleiner Raum · Platte · Großer Saal", "Dry · Small Room · Plate · Concert Hall")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-reverb" data-prod-lvl="4">
          <div class="node-circle circle-peach node-circle-compact">3× Mix</div>
          <span class="node-title">${tr("Stufe 4: Tiefen-Bühne", "Level 4: Depth Stage")}</span>
          <span class="node-sub">${tr("3 Instrumente nach Tiefe staffeln", "Arrange 3 instruments by depth")}</span>
        </button>
      `
    },
    {
      id: "prod-comp",
      group: tr("Im Band-Mix", "In the Band Mix"),
      title: tr("Kompression & Dynamik", "Compression & Dynamics"),
      plainTitle: tr("Kompression & Dynamik", "Compression & Dynamics"),
      desc: tr("Höre Dynamik ohne Lautheits-Trick: Verdichtung, Stärke, Attack-Zeit und Kompressor-Charakter im Band-Mix", "Hear dynamics without loudness tricks: compression, amount, attack time, and compressor character in the band mix"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 4 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="1">
          <div class="node-circle circle-lilac node-circle-compact">A / B</div>
          <span class="node-title">${tr("Stufe 1: A oder B?", "Level 1: A or B?")}</span>
          <span class="node-sub">${tr("Welcher Band-Mix ist komprimiert?", "Which band mix is compressed?")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="2">
          <div class="node-circle circle-lilac node-circle-compact">Ratio</div>
          <span class="node-title">${tr("Stufe 2: Stärke", "Level 2: Amount")}</span>
          <span class="node-sub">${tr("Aus · Deutlich · Stark verdichtet", "Off · Clear · Heavily compressed")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="3">
          <div class="node-circle circle-lilac node-circle-compact">Attack</div>
          <span class="node-title">${tr("Stufe 3: Attack-Zeit", "Level 3: Attack Time")}</span>
          <span class="node-sub">${tr("Schnell (weich) vs. Langsam (knackig)", "Fast (soft) vs. Slow (snappy)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-prod="prod-comp" data-prod-lvl="4">
          <div class="node-circle circle-lilac node-circle-compact">Style</div>
          <span class="node-title">${tr("Stufe 4: Charakter", "Level 4: Character")}</span>
          <span class="node-sub">${tr("Punchy · Weich · Pumpend unterscheiden", "Distinguish Punchy · Smooth · Pumping")}</span>
        </button>
      `
    }
  ];

  const selectedProd = activeSection ? PROD_SECTIONS.find(s => s.id === activeSection) : null;
  if (!selectedProd) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, PROD_SECTIONS, { introHtml: safetyBannerHtml });
  } else {
    state.activeCategorySectionTitle = selectedProd.plainTitle;
    container.innerHTML = `
      ${safetyBannerHtml}
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedProd.title}</h3>
        <p class="subpage-section-desc">${selectedProd.desc}</p>
        <div class="subpage-nodes-grid">${selectedProd.cardsHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-launch-prod]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.setProdLevel(btn.dataset.launchProd, btn.dataset.prodLvl);
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

function renderModesCategoryPage(container, activeSection, categoryKey) {
  const MODES_SECTIONS = [
    {
      id: "modes-scale",
      title: tr("1. Modus / Tonleiter erkennen", "1. Mode / Scale Recognition"),
      plainTitle: tr("Modus / Tonleiter erkennen", "Mode / Scale Recognition"),
      desc: tr("Erst hörst du die neutrale Anker-Quinte (ohne Terz), dann die 8-tönige Tonleiter aufwärts", "First you hear a neutral open-fifth anchor (no 3rd), then the 8-note ascending scale"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: true,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="modes-scale" data-modes-lvl="1">
          <div class="node-circle circle-peach">4× C</div>
          <span class="node-title">${tr("Stufe 1: Basis-Modi", "Level 1: Core Modes")}</span>
          <span class="node-sub">${tr("Ionisch, Äolisch, Dorisch &amp; Mixolydisch", "Ionian, Aeolian, Dorian &amp; Mixolydian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-scale" data-modes-lvl="2">
          <div class="node-circle circle-peach">7× C</div>
          <span class="node-title">${tr("Stufe 2: Kirchentonarten", "Level 2: All 7 Modes")}</span>
          <span class="node-sub">${tr("Alle 7 Modi (+ Lydisch, Phrygisch, Lokrisch)", "All 7 modes (+ Lydian, Phrygian, Locrian)")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-scale" data-modes-lvl="3">
          <div class="node-circle circle-peach node-circle-stack"><span>7×</span><span class="node-stack-sub">Transp.</span></div>
          <span class="node-title">${tr("Stufe 3: Transponiert", "Level 3: Transposed")}</span>
          <span class="node-sub">${tr("Alle 7 Modi über wechselnde Grundtöne", "All 7 modes across changing roots")}</span>
        </button>
      `
    },
    {
      id: "modes-char",
      title: tr("2. Charakterton &amp; Klangfarbe", "2. Characteristic Note &amp; Color"),
      plainTitle: tr("Charakterton & Klangfarbe", "Characteristic Note & Color"),
      desc: tr("Erkenne den Modus direkt an seiner charakteristischen Reibung (♯4, ♭7, ♮6, ♭2, ♭5 oder ♯7)", "Recognize each mode immediately by its color tone (♯4, ♭7, ♮6, ♭2, ♭5, or ♯7)"),
      meta: tf("{n} Stufen", "{n} Levels", { n: 3 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="modes-char" data-modes-lvl="1">
          <div class="node-circle circle-sage node-circle-compact node-circle-nowrap">♯4/♭7</div>
          <span class="node-title">${tr("Stufe 1: Dur-Modi", "Level 1: Major Modes")}</span>
          <span class="node-sub">${tr("Ionisch vs. Lydisch vs. Mixolydisch", "Ionian vs. Lydian vs. Mixolydian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-char" data-modes-lvl="2">
          <div class="node-circle circle-sage node-circle-compact node-circle-nowrap">♮6/♭2</div>
          <span class="node-title">${tr("Stufe 2: Moll-Modi", "Level 2: Minor Modes")}</span>
          <span class="node-sub">${tr("Äolisch, Dorisch, Phrygisch &amp; Lokrisch", "Aeolian, Dorian, Phrygian &amp; Locrian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-char" data-modes-lvl="3">
          <div class="node-circle circle-sage node-circle-compact node-circle-nowrap">+Harm</div>
          <span class="node-title">${tr("Stufe 3: Gesamt-Spektrum", "Level 3: Full Spectrum")}</span>
          <span class="node-sub">${tr("Alle 7 Modi + Harmonisch Moll", "All 7 modes + Harmonic Minor")}</span>
        </button>
      `
    },
    {
      id: "modes-cadence",
      title: tr("3. Modale Kadenzen &amp; Akkordpendel", "3. Modal Cadences &amp; Chord Loops"),
      plainTitle: tr("Modale Kadenzen & Akkordpendel", "Modal Cadences & Chord Loops"),
      desc: tr("Akkordpendel: Zwei Akkorde wechseln sich immer wieder ab und machen so die Farbe eines Modus hörbar (z. B. i–IV, I–♭VII, I–II oder i–♭II).", "Chord loops: two chords alternate again and again, revealing the color of a mode (e.g. i–IV, I–♭VII, I–II or i–♭II)."),
      meta: tf("{n} Stufen", "{n} Levels", { n: 2 }),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="modes-cadence" data-modes-lvl="1">
          <div class="node-circle circle-lilac node-circle-stack"><span>4×</span><span class="node-stack-sub">${tr("Pendel", "Loop")}</span></div>
          <span class="node-title">${tr("Stufe 1: Standard-Akkordpendel", "Level 1: Standard Chord Loops")}</span>
          <span class="node-sub">${tr("Ionisch, Dorisch, Mixolydisch &amp; Äolisch", "Ionian, Dorian, Mixolydian &amp; Aeolian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="modes-cadence" data-modes-lvl="2">
          <div class="node-circle circle-lilac node-circle-stack"><span>6×</span><span class="node-stack-sub">${tr("Pendel", "Loop")}</span></div>
          <span class="node-title">${tr("Stufe 2: Alle 6 modalen Akkordpendel", "Level 2: All 6 Modal Chord Loops")}</span>
          <span class="node-sub">${tr("Inkl. Lydisch (I–II) &amp; Phrygisch (i–♭II)", "Incl. Lydian (I–II) &amp; Phrygian (i–♭II)")}</span>
        </button>
      `
    },
    {
      id: "midi-scale",
      title: tr("4. Tonleitern &amp; Modi spielen", "4. Play Scales &amp; Modes"),
      plainTitle: typeof getMidiPlayModeTitle === "function" ? getMidiPlayModeTitle("midi-scale") : tr("Tonleitern & Modi spielen", "Play Scales & Modes"),
      desc: tr(
        "Spiele die angezeigte Tonleiter oder Kirchentonart Schritt für Schritt aufwärts – auf deinem Keyboard, Digitalpiano oder der Bildschirm-Klaviatur.",
        "Play the shown scale or church mode step by step upward — on your keyboard, digital piano or the on-screen keyboard."
      ),
      meta: tr("3 Stufen • Keyboard oder Bildschirm", "3 Levels • Keyboard or screen"),
      isBeginner: false,
      cardsHtml: `
        <button class="subpage-node-btn" data-launch-modes="midi-scale" data-modes-lvl="1">
          <div class="node-circle circle-lilac">D/m</div>
          <span class="node-title">${tr("Stufe 1: Dur &amp; Moll", "Level 1: Major &amp; Minor")}</span>
          <span class="node-sub">${tr("Ionisch &amp; Äolisch über leichte Grundtöne", "Ionian &amp; Aeolian on easy roots")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="midi-scale" data-modes-lvl="2">
          <div class="node-circle circle-lilac">7×</div>
          <span class="node-title">${tr("Stufe 2: 7 Kirchentonarten", "Level 2: All 7 Modes")}</span>
          <span class="node-sub">${tr("Ionisch, Dorisch, Phrygisch, Lydisch, Mixolydisch, Äolisch, Lokrisch", "Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian")}</span>
        </button>
        <button class="subpage-node-btn" data-launch-modes="midi-scale" data-modes-lvl="3">
          <div class="node-circle circle-lilac">+5</div>
          <span class="node-title">${tr("Stufe 3: Erweitert &amp; alle 12 Tonarten", "Level 3: Extended &amp; All 12 Keys")}</span>
          <span class="node-sub">${tr("+ Harmonisch/Melodisch Moll &amp; Pentatonik", "+ Harmonic/Melodic Minor &amp; Pentatonic")}</span>
        </button>
      `
    }
  ];

  const selectedModes = activeSection ? MODES_SECTIONS.find(s => s.id === activeSection) : null;
  if (!selectedModes) {
    state.activeCategorySection = null;
    renderCategoryTypeMenu(container, categoryKey, MODES_SECTIONS);
  } else {
    state.activeCategorySectionTitle = selectedModes.plainTitle;
    container.innerHTML = `
      <div class="subpage-section">
        <h3 class="subpage-section-title">${selectedModes.title}</h3>
        <p class="subpage-section-desc">${selectedModes.desc}</p>
        <div class="subpage-nodes-grid">${selectedModes.cardsHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-launch-modes]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.launchModes;
        if (mode === "midi-scale") {
          state.setMode("midi-scale");
          state.setMidiPlayLevel("midi-scale", btn.dataset.modesLvl);
        } else {
          state.setModesLevel(mode, btn.dataset.modesLvl);
        }
        state.exerciseReturnView = "category";
        switchView("exercise");
      });
    });
  }

}

// Beim Zurückkehren können sich Tonumfang und Tempo im Programm geändert haben.
function syncWarmupCategoryOptions(container) {
  container.querySelectorAll("[data-select-warmup-voice]").forEach(btn => {
    const selected = btn.dataset.selectWarmupVoice === state.warmup.voiceRange;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });
  container.querySelectorAll("[data-launch-warmup]").forEach(btn => {
    const trail = btn.querySelector(".node-row-trail");
    if (!trail) return;
    const duration = getWarmupRemainingSec({ presetId: btn.dataset.launchWarmup, bpm: state.warmup.bpm });
    const time = trail.querySelector("time") || document.createElement("time");
    time.className = "warmup-duration";
    time.dateTime = `PT${duration}S`;
    time.textContent = formatSessionMMSS(duration);
    if (!time.parentNode) trail.appendChild(time);
  });
}

/** Singübungen anderer Kategorien, die sich nach dem Einsingen anbieten */
const WARMUP_SING_LINKS = Object.freeze([
  { category: "interval", id: "sing-interval", desc: () => tr("Ausgangston hören, dann das Intervall singen", "Hear the starting note, then sing the interval") },
  { category: "solfege", id: "sing-degree", desc: () => tr("Tonart hören, dann die Stufe singen", "Hear the key, then sing the degree") },
  { category: "melody", id: "sing-melody", desc: () => tr("Kurze Melodie hören und nachsingen", "Hear a short melody and sing it back") },
  { category: "melody", id: "sing-voice", desc: () => tr("Eine Stimme aus dem Zusammenklang heraushören und singen", "Pick one voice out of the texture and sing it") },
  { category: "notation", id: "sing-sight", desc: () => tr("Noten sehen und ohne Vorspielen singen", "See the notes and sing them without hearing them first") }
]);

function renderWarmupSingLinksHtml() {
  const links = WARMUP_SING_LINKS.filter(link => filterExplorerCategoryItems(link.category, [link]).length > 0);
  if (links.length === 0) return "";
  return `
    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("Weiter mit Singübungen", "Continue with singing exercises")}</h3>
      <p class="subpage-section-desc">${tr("Lauscher hört über das Mikrofon zu und sagt dir, ob du triffst.", "Lauscher listens through the microphone and tells you whether you hit the note.")}</p>
      <div class="subpage-nodes-grid">
        ${links.map(link => `
          <button class="subpage-node-btn" type="button" data-warmup-sing-link="${link.id}">
            ${renderCategoryTypeTile(link.category, link.id)}
            <span class="node-title">${escapeHtml(getSingMatchModeTitle(link.id))}</span>
            <span class="node-sub">${escapeHtml(link.desc())}</span>
          </button>
        `).join("")}
      </div>
    </div>`;
}

function renderWarmupCategoryPage(container, activeSection, categoryKey) {
  const voiceButtonsHtml = Object.values(WARMUP_VOICE_RANGES).map(vr => `
    <button class="warmup-range-btn ${vr.id === "mixed" ? "is-wide" : ""}" type="button" data-select-warmup-voice="${vr.id}">
      <span class="warmup-range-name">${tr(vr.de, vr.en)}</span>
      <span class="warmup-range-notes" dir="ltr">${tr(vr.subDe, vr.subEn)}</span>
    </button>
  `).join("");

  container.innerHTML = `
    <div class="subpage-section">
      <h3 id="warmupRangeTitle" class="subpage-section-title">${tr("1. Tonumfang wählen", "1. Choose Vocal Range")}</h3>
      <p class="subpage-section-desc">${tr("Passt Grundton und Modulationsbereich der Übungen an dich oder deinen Chor an", "Tailors starting pitch and modulation range to your voice or choir section")}</p>
      <div class="warmup-range-grid" role="group" aria-labelledby="warmupRangeTitle">${voiceButtonsHtml}</div>
    </div>

    <div class="subpage-section">
      <h3 class="subpage-section-title">${tr("2. Programm starten", "2. Start Routine")}</h3>
      <p class="subpage-section-desc">${tr("Geführtes Atem-, Sirenen- & Stimmtraining mit Live-Kurve, Klavier-/Chor-Begleitung und Halbton-Steuerung", "Guided breath, siren & vocal training with live curve, piano/choir accompaniment & semitone control")}</p>
      <div class="subpage-nodes-grid">
        ${WARMUP_PRESETS.map(p => `
          <button class="subpage-node-btn" type="button" data-launch-warmup="${p.id}">
            ${renderCategoryTypeTile("warmup", p.id, `<div class="node-circle ${p.circle}">${p.badge}</div>`)}
            <span class="node-title">${getLocalizedWarmupPreset(p.id).title}</span>
            <span class="node-sub">${tr(p.descDe, p.descEn)}</span>
          </button>
        `).join("")}
      </div>
    </div>
    ${renderWarmupSingLinksHtml()}
  `;

  container.querySelectorAll("[data-select-warmup-voice]").forEach(btn => {
    btn.addEventListener("click", () => {
      const voiceId = btn.dataset.selectWarmupVoice;
      if (WARMUP_VOICE_RANGES[voiceId]) {
        state.warmup.voiceRange = voiceId;
        syncWarmupCategoryOptions(container);
      }
    });
  });

  container.querySelectorAll("[data-launch-warmup]").forEach(btn => {
    btn.addEventListener("click", () => {
      openWarmupView(btn.dataset.launchWarmup, { returnView: "category" });
    });
  });

  container.querySelectorAll("[data-warmup-sing-link]").forEach(btn => {
    btn.addEventListener("click", () => {
      const link = WARMUP_SING_LINKS.find(l => l.id === btn.dataset.warmupSingLink);
      openCategoryPage(link.category, { sectionId: link.id });
    });
  });
}

// Beschriftungen der Fußkarte, auch auf Unterseiten mit eigener Fußkarte (Intonation, Tabulatur)
function getHelpTheoryHeading() {
  return tr("Hilfe & Theorie", "Help & Theory", {
    fr: "Aide & théorie", es: "Ayuda y teoría", it: "Guida e teoria", nl: "Hulp & Theorie", da: "Hjælp & teori", no: "Hjelp & teori", pl: "Pomoc i teoria", cs: "Pomoc a teorie",
    tr: "Yardım ve teori", uk: "Довідка й теорія", ur: "مدد اور تھیوری", ar: "المساعدة والنظرية", sv: "Hjälp och teori", el: "Βοήθεια και θεωρία", fi: "Ohje ja teoria", pt: "Ajuda e teoria", ja: "ヘルプと理論", ko: "도움말과 이론", hu: "Súgó és elmélet"
  });
}

function getTheoryExamplesLabel() {
  return tr("Theorie & Hörbeispiele", "Theory & audio examples", {
    fr: "Théorie & exemples audio", es: "Teoría y ejemplos de audio", it: "Teoria ed esempi audio", nl: "Theorie & luistervoorbeelden", da: "Teori & lytteeksempler", no: "Teori & lytteeksempler",
    pl: "Teoria i przykłady audio",
    cs: "Teorie a zvukové ukázky", tr: "Teori ve ses örnekleri", uk: "Теорія та аудіоприклади",
    ur: "تھیوری اور آڈیو مثالیں", ar: "النظرية وأمثلة صوتية", sv: "Teori och ljudexempel", el: "Θεωρία και ηχητικά παραδείγματα", fi: "Teoria ja kuunteluesimerkit", pt: "Teoria e exemplos sonoros", ja: "理論と音の例", ko: "이론과 소리 예시", hu: "Elmélet és hangpéldák"
  });
}

function appendCategoryPageFooter(container, categoryKey) {
  if (typeof applyExplorerCategoryNodeFilter === "function") {
    applyExplorerCategoryNodeFilter(container, categoryKey);
  }

  const isCategoryMainPage = !state.activeCategorySection;
  const hasExam = Boolean(isCategoryMainPage && categoryKey !== "warmup" && EXAM_CATEGORY_LEVELS[categoryKey]);

  if (isCategoryMainPage) {
    const kRefInfo = getCategoryKnowledgeRefInfo(categoryKey);
    const footerHeading = hasExam
      ? tr("Prüfung & Wissen", "Exam & Theory", {
        fr: "Examen & théorie", es: "Examen y teoría", it: "Esame e teoria", nl: "Examen & Theorie", da: "Prøve & viden", no: "Prøve & kunnskap", pl: "Egzamin i teoria", cs: "Zkouška a znalosti",
        tr: "Sınav ve teori", uk: "Іспит і теорія", ur: "امتحان اور تھیوری", ar: "الاختبار والنظرية", sv: "Prov och kunskap", el: "Εξέταση και γνώσεις", fi: "Koe ja tietopankki", pt: "Prova e teoria", ja: "テストと理論", ko: "테스트와 지식", hu: "Vizsga és tudástár"
      })
      : getHelpTheoryHeading();

    let examRowHtml = "";
    if (hasExam) {
      const examCfg = EXAM_CATEGORY_LEVELS[categoryKey];
      const catBest = getCategoryBestExamPercent(categoryKey);
      const bestLabel = escapeHtml(tr("Bestwert", "Best"));
      const catBestHtml = catBest !== null
        ? `<span class="category-exam-score"><b>${escapeHtml(`${catBest} %`)}</b><small>${bestLabel}</small></span>`
        : "";
      const hasDueRefresh = typeof getDueExamRefreshLevels === "function" && getDueExamRefreshLevels(categoryKey).length > 0;
      const refreshHtml = hasDueRefresh
        ? `<span class="category-exam-refresh">${escapeHtml(tr("Lust auf eine Wiederholungsprüfung?", "Fancy a repeat exam?"))}</span>`
        : "";
      examRowHtml = `
        <button id="openCategoryExamBtn" class="category-footer-row category-exam-entry-card accent-${examCfg.accent || "sage"}" type="button">
          <span class="category-footer-tile t-${examCfg.accent || "sage"}" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <rect x="5" y="4.5" width="14" height="16.5" rx="2.6"/>
              <path d="M9.2 4.5V3.6c0-.6.5-1.1 1.1-1.1h3.4c.6 0 1.1.5 1.1 1.1v.9"/>
              <path d="M9 12.6l2.2 2.2 4-4.3"/>
              <path d="M9 18h6"/>
            </svg>
          </span>
          <span class="category-type-body">
            <span class="category-type-title">${escapeHtml(tr("Kategorie-Prüfung ablegen", "Take Category Exam"))}</span>
            <span class="category-type-desc">${escapeHtml(tr("1 Versuch pro Frage • verschiedene Stufen & Hör-Auswertung", "1 try per question • selectable levels & audio review"))}</span>
            ${refreshHtml}
          </span>
          ${catBestHtml}
          ${CATEGORY_CHEVRON_SVG}
        </button>`;
    }

    const theorySub = escapeHtml(getTheoryExamplesLabel());
    const knowledgeRefRowHtml = kRefInfo ? `
        <button id="openCategoryKnowledgeRefBtn" class="category-footer-row category-help-btn" type="button">
          <span class="category-footer-tile t-lilac" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </span>
          <span class="category-type-body">
            <span class="category-type-title">${kRefInfo.shortLabel}</span>
            <span class="category-type-desc">${theorySub}</span>
          </span>
          ${CATEGORY_CHEVRON_SVG}
        </button>` : "";

    container.insertAdjacentHTML("beforeend", `
      <section class="cat-group cat-footer-group">
        <div class="cat-sec-head"><h3>${escapeHtml(footerHeading)}</h3></div>
        <div class="category-types-list category-footer-card">
          ${examRowHtml}
          <button id="openCategoryHelpBtn" class="category-footer-row category-help-btn" type="button">
            <span class="category-footer-tile t-grey" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9.5"/>
                <path d="M9.2 9.2a2.8 2.8 0 0 1 5.5 1c0 1.8-2.7 2.5-2.7 2.5"/>
                <line x1="12" y1="16.8" x2="12.01" y2="16.8"/>
              </svg>
            </span>
            <span class="category-type-body">
              <span class="category-type-title">${tr("So funktioniert’s", "How It Works")}</span>
            </span>
            ${CATEGORY_CHEVRON_SVG}
          </button>
          ${knowledgeRefRowHtml}
        </div>
      </section>
    `);

    document.getElementById("openCategoryExamBtn")?.addEventListener("click", () => {
      openExamSetupPage(categoryKey);
    });
    document.getElementById("openCategoryHelpBtn")?.addEventListener("click", () => {
      openCategoryHelpPage(categoryKey);
    });
    document.getElementById("openCategoryKnowledgeRefBtn")?.addEventListener("click", () => {
      if (kRefInfo && typeof openKnowledgeRef === "function") {
        openKnowledgeRef(kRefInfo.refKey, { returnView: "category" });
      }
    });
  }

  markBeginnerExerciseNodes(container);
}

const CATEGORY_PAGE_BUILDERS = {
  cadence: renderCadenceCategoryPage,
  interval: renderIntervalCategoryPage,
  chords: renderChordsCategoryPage,
  melody: renderMelodyCategoryPage,
  solfege: renderSolfegeCategoryPage,
  rhythm: renderRhythmCategoryPage,
  production: renderProductionCategoryPage,
  modes: renderModesCategoryPage,
  notation: renderNotationCategoryPage,
  warmup: renderWarmupCategoryPage
};

function openCategoryPage(categoryKey, options = {}) {
  const container = document.getElementById("categoryPageContent");
  if (!container) return;

  const wasSameView = state.currentView === "category";
  const prevCat = state.activeCategory;
  const prevSec = state.activeCategorySection || null;
  const activeSection = categoryKey === "warmup" ? null : (options.sectionId || null);

  state.activeCategory = categoryKey;
  state.activeCategorySection = activeSection;
  state.activeCategorySectionTitle = "";

  const builder = Object.prototype.hasOwnProperty.call(CATEGORY_PAGE_BUILDERS, categoryKey)
    ? CATEGORY_PAGE_BUILDERS[categoryKey]
    : null;
  if (builder) {
    builder(container, activeSection, categoryKey);
  }
  renderCategoryLevelTiles(container);

  appendCategoryPageFooter(container, categoryKey);
  syncCategoryDetailsUI();

  if (!options.refreshOnly) {
    if (wasSameView) {
      state.updateHeaderSubtext();
      const nextSec = state.activeCategorySection || null;
      if (!options.skipHistoryPush && !appHistoryState.isApplying && (prevCat !== categoryKey || prevSec !== nextSec)) {
        pushAppHistory(null);
      }
      const viewEl = document.getElementById("viewCategory");
      if (viewEl) viewEl.scrollTop = 0;
      window.scrollTo?.(0, 0);
    } else {
      switchView("category", { skipHistoryPush: Boolean(options.skipHistoryPush) });
    }
  } else {
    state.updateHeaderSubtext();
  }
  // Erst nach dem Einblenden der Ansicht messbar
  fitCategoryNodeCircleLabels(container);
  syncCategoryProgressResetButton(container);
}

/**
 * Ordnet jeder Übungskategorie ihr passendes Theorie-Wissensmodul zu (für direkte Querverweise).
 */
function getCategoryKnowledgeRefInfo(categoryKey) {
  const map = {
    interval: {
      refKey: "intervals",
      shortLabel: tr("Wissen: Intervalle", "Theory: Intervals", {
        fr: "Théorie : Intervalles", es: "Teoría: Intervalos", it: "Teoria: Intervalli", nl: "Theorie: Intervallen", da: "Teori: Intervaller", no: "Teori: Intervaller",
        pl: "Teoria: Interwały",
        cs: "Znalosti: Intervaly", tr: "Teori: Aralıklar", uk: "Теорія: Інтервали",
        ur: "تھیوری: انٹرولز", ar: "النظرية: المسافات", sv: "Kunskap: Intervall", el: "Γνώσεις: Διαστήματα", fi: "Tietopankki: Intervallit", pt: "Teoria: Intervalos", ja: "理論：音程", ko: "지식: 음정", hu: "Tudástár: hangközök"
      }),
      openLabel: tr("Wissensmodul: Intervalle öffnen →", "Open Intervals Reference →", {
        fr: "Ouvrir la fiche Intervalles →", es: "Abrir guía de Intervalos →", it: "Apri guida Intervalli →", nl: "Theoriemodule: Intervallen openen →", da: "Åbn vidensmodul: Intervaller →", no: "Åpne kunnskapsmodul: Intervaller →",
        pl: "Otwórz poradnik Interwały →",
        cs: "Otevřít modul znalostí: Intervaly →", tr: "Aralıklar rehberini aç →", uk: "Відкрити довідник «Інтервали» →",
        ur: "انٹرولز گائیڈ کھولیں ←", ar: "فتح مرجع المسافات ←", sv: "Öppna kunskapsdelen Intervall →", el: "Άνοιγμα γνώσεων: Διαστήματα →", fi: "Avaa tietopankki: Intervallit →", pt: "Abrir teoria: Intervalos →", ja: "音程の解説を開く →", ko: "음정 설명 열기 →", hu: "Tudástár megnyitása: hangközök →"
      })
    },
    chords: {
      refKey: "chords",
      shortLabel: tr("Wissen: Akkorde", "Theory: Chords", {
        fr: "Théorie : Accords", es: "Teoría: Acordes", it: "Teoria: Accordi", nl: "Theorie: Akkoorden", da: "Teori: Akkorder", no: "Teori: Akkorder",
        pl: "Teoria: Akordy",
        cs: "Znalosti: Akordy", tr: "Teori: Akorlar", uk: "Теорія: Акорди",
        ur: "تھیوری: کورڈز", ar: "النظرية: التآلفات", sv: "Kunskap: Ackord", el: "Γνώσεις: Συγχορδίες", fi: "Tietopankki: Soinnut", pt: "Teoria: Acordes", ja: "理論：コード", ko: "지식: 코드", hu: "Tudástár: akkordok"
      }),
      openLabel: tr("Wissensmodul: Akkorde öffnen →", "Open Chords Reference →", {
        fr: "Ouvrir la fiche Accords →", es: "Abrir guía de Acordes →", it: "Apri guida Accordi →", nl: "Theoriemodule: Akkoorden openen →", da: "Åbn vidensmodul: Akkorder →", no: "Åpne kunnskapsmodul: Akkorder →",
        pl: "Otwórz poradnik Akordy →",
        cs: "Otevřít modul znalostí: Akordy →", tr: "Akorlar rehberini aç →", uk: "Відкрити довідник «Акорди» →",
        ur: "کورڈز گائیڈ کھولیں ←", ar: "فتح مرجع التآلفات ←", sv: "Öppna kunskapsdelen Ackord →", el: "Άνοιγμα γνώσεων: Συγχορδίες →", fi: "Avaa tietopankki: Soinnut →", pt: "Abrir teoria: Acordes →", ja: "コードの解説を開く →", ko: "코드 설명 열기 →", hu: "Tudástár megnyitása: akkordok →"
      })
    },
    cadence: {
      refKey: "cadences",
      shortLabel: tr("Wissen: Kadenzen", "Theory: Cadences", {
        fr: "Théorie : Cadences", es: "Teoría: Cadencias", it: "Teoria: Cadenze", nl: "Theorie: Cadensen", da: "Teori: Kadencer", no: "Teori: Kadenser",
        pl: "Teoria: Kadencje",
        cs: "Znalosti: Kadence", tr: "Teori: Kadanslar", uk: "Теорія: Каданси",
        ur: "تھیوری: کیڈنسز", ar: "النظرية: القفلات", sv: "Kunskap: Kadenser", el: "Γνώσεις: Πτώσεις", fi: "Tietopankki: Kadenssit", pt: "Teoria: Cadências", ja: "理論：カデンツ", ko: "지식: 종지", hu: "Tudástár: kadenciák"
      }),
      openLabel: tr("Wissensmodul: Kadenzen öffnen →", "Open Cadences Reference →", {
        fr: "Ouvrir la fiche Cadences →", es: "Abrir guía de Cadencias →", it: "Apri guida Cadenze →", nl: "Theoriemodule: Cadensen openen →", da: "Åbn vidensmodul: Kadencer →", no: "Åpne kunnskapsmodul: Kadenser →",
        pl: "Otwórz poradnik Kadencje →",
        cs: "Otevřít modul znalostí: Kadence →", tr: "Kadanslar rehberini aç →", uk: "Відкрити довідник «Каданси» →",
        ur: "کیڈنسز گائیڈ کھولیں ←", ar: "فتح مرجع القفلات ←", sv: "Öppna kunskapsdelen Kadenser →", el: "Άνοιγμα γνώσεων: Πτώσεις →", fi: "Avaa tietopankki: Kadenssit →", pt: "Abrir teoria: Cadências →", ja: "カデンツの解説を開く →", ko: "종지 설명 열기 →", hu: "Tudástár megnyitása: kadenciák →"
      })
    },
    solfege: {
      refKey: "solfege",
      shortLabel: tr("Wissen: Solfège", "Theory: Solfège", {
        fr: "Théorie : Solfège", es: "Teoría: Solfeo", it: "Teoria: Solfeggio", nl: "Theorie: Solfège", da: "Teori: Solfège", no: "Teori: Solfège",
        pl: "Teoria: Solfeż",
        cs: "Znalosti: Solmizace", tr: "Teori: Solfej", uk: "Теорія: Сольфеджіо",
        ur: "تھیوری: سولفیج", ar: "النظرية: الصولفيج", sv: "Kunskap: Solfège", el: "Γνώσεις: Σολφέζ", fi: "Tietopankki: Solmisaatio", pt: "Teoria: Solfejo", ja: "理論：階名", ko: "지식: 계이름", hu: "Tudástár: szolmizáció"
      }),
      openLabel: tr("Wissensmodul: Solfège öffnen →", "Open Solfège Reference →", {
        fr: "Ouvrir la fiche Solfège →", es: "Abrir guía de Solfeo →", it: "Apri guida Solfeggio →", nl: "Theoriemodule: Solfège openen →", da: "Åbn vidensmodul: Solfège →", no: "Åpne kunnskapsmodul: Solfège →",
        pl: "Otwórz poradnik Solfeż →",
        cs: "Otevřít modul znalostí: Solmizace →", tr: "Solfej rehberini aç →", uk: "Відкрити довідник «Сольфеджіо» →",
        ur: "سولفیج گائیڈ کھولیں ←", ar: "فتح مرجع الصولفيج ←", sv: "Öppna kunskapsdelen Solfège →", el: "Άνοιγμα γνώσεων: Σολφέζ →", fi: "Avaa tietopankki: Solmisaatio →", pt: "Abrir teoria: Solfejo →", ja: "階名の解説を開く →", ko: "계이름 설명 열기 →", hu: "Tudástár megnyitása: szolmizáció →"
      })
    },
    modes: {
      refKey: "modes",
      shortLabel: tr("Wissen: Modi", "Theory: Modes", {
        fr: "Théorie : Modes", es: "Teoría: Modos", it: "Teoria: Modi", nl: "Theorie: Modi", da: "Teori: Kirketonearter", no: "Teori: Kirketonearter",
        pl: "Teoria: Skale i mody",
        cs: "Znalosti: Mody", tr: "Teori: Modlar", uk: "Теорія: Лади",
        ur: "تھیوری: موڈز", ar: "النظرية: الأنماط", sv: "Kunskap: Modus", el: "Γνώσεις: Τρόποι", fi: "Tietopankki: Moodit", pt: "Teoria: Modos", ja: "理論：モード", ko: "지식: 선법", hu: "Tudástár: móduszok"
      }),
      openLabel: tr("Wissensmodul: Modi öffnen →", "Open Modes Reference →", {
        fr: "Ouvrir la fiche Modes →", es: "Abrir guía de Modos →", it: "Apri guida Modi →", nl: "Theoriemodule: Modi openen →", da: "Åbn vidensmodul: Kirketonearter →", no: "Åpne kunnskapsmodul: Kirketonearter →",
        pl: "Otwórz poradnik Mody →",
        cs: "Otevřít modul znalostí: Mody →", tr: "Modlar rehberini aç →", uk: "Відкрити довідник «Лади» →",
        ur: "موڈز گائیڈ کھولیں ←", ar: "فتح مرجع الأنماط ←", sv: "Öppna kunskapsdelen Modus →", el: "Άνοιγμα γνώσεων: Τρόποι →", fi: "Avaa tietopankki: Moodit →", pt: "Abrir teoria: Modos →", ja: "モードの解説を開く →", ko: "선법 설명 열기 →", hu: "Tudástár megnyitása: móduszok →"
      })
    },
    melody: {
      refKey: "melody",
      shortLabel: tr("Wissen: Melodie", "Theory: Melody", {
        fr: "Théorie : Mélodie", es: "Teoría: Melodía", it: "Teoria: Melodia", nl: "Theorie: Melodie", da: "Teori: Melodi", no: "Teori: Melodi",
        pl: "Teoria: Melodia",
        cs: "Znalosti: Melodie", tr: "Teori: Melodi", uk: "Теорія: Мелодія",
        ur: "تھیوری: میلوڈی", ar: "النظرية: اللحن", sv: "Kunskap: Melodi", el: "Γνώσεις: Μελωδία", fi: "Tietopankki: Melodia", pt: "Teoria: Melodia", ja: "理論：メロディ", ko: "지식: 멜로디", hu: "Tudástár: dallam"
      }),
      openLabel: tr("Wissensmodul: Melodie & Songform öffnen →", "Open Melody & Song Form Reference →", {
        fr: "Ouvrir la fiche Mélodie & Forme →", es: "Abrir guía de Melodía y Forma →", it: "Apri guida Melodia e Forma →", nl: "Theoriemodule: Melodie & Songvorm openen →", da: "Åbn vidensmodul: Melodi & sangform →", no: "Åpne kunnskapsmodul: Melodi & sangform →",
        pl: "Otwórz poradnik Melodia i Forma →",
        cs: "Otevřít modul znalostí: Melodie a forma písně →", tr: "Melodi ve Form rehberini aç →", uk: "Відкрити довідник «Мелодія та Форма» →",
        ur: "میلوڈی اور ساخت گائیڈ کھولیں ←", ar: "فتح مرجع اللحن والصيغة ←", sv: "Öppna kunskapsdelen Melodi och låtform →", el: "Άνοιγμα γνώσεων: Μελωδία και μορφή τραγουδιού →", fi: "Avaa tietopankki: Melodia ja laulun muoto →", pt: "Abrir teoria: Melodia e forma da canção →", ja: "メロディと楽曲形式の解説を開く →", ko: "멜로디와 곡의 형식 설명 열기 →", hu: "Tudástár megnyitása: dallam és dalforma →"
      })
    },
    rhythm: {
      refKey: "rhythm",
      shortLabel: tr("Wissen: Rhythmus", "Theory: Rhythm", {
        fr: "Théorie : Rythme", es: "Teoría: Ritmo", it: "Teoria: Ritmo", nl: "Theorie: Ritme", da: "Teori: Rytme", no: "Teori: Rytme",
        pl: "Teoria: Rytm",
        cs: "Znalosti: Rytmus", tr: "Teori: Ritim", uk: "Теорія: Ритм",
        ur: "تھیوری: رِدھم", ar: "النظرية: الإيقاع", sv: "Kunskap: Rytm", el: "Γνώσεις: Ρυθμός", fi: "Tietopankki: Rytmi", pt: "Teoria: Ritmo", ja: "理論：リズム", ko: "지식: 리듬", hu: "Tudástár: ritmus"
      }),
      openLabel: tr("Wissensmodul: Rhythmus öffnen →", "Open Rhythm Reference →", {
        fr: "Ouvrir la fiche Rythme →", es: "Abrir guía de Ritmo →", it: "Apri guida Ritmo →", nl: "Theoriemodule: Ritme openen →", da: "Åbn vidensmodul: Rytme →", no: "Åpne kunnskapsmodul: Rytme →",
        pl: "Otwórz poradnik Rytm →",
        cs: "Otevřít modul znalostí: Rytmus →", tr: "Ritim rehberini aç →", uk: "Відкрити довідник «Ритм» →",
        ur: "رِدھم گائیڈ کھولیں ←", ar: "فتح مرجع الإيقاع ←", sv: "Öppna kunskapsdelen Rytm →", el: "Άνοιγμα γνώσεων: Ρυθμός →", fi: "Avaa tietopankki: Rytmi →", pt: "Abrir teoria: Ritmo →", ja: "リズムの解説を開く →", ko: "리듬 설명 열기 →", hu: "Tudástár megnyitása: ritmus →"
      })
    },
    notation: {
      refKey: "notation",
      shortLabel: tr("Wissen: Notation", "Theory: Notation", {
        fr: "Théorie : Notation", es: "Teoría: Notación", it: "Teoria: Notazione", nl: "Theorie: Notatie", da: "Teori: Notation", no: "Teori: Notasjon",
        pl: "Teoria: Notacja",
        cs: "Znalosti: Notace", tr: "Teori: Notasyon", uk: "Теорія: Нотація",
        ur: "تھیوری: نوٹیشن", ar: "النظرية: التدوين", sv: "Kunskap: Notation", el: "Γνώσεις: Σημειογραφία", fi: "Tietopankki: Nuotit", pt: "Teoria: Notação", ja: "理論：楽譜", ko: "지식: 악보", hu: "Tudástár: kotta"
      }),
      openLabel: tr("Wissensmodul: Notation öffnen →", "Open Notation Reference →", {
        fr: "Ouvrir la fiche Notation →", es: "Abrir guía de Notación →", it: "Apri guida Notazione →", nl: "Theoriemodule: Notatie openen →", da: "Åbn vidensmodul: Notation →", no: "Åpne kunnskapsmodul: Notasjon →",
        pl: "Otwórz poradnik Notacja →",
        cs: "Otevřít modul znalostí: Notace →", tr: "Notasyon rehberini aç →", uk: "Відкрити довідник «Нотація» →",
        ur: "نوٹیشن گائیڈ کھولیں ←", ar: "فتح مرجع التدوين ←", sv: "Öppna kunskapsdelen Notation →", el: "Άνοιγμα γνώσεων: Σημειογραφία →", fi: "Avaa tietopankki: Nuotit →", pt: "Abrir teoria: Notação →", ja: "楽譜の解説を開く →", ko: "악보 설명 열기 →", hu: "Tudástár megnyitása: kotta →"
      })
    },
    tablature: {
      refKey: "tablature",
      shortLabel: tr("Wissen: Tabulatur", "Theory: Tablature"),
      openLabel: tr("Wissensmodul: Tabulatur öffnen →", "Open Tablature Reference →")
    },
    warmup: {
      refKey: "vocals",
      shortLabel: tr("Wissen: Stimme", "Theory: Voice", {
        fr: "Théorie : Voix", es: "Teoría: Voz", it: "Teoria: Voce", nl: "Theorie: Stem", da: "Teori: Stemme", no: "Teori: Stemme",
        pl: "Teoria: Głos",
        cs: "Znalosti: Hlas", tr: "Teori: Ses", uk: "Теорія: Голос",
        ur: "تھیوری: آواز", ar: "النظرية: الصوت البشري", sv: "Kunskap: Röst", el: "Γνώσεις: Φωνή", fi: "Tietopankki: Ääni", pt: "Teoria: Voz", ja: "理論：声", ko: "지식: 목소리", hu: "Tudástár: énekhang"
      }),
      openLabel: tr("Wissensmodul: Gesang & Stimme öffnen →", "Open Voice & Singing Reference →", {
        fr: "Ouvrir la fiche Voix & Chant →", es: "Abrir guía de Voz y Canto →", it: "Apri guida Voce e Canto →", nl: "Kennismodule: Zang & stem openen →", da: "Åbn vidensmodul: Sang & stemme →", no: "Åpne kunnskapsmodul: Sang & stemme →",
        pl: "Otwórz poradnik Głos i Śpiew →",
        cs: "Otevřít modul znalostí: Zpěv a hlas →", tr: "Ses ve Şan rehberini aç →", uk: "Відкрити довідник «Голос і спів» →",
        ur: "آواز اور گلوکاری گائیڈ کھولیں ←", ar: "فتح مرجع الغناء والصوت ←", sv: "Öppna kunskapsdelen Sång och röst →", el: "Άνοιγμα γνώσεων: Φωνή και τραγούδι →", fi: "Avaa tietopankki: Laulu ja ääni →", pt: "Abrir teoria: Canto e voz →", ja: "声と歌の解説を開く →", ko: "노래와 목소리 설명 열기 →", hu: "Tudástár megnyitása: ének és hangképzés →"
      })
    },
    production: {
      refKey: "production",
      shortLabel: tr("Wissen: Produktion", "Theory: Production", {
        fr: "Théorie : Production", es: "Teoría: Producción", it: "Teoria: Produzione", nl: "Theorie: Productie", da: "Teori: Produktion", no: "Teori: Produksjon",
        pl: "Teoria: Produkcja",
        cs: "Znalosti: Produkce", tr: "Teori: Prodüksiyon", uk: "Теорія: Продакшн",
        ur: "تھیوری: پروڈکشن", ar: "النظرية: الإنتاج", sv: "Kunskap: Produktion", el: "Γνώσεις: Παραγωγή", fi: "Tietopankki: Tuotanto", pt: "Teoria: Produção", ja: "理論：音楽制作", ko: "지식: 프로덕션", hu: "Tudástár: produkció"
      }),
      openLabel: tr("Wissensmodul: Produktion & Mixing öffnen →", "Open Production & Mixing Reference →", {
        fr: "Ouvrir la fiche Production & Mixage →", es: "Abrir guía de Producción y Mezcla →", it: "Apri guida Produzione e Mixing →", nl: "Kennismodule: Productie & mixen openen →", da: "Åbn vidensmodul: Produktion & mixning →", no: "Åpne kunnskapsmodul: Produksjon & miksing →",
        pl: "Otwórz poradnik Produkcja i Miks →",
        cs: "Otevřít modul znalostí: Produkce a mix →", tr: "Prodüksiyon ve Miks rehberini aç →", uk: "Відкрити довідник «Продакшн і Міксування» →",
        ur: "پروڈکشن اور مکسنگ گائیڈ کھولیں ←", ar: "فتح مرجع الإنتاج والمكساج ←", sv: "Öppna kunskapsdelen Produktion och mixning →", el: "Άνοιγμα γνώσεων: Παραγωγή και μίξη →", fi: "Avaa tietopankki: Tuotanto ja miksaus →", pt: "Abrir teoria: Produção e mixagem →", ja: "音楽制作とミックスの解説を開く →", ko: "프로덕션과 믹싱 설명 열기 →", hu: "Tudástár megnyitása: produkció és keverés →"
      })
    }
  };
  return map[categoryKey] || null;
}

/**
 * Baut die dedizierte Erklärseite („So funktioniert’s“) für die aktive Übungskategorie auf.
 * Die Tabulatur-Seite hat als einzige Unterseite eigene Anleitungen, je eine je Übung.
 */
function openCategoryHelpPage(categoryKey, options = {}) {
  const container = document.getElementById("categoryHelpContent");
  if (!container) return;
  if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded() && typeof ensureKnowledgeLanguageLoaded === "function") {
    state.activeCategory = categoryKey;
    ensureKnowledgeLanguageLoaded(state?.settings?.language || "de", () => {
      openCategoryHelpPage(categoryKey, options);
    });
    return;
  }
  const isTablature = state.activeCategorySection === "tab-read";
  const tablatureGuides = { "tab-read": "tablature", "tab-ear": "tablature-ear", "tab-symbols": "tablature-symbols", "tab-chords": "tablature-chords", "tab-place": "tablature-place", "tab-dictation": "tablature-dictation" };
  const guideKey = isTablature ? tablatureGuides[getTablaturePageMode()] : categoryKey;
  const guide = typeof getLocalizedCategoryHelpGuide === "function"
    ? getLocalizedCategoryHelpGuide(guideKey)
    : (typeof CATEGORY_HELP_GUIDES !== "undefined" ? CATEGORY_HELP_GUIDES[guideKey] : null);
  if (!container || !guide) return;

  state.activeCategory = categoryKey;
  const kRefInfo = getCategoryKnowledgeRefInfo(isTablature ? "tablature" : categoryKey);
  const knowledgeRefBtnHtml = kRefInfo ? `
      <button id="openCategoryRefFromHelpBtn" class="category-help-btn" type="button">
        <span>${kRefInfo.openLabel}</span>
      </button>` : "";
  container.innerHTML = `
    <div class="article-body">
      <span class="k-card-tag ${guide.tagClass}">${guide.tag}</span>
      <h2>${guide.title}</h2>
      <p class="article-lead">${guide.lead}</p>
      ${guide.sections}
    </div>
    <div class="category-help-footer">
      <button id="closeCategoryHelpBtn" class="category-help-btn" type="button">
        <span>${tr("← Zurück zur Übungsauswahl", "← Back to Exercises")}</span>
      </button>${knowledgeRefBtnHtml}
    </div>
  `;

  // Zeilen für das andere Instrument weglassen, etwa die Saiten der Gitarre beim Bass
  if (isTablature) container.querySelectorAll(`[data-tab-instrument]:not([data-tab-instrument="${getTabInstrument()}"])`).forEach(el => el.remove());

  document.getElementById("closeCategoryHelpBtn")?.addEventListener("click", () => {
    navigateBackFromUI();
  });
  document.getElementById("openCategoryRefFromHelpBtn")?.addEventListener("click", () => {
    if (kRefInfo && typeof openKnowledgeRef === "function") {
      openKnowledgeRef(kRefInfo.refKey, { returnView: "category" });
    }
  });

  if (!options.refreshOnly) {
    switchView("category-help");
    window.scrollTo?.({ top: 0, behavior: "auto" });
  }
}

// ---------- AUTOMATISCHER SCHNELLSTART („ALS NÄCHSTES“ + EINSTEIGER-FALLBACK) ----------
// Spiegelt exakt die „Als Nächstes“-Logik aus markExerciseNodeProgress() über alle Kategorien:
// je Abschnitt (.subpage-nodes-grid) die erste nicht sichere Stufe nach der höchsten sicheren,
// sofern sie nicht gleichzeitig eine Einsteiger-„Start“-Stufe ist.
// Priorisierung (max. 3): Fokus-Kategorien zuerst, dann Aktualität des Übungsgebiets/Übungstyps
// (lastDay + Einfüge-Reihenfolge in profile.levelStats), mit sanfter Kategorie-Streuung.
// Solange noch keine Stufe „Sitzt sicher“ ist, greift der Einsteiger-Fallback mit „Start“-Übungen.
const AUTO_QUICK_MIX_MAX = 3;
const AUTO_QUICK_MIX_CATEGORY_ORDER = [
  "interval", "chords", "cadence", "rhythm", "solfege", "melody", "notation", "modes", "production"
];

function buildAutoQuickMixSequences() {
  const seqs = [];
  const pushLevels = (category, sectionId, mode, levels, extra = null) => {
    const nodes = levels.map(lvl => {
      if (mode === "cadence" || mode === "cadence-minor") {
        const pos = extra?.cadencePos === "random" ? "random" : "last";
        const key = `${mode}:${lvl}:${pos}`;
        return { key, baseKey: key, mode, level: lvl, cadencePos: pos };
      }
      if (mode === "rhythm-tap" && extra?.rhythmRead) {
        const key = `rhythm-tap-read:${lvl}`;
        return { key, baseKey: key, mode, level: lvl, rhythmRead: true };
      }
      const key = `${mode}:${lvl}`;
      return { key, baseKey: key, mode, level: lvl };
    });
    seqs.push({ category, sectionId, mode, nodes });
  };

  // Intervalle: je Spielart separate Abschnitte für Dur (1–4), Moll (6–9) und Umfang (11–13)
  ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"].forEach(mode => {
    pushLevels("interval", mode, mode, [1, 2, 3, 4]);
    pushLevels("interval", mode, mode, [6, 7, 8, 9]);
    pushLevels("interval", mode, mode, [11, 12, 13]);
  });
  pushLevels("interval", "intonation", "intonation", [1, 2, 3, 4, 5]);

  // Akkorde
  ["chord-arp-up", "chord-arp-down", "interval-chords"].forEach(mode => {
    pushLevels("chords", mode, mode, [CHORD_ENTRY_LEVEL, 1, 2, 3, 4]);
    pushLevels("chords", mode, mode, [5]);
  });
  pushLevels("chords", "chord-inversions", "chord-inversions", [1, 2, 3]);
  pushLevels("chords", "chord-inversions", "chord-inversions", [4, 5, 6]);
  pushLevels("chords", "jazz-voicings", "jazz-voicings", getExerciseModeSpec("jazz-voicings").levels);
  pushLevels("chords", "chord-type-inversion", "chord-type-inversion", [1, 2, 3, 4]);
  pushLevels("chords", "midi-chord", "midi-chord", [1, 2, 3, 4]);

  // Kadenzen
  pushLevels("cadence", "major-last", "cadence", [1, 2, 3, 4], { cadencePos: "last" });
  pushLevels("cadence", "major-random", "cadence", [1, 2, 3, 4], { cadencePos: "random" });
  pushLevels("cadence", "minor-last", "cadence-minor", [1, 2, 3, 4], { cadencePos: "last" });
  pushLevels("cadence", "minor-random", "cadence-minor", [1, 2, 3, 4], { cadencePos: "random" });
  pushLevels("cadence", "major-last", "cadence", [5], { cadencePos: "last" });
  pushLevels("cadence", "major-random", "cadence", [5], { cadencePos: "random" });
  pushLevels("cadence", "minor-last", "cadence-minor", [5], { cadencePos: "last" });
  pushLevels("cadence", "minor-random", "cadence-minor", [5], { cadencePos: "random" });
  pushLevels("cadence", "modulation", "modulation", getExerciseModeSpec("modulation").levels);
  pushLevels("cadence", "major-endings", "cadence-endings", [1, 2, 3, 4]);
  pushLevels("cadence", "minor-endings", "cadence-endings-minor", [1, 2, 3, 4]);
  pushLevels("cadence", "jazz-progressions", "jazz-progressions", getExerciseModeSpec("jazz-progressions").levels);
  pushLevels("cadence", "cadence-dictation", "cadence-dictation", getExerciseModeSpec("cadence-dictation").levels);

  // Rhythmus
  pushLevels("rhythm", "rhythm-meter", "rhythm-meter", [1, 2, 3]);
  pushLevels("rhythm", "rhythm-dictation", "rhythm-dictation", getExerciseModeSpec("rhythm-dictation").levels);
  pushLevels("rhythm", "rhythm-tap", "rhythm-tap", [1, 2, 3, 4]);
  pushLevels("rhythm", "rhythm-tap-read", "rhythm-tap", [1, 2, 3, 4], { rhythmRead: true });
  pushLevels("rhythm", "rhythm-groove", "rhythm-groove", [1, 2, 3, 4]);

  // Solfège: Dur (1–8) & Moll (9–16)
  pushLevels("solfege", "major", "solfege", [1, 2, 3, 4, 5, 6, 7, 8]);
  pushLevels("solfege", "minor", "solfege", [9, 10, 11, 12, 13, 14, 15, 16, 18]);

  // Melodien: je Stil (steady, rhythmic, dictation) × Tonraum
  const melVariants = [
    { keyMode: "fixed", octave: "single" },
    { keyMode: "random", octave: "single" },
    { keyMode: "fixed", octave: "multi" },
    { keyMode: "random", octave: "multi" }
  ];
  ["rhythmic", "steady", "dictation"].forEach(style => {
    getExerciseModeSpec("melody").levels.forEach(range => {
      seqs.push({
        category: "melody",
        sectionId: style,
        mode: "melody",
        nodes: melVariants.map(v => {
          const baseKey = `melody:${range}:${v.keyMode}:${v.octave}`;
          return {
            key: `${baseKey}:${style}`,
            baseKey,
            mode: "melody",
            level: range,
            melodyRange: range,
            melodyKeyMode: v.keyMode,
            melodyOctaveMode: v.octave,
            melodyStyle: style
          };
        })
      });
    });
  });

  MELODY_LISTENING_MODES.forEach(mode => pushLevels("melody", mode, mode, getExerciseModeSpec(mode).levels));
  pushLevels("rhythm", "aural-pulse", "aural-pulse", getExerciseModeSpec("aural-pulse").levels);
  pushLevels("melody", "aural-features", "aural-features", getExerciseModeSpec("aural-features").levels);
  pushLevels("cadence", "aural-cadence", "aural-cadence", getExerciseModeSpec("aural-cadence").levels);
  pushLevels("melody", "jazz-phrases", "jazz-phrases", getExerciseModeSpec("jazz-phrases").levels);

  // Notenlesen & Symbole
  // (wie renderNotationCategoryPage; nur ohne Generalvorzeichen, der Schnellstart setzt die Tonart auf „ohne“)
  ["notation-treble", "notation-bass", "notation-alto", "notation-tenor", ...NOTATION_THEORY_MODES, "notation-mixed", "notation-grand", "notation-chords", "notation-chord-build", "notation-melody-entry", "notation-symbols"].forEach(mode => {
    pushLevels("notation", mode, mode, EXERCISE_MODE_REGISTRY[mode]?.levels || [1, 2, 3, 4]);
  });

  NOTATION_BUILD_MODES.forEach(mode => {
    pushLevels("notation", "notation-build", mode, getExerciseModeSpec(mode).levels);
  });
  NOTATION_INTERVAL_MODES.forEach(mode => {
    pushLevels("notation", "notation-intervals", mode, getExerciseModeSpec(mode).levels);
  });

  // Tonleitern & Modi
  pushLevels("modes", "modes-scale", "modes-scale", [1, 2, 3]);
  pushLevels("modes", "modes-char", "modes-char", [1, 2, 3]);
  pushLevels("modes", "modes-cadence", "modes-cadence", [1, 2]);
  pushLevels("modes", "midi-scale", "midi-scale", [1, 2, 3]);

  // Produktion
  pushLevels("production", "prod-tone", "prod-tone", [1, 2, 3]);
  pushLevels("production", "prod-eq-noise", "prod-eq-noise", [1, 2, 3]);
  pushLevels("production", "prod-soundstage", "prod-soundstage", [1, 2, 3, 4]);
  pushLevels("production", "prod-eq-mix", "prod-eq-mix", [1, 2, 3, 4]);
  pushLevels("production", "prod-balance", "prod-balance", [1, 2, 3, 4]);
  pushLevels("production", "prod-reverb", "prod-reverb", [1, 2, 3, 4]);
  pushLevels("production", "prod-comp", "prod-comp", [1, 2, 3, 4]);

  return seqs;
}

const AUTO_QUICK_MIX_SEQUENCES = buildAutoQuickMixSequences();

// Einsteiger-Startpunkte (je Kategorie die primäre „Start“-Übung aus BEGINNER_EXERCISES)
const AUTO_QUICK_MIX_STARTERS = [
  { category: "interval",   sectionId: "interval-melodic", key: "interval-melodic:1", baseKey: "interval-melodic:1", mode: "interval-melodic", level: 1 },
  { category: "chords",     sectionId: "chord-arp-up",     key: `chord-arp-up:${CHORD_ENTRY_LEVEL}`, baseKey: `chord-arp-up:${CHORD_ENTRY_LEVEL}`, mode: "chord-arp-up", level: CHORD_ENTRY_LEVEL },
  { category: "cadence",    sectionId: "major-last",       key: "cadence:1:last",     baseKey: "cadence:1:last",     mode: "cadence",          level: 1, cadencePos: "last" },
  { category: "rhythm",     sectionId: "rhythm-meter",     key: "rhythm-meter:1",     baseKey: "rhythm-meter:1",     mode: "rhythm-meter",     level: 1 },
  { category: "solfege",    sectionId: "major",            key: "solfege:1",          baseKey: "solfege:1",          mode: "solfege",          level: 1 },
  { category: "melody",     sectionId: "rhythmic",         key: "melody:do-fa:fixed:single:rhythmic", baseKey: "melody:do-fa:fixed:single", mode: "melody", level: "do-fa", melodyRange: "do-fa", melodyKeyMode: "fixed", melodyOctaveMode: "single", melodyStyle: "rhythmic" },
  { category: "notation",   sectionId: "notation-treble",  key: "notation-treble:1",  baseKey: "notation-treble:1",  mode: "notation-treble",  level: 1 },
  // Nur als Fokus-Fallback, falls der Nutzer explizit Modi oder Produktion als Fokus gewählt hat
  { category: "modes",      sectionId: "modes-scale",      key: "modes-scale:1",      baseKey: "modes-scale:1",      mode: "modes-scale",      level: 1, focusOnly: true },
  { category: "production", sectionId: "prod-tone",        key: "prod-tone:1",        baseKey: "prod-tone:1",        mode: "prod-tone",        level: 1, focusOnly: true }
];

function isAutoQuickMixAllowedInExplorer(category, sectionId, node) {
  if (typeof isExplorerModeEnabled !== "function" || !isExplorerModeEnabled()) return true;
  if (typeof EXPLORER_MODE_POLICY !== "object" || !EXPLORER_MODE_POLICY) return true;
  if (EXPLORER_MODE_POLICY.hiddenCategories?.includes(category)) return false;
  const allowedSecs = EXPLORER_MODE_POLICY.allowedSections?.[category];
  if (Array.isArray(allowedSecs) && sectionId && !allowedSecs.includes(sectionId)) return false;
  if (node.mode === "melody") {
    return EXPLORER_MODE_POLICY.allowedMelodyRanges?.includes(node.melodyRange || node.level)
      && node.melodyOctaveMode !== "multi";
  }
  return isLevelWithinExplorerLimit(node.mode, node.level);
}

function getCategoryForPracticeNodeKey(nodeKey) {
  const mode = String(nodeKey || "").split(":")[0].replace(/-read$/, "");
  if (typeof MODE_CATEGORY_MAP !== "undefined" && MODE_CATEGORY_MAP[mode]) {
    return MODE_CATEGORY_MAP[mode];
  }
  return null;
}

function buildAutoQuickMixRecencyIndex(levelStats) {
  const byCategory = Object.create(null);
  const byMode = Object.create(null);
  const byKeyOrder = Object.create(null);
  if (!levelStats || typeof levelStats !== "object") {
    return { byCategory, byMode, byKeyOrder };
  }
  const keys = Object.keys(levelStats);
  keys.forEach((key, orderIdx) => {
    const rec = levelStats[key];
    if (!Array.isArray(rec) || !(rec[0] >= 1)) return;
    const lastDay = Number.isInteger(rec[2]) ? rec[2] : 0;
    const rank = { lastDay, orderIdx };
    byKeyOrder[key] = rank;
    const mode = String(key).split(":")[0].replace(/-read$/, "");
    const prevMode = byMode[mode];
    if (!prevMode || lastDay > prevMode.lastDay || (lastDay === prevMode.lastDay && orderIdx > prevMode.orderIdx)) {
      byMode[mode] = rank;
    }
    const cat = getCategoryForPracticeNodeKey(key);
    if (cat) {
      const prevCat = byCategory[cat];
      if (!prevCat || lastDay > prevCat.lastDay || (lastDay === prevCat.lastDay && orderIdx > prevCat.orderIdx)) {
        byCategory[cat] = rank;
      }
    }
  });
  return { byCategory, byMode, byKeyOrder };
}

function compareAutoQuickMixCandidates(a, b) {
  // 1. Fokus-Kategorien zuerst
  if (a.isFocused !== b.isFocused) return b.isFocused - a.isFocused;
  // 2. Aktualität: kürzlich genutztes Übungsgebiet / Übungstyp zuerst (Tag, dann zeitliche Reihenfolge)
  if (a.recencyDay !== b.recencyDay) return b.recencyDay - a.recencyDay;
  if (a.modeDay !== b.modeDay) return b.modeDay - a.modeDay;
  if (a.seqOrder !== b.seqOrder) return b.seqOrder - a.seqOrder;
  if (a.modeOrder !== b.modeOrder) return b.modeOrder - a.modeOrder;
  if (a.catOrder !== b.catOrder) return b.catOrder - a.catOrder;
  // 3. Stabile Lern-Reihenfolge der Kategorien und Abschnitte
  if (a.catRank !== b.catRank) return a.catRank - b.catRank;
  return a.seqIndex - b.seqIndex;
}

/**
 * Ermittelt bis zu maxCount (Standard: 3) automatisch vorgeschlagene Schnellstart-Übungen.
 * - Primär: Übungen, die in ihrer Kategorie mit „Als Nächstes“ markiert sind.
 * - Fallback (wenn noch keine Stufe „Sitzt sicher“ ist): „Start“-Übungen für den direkten Einstieg.
 * - Sortierung: Fokus-Kategorien bevorzugt; bei mehreren Kandidaten zusätzlich zeitlich nach
 *   zuletzt genutztem Übungsgebiet & Übungstyp (mit sanfter Streuung über Kategorien).
 */
function getAutoQuickMixSuggestions(maxCount = AUTO_QUICK_MIX_MAX) {
  const limit = Math.max(1, Math.min(AUTO_QUICK_MIX_MAX, Number(maxCount) || AUTO_QUICK_MIX_MAX));
  const profile = state?.profile || null;
  const focusedCats = typeof getFocusedHomeCategories === "function"
    ? getFocusedHomeCategories(profile)
    : new Set();
  const levelStats = profile?.levelStats || {};
  const recency = buildAutoQuickMixRecencyIndex(levelStats);
  const nextCandidates = [];

  AUTO_QUICK_MIX_SEQUENCES.forEach((seq, seqIndex) => {
    const allowedNodes = seq.nodes.filter(n => isAutoQuickMixAllowedInExplorer(seq.category, seq.sectionId, n));
    if (allowedNodes.length === 0) return;

    let lastMastered = -1;
    let seqDay = -1;
    let seqOrder = -1;
    allowedNodes.forEach((node, idx) => {
      const st = getPracticeNodeStats(node.key);
      if (st && st.solved >= 1) {
        const keyRank = recency.byKeyOrder[node.key];
        if (keyRank) {
          if (keyRank.lastDay > seqDay || (keyRank.lastDay === seqDay && keyRank.orderIdx > seqOrder)) {
            seqDay = keyRank.lastDay;
            seqOrder = keyRank.orderIdx;
          }
        }
        if (st.mastered) lastMastered = idx;
      }
    });
    if (lastMastered < 0) return;

    const nextNode = allowedNodes.slice(lastMastered + 1).find(n => {
      const st = getPracticeNodeStats(n.key);
      return !(st && st.solved >= 1 && st.mastered);
    });
    if (!nextNode || BEGINNER_EXERCISES.has(nextNode.baseKey)) return;

    const catRec = recency.byCategory[seq.category];
    const modeRec = recency.byMode[seq.mode];
    const catRankIdx = AUTO_QUICK_MIX_CATEGORY_ORDER.indexOf(seq.category);
    nextCandidates.push({
      ...nextNode,
      category: seq.category,
      sectionId: seq.sectionId,
      badgeKind: "next",
      isFocused: focusedCats.has(seq.category) ? 1 : 0,
      recencyDay: catRec ? catRec.lastDay : seqDay,
      modeDay: Math.max(seqDay, modeRec ? modeRec.lastDay : -1),
      seqOrder,
      modeOrder: modeRec ? modeRec.orderIdx : -1,
      catOrder: catRec ? catRec.orderIdx : -1,
      catRank: catRankIdx >= 0 ? catRankIdx : 99,
      seqIndex
    });
  });

  if (nextCandidates.length > 0) {
    nextCandidates.sort(compareAutoQuickMixCandidates);
    const picked = [];
    const usedCats = new Set();
    // 1. Durchlauf: je Kategorie höchstens 1 Kandidat in priorisierter Reihenfolge (Fokus + Aktualität)
    for (const cand of nextCandidates) {
      if (picked.length >= limit) break;
      if (usedCats.has(cand.category)) continue;
      usedCats.add(cand.category);
      picked.push(cand);
    }
    // 2. Durchlauf: freie Plätze mit den nächstbesten Kandidaten auffüllen
    if (picked.length < limit) {
      const pickedKeys = new Set(picked.map(p => p.key));
      for (const cand of nextCandidates) {
        if (picked.length >= limit) break;
        if (pickedKeys.has(cand.key)) continue;
        pickedKeys.add(cand.key);
        picked.push(cand);
      }
    }
    return {
      kind: "next",
      totalAvailable: nextCandidates.length,
      items: picked
    };
  }

  // Einsteiger-Fallback: noch keine sichere Stufe → passende „Start“-Übungen vorschlagen
  const starterCandidates = [];
  AUTO_QUICK_MIX_STARTERS.forEach((starter, seqIndex) => {
    const isFocused = focusedCats.has(starter.category) ? 1 : 0;
    if (starter.focusOnly && !isFocused) return;
    if (!isAutoQuickMixAllowedInExplorer(starter.category, starter.sectionId, starter)) return;
    const catRec = recency.byCategory[starter.category];
    const modeRec = recency.byMode[starter.mode];
    const keyRec = recency.byKeyOrder[starter.key];
    const catRankIdx = AUTO_QUICK_MIX_CATEGORY_ORDER.indexOf(starter.category);
    starterCandidates.push({
      ...starter,
      badgeKind: "start",
      isFocused,
      recencyDay: catRec ? catRec.lastDay : -1,
      modeDay: modeRec ? modeRec.lastDay : -1,
      seqOrder: keyRec ? keyRec.orderIdx : -1,
      modeOrder: modeRec ? modeRec.orderIdx : -1,
      catOrder: catRec ? catRec.orderIdx : -1,
      catRank: catRankIdx >= 0 ? catRankIdx : 99,
      seqIndex
    });
  });
  starterCandidates.sort(compareAutoQuickMixCandidates);
  return {
    kind: "start",
    totalAvailable: starterCandidates.length,
    items: starterCandidates.slice(0, limit)
  };
}

function formatAutoQuickMixDisplay(item) {
  if (!item) return { title: "", subtitle: "", category: "" };
  const mode = item.mode;
  let title = "";
  if ((mode === "midi-chord" || mode === "midi-scale") && typeof getMidiPlayModeTitle === "function") {
    title = getMidiPlayModeTitle(mode);
  } else if (typeof getLocalizedMixModeLabel === "function") {
    title = getLocalizedMixModeLabel(mode);
  } else {
    title = mode;
  }

  let subtitle = "";
  if (mode === "melody") {
    const rangeLbl = typeof getLevelDisplayForMix === "function"
      ? getLevelDisplayForMix("melody", item.melodyRange || item.level)
      : String(item.melodyRange || item.level);
    const keyLbl = item.melodyKeyMode === "random"
      ? tr("Zufallstonarten", "Random Keys")
      : getKeyDisplayName("C", getLocalizedMelodyRange(item.melodyRange || item.level)?.tonality);
    const octSuffix = item.melodyOctaveMode === "multi"
      ? ` • ${tr("Mehrere Okt.", "Multi-Octave")}`
      : "";
    subtitle = `${rangeLbl} • ${keyLbl}${octSuffix}`;
  } else {
    subtitle = typeof getLevelDisplayForMix === "function"
      ? getLevelDisplayForMix(mode, item.level)
      : tf("Stufe {lvl}", "Level {lvl}", { lvl: item.level });
    if ((mode === "cadence" || mode === "cadence-minor") && item.cadencePos === "random") {
      subtitle += ` • ${tr("Zufallstakt", "Random Bar")}`;
    }
    if (mode === "rhythm-tap" && item.rhythmRead) {
      subtitle += ` • ${tr("Vom Blatt", "Sight-Reading")}`;
    }
  }

  return {
    title,
    subtitle,
    category: item.category || (typeof MODE_CATEGORY_MAP !== "undefined" ? MODE_CATEGORY_MAP[mode] : "")
  };
}

/** Stufen-Schlüssel aus profile.levelStats → Anzeigename, z. B. { title: "Intervalle (Aufwärts)", level: "Stufe 3 (Dur 5–8)" } */
function describePracticeNode(nodeKey) {
  const [rawMode, rawLevel, ...options] = String(nodeKey || "").split(":");
  const rhythmRead = rawMode === "rhythm-tap-read";
  const mode = rhythmRead ? "rhythm-tap" : rawMode;
  const title = getExerciseModeLocalizedName(mode);
  if (mode === "melody") {
    const [melodyKeyMode, melodyOctaveMode, melodyStyle] = options;
    const { subtitle } = formatAutoQuickMixDisplay({ mode, melodyRange: rawLevel, melodyKeyMode, melodyOctaveMode });
    return { title, level: `${subtitle} • ${getMelodyStyleLabel(melodyStyle)}` };
  }
  const lvl = parseInt(rawLevel, 10) || 1;
  const level = formatAutoQuickMixDisplay({ mode, level: lvl, rhythmRead }).subtitle;
  const detail = isCadenceMode(mode)
    ? (options[0] === "random" ? tr("Zufallstakt", "Random Bar") : "")
    : (options[0] ? getLocalizedExerciseNotationKeyLabel(mode, lvl, options[0], true) : "");
  return { title, level: [level, detail].filter(Boolean).join(" • ") };
}

function launchAutoQuickMixItem(item, returnView = state.currentView === "home" ? "home" : "space") {
  if (!item || !item.mode) return;
  if (typeof markSessionActivity === "function") markSessionActivity();
  const mode = item.mode;
  if (mode === "midi-chord" || mode === "midi-scale") {
    state.setMode(mode);
    if (typeof state.setMidiPlayLevel === "function") {
      state.setMidiPlayLevel(mode, item.level || 1);
    }
  } else if (mode === "rhythm-tap") {
    state.setMode(mode);
    state.setRhythmLevel(mode, item.level || 1, Boolean(item.rhythmRead));
  } else if (typeof applyModeAndLevelFromConfig === "function") {
    applyModeAndLevelFromConfig({
      mode,
      level: item.level,
      melodyRange: item.melodyRange,
      melodyKeyMode: item.melodyKeyMode,
      melodyOctaveMode: item.melodyOctaveMode,
      melodyStyle: item.melodyStyle,
      notationKeyMode: "none",
      bpm: 0
    });
    if ((mode === "cadence" || mode === "cadence-minor") && typeof state.setCadencePos === "function") {
      state.setCadencePos(item.cadencePos === "random" ? "random" : "last");
    }
  }
  state.exerciseReturnView = returnView;
  switchView("exercise");
}


