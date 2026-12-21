/** Bestandstests für practice-mix (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("practice-mix");
  runTest("Gemerkte Übungen: vollständige Konfiguration, Duplikaterkennung & Undo-Löschen", () => {
    const profileBackup = JSON.parse(JSON.stringify(appState.profile));
    const origUndoToast = sb.showUndoToast;
    let capturedUndo = null;
    sb.showUndoToast = (_msg, onUndo) => { capturedUndo = onUndo; };
    try {
      appState.profile.savedExercises = [];
      const cfg = {
        mode: "cadence",
        level: 2,
        bpm: 88,
        cadencePos: "random",
        keyMode: "easy",
        timeSignature: "3/4"
      };
      assert.equal(sb.isExerciseAlreadySaved(cfg), false);
      const first = sb.saveExerciseToProfile(cfg, { title: "Walzer-Kadenzen" });
      assert.ok(first.entry, "Übung muss gespeichert werden");
      assert.equal(first.alreadyExists, false);
      assert.equal(first.entry.timeSignature, "3/4");
      assert.equal(first.entry.cadencePos, "random");
      assert.equal(sb.isExerciseAlreadySaved(cfg), true, "Signatur muss Duplikat erkennen");

      const dup = sb.saveExerciseToProfile(cfg);
      assert.equal(dup.alreadyExists, true);
      assert.equal(appState.profile.savedExercises.length, 1, "Duplikat darf nicht doppelt angelegt werden");

      // Auch Sing-Match-Übung speicherbar
      const singRes = sb.saveExerciseToProfile({ mode: "sing-interval", level: 3, singIntervalDirection: "mixed" });
      assert.equal(singRes.entry?.mode, "sing-interval");
      assert.equal(singRes.entry?.singIntervalDirection, "mixed");
      assert.equal(appState.profile.savedExercises.length, 2);

      // Löschen & Rückgängig
      sb.deleteSavedExercise(first.entry.id);
      assert.equal(appState.profile.savedExercises.length, 1);
      assert.equal(typeof capturedUndo, "function");
      capturedUndo();
      assert.equal(appState.profile.savedExercises.length, 2, "Undo stellt gemerkte Übung wieder her");
    } finally {
      sb.showUndoToast = origUndoToast;
      appState.profile = profileBackup;
    }
  });

  runTest("Übe-Mix-Runner: Aufgaben-Schritt, Minuten-Schritt, Notenlesen-Schritt & Settings-Restore", () => {
    const profileBackup = JSON.parse(JSON.stringify(appState.profile));
    const settingsBackup = { ...appState.settings };
    const prevView = appState.currentView;
    const origSwitchView = sb.switchView;
    const origPlaySeq = sb.playSequence;
    const origOpenSummary = sb.openDailyRoundSummary;
    let lastSummary = null;
    sb.switchView = (v) => { appState.currentView = v; };
    sb.playSequence = () => {};
    sb.openDailyRoundSummary = (s) => { lastSummary = s; };
    try {
      appState.settings.mode = "cadence";
      appState.settings.difficulty = 3;
      appState.settings.autoNextAfterCorrect = false;

      const mix = sb.sanitizeMixEntry({
        id: "mix_chain_test",
        title: "Test-Kette",
        steps: [
          { mode: "interval-melodic", level: 2, bpm: 0, limitType: "tasks", limitValue: 2 },
          { mode: "rhythm-tap", level: 2, bpm: 92, limitType: "minutes", limitValue: 1 },
          { mode: "notation-treble", level: 1, bpm: 0, limitType: "tasks", limitValue: 2 }
        ]
      });
      assert.equal(mix.steps.length, 3);
      assert.ok(sb.formatMixChainSummary(mix).includes("3 Übungen"));

      const started = sb.startPracticeMix(mix, "space");
      assert.equal(started, true);
      assert.equal(sb.isPracticeMixActive(), true);
      assert.equal(appState.settings.mode, "interval-melodic");
      assert.equal(appState.settings.intervalDifficulty, 2);
      assert.ok(sb.getPracticeMixHeaderText().includes("1/3"));

      // Schritt 1: 2 Aufgaben
      const ex1 = { type: "interval-melodic", practiceMixTask: true };
      const ex2 = { type: "interval-melodic", practiceMixTask: true, hadWrongAttempt: true };
      sb.notePracticeMixSolved(ex1);
      sb.notePracticeMixSolved(ex1); // doppelt zählt nicht
      assert.equal(appState.practiceMix.doneInStep, 1);
      sb.notePracticeMixSolved(ex2);
      assert.equal(appState.practiceMix.doneInStep, 2);

      // Wechsel zu Schritt 2 (Minuten-Modus)
      assert.equal(sb.beforePracticeMixExercise(), null);
      assert.equal(appState.practiceMix.stepIdx, 1);
      assert.equal(appState.settings.mode, "rhythm-tap");
      assert.equal(appState.settings.bpm, 92);
      assert.ok(sb.getPracticeMixHeaderText().includes("1:00"));

      // 60 Sekunden simulieren (unsolved task → kein harter Abbruch, sondern timeUpInStep = true)
      const ex3 = { type: "rhythm-tap", practiceMixTask: true, isSolved: false };
      appState.currentExercise = ex3;
      for (let i = 0; i < 60; i++) sb.tickPracticeMix();
      assert.equal(appState.practiceMix.timeUpInStep, true);
      assert.ok(sb.getPracticeMixHeaderText().includes("0:00"));

      // Aktuelle Aufgabe wird gelöst → nächster beforePracticeMixExercise wechselt zu Schritt 3
      sb.notePracticeMixSolved(ex3);
      assert.equal(sb.beforePracticeMixExercise(), null);
      assert.equal(appState.practiceMix.stepIdx, 2);
      assert.equal(appState.settings.mode, "notation-treble");

      // Schritt 3: Notenlesen (2 Noten über handlePracticeMixNotationAdvance)
      const exNot = { type: "notation-treble", practiceMixTask: true, isNotationSymbols: false };
      assert.equal(sb.handlePracticeMixNotationAdvance(exNot, "correct"), false, "Nach 1. Note weiter in der Warteschlange");
      assert.equal(appState.practiceMix.doneInStep, 1);
      assert.equal(sb.handlePracticeMixNotationAdvance(exNot, "correct"), true, "Nach 2. Note ist der Mix komplett");

      assert.equal(sb.isPracticeMixActive(), false);
      assert.equal(appState.practiceMix, null);
      assert.equal(appState.settings.mode, "cadence", "Vorherige Übungseinstellungen werden exakt wiederhergestellt");
      assert.equal(appState.settings.difficulty, 3);
      assert.equal(appState.settings.autoNextAfterCorrect, false);
      assert.equal(lastSummary?.kind, "mix");
      assert.equal(lastSummary?.completed, true);
      assert.equal(lastSummary?.done, 5);
    } finally {
      if (appState.practiceMix?.active) sb.endPracticeMix({ reason: "replaced" });
      sb.switchView = origSwitchView;
      sb.playSequence = origPlaySeq;
      sb.openDailyRoundSummary = origOpenSummary;
      Object.assign(appState.settings, settingsBackup);
      appState.profile = profileBackup;
      appState.currentView = prevView;
    }
  });

  runTest("Übe-Mix: persönliche Rückmeldungen nach Rangfolge, Überspringen-Schutz & Fortschrittshinweise-Schalter", () => {
    const profileBackup = JSON.parse(JSON.stringify(appState.profile));
    const settingsBackup = { ...appState.settings };
    const prevView = appState.currentView;
    const origSwitchView = sb.switchView;
    const origPlaySeq = sb.playSequence;
    const origOpenSummary = sb.openDailyRoundSummary;
    const summaries = [];
    sb.switchView = (v) => { appState.currentView = v; };
    sb.playSequence = () => {};
    sb.openDailyRoundSummary = (s) => { summaries.push(s); };
    try {
      appState.profile = sb.createDefaultProfile();
      appState.settings.language = "de";

      // 1. Erst verwechselt (0), dann zweimal auf Anhieb (1, 1) -> persönliches Highlight
      const mix = sb.sanitizeMixEntry({
        id: "mix_fb_1",
        title: "Terzen & Dreiklänge",
        steps: [{ mode: "interval-chords", level: 1, bpm: 0, limitType: "tasks", limitValue: 3 }]
      });
      assert.ok(sb.startPracticeMix(mix, "home"));
      sb.notePracticeMixSolved({ type: "interval-chords", practiceMixTask: true, reviewScope: "interval-chords", reviewKey: "min", hadWrongAttempt: true });
      sb.notePracticeMixSolved({ type: "interval-chords", practiceMixTask: true, reviewScope: "interval-chords", reviewKey: "min", hadWrongAttempt: false });
      sb.notePracticeMixSolved({ type: "interval-chords", practiceMixTask: true, reviewScope: "interval-chords", reviewKey: "min", hadWrongAttempt: false });
      sb.beforePracticeMixExercise();
      const s1 = summaries.at(-1);
      assert.equal(s1.kind, "mix");
      assert.equal(s1.firstTry, 2);
      assert.match(s1.highlight, /zweimal auf Anhieb erkannt/);

      // 2. Überspringen unterbricht die Trefferfolge -> kein falsches „zweimal auf Anhieb“-Highlight
      assert.ok(sb.startPracticeMix(mix, "home"));
      sb.notePracticeMixSolved({ type: "interval-chords", practiceMixTask: true, reviewScope: "interval-chords", reviewKey: "min", hadWrongAttempt: true });
      sb.notePracticeMixSkipped({ type: "interval-chords", practiceMixTask: true, reviewScope: "interval-chords", reviewKey: "min" });
      sb.notePracticeMixSolved({ type: "interval-chords", practiceMixTask: true, reviewScope: "interval-chords", reviewKey: "min", hadWrongAttempt: false });
      sb.beforePracticeMixExercise();
      const s2 = summaries.at(-1);
      assert.equal(s2.highlight, "");
      assert.equal(s2.firstTry, 1);

      // 3. Ein Abschnitt vollständig auf Anhieb -> Highlight ohne doppeltes „(alles auf Anhieb)“ in der Liste
      const mixPerfect = sb.sanitizeMixEntry({
        id: "mix_fb_2",
        title: "Sauberer Lauf",
        steps: [{ mode: "interval-melodic", level: 1, bpm: 0, limitType: "tasks", limitValue: 2 }]
      });
      assert.ok(sb.startPracticeMix(mixPerfect, "home"));
      sb.notePracticeMixSolved({ type: "interval-melodic", practiceMixTask: true, reviewScope: "interval-melodic", reviewKey: "M3", hadWrongAttempt: false });
      sb.notePracticeMixSolved({ type: "interval-melodic", practiceMixTask: true, reviewScope: "interval-melodic", reviewKey: "P5", hadWrongAttempt: false });
      sb.beforePracticeMixExercise();
      const s3 = summaries.at(-1);
      assert.match(s3.highlight, /alle 2 Aufgaben auf Anhieb gelöst/);
      assert.ok(s3.notes.every(n => !n.includes("alles auf Anhieb")), "Keine doppelte Meldung in der Schrittliste");

      // 4. Neu sichere Stufe (Rang 1) schlägt „alles auf Anhieb“ (Rang 4)
      const fullBits = (1 << 20) - 1;
      const day = sb.getLevelStatsDay();
      appState.profile.levelStats["interval-melodic:1"] = [19, fullBits >> 1, day - 1, 1, 0, 0, 0, 0];
      assert.ok(sb.startPracticeMix(mixPerfect, "home"));
      sb.recordPracticeNodeResult(true, "interval-melodic:1");
      sb.notePracticeMixSolved({ type: "interval-melodic", practiceMixTask: true, reviewScope: "interval-melodic", reviewKey: "M3", hadWrongAttempt: false });
      sb.notePracticeMixSolved({ type: "interval-melodic", practiceMixTask: true, reviewScope: "interval-melodic", reviewKey: "P5", hadWrongAttempt: false });
      sb.beforePracticeMixExercise();
      const s4 = summaries.at(-1);
      assert.match(s4.highlight, /Sitzt jetzt sicher/);

      // 5. Bestandener Auffrisch-Check im Mix (Rang 2)
      appState.profile.levelStats["interval-melodic:1"] = [20, fullBits, day - 20, 2, 1, 0, day - 1, 0];
      assert.ok(sb.startPracticeMix(mixPerfect, "home"));
      appState.profile.levelStats["interval-melodic:1"] = [23, fullBits, day, 3, 1, 1, day + 35, 0];
      sb.notePracticeMixSolved({ type: "interval-melodic", practiceMixTask: true, reviewScope: "interval-melodic", reviewKey: "M3", hadWrongAttempt: false });
      sb.notePracticeMixSolved({ type: "interval-melodic", practiceMixTask: true, reviewScope: "interval-melodic", reviewKey: "P5", hadWrongAttempt: false });
      sb.beforePracticeMixExercise();
      const s5 = summaries.at(-1);
      assert.match(s5.highlight, /Aufgefrischt – sitzt weiter sicher/);

      // 6. openDailyRoundSummary zeigt persönliches Mix-Highlight nur bei aktivierten Fortschrittshinweisen
      sb.openDailyRoundSummary = origOpenSummary;
      const headline = createStubElement("p", "dailyRoundSummaryHeadline");
      const firstTryEl = createStubElement("p", "dailyRoundSummaryFirstTry");
      const notesEl = createStubElement("ul", "dailyRoundSummaryNotes");
      const prevGetById = sb.document.getElementById;
      sb.document.getElementById = (id) => {
        if (id === "dailyRoundSummaryHeadline") return headline;
        if (id === "dailyRoundSummaryFirstTry") return firstTryEl;
        if (id === "dailyRoundSummaryNotes") return notesEl;
        return prevGetById(id);
      };
      try {
        appState.profile.showProgressHints = true;
        sb.openDailyRoundSummary(s1);
        assert.equal(headline.textContent, s1.highlight);
        assert.match(firstTryEl.textContent, /2 von 3/);
        assert.ok(notesEl.innerHTML.includes("Aufgaben"));

        appState.profile.showProgressHints = false;
        sb.openDailyRoundSummary(s1);
        assert.match(headline.textContent, /Trainierte Klänge: 3/);
        assert.ok(notesEl.innerHTML.includes("Aufgaben"), "Sachliche Schrittliste bleibt bei ausgeschalteten Hinweisen sichtbar");
      } finally {
        sb.document.getElementById = prevGetById;
      }
    } finally {
      if (appState.practiceMix?.active) sb.endPracticeMix({ reason: "replaced" });
      sb.switchView = origSwitchView;
      sb.playSequence = origPlaySeq;
      sb.openDailyRoundSummary = origOpenSummary;
      Object.assign(appState.settings, settingsBackup);
      appState.profile = profileBackup;
      appState.currentView = prevView;
    }
  });
};
