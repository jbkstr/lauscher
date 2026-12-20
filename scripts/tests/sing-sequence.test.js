/** Synthetische Tonhöhenverläufe für die DOM-freie Phrasenauswertung. */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("sing");
  const test = (name, fn) => t.test(name, { tier: "fast" }, fn);

  function frames(segments) {
    const result = [];
    for (const { midi, ms = 600, vibrato = 0, hz = 5.5, from } of segments) {
      const count = Math.round(ms / 25);
      for (let i = 0; i < count; i++) {
        const voiced = midi !== null;
        const pitch = from === undefined ? midi : from + (midi - from) * i / count;
        result.push({
          t: result.length * 25, voiced,
          midi: voiced ? pitch + vibrato * Math.sin(2 * Math.PI * hz * i * 0.025) : null
        });
      }
    }
    return result;
  }

  const phrase = (midis, ms = 600) => midis.map(midi => ({ midi, ms }));
  const evaluate = (targets, segments, options) => sb.evaluateSungSequence(frames(segments), targets, options);
  const statuses = r => Array.from(r.notes, n => n.status);

  test("Tonfolge: saubere Dur- und Mollphrasen mit 3, 4 und 5 Tönen", () => {
    for (const targets of [[60, 62, 64], [60, 63, 67, 65], [69, 72, 71, 76, 69]]) {
      const r = evaluate(targets, phrase(targets));
      assert.equal(r.status, "hit");
      assert.equal(r.octaveShift, 0);
      assert.equal(r.hitCount, targets.length);
      assert.equal(r.matchedCount, targets.length);
      assert.equal(r.totalTargets, targets.length);
      assert.equal(r.extraRuns.length, 0);
      r.notes.forEach((note, i) => {
        assert.equal(note.index, i);
        assert.equal(note.runIndex, i);
        assert.equal(note.targetMidi, targets[i]);
        assert.equal(note.shiftedTargetMidi, targets[i]);
        assert.equal(note.sungMidi, targets[i]);
        assert.equal(note.deviation, 0);
        assert.equal(note.status, "hit");
        assert.equal(note.direction, "center");
      });
    }
  });

  test("Tonfolge: gemeinsame Oktavlage bis zu zwei Oktaven", () => {
    const targets = [60, 64, 67];
    for (const shift of [-24, -12, 12, 24]) {
      const r = evaluate(targets, phrase(targets.map(m => m + shift)));
      assert.equal(r.status, "hit");
      assert.equal(r.octaveShift, shift);
      assert.ok(r.notes.every(n => n.shiftedTargetMidi === n.targetMidi + shift));
    }
  });

  test("Tonfolge: Oktavsprung mitten in der Phrase bleibt Fehler", () => {
    const r = evaluate([60, 64, 67], phrase([60, 52, 55]));
    assert.equal(r.status, "partial");
    assert.ok(r.hitCount < 3);
    assert.ok(r.notes.some(n => n.status === "missing" || n.status === "miss"));
    assert.ok(r.notes.every(n => n.shiftedTargetMidi === n.targetMidi + r.octaveShift));
  });

  test("Tonfolge: Vibrato erzeugt pro Ziel einen stabilen Run", () => {
    const targets = [60, 62, 64];
    const r = evaluate(targets, targets.map(midi => ({ midi, vibrato: 0.4 })));
    assert.equal(r.status, "hit");
    assert.equal(r.runs.length, 3);
    assert.ok(r.notes.every(n => n.direction === "center"));
  });

  test("Tonfolge: Anschleifen von unten vor jedem Zielton", () => {
    const targets = [60, 64, 67];
    const r = evaluate(targets, targets.flatMap(midi => [
      { midi, from: midi - 2, ms: 120 }, { midi }
    ]));
    assert.equal(r.status, "hit");
    assert.equal(r.runs.length, 3);
  });

  test("Tonfolge: Atemloch zusammenführen, Wiederholungen optional erhalten", () => {
    const segments = [{ midi: 60 }, { midi: 64, ms: 350 }, { midi: null, ms: 300 },
      { midi: 64.2, ms: 450 }, { midi: 67 }];
    const r = evaluate([60, 64, 67], segments);
    assert.equal(r.status, "hit");
    assert.equal(r.runs.length, 3);
    assert.equal(r.runs[1].durationMs, 800);
    assert.equal(r.runs[1].endT - r.runs[1].startT + 25, 1100);
    assert.ok(Math.abs(r.runs[1].median - (64 * 350 + 64.2 * 450) / 800) < 1e-9);
    const repeated = evaluate([60, 64, 64, 67], segments, { allowImmediateRepeats: true });
    assert.equal(repeated.status, "hit");
    assert.equal(repeated.runs.length, 4);
  });

  test("Tonfolge: ausgelassener Mittelton verschiebt Folgetöne nicht", () => {
    const r = evaluate([60, 62, 64], phrase([60, 64]));
    assert.equal(r.status, "partial");
    assert.deepEqual(statuses(r), ["hit", "missing", "hit"]);
    assert.equal(r.notes[1].runIndex, null);
    assert.equal(r.notes[2].runIndex, 1);
    assert.equal(r.matchedCount, 2);
  });

  test("Tonfolge: kurzer Durchgangston zählt als Übergang", () => {
    const r = evaluate([60, 64, 67], [{ midi: 60 }, { midi: 62, ms: 230 }, { midi: 64 }, { midi: 67 }]);
    assert.equal(r.status, "hit");
    assert.equal(r.hitCount, 3);
    assert.equal(r.extraRuns.length, 1);
    assert.equal(r.extraRuns[0].runIndex, 1);
    assert.equal(r.extraRuns[0].median, 62);
    assert.equal(r.extraRuns[0].isTransition, true);
    assert.equal(r.majorExtraCount, 0);
  });

  test("Tonfolge: gehaltener Zusatzton verhindert Gesamttreffer", () => {
    const r = evaluate([60, 64, 67], [{ midi: 55, ms: 700 }, ...phrase([60, 64, 67])]);
    assert.equal(r.status, "partial");
    assert.equal(r.hitCount, 3);
    assert.equal(r.majorExtraCount, 1);
    assert.equal(r.extraRuns[0].runIndex, 0);
    assert.equal(r.extraRuns[0].isTransition, false);
  });

  test("Tonfolge: falscher Mittelton mit Richtung und Fast-Treffer", () => {
    for (const [midi, direction] of [[63, "low"], [65.1, "high"]]) {
      const r = evaluate([60, 64, 67], phrase([60, midi, 67]));
      assert.equal(r.status, "partial");
      assert.deepEqual(statuses(r), ["hit", "miss", "hit"]);
      assert.equal(r.notes[1].direction, direction);
      assert.equal(r.notes[1].nearMiss, true);
      assert.ok(Math.abs(r.notes[1].deviation - (midi - 64)) < 1e-9);
    }
  });

  test("Tonfolge: Stille, kurze Fragmente und Rausch-Spikes", () => {
    for (const segments of [
      [], [{ midi: null, ms: 1500 }], [{ midi: 60, ms: 200 }],
      phrase([45, 80, 53, 74, 62], 25)
    ]) {
      const r = evaluate([60, 64, 67], segments);
      assert.equal(r.status, "none");
      assert.equal(r.hitCount, 0);
      assert.equal(r.octaveShift, 0);
      assert.equal(r.matchedCount, 0);
      assert.equal(r.runs.length, 0);
      assert.equal(r.extraRuns.length, 0);
      assert.deepEqual(statuses(r), ["missing", "missing", "missing"]);
      assert.ok(r.notes.every(n => n.sungMidi === null && n.deviation === null &&
        n.direction === null && !n.nearMiss && n.durationMs === 0 && n.runIndex === null));
    }
    const empty = evaluate([], phrase([60, 64]));
    assert.equal(empty.status, "none");
    assert.equal(empty.totalTargets, 0);
    assert.equal(empty.runs.length, 0);
    assert.equal(empty.notes.length, 0);
  });

  test("Tonfolge: Eintonsegmentierung und Oktavfaltung bleiben unverändert", () => {
    const cfg = getLex("SING_MATCH_CONFIG");
    const input = frames([{ midi: 55, ms: 900 }]);
    const runs = sb.findSungPitchRuns(input, cfg);
    assert.equal(runs.length, 1);
    assert.deepEqual({ ...runs[0] }, { startT: 150, endT: 875, durationMs: 750, median: 55 });
    const result = sb.evaluateSungPitch(input, 67, cfg);
    assert.equal(result.status, "hit");
    assert.equal(result.deviation, -0);
    assert.equal(result.direction, "center");
    assert.equal(result.durationMs, 750);
    assert.equal(sb.evaluateSungPitch(frames([{ midi: 67, ms: 300 }]), 67, cfg).status, "none");
  });

  test("Tonfolge: spärliche gleich hohe Spikes sind auch über längere Zeit kein Ton", () => {
    const spikes = Array.from({ length: 10 }, () => [
      { midi: 60, ms: 25 }, { midi: null, ms: 100 }
    ]).flat();
    assert.equal(evaluate([60], spikes).status, "none");
    const interrupted = evaluate([60], [
      { midi: 60, ms: 125 }, { midi: null, ms: 50 }, { midi: 60, ms: 125 }
    ]);
    assert.equal(interrupted.status, "hit");
    assert.equal(interrupted.runs.length, 1);
    assert.equal(interrupted.runs[0].durationMs, 300);
  });

  test("Tonfolge: Anschleifmedian auch bei kurzen gültigen Zielnoten", () => {
    const r = evaluate([60], [{ midi: 60.5, ms: 125 }, { midi: 60, ms: 100 }]);
    assert.equal(r.status, "hit");
    assert.equal(r.notes[0].direction, "center");
    assert.equal(r.notes[0].sungMidi, 60);
    assert.equal(r.runs[0].durationMs, 225);
    assert.equal(r.runs[0].isTransition, true);
    assert.equal(evaluate([60], [{ midi: 60, ms: 200 }]).status, "none");
    assert.equal(evaluate([60], [{ midi: 60, ms: 275 }]).runs[0].isTransition, false);
  });

  test("Tonfolge: Atemloch- und Zusammenführungsgrenzen", () => {
    const segments = gap => [{ midi: 64 }, { midi: null, ms: gap }, { midi: 64.65 }];
    const merged = evaluate([64], segments(375));
    assert.equal(merged.runs.length, 1);
    assert.equal(merged.runs[0].durationMs, 1200);
    const separated = evaluate([64, 65], segments(400));
    assert.equal(separated.runs.length, 2);
    assert.equal(separated.status, "hit");
    const distinct = evaluate([64, 65], [{ midi: 64 }, { midi: 64.7 }]);
    assert.equal(distinct.runs.length, 2);
    assert.equal(distinct.status, "hit");
  });

  test("Tonfolge: exakte Toleranzgrenzen und knapp außerhalb", () => {
    for (const sign of [-1, 1]) {
      const direction = sign < 0 ? "low" : "high";
      const atClose = evaluate([64], phrase([64 + sign * 0.3])).notes[0];
      assert.equal(atClose.direction, "center");
      const atHit = evaluate([64], phrase([64 + sign * 0.65])).notes[0];
      assert.equal(atHit.status, "hit");
      assert.equal(atHit.direction, direction);
      const beyondHit = evaluate([64], phrase([64 + sign * 0.65001])).notes[0];
      assert.equal(beyondHit.status, "miss");
      assert.equal(beyondHit.nearMiss, true);
      assert.equal(evaluate([64], phrase([64 + sign * 1.6])).notes[0].nearMiss, true);
      assert.equal(evaluate([64], phrase([64 + sign * 1.60001])).notes[0].nearMiss, false);
      assert.equal(evaluate([64], phrase([64 + sign * 3.5])).notes[0].status, "miss");
      assert.equal(evaluate([64], phrase([64 + sign * 3.50001])).notes[0].status, "missing");
    }
  });

  test("Tonfolge: legitime Oktavsprünge bleiben bei gemeinsamer Verschiebung erhalten", () => {
    const targets = [60, 72, 67, 55];
    const r = evaluate(targets, phrase([48, 60, 55, 43]));
    assert.equal(r.status, "hit");
    assert.equal(r.octaveShift, -12);
    assert.deepEqual(Array.from(r.notes, n => n.runIndex), [0, 1, 2, 3]);
    const wrong = evaluate(targets, phrase([48, 48, 55, 55]));
    assert.notEqual(wrong.status, "hit");
  });

  test("Tonfolge: gleich teure Zuordnungen bevorzugen echte Treffer", () => {
    const r = evaluate([60, 61, 60], phrase([61, 62, 64]));
    assert.equal(r.status, "partial");
    assert.equal(r.hitCount, 1);
    assert.deepEqual(statuses(r), ["missing", "hit", "miss"]);
    assert.deepEqual(Array.from(r.notes, n => n.runIndex), [null, 0, 1]);
    assert.equal(r.extraRuns[0].runIndex, 2);
  });

  test("Tonfolge: gehört, aber kein Ziel getroffen; Oktav-Gleichstand bevorzugt Null", () => {
    const r = evaluate([60, 64], phrase([61, 65]));
    assert.equal(r.status, "miss");
    assert.equal(r.hitCount, 0);
    assert.equal(r.matchedCount, 2);
    const tie = evaluate([60], phrase([48, 60]));
    assert.equal(tie.octaveShift, 0);
    assert.equal(tie.notes[0].runIndex, 1);
    assert.equal(tie.majorExtraCount, 1);
  });
};
