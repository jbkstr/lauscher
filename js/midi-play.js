// =====================================================
// AKTIVE MIDI-SPIELÜBUNGEN (js/midi-play.js)
// Phase-2-Unterübungen direkt im jeweiligen Themengebiet:
//  - „Intervalle spielen“        (midi-interval, Kategorie Intervalle)
//  - „Akkorde greifen“           (midi-chord,    Kategorie Akkorde)
//  - „Tonleitern & Modi spielen“ (midi-scale,    Kategorie Tonleitern & Modi)
// Lauscher gibt Grundton und Ziel vor, du spielst die Antwort direkt
// auf deinem MIDI-Instrument. Ohne verbundenes Gerät erscheint eine
// Bildschirm-Klaviatur im Antwortbereich (#solfegeKeyboardWrap.is-midi-fallback).
// =====================================================
"use strict";

const MIDI_PLAY_CONFIG = Object.freeze({
  autoNextDelayMs: 1450,
  // Einschwingzeit für Akkorde am MIDI-Keyboard im Prüfungsmodus (ms ab voller Stimmenzahl)
  examChordSettleMs: 320
});

const _midiPlay = {
  autoNextTimer: 0,
  chordSettleTimer: 0,
  chordSettleArmed: false,
  chordLastFullHeld: [],
  examScaleSteps: [],
  lastPlayedMidi: null,
  fallbackSelectedMidis: new Set(),
  fallbackKbShown: false,
  fallbackKbEx: null,
  lastFallbackRange: null,
  showSolutionHint: false
};

// ---------- Reine, testbare Bewertungsfunktionen ----------

/**
 * Bewertet einen gespielten Ton bei „Intervalle spielen“ (midi-interval).
 * Erwartet die genaue Zielnote (passend zu Grundton + Richtung).
 */
function evaluateMidiIntervalAttempt(task, playedMidi) {
  const rawPlayed = playedMidi === null || playedMidi === undefined ? NaN : Math.round(Number(playedMidi));
  const pMidi = Number.isFinite(rawPlayed) && rawPlayed >= 0 && rawPlayed <= 127 ? rawPlayed : null;
  const rawTarget = task && task.targetMidi !== null && task.targetMidi !== undefined ? Math.round(Number(task.targetMidi)) : NaN;
  const targetMidi = Number.isFinite(rawTarget) && rawTarget >= 0 && rawTarget <= 127 ? rawTarget : null;
  const rawRoot = task && task.rootMidi !== null && task.rootMidi !== undefined ? Math.round(Number(task.rootMidi)) : NaN;
  const rootMidi = Number.isFinite(rawRoot) && rawRoot >= 0 && rawRoot <= 127 ? rawRoot : null;
  if (!task || pMidi === null || targetMidi === null || rootMidi === null) {
    return { ok: false, status: "wrong", playedMidi: pMidi, targetMidi, octaveDiff: 0, playedSemis: 0 };
  }
  const playedSemis = pMidi - rootMidi;

  if (pMidi === targetMidi) {
    return { ok: true, status: "correct", playedMidi: pMidi, targetMidi, octaveDiff: 0, playedSemis };
  }

  const targetPc = ((targetMidi % 12) + 12) % 12;
  const playedPc = ((pMidi % 12) + 12) % 12;
  if (playedPc === targetPc) {
    const octaveDiff = Math.round((pMidi - targetMidi) / 12);
    return { ok: false, status: "wrong-octave", playedMidi: pMidi, targetMidi, octaveDiff, playedSemis };
  }

  return { ok: false, status: "wrong", playedMidi: pMidi, targetMidi, octaveDiff: 0, playedSemis };
}

/**
 * Bewertet eine Menge gleichzeitig gehaltener MIDI-Noten bei „Akkorde greifen“ (midi-chord).
 * Auf Stufe 3 (Umkehrungen) wird zusätzlich der tiefste Ton (Basston) geprüft.
 */
function evaluateMidiChordAttempt(task, heldMidis) {
  if (!task || !Array.isArray(task.targetMidis) || task.targetMidis.length === 0) {
    return { ok: false, status: "incomplete", matchedCount: 0, totalCount: 0, extraMidis: [], missingMidis: [] };
  }
  return evaluateMidiChordMatch(task.targetMidis, heldMidis, {
    requireExactMidis: false,
    requireBassPc: task.requireBassPc !== undefined ? task.requireBassPc : null
  });
}

/**
 * Bewertet den nächsten Schritt einer aufwärts gespielten Tonleiter (midi-scale).
 * Schritt 0 akzeptiert den Grundton in beliebiger Oktave und verankert ab dort die Oktavlage,
 * sodass jede weitere Stufe sauber aufwärts erwartet wird.
 */
function evaluateMidiScaleStep(task, stepIdx, playedMidi, anchorMidi = null, options = {}) {
  const rawPlayed = playedMidi === null || playedMidi === undefined ? NaN : Math.round(Number(playedMidi));
  const pMidi = Number.isFinite(rawPlayed) && rawPlayed >= 0 && rawPlayed <= 127 ? rawPlayed : null;
  const rawAnchor = anchorMidi !== null && anchorMidi !== undefined ? Math.round(Number(anchorMidi)) : NaN;
  const safeAnchor = Number.isFinite(rawAnchor) && rawAnchor >= 0 && rawAnchor <= 127 ? rawAnchor : null;
  if (!task || !Array.isArray(task.scaleIntervals) || stepIdx < 0 || stepIdx >= task.scaleIntervals.length || pMidi === null) {
    return { ok: false, status: "wrong", nextAnchorMidi: safeAnchor, expectedMidi: null, expectedPc: null, playedMidi: pMidi };
  }
  const rootPc = ((Math.round(Number(task.rootPc)) % 12) + 12) % 12;
  const interval = Math.round(Number(task.scaleIntervals[stepIdx]));
  const expectedPc = ((rootPc + interval) % 12 + 12) % 12;
  const playedPc = ((pMidi % 12) + 12) % 12;

  if (stepIdx === 0) {
    // options.exactRoot: Start nur auf dem vorgegebenen Grundton (Bildschirm-Klaviatur zeigt genau eine Oktave)
    if (playedPc === rootPc && options.exactRoot && pMidi !== Math.round(Number(task.rootMidi))) {
      const octaveDiff = Math.round((pMidi - Number(task.rootMidi)) / 12);
      return { ok: false, status: "wrong-octave", nextAnchorMidi: null, expectedMidi: task.rootMidi, expectedPc: rootPc, playedMidi: pMidi, octaveDiff };
    }
    if (playedPc === rootPc) {
      return { ok: true, status: "correct", nextAnchorMidi: pMidi, expectedMidi: pMidi, expectedPc: rootPc, playedMidi: pMidi };
    }
    return { ok: false, status: "wrong", nextAnchorMidi: null, expectedMidi: task.rootMidi, expectedPc: rootPc, playedMidi: pMidi };
  }

  const baseAnchor = safeAnchor !== null
    ? safeAnchor
    : Math.round(Number(task.rootMidi));
  const rawExpected = baseAnchor + interval;
  if (!Number.isFinite(rawExpected) || rawExpected < 0 || rawExpected > 127) {
    return { ok: false, status: "wrong", nextAnchorMidi: baseAnchor, expectedMidi: null, expectedPc, playedMidi: pMidi };
  }
  const expectedMidi = rawExpected;

  if (pMidi === expectedMidi) {
    return { ok: true, status: "correct", nextAnchorMidi: baseAnchor, expectedMidi, expectedPc, playedMidi: pMidi };
  }
  if (playedPc === expectedPc) {
    const octaveDiff = Math.round((pMidi - expectedMidi) / 12);
    return { ok: false, status: "wrong-octave", nextAnchorMidi: baseAnchor, expectedMidi, expectedPc, playedMidi: pMidi, octaveDiff };
  }
  return { ok: false, status: "wrong", nextAnchorMidi: baseAnchor, expectedMidi, expectedPc, playedMidi: pMidi };
}

/**
 * Verfehlter Grundton: Oktavlage aus dem übrigen Durchlauf schätzen (Grundton-Oktave mit der
 * kleinsten Abweichung zu allen gespielten Tönen), statt fest die Aufgaben-Oktave anzunehmen.
 * Sonst zählen z. B. am 88-Tasten-Klavier in Oktave 3 alle folgenden richtigen Töne als Oktavfehler.
 */
function inferMidiScaleAnchorMidi(task, intervals, played, fallbackRoot) {
  const rootPc = ((Math.round(Number(task?.rootPc ?? fallbackRoot)) % 12) + 12) % 12;
  const samples = [];
  for (let i = 0; i < intervals.length && i < played.length; i++) {
    const p = played[i] === null || played[i] === undefined ? NaN : Math.round(Number(played[i]));
    if (Number.isFinite(p) && p >= 0 && p <= 127) samples.push({ p, interval: Math.round(Number(intervals[i])) });
  }
  if (!samples.length) return fallbackRoot;
  const ints = intervals.map(n => Math.round(Number(n)) || 0);
  const minInt = ints.length ? Math.min(0, ...ints) : 0;
  const maxInt = ints.length ? Math.max(0, ...ints) : 0;
  let best = fallbackRoot;
  let bestCost = Infinity;
  for (let anchor = rootPc; anchor <= 127; anchor += 12) {
    if (anchor + minInt < 0 || anchor + maxInt > 127) continue;
    const cost = samples.reduce((sum, s) => sum + Math.abs(s.p - (anchor + s.interval)), 0);
    const closerToFallback = Math.abs(anchor - fallbackRoot) < Math.abs(best - fallbackRoot);
    if (cost < bestCost || (cost === bestCost && closerToFallback)) {
      best = anchor;
      bestCost = cost;
    }
  }
  return best;
}

/**
 * Bewertet einen kompletten Tonleiter-Durchlauf im Prüfungsmodus (midi-scale).
 * Die Nutzer spielen die komplette Tonleiter durch; jeder richtige Schritt bringt anteilige Punkte.
 */
function evaluateMidiScaleExamRun(task, playedMidis, options = {}) {
  const intervals = Array.isArray(task?.scaleIntervals) ? task.scaleIntervals : [];
  const total = intervals.length;
  const fallbackRoot = Math.round(Number(task?.rootMidi ?? 60));
  if (!task || total === 0) {
    return { total: 0, correctCount: 0, score: 0, status: "wrong", anchorMidi: fallbackRoot, expectedMidis: [], steps: [], wrongSteps: [] };
  }
  const played = Array.isArray(playedMidis) ? playedMidis : [];
  const ints = intervals.map(n => Math.round(Number(n)) || 0);
  const minInt = ints.length ? Math.min(0, ...ints) : 0;
  const maxInt = ints.length ? Math.max(0, ...ints) : 0;
  const fitsAnchor = a => Number.isFinite(a) && a + minInt >= 0 && a + maxInt <= 127;
  let anchorMidi = null;
  const steps = [];
  const expectedMidis = [];

  for (let i = 0; i < total; i++) {
    const rawPlayed = i < played.length && played[i] !== null && played[i] !== undefined ? Math.round(Number(played[i])) : NaN;
    const pMidi = Number.isFinite(rawPlayed) && rawPlayed >= 0 && rawPlayed <= 127 ? rawPlayed : NaN;
    const stepRes = evaluateMidiScaleStep(task, i, pMidi, anchorMidi, options);
    let firstExpected = null;
    if (i === 0) {
      if (stepRes.ok && fitsAnchor(stepRes.nextAnchorMidi)) {
        anchorMidi = stepRes.nextAnchorMidi;
        firstExpected = Number.isFinite(stepRes.expectedMidi) ? stepRes.expectedMidi : anchorMidi;
      } else {
        // Bildschirm-Klaviatur (exactRoot) zeigt genau eine Oktave: dort gilt die Aufgaben-Oktave
        anchorMidi = options.exactRoot ? fallbackRoot : inferMidiScaleAnchorMidi(task, intervals, played, fallbackRoot);
        firstExpected = anchorMidi;
      }
    }
    const expMidi = i === 0
      ? firstExpected
      : anchorMidi + Math.round(Number(intervals[i]));
    expectedMidis.push(expMidi);
    steps.push({
      stepIdx: i,
      stepNumber: i + 1,
      expectedMidi: expMidi,
      playedMidi: Number.isFinite(pMidi) ? pMidi : null,
      ok: Boolean(stepRes.ok),
      wrongOctave: stepRes.status === "wrong-octave"
    });
  }

  const correctCount = steps.filter(s => s.ok).length;
  const score = Math.round((correctCount / total) * 100) / 100;
  const status = correctCount === total ? "correct" : (correctCount > 0 ? "partial" : "wrong");
  const wrongSteps = steps.filter(s => !s.ok);
  return { total, correctCount, score, status, anchorMidi, expectedMidis, steps, wrongSteps };
}

