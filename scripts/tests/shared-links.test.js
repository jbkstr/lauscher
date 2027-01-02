// Geteilte Links (js/shared-links.js): Knopf „In der App öffnen“ im Browser, Empfang in den Apps und Einträge im Android-Projekt.
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

module.exports = (t) => {
  const { assert, sb, ROOT } = t;
  const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");
  const SYNC_CODE = "0123-4567-89AB-CDEF-GHJK-MNPQ";
  t.suite("shared-links");

  t.test("Knopf im Browser: auf Android mit Ausweg zur Downloadseite, sonst bleibt „Link kopieren“", { tier: "fast" }, () => {
    let platform = "android";
    let embedded = false;
    sb.getAppInstallPlatform = () => platform;
    sb.isEmbeddedBrowser = () => embedded;
    const hash = "#hw=m=interval-melodic&l=2&t=F%C3%BCr+dich%3B+Intent";
    const url = sb.getOpenInAppUrl(hash);
    // Android trennt am letzten „#“: davor steht die Adresse samt Link, danach das Ziel
    const cut = url.lastIndexOf("#");
    assert.strictEqual(url.slice(0, cut), `intent://open${hash}`);
    assert.strictEqual(url.slice(cut), "#Intent;scheme=lauscher;package=de.jbkstr.lauscher;S.browser_fallback_url=https%3A%2F%2Flauscher.app%2Fandroid;end");
    assert.strictEqual(sb.readSharedLinkHash(url.slice(0, cut).replace("intent:", "lauscher:")), hash, "die App liest denselben Link");
    for (const bad of ["", "#app", "#umzug", null]) assert.strictEqual(sb.getOpenInAppUrl(bad), "");
    embedded = true;
    assert.strictEqual(sb.getOpenInAppUrl(hash), "");
    embedded = false;
    for (platform of ["ios", "desktop", null]) assert.strictEqual(sb.getOpenInAppUrl(hash), "", String(platform));
  });

  t.test("Empfang: nur Lauscher-Adressen mit einem bekannten Link", { tier: "fast" }, () => {
    for (const ok of ["https://lauscher.app/#set=v=1", "https://lauscher.app#set=v=1", "https://lauscher.app/en#set=v=1", "https://lauscher.app/fr#set=v=1", "lauscher://open#set=v=1", "lauscher://open/#set=v=1"]) {
      assert.strictEqual(sb.readSharedLinkHash(ok), "#set=v=1", ok);
    }
    for (const bad of ["https://lauscher.app/", "https://lauscher.app/#app", "https://lauscher.app.example/#hw=m=x", "https://lauscher.app/android#hw=m=x", "https://lauscher.app/entdecken#hw=m=x",
      "lauscher://else#hw=m=x", "javascript:alert(1)#hw=m=x", "", undefined]) {
      assert.strictEqual(sb.readSharedLinkHash(bad), "", String(bad));
    }
  });

  t.test("Empfang: während des Starts wartet der Link, danach öffnet er seine Karte, eine Prüfung geht vor", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    t.getLex("_sharedLinksReady = false");
    const calls = [];
    let welcome = false;
    let languageOpen = false;
    sb.isDeviceSyncAvailable = () => true;
    sb.isWelcomeOnboardingOpen = () => welcome;
    sb.isWelcomeLanguageStepOpen = () => welcome && languageOpen;
    sb.keepDeviceSyncCodeForLater = code => calls.push(["sync später", code]);
    sb.keepHomeworkForLater = hw => calls.push(["Übung später", hw.mode]);
    sb.openDeviceSyncWithCode = code => calls.push(["sync", code]);
    sb.openHomeworkStartModal = hw => calls.push(["Karte", hw.mode || hw.kind]);
    sb.offerHomeworkInWelcome = hw => calls.push(["Assistent", hw.mode]);
    sb.showAppToast = (_text, kind) => calls.push(["Hinweis", kind]);
    const code = SYNC_CODE.replace(/-/g, "");
    const hw = "https://lauscher.app/#hw=m=interval-melodic&l=1";
    const sync = `lauscher://open#sync=${SYNC_CODE}`;
    const last = url => { calls.length = 0; sb.openSharedLinkFromSystem(url); return JSON.parse(JSON.stringify(calls)); };

    assert.deepStrictEqual(last(hw), [["Übung später", "interval-melodic"]]);
    assert.deepStrictEqual(last(sync), [["sync später", code]]);
    sb.markSharedLinksReady();
    assert.deepStrictEqual(last(hw), [["Karte", "interval-melodic"]]);
    assert.deepStrictEqual(last(sync), [["sync", code]]);
    assert.deepStrictEqual(last("https://lauscher.app/#hw=m=gibtsnicht"), []);
    welcome = true;
    assert.deepStrictEqual(last(hw), [["Assistent", "interval-melodic"]]);
    assert.deepStrictEqual(last(sync), [["sync", code]], "nach der Sprachwahl geht das Blatt gleich auf");
    languageOpen = true;
    assert.deepStrictEqual(last(sync), [["sync später", code]]);
    welcome = false;
    state.exam = { active: true };
    assert.deepStrictEqual(last(hw), [["Hinweis", "error"]]);
  });

  t.test("Adressen: geteilte Links ohne index.html, Wege in den Browser mit", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const saved = sb.window.location;
    try {
      sb.window.location = { protocol: "https:", hostname: "lauscher.app", origin: "https://lauscher.app", pathname: "/index.html" };
      assert.strictEqual(sb.getHomeworkShareBaseUrl(), "https://lauscher.app/");
      // Messenger lesen nur die Adresse: Jede Sprache teilt ihre eigene, damit die Vorschau passt
      const lang = state.settings.language;
      try {
        for (const code of ["en", "fr", "ar"]) {
          state.settings.language = code;
          for (const pathname of ["/", "/en"]) {
            sb.window.location.pathname = pathname;
            assert.strictEqual(sb.getHomeworkShareBaseUrl(), `https://lauscher.app/${code}`);
          }
        }
        assert.ok(sb.getDeviceSyncLink(SYNC_CODE.replace(/-/g, "")).startsWith("https://lauscher.app/#sync="), "ältere Android-Apps öffnen nur die Startadresse");
        for (const [pathname, lang] of [["/fr", "fr"], ["/en", "en"], ["/", "de"], ["/index.html", "de"], ["/entdecken", "de"]]) {
          sb.window.location.pathname = pathname;
          assert.strictEqual(sb.getFirstVisitLanguage(), lang, pathname);
        }
        sb.window.location.pathname = "/en";
        state.settings.language = "de";
        assert.strictEqual(sb.getHomeworkShareBaseUrl(), "https://lauscher.app/", "auf Deutsch auch von /en aus");
      } finally {
        state.settings.language = lang;
      }
    } finally {
      sb.window.location = saved;
    }
    // Die reine Startadresse gäbe Android an die App zurück
    assert.match(read("js/web-move.js"), /window\.open\(`\$\{WEB_MOVE_NEW_ORIGIN\}\/index\.html\$\{WEB_MOVE_HASH\}`/);
    assert.match(read("js/about-window.js"), /a\.href = `\$\{LAUSCHER_WEB_URL\}index\.html`/);
  });

  t.test("Android-Projekt: Aliase nur einmal, nur die Startadresse, abschaltbar getrennt vom App-Link", { tier: "fast" }, () => {
    const sync = read("scripts/sync-android.sh");
    const script = [...sync.matchAll(/python3 - "\$MANIFEST" <<'PYEOF'\n([\s\S]*?)\nPYEOF\n/g)].map(m => m[1]).find(s => s.includes("LAUSCHER_SHARED_LINKS"));
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lauscher-links-"));
    try {
      const file = path.join(dir, "AndroidManifest.xml");
      fs.writeFileSync(file, '<manifest xmlns:android="x">\n    <application>\n        <activity android:name=".MainActivity" />\n    </application>\n</manifest>\n');
      execFileSync("python3", ["-", file], { input: script });
      const once = fs.readFileSync(file, "utf8");
      execFileSync("python3", ["-", file], { input: script });
      assert.strictEqual(fs.readFileSync(file, "utf8"), once, "zweiter Lauf ändert nichts");
      execFileSync("python3", ["-c", "import sys,xml.dom.minidom as m; m.parse(sys.argv[1])", file]);
      assert.strictEqual(once.match(/<activity-alias/g).length, 2);
      assert.ok(once.includes('android:scheme="https" android:host="lauscher.app" android:path="/"'));
      assert.ok(once.includes('<data android:pathPattern="/.." />'));
      assert.ok(once.indexOf(".MainActivity") < once.indexOf("<activity-alias"), "das Ziel muss vor dem Alias stehen");
      const plugin = read("scripts/android/SharedLinksPlugin.java");
      assert.ok(once.includes(`android:name="${plugin.match(/WEB_LINK_ALIAS = "([^"]+)"/)[1]}"`));
      assert.ok(plugin.includes('@CapacitorPlugin(name = "LauscherSharedLinks")'));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
    assert.ok(sync.includes("registerPlugin(SharedLinksPlugin.class);"));
    assert.ok(sync.includes('cp "$SHARED_LINKS_SRC" "$ANDROID_JAVA_DIR/SharedLinksPlugin.java"'));
    assert.ok(read("scripts/sync-ios.sh").includes('"CFBundleURLSchemes": ["lauscher"]'));
    const [link] = JSON.parse(read(".github/cloudflare/assetlinks.json"));
    assert.strictEqual(link.target.package_name, "de.jbkstr.lauscher");
    assert.match(link.target.sha256_cert_fingerprints[0], /^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/);
  });

  t.test("Schnellzugriffe: gleiche Ziele in Web-App, Android und iOS, jedes davon bekannt", { tier: "fast" }, () => {
    const manifest = JSON.parse(read("manifest.webmanifest"));
    const web = manifest.shortcuts.map(s => s.url.replace("./#go=", ""));
    assert.deepEqual(web, ["open/round", "tool/tuner", "tool/metronome"]);
    for (const target of web) assert.ok(sb.parseGoTarget(`#go=${target}`), target);
    assert.strictEqual(sb.parseGoTarget("#go=open/exam"), null);
    assert.deepEqual([...read("scripts/android/res/xml/lauscher_shortcuts.xml").matchAll(/lauscher:\/\/open#go=([^"]+)"/g)].map(m => m[1]), web);
    const syncIos = read("scripts/sync-ios.sh");
    const block = syncIos.slice(syncIos.indexOf('"UIApplicationShortcutItems"'));
    assert.deepEqual([...block.slice(0, block.indexOf("PYEOF")).matchAll(/"((?:open|tool)\/[a-z]+)"\)/g)].map(m => m[1]), web);
    const languages = [...require("vm").runInContext("Object.keys(APP_LANGUAGES)", sb)].filter(lang => lang !== "de").sort();
    for (const shortcut of manifest.shortcuts) {
      assert.deepEqual(Object.keys(shortcut.name_localized).sort(), languages, shortcut.name);
      assert.ok(syncIos.includes(`"${shortcut.name_localized.en}"`), `iOS-Titel ist der englische Name: ${shortcut.name_localized.en}`);
      assert.ok(fs.existsSync(path.join(ROOT, shortcut.icons[0].src)), shortcut.icons[0].src);
      const key = path.basename(shortcut.icons[0].src, ".png").replace("shortcut-", "");
      for (const [lang, name] of [["de", shortcut.name], ...Object.entries(shortcut.name_localized)]) {
        const xml = read(`scripts/android/res/values-${lang}/shortcut_strings.xml`);
        assert.ok(xml.includes(`name="lauscher_shortcut_${key}">${name.replace(/'/g, "\\'")}<`), `${lang}: ${name}`);
      }
    }
  });

  t.test("iOS-Berechtigungstexte: jede Abfrage in allen Sprachen", { tier: "fast" }, () => {
    const texts = JSON.parse(read("scripts/ios/permission-texts.json"));
    const languages = [...require("vm").runInContext("Object.keys(APP_LANGUAGES)", sb)].sort();
    assert.deepEqual(Object.keys(texts).sort(), ["NSBluetoothAlwaysUsageDescription", "NSCameraUsageDescription", "NSMicrophoneUsageDescription"]);
    for (const [key, entries] of Object.entries(texts)) {
      assert.deepEqual(Object.keys(entries).sort(), languages, key);
      for (const [lang, text] of Object.entries(entries)) assert.ok(text.trim().length > 20, `${key} ${lang}`);
    }
  });

  t.test("Schnellzugriff bei offener Web-App: Der neue Teil ab „#“ öffnet das Ziel, andere Links bleiben unberührt", { tier: "fast" }, () => {
    const opened = [];
    sb.whenExerciseScriptsReady = fn => fn();
    sb.clearWebMoveHash = () => {};
    sb.openGoLinkFromSystem = hash => opened.push(hash);
    const original = sb.window.location.hash;
    try {
      for (const hash of ["#go=tool/tuner", "#hw=m=interval-melodic", ""]) {
        sb.window.location.hash = hash;
        sb.handleGoLinkHashChange();
      }
    } finally { sb.window.location.hash = original; }
    assert.deepEqual(opened, ["#go=tool/tuner"]);
  });

  t.test("Native Bausteine: Plugins sind registriert, alle Swift-Dateien haben eigene Kennungen", { tier: "fast" }, () => {
    const syncAndroid = read("scripts/sync-android.sh");
    assert.ok(syncAndroid.includes("registerPlugin(ScreenWakePlugin.class);") && syncAndroid.includes("android.app.shortcuts"));
    assert.ok(read("scripts/android/ScreenWakePlugin.java").includes('@CapacitorPlugin(name = "LauscherScreen")'));
    const syncIos = read("scripts/sync-ios.sh");
    const ids = [];
    for (const name of fs.readdirSync(path.join(ROOT, "scripts/ios")).filter(file => file.endsWith(".swift"))) {
      const entry = syncIos.match(new RegExp(`"${name}": \\("([0-9A-F]{24})", "([0-9A-F]{24})"\\)`));
      assert.ok(entry, `${name} fehlt in IDS (scripts/sync-ios.sh)`);
      ids.push(entry[1], entry[2]);
    }
    assert.strictEqual(new Set(ids).size, ids.length);
    const controller = read("scripts/ios/MidiInputPlugin.swift");
    for (const plugin of ["ScreenWakePlugin", "RawAudioTunerPlugin"]) assert.ok(controller.includes(`${plugin}()`), plugin);
    assert.ok(read("scripts/ios/ScreenWakePlugin.swift").includes('jsName = "LauscherScreen"'));
    assert.ok(syncIos.includes("LauscherBackupExclusion.install()"));
  });

  t.test("Fuzzing: fremde Origins, mutierte URLs & Steuerzeichen werden abgewiesen und werfen nie", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    sb.getAppInstallPlatform = () => "android";
    sb.isEmbeddedBrowser = () => false;
    const runs = ctx.iterations({ fast: 60, standard: 250, deep: 1000 });
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-._~:/?#[]@!$&'()*+,;=%\\ \t\r\n\u0000\uD83C";
    const randStr = (max) => {
      let s = "";
      for (let k = ctx.rng.int(0, max); k > 0; k--) s += chars[ctx.rng.int(0, chars.length - 1)];
      return s;
    };
    const validHashRe = /^#(hw|mix|set|sync)=/;
    const hostileBases = [
      "https://lauscher.app.evil.test/",
      "https://evil-lauscher.app/",
      "https://lauscher.app@evil.test/",
      "http://lauscher.app/",
      "javascript:alert(1)",
      "data:text/html,hi",
      "file:///lauscher.app/",
      "lauscher://evil/",
      "lauscher://open.evil/",
      "https://lauscher.app/android",
      "https://lauscher.app/entdecken",
      "https://lauscher.app/wissen/intervalle",
      "https://lauscher.app/en/android"
    ];

    for (let i = 0; i < runs; i++) {
      // 1) Feindliche oder ungültige Herkunft darf niemals einen Hash durchlassen
      const hostile = ctx.rng.pick(hostileBases) + ctx.rng.pick(["#hw=m=solfege&l=1", "#set=c=e1", "#sync=0123456789ABCDEFGHJKMNPQ", "#" + randStr(20)]);
      assert.strictEqual(sb.readSharedLinkHash(hostile), "", `Feindliche URL #${i}: ${hostile}`);

      // 2) Komplett mutierte URLs werfen nie und geben nur "" oder bekannte Hash-Präfixe zurück
      const wild = i % 3 === 0
        ? `https://lauscher.app/${randStr(12)}#${randStr(32)}`
        : i % 3 === 1
          ? `lauscher://${randStr(12)}#${randStr(32)}`
          : randStr(60);
      const parsed = sb.readSharedLinkHash(wild);
      assert.strictEqual(typeof parsed, "string", `Wild #${i}`);
      if (parsed !== "") assert.match(parsed, validHashRe, `Wild #${i}: ${parsed}`);

      // 3) getOpenInAppUrl wirft nie und baut nur gültige Intent-URLs
      const intent = sb.getOpenInAppUrl(i % 2 === 0 ? `#${randStr(30)}` : randStr(30));
      assert.strictEqual(typeof intent, "string");
      if (intent !== "") {
        assert.ok(intent.startsWith("intent://open#"), `Intent #${i}: ${intent}`);
        assert.ok(intent.endsWith(";package=de.jbkstr.lauscher;S.browser_fallback_url=https%3A%2F%2Flauscher.app%2Fandroid;end"), `Intent #${i}`);
      }
    }
  });
};
