// „Nur hören“: Aufgaben laufen von selbst weiter, mit Denkpause und hörbarer Lösung
"use strict";

const LISTEN_ONLY_REVEAL_DELAY_MS = 2000;
const LISTEN_ONLY_POST_REVEAL_MS = 1350;
const LISTEN_ONLY_MULTI_POST_REVEAL_MS = 1800;
const LISTEN_ONLY_SOUND_REST_MS = 1000;      // Stille nach der hörbaren Lösung: So klingt die nächste Aufgabe auch ohne Blick aufs Display wie ein neuer Anfang
const LISTEN_ONLY_EQ_FLAT_MS = 2400;
const LISTEN_ONLY_EQ_BOOST_MS = 2800;
const LISTEN_ONLY_PROD_REVEAL_DELAY_MS = 2500;
const LISTEN_ONLY_PROD_POST_REVEAL_MS = 2200;
const LISTEN_ONLY_NOTATION_KEY_REVEAL_DELAY_MS = 950;
const LISTEN_ONLY_NOTATION_ADVANCE_DELAY_MS = 1150;
const LISTEN_ONLY_LOOP_MODE_EXCLUSIONS = new Set(["melody", "rhythm-dictation", "rhythm-tap"]);

function cancelListenOnlyTimers() {
  if (!state.listenOnly) return;
  state.listenOnly.token += 1;
  if (state.listenOnly.timerId !== null) {
    clearTimeout(state.listenOnly.timerId);
    state.listenOnly.timerId = null;
  }
  state.listenOnly.phase = "idle";
  // Nur die Summ-Pause-Anzeige des Nur-Hören-Modus aufräumen (die normale läuft über humPauseTimer)
  if (!humPauseTimer) cancelHumPause();
}

// „Nur Hören“ braucht eine Aufgabe mit fertiger Antwort zum Vorspielen; geführte Abläufe haben ihren eigenen Takt
const LISTEN_ONLY_UNAVAILABLE_MODES = new Set(["voice-listening", "notation-two-voice", "cadence-dictation", "jazz-progressions", "jazz-phrases", "melody-chords", "tab-ear", "tab-symbols", "tab-chords", "tab-place", "tab-dictation"]);

function isListenOnlyUnavailable(ex = state.currentExercise) {
  return Boolean(state.exam?.active || state.dailyRound?.active || state.practiceMix?.active
    || ex?.isNotationEntry || ex?.isRhythmEntry || ex?.isMelodyDictation || ex?.isCadenceDictation
    || LISTEN_ONLY_UNAVAILABLE_MODES.has(ex?.type) || isAuralMode(ex?.type) || isNotationSymbolsMode(ex?.type)
    || isSingMatchMode(ex?.type) || isMidiPlayMode(ex?.type));
}

