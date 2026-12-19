// Prüfungsvorbereitende Pfade ab B10
"use strict";

module.exports = t => {
  const { assert, sb } = t;
  t.suite("learning-paths");
  const steps = id => Array.from(sb.getLearningPathSteps(sb.getLearningPathById(id)), e => e.step);
  const levels = (id, mode) => steps(id).filter(s => s.mode === mode).map(s => s.level);

  const practice = (mode, level, extra = {}) => ({ kind: "practice", mode, level, ...extra });
  const activePath = (...stages) => {
    const path = { id: "test-path", stages: stages.map(steps => ({ steps })) };
    sb.getActiveLearningPath = () => path;
    return path;
  };

  t.test("Tagesrunde: offene Pflichtschritte vor Vertiefungen, Schlüssel und Optionen stimmen", ctx => {
    const state = ctx.resetAppState();
    const required = practice("interval-melodic", 2, { options: { intervalMelodicThenHarmonic: true } });
    const optional = practice("chord-arp-up", 1, { optional: true });
    activePath([optional, required, practice("cadence", 2, { options: { cadencePos: "random" } })]);
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    state.settings.intervalMelodicThenHarmonic = false;
    const candidates = sb.getActiveLearningPathDailyCandidates();
    assert.deepEqual(Array.from(candidates.open, b => b.nodeKey), [sb.getLearningPathStepKey(required), sb.getLearningPathStepKey(optional)]);
    const impulse = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "impulse");
    assert.equal(impulse.nodeKey, sb.getLearningPathStepKey(required));
    assert.equal(impulse.pathId, "test-path");
    const before = sb.snapshotDailyRoundSettings();
    sb.applyDailyRoundBlockSettings(impulse);
    assert.equal(state.settings.intervalMelodicThenHarmonic, true);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), impulse.nodeKey);
    sb.restoreDailyRoundSettings({ prevSettings: before });
    assert.deepEqual(sb.snapshotDailyRoundSettings(), before);
  });

  t.test("Tagesrunde: aktiver Katalogpfad liefert passenden Impuls", ctx => {
    const state = ctx.resetAppState();
    state.profile.learningPath = { activeId: "choir-fit", startedDay: sb.getLevelStatsDay() };
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    const path = sb.getActiveLearningPath();
    const block = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "impulse");
    assert.equal(block.pathId, path.id);
    assert.equal(block.nodeKey, sb.getLearningPathStepKey(path.stages[0].steps[0]));
  });

  t.test("Tagesrunde: passende Pfad-Verwechslung und Review-Gewichte werden bevorzugt", ctx => {
    const state = ctx.resetAppState();
    const day = sb.getReviewWeightDay();
    activePath([practice("interval-melodic", 5), practice("chord-arp-up", 2)]);
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    state.profile.reviewConfusions = {
      "interval-melodic": { "M6>m6": [2, day] },
      "interval-harmonic": { "M6>m6": [5, day] }
    };
    let polish = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "polish");
    assert.equal(polish.nodeKey, "interval-melodic:5");
    assert.deepEqual([...polish.drill.keys].sort(), ["M6", "m6"]);
    state.profile.reviewConfusions = {};
    state.profile.reviewWeights = { "interval-melodic": { M6: [3, day] }, "interval-harmonic": { M6: [6, day] } };
    state.settings.intervalDifficulty = 5;
    polish = sb.buildDailyRoundPlan().blocks.find(b => b.kind === "polish");
    assert.equal(polish.nodeKey, "interval-melodic:5");
  });

  t.test("Tagesrunde: frühere sichere und schwache Pfad-Knoten haben Vorrang", ctx => {
    const state = ctx.resetAppState();
    const day = sb.getLevelStatsDay();
    activePath([practice("solfege", 1)], [practice("solfege", 2), practice("chord-arp-up", 2)]);
    state.profile.levelStats = {
      "solfege:1": [30, 0xFFFFF, day - 10, 3, 1, 0, day - 3, 0],
      "cadence:1:last": [30, 0xFFFFF, day - 20, 3, 1, 0, day - 13, 0],
      "solfege:2": [6, 3, day, 1, 0, 0, 0, 0],
      "interval-melodic:3": [6, 0, day, 1, 0, 0, 0, 0]
    };
    const blocks = sb.buildDailyRoundPlan().blocks;
    assert.equal(blocks.find(b => b.kind === "refresh").nodeKey, "solfege:1");
    assert.equal(blocks.find(b => b.kind === "polish").nodeKey, "solfege:2");
    assert.equal(blocks.find(b => b.kind === "impulse").nodeKey, "chord-arp-up:2");
    assert.ok(blocks.every(b => b.pathId === "test-path"));
  });

  t.test("Tagesrunde: Rückfall bei nicht kompatibler Etappe oder abgeschlossenem Pfad", ctx => {
    const state = ctx.resetAppState();
    const day = sb.getLevelStatsDay();
    const first = practice("solfege", 1);
    state.profile.levelStats = { "solfege:1": [30, 0xFFFFF, day - 10, 3, 1, 0, day - 3, 0] };
    sb.getActiveLearningPath = () => null;
    const baseline = sb.buildDailyRoundPlan();
    activePath([first], [practice("notation-treble", 1)]);
    assert.deepEqual(sb.buildDailyRoundPlan(), baseline);
    activePath([first]);
    assert.deepEqual(sb.buildDailyRoundPlan(), baseline);
    assert.equal(new Set(baseline.blocks.map(b => b.nodeKey)).size, baseline.blocks.length);
  });

  t.test("Tagesrunde: Entdecker-Grenzen gelten auch für Lernpfad-Kandidaten", ctx => {
    ctx.resetAppState();
    sb.isExplorerModeEnabled = () => true;
    activePath([practice("interval-melodic", 2), practice("interval-melodic", 5), practice("intonation", 1)]);
    const candidates = sb.getActiveLearningPathDailyCandidates();
    assert.deepEqual(Array.from(candidates.open, b => b.nodeKey), ["interval-melodic:2"]);
    for (const block of sb.buildDailyRoundPlan().blocks) {
      assert.ok(sb.isDailyRoundModeAllowed(block.mode));
      assert.ok(sb.getDailyRoundAllowedLevels(block.mode).includes(block.level));
    }
  });

  t.test("D1–D3: passende Intervallmengen, Notenbild und Diktate", () => {
    ["5th", "octave", "tritone"].forEach((range, i) => {
      const id = "theory-ear-" + (i + 1);
      const list = steps(id);
      const exam = list.findIndex(s => s.preset === "interval_range_" + range);
      for (const mode of i ? ["interval-melodic", "interval-melodic-down", "interval-harmonic"] : ["interval-melodic"]) {
        assert.ok(list.slice(0, exam).some(s => s.mode === mode && s.level === 11 + i));
        assert.ok(exam > 0);
      }
      for (const mode of ["notation-scales", "notation-meter"]) assert.deepEqual(levels(id, mode), [i + 1]);
    });
    assert.deepEqual(levels("theory-ear-1", "rhythm-dictation"), [1, 5]);
    assert.deepEqual(levels("theory-ear-2", "rhythm-dictation"), [2, 5, 6, 7]);
    assert.ok(levels("theory-ear-2", "melody").includes("harmonic-minor"));
    assert.deepEqual(levels("theory-ear-3", "melody"), ["long-major", "long-minor"]);
  });

  t.test("Leistungsfach und Hochschule: Hörformate, Prüfungen und Optionen", () => {
    const school = "advanced-music", college = "entrance-ear";
    for (const id of [school, college]) {
      assert.equal(sb.getLearningPathById(id).weeks, id === school ? 10 : 12);
      assert.ok(levels(id, "rhythm-dictation").includes(8));
      assert.deepEqual(levels(id, "melody"), ["long-major", "long-minor"]);
      for (const step of steps(id).filter(s => s.mode === "melody")) {
        const settings = sb.getLearningPathStepSettings(step);
        assert.equal(settings.melodyStyle, "dictation");
        assert.equal(settings.melodyKeyMode, "random");
        assert.equal(settings.melodyOctaveMode, "multi");
      }
    }
    for (const mode of ["interval-melodic", "interval-melodic-down"]) {
      assert.ok(steps(school).some(s => s.mode === mode && s.level === 13 && s.options.intervalMelodicThenHarmonic));
    }
    assert.ok(steps(school).some(s => s.preset === "chords_exam_spectrum"));
    assert.deepEqual(levels(college, "modulation"), [1, 2, 3, 4]);
    for (const mode of ["cadence", "cadence-minor"]) {
      assert.deepEqual(levels(college, mode), [3, 5]);
      assert.ok(steps(college).filter(s => s.mode === mode).every(s => s.options.cadencePos === "random"));
    }
  });

  t.test("Pfadfortschritt: vorhandene Ergebnisse zählen, neue Schritte bleiben separat", ctx => {
    const state = ctx.resetAppState();
    const path = sb.getLearningPathById("theory-ear-1");
    const profile = state.profile;
    profile.levelStats = {};
    profile.examHistory = [{ categoryKey: "interval", levelId: "interval_range_5th", percent: 80 }];
    profile.achievements.stats.knowledgeSeen = ["article:art-functional"];
    const additions = ["notation-meter", "notation-key-id", "notation-scales"];
    const pending = [];
    for (const s of steps(path.id).filter(s => s.kind === "practice" && !s.optional)) {
      const key = sb.getLearningPathStepKey(s);
      if (additions.includes(s.mode) || s.level === 11 || (s.mode === "rhythm-dictation" && s.level === 5)) pending.push(key);
      else profile.levelStats[key] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    }
    const progress = sb.getLearningPathProgress(path);
    assert.equal(progress.total - progress.done, 5);
    assert.equal(sb.getLearningPathStepKey(progress.next.step), pending[0]);
    for (const key of pending) profile.levelStats[key] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    const complete = sb.getLearningPathProgress(path);
    assert.equal(complete.complete, true);
    assert.equal(complete.pct, 100);
    assert.equal(complete.next, null);
    assert.equal(complete.optionalDone, 0);
    assert.equal(complete.optionalTotal, 3);
    const optional = steps(path.id).filter(s => s.optional);
    profile.levelStats[sb.getLearningPathStepKey(optional[0])] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    const withOptional = sb.getLearningPathProgress(path);
    assert.equal(withOptional.optionalDone, 1);
    assert.equal(withOptional.optionalTotal, 3);
    assert.equal(withOptional.done, complete.done);
    assert.equal(withOptional.total, complete.total);
    assert.equal(withOptional.pct, 100);
    assert.equal(withOptional.complete, true);
  });

  t.test("Optionale Schritte: Katalog, Start und Kategorie-Schlüssel stimmen überein", ctx => {
    const state = ctx.resetAppState();
    sb.switchView = () => {};
    const expected = {
      "theory-ear-1": ["notation-build-melodic:1", "notation-build-melodic:2"],
      "theory-ear-2": ["notation-build-mixed:3", "notation-build-mixed:4", "notation-chord-build:1", "notation-chord-build:2"],
      "theory-ear-3": ["notation-chord-build:3", "notation-chord-build:4", "notation-build-mixed:6", "notation-build-mixed:7"],
      "advanced-music": [],
      "entrance-ear": ["notation-build-mixed:8", "notation-chord-build:5"]
    };
    for (const [id, keys] of Object.entries(expected)) {
      const optional = steps(id).filter(step => step.optional && step.kind === "practice");
      assert.deepEqual(optional.map(sb.getLearningPathStepKey), keys);
      for (const step of optional) {
        const key = sb.getLearningPathStepKey(step);
        // Kategorie-Start ohne Generalvorzeichen: gleicher Schlüssel wie die Stufen-Zeile.
        state.setNotationLevel(step.mode, step.level, "none");
        const categoryKey = sb.getExerciseProgressNodeKey({
          dataset: { launchNotation: step.mode, notationLvl: String(step.level) }
        });
        assert.equal(sb.getPracticeNodeKeyFromSettings(), categoryKey);
        assert.equal(key, categoryKey);
        state.settings.notationKeyMode = "easy";
        assert.equal(sb.launchLearningPathStep(id, key), true);
        assert.equal(state.settings.mode, step.mode);
        assert.equal(state.settings.notationDifficulty, step.level);
        assert.equal(state.settings.notationKeyMode, "none");
        assert.equal(sb.getPracticeNodeKeyFromSettings(), categoryKey);
      }
    }
  });

  t.test("Kombi-Abschlussprüfungen stehen optional in der letzten Etappe von P1–P5", ctx => {
    const state = ctx.resetAppState();
    const expected = {
      "theory-ear-1": "mixed_d1_final",
      "theory-ear-2": "mixed_d2_final",
      "theory-ear-3": "mixed_d3_final",
      "advanced-music": "mixed_school_final",
      "entrance-ear": "mixed_college_final"
    };
    for (const [id, presetId] of Object.entries(expected)) {
      const path = sb.getLearningPathById(id);
      const entry = sb.getLearningPathSteps(path).find(({ step }) => step.category === "mixed");
      assert.equal(entry.stageIdx, path.stages.length - 1);
      assert.equal(entry.step.preset, presetId);
      assert.equal(entry.step.optional, true);
      assert.equal(sb.getExamPresetById("mixed", presetId).id, presetId);
      const before = sb.getLearningPathProgress(path);
      state.profile.examHistory.push({ categoryKey: "mixed", levelId: presetId, percent: 80 });
      const after = sb.getLearningPathProgress(path);
      assert.equal(after.optionalDone, before.optionalDone + 1);
      assert.equal(after.done, before.done);
      assert.equal(after.total, before.total);
      assert.equal(after.pct, before.pct);
      sb.isExplorerModeEnabled = () => true;
      assert.ok(!sb.getLearningPathProgress(path).entries.some(({ step }) => step.category === "mixed"));
      sb.isExplorerModeEnabled = () => false;
    }
  });

  t.test("Entdecker: unzulässige Vertiefung sperrt den Pfad nicht und zählt nicht", ctx => {
    const state = ctx.resetAppState();
    const optional = steps("theory-ear-1").find(step => step.optional);
    const required = { kind: "practice", mode: "notation-treble", level: 1 };
    const path = { stages: [{ steps: [optional, required] }] };
    state.profile.levelStats[sb.getLearningPathStepKey(optional)] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    sb.isExplorerModeEnabled = () => false;
    assert.equal(sb.getLearningPathProgress(path).optionalDone, 1);
    assert.equal(sb.getLearningPathProgress(path).optionalTotal, 1);
    sb.isExplorerModeEnabled = () => true;
    assert.equal(sb.isLearningPathAvailable(path), true);
    assert.equal(sb.isStepAllowedInExplorer(optional), false);
    const progress = sb.getLearningPathProgress(path);
    assert.equal(progress.optionalDone, 0);
    assert.equal(progress.optionalTotal, 0);
    assert.equal(progress.entries.length, 1);
    assert.equal(progress.next.step, required);
    assert.equal(progress.total, 1);
    assert.equal(sb.isLearningPathAvailable({ stages: [{ steps: [{ ...optional, optional: false }] }] }), false);
  });
};
