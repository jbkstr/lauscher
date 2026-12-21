/** Hörvergleich · getrennte Wand- und Audiozeit, Unterbrechungen und Abbruch. */
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("hearing-comparison");
  const opts = { tier: "standard", lex: ["hearingComparisonSession", "_modalA11yOpenName", "_modalReturnFocusEl"] };
  const session = () => getLex("hearingComparisonSession");
  function setup(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const { el } = ctx.dom();
    sb.document.querySelector = () => null;
    sb.document.querySelectorAll = () => [];
    sb.canUseHistory = () => false;
    el("welcomeOnboarding").classList.add("hidden");
    sb.setModalVisibility(null);
    const audio = { currentTime: 0, state: "running", outputLatency: 0.12 };
    const engine = getLex("audioEngine");
    engine.rawCtx = audio;
    engine.demoPianoBufferMap = {};
    engine.isInitialized = true;
    engine.isAudioUnlocked = () => audio.state === "running";
    engine.stopPlayback = () => { engine.playbackId++; };
    const played = [];
    let unlocks = 0;
    sb.prepareAudioNonBlocking = () => { unlocks++; };
    engine.playReferencePianoTriad = midis => {
      assert.ok(unlocks > played.length, "Audio direkt im Tipp freigeben");
      played.push([...midis]);
      return { startAt: audio.currentTime + 0.03, endAt: audio.currentTime + 1.65 };
    };
    const finishSound = () => {
      audio.currentTime += 2;
      timers.advance(200);
      assert.equal(session().phase, "answer");
    };
    return { state, timers, el, audio, engine, played, finishSound };
  }

  t.test("Wartet auf hörbaren Ausklang, sperrt Doppeltipps und speichert genau zwölf Antworten", opts, ctx => {
    const { state, timers, el, audio, played, finishSound } = setup(ctx);
    const profileBefore = JSON.stringify(state.profile);
    const save = sb.saveUserProfile;
    let writes = 0;
    sb.saveUserProfile = (...args) => { writes++; return save(...args); };
    assert.ok(sb.openHearingComparison());
    assert.equal(sb.openHearingComparison(), false);
    assert.equal(played.length, 0);
    sb.startHearingComparison();
    sb.startHearingComparison();
    sb.answerHearingComparison("minor");
    assert.equal(played.length, 1);
    assert.equal(el("hearingComparisonMajor").disabled, true);
    timers.advance(2000);
    assert.equal(session().phase, "playing", "Wandzeit allein genügt nicht");
    audio.currentTime = 1.68;
    timers.advance(200);
    assert.equal(session().phase, "playing", "Ausgabelatenz beachten");
    for (let i = 0; i < 12; i++) {
      finishSound();
      assert.equal(el("hearingComparisonMinor").disabled, false);
      assert.equal(sb.canApplyPwaUpdateNow(), false);
      assert.equal(session().answers.length, i);
      assert.equal(writes, 0);
      assert.equal(JSON.stringify(state.profile), profileBefore);
      sb.answerHearingComparison("invalid");
      sb.answerHearingComparison("minor");
      sb.answerHearingComparison("major");
    }
    assert.equal(writes, 1);
    assert.equal(session().phase, "result");
    const run = state.profile.hearingComparisons.majorMinor.baseline;
    assert.deepStrictEqual([...run.answers], Array(12).fill("minor"));
    assert.deepStrictEqual(played, Array.from(run.order, id => [...sb.getHearingComparisonTask(run, id).midis]));
    assert.equal(sb.evaluateHearingComparison(run).score, 6);
    sb.interruptHearingComparison();
    assert.equal(session().phase, "result");
    sb.closeActiveModal();
    assert.equal(session(), null);
    assert.equal(JSON.stringify({ ...state.profile, hearingComparisons: {} }), profileBefore);
  });

  t.test("Später Unlock und verspätete Samples spielen nach Schließen, Zurück und Profilwechsel nichts", opts, ctx => {
    const { state, timers, audio, engine, played } = setup(ctx);
    audio.state = "suspended";
    assert.ok(sb.openHearingComparison());
    sb.startHearingComparison();
    assert.equal(session().phase, "loading");
    sb.handleNativeBackButton();
    audio.state = "running";
    timers.advance(9000);
    assert.equal(session(), null);
    engine.demoPianoBufferMap = null;
    assert.ok(sb.openHearingComparison());
    sb.startHearingComparison();
    sb.setModalVisibility("dailyRound");
    engine.demoPianoBufferMap = {};
    timers.advance(9000);
    assert.equal(sb.getOpenModalName(), "dailyRound");
    sb.setModalVisibility(null);
    assert.ok(sb.openHearingComparison());
    engine.demoPianoBufferMap = null;
    sb.startHearingComparison();
    state.profile = sb.createDefaultProfile();
    engine.demoPianoBufferMap = {};
    timers.advance(200);
    assert.equal(session(), null);
    assert.equal(played.length, 0);
    assert.equal(state.profile.hearingComparisons.majorMinor, undefined);
  });

  t.test("Hintergrund, fremde Wiedergabe und Unterbrechung wiederholen nur auf Wunsch dieselbe offene Aufgabe", opts, ctx => {
    const { state, timers, engine, played, finishSound } = setup(ctx);
    assert.ok(sb.openHearingComparison());
    sb.startHearingComparison();
    finishSound();
    sb.answerHearingComparison("major");
    sb.stopAllAudioSessionsForBackground();
    assert.equal(session().phase, "paused");
    timers.advance(9000);
    sb.answerHearingComparison("minor");
    assert.equal(played.length, 2);
    sb.startHearingComparison();
    finishSound();
    sb.interruptHearingComparison();
    assert.equal(session().phase, "paused");
    sb.startHearingComparison();
    const other = ++engine.playbackId;
    timers.advance(200);
    assert.equal(engine.playbackId, other, "Fremde Wiedergabe nicht stoppen");
    assert.equal(session().phase, "paused");
    sb.startHearingComparison();
    finishSound();
    assert.equal(played.length, 5);
    for (const chord of played.slice(2)) assert.deepStrictEqual(chord, played[1]);
    assert.deepStrictEqual([...session().answers], ["major"]);
    sb.closeActiveModal();
    assert.equal(state.profile.hearingComparisons.majorMinor, undefined);
  });

  t.test("Konkurrierende Sitzungen, Stummschaltung, fehlender Unlock und stehende Audiouhr", opts, ctx => {
    const { state, audio, engine, timers, played } = setup(ctx);
    state.currentView = "exercise";
    assert.equal(sb.openHearingComparison(), false);
    state.currentView = "path-detail";
    for (const key of ["exam", "practiceMix", "dailyRound"]) {
      const original = state[key];
      state[key] = { active: true };
      assert.equal(sb.openHearingComparison(), false);
      state[key] = original;
    }
    engine.activeDroneSession = {};
    assert.equal(sb.openHearingComparison(), false);
    engine.activeDroneSession = null;
    state.master.muted = true;
    assert.ok(sb.openHearingComparison());
    sb.startHearingComparison();
    assert.equal(session().reason, "muted");
    state.master.muted = false;
    audio.state = "suspended";
    sb.startHearingComparison();
    timers.advance(8100);
    assert.equal(session().phase, "paused");
    assert.equal(played.length, 0);
    sb.startHearingComparison();
    audio.state = "running";
    timers.advance(100);
    assert.equal(played.length, 1);
    timers.advance(5100);
    assert.equal(session().phase, "paused");
    sb.answerHearingComparison("major");
    assert.equal(session().answers.length, 0);
    sb.closeActiveModal();
  });

  t.test("Ersetzen und fehlgeschlagenes Rückgängig unterscheiden gespeichertes Ergebnis und Wiederherstellung", opts, ctx => {
    const { state, finishSound, el } = setup(ctx);
    state.currentView = "space";
    let undo;
    sb.showUndoToast = (_, action) => { undo = action; };
    const first = sb.beginHearingComparisonAttempt("baseline");
    assert.ok(first.finish(Array(12).fill("major")).ok);
    const original = JSON.stringify(state.profile.hearingComparisons);
    assert.ok(sb.openHearingComparison("replace"));
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishSound();
      sb.answerHearingComparison("minor");
    }
    const saved = JSON.stringify(state.profile.hearingComparisons);
    assert.notEqual(saved, original);
    sb.runWithoutProfilePersist(undo);
    assert.equal(JSON.stringify(state.profile.hearingComparisons), saved);
    assert.equal(sb.canApplyPwaUpdateNow(), false);
    assert.match(el("hearingComparisonMessage").textContent, /wiederhergestellt|restored/);
    session().result.retry();
    assert.equal(session().phase, "restored");
    assert.equal(JSON.stringify(state.profile.hearingComparisons), original);
    sb.closeActiveModal();
  });

  t.test("Fehler beim zwölften Ton und Schreibfehler lassen den bisherigen Vergleich unverändert", opts, ctx => {
    const { state, engine, played, finishSound, el } = setup(ctx);
    const first = sb.beginHearingComparisonAttempt("baseline");
    assert.ok(first.finish(Array(12).fill("major")).ok);
    ctx.clock.advance(8 * 86400000);
    const baseline = JSON.stringify(state.profile.hearingComparisons);
    assert.ok(sb.openHearingComparison("followUp"));
    sb.startHearingComparison();
    for (let i = 0; i < 10; i++) {
      finishSound();
      sb.answerHearingComparison("minor");
    }
    finishSound();
    const play = engine.playReferencePianoTriad;
    engine.playReferencePianoTriad = () => null;
    sb.answerHearingComparison("major");
    assert.equal(session().phase, "paused");
    assert.equal(played.length, 11);
    assert.equal(session().answers.length, 11);
    assert.ok(!el("hearingComparisonHeading").textContent.includes("richtig"));
    assert.equal(JSON.stringify(state.profile.hearingComparisons), baseline);
    engine.playReferencePianoTriad = play;
    sb.startHearingComparison();
    finishSound();
    sb.runWithoutProfilePersist(() => sb.answerHearingComparison("minor"));
    assert.equal(session().phase, "unsaved");
    assert.equal(sb.canApplyPwaUpdateNow(), false);
    assert.equal(JSON.stringify(state.profile.hearingComparisons), baseline);
    session().result.retry();
    assert.equal(session().phase, "result");
    assert.equal(state.profile.hearingComparisons.majorMinor.followUp.answers.length, 12);
    assert.equal(played.length, 12);
    sb.closeActiveModal();
  });

  t.test("Mitternacht im Durchgang (31.12.→01.01.), Rausch-Sperre, gehaltene Tasten und durchgehende PWA-Updatesperre", opts, ctx => {
    const { state, engine, finishSound, el } = setup(ctx);
    state.currentView = "home";
    assert.equal(sb.canApplyPwaUpdateNow(), true);

    // Rausch-Sitzung blockiert Start
    engine.activeNoiseSession = { active: true };
    assert.equal(sb.openHearingComparison(), false);
    engine.activeNoiseSession = null;

    // Start am 31.12.2026 23:59, Abschluss nach Mitternacht am 01.01.2027 00:01 -> 01.01. zählt
    ctx.clock.set(new Date(2026, 11, 31, 23, 59, 0).getTime());
    assert.ok(sb.openHearingComparison("baseline"));
    assert.equal(sb.canApplyPwaUpdateNow(), false, "PWA-Update in intro gesperrt");

    // Gehaltene Enter- und Leertaste werden im Dialog abgewiesen
    const backdrop = el("hearingComparisonBackdrop");
    const listeners = {};
    const origAdd = backdrop.addEventListener;
    backdrop.addEventListener = (type, fn) => { (listeners[type] ||= []).push(fn); };
    sb.initHearingComparison();
    backdrop.addEventListener = origAdd;
    for (const key of ["Enter", " "]) {
      let prevented = false;
      for (const fn of listeners.keydown || []) fn({ repeat: true, key, preventDefault() { prevented = true; } });
      assert.equal(prevented, true, `repeat ${JSON.stringify(key)} muss verhindert werden`);
    }

    sb.startHearingComparison();
    assert.equal(sb.canApplyPwaUpdateNow(), false, "PWA-Update in playing gesperrt");
    for (let i = 0; i < 11; i++) {
      finishSound();
      assert.equal(sb.canApplyPwaUpdateNow(), false);
      sb.answerHearingComparison("major");
    }
    finishSound();
    ctx.clock.set(new Date(2027, 0, 1, 0, 1, 0).getTime());
    sb.answerHearingComparison("minor");
    assert.equal(session().phase, "result");
    assert.equal(sb.canApplyPwaUpdateNow(), false, "PWA-Update auch im Ergebnis bis zum Schließen gesperrt");
    const expectedDay = sb.getLocalCalendarDayIndex(new Date(2027, 0, 1, 12, 0).getTime());
    assert.equal(state.profile.hearingComparisons.majorMinor.baseline.day, expectedDay);
    assert.equal(sb.getHearingComparisonStatus(state.profile.hearingComparisons.majorMinor).dueDay, expectedDay + 7);
    sb.closeActiveModal();
    assert.equal(sb.canApplyPwaUpdateNow(), true, "Nach Schließen ist PWA-Update wieder frei");
  });
};
