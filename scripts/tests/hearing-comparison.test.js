/** Hörvergleich · Abnahmebeispiele aus dem Aufgabenplan, ohne adaptive Übungsdaten. */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("hearing-comparison");

  const ids = Array.from({ length: 12 }, (_, i) => i);
  // Unabhängige Sollwerte für die zwölf Terzen in aufsteigender Grundtonfolge.
  const thirds = {
    A: [52, 52, 53, 55, 55, 57, 57, 59, 60, 60, 62, 62],
    B: [51, 53, 54, 54, 56, 56, 58, 58, 59, 61, 61, 63]
  };
  const expected = (variant, id) => thirds[variant][id] === 48 + id + 4 ? "major" : "minor";
  const opposite = answer => answer === "major" ? "minor" : "major";

  t.test("Beide Startrichtungen decken 24 Grundstellungen genau einmal ab", { tier: "fast" }, () => {
    for (const [draw, first, second] of [[0.499, "A", "B"], [0.5, "B", "A"]]) {
      const baseline = sb.createHearingComparisonPlan(null, () => draw);
      const followUp = sb.createHearingComparisonPlan(baseline, () => draw);
      assert.equal(baseline.variant, first);
      assert.equal(followUp.variant, second);
      const combinations = new Set();
      for (const plan of [baseline, followUp]) {
        assert.equal(plan.planVersion, 1);
        assert.deepStrictEqual([...plan.order].sort((a, b) => a - b), ids);
        const majorCounts = [0, 0];
        for (const id of plan.order) {
          const task = sb.getHearingComparisonTask(plan, id);
          assert.equal(task.id, id);
          assert.equal(task.quality, expected(plan.variant, id));
          assert.deepStrictEqual([...task.midis], [48 + id, thirds[plan.variant][id], 55 + id]);
          if (task.quality === "major") majorCounts[Math.floor(id / 6)]++;
          combinations.add(task.midis.join(","));
        }
        assert.deepStrictEqual(majorCounts, [3, 3]);
      }
      assert.equal(combinations.size, 24);
    }
  });

  t.test("Fisher-Yates mischt ohne Zurücklegen und löst identische Reihenfolgen ohne neue Ziehung auf", { tier: "fast" }, () => {
    const baseline = sb.createHearingComparisonPlan(null, () => 0.999);
    assert.deepStrictEqual([...baseline.order], ids);
    Object.freeze(baseline.order);
    Object.freeze(baseline);
    let draws = 0;
    const second = sb.createHearingComparisonPlan(baseline, () => { draws++; return 0.999; });
    assert.equal(draws, 11);
    assert.deepStrictEqual([...second.order], [1, 0, ...ids.slice(2)]);
    const other = sb.createHearingComparisonPlan(baseline, () => 0);
    assert.deepStrictEqual([...other.order], [...ids.slice(1), 0]);
  });

  t.test("7 von 12 im Beispielprofil, Fehler in Hörreihenfolge und Wiederhören des ursprünglichen C-Dur", { tier: "fast" }, () => {
    const baseline = Object.freeze({
      day: 20808, planVersion: 1, variant: "A", score: 12,
      order: Object.freeze([7, 3, 0, 10, 4, 9, 1, 8, 6, 11, 5, 2]),
      answers: Object.freeze(["major", "minor", "minor", "major", "minor", "major",
        "minor", "minor", "minor", "major", "major", "minor"])
    });
    const first = sb.evaluateHearingComparison(baseline);
    assert.equal(first.score, 7);
    assert.deepStrictEqual(Array.from(first.mistakes, m => m.id), [3, 0, 9, 8, 11]);
    const c = first.mistakes[1];
    assert.equal(c.index, 2);
    assert.equal(c.answer, "minor");
    assert.equal(c.quality, "major");
    assert.deepStrictEqual([...c.midis], [48, 52, 55]);
    const second = sb.createHearingComparisonPlan(baseline);
    assert.deepStrictEqual([...sb.getHearingComparisonTask(second, 0).midis], [48, 51, 55]);
    const answers = second.order.map(id => expected("B", id));
    assert.equal(sb.evaluateHearingComparison({ ...second, answers }).score, 12);
    c.midis[1] = 51;
    assert.deepStrictEqual([...sb.evaluateHearingComparison(baseline).mistakes[1].midis], [48, 52, 55]);
  });

  t.test("Ungültige Pläne, Lücken und Teilantworten ergeben keine Wertung", { tier: "fast" }, () => {
    const run = { planVersion: 1, variant: "A", order: ids, answers: ids.map(id => expected("A", id)) };
    const sparse = [...ids];
    delete sparse[3];
    for (const bad of [null, {}, { ...run, planVersion: 2 }, { ...run, planVersion: "1" },
      { ...run, variant: "C" }, { ...run, order: sparse }, { ...run, order: ids.slice(1) },
      { ...run, order: [...ids, 12] }, ...[1, 0.5, -1, 12, "0", NaN].map(id => ({ ...run, order: [id, ...ids.slice(1)] }))]) {
      assert.equal(sb.isHearingComparisonPlan(bad), false);
      assert.equal(sb.evaluateHearingComparison(bad), null);
      if (bad) assert.equal(sb.createHearingComparisonPlan(bad), null);
    }
    for (const id of [null, "0", 12, -1, 0.5, NaN]) assert.equal(sb.getHearingComparisonTask(run, id), null);
    assert.equal(sb.getHearingComparisonTask({ ...run, planVersion: 2 }, 0), null);
    for (const answers of [null, new Array(12), run.answers.slice(1), [...run.answers, "minor"],
      ["maj", ...run.answers.slice(1)], [...run.answers.slice(0, 11), ""]]) {
      assert.equal(sb.evaluateHearingComparison({ ...run, answers }), null);
    }
  });

  t.test("Alle 4096 Antwortmuster pro Variante werden positionsgenau ausgewertet", { tier: "standard" }, () => {
    for (const variant of ["A", "B"]) {
      const plan = sb.createHearingComparisonPlan();
      plan.variant = variant;
      const solutions = plan.order.map(id => expected(variant, id));
      for (let mask = 0; mask < 4096; mask++) {
        const wrong = [];
        const answers = solutions.map((answer, i) => {
          if (!(mask & (1 << i))) return answer;
          wrong.push(plan.order[i]);
          return opposite(answer);
        });
        const result = sb.evaluateHearingComparison({ ...plan, answers });
        assert.equal(result.score, 12 - wrong.length);
        assert.deepStrictEqual(Array.from(result.mistakes, m => m.id), wrong);
      }
    }
  });

  t.test("Hörvergleich: Flügel mit festem Einsatz und Ausklang, ohne Synth-Ersatz oder Mixer", { tier: "standard" }, () => {
    const eng = getLex("new AudioEngine()");
    const triad = [48, 51, 55];
    assert.equal(eng.playReferencePianoTriad(triad), null);
    const starts = [];
    const param = () => ({
      setValueAtTime() {}, linearRampToValueAtTime(v) { this.peak ??= v; },
      exponentialRampToValueAtTime() {}, cancelScheduledValues() {}
    });
    eng.rawCtx = {
      currentTime: 9, state: "running",
      createGain: () => ({ gain: param(), connect(target) { assert.equal(target, eng.masterGain); } }),
      createBufferSource: () => ({
        playbackRate: {}, connect() {}, stop() {},
        start(at) { starts.push([this.buffer.note, at, this.playbackRate.value]); }
      })
    };
    eng.isInitialized = true;
    eng.masterGain = eng.rawCtx.createGain();
    assert.equal(eng.playReferencePianoTriad(triad), null);
    eng.demoPianoBufferMap = Object.fromEntries(["C3", "E3", "F#3", "G#3"].map(note => [note, { note, duration: 4 }]));
    assert.equal(eng.playReferencePianoTriad(triad), null, "Fehlendes D3 darf nicht durch E3 ersetzt werden");
    eng.demoPianoBufferMap.D3 = { note: "D3", duration: 4 };
    assert.equal(eng.playReferencePianoTriad([48, 48, 55]), null);
    assert.equal(eng.playReferencePianoTriad([48, , 55]), null);
    assert.equal(starts.length, 0);
    const plan = eng.playReferencePianoTriad(triad);
    const semitone = Math.pow(2, 1 / 12);
    assert.deepEqual(starts, [["C3", plan.startAt, 1], ["D3", plan.startAt, semitone], ["F#3", plan.startAt, semitone]]);
    assert.ok(Math.abs(plan.endAt - plan.startAt - 1.62) < 1e-8);
    assert.equal(eng.globalVoices.length, 3);
    assert.ok(eng.globalVoices.every(v => v.gain.gain.peak === 0.43));
    eng.stopPlayback();
    assert.ok(eng.globalVoices.every(v => v.released));
    eng.rawCtx.state = "closed";
    assert.equal(eng.playReferencePianoTriad(triad), null);
  });

  t.test("Kleine/große Terz (minorMajorThird): 24 aufwärts gespielte Aufgabenpaare fachlich balanciert und positionsgenau ausgewertet", { tier: "standard" }, () => {
    // Unabhängige Sollwerte für die zwölf Zielnoten (C4–H4 + 3 oder + 4 Halbtöne, streng aufwärts)
    const thirdTargets = {
      A: [64, 64, 66, 66, 67, 69, 69, 71, 71, 73, 74, 74],
      B: [63, 65, 65, 67, 68, 68, 70, 70, 72, 72, 73, 75]
    };
    const expThird = (variant, id) => thirdTargets[variant][id] === 60 + id + 4 ? "major3" : "minor3";
    const oppThird = a => a === "major3" ? "minor3" : "major3";

    for (const [draw, first, second] of [[0.499, "A", "B"], [0.5, "B", "A"]]) {
      const baseline = sb.createHearingComparisonPlan(null, () => draw, "minorMajorThird");
      const followUp = sb.createHearingComparisonPlan(baseline, () => draw, "minorMajorThird");
      assert.equal(baseline.variant, first);
      assert.equal(followUp.variant, second);
      const combinations = new Set();
      for (const plan of [baseline, followUp]) {
        assert.equal(plan.planVersion, 1);
        assert.deepStrictEqual([...plan.order].sort((a, b) => a - b), ids);
        const majorCounts = [0, 0];
        for (const id of plan.order) {
          const task = sb.getHearingComparisonTask(plan, id, "minorMajorThird");
          assert.equal(task.id, id);
          assert.equal(task.quality, expThird(plan.variant, id));
          assert.deepStrictEqual([...task.midis], [60 + id, thirdTargets[plan.variant][id]]);
          assert.ok(task.midis[1] > task.midis[0], "Feste Bewegungsrichtung aufwärts");
          if (task.quality === "major3") majorCounts[Math.floor(id / 6)]++;
          combinations.add(task.midis.join(","));
        }
        assert.deepStrictEqual(majorCounts, [3, 3], "Je Hälfte exakt 3 große und 3 kleine Terzen");
      }
      assert.equal(combinations.size, 24, "Beide Durchgänge zusammen ergeben 24 verschiedene Aufgabenpaare");
    }

    // Vermischte Dur/Moll-Antworten dürfen bei minorMajorThird keine Wertung liefern
    const planA = sb.createHearingComparisonPlan(null, () => 0.1, "minorMajorThird");
    assert.equal(sb.evaluateHearingComparison({ ...planA, answers: Array(12).fill("major") }, "minorMajorThird"), null);

    // Alle 4096 Antwortmuster für Variante A und B
    for (const variant of ["A", "B"]) {
      const plan = sb.createHearingComparisonPlan(null, () => 0.25, "minorMajorThird");
      plan.variant = variant;
      const solutions = plan.order.map(id => expThird(variant, id));
      for (let mask = 0; mask < 4096; mask++) {
        const wrong = [];
        const answers = solutions.map((ans, i) => {
          if (!(mask & (1 << i))) return ans;
          wrong.push(plan.order[i]);
          return oppThird(ans);
        });
        const res = sb.evaluateHearingComparison({ ...plan, answers }, "minorMajorThird");
        assert.equal(res.score, 12 - wrong.length);
        assert.deepStrictEqual(Array.from(res.mistakes, m => m.id), wrong);
      }
    }
  });

  t.test("Hörvergleich (Intervalle): Flügel aufwärts mit festem Abstand und Ausklang, ohne Synth-Ersatz", { tier: "standard" }, () => {
    const eng = getLex("new AudioEngine()");
    const interval = [60, 63];
    assert.equal(eng.playReferencePianoInterval(interval), null);
    const starts = [];
    const param = () => ({
      setValueAtTime() {}, linearRampToValueAtTime(v) { this.peak ??= v; },
      exponentialRampToValueAtTime() {}, cancelScheduledValues() {}
    });
    eng.rawCtx = {
      currentTime: 5, state: "running",
      createGain: () => ({ gain: param(), connect(target) { assert.equal(target, eng.masterGain); } }),
      createBufferSource: () => ({
        playbackRate: {}, connect() {}, stop() {},
        start(at) { starts.push([this.buffer.note, at, this.playbackRate.value]); }
      })
    };
    eng.isInitialized = true;
    eng.masterGain = eng.rawCtx.createGain();
    eng.demoPianoBufferMap = Object.fromEntries(["C4", "E4"].map(note => [note, { note, duration: 4 }]));
    assert.equal(eng.playReferencePianoInterval(interval), null, "Fehlendes D4 darf nicht ersetzt werden");
    eng.demoPianoBufferMap.D4 = { note: "D4", duration: 4 };
    assert.equal(eng.playReferencePianoInterval([60, 60]), null, "Identischer Ton ist keine Terz");
    assert.equal(eng.playReferencePianoInterval([60, 63, 67]), null);
    const timing = eng.playReferencePianoInterval(interval);
    const semitone = Math.pow(2, 1 / 12);
    assert.equal(starts.length, 2);
    assert.equal(starts[0][0], "C4");
    assert.equal(starts[1][0], "D4");
    assert.ok(Math.abs(starts[1][1] - starts[0][1] - 0.65) < 1e-8, "Fester Einsatzabstand 0,65 s");
    assert.ok(Math.abs(starts[1][2] - semitone) < 1e-8);
    assert.ok(Math.abs(timing.endAt - timing.startAt - 2.02) < 1e-8, "0,65 + 0,95 + 0,42 s");
    assert.equal(eng.globalVoices.length, 2);
    assert.ok(eng.globalVoices.every(v => v.gain.gain.peak === 0.43));
    eng.rawCtx.state = "closed";
    assert.equal(eng.playReferencePianoInterval(interval), null);
  });
};
