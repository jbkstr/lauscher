/** Tonleitern bilden – Schreibweise, Eingabe, Hinweise, Hörvorlage und Fortschritt. */
"use strict";

const { installAudioSpy } = require("./lib/audio-spy");
const { checkMarkup } = require("./lib/svg.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "notation-scale-build";
  t.suite("notation");

  // Sollwerte unabhängig vom App-Katalog: Abstände in Halbtönen, abwärts von oben gelesen.
  const STEPS = {
    major: [2, 2, 1, 2, 2, 2, 1], natural: [2, 1, 2, 2, 1, 2, 2], harmonic: [2, 1, 2, 2, 1, 3, 1],
    melodic: [2, 1, 2, 2, 2, 2, 1], "melodic-down": [2, 2, 1, 2, 2, 1, 2],
    dorian: [2, 1, 2, 2, 2, 1, 2], phrygian: [1, 2, 2, 2, 1, 2, 2], lydian: [2, 2, 2, 1, 2, 2, 1], mixolydian: [2, 2, 1, 2, 2, 1, 2]
  };
  const solve = ex => ex.entrySlots.forEach((slot, i) => {
    sb.selectNotationEntrySlot(ex, i);
    sb.setScaleEntrySign(ex, ex.targetItem.tones[slot.index].accidental);
  });
  const start = (ctx, level) => {
    const st = ctx.resetAppState();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.setNotationLevel(mode, level);
    sb.generateExercise();
    return st;
  };
  const show = (ex, key, clef = "treble") => {
    sb.setScaleEntryTarget(ex, key, clef);
    return ex;
  };

  t.test("Tonleitern bilden: Jede Leiter jeder Stufe stimmt in Abstand, Stammtönen und Lage", ctx => {
    const st = start(ctx, 1);
    const sizes = [];
    for (let level = 1; level <= 6; level++) {
      const pool = Array.from(sb.scaleEntryPool(level));
      sizes.push(pool.length);
      assert.equal(new Set(pool).size, pool.length);
      st.setNotationLevel(mode, level);
      sb.generateExercise();
      const ex = st.currentExercise;
      assert.equal(ex.level, level);
      for (const key of pool) {
        const clef = level === 6 ? "bass" : "treble";
        const { tones } = show(ex, key, clef).targetItem;
        const scale = key.split(":")[0];
        const down = scale === "melodic-down";
        assert.equal(tones.length, 8);
        assert.equal(tones[0].letter + ({ "-1": "b", 0: "", 1: "#" })[tones[0].accidental], key.split(":")[1]);
        tones.slice(1).forEach((note, i) => {
          assert.equal((note.midi - tones[i].midi) * (down ? -1 : 1), STEPS[scale][i], key);
          assert.equal(note.staffStep - tones[i].staffStep, down ? -1 : 1);
        });
        tones.forEach(n => assert.ok(n.staffStep >= -3 && n.staffStep <= 10));
        assert.ok(tones.slice(1, -1).some(n => n.accidental), key + " braucht mindestens ein Zeichen");
        assert.deepEqual(checkMarkup(sb.buildScaleEntryStaffSVG(ex), key), []);
        const root = sb.formatSpelledNotationNote(tones[0].letter, tones[0].accidental, 4, false).toLowerCase();
        assert.match(sb.scaleEntryDisplayName(key).toLowerCase(), new RegExp(`^${root}[- ]`), key);
        solve(ex);
        assert.equal(sb.evaluateScaleEntry(ex), "correct");
      }
    }
    assert.deepEqual(Array.from(sb.scaleEntryPool(1)).sort(), ["major:A", "major:Bb", "major:D", "major:Eb", "major:F", "major:G"]);
    assert.deepEqual(Array.from(sb.scaleEntryPool(2)).sort(), ["natural:B", "natural:C", "natural:D", "natural:E", "natural:F#", "natural:G"]);
    assert.equal(sizes[2], 24);
    // Gis- und dis-Moll bräuchten harmonisch ein Doppelkreuz.
    assert.ok(!Array.from(sb.scaleEntryPool(4)).some(k => k === "harmonic:G#" || k === "harmonic:D#"));
    // as-Moll hätte sieben ♭, eine solche Vorzeichnung zeigt die App nirgends.
    assert.ok(!Array.from(sb.scaleEntryPool(4)).includes("melodic:Ab"));
  });

  t.test("Tonleitern bilden: Namen, Halbtonschritte und Merkhilfe", ctx => {
    ctx.resetAppState();
    const pairs = key => Array.from(sb.scaleEntrySemitones(key), p => p.join("–")).join(" ");
    assert.equal(sb.scaleEntryDisplayName("major:Eb"), "Es-Dur");
    assert.equal(sb.scaleEntryDisplayName("natural:F#"), "fis-Moll natürlich");
    assert.equal(sb.scaleEntryDisplayName("melodic-down:C"), "c-Moll melodisch abwärts");
    assert.equal(sb.scaleEntryDisplayName("dorian:E"), "E Dorisch");
    assert.equal(pairs("major:C"), "3–4 7–8");
    assert.equal(pairs("natural:A"), "2–3 5–6");
    assert.equal(pairs("harmonic:A"), "2–3 5–6 7–8");
    assert.equal(pairs("melodic:A"), "2–3 7–8");
    assert.equal(pairs("lydian:G"), "4–5 7–8");
    assert.equal(sb.scaleEntryRule("major:G"), "Halbtonschritte: 3–4, 7–8");
    assert.equal(sb.scaleEntryLtr("Es – F"), "Es – F");
    const language = sb.getAppLanguage;
    try {
      sb.getAppLanguage = () => "ar";
      assert.equal(sb.scaleEntryLtr("B♭"), "\u2066B♭\u2069");
    } finally {
      sb.getAppLanguage = language;
    }
  });

  t.test("Tonleitern bilden: Hinweis nennt den ersten falschen Schritt, Halbtöne erscheinen ab Stufe 3 erst nach einem Fehler", ctx => {
    const st = start(ctx, 4);
    const ex = show(st.currentExercise, "harmonic:C");
    const marks = () => (sb.buildScaleEntryStaffSVG(ex).match(/scale-entry-semitone/g) || []).length;
    const error = () => { sb.finishNotationBuild(ex, false); return sb.notationEntryFeedback(ex); };
    assert.equal(marks(), 0);
    assert.equal(error(), "Nach D folgt ein Halbton.");
    assert.equal(ex.entryIndex, 1);
    assert.equal(marks(), 3);
    sb.setScaleEntrySign(ex, -1);
    assert.equal(ex.entryError, "");
    assert.equal(sb.notationEntryFeedback(ex), "Ton 3 · Es");
    assert.equal(error(), "Nach G folgt ein Halbton.");
    sb.setScaleEntrySign(ex, -1);
    sb.selectNotationEntrySlot(ex, 5);
    sb.setScaleEntrySign(ex, -1);
    assert.equal(error(), "Nach As folgen drei Halbtöne.");
    // Ein falscher Schreibversuch lässt die Notenzeile unberührt.
    sb.changeNotationEntry(ex, 12, 0);
    assert.equal(ex.notationQueue[6].staffStep, ex.targetItem.tones[6].staffStep);
    sb.finishNotationBuild(ex, false);
    assert.equal(ex.entryResult, "correct");
    assert.equal(ex.notationSolvedCount, 1);
    // Abwärts zählt von oben: Ton 7 ist die erste offene Note.
    show(ex, "melodic-down:C");
    assert.equal(sb.notationEntryFeedback(ex), "Ton 7 · H");
    assert.equal(marks(), 0);
    st.setNotationLevel(mode, 1);
    sb.generateExercise();
    assert.equal((sb.buildScaleEntryStaffSVG(st.currentExercise).match(/scale-entry-semitone/g) || []).length, 2);
  });

  t.test("Tonleitern bilden: Tasten, Tipp ins System und Ansage ohne Lösung", ctx => {
    const st = start(ctx, 3);
    const ex = show(st.currentExercise, "major:D");
    const keys = sb.createScaleEntryKeyHandler(ex);
    const press = key => keys({ key, preventDefault() {}, target: null });
    press("ArrowRight");
    assert.equal(ex.entryIndex, 1);
    press("ArrowUp");
    press("ArrowUp");
    assert.equal(ex.entrySign, 1);
    press("Delete");
    assert.equal(ex.entrySign, 0);
    press("ArrowLeft");
    press("ArrowLeft");
    assert.equal(ex.entryIndex, 5);
    [[80, 0], [114, 0], [148, 1], [322, 5]].forEach(([x, index]) => {
      sb.selectScaleEntryNoteAt(ex, x);
      assert.equal(ex.entryIndex, index);
    });
    const text = sb.notationEntryDescription(ex);
    assert.match(text, /D-Dur · 1 D · 2 E · 3 F · 4 G/);
    assert.doesNotMatch(text, /Fis|Cis|Halbton/);
    assert.deepEqual(Array.from(sb.notationEntrySigns(ex), ([sign]) => sign), [0, 1, -1]);
  });

  t.test("Tonleitern bilden: Entwurf und Lösung hören, automatisch weiter, Fortschritt je Stufe ohne Tonartgruppe", ctx => {
    const st = start(ctx, 1);
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    st.settings.autoNextAfterCorrect = true;
    st.settings.playCorrectAnswerAudio = true;
    st.settings.notationKeyMode = "hard";
    sb.generateExercise();
    const ex = st.currentExercise;
    assert.equal(ex.keySignatureId, "none");
    assert.ok(!sb.isNotationStaffMode(mode));
    const played = () => Array.from(spy.soundCalls(), call => call.args[0][0]);
    show(ex, "major:G");
    sb.playScaleEntry({ ex });
    clock.advance(sb.scaleEntryDurationMs(ex));
    assert.deepEqual(played(), ["G4", "A4", "B4", "C5", "D5", "E5", "F5", "G5"]);
    assert.equal(st.isPlaying, false);
    for (let i = 0; i < 3; i++) {
      const target = ex.targetItem;
      solve(ex);
      spy.reset();
      sb.finishNotationBuild(ex, false);
      sb.finishNotationBuild(ex, false);
      clock.advance(sb.scaleEntryDurationMs(ex));
      assert.deepEqual(played(), [...target.playNotes]);
      assert.equal(ex.targetItem, target);
      clock.advance(400);
      assert.notEqual(ex.targetItem, target);
      assert.notEqual(ex.targetItem.key, target.key);
      assert.ok(ex.entrySlots.every(slot => slot.sign === 0));
    }
    assert.equal(sb.getPracticeNodeStats(mode + ":1").solved, 3);
    sb.skipNotationNote();
    assert.equal(ex.entryResult, "skip");
    assert.equal(ex.notationSolvedCount, 3);
    const hw = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise()));
    assert.equal(hw.mode, mode);
    assert.equal(hw.level, 1);
  });

  t.test("Tonleitern bilden: Im Übe-Mix zählt jede Leiter, auch ohne neues Aufgabenobjekt", ctx => {
    const st = start(ctx, 1);
    ctx.useFakeTimers();
    installAudioSpy(getLex("audioEngine"));
    st.practiceMix = { active: true, done: 0, doneInStep: 0, solved: 0, firstTry: 0, stepIdx: 0, stepStats: [],
      steps: [{ mode, level: 1, limitType: "tasks", limitValue: 10 }] };
    const ex = st.currentExercise;
    ex.practiceMixTask = true;
    for (let i = 1; i <= 3; i++) {
      solve(ex);
      sb.finishNotationBuild(ex, false);
      sb.advanceNotationBuild(ex);
      assert.equal(st.practiceMix.done, i);
      assert.equal(st.practiceMix.solved, i);
    }
    st.practiceMix = null;
  });

  t.test("Tonleitern bilden: Einführung mit G-Dur und fehlendem Fis", ctx => {
    ctx.resetAppState();
    const demo = sb.scaleEntryDemo();
    assert.equal(demo.targetItem.displayName, "G-Dur");
    assert.equal(sb.scaleEntryFeedback(demo), "Ton 7 · F");
    assert.deepEqual(checkMarkup(sb.buildScaleEntryLensSvg("major:C"), "C-Dur"), []);
    const accidentals = svg => (svg.match(/x1="-2.8" y1="-9"/g) || []).length;
    assert.equal(accidentals(sb.buildScaleEntryLensSvg("major:G", false)), 0);
    assert.equal(accidentals(sb.buildScaleEntryLensSvg("major:G", true)), 1);
  });
};
