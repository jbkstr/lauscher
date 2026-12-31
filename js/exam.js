/**
 * Lauscher • Prüfungs-Ablauf, Sitzungsspeicherung & Antwort-Auswertung
 *
 * Setup & Presets liegen in js/exam-setup.js, Ergebnisansicht, Nachhören & Verlauf
 * in js/exam-review.js.
 */

"use strict";

function buildExamQuestionPlan(modes, count) {
  const pool = Array.isArray(modes) && modes.length > 0 ? modes : ["cadence"];
  const total = Math.max(1, Math.min(50, parseInt(count, 10) || 10));
  const plan = [];
  for (let i = 0; i < total; i++) {
    plan.push(pool[i % pool.length]);
  }
  for (let i = plan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = plan[i];
    plan[i] = plan[j];
    plan[j] = tmp;
  }
  return plan;
}

const MIXED_EXAM_ALLOWED_MODES = Object.freeze([
  "interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone",
  "chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion",
  "cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor", "modulation",
  "solfege", "melody", "rhythm-meter", "rhythm-dictation", "rhythm-tap",
  "notation-treble", "notation-bass", "notation-alto", "notation-tenor", "notation-mixed", "notation-grand",
  "notation-interval-melodic", "notation-interval-harmonic", "notation-interval-mixed",
  "notation-chords", "notation-key-id", "notation-scales", "notation-meter", "notation-symbols"
]);

const MIXED_EXAM_DEFAULT_OPTIONS = Object.freeze({
  rhythmTapReadMode: false,
  intervalMelodicThenHarmonic: false,
  melodyStyle: "rhythmic",
  melodyKeyMode: "fixed",
  melodyOctaveMode: "single",
  melodyPulse: true,
  notationKeyMode: "none",
  cadencePos: "last",
  keyMode: "fixed",
  timeSig: "4/4",
  rhythmDictationGuided: false,
  intervalCustomPool: null
});

// Ganzzahlige, gewichtete Verteilung: zunächst jede Quelle einmal, dann nach Soll-Anteil.
function buildMixedExamQuestionSpecs(preset, count = preset?.defaultCount) {
  const slots = preset?.slots || [];
  if (!slots.length || slots.length > 50 || slots.some(slot => {
    if (!MIXED_EXAM_ALLOWED_MODES.includes(slot.mode)) return true;
    const mode = getExerciseModeSpec(slot.mode);
    return !mode.levels.includes(slot.apply?.[mode.levelSettingKey]);
  })) return [];
  const total = Math.max(slots.length, Math.min(50, Math.trunc(Number(count)) || 10));
  const weights = slots.map(slot => Math.max(1, Number(slot.weight) || 1));
  const used = slots.map(() => 0);
  const sum = weights.reduce((a, b) => a + b, 0);
  const specs = [];
  for (let i = 0; i < total; i++) {
    let index = i;
    if (i >= slots.length) {
      index = 0;
      for (let j = 1; j < slots.length; j++) {
        if (weights[j] * (i + 1) / sum - used[j] > weights[index] * (i + 1) / sum - used[index]) index = j;
      }
    }
    const slot = slots[index];
    used[index]++;
    specs.push({
      mode: slot.mode,
      category: getCategoryForMode(slot.mode),
      apply: { ...slot.apply },
      ...(slot.fixedIntervalPool ? { fixedIntervalPool: [...slot.fixedIntervalPool] } : {}),
      ...(Number.isInteger(slot.maxReplays ?? preset.maxReplays) ? { maxReplays: slot.maxReplays ?? preset.maxReplays } : {})
    });
  }
  return specs;
}

function applyMixedExamQuestion(exam, spec) {
  // Jede Frage beginnt mit den ursprünglichen Einstellungen und neutralen Aufgabenoptionen.
  state.settings = { ...exam.prevSettings, ...MIXED_EXAM_DEFAULT_OPTIONS };
  exam.fixedIntervalPool = spec.fixedIntervalPool ? [...spec.fixedIntervalPool] : null;
  exam.useCustomIntervalRoot = false;
  applyExamLevelSettings(spec, spec.mode);
}

function getCurrentExamReplayLimit(exam) {
  return exam?.questionSpecs?.[exam.currentIdx]?.maxReplays ?? exam?.maxReplays ?? 0;
}

// ---------- DIKTAT „WIE IN DER ECHTEN PRÜFUNG“ ----------
// Dritte Wahl unter „Wiederholungs-Limit“ für Kombi-Prüfungen mit `realExamDictation`: erst alles, dann jeder Takt dreimal, dann
// noch einmal alles, ohne Nachhören. „Stopp“ hält nur an: Weiter geht es mit dem ersten Durchgang, von dem noch kein Ton zu hören
// war. So kostet ein Versehen höchstens einen Durchgang und bringt nie einen zusätzlichen.
const REAL_EXAM_BAR_REPEATS = 3;

function isRealExamChosen(cfg = state?.examConfig) {
  return Boolean(cfg?.realExam) && cfg.maxReplays !== 0;
}

function isRealExamDictation(exam = state?.exam) {
  return Boolean(exam?.active && exam.realExam && ["melody", "rhythm-dictation"].includes(exam.plan?.[exam.currentIdx]));
}

function getRealExamBarCount(ex) {
  return ex.type === "melody" ? Math.round(ex.totalMelodyBeats / ex.beatsPerBar) : ex.rhythmSlots.length;
}

/** Durchgänge als Listen von Takt-Indizes: [alle], [0], [0], [0], [1], … [alle] */
function getRealExamPasses(ex) {
  const all = Array.from({ length: getRealExamBarCount(ex) }, (_, i) => i);
  return [all, ...all.flatMap(i => Array.from({ length: REAL_EXAM_BAR_REPEATS }, () => [i])), all];
}

function hasRealExamPassLeft(exam = state?.exam, ex = state?.currentExercise) {
  return Boolean(ex) && (exam?.dictationPass || 0) < getRealExamPasses(ex).length;
}

/** Alle Bezeichnungen sind ähnlich lang, damit die Statusleiste beim Vorspielen nicht springt */
function getRealExamPassLabel(ex, pass) {
  const last = getRealExamPasses(ex).length - 1;
  if (pass === 0 || pass >= last) return tf("Alles · {k} von {tot}", "All bars · {k} of {tot}", { k: pass ? 2 : 1, tot: 2 });
  return tf("Takt {n} · {k} von {tot}", "Bar {n} · {k} of {tot}", {
    n: Math.floor((pass - 1) / REAL_EXAM_BAR_REPEATS) + 1, k: (pass - 1) % REAL_EXAM_BAR_REPEATS + 1, tot: REAL_EXAM_BAR_REPEATS
  });
}

function isRealExamPaused() {
  return isRealExamDictation() && state.exam.dictationPass > 0 && hasRealExamPassLeft();
}

/** Ab dem ersten Takt eines Durchgangs gilt er als gehört, beim Einzählen (sounding = false) noch nicht */
function markRealExamPass(pass, sounding) {
  const exam = state?.exam;
  if (!isRealExamDictation(exam)) return;
  exam.dictationSounding = sounding ? pass : null;
  if (sounding) exam.dictationPass = pass + 1;
  renderExamStatusBar();
}

/** Beide Wege zum Ende (Stopp und letzter Ton) laufen über updatePlayButtonUI(false) */
function endRealExamPlayback() {
  keepScreenAwake("exam-dictation", false);
  if (!isRealExamDictation() || state.exam.dictationSounding == null) return;
  state.exam.dictationSounding = null;
  renderExamStatusBar();
}

function buildExamDifficultyPlan(cycle, count) {
  if (!Array.isArray(cycle) || cycle.length === 0) return null;
  const total = Math.max(1, Math.min(50, parseInt(count, 10) || 10));
  const plan = [];
  for (let i = 0; i < total; i++) {
    plan.push(cycle[i % cycle.length]);
  }
  for (let i = plan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = plan[i];
    plan[i] = plan[j];
    plan[j] = tmp;
  }
  return plan;
}

function applyExamLevelSettings(preset, targetMode, overrideDifficulty = null) {
  if (!state?.settings || !preset) return;
  state.settings.mode = targetMode;
  state.settings.rhythmTapReadMode = false;
  state.settings.intervalMelodicThenHarmonic = false;
  Object.assign(state.settings, preset.apply || {});
  if (Number.isInteger(overrideDifficulty)) {
    if (targetMode === "solfege") {
      state.settings.solfegeDifficulty = overrideDifficulty;
    } else {
      state.settings.intervalDifficulty = overrideDifficulty;
    }
  }
  state.settings.loop = false;
  state.settings.autoNextAfterCorrect = false;
  state.settings.solfegeAutoNext = false;
  state.settings.melodyAutoNext = false;
  state.settings.rhythmDictationAutoNext = false;
  state.settings.rhythmTapAutoNext = false;
  state.settings.singMatchAutoNext = false;
  state.settings.randomBpm = false;
  const stdBpm = getDefaultExerciseBpm(targetMode);
  state.settings.bpm = stdBpm;
  state.activeBpm = stdBpm;
}

function clearExamTimers(examObj = state.exam) {
  if (typeof cancelMidiPlayTimers === "function") cancelMidiPlayTimers();
  if (!examObj) return;
  if (examObj.advanceTimerId !== null && examObj.advanceTimerId !== undefined) {
    clearTimeout(examObj.advanceTimerId);
    examObj.advanceTimerId = null;
  }
  if (examObj.autoPlayTimerId !== null && examObj.autoPlayTimerId !== undefined) {
    clearTimeout(examObj.autoPlayTimerId);
    examObj.autoPlayTimerId = null;
  }
}

function cleanupActiveExamState(options = {}) {
  const prevExam = state.exam;
  if (prevExam) {
    clearExamTimers(prevExam);
    if (options.restoreSettings !== false && prevExam.prevSettings) {
      state.settings = { ...prevExam.prevSettings };
      state.activeBpm = state.settings.bpm || getDefaultExerciseBpm(state.settings.mode);
      state.hasManualExerciseBpm = Boolean(prevExam.prevHasManualBpm);
      syncAutoNextControls();
      state.updateQuickStartLabel();
    }
  }
  state.exam = null;
  clearActiveExamSession();
  syncExamExerciseControls();
}

const EXAM_SESSION_STORAGE_KEY = "lauschebaer_active_exam_v1";
const EXAM_SESSION_MAX_AGE_MS = 12 * 60 * 60 * 1000;

function clearActiveExamSession() {
  try {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem(EXAM_SESSION_STORAGE_KEY);
    }
  } catch (_) {}
}

