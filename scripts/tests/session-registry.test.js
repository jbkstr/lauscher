// Tests für js/session-registry.js: zentrale Audio- & Sitzungs-Registry für
// Hintergrund-/Unterbrechungs-Stopp (stopAllAudioSessionsForBackground) und PWA-Update-Sperre (canApplyPwaUpdateNow).
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  t.suite("navigation");

  t.test("Session-Registry: Validierung, stabile order-Sortierung & Idempotenz pro ID", { tier: "fast" }, () => {
    const register = getLex("registerAudioSession");
    const unregister = getLex("unregisterAudioSession");
    const list = getLex("getRegisteredAudioSessions");
    const stopAll = getLex("stopRegisteredAudioSessions");

    assert.throws(() => register("", { stop: () => {} }), /id/i);
    assert.throws(() => register("x", null), /Objekt/i);
    assert.throws(() => register("x", {}), /stop/i);
    assert.throws(() => register("x", { stop: () => {}, isActive: true }), /isActive/i);
    assert.throws(() => register("x", { stop: () => {}, order: NaN }), /order/i);

    const calls = [];
    const ids = ["__test_b", "__test_a", "__test_c"];
    try {
      register("__test_b", { order: -100, stop: () => calls.push("b1") });
      register("__test_a", { order: -200, stop: () => calls.push("a") });
      register("__test_c", { order: -100, stop: () => calls.push("c") });
      // Idempotentes Überschreiben derselben ID behält die stabile Position bei
      register("__test_b", { order: -100, stop: () => calls.push("b2") });

      const testEntries = list().filter((e) => e.id.startsWith("__test_"));
      assert.deepStrictEqual(testEntries.map((e) => e.id), ["__test_a", "__test_b", "__test_c"]);

      stopAll();
      assert.deepStrictEqual(calls, ["a", "b2", "c"]);
    } finally {
      ids.forEach((id) => unregister(id));
    }
    assert.strictEqual(list().some((e) => e.id.startsWith("__test_")), false, "Test-Sitzungen wieder abgemeldet");
  });

  t.test("Session-Registry: werfender Stopper blockiert nachfolgende Sitzungen nicht", { tier: "fast" }, () => {
    const register = getLex("registerAudioSession");
    const unregister = getLex("unregisterAudioSession");
    const stopAll = getLex("stopRegisteredAudioSessions");

    const calls = [];
    const ids = ["__test_err_1", "__test_err_boom", "__test_err_2"];
    try {
      register("__test_err_1", { order: -300, stop: () => calls.push("before") });
      register("__test_err_boom", {
        order: -299,
        stop: () => {
          calls.push("boom");
          throw new Error("simulierter Stopp-Fehler");
        }
      });
      register("__test_err_2", { order: -298, stop: () => calls.push("after") });

      assert.doesNotThrow(() => stopAll());
      assert.deepStrictEqual(calls, ["before", "boom", "after"]);
    } finally {
      ids.forEach((id) => unregister(id));
    }
  });

  t.test("Session-Registry: reason 'interrupted' lässt onMidiAppBackground aus, normaler Hintergrund-Stopp ruft es auf", { tier: "fast" }, () => {
    const origMidiBg = sb.onMidiAppBackground;
    const origMidiTimers = sb.cancelMidiPlayTimers;
    let midiBgCalls = 0;
    let midiTimerCalls = 0;
    try {
      sb.onMidiAppBackground = () => { midiBgCalls++; };
      sb.cancelMidiPlayTimers = () => { midiTimerCalls++; };

      sb.stopAllAudioSessionsForBackground({ reason: "interrupted" });
      assert.strictEqual(midiTimerCalls, 1, "cancelMidiPlayTimers läuft auch bei interrupted");
      assert.strictEqual(midiBgCalls, 0, "onMidiAppBackground läuft bei interrupted NICHT");

      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(midiTimerCalls, 2, "cancelMidiPlayTimers läuft im normalen Hintergrund-Stopp");
      assert.strictEqual(midiBgCalls, 1, "onMidiAppBackground läuft im normalen Hintergrund-Stopp");

      // Auch handleAudioSessionInterrupted("interrupted") respektiert stopOnInterrupt: false
      sb.handleAudioSessionInterrupted("interrupted");
      assert.strictEqual(midiTimerCalls, 3);
      assert.strictEqual(midiBgCalls, 1, "handleAudioSessionInterrupted darf onMidiAppBackground nicht auslösen");
    } finally {
      sb.onMidiAppBackground = origMidiBg;
      sb.cancelMidiPlayTimers = origMidiTimers;
    }
  });

  t.test("iOS: Der Wechsel zur Aufnahme bricht den eigenen Mikrofonstart nicht ab, eine spätere Unterbrechung schon", { tier: "fast" }, async () => {
    let stops = 0;
    sb.stopAllAudioSessionsForBackground = () => { stops++; };
    const capture = getLex("_pitchCapture");
    capture.startPromise = Promise.resolve();
    sb.handleAudioSessionInterrupted("interrupted");
    assert.equal(stops, 0, "Singübung startet gerade");
    capture.startPromise = null;
    sb.handleAudioSessionInterrupted("interrupted");
    assert.equal(stops, 1);
    const tuner = getLex("_tuner");
    tuner.starting = true;
    sb.handleAudioSessionInterrupted("interrupted");
    tuner.starting = false;
    assert.equal(stops, 1, "Tuner startet gerade");
  });

  t.test("Session-Registry: stopClosingMusic-Rückruf und pauseWarmupSession({ keepPlayback: false }) bleiben erhalten", { tier: "fast" }, () => {
    const origStopClosing = sb.stopClosingMusic;
    const origPauseWarmup = sb.pauseWarmupSession;
    let closingCallbackCalled = 0;
    let warmupOpts = null;
    try {
      sb.stopClosingMusic = () => () => { closingCallbackCalled++; };
      sb.pauseWarmupSession = (opts) => { warmupOpts = opts; };

      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(closingCallbackCalled, 1, "Rückgabefunktion von stopClosingMusic() muss aufgerufen werden");
      assert.strictEqual(warmupOpts?.keepPlayback, false, "pauseWarmupSession erhält { keepPlayback: false }");
    } finally {
      sb.stopClosingMusic = origStopClosing;
      sb.pauseWarmupSession = origPauseWarmup;
    }
  });

  t.test("Session-Registry: canApplyPwaUpdateNow respektiert blocksPwaUpdate und alle registrierten aktiven Sitzungen", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    state.currentView = "home";

    const register = getLex("registerAudioSession");
    const unregister = getLex("unregisterAudioSession");
    const hasActive = getLex("hasActiveRegisteredSession");
    const canApply = () => getLex("canApplyPwaUpdateNow")();

    assert.strictEqual(canApply(), true, "Ruhige Startseite erlaubt PWA-Update");

    // 1. Custom-Session mit blocksPwaUpdate: true vs. false
    let activeBlocking = true;
    let activeNonBlocking = true;
    try {
      register("__test_non_blocking", {
        blocksPwaUpdate: false,
        stop: () => { activeNonBlocking = false; },
        isActive: () => activeNonBlocking
      });
      assert.strictEqual(hasActive(), true, "ohne forPwaUpdate meldet hasActiveRegisteredSession auch nicht-blockierende aktive Sitzungen");
      assert.strictEqual(hasActive({ forPwaUpdate: true }), false, "blocksPwaUpdate: false blockiert PWA-Update nicht");
      assert.strictEqual(canApply(), true);

      register("__test_blocking", {
        blocksPwaUpdate: true,
        stop: () => { activeBlocking = false; },
        isActive: () => activeBlocking
      });
      assert.strictEqual(canApply(), false, "blocksPwaUpdate: true sperrt PWA-Update");

      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(activeBlocking, false);
      assert.strictEqual(activeNonBlocking, false);
      assert.strictEqual(canApply(), true, "nach Hintergrund-Stopp ist PWA-Update wieder frei");
    } finally {
      unregister("__test_non_blocking");
      unregister("__test_blocking");
    }

    // 2. Tutorial-Sondersemantik: sowohl isExerciseTutorialActive() als auch isExerciseTutorialRunning() blockieren PWA-Update,
    // aber stopExerciseTutorial() läuft beim Hintergrund-Stopp nur wenn isExerciseTutorialRunning() wahr ist.
    const origTutActive = sb.isExerciseTutorialActive;
    const origTutRunning = sb.isExerciseTutorialRunning;
    const origTutStop = sb.stopExerciseTutorial;
    let tutActive = false;
    let tutRunning = false;
    let tutStopCalls = 0;
    try {
      sb.isExerciseTutorialActive = () => tutActive;
      sb.isExerciseTutorialRunning = () => tutRunning;
      sb.stopExerciseTutorial = () => {
        tutStopCalls++;
        tutRunning = false;
        tutActive = false;
      };

      tutActive = true;
      tutRunning = false;
      assert.strictEqual(canApply(), false, "aktives Tutorial-Overlay blockiert PWA-Update");
      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(tutStopCalls, 0, "stopExerciseTutorial läuft nicht, wenn nur Overlay aktiv (nicht running)");

      tutActive = false;
      tutRunning = true;
      assert.strictEqual(canApply(), false, "laufendes Tutorial-Vorspiel blockiert PWA-Update");
      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(tutStopCalls, 1, "stopExerciseTutorial läuft, wenn Tutorial running ist");
      assert.strictEqual(canApply(), true, "danach ist PWA-Update wieder erlaubt");
    } finally {
      sb.isExerciseTutorialActive = origTutActive;
      sb.isExerciseTutorialRunning = origTutRunning;
      sb.stopExerciseTutorial = origTutStop;
    }

    // 3. Rhythmus-Rad, Einsingen & Studio-Mix blockieren ebenfalls einzeln und geben nach Stopp wieder frei
    const rw = getLex("_rwState");
    const engine = getLex("audioEngine");
    const prevWarmup = state.warmup;
    try {
      rw.running = true;
      assert.strictEqual(canApply(), false, "laufendes Rhythmus-Rad blockiert PWA-Update");
      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(rw.running, false);
      assert.strictEqual(canApply(), true);

      state.warmup = { status: "running", cues: {} };
      assert.strictEqual(canApply(), false, "laufendes Einsingen blockiert PWA-Update");
      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(state.warmup.status, "paused");
      assert.strictEqual(canApply(), true);

      engine.activeStudioMixSession = { studioMixSession: true, stopped: false, allNodes: [] };
      assert.strictEqual(canApply(), false, "aktive Studio-Mix-Sitzung blockiert PWA-Update");
      sb.stopAllAudioSessionsForBackground();
      assert.strictEqual(engine.activeStudioMixSession, null);
      assert.strictEqual(canApply(), true);
    } finally {
      rw.running = false;
      state.warmup = prevWarmup;
      engine.activeStudioMixSession = null;
    }
  });

  t.test("Parität: alle erwarteten Klang- & Mikrofon-Sitzungen sind nach App-Load in der richtigen Reihenfolge registriert", { tier: "fast" }, () => {
    const entries = getLex("getRegisteredAudioSessions")();
    const byId = new Map(entries.map((e) => [e.id, e]));
    const expectedIds = [
      "hearing-comparison",
      "listening-aid",
      "inner-hearing",
      "musical-encore",
      "closing-music",
      "listening-pause",
      "exercise-haptics",
      "studio-comp-meter",
      "playback",
      "studio-mix",
      "metronome",
      "rhythm-wheel",
      "warmup",
      "tuner",
      "drone",
      "sing-match",
      "midi-play",
      "midi-background",
      "freeplay",
      "fretboard",
      "piano-guide",
      "listen-only",
      "nashville",
      "tutorial",
      "welcome-onboarding"
    ];

    assert.deepStrictEqual(entries.map((e) => e.id), expectedIds, "Registrierte Sitzungen und Reihenfolge müssen vollständig sein");

    // Spezifische Reihenfolge-Invarianten: Haptik & Studio-Comp-Meter vor stopPlayback()
    const indexOf = (id) => entries.findIndex((e) => e.id === id);
    assert.ok(indexOf("hearing-comparison") < indexOf("playback"));
    assert.ok(indexOf("exercise-haptics") < indexOf("playback"));
    assert.ok(indexOf("studio-comp-meter") < indexOf("playback"));

    // MIDI-Sonderfall: stopOnInterrupt: false
    assert.strictEqual(byId.get("midi-background").stopOnInterrupt, false);
    assert.strictEqual(byId.get("midi-play").stopOnInterrupt, true);

    // Alle PWA-blockierenden Sitzungen liefern isActive-Funktion
    const expectedPwaBlockers = [
      "hearing-comparison", "listening-aid", "inner-hearing", "musical-encore", "closing-music", "listening-pause",
      "playback", "studio-mix", "metronome", "rhythm-wheel", "warmup",
      "tuner", "drone", "sing-match", "listen-only", "tutorial"
    ];
    for (const id of expectedPwaBlockers) {
      const entry = byId.get(id);
      assert.strictEqual(entry.blocksPwaUpdate, true, `${id}: blocksPwaUpdate muss true sein`);
      assert.strictEqual(typeof entry.isActive, "function", `${id}: isActive-Funktion fehlt`);
    }
  });
};