// ---------- Texte & Zusammenfassungen ----------

function getMidiPlayModeTitle(mode) {
  if (mode === "midi-chord") return tr("Akkorde greifen", "Play Chords");
  if (mode === "midi-scale") return tr("Tonleitern & Modi spielen", "Play Scales & Modes");
  return tr("Intervalle spielen", "Play Intervals");
}

// Beschriftung des Referenzton-Knopfs: Intervall → Ausgangston, Akkord → Basston, Tonleiter → Grundton
function getMidiPlayRefLabel(mode) {
  if (mode === "midi-chord") return tr("Basston", "Bass Note");
  if (mode === "midi-scale") return tr("Grundton", "Root");
  return tr("Ausgangston", "Starting Note");
}

// Eingabe-Hinweis über dem Antwortbereich – je nachdem, ob ein MIDI-Gerät verbunden ist
function getMidiPlayInputPrompt(mode) {
  const connected = typeof isMidiConnected === "function" && isMidiConnected();
  if (mode === "midi-chord") {
    return connected
      ? tr("Greife den Akkord auf deinem Keyboard:", "Play the chord on your keyboard:")
      : tr("Greife den Akkord auf der Klaviatur:", "Play the chord on the keyboard:");
  }
  if (mode === "midi-scale") {
    return connected
      ? tr("Spiele die Tonleiter aufwärts auf deinem Keyboard:", "Play the scale ascending on your keyboard:")
      : tr("Spiele die Tonleiter aufwärts auf der Klaviatur:", "Play the scale ascending on the keyboard:");
  }
  return connected
    ? tr("Spiele das gesuchte Intervall auf deinem Keyboard:", "Play the target interval on your keyboard:")
    : tr("Spiele das gesuchte Intervall auf der Klaviatur:", "Play the target interval on the keyboard:");
}

function getMidiChordLevelLabel(lvl) {
  const names = {
    1: tr("Dur & Moll", "Major & Minor"),
    2: tr("Alle Dreiklänge", "All Triads"),
    3: tr("Umkehrungen", "Inversions"),
    4: tr("Vierklänge (Sept)", "7th Chords")
  };
  return names[lvl] || names[1];
}

function getMidiScaleLevelLabel(lvl) {
  const names = {
    1: tr("Dur & Moll", "Major & Minor"),
    2: tr("7 Kirchentonarten", "All 7 Modes"),
    3: tr("Erweitert (+ Pent./Harm.)", "Extended (+ Pent./Harm.)")
  };
  return names[lvl] || names[1];
}

function getMidiIntervalDirectionLabel(dir = state?.settings?.midiIntervalDirection) {
  if (dir === "down") return tr("Abwärts", "Descending");
  if (dir === "mixed") return tr("Gemischt", "Mixed");
  return tr("Aufwärts", "Ascending");
}

function getMidiPlaySummaryText(mode, includeCategory = true) {
  if (mode === "midi-chord") {
    const lvl = parseInt(state?.settings?.midiChordDifficulty, 10) || 1;
    const detail = `${formatLevelName(lvl)} (${getMidiChordLevelLabel(lvl)})`;
    return includeCategory ? `${getMidiPlayModeTitle(mode)} • ${detail}` : detail;
  }
  if (mode === "midi-scale") {
    const lvl = parseInt(state?.settings?.midiScaleDifficulty, 10) || 1;
    const detail = `${formatLevelName(lvl)} (${getMidiScaleLevelLabel(lvl)})`;
    return includeCategory ? `${getMidiPlayModeTitle(mode)} • ${detail}` : detail;
  }
  const lvl = parseInt(state?.settings?.midiIntervalDifficulty, 10) || 1;
  const lvlText = typeof getSingIntervalLevelLabel === "function"
    ? getSingIntervalLevelLabel(lvl)
    : formatLevelName(lvl);
  const dirText = getMidiIntervalDirectionLabel();
  const detail = `${formatLevelName(lvl)} (${lvlText} • ${dirText})`;
  return includeCategory ? `${getMidiPlayModeTitle(mode)} • ${detail}` : detail;
}

function cancelMidiPlayTimers() {
  if (_midiPlay.autoNextTimer) {
    clearTimeout(_midiPlay.autoNextTimer);
    _midiPlay.autoNextTimer = 0;
  }
  if (_midiPlay.chordSettleTimer) {
    clearTimeout(_midiPlay.chordSettleTimer);
    _midiPlay.chordSettleTimer = 0;
  }
}

function resetMidiPlayRuntimeState() {
  cancelMidiPlayTimers();
  _midiPlay.chordSettleArmed = false;
  _midiPlay.chordLastFullHeld = [];
  _midiPlay.examScaleSteps = [];
  _midiPlay.lastPlayedMidi = null;
  _midiPlay.fallbackSelectedMidis.clear();
  _midiPlay.showSolutionHint = false;
}

function cycleMidiIntervalDirection() {
  const order = ["up", "down", "mixed"];
  const cur = state?.settings?.midiIntervalDirection || "up";
  const next = order[(order.indexOf(cur) + 1) % order.length];
  state.settings.midiIntervalDirection = next;
  if (typeof rememberPracticeProgress === "function") rememberPracticeProgress();
  state.updateHeaderSubtext();
  state.updateQuickStartLabel();
  if (state.currentView === "exercise" && state.currentExercise?.type === "midi-interval") {
    stopPlayback();
    generateExercise();
  }
}

function syncMidiDirChip() {
  const chip = document.getElementById("midiDirChipBtn");
  if (!chip) return;
  const isMidiInt = state?.currentView === "exercise" && state?.currentExercise?.type === "midi-interval";
  chip.classList.toggle("hidden", !isMidiInt);
  if (!isMidiInt) return;
  const dir = state?.settings?.midiIntervalDirection || "up";
  const arrow = dir === "down" ? "↘" : (dir === "mixed" ? "↕" : "↗");
  chip.textContent = `${arrow} ${getMidiIntervalDirectionLabel(dir)}`;
}

// ---------- Aufgaben-Vorspielen ----------

async function playMidiPlayPrompt(ex = state?.currentExercise) {
  if (!ex || !ex.midiTask || !isMidiPlayMode(ex.type)) return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  const task = ex.midiTask;

  if (ex.type === "midi-interval") {
    audioEngine.playStep([midiToNote(task.rootMidi)], 1.05, null, "interval", { velocity: 0.78 });
    return;
  }
  if (ex.type === "midi-chord") {
    // Grundton bzw. tiefsten Ton kurz anspielen als Referenz
    audioEngine.playStep([midiToNote(task.rootMidi)], 0.9, null, "interval", { velocity: 0.74 });
    return;
  }
  if (ex.type === "midi-scale") {
    audioEngine.playStep([midiToNote(task.rootMidi)], 0.95, null, "interval", { velocity: 0.76 });
  }
}

function playMidiPlaySolution(ex = state?.currentExercise) {
  if (!ex || !ex.midiTask || !isMidiPlayMode(ex.type)) return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  const playId = audioEngine.playbackId;
  const task = ex.midiTask;
  _midiPlay.showSolutionHint = true;

  if (!ex.isSolved && typeof resetExerciseStreakOnAttempt === "function") {
    resetExerciseStreakOnAttempt(ex);
  }

  if (ex.type === "midi-interval") {
    const notes = [midiToNote(task.rootMidi), midiToNote(task.targetMidi)];
    audioEngine.playStep([notes[0]], 0.55, null, "interval", intervalNoteOptions(notes[0], notes[1], 0));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playId || state.currentExercise !== ex || state.currentView !== "exercise") return;
      audioEngine.playStep([notes[1]], 0.9, null, "interval", intervalNoteOptions(notes[0], notes[1], 1));
    }, 520);
  } else if (ex.type === "midi-chord") {
    const notes = task.targetMidis.map(m => midiToNote(m));
    audioEngine.playStep(notes, 1.35, null, "chord", { velocity: 0.78 });
  } else if (ex.type === "midi-scale") {
    const stepMs = 240;
    task.scaleMidis.forEach((m, idx) => {
      const fire = () => {
        if (audioEngine.playbackId !== playId || state.currentExercise !== ex || state.currentView !== "exercise") return;
        audioEngine.playStep([midiToNote(m)], 0.35, null, "interval", { velocity: 0.76, phrase: sequencePhrasing("scale", idx, task.scaleMidis.length) });
      };
      if (idx === 0) fire();
      else audioEngine.registerTimer(fire, idx * stepMs);
    });
  }

  renderMidiPlayPad(ex);
}

// ---------- Eingabe-Verarbeitung (MIDI & Bildschirm-Rückfall) ----------

/** Gespieltes Intervall mit Richtung, z. B. „Kleine Terz ↘“. Über die Dezime hinaus zählt es Halbtöne. */
function describePlayedIntervalFromSemis(semis) {
  const abs = Math.abs(Math.round(semis));
  if (abs === 0) return tr("Gleicher Ton", "Same note");
  const key = Object.keys(HARMONIC_DATA.intervals).find(k => HARMONIC_DATA.intervals[k].semitones === abs);
  const name = key ? getLocalizedIntervalDef(key).label : tf("{n} Halbtöne", "{n} semitones", { n: abs });
  return `${name}\u00a0${semis < 0 ? "↘" : "↗"}`;
}

function handleMidiPlaySolved(ex, headline, subline) {
  ex.isSolved = true;
  state.exerciseSolved = true;
  cancelMidiPlayTimers();

  if (typeof noteSessionReviewAnswer === "function") noteSessionReviewAnswer(ex, true);
  if (typeof onExerciseSolvedForScaffold === "function") onExerciseSolvedForScaffold(ex, true);
  const streakRes = typeof recordExerciseStreakSuccess === "function"
    ? recordExerciseStreakSuccess(ex)
    : { count: 0, isMilestone: false };
  if (typeof triggerCelebrationFeedback === "function") {
    const anchorEl = document.getElementById("midiPlayPadWrap") || document.getElementById("centralStageCard");
    triggerCelebrationFeedback(anchorEl, { isMilestone: Boolean(streakRes?.isMilestone) });
  }

  if (document.getElementById("centralStageCard")) {
    setCentralStageMode("stage-correct");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = typeof getPersonalizedCorrectStageSubtext === "function"
      ? getPersonalizedCorrectStageSubtext(tr("SAUBER GESPIELT!", "NICELY PLAYED!"))
      : tr("SAUBER GESPIELT!", "NICELY PLAYED!");
    document.getElementById("stageMainText").textContent = headline;
    document.getElementById("stageFunctionText").textContent = subline;
    announceStageFeedback();
    if (typeof renderStageStreakUI === "function") renderStageStreakUI();
  }

  renderMidiPlayPad(ex);
  syncMidiPlayFallbackKeyboardMarks(ex);

  if (state.settings.autoNextAfterCorrect) {
    _midiPlay.autoNextTimer = setTimeout(() => {
      if (state.currentView === "exercise" && state.currentExercise === ex && ex.isSolved) {
        generateExercise();
      }
    }, holdForStageMoment(MIDI_PLAY_CONFIG.autoNextDelayMs));
  }
}

