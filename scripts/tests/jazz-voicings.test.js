/** Jazz-Voicings · harmony, rendered answers, mixer and progress. */
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "jazz-voicings";
  t.suite(mode);

  t.test("Alle Grundtöne und Lagen enthalten die entscheidenden Intervalle und eindeutige Lösungen", () => {
    const expected = {
      maj7: [0, 4, 11], "7": [0, 4, 10], m7: [0, 3, 10], m7b5: [0, 3, 6, 10],
      "7b9": [0, 1, 4, 10], "7s9": [0, 3, 4, 10]
    };
    const roots = getLex("HARMONIC_DATA").roots;
    assert.equal(Object.keys(roots).length, 12);
    for (const root of Object.keys(roots)) {
      for (const [level, spec] of Object.entries(getLex("JAZZ_VOICING_LEVELS"))) {
        spec.layouts.forEach((layout, idx) => {
          const options = sb.buildJazzVoicingChoices(level, root, idx);
          const fingerprints = new Set();
          for (const v of options) {
            assert.equal(v.rootMidi, roots[root].midi - 12);
            const notes = Array.from(v.tones, t => t.midi);
            assert.ok(notes.every((m, i) => m >= 44 && m <= 84 && (!i || m > notes[i - 1])));
            const pitches = [...new Set(notes.map(m => (m - v.rootMidi) % 12))].sort((a, b) => a - b);
            const want = [...expected[v.key]];
            if (layout.includes(5) && v.key !== "m7b5") want.push(7);
            assert.deepEqual(pitches, want.sort((a, b) => a - b));
            fingerprints.add(pitches.join());
            assert.ok(v.tones.every(tone => sb.jazzToneName(v, tone)));
          }
          assert.equal(fingerprints.size, spec.keys.length);
          assert.equal(new Set(options.map(v => v.tones.length)).size, 1);
        });
      }
    }
    const missingFifth = ["m7", "m7b5"].map(key => sb.buildJazzVoicing("C", key, [1, 3, 7]));
    assert.throws(() => sb.validateJazzVoicings(missingFifth), /Indistinguishable/);
  });

  function setup(ctx) {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    // The tutorial overlay has its own lifecycle outside AppState.
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    const calls = [];
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    for (const stem of ["piano", "guitar", "strings", "bass"]) {
      engine[stem] = { triggerAttackRelease(notes, duration, at, velocity) {
        calls.push({ stem, notes: [].concat(notes), duration, at, velocity });
      } };
    }
    engine.stemLevels = { piano: 1 };
    state.master.volume = 1;
    state.master.muted = false;
    state.currentView = "exercise";
    sb.applyFullExerciseConfigToState({ mode, level: 1 });
    state.settings.autoNextAfterCorrect = state.settings.loop = false;
    state.currentExercise = sb.buildJazzExercise(1, "C", 0, "7");
    return { state, dom, timers, engine, calls, ex: state.currentExercise };
  }

  t.test("Hörpaar bis zum Instrument, identische Lage und Anschlag, keine Umverteilung", ctx => {
    const { state, ex, engine, timers, calls } = setup(ctx);
    const diag = { target: ex.targetItem, chosen: { key: "maj7" } };
    state.wrongAnswerData = diag;
    for (const mix of [{ piano: 1 }, { strings: 1 }, { guitar: 1 }, { piano: 1, bass: 1 }]) {
      engine.stemLevels = { ...mix };
      calls.length = 0;
      for (const side of ["chosen", "target"]) {
        sb.playWrongAnswerCompareSide(side);
        timers.runAll({ maxMs: 2000 });
      }
      const main = calls.filter(c => c.stem !== "bass");
      assert.deepEqual(main.map(c => c.notes), [[48, 52, 59], [48, 52, 58]].map(ns => ns.map(sb.midiToNote)));
      assert.equal(main[0].duration, main[1].duration);
      assert.equal(main[0].velocity, main[1].velocity);
      assert.equal(calls.filter(c => c.stem === "bass").length, mix.bass ? 2 : 0);
      assert.deepEqual(engine.stemLevels, mix);
    }
    calls.length = 0;
    sb.playJazzVoicing(ex, ex.targetVoicing, { help: true });
    sb.stopPlayback();
    timers.runAll({ maxMs: 3000 });
    assert.equal(calls.length, 0);
  });

  t.test("Ersttreffer, Hilfsarpeggio, Fehlversuch, Korrektur und Doppeltipp", ctx => {
    const { state, dom, timers, calls, ex } = setup(ctx);
    sb.handleAnswer("7", null);
    sb.handleAnswer("7", null);
    assert.ok(ex.isSolved);
    const corrected = state.currentExercise = sb.buildJazzExercise(1, "C", 0, "7");
    sb.handleAnswer("maj7", null);
    assert.equal(sb.getWhySoundKind(corrected), "chord");
    assert.ok(sb.canShowWhySound(corrected));
    assert.match(sb.buildWhySoundChordCard("7", corrected).play, /data-play-chord-offsets="0,4,10"/);
    sb.handleAnswer("7", null);
    assert.ok(corrected.hadWrongAttempt);
    const change = dom.el("stageFunctionText").textContent;
    assert.ok(change.includes("→") && change.includes("B"), change);
    assert.ok(dom.el("barsGrid").innerHTML.includes("✓"));
    const helped = state.currentExercise = sb.buildJazzExercise(1, "C", 0, "m7");
    sb.getExerciseModeHandler(mode, "playReference")(helped);
    timers.runAll({ maxMs: 3000 });
    assert.deepEqual(calls.map(c => c.notes[0]), [48, 51, 58].map(sb.midiToNote));
    sb.handleAnswer("m7", null);
    const stat = state.profile.levelStats["jazz-voicings:1"];
    assert.equal(stat[0], 3);
    assert.equal(sb.countRecentFirstTry(stat[0], stat[1]).recentFirstTry, 1);
  });

  t.test("Stumm oder nur Bass verhindert die Wertung", ctx => {
    const { engine, state, ex, calls } = setup(ctx);
    for (const muted of [true, false]) {
      state.master.muted = muted;
      engine.stemLevels = muted ? { piano: 1 } : { bass: 1 };
      sb.playJazzVoicing(ex, ex.targetVoicing, { help: true });
      sb.handleAnswer("maj7", null);
      sb.handleAnswer("7", null);
      assert.ok(ex.mixBlocked && !ex.isSolved && !ex.hadWrongAttempt);
      assert.equal(calls.length, 0);
      assert.equal(state.profile.levelStats["jazz-voicings:1"], undefined);
    }
  });

  t.test("Stufen, Hausaufgaben, Profil, Tutorial und Übe-Mix", ctx => {
    const { state } = setup(ctx);
    const spec = sb.getExerciseModeSpec(mode);
    assert.equal(spec.dailyRoundLevels, null);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.category, "chords");
    const recipe = sb.getTutorialRecipe(mode);
    const demo = recipe.buildCuratedExample();
    assert.equal(demo.reviewKey, "7");
    assert.deepEqual(checkMarkup(recipe.lens.ideaSvg(demo)), []);
    assert.equal(recipe.lens.contrastOptions(demo).length, 2);
    for (const level of spec.levels) {
      const cfg = sb.sanitizeExerciseConfig({ mode, level, chordRoot: "10" });
      sb.applyFullExerciseConfigToState(cfg);
      sb.generateExercise();
      assert.equal(state.currentExercise.level, level);
      assert.equal(state.currentExercise.rootKey, "Bb");
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), mode + ":" + level);
      assert.equal(sb.sanitizeHomeworkPayload(cfg).level, level);
      assert.equal(sb.sanitizeHomeworkPayload(cfg).chordRoot, "10");
      assert.equal(sb.sanitizeUserProfile({ practice: { mode, jazzVoicingLevel: level } }).practice.jazzVoicingLevel, level);
    }
    const mix = sb.sanitizeMixEntry({ id: "mix_jazz", title: "Jazz", steps: [
      { mode, level: 2, limitType: "tasks", limitValue: 1 },
      { mode, level: 3, limitType: "minutes", limitValue: 1 }
    ] });
    sb.switchView = view => { state.currentView = view; };
    sb.playSequence = () => {};
    sb.openDailyRoundSummary = () => {};
    sb.getOpenModalName = () => null;
    assert.ok(sb.startPracticeMix(mix, "space"));
    sb.notePracticeMixSkipped({ type: mode, practiceMixTask: true });
    sb.beforePracticeMixExercise();
    assert.equal(state.settings.jazzVoicingLevel, 3);
    state.currentExercise = { type: mode, practiceMixTask: true };
    for (let i = 0; i < 60; i++) sb.tickPracticeMix();
    assert.ok(state.practiceMix.timeUpInStep);
    sb.notePracticeMixSolved(state.currentExercise);
    sb.completePracticeMix();
    assert.ok(!sb.isPracticeMixActive());
  });
};
