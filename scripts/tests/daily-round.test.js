/** Bestandstests für daily-round (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  // mit eingeschalteter Übungsstatistik
  const runStatsTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true, practiceStats: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("daily-round");
  runTest("Zugabe: Beide Stücke unterscheiden sich nur in der Schlussterz", () => {
    for (const piece of getLex("ENCORE_PIECES")) {
      const major = sb.buildEncoreEvents(piece, "major");
      const minor = sb.buildEncoreEvents(piece, "minor");
      assert.equal(JSON.stringify(major.slice(0, -1)), JSON.stringify(minor.slice(0, -1)));
      const ending = major.at(-1);
      ending.notes[2]--;
      assert.equal(JSON.stringify(ending), JSON.stringify(minor.at(-1)));
      assert.equal(sb.buildEncoreEvents(piece, "both").length, 2 * major.length);
      assert.equal(JSON.stringify(sb.buildEncoreEvents(piece, "thirds").map(e => e.notes[0])),
        JSON.stringify([piece.root + 4, piece.root + 3]));
    }
  });

  runTest("Zugabe (Kleine/große Terz): beide Melodieanfänge unterscheiden sich nur in der einen Terz-Note und qualifizieren passende Tagesrunden", () => {
    for (const piece of getLex("ENCORE_THIRD_PIECES")) {
      const major = sb.buildEncoreEvents(piece, "major", "minorMajorThird");
      const minor = sb.buildEncoreEvents(piece, "minor", "minorMajorThird");
      assert.equal(major.length, minor.length);
      const diffs = [];
      for (let i = 0; i < major.length; i++) {
        if (JSON.stringify(major[i]) !== JSON.stringify(minor[i])) diffs.push(i);
      }
      assert.equal(diffs.length, 1, "Exakt ein Ereignis (der Terzton) darf sich unterscheiden");
      const idx = diffs[0];
      assert.equal(major[idx].at, minor[idx].at);
      assert.equal(major[idx].dur, minor[idx].dur);
      assert.equal(major[idx].notes.length, 1);
      assert.equal(major[idx].notes[0], piece.root + 4);
      assert.equal(minor[idx].notes[0], piece.root + 3);
      assert.equal(sb.buildEncoreEvents(piece, "both", "minorMajorThird").length, 2 * major.length);
      assert.deepStrictEqual(
        Array.from(sb.buildEncoreEvents(piece, "thirds", "minorMajorThird"), e => e.notes[0]),
        [piece.root, piece.root + 4, piece.root, piece.root + 3]
      );
    }

    // Tagesrunden-Qualifikation für Intervall-Terzen (ohne Dur/Moll-Akkord)
    const prev = appState.dailyRound;
    const exam = appState.exam;
    appState.exam = null;
    try {
      const runInterval = (key) => {
        const block = { mode: "interval-melodic", level: 11, kind: "warmup", nodeKey: "interval-melodic:11" };
        const r = appState.dailyRound = {
          active: true, plan: { length: 6, blocks: [block] }, blockIdx: 0, results: {},
          done: 0, doneInBlock: 0, solved: 0, firstTry: 0, blockStats: [{ done: 0, firstTry: 0 }]
        };
        sb.countDailyRoundTask({ dailyRoundTask: true, reviewScope: "interval-melodic", reviewKey: key, hadWrongAttempt: false }, { solved: true });
        return sb.buildDailyRoundSummary(r, { completed: true });
      };
      const withM3 = runInterval("m3");
      assert.equal(withM3.hasEncore, true);
      assert.equal(withM3.encoreTopic, "minorMajorThird");
      assert.equal(runInterval("M3").encoreTopic, "minorMajorThird");
      assert.equal(runInterval("P5").hasEncore, false, "Reine Quinte ohne Terz bietet keine Terz-Zugabe");
    } finally {
      appState.dailyRound = prev;
      appState.exam = exam;
    }
  });

  runTest("Rückblick: Klangfolge, Überspringen, Stufen und Zugabe unabhängig von der Quote", () => {
    const prev = appState.dailyRound;
    const exam = appState.exam;
    appState.exam = null;
    const play = (sequence, key = "min", completed = true) => {
      const block = { mode: "interval-chords", level: 1, kind: "warmup", nodeKey: "interval-chords:1" };
      const r = appState.dailyRound = {
        active: true, plan: { length: 12, blocks: [block, { ...block, level: 2 }] },
        blockIdx: 0, results: {}, done: 0, doneInBlock: 0, solved: 0, firstTry: 0,
        blockStats: [{ done: 0, firstTry: 0 }, { done: 0, firstTry: 0 }]
      };
      for (const result of sequence) {
        if (result === "|") { r.blockIdx++; continue; }
        sb.countDailyRoundTask({ dailyRoundTask: true, reviewScope: block.mode, reviewKey: key,
          hadWrongAttempt: result === "0" }, { solved: result !== "-" });
      }
      return sb.buildDailyRoundSummary(r, { completed });
    };
    try {
      assert.match(play("011").notes[0], /zweimal/);
      for (const seq of ["0-11", "01|1", "0110"]) assert.doesNotMatch(play(seq).notes.join(), /zweimal/);
      assert.equal(play("000").hasEncore, true);
      assert.equal(play("---").hasEncore, false);
      assert.equal(play("011", "aug").hasEncore, false);
      assert.equal(play("011", "maj", false).hasEncore, false);
    } finally { appState.dailyRound = prev; appState.exam = exam; }
  });

  runTest("Tagesrunde: fällige sichere Stufe wird zum Teil „Auffrischen“ (3er-Check, Fokus & Cooldown)", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const settingsBackup = { ...appState.settings };
    const dayBackup = sb.getLevelStatsDay;
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
    try {
      appState.profile = sb.createDefaultProfile();
      appState.settings.mode = "interval-melodic";
      appState.settings.intervalDifficulty = 1;
      solve("chord-arp-up:2", 20);
      day += 1;
      solve("chord-arp-up:2", 1);
      solve("interval-melodic:1", 10);
      // Noch nicht fällig → normales Aufwärmen
      let plan = sb.buildDailyRoundPlan(12);
      assert.equal(plan.blocks[0].kind, "warmup");
      assert.equal(sb.pickDailyRoundRefreshTarget(), null);

      day += 16;
      plan = sb.buildDailyRoundPlan(12);
      assert.equal(plan.blocks[0].kind, "refresh");
      assert.equal(plan.blocks[0].nodeKey, "chord-arp-up:2");
      assert.equal(plan.blocks[0].quota, 3, "genug Aufgaben für den 3er-Check, Rest bleibt für Feinschliff & Neues");
      assert.equal(plan.blocks.reduce((sum, b) => sum + b.quota, 0), 12);
      assert.ok(plan.blocks.filter(b => b.kind === "refresh").length === 1);
      assert.equal(sb.buildDailyRoundPlan(21).blocks.reduce((sum, b) => sum + b.quota, 0), 21);
      const short = sb.buildDailyRoundPlan(6);
      assert.equal(short.blocks.reduce((sum, b) => sum + b.quota, 0), 6, "kurze Runde: Check läuft über mehrere Runden");
      assert.ok(/Zuletzt geübt vor 16 Tagen/.test(sb.getDailyRoundRefreshText(plan.blocks[0])));
      assert.equal(sb.getDailyRoundBlockLabel("refresh"), "Auffrischen");

      // Cooldown: nach abgeschlossener Auffrisch-Runde pausiert Auffrischen am Folgetag (solange Neues offen ist)
      appState.profile.achievements.stats.lastDailyRoundRefreshDay = sb.formatDailyRoundDayKey(day);
      assert.equal(sb.buildDailyRoundPlan(12).blocks[0].kind, "warmup", "am selben Tag kein weiteres Auffrischen");
      day += 1;
      assert.equal(sb.buildDailyRoundPlan(12).blocks[0].kind, "warmup", "am Folgetag Cooldown für Neues");
      day += 1;
      assert.equal(sb.buildDailyRoundPlan(12).blocks[0].kind, "refresh", "nach 2 Tagen wieder erlaubt");
      appState.profile.achievements.stats.lastDailyRoundRefreshDay = "";

      // Schwerpunkt-Filter: bei Schwerpunkt Rhythmus wird eine Akkord-Stufe nicht eingestreut
      appState.profile.focuses = ["rhythm"];
      appState.profile.focus = "rhythm";
      assert.equal(sb.pickDailyRoundRefreshTarget(), null, "Schwerpunkt schützt vor fremden Alt-Stufen");
      appState.profile.focuses = ["allround"];
      appState.profile.focus = "allround";

      // Im Entdecker-Modus ausgeblendete Kategorien werden nicht aufgefrischt
      const allowedBackup = sb.isDailyRoundModeAllowed;
      sb.isDailyRoundModeAllowed = (mode) => mode !== "chord-arp-up" && allowedBackup(mode);
      assert.equal(sb.pickDailyRoundRefreshTarget(), null);
      sb.isDailyRoundModeAllowed = allowedBackup;
    } finally {
      sb.getLevelStatsDay = dayBackup;
      appState.profile = profileBackup;
      Object.assign(appState.settings, settingsBackup);
    }
  });

  runTest("Tagesrunde: Plan aus Aufwärmen, Feinschliff & Neuem", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const settingsBackup = { ...appState.settings };
    const dayBackup = sb.getLevelStatsDay;
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
    const startModes = new Set(["interval-melodic", "chord-arp-up", "cadence", "solfege", "modes-scale", "rhythm-meter", "prod-tone"]);
    try {
      appState.profile = sb.createDefaultProfile();
      appState.profile.focuses = ["allround"];
      appState.profile.focus = "allround";
      appState.settings.mode = "interval-melodic";
      appState.settings.intervalDifficulty = 1;

      // Ganz neu: Aufwärmen = aktueller Übungsstand, kein Feinschliff, Neues nur am Anfang einer Kategorie
      let plan = sb.buildDailyRoundPlan(12);
      assert.deepEqual([...plan.blocks.map(b => b.kind)], ["warmup", "impulse", "closing"]);
      assert.equal(plan.blocks[0].nodeKey, "interval-melodic:1");
      assert.ok(startModes.has(plan.blocks[1].mode) && plan.blocks[1].mode !== "interval-melodic", "Einstieg einer anderen Kategorie");
      assert.equal(plan.blocks[1].level, 1);
      assert.deepEqual([...plan.blocks.map(b => b.quota)], [4, 6, 2]);
      assert.equal(plan.blocks[2].nodeKey, "interval-melodic:1", "ohne sichere Stufe: leichteste Stufe der Runde");
      assert.equal(sb.buildDailyRoundPlan(21).blocks.reduce((sum, b) => sum + b.quota, 0), 21);
      assert.equal(sb.buildDailyRoundPlan(99).length, 12, "unbekannte Länge → Normal");
      // Wechselt von Tag zu Tag
      const impulses = new Set();
      for (let d = 0; d < 7; d++) { day = 20000 + d; impulses.add(sb.buildDailyRoundPlan(12).blocks[1].mode); }
      assert.ok(impulses.size >= 3, "Neuer Impuls rotiert");
      day = 20000;

      // Mit Stand: gut sitzende Stufe wärmt auf, Verwechslung wird Feinschliff mit Drill
      solve("chord-arp-up:2", 10);
      solve("interval-melodic:5", 6, false);
      solve("interval-melodic:5", 4);
      const today = sb.getReviewWeightDay();
      appState.profile.reviewConfusions = { "interval-melodic": { "M6>m6": [2, today] } };
      appState.settings.intervalDifficulty = 5;
      plan = sb.buildDailyRoundPlan(12);
      assert.deepEqual([...plan.blocks.map(b => b.kind)], ["warmup", "polish", "impulse", "closing"]);
      assert.equal(plan.blocks[0].nodeKey, "chord-arp-up:2");
      assert.equal(plan.blocks[1].nodeKey, "interval-melodic:5");
      assert.deepEqual([...plan.blocks[1].drill.keys], ["M6", "m6"]);
      assert.deepEqual([...plan.blocks.map(b => b.quota)], [2, 4, 4, 2]);
      assert.equal(plan.blocks[3].nodeKey, "chord-arp-up:2", "Ausklang: was zum Aufwärmen gut lief");
      // Neues: Akkorde & Intervalle sind schon dran; der nächste Schritt in Intervallen (abwärts) ist jetzt freigeschaltet
      assert.ok(!["chord-arp-up", "interval-melodic"].includes(plan.blocks[2].mode));
      assert.ok(startModes.has(plan.blocks[2].mode) || ["interval-melodic-down", "chord-arp-down"].includes(plan.blocks[2].mode));
      assert.equal(sb.getDailyRoundNextLevel("chord-arp-up"), 1, "Stufe 1 nie geübt → erste nicht sichere Stufe");

      // Ohne Verwechslung: schwächste zuletzt geübte Stufe
      appState.profile.reviewConfusions = {};
      plan = sb.buildDailyRoundPlan(12);
      assert.equal(plan.blocks.find(b => b.kind === "polish")?.nodeKey, "interval-melodic:5");
      assert.equal(plan.blocks.find(b => b.kind === "polish").drill, undefined);

      // Schwerpunkt Rhythmus: Neues nur aus Rhythmus
      appState.profile.focuses = ["rhythm"];
      appState.profile.focus = "rhythm";
      for (let d = 0; d < 5; d++) {
        day = 20000 + d;
        const imp = sb.buildDailyRoundPlan(12).blocks.find(b => b.kind === "impulse");
        assert.ok(imp && imp.mode.startsWith("rhythm-"), "Schwerpunkt bestimmt den neuen Impuls");
      }

      // Nicht erlaubte Übungen (z. B. Melodie) fallen auf einen Einstieg zurück
      appState.profile = sb.createDefaultProfile();
      appState.settings.mode = "melody";
      plan = sb.buildDailyRoundPlan(6);
      assert.ok(plan.blocks.every(b => sb.isDailyRoundMode(b.mode)));
      assert.equal(sb.parseDailyRoundNodeKey("cadence:2:random"), null);
      assert.deepEqual({ ...sb.parseDailyRoundNodeKey("cadence:2:last") }, { mode: "cadence", level: 2 });
      assert.equal(sb.parseDailyRoundNodeKey("interval-melodic:10"), null, "eigene Auswahl gehört nicht in die Runde");

      // Länge im Profil
      assert.equal(sb.createDefaultProfile().dailyRoundLength, 12);
      assert.equal(sb.sanitizeUserProfile({ dailyRoundLength: 21 }).dailyRoundLength, 21);
      assert.equal(sb.sanitizeUserProfile({ dailyRoundLength: 7 }).dailyRoundLength, 12);
    } finally {
      sb.getLevelStatsDay = dayBackup;
      appState.profile = profileBackup;
      Object.assign(appState.settings, settingsBackup);
    }
  });

  // levelStats: [gelöst, Trefferbits, letzter Tag, Tage, sicher, Auffrisch-Stufe, fällig ab, Check]
  const secure = (lastDay, dueIn = 14) => [30, 0xFFFFF, lastDay, 3, 1, 0, lastDay + dueIn, 0];
  const weak = lastDay => [10, 0x1F, lastDay, 1, 0, 0, 0, 0];
  const planOf = (length, build = sb.buildDailyRoundPlan) => {
    const { blocks } = build(length);
    return { blocks, kinds: blocks.map(b => b.kind).join(), quotas: blocks.map(b => b.quota).join() };
  };
  const setupClosing = (ctx, levelStats, focuses = ["allround"]) => {
    const state = ctx.resetAppState();
    Object.assign(state.profile, { levelStats, focuses, focus: focuses[0] });
    Object.assign(state.settings, { mode: "interval-melodic", intervalDifficulty: 1 });
    return state;
  };

  t.test("Beim Neuen bleiben: dieselbe Stufe bis 20 gelöste Aufgaben, nie doppelt in der Runde", ctx => {
    const solved = (n, bits = 0xFFFFF) => [n, bits, 20000, 1, 0, 0, 0, 0];
    const state = setupClosing(ctx, { "interval-melodic:1": solved(6), "chord-arp-up:1": solved(6) });
    const dayBackup = sb.getLevelStatsDay;
    let day = 20001;
    sb.getLevelStatsDay = () => day;
    const newLevels = (days = 7) => new Set(Array.from({ length: days }, (_, i) => {
      day = 20001 + i;
      return sb.buildDailyRoundPlan(12).blocks.find(b => b.kind === "impulse")?.nodeKey;
    }));
    try {
      assert.ok(newLevels().size > 1, "ohne gemerkte Stufe wechselt das Neue");
      state.profile.dailyRoundNewLevel = "chord-arp-up:1";
      for (const bits of [0xFFFFF, 0]) { // läuft gut (sonst Aufwärmen) und läuft schlecht (sonst Feinschliff)
        for (const n of [1, 6, 19]) {
          state.profile.levelStats["chord-arp-up:1"] = solved(n, bits);
          assert.deepEqual([...newLevels()], ["chord-arp-up:1"], `${n} gelöst`);
          for (const length of [6, 12, 21]) {
            const { blocks } = sb.buildDailyRoundPlan(length);
            assert.equal(blocks.filter(b => b.nodeKey === "chord-arp-up:1").length, 1);
            assert.equal(blocks.reduce((sum, b) => sum + b.quota, 0), length);
          }
        }
      }
      // Auch wenn die Stufe gerade selbst eingestellt ist und sonst nichts geübt wurde
      state.profile.levelStats = { "chord-arp-up:1": solved(6) };
      Object.assign(state.settings, { mode: "chord-arp-up", chordDifficulty: 1 });
      assert.equal(planOf(12).kinds, "impulse");
      // 20 gelöst, zurückgesetzt, anderer Schwerpunkt: weiter wie bisher
      const open = () => sb.getDailyRoundStayTarget()?.nodeKey;
      assert.equal(open(), "chord-arp-up:1");
      Object.assign(state.profile, { focuses: ["rhythm"], focus: "rhythm" });
      assert.equal(open(), undefined);
      Object.assign(state.profile, { focuses: ["allround"], focus: "allround" });
      state.profile.levelStats["chord-arp-up:1"] = solved(20);
      assert.equal(open(), undefined);
      assert.ok(newLevels().size > 1, "nach 20 Aufgaben wechselt das Neue wieder");
      state.profile.levelStats = {};
      assert.equal(open(), undefined);
    } finally { sb.getLevelStatsDay = dayBackup; }
  });

  t.test("Beim Neuen bleiben: gemerkt wird die gelöste Stufe, ganz übersprungen kommt etwas anderes", ctx => {
    const state = setupClosing(ctx, {});
    state.exam = null;
    const play = (results, kind = "impulse") => {
      const block = { kind, mode: "chord-arp-up", level: 1, nodeKey: "chord-arp-up:1", quota: 9 };
      state.dailyRound = { active: true, plan: { length: 21, blocks: [block] }, blockIdx: 0, results: {},
        done: 0, doneInBlock: 0, solved: 0, firstTry: 0, blockStats: [{ done: 0, firstTry: 0 }] };
      for (const ok of results) sb.countDailyRoundTask({ dailyRoundTask: true }, { solved: ok === "1" });
      return state.profile.dailyRoundNewLevel;
    };
    try {
      assert.equal(play("11", "warmup"), "", "nur der neue Teil zählt");
      assert.equal(play("-1-"), "chord-arp-up:1");
      assert.equal(play("--", "polish"), "chord-arp-up:1");
      assert.equal(sb.sanitizeUserProfile(state.profile).dailyRoundNewLevel, "chord-arp-up:1");
      assert.equal(play("--"), "");
      assert.equal(sb.sanitizeUserProfile({ dailyRoundNewLevel: "<b>" }).dailyRoundNewLevel, "");
    } finally { state.dailyRound = null; }
  });

  t.test("Ausklang: Aufteilung in allen Längen, mit und ohne Auffrischen", ctx => {
    const day = sb.getLevelStatsDay();
    setupClosing(ctx, { "chord-arp-up:1": secure(day - 1), "solfege:1": secure(day - 3), "interval-melodic:5": weak(day - 1) });
    for (const [length, quotas] of [[6, "1,2,2,1"], [12, "2,4,4,2"], [21, "4,7,7,3"]]) {
      const plan = planOf(length);
      assert.equal(plan.kinds, "warmup,polish,impulse,closing");
      assert.equal(plan.quotas, quotas);
      assert.equal(plan.blocks[3].nodeKey, "solfege:1", "sichere Stufe, die in der Runde noch nicht vorkam");
    }
    setupClosing(ctx, { "chord-arp-up:1": secure(day - 20), "solfege:1": secure(day - 3), "interval-melodic:5": weak(day - 1) });
    for (const [length, quotas] of [[6, "1,2,2,1"], [12, "3,4,4,1"], [21, "3,8,7,3"]]) {
      const plan = planOf(length);
      assert.equal(plan.kinds, "refresh,polish,impulse,closing");
      assert.equal(plan.quotas, quotas);
      assert.equal(plan.blocks[0].nodeKey, "chord-arp-up:1");
      // Kurze Runde: beide Teile zusammen bringen den 3er-Check wie bisher in zwei Runden zu Ende
      assert.equal(plan.blocks[3].nodeKey, length === 6 ? "chord-arp-up:1" : "solfege:1");
    }
  });

  t.test("Ausklang: Schwerpunkt vor anderen Kategorien, fällige Stufen zuletzt, Wechsel von Runde zu Runde", ctx => {
    const day = sb.getLevelStatsDay();
    const stats = { "modes-scale:1": secure(day - 1), "rhythm-meter:1": secure(day - 2), "chord-arp-up:1": secure(day - 9) };
    const closingKey = () => sb.buildDailyRoundPlan(12).blocks.at(-1).nodeKey;
    setupClosing(ctx, structuredClone(stats), ["rhythm"]);
    assert.equal(closingKey(), "rhythm-meter:1");

    const state = setupClosing(ctx, { ...structuredClone(stats), "solfege:1": secure(day - 20) });
    state.profile.achievements.stats.lastDailyRoundRefreshDay = sb.formatDailyRoundDayKey(day);
    const seen = [];
    for (let i = 0; i < 3; i++) {
      seen.push(closingKey());
      sb.recordPracticeNodeResult(true, seen.at(-1));
    }
    assert.ok(!seen.includes("solfege:1"), "fällige Stufe wartet auf ihren Auffrisch-Teil");
    assert.equal(seen[0], "chord-arp-up:1", "am längsten nicht geübt zuerst");
    assert.ok(new Set(seen).size >= 2, `Ausklang wechselt nicht: ${seen}`);

    // Alles am selben Tag geübt: nicht noch einmal die Stufe vom Aufwärmen
    setupClosing(ctx, { "modes-scale:1": secure(day), "chord-arp-up:1": secure(day) });
    const { blocks } = sb.buildDailyRoundPlan(12);
    assert.notEqual(blocks.at(-1).nodeKey, blocks[0].nodeKey);
  });

  t.test("Ausklang: ohne sichere Stufe leicht, nie zweimal dieselbe Stufe hintereinander", ctx => {
    const day = sb.getLevelStatsDay();
    const state = setupClosing(ctx, { "chord-arp-up:3": [4, 0, day, 1, 0, 0, 0, 0] });
    Object.assign(state.settings, { mode: "chord-arp-up", chordDifficulty: 3 });
    const plan = planOf(12);
    assert.equal(plan.blocks[0].nodeKey, "chord-arp-up:3");
    assert.equal(plan.blocks.at(-1).nodeKey, "chord-arp-up:6", "Einstieg „Dur oder Moll“ statt der wackligen Stufe 3");
    // Nur ein Teil und keine andere Stufe: dann lieber gar kein Ausklang
    const single = [{ kind: "warmup", mode: "solfege", level: 1, nodeKey: "solfege:1" }];
    assert.equal(sb.pickDailyRoundClosingTarget(sb.getDailyRoundStatsEntries(), single), null);
    state.profile.levelStats = { "solfege:1": secure(day) };
    assert.equal(sb.pickDailyRoundClosingTarget(sb.getDailyRoundStatsEntries(), single), null);
  });

  t.test("Ausklang: zufällige Stände ergeben immer ganze Runden, ohne Schalter bleibt alles wie zuvor", ctx => {
    const buildWithout = getLex(`(() => { const DAILY_ROUND_CLOSING_ENABLED = false; return ${sb.buildDailyRoundPlan}; })()`);
    const day = sb.getLevelStatsDay();
    const nodes = Object.entries(getLex("DAILY_ROUND_MODE_LEVELS"))
      .flatMap(([mode, levels]) => levels.map(level => sb.getDailyRoundNodeKey(mode, level)));
    let withClosing = 0;
    for (let i = 0; i < 150; i++) {
      const stats = {};
      for (let n = ctx.rng.int(0, 8); n > 0; n--) {
        const last = day - ctx.rng.int(0, 30);
        stats[nodes[ctx.rng.int(0, nodes.length - 1)]] = ctx.rng() < 0.5 ? secure(last) : weak(last);
      }
      setupClosing(ctx, stats, [["allround"], ["rhythm"], ["production"]][i % 3]);
      for (const length of [6, 12, 21]) {
        const info = `Runde ${i}, Länge ${length}: ${JSON.stringify(stats)}`;
        const plan = planOf(length);
        const before = planOf(length, buildWithout);
        assert.ok(!before.kinds.includes("closing"), info);
        for (const { blocks } of [plan, before]) {
          assert.equal(blocks.reduce((sum, b) => sum + b.quota, 0), length, info);
          assert.ok(blocks.every(b => b.quota > 0), info);
          assert.ok(blocks.every((b, idx) => !idx || b.nodeKey !== blocks[idx - 1].nodeKey), info);
        }
        const main = plan.blocks.filter(b => b.kind !== "closing");
        assert.equal(main.map(b => b.nodeKey).join(), before.blocks.map(b => b.nodeKey).join(), `gleiche Übungen davor. ${info}`);
        if (plan.blocks.at(-1).kind === "closing") withClosing++;
      }
    }
    assert.ok(withClosing > 400, `Ausklang fehlt zu oft: ${withClosing} von 450`);
  });

  t.test("Ausklang: kein Lob im Rückblick für einen fehlerfreien Ausklang", () => {
    const blocks = [
      { kind: "impulse", mode: "cadence", level: 2, nodeKey: "cadence:2:last", quota: 2 },
      { kind: "closing", mode: "solfege", level: 1, nodeKey: "solfege:1", quota: 2 }
    ];
    const summary = sb.buildDailyRoundSummary({
      plan: { length: 4, blocks }, results: {}, done: 4, solved: 4, firstTry: 3,
      blockStats: [{ done: 2, firstTry: 1 }, { done: 2, firstTry: 2 }]
    }, { completed: true });
    assert.equal(sb.getDailyRoundBlockLabel("closing"), "Ausklang");
    assert.ok(!summary.notes.some(note => note.includes("Ausklang")), summary.notes.join());
    assert.match(summary.notes[0], /^Heute hast du/);
  });

  runStatsTest("Tagesrunde: Ablauf, Zählen & Wiederherstellen", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const settingsBackup = { ...appState.settings };
    const stubs = ["switchView", "playSequence", "showAppToast", "setModalVisibility", "openDailyRoundSummary", "saveUserProfile", "replaceAppHistory"];
    const saved = Object.fromEntries(stubs.map(n => [n, sb[n]]));
    const calls = { views: [], plays: 0, toasts: [], summaries: [] };
    sb.switchView = (v) => { calls.views.push(v); appState.currentView = v; };
    sb.playSequence = () => { calls.plays += 1; };
    sb.showAppToast = (msg) => calls.toasts.push(msg);
    sb.setModalVisibility = () => {};
    sb.openDailyRoundSummary = (summary) => calls.summaries.push(summary);
    sb.saveUserProfile = () => {};
    sb.replaceAppHistory = () => {};
    const viewBackup = appState.currentView;
    try {
      appState.profile = sb.createDefaultProfile();
      appState.currentView = "home";
      Object.assign(appState.settings, {
        mode: "cadence", difficulty: 3, cadencePos: "random", autoNextAfterCorrect: false, solfegeAutoNext: false,
        loop: true, randomBpm: true, bpm: 77, chordDifficulty: 2
      });
      const practiceBefore = JSON.stringify(appState.profile.practice || {});
      const plan = {
        length: 4,
        blocks: [
          { kind: "warmup", mode: "chord-arp-up", level: 1, nodeKey: "chord-arp-up:1", quota: 2 },
          { kind: "impulse", mode: "cadence", level: 2, nodeKey: "cadence:2:last", quota: 2 }
        ]
      };
      assert.equal(sb.startDailyRound(plan), true);
      assert.equal(appState.dailyRound.active, true);
      assert.equal(appState.settings.mode, "chord-arp-up");
      assert.equal(appState.settings.chordDifficulty, 1);
      assert.equal(appState.settings.autoNextAfterCorrect, true, "Automatisch weiter an");
      assert.equal(appState.settings.loop, false);
      assert.equal(calls.views.at(-1), "exercise");
      assert.equal(calls.plays, 1, "erste Aufgabe wird gleich vorgespielt");
      assert.ok(/1 \/ 4/.test(sb.getDailyRoundHeaderText()));

      // Aufgaben lösen (Fehlversuch zählt als gelöst, aber nicht auf Anhieb) und überspringen
      const task = (extra = {}) => { const ex = { dailyRoundTask: true, ...extra }; return ex; };
      const t1 = task({ reviewScope: "chord-arp-up", reviewKey: "maj", hadWrongAttempt: true });
      sb.noteDailyRoundSolved(t1);
      sb.noteDailyRoundSolved(t1);
      assert.equal(appState.dailyRound.done, 1, "pro Aufgabe nur einmal");
      sb.noteDailyRoundSkipped(task());
      assert.equal(appState.dailyRound.done, 2);
      assert.equal(appState.dailyRound.solved, 1);
      assert.equal(appState.dailyRound.firstTry, 0);
      sb.noteDailyRoundSolved({ reviewScope: "chord-arp-up" });
      assert.equal(appState.dailyRound.done, 2, "Aufgaben von außerhalb der Runde zählen nicht");

      // Nächste Aufgabe → Teil 2 mit eigener Stufe & Kadenz-Position „Takt 4“
      assert.equal(sb.beforeDailyRoundExercise(), null);
      assert.equal(appState.dailyRound.blockIdx, 1);
      assert.equal(appState.settings.mode, "cadence");
      assert.equal(appState.settings.difficulty, 2);
      assert.equal(appState.settings.cadencePos, "last");
      assert.ok(calls.toasts.some(t => /Teil 2/.test(t)));
      assert.equal(JSON.stringify(appState.profile.practice || {}), practiceBefore, "Übungsstand bleibt unberührt");

      sb.noteDailyRoundSolved(task());
      sb.noteDailyRoundSolved(task());
      assert.equal(appState.dailyRound.finishing, true);
      // Die nächste Aufgabe würde erzeugt → Runde endet
      assert.equal(sb.beforeDailyRoundExercise(), "ended");
      assert.equal(appState.dailyRound, null);
      assert.equal(calls.views.at(-1), "home");
      assert.equal(calls.summaries.length, 1);
      assert.equal(calls.summaries[0].completed, true);
      assert.equal(calls.summaries[0].done, 4);
      assert.ok(calls.summaries[0].notes.some(n => /Kadenzen|Impuls/.test(n)), "Teil ohne Fehlversuch wird genannt");
      // Einstellungen exakt zurück
      assert.equal(appState.settings.mode, "cadence");
      assert.equal(appState.settings.difficulty, 3);
      assert.equal(appState.settings.cadencePos, "random");
      assert.equal(appState.settings.autoNextAfterCorrect, false);
      assert.equal(appState.settings.solfegeAutoNext, false);
      assert.equal(appState.settings.loop, true);
      assert.equal(appState.settings.randomBpm, true);
      assert.equal(appState.settings.bpm, 77);
      assert.equal(appState.settings.chordDifficulty, 2);
      const stats = appState.profile.achievements.stats;
      assert.equal(stats.dailyRoundsCompleted, 1);
      assert.equal(stats.lastDailyRoundDay, sb.getLocalDateKey(Date.now()));
      assert.equal(sb.sanitizeUserProfile(JSON.parse(JSON.stringify(appState.profile))).achievements.stats.dailyRoundsCompleted, 1);

      // Vorzeitiges Ende: unter 3 Aufgaben nur ein Hinweis, ab 3 ein Rückblick ohne „geschafft“
      calls.summaries.length = 0;
      sb.startDailyRound({ length: 6, blocks: [{ kind: "warmup", mode: "solfege", level: 3, nodeKey: "solfege:3", quota: 6 }] });
      assert.equal(appState.settings.solfegeDifficulty, 3);
      assert.equal(appState.settings.solfegeAutoNext, true);
      sb.noteDailyRoundSolved(task());
      sb.endDailyRound({ reason: "left" });
      assert.equal(appState.dailyRound, null);
      assert.equal(appState.settings.mode, "cadence");
      assert.ok(calls.toasts.at(-1).includes("beendet"));
      assert.equal(appState.profile.achievements.stats.dailyRoundsCompleted, 1, "abgebrochene Runde zählt nicht");
      sb.startDailyRound({ length: 6, blocks: [{ kind: "warmup", mode: "solfege", level: 3, nodeKey: "solfege:3", quota: 6 }] });
      for (let i = 0; i < 3; i++) sb.noteDailyRoundSolved(task());
      sb.endDailyRound({ reason: "left" });
      assert.equal(appState.dailyRound, null);

      // Nie während einer Prüfung
      appState.exam = { active: true };
      assert.equal(sb.startDailyRound(plan), false);
    } finally {
      appState.exam = null;
      appState.dailyRound = null;
      stubs.forEach(n => { sb[n] = saved[n]; });
      appState.currentView = viewBackup;
      appState.profile = profileBackup;
      Object.assign(appState.settings, settingsBackup);
    }
  });

  runTest("Hörvergleich-Übergang: Tagesrunde bleibt unbeeinflusst und sperrt konkurrierenden Hörvergleich", () => {
    const profileBackup = appState.profile;
    const viewBackup = appState.currentView;
    const drBackup = appState.dailyRound;
    try {
      appState.profile = sb.createDefaultProfile();
      appState.currentView = "home";
      appState.dailyRound = null;
      const planBefore = JSON.stringify(sb.buildDailyRoundPlan(12));
      const today = sb.getLocalCalendarDayIndex();
      appState.profile.hearingComparisons = {
        majorMinor: {
          baseline: { planVersion: 1, variant: "A", day: today - 8, order: [0,1,2,3,4,5,6,7,8,9,10,11], answers: Array(12).fill("minor") },
          followUp: { planVersion: 1, variant: "B", day: today, order: [11,10,9,8,7,6,5,4,3,2,1,0], answers: Array(12).fill("major") }
        }
      };
      assert.equal(JSON.stringify(sb.buildDailyRoundPlan(12)), planBefore, "Hörvergleich verändert Tagesrunden-Plan nicht");
      appState.dailyRound = { active: true };
      assert.equal(sb.hearingComparisonBlocked(), true, "Aktive Tagesrunde blockiert Hörvergleich");
      appState.dailyRound = null;
    } finally {
      appState.dailyRound = drBackup;
      appState.currentView = viewBackup;
      appState.profile = profileBackup;
    }
  });
};
