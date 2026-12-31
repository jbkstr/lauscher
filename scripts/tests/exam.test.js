// Prüfungsmodus (Paket 2): jede Vorlage aller Kategorien komplett durchspielen (Antwort-Wege inkl. Stereobild &
// MIDI, Statistik, Einstellungs-Wiederherstellung), Zwischenstand in sessionStorage unter Mutationen,
// Wiederholungs-Limits samt Doppeltipp-Sperre, vorzeitiger Abbruch und Fortsetzen nach einem Neuladen.
// Gültig/kaputt/abgelaufen im Einzelfall, Snapshots und Fragenplan prüfen die Bestandstests in run-tests.js.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, ROOT, createStubElement } = t;
  const KEY = "lauschebaer_active_exam_v1";

  function setup(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom();
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    sb.switchView = (view) => { state.currentView = view; };
    sb.openExamSetupPage = () => {};
    sb.pushAppHistory = () => {};
    sb.replaceAppHistory = () => {};
    const results = [];
    sb.openExamResultView = (id, opts) => { results.push({ id, opts }); };
    state.currentView = "home";
    return { state, timers, results };
  }

  // Richtige Antwort über den Weg, den die Oberfläche in der Prüfung nimmt. false = Mechanik ohne Antwort-Kurzweg.
  async function answerCorrect(ex) {
    const tItem = ex.targetItem;
    switch (ex.type) {
      case "midi-interval": {
        const res = sb.evaluateMidiIntervalAttempt(ex.midiTask, ex.midiTask.targetMidi);
        assert.ok(res.ok, `midi-interval: Zielton ${ex.midiTask.targetMidi} wird nicht als richtig erkannt`);
        sb.handleExamMidiIntervalAnswer(ex, ex.midiTask.targetMidi, res);
        return true;
      }
      case "midi-chord": {
        const res = sb.evaluateMidiChordAttempt(ex.midiTask, [...ex.midiTask.targetMidis]);
        assert.ok(res.ok, `midi-chord: Zielakkord ${JSON.stringify(ex.midiTask.targetMidis)} wird nicht als richtig erkannt`);
        sb.handleExamMidiChordAnswer(ex, [...ex.midiTask.targetMidis], res);
        return true;
      }
      case "midi-scale": {
        const run = sb.evaluateMidiScaleExamRun(ex.midiTask, [...ex.midiTask.scaleMidis], {});
        assert.strictEqual(run.status, "correct", `midi-scale: Tonleiter ${JSON.stringify(ex.midiTask.scaleMidis)} nicht richtig (${run.status})`);
        sb.handleExamMidiScaleFinished(ex, run);
        return true;
      }
      case "solfege":
        sb.handleExamSolfegeAnswer(ex, { midi: tItem.midi, syllable: tItem.syllable }, null);
        return true;
      case "melody":
        for (let i = 0; i < ex.melodySlots.length; i++) {
          const slot = ex.melodySlots[ex.melodyStep || 0];
          sb.handleExamMelodyAnswer(ex, { syllable: slot.syllable, midi: slot.midi }, null);
          if (ex.melodyStyle === "dictation") sb.handleExamMelodyRhythmChoice(ex, slot.rhythmKey, null);
        }
        return true;
      case "rhythm-dictation":
        for (let i = 0; i < ex.rhythmSlots.length; i++) sb.handleExamRhythmDictationAnswer(ex, ex.rhythmSlots[ex.rhythmStep].cellKey, null);
        return true;
      case "rhythm-tap":
        return false; // eigene Tap-Auswertung (Suite rhythm)
      case "prod-soundstage":
        sb.handleSoundstageZoneAnswer(tItem.key, null);
        return true;
      default:
        break;
    }
    if (ex.isNotationSymbols) { sb.handleExamNotationSymbolAnswer(ex, tItem.key, null); return true; }
    if (ex.isChordReading || ex.isIntervalReading) { sb.handleExamNotationTileAnswer(ex, tItem.key, null); return true; }
    if (sb.isNotationTheoryMode(ex.type)) { sb.handleExamChoiceAnswer(ex, tItem.key, null); return true; }
    if (getLex("isNotationMode")(ex.type)) { sb.handleExamNotationAnswer(ex, { pc: Number(tItem.pc) }, t.createStubElement()); return true; }
    sb.handleExamChoiceAnswer(ex, tItem.key, null);
    return true;
  }

  // Wie die Oberfläche weitergeht: Blind-Modus per Timer, Sofort-Modus über „Nächste Frage →“
  function continueAfterAnswer(state, timers) {
    const exam = state.exam;
    if (!exam) return;
    if (exam.feedbackMode === "blind") timers.advance(500);
    else sb.advanceExamQuestion();
  }

  t.suite("exam");

  t.test("Jede Prüfungsvorlage: kompletter Durchlauf, richtige Antworten zählen, Statistik stimmt, Einstellungen zurück", { tier: "standard" }, async (ctx) => {
    const { state, timers, results } = setup(ctx);
    const levels = getLex("EXAM_CATEGORY_LEVELS");
    const problems = [];
    let presetsRun = 0;
    const modesSeen = new Set();
    for (const [cat, catDef] of Object.entries(levels)) {
      for (const [pIdx, preset] of catDef.presets.entries()) {
        const label = `${cat}/${preset.id}`;
        state.exam = null;
        state.currentView = "home";
        state.settings.mode = "cadence";
        state.settings.bpm = 77;
        state.examConfig = { count: 10, feedbackMode: pIdx % 2 ? "instant" : "blind", maxReplays: 2 };
        const before = JSON.parse(JSON.stringify(state.settings));
        const historyBefore = (state.profile.examHistory || []).length;
        results.length = 0;
        let expectedCorrect = 0;
        try {
          sb.startCategoryExam(cat, preset.id);
          const exam = state.exam;
          if (!exam || !exam.active) { problems.push(`${label}: Prüfung startet nicht`); continue; }
          if (sb.sessionStorage.getItem(KEY) === null) problems.push(`${label}: Zwischenstand nicht gespeichert`);
          sb.loadCurrentExamQuestion({ suppressAutoPlay: true }); // übernimmt sonst switchView("exercise")
          for (let i = 0; i < exam.totalQuestions; i++) {
            if (state.exam !== exam) { problems.push(`${label}: vorzeitig beendet bei Frage ${i + 1}`); break; }
            const ex = state.currentExercise;
            modesSeen.add(ex.type);
            if (exam.currentIdx !== i) problems.push(`${label} #${i}: currentIdx ${exam.currentIdx}`);
            // Moll-Kadenzen laufen bewusst als ex.type "cadence" mit tonality "minor"
            // Schlussarten (B6) laufen als ex.type "cadence-ending" mit tonality je Modus
            const typeMatches = ex.type === exam.plan[i] || (exam.plan[i] === "cadence-minor" && ex.type === "cadence" && ex.tonality === "minor")
              || (ex.type === "cadence-ending" && ((exam.plan[i] === "cadence-endings" && ex.tonality === "major") || (exam.plan[i] === "cadence-endings-minor" && ex.tonality === "minor")));
            if (!typeMatches) problems.push(`${label} #${i}: Aufgabe ${ex.type} statt Plan ${exam.plan[i]}`);
            const answered = i % 2 === 0 ? await answerCorrect(ex) : false;
            if (answered) {
              expectedCorrect++;
              if (!exam.currentAnswered) problems.push(`${label} #${i} (${ex.type}): Antwort nicht als beantwortet markiert`);
            } else {
              sb.skipCurrentExamQuestion();
            }
            if (exam.questions.length !== i + 1) { problems.push(`${label} #${i} (${ex.type}): ${exam.questions.length} Einträge statt ${i + 1}`); break; }
            const q = exam.questions[i];
            if (answered && q.status !== "correct") problems.push(`${label} #${i} (${ex.type}): richtige Antwort gewertet als ${q.status} (${q.score})`);
            if (!answered && q.status !== "skipped") problems.push(`${label} #${i} (${ex.type}): Überspringen gewertet als ${q.status}`);
            if (q.mode !== exam.plan[i]) problems.push(`${label} #${i}: Verlauf speichert Modus ${q.mode} statt ${exam.plan[i]}`);
            if (answered) continueAfterAnswer(state, timers);
          }
          if (state.exam) { problems.push(`${label}: Prüfung nach der letzten Frage nicht abgeschlossen`); continue; }
          const entry = state.profile.examHistory[0];
          if ((state.profile.examHistory || []).length !== Math.min(25, historyBefore + 1)) problems.push(`${label}: kein Verlaufseintrag`);
          if (!entry || entry.categoryKey !== cat || entry.levelId !== preset.id) { problems.push(`${label}: falscher Verlaufseintrag`); continue; }
          if (entry.totalQuestions !== 10) problems.push(`${label}: ${entry.totalQuestions} Fragen statt 10`);
          if (entry.correctCount !== expectedCorrect) problems.push(`${label}: ${entry.correctCount} richtig statt ${expectedCorrect}`);
          if (entry.correctCount + entry.partialCount + entry.wrongCount !== entry.totalQuestions) problems.push(`${label}: Zählung ${entry.correctCount}+${entry.partialCount}+${entry.wrongCount} ≠ ${entry.totalQuestions}`);
          if (entry.percent !== Math.round((expectedCorrect / 10) * 100)) problems.push(`${label}: ${entry.percent} % statt ${expectedCorrect * 10} %`);
          const breakdownTotal = (entry.moduleBreakdown || []).reduce((s, r) => s + r.total, 0);
          if (breakdownTotal !== 10) problems.push(`${label}: Modul-Aufschlüsselung summiert ${breakdownTotal}`);
          const foreign = (entry.moduleBreakdown || []).map(r => r.mode).filter(m => !preset.modes.includes(m));
          if (foreign.length) problems.push(`${label}: Aufschlüsselung enthält fremde Module ${foreign.join(", ")} (Vorlage: ${preset.modes.join(", ")})`);
          if (results.length !== 1) problems.push(`${label}: Ergebnisansicht ${results.length}× geöffnet`);
          if (sb.sessionStorage.getItem(KEY) !== null) problems.push(`${label}: Zwischenstand nach Abschluss nicht gelöscht`);
          const after = JSON.parse(JSON.stringify(state.settings));
          try { assert.deepStrictEqual(after, before); } catch (_) {
            const diff = Object.keys(before).filter(k => JSON.stringify(before[k]) !== JSON.stringify(after[k]));
            problems.push(`${label}: Einstellungen nicht zurückgesetzt (${diff.join(", ")})`);
          }
          presetsRun++;
        } catch (err) {
          problems.push(`${label}: ${err && err.stack ? err.stack.split("\n").slice(0, 3).join(" ") : err}`);
          state.exam = null;
        }
      }
    }
    assert.ok(presetsRun >= 60, `nur ${presetsRun} Vorlagen durchgespielt`);
    for (const m of ["prod-soundstage", "midi-interval", "midi-chord", "midi-scale", "notation-symbols", "melody", "rhythm-dictation"]) {
      assert.ok(modesSeen.has(m), `Prüfungen erreichen ${m} nicht`);
    }
    assert.deepStrictEqual(problems.slice(0, 30), [], problems.slice(0, 30).join("\n"));
  });

  t.test("Zwischenstand: Mutationen des gespeicherten Eintrags → abgelehnt & gelöscht oder sauber bereinigt", { tier: "standard" }, (ctx) => {
    const { state } = setup(ctx);
    const preset = sb.getExamPresetById("interval", null);
    const now = ctx.clock.now();
    const base = () => ({
      v: 1, categoryKey: "interval", levelId: preset.id, levelNumber: preset.levelNumber, feedbackMode: "instant", maxReplays: 2,
      totalQuestions: 3, currentIdx: 1, plan: [preset.modes[0], preset.modes[0], preset.modes[0]], difficultyPlan: null,
      fixedIntervalPool: null, useCustomIntervalRoot: false, solfegeSessionKey: null,
      questions: [{ qIndex: 1, mode: preset.modes[0], status: "correct", score: 1, chosenKey: "P5", targetKey: "P5", chosenLabel: "", targetLabel: "" }],
      startedWallMs: now - 60000, savedAt: now - 1000, prevSettings: { ...state.settings }, prevHasManualBpm: false,
    });
    const H = 12 * 60 * 60 * 1000;
    const rejected = {
      "kaputtes JSON": "{\"v\":1,",
      "kein Objekt": "42",
      "null": "null",
      "Version 2": (o) => { o.v = 2; },
      "savedAt fehlt": (o) => { delete o.savedAt; },
      "savedAt NaN": (o) => { o.savedAt = "abc"; },
      "abgelaufen (12 h + 1 ms)": (o) => { o.savedAt = now - H - 1; },
      "aus der Zukunft (> 60 s)": (o) => { o.savedAt = now + 60001; },
      "unbekannte Kategorie": (o) => { o.categoryKey = "nope"; },
      "unbekannte Vorlage": (o) => { o.levelId = "nope_l9"; },
      "leerer Plan": (o) => { o.plan = []; o.totalQuestions = 0; },
      "Plan > 50": (o) => { o.plan = Array(51).fill(preset.modes[0]); o.totalQuestions = 51; },
      "unbekannter Modus im Plan": (o) => { o.plan[1] = "evil-mode"; },
      "Plan kein Array": (o) => { o.plan = "interval-melodic"; },
      "Fragenzahl ≠ Plan": (o) => { o.totalQuestions = 5; },
    };
    for (const [name, mut] of Object.entries(rejected)) {
      const o = base();
      const raw = typeof mut === "string" ? mut : (mut(o), JSON.stringify(o));
      sb.sessionStorage.setItem(KEY, raw);
      assert.strictEqual(sb.loadSavedExamSession(), null, `${name}: muss abgelehnt werden`);
      assert.strictEqual(sb.sessionStorage.getItem(KEY), null, `${name}: Eintrag muss gelöscht werden`);
    }
    const accepted = {
      "gerade noch frisch (12 h − 1 ms)": [(o) => { o.savedAt = now - H + 1; }, (r) => r.currentIdx === 1],
      "leicht vorgehende Uhr (+59 s)": [(o) => { o.savedAt = now + 59000; }, () => true],
      "Rückmeldung unbekannt → blind": [(o) => { o.feedbackMode = "loud"; }, (r) => r.feedbackMode === "blind"],
      "Wiederholungen 7 → 2": [(o) => { o.maxReplays = 7; }, (r) => r.maxReplays === 2],
      "Wiederholungen 0 bleibt 0": [(o) => { o.maxReplays = 0; }, (r) => r.maxReplays === 0],
      "Schwierigkeitsplan falsche Länge → verworfen": [(o) => { o.difficultyPlan = [1, 2]; }, (r) => r.difficultyPlan === null],
      "Schwierigkeitsplan mit Müll → null-Einträge": [(o) => { o.difficultyPlan = [1, "x", 3.5]; }, (r) => JSON.stringify(r.difficultyPlan) === "[1,null,null]"],
      "mehr Antworten als Fragen → gekürzt": [(o) => { o.questions = Array(6).fill(o.questions[0]); }, (r) => r.questions.length <= 3 && r.currentIdx === r.questions.length],
      "Intervall-Pool mit Müll gefiltert": [(o) => { o.fixedIntervalPool = ["P5", "<x>", 3, "M3"]; }, (r) => JSON.stringify(r.fixedIntervalPool) === "[\"P5\",\"M3\"]"],
      "prevSettings mit falschen Typen ignoriert": [(o) => { o.prevSettings = { bpm: "schnell", mode: 5, loop: true }; },
        (r) => typeof r.prevSettings.bpm === "number" && typeof r.prevSettings.mode === "string" && r.prevSettings.loop === true],
      "prevSettings unbekannte Schlüssel ignoriert": [(o) => { o.prevSettings = { evil: 1, __proto__x: 2 }; }, (r) => !("evil" in r.prevSettings)],
    };
    for (const [name, [mut, check]] of Object.entries(accepted)) {
      const o = base();
      mut(o);
      sb.sessionStorage.setItem(KEY, JSON.stringify(o));
      const r = sb.loadSavedExamSession();
      assert.ok(r, `${name}: muss geladen werden`);
      assert.ok(check(r), `${name}: Ergebnis ${JSON.stringify({ fb: r.feedbackMode, mr: r.maxReplays, dp: r.difficultyPlan, q: r.questions.length, idx: r.currentIdx, pool: r.fixedIntervalPool })}`);
      assert.ok(r.totalQuestions === r.plan.length && r.currentIdx <= r.totalQuestions, `${name}: Invarianten`);
    }
  });

  t.test("Wiederholungs-Limit: Erstwiedergabe frei, dann genau maxReplays; 0 = unbegrenzt; Doppeltipp-Sperre 600 ms", { tier: "fast" }, (ctx) => {
    const { state } = setup(ctx);
    const consume = (opts) => sb.tryConsumeExamReplay(opts || {});
    state.exam = { active: true, currentAnswered: false, currentPromptPlayedOnce: false, currentReplaysUsed: 0, maxReplays: 2, feedbackMode: "blind", totalQuestions: 1, currentIdx: 0, plan: ["cadence"], questions: [] };
    assert.strictEqual(consume({ isInitialAuto: true }), true, "Erstwiedergabe");
    assert.strictEqual(state.exam.currentReplaysUsed, 0, "Erstwiedergabe kostet nichts");
    assert.strictEqual(consume(), true);
    assert.strictEqual(consume(), true);
    assert.strictEqual(state.exam.currentReplaysUsed, 2);
    assert.strictEqual(consume(), false, "3. Wiederholung gesperrt");
    assert.strictEqual(state.exam.currentReplaysUsed, 2, "gesperrte Wiederholung zählt nicht");
    state.exam.currentAnswered = true;
    assert.strictEqual(consume(), false, "nach der Antwort keine Wiederholung");
    // Unbegrenzt (Entdecker-Prüfungen): zählt nur mit
    state.exam = { ...state.exam, currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 0 };
    for (let i = 0; i < 10; i++) assert.strictEqual(consume(), true);
    assert.strictEqual(state.exam.currentReplaysUsed, 10);
    // Ohne Prüfung immer erlaubt
    state.exam = null;
    assert.strictEqual(consume(), true);

    // Doppeltipp-Sperre in triggerExamPlayAction
    let plays = 0;
    sb.playSequence = () => { plays++; };
    state.exam = { active: true, currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 2, lastPlayTriggerAt: 0 };
    sb.triggerExamPlayAction();
    sb.triggerExamPlayAction();
    ctx.clock.advance(599);
    sb.triggerExamPlayAction();
    assert.strictEqual(plays, 1, "Tipps innerhalb von 600 ms lösen nur eine Wiedergabe aus");
    ctx.clock.advance(2);
    sb.triggerExamPlayAction();
    assert.strictEqual(plays, 2, "nach 600 ms wieder frei");
    state.exam.currentAnswered = true;
    ctx.clock.advance(1000);
    sb.triggerExamPlayAction();
    assert.strictEqual(plays, 2, "nach der Antwort kein Abspielen über den Prüfungsknopf");
  });

  t.test("Diktat wie in der echten Prüfung: erst alles, jeder Takt dreimal, noch einmal alles, kein Nachhören; Stopp hält nur an", { tier: "standard" }, async (ctx) => {
    const { state, timers } = setup(ctx);
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    const notes = () => spy.calls.filter(c => c.name === "playStep" && c.args[3] === "melody-note").map(c => c.args[0][0]);
    const pill = () => sb.document.getElementById("examReplayPill").textContent;

    // Nur die beiden vorgesehenen Kombi-Prüfungen und nie zusammen mit „Unbegrenzt“
    const isRealExam = (category, id, cfg) => {
      state.examConfig = { count: 10, feedbackMode: "blind", maxReplays: 2, realExam: true, ...cfg };
      sb.startCategoryExam(category, id);
      const on = state.exam.realExam;
      sb.cleanupActiveExamState();
      return on;
    };
    assert.equal(isRealExam("mixed", "mixed_school_final"), true);
    assert.equal(isRealExam("mixed", "mixed_college_final"), true);
    assert.equal(isRealExam("mixed", "mixed_d3_final"), false);
    assert.equal(isRealExam("mixed", "mixed_school_final", { maxReplays: 0 }), false);
    assert.equal(isRealExam("interval", "interval_l1"), false);

    for (const mode of ["rhythm-dictation", "melody"]) {
      state.examConfig = { count: 10, feedbackMode: "blind", maxReplays: 2, realExam: true };
      sb.startCategoryExam("mixed", "mixed_school_final");
      const exam = state.exam;
      assert.equal(sb.loadSavedExamSession().realExam, true, "Neuladen behält die Wahl");
      exam.currentIdx = exam.plan.indexOf(mode);
      state.currentView = "exercise";
      const load = () => {
        sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
        spy.reset();
        return state.currentExercise;
      };
      const passes = (ex) => {
        const count = mode === "melody" ? ex.totalMelodyBeats / ex.beatsPerBar : ex.rhythmSlots.length;
        const bars = Array.from({ length: count }, (_, i) => mode === "melody"
          ? ex.melodySlots.filter(s => Math.floor(s.beatOffset / ex.beatsPerBar + 1e-6) === i).map(s => s.noteName)
          : ex.rhythmSlots[i].cell.offsets.map(() => "C5"));
        return [bars.flat(), ...bars.flatMap(b => [b, b, b]), bars.flat()];
      };

      let ex = load();
      assert.equal(pill(), "Alles · 1 von 2");
      assert.equal(sb.tryConsumeExamReplay(), false, `${mode}: Hilfsknöpfe verbrauchen den Start nicht`);
      await sb.playSequence();
      assert.equal(state.isPlaying, true);
      timers.runAll({ maxMs: 300000 });
      assert.deepEqual(notes(), passes(ex).flat(), `${mode}: Reihenfolge`);
      assert.equal(state.isPlaying, false);
      assert.equal(pill(), "Kein Replay mehr");
      await sb.playSequence();
      assert.equal(state.isPlaying, false, `${mode}: danach kein Nachhören`);

      // Stopp vor dem ersten Ton kostet nichts, später geht es mit dem nächsten Durchgang weiter
      ex = load();
      await sb.playSequence();
      timers.advance(1000);
      sb.stopPlayback();
      assert.equal(exam.dictationPass, 0);
      await sb.playSequence();
      for (let i = 0; i < 200 && !notes().length; i++) timers.advance(100);
      timers.advance(200);
      assert.equal(pill(), "Alles · 1 von 2");
      sb.stopPlayback();
      assert.equal(exam.dictationPass, 1);
      assert.equal(pill(), "Takt 1 · 1 von 3");
      spy.reset();
      await sb.playSequence();
      timers.runAll({ maxMs: 300000 });
      assert.deepEqual(notes(), passes(ex).slice(1).flat(), `${mode}: Fortsetzung`);

      // Fertig ist fertig: Die letzte Antwort beendet das Vorspielen
      ex = load();
      await sb.playSequence();
      timers.advance(12000);
      await answerCorrect(ex);
      assert.equal(state.isPlaying, false);
      assert.equal(exam.questions.at(-1).status, "correct");
      sb.cleanupActiveExamState();
    }

    const entry = { categoryKey: "mixed", levelId: "mixed_school_final", totalQuestions: 10, percent: 80, maxReplays: 2 };
    assert.equal(sb.sanitizeExamHistoryEntry({ ...entry, realExam: true }).realExam, true);
    assert.equal("realExam" in sb.sanitizeExamHistoryEntry({ ...entry, realExam: "x" }), false);
  });

  t.test("Abbruch & Fortsetzen: Abbruch ohne Verlaufseintrag; Neuladen setzt an derselben Frage fort und zählt richtig", { tier: "standard" }, async (ctx) => {
    const { state, timers, results } = setup(ctx);
    state.settings.bpm = 81;
    state.settings.mode = "solfege";
    const before = JSON.parse(JSON.stringify(state.settings));
    state.examConfig = { count: 10, feedbackMode: "instant", maxReplays: 2 };
    const preset = sb.getExamPresetById("interval", null);

    // 1. Vorzeitiger Abbruch nach 3 Antworten
    sb.startCategoryExam("interval", preset.id);
    sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
    for (let i = 0; i < 3; i++) {
      await answerCorrect(state.currentExercise);
      continueAfterAnswer(state, timers);
    }
    assert.strictEqual(state.exam.currentIdx, 3);
    let achievementEvents = 0;
    const origAch = sb.recordAchievementEvent;
    sb.recordAchievementEvent = (ev) => { if (ev && ev.type === "exam-completed") achievementEvents++; };
    sb.abortCategoryExam();
    sb.recordAchievementEvent = origAch;
    assert.strictEqual(state.exam, null);
    assert.strictEqual((state.profile.examHistory || []).length, 0, "Abbruch erzeugt keinen Verlaufseintrag");
    assert.strictEqual(achievementEvents, 0, "Abbruch zählt nicht als abgeschlossene Prüfung");
    assert.strictEqual(sb.sessionStorage.getItem(KEY), null, "Zwischenstand gelöscht");
    assert.deepStrictEqual(JSON.parse(JSON.stringify(state.settings)), before, "Einstellungen exakt zurück");

    // 2. Neuladen mitten in der Prüfung (4 von 10 beantwortet)
    sb.startCategoryExam("interval", preset.id);
    sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
    for (let i = 0; i < 4; i++) {
      if (i === 1) sb.skipCurrentExamQuestion();
      else { await answerCorrect(state.currentExercise); continueAfterAnswer(state, timers); }
    }
    const savedPlan = [...state.exam.plan];
    state.exam = null; // „Seite neu geladen“: nur sessionStorage bleibt
    state.settings = { ...state.settings, mode: "cadence" };
    assert.strictEqual(sb.restoreActiveExamSessionIfPresent(), true, "Prüfung wird wiederhergestellt");
    assert.strictEqual(state.exam.currentIdx, 4);
    assert.strictEqual(state.exam.questions.length, 4);
    assert.deepStrictEqual([...state.exam.plan], savedPlan, "gleicher Fragenplan");
    assert.strictEqual(state.currentExercise.type, savedPlan[4], "aktuelle Aufgabe passt zum Plan");
    for (let i = 4; i < 10; i++) {
      await answerCorrect(state.currentExercise);
      continueAfterAnswer(state, timers);
    }
    assert.strictEqual(state.exam, null, "abgeschlossen");
    const entry = state.profile.examHistory[0];
    assert.strictEqual(entry.totalQuestions, 10);
    assert.strictEqual(entry.correctCount, 9, "9 richtig, 1 übersprungen");
    assert.strictEqual(entry.wrongCount, 1);
    assert.strictEqual(entry.percent, 90);
    assert.strictEqual(results.length, 1);
    assert.deepStrictEqual(JSON.parse(JSON.stringify(state.settings)), before, "Einstellungen nach Fortsetzen & Abschluss exakt zurück");
  });

  t.test("Kombi-Prüfungen: balancierte Quellen, erlaubte Modi und voneinander isolierte Fragen", ctx => {
    const { state } = setup(ctx);
    const presets = getLex("MIXED_EXAM_PRESETS");
    for (const preset of presets) {
      for (const count of [10, 20, 50]) {
        const specs = sb.buildMixedExamQuestionSpecs(preset, count);
        assert.equal(specs.length, count);
        assert.equal(JSON.stringify(specs), JSON.stringify(sb.buildMixedExamQuestionSpecs(preset, count)));
        assert.equal(new Set(specs.map(spec => spec.mode)).size, preset.slots.length);
        for (const spec of specs) {
          const registry = sb.getExerciseModeSpec(spec.mode);
          assert.equal(spec.category, registry.category);
          assert.ok(registry.levels.includes(spec.apply[registry.levelSettingKey]));
          assert.ok(!/^(sing-|midi-|notation-build-|notation-chord-build|notation-melody-entry)/.test(spec.mode));
        }
      }
    }
    for (const mode of ["sing-interval", "notation-build-melodic", "notation-chord-build", "notation-melody-entry"]) {
      const registry = sb.getExerciseModeSpec(mode);
      const slots = [{ mode, apply: { [registry.levelSettingKey]: 1 } }];
      assert.equal(sb.buildMixedExamQuestionSpecs({ slots }, 10).length, 0);
    }
    const before = JSON.parse(JSON.stringify(state.settings));
    state.examConfig = { count: 10, feedbackMode: "instant", maxReplays: 0 };
    sb.startCategoryExam("mixed", "mixed_college_final");
    const exam = state.exam;
    const modes = ["melody", "notation-interval-mixed", "interval-harmonic", "cadence-minor", "modulation"];
    for (const mode of modes) {
      exam.currentIdx = exam.plan.indexOf(mode);
      sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
      const spec = exam.questionSpecs[exam.currentIdx];
      for (const [k, v] of Object.entries(spec.apply)) assert.equal(state.settings[k], v);
      assert.equal(state.settings.rhythmTapReadMode, false);
      assert.equal(state.settings.notationKeyMode, "none");
      assert.equal(state.settings.melodyStyle, spec.apply.melodyStyle || "rhythmic");
      assert.equal(state.settings.melodyOctaveMode, spec.apply.melodyOctaveMode || "single");
      assert.equal(state.settings.cadencePos, spec.apply.cadencePos || "last");
      assert.equal(state.settings.intervalMelodicThenHarmonic, false);
      assert.equal(JSON.stringify(exam.fixedIntervalPool), JSON.stringify(spec.fixedIntervalPool || null));
      assert.equal(sb.getCurrentExamReplayLimit(exam), mode === "melody" ? 2 : 0);
      if (mode === "melody") {
        assert.ok(sb.tryConsumeExamReplay());
        assert.ok(sb.tryConsumeExamReplay());
        assert.ok(sb.tryConsumeExamReplay());
        assert.equal(sb.tryConsumeExamReplay(), false);
      }
    }
    sb.abortCategoryExam();
    assert.equal(state.exam, null);
    assert.deepEqual(JSON.parse(JSON.stringify(state.settings)), before);
  });

  t.test("Kombi-Prüfung: Fortsetzen, Rückschau, Auffrischung und optionaler Pfad-Abschluss", async ctx => {
    const { state, timers, results } = setup(ctx);
    state.examConfig = { count: 10, feedbackMode: "instant", maxReplays: 2 };
    state.settings.melodyStyle = "steady";
    state.settings.notationKeyMode = "easy";
    const before = JSON.parse(JSON.stringify(state.settings));
    const path = sb.getLearningPathById("entrance-ear");
    const step = path.stages[path.stages.length - 1].steps.find(s => s.category === "mixed");
    assert.ok(step.optional);
    assert.equal(sb.getLearningPathStepStatus(step), null);
    assert.ok(sb.launchLearningPathStep(path.id, sb.getLearningPathStepKey(step)));
    assert.ok(state.exam.isMixed);
    assert.equal(state.exam.returnPathId, path.id);
    sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
    for (let i = 0; i < 4; i++) {
      if (i === 0) sb.skipCurrentExamQuestion();
      else {
        assert.ok(await answerCorrect(state.currentExercise));
        continueAfterAnswer(state, timers);
      }
    }
    const saved = sb.sessionStorage.getItem(KEY);
    const questionSpecs = JSON.stringify(state.exam.questionSpecs);
    const tampered = JSON.parse(saved);
    tampered.questionSpecs[0].mode = "sing-interval";
    sb.sessionStorage.setItem(KEY, JSON.stringify(tampered));
    assert.equal(sb.loadSavedExamSession(), null);
    sb.sessionStorage.setItem(KEY, saved);
    state.exam = null;
    assert.ok(sb.restoreActiveExamSessionIfPresent());
    assert.equal(state.exam.currentIdx, 4);
    assert.equal(state.exam.questions.length, 4);
    assert.equal(JSON.stringify(state.exam.questionSpecs), questionSpecs);
    for (let i = 4; i < 10; i++) {
      assert.ok(await answerCorrect(state.currentExercise));
      continueAfterAnswer(state, timers);
    }
    const entry = state.profile.examHistory[0];
    assert.equal(entry.categoryKey, "mixed");
    assert.equal(entry.levelId, step.preset);
    assert.equal(entry.percent, 90);
    assert.equal(entry.reviewItems.length, 10);
    assert.equal(entry.moduleBreakdown.reduce((sum, item) => sum + item.total, 0), 10);
    assert.ok(state.profile.examRefresh[sb.getExamRefreshKey("mixed", step.preset)]);
    assert.equal(sb.getLearningPathStepStatus(step), "done");
    assert.equal(sb.getLearningPathProgress(path).optionalDone, 1);
    assert.equal(results.length, 1);
    assert.equal(results[0].opts.returnView, "path-detail");
    assert.deepEqual(JSON.parse(JSON.stringify(state.settings)), before);
    const modulation = entry.reviewItems.find(item => item.mode === "modulation");
    assert.ok(modulation.audioSnapshot.bars.length > 0);
    assert.ok(sb.playSingleExamReviewSnapshot(modulation.audioSnapshot, "target") > 0);
    sb.launchWeakestExamModule(entry, "melody");
    assert.equal(state.settings.melodyStyle, "dictation");
    assert.equal(state.settings.melodyRange, "long-minor");
  });

  t.test("Regression: Moll-Kadenz-Prüfung – Verlauf zählt „cadence-minor“, „Schwächstes Modul üben“ startet Moll", { tier: "fast" }, async (ctx) => {
    const { state, timers } = setup(ctx);
    state.examConfig = { count: 10, feedbackMode: "instant", maxReplays: 2 };
    const preset = sb.getExamPresetById("cadence", "cadence_minor_l1");
    assert.ok(preset && preset.modes.includes("cadence-minor"), "Vorlage cadence_minor_l1");
    sb.startCategoryExam("cadence", preset.id);
    sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
    for (let i = 0; i < 10; i++) {
      const ex = state.currentExercise;
      assert.strictEqual(ex.tonality, "minor");
      // nur die erste Hälfte richtig → Kadenzen sind das schwächste (einzige) Modul
      if (i < 5) { await answerCorrect(ex); continueAfterAnswer(state, timers); } else sb.skipCurrentExamQuestion();
    }
    const entry = state.profile.examHistory[0];
    assert.deepStrictEqual(entry.moduleBreakdown.map(r => r.mode), ["cadence-minor"], "Aufschlüsselung nennt Moll-Kadenzen");
    assert.ok(entry.reviewItems.every(r => r.mode === "cadence-minor"), "Rückschau-Einträge tragen den Prüfungsmodus");
    state.settings.mode = "interval-melodic";
    sb.launchWeakestExamModule(entry, entry.moduleBreakdown[0].mode);
    assert.strictEqual(state.settings.mode, "cadence-minor", "„Schwächstes Modul üben“ startet Moll-Kadenzen");
  });

  t.test("Bestehensgrenze: Ergebnis, Titel, Lernpfad, Wiederholung und Meilensteine richten sich nach derselben Zahl", { tier: "fast" }, (ctx) => {
    const { state } = setup(ctx);
    const limit = getLex("EXAM_PASS_PERCENT");
    assert.equal(limit, 80);
    assert.deepEqual([limit - 1, limit, "80", null, undefined, NaN].map(p => sb.isExamPassed(p)), [false, true, true, false, false, false]);
    assert.deepEqual([49, 50, limit - 1, limit, 89, 90].map(p => sb.getLauschebaerExamBadge(p).title),
      ["Dranbleiben lohnt sich", "Guter Kurs", "Guter Kurs", "Starker Lauscher", "Starker Lauscher", "Lauscher-Meister"]);
    assert.deepEqual([49, 50, limit - 1, limit].map(p => sb.getExamPercentClass(p)), ["is-low", "is-mid", "is-mid", "is-ok"]);

    // Jeder Prüfungsschritt in jedem Lernpfad, keiner mit einer eigenen Grenze
    const steps = getLex("LEARNING_PATHS").flatMap(path => [...sb.getLearningPathSteps(path)].map(entry => entry.step)).filter(step => step.kind === "exam");
    assert.ok(steps.length >= 20);
    for (const step of steps) {
      const label = `${step.category}/${step.preset}`;
      const statusAt = percent => {
        state.profile.examRefresh = {};
        state.profile.examHistory = [{ categoryKey: step.category, levelId: step.preset, percent }];
        return sb.getLearningPathStepStatus(step);
      };
      assert.deepEqual([statusAt(limit - 1), statusAt(limit)], ["started", "done"], label);
      assert.match(sb.getLearningPathStepSub(step), /bestanden ab 80\u00a0%$/, label);
      assert.equal(sb.getNextExamRefreshState(null, limit - 1, 100), null, label);
      assert.ok(sb.getNextExamRefreshState(null, limit, 100), label);
    }

    const passedAt = percent => {
      ctx.resetAppState();
      state.profile.examHistory = [];
      sb.recordAchievementEvent({ type: "exam-completed", categoryKey: "interval", levelId: "interval_l1", questionCount: 10, percent, feedbackMode: "blind", maxReplays: 2 });
      const { examCategoriesPassed, strictExamPassed } = state.profile.achievements.stats;
      return [examCategoriesPassed.length, Boolean(strictExamPassed)];
    };
    assert.deepEqual([passedAt(limit - 1), passedAt(limit)], [[0, false], [1, true]]);
  });

  t.test("Ergebnisseite: bestanden oder noch nicht, „Neuer Bestwert“ erst ab dem zweiten Versuch, „Gelöst“ statt „Punkte“", { tier: "fast" }, (ctx) => {
    const openResultView = sb.openExamResultView; // setup() ersetzt sie
    const { state } = setup(ctx);
    sb.openExamResultView = openResultView;
    const box = sb.document.getElementById("examResultContent");
    // Prüfung mit dem gewünschten Ergebnis abschließen, sonst über den echten Weg
    const finish = percent => {
      sb.startCategoryExam("interval", "interval_l2");
      const total = state.exam.totalQuestions;
      assert.equal(total, 10);
      const right = percent / 10;
      state.exam.questions = Array.from({ length: total }, (_, i) => {
        const score = Math.max(0, Math.min(1, Math.round((right - i) * 100) / 100));
        return { qIndex: i + 1, mode: "interval-melodic", targetKey: "P5", chosenKey: "P4", score, status: score === 1 ? "correct" : score > 0 ? "partial" : "wrong" };
      });
      sb.completeCategoryExam();
      return box.innerHTML;
    };
    const passText = html => (/id="examResultPass"[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] || "").replace(/<[^>]+>/g, "").trim();
    const isBest = html => html.includes("Neuer Bestwert!");

    const first = finish(0);
    assert.equal(passText(first), "Noch nicht bestanden · Ziel: 80\u00a0%");
    assert.equal(isBest(first), false, "Der erste Versuch ist kein neuer Bestwert, erst recht nicht mit 0 %");
    assert.match(first, /aria-labelledby="examResultScore examResultPass examResultTitle"/, "Der Fokus liest das Ergebnis mit");

    const better = finish(75);
    assert.equal(passText(better), "Noch nicht bestanden · Ziel: 80\u00a0%");
    assert.deepEqual([isBest(better), better.includes("Guter Kurs"), better.includes("Starker Lauscher")], [true, true, false]);
    assert.match(better, /7\.5 \/ 10<\/span>\s*<span class="exam-metric-lbl">Gelöst</);
    assert.match(better, /Teils gelöst · 0\.5/);
    assert.doesNotMatch(better, /Punkte|Pkt\./);

    assert.equal(isBest(finish(70)), false, "schlechter als zuvor");
    const passed = finish(80);
    assert.deepEqual([passText(passed), isBest(passed), passed.includes("Starker Lauscher")], ["Bestanden", true, true]);
    assert.equal(isBest(finish(80)), false, "gleich gut ist kein neuer Bestwert");

    // Fällige Wiederholung: eine Aussage statt zwei
    state.profile.examRefresh["interval:interval_l2"][1] = sb.getLevelStatsDay();
    const repeated = finish(90);
    assert.equal(passText(repeated), "Wiederholung bestanden");
    assert.equal(repeated.split("bestanden").length, 2);

    // Aus dem Verlauf geöffnet: derselbe Befund, kein nachträglicher Bestwert
    const oldEntry = state.profile.examHistory.find(entry => entry.percent === 75);
    sb.openExamResultView(oldEntry.id);
    assert.deepEqual([passText(box.innerHTML), isBest(box.innerHTML)], ["Noch nicht bestanden · Ziel: 80\u00a0%", false]);
  });

  t.test("Barrierefreiheit: Abbruch-Banner hat einen Namen, fokussiert „Weiterprüfen“ und gibt den Fokus zurück; Tutorial-Karte liest nur den Text vor",
    { tier: "fast", lex: ["_examAbortReturnFocusEl"] }, (ctx) => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const tagOf = (id) => (html.match(new RegExp(`<[a-z]+[^>]*\\bid="${id}"[^>]*>`)) || [""])[0];
    const banner = tagOf("examAbortConfirmBanner");
    assert.ok(/aria-labelledby="examAbortTitle"/.test(banner) && tagOf("examAbortTitle"), "Banner: aria-labelledby auf den Titel");
    assert.ok(/aria-describedby="examAbortSub"/.test(banner) && tagOf("examAbortSub"), "Banner: aria-describedby auf den Untertext");
    const card = tagOf("exerciseTutorialCard");
    assert.ok(/aria-labelledby="exTutorialTitle"/.test(card) && tagOf("exTutorialTitle"), "Tutorial-Karte: aria-labelledby auf den Titel");
    assert.ok(!/aria-live/.test(card), "Tutorial-Karte: kein aria-live auf der ganzen Karte (sonst werden alle Knöpfe vorgelesen)");
    assert.ok(/aria-live="polite"/.test(tagOf("exTutorialText")), "Tutorial-Text: aria-live");

    const state = ctx.resetAppState();
    const dom = ctx.dom();
    state.exam = { active: true };
    const focusable = (extra = {}) => Object.assign(createStubElement(), { isConnected: true, focusCalls: 0, closest: () => null }, extra);
    const bannerEl = dom.el("examAbortConfirmBanner");
    const inside = new Set();
    bannerEl.contains = (el) => inside.has(el);
    const continueBtn = dom.el("examContinueBtn");
    const abortBtn = dom.el("examAbortBtn");
    for (const el of [continueBtn, abortBtn]) {
      el.focusCalls = 0;
      el.focus = () => { el.focusCalls++; sb.document.activeElement = el; };
    }
    inside.add(continueBtn);
    inside.add(dom.el("examConfirmAbortBtn"));
    bannerEl.classList.add("hidden");

    // Öffnen per Tastatur: Fokus auf „Weiterprüfen“, Schließen gibt ihn an den Auslöser zurück
    const trigger = focusable();
    trigger.focus = () => { trigger.focusCalls++; sb.document.activeElement = trigger; };
    sb.document.activeElement = trigger;
    sb.requestExamAbort();
    assert.ok(!bannerEl.classList.contains("hidden"), "Banner sichtbar");
    assert.strictEqual(continueBtn.focusCalls, 1, "Fokus auf „Weiterprüfen“");
    sb.requestExamAbort(); // zweiter Tipp merkt sich nicht den Banner-Knopf als Auslöser
    sb.cancelExamAbort();
    assert.ok(bannerEl.classList.contains("hidden"), "Banner verborgen");
    assert.strictEqual(trigger.focusCalls, 1, "Fokus zurück zum Auslöser");

    // Auslöser inzwischen verborgen → Rückfall auf „Abbrechen“
    const hiddenTrigger = focusable({ closest: () => createStubElement() });
    sb.document.activeElement = hiddenTrigger;
    sb.requestExamAbort();
    sb.cancelExamAbort();
    assert.strictEqual(hiddenTrigger.focusCalls, 0, "verborgener Auslöser bekommt keinen Fokus");
    assert.strictEqual(abortBtn.focusCalls, 1, "Rückfall auf den Abbrechen-Knopf");

    // Liegt der Fokus beim Schließen nicht im Banner (z. B. Android-„Zurück“), wird niemandem der Fokus genommen
    const outsideTrigger = focusable();
    sb.document.activeElement = outsideTrigger;
    sb.requestExamAbort();
    const elsewhere = focusable();
    sb.document.activeElement = elsewhere;
    sb.cancelExamAbort();
    assert.strictEqual(outsideTrigger.focusCalls, 0, "kein Fokus-Sprung, wenn der Fokus woanders liegt");
    assert.strictEqual(sb.document.activeElement, elsewhere);

    // Ohne laufende Prüfung öffnet nichts
    state.exam = { active: false };
    sb.requestExamAbort();
    assert.ok(bannerEl.classList.contains("hidden"), "ohne Prüfung kein Banner");
  });

  t.test("Barrierefreiheit: Fragewechsel führt zur neuen Frage, Sofort-Feedback nennt Auswahl und Lösung, der Blind-Modus verrät nichts",
    { tier: "fast" }, async (ctx) => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const promptTag = (html.match(/<[a-z]+[^>]*\bid="inputPromptText"[^>]*>/) || [""])[0];
    assert.ok(/role="heading"/.test(promptTag) && /tabindex="-1"/.test(promptTag), "Fragetext ist eine per Skript fokussierbare Überschrift");

    const openResultView = sb.openExamResultView; // setup() ersetzt sie
    const { state, results } = setup(ctx);
    const dom = ctx.dom();
    const said = [];
    sb.announceForScreenReader = (text) => { said.push(text); };
    const last = () => said[said.length - 1] || "(keine Ansage)";
    dom.el("examAbortConfirmBanner").contains = () => false;
    const prompt = dom.el("inputPromptText");
    sb.renderUI = () => { prompt.textContent = "Welches Intervall erklingt?"; };
    prompt.focusCalls = 0;
    prompt.focus = () => { prompt.focusCalls++; };
    const start = (category, levelId, feedbackMode) => {
      sb.document.activeElement = sb.document.body;
      state.examConfig = { count: 10, feedbackMode, maxReplays: 2 };
      sb.startCategoryExam(category, levelId);
      sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
      return state.currentExercise;
    };

    let ex = start("interval", "interval_l1", "instant");
    assert.strictEqual(prompt.focusCalls, 1, "erste Frage bekommt den Fokus");
    assert.strictEqual(prompt.getAttribute("aria-labelledby"), "examCounterPill inputPromptText", "Name mit Zähler");
    const wrongKey = ex.choices.map(c => c.key || c).find(key => key !== ex.targetItem.key);
    sb.handleExamChoiceAnswer(ex, wrongKey, createStubElement());
    assert.match(last(), /^Noch nicht ganz\. Gewählt: .+, Lösung: .+\.$/);

    // Fokus auf einem sichtbaren Element der Übung (z. B. „Abspielen“) bleibt dort, die Frage wird angesagt
    const control = Object.assign(createStubElement(), { closest: (sel) => (sel.includes("#viewExercise") ? createStubElement() : null), getClientRects: () => [{}] });
    sb.document.activeElement = control;
    sb.advanceExamQuestion();
    assert.strictEqual(prompt.focusCalls, 1, "niemandem den Fokus wegnehmen");
    assert.strictEqual(last(), "Frage 2 / 10. Welches Intervall erklingt?");
    ex = state.currentExercise;
    sb.handleExamChoiceAnswer(ex, ex.targetItem.key, createStubElement());
    assert.match(last(), /^Richtig! ./);
    // „Nächste Frage“ hatte den Fokus und ist jetzt ausgeblendet
    control.getClientRects = () => [];
    sb.advanceExamQuestion();
    assert.strictEqual(prompt.focusCalls, 2, "ausgeblendetes Element: Fokus zur Frage");

    // Beim Lesen wird erst die richtige, dann die gewählte Kachel markiert: Der Beobachter würde „Richtig“ melden
    let observed = null;
    sb.MutationObserver = class { constructor(callback) { observed = callback; } observe() {} };
    sb.Element = Object;
    sb.initAnswerFeedbackAnnouncer();
    const tile = createStubElement();
    tile.classList.add("btn-correct");
    said.length = 0;
    observed([{ target: tile, oldValue: "degree-btn" }]);
    assert.deepStrictEqual(said, [], "in der Prüfung schweigt der Beobachter");

    // Mehrteilige Frage: nächster Ton, im Blind-Modus ohne Ergebnis
    for (const [feedbackMode, pattern] of [["instant", /^Gewählt: \S+, Lösung: \S+\. .*Ton 2 von \d+/], ["blind", /^Tippe Ton 2 von \d+ auf der Klaviatur:$/]]) {
      ex = start("melody", "melody_l1", feedbackMode);
      const slot = ex.melodySlots[0];
      sb.handleExamMelodyAnswer(ex, { syllable: slot.syllable === "Re" ? "Mi" : "Re", midi: slot.midi + 2 }, null);
      assert.match(last(), pattern, feedbackMode);
    }

    // Ergebnisseite: Überschrift erst nach dem Ansichtswechsel fokussieren, denn der zeichnet die Seite neu
    sb.completeCategoryExam();
    const order = [];
    sb.switchView = () => { order.push("Ansicht"); };
    dom.el("examResultTitle").focus = () => { order.push("Fokus"); };
    openResultView(null, { entryObj: results[0].opts.entryObj });
    assert.deepStrictEqual(order, ["Ansicht", "Fokus"]);
    sb.syncExamExerciseControls();
    assert.strictEqual(prompt.getAttribute("aria-labelledby"), null, "ohne Prüfung kein Zähler am Fragetext");
    observed([{ target: tile, oldValue: "degree-btn" }]);
    assert.match(last(), /^Richtig/, "im Training sagt der Beobachter die Kachel an");
  });

  t.test("Barrierefreiheit: Nach der Antwort mit Sofort-Feedback geht der Fokus auf „Nächste Frage“, Nachklopfen und andere Knöpfe behalten ihn",
    { tier: "fast", lex: ["globalPointerTrackerBound", "lastPointerInputPoint"] }, (ctx) => {
    const { state } = setup(ctx);
    const dom = ctx.dom();
    const said = [];
    sb.announceForScreenReader = () => said.push("Ansage");
    dom.el("examAbortConfirmBanner").contains = () => false;
    const next = dom.el("examNextQuestionBtn");
    next.focus = (options) => { said.push("Fokus"); next.focusOptions = options; };
    const visible = (area) => Object.assign(createStubElement(), {
      isConnected: true, getClientRects: () => [{}], closest: (sel) => (area && sel.includes(area) ? createStubElement() : null)
    });
    const answer = (category, levelId, active, feedbackMode = "instant") => {
      state.examConfig = { count: 10, feedbackMode, maxReplays: 2 };
      sb.startCategoryExam(category, levelId);
      sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
      sb.document.activeElement = active;
      said.length = 0;
      const ex = state.currentExercise;
      sb.handleExamChoiceAnswer(ex, ex.targetItem.key, createStubElement());
      return said.join(" → ");
    };

    assert.strictEqual(answer("interval", "interval_l1", visible("#degreeButtonsGrid")), "Fokus → Ansage", "Fokus auf der Kachel: erst weiter, dann das Ergebnis");
    assert.strictEqual(next.focusOptions.preventScroll, true, "die Übung scrollt nie");
    assert.ok(!("focusVisible" in next.focusOptions), "Tastatur: Fokusring");
    // Safari meldet Enter als Klick mit detail 0 und den Koordinaten des Knopfs: trotzdem Tastatur
    const listeners = {};
    sb.document.addEventListener = (type, fn) => { listeners[type] = fn; };
    getLex("globalPointerTrackerBound = false");
    sb.bindGlobalPointerInputTracker();
    listeners.keydown();
    listeners.click({ detail: 0, clientX: 243, clientY: 625 });
    answer("interval", "interval_l1", visible("#degreeButtonsGrid"));
    assert.ok(!("focusVisible" in next.focusOptions), "Enter in Safari: Fokusring");
    listeners.pointerdown({ clientX: 243, clientY: 625 });
    listeners.click({ detail: 1, clientX: 243, clientY: 625 });
    answer("interval", "interval_l1", visible("#degreeButtonsGrid"));
    assert.strictEqual(next.focusOptions.focusVisible, false, "Tippen: kein Fokusring");
    listeners.keydown();
    assert.strictEqual(answer("interval", "interval_l1", sb.document.body), "Fokus → Ansage", "Antwort neu gezeichnet (Stereobild, MIDI-Akkorde)");
    assert.strictEqual(answer("interval", "interval_l1", visible("#inputPromptText")), "Fokus → Ansage", "Antwort am MIDI-Keyboard, Fokus noch auf der Frage");
    assert.strictEqual(answer("interval", "interval_l1", visible("")), "Ansage", "anderer bedienbarer Knopf behält den Fokus");
    assert.ok(!answer("interval", "interval_l1", visible("#degreeButtonsGrid"), "blind").includes("Fokus"), "Blind-Modus schaltet selbst weiter");

    // Ein verspäteter Schlag mit der Leertaste würde das Ergebnis überspringen
    said.length = 0;
    state.exam.feedbackMode = "instant";
    state.currentExercise = { type: "rhythm-tap" };
    sb.document.activeElement = visible("#inputPromptText");
    sb.showExamPostAnswerNextBar();
    assert.deepStrictEqual(said, ["Ansage"], "Nachklopfen");

    const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
    assert.match(app, /getElementById\("examNextQuestionBtn"\)\?\.addEventListener\("keydown", \(e\) => \{\s*if \(e\.repeat\) e\.preventDefault\(\);/, "gehaltenes Enter überspringt das Ergebnis nicht");
  });

  t.test("Prüfungen: „Nächste Frage“ ersetzt die Transportknöpfe und nimmt dem Antwortbereich keine Höhe", { tier: "fast" }, (ctx) => {
    const { state } = setup(ctx);
    const dom = ctx.dom();
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const dockHtml = html.slice(html.indexOf('id="exerciseDockBar"'), html.indexOf('id="warmupDockBar"'));
    assert.ok(dockHtml.includes('id="examPostAnswerBar"'), "die Leiste gehört in die Transportleiste");

    const dock = dom.el("exerciseDockBar");
    const answer = (category, levelId, feedbackMode) => {
      state.examConfig = { count: 10, feedbackMode, maxReplays: 2 };
      sb.startCategoryExam(category, levelId);
      sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
      const ex = state.currentExercise;
      sb.handleExamChoiceAnswer(ex, ex.targetItem.key, createStubElement());
      return dock.classList.contains("is-exam-next");
    };
    assert.strictEqual(answer("interval", "interval_l1", "instant"), true, "Sofort-Feedback");
    sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
    assert.strictEqual(dock.classList.contains("is-exam-next"), false, "neue Frage: Abspielen und Überspringen sind zurück");
    assert.strictEqual(answer("interval", "interval_l1", "blind"), false, "Blind-Modus schaltet selbst weiter");
  });

  t.test("Tonleiter-Prüfung: Nach der Antwort zeigt die Klaviatur Lösung und falsche Tasten", { tier: "fast" }, (ctx) => {
    const { state, timers } = setup(ctx);
    const wrap = ctx.dom().el("solfegeKeyboardWrap");
    const play = (feedbackMode) => {
      state.examConfig = { count: 10, feedbackMode, maxReplays: 2 };
      sb.startCategoryExam("modes", "midi_scale_l1");
      sb.loadCurrentExamQuestion({ suppressAutoPlay: true });
      const ex = state.currentExercise;
      assert.strictEqual(ex.type, "midi-scale");
      const root = Math.round(ex.midiTask.rootMidi);
      const scale = [...ex.midiTask.scaleIntervals].map(i => root + i);
      const keys = new Map();
      for (let m = root - 2; m <= root + 14; m++) keys.set(m, Object.assign(createStubElement(), { dataset: { midi: String(m) } }));
      wrap.classList.add("is-midi-fallback");
      wrap.querySelectorAll = () => [...keys.values()];
      // Zweiter Ton einen Halbton über dem Grundton: gehört zu keiner Dur-/Moll-Tonleiter
      const played = scale.map((m, i) => (i === 1 ? root + 1 : m));
      played.forEach(m => sb.handleMidiPlayFallbackKeyTap(m, keys.get(m)));
      const marked = (cls) => [...keys].filter(([, el]) => el.classList.contains(cls)).map(([m]) => m);
      return { scale, wrong: root + 1, marked };
    };

    const open = play("instant");
    assert.ok(!open.scale.includes(open.wrong), "Testton liegt außerhalb der Tonleiter");
    const check = (when) => {
      assert.deepStrictEqual(open.marked("key-correct"), open.scale, `${when}: ganze Tonleiter grün, auch der nicht gespielte Ton`);
      assert.deepStrictEqual(open.marked("key-wrong"), [open.wrong], `${when}: falsche Taste rot`);
      assert.deepStrictEqual(open.marked("is-done"), [], when);
    };
    check("sofort");
    timers.advance(400);
    check("nach dem Aufblitzen der letzten Töne");

    const blind = play("blind");
    assert.deepStrictEqual([...blind.marked("key-correct"), ...blind.marked("key-wrong")], [], "Blind-Modus verrät nichts");
  });

  t.test("Rückschau: Rhythmen stehen als Notenbild mit gesprochenem Namen da, ältere Einträge bleiben Text", { tier: "fast" }, () => {
    const html = sb.buildExamRhythmReviewHTML(["quarter", "rest"]);
    assert.equal((html.match(/<svg/g) || []).length, 2);
    assert.match(html, /role="img" aria-label="[^"]+; [^"]+"/);
    for (const keys of [undefined, [], ["quarter", "unbekannt"]]) assert.equal(sb.buildExamRhythmReviewHTML(keys), "");
  });
};