function playMidiPlayScreenTone(midi, durSec = 0.85) {
  if (typeof audioEngine === "undefined" || !audioEngine) return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  const noteName = typeof midiToNote === "function" ? midiToNote(midi) : null;
  if (!noteName) return;
  audioEngine.playStep([noteName], durSec, null, "interval", { velocity: 0.8 });
}

/**
 * Verarbeitet einen gespielten Ton (MIDI-Taste oder Bildschirm-Klaviatur mit options.fromScreen).
 * Gibt das Bewertungsergebnis zurück (für die Tasten-Rückmeldung der Bildschirm-Klaviatur).
 */
function handleMidiPlayNoteOn(midi, velocity = 90, options = {}) {
  const ex = state?.currentExercise;
  if (!ex || !ex.midiTask || !isMidiPlayMode(ex.type)) return null;
  const fromScreen = Boolean(options.fromScreen);

  // Bildschirm-Tasten klingen immer; MIDI-Tasten nur mit eingeschaltetem App-Klang
  if (fromScreen) playMidiPlayScreenTone(midi);
  else playMidiAppTone(midi, velocity, 0.85);
  _midiPlay.lastPlayedMidi = midi;

  if (typeof handleTutorialMidiNoteOn === "function" && handleTutorialMidiNoteOn(midi, { fromScreen })) {
    return { ok: true, status: "tutorial" };
  }

  const isExam = Boolean(state?.exam?.active);
  if (isExam) {
    return handleMidiPlayExamNoteOn(ex, midi, { fromScreen });
  }

  if (ex.isSolved) return null;

  const task = ex.midiTask;

  // 1) Intervalle spielen
  if (ex.type === "midi-interval") {
    const res = evaluateMidiIntervalAttempt(task, midi);
    if (res.ok) {
      const targetLbl = task.targetLabel || formatMidiNoteDisplay(task.targetMidi);
      handleMidiPlaySolved(
        ex,
        `${task.intervalName} ✓`,
        `${task.rootLabel || formatMidiNoteDisplay(task.rootMidi)} → ${targetLbl}`
      );
      return res;
    }

    if (typeof resetExerciseStreakOnAttempt === "function") resetExerciseStreakOnAttempt(ex);
    if (typeof noteSessionReviewAnswer === "function") noteSessionReviewAnswer(ex, false);

    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      if (res.status === "wrong-octave") {
        const dirWord = res.octaveDiff > 0 ? tr("zu hoch", "too high") : tr("zu tief", "too low");
        document.getElementById("stageSubtext").textContent = tr("RICHTIGER TON, ANDERE OKTAVE", "RIGHT NOTE, WRONG OCTAVE");
        document.getElementById("stageMainText").textContent = `${formatMidiPlayNote(midi)} (${dirWord})`;
        document.getElementById("stageFunctionText").textContent = tf(
          "Gesucht: {dir} ab {root}",
          "Target: {dir} from {root}",
          { dir: task.directionArrow || task.intervalName, root: task.rootLabel || formatMidiNoteDisplay(task.rootMidi) }
        );
      } else {
        const playedName = describePlayedIntervalFromSemis(res.playedSemis);
        document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
        document.getElementById("stageMainText").textContent = `${formatMidiPlayNote(midi)} (${playedName})`;
        const root = task.rootLabel || formatMidiNoteDisplay(task.rootMidi);
        document.getElementById("stageFunctionText").textContent = task.directionArrow
          ? tf("Gesucht: {name} {arrow} ab {root}", "Target: {name} {arrow} from {root}", { name: task.intervalName, arrow: task.directionArrow, root })
          : tf("Gesucht: {dir} ab {root}", "Target: {dir} from {root}", { dir: task.intervalName, root });
      }
      announceStageFeedback();
    }
    renderMidiPlayPad(ex);
    return res;
  }

  // 2) Akkorde greifen
  if (ex.type === "midi-chord") {
    const held = getMidiPlayActiveChordNotes();
    const res = evaluateMidiChordAttempt(task, held);

    if (res.ok) {
      handleMidiPlaySolved(
        ex,
        `${task.chordLabel} ✓`,
        task.toneNamesDisplay
      );
      return res;
    }

    // Vollständig gegriffener, aber falscher Akkord zählt wie ein falscher Tipp (wie bei den anderen Übungen)
    const isWrongAttempt = res.status === "wrong-bass" || (res.status === "wrong-notes" && held.length >= task.targetMidis.length);
    if (isWrongAttempt) {
      if (typeof resetExerciseStreakOnAttempt === "function") resetExerciseStreakOnAttempt(ex);
      if (typeof noteSessionReviewAnswer === "function") noteSessionReviewAnswer(ex, false);
    }

    if (document.getElementById("centralStageCard")) {
      if (res.status === "wrong-bass") {
        setCentralStageMode("stage-wrong");
        updateStageMascot("thinking");
        document.getElementById("stageSubtext").textContent = tr("BASSTON PRÜFEN", "CHECK THE BASS NOTE");
        document.getElementById("stageMainText").textContent = held.map(m => formatMidiPlayNote(m)).join(" · ");
        document.getElementById("stageFunctionText").textContent = tf(
          "Richtige Töne, aber für {inv} muss {bass} ganz unten liegen!",
          "Right notes, but for {inv} the lowest note must be {bass}!",
          { inv: task.inversionLabel, bass: task.expectedBassName }
        );
      } else if (res.status === "wrong-notes" && held.length >= task.targetMidis.length) {
        setCentralStageMode("stage-wrong");
        updateStageMascot("thinking");
        document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
        document.getElementById("stageMainText").textContent = held.map(m => formatMidiPlayNote(m)).join(" · ");
        document.getElementById("stageFunctionText").textContent = tf(
          "Gesucht: {chord} – probiere es nochmal!",
          "Target: {chord} — try again!",
          { chord: task.chordLabel }
        );
      } else {
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = tf("AKKORDTON {found}/{total}", "CHORD TONE {found}/{total}", {
          found: res.matchedCount,
          total: res.totalCount
        });
        document.getElementById("stageMainText").textContent = held.map(m => formatMidiPlayNote(m)).join(" · ");
        document.getElementById("stageFunctionText").textContent = fromScreen || _midiPlay.fallbackSelectedMidis.size > 0
          ? tr("Tippe alle Akkordtöne an – nochmal tippen hebt die Auswahl auf.", "Tap all chord tones — tap again to deselect.")
          : tr("Halte alle Akkordtöne gleichzeitig gedrückt!", "Hold all chord tones together!");
      }
      announceStageFeedback(isWrongAttempt ? {} : { delayMs: A11Y_PROGRESS_DELAY_MS });
    }
    renderMidiPlayPad(ex);
    syncMidiPlayFallbackKeyboardMarks(ex);
    return res;
  }

  // 3) Tonleitern & Modi spielen
  if (ex.type === "midi-scale") {
    const stepIdx = task.currentStep || 0;
    const res = evaluateMidiScaleStep(task, stepIdx, midi, task.anchorMidi, { exactRoot: fromScreen });

    if (res.ok) {
      task.anchorMidi = res.nextAnchorMidi;
      task.currentStep = stepIdx + 1;

      if (task.currentStep >= task.scaleIntervals.length) {
        handleMidiPlaySolved(
          ex,
          `${task.scaleTitle} ✓`,
          task.scaleNoteNames.join(" – ")
        );
        return res;
      }

      if (document.getElementById("centralStageCard")) {
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = tf("TON {n} VON {tot}", "NOTE {n} OF {tot}", {
          n: task.currentStep,
          tot: task.scaleIntervals.length
        });
        document.getElementById("stageMainText").textContent = `${formatMidiPlayNote(midi)} ✓`;
        document.getElementById("stageFunctionText").textContent = tr("Weiter aufwärts zum nächsten Ton!", "Continue upward to the next note!");
        announceStageFeedback({ delayMs: A11Y_PROGRESS_DELAY_MS });
      }
      renderMidiPlayPad(ex);
      syncMidiPlayFallbackKeyboardMarks(ex);
      return res;
    }

    if (typeof resetExerciseStreakOnAttempt === "function") resetExerciseStreakOnAttempt(ex);
    if (typeof noteSessionReviewAnswer === "function") noteSessionReviewAnswer(ex, false);
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      if (res.status === "wrong-octave") {
        document.getElementById("stageSubtext").textContent = tr("RICHTIGER TON, ANDERE OKTAVE", "RIGHT NOTE, WRONG OCTAVE");
        document.getElementById("stageMainText").textContent = formatMidiPlayNote(midi);
        document.getElementById("stageFunctionText").textContent = tf(
          "Spiele den nächsten Ton aufwärts ({note}).",
          "Play the next note upward ({note}).",
          { note: formatMidiPlayNote(res.expectedMidi) }
        );
      } else {
        document.getElementById("stageSubtext").textContent = tf("TON {n} VON {tot} • NOCH NICHT", "NOTE {n} OF {tot} • NOT QUITE", {
          n: stepIdx + 1,
          tot: task.scaleIntervals.length
        });
        document.getElementById("stageMainText").textContent = wrongAnswerText(formatMidiPlayNote(midi));
        document.getElementById("stageFunctionText").textContent = stepIdx === 0
          ? tf("Starte auf dem Grundton {root}!", "Start on the root note {root}!", { root: task.rootName })
          : tr("Prüfe den Abstand zum Ton davor und probiere diesen Ton nochmal.", "Check the distance from the note before and try this note again.");
      }
      announceStageFeedback();
    }
    renderMidiPlayPad(ex);
    return res;
  }
  return null;
}

// ---------- Prüfungs-Eingabelogik (js/exam.js) ----------

function scheduleMidiExamChordSettle(ex, heldSnapshot) {
  if (_midiPlay.chordSettleTimer) {
    clearTimeout(_midiPlay.chordSettleTimer);
    _midiPlay.chordSettleTimer = 0;
  }
  _midiPlay.chordSettleArmed = true;
  _midiPlay.chordLastFullHeld = [...heldSnapshot];
  _midiPlay.chordSettleTimer = setTimeout(() => {
    _midiPlay.chordSettleTimer = 0;
    const exam = state?.exam;
    if (!exam || !exam.active || exam.currentAnswered || state.currentExercise !== ex) return;
    const currentHeld = getMidiPlayActiveChordNotes();
    const finalHeld = currentHeld.length >= ex.midiTask.targetMidis.length
      ? currentHeld
      : (_midiPlay.chordLastFullHeld.length > 0 ? [..._midiPlay.chordLastFullHeld] : currentHeld);
    _midiPlay.chordSettleArmed = false;
    _midiPlay.chordLastFullHeld = [];
    const res = evaluateMidiChordAttempt(ex.midiTask, finalHeld);
    if (typeof handleExamMidiChordAnswer === "function") {
      handleExamMidiChordAnswer(ex, finalHeld, res);
    }
  }, MIDI_PLAY_CONFIG.examChordSettleMs);
}

function submitMidiPlayExamChord() {
  const ex = state?.currentExercise;
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex || ex.type !== "midi-chord" || !ex.midiTask) return;
  const held = getMidiPlayActiveChordNotes();
  if (held.length === 0) return;
  cancelMidiPlayTimers();
  _midiPlay.chordSettleArmed = false;
  _midiPlay.chordLastFullHeld = [];
  const res = evaluateMidiChordAttempt(ex.midiTask, held);
  if (typeof handleExamMidiChordAnswer === "function") {
    handleExamMidiChordAnswer(ex, held, res);
  }
}

