// Technik-Klänge im Tab: Tonhöhenverlauf einer Stimme (audio.js) und Anschläge samt Spielzeichen (planTabHits in js/tablature.js).
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  const near = (a, b, tolerance, label) => assert.ok(Math.abs(a - b) <= tolerance, `${label}: ${a} statt ${b}`);

  /** Anschläge eines Tabs bei bpm. Rückgabe wie planTabHits, Zeiten in Sekunden */
  function plan(beats, bpm = 60, { instrument = "guitar", letRing = false } = {}) {
    const starts = [];
    let end = 0;
    beats.forEach(beat => {
      starts.push(end);
      end += (beat.dur || 12) / 12 * 60 / bpm;
    });
    return Array.from(sb.planTabHits(beats, starts, end + 0.5, getLex("TAB_INSTRUMENTS")[instrument], letRing));
  }
  const one = (f, tech, more = {}) => ({ notes: [{ s: 3, f }], ...(tech ? { tech } : {}), ...more });

  /** Halbtöne zur Zeit sec, wie audio.js sie zwischen den Punkten zieht */
  function pitchAt(points, sec) {
    const next = points.findIndex(([at]) => at > sec);
    if (next < 0) return points[points.length - 1][1];
    const [a, b] = [points[next - 1], points[next]];
    return a[1] + (b[1] - a[1]) * (sec - a[0]) / (b[0] - a[0]);
  }

  t.suite("tab-techniques");

  t.test("Tonhöhenverlauf: Stufen, letzter Wert bleibt, Unbrauchbares ergibt keinen Verlauf", { tier: "fast" }, () => {
    for (const bad of [null, undefined, [], "x", [[NaN, 1]], [[-1, 2]], [null]]) assert.equal(sb.buildPitchCurve(bad), null, JSON.stringify(bad));
    const curve = sb.buildPitchCurve([[0, 0], [0.5, 0], [0.505, 2]]);
    near(curve.durSec, 0.505, 0.003, "Länge");
    assert.equal(curve.endStep, 2);
    assert.equal(curve.factors[0], 1);
    near(curve.factors[Math.round(0.49 / 0.0025)], 1, 1e-6, "vor dem Sprung");
    near(curve.factors[curve.factors.length - 1], 2 ** (2 / 12), 1e-6, "nach dem Sprung");
    // Ohne Punkt bei 0 beginnt der Verlauf auf dem gegriffenen Ton
    near(sb.buildPitchCurve([[0.1, 12]]).factors[20], 2 ** 0.5, 1e-4, "Mitte");
  });

  t.test("Sample-Ende-Schutz rechnet mit dem Verlauf: höher heißt früher zu Ende", { tier: "fast" }, () => {
    assert.equal(sb.getPitchedDurationSec(3, 1.5, null), 2);
    near(sb.getPitchedDurationSec(3, 1, sb.buildPitchCurve([[0, 12]])), 1.5, 0.004, "eine Oktave höher");
    // 1 s mit Tempo 1, danach doppelt so schnell: 1 + 2/2
    near(sb.getPitchedDurationSec(3, 1, sb.buildPitchCurve([[0, 0], [1, 0], [1.0025, 12]])), 2, 0.01, "Sprung nach 1 s");
    near(sb.getPitchedDurationSec(0.5, 1, sb.buildPitchCurve([[0, 0], [2, 0], [2.0025, 12]])), 0.5, 0.004, "Ende vor dem Sprung");
  });

  t.test("Beide Klangerzeuger legen den Verlauf auf die laufende Stimme, ohne Angabe bleibt alles wie bisher", { tier: "fast" }, () => {
    const curves = [];
    const param = name => ({
      value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {}, cancelScheduledValues() {},
      setValueCurveAtTime: (values, at, dur) => curves.push({ name, values, at, dur })
    });
    const node = () => ({ gain: param("gain"), frequency: param("frequency"), detune: param("detune"), Q: param("Q"), playbackRate: param("playbackRate"), connect() {}, disconnect() {}, start() {}, stop() {} });
    const ctx = { currentTime: 0, createGain: node, createBufferSource: node, createOscillator: node, createBiquadFilter: node };
    const Sampler = getLex("EarLabSampledInstrument");
    const Synth = getLex("EarLabNativeSynth");
    const make = {
      playbackRate: () => new Sampler({ C4: { buffer: { duration: 3 }, trimOffsetSec: 0 } }, node(), { rawCtx: ctx }),
      frequency: () => new Synth(ctx, node(), {})
    };
    for (const [name, build] of Object.entries(make)) {
      const instrument = build();
      instrument.triggerAttackRelease(["C4"], 1, 5, 0.8, null);
      assert.equal(curves.length, 0, `${name}: ohne Verlauf`);
      instrument.triggerAttackRelease(["C4"], 1, 8, 0.8, { pitch: [[0, 0], [0.5, 0], [0.505, 2]] });
      assert.equal(curves.length, 1, name);
      const [{ name: target, values, at }] = curves.splice(0);
      assert.deepEqual([target, at], [name, 8]);
      near(values[values.length - 1] / values[0], 2 ** (2 / 12), 1e-5, name);
      // Der verklungene Ton ist jetzt D4: Schlägt C4 neu an, dämpft das nur C4
      assert.equal(instrument.activeVoices[instrument.activeVoices.length - 1].midi, 62, name);
    }
    // Der Ton endet, bevor das hochgezogene Sample aufgebraucht ist
    const sampler = make.playbackRate();
    sampler.triggerAttackRelease(["C4"], 5, 1, 0.8, { pitch: [[0, 12]] });
    assert.ok(sampler.activeVoices[0].fadeOutEnd < 1 + 1.5, `endet bei ${sampler.activeVoices[0].fadeOutEnd}`);
  });

  t.test("Hammer-on, Pull-off und Slide: ein Anschlag, Zielton genau auf dem Schlag", { tier: "fast" }, () => {
    for (const [from, tech, to] of [[5, "h", 7], [7, "p", 5], [5, "/", 7], [7, "\\", 5], [3, "/", 9]]) {
      const hits = plan([one(from, tech), one(to)]);
      const label = `${from}${tech}${to}`;
      assert.equal(hits.length, 1, label);
      const [{ midis, atSec, durSec, env }] = hits;
      assert.deepEqual([[...midis], atSec, durSec], [[55 + from], 0, 2.5], label);
      const d = to - from;
      near(pitchAt(env.pitch, 0.5), 0, 1e-9, `${label} vorher`);
      near(pitchAt(env.pitch, 1.006), d, 1e-9, `${label} danach`);
      if ("hp".includes(tech)) near(pitchAt(env.pitch, 0.999), 0, 1e-9, `${label} erst auf dem Schlag`);
      else {
        near(pitchAt(env.pitch, 1), d, 1e-9, `${label} Ankunft`);
        near(pitchAt(env.pitch, 1 - 0.055 * Math.abs(d) * 0.4), d - Math.sign(d) * (Math.abs(d) > 2 ? 3 : 1), 1.01, `${label} Stufen`);
      }
    }
    // Ketten: 5h7p5 bleibt ein Anschlag, danach wird normal angeschlagen
    const chain = plan([one(5, "h"), one(7, "p"), one(5), one(8)]);
    assert.deepEqual(chain.map(({ beat, durSec }) => [beat, durSec]), [[0, 3], [3, 1.5]]);
    assert.deepEqual([0.5, 1.5, 2.5].map(sec => pitchAt(chain[0].env.pitch, sec)), [0, 2, 0]);
    // Sehr schnelle Schläge: Der Slide beginnt nie vor dem Anschlag
    const [fast] = plan([one(3, "/"), one(9)], 600);
    assert.ok(fast.env.pitch.every(([sec], i, all) => sec >= 0 && (!i || sec >= all[i - 1][0])), JSON.stringify(fast.env.pitch));
  });

  t.test("Ohne gemeinsame Saite gibt es keine Bindung, die übrigen Töne des Schlags klingen neu", { tier: "fast" }, () => {
    assert.equal(plan([one(5, "h"), { notes: [{ s: 4, f: 7 }] }]).length, 2);
    assert.equal(plan([one(5, "h"), one("x")])[0].env.pitch, undefined);
    assert.equal(plan([one(5, "h")]).length, 1);
    const hits = plan([one(5, "h"), { notes: [{ s: 3, f: 7 }, { s: 4, f: 5 }] }]);
    assert.deepEqual(hits.map(({ beat, midis }) => [beat, [...midis]]), [[0, [60]], [1, [64]]]);
  });

  t.test("Bending, Release, Vibrato und Triller: Höhe und Zeiten wie in der freigegebenen Hörprobe", { tier: "fast" }, () => {
    const pitchOf = (beats, bpm) => plan(beats, bpm)[0].env.pitch;
    for (const [amount, semitones] of [["½", 1], ["full", 2], [undefined, 1]]) {
      const bend = pitchOf([one(7, "b", { amount })]);
      assert.deepEqual([pitchAt(bend, 0.07), pitchAt(bend, 0.33)], [0, semitones], String(amount));
      near(pitchAt(bend, 0.195), semitones / 2, 0.01, "Mitte");
    }
    const release = pitchOf([one(7, "br", { amount: "full" }), one(7)]);
    assert.deepEqual([0.07, 0.5, 1.01].map(sec => pitchAt(release, sec)), [0, 2, 0]);
    assert.equal(plan([one(7, "br", { amount: "full" }), one(7)]).length, 1);
    const short = pitchOf([one(7, "br", { amount: "full" }), one(7)], 240);
    assert.ok(short.every(([sec], i, all) => !i || sec >= all[i - 1][0]) && Math.max(...short.map(([, v]) => v)) === 2, "kurzer Schlag");
    const vibrato = pitchOf([one(7, "~")]);
    const values = Array.from(vibrato, ([, v]) => v);
    assert.ok(Math.min(...values) >= 0 && Math.max(...values) <= 0.3801 && Math.max(...values) > 0.36, "Vibrato nur nach oben, bis 0,38");
    assert.equal(pitchAt(vibrato, 0.27), 0);
    const trill = plan([one(5, "tr"), one("(7)")], 120);
    assert.equal(trill.length, 1);
    const steps = new Set(Array.from(trill[0].env.pitch, ([, v]) => v));
    assert.deepEqual([...steps], [0, 2]);
    assert.equal(trill[0].env.pitch[trill[0].env.pitch.length - 1][1], 0, "endet auf dem ersten Ton");
  });

  t.test("Palm Mute, x und Flageolett haben eigene Klänge, let ring überlappt, ein Bass bleibt beim gewohnten Klang", { tier: "fast" }, () => {
    const palm = plan([one(3, "pm"), one(3, "pm")]);
    assert.ok(palm.every(({ sound, durSec }) => sound === "guitar-palm" && durSec < 0.1));
    const muted = plan([{ notes: [2, 3, 4].map(s => ({ s, f: "x" })) }]);
    assert.deepEqual(muted.map(({ sound, midis }) => [sound, midis[0]]), [["guitar-muted", 53], ["guitar-muted", 58], ["guitar-muted", 62]]);
    // Ein einzelnes x bleibt eine Saite und wird nicht auf die übliche Mindestdauer gestreckt
    for (const s of [0, 3, 5]) {
      const single = plan([{ notes: [{ s, f: "x" }] }]);
      assert.deepEqual(single.map(({ sound, midis }) => [sound, midis.length]), [["guitar-muted-one", 1]], `Saite ${s}`);
      assert.ok(single[0].env.minDurSec <= 0.02 && single[0].durSec + single[0].env.releaseSec <= 0.16, `Saite ${s}: zu lang`);
    }
    const [harmonic] = plan([one(12, "nh")]);
    assert.deepEqual([harmonic.sound, [...harmonic.midis]], ["guitar-harmonic", [67]]);
    assert.equal(plan([one(7, "nh")])[0].sound, "guitar", "nur am 12. Bund klingt es eine Oktave über der Leersaite");
    const ringing = plan([[1, 3], [2, 2], [4, 1]].map(([s, f]) => ({ notes: [{ s, f }], tech: "lr" })));
    assert.deepEqual(ringing.map(({ durSec }) => durSec), [3.5, 2.5, 1.5]);
    const bass = plan([{ notes: [{ s: 1, f: 3 }], tech: "pm" }, { notes: [{ s: 1, f: "x" }] }], 60, { instrument: "bass" });
    assert.deepEqual(bass.map(({ sound }) => sound), ["ebass"]);
  });

  t.test("Alle Phrasen aus „Tab nach Gehör“ klingen unverändert: jeder Schlag ein Anschlag ohne Verlauf", { tier: "fast" }, () => {
    for (const [name, instrument] of [["TAB_PHRASES", "guitar"], ["TAB_BASS_PHRASES", "bass"]]) {
      const phrases = Object.values(getLex(name)).flat();
      assert.equal(phrases.length, 36, name);
      for (const { id } of phrases) {
        const { beats } = sb.getTabPhrase(id);
        const hits = plan(beats, 90, { instrument });
        assert.equal(hits.length, beats.length, id);
        assert.ok(hits.every(({ env, sound }) => !Object.keys(env).length && sound === getLex("TAB_INSTRUMENTS")[instrument].sound), id);
      }
    }
  });

  t.test("N-06: Alle 6 Tabulatur-Übungen laden Gitarren-/Bass-Samples vorab per prefetchStem", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    const engine = getLex("audioEngine");
    const prevPrefetch = engine.prefetchStem;
    const prefetched = [];
    engine.prefetchStem = (stem) => prefetched.push(stem);
    const handlers = getLex("EXERCISE_MODE_HANDLERS");
    try {
      const guitarModes = ["tab-read", "tab-ear", "tab-symbols", "tab-chords", "tab-place", "tab-dictation"];
      state.settings.tabInstrument = "guitar";
      for (const mode of guitarModes) {
        prefetched.length = 0;
        state.settings.mode = mode;
        const ex = handlers[mode].generate();
        assert.ok(prefetched.includes("guitar"), `${mode} (generate) ruft prefetchStem("guitar") auf`);
        prefetched.length = 0;
        handlers[mode].render({ ex });
        assert.ok(prefetched.includes("guitar"), `${mode} (render) ruft prefetchStem("guitar") auf`);
      }

      const bassModes = ["tab-read", "tab-ear", "tab-place", "tab-dictation"];
      state.settings.tabInstrument = "bass";
      for (const mode of bassModes) {
        prefetched.length = 0;
        state.settings.mode = mode;
        state.settings.level = 1;
        const ex = handlers[mode].generate();
        assert.ok(prefetched.includes("bass"), `${mode} (Bass generate) ruft prefetchStem("bass") auf`);
        prefetched.length = 0;
        handlers[mode].render({ ex });
        assert.ok(prefetched.includes("bass"), `${mode} (Bass render) ruft prefetchStem("bass") auf`);
      }
    } finally {
      engine.prefetchStem = prevPrefetch;
    }
  });

  t.test("N-06: guitar-muted / guitar-muted-one spielen ohne Gitarren-Samples einen kurzen perkussiven Ersatzimpuls", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const engine = getLex("audioEngine");
    const prevInit = engine.isInitialized;
    const prevRawCtx = engine.rawCtx;
    const prevMaster = engine.masterGain;
    const prevReverb = engine.reverbSend;
    const prevDemoSamplers = engine.demoSamplers;
    const prevNoiseBuf = engine._breathNoiseBuffer;
    const prevPrioritize = engine.prioritizeStemDecode;
    const prevActive = engine.activeDemoNodes;

    let startedSources = 0;
    let stoppedSources = 0;
    let bandpassCount = 0;
    const prioritized = [];
    const makeParam = () => ({
      value: 0,
      setValueAtTime: () => {},
      linearRampToValueAtTime: () => {},
      exponentialRampToValueAtTime: () => {}
    });
    const fakeCtx = {
      sampleRate: 48000,
      currentTime: 1.0,
      createBuffer: (ch, len, sr) => ({
        sampleRate: sr,
        duration: len / sr,
        getChannelData: () => new Float32Array(len)
      }),
      createBufferSource: () => ({
        buffer: null,
        connect: () => {},
        disconnect: () => {},
        start: () => { startedSources++; },
        stop: () => { stoppedSources++; }
      }),
      createBiquadFilter: () => {
        const f = { type: "", frequency: makeParam(), Q: makeParam(), connect: () => {}, disconnect: () => {} };
        Object.defineProperty(f, "type", {
          get() { return this._t || ""; },
          set(v) { this._t = v; if (v === "bandpass") bandpassCount++; }
        });
        return f;
      },
      createGain: () => ({ gain: makeParam(), connect: () => {}, disconnect: () => {} })
    };

    try {
      engine.isInitialized = true;
      engine.rawCtx = fakeCtx;
      engine.masterGain = { connect: () => {}, disconnect: () => {} };
      engine.reverbSend = { connect: () => {}, disconnect: () => {} };
      engine.demoSamplers = {};
      engine._breathNoiseBuffer = null;
      engine.activeDemoNodes = [];
      engine.prioritizeStemDecode = (stem) => prioritized.push(stem);

      engine.playInstrumentSample("guitar-muted", ["E3"], 0.04, 0, 0.8);
      engine.playInstrumentSample("guitar-muted-one", ["E3"], 0.04, 0, 1.0);

      assert.equal(startedSources, 2, "Beide abgedämpften Schläge müssen einen Ersatzimpuls starten");
      assert.equal(bandpassCount, 2, "Ersatzimpuls nutzt ein Bandpass-Filter statt tonaler Synthese");
      assert.ok(prioritized.includes("guitar"), "Gitarren-Decode wird weiterhin priorisiert");
      assert.equal(engine.activeDemoNodes.length, 2, "Ersatzimpulse sind für stopPlayback() registriert");

      engine.stopPlayback();
      assert.equal(stoppedSources, 2, "stopPlayback() stoppt aktive Ersatzimpulse sauber");
      assert.equal(engine.activeDemoNodes.length, 0);
    } finally {
      engine.isInitialized = prevInit;
      engine.rawCtx = prevRawCtx;
      engine.masterGain = prevMaster;
      engine.reverbSend = prevReverb;
      engine.demoSamplers = prevDemoSamplers;
      engine._breathNoiseBuffer = prevNoiseBuf;
      engine.prioritizeStemDecode = prevPrioritize;
      engine.activeDemoNodes = prevActive;
    }
  });
};
