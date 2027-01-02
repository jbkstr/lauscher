// Android-Homescreen-Widgets: Snapshot-Aufbau für alle 5 Widgets (Startseiten-Kombi, Übe-Übersicht,
// Weiterüben, Tagesrunde, Weiter im Lernpfad), Theme- & Farbauflösung, freiwillige Übungsstatistik,
// Datums-/Wochenwechsel-Felder, Sitzungsschutz beim Antippen, Capacitor-Bridge & Java-Sync-Parität.
"use strict";

const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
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

  t.test("Theme-Paletten: gültige Hex-Farben für alle eingebauten Themes, unabhängig vom App-Modus", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const themesToCheck = ["waldlichtung", "morgentau", "abenddaemmerung", "ambient", "metal", "mitternacht", "klangkosmos"];
    for (const themeId of themesToCheck) {
      state.settings.theme = themeId;
      state.settings.appearance = "system";
      const snap = sb.buildAndroidWidgetSnapshot(new Date(2026, 11, 26, 14, 0));
      assert.strictEqual(snap.schema, 1);
      assert.strictEqual(snap.theme, themeId);
      // Hell/Dunkel entscheidet allein das Gerät: Die Einstellung der App darf nichts am Snapshot ändern
      assert.ok(!("appearancePref" in snap) && !("effectiveAppearance" in snap));
      state.settings.appearance = "dark";
      assert.strictEqual(JSON.stringify(sb.buildAndroidWidgetSnapshot(new Date(2026, 11, 26, 14, 0))), JSON.stringify(snap));
      for (const palName of ["paletteLight", "paletteDark"]) {
        const pal = snap[palName];
        assert.ok(pal && typeof pal === "object", `${themeId}.${palName} fehlt`);
        for (const [k, v] of Object.entries(pal)) {
          assert.match(String(v), HEX_COLOR_RE, `${themeId}.${palName}.${k} kein gültiges Android-Hex: ${v}`);
        }
      }
    }
  });

  t.test("Theme-Farben kommen für Hell und Dunkel aus den Stylesheets, Gegenstücke bleiben lesbar", { tier: "fast" }, () => {
    assert.strictEqual(sb.matchWidgetRootSelector(":root", "metal", "dark"), 1);
    assert.strictEqual(sb.matchWidgetRootSelector(':root[data-theme="metal"][data-appearance="dark"]', "metal", "dark"), 3);
    assert.strictEqual(sb.matchWidgetRootSelector(':root[data-theme^="cvd-"]', "cvd-protan", "light"), 2);
    assert.strictEqual(sb.matchWidgetRootSelector(':root[data-theme="metal"]', "ambient", "dark"), -1);
    assert.strictEqual(sb.matchWidgetRootSelector(':root[data-theme="metal"] .card', "metal", "dark"), -1);

    const tokens = { "--surface-white": "#101010", "--surface-card": "var(--surface-white)", "--sage": "var(--fehlt, #123456)", "--border-soft": "rgba(1, 2, 3, 0.5)" };
    const palette = sb.buildWidgetPaletteFromTokens(tokens, true);
    assert.strictEqual(palette.surfaceCard, "#101010");
    assert.strictEqual(palette.sage, "#123456");
    assert.strictEqual(palette.borderSoft, "#80010203");
    assert.match(palette.inkPrimary, HEX_COLOR_RE, "Fehlende Variablen fallen auf die Waldlichtung zurück");
    const glass = sb.buildWidgetPaletteFromTokens({ "--bg-base": "#000000", "--surface-card": "rgba(255, 255, 255, 0.5)" }, true);
    assert.strictEqual(glass.surfaceCard, "#808080", "Durchscheinende Karten werden deckend");

    for (const dark of [true, false]) {
      const derived = sb.deriveWidgetCounterpartPalette(sb.buildWidgetPaletteFromTokens({}, !dark), dark);
      for (const [ink, ground] of [["sageStrong", "sageSoft"], ["lilacStrong", "lilacSoft"], ["peachStrong", "peachSoft"], ["inkPrimary", "sage"], ["btnPrimaryFg", "btnPrimaryBg"]]) {
        assert.ok(sb.contrastRatio(derived[ink], derived[ground]) >= 4.5, `Gegenstück ${dark ? "dunkel" : "hell"}: ${ink} auf ${ground}`);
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

  t.test("Übe-Übersicht respektiert freiwillige Übungsstatistik (aus vs. an) und liefert Tage & Monate für den Kalender", { tier: "standard" }, (ctx) => {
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
    assert.deepStrictEqual(Object.keys(offSnap.overview.days), []);
    assert.deepStrictEqual(Object.keys(offSnap.overview.months), []);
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
    assert.strictEqual(onSnap.overview.weekWeekdayLabels.length, 7);
    assert.deepStrictEqual(Object.keys(onSnap.overview.days), [day1, day2]);
    assert.deepStrictEqual(Object.keys(onSnap.overview.months), ["2026-12", "2027-01", "2027-02"]);
    assert.ok(onSnap.overview.months["2026-12"].title.includes("2026"));
    assert.ok(onSnap.overview.months["2026-12"].summary.includes("20"), "Aufgaben des Monats fehlen");
    assert.ok(onSnap.overview.months["2027-01"].summary.includes("0"));
    assert.ok(onSnap.overview.weekGoalShort.includes("2/3") && onSnap.overview.weekGoalEmptyShort.includes("0/3"));
    assert.strictEqual(onSnap.overview.weekStartDay, "2026-12-21");
    assert.strictEqual(onSnap.overview.weekEndDay, "2026-12-27");
    assert.ok(onSnap.overview.weekGoalLabel.includes("2") && onSnap.overview.weekGoalLabel.includes("3"));
    assert.ok(onSnap.overview.weekGoalEmptyLabel.includes("0") && onSnap.overview.weekGoalEmptyLabel.includes("3"));

    const [todayLevel, todayExam] = onSnap.overview.days[todayKey];
    assert.ok(todayLevel >= 1 && todayLevel <= 3, "Heutiger Tag muss Aktivitätsstufe 1–3 haben");
    assert.strictEqual(todayExam, 1, "Prüfungstag muss markiert sein");

    // Statistik wieder AUS, aber Altdaten behalten → Kalender bleibt sichtbar, Wochenziel pausiert
    sb.localStorage.setItem("lauschebaer_practice_stats_v1", "off");
    const legacySnap = sb.buildAndroidWidgetSnapshot(now);
    assert.strictEqual(legacySnap.overview.statsEnabled, false);
    assert.strictEqual(legacySnap.overview.showCalendar, true);
    assert.strictEqual(legacySnap.overview.weeklyGoal, 0);
    assert.strictEqual(Object.keys(legacySnap.overview.days).length, 2);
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
    assert.ok(syncSrc.includes("setTextZoom(100)"));
    assert.ok(syncSrc.includes('WIDGETS_JAVA_DIR="$REPO_ROOT/scripts/android/widgets"'));
    assert.ok(syncSrc.includes("LAUSCHER_WIDGET_RECEIVERS v3"));
    assert.ok(syncSrc.includes('android:launchMode="singleTask"'));
    assert.ok(storeSrc.includes("parseDayKeyToUtcDay("));
    assert.ok(storeSrc.includes("getDayOffset("));
    assert.ok(storeSrc.includes("getTodayIndexInWeek("));
  });

  t.test("App-Rückkehr: MainActivity zeichnet die WebView neu, bestehende Projekte bekommen die neue Vorlage", { tier: "fast" }, () => {
    const root = path.resolve(__dirname, "..", "..");
    const syncSrc = fs.readFileSync(path.join(root, "scripts", "sync-android.sh"), "utf8");
    const template = syncSrc.match(/cat > "\$MAIN_ACTIVITY" <<'EOF'\n([\s\S]*?)\nEOF\n/)[1];
    const checked = syncSrc.match(/! grep -q "(LAUSCHER_MAIN_ACTIVITY v\d+)" "\$MAIN_ACTIVITY"/)[1];
    // Ohne den geprüften Marker in der Vorlage würde jeder Sync die Datei neu schreiben
    assert.ok(template.includes(`${checked}:`), `Vorlage ohne Marker ${checked}`);
    assert.match(template, /void onResume\(\) \{[^}]*super\.onResume\(\);[^}]*wakeGuard\.onResume\(\);/);
    assert.match(template, /void onPause\(\) \{[^}]*wakeGuard\.onPause\(\);/);
    assert.ok(syncSrc.includes('cp "$WAKE_GUARD_SRC" "$ANDROID_JAVA_DIR/WebViewWakeGuard.java"'));
    assert.ok(fs.existsSync(path.join(root, "scripts", "android", "WebViewWakeGuard.java")));
  });

  t.test("App-Rückkehr: Fensterhintergrund folgt der Waldlichtung statt dem AppCompat-Grau", { tier: "fast" }, () => {
    const root = path.resolve(__dirname, "..", "..");
    const cssBases = [...fs.readFileSync(path.join(root, "css", "tokens-themes.css"), "utf8")
      .matchAll(/([^{}]*)\{[^{}]*?--bg-base:\s*(#[0-9A-Fa-f]{6})/g)];
    const windowColor = (dir) => fs.readFileSync(path.join(root, "scripts", "android", "res", dir, "app_window_colors.xml"), "utf8")
      .match(/name="lauscher_window_background">(#[0-9A-F]{6})</)[1];
    const darkDefault = cssBases.find(([, selector]) => selector.includes('data-appearance="dark"'));
    assert.strictEqual(windowColor("values"), cssBases[0][2]);
    assert.strictEqual(windowColor("values-night"), darkDefault[2]);

    // „--“ im Kommentar ist in XML verboten und lässt den Android-Build scheitern
    const resDir = path.join(root, "scripts", "android", "res");
    for (const rel of fs.readdirSync(resDir, { recursive: true }).filter(f => f.endsWith(".xml"))) {
      for (const [, comment] of fs.readFileSync(path.join(resDir, rel), "utf8").matchAll(/<!--([\s\S]*?)-->/g)) {
        assert.ok(!comment.includes("--") && !comment.endsWith("-"), `${rel}: „--“ im XML-Kommentar`);
      }
    }

    const syncSrc = fs.readFileSync(path.join(root, "scripts", "sync-android.sh"), "utf8");
    const script = syncSrc.match(/python3 - "\$STYLES_XML" <<'PYEOF'\n([\s\S]*?)\nPYEOF\n/)[1];
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lauscher-styles-"));
    try {
      const file = path.join(dir, "styles.xml");
      const style = (name, items) => `    <style name="${name}" parent="X">\n${items}    </style>\n`;
      const noTitle = '        <item name="windowNoTitle">true</item>\n';
      const splash = '        <item name="android:background">@drawable/splash</item>\n';
      const wanted = '        <item name="android:windowBackground">@color/lauscher_window_background</item>\n';
      const old = '        <item name="android:windowBackground">@color/old</item>\n';
      const wrap = (items) => `<resources>\n${style("AppTheme", noTitle)}${style("AppTheme.NoActionBar", items)}${style("AppTheme.NoActionBarLaunch", splash)}</resources>\n`;
      for (const before of [noTitle, old + noTitle, noTitle + wanted]) {
        fs.writeFileSync(file, wrap(before));
        execFileSync("python3", ["-", file], { input: script });
        assert.strictEqual(fs.readFileSync(file, "utf8"), wrap(noTitle + wanted));
      }
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  t.test("Alle 5 Android-Widgets: Provider, Renderer, Layouts, Drawables, R.*-Referenzen, RTL & A11y", { tier: "fast" }, () => {
    const root = path.resolve(__dirname, "..", "..");
    const widgetsDir = path.join(root, "scripts", "android", "widgets");
    const resDir = path.join(root, "scripts", "android", "res");
    const syncSrc = fs.readFileSync(path.join(root, "scripts", "sync-android.sh"), "utf8");

    const rendererSrc = fs.readFileSync(path.join(widgetsDir, "WidgetRenderer.java"), "utf8");
    const painterSrc = fs.readFileSync(path.join(widgetsDir, "WidgetPainter.java"), "utf8");
    for (const fn of ["buildContinue(", "buildDailyRound(", "buildPath(", "buildHome(", "buildOverview(", "createTargetPendingIntent(", "handleDateChangeBroadcast("]) {
      assert.ok(rendererSrc.includes(fn), `WidgetRenderer.java fehlt ${fn}`);
    }
    // Hell und Dunkel müssen beide mitreisen, sonst bleibt das Widget nach dem Umschalten des Geräts falsch gefärbt
    assert.match(rendererSrc, /setColorStateList\([^;]*bothModes \? light : single\(\)\)\.surfaceCard[^;]*bothModes \? dark : single\(\)\)\.surfaceCard/);
    assert.match(rendererSrc, /setIcon\([\s\S]{0,200}paint\(light[\s\S]{0,120}paint\(dark/);
    // DATE_CHANGED kommt seit Android 8 nicht mehr an, der Tageswechsel braucht den Wecker
    assert.ok(rendererSrc.includes("scheduleNewDayUpdate(context)"));

    const providers = [
      { cls: "LauscherHomeWidgetProvider", xml: "widget_info_home", label: "lauscher_widget_home_label" },
      { cls: "LauscherOverviewWidgetProvider", xml: "widget_info_overview", label: "lauscher_widget_overview_label" },
      { cls: "LauscherContinueWidgetProvider", xml: "widget_info_continue", label: "lauscher_widget_continue_label" },
      { cls: "LauscherDailyRoundWidgetProvider", xml: "widget_info_daily_round", label: "lauscher_widget_daily_round_label" },
      { cls: "LauscherPathWidgetProvider", xml: "widget_info_path", label: "lauscher_widget_path_label" }
    ];
    for (const p of providers) {
      const src = fs.readFileSync(path.join(widgetsDir, `${p.cls}.java`), "utf8");
      assert.ok(src.includes("onUpdate("), `${p.cls} fehlt onUpdate`);
      assert.ok(src.includes("onAppWidgetOptionsChanged("), `${p.cls} fehlt onAppWidgetOptionsChanged`);
      assert.ok(src.includes("onReceive("), `${p.cls} fehlt onReceive`);
      assert.ok(syncSrc.includes(`android:name=".${p.cls}"`), `${p.cls} fehlt im Manifest-Patch`);
      assert.ok(syncSrc.includes(`@xml/${p.xml}`), `${p.xml} fehlt im Manifest-Patch`);
      assert.ok(syncSrc.includes(`@string/${p.label}`), `${p.label} fehlt im Manifest-Patch`);
    }

    const staticTexts = {};
    require("vm").runInNewContext(fs.readFileSync(path.join(root, "i18n", "static.js"), "utf8"), { registerColocatedStatic: (texts) => Object.assign(staticTexts, texts) });

    // Alle definierten Ressourcen sammeln
    const drawables = new Set(fs.readdirSync(path.join(resDir, "drawable")).map(f => f.replace(/\.xml$/, "")));
    const layouts = new Set(fs.readdirSync(path.join(resDir, "layout")).map(f => f.replace(/\.xml$/, "")));
    const xmlInfos = new Set(fs.readdirSync(path.join(resDir, "xml")).map(f => f.replace(/\.xml$/, "")));
    const colorsXml = fs.readFileSync(path.join(resDir, "values", "widget_colors.xml"), "utf8");
    const nightColorsXml = fs.readFileSync(path.join(resDir, "values-night", "widget_colors.xml"), "utf8");
    const stringsDefault = fs.readFileSync(path.join(resDir, "values", "widget_strings.xml"), "utf8");
    const extractNames = (xml, tag) => new Set([...xml.matchAll(new RegExp(`<${tag}\\s+name="([^"]+)"`, "g"))].map(m => m[1]));
    const colorNames = extractNames(colorsXml, "color");
    const nightColorNames = extractNames(nightColorsXml, "color");
    const stringNames = extractNames(stringsDefault, "string");

    assert.deepStrictEqual([...nightColorNames].sort(), [...colorNames].sort(), "values-night/widget_colors.xml weicht von values/ ab");
    // Schnellzugriffe am App-Symbol liegen in eigenen Dateien (Sprachen prüft shared-links.test.js)
    const shortcutValues = name => fs.readFileSync(path.join(resDir, "values", name), "utf8");
    const knownColors = new Set([...colorNames, ...extractNames(shortcutValues("shortcut_colors.xml"), "color")]);
    const knownStrings = new Set([...stringNames, ...extractNames(shortcutValues("shortcut_strings.xml"), "string")]);

    // Alle 17 App-Sprachen (inkl. values-nb + values-no für Norwegisch auf Android) vollständig & aapt2-sicher
    const expectedLocaleDirs = [
      "values", "values-de", "values-en", "values-fr", "values-es", "values-it",
      "values-nl", "values-nb", "values-no", "values-pl", "values-tr", "values-uk",
      "values-ur", "values-ar", "values-sv", "values-da", "values-el", "values-fi", "values-pt", "values-ja", "values-cs", "values-ko", "values-hu"
    ];
    for (const dir of expectedLocaleDirs) {
      const strPath = path.join(resDir, dir, "widget_strings.xml");
      assert.ok(fs.existsSync(strPath), `Fehlende Sprachdatei: ${dir}/widget_strings.xml`);
      const xml = fs.readFileSync(strPath, "utf8");
      const names = extractNames(xml, "string");
      assert.deepStrictEqual([...names].sort(), [...stringNames].sort(), `${dir}/widget_strings.xml Schlüssel weichen von values/ ab`);
      for (const m of xml.matchAll(/<string\s+name="([^"]+)">([\s\S]*?)<\/string>/g)) {
        const [, key, val] = m;
        assert.ok(val.trim().length > 0, `${dir}/widget_strings.xml: leerer Wert für ${key}`);
        assert.ok(!/(?<!\\)'/.test(val), `${dir}/widget_strings.xml: unescaped ' in ${key} (bricht Android aapt2)`);
      }
    }

    // Alle Layouts & Provider-Infos auf gültige Referenzen, RemoteViews-Typen, RTL & A11y prüfen
    const xmlFiles = [];
    const layoutIds = new Set();
    for (const sub of fs.readdirSync(resDir)) {
      const subPath = path.join(resDir, sub);
      if (!fs.statSync(subPath).isDirectory()) continue;
      for (const f of fs.readdirSync(subPath)) {
        if (f.endsWith(".xml")) {
          const content = fs.readFileSync(path.join(subPath, f), "utf8");
          xmlFiles.push({ sub, name: f, content });
          if (sub === "layout") {
            for (const m of content.matchAll(/@\+id\/([a-zA-Z0-9_]+)/g)) layoutIds.add(m[1]);
          }
        }
      }
    }
    assert.ok(xmlFiles.length >= 40, `Erwartet >= 40 Widget-XML-Dateien, gefunden: ${xmlFiles.length}`);

    for (const f of xmlFiles) {
      assert.ok(f.content.startsWith("<?xml version=\"1.0\" encoding=\"utf-8\"?>"), `${f.sub}/${f.name} fehlt XML-Kopf`);
      for (const m of f.content.matchAll(/@(drawable|layout|color|string|xml)\/([a-zA-Z0-9_]+)/g)) {
        const [, kind, ref] = m;
        if (kind === "drawable") assert.ok(drawables.has(ref), `${f.sub}/${f.name}: unbekanntes @drawable/${ref}`);
        if (kind === "layout") assert.ok(layouts.has(ref), `${f.sub}/${f.name}: unbekanntes @layout/${ref}`);
        if (kind === "color") assert.ok(knownColors.has(ref), `${f.sub}/${f.name}: unbekanntes @color/${ref}`);
        if (kind === "string") assert.ok(knownStrings.has(ref), `${f.sub}/${f.name}: unbekanntes @string/${ref}`);
        if (kind === "xml") assert.ok(xmlInfos.has(ref), `${f.sub}/${f.name}: unbekanntes @xml/${ref}`);
      }
      if (f.sub === "layout") {
        assert.ok(!/ConstraintLayout|RecyclerView|CardView/.test(f.content), `${f.sub}/${f.name}: nicht RemoteViews-kompatible View-Klasse`);
        assert.ok(!/layout_marginLeft|layout_marginRight|paddingLeft|paddingRight/.test(f.content), `${f.sub}/${f.name}: Start/End statt Left/Right für RTL verwenden`);
        const imageTags = [...f.content.matchAll(/<ImageView\b[\s\S]*?\/>/g)].map(m => m[0]);
        for (const tag of imageTags) {
          assert.ok(tag.includes('android:importantForAccessibility="no"'), `${f.sub}/${f.name}: ImageView ohne importantForAccessibility="no"`);
        }
      }
    }

    // Randlos & saubere Ecken: Form am Wurzelelement, kein Außenabstand und kein Rahmen
    for (const name of ["widget_card.xml", "widget_home.xml"]) {
      const rootTag = /<FrameLayout[\s\S]*?>/.exec(xmlFiles.find(f => f.sub === "layout" && f.name === name).content)[0];
      assert.ok(rootTag.includes('android:id="@android:id/background"'), `${name}: Wurzel ohne @android:id/background`);
      assert.ok(rootTag.includes('android:clipToOutline="true"'), `${name}: Wurzel ohne clipToOutline`);
      assert.ok(!/android:padding|android:layout_margin/.test(rootTag), `${name}: Abstand am Rand lässt den Hintergrund durchscheinen`);
    }
    const fonts = new Set(fs.readdirSync(path.join(resDir, "font")).map(f => f.replace(/\.ttf$/, "")));
    for (const m of painterSrc.matchAll(/\bR\.(font|drawable)\.([a-zA-Z0-9_]+)/g)) {
      assert.ok((m[1] === "font" ? fonts : drawables).has(m[2]), `WidgetPainter.java: unbekanntes R.${m[1]}.${m[2]}`);
    }

    // Einstellungen je Widget: im Manifest, bei jedem Provider verlinkt, beim Entfernen aufgeräumt
    const configSrc = fs.readFileSync(path.join(widgetsDir, "WidgetConfigActivity.java"), "utf8");
    assert.ok(syncSrc.includes('android:name=".WidgetConfigActivity"') && syncSrc.includes("android.appwidget.action.APPWIDGET_CONFIGURE"));
    for (const p of providers) {
      const info = xmlFiles.find(f => f.sub === "xml" && f.name === `${p.xml}.xml`).content;
      assert.ok(info.includes('android:configure="de.jbkstr.lauscher.WidgetConfigActivity"'), `${p.xml}: Einstellungen fehlen`);
      assert.ok(info.includes('android:widgetFeatures="reconfigurable|configuration_optional"'), `${p.xml}: widgetFeatures fehlt`);
      assert.ok(fs.readFileSync(path.join(widgetsDir, `${p.cls}.java`), "utf8").includes("WidgetLook.delete("), `${p.cls}: onDeleted räumt nicht auf`);
    }
    assert.ok(configSrc.includes("background.addState(states[1], rounded(Color.TRANSPARENT"), "Ohne Form für nicht gewählte Felder verschwinden deren Bezeichnungen auf dem Gerät");
    assert.ok(rendererSrc.includes('"setImageAlpha", look.backgroundAlpha()'), "Deckkraft muss bei jedem Zeichnen gesetzt werden");
    // Wortlaut wie in den Einstellungen der App
    for (const [dir, lang] of [["values", "en"], ["values-de", "de"], ["values-el", "el"], ["values-da", "da"], ["values-fi", "fi"], ["values-pt", "pt"], ["values-ja", "ja"], ["values-cs", "cs"], ["values-ko", "ko"], ["values-hu", "hu"], ["values-ar", "ar"]]) {
      const xml = fs.readFileSync(path.join(resDir, dir, "widget_strings.xml"), "utf8");
      for (const [key, i18nKey] of [["hint", "settings.appearanceHint"], ["system", "settings.appearanceSystem"], ["light", "settings.appearanceLight"], ["dark", "settings.appearanceDark"]]) {
        const value = new RegExp(`name="lauscher_widget_look_${key}">([^<]*)<`).exec(xml)[1];
        assert.strictEqual(value, staticTexts[i18nKey][lang], `${dir}: lauscher_widget_look_${key}`);
      }
    }

    // Alle R.id.*, R.layout.*, R.color.*, R.string.* gegen echte XML-Ressourcen prüfen
    for (const m of (rendererSrc + configSrc).matchAll(/(?<!android\.)\bR\.(id|layout|color|string)\.([a-zA-Z0-9_]+)/g)) {
      const [, kind, ref] = m;
      if (kind === "id") assert.ok(layoutIds.has(ref), `Widget-Java: unbekannte R.id.${ref}`);
      if (kind === "layout") assert.ok(layouts.has(ref), `Widget-Java: unbekanntes R.layout.${ref}`);
      if (kind === "color") assert.ok(colorNames.has(ref), `Widget-Java: unbekannte R.color.${ref}`);
      if (kind === "string") assert.ok(stringNames.has(ref), `Widget-Java: unbekannter R.string.${ref}`);
    }
  });
};
