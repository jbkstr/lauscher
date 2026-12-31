// „Nur hören“ von Aufgabe zu Aufgabe, Summ-Pause und die Schleife des gesuchten Tons beim Solfège.
"use strict";

const { setupPlayback, settle } = require("./lib/playback-setup.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["humPauseTimer"] };

  t.suite("listen-only");

  function setup(ctx, mode, level = 1) {
    const env = setupPlayback(t, ctx);
    env.state.settings.mode = mode;
    const key = getLex("getExerciseModeLevelSettingKey")(mode);
    if (key) env.state.settings[key] = level;
    sb.generateExercise();
    const createElement = sb.document.createElement.bind(sb.document);
    sb.document.createElement = (tag) => Object.assign(createElement(tag), { remove() {} });
    env.spy.reset();
    return env;
  }

  t.test("Nur hören: Frage, Lösung und die nächste Aufgabe folgen von selbst, bis der Modus endet", LEX, async (ctx) => {
    for (const mode of ["interval-melodic", "chord-arp-up", "cadence", "rhythm-tap", "solfege"]) {
      const { state, timers, spy } = setup(ctx, mode);
      const seen = [state.currentExercise];
      sb.setListenOnlyMode(true);
      for (let ms = 0; ms < 60000 && seen.length < 4; ms += 100) {
        await settle();
        timers.advance(100);
        if (state.currentExercise !== seen[seen.length - 1]) seen.push(state.currentExercise);
      }
      assert.equal(seen.length, 4, `${mode}: bleibt nach Aufgabe ${seen.length} stehen`);
      assert.ok(spy.soundCalls().length > 0, mode);
      assert.equal(state.streakState?.count || 0, 0, `${mode}: zählt nicht als gelöst`);
      sb.setListenOnlyMode(false);
      const last = state.currentExercise;
      spy.reset();
      await settle();
      timers.advance(30000);
      assert.equal(state.currentExercise, last, `${mode}: läuft nach dem Beenden weiter`);
      assert.equal(spy.soundCalls().length, 0, `${mode}: klingt nach dem Beenden`);
    }
  });

  t.test("Nur hören: Ist die Aufgabe schon gelöst, kommt nach kurzer Zeit die nächste, bei Klangübungen später", LEX, (ctx) => {
    for (const [mode, ms] of [["interval-melodic", "LISTEN_ONLY_POST_REVEAL_MS"], ["prod-tone", "LISTEN_ONLY_PROD_POST_REVEAL_MS"]]) {
      const { state, timers } = setup(ctx, mode);
      state.listenOnly = { active: true, token: 5, timerId: null, phase: "think" };
      let started = 0;
      sb.startListenOnlyCycle = () => { started += 1; };
      const ex = state.currentExercise;
      ex.isSolved = true;
      sb.revealListenOnlyAnswer(5);
      timers.advance(getLex(ms) - 1);
      assert.equal(state.currentExercise, ex, mode);
      timers.advance(1);
      assert.notEqual(state.currentExercise, ex, mode);
      assert.equal(started, 1, mode);
    }
  });

  t.test("Nur hören: Ein alter Schritt läuft nach Neustart oder Verlassen der Übung nicht mehr", LEX, (ctx) => {
    const { state, timers } = setup(ctx, "interval-melodic");
    const ran = [];
    state.listenOnly = { active: true, token: 1, timerId: null, phase: "think" };
    sb.scheduleListenOnlyStep(token => ran.push(token), 500, 1);
    state.listenOnly.token = 2;
    timers.advance(1000);
    assert.deepEqual(ran, []);
    sb.scheduleListenOnlyStep(token => ran.push(token), 500, 2);
    state.currentView = "home";
    timers.advance(1000);
    assert.deepEqual(ran, []);
    state.currentView = "exercise";
    sb.scheduleListenOnlyStep(() => ran.push("alt"), 500, 2);
    sb.scheduleListenOnlyStep(() => ran.push("neu"), 500, 2);
    timers.advance(1000);
    assert.deepEqual(ran, ["neu"], "nur der letzte Schritt gilt");
  });

  t.test("Nur hören: Mit Summ-Pause kommt die Lösung erst danach", LEX, (ctx) => {
    const { state, timers, dom } = setup(ctx, "interval-melodic");
    state.profile.singAlongPause = true;
    state.listenOnly = { active: true, token: 3, timerId: null, phase: "playing" };
    const revealed = [];
    sb.revealListenOnlyAnswer = (token) => revealed.push(token);
    sb.handleListenOnlyPromptEnded(state.currentExercise);
    assert.equal(dom.el("stageSubtext").textContent, "NUR HÖREN • SUMM-PAUSE");
    timers.advance(getLex("HUM_PAUSE_MS") - 1);
    assert.deepEqual(revealed, []);
    timers.advance(1);
    assert.deepEqual(revealed, [3]);
    assert.equal(sb.document.body.classList.contains("is-hum-pause"), false);
  });

  t.test("Summ-Pause: Balken und Hinweis, danach wartet die Bühne auf die Antwort", LEX, (ctx) => {
    const { state, timers, dom } = setup(ctx, "interval-melodic");
    const awaiting = [];
    sb.showAwaitingAnswerStage = (ex) => awaiting.push(ex);
    const ex = state.currentExercise;
    sb.startHumPause(ex);
    const bar = dom.el("centralStageCard").children.at(-1);
    assert.equal(bar.id, "humPauseBar");
    assert.equal(bar.style.getPropertyValue("--hum-ms"), `${getLex("HUM_PAUSE_MS")}ms`);
    assert.equal(dom.el("stageSubtext").textContent, "SUMM-PAUSE");
    assert.equal(dom.el("stageMainText").textContent, "Jetzt summen…");
    assert.ok(dom.el("stageFunctionText").textContent);
    assert.equal(sb.document.body.classList.contains("is-hum-pause"), true);
    timers.advance(getLex("HUM_PAUSE_MS"));
    assert.equal(sb.document.body.classList.contains("is-hum-pause"), false);
    assert.equal(awaiting.length, 1);
    assert.equal(awaiting[0], ex);
  });

  t.test("Summ-Pause: Wer vorher antwortet, abbricht oder weitergeht, sieht keine alte Wartebühne", LEX, (ctx) => {
    const { state, timers } = setup(ctx, "interval-melodic");
    let awaiting = 0;
    sb.showAwaitingAnswerStage = () => { awaiting += 1; };
    const ex = state.currentExercise;
    sb.startHumPause(ex);
    ex.isSolved = true;
    timers.advance(5000);
    assert.equal(awaiting, 0, "gelöst");
    ex.isSolved = false;
    sb.startHumPause(ex);
    sb.cancelHumPause();
    timers.advance(5000);
    assert.equal(awaiting, 0, "abgebrochen");
    sb.startHumPause(ex);
    sb.cancelHumPause(true);
    assert.equal(awaiting, 1, "abgeschaltet: sofort antworten");
    sb.startHumPause(ex);
    state.currentExercise = { ...ex };
    timers.advance(5000);
    assert.equal(awaiting, 1, "nächste Aufgabe");
    assert.equal(sb.document.body.classList.contains("is-hum-pause"), false);
  });

  t.test("Solfège: Der gesuchte Ton wiederholt sich, bis geantwortet, gestoppt oder die Schleife aus ist", LEX, (ctx) => {
    const step = getLex("SOLFEGE_LOOP_INTERVAL_MS");
    const ends = {
      Antwort: (state) => { state.solfegeAnswered = true; },
      "Schleife aus": (state) => { state.settings.loop = false; },
      Stopp: () => sb.stopPlayback(),
      "nächste Aufgabe": (state) => { state.currentExercise = { ...state.currentExercise }; }
    };
    for (const [name, end] of Object.entries(ends)) {
      const { state, timers, engine, spy } = setup(ctx, "solfege");
      state.settings.loop = true;
      state.isPlaying = true;
      const target = [...sb.getNotationPlayNotes(state.currentExercise.targetItem)];
      sb.scheduleSolfegeTargetLoopTick(state.currentExercise, engine.playbackId);
      timers.advance(step - 1);
      assert.equal(spy.count("playStep"), 0, name);
      timers.advance(1 + 2 * step);
      const steps = spy.calls.filter(c => c.name === "playStep");
      assert.equal(steps.length, 3, name);
      steps.forEach(c => assert.deepEqual([...c.args[0]], target, name));
      end(state);
      timers.advance(5 * step);
      assert.equal(spy.count("playStep"), 3, `${name}: Ton läuft weiter`);
    }
  });
};
