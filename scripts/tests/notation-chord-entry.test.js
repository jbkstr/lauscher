/** Akkorde bilden – Schreibweise, Lage, Eingabe und Fortschritt. */
"use strict";

const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "notation-chord-build";
  t.suite("notation");

  t.test("Akkorde bilden: Aufgaben aller Stufen und Tonarten liegen eng und sind eindeutig schreibbar", ctx => {
    const st = ctx.resetAppState();
    const seen = new Set();
    for (const sig of Object.keys(getLex("NOTATION_KEY_SIGNATURES"))) {
      for (let level = 1; level <= 5; level++) {
        st.setNotationLevel(mode, level, sig);
        for (let i = 0; i < 10; i++) {
          sb.generateNotationExercise();
          const ex = st.currentExercise;
          const { key, tones, inversion, playNotes } = ex.targetItem;
          const expected = getLex("HARMONIC_DATA").chords[key].offsets;
          assert.equal(tones.length, level < 4 ? 3 : 4);
          assert.equal(ex.entrySlots.length, tones.length - 1);
          assert.equal(ex.notationQueue[0].chordTones.length, 1);
          assert.equal(ex.keySignatureId, sig);
          assert.equal(inversion > 0, level === 3 || level === 5);
          assert.ok(inversion < tones.length);
          seen.add(key);
          assert.deepEqual([...playNotes], Array.from(tones, n => n.noteName));
          const bass = tones[0];
          const slots = [];
          tones.forEach((note, j) => {
            assert.ok(note.staffStep >= -4 && note.staffStep <= 12);
            assert.ok(note.midi - bass.midi < 12);
            if (j) assert.ok(note.midi > tones[j - 1].midi);
            const degree = (j + inversion) % tones.length;
            assert.equal(note.midi - bass.midi, (expected[degree] - expected[inversion] + 12) % 12);
            if (j) slots.unshift({ note: sb.notationEntryNote(note.clefId, sig, note.staffStep, note.shownAccidental) });
          });
          assert.equal(sb.evaluateChordEntry(tones, slots).result, "correct");
        }
      }
    }
    assert.equal(seen.size, 10);
  });

  t.test("Akkorde bilden: C-Moll in freier Reihenfolge, Dis statt Es, Oktave, doppelte und fehlende Töne", ctx => {
    ctx.resetAppState();
    const tones = sb.chordEntryTones(sb.spellNotationChord("C", 0, "min"), 0, "treble", "none", -2);
    const [c, es, g] = tones;
    const test = (...notes) => sb.evaluateChordEntry(tones, notes.map(note => ({ note })));
    assert.equal(test(g, es).result, "correct");
    assert.equal(test(g).note.midi, 63);
    assert.equal(test(g, g).result, "duplicate");
    assert.equal(test(g, c).note.midi, 60);
    assert.equal(test(g, sb.notationEntryNote("treble", "none", -1, 1)).result, "enharmonic");
    assert.equal(test(g, sb.notationEntryNote("treble", "none", 0, 0)).result, "accidental");
    assert.equal(test(g, sb.notationEntryNote("treble", "none", 7, -1)).result, "missing");
    assert.equal(test(es, sb.notationEntryNote("treble", "none", 2, "nat")).result, "redundant");
    assert.equal(sb.spellNotationChord("F", 0, "dim7"), null);
  });

  t.test("Akkorde bilden: Bassvorschau, Korrektur, Blockakkord, automatisches Weiter und Tonartwechsel", ctx => {
    const st = ctx.resetAppState();
    ctx.dom();
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.settings.autoNextAfterCorrect = true;
    st.settings.playCorrectAnswerAudio = true;
    st.setNotationLevel(mode, 5, "hard");
    sb.generateNotationExercise();
    const ex = st.currentExercise;
    const initial = ex.keySignatureId;
    const hw = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise()));
    assert.equal(hw.mode, mode);
    assert.equal(hw.level, 5);
    assert.equal(hw.notationKeyMode, "hard");
    for (let i = 0; i < 8; i++) {
      const t = ex.targetItem;
      spy.reset();
      sb.playNotationSequence({ ex });
      assert.deepEqual([...spy.soundCalls()[0].args[0]], [t.playNotes[0]]);
      const write = (index, note) => {
        sb.selectNotationEntrySlot(ex, index);
        sb.changeNotationEntry(ex, note.staffStep, note.shownAccidental);
      };
      write(0, t.tones[3]);
      write(1, t.tones[1]);
      write(2, t.tones[1]);
      sb.finishNotationBuild(ex, false);
      assert.equal(ex.entryError, "duplicate");
      assert.equal(ex.keySignaturePhraseProgress, i);
      write(2, t.tones[2]);
      spy.reset();
      sb.finishNotationBuild(ex, false);
      sb.finishNotationBuild(ex, false);
      assert.equal(ex.entryResult, "correct");
      assert.equal(spy.soundCalls().length, 1);
      assert.deepEqual([...spy.soundCalls()[0].args[0]], [...t.playNotes]);
      clock.advance(1549);
      assert.equal(ex.targetItem, t);
      clock.advance(1);
      assert.notEqual(ex.targetItem, t);
      assert.ok(ex.entrySlots.every(s => !s.note));
    }
    assert.notEqual(ex.keySignatureId, initial);
    assert.equal(sb.getPracticeNodeStats(mode + ":5:hard").solved, 8);
    assert.ok(!sb.getPracticeNodeStats("notation-chords:4:hard")?.solved);
    sb.skipNotationNote();
    clock.advance(3000);
    assert.equal(ex.entryResult, "skip");
    assert.equal(ex.notationSolvedCount, 8);
  });
};
