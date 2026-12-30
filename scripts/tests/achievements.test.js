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
    const langs = ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "uk", "ur", "tr", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"];

    assert.equal(catalog.length, 63, "Erwartet 63 Meilensteine im Katalog");
    assert.deepEqual(Array.from(catalog.filter(item => item.retired), item => item.id), ["day-time-60", "day-time-120", "solved-50"]);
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
      assert.ok((bt.milestones ? bt.milestones.filter(id => unlocked[id] > 0).length : count) >= bt.requiredCount, `Bonus-Theme ${bt.id} im Dev-Profil nicht frei`);
    }
    assert.ok(prepared.profile.selectedTitleId, "Dev-Profil ohne gewählten Titel");
    assert.equal(prepared.meta.isNewer, false, "Dev-Profil hat ein neueres Schema als die App");
  });

  runTest("Meilensteine: Events, Retroaktiv-Sync, Next-Up & Bonus-Theme-Schwellen", () => {
    const prevAchievements = appState.profile.achievements;
    const prevHistory = appState.profile.examHistory;
    const prevRefresh = appState.profile.examRefresh;
    try {
      appState.profile.achievements = sb.createDefaultAchievementsData();
      appState.profile.examHistory = [
        { id: "e1", categoryKey: "interval", levelId: "interval_l1", percent: 90, feedbackMode: "blind", maxReplays: 2, completedAt: Date.now() - 86400000 },
        { id: "e2", categoryKey: "chords", levelId: "chords_l1", percent: 85, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
        { id: "e3", categoryKey: "cadence", levelId: "cadence_l1", percent: 100, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
        { id: "e4", categoryKey: "rhythm", levelId: "rhythm_l1", percent: 80, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
        { id: "e5", categoryKey: "modes", levelId: "modes_l1", percent: 85, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() }
      ];

      appState.profile.examRefresh = Object.fromEntries(["interval:interval_l1", "interval:interval_l2", "chords:chords_l1", "cadence:cadence_l1", "rhythm:rhythm_l1"]
        .map(key => [key, [0, 30000, 20000]]));

      sb.syncRetroactiveAchievements({ save: false });
      const unlocked = appState.profile.achievements.unlocked;
      assert.ok(unlocked["exam-first"], "exam-first rückwirkend");
      assert.ok(unlocked["exam-allrounder"], "exam-allrounder rückwirkend");
      assert.ok(unlocked["exam-perfect"], "exam-perfect rückwirkend");
      assert.ok(unlocked["exam-five-total"], "exam-five-total rückwirkend");
      assert.ok(unlocked["exam-strict-pass"], "exam-strict-pass rückwirkend");

      // Neue Übungs-Events testen
      for (let i = 0; i < 5; i++) {
        sb.recordAchievementEvent({ type: "exercise-solved", mode: "rhythm-meter", streak: i + 1 });
        sb.recordAchievementEvent({ type: "review-comeback" });
      }
      assert.ok(appState.profile.achievements.unlocked["comeback-ear"], "comeback-ear nach 5 Comebacks");

      // Next-Up liefert begonnene offene Ziele
      const nextUp = sb.getNextUpAchievements(appState.profile.achievements, 2);
      assert.ok(Array.isArray(nextUp) && nextUp.length > 0, "Next-Up-Liste befüllt");

      // Bonus-Theme-Schwellen (5, 10, 25 und 3 aus der Produktion)
      assert.equal(sb.getBonusThemeLockInfo("mitternacht").requiredCount, 5);
      assert.equal(sb.getBonusThemeLockInfo("konzertsaal").requiredCount, 10);
      assert.equal(sb.getBonusThemeLockInfo("analogstudio").requiredCount, 3);
      assert.equal(sb.getBonusThemeLockInfo("klangkosmos").requiredCount, 25);

      sb.recordAchievementEvent({ type: "exercise-solved", mode: "prod-soundstage", isSoundstagePerfectMulti: true, streak: 1 });
      assert.ok(appState.profile.achievements.unlocked["soundstage-architect"], "soundstage-architect nach fehlerfreier Stufe 4");
    } finally {
      appState.profile.achievements = prevAchievements;
      appState.profile.examHistory = prevHistory;
      appState.profile.examRefresh = prevRefresh;
    }
  });

  // ---------- Können statt Menge ----------

  const SAFE = [40, (1 << 20) - 1, 20000, 5, 1, 0, 20014, 0];   // sichere Stufe
  const OPEN = [500, (1 << 20) - 1, 20000, 1, 0, 0, 0, 0];      // viel geübt, aber nicht sicher
  const plain = v => JSON.parse(JSON.stringify(v));

  /** Profil mit genau diesen Stufen → neu freigeschaltete Meilensteine */
  function unlockWith(state, keys, rec = SAFE) {
    state.profile.achievements = sb.createDefaultAchievementsData();
    state.profile.levelStats = Object.fromEntries(keys.map(key => [key, [...rec]]));
    return new Set(sb.syncRetroactiveAchievements({ save: false }).map(item => item.id));
  }

  // Meilenstein → [Stufen, die genügen], [Stufen, die knapp nicht genügen]
  const SKILL_CASES = {
    "mastered-first": [["phrase-errors:1"], []],
    "mastered-five": [["melody:do-fa:fixed:single:rhythmic", "solfege:1", "solfege:2", "rhythm-tap:1", "rhythm-tap-read:1"], ["solfege:1", "solfege:2", "solfege:3", "solfege:4"]],
    "mastered-areas": [["solfege:1", "cadence:1:last", "voice-listening:1", "aural-pulse:1", "midi-chord:1"], ["solfege:1", "cadence:1:last", "voice-listening:1", "aural-pulse:1", "sing-degree:1"]],
    "tritone-tamer": [["interval-drone:13"], ["interval-melodic:4", "interval-melodic:9", "interval-harmonic:12"]],
    "interval-all-directions": [["interval-melodic:1", "interval-melodic-down:3", "interval-harmonic:11", "interval-drone:6"], ["interval-melodic:1", "interval-melodic-down:3", "interval-harmonic:11", "intonation:1", "sing-interval:1"]],
    "chord-inversions-pro": [["chord-type-inversion:2"], ["interval-chords:5", "chord-arp-up:5"]],
    "cadence-minor-ear": [["cadence-endings-minor:1"], ["cadence:4:last", "cadence-endings:3"]],
    "cadence-architect": [["cadence:1:random", "cadence-minor:1:last", "cadence-endings:2"], ["cadence:1:random", "cadence:1:last", "cadence:2:last", "jazz-progressions:1", "modulation:1"]],
    "modes-traveler": [["modes-scale:1", "modes-char:2", "modes-cadence:1"], ["modes-scale:1", "modes-scale:2", "modes-char:2", "midi-scale:1"]],
    "solfege-deep": [["solfege:1", "solfege:9", "solfege:18"], ["solfege:1", "solfege:2", "sing-degree:1"]],
    "prod-studio-ear": [["prod-tone:1", "prod-eq-noise:1"], ["prod-tone:1", "prod-tone:2", "prod-soundstage:1"]],
    "soundstage-ear": [["prod-soundstage:1"], ["prod-tone:3"]],
    "studio-mix-console": [["prod-eq-mix:1", "prod-comp:2"], ["prod-eq-mix:1", "prod-eq-mix:2", "prod-soundstage:1"]],
    "studio-mix-complete": [["prod-eq-mix:1", "prod-balance:2", "prod-reverb:1", "prod-comp:4"], ["prod-eq-mix:1", "prod-balance:2", "prod-reverb:1", "prod-soundstage:1", "prod-tone:1"]],
    "peak-challenge": [["modes-cadence:2"], ["modes-cadence:1", "interval-melodic:13", "solfege:18", "cadence:4:random"]],
    "three-clefs": [["notation-treble:1", "notation-bass:2:easy", "notation-alto:1:hard"], ["notation-treble:1", "notation-bass:2:easy", "notation-tenor:1", "notation-mixed:1"]],
    "score-pilot": [["notation-symbols:4"], ["notation-symbols:1", "notation-symbols:2", "notation-symbols:3"]],
    "grand-staff-reader": [["notation-grand:1:medium"], ["notation-mixed:1"]],
    "chord-sight-reader": [["notation-chords:2"], ["notation-chord-build:2"]],
    "odd-meter-master": [["rhythm-meter:3"], ["rhythm-meter:2", "notation-meter:3"]],
    "rhythm-allrounder": [["rhythm-meter:1", "rhythm-dictation:1", "rhythm-tap-read:1", "rhythm-groove:1"], ["rhythm-meter:1", "rhythm-dictation:1", "rhythm-tap:1", "rhythm-tap-read:1", "aural-pulse:1"]],
    "pitch-singer": [["sing-sight:1"], ["voice-listening:1"]],
    "active-player": [["midi-scale:1"], ["interval-chords:1"]]
  };

  t.test("Können-Meilensteine: Jeder kommt genau mit den passenden sicheren Stufen, nie durch Menge allein", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    for (const [id, [enough, tooLittle]] of Object.entries(SKILL_CASES)) {
      assert.ok(unlockWith(state, enough).has(id), `${id} fehlt trotz ${enough.join(", ")}`);
      assert.ok(!unlockWith(state, tooLittle).has(id), `${id} kommt schon mit ${tooLittle.join(", ")}`);
      assert.equal(unlockWith(state, enough, OPEN).size, 0, `${id}: viele Aufgaben ohne sichere Stufe`);
      [...enough, ...tooLittle].forEach(key => {
        const mode = key.split(":")[0].replace("-read", "");
        assert.ok(getLex("EXERCISE_MODE_REGISTRY")[mode].levels.map(String).includes(key.split(":")[1]), `Unbekannte Stufe ${key}`);
      });
    }
    // „Bleibt im Ohr“: erst nach der Auffrischung, der 90 Tage Pause vorausgingen
    const lasting = stage => unlockWith(state, ["solfege:1"], [40, 1, 20000, 5, 1, stage, 21000, 0]).has("mastered-lasting");
    assert.deepEqual([0, 1, 2, 3, 4].map(lasting), [false, false, false, true, true]);
    assert.equal(getLex("NODE_REFRESH_INTERVAL_DAYS")[getLex("ACHIEVEMENT_LASTING_STAGE") - 1], 90);
  });

  t.test("Können-Meilensteine: Varianten derselben Stufe zählen einmal, der beste Stand gilt", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const variants = ["cadence:2:last", "cadence:2:random", "notation-treble:1", "notation-treble:1:easy", "notation-treble:1:hard",
      "melody:do-fa:fixed:single:rhythmic", "melody:do-fa:fixed:single:steady", "melody:do-fa:fixed:single:dictation"];
    assert.ok(!unlockWith(state, variants).has("mastered-five"));
    assert.equal(sb.getMasteredLevels().length, 3);
    state.profile.levelStats["cadence:2:random"][5] = 3;
    assert.equal(sb.getMasteredLevels().find(entry => entry.mode === "cadence").refreshStage, 3);
    // Unbekanntes oder Beschädigtes stört nicht
    state.profile.levelStats = { "gibt-es-nicht:1": [...SAFE], "solfege:1": null, "solfege:2": "x" };
    assert.equal(sb.getMasteredLevels().length, 0);
    state.profile.levelStats = undefined;
    assert.equal(sb.getMasteredLevels().length, 0);
  });

  t.test("Können-Meilensteine: Die genannten Stufen enthalten, was der Text verspricht", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const withTritone = registry["interval-melodic"].levels.filter(level => level !== 10 && sb.getIntervalPoolForLevel(level).some(key => sb.getLocalizedIntervalDef(key).semitones === 6));
    assert.deepEqual(plain(withTritone.map(String)), plain(getLex("ACHIEVEMENT_TRITONE_LEVELS")));
    const withOdd = Object.entries(getLex("RHYTHM_METER_LEVELS")).filter(([, pool]) => pool.includes("5/4") && pool.includes("7/8")).map(([level]) => level);
    assert.deepEqual(withOdd, ["3"]);
    // Höchste Stufen: vorhanden und von keiner anderen Stufe derselben Übung überdeckt
    for (const [mode, highest] of Object.entries(getLex("ACHIEVEMENT_HIGHEST_LEVELS"))) {
      for (const level of highest) {
        assert.ok(registry[mode].levels.map(String).includes(level), `${mode}:${level}`);
        if (mode === "melody") continue;
        const above = registry[mode].levels.filter(other => sb.doesPracticeNodeCover(`${mode}:${other}`, `${mode}:${level}`));
        assert.deepEqual(plain(above), [], `${mode}:${level} ist nicht die höchste Stufe`);
      }
    }
  });

  t.test("Melodie-Fänger zählt nur Phrasen ohne falschen Ton, Prüfungs-Routine nur verschiedene Prüfungen", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const unlocked = () => state.profile.achievements.unlocked;
    const solve = firstTry => sb.recordAchievementEvent({ type: "exercise-solved", mode: "melody", firstTry, streak: 0 });
    for (let i = 0; i < 20; i++) solve(false);
    for (let i = 0; i < 9; i++) solve(true);
    assert.equal(unlocked()["melody-catcher"], undefined);
    solve(true);
    assert.ok(unlocked()["melody-catcher"]);

    const pass = (categoryKey, levelId, percent = 90) => sb.recordAchievementEvent({ type: "exam-completed", categoryKey, levelId, percent, questionCount: 10 });
    for (let i = 0; i < 8; i++) pass("interval", "interval_l1");
    pass("interval", "interval_l2", 79);
    pass("interval", "gibt-es-nicht");
    const custom = getLex("EXAM_CATEGORY_LEVELS").interval.presets.find(p => p.isCustomIntervalExam);
    if (custom) pass("interval", custom.id);
    assert.deepEqual(plain(state.profile.achievements.stats.examLevelsPassed), ["interval:interval_l1"]);
    ["interval_l2", "interval_l3"].forEach(id => pass("interval", id));
    pass("chords", "chords_l1");
    assert.equal(unlocked()["exam-five-total"], undefined);
    pass("chords", "chords_l2");
    assert.ok(unlocked()["exam-five-total"]);
  });

  t.test("Auslaufende Meilensteine: nicht mehr erreichbar, sichtbar nur für alle, die sie haben, und weiter mitgezählt", { practiceStats: true, tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const data = state.profile.achievements;
    Object.assign(data.stats, { solvedCount: 5000, bestPracticeDaySeconds: 3 * 3600 });
    sb.syncRetroactiveAchievements({ save: false });
    ["day-time-60", "day-time-120", "solved-50"].forEach(id => assert.equal(data.unlocked[id], undefined, id));
    ["day-time-30", "solved-250", "solved-1000"].forEach(id => assert.ok(data.unlocked[id], id));
    assert.equal(sb.getVisibleAchievements(data).length, 60);

    const before = sb.getUnlockedAchievementCount();
    data.unlocked["day-time-120"] = 1700000000000;
    assert.equal(sb.getVisibleAchievements(data).length, 61);
    assert.equal(sb.getUnlockedAchievementCount(), before + 1, "Ein Bonus-Theme darf sich nicht wieder sperren");
    assert.equal(sb.sanitizeAchievementsData(plain(data)).unlocked["day-time-120"], 1700000000000);
  });

  t.test("Bonus-Themes: Mitternachts-Jazz kommt zuerst, Konzertsaal bleibt allen, die ihn mit 5 Meilensteinen hatten", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const ids = Array.from(getLex("ACHIEVEMENTS_CATALOG"), item => item.id);
    const old = n => ({ schemaVersion: 31, name: "Mira", achievements: { unlocked: Object.fromEntries(ids.slice(0, n).map(id => [id, 1700000000000])), stats: {} } });
    const use = raw => { state.profile = sb.sanitizeUserProfile(sb.migrateUserProfileSchema(raw)); };
    const open = () => Array.from(getLex("ACHIEVEMENT_BONUS_THEMES"), t => t.id).filter(id => sb.getBonusThemeLockInfo(id).unlocked);
    const newThemes = id => Array.from(sb.getNewlyUnlockedBonusThemes([{ id }]), theme => theme.id);

    use(old(4));
    assert.deepEqual(open(), []);
    state.profile.achievements.unlocked[ids[4]] = 1700000000000;
    assert.deepEqual(open(), ["mitternacht"]);
    assert.deepEqual(newThemes(ids[4]), ["mitternacht"]);

    use(old(5));
    assert.deepEqual(open(), ["mitternacht", "konzertsaal"]);
    // Sichern und Laden erhalten das Theme, auch aus einer alten Sicherung
    use(sb.prepareProfileImport(sb.exportUserProfileJSON()).profile);
    assert.deepEqual(open(), ["mitternacht", "konzertsaal"]);
    use(sb.prepareProfileImport(JSON.stringify({ app: "Lauschebaer", version: 2, profile: old(7) })).profile);
    assert.deepEqual(open(), ["mitternacht", "konzertsaal"]);
    // Beim 10. Meilenstein wird Konzertsaal dann nicht noch einmal gefeiert
    ids.slice(0, 10).forEach(id => { state.profile.achievements.unlocked[id] = 1700000000000; });
    assert.deepEqual(newThemes(ids[9]), []);
  });

  t.test("Analog-Studio: 3 von 5 Produktions-Meilensteinen, die Gesamtzahl zählt nicht, wer es mit 20 hatte, behält es", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const production = Array.from(getLex("ACHIEVEMENT_PRODUCTION_IDS"));
    const catalog = Array.from(getLex("ACHIEVEMENTS_CATALOG"), item => item.id);
    assert.equal(production.filter(id => catalog.includes(id)).length, 5);
    const others = catalog.filter(id => !production.includes(id));
    const load = (list, schemaVersion = 33) => {
      state.profile = sb.sanitizeUserProfile(sb.migrateUserProfileSchema({ schemaVersion, name: "Mira", achievements: { unlocked: Object.fromEntries(list.map(id => [id, 1700000000000])), stats: {} } }));
    };
    const info = () => sb.getBonusThemeLockInfo("analogstudio");
    const newThemes = (...list) => Array.from(sb.getNewlyUnlockedBonusThemes(list.map(id => ({ id }))), theme => theme.id);

    load(others);
    assert.equal(info().unlocked, false, "Die Gesamtzahl reicht nicht");
    assert.equal(info().currentCount, 0);
    assert.ok(info().lockText.startsWith("0/3"));
    load(production.slice(0, 2));
    assert.deepEqual([info().unlocked, info().remaining], [false, 1]);
    // Ohne die beiden Stereo-Meilensteine erreichbar
    load(production.filter(id => !id.startsWith("soundstage")));
    assert.equal(info().unlocked, true);
    assert.deepEqual(newThemes("studio-mix-complete"), ["analogstudio"]);
    assert.deepEqual(newThemes(others[0]), []);
    // Bringt derselbe Meilenstein zwei Themes, geht keines verloren
    load([...others.slice(0, 7), ...production.slice(0, 3)]);
    assert.deepEqual(newThemes(production[2]), ["analogstudio", "konzertsaal"]);

    load(others.slice(0, 19), 32);
    assert.equal(info().unlocked, false);
    load(others.slice(0, 20), 32);
    assert.equal(info().unlocked, true, "Wer es mit 20 hatte, behält es");
    load(others.slice(0, 20), 31);
    assert.deepEqual(Array.from(state.profile.achievements.keptThemes), ["konzertsaal", "analogstudio"]);
  });

  t.test("Klang-Meister: bleibt allen erhalten, die ihn hatten, sonst gibt es ihn für sichere Stufen in fünf Kategorien", { practiceStats: true, tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const TITLE = "title-grandmaster";
    const hasTitle = profile => {
      state.profile = profile;
      return sb.getUnlockedAchievementTitles().some(title => title.id === TITLE);
    };
    const load = raw => sb.sanitizeUserProfile(sb.migrateUserProfileSchema(raw));
    const old = { schemaVersion: 17, name: "Mira", selectedTitleId: TITLE, achievements: { unlocked: { "solved-1000": 1700000000000, "day-time-120": 1700000000000 }, stats: { solvedCount: 1200, examsPassedTotal: 4 } } };

    const kept = load(old);
    assert.ok(hasTitle(kept));
    assert.ok(sb.getActiveProfileTitleLabel(), "Der gewählte Titel bleibt im Konto stehen");
    // Speichern, Sichern und Laden erhalten Titel und alten Meilenstein
    const prepared = sb.prepareProfileImport(sb.exportUserProfileJSON());
    assert.ok(hasTitle(prepared.profile));
    assert.equal(prepared.profile.achievements.unlocked["day-time-120"], 1700000000000);
    assert.ok(hasTitle(sb.prepareProfileImport(JSON.stringify({ app: "Lauschebaer", version: 2, profile: old })).profile), "Alte Sicherung");

    // Wer die 1.000 Aufgaben erst jetzt erreicht, bekommt den Meilenstein ohne den Titel
    const later = load({ ...old, achievements: { unlocked: {}, stats: { solvedCount: 999 } } });
    assert.ok(!hasTitle(later));
    sb.recordAchievementEvent({ type: "exercise-solved", mode: "solfege", streak: 1 });
    assert.ok(later.achievements.unlocked["solved-1000"]);
    assert.ok(!hasTitle(load(plain(later))));
    later.achievements.unlocked["mastered-areas"] = 1700000000000;
    assert.ok(hasTitle(later));
  });

  t.test("Meilenstein-Hinweis: kommt nach „Sitzt jetzt sicher“ und überschreibt „Schritt geschafft“ nicht", { tier: "fast", isolate: { lex: ["stageMoment"] } }, (ctx) => {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const toasts = [];
    const original = sb.showAppToast;
    sb.showAppToast = msg => { toasts.push(msg); dom.el("appToast").classList.add("is-visible"); };
    sb.announceForScreenReader = () => {};
    state.settings.language = "de";
    state.currentView = "exercise";
    try {
      state.settings.mode = "solfege";
      state.settings.solfegeDifficulty = 1;
      const key = sb.getPracticeNodeKeyFromSettings();
      state.profile.levelStats[key] = [19, (1 << 19) - 1, sb.getLevelStatsDay() - 1, 1, 0, 0, 0, 0];
      sb.recordExerciseStreakSuccess({ type: "solfege", targetItem: {} });
      assert.ok(state.profile.achievements.unlocked["mastered-first"], "Meilenstein mit derselben Antwort");
      assert.deepEqual(toasts, [], "Solange die Bühne die Stufe nennt, bleibt der Hinweis weg");
      timers.advance(6000);
      assert.equal(toasts.length, 1);
      assert.match(toasts[0], /^Meilenstein: /);

      // Ein sichtbarer Hinweis (mit „Weiter“) bleibt stehen, der nächste folgt danach
      sb.queueAppToast("Meilenstein: Test", "success", 3000);
      assert.equal(toasts.length, 1);
      sb.hideAppToast();
      timers.advance(300);
      assert.deepEqual(toasts.slice(1), ["Meilenstein: Test"]);
    } finally {
      sb.showAppToast = original;
    }
  });
};