function saveActiveExamSession() {
  const exam = state?.exam;
  if (!exam || !exam.active) {
    clearActiveExamSession();
    return;
  }
  try {
    if (typeof sessionStorage === "undefined") return;
    const payload = {
      v: 1,
      categoryKey: exam.categoryKey,
      levelId: exam.levelId,
      levelNumber: exam.levelNumber,
      feedbackMode: exam.feedbackMode,
      maxReplays: exam.maxReplays,
      realExam: Boolean(exam.realExam),
      totalQuestions: exam.totalQuestions,
      currentIdx: Math.max(0, Math.min(exam.totalQuestions, exam.questions.length)),
      plan: Array.isArray(exam.plan) ? exam.plan : [],
      isMixed: Boolean(exam.isMixed),
      returnPathId: exam.returnPathId || null,
      questionSpecs: exam.isMixed ? exam.questionSpecs : null,
      difficultyPlan: Array.isArray(exam.difficultyPlan) ? exam.difficultyPlan : null,
      fixedIntervalPool: Array.isArray(exam.fixedIntervalPool) ? exam.fixedIntervalPool : null,
      useCustomIntervalRoot: Boolean(exam.useCustomIntervalRoot),
      solfegeSessionKey: state.solfegeSessionKey || null,
      questions: Array.isArray(exam.questions) ? exam.questions : [],
      startedWallMs: exam.startedWallMs || Date.now(),
      savedAt: Date.now(),
      prevSettings: exam.prevSettings ? { ...exam.prevSettings } : null,
      prevHasManualBpm: Boolean(exam.prevHasManualBpm)
    };
    sessionStorage.setItem(EXAM_SESSION_STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {}
}

function loadSavedExamSession() {
  let rawStr = null;
  try {
    if (typeof sessionStorage === "undefined") return null;
    rawStr = sessionStorage.getItem(EXAM_SESSION_STORAGE_KEY);
  } catch (_) {
    return null;
  }
  if (!rawStr) return null;

  let raw = null;
  try {
    raw = JSON.parse(rawStr);
  } catch (_) {
    clearActiveExamSession();
    return null;
  }
  if (!raw || typeof raw !== "object" || raw.v !== 1) {
    clearActiveExamSession();
    return null;
  }
  const savedAt = Number(raw.savedAt);
  if (!Number.isFinite(savedAt) || (Date.now() - savedAt) > EXAM_SESSION_MAX_AGE_MS || savedAt > Date.now() + 60000) {
    clearActiveExamSession();
    return null;
  }
  const preset = getExamPresetById(raw.categoryKey, raw.levelId);
  if (!preset || preset.id !== raw.levelId) {
    clearActiveExamSession();
    return null;
  }
  const validModes = typeof getPracticeValidModes === "function" ? getPracticeValidModes() : [];
  if (!Array.isArray(raw.plan) || raw.plan.length === 0 || raw.plan.length > 50) {
    clearActiveExamSession();
    return null;
  }
  const plan = raw.plan.filter(m => typeof m === "string" && (validModes.length === 0 || validModes.includes(m)));
  if (plan.length !== raw.plan.length) {
    clearActiveExamSession();
    return null;
  }
  const totalQuestions = Math.max(1, Math.min(50, parseInt(raw.totalQuestions, 10) || plan.length));
  if (totalQuestions !== plan.length) {
    clearActiveExamSession();
    return null;
  }
  const isMixed = raw.categoryKey === "mixed";
  let questionSpecs = null;
  if (isMixed) {
    // Gespeicherte Quellen müssen exakt zur aktuellen Vorlage passen.
    const expected = buildMixedExamQuestionSpecs(preset, totalQuestions);
    if (isExplorerModeEnabled() || raw.isMixed !== true || !Array.isArray(raw.questionSpecs) ||
        JSON.stringify(raw.questionSpecs) !== JSON.stringify(expected) ||
        expected.some((spec, idx) => spec.mode !== plan[idx])) {
      clearActiveExamSession();
      return null;
    }
    if (expected.length !== totalQuestions) {
      clearActiveExamSession();
      return null;
    }
    questionSpecs = expected;
  } else if (raw.isMixed) {
    clearActiveExamSession();
    return null;
  }
  const difficultyPlan = Array.isArray(raw.difficultyPlan) && raw.difficultyPlan.length === totalQuestions
    ? raw.difficultyPlan.map(d => (Number.isInteger(d) ? d : null))
    : null;
  const fixedIntervalPool = Array.isArray(raw.fixedIntervalPool)
    ? raw.fixedIntervalPool.filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k)).slice(0, 16)
    : null;
  const rawQuestions = Array.isArray(raw.questions) ? raw.questions.slice(0, totalQuestions) : [];
  const questions = typeof sanitizeExamReviewItem === "function"
    ? rawQuestions.map((item, idx) => sanitizeExamReviewItem(item, idx)).filter(Boolean)
    : rawQuestions;

  if (isMixed && (questions.length !== rawQuestions.length ||
      questions.some((question, idx) => question.mode !== plan[idx] || question.qIndex !== idx + 1))) {
    clearActiveExamSession();
    return null;
  }

  const basePrev = state?.settings ? { ...state.settings } : {};
  if (raw.prevSettings && typeof raw.prevSettings === "object" && !Array.isArray(raw.prevSettings)) {
    Object.keys(basePrev).forEach(k => {
      if (Object.prototype.hasOwnProperty.call(raw.prevSettings, k)) {
        const val = raw.prevSettings[k];
        if (typeof val === typeof basePrev[k] || basePrev[k] === null) {
          basePrev[k] = val;
        }
      }
    });
  }

  return {
    preset,
    categoryKey: raw.categoryKey,
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    feedbackMode: raw.feedbackMode === "instant" ? "instant" : "blind",
    maxReplays: raw.maxReplays === 0 ? 0 : 2,
    realExam: raw.realExam === true && raw.maxReplays !== 0 && Boolean(preset.realExamDictation),
    totalQuestions,
    currentIdx: Math.max(0, Math.min(totalQuestions, questions.length)),
    plan,
    isMixed,
    returnPathId: isMixed && getLearningPathSteps(getLearningPathById(raw.returnPathId)).some(
      ({ step }) => step.kind === "exam" && step.category === "mixed" && step.preset === preset.id
    ) ? raw.returnPathId : null,
    questionSpecs,
    difficultyPlan,
    fixedIntervalPool: fixedIntervalPool && fixedIntervalPool.length > 0 ? fixedIntervalPool : null,
    useCustomIntervalRoot: Boolean(raw.useCustomIntervalRoot),
    solfegeSessionKey: typeof raw.solfegeSessionKey === "string" ? raw.solfegeSessionKey : null,
    questions,
    startedWallMs: Number.isFinite(Number(raw.startedWallMs)) ? Number(raw.startedWallMs) : Date.now(),
    prevSettings: basePrev,
    prevHasManualBpm: Boolean(raw.prevHasManualBpm)
  };
}

function restoreActiveExamSessionIfPresent() {
  if (state?.exam?.active) return false;
  const saved = loadSavedExamSession();
  if (!saved) return false;

  state.activeCategory = saved.categoryKey;
  state.examSetupCategory = saved.categoryKey;
  state.exerciseReturnView = "exam-setup";
  if (saved.solfegeSessionKey) state.solfegeSessionKey = saved.solfegeSessionKey;

  state.exam = {
    active: true,
    categoryKey: saved.categoryKey,
    levelId: saved.levelId,
    levelNumber: saved.levelNumber,
    feedbackMode: saved.feedbackMode,
    maxReplays: saved.maxReplays,
    realExam: saved.realExam,
    totalQuestions: saved.totalQuestions,
    currentIdx: saved.currentIdx,
    plan: saved.plan,
    isMixed: saved.isMixed,
    returnPathId: saved.returnPathId,
    questionSpecs: saved.questionSpecs,
    difficultyPlan: saved.difficultyPlan,
    fixedIntervalPool: saved.fixedIntervalPool,
    useCustomIntervalRoot: saved.useCustomIntervalRoot,
    questions: saved.questions,
    currentAnswered: false,
    currentPromptPlayedOnce: false,
    currentReplaysUsed: 0,
    startedWallMs: saved.startedWallMs,
    advanceTimerId: null,
    autoPlayTimerId: null,
    prevSettings: saved.prevSettings,
    prevHasManualBpm: saved.prevHasManualBpm
  };

  if (saved.questions.length >= saved.totalQuestions) {
    completeCategoryExam();
    return true;
  }

  const nextMode = saved.plan[saved.currentIdx] || saved.preset.modes?.[0] || "cadence";
  const nextDiff = Array.isArray(saved.difficultyPlan) ? saved.difficultyPlan[saved.currentIdx] : null;
  if (saved.isMixed) applyMixedExamQuestion(state.exam, saved.questionSpecs[saved.currentIdx]);
  else applyExamLevelSettings(saved.preset, nextMode, Number.isInteger(nextDiff) ? nextDiff : null);
  switchView("exercise", { preserveBpm: true, skipExamLoad: true, animate: false, skipHistoryPush: true });
  loadCurrentExamQuestion({ suppressAutoPlay: true });
  if (typeof showAppToast === "function") {
    showAppToast(
      tf(
        "Prüfung wiederhergestellt (Frage {n}/{total}) – tippe auf Abspielen.",
        "Exam restored (question {n}/{total}) — tap Play.",
        { n: saved.currentIdx + 1, total: saved.totalQuestions }
      ),
      "success"
    );
  }
  return true;
}

function startCategoryExam(categoryKey, levelId, options = {}) {
  const preset = getExamPresetById(categoryKey, levelId);
  if (!preset || (categoryKey === "mixed" && (preset.id !== levelId || isExplorerModeEnabled()))) return;

  if (state.exam) {
    cleanupActiveExamState({ restoreSettings: true });
  }

  const explorerActive = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  const cfg = explorerActive
    ? { count: 10, feedbackMode: "instant", maxReplays: 0 }
    : (state.examConfig || { count: 10, feedbackMode: "blind", maxReplays: 2 });
  const isMixed = categoryKey === "mixed";
  const total = explorerActive ? 10 : ([10, 20, 50].includes(cfg.count) ? cfg.count : (preset.defaultCount || 10));
  const questionSpecs = isMixed ? buildMixedExamQuestionSpecs(preset, total) : null;
  if (isMixed && questionSpecs.length !== total) return;
  if (isMixed) prepareAudioNonBlocking();
  const plan = isMixed ? questionSpecs.map(spec => spec.mode) : buildExamQuestionPlan(preset.modes, total);
  const difficultyPlan = buildExamDifficultyPlan(preset.difficultyCycle, total);

  if (categoryKey === "solfege" && typeof getSolfegeLevelConfig === "function") {
    const firstDiff = difficultyPlan ? difficultyPlan[0] : (preset.apply?.solfegeDifficulty || 1);
    if (getSolfegeLevelConfig(firstDiff).keyMode === "session") {
      state.solfegeSessionKey = pickRandomNonCKey(state.solfegeSessionKey);
    }
  }

  state.activeCategory = categoryKey;
  state.examSetupCategory = categoryKey;
  state.exerciseReturnView = "exam-setup";

  state.exam = {
    active: true,
    categoryKey: categoryKey,
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    feedbackMode: cfg.feedbackMode === "instant" ? "instant" : "blind",
    maxReplays: cfg.maxReplays === 0 ? 0 : 2,
    realExam: isRealExamChosen(cfg) && Boolean(preset.realExamDictation),
    totalQuestions: total,
    currentIdx: 0,
    plan: plan,
    isMixed,
    returnPathId: isMixed ? (options.returnPathId || null) : null,
    questionSpecs,
    difficultyPlan: difficultyPlan,
    fixedIntervalPool: Array.isArray(preset.fixedIntervalPool) ? [...preset.fixedIntervalPool] : null,
    useCustomIntervalRoot: Boolean(preset.isCustomIntervalExam),
    questions: [],
    currentAnswered: false,
    currentPromptPlayedOnce: false,
    currentReplaysUsed: 0,
    startedWallMs: Date.now(),
    advanceTimerId: null,
    autoPlayTimerId: null,
    prevSettings: { ...state.settings },
    prevHasManualBpm: Boolean(state.hasManualExerciseBpm)
  };

  saveActiveExamSession();
  if (isMixed) applyMixedExamQuestion(state.exam, questionSpecs[0]);
  else applyExamLevelSettings(preset, plan[0], difficultyPlan ? difficultyPlan[0] : null);
  switchView("exercise", { preserveBpm: true });
}

// „Nächste Frage“ ersetzt die Transportknöpfe, sobald die Antwort feststeht. Als eigene Zeile im Antwortbereich nähme sie im
// Querformat der Klaviatur die Höhe.
function syncExamPostAnswerDock() {
  const bar = document.getElementById("examPostAnswerBar");
  const isShown = Boolean(state.exam?.active && bar && !bar.classList.contains("hidden"));
  document.getElementById("exerciseDockBar")?.classList.toggle("is-exam-next", isShown);
}

function syncExamExerciseControls() {
  const isExam = Boolean(state?.exam?.active);
  document.getElementById("viewExercise")?.classList.toggle("is-mixed-exam", isExam && Boolean(state.exam.isMixed));
  const statusEl = document.getElementById("examStatusBar");
  const abortBanner = document.getElementById("examAbortConfirmBanner");
  const postAnswerBar = document.getElementById("examPostAnswerBar");
  const answerSoundBtn = document.getElementById("answerSoundToggleBtn");
  const listenBtn = document.getElementById("listenOnlyBtn");
  const loopBtn = document.getElementById("loopToggleBtn");
  const keyBtn = document.getElementById("moduleKeyBtn");
  const notationKeyBtn = document.getElementById("moduleNotationKeyBtn");
  const notationPaceBtn = document.getElementById("moduleNotationPaceBtn");
  const timeBtn = document.getElementById("moduleTimeSigBtn");
  const bpmBtn = document.getElementById("moduleBpmBtn");
  const melodyPulseBtn = document.getElementById("melodyPulseBtn");
  const midiDirBtn = document.getElementById("midiDirChipBtn");
  const promptEl = document.getElementById("inputPromptText");

  statusEl?.classList.toggle("hidden", !isExam);
  // „Frage 2 / 10, Welches Intervall?“: In der Prüfung gehört der Zähler zur Frage, die nach dem Wechsel den Fokus bekommt
  if (isExam) promptEl?.setAttribute("aria-labelledby", "examCounterPill inputPromptText");
  else promptEl?.removeAttribute("aria-labelledby");
  if (!isExam) {
    abortBanner?.classList.add("hidden");
    postAnswerBar?.classList.add("hidden");
  }
  syncExamPostAnswerDock();

  const isFreeEntry = Boolean(state.currentExercise?.isNotationEntry || state.currentExercise?.isRhythmEntry || state.currentExercise?.isMelodyDictation || state.currentExercise?.isCadenceDictation);
  if (answerSoundBtn) answerSoundBtn.classList.toggle("hidden", isExam || !hasAnswerSoundToggle(state?.currentExercise?.type) || Boolean(state.currentExercise?.isMelodyDictation));
  listenBtn?.classList.toggle("hidden", isListenOnlyUnavailable());
  if (loopBtn) loopBtn.classList.toggle("hidden", isExam || isFreeEntry);

  [keyBtn, notationKeyBtn, notationPaceBtn, timeBtn, bpmBtn, melodyPulseBtn, midiDirBtn].forEach(btn => {
    if (!btn) return;
    btn.classList.toggle("exam-locked", isExam);
    btn.disabled = isExam;
  });

  if (isExam) {
    closeTransientPopovers();
    if (typeof dismissCadenceKeyHint === "function") dismissCadenceKeyHint(false);
    renderExamStatusBar();
  }
  if (typeof syncExerciseHomeworkButtonVisibility === "function") {
    syncExerciseHomeworkButtonVisibility();
  }
  renderStageStreakUI();
}

