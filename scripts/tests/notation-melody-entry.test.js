/** Melodielücken – Taktregel, verdeckte Tonhöhen, Bedienung und Phrasenwertung. */
"use strict";

const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "notation-melody-entry";
  t.suite("notation");

  function setup(ctx, level = 5, sig = "none") {
    const st = ctx.resetAppState();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.settings.autoNextAfterCorrect = false;
    st.settings.playCorrectAnswerAudio = false;
    st.setNotationLevel(mode, level, sig);
    sb.generateNotationExercise();
    return st;
  }

  function solve(ex) {
    for (let i = ex.entrySlots.length - 1; i >= 0; i--) {
      const goal = ex.targetItem.tones[ex.entrySlots[i].index];
      sb.selectNotationEntrySlot(ex, i);
      sb.changeNotationEntry(ex, goal.staffStep, goal.shownAccidental);
    }
    sb.finishNotationBuild(ex, false);
  }

  t.test("Melodielücken: Vorzeichen wirken nur in einer Oktave und einem Takt, Vorgaben stellen die Höhe wieder her", ctx => {
    ctx.resetAppState();
    const timeline = [0, 1, 2, -1, 3, 4].map((gap, i) => ({ gap, bar: Number(i === 5) }));
    const pitches = timeline.map(() => ({ staffStep: 1, accidental: 0 }));
    const draft = [1, 8, 1, 1, 1].map(step => ({ step, sign: 0 }));
    const read = sig => Array.from(sb.resolveMelodyEntryNotes(sig, timeline, pitches, draft),
      n => [n.midi, n.shownAccidental]);
    draft[0].sign = 1;
    assert.deepEqual(read("none"), [[66, 1], [77, 0], [66, 0], [65, "nat"], [65, 0], [65, 0]]);
    draft[0].sign = -1;
    assert.deepEqual(read("none"), [[64, -1], [77, 0], [64, 0], [65, "nat"], [65, 0], [65, 0]]);
    draft[0].sign = 0;
    assert.equal(read("none")[3][1], 0);
    pitches[3].accidental = 1;
    draft[0].sign = "nat";
    assert.deepEqual(read("G"), [[65, "nat"], [78, 0], [65, 0], [66, 1], [66, 0], [66, 0]]);
    draft[3].sign = -1;
    assert.deepEqual(read("G").slice(-2), [[64, -1], [66, 0]]);
    draft[0].step = null;
    const notes = sb.resolveMelodyEntryNotes("G", timeline, pitches, draft);
    assert.equal(notes[0], null);
    assert.equal(notes[2].midi, 66);
    assert.equal(notes[3].shownAccidental, 0);
  });

  t.test("Melodielücken: fünf Stufen in allen Tonarten, vollständige Takte und erreichbare erhöhte Leittöne", ctx => {
    const st = setup(ctx);
    const meters = new Set();
    assert.equal(sb.getExerciseModeSpec(mode).dailyRoundLevels, null);
    for (const sig of Object.keys(getLex("NOTATION_KEY_SIGNATURES"))) {
      for (let level = 1; level <= 5; level++) {
        st.setNotationLevel(mode, level, sig);
        for (let rep = 0; rep < 5; rep++) {
          sb.generateNotationExercise();
          const ex = st.currentExercise;
          const tones = ex.targetItem.tones;
          meters.add(ex.meterKey);
          assert.equal(ex.totalMelodyBeats / ex.beatsPerBar, level < 3 ? 2 : 4);
          if (level < 4) assert.notEqual(ex.meterKey, "6/8");
          if (level === 4) assert.equal(ex.meterKey, "6/8");
          assert.equal(ex.entrySlots.length, Math.min(3, level));
          assert.equal(ex.notationQueue.filter(n => !n).length, ex.entrySlots.length);
          assert.ok(ex.notationQueue[0] && ex.notationQueue.at(-1));
          const scale = level === 5 ? [0, 2, 3, 5, 7, 8, 11, 12] : [0, 2, 4, 5, 7, 9, 11, 12];
          let end = 0;
          ex.melodySlots.forEach((s, i) => {
            assert.equal(s.start, end);
            end += s.duration;
            assert.equal(s.bar, Math.floor(s.start / (ex.beatsPerBar * ex.ticksPerBeat)));
            assert.ok(scale.includes(tones[i].midi - ex.rootMidi));
            assert.ok(tones[i].staffStep >= -4 && tones[i].staffStep <= 12);
            assert.ok(sb.notationEntrySigns(ex).some(([sign]) => sign === tones[i].shownAccidental));
          });
          assert.equal(end, ex.totalMelodyBeats * ex.ticksPerBeat);
          if (level === 5) {
            const leading = tones.findIndex(n => n.midi === ex.rootMidi + 11);
            assert.ok(leading > 0 && ex.melodySlots[leading].gap >= 0);
            assert.equal(tones[leading].accidental, tones[leading].keySigAccidental + 1);
            assert.ok(tones[leading].shownAccidental);
            if (["B", "F#"].includes(sig)) assert.equal(tones[leading].shownAccidental, "double-sharp");
            if (sig === "Eb") assert.equal(tones[leading].shownAccidental, "nat");
          }
          for (const slot of ex.entrySlots) {
            const n = tones[slot.index];
            slot.step = n.staffStep;
            slot.sign = n.shownAccidental;
          }
          sb.updateNotationEntryQueue(ex);
          assert.equal(sb.evaluateMelodyEntry(ex), "correct");
          assert.deepEqual(Array.from(ex.notationQueue, n => n.midi), Array.from(tones, n => n.midi));
        }
      }
    }
    assert.deepEqual([...meters].sort(), ["3/4", "4/4", "6/8"]);
  });

  t.test("Melodielücken: unterschiedliche Lösungen erzeugen identisches SVG und Vorlesetext bis zur Abgabe", ctx => {
    const ex = setup(ctx, 5, "B").currentExercise;
    const template = sb.makeLongMelodyTemplate("6/8", ["eeed", "dd"]);
    const render = d => {
      sb.setMelodyEntryPhrase(ex, template, [0, d, 7, 6, 6, 7], [1, 4]);
      return sb.buildMelodyStaffSVG(ex);
    };
    const svg = render(6);
    assert.equal(svg, render(1));
    assert.doesNotMatch(svg, /role="button"|tabindex=|NaN|undefined/);
    assert.match(svg, /is-cursor/);
    assert.match(svg, /is-fixed/);
    assert.match(svg, /is-gap/);
    assert.match(svg, /melody-beam/);
    assert.match(sb.notationEntryDescription(ex), /Lücke 1 aktiv/);
    assert.match(sb.notationEntryDescription(ex), /Vorgabe/);
    assert.equal(ex.notationQueue[3].shownAccidental, "double-sharp");
    sb.changeNotationEntry(ex, ex.targetItem.tones[3].staffStep, "double-sharp");
    assert.equal(ex.notationQueue[3].shownAccidental, 0);
    assert.equal(ex.notationQueue[3].midi, ex.targetItem.tones[3].midi);
    sb.selectNotationEntrySlot(ex, 1);
    sb.changeNotationEntry(ex, ex.targetItem.tones[3].staffStep, 0);
    assert.equal(ex.entryNote.shownAccidental, 0);
    assert.equal(ex.entryNote.midi, ex.rootMidi + 10);
  });

  t.test("Melodielücken: Richtung, Abstand, Enharmonik, Vorzeichen und fehlende Lücke gezielt korrigieren", ctx => {
    const ex = setup(ctx, 2).currentExercise;
    sb.setMelodyEntryPhrase(ex, sb.makeLongMelodyTemplate("3/4", ["qqq", "qh"]), [0, 1, 2, 1, 0], [1, 2]);
    for (const [step, sign, error] of [[-3, 0, "direction"], [2, 0, "distance"], [-1, -1, "accidental"],
      [-1, 0, "gap"], [1, -1, "enharmonic"]]) {
      sb.changeNotationEntry(ex, step, sign);
      sb.finishNotationBuild(ex, false);
      assert.equal(ex.entryError, error);
      assert.equal(ex.entryResult, "");
      assert.equal(ex.entryIndex, ["gap", "enharmonic"].includes(error) ? 1 : 0);
    }
    solve(ex);
    sb.finishNotationBuild(ex, false);
    assert.equal(ex.entryResult, "correct");
    assert.equal(ex.notationSolvedCount, 1);
    assert.equal(sb.getPracticeNodeStats(mode + ":2").recentFirstTry, 0);
    assert.equal(sb.getPracticeNodeStats(mode + ":2").solved, 1);
    sb.advanceNotationBuild(ex);
    sb.skipNotationNote();
    assert.equal(ex.entryResult, "skip");
    assert.equal(sb.getPracticeNodeStats(mode + ":2").solved, 1);
    assert.equal(ex.notationSkippedCount, 1);
  });

  t.test("Melodielücken: Warnvorzeichen zählt einmal, Hausaufgabe und Fortschritt behalten Stufe und Tonartgruppe", ctx => {
    const st = setup(ctx, 1, "G");
    const ex = st.currentExercise;
    const hw = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise()));
    assert.equal(hw.mode, mode);
    assert.equal(hw.level, 1);
    assert.equal(hw.notationKeyMode, "G");
    const goal = ex.targetItem.tones[ex.entrySlots[0].index];
    sb.changeNotationEntry(ex, goal.staffStep, goal.accidental || "nat");
    sb.finishNotationBuild(ex, false);
    assert.equal(ex.entryResult, "redundant");
    assert.match(sb.notationEntryFeedback(ex), /überflüssig/);
    assert.equal(sb.getPracticeNodeStats(mode + ":1:easy").recentFirstTry, 1);
    assert.ok(!sb.getPracticeNodeStats(mode + ":1")?.solved);
    assert.ok(!sb.getPracticeNodeStats(mode + ":2:easy")?.solved);
    sb.applyFullExerciseConfigToState({ mode, level: 5, notationKeyMode: "B" });
    assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":5:hard");
    sb.applyFullExerciseConfigToState(hw);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":1:easy");
  });

  t.test("Melodielücken: Moll-Tonart auf Stufe 5 wird zentral in Status, Profil, Hausaufgaben und Lernpfaden genutzt", ctx => {
    const st = ctx.resetAppState();
    assert.equal(sb.doesExerciseModeUseMinorKey(mode, 1), false);
    assert.equal(sb.doesExerciseModeUseMinorKey(mode, 5), true);
    assert.equal(sb.doesExerciseModeUseMinorKey("notation-treble", 5), false);
    assert.equal(sb.getExerciseModeLevelLabel(mode, 5), sb.melodyEntryLevelLabel(5));

    st.setNotationLevel(mode, 5, "G");
    const status5 = st.getModeSummaryText(true);
    assert.ok(status5.includes("e-Moll (1♯)"), `Status Stufe 5 erwartet e-Moll: ${status5}`);
    assert.ok(status5.includes("Harmonisch Moll"), `Status Stufe 5 erwartet Stufenlabel: ${status5}`);

    st.setNotationLevel(mode, 1, "G");
    const status1 = st.getModeSummaryText(true);
    assert.ok(status1.includes("G-Dur (1♯)"), `Status Stufe 1 erwartet G-Dur: ${status1}`);

    const mix5 = sb.formatMixSubtitle({ mode, level: 5, notationKeyMode: "G" });
    const mix1 = sb.formatMixSubtitle({ mode, level: 1, notationKeyMode: "G" });
    assert.ok(mix5.includes("e-Moll (1♯)"), `Profil Stufe 5 erwartet e-Moll: ${mix5}`);
    assert.ok(mix1.includes("G-Dur (1♯)"), `Profil Stufe 1 erwartet G-Dur: ${mix1}`);

    const hw5 = sb.formatHomeworkSummaryChips({ mode, level: 5, notationKeyMode: "G" }).join(" | ");
    const hw1 = sb.formatHomeworkSummaryChips({ mode, level: 1, notationKeyMode: "G" }).join(" | ");
    assert.ok(hw5.includes("e-Moll (1♯)"), `Hausaufgabe Stufe 5 erwartet e-Moll: ${hw5}`);
    assert.ok(hw1.includes("G-Dur (1♯)"), `Hausaufgabe Stufe 1 erwartet G-Dur: ${hw1}`);

    const lp5 = sb.getLearningPathStepOptionLabel({ kind: "practice", mode, level: 5, options: { notationKeyMode: "G" } });
    const lp1 = sb.getLearningPathStepOptionLabel({ kind: "practice", mode, level: 1, options: { notationKeyMode: "G" } });
    assert.equal(lp5, "e-Moll (1♯)");
    assert.equal(lp1, "G-Dur (1♯)");
  });

  t.test("Melodielücken: Hörvorlage, Auto-Weiter und Stopp bei Tonartwechsel oder Hintergrund", async ctx => {
    const st = setup(ctx, 4, "easy");
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    const ex = st.currentExercise;
    await sb.playSequence();
    clock.advance(sb.melodyEntryDurationMs(ex));
    assert.deepEqual(spy.soundCalls().map(c => c.args[0][0]), Array.from(ex.targetItem.tones, n => n.noteName));
    assert.equal(st.isPlaying, false);
    assert.ok(ex.entrySlots.every(s => !s.note));
    for (const cancel of [sb.stopPlayback, sb.stopAllAudioSessionsForBackground, sb.rotateNotationExerciseKeyNow]) {
      spy.reset();
      await sb.playSequence();
      clock.advance(100);
      assert.equal(spy.count("playStep"), 1);
      const old = ex.targetItem;
      cancel();
      clock.advance(15000);
      assert.equal(spy.count("playStep"), 1);
      assert.equal(st.isPlaying, false);
      if (cancel === sb.rotateNotationExerciseKeyNow) assert.notEqual(ex.targetItem, old);
    }
    st.settings.autoNextAfterCorrect = true;
    st.settings.playCorrectAnswerAudio = true;
    const target = ex.targetItem;
    solve(ex);
    clock.advance(sb.melodyEntryDurationMs(ex));
    assert.equal(ex.targetItem, target);
    clock.advance(400);
    assert.notEqual(ex.targetItem, target);
    assert.equal(ex.entryResult, "");
    solve(ex);
    clock.advance(100);
    sb.applyInlineNotationKeyMode("F");
    spy.reset();
    clock.advance(15000);
    assert.equal(spy.count("playStep"), 0);
    assert.equal(st.currentExercise.keySignatureId, "F");
    assert.equal(st.currentExercise.notationSolvedCount, 0);
  });

  t.test("Melodielücken: Übe-Mix zählt ganze Phrasen, Tutorial und Überspringen bringen keinen Erfolg", ctx => {
    const st = setup(ctx, 1);
    ctx.useFakeTimers();
    sb.switchView = v => { st.currentView = v; };
    sb.openDailyRoundSummary = () => {};
    const recipe = sb.getTutorialRecipe(sb.getTutorialGroupId(st.currentExercise));
    const demo = recipe.buildCuratedExample(st.currentExercise);
    assert.equal(demo.entrySlots.length, 1);
    assert.equal(demo.isTutorialDemo, true);
    assert.ok(recipe.lens.ideaSvg().includes("is-cursor"));
    const mix = sb.sanitizeMixEntry({ id: "gap_mix", title: "Test", steps: [
      { mode, level: 5, notationKeyMode: "hard", limitType: "tasks", limitValue: 2 },
      { mode, level: 2, limitType: "tasks", limitValue: 1 }
    ] });
    assert.ok(sb.startPracticeMix(mix, "space"));
    sb.generateExercise();
    const ex = st.currentExercise;
    assert.equal(ex.notationKeyMode, "hard");
    solve(ex);
    sb.advanceNotationBuild(ex);
    assert.equal(st.practiceMix.done, 1);
    sb.skipNotationNote();
    sb.advanceNotationBuild(ex);
    assert.equal(st.practiceMix.solved, 1);
    assert.equal(st.practiceMix.done, 2);
    assert.equal(st.currentExercise.level, 2);
    assert.equal(st.currentExercise.notationKeyMode, "none");
    solve(st.currentExercise);
    sb.advanceNotationBuild(st.currentExercise);
    assert.equal(st.practiceMix, null);
    assert.equal(st.settings.notationDifficulty, 1);
  });
};
