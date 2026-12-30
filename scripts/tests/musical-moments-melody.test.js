// Klingende Antwort für Melodien und Rhythmen (js/musical-moments-melody.js, js/musical-moments-rhythm.js): Der Tonsatz wird an
// zufällig erzeugten Aufgaben aller Stufen, Begleitungen, Akkordwege, Tempi und Serienstände geprüft. Zuerst zählt, dass genau das
// klingt, was gelöst wurde, dann der ruhige Schluss. Dazu die eigenen Antwortwege: Melodie, Diktat, Nachklopfen und Hörfragen
// klingen nach, lassen Stille vor der nächsten Aufgabe und verhalten sich ohne Klang genau wie vorher.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

const STRUM_SEC = 0.2;               // so schnell steht der gerollte Schlussakkord
const MIN_SILENCE_MS = 1000;         // hörbarer Ausklang (0,6 s) plus Stille (0,4 s)

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["successEchoSession", "recentMelodyFigures", "recentRhythmWay"] };
  const pcOf = midi => ((midi % 12) + 12) % 12;
  const near = (a, b, tolerance = 0.03) => Math.abs(a - b) <= tolerance;
  const MELODY_MODES = ["melody", "phrase-errors", "phrase-features", "aural-features"];
  const RHYTHM_MODES = ["rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove", "aural-pulse"];

  t.suite("musical-moments");

  function generate(state, mode, level, bpm = 90) {
    state.settings.mode = mode;
    state.settings[getLex("getExerciseModeLevelSettingKey")(mode)] = level;
    sb.generateExercise();
    state.activeBpm = bpm;
    return state.currentExercise;
  }
  const levelsOf = mode => [...getLex("getExerciseModeSpec")(mode).levels];
  const build = (ex, options) => sb.getExerciseModeHandler(ex.type, "successEcho")(ex, options);
  const flat = echo => [...echo.events].flatMap(ev => [...ev.notes].map(midi => ({ ...ev, midi })));

  /** Regeln, die für jede klingende Antwort gelten. rest = so lange steht der Schlussakkord */
  function checkCalmEnd(echo, rest, fail) {
    const notes = flat(echo);
    const homeAt = echo.endSec - rest;
    if (notes.some(n => !Number.isInteger(n.midi) || n.midi < 28 || n.midi > 91)) fail(`Umfang ${notes.map(n => n.midi)}`);
    if (notes.some(n => !(n.velocity > 0.41 && n.velocity < 0.94) || !((n.level ?? 1) > 0.1 && (n.level ?? 1) <= 1))) fail("Anschlag");
    if (notes.some(n => !(n.at >= 0 && n.dur > 0.08))) fail("Dauer");
    if (notes.some(n => n.at > homeAt + STRUM_SEC)) fail("nach dem Schlussakkord kommt noch etwas");
    const last = notes.filter(n => n.at + n.dur > echo.endSec - 0.001);
    if (last.some(n => !near(n.at + n.dur + n.releaseSec, echo.endSec + getLex("ECHO_FADE_SEC"), 1e-6))) fail("klingt nicht gemeinsam aus");
    const lastHit = new Map();
    notes.sort((a, b) => a.at - b.at).forEach(n => {
      if (n.at - (lastHit.get(n.midi) ?? -1) < 0.16) fail(`Ton ${n.midi} klopft bei ${n.at.toFixed(2)} s`);
      lastHit.set(n.midi, n.at);
    });
    return { notes, homeAt, last };
  }

  /** Die Melodie der Aufgabe als [MIDI], in der Reihenfolge, in der sie klingen muss */
  function taskMelody(ex) {
    if (ex.type === "melody") return [...ex.melodySlots].map(slot => slot.playedMidi);
    const minor = ex.type === "aural-features" ? ex.answer.includes("minor") : ex.reviewKey === "minor";
    const scale = getLex("NOTATION_SCALE_STEPS")[minor ? "natural" : "major"];
    return [...ex.degrees].map(degree => ex.root + scale[degree]);
  }

  t.test("Melodien: jeder Ton der Aufgabe erklingt, die Begleitung bleibt darunter, am Ende steht der Grundakkord", (ctx) => {
    const state = ctx.resetAppState();
    const problems = [];
    let cases = 0;
    let landings = 0;
    for (const mode of MELODY_MODES) for (const level of levelsOf(mode)) for (const style of mode === "melody" ? ["steady", "rhythmic", "dictation"] : [""]) {
      for (let i = 0; i < ctx.iterations({ fast: 12, standard: 48, deep: 400 }); i++) {
        if (style) Object.assign(state.settings, { melodyStyle: style, melodyOctaveMode: i % 2 ? "multi" : "single", melodyKeyMode: "random" });
        const ex = generate(state, mode, level, [60, 90, 120, 160][i % 4]);
        const figure = getLex("MELODY_ECHO_FIGURES")[i % 3];
        const echo = build(ex, { fullness: i % 4, pickFigure: () => figure });
        const id = `${mode} ${level} ${ex.templateId || ex.reviewKey} ${figure} ${state.activeBpm} BPM`;
        const fail = msg => problems.push(`${id}: ${msg}`);
        cases++;
        const { notes, homeAt, last } = checkCalmEnd(echo, getLex("MELODY_ECHO_REST_SEC"), fail);
        const melody = taskMelody(ex);
        const lead = notes.filter(n => n.level === undefined);
        if (`${lead.slice(0, melody.length).map(n => n.midi)}` !== `${melody}`) fail(`Melodie ${lead.map(n => n.midi)} statt ${melody}`);
        const minor = ex.tonality === "minor" || ex.reviewKey === "minor" || Boolean(ex.answer?.includes("minor"));
        const tonic = pcOf(ex.rootMidi ?? ex.root);
        const chord = [0, minor ? 3 : 4, 7].map(step => pcOf(tonic + step));
        const extra = lead.length - melody.length;
        if (chord.includes(pcOf(melody[melody.length - 1])) ? extra !== 0 : extra !== 1) fail(`${extra} Töne zu viel`);
        landings += extra;
        const pcs = last.map(n => pcOf(n.midi));
        if (pcs.some(pc => !chord.includes(pc)) || !pcs.includes(tonic)) fail(`Schlussakkord ${last.map(n => n.midi)}`);
        const finalNote = lead[lead.length - 1];
        // Sehr tiefe Melodien lassen darunter keinen Platz für die Terz
        if (finalNote.midi >= 60 && !pcs.includes(chord[1])) fail(`Terz fehlt: ${last.map(n => n.midi)}`);
        if (pcOf(Math.min(...last.map(n => n.midi))) !== tonic) fail("Bass ist nicht der Grundton");
        const backing = notes.filter(n => n.level !== undefined && n.at < homeAt - 0.01);
        for (const n of backing) {
          const above = lead.filter(m => m.at < n.at + n.dur - 0.06 && m.at + m.dur > n.at + 0.06);
          if (above.some(m => m.midi <= n.midi)) fail(`Begleitton ${n.midi} liegt nicht unter der Melodie`);
        }
        // Ein Griff rollt über wenige Hundertstel, gezählt wird deshalb von Einsatz zu Einsatz
        const grips = [];
        notes.filter(n => n.at < homeAt - 0.01).forEach(n => { if (!grips.length || n.at - grips[grips.length - 1] > 0.06) grips.push(n.at); });
        grips.forEach((at, k) => { if (k && at - grips[k - 1] < 0.16) fail(`gehetzt bei ${at.toFixed(2)} s`); });
        if (echo.endSec > 6.6) fail(`dauert ${echo.endSec.toFixed(1)} s`);
      }
    }
    assert.ok(cases > 300 && landings > 40, `${cases} Fälle, ${landings} offene Schlüsse`);
    assert.deepEqual(problems.slice(0, 8), [], `${problems.length} von ${cases} Fällen`);
  });

  t.test("Begleitung: Reibungen bleiben selten, und jeder Akkord unterwegs hat seinen Grundton oder seine Terz im Bass", (ctx) => {
    const state = ctx.resetAppState();
    Object.assign(state.settings, { melodyStyle: "rhythmic", melodyOctaveMode: "single", melodyKeyMode: "random" });
    let beats = 0;
    let clashes = 0;
    for (const level of levelsOf("melody")) for (let i = 0; i < ctx.iterations({ fast: 25, standard: 80, deep: 500 }); i++) {
      const ex = generate(state, "melody", level);
      const echo = build(ex);
      const minor = ex.tonality === "minor";
      const chords = getLex("MELODY_ECHO_CHORDS")[minor ? "minor" : "major"];
      const tonic = pcOf(ex.rootMidi);
      [...echo.windows].forEach(win => {
        const chord = chords[win.key];
        assert.ok([chord.pcs[0], chord.pcs[1]].includes(pcOf(win.bass - tonic)), `${win.key}: Bass ${win.bass}`);
        // Betonte Töne, die einen Halbton über einem Akkordton liegen
        [...ex.melodySlots].filter(slot => slot.beatOffset >= win.from - 1e-6 && slot.beatOffset < win.to - 1e-6 && slot.beatOffset % 1 === 0).forEach(slot => {
          beats++;
          const pc = pcOf(slot.playedMidi - tonic);
          if (!chord.pcs.includes(pc) && pc !== chord.seventh && [...chord.pcs].some(tone => pcOf(pc - tone) === 1)) clashes++;
        });
      });
    }
    assert.ok(clashes / beats < 0.05, `${clashes} von ${beats} betonten Tönen reiben sich`);
  });

  t.test("Merkmale bleiben hörbar: lauter, leiser, langsamer, abgesetzt", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.mode = "phrase-features";
    const lead = (key) => {
      const ex = { type: "phrase-features", reviewKey: key, degrees: [0, 1, 2, 4, 3, 2, 1, 0], root: 60 };
      return flat(build(ex, { pickFigure: () => "flow", random: getLex("PERFORMANCE_TOOLS").createRandom("test") })).filter(n => n.level === undefined);
    };
    const loud = lead("loud");
    const soft = lead("soft");
    assert.ok(loud[6].velocity > loud[0].velocity * 1.25 && soft[0].velocity > soft[6].velocity * 1.25);
    const gaps = notes => notes.slice(1, 7).map((n, i) => n.at - notes[i].at);
    const slow = gaps(lead("slow"));
    assert.ok(slow[5] > slow[0] * 1.15, `langsamer: ${slow.map(gap => gap.toFixed(2))}`);
    const fast = gaps(lead("fast"));
    assert.ok(fast[4] < fast[0] * 0.85, `schneller: ${fast.map(gap => gap.toFixed(2))}`);
    const share = notes => notes[1].dur / (notes[2].at - notes[1].at);
    assert.ok(share(lead("staccato")) < 0.75 && share(lead("legato")) > 0.95);
  });

  t.test("Rhythmen: genau die Einsätze der Aufgabe, zwei bis vier Akkorde und ein ruhiger Schluss auf der Eins", (ctx) => {
    const state = ctx.resetAppState();
    const ways = getLex("RHYTHM_ECHO_WAYS");
    const problems = [];
    let cases = 0;
    for (const mode of RHYTHM_MODES) for (const level of levelsOf(mode)) {
      if (mode === "aural-pulse" && level === 3) continue; // Melodie, siehe unten
      for (let i = 0; i < ctx.iterations({ fast: 20, standard: 60, deep: 400 }); i++) {
        const ex = generate(state, mode, level, [60, 90, 120][i % 3]);
        const way = ways[i % ways.length];
        const shift = (i % 9) - 4;
        const echo = build(ex, { fullness: i % 4, pickWay: () => ({ way, shift }) });
        const fail = msg => problems.push(`${mode} ${level} ${ex.targetItem?.key} ${way.id} ${state.activeBpm} BPM: ${msg}`);
        cases++;
        const { notes, homeAt, last } = checkCalmEnd(echo, getLex("RHYTHM_ECHO_REST_SEC"), fail);
        const chord = new Set([...way.home].map(midi => pcOf(midi + shift)));
        if (chord.size !== 3 || last.some(n => !chord.has(pcOf(n.midi))) || new Set(last.map(n => pcOf(n.midi))).size !== 3) fail(`Schlussakkord ${last.map(n => n.midi)}`);
        if (pcOf(Math.min(...last.map(n => n.midi))) !== pcOf(way.home[0] + shift)) fail("Bass ist nicht der Grundton");
        const perc = [...echo.percussion];
        if (perc.some(([at, kind, vel]) => !(at >= 0 && at <= homeAt + 0.001 && vel > 0.05 && vel <= 0.8 && typeof kind === "string"))) fail("Schlagwerk");
        if (!notes.some(n => n.at < 0.03 && n.midi < 55)) fail("kein Bass auf der ersten Eins");
        if (echo.endSec > 5.4) fail(`dauert ${echo.endSec.toFixed(1)} s`);
        if (mode === "rhythm-dictation" || mode === "rhythm-tap") {
          const slots = [...(ex.rhythmSlots || ex.tapSlots)];
          const used = ex.byBar && slots.length * ex.beatsPerBar * 0.5 > 4 ? slots.slice(-2) : slots;
          const size = ex.byBar ? ex.beatsPerBar : 1;
          const wanted = used.flatMap((slot, k) => [...slot.cell.offsets].map(offset => (k * size + offset) * echo.beatSec));
          const wood = perc.filter(([, kind]) => kind === "clave").map(([at]) => at);
          const isAt = list => wanted.every(at => list.some(other => near(other, at, 0.05)));
          if (wood.length !== wanted.length || !isAt(wood) || !isAt(notes.map(n => n.at))) fail(`Rhythmus ${wood.map(at => at.toFixed(2))} statt ${wanted.map(at => at.toFixed(2))}`);
        }
      }
    }
    assert.ok(cases > 300, `nur ${cases} Fälle`);
    assert.deepEqual(problems.slice(0, 8), [], `${problems.length} von ${cases} Fällen`);
  });

  t.test("Akzent, Mikro-Timing und Taktgruppen klingen dort, wo sie hingehören; das Echo-Motiv als Melodie", (ctx) => {
    const state = ctx.resetAppState();
    state.activeBpm = 100;
    const way = getLex("RHYTHM_ECHO_WAYS")[0];
    const options = { pickWay: () => ({ way, shift: 0 }) };
    const chordsOf = echo => [...new Set(flat(echo).filter(n => n.midi > 55 && n.at < echo.homeSec - 0.01).map(n => n.at.toFixed(1)))].map(Number);
    for (const [key, { beatPos }] of Object.entries(getLex("RHYTHM_OFFBEAT_POSITIONS"))) {
      const echo = build({ type: "rhythm-groove", grooveKind: "offbeat", targetItem: { key } }, options);
      assert.ok(chordsOf(echo).every(at => near(at, beatPos * echo.beatSec, 0.08)), `Akzent ${key}: ${chordsOf(echo)}`);
    }
    for (const [key, sign] of [["early", -1], ["pocket", 0], ["late", 1]]) {
      const echo = build({ type: "rhythm-groove", grooveKind: "micro", microMagMs: sign ? 50 : 0, targetItem: { key } }, options);
      const snare = [...echo.percussion].find(([, kind]) => kind === "snare")[0];
      assert.ok(near(snare - echo.beatSec, sign * 0.05, 0.001), `${key}: ${snare}`);
    }
    for (const [key, meter] of Object.entries(getLex("RHYTHM_ECHO_METERS"))) {
      const echo = build({ type: "rhythm-meter", targetItem: { key } }, options);
      let start = 0;
      const starts = Array.from({ length: meter.bars }, () => [...meter.groups]).flat().map(beats => { const at = start; start += beats; return at * echo.beatSec; });
      const bass = flat(echo).filter(n => n.midi < 55 && n.at < echo.homeSec - 0.01).map(n => n.at);
      assert.ok(bass.length === starts.length && bass.every((at, i) => near(at, starts[i])), `${key}: ${bass}`);
    }
    for (let i = 0; i < 8; i++) {
      const ex = generate(state, "aural-pulse", 3);
      const lead = flat(build(ex)).filter(n => n.level === undefined).map(n => n.midi);
      const scale = getLex("NOTATION_SCALE_STEPS").major;
      assert.equal(`${lead.slice(0, ex.expected.length)}`, `${[...ex.degrees].map(degree => ex.root + scale[degree])}`);
    }
  });

  t.test("Abwechslung: keine Begleitung und kein Akkordweg zweimal hintereinander", LEX, () => {
    const figures = Array.from({ length: 40 }, () => sb.pickMelodyEchoFigure());
    const ways = Array.from({ length: 60 }, () => sb.pickRhythmEchoWay().way.id);
    [figures, ways].forEach(list => assert.ok(list.every((id, i) => !i || id !== list[i - 1])));
    assert.equal(new Set(figures).size, 3);
    assert.equal(new Set(ways).size, 5);
  });

  t.test("playStep: level macht leiser, ohne die Anschlagsfarbe zu ändern", (ctx) => {
    ctx.resetAppState();
    const engine = getLex("new AudioEngine()");
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    engine.stemLevels = { piano: 1 };
    const calls = [];
    engine.piano = { triggerAttackRelease(...args) { calls.push(args); } };
    [undefined, 0.5].forEach(level => engine.playStep(["C4"], 0.5, null, "success-echo", { velocity: 0.5, level }));
    assert.ok(near(calls[1][3], calls[0][3] / 2, 1e-9));
    assert.equal(calls[1][4].dynamic, calls[0][4].dynamic);
  });

  // ---------- Eigene Antwortwege ----------
  function setup(ctx, mode, level, { sound = true } = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    sb.playSequence = () => {};
    sb.showAppToast = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    engine.isInitialized = true;
    engine.stemLevels = { piano: 0.8, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
    engine.instrumentReverbMix = { ...engine.instrumentReverbMix, piano: 0.06 };
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    state.currentView = "exercise";
    state.settings.playCorrectAnswerAudio = sound;
    ["autoNextAfterCorrect", "melodyAutoNext", "rhythmDictationAutoNext", "rhythmTapAutoNext"].forEach(key => { state.settings[key] = true; });
    if (mode === "melody") Object.assign(state.settings, { melodyStyle: "rhythmic", melodyKeyMode: "fixed" });
    const ex = generate(state, mode, level);
    const echoCalls = () => spy.calls.filter(c => c.name === "playStep" && c.args[3] === "success-echo");
    const msUntilNext = (max = 12000) => {
      let ms = 0;
      while (state.currentExercise === ex && ms < max) { timers.advance(10); ms += 10; }
      return state.currentExercise === ex ? Infinity : ms;
    };
    return { state, timers, dom, engine, spy, ex, echoCalls, msUntilNext };
  }
  const SOLVE = {
    async melody({ ex }) {
      for (const slot of [...ex.melodySlots]) await sb.handleMelodyKeyClick({ syllable: slot.syllable, midi: slot.midi }, t.createStubElement());
    },
    async "rhythm-dictation"({ ex }) {
      for (const slot of [...ex.rhythmSlots]) await sb.handleRhythmDictationChoice(slot.cellKey, null);
    },
    async "rhythm-tap"({ state, ex, engine }) {
      const beatMs = 60000 / state.activeBpm;
      const expectedEvents = [...ex.tapSlots].flatMap((slot, beatIdx) => [...slot.cell.offsets].map(offset => ({ relMs: (beatIdx + offset) * beatMs, beatIdx })));
      state.rhythmTapSession = {
        expectedEvents, tapsMs: expectedEvents.map(ev => ev.relMs), beatMs, phase: "listen",
        playerBarAudioStartSec: sb.getAudioClockSec() - (ex.beatsPerBar * beatMs + 150) / 1000
      };
      assert.ok(engine.isInitialized);
      sb.finishRhythmTapRound();
    },
    async "aural-features"({ ex }) {
      ex.draft = [...ex.answer];
      sb.finishAural(ex);
    }
  };
  const SILENT_MS = { melody: 1150, "rhythm-dictation": 1150, "rhythm-tap": 1350, "aural-features": 1700 };
  const CASES = [["melody", "full"], ["melody", "long-minor"], ["rhythm-dictation", 1], ["rhythm-dictation", 6], ["rhythm-tap", 2], ["aural-features", 1]];

  t.test("Gelöst: Melodie, Diktat, Nachklopfen und Hörfragen klingen nach und lassen vor der nächsten Aufgabe Stille", LEX, async (ctx) => {
    for (const [mode, level] of CASES) {
      const env = setup(ctx, mode, level);
      await SOLVE[mode](env);
      const calls = env.echoCalls();
      assert.ok(calls.length >= 6, `${mode} ${level}: keine klingende Antwort`);
      assert.equal(sb.isSuccessEchoActive(), true);
      const nowSec = sb.getAudioClockSec();
      const fadeStart = Math.max(...calls.map(c => c.args[4].atTime + c.args[1]));
      const drums = env.spy.calls.filter(c => c.name === "triggerPercussion");
      assert.equal(drums.length > 0, mode.startsWith("rhythm"), `${mode}: Schlagwerk`);
      const ms = env.msUntilNext();
      assert.ok(ms - (fadeStart - nowSec) * 1000 >= MIN_SILENCE_MS && ms < 8000, `${mode} ${level}: nächste Aufgabe nach ${ms} ms`);
      const text = env.dom.el("stageFunctionText").textContent;
      assert.ok(typeof text === "string");
      env.engine.stopPlayback();
    }
  });

  t.test("Die Bühne sagt, was nachklingt; ohne Klang bleiben Text und Wartezeit wie vorher", LEX, async (ctx) => {
    const EXPECTED = { melody: /^Mit Begleitung in .+-(Dur|Moll)$/, "rhythm-dictation": /^Dein Rhythmus als Groove$/ };
    for (const [mode, level] of CASES) for (const sound of [true, false]) {
      const env = setup(ctx, mode, level, { sound });
      await SOLVE[mode](env);
      if (EXPECTED[mode]) assert.match(env.dom.el("stageFunctionText").textContent, sound ? EXPECTED[mode] : /^Nächste Aufgabe wird geladen…$/);
      if (!sound) {
        assert.equal(env.echoCalls().length, 0, mode);
        assert.equal(env.msUntilNext(), SILENT_MS[mode], `${mode} ${level}`);
      }
      env.engine.stopPlayback();
    }
  });

  t.test("Wird dabei eine Stufe sicher, wartet das Weiter auch auf die Bühne", LEX, async (ctx) => {
    for (const [mode, level] of CASES) {
      const hold = sb.holdForStageMoment;
      const waits = [];
      sb.holdForStageMoment = (ms, advance) => { waits.push([ms, typeof advance]); return ms + 2500; };
      const env = setup(ctx, mode, level, { sound: false });
      await SOLVE[mode](env);
      assert.deepEqual(waits.map(([ms]) => ms), [SILENT_MS[mode]], `${mode} ${level}`);
      assert.equal(env.msUntilNext(), SILENT_MS[mode] + 2500, `${mode} ${level}`);
      sb.holdForStageMoment = hold;
      env.engine.stopPlayback();
    }
  });

  t.test("Tipp auf die Bühne geht sofort weiter, danach läuft nichts nach", LEX, async (ctx) => {
    for (const [mode, level] of CASES) {
      const env = setup(ctx, mode, level);
      await SOLVE[mode](env);
      env.timers.advance(500);
      assert.equal(sb.skipSuccessEcho(), true, mode);
      const next = env.state.currentExercise;
      assert.notEqual(next, env.ex, mode);
      env.timers.advance(9000);
      assert.equal(env.state.currentExercise, next, `${mode}: der alte Timer schaltet noch einmal weiter`);
      env.engine.stopPlayback();
    }
  });

  t.test("Nachklopfen: Der Groove setzt auf dem nächsten Schlag ein, überzählige Schläge starten keine neue Runde", LEX, async (ctx) => {
    const env = setup(ctx, "rhythm-tap", 2);
    env.state.settings.rhythmTapAutoNext = false;
    let restarts = 0;
    sb.playSequence = () => { restarts++; };
    const beatSec = 60 / env.state.activeBpm;
    await SOLVE["rhythm-tap"](env);
    const { playerBarAudioStartSec } = env.state.rhythmTapSession;
    const beats = (Math.min(...env.echoCalls().map(c => c.args[4].atTime)) - playerBarAudioStartSec) / beatSec;
    assert.ok(near(beats, Math.round(beats), 0.03) && beats >= env.ex.beatsPerBar + 1 - 0.03 && beats < env.ex.beatsPerBar + 2, `Einsatz auf Schlag ${beats}`);
    assert.equal(sb.isSuccessEchoActive(), true);
    // Ohne automatisches Weiter wird es bei einem Tipp nur still, die gelöste Aufgabe bleibt stehen
    env.timers.advance(500);
    assert.equal(sb.skipSuccessEcho(), false);
    assert.equal(sb.isSuccessEchoActive(), false);
    env.timers.advance(9000);
    assert.equal(env.state.currentExercise, env.ex);
    assert.equal(restarts, 0);
    assert.equal(sb.getNextPulseSec(sb.getAudioClockSec() - 3, 0.6), 0, "kam die Lösung später, geht es gleich los");
  });

  t.test("Puls und Echo: Die Runde endet beim Ziel, der Groove übernimmt den Puls auf dem nächsten Schlag", LEX, (ctx) => {
    for (const level of [1, 3]) {
      const env = setup(ctx, "aural-pulse", level);
      const { ex, engine, state } = env;
      state.master.volume = 1;
      state.master.muted = false;
      // Die App prüft das Ende alle 10 bis 60 ms, die Runde endet also kurz nach dem letzten Schlag. Genau auf dem Schlag
      // entschiede sonst der Rundungsfehler, ob er noch zählt
      const start = sb.getAudioClockSec() - (ex.tapEndMs + ctx.rng.int(1, 60)) / 1000;
      const beatSec = ex.beat / 1000;
      const taps = [...ex.expected].slice(0, level === 1 ? 8 : undefined);
      ex.pulseSession = { start, extra: 0, taps, id: engine.playbackId, ready: true, feedback: "", score: sb.scoreAuralTaps(ex, taps) };
      sb.endAuralRound(ex);
      assert.ok(ex.isSolved, `Stufe ${level}`);
      assert.equal(sb.isSuccessEchoActive(), true, `Stufe ${level}`);
      const first = Math.min(...env.echoCalls().map(c => c.args[4].atTime));
      const beats = (first - start) / beatSec;
      const wait = first - sb.getAudioClockSec();
      assert.ok(near(beats, Math.round(beats), 0.03), `Stufe ${level}: Einsatz auf Schlag ${beats}`);
      assert.ok(wait > 0.1 && wait < beatSec + 0.15, `Stufe ${level}: Lücke ${wait} s`);
      assert.ok(env.msUntilNext() < 8500, `Stufe ${level}`);
      engine.stopPlayback();
    }
  });

  t.test("Puls und Echo: Auch nach einem etwas zu frühen letzten Tipp setzt der Groove auf dem Schlag ein, notfalls einen später", LEX, (ctx) => {
    // Die volle Reihe beendet die Runde sofort beim Tipp, der bis zu 0,2 Schläge vor oder nach dem Schlag liegen darf
    for (const offset of [-0.2, -0.15, -0.1, -0.05, -0.01, 0.01, 0.1, 0.2]) {
      const env = setup(ctx, "aural-pulse", 1);
      const { ex, engine, state } = env;
      state.master.volume = 1;
      state.master.muted = false;
      const beatSec = ex.beat / 1000;
      const start = sb.getAudioClockSec() - (8 + offset) * beatSec;
      const taps = [...ex.expected].slice(1, 9);
      ex.pulseSession = { start, extra: 0, taps, id: engine.playbackId, ready: true, feedback: "", score: sb.scoreAuralTaps(ex, taps) };
      sb.endAuralRound(ex);
      const first = Math.min(...env.spy.calls.filter(c => c.name === "triggerPercussion").map(c => c.args[1]));
      const beats = (first - start) / beatSec;
      const wait = first - sb.getAudioClockSec();
      assert.ok(near(beats, Math.round(beats), 1e-6), `Tipp ${offset}: Einsatz auf Schlag ${beats}`);
      assert.ok(wait >= 0.12 - 1e-6 && wait <= beatSec + 0.12 + 1e-6, `Tipp ${offset}: Lücke ${wait} s`);
      engine.stopPlayback();
    }
  });
};
