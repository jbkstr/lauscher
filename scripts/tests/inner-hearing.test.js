// Stell dir die Quinte vor (js/inner-hearing.js): Aufgabenplan, Ablauf, Klang, Abbruch und getrennte Wertung.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("inner-hearing");
  const opts = { tier: "standard" };
  const semitones = key => getLex("HARMONIC_DATA").intervals[key].semitones;
  const settle = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

  function setup(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("innerHearingBackdrop").classList.add("modal-hidden");
    sb.canUseHistory = () => false;
    sb.getOpenModalName = () => null;
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    engine.getActiveChordStems = () => ["piano"];
    return { state, timers, spy, dom, steps: () => spy.calls.filter(c => c.name === "playStep"),
      midis: () => spy.calls.filter(c => c.name === "playStep").map(c => getLex("noteToMidi")(c.args[0][0])) };
  }
  const listen = async env => { await settle(); env.timers.advance(5000); };

  t.test("Quinte vorstellen: jede Runde mischt Quinten mit tieferen und höheren Tönen, die weiten zuerst", opts, async () => {
    const orders = new Set();
    const counts = new Set();
    for (let n = 0; n < 300; n++) {
      const plan = sb.planInnerHearingRound();
      const others = plan.filter(key => key !== "P5");
      assert.equal(plan.length, 6);
      assert.ok(others.length >= 2 && others.length <= 4);
      assert.ok(plan.slice(0, 2).every(key => ["P5", "M3", "P8"].includes(key)));
      assert.ok(plan.slice(2).every(key => ["P5", "P4", "m6"].includes(key)));
      assert.ok(others.some(key => semitones(key) < 7) && others.some(key => semitones(key) > 7));
      for (let i = 1; i < others.length; i++) assert.notEqual(others[i], others[i - 1]);
      orders.add(plan.map(key => key === "P5").join());
      counts.add(others.length);
    }
    assert.equal(counts.size, 3, "Mitzählen verrät die letzte Antwort nicht");
    assert.ok(orders.size > 20, "kein festes Muster");
  });

  t.test("Quinte vorstellen: Ausgangston allein, dann genau ein Vergleichston, dann die Auflösung", opts, async ctx => {
    const env = setup(ctx);
    const { state } = env;
    const profile = JSON.stringify(state.profile);
    const roots = [];
    assert.equal(sb.openInnerHearing(), true);
    assert.equal(env.steps().length, 0, "vor dem ersten Tipp bleibt es still");
    for (let i = 1; i <= 6; i++) {
      env.spy.reset();
      sb.startInnerHearingTask();
      sb.compareInnerHearing();
      assert.equal(state.innerHearing.phase, "imagine", "vergleichen erst nach dem Ausgangston");
      await listen(env);
      const { rootMidi, candidate } = state.innerHearing;
      roots.push(rootMidi);
      assert.deepEqual(env.midis(), [rootMidi]);
      env.timers.advance(600000);
      assert.equal(state.innerHearing.phase, "imagine", "die Pause endet nie von selbst");
      assert.equal(env.steps().length, 1);

      sb.compareInnerHearing();
      sb.answerInnerHearing(true);
      assert.equal(state.innerHearing.phase, "compare", "antworten erst mit dem Klang");
      await listen(env);
      assert.deepEqual(env.midis(), [rootMidi, rootMidi + semitones(candidate)]);
      assert.deepEqual(env.steps()[0].args.slice(1), env.steps()[1].args.slice(1), "gleiche Dauer und gleicher Anschlag");
      sb.playInnerHearing("candidate");
      await listen(env);
      assert.equal(state.innerHearing.candidate, candidate, "Wiederholen ändert den Ton nicht");

      env.spy.reset();
      sb.answerInnerHearing(true);
      await listen(env);
      assert.equal(state.innerHearing.phase, "answered");
      assert.deepEqual(env.midis(), [rootMidi, rootMidi + 7]);
      env.spy.reset();
      sb.playInnerHearing("heard");
      await listen(env);
      assert.deepEqual(env.midis(), [rootMidi, rootMidi + semitones(candidate)]);
    }
    for (let i = 1; i < 6; i++) assert.notEqual(roots[i], roots[i - 1]);
    sb.startInnerHearingTask();
    assert.equal(state.innerHearing.index, 1, "eine weitere Runde beginnt von vorn");
    sb.leaveInnerHearing();
    assert.equal(JSON.stringify(state.profile), profile, "nichts gewertet oder gespeichert");
  });

  t.test("Quinte vorstellen: vor der Antwort verrät der Text weder Ton noch Lösung", opts, async ctx => {
    const env = setup(ctx);
    const text = name => env.dom.el("innerHearing" + name).textContent;
    const names = ["Heading", "Message", "Yes", "No", "PlayHeard", "Replay", "Next", "Sound"];
    const shown = [];
    for (const candidate of ["P5", "M3", "P8", "P4", "m6"]) {
      sb.openInnerHearing();
      env.state.innerHearing.plan = Array(6).fill(candidate);
      sb.startInnerHearingTask();
      await listen(env);
      sb.compareInnerHearing();
      await listen(env);
      shown.push(JSON.stringify(names.map(text)));
      sb.answerInnerHearing(candidate === "P5");
      await listen(env);
      assert.equal(text("Heading"), "Richtig!");
      assert.match(text("Message"), candidate === "P5" ? /war die Quinte/ : semitones(candidate) < 7 ? /tiefer/ : /höher/);
      sb.leaveInnerHearing();
    }
    assert.equal(new Set(shown).size, 1);
  });

  t.test("Quinte vorstellen: Schließen und Unterbrechen stoppen den Klang, stumm gibt es einen Hinweis", opts, async ctx => {
    const env = setup(ctx);
    const { state } = env;
    sb.openInnerHearing();
    sb.startInnerHearingTask();
    sb.leaveInnerHearing();
    await listen(env);
    assert.equal(env.steps().length, 0, "nach dem Schließen erklingt nichts mehr");
    assert.equal(state.innerHearing, null);

    sb.openInnerHearing();
    sb.startInnerHearingTask();
    await settle();
    const { rootMidi, candidate } = state.innerHearing;
    sb.stopInnerHearingPlayback();
    assert.equal(state.innerHearing.sound, null);
    assert.deepEqual([state.innerHearing.phase, state.innerHearing.rootMidi, state.innerHearing.candidate], ["imagine", rootMidi, candidate], "eine Unterbrechung löst nichts auf");

    sb.leaveInnerHearing();
    state.master.muted = true;
    sb.openInnerHearing();
    sb.startInnerHearingTask();
    await settle();
    assert.ok(state.innerHearing.problem);
    assert.equal(state.innerHearing.isHeard, false);
    sb.leaveInnerHearing();
  });
};
