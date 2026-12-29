// Erster Klang in der Einführung (js/welcome-first-sound.js): spielt nur auf Tipp, fragt vor allen Einstellungen, zählt nicht mit.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("onboarding");

  const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

  /** Assistent auf dem Schritt „Erster Klang“, target = richtige Antwort */
  async function withFirstSound(ctx, target, run) {
    const wizard = getLex("_welcomeOnboardingState"), first = getLex("_welcomeFirstSound"); // const-Objekte: von Hand sichern
    const audioEngine = getLex("audioEngine");
    const saved = { wizard: { ...wizard }, first: { ...first } };
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    const played = [], timers = [];
    let stops = 0;
    ["prepareAudioNonBlocking", "prepareWelcomeMusic", "fadeOutWelcomeMusic", "saveVisualPrefs"].forEach(name => { sb[name] = () => {}; });
    sb.ensureAudioReadyFor = async ({ guard }) => { await null; return guard(); };
    sb.playMelodicIntervalPair = (a, b) => { played.push([a, b]); return 1500; };
    audioEngine.stopPlayback = () => { stops++; timers.length = 0; };
    audioEngine.registerTimer = (fn, ms) => { timers.push({ fn, ms }); };
    const runTimers = maxMs => timers.filter(timer => timer.ms <= maxMs).forEach(timer => timer.fn());
    try {
      sb.openFirstRunOnboarding();
      first.target = target;
      sb.goToWelcomeStep(1, { immediate: true });
      await run({ state, dom, wizard, first, played, runTimers, stops: () => stops, i18n: id => dom.el(id).dataset.i18n });
    } finally {
      sb.clearWelcomeOnboardingTimers();
      Object.assign(wizard, saved.wizard);
      Object.assign(first, saved.first);
    }
  }

  t.test("Erster Klang: steht direkt nach der Sprachwahl, mit geteilten Einstellungen entfällt er", { tier: "fast" }, (ctx) => {
    const wizard = getLex("_welcomeOnboardingState");
    const shared = wizard.shared;
    ctx.resetAppState();
    try {
      wizard.shared = null;
      assert.deepEqual([...sb.getActiveWelcomeWizardSteps()].slice(0, 3), ["welcomeStepLang", "welcomeStepFirstSound", "welcomeStepProfile"]);
      wizard.shared = { payload: {} };
      assert.ok(!sb.getActiveWelcomeWizardSteps().includes("welcomeStepFirstSound"));
    } finally {
      wizard.shared = shared;
    }
  });

  t.test("Erster Klang: bleibt still bis zum Tipp, Antworten erst ab dem zweiten Ton", {}, async (ctx) => {
    await withFirstSound(ctx, "up", async ({ dom, first, played, runTimers, i18n }) => {
      assert.deepEqual(played, [], "nichts spielt von selbst");
      assert.ok(dom.el("welcomeFirstSoundUpBtn").disabled && dom.el("welcomeFirstSoundDownBtn").disabled);
      assert.equal(i18n("welcomeFirstSoundNextBtn"), "ex.skipLabel");
      sb.playWelcomeFirstSound();
      await flush();
      assert.deepEqual(played, [["G4", "D5"]]);
      sb.pressWelcomeFirstSoundDirection("up");
      assert.equal(first.answer, null, "vor dem zweiten Ton zählt kein Tipp");
      runTimers(sb.getMelodicIntervalTiming().stepMs);
      assert.ok(!dom.el("welcomeFirstSoundUpBtn").disabled);
    });
  });

  t.test("Erster Klang: Rückmeldung nennt die Richtung, danach spielen die Pfeile zum Vergleichen", {}, async (ctx) => {
    const cases = [["up", "up", "RightUp"], ["down", "down", "RightDown"], ["up", "down", "WrongUp"], ["down", "up", "WrongDown"]];
    for (const [target, answer, key] of cases) {
      await withFirstSound(ctx, target, async ({ state, dom, played, runTimers, i18n }) => {
        const before = JSON.stringify([state.profile, state.streakState, state.settings]);
        sb.playWelcomeFirstSound();
        await flush();
        runTimers(9999);
        sb.pressWelcomeFirstSoundDirection(answer);
        assert.equal(i18n("welcomeFirstSoundResult"), `welcome.firstSound${key}`);
        assert.equal(i18n("welcomeFirstSoundNextBtn"), "welcome.nextBtn");
        const marked = id => ["is-solution", "is-missed"].filter(name => dom.el(id).classList.contains(name));
        const [solution, other] = target === "up" ? ["welcomeFirstSoundUpBtn", "welcomeFirstSoundDownBtn"] : ["welcomeFirstSoundDownBtn", "welcomeFirstSoundUpBtn"];
        assert.deepEqual([marked(solution), marked(other)], [["is-solution"], answer === target ? [] : ["is-missed"]]);
        for (const direction of ["up", "down"]) {
          sb.pressWelcomeFirstSoundDirection(direction);
          await flush();
        }
        assert.deepEqual(played.slice(1), [["G4", "D5"], ["G4", "C4"]]);
        assert.equal(i18n("welcomeFirstSoundResult"), `welcome.firstSound${key}`, "Vergleichen ändert die Antwort nicht");
        assert.equal(JSON.stringify([state.profile, state.streakState, state.settings]), before, "nichts zählt mit");
      });
    }
  });

  t.test("Erster Klang: Weiter, Zurück, Hintergrund und ein Startfehler hinterlassen keinen Klang", {}, async (ctx) => {
    const leaves = { Weiter: () => sb.goToWelcomeStep(2), Zurück: () => sb.goToWelcomeStep(0), Hintergrund: () => sb.pauseWelcomeOnboardingForBackground() };
    for (const [name, leave] of Object.entries(leaves)) {
      await withFirstSound(ctx, "up", async ({ first, played, stops }) => {
        sb.playWelcomeFirstSound();
        await flush();
        const before = stops();
        leave();
        assert.deepEqual([first.sound, stops()], [null, before + 1], name);
        sb.goToWelcomeStep(1, { immediate: true });
        sb.playWelcomeFirstSound();
        leave();                       // noch während das Audio startet
        await flush();
        assert.equal(played.length, 1, `${name}: kein verspäteter Klang`);
      });
    }
    await withFirstSound(ctx, "up", async ({ first, i18n }) => {
      sb.ensureAudioReadyFor = async () => { throw new Error("Audio"); };
      sb.playWelcomeFirstSound();
      await flush();
      assert.deepEqual([first.sound, i18n("welcomeFirstSoundResult")], [null, "welcome.firstSoundFailed"]);
    });
  });
};
