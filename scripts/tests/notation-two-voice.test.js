/** Phase 5c – Zweistimmiges Diktat (C4 / notation-two-voice). */
"use strict";

const { checkMarkup } = require("./lib/svg");
const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("notation-two-voice");

  const MODE = "notation-two-voice";

  function setupAudio(ctx) {
    const state = ctx.resetAppState();
    state.currentView = "exercise";
    ctx.dom();
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    const calls = [];
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    for (const stem of ["piano", "guitar", "strings", "brass", "voice", "bass"]) {
      engine[stem] = {
        triggerAttackRelease(notes, duration, at) {
          calls.push({ stem, notes: Array.isArray(notes) ? [...notes] : [notes], at, duration });
        }
      };
    }
    return { state, timers, engine, calls, spy: installAudioSpy(engine) };
  }

  t.test("Alle Vorlagen (Stufen 1–5) bestehen Satz-, Umfang-, Kreuzungs-, Parallelen-, Bindungs- und SVG-Prüfung", () => {
    const templates = getLex("TWO_VOICE_TEMPLATES");
    assert.ok(templates.length >= 20, "Mindestens 20 Vorlagen erwartet");
    for (let lvl = 1; lvl <= 5; lvl++) {
      const list = templates.filter(tpl => tpl.level === lvl);
      assert.ok(list.length >= 4, `Stufe ${lvl} braucht mindestens 4 Vorlagen`);
    }
    const allIssues = [];
    for (const tpl of templates) {
      for (const keyCode of tpl.keys) {
        const issues = [...sb.validateTwoVoiceTemplate(tpl, keyCode)];
        allIssues.push(...issues);
        const ex = sb.createTwoVoiceDictationExercise({ level: tpl.level, template: tpl, keyCode });
        const svg = sb.buildTwoVoiceDictationSVG(ex);
        assert.deepEqual(checkMarkup(svg), [], `SVG für ${tpl.id} in ${keyCode} fehlerhaft`);
        assert.ok(svg.includes('data-tv-band="upper"') && svg.includes('data-tv-band="lower"'));
        // Spoilerfreiheit: in Stufen 3–5 enthält kein nicht-gelöster Entwurf Zielnoten
        if (tpl.level >= 3) {
          for (const id of ["upper", "lower"]) {
            const draft = ex.editor.drafts[id];
            const hasFilledNote = draft.some(bar => bar.some(ev => ev.kind === "note"));
            assert.equal(hasFilledNote, false, `${tpl.id}: Entwurf ${id} muss spoilerfrei starten`);
          }
        }
      }
    }
    assert.deepEqual(allIssues, [], `Vorlagen-Audit fand Probleme:\n${allIssues.join("\n")}`);
    // Gegenprobe: Die Prüfung erkennt die übermäßige Sekunde F–Gis
    const tpl = templates.find(item => item.id === "tv4_min_44_leading");
    const lower = tpl.voices.lower;
    const [first, , third] = lower.bars[0];
    const broken = { ...tpl, voices: { ...tpl.voices, lower: { ...lower, bars: [[first, { ...first, d: -2 }, third], lower.bars[1]] } } };
    assert.ok([...sb.validateTwoVoiceTemplate(broken, "A")].some(issue => issue.includes("augmented second")));
  });

  t.test("Stufen 1–3 (festes Raster): gesperrte Vorgabe, unvollständig ohne Fehlversuch, Ersttreffer", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    const templates = getLex("TWO_VOICE_TEMPLATES");

    // Stufe 1: Unterstimme vorgegeben & gesperrt, Oberstimme gefordert
    const ex1 = sb.createTwoVoiceDictationExercise({ level: 1, template: templates.find(x => x.level === 1), keyCode: "C" });
    state.currentExercise = ex1;
    state.settings.mode = MODE;
    state.settings.notationDifficulty = 1;
    assert.equal(ex1.editor.activeId, "upper");
    assert.equal(sb.switchTwoVoiceActiveVoice(ex1, "lower"), false, "Gesperrte Unterstimme darf nicht aktivierbar sein");
    assert.equal(ex1.editor.activeId, "upper");

    // Unvollständiges Raster -> Eingabehinweis ohne Fehlversuch
    const inv = sb.finishTwoVoiceDictation(ex1, false);
    assert.equal(inv.status, "invalid");
    assert.equal(ex1.hadWrongAttempt, false);
    assert.ok(ex1.inputNotice.length > 0);

    // Alle 4 Viertel der Oberstimme richtig eintragen
    const targetUpper = ex1.score.voices.upper.bars[0];
    targetUpper.forEach((ev, idx) => {
      assert.equal(sb.setTwoVoiceFixedSlotPitch(ex1, ev.staffStep, idx), true);
    });
    const ok = sb.finishTwoVoiceDictation(ex1, false);
    assert.equal(ok.status, "correct");
    assert.equal(ex1.hadWrongAttempt, false);
    assert.equal(ex1.isSolved, true);

    // Stufe 2: Oberstimme gesperrt, Unterstimme aktiv
    const ex2 = sb.createTwoVoiceDictationExercise({ level: 2, template: templates.find(x => x.level === 2), keyCode: "G" });
    assert.equal(ex2.editor.activeId, "lower");
    assert.equal(sb.switchTwoVoiceActiveVoice(ex2, "upper"), false);
  });

  t.test("Abnahmefall (2 Takte): Stimmenwechsel, Vorzeichen, Undo, Rückwechsel & lokaler Oktavfehler nur unten", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    const templates = getLex("TWO_VOICE_TEMPLATES");
    const tpl4 = templates.find(x => x.level === 4 && x.meterKey === "4/4" && x.tonality === "major");
    const ex = sb.createTwoVoiceDictationExercise({ level: 4, template: tpl4, keyCode: "C" });
    state.currentExercise = ex;
    state.settings.mode = MODE;
    state.settings.notationDifficulty = 4;

    // Beide Stimmen vollständig korrekt eintragen
    for (const id of ["upper", "lower"]) {
      for (let b = 0; b < 2; b++) {
        sb.selectVoiceDictationPosition(ex.editor, id, b, 0);
        sb.replaceVoiceDictationBar(ex.editor, ex.score.voices[id].bars[b]);
      }
    }

    // 1. Oben in Takt 2 (barIdx = 1) zweite Note (Index 1, Schlag 2 / Tick 12) auswählen
    sb.selectTwoVoiceEvent(ex, "upper", 1, 1);
    assert.equal(ex.editor.activeId, "upper");
    assert.equal(ex.editor.bar, 1);
    assert.equal(ex.editor.views.upper.selectedEventIndex, 1);
    const upperHistoryBefore = ex.editor.history.upper.length;
    const upperDraftBefore = JSON.stringify(ex.editor.drafts.upper);
    const lowerDraftBefore = JSON.stringify(ex.editor.drafts.lower);

    // 2. Nach unten wechseln -> gleicher Takt & Schlag, kein Undo-Schritt erzeugt
    assert.equal(sb.switchTwoVoiceActiveVoice(ex, "lower"), true);
    assert.equal(ex.editor.activeId, "lower");
    assert.equal(ex.editor.bar, 1);
    assert.equal(ex.editor.tick, 12);
    assert.equal(ex.editor.views.lower.selectedEventIndex, 1);
    assert.equal(ex.editor.history.upper.length, upperHistoryBefore);

    // 3. Unten am selben Schlag ein Vorzeichen ändern und rückgängig machen
    assert.equal(sb.toggleTwoVoiceAccidental(ex, 1), true);
    assert.equal(ex.editor.drafts.lower[1][1].sign, 1);
    assert.equal(sb.undoTwoVoiceEdit(ex), true);
    assert.equal(ex.editor.drafts.lower[1][1].sign, 0);

    // 4. Zurück nach oben wechseln -> obere Auswahl und beide Entwürfe stimmen exakt
    assert.equal(sb.switchTwoVoiceActiveVoice(ex, "upper"), true);
    assert.equal(ex.editor.activeId, "upper");
    assert.equal(ex.editor.bar, 1);
    assert.equal(ex.editor.views.upper.selectedEventIndex, 1);
    assert.equal(JSON.stringify(ex.editor.drafts.upper), upperDraftBefore);
    assert.equal(JSON.stringify(ex.editor.drafts.lower), lowerDraftBefore);

    // 5. Nur unten in Takt 2 eine falsche Oktave (-7 Stufen) eingeben
    sb.switchTwoVoiceActiveVoice(ex, "lower");
    sb.selectTwoVoiceEvent(ex, "lower", 1, 0);
    for (let k = 0; k < 7; k++) sb.nudgeTwoVoicePitch(ex, -1);
    const wrong = sb.finishTwoVoiceDictation(ex, false);
    assert.equal(wrong.status, "wrong");
    assert.equal(ex.hadWrongAttempt, true);
    // Oben darf KEIN Fehler gemeldet werden!
    assert.equal(ex.evaluation.results.upper.status, "correct");
    assert.equal(ex.errorItems.some(it => it.voiceId === "upper"), false);
    assert.equal(ex.errorItems.length, 1);
    assert.equal(ex.errorItems[0].voiceId, "lower");
    assert.equal(ex.errorItems[0].barIdx, 1);
    assert.ok(/Oktave|octave/i.test(ex.errorItems[0].label), `Erwartete Oktav-Meldung, erhielt: ${ex.errorItems[0].label}`);

    // 6. Stimmenwechsel hin & her, dann Fehler korrigieren -> Korrektur bleibt Korrektur, zählt genau 1x
    sb.switchTwoVoiceActiveVoice(ex, "upper");
    sb.switchTwoVoiceActiveVoice(ex, "lower");
    sb.selectTwoVoiceEvent(ex, "lower", 1, 0);
    for (let k = 0; k < 7; k++) sb.nudgeTwoVoicePitch(ex, 1);
    const solved = sb.finishTwoVoiceDictation(ex, false);
    assert.equal(solved.status, "correct");
    assert.equal(ex.hadWrongAttempt, true, "Korrektur muss auch nach Stimmenwechsel Korrektur bleiben");
    const stats = state.profile.levelStats[`${MODE}:4`];
    assert.ok(Array.isArray(stats), "Fortschritt muss unter notation-two-voice:4 stehen");
    assert.equal(stats[0], 1, "Gesamte Aufgabe zählt genau einmal");
    assert.equal(stats[1] & 1, 0, "Korrigierte Lösung zählt nicht als Ersttreffer");
  });

  t.test("Vertauschte Stimmen, Taktvorzeichen, Unter-/Überfüllung & klanggleiche Bindung ohne Doppelanschlag", ctx => {
    const { state, timers, engine, calls } = setupAudio(ctx);
    engine.stemLevels = { piano: 1 };
    const templates = getLex("TWO_VOICE_TEMPLATES");
    const tpl5 = templates.find(x => x.id === "tv5_maj_tie_rest");
    const ex = sb.createTwoVoiceDictationExercise({ level: 5, template: tpl5, keyCode: "C" });
    state.currentExercise = ex;
    state.settings.mode = MODE;
    state.settings.notationDifficulty = 5;

    // 1. Vertauschte Stimmen fallen durch
    const swapped = sb.evaluateVoiceDictation(ex.score, {
      upper: sb.cloneMelodyDictBars(ex.score.voices.lower.bars),
      lower: sb.cloneMelodyDictBars(ex.score.voices.upper.bars)
    });
    assert.equal(swapped.status, "wrong");

    // 2. Klanggleiche Bindung: in tv5_maj_tie_rest Takt 1 oben steht [q, q(tie), q, q] -> entspricht [q, h, q]
    const upperAlt = sb.cloneMelodyDictBars(ex.score.voices.upper.bars);
    upperAlt[0] = [
      upperAlt[0][0],
      { ...upperAlt[0][1], base: "half", ticks: 24, tiedToNext: false },
      upperAlt[0][3]
    ];
    const eqRes = sb.evaluateVoiceDictation(ex.score, {
      upper: upperAlt,
      lower: sb.cloneMelodyDictBars(ex.score.voices.lower.bars)
    });
    assert.equal(eqRes.status, "correct");

    // 3. Wiedergabe von Bindungen erzeugt keinen zusätzlichen Anschlag
    assert.equal(sb.playTwoVoicePassage(ex, { mode: "upper", barIndex: 0 }), "playing");
    timers.runAll({ maxMs: 10000 });
    // Takt 1 oben hat 4 geschriebene Noten, aber 2.+3. sind gebunden -> genau 3 Anschläge!
    assert.equal(calls.length, 3, `Erwartete 3 Anschläge bei gebundener Note, erhielt ${calls.length}`);

    // 4. Unterfüllung -> Eingabehinweis ohne Fehlversuch
    ex.editor.drafts.upper = [ex.score.voices.upper.bars[0].slice(0, 2), ex.score.voices.upper.bars[1]];
    ex.editor.drafts.lower = sb.cloneMelodyDictBars(ex.score.voices.lower.bars);
    const inv = sb.finishTwoVoiceDictation(ex, false);
    assert.equal(inv.status, "invalid");
    assert.equal(ex.hadWrongAttempt, false);
  });

  t.test("Hilfe: Aktive Stimme schließt Ersttreffer aus; Bass-only & Stumm schützen Mixer", ctx => {
    const { state, timers, engine, calls } = setupAudio(ctx);
    const templates = getLex("TWO_VOICE_TEMPLATES");
    const ex = sb.createTwoVoiceDictationExercise({ level: 1, template: templates[0], keyCode: "C" });
    state.currentExercise = ex;
    state.settings.mode = MODE;
    state.settings.notationDifficulty = 1;

    // Bass-only liefert needs-chord-stem, ändert Mixer nicht und spielt nichts
    engine.stemLevels = { bass: 1 };
    assert.equal(sb.playTwoVoicePassage(ex, { mode: "full" }), "needs-chord-stem");
    assert.equal(ex.mixWarning, "needs-chord-stem");
    assert.deepEqual(engine.stemLevels, { bass: 1 });
    timers.runAll();
    assert.equal(calls.length, 0);

    // Stummschaltung respektiert
    state.master.muted = true;
    engine.stemLevels = { piano: 1 };
    assert.equal(sb.playTwoVoicePassage(ex, { mode: "full" }), "muted");
    assert.equal(ex.mixWarning, "muted");
    assert.equal(calls.length, 0);

    // Mit Klavier: Hilfe spielt nur aktive Stimme (1 Ton pro Einsatz) und schließt Ersttreffer aus
    state.master.muted = false;
    assert.equal(sb.playTwoVoiceActiveVoiceHelp(ex), "playing");
    assert.equal(ex.usedVoiceHelp, true);
    assert.equal(ex.hadWrongAttempt, true);
    timers.runAll({ maxMs: 10000 });
    assert.equal(calls.length, 4);
    assert.ok(calls.every(c => c.notes.length === 1), "Hilfe darf nur eine Stimme abspielen");
  });

  t.test("Richtige Lösung ohne Ton: Erfolg statt Mixer-Hinweis, „Automatisch weiter“ läuft; Abspielen danach warnt weiter", ctx => {
    for (const [label, silence, warning] of [
      ["Ton stumm", env => { env.state.master.muted = true; }, "muted"],
      ["Lautstärke 0", env => { env.state.master.volume = 0; }, "muted"],
      ["nur Bass", env => { env.engine.stemLevels = { bass: 1 }; }, "needs-chord-stem"]
    ]) {
      const env = setupAudio(ctx);
      const { state, timers, engine, calls } = env;
      engine.stemLevels = { piano: 1 };
      state.master.muted = false;
      state.master.volume = 0.8;
      state.settings.mode = MODE;
      state.settings.notationDifficulty = 1;
      state.settings.autoNextAfterCorrect = true;
      const main = () => sb.document.getElementById("stageMainText").textContent;
      const solve = () => {
        sb.generateExercise();
        const ex = state.currentExercise;
        for (const v of ex.requiredVoices) ex.editor.drafts[v] = sb.cloneMelodyDictBars(ex.score.voices[v].bars);
        assert.equal(sb.finishTwoVoiceDictation(ex, false).status, "correct");
        return ex;
      };

      silence(env);
      const ex = solve();
      assert.equal(ex.mixWarning, null, `${label}: Warnung verdrängt den Erfolg`);
      assert.equal(main(), "Richtig notiert!", label);
      assert.equal(calls.length, 0);
      // Bewusstes Abspielen nach der Lösung erklärt weiterhin, warum nichts klingt
      assert.equal(sb.playTwoVoicePassage(ex, { mode: "full" }), warning);
      assert.equal(ex.mixWarning, warning, label);

      const next = solve();
      timers.advance(1200);
      assert.notEqual(state.currentExercise, next, `${label}: „Automatisch weiter“ bleibt stehen`);
    }
  });

  t.test("Registry, Fortschrittsschlüssel ohne Tonart-Leck, Mix/Hausaufgaben & Tutorial-Demo", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    const spec = sb.getExerciseModeSpec(MODE);
    assert.ok(spec);
    assert.equal(spec.category, "notation");
    assert.equal(spec.kind, "mix");
    assert.equal(spec.supportsBpm, true);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.dailyRoundLevels, null);
    assert.equal(sb.isNotationMode(MODE), true);
    assert.equal(sb.isNotationStaffMode(MODE), false);

    // Auch wenn zuvor notationKeyMode = "D" gesetzt war, bleibt Fortschrittsschlüssel exakt notation-two-voice:N
    state.settings.mode = MODE;
    state.settings.notationDifficulty = 3;
    state.settings.notationKeyMode = "D";
    assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), `${MODE}:3`);

    // sanitizeExerciseConfig + Hausaufgaben-Roundtrip (ohne Tonart-Leck)
    const clean = sb.sanitizeExerciseConfig({ mode: MODE, level: 5, bpm: 78, notationKeyMode: "G" });
    assert.equal(clean.mode, MODE);
    assert.equal(clean.level, 5);
    assert.equal(clean.bpm, 78);
    assert.equal(clean.notationKeyMode, undefined);

    // Tutorial-Demo wohlgeformt
    const demo = sb.twoVoiceDictationDemo();
    assert.equal(demo.type, MODE);
    assert.equal(demo.isTutorialDemo, true);
    assert.deepEqual(checkMarkup(sb.buildTwoVoiceDictationSVG(demo)), []);
  });

  t.test("Taktübergreifende Haltebögen im zweistimmigen Diktat: Vorlage, Fehlerzuordnung & SVG über beide Takte", (ctx) => {
    ctx.resetAppState();
    const templates = getLex("TWO_VOICE_TEMPLATES");
    const tpl = templates.find(item => item.id === "tv5_maj_cross_bar_tie");
    assert.ok(tpl, "Vorlage tv5_maj_cross_bar_tie muss existieren");
    for (const keyCode of tpl.keys) {
      assert.deepEqual([...sb.validateTwoVoiceTemplate(tpl, keyCode)], [], `${tpl.id}/${keyCode}`);
    }

    const ex = sb.createTwoVoiceDictationExercise({ level: 5, template: tpl, keyCode: "C" });
    // SVG von Takt 0 (ausgehend) und Takt 1 (hereinkommend)
    ex.entryResult = "correct";
    ex.editor.bar = 0;
    const svgBar0 = sb.buildTwoVoiceDictationSVG(ex);
    assert.ok(svgBar0.includes("is-cross-bar\""), "Takt 0 muss ausgehenden Haltebogen über den Taktstrich zeichnen");
    assert.deepEqual(checkMarkup(svgBar0), []);

    ex.editor.bar = 1;
    const svgBar1 = sb.buildTwoVoiceDictationSVG(ex);
    assert.ok(svgBar1.includes("is-cross-bar-in"), "Takt 1 muss hereinkommenden Haltebogen am Taktanfang zeichnen");
    assert.deepEqual(checkMarkup(svgBar1), []);

    // Entwurf: beide Stimmen exakt richtig → correct; fehlt nur der Bogen in Takt 0 oben → genau Oberstimme Takt 0 falsch
    const cloneDraft = (bars) => bars.map(bar => bar.map(ev => ({ ...ev, sign: 0 })));
    const draftsOk = {
      upper: cloneDraft(ex.score.voices.upper.bars),
      lower: cloneDraft(ex.score.voices.lower.bars)
    };
    assert.equal(sb.evaluateVoiceDictation(ex.score, draftsOk).status, "correct");

    const draftsNoTie = {
      upper: cloneDraft(ex.score.voices.upper.bars),
      lower: cloneDraft(ex.score.voices.lower.bars)
    };
    draftsNoTie.upper[0][3].tiedToNext = false;
    const evalNoTie = sb.evaluateVoiceDictation(ex.score, draftsNoTie);
    assert.equal(evalNoTie.status, "wrong");
    assert.deepEqual([...evalNoTie.results.upper.wrongBars], [0]);
    assert.deepEqual([...evalNoTie.results.lower.wrongBars], []);
  });
};
