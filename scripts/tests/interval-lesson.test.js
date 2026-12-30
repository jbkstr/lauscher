// Hörlektion für die ersten vier Abstände (js/interval-lesson.js): Umfang, Ablauf, Klang, Abbruch, Rückkehr und getrennte Wertung.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("tutorial");
  const opts = { tier: "standard", lex: ["_intervalLesson"] };
  const lesson = () => getLex("_intervalLesson");
  const settle = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

  function setup(ctx, { open = true } = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.canUseHistory = () => false;
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    sb.renderIntervalLesson = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    engine.getActiveChordStems = () => ["piano"];
    state.currentView = "exercise";
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    state.profile.seenTutorials = [];
    sb.generateExercise();
    sb.stopExerciseTutorial({ refreshExercise: false });
    if (open) sb.openExerciseTutorialLens(state.currentExercise, "interval", 0, { autoOffered: true });
    return { state, timers, spy, midis: () => spy.calls.filter(c => c.name === "playStep").map(c => getLex("noteToMidi")(c.args[0][0])) };
  }

  /** Eine Aufgabe hören und beantworten, liefert Ausgangston und Lösung */
  async function solve(env, wrong = false) {
    await settle();
    const { target, rootMidi, step } = lesson();
    env.timers.advance(4000);
    const other = getLex("INTERVAL_LESSON_STEPS")[step].keys.find(key => key !== target);
    sb.answerIntervalLesson(wrong ? other : target);
    return { target, rootMidi };
  }

  t.test("Hörlektion: nur bei aufwärts, Stufe 1, ohne zusätzlichen Zusammenklang", opts, async ctx => {
    const { state } = setup(ctx, { open: false });
    assert.equal(sb.isIntervalLessonExercise(state.currentExercise), true);
    assert.equal(sb.isIntervalLessonExercise({ ...state.currentExercise, playHarmonicAfter: true }), false);
    for (const type of ["interval-melodic-down", "interval-harmonic", "interval-drone", "sing-interval"]) {
      assert.equal(sb.isIntervalLessonExercise({ ...state.currentExercise, type }), false, type);
    }
    for (const level of [2, 3, 4, 5, 6, 11]) {
      assert.equal(sb.isIntervalLessonExercise({ type: "interval-melodic", choices: sb.getIntervalPoolForLevel(level) }), false, `Stufe ${level}`);
    }
    sb.openExerciseTutorialLens({ ...state.currentExercise, type: "interval-harmonic" }, "interval");
    assert.equal(getLex("_exTutorial").phase, "lens", "andere Übungen behalten ihre Einführung");
    assert.equal(lesson(), null);
    sb.stopExerciseTutorial({ refreshExercise: false });
  });

  const practiceRoots = state => {
    state.profile.levelStats = { "interval-melodic:2": [15, 0, 1, 1, 0, 0, 0, 0] };
  };

  t.test("Hörlektion: Der Ausgangston bleibt für Neulinge bei C, ohne Hinweis auf einen neuen", opts, async ctx => {
    const env = setup(ctx);
    for (const step of [0, 1, 2]) {
      sb.openIntervalLessonStep(step);
      for (let i = 0; i < getLex("INTERVAL_LESSON_STEPS")[step].tasks; i++) {
        sb.startIntervalLessonTask();
        assert.equal(lesson().rootMidi, 60);
        assert.equal(lesson().isNewRoot, false);
        await solve(env);
      }
      sb.startIntervalLessonTask({ extra: true });
      assert.equal(lesson().rootMidi, 60, "auch beim freiwilligen Beispiel");
      await solve(env);
    }
  });

  t.test("Hörlektion: sechs Entscheidungen, danach zwei Aufgaben mit Tipps und nichts gewertet", opts, async ctx => {
    const env = setup(ctx);
    const { state } = env;
    practiceRoots(state); // wer schon geübt hat und die Lektion noch einmal öffnet
    const before = state.currentExercise;
    const stats = JSON.stringify(state.profile.levelStats || {});
    const weights = JSON.stringify([state.sessionReview, state.profile.reviewWeights]);
    const solved = [];
    for (const count of [1, 2, 3]) {
      assert.equal(lesson().phase, "compare");
      sb.startIntervalLessonTask();
      for (let i = 0; i < count; i++) {
        solved.push(await solve(env));
        assert.equal(lesson().phase, "answered");
        assert.equal(state.currentExercise, before, "die Aufgabe dahinter bleibt unberührt");
        sb.continueIntervalLesson();
      }
    }
    assert.equal(solved.length, 6);
    assert.ok(["P1", "P8"].includes(solved[0].target));
    assert.ok(solved.slice(1, 3).every(s => ["M3", "P5"].includes(s.target)));
    const lastThree = solved.slice(3).map(s => s.target);
    assert.ok(lastThree.includes("M3") && lastThree.includes("P5") && lastThree.some(key => ["P1", "P8"].includes(key)));
    assert.deepEqual(solved.slice(0, 2).map(s => s.rootMidi), [60, 60], "zuerst derselbe Ausgangston wie im Vergleich");
    for (let i = 2; i < 6; i++) assert.notEqual(solved[i].rootMidi, solved[i - 1].rootMidi, "danach jedes Mal ein neuer");

    assert.equal(lesson(), null);
    assert.equal(sb.isExerciseTutorialActive(), false);
    assert.notEqual(state.currentExercise, before);
    assert.equal(sb.getExerciseScaffoldState().active, true);
    assert.equal(JSON.stringify(state.profile.levelStats || {}), stats);
    assert.equal(JSON.stringify([state.sessionReview, state.profile.reviewWeights]), weights);
    assert.ok(state.profile.seenTutorials.includes("interval"));
    sb.clearExerciseScaffold();
  });

  t.test("Hörlektion: jedes Beispiel spielt genau zwei Töne im richtigen Abstand, auch die Prime", opts, async ctx => {
    const env = setup(ctx);
    for (const [key, semitones] of [["P1", 0], ["P8", 12], ["P1", 0]]) {
      env.spy.reset();
      sb.playIntervalLessonExample(key);
      await settle();
      env.timers.advance(4000);
      assert.deepEqual(env.midis(), [60, 60 + semitones], key);
    }
    assert.deepEqual([...lesson().heard].sort(), ["P1", "P8"]);
    // Ein neuer Tipp beendet das laufende Beispiel vor dem zweiten Ton
    env.spy.reset();
    sb.playIntervalLessonExample("P8");
    await settle();
    sb.playIntervalLessonExample("P1");
    await settle();
    env.timers.advance(4000);
    assert.deepEqual(env.midis(), [60, 60, 60]);
  });

  t.test("Hörlektion: Antworten erst mit dem Klang, nach einem Fehler vergleichen und freiwillig ein weiteres Beispiel", opts, async ctx => {
    const env = setup(ctx);
    practiceRoots(env.state);
    sb.startIntervalLessonTask();
    sb.answerIntervalLesson("P1");
    assert.equal(lesson().phase, "task", "vor dem ersten Ton zählt kein Tipp");
    const { target, rootMidi } = await solve(env, true);
    assert.equal(lesson().phase, "answered");
    assert.notEqual(lesson().answer, target);
    env.spy.reset();
    sb.playIntervalLessonExample(lesson().answer);
    await settle();
    env.timers.advance(4000);
    assert.equal(env.midis()[0], rootMidi, "Vergleich vom selben Ausgangston");

    const { index, step } = lesson();
    sb.startIntervalLessonTask({ extra: true });
    assert.equal(lesson().index, index, "das weitere Beispiel verschiebt nichts");
    assert.notEqual(lesson().rootMidi, rootMidi);
    await solve(env);
    sb.continueIntervalLesson();
    assert.equal(lesson().step, step + 1);
  });

  t.test("Hörlektion: Schließen stoppt den Klang, behält die Aufgabe und gilt als gesehen", opts, async ctx => {
    const env = setup(ctx);
    const { state, timers, spy } = env;
    const ex = state.currentExercise;
    sb.playIntervalLessonExample("P8");
    await settle();
    spy.reset();
    assert.equal(sb.dismissExerciseTutorialByUser(), true);
    timers.advance(10000);
    assert.deepEqual(env.midis(), [], "kein zweiter Ton nach dem Schließen");
    assert.equal(state.currentExercise, ex);
    assert.equal(sb.getExerciseScaffoldState().active, false);
    assert.ok(state.profile.seenTutorials.includes("interval"));

    // Schließen, während der Ton noch lädt
    sb.openExerciseTutorialLens(ex, "interval");
    sb.startIntervalLessonTask();
    sb.dismissExerciseTutorialByUser();
    await settle();
    timers.advance(10000);
    assert.deepEqual(env.midis(), []);

    // Über „Demo“ bei schon gelöster Aufgabe: danach steht eine frische da
    ex.isSolved = true;
    sb.openExerciseTutorialLens(ex, "interval");
    sb.dismissExerciseTutorialByUser();
    assert.notEqual(state.currentExercise, ex);
  });

  t.test("Hörlektion: Im Hintergrund endet nur der Klang, ohne Ton gibt es einen Hinweis", opts, async ctx => {
    const env = setup(ctx);
    const { state, timers } = env;
    sb.playIntervalLessonExample("P8");
    await settle();
    env.spy.reset();
    sb.stopAllAudioSessionsForBackground();
    timers.advance(5000);
    assert.deepEqual(env.midis(), []);
    assert.ok(lesson(), "die Karte bleibt offen");
    state.master.muted = true;
    sb.startIntervalLessonTask();
    await settle();
    assert.ok(lesson().problem);
    assert.equal(lesson().canAnswer, false);
    sb.dismissExerciseTutorialByUser();
  });

  t.test("Hörlektion: Start aus einem Lernpfad bleibt im Lernpfad", opts, async ctx => {
    const env = setup(ctx, { open: false });
    const { state } = env;
    sb.launchLearningPathStep("first-year", "interval-melodic:1");
    sb.stopExerciseTutorial({ refreshExercise: false });
    const run = JSON.stringify(state.learningPathRun);
    assert.ok(state.learningPathRun);
    sb.openExerciseTutorialLens(state.currentExercise, "interval");
    assert.ok(lesson());
    sb.finishGuidedTutorialIntoScaffold("interval");
    assert.equal(JSON.stringify(state.learningPathRun), run);
    assert.equal(sb.isIntervalLessonExercise(state.currentExercise), true);
    sb.clearExerciseScaffold();
  });
};