function renderExamStatusBar() {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  const replayLimit = getCurrentExamReplayLimit(exam);

  const modePill = document.getElementById("examModePill");
  const counterPill = document.getElementById("examCounterPill");
  const replayPill = document.getElementById("examReplayPill");
  const fillEl = document.getElementById("examProgressFill");

  const curNum = Math.min(exam.currentIdx + 1, exam.totalQuestions);
  const curMode = exam.plan[exam.currentIdx] || state.settings.mode;
  if (modePill) {
    modePill.textContent = getLocalizedExamModeName(curMode);
  }
  if (counterPill) {
    counterPill.textContent = tf("Frage {n} / {tot}", "Question {n} / {tot}", {
      n: curNum,
      tot: exam.totalQuestions
    });
  }
  if (replayPill) {
    replayPill.classList.remove("is-warn", "is-exhausted");
    if (isNotationSymbolsMode(curMode)) {
      replayPill.textContent = tr("Ohne Audio", "Visual");
    } else if (isRealExamDictation(exam) && state.currentExercise?.type === curMode) {
      const pass = exam.dictationSounding ?? exam.dictationPass ?? 0;
      const isDone = exam.dictationSounding == null && !hasRealExamPassLeft(exam);
      replayPill.textContent = isDone ? tr("Kein Replay mehr", "No replays left") : getRealExamPassLabel(state.currentExercise, pass);
      replayPill.classList.toggle("is-exhausted", isDone);
    } else if (replayLimit === 0) {
      replayPill.textContent = tr("Hören: Unbegrenzt", "Audio: Unlimited");
    } else if (!exam.currentPromptPlayedOnce) {
      replayPill.textContent = tf("1× Start + {left}× nachhören", "1× Start + {left}× replay", { left: replayLimit });
    } else {
      const left = Math.max(0, replayLimit - exam.currentReplaysUsed);
      if (left === 0) {
        replayPill.textContent = tr("Kein Replay mehr", "No replays left");
        replayPill.classList.add("is-exhausted");
      } else {
        replayPill.textContent = tf("Noch {left}× anhören", "{left}× replay left", { left });
        if (left === 1) replayPill.classList.add("is-warn");
      }
    }
  }
  if (fillEl) {
    const done = exam.questions.length;
    const pct = Math.max(0, Math.min(100, Math.round((done / Math.max(1, exam.totalQuestions)) * 100)));
    fillEl.style.width = `${pct}%`;
  }
}

function showExamReplayRefusal(text) {
  const fnEl = document.getElementById("stageFunctionText");
  if (!fnEl || state.exam?.currentAnswered) return;
  fnEl.textContent = text;
  announceForScreenReader(text);
}

function tryConsumeExamReplay(options = {}) {
  const exam = state?.exam;
  if (!exam || !exam.active) return true;
  const replayLimit = getCurrentExamReplayLimit(exam);

  if (exam.currentAnswered && !options.isInitialAuto) {
    return false;
  }

  if (isRealExamDictation(exam)) {
    if (options.isPrompt && hasRealExamPassLeft(exam)) {
      exam.currentPromptPlayedOnce = true;
      return true;
    }
    showExamReplayRefusal(tr("Nachhören gibt es hier nicht, wie in der echten Prüfung.", "There are no extra replays here, just like in a real exam."));
    return false;
  }

  if (!exam.currentPromptPlayedOnce) {
    exam.currentPromptPlayedOnce = true;
    renderExamStatusBar();
    return true;
  }

  if (replayLimit === 0) {
    exam.currentReplaysUsed += 1;
    renderExamStatusBar();
    return true;
  }

  if (exam.currentReplaysUsed >= replayLimit) {
    renderExamStatusBar();
    showExamReplayRefusal(tr(
      "Wiederholungs-Limit erreicht – wähle jetzt deine Antwort.",
      "Replay limit reached — please choose your answer now."
    ));
    return false;
  }

  exam.currentReplaysUsed += 1;
  renderExamStatusBar();
  return true;
}

// Doppeltipp-Schutz: Bis der Ton tatsächlich startet (Audio-Bereitschaft), ist state.isPlaying noch false –
// ein zweiter Tipp in diesem Moment würde sonst eine weitere der begrenzten Wiederholungen verbrauchen.
const EXAM_PLAY_DEBOUNCE_MS = 600;

function triggerExamPlayAction() {
  const exam = state?.exam;
  if (!exam || !exam.active) {
    playSequence();
    return;
  }
  if (exam.currentAnswered) return;
  const now = Date.now();
  if (now - (exam.lastPlayTriggerAt || 0) < EXAM_PLAY_DEBOUNCE_MS) return;
  exam.lastPlayTriggerAt = now;
  playSequence();
}

// Nach dem Fragewechsel zur neuen Frage führen. Liegt der Fokus noch auf einem bedienbaren Element der Übung, bleibt er
// dort und die Frage wird nur angesagt; sonst (Antwort neu gezeichnet, „Nächste Frage“ ausgeblendet) springt er zur Frage.
function focusExamQuestion() {
  const promptEl = document.getElementById("inputPromptText");
  const active = document.activeElement;
  const hasFocus = Boolean(active?.closest?.("#viewExercise, #appBottomBar")) && !active.disabled && active.getClientRects?.().length > 0;
  if (hasFocus) announceFeedbackLines(["", document.getElementById("examCounterPill")?.textContent, promptEl?.textContent]);
  else promptEl?.focus?.({ preventScroll: true });
}

function loadCurrentExamQuestion(options = {}) {
  const exam = state?.exam;
  if (!exam || !exam.active) return;

  clearExamTimers(exam);
  stopPlayback();
  hideExamAbortBanner();
  document.getElementById("examPostAnswerBar")?.classList.add("hidden");
  syncExamPostAnswerDock();

  const preset = getExamPresetById(exam.categoryKey, exam.levelId);
  const planMode = exam.plan[exam.currentIdx] || preset?.modes?.[0] || "cadence";
  const planDiff = Array.isArray(exam.difficultyPlan) ? exam.difficultyPlan[exam.currentIdx] : null;
  if (exam.isMixed) applyMixedExamQuestion(exam, exam.questionSpecs[exam.currentIdx]);
  else applyExamLevelSettings(preset, planMode, Number.isInteger(planDiff) ? planDiff : null);

  exam.currentAnswered = false;
  exam.currentPromptPlayedOnce = false;
  exam.currentReplaysUsed = 0;
  exam.dictationPass = 0;
  exam.dictationSounding = null;
  exam.lastPlayTriggerAt = 0;

  generateExercise();
  state.updateHeaderSubtext();
  syncExamExerciseControls();
  focusExamQuestion();

  // Rhythmus-Nachklopfen & Notation warten auf bewusste Nutzereingabe (kein automatisches Zielton-Audio!)
  if (!options.suppressAutoPlay && planMode !== "rhythm-tap" && !isNotationMode(planMode)) {
    exam.autoPlayTimerId = setTimeout(() => {
      if (!state.exam || state.exam !== exam || !exam.active || state.currentView !== "exercise") return;
      if (exam.currentAnswered || exam.currentPromptPlayedOnce) return;
      exam.lastPlayTriggerAt = Date.now(); // ein Tipp direkt beim Autostart zählt nicht als Wiederholung
      playSequence({ examAutoStart: true });
    }, 150);
  }
}

