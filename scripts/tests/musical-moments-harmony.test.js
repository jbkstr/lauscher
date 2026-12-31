// Klingende Antwort für Kadenzen, Schlussarten, Modulation und Modi (js/musical-moments-harmony.js): Der Tonsatz wird über alle
// Stufen, Tonarten, Wege, Spielweisen und Serienstände geprüft. Zuerst klingt, was gesucht war, am Ende ein vollständiger
// Grundakkord im spielbaren Umfang. Dazu der Ablauf: Klang, Wartezeit, Stille und unveränderte Bühnentexte.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

const MIN_WAIT_MS = 2100;            // zwei Akkorde dauern so lange wie die Antwort auf ein Intervall
const MAX_WAIT_MS = 2560;            // drei Akkorde samt Ausklang, Stille und Vorlauf der Wiedergabe
const MIN_SILENCE_MS = 1000;         // hörbarer Ausklang (0,6 s) plus Stille (0,4 s)

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["successEchoSession", "recentEchoStyles", "echoPlays"] };
  const pcOf = midi => ((midi % 12) + 12) % 12;
  const CADENCE_MODES = ["cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor"];
  const MODE_MODES = ["modes-scale", "modes-char", "modes-cadence"];
  const ALL = [...CADENCE_MODES, "modulation", ...MODE_MODES];

  t.suite("musical-moments");

  const ECHO_STYLES = getLex("ECHO_STYLES");
  const ECHO_END_SEC = getLex("ECHO_END_SEC");
  const ECHO_FADE_SEC = getLex("ECHO_FADE_SEC");
  const HARMONIC_DATA = getLex("HARMONIC_DATA");
  const MODE_ECHO_MOVES = getLex("MODE_ECHO_MOVES");
  const getExerciseModeLevelSettingKey = getLex("getExerciseModeLevelSettingKey");
  const getExerciseModeSpec = getLex("getExerciseModeSpec");
  const rootKeyNames = Object.keys(HARMONIC_DATA.roots);

  function generate(state, mode, level) {
    state.settings.mode = mode;
    state.settings[getExerciseModeLevelSettingKey(mode)] = level;
    sb.generateExercise();
    return state.currentExercise;
  }

  /** Alle Umgebungen × Spielweisen × Serienstände einer Aufgabe */
  function eachEcho(ex, mode, visit) {
    const build = sb.getExerciseModeHandler(mode, "successEcho");
    let contexts = null;
    build(ex, { pick: (key, list) => { contexts = [...list]; return { style: ECHO_STYLES[0], context: list[0] }; } });
    assert.ok(contexts?.length, `${mode} ${ex.targetItem.key}: keine klingende Antwort`);
    contexts.forEach((context, c) => ECHO_STYLES.forEach(style => [0, 1, 2, 3].forEach(fullness => {
      visit(build(ex, { fullness, pick: () => ({ style, context }) }), { context, style, fullness, id: `${mode} ${ex.targetItem.key} (${ex.keyName || ex.targetItem.label}), Weg ${c}, ${style.id}, Stufe ${fullness}` });
    })));
  }

  const homeOf = (ex, state) => {
    if (ex.chosenKey) return MODE_ECHO_MOVES[ex.chosenKey].home.map(step => pcOf(ex.rootMidi + step));
    let root = ex.rootMidi || HARMONIC_DATA.roots[state.currentKey].midi;
    let minor = ex.tonality === "minor";
    if (ex.type === "modulation") {
      const target = sb.modulationDestination(ex.signature, ex.minor, ex.reviewKey);
      root = sb.notationKeyTonic(target.signature, target.minor).midi;
      minor = target.minor;
    }
    return [0, minor ? 3 : 4, 7].map(step => pcOf(root + step));
  };

  t.test("Kadenzen, Modulation und Modi: am Ende ein vollständiger Grundakkord im spielbaren Umfang", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.cadencePos = "random";
    state.settings.modesRoot = "random";
    const problems = [];
    let cases = 0;
    const answers = new Set();
    for (const mode of ALL) for (const level of getExerciseModeSpec(mode).levels) {
      for (let i = 0; i < ctx.iterations({ fast: 6, standard: 24, deep: 120 }); i++) {
        if (CADENCE_MODES.includes(mode)) state.currentKey = ctx.rng.pick(rootKeyNames);
        const ex = generate(state, mode, level);
        answers.add(`${mode}|${ex.targetItem.key}`);
        const home = homeOf(ex, state);
        eachEcho(ex, mode, (echo, { id }) => {
          cases++;
          const fail = msg => problems.push(`${id}: ${msg}`);
          const end = echo.endSec || ECHO_END_SEC;
          const events = [...echo.events];
          const all = events.flatMap(ev => [...ev.notes]);
          if (all.some(n => !Number.isInteger(n)) || Math.min(...all) < 31 || Math.max(...all) > 88) fail(`Umfang ${Math.min(...all)}–${Math.max(...all)}`);
          if (events[0].at !== 0) fail("beginnt nicht sofort");
          if (end > 1.42) fail(`dauert ${end}`);
          if (events.some(ev => !(ev.velocity > 0.4 && ev.velocity < 0.95))) fail("Anschlag");
          if (events.some(ev => !(ev.dur > 0.14))) fail("Dauer");
          const last = events.filter(ev => ev.at + ev.dur > end - 0.001);
          if (last.some(ev => Math.abs(ev.at + ev.dur + ev.releaseSec - end - ECHO_FADE_SEC) > 1e-6)) fail("Ausklang");
          if (events.some(ev => !last.includes(ev) && !(ev.releaseSec >= 0.1 && ev.releaseSec <= 0.2))) fail("Akkordwechsel zu hart oder verwaschen");
          if (end + 0.6 - Math.max(...events.map(ev => ev.at)) < 0.7) fail("letzter Einsatz hat keine Zeit zum Klingen");
          const ringing = [...new Set(last.flatMap(ev => [...ev.notes]))].sort((a, b) => a - b);
          const pcs = ringing.map(pcOf);
          if (home.some(pc => !pcs.includes(pc))) fail(`Akkord unvollständig: ${ringing}`);
          if (pcs.some(pc => !home.includes(pc))) fail(`fremder Ton: ${ringing}`);
          if (pcs[0] !== home[0]) fail(`Bass ist nicht der Grundton: ${ringing}`);
          if (ringing.some((m, n) => n > 0 && m < 55 && m - ringing[n - 1] < 5)) fail(`tiefe Lage zu eng: ${ringing}`);
          const lastHit = new Map();
          events.forEach(ev => ev.notes.forEach(note => {
            if (ev.at - (lastHit.get(note) ?? -1) < 0.2) fail(`Ton ${note} klopft bei ${ev.at.toFixed(2)} s`);
            lastHit.set(note, ev.at);
          }));
        });
      }
    }
    assert.ok(cases > 5000, `nur ${cases} Fälle`);
    assert.ok(answers.size > 45, `nur ${answers.size} verschiedene Antworten`);
    assert.deepEqual(problems.slice(0, 8), [], `${problems.length} von ${cases} Fällen`);
  });

  t.test("Akkordfolgen kommen ruhig an: kein Schritt kürzer als der vorige und keiner unter 0,4 s", () => {
    const timing = getLex("PROGRESSION_STEPS");
    assert.deepEqual(Object.keys(timing).sort(), [...getLex("ECHO_STYLES")].map(style => style.id).sort());
    for (const [id, { 2: two, 3: three }] of Object.entries(timing)) {
      assert.equal(two.length, 2, id);
      assert.equal(three.length, 3, id);
      const gaps = [two[1], three[1], three[2] - three[1]].map(step => step * getLex("ECHO_SIXTEENTH_SEC"));
      assert.ok(gaps.every(gap => gap >= 0.4) && gaps[2] >= gaps[1] - 1e-6, `${id}: ${gaps.map(gap => gap.toFixed(2))}`);
    }
  });

  t.test("Jede Kadenzstufe kennt mindestens einen Weg zum Grundakkord, Leitton und Septime lösen sich auf", () => {
    const ways = getLex("CADENCE_ECHO_WAYS");
    const pools = [1, 2, 3, 4, 5].flatMap(level => [false, true].flatMap(minor => [...sb.getCadencePoolForLevel(level, minor)]));
    for (const key of [...new Set(pools)]) {
      assert.ok(ways[key]?.length, key);
      assert.ok(ways[key].every(way => way[way.length - 1] === "I" && way.length <= 2), key);
    }
    const problems = [];
    const roots = Object.values(getLex("HARMONIC_DATA").roots).map(root => root.midi);
    for (const root of roots) for (const key of ["V", "V7", "V65", "V6"]) for (const tonic of ["I", "i"]) {
      const n = sb.buildChordNotes(root, getLex("HARMONIC_DATA").degrees[key]);
      const heard = sb.toEchoChord({ notes: n.chordNotes, bass: n.bassNote });
      const [chord] = sb.continueEchoChords(heard, [tonic], root);
      const goals = chord.voices.map(m => pcOf(m - root));
      if (!goals.includes(0)) problems.push(`${root} ${key}→${tonic}: ${heard.voices} → ${chord.voices}`);
    }
    assert.deepEqual(problems, []);
  });

  t.test("Zuerst klingt, was gesucht war; offene Schlüsse bekommen ihre Auflösung", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.cadencePos = "last";
    const at0 = echo => [...echo.events].filter(ev => ev.at === 0).flatMap(ev => [...ev.notes]).sort((a, b) => a - b);
    const midis = bar => [...bar.notes, bar.bass].map(sb.noteToMidi).sort((a, b) => a - b);
    for (const mode of ["cadence", "cadence-minor"]) for (let level = 1; level <= 5; level++) for (let i = 0; i < 6; i++) {
      const ex = generate(state, mode, level);
      eachEcho(ex, mode, (echo, { id }) => assert.deepEqual(at0(echo), [...new Set(midis(ex.targetItem))], id));
    }
    const heardFirst = {};
    for (let i = 0; i < 40; i++) {
      const ex = generate(state, "cadence-endings", 3);
      const starts = new Set();
      eachEcho(ex, "cadence-endings", echo => starts.add(at0(echo).join()));
      heardFirst[ex.targetItem.key] = [...starts].every(start => ex.bars.slice(1).some(bar => midis(bar).join() === start))
        && ["half", "deceptive"].includes(ex.targetItem.key) === ([...starts].join("|") === midis(ex.bars[3]).join());
    }
    assert.deepEqual(heardFirst, { ...heardFirst, authentic: true, half: true, deceptive: true, plagal: true });
  });

  t.test("Jeder Modus lässt seinen Charakterton hören und klingt anders als die übrigen", () => {
    const moves = getLex("MODE_ECHO_MOVES");
    const color = { ionian: 11, dorian: 9, phrygian: 1, lydian: 6, mixolydian: 10, aeolian: 8, locrian: 6, harm_minor: 11 };
    assert.deepEqual(Object.keys(moves).sort(), Object.keys(getLex("MODES_TRAINING_DATA")).sort());
    for (const [key, move] of Object.entries(moves)) {
      const scale = [...getLex("MODES_TRAINING_DATA")[key].intervals].map(pcOf);
      for (const part of ["home", "turn", "vamp", "start"]) if (move[part]) {
        assert.ok([...move[part]].every(step => scale.includes(pcOf(step))), `${key}: ${part} verlässt die Tonleiter`);
      }
      assert.ok([...move.turn].map(pcOf).includes(color[key]), `${key}: Wendung ohne Charakterton`);
      assert.ok([...move.vamp, ...(move.start || [])].map(pcOf).includes(color[key]), `${key}: Pendel ohne Charakterton`);
    }
    for (const part of ["turn", "vamp"]) {
      const sounds = Object.values(moves).map(move => [...(move.start || move.home), "|", ...move[part]].join());
      assert.equal(new Set(sounds).size, sounds.length, part);
    }
  });

  function setup(ctx, mode, level) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    engine.isInitialized = true;
    engine.instrumentReverbMix = { ...engine.instrumentReverbMix, piano: 0.06 };
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    state.currentView = "exercise";
    state.settings.autoNextAfterCorrect = true;
    state.settings.loop = false;
    const ex = generate(state, mode, level);
    spy.reset();
    const run = () => {
      sb.handleAnswer(ex.targetItem.key, t.createStubElement());
      const calls = spy.calls.filter(c => c.name === "playStep" && c.args[3] === "success-echo");
      const text = dom.el("stageFunctionText").textContent;
      let ms = 0;
      while (state.currentExercise === ex && ms < 5000) { timers.advance(5); ms += 5; }
      engine.stopPlayback();
      return { ms, calls, text };
    };
    return { state, ex, run };
  }

  t.test("Ablauf: Klang, danach Stille, gleicher Bühnentext; ausgeschaltet so schnell wie bisher", LEX, (ctx) => {
    for (const mode of ALL) {
      const off = setup(ctx, mode, 1);
      off.state.settings.playCorrectAnswerAudio = false;
      const silent = off.run();
      assert.equal(silent.calls.length, 0, mode);
      assert.equal(silent.ms, 1050, mode);
      assert.equal(silent.text, off.ex.targetItem.label, mode);

      const on = setup(ctx, mode, 1);
      const { ms, calls, text } = on.run();
      assert.ok(calls.length >= 4, `${mode}: kein Klang`);
      assert.equal(text, on.ex.targetItem.label, mode);
      const starts = calls.map(c => c.args[4].atTime);
      const lastEnd = Math.max(...calls.map(c => c.args[4].atTime + c.args[1])) - Math.min(...starts);
      assert.ok(ms >= MIN_WAIT_MS && ms <= MAX_WAIT_MS && ms - lastEnd * 1000 >= MIN_SILENCE_MS, `${mode}: nächste Aufgabe nach ${ms} ms, Klang ${lastEnd.toFixed(2)} s`);
    }
  });
};
