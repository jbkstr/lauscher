/**
 * Lauscher • Gemerkte Übungen, Mix-Builder & Übungsreihen-Runner (js/practice-mix.js)
 *
 * - Gemerkte Übungen (`profile.savedExercises`): einzelne Übungen mit allen aktuellen Einstellungen,
 *   lokal gespeichert über das „Übung teilen“-Fenster oder empfangene Übungs-Links.
 * - Übe-Mixe (`profile.mixes`): echte mehrstufige Übungsreihen (`steps[]`), bei denen für jeden Schritt
 *   entweder eine Aufgabenanzahl („Aufgaben“) oder eine Dauer („Min.“) gewählt wird.
 * - Laufzeit-Runner (`state.practiceMix`): führt Schritt für Schritt durch die Reihe – ähnlich wie
 *   `js/daily-round.js`, inklusive Aufgaben-Zähler, aktivem Minuten-Timer, Notenlesen-Warteschlange,
 *   Einstellungs-Wiederherstellung und Abschluss-Rückblick.
 */
"use strict";

const PRACTICE_MIX_AUTO_NEXT_KEYS = [
  "autoNextAfterCorrect",
  "solfegeAutoNext",
  "melodyAutoNext",
  "rhythmDictationAutoNext",
  "rhythmTapAutoNext"
];
const PRACTICE_MIX_FINISH_FALLBACK_MS = 6000;
const PRACTICE_MIX_PLAYBACK_BLOCK_MS = 1500;
const PRACTICE_MIX_SUMMARY_MIN_TASKS = 2;

let _practiceMixLastEndedAt = 0;
let _practiceMixSuppressPlayOnce = false;
let _practiceMixFinishTimer = null;
let _practiceMixNotationTimer = null;
let _practiceMixTickInterval = null;

// Zustand des Mix-Builders im Konto-Blatt (data-account-sheet-panel="mix")
let _mixEditorState = {
  editingMixId: null,
  title: "",
  steps: [],
  catalogOpen: false
};

// ---------- 1. KONFIGURATION ANWENDEN & FORMATIEREN ----------

/**
 * Wendet eine vollständige Übungskonfiguration (gemerkte Übung, Mix-Schritt oder geteilte Übung)
 * sauber auf `state.settings` an – inkl. Modus, Stufe, Tempo & modusspezifischen Optionen.
 */
function applyFullExerciseConfigToState(cfg) {
  const clean = sanitizeExerciseConfig(cfg);
  if (!clean) return { applied: false, hasCustomBpm: false };

  const mode = clean.mode;
  if (isSingMatchMode(mode) && typeof state.setSingMatchLevel === "function") {
    state.setMode(mode);
    state.setSingMatchLevel(mode, clean.level);
    if (mode === "sing-interval") {
      state.settings.singIntervalDirection = clean.singIntervalDirection || "up";
    }
  } else if (isMidiPlayMode(mode) && typeof state.setMidiPlayLevel === "function") {
    state.setMode(mode);
    state.setMidiPlayLevel(mode, clean.level);
    if (mode === "midi-interval") {
      state.settings.midiIntervalDirection = clean.midiIntervalDirection || "up";
    }
  } else if (mode === "interval-custom") {
    state.setMode("interval-custom");
    state.settings.intervalCustomRoot = clean.intervalCustomRoot || "random";
    state.settings.intervalCustomScale = clean.intervalCustomScale || "ionian";
    state.settings.intervalCustomScope = clean.intervalCustomScope || "full";
    state.settings.intervalCustomPool = Array.isArray(clean.intervalCustomPool) ? [...clean.intervalCustomPool] : null;
  } else if (typeof applyModeAndLevelFromConfig === "function") {
    applyModeAndLevelFromConfig({
      mode: clean.mode,
      level: clean.level,
      bpm: clean.bpm || 0,
      melodyRange: clean.melodyRange || (mode === "melody" ? clean.level : undefined),
      melodyKeyMode: clean.melodyKeyMode || "fixed",
      melodyOctaveMode: clean.melodyOctaveMode || "single",
      melodyStyle: clean.melodyStyle || "steady",
      melodyPulse: clean.melodyPulse !== false,
      notationKeyMode: clean.notationKeyMode || "none"
    });
  } else {
    state.setMode(mode);
  }

  if (mode === "interval-melodic" || mode === "interval-melodic-down" || mode === "interval-custom") {
    state.settings.intervalMelodicThenHarmonic = Boolean(clean.intervalMelodicThenHarmonic);
  }
  if (mode === "cadence" || mode === "cadence-minor") {
    state.settings.cadencePos = clean.cadencePos === "random" ? "random" : "last";
    state.settings.keyMode = clean.keyMode || "fixed";
    state.settings.timeSig = clean.timeSignature || "4/4";
  }
  if (isCadenceEndingMode(mode)) {
    state.settings.keyMode = clean.keyMode || "fixed";
  }
  if (mode === "solfege" && clean.level === 17) {
    state.settings.solfegeCustomKey = clean.solfegeCustomKey || "C";
    state.settings.solfegeCustomTonality = clean.solfegeCustomTonality || "major";
    state.settings.solfegeCustomRange = clean.solfegeCustomRange || "full";
    state.settings.solfegeCustomOctave = clean.solfegeCustomOctave || "single";
  }
  if (mode === "rhythm-tap") {
    state.settings.rhythmTapReadMode = Boolean(clean.rhythmTapReadMode);
    state.settings.rhythmTapClick = clean.rhythmTapClick !== false;
  }
  if (mode.startsWith("modes-")) {
    state.settings.modesRoot = clean.modesRoot || "auto";
    state.settings.modesRootPad = Boolean(clean.modesRootPad);
  }
  if (CHORD_ROOT_MODES.includes(mode)) {
    state.settings.chordRoot = clean.chordRoot || "0";
  }

  const hasCustomBpm = Boolean(clean.bpm && clean.bpm >= 55 && doesExerciseModeSupportBpm(mode));
  if (hasCustomBpm) {
    state.settings.bpm = clean.bpm;
    state.settings.randomBpm = false;
    state.activeBpm = clean.bpm;
    state.hasManualExerciseBpm = true;
    const inlineSlider = document.getElementById("inlineBpmSlider");
    if (inlineSlider) inlineSlider.value = clean.bpm;
  }

  return { applied: true, hasCustomBpm };
}

function getExerciseModeLocalizedName(mode) {
  if (typeof getHomeworkModeDisplayName === "function") {
    return getHomeworkModeDisplayName(mode);
  }
  if (typeof getLocalizedMixModeLabel === "function") {
    return getLocalizedMixModeLabel(mode);
  }
  return getDefaultExerciseLabelForCatalog(mode);
}

