/** Phase 5d / C5 – Akkordfolgen-Diktat (cadence-dictation). */
"use strict";

const { checkMarkup } = require("./lib/svg");
const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("cadence-dictation");

  function fillCorrectDraft(ex) {
    for (let i = 0; i < ex.length; i++) {
      ex.draftSymbols[i] = ex.degrees[i];
    }
    for (const vid of ex.requiredVoices) {
      ex.editor.drafts[vid] = sb.cloneMelodyDictBars(ex.score.voices[vid].bars);
    }
  }

  /** Aufgabe mit virtueller Uhr und mitgeschriebenen Klängen */
  function setupPlayback(ctx, template, keyCode) {
    const state = ctx.resetAppState();
    state.currentView = "exercise";
    state.master.muted = false;
    state.master.volume = 0.8;
    const dom = ctx.dom();
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    engine.stemLevels = { piano: 1, bass: 1 };
    const spy = installAudioSpy(engine);
    state.settings.mode = "cadence-dictation";
    state.settings.cadenceDictationLevel = template.level;
    state.activeBpm = 60; // ein Akkord je Sekunde
    const ex = sb.createCadenceDictationExercise({ level: template.level, template, keyCode });
    state.currentExercise = ex;
    sb.resetCentralStage();
    const steps = () => spy.calls.filter(c => c.name === "playStep");
    steps.reset = () => spy.reset();
    return {
      state, engine, timers, ex, steps,
      play: () => sb.playCadenceDictationPassage(state.currentExercise, { mode: "full" }),
      stage: () => ["stageSubtext", "stageMainText", "stageFunctionText"].map(id => dom.el(id).textContent),
      tonicLit: () => dom.el("tonicRefBtn").classList.contains("btn-active")
    };
  }

  t.test("Alle Vorlagen (Stufen 1–5) × alle Tonarten: Stimmführung, Parallelen, 4→5/8→9, Tonraum & SVG", ctx => {
    ctx.resetAppState();
    const templates = getLex("CADENCE_DICT_TEMPLATES");
    const HARMONIC_DATA = getLex("HARMONIC_DATA");
    assert.ok(templates.length >= 25, "Ausreichend Vorlagen in Stufen 1–5");

    for (let lvl = 1; lvl <= 5; lvl++) {
      assert.ok(templates.some(tpl => tpl.level === lvl), `Mindestens eine Vorlage für Stufe ${lvl}`);
    }

    const originalVoice = sb.voiceCadenceProgression;
    for (const tpl of templates) {
      const spec = sb.getCadenceDictationLevelSpec(tpl.level);
      assert.equal(tpl.degrees.length, spec.length, `${tpl.id}: erwartete Länge`);
      const pool = sb.getCadenceDictationPool(tpl.level, tpl.tonality);
      for (const deg of tpl.degrees) {
        assert.ok(pool.includes(deg), `${tpl.id}: Stufe ${deg} fehlt im Pool der Stufe ${tpl.level} (${tpl.tonality})`);
      }

      for (const keyCode of tpl.keys) {
        let voiceCalls = 0;
        sb.voiceCadenceProgression = (...args) => {
          voiceCalls++;
          return originalVoice(...args);
        };
        let ex;
        try {
          ex = sb.createCadenceDictationExercise({ level: tpl.level, template: tpl, keyCode });
        } finally {
          sb.voiceCadenceProgression = originalVoice;
        }
        assert.equal(voiceCalls, 1, `${tpl.id}/${keyCode}: genau ein voiceCadenceProgression-Aufruf`);

        const { chords } = ex.score;
        const rootPc = ((HARMONIC_DATA.roots[keyCode].midi % 12) + 12) % 12;
        for (let i = 0; i < chords.length; i++) {
          const cur = chords[i];
          const degDef = HARMONIC_DATA.degrees[tpl.degrees[i]];
          assert.equal(((cur.bassMidi - rootPc) % 12 + 12) % 12, ((degDef.bassOffset % 12) + 12) % 12,
            `${tpl.id}/${keyCode} Pos ${i + 1}: Bass passt zur Stellung`);
          assert.ok(cur.midis.every(m => m > cur.bassMidi), `${tpl.id}/${keyCode} Pos ${i + 1}: keine Stimmkreuzung`);

          if (i > 0) {
            const prev = chords[i - 1];
            const prevAll = [prev.bassMidi, ...prev.midis];
            const curAll = [cur.bassMidi, ...cur.midis];
            for (let a = 0; a < 4; a++) {
              for (let b = a + 1; b < 4; b++) {
                const dA = curAll[a] - prevAll[a];
                const dB = curAll[b] - prevAll[b];
                if ((dA !== 0 || dB !== 0) && Math.sign(dA) === Math.sign(dB)) {
                  const pIv = ((prevAll[b] - prevAll[a]) % 12 + 12) % 12;
                  const cIv = ((curAll[b] - curAll[a]) % 12 + 12) % 12;
                  assert.ok(!((pIv === 0 || pIv === 7) && pIv === cIv),
                    `${tpl.id}/${keyCode} Übergang ${i}→${i + 1}: offene Parallele (${pIv}) in Stimmen ${a}/${b}`);
                }
              }
            }
            if (tpl.degrees[i - 1] === "I64" || tpl.degrees[i - 1] === "i64") {
              assert.equal(prev.bassMidi, cur.bassMidi, `${tpl.id}/${keyCode} Pos ${i}→${i + 1}: Quartsext-Bass bleibt liegen`);
            }
            if (tpl.degrees[i - 1] === "V7" || tpl.degrees[i - 1] === "V65") {
              const ltPc = (rootPc + 11) % 12;
              const sevPc = (rootPc + 5) % 12;
              if (prev.midis[2] % 12 === ltPc) {
                assert.equal(cur.midis[2], prev.midis[2] + 1, `${tpl.id}/${keyCode} Pos ${i}→${i + 1}: Sopran-Leitton löst aufwärts`);
              }
              if (prev.midis[2] % 12 === sevPc) {
                assert.ok(cur.midis[2] === prev.midis[2] - 1 || cur.midis[2] === prev.midis[2] - 2,
                  `${tpl.id}/${keyCode} Pos ${i}→${i + 1}: Sopran-Septime löst abwärts`);
              }
              if (prev.bassMidi % 12 === ltPc) {
                assert.equal(cur.bassMidi, prev.bassMidi + 1, `${tpl.id}/${keyCode} Pos ${i}→${i + 1}: Bass-Leitton löst aufwärts`);
              }
            }
          }

          for (const vid of ["upper", "lower"]) {
            const sec = Math.floor(i / ex.sectionSize);
            const slot = i % ex.sectionSize;
            const ev = ex.score.voices[vid].bars[sec][slot];
            assert.ok(ev.staffStep >= -4 && ev.staffStep <= 12,
              `${tpl.id}/${keyCode} Pos ${i + 1} ${vid}: Tonraum ${ev.staffStep}`);
            assert.ok(Math.abs(ev.accidental || 0) <= 1,
              `${tpl.id}/${keyCode} Pos ${i + 1} ${vid}: kein Doppelvorzeichen`);
          }
        }

        if (ex.requiredVoices.length) {
          const svg = sb.buildCadenceDictationStaffSVG(ex);
          assert.deepEqual(checkMarkup(svg), [], `${tpl.id}/${keyCode}: Entwurfs-SVG wohlgeformt`);
          ex.entryResult = "correct";
          const solSvg = sb.buildCadenceDictationStaffSVG(ex);
          assert.deepEqual(checkMarkup(solSvg), [], `${tpl.id}/${keyCode}: Lösungs-SVG wohlgeformt`);
        }
      }
    }
  });

  t.test("Eindeutigkeit in Stufen- und Funktionsanzeige; Darstellungswechsel verändert keine Antwort", ctx => {
    const appState = ctx.resetAppState();

    // Jeder Stufen-Pool ist in roman UND functions eindeutig unterscheidbar
    for (let lvl = 1; lvl <= 5; lvl++) {
      const spec = sb.getCadenceDictationLevelSpec(lvl);
      for (const tonality of Object.keys(spec.pools)) {
        const pool = sb.getCadenceDictationPool(lvl, tonality);
        for (const labelMode of ["roman", "functions"]) {
          const seen = new Map();
          for (const key of pool) {
            const sig = sb.getCadenceDictationOptionSignature(key, labelMode, { includeInversion: spec.askInversion });
            assert.ok(!seen.has(sig), `Kollision in Stufe ${lvl} (${tonality}, ${labelMode}): ${key} vs ${seen.get(sig)} -> ${sig}`);
            seen.set(sig, key);
          }
        }
      }
    }

    // Sonderfall aus dem Plan: iio und iio6 teilen in Funktionen das Zeichen s⁶, bleiben über Stellung eindeutig
    assert.notEqual(
      sb.getCadenceDictationOptionSignature("iio", "functions", { includeInversion: true }),
      sb.getCadenceDictationOptionSignature("iio6", "functions", { includeInversion: true }),
      "iio vs iio6 müssen über die Stellung eindeutig getrennt sein"
    );
    assert.notEqual(
      sb.getCadenceDictationOptionSignature("ii7b5", "functions", { includeInversion: true }),
      sb.getCadenceDictationOptionSignature("ii7b5_65", "functions", { includeInversion: true }),
      "ii7b5 vs ii7b5_65 müssen über die Stellung eindeutig getrennt sein"
    );
    const iioCheck = sb.evaluateCadenceDictationSymbol("iio6", "iio", { askInversion: true });
    assert.equal(iioCheck.ok, false);
    assert.equal(iioCheck.chordOk, true);
    assert.equal(iioCheck.inversionOk, false);

    // Darstellungswechsel roman <-> functions verändert keine Antwort
    const tpl = getLex("CADENCE_DICT_TEMPLATES").find(t => t.id === "cd4_maj_i64_v7");
    const ex = sb.createCadenceDictationExercise({ level: 4, template: tpl, keyCode: "C" });
    appState.currentExercise = ex;
    sb.setCadenceDictationSymbol(ex, 0, "ii6");
    sb.setCadenceDictationSymbol(ex, 1, "I64");
    sb.setCadenceDictationSymbol(ex, 2, "V7");
    sb.setCadenceDictationSymbol(ex, 3, "I");
    const before = [...ex.draftSymbols];

    appState.profile.harmonyLabels = "functions";
    sb.refreshCadenceDictationLabels(ex);
    assert.deepEqual([...ex.draftSymbols], before);
    assert.equal(sb.formatCadenceDictationSymbol("I64"), "D⁶₄");

    appState.profile.harmonyLabels = "roman";
    sb.refreshCadenceDictationLabels(ex);
    assert.deepEqual([...ex.draftSymbols], before);
    assert.equal(sb.formatCadenceDictationSymbol("I64"), "I⁶₄");
  });

  t.test("Getrennte Bewertung: Akkord vs. Stellung vs. Septime, Bass & Oberstimme unabhängig vom Symbol", ctx => {
    const appState = ctx.resetAppState();
    const tpl = getLex("CADENCE_DICT_TEMPLATES").find(t => t.id === "cd4_maj_v7"); // I, ii65, V7, I
    const ex = sb.createCadenceDictationExercise({ level: 4, template: tpl, keyCode: "C" });
    appState.currentExercise = ex;

    // Unvollständige Eingabe liefert Hinweis ohne Fehlversuch
    sb.setCadenceDictationSymbol(ex, 0, "I");
    const inc = sb.finishCadenceDictation(ex, false);
    assert.equal(inc.status, "incomplete");
    assert.equal(ex.hadWrongAttempt, false);

    // V6 statt V: Akkord stimmt, Stellung falsch
    const invRes = sb.evaluateCadenceDictationSymbol("V", "V6", { askInversion: true });
    assert.equal(invRes.ok, false);
    assert.equal(invRes.chordOk, true);
    assert.equal(invRes.inversionOk, false);
    assert.equal(invRes.detail, "wrong-inversion");

    // V statt V7: Akkord & Stellung stimmen, Septime fehlt
    const sevRes = sb.evaluateCadenceDictationSymbol("V7", "V", { askInversion: true });
    assert.equal(sevRes.ok, false);
    assert.equal(sevRes.chordOk, true);
    assert.equal(sevRes.inversionOk, true);
    assert.equal(sevRes.seventhOk, false);
    assert.equal(sevRes.detail, "missing-seventh");

    // Falsches Symbol an Pos 3 (V65 statt V7), aber richtige Außenstimmen → Bass & Oberstimme bleiben ok!
    fillCorrectDraft(ex);
    ex.draftSymbols[2] = "V65";
    const ev1 = sb.evaluateCadenceDictation(ex);
    assert.equal(ev1.status, "wrong");
    assert.equal(ev1.positions[2].symbolRes.chordOk, true);
    assert.equal(ev1.positions[2].symbolRes.inversionOk, false);
    assert.equal(ev1.positions[2].lowerRes.ok, true, "Bass unabhängig vom Symbol korrekt");
    assert.equal(ev1.positions[2].upperRes.ok, true, "Oberstimme unabhängig vom Symbol korrekt");

    // Richtiges Symbol an Pos 3, aber falscher Bass → Symbol & Oberstimme bleiben ok!
    ex.draftSymbols[2] = "V7";
    ex.editor.drafts.lower[0][2].staffStep += 2;
    const ev2 = sb.evaluateCadenceDictation(ex);
    assert.equal(ev2.status, "wrong");
    assert.equal(ev2.positions[2].symbolRes.ok, true);
    assert.equal(ev2.positions[2].upperRes.ok, true);
    assert.equal(ev2.positions[2].lowerRes.ok, false);
  });

  t.test("Pflicht-Abnahmefall Stufe 5 (12 Akkorde): Abschnitte 1–12 & isolierter Oberstimmenfehler an Position 10", ctx => {
    const appState = ctx.resetAppState();
    appState.settings.mode = "cadence-dictation";
    appState.settings.cadenceDictationLevel = 5;
    const tpl = getLex("CADENCE_DICT_TEMPLATES").find(t => t.id === "cd5_maj_period1");
    const ex = sb.createCadenceDictationExercise({ level: 5, template: tpl, keyCode: "C" });
    appState.currentExercise = ex;

    assert.equal(ex.length, 12);
    assert.equal(ex.sectionCount, 3);
    assert.equal(ex.sectionSize, 4);

    // Abschnitt 3, 2. Position muss immer Akkord 10 (Index 9) sein
    sb.selectCadenceDictationPosition(ex, 1); // Abschnitt 1, Slot 2 -> Pos 2
    sb.selectCadenceDictationSection(ex, 2);  // Wechsel zu Abschnitt 3 -> Slot 2 = Index 9 (Akkord 10)
    assert.equal(ex.activeSection, 2);
    assert.equal(ex.activePos, 9, "Zweite Position im dritten Abschnitt ist immer Akkord 10 (Index 9)");
    assert.equal(ex.symbolHistory.length, 0, "Abschnittswechsel erzeugt keinen Undo-Schritt");

    // Alle 12 Akkorde korrekt eintragen, dann NUR Oberstimme an Position 10 (Abschnitt 3, Slot 2) verfälschen
    fillCorrectDraft(ex);
    ex.editor.drafts.upper[2][1].staffStep += 2; // Position 10 (Index 9)

    const wrongRes = sb.finishCadenceDictation(ex, false);
    assert.equal(wrongRes.status, "wrong");
    assert.deepEqual([...wrongRes.wrongSections], [2], "Nur Abschnitt 3 ist betroffen");
    assert.equal(wrongRes.errors.length, 1, "Genau ein Fehlerfeld gemeldet");
    assert.equal(wrongRes.errors[0].section, 2);
    assert.equal(wrongRes.errors[0].pos, 9);
    assert.equal(wrongRes.errors[0].field, "upper");

    // Alle übrigen 11 Positionen sowie Symbol und Bass an Position 10 bleiben unversehrt gültig
    for (let i = 0; i < 12; i++) {
      if (i === 9) {
        assert.equal(wrongRes.positions[i].symbolRes.ok, true, "Pos 10 Symbol bleibt korrekt");
        assert.equal(wrongRes.positions[i].lowerRes.ok, true, "Pos 10 Bass bleibt korrekt");
        assert.equal(wrongRes.positions[i].upperRes.ok, false, "Pos 10 Oberstimme bemängelt");
      } else {
        assert.equal(wrongRes.positions[i].ok, true, `Position ${i + 1} bleibt vollständig korrekt`);
      }
    }

    // Fokus landet direkt auf Abschnitt 3, Position 10, Oberstimme
    assert.equal(ex.activeSection, 2);
    assert.equal(ex.activePos, 9);
    assert.equal(ex.activeField, "upper");

    // Abschnittswechsel hin und zurück erhält Positionen, Eingaben und Fehlermarkierungen
    sb.selectCadenceDictationSection(ex, 0);
    assert.equal(ex.activePos, 1);
    assert.deepEqual([...ex.wrongSections], [2]);
    assert.equal(ex.errorItems.length, 1);
    sb.selectCadenceDictationSection(ex, 2);
    assert.equal(ex.activePos, 9);
    assert.equal(ex.draftSymbols[9], tpl.degrees[9]);

    // Korrektur an Position 10 löst genau einmal (ohne Ersttreffer wegen vorherigem Fehler)
    const beforeAttempts = appState.profile.levelStats["cadence-dictation:5"]?.[0] || 0;
    ex.editor.drafts.upper[2][1].staffStep = ex.score.voices.upper.bars[2][1].staffStep;
    const solvedRes = sb.finishCadenceDictation(ex, false);
    assert.equal(solvedRes.status, "correct");
    assert.equal(ex.isSolved, true);
    const afterStats = appState.profile.levelStats["cadence-dictation:5"];
    assert.equal(afterStats[0], beforeAttempts + 1, "Genau ein Übungsergebnis für die gesamte 12er-Aufgabe");
    assert.equal(afterStats[1], 0, "Nach Korrektur kein Ersttreffer");

    // Ungestützter Ersttreffer auf Stufe 1 zählt genau einmal mit Ersttreffer = 1
    appState.settings.cadenceDictationLevel = 1;
    const ex1 = sb.createCadenceDictationExercise({ level: 1, keyCode: "C" });
    appState.currentExercise = ex1;
    fillCorrectDraft(ex1);
    assert.equal(sb.finishCadenceDictation(ex1, false).status, "correct");
    assert.equal(appState.profile.levelStats["cadence-dictation:1"][0], 1);
    assert.equal(appState.profile.levelStats["cadence-dictation:1"][1], 1);
  });

  t.test("Audio-Spion, alle Mischungen (ohne guitarVoicing), Bass-only, Stumm, Abschnitt & Hilfe ohne Ersttreffer", ctx => {
    const appState = ctx.resetAppState();
    appState.currentView = "exercise";
    ctx.dom();
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    const calls = [];
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    for (const stem of ["piano", "guitar", "strings", "brass", "voice", "bass"]) {
      engine[stem] = { triggerAttackRelease(notes, duration, at) {
        calls.push({ stem, notes: Array.isArray(notes) ? [...notes] : [notes], at, duration });
      } };
    }
    const spy = installAudioSpy(engine);

    appState.settings.mode = "cadence-dictation";
    appState.settings.cadenceDictationLevel = 5;
    const tpl = getLex("CADENCE_DICT_TEMPLATES").find(t => t.id === "cd5_maj_period1");
    const ex = sb.createCadenceDictationExercise({ level: 5, template: tpl, keyCode: "C" });
    appState.currentExercise = ex;

    // Alle unterstützten Mischungen liefern exakt tiefste (Bass) und höchste (Oberstimme) MIDI-Note
    for (const [round, mix] of [{ piano: 1 }, { guitar: 1 }, { strings: 1 }, { piano: 1, bass: 1 }].entries()) {
      engine.stemLevels = { ...mix };
      spy.reset();
      calls.length = 0;
      const st = sb.playCadenceDictationPassage(ex, { mode: "full" });
      assert.equal(st, "playing");
      timers.runAll({ maxMs: 30000 });
      const steps = spy.calls.filter(c => c.name === "playStep");
      const lead = round === 0 ? 1 : 0; // vor dem ersten Abspielen klingt die Tonika
      assert.equal(steps.length, 12 + lead, "Alle 12 Akkorde gespielt");
      assert.ok(steps.every(s => s.args[4]?.guitarVoicing === false && s.args[4]?.exactVoices === true),
        "guitarVoicing:false und exactVoices:true aktiv");
      const times = [...new Set(calls.map(c => c.at))].slice(lead);
      assert.equal(times.length, 12);
      ex.score.chords.forEach((ch, idx) => {
        const sounding = calls.filter(c => c.at === times[idx]).flatMap(c => c.notes).map(sb.noteToMidi);
        assert.equal(Math.min(...sounding), ch.bassMidi, `Pos ${idx + 1} tiefster gespielter Ton = Bass`);
        assert.equal(Math.max(...sounding), Math.max(...ch.midis), `Pos ${idx + 1} höchster gespielter Ton = Oberstimme`);
      });
    }

    // Abschnittswiederholung nach erstem Durchlauf spielt nur die 4 Akkorde des Abschnitts 3
    ex.activeSection = 2;
    engine.stemLevels = { piano: 1, bass: 1 };
    spy.reset();
    calls.length = 0;
    assert.equal(sb.playCadenceDictationSection(ex), "playing");
    timers.runAll({ maxMs: 15000 });
    const secSteps = spy.calls.filter(c => c.name === "playStep");
    assert.equal(secSteps.length, 4);
    const secTimes = [...new Set(calls.map(c => c.at))];
    for (let s = 0; s < 4; s++) {
      const ch = ex.score.chords[8 + s];
      const sounding = calls.filter(c => c.at === secTimes[s]).flatMap(c => c.notes).map(sb.noteToMidi);
      assert.equal(Math.min(...sounding), ch.bassMidi);
      assert.equal(Math.max(...sounding), Math.max(...ch.midis));
    }

    // Reine Bass-Besetzung meldet needs-chord-stem und ändert Mixer nicht
    engine.stemLevels = { bass: 1 };
    const beforeMix = { ...engine.stemLevels };
    assert.equal(sb.playCadenceDictationPassage(ex, { mode: "full" }), "needs-chord-stem");
    assert.equal(ex.mixWarning, "needs-chord-stem");
    assert.deepEqual({ ...engine.stemLevels }, beforeMix);

    // Stummschaltung respektieren
    engine.stemLevels = { piano: 1, bass: 1 };
    appState.master.muted = true;
    assert.equal(sb.playCadenceDictationPassage(ex, { mode: "full" }), "muted");
    assert.equal(ex.mixWarning, "muted");
    appState.master.muted = false;

    // Hilfe schließt ungestützten Ersttreffer aus
    assert.equal(ex.usedHelp, false);
    assert.equal(ex.hadWrongAttempt, false);
    assert.equal(sb.playCadenceDictationHelp(ex), "playing");
    timers.runAll({ maxMs: 15000 });
    assert.equal(ex.usedHelp, true);
    assert.equal(ex.hadWrongAttempt, true);
  });

  t.test("Tonika: klingt nur vor dem ersten Abspielen, getrennt von der Folge, die Markierung beginnt beim ersten Akkord", ctx => {
    for (const tpl of getLex("CADENCE_DICT_TEMPLATES")) {
      const keyCode = tpl.keys[tpl.keys.length - 1];
      const label = `${tpl.id} in ${keyCode}`;
      const { ex, timers, steps, play, stage, tonicLit } = setupPlayback(ctx, tpl, keyCode);
      assert.match(stage()[2], /^Abspielen: erst die Tonika/, label);

      assert.equal(play(), "playing");
      assert.deepEqual([stage()[0], stage()[1], tonicLit()], ["Tonika", ex.keyName, true], label);
      timers.advance(1700);
      assert.equal(steps().length, 1, `${label}: Die Folge beginnt zu früh`);
      assert.deepEqual([ex.playingStep, ex.playingSection, ex.hasPlayedFull], [null, null, false], label);
      timers.advance(400);
      assert.deepEqual([ex.playingStep, ex.playingSection, ex.hasPlayedFull, tonicLit()], [0, 0, true, false], label);
      timers.runAll({ maxMs: 40000 });

      const [tonic, ...chords] = steps();
      assert.equal(chords.length, tpl.degrees.length, label);
      // Grundakkord der Tonart, Grundton im Bass
      const root = getLex("HARMONIC_DATA").roots[keyCode].midi % 12;
      const pcs = new Set([...tonic.args[0], tonic.args[2]].map(n => (sb.noteToMidi(n) - root + 120) % 12));
      assert.deepEqual([...pcs].sort((a, b) => a - b), [0, tpl.tonality === "minor" ? 3 : 4, 7], label);
      assert.equal((sb.noteToMidi(tonic.args[2]) - root + 120) % 12, 0, label);
      assert.ok(Math.abs(chords[0].args[4].atTime - tonic.args[4].atTime - 2) < 1e-6, `${label}: Abstand zur Folge`);
      // Zwischen Ausklang und erstem Akkord bleibt es länger still als zwischen zwei Akkorden
      assert.ok(tonic.args[4].atTime + tonic.args[1] + 0.5 < chords[0].args[4].atTime, label);
      assert.deepEqual([ex.playingStep, ex.playingSection, ex.playingTonic], [null, null, false], label);

      // Derselbe Akkord wie über den Knopf, Wiederholung nur noch mit der Folge
      steps.reset();
      assert.equal(sb.playCadenceDictationTonic(ex), "playing");
      assert.equal(tonicLit(), true);
      assert.deepEqual([...steps()[0].args[0], steps()[0].args[2]], [...tonic.args[0], tonic.args[2]], label);
      timers.runAll({ maxMs: 5000 });
      assert.equal(tonicLit(), false);
      steps.reset();
      play();
      assert.equal(tonicLit(), false);
      timers.runAll({ maxMs: 40000 });
      assert.equal(steps().length, tpl.degrees.length, `${label}: Wiederholung`);
    }
  });

  t.test("Tonika: Stopp, stummer Ton, Hilfe und Abschnitt vor dem ersten Abspielen, danach Lösung ohne Tonika", ctx => {
    const templates = getLex("CADENCE_DICT_TEMPLATES");
    const { ex, state, engine, timers, steps, play, stage, tonicLit } = setupPlayback(ctx, templates.find(x => x.id === "cd5_maj_period1"), "F");
    const isTonicFirst = () => steps().length > 0 && steps()[0].args[1] === getLex("DICTATION_TONIC_SEC");

    // Kein Ton: Die Tonika gilt nicht als gehört
    state.master.muted = true;
    assert.equal(play(), "muted");
    assert.deepEqual([ex.playingTonic, ex.hasPlayedFull, tonicLit()], [false, false, false]);
    state.master.muted = false;

    // Hilfe (Außenstimmen) kommt ohne Tonika aus und zählt nicht als erstes Abspielen
    sb.playCadenceDictationHelp(ex);
    timers.runAll({ maxMs: 40000 });
    assert.equal(isTonicFirst(), false);
    assert.equal(ex.hasPlayedFull, false);

    // Stopp während der Tonika: Ruhe, alte Bühne, beim nächsten Mal wieder mit Tonika
    steps.reset();
    play();
    timers.advance(600);
    sb.stopPlayback();
    timers.advance(20000);
    assert.equal(steps().length, 1);
    assert.deepEqual([ex.playingTonic, ex.hasPlayedFull, tonicLit()], [false, false, false]);
    assert.match(stage()[2], /^Abspielen: erst/);

    // Der Abschnittsknopf spielt beim ersten Mal die ganze Folge, also auch mit Tonika
    steps.reset();
    sb.playCadenceDictationSection(ex);
    timers.advance(2100 + 5 * 1000);
    assert.equal(isTonicFirst(), true);
    assert.equal(ex.playingStep, 5);
    assert.equal(ex.playingSection, 1);

    // Stopp in der Folge: keine Markierung bleibt stehen, danach ohne Tonika
    sb.stopPlayback();
    assert.deepEqual([ex.playingStep, ex.playingSection], [null, null]);
    assert.doesNotMatch(sb.document.getElementById("barsGrid").innerHTML, /is-playing/);
    steps.reset();
    play();
    timers.advance(300);
    assert.equal(isTonicFirst(), false);
    assert.equal(ex.playingStep, 0);
    sb.stopPlayback();

    // Neue Aufgabe, richtig gelöst, ohne sie je gespielt zu haben: Die Lösung klingt ohne Tonika
    state.settings.playCorrectAnswerAudio = true;
    const next = sb.createCadenceDictationExercise({ level: 1, template: templates[0], keyCode: "G" });
    state.currentExercise = next;
    fillCorrectDraft(next);
    steps.reset();
    assert.equal(sb.finishCadenceDictation(next, false).status, "correct");
    timers.advance(2100);
    assert.equal(steps().length, 2);
    assert.equal(isTonicFirst(), false);
    engine.stemLevels = { piano: 1 };
  });

  t.test("Tonika in der Einführung: Das Beispiel beginnt mit ihr, danach meldet es sich als gehört", ctx => {
    const { state, timers, steps, play, tonicLit } = setupPlayback(ctx, getLex("CADENCE_DICT_TEMPLATES")[0], "C");
    const demo = getLex("getTutorialRecipe")("cadence-dictation").buildCuratedExample();
    const tutorial = getLex("_exTutorial");
    const before = { ...tutorial };
    try {
      Object.assign(tutorial, { active: true, phase: "guided-listen", groupId: "cadence-dictation", demoEx: demo, guidedHeard: false });
      state.currentExercise = demo;
      play();
      assert.equal(tonicLit(), true);
      timers.runAll({ maxMs: 10000 });
      assert.equal(steps().length, 3, "Tonika und zwei Schlussakkorde");
      assert.equal(tutorial.guidedHeard, true, "„Weiter“ wird erst nach dem Hören zum Hauptknopf");
    } finally {
      Object.assign(tutorial, before);
    }
  });

  t.test("Richtige Lösung ohne Ton: Erfolg statt Mixer-Hinweis, „Automatisch weiter“ läuft; Abspielen danach warnt weiter", ctx => {
    for (const [label, silence, warning] of [
      ["Ton stumm", (st) => { st.master.muted = true; }, "muted"],
      ["Lautstärke 0", (st) => { st.master.volume = 0; }, "muted"],
      ["nur Bass", (st, engine) => { engine.stemLevels = { bass: 1 }; }, "needs-chord-stem"]
    ]) {
      const appState = ctx.resetAppState();
      appState.currentView = "exercise";
      ctx.dom();
      const timers = ctx.useFakeTimers();
      const engine = getLex("audioEngine");
      sb.prepareAudioNonBlocking = () => {};
      engine.isInitialized = true;
      engine.rawCtx = { state: "running", currentTime: 1 };
      engine.stemLevels = { piano: 1, bass: 1 };
      const spy = installAudioSpy(engine);
      appState.master.muted = false;
      appState.master.volume = 0.8;
      appState.settings.mode = "cadence-dictation";
      appState.settings.cadenceDictationLevel = 1;
      appState.settings.autoNextAfterCorrect = true;
      const main = () => sb.document.getElementById("stageMainText").textContent;
      const solve = () => {
        sb.generateExercise();
        const ex = appState.currentExercise;
        fillCorrectDraft(ex);
        assert.equal(sb.finishCadenceDictation(ex, false).status, "correct");
        return ex;
      };

      silence(appState, engine);
      const ex = solve();
      assert.equal(ex.mixWarning, null, `${label}: Warnung verdrängt den Erfolg`);
      assert.equal(main(), "Akkordfolge richtig!", label);
      assert.equal(spy.calls.filter(c => c.name === "playStep").length, 0);
      // Bewusstes Abspielen nach der Lösung erklärt weiterhin, warum nichts klingt
      assert.equal(sb.playCadenceDictationPassage(ex, { mode: "full" }), warning);
      assert.equal(ex.mixWarning, warning, label);

      const next = solve();
      timers.advance(1300);
      assert.notEqual(appState.currentExercise, next, `${label}: „Automatisch weiter“ bleibt stehen`);
    }
  });

  t.test("Registry, Fortschrittsschlüssel, sanitizeExerciseConfig, Hausaufgaben, Skip & Tutorial-Demo", ctx => {
    const appState = ctx.resetAppState();
    const spec = sb.getExerciseModeSpec("cadence-dictation");
    assert.ok(spec);
    assert.equal(spec.category, "cadence");
    assert.equal(spec.kind, "mix");
    assert.equal(spec.levelSettingKey, "cadenceDictationLevel");
    assert.equal(spec.practiceNodeLevelKey, "cadenceDictationLevel");
    assert.deepEqual([...spec.levels], [1, 2, 3, 4, 5]);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.dailyRoundLevels, null);

    // Fortschrittsschlüssel ohne cadencePos- oder Tonart-Leck
    appState.settings.cadencePos = "random";
    appState.settings.notationKeyMode = "hard";
    sb.applyModeAndLevelFromConfig({ mode: "cadence-dictation", level: 4 });
    assert.equal(appState.settings.mode, "cadence-dictation");
    assert.equal(appState.settings.cadenceDictationLevel, 4);
    assert.equal(sb.getPracticeNodeKeyFromSettings(appState.settings), "cadence-dictation:4");

    // sanitizeExerciseConfig + Hausaufgaben-Roundtrip
    const clean = sb.sanitizeExerciseConfig({ mode: "cadence-dictation", level: 5, bpm: 72, cadencePos: "random", notationKeyMode: "hard" });
    assert.deepEqual(JSON.parse(JSON.stringify(clean)), { mode: "cadence-dictation", level: 5, bpm: 72 });
    const hwPayload = sb.buildHomeworkPayloadFromCurrentExercise();
    const encoded = sb.encodeHomeworkHash(hwPayload);
    const decoded = sb.parseHomeworkHash(encoded);
    assert.equal(decoded.mode, "cadence-dictation");
    assert.equal(decoded.level, 4);

    // Überspringen zählt keinen Erfolg
    const ex = sb.createCadenceDictationExercise({ level: 1, keyCode: "C" });
    appState.currentExercise = ex;
    sb.finishCadenceDictation(ex, true);
    assert.equal(ex.entryResult, "skip");
    assert.equal(ex.isSolved, false);
    assert.equal(appState.profile.levelStats["cadence-dictation:1"], undefined);

    // Tutorial-Demo und Tutorial-SVG wohlgeformt
    const demo = sb.cadenceDictationDemo();
    assert.equal(demo.isTutorialDemo, true);
    assert.equal(demo.length, 2);
    assert.deepEqual(checkMarkup(sb.buildCadenceDictationTutorialSvg()), []);

    // Übe-Mix mit Aufgaben-Zähler, Überspringen, Zeitlimit und Abschluss
    const origSwitchView = sb.switchView;
    const origPlaySeq = sb.playSequence;
    const origOpenSummary = sb.openDailyRoundSummary;
    const origModal = sb.getOpenModalName;
    sb.getOpenModalName = () => null;
    let lastSummary = null;
    sb.switchView = v => { appState.currentView = v; };
    sb.playSequence = () => {};
    sb.openDailyRoundSummary = info => { lastSummary = info; };
    try {
      const mix = sb.sanitizeMixEntry({
        id: "mix_cd_test",
        title: "Akkordfolgen-Mix",
        steps: [
          { mode: "cadence-dictation", level: 1, bpm: 72, limitType: "tasks", limitValue: 2 },
          { mode: "cadence-dictation", level: 5, bpm: 68, limitType: "minutes", limitValue: 1 }
        ]
      });
      assert.ok(mix && mix.steps.length === 2);
      assert.equal(sb.startPracticeMix(mix, "space"), true);
      assert.equal(appState.settings.mode, "cadence-dictation");
      assert.equal(appState.settings.cadenceDictationLevel, 1);

      // Schritt 1: Überspringen zählt Schritt ohne Erfolg, Aufgabe 2 schließt Schritt 1 ab
      sb.notePracticeMixSkipped({ type: "cadence-dictation", practiceMixTask: true });
      assert.equal(appState.practiceMix.doneInStep, 1);
      assert.equal(appState.practiceMix.solvedCount || 0, 0);
      sb.notePracticeMixSolved({ type: "cadence-dictation", practiceMixTask: true });
      assert.equal(appState.practiceMix.doneInStep, 2);
      assert.equal(sb.beforePracticeMixExercise(), null);
      assert.equal(appState.practiceMix.stepIdx, 1);
      assert.equal(appState.settings.cadenceDictationLevel, 5);

      // Schritt 2: Zeitlimit simulieren und abschließen
      appState.currentExercise = { type: "cadence-dictation", practiceMixTask: true, isSolved: false };
      for (let s = 0; s < 60; s++) sb.tickPracticeMix();
      assert.equal(appState.practiceMix.timeUpInStep, true);
      sb.notePracticeMixSolved(appState.currentExercise);
      sb.completePracticeMix();
      assert.equal(sb.isPracticeMixActive(), false);
      assert.ok(lastSummary, "Abschluss-Zusammenfassung erscheint nach Mix-Ende");
    } finally {
      sb.switchView = origSwitchView;
      sb.playSequence = origPlaySeq;
      sb.openDailyRoundSummary = origOpenSummary;
      sb.getOpenModalName = origModal;
    }

    // Profil-Migration Schema 10 → 11
    const migrated = sb.migrateUserProfileSchema({ schemaVersion: 10, practice: { difficulty: 3 } });
    assert.equal(migrated.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
    assert.equal(migrated.practice.cadenceDictationLevel, 1);
    const preserved = sb.sanitizeUserProfile({ schemaVersion: getLex("PROFILE_SCHEMA_VERSION"), practice: { mode: "cadence-dictation", cadenceDictationLevel: 5 } });
    assert.equal(preserved.practice.cadenceDictationLevel, 5);
  });
};
