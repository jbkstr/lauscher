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
  function loadMascotPools() {
    const ctx = { console, Object, Array, Math, Number, String, JSON };
    vm.createContext(ctx);
    for (const rel of ["samples/mascot-start-bundle.js", "samples/mascot-bundle.js", "samples/mascot-hd-bundle.js", "samples/mascot-metal-bundle.js", "samples/mascot-metal-hd-bundle.js"]) {
      // const → var, damit die Bundles als Eigenschaften des Kontexts lesbar sind
      vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/^const /gm, "var "), ctx, { filename: rel });
    }
    vm.runInContext(fs.readFileSync(path.join(ROOT, "js/mascot-fx.js"), "utf8").replace(/^const MASCOT_FX_ANCHORS/m, "var MASCOT_FX_ANCHORS"), ctx, { filename: "js/mascot-fx.js" });
    return ctx;
  }

  runTest("Lachende Pose mit offenen Armen erscheint bei Freude und nie als Fehlerreaktion", () => {
    const ctx = loadMascotPools();
    vm.runInContext(fs.readFileSync(path.join(ROOT, "js/themes-mascot.js"), "utf8"), ctx);
    for (const [pool, get, index] of [
      [ctx.LAUSCHER_MASCOT_VARIANTS, ctx.getMascotVariantsForMood, 11],
      [ctx.LAUSCHER_MASCOT_HD_VARIANTS, ctx.getMascotHdVariantsForMood, 10]
    ]) {
      const laughing = pool.question[index];
      assert.ok(laughing && !get("question").includes(laughing));
      assert.equal(get("question").length, pool.question.length - 1);
      assert.equal(get("happy").filter(uri => uri === laughing).length, 1);
      assert.equal(get("happy").length, pool.happy.length + 1);
    }
    ctx.state = { settings: { theme: "metal" } };
    for (const key of ["happy", "question"]) {
      assert.deepEqual(ctx.getMascotVariantsForMood(key), ctx.LAUSCHER_MASCOT_METAL_VARIANTS[key]);
      assert.deepEqual(ctx.getMascotHdVariantsForMood(key), ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS[key]);
    }
  });

  runTest("Start-Posen: vor dem Nachladen hat jede Stimmung einen Bären, die Startseite einen sitzenden", () => {
    const ctx = loadMascotPools();
    vm.runInContext(fs.readFileSync(path.join(ROOT, "js/themes-mascot.js"), "utf8"), ctx);
    const all = ctx.LAUSCHER_MASCOT_VARIANTS;
    const seated = ctx.LAUSCHER_MASCOT_SEATED_URIS;
    for (const mood of ["idle", "listening"]) {
      assert.ok(all[mood].includes(seated[mood]), `Sitzende Pose „${mood}“ in mascot-start-bundle.js weicht von mascot-bundle.js ab: neu kopieren`);
    }
    ctx.LAUSCHER_MASCOT_VARIANTS = undefined;
    ctx.LAUSCHER_MASCOT_HD_VARIANTS = undefined;
    for (const mood of ["idle", "listening", "happy", "awaiting", "question", "thinking", "break"]) {
      assert.ok(all[mood].includes(ctx.getMascotAssetUri(mood)), `${mood}: Start-Pose fehlt`);
      assert.ok(ctx.getMascotAssetUri(mood, { slot: "tutorial" }), `${mood}: Korrektur-Pose fehlt`);
    }
    for (const mood of ["idle", "listening"]) {
      for (let i = 0; i < 4; i++) assert.equal(ctx.getMascotAssetUri(mood, { slot: "hero", forceRotate: true }) === seated[mood], true);
    }
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    assert.ok(html.indexOf('data-lazy-src="samples/mascot-start-bundle.js"') < html.indexOf('data-lazy-mascot="small" data-lazy-src="samples/mascot-bundle.js"'),
      "Start-Posen müssen vor den übrigen stehen, auch im Mobile-Bundle");
    assert.ok(!html.includes('<script src="samples/mascot-bundle.js">') && !html.includes('<script defer src="samples/mascot-bundle.js">'), "Die übrigen Posen dürfen den Start nicht aufhalten");
  });

  runTest("Bühnenrotation vor und nach HD: Lachen nur bei Freude, nie mit Fragezeichen", () => {
    const ctx = loadMascotPools();
    vm.runInContext(fs.readFileSync(path.join(ROOT, "js/themes-mascot.js"), "utf8"), ctx);
    const hd = ctx.LAUSCHER_MASCOT_HD_VARIANTS;
    ctx.LAUSCHER_MASCOT_HD_VARIANTS = undefined;
    const stage = { innerHTML: "", querySelectorAll: () => [], offsetWidth: 64 };
    ctx.document = { getElementById: () => null, createElementNS() { throw Error("Unerwartetes Zeichen"); } };
    const pick = (mood, options) => ctx.getMascotAssetUri(mood, { slot: "stage", ...options });
    for (const pool of [ctx.LAUSCHER_MASCOT_VARIANTS, hd]) {
      if (pool === hd) ctx.LAUSCHER_MASCOT_HD_VARIANTS = hd;
      const laughing = pool.question[pool === hd ? 10 : 11];
      for (const mood of ["question", "thinking", "happy"]) {
        const expected = mood === "happy" ? [...pool.happy, laughing] : pool[mood].filter(uri => uri !== laughing);
        const drawn = new Set();
        let last;
        for (let i = 0; i < expected.length; i++) {
          last = pick(mood, { forceRotate: true });
          assert.ok(last === pick(mood, { keepIfSameMood: true }));
          drawn.add(last);
          if (last === laughing) assert.equal(ctx.renderMascotFx(stage, mood, last), false);
        }
        assert.deepEqual(drawn, new Set(expected));
        assert.ok(last !== pick(mood), "Keine Wiederholung an der Grenze zweier Durchläufe");
      }
    }
    ctx.LAUSCHER_MASCOT_HD_VARIANTS = {};
    ctx.LAUSCHER_MASCOT_VARIANTS = undefined;
    assert.ok(pick("question") === ctx.LAUSCHER_MASCOT_DATA_URIS.question);
    assert.ok(!["quiyau9me", "1qfosbdorf"].includes(ctx.getMascotFxPoseKey(pick("question"))));
  });

  runTest("HD-Nachladen lässt die laufende Bühnenpose stehen, der nächste Wechsel nutzt HD", () => {
    const ctx = loadMascotPools();
    vm.runInContext(fs.readFileSync(path.join(ROOT, "js/themes-mascot.js"), "utf8"), ctx);
    const hd = ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS;
    ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS = undefined;
    ctx.state = { settings: { theme: "metal" } };
    ctx.escapeHtml = s => s;
    const stage = { innerHTML: "", querySelector: () => ({ getAttribute: () => "listening" }) };
    ctx.document = { getElementById: id => id === "stageMascotWrap" ? stage : null };
    ctx.rotateMascotSlot(stage, "listening", { slot: "stage" });
    const small = stage.innerHTML;
    assert.ok(ctx.LAUSCHER_MASCOT_METAL_VARIANTS.listening.some(uri => small.includes(uri)));
    ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS = hd;
    ctx.refreshVisibleHdMascots();
    assert.ok(stage.innerHTML === small);
    ctx.rotateMascotSlot(stage, "question", { slot: "stage" });
    assert.ok(hd.question.some(uri => stage.innerHTML.includes(uri)));
  });

  runTest("Notenrolle bleibt beim Grübeln, entfällt aber bei Fehlern – auch beim Wechsel derselben Stimmung", () => {
    for (const hd of [false, true]) {
      const ctx = loadMascotPools();
      vm.runInContext(fs.readFileSync(path.join(ROOT, "js/themes-mascot.js"), "utf8"), ctx);
      // Vor dem Nachladen verwendet auch die Bühne das Kleinbild.
      if (!hd) {
        ctx.LAUSCHER_MASCOT_HD_VARIANTS = undefined;
        ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS = undefined;
      }
      let wrong = false;
      ctx.document = { getElementById: id => id === "centralStageCard"
        ? { classList: { contains: cls => wrong && cls === "stage-wrong" } } : null };
      const pool = (hd ? ctx.LAUSCHER_MASCOT_HD_VARIANTS : ctx.LAUSCHER_MASCOT_VARIANTS).thinking;
      const stern = pool[hd ? 7 : 8];
      const draw = (slot, keepIfSameMood = false) => ctx.getMascotAssetUri("thinking", { slot, keepIfSameMood });
      const cycle = (slot, size) => new Set(Array.from({ length: size }, () => draw(slot)));
      assert.deepEqual(cycle("stage", pool.length), new Set(pool));
      assert.ok(pool.some(() => draw("stage") === stern));
      assert.ok(draw("stage", true) === stern);
      wrong = true;
      const next = draw("stage", true);
      assert.ok(next !== stern && next === draw("stage", true));
      const allowed = new Set(pool.filter(uri => uri !== stern));
      const rest = cycle("stage", allowed.size - 1);
      rest.add(next);
      assert.deepEqual(rest, allowed);
      assert.deepEqual(cycle("welcomeFirstSound", allowed.size), allowed);
      assert.deepEqual(cycle("tutorial", ctx.LAUSCHER_MASCOT_VARIANTS.thinking.length - 1),
        new Set(ctx.LAUSCHER_MASCOT_VARIANTS.thinking.filter((_, i) => i !== 8)));
      ctx.state = { settings: { theme: "metal" } };
      const metal = (hd ? ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS : ctx.LAUSCHER_MASCOT_METAL_VARIANTS).thinking;
      assert.deepEqual(cycle("stage", metal.length), new Set(metal));
    }
  });

  runTest("Maskottchen-Effekte: jede Lausch- & Frage-Pose hat einen Anker (js/mascot-fx.js)", () => {
    const ctx = loadMascotPools();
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

  t.test("Tutti Frutti steht frei neben Metal und behält die gewählte Darstellung", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const id = "tuttifrutti";
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const basic = html.slice(html.indexOf('id="themeList"'), html.indexOf('id="bonusThemeList"'));
    const cards = [...basic.matchAll(/<button[^>]*data-theme-choice="([\w-]+)"[^>]*>/g)];
    const metal = cards.findIndex(m => m[1] === "metal");
    assert.ok(metal >= 0);
    assert.equal(cards[metal + 1][1], id);
    assert.doesNotMatch(cards[metal + 1][0], /data-explorer-hide/);
    assert.equal(sb.getBonusThemeLockInfo(id).isBonus, false);
    for (const explorerMode of [false, true]) {
      appState.settings.explorerMode = explorerMode;
      for (const look of ["light", "dark", "system"]) {
        sb.setThemePreference(id);
        sb.setAppearancePreference(look);
        const effective = sb.resolveEffectiveAppearance(look);
        const root = sb.document.documentElement;
        assert.equal(root.getAttribute("data-theme"), id);
        assert.equal(root.getAttribute("data-appearance"), effective);
        assert.equal(sb.loadVisualPrefs().theme, id);
        assert.equal(sb.loadVisualPrefs().appearance, look);
        const key = sb.getCustomThemeStartTemplateKey();
        assert.equal(key, id + "-" + effective);
        assert.equal(getLex("CUSTOM_THEME_TEMPLATES")[key].bgBase, getLex("THEME_PALETTE_META")[id][effective].bg);
      }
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

  t.test("custom-theme-editor.js: Startvorlage, Kontrastformat, Entdecker-Filter & Slot-/Farb-Logik", { tier: "fast", lex: ["_customThemeTemplateKey"] }, (ctx) => {
    ctx.resetAppState();
    const dom = ctx.dom();

    // 1) getCustomThemeStartTemplateKey: passend zu Theme & Hell/Dunkel (inkl. dunkle Bonus- & eigene Themes)
    appState.settings.appearance = "light";
    appState.settings.theme = "metal";
    assert.equal(sb.getCustomThemeStartTemplateKey(), "metal-dark");
    appState.settings.theme = "mitternacht";
    assert.equal(sb.getCustomThemeStartTemplateKey(), "waldlichtung-dark");
    appState.settings.theme = "morgentau";
    assert.equal(sb.getCustomThemeStartTemplateKey(), "morgentau-light");
    appState.settings.appearance = "dark";
    assert.equal(sb.getCustomThemeStartTemplateKey(), "morgentau-dark");

    // 2) formatContrastRatioLabel: abgerundet auf 1 Nachkommastelle, Komma (DE) vs. Punkt (EN/JA), Minimum 1:1
    appState.settings.language = "de";
    assert.equal(sb.formatContrastRatioLabel(4.59), "4,5:1");
    assert.equal(sb.formatContrastRatioLabel(0.2), "1,0:1");
    appState.settings.language = "en";
    assert.equal(sb.formatContrastRatioLabel(7.18), "7.1:1");
    appState.settings.language = "ja";
    assert.equal(sb.formatContrastRatioLabel(4.52), "4.5:1");
    appState.settings.language = "de";

    // 3) Entdecker-Modus blendet metal-dark aus und korrigiert die ausgewählte Vorlage
    appState.settings.explorerMode = false;
    assert.ok(sb.getCustomThemeTemplateOptions().some(o => o.key === "metal-dark"));
    appState.settings.explorerMode = true;
    assert.equal(sb.getCustomThemeTemplateOptions().some(o => o.key === "metal-dark"), false);
    assert.notEqual(sb.getSelectedCustomThemeTemplateKey(), "metal-dark");
    appState.settings.explorerMode = false;

    // 4) Slot-Auswahl (Klemmung 0..2), Rollen-Toggle, RGB/Alpha-Klemmung & Speichern
    sb.selectCustomThemeEditorSlot(99);
    assert.equal(appState.customThemeEditor.slotIndex, 2);
    sb.selectCustomThemeEditorSlot(-5);
    assert.equal(appState.customThemeEditor.slotIndex, 0);

    sb.toggleCustomThemeRole("nonexistentRole");
    assert.equal(appState.customThemeEditor.activeRole, null);
    sb.toggleCustomThemeRole("bgBase");
    assert.equal(appState.customThemeEditor.activeRole, "bgBase");
    // Grauton behält bestehenden Hue bei, Kanalwerte werden sauber geklemmt
    appState.customThemeEditor.pickerHsv = { h: 210, s: 0.5, v: 0.5 };
    sb.setCustomThemeRoleColorFromRgba({ r: 128, g: 128, b: 128, a: 2.5 }, true);
    assert.equal(appState.customThemeEditor.pickerHsv.h, 210);
    assert.ok(typeof appState.customThemeEditor.colors.bgBase === "string" && appState.customThemeEditor.colors.bgBase.length > 0);
    sb.toggleCustomThemeRole("bgBase");
    assert.equal(appState.customThemeEditor.activeRole, null);

    // Speichern belegt Platz 0, aktiviert custom_1 und nutzt den Eingabenamen (leer → Standardname)
    const nameInput = dom.el("customThemeNameInput");
    nameInput.value = "  Mein Wald  ";
    const saved = sb.saveCustomThemeSlot();
    assert.equal(saved.id, "custom_1");
    assert.equal(saved.name, "Mein Wald");
    assert.equal(appState.profile.customThemes[0].id, "custom_1");
    assert.equal(appState.settings.theme, "custom_1");

    sb.selectCustomThemeEditorSlot(1);
    nameInput.value = "   ";
    const savedFallback = sb.saveCustomThemeSlot();
    assert.equal(savedFallback.id, "custom_2");
    assert.equal(savedFallback.name, "Eigenes Theme 2");
  });
};