function buildExamChoiceSnapshot(ex, chosenKey) {
  if (!ex) return null;
  const targetKey = ex.targetItem?.key || null;
  const type = ex.type;

  if (type === "modulation") {
    const bars = chords => chords.map(chord => ({ notes: chord.notes, bass: chord.bass }));
    return {
      type,
      activeBpm: 135,
      bars: bars(ex.chords),
      chosenBars: MODULATION_RELATIONS.includes(chosenKey) ? bars(modulationChords(ex, chosenKey)) : null,
      chosenKey,
      targetKey
    };
  }
  if (isNotationTheoryMode(type)) {
    return {
      type, chosenKey, targetKey,
      rootStep: ex.rootStep, meterVariant: ex.meterVariant
    };
  }
  if (type === "cadence") {
    return {
      type: "cadence",
      rootMidi: ex.targetItem?.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      currentKey: state.currentKey,
      activeBpm: state.activeBpm,
      activeTimeSig: state.activeTimeSig,
      targetIndex: ex.targetIndex,
      bars: (ex.bars || []).map(b => ({ symbol: b.symbol, notes: b.notes, bass: b.bass })),
      // Stufe 5 (B6): eigene Wahl im selben Satz-Kontext nachspielen
      ...(ex.voiceLed ? { voiceLed: true, keys: (ex.bars || []).map(b => b.key) } : {}),
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "cadence-ending") {
    return {
      type: "cadence-ending",
      rootMidi: ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      currentKey: state.currentKey,
      activeBpm: state.activeBpm,
      activeTimeSig: state.activeTimeSig,
      tonality: ex.tonality || "major",
      endingLevel: ex.endingLevel || 1,
      degreeKeys: Array.isArray(ex.degreeKeys) ? [...ex.degreeKeys] : [],
      bars: (ex.bars || []).map(b => ({ symbol: b.symbol, notes: b.notes, bass: b.bass })),
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (isChordQualityMode(type)) {
    return {
      type: type,
      rootMidi: ex.targetItem?.rootMidi || 60,
      chordLevel: Number(ex.chordLevel) || 1,
      targetNotes: Array.isArray(ex.targetItem?.notes) ? [...ex.targetItem.notes] : [],
      activeBpm: state.activeBpm,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "chord-type-inversion") {
    return {
      type: type,
      rootMidi: ex.targetItem?.rootMidi || 60,
      currentKey: ex.rootKey || state.currentKey || "C",
      voicing: ex.voicing || "triad",
      targetNotes: Array.isArray(ex.targetItem?.notes) ? [...ex.targetItem.notes] : [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type.startsWith("interval-")) {
    return {
      type: type,
      rootMidi: ex.effectiveRootMidi ?? ex.targetItem?.rootMidi ?? 60,
      directionSign: ex.isMelodicDown ? -1 : 1,
      playHarmonicAfter: Boolean(ex.playHarmonicAfter),
      refNote: ex.targetItem?.refNote || midiToNote(ex.effectiveRootMidi || 60),
      targetNote: ex.targetItem?.targetNote || ex.targetItem?.notes?.[1] || midiToNote(67),
      padNotes: Array.isArray(ex.padNotes) ? [...ex.padNotes] : undefined,
      activeBpm: state.activeBpm,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "chord-inversions") {
    return {
      type: "chord-inversions",
      rootMidi: ex.targetItem?.rootMidi || 60,
      chordKey: ex.chordKey || ex.targetItem?.chordKey || "maj",
      currentKey: ex.rootKey || state.currentKey || "C",
      voicing: ex.voicing || "triad",
      targetNotes: Array.isArray(ex.targetItem?.notes) ? [...ex.targetItem.notes] : [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type.startsWith("modes-")) {
    return {
      type: type,
      rootMidi: ex.rootMidi || 60,
      anchorBass: ex.anchorBass || midiToNote((ex.rootMidi || 60) - 12),
      anchorNotes: Array.isArray(ex.anchorNotes) ? [...ex.anchorNotes] : [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "rhythm-meter") {
    return {
      type: "rhythm-meter",
      activeBpm: state.activeBpm || 90,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "rhythm-groove") {
    return {
      type: "rhythm-groove",
      activeBpm: state.activeBpm || 90,
      grooveKind: ex.grooveKind || "style",
      bars: ex.bars || [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-tone") {
    const chosenDef = chosenKey ? getChoiceItem("prod-tone", chosenKey) : null;
    return {
      type: "prod-tone",
      targetFreqHz: ex.targetItem?.freqHz || 1000,
      chosenFreqHz: chosenDef?.freqHz || null,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-eq-noise") {
    const chosenDef = chosenKey ? getChoiceItem("prod-eq-noise", chosenKey) : null;
    return {
      type: "prod-eq-noise",
      targetFreqHz: ex.targetItem?.freqHz || 1000,
      chosenFreqHz: chosenDef?.freqHz || null,
      q: ex.q || 2.8,
      boostDb: ex.boostDb || 4,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-soundstage") {
    return {
      type: "prod-soundstage",
      arrangement: ex.arrangement,
      targetInstrumentId: ex.targetInstrumentId,
      targetPct: ex.targetItem?.pct ?? 0,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-eq-mix") {
    return {
      type: "prod-eq-mix",
      arrangement: ex.arrangement,
      eqScope: ex.eqScope,
      targetInstrumentId: ex.targetInstrumentId,
      freqHz: ex.freqHz,
      gainDb: ex.gainDb,
      q: ex.q,
      makeupGain: ex.makeupGain,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-balance") {
    return {
      type: "prod-balance",
      arrangement: ex.arrangement,
      targetTracks: ex.targetTracks,
      targetInstrumentId: ex.targetInstrumentId,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-reverb") {
    return {
      type: "prod-reverb",
      arrangement: ex.arrangement,
      level: ex.level,
      targetTracks: ex.targetTracks,
      targetInstrumentId: ex.targetInstrumentId,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-comp") {
    return {
      type: "prod-comp",
      styleId: ex.styleId,
      level: ex.level,
      arrangement: ex.arrangement,
      compPreset: ex.compPreset,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  return null;
}

function getExamChoiceDisplayText(mode, key) {
  if (!key) return tr("Übersprungen", "Skipped");
  const item = getChoiceItem(mode, key);
  if (!item) return String(key);
  const sym = item.roman || item.symbol;
  return sym && item.label && sym !== item.label ? `${sym} • ${item.label}` : (item.label || sym || String(key));
}

function getExamPickedTargetLine(chosen, target) {
  return tf("Gewählt: {ch} • Lösung: {tg}", "Picked: {ch} • Target: {tg}", { ch: chosen, tg: target });
}

// Mehrteilige Fragen (Melodie, Rhythmusdiktat): nächste Teilfrage ansagen, bei Sofort-Feedback mit dem Ergebnis davor
function announceExamSlotStep(isCorrect, chosen, target, { stepElId = "inputPromptText", ...options } = {}) {
  const result = state.exam?.feedbackMode === "blind" ? ""
    : (isCorrect ? tr("Richtig!", "Correct!") : getExamPickedTargetLine(chosen, target));
  announceFeedbackLines(["", result, document.getElementById(stepElId)?.textContent], options);
}

// Nach der Antwort ist „Nächste Frage“ der nächste Schritt. Der Fokus geht dorthin, wenn er in der Antwort oder auf der
// Frage lag oder mit dem Neuzeichnen verschwunden ist; andere Knöpfe (Wiedergabe, Abbrechen) behalten ihn. Ausnahme
// Nachklopfen: Ein verspäteter Schlag mit der Leertaste würde sonst das Ergebnis überspringen.
const EXAM_ANSWER_AREA_SELECTOR = "#inputPromptText, #degreeButtonsGrid, #melodyRhythmPicker, #solfegeKeyboardWrap, #midiPlayPadWrap, #soundstageControlWrap";

function focusExamNextButton(nextBtn) {
  if (state.currentExercise?.type === "rhythm-tap") return;
  const active = document.activeElement;
  if (!isControlFocusLost(active) && !active.closest?.(EXAM_ANSWER_AREA_SELECTOR)) return;
  // Kein Fokusring nach Maus oder Tippen
  nextBtn.focus(getFreshPointerInputPoint() ? { preventScroll: true, focusVisible: false } : { preventScroll: true });
}

// resultLine: kürzere oder genauere Ansage, wenn die Bühne nur das Kürzel der Lösung zeigt oder sie doppelt nennt
function showExamPostAnswerNextBar(resultLine = "") {
  const exam = state?.exam;
  const bar = document.getElementById("examPostAnswerBar");
  const nextBtn = document.getElementById("examNextQuestionBtn");
  if (!exam || !exam.active || !bar || !nextBtn) return;
  const isLast = exam.currentIdx >= exam.totalQuestions - 1;
  nextBtn.textContent = isLast ? tr("Auswertung ansehen →", "View Results →") : tr("Nächste Frage →", "Next Question →");
  bar.classList.remove("hidden");
  syncExamPostAnswerDock();
  updatePlayButtonUI(false);
  // Vor der Ansage, sonst unterbricht der Fokuswechsel das Ergebnis
  focusExamNextButton(nextBtn);
  if (resultLine) announceFeedbackLines([document.getElementById("stageSubtext")?.textContent, resultLine]);
  else announceStageFeedback();
  queueFitExerciseLayout(false);
}

function scheduleExamAutoAdvance(delayMs = 260) {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  clearExamTimers(exam);
  exam.advanceTimerId = setTimeout(() => {
    if (!state.exam || state.exam !== exam || !exam.active || state.currentView !== "exercise") return;
    advanceExamQuestion();
  }, Math.max(80, delayMs));
}

function recordExamQuestionEntry(entry) {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  if (exam.feedbackMode === "instant" && entry.status !== "skipped") {
    playExerciseHaptics(state.currentExercise, entry.feedbackCorrect ?? (entry.status === "correct"));
  }
  const idx = exam.questions.length;
  // Moll-Kadenzen laufen als ex.type "cadence" (gemeinsame Wiedergabe & Auswertung). Im Verlauf zählt der
  // Prüfungsmodus – sonst zeigt die Aufschlüsselung „Kadenzen“ und „Schwächstes Modul üben“ startet Dur.
  const planMode = Array.isArray(exam.plan) ? exam.plan[exam.currentIdx] : null;
  const mode = (planMode === "cadence-minor" && entry.mode === "cadence") || (isCadenceEndingMode(planMode) && entry.mode === "cadence-ending")
    ? planMode
    : entry.mode;
  exam.questions.push({
    qIndex: idx + 1,
    mode,
    status: entry.status,
    score: Math.max(0, Math.min(1, Number(entry.score) || 0)),
    chosenKey: entry.chosenKey ?? null,
    targetKey: entry.targetKey ?? null,
    chosenLabel: entry.chosenLabel || "",
    targetLabel: entry.targetLabel || "",
    detailNote: entry.detailNote || "",
    audioSnapshot: entry.audioSnapshot || null
  });
  renderExamStatusBar();
  saveActiveExamSession();
}

function handleExamChoiceAnswer(ex, selectedKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered) return;

  exam.currentAnswered = true;
  ex.isSolved = true;
  state.exerciseSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  const isCorrect = selectedKey === ex.targetItem?.key;
  const targetKey = ex.targetItem?.key || "";
  const chosenDef = getChoiceItem(ex.type, selectedKey);
  const snapshot = buildExamChoiceSnapshot(ex, selectedKey);

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: selectedKey,
    targetKey: targetKey,
    chosenLabel: getExamChoiceDisplayText(ex.type, selectedKey),
    targetLabel: getExamChoiceDisplayText(ex.type, targetKey),
    audioSnapshot: snapshot
  });

  if (exam.feedbackMode === "blind") {
    btnElement?.classList.add("exam-choice-recorded");
    if (ex.type === "chord-type-inversion" && typeof lockChordComboChoiceGrid === "function") {
      lockChordComboChoiceGrid(ex, selectedKey, "exam-choice-recorded");
    }
    if (ex.type === "prod-soundstage" || (typeof isStudioBandMode === "function" && isStudioBandMode(ex.type))) {
      document.querySelectorAll("#soundstageControlWrap button").forEach(el => {
        el.disabled = true;
      });
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = "✓";
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  // Sofort-Feedback innerhalb der Prüfung (1 Versuch!)
  if (isCorrect) {
    btnElement?.classList.add("btn-correct");
    if (ex.type === "chord-type-inversion" && typeof markChordComboAnswerTiles === "function") {
      markChordComboAnswerTiles(ex, selectedKey);
    }
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG!", "CORRECT!");
  } else {
    btnElement?.classList.add("btn-wrong");
    document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
      if (el.dataset.choice === targetKey) el.classList.add("btn-correct");
    });
    if (ex.type === "chord-type-inversion" && typeof markChordComboAnswerTiles === "function") {
      markChordComboAnswerTiles(ex, selectedKey, { revealTarget: true });
    }
    state.lastAnswerWasWrong = true;
    state.wrongAnswerData = { chosen: chosenDef, target: ex.targetItem };
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
  }

  if (ex.type === "prod-soundstage") {
    ex.solved = true;
    if (!isCorrect) {
      if (!Array.isArray(ex.wrongZoneKeys)) ex.wrongZoneKeys = [];
      if (!ex.wrongZoneKeys.includes(selectedKey)) ex.wrongZoneKeys.push(selectedKey);
    }
    if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
    if (typeof renderSoundstageAnswerUI === "function") renderSoundstageAnswerUI(ex);
  } else if (typeof isStudioBandMode === "function" && isStudioBandMode(ex.type)) {
    ex.solved = true;
    if (!isCorrect) {
      if (!Array.isArray(ex.wrongKeys)) ex.wrongKeys = [];
      if (!ex.wrongKeys.includes(selectedKey)) ex.wrongKeys.push(selectedKey);
    }
    const renderMode = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "render") : null;
    const renderAns = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "renderAnswer") : null;
    if (renderMode) renderMode({ ex, phase: isCorrect ? "solved" : "wrong" });
    if (renderAns) renderAns({ ex });
  }

  document.getElementById("stageMainText").textContent = ex.targetItem.roman || ex.targetItem.symbol;
  document.getElementById("stageFunctionText").textContent = ex.type === "notation-meter"
    ? notationMeterExplanation(targetKey)
    : ex.targetItem.label;

  const revealAllNonRef = ex.type === "rhythm-meter" || (ex.type === "rhythm-groove" && ex.grooveKind === "style");
  if (Array.isArray(ex.hiddenIndices) && typeof revealCadenceEndingBars === "function") revealCadenceEndingBars(ex);
  ex.bars.forEach((bar, i) => {
    if (Array.isArray(ex.hiddenIndices)) return;
    if (i === ex.targetIndex || (revealAllNonRef && bar.key !== "ref")) {
      const card = document.getElementById(`barCard_${i}`);
      if (card) {
        const romanEl = card.querySelector(".bar-roman");
        if (romanEl) romanEl.textContent = ex.targetItem.displayMain || ex.targetItem.roman || ex.targetItem.symbol;
        const labelEl = card.querySelector(".bar-label");
        if (labelEl) labelEl.textContent = (ex.type === "chord-inversions" || ex.type === "chord-type-inversion") ? (bar.short || ex.targetItem.short) : ex.targetItem.short;
        card.classList.remove("bar-target");
        card.classList.add("bar-active");
      }
    }
  });

  if (!isCorrect) {
    renderWrongChoiceFeedbackCard(ex, chosenDef, selectedKey, true);
  }

  // Angesagt wird das Kürzel nur, wenn der volle Name nicht selbst damit beginnt („V • Dominante“, aber „3/4-Takt (Walzer)“)
  const getSpokenName = (key) => {
    const { roman, label } = getChoiceItem(ex.type, key) || {};
    return label && (!roman || label.startsWith(roman.replace(/ \(.*/, ""))) ? label : getExamChoiceDisplayText(ex.type, key);
  };
  showExamPostAnswerNextBar(isCorrect
    ? getSpokenName(targetKey)
    : getExamPickedTargetLine(getSpokenName(selectedKey), getSpokenName(targetKey)));
}

/** Stufe samt Ton für die Rückschau, z. B. „Re (Cis4)“ in h-Moll. */
function getExamSolfegeLabel(ex, { syllable, midi }) {
  return `${getSolfegeDisplayLabel(syllable)} (${getKeyNoteName(ex, midi, MELODY_SYLLABLE_DEGREE[syllable], true)})`;
}

function handleExamSolfegeAnswer(ex, clickedKeyDef, keyBtn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.solfegeAnswered) return;

  exam.currentAnswered = true;
  state.solfegeAnswered = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  const target = ex.targetItem;
  const isCorrect = clickedKeyDef.midi === target.midi ||
    (target.syllable === "Do" && clickedKeyDef.syllable === "Do");
  const chosenNoteName = midiToNote(clickedKeyDef.midi);

  recordExamQuestionEntry({
    mode: "solfege",
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: clickedKeyDef.syllable,
    targetKey: target.syllable,
    chosenLabel: getExamSolfegeLabel(ex, clickedKeyDef),
    targetLabel: getExamSolfegeLabel(ex, target),
    audioSnapshot: {
      type: "solfege",
      rootMidi: ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      targetNoteName: target.noteName,
      targetSyllable: target.syllable,
      chosenNoteName: chosenNoteName,
      chosenSyllable: clickedKeyDef.syllable
    }
  });

  if (exam.feedbackMode === "blind") {
    keyBtn?.classList.add("key-exam-recorded");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = getSolfegeDisplayLabel(clickedKeyDef.syllable);
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-wrong", "key-correct");
  });
  const targetEl = document.getElementById(`solfegeKey_${target.midi}`);
  if (isCorrect) {
    (targetEl || keyBtn)?.classList.add("key-correct");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG!", "CORRECT!");
  } else {
    keyBtn?.classList.add("key-wrong");
    targetEl?.classList.add("key-correct");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = getSolfegeDisplayLabel(target.syllable);
  const pickedTargetLine = getExamPickedTargetLine(getSolfegeDisplayLabel(clickedKeyDef.syllable), getSolfegeDisplayLabel(target.syllable));
  document.getElementById("stageFunctionText").textContent = pickedTargetLine;
  showExamPostAnswerNextBar(isCorrect ? "" : pickedTargetLine);
}

function handleExamNotationAnswer(ex, clickedKeyDef, keyBtn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.targetItem) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback();
  state.exerciseSolved = true;
  ex.isSolved = true;

  const target = ex.targetItem;
  const isCorrect = clickedKeyDef?.fromMidi && typeof clickedKeyDef.midiExactOk === "boolean"
    ? clickedKeyDef.midiExactOk
    : Boolean(clickedKeyDef && Number(clickedKeyDef.pc) === Number(target.pc));
  const rawPickedLabel = clickedKeyDef?.noteLabel
    ? String(clickedKeyDef.noteLabel).replace(/\s*\n\s*/g, " / ")
    : "?";
  const chosenDisplay = isCorrect ? target.displayName : rawPickedLabel;
  const chosenNoteName = isCorrect
    ? target.noteName
    : (Number.isFinite(Number(clickedKeyDef?.midi)) ? midiToNote(clickedKeyDef.midi) : null);

  const sigId = normalizeNotationKeySigId(target.keySignatureId || ex.keySignatureId || "none");
  const detailText = sigId !== "none"
    ? `${getLocalizedNotationClefName(target.clefId)} • ${getLocalizedNotationKeySigName(sigId, true)} (${getLocalizedNotationKeySigBadge(sigId, false)})`
    : getLocalizedNotationClefName(target.clefId);

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: chosenDisplay,
    targetKey: target.displayName,
    chosenLabel: chosenDisplay,
    targetLabel: target.displayName,
    detailNote: detailText,
    audioSnapshot: {
      type: ex.type,
      clefId: target.clefId,
      staffStep: target.staffStep,
      accidental: target.accidental,
      keySignatureId: sigId,
      shownAccidental: target.shownAccidental !== undefined ? target.shownAccidental : target.accidental,
      targetNoteName: target.noteName,
      chosenNoteName: chosenNoteName
    }
  });

  if (exam.feedbackMode === "blind") {
    keyBtn?.classList.add("key-exam-recorded");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = chosenDisplay;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-wrong", "key-correct");
  });
  const targetEl = Array.from(document.querySelectorAll("#solfegeKeyboardWrap [data-pc]"))
    .find(el => parseInt(el.dataset.pc, 10) === target.pc) || null;
  const panelEl = document.getElementById("notationStaffPanel");
  panelEl?.classList.remove("is-wrong", "is-correct");

  if (isCorrect) {
    (targetEl || keyBtn)?.classList.add("key-correct");
    panelEl?.classList.add("is-correct");
    audioEngine.playStep([target.noteName], 0.9, null, "interval");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG GELESEN!", "READ CORRECTLY!");
  } else {
    keyBtn?.classList.add("key-wrong");
    targetEl?.classList.add("key-correct");
    panelEl?.classList.add("is-wrong");
    audioEngine.playStep([target.noteName], 0.9, null, "interval");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = target.displayName;
  const pickedTargetLine = getExamPickedTargetLine(chosenDisplay, target.displayName);
  document.getElementById("stageFunctionText").textContent = pickedTargetLine;
  showExamPostAnswerNextBar(isCorrect ? "" : pickedTargetLine);
}

function getNotationPairSnapshot(ex) {
  const target = ex.targetItem;
  const tones = target.tones || target.chordTones;
  return {
    type: ex.type, clefId: target.clefId, keySignatureId: target.keySignatureId || ex.keySignatureId || "none",
    staffStep: tones[0].staffStep, accidental: tones[0].accidental,
    isChord: true, melodic: Boolean(target.melodic),
    chordTonesSpec: tones.map(t => ({ step: t.staffStep, acc: t.accidental, shownAcc: t.shownAccidental })),
    targetNotes: getNotationPlayNotes(target)
  };
}

function handleExamNotationTileAnswer(ex, selectedKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.targetItem) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback();
  state.exerciseSolved = true;
  ex.isSolved = true;

  const target = ex.targetItem;
  const isCorrect = selectedKey === target.key;
  const chosenDef = getChoiceItem(ex.type, selectedKey);
  const chosenDisplay = ex.isIntervalReading ? chosenDef.label : chosenDef?.symbol || selectedKey || "?";
  const sigId = normalizeNotationKeySigId(target.keySignatureId || ex.keySignatureId || "none");
  const baseDetail = `${getLocalizedNotationClefName(target.clefId)}${target.inversionDesc ? ` • ${target.inversionDesc}` : ""}`;
  const detailText = sigId !== "none"
    ? `${baseDetail} • ${getLocalizedNotationKeySigName(sigId, true)} (${getLocalizedNotationKeySigBadge(sigId, false)})`
    : baseDetail;

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: selectedKey,
    targetKey: target.key,
    chosenLabel: chosenDisplay,
    targetLabel: target.displayName,
    detailNote: detailText,
    audioSnapshot: {
      ...getNotationPairSnapshot(ex),
      chosenNotes: chosenDef?.notes || null
    }
  });

  if (exam.feedbackMode === "blind") {
    btnElement?.classList.add("exam-choice-recorded");
    if (ex.type === "chord-type-inversion" && typeof lockChordComboChoiceGrid === "function") {
      lockChordComboChoiceGrid(ex, selectedKey, "exam-choice-recorded");
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = chosenDisplay;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
    el.classList.remove("btn-wrong", "btn-correct");
    if (el.dataset.choice === target.key) el.classList.add("btn-correct");
  });
  const panelEl = document.getElementById("notationStaffPanel");
  panelEl?.classList.remove("is-wrong", "is-correct");

  if (ex.isIntervalReading) playNotationInterval(target.playNotes, target.melodic);
  else audioEngine.playStep(getNotationPlayNotes(target), 1.15, null, "interval");
  if (isCorrect) {
    btnElement?.classList.add("btn-correct");
    panelEl?.classList.add("is-correct");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG GELESEN!", "READ CORRECTLY!");
  } else {
    btnElement?.classList.add("btn-wrong");
    panelEl?.classList.add("is-wrong");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = target.displayName;
  const pickedTargetLine = getExamPickedTargetLine(chosenDisplay, target.displayName);
  document.getElementById("stageFunctionText").textContent = pickedTargetLine;
  showExamPostAnswerNextBar(isCorrect ? "" : pickedTargetLine);
}

function handleExamNotationSymbolAnswer(ex, selectedKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.targetItem) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback({ preserveStage: true });
  state.exerciseSolved = true;
  ex.isSolved = true;

  const target = ex.targetItem;
  const isCorrect = selectedKey === target.key;
  const chosenMeta = ex.symbolChoiceMeta?.[selectedKey];
  const chosenDisplay = ex.promptKind === "flow-order"
    ? (chosenMeta?.text || selectedKey || "?")
    : (ex.promptKind === "meaning-to-symbol"
        ? (chosenMeta ? `${chosenMeta.term} (${chosenMeta.abbr})` : selectedKey)
        : (chosenMeta?.short || selectedKey || "?"));
  const detailText = ex.promptKind === "flow-order"
    ? (target.termLabel || "")
    : `${target.termLabel || ""}${target.abbr ? ` (${target.abbr})` : ""}`;

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: selectedKey,
    targetKey: target.key,
    chosenLabel: chosenDisplay,
    targetLabel: target.displayName,
    detailNote: detailText,
    audioSnapshot: {
      type: "notation-symbols",
      isVisualOnly: true,
      promptKind: ex.promptKind,
      svgKey: ex.svgKey || target.svgKey || null,
      flowScenarioId: ex.flowScenarioId || null,
      promptText: ex.promptKind === "meaning-to-symbol" ? (ex.promptQuestion || "") : (ex.promptTitle || "")
    }
  });

  if (exam.feedbackMode === "blind") {
    btnElement?.classList.add("exam-choice-recorded");
    if (ex.type === "chord-type-inversion" && typeof lockChordComboChoiceGrid === "function") {
      lockChordComboChoiceGrid(ex, selectedKey, "exam-choice-recorded");
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = chosenDisplay;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
    el.classList.remove("btn-wrong", "btn-correct");
    if (el.dataset.choice === target.key) el.classList.add("btn-correct");
  });
  const panelEl = document.getElementById("notationStaffPanel");
  panelEl?.classList.remove("is-wrong", "is-correct");

  if (isCorrect) {
    btnElement?.classList.add("btn-correct");
    panelEl?.classList.add("is-correct");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG!", "CORRECT!");
  } else {
    btnElement?.classList.add("btn-wrong");
    panelEl?.classList.add("is-wrong");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = ex.promptKind === "flow-order"
    ? target.displayName
    : `${target.termLabel} (${target.abbr})`;
  document.getElementById("stageFunctionText").textContent = target.explanation || target.shortMeaning || "";
  showExamPostAnswerNextBar(isCorrect ? "" : getExamPickedTargetLine(chosenDisplay, target.displayName));
}

function finalizeExamMelodySlot(ex, idx) {
  const exam = state?.exam;
  const slots = ex?.melodySlots || [];
  const slot = slots[idx];
  const totalSlots = slots.length || 4;
  if (!exam || !slot) return;

  const isDictation = ex.melodyStyle === "dictation";
  const chosenSyl = slot.examPendingSyllable;
  const chosenNoteName = slot.examPendingNoteName || (slot.examPendingMidi ? midiToNote(slot.examPendingMidi) : slot.noteName);
  const chosenRhythm = slot.examPendingRhythm || slot.rhythmKey || "quarter";
  const pitchOk = chosenSyl === slot.syllable;
  const rhythmOk = isDictation ? (chosenRhythm === slot.rhythmKey) : true;

  slot.examAnswered = true;
  slot.examChosenSyllable = chosenSyl;
  slot.examChosenNoteName = chosenNoteName;
  slot.examChosenRhythm = chosenRhythm;
  slot.examPitchCorrect = pitchOk;
  slot.examRhythmCorrect = rhythmOk;
  slot.examCorrect = pitchOk && rhythmOk;
  slot.examSlotScore = isDictation ? ((pitchOk ? 0.5 : 0) + (rhythmOk ? 0.5 : 0)) : (pitchOk ? 1 : 0);
  const formatExamSlot = (s, isTarget) => {
    const syl = getSolfegeDisplayLabel(isTarget ? s.syllable : (s.examChosenSyllable || "?"));
    if (!isDictation) return syl;
    const rk = isTarget ? s.rhythmKey : (s.examChosenRhythm || s.rhythmKey);
    return `${syl} (${getLocalizedMelodyRhythmValue(rk).short})`;
  };

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-pending-pair");
  });

  const keyBtn = slot.examPendingMidi ? document.getElementById(`solfegeKey_${slot.examPendingMidi}`) : null;
  const card = null; // Melodie steht im Notensystem → unten per renderMelodyStaffPanel neu zeichnen
  const divCls = slot.barDivider ? " melody-bar-divider" : "";

  if (exam.feedbackMode === "blind") {
    if (card) {
      card.className = `bar-card exam-slot-neutral tile-selected-pulse${divCls}`;
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      const chipsEl = card.querySelector(".melody-card-chips");
      if (rEl) rEl.textContent = getSolfegeDisplayLabel(chosenSyl);
      if (lEl) lEl.textContent = isDictation ? getLocalizedMelodyRhythmValue(chosenRhythm).short : tr("Erfasst", "Recorded");
      if (chipsEl && isDictation) {
        const cDef = getLocalizedMelodyRhythmValue(chosenRhythm);
        chipsEl.innerHTML = `<span class="melody-rhythm-chip">${getMelodyNoteValueSVG(chosenRhythm, 14, 14)}<span>${cDef.short}</span></span>`;
      }
    }
    keyBtn?.classList.add("key-exam-recorded");
    const cId = audioEngine.playbackId;
    setTimeout(() => {
      if (audioEngine.playbackId === cId) keyBtn?.classList.remove("key-exam-recorded");
    }, 240);
  } else {
    if (slot.examCorrect) slot.solved = true;
    keyBtn?.classList.add(pitchOk ? "key-correct" : "key-wrong");
    if (card) {
      card.className = `bar-card ${slot.examCorrect ? "melody-slot-solved" : "bar-target"} tile-selected-pulse${divCls}`;
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      const chipsEl = card.querySelector(".melody-card-chips");
      if (rEl) rEl.textContent = pitchOk ? getSolfegeDisplayLabel(slot.syllable) : `${getSolfegeDisplayLabel(chosenSyl)} → ${getSolfegeDisplayLabel(slot.syllable)}`;
      if (lEl) {
        lEl.textContent = slot.examCorrect
          ? `✓ ${slot.germanNote}`
          : (slot.examSlotScore > 0 ? `~ ${slot.germanNote}` : `✗ ${slot.germanNote}`);
      }
      if (chipsEl && isDictation) {
        const tDef = getLocalizedMelodyRhythmValue(slot.rhythmKey);
        const cDef = getLocalizedMelodyRhythmValue(chosenRhythm);
        chipsEl.innerHTML = rhythmOk
          ? `<span class="melody-rhythm-chip is-partial-ok">${getMelodyNoteValueSVG(slot.rhythmKey, 14, 14)}<span>✓ ${tDef.short}</span></span>`
          : `<span class="melody-rhythm-chip">${getMelodyNoteValueSVG(slot.rhythmKey, 14, 14)}<span>${cDef.short}→${tDef.short}</span></span>`;
      }
    }
  }

  if (idx < totalSlots - 1) {
    ex.melodyStep = idx + 1;
    renderMelodyStaffPanel(ex);
    document.getElementById(`barCard_${idx}`)?.classList.add("tile-selected-pulse");
    syncMelodyHeaderAndPromptUI(ex);
    if (isDictation) {
      renderMelodyRhythmPicker(ex);
    }
    announceExamSlotStep(slot.examCorrect, formatExamSlot(slot, false), formatExamSlot(slot, true), { delayMs: A11Y_PROGRESS_DELAY_MS });
    return;
  }

  // Alle Töne eingegeben -> Teilpunkte berechnen
  exam.currentAnswered = true;
  state.melodyCompleted = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  renderMelodyStaffPanel(ex);
  syncMelodyHeaderAndPromptUI(ex);
  if (isDictation) {
    renderMelodyRhythmPicker(ex);
  }

  const totalScoreSum = slots.reduce((sum, s) => sum + (Number(s.examSlotScore) || 0), 0);
  const fullHits = slots.filter(s => s.examCorrect).length;
  const score = Math.round((totalScoreSum / totalSlots) * 100) / 100;
  const status = totalScoreSum >= totalSlots - 0.001 ? "correct" : (totalScoreSum > 0 ? "partial" : "wrong");

  const chosenSeqLabel = slots.map(s => formatExamSlot(s, false)).join(" – ");
  const targetSeqLabel = slots.map(s => formatExamSlot(s, true)).join(" – ");

  recordExamQuestionEntry({
    mode: "melody",
    status: status,
    score: score,
    chosenKey: chosenSeqLabel,
    targetKey: targetSeqLabel,
    chosenLabel: chosenSeqLabel,
    targetLabel: targetSeqLabel,
    detailNote: isDictation
      ? tf("{pts}/{tot} gelöst ({hits} komplett)", "{pts}/{tot} solved ({hits} exact)", { pts: Number(totalScoreSum.toFixed(1)), tot: totalSlots, hits: fullHits })
      : tf("{hit}/{tot} Töne richtig", "{hit}/{tot} notes right", { hit: fullHits, tot: totalSlots }),
    audioSnapshot: {
      type: "melody",
      activeBpm: state.activeBpm || 90,
      melodyStyle: ex.melodyStyle || "rhythmic",
      melodyPulse: Boolean(state.settings.melodyPulse),
      beatsPerBar: ex.beatsPerBar || 4,
      totalMelodyBeats: ex.totalMelodyBeats || 8,
      targetSlots: slots.map(s => ({
        syllable: s.syllable,
        noteName: s.noteName,
        beatOffset: s.beatOffset,
        durationBeats: s.durationBeats,
        rhythmKey: s.rhythmKey,
        velocity: s.velocity
      })),
      chosenSlots: slots.map(s => {
        const cRhythm = s.examChosenRhythm || s.rhythmKey;
        const cDur = melodyDurationInBeats(cRhythm, ex.meterKey);
        return {
          syllable: s.examChosenSyllable || s.syllable,
          noteName: s.examChosenNoteName || s.noteName,
          beatOffset: s.beatOffset,
          durationBeats: isDictation ? cDur : (s.durationBeats || 1),
          rhythmKey: cRhythm,
          velocity: s.velocity
        };
      })
    }
  });

  if (exam.feedbackMode === "blind") {
    setCentralStageMode("stage-playing");
    updateStageMascot("listening");
    document.getElementById("stageSubtext").textContent = tf("{tot} / {tot} ERFASST", "{tot} / {tot} RECORDED", { tot: totalSlots });
    document.getElementById("stageMainText").textContent = "✓";
    document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    scheduleExamAutoAdvance(280);
    return;
  }

  setCentralStageMode(totalScoreSum >= totalSlots - 0.001 ? "stage-playing" : "stage-wrong");
  updateStageMascot(totalScoreSum >= totalSlots - 0.001 ? "happy" : "thinking");
  document.getElementById("stageSubtext").textContent = tf("ERGEBNIS: {hit} / {tot}", "RESULT: {hit} / {tot}", { hit: Number(totalScoreSum.toFixed(1)), tot: totalSlots });
  document.getElementById("stageMainText").textContent = targetSeqLabel;
  document.getElementById("stageFunctionText").textContent = tf("Deine Eingabe: {ch}", "Your entry: {ch}", { ch: chosenSeqLabel });
  showExamPostAnswerNextBar();
}

function handleExamMelodyRhythmChoice(ex, rhythmKey, btn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.melodyCompleted) return;
  if (!ex || ex.type !== "melody" || ex.melodyStyle !== "dictation") return;

  const idx = ex.melodyStep || 0;
  const slot = ex.melodySlots?.[idx];
  if (!slot) return;

  slot.examPendingRhythm = rhythmKey;
  if (slot.examPendingSyllable) {
    finalizeExamMelodySlot(ex, idx);
    return;
  }

  renderMelodyRhythmPicker(ex);
  renderMelodyStaffPanel(ex);
}

function handleExamMelodyAnswer(ex, clickedKeyDef, keyBtn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.melodyCompleted) return;

  const idx = ex.melodyStep || 0;
  const slot = ex.melodySlots?.[idx];
  if (!slot) return;

  slot.examPendingSyllable = clickedKeyDef.syllable;
  slot.examPendingMidi = clickedKeyDef.midi;
  slot.examPendingNoteName = midiToNote(clickedKeyDef.midi);

  if (ex.melodyStyle !== "dictation") {
    slot.examPendingRhythm = slot.rhythmKey || "half";
    finalizeExamMelodySlot(ex, idx);
    return;
  }

  if (slot.examPendingRhythm) {
    finalizeExamMelodySlot(ex, idx);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-pending-pair");
  });
  keyBtn?.classList.add("key-pending-pair");

  renderMelodyStaffPanel(ex);
  renderMelodyRhythmPicker(ex);
}

function handleExamRhythmDictationAnswer(ex, cellKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.rhythmDictationCompleted) return;

  const idx = ex.rhythmStep;
  const slot = ex.rhythmSlots?.[idx];
  if (!slot) return;

  const slotCorrect = cellKey === slot.cellKey;
  slot.examAnswered = true;
  slot.examChosenCellKey = cellKey;
  slot.examCorrect = slotCorrect;

  const chosenCell = getChoiceItem("rhythm-dictation", cellKey);
  const card = document.getElementById(`barCard_${idx}`);

  if (exam.feedbackMode === "blind") {
    if (card) {
      card.className = "bar-card exam-slot-neutral tile-selected-pulse";
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      if (rEl) rEl.innerHTML = getRhythmCellSVG(cellKey, 40, 22);
      if (lEl) lEl.textContent = tr("Erfasst", "Recorded");
    }
    btnElement?.classList.add("exam-choice-recorded");
    setTimeout(() => btnElement?.classList.remove("exam-choice-recorded"), 220);
  } else {
    if (slotCorrect) slot.solved = true;
    if (card) {
      card.className = `bar-card ${slotCorrect ? "melody-slot-solved" : "bar-target"} tile-selected-pulse`;
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      if (rEl) rEl.innerHTML = getRhythmCellSVG(slot.cellKey, 40, 22);
      if (lEl) lEl.textContent = slotCorrect ? `✓ ${slot.cell.short}` : `✗ ${chosenCell?.short || cellKey} → ${slot.cell.short}`;
    }
  }

  if (idx < ex.rhythmSlots.length - 1) {
    ex.rhythmStep = idx + 1;
    ex.targetIndex = ex.rhythmStep;
    ex.targetItem = ex.rhythmSlots[ex.rhythmStep].cell;
    const nextIdx = ex.rhythmStep;
    const nextCard = document.getElementById(`barCard_${nextIdx}`);
    if (nextCard) {
      nextCard.classList.remove("melody-slot-pending");
      nextCard.classList.add("bar-target", "rhythm-slot-clickable");
      nextCard.setAttribute("role", "button");
      nextCard.setAttribute("tabindex", "0");
      const nl = nextCard.querySelector(".bar-label");
      if (nl) nl.textContent = tr("Gesucht", "Target", { ja: "今ここ", ko: "지금", hu: "Keresett" });
    }
    updateRhythmDictationPrompt(ex);
    // Taktweise nennt nur das Abzeichen den nächsten Takt („Takt 2 / 4“), die Frage bleibt gleich
    announceExamSlotStep(slotCorrect, chosenCell?.short || cellKey, slot.cell.short, ex.byBar ? { stepElId: "targetBarBadge" } : {});
    return;
  }

  exam.currentAnswered = true;
  state.rhythmDictationCompleted = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  const correctBeats = ex.rhythmSlots.filter(s => s.examCorrect).length;
  const totalBeats = ex.rhythmSlots.length || 4;
  const score = Math.round((correctBeats / totalBeats) * 100) / 100;
  const status = correctBeats === totalBeats ? "correct" : (correctBeats > 0 ? "partial" : "wrong");

  const chosenStr = ex.rhythmSlots.map(s => getChoiceItem("rhythm-dictation", s.examChosenCellKey || s.cellKey)?.short || "?").join(" • ");
  const targetStr = ex.rhythmSlots.map(s => s.cell.short).join(" • ");

  recordExamQuestionEntry({
    mode: "rhythm-dictation",
    status: status,
    score: score,
    chosenKey: ex.rhythmSlots.map(s => s.examChosenCellKey || "").join(","),
    targetKey: ex.rhythmSlots.map(s => s.cellKey).join(","),
    chosenLabel: chosenStr,
    targetLabel: targetStr,
    detailNote: ex.byBar ? `${ex.meterKey} · ${correctBeats}/${totalBeats} ✓` : tf("{hit}/{tot} Zählzeiten richtig", "{hit}/{tot} beats right", { hit: correctBeats, tot: totalBeats }),
    audioSnapshot: {
      type: "rhythm-dictation",
      barBeats: ex.byBar ? ex.beatsPerBar : null,
      activeBpm: state.activeBpm || 90,
      targetCellKeys: ex.rhythmSlots.map(s => s.cellKey),
      chosenCellKeys: ex.rhythmSlots.map(s => s.examChosenCellKey || s.cellKey)
    }
  });

  if (exam.feedbackMode === "blind") {
    setCentralStageMode("stage-playing");
    updateStageMascot("listening");
    document.getElementById("stageSubtext").textContent = ex.byBar ? tr("Erfasst", "Recorded") : tr("4 / 4 ERFASST", "4 / 4 RECORDED");
    document.getElementById("stageMainText").textContent = "✓";
    document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    scheduleExamAutoAdvance(280);
    return;
  }

  setCentralStageMode(correctBeats === totalBeats ? "stage-playing" : "stage-wrong");
  updateStageMascot(correctBeats === totalBeats ? "happy" : "thinking");
  document.getElementById("stageSubtext").textContent = tf("ERGEBNIS: {hit} / {tot}", "RESULT: {hit} / {tot}", { hit: correctBeats, tot: totalBeats });
  document.getElementById("stageMainText").textContent = targetStr;
  document.getElementById("stageFunctionText").textContent = tf("Deine Eingabe: {ch}", "Your entry: {ch}", { ch: chosenStr });
  showExamPostAnswerNextBar();
}

function handleExamRhythmTapFinished(ex, session, res) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered) return;

  exam.currentAnswered = true;
  const totalExpected = Math.max(1, session.expectedEvents.length);
  const rawScore = (res.exactCount + 0.65 * res.closeCount - 0.25 * res.extraCount) / totalExpected;
  const score = Math.max(0, Math.min(1, Math.round(rawScore * 100) / 100));
  const status = (res.passed && score >= 0.85) ? "correct" : (score >= 0.35 ? "partial" : "wrong");

  const padBtn = document.getElementById("rhythmTapPadBtn");
  padBtn?.classList.remove("is-counting", "is-ready", "is-hit");

  const patternShort = (ex.tapSlots || []).map(s => s.cell.short).join(" • ");
  const avgStr = res.avgDiffMs !== null ? `${res.avgDiffMs > 0 ? "+" : ""}${res.avgDiffMs} ms` : "–";

  recordExamQuestionEntry({
    mode: "rhythm-tap",
    status: status,
    // „Sauber im Takt“ gilt auch mit Teilpunkten für knapp getroffene Schläge.
    feedbackCorrect: res.passed,
    score: score,
    chosenKey: `${res.exactCount + res.closeCount}/${totalExpected}`,
    targetKey: ex.meterKey || "4/4",
    chosenLabel: tf("{hit}/{tot} Treffer • Ø {avg} • Extra: {extra}", "{hit}/{tot} hits • Avg {avg} • Extra: {extra}", {
      hit: res.exactCount + res.closeCount,
      tot: totalExpected,
      avg: avgStr,
      extra: res.extraCount
    }),
    targetLabel: `${ex.meterKey} • ${patternShort}`,
    detailNote: getRhythmTapToleranceText(ex),
    audioSnapshot: {
      type: "rhythm-tap",
      activeBpm: state.activeBpm || 90,
      beatsPerBar: ex.beatsPerBar || 4,
      targetCellKeys: (ex.tapSlots || []).map(s => s.cellKey),
      expectedOffsets: session.expectedEvents.map(ev => ev.relMs),
      tapsMs: (session.tapsMs || []).slice(0, 24)
    }
  });

  if (exam.feedbackMode === "blind") {
    for (let i = 0; i < ex.beatsPerBar; i++) {
      const c = document.getElementById(`barCard_${i}`);
      if (c) {
        c.className = "bar-card exam-slot-neutral";
        const l = c.querySelector(".bar-label");
        if (l) l.textContent = tr("Erfasst", "Recorded");
      }
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("KLOPFRUNDE ERFASST", "TAP ROUND RECORDED");
      document.getElementById("stageMainText").textContent = "✓";
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    const titleEl = document.getElementById("rhythmPadTitle");
    if (titleEl) titleEl.textContent = tr("Runde erfasst ✓", "Round recorded ✓");
    updatePlayButtonUI(false);
    scheduleExamAutoAdvance(320);
    return;
  }

  const diagnosis = diagnoseRhythmTaps(res, session.beatMs);
  for (let i = 0; i < ex.beatsPerBar; i++) {
    const card = document.getElementById(`barCard_${i}`);
    if (!card) continue;
    card.classList.remove("bar-active", "rhythm-blind", "melody-slot-pending", "rhythm-tap-exact", "rhythm-tap-close", "rhythm-tap-missed");
    const lblEl = card.querySelector(".bar-label");
    const beatEvents = res.expResults.filter(r => r.beatIdx === i);
    if (beatEvents.length === 0) {
      const hitRest = res.extraTapsMs.some(t => t >= i * session.beatMs - 60 && t < (i + 1) * session.beatMs - 60);
      card.classList.add(hitRest ? "rhythm-tap-missed" : "rhythm-tap-exact");
      if (lblEl) lblEl.textContent = hitRest ? tr("Stille!", "Rest!") : tr("✓ Pause", "✓ Rest");
    } else if (beatEvents.some(r => r.status === "missed")) {
      card.classList.add("rhythm-tap-missed");
      if (lblEl) lblEl.textContent = getRhythmTapMissLabel(diagnosis, i);
    } else if (beatEvents.some(r => r.status === "close")) {
      card.classList.add("rhythm-tap-close");
      if (lblEl) lblEl.textContent = tr("~ Knapp", "~ Close");
    } else {
      card.classList.add("rhythm-tap-exact");
      if (lblEl) lblEl.textContent = tr("✓ Exakt", "✓ Exact");
    }
  }

  if (document.getElementById("centralStageCard")) {
    setCentralStageMode(res.passed ? "stage-playing" : "stage-wrong");
    updateStageMascot(res.passed ? "happy" : "thinking");
    document.getElementById("stageSubtext").textContent = res.passed ? tr("SAUBER IM TAKT!", "SOLID TIMING!") : tr("NOCH NICHT GANZ", "NOT QUITE");
    document.getElementById("stageMainText").textContent = `${res.exactCount + res.closeCount}/${totalExpected}`;
    document.getElementById("stageFunctionText").textContent = tf("Ø {avg} • Extra: {extra}", "Avg {avg} • Extra: {extra}", { avg: avgStr, extra: res.extraCount });
  }
  const titleEl = document.getElementById("rhythmPadTitle");
  if (titleEl) titleEl.textContent = tf("Runde beendet ({hit}/{tot})", "Round complete ({hit}/{tot})", { hit: res.exactCount + res.closeCount, tot: totalExpected });
  showExamPostAnswerNextBar();
}

function handleExamMidiIntervalAnswer(ex, playedMidi, res, options = {}) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.midiTask) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  state.exerciseSolved = true;
  ex.isSolved = true;

  const task = ex.midiTask;
  const isCorrect = Boolean(res?.ok);
  const rootLbl = task.rootLabel || formatMidiNoteDisplay(task.rootMidi);
  const targetLbl = task.targetLabel || formatMidiNoteDisplay(task.targetMidi);
  const playedLbl = formatMidiPlayNote(playedMidi);

  let detailNote = "";
  if (!isCorrect) {
    if (res?.status === "wrong-octave") {
      const dirWord = res.octaveDiff > 0 ? tr("zu hoch", "too high") : tr("zu tief", "too low");
      detailNote = tf("Richtiger Ton, aber {dir}", "Right note, but {dir}", { dir: dirWord });
    } else if (typeof describePlayedIntervalFromSemis === "function") {
      detailNote = describePlayedIntervalFromSemis(res?.playedSemis || 0);
    }
  }

  recordExamQuestionEntry({
    mode: "midi-interval",
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: String(playedMidi),
    targetKey: String(task.targetMidi),
    chosenLabel: `${rootLbl} → ${formatMidiPlayNote(playedMidi, { reveal: true })}`,
    targetLabel: `${task.intervalName} ${task.directionArrow} (${rootLbl} → ${targetLbl})`,
    detailNote,
    audioSnapshot: {
      type: "midi-interval",
      refNote: midiToNote(task.rootMidi),
      targetNoteName: midiToNote(task.targetMidi),
      chosenNoteName: midiToNote(playedMidi)
    }
  });

  if (typeof renderMidiPlayPad === "function") renderMidiPlayPad(ex);

  if (exam.feedbackMode === "blind") {
    const keyEl = document.querySelector(`#solfegeKeyboardWrap [data-midi="${playedMidi}"]`);
    keyEl?.classList.add("key-exam-recorded");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = playedLbl;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(300);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap [data-midi]").forEach(el => {
    el.classList.remove("key-wrong", "key-correct", "key-exam-recorded");
  });
  const targetKeyEl = document.querySelector(`#solfegeKeyboardWrap [data-midi="${task.targetMidi}"]`);
  const playedKeyEl = document.querySelector(`#solfegeKeyboardWrap [data-midi="${playedMidi}"]`);

  if (isCorrect) {
    targetKeyEl?.classList.add("key-correct");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-correct");
      updateStageMascot("happy");
      document.getElementById("stageSubtext").textContent = tr("SAUBER GESPIELT!", "NICELY PLAYED!");
      document.getElementById("stageMainText").textContent = `${task.intervalName} ✓`;
      document.getElementById("stageFunctionText").textContent = `${rootLbl} → ${targetLbl}`;
    }
  } else {
    playedKeyEl?.classList.add("key-wrong");
    targetKeyEl?.classList.add("key-correct");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = res?.status === "wrong-octave"
        ? tr("RICHTIGER TON, ANDERE OKTAVE", "RIGHT NOTE, WRONG OCTAVE")
        : tr("NOCH NICHT GANZ", "NOT QUITE");
      document.getElementById("stageMainText").textContent = `${playedLbl} (${tr("Ziel", "Target")}: ${targetLbl})`;
      document.getElementById("stageFunctionText").textContent = `${task.intervalName} ${task.directionArrow} (${rootLbl} → ${targetLbl})`;
    }
  }
  showExamPostAnswerNextBar();
}

