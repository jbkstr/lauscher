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
          // Bezug: reine Quinte über dem Grundton (kleine Sexte: reine kleine Terz), Akkord ab Stufe 5 mit reiner Terz
          const root = ex.refFreqs[0];
          const [middleCents, refText] = ex.intervalKey === "m6" ? [315.641, "Grundton + kleine Terz"] : [701.955, "Grundton + Quinte"];
          assert.ok(ex.refFreqs.some(f => Math.abs(cents(f, root) - middleCents) < 0.01), `${ex.intervalKey}: Quinte oder kleine Terz im Bezug`);
          if (cfg.ref === "drone") assert.equal(ex.bars[0].short, refText, "Karte nennt den Bordun, der klingt");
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

  runTest("Intonation: Über jedem Bordun ist die Schwebung zu hören, und sauber reibt sich nichts", () => {
    const levels = Object.values(getLex("INTONATION_LEVELS")).filter(cfg => cfg.ref === "drone");
    const isWhole = x => Math.abs(x - Math.round(x)) < 1e-6;
    for (const key of new Set(levels.flatMap(cfg => [...cfg.intervals]))) {
      const { refFreqs, inTuneHz } = sb.buildIntonationFrequencies(48, "drone", "major", key, 0);
      // Schwebungen entstehen an gemeinsamen Teiltönen. Über dem 12. des Grundtons ist der gefilterte Bordun zu leise.
      let partial = 1;
      while (!refFreqs.some(f => isWhole(partial * inTuneHz / f))) partial++;
      const height = partial * inTuneHz / refFreqs[0];
      assert.ok(height < 12.01, `${key}: erster gemeinsamer Teilton erst beim ${height.toFixed(1)}-fachen Grundton`);
      // Kein Halbton zwischen Zielton und Bordunton, auch nicht in einer anderen Oktave
      for (const f of refFreqs) {
        const pc = ((1200 * Math.log2(inTuneHz / f)) % 1200 + 1200) % 1200;
        const dist = Math.min(pc, 1200 - pc);
        assert.ok(dist < 1 || dist > 150, `${key}: reibt sich sauber gestimmt an ${f.toFixed(1)} Hz (${dist.toFixed(0)} Cent)`);
      }
    }
  });
};
