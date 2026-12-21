// Jazz progressions · transposition, playback, scoring and practice integration.
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "jazz-progressions";
  t.suite(mode);

  t.test("Alle acht Verbindungen in zwölf Tonarten und zwei Lagen, gemeinsame Töne und kleine Schritte", () => {
    const expected = {
      I: [0, 4, 7, 12], i: [0, 3, 7, 12], Imaj7: [0, 4, 7, 11],
      ii7: [2, 5, 9, 12], "iiø7": [2, 5, 8, 12], IVmaj7: [5, 4, 9, 12],
      iv7: [5, 3, 8, 12], V7: [7, 5, 7, 11], "♭II7": [1, 5, 8, 11],
      vi7: [-3, 4, 7, 12], VI7: [-3, 4, 7, 13]
    };
    let count = 0;
    for (const [root, { midi }] of Object.entries(getLex("HARMONIC_DATA").roots)) {
      for (const level of [1, 2, 3, 4]) {
        const { ids } = getLex("JAZZ_PROGRESSIONS_BY_LEVEL")[level];
        for (const rotation of [false, true]) {
          const pair = ids.map(id => sb.buildJazzProgression(level, root, rotation, id));
          assert.equal(pair[0].degrees.length, pair[1].degrees.length);
          assert.equal(pair[0].degrees.at(-1), pair[1].degrees.at(-1));
          assert.notEqual(pair[0].targetItem.label, pair[1].targetItem.label);
          for (const ex of pair) {
            count++;
            assert.equal(ex.tonic, level === 2 ? "i" : "I");
            assert.ok(ex.degrees.slice(0, ex.fields).every(d => ex.pool.includes(d)));
            for (const [key, chord] of Object.entries(ex.chords)) {
              const [bass, ...notes] = expected[key];
              if (rotation) notes.push(notes.shift() + 12);
              assert.equal(chord.bassMidi, midi - 12 + bass);
              assert.deepEqual(Array.from(chord.midis, m => m - midi), notes);
              assert.ok(sb.jazzProgressionLabel(ex, key, true));
            }
            const score = sb.jazzProgressionScore(ex, ex.degrees);
            score.chords.slice(1).forEach(({ midis }, i) => {
              assert.ok(Math.abs(score.chords[i + 1].bassMidi - score.chords[i].bassMidi) <= 7);
              const prev = score.chords[i].midis;
              assert.ok(midis.every((m, j) => Math.abs(m - prev[j]) <= 2));
            });
          }
        }
      }
    }
    assert.equal(count, 192);
  });

  function setup(ctx, level = 4) {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    const calls = [];
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    engine.piano = { triggerAttackRelease(notes) { calls.push([].concat(notes)); } };
    engine.stemLevels = { piano: 1 };
    state.master.volume = 1;
    state.master.muted = false;
    state.currentView = "exercise";
    sb.applyFullExerciseConfigToState({ mode, level });
    state.settings.autoNextAfterCorrect = state.settings.loop = false;
    const id = getLex("JAZZ_PROGRESSIONS_BY_LEVEL")[level].ids[1];
    const ex = state.currentExercise = sb.buildJazzProgression(level, "C", false, id);
    return { state, dom, timers, engine, calls, ex };
  }

  t.test("Tonika, Antwort, Einzelposition und Hörvergleich mit demselben Voicing bis zum Instrument, Abbruch", ctx => {
    const { ex, timers, calls, state } = setup(ctx);
    const play = (part, example) => {
      calls.length = 0;
      sb.playJazzProgression(ex, part, example);
      timers.runAll({ maxMs: 7500 });
      assert.ok(!state.isPlaying);
      return calls.slice();
    };
    const full = play("full");
    assert.equal(full.length, 4);
    assert.deepEqual(play("tonic"), [full[0]]);
    assert.deepEqual(play("single"), [full[2]]);
    assert.deepEqual(full[2], [49, 65, 68, 71].map(sb.midiToNote));
    assert.deepEqual(play("example", "substitute"), full.slice(1));
    ex.draft[1] = "V7";
    assert.deepEqual(play("draft"), [play("example", "fifth")[1]]);
    assert.deepEqual(play("full"), full);
    calls.length = 0;
    sb.playJazzProgression(ex);
    sb.stopPlayback();
    timers.runAll({ maxMs: 7500 });
    assert.equal(calls.length, 0);
    assert.equal(state.currentExercise, ex);
  });

  t.test("Leere Felder und stummer Mixer, zwei Fehler, Korrektur ohne Doppelzählung", ctx => {
    const { ex, dom, state, engine } = setup(ctx);
    sb.finishJazzProgression(ex);
    assert.ok(!ex.hadWrongAttempt);
    ex.draft = ["V7", "ii7", "Imaj7"];
    engine.stemLevels = { bass: 1 };
    sb.finishJazzProgression(ex);
    assert.ok(ex.mixWarning && !ex.hadWrongAttempt);
    engine.stemLevels = { piano: 1 };
    sb.finishJazzProgression(ex);
    assert.deepEqual(Array.from(ex.errors), [0, 1]);
    assert.ok(ex.hadWrongAttempt && !ex.isSolved);
    assert.ok(dom.el("degreeButtonsGrid").innerHTML.includes("data-jazz-play"));
    sb.enterJazzProgressionChord(ex, "ii7");
    assert.equal(ex.activePos, 1);
    assert.equal(ex.draft[2], "Imaj7");
    ex.absolute = true;
    sb.enterJazzProgressionChord(ex, "♭II7");
    sb.finishJazzProgression(ex);
    sb.finishJazzProgression(ex);
    sb.enterJazzProgressionChord(ex, "V7");
    assert.ok(ex.isSolved);
    assert.deepEqual(Array.from(ex.draft), Array.from(ex.degrees));
    const stat = state.profile.levelStats[mode + ":4"];
    assert.equal(stat[0], 1);
    assert.equal(sb.countRecentFirstTry(stat[0], stat[1]).recentFirstTry, 0);
  });

  t.test("Überspringen im Vergleichs-Drill unterbricht die Trefferfolge nur für die aktuelle Verbindung", ctx => {
    const { state, ex } = setup(ctx);
    state.focusDrill = { scope: mode, keys: ["fifth", "substitute"], results: { fifth: [1], substitute: [1] } };
    sb.finishJazzProgression(ex, true);
    assert.equal(state.focusDrill.results.substitute.length, 0);
    assert.equal(state.focusDrill.results.fifth.length, 1);
    assert.ok(!ex.streakCounted);
  });

  t.test("Tutorial, gespeicherte Stufe, Hausaufgabe und Mix mit Überspringen und Zeitlimit", ctx => {
    const { state } = setup(ctx, 1);
    const spec = sb.getExerciseModeSpec(mode);
    assert.equal(spec.dailyRoundLevels, null);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.category, "cadence");
    const recipe = sb.getTutorialRecipe(mode);
    const demo = recipe.buildCuratedExample();
    assert.ok(demo.isTutorialDemo);
    assert.deepEqual(checkMarkup(recipe.lens.ideaSvg(demo)), []);
    for (const level of spec.levels) {
      const cfg = sb.sanitizeExerciseConfig({ mode, level });
      sb.applyFullExerciseConfigToState(cfg);
      sb.generateExercise();
      assert.equal(state.currentExercise.level, level);
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), mode + ":" + level);
      assert.equal(sb.sanitizeHomeworkPayload(cfg).level, level);
      assert.equal(sb.sanitizeUserProfile({ practice: { mode, jazzProgressionLevel: level } }).practice.jazzProgressionLevel, level);
    }
    const mix = sb.sanitizeMixEntry({ id: "mix_jazz_seq", title: "Jazz", steps: [
      { mode, level: 2, limitType: "tasks", limitValue: 1 },
      { mode, level: 3, limitType: "minutes", limitValue: 1 }
    ] });
    sb.switchView = view => { state.currentView = view; };
    sb.playSequence = () => {};
    sb.openDailyRoundSummary = () => {};
    sb.getOpenModalName = () => null;
    assert.ok(sb.startPracticeMix(mix, "space"));
    sb.generateExercise();
    const skipped = state.currentExercise;
    sb.finishJazzProgression(skipped, true);
    sb.advanceJazzProgression(skipped);
    assert.equal(state.settings.jazzProgressionLevel, 3);
    const ex = state.currentExercise;
    assert.equal(ex.level, 3);
    for (let i = 0; i < 60; i++) sb.tickPracticeMix();
    const round = state.practiceMix;
    assert.ok(round.timeUpInStep);
    ex.draft = ex.degrees.slice();
    sb.finishJazzProgression(ex);
    sb.advanceJazzProgression(ex);
    assert.equal(round.done, 2);
    assert.equal(round.solved, 1);
    assert.ok(!sb.isPracticeMixActive());
  });
};
