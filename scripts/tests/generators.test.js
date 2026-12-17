// Registry-weites Generator-Fuzzing (Paket 1): jeder Modus aus EXERCISE_MODE_REGISTRY auf jeder Stufe, mit
// zufälligen richtigen/falschen Antworten dazwischen (Sitzungs-Gedächtnis & Schwächen-Gewichte laufen mit).
// Ergänzt den Bestandstest „Übungs-Generatoren: alle Modi über mehrere Stufen …“ (Aufgabentyp & Ziel in choices)
// um tiefe Invarianten: keine NaN/undefined, eindeutige Antworten, gültige MIDI-/Notenbereiche, musikalisch
// stimmige Intervalle & Akkorde, kein Hängenbleiben (vm-Zeitlimit je Aufruf).
// Wiederholungen: fast 2 · standard 15 · deep 100 je Modus & Stufe.
"use strict";

const { scanValue, duplicates } = require("./lib/invariants.js");

const GENERATE_TIMEOUT_MS = 2000;

module.exports = (t) => {
  const { assert, vm, sb, getLex } = t;
  const generateScript = new vm.Script("generateExercise()", { filename: "fuzz:generateExercise" });

  function registryEntries() {
    return Object.entries(getLex("EXERCISE_MODE_REGISTRY"));
  }

  function setModeLevel(state, mode, level) {
    state.settings.mode = mode;
    const key = getLex("getExerciseModeLevelSettingKey")(mode);
    if (key) state.settings[key] = level;
    return key;
  }

  function generate(label) {
    try {
      generateScript.runInContext(sb, { timeout: GENERATE_TIMEOUT_MS });
    } catch (err) {
      if (/Script execution timed out/.test(String(err && err.message))) {
        throw new Error(`${label}: generateExercise hängt (> ${GENERATE_TIMEOUT_MS} ms) – Endlosschleife im Generator/Sitzungs-Gedächtnis?`);
      }
      throw new Error(`${label}: generateExercise wirft: ${err && err.stack || err}`);
    }
    return getLex("state").currentExercise;
  }

  // Der Schlüssel, den handleAnswer als richtig wertet
  function correctKeyOf(ex) {
    if (ex.isNotationSymbols) return ex.termId;
    return ex.targetItem && ex.targetItem.key != null ? ex.targetItem.key : ex.reviewKey;
  }

  function checkExercise(ex, label, helpers) {
    const problems = [];
    if (!ex || typeof ex !== "object") return [`${label}: keine Aufgabe erzeugt`];
    // Tiefe Werte-Prüfung (Notennamen im Klavier-/Sampler-Bereich A0–C8)
    for (const p of scanValue(ex, { noteToMidi: helpers.noteToMidi, noteRange: [21, 108], label, ignoreKeys: new Set(["arrangement"]) })) problems.push(p);

    // Antwortmöglichkeiten: eindeutig, Strings, richtige Antwort enthalten
    if (Array.isArray(ex.choices) && ex.choices.length > 0) {
      const dupes = duplicates(ex.choices);
      if (dupes.length) problems.push(`${label}: doppelte Antwortmöglichkeiten ${dupes.join(", ")}`);
      if (!ex.choices.every(c => typeof c === "string" && c.length > 0)) problems.push(`${label}: leere/ungültige Antwortmöglichkeit`);
      const correct = correctKeyOf(ex);
      if (typeof correct === "string" && !ex.isChordReading && !ex.choices.includes(correct)) {
        problems.push(`${label}: richtige Antwort „${correct}“ fehlt in [${ex.choices.join(", ")}]`);
      }
    }
    // Intervall-Aufgaben: Abstand Grundton → Zielton = Halbtöne des Ziel-Intervalls (Richtung beachtet)
    const semis = ex.targetItem && ex.targetItem.semitones;
    const root = Number.isFinite(ex.effectiveRootMidi) ? ex.effectiveRootMidi : ex.rootMidi;
    if (Number.isFinite(semis) && Number.isFinite(ex.targetMidi) && Number.isFinite(root) && /interval/.test(ex.type)) {
      const dir = ex.isMelodicDown ? -1 : (Number.isFinite(ex.directionSign) ? ex.directionSign : 1);
      if (ex.targetMidi - root !== dir * semis) {
        problems.push(`${label}: Zielton ${ex.targetMidi} − Grundton ${root} ≠ ${dir > 0 ? "" : "−"}${semis} Halbtöne (${ex.targetItem.key || ex.reviewKey})`);
      }
    }
    // Akkord-Aufgaben: Tonabstände passen zum Akkordtyp
    if (Array.isArray(ex.offsets) && ex.offsets.length) {
      const sorted = [...ex.offsets].sort((a, b) => a - b);
      if (ex.offsets[0] !== 0 || duplicates(ex.offsets).length || JSON.stringify(sorted) !== JSON.stringify([...ex.offsets])) {
        problems.push(`${label}: Akkord-Abstände ${JSON.stringify(ex.offsets)} nicht aufsteigend ab 0`);
      }
      const def = helpers.chords && helpers.chords[ex.reviewKey];
      if (def && Array.isArray(def.offsets) && JSON.stringify([...def.offsets]) !== JSON.stringify([...ex.offsets])) {
        problems.push(`${label}: Akkord ${ex.reviewKey} klingt als ${JSON.stringify(ex.offsets)}, Katalog sagt ${JSON.stringify(def.offsets)}`);
      }
    }
    return problems;
  }

  function answerRandomly(ex, rng) {
    const noteSessionReviewAnswer = getLex("noteSessionReviewAnswer");
    const correct = correctKeyOf(ex);
    const wrongPool = Array.isArray(ex.choices) ? ex.choices.filter(c => c !== correct) : [];
    const isCorrect = rng() < 0.55 || wrongPool.length === 0;
    const chosen = isCorrect ? correct : rng.pick(wrongPool);
    noteSessionReviewAnswer(ex, isCorrect, isCorrect ? null : chosen);
    if (Array.isArray(ex.notationQueue) && ex.targetItem && !ex.isNotationSymbols) {
      getLex("noteNotationReviewAnswer")(ex, ex.targetItem, isCorrect);
      getLex("injectNotationSessionReview")(ex);
    }
  }

  t.suite("generators");

  t.test("Taktdiktat: vollständige Takte, eindeutige Rhythmen und korrekte Bindungen", (ctx) => {
    const state = ctx.resetAppState();
    for (const [level, meter, count, beats] of [[5, "2/4", 2, 2], [6, "3/4", 3, 3], [7, "6/8", 4, 2], [8, "4/4", 4, 4]]) {
      setModeLevel(state, "rhythm-dictation", level);
      const ex = generate(meter);
      assert.equal(ex.meterKey, meter);
      assert.equal(ex.beatsPerBar, beats);
      assert.equal(ex.rhythmSlots.length, count);
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), `rhythm-dictation:${level}`);
      assert.ok(ex.rhythmSlots.every(slot => ex.choices.includes(slot.cellKey)));
      const sounds = new Set();
      for (const key of ex.choices) {
        const cell = sb.getLocalizedRhythmCell(key);
        const length = cell.values.reduce((sum, v) => sum + Math.abs(v), 0);
        assert.equal(length, beats * cell.unit);
        assert.equal(cell.offsets.length, cell.durations.length);
        assert.ok(cell.offsets.every((o, i) => o >= 0 && o + cell.durations[i] <= beats));
        if (level === 8) assert.ok(cell.values.every(v => v > 0));
        sounds.add(JSON.stringify([cell.offsets, cell.durations]));
      }
      assert.equal(sounds.size, ex.choices.length);
    }
    const tied = sb.getLocalizedRhythmCell("bar8E");
    assert.deepEqual(Array.from(tied.offsets), [0, 1, 3]);
    assert.deepEqual(Array.from(tied.durations), [1, 2, 1]);
    assert.deepEqual(Array.from(sb.getLocalizedRhythmCell("bar8A").durations), [4]);
    assert.deepEqual(Array.from(sb.getLocalizedRhythmCell("bar7B").offsets), [0, 1/3, 2/3, 1]);
    state.settings.rhythmDictationGuided = true;
    const saved = sb.snapshotPracticeSettings(state.settings);
    assert.equal(saved.rhythmDictationGuided, true);
    assert.equal(saved.rhythmDictationDifficulty, 8);
  });

  t.test("Harmonisch Moll: Leitton, Auflösung und Mollkadenz in allen drei Übungen", (ctx) => {
    const state = ctx.resetAppState();
    const offsets = [0, 2, 3, 5, 7, 8, 11, 12];
    const steps = sb.getSolfegeActiveSteps(sb.getSolfegeLevelConfig(18));
    assert.deepEqual(Array.from(steps, s => s.semitones), offsets);
    assert.deepEqual(Array.from(steps[4].resolveOffsets), [7, 8, 11, 12]);
    assert.deepEqual(Array.from(steps[5].resolveOffsets), [8, 11, 12]);
    assert.equal(steps[6].key, "Ti");
    assert.equal(sb.getSolfegeDegreeBadgeText(11, "minor"), "7");
    assert.equal(sb.getSolfegeActiveSteps(sb.getSolfegeLevelConfig(11))[6].key, "Te");
    assert.ok(sb.getSolfegeLevelConfig(17).isCustom);
    assert.equal(sb.getFocusDrillLevel("solfege-harmonic-minor", ["Le", "Ti"]), 18);
    for (const [mode, level] of [["solfege", 18], ["sing-degree", 6], ["melody", "harmonic-minor"]]) {
      setModeLevel(state, mode, level);
      for (const style of ["steady", "rhythmic", "dictation"]) {
        state.settings.melodyStyle = style;
        const ex = generate(mode);
        assert.equal(ex.tonality, "minor");
        assert.equal(ex.scale, "harmonic-minor");
        const notes = ex.melodySlots || [ex.targetItem];
        for (const note of notes) {
          assert.equal(steps[offsets.indexOf(note.midi - ex.rootMidi)]?.key, note.key);
        }
        if (ex.melodySlots) assert.deepEqual(Array.from(ex.cadenceBars, b => b.key), ["i", "VI", "iv", "V"]);
      }
    }
  });

  t.test("Fuzzing: alle Registry-Modi × Stufen – gültige Aufgaben, eindeutige Antworten, kein Hängen", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const helpers = { noteToMidi: getLex("noteToMidi"), chords: getLex("HARMONIC_DATA").chords || null };
    const runs = ctx.iterations({ fast: 2, standard: 15, deep: 100 });
    const problems = [];
    let generated = 0;
    const modes = registryEntries();
    assert.ok(modes.length >= 36, `Registry unvollständig (${modes.length})`);
    for (const [mode, spec] of modes) {
      for (const level of spec.levels) {
        setModeLevel(state, mode, level);
        for (let i = 0; i < runs; i++) {
          const label = `${mode} L${level} #${i}`;
          const ex = generate(label);
          generated++;
          problems.push(...checkExercise(ex, label, helpers));
          if (problems.length > 40) break;
          answerRandomly(ex, ctx.rng);
        }
      }
    }
    assert.ok(generated >= modes.length * 2, `zu wenige Aufgaben erzeugt (${generated})`);
    assert.deepStrictEqual(problems.slice(0, 40), [], `Ungültige Aufgaben (Seed ${ctx.seed}):\n  ` + problems.slice(0, 40).join("\n  "));
  });

  t.test("Sitzungs-Gedächtnis unter Dauerfehlern: jede Aufgabe falsch, trotzdem gültig & ohne Hängen", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const helpers = { noteToMidi: getLex("noteToMidi"), chords: getLex("HARMONIC_DATA").chords || null };
    const noteSessionReviewAnswer = getLex("noteSessionReviewAnswer");
    const runs = ctx.iterations({ fast: 4, standard: 12, deep: 60 });
    const problems = [];
    for (const [mode, spec] of registryEntries()) {
      const level = spec.levels[spec.levels.length - 1];
      setModeLevel(state, mode, level);
      for (let i = 0; i < runs; i++) {
        const label = `${mode} L${level} Dauerfehler #${i}`;
        const ex = generate(label);
        problems.push(...checkExercise(ex, label, helpers));
        const correct = correctKeyOf(ex);
        const wrong = Array.isArray(ex.choices) ? ex.choices.find(c => c !== correct) : null;
        noteSessionReviewAnswer(ex, false, wrong || null);
      }
      // Gedächtnis darf nicht unbegrenzt wachsen (Platz schaffen greift)
      const scope = state.currentExercise && state.currentExercise.reviewScope;
      if (scope) {
        const bucket = getLex("getSessionReviewBucket")(scope, false);
        if (bucket && bucket.size > 12) problems.push(`${mode}: Sitzungs-Gedächtnis wächst auf ${bucket.size} Einträge`);
      }
    }
    assert.deepStrictEqual(problems.slice(0, 30), [], problems.slice(0, 30).join("\n"));
  });

  t.test("Determinismus: gleicher Seed → identische Aufgabenfolge", { tier: "fast" }, (ctx) => {
    const sequence = () => ctx.isolate(() => {
      const state = ctx.resetAppState();
      const rng = require("./lib/isolation.js").createRng(4711);
      const saved = Math.random;
      Math.random = rng;
      try {
        const out = [];
        for (const mode of ["interval-melodic", "cadence", "melody", "rhythm-dictation", "notation-grand", "prod-soundstage"]) {
          const spec = getLex("EXERCISE_MODE_REGISTRY")[mode];
          setModeLevel(state, mode, spec.levels[spec.levels.length - 1]);
          for (let i = 0; i < 3; i++) {
            const ex = generate(`${mode} #${i}`);
            out.push(`${mode}:${correctKeyOf(ex)}:${ex.rootMidi ?? ex.effectiveRootMidi ?? ""}:${(ex.choices || []).length}`);
          }
        }
        return out;
      } finally {
        Math.random = saved;
      }
    });
    assert.deepStrictEqual(sequence(), sequence(), "Generatoren hängen von etwas anderem als Math.random ab (Uhrzeit? globaler Zustand?)");
  });
};
