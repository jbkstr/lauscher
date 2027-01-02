/** Native Antwortimpulse mit simuliertem Capacitor-Plugin und virtueller Uhr. */
"use strict";

module.exports = (t) => {
  const { sb, assert, getLex } = t;
  const options = { tier: "standard", lex: ["exerciseHapticsEnabled", "exerciseHapticsTimer"] };
  t.suite("playback");

  function setup(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const pulses = [];
    sb.window.Capacitor = {
      isNativePlatform: () => true,
      Plugins: { Haptics: { impact: async ({ style }) => pulses.push(style) } }
    };
    state.currentView = "exercise";
    state.settings.mode = "interval-melodic";
    state.settings.autoNextAfterCorrect = false;
    sb.generateExercise();
    sb.setExerciseHaptics(true);
    return { state, ex: state.currentExercise, dom, timers, pulses };
  }

  t.test("Simulierte Timer: IDs aus früheren Tests löschen keine neuen Timer", (ctx) => {
    const { createFakeTimers } = require("./lib/isolation.js");
    const staleId = createFakeTimers(ctx.clock).setTimeout(() => {}, 100);
    const timers = createFakeTimers(ctx.clock);
    let fired = 0;
    timers.setTimeout(() => { fired++; }, 100);
    timers.clearTimeout(staleId);
    timers.advance(100);
    assert.equal(fired, 1);
  });

  t.test("Haptik: nur nativ, standardmäßig aus, Vorschau und gerätespezifischer Schalter", options, (ctx) => {
    const { dom, pulses } = setup(ctx);
    const key = getLex("HAPTICS_STORAGE_KEY");
    sb.setExerciseHaptics(false);
    const row = dom.el("exerciseHapticsRow");
    const button = dom.el("exerciseHapticsSwitch");
    let toggle;
    button.addEventListener = (name, fn) => { if (name === "click") toggle = fn; };
    row.classList.add("hidden");
    sb.window.Capacitor.isNativePlatform = () => false;
    sb.initExerciseHaptics();
    assert.ok(row.classList.contains("hidden"));
    sb.window.Capacitor.isNativePlatform = () => true;
    sb.initExerciseHaptics();
    assert.ok(!row.classList.contains("hidden"));
    assert.equal(button.getAttribute("aria-checked"), "false");
    assert.equal(pulses.length, 0);
    toggle();
    assert.deepEqual(pulses, ["LIGHT"]);
    assert.equal(button.getAttribute("aria-checked"), "true");
    assert.equal(sb.localStorage.getItem(key), "1");
    toggle();
    assert.equal(sb.localStorage.getItem(key), null);
    assert.equal(pulses.length, 1);
  });

  t.test("Haptik im Browser: nur auf Android, am Computer und auf dem iPhone bleibt der Schalter weg", options, async (ctx) => {
    const { dom, timers, pulses, ex } = setup(ctx);
    const vibrations = [];
    const row = dom.el("exerciseHapticsRow");
    const original = sb.navigator.vibrate;
    let platform;
    sb.getAppInstallPlatform = () => platform;
    sb.window.Capacitor.isNativePlatform = () => false;
    try {
      const isShown = () => { row.classList.add("hidden"); sb.initExerciseHaptics(); return !row.classList.contains("hidden"); };
      sb.navigator.vibrate = ms => vibrations.push(ms);
      platform = "desktop";
      assert.equal(isShown(), false);
      platform = "android";
      assert.equal(isShown(), true);
      sb.setExerciseHaptics(true);
      sb.playExerciseHaptics(ex, true);
      timers.advance(200);
      assert.deepEqual(vibrations, [20]);
      assert.equal(pulses.length, 0);
      sb.navigator.vibrate = undefined;
      platform = "ios";
      assert.equal(isShown(), false);
    } finally { sb.navigator.vibrate = original; }
  });

  t.test("Haptik: Fehlversuch zweimal, Korrektur einmal, keine Impulse nach dem Lösen", options, (ctx) => {
    const { ex, timers, pulses } = setup(ctx);
    const wrong = ex.choices.find(key => key !== ex.targetItem.key);
    sb.handleAnswer(wrong, null);
    timers.advance(60);
    sb.handleAnswer(wrong, null);
    assert.deepEqual(pulses, ["LIGHT"]);
    timers.advance(50);
    assert.deepEqual(pulses, ["LIGHT", "LIGHT"]);
    sb.handleAnswer(ex.targetItem.key, null);
    sb.handleAnswer(ex.targetItem.key, null);
    timers.advance(150);
    assert.deepEqual(pulses, ["LIGHT", "LIGHT", "LIGHT"]);
  });

  t.test("Haptik: keine Impulse für MIDI-Spielübungen, verbundene oder bereits genutzte MIDI-Eingabe", options, (ctx) => {
    const { state, timers, pulses } = setup(ctx);
    for (const type of ["midi-interval", "midi-chord", "midi-scale"]) {
      state.currentExercise = { type };
      sb.playExerciseHaptics(state.currentExercise, true);
    }
    sb.isMidiConnected = () => true;
    for (const type of ["melody", "solfege", "rhythm-tap", "notation-treble"]) {
      state.currentExercise = { type };
      sb.playExerciseHaptics(state.currentExercise, false);
      timers.advance(150);
    }
    sb.isBlockingOverlayOpenForMidi = () => false;
    sb.handleRhythmTapInput = () => 1;
    state.currentExercise = { type: "rhythm-tap" };
    sb.dispatchMidiNoteOn(60, 100, "Test");
    sb.isMidiConnected = () => false;
    sb.playExerciseHaptics(state.currentExercise, true);
    assert.deepEqual(pulses, []);
    state.currentExercise = { type: "rhythm-tap" };
    sb.playExerciseHaptics(state.currentExercise, true);
    assert.deepEqual(pulses, ["LIGHT"]);
  });

  t.test("Haptik: nur Sofort-Prüfung, keine Auflösung bei übersprungenen Fragen", options, (ctx) => {
    const { state, ex, pulses, timers } = setup(ctx);
    state.exam = { active: true, feedbackMode: "blind", plan: [ex.type], questions: [], currentIdx: 0, totalQuestions: 5 };
    const record = status => sb.recordExamQuestionEntry({ mode: ex.type, status });
    record("correct");
    record("wrong");
    state.exam.feedbackMode = "instant";
    record("skipped");
    timers.advance(150);
    assert.equal(pulses.length, 0);
    record("correct");
    assert.equal(pulses.length, 1);
    record("wrong");
    timers.advance(150);
    assert.equal(pulses.length, 3);
  });

  t.test("Haptik: bestandene Klopfrunde mit Teilpunkten bestätigt den sichtbaren Erfolg", options, (ctx) => {
    const { state, timers, pulses } = setup(ctx);
    state.settings.mode = "rhythm-tap";
    sb.generateExercise();
    const ex = state.currentExercise;
    state.exam = { active: true, feedbackMode: "instant", plan: [ex.type], questions: [], currentIdx: 0, totalQuestions: 1 };
    const expectedEvents = [{ timeMs: 0, beatIdx: 0 }];
    const res = { passed: true, exactCount: 0, closeCount: 1, extraCount: 0, avgDiffMs: 50,
      extraTapsMs: [], expResults: [{ beatIdx: 0, status: "close" }] };
    sb.handleExamRhythmTapFinished(ex, { expectedEvents, beatMs: 500, tapsMs: [50] }, res);
    timers.advance(150);
    assert.equal(state.exam.questions[0].status, "partial");
    assert.deepEqual(pulses, ["LIGHT"]);
  });

  t.test("Haptik: Nur-Hören, Tutorial und Lösung bleiben still, zweiter Impuls ist abbrechbar", options, (ctx) => {
    const { state, ex, pulses, timers } = setup(ctx);
    sb.resetExerciseStreakOnAttempt(ex);
    state.listenOnly.active = true;
    sb.playExerciseHaptics(ex, true);
    state.listenOnly.active = false;
    ex.isTutorialDemo = true;
    sb.playExerciseHaptics(ex, false);
    ex.isTutorialDemo = false;
    assert.equal(pulses.length, 0);
    sb.playExerciseHaptics(ex, false);
    sb.setExerciseHaptics(false);
    timers.advance(200);
    sb.playExerciseHaptics(ex, true);
    assert.equal(pulses.length, 1);
    sb.setExerciseHaptics(true);
    sb.playExerciseHaptics(ex, false);
    state.currentView = "tuner";
    timers.advance(200);
    assert.equal(pulses.length, 2);
  });
};
