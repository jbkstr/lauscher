// Der Kreis muss sich im Klang schließen, auch wenn die einzelnen Stimmen aufsteigen.
"use strict";

module.exports = (t) => {
  const { assert, sb } = t;
  t.suite("knowledge");

  t.test("Shepard: Oktavlagen, Pegel und nahtlose Rückkehr zum Ausgangsklang", { tier: "standard" }, () => {
    const frames = kind => Array.from(sb.buildShepardDemo(kind).frames);
    const audible = frame => frame.filter(tone => tone.weight > 0);
    const round = frames("round");
    assert.equal(round.length, 13);
    for (const [i, layer] of ["low", "middle", "high"].entries()) {
      const solo = frames(layer);
      assert.equal(solo.length, round.length);
      solo.forEach(([tone], step) => {
        assert.deepStrictEqual(tone, round[step][i]);
        if (step) assert.ok(Math.abs(tone.hz / solo[step - 1][0].hz - 2 ** (1 / 12)) < 1e-10);
        // 2 ** x kann je nach Umgebung in der letzten Stelle anders runden, daher Verhältnis mit Toleranz.
        if (i) assert.ok(Math.abs(tone.hz / round[step][i - 1].hz - 2) < 1e-10);
      });
    }
    assert.equal(round[0][0].weight, 0);
    assert.equal(round[12][2].weight, 0);
    for (const frame of round) {
      assert.ok(Math.abs(frame.reduce((sum, tone) => sum + tone.weight ** 2, 0) - 1.125) < 1e-10);
    }
    const up = frames("up").map(audible);
    assert.equal(up.length, 37);
    up.forEach((frame, i) => assert.deepStrictEqual(frame, audible(round[i % 12])));
    assert.deepStrictEqual(frames("ends").map(audible), up.filter((_, i) => i === 0 || i === 36));
    assert.deepStrictEqual(frames("down").map(audible), up.reverse());
  });
};