function handleMidiPlayExamNoteOn(ex, midi, options = {}) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.midiTask) return null;
  const fromScreen = Boolean(options.fromScreen);
  const task = ex.midiTask;

  // 1) Intervalle spielen: 1 Versuch pro Frage
  if (ex.type === "midi-interval") {
    const res = evaluateMidiIntervalAttempt(task, midi);
    if (typeof handleExamMidiIntervalAnswer === "function") {
      handleExamMidiIntervalAnswer(ex, midi, res, { fromScreen });
    }
    return res;
  }

  // 2) Akkorde greifen: Bildschirm wählt aus + „Antwort prüfen“; MIDI mit kurzer Einschwingzeit
  if (ex.type === "midi-chord") {
    const held = getMidiPlayActiveChordNotes();
    const total = task.targetMidis.length;
    if (fromScreen) {
      if (document.getElementById("centralStageCard")) {
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = tf("GEWÄHLTE TÖNE {n}/{total}", "SELECTED NOTES {n}/{total}", {
          n: held.length,
          total
        });
        document.getElementById("stageMainText").textContent = held.map(m => formatMidiPlayNote(m)).join(" · ");
        document.getElementById("stageFunctionText").textContent = tr(
          "Tippe auf „Antwort prüfen“, sobald dein Akkord steht.",
          "Tap “Check Answer” once your chord is ready."
        );
        announceStageFeedback({ delayMs: A11Y_PROGRESS_DELAY_MS });
      }
      renderMidiPlayPad(ex);
      syncMidiPlayFallbackKeyboardMarks(ex);
      return { ok: false, status: "selecting" };
    }

    const res = evaluateMidiChordAttempt(task, held);
    if (res.ok) {
      cancelMidiPlayTimers();
      _midiPlay.chordSettleArmed = false;
      _midiPlay.chordLastFullHeld = [];
      if (typeof handleExamMidiChordAnswer === "function") {
        handleExamMidiChordAnswer(ex, held, res);
      }
      return res;
    }

    if (held.length >= total) {
      scheduleMidiExamChordSettle(ex, held);
    }

    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tf("GEGRIFFENE TÖNE {n}/{total}", "HELD NOTES {n}/{total}", {
        n: held.length,
        total
      });
      document.getElementById("stageMainText").textContent = held.map(m => formatMidiPlayNote(m)).join(" · ");
      document.getElementById("stageFunctionText").textContent = tr(
        "Halte alle Akkordtöne gleichzeitig gedrückt!",
        "Hold all chord tones together!"
      );
      announceStageFeedback({ delayMs: A11Y_PROGRESS_DELAY_MS });
    }
    renderMidiPlayPad(ex);
    return res;
  }

  // 3) Tonleitern & Modi spielen: Komplett durchspielen mit anteiliger Auswertung am Ende
  if (ex.type === "midi-scale") {
    const stepIdx = _midiPlay.examScaleSteps.length;
    const total = task.scaleIntervals.length;
    if (stepIdx >= total) return null;

    const stepRes = evaluateMidiScaleStep(task, stepIdx, midi, task.anchorMidi, { exactRoot: fromScreen });
    if (stepIdx === 0) {
      task.anchorMidi = stepRes.ok && Number.isFinite(stepRes.nextAnchorMidi)
        ? stepRes.nextAnchorMidi
        : Math.round(Number(task.rootMidi));
    }
    const expMidi = stepIdx === 0
      ? (stepRes.ok && Number.isFinite(stepRes.expectedMidi) ? stepRes.expectedMidi : Math.round(Number(task.rootMidi)))
      : Number(task.anchorMidi) + Number(task.scaleIntervals[stepIdx]);

    _midiPlay.examScaleSteps.push({
      stepIdx,
      stepNumber: stepIdx + 1,
      expectedMidi: expMidi,
      playedMidi: midi,
      ok: Boolean(stepRes.ok),
      wrongOctave: stepRes.status === "wrong-octave"
    });
    task.currentStep = _midiPlay.examScaleSteps.length;

    if (task.currentStep >= total) {
      const playedList = _midiPlay.examScaleSteps.map(s => s.playedMidi);
      const runRes = evaluateMidiScaleExamRun(task, playedList, { exactRoot: fromScreen });
      if (typeof handleExamMidiScaleFinished === "function") {
        handleExamMidiScaleFinished(ex, runRes);
      }
      return stepRes;
    }

    const isBlind = exam.feedbackMode === "blind";
    if (document.getElementById("centralStageCard")) {
      if (isBlind) {
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = tf("TON {n} VON {tot}", "NOTE {n} OF {tot}", {
          n: task.currentStep,
          tot: total
        });
        document.getElementById("stageMainText").textContent = formatMidiPlayNote(midi);
        document.getElementById("stageFunctionText").textContent = tr("Weiter aufwärts zum nächsten Ton!", "Continue upward to the next note!");
      } else if (stepRes.ok) {
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = tf("TON {n} VON {tot}", "NOTE {n} OF {tot}", {
          n: task.currentStep,
          tot: total
        });
        document.getElementById("stageMainText").textContent = `${formatMidiPlayNote(midi, { reveal: true })} ✓`;
        document.getElementById("stageFunctionText").textContent = tr("Weiter aufwärts zum nächsten Ton!", "Continue upward to the next note!");
      } else {
        setCentralStageMode("stage-wrong");
        updateStageMascot("thinking");
        document.getElementById("stageSubtext").textContent = tf("TON {n} VON {tot} • NOCH NICHT", "NOTE {n} OF {tot} • NOT QUITE", {
          n: task.currentStep,
          tot: total
        });
        document.getElementById("stageMainText").textContent = `${formatMidiPlayNote(midi, { reveal: true })} (${tr("Ziel", "Target")}: ${formatMidiPlayNote(expMidi, { reveal: true })})`;
        document.getElementById("stageFunctionText").textContent = tr("Spiele die Tonleiter einfach weiter bis zum Schluss!", "Keep playing the rest of the scale to the end!");
      }
      announceStageFeedback(isBlind || stepRes.ok ? { delayMs: A11Y_PROGRESS_DELAY_MS } : {});
    }
    renderMidiPlayPad(ex);
    syncMidiPlayFallbackKeyboardMarks(ex);
    return stepRes;
  }

  return null;
}

function handleMidiPlayNoteOff(midi) {
  const ex = state?.currentExercise;
  if (!ex || ex.type !== "midi-chord" || ex.isSolved) return;
  const exam = state?.exam;
  if (exam && exam.active && !exam.currentAnswered) {
    const held = getMidiPlayActiveChordNotes();
    if (held.length >= ex.midiTask.targetMidis.length) {
      const res = evaluateMidiChordAttempt(ex.midiTask, held);
      if (res.ok) {
        cancelMidiPlayTimers();
        _midiPlay.chordSettleArmed = false;
        _midiPlay.chordLastFullHeld = [];
        if (typeof handleExamMidiChordAnswer === "function") {
          handleExamMidiChordAnswer(ex, held, res);
        }
        return;
      }
      if (_midiPlay.chordSettleArmed) {
        _midiPlay.chordLastFullHeld = [...held];
      }
    } else if (_midiPlay.chordSettleArmed && held.length === 0) {
      // Alle Tasten nach vollständigem Griff losgelassen → direkt auswerten
      cancelMidiPlayTimers();
      const finalHeld = [..._midiPlay.chordLastFullHeld];
      _midiPlay.chordSettleArmed = false;
      _midiPlay.chordLastFullHeld = [];
      const res = evaluateMidiChordAttempt(ex.midiTask, finalHeld);
      if (typeof handleExamMidiChordAnswer === "function") {
        handleExamMidiChordAnswer(ex, finalHeld, res);
      }
      return;
    }
  }
  renderMidiPlayPad(ex);
}

// Bildschirm-Klaviatur bei „Akkorde greifen“: Tippen wählt einen Ton an bzw. wieder ab
function toggleMidiPlayFallbackChordNote(midi) {
  const ex = state?.currentExercise;
  if (!ex || ex.type !== "midi-chord" || !ex.midiTask) return;
  const isExam = Boolean(state?.exam?.active);
  if (ex.isSolved || (isExam && state.exam.currentAnswered)) {
    playMidiPlayScreenTone(midi);
    return;
  }
  if (_midiPlay.fallbackSelectedMidis.has(midi)) {
    _midiPlay.fallbackSelectedMidis.delete(midi);
    syncMidiPlayFallbackKeyboardMarks(ex);
    if (_midiPlay.fallbackSelectedMidis.size === 0) {
      _midiPlay.lastPlayedMidi = null;
      syncMidiPlayStage(ex);
      renderMidiPlayPad(ex);
    } else {
      const held = getMidiPlayActiveChordNotes();
      if (document.getElementById("centralStageCard")) {
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        if (isExam) {
          document.getElementById("stageSubtext").textContent = tf("GEWÄHLTE TÖNE {n}/{total}", "SELECTED NOTES {n}/{total}", {
            n: held.length,
            total: ex.midiTask.targetMidis.length
          });
          document.getElementById("stageMainText").textContent = held.map(m => formatMidiPlayNote(m)).join(" · ");
          document.getElementById("stageFunctionText").textContent = tr(
            "Tippe auf „Antwort prüfen“, sobald dein Akkord steht.",
            "Tap “Check Answer” once your chord is ready."
          );
        } else {
          const res = evaluateMidiChordAttempt(ex.midiTask, held);
          document.getElementById("stageSubtext").textContent = tf("AKKORDTON {found}/{total}", "CHORD TONE {found}/{total}", {
            found: res.matchedCount,
            total: res.totalCount
          });
          document.getElementById("stageMainText").textContent = held.map(m => formatMidiPlayNote(m)).join(" · ");
          document.getElementById("stageFunctionText").textContent = tr("Tippe alle Akkordtöne an – nochmal tippen hebt die Auswahl auf.", "Tap all chord tones — tap again to deselect.");
        }
      }
      renderMidiPlayPad(ex);
    }
    return;
  }
  _midiPlay.fallbackSelectedMidis.add(midi);
  handleMidiPlayNoteOn(midi, 96, { fromScreen: true });
}

function getMidiPlayActiveChordNotes() {
  const hardwareHeld = typeof getMidiHeldNotesArray === "function" ? getMidiHeldNotesArray() : [];
  const combined = new Set([...hardwareHeld, ..._midiPlay.fallbackSelectedMidis]);
  return Array.from(combined).sort((a, b) => a - b);
}

// ---------- UI-Rendering (#midiPlayPadWrap & Bühne) ----------

