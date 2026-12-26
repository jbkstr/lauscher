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

  t.test("Raumkorrektur: begrenzt, umkehrbar und je Impulsantwort nur einmal berechnet", () => {
    let reads = 0;
    const data = Float32Array.from({ length: 2400 }, (_, i) => .05 * Math.cos(i * 2 * Math.PI * 440 / 48000));
    const ir = { sampleRate: 48000, length: data.length, getChannelData() { reads++; return data; } };
    const engine = { pianoReverb: { buffer: ir }, instrumentReverbMix: { voice: 0, brass: 1 } };
    assert.equal(sb.intervalRoomDb(engine, "voice", [60, 69]), 0);
    assert.equal(sb.intervalRoomDb(engine, "brass", [60, 69]), 0);
    assert.equal(reads, 0);
    engine.instrumentReverbMix.voice = .4;
    assert.equal(sb.intervalRoomDb(engine, "voice", [60, 69]), 1.6);
    assert.equal(sb.intervalRoomDb(engine, "voice", [69, 60]), -1.6);
    assert.equal(reads, 4);
    engine.pianoReverb.buffer = { ...ir };
    assert.equal(sb.intervalRoomDb(engine, "voice", [60, 69]), 1.6);
    assert.equal(reads, 8);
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

  t.test("Kadenzen und Tonleitern ziehen zum Ziel, der Puls driftet nicht", () => {
    for (const kind of ["cadence", "scale", "arpeggio"]) {
      const { engine, calls } = capture("piano");
      const count = kind === "cadence" ? 4 : 8;
      for (let i = 0; i < count; i++) {
        const opts = { atTime: 2 + i * .4, phrase: sb.sequencePhrasing(kind, i, count) };
        engine.playStep(["C4", "E4", "G4"], .42, null, "cadence", opts);
      }
      assert.equal(calls[0].at, 2);
      assert.ok(calls.at(-2).at < 2 + (count - 2) * .4);
      assert.ok(calls.at(-1).at > 2 + (count - 1) * .4);
      assert.ok(calls.every(({ at }, i) => Math.abs(at - (2 + i * .4)) < .05));
      assert.ok(calls.at(-2).points[0][0] > calls.at(-1).points[0][0]);
      const first = calls[0].env.random();
      assert.equal(first, sb.phraseRandom(0, "piano")());
      assert.notEqual(first, calls[1].env.random());
    }
  });

  t.test("Melodiediktat: feste Einsätze, leichtere Achtel und begrenzte Akzente bei hoher Velocity", () => {
    const { engine, calls } = capture("strings");
    for (const velocity of [.7, 1]) {
      for (let i = 0; i < 4; i++) {
        engine.playStep(["D4"], .35, null, "melody-note", {
          atTime: 2 + i * .34, velocity, phrase: sb.sequencePhrasing("melody", i, 4, i / 2)
        });
      }
    }
    calls.forEach(({ at, env }, i) => {
      assert.equal(at, 2 + (i % 4) * .34);
      assert.equal(env.dynamic, .64);
    });
    assert.ok(calls[1].dur < calls[0].dur);
    const peak = i => Math.max(...calls[i].points.map(([value]) => value));
    assert.ok(peak(6) < peak(2));
    assert.ok(peak(6) < 1.1);
  });

  t.test("Notierter Satz behält Stimmen, Dauer und Einsatz, Vergleichsklänge behalten ihre Vorgaben", () => {
    const { engine, calls } = capture("strings");
    const notes = ["D4", "F4"];
    const opts = { atTime: 2, velocity: .98, exactVoices: true, phrase: { kind: "score" } };
    engine.playStep(notes, .73, null, "melody-note", opts);
    assert.deepEqual([...calls[0].notes], notes);
    assert.equal(calls[0].at, 2);
    assert.equal(calls[0].dur, .73);
    assert.equal(calls[0].env.dynamic, .98);
    assert.equal(calls[0].env.humanize, false);
    assert.equal(calls[0].env.attackSec, undefined);
    for (const [mode, settings] of [
      ["success-echo", {}], ["encore", {}], ["melody-note", { velocity: .97 }],
      ["interval", { velocity: .2 }], ["cadence", { releaseSec: .2 }],
      ["interval", { phrase: false }], ["melody-note", { ...opts, staccato: true }]
    ]) {
      engine.playStep(notes, .73, null, mode, settings);
      assert.equal(calls.at(-1).points, undefined);
    }
  });
};
