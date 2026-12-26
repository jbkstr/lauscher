/** Klanggesten an der Schnittstelle zum Sampler, unabhängig vom Audio-Gerät. */
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("audio");

  function capture(stem) {
    const engine = getLex("new AudioEngine()");
    const calls = [];
    engine.isInitialized = true;
    engine.rawCtx = {
      currentTime: 1, state: "running",
      createGain() {
        const points = [];
        function point(gain, time) { points.push([gain, time]); }
        return { points, connect() {}, gain: { setValueAtTime: point, exponentialRampToValueAtTime: point } };
      }
    };
    engine.stemLevels = { [stem]: 1 };
    engine[stem] = {
      rawCtx: engine.rawCtx, releaseSec: .65,
      triggerAttackRelease(notes, dur, at, vel, env) {
        calls.push({ notes, dur, at, vel, env, points: env?.outputNode?.points });
      }
    };
    return { engine, calls };
  }

  t.test("Intervall: gleicher Bezugston, gleiche Klangfarbe und wiederholbarer Ausdruck", () => {
    for (const stem of ["piano", "guitar", "strings", "brass", "voice"]) {
      const { engine, calls } = capture(stem);
      for (const target of ["E4", "G3", "E4"]) {
        ["C4", target].forEach((note, i) => engine.playStep([note], .8, null, "interval", {
          ...sb.intervalNoteOptions("C4", target, i, 2 + i), velocity: i ? 1 : .99
        }));
      }
      assert.deepEqual(calls[0].points, calls[2].points);
      assert.deepEqual(calls[1].points, calls[5].points);
      assert.equal(calls[0].at, 2);
      assert.ok(calls[1].at > 3 && calls[1].at < 3.05);
      for (const { env, points, at, dur } of calls) {
        assert.equal(env.dynamic, .64);
        assert.equal(env.humanize, false);
        assert.equal(points[0][1], at);
        assert.equal(points.at(-1)[1], at + dur);
        assert.ok(points.every(([g, time], i) => g > 0 && g < 2 && (!i || points[i - 1][1] < time)));
      }
    }
  });

  t.test("Pegelabgleich: Stereo, Stille und fehlende Samples, pro Aufnahme nur eine Messung", () => {
    let reads = 0;
    function sample(gain) {
      const data = Float32Array.from({ length: 4000 }, (_, i) => gain * Math.sin(i * .3));
      return { buffer: { length: data.length, sampleRate: 8000, numberOfChannels: 2,
        getChannelData() { reads++; return data; } } };
    }
    const quiet = sample(.05), loud = sample(.5);
    const inst = { chooseSample: m => m === 60 ? quiet : loud };
    for (let n = 0; n < 3; n++) {
      const db = sb.intervalLevelDb(inst, [60, 67], 1, false);
      assert.ok(db < -3 && db >= -6);
    }
    assert.equal(reads, 4);
    assert.equal(sb.phraseSampleLevel(sample(0), true), null);
    assert.ok(Number.isFinite(sb.intervalLevelDb({}, [60, 60], 1, true)));
  });

  t.test("Harmonisches Intervall: nahezu gemeinsam, ausgewogen, gemeinsames Ende", () => {
    for (const stem of ["guitar", "strings"]) {
      const { engine, calls } = capture(stem);
      engine.playStep(["G4", "C4"], 1.4, null, "interval-harmonic", { atTime: 2 });
      const [a, b] = calls;
      assert.equal(a.notes[0], "C4");
      assert.ok(b.at > a.at && b.at - a.at <= .013);
      assert.ok(Math.abs(a.at + a.dur - b.at - b.dur) < 1e-8);
      assert.ok(a.vel / b.vel > .85);
      assert.equal(a.env.outputNode, b.env.outputNode);
    }
  });
};
