// Hörbeispiele in „Hörst du den Unterschied?“ (js/welcome-blocks.js): spielen nur auf Tipp, enden beim Verlassen, zählen nicht mit.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, ROOT } = t;
  const fs = require("fs"), path = require("path");
  t.suite("onboarding");

  const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
  const sounds = () => getLex("WELCOME_BLOCK_SOUNDS");
  const pitches = key => sounds()[key].steps.map(([midis]) => midis.join(" ")).join(" | ");

  async function withBlocks(ctx, run) {
    const wizard = getLex("_welcomeOnboardingState"), blocks = getLex("_welcomeBlocks"), audioEngine = getLex("audioEngine");
    const saved = { ...wizard };
    const state = ctx.resetAppState();
    const clock = ctx.useFakeTimers();
    ctx.dom();
    const played = [];
    ["prepareAudioNonBlocking", "prepareWelcomeMusic", "fadeOutWelcomeMusic", "saveVisualPrefs"].forEach(name => { sb[name] = () => {}; });
    sb.ensureAudioReadyFor = async ({ guard }) => { await null; return guard(); };
    audioEngine.playStep = notes => { played.push(notes.join(" ")); };
    try {
      sb.openFirstRunOnboarding();
      sb.setWelcomeBeginnerIntroOptIn(true);
      const step = sb.getActiveWelcomeWizardSteps().indexOf("welcomeStepBlocks");
      sb.goToWelcomeStep(step, { immediate: true });
      await run({ state, blocks, played, clock, step });
    } finally {
      sb.stopWelcomeBlocks();
      sb.clearWelcomeOnboardingTimers();
      Object.assign(wizard, saved);
    }
  }

  t.test("Bausteine: jeder Knopf in index.html hat seinen Klang, das Modul lädt nicht beim Start", { tier: "fast" }, () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const keys = [...html.matchAll(/data-welcome-sound="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(keys, Object.keys(sounds()));
    assert.ok(html.includes('data-lazy-module="welcome-blocks" data-lazy-src="js/welcome-blocks.js"'));
  });

  t.test("Bausteine: die Paare unterscheiden sich nur in dem, was die Karte erklärt", { tier: "fast" }, () => {
    const scale = pitches("scale").split(" | "), song = pitches("song").split(" | ").map(Number);
    assert.ok(song.every(midi => scale.includes(String(midi))), "das Lied nutzt nur Töne der Tonleiter");
    const moves = song.slice(1).map((midi, i) => Math.sign(midi - song[i]));
    assert.ok(moves.includes(1) && moves.includes(-1), "das Lied geht auf und ab, die Tonleiter nur aufwärts");
    assert.ok(pitches("home").startsWith(pitches("open")), "beide Kadenzen beginnen gleich");
    assert.deepEqual([pitches("major"), pitches("minor")], ["60 64 67", "60 63 67"], "nur die Terz ändert sich");
  });

  t.test("Bausteine: spielen nur auf Tipp, ein neuer Tipp löst den alten Klang ab, nichts zählt mit", {}, async (ctx) => {
    await withBlocks(ctx, async ({ state, blocks, played, clock }) => {
      const before = JSON.stringify([state.profile, state.streakState, state.settings]);
      assert.deepEqual(played, []);
      sb.playWelcomeBlock("home");
      await flush();
      clock.advance(900);
      assert.equal(played.length, 2);
      sb.playWelcomeBlock("leap");
      await flush();
      clock.advance(9000);
      assert.deepEqual(played.slice(2), ["C4", "A4"], "die Kadenz läuft nicht weiter");
      assert.deepEqual([blocks.key, blocks.sound], [null, null]);
      assert.equal(JSON.stringify([state.profile, state.streakState, state.settings]), before);
    });
  });

  t.test("Bausteine: Weiter, Zurück und Hintergrund beenden den Klang, auch während das Audio startet", {}, async (ctx) => {
    for (const leave of [step => sb.goToWelcomeStep(step + 1), step => sb.goToWelcomeStep(step - 1), () => sb.pauseWelcomeOnboardingForBackground()]) {
      await withBlocks(ctx, async ({ blocks, played, clock, step }) => {
        sb.playWelcomeBlock("song");
        await flush();
        leave(step);
        clock.advance(9000);
        assert.deepEqual([blocks.sound, played.length], [null, 1]);
        sb.goToWelcomeStep(step, { immediate: true });
        sb.playWelcomeBlock("song");
        leave(step);
        await flush();
        assert.equal(played.length, 1, "kein verspäteter Klang");
      });
    }
  });
};
