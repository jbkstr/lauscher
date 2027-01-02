/**
 * Lauscher • Tagesrunde (Phase 1, Schritt 5)
 * Eine kurze, geführte Übe-Runde aus bis zu vier Teilen, zusammengestellt aus dem eigenen Stand:
 *   1. Aufwärmen     – etwas, das zuletzt gut lief (levelStats), sonst der aktuelle Übungsstand.
 *      Auffrischen   – statt Aufwärmen, wenn eine sichere Stufe wieder fällig ist (Auffrisch-Plan in
 *                      js/categories.js); der Teil hat dann genug Aufgaben für den Auffrisch-Check
 *   2. Feinschliff   – stärkstes Verwechslungs-Paar mit Vergleichs-Drill (js/practice-insights.js),
 *                      sonst die Übung mit den höchsten Schwächen-Gewichten bzw. die schwächste Stufe
 *   3. Neuer Impuls  – nächste nicht sichere Stufe aus den Schwerpunkt-Kategorien, bevorzugt länger nicht geübt.
 *                      Ohne Lernpfad bleibt sie dran, bis dort 20 Aufgaben gelöst sind (profile.dailyRoundNewLevel)
 *   4. Ausklang      – wenige Aufgaben aus einer sicheren Stufe, damit die Runde leicht endet. Sie kommen vom
 *                      Aufwärmen, die Runde wird nicht länger
 * Gezählt wird nach Aufgaben (gelöst oder übersprungen), nicht nach Zeit. Während der Runde ist
 * „Automatisch weiter“ an; Übungseinstellungen und Übungsstand werden danach exakt wiederhergestellt.
 * Anbindung: beforeDailyRoundExercise()/afterDailyRoundExerciseGenerated() in generateExercise(),
 * noteDailyRoundSolved() in recordExerciseStreakSuccess(), noteDailyRoundSkipped() am Überspringen-Knopf,
 * endDailyRound() beim Verlassen der Übung (switchView), Fenster #dailyRoundBackdrop (Start, Hörpause, Schlussmusik & Rückblick).
 */
"use strict";

const DAILY_ROUND_HIGHLIGHTS_ENABLED = true;
const DAILY_ROUND_LENGTHS = [6, 12, 21];                 // Kurz / Normal / Lang
const DAILY_ROUND_DEFAULT_LENGTH = 12;
const DAILY_ROUND_MINUTES = { 6: 3, 12: 5, 21: 10 };
const DAILY_ROUND_SUMMARY_MIN_TASKS = 3;                  // vorzeitiges Ende: Rückblick erst ab so vielen Aufgaben
const DAILY_ROUND_FINISH_FALLBACK_MS = 6000;              // Sicherheitsnetz, falls nach der letzten Aufgabe keine neue erzeugt wird
const DAILY_ROUND_PLAYBACK_BLOCK_MS = 1500;               // Wiedergabe direkt nach dem Ende unterdrücken
const DAILY_ROUND_STALE_DAYS = 7;
const DAILY_ROUND_REFRESH_COOLDOWN_DAYS = 2;              // mindestens 2 Tage Abstand zwischen Auffrisch-Runden, solange Neues offen ist
const DAILY_ROUND_WARMUP_MIN_RECENT = 5;
const DAILY_ROUND_WARMUP_MIN_RATE = 0.8;
const DAILY_ROUND_WEAK_SCOPE_MIN = 1.5;
const DAILY_ROUND_STAY_ENABLED = true;
const DAILY_ROUND_STAY_TASKS = 20;                        // so viele gelöste Aufgaben lang bleibt das Neue dasselbe
const DAILY_ROUND_CLOSING_ENABLED = true;
const DAILY_ROUND_CLOSING_TASKS = { 6: 1, 12: 2, 21: 3 };

// Übungen der Tagesrunde (v1): aus EXERCISE_MODE_REGISTRY (js/catalogs.js) abgeleitet.
// Stufen in sinnvoller Lern-Reihenfolge (Intervalle: Dur → Moll → chromatisch; ohne eigene Auswahl).
const DAILY_ROUND_MODE_LEVELS = Object.fromEntries(
  Object.entries(EXERCISE_MODE_REGISTRY)
    .filter(([, spec]) => Array.isArray(spec.dailyRoundLevels))
    .map(([mode, spec]) => [mode, spec.dailyRoundLevels.slice()])
);

// „Neuer Impuls“: Übungen je Kategorie in Lern-Reihenfolge. Eine spätere Übung kommt erst in Frage,
// wenn die vorige schon einmal geübt wurde – so bleiben Einsteiger auf dem Einsteiger-Pfad.
const DAILY_ROUND_CATEGORY_MODES = {
  interval: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone", "intonation"],
  chords: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"],
  cadence: ["cadence", "cadence-minor"],
  solfege: ["solfege"],
  modes: ["modes-scale", "modes-char", "modes-cadence"],
  rhythm: ["rhythm-meter", "rhythm-dictation"],
  production: ["prod-tone", "prod-eq-noise"]
};
const DAILY_ROUND_CATEGORY_ORDER = ["interval", "chords", "cadence", "solfege", "modes", "rhythm", "production"];

const DAILY_ROUND_AUTO_NEXT_KEYS = ["autoNextAfterCorrect", "solfegeAutoNext", "melodyAutoNext", "rhythmDictationAutoNext", "rhythmTapAutoNext"];

let _dailyRoundLastEndedAt = 0;
let _dailyRoundSuppressPlayOnce = false;
let _dailyRoundFinishTimer = null;
let _dailyRoundPendingPlan = null;
let _dailyRoundLastSummary = null;
let _dailyRoundListenOnly = false;                        // im Startfenster ist „Heute nur hören“ gewählt

// ---------- Hilfen: Stufen, Schlüssel & Einstellungen ----------
function isDailyRoundActive() {
  return Boolean(state?.dailyRound?.active);
}

function isDailyRoundMode(mode) {
  return Object.prototype.hasOwnProperty.call(DAILY_ROUND_MODE_LEVELS, mode);
}

function isCadenceRoundMode(mode) {
  return mode === "cadence" || mode === "cadence-minor";
}

function getDailyRoundLevelKey(mode) {
  if (isCadenceRoundMode(mode)) return "difficulty";
  return PRACTICE_NODE_LEVEL_SETTING[mode] || null;
}

function getDailyRoundNodeKey(mode, level) {
  return isCadenceRoundMode(mode) ? `${mode}:${level}:last` : `${mode}:${level}`;
}

/** Node-Schlüssel aus profile.levelStats → { mode, level } (nur Übungen der Tagesrunde) */
function parseDailyRoundNodeKey(key) {
  const parts = String(key || "").split(":");
  const mode = parts[0];
  if (!isDailyRoundModeAllowed(mode)) return null;
  const level = parseInt(parts[1], 10);
  if (!getDailyRoundAllowedLevels(mode).includes(level)) return null;
  if (isCadenceRoundMode(mode) && parts[2] !== "last") return null;
  if (!isCadenceRoundMode(mode) && parts.length !== 2) return null;
  return { mode, level };
}

function makeDailyRoundTarget(mode, level, extra = {}) {
  if (!isDailyRoundModeAllowed(mode) || !getDailyRoundAllowedLevels(mode).includes(level)) return null;
  return { mode, level, nodeKey: getDailyRoundNodeKey(mode, level), ...extra };
}

function getDailyRoundToday() {
  return getLevelStatsDay();
}

function getDailyRoundStatsEntries() {
  const all = state?.profile?.levelStats;
  if (!all || typeof all !== "object") return [];
  return Object.keys(all).map(key => {
    const parsed = parseDailyRoundNodeKey(key);
    const stats = parsed ? getPracticeNodeStats(key) : null;
    return parsed && stats ? { ...parsed, nodeKey: key, stats } : null;
  }).filter(Boolean);
}

function getDailyRoundAllowedCategories() {
  const hidden = (typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled() && typeof EXPLORER_MODE_POLICY === "object")
    ? (EXPLORER_MODE_POLICY.hiddenCategories || [])
    : [];
  return DAILY_ROUND_CATEGORY_ORDER.filter(cat => !hidden.includes(cat));
}

function isDailyRoundModeAllowed(mode) {
  if (!isDailyRoundMode(mode)) return false;
  const cat = getCategoryForMode(mode);
  if (!getDailyRoundAllowedCategories().includes(cat)) return false;
  if (typeof isModeAllowedInExplorerMix === "function" && !isModeAllowedInExplorerMix(mode)) return false;
  return true;
}