function syncListenOnlyUI() {
  const btn = document.getElementById("listenOnlyBtn");
  const lbl = document.getElementById("listenOnlyBtnLabel");
  const active = Boolean(state.listenOnly?.active);
  if (syncNotationPaceVisibility() && typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(true);
  if (btn) {
    btn.classList.toggle("hidden", isListenOnlyUnavailable());
    btn.classList.toggle("btn-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.title = active
      ? tr("Nur-Hören-Modus läuft (Tippen zum Beenden)", "Listen-Only Mode active (tap to stop)")
      : tr("Nur-Hören-Modus ein-/ausschalten", "Toggle Listen-Only Mode");
  }
  if (lbl) {
    lbl.textContent = tr("Nur hören", "Listen Only");
  }
  syncAnswerSoundToggleUI();
  updatePlayButtonUI(state.isPlaying);
}

function scheduleListenOnlyStep(fn, delayMs, expectedToken) {
  if (!state.listenOnly) return;
  if (state.listenOnly.timerId !== null) {
    clearTimeout(state.listenOnly.timerId);
    state.listenOnly.timerId = null;
  }
  state.listenOnly.timerId = setTimeout(() => {
    state.listenOnly.timerId = null;
    if (!state.listenOnly?.active || state.listenOnly.token !== expectedToken || state.currentView !== "exercise") {
      return;
    }
    fn(expectedToken);
  }, Math.max(0, Math.round(delayMs)));
}

function scheduleNextListenOnlyExercise(delayMs, token) {
  scheduleListenOnlyStep(() => {
    generateExercise();
    startListenOnlyCycle();
  }, delayMs, token);
}

/** Melodie, Diktat und Nachklopfen: Die Lösung klingt nach, dann kommt die nächste Aufgabe (Tipp auf die Bühne überspringt) */
function finishListenOnlyReveal(ex, token) {
  const advance = () => {
    if (!state.listenOnly?.active || state.listenOnly.token !== token || state.currentExercise !== ex) return;
    generateExercise();
    startListenOnlyCycle();
  };
  const echo = prepareSuccessEcho(ex);
  const echoMs = echo ? playSuccessEcho(ex, echo, advance) + LISTEN_ONLY_SOUND_REST_MS : 0;
  scheduleListenOnlyStep(advance, Math.max(LISTEN_ONLY_MULTI_POST_REVEAL_MS, echoMs), token);
}

function revealMelodyListenOnly(ex, token) {
  state.listenOnly.phase = "reveal";
  state.melodyCompleted = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-wrong", "key-correct", "key-pending-pair");
  });

  const slots = ex.melodySlots || [];
  const tot = slots.length || 4;

  slots.forEach((slot, idx) => {
    slot.pitchSolved = true;
    slot.rhythmSolved = true;
    slot.solved = true;
    syncMelodySlotCardUI(ex, idx);
    document.getElementById(`barCard_${idx}`)?.classList.add("tile-selected-pulse");
    const keyEl = document.getElementById(`solfegeKey_${slot.midi}`) ||
      document.getElementById(`solfegeKey_${slot.playedMidi}`) ||
      document.querySelector(`#solfegeKeyboardWrap [data-syllable="${slot.syllable}"]`);
    keyEl?.classList.add("key-correct");
  });

  syncMelodyHeaderAndPromptUI(ex);
  if (ex.melodyStyle === "dictation") {
    renderMelodyRhythmPicker(ex);
  }

  setCentralStageMode("stage-playing");
  updateStageMascot("happy");
  document.getElementById("stageSubtext").textContent = tf("MELODIE GELÖST! ({tot}/{tot})", "MELODY SOLVED! ({tot}/{tot})", { tot });
  document.getElementById("stageMainText").textContent = getSolvedMelodyLabel(slots);
  document.getElementById("stageFunctionText").textContent = tr("Nächste Aufgabe wird geladen…", "Loading next exercise…");
  updatePlayButtonUI(false);

  finishListenOnlyReveal(ex, token);
}

function revealRhythmDictationListenOnly(ex, token) {
  state.listenOnly.phase = "reveal";
  state.rhythmDictationCompleted = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;

  document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
    el.classList.remove("btn-wrong", "btn-correct");
  });

  ex.rhythmSlots.forEach((slot, idx) => {
    slot.solved = true;
    const card = document.getElementById(`barCard_${idx}`);
    if (card) {
      card.className = "bar-card melody-slot-solved rhythm-slot-clickable tile-selected-pulse";
      const romanEl = card.querySelector(".bar-roman");
      const lblEl = card.querySelector(".bar-label");
      if (romanEl) romanEl.innerHTML = getRhythmCellSVG(slot.cellKey, 40, 22);
      if (lblEl) lblEl.textContent = `✓ ${slot.cell.short}`;
    }
    const matchingChoice = Array.from(document.querySelectorAll("#degreeButtonsGrid .degree-btn"))
      .find(el => el.dataset.choice === slot.cellKey);
    matchingChoice?.classList.add("btn-correct");
  });

  updateRhythmDictationPrompt(ex, true);

  setCentralStageMode("stage-playing");
  updateStageMascot("happy");
  document.getElementById("stageSubtext").textContent = ex.byBar ? `${getRhythmBarLevelLabel(ex.level)} ✓` : tr("RHYTHMUS GELÖST! (4/4)", "RHYTHM SOLVED! (4/4)");
  document.getElementById("stageMainText").textContent = ex.rhythmSlots.map(s => s.cell.short).join(" • ");
  document.getElementById("stageFunctionText").textContent = tr("Nächste Aufgabe wird geladen…", "Loading next exercise…");
  updatePlayButtonUI(false);

  finishListenOnlyReveal(ex, token);
}

function revealRhythmTapListenOnly(ex, token) {
  state.listenOnly.phase = "reveal";
  ex.tapEvaluated = true;
  ex.isSolved = true;
  state.exerciseSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;

  const padBtn = document.getElementById("rhythmTapPadBtn");
  padBtn?.classList.remove("is-counting", "is-ready", "is-hit");
  const padTitle = document.getElementById("rhythmPadTitle");
  const padSub = document.getElementById("rhythmPadSub");
  if (padTitle) padTitle.textContent = tr("Rhythmus-Muster ✓", "Rhythm Pattern ✓");
  if (padSub) padSub.textContent = tr("Nächste Runde startet gleich…", "Next round starting soon…");

  for (let i = 0; i < ex.beatsPerBar; i++) {
    const card = document.getElementById(`barCard_${i}`);
    if (!card) continue;
    card.classList.remove("bar-active", "rhythm-blind", "melody-slot-pending", "rhythm-tap-exact", "rhythm-tap-close", "rhythm-tap-missed");
    card.classList.add("rhythm-tap-exact");
    const lbl = card.querySelector(".bar-label");
    if (lbl && ex.tapSlots[i]?.cell) {
      lbl.textContent = `✓ ${ex.tapSlots[i].cell.short}`;
    }
  }

  const badge = document.getElementById("targetBarBadge");
  if (badge) badge.textContent = tr("Muster gezeigt ✓", "Pattern shown ✓");

  if (document.getElementById("centralStageCard")) {
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("MUSTER • NUR HÖREN", "PATTERN • LISTEN ONLY");
    document.getElementById("stageMainText").textContent = ex.tapSlots.map(s => s.cell.short).join(" • ");
    document.getElementById("stageFunctionText").textContent = tr("Nächste Aufgabe wird geladen…", "Loading next exercise…");
  }
  updatePlayButtonUI(false);

  finishListenOnlyReveal(ex, token);
}

