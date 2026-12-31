// Eigene Antwort-Auswahl (js/answer-selection.js): wo es sie gibt, was dann gefragt wird, Grenzen, Wertung und Fenster.
"use strict";

const { duplicates } = require("./lib/invariants.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("answer-selection");
  const REGISTRY = getLex("EXERCISE_MODE_REGISTRY");
  // Hörübungen mit festen Antworten. Eine neue gehört dazu, sobald ihr Generator limitAnswerPool() nutzt.
  const MODES = [
    "cadence", "cadence-minor", "modulation", "cadence-endings", "cadence-endings-minor",
    "interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone", "interval-custom", "intonation",
    "chord-arp-up", "chord-arp-down", "interval-chords", "jazz-voicings", "chord-inversions", "solfege",
    "rhythm-meter", "rhythm-groove", "prod-tone", "prod-eq-noise", "modes-scale", "modes-char", "modes-cadence"
  ];

  function open(ctx, mode = "interval-harmonic", level = 5, settings = {}) {
    const state = ctx.resetAppState();
    state.currentView = "exercise";
    setLevel(state, mode, level, settings);
    return state;
  }

  function setLevel(state, mode, level, settings = {}) {
    const levelKey = REGISTRY[mode].levelSettingKey;
    Object.assign(state.settings, settings, { mode }, levelKey ? { [levelKey]: level } : {});
    sb.generateExercise();
  }

  /** Alle Übungen und Stufen, Kadenzen zusätzlich mit wechselndem gesuchtem Takt */
  function eachLevel(visit, modes = MODES) {
    for (const mode of modes) {
      for (const level of REGISTRY[mode].levels) {
        const isCadence = mode === "cadence" || mode === "cadence-minor";
        for (const cadencePos of isCadence ? ["last", "random"] : ["last"]) visit(mode, level, { cadencePos }, `${mode}:${level}${isCadence ? `:${cadencePos}` : ""}`);
      }
    }
  }

  /** Antworten, die auf dem Bildschirm zur Wahl stehen (Tonstufen: Tasten der Klaviatur) */
  function offeredKeys(ex) {
    if (ex.type !== "solfege") return [...ex.choices];
    return [...sb.getSolfegeScaleSteps(ex.tonality, ex.scale)].filter(step => ex.activeSemitones.includes(step.semitones)).map(step => step.key);
  }

  t.test("Auswahl: in jeder Hörübung mit festen Antworten, sobald es auf der Stufe mehr als zwei gibt", { tier: "fast" }, ctx => {
    const state = open(ctx);
    const found = new Set();
    eachLevel((mode, level, settings, label) => {
      setLevel(state, mode, level, settings);
      const ex = state.currentExercise;
      if (ex.answerPool) {
        found.add(mode);
        assert.ok(ex.answerPool.length > 2, `${label}: zu kleine Auswahl`);
        assert.equal(ex.answerSelection, null, `${label}: ohne eigene Auswahl kommen alle dran`);
        // Kadenzen am Schluss zeigen auch Akkorde, die dort nie gesucht sind (z. B. der Quartsextvorhalt)
        const offered = offeredKeys(ex);
        const neverAsked = offered.filter(key => !ex.answerPool.includes(key));
        assert.deepEqual([...ex.answerPool], offered.filter(key => ex.answerPool.includes(key)), `${label}: andere Reihenfolge als die Antworten`);
        assert.ok(!neverAsked.length || /^cadence(-minor)?:[15]:last$/.test(label), `${label}: „${neverAsked}“ lässt sich nicht wählen`);
      } else if (MODES.includes(mode)) {
        assert.ok(offeredKeys(ex).length <= 2, `${label}: Pille „Auswahl“ fehlt`);
      }
    }, Object.keys(REGISTRY));
    assert.deepEqual([...found].sort(), [...MODES].sort());
  });

  t.test("Auswahl: gefragt und angezeigt werden nur die gewählten Antworten, jede etwa gleich oft", { tier: "standard" }, ctx => {
    const state = open(ctx);
    const perKey = ctx.iterations({ standard: 45, deep: 150 });
    const pairs = { tasks: 0, repeats: 0 };
    eachLevel((mode, level, settings, label) => {
      sb.setAnswerSelection([]);
      setLevel(state, mode, level, settings);
      const pool = [...(state.currentExercise.answerPool || [])];
      if (!pool.length) return;
      const size = pool.length > 3 && ctx.rng() < 0.5 ? 3 : 2;
      const wanted = new Set();
      while (wanted.size < size) wanted.add(ctx.rng.pick(pool));
      const keys = pool.filter(key => wanted.has(key));
      sb.setAnswerSelection([...keys].reverse());
      const asked = Object.fromEntries(keys.map(key => [key, 0]));
      let previous = null;
      for (let i = 0; i < perKey * size; i++) {
        const ex = state.currentExercise;
        const target = ex.type === "solfege" ? ex.reviewKey : (ex.targetItem?.key ?? ex.reviewKey);
        assert.ok(keys.includes(target), `${label}: „${target}“ steht nicht in ${keys}`);
        assert.deepEqual(offeredKeys(ex).sort(), [...keys].sort(), `${label}: angezeigte Antworten`);
        assert.deepEqual([...ex.answerSelection], keys, label);
        assert.deepEqual([...ex.answerPool], pool, `${label}: wählbar bleiben alle`);
        asked[target] += 1;
        if (size === 2 && previous) {
          pairs.tasks += 1;
          if (target === previous) pairs.repeats += 1;
        }
        previous = target;
        // Fehler, Schwächen-Gewichte und „erst später wieder“ dürfen die nächste Lösung nicht verraten
        if (ctx.rng() < 0.5) sb.noteSessionReviewAnswer(ex, false, keys.find(key => key !== target));
        else sb.noteSessionReviewAnswer(ex, true);
        sb.generateExercise();
      }
      for (const key of keys) assert.ok(asked[key] >= perKey / 2, `${label}: „${key}“ nur ${asked[key]} von ${perKey * size} Mal`);
    });
    // Bei zwei Antworten muss die vorige genauso oft wiederkommen wie die andere
    const share = pairs.repeats / pairs.tasks;
    assert.ok(share > 0.45 && share < 0.55, `Wiederholungen bei zwei Antworten: ${Math.round(share * 100)} %`);
  });

  t.test("Auswahl: In Kadenzen gilt sie nur für den gesuchten Takt, und der Takt verrät die Antwort nicht", { tier: "standard" }, ctx => {
    const state = open(ctx, "cadence", 4, { cadencePos: "random" });
    sb.setAnswerSelection(["ii", "vi"]);
    const others = new Set();
    for (let i = 0; i < 40; i++) {
      const ex = state.currentExercise;
      ex.bars.forEach((bar, index) => { if (index !== ex.targetIndex) others.add(bar.key); });
      sb.generateExercise();
    }
    assert.ok([...others].some(key => !["ii", "vi"].includes(key)), "die übrigen Takte brauchen andere Akkorde");
    for (const [mode, suspension] of [["cadence", "I64"], ["cadence-minor", "i64"]]) {
      setLevel(state, mode, 5, { cadencePos: "random" });
      const { answerPool } = state.currentExercise;
      assert.ok(answerPool.includes(suspension), `${mode}: ${suspension}`);
      sb.setAnswerSelection([suspension, answerPool[0]]);
      for (let i = 0; i < 30; i++) {
        assert.notEqual(state.currentExercise.targetIndex, 3, "im letzten Takt schiede der Vorhalt sichtbar aus");
        sb.generateExercise();
      }
      // V⁶ folgt nur auf die Tonika und steht deshalb nie in Takt 3, V⁷ nie in Takt 2: gesucht sind dann nur gemeinsame Takte
      sb.setAnswerSelection(["V6", "V7"]);
      const asked = new Set();
      for (let i = 0; i < 40; i++) {
        asked.add(state.currentExercise.targetIndex);
        sb.generateExercise();
      }
      assert.deepEqual([...asked].sort(), [0, 3], mode);
    }
  });

  t.test("Auswahl: Eine einzelne Antwort ändert noch nichts, ab zwei beginnt eine neue Aufgabe, „Alle“ hebt sie auf", { tier: "fast" }, ctx => {
    const state = open(ctx);
    const first = state.currentExercise;
    const pool = [...first.answerPool];
    sb.toggleAnswerSelectionKey("M6");
    assert.equal(state.currentExercise, first, "die laufende Aufgabe bleibt");
    assert.deepEqual([...sb.getMarkedAnswers(pool)], ["M6"]);
    assert.equal(sb.getSelectedAnswers(pool), null);
    sb.toggleAnswerSelectionKey("m6");
    const limited = state.currentExercise;
    assert.notEqual(limited, first);
    assert.deepEqual([...limited.choices], ["m6", "M6"], "Reihenfolge der Stufe");
    sb.setAnswerSelection(["M6", "m6"]);
    assert.equal(state.currentExercise, limited, "dieselbe Auswahl behält die Aufgabe");
    sb.toggleAnswerSelectionKey("M6");
    assert.deepEqual([...state.currentExercise.choices], pool, "mit nur noch einer kommen wieder alle dran");
    sb.setAnswerSelection(pool);
    assert.equal(state.currentExercise.answerSelection, null, "alle anzutippen heißt alle");
    sb.setAnswerSelection(["P4", "P5"]);
    sb.setAnswerSelection([]);
    assert.equal(state.answerSelection, null);
    assert.deepEqual([...state.currentExercise.choices], pool);
  });

  t.test("Auswahl: nicht in Prüfung, Tagesrunde, Übe-Mix und Entdecker-Modus", { tier: "fast" }, ctx => {
    const state = open(ctx);
    sb.setAnswerSelection(["m6", "M6"]);
    const total = state.currentExercise.answerPool.length;
    for (const prop of ["exam", "dailyRound", "practiceMix"]) {
      const prev = state[prop];
      state[prop] = { active: true };
      assert.equal(sb.isAnswerSelectionAllowed(), false, prop);
      assert.equal(sb.canPracticeAnswerPair(state.currentExercise, ["P4", "P5"]), false, prop);
      if (prop === "exam") {
        sb.generateExercise();
        assert.equal(state.currentExercise.choices.length, total, "Prüfung mit allen Antworten");
        assert.equal(state.currentExercise.answerSelection, null);
      }
      state[prop] = prev;
    }
    state.settings.explorerMode = true;
    assert.equal(sb.isAnswerSelectionAllowed(), false, "Entdecker-Modus");
    state.settings.explorerMode = false;
    assert.equal(sb.isAnswerSelectionAllowed(), true);
  });

  t.test("Auswahl: gilt für ihre Übung und Stufe, endet beim neuen Öffnen und bleibt nach einer Wissensseite", { tier: "standard" }, ctx => {
    const state = open(ctx);
    const pool = [...state.currentExercise.answerPool];
    sb.setAnswerSelection(["m6", "M6"]);
    setLevel(state, "interval-harmonic", 4);
    assert.equal(state.currentExercise.answerSelection, null, "andere Stufe");
    setLevel(state, "interval-melodic", 5);
    assert.equal(state.currentExercise.answerSelection, null, "andere Übung");
    setLevel(state, "interval-harmonic", 5);
    assert.deepEqual([...state.currentExercise.choices], ["m6", "M6"]);

    ctx.useFakeTimers();
    ctx.dom();
    sb.canUseHistory = () => false;
    sb.setModalVisibility(null);
    sb.switchView("knowledge-detail");
    sb.switchView("exercise", { fromHistory: true });
    assert.deepEqual([...state.currentExercise.choices], ["m6", "M6"], "zurück aus dem Wissen");
    sb.switchView("home");
    sb.switchView("exercise");
    assert.equal(state.answerSelection, null);
    assert.deepEqual([...state.currentExercise.choices], pool, "neu geöffnet");
  });

  t.test("Auswahl: zählt nicht für „Sitzt sicher“, führt eine eigene Serie und baut nur Verwechslungen der Gewählten ab", { tier: "standard" }, ctx => {
    const state = open(ctx);
    const scope = "interval-harmonic";
    const solve = () => {
      const ex = state.currentExercise;
      sb.noteSessionReviewAnswer(ex, true);
      sb.recordExerciseStreakSuccess(ex);
      return ex;
    };
    solve();
    const nodeKey = `${scope}:5`;
    assert.equal(state.profile.levelStats[nodeKey][0], 1, "ohne Auswahl zählt die Aufgabe");
    const stats = JSON.stringify(state.profile.levelStats);
    const fullScope = sb.getExerciseStreakScopeKey();

    sb.setAnswerSelection(["m6", "M6"]);
    while (state.currentExercise.reviewKey !== "m6") sb.generateExercise();
    for (const chosen of ["M6", "P5"]) sb.noteReviewConfusion(scope, "m6", chosen);
    sb.rememberSessionMistake(scope, "m6");
    sb.adjustReviewWeight(scope, "m6", 2);
    const weight = sb.getReviewWeight(scope, "m6");
    const before = { ...state.profile.reviewConfusions[scope] };
    assert.notEqual(sb.getExerciseStreakScopeKey(), fullScope);
    const ex = solve();
    assert.equal(state.streakState.count, 1, "die Serie beginnt neu");
    assert.equal(JSON.stringify(state.profile.levelStats), stats, "Stand der Stufe bleibt");
    const after = state.profile.reviewConfusions[scope];
    const scoreOf = (bucket, pair) => sb.getEffectiveReviewWeight(bucket[pair], sb.getReviewWeightDay()) || 0;
    assert.ok(!after["m6>M6"] || scoreOf(after, "m6>M6") < scoreOf(before, "m6>M6"), "geübtes Paar wird leichter");
    assert.equal(scoreOf(after, "m6>P5"), scoreOf(before, "m6>P5"), "Quinte stand nicht zur Wahl");
    assert.equal(sb.getReviewWeight(scope, "m6"), weight, "die Schwäche kommt in der ganzen Stufe noch einmal dran");
    assert.ok(sb.getSessionReviewBucket(scope, false).has("m6"));
    assert.ok(!ex.isComeback);
  });

  t.test("Auswahl: „Nur diese beiden üben“ übernimmt die Verwechslung, der Hinweis führt zurück zu allen", { tier: "standard" }, ctx => {
    const state = open(ctx);
    ctx.useFakeTimers();
    ctx.dom();
    let toast = null;
    let played = 0;
    sb.showAppToast = (text, _kind, _ms, options) => { toast = { text, ...options }; };
    sb.prepareAudioNonBlocking = () => {};
    sb.playNextExercise = () => { played++; };
    Object.assign(state.settings, { autoNextAfterCorrect: false, loop: false });
    state.focusDrill = { scope: "interval-harmonic", keys: ["P4", "P5"], remaining: 3, total: 8 };
    assert.equal(sb.canPracticeAnswerPair(state.currentExercise, ["M6", "m6"]), true);
    assert.equal(sb.canPracticeAnswerPair(state.currentExercise, ["M6", "maj"]), false, "gibt es auf der Stufe nicht");
    sb.practiceAnswerPair(["M6", "m6"]);
    assert.deepEqual([...state.currentExercise.choices], ["m6", "M6"]);
    assert.equal(state.focusDrill, null, "der Vergleich endet");
    assert.equal(played, 0, "ohne automatisches Weiter startet kein Ton von selbst");
    assert.equal(sb.canPracticeAnswerPair(state.currentExercise, ["m6", "M6"]), false, "läuft schon");
    assert.match(toast.text, /kl\. Sexte ↔ gr\. Sexte/);
    toast.onAction();
    assert.equal(state.currentExercise.answerSelection, null);
    state.settings.autoNextAfterCorrect = true;
    sb.practiceAnswerPair(["P4", "P5"]);
    assert.equal(played, 1);
    setLevel(state, "chord-type-inversion", 1);
    assert.equal(sb.canPracticeAnswerPair(state.currentExercise, ["maj", "min"]), false, "„Typ + Stellung“ hat zwei Antwortreihen");
  });

  /** Startet den Vergleich wie „Vergleichen“ auf der Startseite, ohne Ansichtswechsel */
  function startDrill(ctx, state, scope, keys) {
    const toasts = [];
    sb.showAppToast = text => { if (!/^Meilenstein/.test(text)) toasts.push(text); };
    sb.switchView = () => { sb.generateExercise(); };
    assert.equal(sb.startFocusDrill({ scope, keys }), true, `${scope}: ${keys}`);
    return toasts;
  }

  function solveDrillTask(state) {
    const ex = state.currentExercise;
    sb.noteSessionReviewAnswer(ex, true);
    sb.recordExerciseStreakSuccess(ex);
    sb.generateExercise();
    return ex;
  }

  t.test("Vergleich: zuerst vier Aufgaben nur mit dem Paar, dann vier mit der ganzen Stufe", { tier: "fast" }, ctx => {
    const state = open(ctx, "interval-harmonic", 5);
    ctx.useFakeTimers();
    ctx.dom();
    const pool = [...state.currentExercise.answerPool];
    const levelStats = () => state.profile.levelStats["interval-harmonic:5"]?.[0] || 0;
    for (let round = 0; round < 25; round++) {
      state.answerSelection = { scope: "interval-harmonic:5", keys: ["P1", "P8"] };
      const toasts = startDrill(ctx, state, "interval-harmonic", ["P4", "P5"]);
      const solvedBefore = levelStats();
      const heard = new Set();
      for (let i = 0; i < 4; i++) {
        assert.deepEqual([...state.currentExercise.choices], ["P4", "P5"], `Aufgabe ${i + 1}`);
        heard.add(solveDrillTask(state).reviewKey);
      }
      assert.deepEqual([...heard].sort(), ["P4", "P5"], "beide kommen mindestens einmal dran");
      assert.equal(levelStats(), solvedBefore, "Teil 1 zählt nicht für „Sitzt sicher“");
      assert.equal(toasts.length, 2);
      assert.match(toasts[0], /^Zuerst nur .*Quarte ↔ .*Quinte/);
      assert.match(toasts[1], /wieder alle Antworten/);
      for (let i = 0; i < 4; i++) {
        assert.ok(state.focusDrill, "läuft noch");
        assert.deepEqual([...state.currentExercise.choices], pool);
        solveDrillTask(state);
      }
      assert.equal(state.focusDrill, null);
      if (round < 10) assert.equal(levelStats(), solvedBefore + 4, "Teil 2 zählt wie gewohnt");
      assert.deepEqual([...state.currentExercise.choices], pool);
      assert.equal(toasts.length, 3, "am Ende steht nur noch der Abschluss");
    }
  });

  t.test("Vergleich: beginnt in jeder Übung mit eigener Auswahl nur mit dem Paar, sonst wie bisher mit allen", { tier: "standard" }, ctx => {
    const state = open(ctx);
    ctx.useFakeTimers();
    ctx.dom();
    let checked = 0;
    for (const mode of Object.keys(REGISTRY)) {
      const scopes = mode === "solfege" ? ["solfege", "solfege-minor", "solfege-harmonic-minor"] : [mode];
      for (const scope of scopes) {
        const cfg = sb.getFocusScopeConfig(scope);
        if (!cfg) continue;
        for (const level of cfg.levels) {
          setLevel(state, cfg.mode, level, { cadencePos: "last" });
          const pool = [...(cfg.pool(level) || [])];
          const answers = state.currentExercise.answerPool && [...state.currentExercise.answerPool];
          if (pool.length < 2) continue;
          const keys = (answers || pool).filter(key => pool.includes(key)).slice(-2);
          startDrill(ctx, state, scope, keys);
          const label = `${scope}:${level}`;
          for (let i = 0; i < 4; i++) {
            const ex = state.currentExercise;
            assert.equal(Boolean(ex.answerSelection), Boolean(answers), label);
            if (answers) {
              checked += 1;
              assert.deepEqual(offeredKeys(ex).sort(), [...keys].sort(), label);
              assert.ok(keys.includes(ex.reviewKey), `${label}: ${ex.reviewKey}`);
            }
            sb.noteFocusDrillSolved(ex);
            sb.generateExercise();
          }
          assert.equal(state.currentExercise.answerSelection || null, null, `${label}: danach die ganze Stufe`);
          state.focusDrill = null;
        }
      }
    }
    assert.ok(checked > 200, `nur ${checked} Aufgaben geprüft`);
  });

  t.test("Vergleich: Eigene Wahl beendet ihn, neu geöffnet, „Nur hören“ und andere Stufe zeigen wieder alles", { tier: "fast" }, ctx => {
    const state = open(ctx, "interval-harmonic", 5);
    ctx.useFakeTimers();
    ctx.dom();
    const total = state.currentExercise.answerPool.length;
    const pool = [...state.currentExercise.answerPool];
    const start = () => startDrill(ctx, state, "interval-harmonic", ["P4", "P5"]);
    const limited = () => state.currentExercise.answerSelection && [...state.currentExercise.answerSelection];

    start();
    assert.deepEqual([...sb.getMarkedAnswers(pool)], ["P4", "P5"], "im Fenster ist das Paar markiert");
    sb.setAnswerSelection([]);
    assert.equal(state.focusDrill, null);
    assert.equal(state.currentExercise.choices.length, total, "„Alle“ gilt sofort");

    start();
    sb.toggleAnswerSelectionKey("M6");
    assert.equal(state.focusDrill, null);
    assert.deepEqual(limited(), ["P4", "P5", "M6"], "eine dritte Antwort kommt zum Paar dazu");

    start();
    const task = state.currentExercise;
    sb.setAnswerSelection(["P4", "P5"]);
    assert.equal(state.focusDrill, null);
    assert.equal(state.currentExercise, task, "dasselbe Paar behält die Aufgabe");
    sb.generateExercise();
    assert.deepEqual(limited(), ["P4", "P5"], "bleibt jetzt als eigene Wahl");

    start();
    state.listenOnly.active = true;
    sb.generateExercise();
    assert.equal(limited(), null, "„Nur hören“ löst nichts, das Paar käme sonst endlos");
    state.listenOnly.active = false;

    start();
    setLevel(state, "interval-harmonic", 6);
    assert.equal(limited(), null, "andere Stufe");

    const toasts = start();
    sb.endFocusDrillPairs();
    sb.generateExercise();
    assert.equal(limited(), null, "auf anderem Weg neu geöffnet");
    assert.equal(toasts.length, 1, "ohne Ansage „wieder alle“");
  });

  t.test("Auswahl: Jede Kachel hat einen eindeutigen Namen, auf Deutsch und Englisch", { tier: "fast" }, ctx => {
    const state = open(ctx);
    for (const lang of ["de", "en"]) {
      state.settings.language = lang;
      eachLevel((mode, level, settings, label) => {
        setLevel(state, mode, level, settings);
        const ex = state.currentExercise;
        if (!ex.answerPool) return;
        const items = ex.answerPool.map(key => sb.getAnswerSelectionItem(ex, key));
        for (const { symbol, short, name } of items) {
          assert.ok(symbol && name, `${label}: leere Kachel`);
          assert.doesNotMatch(`${symbol}|${short}|${name}`, /undefined|null|NaN/, label);
        }
        assert.deepEqual(duplicates(items.map(item => item.name)), [], `${label} (${lang}): Namen in Paaren und Meldungen`);
        assert.deepEqual(duplicates(items.map(item => `${item.symbol} ${item.short}`)), [], `${label} (${lang}): Kacheln`);
        if (label === "interval-harmonic:5") assert.ok(items.some(item => item.name === (lang === "de" ? "kl. Sexte" : "min 6th")), `${lang}: ${items.map(item => item.name)}`);
        const width = sb.getAnswerSelectionTileMin(items);
        assert.ok(width >= 4.4 && width <= 9, `${label}: Kachelbreite ${width}`);
      });
    }
    // Katakana sind doppelt so breit: Auf 360 px zerbrach der Name sonst auf zwei Zeilen
    assert.ok(sb.getAnswerSelectionTileMin([{ symbol: "ミクソリディア", short: "" }]) > 6.5);
  });

  t.test("Auswahl: Pille und Fenster zeigen Stand, Hinweis und zuletzt verwechselte Paare", { tier: "standard" }, ctx => {
    const state = open(ctx);
    ctx.useFakeTimers();
    const dom = ctx.dom();
    const chip = dom.el("answerSelectionChipBtn");
    const pop = dom.el("inlineAnswerSelectionPopover");
    const hint = () => pop.querySelector(".answer-selection-hint").textContent;
    pop.classList.add("hidden");
    sb.syncAnswerSelectionUI();
    assert.ok(!chip.classList.contains("hidden"));
    assert.equal(chip.textContent, "Auswahl");
    assert.equal(pop.innerHTML, "", "erst beim Öffnen aufgebaut");

    sb.noteReviewConfusion("interval-harmonic", "m6", "M6");
    sb.noteReviewConfusion("interval-melodic", "P4", "P5");
    sb.toggleAnswerSelectionPopover();
    assert.ok(!pop.classList.contains("hidden"));
    assert.equal(pop.innerHTML.match(/data-answer-key=/g).length, 15);
    assert.deepEqual(pop.innerHTML.match(/data-answer-pair="[^"]*"/g), ['data-answer-pair="m6 M6"'], "nur Paare dieser Übung");
    assert.match(hint(), /^Tippe an, was du üben möchtest/);
    sb.toggleAnswerSelectionKey("m6");
    assert.match(hint(), /^Noch eine dazu/);
    assert.equal(chip.textContent, "Auswahl", "mit einer Antwort läuft noch alles");
    sb.toggleAnswerSelectionKey("M6");
    sb.syncAnswerSelectionUI();
    assert.match(hint(), /„Sitzt sicher“ zählt das nicht/);
    assert.equal(chip.textContent, "2 von 15");
    assert.equal(chip.getAttribute("aria-label"), "Auswahl: 2 von 15");
    assert.ok(chip.classList.contains("is-limited"));

    state.profile.showProgressHints = false;
    assert.deepEqual([...sb.getAnswerSelectionPairs(state.currentExercise)], [], "Fortschrittshinweise aus");
    sb.toggleAnswerSelectionPopover();
    assert.ok(pop.classList.contains("hidden"), "zweiter Tipp schließt");

    setLevel(state, "chord-arp-up", 6);
    sb.syncAnswerSelectionUI();
    assert.ok(chip.classList.contains("hidden"), "bei zwei Antworten gibt es nichts auszuwählen");
  });
};