function syncMidiPlayStage(ex = state?.currentExercise) {
  if (!ex || !ex.midiTask || !isMidiPlayMode(ex.type)) return;
  const task = ex.midiTask;
  if (!document.getElementById("centralStageCard")) return;
  if (ex.isSolved) return;
  // Läuft die Aufgabe schon (Ton gespielt / Akkordtöne angewählt), die Rückmeldung auf der Bühne stehen lassen,
  // z. B. wenn renderUI durch Theme- oder Sprachwechsel erneut läuft
  if (_midiPlay.lastPlayedMidi !== null || _midiPlay.fallbackSelectedMidis.size > 0) return;

  // Die Aufgabe selbst steht schon in der Karte oben – die Bühne zeigt nur Status & Anleitung
  setCentralStageMode("stage-target");
  updateStageMascot("awaiting");
  const onScreen = !(typeof isMidiConnected === "function" && isMidiConnected());
  document.getElementById("stageSubtext").textContent = toAppUpperCase(getMidiPlayModeTitle(ex.type));
  document.getElementById("stageMainText").textContent = tr("Dein Einsatz", "Your turn");

  let instruction = "";
  if (ex.type === "midi-interval") {
    const rootLbl = task.rootLabel || formatMidiNoteDisplay(task.rootMidi);
    instruction = onScreen
      ? tf("Tippe den Zielton ab {root} auf der Klaviatur.", "Tap the target note from {root} on the keyboard.", { root: rootLbl })
      : tf("Spiele den Zielton ab {root} auf deinem Keyboard.", "Play the target note from {root} on your keyboard.", { root: rootLbl });
  } else if (ex.type === "midi-chord") {
    const how = onScreen
      ? tr("Tippe alle Akkordtöne an.", "Tap all chord tones.")
      : tr("Halte alle Akkordtöne gleichzeitig gedrückt.", "Hold all chord tones together.");
    instruction = task.requireBassPc !== null
      ? `${tf("{bass} muss ganz unten liegen.", "{bass} must be the lowest note.", { bass: task.expectedBassName })} ${how}`
      : how;
  } else if (ex.type === "midi-scale") {
    instruction = tf(
      "Starte auf {root} und spiele alle {n} Töne aufwärts.",
      "Start on {root} and play all {n} notes upward.",
      { root: task.rootName, n: task.scaleIntervals.length }
    );
  }
  document.getElementById("stageFunctionText").textContent = instruction;
}

function renderMidiPlayPad(ex = state?.currentExercise) {
  const wrap = document.getElementById("midiPlayPadWrap");
  if (!wrap) return;
  if (!ex || !ex.midiTask || !isMidiPlayMode(ex.type)) {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  // „Weiter“ verschwindet mit der nächsten Aufgabe: Auf „Lösung“ daneben würde ein gehaltenes Enter sie gleich verraten
  const restoreFocus = rememberControlFocus(wrap, { fallback: ["#playBtn"] });
  const task = ex.midiTask;
  const isExam = Boolean(state?.exam?.active);
  const isBlindExam = isExam && state.exam.feedbackMode === "blind";
  const connected = typeof isMidiConnected === "function" && isMidiConnected();
  const enabled = typeof isMidiEnabled === "function" && isMidiEnabled();
  wrap.classList.toggle("has-screen-kb", !connected);

  let statusPillHtml = "";
  if (connected) {
    const devs = typeof getSelectedMidiDevices === "function" ? getSelectedMidiDevices() : [];
    const devName = devs[0]?.name || "MIDI";
    statusPillHtml = `<span class="midi-pad-conn is-connected"><span class="midi-dot" aria-hidden="true"></span>${escapeHtml(devName)}</span>`;
  } else {
    statusPillHtml = `
      <button type="button" class="midi-pad-conn is-disconnected" data-midi-pad-action="setup">
        <span class="midi-dot" aria-hidden="true"></span>
        <span>${escapeHtml(enabled ? tr("Warte auf dein Keyboard …", "Waiting for your keyboard …") : tr("Keyboard verbinden …", "Connect keyboard …"))}</span>
      </button>
    `;
  }

  let bodyHtml = "";
  if (ex.type === "midi-interval") {
    if (connected) {
      const rootLbl = task.rootLabel || formatMidiNoteDisplay(task.rootMidi);
      const revealTarget = !isExam && (_midiPlay.showSolutionHint || ex.isSolved)
        || (isExam && !isBlindExam && state.exam.currentAnswered);
      const hintText = revealTarget
        ? `${rootLbl} → ${task.targetLabel || formatMidiNoteDisplay(task.targetMidi)}`
        : `${rootLbl} → ?`;
      const lastText = _midiPlay.lastPlayedMidi !== null
        ? tf("Zuletzt: {note}", "Last: {note}", { note: formatMidiPlayNote(_midiPlay.lastPlayedMidi) })
        : tr("Warte auf Taste …", "Waiting for key …");
      bodyHtml = `
        <div class="midi-pad-pills-row">
          <span class="midi-pad-pill is-root">${escapeHtml(hintText)}</span>
          <span class="midi-pad-pill">${escapeHtml(lastText)}</span>
        </div>
      `;
    }
  } else if (ex.type === "midi-chord") {
    const held = getMidiPlayActiveChordNotes();
    const total = task.targetMidis.length;
    const revealNotes = (!isExam && (_midiPlay.showSolutionHint || ex.isSolved))
      || (isExam && !isBlindExam && state.exam.currentAnswered);
    const res = isExam ? null : evaluateMidiChordAttempt(task, held);
    const dots = Array.from({ length: total }, (_, idx) => {
      const hintNote = revealNotes ? formatMidiPlayNote(task.targetMidis[idx]) : (idx + 1);
      if (isExam) {
        const recorded = idx < held.length;
        return `<span class="midi-step-dot${recorded ? " is-recorded" : ""}">${escapeHtml(String(hintNote))}</span>`;
      }
      const filled = ex.isSolved || (res && idx < res.matchedCount);
      return `<span class="midi-step-dot${filled ? " is-done" : ""}">${escapeHtml(String(hintNote))}</span>`;
    }).join("");
    const heldLabel = held.length > 0
      ? held.map(m => formatMidiPlayNote(m)).join(" · ")
      : tr("Greife den Akkord …", "Hold the chord …");
    bodyHtml = `
      <div class="midi-pad-steps-row">${dots}</div>
      ${connected ? `<div class="midi-pad-live-line">${escapeHtml(heldLabel)}</div>` : ""}
    `;
  } else if (ex.type === "midi-scale") {
    const cur = task.currentStep || 0;
    const stepsHtml = task.scaleNoteNames.map((nm, idx) => {
      if (isExam) {
        const rec = _midiPlay.examScaleSteps[idx] || null;
        const active = !state.exam.currentAnswered && idx === cur;
        let cls = "";
        let label = idx === 0 ? nm : "•";
        if (rec) {
          if (isBlindExam) {
            cls = " is-recorded";
            label = formatMidiPlayNote(rec.playedMidi).replace(/\d+$/, "");
          } else {
            cls = rec.ok ? " is-done" : " is-wrong";
            label = nm;
          }
        } else if (!isBlindExam && state.exam.currentAnswered) {
          label = nm;
        }
        return `<span class="midi-step-dot${cls}${active ? " is-current" : ""}">${escapeHtml(label)}</span>`;
      }
      const done = ex.isSolved || idx < cur;
      const active = !ex.isSolved && idx === cur;
      const showName = done || idx === 0 || _midiPlay.showSolutionHint;
      return `<span class="midi-step-dot${done ? " is-done" : ""}${active ? " is-current" : ""}">${escapeHtml(showName ? nm : "•")}</span>`;
    }).join("");
    bodyHtml = `<div class="midi-pad-steps-row is-scale">${stepsHtml}</div>`;
  }

  let actionsHtml = "";
  if (isExam) {
    if (ex.type === "midi-chord" && !connected && !state.exam.currentAnswered) {
      const canSubmit = _midiPlay.fallbackSelectedMidis.size > 0;
      actionsHtml = `<button type="button" class="btn-primary-action midi-pad-btn" data-midi-pad-action="submit-chord"${canSubmit ? "" : " disabled"}>${escapeHtml(tr("Antwort prüfen", "Check Answer"))}</button>`;
    }
  } else {
    actionsHtml = `
      <button type="button" class="btn-tool midi-pad-btn" data-midi-pad-action="hint">${escapeHtml(tr("Lösung", "Solution"))}</button>
      ${ex.isSolved ? `<button type="button" class="btn-primary-action midi-pad-btn" data-midi-pad-action="next">${escapeHtml(tr("Weiter", "Next"))}</button>` : ""}
    `;
  }

  wrap.innerHTML = `
    <div class="midi-pad-card">
      <div class="midi-pad-top">
        ${statusPillHtml}
        ${actionsHtml ? `<div class="midi-pad-mini-actions">${actionsHtml}</div>` : ""}
      </div>
      ${bodyHtml ? `<div class="midi-pad-body">${bodyHtml}</div>` : ""}
    </div>
  `;

  wrap.querySelectorAll("[data-midi-pad-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.midiPadAction;
      if (act === "setup") {
        if (typeof openSettingsModal === "function") openSettingsModal("midi");
      } else if (act === "hint") {
        playMidiPlaySolution(ex);
      } else if (act === "next") {
        generateExercise();
      } else if (act === "submit-chord") {
        submitMidiPlayExamChord();
      }
    });
  });
  restoreFocus();

  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

function syncMidiPlayPadUI() {
  if (state?.currentView === "exercise" && state?.currentExercise && isMidiPlayMode(state.currentExercise.type)) {
    const ex = state.currentExercise;
    renderMidiPlayPad(ex);
    syncMidiDirChip();
    // Gerät verbunden/getrennt: Bildschirm-Klaviatur ein- bzw. ausblenden
    const wantKb = !(typeof isMidiConnected === "function" && isMidiConnected());
    if (wantKb !== _midiPlay.fallbackKbShown || _midiPlay.fallbackKbEx !== ex) {
      renderMidiPlayFallbackKeyboard(ex);
      if (!ex.isSolved && _midiPlay.lastPlayedMidi === null && _midiPlay.fallbackSelectedMidis.size === 0) syncMidiPlayStage(ex);
    }
  }
}

// ---------- Bildschirm-Klaviatur (Rückfall ohne MIDI-Gerät) ----------

/**
 * Tastenbereich der Bildschirm-Klaviatur je Aufgabe (reine Funktion, testbar).
 * Rastet auf natürlichen C- und F-Klaviaturblöcken (standardmäßig 12 weiße Tasten = 19 Halbtöne,
 * bei größeren Spannen wie Nonen 13–14 weiße Tasten) ein und hält per Hysterese (prevRange) das
 * bisherige Fenster bei, solange die neue Aufgabe hineinpasst. So bleibt die Klaviatur ruhig und
 * der Ausgangston wandert natürlich über die Tasten statt immer am Rand zu kleben.
 */
