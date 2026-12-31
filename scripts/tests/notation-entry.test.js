/** Noteneingabe, Schreibweise und Aufgabenwechsel. */
"use strict";

const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("notation");

  t.test("Intervalle bilden: Tonart, Richtung, Enharmonik und Warnvorzeichen", ctx => {
    ctx.resetAppState();
    const note = (step, sign = 0, sig = "none") => sb.notationEntryNote("treble", sig, step, sign);
    const check = sb.evaluateNotationEntry;
    const c = note(-2), es = note(0, -1), dis = note(-1, 1);
    assert.equal(check([c, es], dis), "enharmonic");
    assert.equal(check([c, es], es), "correct");
    assert.equal(check([c, es], note(0)), "accidental");
    assert.equal(check([c, es], note(1)), "distance");
    assert.equal(check([c, es], null), "empty");
    const d = note(-1, 0, "G"), fis = note(1, 0, "G"), f = note(1, "nat", "G");
    assert.equal(fis.midi, 66);
    assert.equal(f.midi, 65);
    assert.equal(check([d, fis], note(1, 1, "G")), "redundant");
    assert.equal(check([d, f], fis), "accidental");
    assert.equal(check([d, f], f), "correct");
    const as = note(3, -1);
    assert.equal(check([note(5), as], note(10, -1)), "direction");
    assert.equal(check([note(5), as], as), "correct");
    assert.equal(check([c, fis], note(2, -1)), "enharmonic");
  });

  t.test("Intervalle bilden: alle Tonarten und Stufen sind mit den vier Zeichen lösbar", ctx => {
    const st = ctx.resetAppState();
    const seen = new Set();
    for (const mode of getLex("NOTATION_BUILD_MODES")) {
      for (const sig of Object.keys(getLex("NOTATION_KEY_SIGNATURES"))) {
        for (let level = 1; level <= 8; level++) {
          st.setNotationLevel(mode, level, sig);
          sb.generateNotationExercise();
          const ex = st.currentExercise;
          const { key, tones, melodic, clefId } = ex.targetItem;
          const [a, b] = tones;
          assert.equal(ex.notationQueue.length, 1);
          assert.equal(ex.notationQueue[0].staffStep, a.staffStep);
          assert.equal(ex.entryNote, null);
          assert.ok(!sb.notationEntryDescription(ex).includes(b.displayName));
          assert.ok(sb.notationBuildPool(level).includes(key));
          assert.equal(Math.abs(a.staffStep - b.staffStep) + 1, Number(key.slice(1)));
          if (level <= 3) assert.equal(b.shownAccidental, 0);
          assert.ok(b.staffStep >= -4 && b.staffStep <= 12);
          const solutions = sb.notationEntrySigns().map(([sign]) =>
            sb.evaluateNotationEntry(tones, sb.notationEntryNote(clefId, sig, b.staffStep, sign)));
          assert.equal(solutions.filter(x => x === "correct").length, 1);
          seen.add(melodic + "/" + Math.sign(b.staffStep - a.staffStep));
        }
      }
    }
    assert.equal(seen.size, 4);
  });

  t.test("Intervalle bilden: Stufe 1 und 2 zählen nur die Intervallzahl, die eigene Schreibweise bleibt stehen", ctx => {
    const st = ctx.resetAppState();
    ctx.dom();
    ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.settings.playCorrectAnswerAudio = true;
    for (const [level, result] of [[1, "correct"], [2, "correct"], [3, ""]]) {
      for (const sig of ["none", "D", "Eb"]) {
        st.setNotationLevel("notation-build-melodic", level, sig);
        sb.generateNotationExercise();
        const ex = st.currentExercise;
        const [a, b] = ex.targetItem.tones;
        // Ein anderes Zeichen als erwartet: Terz bleibt Terz, erst ab Stufe 3 zählt die Größe.
        const sign = b.accidental === 1 ? "nat" : 1;
        sb.changeNotationEntry(ex, b.staffStep, sign);
        const written = ex.entryNote;
        assert.notEqual(written.midi, b.midi);
        spy.reset();
        sb.finishNotationBuild(ex, false);
        assert.equal(ex.entryResult, result, `Stufe ${level}, ${sig}`);
        if (!result) { assert.equal(ex.entryError, "accidental"); continue; }
        assert.equal(ex.targetItem.tones[1].displayName, written.displayName);
        assert.equal(ex.targetItem.tones[1].shownAccidental, written.shownAccidental);
        assert.equal(ex.entrySign, sign);
        assert.deepEqual([...ex.targetItem.playNotes], [a.noteName, written.noteName]);
        assert.ok(ex.notationSolvedCount === 1 && !ex.hadWrongAttempt);
      }
    }
    const [c, e] = [-2, 0].map(step => sb.notationEntryNote("treble", "none", step, 0));
    assert.equal(sb.evaluateNotationEntry([c, e], sb.notationEntryNote("treble", "none", 1, 0), true), "distance");
    assert.equal(sb.evaluateNotationEntry([c, e], sb.notationEntryNote("treble", "none", 0, "nat"), true), "redundant");
  });

  t.test("Intervalle bilden: nur Startton vor Abgabe, Fortschritt je Paar, Tonartwechsel und Überspringen", ctx => {
    const st = ctx.resetAppState();
    ctx.dom();
    ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.setNotationLevel("notation-build-mixed", 7, "hard");
    sb.generateNotationExercise();
    const ex = st.currentExercise;
    const hw = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise()));
    assert.equal(hw.mode, ex.type);
    assert.equal(hw.notationKeyMode, "hard");
    const initial = ex.keySignatureId;
    for (let i = 0; i < 8; i++) {
      const [a, b] = ex.targetItem.tones;
      assert.equal(ex.keySignaturePhraseProgress, i);
      assert.equal(ex.keySignatureId, initial);
      spy.reset();
      sb.playNotationSequence({ ex });
      assert.deepEqual(spy.calls.filter(c => c.name === "playStep").flatMap(c => [...c.args[0]]), [a.noteName]);
      sb.changeNotationEntry(ex, a.staffStep, 0);
      sb.finishNotationBuild(ex, false);
      assert.equal(ex.entryError, "direction");
      assert.equal(ex.keySignaturePhraseProgress, i);
      sb.changeNotationEntry(ex, b.staffStep, b.shownAccidental);
      sb.finishNotationBuild(ex, false);
      sb.finishNotationBuild(ex, false);
      assert.equal(ex.notationSolvedCount, i + 1);
      spy.reset();
      sb.playNotationSequence({ ex });
      assert.deepEqual(spy.calls.filter(c => c.name === "playStep").flatMap(c => [...c.args[0]]), [a.noteName, b.noteName]);
      sb.advanceNotationBuild(ex);
    }
    assert.notEqual(ex.keySignatureId, initial);
    sb.skipNotationNote();
    assert.equal(ex.entryResult, "skip");
    assert.equal(ex.notationSolvedCount, 8);
    const stats = sb.getPracticeNodeStats("notation-build-mixed:7:hard");
    assert.equal(stats.solved, 8);
    assert.equal(stats.recentFirstTry, 0);
    assert.ok(!sb.getPracticeNodeStats("notation-interval-mixed:7:hard")?.solved);
  });

  t.test("Intervalle bilden: automatisches Weiter nach Ton, stumm, bei Wiederholung und Abbruch", ctx => {
    const st = ctx.resetAppState();
    const clock = ctx.useFakeTimers();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    for (const mode of ["notation-build-melodic", "notation-build-harmonic"]) {
      st.setNotationLevel(mode, 4, "none");
      sb.generateNotationExercise();
      const ex = st.currentExercise;
      const solve = (auto, audio) => {
        st.settings.autoNextAfterCorrect = auto;
        st.settings.playCorrectAnswerAudio = audio;
        const goal = ex.targetItem.tones[1];
        sb.changeNotationEntry(ex, goal.staffStep, goal.shownAccidental);
        sb.finishNotationBuild(ex, false);
        return ex.targetItem;
      };
      for (const [sound, delay] of [[true, 1550], [false, 1000]]) {
        const old = solve(true, sound);
        clock.advance(delay - 1);
        assert.equal(ex.targetItem, old);
        clock.advance(1);
        assert.notEqual(ex.targetItem, old);
      }
      const manual = solve(false, true);
      clock.advance(3000);
      assert.equal(ex.targetItem, manual);
      sb.advanceNotationBuild(ex);
      const replay = solve(true, true);
      clock.advance(900);
      const engine = getLex("audioEngine");
      engine.stopPlayback();
      sb.playNotationSequence({ ex, currentId: engine.playbackId });
      clock.advance(1000);
      assert.equal(ex.targetItem, replay);
      clock.advance(550);
      assert.notEqual(ex.targetItem, replay);
      solve(true, true);
      sb.advanceNotationBuild(ex);
      const skipped = ex.targetItem;
      sb.skipNotationNote();
      clock.advance(3000);
      assert.equal(ex.targetItem, skipped);
      sb.advanceNotationBuild(ex);
      const pending = solve(true, false);
      st.settings.autoNextAfterCorrect = false;
      clock.advance(2000);
      assert.equal(ex.targetItem, pending);
    }
  });
};
