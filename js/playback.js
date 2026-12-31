/**
 * Lauscher • Antwort-Auswertung (handleAnswer), Rhythmus-Tap, Nur-Hören & Audio-Wiedergabe (playSequence)
 */

"use strict";

function handleAnswer(selectedKey, btnElement, options = {}) {
  const ex = state.currentExercise;
  if (!ex) return;
  const capturedInputPoint = resolveInputPointFromOptions(options);

  const registeredEvaluate = getExerciseModeHandler(ex.type, "evaluate");
  if (typeof registeredEvaluate === "function") {
    return registeredEvaluate(ex, selectedKey, btnElement, { ...options, inputPoint: capturedInputPoint });
  }

  return handleDefaultAnswer(ex, selectedKey, btnElement, options, capturedInputPoint);
}

function formatCorrectStageRevealText(ex, successEcho) {
  const hintRevealDesc = (typeof formatExerciseHintRevealDescription === "function")
    ? formatExerciseHintRevealDescription(ex)
    : "";
  const intervalRevealDesc = !hintRevealDesc && (typeof formatIntervalRevealDescription === "function")
    ? formatIntervalRevealDescription(ex)
    : "";
  const revealText = ex.type === "notation-meter"
    ? notationMeterExplanation(ex.targetItem.key)
    : hintRevealDesc || intervalRevealDesc || ex.targetItem.label;
  // Heimat-Tonart der klingenden Antwort nur, wo sonst bloß der Name stünde (die Abstandshilfe hat ihren eigenen Text)
  return (revealText === ex.targetItem.label && successEcho?.caption) || revealText;
}

function revealCorrectExerciseBarCards(ex) {
  if (Array.isArray(ex.hiddenIndices)) {
    revealCadenceEndingBars(ex);
    return;
  }
  const revealAllNonRef = ex.type === "rhythm-meter" ||
    (ex.type === "rhythm-groove" && ex.grooveKind === "style");
  const useBarShort = ex.type === "chord-inversions" || ex.type === "chord-type-inversion";
  ex.bars.forEach((bar, i) => {
    if (i === ex.targetIndex || (revealAllNonRef && bar.key !== "ref")) {
      const card = document.getElementById(`barCard_${i}`);
      if (card) {
        card.querySelector(".bar-roman").textContent = ex.targetItem.displayMain || ex.targetItem.roman || ex.targetItem.symbol;
        card.querySelector(".bar-label").textContent = useBarShort ? (bar.short || ex.targetItem.short) : ex.targetItem.short;
        card.classList.remove("bar-target");
        card.classList.add("bar-active");
      }
    }
  });
}

function getListenOnlyPostRevealMs(ex) {
  if (ex.type === "notation-meter") return NOTATION_METER_REVEAL_MS;
  if (ex.type === "prod-eq-noise" || ex.type === "prod-tone") return LISTEN_ONLY_PROD_POST_REVEAL_MS;
  return LISTEN_ONLY_POST_REVEAL_MS;
}

function runAudioRevealOrAdvance(revealPlaybackId, startAudioRevealFn, onFallbackAdvance) {
  if (audioEngine.isInitialized) {
    startAudioRevealFn();
    return;
  }
  ensureAudioReady().then(() => {
    if (audioEngine.playbackId !== revealPlaybackId || state.currentView !== "exercise") return;
    if (audioEngine.isInitialized) {
      startAudioRevealFn();
    } else {
      onFallbackAdvance();
    }
  }).catch(() => {
    if (audioEngine.playbackId === revealPlaybackId) {
      onFallbackAdvance();
    }
  });
}

function playBlockChordRevealArpeggio(chordNotes, showedIntervalVisual, scheduleSimpleRevealAdvance, advanceToNextExercise) {
  const { stepMs, noteDurSec, lastNoteDurSec, nextExerciseDelayMs } = getChordArpeggioTiming(
    chordNotes.length,
    state.activeBpm
  );
  const arpeggioPlaybackId = audioEngine.playbackId;
  runAudioRevealOrAdvance(
    arpeggioPlaybackId,
    () => {
      if (!audioEngine.isInitialized || audioEngine.playbackId !== arpeggioPlaybackId) return;
      const baseArpTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      const arpLookaheadMs = 85;
      chordNotes.forEach((note, idx) => {
        const isLast = idx === chordNotes.length - 1;
        const remainingSec = (chordNotes.length - 1 - idx) * (stepMs / 1000);
        const bloomDur = Math.min(1.85, Math.max(isLast ? lastNoteDurSec : noteDurSec, remainingSec + Math.max(0.45, lastNoteDurSec * 0.85)));
        const delayMs = idx * stepMs;
        const targetAudioTime = baseArpTime + delayMs / 1000;
        const audioTimerDelayMs = Math.max(0, delayMs - arpLookaheadMs);
        if (audioTimerDelayMs === 0) {
          audioEngine.playStep([note], bloomDur, null, "interval", { atTime: targetAudioTime, legato: false });
        } else {
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== arpeggioPlaybackId || state.currentView !== "exercise") return;
            audioEngine.playStep([note], bloomDur, null, "interval", { atTime: targetAudioTime, legato: false });
          }, audioTimerDelayMs);
        }
      });
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== arpeggioPlaybackId) return;
        advanceToNextExercise();
      }, holdForStageMoment(Math.max(nextExerciseDelayMs, showedIntervalVisual ? 1750 : 0), advanceToNextExercise));
    },
    () => scheduleSimpleRevealAdvance(arpeggioPlaybackId, showedIntervalVisual ? 1750 : 1050)
  );
}

function playArpeggioChordRevealBlock(arpBlockNotes, showedIntervalVisual, scheduleSimpleRevealAdvance) {
  const confirmPlaybackId = audioEngine.playbackId;
  const blockDurSec = Math.max(0.85, Math.min(1.4, (60 / (state.activeBpm || 90)) * 1.4));
  runAudioRevealOrAdvance(
    confirmPlaybackId,
    () => {
      if (!audioEngine.isInitialized || audioEngine.playbackId !== confirmPlaybackId) return;
      audioEngine.playStep(arpBlockNotes, blockDurSec, null, "cadence");
      scheduleSimpleRevealAdvance(confirmPlaybackId, showedIntervalVisual ? 1750 : 1150);
    },
    () => scheduleSimpleRevealAdvance(confirmPlaybackId, 1050)
  );
}

function scheduleCorrectAnswerReveal(ex, { isListenOnly, listenOnlyToken, successEcho, showedIntervalVisual, answerDelayMs, advanceToNextExercise }) {
  const listenOnlyPostRevealMs = getListenOnlyPostRevealMs(ex);
  const scheduleSimpleRevealAdvance = (delayPlaybackId, delayMs = 1050) => {
    if (isListenOnly) {
      scheduleListenOnlyStep(advanceToNextExercise, listenOnlyPostRevealMs, listenOnlyToken);
    } else {
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== delayPlaybackId) return;
        advanceToNextExercise();
      }, holdForStageMoment(delayMs, advanceToNextExercise));
    }
  };

  if (successEcho) {
    const echoMs = playSuccessEcho(ex, successEcho, advanceToNextExercise);
    if (isListenOnly) {
      scheduleListenOnlyStep(advanceToNextExercise, Math.max(listenOnlyPostRevealMs, echoMs + LISTEN_ONLY_SOUND_REST_MS), listenOnlyToken);
      return;
    }
    scheduleSimpleRevealAdvance(audioEngine.playbackId, Math.max(showedIntervalVisual ? 1850 : answerDelayMs, echoMs));
    return;
  }
  if (ex.type === "notation-key-id" && !isListenOnly && shouldPlayCorrectAnswerAudio()) {
    prepareAudioNonBlocking();
    scheduleSimpleRevealAdvance(audioEngine.playbackId, playNotationTheoryExample(ex));
    return;
  }
  const chordNotes = isBlockChordMode(ex.type) && Array.isArray(ex.targetItem?.notes) ? ex.targetItem.notes : null;
  if (chordNotes && chordNotes.length > 0) {
    playBlockChordRevealArpeggio(chordNotes, showedIntervalVisual, scheduleSimpleRevealAdvance, advanceToNextExercise);
    return;
  }
  const arpBlockNotes = isChordArpeggioMode(ex.type) && Array.isArray(ex.targetItem?.notes) ? ex.targetItem.notes : null;
  if (arpBlockNotes && arpBlockNotes.length > 0) {
    playArpeggioChordRevealBlock(arpBlockNotes, showedIntervalVisual, scheduleSimpleRevealAdvance);
    return;
  }
  if (ex.type === "intonation" && !isListenOnly && ex.cents && typeof playIntonationCleanReveal === "function") {
    // Intonation: nach zu tief/zu hoch einmal die saubere Version zum Vergleich
    const cleanPlaybackId = audioEngine.playbackId;
    runAudioRevealOrAdvance(
      cleanPlaybackId,
      () => {
        if (!audioEngine.isInitialized || audioEngine.playbackId !== cleanPlaybackId) return;
        const revealMs = playIntonationCleanReveal(ex);
        scheduleSimpleRevealAdvance(cleanPlaybackId, Math.max(1050, revealMs + 350));
      },
      () => scheduleSimpleRevealAdvance(cleanPlaybackId, 1050)
    );
    return;
  }
  if (isListenOnly) {
    // Übungen ohne klingende Antwort können die Lösung auf ihre Art hören lassen
    const reveal = shouldPlayCorrectAnswerAudio() ? getExerciseModeHandler(ex.type, "listenOnlyReveal") : null;
    const revealMs = reveal?.(ex) || 0;
    scheduleListenOnlyStep(advanceToNextExercise, revealMs ? Math.max(listenOnlyPostRevealMs, revealMs + LISTEN_ONLY_SOUND_REST_MS) : listenOnlyPostRevealMs, listenOnlyToken);
    return;
  }
  const defaultDelayMs = ex.type === "notation-meter"
    ? NOTATION_METER_REVEAL_MS
    : (showedIntervalVisual ? 1850 : answerDelayMs);
  scheduleSimpleRevealAdvance(audioEngine.playbackId, defaultDelayMs);
}

function formatWrongAnswerStageFunctionText(ex, selectedKey, comboWrongRes) {
  if (comboWrongRes) return getChordComboWrongStageText(comboWrongRes);
  if (ex.type === "notation-meter") return notationMeterWrongText(selectedKey);
  if (ex.type.startsWith("rhythm-")) {
    return tr("Hör dir beide Rhythmen direkt nacheinander an:", "Hear both rhythms back-to-back:");
  }
  if (ex.type.startsWith("prod-")) {
    return tr("Vergleiche deine Wahl direkt mit der Ziel-Frequenz:", "Compare your pick directly with the target frequency:");
  }
  if (ex.type.startsWith("modes-")) {
    return tr("Vergleiche beide Modi über demselben Grundton:", "Compare both modes over the same root:");
  }
  return tr("Hör dir beide Klänge direkt nacheinander an:", "Hear both sounds back-to-back:");
}

function handleDefaultCorrectAnswer(ex, selectedKey, btnElement, { isListenOnly, listenOnlyToken, capturedInputPoint, answerDelayMs }) {
  ex.isSolved = true;
  state.exerciseSolved = true;
  if (isListenOnly) {
    state.listenOnly.phase = "reveal";
  }
  // Wenn Auto-Weiter, Loop oder Nur-Hören aktiv ist, nach richtiger Antwort automatisch nächste Abfrage starten
  const shouldAutoContinue = isListenOnly || state.settings.autoNextAfterCorrect || state.settings.loop;
  // Lädt der Klang der Aufgabe noch, darf er nach der Antwort nicht verspätet starten (er bräche das Weiterschalten ab)
  ++_playRequestGen;
  audioEngine.stopPlayback();
  markWrongCompareSide(null);
  state.isPlaying = false;
  updatePlayButtonUI(false);

  btnElement?.classList.add("btn-correct");
  if (ex.type === "chord-type-inversion" && typeof markChordComboAnswerTiles === "function") {
    markChordComboAnswerTiles(ex, selectedKey);
  }
  const streakRes = isListenOnly
    ? { count: state.streakState?.count || 0, isMilestone: false }
    : recordExerciseStreakSuccess(ex);
  // Beim Tagesabschluss genügt neben dem Meilenstein der Serienzähler in der Kopfzeile.
  if (streakRes.isMilestone && shouldOfferPathDayEnd() && !document.getElementById("appToast").classList.contains("hidden")) {
    document.getElementById("stageStreakNotice").classList.add("hidden");
  }
  setCentralStageMode("stage-playing");
  updateStageMascot("happy");
  if (!isListenOnly) {
    triggerCelebrationFeedback(btnElement, { isMilestone: streakRes.isMilestone, inputPoint: capturedInputPoint });
  }
  document.getElementById("stageSubtext").textContent = getPersonalizedCorrectStageSubtext(tr("RICHTIG!", "CORRECT!"));
  const firstStepSolved = getFirstStepText(ex, "solved");
  document.getElementById("stageMainText").textContent = firstStepSolved ? ex.targetItem.short : ex.targetItem.roman || ex.targetItem.symbol;
  const successEcho = prepareSuccessEcho(ex, isListenOnly ? 0 : streakRes.count);
  document.getElementById("stageFunctionText").textContent = firstStepSolved ?? formatCorrectStageRevealText(ex, successEcho);
  const showedIntervalVisual = (typeof renderStageIntervalVisual === "function" && renderStageIntervalVisual(ex, { mode: "reveal" }))
    || (typeof renderStageChordVisual === "function" && renderStageChordVisual(ex, { mode: "reveal" }));
  if (!isListenOnly && typeof onExerciseSolvedForScaffold === "function") {
    onExerciseSolvedForScaffold(ex, true);
  }

  revealCorrectExerciseBarCards(ex);

  const advanceToNextExercise = () => {
    if (state.currentView !== "exercise") return;
    // Inzwischen übersprungen, neue Aufgabe oder Prüfung gestartet: nichts überschreiben
    if (state.exam?.active || state.currentExercise !== ex) return;
    if (isListenOnly) {
      if (!state.listenOnly.active || state.listenOnly.token !== listenOnlyToken) return;
      generateExercise();
      startListenOnlyCycle();
      return;
    }
    if (offerListeningAid(ex, advanceToNextExercise) || offerMajorMinorBreak(ex, advanceToNextExercise) || offerPathDayEnd(ex)) return;
    generateExercise();
    if (shouldAutoContinue) {
      playNextExercise();
    }
  };

  scheduleCorrectAnswerReveal(ex, {
    isListenOnly,
    listenOnlyToken,
    successEcho,
    showedIntervalVisual,
    answerDelayMs,
    advanceToNextExercise
  });
}

function handleDefaultWrongAnswer(ex, selectedKey, btnElement, { isListenOnly }) {
  if (!isListenOnly) {
    recordExerciseWrongAnswer(ex);
    noteListeningAidMiss(ex, selectedKey);
  }
  btnElement?.classList.add("btn-wrong");
  // „Typ + Stellung“: Teil-Rückmeldung – der richtige Teil bleibt gewählt, nur der falsche wird rot
  const comboWrongRes = ex.type === "chord-type-inversion" && typeof applyChordComboWrongFeedback === "function"
    ? applyChordComboWrongFeedback(ex, selectedKey)
    : null;
  state.lastAnswerWasWrong = true;
  const rawChosenDef = getChoiceItem(ex.type, selectedKey);
  const chosenDef = rawChosenDef ? { ...rawChosenDef, key: rawChosenDef.key || selectedKey } : rawChosenDef;
  state.wrongAnswerData = { chosen: chosenDef, target: ex.targetItem };

  setCentralStageMode("stage-wrong");
  updateStageMascot("thinking");
  document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
  document.getElementById("stageMainText").textContent = getPersonalizedWrongStageMainText(tr("Vergleichen hilft", "Compare Both"));
  document.getElementById("stageFunctionText").textContent = formatWrongAnswerStageFunctionText(ex, selectedKey, comboWrongRes);

  const showedWrongVisual = (typeof renderStageIntervalVisual === "function" && renderStageIntervalVisual(ex, { mode: "wrong", chosenDef }))
    || (typeof renderStageChordVisual === "function" && renderStageChordVisual(ex, { mode: "wrong", chosenDef }));
  void showedWrongVisual;
  renderWrongChoiceFeedbackCard(ex, chosenDef, selectedKey, true);
  if (!isListenOnly) autoPlayWrongAnswerCompare(ex);
}

function handleDefaultAnswer(ex, selectedKey, btnElement, options, capturedInputPoint, answerDelayMs = 1050) {
  if (state.exam?.active) {
    handleExamChoiceAnswer(ex, selectedKey, btnElement);
    return;
  }
  if (ex.isSolved) {
    skipSuccessEcho();
    return;
  }

  const isListenOnly = Boolean(options.fromListenOnly && state.listenOnly?.active);
  const listenOnlyToken = isListenOnly ? state.listenOnly.token : null;
  if (!options.fromListenOnly && state.listenOnly?.active) {
    setListenOnlyMode(false, { keepPlayback: true });
  }

  const isCorrect = selectedKey === ex.targetItem.key;
  // Kontrast: die fälschlich gewählte Antwort kommt ebenfalls wieder (nur Antworten aus dem Aufgaben-Pool)
  const contrastKey = !isCorrect && Array.isArray(ex.choices) && ex.choices.includes(selectedKey) ? selectedKey : null;
  if (!isListenOnly) noteSessionReviewAnswer(ex, isCorrect, contrastKey);

  if (isCorrect) {
    handleDefaultCorrectAnswer(ex, selectedKey, btnElement, {
      isListenOnly,
      listenOnlyToken,
      capturedInputPoint,
      answerDelayMs
    });
  } else {
    handleDefaultWrongAnswer(ex, selectedKey, btnElement, { isListenOnly });
  }
}

// Hörpaar: „Knapp daneben“ samt Bär bleibt auf der Bühne stehen, während man hin und her tippt
const WRONG_COMPARE_STOP_OPTIONS = Object.freeze({ preserveStage: true });

/**
 * Spielt ein melodisches Intervall (Ton 1 → Ton 2) und optional danach denselben Zweiklang harmonisch.
 * Alle verzögerten Schritte nutzen audioEngine.registerTimer mit playbackId-Prüfung,
 * sodass ein Abbruch (stopPlayback) keine nachlaufenden Töne hinterlässt.
 */
function playMelodicIntervalPair(refNote, secondNote, options = {}) {
  const bpm = options.bpm || state.activeBpm || 90;
  const playHarmonicAfter = Boolean(options.playHarmonicAfter);
  const expectedId = options.playbackId ?? audioEngine.playbackId;
  const stepMode = options.stepMode || "cadence";
  const timing = playHarmonicAfter
    ? getMelodicThenHarmonicIntervalTiming(bpm)
    : getMelodicIntervalTiming(bpm);
  audioEngine.playStep([refNote], timing.note1DurSec, null, stepMode, intervalNoteOptions(refNote, secondNote, 0));
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== expectedId) return;
    audioEngine.playStep([secondNote], timing.note2DurSec, null, stepMode, intervalNoteOptions(refNote, secondNote, 1));
  }, timing.stepMs);
  if (playHarmonicAfter) {
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== expectedId) return;
      audioEngine.playStep([refNote, secondNote], timing.harmonicDurSec, null, "interval-harmonic");
    }, timing.harmonicDelayMs);
    return timing.cycleMs;
  }
  return timing.stepMs + Math.round(timing.note2DurSec * 1000) + 120;
}

/** Gebrochener Akkord zum Vergleichen, Töne in Spielreihenfolge. Liefert die Klangdauer in ms. */
function playChordArpeggioNotes(notes) {
  const playbackId = audioEngine.playbackId;
  const timing = getChordArpeggioPromptTiming(notes.length, state.activeBpm);
  notes.forEach((note, idx) => {
    const dur = idx === notes.length - 1 ? timing.lastNoteDurSec : timing.noteDurSec;
    const play = () => audioEngine.playStep([note], dur, null, "cadence", { phrase: sequencePhrasing("arpeggio", idx, notes.length) });
    if (idx === 0) {
      play();
      return;
    }
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId === playbackId) play();
    }, idx * timing.stepMs);
  });
  return timing.cycleMs;
}

/**
 * Hörpaar der Fehler-Karte (#btnDiagChosen / #btnDiagTarget): spielt nur die eigene Wahl („chosen“)
 * oder nur die gesuchte Lösung („target“). Nacheinander angetippt ergibt das den A/B-Vergleich.
 * Die Bühne zeigt dazu „Dein Tipp“ bzw. „Gesucht (?)“; die Lösung bleibt verdeckt.
 * Liefert die Klangdauer in ms (0 = nichts gespielt), danach richtet sich autoPlayWrongAnswerCompare.
 */