function getMidiPlayFallbackRange(ex, prevRange = null) {
  const task = ex?.midiTask;
  if (!task) return null;
  let lo;
  let hi;
  if (ex.type === "midi-interval") {
    const root = Math.round(Number(task.rootMidi));
    // Spannweite = größtes Intervall der Stufe (bis zur großen None), damit der Zielton nicht aus der Lage verrät
    const poolSemis = (Array.isArray(ex.choices) ? ex.choices : [])
      .map(k => (typeof HARMONIC_DATA !== "undefined" ? Number(HARMONIC_DATA.intervals?.[k]?.semitones) : NaN))
      .filter(Number.isFinite);
    const span = Math.max(12, Math.abs(Number(task.targetMidi) - root), ...poolSemis);
    if (Number(task.directionSign) < 0) {
      lo = root - span;
      hi = root;
    } else {
      lo = root;
      hi = root + span;
    }
  } else if (ex.type === "midi-scale") {
    lo = Math.round(Number(task.rootMidi));
    hi = lo + Math.max(12, ...task.scaleIntervals.map(Number));
  } else {
    // Je 5 Halbtöne Luft: so lässt sich jeder Akkordton auch eine Oktave versetzt greifen,
    // die Klaviatur verrät also nicht, welche Umkehrung gesucht ist
    const mids = task.targetMidis.map(Number);
    lo = Math.min(...mids) - 5;
    hi = Math.max(...mids) + 5;
  }

  const isWhite = (m) => [0, 2, 4, 5, 7, 9, 11].includes(((m % 12) + 12) % 12);
  let whiteLo = lo;
  while (!isWhite(whiteLo)) whiteLo--;
  let whiteHi = hi;
  while (!isWhite(whiteHi)) whiteHi++;

  const neededSemis = whiteHi - whiteLo;
  // Fenster-Hysterese: bisheriges Fenster beibehalten, wenn die neue Aufgabe komplett hineinpasst
  if (
    prevRange &&
    prevRange.type === ex.type &&
    Number.isFinite(prevRange.firstWhite) &&
    Number.isFinite(prevRange.lastWhite) &&
    prevRange.firstWhite <= whiteLo &&
    prevRange.lastWhite >= whiteHi &&
    (prevRange.lastWhite - prevRange.firstWhite) <= Math.max(21, neededSemis + 4)
  ) {
    return { lo, hi, firstWhite: prevRange.firstWhite, lastWhite: prevRange.lastWhite };
  }

  // Feste C- oder F-Anker (2er-/3er-Gruppen der schwarzen Tasten bleiben stets intakt):
  // +19 = 12 weiße Tasten (C–G / F–C), +21 = 13 (C–A / F–D), +23 = 14 (C–H / F–E), +24 = 15 (C–C / F–F)
  const windowOffsets = ex.type === "midi-chord" ? [19, 21, 23] : [19, 21, 23, 24];
  const targetMid = (lo + hi) / 2;
  for (const off of windowOffsets) {
    if (off < neededSemis) continue;
    const candidates = [];
    const minAnchor = whiteHi - off;
    const maxAnchor = whiteLo;
    for (let m = Math.max(24, minAnchor); m <= maxAnchor; m++) {
      const pc = ((m % 12) + 12) % 12;
      if (pc !== 0 && pc !== 5) continue;
      if (m <= whiteLo && (m + off) >= whiteHi) {
        candidates.push({ firstWhite: m, lastWhite: m + off, isC: pc === 0 });
      }
    }
    if (candidates.length > 0) {
      candidates.sort((a, b) => {
        const distA = Math.abs(((a.firstWhite + a.lastWhite) / 2) - targetMid);
        const distB = Math.abs(((b.firstWhite + b.lastWhite) / 2) - targetMid);
        if (Math.abs(distA - distB) > 1.5) return distA - distB;
        if (prevRange && Number.isFinite(prevRange.firstWhite)) {
          const jumpA = Math.abs(a.firstWhite - prevRange.firstWhite);
          const jumpB = Math.abs(b.firstWhite - prevRange.firstWhite);
          if (jumpA !== jumpB) return jumpA - jumpB;
        }
        if (a.isC !== b.isC) return a.isC ? -1 : 1;
        return distA - distB;
      });
      return { lo, hi, firstWhite: candidates[0].firstWhite, lastWhite: candidates[0].lastWhite };
    }
  }

  return { lo, hi, firstWhite: whiteLo, lastWhite: whiteHi };
}

function getMidiKeyboardBlackLabel(pc) {
  const norm = ((pc % 12) + 12) % 12;
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  if (useIntl) {
    return { 1: "C♯", 3: "E♭", 6: "F♯", 8: "A♭", 10: "B♭" }[norm] || "";
  }
  return localizeGermanNoteName({ 1: "Cis", 3: "Es", 6: "Fis", 8: "As", 10: "B" }[norm] || "");
}

/**
 * Name eines gespielten Tons: Töne der Aufgabe heißen wie in ihrer Lösung (Gis in E-Dur), alle übrigen wie auf der
 * Bildschirm-Klaviatur. Ohne `reveal` heißt jeder Ton wie auf der Taste, sonst verriete die Schreibweise in einer
 * Prüfung schon vor der Auswertung, ob er dazugehört.
 */
function formatMidiPlayNote(midi, { task = state?.currentExercise?.midiTask, reveal = canRevealMidiPlayNotes() } = {}) {
  if (!Number.isFinite(midi)) return "?"; // in der Prüfung nicht gespielt
  const m = Math.round(midi);
  const letter = reveal ? task?.noteLetters?.[normalizePitchClass(m)] : undefined;
  if (letter !== undefined) return spellMidiPlayNote(m, letter);
  return `${getMidiKeyboardBlackLabel(m) || getWhiteNoteLabel(m)}${Math.floor(m / 12) - 1}`;
}

function canRevealMidiPlayNotes() {
  const exam = state?.exam;
  return !exam?.active || (exam.currentAnswered && exam.feedbackMode !== "blind");
}

