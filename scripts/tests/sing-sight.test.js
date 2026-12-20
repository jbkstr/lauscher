/** Blattsingen – Tonvorrat, Notenbild, Wiedergabe und Fortschritt. */
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("sing");
  t.test("Blattsingen: alle Tonarten, Lagen und Rückfallfolgen", () => {
    const levels = getLex("SING_SIGHT_LEVELS");
    for (const [voice, [lo, hi]] of Object.entries(getLex("SING_MATCH_VOICE_SPANS"))) {
      for (const [level, cfg] of Object.entries(levels)) {
        for (const key of cfg.keys) {
          const ex = sb.buildSingSightPhrase(+level, key, cfg.fallback, voice);
          const scale = key === key.toLowerCase() ? [0, 2, 3, 5, 7] : [0, 2, 4, 5, 7];
          const targets = ex.singTask.targetMidis;
          assert.equal(targets.length, cfg.noteCount);
          assert.deepEqual(Array.from(targets, n => n - ex.rootMidi), Array.from(cfg.fallback, i => scale[i]));
          assert.ok(targets.every(n => n >= lo && n <= hi));
          assert.equal(sb.singSightStaff(ex).match(/notation-note-group/g).length, targets.length);
          const plan = sb.getSingMatchPromptPlan(ex);
          assert.equal(plan.events.length, 1);
          assert.equal(plan.events[0].notes[0], sb.midiToNote(targets[0]));
        }
      }
    }
  });

  t.test("Blattsingen: Stufen, Startton, Tutorial und Hausaufgaben", ctx => {
    const state = ctx.resetAppState();
    const mode = "sing-sight";
    state.setMode(mode);
    assert.ok(sb.isSingMatchMode(mode));
    assert.ok(!sb.isNotationStaffMode(mode));
    assert.equal(sb.getTutorialGroupId({ type: mode }), mode);
    assert.equal(sb.getTutorialRecipe(mode).buildCuratedExample().singTask.promptKind, "start-note");
    for (const level of [1, 2, 3, 4, 5]) {
      state.setSingMatchLevel(mode, level);
      const decoded = sb.parseHomeworkHash(sb.encodeHomeworkHash({ mode, level }));
      assert.equal(decoded.mode, mode);
      assert.equal(decoded.level, level);
      for (let i = 0; i < 10; i++) {
        const ex = sb.generateSingSightExercise();
        assert.equal(ex.sightNotes.length, [0, 3, 5, 6, 6, 6][level]);
        const steps = ex.sightNotes.map(n => n.staffStep);
        const ds = steps.slice(1).map((n, idx) => Math.abs(n - steps[idx]));
        assert.ok(ds.every(d => d >= 1 && d <= Math.max(1, level - 2)));
        assert.equal(ds.some(d => d > 1), level >= 4);
        assert.equal(sb.getSingMatchPromptPlan(ex).events.length, 1);
      }
    }
  });

  t.test("Blattsingen: Startton, Hilfe und anschließender Treffer", ctx => {
    const state = ctx.resetAppState();
    state.setMode("sing-sight");
    state.setSingMatchLevel("sing-sight", 5);
    state.settings.singMatchAutoNext = false;
    sb.generateExercise();
    const ex = state.currentExercise;
    const sm = getLex("_singMatch");
    const targets = ex.singTask.targetMidis;
    assert.equal(sb.getSingMatchListenWindowMs(ex), 15700);
    assert.ok(!ex.hadWrongAttempt);
    sb.playSingMatchTargetReveal();
    assert.ok(ex.hadWrongAttempt);
    assert.ok(!ex.isSolved);
    sm.phase = "listen";
    sm.ex = ex;
    sm.listenStartAt = 1000;
    sm.frames = Array.from(targets).flatMap((midi, i) =>
      Array.from({ length: 24 }, (_, j) => ({ midi: midi - 12, voiced: true, t: 1000 + 600 * i + 25 * j })));
    sb.handleSingMatchPadTap();
    assert.equal(sm.result.status, "hit");
    assert.ok(ex.isSolved && ex.hadWrongAttempt);
  });

  t.test("Blattsingen: fehlendes F in F-Dur verschiebt keine Folgetöne", () => {
    const ex = sb.buildSingSightPhrase(4, "F", [2, 1, 0, 2, 3, 2], "mixed");
    const targets = ex.singTask.targetMidis;
    assert.deepEqual(Array.from(targets), [69, 67, 65, 69, 70, 69]);
    const frames = Array.from(targets).filter((_, i) => i !== 2).flatMap((midi, i) =>
      Array.from({ length: 24 }, (_, j) => ({ midi, voiced: true, t: 600 * i + 25 * j })));
    const result = sb.evaluateSungSequence(frames, targets);
    assert.equal(result.status, "partial");
    assert.deepEqual(Array.from(result.notes, n => n.status), ["hit", "hit", "missing", "hit", "hit", "hit"]);
  });
};
