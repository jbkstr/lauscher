/** Bestandstests für intonation (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("intonation");
  runTest("Intonations-Trainer (intonation): Generator, reine Verhältnisse & Cent-Abweichung über alle 5 Stufen", () => {
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.intonationDifficulty;
    const prevEx = appState.currentExercise;
    const cents = (a, b) => 1200 * Math.log2(a / b);
    try {
      for (let lvl = 1; lvl <= 5; lvl++) {
        appState.setIntonationLevel(lvl);
        const cfg = getLex("INTONATION_LEVELS")[lvl];
        const seen = new Set();
        for (let run = 0; run < 40; run++) {
          sb.generateExercise();
          const ex = appState.currentExercise;
          assert.equal(ex.type, "intonation");
          assert.equal(ex.level, lvl);
          assert.deepEqual([...ex.choices], ["flat", "in", "sharp"]);
          assert.ok(ex.choices.includes(ex.targetItem.key), "Zielantwort im Pool");
          assert.equal(ex.reviewKey, ex.targetItem.key);
          seen.add(ex.targetItem.key);
          // Abweichung passt zur Antwort und zur Stufe
          const dev = cents(ex.targetHz, ex.inTuneHz);
          assert.ok(Math.abs(dev - ex.cents) < 0.01, "Zielton weicht genau um ex.cents ab");
          if (ex.targetItem.key === "in") assert.equal(ex.cents, 0);
          else {
            assert.ok(Math.abs(ex.cents) >= cfg.cents[0] && Math.abs(ex.cents) <= cfg.cents[1], `Stufe ${lvl}: ${ex.cents} ct außerhalb ${cfg.cents}`);
            assert.equal(Math.sign(ex.cents), ex.targetItem.key === "sharp" ? 1 : -1);
          }
          // Bezug: reine Quinte über dem Grundton, Akkord ab Stufe 5 mit reiner Terz
          const root = ex.refFreqs[0];
          assert.ok(ex.refFreqs.some(f => Math.abs(cents(f, root) - 701.955) < 0.01), "reine Quinte im Bezug");
          assert.equal(ex.refFreqs.length, cfg.ref === "chord" ? 4 : 3);
          if (cfg.ref === "chord") {
            const third = ex.tonality === "minor" ? 315.641 : 386.314;
            assert.ok(ex.refFreqs.some(f => Math.abs(cents(f, root) - third) < 0.01), "reine Terz im Akkord");
          }
          // Sauberer Zielton liegt eine Oktave über dem Bezug im reinen Verhältnis
          const justCents = { P1: 0, m3: 315.641, M3: 386.314, P4: 498.045, P5: 701.955, m6: 813.686, M6: 884.359, P8: 1200 };
          assert.ok(Math.abs(cents(ex.inTuneHz, root * 2) - justCents[ex.intervalKey]) < 0.01, `rein gestimmtes ${ex.intervalKey}`);
          assert.ok(root >= 105 && root <= 210, "Bezugs-Grundton zwischen A2 und G♯3");
          assert.ok(ex.bars.length === 2 && ex.targetIndex === 1);
          assert.ok(sb.getChoiceItem("intonation", ex.targetItem.key)?.short, "Antwort-Kachel hat Beschriftung");
        }
        assert.equal(seen.size, 3, `Stufe ${lvl}: alle drei Antworten kommen vor`);
      }
      assert.equal(sb.getPracticeNodeKeyFromSettings(appState.settings), sb.getExerciseProgressNodeKey({ dataset: { launchInton: "5" } }));
      appState.setIntonationLevel(99);
      assert.equal(appState.settings.intonationDifficulty, 5);
    } finally {
      appState.settings.mode = prevMode;
      appState.settings.intonationDifficulty = prevLvl;
      appState.currentExercise = prevEx;
    }
  });
};
