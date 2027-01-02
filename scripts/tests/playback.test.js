// Wiedergabe-Parität (Paket 1): Jeder Modus spielt über playSequence → dispatchPlaySequence mit gültigen Argumenten,
// die Wiedergabe endet von selbst (isPlaying fällt zurück), und stopPlayback() / stopAllAudioSessionsForBackground()
// beenden sie sofort – danach plant kein Timer mehr Klang (docs/AUDIO_AUDIT.md P3-1). Dazu Prüfungs-Replays,
// Fehler-Hörpaar (Vergleichskarte) und der PWA-Update-Wächter canApplyPwaUpdateNow.
// Technik: echte audioEngine mit Spy (lib/audio-spy.js) + virtuelle Timer → eine Wiedergabe dauert Millisekunden.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");
const { scanValue } = require("./lib/invariants.js");

// „… treffen“ startet das Mikrofon (eigene Tests in der Suite sing); Notensymbole spielen bewusst nichts (Tipp statt Klang)
const SKIP_PLAYBACK_KINDS = new Set(["sing"]);
// „Spielzeichen“ klingen erst in Stufe 3 „Nach Gehör“
// „Griffe setzen“ spielt bei Akkorden nur den eigenen Griff, ohne gesetzte Töne also nichts
const isSilentMode = (mode, level) => mode === "notation-symbols" || (mode === "tab-symbols" && level !== 3) || (mode === "tab-place" && level > 2);
// Dauerklang bis zum Stopp bzw. bis zum Auto-Stopp der echten Engine (120 s Rauschen, Stereobild-Schleife) –
// ohne AudioContext meldet die Engine das Ende nicht, isPlaying bleibt hier also absichtlich true
const CONTINUOUS_MODES = new Set(["prod-eq-noise", "prod-soundstage", "prod-eq-mix", "prod-balance", "prod-reverb", "prod-comp"]);

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  function setup(ctx) {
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
    state.settings.autoAdvance = false;
    return { state, timers, engine, spy };
  }

  function setModeLevel(state, mode, level) {
    state.settings.mode = mode;
    const key = getLex("getExerciseModeLevelSettingKey")(mode);
    if (key) state.settings[key] = level;
  }

  function soundArgProblems(spy, label, noteToMidi) {
    const problems = [];
    for (const call of spy.soundCalls()) {
      const where = `${label} ${call.name}`;
      // Argumente als Notenfelder prüfen (playStep(notes, dur, bass, …))
      const shaped = call.name === "playStep" ? { notes: call.args[0], dur: call.args[1], bass: call.args[2], opts: call.args[4] } : { args: call.args };
      problems.push(...scanValue(shaped, { noteToMidi, noteRange: [21, 108], label: where, maxDepth: 6 }));
      if (call.name === "playStep") {
        // Leere Tonliste ist erlaubt, wenn nur der Bass klingt (Modi: Anker-Bass unter der Tonleiter)
        if (!Array.isArray(call.args[0]) || (call.args[0].length === 0 && !call.args[2])) problems.push(`${where}: weder Töne noch Bass`);
        if (!(Number(call.args[1]) > 0)) problems.push(`${where}: Dauer ${call.args[1]}`);
      }
      if (call.name === "playFrequencies") {
        const freqs = call.args[0];
        if (!Array.isArray(freqs) || !freqs.every(f => Number.isFinite(f) && f > 15 && f < 20000)) problems.push(`${where}: Frequenzen ${JSON.stringify(freqs)}`);
      }
    }
    return problems;
  }

  t.suite("playback");

  t.test("Hörproben: aufgeräumt wird erst nach dem Ausklang, auch bei spätem Einsatz", { tier: "fast" }, () => {
    const engine = getLex("audioEngine");
    engine.getAudioTime = () => 10;
    assert.equal(engine.getDemoCleanupMs(10, 1.2), 1200);
    assert.equal(engine.getDemoCleanupMs(11.5, 1.2), 2700);
    assert.equal(engine.getDemoCleanupMs(9, 1.2), 1200);
  });

  t.test("Raum „Trocken“: Nur die Hörprobe „Hall“ öffnet den Hall, andere Klänge bleiben trocken", { tier: "fast" }, () => {
    const engine = getLex("audioEngine");
    engine.instrumentReverbMix = { piano: 0, guitar: 0 };
    engine.activeDroneSession = null;
    engine.activeDemoNodes = [{ demoSampler: {}, opensReverb: false }];
    assert.equal(engine.hasAnyActiveReverb(), false);
    engine.activeDemoNodes.push({ demoSampler: {}, opensReverb: true });
    assert.equal(engine.hasAnyActiveReverb(), true);
  });

  t.test("Schlagzeug-Aufnahmen: nach einem Ladefehler versucht es ein späterer Schlag erneut", { tier: "fast" }, async (ctx) => {
    const engine = getLex("audioEngine");
    let tries = 0;
    sb.waitForSamplePackBundle = async () => { tries++; return false; };
    Object.assign(engine, { isInitialized: true, rawCtx: { state: "running", currentTime: 1 }, percUsingSamples: false, percLoadPromise: null, percRetryAt: 0,
      triggerNativePercussionSynth() {} });
    sb.window.EARLAB_SAMPLE_PACKS = {};
    await engine.loadPercussionSamples();
    engine.triggerPercussion("kick");
    assert.equal(tries, 1, "nicht bei jedem Schlag");
    ctx.clock.advance(getLex("PERCUSSION_RETRY_MS"));
    engine.triggerPercussion("kick");
    engine.triggerPercussion("kick");
    await engine.percLoadPromise;
    assert.equal(tries, 2);
  });

  t.test("Dreiklänge: Zeit, Dauer und Anschlag verraten die Lösung nicht, nur die Tonhöhe unterscheidet sich", async (ctx) => {
    const { state, timers, spy } = setup(ctx);
    const noteToMidi = getLex("noteToMidi");
    for (const [mode, level] of [["chord-arp-up", getLex("CHORD_ENTRY_LEVEL")], ["chord-arp-up", 1], ["interval-chords", 1]]) {
      setModeLevel(state, mode, level);
      const heard = new Map();
      for (let i = 0; i < 60 && heard.size < getLex("CHORD_LEVEL_POOLS")[level].length; i++) {
        sb.generateExercise();
        const key = state.currentExercise.targetItem.key;
        if (heard.has(key)) continue;
        spy.reset();
        const start = ctx.clock.now();
        sb.playSequence();
        for (let k = 0; k < 8; k++) await Promise.resolve();
        timers.advance(12000);
        const steps = spy.soundCalls().filter(c => c.name === "playStep");
        heard.set(key, {
          midis: steps.flatMap(c => c.args[0].map(noteToMidi)),
          form: JSON.stringify(steps.map(c => [c.at - start, c.args[0].length, ...c.args.slice(1)]),
            (field, value) => field === "atTime" ? Math.round((value - steps[0].args[4].atTime) * 1000) : value)
        });
      }
      assert.strictEqual(heard.size, getLex("CHORD_LEVEL_POOLS")[level].length, `${mode} L${level}`);
      assert.strictEqual(new Set([...heard.values()].map(h => h.form)).size, 1, `${mode} L${level}: gleiche Form für alle Antworten`);
      const { midis: major } = heard.get("maj");
      const { midis: minor } = heard.get("min");
      assert.ok(major.length >= 3, "es klingt etwas");
      assert.deepStrictEqual(minor.map((midi, i) => major[i] - midi), major.map((_, i) => i % 3 === 1 ? 1 : 0), "allein die Terz liegt tiefer");
    }
  });

  // ---------- „Vergleich nach Fehlern abspielen“ ----------

  /** Aufgabe erzeugen, falsch antworten und die Klangaufrufe danach liefern */
  function answerWrong(state, spy) {
    const ex = state.currentExercise;
    const wrongKey = (ex.choices || []).find(key => key !== ex.targetItem.key);
    if (!wrongKey) return null;
    spy.reset();
    sb.handleAnswer(wrongKey, null);
    return ex;
  }
  const stepNotes = (spy) => spy.soundCalls().filter(c => c.name === "playStep").map(c => [...c.args[0]]);

  t.test("Vergleich nach Fehlern: anfangs an, erst die eigene Wahl, dann der gesuchte Klang", (ctx) => {
    const { state, timers, engine, spy } = setup(ctx);
    const dom = ctx.dom();
    state.setMode("interval-harmonic");
    assert.strictEqual(state.settings.playWrongAnswerCompare, true, "anfangs an");
    state.settings.playWrongAnswerCompare = false;
    sb.generateExercise();
    answerWrong(state, spy);
    timers.advance(10000);
    assert.deepStrictEqual(spy.soundCalls().map(c => c.name), [], "ausgeschaltet bleibt es still");

    state.settings.playWrongAnswerCompare = true;
    sb.generateExercise();
    const ex = answerWrong(state, spy);
    assert.strictEqual(spy.soundCalls().length, 0, "erst ein Moment Stille");
    timers.advance(300);
    assert.strictEqual(stepNotes(spy).length, 1);
    assert.notDeepStrictEqual(stepNotes(spy)[0], [...ex.targetItem.notes], "zuerst die eigene Wahl");
    assert.ok(dom.el("btnDiagChosen").classList.contains("is-sounding"));
    timers.advance(1800);
    assert.deepStrictEqual(stepNotes(spy)[1], [...ex.targetItem.notes], "danach der gesuchte Klang");
    assert.ok(!dom.el("btnDiagChosen").classList.contains("is-sounding") && dom.el("btnDiagTarget").classList.contains("is-sounding"));
    timers.advance(10000);
    assert.strictEqual(stepNotes(spy).length, 2, "genau ein Durchgang");
    assert.ok(!dom.el("btnDiagTarget").classList.contains("is-sounding"));
    assert.ok(!ex.isSolved);
  });

  t.test("Vergleich nach Fehlern: ohne gespeicherte Wahl an, gespeichertes Aus und An bleiben", (ctx) => {
    ctx.resetAppState();
    const storage = sb.localStorage;
    const visualKey = getLex("VISUAL_PREFS_STORAGE_KEY");
    const stored = extra => storage.setItem(visualKey, JSON.stringify({ language: "de", onboardingDone: true, ...extra }));
    const load = () => sb.loadVisualPrefs().playWrongAnswerCompare;
    storage.removeItem(visualKey);
    assert.strictEqual(load(), true, "neues Profil");
    stored({});
    assert.strictEqual(load(), true, "älteres Profil ohne gespeicherten Wert");
    stored({ playWrongAnswerCompare: true });
    assert.strictEqual(load(), true);
    stored({ playWrongAnswerCompare: false });
    assert.strictEqual(load(), false, "gespeichertes Aus bleibt");
    sb.setWrongAnswerComparePreference(false);
    assert.strictEqual(load(), false, "ausgeschaltet übersteht den Neustart");
    sb.setWrongAnswerComparePreference(true);
    assert.strictEqual(load(), true);
  });

  t.test("Vergleich nach Fehlern: neue Antwort, Stopp, Grundton-Hilfe und Hintergrund brechen ab", (ctx) => {
    const { state, timers, spy } = setup(ctx);
    const dom = ctx.dom();
    state.setMode("interval-harmonic");
    state.settings.playWrongAnswerCompare = true;
    state.settings.playCorrectAnswerAudio = false;
    state.settings.autoNextAfterCorrect = false;
    const stops = {
      "richtige Antwort": ex => sb.handleAnswer(ex.targetItem.key, null),
      "Stopp": () => sb.stopPlayback(),
      "Hintergrund": () => sb.stopAllAudioSessionsForBackground(),
      "Grundton": ex => { void sb.ensureAudioReadyFor({ view: "exercise", exercise: ex, requireWrongAnswer: true }); }
    };
    for (const [name, stop] of Object.entries(stops)) {
      sb.generateExercise();
      const ex = answerWrong(state, spy);
      timers.advance(400);
      assert.strictEqual(stepNotes(spy).length, 1, name);
      const target = JSON.stringify([...ex.targetItem.notes]);
      spy.reset();
      stop(ex);
      timers.advance(900);
      if (name !== "Grundton") assert.ok(!dom.el("btnDiagChosen").classList.contains("is-sounding"), `${name}: Markierung weg`);
      timers.advance(1000);
      assert.ok(!stepNotes(spy).some(notes => JSON.stringify(notes) === target), `${name}: gesuchter Klang folgt nicht mehr`);
      assert.ok(!dom.el("btnDiagTarget").classList.contains("is-sounding"), name);
      sb.stopPlayback();
    }
  });

  t.test("Vergleich nach Fehlern: nie in Prüfungen und nicht, wenn stumm geschaltet ist", (ctx) => {
    const { state, timers, spy } = setup(ctx);
    state.setMode("interval-harmonic");
    state.settings.playWrongAnswerCompare = true;
    state.master.muted = true;
    sb.generateExercise();
    answerWrong(state, spy);
    timers.advance(10000);
    assert.strictEqual(spy.soundCalls().length, 0, "stumm");
    state.master.muted = false;
    sb.generateExercise();
    const ex = state.currentExercise;
    sb.handleAnswer(ex.choices.find(key => key !== ex.targetItem.key), null);
    sb.stopPlayback();
    state.exam = { active: true };
    spy.reset();
    sb.autoPlayWrongAnswerCompare(ex);
    timers.advance(10000);
    assert.strictEqual(spy.soundCalls().length, 0, "Prüfung");
    state.exam = null;
  });

  t.test("Vergleich nach Fehlern: „Tonleiter erkennen“ und „Taktart lesen“ bleiben nach jeder Antwort still, die Knöpfe spielen", (ctx) => {
    const { state, timers, spy } = setup(ctx);
    state.settings.autoNextAfterCorrect = false;
    assert.strictEqual(state.settings.playWrongAnswerCompare, true);
    for (const mode of ["notation-scales", "notation-meter"]) {
      state.setMode(mode);
      sb.generateExercise();
      const ex = answerWrong(state, spy);
      timers.advance(10000);
      assert.deepStrictEqual(spy.soundCalls().map(c => c.name), [], `${mode}: still nach dem Fehler`);
      assert.ok(sb.playWrongAnswerCompareSide("chosen") > 0, `${mode}: der Knopf spielt`);
      timers.advance(10000);
      sb.stopPlayback();
      spy.reset();
      sb.handleAnswer(ex.targetItem.key, null);
      timers.advance(3000);
      assert.deepStrictEqual(spy.soundCalls().map(c => c.name), [], `${mode}: still nach der richtigen Antwort`);
      sb.stopPlayback();
    }
  });

  t.test("Vergleich nach Fehlern: „Wiederholen“ läuft danach weiter", async (ctx) => {
    const { state, timers, spy } = setup(ctx);
    state.setMode("interval-harmonic");
    state.settings.playWrongAnswerCompare = true;
    state.settings.loop = true;
    sb.generateExercise();
    await sb.playSequence();
    answerWrong(state, spy);
    timers.advance(3700);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    timers.advance(1500);

    assert.ok(stepNotes(spy).length >= 3, "Wahl, Ziel und wieder die Aufgabe");
    assert.strictEqual(state.isPlaying, true);
    sb.stopPlayback();
  });

  t.test("Vergleich nach Fehlern: Jede Übung mit Hörpaar spielt beide Seiten und meldet ihre Dauer", { timeoutMs: 120000 }, (ctx) => {
    const { state, timers, spy } = setup(ctx);
    getLex("audioEngine").getVoiceDictationMixStatus = () => "ready";
    state.settings.playWrongAnswerCompare = true;
    const problems = [];
    const checked = new Set();
    for (const mode of Object.keys(getLex("EXERCISE_MODE_REGISTRY"))) {
      if (getLex("WRONG_COMPARE_SILENT_MODES").includes(mode)) continue; // bleiben still, eigener Test
      for (const level of sb.getExerciseModeSpec(mode).levels || [1]) {
        setModeLevel(state, mode, level);
        sb.generateExercise();
        const ex = state.currentExercise;
        state.wrongAnswerData = null;
        if (!ex?.targetItem || !Array.isArray(ex.choices) || mode === "voice-listening"
          || mode === "prod-soundstage" || sb.isStudioBandMode(mode) || sb.isMidiPlayMode(mode) // eigener Antwortweg ohne Hörpaar
          || SKIP_PLAYBACK_KINDS.has(sb.getExerciseModeSpec(mode).kind)) continue;
        try { if (!answerWrong(state, spy)) continue; } catch (err) { problems.push(`${mode}/${level}: ${err.message}`); continue; }
        if (!state.wrongAnswerData || !state.lastAnswerWasWrong) continue; // eigener Antwortweg ohne Hörpaar
        checked.add(mode);
        const sides = [];
        const real = sb.playWrongAnswerCompareSide;
        sb.playWrongAnswerCompareSide = side => { const ms = real(side); sides.push([side, ms]); return ms; };
        try { timers.advance(60000); } finally { sb.playWrongAnswerCompareSide = real; }
        if (sides.map(([side]) => side).join() !== "chosen,target") problems.push(`${mode}/${level}: ${JSON.stringify(sides)}`);
        if (sides.some(([, ms]) => !(ms >= 500 && ms <= 20000))) problems.push(`${mode}/${level}: Dauer ${JSON.stringify(sides)}`);
        if (!spy.soundCalls().length) problems.push(`${mode}/${level}: kein Klang`);
        sb.stopPlayback();
      }
    }
    assert.deepStrictEqual(problems, []);
    ["interval-harmonic", "interval-drone", "cadence", "cadence-endings", "interval-chords", "chord-inversions", "modes-scale", "rhythm-meter", "rhythm-groove", "prod-tone", "intonation", "jazz-voicings", "modulation"]
      .forEach(mode => assert.ok(checked.has(mode), `${mode} fehlt`));
  });

  t.test("Intervalle: erst nacheinander, dann zusammen (Timing, Abbruch, Fehlervergleich, Prüfung)", async (ctx) => {
    const { state, timers, engine, spy } = setup(ctx);

    for (const mode of ["interval-melodic", "interval-melodic-down"]) {
      state.setMode(mode);
      state.setIntervalDifficulty(13);
      state.settings.intervalMelodicThenHarmonic = true;
      state.settings.bpm = 120;
      state.activeBpm = 120;
      sb.generateExercise();
      const ex = state.currentExercise;
      assert.equal(ex.playHarmonicAfter, true);

      const t120 = sb.getMelodicThenHarmonicIntervalTiming(120);
      const t75 = sb.getMelodicThenHarmonicIntervalTiming(75);
      assert.ok(t75.stepMs > t120.stepMs && t75.harmonicDelayMs > t120.harmonicDelayMs, "Timing muss tempoabhängig sein");
      assert.ok(t120.harmonicDelayMs > t120.stepMs + Math.round(t120.note2DurSec * 1000), "Pause vor dem Zusammenklang erwartet");

      // 1. Reguläre Wiedergabe: Ton 1 -> Ton 2 -> identischer Zweiklang harmonisch
      spy.reset();
      await sb.playSequence();
      timers.runAll({ maxMs: 20000 });
      const steps = spy.soundCalls().filter(c => c.name === "playStep");
      assert.equal(steps.length, 3, `${mode}: genau 3 Klangschritte erwartet`);
      assert.deepEqual([...steps[0].args[0]], [ex.targetItem.refNote]);
      assert.deepEqual([...steps[1].args[0]], [ex.targetItem.targetNote]);
      assert.deepEqual([...steps[2].args[0]], [ex.targetItem.refNote, ex.targetItem.targetNote]);
      assert.equal(steps[0].args[3], "interval");
      assert.equal(steps[1].args[3], "interval");
      assert.equal(steps[2].args[3], "interval-harmonic");
      const pair = [ex.targetItem.refNote, ex.targetItem.targetNote].map(getLex("EarLabSampledInstrument").noteToMidi);
      for (const i of [0, 1]) {
        assert.deepEqual([...steps[i].args[4].phrase.pair], pair);
        assert.equal(steps[i].args[4].phrase.index, i);
      }
      const at0 = steps[0].args[4].atTime;
      const at1 = steps[1].args[4].atTime;
      const at2 = steps[2].args[4].atTime;
      assert.ok(Math.abs((at1 - at0) - t120.stepMs / 1000) < 0.005);
      assert.ok(Math.abs((at2 - at0) - t120.harmonicDelayMs / 1000) < 0.005);
      assert.equal(state.isPlaying, false);

      // 2. Abbruch zwischen Ton 2 und Zusammenklang: keine nachlaufenden Töne
      spy.reset();
      await sb.playSequence();
      timers.advance(t120.stepMs + 50);
      const beforeStop = spy.soundCalls().filter(c => c.name === "playStep").length;
      assert.equal(beforeStop, 2);
      sb.stopPlayback();
      assert.equal(engine.activeTimers.length, 0);
      spy.reset();
      timers.advance(20000);
      assert.deepEqual(spy.soundCalls().map(c => c.name), [], `${mode}: keine nachlaufenden Töne nach Abbruch`);

      // 3. Fehlervergleich: beide Seiten spielen erst nacheinander, dann zusammen
      const wrongKey = ex.choices.find(k => k !== ex.targetItem.key);
      sb.handleAnswer(wrongKey, null);
      spy.reset();
      sb.playWrongAnswerCompareSide("chosen");
      timers.runAll({ maxMs: 20000 });
      const cmpSteps = spy.soundCalls().filter(c => c.name === "playStep");
      assert.equal(cmpSteps.length, 3, `${mode}: Fehlervergleich muss 3 Schritte spielen`);
      assert.equal(cmpSteps[2].args[3], "interval-harmonic");
      assert.deepEqual([...cmpSteps[2].args[0]], [cmpSteps[0].args[0][0], cmpSteps[1].args[0][0]]);

      // Abbruch im Fehlervergleich
      spy.reset();
      sb.playWrongAnswerCompareSide("target");
      timers.advance(50);
      sb.stopPlayback();
      spy.reset();
      timers.advance(20000);
      assert.deepEqual(spy.soundCalls().map(c => c.name), []);
    }

    // Standard-Vorspielart (aus) bleibt unverändert bei 2 Schritten
    state.setMode("interval-melodic");
    state.setIntervalDifficulty(11);
    state.settings.intervalMelodicThenHarmonic = false;
    sb.generateExercise();
    spy.reset();
    await sb.playSequence();
    timers.runAll({ maxMs: 20000 });
    assert.equal(spy.soundCalls().filter(c => c.name === "playStep").length, 2);

    // Nur-Hören-Modus wartet volle Dauer inkl. Zusammenklang ab
    state.settings.intervalMelodicThenHarmonic = true;
    sb.generateExercise();
    spy.reset();
    sb.setListenOnlyMode(true);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    const tNow = sb.getMelodicThenHarmonicIntervalTiming(state.activeBpm);
    timers.advance(tNow.harmonicDelayMs - 50);
    assert.equal(state.listenOnly.phase, "playing", "Nur-Hören darf vor dem Zusammenklang nicht in die Denkphase wechseln");
    timers.advance(tNow.cycleMs - tNow.harmonicDelayMs + 100);
    assert.equal(state.listenOnly.phase, "think", "Nach dem Zusammenklang wechselt Nur-Hören in die Denkphase");
    assert.equal(spy.soundCalls().filter(c => c.name === "playStep").length, 3, "Nur-Hören muss alle 3 Klangschritte abspielen");
    sb.setListenOnlyMode(false);

    // Prüfungsmodus: bestehende Vorlage bleibt unverändert und stellt Nutzereinstellung wieder her
    state.settings.intervalMelodicThenHarmonic = true;
    const preset5 = getLex("EXAM_CATEGORY_LEVELS").interval.presets.find(p => p.id === "interval_range_5th");
    sb.startCategoryExam("interval", preset5.id);
    assert.equal(state.settings.intervalMelodicThenHarmonic, false, "Bestehende Prüfungsvorlage bleibt standardmäßig ohne Kombi-Vorspiel");
    assert.equal(state.currentExercise.playHarmonicAfter, false);
    // Wiedergabebegrenzung im Prüfungsmodus auch bei kombinierter Vorspielart: 1 Durchlauf = 3 Schritte, zählt als 1 Wiedergabe
    state.settings.mode = "interval-melodic";
    state.settings.intervalMelodicThenHarmonic = true;
    sb.generateExercise();
    state.exam.currentPromptPlayedOnce = false;
    state.exam.currentReplaysUsed = 0;
    state.exam.maxReplays = 1;
    spy.reset();
    await sb.playSequence({ examAutoStart: true });
    timers.runAll({ maxMs: 20000 });
    assert.equal(spy.soundCalls().filter(c => c.name === "playStep").length, 3);
    assert.equal(state.exam.currentPromptPlayedOnce, true);
    assert.equal(state.exam.currentReplaysUsed, 0);
    // 1. Replay erlaubt
    spy.reset();
    await sb.playSequence();
    timers.runAll({ maxMs: 20000 });
    assert.equal(spy.soundCalls().filter(c => c.name === "playStep").length, 3);
    assert.equal(state.exam.currentReplaysUsed, 1);
    // 2. Replay blockiert
    spy.reset();
    await sb.playSequence();
    timers.runAll({ maxMs: 20000 });
    assert.equal(spy.soundCalls().filter(c => c.name === "playStep").length, 0);
    sb.cleanupActiveExamState();
    assert.equal(state.settings.intervalMelodicThenHarmonic, true, "Nutzereinstellung nach Prüfung wiederhergestellt");

    // Prüfungs-Rückschau spielt kombinierte Snapshots komplett ab
    const comboSnap = {
      type: "interval-melodic",
      rootMidi: 60,
      directionSign: 1,
      playHarmonicAfter: true,
      refNote: "C4",
      targetNote: "G4",
      activeBpm: 100,
      targetKey: "P5",
      chosenKey: "P4"
    };
    spy.reset();
    sb.playSingleExamReviewSnapshot(comboSnap, "target");
    timers.runAll({ maxMs: 20000 });
    const revSteps = spy.soundCalls().filter(c => c.name === "playStep");
    assert.equal(revSteps.length, 3);
    assert.deepEqual([...revSteps[2].args[0]], ["C4", "G4"]);
    assert.equal(revSteps[2].args[3], "interval-harmonic");
  });

  t.test("6/8-Melodie: zwei Hauptpulse, drei Achtel je Puls, alle Töne bis zum Schluss", async ctx => {
    const { state, timers, spy } = setup(ctx);
    setModeLevel(state, "melody", "long-minor");
    state.settings.melodyStyle = "dictation";
    state.settings.melodyPulse = true;
    sb.pickMelodyPhraseTemplate = () => sb.makeLongMelodyTemplate("6/8", ["eeed", "dqe", "qed", "dd"]);
    sb.generateExercise();
    const ex = state.currentExercise;
    state.activeBpm = 100;
    spy.reset();
    await sb.playSequence();
    timers.runAll({ maxMs: 60000 });
    const sounds = spy.soundCalls();
    const notes = sounds.filter(c => c.name === "playStep" && c.args[3] === "melody-note");
    assert.equal(notes.length, 12);
    const start = notes[0].args[4].atTime;
    notes.forEach((note, i) => {
      assert.equal(note.args[0][0], ex.melodySlots[i].noteName);
      assert.ok(Math.abs(note.args[4].atTime - start - ex.melodySlots[i].beatOffset * 0.6) < 0.001);
    });
    const clicks = sounds.find(c => c.name === "playRhythmSequence").args[0];
    assert.equal(clicks.length, 10);
    assert.equal(clicks[2][0] - clicks[0][0], 1200);
    assert.equal(state.isPlaying, false);
  });

  t.test("Nachklopfen: hörbares Beispiel, lautlose Taps und Trefferwertung", async (ctx) => {
    const { state, timers, spy } = setup(ctx);
    setModeLevel(state, "rhythm-tap", 1);
    state.settings.rhythmTapAutoNext = false;
    sb.generateExercise();
    await sb.playSequence();
    const session = state.rhythmTapSession;
    const sequence = spy.soundCalls().find(call => call.name === "playRhythmSequence");
    assert.ok(sequence.args[0].some(event => event[1] === "clave"));
    timers.advance(50 + Math.round(2 * session.barMs));
    spy.reset();
    for (const event of session.expectedEvents) sb.handleRhythmTapInput(event.relMs);
    assert.equal(spy.soundCalls().length, 0);
    assert.equal(session.tapsMs.length, session.expectedEvents.length);
    assert.ok(sb.document.getElementById("rhythmTapPadBtn").classList.contains("is-hit"));
    assert.equal(sb.finishRhythmTapRound().passed, true);
  });

  t.test("Nachklopfen: Die Toleranz in Millisekunden steht erst ab Stufe 3", (ctx) => {
    const { state } = setup(ctx);
    for (const level of [1, 2, 3, 4]) {
      setModeLevel(state, "rhythm-tap", level);
      sb.generateExercise();
      const ex = state.currentExercise;
      const shown = level >= 3;
      assert.equal(/±\d+\u00a0ms/.test(sb.getRhythmTapHeaderBadge(ex)), shown, `Kopfzeile Stufe ${level}`);
      assert.equal(sb.getRhythmTapHeaderBadge(ex).startsWith(ex.meterKey), true);
      assert.equal(sb.getRhythmTapToleranceText(ex) !== "", shown, `Zeitstrahl Stufe ${level}`);
    }
  });

  t.test("Nachklopfen: Ein Schlag auf die nächste Eins und gleichmäßig verspäteter Ton kosten nichts", () => {
    const beat = 667;
    const evaluate = (beats, taps, tolerance = 115) =>
      sb.evaluateRhythmTaps(beats.map((b, i) => ({ relMs: Math.round(b * beat), beatIdx: i })), taps, tolerance, { barMs: 4 * beat });
    const all = [0, 1, 2, 3].map(b => b * beat);
    assert.equal(evaluate([0, 1, 2, 3], [...all, 4 * beat - 40]).passed, true);
    assert.equal(evaluate([0, 1, 2, 3], [...all, 3.5 * beat]).passed, false);
    // In einer Pause am Taktende bleibt der Schlag falsch
    assert.equal(evaluate([0, 1, 2], all).extraCount, 1);
    const late = evaluate([0, 1, 2, 3], all.map(t => t + 200));
    assert.equal(late.passed, true);
    assert.equal(late.closeCount, 4);
    assert.equal(late.avgDiffMs, 200);
    assert.equal(evaluate([0, 1, 2, 3], all.map(t => t + beat / 2)).passed, false);
    assert.equal(evaluate([0, 1, 2, 3], all.slice(1)).missedCount, 1);
    // Triolen: Der Ausgleich darf nie bis zur nächsten Note reichen
    const triplet = [0, 1, 4 / 3, 5 / 3, 2, 3];
    assert.equal(evaluate(triplet, triplet.map(b => (b + 1 / 3) * beat), 70).passed, false);
  });

  t.test("Nachklopfen: Der Hinweis nennt zu früh, zu spät, fehlende und zu viele Schläge", () => {
    const beat = 667;
    const diagnose = (beats, taps) => {
      const res = sb.evaluateRhythmTaps(beats.map(b => ({ relMs: b * beat, beatIdx: b })), taps.map(b => b * beat), 80, { barMs: 4 * beat });
      const found = sb.diagnoseRhythmTaps(res, beat);
      return { kind: found.kind, found, hint: found.kind && sb.getRhythmTapHint(found) };
    };
    const all = [0, 1, 2, 3];
    assert.equal(diagnose(all, all).kind, null);
    assert.equal(diagnose(all, []).kind, "empty");
    const early = diagnose(all, [0, 1, 1.65, 3]);
    assert.equal(early.kind, "early");
    assert.match(early.hint, /^Zu früh bei Schlag 3\./);
    assert.deepEqual([1, 2].map(i => sb.getRhythmTapMissLabel(early.found, i)), ["Verpasst", "Zu früh"]);
    const late = diagnose(all, [0, 1.35, 2, 3]);
    assert.equal(late.kind, "late");
    assert.match(late.hint, /^Zu spät bei Schlag 2\./);
    assert.equal(diagnose(all, [0, 1.35, 1.65, 3]).kind, "mixed");
    assert.equal(diagnose(all, [0, 1, 2]).kind, "missing");
    assert.equal(diagnose([0, 1, 2], all).kind, "extra");
  });

  t.test("Nachklopfen: Nach einem Fehler stehen auf Stufe 1 und 2 die Merkwörter über den Noten", async (ctx) => {
    const { state } = setup(ctx);
    const hint = sb.document.getElementById("stageFunctionText");
    const tags = () => {
      const ex = state.currentExercise;
      return ex.tapSlots.map((_, i) => { const tag = t.createStubElement(); sb.updateRhythmTapBeatTag(tag, ex, i); return tag.textContent; });
    };
    const fail = async (level, { taps = 1, lang = "de" } = {}) => {
      state.settings.language = lang;
      setModeLevel(state, "rhythm-tap", level);
      const ex = state.currentExercise = sb.buildRhythmTapExercise({
        level, meterKey: "4/4", pickedKeys: ["quarter", "eighth2", "rest", "quarter"], toleranceMs: 90, blind: level === 4
      });
      await sb.playSequence();
      const session = state.rhythmTapSession;
      session.phase = "listen";
      session.expectedEvents.slice(0, taps).forEach(event => sb.handleRhythmTapInput(event.relMs));
      sb.finishRhythmTapRound();
      return ex;
    };
    for (const level of [1, 2]) {
      await fail(level);
      assert.deepEqual(tags(), ["Brot", "Ap-fel", "–", "Brot"]);
      assert.match(hint.textContent, /^Es fehlen Schläge\. Sprich die Wörter mit\./);
    }
    await sb.playSequence();
    assert.deepEqual(tags(), ["Brot", "Ap-fel", "–", "Brot"], "beim nächsten Versuch zum Mitsprechen");
    await fail(2, { lang: "en" });
    assert.deepEqual(tags(), ["Drum", "Cof-fee", "–", "Drum"]);
    await fail(2, { taps: 0 });
    assert.equal(tags()[0], "Schlag 1", "ohne einen Schlag bleibt es beim Hinweis zum Mitklopfen");
    await fail(3);
    assert.equal(tags()[0], "Schlag 1");
    await fail(1, { lang: "fr" });
    assert.equal(tags().includes("Brot"), false, "Sprachen ohne Merkwörter");
    await fail(2, { taps: 4 });
    assert.equal(tags()[0], "Schlag 1", "nach einer richtigen Runde");
  });

  t.test("Nachklopfen: Nach der Runde startet die Leertaste nicht aus Versehen neu, Abbruch setzt das Feld zurück", async (ctx) => {
    const { state } = setup(ctx);
    setModeLevel(state, "rhythm-tap", 1);
    state.settings.rhythmTapAutoNext = false;
    sb.generateExercise();
    assert.equal(sb.isRhythmTapStartLocked(), false);
    const el = id => sb.document.getElementById(id);
    const playRound = async (isClean) => {
      await sb.playSequence();
      const session = state.rhythmTapSession;
      session.phase = "listen";
      if (isClean) for (const event of session.expectedEvents) sb.handleRhythmTapInput(event.relMs);
      sb.finishRhythmTapRound();
      return session;
    };
    let session = await playRound(true);
    assert.ok(el("skipBtn").classList.contains("is-next-ready"));
    assert.equal(sb.isRhythmTapStartLocked(), true);
    ctx.clock.advance(session.beatMs + 1);
    assert.equal(sb.isRhythmTapStartLocked(), false);
    state.settings.rhythmTapAutoNext = true;
    assert.equal(sb.isRhythmTapStartLocked(), true);

    session = await playRound(false);
    assert.equal(el("skipBtn").classList.contains("is-next-ready"), false);
    ctx.clock.advance(session.beatMs + 1);
    assert.equal(sb.isRhythmTapStartLocked(), false);

    await sb.playSequence();
    el("rhythmPadTitle").textContent = "Vorzähler: 1";
    sb.stopPlayback();
    assert.equal(el("rhythmPadTitle").textContent, "Bereit zum Klopfen");
  });

  for (const source of ["Zeitstempel", "gemeldete Latenz", "Kalibrierung"]) {
    t.test(`Nachklopfen mit Bluetooth: letzte Triole bei 260 ms Verzögerung (${source})`, async (ctx) => {
      const { state, timers, engine } = setup(ctx);
      setModeLevel(state, "rhythm-tap", 3);
      state.settings.rhythmTapAutoNext = false;
      sb.generateExercise();
      state.activeBpm = 150;
      const ex = state.currentExercise;
      ex.tapSlots = ["quarter", "rest", "quarter", "triplet"].map((cellKey, index) => ({
        index, cellKey, cell: sb.getLocalizedRhythmCell(cellKey)
      }));
      const start = ctx.clock.now();
      const elapsed = () => ctx.clock.now() - start;
      const audio = {
        state: "running",
        get currentTime() { return 10 + elapsed() / 1000; },
        baseLatency: 0.02,
        outputLatency: source === "gemeldete Latenz" ? 0.24 : 0
      };
      if (source === "Zeitstempel") {
        audio.getOutputTimestamp = () => ({
          contextTime: audio.currentTime - 0.27, performanceTime: sb.performance.now() - 10
        });
      }
      engine.getRawAudioContext = () => audio;
      engine.getAudioTime = () => audio.currentTime;
      sb.loadTapLatencyExtraMs = () => source === "Kalibrierung" ? 240 : null;
      await sb.playSequence();
      const session = state.rhythmTapSession;
      const first = 50 + 2 * session.barMs + 260;
      timers.advance(first - 141);
      assert.equal(session.phase, "demo");
      timers.advance(1);
      assert.equal(session.phase, "listen");
      for (const event of session.expectedEvents) {
        timers.advance(first + event.relMs - elapsed());
        assert.equal(sb.handleRhythmTapInput(), event.relMs);
      }
      timers.advance(500);
      assert.equal(ex.lastEvaluation.exactCount, 5);
      assert.equal(ex.lastEvaluation.extraCount, 0);
    });
  }

  t.test("Taktdiktat: Gesamtfolge, Einzeltakte, Gesamtfolge und gezielte Wiederholung", async (ctx) => {
    const { state, timers, spy } = setup(ctx);
    const plan = sb.planRhythmBars(2, 2, true);
    assert.deepEqual(Array.from(plan.bars, b => b.index), [null, 0, 1, null, 0, null, 1, null, 0, 1]);
    assert.deepEqual(Array.from(plan.bars, b => b.start), [0, 2, 4, 8, 10, 14, 16, 20, 22, 24]);
    assert.equal(plan.totalBeats, 26);
    setModeLevel(state, "rhythm-dictation", 8);
    state.settings.rhythmDictationGuided = true;
    sb.generateExercise();
    const ex = state.currentExercise;
    const attacks = ex.rhythmSlots.reduce((n, slot) => n + slot.cell.offsets.length, 0);
    const notes = () => spy.soundCalls().filter(c => c.name === "playStep");
    spy.reset();
    await sb.playSequence();
    timers.runAll({ maxMs: 180000 });
    assert.equal(notes().length, attacks * 3);
    assert.equal(state.isPlaying, false);
    spy.reset();
    await sb.repeatRhythmDictationBeat(2);
    timers.runAll();
    assert.equal(notes().length, ex.rhythmSlots[2].cell.offsets.length);
    assert.equal(state.isPlaying, false);
    spy.reset();
    await sb.playSequence();
    timers.advance(9000);
    sb.stopPlayback();
    const stopped = notes().length;
    timers.runAll({ maxMs: 180000 });
    assert.equal(notes().length, stopped);
  });

  t.test("Jeder Modus spielt mit gültigen Argumenten, endet von selbst und verstummt nach stopPlayback()", { tier: "standard" }, async (ctx) => {
    const { state, timers, engine, spy } = setup(ctx);
    const noteToMidi = getLex("noteToMidi");
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const problems = [];
    let played = 0;
    for (const [mode, spec] of Object.entries(registry)) {
      if (SKIP_PLAYBACK_KINDS.has(spec.kind)) continue;
      const levels = [...new Set([spec.levels[0], spec.levels[spec.levels.length - 1]])];
      for (const level of levels) {
        const label = `${mode} L${level}`;
        setModeLevel(state, mode, level);
        state.currentView = "exercise";
        sb.generateExercise();
        // 1. Komplett abspielen
        spy.reset();
        await sb.playSequence();
        timers.runAll({ maxMs: 120000, maxTimers: 20000 });
        await Promise.resolve();
        timers.runAll({ maxMs: 120000, maxTimers: 20000 });
        const sounds = spy.soundCalls().length;
        if (!isSilentMode(mode, level) && sounds === 0) problems.push(`${label}: playSequence erzeugt keinen Klang`);
        if (isSilentMode(mode, level) && sounds > 0) problems.push(`${label}: sollte stumm bleiben, spielt ${sounds}×`);
        problems.push(...soundArgProblems(spy, label, noteToMidi));
        if (state.isPlaying && !CONTINUOUS_MODES.has(mode)) problems.push(`${label}: isPlaying bleibt nach Ende der Wiedergabe true (Abspielknopf hängt)`);
        played += sounds > 0 ? 1 : 0;

        // 2. Abspielen, mittendrin stoppen → keine Timer mehr, kein Klang mehr
        if (isSilentMode(mode, level) || spec.kind === "midi") continue;
        state.currentView = "exercise";
        await sb.playSequence();
        timers.advance(250);
        sb.stopPlayback();
        if (engine.activeTimers.length !== 0) problems.push(`${label}: nach stopPlayback noch ${engine.activeTimers.length} Klang-Timer`);
        if (state.isPlaying) problems.push(`${label}: isPlaying nach stopPlayback true`);
        spy.reset();
        timers.advance(60000);
        const late = spy.soundCalls();
        if (late.length) problems.push(`${label}: ${late.length} Klang-Aufrufe NACH stopPlayback (${[...new Set(late.map(c => c.name))].join(", ")})`);
      }
    }
    assert.ok(played >= 25, `zu wenige Modi spielten hörbar (${played})`);
    assert.deepStrictEqual(problems.slice(0, 40), [], problems.slice(0, 40).join("\n"));
  });

  t.test("Bühne: Wer einen eigenen Text zeigt, behält ihn nach einem Stopp (Diktate nach der Einführung)", (ctx) => {
    const { state } = setup(ctx);
    const stage = () => ["stageSubtext", "stageMainText", "stageFunctionText"].map(id => sb.document.getElementById(id).textContent);
    // Reihenfolge wie in renderUI(): erst die gemeinsame Bühne, dann die Ansicht der Übung
    sb.renderUI = () => {
      const ex = state.currentExercise;
      sb.resetCentralStage();
      sb.getExerciseModeHandler(ex.type, "render")?.({ ex, btnGrid: sb.document.getElementById("degreeButtonsGrid") });
    };
    const problems = [];
    const checked = new Set();
    for (const mode of Object.keys(getLex("EXERCISE_MODE_REGISTRY"))) {
      const levels = sb.getExerciseModeSpec(mode).levels || [1];
      for (const level of levels) {
        setModeLevel(state, mode, level);
        sb.generateExercise();
        const before = stage();
        // Das Schließen der Einführung und die Taste „Stopp“ rufen beide stopPlayback() auf
        sb.stopPlayback();
        const after = stage();
        // „STATUS / Bereit“ ist der gemeinsame Ruhetext, der Name wechselt sich dort ab. Der Hinweis darunter bleibt
        if (before[0] === "STATUS") before[1] = after[1];
        else checked.add(mode);
        if (JSON.stringify(after) !== JSON.stringify(before)) problems.push(`${mode} Stufe ${level}: „${before.join(" | ")}“ wird zu „${after.join(" | ")}“`);
      }
    }
    for (const mode of ["notation-two-voice", "cadence-dictation", "voice-listening", "notation-melody-dictation"]) {
      assert.ok(checked.has(mode), `${mode} zeigt vor dem Abspielen nur „Bereit“`);
    }
    assert.deepEqual(problems, []);
  });

  t.test("Notendiktate: Nach einem Stopp ist kein Takt mehr als laufend markiert", async (ctx) => {
    const { state, timers } = setup(ctx);
    // Der Test-DOM kennt keine Selektoren, die markierten Takte stehen deshalb hier
    const marked = new Set();
    const query = sb.document.querySelectorAll;
    sb.document.querySelectorAll = sel => (sel === "#barsGrid .is-playing" ? [...marked].map(el => ({ classList: { remove: () => marked.delete(el) } })) : query.call(sb.document, sel));
    for (const mode of ["notation-melody-dictation", "notation-rhythm-entry", "notation-two-voice"]) {
      for (const level of sb.getExerciseModeSpec(mode).levels) {
        setModeLevel(state, mode, level);
        sb.generateExercise();
        const ex = state.currentExercise;
        await sb.playSequence();
        for (let i = 0; i < 200 && ex.playingBar == null; i++) timers.advance(100);
        assert.equal(ex.playingBar, 0, `${mode} Stufe ${level}: Takt 1 läuft`);
        marked.add("bar");
        sb.stopPlayback();
        assert.deepEqual([ex.playingBar, marked.size], [null, 0], `${mode} Stufe ${level}: nach Stopp`);
      }
    }
  });

  t.test("Regression: Nur-Hören mit EQ-Rauschen schaltet Flat → Boost und läuft weiter (listenOnlyCycleToken)", { tier: "standard" }, async (ctx) => {
    // Fehler bis Dez. 2026: playProdEqNoiseSequence nutzte listenOnlyCycleToken, ohne es aus ctx zu lesen →
    // ReferenceError im Timer: Boost wurde nie hörbar, der Nur-Hören-Ablauf blieb stehen.
    const { state, timers, spy } = setup(ctx);
    setModeLevel(state, "prod-eq-noise", 2);
    sb.generateExercise();
    const ex = state.currentExercise;
    let promptEnded = 0;
    sb.handleListenOnlyPromptEnded = (doneEx) => { if (doneEx === ex) promptEnded++; };
    state.listenOnly = { active: true, token: 7, timerId: null, phase: "prompt" };
    await sb.playSequence();
    assert.strictEqual(spy.count("startProductionNoiseContinuous"), 1, "Rauschen startet nicht");
    const startArgs = spy.calls.find(c => c.name === "startProductionNoiseContinuous").args[0];
    assert.strictEqual(startArgs.startBypassed, true, "Nur-Hören beginnt mit dem Flat-Rauschen");
    timers.advance(getLex("LISTEN_ONLY_EQ_FLAT_MS") + 5);
    assert.strictEqual(spy.count("setProductionNoiseBypass"), 1, "nach der Flat-Phase muss der Boost einsetzen");
    assert.strictEqual(spy.calls.find(c => c.name === "setProductionNoiseBypass").args[0], false);
    timers.advance(getLex("LISTEN_ONLY_EQ_BOOST_MS") + 5);
    assert.strictEqual(promptEnded, 1, "nach der Boost-Phase geht der Nur-Hören-Ablauf weiter");
  });

  t.test("Fehler-Hörpaar: eigene Wahl & Lösung spielen für jede Auswahl-Übung mit gültigen Tönen", { tier: "standard" }, async (ctx) => {
    const { state, timers, spy } = setup(ctx);
    const noteToMidi = getLex("noteToMidi");
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const problems = [];
    let compared = 0;
    for (const [mode, spec] of Object.entries(registry)) {
      if (spec.kind !== "mix") continue;
      for (const level of [...new Set([spec.levels[0], spec.levels[spec.levels.length - 1]])]) {
        const label = `${mode} L${level}`;
        setModeLevel(state, mode, level);
        state.currentView = "exercise";
        sb.generateExercise();
        const ex = state.currentExercise;
        // Nur Übungen mit einfacher Auswahl und Hörpaar (keine Diktat-/Notations-/Tabulatur-/Stereobild-/Studio-Band-Mechanik)
        if (!Array.isArray(ex.choices) || ex.choices.length < 2 || ex.isNotationSymbols || ex.isChordReading
            || ex.type === "rhythm-dictation" || ex.type === "melody" || ex.type === "solfege" || ex.type === "prod-soundstage"
            || (typeof sb.isStudioBandMode === "function" && sb.isStudioBandMode(ex.type))
            || ex.isNotationReading || sb.isTabMode(ex.type) || String(ex.type).startsWith("notation")) continue;
        const target = ex.targetItem && ex.targetItem.key;
        const wrong = ex.choices.find(k => k !== target);
        if (!wrong) continue;
        sb.handleAnswer(wrong, null);
        if (!state.wrongAnswerData) { problems.push(`${label}: falsche Antwort legt kein Hörpaar an`); continue; }
        if (!state.wrongAnswerData.chosen) problems.push(`${label}: Hörpaar ohne eigene Wahl (${wrong})`);
        for (const side of ["chosen", "target"]) {
          spy.reset();
          try {
            sb.playWrongAnswerCompareSide(side);
            timers.advance(8000);
          } catch (err) {
            problems.push(`${label} ${side}: ${err && err.message}`);
            continue;
          }
          if (spy.soundCalls().length === 0) problems.push(`${label} ${side}: Hörpaar bleibt stumm`);
          problems.push(...soundArgProblems(spy, `${label} ${side}`, noteToMidi));
        }
        compared++;
        sb.stopPlayback();
        state.wrongAnswerData = null;
      }
    }
    assert.ok(compared >= 25, `zu wenige Hörpaare geprüft (${compared})`);
    assert.deepStrictEqual(problems.slice(0, 40), [], problems.slice(0, 40).join("\n"));
  });

  t.test("Hintergrund: stopAllAudioSessionsForBackground beendet Übung, Nur-Hören, Metronom & Bordun – danach Ruhe, PWA-Update erlaubt", { tier: "fast" }, async (ctx) => {
    const { state, timers, engine, spy } = setup(ctx);
    const canApply = () => getLex("canApplyPwaUpdateNow")();
    state.currentView = "home";
    assert.strictEqual(canApply(), true, "Ausgangslage: Startseite ohne Klang → Update erlaubt");

    // Übungs-Wiedergabe läuft (Ansicht danach auf Startseite gestellt, damit nur isPlaying zählt)
    setModeLevel(state, "cadence", 1);
    state.currentView = "exercise";
    sb.generateExercise();
    await sb.playSequence();
    assert.ok(state.isPlaying, "Wiedergabe läuft");
    state.currentView = "home";
    assert.strictEqual(canApply(), false, "während der Wiedergabe kein Update");

    // Nur-Hören-Kreislauf und Metronom laufen zusätzlich
    state.listenOnly = { active: true, token: 3, timerId: null, phase: "prompt" };
    await sb.startMetronome();
    assert.strictEqual(state.metronome.running, true, "Metronom läuft");
    // Bordun: ohne AudioContext startet die echte Engine keinen Generator → Sitzung von Hand einsetzen
    engine.activeDroneSession = { oscs: [], nodes: [] };
    assert.strictEqual(canApply(), false);

    sb.stopAllAudioSessionsForBackground();
    assert.strictEqual(state.isPlaying, false, "Wiedergabe gestoppt");
    assert.strictEqual(state.metronome.running, false, "Metronom gestoppt");
    assert.strictEqual(engine.activeDroneSession, null, "Bordun gestoppt");
    assert.strictEqual(state.listenOnly.active, false, "Nur-Hören beendet");
    assert.strictEqual(engine.activeTimers.length, 0, "keine Klang-Timer mehr");

    spy.reset();
    timers.advance(30000);
    const late = spy.soundCalls();
    assert.deepStrictEqual(late.map(c => c.name), [], "nach dem Hintergrund-Stopp darf nichts mehr klingen");
    assert.strictEqual(timers.pending(), 0, `noch ${timers.pendingDelays().length} Timer offen: ${JSON.stringify(timers.pendingDelays())}`);
    assert.strictEqual(canApply(), true, "nach dem Aufräumen ist das PWA-Update wieder erlaubt");
  });

  t.test("canApplyPwaUpdateNow: jede laufende Sitzung blockiert das Update einzeln", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    const canApply = () => getLex("canApplyPwaUpdateNow")();
    const engine = getLex("audioEngine");
    const tuner = getLex("_tuner");
    state.currentView = "home";
    assert.strictEqual(canApply(), true);
    const cases = [
      ["Ansicht Übung", () => { state.currentView = "exercise"; }, () => { state.currentView = "home"; }],
      ["Prüfung", () => { state.exam = { active: true }; }, () => { state.exam = null; }],
      ["Tagesrunde", () => { state.dailyRound = { active: true }; }, () => { state.dailyRound = null; }],
      ["Übe-Mix", () => { state.practiceMix = { active: true }; }, () => { state.practiceMix = null; }],
      ["Wiedergabe", () => { state.isPlaying = true; }, () => { state.isPlaying = false; }],
      ["Metronom", () => { state.metronome.running = true; }, () => { state.metronome.running = false; }],
      ["Stimmgerät läuft", () => { tuner.running = true; }, () => { tuner.running = false; }],
      ["Stimmgerät startet", () => { tuner.starting = true; }, () => { tuner.starting = false; }],
      ["Bordun", () => { engine.activeDroneSession = { oscs: [], nodes: [] }; }, () => { engine.activeDroneSession = null; }],
    ];
    for (const [name, on, off] of cases) {
      on();
      assert.strictEqual(canApply(), false, `${name} muss das Update blockieren`);
      off();
      assert.strictEqual(canApply(), true, `${name}: danach wieder erlaubt`);
    }
  });

  t.test("Einführungen: Nach dem Beispiel gilt es als gehört und „Weiter“ wird zum Hauptknopf, nach einem Stopp nicht", async (ctx) => {
    const { state, timers } = setup(ctx);
    const tutorial = getLex("_exTutorial");
    const problems = [];
    const groups = new Set();
    // Beim Neuzeichnen muss der Tastaturfokus im Kasten bleiben: vorher merken, danach zurücksetzen
    const coach = ctx.dom().el("stageTutorialCoach");
    const remember = sb.rememberTutorialFocus;
    let focus = [];
    sb.rememberTutorialFocus = () => {
      coach.innerHTML = "";
      return () => focus.push(coach.innerHTML !== "");
    };
    const heardWithin = async (sec) => {
      for (let i = 0; i < sec * 4 && !tutorial.guidedHeard; i++) {
        timers.advance(250);
        await Promise.resolve();
      }
      return tutorial.guidedHeard;
    };
    try {
      for (const mode of Object.keys(getLex("EXERCISE_MODE_REGISTRY"))) for (const level of sb.getExerciseModeSpec(mode).levels || [1]) {
        setModeLevel(state, mode, level);
        sb.generateExercise();
        const group = sb.getTutorialGroupId(state.currentExercise);
        const recipe = sb.getTutorialRecipe(group);
        if (!recipe || groups.has(group) || recipe.guided.mode === "rhythm-lupe" || recipe.guided.skipListenAudio) continue;
        groups.add(group);
        sb.startGuidedTutorialStep(group, state.currentExercise);
        // Notenlesen, Singen und MIDI warten nicht auf das Ende, dort steht „Weiter“ gleich bereit
        if (!recipe.guided.playPrompt) {
          timers.advance(600);
          await Promise.resolve();
          sb.stopPlayback({ preserveStage: true });
          if (await heardWithin(30)) problems.push(`${group}: gilt nach einem Stopp als gehört`);
        }
        focus = [];
        sb.playGuidedDemoAudio(state.currentExercise, recipe);
        if (!await heardWithin(60)) problems.push(`${group}: „Weiter“ bleibt nach dem Anhören Nebenknopf`);
        else if (!focus.length || focus.includes(false)) problems.push(`${group}: Tastaturfokus geht nach dem Anhören verloren`);
        sb.stopExerciseTutorial();
      }
    } finally {
      sb.stopExerciseTutorial();
      sb.rememberTutorialFocus = remember;
    }
    assert.ok(groups.size > 25 && groups.has("notation-two-voice") && groups.has("tab-chords"), [...groups].join(", "));
    assert.deepEqual(problems, []);
  });

  t.test("Tutorial-Vorspiel: jede Mechanik spielt hörbar und verstummt beim Hintergrund-Stopp sofort", { tier: "standard" }, async (ctx) => {
    const { state, timers, engine, spy } = setup(ctx);
    const noteToMidi = getLex("noteToMidi");
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const getGroup = getLex("getTutorialGroupId");
    const isRunning = getLex("isExerciseTutorialRunning");
    const problems = [];
    const groupsSeen = new Set();
    try {
      for (const [mode, spec] of Object.entries(registry)) {
        if (spec.kind !== "mix") continue;
        setModeLevel(state, mode, spec.levels[0]);
        state.currentView = "exercise";
        sb.generateExercise();
        const group = getGroup(state.currentExercise);
        if (!group || groupsSeen.has(group)) continue;
        groupsSeen.add(group);
        const label = `${mode} (${group})`;
        spy.reset();
        try {
          await sb.runExerciseTutorialDemo();
          for (let i = 0; i < 40 && isRunning() && spy.soundCalls().length === 0; i++) {
            timers.advance(250);
            await Promise.resolve();
          }
        } catch (err) {
          problems.push(`${label}: ${err && err.message}`);
          sb.stopExerciseTutorial();
          continue;
        }
        if (!isRunning()) { problems.push(`${label}: Tutorial läuft nach dem Start nicht`); continue; }
        if (!isSilentMode(group) && spy.soundCalls().length === 0) problems.push(`${label}: Vorspiel bleibt 10 s stumm`);
        problems.push(...soundArgProblems(spy, label, noteToMidi));
        sb.stopAllAudioSessionsForBackground();
        if (isRunning()) problems.push(`${label}: Tutorial läuft nach dem Hintergrund-Stopp weiter`);
        if (engine.activeTimers.length) problems.push(`${label}: ${engine.activeTimers.length} Klang-Timer offen`);
        spy.reset();
        timers.advance(30000);
        const late = spy.soundCalls();
        if (late.length) problems.push(`${label}: ${late.length} Klang-Aufrufe nach dem Stopp (${[...new Set(late.map(c => c.name))].join(", ")})`);
        sb.stopExerciseTutorial();
      }
    } finally {
      sb.stopExerciseTutorial();
    }
    assert.ok(groupsSeen.size >= 12, `zu wenige Tutorial-Mechaniken erreicht (${[...groupsSeen].join(", ")})`);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Erster Klang: wartet auf unterwegs befindliche Instrumente, einzelne Tasten und Offline-Betrieb nicht", { tier: "fast" }, async (ctx) => {
    const { timers, engine } = setup(ctx);
    const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };
    const toasts = [];
    sb.showAppToast = (text) => { toasts.push(text); };
    const saved = { ready: engine.wave1SamplesReady, promise: engine.wave1SamplesPromise };
    const ask = async (options) => {
      const result = { value: undefined };
      sb.ensureAudioReadyFor(options).then(ok => { result.value = ok; });
      await flush();
      return result;
    };
    const guarded = { trackGen: false, guard: () => true };
    try {
      let arrive;
      engine.wave1SamplesReady = false;
      engine.wave1SamplesPromise = new Promise(resolve => { arrive = resolve; });
      const first = await ask(guarded);
      assert.strictEqual(first.value, undefined, "wartet auf das Klavier");
      assert.strictEqual((await ask({ trackGen: false })).value, true, "einzelne Tasten klingen sofort");
      timers.advance(600);
      assert.strictEqual(toasts.length, 1, "nach kurzer Zeit erscheint ein Hinweis");
      engine.wave1SamplesReady = true;
      arrive();
      await flush();
      assert.strictEqual(first.value, true);

      engine.wave1SamplesReady = false;
      engine.wave1SamplesPromise = new Promise(() => {});
      const stuck = await ask(guarded);
      timers.advance(21000);
      await flush();
      assert.strictEqual(stuck.value, true, "nach der Höchstzeit spielt der Ersatzklang");

      engine.wave1SamplesPromise = Promise.reject(new Error("offline"));
      toasts.length = 0;
      assert.strictEqual((await ask(guarded)).value, true, "gescheiterter Abruf hält nicht auf");
      assert.strictEqual(toasts.length, 0);
    } finally {
      engine.wave1SamplesReady = saved.ready;
      engine.wave1SamplesPromise = saved.promise;
    }
  });
};
