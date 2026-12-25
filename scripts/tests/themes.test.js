/** Bestandstests für themes, mascot (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("themes");
  runTest("Kontrast der Instrumentenkürzel und der Fehlerflächen eigener Themes", () => {
    const lum = hex => sb.relativeLuminance(sb.parseCssColorToRgba(hex, "#000000")) + 0.05;
    function check(ink, background, label) {
      const a = lum(ink);
      const b = lum(background);
      assert.ok(Math.max(a, b) / Math.min(a, b) >= 4.5, `${label}: ${ink} auf ${background}`);
    }
    for (const meta of Object.values(getLex("SOUNDSTAGE_INSTRUMENT_META"))) {
      check(meta.ink || "#FFFFFF", meta.colorHex, meta.abbr);
    }
    for (const statusErr of ["#FFF0EF", "#760E11", "#D96B6B", "#777777"]) {
      const { cssVars } = sb.buildDerivedCustomThemeVars({ statusErr });
      check(cssVars["--on-error-accent"], cssVars["--status-err-text"], "Fehlerfläche");
    }
  });

  _tier = "standard";
  t.suite("themes");
  runTest("Hell/Dunkel folgt standardmäßig dem Gerät, bis der Nutzer selbst wählt", () => {
    const key = "lauschebaer_visual_prefs_v1";
    const profileKey = "lauschebaer_profile_v1";
    const saved = sb.localStorage.getItem(key);
    const savedProfile = sb.localStorage.getItem(profileKey);
    try {
      sb.localStorage.removeItem(key);
      sb.localStorage.removeItem(profileKey);
      assert.equal(sb.loadVisualPrefs().appearance, "system", "Erststart: wie das Gerät");
      sb.localStorage.setItem(profileKey, "{}");
      assert.equal(sb.loadVisualPrefs().appearance, "system", "Profil ohne gespeicherte Wahl: wie das Gerät");
      for (const val of ["light", "dark", "system"]) {
        sb.localStorage.setItem(key, JSON.stringify({ appearance: val }));
        assert.equal(sb.loadVisualPrefs().appearance, val, `gespeichertes „${val}“ bleibt`);
      }
      sb.localStorage.setItem(key, JSON.stringify({ appearance: "bogus" }));
      assert.equal(sb.loadVisualPrefs().appearance, "system");
    } finally {
      if (saved === null) sb.localStorage.removeItem(key); else sb.localStorage.setItem(key, saved);
      if (savedProfile === null) sb.localStorage.removeItem(profileKey); else sb.localStorage.setItem(profileKey, savedProfile);
    }

    // Das <head>-Skript muss denselben Standard nutzen
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    assert.ok(html.includes('prefs.appearance === "system") ? prefs.appearance : "system";'), "<head>-Skript: Standard muss „system“ sein");
  });

  runTest("Härtung: Eigene Themes setzen nur harmlose CSS-Variablen (JS & <head>-Skript gleich)", () => {
    const templates = getLex("CUSTOM_THEME_TEMPLATES");
    for (const [tplKey, colors] of Object.entries(templates)) {
      const built = sb.buildDerivedCustomThemeVars(colors);
      for (const [prop, val] of Object.entries(built.cssVars)) {
        assert.ok(sb.isSafeCustomThemeCssVar(prop, val), `Vorlage ${tplKey}: ${prop} = ${val} würde verworfen`);
      }
      assert.ok(/^#[0-9a-fA-F]{3,8}$/.test(built.metaBg), `Vorlage ${tplKey}: metaBg ${built.metaBg}`);
    }
    for (const bad of ["url(https://example.com/x.png)", "URL( //x )", "image-set(x)", "red; background: blue", "expression(alert(1))", "var(--x)", "\"quoted\""]) {
      assert.equal(sb.isSafeCustomThemeCssVar("--bg-base", bad), false, `sollte abgelehnt werden: ${bad}`);
    }
    assert.equal(sb.isSafeCustomThemeCssVar("color", "#fff"), false, "nur eigene CSS-Variablen (--…)");

    // Das Inline-Skript in index.html muss dieselben Regeln nutzen
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const pick = (name) => {
      const m = html.match(new RegExp(`var ${name} = (/.+?/[a-z]*);`));
      assert.ok(m, `${name} fehlt im <head>-Skript`);
      return m[1];
    };
    assert.equal(pick("CUSTOM_VAR_NAME_RE"), String(getLex("CUSTOM_THEME_VAR_NAME_RE")));
    assert.equal(pick("CUSTOM_VAR_VALUE_RE"), String(getLex("CUSTOM_THEME_VAR_VALUE_RE")));
    assert.equal(pick("CUSTOM_VAR_BLOCKED_RE"), String(getLex("CUSTOM_THEME_VAR_BLOCKED_RE")));
  });

  _tier = "standard";
  t.suite("mascot");
  runTest("Maskottchen-Effekte: jede Lausch- & Frage-Pose hat einen Anker (js/mascot-fx.js)", () => {
    const ctx = { console, Object, Array, Math, Number, String, JSON };
    vm.createContext(ctx);
    for (const rel of ["samples/mascot-bundle.js", "samples/mascot-hd-bundle.js", "samples/mascot-metal-bundle.js", "samples/mascot-metal-hd-bundle.js"]) {
      // const → var, damit die Bundles als Eigenschaften des Kontexts lesbar sind
      vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/^const /gm, "var "), ctx, { filename: rel });
    }
    vm.runInContext(fs.readFileSync(path.join(ROOT, "js/mascot-fx.js"), "utf8").replace(/^const MASCOT_FX_ANCHORS/m, "var MASCOT_FX_ANCHORS"), ctx, { filename: "js/mascot-fx.js" });
    const anchors = ctx.MASCOT_FX_ANCHORS;
    const used = new Set();
    const missing = [];
    const pools = {
      "Standard 168 px": ctx.LAUSCHER_MASCOT_VARIANTS,
      "Standard HD": ctx.LAUSCHER_MASCOT_HD_VARIANTS,
      "Metal 168 px": ctx.LAUSCHER_MASCOT_METAL_VARIANTS,
      "Metal HD": ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS
    };
    for (const [label, map] of Object.entries(pools)) {
      assert.ok(map, `${label}: Bundle fehlt`);
      for (const mood of ["listening", "question"]) {
        (map[mood] || []).forEach((uri, i) => {
          const key = ctx.getMascotFxPoseKey(uri);
          const a = anchors[key];
          if (!a) {
            missing.push(`${label} · ${mood} ${i + 1} (${key})`);
            return;
          }
          used.add(key);
          assert.ok(a.length === 3 && a[0] >= -5 && a[0] <= 105 && a[1] >= -5 && a[1] <= 105 && Math.abs(a[2]) === 1,
            `${label} · ${mood} ${i + 1}: Anker ${JSON.stringify(a)} ungültig`);
        });
      }
    }
    assert.deepEqual(missing, [], "Posen ohne Effekt-Anker – mit python3 scripts/mascot-fx-anchors.py ergänzen");
    const orphans = Object.keys(anchors).filter(k => !used.has(k));
    assert.deepEqual(orphans, [], "Anker ohne passende Pose (Pose ersetzt oder entfernt) aus MASCOT_FX_ANCHORS löschen");
  });

  // =====================================================

  _tier = "standard";
  t.suite("themes");
  runAsyncTest("syncNativeSystemBars: Statusleiste folgt Hell/Dunkel – auch in Bonus-Themes", async () => {
    const calls = [];
    const origCap = sb.window.Capacitor;
    const origTheme = sb.document.documentElement.getAttribute("data-theme");
    const origApp = sb.document.documentElement.getAttribute("data-appearance");
    sb.window.Capacitor = {
      Plugins: {
        SystemBars: {
          setStyle(opts) {
            calls.push({ ...opts });
            return Promise.resolve();
          }
        }
      }
    };
    try {
      sb.document.documentElement.setAttribute("data-theme", "waldlichtung");
      sb.document.documentElement.setAttribute("data-appearance", "light");
      sb.syncNativeSystemBars("light");
      await Promise.resolve();
      assert.deepEqual(calls, [{ style: "LIGHT" }], "Waldlichtung hell setzt LIGHT");

      // Ohne Deko-Leiste unter der Statusleiste folgen auch die Bonus-Themes nur Hell/Dunkel
      for (const theme of ["konzertsaal", "analogstudio"]) {
        for (const look of ["light", "dark"]) {
          calls.length = 0;
          sb.document.documentElement.setAttribute("data-theme", theme);
          sb.document.documentElement.setAttribute("data-appearance", look);
          sb.syncNativeSystemBars(look);
          await Promise.resolve();
          await Promise.resolve();
          assert.deepEqual(calls, [{ style: look === "dark" ? "DARK" : "LIGHT" }], `${theme} ${look} setzt nur die Basis`);
        }
      }

      calls.length = 0;
      sb.document.documentElement.setAttribute("data-theme", "klangkosmos");
      sb.document.documentElement.setAttribute("data-appearance", "dark");
      sb.syncNativeSystemBars("dark");
      await Promise.resolve();
      assert.deepEqual(calls, [{ style: "DARK" }], "Klangkosmos dunkel setzt nur DARK");
    } finally {
      sb.window.Capacitor = origCap;
      if (origTheme !== null) sb.document.documentElement.setAttribute("data-theme", origTheme);
      if (origApp !== null) sb.document.documentElement.setAttribute("data-appearance", origApp);
    }
  });

  t.test("Themes für Farbsehschwächen: Zeile direkt unter den Bonus-Themes, vier frei wählbare Karten, Zeile nennt das aktive Theme", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const ids = [...getLex("COLOR_VISION_THEMES")].map(item => item.id);

    const bonusEnd = html.indexOf("</button>\n                </div>", html.indexOf('id="bonusThemeList"'));
    const between = html.slice(bonusEnd, html.indexOf('id="settingsColorVisionRow"')).replace(/<!--[\s\S]*?-->/g, "").replace(/\s+/g, "");
    assert.equal(between, "</button></div><button", "Zwischen Bonus-Themes und Zeile steht noch etwas");
    const panel = html.slice(html.indexOf('data-settings-sub="color-vision"'), html.indexOf("<!-- /#settingsSubPane -->"));
    assert.deepEqual([...panel.matchAll(/data-theme-choice="([\w-]+)"/g)].map(m => m[1]), ids);
    assert.ok(sb.getSettingsSubViewTitle("color-vision"), "Unter-Ansicht ohne Titel");

    const dom = ctx.dom();
    const [active, sub, row] = ["settingsColorVisionActive", "settingsColorVisionSub", "settingsColorVisionRow"].map(id => dom.el(id));
    const themeAttr = () => sb.document.documentElement.getAttribute("data-theme");
    for (const explorerMode of [false, true]) {
      appState.settings.explorerMode = explorerMode;
      for (const { id, nameKey } of getLex("COLOR_VISION_THEMES")) {
        assert.equal(sb.getBonusThemeLockInfo(id).isBonus, false, `${id} darf keine Meilensteine brauchen`);
        for (const look of ["light", "dark"]) {
          sb.setThemePreference(id);
          sb.setAppearancePreference(look);
          assert.deepEqual([themeAttr(), sb.document.documentElement.getAttribute("data-appearance")], [id, look]);
          assert.equal(sb.loadVisualPrefs().theme, id, "Wahl übersteht den Neustart");
        }
        assert.equal(active.textContent, `Aktiv: ${sb.getStaticI18nText(nameKey)}`);
        assert.deepEqual([active, sub, row].map((el, i) => el.classList.contains(i === 2 ? "is-theme-active" : "hidden")), [false, true, true]);
      }
    }
    sb.setThemePreference("morgentau");
    assert.deepEqual([active, sub, row].map((el, i) => el.classList.contains(i === 2 ? "is-theme-active" : "hidden")), [true, false, false]);
  });
};
