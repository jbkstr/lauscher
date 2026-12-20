// B9 – unabhängige Intervall- und Akkordprüfung, keine Ableitung aus dem Quintenzirkel der App.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "modulation";
  const relations = ["dominant", "subdominant", "relative"];
  const pcs = chord => [chord.bassMidi, ...chord.midis].map(midi => midi % 12);
  t.suite("phrase-listening");

  t.test("Modulation: Quintverwandtschaft und Paralleltonart, gemeinsamer Akkord und V7-Auflösung", ctx => {
    ctx.resetAppState();
    const signatures = { Eb: 3, Bb: 10, F: 5, none: 0, G: 7, D: 2, A: 9 };
    for (const [signature, majorPc] of Object.entries(signatures)) {
      for (const minor of [false, true]) {
        const source = (majorPc + (minor ? 9 : 0)) % 12;
        const tonic = minor ? "i" : "I";
        const diatonic = [0, 2, 4, 5, 7, 9, 11].map(d => (majorPc + d) % 12);
        for (const pre of minor ? ["iv", "iio6"] : ["IV", "ii6"]) {
          const opening = sb.voiceCadenceProgression([tonic, pre, "V7", tonic], source + 60, { resolveDominant: true });
          const ex = { signature, minor, opening };
          for (const key of relations) {
            const shift = key === "dominant" ? 7 : key === "subdominant" ? 5 : minor ? 3 : 9;
            const target = (source + shift) % 12;
            const targetMinor = key === "relative" ? !minor : minor;
            const chords = sb.modulationChords(ex, key);
            assert.equal(chords.length, 8);
            assert.deepEqual(chords.slice(0, 4), opening);
            assert.ok(pcs(chords[4]).every(p => diatonic.includes(p)), "Umdeutungsakkord ist leitereigen");
            for (const [i, root, isMinor] of [[3, source, minor], [7, target, targetMinor]]) {
              const offsets = chord => new Set(pcs(chord).map(pc => (pc - root + 12) % 12));
              assert.equal(chords[i].bassMidi % 12, root);
              assert.equal(chords[i - 1].bassMidi % 12, (root + 7) % 12);
              assert.deepEqual(offsets(chords[i - 1]), new Set([7, 11, 5]));
              assert.deepEqual(offsets(chords[i]), new Set([0, isMinor ? 3 : 4, 7]));
              chords[i - 1].midis.forEach((note, j) => {
                const step = chords[i].midis[j] - note;
                const offset = (note - root + 12) % 12;
                if (offset === 11) assert.equal(step, 1, "Leitton steigt zur Tonika");
                if (offset === 5) assert.equal(step, isMinor ? -2 : -1, "Septime fällt zur Terz");
              });
            }
            assert.equal(chords[5].bassMidi, chords[6].bassMidi);
            for (let i = 1; i < chords.length; i++) {
              const from = [chords[i - 1].bassMidi, ...chords[i - 1].midis];
              const to = [chords[i].bassMidi, ...chords[i].midis];
              for (let a = 0; a < 3; a++) for (let b = a + 1; b < 4; b++) {
                const interval = (from[b] - from[a]) % 12;
                if (![0, 7].includes(interval) || (to[b] - to[a]) % 12 !== interval) continue;
                assert.ok((to[a] - from[a]) * (to[b] - from[b]) <= 0, "Offene Quint- oder Oktavparallele");
              }
            }
            for (const chord of chords) {
              assert.equal(chord.notes.length, 3);
              assert.equal(sb.noteToMidi(chord.bass), chord.bassMidi);
              assert.deepEqual(chord.notes.map(sb.noteToMidi), chord.midis);
              assert.ok(chord.bassMidi < chord.midis[0]);
            }
          }
        }
      }
    }
  });

  t.test("Modulation: Zielnamen in deutscher und internationaler Schreibweise und Sprachwechsel", ctx => {
    const state = ctx.resetAppState();
    const ex = { type: mode, signature: "F", minor: false, reviewKey: "subdominant" };
    state.profile.notation = "de";
    sb.refreshExerciseLocalization(ex);
    assert.equal(ex.targetItem.label, "F-Dur → B-Dur");
    state.profile.notation = "intl";
    sb.refreshExerciseLocalization(ex);
    assert.equal(ex.targetItem.label, "F-Dur → B♭-Dur");
    state.profile.notation = "de";
    ex.signature = "G";
    ex.minor = true;
    assert.equal(sb.modulationChoice("dominant", ex).label, "e-Moll → h-Moll");
    assert.equal(sb.modulationChoice("relative", ex).label, "e-Moll → G-Dur");
  });

  t.test("Modulation: vier Stufen, Wechsel, Hausaufgabe, QR, Fortschritt, Mix, Drill und Profil", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    assert.equal(sb.getCategoryForMode(mode), "cadence");
    assert.equal(sb.doesExerciseModeSupportBpm(mode), false);
    assert.deepEqual([...sb.getExerciseModeSpec(mode).levels], [1, 2, 3, 4]);
    state.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
    state.settings.explorerMode = false;
    assert.equal(sb.getExerciseModeSpec(mode).dailyRoundLevels, null);
    for (const level of [1, 2, 3, 4]) {
      const cfg = sb.sanitizeExerciseConfig({ mode, level });
      const parsed = sb.parseHomeworkHash(sb.encodeHomeworkHash(cfg));
      assert.ok(sb.generateQrMatrix(sb.buildHomeworkShareUrl(cfg)).version <= 10);
      sb.applyFullExerciseConfigToState(parsed);
      assert.equal(state.settings.mode, mode);
      assert.equal(sb.getExerciseModeCurrentLevel(mode), level);
      assert.equal(sb.getExerciseProgressNodeKey({ dataset: { launchPhrase: mode, phraseLevel: String(level) } }), mode + ":" + level);
      assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":" + level);
      for (let i = 0; i < 6; i++) {
        sb.generateExercise();
        const ex = state.currentExercise;
        assert.equal(ex.type, mode);
        assert.equal(ex.minor, level === 3 || (level === 4 && i % 2 === 1));
        if (level === 1) assert.equal(ex.signature, "none");
        assert.deepEqual([...ex.choices], relations.slice(0, level === 1 ? 2 : 3));
        assert.equal(ex.choices.filter(k => k === ex.targetItem.key).length, 1);
        assert.equal(sb.getTutorialGroupId(ex), mode);
        const wrong = ex.choices.find(k => k !== ex.reviewKey);
        sb.noteSessionReviewAnswer(ex, false, wrong);
        assert.ok(sb.getSessionReviewBucket(mode).has(ex.reviewKey));
        assert.equal(sb.getFocusDrillLevel(mode, [wrong, ex.reviewKey]), level);
      }
    }
    const clean = sb.sanitizeUserProfile({ schemaVersion: 8, practice: { mode, modulationLevel: 4, cadenceEndingDifficulty: 3 } });
    assert.equal(clean.practice.modulationLevel, 4);
    assert.equal(clean.practice.cadenceEndingDifficulty, 3);
  });

  t.test("Modulation: Vorspiel, Vergleich mit gleichem Anfang, Nur-Hören und Abbruch", async ctx => {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    sb.prepareAudioNonBlocking = () => {};
    state.currentView = "exercise";
    const engine = getLex("audioEngine");
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    const steps = () => spy.calls.filter(c => c.name === "playStep").map(c => c.args);
    sb.applyFullExerciseConfigToState({ mode, level: 3 });
    sb.generateExercise();
    const ex = state.currentExercise;
    spy.reset();
    await sb.playSequence();
    assert.equal(steps().length, 1);
    timers.advance(900);
    assert.equal(steps().length, 2);
    sb.stopPlayback();
    spy.reset();
    timers.advance(8000);
    assert.equal(steps().length, 0);
    await sb.playSequence();
    timers.advance(7000);
    const original = steps();
    assert.equal(original.length, 8);
    original.forEach(([notes, dur, bass, style, opts], i) => {
      assert.deepEqual(notes, ex.chords[i].notes);
      assert.equal(bass, ex.chords[i].bass);
      assert.equal(style, "cadence");
      assert.ok(dur > 0 && Number.isFinite(opts.atTime));
      if (i) assert.ok(opts.atTime > original[i - 1][4].atTime);
    });
    sb.stopPlayback();
    sb.handleAnswer(ex.choices.find(k => k !== ex.reviewKey), null);
    for (const side of ["chosen", "target"]) {
      spy.reset();
      sb.playWrongAnswerCompareSide(side);
      timers.advance(7000);
      const played = steps();
      assert.equal(played.length, 8);
      for (let i = 0; i < 4; i++) assert.deepEqual(played[i].slice(0, 3), original[i].slice(0, 3));
      assert.equal(played[7][2] === original[7][2], side === "target");
      sb.stopPlayback();
    }
    sb.setListenOnlyMode(true);
    for (let i = 0; i < 6; i++) await Promise.resolve();
    timers.advance(12000);
    assert.ok(ex.isSolved || state.currentExercise !== ex);
    sb.setListenOnlyMode(false);
    sb.stopAllAudioSessionsForBackground();
    spy.reset();
    timers.advance(15000);
    assert.equal(spy.soundCalls().length, 0);
  });

  t.test("Modulation: Antwort-Grid behält degrees-grid nach Akkordfolgen-Diktat und anderen Spezialmodi", ctx => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const grid = dom.el("degreeButtonsGrid");
    grid.classList.add("degrees-grid");
    state.currentView = "exercise";

    sb.applyFullExerciseConfigToState({ mode: "cadence-dictation", level: 1 });
    sb.generateExercise();
    sb.renderCadenceDictationControls({ ex: state.currentExercise, btnGrid: grid });
    assert.ok(grid.classList.contains("degrees-grid"), "cadence-dictation behält degrees-grid");
    assert.ok(grid.classList.contains("cadence-dict-grid"));

    sb.applyFullExerciseConfigToState({ mode, level: 2 });
    sb.generateExercise();
    sb.renderExerciseChoiceButtonsGrid(state.currentExercise, grid);
    assert.ok(grid.classList.contains("degrees-grid"), "modulation behält degrees-grid nach cadence-dictation");
    assert.ok(grid.classList.contains("grid-notation-symbols"));
    assert.ok(grid.classList.contains("grid-theory"));
    assert.equal(grid.classList.contains("cadence-dict-grid"), false);
    assert.equal(grid.classList.contains("entry-grid"), false);
  });
};
