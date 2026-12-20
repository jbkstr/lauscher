/** Phase 5b – C4 Stimmen heraushören (voice-listening): Satzregeln, Alternativen, Hilfe, Audio & Mix. */
"use strict";

const { checkMarkup } = require("./lib/svg");
const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("voice-listening");

  t.test("Alle Vorlagen (Stufen 1–5) bestehen Satz-, Umfang-, Kreuzungs-, Parallelen- und Eindeutigkeitsprüfung in jeder Tonart", () => {
    const templates = getLex("VOICE_LISTENING_TEMPLATES");
    assert.ok(Array.isArray(templates) && templates.length >= 18);
    const byLevel = new Map();
    const allIssues = [];

    for (const tpl of templates) {
      byLevel.set(tpl.level, (byLevel.get(tpl.level) || 0) + 1);
      for (const keyCode of tpl.keys) {
        for (const targetVoiceId of tpl.targets) {
          allIssues.push(...sb.validateVoiceListeningTemplate(tpl, keyCode, targetVoiceId));
        }
      }
    }
    assert.deepEqual(allIssues, [], allIssues.join("\n"));

    for (let lvl = 1; lvl <= 5; lvl++) {
      assert.ok((byLevel.get(lvl) || 0) >= 4, `Stufe ${lvl} braucht mindestens 4 geprüfte Vorlagen`);
    }
    assert.ok(templates.filter(x => x.level === 1).every(x => x.targets.length === 1 && x.targets[0] === "upper"));
    assert.ok(templates.filter(x => x.level === 2).every(x => x.targets.length === 1 && x.targets[0] === "lower"));
    assert.ok(templates.filter(x => x.level === 3).some(x => x.tonality === "minor"));
    assert.ok(templates.filter(x => x.level === 4).some(x => x.tonality === "minor"));
    assert.ok(templates.filter(x => x.level === 5).every(x =>
      x.targets.length === 1 && x.targets[0] === "middle" && Object.keys(x.voices).length === 3
    ));
  });

  t.test("Aufgabenerzeugung und SVG-Auswahlkarten sind spoilerfrei, eindeutig und wohlgeformt", (ctx) => {
    ctx.resetAppState();
    const templates = getLex("VOICE_LISTENING_TEMPLATES");
    for (let lvl = 1; lvl <= 5; lvl++) {
      const tpl = templates.find(x => x.level === lvl);
      const ex = sb.buildVoiceListeningExerciseFromSpec(tpl, tpl.keys[0], tpl.targets[0], { shuffle: true });
      assert.equal(ex.type, "voice-listening");
      assert.equal(ex.options.length, 3);
      assert.equal(ex.choices.length, 3);
      const targetVoice = ex.score.voices[ex.targetVoiceId];
      const targetSig = sb.getVoiceListeningMidiSignature(ex.score, targetVoice.clefId, targetVoice.bars);
      const matches = ex.options.filter(opt =>
        sb.getVoiceListeningMidiSignature(ex.score, opt.clefId, opt.bars) === targetSig
      );
      assert.equal(matches.length, 1, `Stufe ${lvl}: genau eine Auswahl muss der Zielstimme entsprechen`);
      assert.equal(matches[0].key, ex.correctOptionKey);
      ex.options.forEach(opt => {
        const svg = sb.buildVoiceListeningChoiceSVG(opt, ex.score, `Auswahl ${opt.letter}`);
        assert.deepEqual(checkMarkup(svg, `vl-${lvl}-${opt.letter}`), []);
        assert.ok(!svg.includes("correct") && !svg.includes("target"), "SVG darf die Lösung nicht verraten");
      });
    }
  });

  t.test("Ersttreffer, Fehler mit Korrektur, Hilfe ohne Ersttreffer und Vergleichs-Wiedergabe", (ctx) => {
    ctx.resetAppState();
    const appState = getLex("state");
    const audio = getLex("audioEngine");
    const templates = getLex("VOICE_LISTENING_TEMPLATES");
    const spy = installAudioSpy(audio);

    audio.stemLevels = { piano: 1, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
    appState.master.muted = false;
    appState.master.volume = 0.8;
    appState.settings.mode = "voice-listening";
    appState.settings.voiceListeningLevel = 1;
    appState.settings.autoNextAfterCorrect = false;
    appState.settings.loop = false;
    appState.currentView = "exercise";

    // 1. Ungestützter Ersttreffer
    const ex1 = sb.buildVoiceListeningExerciseFromSpec(templates[0], "C", "upper", { shuffle: false });
    appState.currentExercise = ex1;
    sb.evaluateVoiceListeningAnswer(ex1, ex1.correctOptionKey, null, {});
    assert.equal(ex1.isSolved, true);
    assert.equal(ex1.hadWrongAttempt, false);
    const stat1 = appState.profile.levelStats["voice-listening:1"];
    assert.ok(stat1 && stat1[0] === 1 && sb.countRecentFirstTry(stat1[0], stat1[1]).recentFirstTry === 1, "Ersttreffer muss in levelStats zählen");

    // 2. Falscher Versuch + Korrektur
    const ex2 = sb.buildVoiceListeningExerciseFromSpec(templates[1], "D", "upper", { shuffle: false });
    appState.currentExercise = ex2;
    const wrongKey = ex2.options.find(o => o.key !== ex2.correctOptionKey).key;
    sb.evaluateVoiceListeningAnswer(ex2, wrongKey, null, {});
    assert.equal(ex2.isSolved, false);
    assert.equal(ex2.hadWrongAttempt, true);
    assert.deepEqual([...ex2.wrongChoiceKeys], [wrongKey]);
    // Doppeltes Tippen auf bereits falsche Karte ändert nichts
    sb.evaluateVoiceListeningAnswer(ex2, wrongKey, null, {});
    assert.equal(ex2.wrongChoiceKeys.length, 1);
    // Korrektur löst, aber ohne Ersttreffer
    sb.evaluateVoiceListeningAnswer(ex2, ex2.correctOptionKey, null, {});
    assert.equal(ex2.isSolved, true);
    const stat2 = appState.profile.levelStats["voice-listening:1"];
    assert.equal(stat2[0], 2);
    assert.equal(sb.countRecentFirstTry(stat2[0], stat2[1]).recentFirstTry, 1);

    // 3. Hilfe vor Auflösung schließt Ersttreffer aus und spielt nur Zielstimme
    const tpl5 = templates.find(x => x.level === 5);
    appState.settings.voiceListeningLevel = 5;
    const ex5 = sb.buildVoiceListeningExerciseFromSpec(tpl5, tpl5.keys[0], "middle", { shuffle: false });
    appState.currentExercise = ex5;

    const helpStatus = sb.playVoiceListeningPassage(ex5, { solo: true, asHelp: true });
    assert.equal(helpStatus, "playing");
    assert.equal(ex5.usedVoiceHelp, true);
    assert.equal(ex5.hadWrongAttempt, true);
    const soloSteps = sb.planVoiceDictationPlayback(ex5.score, { voiceIds: ["middle"] });
    const fullSteps = sb.planVoiceDictationPlayback(ex5.score);
    assert.ok(soloSteps.every(s => s.notes.length === 1), "Einzelstimme darf nur eine Note je Schritt liefern");
    assert.ok(fullSteps.some(s => s.notes.length === 3), "Gesamtsatz in Stufe 5 muss alle drei Stimmen liefern");

    sb.evaluateVoiceListeningAnswer(ex5, ex5.correctOptionKey, null, {});
    assert.equal(ex5.isSolved, true);
    const stat5 = appState.profile.levelStats["voice-listening:5"];
    assert.equal(stat5[0], 1);
    assert.equal(sb.countRecentFirstTry(stat5[0], stat5[1]).recentFirstTry, 0, "Hilfe muss ungestützten Ersttreffer ausschließen");

    // 4. Nach Auflösung zwischen Satz und Zielstimme wechseln
    assert.equal(sb.playVoiceListeningPassage(ex5, { solo: false, asHelp: false }), "playing");
    assert.equal(ex5.activePlaybackView, "full");
    assert.equal(sb.playVoiceListeningPassage(ex5, { solo: true, asHelp: false }), "playing");
    assert.equal(ex5.activePlaybackView, "solo");
    assert.ok(spy.count("stopPlayback") >= 1);
  });

  t.test("Reine Bass-Mischung und Stummschaltung werden gemeldet ohne Mixer zu ändern", (ctx) => {
    ctx.resetAppState();
    const appState = getLex("state");
    const audio = getLex("audioEngine");
    const templates = getLex("VOICE_LISTENING_TEMPLATES");
    const spy = installAudioSpy(audio);

    const ex = sb.buildVoiceListeningExerciseFromSpec(templates[0], "C", "upper", { shuffle: false });
    appState.settings.mode = "voice-listening";
    appState.currentView = "exercise";
    appState.currentExercise = ex;

    // Nur Bass aktiv (sowohl im App-Mixer als auch an der Engine)
    const bassOnly = { piano: 0, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 1 };
    appState.mixer = { ...bassOnly };
    audio.stemLevels = { ...bassOnly };
    appState.master.muted = false;
    appState.master.volume = 0.8;
    const before = { ...audio.stemLevels };
    assert.equal(sb.playVoiceListeningPassage(ex, { solo: false }), "needs-chord-stem");
    assert.equal(ex.mixWarning, "needs-chord-stem");
    assert.deepEqual({ ...audio.stemLevels }, before, "Mixer-Stems dürfen nicht automatisch geändert werden");
    assert.equal(spy.soundCalls().length, 0);

    // Stummgeschaltet
    const pianoOnly = { piano: 1, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
    appState.mixer = { ...pianoOnly };
    audio.stemLevels = { ...pianoOnly };
    appState.master.muted = true;
    assert.equal(sb.playVoiceListeningPassage(ex, { solo: false }), "muted");
    assert.equal(ex.mixWarning, "muted");
    assert.equal(spy.soundCalls().length, 0);
  });

  t.test("Registry, Ausschluss aus Entdecker/Tagesrunde, Übe-Mix, Hausaufgaben und Migration (Schema 9 → 10)", (ctx) => {
    ctx.resetAppState();
    const spec = sb.getExerciseModeSpec("voice-listening");
    assert.ok(spec);
    assert.equal(spec.category, "melody");
    assert.equal(spec.kind, "mix");
    assert.equal(spec.levelSettingKey, "voiceListeningLevel");
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.dailyRoundLevels, null);
    assert.equal(spec.supportsBpm, true);
    assert.deepEqual([...spec.levels], [1, 2, 3, 4, 5]);

    const appState = getLex("state");
    appState.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix("voice-listening"), false);
    appState.settings.explorerMode = false;
    assert.equal(sb.getTutorialGroupId({ type: "voice-listening" }), "voice-listening");
    assert.ok(sb.getTutorialRecipe("voice-listening"));

    // Konfiguration, Anwendung & Hausaufgaben-Roundtrip
    const cfg = sb.sanitizeExerciseConfig({ mode: "voice-listening", level: 4, bpm: 76 });
    assert.equal(cfg.mode, "voice-listening");
    assert.equal(cfg.level, 4);
    assert.equal(cfg.bpm, 76);
    sb.applyModeAndLevelFromConfig(cfg);
    assert.equal(appState.settings.mode, "voice-listening");
    assert.equal(appState.settings.voiceListeningLevel, 4);

    // Manueller Übe-Mix: Aufgaben-Schritt + Zeitlimit-Schritt, Überspringen & Abschluss
    const origSwitchView = sb.switchView;
    const origPlaySeq = sb.playSequence;
    const origOpenSummary = sb.openDailyRoundSummary;
    let lastSummary = null;
    sb.switchView = (v) => { appState.currentView = v; };
    sb.playSequence = () => {};
    sb.openDailyRoundSummary = (s) => { lastSummary = s; };
    try {
      const mix = sb.sanitizeMixEntry({
        id: "mix_vl_test",
        title: "Stimmen-Mix",
        steps: [
          { mode: "voice-listening", level: 2, bpm: 84, limitType: "tasks", limitValue: 2 },
          { mode: "voice-listening", level: 5, bpm: 78, limitType: "minutes", limitValue: 1 }
        ]
      });
      assert.equal(mix.steps.length, 2);
      assert.equal(sb.startPracticeMix(mix, "space"), true);
      assert.equal(appState.settings.mode, "voice-listening");
      assert.equal(appState.settings.voiceListeningLevel, 2);

      // Überspringen zählt als erledigter Schritt ohne Erfolg, Aufgabe 2 schließt Schritt 1 ab
      const task1 = { type: "voice-listening", practiceMixTask: true };
      sb.notePracticeMixSkipped(task1);
      assert.equal(appState.practiceMix.doneInStep, 1);
      assert.equal(appState.practiceMix.solvedCount || 0, 0);
      sb.notePracticeMixSolved({ type: "voice-listening", practiceMixTask: true });
      assert.equal(appState.practiceMix.doneInStep, 2);
      assert.equal(sb.beforePracticeMixExercise(), null);
      assert.equal(appState.practiceMix.stepIdx, 1);
      assert.equal(appState.settings.voiceListeningLevel, 5);

      // Zeitlimit im 2. Schritt simulieren und sauber abschließen
      appState.currentExercise = { type: "voice-listening", practiceMixTask: true, isSolved: false };
      for (let s = 0; s < 60; s++) sb.tickPracticeMix();
      assert.equal(appState.practiceMix.timeUpInStep, true);
      sb.notePracticeMixSolved(appState.currentExercise);
      sb.completePracticeMix();
      assert.equal(sb.isPracticeMixActive(), false);
      assert.ok(lastSummary, "Abschluss-Zusammenfassung muss nach Mix-Ende erscheinen");
    } finally {
      sb.switchView = origSwitchView;
      sb.playSequence = origPlaySeq;
      sb.openDailyRoundSummary = origOpenSummary;
    }

    // Profil-Migration Schema 9 → 10 (und aktuelle Zielversion)
    const migrated = sb.migrateUserProfileSchema({ schemaVersion: 9, practice: { difficulty: 3 } });
    assert.equal(migrated.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
    assert.equal(migrated.practice.voiceListeningLevel, 1);
    const preserved = sb.sanitizeUserProfile({ schemaVersion: getLex("PROFILE_SCHEMA_VERSION"), practice: { mode: "voice-listening", voiceListeningLevel: 5 } });
    assert.equal(preserved.practice.voiceListeningLevel, 5);
  });
};
