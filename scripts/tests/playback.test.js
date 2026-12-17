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
const SILENT_MODES = new Set(["notation-symbols"]);
// Dauerklang bis zum Stopp bzw. bis zum Auto-Stopp der echten Engine (120 s Rauschen, Stereobild-Schleife) –
// ohne AudioContext meldet die Engine das Ende nicht, isPlaying bleibt hier also absichtlich true
const CONTINUOUS_MODES = new Set(["prod-eq-noise", "prod-soundstage"]);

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
        if (!SILENT_MODES.has(mode) && sounds === 0) problems.push(`${label}: playSequence erzeugt keinen Klang`);
        if (SILENT_MODES.has(mode) && sounds > 0) problems.push(`${label}: sollte stumm bleiben, spielt ${sounds}×`);
        problems.push(...soundArgProblems(spy, label, noteToMidi));
        if (state.isPlaying && !CONTINUOUS_MODES.has(mode)) problems.push(`${label}: isPlaying bleibt nach Ende der Wiedergabe true (Abspielknopf hängt)`);
        played += sounds > 0 ? 1 : 0;

        // 2. Abspielen, mittendrin stoppen → keine Timer mehr, kein Klang mehr
        if (SILENT_MODES.has(mode) || spec.kind === "midi") continue;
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
        // Nur Übungen mit einfacher Auswahl und Hörpaar (keine Diktat-/Notations-/Stereobild-Mechanik)
        if (!Array.isArray(ex.choices) || ex.choices.length < 2 || ex.isNotationSymbols || ex.isChordReading
            || ex.type === "rhythm-dictation" || ex.type === "melody" || ex.type === "solfege" || ex.type === "prod-soundstage"
            || ex.isNotationReading || String(ex.type).startsWith("notation")) continue;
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
        if (group !== "notation-symbols" && spy.soundCalls().length === 0) problems.push(`${label}: Vorspiel bleibt 10 s stumm`);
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
};