function getDailyRoundAllowedLevels(mode) {
  if (!isDailyRoundModeAllowed(mode)) return [];
  const raw = DAILY_ROUND_MODE_LEVELS[mode] || [];
  if (typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled()) {
    const filtered = typeof getExplorerAllowedLevelsForMix === "function"
      ? getExplorerAllowedLevelsForMix(mode, raw)
      : raw;
    const maxLvl = typeof EXPLORER_MODE_POLICY === "object"
      ? EXPLORER_MODE_POLICY.maxLevelsByMode?.[mode]
      : null;
    if (typeof maxLvl !== "number") return [];
    return filtered.filter(lvl => isLevelWithinExplorerLimit(mode, lvl));
  }
  return raw;
}

/** Aktuelle Stufe einer Übung aus den Einstellungen (bzw. dem Übungsstand), falls gültig */
function getDailyRoundCurrentLevel(mode, settings = state?.settings) {
  const levelKey = getDailyRoundLevelKey(mode);
  const lvl = parseInt(settings?.[levelKey], 10);
  return getDailyRoundAllowedLevels(mode).includes(lvl) ? lvl : null;
}

/** Erste noch nicht sichere Stufe einer Übung in Lern-Reihenfolge (null = alles sicher) */
function getDailyRoundNextLevel(mode) {
  const levels = getDailyRoundAllowedLevels(mode).filter(lvl =>
    !isExerciseEntryLevel(mode, lvl) || !isEntryLevelOutgrown(getDailyRoundNodeKey(mode, lvl)));
  return levels.find(lvl => getPracticeNodeStatus(getDailyRoundNodeKey(mode, lvl)) !== "mastered") ?? null;
}

function getDailyRoundModeLastDay(mode, entries) {
  return entries.filter(e => e.mode === mode).reduce((max, e) => Math.max(max, e.stats.lastDay || 0), -Infinity);
}

/** Nur erreichbare, exakt mit der Tagesrunde kompatible Lernpfad-Schritte. */
function getActiveLearningPathDailyCandidates() {
  const path = getActiveLearningPath();
  if (!path) return null;
  const progress = getLearningPathProgress(path);
  if (progress.complete) return null;
  const entries = progress.entries.filter(({ stageIdx }) => stageIdx <= progress.stageIdx).map(entry => {
    const { step } = entry;
    if (step.kind !== "practice") return null;
    const target = makeDailyRoundTarget(step.mode, step.level);
    if (!target || target.nodeKey !== getLearningPathStepKey(step)) return null;
    // Nur Optionen übernehmen, die der Runden-Runner auch tatsächlich einstellt.
    const settings = getLearningPathStepSettings(step);
    if (Object.entries(step.options || {}).some(([key, value]) =>
      (key !== "intervalMelodicThenHarmonic" && key !== "cadencePos") || settings[key] !== value)) return null;
    if (settings.rhythmTapReadMode || settings.cadencePos === "random") return null;
    if (settings.intervalMelodicThenHarmonic !== undefined) {
      target.intervalMelodicThenHarmonic = settings.intervalMelodicThenHarmonic;
    }
    return { ...entry, target: { ...target, pathId: path.id } };
  }).filter(Boolean);
  const current = entries.filter(entry => entry.stageIdx === progress.stageIdx);
  if (!current.length) return null;
  const open = current.filter(entry => entry.status !== "done")
    .sort((a, b) => Number(a.optional) - Number(b.optional))
    .map(entry => entry.target);
  return { open, reached: new Map(entries.map(({ target }) => [target.nodeKey, target])) };
}

// ---------- Blöcke wählen ----------
/** Das Neue der letzten Runden, solange dort noch keine 20 Aufgaben gelöst sind und es weiter der nächste Schritt ist */
function getDailyRoundStayTarget() {
  const parsed = DAILY_ROUND_STAY_ENABLED ? parseDailyRoundNodeKey(state?.profile?.dailyRoundNewLevel) : null;
  if (!parsed || !getDailyRoundCategoryQueue().includes(getCategoryForMode(parsed.mode))) return null;
  const target = makeDailyRoundTarget(parsed.mode, parsed.level);
  return getPracticeNodeStats(target.nodeKey)?.solved < DAILY_ROUND_STAY_TASKS
    && getDailyRoundNextLevel(parsed.mode) === parsed.level ? target : null;
}

/** Gelöstes Neues merken. Wer den ganzen Teil überspringt, bekommt in der nächsten Runde etwas anderes. */
function noteDailyRoundNewLevel(r, solved) {
  const block = r.plan.blocks[r.blockIdx];
  if (block.kind !== "impulse" || !state.profile) return;
  if (solved) r.newLevelSolved = true;
  const next = r.newLevelSolved ? block.nodeKey : "";
  if (state.profile.dailyRoundNewLevel === next) return;
  state.profile.dailyRoundNewLevel = next;
  scheduleReviewWeightsSave();
}

/** Feinschliff: Verwechslung (mit Drill) → Schwächen-Gewichte → schwächste zuletzt geübte Stufe. stay kommt schon als Neues dran. */
function pickDailyRoundPolishTarget(entries, preferred = null, stay = null) {
  const accept = target => target && target.nodeKey !== stay?.nodeKey && (!preferred || preferred.has(target.nodeKey));
  // a) Stärkstes Verwechslungs-Paar
  const spots = typeof getTrickySpots === "function"
    ? getTrickySpots(preferred ? Infinity : 6, 1).filter(s => isDailyRoundModeAllowed(getFocusScopeConfig(s.scope)?.mode))
    : [];
  for (const spot of (preferred ? spots : spots.slice(0, 1))) {
    const cfg = getFocusScopeConfig(spot.scope);
    const usualLevel = getFocusDrillLevel(spot.scope, spot.keys);
    const level = preferred && !preferred.has(getDailyRoundNodeKey(cfg.mode, usualLevel))
      ? getFocusScopeAllowedLevels(cfg).find(lvl => preferred.has(getDailyRoundNodeKey(cfg.mode, lvl)) &&
        spot.keys.every(key => (cfg.pool(lvl) || []).includes(key)))
      : usualLevel;
    const target = level != null ? makeDailyRoundTarget(cfg.mode, level, { drill: { scope: spot.scope, keys: [...spot.keys] } }) : null;
    if (accept(target)) return target;
  }

  // b) Übung mit den höchsten Schwächen-Gewichten
  const weights = state?.profile?.reviewWeights;
  if (weights && typeof weights === "object") {
    const today = getReviewWeightDay();
    const ranked = Object.keys(weights).map(scope => {
      const cfg = getFocusScopeConfig(scope);
      if (!cfg || !isDailyRoundModeAllowed(cfg.mode)) return null;
      const total = Object.values(weights[scope] || {}).reduce((sum, rec) => sum + getEffectiveReviewWeight(rec, today), 0);
      return { scope, mode: cfg.mode, total };
    }).filter(item => item && item.total >= DAILY_ROUND_WEAK_SCOPE_MIN)
      .sort((a, b) => b.total - a.total);
    for (const item of ranked) {
      const recent = entries.filter(e => e.mode === item.mode && (!preferred || preferred.has(e.nodeKey))).sort((a, b) => b.stats.lastDay - a.stats.lastDay)[0];
      const level = recent?.level ?? getDailyRoundCurrentLevel(item.mode);
      const target = level != null ? makeDailyRoundTarget(item.mode, level) : null;
      if (accept(target)) return target;
    }
  }

  // c) Zuletzt geübte, noch nicht sichere Stufe mit der niedrigsten Trefferquote (letzte 14 Tage)
  const today = getDailyRoundToday();
  const weak = entries
    .filter(e => accept(e) && isDailyRoundModeAllowed(e.mode) && !e.stats.mastered && e.stats.recentTotal >= 3 && today - e.stats.lastDay <= 14)
    .sort((a, b) => (a.stats.recentFirstTry / a.stats.recentTotal) - (b.stats.recentFirstTry / b.stats.recentTotal)
      || b.stats.lastDay - a.stats.lastDay)[0];
  return weak ? makeDailyRoundTarget(weak.mode, weak.level) : null;
}

function parseDailyRoundDayKey(dayKey) {
  if (typeof dayKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) return null;
  const [y, m, d] = dayKey.split("-").map(Number);
  return getLocalCalendarDayIndex(new Date(y, m - 1, d, 12, 0, 0).getTime());
}