function playWrongAnswerCompareSide(side) {
  // Fester Bezug: „Weiter“ setzt state.wrongAnswerData auf null, während Timer noch laufen
  const diag = state.wrongAnswerData;
  const ex = state.currentExercise;
  if (!diag || !ex) return 0;
  const isChosen = side === "chosen";
  const def = isChosen ? diag.chosen : diag.target;
  if (!def) return 0;
  prepareAudioNonBlocking();
  const rootMidi = HARMONIC_DATA.roots[state.currentKey].midi;
  const visualOptions = isChosen ? { mode: "compare-a", chosenDef: diag.chosen } : { mode: "compare-b" };
  const showIntervalVisual = () => {
    if (typeof renderStageIntervalVisual === "function") renderStageIntervalVisual(ex, visualOptions);
  };
  const showChordVisual = () => {
    if (typeof renderStageChordVisual === "function") renderStageChordVisual(ex, visualOptions);
  };

  const registeredCompare = getExerciseModeHandler(ex.type, "playCompare");
  if (typeof registeredCompare === "function") {
    return Number(registeredCompare(ex, diag, side)) || 0;
  }
  if (ex.type === "prod-tone") {
    stopPlayback(WRONG_COMPARE_STOP_OPTIONS);
    audioEngine.playProductionTone(def.freqHz, 1.0);
    return 1250;
  }
  if (ex.type === "prod-eq-noise") {
    stopPlayback(WRONG_COMPARE_STOP_OPTIONS);
    audioEngine.playProductionNoiseEQ({ mode: "boost-only", freqHz: def.freqHz, q: ex.q, gainDb: ex.boostDb, durationSec: 1.2 });
    return 1250;
  }
  if (ex.type.startsWith("modes-")) {
    stopPlayback(WRONG_COMPARE_STOP_OPTIONS);
    return playModeExercisePattern(ex, def, 0);
  }
  if (ex.type === "rhythm-meter") {
    const bar = buildRhythmMeterEvents(def.key, state.activeBpm || 90, 1, false);
    audioEngine.stopPlayback();
    audioEngine.playRhythmSequence(bar.events, getAudioClockSec() + 0.04);
    return bar.totalMs;
  }
  if (ex.type === "rhythm-groove") {
    const events = buildRhythmGrooveCompareEvents(ex, def.key, state.activeBpm || 90);
    audioEngine.stopPlayback();
    audioEngine.playRhythmSequence(events);
    return Math.max(0, ...events.map(([atMs]) => atMs)) + 450;
  }

  stopPlayback(WRONG_COMPARE_STOP_OPTIONS);
  const cmpId = audioEngine.playbackId;
  if (isPhraseListeningMode(ex.type)) {
    return playPhraseExample(ex, def.key);
  }
  if (isNotationTheoryMode(ex.type)) {
    return playNotationTheoryExample(ex, def.key);
  }
  if (ex.type === "cadence-ending") {
    // Ganze Phrase: gleicher Kontext (Takt 1–2), Schluss der gewählten bzw. gesuchten Schlussart
    const bars = isChosen ? buildCadenceEndingCompareBars(ex, def.key) : ex.bars;
    return bars ? playCadenceBarsOnce(bars, { playbackId: cmpId }) : 0;
  }
  if (ex.type === "cadence" && ex.voiceLed && isChosen && def.key && Number.isInteger(ex.targetIndex)) {
    // Stufe 5: eigene Wahl im selben Satz-Kontext (gleiche Lage, geführter Bass) statt Grundstellung
    const keys = ex.bars.map(b => b.key);
    keys[ex.targetIndex] = def.key;
    const voiced = voiceCadenceProgression(keys, ex.rootMidi || rootMidi)[ex.targetIndex];
    audioEngine.playStep(voiced.notes, 1.1, voiced.bass, "cadence");
    return 1300;
  }
  if (ex.type === "cadence") {
    if (isChosen) {
      const chosen = buildChordNotes(rootMidi, def);
      audioEngine.playStep(chosen.chordNotes, 1.1, chosen.bassNote, "cadence");
    } else if (def.notes) {
      audioEngine.playStep(def.notes, 1.2, def.bass, "cadence");
    }
    return 1300;
  }
  if (ex.type === "interval-melodic" || ex.type === "interval-melodic-down") {
    const baseRootMidi = ex.targetItem.rootMidi ?? rootMidi;
    const dirSign = ex.type === "interval-melodic-down" ? -1 : 1;
    const refNote = ex.targetItem.refNote || midiToNote(baseRootMidi);
    const secondNote = isChosen ? midiToNote(baseRootMidi + dirSign * def.semitones) : diag.target.targetNote;
    showIntervalVisual();
    return playMelodicIntervalPair(refNote, secondNote, {
      bpm: state.activeBpm,
      playHarmonicAfter: Boolean(ex.playHarmonicAfter),
      playbackId: cmpId,
      stepMode: "cadence"
    });
  }
  if (isChordQualityMode(ex.type)) {
    const baseRoot = ex.targetItem.rootMidi || rootMidi;
    // Gleiche Lage wie die Aufgabe (Stufe 5: vierstimmig mit verdoppeltem Grundton)
    const chosenOffsets = def.key && HARMONIC_DATA.chords[def.key]
      ? getChordQualityVoicing(def.key, ex.chordLevel || 1).offsets
      : (def.offsets || [0, 4, 7]);
    const notes = isChosen ? chosenOffsets.map(s => midiToNote(baseRoot + s)) : (def.notes || []);
    showChordVisual();
    if (isChordArpeggioMode(ex.type)) {
      return playChordArpeggioNotes(ex.type === "chord-arp-down" ? [...notes].reverse() : notes);
    }
    audioEngine.playStep(notes, 1.2, null, "cadence");
    return 1300;
  }
  if (ex.type === "chord-inversions") {
    const baseRoot = ex.targetItem.rootMidi ?? rootMidi;
    const notes = isChosen
      ? buildChordVoicingForSpacing(baseRoot, ex.chordKey, def.stepIndex ?? 0, ex.voicing || "triad", ex.rootKey || state.currentKey).notes
      : def.notes;
    audioEngine.playStep(notes, 1.2, null, "cadence");
    return 1300;
  }
  if (ex.type === "chord-type-inversion") {
    // Eigene Wahl in derselben Lage (dreistimmig / eng / weit) über demselben Grundton
    const baseRoot = ex.targetItem.rootMidi ?? rootMidi;
    const parsed = isChosen ? parseChordTypeInversionKey(def.key) : null;
    const notes = parsed
      ? buildChordVoicingForSpacing(baseRoot, parsed.chordKey, parsed.stepIndex, ex.voicing || "triad", ex.rootKey || state.currentKey).notes
      : def.notes;
    if (Array.isArray(notes) && notes.length) audioEngine.playStep(notes, 1.2, null, "cadence");
    return 1300;
  }
  if (ex.type === "interval-drone") {
    const baseRootMidi = ex.targetItem.rootMidi ?? rootMidi;
    const padNotes = ex.padNotes || [midiToNote(baseRootMidi - 12), ex.targetItem.refNote || midiToNote(baseRootMidi)];
    const note = isChosen ? midiToNote(baseRootMidi + def.semitones) : diag.target.targetNote;
    showIntervalVisual();
    audioEngine.playDroneIntervalCue(padNotes, [note], { delayMs: 650, padDurSec: 1.8, pianoDurSec: 1.0 });
    return 2000;
  }
  // Harmonische Intervalle & übrige Intervall-Modi
  const baseRootMidi = ex.targetItem.rootMidi ?? rootMidi;
  const refNote = ex.targetItem.refNote || midiToNote(baseRootMidi);
  const stepMode = ex.type === "interval-harmonic" ? "interval-harmonic" : "cadence";
  const notes = isChosen ? [refNote, midiToNote(baseRootMidi + def.semitones)] : diag.target.notes;
  showIntervalVisual();
  audioEngine.playStep(notes, 1.25, null, stepMode);
  return 1350;
}

// ---------- „Vergleich nach Fehlern abspielen“ (Einstellungen, anfangs an) ----------

// Kurze Stille vor dem Vergleich und zwischen beiden Seiten, damit die Klänge nicht ineinanderlaufen
const WRONG_COMPARE_LEAD_MS = 280;
const WRONG_COMPARE_GAP_MS = 350;
// Leseübungen, die auch nach einer richtigen Antwort still bleiben: Hier klingt der Vergleich nur auf Tipp
const WRONG_COMPARE_SILENT_MODES = Object.freeze(["notation-scales", "notation-meter"]);

/** Hebt im Hörpaar die Seite hervor, die gerade von selbst erklingt; null räumt auf. */
function markWrongCompareSide(side) {
  document.getElementById("btnDiagChosen")?.classList.toggle("is-sounding", side === "chosen");
  document.getElementById("btnDiagTarget")?.classList.toggle("is-sounding", side === "target");
}

/**
 * Spielt nach einer falschen Antwort das Hörpaar von selbst: erst die eigene Wahl, dann den gesuchten Klang.
 * Jede neue Antwort, Wiedergabe oder Hilfe bricht ab (playbackId bzw. _playRequestGen ändern sich).
 * Lief die Aufgabe mit „Wiederholen“ in Schleife, geht die Schleife danach weiter.
 */
function autoPlayWrongAnswerCompare(ex) {
  if (!shouldPlayWrongAnswerCompare() || state.exam?.active || state.master.muted || !(state.master.volume > 0)) return;
  if (WRONG_COMPARE_SILENT_MODES.includes(ex?.type)) return;
  if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return;
  const diag = state.wrongAnswerData;
  if (!diag?.chosen || !diag.target) return;
  const resumeLoop = state.isPlaying && state.settings.loop;
  prepareAudioNonBlocking(); // iPhone: direkt beim Tipp
  stopPlayback(WRONG_COMPARE_STOP_OPTIONS);

  const next = (delayMs, run) => {
    const playbackId = audioEngine.playbackId;
    const requestGen = _playRequestGen;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playbackId) return;
      markWrongCompareSide(null);
      if (_playRequestGen !== requestGen || state.currentView !== "exercise"
        || state.currentExercise !== ex || state.wrongAnswerData !== diag) return;
      run();
    }, delayMs);
  };
  const playSide = (side, then) => {
    const durationMs = playWrongAnswerCompareSide(side);
    if (!(durationMs > 0)) return;
    markWrongCompareSide(side);
    next(durationMs + (then ? WRONG_COMPARE_GAP_MS : 0), then || (() => {}));
  };
  next(WRONG_COMPARE_LEAD_MS, () => playSide("chosen", () => playSide("target", resumeLoop ? () => playSequence() : null)));
}

/**
 * Verarbeitet die Auswahl eines Rhythmus-Bausteins im Schlag- oder Taktdiktat.
 * Bereits gelöste Fragezeichen bleiben erhalten.
 */
async function handleRhythmDictationChoice(cellKey, btnElement, options = {}) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "rhythm-dictation" || state.rhythmDictationCompleted) return;
  const capturedInputPoint = resolveInputPointFromOptions(options);
  if (state.listenOnly?.active) {
    setListenOnlyMode(false, { keepPlayback: true });
  }

  prepareAudioNonBlocking();

  if (state.exam?.active) {
    handleExamRhythmDictationAnswer(ex, cellKey, btnElement);
    return;
  }

  const currentIdx = ex.rhythmStep;
  const slot = ex.rhythmSlots[currentIdx];
  if (!slot) return;

  const isCorrect = cellKey === slot.cellKey;
  if (!isCorrect) {
    recordExerciseWrongAnswer(ex);
    btnElement?.classList.add("btn-wrong");
    const chosenCell = getChoiceItem("rhythm-dictation", cellKey);
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = ex.byBar ? rhythmBarPosition(ex) : tf("SCHLAG {n} VON 4 • NOCH NICHT", "BEAT {n} OF 4 • NOT QUITE", { n: currentIdx + 1 });
    document.getElementById("stageMainText").textContent = wrongAnswerText(chosenCell?.short || cellKey);
    document.getElementById("stageFunctionText").textContent =
      ex.byBar ? getRhythmBarPrompt() : tr("Tippe weiter oder nutze „Schlag nochmal“ (bzw. das ?-Feld).", "Keep trying or tap “Replay Beat” (or the ? card).");
    noteWhySoundPick(ex, { targetKey: slot.cellKey, chosenKey: cellKey, index: currentIdx });
    return;
  }

  slot.solved = true;
  clearWhySoundPick(ex);
  document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
    el.classList.remove("btn-wrong", "btn-correct");
  });
  btnElement?.classList.add("btn-correct");

  const card = document.getElementById(`barCard_${currentIdx}`);
  if (card) {
    card.className = "bar-card melody-slot-solved rhythm-slot-clickable tile-selected-pulse";
    const romanEl = card.querySelector(".bar-roman");
    const lblEl = card.querySelector(".bar-label");
    if (romanEl) romanEl.innerHTML = getRhythmCellSVG(slot.cellKey, 40, 22);
    if (lblEl) lblEl.textContent = `✓ ${slot.cell.short}`;
  }

  const isLast = currentIdx >= ex.rhythmSlots.length - 1;
  if (!ex.byBar && !state.isPlaying && slot.cell.offsets.length > 0) {
    const beatMs = 60000 / (state.activeBpm || 90);
    const beatEvents = slot.cell.offsets.map(off => [Math.round(off * beatMs), "clave", 0.92]);
    audioEngine.playRhythmSequence(beatEvents);
  }

  if (!isLast) {
    triggerStepResonance(btnElement);
    ex.rhythmStep = currentIdx + 1;
    ex.targetIndex = ex.rhythmStep;
    ex.targetItem = ex.rhythmSlots[ex.rhythmStep].cell;

    const nextIdx = ex.rhythmStep;
    const nextCard = document.getElementById(`barCard_${nextIdx}`);
    if (nextCard) {
      nextCard.classList.remove("melody-slot-pending");
      nextCard.classList.add("bar-target", "rhythm-slot-clickable");
      nextCard.setAttribute("role", "button");
      nextCard.setAttribute("tabindex", "0");
      const nextLbl = nextCard.querySelector(".bar-label");
      if (nextLbl) nextLbl.textContent = tr("Gesucht", "Target", { ja: "今ここ", ko: "지금", hu: "Keresett" });
    }

    updateRhythmDictationPrompt(ex);

    if (!state.isPlaying) {
      setCentralStageMode("stage-playing");
      updateStageMascot("happy");
      triggerMascotNod();
      document.getElementById("stageSubtext").textContent = ex.byBar ? `${rhythmBarPosition(ex, currentIdx)} ✓` : tf("SCHLAG {n} RICHTIG", "BEAT {n} CORRECT", { n: currentIdx + 1 });
      document.getElementById("stageMainText").textContent = slot.cell.short;
      document.getElementById("stageFunctionText").textContent = ex.byBar ? rhythmBarPosition(ex) : tf("Jetzt gesucht: Schlag {n} von 4", "Next target: Beat {n} of 4", { n: nextIdx + 1 });
    }

    const clearId = audioEngine.playbackId;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId === clearId && !state.rhythmDictationCompleted) {
        btnElement?.classList.remove("btn-correct");
      }
    }, 380);
    return;
  }

  // Alle Felder gelöst -> nächste Aufgabe vorbereiten/starten
  state.rhythmDictationCompleted = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  updateRhythmDictationPrompt(ex, true);

  const streakRes = recordExerciseStreakSuccess(ex);
  if (typeof onExerciseSolvedForScaffold === "function") onExerciseSolvedForScaffold(ex, true);
  setCentralStageMode("stage-playing");
  updateStageMascot("happy");
  triggerCelebrationFeedback(btnElement, { isMilestone: streakRes.isMilestone, inputPoint: capturedInputPoint });
  document.getElementById("stageSubtext").textContent = ex.byBar ? `${getRhythmBarLevelLabel(ex.level)} ✓` : tr("RHYTHMUS GELÖST! (4/4)", "RHYTHM SOLVED! (4/4)");
  document.getElementById("stageMainText").textContent = ex.rhythmSlots.map(s => s.cell.short).join(" • ");
  const successEcho = prepareSuccessEcho(ex, streakRes.count);
  document.getElementById("stageFunctionText").textContent = successEcho?.caption || tr("Nächste Aufgabe wird geladen…", "Loading next exercise…");

  continueWithSuccessEcho(ex, successEcho, 1150, () => {
    if (state.currentView !== "exercise" || state.settings.mode !== "rhythm-dictation" || state.currentExercise !== ex) return;
    generateExercise();
    if (state.settings.rhythmDictationAutoNext) {
      playSequence();
    }
  });
}

/**
 * Spielt im Rhythmus-Diktat einen einzelnen Schlag mit kurzem Referenz-Vorpuls ab,
 * damit auch Pausen und Offbeats eindeutig einzuordnen sind.
 */
async function repeatRhythmDictationBeat(slotIdx = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "rhythm-dictation") return;
  if (state.exam?.active && !tryConsumeExamReplay()) return;
  if (state.listenOnly?.active) {
    setListenOnlyMode(false, { keepPlayback: true });
  }
  const idx = typeof slotIdx === "number" ? slotIdx : ex.rhythmStep;
  const slot = ex.rhythmSlots[idx];
  if (!slot) return;

  ++_playRequestGen;
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  if (ex.byBar) {
    state.isPlaying = true;
    updatePlayButtonUI(true);
    playRhythmBars(ex, audioEngine.playbackId, idx);
    return;
  }
  state.isPlaying = false;
  updatePlayButtonUI(false);

  ex.rhythmSlots.forEach((_, i) => {
    document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === idx);
  });

  if (document.getElementById("centralStageCard")) {
    setCentralStageMode(slot.solved ? "stage-playing" : "stage-target");
    updateStageMascot(slot.solved ? "happy" : "question");
    document.getElementById("stageSubtext").textContent = tf("SCHLAG {n} VON 4 (EINZELN)", "BEAT {n} OF 4 (ISOLATED)", { n: idx + 1 });
    document.getElementById("stageMainText").textContent = slot.solved ? slot.cell.short : "?";
    document.getElementById("stageFunctionText").textContent = slot.solved
      ? tf("Gelöstes Muster ({lbl})", "Solved pattern ({lbl})", { lbl: slot.cell.label })
      : tr("Vorpuls + Schlag-Muster + Endpuls", "Lead-in pulse + beat pattern + closing pulse");
  }

  const beatMs = 60000 / (state.activeBpm || 90);
  audioEngine.playRhythmSequence(buildRhythmDictationBeatEvents(slot.cell, idx, beatMs));

  const singlePlaybackId = audioEngine.playbackId;
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== singlePlaybackId) return;
    document.getElementById(`barCard_${idx}`)?.classList.remove("bar-active");
    if (!slot.solved && !state.rhythmDictationCompleted && !state.isPlaying && !state.listenOnly?.active) {
      showAwaitingAnswerStage(ex);
    }
  }, Math.round(2 * beatMs + 140));
}

// ===== Tap-Latenz-Ausgleich (Rhythmus-Taps) =====
// Getippt wird auf den hörbaren Klang, die Audio-Uhr (currentTime) läuft aber um die Ausgabe-Latenz
// voraus (iOS mit latencyHint "playback" ca. 20–50 ms, Bluetooth-Kopfhörer 150–250 ms+) und springt
// zudem in Puffer-Schritten. Taps werden deshalb gegen die Zeit des gerade HÖRBAREN Samples gemessen
// (getOutputTimestamp, fein interpoliert), abzüglich eines eingemessenen Zusatzes (z. B. Bluetooth,
// das iOS nicht meldet). Der Zusatz ist gerätespezifisch und liegt deshalb nicht im (exportierbaren) Profil.
const TAP_LATENCY_STORAGE_KEY = "lauschebaer_tap_latency_v1";
const TAP_LATENCY_MIN_MS = -80;
const TAP_LATENCY_MAX_MS = 400;
const TAP_LATENCY_CALIB_BEAT_MS = 750;
const TAP_LATENCY_CALIB_COUNT_IN = 4;
const TAP_LATENCY_CALIB_CLICKS = 12;
const TAP_LATENCY_CALIB_MIN_TAPS = 6;
const TAP_LATENCY_CALIB_MAX_SPREAD_MS = 45;
const TAP_BOUNCE_MS = 60;           // zwei Finger oder ein Preller zählen als ein Schlag
let _tapLatencyExtraCache;
let _tapLatencyCalib = null;

function clampTapLatencyMs(v) {
  return Math.max(TAP_LATENCY_MIN_MS, Math.min(TAP_LATENCY_MAX_MS, Math.round(v)));
}

function getTapAudioContext() {
  return typeof audioEngine !== "undefined" ? (audioEngine?.getRawAudioContext?.() || null) : null;
}

function getReportedOutputLatencyMs() {
  const ctx = getTapAudioContext();
  if (!ctx) return 0;
  const out = Number(ctx.outputLatency);
  const base = Number(ctx.baseLatency);
  const sumSec = (Number.isFinite(out) && out > 0 ? out : 0) + (Number.isFinite(base) && base > 0 ? base : 0);
  return Math.round(Math.min(0.5, sumSec) * 1000);
}

/**
 * Audio-Uhrzeit (Sekunden) des gerade hörbaren Samples. getOutputTimestamp() enthält die
 * Ausgabe-Latenz bereits und wird per performance.now() interpoliert; Fallback: currentTime
 * minus gemeldeter outputLatency/baseLatency.
 */
function getAudibleAudioClockSec() {
  const ctx = getTapAudioContext();
  if (ctx && ctx.state === "running" && typeof ctx.getOutputTimestamp === "function"
    && typeof performance !== "undefined") {
    try {
      const ts = ctx.getOutputTimestamp();
      const ctxT = Number(ts?.contextTime);
      const perfT = Number(ts?.performanceTime);
      if (Number.isFinite(ctxT) && Number.isFinite(perfT) && ctxT > 0 && perfT > 0) {
        const t = ctxT + (performance.now() - perfT) / 1000;
        if (Number.isFinite(t) && Math.abs(t - ctx.currentTime) < 0.6) return t;
      }
    } catch (_) {}
  }
  return getAudioClockSec() - getReportedOutputLatencyMs() / 1000;
}

/** Wartezeit eines Tipps bis zu seiner Verarbeitung (ms), damit eine beschäftigte Seite keinen Schlag verspätet zählt. */
function getInputLagMs(event) {
  const lag = Number.isFinite(event?.timeStamp) && typeof performance !== "undefined" ? performance.now() - event.timeStamp : 0;
  return lag > 0 && lag < 250 ? lag : 0;
}

/** Automatisch erkannte Ausgabe-Latenz in ms (nur zur Anzeige, auf 5 ms gerundet). */
function getAutoOutputLatencyMs() {
  const ctx = getTapAudioContext();
  if (!ctx || ctx.state !== "running") return getReportedOutputLatencyMs();
  const diffMs = (getAudioClockSec() - getAudibleAudioClockSec()) * 1000;
  return Number.isFinite(diffMs) ? Math.max(0, Math.round(diffMs / 5) * 5) : 0;
}

function loadTapLatencyExtraMs() {
  if (_tapLatencyExtraCache !== undefined) return _tapLatencyExtraCache;
  let val = null;
  try {
    const raw = localStorage.getItem(TAP_LATENCY_STORAGE_KEY);
    if (raw) {
      const n = Number(JSON.parse(raw)?.extraMs);
      if (Number.isFinite(n)) val = clampTapLatencyMs(n);
    }
  } catch (_) {}
  _tapLatencyExtraCache = val;
  return val;
}

function saveTapLatencyExtraMs(extraMs) {
  _tapLatencyExtraCache = Number.isFinite(extraMs) ? clampTapLatencyMs(extraMs) : null;
  try {
    if (_tapLatencyExtraCache === null) {
      localStorage.removeItem(TAP_LATENCY_STORAGE_KEY);
    } else {
      localStorage.setItem(TAP_LATENCY_STORAGE_KEY, JSON.stringify({ extraMs: _tapLatencyExtraCache, measuredAt: Date.now() }));
    }
  } catch (_) {}
}

/** Gesamtausgleich in ms (automatisch + eingemessen) – für Anzeige und den Wanduhr-Fallback. */
function getRhythmTapLatencyMs() {
  return clampTapLatencyMs(getAutoOutputLatencyMs() + (loadTapLatencyExtraMs() ?? 0));
}