function revealListenOnlyAnswer(token) {
  const ex = state.currentExercise;
  if (!ex || !state.listenOnly?.active || state.listenOnly.token !== token || state.currentView !== "exercise") {
    return;
  }
  if (isCurrentExerciseSolved(ex)) {
    const postRevealMs = (ex.type === "prod-eq-noise" || ex.type === "prod-tone")
      ? LISTEN_ONLY_PROD_POST_REVEAL_MS
      : LISTEN_ONLY_POST_REVEAL_MS;
    scheduleNextListenOnlyExercise(postRevealMs, token);
    return;
  }

  if (ex.type === "solfege") {
    const target = ex.targetItem;
    const keyBtn = document.getElementById(`solfegeKey_${target.midi}`) ||
      document.querySelector(`#solfegeKeyboardWrap [data-syllable="${target.syllable}"]`);
    handleSolfegeKeyClick({ midi: target.midi, syllable: target.syllable }, keyBtn, { fromListenOnly: true });
    return;
  }

  if (ex.type === "melody") {
    revealMelodyListenOnly(ex, token);
    return;
  }

  if (ex.type === "rhythm-dictation") {
    revealRhythmDictationListenOnly(ex, token);
    return;
  }

  if (ex.type === "rhythm-tap") {
    revealRhythmTapListenOnly(ex, token);
    return;
  }

  if (isNotationStaffMode(ex.type)) {
    revealNotationListenOnly(ex, token);
    return;
  }

  if (ex.type === "prod-soundstage") {
    ex.solved = true;
    ex.soloRevealActive = true;
    if (typeof updateSoundstageStageHeader === "function") updateSoundstageStageHeader(ex, "solved");
    if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
    if (typeof renderSoundstageAnswerUI === "function") renderSoundstageAnswerUI(ex);
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    if (typeof playSoundstageExercise === "function") {
      state.isPlaying = true;
      updatePlayButtonUI(true);
      audioEngine.playSoundstageMix(ex.arrangement, {
        soloTrackId: ex.targetInstrumentId,
        onEnded: () => {
          state.isPlaying = false;
          updatePlayButtonUI(false);
          if (state.listenOnly?.active && state.listenOnly.token === token) {
            scheduleListenOnlyStep(() => {
              if (!state.listenOnly?.active || state.listenOnly.token !== token) return;
              generateExercise();
              startListenOnlyCycle();
            }, 900, token);
          }
        }
      });
    }
    return;
  }

  if (typeof isStudioBandMode === "function" && isStudioBandMode(ex.type)) {
    ex.solved = true;
    ex.studioBypassed = false;
    ex.studioCompareMode = "mix";
    const renderStageFn = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "render") : null;
    const renderAnswerFn = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "renderAnswer") : null;
    if (typeof renderStageFn === "function") renderStageFn({ ex, phase: "solved" });
    if (typeof renderAnswerFn === "function") renderAnswerFn({ ex });
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    if (state.listenOnly?.active && state.listenOnly.token === token) {
      scheduleListenOnlyStep(() => {
        if (!state.listenOnly?.active || state.listenOnly.token !== token) return;
        generateExercise();
        startListenOnlyCycle();
      }, 2100, token);
    }
    return;
  }

  const targetKey = ex.targetItem?.key;
  const targetBtn = Array.from(document.querySelectorAll("#degreeButtonsGrid .degree-btn"))
    .find(el => el.dataset.choice === targetKey) || null;
  handleAnswer(targetKey, targetBtn, { fromListenOnly: true });
}

/** Summ-Pause im Nur-Hören-Modus: gleiche Bedingungen wie in der normalen Übung (außer Prüfung). */
function shouldRunListenOnlyHumPause(ex) {
  return Boolean(ex && state.profile?.singAlongPause && isSingAlongTipsEnabled()
    && isSingAlongExerciseType(ex.type) && !state.exam?.active);
}

