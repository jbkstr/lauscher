// Hörpausen in der Tagesrunde und „Heute nur hören“ (js/listening-pause*.js): Tonsatz und Vortrag über alle Stücke und viele
// Zufallswerte (rund 15 Sekunden, ruhiger Schluss, spielbarer Umfang, der Vortrag ändert keine Noten), Verteilung und Auswahl
// der Pausen sowie der Ablauf im Rundenfenster (erst nach Tipp, Überspringen, Escape, Hintergrund, anderes Fenster, Stille).
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["listeningPauseHistory", "listeningPause", "listeningWakeLock", "_dailyRoundListenOnly", "_dailyRoundPendingPlan",
    "_dailyRoundLastEndedAt", "_dailyRoundSuppressPlayOnce", "closingMusicHistory", "closingMusicSession", "_roundEndMilestones", "_dailyRoundLastSummary"] };
  const pieces = () => getLex("LISTENING_PAUSES");
  const perform = (piece, seed) => getLex("performListeningPause")(piece, { seed });

  t.suite("daily-round");

  t.test("Hörpause: zwölf Stücke, jedes mit Thema, Pegel und benannten Klängen", { tier: "fast" }, () => {
    const topics = getLex("LISTENING_PAUSE_TOPICS");
    assert.equal(new Set(pieces().map(p => p.id)).size, 12);
    assert.equal([...getLex("LISTENING_SESSION_ORDER")].sort().join(), pieces().map(p => p.id).sort().join(), "„Heute nur hören“ kennt jedes Stück");
    for (const piece of pieces()) {
      assert.ok(topics[piece.topic], piece.topic);
      assert.ok(piece.gainDb > 0 && piece.gainDb < 10, `${piece.id}: gemessener Pegel`);
      const named = piece.cells.filter(cell => cell.sound || cell.name);
      assert.ok(named.length >= 2, piece.id);
      for (const cell of named) {
        const name = cell.name || sb.getClosingMusicSoundName(...cell.sound);
        assert.ok(name && !/[()]/.test(name), `${piece.id}: ${cell.sound}`);
        if (cell.sub) assert.ok(sb.getListeningPauseSub(cell.sub), `${piece.id}: ${cell.sub}`);
      }
    }
  });

  t.test("Hörpause: Länge, Umfang, Anschlag und ruhiger Schluss in jedem Vortrag", {}, (ctx) => {
    const RANGE = { piano: [28, 96], strings: [36, 84], guitar: [38, 84], bass: [21, 50], perc: [-Infinity, Infinity] };
    const seeds = ctx.iterations({ fast: 1, standard: 12, deep: 120 });
    for (const piece of pieces()) for (let seed = 0; seed < seeds; seed++) {
      const { notes, end, length, cells } = perform(piece, seed), id = `${piece.id} (${seed})`;
      assert.ok(length >= 13.5 && length <= 19.5, `${id}: ${length.toFixed(1)} s`);
      assert.equal(cells.length, piece.cells.length, id);
      cells.forEach((cell, i) => assert.ok(cell.nameAt >= cell.at && (!i || cell.at > cells[i - 1].at) && cell.nameAt < end, `${id}: Name ${i}`));
      for (const n of notes) {
        assert.ok(n.at >= 0 && n.vel > 0 && n.vel <= 1, `${id}: ${n.inst} ${n.at} ${n.vel}`);
        if (n.inst === "perc") continue;
        assert.ok(n.midi >= RANGE[n.inst][0] && n.midi <= RANGE[n.inst][1], `${id}: ${n.inst} ${n.midi}`);
        assert.ok(n.dur > 0.05 && n.at + n.dur + n.releaseSec <= length + 0.05, `${id}: ${n.inst} klingt über das Ende hinaus`);
      }
      const last = Math.max(...notes.map(n => n.at));
      assert.ok(end - last >= 1.2 && length - end >= 1.2, `${id}: nach dem letzten Einsatz Ruhe, dann ein gemeinsamer Ausklang`);
    }
  });

  t.test("Hörpause: Der Vortrag ändert keine Noten und klingt nie zweimal gleich", {}, () => {
    const count = piece => piece.cells.reduce((sum, cell) => sum + Object.values(cell.tracks).flat().length, 0);
    for (const piece of pieces()) {
      const a = perform(piece, 1), again = perform(piece, 1), b = perform(piece, 2);
      const score = run => run.notes.filter(n => n.inst !== "perc").map(n => `${n.inst} ${n.midi}`).sort();
      assert.equal(JSON.stringify(a), JSON.stringify(again), `${piece.id}: gleicher Zufall, gleicher Vortrag`);
      assert.deepEqual([...new Set(score(a))], [...new Set(score(b))], `${piece.id}: gleiche Töne`);
      assert.notEqual(JSON.stringify(a.notes), JSON.stringify(b.notes), piece.id);
      assert.ok(count(piece) > 0);
    }
  });

  t.test("Hörpause: Die Gitarre bleibt innerhalb einer Figur bei einer Aufnahme und ähnlicher Stärke", {}, (ctx) => {
    const seeds = ctx.iterations({ fast: 1, standard: 20, deep: 200 });
    const piece = pieces().find(p => p.id === "triads-guitar");
    for (let seed = 0; seed < seeds; seed++) {
      const guitar = perform(piece, seed).notes.filter(n => n.inst === "guitar").sort((a, b) => a.beat - b.beat);
      const figures = new Map();
      guitar.forEach(n => { const key = Math.floor(n.beat / 3); figures.set(key, [...(figures.get(key) || []), n]); });
      for (const [key, notes] of figures) {
        assert.equal(new Set(notes.map(n => n.layer)).size, 1, `Figur ${key} (${seed}): eine Aufnahme`);
        const levels = notes.map(n => 20 * Math.log10(n.vel));
        assert.ok(Math.max(...levels) - Math.min(...levels) <= 6, `Figur ${key} (${seed}): ${levels.map(v => v.toFixed(1))}`);
      }
    }
  });

  t.test("Hörpause: Allein tragende Streicher bleiben dunkel, Nachbartöne reiben sich nicht", {}, (ctx) => {
    const seeds = ctx.iterations({ fast: 1, standard: 20, deep: 200 });
    const piece = pieces().find(p => p.id === "endings-strings");
    // Jeder Strich ist einzeln nach Hörprobe abgenommen, ohne Angabe gilt „natural“
    assert.deepEqual(Object.fromEntries(pieces().filter(p => p.cells.some(c => c.tracks.strings)).map(p => [p.id, p.bowing || "natural"])), {
      "thirds-strings": "natural", "triads-strings": "natural", "triads-guitar": "clear", "endings-strings": "soft", "modes-strings": "natural", "degrees-strings": "clear"
    });
    for (let seed = 0; seed < seeds; seed++) {
      const strings = perform(piece, seed).notes.filter(n => n.inst === "strings");
      strings.forEach(n => assert.ok(n.shelf <= -1.5 && n.tint.every(([, value]) => value <= -1.5), `${n.midi} (${seed}): zu hell`));
      strings.forEach(old => strings.filter(n => !n.stroke && Math.abs(n.midi - old.midi) === 1 && n.at > old.at + .4)
        .forEach(n => assert.ok(old.at + old.dur - n.at < .3, `${old.midi} klingt in ${n.midi} hinein (${seed})`)));
    }
  });

  t.test("Hörpause: Kurz 1, Normal 2, Lang 3, nie mehr als Teilwechsel und gleichmäßig verteilt", {}, () => {
    const blocks = (length, ...quotas) => [...sb.getListeningPauseBlocks({ length, blocks: quotas.map(quota => ({ quota })) })];
    assert.deepEqual(blocks(12, 3, 4, 3, 2), [0, 1]);
    assert.deepEqual(blocks(21, 5, 7, 6, 3), [0, 1, 2]);
    assert.equal(blocks(6, 2, 2, 2).length, 1);
    assert.deepEqual(blocks(12, 6, 6), [0], "ein Teilwechsel, eine Pause");
    assert.deepEqual(blocks(12, 12), [], "ohne Teilwechsel keine Pause");
  });

  const run = (results, modes = ["interval-melodic"]) => ({
    plan: { length: 12, blocks: modes.map(mode => ({ mode, quota: 6 })) }, blockStats: modes.map(() => ({ done: 6 })), blockIdx: 0, doneInBlock: 6,
    results: Object.fromEntries(results.map(([scope, key, seq], i) => [i, { scope, key, seq }]))
  });

  t.test("Hörpause: Verwechselte Klänge zuerst, dann geübte, sonst Terzen oder Dreiklänge", LEX, () => {
    const topic = (...args) => sb.pickListeningPause(run(...args)).piece.topic;
    const modes = ["interval-melodic", "chord-arp-up"];
    assert.equal(topic([["interval-melodic", "m3", [1]], ["chord-arp-up", "min", [0, 1]]], modes), "triads");
    assert.equal(topic([["interval-melodic", "m3", [0, 1]], ["chord-arp-up", "min", [1]]], modes), "thirds");
    assert.equal(topic([["interval-melodic", "TT", [1]]]), "tritone");
    assert.equal(topic([["interval-melodic", "P8", [1]]]), "thirds", "der Tritonus kommt nur, wenn er dran war");
    assert.equal(topic([], ["cadence-endings"]), "endings");
    assert.ok(["thirds", "triads"].includes(topic([], ["prod-soundstage"])), "ohne passendes Stück eines, das alle kennen");
    assert.equal(sb.pickListeningPause(run([["interval-melodic", "m3", [1]]])).fromRound, true);
    assert.equal(sb.pickListeningPause(run([], ["prod-soundstage"])).fromRound, false);
  });

  t.test("Hörpause: innerhalb einer Sitzung nie dasselbe Stück zweimal hintereinander", LEX, (ctx) => {
    ctx.resetAppState();
    const modes = ["interval-melodic", "chord-arp-up", "cadence", "modes-scale", "solfege", "rhythm-tap-back", "prod-soundstage"].filter(mode => getLex("MODE_CATEGORY_MAP")[mode]);
    const seen = new Set();
    let last = "";
    const rounds = ctx.iterations({ fast: 40, standard: 300, deep: 3000 });
    for (let i = 0; i < rounds; i++) {
      const { piece } = sb.pickListeningPause(run([], [modes[Math.floor(ctx.rng() * modes.length)]]));
      assert.notEqual(piece.id, last, `Runde ${i}`);
      last = piece.id;
      seen.add(piece.id);
      sb.noteListeningPausePlayed(piece.id);
    }
    assert.ok(seen.size >= 9, [...seen].join());
    assert.equal(sb.localStorage.getItem("lauschebaer_listening_pause_v1"), null);
    sb.resetListeningPauseHistory();
    assert.equal(getLex("listeningPauseHistory").length, 0);
    assert.equal(sb.pickListeningPause(run([]), () => false), null, "nur geladene Instrumente");
  });

  t.test("Tagesrunde: Beim Start verschwinden nur die alten Musikverläufe", LEX, (ctx) => {
    ctx.resetAppState();
    ctx.dom();
    sb.localStorage.setItem("lauschebaer_closing_music_v1", '["major-piano"]');
    sb.localStorage.setItem("lauschebaer_listening_pause_v1", '["thirds-piano"]');
    sb.localStorage.setItem("lauschebaer_profile_v1", "{}");
    sb.initDailyRound();
    assert.equal(sb.localStorage.getItem("lauschebaer_closing_music_v1"), null);
    assert.equal(sb.localStorage.getItem("lauschebaer_listening_pause_v1"), null);
    assert.equal(sb.localStorage.getItem("lauschebaer_profile_v1"), "{}");
  });

  /** Runde vor dem Wechsel zum zweiten Teil, ohne echten Klang */
  function setup(ctx, { muted = false } = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom();
    const log = { played: 0, stopped: 0, plays: 0, generated: 0, modals: [], toasts: [], events: [], ready: true };
    Object.assign(getLex("audioEngine"), {
      isInitialized: true, isClosingMusicReady: () => log.ready, getActiveChordStems: () => ["piano"], prefetchClosingMusic: () => {},
      playClosingMusic: () => { log.played += 1; return 0.1; }, stopPlayback: () => { log.stopped += 1; }
    });
    state.master.muted = muted;
    sb.prepareAudioNonBlocking = () => {};
    sb.showAppToast = text => log.toasts.push(text);
    sb.applyDailyRoundBlockSettings = () => {};
    sb.playSequence = () => { if (!sb.shouldBlockDailyRoundPlayback()) log.plays += 1; };
    sb.generateExercise = () => { if (sb.beforeDailyRoundExercise() === null) log.generated += 1; };
    const realModal = sb.setModalVisibility;
    sb.setModalVisibility = (name) => { log.modals.push(name); return realModal(name); };
    const r = { ...run([["interval-melodic", "m3", [0, 1]]], ["interval-melodic", "chord-arp-up"]), active: true, done: 6 };
    state.dailyRound = r;
    state.currentView = "exercise";
    const next = () => { sb.generateExercise(); sb.playSequence(); };
    return { state, timers, log, r, next };
  }
  const FLOW = LEX;
  const phase = () => getLex("listeningPause")?.phase;

  t.test("Hörpause: beginnt erst nach „Anhören“ und führt von selbst zum nächsten Teil", FLOW, (ctx) => {
    const { timers, log, r, next } = setup(ctx);
    next();
    assert.equal(phase(), "ready");
    assert.equal(log.modals.at(-1), "dailyRound");
    timers.advance(60000);
    assert.equal(log.played, 0, "ohne Tipp bleibt es still");
    assert.equal(log.generated + log.plays, 0, "keine neue Aufgabe hinter dem Fenster");
    assert.equal(r.blockIdx, 0);
    sb.playListeningPause();
    assert.equal(log.played, 1);
    timers.advance(12000);
    assert.equal(sb.isListeningPauseActive(), true);
    timers.advance(9000);
    assert.equal(sb.isListeningPauseActive(), false);
    assert.equal(log.modals.at(-1), null);
    assert.equal(r.blockIdx, 1);
    assert.equal(log.generated, 1);
    assert.equal(log.plays, 1, "die nächste Aufgabe erklingt gleich");
    assert.equal(getLex("listeningPauseHistory").length, 1);
    assert.equal(sb.offerRoundListeningPause(r, () => {}), false, "nach diesem Teil gibt es keine Pause");
  });

  t.test("Hörpause: Auch der letzte Klang vor der Pause zählt für die Auswahl", FLOW, (ctx) => {
    const { r, next } = setup(ctx);
    r.results = {};
    sb.prepareRoundListeningPause(r);
    r.results.last = { scope: "chord-arp-up", key: "min", seq: [0, 1] };
    next();
    assert.equal(getLex("listeningPause").pieces[0].topic, "triads");
    assert.match(sb.describeListeningPause().sub, /aus deiner Runde/);
  });

  t.test("Hörpause: Überspringen, Tipp, Escape und ✕ führen gleich zum nächsten Teil", FLOW, (ctx) => {
    const ways = {
      "Überspringen": () => sb.leaveListeningPause(),
      "Escape ohne Musik": () => sb.setModalVisibility(null),
      "Tipp während der Musik": ({ timers }) => {
        sb.playListeningPause();
        sb.tapListeningPause();
        assert.equal(sb.isListeningPauseActive(), true, "der Tipp auf „Anhören“ zählt nicht");
        timers.advance(3000);
        sb.tapListeningPause();
      },
      "Escape während der Musik": ({ timers }) => { sb.playListeningPause(); timers.advance(3000); sb.setModalVisibility(null); }
    };
    for (const [name, way] of Object.entries(ways)) {
      const ctxRun = setup(ctx), { timers, log, r, next } = ctxRun;
      next();
      way(ctxRun);
      assert.equal(sb.isListeningPauseActive(), false, name);
      assert.equal(r.blockIdx, 1, name);
      assert.equal(`${log.generated} ${log.plays}`, "1 1", name);
      if (log.played) assert.ok(log.stopped >= 1, `${name}: Musik angehalten`);
      timers.advance(60000);
      assert.equal(log.generated, 1, `${name}: kein zweiter Wechsel`);
    }
  });

  t.test("Hörpause: Hintergrund hält an, ein anderes Fenster geht still weiter, Verlassen beendet sie", FLOW, (ctx) => {
    let env = setup(ctx);
    env.next();
    sb.playListeningPause();
    env.timers.advance(2000);
    sb.stopAllAudioSessionsForBackground();
    assert.equal(phase(), "ready", "wartet wieder auf „Anhören“");
    env.timers.advance(60000);
    assert.equal(env.log.generated, 0);
    sb.playListeningPause();
    assert.equal(env.log.played, 2);
    sb.setModalVisibility("about");
    assert.equal(sb.isListeningPauseActive(), false);
    assert.equal(`${env.log.generated} ${env.log.plays}`, "1 0");
    env = setup(ctx);
    env.next();
    sb.playListeningPause();
    sb.endDailyRound({ reason: "replaced" });
    assert.equal(sb.isListeningPauseActive(), false);
    env.timers.advance(60000);
    assert.equal(env.log.generated, 0, "keine neue Aufgabe nach dem Verlassen");
  });

  t.test("Hörpause: ohne Klang geht die Runde ohne Pause weiter, auch die Minuten stimmen dann", FLOW, (ctx) => {
    const cases = {
      "Schalter aus": state => { state.settings.playCorrectAnswerAudio = false; },
      "stumm": state => { state.master.muted = true; },
      "Lautstärke null": state => { state.master.volume = 0; }
    };
    for (const [name, change] of Object.entries(cases)) {
      const { state, log, r, next } = setup(ctx);
      change(state);
      next();
      assert.equal(sb.isListeningPauseActive(), false, name);
      assert.equal(`${r.blockIdx} ${log.generated} ${log.plays}`, "1 1 1", name);
    }
    const { state } = setup(ctx);
    const minutes = () => getLex("DAILY_ROUND_LENGTHS").map(sb.getDailyRoundMinutes).join();
    assert.equal(minutes(), "3,6,11");
    state.master.muted = true;
    assert.equal(minutes(), "3,5,10");
  });

  t.test("Hörpause: Laden die Instrumente nicht, geht es nach kurzer Zeit weiter", FLOW, (ctx) => {
    const { timers, log, r, next } = setup(ctx);
    log.ready = false;
    next();
    sb.playListeningPause();
    timers.advance(3000);
    assert.equal(phase(), "loading");
    timers.advance(5000);
    assert.equal(sb.isListeningPauseActive(), false);
    assert.equal(`${log.played} ${r.blockIdx} ${log.generated}`, "0 1 1");
  });

  t.test("Heute nur hören: zehn Stücke mit Stille dazwischen, rund drei Minuten, zählt als Übungstag", { ...FLOW, practiceStats: true }, (ctx) => {
    const { state, timers, log } = setup(ctx);
    state.dailyRound = null;
    state.currentView = "home";
    const before = JSON.stringify(state.profile.levelStats || {});
    assert.equal(sb.startListeningSession(), true);
    let sec = 0, gapMs = 0;
    while (phase() !== "done" && sec < 400) { timers.advance(100); sec += 0.1; if (phase() === "gap") gapMs += 100; }
    assert.equal(log.played, 10);
    assert.ok(sec > 160 && sec < 200, `${sec.toFixed(0)} s`);
    assert.ok(gapMs / 9 >= 1000, "vor jedem neuen Stück gut eine Sekunde Stille");
    const stats = state.profile.achievements.stats;
    const day = sb.getLocalDateKey(Date.now());
    assert.equal(stats.practiceDays.length, 1);
    assert.ok(Object.values(stats.practiceDaySeconds)[0] >= 150, day);
    assert.equal(stats.dailyRoundsCompleted || 0, 0, "keine geschaffte Tagesrunde");
    assert.equal(JSON.stringify(state.profile.levelStats || {}), before, "nichts wird „sicher“");
    sb.leaveListeningPause();
    assert.equal(sb.isListeningPauseActive(), false);
    // Beim erneuten Start in derselben Sitzung geht es woanders weiter
    const played = getLex("listeningPauseHistory");
    assert.notEqual(sb.buildListeningSession()[0].id, played.at(-1));
  });

  t.test("Heute nur hören: Nächstes Stück, frühes Beenden, Hintergrund und Stille", FLOW, (ctx) => {
    let { state, timers, log } = setup(ctx);
    state.dailyRound = null;
    state.currentView = "home";
    sb.startListeningSession();
    timers.advance(4000);
    sb.skipListeningPausePiece();
    assert.equal(phase(), "gap");
    timers.advance(1500);
    assert.equal(log.played, 2);
    sb.tapListeningPause();
    assert.equal(phase(), "playing", "ein Tipp ins Fenster beendet nichts");
    sb.stopAllAudioSessionsForBackground();
    assert.equal(phase(), "ready");
    sb.setModalVisibility(null);
    assert.equal(sb.isListeningPauseActive(), false, "nach wenigen Sekunden gleich zu");
    assert.equal(state.profile.achievements?.stats?.practiceDays?.length || 0, 0, "zählt erst ab einer Minute");
    ({ state, timers, log } = setup(ctx, { muted: true }));
    assert.equal(sb.startListeningSession(), false);
    assert.equal(log.toasts.length, 1);
  });

  t.test("Heute nur hören: Im Entdecker-Modus nur, was dort geübt wird", FLOW, (ctx) => {
    const { state } = setup(ctx);
    assert.equal(sb.buildListeningSession().length, 10);
    sb.isExplorerModeEnabled = () => true;
    const allowed = sb.getDailyRoundAllowedCategories(), topics = getLex("LISTENING_PAUSE_TOPICS");
    for (const { topic } of sb.buildListeningSession()) assert.ok(allowed.includes(topics[topic].category) && topic !== "tritone", topic);
    void state;
  });
};