function handleExamMidiChordAnswer(ex, heldMidis, res) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.midiTask) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  state.exerciseSolved = true;
  ex.isSolved = true;

  const task = ex.midiTask;
  const sortedHeld = Array.isArray(heldMidis) ? [...heldMidis].sort((a, b) => a - b) : [];
  const isCorrect = Boolean(res?.ok);
  const formatHeld = options => sortedHeld.map(m => formatMidiPlayNote(m, options)).join(" · ") || "–";
  const targetDisplay = `${task.chordLabel} (${task.toneNamesDisplay})`;

  let detailNote = "";
  if (!isCorrect && res?.status === "wrong-bass") {
    detailNote = tf("Basston musste {bass} sein", "Bass note had to be {bass}", { bass: task.expectedBassName });
  }

  recordExamQuestionEntry({
    mode: "midi-chord",
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: sortedHeld.join(","),
    targetKey: (task.targetMidis || []).join(","),
    chosenLabel: formatHeld({ reveal: true }),
    targetLabel: targetDisplay,
    detailNote,
    audioSnapshot: {
      type: "midi-chord",
      targetNotes: (task.targetMidis || []).map(m => midiToNote(m)),
      chosenNotes: sortedHeld.map(m => midiToNote(m))
    }
  });

  if (typeof renderMidiPlayPad === "function") renderMidiPlayPad(ex);

  if (exam.feedbackMode === "blind") {
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = formatHeld();
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(320);
    return;
  }

  const targetPcSet = new Set((task.targetMidis || []).map(m => ((m % 12) + 12) % 12));
  document.querySelectorAll("#solfegeKeyboardWrap [data-midi]").forEach(el => {
    el.classList.remove("key-wrong", "key-correct", "is-selected");
    const m = parseInt(el.dataset.midi, 10);
    const pc = ((m % 12) + 12) % 12;
    if (sortedHeld.includes(m)) {
      el.classList.add(isCorrect || targetPcSet.has(pc) ? "key-correct" : "key-wrong");
    } else if (!isCorrect && (task.targetMidis || []).includes(m)) {
      el.classList.add("key-correct");
    }
  });

  if (document.getElementById("centralStageCard")) {
    if (isCorrect) {
      setCentralStageMode("stage-correct");
      updateStageMascot("happy");
      document.getElementById("stageSubtext").textContent = tr("SAUBER GESPIELT!", "NICELY PLAYED!");
      document.getElementById("stageMainText").textContent = `${task.chordLabel} ✓`;
      document.getElementById("stageFunctionText").textContent = task.toneNamesDisplay;
    } else {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = res?.status === "wrong-bass"
        ? tr("BASSTON PRÜFEN", "CHECK THE BASS NOTE")
        : tr("NOCH NICHT GANZ", "NOT QUITE");
      document.getElementById("stageMainText").textContent = task.chordLabel;
      document.getElementById("stageFunctionText").textContent = detailNote
        ? `${detailNote} • ${task.toneNamesDisplay}`
        : `${tr("Töne", "Notes")}: ${task.toneNamesDisplay}`;
    }
  }
  showExamPostAnswerNextBar();
}