function handleListenOnlyPromptEnded(expectedEx) {
  if (!state.listenOnly?.active || state.currentView !== "exercise") return;
  if (!expectedEx || state.currentExercise !== expectedEx) return;
  if (state.listenOnly.phase !== "playing") return;

  const token = state.listenOnly.token;
  state.listenOnly.phase = "think";

  if (shouldRunListenOnlyHumPause(expectedEx) && !isCurrentExerciseSolved(expectedEx)
      && renderHumPauseStage(expectedEx, tr("NUR HÖREN • SUMM-PAUSE", "LISTEN ONLY • HUM PAUSE"))) {
    scheduleListenOnlyStep(() => {
      cancelHumPause();
      if (state.currentExercise !== expectedEx) return;
      revealListenOnlyAnswer(token);
    }, Math.max(HUM_PAUSE_MS, LISTEN_ONLY_REVEAL_DELAY_MS), token);
    return;
  }

  if (document.getElementById("centralStageCard") && !isCurrentExerciseSolved(expectedEx)) {
    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = tr("NUR HÖREN • DENKPAUSE", "LISTEN ONLY • THINK");
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent =
      expectedEx.type === "prod-eq-noise"
        ? tr("EQ-Boost läuft – Auflösung folgt gleich…", "EQ boost playing — showing answer shortly…")
        : tr("Lösung wird gleich angezeigt…", "Showing answer shortly…");
  }

  const revealDelayMs = (expectedEx.type === "prod-eq-noise" || expectedEx.type === "prod-tone")
    ? LISTEN_ONLY_PROD_REVEAL_DELAY_MS
    : LISTEN_ONLY_REVEAL_DELAY_MS;
  scheduleListenOnlyStep(() => {
    if (state.currentExercise !== expectedEx) return;
    revealListenOnlyAnswer(token);
  }, revealDelayMs, token);
}

async function startListenOnlyCycle() {
  if (!state.listenOnly?.active || state.currentView !== "exercise") return;
  if (finishPathAfterListeningIfDue()) return;
  cancelListenOnlyTimers();
  const token = state.listenOnly.token;
  state.listenOnly.phase = "playing";

  if (isCurrentExerciseSolved()) {
    generateExercise();
  } else {
    clearTransientExerciseWrongMarks();
    syncListenOnlyUI();
  }

  const targetEx = state.currentExercise;
  if (isPhraseListeningMode(targetEx?.type) || startsExerciseSilently(targetEx?.type)) {
    prepareAudioNonBlocking();
    if (!state.listenOnly?.active || state.listenOnly.token !== token || state.currentView !== "exercise" || state.currentExercise !== targetEx) return;
  } else if (!(await ensureAudioReadyFor({
    exercise: targetEx,
    trackGen: false,
    guard: () => Boolean(state.listenOnly?.active && state.listenOnly.token === token)
  }))) {
    return;
  }

  await playSequence();
}

function setListenOnlyMode(enabled, options = {}) {
  const nextActive = Boolean(enabled && !state.currentExercise?.isNotationEntry);
  if (!state.listenOnly) {
    state.listenOnly = { active: false, token: 0, timerId: null, phase: "idle" };
  }
  if (nextActive === state.listenOnly.active && !options.restart) {
    syncListenOnlyUI();
    return;
  }

  cancelListenOnlyTimers();
  state.pathAfterListening = null;

  if (!nextActive || state.currentView !== "exercise") {
    state.listenOnly.active = false;
    keepScreenAwake("listen-only", false);
    clearTransientExerciseWrongMarks();
    document.getElementById("inlineNotationPacePopover")?.classList.add("hidden");
    document.getElementById("moduleNotationPaceBtn")?.classList.remove("chip-open");
    syncListenOnlyUI();
    if (!options.keepPlayback) {
      stopPlayback();
    }
    return;
  }

  if (nextActive && typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) {
    stopExerciseTutorial({ keepPlayback: true });
  }
  state.listenOnly.active = true;
  keepScreenAwake("listen-only", true);
  if (isNotationMode(state.currentExercise?.type)) {
    syncNotationPaceUI();
    document.getElementById("inlineNotationKeyPopover")?.classList.add("hidden");
    document.getElementById("moduleNotationKeyBtn")?.classList.remove("chip-open");
  }
  if (state.settings.loop && !LISTEN_ONLY_LOOP_MODE_EXCLUSIONS.has(state.settings.mode)) {
    state.settings.loop = false;
    document.getElementById("loopToggleBtn")?.classList.remove("btn-active");
  }
  syncListenOnlyUI();
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "listen-only" });
  }
  startListenOnlyCycle();
}
