// Bildschirm anlassen (js/screen-wake.js): „Nur hören“ und „Heute nur hören“ halten ihn an, beim Beenden, im Hintergrund und
// nach einer Stunde geht er wieder aus, auch wenn die Sperre erst nach dem Beenden kommt.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const flush = async () => { for (let i = 0; i < 10; i++) await Promise.resolve(); };

  t.suite("screen-wake");

  function setup(ctx, { fail = false } = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom();
    const locks = [];
    const prev = sb.navigator.wakeLock;
    sb.navigator.wakeLock = {
      request: async () => {
        if (fail) throw new Error("NotAllowedError");
        const lock = { released: false, release: async () => { lock.released = true; } };
        locks.push(lock);
        return lock;
      }
    };
    const restore = () => {
      ["a", "b", "listen-only"].forEach(owner => sb.keepScreenAwake(owner, false));
      sb.navigator.wakeLock = prev;
    };
    return { state, timers, locks, held: () => locks.filter(lock => !lock.released).length, restore };
  }

  t.test("Eine Sperre für alle: Sie bleibt, solange einer sie braucht, und kommt nach dem Hintergrund wieder", async (ctx) => {
    const { locks, held, restore } = setup(ctx);
    try {
      sb.keepScreenAwake("a", true);
      sb.keepScreenAwake("b", true);
      await flush();
      assert.equal(locks.length, 1);
      sb.keepScreenAwake("a", false);
      await flush();
      assert.equal(held(), 1);
      locks[0].released = true;                 // der Browser gibt sie im Hintergrund selbst frei
      await sb.syncScreenWakeLock();
      assert.equal(held(), 1);
      assert.equal(locks.length, 2);
      sb.keepScreenAwake("b", false);
      await flush();
      assert.equal(held(), 0);
      // Beendet, bevor die Sperre da ist
      sb.keepScreenAwake("a", true);
      sb.keepScreenAwake("a", false);
      await flush();
      assert.equal(held(), 0);
    } finally { restore(); }
  });

  t.test("Nach einer Stunde darf der Bildschirm wieder ausgehen, ein neuer Start zählt neu", async (ctx) => {
    const { timers, held, restore } = setup(ctx);
    try {
      sb.keepScreenAwake("a", true);
      await flush();
      timers.advance(50 * 60000);
      sb.keepScreenAwake("a", true);
      timers.advance(50 * 60000);
      await flush();
      assert.equal(held(), 1);
      timers.advance(11 * 60000);
      await flush();
      assert.equal(held(), 0);
    } finally { restore(); }
  });

  t.test("Nur hören hält den Bildschirm an, bis es endet oder die App in den Hintergrund geht", async (ctx) => {
    const { state, held, restore } = setup(ctx);
    try {
      sb.ensureAudioReady = () => Promise.resolve();
      sb.playSequence = async () => {};
      state.settings.mode = "interval-melodic";
      state.currentView = "exercise";
      sb.generateExercise();
      for (const stop of [() => sb.setListenOnlyMode(false), () => sb.stopAllAudioSessionsForBackground()]) {
        sb.setListenOnlyMode(true);
        await flush();
        assert.equal(held(), 1);
        stop();
        await flush();
        assert.equal(held(), 0);
      }
    } finally { restore(); }
  });

  t.test("In der App schaltet das native Plugin, nur bei einem Wechsel und ohne die Sperre des Browsers", async (ctx) => {
    const { locks, held, restore } = setup(ctx);
    const calls = [];
    let plugin = { setKeepAwake: async ({ enabled }) => { calls.push(enabled); } };
    sb.getCapacitorNativePlugin = name => (name === "LauscherScreen" ? plugin : null);
    try {
      sb.initScreenWake();
      assert.deepEqual(calls, [false], "nach einem Neuladen zurücksetzen");
      sb.keepScreenAwake("a", true);
      sb.keepScreenAwake("b", true);
      sb.keepScreenAwake("a", false);
      assert.deepEqual(calls, [false, true]);
      sb.keepScreenAwake("b", false);
      await flush();
      assert.deepEqual(calls, [false, true, false]);
      assert.equal(locks.length, 0);
      plugin = null;                            // ältere App ohne das Plugin
      sb.keepScreenAwake("a", true);
      await flush();
      assert.equal(held(), 1);
    } finally { restore(); }
  });

  t.test("Metronom, Bordun, Einsingen und Stimmgerät halten den Bildschirm an, bis sie enden", async (ctx) => {
    const { state, restore } = setup(ctx);
    const owners = getLex("screenWakeOwners");
    sb.ensureAudioReady = async () => true;
    try {
      void sb.startMetronome();
      assert.ok(owners.has("metronome"));
      sb.stopMetronome();
      assert.ok(!owners.has("metronome"));

      state.warmup.status = "running";
      sb.keepScreenAwake("warmup", true);
      sb.pauseWarmupSession();
      assert.ok(!owners.has("warmup"));

      state.currentView = "tuner";
      sb.getNativeRawAudioTunerPlugin = () => ({
        start: async () => ({ sampleRate: 48000, bufferSize: 8192 }), readBuffer: async () => ({ unchanged: true }), stop: async () => {}
      });
      await sb.startTunerSession();
      assert.ok(owners.has("tuner"));
      sb.stopTunerSession();
      assert.ok(!owners.has("tuner"));
      assert.equal(owners.size, 0);
    } finally { restore(); }
  });

  t.test("Lehnt das Gerät ab, läuft alles weiter", async (ctx) => {
    const { held, restore } = setup(ctx, { fail: true });
    try {
      sb.keepScreenAwake("a", true);
      await flush();
      assert.equal(held(), 0);
    } finally { restore(); }
  });
};