function handleExamMidiScaleFinished(ex, runRes) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.midiTask) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  state.exerciseSolved = true;
  ex.isSolved = true;

  const task = ex.midiTask;
  const steps = Array.isArray(runRes?.steps) ? runRes.steps : [];
  const wrongSteps = Array.isArray(runRes?.wrongSteps) ? runRes.wrongSteps : [];
  const total = runRes?.total || task.scaleIntervals.length;
  const okCount = runRes?.correctCount || 0;
  const status = runRes?.status || "wrong";
  const score = Number.isFinite(Number(runRes?.score)) ? Number(runRes.score) : 0;
  if (Number.isFinite(runRes?.anchorMidi)) task.anchorMidi = runRes.anchorMidi; // Oktave der Auswertung auch für die Tasten

  const playedDisplay = steps
    .map(s => formatMidiPlayNote(s.playedMidi, { reveal: true }))
    .join(" – ");
  const targetDisplay = `${task.scaleTitle} (${task.scaleNoteNames.join(" – ")})`;
  const errorDetail = wrongSteps.length > 0
    ? wrongSteps.slice(0, 4).map(s => {
        const got = formatMidiPlayNote(s.playedMidi, { reveal: true });
        const exp = formatMidiPlayNote(s.expectedMidi, { reveal: true });
        return tf("Ton {n}: {got} statt {exp}", "Note {n}: {got} instead of {exp}", { n: s.stepNumber, got, exp });
      }).join(" · ")
    : "";

  recordExamQuestionEntry({
    mode: "midi-scale",
    status,
    score,
    chosenKey: steps.map(s => s.playedMidi).join(","),
    targetKey: (runRes?.expectedMidis || task.scaleMidis || []).join(","),
    chosenLabel: `${okCount}/${total} (${playedDisplay})`,
    targetLabel: targetDisplay,
    detailNote: errorDetail,
    audioSnapshot: {
      type: "midi-scale",
      targetNotes: (runRes?.expectedMidis || task.scaleMidis || []).map(m => midiToNote(m)),
      chosenNotes: steps.filter(s => Number.isFinite(s.playedMidi)).map(s => midiToNote(s.playedMidi))
    }
  });

  if (typeof renderMidiPlayPad === "function") renderMidiPlayPad(ex);
  if (typeof syncMidiPlayFallbackKeyboardMarks === "function") syncMidiPlayFallbackKeyboardMarks(ex);

  if (exam.feedbackMode === "blind") {
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("TONLEITER ERFASST", "SCALE RECORDED");
      document.getElementById("stageMainText").textContent = task.scaleTitle;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(340);
    return;
  }

  if (document.getElementById("centralStageCard")) {
    if (status === "correct") {
      setCentralStageMode("stage-correct");
      updateStageMascot("happy");
      document.getElementById("stageSubtext").textContent = tr("SAUBER GESPIELT!", "NICELY PLAYED!");
      document.getElementById("stageMainText").textContent = `${task.scaleTitle} ✓`;
      document.getElementById("stageFunctionText").textContent = task.scaleNoteNames.join(" – ");
    } else {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = tf("{ok}/{tot} TÖNE RICHTIG", "{ok}/{tot} NOTES CORRECT", {
        ok: okCount,
        tot: total
      });
      document.getElementById("stageMainText").textContent = task.scaleTitle;
      document.getElementById("stageFunctionText").textContent = errorDetail || task.scaleNoteNames.join(" – ");
    }
  }
  showExamPostAnswerNextBar();
}

