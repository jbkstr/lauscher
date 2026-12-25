/** Phase 5a – zwei Stimmen und eine vierstimmige Kadenz, noch ohne Übungsmodus. */
"use strict";

const { checkMarkup } = require("./lib/svg");
const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("voice-dictation");

  function quarter(staffStep) {
    return { kind: "note", base: "quarter", ticks: 12, staffStep, accidental: 0, sign: 0 };
  }

  function duet() {
    return {
      upper: { clefId: "treble", bars: [[2, 3, 2, 1].map(quarter), [0, 1, -1, -2].map(quarter)] },
      lower: { clefId: "bass", bars: [[3, 6, 5, 4].map(quarter), [3, 1, 2, 3].map(quarter)] }
    };
  }

  const expected = {
    upper: [[67, 69, 67, 65], [64, 65, 62, 60]],
    lower: [[48, 53, 52, 50], [48, 45, 47, 48]]
  };

  t.test("Beide Schlüssel: Taktauflösung, Klangspannen, Bewertung und auswählbare Noten", () => {
    for (const [id, { clefId, bars }] of Object.entries(duet())) {
      const draft = sb.cloneMelodyDictBars(bars);
      assert.equal(sb.evaluateMelodyDictation("none", bars, draft, 48, clefId).status, "correct");
      bars.forEach((bar, barIdx) => {
        const notes = sb.resolveMelodyDictationBar("none", bar, { clefId, draftMode: false });
        assert.deepEqual(Array.from(notes, e => e.note.midi), expected[id][barIdx]);
        const { spans } = sb.melodyBarToSoundSpans(notes);
        assert.deepEqual(Array.from(spans, s => [s.midi, s.start, s.end]),
          expected[id][barIdx].map((m, i) => [m, i * 12, i * 12 + 12]));
        const svg = sb.buildMelodyDictationBarSvg(notes, {
          ticksPerBeat: 12, barTicks: 48, xStart: 10, xEnd: 240, clefId, barIdx,
          interactive: true, selectedIndex: 2
        });
        assert.deepEqual(checkMarkup(svg), []);
        assert.ok(svg.includes(`is-selected" data-melody-bar="${barIdx}" data-melody-event="2"`));
      });
      draft[1][1].staffStep += 7;
      const result = sb.evaluateMelodyDictation("none", bars, draft, 48, clefId);
      assert.deepEqual([...result.wrongBars], [1]);
      assert.equal(result.barDetails[1].pitchDetail, "too-high");
    }
  });

  function cadence() {
    return sb.createVoiceCadenceScore(["I", "IV", "V", "I"]);
  }

  t.test("Zwei Takte: richtige und vertauschte Stimmen, unvollständiger Entwurf, lokaler Oktavfehler", () => {
    const score = sb.createVoiceDictationScore(duet());
    const upper = sb.cloneMelodyDictBars(score.voices.upper.bars);
    const lower = sb.cloneMelodyDictBars(score.voices.lower.bars);
    const evaluate = () => sb.evaluateVoiceDictation(score, { upper, lower });
    assert.equal(evaluate().status, "correct");
    const swapped = sb.evaluateVoiceDictation(score, { upper: lower, lower: upper });
    assert.equal(swapped.status, "wrong");
    for (const result of Object.values(swapped.results)) {
      assert.deepEqual([...result.wrongBars], [0, 1]);
      assert.ok(result.barDetails.every(bar => bar.rhythmOk && !bar.pitchOk));
    }
    lower[1][1].staffStep += 7;
    assert.equal(evaluate().results.upper.status, "correct");
    assert.deepEqual([...evaluate().results.lower.wrongBars], [1]);
    upper[0].pop();
    assert.equal(evaluate().status, "invalid");
    assert.equal(evaluate().results.upper.invalidBars[0].kind, "underfull");
    assert.equal(sb.getVoiceDictationSpans(score, "upper", upper)[3].start, 48);
    assert.equal(sb.getVoiceDictationSpans(score, "lower")[4].start, 48);
    assert.equal(sb.getVoiceDictationSpans(score, "lower")[5].midi, 45);
  });

  t.test("Stimmenwechsel bewahrt Schlag, Auswahl, leere Einfügeposition und getrennte Historien", ctx => {
    const state = ctx.resetAppState();
    const before = state.currentExercise;
    const score = sb.createVoiceDictationScore(duet());
    const editor = sb.createVoiceDictationEditor(score);
    const select = (...args) => sb.selectVoiceDictationPosition(editor, ...args);
    sb.replaceVoiceDictationBar(editor, score.voices.upper.bars[0]);
    select("upper", 1, 0);
    sb.replaceVoiceDictationBar(editor, score.voices.upper.bars[1]);
    editor.views.upper.selectedValue = "eighth";
    editor.views.upper.cursorStep = -1;
    select("upper", 1, 12);
    select("lower");
    assert.equal(editor.views.lower.selectedEventIndex, null);
    assert.equal(editor.bar, 1);
    assert.equal(editor.tick, 12);
    assert.equal(editor.views.lower.selectedValue, "quarter");
    assert.equal(editor.views.lower.cursorStep, 4);
    assert.equal(sb.undoVoiceDictationEdit(editor), false);
    const half = { ...quarter(3), base: "half", ticks: 24 };
    sb.replaceVoiceDictationBar(editor, [half, quarter(2), quarter(3)]);
    assert.equal(editor.views.lower.selectedEventIndex, 0);
    sb.replaceVoiceDictationBar(editor, [{ ...half, sign: 1 }, quarter(2), quarter(3)]);
    assert.ok(sb.undoVoiceDictationEdit(editor));
    assert.equal(editor.drafts.lower[1][0].sign, 0);
    select("upper");
    assert.equal(editor.views.upper.selectedEventIndex, 1);
    assert.equal(editor.views.upper.selectedValue, "eighth");
    assert.equal(editor.views.upper.cursorStep, -1);
    assert.equal(editor.history.upper.length, 2);
    assert.equal(editor.history.lower.length, 1);
    assert.equal(editor.tick, 12);
    assert.equal(state.currentExercise, before);
  });

  t.test("Verschiedene Dauern, Pausen, Bindungen und Taktvorzeichen bleiben je Stimme lokal", () => {
    const parts = duet();
    parts.upper.bars[0] = [
      { ...quarter(1), tiedToNext: true }, quarter(1), { kind: "rest", ticks: 12 }, quarter(1)
    ];
    parts.upper.bars[1][1].accidental = null;
    parts.lower.bars[0][1].accidental = null;
    const score = sb.createVoiceDictationScore(parts, { keyCode: "G" });
    const steps = sb.planVoiceDictationPlayback(score);
    assert.equal(steps.filter(s => s.start === 0).length, 2);
    assert.deepEqual(Array.from(steps.filter(s => s.start === 0), s => s.end), [24, 12]);
    assert.deepEqual([...steps.find(s => s.start === 12).notes], ["F#3"]);
    assert.deepEqual([...steps.find(s => s.start === 24).notes], ["E3"]);
    assert.equal(sb.getVoiceDictationSpans(score, "upper")[3].midi, 66);
    assert.throws(() => sb.createVoiceDictationScore({ ...parts, lower: { clefId: "bass", bars: [] } }));
  });

  t.test("Kadenz: ein Satz über alle Abschnitte, daraus Notation, Raster und Basskontrolle", () => {
    const original = sb.voiceCadenceProgression;
    let count = 0;
    sb.voiceCadenceProgression = (...args) => {
      count++;
      return original(...args);
    };
    const score = sb.createVoiceCadenceScore(["I", "IV", "V", "I", "I6", "ii6", "V7", "I", "IV", "I64", "V", "I"]);
    const steps = sb.planVoiceDictationPlayback(score);
    assert.equal(count, 1);
    assert.equal(score.barCount, 3);
    const bass = sb.getVoiceDictationSpans(score, "lower");
    const top = sb.getVoiceDictationSpans(score, "upper");
    for (const [i, chord] of score.chords.entries()) {
      assert.equal(bass[i].midi, chord.bassMidi);
      assert.equal(top[i].midi, Math.max(...chord.midis));
      assert.equal(bass[i].start, i * 12);
      assert.equal(top[i].start, steps[i].start);
      assert.equal(steps[i].bass, chord.bass);
    }
    assert.equal(bass[4].midi % 12, 4);
    assert.equal(bass[9].midi % 12, 7);
    const editor = sb.createVoiceDictationEditor(score);
    for (const id of ["upper", "lower"]) {
      sb.selectVoiceDictationPosition(editor, id, 2, 12);
      sb.replaceVoiceDictationBar(editor, score.voices[id].bars[2]);
      assert.equal(editor.views[id].selectedEventIndex, 1);
    }
    assert.equal(editor.bar * score.barTicks + editor.tick, steps[9].start);
    sb.voiceCadenceProgression = (...args) => {
      const chords = original(...args);
      chords[1].bassMidi++;
      return chords;
    };
    assert.throws(cadence, /Invalid cadence bass/);
  });

  function setupAudio(ctx) {
    const state = ctx.resetAppState();
    state.currentView = "exercise";
    ctx.dom();
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    const calls = [];
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    for (const stem of ["piano", "guitar", "strings", "brass", "voice", "bass"]) {
      engine[stem] = { triggerAttackRelease(notes, duration, at) {
        calls.push({ stem, notes: Array.isArray(notes) ? [...notes] : [notes], at, duration });
      } };
    }
    return { state, timers, engine, calls, spy: installAudioSpy(engine) };
  }

  t.test("Notierte Außenstimmen entsprechen dem Satz in allen Grundtonarten in Dur und harmonisch Moll", () => {
    for (const key of Object.keys(getLex("HARMONIC_DATA").roots)) {
      for (const tonality of ["major", "minor"]) {
        const keys = tonality === "major" ? ["I", "IV", "V6", "I"] : ["i", "iv", "V6", "i"];
        const score = sb.createVoiceCadenceScore(keys, key, tonality);
        const top = sb.getVoiceDictationSpans(score, "upper");
        const bass = sb.getVoiceDictationSpans(score, "lower");
        score.chords.forEach((chord, i) => {
          assert.equal(top[i].midi, Math.max(...chord.midis));
          assert.equal(bass[i].midi, chord.bassMidi);
        });
        const tonicStep = score.voices.lower.bars[0][0].staffStep;
        const leadingStep = score.voices.lower.bars[0][2].staffStep;
        assert.equal((tonicStep - leadingStep + 14) % 7, 1);
      }
    }
  });

  t.test("Audio: gespielte Töne bis zum Instrument, identische Einsatzzeiten und unveränderter Mixer", ctx => {
    const { state, timers, engine, calls, spy } = setupAudio(ctx);
    const duo = sb.createVoiceDictationScore(duet());
    const chords = cadence();
    const pairs = expected.upper.flat().map((top, i) => [expected.lower.flat()[i], top]);
    const full = chords.chords.map(c => [c.bassMidi, ...c.midis]);
    assert.deepEqual(full.map(notes => notes[0] % 12), [0, 5, 7, 0]);
    for (const [score, midis] of [[duo, pairs], [chords, full]]) {
      for (const mix of [{ piano: 1 }, { guitar: 1 }, { strings: 1 }, { piano: 1, bass: 1 }]) {
        engine.stemLevels = { ...mix };
        spy.reset();
        calls.length = 0;
        assert.equal(sb.playVoiceDictation(score, 120), "playing");
        assert.ok(state.isPlaying);
        timers.runAll({ maxMs: 10000 });
        assert.ok(!state.isPlaying);
        assert.deepEqual(engine.stemLevels, mix);
        const steps = spy.calls.filter(c => c.name === "playStep");
        assert.equal(steps.length, midis.length);
        const times = [...new Set(calls.map(c => c.at))];
        assert.equal(times.length, midis.length);
        midis.forEach((notes, i) => {
          const { args } = steps[i];
          assert.equal(args[4].guitarVoicing, false);
          assert.equal(args[4].atTime, times[i]);
          assert.equal(times[i], times[0] + i / 2);
          const sounding = calls.filter(c => c.at === times[i]);
          assert.ok(sounding.every(c => mix[c.stem] > 0));
          const played = sounding.flatMap(c => c.notes).sort();
          assert.deepEqual(played, notes.map(sb.midiToNote).sort());
          if (score === duo) assert.equal(sounding.length, 1);
          else assert.equal(sounding.some(c => c.stem === "bass"), Boolean(mix.bass));
        });
      }
    }
  });

  t.test("Bass solo fordert andere Mischung an, Stummschaltung bleibt stumm", ctx => {
    const { state, timers, engine, calls, spy } = setupAudio(ctx);
    for (const score of [cadence(), sb.createVoiceDictationScore(duet())]) {
      for (const [mix, status] of [[{ bass: 1 }, "needs-chord-stem"], [{}, "muted"]]) {
        engine.stemLevels = { ...mix };
        assert.equal(sb.playVoiceDictation(score), status);
        assert.deepEqual(engine.stemLevels, mix);
        assert.ok(!state.isPlaying);
      }
    }
    state.master.muted = true;
    engine.stemLevels = { piano: 1 };
    assert.equal(sb.playVoiceDictation(cadence()), "muted");
    timers.runAll();
    assert.equal(spy.count("playStep"), 0);
    assert.equal(calls.length, 0);
  });

  t.test("Abbruch, Doppeltipp und Wechsel von Aufgabe oder Ansicht verwerfen ausstehende Einsätze", ctx => {
    const { state, timers, engine, calls } = setupAudio(ctx);
    engine.stemLevels = { piano: 1 };
    const duo = sb.createVoiceDictationScore(duet());
    sb.playVoiceDictation(duo);
    timers.advance(60);
    assert.equal(calls.length, 1);
    sb.stopPlayback({ preserveStage: true });
    timers.runAll();
    assert.equal(calls.length, 1);
    sb.playVoiceDictation(duo);
    sb.playVoiceDictation(cadence());
    timers.runAll();
    assert.equal(calls.length, 5);
    assert.ok(calls.slice(1).every(c => c.notes.length === 4));
    for (const change of [() => { state.currentExercise = {}; }, () => { state.currentView = "home"; }]) {
      sb.playVoiceDictation(duo);
      change();
      timers.runAll();
      assert.equal(calls.length, 5);
      assert.ok(!state.isPlaying);
    }
  });

  t.test("Taktübergreifende Haltebögen: durchgehende Stimme über den Taktstrich und weicher Überhang im Einzeltakt", () => {
    const score = sb.createVoiceDictationScore({
      upper: {
        clefId: "treble",
        bars: [
          [quarter(4), quarter(5), quarter(4), { ...quarter(3), tiedToNext: true }],
          [quarter(3), quarter(2), quarter(1), quarter(0)]
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          [{ kind: "note", base: "half", ticks: 24, staffStep: 2, accidental: 0 }, quarter(1), quarter(0)],
          [{ kind: "note", base: "half", ticks: 24, staffStep: 2, accidental: 0 }, quarter(1), quarter(2)]
        ]
      }
    });

    // 1. Spannen über den Taktstrich: die 4. Viertel in Takt 0 verbindet sich mit der 1. Viertel in Takt 1 (36..60)
    const upperSpans = sb.getVoiceDictationSpans(score, "upper");
    assert.deepEqual(Array.from(upperSpans, s => [s.start, s.end]), [
      [0, 12], [12, 24], [24, 36], [36, 60], [60, 72], [72, 84], [84, 96]
    ]);

    // 2. Gesamtwiedergabe: kein Neuanschlag der Oberstimme bei Tick 48
    const fullSteps = sb.planVoiceDictationPlayback(score, { voiceIds: ["upper"] });
    assert.equal(fullSteps.some(s => s.start === 48), false, "Gebundener Ton darf bei Tick 48 nicht neu anschlagen");
    assert.ok(fullSteps.some(s => s.start === 36 && s.end === 60), "Gebundener Ton muss von 36 bis 60 durchklingen");

    // 3. Einzeltakt 2 (barIndex: 1): hereingehaltene Note ab relStart 0..12 weich spielbar statt Lücke
    const bar2Steps = sb.planVoiceDictationPlayback(score, { voiceIds: ["upper"], barIndex: 1 });
    assert.equal(bar2Steps[0].start, 0);
    assert.equal(bar2Steps[0].end, 12);
    assert.equal(bar2Steps[0].velocity, 0.72);
  });
};