function formatDailyRoundDayKey(dayIdx) {
  const u = new Date(Number(dayIdx) * 86400000);
  const y = u.getUTCFullYear();
  const m = String(u.getUTCMonth() + 1).padStart(2, "0");
  const d = String(u.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Cooldown: verhindert, dass die Tagesrunde an aufeinanderfolgenden Tagen nur Alt-Stufen auffrischt */
function isDailyRoundRefreshOnCooldown(today = getDailyRoundToday()) {
  const lastStr = state?.profile?.achievements?.stats?.lastDailyRoundRefreshDay;
  const lastIdx = parseDailyRoundDayKey(lastStr);
  return lastIdx !== null && today >= lastIdx && (today - lastIdx) < DAILY_ROUND_REFRESH_COOLDOWN_DAYS;
}

/**
 * Auffrischen: die am längsten überfällige sichere Stufe (Frontier-gefiltert).
 * Mit aktivem Lernpfad bleiben fällige Stufen im Pfad (bzw. gewählten Schwerpunkten); mit gesetzten
 * Schwerpunkten werden nur diese Kategorien berücksichtigt, bei „Allround“ alle erlaubten.
 */
function pickDailyRoundRefreshTarget(preferred = null) {
  if (typeof getPracticeNodesNeedingRefresh !== "function") return null;
  const dueNodes = getPracticeNodesNeedingRefresh(key => {
    const parsed = parseDailyRoundNodeKey(key);
    return Boolean(parsed && isDailyRoundModeAllowed(parsed.mode));
  });
  if (!dueNodes.length) return null;
  if (preferred) {
    const fromPath = dueNodes.find(node => preferred.has(node.nodeKey));
    if (fromPath) {
      const parsed = parseDailyRoundNodeKey(fromPath.nodeKey);
      return makeDailyRoundTarget(parsed.mode, parsed.level);
    }
  }
  const focused = typeof getFocusedHomeCategories === "function" ? getFocusedHomeCategories(state?.profile) : new Set();
  if (focused.size > 0) {
    const fromFocus = dueNodes.find(node => {
      const parsed = parseDailyRoundNodeKey(node.nodeKey);
      const cat = parsed && typeof getCategoryForMode === "function" ? getCategoryForMode(parsed.mode) : null;
      return Boolean(cat && focused.has(cat));
    });
    if (!fromFocus) return null;
    const parsed = parseDailyRoundNodeKey(fromFocus.nodeKey);
    return makeDailyRoundTarget(parsed.mode, parsed.level);
  }
  if (preferred) return null;
  const parsed = parseDailyRoundNodeKey(dueNodes[0].nodeKey);
  return makeDailyRoundTarget(parsed.mode, parsed.level);
}

function isDailyRoundLevelGoingWell(stats) {
  return Boolean(stats) && stats.recentTotal >= DAILY_ROUND_WARMUP_MIN_RECENT
    && stats.recentFirstTry / stats.recentTotal >= DAILY_ROUND_WARMUP_MIN_RATE;
}

/**
 * Aufwärmen: kürzlich geübte Stufe mit guter Trefferquote → aktueller Übungsstand → Einstieg der Schwerpunkte.
 * stay kommt schon als Neues dran. Dann lieber kein Aufwärmen als daneben noch ein ungeübter Einstieg.
 */
function pickDailyRoundWarmupTarget(entries, exclude, avoidDuplicate = false, stay = null) {
  const good = entries
    .filter(e => isDailyRoundModeAllowed(e.mode) && e.nodeKey !== exclude?.nodeKey && e.nodeKey !== stay?.nodeKey && isDailyRoundLevelGoingWell(e.stats))
    .sort((a, b) => b.stats.lastDay - a.stats.lastDay
      || (b.stats.recentFirstTry / b.stats.recentTotal) - (a.stats.recentFirstTry / a.stats.recentTotal));
  // Lieber eine andere Übung als der Feinschliff
  const pick = good.find(e => e.mode !== exclude?.mode) || good[0];
  if (pick) return makeDailyRoundTarget(pick.mode, pick.level);

  const curMode = state?.settings?.mode;
  if (isDailyRoundModeAllowed(curMode)) {
    const level = getDailyRoundCurrentLevel(curMode);
    const target = level != null ? makeDailyRoundTarget(curMode, level) : null;
    if (target && target.nodeKey !== stay?.nodeKey && (!avoidDuplicate || target.nodeKey !== exclude?.nodeKey)) return target;
  }
  if (stay) return null;
  const cats = getDailyRoundCategoryQueue();
  for (const cat of cats) {
    const modes = (DAILY_ROUND_CATEGORY_MODES[cat] || []).filter(isDailyRoundModeAllowed);
    for (const mode of modes) {
      const levels = getDailyRoundAllowedLevels(mode);
      const target = levels.length ? makeDailyRoundTarget(mode, levels[0]) : null;
      if (target && (!avoidDuplicate || target.nodeKey !== exclude?.nodeKey)) return target;
    }
  }
  return null;
}

/**
 * Ausklang: eine sichere Stufe, bevorzugt aus dem Lernpfad, dann aus den Schwerpunkten, dann aus dem Rest. Innerhalb dieser
 * Gruppen stehen Stufen hinten, die schon in der Runde vorkommen oder zum Auffrischen fällig sind. Sonst kommt die am
 * längsten nicht geübte zuerst, so wechselt der Ausklang von Runde zu Runde. Ohne sichere Stufe: der erste Teil der Runde, falls er zuletzt gut lief, sonst
 * die Einstiegsstufe seiner Übung. null, wenn es nur dieselbe Stufe wie im Teil davor gäbe.
 */
function pickDailyRoundClosingTarget(entries, blocks, reached = null) {
  const lastKey = blocks[blocks.length - 1].nodeKey;
  const usedKeys = new Set(blocks.map(block => block.nodeKey));
  const focused = getFocusedHomeCategories(state?.profile);
  const rank = ({ nodeKey, mode, stats }) => (reached?.has(nodeKey) ? 0 : (focused.has(getCategoryForMode(mode)) ? 4 : 8))
    + (stats.needsRefresh ? 2 : 0) + (usedKeys.has(nodeKey) ? 1 : 0);
  const secure = entries
    .filter(e => e.stats.mastered && e.nodeKey !== lastKey)
    .sort((a, b) => rank(a) - rank(b) || a.stats.lastDay - b.stats.lastDay)[0];
  if (secure) return makeDailyRoundTarget(secure.mode, secure.level);

  const { mode, level, nodeKey } = blocks[0];
  const target = makeDailyRoundTarget(mode, isDailyRoundLevelGoingWell(getPracticeNodeStats(nodeKey))
    ? level : getDailyRoundAllowedLevels(mode)[0]);
  return target?.nodeKey === lastKey ? null : target;
}

/** Kategorien für „Neuer Impuls“: Schwerpunkte zuerst (ohne Schwerpunkt alle) */
function getDailyRoundCategoryQueue() {
  const allowed = getDailyRoundAllowedCategories();
  const focused = typeof getFocusedHomeCategories === "function" ? getFocusedHomeCategories(state?.profile) : new Set();
  const focusList = allowed.filter(cat => focused.has(cat));
  return focusList.length ? focusList : allowed;
}

/** Neuer Impuls: nächste nicht sichere Stufe, bevorzugt seit 7 Tagen nicht geübt, wechselt von Tag zu Tag */
function pickDailyRoundImpulseTarget(entries, usedModes) {
  const today = getDailyRoundToday();
  const practicedModes = new Set(entries.map(e => e.mode));
  const candidates = [];
  getDailyRoundCategoryQueue().forEach(cat => {
    const modes = (DAILY_ROUND_CATEGORY_MODES[cat] || []).filter(isDailyRoundModeAllowed);
    modes.forEach((mode, idx) => {
      if (usedModes.has(mode)) return;
      if (idx > 0 && !practicedModes.has(modes[idx - 1])) return;
      const level = getDailyRoundNextLevel(mode);
      if (level == null) return;
      const lastDay = getDailyRoundModeLastDay(mode, entries);
      candidates.push({ mode, level, stale: !Number.isFinite(lastDay) || today - lastDay >= DAILY_ROUND_STALE_DAYS });
    });
  });
  if (!candidates.length) return null;
  const stale = candidates.filter(c => c.stale);
  const group = stale.length ? stale : candidates;
  const pick = group[today % group.length];
  return makeDailyRoundTarget(pick.mode, pick.level);
}

/**
 * Rundenplan: { length, blocks: [{ kind, mode, level, nodeKey, quota, drill? }] }.
 * Fehlt ein sinnvoller Teil oder wäre er doppelt, wird er weggelassen und die Aufgaben verteilt. Nur der Ausklang darf eine
 * Stufe der Runde wiederholen.
 */
function buildDailyRoundPlan(length = getDailyRoundLength()) {
  const total = DAILY_ROUND_LENGTHS.includes(length) ? length : DAILY_ROUND_DEFAULT_LENGTH;
  const entries = getDailyRoundStatsEntries();
  const path = getActiveLearningPathDailyCandidates();
  const stay = path ? null : getDailyRoundStayTarget();
  const polish = (path && pickDailyRoundPolishTarget(entries, path.reached)) || pickDailyRoundPolishTarget(entries, null, stay);
  const rawRefresh = pickDailyRoundRefreshTarget(path?.reached);
  const hasNewOption = Boolean(
    stay
    || path?.open.some(target => target.nodeKey !== polish?.nodeKey)
    || pickDailyRoundImpulseTarget(entries, new Set([polish?.mode].filter(Boolean)))
  );
  const refresh = rawRefresh && (!isDailyRoundRefreshOnCooldown() || !hasNewOption) ? rawRefresh : null;
  // Ist eine sichere Stufe wieder fällig (und nicht im Cooldown), ersetzt „Auffrischen“ das Aufwärmen
  const opener = refresh
    ? ["refresh", refresh]
    : ["warmup", pickDailyRoundWarmupTarget(entries, polish, Boolean(path), stay)];
  const used = new Set([opener[1]?.mode, polish?.mode].filter(Boolean));
  const impulse = path?.open.find(target => target.nodeKey !== opener[1]?.nodeKey && target.nodeKey !== polish?.nodeKey)
    || stay
    || pickDailyRoundImpulseTarget(entries, used);

  const blocks = [];
  const seen = new Set();
  [opener, ["polish", polish], ["impulse", impulse]].forEach(([kind, target]) => {
    if (!target || seen.has(target.nodeKey)) return;
    seen.add(target.nodeKey);
    blocks.push({ kind, ...path?.reached.get(target.nodeKey), ...target });
  });
  if (!blocks.length) {
    const fallback = makeDailyRoundTarget("interval-melodic", 1);
    blocks.push({ kind: "warmup", ...fallback });
  }
  // Auffrischen bekommt ab der normalen Länge genau die Check-Länge (3 Aufgaben), damit Feinschliff & Neues
  // den Hauptteil der Runde behalten; in der kurzen Runde läuft der Check ggf. über zwei Runden weiter.
  let remaining = total;
  let open = blocks.length;
  const checkTasks = typeof NODE_REFRESH_CHECK_TASKS === "number" ? NODE_REFRESH_CHECK_TASKS : 3;
  const refreshBlock = blocks.find(b => b.kind === "refresh");
  const hasFixedCheck = Boolean(refreshBlock && blocks.length > 1 && total >= DAILY_ROUND_DEFAULT_LENGTH);
  // In der kurzen Runde gehört auch der Ausklang zum Auffrisch-Check, sonst bräuchte der drei statt zwei Runden.
  const closing = !DAILY_ROUND_CLOSING_ENABLED ? null
    : (refreshBlock && !hasFixedCheck && blocks.length > 1 ? refresh : pickDailyRoundClosingTarget(entries, blocks, path?.reached));
  // Seine Aufgaben kommen vom ersten Teil. Neben dem festen Check geben Feinschliff & Neues ab, in der normalen Runde nur eine.
  const closingTasks = !closing ? 0 : (hasFixedCheck && total === DAILY_ROUND_DEFAULT_LENGTH ? 1 : DAILY_ROUND_CLOSING_TASKS[total]);
  if (hasFixedCheck) {
    refreshBlock.quota = checkTasks;
    remaining -= checkTasks + closingTasks;
    open -= 1;
  }
  const base = Math.floor(remaining / open);
  let rest = remaining - base * open;
  blocks.forEach(block => {
    if (block.quota) return;
    block.quota = base + (rest > 0 ? 1 : 0);
    if (rest > 0) rest -= 1;
  });
  if (closing) {
    if (!hasFixedCheck) blocks[0].quota -= closingTasks;
    blocks.push({ kind: "closing", ...path?.reached.get(closing.nodeKey), ...closing, quota: closingTasks });
  }
  return { length: total, blocks };
}

function getDailyRoundLength() {
  const raw = Number(state?.profile?.dailyRoundLength);
  return DAILY_ROUND_LENGTHS.includes(raw) ? raw : DAILY_ROUND_DEFAULT_LENGTH;
}

// ---------- Texte ----------
function getDailyRoundBlockLabel(kind) {
  if (kind === "polish") return tr("Feinschliff", "Fine-tuning");
  if (kind === "impulse") return tr("Neuer Impuls", "Something new");
  if (kind === "refresh") return tr("Auffrischen", "Refresher");
  if (kind === "closing") return tr("Ausklang", "Wind-down");
  if (kind === "return") return tr("Zum Ankommen", "Easing back in");
  return tr("Aufwärmen", "Warm-up");
}

/** Titel & Stufen-Text einer Übung, ohne die echten Einstellungen dauerhaft zu ändern */
function describeDailyRoundTarget(target) {
  if (!target) return { title: "", sub: "" };
  const saved = state.settings;
  let title = "";
  let sub = "";
  try {
    const preview = { ...saved, mode: target.mode, rhythmTapReadMode: false };
    preview[getDailyRoundLevelKey(target.mode)] = target.level;
    if (isCadenceRoundMode(target.mode)) preview.cadencePos = "last";
    const melodicOption = target.intervalMelodicThenHarmonic ?? state.dailyRound?.prevSettings?.intervalMelodicThenHarmonic;
    if (melodicOption !== undefined) preview.intervalMelodicThenHarmonic = melodicOption;
    state.settings = preview;
    title = (typeof getLocalizedMixModeLabel === "function" ? getLocalizedMixModeLabel(target.mode) : "") ||
      getCategoryTitle(getCategoryForMode(target.mode));
    sub = state.getModeSummaryText(false) || "";
  } catch (_) {
    title = title || target.mode;
  } finally {
    state.settings = saved;
  }
  return { title, sub };
}

/** Zusatzzeile im Rundenplan: beim Auffrischen, wie lange die Stufe her ist */
function getDailyRoundRefreshText(block) {
  if (block?.kind !== "refresh") return "";
  const stats = getPracticeNodeStats(block.nodeKey);
  const ago = stats ? getDailyRoundToday() - stats.lastDay : 0;
  return ago >= 7
    ? tf("Zuletzt geübt vor {n} Tagen · kurzer Check", "Last practiced {n} days ago · quick check", { n: ago })
    : tr("Kurzer Auffrisch-Check", "Quick refresher check");
}

function getDailyRoundDrillText(block) {
  if (!block?.drill || typeof getTrickySpotLabels !== "function") return "";
  const labels = getTrickySpotLabels({ scope: block.drill.scope, keys: block.drill.keys });
  return labels ? tf("Fokus: {pair}", "Focus: {pair}", { pair: getTrickySpotPairText(labels) }) : "";
}

function getDailyRoundHeaderText() {
  const r = state?.dailyRound;
  if (!r?.active) return "";
  const block = r.plan.blocks[r.blockIdx];
  const shown = Math.min(r.done + 1, r.plan.length);
  if (r.plan.isReturn) return `${getDailyRoundBlockLabel("return")} • ${shown} / ${r.plan.length}`;
  return tf("Tagesrunde • {block} • {n} / {total}", "Daily round • {block} • {n} / {total}", {
    block: getDailyRoundBlockLabel(block?.kind),
    n: shown,
    total: r.plan.length
  });
}

// ---------- Ablauf ----------
function snapshotDailyRoundSettings() {
  const keys = new Set([
    ...getPracticeProgressKeys(),
    ...DAILY_ROUND_AUTO_NEXT_KEYS,
    "loop", "bpm", "randomBpm", "rhythmTapReadMode", "difficulty", "cadencePos", "intervalMelodicThenHarmonic"
  ]);
  const snap = {};
  keys.forEach(key => {
    if (Object.prototype.hasOwnProperty.call(state.settings, key)) {
      const val = state.settings[key];
      snap[key] = Array.isArray(val) ? [...val] : val;
    }
  });
  return snap;
}

function applyDailyRoundBlockSettings(block) {
  const s = state.settings;
  s.mode = block.mode;
  s.rhythmTapReadMode = false;
  if (block.mode === "solfege" && typeof state.setSolfegeDifficulty === "function") {
    state.setSolfegeDifficulty(block.level);
  } else {
    s[getDailyRoundLevelKey(block.mode)] = block.level;
  }
  if (isCadenceRoundMode(block.mode)) s.cadencePos = "last";
  const melodicOption = block.intervalMelodicThenHarmonic ?? state.dailyRound?.prevSettings?.intervalMelodicThenHarmonic;
  if (melodicOption !== undefined) s.intervalMelodicThenHarmonic = melodicOption;
  DAILY_ROUND_AUTO_NEXT_KEYS.forEach(key => { s[key] = true; });
  s.loop = false;
  s.randomBpm = false;
  const bpm = getDefaultExerciseBpm(block.mode);
  s.bpm = bpm;
  state.activeBpm = bpm;
  state.hasManualExerciseBpm = false;

  if (block.drill && typeof FOCUS_DRILL_TASKS !== "undefined") {
    state.focusDrill = { scope: block.drill.scope, keys: [...block.drill.keys], remaining: block.quota, lastKey: null, silent: true };
  } else {
    cancelFocusDrill();
  }
  if (typeof syncAutoNextControls === "function") syncAutoNextControls();
  state.updateHeaderSubtext();
}

function startDailyRound(plan = _dailyRoundPendingPlan || buildDailyRoundPlan()) {
  if (!plan?.blocks?.length || state.exam?.active) return false;
  if (state.listenOnly?.active && typeof setListenOnlyMode === "function") setListenOnlyMode(false);
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  clearTimeout(_dailyRoundFinishTimer);
  _dailyRoundPendingPlan = null;

  state.dailyRound = {
    active: true,
    plan,
    blockIdx: 0,
    doneInBlock: 0,
    done: 0,
    solved: 0,
    firstTry: 0,
    blockStats: plan.blocks.map(() => ({ done: 0, firstTry: 0 })),
    results: {},
    prevSettings: snapshotDailyRoundSettings(),
    prevHasManualBpm: Boolean(state.hasManualExerciseBpm),
    prevActiveBpm: state.activeBpm,
    finishing: false,
    startedAt: Date.now()
  };
  applyDailyRoundBlockSettings(plan.blocks[0]);
  setModalVisibility(null);
  state.exerciseReturnView = state.currentView === "space" ? "space" : "home";
  switchView("exercise", { preserveBpm: true });
  state.updateHeaderSubtext();
  showDailyRoundBlockToast(0);
  // Erste Aufgabe gleich vorspielen (direkt im Tipp, damit iOS den Ton erlaubt) – außer ein Tutorial ist offen
  const tutorialOpen = typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive();
  if (!tutorialOpen && state.currentView === "exercise") playSequence();
  return true;
}

function showDailyRoundBlockToast(idx) {
  const r = state.dailyRound;
  const block = r?.plan?.blocks?.[idx];
  if (!block || typeof showAppToast !== "function") return;
  const desc = describeDailyRoundTarget(block);
  const label = getDailyRoundBlockLabel(block.kind);
  const head = r.plan.isReturn ? label : tf("Teil {n}: {block}", "Part {n}: {block}", { n: idx + 1, block: label });
  showAppToast(desc.title ? `${head} – ${desc.title}` : head, "success");
}

/** Nach der Hörpause (js/listening-pause.js) beginnt der nächste Teil wie nach „Weiter“ */
function continueDailyRound(r, play) {
  if (state.dailyRound !== r || !r.active || state.currentView !== "exercise") return;
  generateExercise();
  if (play) playSequence();
}

/** Aufruf ganz oben in generateExercise(): Teilwechsel bzw. Ende. "ended" und "pause" (Hörpause) = keine neue Aufgabe erzeugen. */
function beforeDailyRoundExercise() {
  const r = state?.dailyRound;
  if (!r?.active || state.exam?.active) return null;
  if (r.finishing || r.done >= r.plan.length) {
    completeDailyRound();
    return "ended";
  }
  if (r.doneInBlock >= r.plan.blocks[r.blockIdx].quota && r.blockIdx < r.plan.blocks.length - 1) {
    if (isListeningPauseActive() || offerRoundListeningPause(r, ({ play = true } = {}) => continueDailyRound(r, play))) return "pause";
    r.blockIdx += 1;
    r.doneInBlock = 0;
    applyDailyRoundBlockSettings(r.plan.blocks[r.blockIdx]);
    r.offerTutorial = true;
    showDailyRoundBlockToast(r.blockIdx);
  }
  return null;
}

/** Aufruf am Ende von generateExercise(): Aufgabe gehört zur Runde; neue Übungsart ggf. erst erklären */
function afterDailyRoundExerciseGenerated(ex) {
  const r = state?.dailyRound;
  if (!r?.active || !ex) return;
  ex.dailyRoundTask = true;
  if (!r.offerTutorial) return;
  r.offerTutorial = false;
  if (typeof getTutorialGroupId !== "function" || typeof maybeOfferExerciseTutorial !== "function") return;
  const groupId = getTutorialGroupId(ex);
  const unseen = groupId && typeof isExerciseTutorialsEnabled === "function" && isExerciseTutorialsEnabled() &&
    typeof getSeenTutorialSet === "function" && !getSeenTutorialSet().has(groupId);
  if (!unseen) return;
  // Neue Mechanik mitten in der Runde: nicht sofort abspielen, sondern zuerst die kurze Einführung anbieten
  _dailyRoundSuppressPlayOnce = true;
  setTimeout(() => {
    _dailyRoundSuppressPlayOnce = false;
    if (state.dailyRound?.active && state.currentExercise === ex) maybeOfferExerciseTutorial(ex);
  }, 0);
}

/** Aufruf am Anfang von playSequence(): direkt nach dem Ende, während der Hörpause und vor einer Einführung nichts abspielen */
function shouldBlockDailyRoundPlayback() {
  if (isListeningPauseActive()) return true;
  if (_dailyRoundSuppressPlayOnce) {
    _dailyRoundSuppressPlayOnce = false;
    return true;
  }
  return state?.currentView !== "exercise" && Date.now() - _dailyRoundLastEndedAt < DAILY_ROUND_PLAYBACK_BLOCK_MS;
}

function countDailyRoundTask(ex, { solved }) {
  const r = state?.dailyRound;
  if (!r?.active || r.finishing || !ex?.dailyRoundTask || ex.dailyRoundCounted || state.exam?.active) return false;
  ex.dailyRoundCounted = true;
  const firstTry = solved && !ex.hadWrongAttempt;
  r.done += 1;
  r.doneInBlock += 1;
  if (solved) r.solved += 1;
  if (firstTry) r.firstTry += 1;
  const bs = r.blockStats[r.blockIdx];
  if (bs) {
    bs.done += 1;
    if (firstTry) bs.firstTry += 1;
  }
  noteDailyRoundNewLevel(r, solved);
  if (ex.reviewScope && ex.reviewKey != null) {
    // Gleiche Klänge auf verschiedenen Stufen nicht zusammenzählen.
    const id = r.blockIdx + "|" + ex.reviewScope + "|" + ex.reviewKey;
    const { seq } = r.results[id] ||= { scope: ex.reviewScope, key: String(ex.reviewKey), seq: [] };
    if (!solved) seq.length = 0;
    else {
      seq.push(firstTry ? 1 : 0);
      if (["chord-arp-up", "chord-arp-down", "interval-chords"].includes(ex.reviewScope)
          && ["maj", "min"].includes(ex.reviewKey)) r.hasEncore = true;
      if (["interval-melodic", "interval-melodic-down", "interval-harmonic"].includes(ex.reviewScope)
          && ["m3", "M3"].includes(ex.reviewKey)) r.hasThirdEncore = true;
    }
  }
  if (r.plan.blocks[r.blockIdx].quota - r.doneInBlock <= LISTENING_PAUSE_PREPARE_TASKS) prepareRoundListeningPause(r);
  if (r.plan.length - r.done <= CLOSING_MUSIC_PREPARE_TASKS) prepareClosingMusic(r);
  if (r.done >= r.plan.length) {
    r.finishing = true;
    beginRoundEnd();
    clearTimeout(_dailyRoundFinishTimer);
    // Normalerweise endet die Runde, sobald die nächste Aufgabe erzeugt würde (nach Feedback & Auflösung)
    _dailyRoundFinishTimer = setTimeout(() => {
      if (state.dailyRound === r && r.active && state.currentExercise === ex && !state.isPlaying) completeDailyRound();
    }, DAILY_ROUND_FINISH_FALLBACK_MS);
  }
  state.updateHeaderSubtext();
  return true;
}

/** Aufruf aus recordExerciseStreakSuccess(): einmal pro gelöster Aufgabe */
function noteDailyRoundSolved(ex) {
  countDailyRoundTask(ex, { solved: true });
}

/** Aufruf am Überspringen-Knopf (vor generateExercise): übersprungene Aufgaben zählen mit */
function noteDailyRoundSkipped(ex) {
  if (ex?.isSolved || ex?.dailyRoundCounted) return;
  countDailyRoundTask(ex, { solved: false });
}

function restoreDailyRoundSettings(r) {
  Object.assign(state.settings, r.prevSettings);
  state.hasManualExerciseBpm = r.prevHasManualBpm;
  state.activeBpm = r.prevActiveBpm || state.settings.bpm;
  if (state.focusDrill?.silent) state.focusDrill = null;
  if (typeof syncAutoNextControls === "function") syncAutoNextControls();
  state.updateHeaderSubtext();
  state.updateQuickStartLabel();
}

function recordDailyRoundCompletion(round = null) {
  if (round?.plan?.isReturn) return;                      // drei Aufgaben zum Ankommen sind keine Tagesrunde
  if (typeof ensureProfileAchievements !== "function" || !state?.profile) return;
  const stats = ensureProfileAchievements().stats;
  if (isPracticeStatsEnabled()) stats.dailyRoundsCompleted = Math.min(100000, (Number(stats.dailyRoundsCompleted) || 0) + 1);
  // Nur das letzte Datum, für „Heute geschafft“ auf der Startseite
  stats.lastDailyRoundDay = getLocalDateKey(Date.now());
  if (round?.plan?.blocks?.some(b => b.kind === "refresh")) {
    stats.lastDailyRoundRefreshDay = formatDailyRoundDayKey(getDailyRoundToday());
  }
  if (typeof addPracticeDay === "function") addPracticeDay(stats);
  if (typeof addPracticeDayLogEntry === "function") addPracticeDayLogEntry(stats, { dailyRound: true });
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
}

/** Letzte Aufgabe erledigt: Einstellungen zurück, Startseite, Abschluss-Fenster */
function completeDailyRound() {
  const r = state?.dailyRound;
  if (!r?.active) return;
  clearTimeout(_dailyRoundFinishTimer);
  r.active = false;
  _dailyRoundLastEndedAt = Date.now();
  restoreDailyRoundSettings(r);
  recordDailyRoundCompletion(r);
  const summary = buildDailyRoundSummary(r, { completed: true });
  state.dailyRound = null;
  if (state.currentView === "exercise") {
    switchView(r.returnView || state.exerciseReturnView || "home", { skipHistoryPush: true });
    if (typeof replaceAppHistory === "function") replaceAppHistory(null);
  }
  finishRoundWithMusic(r, summary);
}

// ---------- Abschluss von Runde und Mix ----------
let _roundEndMilestones = null;       // sammelt ab der letzten Aufgabe, was sonst als Hinweis über dem Rückblick läge

function beginRoundEnd() {
  _roundEndMilestones ||= [];
}

/** Meilensteine von der letzten Aufgabe bis zum Rückblick stehen dort als Zeile. false = wie gewohnt als Hinweis zeigen. */
function collectRoundEndMilestones(lines) {
  if (!_roundEndMilestones) return false;
  _roundEndMilestones.push(...lines);
  return true;
}

function takeRoundEndMilestones() {
  const lines = [...new Set(_roundEndMilestones || [])];
  _roundEndMilestones = null;
  return lines;
}

/** Erst die Schlussmusik im Rundenfenster, dann der Rückblick. Ohne Musik kommt er sofort. */
function finishRoundWithMusic(r, summary) {
  if (!startClosingMusic(r, () => openDailyRoundSummary(summary))) {
    openDailyRoundSummary(summary);
    return;
  }
  _dailyRoundLastSummary = summary;
  renderDailyRoundMascot("listening");
  showDailyRoundPane("closing");
  setModalVisibility("dailyRound");
}

/** Es gibt keinen Rückblick mehr: Die gesammelten Meilensteine kommen doch als Hinweis */
function flushRoundEndMilestones() {
  takeRoundEndMilestones().forEach(line => queueAppToast(line, "success", 3800));
}

/** Ein anderes Fenster öffnet sich während der Schlussmusik */
function cancelRoundClosing() {
  if (stopClosingMusic()) flushRoundEndMilestones();
}

/** Runde endet vorzeitig (Übung verlassen): Einstellungen zurück, ab 3 Aufgaben ein kurzer Rückblick */
function endDailyRound({ reason = "left" } = {}) {
  const r = state?.dailyRound;
  if (!r?.active) return;
  clearTimeout(_dailyRoundFinishTimer);
  r.active = false;
  if (cancelListeningPause() && getOpenModalName() === "dailyRound") setModalVisibility(null);
  _dailyRoundLastEndedAt = Date.now();
  restoreDailyRoundSettings(r);
  state.dailyRound = null;
  if (r.done >= r.plan.length) {
    // Letzte Aufgabe war schon gelöst, nur die Auflösung lief noch
    recordDailyRoundCompletion(r);
    const summary = buildDailyRoundSummary(r, { completed: true });
    setTimeout(() => openDailyRoundSummary(summary), 0);
    return;
  }
  if (reason === "left" && r.done >= DAILY_ROUND_SUMMARY_MIN_TASKS) {
    const summary = buildDailyRoundSummary(r, { completed: false });
    setTimeout(() => openDailyRoundSummary(summary), 0);
  } else if (!showLevelChangesToast(r)) {
    showAppToast(r.plan.isReturn ? tr("Runde beendet", "Round ended") : tr("Tagesrunde beendet", "Daily round ended"), "success");
  }
}

// ---------- Rückblick ----------
function buildDailyRoundSummary(r, { completed }) {
  // 1. Neu sichere und aufgefrischte Stufen: alle, die übrigen Hinweise füllen nur bis zwei auf
  const notes = getLevelChangeLines(r);
  // 2. Erst verwechselt, am Ende zweimal richtig
  Object.values(r.results).forEach(({ scope, key, seq }) => {
    if (notes.length >= 2) return;
    if (!seq.includes(0) || seq.slice(-2).join("") !== "11") return;
    const cfg = typeof getFocusScopeConfig === "function" ? getFocusScopeConfig(scope) : null;
    let label = "";
    try { label = cfg ? String(cfg.label(key) || "") : ""; } catch (_) { label = ""; }
    if (label) notes.push(tf("{item} hast du zuletzt zweimal auf Anhieb erkannt.", "You recognized {item} on the first try both times after a mix-up.", { item: label }));
  });
  // 3. Ein Teil ganz ohne Fehlversuch. Ausklang und Rückkehr sind leicht gewählt, dafür gibt es kein Lob
  r.blockStats.forEach((bs, idx) => {
    if (notes.length >= 2 || bs.done < 2 || bs.firstTry !== bs.done || ["closing", "return"].includes(r.plan.blocks[idx].kind)) return;
    notes.push(tf("{block} · Du hast alle {n} Aufgaben auf Anhieb gelöst.", "{block} · You got all {n} tasks right on the first try.", {
      n: bs.done,
      block: getDailyRoundBlockLabel(r.plan.blocks[idx].kind)
    }));
  });
  // 4. Sonst: was geübt wurde
  if (!notes.length && r.solved > 0) {
    const titles = [...new Set(r.plan.blocks
      .filter((_, idx) => (r.blockStats[idx]?.done || 0) > 0)
      .map(block => describeDailyRoundTarget(block).title)
      .filter(Boolean))];
    if (titles.length) notes.push(tf("Heute hast du {list} geübt.", "Today you practiced {list}.", { list: titles.join(", ") }));
  }
  const encoreTopic = r.hasEncore ? "majorMinor" : (r.hasThirdEncore ? "minorMajorThird" : null);
  return { completed, isReturn: Boolean(r.plan.isReturn), done: r.done, firstTry: r.firstTry, notes: [...new Set(notes)],
    hasEncore: completed && Boolean(encoreTopic), encoreTopic: completed ? encoreTopic : null, length: r.plan.length };
}

// ---------- Fenster: Start & Abschluss ----------
function renderDailyRoundStartPane() {
  const plan = _dailyRoundPendingPlan;
  const list = document.getElementById("dailyRoundPlanList");
  if (!plan || !list) return;
  list.innerHTML = plan.blocks.map((block, idx) => {
    const desc = describeDailyRoundTarget(block);
    const drill = getDailyRoundDrillText(block) || getDailyRoundRefreshText(block);
    return `
      <li class="daily-round-plan-item">
        <span class="daily-round-plan-num" aria-hidden="true">${idx + 1}</span>
        <span class="daily-round-plan-copy">
          <span class="daily-round-plan-kind">${escapeHtml(getDailyRoundBlockLabel(block.kind))} · ${escapeHtml(tf("Aufgaben: {n}", "Tasks: {n}", { n: block.quota }))}</span>
          <span class="daily-round-plan-title">${escapeHtml(desc.title)}</span>
          ${desc.sub ? `<span class="daily-round-plan-sub">${escapeHtml(desc.sub)}</span>` : ""}
          ${block.pathId ? `<span class="daily-round-plan-sub">${escapeHtml(tr("Aus deinem Lernpfad", "From your learning path"))}</span>` : ""}
          ${drill ? `<span class="daily-round-plan-focus">${escapeHtml(drill)}</span>` : ""}
        </span>
      </li>`;
  }).join("");
  document.querySelectorAll("[data-daily-round-length]").forEach(btn => {
    const len = Number(btn.dataset.dailyRoundLength);
    const active = !_dailyRoundListenOnly && len === plan.length;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
    const sub = btn.querySelector(".opt-btn-line-sub");
    if (sub) sub.textContent = tf("≈ {n} Min.", "≈ {n} min", { n: getDailyRoundMinutes(len) });
  });
  const listenBtn = document.getElementById("dailyRoundListenBtn");
  if (!listenBtn) return;
  listenBtn.classList.toggle("hidden", !LISTENING_PAUSE_ENABLED);
  listenBtn.classList.toggle("active", _dailyRoundListenOnly);
  listenBtn.setAttribute("aria-pressed", String(_dailyRoundListenOnly));
  listenBtn.querySelector(".opt-btn-line-main").textContent = tr("Heute nur hören", "Just listening today");
  listenBtn.querySelector(".opt-btn-line-sub").textContent = tf("≈ {n} Min.", "≈ {n} min", { n: LISTENING_SESSION_MINUTES });
  list.classList.toggle("hidden", _dailyRoundListenOnly);
  document.getElementById("dailyRoundIntro").textContent = _dailyRoundListenOnly
    ? (isPracticeStatsEnabled()
        ? tr("Zehn kurze Stücke zum Zuhören. Der Bildschirm nennt die Klänge, sobald sie erklingen. Es gibt keine Aufgaben, und der Tag zählt als Übungstag.",
          "Ten short pieces to listen to. The screen names the sounds as you hear them. There are no tasks, and the day counts as a practice day.")
        : tr("Zehn kurze Stücke zum Zuhören. Der Bildschirm nennt die Klänge, sobald sie erklingen. Es gibt keine Aufgaben.",
          "Ten short pieces to listen to. The screen names the sounds as you hear them. There are no tasks."))
    : getStaticI18nText("dailyRound.startSub");
  document.getElementById("dailyRoundStartBtn").textContent = _dailyRoundListenOnly
    ? tr("▶ Anhören", "▶ Listen") : getStaticI18nText("dailyRound.startBtn");
}

function renderDailyRoundMascot(mood) {
  const mascot = document.getElementById("dailyRoundMascot");
  if (mascot && typeof getMascotSVG === "function") mascot.innerHTML = getMascotSVG(mood, { slot: "dailyRound" });
}

function showDailyRoundPane(pane) {
  document.getElementById("encorePane")?.classList.toggle("hidden", pane !== "encore");
  if (pane !== "encore" && typeof stopMusicalEncore === "function") stopMusicalEncore();
  document.getElementById("endingQuizPane")?.classList.toggle("hidden", pane !== "ending");
  // Mit dem Angebot zum Selbsthören braucht die Zugabe den Platz des Maskottchens
  document.querySelector("#dailyRoundBackdrop .daily-round-dialog")?.classList.toggle("is-encore-quiz",
    pane === "encore" && !document.getElementById("encoreQuizBtn").classList.contains("hidden"));
  document.querySelector("#dailyRoundBackdrop .daily-round-dialog")?.classList.toggle("is-start-pane", pane === "start");
  document.querySelector("#dailyRoundBackdrop .daily-round-dialog")?.classList.toggle("is-closing-pane", pane === "closing");
  document.getElementById("closingMusicPane")?.classList.toggle("hidden", pane !== "closing");
  document.querySelector("#dailyRoundBackdrop .daily-round-dialog")?.classList.toggle("is-pause-pane", pane === "pause");
  document.querySelector("#dailyRoundBackdrop .daily-round-dialog")?.classList.remove("is-skippable");
  document.getElementById("listeningPausePane")?.classList.toggle("hidden", pane !== "pause");
  document.getElementById("dailyRoundStartPane")?.classList.toggle("hidden", pane !== "start");
  document.getElementById("dailyRoundSummaryPane")?.classList.toggle("hidden", pane !== "summary");
  const isMixSummary = (pane === "summary" || pane === "closing") && _dailyRoundLastSummary?.kind === "mix";
  const heading = document.getElementById("dailyRoundHeading");
  if (heading) {
    if (pane === "encore") {
      heading.textContent = typeof encoreTopic !== "undefined" && encoreTopic === "minorMajorThird"
        ? tr("Zwei Melodieanfänge", "Two melody openings")
        : tr("Zwei Schlüsse", "Two endings");
    } else if (pane === "ending") {
      heading.textContent = ENCORE_QUIZZES[encoreTopic].heading();
    } else if (pane === "pause") {
      heading.textContent = getListeningPauseHeading();
    } else if (pane === "summary" || pane === "closing") {
      if (isMixSummary) {
        heading.textContent = _dailyRoundLastSummary.completed
          ? (_dailyRoundLastSummary.homework && !_dailyRoundLastSummary.homework.title
              ? tr("Hausaufgabe geschafft!", "Homework done!") // eigener Satz: Das Geschlecht passt sonst in manchen Sprachen nicht
              : _dailyRoundLastSummary.mixTitle
              ? tf("{name} geschafft!", "{name} done!", { name: _dailyRoundLastSummary.mixTitle })
              : tr("Mix geschafft!", "Mix done!"))
          : _dailyRoundLastSummary.homework ? tr("Runde beendet", "Round ended") : tr("Mix beendet", "Mix ended");
      } else {
        heading.textContent = _dailyRoundLastSummary?.completed
          ? (_dailyRoundLastSummary.isReturn ? tr("Gut angekommen!", "You’re back in!") : tr("Tagesrunde geschafft!", "Daily round done!"))
          : tr("Runde beendet", "Round ended");
      }
    } else {
      heading.textContent = getStaticI18nText("dailyRound.startHeading") || tr("Deine Tagesrunde", "Your daily round");
    }
  }
  const doneBtn = document.getElementById("dailyRoundDoneBtn");
  if (doneBtn) {
    doneBtn.textContent = isMixSummary
      ? tr("Fertig", "Done")
      : (getStaticI18nText("dailyRound.doneBtn") || tr("Fertig für heute", "Done for today"));
  }
  const againBtn = document.getElementById("dailyRoundAgainBtn");
  if (againBtn) {
    againBtn.textContent = isMixSummary && !_dailyRoundLastSummary.homework
      ? tr("Mix wiederholen", "Repeat mix")
      : (_dailyRoundLastSummary?.isReturn ? tr("Weiter mit der Tagesrunde", "Go on to the daily round") : "")
        || (getStaticI18nText("dailyRound.againBtn") || tr("Noch eine Runde", "Another round"));
  }
}

function openDailyRoundStart() {
  if (state.exam?.active || isDailyRoundActive()) return;
  _dailyRoundPendingPlan = buildDailyRoundPlan(getDailyRoundLength());
  _dailyRoundListenOnly = false;
  const mascot = document.getElementById("dailyRoundMascot");
  if (mascot && typeof getMascotSVG === "function") mascot.innerHTML = getMascotSVG("idle", { slot: "dailyRound" });
  showDailyRoundPane("start");
  renderDailyRoundStartPane();
  setModalVisibility("dailyRound");
}

function setDailyRoundLength(len) {
  if (!DAILY_ROUND_LENGTHS.includes(len) || !state?.profile) return;
  state.profile.dailyRoundLength = len;
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  _dailyRoundPendingPlan = buildDailyRoundPlan(len);
  _dailyRoundListenOnly = false;
  renderDailyRoundStartPane();
  renderHomeDailyRoundRow();
}

function renderDailyRoundWeekStrip() {
  const host = document.getElementById("dailyRoundWeek");
  if (!host) return;
  document.getElementById("dailyRoundWeekWrap")?.classList.toggle("hidden", !isPracticeStatsEnabled());
  const week = isPracticeStatsEnabled() && typeof getCurrentWeekPracticeStats === "function"
    ? getCurrentWeekPracticeStats()
    : null;
  let practicedCount = 0;
  if (week) {
    practicedCount = week.practicedCount;
    host.innerHTML = week.days.map(item => {
      const narrow = formatPracticeCalendarDate(item.date, { weekday: "narrow" });
      const long = formatPracticeCalendarDate(item.date, { weekday: "long" });
      const detail = item.isFuture ? "" : `: ${item.practiced ? tr("Geübt", "Practiced") : tr("Kein Eintrag", "No entry")}`;
      const cls = ["daily-round-week-dot", item.practiced ? "is-practiced" : "", item.isToday ? "is-today" : "", item.isFuture ? "is-future" : ""]
        .filter(Boolean).join(" ");
      return `<li class="daily-round-week-day" aria-label="${escapeHtml(long + detail)}"><span class="daily-round-week-name" aria-hidden="true">${escapeHtml(narrow)}</span><span class="${cls}" aria-hidden="true"></span></li>`;
    }).join("");
  }
  const goalEl = document.getElementById("dailyRoundWeekGoal");
  if (goalEl) {
    const hintsOn = typeof isProgressHintsEnabled === "function" ? isProgressHintsEnabled() : true;
    const goal = typeof getWeeklyGoalDays === "function" ? getWeeklyGoalDays() : 0;
    if (hintsOn && goal > 0) {
      const reached = practicedCount >= goal;
      goalEl.textContent = reached
        ? tr("Wochenziel erreicht ✓", "Weekly goal reached ✓")
        : tf("Diese Woche: {done} von {goal} Tagen", "This week: {done} of {goal} days", { done: practicedCount, goal });
      goalEl.classList.toggle("is-reached", reached);
      goalEl.classList.remove("hidden");
    } else {
      goalEl.textContent = "";
      goalEl.classList.remove("is-reached");
      goalEl.classList.add("hidden");
    }
  }
}

function openDailyRoundSummary(summary) {
  if (!summary) return;
  _dailyRoundLastSummary = summary;
  renderDailyRoundMascot("happy");
  const headline = document.getElementById("dailyRoundSummaryHeadline");
  const isMix = summary.kind === "mix";
  const hintsOn = isProgressHintsEnabled();
  let highlight = "";
  let details = [];
  if (isMix) {
    highlight = DAILY_ROUND_HIGHLIGHTS_ENABLED && hintsOn ? (summary.highlight || "") : "";
    // Übung, Umfang und Trefferzahl stehen nach einer Hausaufgabe auf der Karte „Für deine Stunde“
    details = [...(highlight ? summary.moreHighlights || [] : []), ...(summary.lessonCard ? [] : summary.notes || [])];
  } else {
    const lines = hintsOn ? (summary.notes || []) : [];
    highlight = DAILY_ROUND_HIGHLIGHTS_ENABLED ? (lines[0] || "") : "";
    details = highlight ? lines.slice(1) : lines;
  }
  details = [...details, ...takeRoundEndMilestones()];
  const encore = document.getElementById("dailyRoundEncoreBtn");
  if (encore) {
    encore.classList.toggle("hidden", !MUSICAL_ENCORE_ENABLED || !summary.hasEncore);
    encore.textContent = getEncoreLabel(summary.encoreTopic || "majorMinor");
  }
  renderLessonCardInSummary(summary.lessonCard);
  if (headline) {
    headline.textContent = highlight || (summary.lessonCard ? "" : tf("Trainierte Klänge: {n}", "Sounds trained: {n}", { n: summary.done }));
    headline.classList.toggle("hidden", !headline.textContent);
  }
  // Gesamtstand über alle Teile: Die Hinweise unten loben nur einzelne Teile ohne Fehlversuch
  // („Aufwärmen: alles auf Anhieb richtig“) – ohne diese Zeile wirkte das, als wäre alles fehlerfrei gewesen.
  const firstTryEl = document.getElementById("dailyRoundSummaryFirstTry");
  const hasFirstTry = Number.isFinite(summary.firstTry) && summary.done > 0;
  if (firstTryEl) {
    firstTryEl.textContent = hasFirstTry
      ? tf("Auf Anhieb richtig: {first} von {done}", "Right on the first try: {first} of {done}", {
          first: summary.firstTry,
          done: summary.done
        })
      : "";
    firstTryEl.classList.toggle("hidden", !hasFirstTry || Boolean(summary.lessonCard));
  }
  const notes = document.getElementById("dailyRoundSummaryNotes");
  if (notes) {
    notes.innerHTML = details.map(note => `<li>${escapeHtml(note)}</li>`).join("");
    notes.classList.toggle("hidden", !details.length);
  }
  renderDailyRoundWeekStrip();
  // „Noch eine Runde“ nur nach einer ganz geschafften Runde – nach einem Abbruch reicht „Fertig“
  document.getElementById("dailyRoundAgainBtn")?.classList.toggle("hidden", !summary.completed);
  // „Weiter“ verschwindet mit der Schlussmusik, der Fokus bleibt im Fenster
  const hadFocusInClosing = document.activeElement?.id === "closingMusicNextBtn";
  showDailyRoundPane("summary");
  setModalVisibility("dailyRound");
  if (hadFocusInClosing) document.querySelector("#dailyRoundBackdrop .daily-round-dialog")?.focus({ preventScroll: true });
  if (typeof announceForScreenReader === "function") {
    announceForScreenReader(`${document.getElementById("dailyRoundHeading")?.textContent || ""} ${headline?.textContent || ""} ${hasFirstTry ? firstTryEl?.textContent || "" : ""}`.trim());
  }
}

// ---------- Startseite: Zeile in der Hero-Karte ----------
function renderHomeDailyRoundRow() {
  const btn = document.getElementById("homeDailyRoundBtn");
  if (!btn) return;
  const visible = Boolean(state?.profile) && state.profile.hasPracticed !== false && !state.exam?.active;
  btn.classList.toggle("hidden", !visible);
  if (!visible) return;
  const stats = state.profile.achievements?.stats || {};
  const doneToday = stats.lastDailyRoundDay && stats.lastDailyRoundDay === getLocalDateKey(Date.now());
  const sub = document.getElementById("homeDailyRoundSub");
  const minutes = getDailyRoundMinutes(getDailyRoundLength());
  let subText = doneToday
    ? tr("Heute geschafft ✓ · Lust auf noch eine?", "Done for today ✓ · Fancy another?")
    : (buildDailyRoundPlan().blocks.some(b => b.kind === "refresh")
      ? tf("Auffrischen, Feinschliff & Neues · ≈ {n} Min.", "Refresher, fine-tuning & something new · ≈ {n} min", { n: minutes })
      : tf("Aufwärmen, Feinschliff & Neues · ≈ {n} Min.", "Warm-up, fine-tuning & something new · ≈ {n} min", { n: minutes }));
  const hintsOn = typeof isProgressHintsEnabled === "function" ? isProgressHintsEnabled() : true;
  const goal = typeof getWeeklyGoalDays === "function" ? getWeeklyGoalDays() : 0;
  if (hintsOn && goal > 0 && typeof getCurrentWeekPracticeStats === "function") {
    const week = getCurrentWeekPracticeStats();
    const goalPart = week.practicedCount >= goal
      ? tr("Wochenziel ✓", "Weekly goal ✓")
      : tf("Woche: {done}/{goal}", "Week: {done}/{goal}", { done: week.practicedCount, goal });
    // Wochenstand vorn: Wird die Zeile gekürzt, trifft es die gleichbleibende Beschreibung, nicht den Stand
    subText = `${goalPart} · ${subText}`;
  }
  if (sub) sub.textContent = subText;
  btn.classList.toggle("is-done-today", Boolean(doneToday));
  const title = getStaticI18nText("home.dailyRoundTitle") || tr("Tagesrunde", "Daily round");
  btn.setAttribute("aria-label", `${title} – ${subText}`);
}

function initDailyRound() {
  // Frühere Versionen speicherten die Musikauswahl dauerhaft. Alte Einträge ungelesen entfernen.
  for (const key of ["lauschebaer_closing_music_v1", "lauschebaer_listening_pause_v1"]) {
    try { localStorage.removeItem(key); } catch (_) {}
  }
  const initRoundExtras = () => {
    if (typeof initMusicalEncore === "function") initMusicalEncore();
    if (typeof initEndingQuiz === "function") initEndingQuiz();
  };
  if (typeof whenExerciseScriptsReady === "function") whenExerciseScriptsReady(initRoundExtras);
  else initRoundExtras();
  initListeningPause();
  document.getElementById("homeDailyRoundBtn")?.addEventListener("click", () => openDailyRoundStart());
  document.querySelectorAll("[data-daily-round-length]").forEach(btn => {
    btn.addEventListener("click", () => setDailyRoundLength(Number(btn.dataset.dailyRoundLength)));
  });
  document.getElementById("dailyRoundListenBtn")?.addEventListener("click", () => {
    _dailyRoundListenOnly = true;
    renderDailyRoundStartPane();
  });
  document.getElementById("dailyRoundStartBtn")?.addEventListener("click", (e) => {
    if (!_dailyRoundListenOnly) { startDailyRound(); return; }
    e.stopPropagation();
    startListeningSession();
  });
  document.getElementById("dailyRoundLaterBtn")?.addEventListener("click", () => setModalVisibility(null));
  document.getElementById("closeDailyRoundBtn")?.addEventListener("click", () => {
    if (!isClosingMusicActive()) setModalVisibility(null);
  });
  document.getElementById("dailyRoundAgainBtn")?.addEventListener("click", () => {
    if (_dailyRoundLastSummary?.homework) {
      applyHomeworkConfigAndLaunch(_dailyRoundLastSummary.homework);
      return;
    }
    if (_dailyRoundLastSummary?.kind === "mix" && _dailyRoundLastSummary.mixId && typeof startPracticeMixById === "function") {
      setModalVisibility(null);
      startPracticeMixById(_dailyRoundLastSummary.mixId, _dailyRoundLastSummary.returnView || "home");
      return;
    }
    openDailyRoundStart();
  });
  document.getElementById("dailyRoundDoneBtn")?.addEventListener("click", () => {
    const isMix = _dailyRoundLastSummary?.kind === "mix";
    setModalVisibility(null);
    if (!isMix && state.currentView !== "home") switchView("home");
  });
  const backdrop = document.getElementById("dailyRoundBackdrop");
  backdrop?.addEventListener("click", (e) => {
    // Während der Schlussmusik führt jeder Tipp zum Rückblick
    if (isClosingMusicActive()) skipClosingMusic();
    else if (isListeningPausePlaying()) tapListeningPause();
    else if (e.target === backdrop) setModalVisibility(null);
  });
  renderHomeDailyRoundRow();
}