function skipCurrentExamQuestion() {
  const exam = state?.exam;
  const ex = state?.currentExercise;
  if (!exam || !exam.active || exam.currentAnswered) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback();

  const curMode = ex?.type || exam.plan[exam.currentIdx] || "cadence";
  let targetLabel = "";
  let snapshot = null;

  if (curMode === "solfege" && ex?.targetItem) {
    targetLabel = getExamSolfegeLabel(ex, ex.targetItem);
    snapshot = {
      type: "solfege",
      rootMidi: HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      targetNoteName: ex.targetItem.noteName,
      targetSyllable: ex.targetItem.syllable,
      chosenNoteName: null,
      chosenSyllable: null
    };
  } else if (curMode === "melody" && ex?.melodySlots) {
    const isDictation = ex.melodyStyle === "dictation";
    targetLabel = ex.melodySlots.map(s => {
      const syl = getSolfegeDisplayLabel(s.syllable);
      return isDictation ? `${syl} (${getLocalizedMelodyRhythmValue(s.rhythmKey).short})` : syl;
    }).join(" – ");
    snapshot = {
      type: "melody",
      activeBpm: state.activeBpm || 90,
      melodyStyle: ex.melodyStyle || "rhythmic",
      melodyPulse: Boolean(state.settings.melodyPulse),
      beatsPerBar: ex.beatsPerBar || 4,
      totalMelodyBeats: ex.totalMelodyBeats || 8,
      targetSlots: ex.melodySlots.map(s => ({
        syllable: s.syllable,
        noteName: s.noteName,
        beatOffset: s.beatOffset,
        durationBeats: s.durationBeats,
        rhythmKey: s.rhythmKey,
        velocity: s.velocity
      })),
      chosenSlots: null
    };
  } else if (curMode === "rhythm-dictation" && ex?.rhythmSlots) {
    targetLabel = ex.rhythmSlots.map(s => s.cell.short).join(" • ");
    snapshot = {
      type: "rhythm-dictation",
      barBeats: ex.byBar ? ex.beatsPerBar : null,
      activeBpm: state.activeBpm || 90,
      targetCellKeys: ex.rhythmSlots.map(s => s.cellKey),
      chosenCellKeys: null
    };
  } else if (curMode === "rhythm-tap" && ex?.tapSlots) {
    const beatMs = 60000 / (state.activeBpm || 90);
    const exp = [];
    ex.tapSlots.forEach((slot, beatIdx) => {
      slot.cell.offsets.forEach(off => exp.push(Math.round((beatIdx + off) * beatMs)));
    });
    targetLabel = `${ex.meterKey} • ${ex.tapSlots.map(s => s.cell.short).join(" • ")}`;
    snapshot = {
      type: "rhythm-tap",
      activeBpm: state.activeBpm || 90,
      beatsPerBar: ex.beatsPerBar || 4,
      targetCellKeys: ex.tapSlots.map(s => s.cellKey),
      expectedOffsets: exp,
      tapsMs: null
    };
  } else if (isNotationSymbolsMode(curMode) && ex?.targetItem) {
    targetLabel = ex.targetItem.displayName;
    snapshot = {
      type: "notation-symbols",
      isVisualOnly: true,
      promptKind: ex.promptKind,
      svgKey: ex.svgKey || ex.targetItem.svgKey || null,
      flowScenarioId: ex.flowScenarioId || null,
      promptText: ex.promptKind === "meaning-to-symbol" ? (ex.promptQuestion || "") : (ex.promptTitle || "")
    };
  } else if (isNotationTheoryMode(curMode) && ex?.targetItem) {
    targetLabel = getExamChoiceDisplayText(curMode, ex.targetItem.key);
    snapshot = buildExamChoiceSnapshot(ex, null);
  } else if (ex?.isIntervalReading && ex.targetItem) {
    targetLabel = ex.targetItem.displayName;
    snapshot = getNotationPairSnapshot(ex);
  } else if (isNotationMode(curMode) && ex?.targetItem) {
    targetLabel = ex.targetItem.displayName;
    const sigId = normalizeNotationKeySigId(ex.targetItem.keySignatureId || ex.keySignatureId || "none");
    snapshot = {
      type: curMode,
      clefId: ex.targetItem.clefId,
      staffStep: ex.targetItem.staffStep,
      accidental: ex.targetItem.accidental,
      keySignatureId: sigId,
      shownAccidental: ex.targetItem.shownAccidental !== undefined ? ex.targetItem.shownAccidental : ex.targetItem.accidental,
      isChord: Boolean(ex.targetItem.isChord),
      chordTonesSpec: ex.targetItem.isChord && Array.isArray(ex.targetItem.chordTones)
        ? ex.targetItem.chordTones.map(t => ({
            step: t.staffStep,
            acc: t.accidental,
            shownAcc: t.shownAccidental !== undefined ? t.shownAccidental : t.accidental
          }))
        : undefined,
      targetNotes: ex.targetItem.isChord ? getNotationPlayNotes(ex.targetItem) : undefined,
      targetNoteName: ex.targetItem.noteName,
      chosenNoteName: null
    };
  } else if (isMidiPlayMode(curMode) && ex?.midiTask) {
    const task = ex.midiTask;
    if (curMode === "midi-interval") {
      const rootLbl = task.rootLabel || formatMidiNoteDisplay(task.rootMidi);
      const targetLbl = task.targetLabel || formatMidiNoteDisplay(task.targetMidi);
      targetLabel = `${task.intervalName} ${task.directionArrow} (${rootLbl} → ${targetLbl})`;
      snapshot = {
        type: "midi-interval",
        refNote: midiToNote(task.rootMidi),
        targetNoteName: midiToNote(task.targetMidi),
        chosenNoteName: null
      };
    } else if (curMode === "midi-chord") {
      targetLabel = `${task.chordLabel} (${task.toneNamesDisplay})`;
      snapshot = {
        type: "midi-chord",
        targetNotes: (task.targetMidis || []).map(m => midiToNote(m)),
        chosenNotes: null
      };
    } else if (curMode === "midi-scale") {
      targetLabel = `${task.scaleTitle} (${task.scaleNoteNames.join(" – ")})`;
      snapshot = {
        type: "midi-scale",
        targetNotes: (task.scaleMidis || []).map(m => midiToNote(m)),
        chosenNotes: null
      };
    }
  } else if (ex) {
    targetLabel = getExamChoiceDisplayText(curMode, ex.targetItem?.key);
    snapshot = buildExamChoiceSnapshot(ex, null);
  }

  recordExamQuestionEntry({
    mode: curMode,
    status: "skipped",
    score: 0,
    chosenKey: null,
    targetKey: ex?.targetItem?.key || null,
    chosenLabel: tr("Übersprungen", "Skipped"),
    targetLabel: targetLabel,
    audioSnapshot: snapshot
  });

  advanceExamQuestion();
}