function renderTapLatencySettings() {
  const valEl = document.getElementById("tapLatencyVal");
  const extraMs = loadTapLatencyExtraMs();
  const displayMs = extraMs === null ? getAutoOutputLatencyMs() : getRhythmTapLatencyMs();
  if (valEl) {
    valEl.textContent = extraMs === null
      ? tf("Automatisch ({ms} ms)", "Automatic ({ms} ms)", { ms: displayMs })
      : tf("Eingemessen: {ms} ms", "Calibrated: {ms} ms", { ms: displayMs });
  }
  const rowValEl = document.getElementById("settingsTapLatencyVal");
  if (rowValEl) {
    rowValEl.textContent = `${displayMs} ms`;
    rowValEl.classList.toggle("is-ok", extraMs !== null);
  }
  document.getElementById("tapLatencyResetBtn")?.classList.toggle("hidden", extraMs === null);
  const calibBtn = document.getElementById("tapLatencyCalibrateBtn");
  if (calibBtn) calibBtn.disabled = Boolean(_tapLatencyCalib);
}

function setTapLatencyCalibStatus(text) {
  const el = document.getElementById("tapLatencyStatus");
  if (el) el.textContent = text || "";
}

function cancelTapLatencyCalibration(statusText = "") {
  const calib = _tapLatencyCalib;
  if (!calib) return;
  _tapLatencyCalib = null;
  clearTimeout(calib.endTimer);
  try { audioEngine.stopPlayback(); } catch (_) {}
  document.getElementById("tapLatencyCalib")?.classList.add("hidden");
  setTapLatencyCalibStatus(statusText);
  renderTapLatencySettings();
}

function finishTapLatencyCalibration() {
  const calib = _tapLatencyCalib;
  if (!calib) return;
  const diffs = Object.values(calib.diffsByClick).sort((a, b) => a - b);
  const median = (arr) => {
    const s = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  };
  let statusText;
  if (diffs.length >= TAP_LATENCY_CALIB_MIN_TAPS) {
    const med = median(diffs);
    const spread = median(diffs.map(d => Math.abs(d - med)));
    if (spread <= TAP_LATENCY_CALIB_MAX_SPREAD_MS) {
      // Taps wurden bereits gegen die hörbare Zeit gemessen → Median = nicht gemeldeter Zusatz
      saveTapLatencyExtraMs(med);
      statusText = tf("Gemessen: {ms} ms – gespeichert.", "Measured: {ms} ms – saved.", { ms: getRhythmTapLatencyMs() });
    }
  }
  if (!statusText) {
    statusText = tr("Zu wenige oder zu ungleichmäßige Taps – bitte noch einmal versuchen.", "Too few or too uneven taps – please try again.");
  }
  cancelTapLatencyCalibration(statusText);
}

function handleTapLatencyPadInput(inputEvent = null) {
  const calib = _tapLatencyCalib;
  if (!calib || !calib.running) return;
  const relMs = (getAudibleAudioClockSec() - calib.startSec) * 1000 - getInputLagMs(inputEvent);
  // Fenster -25 % … +75 % je Klick: Latenz verschiebt Taps fast immer nach hinten
  const idx = Math.floor((relMs + calib.beatMs * 0.25) / calib.beatMs);
  const pad = document.getElementById("tapLatencyPad");
  if (pad) {
    pad.classList.remove("is-hit");
    void pad.offsetWidth;
    pad.classList.add("is-hit");
    setTimeout(() => pad.classList.remove("is-hit"), 115);
  }
  if (idx < TAP_LATENCY_CALIB_COUNT_IN || idx >= TAP_LATENCY_CALIB_COUNT_IN + TAP_LATENCY_CALIB_CLICKS) return;
  if (Object.prototype.hasOwnProperty.call(calib.diffsByClick, idx)) return;
  calib.diffsByClick[idx] = relMs - idx * calib.beatMs;
  setTapLatencyCalibStatus(tf("{n} von {total} Taps", "{n} of {total} taps", {
    n: Object.keys(calib.diffsByClick).length,
    total: TAP_LATENCY_CALIB_CLICKS
  }));
}

async function startTapLatencyCalibration() {
  if (_tapLatencyCalib) return;
  // Unlock synchron in der Nutzer-Geste (iOS), danach darf gewartet werden
  unlockWebAudioSync();
  stopPlayback();
  const calib = { running: false, startSec: 0, beatMs: TAP_LATENCY_CALIB_BEAT_MS, diffsByClick: {}, endTimer: 0 };
  _tapLatencyCalib = calib;
  document.getElementById("tapLatencyCalib")?.classList.remove("hidden");
  setTapLatencyCalibStatus(tr("Wird vorbereitet …", "Getting ready …"));
  renderTapLatencySettings();
  try {
    await ensureAudioReady();
  } catch (_) {}
  if (_tapLatencyCalib !== calib) return;

  const total = TAP_LATENCY_CALIB_COUNT_IN + TAP_LATENCY_CALIB_CLICKS;
  const events = [];
  for (let i = 0; i < total; i++) {
    const isCountIn = i < TAP_LATENCY_CALIB_COUNT_IN;
    events.push([i * calib.beatMs, i % 4 === 0 ? "accent" : "tick", isCountIn ? 0.92 : 0.78]);
  }
  calib.startSec = getAudioClockSec() + 0.12;
  calib.running = true;
  audioEngine.playRhythmSequence(events, calib.startSec);
  setTapLatencyCalibStatus(tr("Hör auf den Vorzähler und tippe dann im Takt der Klicks.", "Listen to the count-in, then tap along with the clicks."));
  calib.endTimer = setTimeout(finishTapLatencyCalibration, 120 + total * calib.beatMs + 600);
}

function initTapLatencySettings() {
  document.getElementById("tapLatencyCalibrateBtn")?.addEventListener("click", () => {
    startTapLatencyCalibration();
  });
  document.getElementById("tapLatencyResetBtn")?.addEventListener("click", () => {
    saveTapLatencyExtraMs(null);
    setTapLatencyCalibStatus("");
    renderTapLatencySettings();
  });
  document.getElementById("tapLatencyPad")?.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    handleTapLatencyPadInput(e);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelTapLatencyCalibration("");
  });
  renderTapLatencySettings();
}

function getAudioClockSec() {
  if (typeof audioEngine !== "undefined" && typeof audioEngine.getAudioTime === "function") {
    try {
      const t = audioEngine.getAudioTime();
      if (Number.isFinite(t)) return t;
    } catch (_) {}
  }
  return Date.now() / 1000;
}

// Das Tippfeld nimmt nur Schläge an. Start, Stopp und Weiter liegen allein in der Transportleiste.
function renderRhythmTapPad() {
  const wrap = document.getElementById("rhythmTapPadWrap");
  const ex = state.currentExercise;
  if (!wrap || !ex || ex.type !== "rhythm-tap") return;

  wrap.innerHTML = `
    <button id="rhythmTapPadBtn" type="button" class="rhythm-tap-pad">
      <div class="rhythm-pad-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="8"/>
          <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>
        </svg>
      </div>
      <div id="rhythmPadTitle" class="rhythm-pad-title">${tr("Bereit zum Klopfen", "Ready to Tap")}</div>
      <div id="rhythmPadSub" class="rhythm-pad-sub">${getTapStartHint()}</div>
    </button>
  `;

  const padBtn = document.getElementById("rhythmTapPadBtn");
  if (!padBtn) return;

  let lastPointerDownWallMs = 0;

  padBtn.addEventListener("pointerdown", (e) => {
    const session = state.rhythmTapSession;
    if (!session || session.ended) return;
    lastPointerDownWallMs = Date.now();
    if (session.phase === "listen") {
      e.preventDefault();
      handleRhythmTapInput(null, extractEventInputPoint(e), e);
    } else if (session.phase === "counting" || session.phase === "demo") {
      e.preventDefault();
      const subEl = document.getElementById("rhythmPadSub");
      if (subEl) subEl.textContent = tr("Noch einen Moment – erst zu Ende hören!", "Hold on — listen to the whole demo first!");
    }
  });

  padBtn.addEventListener("click", (e) => {
    if (Date.now() - lastPointerDownWallMs < 350) return;
    const session = state.rhythmTapSession;
    if (session && !session.ended) {
      if (session.phase === "listen") {
        handleRhythmTapInput(null, extractEventInputPoint(e), e);
      } else {
        const subEl = document.getElementById("rhythmPadSub");
        if (subEl) subEl.textContent = tr("Noch einen Moment – erst zu Ende hören!", "Hold on — listen to the whole demo first!");
      }
    }
  });
  // Die Leertaste zählt schon beim Drücken (app.js), das Loslassen darf nicht noch einmal tippen
  padBtn.addEventListener("keyup", (e) => { if (e.key === " ") e.preventDefault(); });
}

// Wer am Ende einen Schlag zu viel tippt oder auf die nächste Runde wartet, soll mit der Leertaste nichts neu starten
function isRhythmTapStartLocked() {
  const session = state.rhythmTapSession;
  if (!session?.ended) return false;
  return Date.now() < (session.lockUntil || 0)
    || Boolean(state.currentExercise?.lastEvaluation?.passed && state.settings.rhythmTapAutoNext);
}

let _playRequestGen = 0;

async function playRhythmTapDemoOnly(options = {}) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "rhythm-tap") return;

  if (!(await ensureAudioReadyFor({
    exercise: ex,
    guard: () => !options.fromListenOnly || (state.listenOnly?.active && state.listenOnly.token === options.token)
  }))) {
    return;
  }
  if (state.exam?.active && !options.fromListenOnly && !tryConsumeExamReplay()) return;
  audioEngine.stopPlayback();
  state.rhythmTapSession = null;
  state.isPlaying = true;
  updatePlayButtonUI(true);

  const currentId = audioEngine.playbackId;
  const beatMs = 60000 / (state.activeBpm || 90);
  const beatsPerBar = ex.beatsPerBar;
  const barMs = beatsPerBar * beatMs;
  const audioEpochSec = getAudioClockSec();
  const baseAudioSec = audioEpochSec + 0.05;

  const events = [];
  for (let b = 0; b < beatsPerBar; b++) {
    events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.92 : 0.7]);
  }
  for (let b = 0; b < beatsPerBar; b++) {
    events.push([Math.round(barMs + b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.55 : 0.36]);
  }
  ex.tapSlots.forEach((slot, beatIdx) => {
    slot.cell.offsets.forEach(off => {
      events.push([Math.round(barMs + (beatIdx + off) * beatMs), "clave", 0.96]);
    });
  });

  audioEngine.playRhythmSequence(events, baseAudioSec);

  const padBtn = document.getElementById("rhythmTapPadBtn");
  const titleEl = document.getElementById("rhythmPadTitle");
  const subEl = document.getElementById("rhythmPadSub");
  padBtn?.classList.remove("is-ready", "is-hit");
  padBtn?.classList.add("is-counting");

  for (let b = 0; b < beatsPerBar; b++) {
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("NUR ANHÖREN • VORZÄHLER", "LISTEN ONLY • COUNT-IN");
      document.getElementById("stageMainText").textContent = `${b + 1}`;
      document.getElementById("stageFunctionText").textContent = tr("Gleich erklingt das Muster…", "Pattern coming up…");
      if (titleEl) titleEl.textContent = tf("Vorzähler: {n}", "Count-in: {n}", { n: b + 1 });
      if (subEl) subEl.textContent = tr("Vorspielen – noch nicht klopfen", "Playing the pattern — don’t tap yet");
    }, 50 + Math.round(b * beatMs));

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      for (let i = 0; i < beatsPerBar; i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === b);
      }
      document.getElementById("stageSubtext").textContent = tf("MUSTER • SCHLAG {n}/{tot}", "PATTERN • BEAT {n}/{tot}", { n: b + 1, tot: beatsPerBar });
      document.getElementById("stageMainText").textContent = ex.tapSlots[b].cell.short;
      document.getElementById("stageFunctionText").textContent = tr("Hör dir den Rhythmus in Ruhe ein.", "Internalize the rhythm calmly.");
      if (titleEl) titleEl.textContent = tf("Muster: Schlag {n}", "Pattern: Beat {n}", { n: b + 1 });
    }, 50 + Math.round(barMs + b * beatMs));
  }

  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== currentId) return;
    stopPlayback();
    handleListenOnlyPromptEnded(ex);
  }, 50 + Math.round(2 * barMs + 140));
}

