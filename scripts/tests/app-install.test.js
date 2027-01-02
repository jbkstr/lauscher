// Web-Version als App (js/app-install.js): Wann die Frage kommt, welche Anleitung zu welchem Browser gehört
// und was im Über-Fenster steht.
"use strict";

module.exports = (t) => {
  const { assert, sb } = t;
  t.suite("app-install");

  const UA = {
    ios27: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1",
    ios26: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1",
    ios18: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
    iosChrome: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/143.0.0.0 Mobile/15E148 Safari/604.1",
    iosInstagram: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 400.0",
    android: "Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36",
    androidWebView: "Mozilla/5.0 (Linux; Android 16; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36",
    macSafari: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15",
    windowsChrome: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
    windowsEdge: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
    androidFirefox: "Mozilla/5.0 (Android 16; Mobile; rv:146.0) Gecko/146.0 Firefox/146.0",
    macFirefox: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:146.0) Gecko/20100101 Firefox/146.0",
    windowsFirefox: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:162.0) Gecko/20100101 Firefox/162.0",
    windowsFirefoxOld: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0"
  };

  function withDevice(ctx, { ua, origin = "https://lauscher.app", standalone = false, practiced = false, onLine = true }, run) {
    const state = ctx.resetAppState();
    const saved = { navigator: sb.navigator, location: sb.window.location };
    sb.navigator = { userAgent: ua, platform: "", maxTouchPoints: 0, standalone, onLine };
    sb.window.location = { origin, hash: "", pathname: "/", search: "" };
    state.settings.explorerMode = false;
    state.profile.levelStats = practiced ? { "interval:interval-melodic:1": [5, 31, 1, 1, 0] } : {};
    sb.clearAppInstallChoice();
    try {
      run(state);
    } finally {
      sb.clearAppInstallChoice();
      sb.navigator = saved.navigator;
      sb.window.location = saved.location;
    }
  }
  const solve = (n) => { for (let i = 0; i < n; i += 1) sb.noteAppInstallPractice(); };
  const icons = (platform) => [...sb.getAppInstallSteps(platform)].map(step => step.icon);

  t.test("Als App: Die Frage kommt erst nach der ersten Übungsrunde und nur auf Handy und Tablet", { tier: "fast" }, (ctx) => {
    for (const ua of [UA.ios27, UA.android]) {
      withDevice(ctx, { ua }, () => {
        assert.equal(sb.shouldAskAppInstall(), false, "nie ohne Üben");
        solve(4);
        assert.equal(sb.shouldAskAppInstall(), false);
        solve(1);
        assert.equal(sb.shouldAskAppInstall(), true);
      });
    }
    for (const device of [
      { ua: UA.macSafari }, { ua: UA.windowsChrome }, { ua: UA.iosInstagram }, { ua: UA.androidWebView },
      { ua: UA.ios27, standalone: true }, { ua: UA.ios27, origin: "https://jbkstr.github.io" }
    ]) {
      withDevice(ctx, device, () => {
        solve(9);
        assert.equal(sb.shouldAskAppInstall(), false, JSON.stringify(device));
      });
    }
    withDevice(ctx, { ua: UA.ios27 }, (state) => {
      solve(9);
      state.settings.explorerMode = true;
      assert.equal(sb.shouldAskAppInstall(), false, "nicht im Entdecker-Modus");
    });
  });

  t.test("Als App: „Später“ fragt höchstens noch einmal, „Nein danke“ nie wieder", { tier: "fast" }, (ctx) => {
    withDevice(ctx, { ua: UA.ios27 }, () => {
      const today = sb.getLevelStatsDay();
      solve(9);
      sb.storeAppInstallChoice({ asks: 1, day: today, done: false });
      assert.equal(sb.shouldAskAppInstall(), false, "nicht am selben Tag");
      sb.storeAppInstallChoice({ asks: 1, day: today - 3, done: false });
      assert.equal(sb.shouldAskAppInstall(), true);
      sb.storeAppInstallChoice({ asks: 2, day: today - 90, done: false });
      assert.equal(sb.shouldAskAppInstall(), false, "nie ein drittes Mal");
      sb.storeAppInstallChoice({ asks: 1, day: today - 90, done: false });
      sb.finishAppInstallPrompt();
      assert.equal(sb.shouldAskAppInstall(), false);
      assert.deepEqual({ ...sb.loadAppInstallChoice() }, { asks: 1, day: today - 90, done: true });
    });
  });

  t.test("Als App: Die Schritte passen zu Browser und Speicher", { tier: "fast" }, (ctx) => {
    withDevice(ctx, { ua: UA.ios27 }, () => assert.deepEqual(icons("ios"), ["menu", "expand", "add", "check", "phone"], "iOS 27: zuerst „Mehr anzeigen“"));
    withDevice(ctx, { ua: UA.ios26 }, () => assert.deepEqual(icons("ios"), ["more", "add", "check", "phone"]));
    withDevice(ctx, { ua: UA.ios18 }, () => assert.deepEqual(icons("ios"), ["share", "add", "check", "phone"]));
    withDevice(ctx, { ua: UA.iosChrome }, () => assert.deepEqual(icons("ios"), ["share", "add", "check", "phone"]));
    withDevice(ctx, { ua: UA.iosInstagram }, () => assert.deepEqual(icons("ios"), ["browser"], "eingebettet zuerst in Safari öffnen"));
    // Eigener Speicher: mit Fortschritt zuerst sichern und am Ende laden
    withDevice(ctx, { ua: UA.ios27, practiced: true }, () => {
      const steps = [...sb.getAppInstallSteps("ios")];
      assert.equal(steps[0].backup, true);
      assert.match(steps.at(-1).text, /Sicherung laden|Load backup/);
    });
    withDevice(ctx, { ua: UA.macSafari, practiced: true }, () => assert.deepEqual(icons("desktop"), ["save", "share", "add", "check", "phone"]));
    // Gemeinsamer Speicher: keine Sicherung nötig
    withDevice(ctx, { ua: UA.android, practiced: true }, () => assert.deepEqual(icons("android"), ["dots", "add", "check"]));
    withDevice(ctx, { ua: UA.windowsChrome, practiced: true }, () => assert.deepEqual(icons("desktop"), ["add", "check"]));
    withDevice(ctx, { ua: UA.windowsEdge, practiced: true }, () => assert.deepEqual(icons("desktop"), ["add"]));
    withDevice(ctx, { ua: UA.windowsFirefox, practiced: true }, () => assert.deepEqual(icons("desktop"), ["add", "check"], "Firefox unter Windows installiert selbst"));
    // Sonst in Firefox am Computer: Umweg über Chrome oder Edge, der Fortschritt kommt nur mit einer Sicherung mit
    withDevice(ctx, { ua: UA.windowsFirefoxOld, practiced: true }, () => assert.deepEqual(icons("desktop"), ["save", "browser", "add", "phone"]));
    withDevice(ctx, { ua: UA.macFirefox }, () => assert.deepEqual(icons("desktop"), ["browser", "add"]));
    withDevice(ctx, { ua: UA.macFirefox, practiced: true }, () => assert.deepEqual(icons("desktop"), ["save", "browser", "add", "phone"]));
  });

  t.test("Als App: Das Über-Fenster empfiehlt je Gerät den passenden Weg", { tier: "fast" }, (ctx) => {
    const cases = [
      [{ ua: UA.ios27 }, true, false], [{ ua: UA.android }, true, true], [{ ua: UA.windowsChrome }, true, true],
      [{ ua: UA.ios27, standalone: true }, false, false], [{ ua: UA.android, standalone: true }, false, true],
      [{ ua: UA.ios27, origin: "https://jbkstr.github.io" }, false, false], [{ ua: UA.android, origin: "https://jbkstr.github.io" }, false, true]
    ];
    for (const [device, guide, android] of cases) {
      withDevice(ctx, device, () => {
        const dom = ctx.dom();
        const guideBtn = dom.el("guideStub");
        const androidBtn = dom.el("androidStub");
        const query = sb.document.querySelector;
        sb.document.querySelector = (sel) => sel.includes("install-guide") ? guideBtn : sel.includes("get-app") ? androidBtn : null;
        try {
          sb.renderAboutInstallEntry();
        } finally {
          sb.document.querySelector = query;
        }
        const label = JSON.stringify(device);
        assert.equal(!guideBtn.classList.contains("hidden"), guide, label);
        assert.equal(!androidBtn.classList.contains("hidden"), android, label);
        assert.equal(!dom.el("aboutInstallEntry").classList.contains("hidden"), guide || android, label);
      });
    }
  });

  t.test("Als App: Manifest für Firefox auf Android entspricht manifest.webmanifest, nur in den Theme-Farben", { tier: "fast" }, (ctx) => {
    const fs = require("fs");
    const path = require("path");
    const root = path.join(__dirname, "..", "..");
    const base = "https://lauscher.app/";
    const file = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
    const abs = value => new URL(value, base).href;
    assert.ok(!("theme_color" in file), "mit fester theme_color bliebe die Navigationsleiste in Chrome wohl immer hell");
    const { shortcuts, ...shared } = file;
    const expected = {
      ...shared, start_url: abs(file.start_url), scope: abs(file.scope),
      background_color: "#191C21", theme_color: "#191C21",
      icons: file.icons.map(icon => ({ ...icon, src: `${abs(icon.src)}?i=7` }))
    };
    assert.deepEqual(JSON.parse(JSON.stringify(sb.buildThemedManifest("#191C21", base, 7))), expected);
    const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
    assert.ok(/manifest-src 'self' data:;/.test(html), "ohne data: blockiert die CSP das Manifest");
    for (const [ua, expectedResult] of [[UA.androidFirefox, true], [UA.android, false], [UA.macFirefox, false], [UA.ios27, false]]) {
      withDevice(ctx, { ua }, () => assert.equal(sb.isFirefoxOnAndroid(), expectedResult, ua));
    }
  });

  t.test("Als App: Firefox auf Android bekommt nur bei neuer Farbe ein geändertes Manifest und offline nie", { tier: "fast" }, (ctx) => {
    const key = "lauschebaer_firefox_manifest_v1";
    const choose = color => JSON.parse(JSON.stringify(sb.chooseFirefoxManifest(color)));
    const ua = UA.androidFirefox;
    sb.localStorage.removeItem(key);
    try {
      withDevice(ctx, { ua }, () => {
        assert.equal(choose("#191C21").color, "#191C21");
        assert.equal(sb.localStorage.getItem(key), null, "im Browser nichts merken");
      });
      withDevice(ctx, { ua, onLine: false }, () => assert.equal(choose("#191C21"), null));
      withDevice(ctx, { ua, standalone: true, onLine: false }, () => assert.equal(choose("#191C21"), null, "offline ohne Vorgabe kein Manifest"));
      withDevice(ctx, { ua, standalone: true }, () => {
        const first = choose("#191C21");
        assert.notEqual(choose("#191C21").icon, first.icon, "Icon noch nicht bestätigt: neue Adresse");
        const dark = { ...choose("#191C21"), ok: true };
        assert.equal(sb.storeFirefoxManifestChoice(dark), true);
        assert.deepEqual(choose("#191C21"), dark, "gleiche Farbe, gleiches Manifest");
        sb.navigator.onLine = false;
        assert.deepEqual(choose("#FAF7F2"), dark, "offline bleibt das bisherige");
        sb.navigator.onLine = true;
        const light = choose("#FAF7F2");
        assert.equal(light.color, "#FAF7F2");
        assert.notEqual(light.icon, dark.icon, "neue Farbe, neue Icon-Adresse");
        assert.equal(light.ok, false);
      });
    } finally {
      sb.localStorage.removeItem(key);
    }
  });
};
