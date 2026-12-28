/**
 * Freiwillige Übungsstatistik (js/practice-stats.js): ohne Zustimmung wird nichts davon gespeichert, der Lernfortschritt
 * bleibt, und weder Import noch Wiederherstellung schaltet die Aufzeichnung ein.
 */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, ROOT } = t;
  const KEY = "lauschebaer_practice_stats_v1";
  const FIELDS = getLex("PRACTICE_STATS_FIELDS");
  const plain = value => JSON.parse(JSON.stringify(value));
  const stats = () => getLex("state").profile.achievements.stats;
  const optional = (profile = getLex("state").profile) => plain(Object.fromEntries(FIELDS.map(f => [f, profile.achievements.stats[f]])));
  const EMPTY = optional({ achievements: sb.createDefaultAchievementsData() });
  const stored = () => JSON.parse(sb.localStorage.getItem("lauschebaer_profile_v1"));

  /** Profil, wie es vor der Wahlmöglichkeit entstanden ist */
  function seedOldStats(profile) {
    Object.assign(profile.achievements.stats, {
      practiceDays: ["2026-03-16", "2026-03-17"],
      practiceDayCounts: { "2026-03-16": 12, "2026-03-17": 30 },
      practiceDayLog: { "2026-03-17": { modes: { solfege: [30, 25] }, dailyRound: true } },
      practiceDaySeconds: { "2026-03-17": 1200 },
      bestPracticeDaySeconds: 1200,
      solvedCount: 480,
      dailyRoundsCompleted: 9,
      cleanMelodiesSolved: 44,
      maxSessionStreak: 73
    });
    profile.achievements.unlocked = { "days-3": 1700000000000, "solved-250": 1700000000000 };
    profile.levelStats = { "solfege:1": [300, (1 << 20) - 1, sb.getLevelStatsDay() - 3, 12, 1, 0, sb.getLevelStatsDay() + 11, 0] };
    profile.weeklyGoalDays = 3;
  }

  /** Eine Sitzung über alle Wege, die früher Statistik schrieben */
  function practise(ctx, solved = 25) {
    const state = getLex("state");
    state.settings.mode = "solfege";
    state.settings.solfegeDifficulty = 1;
    state.currentView = "exercise";
    sb.notePracticeTimeActivity(ctx.clock.now());
    for (let i = 0; i < solved; i++) {
      ctx.clock.advance(20000);
      sb.notePracticeTimeActivity(ctx.clock.now());
      sb.recordExerciseStreakSuccess({ type: "solfege", targetItem: {} });
    }
    sb.endPracticeTimePhase(ctx.clock.now());
    sb.recordAchievementEvent({ type: "exam-completed", categoryKey: "solfege", levelId: "x", percent: 90, questionCount: 10 });
    sb.recordAchievementEvent({ type: "warmup-finished" });
    sb.recordAchievementEvent({ type: "listening-session", seconds: 180 });
    sb.recordAchievementEvent({ type: "practice-time", seconds: 600 });
    sb.recordDailyRoundCompletion({ plan: { blocks: [{ kind: "refresh" }] } });
  }

  t.suite("practice-stats");

  t.test("Neuinstallation: aus, ohne Entscheidung, und eine ganze Übungssitzung schreibt nichts davon", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    assert.equal(sb.getPracticeStatsChoice(), null);
    assert.equal(sb.isPracticeStatsEnabled(), false);
    practise(ctx);
    sb.saveUserProfile(state.profile);
    assert.deepEqual(optional(), EMPTY);
    assert.deepEqual(optional(stored()), EMPTY, "auch nicht im Speicher");

    // Lernfortschritt läuft weiter
    const rec = state.profile.levelStats["solfege:1"];
    assert.equal(rec[0], 25);
    assert.equal(rec[2], sb.getLevelStatsDay());
    assert.equal(stats().lastDailyRoundDay, sb.getLocalDateKey(ctx.clock.now()));
    assert.ok(stats().lastDailyRoundRefreshDay);
    assert.ok(state.profile.achievements.unlocked["first-sound"], "erster Klang ohne Aufgabenzähler");
    assert.ok(state.profile.achievements.unlocked["streak-5"] || stats().maxSessionStreak === 20);
  });

  t.test("Lernfortschritt ohne Statistik: sicher am zweiten Tag, Auffrischung geplant, danach zählt keine Stufe endlos", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    practise(ctx, 12);
    ctx.clock.advance(86400000);
    practise(ctx, 12);
    const rec = state.profile.levelStats["solfege:1"];
    assert.equal(rec[4], 1, "sicher");
    assert.ok(rec[6] > sb.getLevelStatsDay(), "Auffrischung geplant");
    for (let day = 0; day < 5; day++) {
      ctx.clock.advance(86400000);
      practise(ctx, 40);
    }
    assert.equal(state.profile.levelStats["solfege:1"][0], getLex("LEVEL_STATS_COUNT_GOAL"));
    assert.equal(state.profile.levelStats["solfege:1"][3], getLex("NODE_MASTERED_MIN_DAYS"));
    assert.ok(sb.buildDailyRoundPlan(12).blocks.length > 0, "Tagesrunde plant weiter");
    // Schwächen und Verwechslungen
    sb.noteSessionReviewAnswer({ reviewScope: "solfege", reviewKey: "3" }, false, "4");
    assert.ok(Object.keys(state.profile.reviewWeights).length + Object.keys(state.profile.reviewConfusions).length > 0);
  });

  t.test("Zählergrenzen passen zu Meilensteinen, Häkchen und vertrauten Intervallen", { tier: "fast" }, () => {
    const catalog = getLex("ACHIEVEMENTS_CATALOG");
    const levels = { all: [], areas: new Set() };
    for (const [field, goal] of Object.entries(getLex("SKILL_COUNTER_GOALS"))) {
      const items = catalog.filter(item => {
        if (item.needsStats) return false;
        const base = sb.createDefaultAchievementsData().stats;
        const value = s => { try { return item.getValue(s, levels); } catch (_) { return 0; } };
        return value({ ...base, [field]: 1e6 }) > value(base);
      });
      assert.ok(items.length, field);
      assert.equal(Math.max(...items.map(item => item.target)), goal, field);
    }
    const largestPool = Math.max(...Array.from({ length: 13 }, (_, i) => (sb.getIntervalPoolForLevel(i + 1) || []).length));
    assert.ok(getLex("LEVEL_STATS_COUNT_GOAL") >= getLex("INTERVAL_FAMILIAR_COUNT") * largestPool, `${largestPool} Intervalle`);
    assert.ok(getLex("LEVEL_STATS_COUNT_GOAL") >= getLex("LEVEL_STATS_WINDOW"));
    // Jeder Meilenstein, der die Statistik liest, ist gekennzeichnet
    const full = sb.createDefaultAchievementsData().stats;
    Object.assign(full, { practiceDays: Array.from({ length: 99 }, (_, i) => `d${i}`), bestPracticeDaySeconds: 86400, solvedCount: 1e6 });
    catalog.forEach(item => {
      let reads = false;
      try { reads = item.getValue(full, levels) > item.getValue(sb.createDefaultAchievementsData().stats, levels); } catch (_) {}
      if (item.id !== "first-sound") assert.equal(Boolean(item.needsStats), reads, item.id);
    });
    assert.ok(catalog.filter(item => !item.retired && !item.needsStats).length >= 32, "Alle Bonus-Themes bleiben erreichbar");
  });

  t.test("Bestandsprofil: ohne Entscheidung aus, alte Daten bleiben unverändert, ein Hinweis bis zur Antwort", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    sb.renderPracticeStatsNotice();
    assert.ok(dom.el("homePracticeStatsNotice").classList.contains("hidden"), "ohne gespeichertes Profil kein Hinweis");
    dom.el("welcomeOnboarding").classList.add("hidden");
    state.settings.onboardingDone = true;
    seedOldStats(state.profile);
    sb.saveUserProfile(state.profile);
    state.profile = sb.loadUserProfile();
    const before = optional();
    practise(ctx);
    sb.syncRetroactiveAchievements({ save: true });
    assert.deepEqual(optional(), before);
    assert.equal(stats().maxSessionStreak, 73, "höhere alte Stände werden nicht still gekürzt");
    assert.equal(state.profile.levelStats["solfege:1"][0], 300);

    sb.renderPracticeStatsNotice();
    assert.equal(dom.el("homePracticeStatsNotice").classList.contains("hidden"), false);
    assert.equal(dom.el("homePracticeStatsNoticeKept").classList.contains("hidden"), false);
    sb.answerPracticeStatsNotice(false);
    assert.equal(sb.getPracticeStatsChoice(), "off");
    sb.renderPracticeStatsNotice();
    assert.ok(dom.el("homePracticeStatsNotice").classList.contains("hidden"), "nach der Antwort nie wieder");
    assert.deepEqual(optional(), before, "Ablehnen löscht nichts");
  });

  t.test("Ein- und Ausschalten: gilt sofort, Pausenzeit wird nie nachgetragen", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    assert.equal(sb.setPracticeStatsEnabled(true), true);
    const firstDay = sb.getLocalDateKey(ctx.clock.now());
    practise(ctx, 5);
    assert.deepEqual(plain(stats().practiceDays), [firstDay]);
    assert.equal(stats().solvedCount, 5);
    assert.equal(stats().dailyRoundsCompleted, 1);
    assert.ok(stats().practiceDaySeconds[firstDay] > 0);

    // Angefangene Übezeit endet mit dem Ausschalten
    state.currentView = "exercise";
    sb.notePracticeTimeActivity(ctx.clock.now());
    ctx.clock.advance(20000);
    sb.notePracticeTimeActivity(ctx.clock.now(), { deferFlush: true });
    sb.setPracticeStatsEnabled(false);
    const frozen = optional();
    sb.endPracticeTimePhase(ctx.clock.now());
    ctx.clock.advance(2 * 86400000);
    practise(ctx, 8);
    state.profile.examHistory = [{ id: "e1", completedAt: ctx.clock.now(), percent: 90, correctCount: 9, totalQuestions: 10, categoryKey: "interval" }];
    assert.deepEqual(optional(), frozen);

    // Wieder ein: Weder Prüfungen noch Lernfortschritt füllen die Lücke
    ctx.clock.advance(86400000);
    sb.setPracticeStatsEnabled(true);
    sb.syncRetroactiveAchievements({ save: true });
    assert.deepEqual(optional(), frozen);
    practise(ctx, 1);
    assert.deepEqual(plain(stats().practiceDays), [firstDay, sb.getLocalDateKey(ctx.clock.now())]);
    assert.equal(stats().solvedCount, 6);
  });

  t.test("Löschen: nur die Statistik verschwindet, „Rückgängig“ holt sie zurück, aber nie in ein anderes Profil", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    let undo = null;
    const original = sb.showUndoToast;
    sb.showUndoToast = (_msg, onUndo) => { undo = onUndo; };
    try {
      assert.equal(sb.deletePracticeStats(), false, "ohne Daten nichts zu tun");
      seedOldStats(state.profile);
      state.profile.examHistory = [{ id: "e1", completedAt: 1700000000000, percent: 90 }];
      sb.localStorage.setItem("lauschebaer_profile_rescue_v1", JSON.stringify(state.profile));
      const before = plain(state.profile);
      assert.equal(sb.deletePracticeStats(), true);
      assert.deepEqual(optional(), EMPTY);
      assert.deepEqual(optional(stored()), EMPTY);
      assert.deepEqual(optional(JSON.parse(sb.localStorage.getItem("lauschebaer_profile_rescue_v1"))), EMPTY, "auch aus der Profil-Kopie");
      assert.deepEqual(plain(state.profile.achievements.unlocked), before.achievements.unlocked, "Meilensteine bleiben");
      assert.deepEqual(plain(state.profile.examHistory), before.examHistory);
      assert.equal(state.profile.weeklyGoalDays, 3);
      const rec = state.profile.levelStats["solfege:1"];
      assert.deepEqual([rec[1], rec[2], rec[4], rec[5], rec[6]], [1, 2, 4, 5, 6].map(i => before.levelStats["solfege:1"][i]), "Stufe bleibt sicher");
      assert.deepEqual([rec[0], rec[3], stats().maxSessionStreak], [getLex("LEVEL_STATS_COUNT_GOAL"), 2, 20], "Mengen auf das Nötige gekürzt");

      undo();
      assert.deepEqual(optional(), optional(before));
      assert.deepEqual(plain(state.profile.levelStats), before.levelStats);
      assert.equal(stats().maxSessionStreak, 73);
      assert.deepEqual(optional(stored()), optional(before));

      sb.deletePracticeStats();
      state.profile = sb.createDefaultProfile();
      undo();
      assert.deepEqual(optional(), EMPTY);
    } finally {
      sb.showUndoToast = original;
    }
  });

  t.test("Ansichten ohne Statistik: kein leerer Kalender, kein Wochenziel, keine offenen Fleiß-Meilensteine", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    const hidden = id => dom.el(id).classList.contains("hidden");
    state.profile.weeklyGoalDays = 3;
    sb.storePracticeStatsChoice(false);
    sb.renderSpaceOverviewCard();
    sb.renderDailyRoundWeekStrip();
    assert.deepEqual(["spacePracticeCalendar", "spaceWeeklyGoalWrap", "dailyRoundWeekWrap", "spacePracticeStatsBtn"].map(hidden), [true, true, true, false]);
    assert.equal(sb.getWeeklyGoalDays(), 0);
    state.profile.hasPracticed = true;
    sb.renderHomeDailyRoundRow();
    assert.doesNotMatch(dom.el("homeDailyRoundSub").textContent, /Woche/);
    const visible = () => sb.getVisibleAchievements(state.profile.achievements).map(item => item.id);
    assert.ok(!visible().some(id => /^(days|day-time|solved)-/.test(id)));

    // Frühere Daten und Erreichtes bleiben sichtbar
    seedOldStats(state.profile);
    sb.renderSpaceOverviewCard();
    assert.equal(hidden("spacePracticeCalendar"), false);
    assert.equal(hidden("spaceWeeklyGoalWrap"), true);
    assert.deepEqual([...visible().filter(id => /^(days|day-time|solved)-/.test(id))], ["days-3", "solved-250"]);
    assert.doesNotMatch(dom.el("spacePracticeCalendar").innerHTML, /Nicht geübt/);

    sb.setPracticeStatsEnabled(true);
    assert.deepEqual(["spacePracticeCalendar", "spaceWeeklyGoalWrap", "dailyRoundWeekWrap", "spacePracticeStatsBtn"].map(hidden), [false, false, false, true]);
    assert.equal(sb.getWeeklyGoalDays(), 3, "Das Wochenziel war nur in Pause");
    assert.ok(visible().includes("days-50"));
  });

  t.test("Tages-Überblick: Tag nur mit Prüfung oder letzter Tagesrunde gilt nicht als erfasster Übungstag", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    state.settings.language = "de";
    sb.storePracticeStatsChoice(true);
    const today = sb.getLocalDateKey(ctx.clock.now());
    stats().lastDailyRoundDay = today;
    sb.renderPracticeDaySheet(today);
    assert.match(dom.el("spacePracticeDaySheet").innerHTML, /Kein Eintrag/);
    state.profile.examHistory = [{ id: "e1", completedAt: ctx.clock.now(), percent: 90, totalQuestions: 10, categoryKey: "interval", levelId: "x", levelNumber: 1 }];
    sb.renderPracticeCalendar();
    const html = dom.el("spacePracticeCalendar").innerHTML;
    assert.match(html, /Mit Prüfung/);
    assert.match(html, /Übungstage: 0/);
  });

  t.test("Tages-Überblick: jede Übung steht mit Namen in ihrem Bereich, nie mit internem Schlüssel", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    sb.storePracticeStatsChoice(true);
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const today = sb.getLocalDateKey(ctx.clock.now());
    const sheet = () => {
      sb.renderPracticeDaySheet(today);
      return dom.el("spacePracticeDaySheet").innerHTML;
    };
    for (const language of ["de", "en"]) {
      state.settings.language = language;
      for (const [mode, spec] of Object.entries(registry)) {
        assert.notEqual(sb.getLocalizedExamModeName(mode), mode, `${language}: ${mode}`);
        const label = sb.getPracticeDayModeLabel(mode);
        assert.ok(label && label !== mode, `${language}: ${mode}`);
        assert.ok(!label.startsWith(`${sb.getCategoryTitle(spec.category)} • `), `${language}: ${label} wiederholt den Bereich`);
        stats().practiceDayLog = { [today]: { modes: { [mode]: [2, 1] } } };
        const html = sheet();
        assert.ok(html.includes(`data-day-open-cat="${spec.category}"`), mode);
        assert.ok(html.includes(sb.escapeHtml(label)), mode);
      }
    }
    state.settings.language = "de";
    assert.equal(sb.getPracticeDayModeLabel("aural-features"), "Zwei Hörfragen");
    assert.equal(sb.getPracticeDayModeLabel("notation-two-voice"), "Zweistimmiges Diktat");

    // Früher als Aufgabentyp gespeichert: zählt mit den heutigen Schlussarten zusammen zu den Kadenzen
    stats().practiceDayLog = { [today]: { modes: { "cadence-ending": [3, 3], "cadence-endings": [1, 1], "kuenftige-uebung": [1, 1] } } };
    const legacy = sheet();
    assert.equal(legacy.split("data-day-open-cat").length - 1, 1);
    assert.match(legacy, /data-day-open-cat="cadence"/);
    assert.equal(legacy.split("Schlussarten").length - 1, 1);
    assert.match(legacy, /4 Aufg\./);
    assert.doesNotMatch(legacy, /kuenftige-uebung/);

    // Kombi-Prüfungen nennen ihren Bereich schon im Titel
    assert.equal(sb.getExamEntryTitle({ categoryKey: "mixed", levelId: null }), "Kombi-Prüfung · Grundstufe");
    assert.match(sb.getExamEntryTitle({ categoryKey: "interval", levelId: "interval_l1" }), /^Intervalle · /);

    // Im Entdecker-Modus führt die Zeile nicht in einen ausgeblendeten Bereich
    stats().practiceDayLog = { [today]: { modes: { "prod-tone": [2, 2], "interval-melodic": [2, 2] } } };
    state.settings.explorerMode = true;
    assert.equal(sb.isExplorerModeEnabled(), true);
    const explorer = sheet();
    assert.match(explorer, /Isolierte Frequenzen/);
    assert.doesNotMatch(explorer, /data-day-open-cat="production"/);
    assert.match(explorer, /data-day-open-cat="interval"/);
  });

  t.test("Tages-Protokoll: Moll-Kadenzen und Schlussarten zählen als eigene Übung", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    sb.storePracticeStatsChoice(true);
    for (const mode of ["cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor"]) {
      state.setMode(mode);
      sb.generateExercise();
      sb.recordExerciseStreakSuccess(state.currentExercise);
    }
    sb.recordExerciseStreakSuccess({ type: "tab-ear", reviewScope: "tab-ear:error" });
    const today = sb.getLocalDateKey(ctx.clock.now());
    assert.deepEqual(plain(Object.keys(stats().practiceDayLog[today].modes)),
      ["cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor", "tab-ear"]);
    assert.ok(stats().categoriesTried.includes("cadence"));
  });

  t.test("Erinnerungen ohne Statistik: heute geübt wird erkannt, das Wochenziel fehlt", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    seedOldStats(state.profile);
    state.profile.hasPracticed = true;
    const now = new Date(ctx.clock.now());
    let info = sb.getCurrentReminderContext(now);
    assert.equal(info.practicedToday, false);
    assert.equal(info.hasPracticed, true, "Geübte bekommen keinen Text für die allererste Runde");
    assert.deepEqual([info.weeklyGoal, info.weekDone], [0, 0]);
    practise(ctx, 1);
    info = sb.getCurrentReminderContext(new Date(ctx.clock.now()));
    assert.equal(info.practicedToday, true);
    // Mit Statistik zählen Prüfungstage aus der Zeit ohne Aufzeichnung nicht zum Wochenziel
    sb.storePracticeStatsChoice(true);
    state.profile.examHistory = [1, 2, 3].map(d => ({ id: `e${d}`, completedAt: ctx.clock.now() - d * 86400000, percent: 50 }));
    stats().practiceDays = [sb.getLocalDateKey(ctx.clock.now())];
    stats().practiceDayCounts = {};
    stats().practiceDayLog = {};
    assert.equal(sb.getCurrentReminderContext(new Date(ctx.clock.now())).weekDone, 1);
  });

  t.test("Sicherung: Import ändert die Entscheidung nie und lädt die Statistik nur auf Wunsch", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    seedOldStats(state.profile);
    sb.storePracticeStatsChoice(true);
    const backup = sb.exportUserProfileJSON();
    assert.ok(!backup.includes(KEY) && !/practiceStats/.test(backup), "Die Entscheidung steht nicht in der Datei");
    const full = optional();

    for (const choice of [null, "off"]) {
      sb.localStorage.removeItem(KEY);
      if (choice) sb.localStorage.setItem(KEY, choice);
      assert.equal(sb.importUserProfileJSON(backup).ok, true);
      assert.equal(sb.getPracticeStatsChoice(), choice);
      assert.deepEqual(optional(), EMPTY);
      assert.deepEqual(optional(stored()), EMPTY);
      assert.ok(state.profile.achievements.unlocked["days-3"]);
      assert.equal(state.profile.levelStats["solfege:1"][4], 1);

      const prepared = sb.prepareProfileImport(backup);
      prepared.includeStats = true;
      assert.equal(sb.commitProfileImport(prepared).ok, true);
      assert.deepEqual(optional(), full);
      assert.equal(sb.getPracticeStatsChoice(), choice, "Mitladen schaltet nichts ein");
      practise(ctx, 3);
      assert.deepEqual(optional(), full);
    }

    sb.storePracticeStatsChoice(true);
    assert.equal(sb.importUserProfileJSON(backup).ok, true);
    assert.deepEqual(optional(), full, "eingeschaltet kommt sie wie gewohnt mit");
    // Nach dem Löschen enthält auch eine neue Sicherung nichts mehr
    sb.deletePracticeStats();
    assert.deepEqual(optional(JSON.parse(sb.exportUserProfileJSON()).profile), EMPTY);
  });

  t.test("Lade-Fenster: Schalter nur bei Bedarf, immer aus, und nur die eigene Wahl zählt", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    seedOldStats(state.profile);
    const backup = sb.exportUserProfileJSON();
    const full = optional();
    const row = dom.el("profileImportStatsRow");
    const sw = dom.el("profileImportStatsSwitch");
    sw.setAttribute("aria-checked", "true"); // Rest vom letzten Mal
    sb.openProfileImportConfirm(sb.prepareProfileImport(backup));
    assert.equal(row.classList.contains("hidden"), false);
    assert.equal(sw.getAttribute("aria-checked"), "false");
    sb.confirmPendingProfileImport();
    assert.deepEqual(optional(), EMPTY);
    sb.openProfileImportConfirm(sb.prepareProfileImport(backup));
    sw.setAttribute("aria-checked", "true");
    sb.confirmPendingProfileImport();
    assert.deepEqual(optional(), full);
    sb.stripPracticeStats(state.profile);
    sb.openProfileImportConfirm(sb.prepareProfileImport(sb.exportUserProfileJSON()));
    assert.equal(row.classList.contains("hidden"), true, "Sicherung ohne Statistik");
    sb.cancelPendingProfileImport();
  });

  t.test("Migration: Sicherungen und Profile aller Schemas laden, keine schaltet die Statistik ein", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    for (let version = 1; version <= getLex("PROFILE_SCHEMA_VERSION"); version++) {
      const raw = plain(sb.createDefaultProfile());
      seedOldStats(raw);
      raw.schemaVersion = version;
      sb.localStorage.clear();
      sb.localStorage.setItem("lauschebaer_profile_v1", JSON.stringify(raw));
      state.profile = sb.loadUserProfile();
      assert.equal(sb.isPracticeStatsEnabled(), false, `Schema ${version}`);
      assert.deepEqual(plain(stats().practiceDays), ["2026-03-16", "2026-03-17"], `Schema ${version}: nichts ungefragt gelöscht`);
      assert.equal(state.profile.schemaVersion ?? getLex("PROFILE_SCHEMA_VERSION"), getLex("PROFILE_SCHEMA_VERSION"));
    }
  });

  t.test("Zurücksetzen: Profil-Reset schaltet aus, App-Reset vergisst die Entscheidung", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom();
    sb.storePracticeStatsChoice(true);
    seedOldStats(state.profile);
    sb.resetUserProfile();
    assert.equal(sb.getPracticeStatsChoice(), "off");
    assert.deepEqual(optional(), EMPTY);
    assert.deepEqual(optional(stored()), EMPTY);
    const source = fs.readFileSync(path.join(ROOT, "js/profile.js"), "utf8");
    assert.match(source.slice(source.indexOf("function performFullAppReset")), /forgetPracticeStatsChoice\(\)/);
    sb.storePracticeStatsChoice(true);
    sb.forgetPracticeStatsChoice();
    assert.equal(sb.localStorage.getItem(KEY), null);
  });

  t.test("Willkommens-Assistent: ohne Antwort aus, Zustimmung nur per Tipp, nach „Sicherung laden“ bleibt die Frage offen", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom();
    const steps = plain(sb.getActiveWelcomeWizardSteps());
    assert.ok(steps.indexOf("welcomeStepStats") > steps.indexOf("welcomeStepFocus"));
    assert.equal(steps.at(-1), "welcomeStepGreet");
    const finish = options => {
      getLex("_welcomeOnboardingState").exiting = false;
      sb.completeWelcomeOnboarding(options);
      getLex("_welcomeOnboardingState").exiting = false;
    };
    finish({ restored: true });
    assert.equal(sb.getPracticeStatsChoice(), null);
    finish();
    assert.equal(sb.getPracticeStatsChoice(), "off");
    sb.setPracticeStatsEnabled(true);
    finish();
    assert.equal(sb.getPracticeStatsChoice(), "on");
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    assert.match(html, /data-welcome-stats="off" aria-pressed="true"/);
    assert.match(html, /data-welcome-stats="on" aria-pressed="false"/);
    assert.match(html, /id="practiceStatsSwitch"[^>]*aria-checked="false"/);
    assert.match(html, /id="profileImportStatsSwitch"[^>]*aria-checked="false"/);
  });

  t.test("Native Kopie: trägt nur ein Nein weiter, nie ein Ja, und nach dem Löschen keine Statistik", { tier: "fast" }, async (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const original = sb.getNativeMirrorFilesystem;
    let file = "";
    sb.getNativeMirrorFilesystem = () => ({
      writeFile: async ({ data }) => { file = data; },
      readFile: async () => ({ data: file })
    });
    const reinstall = async () => {
      sb.localStorage.clear();
      assert.equal(await sb.restoreNativeStorageMirrorIfNeeded(), true);
      state.profile = sb.loadUserProfile();
    };
    try {
      seedOldStats(state.profile);
      sb.saveUserProfile(state.profile);
      sb.setPracticeStatsEnabled(true);
      await reinstall();
      assert.equal(sb.getPracticeStatsChoice(), null);
      assert.equal(sb.isPracticeStatsEnabled(), false);
      assert.equal(stats().solvedCount, 480, "vorhandene Daten bleiben");

      // Auch eine veränderte Datei schaltet nichts ein
      file = JSON.stringify({ ...JSON.parse(file), practiceStats: "on" });
      await reinstall();
      assert.equal(sb.isPracticeStatsEnabled(), false);

      sb.setPracticeStatsEnabled(false);
      sb.deletePracticeStats();
      await reinstall();
      assert.equal(sb.getPracticeStatsChoice(), "off");
      assert.deepEqual(optional(), EMPTY);
    } finally {
      sb.getNativeMirrorFilesystem = original;
    }
  });

  t.test("Gesperrter oder voller Speicher: bleibt aus, ohne Absturz und ohne falsche Zusage", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const toasts = [];
    const saved = { storage: sb.localStorage, toast: sb.showAppToast };
    sb.showAppToast = (msg, variant) => toasts.push(variant);
    const blocked = () => { throw new Error("SecurityError"); };
    try {
      for (const storage of [{ getItem: blocked, setItem: blocked, removeItem: blocked }, undefined]) {
        sb.localStorage = storage;
        assert.equal(sb.isPracticeStatsEnabled(), false);
        assert.equal(sb.setPracticeStatsEnabled(true), false);
        assert.equal(sb.setPracticeStatsEnabled(false), false);
        assert.equal(sb.shouldShowPracticeStatsNotice(), false);
        practise(ctx, 2);
        assert.deepEqual(optional(), EMPTY);
        assert.ok(state.profile.levelStats["solfege:1"]);
        sb.forgetPracticeStatsChoice();
      }
      assert.ok(toasts.filter(variant => variant === "error").length >= 2);
      // Voller Speicher beim Ausschalten: Das Ja ist trotzdem weg
      const map = new Map([[KEY, "on"]]);
      sb.localStorage = { getItem: k => map.get(k) ?? null, removeItem: k => map.delete(k), setItem: blocked };
      sb.setPracticeStatsEnabled(false);
      assert.equal(sb.isPracticeStatsEnabled(), false);
    } finally {
      sb.localStorage = saved.storage;
      sb.showAppToast = saved.toast;
    }
  });

  t.test("Entdecker-Modus mit Eltern-PIN: Einschalten geschützt, Ausschalten jederzeit ohne PIN", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const calls = [];
    const origRequest = sb.requestExplorerPinProtectedAction;
    sb.requestExplorerPinProtectedAction = (onAuthorized, options) => {
      calls.push({ onAuthorized, options });
    };
    try {
      // Im Entdecker-Modus ohne PIN: direkt umschaltbar
      state.settings.explorerMode = true;
      state.settings.explorerPinHash = "";
      assert.equal(sb.requestPracticeStatsEnabled(true, { returnModal: "settings" }), true);
      assert.equal(calls.length, 0);
      assert.equal(sb.requestPracticeStatsEnabled(false, { returnModal: "settings" }), false);
      assert.equal(calls.length, 0);

      // Mit aktiver Eltern-PIN: Einschalten fragt PIN ab, Status nennt PIN
      state.settings.explorerPinHash = sb.hashExplorerPin("1234");
      assert.match(sb.getPracticeStatsStatusText(), /Eltern-PIN|parent PIN/i);
      assert.equal(sb.requestPracticeStatsEnabled(true, { returnModal: "settings" }), false);
      assert.equal(calls.length, 1);
      assert.equal(calls[0].options.returnModal, "settings");
      assert.equal(sb.isPracticeStatsEnabled(), false, "vor PIN-Freigabe noch aus");

      // Erst nach PIN-Freigabe eingeschaltet
      calls[0].onAuthorized();
      assert.equal(sb.isPracticeStatsEnabled(), true);

      // Ausschalten geht jederzeit ohne PIN
      assert.equal(sb.requestPracticeStatsEnabled(false, { returnModal: "settings" }), false);
      assert.equal(calls.length, 1, "keine PIN-Abfrage beim Ausschalten");

      // Bestandsnutzerhinweis: Einschalten geschützt (returnModal: null), Auslassen ohne PIN
      sb.forgetPracticeStatsChoice();
      sb.answerPracticeStatsNotice(true);
      assert.equal(calls.length, 2);
      assert.equal(calls[1].options.returnModal, null);
      assert.equal(sb.getPracticeStatsChoice(), null, "Abbruch lässt Hinweis offen");
      calls[1].onAuthorized();
      assert.equal(sb.isPracticeStatsEnabled(), true);

      sb.forgetPracticeStatsChoice();
      sb.answerPracticeStatsNotice(false);
      assert.equal(calls.length, 2, "Auslassen braucht keine PIN");
      assert.equal(sb.getPracticeStatsChoice(), "off");
    } finally {
      sb.requestExplorerPinProtectedAction = origRequest;
    }
  });

  t.test("Wächter: Statistikfelder schreibt nur, wer die Entscheidung prüft", { tier: "fast" }, () => {
    const files = fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`).concat("app.js");
    const write = new RegExp(`\\b(?:stats|s)\\.(?:${FIELDS.join("|")})\\s*(?:\\+=|\\+\\+|=(?!=))`);
    for (const file of files) {
      const lines = fs.readFileSync(path.join(ROOT, file), "utf8").split("\n");
      lines.forEach((line, i) => {
        if (!write.test(line)) return;
        const before = lines.slice(Math.max(0, i - 25), i + 1).join("\n");
        assert.match(before, /isPracticeStatsEnabled\(\)/, `${file}:${i + 1} ${line.trim()}`);
      });
    }
  });
};