function handleRhythmTapInput(overrideRelMs = null, inputPoint = null, inputEvent = null) {
  const session = state.rhythmTapSession;
  const ex = state.currentExercise;
  if (!session || session.ended || session.phase !== "listen" || !ex || ex.type !== "rhythm-tap") {
    return null;
  }
  const tapPoint = (inputPoint && Number.isFinite(inputPoint.x) && Number.isFinite(inputPoint.y))
    ? inputPoint
    : (typeof overrideRelMs === "number" ? null : getFreshPointerInputPoint());
  session.lastTapClientPoint = tapPoint || null;

  let relMs;
  if (typeof overrideRelMs === "number" && Number.isFinite(overrideRelMs)) {
    relMs = overrideRelMs;
  } else {
    // Gemessen wird gegen den hörbaren Klang (Ausgabe-Latenz inkl.), abzüglich eingemessenem Zusatz
    const nowAudioSec = getAudioClockSec();
    if (Math.abs(nowAudioSec - session.audioEpochSec) > 0.005) {
      relMs = (getAudibleAudioClockSec() - session.playerBarAudioStartSec) * 1000 - (loadTapLatencyExtraMs() ?? 0);
    } else {
      relMs = Date.now() - session.playerBarWallStartMs - getRhythmTapLatencyMs();
    }
    relMs -= getInputLagMs(inputEvent);
  }

  const roundedMs = Math.round(relMs);
  const previousMs = session.tapsMs[session.tapsMs.length - 1];
  if (previousMs !== undefined && Math.abs(roundedMs - previousMs) < TAP_BOUNCE_MS) return null;
  session.tapsMs.push(roundedMs);

  // Nur optisch bestätigen, damit die Audio-Ausgabelatenz den Takt nicht verfälscht.
  const padBtn = document.getElementById("rhythmTapPadBtn");
  const subEl = document.getElementById("rhythmPadSub");
  if (padBtn) {
    padBtn.classList.remove("is-hit");
    void padBtn.offsetWidth;
    padBtn.classList.add("is-hit");
    setTimeout(() => {
      padBtn.classList.remove("is-hit");
    }, 115);
  }
  if (subEl) {
    const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
    if (!ex.blind) {
      subEl.textContent = tf("{n} von {total} Taps", "{n} of {total} taps", { n: session.tapsMs.length, total: session.expectedEvents.length });
    } else if (lang === "uk") {
      const n = session.tapsMs.length;
      const mod100 = n % 100;
      const mod10 = n % 10;
      const unit = (mod100 >= 11 && mod100 <= 19)
        ? "ударів"
        : (mod10 === 1 ? "удар" : (mod10 >= 2 && mod10 <= 4 ? "удари" : "ударів"));
      subEl.textContent = `${n} ${unit} записано`;
    } else if (lang === "pl") {
      const n = session.tapsMs.length;
      const mod100 = n % 100;
      const mod10 = n % 10;
      if (n === 1) {
        subEl.textContent = "1 uderzenie zapisane";
      } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        subEl.textContent = `${n} uderzenia zapisane`;
      } else {
        subEl.textContent = `${n} uderzeń zapisanych`;
      }
    } else if (lang === "cs") {
      const n = session.tapsMs.length;
      subEl.textContent = `${n} ${pickPluralForm(n, ["úder zaznamenán", "údery zaznamenány", "úderů zaznamenáno"])}`;
    } else if (lang === "ur") {
      const n = session.tapsMs.length;
      subEl.textContent = n === 1 ? "1 تھاپ ریکارڈ ہوئی" : `${n} تھاپیں ریکارڈ ہوئیں`;
    } else if (lang === "ar") {
      const n = session.tapsMs.length;
      subEl.textContent = n === 1 ? "تم تسجيل نقرة واحدة" : `تم تسجيل ${n} نقرات`;
    } else if (lang === "tr") {
      subEl.textContent = `${session.tapsMs.length} vuruş kaydedildi`;
    } else if (lang === "es") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "golpe registrado" : "golpes registrados"}`;
    } else if (lang === "it") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "colpo registrato" : "colpi registrati"}`;
    } else if (lang === "fr") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "frappe enregistrée" : "frappes enregistrées"}`;
    } else if (lang === "da") {
      subEl.textContent = `${session.tapsMs.length} slag registreret`;
    } else if (lang === "no") {
      subEl.textContent = `${session.tapsMs.length} slag registrert`;
    } else if (lang === "el") {
      subEl.textContent = session.tapsMs.length === 1 ? "Καταγράφηκε 1 χτύπημα" : `Καταγράφηκαν ${session.tapsMs.length} χτυπήματα`;
    } else if (lang === "fi") {
      subEl.textContent = session.tapsMs.length === 1 ? "1 lyönti tallennettu" : `${session.tapsMs.length} lyöntiä tallennettu`;
    } else if (lang === "pt") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "batida registrada" : "batidas registradas"}`;
    } else if (lang === "ja") {
      subEl.textContent = `${session.tapsMs.length}回記録しました`;
    } else if (lang === "hu") {
      subEl.textContent = `${session.tapsMs.length} ütés rögzítve`;
    } else if (lang === "ko") {
      subEl.textContent = `${session.tapsMs.length}번 기록했어요`;
    } else if (lang === "sv") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "tryck registrerat" : "tryck registrerade"}`;
    } else if (lang === "en") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "tap" : "taps"} recorded`;
    } else {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "Schlag" : "Schläge"} erfasst`;
    }
  }
  return roundedMs;
}

function finishRhythmTapRound() {
  const session = state.rhythmTapSession;
  const ex = state.currentExercise;
  if (!session || session.ended || !ex || ex.type !== "rhythm-tap") return null;

  session.ended = true;
  session.phase = "done";
  session.lockUntil = Date.now() + session.beatMs;
  state.isPlaying = false;

  const res = evaluateRhythmTaps(session.expectedEvents, session.tapsMs, ex.toleranceMs, { barMs: session.barMs });
  ex.tapEvaluated = true;
  ex.lastEvaluation = res;
  state.exerciseSolved = true;
  ex.isSolved = true;

  if (state.exam?.active) {
    handleExamRhythmTapFinished(ex, session, res);
    return res;
  }

  const padBtn = document.getElementById("rhythmTapPadBtn");
  padBtn?.classList.remove("is-counting", "is-ready", "is-hit");
  const diagnosis = diagnoseRhythmTaps(res, session.beatMs);

  for (let i = 0; i < ex.beatsPerBar; i++) {
    const card = document.getElementById(`barCard_${i}`);
    if (!card) continue;
    card.classList.remove("bar-active", "rhythm-blind", "melody-slot-pending", "rhythm-tap-exact", "rhythm-tap-close", "rhythm-tap-missed");
    const lblEl = card.querySelector(".bar-label");
    const beatEvents = res.expResults.filter(r => r.beatIdx === i);

    if (beatEvents.length === 0) {
      const hitDuringRest = res.extraTapsMs.some(
        t => t >= i * session.beatMs - 60 && t < (i + 1) * session.beatMs - 60
      );
      card.classList.add(hitDuringRest ? "rhythm-tap-missed" : "rhythm-tap-exact");
      if (lblEl) lblEl.textContent = hitDuringRest ? tr("Stille!", "Rest!") : tr("✓ Pause", "✓ Rest");
    } else if (beatEvents.some(r => r.status === "missed")) {
      card.classList.add("rhythm-tap-missed");
      if (lblEl) lblEl.textContent = getRhythmTapMissLabel(diagnosis, i);
    } else if (beatEvents.some(r => r.status === "close")) {
      card.classList.add("rhythm-tap-close");
      const firstDiff = (beatEvents.find(r => r.status === "close") || beatEvents.find(r => r.diffMs !== null))?.diffMs ?? 0;
      if (lblEl) lblEl.textContent = `~ ${firstDiff > 0 ? "+" : ""}${firstDiff}\u00A0ms`;
    } else {
      card.classList.add("rhythm-tap-exact");
      if (lblEl) lblEl.textContent = tr("✓ Exakt", "✓ Exact");
    }
  }

  renderRhythmTapTimeline(ex, res, session.beatMs);
  queueFitExerciseLayout(false);

  const totalExpected = session.expectedEvents.length;
  const hitCount = res.exactCount + res.closeCount;
  const badge = document.getElementById("targetBarBadge");
  if (badge) badge.textContent = res.passed ? tr("Treffer ✓", "Hit ✓") : tr("Nochmal!", "Try Again!");

  const streakRes = res.passed
    ? recordExerciseStreakSuccess(ex)
    : (recordExerciseWrongAnswer(ex), { count: 0, isMilestone: false });
  if (res.passed && typeof onExerciseSolvedForScaffold === "function") {
    onExerciseSolvedForScaffold(ex, true);
  }

  if (document.getElementById("centralStageCard")) {
    const tapPadBtn = document.getElementById("rhythmTapPadBtn");
    const tapCelebratePoint = session.lastTapClientPoint || null;
    if (res.passed && res.closeCount === 0 && res.extraCount === 0) {
      setCentralStageMode("stage-playing");
      updateStageMascot("happy");
      triggerCelebrationFeedback(tapPadBtn, {
        isMilestone: streakRes.isMilestone,
        stageBurst: !tapPadBtn,
        inputPoint: tapCelebratePoint
      });
      document.getElementById("stageSubtext").textContent = tr("PERFEKT GETROFFEN!", "NAILED IT!");
      document.getElementById("stageMainText").textContent = `${res.exactCount}/${totalExpected}`;
      const avg = res.avgDiffMs !== null ? `${res.avgDiffMs > 0 ? "+" : ""}${res.avgDiffMs} ms` : "0 ms";
      document.getElementById("stageFunctionText").textContent = isRhythmTapToleranceShown(ex)
        ? tf("Durchschnitt {avg} (Toleranz ±{tol} ms)", "Average {avg} (tolerance ±{tol} ms)", { avg, tol: ex.toleranceMs })
        : tf("Durchschnitt {avg}", "Average {avg}", { avg });
    } else if (res.passed) {
      setCentralStageMode("stage-playing");
      updateStageMascot("happy");
      triggerCelebrationFeedback(tapPadBtn, {
        isMilestone: streakRes.isMilestone,
        stageBurst: !tapPadBtn,
        inputPoint: tapCelebratePoint
      });
      document.getElementById("stageSubtext").textContent = tr("SAUBER IM TAKT!", "SOLID TIMING!");
      document.getElementById("stageMainText").textContent = `${hitCount}/${totalExpected}`;
      document.getElementById("stageFunctionText").textContent =
        tf("{exact} exakt, {close} knapp • Ø {avg} ms", "{exact} exact, {close} close • Avg {avg} ms", {
          exact: res.exactCount,
          close: res.closeCount,
          avg: `${res.avgDiffMs > 0 ? "+" : ""}${res.avgDiffMs ?? 0}`
        });
    } else {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
      document.getElementById("stageMainText").textContent = tf("{hit}/{tot} Treffer", "{hit}/{tot} hits", { hit: hitCount, tot: totalExpected });
      document.getElementById("stageFunctionText").textContent = getRhythmTapHint(diagnosis);
    }
    announceStageFeedback();
  }

  const titleEl = document.getElementById("rhythmPadTitle");
  const subEl = document.getElementById("rhythmPadSub");
  if (titleEl) {
    titleEl.textContent = res.passed
      ? tf("Sauber! {hit}/{tot} Treffer", "Clean! {hit}/{tot} hits", { hit: hitCount, tot: totalExpected })
      : tf("{hit}/{tot} Treffer", "{hit}/{tot} hits", { hit: hitCount, tot: totalExpected });
  }
  if (subEl) {
    subEl.textContent = res.passed && state.settings.rhythmTapAutoNext
      ? tr("Nächste Runde startet gleich…", "Next round starting soon…")
      : getTapStartHint();
  }
  document.getElementById("skipBtn")?.classList.toggle("is-next-ready", res.passed);

  updatePlayButtonUI(false);

  if (res.passed) {
    const beatSec = session.beatMs / 1000;
    const startAtSec = getNextPulseSec(session.playerBarAudioStartSec + ex.beatsPerBar * beatSec, beatSec);
    continueWithSuccessEcho(ex, prepareSuccessEcho(ex, streakRes.count), 1350, () => {
      if (state.currentView !== "exercise" || state.settings.mode !== "rhythm-tap" || state.currentExercise !== ex) return;
      generateExercise();
      playSequence();
    }, { autoNext: Boolean(state.settings.rhythmTapAutoNext), startAtSec });
  }

  return res;
}

function unlockWebAudioSync() {
  try {
    if (typeof audioEngine?.unlockAudioSessionSync === "function") {
      audioEngine.unlockAudioSessionSync();
    }
  } catch (_) {}
}

function prepareAudioNonBlocking() {
  unlockWebAudioSync();
  try {
    const pianoPrefs = getActivePianoSoundSettings();
    const droneMix = getActiveDroneMixSettings();
    audioEngine?.setPianoSoundProfile?.(pianoPrefs.character, pianoPrefs.instruments, pianoPrefs.tone);
    audioEngine?.setDroneIntervalMix?.(droneMix.pad, droneMix.tone);
    if (!audioEngine.graphBuilt && typeof audioEngine.buildAudioGraphSync === "function") {
      audioEngine.buildAudioGraphSync(state.master.volume, state.master.muted, getPlaybackMixer());
    }
    audioEngine.setMasterVolume(state.master.volume, state.master.muted);
    applyPlaybackMixer();
  } catch (_) {}
  ensureAudioReady().catch(() => {});
}

async function ensureAudioReady() {
  unlockWebAudioSync();
  const initialMixer = audioEngine.preparePromise ? null : getPlaybackMixer();
  const pianoPrefs = getActivePianoSoundSettings();
  const droneMix = getActiveDroneMixSettings();
  audioEngine?.setPianoSoundProfile?.(pianoPrefs.character, pianoPrefs.instruments, pianoPrefs.tone);
  audioEngine?.setDroneIntervalMix?.(droneMix.pad, droneMix.tone);
  await audioEngine.init(state.master.volume, state.master.muted, initialMixer);
  audioEngine.setMasterVolume(state.master.volume, state.master.muted);
  applyPlaybackMixer();
  // Während des Decodierens kann im Mixer bereits ein anderer Klang gewählt worden sein.
  const currentPiano = getActivePianoSoundSettings();
  audioEngine?.setPianoSoundProfile?.(currentPiano.character, currentPiano.instruments, currentPiano.tone);
  audioEngine?.setDroneIntervalMix?.(droneMix.pad, droneMix.tone);
}

// Beim ersten Besuch über ein langsames Netz ist das Klavier beim ersten Tipp noch unterwegs. Dann lieber kurz warten und
// das zeigen, als mit dem Ersatzklang zu beginnen. Scheitert der Abruf (offline), geht es sofort mit dem Ersatzklang weiter.
const SAMPLE_WAIT_MAX_MS = 20000;
const SAMPLE_WAIT_NOTICE_MS = 500;
let _firstInstrumentsWait = null;

/** Promise, solange die Instrumente unterwegs sind, sonst null (dann beginnt die Wiedergabe ohne Umweg). */
function waitForFirstInstruments() {
  if (audioEngine.wave1SamplesReady || !audioEngine.wave1SamplesPromise) return null;
  if (_firstInstrumentsWait) return _firstInstrumentsWait;
  const text = tr("Die Instrumente werden noch geladen …", "The instruments are still loading …");
  let noticeShown = false;
  let maxTimer = null;
  const noticeTimer = setTimeout(() => {
    noticeShown = true;
    showAppToast(text, "info", SAMPLE_WAIT_MAX_MS);
  }, SAMPLE_WAIT_NOTICE_MS);
  _firstInstrumentsWait = Promise.race([
    audioEngine.wave1SamplesPromise,
    new Promise(resolve => { maxTimer = setTimeout(resolve, SAMPLE_WAIT_MAX_MS); })
  ]).catch(() => {}).then(() => {
    clearTimeout(noticeTimer);
    clearTimeout(maxTimer);
    _firstInstrumentsWait = null;
    if (noticeShown && document.getElementById("appToast")?.textContent === text) hideAppToast();
  });
  return _firstInstrumentsWait;
}

/**
 * Wartet auf ein startbereites Audio-System und prüft danach, ob Ansicht,
 * Aufgabe, Anforderungs-Zähler und Zusatzbedingungen noch gültig sind.
 * Verhindert verwaiste Wiedergaben nach Ansichtswechsel, neuer Aufgabe oder Doppeltipp.
 */
async function ensureAudioReadyFor(exOrOptions = null) {
  const isOptionsObj = Boolean(
    exOrOptions && typeof exOrOptions === "object" && (
      "view" in exOrOptions || "exercise" in exOrOptions || "trackGen" in exOrOptions
      || "reqGen" in exOrOptions || "requireWrongAnswer" in exOrOptions || "guard" in exOrOptions || "onlyIfUninitialized" in exOrOptions
    )
  );
  const opts = isOptionsObj
    ? exOrOptions
    : { exercise: exOrOptions || null, view: exOrOptions ? "exercise" : undefined };
  const expectedView = opts.view !== undefined ? opts.view : (opts.exercise ? "exercise" : state?.currentView);
  const expectedEx = opts.exercise !== undefined ? opts.exercise : null;
  const trackGen = opts.trackGen !== false;
  const reqGen = trackGen ? (typeof opts.reqGen === "number" ? opts.reqGen : ++_playRequestGen) : null;
  const startPlaybackId = audioEngine?.playbackId;
  const expectedWrong = opts.requireWrongAnswer ? state?.wrongAnswerData : null;
  if (opts.requireWrongAnswer && !expectedWrong) return false;
  if (!opts.onlyIfUninitialized || !audioEngine.isInitialized) {
    await ensureAudioReady();
    // Einzelne Tasten (Klang-Labor, Griffbrett) warten nicht, sonst klängen danach alle Tipps auf einmal
    const pending = trackGen || typeof opts.guard === "function" ? waitForFirstInstruments() : null;
    if (pending) await pending;
  }
  if (trackGen && reqGen !== _playRequestGen) return false;
  if (startPlaybackId !== undefined && audioEngine?.playbackId !== startPlaybackId) return false;
  if (expectedView && state?.currentView !== expectedView) return false;
  if (expectedEx && state?.currentExercise !== expectedEx) return false;
  if (opts.requireWrongAnswer && (!state?.wrongAnswerData || state.wrongAnswerData !== expectedWrong)) return false;
  if (typeof opts.guard === "function" && !opts.guard()) return false;
  return true;
}

/**
 * Spielt in der Melodieübung einen einzelnen Ton ab (standardmäßig den aktuell gesuchten Ton),
 * ohne die bisherigen Fortschritte zurückzusetzen.
 */
async function repeatMelodySlotTone(slotIdx = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "melody") return;
  const slots = ex.melodySlots || [];
  const tot = slots.length || 4;
  const idx = typeof slotIdx === "number" ? slotIdx : ex.melodyStep;
  const slot = slots[idx];
  if (!slot) return;
  if (state.listenOnly?.active) {
    setListenOnlyMode(false, { keepPlayback: true });
  }
  if (state.exam?.active) {
    if (!(await ensureAudioReadyFor(ex))) return;
    if (!tryConsumeExamReplay()) return;
  } else {
    ++_playRequestGen;
    prepareAudioNonBlocking();
  }
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  slots.forEach((_, i) => {
    document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === idx);
  });

  if (document.getElementById("centralStageCard")) {
    setCentralStageMode(slot.solved ? "stage-playing" : "stage-target");
    updateStageMascot(slot.solved ? "happy" : "question");
    document.getElementById("stageSubtext").textContent = tf("TON {n} VON {tot} (EINZELN)", "NOTE {n} OF {tot} (ISOLATED)", { n: idx + 1, tot });
    document.getElementById("stageMainText").textContent = (slot.pitchSolved || slot.solved)
      ? getSolfegeDisplayLabel(slot.syllable)
      : "?";
    document.getElementById("stageFunctionText").textContent = slot.solved
      ? tf("Gelöster Ton ({note})", "Solved note ({note})", { note: slot.germanNote })
      : (ex.melodyStyle === "dictation"
          ? tr("Höre Tonhöhe & Länge relativ zum Puls!", "Listen to pitch & duration against the beat!")
          : tr("Welche Solfège-Stufe hörst du hier?", "Which Solfège degree do you hear here?"));
  }

  const beatSec = 60 / (state.activeBpm || 90);
  const beatMs = Math.round(beatSec * 1000);
  const durBeats = Number(slot.durationBeats) || 2;
  const playDurSec = Math.max(0.22, durBeats * beatSec * 0.98);
  const usePulseCue = ex.melodyStyle !== "steady" && (Boolean(state.settings.melodyPulse) || ex.melodyStyle === "dictation");
  const singlePlaybackId = audioEngine.playbackId;

  if (usePulseCue) {
    const baseClock = getAudioClockSec() + 0.04;
    const cueClicks = [
      [0, "accent", 0.56],
      [beatMs, "tick", 0.44]
    ];
    if (durBeats >= 1.5) cueClicks.push([beatMs * 2, "tick", 0.36]);
    audioEngine.playRhythmSequence(cueClicks, baseClock);

    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== singlePlaybackId) return;
      audioEngine.playStep([slot.noteName], playDurSec, null, "melody-note", {
        atTime: baseClock + beatSec,
        velocity: slot.velocity || 0.9
      });
    }, Math.max(0, beatMs - 85));

    const totalWaitMs = Math.max(820, Math.round((1 + durBeats) * beatMs + 160));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== singlePlaybackId) return;
      document.getElementById(`barCard_${idx}`)?.classList.remove("bar-active");
      if (!slot.solved && !state.melodyCompleted && !state.isPlaying && !state.listenOnly?.active) {
        showAwaitingAnswerStage(ex);
      }
    }, totalWaitMs);
  } else {
    audioEngine.playStep([slot.noteName], Math.max(0.32, playDurSec), null, "interval");
    const waitMs = Math.max(680, Math.round(durBeats * beatMs + 120));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== singlePlaybackId) return;
      document.getElementById(`barCard_${idx}`)?.classList.remove("bar-active");
      if (!slot.solved && !state.melodyCompleted && !state.isPlaying && !state.listenOnly?.active) {
        showAwaitingAnswerStage(ex);
      }
    }, waitMs);
  }
}

/**
 * Spielt je nach Modus die gezielte Einzel-Referenz / Hörhilfe nochmal ab
 */
function applyProdEqNoiseComparisonUI(ex, isBypassed) {
  if (!ex || ex.type !== "prod-eq-noise") return;
  const bypass = Boolean(isBypassed);
  ex.noiseBypassed = bypass;

  document.getElementById("barCard_0")?.classList.toggle("bar-active", bypass);
  document.getElementById("barCard_1")?.classList.toggle("bar-active", !bypass);

  const refBtn = document.getElementById("tonicRefBtn");
  const refLbl = document.getElementById("tonicRefLabel");
  if (refBtn) refBtn.classList.toggle("btn-active", bypass);
  if (refLbl) refLbl.textContent = bypass ? tr("Neutral: An", "Neutral: On") : tr("Neutral hören", "Hear Neutral");

  if (document.getElementById("centralStageCard")) {
    const isListenOnlyProd = Boolean(state.listenOnly?.active);
    setCentralStageMode(bypass ? "stage-playing" : "stage-target");
    updateStageMascot(bypass ? "listening" : "question");
    document.getElementById("stageSubtext").textContent = bypass
      ? tr("FLAT / BYPASS (ORIGINAL)", "FLAT / BYPASS (ORIGINAL)")
      : tf("EQ-BOOST AKTIV ({info})", "EQ BOOST ACTIVE ({info})", { info: ex.keyName });
    document.getElementById("stageMainText").textContent = bypass ? tr("Neutral", "Neutral") : "?";
    if (isListenOnlyProd) {
      document.getElementById("stageFunctionText").textContent = bypass
        ? tr("Nur hören: Unbearbeitetes Rosa Rauschen – gleich folgt der EQ-Boost…", "Listen Only: Unprocessed pink noise — EQ boost coming up…")
        : tr("Nur hören: EQ-Boost aktiv – welches Band tritt hervor?", "Listen Only: EQ boost active — which band stands out?");
    } else {
      document.getElementById("stageFunctionText").textContent = bypass
        ? tr("Unbearbeitetes Rosa Rauschen – schalte zurück auf Ziel-EQ für den Kontrast", "Unprocessed pink noise — switch back to Target EQ to compare")
        : tr("Das Rauschen läuft weiter: Höre das angehobene Band heraus oder tippe „Neutral hören“", "The noise keeps playing: spot the boosted band or tap “Hear Neutral”");
    }
  }
}

async function triggerProdEqNoiseComparison(forceBypass = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-eq-noise") return;
  if (state.listenOnly?.active) {
    setListenOnlyMode(false, { keepPlayback: true });
  }
  if (!(await ensureAudioReadyFor(ex))) return;

  if (state.isPlaying && audioEngine.activeNoiseSession) {
    const nextBypass = forceBypass === null ? !ex.noiseBypassed : Boolean(forceBypass);
    audioEngine.setProductionNoiseBypass(nextBypass);
    applyProdEqNoiseComparisonUI(ex, nextBypass);
    return;
  }

  // Wenn aktuell gestoppt: Ziel-EQ startet nahtlos im Dauerbetrieb; Flat spielt eine saubere Kurz-Referenz
  if (forceBypass === false) {
    playSequence();
    return;
  }

  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);
  applyProdEqNoiseComparisonUI(ex, true);
  document.getElementById("barCard_1")?.classList.remove("bar-active");

  audioEngine.playProductionNoiseEQ({ mode: "flat-only", durationSec: 1.4 });
  const flatId = audioEngine.playbackId;
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== flatId || state.isPlaying) return;
    document.getElementById("barCard_0")?.classList.remove("bar-active");
    document.getElementById("tonicRefBtn")?.classList.remove("btn-active");
    const refLbl = document.getElementById("tonicRefLabel");
    if (refLbl) refLbl.textContent = tr("Neutral hören", "Hear Neutral");
    ex.noiseBypassed = false;
    resetCentralStage();
  }, 1450);
}

function playModeExercisePattern(ex, modeDef, startDelayMs = 0) {
  if (!ex || !modeDef) return 0;
  const preferFlat = ["dorian", "phrygian", "mixolydian", "aeolian", "locrian", "harm_minor"].includes(modeDef.key)
    || [58, 63, 65].includes(ex.rootMidi);
  const toNote = (semi) => midiToNote(ex.rootMidi + semi, preferFlat);
  const currentId = audioEngine.playbackId;
  const baseAudioTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const lookaheadMs = 85;

  if (ex.type === "modes-cadence") {
    const chords = modeDef.vampOffsets || [[0, 4, 7], [5, 9, 12]];
    const stepMs = 880;
    const stepSec = stepMs / 1000;
    chords.forEach((offsets, idx) => {
      const isLast = idx === chords.length - 1;
      const delayMs = startDelayMs + idx * stepMs;
      const targetAudioTime = baseAudioTime + delayMs / 1000;
      const audioTimerDelayMs = Math.max(0, delayMs - lookaheadMs);
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        const notes = offsets.map(toNote);
        const bassNote = midiToNote(ex.rootMidi + offsets[0] - 12, preferFlat);
        audioEngine.playStep(notes, isLast ? 1.05 : stepSec * 1.06, bassNote, "cadence", {
          atTime: targetAudioTime,
          phrase: sequencePhrasing("cadence", idx, chords.length),
          legato: "chord"
        });
      }, audioTimerDelayMs);
    });
    return chords.length * stepMs + 220;
  }

  const seqOffsets = ex.type === "modes-char"
    ? (modeDef.charTurn || modeDef.intervals)
    : (modeDef.intervals || [0, 2, 4, 5, 7, 9, 11, 12]);
  const stepMs = ex.type === "modes-char" ? 390 : 340;
  const stepSec = stepMs / 1000;
  const totalNotesMs = seqOffsets.length * stepMs + 520;

  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== currentId) return;
    audioEngine.playStep([], (totalNotesMs + 260) / 1000, ex.anchorBass, "cadence", {
      atTime: baseAudioTime + startDelayMs / 1000,
      legato: false
    });
  }, Math.max(0, startDelayMs - lookaheadMs));

  seqOffsets.forEach((semi, idx) => {
    const delayMs = startDelayMs + idx * stepMs;
    const targetAudioTime = baseAudioTime + delayMs / 1000;
    const audioTimerDelayMs = Math.max(0, delayMs - lookaheadMs);
    const isLast = idx === seqOffsets.length - 1;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep([toNote(semi)], isLast ? 0.98 : stepSec * 1.08, null, "interval", {
        atTime: targetAudioTime,
        phrase: sequencePhrasing("scale", idx, seqOffsets.length),
        legato: "melody"
      });
    }, audioTimerDelayMs);
  });

  return totalNotesMs;
}

function scheduleSolfegeTargetLoopTick(expectedEx, expectedPlaybackId, delayMs = SOLFEGE_LOOP_INTERVAL_MS) {
  audioEngine.registerTimer(() => {
    if (
      !state.isPlaying ||
      audioEngine.playbackId !== expectedPlaybackId ||
      state.currentExercise !== expectedEx ||
      state.solfegeAnswered ||
      !state.settings.loop
    ) {
      return;
    }
    audioEngine.playStep(getNotationPlayNotes(expectedEx.targetItem), 1.1, null, "interval");
    scheduleSolfegeTargetLoopTick(expectedEx, expectedPlaybackId, SOLFEGE_LOOP_INTERVAL_MS);
  }, delayMs);
}

async function startSolfegeTargetLoop(playImmediately = true) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "solfege" || state.solfegeAnswered) return;
  if (!(await ensureAudioReadyFor({
    exercise: ex,
    guard: () => !state.solfegeAnswered
  }))) return;
  audioEngine.stopPlayback();
  ex.solfegePromptPlayed = true;
  state.isPlaying = true;
  updatePlayButtonUI(true);

  if (document.getElementById("centralStageCard")) {
    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = tr("GESUCHTER TON", "TARGET NOTE");
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent = tr("Welche Stufe (Do bis Do) hörst du?", "Which scale degree (Do to Do) do you hear?");
  }

  const currentId = audioEngine.playbackId;
  if (playImmediately) {
    audioEngine.playStep(getNotationPlayNotes(ex.targetItem), 1.1, null, "interval");
  }
  scheduleSolfegeTargetLoopTick(ex, currentId, SOLFEGE_LOOP_INTERVAL_MS);
}

/**
 * Spielt in den Kadenzübungen die aktuell abgefragte Akkordstufe isoliert erneut ab.
 */
async function repeatCadenceTargetChord() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "cadence" || !ex.targetItem) return;
  if (!(await ensureAudioReadyFor(ex))) return;
  if (state.exam?.active && !tryConsumeExamReplay()) return;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  const totalBars = ex.bars?.length ?? 4;
  for (let i = 0; i < totalBars; i++) {
    document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === ex.targetIndex);
  }

  if (document.getElementById("centralStageCard") && !ex.isSolved) {
    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = tf("TAKT {n} • GESUCHT", "BAR {n} • TARGET", { n: ex.targetIndex + 1 });
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent = tr("Welche Stufe erklingt jetzt?", "Which chord degree plays now?");
  }

  const playId = audioEngine.playbackId;
  audioEngine.playStep(ex.targetItem.notes, 1.2, ex.targetItem.bass, "cadence");
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playId) return;
    document.getElementById(`barCard_${ex.targetIndex}`)?.classList.remove("bar-active");
    if (!ex.isSolved && !state.isPlaying && !state.listenOnly?.active) {
      showAwaitingAnswerStage(ex);
    }
  }, 1200);
}

/**
 * Schlussarten: Takt 1–4 der Aufgabe bzw. eines Hörvergleichs einmal im Kadenz-Timing abspielen.
 * Verzögerte Schritte laufen über registerTimer + playbackId, damit ein Abbruch nichts nachklingen lässt.
 */
function playCadenceBarsOnce(bars, options = {}) {
  if (!Array.isArray(bars) || !bars.length) return 0;
  const expectedId = options.playbackId ?? audioEngine.playbackId;
  const timing = options.timing || getCadenceStepTiming(state.activeBpm, state.activeTimeSig);
  const baseAudioTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const lookaheadMs = 85;
  bars.forEach((bar, idx) => {
    const delay = idx * timing.stepMs;
    const dur = idx === bars.length - 1 ? timing.finalDurSec : timing.stepDurSec;
    const atTime = baseAudioTime + delay / 1000;
    const fire = () => {
      if (audioEngine.playbackId !== expectedId) return;
      audioEngine.playStep(bar.notes, dur, bar.bass, "cadence", {
        atTime, legato: "chord", phrase: sequencePhrasing("cadence", idx, bars.length)
      });
      if (typeof options.onBar === "function") options.onBar(idx);
    };
    const timerDelay = Math.max(0, delay - lookaheadMs);
    if (timerDelay === 0) fire();
    else audioEngine.registerTimer(fire, timerDelay);
  });
  return Math.max(0, bars.length - 1) * timing.stepMs + timing.finalHoldMs;
}

/** Hörvergleich der Schlussarten: Aufgaben-Takte mit dem Schluss der gewählten Art im selben Satz */
function buildCadenceEndingCompareBars(ex, endingKey) {
  const keys = typeof buildCadenceEndingAlternativeKeys === "function" ? buildCadenceEndingAlternativeKeys(ex, endingKey) : null;
  if (!keys) return null;
  const voiced = voiceCadenceProgression(keys, ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60);
  return voiced.map(v => ({ key: v.key, notes: v.notes, bass: v.bass }));
}

/** Schlussarten nach der Lösung: verdeckte Takte 3–4 mit ihren Stufen bzw. Funktionen aufdecken */
function revealCadenceEndingBars(ex) {
  (ex.hiddenIndices || []).forEach(i => {
    const card = document.getElementById(`barCard_${i}`);
    const bar = ex.bars?.[i];
    if (!card || !bar) return;
    const romanEl = card.querySelector(".bar-roman");
    const labelEl = card.querySelector(".bar-label");
    if (romanEl) romanEl.textContent = bar.symbol;
    if (labelEl) labelEl.textContent = bar.short;
    card.classList.remove("bar-target");
    card.classList.add("bar-active");
  });
}

/** Schlussarten: das Schlusspaar (Takt 3–4) nochmal anhören */
function repeatCadenceEndingPair() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "cadence-ending") return;
  if (state.exam?.active && !tryConsumeExamReplay()) return;
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);
  const hidden = ex.hiddenIndices || [2, 3];
  const pairBars = hidden.map(i => ex.bars[i]).filter(Boolean);
  if (!ex.isSolved) {
    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = tr("SCHLUSS • GESUCHT", "ENDING • TARGET");
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent = tr("Wie endet die Phrase?", "How does the phrase end?");
  }
  const playId = audioEngine.playbackId;
  const totalMs = playCadenceBarsOnce(pairBars, {
    playbackId: playId,
    onBar: (k) => {
      for (let i = 0; i < (ex.bars?.length || 4); i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === hidden[k]);
      }
    }
  });
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playId) return;
    hidden.forEach(i => document.getElementById(`barCard_${i}`)?.classList.remove("bar-active"));
    if (!ex.isSolved && !state.isPlaying && !state.listenOnly?.active) {
      showAwaitingAnswerStage(ex);
    }
  }, totalMs);
}

async function repeatSolfegeTargetTone() {
  const ex = state.currentExercise;
  if (!ex) return;
  if (ex.type === "cadence") {
    await repeatCadenceTargetChord();
    return;
  }
  if (ex.type === "cadence-ending") {
    repeatCadenceEndingPair();
    return;
  }
  if (ex.type === "melody") {
    await repeatMelodySlotTone(ex.melodyStep);
    return;
  }
  if (ex.type === "rhythm-dictation") {
    await repeatRhythmDictationBeat(ex.rhythmStep);
    return;
  }
  if (ex.type === "notation-rhythm-entry") {
    playRhythmEntrySingleBar();
    return;
  }
  if (ex.type === "notation-melody-dictation") {
    playMelodyDictationSingleBar();
    return;
  }
  if (ex.type === "notation-two-voice") {
    playTwoVoiceSingleBar(ex);
    return;
  }
  if (ex.type === "cadence-dictation") {
    playCadenceDictationSection(ex);
    return;
  }
  if (ex.type === "rhythm-tap") {
    await playRhythmTapDemoOnly();
    return;
  }
  if (ex.type !== "solfege") return;
  if (!(await ensureAudioReadyFor(ex))) return;
  if (state.exam?.active && !tryConsumeExamReplay()) return;
  if (state.settings.loop && !state.solfegeAnswered) {
    await startSolfegeTargetLoop(true);
    return;
  }
  audioEngine.stopPlayback();
  state.isPlaying = false;
  if (!state.solfegeAnswered) updatePlayButtonUI(false);

  if (document.getElementById("centralStageCard") && !state.solfegeAnswered) {
    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = tr("GESUCHTER TON", "TARGET NOTE");
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent = tr("Welche Stufe (Do bis Do) hörst du?", "Which scale degree (Do to Do) do you hear?");
  }

  const playId = audioEngine.playbackId;
  audioEngine.playStep(getNotationPlayNotes(ex.targetItem), 0.95, null, "interval");
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playId) return;
    if (!state.solfegeAnswered && !state.isPlaying && !state.listenOnly?.active) {
      showAwaitingAnswerStage(ex);
    }
  }, 950);
}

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

function isCurrentExerciseSolved(ex = state.currentExercise) {
  if (!ex) return false;
  return Boolean(
    state.exerciseSolved ||
    ex.isSolved ||
    state.solfegeAnswered ||
    state.melodyCompleted ||
    state.rhythmDictationCompleted ||
    ex.tapEvaluated ||
    Boolean(ex.entryResult)
  );
}

function clearTransientExerciseWrongMarks() {
  document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
    el.classList.remove("btn-wrong", "btn-correct");
  });
  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-wrong", "key-correct");
  });
  document.getElementById("notationStaffPanel")?.classList.remove("is-wrong", "is-correct");
  document.getElementById("feedbackContainer")?.classList.add("hidden");
  state.lastAnswerWasWrong = false;
  state.wrongAnswerData = null;
  clearWhySoundPick(state.currentExercise);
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

function playNotationSequence(ctx) {
  const { ex, currentId, keepPromptLooping, listenOnlyCycleToken } = ctx;
  const target = ex.targetItem;
  const clefId = target?.clefId || ex.baseClefId || "treble";
  if (state.listenOnly?.active) {
    const targetNotes = getNotationPlayNotes(target);
    setCentralStageMode("stage-target");
    updateStageMascot("listening");
    document.getElementById("stageSubtext").textContent = tr("NUR HÖREN • NOTENLESEN", "LISTEN ONLY • SIGHT-READ");
    document.getElementById("stageMainText").textContent = getLocalizedNotationClefName(clefId);
    document.getElementById("stageFunctionText").textContent = ex.isIntervalReading ? getNotationIntervalPrompt() : ex.isChordReading
      ? tr("Höre den Akkord & schau auf den ersten Akkord links…", "Hear the chord & read the leftmost chord…")
      : tr("Höre den Ton & schau auf die erste Note links…", "Hear the tone & read the leftmost note…");
    if (ex.isIntervalReading) {
      playNotationInterval(targetNotes, target.melodic);
    } else if (shouldPlayCorrectAnswerAudio()) {
      audioEngine.playStep(
        targetNotes,
        ex.isChordReading ? Math.max(1.05, getNotationListenOnlyToneDurationSec()) : getNotationListenOnlyToneDurationSec(),
        null,
        "interval"
      );
    }
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      state.isPlaying = false;
      updatePlayButtonUI(false);
      if (!state.listenOnly?.active || state.listenOnly.token !== listenOnlyCycleToken || state.currentView !== "exercise" || state.currentExercise !== ex) {
        return;
      }
      revealNotationListenOnly(ex, listenOnlyCycleToken);
    }, Math.max(ex.isIntervalReading ? 1050 : 0, getNotationListenOnlyKeyRevealDelayMs()));
    return;
  }

  const previewNotes = state.exam?.active
    ? [NOTATION_CLEFS[clefId]?.anchorNote || "G4"]
    : getNotationPlayNotes(target);
  if (ex.isNotationEntry && !ex.entryResult) audioEngine.playStep([target.tones[0].noteName], 0.75, null, "interval");
  else if ((ex.isIntervalReading || ex.isNotationEntry) && !state.exam?.active) {
    if (ex.isNotationEntry) {
      playNotationEntrySolution(ex);
      scheduleNotationBuildAdvance(ex, true);
    } else playNotationInterval(previewNotes, target.melodic);
  } else audioEngine.playStep(previewNotes, target?.isChord ? 1.15 : 0.95, null, "interval");
  audioEngine.registerTimer(() => {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
  }, target?.isChord || ex.isIntervalReading || ex.isNotationEntry ? 1150 : 980);
}

function playProdToneSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  const isListenOnlyProd = Boolean(state.listenOnly?.active);
  const toneDurSec = isListenOnlyProd ? 1.95 : 1.45;
  const toneWaitMs = isListenOnlyProd ? 2020 : 1520;
  function runProdToneLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

    document.getElementById("barCard_0")?.classList.add("bar-active");
    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = tf("SINUSTON • STUFE {lvl}", "SINE WAVE • LEVEL {lvl}", { lvl: ex.level });
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent =
      tr("Höre genau hin – zu welchem Frequenzband gehört dieser Ton?", "Listen closely — which frequency band does this tone belong to?");

    audioEngine.playProductionTone(ex.targetItem.freqHz, toneDurSec);

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      document.getElementById("barCard_0")?.classList.remove("bar-active");
      if (keepPromptLooping()) {
        audioEngine.registerTimer(() => {
          if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
          runProdToneLoopCycle();
        }, 380);
      } else {
        completePromptPlayback(ex);
      }
    }, toneWaitMs);
  }

  runProdToneLoopCycle();
}

function playProdEqNoiseSequence(ctx) {
  const { ex, currentId, listenOnlyCycleToken } = ctx;
  const isListenOnlyProd = Boolean(state.listenOnly?.active);
  applyProdEqNoiseComparisonUI(ex, isListenOnlyProd);
  audioEngine.startProductionNoiseContinuous({
    freqHz: ex.targetItem.freqHz,
    q: ex.q,
    gainDb: ex.boostDb,
    startBypassed: isListenOnlyProd,
    maxDurationSec: 120,
    onAutoStop: () => {
      if (state.isPlaying && state.currentExercise?.type === "prod-eq-noise") {
        if (!state.listenOnly?.active) {
          completePromptPlayback(ex);
        } else {
          stopPlayback();
        }
      }
    }
  });
  if (isListenOnlyProd) {
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (!state.listenOnly?.active || state.listenOnly.token !== listenOnlyCycleToken || state.currentExercise !== ex) return;
      audioEngine.setProductionNoiseBypass(false);
      applyProdEqNoiseComparisonUI(ex, false);
    }, LISTEN_ONLY_EQ_FLAT_MS);

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (!state.listenOnly?.active || state.listenOnly.token !== listenOnlyCycleToken || state.currentExercise !== ex) return;
      handleListenOnlyPromptEnded(ex);
    }, LISTEN_ONLY_EQ_FLAT_MS + LISTEN_ONLY_EQ_BOOST_MS);
  }
}

function playModesSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  function runModeLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

    document.getElementById("barCard_0")?.classList.add("bar-active");
    document.getElementById("barCard_1")?.classList.remove("bar-active");
    setCentralStageMode("stage-playing");
    updateStageMascot("listening");
    document.getElementById("stageSubtext").textContent = tf("PHASE 1 • {k}", "PHASE 1 • {k}", { k: toAppUpperCase(ex.keyName) });
    document.getElementById("stageMainText").textContent = `${ex.rootLabel}5`;
    document.getElementById("stageFunctionText").textContent =
      tr("Neutrale Grundton-Quinte (ohne Terz) – gleich erklingt der Modus…", "Neutral open fifth (no 3rd) — target mode coming up…");

    audioEngine.playStep(ex.anchorNotes, 0.95, null, "cadence");

    const phase2DelayMs = 1620;
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      document.getElementById("barCard_0")?.classList.remove("bar-active");
      document.getElementById("barCard_1")?.classList.add("bar-active");
      setCentralStageMode("stage-target");
      updateStageMascot("question");
      document.getElementById("stageSubtext").textContent =
        ex.type === "modes-cadence" ? tr("MODALES AKKORDPENDEL", "MODAL CHORD LOOP") : (ex.type === "modes-char" ? tr("CHARAKTERTON", "COLOR TONE") : tr("KIRCHENTONART", "SCALE MODE"));
      document.getElementById("stageMainText").textContent = "?";
      document.getElementById("stageFunctionText").textContent =
        ex.type === "modes-cadence"
          ? tr("Welcher modale Klang prägt diese Akkordfolge?", "Which modal sound colors this progression?")
          : tr("Welche Tonleiter bzw. Klangfarbe hörst du?", "Which mode or tonal color do you hear?");
    }, phase2DelayMs);

    const patternDurMs = playModeExercisePattern(ex, ex.targetItem, phase2DelayMs);
    const cycleEndMs = phase2DelayMs + patternDurMs + 220;

    // Optional: Bezugsgrundton (Grundton des Modus) als Fläche unter dem ganzen Durchlauf
    if (state.settings.modesRootPad && !state.exam?.active) {
      audioEngine.playRootPad(
        [midiToNote(ex.rootMidi - 12), midiToNote(ex.rootMidi)],
        (cycleEndMs + 300) / 1000
      );
    }

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      document.getElementById("barCard_0")?.classList.remove("bar-active");
      document.getElementById("barCard_1")?.classList.remove("bar-active");
      if (keepPromptLooping()) {
        audioEngine.registerTimer(() => {
          if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
          runModeLoopCycle();
        }, 420);
      } else {
        completePromptPlayback(ex);
      }
    }, cycleEndMs);
  }

  runModeLoopCycle();
}

function playRhythmMeterSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  function runMeterLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    const { events, barMs, totalMs } = buildRhythmMeterEvents(ex.targetItem.key, state.activeBpm, 2, false);
    const audioEpochSec = getAudioClockSec();
    const baseAudioSec = audioEpochSec + 0.04;
    audioEngine.playRhythmSequence(events, baseAudioSec);

    for (let bar = 0; bar < 2; bar++) {
      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        for (let i = 0; i < 2; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === bar);
        }
        setCentralStageMode("stage-target");
        updateStageMascot("question");
        document.getElementById("stageSubtext").textContent = tf("METRUM • TAKT {n}/2", "METER • BAR {n}/2", { n: bar + 1 });
        document.getElementById("stageMainText").textContent = "?";
        document.getElementById("stageFunctionText").textContent = tr("Achte auf die betonte Eins – welche Taktart erklingt?", "Feel the accented downbeat — which meter do you hear?");
      }, 40 + Math.round(bar * barMs));
    }

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (keepPromptLooping()) {
        runMeterLoopCycle();
      } else {
        completePromptPlayback(ex);
      }
    }, 40 + Math.round(totalMs));
  }

  runMeterLoopCycle();
}

function getDictationPulse(beats, beatMs, start = 0, countIn = true) {
  return Array.from({ length: beats }, (_, i) => [
    Math.round((start + i) * beatMs), i ? "tick" : "accent",
    countIn ? (i ? 0.7 : 0.92) : (i ? 0.32 : 0.48)
  ]);
}

// Gemeinsame Zeitachse in Pulsen, auch im 6/8-Takt (zwei punktierte Viertel).
function planRhythmBars(count, beats, guided, singleIndex = null, countIn = true) {
  const all = Array.from({ length: count }, (_, i) => i);
  return planBarPasses(singleIndex !== null ? [[singleIndex]]
    : guided ? [all, ...all.map(i => [i]), all] : [all], beats, countIn);
}

/** Durchgänge (Listen von Takt-Indizes) mit Einzähler und je einem Takt Schreibpause dazwischen */
function planBarPasses(groups, beats, countIn = true) {
  const bars = [];
  const passes = [];
  let cursor = 0;
  groups.forEach((group, pass) => {
    if (pass) cursor += beats; // Schreibpause
    const countInStart = cursor;
    if (countIn) {
      bars.push({ index: null, start: cursor });
      cursor += beats;
    }
    passes.push({ group, countInStart, start: cursor });
    group.forEach(index => {
      bars.push({ index, start: cursor });
      cursor += beats;
    });
  });
  return { bars, passes, totalBeats: cursor };
}

function scheduleRhythmBars(plan, cells, beats, beatMs, base, currentId) {
  const pulses = [];
  for (const { index, start } of plan.bars) {
    pulses.push(...getDictationPulse(beats, beatMs, start, index === null));
    if (index === null) continue;
    const cell = cells[index];
    if (!cell?.durations) continue;
    // Kurzer Vorlauf statt die gesamte, teils über 30 s lange Folge vorzuplanen.
    cell.offsets.forEach((offset, i) => {
      const ms = (start + offset) * beatMs;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep(["C5"], cell.durations[i] * beatMs / 1000 * 0.92, null, "melody-note",
          { atTime: base + ms / 1000, velocity: 0.88 });
      }, Math.max(0, ms - 110));
    });
  }
  audioEngine.playRhythmSequence(pulses, base);
}

function playRhythmBars(ex, currentId, singleIndex = null) {
  const beatMs = 60000 / (state.activeBpm || 90);
  const beats = ex.beatsPerBar;
  const guided = state.settings.rhythmDictationGuided && !state.exam?.active && !ex.isTutorialDemo;
  const realExam = isRealExamDictation();
  const firstPass = realExam ? state.exam.dictationPass : 0;
  const plan = realExam ? planBarPasses(getRealExamPasses(ex).slice(firstPass), beats)
    : planRhythmBars(ex.rhythmSlots.length, beats, guided, singleIndex);
  const passLabelAt = beat => realExam
    ? getRealExamPassLabel(ex, firstPass + plan.passes.findIndex(p => p.countInStart === beat)) : "";
  if (realExam) keepScreenAwake("exam-dictation", true);
  const highlight = index => ex.rhythmSlots.forEach((_, i) => {
    document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", index === i);
  });
  highlight(null);
  scheduleRhythmBars(plan, ex.rhythmSlots.map(s => s.cell), beats, beatMs, getAudioClockSec() + 0.04, currentId);
  const at = (beat, fn) => audioEngine.registerTimer(() => {
    if (state.isPlaying && audioEngine.playbackId === currentId && state.currentExercise === ex) fn();
  }, 40 + Math.round(beat * beatMs));
  if (realExam) plan.passes.forEach(({ countInStart, start }, i) => {
    at(countInStart, () => markRealExamPass(firstPass + i, false));
    at(start, () => markRealExamPass(firstPass + i, true));
  });
  for (const { index, start } of plan.bars) {
    if (index === null) {
      const countInLabel = passLabelAt(start) || `${tr("Metronom", "Metronome")} · ${ex.meterKey}`;
      for (let b = 0; b < beats; b++) at(start + b, () => {
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = countInLabel;
        document.getElementById("stageMainText").textContent = `${b + 1} / ${beats}`;
        document.getElementById("stageFunctionText").textContent = getRhythmBarPrompt();
      });
      continue;
    }
    at(start, () => {
      const slot = ex.rhythmSlots[index];
      highlight(index);
      setCentralStageMode(slot.solved ? "stage-playing" : "stage-target");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = rhythmBarPosition(ex, index);
      document.getElementById("stageMainText").textContent = slot.solved ? slot.cell.short : "?";
      document.getElementById("stageFunctionText").textContent = getRhythmBarPrompt();
    });
    at(start + beats, () => highlight(null));
  }
  at(plan.totalBeats, () => {
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (isExerciseTutorialRunning()) onExerciseTutorialPlaybackEnded(ex);
    else if (state.listenOnly?.active) handleListenOnlyPromptEnded(ex);
    else if (!state.rhythmDictationCompleted) showAwaitingAnswerStage(ex);
  });
}

function playRhythmDictationSequence(ctx) {
  const { ex, currentId } = ctx;
  if (ex.byBar) return playRhythmBars(ex, currentId);
  const beatMs = 60000 / (state.activeBpm || 90);
  const barMs = 4 * beatMs;
  const events = [];

  for (let b = 0; b < 4; b++) {
    events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.92 : 0.7]);
  }
  for (let b = 0; b < 4; b++) {
    events.push([Math.round(barMs + b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.48 : 0.34]);
  }
  ex.rhythmSlots.forEach((slot, idx) => {
    slot.cell.offsets.forEach(off => {
      events.push([Math.round(barMs + (idx + off) * beatMs), "clave", 0.96]);
    });
  });

  const baseAudioSec = getAudioClockSec() + 0.04;
  audioEngine.playRhythmSequence(events, baseAudioSec);

  ex.rhythmSlots.forEach((_, i) => {
    document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
  });

  for (let b = 0; b < 4; b++) {
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tf("VORZÄHLER ({n}/4)", "COUNT-IN ({n}/4)", { n: b + 1 });
      document.getElementById("stageMainText").textContent = `${b + 1}`;
      document.getElementById("stageFunctionText").textContent = tf("Tempo {bpm} BPM – gleich folgt die Clave", "Tempo {bpm} BPM — clave entering next", { bpm: state.activeBpm });
    }, 40 + Math.round(b * beatMs));
  }

  ex.rhythmSlots.forEach((slot, idx) => {
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      for (let i = 0; i < ex.rhythmSlots.length; i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === idx);
      }
      setCentralStageMode(slot.solved ? "stage-playing" : "stage-target");
      updateStageMascot(slot.solved ? "listening" : "question");
      document.getElementById("stageSubtext").textContent = tf("RHYTHMUS • SCHLAG {n}/4", "RHYTHM • BEAT {n}/4", { n: idx + 1 });
      document.getElementById("stageMainText").textContent = slot.solved ? slot.cell.short : "?";
      document.getElementById("stageFunctionText").textContent = slot.solved
        ? tf("Bereits gelöst ({lbl})", "Already solved ({lbl})", { lbl: slot.cell.label })
        : tr("Welcher Rhythmus-Baustein erklingt auf diesem Schlag?", "Which rhythm cell plays on this beat?");
    }, 40 + Math.round(barMs + idx * beatMs));
  });

  audioEngine.registerTimer(() => {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    for (let i = 0; i < ex.rhythmSlots.length; i++) {
      document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
    }
    state.isPlaying = false;
    updatePlayButtonUI(false);

    if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) {
      onExerciseTutorialPlaybackEnded(ex);
    } else if (state.listenOnly?.active) {
      handleListenOnlyPromptEnded(ex);
    } else if (!state.rhythmDictationCompleted) {
      showAwaitingAnswerStage(ex);
    }
  }, 40 + Math.round(2 * barMs + 80));

}

async function playRhythmTapSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  if (state.listenOnly?.active) {
    await playRhythmTapDemoOnly({ fromListenOnly: true, token: state.listenOnly.token });
    return;
  }
  ex.tapEvaluated = false;
  ex.lastEvaluation = null;
  document.getElementById("rhythmTapTimeline")?.remove();
  queueFitExerciseLayout(true);

  const beatMs = 60000 / (state.activeBpm || 90);
  const beatsPerBar = ex.beatsPerBar;
  const barMs = beatsPerBar * beatMs;
  const isReadMode = Boolean(ex.readMode);
  const playerBarIdx = isReadMode ? 1 : 2; // Vom Blatt: kein Demo-Takt
  const badge = document.getElementById("targetBarBadge");
  if (badge) badge.textContent = getRhythmTapHeaderBadge(ex);

  ex.tapSlots.forEach((slot, i) => {
    const card = document.getElementById(`barCard_${i}`);
    if (card) {
      card.className = `bar-card${ex.blind ? " melody-slot-pending" : ""}`;
      const lbl = card.querySelector(".bar-label");
      if (lbl) lbl.textContent = slot.cell.short;
    }
  });

  const events = [];
  // Takt 1: Vorzähler
  for (let b = 0; b < beatsPerBar; b++) {
    events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.94 : 0.72]);
  }
  // Takt 2: Demo (leiser Referenz-Puls + Clave-Muster) – entfällt beim Lesen vom Blatt
  if (!isReadMode) {
    for (let b = 0; b < beatsPerBar; b++) {
      events.push([Math.round(barMs + b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.55 : 0.36]);
    }
  }
  const expectedEvents = [];
  ex.tapSlots.forEach((slot, beatIdx) => {
    slot.cell.offsets.forEach(off => {
      const relMs = Math.round((beatIdx + off) * beatMs);
      expectedEvents.push({ relMs, beatIdx, offset: off, cellKey: slot.cellKey });
      if (!isReadMode) events.push([Math.round(barMs + relMs), "clave", 0.96]);
    });
  });
  // Eingabe-Takt: Metronom-Klick (nur wenn aktiviert und NICHT Blindflug)
  if (!ex.blind && state.settings.rhythmTapClick) {
    for (let b = 0; b < beatsPerBar; b++) {
      events.push([Math.round(playerBarIdx * barMs + b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.65 : 0.48]);
    }
  }

  const audioEpochSec = getAudioClockSec();
  const baseAudioSec = audioEpochSec + 0.05;
  const wallEpochMs = Date.now();

  state.rhythmTapSession = {
    playbackId: currentId,
    phase: "counting",
    audioEpochSec: audioEpochSec,
    baseAudioSec: baseAudioSec,
    playerBarAudioStartSec: baseAudioSec + (playerBarIdx * barMs) / 1000,
    playerBarWallStartMs: wallEpochMs + Math.round(50 + playerBarIdx * barMs),
    barMs: barMs,
    beatMs: beatMs,
    beatsPerBar: beatsPerBar,
    expectedEvents: expectedEvents,
    tapsMs: [],
    ended: false
  };

  audioEngine.playRhythmSequence(events, baseAudioSec);

  const padBtn = document.getElementById("rhythmTapPadBtn");
  const padTitle = document.getElementById("rhythmPadTitle");
  const padSub = document.getElementById("rhythmPadSub");
  padBtn?.classList.remove("is-ready", "is-hit");
  padBtn?.classList.add("is-counting");
  document.getElementById("skipBtn")?.classList.remove("is-next-ready");
  // Bliebe der Fokus auf „Abspielen“, stoppte die Leertaste die Runde, statt zu tippen
  if (document.activeElement?.id === "playBtn") padBtn?.focus({ preventScroll: true });

  // Erst beim jeweiligen Einsatz mit der hörbaren Uhr abgleichen. Beim Start des
  // Audiokontexts ist der Ausgabezeitstempel oft noch nicht verfügbar.
  function scheduleTapCue(callback, delayMs) {
    const extraMs = loadTapLatencyExtraMs() ?? 0;
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      const elapsedMs = (getAudibleAudioClockSec() - audioEpochSec) * 1000 - extraMs;
      const remainingMs = Math.round(delayMs - elapsedMs);
      if (remainingMs > 0 && getTapAudioContext()?.state === "running") {
        audioEngine.registerTimer(callback, remainingMs);
      } else {
        callback();
      }
    }, Math.max(0, delayMs + extraMs));
  }

  for (let b = 0; b < beatsPerBar; b++) {
    scheduleTapCue(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tf("VORZÄHLER • {m}", "COUNT-IN • {m}", { m: ex.meterKey });
      document.getElementById("stageMainText").textContent = `${b + 1}`;
      document.getElementById("stageFunctionText").textContent = isReadMode
        ? tr("Lies den Rhythmus mit – nach dem Vorzähler tippst du ihn zum Metronom", "Read along — after the count-in, tap it with the metronome")
        : tr("Merke dir den Puls – gleich folgt die Demo", "Lock into the pulse — demo coming up next");
      if (padTitle) padTitle.textContent = tf("Vorzähler: {n}", "Count-in: {n}", { n: b + 1 });
      if (padSub) padSub.textContent = isReadMode
        ? tr("Gleich geht's los – Einsatz auf der Eins!", "Get ready — come in on beat one!")
        : tr("Noch warten – erst zuhören", "Wait — listen first");
    }, 50 + Math.round(b * beatMs));

    if (isReadMode) continue;
    scheduleTapCue(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (state.rhythmTapSession?.playbackId === currentId) {
        state.rhythmTapSession.phase = "demo";
      }
      for (let i = 0; i < beatsPerBar; i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === b);
      }
      document.getElementById("stageSubtext").textContent = tf("VORSPIEL • SCHLAG {n}/{tot}", "DEMO • BEAT {n}/{tot}", { n: b + 1, tot: beatsPerBar });
      document.getElementById("stageMainText").textContent = ex.tapSlots[b].cell.short;
      document.getElementById("stageFunctionText").textContent = tr("Höre zu und bereite deinen Einsatz vor…", "Listen closely and get ready to tap…");
      if (padTitle) padTitle.textContent = b === beatsPerBar - 1
        ? tr("Gleich bist du dran.", "You’re up next.")
        : tf("Demo: Schlag {n}", "Demo: Beat {n}", { n: b + 1 });
      if (padSub) padSub.textContent = tr("Danach sofort nachklopfen!", "Tap right back after this!");
    }, 50 + Math.round(barMs + b * beatMs));
  }

  // Leicht vorgezogener Start der „listen“-Phase (-140 ms vor dem Eingabe-Takt), damit minimal verfrühte Schläge auf die 1 zählen
  const listenGateDelayMs = Math.max(20, 50 + Math.round(playerBarIdx * barMs - 140));
  scheduleTapCue(() => {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    if (state.rhythmTapSession?.playbackId === currentId) {
      state.rhythmTapSession.phase = "listen";
    }
    padBtn?.classList.remove("is-counting");
    padBtn?.classList.add("is-ready");
    if (padTitle) padTitle.textContent = isReadMode
      ? (ex.blind ? tr("Blindflug: Jetzt vom Blatt tappen!", "Blind Mode: Tap from the page!") : tr("Jetzt vom Blatt tappen!", "Tap what you read!"))
      : (ex.blind ? tr("Blindflug: Jetzt klopfen!", "Blind Mode: Tap Now!") : tr("Jetzt nachklopfen!", "Tap It Back Now!"));
    if (padSub) padSub.textContent = getTapPadHint();

    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = ex.blind ? tr("BLINDFLUG • DEIN EINSATZ!", "BLIND MODE • YOUR TURN!") : tr("DEIN EINSATZ!", "YOUR TURN!");
    document.getElementById("stageMainText").textContent = tr("Klopfen!", "Tap!");
    document.getElementById("stageFunctionText").textContent = ex.blind
      ? tr("Kein Klick, keine Anzeige – zähle im Kopf weiter!", "No click, no display — keep counting silently!")
      : (isReadMode
          ? tf("Tippe den notierten Rhythmus im {m}-Takt zum Metronom.", "Tap the written rhythm in {m} time with the metronome.", { m: ex.meterKey })
          : tf("Klopfe das Muster im {m}-Takt nach.", "Tap the pattern back in {m} time.", { m: ex.meterKey }));

    if (ex.blind && !isReadMode) {
      for (let i = 0; i < beatsPerBar; i++) {
        const card = document.getElementById(`barCard_${i}`);
        card?.classList.remove("bar-active");
        card?.classList.add("rhythm-blind");
      }
    }
  }, listenGateDelayMs);

  if (!ex.blind) {
    for (let b = 0; b < beatsPerBar; b++) {
      scheduleTapCue(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        for (let i = 0; i < beatsPerBar; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === b);
        }
      }, 50 + Math.round(playerBarIdx * barMs + b * beatMs));
    }
  }

  const roundEndMs = 50 + Math.round((playerBarIdx + 1) * barMs + ex.toleranceMs * 1.45);
  scheduleTapCue(() => {
    if (audioEngine.playbackId !== currentId) return;
    finishRhythmTapRound();
  }, roundEndMs);

}

function playRhythmGrooveSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  function runGrooveLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    const { events, totalMs, barMs } = buildRhythmGrooveEvents(ex, null, state.activeBpm);
    const baseAudioSec = getAudioClockSec() + 0.04;
    audioEngine.playRhythmSequence(events, baseAudioSec);

    const barCount = ex.bars.length;
    for (let bar = 0; bar < barCount; bar++) {
      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        for (let i = 0; i < barCount; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === bar);
        }
        if (ex.grooveKind === "offbeat" && bar === 0) {
          setCentralStageMode("stage-playing");
          updateStageMascot("listening");
          document.getElementById("stageSubtext").textContent = tr("TAKT 1 • REFERENZ-PULS", "BAR 1 • REFERENCE PULSE");
          document.getElementById("stageMainText").textContent = "1–4";
          document.getElementById("stageFunctionText").textContent = tr("Spüre die Zählzeiten – gleich kommt der Cowbell-Akzent", "Feel the beats — cowbell accent coming in Bar 2");
        } else {
          setCentralStageMode("stage-target");
          updateStageMascot("question");
          document.getElementById("stageSubtext").textContent =
            ex.grooveKind === "micro" ? tr("MIKRO-TIMING", "MICRO-TIMING") : (ex.grooveKind === "offbeat" ? tr("TAKT 2 • AKZENT", "BAR 2 • ACCENT") : tf("GROOVE • TAKT {n}/2", "GROOVE • BAR {n}/2", { n: bar + 1 }));
          document.getElementById("stageMainText").textContent = "?";
          document.getElementById("stageFunctionText").textContent =
            ex.grooveKind === "micro"
              ? tr("Höre genau auf die Snare (2 & 4): zu früh, exakt oder zu spät?", "Focus on the snare (2 & 4): ahead, in the pocket, or laid back?")
              : (ex.grooveKind === "offbeat"
                  ? tr("Wo sitzt der Cowbell-Schlag (1, 1-und … 4-und)?", "Where does the cowbell accent fall (1, 1-and … 4-and)?")
                  : tr("Welcher Groove-Charakter erklingt?", "Which groove feel do you hear?"));
        }
      }, 40 + Math.round(bar * barMs));
    }

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (keepPromptLooping()) {
        runGrooveLoopCycle();
      } else {
        completePromptPlayback(ex);
      }
    }, 40 + Math.round(totalMs));
  }

  runGrooveLoopCycle();
}

function playMelodySequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  const bpm = state.activeBpm || 90;
  const beatSec = 60 / bpm;
  const beatMs = Math.round(beatSec * 1000);
  const chordSec = beatSec * 1.45;
  const chordMs = Math.round(chordSec * 1000);
  // Diktat „Wie in der echten Prüfung“: Nach einem Stopp geht es ohne die Kadenz weiter
  const realExam = isRealExamDictation();
  const firstPass = realExam ? state.exam.dictationPass : 0;
  const cadenceBars = firstPass ? [] : ex.cadenceBars;
  const totalChords = cadenceBars.length;
  const slots = ex.melodySlots || [];
  const tot = slots.length || 4;
  const isSteady = ex.melodyStyle === "steady";
  const isDictation = ex.melodyStyle === "dictation";
  const pulseEnabled = Boolean(state.settings.melodyPulse);

  const baseAudioTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const lookaheadMs = 95;

  slots.forEach((_, i) => {
    document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
  });

  cadenceBars.forEach((bar, index) => {
    const chordDelayMs = index * chordMs;
    const chordAudioTime = baseAudioTime + chordDelayMs / 1000;
    const isLastChord = index === totalChords - 1;
    const chordDurSec = chordSec * (isLastChord ? 0.98 : 1.06);

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(bar.notes, chordDurSec, bar.bass, "cadence", {
        phrase: sequencePhrasing("cadence", index, totalChords),
        atTime: chordAudioTime,
        legato: "chord"
      });
    }, Math.max(0, chordDelayMs - lookaheadMs));

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tf("KONTEXT-KADENZ ({n}/4)", "CONTEXT CADENCE ({n}/4)", { n: index + 1 });
      document.getElementById("stageMainText").textContent = bar.symbol;
      document.getElementById("stageFunctionText").textContent = bar.label;
    }, chordDelayMs);
  });

  if (isSteady) {
    const pauseAfterCadenceMs = Math.round(beatSec * 1.35 * 1000);
    const melodyStartMs = totalChords * chordMs + pauseAfterCadenceMs;
    const halfNoteSec = 2 * beatSec;
    const halfNoteMs = Math.round(halfNoteSec * 1000);

    if (pulseEnabled) {
      const steadyClicks = [];
      for (let b = 0; b < tot * 2; b++) {
        steadyClicks.push([
          melodyStartMs + b * beatMs,
          b % 4 === 0 ? "accent" : "tick",
          b % 4 === 0 ? 0.52 : 0.34
        ]);
      }
      audioEngine.playRhythmSequence(steadyClicks, baseAudioTime);
    }

    slots.forEach((slot, idx) => {
      const noteDelayMs = melodyStartMs + idx * halfNoteMs;
      const targetAudioTime = baseAudioTime + noteDelayMs / 1000;
      const isLastNote = idx === slots.length - 1;
      const nextSlot = slots[idx + 1];
      const isRepeat = Boolean(nextSlot && nextSlot.noteName === slot.noteName);
      const halfPlaySec = Math.max(0.32, halfNoteSec * (isLastNote ? 1.02 : (isRepeat ? 0.96 : 1.06)));

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([slot.noteName], halfPlaySec, null, "melody-note", {
          atTime: targetAudioTime,
          phrase: sequencePhrasing("melody", idx, slots.length),
          legato: "melody"
        });
      }, Math.max(0, noteDelayMs - lookaheadMs));

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

        for (let i = 0; i < slots.length; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === idx);
        }

        setCentralStageMode(slot.solved ? "stage-playing" : "stage-target");
        updateStageMascot(slot.solved ? "listening" : "question");
        document.getElementById("stageSubtext").textContent = tf("MELODIE • TON {n}/{tot}", "MELODY • NOTE {n}/{tot}", { n: idx + 1, tot });
        document.getElementById("stageMainText").textContent = slot.solved ? getSolfegeDisplayLabel(slot.syllable) : "?";
        document.getElementById("stageFunctionText").textContent = slot.solved
          ? tf("Bereits gelöst ({note})", "Already solved ({note})", { note: slot.germanNote })
          : (isTempoBpmDisplayEnabled()
              ? tf("Halbe Note ({bpm} BPM) • Höre genau hin", "Half note ({bpm} BPM) • Listen closely", { bpm })
              : tr("Halbe Note • Höre genau hin", "Half note • Listen closely"));
      }, noteDelayMs);
    });

    const melodyEndMs = melodyStartMs + slots.length * halfNoteMs;
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      for (let i = 0; i < slots.length; i++) {
        document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
      }
      state.isPlaying = false;
      updatePlayButtonUI(false);

      if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) {
        onExerciseTutorialPlaybackEnded(ex);
      } else if (state.listenOnly?.active) {
        handleListenOnlyPromptEnded(ex);
      } else if (!state.melodyCompleted) {
        showAwaitingAnswerStage(ex);
      }
    }, melodyEndMs);

    return;
  }

  // Rhythmische Phrase oder Melodiediktat: 1 Takt Einzähler + samplegenaue WebAudio-Planung
  const beatsPerBar = ex.beatsPerBar || 4;
  const totalMelodyBeats = ex.totalMelodyBeats || 4;
  const pauseAfterCadenceMs = Math.round(beatSec * 0.9 * 1000);
  const introMs = totalChords * chordMs + pauseAfterCadenceMs;
  // Üblich ist ein Durchgang mit allen Tönen, im Diktat „Wie in der echten Prüfung“ kommen die Takte einzeln dazu
  const plan = realExam ? planBarPasses(getRealExamPasses(ex).slice(firstPass), beatsPerBar) : null;
  const passes = plan
    ? plan.passes.map(({ group, countInStart, start }, i) => ({
        pass: firstPass + i, countInMs: introMs + countInStart * beatMs, startMs: introMs + start * beatMs,
        firstBeat: group[0] * beatsPerBar, beats: group.length * beatsPerBar
      }))
    : [{ pass: 0, countInMs: introMs, startMs: introMs + beatsPerBar * beatMs, firstBeat: 0, beats: totalMelodyBeats }];
  const melodyEndMs = passes[passes.length - 1].startMs + Math.round(passes[passes.length - 1].beats * beatMs + 140);
  if (realExam) keepScreenAwake("exam-dictation", true);

  const pulseEvents = [];
  const atStage = (delayMs, fn) => audioEngine.registerTimer(() => {
    if (state.isPlaying && audioEngine.playbackId === currentId) fn();
  }, delayMs);
  const schedulePass = ({ pass, countInMs, startMs: melodyStartMs, firstBeat, beats }) => {
    const notes = realExam ? slots.filter(s => s.beatOffset >= firstBeat - 0.01 && s.beatOffset < firstBeat + beats - 0.01) : slots;
    if (realExam) {
      atStage(countInMs, () => markRealExamPass(pass, false));
      atStage(melodyStartMs, () => markRealExamPass(pass, true));
      atStage(melodyStartMs + beats * beatMs, () => {
        slots.forEach((_, i) => document.getElementById(`barCard_${i}`)?.classList.remove("bar-active"));
      });
    }
    for (let b = 0; b < beatsPerBar; b++) {
      const clickDelayMs = countInMs + b * beatMs;
      pulseEvents.push([clickDelayMs, b === 0 ? "accent" : "tick", b === 0 ? 0.68 : 0.44]);
      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = realExam ? getRealExamPassLabel(ex, pass)
          : tf("EINZÄHLER • {meter}", "COUNT-IN • {meter}", { meter: ex.meterKey || "4/4" });
        document.getElementById("stageMainText").textContent = String(b + 1);
        document.getElementById("stageFunctionText").textContent = tr("Fühle den Puls… gleich startet die Melodie", "Feel the pulse… melody enters on 1");
      }, clickDelayMs);
    }

    if (pulseEnabled) {
      const totalClicks = Math.ceil(beats);
      for (let b = 0; b < totalClicks; b++) {
        pulseEvents.push([
          melodyStartMs + b * beatMs,
          b % beatsPerBar === 0 ? "accent" : "tick",
          b % beatsPerBar === 0 ? 0.56 : 0.36
        ]);
      }
    }

    notes.forEach((slot, noteIdx) => {
      const idx = slots.indexOf(slot);
      const slotOffsetBeats = (Number(slot.beatOffset) || 0) - firstBeat;
      const slotDurBeats = Number(slot.durationBeats) || 1;
      const offsetMs = Math.round(slotOffsetBeats * beatMs);
      const noteDelayMs = melodyStartMs + offsetMs;
      const timerAudioDelayMs = Math.max(0, noteDelayMs - lookaheadMs);
      const targetAudioTime = baseAudioTime + noteDelayMs / 1000;
      const nextSlot = notes[noteIdx + 1];
      const hasImmediateNext = Boolean(
        nextSlot && Math.abs((Number(nextSlot.beatOffset) || 0) - firstBeat - (slotOffsetBeats + slotDurBeats)) < 0.06
      );
      const isRepeat = Boolean(hasImmediateNext && nextSlot.noteName === slot.noteName);
      const gateFactor = hasImmediateNext ? (isRepeat ? 0.95 : 1.06) : 0.97;
      const durSec = Math.max(0.16, slotDurBeats * beatSec * gateFactor);
      const rDef = getLocalizedMelodyRhythmValue(slot.rhythmKey);

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([slot.noteName], durSec, null, "melody-note", {
          atTime: targetAudioTime,
          phrase: sequencePhrasing("melody", noteIdx, notes.length, slotOffsetBeats),
          velocity: slot.velocity || 0.88,
          legato: "melody"
        });
      }, timerAudioDelayMs);

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        for (let i = 0; i < slots.length; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === idx);
        }
        setCentralStageMode(slot.solved ? "stage-playing" : "stage-target");
        updateStageMascot(slot.solved ? "listening" : "question");
        document.getElementById("stageSubtext").textContent = tf("MELODIE • TON {n}/{tot}", "MELODY • NOTE {n}/{tot}", { n: idx + 1, tot });
        document.getElementById("stageMainText").textContent = (slot.pitchSolved || slot.solved)
          ? getSolfegeDisplayLabel(slot.syllable)
          : "?";
        document.getElementById("stageFunctionText").textContent = slot.solved
          ? tf("Bereits gelöst ({note})", "Already solved ({note})", { note: slot.germanNote })
          : (isTempoBpmDisplayEnabled()
              ? (isDictation
                  ? tf("Melodiediktat ({bpm} BPM) • Höre Tonhöhe & Länge", "Melody Dictation ({bpm} BPM) • Hear pitch & length", { bpm })
                  : tf("{rhythm} ({bpm} BPM) • Höre genau hin", "{rhythm} ({bpm} BPM) • Listen closely", { rhythm: rDef.label, bpm }))
              : (isDictation
                  ? tr("Melodiediktat • Höre Tonhöhe & Länge", "Melody Dictation • Hear pitch & length")
                  : tf("{rhythm} • Höre genau hin", "{rhythm} • Listen closely", { rhythm: rDef.label })));
      }, noteDelayMs);
    });
  };
  passes.forEach(schedulePass);
  audioEngine.playRhythmSequence(pulseEvents, baseAudioTime);

  audioEngine.registerTimer(() => {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    for (let i = 0; i < slots.length; i++) {
      document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
    }
    state.isPlaying = false;
    updatePlayButtonUI(false);

    if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) {
      onExerciseTutorialPlaybackEnded(ex);
    } else if (state.listenOnly?.active) {
      handleListenOnlyPromptEnded(ex);
    } else if (!state.melodyCompleted) {
      showAwaitingAnswerStage(ex);
    }
  }, melodyEndMs);

}

function playSolfegeSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  ex.solfegePromptPlayed = false;
  const beatSec = 60 / state.activeBpm;
  // Jeder Akkord der Kadenz dauert 1,45 Schläge (bei 90 BPM ca. 970 ms pro Akkord)
  const chordSec = beatSec * 1.45;
  const chordMs = Math.round(chordSec * 1000);
  // Nach dem Ausklingen des 4. Akkords folgt eine deutliche Pause (bei 90 BPM ca. 900 ms echte Stille)
  const pauseAfterCadenceMs = Math.round(beatSec * 1.35 * 1000);
  const totalChords = ex.bars.length;
  const baseAudioTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const lookaheadMs = 85;

  ex.bars.forEach((bar, index) => {
    const chordDelayMs = index * chordMs;
    const targetAudioTime = baseAudioTime + chordDelayMs / 1000;
    const isLastChord = index === totalChords - 1;
    const chordDurSec = chordSec * (isLastChord ? 0.98 : 1.06);

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(bar.notes, chordDurSec, bar.bass, "cadence", {
        phrase: sequencePhrasing("cadence", index, totalChords),
        atTime: targetAudioTime,
        legato: "chord"
      });
    }, Math.max(0, chordDelayMs - lookaheadMs));

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

      for (let i = 0; i < totalChords; i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === index);
      }

      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = isFirstStepExercise(ex)
        ? tf("AKKORD {n} VON 4", "CHORD {n} OF 4", { n: index + 1 })
        : tf("KONTEXT-KADENZ ({n}/4)", "CONTEXT CADENCE ({n}/4)", { n: index + 1 });
      document.getElementById("stageMainText").textContent = getFirstStepText(ex, "before") ?? bar.symbol;
      document.getElementById("stageFunctionText").textContent = getFirstStepText(ex, "beforeHint") ?? bar.label;
    }, chordDelayMs);
  });

  // Nach deutlicher Pause: Einzelner abgefragter Ton (bei Loop alle 3 s nur Zielton wiederholen)
  const targetDelayMs = totalChords * chordMs + pauseAfterCadenceMs;
  const targetNoteAudioTime = baseAudioTime + targetDelayMs / 1000;

  audioEngine.registerTimer(() => {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    audioEngine.playStep(getNotationPlayNotes(ex.targetItem), 1.15, null, "interval", {
      atTime: targetNoteAudioTime,
      legato: false
    });
  }, Math.max(0, targetDelayMs - lookaheadMs));

  audioEngine.registerTimer(() => {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

    ex.solfegePromptPlayed = true;
    for (let i = 0; i < totalChords; i++) {
      document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
    }

    setCentralStageMode("stage-target");
    updateStageMascot("question");
    document.getElementById("stageSubtext").textContent = tr("GESUCHTER TON", "TARGET NOTE");
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent = getFirstStepText(ex, "prompt") ?? tr("Tippe die Tonstufe auf der Klaviatur an!", "Tap the scale degree on the keyboard!");

    if (keepPromptLooping() && !state.solfegeAnswered) {
      scheduleSolfegeTargetLoopTick(ex, currentId, SOLFEGE_LOOP_INTERVAL_MS);
    } else {
      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        if (keepPromptLooping() && !state.solfegeAnswered) {
          scheduleSolfegeTargetLoopTick(ex, currentId, Math.max(0, SOLFEGE_LOOP_INTERVAL_MS - 1150));
        } else {
          state.isPlaying = false;
          updatePlayButtonUI(false);
          if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) {
            onExerciseTutorialPlaybackEnded(ex);
          } else if (state.listenOnly?.active) {
            handleListenOnlyPromptEnded(ex);
          } else if (!state.solfegeAnswered) {
            showAwaitingAnswerStage(ex);
          }
        }
      }, 1150);
    }
  }, targetDelayMs);

}

function playIntervalMelodicSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  const playHarmonicAfter = Boolean(ex.playHarmonicAfter);
  function runMelodicIntervalLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    const timing = playHarmonicAfter
      ? getMelodicThenHarmonicIntervalTiming(state.activeBpm)
      : getMelodicIntervalTiming(state.activeBpm);
    const { stepMs, note1DurSec, note2DurSec, cycleMs } = timing;
    const baseAudioTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    const lookaheadMs = 85;

    ex.bars.forEach((bar, index) => {
      const delay = index === 0 ? 0 : stepMs;
      const noteDur = index === 0 ? note1DurSec : note2DurSec;
      const targetAudioTime = baseAudioTime + delay / 1000;

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        audioEngine.playStep(bar.notes, noteDur, null, "interval",
          intervalNoteOptions(ex.bars[0]?.notes?.[0], ex.bars[1]?.notes?.[0], index, targetAudioTime));
      }, Math.max(0, delay - lookaheadMs));

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

        for (let i = 0; i < ex.bars.length; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === index);
        }

        if (index === ex.targetIndex) {
          setCentralStageMode("stage-target");
          updateStageMascot("question");
          document.getElementById("stageSubtext").textContent = tf("TON {n} • GESUCHT", "NOTE {n} • TARGET", { n: index + 1 });
          document.getElementById("stageMainText").textContent = "?";
          document.getElementById("stageFunctionText").textContent = (typeof isIntervalPlainLanguageActive === "function" && isIntervalPlainLanguageActive())
            ? getIntervalPlainPromptText(ex.type)
            : tr("Welches Intervall erklingt jetzt?", "Which interval plays now?");
        } else {
          setCentralStageMode("stage-playing");
          updateStageMascot("listening");
          if (!ex.isSolved && typeof renderStageIntervalVisual === "function") {
            renderStageIntervalVisual(ex, { mode: "anchor" });
          }
          document.getElementById("stageSubtext").textContent = tf("TON 1 • {bpm} BPM", "NOTE 1 • {bpm} BPM", { bpm: state.activeBpm });
          document.getElementById("stageMainText").textContent = bar.symbol;
          document.getElementById("stageFunctionText").textContent = bar.label;
        }
      }, delay);
    });

    if (playHarmonicAfter) {
      const harmonicNotes = [ex.bars[0]?.notes?.[0], ex.bars[1]?.notes?.[0]].filter(Boolean);
      const harmonicAudioTime = baseAudioTime + timing.harmonicDelayMs / 1000;

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        if (harmonicNotes.length > 0) {
          audioEngine.playStep(harmonicNotes, timing.harmonicDurSec, null, "interval-harmonic", {
            atTime: harmonicAudioTime,
            legato: false
          });
        }
      }, Math.max(0, timing.harmonicDelayMs - lookaheadMs));

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        for (let i = 0; i < ex.bars.length; i++) {
          document.getElementById(`barCard_${i}`)?.classList.add("bar-active");
        }
        setCentralStageMode("stage-target");
        updateStageMascot("question");
        document.getElementById("stageSubtext").textContent = tr("ZUSAMMENKLANG", "TOGETHER");
        document.getElementById("stageMainText").textContent = "?";
        document.getElementById("stageFunctionText").textContent =
          tr("Beide Töne zusammen – welches Intervall ist es?", "Both notes together — which interval is it?");
      }, timing.harmonicDelayMs);
    }

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (keepPromptLooping()) {
        runMelodicIntervalLoopCycle();
      } else {
        completePromptPlayback(ex);
      }
    }, cycleMs);
  }

  runMelodicIntervalLoopCycle();
}

function playIntervalDroneSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  function runDroneIntervalLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    const { delayMs, pianoDurSec, padDurSec, cycleMs } = getDroneIntervalTiming(state.activeBpm);

    document.getElementById("barCard_0")?.classList.add("bar-active");
    document.getElementById("barCard_1")?.classList.remove("bar-active");
    setCentralStageMode("stage-playing");
    updateStageMascot("listening");
    if (!ex.isSolved && typeof renderStageIntervalVisual === "function") {
      renderStageIntervalVisual(ex, { mode: "anchor" });
    }
    document.getElementById("stageSubtext").textContent = tf("FLÄCHE • {bpm} BPM", "PAD • {bpm} BPM", { bpm: state.activeBpm });
    document.getElementById("stageMainText").textContent = ex.bars[0]?.symbol || "?";
    document.getElementById("stageFunctionText").textContent =
      tr("Streicher-Fläche hält den Grundton – gleich folgt das Klavier…", "Strings pad sustains the root — piano pitch coming up…");

    audioEngine.playDroneIntervalCue(ex.padNotes, [ex.targetItem.targetNote], {
      delayMs,
      padDurSec,
      pianoDurSec,
      onTargetStart: () => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        document.getElementById("barCard_0")?.classList.remove("bar-active");
        document.getElementById("barCard_1")?.classList.add("bar-active");
        setCentralStageMode("stage-target");
        updateStageMascot("question");
        document.getElementById("stageSubtext").textContent = tr("KLAVIER • GESUCHT", "PIANO • TARGET");
        document.getElementById("stageMainText").textContent = "?";
        document.getElementById("stageFunctionText").textContent = (typeof isIntervalPlainLanguageActive === "function" && isIntervalPlainLanguageActive())
          ? getIntervalPlainPromptText("interval-drone")
          : tr("Welches Intervall erklingt über der Grundton-Fläche?", "Which interval plays over the root pad?");
      }
    });

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      document.getElementById("barCard_0")?.classList.remove("bar-active");
      document.getElementById("barCard_1")?.classList.remove("bar-active");
      if (keepPromptLooping()) {
        runDroneIntervalLoopCycle();
      } else {
        completePromptPlayback(ex);
      }
    }, cycleMs);
  }

  runDroneIntervalLoopCycle();
}

function playChordArpeggioSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  function runChordArpeggioLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    const rawNotes = Array.isArray(ex.targetItem?.notes) ? ex.targetItem.notes : [];
    const seqNotes = ex.type === "chord-arp-down" ? [...rawNotes].reverse() : rawNotes;
    const { stepMs, noteDurSec, lastNoteDurSec, cycleMs } = getChordArpeggioPromptTiming(
      seqNotes.length,
      state.activeBpm
    );
    const dirArrow = ex.type === "chord-arp-down" ? "↘" : "↗";
    const baseAudioTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    const lookaheadMs = 85;

    seqNotes.forEach((note, idx) => {
      const delay = idx * stepMs;
      const isLast = idx === seqNotes.length - 1;
      const remainingSec = (seqNotes.length - 1 - idx) * (stepMs / 1000);
      const noteDur = Math.min(1.85, Math.max(isLast ? lastNoteDurSec : noteDurSec, remainingSec + Math.max(0.42, lastNoteDurSec * 0.85)));
      const targetAudioTime = baseAudioTime + delay / 1000;

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([note], noteDur, null, "interval", {
          atTime: targetAudioTime,
          phrase: sequencePhrasing("arpeggio", idx, seqNotes.length),
          legato: false
        });
      }, Math.max(0, delay - lookaheadMs));

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        for (let i = 0; i < ex.bars.length; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === 0);
        }
        setCentralStageMode("stage-target");
        updateStageMascot("question");
        document.getElementById("stageSubtext").textContent = isFirstStepExercise(ex) ? tr("HÖR ZU", "LISTEN") : isTempoBpmDisplayEnabled()
          ? tf("ARPEGGIO {dir} • {bpm} BPM", "ARPEGGIO {dir} • {bpm} BPM", { dir: dirArrow, bpm: state.activeBpm })
          : tf("ARPEGGIO {dir}", "ARPEGGIO {dir}", { dir: dirArrow });
        document.getElementById("stageMainText").textContent = "?";
        document.getElementById("stageFunctionText").textContent = getFirstStepText(ex, "prompt") ?? tr("Welcher Akkord erklingt jetzt?", "Which chord quality plays now?");
      }, delay);
    });

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (keepPromptLooping()) {
        runChordArpeggioLoopCycle();
      } else {
        completePromptPlayback(ex);
      }
    }, cycleMs);
  }

  runChordArpeggioLoopCycle();
}

function playHarmonicBarsSequence(ctx) {
  const { ex, currentId, keepPromptLooping } = ctx;
  // Ablauf für Kadenzen (kompakter Legato-Wechsel), harmonische Intervalle & Akkordtypen
  const totalBars = ex.bars.length;
  let stepScheduleMs;
  let stepDursSec;
  let totalDurationMs;

  const isCadenceType = isCadenceExerciseType(ex.type);
  const hiddenIdx = Array.isArray(ex.hiddenIndices) ? ex.hiddenIndices : null;
  if (isCadenceType) {
    const cadTiming = getCadenceStepTiming(state.activeBpm, state.activeTimeSig);
    stepScheduleMs = ex.bars.map((_, index) => index * cadTiming.stepMs);
    stepDursSec = ex.bars.map((_, index) =>
      index === totalBars - 1 ? cadTiming.finalDurSec : cadTiming.stepDurSec
    );
    totalDurationMs = Math.max(0, totalBars - 1) * cadTiming.stepMs + cadTiming.finalHoldMs;
  } else {
    const beatSec = 60 / state.activeBpm;
    let beatsPerBar = 4;
    if (state.activeTimeSig === "3/4") beatsPerBar = 3;
    if (state.activeTimeSig === "6/8") beatsPerBar = 3;
    if (state.activeTimeSig === "odd") beatsPerBar = 5;

    const barSec = beatsPerBar * beatSec;
    const barMs = barSec * 1000;
    stepScheduleMs = ex.bars.map((_, index) => index * barMs);
    stepDursSec = ex.bars.map(() => barSec * 0.9);
    totalDurationMs = totalBars * barMs;
  }

  function runLoopCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    // Samplegenaue Hardware-Clock-Planung: Audio läuft auch bei DOM-/Layout-Spitzen absolut jitterfrei
    const baseAudioTime = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    const lookaheadMs = 85;

    ex.bars.forEach((bar, index) => {
      const delay = stepScheduleMs[index];
      const stepDur = stepDursSec[index];
      const targetAudioTime = baseAudioTime + delay / 1000;
      const audioTimerDelay = Math.max(0, delay - lookaheadMs);

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        audioEngine.playStep(
          bar.notes,
          stepDur,
          bar.bass,
          ex.type === "interval-harmonic" ? "interval-harmonic" : "cadence",
          {
            atTime: targetAudioTime, legato: isCadenceType ? "chord" : false,
            phrase: isCadenceType ? sequencePhrasing("cadence", index, totalBars) : null
          }
        );
      }, audioTimerDelay);

      audioEngine.registerTimer(() => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;

        for (let i = 0; i < totalBars; i++) {
          document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === index);
        }

        if (hiddenIdx && hiddenIdx.includes(index) && !ex.isSolved) {
          setCentralStageMode("stage-target");
          updateStageMascot("question");
          document.getElementById("stageSubtext").textContent = tf("TAKT {n} • SCHLUSS", "BAR {n} • ENDING", { n: index + 1 });
          document.getElementById("stageMainText").textContent = "?";
          document.getElementById("stageFunctionText").textContent = tr("Wie endet die Phrase?", "How does the phrase end?");
        } else if (hiddenIdx) {
          setCentralStageMode("stage-playing");
          updateStageMascot("listening");
          document.getElementById("stageSubtext").textContent = tf("TAKT {n}", "BAR {n}", { n: index + 1 });
          document.getElementById("stageMainText").textContent = bar.symbol;
          document.getElementById("stageFunctionText").textContent = bar.label;
        } else if (index === ex.targetIndex) {
          setCentralStageMode("stage-target");
          updateStageMascot("question");
          document.getElementById("stageSubtext").textContent = isFirstStepExercise(ex) ? tr("HÖR ZU", "LISTEN") : tf("TAKT {n} • GESUCHT", "BAR {n} • TARGET", { n: index + 1 });
          document.getElementById("stageMainText").textContent = "?";
          document.getElementById("stageFunctionText").textContent = ex.type === "cadence"
            ? tr("Welche Stufe erklingt jetzt?", "Which chord degree plays now?")
            : (ex.type === "chord-inversions"
                ? tr("Welcher Akkordton liegt im Bass?", "Which chord tone is in the bass?")
                : ex.type === "chord-type-inversion"
                ? tr("Welcher Akkord – und welcher Ton im Bass?", "Which chord – and which tone in the bass?")
                : (isChordQualityMode(ex.type)
                    ? getFirstStepText(ex, "prompt") ?? tr("Welcher Akkord erklingt jetzt?", "Which chord quality plays now?")
                    : ((typeof isIntervalPlainLanguageActive === "function" && isIntervalPlainLanguageActive())
                        ? getIntervalPlainPromptText(ex.type)
                        : tr("Welches Intervall erklingt jetzt?", "Which interval plays now?"))));
        } else {
          setCentralStageMode("stage-playing");
          updateStageMascot("listening");
          document.getElementById("stageSubtext").textContent = tf("TAKT {n}", "BAR {n}", { n: index + 1 });
          document.getElementById("stageMainText").textContent = bar.symbol;
          document.getElementById("stageFunctionText").textContent = bar.label;
        }
      }, delay);
    });

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      if (keepPromptLooping()) {
        runLoopCycle();
      } else {
        completePromptPlayback(ex);
      }
    }, totalDurationMs);
  }

  runLoopCycle();
}

const PLAY_SEQUENCE_EXACT_HANDLERS = {
  "prod-tone": playProdToneSequence,
  "prod-eq-noise": playProdEqNoiseSequence,
  "notation-key-id": playNotationTheorySequence,
  "notation-scales": playNotationTheorySequence,
  "notation-meter": playNotationTheorySequence,
  "rhythm-meter": playRhythmMeterSequence,
  "rhythm-dictation": playRhythmDictationSequence,
  "rhythm-tap": playRhythmTapSequence,
  "rhythm-groove": playRhythmGrooveSequence,
  "melody": playMelodySequence,
  "solfege": playSolfegeSequence,
  "interval-melodic": playIntervalMelodicSequence,
  "interval-melodic-down": playIntervalMelodicSequence,
  "interval-drone": playIntervalDroneSequence
};

function dispatchPlaySequence(ctx) {
  const type = ctx.ex?.type || "";
  const registeredPlay = getExerciseModeHandler(type, "play");
  if (typeof registeredPlay === "function") return registeredPlay(ctx);
  if (isNotationStaffMode(type)) return playNotationSequence(ctx);
  if (Object.prototype.hasOwnProperty.call(PLAY_SEQUENCE_EXACT_HANDLERS, type)) {
    return PLAY_SEQUENCE_EXACT_HANDLERS[type](ctx);
  }
  if (type.startsWith("modes-")) return playModesSequence(ctx);
  if (isChordArpeggioMode(type)) return playChordArpeggioSequence(ctx);
  return playHarmonicBarsSequence(ctx);
}

async function playSequence(options = {}) {
  // Tagesrunde & Übe-Mix: direkt nach dem Ende bzw. vor der Einführung einer neuen Übungsart nichts abspielen
  if (typeof shouldBlockDailyRoundPlayback === "function" && shouldBlockDailyRoundPlayback()) return;
  if (typeof shouldBlockPracticeMixPlayback === "function" && shouldBlockPracticeMixPlayback()) return;
  cancelHumPause();
  // „… treffen“: Vorspielen & Zuhören laufen über js/sing-match.js
  if (isSingMatchMode(state.currentExercise?.type)) {
    if (state.currentExercise.isSolved) generateExercise();
    startSingMatchRound({ withPrompt: true });
    return;
  }
  // Aktive MIDI-Spielübungen: Grundton/Referenz anspielen (oder nächste Aufgabe wenn gelöst)
  if (isMidiPlayMode(state.currentExercise?.type)) {
    if (state.exam?.active) {
      if (state.exam.currentAnswered) {
        if (state.exam.feedbackMode === "instant") advanceExamQuestion();
        return;
      }
      if (!tryConsumeExamReplay({ isInitialAuto: Boolean(options.examAutoStart) })) return;
      if (typeof playMidiPlayPrompt === "function") playMidiPlayPrompt(state.currentExercise);
      return;
    }
    if (state.currentExercise.isSolved) generateExercise();
    if (typeof playMidiPlayPrompt === "function") playMidiPlayPrompt(state.currentExercise);
    return;
  }
  if (isNotationSymbolsMode(state.currentExercise?.type)) {
    if (state.exam?.active) {
      if (state.exam.currentAnswered && state.exam.feedbackMode === "instant") {
        advanceExamQuestion();
      }
      return;
    }
    const symEx = state.currentExercise;
    if (symEx?.isSolved) {
      cancelNotationSymbolAdvance(symEx);
      generateExercise();
    } else {
      showNotationSymbolHint(symEx);
    }
    return;
  }
  const ex = state.currentExercise;
  if (!ex) return;
  // Spielzeichen lesen: Der Hauptknopf zeigt einen Hinweis oder geht weiter
  if (ex.type === "tab-symbols" && !isTabSymbolsByEar(ex)) {
    pressTabSymbolsMainButton(ex);
    return;
  }
  const listenOnlyCycleToken = state.listenOnly?.active ? state.listenOnly.token : null;
  const listenGuard = () => listenOnlyCycleToken === null || Boolean(state.listenOnly?.active && state.listenOnly.token === listenOnlyCycleToken);
  const reqGen = ++_playRequestGen;
  const startPlaybackId = audioEngine?.playbackId;
  if (isAuralMode(ex.type) || ex.type === "jazz-voicings" || ex.type === "jazz-progressions" || ex.type === "jazz-phrases" || ex.type === "melody-chords" || isPhraseListeningMode(ex.type) || isTabMode(ex.type) || startsExerciseSilently(ex.type) || ex.byBar || (ex.type === "melody" && !state.exam?.active)) {
    prepareAudioNonBlocking();
    if (state.currentView !== "exercise" || state.currentExercise !== ex || !listenGuard()) return;
  } else if (!(await ensureAudioReadyFor({ exercise: ex, guard: listenGuard, reqGen }))) {
    return;
  } else if (reqGen !== _playRequestGen || audioEngine?.playbackId !== startPlaybackId || state.currentView !== "exercise" || state.currentExercise !== ex || !listenGuard()) {
    return;
  }
  if (state.exam?.active && !tryConsumeExamReplay({ isInitialAuto: Boolean(options.examAutoStart), isPrompt: true })) {
    return;
  }
  audioEngine.stopPlayback();
  markWrongCompareSide(null);
  state.rhythmTapSession = null;
  state.isPlaying = true;
  updatePlayButtonUI(true);

  const currentId = audioEngine.playbackId;
  const keepPromptLooping = () => Boolean(
    state.settings.loop
    && !state.listenOnly?.active
    && !(typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning())
  );


  await dispatchPlaySequence({ ex, currentId, keepPromptLooping, listenOnlyCycleToken });
}

function stopPlayback(options = {}) {
  if (typeof stopStudioCompGrMeterLoop === "function") stopStudioCompGrMeterLoop();
  if (state.currentExercise?.pulseSession) cancelAuralPulse(state.currentExercise);
  _playRequestGen += 1;
  state.isPlaying = false;
  state.rhythmTapSession = null;
  if (typeof abortSingMatchRound === "function") abortSingMatchRound();
  if (!options?.keepRhythmWheel && typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  markWrongCompareSide(null);
  updatePlayButtonUI(false);

  if (state.currentExercise?.type === "prod-eq-noise") {
    state.currentExercise.noiseBypassed = false;
    document.getElementById("tonicRefBtn")?.classList.remove("btn-active");
    const refLbl = document.getElementById("tonicRefLabel");
    if (refLbl) refLbl.textContent = tr("Neutral hören", "Hear Neutral");
  }

  const padBtn = document.getElementById("rhythmTapPadBtn");
  // Auch ein abgebrochener zweiter Versuch setzt Feld und Bühne zurück
  const tapAborted = Boolean(padBtn?.classList.contains("is-counting") || padBtn?.classList.contains("is-ready"));
  if (padBtn) {
    padBtn.classList.remove("is-counting", "is-ready", "is-hit");
    const padTitle = document.getElementById("rhythmPadTitle");
    const padSub = document.getElementById("rhythmPadSub");
    if (padTitle && (tapAborted || !state.currentExercise?.tapEvaluated)) {
      padTitle.textContent = tr("Bereit zum Klopfen", "Ready to Tap");
    }
    if (padSub && (tapAborted || !state.currentExercise?.tapEvaluated)) {
      padSub.textContent = getTapStartHint();
    }
  }

  const tapFinished = state.currentExercise?.type === "rhythm-tap" && state.currentExercise?.tapEvaluated && !tapAborted;
  const symbolSolved = Boolean(state.currentExercise?.isNotationSymbols && state.currentExercise?.isSolved);
  if (!options?.preserveStage && !state.solfegeAnswered && !state.melodyCompleted && !state.rhythmDictationCompleted && !tapFinished && !symbolSolved && !isAuralMode(state.currentExercise?.type) && state.currentExercise?.type !== "jazz-progressions" && state.currentExercise?.type !== "jazz-phrases" && state.currentExercise?.type !== "melody-chords") {
    resetCentralStage();
  }
  const totalBars = state.currentExercise?.bars?.length ?? 4;
  for (let i = 0; i < totalBars; i++) {
    const card = document.getElementById(`barCard_${i}`);
    if (card) {
      card.classList.remove("bar-active", "rhythm-blind");
    }
  }
}

// Einfarbige Vektor-Icons für den Haupt-Transportknopf (.dock-action-btn) – exakt zentriert statt schief sitzender Unicode-/Emoji-Glyphen
const NOTATION_HINT_ICON_SVG = '<svg class="dock-btn-icon dock-btn-icon-lead" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 17.2h6"/><path d="M10 20.5h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.6.9.6 1.4v2h6v-2c0-.5.1-1 .6-1.4A6 6 0 0 0 12 3Z" fill="currentColor" fill-opacity="0.18"/></svg>';
const DOCK_PLAY_ICON_SVG = '<svg class="dock-btn-icon dock-btn-icon-lead" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
const DOCK_STOP_ICON_SVG = '<svg class="dock-btn-icon dock-btn-icon-lead" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="2.6"/></svg>';
const DOCK_PAUSE_ICON_SVG = '<svg class="dock-btn-icon dock-btn-icon-lead" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5.5" y="4" width="4.5" height="16" rx="1.4"/><rect x="14" y="4" width="4.5" height="16" rx="1.4"/></svg>';
const DOCK_NEXT_ICON_SVG = '<svg class="dock-btn-icon dock-btn-icon-trail dock-btn-icon-dir" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
const DOCK_REFRESH_ICON_SVG = '<svg class="dock-btn-icon dock-btn-icon-lead" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.35-5.66"/><path d="M20 4.5v4.6h-4.6"/></svg>';

/** Ersetzt führende Play-/Stop-/Pause- oder nachgestellte Weiter-Unicode-Zeichen durch exakt zentrierte SVGs + optisch ausgerichteten Text-Span. */
function setDockActionButtonContent(btn, rawLabel, options = null) {
  if (!btn) return;
  let text = String(rawLabel || "");
  let leadingIcon = options?.leadingIcon || "";
  let trailingIcon = options?.trailingIcon || "";

  if (!leadingIcon && /^\s*▶\s*/.test(text)) {
    leadingIcon = DOCK_PLAY_ICON_SVG;
    text = text.replace(/^\s*▶\s*/, "");
  } else if (!leadingIcon && /^\s*■\s*/.test(text)) {
    leadingIcon = DOCK_STOP_ICON_SVG;
    text = text.replace(/^\s*■\s*/, "");
  } else if (!leadingIcon && /^\s*⏸\s*/.test(text)) {
    leadingIcon = DOCK_PAUSE_ICON_SVG;
    text = text.replace(/^\s*⏸\s*/, "");
  }

  if (!trailingIcon && /\s*(?:→|←|⏭)\s*$/.test(text)) {
    trailingIcon = DOCK_NEXT_ICON_SVG;
    text = text.replace(/\s*(?:→|←|⏭)\s*$/, "");
  }

  btn.innerHTML = `${leadingIcon}<span class="dock-btn-label">${escapeHtml(text.trim())}</span>${trailingIcon}`;
}

/** Wiedergabe beendet oder gestoppt: Der mitlaufende Takt im Melodie-, Rhythmus- und zweistimmigen Diktat ist nicht mehr markiert. */
function clearDictationBarMark(ex) {
  ex.playingBar = null;
  document.querySelectorAll("#barsGrid .is-playing").forEach(el => el.classList.remove("is-playing"));
}

function updatePlayButtonUI(isPlaying) {
  if (!isPlaying && state.currentExercise?.type === "jazz-phrases" && state.currentExercise.playingBar != null) {
    state.currentExercise.playingBar = null;
    if (state.currentExercise.level >= 2 && typeof renderJazzPhraseView === "function") {
      renderJazzPhraseView({ ex: state.currentExercise });
    }
  }
  if (!isPlaying && state.currentExercise?.type === "jazz-progressions") {
    document.getElementById("tonicRefBtn")?.classList.remove("btn-active");
    document.querySelectorAll("[data-jazz-pos].is-playing").forEach(el => el.classList.remove("is-playing"));
  }
  if (!isPlaying && state.currentExercise?.type === "melody-chords") markMelodyChordBar(null);
  if (!isPlaying && state.currentExercise?.isCadenceDictation) clearCadenceDictationMarks(state.currentExercise);
  if (!isPlaying && state.currentExercise?.isMelodyDictation) setDictationTonicPlaying(state.currentExercise, false);
  if (!isPlaying && state.currentExercise?.playingBar != null) clearDictationBarMark(state.currentExercise);
  if (!isPlaying && isPhraseListeningMode(state.currentExercise?.type)) {
    document.querySelectorAll("#barsGrid .phrase-pulse.active").forEach(el => el.classList.remove("active"));
  }
  if (!isPlaying) endRealExamPlayback();
  const btn = document.getElementById("playBtn");
  if (!btn) return;
  btn.classList.remove("hidden");
  if (state.exam?.active && state.exam.currentAnswered && state.exam.feedbackMode === "instant") {
    const isLast = state.exam.currentIdx >= state.exam.totalQuestions - 1;
    setDockActionButtonContent(btn, isLast ? tr("Auswertung →", "Results →") : tr("Nächste Frage →", "Next Question →"));
    btn.classList.remove("btn-stop");
    return;
  }
  if (state.listenOnly?.active && state.currentView === "exercise") {
    setDockActionButtonContent(btn, tr("■ Stopp", "■ Stop"));
    btn.classList.add("btn-stop");
    return;
  }
  if (state.solfegeAnswered && !isPlaying && state.settings.mode === "solfege") {
    setDockActionButtonContent(btn, tr("Nächste Abfrage", "Next Prompt"), { trailingIcon: DOCK_NEXT_ICON_SVG });
    btn.classList.remove("btn-stop");
    return;
  }
  if (isPlaying) {
    setDockActionButtonContent(btn, tr("■ Stopp", "■ Stop"));
    btn.classList.add("btn-stop");
  } else if (isNotationSymbolsMode(state.currentExercise?.type) || (state.currentExercise?.type === "tab-symbols" && !isTabSymbolsByEar(state.currentExercise))) {
    const symSolved = Boolean(state.currentExercise?.isSolved);
    if (state.exam?.active) {
      btn.classList.toggle("hidden", !(state.exam.currentAnswered && state.exam.feedbackMode === "instant"));
      btn.classList.remove("btn-stop");
    } else {
      btn.classList.remove("hidden");
      if (symSolved) {
        setDockActionButtonContent(btn, tr("Nächste Frage →", "Next Question →"));
      } else {
        setDockActionButtonContent(btn, tr("Hinweis", "Hint"), { leadingIcon: NOTATION_HINT_ICON_SVG });
      }
      btn.classList.remove("btn-stop");
    }
  } else if (state.currentExercise?.type === "tab-chords") {
    btn.classList.remove("hidden", "btn-stop");
    setDockActionButtonContent(btn, tr("▶ Akkord anhören", "▶ Hear Chord"));
  } else if (state.currentExercise?.type === "tab-place") {
    btn.classList.remove("hidden", "btn-stop");
    setDockActionButtonContent(btn, getTabPlaceMainLabel(state.currentExercise));
  } else if (state.currentExercise?.type === "tab-dictation") {
    btn.classList.remove("hidden", "btn-stop");
    setDockActionButtonContent(btn, getTabDictationMainLabel());
  } else if (hasAnswerSoundToggle(state.currentExercise?.type) && !state.currentExercise?.isMelodyDictation) {
    btn.classList.remove("hidden");
    setDockActionButtonContent(btn, state.exam?.active
      ? tr("▶ Ankerton", "▶ Anchor Pitch")
      : state.currentExercise?.isMelodyEntry ? tr("▶ Melodie anhören", "▶ Hear melody")
      : state.currentExercise?.isScaleBuilding ? tr("▶ Tonleiter anhören", "▶ Hear scale")
      : state.currentExercise?.isChordBuilding && state.currentExercise.entryResult ? tr("▶ Akkord anhören", "▶ Hear Chord")
      : state.currentExercise?.isIntervalReading || state.currentExercise?.entryResult ? tr("▶ Intervall anhören", "▶ Hear interval")
      : (isNotationChordMode(state.currentExercise?.type)
          ? tr("▶ Akkord anhören", "▶ Hear Chord")
          : tr("▶ Ton anhören", "▶ Hear Note")));
    btn.classList.remove("btn-stop");
  } else {
    btn.classList.remove("hidden");
    setDockActionButtonContent(btn, isRealExamPaused() ? `▶ ${tr("Weiter hören", "Keep listening")}` : tr("▶ Abspielen", "▶ Play"));
    btn.classList.remove("btn-stop");
  }
}


// Dasselbe Notenmaterial für Vorspiel, Vergleich und Tutorial.
function playNotationTheoryExample(ex, key = ex.reviewKey) {
  if (ex.type === "notation-key-id") {
    const [kind, signature] = key.split(":");
    const minor = kind === "minor";
    const tonic = notationKeyTonic(signature, minor).midi;
    audioEngine.playStep([0, minor ? 3 : 4, 7].map(n => midiToNote(tonic + n)), 1, null, "interval-harmonic");
    return 1100;
  }
  if (ex.type === "notation-meter") {
    const groups = key === ex.reviewKey ? ex.groups : notationMeterBar(key, ex.meterVariant);
    const events = [];
    let time = 0;
    groups.forEach(group => group.forEach((value, i) => {
      if (i === 0) events.push([time, "kick", time === 0 ? 0.9 : 0.55]);
      if (value > 0) events.push([time, "snare", 0.65]);
      time += 250 * Math.abs(value);
    }));
    audioEngine.playRhythmSequence(events);
    return time + 100;
  }
  const notes = notationScaleNotes(key, ex.rootStep);
  const id = audioEngine.playbackId;
  notes.forEach((note, i) => {
    const play = () => {
      if (audioEngine.playbackId === id) audioEngine.playStep([note.noteName], 0.32, null, "interval");
    };
    if (i === 0) play();
    else audioEngine.registerTimer(play, i * 340);
  });
  return notes.length * 340 + 100;
}

function playNotationTheorySequence({ ex, currentId, listenOnlyCycleToken }) {
  const duration = playNotationTheoryExample(ex);
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== currentId || state.currentExercise !== ex) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (isExerciseTutorialRunning()) onExerciseTutorialPlaybackEnded(ex);
    else if (state.listenOnly?.active && state.listenOnly.token === listenOnlyCycleToken) handleListenOnlyPromptEnded(ex);
  }, duration);
}

// ---------- Zentrale Modus-Registrierungen der Kern-Übungen ----------
// Alle Übungsmodi laufen über registerExerciseMode() statt verstreuter if/else-Ketten.
registerExerciseMode("cadence", {
  generate: ({ rootMidi }) => generateCadenceExercise(rootMidi, "major"),
  play: playHarmonicBarsSequence,
  syncHeader: syncCadenceExerciseHeader,
  refreshLabels: refreshCadenceExerciseLabels,
  tutorialGroup: "cadence",
  streakScope: (mode, s) => `${mode}:${s.difficulty}:${s.cadencePos}`
});

registerExerciseMode("cadence-minor", {
  generate: ({ rootMidi }) => generateCadenceExercise(rootMidi, "minor"),
  play: playHarmonicBarsSequence,
  syncHeader: syncCadenceExerciseHeader,
  refreshLabels: refreshCadenceExerciseLabels,
  tutorialGroup: "cadence",
  streakScope: (mode, s) => `${mode}:${s.difficulty}:${s.cadencePos}`
});

registerExerciseMode("cadence-endings", {
  generate: ({ rootMidi }) => generateCadenceEndingExercise(rootMidi, "major"),
  play: playHarmonicBarsSequence,
  syncHeader: syncCadenceEndingExerciseHeader,
  refreshLabels: refreshCadenceEndingExerciseLabels,
  tutorialGroup: "cadence-ending"
});

registerExerciseMode("cadence-endings-minor", {
  generate: ({ rootMidi }) => generateCadenceEndingExercise(rootMidi, "minor"),
  play: playHarmonicBarsSequence,
  syncHeader: syncCadenceEndingExerciseHeader,
  refreshLabels: refreshCadenceEndingExerciseLabels,
  tutorialGroup: "cadence-ending"
});

registerExerciseMode(["interval-melodic", "interval-melodic-down"], {
  generate: ({ rootMidi, mode }) => generateIntervalExercise(rootMidi, mode),
  play: playIntervalMelodicSequence,
  syncHeader: syncIntervalMelodicExerciseHeader,
  refreshLabels: refreshIntervalExerciseLabels,
  tutorialGroup: "interval",
  streakScope: (mode, s) => `${mode}:${getExerciseModeCurrentLevel(mode, s)}${s.intervalMelodicThenHarmonic ? ":combo" : ""}`
});

registerExerciseMode("interval-harmonic", {
  generate: ({ rootMidi, mode }) => generateIntervalExercise(rootMidi, mode),
  play: playHarmonicBarsSequence,
  syncHeader: syncIntervalHarmonicExerciseHeader,
  refreshLabels: refreshIntervalExerciseLabels,
  tutorialGroup: "interval"
});

registerExerciseMode("interval-drone", {
  generate: ({ rootMidi, mode }) => generateIntervalExercise(rootMidi, mode),
  play: playIntervalDroneSequence,
  syncHeader: syncIntervalDroneExerciseHeader,
  refreshLabels: refreshIntervalExerciseLabels,
  tutorialGroup: "interval"
});

registerExerciseMode("interval-custom", {
  generate: ({ rootMidi }) => generateIntervalExercise(rootMidi, "interval-custom"),
  play: (ctx) => (ctx.ex?.type === "interval-harmonic" ? playHarmonicBarsSequence(ctx) : playIntervalMelodicSequence(ctx)),
  syncHeader: syncIntervalHarmonicExerciseHeader,
  refreshLabels: refreshIntervalExerciseLabels,
  tutorialGroup: "interval",
  streakScope: (_mode, s) => `interval-custom:${s.intervalCustomScale}:${s.intervalCustomPlayMode || "melodic"}${s.intervalMelodicThenHarmonic ? ":combo" : ""}`
});

registerExerciseMode(["chord-arp-up", "chord-arp-down"], {
  resolveKey: resolveChordExerciseKey,
  generate: ({ rootMidi, mode }) => generateChordExercise(rootMidi, mode),
  play: playChordArpeggioSequence,
  syncHeader: syncChordQualityExerciseHeader,
  refreshLabels: refreshChordQualityExerciseLabels,
  tutorialGroup: "chord"
});

registerExerciseMode("interval-chords", {
  resolveKey: resolveChordExerciseKey,
  generate: ({ rootMidi, mode }) => generateChordExercise(rootMidi, mode),
  play: playHarmonicBarsSequence,
  syncHeader: syncChordQualityExerciseHeader,
  refreshLabels: refreshChordQualityExerciseLabels,
  tutorialGroup: "chord"
});

registerExerciseMode("chord-inversions", {
  resolveKey: resolveChordExerciseKey,
  generate: ({ rootMidi }) => generateChordInversionExercise(rootMidi),
  play: playHarmonicBarsSequence,
  syncHeader: syncChordInversionsExerciseHeader,
  refreshLabels: refreshChordInversionsExerciseLabels,
  tutorialGroup: "chord"
});

registerExerciseMode("chord-type-inversion", {
  resolveKey: resolveChordExerciseKey,
  generate: ({ rootMidi }) => generateChordTypeInversionExercise(rootMidi),
  play: playHarmonicBarsSequence,
  syncHeader: syncChordTypeInversionExerciseHeader,
  refreshLabels: refreshChordTypeInversionExerciseLabels,
  tutorialGroup: "chord"
});

registerExerciseMode("solfege", {
  resolveKey: resolveSolfegeExerciseKey,
  generate: ({ rootMidi }) => generateSolfegeExercise(rootMidi),
  play: playSolfegeSequence,
  syncHeader: syncSolfegeExerciseHeader,
  refreshLabels: refreshSolfegeExerciseLabels,
  tutorialGroup: "solfege",
  streakScope: (_mode, s) => (
    String(s.solfegeDifficulty) === "17"
      ? `solfege:17:${s.solfegeCustomTonality}:${s.solfegeCustomKey}:${s.solfegeCustomRange}:${s.solfegeCustomOctave}`
      : `solfege:${s.solfegeDifficulty}`
  )
});

registerExerciseMode("melody", {
  resolveKey: resolveMelodyExerciseKey,
  generate: ({ rootMidi }) => generateMelodyExercise(rootMidi),
  play: playMelodySequence,
  syncHeader: ({ ex }) => syncMelodyHeaderAndPromptUI(ex),
  refreshLabels: refreshMelodyExerciseLabels,
  tutorialGroup: (ex) => (ex?.melodyStyle === "dictation" ? "melody-dictation" : "melody"),
  streakScope: (_mode, s) => `melody:${s.melodyStyle}:${s.melodyRange}:${s.melodyKeyMode}:${s.melodyOctaveMode}`
});

registerExerciseMode("rhythm-meter", {
  generate: () => generateRhythmMeterExercise(),
  play: playRhythmMeterSequence,
  syncHeader: syncRhythmMeterExerciseHeader,
  refreshLabels: refreshRhythmMeterExerciseLabels,
  tutorialGroup: "rhythm-choice"
});

registerExerciseMode("rhythm-dictation", {
  generate: () => generateRhythmDictationExercise(),
  play: playRhythmDictationSequence,
  syncHeader: syncRhythmDictationExerciseHeader,
  evaluate: (_ex, selectedKey, btnElement, options) => handleRhythmDictationChoice(selectedKey, btnElement, options),
  refreshLabels: refreshRhythmDictationExerciseLabels,
  tutorialGroup: "rhythm-dictation"
});

registerExerciseMode("rhythm-tap", {
  generate: () => generateRhythmTapExercise(),
  play: playRhythmTapSequence,
  syncHeader: syncRhythmTapExerciseHeader,
  refreshLabels: refreshRhythmTapExerciseLabels,
  tutorialGroup: "rhythm-tap",
  streakScope: (mode, s) => `rhythm-tap:${getExerciseModeCurrentLevel(mode, s)}:${s.rhythmTapReadMode ? "read" : "ear"}`
});

registerExerciseMode("rhythm-groove", {
  generate: () => generateRhythmGrooveExercise(),
  play: playRhythmGrooveSequence,
  syncHeader: syncRhythmGrooveExerciseHeader,
  refreshLabels: refreshRhythmGrooveExerciseLabels,
  tutorialGroup: "rhythm-choice"
});

registerExerciseMode("prod-tone", {
  generate: () => generateProdToneExercise(),
  play: playProdToneSequence,
  syncHeader: syncProdToneExerciseHeader,
  refreshLabels: refreshProdToneExerciseLabels,
  tutorialGroup: "production"
});

registerExerciseMode("prod-eq-noise", {
  generate: () => generateProdEqNoiseExercise(),
  play: playProdEqNoiseSequence,
  syncHeader: syncProdEqNoiseExerciseHeader,
  refreshLabels: refreshProdEqNoiseExerciseLabels,
  tutorialGroup: "production"
});

registerExerciseMode("modes-scale", {
  generate: () => generateModesScaleExercise(),
  play: playModesSequence,
  syncHeader: syncModesExerciseHeader,
  refreshLabels: refreshModesExerciseLabels,
  tutorialGroup: "modes"
});

registerExerciseMode("modes-char", {
  generate: () => generateModesCharExercise(),
  play: playModesSequence,
  syncHeader: syncModesExerciseHeader,
  refreshLabels: refreshModesExerciseLabels,
  tutorialGroup: "modes"
});

registerExerciseMode("modes-cadence", {
  generate: () => generateModesCadenceExercise(),
  play: playModesSequence,
  syncHeader: syncModesExerciseHeader,
  refreshLabels: refreshModesExerciseLabels,
  tutorialGroup: "modes"
});

registerExerciseMode(["notation-treble", "notation-bass", "notation-alto", "notation-tenor", "notation-mixed", "notation-grand"], {
  generate: ({ mode }) => generateNotationExercise(mode),
  play: playNotationSequence,
  syncHeader: syncNotationExerciseHeader,
  evaluate: (ex, selectedKey, btnElement, options) => (
    ex.isChordReading
      ? handleNotationTileChoice(selectedKey, btnElement, options)
      : handleDefaultAnswer(ex, selectedKey, btnElement, options, options.inputPoint)
  ),
  refreshLabels: refreshNotationQueueLocalization,
  tutorialGroup: (ex) => (ex?.isChordReading ? "notation-chords" : "notation-keys")
});

registerExerciseMode("notation-chords", {
  generate: ({ mode }) => generateNotationExercise(mode),
  play: playNotationSequence,
  syncHeader: syncNotationExerciseHeader,
  evaluate: (_ex, selectedKey, btnElement, options) => handleNotationTileChoice(selectedKey, btnElement, options),
  refreshLabels: refreshNotationQueueLocalization,
  tutorialGroup: "notation-chords"
});

if (typeof registerAudioSession === "function") {
  registerAudioSession("playback", {
    order: 100,
    stop: () => stopPlayback(),
    isActive: () => Boolean(typeof state !== "undefined" && (state?.isPlaying || state?.currentExercise?.pulseSession))
  });
  registerAudioSession("listen-only", {
    order: 220,
    stop: () => {
      if (typeof state !== "undefined" && state?.listenOnly?.active) setListenOnlyMode(false);
    },
    isActive: () => Boolean(typeof state !== "undefined" && state?.listenOnly?.active)
  });
}