function advanceExamQuestion() {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  clearExamTimers(exam);
  stopPlayback();

  if (exam.currentIdx + 1 >= exam.totalQuestions) {
    completeCategoryExam();
    return;
  }

  exam.currentIdx += 1;
  saveActiveExamSession();
  loadCurrentExamQuestion();
}

// Abbruch-Banner: Fokus beim Öffnen auf „Weiterprüfen“ (sichere Wahl), beim Schließen zurück zum Auslöser
let _examAbortReturnFocusEl = null;

function requestExamAbort() {
  if (!state?.exam?.active) return;
  const banner = document.getElementById("examAbortConfirmBanner");
  if (!banner) return;
  if (banner.classList.contains("hidden")) {
    const active = document.activeElement;
    _examAbortReturnFocusEl = active && active !== document.body && !banner.contains(active) ? active : null;
  }
  banner.classList.remove("hidden");
  document.getElementById("examContinueBtn")?.focus?.({ preventScroll: true });
}

function hideExamAbortBanner() {
  const banner = document.getElementById("examAbortConfirmBanner");
  const returnEl = _examAbortReturnFocusEl;
  _examAbortReturnFocusEl = null;
  if (!banner) return;
  const hadFocus = Boolean(document.activeElement && banner.contains(document.activeElement));
  banner.classList.add("hidden");
  // Nur zurückgeben, wenn der Fokus im Banner lag – sonst niemandem den Fokus wegnehmen
  if (!hadFocus) return;
  const canReturn = returnEl && returnEl.isConnected && !returnEl.disabled
    && !returnEl.closest?.(".hidden, .modal-hidden, [inert]");
  const target = canReturn ? returnEl : document.getElementById("examAbortBtn");
  target?.focus?.({ preventScroll: true });
}

function cancelExamAbort() {
  hideExamAbortBanner();
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(true);
}

function abortCategoryExam() {
  if (!state?.exam?.active) return;
  const cat = state.exam.categoryKey || state.examSetupCategory || "interval";
  const returnPathId = state.exam.returnPathId;
  stopPlayback();
  cleanupActiveExamState({ restoreSettings: true });
  if (returnPathId) {
    state.learningPathViewId = returnPathId;
    switchView("path-detail", { skipHistoryPush: true });
  } else {
    openExamSetupPage(cat, { skipHistoryPush: true, preserveReturnCategory: true });
  }
}

function completeCategoryExam() {
  const exam = state?.exam;
  if (!exam || !exam.active) return;

  clearExamTimers(exam);
  stopPlayback();

  const totalQuestions = Math.max(1, exam.questions.length || exam.totalQuestions);
  const earnedScore = Math.round(exam.questions.reduce((sum, q) => sum + (Number(q.score) || 0), 0) * 100) / 100;
  const percent = Math.max(0, Math.min(100, Math.round((earnedScore / totalQuestions) * 100)));
  const correctCount = exam.questions.filter(q => q.status === "correct").length;
  const partialCount = exam.questions.filter(q => q.status === "partial").length;
  const wrongCount = exam.questions.filter(q => q.status === "wrong" || q.status === "skipped").length;
  const durationSec = Math.max(1, Math.round((Date.now() - (exam.startedWallMs || Date.now())) / 1000));

  const byMode = new Map();
  exam.questions.forEach(q => {
    if (!byMode.has(q.mode)) {
      byMode.set(q.mode, { mode: q.mode, total: 0, earned: 0, correct: 0 });
    }
    const row = byMode.get(q.mode);
    row.total += 1;
    row.earned = Math.round((row.earned + (Number(q.score) || 0)) * 100) / 100;
    if (q.status === "correct") row.correct += 1;
  });

  const prevBest = getCategoryBestExamPercent(exam.categoryKey, exam.levelId);
  const isNewBest = prevBest !== null && percent > prevBest;

  const entry = sanitizeExamHistoryEntry({
    id: `exam_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    categoryKey: exam.categoryKey,
    levelId: exam.levelId,
    levelNumber: exam.levelNumber,
    totalQuestions: totalQuestions,
    earnedScore: earnedScore,
    correctCount: correctCount,
    partialCount: partialCount,
    wrongCount: wrongCount,
    percent: percent,
    durationSec: durationSec,
    feedbackMode: exam.feedbackMode,
    maxReplays: exam.maxReplays,
    realExam: exam.realExam,
    completedAt: Date.now(),
    moduleBreakdown: Array.from(byMode.values()),
    reviewItems: exam.questions
  });

  let refreshPassed = false;
  if (entry) {
    if (!Array.isArray(state.profile.examHistory)) state.profile.examHistory = [];
    state.profile.examHistory.unshift(entry);
    state.profile.examHistory = state.profile.examHistory.slice(0, 25);
    refreshPassed = recordExamRefreshResult(exam.categoryKey, exam.levelId, percent);
    saveUserProfile(state.profile);
  }
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({
      type: "exam-completed",
      categoryKey: exam.categoryKey,
      levelId: exam.levelId,
      questionCount: exam.questions.filter(q => q.status !== "skipped").length, // für den Übe-Kalender
      percent,
      feedbackMode: exam.feedbackMode,
      maxReplays: exam.maxReplays
    });
  }

  cleanupActiveExamState({ restoreSettings: true });
  if (exam.returnPathId) state.learningPathViewId = exam.returnPathId;
  openExamResultView(entry?.id || null, {
    entryObj: entry,
    isNewBest: isNewBest,
    refreshPassed,
    returnView: exam.returnPathId ? "path-detail" : "exam-setup"
  });
}
