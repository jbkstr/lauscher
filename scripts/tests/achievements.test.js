/** Bestandstests für achievements (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("achievements");
  runTest("Meilensteine: Katalog, 10-Sprachen-Parität, Bonus-Themes & Titel", () => {
    const catalog = getLex("ACHIEVEMENTS_CATALOG");
    const groups = new Set(getLex("ACHIEVEMENT_GROUPS"));
    const titles = getLex("ACHIEVEMENT_TITLES");
    const bonusThemes = getLex("ACHIEVEMENT_BONUS_THEMES");
    const validThemes = getLex("VALID_THEMES");
    const achI18n = getLex("ACHIEVEMENTS_I18N");
    const titleI18n = getLex("ACHIEVEMENT_TITLES_I18N");
    const uiI18n = getLex("ACHIEVEMENTS_UI_I18N");
    const langs = ["de", "en", "fr", "es", "it", "pl", "uk", "ur", "tr", "ar"];

    assert.equal(catalog.length, 57, "Erwartet 57 Meilensteine im Katalog");
    assert.equal(bonusThemes.length, 4, "Erwartet 4 Bonus-Themes");

    const seenIds = new Set();
    for (const item of catalog) {
      assert.ok(!seenIds.has(item.id), `Doppelte Meilenstein-ID: ${item.id}`);
      seenIds.add(item.id);
      assert.ok(groups.has(item.group), `Unbekannte Gruppe ${item.group} bei ${item.id}`);
      assert.ok(achI18n[item.id], `Fehlende i18n-Texte für ${item.id}`);
      for (const lang of ["de", "en"]) {
        assert.ok(achI18n[item.id].title?.[lang], `Fehlender Titel (${lang}) für ${item.id}`);
        assert.ok(achI18n[item.id].desc?.[lang], `Fehlende Beschreibung (${lang}) für ${item.id}`);
      }
      if (item.titleRewardId) {
        assert.ok(titles.some(t => t.id === item.titleRewardId && t.milestoneId === item.id), `Titel-Verknüpfung fehlt für ${item.id}`);
      }
    }

    for (const t of titles) {
      assert.ok(seenIds.has(t.milestoneId), `Titel ${t.id} verweist auf unbekannten Meilenstein ${t.milestoneId}`);
      for (const lang of langs) {
        assert.ok(titleI18n[t.id]?.[lang], `Fehlender Titel-Text (${lang}) für ${t.id}`);
      }
    }

    for (const bt of bonusThemes) {
      assert.ok(validThemes.includes(bt.id), `Bonus-Theme ${bt.id} fehlt in VALID_THEMES`);
      for (const lang of langs) {
        assert.ok(uiI18n[bt.nameKey]?.[lang], `Fehlender Theme-Name (${lang}) für ${bt.id}`);
        assert.ok(uiI18n[bt.taglineKey]?.[lang], `Fehlende Theme-Tagline (${lang}) für ${bt.id}`);
      }
    }
  });

  runTest("Meilensteine: Dev-Profil schaltet alle Meilensteine, Titel & Bonus-Themes frei", () => {
    const devProfilePath = path.join(ROOT, "dev", "lauscher-dev-profile.json");
    assert.ok(fs.existsSync(devProfilePath), "dev/lauscher-dev-profile.json fehlt – python3 scripts/build-dev-profile.py");
    const prepared = sb.prepareProfileImport(fs.readFileSync(devProfilePath, "utf8"));
    assert.equal(prepared.ok, true, "Dev-Profil lässt sich nicht laden");
    const unlocked = prepared.profile.achievements.unlocked;
    const missing = getLex("ACHIEVEMENTS_CATALOG").filter(item => !(unlocked[item.id] > 0)).map(item => item.id);
    assert.deepEqual(Array.from(missing), [], "Dev-Profil veraltet – python3 scripts/build-dev-profile.py ausführen");
    const count = Object.keys(unlocked).length;
    for (const bt of getLex("ACHIEVEMENT_BONUS_THEMES")) {
      assert.ok(count >= bt.requiredCount, `Bonus-Theme ${bt.id} im Dev-Profil nicht frei`);
    }
    assert.ok(prepared.profile.selectedTitleId, "Dev-Profil ohne gewählten Titel");
    assert.equal(prepared.meta.isNewer, false, "Dev-Profil hat ein neueres Schema als die App");
  });

  runTest("Meilensteine: Events, Retroaktiv-Sync, Next-Up & Bonus-Theme-Schwellen", () => {
    const prevAchievements = appState.profile.achievements;
    const prevHistory = appState.profile.examHistory;
    try {
      appState.profile.achievements = sb.createDefaultAchievementsData();
      appState.profile.examHistory = [
        { id: "e1", categoryKey: "interval", levelId: "interval_l1", percent: 90, feedbackMode: "blind", maxReplays: 2, completedAt: Date.now() - 86400000 },
        { id: "e2", categoryKey: "chords", levelId: "chords_l1", percent: 85, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
        { id: "e3", categoryKey: "cadence", levelId: "cadence_l1", percent: 100, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
        { id: "e4", categoryKey: "rhythm", levelId: "rhythm_l1", percent: 80, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
        { id: "e5", categoryKey: "modes", levelId: "modes_l1", percent: 85, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() }
      ];

      sb.syncRetroactiveAchievements({ save: false });
      const unlocked = appState.profile.achievements.unlocked;
      assert.ok(unlocked["exam-first"], "exam-first rückwirkend");
      assert.ok(unlocked["exam-allrounder"], "exam-allrounder rückwirkend");
      assert.ok(unlocked["exam-perfect"], "exam-perfect rückwirkend");
      assert.ok(unlocked["exam-five-total"], "exam-five-total rückwirkend");
      assert.ok(unlocked["exam-strict-pass"], "exam-strict-pass rückwirkend");

      // Neue Übungs-Events testen
      sb.recordAchievementEvent({ type: "exercise-solved", mode: "cadence", isMinorCadence: true, isMaxLevel: true, streak: 1 });
      assert.ok(appState.profile.achievements.unlocked["peak-challenge"], "peak-challenge bei höchster Stufe");
      for (let i = 0; i < 5; i++) {
        sb.recordAchievementEvent({ type: "exercise-solved", mode: "rhythm-meter", isOddMeter: true, streak: i + 1 });
        sb.recordAchievementEvent({ type: "review-comeback" });
      }
      assert.ok(appState.profile.achievements.unlocked["odd-meter-master"], "odd-meter-master nach 5 ungeraden Takten");
      assert.ok(appState.profile.achievements.unlocked["comeback-ear"], "comeback-ear nach 5 Comebacks");

      // Next-Up liefert begonnene offene Ziele
      const nextUp = sb.getNextUpAchievements(appState.profile.achievements, 2);
      assert.ok(Array.isArray(nextUp) && nextUp.length > 0, "Next-Up-Liste befüllt");

      // Bonus-Theme-Schwellen (5, 10, 20, 32)
      assert.equal(sb.getBonusThemeLockInfo("konzertsaal").requiredCount, 5);
      assert.equal(sb.getBonusThemeLockInfo("mitternacht").requiredCount, 10);
      assert.equal(sb.getBonusThemeLockInfo("analogstudio").requiredCount, 20);
      assert.equal(sb.getBonusThemeLockInfo("klangkosmos").requiredCount, 32);

      // Soundstage-Meilensteine (soundstage-ear & soundstage-architect)
      for (let i = 0; i < 10; i++) {
        sb.recordAchievementEvent({
          type: "exercise-solved",
          mode: "prod-soundstage",
          isSoundstagePerfectMulti: i === 9,
          streak: i + 1
        });
      }
      assert.ok(appState.profile.achievements.unlocked["soundstage-ear"], "soundstage-ear nach 10 Soundstage-Aufgaben");
      assert.ok(appState.profile.achievements.unlocked["soundstage-architect"], "soundstage-architect nach fehlerfreier Stufe 4");
    } finally {
      appState.profile.achievements = prevAchievements;
      appState.profile.examHistory = prevHistory;
    }
  });
};
