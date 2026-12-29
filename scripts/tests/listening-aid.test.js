// Hörhilfe für Dur und Moll sowie Quarte und Quinte (js/listening-aid.js): Anlass, Ablehnen, Abbruch, Rückkehr und getrennte Wertung.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("listening-aid");
  const opts = { tier: "standard", lex: ["_modalA11yOpenName", "_modalReturnFocusEl"] };
  const entryKey = `chord-arp-up:${getLex("CHORD_ENTRY_LEVEL")}`;
  const midisOf = call => call.args[0].map(getLex("noteToMidi"));

  function setup(ctx) {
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
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    engine.getActiveChordStems = () => ["piano"];
    state.profile.exerciseTutorials = false; // ein offenes Tutorial bliebe für die nächsten Tests aktiv
    sb.launchLearningPathStep("songs-by-ear", entryKey);
    state.settings.loop = false;
    state.settings.autoNextAfterCorrect = false;
    if (!state.currentExercise) sb.generateExercise();
    return { state, timers, dom, el: dom.el, engine, spy };
  }

  /** ensureAudioReady löst erst im nächsten Schritt auf */
  const settle = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

  /** Eine Aufgabe lösen, auf Wunsch nach einer Verwechslung, und den Aufgabenwechsel abwarten */
  async function solve({ state, timers }, wrongFirst) {
    const ex = state.currentExercise;
    const key = ex.targetItem.key;
    if (wrongFirst) sb.handleAnswer(key === "maj" ? "min" : "maj", null);
    sb.handleAnswer(key, null);
    await settle();
    timers.advance(9000);
    return ex;
  }
  const playedNotes = spy => spy.calls.filter(c => c.name === "playStep");

  t.test("Anlass: ein Fehler genügt nicht, drei Verwechslungen in sechs Aufgaben schon, und nur direkt nach einer", opts, async ctx => {
    const env = setup(ctx);
    const { state } = env;
    await solve(env, true);
    assert.equal(state.listeningAid, null, "eine einzelne falsche Antwort");
    await solve(env, true);
    await solve(env, false);
    await solve(env, false);
    assert.equal(state.listeningAid, null);
    const ex = await solve(env, true);
    assert.equal(sb.getOpenModalName(), "listeningAid");
    assert.equal(state.listeningAid.ex, ex);
    assert.equal(state.listeningAid.rootMidi, ex.targetItem.rootMidi, "beginnt mit dem Grundton der Aufgabe");
    assert.equal(state.currentExercise, ex, "kein Aufgabenwechsel, solange das Fenster offen ist");

    // Verstreute Fehler: nie drei in einem Fenster von sechs
    const other = setup(ctx);
    for (let i = 0; i < 24; i++) await solve(other, i % 3 === 0);
    assert.equal(other.state.listeningAid, null);
    // Zwei Fehler, dann ein Treffer als sechste Aufgabe: kein Angebot nach einer richtigen Antwort
    other.state.listeningAidLog = { majorMinor: [true, true, true] };
    await solve(other, false);
    assert.equal(other.state.listeningAid, null);
  });

  t.test("Anlass: im selben Einstieg von „Erstes Instrumentenjahr“, danach zurück in diesen Pfad", opts, async ctx => {
    const env = setup(ctx);
    const { state } = env;
    assert.equal(sb.launchLearningPathStep("first-year", entryKey), true);
    state.settings.loop = false;
    state.settings.autoNextAfterCorrect = false;
    if (!state.currentExercise) sb.generateExercise();
    for (let i = 0; i < 3; i++) await solve(env, true);
    assert.equal(sb.getOpenModalName(), "listeningAid");
    assert.equal(state.listeningAid.kind, "majorMinor");
    sb.continueFromListeningAid();
    assert.equal(state.listeningAid, null);
    assert.deepEqual({ ...state.learningPathRun }, { pathId: "first-year", stepKey: entryKey });
    assert.equal(sb.launchLearningPathStep("first-year", "interval-melodic:1"), true);
    assert.equal(sb.getListeningAidForRun({ reviewScope: "chord-arp-up" }), null, "nur im Dur/Moll-Schritt");
  });

  t.test("Anlass: nur im laufenden Pfadschritt und nie in Prüfung, Runde, Mix, Nur-Hören oder Drill", opts, async ctx => {
    const { state } = setup(ctx);
    const ex = { ...state.currentExercise, hadWrongAttempt: true, listeningAidMiss: true };
    state.listeningAidLog = { majorMinor: [true, true, true] };
    assert.equal(sb.getListeningAidOffer(ex), "majorMinor");
    for (const prop of ["exam", "dailyRound", "practiceMix", "listenOnly", "focusDrill"]) {
      const prev = state[prop];
      state[prop] = { active: true };
      assert.equal(sb.getListeningAidOffer(ex), null, prop);
      sb.noteListeningAidSolved(ex);
      assert.equal(state.listeningAidLog.majorMinor.length, 3, `${prop} zählt nicht mit`);
      state[prop] = prev;
    }
    state.profile.showProgressHints = false;
    assert.equal(sb.getListeningAidOffer(ex), null, "Fortschrittshinweise aus");
    state.profile.showProgressHints = true;
    state.settings.chordDifficulty = 1;
    assert.equal(sb.getListeningAidOffer(ex), null, "andere Stufe");
    state.settings.chordDifficulty = getLex("CHORD_ENTRY_LEVEL");
    sb.clearLearningPathRun();
    assert.equal(sb.getListeningAidOffer(ex), null, "freies Üben");
  });

  for (const auto of [true, false]) {
    t.test(`Ablehnen: neue Aufgabe mit denselben Einstellungen, kein zweites Angebot, Auto-Weiter ${auto}`, opts, async ctx => {
      const env = setup(ctx);
      const { state } = env;
      state.settings.autoNextAfterCorrect = auto;
      let plays = 0;
      sb.playSequence = () => { plays++; };
      for (let i = 0; i < 2; i++) await solve(env, true);
      plays = 0;
      const before = JSON.stringify(state.settings);
      const ex = await solve(env, true);
      assert.equal(plays, 0, "während der Auswahl kein Ton");
      sb.continueFromListeningAid();
      assert.equal(sb.getOpenModalName(), null);
      assert.notEqual(state.currentExercise, ex);
      assert.equal(plays, auto ? 1 : 0);
      assert.equal(JSON.stringify(state.settings), before);
      assert.deepEqual({ ...state.learningPathRun }, { pathId: "songs-by-ear", stepKey: entryKey });
      for (let i = 0; i < 8; i++) await solve(env, true);
      assert.equal(state.listeningAid, null, "höchstens einmal je App-Start");
    });
  }

  t.test("Abbruch: Escape bleibt still, stoppt den Klang und ein später Timer öffnet nichts mehr", opts, async ctx => {
    const env = setup(ctx);
    const { state, timers, spy } = env;
    state.settings.autoNextAfterCorrect = true;
    let plays = 0;
    sb.playSequence = () => { plays++; };
    for (let i = 0; i < 3; i++) await solve(env, true);
    plays = 0;
    sb.playListeningAid(["maj", "min"]);
    await settle();
    assert.equal(playedNotes(spy).length > 0, true);
    const ex = state.currentExercise;
    sb.closeActiveModal();
    spy.reset();
    timers.advance(10000);
    assert.equal(playedNotes(spy).length, 0);
    assert.equal(plays, 0);
    assert.equal(state.listeningAid, null);
    assert.notEqual(state.currentExercise, ex);

    // Während der Wartezeit auf eine Meldung die Aufgabe gewechselt
    state.listeningAidShown = {};
    state.listeningAidLog = { majorMinor: [true, true, true] };
    const waiting = { ...state.currentExercise, hadWrongAttempt: true, listeningAidMiss: true };
    state.currentExercise = waiting;
    env.el("appToast").classList.remove("hidden");
    let calls = 0;
    assert.equal(sb.offerListeningAid(waiting, () => { calls++; }), true);
    assert.equal(state.listeningAid, null);
    timers.advance(300);
    assert.equal(calls, 1, "der Aufgabenwechsel läuft danach noch einmal");
  });

  t.test("Ablauf: drei Aufgaben auf neuen Grundtönen in gleicher Lage, danach zurück zur Übung", opts, async ctx => {
    const env = setup(ctx);
    const { state, el, spy, timers } = env;
    for (let i = 0; i < 3; i++) await solve(env, true);
    const aid = state.listeningAid;
    const base = aid.baseMidi;
    let previous = base;
    for (let n = 1; n <= 3; n++) {
      spy.reset();
      sb.startListeningAidTask();
      await settle();
      timers.advance(6000);
      assert.equal(aid.phase, "task");
      assert.equal(aid.index, n);
      assert.notEqual(aid.rootMidi, previous);
      assert.ok(Math.abs(aid.rootMidi - base) <= 5, "Lage bleibt");
      previous = aid.rootMidi;
      const midis = playedNotes(spy).flatMap(midisOf);
      assert.deepEqual(midis, [aid.rootMidi, aid.rootMidi + (aid.target === "maj" ? 4 : 3), aid.rootMidi + 7]);
      assert.ok(!/Dur|Moll/.test(el("listeningAidSound").textContent), "der Status verrät die Lösung nicht");
      const wrong = n === 2;
      sb.answerListeningAid(wrong === (aid.target === "maj") ? "min" : "maj");
      assert.equal(aid.phase, "answered");
      assert.equal(el("listeningAidReveal").classList.contains("hidden"), !wrong);
      assert.match(el("listeningAidHeading").textContent, wrong ? /ist es nicht$/ : /^Richtig: (Dur|Moll)$/);
      if (wrong) assert.equal(el("listeningAidRevealValue").textContent, aid.target === "maj" ? "Dur" : "Moll");
      sb.answerListeningAid("maj");
      assert.equal(aid.index, n, "eine Antwort je Aufgabe");
    }
    assert.ok(el("listeningAidNext").classList.contains("hidden"));
    sb.startListeningAidTask();
    assert.equal(aid.index, 3, "nach der letzten Aufgabe geht es nur zurück");
    sb.continueFromListeningAid();
    assert.equal(state.listeningAid, null);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), entryKey);
    assert.equal(state.currentExercise.isSolved || false, false, "neues Beispiel ohne Hilfe");
  });

  t.test("Getrennte Wertung: Hören und Antworten in der Hilfe ändern weder Profil noch Serie", opts, async ctx => {
    const env = setup(ctx);
    const { state } = env;
    for (let i = 0; i < 3; i++) await solve(env, true);
    const snapshot = () => JSON.stringify([state.profile, state.streakState, state.settings]);
    const before = snapshot();
    for (const [qualities, options] of [[["maj"]], [["min"]], [["maj", "min"], { difference: true }]]) {
      sb.playListeningAid(qualities, options);
      await settle();
    }
    for (let i = 0; i < 3; i++) {
      sb.startListeningAidTask();
      await settle();
      sb.answerListeningAid("maj");
    }
    assert.equal(snapshot(), before);
    assert.equal(sb.getPracticeNodeStats(entryKey).solved, 3);
  });

  t.test("Vergleich: gleicher Grundton, allein der mittlere Ton wechselt, danach nur die ersten zwei Töne", opts, async ctx => {
    const env = setup(ctx);
    const { state, spy, timers } = env;
    for (let i = 0; i < 3; i++) await solve(env, true);
    const listen = async (qualities, options) => {
      spy.reset();
      const start = ctx.clock.now();
      sb.playListeningAid(qualities, options);
      await settle();
      timers.advance(12000);
      assert.equal(state.listeningAid.sound, null, "endet von selbst");
      return playedNotes(spy).map(c => ({ midi: midisOf(c)[0], at: c.at - start, dur: c.args[1], rest: JSON.stringify(c.args.slice(2)) }));
    };
    const major = await listen(["maj"]);
    const minor = await listen(["min"]);
    assert.deepEqual(major.map(n => n.midi - major[0].midi), [0, 4, 7]);
    assert.deepEqual(minor.map(n => n.midi - major[0].midi), [0, 3, 7]);
    const withoutPitch = list => list.map(({ midi, ...rest }) => rest);
    assert.deepEqual(withoutPitch(major), withoutPitch(minor), "Zeit, Dauer und Anschlag sind gleich");
    const steps = await listen(["maj", "min"], { difference: true });
    assert.deepEqual(steps.map(n => n.midi - major[0].midi), [0, 4, 0, 3]);
  });

  t.test("Stummer Mixer und Hintergrund: Hinweis statt Klang, Fenster bleibt bedienbar", opts, async ctx => {
    const env = setup(ctx);
    const { state, spy, el, timers } = env;
    for (let i = 0; i < 3; i++) await solve(env, true);
    spy.reset();
    state.master.muted = true;
    sb.startListeningAidTask();
    await settle();
    assert.equal(playedNotes(spy).length, 0);
    assert.match(el("listeningAidSound").textContent, /Mixer/);
    assert.equal(state.listeningAid.phase, "task");
    state.master.muted = false;
    sb.playListeningAid([state.listeningAid.target]);
    await settle();
    assert.ok(playedNotes(spy).length > 0);
    sb.stopAllAudioSessionsForBackground();
    spy.reset();
    timers.advance(10000);
    assert.equal(playedNotes(spy).length, 0);
    assert.equal(state.listeningAid.sound, null);
    assert.equal(sb.getOpenModalName(), "listeningAid");
  });

  t.test("Reihenfolge: erst die Hörhilfe, der Hinweis auf den zweiten Übungstag frühestens nach der nächsten Aufgabe", opts, async ctx => {
    const env = setup(ctx);
    const { state } = env;
    state.profile.levelStats[entryKey] = [17, 0x1ffff, sb.getLevelStatsDay(), 1, 0, 0, 0, 0];
    for (let i = 0; i < 3; i++) await solve(env, true);
    assert.equal(sb.getOpenModalName(), "listeningAid", "beide Bedingungen treffen auf derselben Aufgabe zu");
    assert.equal(state.pathDayEnd, null);
    assert.equal(state.pathDayEndShown, false);
    sb.continueFromListeningAid();
    assert.equal(sb.getOpenModalName(), null);
    await solve(env, false);
    assert.equal(sb.getOpenModalName(), "pathDayEnd");
    assert.equal(state.listeningAid, null);
  });

  t.test("Vergleich nach Fehlern: Die Hörhilfe öffnet erst nach der gelösten Aufgabe und ohne Restklang", opts, async ctx => {
    const env = setup(ctx);
    const { state, spy, timers } = env;
    state.settings.playWrongAnswerCompare = true;
    for (let i = 0; i < 2; i++) await solve(env, true);
    const key = state.currentExercise.targetItem.key;
    sb.handleAnswer(key === "maj" ? "min" : "maj", null);
    timers.advance(900);
    assert.equal(sb.getOpenModalName(), null, "während des Vergleichs kein Fenster");
    sb.handleAnswer(key, null);
    await settle();
    timers.advance(9000);
    assert.equal(sb.getOpenModalName(), "listeningAid");
    spy.reset();
    timers.advance(10000);
    assert.equal(spy.soundCalls().length, 0);
  });

  t.test("Gerade knifflig: Dur und Moll am Einstieg öffnen die Hörhilfe, „Weiterüben“ startet den Drill, alles andere wie bisher", opts, async ctx => {
    const { state } = setup(ctx);
    sb.switchView("home");
    const spot = { scope: "chord-arp-up", keys: ["min", "maj"] };
    assert.equal(sb.openTrickySpot(spot), true);
    assert.equal(sb.getOpenModalName(), "listeningAid");
    assert.ok(!state.focusDrill);
    sb.closeActiveModal();
    assert.equal(state.currentView, "home", "Schließen bleibt auf der Startseite");
    assert.ok(!state.focusDrill);
    sb.openTrickySpot(spot);
    sb.continueFromListeningAid();
    assert.equal(state.currentView, "exercise");
    assert.equal(sb.getOpenModalName(), null);
    assert.deepEqual([...state.focusDrill.keys], ["min", "maj"]);
    assert.equal(state.settings.chordDifficulty, getLex("CHORD_ENTRY_LEVEL"));

    for (const other of [{ scope: "chord-arp-up", keys: ["dim", "min"] }, { scope: "interval-chords", keys: ["maj", "min"] }]) {
      state.focusDrill = null;
      sb.switchView("home");
      sb.openTrickySpot(other);
      assert.equal(sb.getOpenModalName(), null);
      assert.deepEqual([...state.focusDrill.keys], other.keys);
    }
  });

  t.test("Hilfsaufgaben: Dur und Moll unabhängig vom Grundton, direkte Wiederholungen bleiben möglich", opts, async ctx => {
    const { state } = setup(ctx);
    // Solange der Einstieg den Grundton erst einführt, bleibt auch die Hörhilfe bei C, F und G
    for (const [solved, baseMidi] of [[0, 60], [5, 65], [14, 67]]) {
      state.profile.levelStats = solved ? { [entryKey]: [solved, 0, 1, 1, 0, 0, 0, 0] } : {};
      const intro = { kind: "majorMinor", baseMidi, rootMidi: baseMidi };
      for (let i = 0; i < 40; i++) {
        const { rootMidi } = sb.pickListeningAidTask(intro);
        assert.ok([60, 65, 67].includes(rootMidi) && rootMidi !== intro.rootMidi, `${solved} gelöst: ${rootMidi}`);
        intro.rootMidi = rootMidi;
      }
    }
    state.profile.levelStats = { [entryKey]: [15, 0, 1, 1, 0, 0, 0, 0] };
    const aid = { kind: "majorMinor", baseMidi: 60, rootMidi: 60 };
    const byRoot = new Map();
    let major = 0;
    let repeats = 0;
    let previous = null;
    const total = 4000;
    for (let i = 0; i < total; i++) {
      const task = sb.pickListeningAidTask(aid);
      aid.rootMidi = task.rootMidi;
      const entry = byRoot.get(task.rootMidi) || { major: 0, n: 0 };
      entry.n += 1;
      if (task.target === "maj") { entry.major += 1; major += 1; }
      if (task.target === previous) repeats += 1;
      previous = task.target;
      byRoot.set(task.rootMidi, entry);
    }
    const near = (value, n, label) => assert.ok(Math.abs(value / n - 0.5) < 2.5 / Math.sqrt(n), `${label}: ${value} von ${n}`);
    near(major, total, "Dur");
    near(repeats, total, "gleiche Antwort wie zuvor");
    assert.ok(byRoot.size >= 9);
    byRoot.forEach((entry, root) => near(entry.major, entry.n, `Grundton ${root}`));
  });

  // ---------- Quarte und Quinte in „Musiklehre & Gehör · Grundstufe“ ----------

  function setupFifths(ctx) {
    const env = setup(ctx);
    sb.launchLearningPathStep("theory-ear-1", "interval-melodic:11");
    env.state.settings.loop = false;
    env.state.settings.autoNextAfterCorrect = false;
    sb.generateExercise();
    /** Eine Aufgabe mit fester Lösung, wrong sind die Fehlversuche davor */
    env.solve = async (key, ...wrong) => {
      const pick = sb.pickTargetKeyWithSessionReview;
      sb.pickTargetKeyWithSessionReview = () => key;
      sb.generateExercise();
      sb.pickTargetKeyWithSessionReview = pick;
      const ex = env.state.currentExercise;
      for (const answer of [...wrong, key]) sb.handleAnswer(answer, null);
      await settle();
      env.timers.advance(9000);
      return ex;
    };
    return env;
  }

  t.test("Quarte und Quinte: Es zählen nur Aufgaben zu diesem Paar und nur Verwechslungen untereinander", opts, async ctx => {
    const env = setupFifths(ctx);
    const { state, solve: solveKey } = env;
    const log = () => (state.listeningAidLog.fourthFifth || []).map(Number).join("");
    await solveKey("P4", "P5");
    await solveKey("M3", "P4", "P5", "m3");
    await solveKey("P5", "M3");
    assert.equal(log(), "10", "andere Lösungen und andere Fehlgriffe sind keine Verwechslung des Paars");
    await solveKey("P5", "M3", "P4");
    for (const key of ["m2", "M2", "m3", "M3"]) await solveKey(key, "P5");
    assert.equal(log(), "101");
    assert.equal(state.listeningAid, null);
    const ex = await solveKey("P4", "P5");
    assert.equal(state.listeningAid?.kind, "fourthFifth");
    assert.equal(state.listeningAid.ex, ex);
    assert.equal(state.listeningAid.rootMidi, ex.targetItem.rootMidi);
    assert.equal(env.el("listeningAidFirst").textContent, "Quarte");
    assert.equal(env.el("listeningAidSecond").textContent, "Quinte");
    sb.continueFromListeningAid();
    assert.deepEqual({ ...state.learningPathRun }, { pathId: "theory-ear-1", stepKey: "interval-melodic:11" });
    for (let i = 0; i < 5; i++) await solveKey("P5", "P4");
    assert.equal(state.listeningAid, null, "höchstens einmal je App-Start");
    assert.equal(state.listeningAidShown.majorMinor, undefined, "das andere Paar bleibt frei");
  });

  t.test("Quarte und Quinte: Angebot nur im Schritt „bis zur Quinte“ dieses Pfads", opts, async ctx => {
    const { state } = setupFifths(ctx);
    const ex = { reviewScope: "interval-melodic", reviewKey: "P4", listeningAidMiss: true };
    state.listeningAidLog = { fourthFifth: [true, true, true] };
    assert.equal(sb.getListeningAidOffer(ex), "fourthFifth");
    assert.equal(sb.getListeningAidOffer({ ...ex, listeningAidMiss: false }), null, "nicht nach einem Treffer");
    state.practiceMix = { active: true, check: true };
    assert.equal(sb.getListeningAidOffer(ex), null, "Kurztest");
    state.practiceMix = null;
    state.exam = { ...state.exam, active: true };
    assert.equal(sb.getListeningAidOffer(ex), null, "Prüfung");
    state.exam.active = false;
    sb.launchLearningPathStep("theory-ear-1", "interval-melodic:2");
    assert.equal(sb.getListeningAidOffer(ex), null, "dort gibt es keine Quinte");
    sb.launchLearningPathStep("theory-ear-2", "interval-melodic:4");
    assert.equal(sb.getListeningAidOffer(ex), null, "anderer Pfad");
  });

  t.test("Quarte und Quinte: Vergleich, ruhender Ton und drei Aufgaben in der Lage der Übung, ohne Wertung", opts, async ctx => {
    const env = setupFifths(ctx);
    const { state, spy, timers, el } = env;
    const listen = async start => {
      spy.reset();
      const from = ctx.clock.now();
      start();
      await settle();
      timers.advance(15000);
      assert.equal(state.listeningAid.sound, null, "endet von selbst");
      return playedNotes(spy).map(c => ({ midis: midisOf(c), at: c.at - from }));
    };
    const semitones = { P4: 5, P5: 7 };
    const homes = getLex("INTERVAL_ECHO_HOMES");
    for (let root = 53; root <= 64; root++) {
      sb.openListeningAid({ kind: "fourthFifth", spot: { scope: "interval-melodic", keys: ["P4", "P5"] }, rootMidi: root });
      const aid = state.listeningAid;
      const before = JSON.stringify([state.profile, state.streakState, state.settings]);
      const [fourth, fifth] = [await listen(() => sb.playListeningAid(["P4"])), await listen(() => sb.playListeningAid(["P5"]))];
      assert.deepEqual(fourth.map(n => [...n.midis]), [[root], [root + 5]]);
      assert.deepEqual(fifth.map(n => [...n.midis]), [[root], [root + 7]]);
      assert.deepEqual(fourth.map(n => n.at), fifth.map(n => n.at), "gleiche Zeiten");
      const resting = await listen(() => sb.playListeningAid(["P4", "P5"], { difference: true }));
      const expected = ["P4", "P5"].flatMap(key => {
        const rest = root + homes[key][0].tonic;
        return [[root], [root + semitones[key]], [rest - 12, rest]];
      });
      assert.deepEqual(resting.map(n => [...n.midis]), expected);
      assert.deepEqual(expected[2], [root - 7, root + 5], "Quarte: der obere Ton");
      assert.deepEqual(expected[5], [root - 12, root], "Quinte: der untere Ton");
      for (let n = 1; n <= 3; n++) {
        const previous = aid.rootMidi;
        const [low, high] = await listen(() => sb.startListeningAidTask());
        assert.equal(high.midis[0] - low.midis[0], semitones[aid.target]);
        assert.equal(low.midis[0], aid.rootMidi);
        assert.notEqual(aid.rootMidi, previous);
        assert.ok(Math.abs(aid.rootMidi - root) <= 5 && aid.rootMidi >= 53 && aid.rootMidi <= 64, "Lage bleibt");
        assert.ok(!/Quart|Quint/.test(el("listeningAidSound").textContent), "der Status verrät die Lösung nicht");
        const wrong = aid.target === "P4" ? "P5" : "P4";
        sb.answerListeningAid(n === 2 ? wrong : aid.target);
        assert.match(el("listeningAidHeading").textContent, n === 2 ? /ist es nicht$/ : /^Richtig: (Quarte|Quinte)$/);
        assert.equal(/ruht meist/.test(el("listeningAidMessage").textContent), n === 2);
      }
      assert.equal(JSON.stringify([state.profile, state.streakState, state.settings]), before);
      sb.closeActiveModal();
    }
  });

  t.test("Quarte und Quinte: „Erst nacheinander, dann zusammen“ gilt auch in der Hörhilfe", opts, async ctx => {
    const { state, spy, timers } = setupFifths(ctx);
    state.settings.intervalMelodicThenHarmonic = true;
    sb.openListeningAid({ kind: "fourthFifth", spot: {}, rootMidi: 60 });
    spy.reset();
    sb.playListeningAid(["P5"]);
    await settle();
    timers.advance(15000);
    assert.deepEqual(playedNotes(spy).map(c => [...midisOf(c)]), [[60], [67], [60, 67]]);
  });

  t.test("Gerade knifflig: Quarte und Quinte aufwärts öffnen die Hörhilfe auf jeder Stufe, danach läuft der Drill", opts, async ctx => {
    const { state } = setup(ctx);
    for (const level of [4, 11, 12]) {
      state.settings.mode = "interval-melodic";
      state.settings.intervalDifficulty = level;
      sb.switchView("home");
      assert.equal(sb.openTrickySpot({ scope: "interval-melodic", keys: ["P5", "P4"] }), true);
      assert.equal(state.listeningAid.kind, "fourthFifth");
      assert.equal(state.listeningAid.rootMidi, 60);
      sb.continueFromListeningAid();
      assert.equal(sb.getOpenModalName(), null);
      assert.deepEqual([...state.focusDrill.keys], ["P5", "P4"]);
      assert.equal(state.settings.intervalDifficulty, level);
      state.focusDrill = null;
    }
    for (const scope of ["interval-melodic-down", "interval-harmonic"]) {
      sb.switchView("home");
      sb.openTrickySpot({ scope, keys: ["P5", "P4"] });
      assert.equal(sb.getOpenModalName(), null, `${scope}: Die Merkhilfe gilt nur aufwärts`);
      state.focusDrill = null;
    }
  });

  t.test("Quarte und Quinte: Hörhilfe vor dem Hinweis auf den zweiten Übungstag, nie beides zugleich", opts, async ctx => {
    const env = setupFifths(ctx);
    const { state, solve: solveKey } = env;
    state.profile.levelStats["interval-melodic:11"] = [17, 0x1ffff, sb.getLevelStatsDay(), 1, 0, 0, 0, 0];
    for (let i = 0; i < 3; i++) await solveKey("P4", "P5");
    assert.equal(sb.getOpenModalName(), "listeningAid");
    assert.equal(state.pathDayEnd, null);
    sb.continueFromListeningAid();
    await solveKey("P5");
    assert.equal(sb.getOpenModalName(), "pathDayEnd");
    assert.equal(env.el("pathDayEndTitle").textContent, "Bravo!");
    assert.equal(state.listeningAid, null);
  });
};