function getSavedExerciseDisplayTitle(entry) {
  if (!entry) return "";
  const defaultCatalogLabel = getDefaultExerciseLabelForCatalog(entry.mode);
  const localizedMode = getExerciseModeLocalizedName(entry.mode);
  if (!entry.title || entry.title === defaultCatalogLabel) {
    return localizedMode;
  }
  return entry.title;
}

function formatSavedExerciseSubtitle(entry) {
  if (!entry) return "";
  if (typeof formatHomeworkSummaryChips === "function") {
    const chips = formatHomeworkSummaryChips(entry);
    if (chips.length > 0) return chips.join(" • ");
  }
  const lvlText = typeof getLevelDisplayForMix === "function"
    ? getLevelDisplayForMix(entry.mode, entry.level)
    : tf("Stufe {lvl}", "Level {lvl}", { lvl: entry.level });
  const bpmText = doesExerciseModeSupportBpm(entry.mode) && entry.bpm > 0 ? ` • ${entry.bpm} BPM` : "";
  return `${lvlText}${bpmText}`;
}

function formatMixStepLimit(step) {
  if (!step) return "";
  const val = Math.max(MIX_STEP_MIN_LIMIT, Math.min(MIX_STEP_MAX_LIMIT, Number(step.limitValue) || MIX_STEP_DEFAULT_TASKS));
  if (step.limitType === "minutes") {
    return tf("{n} Min.", "{n} min", { n: val });
  }
  return val === 1
    ? tr("1 Aufgabe", "1 task")
    : tf("{n} Aufgaben", "{n} tasks", { n: val });
}

function formatMixStepsTotals(steps) {
  const list = Array.isArray(steps) ? steps : [];
  if (list.length === 0) return "";
  const countPart = list.length === 1
    ? tr("1 Übung", "1 exercise")
    : tf("{n} Übungen", "{n} exercises", { n: list.length });
  let totalTasks = 0;
  let totalMins = 0;
  list.forEach(s => {
    const val = Math.max(MIX_STEP_MIN_LIMIT, Math.min(MIX_STEP_MAX_LIMIT, Number(s.limitValue) || 0));
    if (s.limitType === "minutes") totalMins += val;
    else totalTasks += val;
  });
  const limitParts = [];
  if (totalTasks > 0) {
    limitParts.push(totalTasks === 1 ? tr("1 Aufgabe", "1 task") : tf("{n} Aufgaben", "{n} tasks", { n: totalTasks }));
  }
  if (totalMins > 0) {
    limitParts.push(tf("{n} Min.", "{n} min", { n: totalMins }));
  }
  return limitParts.length > 0 ? `${countPart} · ${limitParts.join(" + ")}` : countPart;
}

function formatMixChainSummary(mix) {
  const steps = Array.isArray(mix?.steps) ? mix.steps : [];
  if (steps.length === 0) return "";
  if (steps.length === 1) {
    const st = steps[0];
    const modeTitle = getSavedExerciseDisplayTitle(st);
    const sub = formatSavedExerciseSubtitle(st);
    const lim = formatMixStepLimit(st);
    return [modeTitle, sub, lim].filter(Boolean).join(" · ");
  }
  return formatMixStepsTotals(steps);
}

function formatMixChainStepsLine(mix) {
  const steps = Array.isArray(mix?.steps) ? mix.steps : [];
  if (steps.length <= 1) return "";
  return steps.map(s => getSavedExerciseDisplayTitle(s)).join(" → ");
}

function getMixTileCategory(mix) {
  const steps = Array.isArray(mix?.steps) ? mix.steps : [];
  if (steps.length === 0) return "";
  const cats = new Set(steps.map(s => (typeof MODE_CATEGORY_MAP !== "undefined" ? MODE_CATEGORY_MAP[s.mode] : "")).filter(Boolean));
  if (cats.size === 1) return [...cats][0];
  return typeof MODE_CATEGORY_MAP !== "undefined" ? (MODE_CATEGORY_MAP[steps[0].mode] || "") : "";
}

