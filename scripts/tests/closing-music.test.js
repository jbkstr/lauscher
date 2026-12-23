// Schlussmusik (js/closing-music.js) nach Tagesrunde und Übe-Mix: Tonsatz und Vortrag werden über alle Fassungen, Klangbausteine
// und viele Zufallswerte geprüft (Schlussakkord nach 5 bis 6 Sekunden, nach 8 Sekunden Stille, ruhiger Schluss, spielbarer Umfang),
// dazu die Auswahl (passend zur Runde, nie dieselbe Phrase zweimal hintereinander, auch nach Neustart und zwischen Runde und Mix)
// und der Ablauf im Rundenfenster (Tipp, Escape, Hintergrund, anderes Fenster, Stille, Meilensteine im Rückblick).
"use strict";

const SETTLE_SEC = 0.25; // Nach dem Schlussakkord folgen neue Töne nie dichter als so

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["closingMusicHistory", "closingMusicSession", "_roundEndMilestones", "_dailyRoundLastSummary"] };
  const phrases = () => getLex("CLOSING_MUSIC_PHRASES");
  const perform = (...args) => getLex("performClosingMusic")(...args);
  const pcOf = midi => ((midi % 12) + 12) % 12;
  const material = (modes, sounds = {}) => ({ modes, sounds: new Map(Object.entries(sounds)) });

  t.suite("daily-round");

  function eachPerformance(ctx, visit) {
    const seeds = ctx.iterations({ fast: 1, standard: 6, deep: 60 });
    for (const phrase of phrases()) for (const take of phrase.takes) {
      const motifs = phrase.motifs ? Object.keys(phrase.motifs) : [undefined];
      for (const motif of motifs) for (let seed = 0; seed < seeds; seed++) {
        const notes = perform(phrase, take, { ...(motif ? { motif } : {}), seed });
        visit({ phrase, take, motif, notes, id: `${phrase.id}-${take.id} ${motif || ""} (${seed})` });
      }
    }
  }

  t.test("Schlussmusik: sechs Phrasen mit je drei Begleitungen, jede mit eigenem Pegel", { tier: "fast" }, () => {
    assert.equal(phrases().map(p => p.id).join(), "major,minor,cadence,mode,rhythm,neutral");
    const ids = phrases().flatMap(p => p.takes.map(take => `${p.id}-${take.id}`));
    assert.equal(new Set(ids).size, 18);
    assert.equal(Object.keys(getLex("CLOSING_MUSIC_GAIN_DB")).sort().join(), [...ids].sort().join());
    for (const phrase of phrases()) {
      assert.ok(new Set(phrase.takes.map(take => take.shift)).size >= 2, `${phrase.id}: mehrere Tonarten`);
      if (phrase.motifs) assert.equal(phrase.takes.map(take => take.sound).sort().join(), Object.keys(phrase.motifs).sort().join());
    }
  });

  t.test("Schlussmusik: Länge, Reihenfolge, Umfang und ruhiger Schluss in jeder Fassung", {}, (ctx) => {
    const RANGE = { piano: [28, 96], strings: [36, 84], guitar: [38, 81], bass: [21, 50], voice: [48, 74] };
    eachPerformance(ctx, ({ phrase, notes, id }) => {
      let prev = -Infinity;
      notes.forEach(n => {
        assert.ok(n.at >= 0 && n.at >= prev, `${id}: nach Zeit sortiert`);
        prev = n.at;
        assert.ok(n.vel > 0 && n.vel <= 1, `${id}: Anschlag ${n.vel}`);
        if (n.inst === "perc") return assert.ok(n.at < 6, `${id}: Schlagwerk endet mit dem Schlussakkord`);
        const [low, high] = RANGE[n.inst];
        assert.ok(n.midi >= low && n.midi <= high, `${id}: ${n.inst} ${n.midi}`);
        assert.ok(n.dur > 0.05, `${id}: Dauer ${n.dur}`);
        assert.ok(n.at + n.dur + n.releaseSec <= 8, `${id}: nach 8 Sekunden ist es still`);
      });
      const arrival = notes.filter(n => n.beat === phrase.arrival).map(n => n.at);
      assert.ok(Math.min(...arrival) >= 5 && Math.max(...arrival) <= 6, `${id}: Schlussakkord bei ${Math.min(...arrival)}`);
      const late = notes.filter(n => n.beat > phrase.arrival).map(n => n.at);
      late.forEach((at, i) => assert.ok(at - (i ? late[i - 1] : Math.max(...arrival)) >= SETTLE_SEC, `${id}: ruhiger Schluss`));
    });
  });

  t.test("Schlussmusik: Der Vortrag ändert keine Noten und klingt nie zweimal gleich", {}, () => {
    for (const phrase of phrases()) for (const take of phrase.takes) {
      const signature = seed => perform(phrase, take, { seed }).map(n => `${n.inst}${n.midi ?? n.kind}@${n.beat}`).sort().join();
      const times = seed => perform(phrase, take, { seed }).map(n => n.at).join();
      assert.equal(signature(1), signature(2), `${phrase.id}-${take.id}`);
      assert.notEqual(times(1), times(2), `${phrase.id}-${take.id}`);
      assert.equal(times(3), times(3), "gleicher seed, gleicher Vortrag");
      assert.notEqual(perform(phrase, take).map(n => n.at).join(), perform(phrase, take).map(n => n.at).join(), "ohne seed jedes Mal neu");
    }
  });

  t.test("Schlussmusik: Der Klang der Runde passt in jeder Begleitung zum ersten Akkord", {}, () => {
    for (const phrase of phrases().filter(p => p.motifs)) {
      const home = phrase.id === "major" ? [0, 4, 7] : [9, 0, 4];
      for (const take of phrase.takes) for (const motif of Object.keys(phrase.motifs)) {
        const melody = phrase.motifs[motif].map(([, , midi]) => midi);
        assert.ok(melody.every(midi => home.includes(pcOf(midi))), `${phrase.id} ${motif}`);
        const played = perform(phrase, take, { motif, seed: 1 }).filter(n => n.inst === "piano").map(n => n.midi - take.shift);
        melody.forEach(midi => assert.ok(played.includes(midi), `${phrase.id}-${take.id} ${motif}: ${midi} fehlt`));
        const semitones = getLex("HARMONIC_DATA").intervals[motif]?.semitones;
        if (semitones) assert.equal(melody[1] - melody[0], semitones, `${motif} ist wirklich dieses Intervall`);
        else assert.equal(melody.map(m => m - melody[0]).join(), { maj: "0,4,7", min: "0,3,7" }[motif], motif);
      }
    }
  });

  t.test("Schlussmusik: Auswahl richtet sich nach den geübten Klängen", {}, (ctx) => {
    ctx.resetAppState();
    const ids = m => sb.getClosingMusicPhrases(m).map(p => p.id).join();
    assert.equal(ids(material(["cadence"])), "cadence,neutral");
    assert.equal(ids(material(["cadence-minor"])), "minor,neutral");
    assert.equal(ids(material([])), "major,neutral", "immer mindestens zwei");
    assert.equal(ids(material(["interval-melodic"])), "major,minor,neutral");
    assert.equal(ids(material(["interval-melodic"], { m3: "interval" })), "minor,neutral", "nur Moll hat einen Klang der Runde");
    assert.equal(ids(material(["interval-melodic"], { m3: "interval", P5: "interval" })), "major,minor,neutral");
    const map = getLex("MODE_CATEGORY_MAP");
    for (const mode of Object.keys(map)) assert.ok(sb.getClosingMusicPhrases(material([mode])).length >= 2, mode);
    const byCategory = category => Object.keys(map).find(mode => map[mode] === category);
    assert.equal(ids(material([byCategory("rhythm")])), "rhythm,neutral");
    assert.equal(ids(material([byCategory("modes")])), "mode,neutral");
    // Der Baustein stammt aus der Runde, wenn dort einer vorkam
    const choice = sb.pickClosingMusic(material(["interval-melodic"], { m6: "interval" }));
    assert.equal(choice.phrase.id === "minor" ? choice.motif : "m6", "m6");
  });

  t.test("Schlussmusik: nie dieselbe Phrase zweimal hintereinander, alle Fassungen kommen dran", { isolate: LEX }, (ctx) => {
    ctx.resetAppState();
    const modes = Object.keys(getLex("MODE_CATEGORY_MAP"));
    const rounds = ctx.iterations({ fast: 40, standard: 400, deep: 3000 });
    const keys = ["P5", "M6", "maj", "m3", "m6", "min", "authentic", "dorian", "P4"];
    const seen = new Set();
    getLex("closingMusicHistory = null");
    let last = "";
    for (let i = 0; i < rounds; i++) {
      const pick = list => list[Math.floor(ctx.rng() * list.length)];
      const m = material(Array.from({ length: 1 + Math.floor(ctx.rng() * 4) }, () => pick(modes)), Object.fromEntries([pick(keys), pick(keys)].map(k => [k, "x"])));
      if (i % 5 === 0) getLex("closingMusicHistory = null"); // Neustart: nur der Speicher zählt
      const choice = sb.pickClosingMusic(m);
      assert.ok(choice, "immer eine Wahl");
      assert.notEqual(choice.phrase.id, last, `Runde ${i}`);
      last = choice.phrase.id;
      seen.add(choice.id);
      sb.noteClosingMusicPlayed(choice.id);
    }
    if (rounds >= 400) assert.equal(seen.size, 18, "jede Fassung kommt vor");
    // Zwei Wochen lang dieselbe Runde: jede Fassung der passenden Phrasen kommt dran, bevor sich eine wiederholt
    sb.resetClosingMusicHistory();
    const two = Array.from({ length: 14 }, () => { const c = sb.pickClosingMusic(material(["cadence"])); sb.noteClosingMusicPlayed(c.id); return c.id; });
    assert.equal(new Set(two.slice(0, 6)).size, 6);
    // Kaputter Speicher stört nicht
    for (const broken of ["{", "null", "[1,2]", "\"x\""]) {
      sb.localStorage.setItem("lauschebaer_closing_music_v1", broken);
      getLex("closingMusicHistory = null");
      assert.ok(sb.pickClosingMusic(material([])));
    }
    // Nur geladene Instrumente
    assert.ok(sb.pickClosingMusic(material(["cadence"]), stems => stems.every(s => s === "piano")).stems.every(s => s === "piano"));
    assert.equal(sb.pickClosingMusic(material(["cadence"]), () => false), null);
  });

  /** Rundenende ohne echten Klang: Die Engine meldet nur, dass sie spielt */
  function setup(ctx, engineOverrides = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const engine = getLex("audioEngine");
    const log = { played: 0, stopped: 0, modals: [], summaries: [], toasts: [], prefetched: [] };
    Object.assign(engine, {
      isInitialized: true, isClosingMusicReady: () => true, getActiveChordStems: () => ["piano"],
      prefetchClosingMusic: stems => log.prefetched.push([...stems].join()),
      playClosingMusic: () => { log.played += 1; return 0.1; }, stopPlayback: () => { log.stopped += 1; }, ...engineOverrides
    });
    sb.prepareAudioNonBlocking = () => {};
    sb.queueAppToast = text => log.toasts.push(text);
    const realModal = sb.setModalVisibility;
    sb.setModalVisibility = (name) => { log.modals.push(name); return realModal(name); };
    const realSummary = sb.openDailyRoundSummary;
    sb.openDailyRoundSummary = (summary) => { log.summaries.push(summary); return realSummary(summary); };
    const run = { plan: { length: 2, blocks: [{ mode: "interval-melodic" }] }, blockStats: [{ done: 2 }], results: { a: { scope: "interval", key: "P5" } } };
    const summary = { completed: true, done: 2, firstTry: 2, notes: [] };
    const finish = () => { sb.beginRoundEnd(); sb.finishRoundWithMusic(run, summary); };
    return { state, timers, dom, log, run, summary, finish };
  }
  const FLOW = { isolate: LEX };

  t.test("Schlussmusik: erklingt vor dem Rückblick, der von selbst folgt", FLOW, (ctx) => {
    const { timers, log, finish } = setup(ctx);
    finish();
    assert.equal(log.played, 1);
    assert.equal(log.summaries.length, 0, "erst die Musik");
    assert.equal(sb.isClosingMusicActive(), true);
    timers.advance(5000);
    assert.equal(log.summaries.length, 0);
    timers.advance(1800);
    assert.equal(log.summaries.length, 1, "Rückblick kurz nach dem Schlussakkord");
    assert.equal(log.stopped, 0, "die Musik klingt darunter aus");
    timers.advance(20000);
    assert.equal(log.summaries.length, 1);
  });

  t.test("Schlussmusik: Tipp, Escape und Hintergrund führen gleich zum Rückblick", FLOW, (ctx) => {
    const { timers, log, finish } = setup(ctx);
    finish();
    sb.skipClosingMusic();
    assert.equal(log.summaries.length, 0, "der Tipp auf die letzte Antwort zählt nicht");
    timers.advance(500);
    sb.skipClosingMusic();
    assert.equal(log.summaries.length, 1);
    assert.equal(log.stopped, 1);
    finish();
    sb.setModalVisibility(null);
    assert.equal(log.summaries.length, 2, "Schließen zeigt den Rückblick statt alles zu schließen");
    assert.equal(sb.isClosingMusicActive(), false);
    finish();
    sb.stopAllAudioSessionsForBackground();
    assert.equal(log.summaries.length, 3);
    timers.advance(20000);
    assert.equal(log.summaries.length, 3, "kein zweiter Rückblick");
  });

  t.test("Schlussmusik: „Zurück“ öffnet den Rückblick, das nächste schließt ihn", FLOW, (ctx) => {
    const { log, finish } = setup(ctx);
    const pushed = [];
    sb.pushAppHistory = modal => pushed.push(modal);
    sb.switchView = () => {};
    finish();
    const back = () => sb.applyHistorySnapshot({ idx: 0, view: "home", modal: null });
    log.modals.length = 0;
    back();
    assert.equal(log.summaries.length, 1);
    assert.equal(log.modals.at(-1), "dailyRound", "Rückblick bleibt offen");
    assert.equal(pushed.length, sb.getOpenModalName() === "dailyRound" ? 1 : 0, "eigener Schritt für den Rückblick");
    back();
    assert.equal(log.modals.at(-1), null);
    assert.equal(log.summaries.length, 1);
  });

  t.test("Schlussmusik: Der genannte Klang heißt wie in der Übung, ohne Formel", {}, () => {
    assert.equal(sb.getClosingMusicSoundName("chord-arp-up", "min"), "Moll-Dreiklang");
    assert.equal(sb.getClosingMusicSoundName("interval-melodic", "P5"), "Reine Quinte");
    assert.equal(sb.getClosingMusicSoundName("cadence-endings", "authentic"), "Ganzschluss");
    assert.match(sb.getLocalizedCadenceEndingDef("deceptive").label, /Trugschluss/);
    for (const take of phrases().flatMap(p => p.takes).filter(take => ["authentic", "deceptive", "plagal"].includes(take.sound))) {
      const name = sb.getClosingMusicSoundName("cadence-endings", take.sound);
      assert.ok(name.length > 6 && !/[()]/.test(name), name);
    }
    assert.equal(sb.getClosingMusicSoundName(undefined, "P5"), "");
    assert.equal(sb.getClosingMusicSoundName("gibt-es-nicht", "P5"), "");
  });

  t.test("Schlussmusik: ohne Klang kommt der Rückblick sofort", FLOW, (ctx) => {
    const cases = {
      "Schalter aus": state => { state.settings.playCorrectAnswerAudio = false; },
      "stumm": state => { state.master.muted = true; },
      "Lautstärke null": state => { state.master.volume = 0; },
      "Audio nicht bereit": () => { getLex("audioEngine").isInitialized = false; },
      "alle Instrumente aus": () => { getLex("audioEngine").getActiveChordStems = () => []; },
      "nichts geladen": () => { getLex("audioEngine").isClosingMusicReady = () => false; },
      "Engine lehnt ab": () => { getLex("audioEngine").playClosingMusic = () => null; }
    };
    for (const [name, change] of Object.entries(cases)) {
      const { state, log, run, finish } = setup(ctx);
      change(state);
      if (name !== "nichts geladen" && name !== "Engine lehnt ab") {
        sb.prepareClosingMusic(run);
        assert.equal(log.prefetched.length, 0, `${name}: lädt nichts`);
      }
      finish();
      assert.equal(log.summaries.length, 1, name);
      assert.equal(log.played, 0, name);
      assert.equal(sb.isClosingMusicActive(), false, name);
      assert.equal(sb.localStorage.getItem("lauschebaer_closing_music_v1"), null, `${name}: nichts gemerkt`);
    }
  });

  t.test("Schlussmusik: Instrumente werden kurz vor Schluss einmal geladen und dann auch gespielt", FLOW, (ctx) => {
    const { log, run, finish } = setup(ctx);
    sb.prepareClosingMusic(run);
    sb.prepareClosingMusic(run);
    assert.equal(log.prefetched.length, 1);
    const chosen = run.closingMusic.id;
    finish();
    assert.equal(JSON.parse(sb.localStorage.getItem("lauschebaer_closing_music_v1")).pop(), chosen);
  });

  t.test("Rundenende: Meilensteine stehen im Rückblick, sonst wie gewohnt als Hinweis", FLOW, (ctx) => {
    const { timers, log, dom, finish } = setup(ctx);
    const first = [{ id: "category-explorer" }];
    finish();
    sb.showNewAchievementsToast(first);
    assert.equal(log.toasts.length, 0);
    timers.advance(8000);
    const notes = sb.document.getElementById("dailyRoundSummaryNotes");
    const text = notes.innerHTML + (notes.children || []).map(li => li.textContent).join();
    assert.ok(text.includes(sb.getLocalizedAchievementCopy(first[0].id).title), text);
    // Nach dem Rückblick und außerhalb der Runde bleibt es beim Hinweis
    sb.showNewAchievementsToast(first);
    assert.equal(log.toasts.length, 1);
    // Ein anderes Fenster verdrängt die Musik: kein Rückblick, aber der Meilenstein geht nicht verloren
    finish();
    sb.showNewAchievementsToast(first);
    sb.setModalVisibility("about");
    assert.equal(log.summaries.length, 1);
    assert.equal(log.toasts.length, 2);
    assert.equal(sb.isClosingMusicActive(), false);
    void dom;
  });
};
