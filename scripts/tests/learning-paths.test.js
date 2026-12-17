// Prüfungsvorbereitende Pfade ab B10
"use strict";

module.exports = t => {
  const { assert, sb } = t;
  t.suite("learning-paths");
  const steps = id => Array.from(sb.getLearningPathSteps(sb.getLearningPathById(id)), e => e.step);
  const levels = (id, mode) => steps(id).filter(s => s.mode === mode).map(s => s.level);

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
    for (const s of steps(path.id).filter(s => s.kind === "practice")) {
      const key = sb.getLearningPathStepKey(s);
      if (additions.includes(s.mode) || s.level === 11 || (s.mode === "rhythm-dictation" && s.level === 5)) pending.push(key);
      else profile.levelStats[key] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    }
    const progress = sb.getLearningPathProgress(path);
    assert.equal(progress.total - progress.done, 5);
    assert.equal(sb.getLearningPathStepKey(progress.next.step), pending[0]);
    for (const key of pending) profile.levelStats[key] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    assert.equal(sb.getLearningPathProgress(path).complete, true);
  });
};
