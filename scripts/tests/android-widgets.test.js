// Android-Homescreen-Widgets: Snapshot-Aufbau für alle 5 Widgets (Startseiten-Kombi, Übe-Übersicht,
// Weiterüben, Tagesrunde, Weiter im Lernpfad), Theme- & Farbauflösung, freiwillige Übungsstatistik,
// Datums-/Wochenwechsel-Felder, Sitzungsschutz beim Antippen, Capacitor-Bridge & Java-Sync-Parität.
"use strict";

const fs = require("fs");
const path = require("path");

module.exports = (t) => {
  const { assert, sb } = t;

  t.suite("android-widgets");

  const HEX_COLOR_RE = /^#([0-9A-F]{6}|[0-9A-F]{8})$/;

  t.test("Farb-Normalisierung wandelt CSS-Formate sauber in Android-Hex um", { tier: "fast" }, () => {
    assert.strictEqual(sb.normalizeAndroidWidgetColor("#abc", "#000000"), "#AABBCC");
    assert.strictEqual(sb.normalizeAndroidWidgetColor("#3d405b", "#000000"), "#3D405B");
    // CSS #RRGGBBAA → Android #AARRGGBB
    assert.strictEqual(sb.normalizeAndroidWidgetColor("#3d405b80", "#000000"), "#803D405B");
    assert.strictEqual(sb.normalizeAndroidWidgetColor("rgb(61, 64, 91)", "#000000"), "#3D405B");
    assert.strictEqual(sb.normalizeAndroidWidgetColor("rgba(61, 64, 91, 0.5)", "#000000"), "#803D405B");
    assert.strictEqual(sb.normalizeAndroidWidgetColor("rgba(61, 64, 91, 1)", "#000000"), "#3D405B");
    assert.strictEqual(sb.normalizeAndroidWidgetColor("ungueltig", "#123456"), "#123456");
  });

  t.test("Theme-Paletten: gültige Hex-Farben für alle eingebauten Themes, System-Modus & Dunkel-Themes", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const themesToCheck = ["waldlichtung", "morgentau", "abenddaemmerung", "ambient", "metal", "mitternacht", "klangkosmos"];
    for (const themeId of themesToCheck) {
      state.settings.theme = themeId;
      state.settings.appearance = "system";
      const snap = sb.buildAndroidWidgetSnapshot(new Date(2026, 11, 26, 14, 0));
      assert.strictEqual(snap.schema, 1);
      assert.strictEqual(snap.theme, themeId);
      const isDarkOnly = themeId === "metal" || themeId === "mitternacht" || themeId === "klangkosmos";
      assert.strictEqual(snap.appearancePref, isDarkOnly ? "dark" : "system");
      for (const palName of ["paletteLight", "paletteDark"]) {
        const pal = snap[palName];
        assert.ok(pal && typeof pal === "object", `${themeId}.${palName} fehlt`);
        for (const [k, v] of Object.entries(pal)) {
          assert.match(String(v), HEX_COLOR_RE, `${themeId}.${palName}.${k} kein gültiges Android-Hex: ${v}`);
        }
      }
    }
  });

  t.test("Snapshot-Inhalte: Lernpfad, Tagesrunde, Gerade knifflig & RTL-Richtung", { practiceStats: true, tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const now = new Date(2026, 11, 26, 15, 30);
    ctx.clock.set(now.getTime());
    const todayKey = sb.getLocalDateKey(now.getTime());

    // 1. Neuer Nutzer vor erster Übung, ohne Lernpfad
    state.profile.hasPracticed = false;
    state.profile.learningPath = { activeId: "", startedDay: "" };
    const freshSnap = sb.buildAndroidWidgetSnapshot(now);
    assert.strictEqual(freshSnap.generatedDay, todayKey);
    assert.strictEqual(freshSnap.dir, "ltr");
    assert.strictEqual(freshSnap.continueCard.isFirstStart, true);
    assert.strictEqual(freshSnap.continueCard.target, "continue");
    assert.strictEqual(freshSnap.learningPath.visibleInHome, false);
    assert.strictEqual(freshSnap.learningPath.hasActive, false);
    assert.strictEqual(freshSnap.learningPath.target, "paths");
    assert.strictEqual(freshSnap.dailyRound.visibleInHome, false);
    assert.strictEqual(freshSnap.dailyRound.target, "continue");

    // 2. Aktiver Nutzer mit Lernpfad, heute abgeschlossener Tagesrunde und Wochenziel
    const availablePaths = sb.getAvailableLearningPaths();
    assert.ok(availablePaths.length > 0, "Mindestens ein Lernpfad erwartet");
    const firstPath = availablePaths[0];
    state.profile.hasPracticed = true;
    state.profile.learningPath = { activeId: firstPath.id, startedDay: todayKey };
    state.profile.weeklyGoalDays = 4;
    state.profile.achievements.stats.lastDailyRoundDay = todayKey;
    state.profile.achievements.stats.practiceDays = [todayKey];
    state.profile.achievements.stats.practiceDayCounts = { [todayKey]: 10 };
    state.profile.achievements.stats.practiceDaySeconds = { [todayKey]: 420 };
    state.settings.language = "de";

    const activeSnap = sb.buildAndroidWidgetSnapshot(now);
    assert.strictEqual(activeSnap.continueCard.isFirstStart, false);
    assert.strictEqual(activeSnap.learningPath.visibleInHome, true);
    assert.strictEqual(activeSnap.learningPath.hasActive, true);
    assert.strictEqual(activeSnap.learningPath.pathId, firstPath.id);
    assert.strictEqual(activeSnap.learningPath.target, `path:${firstPath.id}`);
    assert.ok(activeSnap.learningPath.pct >= 0 && activeSnap.learningPath.pct <= 100);
    assert.strictEqual(activeSnap.dailyRound.visibleInHome, true);
    assert.strictEqual(activeSnap.dailyRound.doneToday, true);
    assert.strictEqual(activeSnap.dailyRound.lastDoneDay, todayKey);
    assert.strictEqual(activeSnap.dailyRound.target, "round");
    assert.ok(activeSnap.dailyRound.subToday.includes("Heute geschafft"), "subToday sollte heutigen Abschluss nennen");
    assert.ok(!activeSnap.dailyRound.subNextDay.includes("Heute geschafft"), "subNextDay darf nicht veraltet sein");

    // 3. RTL-Sprache
    state.settings.language = "ar";
    const rtlSnap = sb.buildAndroidWidgetSnapshot(now);
    assert.strictEqual(rtlSnap.dir, "rtl");
  });

  t.test("Übe-Übersicht respektiert freiwillige Übungsstatistik (aus vs. an) und liefert 28-Tage-Raster", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const now = new Date(2026, 11, 26, 12, 0); // Samstag, 26.12.2026
    ctx.clock.set(now.getTime());
    const todayKey = sb.getLocalDateKey(now.getTime());

    // Standard: Übungsstatistik AUS, keine Altdaten
    sb.localStorage.removeItem("lauschebaer_practice_stats_v1");
    state.profile.achievements.stats.practiceDays = [];
    state.profile.achievements.stats.practiceDayCounts = {};
    state.profile.achievements.stats.practiceDaySeconds = {};
    state.profile.weeklyGoalDays = 3;

    const offSnap = sb.buildAndroidWidgetSnapshot(now);
    assert.strictEqual(offSnap.overview.statsEnabled, false);
    assert.strictEqual(offSnap.overview.showCalendar, false);
    assert.strictEqual(offSnap.overview.weeklyGoal, 0);
    assert.deepStrictEqual([...offSnap.overview.recentDays], []);
    assert.ok(offSnap.overview.noStatsTitle.length > 0);
    assert.strictEqual(offSnap.overview.target, "space:overview");

    // Jetzt Übungsstatistik EIN
    sb.localStorage.setItem("lauschebaer_practice_stats_v1", "on");
    const day1 = "2026-12-21"; // Montag der Woche
    const day2 = todayKey;     // Samstag der Woche
    state.profile.achievements.stats.practiceDays = [day1, day2];
    state.profile.achievements.stats.practiceDayCounts = { [day1]: 5, [day2]: 15 };
    state.profile.achievements.stats.practiceDaySeconds = { [day1]: 120, [day2]: 900 };
    state.profile.examHistory = [{ completedAt: now.getTime(), score: 90, passed: true }];

    const onSnap = sb.buildAndroidWidgetSnapshot(now);
    assert.strictEqual(onSnap.overview.statsEnabled, true);
    assert.strictEqual(onSnap.overview.showCalendar, true);
    assert.strictEqual(onSnap.overview.weeklyGoal, 3);
    assert.strictEqual(onSnap.overview.weekPracticedCount, 2);
    assert.strictEqual(onSnap.overview.weekDayPracticed.length, 7);
    assert.strictEqual(onSnap.overview.weekWeekdayLabels.length, 7);
    assert.strictEqual(onSnap.overview.recentDays.length, 28);
    assert.strictEqual(onSnap.overview.weekStartDay, "2026-12-21");
    assert.strictEqual(onSnap.overview.weekEndDay, "2026-12-27");
    assert.ok(onSnap.overview.weekGoalLabel.includes("2") && onSnap.overview.weekGoalLabel.includes("3"));
    assert.ok(onSnap.overview.weekGoalEmptyLabel.includes("0") && onSnap.overview.weekGoalEmptyLabel.includes("3"));

    const todayCell = onSnap.overview.recentDays.find(c => c.day === todayKey);
    assert.ok(todayCell, "Heutiger Tag muss im 28-Tage-Raster liegen");
    assert.ok(todayCell.lvl >= 1 && todayCell.lvl <= 3, "Heutiger Tag muss Aktivitätsstufe 1–3 haben");
    assert.strictEqual(todayCell.exam, true, "Prüfungstag muss markiert sein");
  });

  t.test("Fortschrittshinweise aus: blendet Gerade knifflig und Wochenziel in Tagesrunde aus", { practiceStats: true, tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const now = new Date(2026, 11, 26, 12, 0);
    ctx.clock.set(now.getTime());
    state.profile.hasPracticed = true;
    state.profile.weeklyGoalDays = 3;
    state.profile.showProgressHints = false;

    const snap = sb.buildAndroidWidgetSnapshot(now);
    assert.strictEqual(snap.tricky.visibleInHome, false);
    assert.ok(!snap.dailyRound.subToday.includes("Woche:"), "Wochenstand darf bei deaktivierten Hinweisen nicht erscheinen");
  });

  t.test("openAndroidWidgetTarget routet alle Ziele und schützt laufende Sitzungen", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    state.profile.hasPracticed = true;

    const calls = [];
    sb.switchView = (view) => { calls.push(`view:${view}`); state.currentView = view; };
    sb.openDailyRoundStart = () => calls.push("dailyRoundStart");
    sb.openLearningPathDetail = (id) => calls.push(`pathDetail:${id}`);
    sb.openLearningPathsOverview = () => calls.push("pathsOverview");
    sb.launchHomeFirstPathStep = () => false;
    sb.startFocusDrill = (spot) => calls.push(`drill:${spot.mode}`);

    // 1. Weiterüben
    calls.length = 0;
    assert.strictEqual(sb.openAndroidWidgetTarget("continue"), true);
    assert.deepStrictEqual(calls, ["view:exercise"]);

    // 2. Tagesrunde
    calls.length = 0;
    assert.strictEqual(sb.openAndroidWidgetTarget("round"), true);
    assert.deepStrictEqual(calls, ["view:home", "dailyRoundStart"]);

    // 3. Bekannter Lernpfad vs. unbekannter Pfad
    const firstPath = sb.getAvailableLearningPaths()[0];
    calls.length = 0;
    assert.strictEqual(sb.openAndroidWidgetTarget(`path:${firstPath.id}`), true);
    assert.deepStrictEqual(calls, [`pathDetail:${firstPath.id}`]);

    calls.length = 0;
    assert.strictEqual(sb.openAndroidWidgetTarget("path:existiert-nicht"), true);
    assert.deepStrictEqual(calls, ["pathsOverview"]);

    // 4. Übe-Übersicht im Konto
    calls.length = 0;
    assert.strictEqual(sb.openAndroidWidgetTarget("space:overview"), true);
    assert.deepStrictEqual(calls, ["view:space"]);

    // 5. Gerade knifflig (mit Spot)
    sb.getTrickySpots = () => [{ mode: "intervals", a: "M3", b: "m3", score: 5 }];
    calls.length = 0;
    assert.strictEqual(sb.openAndroidWidgetTarget("tricky"), true);
    assert.deepStrictEqual(calls, ["drill:intervals"]);

    // 6. Sitzungsschutz: aktive Prüfung, Tagesrunde, Metronom oder anderes Modal blockieren
    calls.length = 0;
    const prevExam = state.exam;
    state.exam = { active: true };
    assert.strictEqual(sb.openAndroidWidgetTarget("continue"), false);
    state.exam = prevExam;

    const prevDailyRound = state.dailyRound;
    state.dailyRound = { active: true };
    assert.strictEqual(sb.openAndroidWidgetTarget("space:overview"), false);
    state.dailyRound = prevDailyRound;

    state.metronome.running = true;
    assert.strictEqual(sb.openAndroidWidgetTarget("round"), false);
    state.metronome.running = false;

    sb.getOpenModalName = () => "settings";
    assert.strictEqual(sb.openAndroidWidgetTarget("continue"), false);
    assert.deepStrictEqual(calls, [], "Bei geschützter Sitzung darf kein Routing stattfinden");

    // 7. Liegen gebliebenes dailyRound-Modal darf geschlossen werden
    let closedModal = false;
    sb.getOpenModalName = () => "dailyRound";
    sb.setModalVisibility = (val) => { if (val === null) closedModal = true; };
    sb.replaceAppHistory = () => {};
    assert.strictEqual(sb.openAndroidWidgetTarget("space:overview"), true);
    assert.strictEqual(closedModal, true);
    assert.deepStrictEqual(calls, ["view:space"]);
  });

  t.test("Capacitor-Bridge: Kaltstart-Pending-Action, Live-Event, Signatur-Deduplizierung & Reset", {
    tier: "standard",
    lex: ["_androidWidgetSyncTimer", "_androidWidgetLastSignature", "_androidWidgetListenerBound", "_androidWidgetPendingCheckDone"]
  }, async (ctx) => {
    const state = ctx.resetAppState();
    state.profile.hasPracticed = true;

    const updates = [];
    let cleared = 0;
    let listenerCb = null;
    const routed = [];
    sb.switchView = (v) => routed.push(`view:${v}`);
    sb.openDailyRoundStart = () => routed.push("round");

    const mockPlugin = {
      updateSnapshot: ({ payload }) => { updates.push(JSON.parse(payload)); return Promise.resolve({ ok: true }); },
      clearSnapshot: () => { cleared += 1; return Promise.resolve({ ok: true }); },
      consumePendingAction: () => Promise.resolve({ target: "round" }),
      addListener: (name, cb) => { if (name === "widgetAction") listenerCb = cb; }
    };
    sb.getCapacitorNativePlugin = (name) => (name === "LauscherWidgets" ? mockPlugin : null);

    sb.initAndroidWidgets();
    await new Promise(resolve => setImmediate(resolve));

    assert.strictEqual(updates.length, 1, "Initialer Snapshot muss gesendet werden");
    assert.deepStrictEqual(routed, ["view:home", "round"], "Pending-Action vom Kaltstart muss ausgeführt werden");

    // Identischer Snapshot wird per Signatur unterdrückt
    const sentAgain = await sb.syncAndroidWidgetsNow();
    assert.strictEqual(sentAgain, false);
    assert.strictEqual(updates.length, 1);

    // Änderung erzwingt neuen Snapshot
    state.settings.theme = "morgentau";
    const sentChanged = await sb.syncAndroidWidgetsNow();
    assert.strictEqual(sentChanged, true);
    assert.strictEqual(updates.length, 2);
    assert.strictEqual(updates[1].theme, "morgentau");

    // Live-Event beim Warmstart
    routed.length = 0;
    assert.ok(typeof listenerCb === "function", "widgetAction-Listener muss gebunden sein");
    listenerCb({ target: "space:overview" });
    assert.deepStrictEqual(routed, ["view:space"]);

    // App-Reset leert Snapshot
    sb.clearAndroidWidgetSnapshot();
    assert.strictEqual(cleared, 1);
  });

  t.test("Java-Plugin, Snapshot-Store und sync-android.sh bleiben konsistent", { tier: "fast" }, () => {
    const root = path.resolve(__dirname, "..", "..");
    const pluginSrc = fs.readFileSync(path.join(root, "scripts", "android", "widgets", "LauscherWidgetsPlugin.java"), "utf8");
    const storeSrc = fs.readFileSync(path.join(root, "scripts", "android", "widgets", "WidgetSnapshotStore.java"), "utf8");
    const syncSrc = fs.readFileSync(path.join(root, "scripts", "sync-android.sh"), "utf8");

    assert.ok(pluginSrc.includes('@CapacitorPlugin(name = "LauscherWidgets")'));
    assert.ok(pluginSrc.includes("public void updateSnapshot("));
    assert.ok(pluginSrc.includes("public void clearSnapshot("));
    assert.ok(pluginSrc.includes("public void consumePendingAction("));
    assert.ok(pluginSrc.includes("dispatchFromIntent("));
    assert.ok(storeSrc.includes('PREFS_NAME = "lauscher_widgets_v1"'));
    assert.ok(storeSrc.includes("isDailyRoundDoneToday("));
    assert.ok(storeSrc.includes("isWithinSnapshotWeek("));
    assert.ok(syncSrc.includes("LauscherWidgetsPlugin.class"));
    assert.ok(syncSrc.includes("LauscherWidgetsPlugin.dispatchFromIntent("));
    assert.ok(syncSrc.includes("LAUSCHER_TEXT_ZOOM_LOCK v2"));
    assert.ok(syncSrc.includes('WIDGETS_JAVA_DIR="$REPO_ROOT/scripts/android/widgets"'));
  });
};