function renderMidiPlayFallbackKeyboard(ex = state?.currentExercise) {
  const wrap = document.getElementById("solfegeKeyboardWrap");
  if (!wrap) return;
  const connected = typeof isMidiConnected === "function" && isMidiConnected();
  const show = Boolean(ex && ex.midiTask && isMidiPlayMode(ex.type) && !connected);
  if (ex && ex.midiTask && isMidiPlayMode(ex.type)) {
    const promptEl = document.getElementById("inputPromptText");
    if (promptEl) promptEl.textContent = getMidiPlayInputPrompt(ex.type);
  }
  _midiPlay.fallbackKbShown = show;
  _midiPlay.fallbackKbEx = ex || null;
  document.getElementById("midiPlayPadWrap")?.classList.toggle("has-screen-kb", show);
  if (!show) {
    if (wrap.classList.contains("is-midi-fallback")) {
      wrap.classList.add("hidden");
      wrap.classList.remove("is-midi-fallback");
      wrap.innerHTML = "";
      if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(true);
    }
    return;
  }

  const range = getMidiPlayFallbackRange(ex, _midiPlay.lastFallbackRange);
  if (!range) return;
  _midiPlay.lastFallbackRange = { type: ex.type, firstWhite: range.firstWhite, lastWhite: range.lastWhite };
  wrap.classList.remove("is-notation");
  wrap.classList.add("is-midi-fallback");
  wrap.classList.remove("hidden");

  const rootMidi = ex.type === "midi-chord" ? null : Math.round(Number(ex.midiTask.rootMidi));
  const rootShortLabel = ex.midiTask.rootLabel
    ? String(ex.midiTask.rootLabel).replace(/\d+$/, "")
    : (ex.midiTask.rootName || "");
  const whiteKeys = [];
  const blackKeys = [];
  for (let m = range.firstWhite; m <= range.lastWhite; m++) {
    const pc = ((m % 12) + 12) % 12;
    const oct = Math.floor(m / 12) - 1;
    if (isWhiteMidi(m)) {
      whiteKeys.push({
        midi: m,
        pc,
        label: pc === 0 ? `${getWhiteNoteLabel(pc)}${oct}` : getWhiteNoteLabel(pc)
      });
    } else {
      blackKeys.push({
        midi: m,
        pc,
        afterWhiteIdx: whiteKeys.length - 1,
        label: (m === rootMidi && rootShortLabel) ? rootShortLabel : getMidiKeyboardBlackLabel(pc)
      });
    }
  }

  const isDense = whiteKeys.length > 10;
  const kb = document.createElement("div");
  kb.className = `piano-keyboard midi-fallback-kb${isDense ? " is-dense" : ""}`;
  kb.style.setProperty("--white-key-count", String(whiteKeys.length));
  const whiteKeyEls = [];
  const blackKeyEls = [];
  const bindKey = (el, midi) => {
    el.addEventListener("click", () => handleMidiPlayFallbackKeyTap(midi, el));
  };

  whiteKeys.forEach(wk => {
    const keyBtn = document.createElement("button");
    keyBtn.type = "button";
    const isRoot = wk.midi === rootMidi;
    const isC = wk.pc === 0;
    keyBtn.className = `piano-white-key piano-key-scale${isC ? " is-c-key" : ""}${isRoot ? " is-root-key" : ""}`;
    keyBtn.dataset.midi = wk.midi;
    keyBtn.setAttribute("aria-label", formatMidiNoteDisplay(wk.midi));

    const hint = document.createElement("span");
    hint.className = "piano-note-hint";
    hint.textContent = wk.label;
    keyBtn.appendChild(hint);

    bindKey(keyBtn, wk.midi);
    whiteKeyEls.push(keyBtn);
    kb.appendChild(keyBtn);
  });

  blackKeys.forEach(bk => {
    const blackEl = document.createElement("button");
    blackEl.type = "button";
    const isRoot = bk.midi === rootMidi;
    blackEl.className = `piano-black-key key-in-scale${isRoot ? " is-root-key" : ""}`;
    blackEl.dataset.midi = bk.midi;
    blackEl.setAttribute("aria-label", `${bk.label}${Math.floor(bk.midi / 12) - 1}`);

    if ((!isDense || isRoot) && bk.label) {
      const lbl = document.createElement("span");
      lbl.className = "piano-black-label";
      lbl.textContent = bk.label;
      blackEl.appendChild(lbl);
    }

    bindKey(blackEl, bk.midi);
    blackKeyEls.push(blackEl);
    kb.appendChild(blackEl);
  });

  applyPianoKeyboardGeometry(whiteKeyEls, whiteKeys, blackKeyEls, blackKeys);
  wrap.innerHTML = "";
  wrap.appendChild(kb);
  syncMidiPlayFallbackKeyboardMarks(ex);
  // Auf schmalen Bildschirmen (horizontal wischbare Klaviatur) mittig auf die Ziel-Töne zentrieren
  if (wrap.scrollWidth > wrap.clientWidth + 2) {
    const targetMidis = Array.isArray(ex.midiTask.targetMidis) && ex.midiTask.targetMidis.length
      ? ex.midiTask.targetMidis.map(Number).filter(Number.isFinite)
      : (Number.isFinite(rootMidi) ? [rootMidi] : []);
    const focusMidi = targetMidis.length
      ? (Math.min(...targetMidis) + Math.max(...targetMidis)) / 2
      : (range.firstWhite + range.lastWhite) / 2;
    const span = Math.max(1, range.lastWhite - range.firstWhite);
    const ratio = Math.max(0, Math.min(1, (focusMidi - range.firstWhite) / span));
    const targetScroll = Math.round(ratio * wrap.scrollWidth - wrap.clientWidth / 2);
    wrap.scrollLeft = Math.max(0, Math.min(wrap.scrollWidth - wrap.clientWidth, targetScroll));
  }
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

// Markiert angewählte Akkordtöne bzw. bereits gespielte Tonleiter-Töne. Nach der Antwort in der Tonleiter-Prüfung stehen
// die Lösung in Grün und Tasten außerhalb der Tonleiter in Rot (Akkorde und Intervalle markiert js/exam.js).
function syncMidiPlayFallbackKeyboardMarks(ex = state?.currentExercise) {
  const wrap = document.getElementById("solfegeKeyboardWrap");
  if (!wrap || !wrap.classList.contains("is-midi-fallback") || !ex?.midiTask) return;
  const task = ex.midiTask;
  const isExam = Boolean(state?.exam?.active);
  const isBlindExam = isExam && state.exam.feedbackMode === "blind";
  if (ex.type === "midi-scale" && isExam && !isBlindExam && state.exam.currentAnswered) {
    const anchor = Number(task.anchorMidi ?? task.rootMidi);
    const solutionMidis = new Set(task.scaleIntervals.map(i => anchor + Number(i)));
    const playedMidis = new Set(_midiPlay.examScaleSteps.map(s => s.playedMidi));
    wrap.querySelectorAll("[data-midi]").forEach(el => {
      const m = parseInt(el.dataset.midi, 10);
      el.classList.remove("is-selected", "is-done");
      el.classList.toggle("key-correct", solutionMidis.has(m));
      el.classList.toggle("key-wrong", playedMidis.has(m) && !solutionMidis.has(m));
    });
    return;
  }
  const doneMidis = new Set();
  const recordedMidis = new Set();
  if (ex.type === "midi-scale") {
    if (isExam) {
      _midiPlay.examScaleSteps.forEach(s => {
        if (isBlindExam) recordedMidis.add(s.playedMidi);
        else if (s.ok) doneMidis.add(s.playedMidi);
      });
    } else if (Number.isFinite(Number(task.anchorMidi))) {
      const anchor = Number(task.anchorMidi);
      for (let i = 0; i < (task.currentStep || 0); i++) doneMidis.add(anchor + Number(task.scaleIntervals[i]));
    }
  }
  wrap.querySelectorAll("[data-midi]").forEach(el => {
    const m = parseInt(el.dataset.midi, 10);
    const isSel = (ex.type === "midi-chord" && _midiPlay.fallbackSelectedMidis.has(m)) || recordedMidis.has(m);
    el.classList.toggle("is-selected", isSel);
    el.classList.toggle("is-done", doneMidis.has(m));
  });
}

function handleMidiPlayFallbackKeyTap(midi, keyEl) {
  const ex = state?.currentExercise;
  if (!ex || !ex.midiTask || !isMidiPlayMode(ex.type)) return;
  if (ex.type === "midi-chord") {
    toggleMidiPlayFallbackChordNote(midi);
    return;
  }
  const isExam = Boolean(state?.exam?.active);
  const res = handleMidiPlayNoteOn(midi, 96, { fromScreen: true });
  if (!res || !keyEl) return;
  if (isExam) {
    // Im Blind-Modus kein richtig/falsch aufblitzen; bei abgeschlossener Frage bleibt die Markierung stehen
    if (state.exam.feedbackMode === "blind") {
      keyEl.classList.add("key-exam-recorded");
      setTimeout(() => keyEl.classList.remove("key-exam-recorded"), 260);
    } else if (!state.exam.currentAnswered) {
      const cls = res.ok ? "key-correct" : "key-wrong";
      keyEl.classList.add(cls);
      setTimeout(() => {
        keyEl.classList.remove(cls);
        syncMidiPlayFallbackKeyboardMarks(); // Der letzte Ton kann schon gespielt sein
      }, 320);
    }
    return;
  }
  const cls = res.ok ? "key-correct" : "key-wrong";
  keyEl.classList.add(cls);
  setTimeout(() => keyEl.classList.remove(cls), 320);
}


// ---------- TUTORIAL-REZEPT (MIDI-SPIELÜBUNGEN) ----------

function getMidiPlayDemoVariant(ex) {
  const t = String(ex?.type || "");
  if (t === "midi-chord") {
    return (ex?.midiTask?.requireBassPc !== null && ex?.midiTask?.requireBassPc !== undefined) ? "chord-inv" : "chord";
  }
  if (t === "midi-scale") return "scale";
  if (Number(ex?.midiTask?.directionSign) < 0) return "interval-down";
  return "interval-up";
}

function buildTutorialMidiPlaySvg(activeKind = "overview", variant = "interval-up") {
  // 8 weiße Tasten C..C als klare Mini-Klaviatur
  const keys = [0, 1, 2, 3, 4, 5, 6, 7];
  const keyW = 28;
  const startX = 20;
  let rootIdx = 0;
  let targetIdxs = [4];
  let caption = tr("Ausgangston → Zielton drücken", "Starting note → press target");

  if (variant === "interval-down") {
    rootIdx = 4;
    targetIdxs = [0];
    caption = tr("Abwärts: vom Ausgangston nach links", "Descending: step left from the starting note");
  } else if (variant === "chord") {
    rootIdx = -1;
    targetIdxs = activeKind === "minor" ? [0, 2, 4] : [0, 2, 4];
    caption = activeKind === "minor"
      ? tr("Moll: mittlere Taste 1 Halbton tiefer", "Minor: middle note 1 semitone lower")
      : tr("Alle Akkordtöne greifen / antippen", "Hold or tap all chord tones");
  } else if (variant === "chord-inv") {
    rootIdx = activeKind === "inv1" ? 2 : 0;
    targetIdxs = activeKind === "inv1" ? [2, 4, 7] : [0, 2, 4];
    caption = activeKind === "inv1"
      ? tr("1. Umkehrung: anderer Basston links!", "1st inversion: different bass on left!")
      : tr("Achte besonders auf den tiefsten Ton links", "Focus on the lowest note on the left");
  } else if (variant === "scale") {
    rootIdx = 0;
    targetIdxs = [0, 1, 2, 3, 4];
    caption = tr("Ton für Ton aufwärts spielen →", "Play note by note ascending →");
  }

  const blackAfter = [0, 1, 3, 4, 5];
  const minorBlack = variant === "chord" && activeKind === "minor";
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      ${keys.map(i => {
        const x = startX + i * keyW;
        const isRoot = i === rootIdx;
        const isTarget = targetIdxs.includes(i) && !(minorBlack && i === 2);
        const fill = isRoot ? "var(--lilac-soft)" : (isTarget ? "var(--sage-soft)" : "var(--surface-white)");
        const stroke = isRoot ? "var(--lilac-strong)" : (isTarget ? "var(--sage-strong)" : "var(--border-strong)");
        return `
          <rect x="${x}" y="14" width="${keyW - 2}" height="74" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isRoot || isTarget ? 2 : 1.1}"/>
          ${isRoot ? `<circle cx="${x + (keyW - 2) / 2}" cy="72" r="5.2" fill="var(--lilac-strong)"/>` : ""}
          ${isTarget && !isRoot ? `<circle cx="${x + (keyW - 2) / 2}" cy="72" r="5.2" fill="var(--sage-strong)"/>` : ""}
        `;
      }).join("")}
      ${blackAfter.map(afterIdx => {
        const bx = startX + (afterIdx + 1) * keyW - 9;
        const hiEs = minorBlack && afterIdx === 1;
        return `<rect x="${bx}" y="14" width="16" height="44" rx="3.5" fill="${hiEs ? "var(--peach-strong)" : "var(--raccoon-dark)"}" opacity="${hiEs ? 1 : 0.85}"/>`;
      }).join("")}
      <text x="132" y="106" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(caption)}</text>
    </svg>
  `;
}

function buildCuratedMidiPlayDemoExercise(baseEx) {
  if (baseEx && isMidiPlayMode(baseEx.type) && baseEx.midiTask) {
    return {
      ...baseEx,
      isTutorialDemo: true,
      isSolved: false,
      midiTask: {
        ...baseEx.midiTask,
        currentStep: 0,
        anchorMidi: null
      }
    };
  }
  if (baseEx?.type === "midi-chord" && typeof generateMidiChordExercise === "function") {
    generateMidiChordExercise();
  } else if (baseEx?.type === "midi-scale" && typeof generateMidiScaleExercise === "function") {
    generateMidiScaleExercise();
  } else if (typeof generateMidiIntervalExercise === "function") {
    generateMidiIntervalExercise();
  }
  return {
    ...state.currentExercise,
    isTutorialDemo: true,
    isSolved: false,
    midiTask: {
      ...(state.currentExercise?.midiTask || {}),
      currentStep: 0,
      anchorMidi: null
    }
  };
}

const MIDI_PLAY_TUTORIAL_RECIPE = {
    groupId: "midi-play",
    title: (ex) => {
      const v = getMidiPlayDemoVariant(ex);
      if (v === "chord" || v === "chord-inv") return tr("Akkorde greifen verstehen", "Understanding Play Chords");
      if (v === "scale") return tr("Tonleitern spielen verstehen", "Understanding Play Scales");
      return tr("Intervalle spielen verstehen", "Understanding Play Intervals");
    },
    lens: {
      ideaTitle: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") return tr("Akkord in richtiger Stellung greifen", "Play the chord in the right inversion");
        if (v === "chord") return tr("Akkord aktiv auf Tasten greifen", "Play the chord on the keys");
        if (v === "scale") return tr("Tonleiter Schritt für Schritt spielen", "Play the scale step by step");
        return tr("Intervall aktiv auf Tasten spielen", "Play the interval on the keys");
      },
      ideaText: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") {
          return tr(
            "Hier greifst du nicht nur die richtigen Akkordtöne, sondern achtest besonders auf den tiefsten Ton (Basston) ganz links.",
            "Here you don’t just play the right chord tones — you also place the required bass note at the very bottom."
          );
        }
        if (v === "chord") {
          return tr(
            "Du siehst oben den gesuchten Akkordnamen und spielst alle dazugehörigen Töne – am MIDI-Keyboard gleichzeitig oder am Bildschirm einfach nacheinander angetippt!",
            "You see the target chord name above and play all its notes — held together on a MIDI keyboard, or simply tapped one by one on screen!"
          );
        }
        if (v === "scale") {
          return tr(
            "Starte auf dem markierten Grundton und spiele alle Töne der gesuchten Tonleiter bzw. Kirchentonart der Reihe nach aufwärts.",
            "Start on the marked root note and play every step of the target scale or mode ascending in order."
          );
        }
        return v === "interval-down"
          ? tr(
              "Oben siehst du den Ausgangston und das gesuchte Intervall. Finde den Zielton abwärts (links vom Ausgangston) und spiele ihn direkt auf den Tasten!",
              "Above you see the starting note and target interval. Find the target note going down (left of the starting note) and play it on the keys!"
            )
          : tr(
              "Oben siehst du den Ausgangston und das gesuchte Intervall. Finde den Zielton aufwärts (rechts vom Ausgangston) und spiele ihn direkt auf den Tasten!",
              "Above you see the starting note and target interval. Find the target note going up (right of the starting note) and play it on the keys!"
            );
      },
      ideaMascotNote: () => tr(
        "Geht mit echtem MIDI-Keyboard genauso wie direkt auf der Bildschirm-Klaviatur – probier beides!",
        "Works seamlessly with a real MIDI keyboard or right on the on-screen keyboard!"
      ),
      ideaSvg: (ex) => buildTutorialMidiPlaySvg("overview", getMidiPlayDemoVariant(ex)),
      contrastTitle: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") return tr("Grundstellung vs. 1. Umkehrung!", "Root Position vs. 1st Inversion!");
        if (v === "chord") return tr("Dur-Griff vs. Moll-Griff!", "Major Shape vs. Minor Shape!");
        if (v === "scale") return tr("Dur-Leiter vs. Moll-Leiter!", "Major Scale vs. Minor Scale!");
        return tr("Ausgangston vs. Ziel-Intervall!", "Starting Note vs. Target Interval!");
      },
      contrastHint: () => tr(
        "Tippe beide Beispiele an – schau auf die Tasten oben und hör den Klangunterschied!",
        "Tap both examples — watch the keys above and hear the difference!"
      ),
      contrastDoneHint: () => tr(
        "Klasse! Gleich drückst du dein erstes Beispiel selbst auf den markierten Tasten.",
        "Great! Next you’ll press your first example yourself on the glowing keys."
      ),
      contrastSvg: (activeId, ex) => buildTutorialMidiPlaySvg(activeId || "overview", getMidiPlayDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") {
          return [
            {
              id: "root",
              tone: "sage",
              title: tr("Grundstellung (C – E – G)", "Root position (C – E – G)"),
              sub: tr("C liegt ganz unten", "C is the lowest note"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "E4", "G4"], 1.1, null, "chord"); }
            },
            {
              id: "inv1",
              tone: "peach",
              title: tr("1. Umkehrung (E – G – C)", "1st inversion (E – G – C)"),
              sub: tr("E liegt ganz unten", "E is the lowest note"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["E4", "G4", "C5"], 1.1, null, "chord"); }
            }
          ];
        }
        if (v === "chord") {
          return [
            {
              id: "major",
              tone: "sage",
              title: tr("C-Dur (C – E – G)", "C Major (C – E – G)"),
              sub: tr("große Terz · hell", "major 3rd · bright"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "E4", "G4"], 1.1, null, "chord"); }
            },
            {
              id: "minor",
              tone: "peach",
              title: tr("c-Moll (C – Es – G)", "C Minor (C – E♭ – G)"),
              sub: tr("kleine Terz · weich", "minor 3rd · soft"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "Eb4", "G4"], 1.1, null, "chord"); }
            }
          ];
        }
        if (v === "scale") {
          return [
            {
              id: "major",
              tone: "sage",
              title: tr("Dur aufwärts (C–D–E–F–G)", "Major up (C–D–E–F–G)"),
              sub: tr("hell & offen", "bright & open"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                ["C4", "D4", "E4", "F4", "G4"].forEach((n, i) => {
                  scheduleTutorialTimer(() => audioEngine.playStep([n], 0.35, null, "interval"), i * 240);
                });
              }
            },
            {
              id: "minor",
              tone: "peach",
              title: tr("Moll aufwärts (C–D–Es–F–G)", "Minor up (C–D–E♭–F–G)"),
              sub: tr("weich & ernst", "soft & serious"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                ["C4", "D4", "Eb4", "F4", "G4"].forEach((n, i) => {
                  scheduleTutorialTimer(() => audioEngine.playStep([n], 0.35, null, "interval"), i * 240);
                });
              }
            }
          ];
        }
        const isDown = v === "interval-down";
        const refN = isDown ? "G4" : "C4";
        const tgtN = isDown ? "C4" : "G4";
        return [
          {
            id: "root",
            tone: "lilac",
            title: tr("Ausgangston (Anker)", "Starting note (anchor)"),
            sub: tr("markiert", "marked"),
            play: () => { if (audioEngine?.isInitialized) audioEngine.playStep([refN], 0.85, null, "interval"); }
          },
          {
            id: "target",
            tone: "sage",
            title: isDown ? tr("Reine Quinte abwärts ↘", "Perfect 5th down ↘") : tr("Reine Quinte aufwärts ↗", "Perfect 5th up ↗"),
            sub: tr("7 Halbtöne Abstand", "7 semitones away"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              audioEngine.playStep([refN], 0.48, null, "interval");
              scheduleTutorialTimer(() => audioEngine.playStep([tgtN], 0.9, null, "interval"), 520);
            }
          }
        ];
      },
      trickTitle: () => tr("Dein Spiel-Trick", "Your playing trick"),
      tricks: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord" || v === "chord-inv") {
          return [
            tr("MIDI vs. Bildschirm: Am MIDI-Keyboard alle Tasten gleichzeitig halten – am Bildschirm tippst du sie entspannt nacheinander an.", "MIDI vs. screen: hold all keys together on a MIDI keyboard — on screen, simply tap them one by one."),
            tr("Erst der Basston, dann der Rest: Prüfe bei Umkehrungen zuerst, ob der richtige Ton ganz unten liegt.", "Bass note first, then the rest: for inversions, always check first that the right note is at the bottom.")
          ];
        }
        if (v === "scale") {
          return [
            tr("Auf dem markierten Grundton starten: Die Punkte oben zeigen dir bei jedem Schritt, wie weit du bist.", "Start on the marked root: the dots above show your progress at every step."),
            tr("Halbtonschritte merken: In Dur liegen die kleinen Schritte zwischen Stufe 3–4 und 7–8.", "Remember the semitones: in major, they sit between degrees 3–4 and 7–8.")
          ];
        }
        return [
          tr("Ausgangston als Anker nutzen: Zähle oder höre von der markierten Taste aus los.", "Use the starting note as your anchor: count or listen from the marked key."),
          tr("Richtung prüfen: Achte auf den Pfeil (↗ hoch nach rechts, ↘ tief nach links).", "Check direction: follow the arrow (↗ up to the right, ↘ down to the left).")
        ];
      },
      startCta: () => tr("▶ 1× gemeinsam spielen", "▶ Play 1× together")
    },
    buildCuratedExample: buildCuratedMidiPlayDemoExercise,
    guided: {
      mode: "midi-play",
      playPrompt: (ex) => { if (typeof playMidiPlayPrompt === "function") playMidiPlayPrompt(ex); },
      listenTitle: () => tr("Erst den Ausgangston hören", "Hear the starting note first"),
      listenText: () => tr(
        "Hör dir kurz den Ausgangston an – gleich leuchten die gesuchten Tasten auf und du spielst sie selbst!",
        "Listen briefly to the starting note — next the target keys light up and you play them yourself!"
      ),
      actTitle: (ex, ms) => {
        if (ms?.mode === "midi-chord") {
          return tf("Akkord greifen ({n}/{tot})!", "Play the chord ({n}/{tot})!", { n: ms.doneMidis?.size || 0, tot: ms.total || 3 });
        }
        if (ms?.mode === "midi-scale") {
          return tf("Tonleiter: Ton {n} von {tot}!", "Scale: note {n} of {tot}!", { n: (ms.stepIdx || 0) + 1, tot: ms.total || 8 });
        }
        return tr("Jetzt du – spiele den Zielton!", "Your turn — play the target note!");
      },
      actText: (lbl, ex, ms) => {
        const connected = typeof isMidiConnected === "function" && isMidiConnected();
        if (ms?.mode === "midi-chord") {
          return connected
            ? tr("Drücke die gesuchten Akkordtöne auf deinem MIDI-Keyboard!", "Play the target chord tones on your MIDI keyboard!")
            : tr("Tippe alle leuchtenden Akkordtöne auf der Klaviatur an!", "Tap all glowing chord keys on the keyboard!");
        }
        if (ms?.mode === "midi-scale") {
          const nextMidi = ms.targetMidis?.[ms.stepIdx];
          const noteNm = Number.isFinite(nextMidi) ? formatMidiPlayNote(nextMidi, { task: ex?.midiTask }) : "";
          return connected
            ? tf("Spiele als Nächstes {note} auf deinem Keyboard.", "Play {note} next on your keyboard.", { note: noteNm })
            : tf("Tippe unten auf die leuchtende Taste ({note}).", "Tap the glowing key below ({note}).", { note: noteNm });
        }
        const tgt = ex?.midiTask?.targetLabel || lbl;
        return connected
          ? tf("Spiele {note} auf deinem MIDI-Keyboard!", "Play {note} on your MIDI keyboard!", { note: tgt })
          : tf("Tippe unten auf die leuchtende Taste ({note})!", "Tap the glowing key below ({note})!", { note: tgt });
      },
      playConfirmation: (ex) => {
        if (!ex?.midiTask || !audioEngine?.isInitialized) return;
        if (ex.type === "midi-chord" && Array.isArray(ex.midiTask.targetMidis)) {
          audioEngine.playStep(ex.midiTask.targetMidis.map(m => midiToNote(m)), 1.0, null, "chord");
        } else if (ex.type === "midi-interval" && Number.isFinite(ex.midiTask.targetMidi)) {
          audioEngine.playStep([midiToNote(ex.midiTask.rootMidi), midiToNote(ex.midiTask.targetMidi)], 0.9, null, "chord");
        }
      },
      doneTitle: () => tr("Sauber gespielt ✓", "Nicely played ✓"),
      doneText: () => tr(
        "Klasse! Gleich starten 2 Aufgaben mit kleinen Stützrädern.",
        "Awesome! Next up are 2 tasks with gentle training wheels."
      )
    },
    scaffold: {
      anchorText: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord" || v === "chord-inv") return tr("Alle Akkordtöne greifen (am Bildschirm einfach nacheinander antippen).", "Play all chord tones (on screen, tap them one by one).");
        if (v === "scale") return tr("Starte auf dem Grundton und spiele Schritt für Schritt aufwärts.", "Start on the root and step upward one note at a time.");
        return tr("Vom markierten Ausgangston aus in Pfeilrichtung zum Zielton!", "Move from the marked starting note in the arrow’s direction to the target!");
      },
      tipText: (ex) => {
        const task = ex?.midiTask;
        if (!task) return tr("Tipp: Hör dir mit ▶ nochmal den Ausgangston an.", "Tip: Replay the starting note with ▶.");
        if (ex.type === "midi-interval") {
          const semis = Math.abs(Number(task.targetMidi) - Number(task.rootMidi));
          if (!semis) return tr("Tipp: Beide Töne sind genau gleich hoch!", "Tip: Both notes are the exact same pitch!");
          const dir = Number(task.directionSign) < 0 ? tr("abwärts", "down") : tr("aufwärts", "up");
          return tf("Tipp: Zähle {n} Halbtöne {dir} ab {root}.", "Tip: Count {n} semitones {dir} from {root}.", {
            n: semis,
            dir,
            root: task.rootLabel || formatMidiNoteDisplay(task.rootMidi)
          });
        }
        if (ex.type === "midi-chord") {
          const bass = task.expectedBassName || formatMidiNoteDisplay(task.targetMidis?.[0]);
          return tf("Tipp: Der tiefste Ton des Akkords ist {bass}.", "Tip: The lowest note of this chord is {bass}.", { bass });
        }
        if (ex.type === "midi-scale") {
          const idx = Math.min(task.currentStep || 0, (task.scaleMidis?.length || 1) - 1);
          const nextNm = task.scaleNoteNames?.[idx] || "";
          return tf("Tipp: Der nächste Ton der Leiter ist {note}.", "Tip: The next note of the scale is {note}.", { note: nextNm });
        }
        return tr("Tipp: Nutze den „Lösung“-Knopf, wenn du den Klang vergleichen möchtest.", "Tip: Use the “Solution” button whenever you want to hear the reference.");
      },
      ahaText: () => tr("Stark gespielt! Aktiv am Instrument verankerst du Gehör und Griffbild gleichzeitig.", "Great playing! Active instrument practice locks ear and fingers together.")
    }
  };

function syncMidiPlayExerciseHeader({ ex }) {
  return {
    barsGridClass: ex.type === "midi-interval" ? "cols-2" : "cols-1",
    title: getMidiPlayModeTitle(ex.type),
    badge: formatLevelName(ex.level || 1),
    prompt: getMidiPlayInputPrompt(ex.type)
  };
}

function buildMidiPlayTutorialMeta() {
  return {
    title: tr("So funktioniert: Aktiv spielen", "How it works: Active Playing"),
    intro: tr(
      "Spiele das gesuchte Intervall, den Akkord oder die Tonleiter direkt auf deinem MIDI-Keyboard oder der Bildschirm-Klaviatur.",
      "Play the target interval, chord, or scale directly on your MIDI keyboard or the on-screen keyboard."
    ),
    listen: tr(
      "Hör dir zuerst den Ausgangston an.",
      "Listen to the starting note first."
    ),
    answerPrompt: (lbl) => tf(
      "Spiele {lbl} auf den markierten Tasten.",
      "Play {lbl} on the highlighted keys.",
      { lbl }
    )
  };
}

registerExerciseMode("midi-interval", {
  generate: () => generateMidiIntervalExercise(),
  play: ({ ex }) => playMidiPlayPrompt(ex),
  syncHeader: syncMidiPlayExerciseHeader,
  tutorialGroup: "midi-play",
  tutorialMeta: buildMidiPlayTutorialMeta,
  tutorialRecipe: MIDI_PLAY_TUTORIAL_RECIPE
});

registerExerciseMode("midi-chord", {
  generate: () => generateMidiChordExercise(),
  play: ({ ex }) => playMidiPlayPrompt(ex),
  syncHeader: syncMidiPlayExerciseHeader,
  tutorialGroup: "midi-play",
  tutorialMeta: buildMidiPlayTutorialMeta,
  tutorialRecipe: MIDI_PLAY_TUTORIAL_RECIPE
});

registerExerciseMode("midi-scale", {
  generate: () => generateMidiScaleExercise(),
  play: ({ ex }) => playMidiPlayPrompt(ex),
  syncHeader: syncMidiPlayExerciseHeader,
  tutorialGroup: "midi-play",
  tutorialMeta: buildMidiPlayTutorialMeta,
  tutorialRecipe: MIDI_PLAY_TUTORIAL_RECIPE
});

if (typeof registerAudioSession === "function") {
  registerAudioSession("midi-play", {
    order: 170,
    stop: () => cancelMidiPlayTimers(),
    blocksPwaUpdate: false
  });
}
