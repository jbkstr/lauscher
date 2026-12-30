// Rat nach vielen Fehlern bei Dur und Moll (js/major-minor-break.js): Anlass, Grenzen, einmaliges Angebot und Rückkehr.
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("listening-aid");
  const opts = { tier: "standard", lex: ["_modalA11yOpenName", "_modalReturnFocusEl"] };
  const ENTRY = getLex("CHORD_ENTRY_LEVEL");
  const bits = hits => (1 << hits) - 1;

  function setup(ctx, { mode = "chord-arp-up", solved = 20, hits = 14, mastered = 0 } = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("appToast").classList.add("hidden");
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.canUseHistory = () => false;
    sb.setModalVisibility(null);
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    sb.showAppToast = () => {};
    sb.playSequence = () => {};
    Object.assign(state.settings, { mode, chordDifficulty: ENTRY, loop: false, autoNextAfterCorrect: false });
    state.profile.exerciseTutorials = false;
    state.currentView = "exercise";
    state.exerciseReturnView = "path-detail";
    state.profile.levelStats = { [`${mode}:${ENTRY}`]: [solved, bits(hits), sb.getLevelStatsDay(), 1, mastered, 0, 0, 0] };
    sb.generateExercise();
    return { state, timers, dom, ex: state.currentExercise };
  }

  t.test("Dur/Moll-Rat: ab 20 Aufgaben mit weniger als 15 Treffern, nur im Einstieg", opts, ctx => {
    for (const mode of ["chord-arp-up", "chord-arp-down", "interval-chords"]) {
      for (const [solved, hits, expected] of [[19, 5, false], [20, 14, true], [20, 15, false], [40, 9, true]]) {
        assert.equal(sb.shouldOfferMajorMinorBreak(setup(ctx, { mode, solved, hits }).ex), expected, `${mode} ${hits}/${solved}`);
      }
    }
    assert.equal(sb.shouldOfferMajorMinorBreak(setup(ctx, { mastered: 1 }).ex), false, "sitzt schon");
    const { state, ex } = setup(ctx);
    for (const prop of ["exam", "dailyRound", "practiceMix", "listenOnly", "focusDrill"]) {
      const prev = state[prop];
      state[prop] = { active: true };
      assert.equal(sb.shouldOfferMajorMinorBreak(ex), false, prop);
      state[prop] = prev;
    }
    state.profile.showProgressHints = false;
    assert.equal(sb.shouldOfferMajorMinorBreak(ex), false, "Fortschrittshinweise aus");
    state.profile.showProgressHints = true;
    state.listeningAidShown = { majorMinor: true };
    state.listeningAidLog = { majorMinor: [true, true] };
    assert.equal(sb.shouldOfferMajorMinorBreak(ex), false, "die Hörhilfe war gerade erst da");
    state.listeningAidLog.majorMinor = [true, true, false, true, true, true];
    assert.equal(sb.shouldOfferMajorMinorBreak(ex), true);
    state.settings.chordDifficulty = 1;
    state.profile.levelStats["chord-arp-up:1"] = [20, 0, 1, 1, 0, 0, 0, 0];
    assert.equal(sb.shouldOfferMajorMinorBreak(ex), false, "Dreiklänge");
  });

  t.test("Dur/Moll-Rat: wartet auf Meldungen, kommt einmal, Weiterüben behält alles bei", opts, ctx => {
    const { state, dom, ex } = setup(ctx);
    dom.el("appToast").classList.remove("hidden");
    let retries = 0;
    assert.equal(sb.offerMajorMinorBreak(ex, () => { retries++; }), true);
    assert.equal(sb.getOpenModalName(), null, "erst die Meldung lesen lassen");
    dom.el("appToast").classList.add("hidden");
    const stats = JSON.stringify(state.profile.levelStats);
    const settings = JSON.stringify(state.settings);
    assert.equal(sb.offerMajorMinorBreak(ex, () => {}), true);
    assert.equal(sb.getOpenModalName(), "majorMinorBreak");
    assert.match(dom.el("majorMinorBreakBody").textContent, /fällt vielen am Anfang schwer/);
    sb.chooseMajorMinorBreak(null);
    assert.equal(sb.getOpenModalName(), null);
    assert.equal(state.majorMinorBreak, null);
    assert.notEqual(state.currentExercise, ex, "nächste Aufgabe");
    assert.equal(JSON.stringify(state.settings), settings);
    assert.equal(JSON.stringify(state.profile.levelStats), stats);
    assert.equal(sb.sanitizeUserProfile(state.profile).majorMinorBreakSeen, true);
    assert.equal(sb.offerMajorMinorBreak(state.currentExercise, () => {}), false, "nur einmal");
  });

  for (const [category, mode] of [["melody", "melody"], ["rhythm", "rhythm-meter"]]) {
    t.test(`Dur/Moll-Rat: „${category}“ startet die Einstiegsübung und führt später dorthin zurück, wo man herkam`, opts, ctx => {
      const { state, ex } = setup(ctx);
      const stats = JSON.stringify(state.profile.levelStats);
      sb.offerMajorMinorBreak(ex, () => {});
      sb.chooseMajorMinorBreak(category);
      assert.equal(sb.getOpenModalName(), null);
      assert.equal(state.settings.mode, mode);
      assert.equal(state.currentView, "exercise");
      assert.equal(state.exerciseReturnView, "path-detail");
      assert.equal(state.majorMinorBreak, null);
      assert.equal(JSON.stringify(state.profile.levelStats), stats);
    });
  }
};
