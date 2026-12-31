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
      if (def && Array.isArray(def.offsets)) {
        // Erwartete Lage je Stufe (Stufe 5: vierstimmig mit Grundton-Verdopplung), sonst exakt der Katalog
        const expected = helpers.chordVoicing ? [...helpers.chordVoicing(ex.reviewKey, ex.chordLevel || 1).offsets] : [...def.offsets];
        if (JSON.stringify(expected) !== JSON.stringify([...ex.offsets])) {
          problems.push(`${label}: Akkord ${ex.reviewKey} klingt als ${JSON.stringify(ex.offsets)}, Katalog sagt ${JSON.stringify(def.offsets)} (Lage ${JSON.stringify(expected)})`);
        }
        // Verdopplungen dürfen den Akkord nie verändern: gleiche Tonklassen wie im Katalog
        const pcs = arr => [...new Set([...arr].map(o => ((o % 12) + 12) % 12))].sort((a, b) => a - b).join(",");
        if (pcs(ex.offsets) !== pcs(def.offsets)) {
          problems.push(`${label}: Akkord ${ex.reviewKey} enthält andere Tonklassen (${pcs(ex.offsets)}) als der Katalog (${pcs(def.offsets)})`);
        }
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

  t.test("Intervall-Umfänge (Stufen 11–13): Pools, Generatoren, Fortschrittsschlüssel und Persistenz", (ctx) => {
    const state = ctx.resetAppState();
    const rangePools = getLex("INTERVAL_RANGE_LEVEL_POOLS");
    const examPresets = getLex("EXAM_CATEGORY_LEVELS").interval.presets;
    const expectedMap = [
      [11, "interval_range_5th"],
      [12, "interval_range_octave"],
      [13, "interval_range_tritone"]
    ];
    for (const [lvl, presetId] of expectedMap) {
      const preset = examPresets.find(p => p.id === presetId);
      assert.ok(preset, `Prüfungsvorlage ${presetId} fehlt`);
      assert.deepEqual([...sb.getIntervalPoolForLevel(lvl)], [...preset.fixedIntervalPool], `Stufe ${lvl} muss exakt ${presetId} entsprechen`);
      assert.deepEqual([...rangePools[lvl]], [...preset.fixedIntervalPool]);
    }

    // Stufen 1–10 bleiben unverändert (inkl. eigener Auswahl auf 10)
    assert.deepEqual([...sb.getIntervalPoolForLevel(1)], ["P1", "M3", "P5", "P8"]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(2)], ["P1", "M2", "M3", "P4"]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(3)], ["P5", "M6", "M7", "P8"]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(4)], ["P1", "M2", "M3", "P4", "P5", "M6", "M7", "P8"]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(5)], [...sb.getStandardIntervalKeys()]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(6)], ["P1", "m3", "P5", "P8"]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(7)], ["P1", "M2", "m3", "P4"]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(8)], ["P5", "m6", "m7", "P8"]);
    assert.deepEqual([...sb.getIntervalPoolForLevel(9)], ["P1", "M2", "m3", "P4", "P5", "m6", "m7", "P8"]);
    state.settings.intervalCustomPool = ["m2", "M7"];
    assert.deepEqual([...sb.getIntervalPoolForLevel(10)], ["m2", "M7"]);
    // Eigene Auswahl darf Stufen 11–13 nicht beeinflussen
    assert.deepEqual([...sb.getIntervalPoolForLevel(11)], [...rangePools[11]]);

    // Alle betroffenen Modi × Stufen 11–13: Generator, Fortschrittsschlüssel, Entdecker-Sperre
    const modes = ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"];
    for (const mode of modes) {
      const spec = getLex("EXERCISE_MODE_REGISTRY")[mode];
      assert.ok([11, 12, 13].every(l => spec.levels.includes(l)), `${mode}: Stufen 11–13 in Registry erwartet`);
      for (const lvl of [11, 12, 13]) {
        state.setMode(mode);
        state.setIntervalDifficulty(lvl);
        state.settings.intervalMelodicThenHarmonic = true;
        const ex = generate(`${mode}:${lvl}`);
        assert.deepEqual([...ex.choices], [...rangePools[lvl]]);
        assert.ok(rangePools[lvl].includes(ex.targetItem.key));
        const expectedSign = mode === "interval-melodic-down" ? -1 : 1;
        assert.equal(ex.targetItem.directionSign, expectedSign);
        assert.equal(ex.targetMidi, ex.effectiveRootMidi + expectedSign * ex.targetItem.semitones);
        assert.equal(ex.playHarmonicAfter, mode === "interval-melodic" || mode === "interval-melodic-down");
        // Fortschrittsschlüssel Knopf === Settings
        const btnKey = sb.getExerciseNodeKey({ dataset: { launchInt: mode, intLvl: String(lvl) } });
        const settingsKey = sb.getPracticeNodeKeyFromSettings(state.settings);
        assert.equal(btnKey, `${mode}:${lvl}`);
        assert.equal(settingsKey, btnKey);
        assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchInt: mode, intLvl: String(lvl) } }, "interval"), false);
      }
    }

    // Entdecker-Modus deaktiviert die kombinierte Vorspielart
    state.settings.explorerMode = true;
    state.setMode("interval-melodic");
    state.setIntervalDifficulty(1);
    state.settings.intervalMelodicThenHarmonic = true;
    assert.equal(generate("explorer-melodic").playHarmonicAfter, false);
    state.settings.explorerMode = false;

    // Speichern & Wiederherstellen (Übungsstand, Mix-Config, Hausaufgaben-Link)
    state.setMode("interval-melodic-down");
    state.setIntervalDifficulty(13);
    state.settings.intervalMelodicThenHarmonic = true;
    sb.rememberPracticeProgress();
    const savedPractice = { ...state.profile.practice };
    assert.equal(savedPractice.intervalDifficulty, 13);
    assert.equal(savedPractice.intervalMelodicThenHarmonic, true);

    state.setMode("cadence");
    state.setIntervalDifficulty(1);
    state.settings.intervalMelodicThenHarmonic = false;
    sb.applyPracticeProgressToSettings(savedPractice, { resetMissing: true });
    assert.equal(state.settings.mode, "interval-melodic-down");
    assert.equal(state.settings.intervalDifficulty, 13);
    assert.equal(state.settings.intervalMelodicThenHarmonic, true);

    const hwHash = sb.encodeHomeworkHash({ mode: "interval-melodic", level: 12, intervalMelodicThenHarmonic: true });
    const hwParsed = sb.parseHomeworkHash(hwHash);
    assert.equal(hwParsed.mode, "interval-melodic");
    assert.equal(hwParsed.level, 12);
    assert.equal(hwParsed.intervalMelodicThenHarmonic, true);

    state.settings.intervalMelodicThenHarmonic = false;
    sb.applyFullExerciseConfigToState(hwParsed);
    assert.equal(state.settings.mode, "interval-melodic");
    assert.equal(state.settings.intervalDifficulty, 12);
    assert.equal(state.settings.intervalMelodicThenHarmonic, true);

    // Fokus-Drill bleibt für bestehende Paare kompatibel und unterstützt Stufen 11–13
    state.setMode("interval-melodic");
    state.setIntervalDifficulty(1);
    assert.equal(sb.getFocusDrillLevel("interval-melodic", ["M6", "m6"]), 5);
    state.setIntervalDifficulty(12);
    assert.equal(sb.getFocusDrillLevel("interval-melodic", ["M6", "m6"]), 12);
  });

  t.test("Lange Melodien: vollständige Takte, Dreiklangssprünge und oktavunabhängige Eingabe", (ctx) => {
    const state = ctx.resetAppState();
    const templates = getLex("MELODY_PHRASE_TEMPLATES").filter(t => t.longPhrase);
    assert.deepEqual([...new Set(templates.map(t => t.steps.length))].sort((a, b) => a - b), [6, 7, 8, 9, 10, 11, 12]);
    for (const template of templates) {
      const bars = template.totalBeats / template.beatsPerBar;
      assert.ok(Number.isInteger(bars) && bars >= 2 && bars <= 4);
      let cursor = 0;
      for (const step of template.steps) {
        assert.ok(Math.abs(step.offset - cursor) < 1e-6);
        cursor += step.beats;
        assert.ok(cursor <= (Math.floor((step.offset + 1e-6) / template.beatsPerBar) + 1) * template.beatsPerBar + 1e-6);
      }
      assert.ok(Math.abs(cursor - template.totalBeats) < 1e-6);
      if (template.meter === "6/8") assert.equal(template.beatsPerBar, 2);
      sb.pickMelodyPhraseTemplate = () => template;
      for (const range of ["long-major", "long-minor"]) {
        for (const octave of ["single", "multi"]) {
          setModeLevel(state, "melody", range);
          state.settings.melodyOctaveMode = octave;
          state.settings.melodyStyle = template.steady ? "steady" : "rhythmic";
          const ex = generate(template.id);
          const slots = ex.melodySlots;
          assert.equal(slots.length, template.steps.length);
          assert.equal(slots.filter(s => s.barDivider).length, bars - 1);
          const midis = slots.map(s => s.playedMidi);
          assert.equal(Math.max(...midis) - Math.min(...midis) > 12, octave === "multi");
          assert.ok(slots.slice(0, 3).every(s => ["Do", "Mi", "Me", "Sol"].includes(s.syllable)));
          assert.ok(slots.every(s => s.midi >= ex.rootMidi && s.midi <= ex.rootMidi + 12 && (s.playedMidi - s.midi) % 12 === 0));
          const svg = sb.buildMelodyStaffSVG(ex);
          assert.ok(!/NaN|undefined/.test(svg));
          if (template.meter === "6/8") assert.match(svg, /data-beam="0-2"|data-beam="4-6"/);
        }
      }
    }
  });

  t.test("Harmonisch Moll: Notenbild und Leitton stimmen in allen Tonarten mit dem Klang überein", ctx => {
    ctx.resetAppState();
    const roots = getLex("HARMONIC_DATA").roots;
    const steps = sb.getSolfegeScaleSteps("minor", "harmonic-minor");
    const letters = getLex("NOTATION_LETTER_PC");
    for (const [keyCode, root] of Object.entries(roots)) {
      const key = sb.getMelodyNotationKey({ keyCode, tonality: "minor" });
      steps.forEach((step, degree) => {
        const midi = root.midi + step.semitones;
        const note = sb.spellMelodyPitch(midi, degree, key);
        assert.equal((note.octave + 1) * 12 + letters[note.letter] + note.accidental, midi);
        assert.equal(Boolean(note.shownAccidental), degree === 6, `${keyCode} ${step.key}`);
      });
    }
  });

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
    const helpers = { noteToMidi: getLex("noteToMidi"), chords: getLex("HARMONIC_DATA").chords || null, chordVoicing: sb.getChordQualityVoicing };
    const runs = ctx.iterations({ fast: 2, standard: 15, deep: 100 });
    const problems = [];
    let generated = 0;
    const modes = registryEntries();
    assert.ok(modes.length >= 36, `Registry unvollständig (${modes.length})`);
    // „Vorhin verwechselt, jetzt erkannt“ prüft alle Erfolge und Lernpfade. Einmal je Stufe läuft das echt mit, öfter
    // brächte es für die Aufgaben nichts Neues und kostete mehr Zeit als alle Generatoren zusammen
    const recordAchievementEvent = sb.recordAchievementEvent;
    let isAchievementDue = true;
    sb.recordAchievementEvent = (event) => {
      if (!isAchievementDue) return [];
      isAchievementDue = false;
      return recordAchievementEvent(event);
    };
    for (const [mode, spec] of modes) {
      for (const level of spec.levels) {
        isAchievementDue = true;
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
    const helpers = { noteToMidi: getLex("noteToMidi"), chords: getLex("HARMONIC_DATA").chords || null, chordVoicing: sb.getChordQualityVoicing };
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

  t.test("Eigenes Intervall-Training: Auch abwärts liegen alle Zieltöne in der gewählten Tonleiter, sonst fehlt ihr Name", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const SCALES = {
      ionian: [0, 2, 4, 5, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], lydian: [0, 2, 4, 6, 7, 9, 11],
      mixolydian: [0, 2, 4, 5, 7, 9, 10], aeolian: [0, 2, 3, 5, 7, 8, 10], locrian: [0, 1, 3, 5, 6, 8, 10],
      harm_minor: [0, 2, 3, 5, 7, 8, 11], mel_minor: [0, 2, 3, 5, 7, 9, 11]
    };
    const setTraining = (scale, scope, pool = null) => Object.assign(state.settings,
      { intervalDifficulty: 10, intervalCustomScale: scale, intervalCustomScope: scope, intervalCustomRoot: "2", intervalCustomPool: pool });
    for (const [scale, pcs] of Object.entries(SCALES)) {
      for (const scope of ["triad", "lower", "upper", "full"]) {
        setTraining(scale, scope);
        for (const mode of ["interval-melodic", "interval-melodic-down"]) {
          state.settings.mode = mode;
          for (let i = 0; i < 12; i++) {
            const ex = generate(`${scale} ${scope} ${mode}`);
            assert.ok(pcs.includes(sb.normalizePitchClass(ex.targetMidi - ex.effectiveRootMidi)), `${scale} ${scope} ${mode}: ${ex.reviewKey}`);
          }
        }
      }
    }
    setTraining("ionian", "full");
    assert.deepEqual([...sb.getActiveIntervalCustomPool("interval-melodic-down")], ["P1", "m2", "m3", "P4", "P5", "m6", "m7", "P8"]);
    assert.equal(sb.getIntervalCustomBadgeLabel("interval-melodic-down"), "D • Dur (Ionisch)");
    assert.match(sb.getIntervalCustomDownHint(), /Abwärts vom Grundton sind es andere Intervalle: /);
    // Selbst gewählt: große Terz und Quinte liegen nur aufwärts in Dur
    setTraining("ionian", "full", ["M3", "P5"]);
    assert.equal(sb.getIntervalCustomBadgeLabel("interval-melodic"), "D • Dur (Ionisch)");
    assert.equal(sb.getIntervalCustomBadgeLabel("interval-melodic-down"), "D • Eigene Auswahl");
    assert.equal(sb.getIntervalCustomDownHint(), "");
  });

  t.test("Prüfungen „Intervalle spielen“: Gefragt wird genau, was die Beschreibung nennt", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const all = [...getLex("INTERVAL_RANGE_LEVEL_POOLS")[13]];
    const expected = {
      midi_interval_l1: ["P1", "M3", "P5", "P8"], // „Prime, gr. Terz, Quinte & Oktave aufwärts“
      midi_interval_l2: all, // „Alle 12 Intervalle bis zur Oktave“
      midi_interval_l3: [...sb.getStandardIntervalKeys()] // „inkl. Tritonus, kleiner & großer None“
    };
    for (const [id, pool] of Object.entries(expected)) {
      sb.startCategoryExam("interval", id);
      const seen = new Set(), signs = new Set();
      for (let i = 0; i < 300; i++) {
        sb.generateMidiIntervalExercise();
        seen.add(state.currentExercise.reviewKey);
        if (state.currentExercise.reviewKey !== "P1") signs.add(state.currentExercise.directionSign);
      }
      assert.deepEqual([...seen].sort(), [...pool].sort(), id);
      assert.deepEqual([...signs].sort(), id === "midi_interval_l1" ? [1] : [-1, 1], id);
      state.exam = null;
    }
  });

  t.test("Kadenzen, Stufe 1: Jede angebotene Stufe kann am Schluss gefragt sein, auch der Trugschluss", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    for (const mode of ["cadence", "cadence-minor"]) {
      Object.assign(state.settings, { mode, difficulty: 1, cadencePos: "last" });
      const asked = new Set();
      let choices = [];
      for (let i = 0; i < 160; i++) {
        const ex = generate(`${mode}, Stufe 1`);
        asked.add(ex.targetItem.key);
        choices = ex.choices;
      }
      assert.deepEqual([...asked].sort(), [...choices].sort(), mode);
    }
  });

  t.test("Modi hören: Wendung und Akkordpendel passen nur zu einem der angebotenen Modi", { tier: "fast" }, () => {
    const modes = getLex("MODES_TRAINING_DATA");
    const fits = (offsets, key) => {
      const scale = new Set(modes[key].intervals.map(sb.normalizePitchClass));
      return offsets.every(offset => scale.has(sb.normalizePitchClass(offset)));
    };
    for (const [levels, getOffsets] of [[getLex("MODE_CHAR_LEVELS"), mode => mode.charTurn], [getLex("MODE_CADENCE_LEVELS"), mode => mode.vampOffsets.flat()]]) {
      for (const [level, { choices }] of Object.entries(levels)) {
        for (const key of choices) {
          const offsets = getOffsets(modes[key]);
          assert.deepEqual([...choices].filter(other => fits(offsets, other)), [key], `Stufe ${level}, ${key}: ${offsets}`);
        }
      }
    }
  });

  t.test("Akkorde lesen: In der Auswahl steht nur ein richtiger Name, auch bei Sus-Akkorden", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const tonesOf = key => {
      const { letter, acc, qualityKey } = sb.parseNotationChordChoiceKey(key);
      return sb.spellNotationChord(letter, acc, qualityKey).toneSpecs.map(tone => tone.pc).sort((a, b) => a - b).join();
    };
    const seen = new Set();
    for (const level of [1, 2, 3, 4]) {
      setModeLevel(state, "notation-chords", level);
      for (let i = 0; i < 60; i++) {
        for (const item of generate("Akkorde lesen").notationQueue) {
          const heard = item.chordTones.map(tone => tone.pc).sort((a, b) => a - b).join();
          assert.deepEqual([...item.choices].filter(key => tonesOf(key) === heard), [item.key], `${item.toneNames}: ${item.choices}`);
          seen.add(item.qualityKey);
        }
      }
    }
    assert.ok(seen.has("sus2") && seen.has("sus4") && seen.has("aug") && seen.has("dim7"));
  });

  t.test("Notenreihe: Ein Vorzeichen gilt weiter, danach steht vor der abweichenden Note ein eigenes Zeichen", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const drawn = item => item.isGrandMulti ? [...item.trebleTones, ...item.bassTones] : item.isChord ? item.chordTones : [item];
    let naturals = 0;
    const check = (ex, label) => {
      const valid = new Map();
      ex.notationQueue.flatMap(drawn).forEach(tone => {
        const place = `${tone.clefId}|${tone.staffStep}`;
        const sign = tone.shownAccidental;
        const read = sign === "nat" ? 0 : sign || (valid.has(place) ? valid.get(place) : tone.keySigAccidental);
        assert.equal(read, tone.accidental, `${label}: ${tone.displayName} ist nicht eindeutig zu lesen`);
        if (sign === "nat" && !tone.keySigAccidental) naturals++;
        valid.set(place, tone.accidental);
      });
    };
    for (const [mode, level] of [["notation-treble", 4], ["notation-bass", 4], ["notation-mixed", 4], ["notation-grand", 2], ["notation-grand", 5], ["notation-chords", 2]]) {
      for (const keyMode of ["none", "medium"]) {
        state.settings.notationKeyMode = keyMode;
        setModeLevel(state, mode, level);
        for (let i = 0; i < 12; i++) {
          const ex = generate(mode);
          check(ex, `${mode} ${level}`);
          for (let step = 0; step < 4; step++) {
            sb.shiftAndAdvanceNotationQueue(ex, "correct", "", "", "", null);
            check(ex, `${mode} ${level}, weitergerückt`);
          }
          assert.strictEqual(ex.targetItem, ex.notationQueue[0]);
        }
      }
    }
    assert.ok(naturals > 20, `zu wenige Fälle: ${naturals}`);
  });

  t.test("Symbole: Fine und Schlussstrich heißen beide „Ende“ und stehen nie als Falschantwort beieinander", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const asked = new Set();
    for (const level of [4, 5]) {
      setModeLevel(state, "notation-symbols", level);
      for (let i = 0; i < 400; i++) {
        const ex = generate("Symbole");
        const other = { fine: "final-barline", "final-barline": "fine" }[ex.termId];
        if (!other) continue;
        asked.add(ex.termId);
        assert.ok(!ex.choices.includes(other), `${ex.termId}: ${ex.choices}`);
      }
    }
    assert.equal(asked.size, 2);
  });

  // Aufgabenprüfung zu Dur/Moll: Einstieg und Dreiklänge auf Stufe 1, reproduzierbar über den Seed des Laufs
  const TRIAD_BY_STEPS = { "4,7": "maj", "3,7": "min", "3,6": "dim", "4,8": "aug" };
  const TRIAD_CASES = [["chord-arp-up", "CHORD_ENTRY_LEVEL"], ["chord-arp-up", 1], ["interval-chords", 1]];

  function sampleTriads(state, [mode, levelRef], chordRoot, count, afterTask = () => {}) {
    const level = typeof levelRef === "string" ? getLex(levelRef) : levelRef;
    setModeLevel(state, mode, level);
    state.settings.chordRoot = chordRoot;
    return Array.from({ length: count }, (_, i) => {
      const ex = generate(`${mode} L${level} Grundton ${chordRoot} #${i}`);
      afterTask(ex);
      return ex;
    });
  }

  t.test("Dreiklänge: Die Töne allein ergeben die Lösung, und sie steht immer zur Wahl", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const noteToMidi = getLex("noteToMidi");
    for (const triads of TRIAD_CASES) {
      for (const chordRoot of ["0", "random"]) {
        for (const ex of sampleTriads(state, triads, chordRoot, 60)) {
          const [root, ...upper] = ex.targetItem.notes.map(noteToMidi);
          const heard = TRIAD_BY_STEPS[upper.map(midi => midi - root).join(",")];
          assert.strictEqual(heard, ex.targetItem.key, `${ex.type} ${ex.targetItem.notes}`);
          assert.ok(ex.choices.includes(heard));
          assert.ok(root >= 56 && upper[1] <= 76, `Lage ${ex.targetItem.notes}`);
        }
      }
    }
  });

  // Fünf Standardabweichungen: Bei rund 70 Vergleichen je Lauf schlüge die Prüfung mit vier etwa bei jedem 200. Startwert
  // grundlos an, mit fünf bei etwa jedem 10.000. Die Stichproben sind dafür so groß, dass sie Abweichungen gleich fein bemerkt
  const nearShare = ctx => (hits, n, expected, label) => assert.ok(
    Math.abs(hits / n - expected) < 5 * Math.sqrt(expected * (1 - expected) / n), `${label}: ${hits} von ${n} (Seed ${ctx.seed})`);

  t.test("Dreiklänge: neutral gezogen sind alle gleich häufig, unabhängig vom Grundton und auch zweimal hintereinander", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const near = nearShare(ctx);
    for (const triads of TRIAD_CASES) {
      const keys = [];
      const roots = [];
      sampleTriads(state, triads, "random", 1250).forEach(ex => {
        keys.push(ex.targetItem.key);
        roots.push(ex.targetItem.rootMidi);
      });
      const pool = [...state.currentExercise.choices];
      const label = triads.join(" ");
      pool.forEach(key => near(keys.filter(k => k === key).length, keys.length, 1 / pool.length, `${label} ${key}`));
      near(keys.filter((k, i) => i && k === keys[i - 1]).length, keys.length, 1 / pool.length, `${label} direkte Wiederholung`);
      new Set(roots).forEach(root => {
        const here = keys.filter((k, i) => roots[i] === root);
        near(here.filter(k => k === "maj").length, here.length, 1 / pool.length, `${label} Dur auf ${root}`);
      });
    }
  });

  // ---------- Ausgangston der melodischen Intervalle in drei Schritten ----------

  const MELODIC = ["interval-melodic", "interval-melodic-down"];
  const FREE_ROOTS = { "interval-melodic": Array.from({ length: 12 }, (_, i) => 53 + i), "interval-melodic-down": Array.from({ length: 12 }, (_, i) => 66 + i) };
  const NEAR_ROOTS = { "interval-melodic": [53, 55, 60], "interval-melodic-down": [67, 72, 77] };
  const ONLY_C = { "interval-melodic": [60], "interval-melodic-down": [72] };

  function setupMelodicRoots(ctx, mode, stats = {}, level = 1) {
    const state = ctx.resetAppState();
    ctx.dom().el("appToast").classList.add("hidden");
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    setModeLevel(state, mode, level);
    state.profile.intervalRootChangeSeen = true;
    state.profile.levelStats = Object.fromEntries(Object.entries(stats).map(([key, solved]) => [key, [solved, 0, 1, 1, 0, 0, 0, 0]]));
    return state;
  }
  function drawMelodicRoots(count = 240) {
    const roots = Array.from({ length: count }, (_, i) => generate(`Ausgangston #${i}`).effectiveRootMidi);
    return { all: [...new Set(roots)].sort((a, b) => a - b), repeats: roots.some((r, i) => i && r === roots[i - 1]) };
  }

  t.test("Ausgangston der Intervalle: erst nur C, nach 5 Aufgaben C, F und G, nach 15 alle", { tier: "fast" }, (ctx) => {
    for (const mode of MELODIC) {
      for (const [solved, expected] of [[0, ONLY_C], [4, ONLY_C], [5, NEAR_ROOTS], [14, NEAR_ROOTS], [15, FREE_ROOTS], [75, FREE_ROOTS]]) {
        setupMelodicRoots(ctx, mode, solved ? { [`${mode}:1`]: solved } : {});
        const { all, repeats } = drawMelodicRoots();
        assert.deepStrictEqual(all, expected[mode], `${mode} nach ${solved}`);
        assert.strictEqual(repeats, expected === ONLY_C, `${mode} nach ${solved}: jede Aufgabe ein anderer Ausgangston`);
      }
      // Andere Stufe oder Richtung fängt nicht wieder bei C an, gleichzeitige Intervalle zählen nicht mit
      setupMelodicRoots(ctx, mode, { "interval-melodic:1": 15 }, 7);
      assert.deepStrictEqual(drawMelodicRoots().all, FREE_ROOTS[mode]);
      setupMelodicRoots(ctx, mode, { "interval-harmonic:1": 40 });
      assert.deepStrictEqual(drawMelodicRoots(30).all, ONLY_C[mode]);
      // Wer eine Stufe sicher kann oder den Kurztest bestanden hat, übt gleich mit allen
      setupMelodicRoots(ctx, mode).profile.levelStats = { "interval-melodic:2": [40, 1048575, 1, 2, 1, 0, 0, 0] };
      assert.deepStrictEqual(drawMelodicRoots().all, FREE_ROOTS[mode]);
      setupMelodicRoots(ctx, mode).profile.pathChecks = { "interval-melodic:1": [1, 20] };
      assert.deepStrictEqual(drawMelodicRoots().all, FREE_ROOTS[mode]);
    }
  });

  t.test("Ausgangston der Intervalle: Prüfung, eigenes Training und Grundton-Fläche bleiben wie bisher", { tier: "fast" }, (ctx) => {
    const exam = setupMelodicRoots(ctx, "interval-melodic");
    exam.exam = { ...exam.exam, active: true };
    assert.deepStrictEqual(drawMelodicRoots().all, FREE_ROOTS["interval-melodic"]);
    exam.exam.active = false;
    const custom = setupMelodicRoots(ctx, "interval-melodic", {}, 10);
    assert.deepStrictEqual(drawMelodicRoots().all, FREE_ROOTS["interval-melodic"], "„Zufall“ ist dort gewählt");
    custom.settings.intervalCustomRoot = "2";
    assert.deepStrictEqual(drawMelodicRoots(20).all, [62]);
    setupMelodicRoots(ctx, "interval-drone");
    assert.deepStrictEqual(drawMelodicRoots().all, FREE_ROOTS["interval-melodic"]);
  });

  t.test("Ausgangston der Intervalle: Der Wechsel wird genau einmal angekündigt, vorher bleibt es bei C", { tier: "standard" }, (ctx) => {
    const state = setupMelodicRoots(ctx, "interval-melodic", { "interval-melodic:1": 4 });
    state.profile.intervalRootChangeSeen = false;
    const toast = ctx.dom().el("appToast");
    const toasts = [];
    const original = sb.showAppToast;
    sb.showAppToast = msg => toasts.push(msg);
    const staysOnC = label => {
      assert.deepStrictEqual(drawMelodicRoots(12).all, [60], label);
      assert.strictEqual(toasts.length, 0, label);
    };
    try {
      state.currentView = "exercise";
      staysOnC("vor der sechsten Aufgabe");
      state.profile.levelStats["interval-melodic:1"][0] = 5;
      state.currentView = "home";
      staysOnC("außerhalb der Übung");
      state.currentView = "exercise";
      toast.classList.remove("hidden");
      staysOnC("unter einer anderen Meldung");
      toast.classList.add("hidden");
      const ex = generate("Ankündigung");
      assert.notStrictEqual(ex.effectiveRootMidi, 60);
      assert.strictEqual(ex.announcesRootChange, true, "playNextExercise lässt Zeit zum Lesen");
      assert.match(toasts[0], /Ab jetzt wechselt der Ausgangston/);
      assert.strictEqual(sb.sanitizeUserProfile(state.profile).intervalRootChangeSeen, true, "gilt auch nach einem Neustart");
      drawMelodicRoots(20);
      assert.strictEqual(toasts.length, 1);
    } finally {
      sb.showAppToast = original;
    }
  });

  // Aufgabenprüfung zu Quarte und Quinte: „Intervalle bis zur Quinte“ in „Musiklehre & Gehör · Grundstufe“
  t.test("Intervalle bis zur Quinte: Lösung aus den Tönen eindeutig, gleich häufig, unabhängig vom Ausgangston", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const noteToMidi = getLex("noteToMidi");
    setModeLevel(state, "interval-melodic", 11);
    state.profile.intervalRootChangeSeen = true;
    state.profile.levelStats = { "interval-melodic:1": [15, 0, 1, 1, 0, 0, 0, 0] }; // ab hier wechselt der Ausgangston frei
    const bySemitones = { 1: "m2", 2: "M2", 3: "m3", 4: "M3", 5: "P4", 7: "P5" };
    const count = 3750;
    const near = nearShare(ctx);
    const drawn = Array.from({ length: count }, (_, i) => {
      const ex = generate(`interval-melodic L11 #${i}`);
      const [low, high] = ex.targetItem.notes.map(noteToMidi);
      assert.strictEqual(bySemitones[high - low], ex.targetItem.key);
      assert.strictEqual([...ex.choices].sort().join(), "M2,M3,P4,P5,m2,m3");
      assert.ok(low >= 53 && low <= 64, `Lage ${low}`);
      return { key: ex.targetItem.key, low };
    });
    for (const key of Object.values(bySemitones)) near(drawn.filter(d => d.key === key).length, count, 1 / 6, key);
    near(drawn.filter((d, i) => i && d.key === drawn[i - 1].key).length, count, 1 / 6, "direkte Wiederholung");
    const pair = drawn.filter(d => d.key === "P4" || d.key === "P5");
    for (let low = 53; low <= 64; low++) {
      const here = pair.filter(d => d.low === low);
      near(here.filter(d => d.key === "P4").length, here.length, 0.5, `Quarte auf ${low}`);
    }
  });

  t.test("Dur oder Moll: Wiederholung von Fehlern lohnt keine feste Strategie, und in Prüfungen wirkt sie nicht", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const noteAnswer = getLex("noteSessionReviewAnswer");
    let last = "maj";
    let missed = "maj";
    const other = key => key === "maj" ? "min" : "maj";
    const strategies = {
      "immer Dur": () => "maj",
      "abwechselnd zur vorigen Lösung": () => other(last),
      "zuletzt verfehlte Lösung": () => missed
    };
    for (const [name, guess] of Object.entries(strategies)) {
      state.profile.reviewWeights = {};
      let hits = 0;
      sampleTriads(state, TRIAD_CASES[0], "0", 500, ex => {
        const answer = guess();
        const key = ex.targetItem.key;
        if (answer === key) hits += 1;
        else {
          noteAnswer(ex, false, answer);
          missed = key;
        }
        noteAnswer(ex, true);
        last = key;
      });
      assert.ok(hits / 500 < 0.6, `${name}: ${hits} von 500 auf Anhieb (Seed ${ctx.seed})`);
    }
    state.profile.reviewWeights = { "chord-arp-up": { min: [4, sb.getReviewWeightDay()] } };
    const countMinor = () => sampleTriads(state, TRIAD_CASES[0], "0", 400).filter(ex => ex.targetItem.key === "min").length;
    assert.ok(countMinor() > 280, "beim Üben kommt das Schwierige öfter");
    state.exam = { ...state.exam, active: true };
    const inExam = countMinor();
    state.exam.active = false;
    assert.ok(inExam > 160 && inExam < 240, `Prüfung bleibt neutral (${inExam} von 400)`);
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

  t.test("Moll-Melodien und Diktate: keine übermäßige Sekunde, der Leitton bleibt", { tier: "standard" }, (ctx) => {
    ctx.resetAppState();
    const state = getLex("state");
    const n = ctx.iterations({ fast: 20, standard: 120, deep: 800 });
    // Tonstufen in Halbtönen über dem Grundton: Le = 8, Ti = 11
    const check = (degrees, label) => {
      const pcs = degrees.map(d => ((d % 12) + 12) % 12);
      pcs.forEach((pc, i) => {
        const pair = i && [pcs[i - 1], pc].sort((a, b) => a - b).join("/");
        assert.notEqual(pair, "8/11", `${label}: ${pcs.join(" ")}`);
      });
      return pcs.includes(11);
    };
    const soundingMidis = (sig, bars) => {
      const midis = [];
      let tied = false;
      sb.resolveMelodyDictationBars(sig, bars, { clefId: "treble", draftMode: false }).forEach(bar => bar.forEach(ev => {
        if (ev.kind === "note" && !tied) midis.push(ev.note.midi);
        tied = ev.kind === "note" && Boolean(ev.tiedToNext);
      }));
      return midis;
    };
    for (const range of ["harmonic-minor", "long-minor"]) {
      for (const style of ["steady", "rhythmic", "dictation"]) {
        for (const octaveMode of ["single", "multi"]) {
          let leading = 0;
          for (let i = 0; i < n; i++) {
            state.setMode("melody");
            state.setMelodyConfig(range, "fixed", octaveMode, style);
            sb.generateMelodyExercise(60);
            const slots = state.currentExercise.melodySlots;
            if (check(slots.map(s => s.midi - 60), `${range}/${style}/${octaveMode}`)) leading++;
          }
          assert.ok(leading > 0, `${range}/${style}/${octaveMode}: Leitton kommt nicht mehr vor`);
        }
      }
    }
    for (const level of [5, 6]) {
      for (const sig of ["none", "Eb", "E"]) {
        for (let i = 0; i < n; i++) {
          const ex = sb.createMelodyDictationExercise({ level, keySignatureId: sig, minor: true });
          const label = `Melodiediktat Stufe ${level} (${sig})`;
          assert.ok(check(soundingMidis(sig, ex.targetBars).map(m => m - ex.rootMidi), label), `${label}: Leitton fehlt`);
        }
      }
    }
    // Melodielücken nutzen denselben Generator
    const pool = [...sb.getSolfegeScaleSteps("minor", "harmonic-minor")];
    for (const wide of [false, true]) {
      for (let i = 0; i < n; i++) {
        check([...sb.generateLongMelodySteps(pool, 12, wide)].map(e => e.step.semitones), `Lange Phrase (${wide ? "weit" : "eng"})`);
      }
    }
  });
};
