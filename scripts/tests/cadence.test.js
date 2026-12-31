// Kadenzen (B6): Schlussarten (Ganz-, Halb-, Trug-, Plagalschluss) in Dur und Moll, Kadenz-Umkehrungen
// (Stufe 5: I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶, V⁶₅ bzw. Moll-Entsprechungen) und Funktionssymbole als Anzeige-Option.
// Abgesichert: unveränderte Stufen 1–4, Prüfungsvorlagen & Lernpfade, exakte Basstöne & Satz-Invarianten über
// alle 12 Tonarten, Generator-Invarianten (Ziel eindeutig am letzten Akkordpaar), Fortschritts- & Streak-Schlüssel,
// Sitzungs-Gedächtnis, Entdecker-Sperren, Speichern/Laden (Profil-Migration, Export/Import, Übungsstand, Mix,
// Hausaufgabe), Prüfung inkl. Rückschau sowie Wiedergabe, Fehlervergleich, Nur-Hören und Abbruch (Audio-Spion).
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  const ROOT_KEYS = ["C", "G", "D", "F", "Bb", "Eb", "Ab", "A", "E", "B", "F#", "Db"];
  const pc = m => ((m % 12) + 12) % 12;

  function setupPlayback(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    state.currentView = "exercise";
    state.settings.loop = false;
    state.settings.autoNextAfterCorrect = false;
    return { state, timers, engine, spy };
  }

  t.suite("cadence");

  t.test("Bestand unverändert: Stufen 1–4, Muster, Registry, Prüfungsvorlagen & Lernpfade", (ctx) => {
    const state = ctx.resetAppState();
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    for (const mode of ["cadence", "cadence-minor"]) {
      assert.deepEqual([...registry[mode].levels], [1, 2, 3, 4, 5]);
      assert.equal(registry[mode].explorerMaxLevel, 2, "Entdecker-Grenze unverändert");
      assert.deepEqual([...registry[mode].dailyRoundLevels], [1, 2, 3, 4], "Tagesrunde ohne Stufe 5");
      assert.equal(registry[mode].levelSettingKey, "difficulty");
    }
    // Pools der Stufen 1–4 exakt wie zuvor
    assert.deepEqual([...sb.getCadencePoolForLevel(1, false)], ["I", "IV", "V", "vi"]);
    assert.deepEqual([...sb.getCadencePoolForLevel(2, false)], ["I", "ii", "iii", "IV", "V", "vi"]);
    assert.deepEqual([...sb.getCadencePoolForLevel(3, false)], ["I", "ii", "IV", "V", "V7", "vi", "V/V"]);
    assert.deepEqual([...sb.getCadencePoolForLevel(4, false)], ["I", "ii", "iii", "IV", "V", "V7", "vi", "V/V", "bII7"]);
    assert.deepEqual([...sb.getCadencePoolForLevel(1, true)], ["i", "iv", "V", "VI"]);
    assert.deepEqual([...sb.getCadencePoolForLevel(2, true)], ["i", "iio", "III", "iv", "v", "V", "VI", "VII"]);
    assert.deepEqual([...sb.getCadencePoolForLevel(3, true)], ["i", "iio", "iv", "V", "V7", "VI", "V/V", "N6"]);
    assert.deepEqual([...sb.getCadencePoolForLevel(4, true)], ["i", "ii7b5", "III", "iv", "V7", "VI", "VII", "V/V", "bII7"]);

    // Stufen 1–4 erzeugen weiter Grundstellungs-Akkorde aus buildChordNotes (Satz & Bass wie bisher)
    const degrees = getLex("HARMONIC_DATA").degrees;
    for (const mode of ["cadence", "cadence-minor"]) {
      for (const pos of ["last", "random"]) {
        for (let lvl = 1; lvl <= 4; lvl++) {
          state.setMode(mode);
          state.setDifficulty(lvl);
          state.setCadencePos(pos);
          for (let i = 0; i < 8; i++) {
            sb.generateExercise();
            const ex = state.currentExercise;
            assert.equal(ex.type, "cadence");
            assert.equal(ex.voiceLed, undefined, `${mode} L${lvl}: kein neuer Satz in Bestandsstufen`);
            assert.ok(sb.getCadencePoolForLevel(lvl, mode === "cadence-minor").includes(ex.targetItem.key));
            const root = getLex("HARMONIC_DATA").roots[state.currentKey].midi;
            ex.bars.forEach(bar => {
              const n = sb.buildChordNotes(root, degrees[bar.key]);
              assert.deepEqual([...bar.notes], [...n.chordNotes]);
              assert.equal(bar.bass, n.bassNote);
              assert.equal(degrees[bar.key].upper, undefined, "keine Umkehrungs-Stufe in Stufe 1–4");
            });
            assert.equal(sb.getPracticeNodeKeyFromSettings(), `${mode}:${lvl}:${pos}`);
          }
        }
      }
    }

    // Prüfungsvorlagen cadence_l1–l4 / cadence_minor_l1–l4 unverändert
    const presets = getLex("EXAM_CATEGORY_LEVELS").cadence.presets;
    const byId = id => presets.find(p => p.id === id);
    const expected = [
      [1, "last", "fixed"], [2, "last", "easy"], [3, "random", "easy"], [4, "random", "all"]
    ];
    expected.forEach(([d, pos, km], i) => {
      const major = byId(`cadence_l${i + 1}`);
      const minor = byId(`cadence_minor_l${i + 1}`);
      assert.deepEqual([...major.modes], ["cadence"]);
      assert.deepEqual([...minor.modes], ["cadence-minor"]);
      assert.deepEqual({ ...major.apply }, { difficulty: d, cadencePos: pos, keyMode: km });
      assert.deepEqual({ ...minor.apply }, { difficulty: d, cadencePos: pos, keyMode: km });
      assert.equal(major.examGroup, undefined);
    });
    // Neue prüfungsnahe Vorlagen: eigener Abschnitt, im Entdecker-Modus ausgeblendet
    for (const id of ["cadence_endings_open", "cadence_endings_three", "cadence_endings_all", "cadence_inversions"]) {
      assert.equal(byId(id)?.examGroup, "range", id);
    }
    state.settings.explorerMode = true;
    assert.ok(sb.filterExplorerExamPresets("cadence", presets).every(p => p.examGroup !== "range"));
    state.settings.explorerMode = false;

    // Lernpfade: bestehende Kadenz-Schritte unverändert (Stufen 1–2, Prüfung cadence_l1)
    const pathSteps = getLex("LEARNING_PATHS").filter(p => !["advanced-music", "entrance-ear", "jazz-ear"].includes(p.id)).flatMap(p => sb.getLearningPathSteps(p).map(e => e.step));
    const cadSteps = pathSteps.filter(s => s.mode === "cadence" || s.mode === "cadence-minor");
    assert.ok(cadSteps.length >= 3);
    assert.ok(cadSteps.every(s => [1, 2].includes(s.level)));
    assert.ok(pathSteps.some(s => s.kind === "exam" && s.preset === "cadence_l1"));
  });

  t.test("Umkehrungen: exakter Basston, Satzregeln & Tonumfang über alle 12 Tonarten (Dur & Moll)", () => {
    const degrees = getLex("HARMONIC_DATA").degrees;
    const roots = getLex("HARMONIC_DATA").roots;
    // Erwarteter Basston als Halbtonabstand zur Tonika
    const BASS = { I6: 4, I64: 7, ii6: 5, ii65: 5, V6: 11, V65: 11, i6: 3, i64: 7, iio6: 5, ii7b5_65: 5 };
    for (const key of ROOT_KEYS) {
      const root = roots[key].midi;
      for (const [deg, off] of Object.entries(BASS)) {
        const def = degrees[deg];
        const n = sb.buildChordNotes(root, def);
        const bass = sb.noteToMidi(n.bassNote);
        const upper = [...n.chordNotes].map(sb.noteToMidi);
        assert.equal(pc(bass), pc(root + off), `${key} ${deg}: Basston`);
        assert.ok(bass < Math.min(...upper) - 2, `${key} ${deg}: Bass liegt unter den Oberstimmen`);
        assert.ok(bass <= 57 && bass >= 33, `${key} ${deg}: Basslage ${n.bassNote}`);
        // Leitton im Bass (V⁶, V⁶₅) wird nicht verdoppelt; Terz im Bass (I⁶, i⁶) ebenso nicht
        if (["V6", "V65", "I6", "i6"].includes(deg)) {
          assert.ok(!upper.some(m => pc(m) === pc(bass)), `${key} ${deg}: Basston verdoppelt`);
        }
        // Akkordtöne vollständig (Basston + Oberstimmen = Akkord der Stufe)
        const chordPcs = new Set(sb.getCadenceDegreeChordOffsets(def).map(o => pc(root + def.semitones + o)));
        const sounding = new Set([bass, ...upper].map(pc));
        assert.deepEqual([...sounding].sort(), [...chordPcs].sort(), `${key} ${deg}: Akkordtöne`);
      }
    }
    // Funktions-Schreibweisen der neuen Stufen
    assert.equal(getLex("DEGREE_FUNCTION_SYMBOLS").I6, "T₃");
    assert.equal(getLex("DEGREE_FUNCTION_SYMBOLS").I64, "D⁶₄");
    assert.equal(getLex("DEGREE_FUNCTION_SYMBOLS").ii65, "S⁶₅");
    assert.equal(getLex("DEGREE_FUNCTION_SYMBOLS").V65, "D⁷₃");
  });

  t.test("Satz (voiceCadenceProgression): Basston, Lage, keine offenen Parallelen in allen Vorlagen", () => {
    const roots = getLex("HARMONIC_DATA").roots;
    const degrees = getLex("HARMONIC_DATA").degrees;
    const problems = [];
    const progressions = [];
    for (const ending of ["authentic", "half", "deceptive", "plagal"]) {
      for (const ton of ["major", "minor"]) {
        sb.getCadenceEndingPatterns(ending, 4, ton).forEach(p => progressions.push([...p]));
      }
    }
    for (const target of getLex("CADENCE_INVERSION_POOLS").major) {
      for (let idx = 0; idx < 4; idx++) {
        sb.listCadenceInversionPatterns(target, idx).slice(0, 20).forEach(p => {
          progressions.push([...p]);
          progressions.push(p.map(sb.toMinorCadenceKey));
        });
      }
    }
    for (const key of ROOT_KEYS) {
      const root = roots[key].midi;
      for (const keys of progressions) {
        const v = sb.voiceCadenceProgression(keys, root);
        v.forEach((chord, i) => {
          const def = degrees[keys[i]];
          const lbl = `${key} ${keys.join("-")} #${i}`;
          if (pc(chord.bassMidi) !== pc(root + def.bassOffset)) problems.push(`${lbl}: Bass`);
          if (chord.bassMidi < 40 || chord.bassMidi > 57) problems.push(`${lbl}: Basslage ${chord.bassMidi}`);
          if (chord.midis.length !== 3) problems.push(`${lbl}: ${chord.midis.length} Oberstimmen`);
          if (chord.midis[0] - chord.bassMidi < 5) problems.push(`${lbl}: Oberstimmen zu nah am Bass`);
          if (Math.max(...chord.midis) > 79 || Math.min(...chord.midis) < 53) problems.push(`${lbl}: Lage ${chord.midis}`);
          if (sb.midiToNote(chord.bassMidi) !== chord.bass) problems.push(`${lbl}: Tonname Bass`);
          // Leitton nie verdoppelt, auch nicht im Bass
          const all = [chord.bassMidi, ...chord.midis];
          if (["V", "V7", "V6", "V65"].includes(keys[i]) && all.filter(m => pc(m - root) === 11).length !== 1) problems.push(`${lbl}: Leitton verdoppelt`);
          if (i > 0) {
            const prev = [v[i - 1].bassMidi, ...v[i - 1].midis];
            // Oberstimmen bewegen sich ruhig (Summe der Wege ≤ 2 Oktaven)
            const moved = chord.midis.reduce((s, m, j) => s + Math.abs(m - v[i - 1].midis[j]), 0);
            if (moved > 24) problems.push(`${lbl}: Sprung ${moved}`);
            // Trugschluss: Der Bass steigt einen Schritt, in Dur einen Ganzton, in Moll einen Halbton. Der Leitton in der
            // Oberstimme steigt zum Grundton
            const step = { vi: 2, VI: 1 }[keys[i]];
            if (step && ["V", "V7"].includes(keys[i - 1])) {
              if (all[0] - prev[0] !== step) problems.push(`${lbl}: Trugschluss-Bass ${prev[0]}–${all[0]}`);
              if (pc(prev[3] - root) === 11 && all[3] !== prev[3] + 1) problems.push(`${lbl}: Trugschluss-Leitton ${prev[3]}–${all[3]}`);
            }
            for (let a = 0; a < 4; a++) {
              // Keine übermäßige Sekunde zwischen kleiner Sexte und Leitton (in c-Moll As–H)
              const ends = [prev[a], all[a]].map(m => pc(m - root)).sort((x, y) => x - y).join();
              if (a && ends === "8,11" && Math.abs(all[a] - prev[a]) === 3) problems.push(`${lbl}: übermäßige Sekunde ${prev[a]}–${all[a]}`);
              for (let b = a + 1; b < 4; b++) {
                const same = (all[a] - prev[a]) * (all[b] - prev[b]) > 0;
                const gap = pc(prev[b] - prev[a]);
                if (same && [0, 7].includes(gap) && pc(all[b] - all[a]) === gap) problems.push(`${lbl}: Parallelen ${prev[a]}/${prev[b]}–${all[a]}/${all[b]}`);
              }
            }
          }
        });
      }
    }
    assert.ok(progressions.length > 100, `nur ${progressions.length} Folgen geprüft`);
    assert.deepEqual(problems.slice(0, 20), [], problems.slice(0, 20).join("\n"));
  });

  t.test("Stufe 5: Generator, Fortschritts-Schlüssel, Sitzungs-Gedächtnis & Entdecker-Sperre", (ctx) => {
    const state = ctx.resetAppState();
    sb.renderUI = () => {};
    const rounds = ctx.iterations({ fast: 10, standard: 60, deep: 300 });
    for (const mode of ["cadence", "cadence-minor"]) {
      const isMinor = mode === "cadence-minor";
      for (const pos of ["last", "random"]) {
        state.setMode(mode);
        state.setDifficulty(5);
        state.setCadencePos(pos);
        const seenTargets = new Set();
        for (let i = 0; i < rounds; i++) {
          sb.generateExercise();
          const ex = state.currentExercise;
          assert.equal(ex.type, "cadence");
          assert.equal(ex.voiceLed, true);
          assert.equal(ex.bars.length, 4);
          assert.deepEqual([...ex.choices], [...sb.getCadencePoolForLevel(5, isMinor)]);
          assert.ok(ex.choices.includes(ex.targetItem.key));
          assert.equal(ex.reviewKey, ex.targetItem.key);
          assert.equal(ex.reviewScope, mode);
          if (pos === "last") assert.equal(ex.targetIndex, 3);
          const tonic = isMinor ? "i" : "I";
          if (ex.targetIndex > 0) assert.equal(ex.bars[0].key, tonic, "Takt 1 = Tonika");
          else assert.ok(ex.bars.slice(1).some(b => b.key === tonic));
          // Quartsextvorhalt löst sich immer in die Dominante auf und steht nie am Schluss
          ex.bars.forEach((b, j) => {
            if (b.key === "I64" || b.key === "i64") {
              assert.ok(j < 3 && ["V", "V7"].includes(ex.bars[j + 1].key), `Quartsextvorhalt ohne Auflösung: ${ex.bars.map(x => x.key)}`);
            }
          });
          seenTargets.add(ex.targetItem.key);
          assert.equal(sb.getPracticeNodeKeyFromSettings(), `${mode}:5:${pos}`);
        }
        // Inversionen werden tatsächlich abgefragt
        const invTargets = [...seenTargets].filter(k => getLex("HARMONIC_DATA").degrees[k].upper);
        assert.ok(invTargets.length >= 3, `${mode} ${pos}: zu wenige Umkehrungs-Ziele (${[...seenTargets]})`);
      }
    }
    // Kategorie-Knopf und Einstellung ergeben denselben Fortschritts-Schlüssel
    assert.equal(sb.getExerciseProgressNodeKey({ dataset: { launchCadence: "5", cadencePos: "random", cadenceTonality: "minor" } }), "cadence-minor:5:random");
    // Entdecker: Stufe 5 gesperrt, Stufe 2 erlaubt
    assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchCadence: "5", cadenceTonality: "major" } }, "cadence"), false);
    assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchCadence: "2", cadenceTonality: "major" } }, "cadence"), true);
    // Sitzungs-Gedächtnis bringt eine verwechselte Umkehrung zurück
    state.setMode("cadence");
    state.setDifficulty(5);
    state.setCadencePos("random");
    let backOk = 0;
    for (let run = 0; run < 10; run++) {
      sb.generateExercise();
      const missed = state.currentExercise;
      sb.getSessionReviewBucket(missed.reviewScope, false)?.clear();
      sb.noteSessionReviewAnswer(missed, false);
      for (let i = 1; i <= 6; i++) {
        sb.generateExercise();
        const ex = state.currentExercise;
        sb.noteSessionReviewAnswer(ex, true);
        if (ex.targetItem.key === missed.reviewKey && i > 1) { backOk++; break; }
      }
    }
    assert.ok(backOk >= 8, `Verwechseltes kam nur ${backOk}/10 Mal zurück`);
  });

  t.test("Schlussarten: Stufen, eindeutige Ziel-Schlussart, Moll mit Dur-Dominante, Schlüssel & Entdecker", (ctx) => {
    const state = ctx.resetAppState();
    sb.renderUI = () => {};
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    for (const mode of ["cadence-endings", "cadence-endings-minor"]) {
      assert.equal(registry[mode].category, "cadence");
      assert.deepEqual([...registry[mode].levels], [1, 2, 3, 4]);
      assert.equal(registry[mode].explorerMaxLevel, null, "im Entdecker-Modus ausgeblendet");
      assert.equal(registry[mode].dailyRoundLevels, null, "nicht in der Tagesrunde");
      assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchCadenceEnding: "1", cadenceTonality: "major" } }, "cadence"), false);
    }
    assert.ok(!getLex("EXPLORER_MODE_POLICY").allowedSections.cadence.includes("major-endings"));
    const expectedPools = { 1: ["authentic", "half"], 2: ["authentic", "half", "deceptive"], 3: ["authentic", "half", "deceptive", "plagal"], 4: ["authentic", "half", "deceptive", "plagal"] };
    const rounds = ctx.iterations({ fast: 8, standard: 40, deep: 200 });
    for (const mode of ["cadence-endings", "cadence-endings-minor"]) {
      const isMinor = mode === "cadence-endings-minor";
      for (let lvl = 1; lvl <= 4; lvl++) {
        state.setMode(mode);
        state.setCadenceEndingDifficulty(lvl);
        state.settings.keyMode = "all";
        const seen = new Set();
        let usedInversion = false;
        for (let i = 0; i < rounds; i++) {
          sb.generateExercise();
          const ex = state.currentExercise;
          const lbl = `${mode} L${lvl} ${ex.degreeKeys.join("-")}`;
          assert.equal(ex.type, "cadence-ending");
          assert.equal(ex.tonality, isMinor ? "minor" : "major");
          assert.deepEqual([...ex.choices], expectedPools[lvl]);
          assert.ok(ex.choices.includes(ex.targetItem.key), lbl);
          assert.equal(ex.reviewKey, ex.targetItem.key);
          assert.equal(ex.reviewScope, mode);
          assert.deepEqual([...ex.hiddenIndices], [2, 3]);
          // Die Schlussart ist allein am letzten Akkordpaar eindeutig erkennbar
          assert.equal(sb.classifyCadenceEnding(ex.degreeKeys), ex.targetItem.key, `${lbl}: Schlussart`);
          assert.deepEqual([...ex.bars.map(b => b.key)], [...ex.degreeKeys]);
          const [a, b] = ex.degreeKeys.slice(2);
          if (isMinor) {
            // Moll: immer Dur-Dominante (Leitton) vor Ganz-, Halb- und Trugschluss
            assert.ok(!ex.degreeKeys.includes("v"), `${lbl}: Moll-Dominante`);
            assert.ok(ex.degreeKeys.every(k => !["I", "IV", "vi", "ii", "iii"].includes(k)), `${lbl}: Dur-Stufe in Moll`);
          }
          if (ex.targetItem.key === "authentic") assert.ok(["V", "V7"].includes(a) && b === (isMinor ? "i" : "I"), lbl);
          if (ex.targetItem.key === "half") assert.equal(b, "V", lbl);
          if (ex.targetItem.key === "deceptive") assert.ok(["V", "V7"].includes(a) && b === (isMinor ? "VI" : "vi"), lbl);
          if (ex.targetItem.key === "plagal") assert.ok(["IV", "iv"].includes(a) && b === (isMinor ? "i" : "I"), lbl);
          // Keine Akkordwiederholung, Quartsextvorhalt löst immer nach V auf
          ex.degreeKeys.forEach((k, j) => {
            if (j > 0) assert.notEqual(k, ex.degreeKeys[j - 1], `${lbl}: Wiederholung`);
            if (k === "I64" || k === "i64") assert.ok(["V", "V7"].includes(ex.degreeKeys[j + 1]), `${lbl}: Vorhalt`);
          });
          // Stufen 1–3 nur Grundstellung (Moll: ii°⁶ als Subdominant-Kontext erlaubt)
          const inv = [...ex.degreeKeys.filter(k => getLex("HARMONIC_DATA").degrees[k].upper && k !== "iio6")];
          if (lvl < 4) assert.deepEqual(inv, [], `${lbl}: Umkehrung vor Stufe 4`);
          else if (inv.length) usedInversion = true;
          if (lvl === 1) assert.ok(!ex.degreeKeys.includes("V7"), `${lbl}: V7 erst ab Stufe 2`);
          seen.add(ex.targetItem.key);
          assert.equal(sb.getPracticeNodeKeyFromSettings(), `${mode}:${lvl}`);
        }
        assert.deepEqual([...seen].sort(), [...expectedPools[lvl]].sort(), `${mode} L${lvl}: alle Schlussarten kommen vor`);
        if (lvl === 4) assert.ok(usedInversion, `${mode} L4: keine Umkehrungen`);
      }
    }
    // Kategorie-Knopf ↔ Einstellung, Streak-Schlüssel je Stufe
    assert.equal(sb.getExerciseProgressNodeKey({ dataset: { launchCadenceEnding: "3", cadenceTonality: "minor" } }), "cadence-endings-minor:3");
    state.setMode("cadence-endings-minor");
    state.setCadenceEndingDifficulty(3);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), "cadence-endings-minor:3");
    assert.equal(sb.getExerciseStreakScopeKey(), "cadence-endings-minor:3");
    assert.ok(getLex("LEVEL_STATS_KEY_RE").test("cadence-endings-minor:4"));
    // Schnellstart-Folgen enthalten die neuen Abschnitte
    const seqs = getLex("AUTO_QUICK_MIX_SEQUENCES");
    assert.ok(seqs.some(s => s.sectionId === "minor-endings" && s.nodes.map(n => n.key).join() === "cadence-endings-minor:1,cadence-endings-minor:2,cadence-endings-minor:3,cadence-endings-minor:4"));
    assert.ok(seqs.some(s => s.sectionId === "major-random" && s.nodes.length === 1 && s.nodes[0].key === "cadence:5:random"));

    // Sitzungs-Gedächtnis (Stufe 3) holt eine verwechselte Schlussart zurück
    state.setMode("cadence-endings");
    state.setCadenceEndingDifficulty(3);
    let back = 0;
    for (let run = 0; run < 10; run++) {
      sb.generateExercise();
      const missed = state.currentExercise;
      sb.getSessionReviewBucket(missed.reviewScope, false)?.clear();
      sb.noteSessionReviewAnswer(missed, false);
      for (let i = 1; i <= 6; i++) {
        sb.generateExercise();
        const ex = state.currentExercise;
        sb.noteSessionReviewAnswer(ex, true);
        if (ex.targetItem.key === missed.reviewKey && i > 1) { back++; break; }
      }
    }
    assert.ok(back >= 8, `Verwechselte Schlussart kam nur ${back}/10 Mal zurück`);

    // Fokus-Drill (Gerade knifflig): Stufe mit beiden Schlussarten
    assert.equal(sb.getFocusDrillLevel("cadence-endings", ["authentic", "half"]), 3);
    assert.equal(sb.getFocusDrillLevel("cadence-endings-minor", ["plagal", "deceptive"]), 1 + 2);
    assert.equal(sb.getFocusScopeConfig("cadence-endings").label("deceptive"), "Trugschluss");
  });

  t.test("Funktionssymbole: Anzeige wechselt überall, interne Schlüssel bleiben; Profil-Migration & Export/Import", (ctx) => {
    const state = ctx.resetAppState();
    sb.renderUI = () => {};
    assert.equal(state.profile.harmonyLabels, "roman", "Standard bleibt römisch");
    state.setMode("cadence");
    state.setDifficulty(3);
    state.setCadencePos("last");
    sb.generateExercise();
    const ex = state.currentExercise;
    const keysBefore = ex.bars.map(b => b.key);
    const romanSymbols = ex.bars.map(b => b.symbol);
    const reviewKey = ex.reviewKey;
    assert.deepEqual(romanSymbols, keysBefore.map(k => getLex("HARMONIC_DATA").degrees[k].roman));

    // Umschalten: Symbole wechseln, Schlüssel nicht
    state.profile.levelStats = { "cadence:3:last": [4, 7, sb.getLevelStatsDay(), 1, 0] };
    state.profile.reviewWeights = { cadence: { V: [2, sb.getLevelStatsDay()] } };
    sb.setHarmonyLabelsPreference("functions");
    assert.equal(state.profile.harmonyLabels, "functions");
    const fn = getLex("DEGREE_FUNCTION_SYMBOLS");
    assert.deepEqual(ex.bars.map(b => b.key), keysBefore, "Takt-Schlüssel unverändert");
    assert.deepEqual(ex.bars.map(b => b.symbol), keysBefore.map(k => fn[k]), "Takt-Anzeige als Funktion");
    assert.equal(ex.reviewKey, reviewKey);
    assert.deepEqual(Object.keys(state.profile.levelStats), ["cadence:3:last"]);
    assert.deepEqual(Object.keys(state.profile.reviewWeights.cadence), ["V"]);
    assert.equal(sb.getChoiceItem("cadence", "V7").roman, "D⁷");
    assert.equal(sb.getChoiceItem("cadence", "V7").romanNumeral, "V7");
    assert.equal(sb.getChoiceItem("cadence", "vi").roman, "Tp");
    assert.equal(sb.getChoiceItem("cadence", "VI").roman, "tG");
    assert.equal(sb.getChoiceItem("cadence", "V/V").roman, "DD");
    assert.equal(sb.getChoiceItem("cadence", "N6").roman, "N");
    assert.equal(sb.getChoiceItem("cadence-ending", "deceptive").symbol, "D → Tp");
    assert.equal(sb.getChoiceItem("cadence-endings-minor", "plagal").symbol, "s → t");
    assert.equal(sb.getFocusScopeConfig("cadence").label("V/V"), "DD");
    // Prüfungs-Rückschau-Text nutzt die Anzeige, der gespeicherte Schlüssel bleibt
    assert.ok(sb.getExamChoiceDisplayText("cadence", "V7").startsWith("D⁷"));
    // Jedes Symbol hat ein Funktionssymbol (keine Lücken), alle Schlüssel aller Stufen
    const degrees = getLex("HARMONIC_DATA").degrees;
    for (const lvl of [1, 2, 3, 4, 5]) {
      for (const minor of [false, true]) {
        sb.getCadencePoolForLevel(lvl, minor).forEach(k => assert.ok(fn[k], `Funktionssymbol für ${k}`));
      }
    }
    Object.keys(degrees).forEach(k => assert.ok(fn[k], `Funktionssymbol für ${k}`));

    // Zurück: wieder römisch
    sb.setHarmonyLabelsPreference("roman");
    assert.deepEqual(ex.bars.map(b => b.symbol), romanSymbols);
    assert.equal(sb.getChoiceItem("cadence-ending", "deceptive").symbol, "V → vi");

    // Profil: Migration 6 → 7, Bereinigung, Export/Import-Rundlauf
    const migrated = sb.migrateUserProfileSchema({ schemaVersion: 6, name: "Ada" });
    assert.equal(migrated.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
    assert.equal(migrated.harmonyLabels, "roman");
    assert.equal(sb.sanitizeUserProfile({ harmonyLabels: "functions" }).harmonyLabels, "functions");
    assert.equal(sb.sanitizeUserProfile({ harmonyLabels: "<x>" }).harmonyLabels, "roman");
    state.profile.harmonyLabels = "functions";
    const json = sb.exportUserProfileJSON();
    assert.equal(JSON.parse(json).profile.harmonyLabels, "functions");
    state.profile = sb.createDefaultProfile();
    assert.equal(state.profile.harmonyLabels, "roman");
    sb.importUserProfileJSON(json);
    assert.equal(state.profile.harmonyLabels, "functions", "Export/Import erhält die Einstellung");
    // Alte Sicherung ohne Feld (Schema 6) → römisch
    const old = JSON.parse(json);
    delete old.profile.harmonyLabels;
    old.profile.schemaVersion = 6;
    sb.importUserProfileJSON(JSON.stringify(old));
    assert.equal(state.profile.harmonyLabels, "roman");
  });

  t.test("Speichern & Weitergeben: Übungsstand, Mix, Hausaufgabe, Fokus-Drill, Kopfzeile", (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    state.setMode("cadence-endings-minor");
    state.setCadenceEndingDifficulty(4);
    sb.rememberPracticeProgress();
    const saved = { ...state.profile.practice };
    assert.equal(saved.mode, "cadence-endings-minor");
    assert.equal(saved.cadenceEndingDifficulty, 4);
    state.setMode("cadence");
    state.setCadenceEndingDifficulty(1);
    sb.applyPracticeProgressToSettings(saved, { resetMissing: true });
    assert.equal(state.settings.mode, "cadence-endings-minor");
    assert.equal(state.settings.cadenceEndingDifficulty, 4);
    assert.notEqual(sb.sanitizePracticeProgress({ mode: "cadence-endings", cadenceEndingDifficulty: 9 }).cadenceEndingDifficulty, 9);

    for (const [mode, level, extra] of [
      ["cadence-endings", 3, { keyMode: "all" }],
      ["cadence-endings-minor", 4, { keyMode: "easy" }],
      ["cadence", 5, { cadencePos: "random", keyMode: "all" }],
      ["cadence-minor", 5, { cadencePos: "last" }]
    ]) {
      const parsed = sb.parseHomeworkHash(sb.encodeHomeworkHash({ mode, level, ...extra }));
      assert.equal(parsed.mode, mode);
      assert.equal(parsed.level, level);
      if (extra.keyMode) assert.equal(parsed.keyMode, extra.keyMode);
      sb.applyFullExerciseConfigToState(parsed);
      assert.equal(state.settings.mode, mode);
      assert.equal(sb.getExerciseModeCurrentLevel(mode), level);
      if (extra.keyMode) assert.equal(state.settings.keyMode, extra.keyMode);
      if (extra.cadencePos) assert.equal(state.settings.cadencePos, extra.cadencePos);
      const label = sb.getLevelDisplayForMix(mode, level);
      assert.ok(label.includes(String(level)) && !/undefined/.test(label), `Mix-Beschriftung ${mode} ${level}: ${label}`);
      const cfg = sb.sanitizeExerciseConfig({ mode, level, ...extra });
      assert.equal(cfg.level, level);
      if (extra.keyMode) assert.equal(cfg.keyMode, extra.keyMode);
    }
    state.setMode("cadence-endings");
    state.setCadenceEndingDifficulty(2);
    assert.equal(state.getModeSummaryText(true), "Kadenzen • Schlussarten • Stufe 2 (+ Trugschluss)");
    state.setMode("cadence-minor");
    state.setDifficulty(5);
    state.setCadencePos("last");
    assert.equal(state.getModeSummaryText(true), "Kadenzen • Moll • Stufe 5 (Umkehrungen) • Takt 4");
    assert.equal(sb.getFocusDrillLevel("cadence", ["V6", "V65"]), 5);
    assert.equal(sb.getFocusDrillLevel("cadence", ["I", "V"]), 1);
  });

  t.test("Prüfung: Schlussarten & Umkehrungen – Auswertung, Protokoll-Modus, Rückschau-Snapshots", (ctx) => {
    const { state, timers, spy } = setupPlayback(ctx);
    const steps = () => spy.soundCalls().filter(c => c.name === "playStep");
    sb.startCategoryExam("cadence", "cadence_endings_all");
    assert.equal(state.exam.active, true);
    const ex = state.currentExercise;
    assert.equal(ex.type, "cadence-ending");
    assert.equal(state.settings.cadenceEndingDifficulty, 4);
    const wrong = ex.choices.find(k => k !== ex.targetItem.key);
    sb.handleAnswer(wrong, null);
    const entry = state.exam.questions[state.exam.questions.length - 1];
    assert.equal(entry.status, "wrong");
    assert.equal(entry.chosenKey, wrong);
    assert.ok(["cadence-endings", "cadence-endings-minor"].includes(entry.mode), `Protokoll-Modus ${entry.mode}`);
    assert.equal(entry.audioSnapshot.type, "cadence-ending");
    assert.deepEqual([...entry.audioSnapshot.degreeKeys], [...ex.degreeKeys]);
    sb.cleanupActiveExamState();
    // Rückschau: Zielseite = Aufgaben-Takte, eigene Wahl = gleicher Anfang mit dem gewählten Schluss
    spy.reset();
    sb.playSingleExamReviewSnapshot(entry.audioSnapshot, "target");
    timers.runAll({ maxMs: 30000 });
    assert.deepEqual(steps().map(c => [...c.args[0]].join(" ")), [...ex.bars.map(b => b.notes.join(" "))]);
    spy.reset();
    sb.playSingleExamReviewSnapshot(entry.audioSnapshot, "chosen");
    timers.runAll({ maxMs: 30000 });
    const altKeys = sb.buildCadenceEndingAlternativeKeys(ex, wrong);
    assert.equal(sb.classifyCadenceEnding(altKeys), wrong);
    assert.deepEqual(steps().map(c => c.args[2]), [...sb.voiceCadenceProgression(altKeys, ex.rootMidi).map(v => v.bass)]);

    // Stufe 5 in der Prüfung: eigene Wahl im selben Satz
    sb.startCategoryExam("cadence", "cadence_inversions");
    const ex5 = state.currentExercise;
    assert.equal(ex5.type, "cadence");
    assert.equal(ex5.voiceLed, true);
    const wrong5 = ex5.choices.find(k => k !== ex5.targetItem.key);
    sb.handleAnswer(wrong5, null);
    const entry5 = state.exam.questions[state.exam.questions.length - 1];
    assert.equal(entry5.audioSnapshot.voiceLed, true);
    sb.cleanupActiveExamState();
    spy.reset();
    sb.playSingleExamReviewSnapshot(entry5.audioSnapshot, "chosen");
    timers.runAll({ maxMs: 30000 });
    const keys = ex5.bars.map(b => b.key);
    keys[ex5.targetIndex] = wrong5;
    const expected = sb.voiceCadenceProgression(keys, entry5.audioSnapshot.rootMidi)[ex5.targetIndex];
    assert.equal(steps()[ex5.targetIndex].args[2], expected.bass, "Rückschau: Basston der eigenen Wahl");
  });

  t.test("Wiedergabe: Schlussarten & Stufe 5 – Kadenz-Timing, Fehlervergleich, Schluss nochmal, Nur-Hören & Abbruch", async (ctx) => {
    const { state, timers, engine, spy } = setupPlayback(ctx);
    const steps = () => spy.soundCalls().filter(c => c.name === "playStep");

    // 1. Schlussart: vier Takte mit genau den Basstönen der Aufgabe
    state.setMode("cadence-endings");
    state.setCadenceEndingDifficulty(4);
    sb.generateExercise();
    let ex = state.currentExercise;
    spy.reset();
    await sb.playSequence();
    timers.runAll({ maxMs: 30000 });
    assert.equal(steps().length, 4);
    assert.deepEqual(steps().map(c => c.args[2]), [...ex.bars.map(b => b.bass)], "Basstöne = Aufgabe");
    assert.ok(steps().every(c => c.args[3] === "cadence" && c.args[4]?.legato === "chord"));
    assert.equal(state.isPlaying, false);

    // Abbruch direkt nach dem Start: kein nachlaufender Ton
    spy.reset();
    await sb.playSequence();
    sb.stopPlayback();
    assert.equal(engine.activeTimers.length, 0);
    spy.reset();
    timers.advance(30000);
    assert.deepEqual(spy.soundCalls().map(c => c.name), []);

    // „Schluss nochmal“: nur die Takte 3–4
    spy.reset();
    sb.repeatSolfegeTargetTone();
    timers.runAll({ maxMs: 30000 });
    assert.deepEqual(steps().map(c => c.args[2]), [ex.bars[2].bass, ex.bars[3].bass]);

    // 2. Fehlervergleich: eigene Wahl = gleiche Phrase mit anderem Schluss, Ziel = Aufgabe
    const wrong = ex.choices.find(k => k !== ex.targetItem.key);
    sb.handleAnswer(wrong, null);
    assert.equal(state.wrongAnswerData.chosen.key, wrong);
    spy.reset();
    sb.playWrongAnswerCompareSide("chosen");
    timers.runAll({ maxMs: 30000 });
    const alt = sb.buildCadenceEndingCompareBars(ex, wrong);
    assert.deepEqual(steps().map(c => c.args[2]), [...alt.map(b => b.bass)]);
    spy.reset();
    sb.playWrongAnswerCompareSide("target");
    timers.runAll({ maxMs: 30000 });
    assert.deepEqual(steps().map(c => c.args[2]), [...ex.bars.map(b => b.bass)]);
    // Abbruch mitten im Vergleich
    spy.reset();
    sb.playWrongAnswerCompareSide("chosen");
    sb.stopPlayback();
    spy.reset();
    timers.advance(30000);
    assert.deepEqual(spy.soundCalls().map(c => c.name), [], "Vergleich verstummt nach Stopp");
    assert.equal(sb.getDiagBassButtonLabel(ex), "Schluss-Bass hören");
    // „Warum?“ vergleicht beide Schlussarten
    assert.equal(sb.getWhySoundKind(ex), "cadence-ending");
    assert.equal(sb.canShowWhySound(ex), true);
    // Richtige Antwort deckt die verdeckten Takte auf
    sb.handleAnswer(ex.targetItem.key, null);
    assert.equal(ex.isSolved, true);

    // 3. Stufe 5: Vergleich spielt die eigene Wahl im selben Satz (Basston der Umkehrung!)
    state.setMode("cadence");
    state.setDifficulty(5);
    state.setCadencePos("last");
    sb.generateExercise();
    ex = state.currentExercise;
    const wrong5 = ex.choices.find(k => k !== ex.targetItem.key && getLex("HARMONIC_DATA").degrees[k].upper);
    sb.handleAnswer(wrong5, null);
    spy.reset();
    sb.playWrongAnswerCompareSide("chosen");
    timers.runAll({ maxMs: 20000 });
    const keys = ex.bars.map(b => b.key);
    keys[ex.targetIndex] = wrong5;
    const voiced = sb.voiceCadenceProgression(keys, ex.rootMidi)[ex.targetIndex];
    assert.deepEqual([...steps()[0].args[0]], [...voiced.notes]);
    assert.equal(steps()[0].args[2], voiced.bass);
    spy.reset();
    sb.playWrongAnswerCompareSide("target");
    timers.runAll({ maxMs: 20000 });
    assert.equal(steps()[0].args[2], ex.targetItem.bass);

    // 4. Nur-Hören (Schlussarten): spielt, löst selbst auf, Stopp beendet alles
    state.setMode("cadence-endings-minor");
    state.setCadenceEndingDifficulty(2);
    sb.generateExercise();
    const firstEx = state.currentExercise;
    spy.reset();
    sb.setListenOnlyMode(true);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    timers.advance(20000);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    assert.ok(steps().length >= 4, "Nur-Hören spielt die Phrase");
    assert.ok(firstEx.isSolved || state.currentExercise !== firstEx, "Nur-Hören deckt die Lösung auf");
    sb.setListenOnlyMode(false);
    sb.stopAllAudioSessionsForBackground();
    spy.reset();
    timers.advance(30000);
    assert.deepEqual(spy.soundCalls().map(c => c.name), [], "Nach Stopp keine nachlaufenden Töne");
  });

  t.test("„Warum klingt das so?“: Jede gefragte Stufe hat einen Satz zu ihrer Aufgabe, das Hörbeispiel den richtigen Basston", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const degrees = getLex("HARMONIC_DATA").degrees;
    const seen = new Set();
    for (const mode of ["cadence", "cadence-minor"]) {
      for (const difficulty of [1, 2, 3, 4, 5]) {
        Object.assign(state.settings, { mode, difficulty, cadencePos: "random" });
        for (let i = 0; i < 30; i++) {
          sb.generateExercise();
          const ex = state.currentExercise;
          for (const key of ex.choices) {
            if (seen.has(key + mode)) continue;
            seen.add(key + mode);
            const text = sb.getCadenceDegreeWhyText(key);
            assert.ok(text.length > 30, `${mode} ${key}: kein Satz`);
            const { body, play } = sb.buildWhySoundCadenceCard(key, { type: mode, reviewScope: mode });
            assert.ok(body.includes(sb.escapeHtml(text)), `${mode} ${key}`);
            const read = name => play.match(new RegExp(`${name}="([^"]+)"`))[1].split(",").map(Number);
            const tonic = getLex("HARMONIC_DATA").roots[state.currentKey].midi;
            assert.equal(pc(read("data-chord-root")[0] - tonic), pc(degrees[key].semitones), `${mode} ${key}: Grundton`);
            assert.equal(pc(read("data-chord-bass")[0] - tonic), pc(degrees[key].bassOffset), `${mode} ${key}: Basston`);
          }
        }
      }
    }
    assert.ok(["vicadence", "VIcadence-minor", "N6cadence-minor", "V65cadence", "vcadence-minor"].every(key => seen.has(key)), [...seen].join(" "));
  });

  t.test("Gitarren-Griff behält den Umkehrungs-Basston", () => {
    const roots = getLex("HARMONIC_DATA").roots;
    const degrees = getLex("HARMONIC_DATA").degrees;
    let checked = 0;
    for (const key of ROOT_KEYS) {
      for (const deg of ["I6", "I64", "ii6", "ii65", "V6", "V65", "i6", "i64", "iio6", "ii7b5_65"]) {
        const n = sb.buildChordNotes(roots[key].midi, degrees[deg]);
        const voicing = sb.getGuitarChordVoicing([...n.chordNotes], n.bassNote);
        if (!voicing) continue;
        checked++;
        const midis = voicing.map(sb.noteToMidi);
        assert.equal(pc(midis[0]), pc(sb.noteToMidi(n.bassNote)), `${key} ${deg}: Gitarren-Bass ${voicing}`);
        assert.equal(Math.min(...midis), midis[0]);
      }
    }
    assert.ok(checked >= 60, `nur ${checked} Gitarren-Griffe gefunden`);
  });

  t.test("Stufennamen: in Dur und Moll passend zum Funktionssymbol, die zweite Kachelzeile erklärt statt zu wiederholen", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.language = "de";
    const symbols = getLex("DEGREE_FUNCTION_SYMBOLS");
    const nameOf = key => sb.getLocalizedDegreeDef(key).label;
    // Parallelen und Gegenklang: Name und Symbol sagen dasselbe
    const expected = {
      ii: ["Sp", "Subdominant-Parallele"], iii: ["Dp", "Dominant-Parallele"], vi: ["Tp", "Tonika-Parallele"],
      III: ["tP", "Tonika-Parallele"], VII: ["dP", "Dominant-Parallele"], VI: ["tG", "Tonika-Gegenklang"],
      iv: ["s", "Moll-Subdominante"], v: ["d", "Moll-Dominante"], "V/V": ["DD", "Doppeldominante"]
    };
    for (const [key, [symbol, label]] of Object.entries(expected)) {
      assert.equal(symbols[key], symbol, key);
      assert.equal(nameOf(key), label, key);
    }
    const plain = text => text.replace(/[\u00ad\u2066\u2069]/g, "").toLowerCase();
    for (const isMinor of [false, true]) {
      const keys = new Set([1, 2, 3, 4, 5].flatMap(lvl => [...sb.getCadencePoolForLevel(lvl, isMinor)]));
      assert.equal(new Set([...keys].filter(k => !getLex("HARMONIC_DATA").degrees[k].upper).map(nameOf)).size,
        [...keys].filter(k => !getLex("HARMONIC_DATA").degrees[k].upper).length, "kein Name doppelt");
      for (const lang of ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
        state.settings.language = lang;
        for (const key of keys) {
          const { short, romanNumeral } = sb.getLocalizedDegreeDef(key);
          assert.ok(short, `${lang} ${key}: keine zweite Zeile`);
          // „Dom. 7“ zu V7 erklärt, „ii (Moll)“ oder „bII7 (Sub)“ nicht
          assert.ok(!plain(short).startsWith(plain(romanNumeral)), `${lang} ${key}: „${short}“ wiederholt das Symbol`);
        }
      }
      state.settings.language = "de";
    }
    assert.equal(sb.getLocalizedDegreeDef("ii65").short, "Terz im Bass", "Umkehrungen nennen den Basston");
    assert.equal(sb.getLocalizedDegreeDef("V65").short, "Leitton im Bass");
  });

  t.test("Vorzeichen in Stufen, Modi und Übungstexten stehen als ♭ und ♯, Schlüssel bleiben unverändert", (ctx) => {
    const state = ctx.resetAppState();
    const ascii = /(?:^|[^A-Za-z0-9])[b#](?:[2-7](?!\d)|(?:II7|III|II|VII|VI)(?![A-Za-z0-9]))/;
    const problems = [];
    for (const lang of ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
      state.settings.language = lang;
      for (const key of Object.keys(getLex("HARMONIC_DATA").degrees)) {
        const def = sb.getLocalizedDegreeDef(key);
        for (const field of ["roman", "label", "short"]) if (ascii.test(def[field])) problems.push(`${lang} ${key}.${field}: ${def[field]}`);
      }
      for (const key of Object.keys(getLex("MODES_TRAINING_DATA"))) {
        const def = sb.getLocalizedModeDef(key);
        for (const field of ["roman", "label", "short"]) if (ascii.test(def[field])) problems.push(`${lang} ${key}.${field}: ${def[field]}`);
      }
      for (const tonality of ["major", "minor"]) for (const step of sb.getSolfegeScaleSteps(tonality)) {
        const label = sb.getLocalizedSolfegeStepLabel(step.key, step.label);
        if (ascii.test(label)) problems.push(`${lang} ${step.key}: ${label}`);
      }
    }
    assert.deepEqual(problems, []);
    state.settings.language = "ar";
    assert.equal(sb.formatDegreeDisplaySymbol("bII7"), "\u2066♭II7\u2069", "♭ bleibt vor der Stufe");
    state.settings.language = "de";
    assert.equal(sb.formatDegreeDisplaySymbol("bII7"), "♭II7");
    // Gespeicherte Schlüssel: Antworten, Verwechslungen und Fortschritt hängen daran
    for (const key of ["bII7", "bVI", "bVII"]) assert.ok(getLex("HARMONIC_DATA").degrees[key], key);
  });
};
