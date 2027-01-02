/**
 * Pull-to-Refresh (js/pull-refresh.js), manuelle PWA-Update-Installation (app.js)
 * und Android-APK-Versionscheck (.github/cloudflare/apk-download.js).
 */
"use strict";

const path = require("path");
const { pathToFileURL } = require("url");

module.exports = (t) => {
  const { assert, sb, getLex, ROOT } = t;
  const plain = value => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));
  const stub = (name, value) => { sb[name] = value; };

  t.suite("pull-refresh");

  t.test("Ansichten-Auswahl: nur übergreifende Ansichten erlaubt, Übungen, Werkzeuge, Artikel & Prüfung gesperrt", { tier: "fast" }, () => {
    const allowed = ["home", "category", "paths", "path-detail", "tools", "knowledge", "space"];
    const blocked = [
      "exercise", "warmup", "exam-setup", "exam-result", "category-help", "knowledge-detail",
      "metronome", "tuner", "freeplay", "fretboard", "circle", "capo", "nashville", "drone", "transpose", "piano-guide"
    ];
    for (const v of allowed) {
      assert.strictEqual(sb.isPullToRefreshView(v), true, `Übersicht „${v}“ muss erlaubt sein`);
    }
    for (const v of blocked) {
      assert.strictEqual(sb.isPullToRefreshView(v), false, `Ansicht „${v}“ muss gesperrt sein`);
    }
  });

  t.test("Gummiband-Physik & Wheel-Normierung: monoton, weich gedeckelt und einheitlich über deltaMode", { tier: "fast" }, () => {
    assert.strictEqual(sb.computePullRefreshOffset(0), 0);
    assert.strictEqual(sb.computePullRefreshOffset(-50), 0);
    const p1 = sb.computePullRefreshOffset(40);
    const p2 = sb.computePullRefreshOffset(120);
    const p3 = sb.computePullRefreshOffset(600);
    const maxPull = getLex("PTR_MAX_PULL_PX");
    assert.ok(p1 > 0 && p1 < p2 && p2 < p3 && p3 < maxPull, `Erwartet 0 < ${p1} < ${p2} < ${p3} < ${maxPull}`);
    // Abnehmende Steigung (Gummiband-Dämpfung)
    assert.ok((p2 - p1) / 80 < p1 / 40, "Widerstand muss mit zunehmendem Zug weicher abflachen");

    assert.strictEqual(sb.normalizeWheelDeltaY({ deltaY: -30, deltaMode: 0 }), -30);
    assert.strictEqual(sb.normalizeWheelDeltaY({ deltaY: -2, deltaMode: 1 }), -48);
    assert.strictEqual(sb.normalizeWheelDeltaY({ deltaY: -1, deltaMode: 2 }), -240);
    assert.strictEqual(sb.normalizeWheelDeltaY({ deltaY: NaN, deltaMode: 0 }), 0);
  });

  t.test("Android-APK-Metadaten: liest version/build direkt und fällt sauber auf Dateinamen zurück", { tier: "fast" }, () => {
    assert.deepStrictEqual(
      plain(sb.parseAndroidApkReleaseInfo({ version: "0.75.0-beta", build: 95, file: "lauscher-0.75.0-beta-build95-release.apk" })),
      { version: "0.75.0-beta", build: 95 }
    );
    // Ältere apk.json ohne version/build-Felder
    assert.deepStrictEqual(
      plain(sb.parseAndroidApkReleaseInfo({ file: "lauscher-0.74.1-beta-build94-release.apk", bytes: 123 })),
      { version: "0.74.1-beta", build: 94 }
    );
    assert.strictEqual(sb.parseAndroidApkReleaseInfo({ file: "ungueltig.apk" }), null);
    assert.strictEqual(sb.parseAndroidApkReleaseInfo(null), null);

    assert.strictEqual(sb.isNewerAndroidApkBuild(95, 94), true);
    assert.strictEqual(sb.isNewerAndroidApkBuild(94, 94), false);
    assert.strictEqual(sb.isNewerAndroidApkBuild(93, 94), false);
    assert.strictEqual(sb.isNewerAndroidApkBuild(0, 94), false);
  });

  t.test("Cloudflare-Worker (/android/apk.json): CORS nur für eigene Apps, no-cache und Fehlerpfade", { tier: "fast" }, async () => {
    const { default: worker } = await import(pathToFileURL(path.join(ROOT, ".github/cloudflare/worker.js")).href);
    const apkJson = JSON.stringify({
      version: "0.75.0-beta",
      build: 95,
      file: "lauscher-0.75.0-beta-build95-release.apk",
      bytes: 1234,
      sha256: "abc",
      parts: ["lauscher-0.75.0-beta-build95-release.apk.part1"]
    });
    let hasAsset = true;
    const env = {
      ASSETS: {
        fetch: async (url) => {
          if (String(url).endsWith("/android/apk.json") && hasAsset) {
            return new Response(apkJson, { status: 200, headers: { "Content-Type": "application/json" } });
          }
          return new Response("Not found", { status: 404 });
        }
      }
    };

    const call = (method, headers = {}) => worker.fetch(new Request("https://lauscher.app/android/apk.json", { method, headers }), env, {});

    // Android-App-Origin bekommt CORS + JSON + no-cache
    const appRes = await call("GET", { Origin: "https://localhost" });
    assert.strictEqual(appRes.status, 200);
    assert.strictEqual(appRes.headers.get("Access-Control-Allow-Origin"), "https://localhost");
    assert.strictEqual(appRes.headers.get("Vary"), "Origin");
    assert.strictEqual(appRes.headers.get("Cache-Control"), "no-cache");
    assert.strictEqual(appRes.headers.get("X-Robots-Tag"), "noindex");
    assert.strictEqual((await appRes.json()).build, 95);

    // Fremde Origin bekommt KEIN CORS
    const foreignRes = await call("GET", { Origin: "https://evil.example" });
    assert.strictEqual(foreignRes.status, 200);
    assert.strictEqual(foreignRes.headers.get("Access-Control-Allow-Origin"), null);

    // Preflight (OPTIONS) für eigene App
    const optRes = await call("OPTIONS", { Origin: "https://localhost" });
    assert.strictEqual(optRes.status, 204);
    assert.strictEqual(optRes.headers.get("Access-Control-Allow-Origin"), "https://localhost");
    assert.ok(optRes.headers.get("Access-Control-Allow-Methods").includes("GET"));

    // Andere Methode -> 405
    const postRes = await call("POST", { Origin: "https://localhost" });
    assert.strictEqual(postRes.status, 405);

    // Fehlende Datei -> 404 (weiterhin mit App-CORS, damit Client sauber erkennt)
    hasAsset = false;
    const missingRes = await call("GET", { Origin: "https://localhost" });
    assert.strictEqual(missingRes.status, 404);
    assert.strictEqual(missingRes.headers.get("Access-Control-Allow-Origin"), "https://localhost");
  });

  t.test("checkAndroidApkUpdate: erkennt neuere APK, aktuelle Fassung, Offline & Nicht-Android", { tier: "fast" }, async () => {
    const localBuild = getLex("LAUSCHER_VERSION").build;
    // Im Browser -> unsupported
    stub("isRunningInNativeApp", () => false);
    assert.strictEqual((await sb.checkAndroidApkUpdate()).status, "unsupported");

    // In der Android-App: neuere Version verfügbar
    stub("isRunningInNativeApp", () => true);
    stub("isAndroidNativeApp", () => true);
    stub("fetch", async () => ({
      ok: true,
      json: async () => ({ version: "9.9.0", build: localBuild + 1, file: `lauscher-9.9.0-build${localBuild + 1}-release.apk` })
    }));
    const newer = await sb.checkAndroidApkUpdate();
    assert.strictEqual(newer.status, "available");
    assert.strictEqual(newer.version, "9.9.0");
    assert.strictEqual(newer.build, localBuild + 1);

    // Gleiche Version -> current
    stub("fetch", async () => ({
      ok: true,
      json: async () => ({ version: getLex("LAUSCHER_VERSION").name, build: localBuild })
    }));
    assert.strictEqual((await sb.checkAndroidApkUpdate()).status, "current");

    // Netzwerfehler -> offline
    stub("fetch", async () => { throw new TypeError("offline"); });
    assert.strictEqual((await sb.checkAndroidApkUpdate()).status, "offline");
  });

  t.test("PWA-Update per Pull-to-Refresh: Safari-Installationsschutz, Warten auf Install & sofortiges SKIP_WAITING", { tier: "fast" }, async (ctx) => {
    const appState = ctx.resetAppState();
    const pwaState = getLex("_pwaUpdateState");
    const ss = sb.sessionStorage;
    ss.clear();

    // 1) Laufende Installation: darf KEIN reg.update() rufen (Safari-Regel), wartet auf installed
    let updateCalls = 0;
    const listeners = [];
    const installingWorker = {
      state: "installing",
      addEventListener(type, fn) { if (type === "statechange") listeners.push(fn); },
      removeEventListener(type, fn) {
        const idx = listeners.indexOf(fn);
        if (idx >= 0) listeners.splice(idx, 1);
      }
    };
    const reg1 = {
      active: {},
      installing: installingWorker,
      waiting: null,
      update: async () => { updateCalls++; }
    };
    pwaState.registration = reg1;
    pwaState.pendingWorker = null;
    stub("navigator", { serviceWorker: { controller: {}, getRegistration: async () => reg1 } });

    const phases = [];
    const pendingCheck = sb.checkForPwaUpdateNow({ onStateChange: p => phases.push(p), timeoutMs: 2000 });
    await Promise.resolve();
    assert.strictEqual(updateCalls, 0, "Safari-Regel: kein reg.update() während laufender Installation");
    assert.deepStrictEqual(phases, ["downloading"]);

    installingWorker.state = "installed";
    reg1.installing = null;
    reg1.waiting = installingWorker;
    listeners.slice().forEach(fn => fn());

    const checkRes = await pendingCheck;
    assert.strictEqual(checkRes.status, "ready");
    assert.strictEqual(checkRes.worker, installingWorker);

    // 2) Aktivieren auf erlaubter Übersichts-Ansicht (z. B. „space“): sendet SKIP_WAITING ohne onlyIfHidden + merkt Ansicht
    const posted = [];
    const readyWorker = { state: "installed", postMessage: msg => posted.push(msg) };
    appState.currentView = "space";
    const ok = sb.activateManualPwaUpdate(readyWorker, { returnTarget: { view: "space" } });
    assert.strictEqual(ok, true);
    assert.strictEqual(posted.length, 1);
    assert.deepStrictEqual(plain(posted[0]), { type: "SKIP_WAITING" });
    assert.deepStrictEqual(JSON.parse(ss.getItem(getLex("PWA_UPDATE_RETURN_VIEW_KEY"))), { view: "space" });

    // 3) In einer Übung bleibt Aktivierung gesperrt
    ss.clear();
    appState.currentView = "exercise";
    assert.strictEqual(sb.activateManualPwaUpdate(readyWorker), false);
    assert.strictEqual(posted.length, 1);

    // 4) Offline bei reg.update() -> status "offline"
    const regOffline = { active: {}, installing: null, waiting: null, update: async () => { throw new Error("network"); } };
    pwaState.registration = regOffline;
    assert.strictEqual((await sb.checkForPwaUpdateNow()).status, "offline");

    // 5) Kein Update nach reg.update() -> status "current"
    const regCurrent = { active: {}, installing: null, waiting: null, update: async () => {} };
    pwaState.registration = regCurrent;
    assert.strictEqual((await sb.checkForPwaUpdateNow()).status, "current");

    pwaState.registration = null;
    pwaState.pendingWorker = null;
    ss.clear();
  });

  t.test("summarizePullRefreshOutcome & executePullRefreshCycle: deckt Web/PWA, Android-APK, iOS & Offline ab", { tier: "fast" }, async () => {
    const fakeWorker = { postMessage() {} };
    const pwaReady = sb.summarizePullRefreshOutcome({ synced: true, result: "ok" }, { kind: "pwa", status: "ready", worker: fakeWorker });
    assert.strictEqual(pwaReady.phase, "updating");
    assert.strictEqual(pwaReady.applyPwaWorker, fakeWorker);

    const apkAvail = sb.summarizePullRefreshOutcome({ synced: true, result: "ok" }, { kind: "apk", status: "available", version: "0.75.0", build: 95 });
    assert.strictEqual(apkAvail.phase, "complete");
    assert.strictEqual(apkAvail.apkAvailable.version, "0.75.0");
    assert.ok(apkAvail.label.includes("0.75.0"));

    const syncOffline = sb.summarizePullRefreshOutcome({ synced: true, result: "offline" }, { kind: "pwa", status: "offline" });
    assert.strictEqual(syncOffline.phase, "offline");

    const syncOkCurrent = sb.summarizePullRefreshOutcome({ synced: true, result: "ok" }, { kind: "pwa", status: "current" });
    assert.strictEqual(syncOkCurrent.phase, "complete");
    assert.ok(syncOkCurrent.label.includes("·"));

    const syncOkIos = sb.summarizePullRefreshOutcome({ synced: true, result: "ok" }, { kind: "ios", status: "unsupported" });
    assert.strictEqual(syncOkIos.phase, "complete");
    assert.ok(!syncOkIos.label.includes("·"));

    const noSyncOffline = sb.summarizePullRefreshOutcome({ synced: false, result: "off" }, { kind: "apk", status: "offline" });
    assert.strictEqual(noSyncOffline.phase, "offline");

    // Ende-zu-Ende-Zyklus: Sync + Update laufen parallel
    let syncManualFlag = null;
    let pwaChecked = false;
    stub("isDeviceSyncOn", () => true);
    stub("runDeviceSync", async (opts) => { syncManualFlag = opts.manual; return { result: "ok" }; });
    stub("isRunningInNativeApp", () => false);
    stub("checkForPwaUpdateNow", async () => { pwaChecked = true; return { status: "current" }; });
    const cycleRes = await sb.executePullRefreshCycle();
    assert.strictEqual(syncManualFlag, true, "Pull-to-Refresh ruft runDeviceSync({ manual: true })");
    assert.strictEqual(pwaChecked, true);
    assert.strictEqual(cycleRes.phase, "complete");
  });
};
