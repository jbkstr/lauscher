// Prüfungsvorbereitende Pfade ab B10
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("learning-paths");
  const steps = id => Array.from(sb.getLearningPathSteps(sb.getLearningPathById(id)), e => e.step);
  const levels = (id, mode) => steps(id).filter(s => s.mode === mode).map(s => s.level);

  const entryKey = `chord-arp-up:${getLex("CHORD_ENTRY_LEVEL")}`;
  function setupDayEnd(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("appToast").classList.add("hidden");
    sb.getOpenModalName = () => null;
    sb.switchView = view => { state.currentView = view; };
    sb.pushAppHistory = sb.replaceAppHistory = () => {};
    sb.launchLearningPathStep("songs-by-ear", entryKey);
    state.currentExercise = { type: "chord-arp-up", isSolved: true };
    state.settings.loop = false;
    state.profile.levelStats[entryKey] = [20, 0xfffff, sb.getLevelStatsDay(), 1, 0];
    return { state, timers, dom };
  }

  t.test("Tagesabschluss: 19 Aufgaben, 16/20, 17/20 und die verschobene Wertung am zweiten Tag", ctx => {
    const { state } = setupDayEnd(ctx);
    const today = sb.getLevelStatsDay();
    const all = state.profile.levelStats;
    all[entryKey] = [19, 0x7ffff, today, 1, 0];
    assert.equal(sb.shouldOfferPathDayEnd(), false);
    all[entryKey] = [20, 0xffff0, today, 1, 0];
    assert.equal(sb.shouldOfferPathDayEnd(), false);
    all[entryKey] = [20, 0xffff8, today, 1, 0];
    assert.equal(sb.shouldOfferPathDayEnd(), true);
    assert.equal(sb.getPracticeNodeStats(entryKey).mastered, false);
    sb.getLevelStatsDay = () => today + 1;
    assert.equal(sb.shouldOfferPathDayEnd(), false);
    sb.recordPracticeNodeResult(false);
    assert.equal(sb.getPracticeNodeStats(entryKey).recentFirstTry, 16);
    assert.equal(sb.getPracticeNodeStats(entryKey).mastered, false);
    assert.equal(sb.shouldOfferPathDayEnd(), false);
    const messages = [];
    sb.noteLevelChange = () => false;
    sb.showAppToast = (msg, variant, ms, opts) => messages.push(opts);
    all[entryKey] = [20, 0xffff8, today, 1, 0];
    sb.recordPracticeNodeResult(true);
    assert.equal(sb.getPracticeNodeStats(entryKey).mastered, true);
    assert.equal(sb.shouldOfferPathDayEnd(), false);
    assert.equal(messages[0].actionLabel, "Weiter");
    messages[0].onAction();
    assert.equal(state.learningPathRun.stepKey, "chord-arp-up:1");
  });

  t.test("Tagesabschluss: nur offener Dur/Moll-Einstieg im laufenden Song-Pfad", ctx => {
    const { state } = setupDayEnd(ctx);
    assert.equal(sb.shouldOfferPathDayEnd(), true);
    for (const prop of ["exam", "dailyRound", "practiceMix", "listenOnly", "focusDrill"]) {
      const prev = state[prop];
      state[prop] = { active: true };
      assert.equal(sb.shouldOfferPathDayEnd(), false, prop);
      state[prop] = prev;
    }
    state.profile.showProgressHints = false;
    assert.equal(sb.shouldOfferPathDayEnd(), false);
    state.profile.showProgressHints = true;
    state.profile.levelStats["chord-arp-up:1"] = [20, 0xfffff, sb.getLevelStatsDay(), 2, 1];
    assert.equal(sb.shouldOfferPathDayEnd(), false, "über eine höhere Stufe erledigt");
    delete state.profile.levelStats["chord-arp-up:1"];
    state.settings.chordDifficulty = 1;
    assert.equal(sb.shouldOfferPathDayEnd(), false, "Stufenwechsel");
    state.settings.chordDifficulty = getLex("CHORD_ENTRY_LEVEL");
    state.learningPathRun.pathId = "choir-fit";
    assert.equal(sb.shouldOfferPathDayEnd(), false, "Pfad ohne diesen Hinweis");
    sb.clearLearningPathRun();
    assert.equal(sb.shouldOfferPathDayEnd(), false, "freies Üben");
  });

  t.test("Tagesabschluss: in „Grundstufe“ und „Erstes Instrumentenjahr“ bei den Hörschritten, höchstens einmal je App-Start", ctx => {
    const { state, dom } = setupDayEnd(ctx);
    for (const pathId of ["first-year", "theory-ear-1"]) {
      const listed = getLex("PATH_DAY_END_STEPS")[pathId];
      const required = steps(pathId).filter(s => !s.optional).map(s => sb.getLearningPathStepKey(s));
      assert.ok(listed.every(key => required.includes(key)), "nur Pflichtschritte des Pfads");
      for (const key of listed) {
        assert.equal(sb.launchLearningPathStep(pathId, key), true);
        state.profile.levelStats = { [key]: [20, 0xfffff, sb.getLevelStatsDay(), 1, 0] };
        assert.equal(sb.shouldOfferPathDayEnd(), true, key);
        sb.renderPathDayEnd();
        assert.equal(dom.el("pathDayEndTitle").textContent, key === entryKey ? "Dur und Moll gut erkannt!" : "Bravo!", key);
        state.profile.levelStats = { [key]: [20, 0xfffff, sb.getLevelStatsDay(), 2, 1] };
        assert.equal(sb.shouldOfferPathDayEnd(), false, `${key}: schon sicher`);
      }
    }
    state.profile.levelStats = { "interval-melodic:11": [20, 0xfffff, sb.getLevelStatsDay(), 1, 0] };
    state.pathDayEndShown = true;
    assert.equal(sb.shouldOfferPathDayEnd(), false);
  });

  t.test("Tagesabschluss: ein gleichzeitig freigeschaltetes Theme unterbricht den Antwortklang nicht", { lex: ["_roundEndMilestones"] }, ctx => {
    const { state } = setupDayEnd(ctx);
    // Außerhalb einer Tagesrunde gibt es keinen laufenden Rückblick, der die Freischaltung einsammelt.
    sb.takeRoundEndMilestones();
    const log = [];
    sb.applyThemeAndAppearance = () => {};
    sb.evaluateAchievementUnlocks = () => [{ id: "first" }];
    sb.getNewlyUnlockedBonusThemes = () => [getLex("ACHIEVEMENT_BONUS_THEMES")[0]];
    sb.showBonusThemeUnlockToast = theme => log.push(["toast", theme.id]);
    sb.scheduleBonusThemeUnlockReveal = theme => log.push(["modal", theme.id]);
    const event = { type: "exercise-solved", mode: "chord-arp-up", firstTry: true };
    sb.recordAchievementEvent(event);
    state.pathDayEndShown = true;
    sb.recordAchievementEvent(event);
    assert.deepEqual(log, [["toast", "mitternacht"], ["modal", "mitternacht"]]);
  });

  for (const auto of [true, false]) {
    t.test(`Tagesabschluss: Rückmeldung abwarten, einmal bis 40/40, Auto-Weiter ${auto}`, ctx => {
      const { state, dom, timers } = setupDayEnd(ctx);
      const ex = state.currentExercise;
      state.settings.autoNextAfterCorrect = auto;
      const log = [];
      sb.generateExercise = () => log.push("next");
      sb.playSequence = () => log.push("play");
      sb.prepareAudioNonBlocking = () => {};
      sb.setModalVisibility = name => log.push(name);
      sb.closeActiveModal = () => sb.resumeAfterPathDayEnd();
      state.streakState.activeNoticeMilestone = 20;
      assert.equal(sb.offerPathDayEnd(ex), true);
      timers.advance(500);
      dom.el("appToast").classList.remove("hidden");
      state.streakState.activeNoticeMilestone = 0;
      timers.advance(1000);
      assert.deepEqual(log, []);
      dom.el("appToast").classList.add("hidden");
      timers.advance(10000);
      assert.deepEqual(log, ["pathDayEnd"]);
      sb.choosePathDayEnd("continue");
      assert.deepEqual(log, auto ? ["pathDayEnd", "next", "play"] : ["pathDayEnd", "next"]);
      assert.equal(state.settings.autoNextAfterCorrect, auto);
      for (let i = 0; i < 20; ++i) {
        sb.recordPracticeNodeResult(true);
        assert.equal(sb.offerPathDayEnd(ex), false);
      }
      assert.equal(sb.getPracticeNodeStats(entryKey).solved, 40);
    });
  }

  t.test("Tagesabschluss: Zurück ohne Ton, beide Ausgänge und kein verspätetes Fenster", ctx => {
    const { state, dom, timers } = setupDayEnd(ctx);
    const ex = state.currentExercise;
    const log = [];
    sb.setModalVisibility = name => log.push(name);
    dom.el("appToast").classList.remove("hidden");
    sb.offerPathDayEnd(ex);
    state.currentExercise = {};
    dom.el("appToast").classList.add("hidden");
    timers.advance(500);
    assert.deepEqual(log, []);
    state.currentExercise = ex;
    sb.generateExercise = () => log.push("next");
    sb.playSequence = () => log.push("play");
    sb.offerPathDayEnd(ex);
    sb.resumeAfterPathDayEnd();
    assert.deepEqual(log, ["pathDayEnd", "next"]);
    for (const target of ["home", "path-detail"]) {
      state.currentView = "exercise";
      state.pathDayEndShown = false;
      sb.offerPathDayEnd(ex);
      sb.choosePathDayEnd(target);
      assert.equal(state.currentView, target);
      assert.equal(state.pathDayEnd, null);
      assert.equal(state.learningPathViewId, "songs-by-ear");
    }
  });

  t.test("Nachhören: Dauer wie geübt, höchstens zehn Minuten, im Fenster danach ohne den Knopf", ctx => {
    const { state, dom } = setupDayEnd(ctx);
    const minutes = () => sb.getPathAfterListeningMinutes();
    state.pathPracticeTime = null;
    assert.equal(minutes(), 3, "ohne gemessene Übezeit");
    sb.notePathPracticeTime(entryKey, 1000);
    for (let i = 1; i <= 12; ++i) sb.notePathPracticeTime(entryKey, 1000 + i * 30000);
    assert.equal(minutes(), 6);
    sb.notePathPracticeTime(entryKey, 9e6);
    assert.equal(state.pathPracticeTime.ms, 405000, "eine lange Pause zählt höchstens 45 s");
    state.pathPracticeTime.ms = 40 * 60000;
    assert.equal(minutes(), 10);
    sb.notePathPracticeTime("interval-melodic:1", 9e6);
    assert.equal(minutes(), 3, "Übezeit eines anderen Schritts zählt nicht");

    state.pathDayEnd = { ex: state.currentExercise, resume: false };
    sb.renderPathDayEnd();
    assert.equal(dom.el("pathDayEndListen").classList.contains("hidden"), false);
    assert.match(dom.el("pathDayEndListenHint").textContent, /noch 3 Minuten/);
    state.pathDayEnd.listened = true;
    sb.renderPathDayEnd();
    assert.equal(dom.el("pathDayEndTitle").textContent, "Fertig nachgehört!");
    assert.equal(dom.el("pathDayEndListen").classList.contains("hidden"), true);
    assert.equal(dom.el("pathDayEndListenHint").textContent, "");
  });

  t.test("Nachhören: startet „Nur hören“, endet erst vor der nächsten Aufgabe und ändert keine Wertung", ctx => {
    const { state, dom } = setupDayEnd(ctx);
    dom.el("appToast").classList.add("hidden");
    const ex = state.currentExercise;
    const log = [];
    const now = () => ctx.clock.now();
    state.pathPracticeTime = { stepKey: entryKey, ms: 5 * 60000, at: now() };
    const stats = JSON.stringify(state.profile.levelStats);
    sb.generateExercise = () => { state.currentExercise = { type: "chord-arp-up" }; log.push("next"); };
    sb.playSequence = () => log.push("play");
    sb.prepareAudioNonBlocking = () => log.push("audio");
    sb.ensureAudioReadyFor = () => new Promise(() => {});
    sb.setModalVisibility = name => log.push(name);
    sb.closeActiveModal = () => sb.resumeAfterPathDayEnd();
    sb.offerPathDayEnd(ex);
    sb.choosePathDayEnd("listen");
    assert.deepEqual(log, ["pathDayEnd", "audio", "next"]);
    assert.equal(state.listenOnly.active, true);
    assert.equal(state.pathAfterListening.endsAt, now() + 5 * 60000);
    ctx.clock.set(state.pathAfterListening.endsAt - 1);
    assert.equal(sb.finishPathAfterListeningIfDue(), false);
    ctx.clock.set(state.pathAfterListening.endsAt);
    sb.startListenOnlyCycle();
    assert.equal(state.listenOnly.active, false);
    assert.equal(state.pathAfterListening, null);
    assert.equal(state.pathDayEnd.listened, true);
    assert.equal(log.at(-1), "pathDayEnd");
    assert.equal(JSON.stringify(state.profile.levelStats), stats);
    // Wer selbst antwortet oder „Nur hören“ ausschaltet, übt normal weiter. Es kommt kein Fenster hinterher.
    state.pathDayEnd = null;
    sb.startPathAfterListening(3);
    sb.setListenOnlyMode(false);
    assert.equal(state.pathAfterListening, null);
    sb.setListenOnlyMode(true);
    ctx.clock.set(now() + 60 * 60000);
    assert.equal(sb.finishPathAfterListeningIfDue(), false, "normales „Nur hören“ endet nicht von selbst");
    sb.setListenOnlyMode(false);
  });

  const practice = (mode, level, extra = {}) => ({ kind: "practice", mode, level, ...extra });
  const activePath = (...stages) => {
    const path = { id: "test-path", stages: stages.map(steps => ({ steps })) };
    sb.getActiveLearningPath = () => path;
    return path;
  };

  const milestoneIds = ["path-first-stage", "path-first-complete", "path-three-complete"];
  function seedStep(profile, step) {
    if (step.kind === "practice") {
      profile.levelStats[sb.getLearningPathStepKey(step)] = [30, 0xFFFFF, sb.getLevelStatsDay(), 3, 1, 0, 0, 0];
    } else if (step.kind === "article") {
      profile.achievements.stats.knowledgeSeen.push("article:" + step.id);
    } else {
      profile.examHistory.push({ categoryKey: step.category, levelId: step.preset, percent: 100 });
    }
  }

  function seedPath(profile, id, excludedKey = null) {
    for (const step of steps(id)) {
      if (!step.optional && sb.getLearningPathStepKey(step) !== excludedKey) seedStep(profile, step);
    }
  }

  t.test("Lernpfad-Meilensteine: Pflichtschritte und rückwirkende Freischaltung aller Pfade", ctx => {
    const { profile } = ctx.resetAppState();
    profile.instruments = ["Klavier"]; // mit Bassschlüssel als Pflicht (requiredFor)
    for (const step of steps("theory-ear-1").filter(s => s.optional)) seedStep(profile, step);
    assert.equal(sb.countCompletedLearningPathStages(), 0);
    assert.equal(sb.countCompletedLearningPaths(), 0);
    profile.levelStats = {};
    profile.examHistory = [];
    seedPath(profile, "theory-ear-1", "article:art-functional");
    assert.equal(sb.countCompletedLearningPaths(), 0);
    assert.equal(sb.countCompletedLearningPathStages(), 5); // auch überlappende Pflicht-Etappen anderer Pfade zählen
    seedStep(profile, { kind: "article", id: "art-functional" });
    assert.equal(sb.countCompletedLearningPaths(), 1);
    assert.equal(sb.getLearningPathProgress(sb.getLearningPathById("theory-ear-1")).optionalDone, 0);
    seedPath(profile, "choir-fit");
    seedPath(profile, "first-year");
    assert.equal(sb.countCompletedLearningPaths(), 3);
    assert.equal(profile.learningPath.activeId, "");
    const unlocked = sb.syncRetroactiveAchievements({ save: false }).map(item => item.id);
    for (const id of milestoneIds) assert.ok(unlocked.includes(id), id);
    const before = JSON.stringify(profile.achievements.unlocked);
    assert.equal(sb.syncRetroactiveAchievements({ save: false }).length, 0);
    assert.equal(JSON.stringify(profile.achievements.unlocked), before);
  });

  t.test("Lernpfad-Meilensteine: Artikel, Übung und Prüfung lösen sofort und einmalig aus", { practiceStats: true }, ctx => {
    const state = ctx.resetAppState();
    const profile = state.profile;
    profile.instruments = ["Klavier"]; // mit Bassschlüssel als Pflicht (requiredFor)
    ctx.dom();
    sb.switchView = () => {};
    sb.openExamResultView = () => {};
    sb.showAppToast = () => {};
    for (const step of sb.getLearningPathById("choir-fit").stages[0].steps.slice(0, 2)) seedStep(profile, step);
    assert.equal(sb.countCompletedLearningPathStages(), 0);
    sb.openKnowledgeArticle("art-functional");
    assert.ok(profile.achievements.unlocked["path-first-stage"]);
    assert.equal(profile.achievements.unlocked["path-first-complete"], undefined);

    const lastPractice = { kind: "practice", mode: "intonation", level: 2 };
    const key = sb.getLearningPathStepKey(lastPractice);
    seedPath(profile, "choir-fit", key);
    profile.levelStats[key] = [19, 0x7FFFF, sb.getLevelStatsDay(), 2, 0];
    Object.assign(state.settings, sb.getLearningPathStepSettings(lastPractice));
    const solvedBefore = profile.achievements.stats.solvedCount;
    sb.recordExerciseStreakSuccess({ type: lastPractice.mode });
    assert.equal(sb.getPracticeNodeStats(key).mastered, true);
    assert.ok(profile.achievements.unlocked["path-first-complete"]);
    assert.equal(profile.achievements.stats.solvedCount, solvedBefore + 1);
    const firstComplete = profile.achievements.unlocked["path-first-complete"];
    ctx.clock.advance(1000);
    sb.recordExerciseStreakSuccess({ type: lastPractice.mode });
    assert.equal(profile.achievements.unlocked["path-first-complete"], firstComplete);

    seedPath(profile, "songs-by-ear");
    seedPath(profile, "first-year", "exam:notation:notation_l1");
    assert.equal(sb.countCompletedLearningPaths(), 2);
    assert.equal(profile.achievements.unlocked["path-three-complete"], undefined);
    state.exam = {
      active: true, categoryKey: "notation", levelId: "notation_l1", levelNumber: 1,
      totalQuestions: 1, questions: [{ mode: "notation-treble", score: 1, status: "correct" }]
    };
    sb.completeCategoryExam();
    assert.equal(sb.countCompletedLearningPaths(), 3);
    assert.ok(profile.examRefresh[sb.getExamRefreshKey("notation", "notation_l1")]);
    assert.ok(profile.achievements.unlocked["path-three-complete"]);
    const before = milestoneIds.map(id => profile.achievements.unlocked[id]);
    ctx.clock.advance(1000);
    sb.completeCategoryExam();
    sb.openKnowledgeArticle("art-functional");
    sb.syncRetroactiveAchievements({ save: false });
    assert.deepEqual(milestoneIds.map(id => profile.achievements.unlocked[id]), before);
  });

  t.test("Tagesrunde: offene Pflichtschritte vor Vertiefungen, Schlüssel und Optionen stimmen", ctx => {
    const state = ctx.resetAppState();
    const required = practice("interval-melodic", 2, { options: { intervalMelodicThenHarmonic: true } });
    const optional = practice("chord-arp-up", 1, { optional: true });
    activePath([optional, required, practice("cadence", 2, { options: { cadencePos: "random" } })]);
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    state.settings.intervalMelodicThenHarmonic = false;
    const candidates = sb.getActiveLearningPathDailyCandidates();
    assert.deepEqual(Array.from(candidates.open, b => b.nodeKey), [sb.getLearningPathStepKey(required), sb.getLearningPathStepKey(optional)]);
    const impulse = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "impulse");
    assert.equal(impulse.nodeKey, sb.getLearningPathStepKey(required));
    assert.equal(impulse.pathId, "test-path");
    const before = sb.snapshotDailyRoundSettings();
    sb.applyDailyRoundBlockSettings(impulse);
    assert.equal(state.settings.intervalMelodicThenHarmonic, true);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), impulse.nodeKey);
    sb.restoreDailyRoundSettings({ prevSettings: before });
    assert.deepEqual(sb.snapshotDailyRoundSettings(), before);
  });

  t.test("Tagesrunde: aktiver Katalogpfad liefert passenden Impuls", ctx => {
    const state = ctx.resetAppState();
    state.profile.learningPath = { activeId: "choir-fit", startedDay: sb.getLevelStatsDay() };
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    const path = sb.getActiveLearningPath();
    const block = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "impulse");
    assert.equal(block.pathId, path.id);
    assert.equal(block.nodeKey, sb.getLearningPathStepKey(path.stages[0].steps[0]));
  });

  t.test("Tagesrunde: passende Pfad-Verwechslung und Review-Gewichte werden bevorzugt", ctx => {
    const state = ctx.resetAppState();
    const day = sb.getReviewWeightDay();
    activePath([practice("interval-melodic", 5), practice("chord-arp-up", 2)]);
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    state.profile.reviewConfusions = {
      "interval-melodic": { "M6>m6": [2, day] },
      "interval-harmonic": { "M6>m6": [5, day] }
    };
    let polish = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "polish");
    assert.equal(polish.nodeKey, "interval-melodic:5");
    assert.deepEqual([...polish.drill.keys].sort(), ["M6", "m6"]);
    state.profile.reviewConfusions = {};
    state.profile.reviewWeights = { "interval-melodic": { M6: [3, day] }, "interval-harmonic": { M6: [6, day] } };
    state.settings.intervalDifficulty = 5;
    polish = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "polish");
    assert.equal(polish.nodeKey, "interval-melodic:5");
  });

  t.test("Tagesrunde: frühere sichere und schwache Pfad-Knoten haben Vorrang", ctx => {
    const state = ctx.resetAppState();
    const day = sb.getLevelStatsDay();
    activePath([practice("solfege", 1)], [practice("solfege", 2), practice("chord-arp-up", 2)]);
    state.profile.levelStats = {
      "solfege:1": [30, 0xFFFFF, day - 16, 3, 1, 0, day - 2, 0],
      "cadence:1:last": [30, 0xFFFFF, day - 20, 3, 1, 0, day - 6, 0],
      "solfege:2": [6, 3, day, 1, 0, 0, 0, 0],
      "interval-melodic:3": [6, 0, day, 1, 0, 0, 0, 0]
    };
    const blocks = sb.buildDailyRoundPlan().blocks;
    assert.equal(blocks.find(b => b.kind === "refresh").nodeKey, "solfege:1");
    assert.equal(blocks.find(b => b.kind === "polish").nodeKey, "solfege:2");
    assert.equal(blocks.find(b => b.kind === "impulse").nodeKey, "chord-arp-up:2");
    assert.ok(blocks.every(b => b.pathId === "test-path"));
  });

  t.test("Tagesrunde: Rückfall bei nicht kompatibler Etappe oder abgeschlossenem Pfad", ctx => {
    const state = ctx.resetAppState();
    const day = sb.getLevelStatsDay();
    const first = practice("solfege", 1);
    state.profile.levelStats = { "solfege:1": [30, 0xFFFFF, day - 16, 3, 1, 0, day - 2, 0] };
    sb.getActiveLearningPath = () => null;
    const baseline = sb.buildDailyRoundPlan();
    activePath([first], [practice("notation-treble", 1)]);
    assert.deepEqual(sb.buildDailyRoundPlan(), baseline);
    activePath([first]);
    assert.deepEqual(sb.buildDailyRoundPlan(), baseline);
    const parts = baseline.blocks.filter(b => b.kind !== "closing"); // nur der Ausklang darf eine Stufe wiederholen
    assert.equal(new Set(parts.map(b => b.nodeKey)).size, parts.length);
  });

  t.test("Tagesrunde: Entdecker-Grenzen gelten auch für Lernpfad-Kandidaten", ctx => {
    ctx.resetAppState();
    sb.isExplorerModeEnabled = () => true;
    activePath([practice("interval-melodic", 2), practice("interval-melodic", 5), practice("intonation", 1)]);
    const candidates = sb.getActiveLearningPathDailyCandidates();
    assert.deepEqual(Array.from(candidates.open, b => b.nodeKey), ["interval-melodic:2"]);
    for (const block of sb.buildDailyRoundPlan().blocks) {
      assert.ok(sb.isDailyRoundModeAllowed(block.mode));
      assert.ok(sb.getDailyRoundAllowedLevels(block.mode).includes(block.level));
    }
  });

  t.test("D1–D3: passende Intervallmengen, Notenbild und Diktate", () => {
    ["5th", "octave", "tritone"].forEach((range, i) => {
      const id = "theory-ear-" + (i + 1);
      const list = steps(id);
      const exam = list.findIndex(s => s.preset === "interval_range_" + range);
      for (const mode of i ? ["interval-melodic", "interval-melodic-down", "interval-harmonic"] : ["interval-melodic"]) {
        assert.ok(list.slice(0, exam).some(s => s.mode === mode && s.level === 11 + i));
        assert.ok(exam > 0);
      }
      for (const mode of ["notation-scales", "notation-meter"]) assert.deepEqual(levels(id, mode), [i + 1]);
    });
    assert.deepEqual(levels("theory-ear-1", "rhythm-dictation"), [1, 5]);
    assert.deepEqual(levels("theory-ear-2", "rhythm-dictation"), [2, 5, 6, 7]);
    assert.ok(levels("theory-ear-2", "melody").includes("harmonic-minor"));
    assert.deepEqual(levels("theory-ear-3", "melody"), ["long-major", "long-minor"]);
  });

  t.test("Leistungsfach und Hochschule: Hörformate, Prüfungen und Optionen", () => {
    const school = "advanced-music", college = "entrance-ear";
    for (const id of [school, college]) {
      assert.equal(sb.getLearningPathById(id).weeks, id === school ? 10 : 12);
      assert.ok(levels(id, "rhythm-dictation").includes(8));
      assert.deepEqual(levels(id, "melody"), ["long-major", "long-minor"]);
      for (const step of steps(id).filter(s => s.mode === "melody")) {
        const settings = sb.getLearningPathStepSettings(step);
        assert.equal(settings.melodyStyle, "dictation");
        assert.equal(settings.melodyKeyMode, "random");
        assert.equal(settings.melodyOctaveMode, "multi");
      }
    }
    for (const mode of ["interval-melodic", "interval-melodic-down"]) {
      assert.ok(steps(school).some(s => s.mode === mode && s.level === 13 && s.options.intervalMelodicThenHarmonic));
    }
    assert.ok(steps(school).some(s => s.preset === "chords_exam_spectrum"));
    assert.deepEqual(levels(college, "modulation"), [1, 2, 3, 4]);
    for (const mode of ["cadence", "cadence-minor"]) {
      assert.deepEqual(levels(college, mode), [3, 5]);
      assert.ok(steps(college).filter(s => s.mode === mode).every(s => s.options.cadencePos === "random"));
    }
  });

  t.test("Pfadfortschritt: vorhandene Ergebnisse zählen, neue Schritte bleiben separat", ctx => {
    const state = ctx.resetAppState();
    const path = sb.getLearningPathById("theory-ear-1");
    const profile = state.profile;
    profile.levelStats = {};
    profile.examHistory = [{ categoryKey: "interval", levelId: "interval_range_5th", percent: 80 }];
    profile.achievements.stats.knowledgeSeen = ["article:art-functional"];
    const additions = ["notation-meter", "notation-key-id", "notation-scales"];
    const pending = [];
    for (const s of steps(path.id).filter(s => s.kind === "practice" && !s.optional)) {
      const key = sb.getLearningPathStepKey(s);
      if (additions.includes(s.mode) || s.level === 11 || (s.mode === "rhythm-dictation" && s.level === 5)) pending.push(key);
      else profile.levelStats[key] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    }
    const progress = sb.getLearningPathProgress(path);
    assert.equal(progress.total - progress.done, 5);
    assert.equal(sb.getLearningPathStepKey(progress.next.step), pending[0]);
    for (const key of pending) profile.levelStats[key] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    const complete = sb.getLearningPathProgress(path);
    assert.equal(complete.complete, true);
    assert.equal(complete.pct, 100);
    assert.equal(complete.next, null);
    assert.equal(complete.optionalDone, 0);
    assert.equal(complete.optionalTotal, 3);
    const optional = steps(path.id).filter(s => s.optional);
    profile.levelStats[sb.getLearningPathStepKey(optional[0])] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    const withOptional = sb.getLearningPathProgress(path);
    assert.equal(withOptional.optionalDone, 1);
    assert.equal(withOptional.optionalTotal, 3);
    assert.equal(withOptional.done, complete.done);
    assert.equal(withOptional.total, complete.total);
    assert.equal(withOptional.pct, 100);
    assert.equal(withOptional.complete, true);
  });

  t.test("Melodielücken lassen vollständige P2- und P3-Profile bei 100 Prozent", ctx => {
    const { profile } = ctx.resetAppState();
    for (const id of ["theory-ear-2", "theory-ear-3"]) {
      seedPath(profile, id);
      const path = sb.getLearningPathById(id);
      const progress = sb.getLearningPathProgress(path);
      assert.equal(progress.complete, true);
      assert.equal(progress.pct, 100);
      assert.equal(progress.next, null);
      const gaps = steps(id).filter(step => step.mode === "notation-melody-entry");
      assert.ok(gaps.every(step => step.optional && !profile.levelStats[sb.getLearningPathStepKey(step)]));
      seedStep(profile, gaps[0]);
      const updated = sb.getLearningPathProgress(path);
      assert.equal(updated.optionalDone, progress.optionalDone + 1);
      assert.equal(updated.done, progress.done);
    }
  });

  t.test("Songs und Chor: neue Schritte sind freiwillig, fertige Pfade und Häkchen bleiben", ctx => {
    const { profile } = ctx.resetAppState();
    // Pflichtschritte vor der Ergänzung vom 30.12.2026
    const required = {
      "songs-by-ear": [
        "chord-arp-up:6", "chord-arp-up:1", "interval-chords:1", "article:art-song-tricks",
        "article:art-4chords", "cadence:1:last", "cadence-minor:1:last",
        "melody:do-fa:fixed:single:steady", "melody:sol-do:fixed:single:steady", "solfege:3",
        "rhythm-dictation:1", "rhythm-dictation:2",
        "cadence:2:last", "chord-arp-up:2", "exam:cadence:cadence_l1"
      ],
      "choir-fit": [
        "solfege:1", "solfege:2", "article:art-functional",
        "interval-melodic:2", "interval-melodic:3", "interval-melodic-down:2",
        "solfege:3", "interval-harmonic:4", "exam:interval:interval_l2",
        "solfege:9", "interval-melodic:6", "intonation:1", "intonation:2"
      ]
    };
    const lastSteps = {
      "songs-by-ear": [["interval-melodic:1"], ["article:art-hearing-the-band"], ["article:art-song-intervals"], ["article:art-downbeat"], ["article:art-finding-key"]],
      "choir-fit": [
        ["sing-degree:1", "notation-treble:1", "notation-bass:1"],
        ["sing-interval:2", "sing-sight:1"], ["sing-melody:1", "sing-sight:2", "sing-sight:3"], ["voice-listening:1", "sing-voice:1"]
      ]
    };
    for (const id of Object.keys(required)) {
      const path = sb.getLearningPathById(id);
      assert.deepEqual(steps(id).filter(step => !step.optional).map(sb.getLearningPathStepKey), required[id]);
      path.stages.forEach((stage, idx) => {
        const optional = lastSteps[id][idx];
        const tail = Array.from(stage.steps).slice(-optional.length);
        assert.deepEqual(tail.map(sb.getLearningPathStepKey), optional);
        assert.ok(tail.every(step => step.optional));
        assert.equal(Array.from(stage.steps).filter(step => step.optional).length, optional.length);
      });
      seedPath(profile, id);
      const before = sb.getLearningPathProgress(path);
      assert.equal(before.complete, true);
      assert.equal(before.pct, 100);
      assert.equal(before.next, null);
      assert.equal(before.optionalTotal, lastSteps[id].flat().length);
      const added = steps(id).findLast(step => step.optional);
      seedStep(profile, added);
      const after = sb.getLearningPathProgress(path);
      assert.equal(after.done, before.done);
      assert.equal(after.optionalDone, before.optionalDone + 1);
    }
  });

  t.test("Optionale Schritte: Katalog, Start und Kategorie-Schlüssel stimmen überein", ctx => {
    const state = ctx.resetAppState();
    sb.switchView = () => {};
    const expected = {
      "theory-ear-1": ["notation-build-melodic:1", "notation-build-melodic:2"],
      "theory-ear-2": ["notation-melody-entry:1", "notation-build-mixed:3", "notation-build-mixed:4", "notation-chord-build:1", "notation-chord-build:2"],
      "theory-ear-3": ["notation-chord-build:3", "notation-chord-build:4", "notation-build-mixed:6", "notation-build-mixed:7", "notation-melody-entry:3", "notation-melody-entry:5"],
      "advanced-music": ["notation-rhythm-entry:4", "notation-rhythm-entry:5", "notation-melody-dictation:3", "notation-melody-dictation:5", "notation-melody-dictation:6", "sing-sight:4"],
      "entrance-ear": [
        "notation-rhythm-entry:3", "notation-rhythm-entry:5",
        "notation-melody-dictation:5", "notation-melody-dictation:6",
        "sing-melody:5", "sing-sight:5",
        "voice-listening:3", "notation-two-voice:3", "notation-two-voice:5",
        "notation-build-mixed:8", "notation-chord-build:5",
        "cadence-dictation:4", "cadence-dictation:5"
      ]
    };
    for (const [id, keys] of Object.entries(expected)) {
      const optional = steps(id).filter(step => step.optional && step.kind === "practice");
      assert.deepEqual(optional.map(sb.getLearningPathStepKey), keys);
      for (const step of optional) {
        const key = sb.getLearningPathStepKey(step);
        // Kategorie-Start ohne Generalvorzeichen: gleicher Schlüssel wie die Stufen-Zeile.
        const singing = sb.isSingMatchMode(step.mode);
        const fixedKeyAudio = step.mode === "voice-listening" || step.mode === "cadence-dictation";
        if (singing) {
          state.setMode(step.mode);
          state.setSingMatchLevel(step.mode, step.level);
        } else if (fixedKeyAudio) {
          sb.applyModeAndLevelFromConfig({ mode: step.mode, level: step.level });
        } else state.setNotationLevel(step.mode, step.level, "none");
        const dataset = step.mode === "sing-melody"
          ? { launchSingMelody: String(step.level) }
          : step.mode === "voice-listening"
            ? { launchVoiceListening: String(step.level) }
            : step.mode === "cadence-dictation"
              ? { launchCadenceDictation: String(step.level) }
              : { launchNotation: step.mode, notationLvl: String(step.level) };
        const categoryKey = sb.getExerciseProgressNodeKey({ dataset });
        assert.equal(sb.getPracticeNodeKeyFromSettings(), categoryKey);
        assert.equal(key, categoryKey);
        state.settings.notationKeyMode = "easy";
        state.settings.cadencePos = "random";
        assert.equal(sb.launchLearningPathStep(id, key), true);
        assert.equal(state.settings.mode, step.mode);
        assert.equal(sb.getExerciseModeCurrentLevel(step.mode), step.level);
        assert.equal(state.settings.notationKeyMode, (singing || fixedKeyAudio) ? "easy" : "none");
        assert.equal(sb.getPracticeNodeKeyFromSettings(), categoryKey);
      }
    }
  });

  t.test("5e: C4/C5 optional in P5 – Schlüssel, Profile, Meilensteine, Links und getrennte Auffrischungen", ctx => {
    const state = ctx.resetAppState();
    const profile = state.profile;
    let openedDetail = null;
    sb.switchView = () => {};
    sb.saveUserProfile = () => {};
    sb.showAppToast = () => {};
    sb.showUndoToast = () => {};
    sb.openLearningPathDetail = id => { openedDetail = id; };

    const p5 = sb.getLearningPathById("entrance-ear");
    assert.equal(p5.stages.length, 8);
    const stageMelody = p5.stages[2].steps;
    const stageCadence = p5.stages[6].steps;
    const stageFinal = p5.stages[7].steps;

    // Reihenfolge am Ende der beiden Etappen, alle optional; Abschlussprüfung bleibt erhalten
    assert.deepEqual(
      Array.from(stageMelody.slice(-3), s => [sb.getLearningPathStepKey(s), Boolean(s.optional)]),
      [["voice-listening:3", true], ["notation-two-voice:3", true], ["notation-two-voice:5", true]]
    );
    assert.deepEqual(
      Array.from(stageCadence.slice(-3), s => [sb.getLearningPathStepKey(s), Boolean(s.optional)]),
      [["exam:cadence:cadence_inversions", false], ["cadence-dictation:4", true], ["cadence-dictation:5", true]]
    );
    assert.deepEqual(
      [sb.getLearningPathStepKey(stageFinal[stageFinal.length - 1]), Boolean(stageFinal[stageFinal.length - 1].optional)],
      ["exam:mixed:mixed_college_final", true]
    );

    // P1–P4 bleiben frei von C4/C5
    const phase5Modes = new Set(["voice-listening", "notation-two-voice", "cadence-dictation"]);
    for (const id of ["theory-ear-1", "theory-ear-2", "theory-ear-3", "advanced-music"]) {
      assert.ok(steps(id).every(s => !phase5Modes.has(s.mode)), `${id} darf keine C4/C5-Schritte enthalten`);
    }

    // Kategorie, getPracticeNodeKeyFromSettings, getLearningPathStepKey, gemerkte Übung & Hausaufgabe identisch,
    // ohne Tonart- oder cadencePos-Leck aus einer vorherigen Übung
    const newSteps = [
      { step: stageMelody[stageMelody.length - 3], dataset: { launchVoiceListening: "3" } },
      { step: stageMelody[stageMelody.length - 2], dataset: { launchNotation: "notation-two-voice", notationLvl: "3" } },
      { step: stageMelody[stageMelody.length - 1], dataset: { launchNotation: "notation-two-voice", notationLvl: "5" } },
      { step: stageCadence[stageCadence.length - 2], dataset: { launchCadenceDictation: "4" } },
      { step: stageCadence[stageCadence.length - 1], dataset: { launchCadenceDictation: "5" } }
    ];
    for (const { step, dataset } of newSteps) {
      const key = sb.getLearningPathStepKey(step);
      assert.equal(sb.getExerciseProgressNodeKey({ dataset }), key);

      // Verunreinigte Voreinstellungen simulieren (z. B. nach Tonarten-Blattspiel & Kadenz-Zufallstakt)
      state.settings.notationKeyMode = "D";
      state.settings.cadencePos = "random";
      assert.equal(sb.launchLearningPathStep("entrance-ear", key), true);
      assert.equal(sb.getPracticeNodeKeyFromSettings(), key);

      // Direktes Sanitize darf weder notationKeyMode noch cadencePos übernehmen
      const sanitizedCfg = sb.sanitizeExerciseConfig({ mode: step.mode, level: step.level, notationKeyMode: "D", cadencePos: "random" });
      assert.equal(sanitizedCfg.notationKeyMode, undefined);
      assert.equal(sanitizedCfg.cadencePos, undefined);
      const sanitizedHw = sb.sanitizeHomeworkPayload({ mode: step.mode, level: step.level, notationKeyMode: "D", cadencePos: "random" });
      assert.equal(sanitizedHw.notationKeyMode, undefined);
      assert.equal(sanitizedHw.cadencePos, undefined);

      // Gemerkte Übung -> gleicher Schlüssel ohne Leck
      state.settings.notationKeyMode = "G";
      state.settings.cadencePos = "random";
      const saved = sb.captureCurrentExerciseAsMix();
      assert.ok(saved);
      assert.equal(saved.notationKeyMode, undefined);
      assert.equal(saved.cadencePos, undefined);
      state.settings.notationKeyMode = "Bb";
      state.settings.cadencePos = "random";
      assert.equal(sb.applyFullExerciseConfigToState(saved).applied, true);
      assert.equal(sb.getPracticeNodeKeyFromSettings(), key);

      // Hausaufgabe -> gleicher Schlüssel ohne Leck
      state.settings.notationKeyMode = "G";
      state.settings.cadencePos = "random";
      const hwPayload = sb.buildHomeworkPayloadFromCurrentExercise();
      assert.equal(hwPayload.notationKeyMode, undefined);
      assert.equal(hwPayload.cadencePos, undefined);
      const decoded = sb.parseHomeworkHash(sb.encodeHomeworkHash(hwPayload));
      assert.equal(decoded.mode, step.mode);
      assert.equal(decoded.level, step.level);
      assert.equal(decoded.notationKeyMode, undefined);
      assert.equal(decoded.cadencePos, undefined);
      state.settings.notationKeyMode = "F";
      state.settings.cadencePos = "random";
      assert.equal(sb.applyHomeworkConfigAndLaunch(decoded), true);
      assert.equal(sb.getPracticeNodeKeyFromSettings(), key);
    }

    // 1. Leeres Profil: Pflichtzahl unverändert, neue optionale Schritte zählen nicht als Pflicht/Meilenstein
    profile.levelStats = {};
    profile.examHistory = [];
    profile.examRefresh = {};
    profile.achievements.stats.knowledgeSeen = [];
    profile.achievements.unlocked = {};
    const emptyProg = sb.getLearningPathProgress(p5);
    assert.equal(emptyProg.total, 41);
    assert.equal(emptyProg.done, 0);
    assert.equal(emptyProg.optionalTotal, 14);
    assert.equal(emptyProg.optionalDone, 0);
    assert.equal(sb.getLearningPathStepKey(emptyProg.next.step), "interval-melodic-down:5");
    for (const { step } of newSteps) seedStep(profile, step);
    const onlyOptionalProg = sb.getLearningPathProgress(p5);
    assert.equal(onlyOptionalProg.done, 0);
    assert.equal(onlyOptionalProg.pct, 0);
    assert.equal(onlyOptionalProg.complete, false);
    assert.equal(onlyOptionalProg.optionalDone, 5);
    assert.equal(sb.countCompletedLearningPathStages(), 0);
    assert.equal(sb.countCompletedLearningPaths(), 0);
    assert.equal(sb.continueLearningPath("entrance-ear"), true);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), "interval-melodic-down:5");

    // 2. Begonnenes Profil: „Weiter“ führt zu offenen Pflichtschritten und überspringt optionale C4/C5-Schritte
    profile.levelStats = {};
    profile.examHistory = [];
    profile.examRefresh = {};
    for (let i = 0; i < 4; i += 1) {
      for (const step of p5.stages[i].steps) {
        if (!step.optional) seedStep(profile, step);
      }
    }
    const midProg = sb.getLearningPathProgress(p5);
    assert.equal(sb.getLearningPathStepKey(midProg.next.step), "chord-inversions:2");
    assert.equal(sb.continueLearningPath("entrance-ear"), true);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), "chord-inversions:2");

    // 3. Abgeschlossenes Profil: 100 %, Meilensteine, „Weiter“ & Etappenlinks bleiben ohne C4/C5 erhalten
    profile.levelStats = {};
    profile.examHistory = [];
    profile.examRefresh = {};
    profile.achievements.unlocked = {};
    seedPath(profile, "entrance-ear");
    const doneProg = sb.getLearningPathProgress(p5);
    assert.equal(doneProg.total, 41);
    assert.equal(doneProg.done, 41);
    assert.equal(doneProg.pct, 100);
    assert.equal(doneProg.complete, true);
    assert.equal(doneProg.next, null);
    assert.equal(doneProg.optionalDone, 0);
    const unlocked = sb.syncRetroactiveAchievements({ save: false }).map(item => item.id);
    assert.ok(unlocked.includes("path-first-stage"));
    assert.ok(unlocked.includes("path-first-complete"));
    openedDetail = null;
    assert.equal(sb.continueLearningPath("entrance-ear"), false);
    assert.equal(openedDetail, "entrance-ear");
    for (const { step } of newSteps) seedStep(profile, step);
    const doneWithOpt = sb.getLearningPathProgress(p5);
    assert.equal(doneWithOpt.pct, 100);
    assert.equal(doneWithOpt.complete, true);
    assert.equal(doneWithOpt.optionalDone, 5);

    // Entdecker-Modus blendet alle fünf neuen Schritte aus
    sb.isExplorerModeEnabled = () => true;
    const explorerKeys = sb.getLearningPathProgress(p5).entries.map(e => sb.getLearningPathStepKey(e.step));
    for (const { step } of newSteps) assert.ok(!explorerKeys.includes(sb.getLearningPathStepKey(step)));
    sb.isExplorerModeEnabled = () => false;

    // 4. Auffrischungen getrennt nach Modus (kein modübergreifendes Überdecken)
    const today = sb.getLevelStatsDay();
    const dueRec = [30, 0xFFFFF, today - 20, 3, 1, 0, today - 2, 0];
    const freshMastered = [30, 0xFFFFF, today, 3, 1, 0, today + 35, 0];
    profile.levelStats = {
      "notation-two-voice:3": [...dueRec],
      "voice-listening:5": [...freshMastered],
      "notation-melody-dictation:6": [...freshMastered]
    };
    assert.equal(sb.getPracticeNodeStats("notation-two-voice:3").needsRefresh, true);
    profile.levelStats["notation-two-voice:5"] = [...freshMastered];
    assert.equal(sb.getPracticeNodeStats("notation-two-voice:3").needsRefresh, false);

    profile.levelStats = {
      "voice-listening:3": [...dueRec],
      "notation-two-voice:5": [...freshMastered]
    };
    assert.equal(sb.getPracticeNodeStats("voice-listening:3").needsRefresh, true);
    profile.levelStats["voice-listening:5"] = [...freshMastered];
    assert.equal(sb.getPracticeNodeStats("voice-listening:3").needsRefresh, false);

    profile.levelStats = {
      "cadence-dictation:4": [...dueRec],
      "cadence:5:random": [...freshMastered],
      "cadence-minor:5:random": [...freshMastered]
    };
    assert.equal(sb.getPracticeNodeStats("cadence-dictation:4").needsRefresh, true);
    profile.levelStats["cadence-dictation:5"] = [...freshMastered];
    assert.equal(sb.getPracticeNodeStats("cadence-dictation:4").needsRefresh, false);

    profile.levelStats = {
      "cadence:5:random": [...dueRec],
      "cadence-dictation:5": [...freshMastered]
    };
    assert.equal(sb.getPracticeNodeStats("cadence:5:random").needsRefresh, true);
  });

  t.test("Kombi-Abschlussprüfungen stehen optional in der letzten Etappe von P1–P5", ctx => {
    const state = ctx.resetAppState();
    const expected = {
      "theory-ear-1": "mixed_d1_final",
      "theory-ear-2": "mixed_d2_final",
      "theory-ear-3": "mixed_d3_final",
      "advanced-music": "mixed_school_final",
      "entrance-ear": "mixed_college_final"
    };
    for (const [id, presetId] of Object.entries(expected)) {
      const path = sb.getLearningPathById(id);
      const entry = sb.getLearningPathSteps(path).find(({ step }) => step.category === "mixed");
      assert.equal(entry.stageIdx, path.stages.length - 1);
      assert.equal(entry.step.preset, presetId);
      assert.equal(entry.step.optional, true);
      assert.equal(sb.getExamPresetById("mixed", presetId).id, presetId);
      const before = sb.getLearningPathProgress(path);
      state.profile.examHistory.push({ categoryKey: "mixed", levelId: presetId, percent: 80 });
      const after = sb.getLearningPathProgress(path);
      assert.equal(after.optionalDone, before.optionalDone + 1);
      assert.equal(after.done, before.done);
      assert.equal(after.total, before.total);
      assert.equal(after.pct, before.pct);
      sb.isExplorerModeEnabled = () => true;
      assert.ok(!sb.getLearningPathProgress(path).entries.some(({ step }) => step.category === "mixed"));
      sb.isExplorerModeEnabled = () => false;
    }
  });

  t.test("Startseite: Bis zur ersten Übung zeigt und startet der Hauptknopf den ersten offenen Pflichtschritt des Pfads", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    const text = id => sb.document.getElementById(id).textContent;
    const button = () => [text("quickStartKicker"), text("quickStartTitle"), text("quickStartSub")];
    const views = [];
    sb.switchView = view => { views.push([view, state.exerciseReturnView]); };
    sb.prepareAudioNonBlocking = () => {};
    state.currentView = "home";
    state.profile.hasPracticed = false;
    state.profile.practice = {};
    sb.renderHomeProfileGreeting();
    const plain = button();
    assert.deepEqual(plain, ["Dein Einstieg", "Intervalle", "Melodisch (Aufwärts) • Stufe 1 (Einsteiger)"]);
    assert.equal(sb.launchHomeFirstPathStep(), false, "ohne Pfad startet der gewohnte Einstieg");

    const settings = JSON.stringify(state.settings);
    for (const path of getLex("LEARNING_PATHS")) {
      const first = steps(path.id).find(step => !step.optional);
      sb.setActiveLearningPathId(path.id);
      // Die leichtesten Stufen stehen dort in Alltagsworten, alles andere mit Übungsname und Stufe
      const expected = sb.getHomeFirstStepText(first) || [sb.getLearningPathStepTitle(first), sb.getLearningPathStepSub(first)];
      assert.deepEqual(button(), ["Dein Einstieg", ...expected], path.id);
      assert.match(text("homePathSub"), /^Etappe 1 von \d+$/, `${path.id}: der Schritt steht nicht doppelt da`);
      assert.equal(JSON.stringify(state.settings), settings, `${path.id}: Ansehen ändert keine Einstellungen`);
      assert.deepEqual(state.profile.practice, {}, `${path.id}: Ansehen ändert keinen Übungsstand`);
    }

    // Pfadwechsel, erledigter Schritt, laufende Prüfung und beendeter Pfad wirken sofort
    sb.setActiveLearningPathId("choir-fit");
    assert.deepEqual(button().slice(1), ["Do, Re, Mi hören", "Welchen Ton hörst du?"]);
    for (const { id } of getLex("WELCOME_GOALS").filter(goal => goal.id)) {
      assert.ok(sb.getHomeFirstStepText(steps(id).find(step => !step.optional)), `${id}: Ziel aus der Einführung ohne Fachwörter`);
    }
    seedStep(state.profile, steps("choir-fit")[0]);
    sb.renderHomeProfileGreeting();
    assert.match(button()[2], /^Stufe 2 /);
    state.exam = { active: true };
    assert.equal(sb.getHomeFirstPathStep(), null);
    state.exam = null;
    sb.setActiveLearningPathId("");
    assert.deepEqual(button(), plain);

    // Tipp: startet den Schritt als Teil des Pfads, „Zurück“ führt zur Startseite
    sb.setActiveLearningPathId("choir-fit");
    assert.equal(sb.launchHomeFirstPathStep(), true);
    assert.deepEqual(views.at(-1), ["exercise", "home"]);
    assert.deepEqual([state.settings.mode, state.settings.solfegeDifficulty], ["solfege", 2]);
    assert.deepEqual({ ...state.learningPathRun }, { pathId: "choir-fit", stepKey: "solfege:2" });

    // Nach der ersten Übung geht es wieder dort weiter, wo man aufgehört hat
    sb.markPracticeStarted();
    state.settings.mode = "cadence";
    state.settings.difficulty = 3;
    state.updateQuickStartLabel();
    assert.deepEqual(button().slice(0, 2), ["Weiter mit", "Kadenzen"]);
    assert.equal(sb.getHomeFirstPathStep(), null);
    assert.equal(sb.launchHomeFirstPathStep(), false);
  });

  t.test("Startseite: Die leichtesten Stufen heißen auch nach der ersten Übung wie am ersten Tag", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    const text = id => sb.document.getElementById(id).textContent;
    const show = settings => {
      Object.assign(state.settings, settings);
      sb.renderHomeProfileGreeting();
      return [text("quickStartKicker"), text("quickStartTitle"), text("quickStartSub")];
    };
    state.currentView = "home";
    sb.setActiveLearningPathId("songs-by-ear");
    sb.markPracticeStarted();
    const entry = getLex("CHORD_ENTRY_LEVEL");
    const majorMinor = ["Weiter mit", "Dur oder Moll?", "Klingt es hell oder weich?"];
    assert.deepEqual(show({ mode: "chord-arp-up", chordDifficulty: entry }), majorMinor);
    assert.equal(text("homePathSub"), "Etappe 1 von 5", "der Schritt steht nicht doppelt da");

    // Beim Üben von etwas anderem nennt die Pfadzeile den Schritt, ebenfalls ohne Fachwörter
    assert.deepEqual(show({ mode: "cadence", difficulty: 3 }).slice(0, 2), ["Weiter mit", "Kadenzen"]);
    assert.equal(text("homePathSub"), "Etappe 1 von 5 · Weiter: Dur oder Moll?");

    // Ab der nächsten Stufe und mit eigener Tonart gilt der gewohnte Name
    assert.equal(show({ mode: "chord-arp-up", chordDifficulty: 1 })[1], "Akkorde");
    assert.equal(show({ mode: "notation-treble", notationDifficulty: 1, notationKeyMode: "none" })[1], "Erste Noten lesen");
    assert.notEqual(show({ notationKeyMode: Object.keys(getLex("NOTATION_KEY_POOLS"))[0] })[1], "Erste Noten lesen");
  });

  function setupHomeResume(ctx) {
    const state = ctx.resetAppState();
    const views = [];
    sb.switchView = (view, options) => { views.push([view, state.exerciseReturnView, { ...options }]); state.currentView = view; };
    sb.prepareAudioNonBlocking = () => {};
    sb.setActiveLearningPathId("songs-by-ear");
    state.profile.hasPracticed = true;
    state.currentView = "home";
    state.settings.mode = "chord-arp-up";
    state.settings.chordDifficulty = getLex("CHORD_ENTRY_LEVEL");
    state.learningPathRun = null;
    return { state, views };
  }

  t.test("Weiterüben: offener Pfadschritt läuft am zweiten Tag im Pfad weiter und bietet „Weiter“ an", ctx => {
    const { state, views } = setupHomeResume(ctx);
    const today = sb.getLevelStatsDay();
    state.profile.levelStats[entryKey] = [20, 0xfffff, today - 1, 1, 0];
    const settings = JSON.stringify(state.settings);
    sb.startHomePractice();
    assert.deepEqual(views.at(-1), ["exercise", "home", {}]);
    assert.deepEqual({ ...state.learningPathRun }, { pathId: "songs-by-ear", stepKey: entryKey });
    assert.equal(JSON.stringify(state.settings), settings, "eigene Einstellungen bleiben");
    assert.match(sb.getLearningPathHeaderText(), /Etappe 1 • 1\/4$/);
    const messages = [];
    sb.noteLevelChange = () => true;
    sb.showAppToast = (msg, variant, ms, opts) => messages.push([msg, opts]);
    sb.recordPracticeNodeResult(true);
    assert.equal(messages[0][0], "Schritt geschafft");
    messages[0][1].onAction();
    assert.equal(state.learningPathRun.stepKey, "chord-arp-up:1");
  });

  t.test("Weiterüben: ohne Pfad, bei erledigten, freiwilligen und fremden Übungen wie bisher", ctx => {
    const { state, views } = setupHomeResume(ctx);
    const today = sb.getLevelStatsDay();
    const start = () => { state.learningPathRun = null; sb.startHomePractice({ animate: false }); return state.learningPathRun; };
    assert.equal(start()?.stepKey, entryKey, "auch vor dem ersten Ergebnis");
    assert.deepEqual(views.at(-1), ["exercise", "home", { animate: false }]);
    state.settings.chordDifficulty = 1;
    assert.equal(start()?.stepKey, "chord-arp-up:1", "vorgezogener Pflichtschritt");
    state.settings.chordDifficulty = 3;
    assert.equal(start(), null, "Stufe außerhalb des Pfads");
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    assert.equal(start(), null, "freiwilliger Schritt");
    state.settings.mode = "chord-arp-up";
    state.settings.chordDifficulty = getLex("CHORD_ENTRY_LEVEL");
    for (const prop of ["exam", "dailyRound", "practiceMix"]) {
      const prev = state[prop];
      state[prop] = { active: true };
      assert.equal(sb.resumeLearningPathRun(), false, prop);
      state[prop] = prev;
    }
    state.profile.levelStats[entryKey] = [20, 0xfffff, today, 2, 1];
    assert.equal(start(), null, "erledigter Schritt");
    delete state.profile.levelStats[entryKey];
    sb.setActiveLearningPathId("");
    assert.equal(start(), null, "ohne Pfad");
    assert.equal(views.at(-1)[0], "exercise");
  });

  t.test("Nächster Pfadschritt steht mit Stufe auf der Startseite und der Pfadseite", ctx => {
    const { state } = setupHomeResume(ctx);
    const dom = ctx.dom();
    seedStep(state.profile, steps("songs-by-ear")[0]);
    sb.renderHomeLearningPathRow();
    assert.match(dom.el("homePathSub").textContent, /^Etappe 1 von 5 · Weiter: Akkord-Arpeggio .+ · Stufe\s1$/);
    assert.ok(dom.el("homePathRow").getAttribute("aria-label").includes("Stufe\u00a01"));
    state.learningPathViewId = "songs-by-ear";
    sb.renderLearningPathDetailView();
    assert.match(dom.el("pathDetailContent").innerHTML, /▶\sWeiter: [^<]*Stufe\s1<\/button>/);
    // Aufeinanderfolgende Schritte heißen nie gleich
    for (const path of getLex("LEARNING_PATHS")) {
      const names = steps(path.id).map(step => sb.getLearningPathStepNextTitle(step));
      names.forEach((name, i) => assert.notEqual(name, names[i + 1], path.id));
    }
  });

  t.test("„Schritt geschafft“ kommt nach dem Theme-Fenster einmal wieder, aber nur im selben Schritt", ctx => {
    const { state } = setupHomeResume(ctx);
    const dom = ctx.dom();
    const toast = dom.el("appToast");
    const shown = [];
    sb.showAppToast = (...args) => shown.push(["show", ...args]);
    sb.queueAppToast = (...args) => shown.push(["queue", ...args]);
    const finish = () => {
      state.learningPathRun = { pathId: "songs-by-ear", stepKey: entryKey };
      state.currentView = "exercise";
      seedStep(state.profile, steps("songs-by-ear")[0]);
      sb.noteLearningPathNodeResult(entryKey, false, true, true);
      shown.length = 0;
    };
    finish();
    toast.classList.remove("has-action");
    sb.repeatLearningPathNextHint();
    sb.repeatLearningPathNextHint();
    assert.equal(shown.length, 1);
    assert.deepEqual([shown[0][0], shown[0][1], shown[0][4].actionLabel], ["queue", "Schritt geschafft", "Weiter"]);
    finish();
    toast.classList.add("has-action");
    sb.repeatLearningPathNextHint();
    assert.equal(shown[0][0], "show", "noch sichtbar: Zeit beginnt neu");
    finish();
    state.learningPathRun.stepKey = "chord-arp-up:1";
    sb.repeatLearningPathNextHint();
    assert.equal(shown.length, 0, "schon weitergegangen");
    finish();
    sb.clearLearningPathRun();
    sb.repeatLearningPathNextHint();
    assert.equal(shown.length, 0, "Übung verlassen");
  });

  t.test("Pflichtartikel aus dem Pfad: nächster Pflichtschritt vor der freiwilligen Übung", ctx => {
    const { state } = setupHomeResume(ctx);
    const songs = steps("songs-by-ear");
    songs.slice(0, 3).forEach(step => seedStep(state.profile, step));
    const opened = [];
    sb.openKnowledgeArticle = (id, options) => opened.push([id, { ...options }]);
    sb.launchLearningPathStep("songs-by-ear", "article:art-song-tricks");
    assert.deepEqual(opened.pop(), ["art-song-tricks", { returnView: "path-detail", pathId: "songs-by-ear" }]);
    seedStep(state.profile, songs[3]);
    const next = sb.getArticleNextPathStep("songs-by-ear", "art-song-tricks");
    assert.equal(next.stepKey, "article:art-4chords");
    const html = sb.getPathNextCtaHtml(next);
    assert.match(html, /Als Nächstes/);
    assert.ok(html.includes("4-Akkorde"));
    assert.equal(sb.getArticleNextPathStep(null, "art-song-tricks"), null, "aus dem Wissensbereich");
    assert.equal(sb.getArticleNextPathStep("songs-by-ear", "art-jazz-phrasing"), null, "verlinkter anderer Artikel");
    songs.forEach(step => seedStep(state.profile, step));
    assert.equal(sb.getArticleNextPathStep("songs-by-ear", "art-song-tricks"), null, "Pfad fertig");
    const target = getLex("KNOWLEDGE_ARTICLE_TRAIN_CATEGORY")["art-song-tricks"];
    assert.match(sb.getTrainEarCtaHtml(target), /btn-primary-action/);
    assert.doesNotMatch(sb.getTrainEarCtaHtml(target), /lp-optional-badge/);
    assert.match(sb.getTrainEarCtaHtml(target, { isOptional: true }), /lp-optional-badge[\s\S]*btn-secondary-action/);
  });

  t.test("Startseite ohne Pfad: Bis zur ersten Übung folgt der Hauptknopf den Schwerpunkten, auch nach einem Neustart", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    const title = () => sb.document.getElementById("quickStartTitle").textContent;
    const defaults = { ...state.settings };
    // Wie beim Start der App: Übungsstand laden, Startseite zeichnen, eine Aufgabe vorbereiten
    const start = () => {
      Object.assign(state.settings, defaults);
      sb.applyPracticeProgressToSettings();
      sb.renderHomeProfileGreeting();
      sb.generateExercise();
    };
    const choose = focuses => {
      Object.assign(state.profile, { focuses, focus: focuses[0] });
      sb.renderHomeProfileGreeting();
    };
    state.currentView = "home";
    Object.assign(state.profile, { hasPracticed: false, practice: {} });
    start();
    assert.equal(title(), "Intervalle", "ohne Schwerpunkt");
    for (const [focuses, mode, label] of [[["harmony"], "chord-arp-up", "Dur oder Moll?"], [["rhythm", "notation"], "rhythm-meter", "Rhythmus"],
      [["production"], "prod-tone", "Produktion"], [["allround"], "interval-melodic", "Intervalle"], [["modes"], "modes-scale", "Tonleitern & Modi"]]) {
      choose(focuses);
      assert.deepEqual([state.settings.mode, title()], [mode, label]);
      start();
      assert.deepEqual([state.settings.mode, title()], [mode, label], "nach einem Neustart");
      assert.deepEqual(state.profile.practice, {}, `${label}: Die vorbereitete Aufgabe ist noch keine Wahl`);
    }
    // Im Entdecker-Modus ausgeblendet: der nächste erlaubte Schwerpunkt, sonst Intervalle
    state.settings.explorerMode = true;
    sb.renderHomeProfileGreeting();
    assert.equal(title(), "Intervalle");
    choose(["harmony", "modes"]);
    assert.equal(title(), "Dur oder Moll?");
    state.settings.explorerMode = false;

    // Wer neu ist und kein Ziel wählt, beginnt mit Dur oder Moll auf der leichtesten Stufe, auch nach einem Neustart
    const wizard = getLex("_welcomeOnboardingState");
    for (const newcomer of ["new", "child"]) {
      Object.assign(state.profile, { practice: {} });
      wizard.start = newcomer;
      sb.applyWelcomeFirstExercise();
      start();
      assert.deepEqual([state.profile.practice.mode, state.settings.chordDifficulty, title()], ["interval-chords", 6, "Dur oder Moll?"], newcomer);
    }
    // Mit Ziel zeigt die Startseite dessen ersten Schritt, mit eigenem Thema den Schwerpunkt
    state.profile.practice = {};
    sb.setActiveLearningPathId("choir-fit");
    sb.applyWelcomeFirstExercise();
    sb.setActiveLearningPathId("");
    wizard.start = "known";
    sb.applyWelcomeFirstExercise();
    wizard.start = null;
    assert.deepEqual(state.profile.practice, {});
    // Übungsstände älterer Versionen: Der App-Standard „cadence“ war nie eine Wahl
    state.profile.practice = { mode: "cadence" };
    start();
    assert.equal(title(), "Dur oder Moll?");

    // Mit der ersten Übung wird gemerkt, wo es weitergeht. Danach ändern Schwerpunkte nichts mehr
    sb.markPracticeStarted();
    assert.equal(state.profile.practice.mode, "chord-arp-up");
    Object.assign(state.settings, { mode: "cadence", difficulty: 3 });
    sb.generateExercise();
    start();
    choose(["rhythm"]);
    assert.deepEqual([state.settings.mode, state.settings.difficulty, title()], ["cadence", 3, "Kadenzen"]);
  });

  t.test("Startseite im Entdecker-Modus: Ein dort gesperrter Pfad führt nicht, ein erlaubter schon", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    state.profile.hasPracticed = false;
    sb.isExplorerModeEnabled = () => true;
    const paths = getLex("LEARNING_PATHS");
    const allowed = paths.filter(path => sb.isLearningPathAvailable(path));
    assert.ok(allowed.length > 0 && allowed.length < paths.length, "beide Fälle kommen vor");
    for (const path of paths) {
      sb.setActiveLearningPathId(path.id);
      const first = sb.getHomeFirstPathStep();
      assert.equal(Boolean(first), allowed.includes(path), path.id);
      if (first) assert.equal(sb.isStepAllowedInExplorer(first.step), true, path.id);
    }
  });

  t.test("Entdecker: unzulässige Vertiefung sperrt den Pfad nicht und zählt nicht", ctx => {
    const state = ctx.resetAppState();
    const optional = steps("theory-ear-1").find(step => step.optional);
    const required = { kind: "practice", mode: "notation-treble", level: 1 };
    const path = { stages: [{ steps: [optional, required] }] };
    state.profile.levelStats[sb.getLearningPathStepKey(optional)] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    sb.isExplorerModeEnabled = () => false;
    assert.equal(sb.getLearningPathProgress(path).optionalDone, 1);
    assert.equal(sb.getLearningPathProgress(path).optionalTotal, 1);
    sb.isExplorerModeEnabled = () => true;
    assert.equal(sb.isLearningPathAvailable(path), true);
    assert.equal(sb.isStepAllowedInExplorer(optional), false);
    const progress = sb.getLearningPathProgress(path);
    assert.equal(progress.optionalDone, 0);
    assert.equal(progress.optionalTotal, 0);
    assert.equal(progress.entries.length, 1);
    assert.equal(progress.next.step, required);
    assert.equal(progress.total, 1);
    assert.equal(sb.isLearningPathAvailable({ stages: [{ steps: [{ ...optional, optional: false }] }] }), false);
  });

  t.test("C1d-3: Freie Diktate optional in P4 & P5, 100-%-Bestandsschutz und QR-Etappenlinks kompakt", ctx => {
    const st = ctx.resetAppState();
    const p4 = sb.getLearningPathById("advanced-music");
    const p5 = sb.getLearningPathById("entrance-ear");
    assert.ok(p4 && p5);

    const p4OptKeys = sb.getLearningPathSteps(p4)
      .filter(e => e.step.optional)
      .map(e => sb.getLearningPathStepKey(e.step));
    const p5OptKeys = sb.getLearningPathSteps(p5)
      .filter(e => e.step.optional)
      .map(e => sb.getLearningPathStepKey(e.step));

    for (const k of ["notation-rhythm-entry:4", "notation-rhythm-entry:5", "notation-melody-dictation:3", "notation-melody-dictation:5", "notation-melody-dictation:6"]) {
      assert.ok(p4OptKeys.includes(k), `P4 fehlt optionaler Schritt ${k}`);
    }
    for (const k of ["notation-rhythm-entry:3", "notation-rhythm-entry:5", "notation-melody-dictation:5", "notation-melody-dictation:6"]) {
      assert.ok(p5OptKeys.includes(k), `P5 fehlt optionaler Schritt ${k}`);
    }

    // Alle Pflichtschritte von P4 und P5 als erledigt markieren -> 100 % bleiben trotz offener Diktat-Vertiefungen erhalten
    for (const path of [p4, p5]) {
      st.profile.levelStats = {};
      st.profile.examHistory = [];
      st.profile.examRefresh = {};
      st.profile.achievements.stats.knowledgeSeen = [];
      for (const { step } of sb.getLearningPathSteps(path)) {
        if (step.optional) continue;
        const key = sb.getLearningPathStepKey(step);
        if (step.kind === "practice") st.profile.levelStats[key] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
        else if (step.kind === "exam") st.profile.examHistory.push({ categoryKey: step.category, levelId: step.preset, percent: 95 });
        else if (step.kind === "article") st.profile.achievements.stats.knowledgeSeen.push(key);
      }
      const prog = sb.getLearningPathProgress(path);
      assert.equal(prog.complete, true, `${path.id} muss trotz offener optionaler Diktate complete sein`);
      assert.equal(prog.pct, 100, `${path.id} muss bei 100 % bleiben`);
      assert.ok(prog.optionalTotal >= 5 && prog.optionalDone === 0);

      // QR-Etappenlinks für alle Etappen bleiben innerhalb der QR-Version-10-Grenze
      path.stages.forEach((_, stageIdx) => {
        const hash = sb.encodeHomeworkHash({ kind: "path", path: path.id, stage: stageIdx + 1 });
        assert.ok(hash.length <= 213, `QR-Hash zu lang für ${path.id} Etappe ${stageIdx + 1}: ${hash.length}`);
        const decoded = sb.parseHomeworkHash(hash);
        assert.equal(decoded.kind, "path");
        assert.equal(decoded.path, path.id);
        assert.equal(decoded.stage, stageIdx + 1);
      });
    }
  });

  t.test("Einstiegsstufe im Pfad: erledigt, sobald eine höhere Stufe derselben Übung sicher ist", ctx => {
    const { profile } = ctx.resetAppState();
    const entry = steps("songs-by-ear")[0];
    assert.equal(sb.getLearningPathStepKey(entry), "chord-arp-up:6");
    assert.equal(sb.getLearningPathStepStatus(entry), null);
    profile.levelStats["chord-arp-up:1"] = [5, 0b11111, sb.getLevelStatsDay(), 1, 0, 0, 0, 0];
    assert.equal(sb.getLearningPathStepStatus(entry), null, "nur angespielt reicht nicht");
    seedStep(profile, practice("chord-arp-up", 1));
    assert.equal(sb.getLearningPathStepStatus(entry), "done");
    // Fertige Pfade aus der Zeit vor der Einstiegsstufe bleiben fertig
    for (const id of ["songs-by-ear", "first-year"]) {
      profile.levelStats = {};
      seedPath(profile, id, "chord-arp-up:6");
      seedStep(profile, practice("chord-arp-up", 1));
      assert.equal(sb.getLearningPathProgress(sb.getLearningPathById(id)).complete, true, id);
    }
  });

  t.test("Höhere Stufe zählt mit: nur sicher, nur bei vollständig enthaltenem Stoff, ohne etwas zu speichern", ctx => {
    const { profile } = ctx.resetAppState();
    const status = (mode, level, extra) => sb.getLearningPathStepStatus(practice(mode, level, extra));
    const only = (...list) => {
      profile.levelStats = {};
      list.forEach(step => seedStep(profile, step));
    };
    only(practice("modulation", 4));
    assert.deepEqual([1, 2, 3].map(level => status("modulation", level)), ["done", "done", "done"]);
    assert.deepEqual(Object.keys(profile.levelStats), ["modulation:4"], "niedrigere Stufen bekommen keinen eigenen Stand");
    assert.equal(sb.getPracticeNodeStatus("modulation:1"), null, "„sitzt sicher“ gibt es nur für Geübtes");
    profile.levelStats = { "modulation:4": [19, 0x7FFFF, sb.getLevelStatsDay(), 2, 0, 0, 0, 0] };
    assert.equal(status("modulation", 1), null, "nur geübt reicht nicht");

    // Andere Frage oder anderer Stoff: „höher“ allein genügt nicht, auch wenn das Auffrischen es gelten lässt
    for (const [mode, high, low] of [
      ["notation-symbols", 2, 1], ["phrase-errors", 5, 1], ["rhythm-dictation", 6, 5], ["jazz-voicings", 2, 1],
      ["tab-ear", 4, 3], ["notation-chord-build", 3, 1], ["chord-inversions", 3, 2], ["modulation", 3, 2]
    ]) {
      only(practice(mode, high));
      assert.equal(sb.doesPracticeNodeCover(`${mode}:${high}`, `${mode}:${low}`), true);
      assert.equal(status(mode, low), null, `${mode} ${high} → ${low}`);
    }
    only(practice("solfege", 7));
    assert.equal(status("solfege", 4), "done");
    assert.equal(status("solfege", 5), null, "eine Oktave enthält nicht mehrere");
    assert.equal(status("solfege", 9), null, "Dur enthält Moll nicht");

    // Zusätze im Schlüssel: Position der Kadenz, Generalvorzeichen, Klopfen nach Noten
    only(practice("cadence", 2));
    assert.equal(status("cadence", 1), "done");
    assert.equal(status("cadence", 1, { options: { cadencePos: "random" } }), null);
    only(practice("cadence", 2, { options: { cadencePos: "random" } }));
    assert.equal(status("cadence", 2), "done");
    const easy = { options: { notationKeyMode: "easy" } };
    only(practice("notation-treble", 3));
    assert.equal(status("notation-treble", 2), "done");
    assert.equal(status("notation-treble", 2, easy), null);
    only(practice("notation-treble", 3, easy));
    assert.equal(status("notation-treble", 2), "done");
    only(practice("rhythm-tap", 3));
    assert.equal(status("rhythm-tap", 1), "done");
    assert.equal(status("rhythm-tap", 1, { options: { rhythmTapReadMode: true } }), null);
  });

  t.test("Höhere Stufe zählt mit: Die Tabelle passt zu Registry und Aufgabenmengen", ctx => {
    ctx.resetAppState();
    const table = getLex("LEARNING_PATH_INCLUDED_LEVELS");
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const chordPools = getLex("CHORD_LEVEL_POOLS");
    const inversions = getLex("CHORD_INVERSION_LEVELS");
    const typeInversions = getLex("CHORD_TYPE_INVERSION_LEVELS");
    const readChords = getLex("NOTATION_CHORD_LEVELS");
    const tap = getLex("RHYTHM_TAP_LEVELS");
    const staff = getLex("NOTATION_LEVELS");
    const pools = {
      "chord-arp-up": l => chordPools[l],
      "interval-chords": l => chordPools[l],
      "chord-inversions": l => inversions[l].chordKeys.map(k => `${inversions[l].voicing || ""}|${k}`),
      "chord-type-inversion": l => typeInversions[l].voicings.flatMap(v => typeInversions[l].choices.map(c => `${v}|${c}`)),
      "cadence": l => sb.getCadencePoolForLevel(l),
      "cadence-minor": l => sb.getCadencePoolForLevel(l, true),
      "cadence-endings": l => sb.getCadenceEndingPoolForLevel(l),
      "cadence-endings-minor": l => sb.getCadenceEndingPoolForLevel(l),
      "phrase-features": l => sb.phrasePool("phrase-features", l),
      "aural-pulse": l => sb.auralPool("aural-pulse", l),
      "rhythm-meter": l => getLex("RHYTHM_METER_LEVELS")[l],
      "rhythm-dictation": l => getLex("RHYTHM_DICTATION_LEVELS")[l],
      "rhythm-tap": l => tap[l].meters.flatMap(m => tap[l].cells.map(c => `${m}|${c}`)),
      "intonation": l => getLex("INTONATION_LEVELS")[l].intervals,
      "notation-chords": l => readChords[l].clefs.flatMap(c => readChords[l].qualities.map(q => `${c}|${q}`)),
      "notation-key-id": l => sb.getNotationTheoryPool("notation-key-id", l),
      "notation-scales": l => sb.getNotationTheoryPool("notation-scales", l),
      "notation-meter": l => sb.getNotationTheoryPool("notation-meter", l),
      "tab-read": l => sb.getTabReadPlaces(l).map(p => `${p.s}|${p.f}`)
    };
    for (const mode of ["interval-melodic", "interval-melodic-down", "interval-harmonic"]) pools[mode] = l => sb.getIntervalPoolForLevel(l);
    for (const mode of ["notation-treble", "notation-bass", "notation-alto", "notation-tenor", "notation-mixed"]) {
      pools[mode] = l => Array.from({ length: staff[l].maxStep - staff[l].minStep + 1 }, (_, i) => staff[l].minStep + i);
    }
    let compared = 0;
    for (const [mode, rows] of Object.entries(table)) {
      const levels = registry[mode]?.levels.map(Number);
      assert.ok(levels, `${mode} fehlt in der Registry`);
      for (const [high, lows] of Object.entries(rows)) {
        for (const low of lows) {
          assert.ok(levels.includes(Number(high)) && levels.includes(low) && Number(high) !== low, `${mode} ${high} → ${low}`);
          assert.equal(rows[low]?.includes(Number(high)) || false, false, `${mode}: ${high} und ${low} enthalten sich gegenseitig`);
          for (const deeper of rows[low] || []) assert.ok(lows.includes(deeper), `${mode} ${high} → ${low} → ${deeper} fehlt`);
          // Tabs lesen 4 → 1: andere Bünde, aber ohne die Saite zu kennen, lässt sich dort kein Ton benennen
          if (!pools[mode] || (mode === "tab-read" && low === 1)) continue;
          const pool = new Set(pools[mode](Number(high)));
          const missing = Array.from(pools[mode](low)).filter(item => !pool.has(item));
          assert.deepEqual(missing, [], `${mode} ${high} enthält nicht alles aus ${low}`);
          compared += 1;
        }
      }
    }
    assert.ok(compared > 100, `zu wenig verglichen (${compared})`);
  });

  t.test("Höhere Stufe zählt mit: „Lernpfad geschafft“ genau beim Abschluss, Anzeige „Erledigt“ statt „Sitzt sicher“", ctx => {
    const { profile } = ctx.resetAppState();
    const toasts = [];
    const { showAppToast } = sb;
    sb.showAppToast = text => toasts.push(text);
    try {
      const path = activePath([practice("modulation", 1)], [practice("modulation", 2, { optional: true })]);
      const getById = sb.getLearningPathById;
      sb.getLearningPathById = () => path;
      try {
        const run = level => {
          Object.assign(getLex("state").settings, sb.getLearningPathStepSettings(practice("modulation", level)));
          getLex("state").learningPathRun = { pathId: "test-path", stepKey: `modulation:${level}` };
          seedStep(profile, practice("modulation", level));
          sb.noteLearningPathNodeResult(`modulation:${level}`, false, true);
          return toasts.pop();
        };
        path.title = () => "Test";
        assert.match(run(2), /geschafft!/, "Der freiwillige Schritt enthält den letzten Pflichtschritt");
        assert.doesNotMatch(run(1), /Lernpfad/, "Der Pfad war schon fertig");
      } finally {
        sb.getLearningPathById = getById;
      }

      profile.levelStats = {};
      seedStep(profile, practice("solfege", 3));
      const dom = ctx.dom();
      sb.state = getLex("state");
      getLex("state").learningPathViewId = "choir-fit";
      sb.renderLearningPathDetailView();
      const html = dom.el("pathDetailContent").innerHTML;
      const row = key => html.split('data-lp-step="').find(part => part.startsWith(`${key}"`));
      assert.match(row("solfege:1"), /, Erledigt</);
      assert.match(row("solfege:3"), /, Sitzt sicher</);
      assert.match(html, /data-lp-marks="1"/);
    } finally {
      sb.showAppToast = showAppToast;
      getLex("state").learningPathRun = null;
    }
  });

  t.test("Fenster „So bekommst du Häkchen“: Zahlen aus der Wertung, nur Schritt-Arten des Pfads", ctx => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const show = pathId => {
      state.learningPathViewId = pathId;
      sb.renderPathMarks();
      return dom.el("pathMarksBody").innerHTML;
    };
    const days = sb.getPathMarksExampleDays();
    const results = Array.from(days).flatMap(day => Array.from(day));
    assert.equal(days.length, getLex("NODE_MASTERED_MIN_DAYS"));
    assert.equal(results.length, getLex("LEVEL_STATS_WINDOW"));
    assert.equal(results.filter(Boolean).length, getLex("NODE_MASTERED_MIN_FIRST_TRY"), "Das Beispiel erreicht das Häkchen gerade so");

    const html = show("theory-ear-1");
    assert.match(html, /<strong>20<\/strong>.*<strong>2<\/strong>.*<strong>17<\/strong>/s);
    assert.match(html, /solange 15 der letzten 20/);
    assert.match(html, /bestanden ab 80\u00a0%/);
    assert.match(html, /Wissensartikel/);
    assert.match(html, /Kurztest/);
    assert.doesNotMatch(show("entrance-ear"), /Wissensartikel/);
    state.settings.explorerMode = true;
    assert.doesNotMatch(show("theory-ear-1"), /Kurztest/);
  });

  // Kurztest (js/path-check.js): Ablauf ohne echte Aufgaben, jede Antwort meldet sich wie im Übe-Mix
  function runPathCheck(ctx, path, body) {
    const state = ctx.resetAppState();
    const stubs = {
      switchView: view => { state.currentView = view; }, playSequence: () => {}, getOpenModalName: () => null,
      getLearningPathById: () => path, openDailyRoundSummary: () => assert.fail("Der Kurztest hat eine eigene Ergebnisseite"),
      showAppToast: text => toasts.push(text)
    };
    const toasts = [];
    const originals = Object.fromEntries(Object.keys(stubs).map(name => [name, sb[name]]));
    Object.assign(sb, stubs);
    const answer = (...results) => results.forEach(isRight => {
      sb.notePracticeMixSolved({ type: state.settings.mode, practiceMixTask: true, hadWrongAttempt: !isRight });
      sb.beforePracticeMixExercise();
    });
    try {
      body({ state, toasts, answer, keys: () => Array.from(state.practiceMix.steps, step => step.nodeKey) });
    } finally {
      if (state.practiceMix) sb.endPracticeMix({ reason: "replaced" });
      state.pathCheckResult = null;
      Object.assign(sb, originals);
    }
  }
  const checkPath = (...stages) => ({ id: "test-path", title: () => "Test", stages: stages.map(list => ({ title: () => "Etappe", steps: list })) });
  const right = n => Array(n).fill(true);

  t.test("Kurztest: höhere Stufe zuerst, Bestandenes zählt im Pfad, der Rest wartet bis morgen", ctx => {
    const path = checkPath([practice("modulation", 1), practice("interval-melodic", 5), practice("modulation", 4), practice("solfege", 1, { optional: true }),
      { kind: "exam", category: "interval", preset: "interval_l2" }]);
    const status = level => sb.getLearningPathStepStatus(practice("modulation", level));
    runPathCheck(ctx, path, ({ state, answer, keys }) => {
      assert.equal(sb.startPathCheck("test-path", 0), true);
      assert.deepEqual(keys(), ["modulation:4", "modulation:1", "interval-melodic:5"]);
      assert.equal(sb.isPathCheckActive(), true);
      answer(true, false, ...right(3));
      assert.equal(status(4), null, "Noch fehlt eine Aufgabe");
      answer(true);
      assert.deepEqual(keys(), ["modulation:4", "interval-melodic:5"], "Stufe 4 enthält Stufe 1");
      assert.deepEqual([status(4), status(1)], ["done", "done"]);
      assert.equal(state.settings.mode, "interval-melodic");
      answer(false, true, false);
      assert.equal(state.practiceMix, null, "Beim zweiten Fehler ist die letzte Übung vorbei");
      assert.equal(state.currentView, "path-detail");
      assert.deepEqual(JSON.parse(JSON.stringify(state.pathCheckResult.results)), [
        { nodeKey: "modulation:4", firstTry: 5, tasks: 6, passed: true },
        { nodeKey: "modulation:1", passed: true },
        { nodeKey: "interval-melodic:5", firstTry: 1, tasks: 6, passed: false }
      ]);
      assert.deepEqual(Object.keys(state.profile.levelStats), [], "Testaufgaben zählen nicht als Üben");
      assert.equal(sb.getPracticeNodeStatus("modulation:4"), null);

      const today = sb.getLevelStatsDay();
      assert.equal(sb.getPathCheckState(path, 0).open.length, 0);
      assert.equal(sb.getPathCheckState(path, 0).tried.length, 1);
      assert.equal(sb.startPathCheck("test-path", 0), false);
      state.profile.pathChecks["interval-melodic:5"] = [today - 1, 0];
      assert.equal(sb.getPathCheckState(path, 0).open.length, 1, "Am nächsten Tag geht es wieder");
    });
  });

  t.test("Kurztest: vorzeitig verlassen zählt Fertiges, Überspringen ist ein Fehler", ctx => {
    const path = checkPath([practice("modulation", 2), practice("solfege", 1), practice("cadence", 1)]);
    runPathCheck(ctx, path, ({ state, answer, toasts }) => {
      const before = state.settings.mode;
      sb.startPathCheck("test-path", 0);
      answer(...right(6));
      sb.notePracticeMixSkipped({ type: "solfege", practiceMixTask: true });
      sb.notePracticeMixSkipped({ type: "solfege", practiceMixTask: true });
      sb.beforePracticeMixExercise();
      answer(true);
      sb.endPracticeMix({ reason: "left" });
      assert.match(toasts.pop(), /Kurztest beendet · 1 von 2 Übungen erledigt/);
      assert.deepEqual(Object.keys(state.profile.pathChecks).sort(), ["modulation:2", "solfege:1"]);
      assert.ok(!state.pathCheckResult);
      assert.equal(state.settings.mode, before);
      assert.equal(sb.getPathCheckState(path, 0).open.length, 1, "Die angefangene Übung bleibt testbar");
    });
  });

  t.test("Kurztest: Nach 20 geübten Aufgaben zählt wieder das Üben", ctx => {
    const { profile } = ctx.resetAppState();
    const done = () => sb.getLearningPathStepStatus(practice("modulation", 1)) === "done";
    const train = (count, isRight) => { for (let i = 0; i < count; i += 1) sb.recordPracticeNodeResult(isRight, "modulation:1"); };
    sb.savePathCheckResult("modulation:1", true);
    train(19, false);
    assert.equal(done(), true);
    train(1, false);
    assert.equal(done(), false);
    assert.deepEqual(Object.keys(profile.pathChecks), []);

    // Wer am selben Tag weiter fast alles trifft, behält den Haken, obwohl „sicher“ zwei Tage braucht
    profile.levelStats = {};
    sb.savePathCheckResult("modulation:1", true);
    train(40, true);
    assert.equal(sb.getPracticeNodeStatus("modulation:1"), "started");
    assert.equal(done(), true);
    train(6, false);
    assert.equal(done(), false);

    // Sicher geübt: Der Eintrag wird nicht mehr gebraucht
    profile.levelStats = { "modulation:1": [19, 0x7FFFF, sb.getLevelStatsDay() - 1, 1, 0, 0, 0, 0] };
    sb.savePathCheckResult("modulation:1", true);
    train(1, true);
    assert.equal(sb.getPracticeNodeStatus("modulation:1"), "mastered");
    assert.deepEqual(Object.keys(profile.pathChecks), []);
  });

  t.test("Kurztest: Anzahl der Aufgaben passt zu Antwortzahl und Länge", ctx => {
    ctx.resetAppState();
    const tasks = key => sb.getPathCheckRule(key).tasks;
    assert.deepEqual(["modulation:1", "modulation:4", "melody:do-fa:fixed:single:steady", "melody:full:fixed:single:dictation", "rhythm-dictation:3"].map(tasks), [8, 6, 6, 3, 3]);
    // Feste Liste gegen die Antwortauswahl der Stufen, soweit sie als Tabelle vorliegt
    const pools = {
      "chord-arp-up": l => getLex("CHORD_LEVEL_POOLS")[l].length,
      "cadence-endings": l => sb.getCadenceEndingPoolForLevel(l).length,
      "cadence-endings-minor": l => sb.getCadenceEndingPoolForLevel(l).length,
      "rhythm-meter": l => getLex("RHYTHM_METER_LEVELS")[l].length,
      "interval-melodic": l => sb.getIntervalPoolForLevel(l).length,
      "interval-harmonic": l => sb.getIntervalPoolForLevel(l).length
    };
    const { getLearningPathStepKey, getLearningPathSteps } = sb;
    for (const path of getLex("LEARNING_PATHS")) {
      for (const { step } of getLearningPathSteps(path)) {
        if (step.kind === "practice" && pools[step.mode]) {
          assert.equal(tasks(getLearningPathStepKey(step)), pools[step.mode](step.level) === 2 ? 8 : 6, getLearningPathStepKey(step));
        }
      }
    }
  });

  t.test("Kurztest: Kein Linktext steht auf einer Pfad-Seite doppelt, jeder nennt das Testen", ctx => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    sb.state = state;
    for (const lang of ["de", "en"]) {
      state.settings.language = lang;
      for (const path of getLex("LEARNING_PATHS")) {
        state.learningPathViewId = path.id;
        sb.renderLearningPathDetailView();
        const labels = [...dom.el("pathDetailContent").innerHTML.matchAll(/data-lp-check="\d+" aria-label="([^"]+) · /g)].map(m => m[1]);
        assert.ok(labels.length > 1, `${path.id}: Links vorhanden`);
        assert.equal(new Set(labels).size, labels.length, `${path.id} (${lang}): ${labels.join(" | ")}`);
        labels.forEach(label => assert.match(label, /test/i, label));
      }
    }
  });

  t.test("Kurztest: Link je offener Etappe, Hinweis nach dem Test, Ergebnis auf der Pfad-Seite, nichts im Entdecker-Modus", ctx => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    sb.state = state;
    const render = () => { sb.renderLearningPathDetailView(); return dom.el("pathDetailContent").innerHTML; };
    state.learningPathViewId = "choir-fit";
    const path = sb.getLearningPathById("choir-fit");
    const first = path.stages[0].steps.filter(step => step.kind === "practice" && !step.optional).map(sb.getLearningPathStepKey);
    assert.match(render(), /data-lp-check="0" aria-label="Kannst du das schon\? Kurz testen · Etappe 1"/);
    first.forEach(key => sb.savePathCheckResult(key, false));
    assert.doesNotMatch(render(), /data-lp-check="0"/);
    assert.match(render(), /Heute schon getestet/);
    first.forEach(key => sb.savePathCheckResult(key, true));
    assert.doesNotMatch(render(), /Heute schon getestet/);

    state.pathCheckResult = { pathId: "choir-fit", stageIdx: 0, results: [{ nodeKey: first[0], firstTry: 6, tasks: 6, passed: true }, { nodeKey: first[1], passed: true }] };
    const html = render();
    assert.match(html, /2 von 2 Übungen erledigt/);
    assert.match(html, /6 von 6/);
    assert.match(html, /Zurück zum Lernpfad/);
    state.learningPathViewId = "songs-by-ear";
    assert.doesNotMatch(render(), /Dein Ergebnis/, "Ergebnis nur auf der Seite des getesteten Pfads");
    state.pathCheckResult = null;

    const { isExplorerModeEnabled } = sb;
    sb.isExplorerModeEnabled = () => true;
    try { assert.doesNotMatch(render(), /data-lp-check=|Kurztest/); } finally { sb.isExplorerModeEnabled = isExplorerModeEnabled; }
  });

  t.test("Kurztest: Profilfeld bereinigt, zwischen Tabs vereint und mit der Stufe zurückgesetzt", ctx => {
    const { profile } = ctx.resetAppState();
    const plain = value => JSON.parse(JSON.stringify(value));
    assert.deepEqual(plain(sb.sanitizePathChecks({ "solfege:1": [20500, 20], "solfege:2": [20500, 21], "<x>": [20500, 1], "solfege:3": [20500], "solfege:4": [0, 5], "solfege:5": [20501, 0] })),
      { "solfege:5": [20501, 0], "solfege:1": [20500, 20] });
    assert.deepEqual(plain(sb.sanitizePathChecks([])), {});
    const merged = sb.mergeExternalProfileChanges(
      { ...plain(profile), pathChecks: { "solfege:1": [20500, 0], "solfege:2": [20502, 9] } },
      { ...plain(profile), pathChecks: { "solfege:1": [20500, 20], "solfege:2": [20501, 20], "solfege:3": [20500, 20] } });
    assert.deepEqual(plain(merged.pathChecks), { "solfege:1": [20500, 20], "solfege:2": [20502, 9], "solfege:3": [20500, 20] });

    seedStep(profile, practice("modulation", 1));
    profile.pathChecks = { "modulation:1": [20500, 20], "modulation:2": [20500, 20] };
    const reset = sb.resetExerciseProgressKeys(["modulation:1"]);
    assert.deepEqual(Object.keys(profile.pathChecks), ["modulation:2"]);
    assert.equal(reset.undo().ok, true);
    assert.deepEqual(Object.keys(profile.pathChecks).sort(), ["modulation:1", "modulation:2"]);
  });

  t.test("Erstes Instrumentenjahr: Bassschlüssel samt Prüfung nur für Klavier und Bass Pflicht", ctx => {
    const state = ctx.resetAppState();
    const { profile } = state;
    const path = sb.getLearningPathById("first-year");
    const bassClef = "notation-bass:1";
    const exam = "exam:notation:notation_l1";
    const optionalKeys = () => Array.from(sb.getLearningPathProgress(path).entries)
      .filter(entry => entry.optional).map(entry => sb.getLearningPathStepKey(entry.step));
    const play = (...instruments) => { profile.instruments = instruments; };

    for (const played of [["Klavier"], ["Bass"], ["Gitarre", "Klavier"]]) {
      play(...played);
      assert.deepEqual(optionalKeys(), ["chord-arp-up:1"], played.join());
    }
    for (const played of [["Streicher"], ["Bläser", "Gesang"], []]) {
      play(...played);
      assert.deepEqual(optionalKeys(), [bassClef, "chord-arp-up:1", exam], played.join() || "ohne Instrument");
    }

    // Geige: ohne Bassschlüssel fertig, wer ihn trotzdem übt, bekommt nicht noch einmal „Lernpfad geschafft“
    play("Streicher");
    for (const step of steps(path.id)) {
      if (![bassClef, exam].includes(sb.getLearningPathStepKey(step)) && !step.optional) seedStep(profile, step);
    }
    assert.equal(sb.getLearningPathProgress(path).complete, true);
    const toasts = [];
    sb.switchView = () => {};
    sb.showAppToast = text => { toasts.push(text); };
    assert.equal(sb.launchLearningPathStep(path.id, bassClef), true);
    assert.match(sb.getLearningPathHeaderText(), /Etappe 1 • Optional$/);
    seedStep(profile, practice("notation-bass", 1));
    sb.noteLearningPathNodeResult(bassClef, false, true);
    assert.deepEqual(toasts, ["Schritt geschafft – sitzt sicher."]);

    // Kommt das Klavier dazu, gehört die Prüfung wieder zur Pflicht
    play("Streicher", "Klavier");
    assert.equal(sb.getLearningPathStepKey(sb.getLearningPathProgress(path).next.step), exam);
    seedStep(profile, { kind: "exam", category: "notation", preset: "notation_l1" });
    assert.equal(sb.getLearningPathProgress(path).complete, true);
  });

  t.test("Pflichtprüfungen fragen nur, was im Pfad für dieselben Instrumente Pflicht ist", ctx => {
    const { profile } = ctx.resetAppState();
    const options = Array.from(getLex("PROFILE_INSTRUMENT_OPTIONS"));
    for (const path of getLex("LEARNING_PATHS")) {
      for (const step of steps(path.id)) {
        if (step.requiredFor) assert.ok(step.requiredFor.every(name => options.includes(name)), sb.getLearningPathStepKey(step));
        assert.ok(!(step.requiredFor && step.optional), "entweder optional oder requiredFor");
      }
      for (const instrument of options) {
        profile.instruments = [instrument];
        const { entries } = sb.getLearningPathProgress(path);
        for (const { step } of entries.filter(entry => !entry.optional && entry.step.kind === "exam")) {
          const preset = getLex("EXAM_CATEGORY_LEVELS")[step.category].presets.find(item => item.id === step.preset);
          for (const mode of preset.modes || []) {
            const practiced = entries.filter(entry => entry.step.mode === mode);
            assert.ok(!practiced.length || practiced.some(entry => !entry.optional), `${path.id} · ${instrument}: ${step.preset} fragt ${mode}`);
          }
        }
      }
    }
  });

  t.test("Hochschul-Gehörbildung: beginnt mit Hören, Melodiediktat ist Pflicht, fertige Pfade bleiben fertig", ctx => {
    const state = ctx.resetAppState();
    const { profile } = state;
    const path = sb.getLearningPathById("entrance-ear");
    const dictation = "notation-melody-dictation:4";
    const entryOf = progress => progress.entries.find(e => sb.getLearningPathStepKey(e.step) === dictation);
    const firstRead = steps(path.id).findIndex(step => /^notation-(alto|tenor|treble|bass)$/.test(step.mode));
    assert.ok(firstRead > steps(path.id).findIndex(step => step.mode === "melody"), "Schlüssel kommen erst nach dem Hören");

    assert.equal(entryOf(sb.getLearningPathProgress(path)).optional, false);

    // Alles Übrige war schon geschafft: Der Pfad bleibt fertig, das Diktat ist ein Angebot
    seedPath(profile, path.id, dictation);
    const finished = sb.getLearningPathProgress(path);
    assert.equal(finished.complete, true);
    assert.equal(finished.pct, 100);
    assert.equal(finished.total, 40);
    assert.equal(entryOf(finished).optional, true);
    const completed = sb.countCompletedLearningPaths();
    assert.ok(completed >= 1);

    // Wer es nachholt, bleibt bei 100 Prozent, der Schritt zählt dann als Pflicht
    seedStep(profile, practice("notation-melody-dictation", 4));
    const caughtUp = sb.getLearningPathProgress(path);
    assert.deepEqual([caughtUp.done, caughtUp.total, caughtUp.complete], [41, 41, true]);
    assert.equal(sb.countCompletedLearningPaths(), completed);

    // Mitten im Pfad ist es ein gewöhnlicher Pflichtschritt
    delete profile.levelStats[dictation];
    delete profile.levelStats["modulation:4"];
    const open = sb.getLearningPathProgress(path);
    assert.equal(entryOf(open).optional, false);
    assert.deepEqual([open.done, open.total, open.complete], [39, 41, false]);
    assert.equal(sb.getLearningPathStepKey(open.next.step), dictation);

    // Kopfzeile während der Übung zählt genauso
    sb.switchView = () => {};
    assert.equal(sb.launchLearningPathStep(path.id, dictation), true);
    assert.match(sb.getLearningPathHeaderText(), /Etappe 3 • 6\/7$/);
    seedStep(profile, practice("modulation", 4));
    assert.match(sb.getLearningPathHeaderText(), /Etappe 3 • Optional$/);
  });

  t.test("Pfad-Schritte sagen, was die Stufe übt", ctx => {
    ctx.resetAppState();
    const bare = [];
    for (const path of getLex("LEARNING_PATHS")) {
      for (const step of steps(path.id).filter(s => s.kind === "practice")) {
        const sub = sb.getLearningPathStepSub(step);
        if (/^Stufe \d+$/.test(sub)) bare.push(`${path.id}: ${sb.getLearningPathStepKey(step)}`);
      }
    }
    assert.deepEqual(bare, []);
    assert.equal(sb.getLearningPathStepSub(practice("cadence", 4)), "Stufe 4 (Jazz & Tritonus)");
    assert.equal(sb.getLearningPathStepSub(practice("rhythm-groove", 1)), "Stufe 1 (Groove-Stile)");
    assert.equal(sb.getLearningPathStepSub(practice("sing-degree", 1)), "Stufe 1 (Do, Mi, Sol)");
  });

  // ---------- Überführte Bestandstests (ehemals scripts/run-tests.js) ----------
  const { fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  const runTest = (name, fn) => t.test(name, { isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { isolate: false, realTime: true }, fn);
  t.suite("learning-paths");
  runTest("Lernpfade: Verweise gültig, Fortschritt abgeleitet, Schritt-Start passt zum Stufen-Schlüssel", () => {
    const paths = getLex("LEARNING_PATHS");
    const reg = getLex("EXERCISE_MODE_REGISTRY");
    const keyRe = getLex("LEVEL_STATS_KEY_RE");
    const articleIds = new Set(sb.getLocalizedKnowledgeArticles().map(a => a.id));
    assert.ok(paths.length >= 3, "Mindestens drei Lernpfade erwartet");
    const pathIds = new Set();
    for (const path of paths) {
      assert.ok(/^[a-z0-9-]{2,40}$/.test(path.id), `Ungültige Pfad-ID ${path.id}`);
      assert.ok(!pathIds.has(path.id), `Doppelte Pfad-ID ${path.id}`);
      pathIds.add(path.id);
      assert.ok(["sage", "peach", "lilac"].includes(path.accent), `Akzent fehlt: ${path.id}`);
      assert.ok(typeof path.title() === "string" && path.title().length > 0);
      assert.ok(typeof path.desc() === "string" && path.desc().length > 0);
      const stepKeys = new Set();
      for (const { step } of sb.getLearningPathSteps(path)) {
        const key = sb.getLearningPathStepKey(step);
        assert.ok(key, `Schritt ohne Schlüssel in ${path.id}: ${JSON.stringify(step)}`);
        assert.ok(!stepKeys.has(key), `Doppelter Schritt ${key} in ${path.id}`);
        stepKeys.add(key);
        if (step.kind === "practice") {
          const spec = reg[step.mode];
          assert.ok(spec, `Unbekannter Modus ${step.mode} in ${path.id}`);
          assert.ok(spec.levels.includes(step.level), `Ungültige Stufe ${step.mode}:${step.level} in ${path.id}`);
          assert.ok(keyRe.test(key), `Stufen-Schlüssel ${key} passt nicht zu levelStats`);
          // Optionen: nur erlaubte Schlüssel, und jede Angabe muss die Bereinigung überstehen (kein stiller Verlust)
          if (step.options !== undefined) {
            const allowedOpts = getLex("LEARNING_PATH_STEP_OPTION_KEYS");
            const cfg = sb.getLearningPathStepConfig(step);
            for (const [optKey, optVal] of Object.entries(step.options)) {
              assert.ok(allowedOpts.includes(optKey), `Unbekannte Schritt-Option ${optKey} in ${path.id}`);
              assert.equal(cfg[optKey], optVal, `Schritt-Option ${optKey}=${optVal} in ${path.id} wird verworfen`);
            }
          }
        } else if (step.kind === "exam") {
          assert.ok(sb.getExamPresetById(step.category, step.preset), `Unbekannte Prüfung ${step.category}/${step.preset}`);
        } else if (step.kind === "article") {
          assert.ok(articleIds.has(step.id), `Unbekannter Artikel ${step.id} in ${path.id}`);
        } else {
          assert.fail(`Unbekannte Schritt-Art ${step.kind}`);
        }
      }
    }

    // Profil-Feld: nur Format, Standard leer
    const plain = (o) => JSON.parse(JSON.stringify(o));
    assert.deepEqual(plain(sb.sanitizeLearningPathState(null)), { activeId: "", startedDay: 0 });
    assert.deepEqual(plain(sb.sanitizeLearningPathState({ activeId: "choir-fit", startedDay: 20500 })), { activeId: "choir-fit", startedDay: 20500 });
    assert.deepEqual(plain(sb.sanitizeLearningPathState({ activeId: "<x>", startedDay: 5 })), { activeId: "", startedDay: 0 });
    assert.deepEqual(plain(sb.sanitizeUserProfile({ learningPath: { activeId: "songs-by-ear", startedDay: 3 } }).learningPath), { activeId: "songs-by-ear", startedDay: 3 });

    const profileBackup = JSON.parse(JSON.stringify(appState.profile));
    const settingsBackup = { ...appState.settings };
    const origSwitchView = sb.switchView;
    const origToast = sb.showAppToast;
    const origSave = sb.saveUserProfile;
    const toasts = [];
    sb.switchView = (v) => { appState.currentView = v; };
    sb.showAppToast = (msg, variant, ms, opts) => { toasts.push({ msg, opts }); };
    sb.saveUserProfile = () => {};
    try {
      const path = sb.getLearningPathById("choir-fit");
      appState.profile.levelStats = {};
      appState.profile.examHistory = [];
      appState.profile.examRefresh = {};
      appState.profile.achievements.stats.knowledgeSeen = [];
      let prog = sb.getLearningPathProgress(path);
      assert.equal(prog.done, 0);
      assert.equal(prog.stageIdx, 0);
      assert.equal(sb.getLearningPathStepKey(prog.next.step), "solfege:1");

      // Übung „sicher“, Artikel gelesen, Prüfung bestanden → erledigt
      appState.profile.levelStats["solfege:1"] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
      appState.profile.levelStats["solfege:2"] = [4, 0xF, 20500, 1, 0, 0, 0, 0];
      appState.profile.achievements.stats.knowledgeSeen = ["article:art-functional"];
      appState.profile.examHistory = [{ categoryKey: "interval", levelId: "interval_l2", percent: 85 }];
      const steps = sb.getLearningPathSteps(path);
      assert.equal(sb.getLearningPathStepStatus(steps[0].step), "done");
      assert.equal(sb.getLearningPathStepStatus(steps[1].step), "started");
      assert.equal(sb.getLearningPathStepStatus(steps[2].step), "done");
      assert.equal(sb.getLearningPathStepStatus(steps.find(e => e.step.kind === "exam").step), "done");
      prog = sb.getLearningPathProgress(path);
      assert.equal(prog.done, 3);
      assert.equal(sb.getLearningPathStepKey(prog.next.step), "solfege:2");

      // Schritt starten: Einstellungen ergeben genau den Stufen-Schlüssel des Schritts
      for (const p of paths) {
        for (const { step } of sb.getLearningPathSteps(p)) {
          if (step.kind !== "practice") continue;
          const key = sb.getLearningPathStepKey(step);
          assert.equal(sb.launchLearningPathStep(p.id, key), true, `Start fehlgeschlagen: ${key}`);
          assert.equal(sb.getPracticeNodeKeyFromSettings(), key, `Start von ${key} stellt eine andere Stufe ein`);
          assert.equal(appState.exerciseReturnView, "path-detail");
        }
      }

      // Aktiver Pfad + Kopfzeile + Toast beim Sicher-Werden
      sb.setActiveLearningPathId("choir-fit");
      assert.equal(sb.getActiveLearningPath().id, "choir-fit");
      sb.launchLearningPathStep("choir-fit", "solfege:2");
      assert.ok(sb.getLearningPathHeaderText().includes("1"), "Kopfzeile nennt Etappe");
      sb.noteLearningPathNodeResult("solfege:2", false, true);
      assert.equal(toasts.length, 1);
      assert.ok(toasts[0].opts && typeof toasts[0].opts.onAction === "function", "Toast bietet „Weiter“");
      sb.noteLearningPathNodeResult("solfege:2", true, true);
      assert.equal(toasts.length, 1, "Bereits sichere Stufe meldet nichts");
      sb.clearLearningPathRun();
      assert.equal(sb.getLearningPathHeaderText(), "");
    } finally {
      sb.switchView = origSwitchView;
      sb.showAppToast = origToast;
      sb.saveUserProfile = origSave;
      sb.clearLearningPathRun();
      appState.profile = profileBackup;
      Object.assign(appState.settings, settingsBackup);
    }
  });

  runTest("Hörvergleich-Übergang: Einstieg in Songs nach Gehör bleibt außerhalb von Schritten, Zählern und Meilensteinen", () => {
    const profileBackup = appState.profile;
    try {
      appState.profile = sb.createDefaultProfile();
      const pathObj = sb.getLearningPathById("songs-by-ear");
      assert.ok(pathObj);
      const before = JSON.stringify(sb.getLearningPathProgress(pathObj));
      const allSteps = pathObj.stages.flatMap(st => st.steps || []);
      assert.ok(allSteps.every(s => !String(s.mode || "").includes("hearing")));

      // Gespeicherter Hörvergleich verändert weder Fortschritt noch Pflicht-/Optionalzähler
      const today = sb.getLocalCalendarDayIndex();
      const base = { planVersion: 1, variant: "A", day: today - 10, order: [0,1,2,3,4,5,6,7,8,9,10,11], answers: Array(12).fill("major") };
      const follow = { planVersion: 1, variant: "B", day: today, order: [11,10,9,8,7,6,5,4,3,2,1,0], answers: Array(12).fill("minor") };
      appState.profile.hearingComparisons = { majorMinor: { baseline: base, followUp: follow } };
      assert.equal(JSON.stringify(sb.getLearningPathProgress(pathObj)), before);
      assert.deepEqual(Object.keys(appState.profile.achievements.unlocked || {}), []);

      // HTML-Einstieg spiegelt denselben Zustand wie getHearingComparisonEntryState()
      const html = sb.buildLearningPathHearingComparisonHtml();
      assert.ok(html.includes(sb.getHearingComparisonEntryState().prompt));

      // Zweites Thema (Kleine und große Terz) in theory-ear-1 bleibt ebenfalls außerhalb von Schritten & Fortschritt
      const d1 = sb.getLearningPathById("theory-ear-1");
      assert.ok(d1);
      const d1Before = JSON.stringify(sb.getLearningPathProgress(d1));
      appState.profile.hearingComparisons.minorMajorThird = {
        baseline: { planVersion: 1, variant: "A", day: today - 10, order: [0,1,2,3,4,5,6,7,8,9,10,11], answers: Array(12).fill("minor3") },
        followUp: { planVersion: 1, variant: "B", day: today, order: [11,10,9,8,7,6,5,4,3,2,1,0], answers: Array(12).fill("major3") }
      };
      assert.equal(JSON.stringify(sb.getLearningPathProgress(d1)), d1Before);
      const thirdsHtml = sb.buildLearningPathHearingComparisonHtml("minorMajorThird");
      assert.ok(thirdsHtml.includes(sb.getHearingComparisonEntryState(undefined, undefined, "minorMajorThird").prompt));
    } finally {
      appState.profile = profileBackup;
    }
  });

  runTest("Übungsfortschritt zurücksetzen: sicherer Pfadschritt wird offen und nach Rückgängig wieder sicher; Prüfungen & Meilensteine bleiben", () => {
    const profileBackup = appState.profile;
    try {
      appState.profile = sb.createDefaultProfile();
      const pathObj = sb.getLearningPathById("choir-fit");
      assert.ok(pathObj);
      const steps = sb.getLearningPathSteps(pathObj);
      const practiceStep = steps.find(e => e.step.kind === "practice" && sb.getLearningPathStepKey(e.step) === "solfege:1")?.step;
      const examStep = steps.find(e => e.step.kind === "exam")?.step;
      assert.ok(practiceStep && examStep);

      const today = sb.getLevelStatsDay();
      appState.profile.levelStats["solfege:1"] = [30, 0xFFFFF, today, 3, 1, 0, today + 14, 0];
      appState.profile.examHistory = [{ categoryKey: "interval", levelId: "interval_l2", percent: 85 }];
      appState.profile.achievements.unlocked = { "path-stage-1": { ts: 1 } };

      assert.equal(sb.getLearningPathStepStatus(practiceStep), "done");
      assert.equal(sb.getLearningPathStepStatus(examStep), "done");

      const res = sb.resetExerciseProgressKeys(["solfege:1"]);
      assert.equal(res.ok, true);
      assert.equal(sb.getLearningPathStepStatus(practiceStep), null, "zurückgesetzter Übungsschritt ist im Lernpfad wieder offen");
      assert.equal(sb.getLearningPathStepStatus(examStep), "done", "bestandene Prüfung bleibt erhalten");
      assert.ok(appState.profile.achievements.unlocked["path-stage-1"], "Meilensteine bleiben erhalten");

      const undone = res.undo();
      assert.equal(undone.ok, true);
      assert.equal(sb.getLearningPathStepStatus(practiceStep), "done", "nach Rückgängig ist der Schritt wieder sicher");
      assert.equal(sb.getLearningPathStepStatus(examStep), "done");
      assert.ok(appState.profile.achievements.unlocked["path-stage-1"]);
    } finally {
      appState.profile = profileBackup;
    }
  });
};
