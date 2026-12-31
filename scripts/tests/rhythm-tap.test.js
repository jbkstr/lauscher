// Rhythmus nachklopfen: Einmessen der Tipp-Verzögerung und „Nur anhören“ mit Vorzähler, Muster und Ende.
"use strict";

const { setupPlayback, settle } = require("./lib/playback-setup.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const KEY = "lauschebaer_tap_latency_v1";
  const LEX = { lex: ["_tapLatencyExtraCache", "_tapLatencyCalib"] };

  t.suite("rhythm-tap");

  /** Startet das Einmessen. Die Audio-Uhr der Sandbox folgt der Testuhr, Verzögerung = später Tipp */
  async function calibrate(ctx, offsets) {
    const env = setupPlayback(t, ctx);
    getLex("_tapLatencyExtraCache = undefined; _tapLatencyCalib = null;");
    sb.getAutoOutputLatencyMs = () => 0;
    sb.getAudibleAudioClockSec = () => sb.getAudioClockSec();
    sb.unlockWebAudioSync = () => {};
    sb.startTapLatencyCalibration();
    await settle();
    const calib = getLex("_tapLatencyCalib");
    assert.equal(calib.running, true);
    const events = env.spy.calls.find(c => c.name === "playRhythmSequence").args[0];
    offsets.forEach((offset, i) => {
      if (offset === null) return;
      const at = calib.startSec * 1000 + events[4 + i][0] + offset;
      env.timers.advance(at - ctx.clock.now());
      sb.handleTapLatencyPadInput();
    });
    return { ...env, events, calib };
  }

  t.test("Einmessen: Vorzähler und Klicks laufen gleichmäßig, die mittlere Verzögerung wird gespeichert", LEX, async (ctx) => {
    const { timers, events, dom } = await calibrate(ctx, [118, 121, 120, 125, 119, 120, 122, 117, 120, 121, 118, 260]);
    assert.equal(events.length, 16);
    assert.deepEqual([...events.map(e => e[0])], Array.from({ length: 16 }, (_, i) => i * 750));
    assert.equal(dom.el("tapLatencyStatus").textContent, "12 von 12 Taps");
    assert.equal(dom.el("tapLatencyCalibrateBtn").disabled, true, "kein zweiter Start nebenher");
    timers.advance(2000);
    assert.equal(JSON.parse(sb.localStorage.getItem(KEY)).extraMs, 120);
    assert.equal(sb.getRhythmTapLatencyMs(), 120);
    assert.equal(getLex("_tapLatencyCalib"), null);
    assert.equal(dom.el("tapLatencyVal").textContent, "Eingemessen: 120\u00a0ms");
    assert.equal(dom.el("tapLatencyCalibrateBtn").disabled, false);
    assert.ok(dom.el("tapLatencyCalib").classList.contains("hidden"));
  });

  t.test("Einmessen: zu wenige oder ungleichmäßige Taps speichern nichts", LEX, async (ctx) => {
    for (const offsets of [[100, 100, 100, 100, 100], [0, 300, 20, 280, 10, 320, 0, 300, 20, 290, 5, 310]]) {
      const { timers, dom } = await calibrate(ctx, offsets);
      timers.advance(12000);
      assert.equal(sb.localStorage.getItem(KEY), null);
      assert.match(dom.el("tapLatencyStatus").textContent, /^Zu wenige oder zu ungleichmäßige Taps/);
    }
  });

  t.test("Einmessen: Je Klick zählt der erste Tipp, Tipps im Vorzähler zählen nicht, Abbrechen speichert nichts", LEX, async (ctx) => {
    const { timers, calib } = await calibrate(ctx, []);
    sb.handleTapLatencyPadInput();
    assert.equal(Object.keys(calib.diffsByClick).length, 0);
    timers.advance(calib.startSec * 1000 + 4 * 750 + 50 - ctx.clock.now());
    sb.handleTapLatencyPadInput();
    timers.advance(100);
    sb.handleTapLatencyPadInput();
    assert.deepEqual(Object.values(calib.diffsByClick).map(Math.round), [50]);
    sb.cancelTapLatencyCalibration("");
    timers.advance(20000);
    assert.equal(sb.localStorage.getItem(KEY), null);
    assert.equal(getLex("_tapLatencyCalib"), null);
  });

  t.test("Eingemessener Wert bleibt in den Grenzen und lässt sich zurücksetzen", LEX, (ctx) => {
    ctx.resetAppState();
    ctx.dom();
    const stored = (raw) => {
      sb.localStorage.setItem(KEY, raw);
      getLex("_tapLatencyExtraCache = undefined;");
      return sb.loadTapLatencyExtraMs();
    };
    assert.equal(stored('{"extraMs":180,"measuredAt":1}'), 180);
    assert.equal(stored('{"extraMs":9999}'), getLex("TAP_LATENCY_MAX_MS"));
    assert.equal(stored('{"extraMs":-500}'), getLex("TAP_LATENCY_MIN_MS"));
    assert.equal(stored("kaputt"), null);
    sb.saveTapLatencyExtraMs(null);
    assert.equal(sb.localStorage.getItem(KEY), null);
  });

  function startDemo(ctx) {
    const env = setupPlayback(t, ctx);
    env.state.settings.mode = "rhythm-tap";
    env.state.settings.rhythmTapDifficulty = 2;
    sb.generateExercise();
    env.timers.runAll?.();
    env.spy.reset();
    env.state.activeBpm = 60;
    return { ...env, ex: env.state.currentExercise };
  }

  t.test("Nur anhören: Vorzähler, Muster im richtigen Takt und Ende ohne Bewertung", async (ctx) => {
    const { state, timers, dom, spy, ex } = startDemo(ctx);
    const ended = [];
    sb.handleListenOnlyPromptEnded = (e) => ended.push(e);
    await sb.playRhythmTapDemoOnly();
    const beats = ex.beatsPerBar;
    const events = [...spy.calls.find(c => c.name === "playRhythmSequence").args[0]];
    assert.deepEqual(events.filter(e => e[1] !== "clave").map(e => e[0]), Array.from({ length: 2 * beats }, (_, i) => i * 1000));
    const claves = [...ex.tapSlots].flatMap((slot, i) => [...slot.cell.offsets].map(off => Math.round((beats + i + off) * 1000)));
    assert.deepEqual(events.filter(e => e[1] === "clave").map(e => e[0]), claves);
    assert.equal(state.isPlaying, true);
    timers.advance(60);
    assert.equal(dom.el("stageMainText").textContent, "1");
    timers.advance(beats * 1000);
    assert.equal(dom.el("stageMainText").textContent, ex.tapSlots[0].cell.short);
    timers.advance(beats * 1000 + 200);
    assert.equal(state.isPlaying, false);
    assert.equal(ended.length, 1);
    assert.equal(ended[0], ex);
    assert.equal(Boolean(ex.isSolved || ex.tapEvaluated), false);
  });

  t.test("Nur anhören: Stopp beendet die Anzeige, die nächste Aufgabe bleibt unberührt", async (ctx) => {
    const { state, timers, dom } = startDemo(ctx);
    const ended = [];
    sb.handleListenOnlyPromptEnded = (e) => ended.push(e);
    await sb.playRhythmTapDemoOnly();
    timers.advance(60);
    sb.stopPlayback();
    dom.el("stageMainText").textContent = "frei";
    timers.advance(20000);
    assert.equal(dom.el("stageMainText").textContent, "frei");
    assert.equal(ended.length, 0);
    assert.equal(state.isPlaying, false);
  });

  t.test("Nur anhören: In der Prüfung kostet es eine Wiederholung", async (ctx) => {
    const { state, spy } = startDemo(ctx);
    state.exam = { active: true };
    sb.tryConsumeExamReplay = () => false;
    await sb.playRhythmTapDemoOnly();
    assert.equal(spy.count("playRhythmSequence"), 0);
    sb.tryConsumeExamReplay = () => true;
    await sb.playRhythmTapDemoOnly();
    assert.equal(spy.count("playRhythmSequence"), 1);
  });
};
