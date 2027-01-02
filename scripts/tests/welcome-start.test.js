// Willkommens-Assistent, Schritt „Wie möchtest du anfangen?“ (js/onboarding.js, js/learning-paths.js): Jede Antwort zeigt nur
// ihre eigenen Fragen, höchstens drei passende Lernpfade, und nichts bleibt in Kraft, was man nicht mehr sieht.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, ROOT } = t;
  t.suite("onboarding");

  const INSTRUMENTS = [...getLex("PROFILE_INSTRUMENT_OPTIONS")];
  const FOCUSES = Object.keys(getLex("PROFILE_FOCUS_OPTIONS"));
  const ids = paths => Array.from(paths, entry => entry.id);

  /** Assistent auf Schritt 3, die Knöpfe in den beiden Listen lassen sich antippen */
  function withWizard(ctx, run) {
    const wizard = getLex("_welcomeOnboardingState"); // const-Objekt: Felder von Hand zurücksetzen
    const saved = { ...wizard };
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    ["prepareAudioNonBlocking", "prepareWelcomeMusic", "saveVisualPrefs"].forEach(name => { sb[name] = () => {}; });
    const lists = {};
    [["welcomePathList", "data-welcome-path", "welcomePath"], ["welcomeFocusList", "data-welcome-focus", "welcomeFocus"],
      ["welcomeGoalList", "data-welcome-goal", "welcomeGoal"]].forEach(([id, attr, key]) => {
      lists[id] = new Map();
      dom.el(id).querySelectorAll = () => {
        lists[id].clear();
        return [...dom.el(id).innerHTML.matchAll(new RegExp(`${attr}="([^"]*)" aria-pressed="(true|false)"`, "g"))].map(([, value, pressed]) => {
          const btn = { dataset: { [key]: value }, classList: { toggle: () => {} }, setAttribute: () => {}, pressed: pressed === "true", addEventListener: (_type, fn) => { btn.click = fn; } };
          lists[id].set(value, btn);
          return btn;
        });
      };
    });
    const shown = id => [...lists[id].keys()];
    const pressed = id => shown(id).filter(value => lists[id].get(value).pressed);
    const isVisible = id => !dom.el(id).classList.contains("hidden");
    const goTo = stepId => sb.goToWelcomeStep(sb.getActiveWelcomeWizardSteps().indexOf(stepId), { immediate: true });
    try {
      sb.openFirstRunOnboarding();
      goTo("welcomeStepFocus");
      run({ state, dom, wizard, lists, shown, pressed, isVisible, goTo });
    } finally {
      sb.clearWelcomeOnboardingTimers();
      Object.assign(wizard, saved);
    }
  }

  t.test("Entdecken: nur bekannte Ziele, einmalig und ohne Änderung der gewählten Stufe", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    state.currentView = "home";
    state.settings.solfegeDifficulty = 2;
    const opened = [];
    sb.switchView = view => opened.push([view, state.settings.mode]);
    for (const [scene, mode] of Object.entries({
      cadence: "cadence", rhythm: "rhythm-dictation", piano: "solfege", guitar: "tab-place", studio: "prod-balance"
    })) {
      sb.captureDiscoverTarget("#discover=" + scene);
      assert.equal(sb.openPendingDiscoverTarget(), true);
      assert.deepEqual(opened.pop(), ["exercise", mode]);
      assert.equal(sb.openPendingDiscoverTarget(), false);
    }
    assert.equal(state.settings.solfegeDifficulty, 2);
    for (const hash of ["#discover=other", "#discover=__proto__", "#discover=studio&level=9", "#app"]) {
      sb.captureDiscoverTarget(hash);
      assert.equal(sb.openPendingDiscoverTarget(), false);
    }
    state.settings.explorerMode = true;
    sb.captureDiscoverTarget("#discover=studio");
    assert.equal(sb.openPendingDiscoverTarget(), false);
    state.exam = { active: true };
    sb.captureDiscoverTarget("#discover=piano");
    assert.equal(sb.openPendingDiscoverTarget(), false);
    assert.deepEqual(opened, []);
  });

  t.test("Schritt 3: Die Vorschlagstabelle nennt nur echte Pfade, Instrumente und Schwerpunkte", { tier: "fast" }, () => {
    const fit = getLex("WELCOME_PATH_FIT");
    const known = ids(getLex("LEARNING_PATHS"));
    for (const [id, entry] of Object.entries(fit)) {
      assert.ok(known.includes(id), id);
      entry.instruments.forEach(name => assert.ok(INSTRUMENTS.includes(name), `${id}: ${name}`));
      entry.focuses.forEach(key => assert.ok(FOCUSES.includes(key) && key !== "allround", `${id}: ${key}`));
    }
    const tabs = sb.getLearningPathById("reading-tabs");
    assert.deepEqual([...fit["reading-tabs"].instruments], [...tabs.welcomeInstruments]);
  });

  t.test("Schritt 3: höchstens drei passende Lernpfade, die übrigen bleiben erreichbar", { tier: "fast" }, (ctx) => {
    const { profile } = ctx.resetAppState();
    const available = ids(sb.getAvailableLearningPaths());
    for (const instruments of [[], ...INSTRUMENTS.map(name => [name]), ["Klavier", "Gitarre"]]) {
      for (const focuses of FOCUSES.map(key => [key])) {
        Object.assign(profile, { instruments, focuses, focus: focuses[0] });
        const offer = sb.getWelcomePathOffer();
        const label = `${instruments.join() || "ohne Instrument"}, ${focuses}`;
        const suggested = ids(offer.suggested);
        const all = ids(offer.all);
        assert.ok(suggested.length >= 1 && suggested.length <= 3, `${label}: ${suggested}`);
        assert.deepEqual(all.slice(0, suggested.length), suggested, `${label}: Vorschläge stehen vorn`);
        const hidden = instruments.some(name => ["Gitarre", "Bass"].includes(name)) ? [] : ["reading-tabs"];
        assert.deepEqual([...all].sort(), available.filter(id => !hidden.includes(id)).sort(), label);
      }
    }
    const offerFor = (instruments, focuses) => {
      Object.assign(profile, { instruments, focuses, focus: focuses[0] });
      return ids(sb.getWelcomePathOffer().suggested);
    };
    assert.deepEqual(offerFor(["Klavier"], ["harmony"]), ["songs-by-ear", "jazz-ear", "theory-ear-3"]);
    assert.equal(offerFor([], ["melody"])[0], "choir-fit", "ohne Instrument zählt die Stimme");
  });

  t.test("Ziele für Neulinge: höchstens fünf Bilder, „Erst mal ausprobieren“ steht zuletzt und gilt ohne Tipp", {}, (ctx) => {
    withWizard(ctx, ({ state, dom, lists, shown, pressed, goTo }) => {
      const goalsFor = instruments => { state.profile.instruments = instruments; return ids(sb.getWelcomeGoals()); };
      assert.deepEqual(goalsFor(["Klavier"]), ["songs-by-ear", "first-year", "choir-fit", ""]);
      assert.deepEqual(goalsFor([]), ["songs-by-ear", "first-year", "choir-fit", ""]);
      assert.deepEqual(goalsFor(["Gitarre"]), ["songs-by-ear", "first-year", "reading-tabs", ""], "wer Gitarre spielt, sieht den Tab-Pfad sofort");
      assert.deepEqual(goalsFor(["Gesang", "Bass"]), ["songs-by-ear", "first-year", "choir-fit", "reading-tabs", ""]);
      state.profile.instruments = ["Klavier"];
      sb.chooseWelcomeStart("new");
      goTo("welcomeStepGoal");
      assert.deepEqual(pressed("welcomeGoalList"), [""]);
      lists.welcomeGoalList.get("choir-fit").click();
      assert.equal(sb.getActiveLearningPath()?.id, "choir-fit");
      goTo("welcomeStepGoal");
      assert.deepEqual(pressed("welcomeGoalList"), ["choir-fit"], "beim Zurückgehen noch gewählt");
      lists.welcomeGoalList.get("").click();
      assert.equal(sb.getActiveLearningPath(), null);
      assert.ok(shown("welcomeGoalList").length === 4 && dom.el("welcomeGoalList").innerHTML.includes("Beim Singen die Töne treffen"));
    });
  });

  t.test("Instrumentenfrage: Nichts ist vorausgewählt, „Kein Instrument“ gilt erst nach einem Tipp", { tier: "fast" }, (ctx) => {
    withWizard(ctx, ({ goTo, state }) => {
      const pills = new Map();
      const wrap = sb.document.getElementById("welcomeInstrumentsGroup");
      wrap.appendChild = btn => { pills.set(btn.dataset.welcomeInst, btn); };
      const active = () => [...pills].filter(([, btn]) => / active$/.test(btn.className)).map(([key]) => key);
      const tap = key => pills.get(key).listeners.click.forEach(fn => fn());
      state.profile = sb.createDefaultProfile();
      ["renderProfileAccountView", "renderHomeProfileGreeting"].forEach(name => { sb[name] = () => {}; });
      const create = sb.document.createElement;
      sb.document.createElement = () => ({ dataset: {}, listeners: { click: [] }, setAttribute: () => {}, addEventListener(type, fn) { this.listeners[type].push(fn); } });
      try {
        goTo("welcomeStepProfile");
        assert.deepEqual([active(), [...state.profile.instruments]], [[], []]);
        tap("none");
        assert.deepEqual(active(), ["none"]);
        tap("Gitarre");
        assert.deepEqual([active(), [...state.profile.instruments]], [["Gitarre"], ["Gitarre"]]);
        tap("Gitarre");
        assert.deepEqual(active(), []);
      } finally {
        sb.document.createElement = create;
      }
    });
  });

  t.test("Bilder im Assistenten: Jede Antwort und jedes Ziel hat eine Zeichnung", { tier: "fast" }, () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const inHtml = [...html.matchAll(/data-welcome-art="([^"]+)"/g)].map(match => match[1]);
    const goals = getLex("WELCOME_GOALS").map(goal => goal.id || "try");
    assert.deepEqual([...inHtml, ...goals].sort(), Object.keys(getLex("WELCOME_ART")).sort());
  });

  t.test("Schritt 3: Ein gewählter Pfad bleibt sichtbar und abwählbar, die Reihenfolge springt beim Tippen nicht", {}, (ctx) => {
    withWizard(ctx, ({ state, lists, shown, pressed, isVisible, dom }) => {
      state.profile.instruments = ["Gitarre"];
      sb.chooseWelcomeStart("known");
      const before = shown("welcomePathList");
      lists.welcomePathList.get(before[1]).click();
      assert.equal(sb.getActiveLearningPath()?.id, before[1]);
      assert.deepEqual(shown("welcomePathList"), before);
      assert.deepEqual(pressed("welcomePathList"), [before[1]]);
      lists.welcomePathList.get(before[1]).click();
      assert.equal(sb.getActiveLearningPath(), null, "zweiter Tipp wählt ab");

      assert.ok(isVisible("welcomePathMoreBtn"));
      assert.equal(dom.el("welcomePathMoreBtn").textContent, "Weitere Lernpfade ansehen");
      state.profile.instruments = ["Bass"];
      sb.setActiveLearningPathId("reading-tabs");
      state.profile.instruments = ["Streicher"];
      sb.renderWelcomeFocusStep();
      assert.ok(pressed("welcomePathList").includes("reading-tabs"), "auch wenn er nicht mehr zum Instrument passt");
      assert.equal(shown("welcomePathList").length, 3);
      lists.welcomePathList.get("reading-tabs").click();
      assert.ok(!shown("welcomePathList").includes("reading-tabs"));
    });
  });

  t.test("Schritt 3: Jede Antwort zeigt nur ihre Fragen. Beim Wechsel gilt nichts Verborgenes weiter und nichts geht verloren", {}, (ctx) => {
    withWizard(ctx, ({ state, lists, pressed, isVisible, wizard }) => {
      const blocks = () => ["welcomeFocusWrap", "welcomePathWrap"].filter(isVisible);
      const steps = () => sb.getActiveWelcomeWizardSteps().length;
      const base = steps();
      assert.deepEqual(blocks(), [], "erst nur die Frage");

      sb.chooseWelcomeStart("known");
      assert.deepEqual(blocks(), ["welcomeFocusWrap", "welcomePathWrap"]);
      lists.welcomeFocusList.get("rhythm").click();
      assert.deepEqual([[...state.profile.focuses], pressed("welcomeFocusList"), steps()], [["rhythm"], ["rhythm"], base]);

      lists.welcomePathList.get("first-year").click();

      sb.chooseWelcomeStart("new");
      assert.deepEqual(blocks(), []);
      assert.deepEqual([[...state.profile.focuses], state.profile.focus, steps()], [["allround"], "allround", base + 2], "mit Ziel und Klangpaaren");
      assert.equal(sb.getActiveLearningPath(), null, "der Pfad der anderen Antwort gilt nicht weiter");
      sb.setActiveLearningPathId("songs-by-ear");

      sb.chooseWelcomeStart("child");
      assert.deepEqual([sb.isExplorerModeEnabled(), sb.getActiveLearningPath(), steps()], [true, null, base + 1], "nur leichte Übungen, ohne Frage nach dem Ziel");
      sb.chooseWelcomeStart("child");
      assert.equal(sb.isExplorerModeEnabled(), true, "dieselbe Antwort noch einmal ändert nichts");

      sb.chooseWelcomeStart("new");
      assert.deepEqual([sb.isExplorerModeEnabled(), sb.getActiveLearningPath()?.id], [false, "songs-by-ear"]);
      sb.chooseWelcomeStart("known");
      assert.deepEqual([[...state.profile.focuses], pressed("welcomeFocusList"), steps()], [["rhythm"], ["rhythm"], base]);
      assert.equal(sb.getActiveLearningPath()?.id, "first-year");

      sb.openFirstRunOnboarding();
      assert.deepEqual([wizard.start, wizard.keptFocuses, Object.keys(wizard.keptPaths)], [null, null, []], "ein neuer Durchlauf fragt neu");
      assert.deepEqual(blocks(), []);
    });
  });

  t.test("Schritt 3: Weiter führt Neulinge zu Ziel und Klangpaaren, ohne Antwort geht es direkt zum Ende. Jeder Schritt beginnt oben", {}, (ctx) => {
    withWizard(ctx, ({ dom, wizard, goTo }) => {
      const clicks = {};
      const current = () => sb.getActiveWelcomeWizardSteps()[wizard.currentStep];
      dom.el("welcomeOnboarding")._welcomeWizardBound = false;
      ["welcomeFocusNextBtn", "welcomeGoalNextBtn", "welcomeBlocksNextBtn"].forEach(id => { dom.el(id).addEventListener = (_type, fn) => { clicks[id] = fn; }; });
      sb.bindWelcomeOnboardingControls();
      clicks.welcomeFocusNextBtn();
      assert.equal(current(), "welcomeStepStats", "ohne Antwort");
      goTo("welcomeStepFocus");
      sb.chooseWelcomeStart("new");
      dom.el("welcomeOnboarding").scrollTop = 300;
      clicks.welcomeFocusNextBtn();
      assert.equal(current(), "welcomeStepGoal");
      goTo("welcomeStepGoal");
      assert.equal(dom.el("welcomeOnboarding").scrollTop, 0);
      clicks.welcomeGoalNextBtn();
      assert.equal(current(), "welcomeStepBlocks");
      clicks.welcomeBlocksNextBtn();
      assert.equal(current(), "welcomeStepStats");
    });
  });

  t.test("Sprachauswahl: Die Sprachen sind echte Sprach-Links in einer benannten Gruppe", { tier: "fast" }, () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    assert.match(html, /id="welcomeLangList"[^>]*role="group" aria-labelledby="welcomeLangSub"/);
    const list = html.slice(html.indexOf('id="welcomeLangList"'), html.indexOf("</div>", html.indexOf('id="welcomeLangList"')));
    assert.ok(!/listitem/.test(list));
    // Die Liste steht fest im HTML, damit sie vor den Skripten erscheint und jede Sprachadresse verlinkt ist
    const rows = [...list.matchAll(/<a href="([^"]+)" hreflang="([^"]+)" class="welcome-lang-btn" data-welcome-lang="([^"]+)"><span class="welcome-lang-text" lang="([^"]+)"><span class="welcome-lang-name"><bdi>([^<]+)<\/bdi><\/span><span class="welcome-lang-tagline"><bdi>([^<]+)<\/bdi><\/span><\/span>/g)]
      .map(m => m.slice(1).join(" | "));
    const languages = getLex("APP_LANGUAGES");
    assert.deepEqual(rows, [...sb.getAvailableLanguages()].map(code => {
      const cfg = languages[code];
      const href = code === "de" ? "/" : `/${code}`;
      return [href, cfg.htmlLang, code, cfg.htmlLang, cfg.nativeName, cfg.tagline].join(" | ");
    }), "Sprachliste in index.html und APP_LANGUAGES (i18n.js) angleichen");
  });

  t.test("Sprachauswahl: Ein Tipp vor dem Laden der App gilt, sobald sie bereit ist", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const dom = ctx.dom();
    const btn = dom.el("earlyLanguageBtn");
    btn.dataset.welcomeLang = "fr";
    btn.classList.add("is-selected", "is-waiting");
    const list = dom.el("welcomeLangList");
    list.querySelector = sel => (sel === ".is-waiting" ? btn : null);
    list.querySelectorAll = () => [btn];
    const chosen = [];
    sb.selectWelcomeLanguage = (lang, el) => chosen.push([lang, el === btn]);
    sb.openFirstRunOnboarding();
    assert.deepEqual(chosen, [["fr", true]]);
    assert.ok(!btn.classList.contains("is-waiting"));
    sb.clearWelcomeOnboardingTimers();
  });
};
