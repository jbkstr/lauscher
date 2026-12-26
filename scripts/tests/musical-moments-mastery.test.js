// Musik zu „Sitzt jetzt sicher“ (js/musical-moments-mastery.js): Der Tonsatz wird über alle Übungen, Stufen, Tonarten und
// Charaktere geprüft (Klänge der Stufe, passendes Tongeschlecht, ruhiger Schluss auf dem Grundakkord, spielbarer Umfang), dazu
// der Wechsel der vier Charaktere über Neustarts hinweg. Und der Ablauf: Musik nur, wenn die Bühne eine Stufe würdigt, der Text
// bleibt bis zur nächsten Aufgabe stehen, ein Tipp geht sofort weiter, ohne Klang bleibt es bei der kurzen Wartezeit.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

const FULL_BITS = (1 << 20) - 1;
const INTERVALS = ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"];
const CHORDS = ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion", "jazz-voicings"];
const CADENCES = ["cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor", "modulation"];
const WITH_MUSIC = [...INTERVALS, ...CHORDS, ...CADENCES];

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["stageMoment", "stageComebackUntil", "successEchoSession", "recentEchoStyles", "echoPlays", "lastLevelMusicId"] };
  const pcOf = midi => ((midi % 12) + 12) % 12;
  const characters = () => [...getLex("LEVEL_MUSIC_CHARACTERS")];

  t.suite("musical-moments");

  function generate(state, mode, level) {
    state.settings.mode = mode;
    state.settings[getLex("getExerciseModeLevelSettingKey")(mode)] = level;
    sb.generateExercise();
    return state.currentExercise;
  }

  /** Alle Stufen mit Musik in vielen Tonarten: visit({ ex, scene, set, id, characterId, music }) */
  function eachPiece(ctx, visit) {
    const state = ctx.resetAppState();
    const phrases = getLex("LEVEL_MUSIC_PHRASES");
    const roots = Object.keys(getLex("HARMONIC_DATA").roots);
    for (const mode of WITH_MUSIC) for (const level of getLex("getExerciseModeSpec")(mode).levels) {
      for (let i = 0; i < ctx.iterations({ fast: 6, standard: 30, deep: 120 }); i++) {
        state.currentKey = ctx.rng.pick(roots);
        const ex = generate(state, mode, level);
        const scene = sb.getLevelMusicScene(mode, level, ex);
        for (const characterId of characters()) {
          const set = scene.sets.find(id => !scene.degrees || phrases[id][characterId].degrees.every(d => scene.degrees.includes(d)));
          const music = sb.buildLevelMusic(scene, characterId);
          visit({ state, mode, level, ex, scene, set, characterId, phrase: phrases[set]?.[characterId], music, id: `${mode} Stufe ${level} in ${state.currentKey}, ${characterId}` });
        }
      }
    }
  }

  t.test("Musik zur Stufe: jede Übung, Stufe und Tonart endet ruhig auf dem vollständigen Grundakkord", LEX, (ctx) => {
    const problems = [];
    const seenSets = new Set();
    let cases = 0;
    eachPiece(ctx, ({ scene, set, characterId, phrase, music, id }) => {
      cases++;
      const fail = msg => problems.push(`${id}: ${msg}`);
      if (!music) { fail("kein Stück"); return; }
      seenSets.add(`${set}|${scene.minor}|${characterId}`);
      const { events, endSec } = music;
      const all = events.flatMap(ev => [...ev.notes]);
      if (all.some(n => !Number.isInteger(n)) || Math.min(...all) < 33 || Math.max(...all) > 92) fail(`Umfang ${Math.min(...all)}–${Math.max(...all)}`);
      if (events[0].at !== 0 || endSec < 3.2 || endSec > 3.5) fail(`Dauer ${endSec}`);
      if (events.some(ev => !(ev.velocity > 0.41 && ev.velocity < 0.94))) fail("Anschlag außerhalb der mittleren Klangstufe");
      // Nur Töne der Tonart: Dur, in Moll harmonisch oder natürlich
      const scale = scene.minor ? [0, 2, 3, 5, 7, 8, 10, 11] : [0, 2, 4, 5, 7, 9, 11];
      const foreign = all.filter(n => !scale.includes(pcOf(n - scene.tonicMidi)));
      if (foreign.length) fail(`fremde Töne ${foreign}`);
      // Schluss: Grundton im Bass, Akkord vollständig, alles verklingt gemeinsam
      const last = events.filter(ev => ev.at + ev.dur > endSec - 0.001);
      if (last.some(ev => Math.abs(ev.at + ev.dur + ev.releaseSec - endSec - getLex("ECHO_FADE_SEC")) > 1e-6)) fail("Ausklang");
      if (events.some(ev => !last.includes(ev) && !(ev.releaseSec >= 0.1 && ev.releaseSec <= 0.2))) fail("Akkordwechsel zu hart oder verwaschen");
      const ringing = [...new Set(last.flatMap(ev => [...ev.notes]))].sort((a, b) => a - b);
      const pcs = ringing.map(n => pcOf(n - scene.tonicMidi));
      const home = [0, scene.minor ? 3 : 4, 7];
      if (home.some(pc => !pcs.includes(pc))) fail(`Schlussakkord unvollständig: ${ringing}`);
      if (pcs.some(pc => ![...home, ...(set === "seventh" ? [11] : [])].includes(pc))) fail(`fremder Ton im Schlussakkord: ${ringing}`);
      if (pcs[0] !== 0) fail(`Bass ist nicht der Grundton: ${ringing}`);
      // Ruhig enden: nach dem Schlussakkord eine Achtel Abstand oder ein perlender Griff
      const late = [...new Set(events.map(ev => ev.at))].filter(at => at >= phrase.arrival - 1e-6);
      late.slice(1).forEach((at, i) => {
        const gap = at - late[i];
        if (gap > getLex("ECHO_STRUM_SEC") + 0.002 && gap < 0.24 - 1e-6) fail(`gehetzt: ${late[i].toFixed(2)} → ${at.toFixed(2)}`);
      });
      if (endSec + 0.6 - Math.max(...late) < 0.7) fail("letzter Einsatz hat keine Zeit zum Klingen");
      const lastHit = new Map();
      events.forEach(ev => ev.notes.forEach(note => {
        if (ev.at - (lastHit.get(note) ?? -1) < 0.4) fail(`Ton ${note} klopft bei ${ev.at.toFixed(2)} s`);
        lastHit.set(note, ev.at);
      }));
      for (const at of new Set(events.map(ev => ev.at))) {
        const sounding = [...new Set(events.filter(ev => ev.at <= at + 0.15 && ev.at + ev.dur > at + 0.16).flatMap(ev => [...ev.notes]))].sort((a, b) => a - b);
        if (sounding.length > 2 && sounding[1] - sounding[0] < 7) fail(`tiefe Lage zu eng bei ${at}: ${sounding}`);
        if (sounding.some((n, i) => i > 0 && n < 50 && n - sounding[i - 1] < 5)) fail(`Bass matschig bei ${at}: ${sounding}`);
      }
    });
    assert.ok(cases > 1500, `nur ${cases} Fälle`);
    // 5 Sammlungen: Akkorde nur in Dur, Intervalle und Kadenzen auch in Moll
    assert.equal(seenSets.size, (2 * 1 + 3 * 2) * 4, [...seenSets].join(" "));
    assert.deepEqual(problems.slice(0, 8), [], `${problems.length} von ${cases} Fällen`);
  });

  t.test("Musik zur Stufe: nur Klänge, die in der Stufe vorkommen", LEX, (ctx) => {
    const sets = {};
    const cadenceDegrees = {};
    eachPiece(ctx, ({ mode, level, scene, set, characterId }) => {
      sets[`${mode}:${level}`] = `${set}${scene.minor ? "-moll" : ""}`;
      if (mode === "cadence" || mode === "cadence-minor") (cadenceDegrees[`${mode}:${level}`] ||= {})[characterId] = set;
    });
    const levelsWith = value => Object.keys(sets).filter(key => sets[key] === value);
    // Moll-Stufen klingen in Moll, Stufen mit beiden Terzen in Dur
    for (const mode of INTERVALS) assert.deepEqual(levelsWith("interval-moll").filter(key => key.startsWith(`${mode}:`)).map(key => Number(key.split(":")[1])), [6, 7, 8, 9], mode);
    // Septakkorde nur, wo sie geübt wurden
    assert.deepEqual(levelsWith("triad").sort(), [
      "chord-arp-down:1", "chord-arp-down:6", "chord-arp-up:1", "chord-arp-up:6", "chord-inversions:1", "chord-inversions:2", "chord-inversions:4", "chord-inversions:5",
      "chord-inversions:6", "chord-type-inversion:1", "chord-type-inversion:2", "interval-chords:1", "interval-chords:6"
    ]);
    // Kadenz-Stücke ohne ii und iii, solange die Stufe sie nicht enthält
    for (const mode of ["cadence", "cadence-minor"]) {
      assert.deepEqual(cadenceDegrees[`${mode}:1`], { bloom: "primary", song: "primary", choral: "primary", musicbox: "primary" }, mode);
      assert.deepEqual(cadenceDegrees[`${mode}:2`], { bloom: "diatonic", song: "diatonic", choral: "diatonic", musicbox: "diatonic" }, mode);
      assert.deepEqual(cadenceDegrees[`${mode}:3`], { bloom: "diatonic", song: "diatonic", choral: "primary", musicbox: "primary" }, mode);
    }
    assert.deepEqual(["ii65", "V7", "I64", "iio6", "ii7b5", "VII", "V/V", "bII7", "N6"].map(sb.getBaseCadenceDegree), ["ii", "v", "i", "ii", "ii", "vii", "", "", ""]);
  });

  t.test("Musik zur Stufe: Der gelöste Akkord hat in der neuen Tonart seinen Platz", LEX, (ctx) => {
    const state = ctx.resetAppState();
    state.currentKey = "C";
    const homes = {};
    for (let i = 0; i < 200; i++) {
      const ex = generate(state, "interval-chords", 2);
      homes[ex.targetItem.key] = pcOf(sb.getLevelMusicScene("interval-chords", 2, ex).tonicMidi);
    }
    assert.deepEqual([homes.maj, homes.maj7, homes["7"], homes.sus4, homes.m7, homes.min], [0, 0, 5, 5, 10, 10], "C und Cmaj7 in C, C7 und Csus4 in F, Cm7 in B-Dur");
  });

  const TODAY = () => sb.getLevelStatsDay();
  const almost = {
    mastered: () => [19, FULL_BITS >> 1, TODAY() - 1, 1, 0, 0, 0, 0],
    refreshed: () => [40, FULL_BITS, TODAY() - 20, 4, 1, 0, TODAY() - 1, 2 + 2 * 4],
    lasting: () => [90, FULL_BITS, TODAY() - 190, 9, 1, 3, TODAY() - 1, 2 + 2 * 4]
  };

  t.test("Vier Charaktere im Wechsel, auch wenn die App dazwischen neu startet", LEX, (ctx) => {
    const state = ctx.resetAppState();
    const ids = characters();
    const forget = () => getLex("lastLevelMusicId = null");   // wie nach einem Neustart
    assert.equal(ids.length, 4);
    for (const restart of [true, false]) {
      state.profile.levelStats = {};
      forget();
      const heard = [];
      for (let level = 1; level <= 6; level++) {
        state.profile.levelStats[`solfege:${level}`] = almost.mastered();
        sb.recordPracticeNodeResult(true, `solfege:${level}`);
        if (restart) forget();
        heard.push(sb.pickLevelMusicCharacter(ids));
      }
      assert.deepEqual(heard, [...ids, ...ids.slice(0, 2)], restart ? "mit Neustart" : "in einer Sitzung");
      // Eine bestandene Auffrischung zählt ebenfalls weiter
      state.profile.levelStats["solfege:3"] = almost.refreshed();
      sb.recordPracticeNodeResult(true, "solfege:3");
      assert.equal(state.profile.levelStats["solfege:3"][5], 1);
      if (restart) forget();
      assert.equal(sb.pickLevelMusicCharacter(ids), ids[2]);
    }
    // Fällt eine Stufe zurück, klingt trotzdem nie zweimal dasselbe hintereinander
    const again = [1, 2, 3].map(() => sb.pickLevelMusicCharacter(ids));
    assert.ok(again.every((id, i) => i === 0 || id !== again[i - 1]), again.join());
  });

  function setup(ctx, mode, level, kind = "mastered") {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.renderUI = () => sb.clearStageMoments();       // wie resetCentralStage beim Zeichnen der nächsten Aufgabe
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    sb.showAppToast = () => {};
    sb.announceForScreenReader = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    engine.isInitialized = true;
    engine.instrumentReverbMix = { ...engine.instrumentReverbMix, piano: 0.06 };
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    state.currentView = "exercise";
    state.exam = null;
    state.settings.autoNextAfterCorrect = true;
    state.settings.loop = false;
    state.settings.playCorrectAnswerAudio = true;
    const ex = generate(state, mode, level);
    if (kind) state.profile.levelStats[sb.getPracticeNodeKeyFromSettings()] = almost[kind]();
    spy.reset();
    const run = () => {
      sb.handleAnswer(ex.targetItem.key, t.createStubElement());
      const calls = spy.calls.filter(c => c.name === "playStep");
      let ms = 0;
      let textGoneAt = null;
      while (state.currentExercise === ex && ms < 7000) {
        timers.advance(5);
        ms += 5;
        if (ms > 500 && state.currentExercise === ex && !getLex("stageMoment")?.isShown) textGoneAt ??= ms;
      }
      engine.stopPlayback();
      return { ms, calls, textGoneAt };
    };
    return { state, ex, run, engine, timers, spy };
  }
  const durationOf = calls => Math.max(...calls.map(c => c.args[4].atTime + c.args[1])) - Math.min(...calls.map(c => c.args[4].atTime));

  t.test("Ablauf: Wird eine Stufe sicher, klingt ihre Musik statt der gewohnten Antwort, der Text bleibt bis zur nächsten Aufgabe", LEX, (ctx) => {
    for (const mode of WITH_MUSIC) for (const kind of ["mastered", "refreshed", "lasting"]) {
      const { run } = setup(ctx, mode, 1, kind);
      const { ms, calls, textGoneAt } = run();
      assert.ok(calls.length >= 8 && calls.every(c => c.args[3] === "success-echo"), `${mode}: ${calls.length} Klänge, ${[...new Set(calls.map(c => c.args[3]))]}`);
      const sec = durationOf(calls);
      assert.ok(sec > 3.2 && sec < 3.5, `${mode}: Musik dauert ${sec}`);
      assert.ok(ms >= 4300 && ms <= 4620 && ms - sec * 1000 >= 1000, `${mode}: nächste Aufgabe nach ${ms} ms`);
      assert.equal(textGoneAt, null, `${mode}: Text verschwindet nach ${textGoneAt} ms`);
    }
    // Mit viel Hall wartet die nächste Aufgabe länger, der Text ebenfalls
    const hall = setup(ctx, "interval-melodic", 1);
    hall.engine.instrumentReverbMix.piano = 0.48;
    const { ms, textGoneAt } = hall.run();
    assert.ok(ms > 4700 && ms <= 5020, `${ms} ms`);
    assert.equal(textGoneAt, null);
  });

  t.test("Ablauf: ohne Anlass, ohne Klang und in Runden bleibt alles wie gewohnt", LEX, (ctx) => {
    const usual = setup(ctx, "interval-melodic", 1, null).run();
    assert.ok(durationOf(usual.calls) < 1.2 && usual.ms < 2160, "gewöhnliche richtige Antwort");
    const chordReveal = setup(ctx, "interval-chords", 1, null).run();
    assert.ok(chordReveal.calls.every(c => c.args[3] === "interval"), "Akkorde bestätigen weiter mit ihren Einzeltönen");

    // Fortschrittshinweise aus: kein Moment, keine Musik
    const noHints = setup(ctx, "interval-melodic", 1);
    noHints.state.profile.showProgressHints = false;
    assert.ok(durationOf(noHints.run().calls) < 1.2, "Fortschrittshinweise aus");

    // Tagesrunde nennt die Stufe im Rückblick
    const round = setup(ctx, "interval-melodic", 1);
    const { noteDailyRoundSolved } = sb;
    sb.noteDailyRoundSolved = () => {};
    round.state.dailyRound = { active: true };
    sb.handleAnswer(round.ex.targetItem.key, t.createStubElement());
    assert.equal(round.state.dailyRound.levelChanges.length, 1);
    assert.ok(durationOf(round.spy.calls.filter(c => c.name === "playStep")) < 1.2, "Tagesrunde");
    round.engine.stopPlayback();
    round.state.dailyRound = null;
    sb.noteDailyRoundSolved = noteDailyRoundSolved;

    // Klang aus oder stumm: Der Moment bleibt, die Wartezeit ist die kurze
    for (const silence of [s => { s.settings.playCorrectAnswerAudio = false; }, s => { s.master.muted = true; }]) {
      const quiet = setup(ctx, "cadence", 1);
      silence(quiet.state);
      const { ms, calls } = quiet.run();
      assert.equal(calls.length, 0);
      assert.equal(ms, 3200);
    }

    // Übungen ohne eigene Stücke behalten ihre klingende Antwort
    const modes = setup(ctx, "modes-scale", 1).run();
    assert.ok(durationOf(modes.calls) < 1.5 && modes.ms === 3200, `Modi: ${modes.ms} ms`);
  });

  t.test("Ablauf: Ein Tipp geht sofort weiter, danach läuft nichts nach", LEX, (ctx) => {
    const { state, ex, engine, timers } = setup(ctx, "chord-arp-up", 2);
    sb.handleAnswer(ex.targetItem.key, t.createStubElement());
    timers.advance(100);
    assert.equal(sb.skipSuccessEcho(), false, "Doppeltipp auf die Antwort");
    timers.advance(1100);
    assert.equal(sb.skipSuccessEcho(), true);
    const next = state.currentExercise;
    assert.notEqual(next, ex);
    assert.equal(getLex("stageMoment"), null);
    timers.advance(6000);
    assert.equal(state.currentExercise, next, "kein zweites Weiterschalten");
    engine.stopPlayback();
  });

  t.test("Die Spieluhr klingt nur auf dem Klavier allein", LEX, (ctx) => {
    const heard = stems => {
      const { state, ex, engine } = setup(ctx, "interval-melodic", 1);
      engine.getActiveChordStems = () => stems;
      let offered = null;
      const pick = sb.pickLevelMusicCharacter;
      sb.pickLevelMusicCharacter = ids => { offered = [...ids]; return pick(ids); };
      sb.handleAnswer(ex.targetItem.key, t.createStubElement());
      sb.pickLevelMusicCharacter = pick;
      engine.stopPlayback();
      assert.ok(state.exerciseSolved);
      return offered;
    };
    assert.deepEqual(heard(["piano"]), characters());
    assert.deepEqual(heard(["piano", "voice"]), ["bloom", "song", "choral"]);
  });
};