function formatMixDurationClock(sec) {
  const clamped = Math.max(0, Math.ceil(Number(sec) || 0));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

function isStepAllowedInExplorer(step) {
  if (!step || !step.mode) return false;
  if (typeof isExplorerModeEnabled !== "function" || !isExplorerModeEnabled()) return true;
  if (typeof isModeAllowedInExplorerMix === "function" && !isModeAllowedInExplorerMix(step.mode)) return false;
  if (typeof getExplorerAllowedLevelsForMix === "function") {
    const valid = getExerciseModeSpec(step.mode)?.levels || [];
    const allowed = getExplorerAllowedLevelsForMix(step.mode, valid);
    return allowed.map(String).includes(String(step.level));
  }
  return true;
}

// ---------- 2. GEMERKTE ÜBUNGEN (CRUD & DIREKTSTART) ----------

function getSavedExercisesList() {
  return Array.isArray(state?.profile?.savedExercises) ? state.profile.savedExercises : [];
}

function findSavedExerciseByConfig(rawConfig) {
  const sig = getExerciseConfigSignature(rawConfig);
  if (!sig) return null;
  return getSavedExercisesList().find(item => getExerciseConfigSignature(item) === sig) || null;
}

function isExerciseAlreadySaved(rawConfig) {
  return Boolean(findSavedExerciseByConfig(rawConfig));
}

function saveExerciseToProfile(rawConfig, options = {}) {
  const clean = sanitizeExerciseConfig(rawConfig);
  if (!clean) return { entry: null, alreadyExists: false };
  if (!state.profile) state.profile = createDefaultProfile();
  if (!Array.isArray(state.profile.savedExercises)) state.profile.savedExercises = [];

  if (!options.allowDuplicate) {
    const existing = findSavedExerciseByConfig(clean);
    if (existing) {
      return { entry: existing, alreadyExists: true };
    }
  }

  const title = String(options.title || rawConfig?.title || "").trim() || getDefaultExerciseLabelForCatalog(clean.mode);
  const entry = sanitizeSavedExerciseEntry({
    id: `ex_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title,
    ...clean
  });
  if (!entry) return { entry: null, alreadyExists: false };

  state.profile.savedExercises = [entry, ...state.profile.savedExercises].slice(0, SAVED_EXERCISES_MAX);
  saveUserProfile(state.profile);
  if (typeof renderProfileMixes === "function") renderProfileMixes();
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "personal-style" });
  }
  return { entry, alreadyExists: false };
}

function deleteSavedExercise(savedId) {
  const list = getSavedExercisesList();
  const idx = list.findIndex(item => item.id === savedId);
  if (idx < 0) return;
  const removed = list[idx];
  state.profile.savedExercises = list.filter(item => item.id !== savedId);
  saveUserProfile(state.profile);
  if (typeof renderProfileMixes === "function") renderProfileMixes();
  if (typeof getAccountSheetKind === "function" && getAccountSheetKind() === "mix") {
    renderMixBuilderSheet();
  }
  showUndoToast(
    tf("Übung „{name}“ entfernt.", "Exercise “{name}” removed.", { name: getSavedExerciseDisplayTitle(removed) }),
    () => {
      const current = getSavedExercisesList();
      if (current.some(item => item.id === removed.id)) return;
      const next = current.slice();
      next.splice(Math.min(idx, next.length), 0, removed);
      state.profile.savedExercises = next.slice(0, SAVED_EXERCISES_MAX);
      saveUserProfile(state.profile);
      if (typeof renderProfileMixes === "function") renderProfileMixes();
      if (typeof getAccountSheetKind === "function" && getAccountSheetKind() === "mix") {
        renderMixBuilderSheet();
      }
    }
  );
}

function launchSavedExercise(savedId, returnView = state.currentView === "home" ? "home" : "space") {
  const entry = getSavedExercisesList().find(item => item.id === savedId);
  if (!entry) return false;
  if (!isStepAllowedInExplorer(entry)) {
    if (typeof showAppToast === "function") {
      showAppToast(tr("Diese Übung ist im Entdecker-Modus ausgeblendet.", "This exercise is hidden in Explorer Mode."), "error");
    }
    return false;
  }
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (state.exam?.active && typeof cleanupActiveExamState === "function") {
    cleanupActiveExamState({ restoreSettings: true });
  }
  if (state.dailyRound?.active && typeof endDailyRound === "function") {
    endDailyRound({ reason: "replaced" });
  }
  if (state.practiceMix?.active) {
    endPracticeMix({ reason: "replaced" });
  }
  const { applied, hasCustomBpm } = applyFullExerciseConfigToState(entry);
  if (!applied) return false;
  if (typeof markSessionActivity === "function") markSessionActivity();
  state.exerciseReturnView = returnView;
  switchView("exercise", { preserveBpm: hasCustomBpm });
  return true;
}

// ---------- 3. ÜBUNGSREIHEN-RUNNER (state.practiceMix) ----------

function isPracticeMixActive() {
  return Boolean(state?.practiceMix?.active);
}

function snapshotPracticeMixSettings() {
  const baseKeys = typeof getPracticeProgressKeys === "function" ? getPracticeProgressKeys() : ["mode"];
  const keys = new Set([
    ...baseKeys,
    ...PRACTICE_MIX_AUTO_NEXT_KEYS,
    "loop", "bpm", "randomBpm", "rhythmTapReadMode", "rhythmTapClick",
    "difficulty", "cadencePos", "keyMode", "timeSig",
    "modesRoot", "modesRootPad", "notationKeyMode",
    "singIntervalDirection", "midiIntervalDirection"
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

function applyPracticeMixStepSettings(step) {
  const { hasCustomBpm } = applyFullExerciseConfigToState(step);
  PRACTICE_MIX_AUTO_NEXT_KEYS.forEach(key => { state.settings[key] = true; });
  state.settings.loop = false;
  state.settings.randomBpm = false;
  if (!hasCustomBpm) {
    const bpm = typeof getDefaultExerciseBpm === "function" ? getDefaultExerciseBpm(step.mode) : 90;
    state.settings.bpm = bpm;
    state.activeBpm = bpm;
    state.hasManualExerciseBpm = false;
  }
  if (state.focusDrill) state.focusDrill = null;
  if (typeof syncAutoNextControls === "function") syncAutoNextControls();
  state.updateHeaderSubtext();
}

function isPracticeMixStepFinished(r = state?.practiceMix) {
  if (!r?.active) return false;
  const step = r.steps[r.stepIdx];
  if (!step) return true;
  if (step.limitType === "minutes") {
    return Boolean(r.timeUpInStep);
  }
  return r.doneInStep >= step.limitValue;
}

function stopPracticeMixTicker() {
  if (_practiceMixTickInterval !== null) {
    clearInterval(_practiceMixTickInterval);
    _practiceMixTickInterval = null;
  }
}

function isPracticeMixTimerPaused() {
  if (state?.currentView !== "exercise") return true;
  if (typeof document !== "undefined" && document.hidden) return true;
  if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return true;
  if (typeof getOpenModalName === "function" && getOpenModalName()) return true;
  return false;
}

function startPracticeMixTicker() {
  stopPracticeMixTicker();
  const r = state?.practiceMix;
  const step = r?.active ? r.steps[r.stepIdx] : null;
  if (!step || step.limitType !== "minutes" || r.timeUpInStep) return;
  _practiceMixTickInterval = setInterval(() => tickPracticeMix(), 1000);
}

function tickPracticeMix() {
  const r = state?.practiceMix;
  if (!r?.active || r.finishing) {
    stopPracticeMixTicker();
    return;
  }
  const step = r.steps[r.stepIdx];
  if (!step || step.limitType !== "minutes") {
    stopPracticeMixTicker();
    return;
  }
  if (isPracticeMixTimerPaused()) return;

  r.elapsedSecInStep += 1;
  const st = r.stepStats[r.stepIdx];
  if (st) st.elapsedSec += 1;

  const targetSec = step.limitValue * 60;
  if (r.elapsedSecInStep >= targetSec && !r.timeUpInStep) {
    r.timeUpInStep = true;
    stopPracticeMixTicker();
    state.updateHeaderSubtext();

    const isLastStep = r.stepIdx >= r.steps.length - 1;
    const ex = state.currentExercise;
    // Klingt die Antwort gerade nach, geht es gleich von selbst weiter
    if (isSuccessEchoActive()) return;
    // Falls die aktuelle Aufgabe schon gelöst ist und nichts mehr spielt, direkt weitergehen
    if (ex && ex.isSolved && !state.isPlaying) {
      if (isLastStep) {
        completePracticeMix();
      } else {
        generateExercise();
        if (state.currentView === "exercise" && !isNotationMode(state.settings.mode)) {
          playSequence();
        }
      }
      return;
    }
    // Laufende Aufgabe nicht mitten im Klang abbrechen – sanft hinweisen
    if (typeof showAppToast === "function") {
      showAppToast(
        isLastStep
          ? tr("Zeit um – noch diese letzte Aufgabe.", "Time’s up — just finish this last task.")
          : tr("Zeit um – nach dieser Aufgabe geht es weiter.", "Time’s up — moving on after this task."),
        "success"
      );
    }
    return;
  }

  state.updateHeaderSubtext();
}

function getPracticeMixHeaderText() {
  const r = state?.practiceMix;
  if (!r?.active) return "";
  const step = r.steps[r.stepIdx];
  if (!step) return r.mixTitle || "";
  const prefix = r.steps.length > 1
    ? `${r.mixTitle} • ${r.stepIdx + 1}/${r.steps.length}`
    : r.mixTitle;

  if (step.limitType === "minutes") {
    const remaining = Math.max(0, step.limitValue * 60 - r.elapsedSecInStep);
    const clock = formatMixDurationClock(remaining);
    return `${prefix} • ${clock}`;
  }
  const shown = Math.min(r.doneInStep + 1, step.limitValue);
  return `${prefix} • ${shown} / ${step.limitValue}`;
}

function showPracticeMixStepToast(idx) {
  const r = state?.practiceMix;
  const step = r?.steps?.[idx];
  if (!step || typeof showAppToast !== "function") return;
  const title = getSavedExerciseDisplayTitle(step);
  const limit = formatMixStepLimit(step);
  const msg = r.steps.length > 1
    ? tf("Teil {n}/{total}: {title} ({limit})", "Part {n}/{total}: {title} ({limit})", {
        n: idx + 1,
        total: r.steps.length,
        title,
        limit
      })
    : `${title} (${limit})`;
  showAppToast(msg, "success");
}

function snapshotPracticeMixStepProgress(r, stepIdx) {
  if (!r || !r.stepNodeKeys) return;
  const nodeKey = typeof getPracticeNodeKeyFromSettings === "function" ? getPracticeNodeKeyFromSettings() : null;
  r.stepNodeKeys[stepIdx] = nodeKey || "";
  if (!nodeKey || Object.prototype.hasOwnProperty.call(r.statusBefore, nodeKey)) return;
  r.statusBefore[nodeKey] = typeof getPracticeNodeStatus === "function" ? getPracticeNodeStatus(nodeKey) : "";
  const st = typeof getPracticeNodeStats === "function" ? getPracticeNodeStats(nodeKey) : null;
  if (st?.mastered && st.refreshDueDay) {
    r.refreshBefore[nodeKey] = { stage: st.refreshStage, dueDay: st.refreshDueDay };
  }
}

function startPracticeMix(mix, returnView = state.currentView === "home" ? "home" : "space") {
  if (!mix || !Array.isArray(mix.steps) || mix.steps.length === 0 || state.exam?.active) return false;

  const runnableSteps = mix.steps.filter(isStepAllowedInExplorer);
  if (runnableSteps.length === 0) {
    if (typeof showAppToast === "function") {
      showAppToast(tr("Die Übungen dieses Mixes sind im Entdecker-Modus ausgeblendet.", "The exercises in this mix are hidden in Explorer Mode."), "error");
    }
    return false;
  }

  if (state.dailyRound?.active && typeof endDailyRound === "function") {
    endDailyRound({ reason: "replaced" });
  }
  if (state.practiceMix?.active) {
    endPracticeMix({ reason: "replaced" });
  }
  if (state.listenOnly?.active && typeof setListenOnlyMode === "function") {
    setListenOnlyMode(false);
  }
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof markSessionActivity === "function") markSessionActivity();
  clearTimeout(_practiceMixFinishTimer);
  clearTimeout(_practiceMixNotationTimer);
  stopPracticeMixTicker();

  const localizedTitle = typeof getLocalizedMixTitle === "function" ? getLocalizedMixTitle(mix) : (mix.title || tr("Mein Mix", "My Mix"));
  state.practiceMix = {
    active: true,
    mixId: mix.id || "",
    mixTitle: localizedTitle,
    steps: runnableSteps.map(s => ({ ...s })),
    stepIdx: 0,
    doneInStep: 0,
    elapsedSecInStep: 0,
    timeUpInStep: false,
    done: 0,
    solved: 0,
    firstTry: 0,
    stepStats: runnableSteps.map(() => ({ done: 0, solved: 0, firstTry: 0, elapsedSec: 0 })),
    stepNodeKeys: runnableSteps.map(() => ""),
    statusBefore: {},
    refreshBefore: {},
    results: {},
    prevSettings: snapshotPracticeMixSettings(),
    prevHasManualBpm: Boolean(state.hasManualExerciseBpm),
    prevActiveBpm: state.activeBpm,
    returnView,
    finishing: false,
    startedAt: Date.now()
  };

  applyPracticeMixStepSettings(state.practiceMix.steps[0]);
  snapshotPracticeMixStepProgress(state.practiceMix, 0);
  state.exerciseReturnView = returnView;
  switchView("exercise", { preserveBpm: true });
  state.updateHeaderSubtext();
  startPracticeMixTicker();
  showPracticeMixStepToast(0);

  const tutorialOpen = typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive();
  if (!tutorialOpen && state.currentView === "exercise" && !isNotationMode(state.settings.mode)) {
    playSequence();
  }
  return true;
}

function startPracticeMixById(mixId, returnView = state.currentView === "home" ? "home" : "space") {
  const mix = (state.profile?.mixes || []).find(m => m.id === mixId);
  if (!mix) return false;
  return startPracticeMix(mix, returnView);
}

/** Aufruf ganz oben in generateExercise(): Schrittwechsel bzw. Abschluss. "ended" = keine neue Aufgabe erzeugen. */
function beforePracticeMixExercise() {
  const r = state?.practiceMix;
  if (!r?.active || state.exam?.active) return null;
  if (r.finishing) {
    completePracticeMix();
    return "ended";
  }
  if (isPracticeMixStepFinished(r)) {
    if (r.stepIdx < r.steps.length - 1) {
      stopPracticeMixTicker();
      r.stepIdx += 1;
      r.doneInStep = 0;
      r.elapsedSecInStep = 0;
      r.timeUpInStep = false;
      applyPracticeMixStepSettings(r.steps[r.stepIdx]);
      snapshotPracticeMixStepProgress(r, r.stepIdx);
      startPracticeMixTicker();
      r.offerTutorial = true;
      showPracticeMixStepToast(r.stepIdx);
    } else {
      completePracticeMix();
      return "ended";
    }
  }
  return null;
}

/** Aufruf am Ende von generateExercise(): Aufgabe gehört zum Mix; neue Mechanik ggf. zuerst erklären */
function afterPracticeMixExerciseGenerated(ex) {
  const r = state?.practiceMix;
  if (!r?.active || !ex) return;
  ex.practiceMixTask = true;
  if (!r.offerTutorial) return;
  r.offerTutorial = false;
  if (typeof getTutorialGroupId !== "function" || typeof maybeOfferExerciseTutorial !== "function") return;
  const groupId = getTutorialGroupId(ex);
  const unseen = groupId && typeof isExerciseTutorialsEnabled === "function" && isExerciseTutorialsEnabled() &&
    typeof getSeenTutorialSet === "function" && !getSeenTutorialSet().has(groupId);
  if (!unseen) return;
  _practiceMixSuppressPlayOnce = true;
  setTimeout(() => {
    _practiceMixSuppressPlayOnce = false;
    if (state.practiceMix?.active && state.currentExercise === ex) maybeOfferExerciseTutorial(ex);
  }, 0);
}

function shouldBlockPracticeMixPlayback() {
  if (_practiceMixSuppressPlayOnce) {
    _practiceMixSuppressPlayOnce = false;
    return true;
  }
  return state?.currentView !== "exercise" && Date.now() - _practiceMixLastEndedAt < PRACTICE_MIX_PLAYBACK_BLOCK_MS;
}

function countPracticeMixTask(ex, { solved, forceStaffNotation = false }) {
  const r = state?.practiceMix;
  if (!r?.active || r.finishing || !ex?.practiceMixTask || state.exam?.active) return false;

  const isStaffNotation = isNotationStaffMode(ex.type);
  if (isStaffNotation && !forceStaffNotation) return false;
  if (!isStaffNotation) {
    if (ex.practiceMixCounted) return false;
    ex.practiceMixCounted = true;
  }

  const firstTry = solved && !ex.hadWrongAttempt;
  r.done += 1;
  r.doneInStep += 1;
  if (solved) r.solved += 1;
  if (firstTry) r.firstTry += 1;

  const st = r.stepStats[r.stepIdx];
  if (st) {
    st.done += 1;
    if (solved) st.solved += 1;
    if (firstTry) st.firstTry += 1;
  }
  if (ex.reviewScope && ex.reviewKey != null) {
    const id = r.stepIdx + "|" + ex.reviewScope + "|" + ex.reviewKey;
    const results = r.results || (r.results = {});
    const entry = results[id] || (results[id] = { scope: ex.reviewScope, key: String(ex.reviewKey), seq: [] });
    if (!solved) entry.seq.length = 0;
    else entry.seq.push(firstTry ? 1 : 0);
  }

  const stepDone = isPracticeMixStepFinished(r);
  const isLastStep = r.stepIdx >= r.steps.length - 1;
  if (stepDone && isLastStep) {
    r.finishing = true;
    stopPracticeMixTicker();
    clearTimeout(_practiceMixFinishTimer);
    if (!isStaffNotation) {
      _practiceMixFinishTimer = setTimeout(() => {
        if (state.practiceMix === r && r.active && state.currentExercise === ex && !state.isPlaying) {
          completePracticeMix();
        }
      }, PRACTICE_MIX_FINISH_FALLBACK_MS);
    }
  }
  state.updateHeaderSubtext();
  return true;
}

function notePracticeMixSolved(ex) {
  return countPracticeMixTask(ex, { solved: true });
}

function notePracticeMixSkipped(ex) {
  const isStaffNotation = Boolean(ex && isNotationStaffMode(ex.type));
  if (isStaffNotation) return false;
  if (ex?.isSolved || ex?.practiceMixCounted) return false;
  return countPracticeMixTask(ex, { solved: false });
}

/**
 * Aufruf am Anfang von shiftAndAdvanceNotationQueue() (js/exercise-notation.js):
 * Notenlesen nutzt ein gemeinsames Aufgabenobjekt für die gesamte Warteschlange.
 * Zählt jede gelesene/übersprungene Note und wechselt bei erfülltem Schritt sauber weiter.
 */
function handlePracticeMixNotationAdvance(ex, feedbackKind) {
  const r = state?.practiceMix;
  if (!r?.active || state.exam?.active || !ex?.practiceMixTask) return false;
  countPracticeMixTask(ex, { solved: feedbackKind === "correct", forceStaffNotation: true });
  if (!r.finishing && !isPracticeMixStepFinished(r)) return false;

  clearTimeout(_practiceMixNotationTimer);
  if (r.finishing || r.stepIdx >= r.steps.length - 1) {
    completePracticeMix();
    return true;
  }
  generateExercise();
  const tutorialOpen = typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive();
  if (!tutorialOpen && state.currentView === "exercise" && !isNotationMode(state.settings.mode)) {
    playSequence();
  }
  return true;
}

function restorePracticeMixSettings(r) {
  Object.assign(state.settings, r.prevSettings);
  state.hasManualExerciseBpm = r.prevHasManualBpm;
  state.activeBpm = r.prevActiveBpm || state.settings.bpm;
  if (state.focusDrill?.silent) state.focusDrill = null;
  if (typeof syncAutoNextControls === "function") syncAutoNextControls();
  state.updateHeaderSubtext();
  state.updateQuickStartLabel();
}

function buildPracticeMixHighlight(r) {
  if (!r || !r.solved) return { text: "", perfectStepIdx: -1 };
  const nodeKeys = Array.isArray(r.stepNodeKeys) ? r.stepNodeKeys : [];
  const statusBefore = r.statusBefore || {};
  const refreshBefore = r.refreshBefore || {};

  // 1. Eine Stufe im Mix wurde neu „sicher“
  if (typeof getPracticeNodeStatus === "function") {
    for (let idx = 0; idx < r.steps.length; idx++) {
      const nodeKey = nodeKeys[idx];
      if (!nodeKey || statusBefore[nodeKey] === "mastered") continue;
      if (getPracticeNodeStatus(nodeKey) === "mastered") {
        return {
          text: tf("Sitzt jetzt sicher: {name}", "Now mastered: {name}", { name: getSavedExerciseDisplayTitle(r.steps[idx]) }),
          perfectStepIdx: -1
        };
      }
    }
  }

  // 2. Ein fälliger Auffrisch-Check einer Stufe im Mix wurde bestanden
  if (typeof getPracticeNodeStats === "function" && typeof NODE_REFRESH_INTERVAL_DAYS !== "undefined") {
    const maxStage = NODE_REFRESH_INTERVAL_DAYS.length - 1;
    for (let idx = 0; idx < r.steps.length; idx++) {
      const nodeKey = nodeKeys[idx];
      const before = nodeKey ? refreshBefore[nodeKey] : null;
      if (!before) continue;
      const after = getPracticeNodeStats(nodeKey);
      if (!after?.mastered || after.refreshDueDay === before.dueDay) continue;
      const passed = after.refreshStage > before.stage || (before.stage === maxStage && after.refreshStage === maxStage);
      if (passed) {
        return {
          text: tf("Aufgefrischt – sitzt weiter sicher: {name}", "Refreshed – still mastered: {name}", {
            name: getSavedExerciseDisplayTitle(r.steps[idx])
          }),
          perfectStepIdx: -1
        };
      }
    }
  }

  // 3. Derselbe Klang erst verwechselt, dann zweimal hintereinander auf Anhieb erkannt
  const results = r.results ? Object.values(r.results) : [];
  for (const { scope, key, seq } of results) {
    if (!Array.isArray(seq) || !seq.includes(0) || seq.slice(-2).join("") !== "11") continue;
    const cfg = typeof getFocusScopeConfig === "function" ? getFocusScopeConfig(scope) : null;
    let label = "";
    try { label = cfg ? String(cfg.label(key) || "") : ""; } catch (_) { label = ""; }
    if (label) {
      return {
        text: tf("{item} hast du zuletzt zweimal auf Anhieb erkannt.", "You recognised {item} on the first try both times after a mix-up.", { item: label }),
        perfectStepIdx: -1
      };
    }
  }

  // 4. Ein Abschnitt mit mindestens zwei Aufgaben gelang vollständig auf Anhieb
  for (let idx = 0; idx < r.steps.length; idx++) {
    const st = r.stepStats?.[idx];
    if (!st || st.done < 2 || st.firstTry !== st.done) continue;
    return {
      text: tf("{block} · Du hast alle {n} Aufgaben auf Anhieb gelöst.", "{block} · You got all {n} tasks right on the first try.", {
        n: st.done,
        block: getSavedExerciseDisplayTitle(r.steps[idx])
      }),
      perfectStepIdx: idx
    };
  }

  return { text: "", perfectStepIdx: -1 };
}

function buildPracticeMixSummary(r, { completed }) {
  const { text: highlight, perfectStepIdx } = buildPracticeMixHighlight(r);
  const notes = [];
  r.steps.forEach((step, idx) => {
    const st = r.stepStats[idx];
    if (!st || (st.done === 0 && st.elapsedSec === 0)) return;
    const title = getSavedExerciseDisplayTitle(step);
    const showAllFirstTry = st.firstTry === st.done && st.done >= 2 && idx !== perfectStepIdx;
    const detail = step.limitType === "minutes"
      ? tf("{tasks} Aufgaben · {time}", "{tasks} tasks · {time}", {
          tasks: st.done,
          time: formatMixDurationClock(st.elapsedSec || step.limitValue * 60)
        })
      : (showAllFirstTry
          ? tf("{done} Aufgaben (alles auf Anhieb)", "{done} tasks (all first try)", { done: st.done })
          : tf("{done} Aufgaben", "{done} tasks", { done: st.done }));
    notes.push(`${title}: ${detail}`);
  });
  return {
    kind: "mix",
    mixId: r.mixId,
    mixTitle: r.mixTitle,
    returnView: r.returnView || "home",
    completed,
    done: r.done,
    firstTry: r.firstTry,
    highlight,
    notes
  };
}

function completePracticeMix() {
  const r = state?.practiceMix;
  if (!r?.active) return;
  clearTimeout(_practiceMixFinishTimer);
  clearTimeout(_practiceMixNotationTimer);
  stopPracticeMixTicker();
  r.active = false;
  _practiceMixSuppressPlayOnce = false;
  _practiceMixLastEndedAt = Date.now();
  restorePracticeMixSettings(r);
  if (r.done > 0 && typeof ensureProfileAchievements === "function" && typeof addPracticeDay === "function") {
    addPracticeDay(ensureProfileAchievements().stats);
    if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  }
  const summary = buildPracticeMixSummary(r, { completed: true });
  state.practiceMix = null;
  if (state.currentView === "exercise") {
    switchView(r.returnView || state.exerciseReturnView || "home", { skipHistoryPush: true });
    if (typeof replaceAppHistory === "function") replaceAppHistory(null);
  }
  if (typeof openDailyRoundSummary === "function") {
    openDailyRoundSummary(summary);
  }
}

function endPracticeMix({ reason = "left" } = {}) {
  const r = state?.practiceMix;
  if (!r?.active) return;
  _practiceMixSuppressPlayOnce = false;
  clearTimeout(_practiceMixFinishTimer);
  clearTimeout(_practiceMixNotationTimer);
  stopPracticeMixTicker();
  r.active = false;
  _practiceMixSuppressPlayOnce = false;
  _practiceMixLastEndedAt = Date.now();
  restorePracticeMixSettings(r);
  state.practiceMix = null;

  if (reason === "replaced") return;

  if (r.finishing) {
    const summary = buildPracticeMixSummary(r, { completed: true });
    if (typeof openDailyRoundSummary === "function") {
      setTimeout(() => openDailyRoundSummary(summary), 0);
    }
    return;
  }
  if (reason === "left" && r.done >= PRACTICE_MIX_SUMMARY_MIN_TASKS && typeof openDailyRoundSummary === "function") {
    const summary = buildPracticeMixSummary(r, { completed: false });
    setTimeout(() => openDailyRoundSummary(summary), 0);
  } else if (typeof showAppToast === "function") {
    showAppToast(tr("Mix beendet", "Mix ended"), "success");
  }
}

// ---------- 4. MIX-BUILDER UI (data-account-sheet-panel="mix") ----------

function openMixEditor(mixId = null) {
  const existing = mixId ? (state.profile?.mixes || []).find(m => m.id === mixId) : null;
  if (existing) {
    _mixEditorState = {
      editingMixId: existing.id,
      title: typeof getLocalizedMixTitle === "function" ? getLocalizedMixTitle(existing) : (existing.title || ""),
      steps: (existing.steps || []).map(s => ({ ...s })),
      catalogOpen: false
    };
  } else {
    _mixEditorState = {
      editingMixId: null,
      title: "",
      steps: [],
      catalogOpen: getSavedExercisesList().length === 0
    };
  }
  if (typeof openAccountSheet === "function") {
    openAccountSheet("mix");
  }
  const headingEl = document.getElementById("accountSheetHeading");
  if (headingEl) {
    headingEl.textContent = existing
      ? tr("Mix bearbeiten", "Edit Mix")
      : (getStaticI18nText("space.mixNewRowTitle") || tr("Neuer Mix", "New Mix"));
  }
  const nameInput = document.getElementById("mixNameInput");
  if (nameInput) nameInput.value = _mixEditorState.title;
  if (typeof populateMixCreatorControls === "function") {
    populateMixCreatorControls({ forceRepopulate: true });
  }
  renderMixBuilderSheet();
}

function addStepToMixEditor(rawConfig, options = {}) {
  if (_mixEditorState.steps.length >= MIX_MAX_STEPS) {
    if (typeof showAppToast === "function") {
      showAppToast(
        tf("Maximal {n} Übungen pro Mix möglich.", "Maximum of {n} exercises per mix.", { n: MIX_MAX_STEPS }),
        "error"
      );
    }
    return false;
  }
  const step = sanitizeMixStep({
    ...rawConfig,
    savedExerciseId: options.savedExerciseId || rawConfig?.id || "",
    limitType: options.limitType || "tasks",
    limitValue: options.limitValue || MIX_STEP_DEFAULT_TASKS
  });
  if (!step) return false;
  _mixEditorState.steps.push(step);
  renderMixBuilderSheet();
  return true;
}

function renderMixBuilderSheet() {
  const stepsHost = document.getElementById("mixBuilderStepsList");
  const totalEl = document.getElementById("mixBuilderTotalSummary");
  const savedHost = document.getElementById("mixBuilderSavedList");
  const savedEmptyEl = document.getElementById("mixBuilderSavedEmpty");
  const catalogToggleBtn = document.getElementById("mixBuilderCatalogToggle");
  const catalogPanel = document.getElementById("mixBuilderCatalogPanel");
  const saveBtn = document.getElementById("mixCreateSaveBtn");
  const startBtn = document.getElementById("mixCreateStartBtn");
  if (!stepsHost) return;

  const steps = _mixEditorState.steps || [];

  // 1. Schritte der Übungsreihe
  if (steps.length === 0) {
    stepsHost.innerHTML = `<p class="mix-builder-empty">${escapeHtml(tr("Noch keine Übungen in der Reihe – wähle unten gemerkte Übungen oder eine Übung aus dem Katalog aus.", "No exercises in this chain yet — pick saved exercises or an exercise from the catalog below."))}</p>`;
  } else {
    const tasksLabel = tr("Aufgaben", "Tasks");
    const minLabel = tr("Min.", "Min");
    const upAria = tr("Nach oben", "Move up");
    const downAria = tr("Nach unten", "Move down");
    const removeAria = tr("Schritt entfernen", "Remove step");
    const decAria = tr("Weniger", "Decrease");
    const incAria = tr("Mehr", "Increase");

    stepsHost.innerHTML = steps.map((step, idx) => {
      const title = getSavedExerciseDisplayTitle(step);
      const sub = formatSavedExerciseSubtitle(step);
      const isMins = step.limitType === "minutes";
      const val = step.limitValue;
      const unitLabel = isMins ? minLabel : (val === 1 ? tr("Aufgabe", "task") : tasksLabel);
      return `
        <div class="mix-step-card" data-mix-step-idx="${idx}">
          <div class="mix-step-top">
            <span class="mix-step-num" aria-hidden="true">${idx + 1}</span>
            <div class="mix-step-info">
              <strong class="mix-step-title">${escapeHtml(title)}</strong>
              ${sub ? `<span class="mix-step-sub">${escapeHtml(sub)}</span>` : ""}
            </div>
            <div class="mix-step-order-btns">
              <button type="button" class="mix-step-icon-btn" data-step-move="-1" data-step-idx="${idx}" aria-label="${escapeHtml(upAria)}"${idx === 0 ? " disabled" : ""}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>
              </button>
              <button type="button" class="mix-step-icon-btn" data-step-move="1" data-step-idx="${idx}" aria-label="${escapeHtml(downAria)}"${idx === steps.length - 1 ? " disabled" : ""}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <button type="button" class="mix-step-icon-btn is-danger" data-step-remove="${idx}" aria-label="${escapeHtml(removeAria)}">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
              </button>
            </div>
          </div>
          <div class="mix-step-controls">
            <div class="mix-step-type-seg" role="group" aria-label="${escapeHtml(tr("Art der Begrenzung", "Limit type"))}">
              <button type="button" class="mix-step-seg-btn${!isMins ? " active" : ""}" data-step-type="tasks" data-step-idx="${idx}" aria-pressed="${!isMins}">${escapeHtml(tasksLabel)}</button>
              <button type="button" class="mix-step-seg-btn${isMins ? " active" : ""}" data-step-type="minutes" data-step-idx="${idx}" aria-pressed="${isMins}">${escapeHtml(minLabel)}</button>
            </div>
            <div class="mix-step-stepper">
              <button type="button" class="mix-step-stepper-btn" data-step-delta="-1" data-step-idx="${idx}" aria-label="${escapeHtml(decAria)}"${val <= MIX_STEP_MIN_LIMIT ? " disabled" : ""}>−</button>
              <span class="mix-step-stepper-val">${val} <small>${escapeHtml(unitLabel)}</small></span>
              <button type="button" class="mix-step-stepper-btn" data-step-delta="1" data-step-idx="${idx}" aria-label="${escapeHtml(incAria)}"${val >= MIX_STEP_MAX_LIMIT ? " disabled" : ""}>+</button>
            </div>
          </div>
        </div>`;
    }).join("");

    stepsHost.querySelectorAll("[data-step-move]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.stepIdx, 10);
        const dir = parseInt(btn.dataset.stepMove, 10);
        const target = idx + dir;
        if (target < 0 || target >= _mixEditorState.steps.length) return;
        const arr = _mixEditorState.steps;
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        renderMixBuilderSheet();
      });
    });
    stepsHost.querySelectorAll("[data-step-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.stepRemove, 10);
        _mixEditorState.steps.splice(idx, 1);
        renderMixBuilderSheet();
      });
    });
    stepsHost.querySelectorAll("[data-step-type]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.stepIdx, 10);
        const nextType = btn.dataset.stepType === "minutes" ? "minutes" : "tasks";
        const step = _mixEditorState.steps[idx];
        if (!step || step.limitType === nextType) return;
        step.limitType = nextType;
        step.limitValue = nextType === "minutes" ? MIX_STEP_DEFAULT_MINUTES : MIX_STEP_DEFAULT_TASKS;
        renderMixBuilderSheet();
      });
    });
    stepsHost.querySelectorAll("[data-step-delta]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.stepIdx, 10);
        const delta = parseInt(btn.dataset.stepDelta, 10);
        const step = _mixEditorState.steps[idx];
        if (!step) return;
        step.limitValue = Math.max(MIX_STEP_MIN_LIMIT, Math.min(MIX_STEP_MAX_LIMIT, (Number(step.limitValue) || 1) + delta));
        renderMixBuilderSheet();
      });
    });
  }

  // Gesamtanzeige
  if (totalEl) {
    const summaryText = formatMixStepsTotals(steps);
    totalEl.textContent = summaryText ? tf("Gesamt: {summary}", "Total: {summary}", { summary: summaryText }) : "";
    totalEl.classList.toggle("hidden", !summaryText);
  }

  // 2. Gemerkte Übungen als Direkt-Auswahl
  if (savedHost && savedEmptyEl) {
    const saved = getSavedExercisesList().filter(isStepAllowedInExplorer);
    const atLimit = steps.length >= MIX_MAX_STEPS;
    if (saved.length === 0) {
      savedHost.innerHTML = "";
      savedHost.classList.add("hidden");
      savedEmptyEl.classList.remove("hidden");
    } else {
      savedEmptyEl.classList.add("hidden");
      savedHost.classList.remove("hidden");
      savedHost.innerHTML = saved.map(ex => {
        const title = getSavedExerciseDisplayTitle(ex);
        const sub = formatSavedExerciseSubtitle(ex);
        const cat = typeof MODE_CATEGORY_MAP !== "undefined" ? (MODE_CATEGORY_MAP[ex.mode] || "") : "";
        return `
          <button type="button" class="mix-saved-pick-row" data-pick-saved-ex="${escapeHtml(ex.id)}"${atLimit ? " disabled" : ""}>
            ${typeof getAccountCategoryTileHtml === "function" ? getAccountCategoryTileHtml(cat) : ""}
            <span class="mix-saved-pick-text">
              <span class="mix-saved-pick-title">${escapeHtml(title)}</span>
              <span class="mix-saved-pick-sub">${escapeHtml(sub)}</span>
            </span>
            <span class="mix-saved-pick-add" aria-hidden="true">+</span>
          </button>`;
      }).join("");

      savedHost.querySelectorAll("[data-pick-saved-ex]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = getSavedExercisesList().find(e => e.id === btn.dataset.pickSavedEx);
          if (item) addStepToMixEditor(item, { savedExerciseId: item.id });
        });
      });
    }
  }

  // 3. Katalog-Auswahl (ausklappbar)
  if (catalogToggleBtn && catalogPanel) {
    const open = Boolean(_mixEditorState.catalogOpen);
    catalogToggleBtn.setAttribute("aria-expanded", String(open));
    catalogToggleBtn.classList.toggle("is-open", open);
    catalogPanel.classList.toggle("hidden", !open);
  }

  // 4. Speichern-Buttons
  const canSave = steps.length > 0;
  if (saveBtn) {
    saveBtn.disabled = !canSave;
    saveBtn.textContent = _mixEditorState.editingMixId
      ? tr("Änderungen speichern", "Save changes")
      : (getStaticI18nText("space.mixSaveBtn") || tr("Mix speichern", "Save Mix"));
  }
  if (startBtn) {
    startBtn.disabled = !canSave;
  }
}

function saveMixFromEditor({ andStart = false } = {}) {
  const steps = _mixEditorState.steps || [];
  if (steps.length === 0) {
    if (typeof showAppToast === "function") {
      showAppToast(tr("Füge zuerst mindestens eine Übung zur Reihe hinzu.", "Add at least one exercise to the chain first."), "error");
    }
    return null;
  }
  if (!state.profile) state.profile = createDefaultProfile();
  const rawTitle = String(document.getElementById("mixNameInput")?.value || _mixEditorState.title || "").trim();
  const fallbackTitle = steps.length > 1
    ? tf("{first} + {n} weitere", "{first} + {n} more", {
        first: getSavedExerciseDisplayTitle(steps[0]),
        n: steps.length - 1
      })
    : getSavedExerciseDisplayTitle(steps[0]);

  const id = _mixEditorState.editingMixId || `mix_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const entry = sanitizeMixEntry({
    id,
    title: rawTitle || fallbackTitle,
    steps
  });
  if (!entry) return null;

  const existing = state.profile.mixes || [];
  const editIdx = _mixEditorState.editingMixId
    ? existing.findIndex(m => m.id === _mixEditorState.editingMixId)
    : -1;
  if (editIdx >= 0) {
    const next = existing.slice();
    next[editIdx] = entry;
    state.profile.mixes = next;
  } else {
    state.profile.mixes = [entry, ...existing].slice(0, 16);
  }
  saveUserProfile(state.profile);
  if (typeof renderProfileMixes === "function") renderProfileMixes();
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "personal-style" });
  }
  if (String(_openProfileDropdownKey || "").startsWith("mix-")) {
    _openProfileDropdownKey = null;
  }

  _mixEditorState = { editingMixId: null, title: "", steps: [], catalogOpen: false };
  if (document.getElementById("mixNameInput")) document.getElementById("mixNameInput").value = "";

  if (andStart) {
    if (typeof dismissAccountSheetForNavigation === "function") dismissAccountSheetForNavigation();
    else if (typeof closeAccountSheet === "function") closeAccountSheet();
    startPracticeMix(entry, "space");
  } else {
    if (typeof closeAccountSheet === "function") closeAccountSheet();
    if (typeof showAppToast === "function") {
      showAppToast(
        editIdx >= 0
          ? `✓ ${tr("Mix gespeichert", "Mix saved")}`
          : `✓ ${tf("Mix „{name}“ erstellt", "Mix “{name}” created", { name: entry.title })}`,
        "success"
      );
    }
  }
  return entry;
}

