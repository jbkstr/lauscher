// Melodievergleich und isolierte musikalische Merkmale
"use strict";

const { checkMarkup } = require("./lib/svg.js");
const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const modes = ["phrase-errors", "phrase-features"];
  t.suite("phrase-listening");

  t.test("Beide Hörübungen: Stufen, Übe-Mix, Hausaufgaben, Fortschritt, Fehlerwiederholung und Entdecker", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    for (const mode of modes) {
      const spec = sb.getExerciseModeSpec(mode);
      assert.equal(spec.category, "melody");
      assert.deepEqual([...spec.levels], [1, 2, 3, 4, 5]);
      assert.equal(sb.doesExerciseModeSupportBpm(mode), false);
      state.settings.explorerMode = true;
      assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
      state.settings.explorerMode = false;
      const paths = getLex("LEARNING_PATHS").filter(p => sb.getLearningPathSteps(p).some(e => e.step.mode === mode));
      assert.deepEqual(Array.from(paths, p => p.id), mode === "phrase-errors"
        ? ["theory-ear-3", "advanced-music", "entrance-ear", "aural-skills"] : ["advanced-music", "aural-skills"]);
      assert.ok(!JSON.stringify(getLex("EXAM_CATEGORY_LEVELS")).includes(mode));
      for (const level of spec.levels) {
        const cfg = sb.sanitizeExerciseConfig({ mode, level });
        const parsed = sb.parseHomeworkHash(sb.encodeHomeworkHash(cfg));
        assert.ok(sb.generateQrMatrix(sb.buildHomeworkShareUrl(cfg)).version <= 10);
        sb.applyFullExerciseConfigToState(parsed);
        assert.equal(state.settings.mode, mode);
        assert.equal(sb.getExerciseModeCurrentLevel(mode), level);
        const btn = { dataset: { launchPhrase: mode, phraseLevel: String(level) } };
        assert.equal(sb.getExerciseProgressNodeKey(btn), mode + ":" + level);
        assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":" + level);
        sb.generateExercise();
        const ex = state.currentExercise;
        assert.equal(ex.type, mode);
        assert.equal(ex.level, level);
        assert.equal(ex.targetItem.key, ex.reviewKey);
        assert.equal(ex.choices.filter(k => k === ex.reviewKey).length, 1);
        assert.equal(new Set(ex.choices.map(k => sb.getChoiceItem(mode, k).label)).size, ex.choices.length);
        const wrong = ex.choices.find(k => k !== ex.reviewKey);
        sb.noteSessionReviewAnswer(ex, false, wrong);
        assert.ok(sb.getSessionReviewBucket(mode).has(ex.reviewKey));
        assert.equal(sb.getFocusDrillLevel(mode, [wrong, ex.reviewKey]), level);
      }
    }
  });

  t.test("Fehlerhören: genau eine Änderung, konstante Taktsumme und korrekter Ton im Notenbild", ctx => {
    const state = ctx.resetAppState();
    for (let level = 1; level <= 5; level++) {
      state.settings.phraseErrorLevel = level;
      for (let trial = 0; trial < 30; trial++) {
        const ex = sb.generatePhraseListening(modes[0]);
        for (const key of ex.choices) {
          const events = sb.phraseEvents(ex, key);
          const b = events.filter(e => e.changed);
          const a = events.filter(e => !e.changed);
          assert.equal(b.length, [4, 8, 8, 4, 4][level - 1]);
          if (level === 5) {
            assert.equal(a.length, 0);
            const svg = sb.buildPhrasePanel(ex);
            assert.match(svg, /<svg /);
            assert.deepEqual(checkMarkup(svg, "Notenbild"), []);
            ex.degrees.forEach(d => a.push({ midi: sb.getNotationNoteFromStaffStep("treble", d - 2).midi, beat: 450 }));
          } else {
            assert.equal(a.length, b.length);
            assert.equal(b[0].time - a.at(-1).time - a.at(-1).beat, 900);
          }
          const pitch = b.filter((e, i) => e.midi !== a[i].midi);
          const rhythm = b.filter((e, i) => e.beat !== a[i].beat);
          const rhythmExpected = key === "rhythm" || (level === 3 && ex.rhythmChange);
          assert.equal(pitch.length, rhythmExpected ? 0 : 1);
          assert.equal(rhythm.length, rhythmExpected ? 2 : 0);
          for (let i = 0; i < b.length; i += 2) assert.equal(b[i].beat + b[i + 1].beat, 900);
          const pos = (pitch[0] || rhythm[0]).i;
          if (level === 1) assert.equal(pos < 2, key === "early");
          if (level === 3) assert.equal(key, "bar" + (Math.floor(pos / 2) + 1));
          if (level >= 4) assert.equal(pos + 1, Number(key.slice(-1)));
        }
      }
    }
  });

  t.test("Merkmale: Dynamik, Artikulation, Tempo und Dur/Moll unabhängig hörbar", ctx => {
    const state = ctx.resetAppState();
    state.settings.phraseFeatureLevel = 1;
    const dynamics = sb.generatePhraseListening(modes[1]);
    for (const key of ["loud", "soft", "steadyVolume"]) {
      const events = sb.phraseEvents(dynamics, key);
      for (let j = 0; j < 4; j++) {
        assert.equal(events[j].midi, events[j + 4].midi);
        assert.equal(Math.sign(events[j + 4].velocity - events[j].velocity), key === "loud" ? 1 : key === "soft" ? -1 : 0);
      }
    }
    state.settings.phraseFeatureLevel = 5;
    const pool = sb.phrasePool(modes[1], 5);
    assert.deepEqual(new Set(pool), new Set(["loud", "soft", "steadyVolume", "fast", "slow", "steadyTempo", "legato", "staccato", "major", "minor"]));
    for (let i = 0; i < 40; i++) {
      const ex = sb.generatePhraseListening(modes[1]);
      const run = k => sb.phraseEvents(ex, k);
      const base = run("major");
      assert.ok(base.some(e => e.midi === ex.root + 4));
      assert.ok(run("minor").some(e => e.midi === ex.root + 3));
      for (const key of pool) {
        const sequence = run(key);
        assert.equal(sequence.length, 8);
        assert.equal(sequence.at(-1).midi, ex.root);
        sequence.forEach((e, j) => {
          assert.ok(e.duration > 0 && e.velocity > 0 && e.velocity <= 1);
          if (key !== "minor") assert.equal(e.midi, base[j].midi);
          if (key === "legato") assert.ok(e.duration >= e.beat);
          if (key === "staccato") assert.ok(e.duration < e.beat / 2);
          if (!j) return;
          const prev = sequence[j - 1];
          assert.equal(Math.sign(e.velocity - prev.velocity), key === "loud" ? 1 : key === "soft" ? -1 : 0);
          assert.equal(Math.sign(e.beat - prev.beat), key === "fast" ? -1 : key === "slow" ? 1 : 0);
        });
      }
    }
  });

  t.test("Staccato begrenzt den Ausklang, andere Spielweisen behalten ihre Hüllkurve", ctx => {
    ctx.resetAppState();
    const engine = getLex("new AudioEngine()");
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    engine.stemLevels = { piano: 1 };
    const calls = [];
    engine.piano = { triggerAttackRelease(...args) { calls.push(args); } };
    for (const key of ["legato", "staccato"]) {
      engine.playStep(["C4"], 0.2, null, "melody-note", { staccato: key === "staccato", legato: key === "legato" });
    }
    assert.equal(calls[0][4].legatoGroup, "melody");
    assert.equal(calls[0][4].releaseSec, undefined);
    assert.ok(calls[1][4].releaseSec > 0 && calls[1][4].releaseSec < 0.1);
    assert.equal(calls[1][4].legatoGroup, undefined);
  });

  t.test("Vorspiel, Fehlervergleich, Nur-Hören und Abbruch mit virtueller Audiozeit", async ctx => {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    sb.prepareAudioNonBlocking = () => {};
    state.currentView = "exercise";
    const engine = getLex("audioEngine");
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    for (const mode of modes) for (let level = 1; level <= 5; level++) {
      sb.applyFullExerciseConfigToState({ mode, level });
      sb.generateExercise();
      const ex = state.currentExercise;
      spy.reset();
      await sb.playSequence();
      const events = sb.phraseEvents(ex);
      const calls = spy.calls.filter(c => c.name === "playStep");
      assert.equal(calls.length, events.length);
      calls.forEach(({ args }, i) => {
        assert.equal(sb.noteToMidi(args[0][0]), events[i].midi);
        assert.equal(args[1], events[i].duration / 1000);
        assert.equal(args[4].velocity, events[i].velocity);
        assert.equal(Math.round((args[4].atTime - calls[0].args[4].atTime) * 1000), Math.round(events[i].time));
      });
      sb.stopPlayback();
      const wrong = ex.choices.find(k => k !== ex.reviewKey);
      sb.handleAnswer(wrong, null);
      for (const side of ["chosen", "target"]) {
        spy.reset();
        sb.playWrongAnswerCompareSide(side);
        assert.equal(spy.calls.filter(c => c.name === "playStep").length, events.length);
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
    }
  });

  t.test("Fehlerhören & Merkmale: Antwort-Grid nutzt volle Kachelbreite ohne grid-intervals oder Spezialmodus-Reste", ctx => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const grid = dom.el("degreeButtonsGrid");
    grid.classList.add("degrees-grid", "cadence-dict-grid", "voice-listening-grid", "tv-dict-grid", "entry-grid");
    state.currentView = "exercise";

    for (const mode of modes) {
      for (let level = 1; level <= 5; level++) {
        sb.applyFullExerciseConfigToState({ mode, level });
        sb.generateExercise();
        sb.renderExerciseChoiceButtonsGrid(state.currentExercise, grid);
        assert.ok(grid.classList.contains("degrees-grid"), `${mode} L${level} behält degrees-grid`);
        assert.ok(grid.classList.contains("grid-notation-symbols"), `${mode} L${level} setzt grid-notation-symbols`);
        assert.ok(grid.classList.contains("grid-theory"), `${mode} L${level} setzt grid-theory`);
        assert.equal(grid.classList.contains("grid-intervals"), false, `${mode} L${level} ohne grid-intervals`);
        assert.equal(grid.classList.contains("cadence-dict-grid"), false);
        assert.equal(grid.classList.contains("voice-listening-grid"), false);
        assert.equal(grid.classList.contains("tv-dict-grid"), false);
        assert.equal(grid.classList.contains("entry-grid"), false);
      }
    }
  });
};
