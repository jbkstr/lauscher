// Welcher Akkord passt? · Melodien, passende Akkorde, Begleitung, Eingabe und Integration.
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "melody-chords";
  t.suite(mode);
  const tunes = () => getLex("MELODY_CHORDS_TUNES");
  const roots = () => Object.keys(getLex("HARMONIC_DATA").roots);
  const list = value => Array.from(value);

  t.test("Jede Melodie: volle Takte, gedachte Akkorde passen, ab drei Akkorden passt in jedem offenen Takt auch etwas nicht", () => {
    const seen = new Set();
    const byLevel = {};
    for (const tune of tunes()) {
      const ex = sb.buildMelodyChords(tune.id);
      assert.ok(!seen.has(tune.id) && !seen.has(tune.notes), tune.id);
      seen.add(tune.id).add(tune.notes);
      byLevel[tune.level] = (byLevel[tune.level] || 0) + 1;
      assert.equal(ex.melody.length, 4, tune.id);
      assert.equal(ex.degrees.length, 4, tune.id);
      assert.deepEqual(list(ex.given), [false, false, false, true]);
      ex.melody.forEach((bar, i) => {
        assert.equal(bar.reduce((sum, note) => sum + note.beats, 0), tune.meter, `${tune.id} Takt ${i + 1}`);
        assert.ok(ex.pool.includes(ex.degrees[i]), tune.id);
        assert.equal(sb.getMelodyChordMisfits(ex, i, ex.degrees[i]).length, 0, `${tune.id} Takt ${i + 1}: gedachter Akkord`);
        if (!ex.given[i] && ex.pool.length > 2) assert.ok(ex.fits[i].length < ex.pool.length, `${tune.id} Takt ${i + 1}: alles passt`);
      });
      // Übermäßige Sekunde der Mollleiter meiden
      const line = ex.melody.flat();
      if (tune.level === 4) assert.ok(line.every((note, i) => !i || Math.abs(note.midi - line[i - 1].midi) !== 3 || Math.abs(note.step - line[i - 1].step) !== 1), tune.id);
    }
    assert.deepEqual(byLevel, { 1: 11, 2: 12, 3: 12, 4: 11 });
    // Auf Stufe 3 passt bei den meisten Melodien irgendwo mehr als ein Akkord
    const withChoice = tunes().filter(tune => tune.level === 3 && sb.buildMelodyChords(tune.id).fits.slice(0, 3).some(fits => fits.length > 1));
    assert.ok(withChoice.length >= 9, String(withChoice.length));
  });

  t.test("Was passt: betonte Töne, Durchgänge, Sprünge und milde Zusatztöne", () => {
    const fits = (id, bar) => list(sb.buildMelodyChords(id).fits[bar]);
    assert.deepEqual(fits("mc1_11", 1), ["I", "V"], "nur Sol");
    assert.deepEqual(fits("mc2_07", 1), ["I", "IV"], "nur Do");
    assert.deepEqual(fits("mc2_08", 1), ["IV", "V"], "nur Fa: IV oder Dominantseptakkord");
    assert.deepEqual(fits("mc1_01", 0), ["I"], "Re geht durch");
    assert.deepEqual(fits("mc2_01", 0), ["I"], "in Mi wird gesprungen, deshalb nicht V");
    assert.deepEqual(fits("mc3_06", 0), ["ii", "IV"], "Fa mit Sexte");
    assert.deepEqual(fits("mc3_07", 2), ["ii"], "Re allein auf der Eins ist kein IV");
    assert.deepEqual(fits("mc4_11", 1), ["i", "iv", "VI"]);
  });

  t.test("Begleitung in allen Tonarten: Grundton im Bass, ganzer Dreiklang unter der Melodie, auch bei falschen Akkorden", () => {
    for (const tune of tunes()) {
      for (const key of roots()) {
        const ex = sb.buildMelodyChords(tune.id, key);
        const notes = ex.melody.flat().map(note => note.midi);
        assert.ok(Math.min(...notes) >= 58 && Math.max(...notes) <= 84, `${tune.id} ${key}`);
        for (const symbol of ex.pool) {
          assert.match(sb.getMelodyChordName(ex, symbol), /^[A-H](is|es|s)?[♯♭#b]?m?$/, `${key} ${symbol}`);
          const voicings = sb.voiceMelodyChords(ex, [symbol, ex.degrees[1], null, symbol]);
          assert.equal(voicings[2], null);
          [[0, symbol], [1, ex.degrees[1]], [3, symbol]].forEach(([i, chord]) => {
            const pcs = list(getLex("MELODY_ECHO_CHORDS")[ex.tonality][chord].pcs, pc => pc).map(pc => (ex.tonicMidi + pc) % 12);
            const { bassMidi, midis } = voicings[i];
            assert.equal(bassMidi % 12, pcs[0]);
            assert.deepEqual(list(midis).map(m => m % 12).sort(), pcs.slice().sort());
            assert.ok(bassMidi < midis[0] && Math.max(...midis) < Math.min(...ex.melody[i].map(note => note.midi)), `${tune.id} ${key} ${chord}`);
          });
        }
      }
    }
  });

  function setup(ctx, id = "mc3_02") {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    const calls = [];
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    engine.piano = { triggerAttackRelease(notes, dur, at, vel) { calls.push({ notes: [].concat(notes), vel }); } };
    engine.stemLevels = { piano: 1 };
    state.master.volume = 1;
    state.master.muted = false;
    state.currentView = "exercise";
    sb.applyFullExerciseConfigToState({ mode, level: Number(id[2]) });
    state.settings.autoNextAfterCorrect = state.settings.loop = false;
    const ex = state.currentExercise = sb.buildMelodyChords(id, "C");
    return { state, dom, timers, engine, calls, ex };
  }

  t.test("Abspielen: Tonika, Melodie und nur die schon gewählten Akkorde, leiser als die Melodie; ein Takt einzeln; Abbruch", ctx => {
    const { ex, timers, calls, state } = setup(ctx);
    const play = part => {
      calls.length = 0;
      sb.playMelodyChords(ex, part);
      timers.runAll({ maxMs: 16000 });
      assert.ok(!state.isPlaying);
      return calls.slice();
    };
    const single = all => all.filter(call => call.notes.length === 1);
    const chords = all => all.filter(call => call.notes.length > 1);
    const count = ex.melody.flat().length;
    const empty = play("full");
    assert.equal(single(empty).length, count);
    assert.equal(chords(empty).length, 2, "Tonika und Schlussakkord");
    ex.draft[0] = "V";
    const withDraft = play("full");
    assert.equal(chords(withDraft).length, 4);
    assert.deepEqual(chords(withDraft)[1].notes[0], "G2");
    assert.ok(chords(withDraft)[1].vel < single(withDraft)[0].vel / 2);
    ex.activePos = 1;
    assert.deepEqual(play("bar").map(call => call.notes), [["A4"], ["C5"]]);
    ex.activePos = 0;
    assert.equal(play("bar").length, ex.melody[0].length + 2);
    assert.equal(play("tonic").length, 1);
    sb.playMelodyChords(ex);
    calls.length = 0;
    sb.stopPlayback();
    timers.runAll({ maxMs: 16000 });
    assert.equal(calls.length, 0);
  });

  t.test("Andere Lösung zählt, Fehler nennt die Töne, danach lässt sich eine zweite Begleitung anhören", ctx => {
    const { ex, dom, state, engine } = setup(ctx);
    sb.finishMelodyChords(ex);
    assert.ok(!ex.hadWrongAttempt, "leere Felder zählen nicht");
    sb.enterMelodyChord(ex, "V");
    assert.equal(ex.activePos, 1);
    sb.enterMelodyChord(ex, "vi");
    sb.enterMelodyChord(ex, "V");
    engine.stemLevels = { bass: 1 };
    sb.finishMelodyChords(ex);
    assert.ok(ex.mixWarning && !ex.hadWrongAttempt);
    engine.stemLevels = { piano: 1 };
    sb.finishMelodyChords(ex);
    assert.deepEqual(list(ex.errors), [0]);
    assert.ok(ex.hadWrongAttempt && !ex.isSolved);
    assert.equal(dom.el("stageFunctionText").textContent, "Nicht im Akkord G: C, E");
    sb.enterMelodyChord(ex, "I");
    assert.equal(ex.errors.length, 0);
    sb.finishMelodyChords(ex);
    assert.ok(ex.isSolved);
    assert.deepEqual(list(ex.draft), ["I", "vi", "V", "I"], "vi statt IV gilt");
    assert.deepEqual(list(ex.others), ["vi", "IV", "V", "I"]);
    assert.equal(dom.el("stageFunctionText").textContent, "Auch möglich: Takt 1: Am\u00a0· Takt 2: Dm, F");
    sb.toggleOtherMelodyChords(ex);
    assert.deepEqual(list(sb.getShownMelodyChords(ex)), list(ex.others));
    sb.toggleOtherMelodyChords(ex);
    assert.deepEqual(list(sb.getShownMelodyChords(ex)), list(ex.draft));
    const stat = state.profile.levelStats[mode + ":3"];
    assert.equal(stat[0], 1);
    assert.equal(sb.countRecentFirstTry(stat[0], stat[1]).recentFirstTry, 0);
  });

  t.test("Der letzte Akkord bleibt stehen, Überspringen zeigt die gedachte Lösung", ctx => {
    const { ex, state } = setup(ctx, "mc1_03");
    ex.activePos = 3;
    sb.enterMelodyChord(ex, "I");
    assert.equal(ex.draft[3], "V");
    sb.finishMelodyChords(ex, true);
    assert.equal(ex.entryResult, "skip");
    assert.deepEqual(list(ex.draft), list(ex.degrees));
    assert.equal(ex.others, null);
    sb.advanceMelodyChords(ex);
    assert.notEqual(state.currentExercise.reviewKey, ex.reviewKey);
  });

  t.test("Dieselbe Melodie kommt nie zweimal hintereinander, weder nach dem Überspringen noch nach der Lösung", ctx => {
    for (const level of [1, 2, 3, 4]) {
      const { state } = setup(ctx, `mc${level}_01`);
      for (let i = 0; i < 80; i++) {
        const ex = state.currentExercise;
        ex.draft = list(ex.degrees);
        sb.finishMelodyChords(ex, i % 2 === 0);
        sb.advanceMelodyChords(ex);
        assert.notEqual(state.currentExercise.reviewKey, ex.reviewKey, `Stufe ${level}`);
      }
    }
  });

  t.test("Weiter geht es erst nach der ganzen Begleitung, beim Anhören der anderen gar nicht", ctx => {
    const { ex, state, timers } = setup(ctx);
    state.settings.autoNextAfterCorrect = true;
    state.settings.playCorrectAnswerAudio = true;
    ex.draft = list(ex.degrees);
    sb.finishMelodyChords(ex);
    timers.runAll({ maxMs: 5000 });
    assert.equal(state.currentExercise, ex);
    sb.toggleOtherMelodyChords(ex);
    timers.runAll({ maxMs: 20000 });
    assert.equal(state.currentExercise, ex);
    sb.toggleOtherMelodyChords(ex);
    timers.runAll({ maxMs: 20000 });
    assert.notEqual(state.currentExercise, ex);
  });

  t.test("Einführung, Stufen, Hausaufgabe und eigene Tonartnamen", ctx => {
    const { state } = setup(ctx, "mc1_01");
    const spec = sb.getExerciseModeSpec(mode);
    assert.equal(spec.category, "cadence");
    const recipe = sb.getTutorialRecipe(mode);
    const demo = recipe.buildCuratedExample();
    assert.ok(demo.isTutorialDemo);
    assert.deepEqual(list(demo.fits[2]), ["V"], "nur G passt, wie es die Einführung sagt");
    for (const key of [null, "V", "I"]) assert.deepEqual(checkMarkup(recipe.lens.contrastSvg(key)), []);
    assert.match(recipe.lens.contrastDoneHint(), /D und H/);
    for (const level of spec.levels) {
      const cfg = sb.sanitizeExerciseConfig({ mode, level });
      sb.applyFullExerciseConfigToState(cfg);
      sb.generateExercise();
      assert.equal(state.currentExercise.level, level);
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), mode + ":" + level);
      assert.equal(sb.sanitizeHomeworkPayload(cfg).level, level);
      assert.equal(sb.sanitizeUserProfile({ practice: { mode, melodyChordsLevel: level } }).practice.melodyChordsLevel, level);
    }
    const names = (id, key) => { const ex = sb.buildMelodyChords(id, key); return list(ex.pool).map(d => sb.getMelodyChordName(ex, d)).join(" "); };
    assert.equal(names("mc3_01", "D"), "D Em G A Hm");
    assert.equal(names("mc4_01", "Ab"), "Gism Cism Dis E");
  });
};
