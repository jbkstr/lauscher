// Momente auf der Bühne (js/stage-moments.js). „Sitzt jetzt sicher“: Jeder Wechsel im Stand einer Stufe (neu sicher,
// Auffrischung bestanden, dauerhaft verfestigt) wird genau einmal gewürdigt, bei neuen, vollen und alten Profilen, und zwar
// entweder auf der Bühne oder im Rückblick von Tagesrunde, Mix und Vergleichs-Drill. „Vorhin verwechselt, jetzt erkannt“:
// nur beim ersten Treffer nach einer echten Verwechslung, mit voller klingender Antwort und ohne Einfluss auf die Serie.
// Wie lange die Bühne jede einzelne Übung vor der nächsten Aufgabe hält, prüft answers.test.js über alle Mechaniken.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { ROOT } = require("./lib/sandbox.js");
const { installAudioSpy } = require("./lib/audio-spy.js");

const FULL_BITS = (1 << 20) - 1;
const LINE_IDS = ["stageMomentKicker", "stageMomentName", "stageMomentLevel"];
const NODE = "interval-melodic:5";

/** Wie im Browser: innerHTML und textContent beschreiben denselben Inhalt */
function linkText(el) {
  let html = "";
  Object.defineProperty(el, "innerHTML", { get: () => html, set: v => { html = String(v); } });
  Object.defineProperty(el, "textContent", { get: () => html.replace(/<[^>]+>/g, ""), set: v => { html = String(v); } });
}

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["stageMoment", "stageComebackUntil", "successEchoSession", "recentEchoStyles", "echoPlays"] };

  function setup(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const toasts = [];
    sb.showAppToast = msg => { toasts.push(msg); };
    sb.announceForScreenReader = () => {};
    LINE_IDS.forEach(id => {
      linkText(dom.el(id));
      dom.el(id).classList.add("hidden");
    });
    state.settings.language = "de";
    state.currentView = "exercise";
    state.exam = null;
    return { state, timers, dom, toasts };
  }

  const today = () => sb.getLevelStatsDay();
  /** Stand eine Aufgabe vor dem Wechsel */
  const almost = {
    mastered: () => [19, FULL_BITS >> 1, today() - 1, 1, 0, 0, 0, 0],
    refreshed: () => [40, FULL_BITS, today() - 20, 4, 1, 0, today() - 1, 2 + 2 * 4],
    lasting: () => [90, FULL_BITS, today() - 190, 9, 1, 3, today() - 1, 2 + 2 * 4]
  };
  const prepare = (state, kind, key = NODE) => { state.profile.levelStats[key] = almost[kind](); };
  const stageText = dom => {
    const lines = LINE_IDS.map(id => dom.el(id)).filter(el => el.getClientRects().length > 0).map(el => el.textContent);
    return lines.length ? lines : null;
  };

  t.suite("progress");

  t.test("Stand einer Stufe: Jeder Wechsel wird genau einmal gemeldet, bei neuen, vollen und alten Profilen", (ctx) => {
    const { state } = setup(ctx);
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    const seen = [];
    sb.noteLevelChange = (key, kind) => { seen.push([key, kind, day]); return false; };
    const solve = (n, firstTry = true, key = NODE) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
    const kinds = () => seen.splice(0).map(([, kind]) => kind);

    // Neues Profil: erst am zweiten Übungstag sicher, danach bleibt es still
    solve(20);
    assert.deepEqual(kinds(), []);
    day += 1;
    solve(5);
    assert.deepEqual(kinds(), ["mastered"]);
    // Auffrischungen 14 → 35 → 90 → 180 Tage. Gemeldet wird nur die letzte Aufgabe des 3er-Checks
    for (const expected of ["refreshed", "refreshed", "refreshed", "lasting"]) {
      day = sb.getPracticeNodeStats(NODE).refreshDueDay;
      solve(2);
      assert.deepEqual(kinds(), []);
      solve(1);
      assert.deepEqual(kinds(), [expected]);
      solve(4);
      assert.deepEqual(kinds(), [], "kein zweites Mal");
    }
    day += 400;
    solve(5);
    assert.deepEqual(kinds(), [], "dauerhaft verfestigt meldet sich nicht mehr");
    // Verloren gibt es keine Meldung, zurückgewonnen schon
    solve(6, false);
    assert.equal(sb.getPracticeNodeStatus(NODE), "started");
    assert.deepEqual(kinds(), []);
    solve(20);
    assert.deepEqual(kinds(), ["mastered"]);
    // Nicht bestandene Auffrischung: eine Stufe zurück, keine Meldung
    day = sb.getPracticeNodeStats(NODE).refreshDueDay;
    solve(3);
    day = sb.getPracticeNodeStats(NODE).refreshDueDay;
    kinds();
    solve(3, false);
    assert.equal(sb.getPracticeNodeStats(NODE).refreshStage, 0);
    assert.deepEqual(kinds(), []);

    // Alte Profile: Einträge mit 3 Feldern (ohne Übungstage) und mit 5 Feldern (ohne Auffrisch-Plan)
    state.profile.levelStats = { "solfege:1": [30, FULL_BITS, day - 3], "solfege:2": [30, FULL_BITS, day - 3, 4, 1] };
    solve(3, true, "solfege:1");
    solve(3, true, "solfege:2");
    assert.deepEqual(seen.splice(0).map(([key, kind]) => `${key} ${kind}`), ["solfege:1 mastered"]);

    // Volles Profil: Die älteste Stufe fällt heraus, der Wechsel wird trotzdem gemeldet
    const limit = getLex("LEVEL_STATS_MAX_ENTRIES");
    state.profile.levelStats = Object.fromEntries(Array.from({ length: limit }, (_, i) => [`solfege:${i + 1}`, [30, FULL_BITS, day - 5, 4, 1, 4, 0, 0]]));
    solve(20);
    day += 1;
    solve(3);
    assert.equal(Object.keys(state.profile.levelStats).length, limit);
    assert.deepEqual(kinds(), ["mastered"]);
  });

  t.test("Stand einer Stufe: Meldungen decken sich über Zufallsverläufe mit dem gespeicherten Stand", (ctx) => {
    setup(ctx);
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    let reported = null;
    sb.noteLevelChange = (key, kind) => { assert.equal(reported, null, "zwei Meldungen für eine Aufgabe"); reported = kind; return false; };
    const count = { mastered: 0, refreshed: 0, lasting: 0 };
    for (let run = 0; run < ctx.iterations({ fast: 10, standard: 60, deep: 400 }); run++) {
      const key = `solfege:${(run % 16) + 1}`;
      if (run < 16) delete getLex("state").profile.levelStats[key];
      const skill = 0.6 + ctx.rng.int(0, 40) / 100;
      for (let i = 0; i < 160; i++) {
        const before = sb.getPracticeNodeStats(key);
        if (ctx.rng.int(0, 9) === 0) day += before?.mastered && before.refreshDueDay > day ? before.refreshDueDay - day : ctx.rng.int(0, 3);
        reported = null;
        sb.recordPracticeNodeResult(ctx.rng.int(0, 99) < skill * 100, key);
        const after = sb.getPracticeNodeStats(key);
        let expected = null;
        if (after.mastered && !before?.mastered) expected = "mastered";
        else if (after.refreshDone && !before.refreshDone) expected = "lasting";
        else if (after.mastered && after.refreshStage > before.refreshStage) expected = "refreshed";
        assert.equal(reported, expected, `${key}, Aufgabe ${i}: ${JSON.stringify([before, after])}`);
        if (expected) count[expected]++;
      }
    }
    assert.ok(count.mastered > 5 && count.refreshed > 5, `zu wenige Wechsel geprüft: ${JSON.stringify(count)}`);
  });

  t.test("„Sitzt jetzt sicher“: Bühne nennt Übung und Stufe, danach ist alles wieder wie vorher", LEX, (ctx) => {
    const { state, timers, dom, toasts } = setup(ctx);
    const audio = installAudioSpy(getLex("audioEngine"));
    for (const [kind, headline] of [["mastered", "Sitzt jetzt sicher"], ["refreshed", "Sitzt weiter sicher"], ["lasting", "Sitzt dauerhaft"]]) {
      prepare(state, kind);
      sb.recordPracticeNodeResult(true, NODE);
      assert.equal(stageText(dom), null, "zuerst steht „RICHTIG!“ auf der Bühne");
      timers.advance(449);
      assert.equal(stageText(dom), null);
      timers.advance(1);
      assert.deepEqual(stageText(dom), [headline, "Melodische Intervalle (Aufwärts)", "Stufe 5 (Alle Intervalle)"]);
      timers.advance(2749);
      assert.ok(stageText(dom), "bleibt bis zur nächsten Aufgabe");
      timers.advance(301);
      assert.equal(stageText(dom), null);
      assert.equal(getLex("stageMoment"), null);
    }
    assert.deepEqual(toasts, [], "nichts doppelt");
    assert.equal(audio.soundCalls().length, 0, "noch ohne eigenen Klang");
    // Der Ton ist aus: Der Moment bleibt sichtbar
    state.settings.playCorrectAnswerAudio = false;
    state.master.muted = true;
    prepare(state, "mastered");
    sb.recordPracticeNodeResult(true, NODE);
    timers.advance(500);
    assert.ok(stageText(dom));
  });

  t.test("„Sitzt jetzt sicher“: genau eine Stelle – Bühne, Tagesrunde, Mix oder Vergleichs-Drill", LEX, (ctx) => {
    const { state, timers, dom, toasts } = setup(ctx);
    const mastered = /^Sitzt jetzt sicher: /;
    const solve = (key = NODE) => {
      prepare(state, "mastered", key);
      sb.recordPracticeNodeResult(true, key);
      timers.advance(1000);
      const onStage = Boolean(stageText(dom));
      timers.advance(4000);
      return onStage;
    };
    assert.equal(solve(), true);

    // Tagesrunde: erste Zeile im Rückblick. Endet sie ohne gelöste Aufgabe, steht der Wechsel im Toast
    const block = { mode: "interval-melodic", level: 5, kind: "warmup", nodeKey: NODE };
    const roundOn = () => ({
      active: true, plan: { length: 6, blocks: [block, { ...block, level: 1, nodeKey: "interval-melodic:1" }] }, blockIdx: 0, results: {},
      done: 0, doneInBlock: 0, solved: 0, firstTry: 0, blockStats: [{ done: 0, firstTry: 0 }, { done: 0, firstTry: 0 }]
    });
    state.dailyRound = roundOn();
    assert.equal(solve(), false);
    assert.equal(solve("interval-melodic:1"), false);
    assert.equal(solve("interval-melodic:1"), false, "dieselbe Stufe steht im Rückblick nur einmal");
    prepare(state, "refreshed", "chord-arp-up:2");
    sb.recordPracticeNodeResult(true, "chord-arp-up:2");
    const { notes } = sb.buildDailyRoundSummary(state.dailyRound, { completed: true });
    assert.deepEqual([...notes], [
      "Sitzt jetzt sicher: Melodische Intervalle (Aufwärts) · Stufe 5 (Alle Intervalle)",
      "Sitzt jetzt sicher: Melodische Intervalle (Aufwärts) · Stufe 1 (Einsteiger)",
      "Aufgefrischt – sitzt weiter sicher: Akkord-Arpeggio (Aufwärts\u00a0↗) · Stufe 2 (Sept & Sus)"
    ], "alle Wechsel, auch mehr als zwei");
    // Am Ende wieder verlorene Stufen behauptet der Rückblick nicht
    for (let i = 0; i < 6; i++) sb.recordPracticeNodeResult(false, NODE);
    assert.equal(sb.buildDailyRoundSummary(state.dailyRound, { completed: true }).notes.filter(n => mastered.test(n)).length, 1);
    assert.deepEqual(toasts, []);

    // Mix: Überschrift und weitere Zeilen, beendet ohne Rückblick ein Toast
    state.dailyRound = null;
    const steps = [{ mode: "interval-melodic", level: 5 }, { mode: "interval-melodic", level: 1 }];
    const mixOn = () => ({ active: true, title: "Mix", steps, stepIdx: 0, results: {}, solved: 2, firstTry: 2, done: 2, stepStats: [{ done: 1, solved: 1, firstTry: 1 }, { done: 1, solved: 1, firstTry: 1 }] });
    state.practiceMix = mixOn();
    assert.equal(solve(), false);
    state.practiceMix.stepIdx = 1;
    assert.equal(solve("interval-melodic:1"), false);
    const highlight = sb.buildPracticeMixHighlight(state.practiceMix);
    assert.match(highlight.text, mastered);
    assert.equal(highlight.more.length, 1);
    assert.match(highlight.more[0], mastered);
    assert.notEqual(highlight.text, highlight.more[0]);
    assert.deepEqual(toasts, []);

    // Vergleichs-Drill derselben Stufe: Abschluss-Hinweis. Eine andere Stufe nennt die Bühne
    state.practiceMix = null;
    state.focusDrill = { scope: "interval-melodic", keys: ["M6", "m6"], remaining: 3, results: {}, nodeKey: NODE };
    assert.equal(solve(), false);
    assert.match(sb.buildFocusDrillCompletionFeedback(state.focusDrill), mastered);
    assert.equal(solve("interval-melodic:1"), true);
    assert.deepEqual(toasts, []);
    // Drill oder Übung vorher verlassen: einmal als Toast
    sb.leaveStageMoments();
    sb.cancelFocusDrill();
    assert.equal(toasts.length, 1);
    assert.match(toasts[0], mastered);
  });

  t.test("Serie: Anzeige und Lob folgen den Fortschrittshinweisen, gezählt wird weiter", (ctx) => {
    ctx.resetAppState();
    const state = getLex("state");
    const dom = ctx.dom();
    state.currentView = "exercise";
    state.streakState = { count: 5, activeNoticeMilestone: 5, scopeKey: "" };
    const visible = () => ["stageStreakPill", "stageStreakNotice"].map(id => !dom.el(id).classList.contains("hidden"));
    sb.renderStageStreakUI();
    assert.deepEqual(visible(), [true, true]);
    sb.setProgressHintsEnabled(false);
    assert.deepEqual(visible(), [false, false]);
    assert.equal(dom.el("stageStreakNotice").textContent, "");
    assert.equal(state.streakState.count, 5);
    sb.setProgressHintsEnabled(true);
    assert.equal(visible()[0], true);
  });

  t.test("„Sitzt jetzt sicher“: still ohne Fortschrittshinweise, in Prüfungen, beim Nur-Hören und außerhalb der Übung", LEX, (ctx) => {
    const { state, timers, dom, toasts } = setup(ctx);
    const attempt = () => {
      prepare(state, "mastered");
      sb.recordPracticeNodeResult(true, NODE);
      timers.advance(1000);
      const shown = Boolean(stageText(dom)) || getLex("stageMoment") !== null;
      timers.advance(4000);
      return shown;
    };
    assert.equal(attempt(), true);
    state.profile.showProgressHints = false;
    assert.equal(attempt(), false);
    // auch der Rückblick bleibt dann leer
    state.focusDrill = { scope: "interval-melodic", keys: ["M6", "m6"], remaining: 3, results: {}, nodeKey: NODE };
    attempt();
    sb.cancelFocusDrill();
    state.profile.showProgressHints = true;
    state.exam = { active: true };
    assert.equal(attempt(), false);
    state.exam = null;
    state.listenOnly = { active: true };
    assert.equal(attempt(), false);
    state.listenOnly = { active: false };
    state.currentView = "home";
    assert.equal(attempt(), false);
    assert.deepEqual(toasts, []);
  });

  t.test("„Sitzt jetzt sicher“: Weitertippen, falsche Antwort und Verlassen beenden den Moment, ohne ihn zu verschlucken", LEX, (ctx) => {
    const { state, timers, dom, toasts } = setup(ctx);
    const begin = (waitMs) => {
      prepare(state, "mastered");
      sb.recordPracticeNodeResult(true, NODE);
      timers.advance(waitMs);
    };
    // Schon vor dem Einblenden weiter: Der Wechsel steht im Toast
    begin(200);
    sb.resetCentralStage();
    assert.equal(toasts.length, 1);
    assert.match(toasts[0], /^Sitzt jetzt sicher: Melodische Intervalle \(Aufwärts\) · Stufe 5/);
    timers.advance(5000);
    assert.equal(stageText(dom), null, "nichts läuft nach");
    // Kaum eingeblendet, schon verdeckt („Bonus-Theme freigeschaltet“ öffnet 0,95 s nach derselben Antwort): auch Toast
    toasts.length = 0;
    begin(950);
    assert.ok(stageText(dom));
    sb.resetCentralStage();
    assert.equal(toasts.length, 1);
    // Lange genug zu sehen gewesen: kein Toast
    for (const leave of [() => sb.resetCentralStage(), () => sb.setCentralStageMode("stage-wrong"), () => sb.leaveStageMoments()]) {
      begin(1200);
      assert.ok(stageText(dom));
      leave();
      assert.equal(stageText(dom), null);
      assert.equal(getLex("stageMoment"), null);
    }
    assert.equal(toasts.length, 1);
    // „Schritt geschafft“ mit „Weiter“ (Lernpfad) steht schon im Toast und bleibt
    sb.document.querySelector = sel => (sel === "#appToast.has-action" ? dom.el("appToast") : null);
    begin(200);
    sb.resetCentralStage();
    assert.equal(toasts.length, 1);
    // Zwei Wechsel kurz hintereinander (Notenlesen): jeder genau einmal
    sb.document.querySelector = () => null;
    begin(200);
    sb.recordPracticeNodeResult(true, "interval-melodic:1");
    prepare(state, "mastered", "interval-melodic:1");
    sb.recordPracticeNodeResult(true, "interval-melodic:1");
    timers.advance(500);
    assert.match(toasts[1], /Stufe 5/);
    assert.match(stageText(dom)[2], /Stufe 1/);
  });

  t.test("Bühnen-Wartezeit: nur während eines Moments länger, der Tipp auf die Bühne geht sofort weiter", LEX, (ctx) => {
    const { state, timers, dom } = setup(ctx);
    const begin = (waitMs) => {
      prepare(state, "mastered");
      sb.recordPracticeNodeResult(true, NODE);
      timers.advance(waitMs);
    };
    let skipped = 0;
    let advanced = 0;
    dom.el("skipBtn").click = () => { skipped++; };
    assert.equal(sb.holdForStageMoment(1050), 1050, "gewöhnliche richtige Antwort");
    begin(0);
    assert.equal(sb.holdForStageMoment(1050, () => { advanced++; }), 3200);
    assert.equal(sb.holdForStageMoment(5000, () => { advanced++; }), 5000, "längere Wartezeit bleibt");
    sb.skipStageMoment();
    assert.equal(advanced, 0, "ein Doppeltipp auf die Antwort überspringt den Moment nicht");
    timers.advance(500);
    sb.skipStageMoment();
    assert.deepEqual([advanced, skipped], [1, 0]);
    assert.equal(sb.holdForStageMoment(1050), 1050);
    // Ohne eigene Weiter-Funktion übernimmt „Weiter“
    begin(500);
    assert.equal(sb.holdForStageMoment(1150), 2700);
    sb.skipStageMoment();
    assert.deepEqual([advanced, skipped], [1, 1]);
    // Ohne automatisches Weiter verschwindet nur der Moment
    begin(500);
    sb.skipStageMoment();
    assert.equal(stageText(dom), null);
    assert.deepEqual([advanced, skipped], [1, 1]);
  });

  t.test("Bühnen-Wartezeit: Wer eine richtige Antwort zählt, hält auch sein automatisches Weiter an", { tier: "fast" }, () => {
    // Singen, MIDI und Klopfen erreicht der Durchlauf in answers.test.js nicht. Notenlesen rückt bewusst ohne Halt weiter
    // (drei Wege), Jazzphrasen teilen sich einen Weiter-Timer, „Griffe setzen“ und „Tab-Diktat“ nutzen den aus js/tab-chords.js.
    const withoutHold = { "js/exercise-notation.js": 3, "js/jazz-phrases.js": 1, "js/tab-place.js": 1, "js/tab-dictation.js": 1 };
    const problems = [];
    let files = 0;
    for (const file of fs.readdirSync(path.join(ROOT, "js")).filter(name => name.endsWith(".js")).map(name => `js/${name}`)) {
      const code = fs.readFileSync(path.join(ROOT, file), "utf8").replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "");
      const count = call => code.split(call).length - 1 - code.split(`function ${call}`).length + 1;
      const solved = count("recordExerciseStreakSuccess(");
      if (!solved) continue;
      files++;
      // continueWithSuccessEcho hält selbst an (geprüft in musical-moments-melody.test.js)
      const holds = count("holdForStageMoment(") + count("continueWithSuccessEcho(");
      if (holds < solved - (withoutHold[file] || 0)) problems.push(`${file}: ${solved} richtige Antworten, aber nur ${holds}-mal holdForStageMoment() oder continueWithSuccessEcho()`);
    }
    assert.ok(files >= 15, `nur ${files} Dateien gefunden`);
    assert.deepEqual(problems, []);
  });

  t.test("Name einer Stufe: vollständig für jede Übung und Stufe, Deutsch und Englisch", (ctx) => {
    const { state } = setup(ctx);
    const problems = [];
    const names = new Map();
    for (const lang of ["de", "en"]) {
      state.settings.language = lang;
      for (const [mode, spec] of Object.entries(getLex("EXERCISE_MODE_REGISTRY"))) {
        for (const level of spec.levels || [1]) {
          const settings = { ...state.settings, mode };
          const levelKey = sb.getExerciseModeLevelSettingKey(mode);
          if (levelKey) settings[levelKey] = level;
          const base = sb.getPracticeNodeKeyFromSettings(settings);
          if (!base) continue;
          const keys = getLex("isNotationStaffMode")(mode) ? [base, ...["easy", "medium", "hard", "all"].map(group => `${mode}:${level}:${group}`)] : [base];
          if (mode === "rhythm-tap") keys.push(`rhythm-tap-read:${level}`);
          for (const key of keys) {
            const { title, level: levelName } = sb.describePracticeNode(key);
            const text = `${title} · ${levelName}`;
            if (!title || !levelName || /undefined|NaN|null|\{|\(\)/.test(text) || title === mode) problems.push(`${lang} ${key}: ${text}`);
            const known = names.get(`${lang} ${text}`);
            if (known && known !== key) problems.push(`${lang}: ${known} und ${key} heißen gleich (${text})`);
            names.set(`${lang} ${text}`, key);
          }
        }
      }
    }
    assert.ok(names.size > 300, `zu wenige Stufen geprüft: ${names.size}`);
    assert.deepEqual(problems, [], problems.join("\n"));
  });

  t.suite("layout");

  t.test("Bühne: Zeilen von „Sitzt jetzt sicher“ rücken auf, wo Zeilen aus Platzmangel fehlen", LEX, (ctx) => {
    const { timers, dom, toasts, state } = setup(ctx);
    const rendered = new Set(LINE_IDS);
    LINE_IDS.forEach(id => {
      const el = dom.el(id);
      el.getClientRects = () => (rendered.has(id) && !el.classList.contains("hidden") ? [{}] : []);
    });
    const show = (ids, node = NODE, laterIds = []) => {
      rendered.clear();
      ids.forEach(id => rendered.add(id));
      prepare(state, "mastered", node);
      sb.recordPracticeNodeResult(true, node);
      timers.advance(500);
      laterIds.forEach(id => rendered.add(id));
      const lines = stageText(dom);
      timers.advance(4000);
      return lines;
    };
    const [kicker, name, level] = LINE_IDS;
    assert.deepEqual(show([kicker, name, level]), ["Sitzt jetzt sicher", "Melodische Intervalle (Aufwärts)", "Stufe 5 (Alle Intervalle)"]);
    assert.deepEqual(show([kicker, name]), ["Sitzt jetzt sicher", "Stufe 5 (Alle Intervalle)"], "die Übung steht im Kopf der Ansicht");
    assert.deepEqual(show([name, level]), ["Sitzt jetzt sicher", "Melodische Intervalle (Aufwärts) · Stufe 5 (Alle Intervalle)"], "mit Abstandshilfe");
    // Bekommt die Bühne währenddessen mehr Platz, steht der aufgerückte Text nicht doppelt da
    assert.deepEqual(show([kicker, name], NODE, [level]), ["Sitzt jetzt sicher", "Stufe 5 (Alle Intervalle)"]);
    assert.deepEqual(show([name, level], NODE, [kicker]), ["Sitzt jetzt sicher", "Melodische Intervalle (Aufwärts) · Stufe 5 (Alle Intervalle)"]);
    // Schmalere Bühne: zuerst entfällt die Übung, dann der Name in der Klammer. Nichts wird abgeschnitten
    let lineWidth = 390;
    [name, level].forEach(id => { dom.el(id).getBoundingClientRect = () => ({ width: lineWidth, bottom: 60 }); });
    sb.getComputedStyle = () => ({ paddingLeft: "50px", paddingRight: "0px" });
    sb.document.createRange = () => {
      let el = null;
      return { selectNodeContents: node => { el = node; }, getBoundingClientRect: () => ({ width: el.textContent.length * 10 }) };
    };
    assert.deepEqual(show([name, level]), ["Sitzt jetzt sicher", "Stufe 5 (Alle Intervalle)"], "zu lang für eine Zeile");
    lineWidth = 200;
    [[kicker, name], [name, level]].forEach(ids => assert.deepEqual(show(ids), ["Sitzt jetzt sicher", "Stufe 5"]));
    assert.deepEqual(show([kicker, name, level]), ["Sitzt jetzt sicher", "Melodische Intervalle (Aufwärts)", "Stufe 5"]);
    assert.deepEqual(show([kicker, name], "interval-melodic:13"), ["Sitzt jetzt sicher", "Melodische Intervalle (Aufwärts)"], "Stufe ohne Kurzform");
    const melody = "melody:full:fixed:single:rhythmic";
    assert.equal(show([kicker, name, level], melody)[2], "Ganze Tonart");
    assert.equal(show([kicker, name, level], "notation-chords:1")[2], "Stufe 1", "kein Schnitt innerhalb der Klammer");
    assert.equal(show([kicker, name, level], "melody:long-minor:fixed:single:rhythmic")[2], "Lange Phrasen");
    lineWidth = 260;
    assert.equal(show([kicker, name, level], melody)[2], "Ganze Tonart • C-Dur");
    assert.equal(show([kicker, name, level], "cadence:2:random")[2], "Stufe 2 (Diatonisch)");
    assert.deepEqual(toasts, []);
    assert.equal(show([name]), null);
    assert.equal(show([]), null, "Bühne ganz ausgeblendet (Querformat mit Doppelsystem)");
    LINE_IDS.forEach(id => { dom.el(id).closest = () => ({ getBoundingClientRect: () => ({ bottom: 4 }) }); });
    assert.equal(show([kicker, name, level]), null, "der Bühne bleiben nur ein paar Pixel");
    assert.equal(toasts.length, 3, "dann steht der Wechsel im Toast");
  });

  t.suite("review");

  const comebackExercise = () => ({
    type: "interval-melodic", reviewScope: "interval-melodic", reviewKey: "m6", targetItem: { key: "m6", label: "kleine Sexte" }
  });

  t.test("„Vorhin verwechselt, jetzt erkannt“: nur beim ersten Treffer nach einer echten Verwechslung", LEX, (ctx) => {
    const { state, timers, dom } = setup(ctx);
    const third = dom.el("stageFunctionText");
    const answer = (key, isCorrect, chosen = null) => {
      const ex = { ...comebackExercise(), reviewKey: key };
      third.textContent = "";
      sb.noteSessionReviewAnswer(ex, isCorrect, chosen);
      third.textContent = "kleine Sexte";
      timers.advance(1);
      return [Boolean(ex.isComeback), third.textContent];
    };
    const usual = [false, "kleine Sexte"];
    const comeback = [true, "Vorhin verwechselt, jetzt erkannt"];
    assert.deepEqual(answer("m6", true), usual, "nie verwechselt");
    assert.deepEqual(answer("m6", false, "M6"), usual);
    assert.deepEqual(answer("m6", true), comeback);
    assert.deepEqual(answer("m6", true), usual, "nur der erste Treffer");
    assert.deepEqual(answer("M6", true), usual, "die fälschlich gewählte Antwort war selbst nicht verwechselt");
    // Erst im zweiten Versuch richtig: Das ist noch kein Wiedererkennen
    const ex = comebackExercise();
    sb.noteSessionReviewAnswer(ex, false, "M6");
    sb.noteSessionReviewAnswer(ex, true);
    assert.equal(ex.isComeback, false);
    assert.deepEqual(answer("m6", true), comeback, "nach einer neuen Verwechslung wieder");

    // Fortschrittshinweise aus: kein Satz, aber als Merker für die vollere Antwort
    answer("m6", false, "M6");
    state.profile.showProgressHints = false;
    assert.deepEqual(answer("m6", true), [true, "kleine Sexte"]);
    state.profile.showProgressHints = true;
    // Prüfung: weder noch
    answer("m6", false, "M6");
    state.exam = { active: true };
    assert.deepEqual(answer("m6", true), usual);
  });

  t.test("„Vorhin verwechselt, jetzt erkannt“: klingt voller, hält kurz und lässt Serie und Wartezeit sonst unberührt", LEX, (ctx) => {
    const { state, timers, dom } = setup(ctx);
    // Notenlesen: Der Satz übersteht, dass die Übung ihre Bühnentexte beim Weiterrücken neu schreibt
    state.settings.mode = "notation-chords";
    state.settings.playCorrectAnswerAudio = false;
    sb.generateExercise();
    const reading = state.currentExercise;
    const scope = sb.getNotationReviewScope(reading);
    sb.rememberSessionMistake(scope, sb.getNotationReviewKey(reading.targetItem), { ...reading.targetItem }, true);
    state.streakState = { count: 0, activeNoticeMilestone: 0, scopeKey: sb.getExerciseStreakScopeKey() };
    sb.handleNotationTileChoice(reading.targetItem.key, null);
    return Promise.resolve().then(() => {
      timers.advance(300);
      assert.equal(dom.el("stageFunctionText").textContent, "Vorhin verwechselt, jetzt erkannt");
      assert.equal(state.streakState.count, 1, "die Serie beginnt nach dem Fehler bei null");
      timers.advance(3000);

      // Wartezeit: Lesezeit nur für diese eine Antwort
      sb.resetCentralStage();
      assert.equal(sb.holdForStageMoment(1050), 1050);
      const ex = comebackExercise();
      sb.noteSessionReviewAnswer({ ...ex }, false, "M6");
      sb.noteSessionReviewAnswer(ex, true);
      assert.equal(sb.holdForStageMoment(1050), 1850);
      timers.advance(2000);
      assert.equal(sb.holdForStageMoment(1050), 1050);

      // Klang: so voll wie zehn richtige Antworten in Folge, die Länge bleibt
      const engine = getLex("audioEngine");
      engine.isInitialized = true;
      engine.getActiveChordStems = () => ["piano"];
      state.settings.playCorrectAnswerAudio = true;
      state.settings.mode = "interval-melodic";
      const seen = [];
      sb.getExerciseModeHandler = (mode, hook) => (hook === "successEcho" ? (_ex, { fullness }) => { seen.push(fullness); return { events: [{}] }; } : null);
      sb.prepareSuccessEcho({ ...ex, isComeback: false }, 1);
      sb.prepareSuccessEcho({ ...ex, isComeback: true }, 1);
      sb.prepareSuccessEcho({ ...ex, isComeback: false }, 10);
      assert.deepEqual(seen, [0, 3, 3]);
    });
  });
};
