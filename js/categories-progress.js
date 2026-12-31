/**
 * Lauscher • Kategorie-Fortschritt, Auffrischen & Zurücksetzen (profile.levelStats)
 *
 * Enthält Einsteiger-Übungen, Stufen-Stand, Auffrischungs-Logik, Stufen-Marker
 * („angespielt“ / „sitzt sicher“ / „Als Nächstes“) sowie das gezielte Zurücksetzen
 * einzelner Übungsbereiche. Wird vor js/categories.js geladen.
 */

"use strict";

// Einsteiger-Übungen (zentral gepflegt): Schlüssel siehe getExerciseNodeKey()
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
  if (d.launchMelodyChords) return `melody-chords:${d.launchMelodyChords}`;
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

// ---------- STAND PRO STUFE (profile.levelStats, Format & Prüfung in js/profile-schema.js) ----------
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
  noteAppInstallPractice();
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
// Sichere Stufen kommen nach NODE_REFRESH_INTERVAL_DAYS (js/profile-schema.js: 14 → 35 → 90 → 180 Tage) wieder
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

  bindOutsideDismiss({
    isOpen: () => isCategoryProgressResetOpen(),
    isInside: (e) => Boolean(pop?.contains(e.target) || triggerBtn?.contains(e.target)),
    onDismiss: () => closeCategoryProgressResetPopover({ restoreFocus: false })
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