function initPracticeMixControls() {
  document.getElementById("mixNameInput")?.addEventListener("input", (e) => {
    _mixEditorState.title = truncateUserText(e.target.value || "", 36, { trim: false });
  });

  document.getElementById("mixBuilderCatalogToggle")?.addEventListener("click", () => {
    _mixEditorState.catalogOpen = !_mixEditorState.catalogOpen;
    if (_mixEditorState.catalogOpen && typeof populateMixCreatorControls === "function") {
      populateMixCreatorControls();
    }
    renderMixBuilderSheet();
  });

  document.getElementById("mixBuilderAddCatalogBtn")?.addEventListener("click", () => {
    const mode = document.getElementById("mixModeSelect")?.value || "cadence";
    const level = document.getElementById("mixLevelSelect")?.value || 1;
    const bpm = parseInt(document.getElementById("mixBpmSelect")?.value || "0", 10);
    const added = addStepToMixEditor({
      mode,
      level,
      melodyRange: mode === "melody" ? level : "do-fa",
      bpm
    });
    if (added && typeof showAppToast === "function") {
      showAppToast(`+ ${getExerciseModeLocalizedName(mode)}`, "success");
    }
  });

  document.getElementById("mixCreateSaveBtn")?.addEventListener("click", () => {
    saveMixFromEditor({ andStart: false });
  });

  document.getElementById("mixCreateStartBtn")?.addEventListener("click", () => {
    saveMixFromEditor({ andStart: true });
  });
}
