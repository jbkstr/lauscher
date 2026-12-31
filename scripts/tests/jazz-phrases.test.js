// Jazzphrasen (Phase 6a.3) · Swing-Zeitachse, Vorlagen, Eingabe, Bewertung & Integration.
"use strict";

const { checkMarkup } = require("./lib/svg");
const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "jazz-phrases";
  const plain = v => JSON.parse(JSON.stringify(v));
  t.suite(mode);

  t.test("Alle Vorlagen (Stufen 1–4) × alle sechs Tonarten: Tonraum, Vorzeichen, Eindeutigkeit & SVG", () => {
    const templates = getLex("JAZZ_PHRASE_TEMPLATES");
    const keys = getLex("JAZZ_PHRASES_KEYS");
    assert.ok(templates.length >= 20);
    for (const lvl of [1, 2, 3, 4]) {
      assert.ok(templates.filter(tpl => tpl.level === lvl).length >= 5, `Stufe ${lvl} braucht >= 5 Vorlagen`);
    }
    let count = 0;
    for (const tpl of templates) {
      const errs = plain(sb.validateJazzPhraseTemplate(tpl));
      assert.deepEqual(errs, [], `Vorlage ${tpl.id}: ${errs.join("; ")}`);
      for (const keyCode of keys) {
        count++;
        const ex = sb.buildJazzPhraseExerciseFromSpec(tpl, keyCode, { shuffleOptions: false });
        assert.equal(ex.keyCode, keyCode);
        assert.ok(ex.startNote && ex.startNote.displayName);
        if (tpl.level === 1) {
          assert.equal(ex.options.length, 3);
          for (const opt of ex.options) {
            const svg = sb.buildJazzPhraseChoiceSVG(opt, ex.score, opt.letter);
            assert.deepEqual(checkMarkup(svg), [], `SVG Level 1 ${tpl.id}[${keyCode}]`);
          }
        } else {
          const svg = sb.buildJazzPhraseDictationSVG(ex);
          assert.deepEqual(checkMarkup(svg), [], `SVG Level ${tpl.level} ${tpl.id}[${keyCode}]`);
          if (tpl.level === 4) assert.ok(svg.includes("Swing"));
        }
      }
    }
    assert.equal(count, templates.length * keys.length);
  });

  t.test("Swing-Zeitachse: gerade vs. geswingt, Pausen, Bindungen, Triolen, Taktgrenzen & stabile Begleitung", () => {
    const eighth = (step, extra = {}) => ({
      kind: "note", base: "eighth", dotted: false, ticks: 6, staffStep: step, accidental: 0, sign: 0, tiedToNext: false, ...extra
    });
    const quarter = (step, extra = {}) => ({
      kind: "note", base: "quarter", dotted: false, ticks: 12, staffStep: step, accidental: 0, sign: 0, tiedToNext: false, ...extra
    });
    const rest = (base, ticks) => ({
      kind: "rest", base, dotted: false, ticks, staffStep: null, accidental: null, sign: 0, tiedToNext: false
    });

    // 1. Derselbe Takt gerade und geswingt: 2 ungebundene Achtelpaare + 2 Viertel
    const barPlain = [eighth(0), eighth(2), eighth(4), eighth(5), quarter(4), quarter(2)];
    const resolvedPlain = sb.resolveMelodyDictationBar("none", barPlain, { clefId: "treble", draftMode: false });
    const straight = sb.interpretMelodyBarForPlayback(resolvedPlain, { ticksPerBeat: 12, barTicks: 48, feel: "straight" });
    const swung = sb.interpretMelodyBarForPlayback(resolvedPlain, { ticksPerBeat: 12, barTicks: 48, feel: "swing", swingRatio: 2 / 3 });
    assert.equal(straight.totalTicks, 48);
    assert.equal(swung.totalTicks, 48);
    assert.deepEqual(plain(straight.spans.map(s => [s.start, s.end])), [[0, 6], [6, 12], [12, 18], [18, 24], [24, 36], [36, 48]]);
    assert.deepEqual(plain(swung.spans.map(s => [s.start, s.end])), [[0, 8], [8, 12], [12, 20], [20, 24], [24, 36], [36, 48]]);
    assert.deepEqual(plain(swung.spans.map(s => s.midi)), plain(straight.spans.map(s => s.midi)));

    // 2. Pausen, Bindungen und echte Triolen bleiben unverändert und metrisch exakt
    const barEdge = [
      rest("eighth", 6), eighth(0),                                               // Schlag 1: Pause + Achtel (kein Paar!)
      eighth(2), eighth(4, { tiedToNext: true }),                                 // Schlag 2: zweites Achtel gebunden (kein freies Paar!)
      eighth(4), eighth(5),                                                       // Schlag 3: erstes Achtel von vorher gebunden (kein freies Paar!)
      { kind: "note", base: "eighth", dotted: false, ticks: 4, tuplet: 3, staffStep: 4, accidental: 0, sign: 0, tiedToNext: false },
      { kind: "note", base: "eighth", dotted: false, ticks: 4, tuplet: 3, staffStep: 3, accidental: 0, sign: 0, tiedToNext: false },
      { kind: "note", base: "eighth", dotted: false, ticks: 4, tuplet: 3, staffStep: 2, accidental: 0, sign: 0, tiedToNext: false }
    ];
    const resolvedEdge = sb.resolveMelodyDictationBar("none", barEdge, { clefId: "treble", draftMode: false });
    const edgeSwung = sb.interpretMelodyBarForPlayback(resolvedEdge, { ticksPerBeat: 12, barTicks: 48, feel: "swing" });
    assert.equal(edgeSwung.totalTicks, 48);
    assert.ok(edgeSwung.spans.every(s => !s.swung));
    // Pause [0,6), Note [6,12), Note [12,18), gebundene Note [18,30), Note [30,36), echte Triole [36,40),[40,44),[44,48)
    assert.deepEqual(plain(edgeSwung.spans.map(s => [s.start, s.end])), [[6, 12], [12, 18], [18, 30], [30, 36], [36, 40], [40, 44], [44, 48]]);

    // 3. Synchronität über 2 Takte: Melodie schwingt, Begleitung bleibt metrisch stabil auf 0, 24, 48
    const swingTpl = getLex("JAZZ_PHRASE_TEMPLATES").find(tpl => tpl.id === "jp4_swing_bounce");
    const swingScore = sb.realizeJazzPhraseScore(swingTpl, "C");
    const fullSteps = sb.planVoiceDictationPlayback(swingScore, { includeAccompaniment: true });
    const accompSteps = fullSteps.filter(s => s.role === "accompaniment");
    const melodySteps = fullSteps.filter(s => s.role !== "accompaniment");
    assert.deepEqual(plain(accompSteps.map(s => s.start)), [0, 24, 48]);
    assert.equal(melodySteps[0].start, 0);
    assert.equal(melodySteps[0].end, 8);
    assert.equal(melodySteps[1].start, 8);
    assert.equal(melodySteps[1].end, 12);
    // Taktgrenze Takt 2 beginnt exakt bei 48
    const bar2Melody = melodySteps.filter(s => s.start >= 48);
    assert.equal(bar2Melody[0].start, 48);
    assert.equal(bar2Melody[0].end, 56);
    assert.equal(bar2Melody[1].start, 56);
    assert.equal(bar2Melody[1].end, 60);

    // 4. Isolierte Melodie & Einzeltakt
    const soloSteps = sb.planVoiceDictationPlayback(swingScore, { includeAccompaniment: false });
    assert.ok(soloSteps.every(s => s.role !== "accompaniment"));
    assert.equal(soloSteps.length, melodySteps.length);
    const bar2Only = sb.planVoiceDictationPlayback(swingScore, { barIndex: 1, includeAccompaniment: true });
    assert.equal(bar2Only.filter(s => s.role === "accompaniment").length, 1);
    assert.equal(bar2Only.filter(s => s.role === "accompaniment")[0].start, 0);
    assert.equal(bar2Only.filter(s => s.role !== "accompaniment")[0].start, 0);
    assert.equal(bar2Only.filter(s => s.role !== "accompaniment")[1].start, 8);
  });

  function setup(ctx, level = 1, templateIndex = 0) {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    const calls = [];
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    for (const stem of ["piano", "guitar", "strings", "bass"]) {
      engine[stem] = { triggerAttackRelease(notes, duration, at) { calls.push({ stem, notes: [].concat(notes), at, duration }); } };
    }
    engine.stemLevels = { piano: 1 };
    state.master.volume = 1;
    state.master.muted = false;
    state.currentView = "exercise";
    sb.applyFullExerciseConfigToState({ mode, level });
    state.settings.autoNextAfterCorrect = state.settings.loop = false;
    const tpl = sb.getJazzPhraseTemplatesForLevel(level)[templateIndex];
    const ex = state.currentExercise = sb.buildJazzPhraseExerciseFromSpec(tpl, "C", { shuffleOptions: false });
    return { state, dom, timers, engine, calls, ex, spy: installAudioSpy(engine) };
  }

  t.test("Wiedergabe auf einer Uhr (voll, Einzeltakt, isoliert, Startton), Abbruch & Mixer-Schutz", ctx => {
    const { state, timers, engine, calls, ex, spy } = setup(ctx, 4, 0);
    assert.equal(sb.playJazzPhrase(ex), "playing");
    timers.runAll({ maxMs: 10000 });
    assert.ok(!state.isPlaying);
    const fullCount = spy.count("playStep");
    assert.ok(fullCount >= 12);

    spy.reset();
    calls.length = 0;
    assert.equal(sb.playJazzPhrase(ex, { isolated: true }), "playing");
    timers.runAll({ maxMs: 10000 });
    assert.ok(spy.count("playStep") < fullCount, "Isolierte Melodie spielt ohne Begleitakkorde");

    spy.reset();
    assert.equal(sb.playJazzPhrase(ex, { barIndex: 1 }), "playing");
    timers.runAll({ maxMs: 10000 });
    assert.ok(spy.count("playStep") > 0 && spy.count("playStep") < fullCount);

    spy.reset();
    assert.equal(sb.playJazzPhraseStartNote(ex), "playing");
    assert.equal(spy.count("playStep"), 1);

    // Abbruch verworfen ohne verwaiste Timer
    spy.reset();
    sb.playJazzPhrase(ex);
    sb.stopPlayback({ preserveStage: true });
    timers.runAll({ maxMs: 10000 });
    assert.equal(spy.count("playStep"), 0);
    assert.equal(state.currentExercise, ex);

    // Nur Bass oder Stumm verhindert Wiedergabe & Wertung
    engine.stemLevels = { bass: 1 };
    assert.equal(sb.playJazzPhrase(ex), "needs-chord-stem");
    assert.equal(ex.mixWarning, "needs-chord-stem");
    assert.equal(sb.finishJazzPhrase(ex, false), null);
    assert.ok(!ex.hadWrongAttempt);
  });

  t.test("Stufe 1: Auswahl, Fehlversuch ohne Ersttreffer, Korrektur & Doppeltipp-Schutz", ctx => {
    const { state, ex } = setup(ctx, 1, 0);
    const wrongOpt = ex.options.find(o => !o.isCorrect);
    const rightOpt = ex.options.find(o => o.isCorrect);
    sb.handleAnswer(wrongOpt.key, null);
    assert.ok(ex.hadWrongAttempt && !ex.isSolved);
    assert.deepEqual(plain(ex.wrongChoiceKeys), [wrongOpt.key]);
    sb.handleAnswer(rightOpt.key, null);
    sb.handleAnswer(rightOpt.key, null); // Doppeltipp-Schutz
    assert.ok(ex.isSolved);
    const stat = state.profile.levelStats[mode + ":1"];
    assert.equal(stat[0], 1);
    assert.equal(sb.countRecentFirstTry(stat[0], stat[1]).recentFirstTry, 0);
  });

  t.test("Stufe 2: Vorgegebener Rhythmus und feste Noten geschützt, Lücken, Vorzeichen, Undo & Bewertung", ctx => {
    const { state, ex } = setup(ctx, 2, 0);
    const fixedBefore = JSON.stringify(ex.draftBars[0][0]);
    // Versuch, feste Note zu selektieren oder zu überschreiben, scheitert
    assert.equal(sb.selectJazzPhraseEvent(ex, 0, 0), false);
    assert.equal(sb.appendJazzPhraseNote(ex, 4), false);
    assert.equal(sb.appendJazzPhraseRest(ex), false);
    assert.equal(JSON.stringify(ex.draftBars[0][0]), fixedBefore);

    // Unvollständige Lücke: keine Fehlwertung
    const inv = sb.finishJazzPhrase(ex, false);
    assert.equal(inv.status, "invalid");
    assert.ok(!ex.hadWrongAttempt);

    // Alle Lücken korrekt ausfüllen (inkl. Vorzeichen & Undo-Prüfung)
    for (let i = 0; i < ex.gapList.length; i++) {
      sb.selectJazzPhraseGap(ex, i);
      const slot = ex.gapList[i];
      const targetResolved = sb.resolveMelodyDictationBar(ex.keySignatureId, ex.targetBars[slot.bar], { clefId: "treble", draftMode: false });
      const goal = targetResolved[slot.index];
      sb.setJazzPhraseGapPitch(ex, goal.note.staffStep + 2);
      assert.ok(sb.undoJazzPhraseEdit(ex));
      assert.equal(ex.draftBars[slot.bar][slot.index].kind, "empty");
      sb.setJazzPhraseGapPitch(ex, goal.note.staffStep);
      if (goal.note.shownAccidental) {
        sb.toggleJazzPhraseGapAccidental(ex, goal.note.shownAccidental);
      }
    }
    const res = sb.finishJazzPhrase(ex, false);
    assert.equal(res.status, "correct");
    assert.ok(ex.isSolved);
    assert.equal(JSON.stringify(ex.draftBars[0][0]), fixedBefore);
    const stat = state.profile.levelStats[mode + ":2"];
    assert.equal(stat[0], 1);
    assert.equal(sb.countRecentFirstTry(stat[0], stat[1]).recentFirstTry, 1);

    // Alle 5 Vorlagen × alle 6 Tonarten auf Stufe 2 lösen sauber ohne Warnvorzeichen-Fehler
    for (const tpl of sb.getJazzPhraseTemplatesForLevel(2)) {
      for (const keyCode of getLex("JAZZ_PHRASES_KEYS")) {
        const exAll = state.currentExercise = sb.buildJazzPhraseExerciseFromSpec(tpl, keyCode, { shuffleOptions: false });
        for (let i = 0; i < exAll.gapList.length; i++) {
          sb.selectJazzPhraseGap(exAll, i);
          const slot = exAll.gapList[i];
          const resBar = sb.resolveMelodyDictationBar(exAll.keySignatureId, exAll.targetBars[slot.bar], { clefId: "treble", draftMode: false });
          const goal = resBar[slot.index];
          sb.setJazzPhraseGapPitch(exAll, goal.note.staffStep, { sign: goal.note.shownAccidental || 0 });
        }
        const evalRes = sb.evaluateJazzPhraseDraft(exAll);
        assert.equal(evalRes.status, "correct", `Level 2 ${tpl.id}[${keyCode}] -> ${evalRes.status}`);
      }
    }
  });

  t.test("Stufen 2–4: Chromatische Töne zählen in beiden Schreibweisen (Dis oder Es), leitereigene nur in ihrer", ctx => {
    const { state } = setup(ctx, 2, 0);
    const noteAt = (step, acc, sig) => sb.getNotationNoteFromStaffStep("treble", step, acc, sig);
    const signFor = (acc, prior) => acc === prior ? 0 : (acc || "nat");
    // Dieselbe Tonhöhe auf der Nachbarlinie, sofern ein einfaches Vorzeichen reicht
    const respell = (note, sig) => [-1, 1].flatMap(d => [-1, 0, 1].map(acc => noteAt(note.staffStep + d, acc, sig)))
      .find(other => other.midi === note.midi);
    // Schreibt die Lösung ab; `change` darf einzelne Töne anders schreiben
    const enter = (tpl, keyCode, change) => {
      const ex = state.currentExercise = sb.buildJazzPhraseExerciseFromSpec(tpl, keyCode, { shuffleOptions: false });
      const sig = ex.keySignatureId;
      let changed = 0;
      ex.targetBars.forEach((bar, b) => {
        const alterations = new Map();
        const draft = tpl.level === 2 ? ex.draftBars[b] : [];
        bar.forEach((ev, i) => {
          if (ev.kind !== "note") { draft.push({ ...ev }); return; }
          const target = noteAt(ev.staffStep, ev.accidental, sig);
          const other = (tpl.level > 2 || draft[i].isGap) ? change(target, sig) : null;
          if (other) changed++;
          const note = other || target;
          const prior = alterations.has(note.staffStep) ? alterations.get(note.staffStep) : note.keySigAccidental;
          const sign = signFor(note.accidental, prior);
          alterations.set(note.staffStep, note.accidental);
          if (tpl.level > 2) draft.push({ ...ev, staffStep: note.staffStep, accidental: null, sign });
          else if (draft[i].isGap) {
            sb.selectJazzPhraseGap(ex, ex.gapList.findIndex(slot => slot.bar === b && slot.index === i));
            sb.setJazzPhraseGapPitch(ex, note.staffStep, { sign });
          }
        });
        ex.draftBars[b] = draft;
      });
      return { ex, changed };
    };
    const midis = bars => plain(bars.map(bar => bar.map(ev => ev.note?.midi ?? null)));
    const resolve = (ex, bars, draftMode) => sb.resolveMelodyDictationBars(ex.keySignatureId, bars, { clefId: "treble", draftMode });
    let chromatic = 0;
    for (const lvl of [2, 3, 4]) {
      for (const tpl of sb.getJazzPhraseTemplatesForLevel(lvl)) {
        for (const keyCode of getLex("JAZZ_PHRASES_KEYS")) {
          const label = `${tpl.id}[${keyCode}]`;
          const own = enter(tpl, keyCode, (note, sig) => note.accidental !== note.keySigAccidental ? respell(note, sig) : null);
          const target = midis(resolve(own.ex, own.ex.targetBars, false));
          assert.deepEqual(midis(resolve(own.ex, own.ex.draftBars, true)), target, `${label}: vorgegebene Töne behalten ihre Höhe`);
          if (own.changed) {
            chromatic++;
            const wanted = own.ex.draftBars.map(bar => bar.map(ev => ev.staffStep));
            assert.equal(sb.finishJazzPhrase(own.ex, false).status, "correct", `${label}: andere Schreibweise`);
            assert.deepEqual(plain(own.ex.targetBars.map(bar => bar.map(ev => ev.staffStep))), plain(wanted), `${label}: eigene Schreibweise bleibt`);
            assert.deepEqual(midis(resolve(own.ex, own.ex.targetBars, false)), target, `${label}: Klang der Lösung`);
          }
          const wrong = enter(tpl, keyCode, (note, sig) => note.accidental === note.keySigAccidental ? respell(note, sig) : null);
          if (wrong.changed) assert.equal(sb.finishJazzPhrase(wrong.ex, false).status, "wrong", `${label}: leitereigener Ton falsch geschrieben`);
        }
      }
    }
    assert.ok(chromatic >= 40, `zu wenige chromatische Aufgaben: ${chromatic}`);
  });

  t.test("Stufen 3 & 4: Vollständige Noteneingabe, Taktvorzeichen, Undo, Korrektur & identische Swing-Lösung", ctx => {
    for (const lvl of [3, 4]) {
      const { state, ex } = setup(ctx, lvl, 0);
      // Leerer Entwurf -> invalid ohne Fehlwertung
      assert.equal(sb.finishJazzPhrase(ex, false).status, "invalid");
      assert.ok(!ex.hadWrongAttempt);

      // Korrekte Lösung über Editor-API Takt für Takt eingeben (gleiche geschriebene Achtel bei Swing!)
      for (let b = 0; b < ex.targetBars.length; b++) {
        sb.selectJazzPhraseBar(ex, b);
        const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, ex.targetBars[b], { clefId: "treble", draftMode: false });
        for (const ev of resolved) {
          sb.selectJazzPhraseValue(ex, ev.base);
          if (Boolean(ev.dotted) !== ex.dottedMode) sb.toggleJazzPhraseDot(ex);
          if (ev.kind === "rest") {
            assert.ok(sb.appendJazzPhraseRest(ex));
          } else {
            assert.ok(sb.appendJazzPhraseNote(ex, ev.note.staffStep));
            if (ev.note.shownAccidental) sb.toggleJazzPhraseAccidental(ex, ev.note.shownAccidental);
            if (ev.tiedToNext) sb.toggleJazzPhraseTie(ex);
          }
        }
      }
      // Einen Ton kurz verstellen -> Fehler + Undo -> Korrektur
      sb.selectJazzPhraseBar(ex, 1);
      sb.nudgeJazzPhrasePitch(ex, 2);
      assert.equal(sb.finishJazzPhrase(ex, false).status, "wrong");
      assert.ok(ex.hadWrongAttempt && !ex.isSolved);
      assert.ok(sb.undoJazzPhraseEdit(ex));
      const solved = sb.finishJazzPhrase(ex, false);
      assert.equal(solved.status, "correct");
      assert.ok(ex.isSolved);
      assert.equal(state.profile.levelStats[`${mode}:${lvl}`][0], 1);
    }
  });

  t.test("Tasten: nur mit Fokus bei Noten oder Antworten; Browser-Kürzel, gehaltene Tasten, offene Fenster und die Einführung lösen nichts aus; Strg/Cmd+Z nimmt überall zurück", ctx => {
    const bind = sb.bindJazzPhraseKeyboardShortcuts;
    const wasBound = bind._bound;
    let onKey = null;
    sb.document.addEventListener = (type, fn) => { if (type === "keydown") onKey = fn; };
    bind._bound = false;
    bind();
    bind._bound = wasBound;
    // Antwortbereich und Notensystem zählen, alles andere (Seite, Kopfzeile, „Abspielen“) nicht
    const inAnswers = { tagName: "BUTTON", dataset: {}, closest: sel => (/#degreeButtonsGrid/.test(sel) && /#barsGrid/.test(sel) ? {} : null) };
    const press = (key, extra = {}) => {
      const ev = { key, target: inAnswers, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...extra };
      onKey(ev);
      return ev.defaultPrevented;
    };
    const blocked = {
      "offenes Fenster": () => { sb.getOpenModalName = () => "mixer"; },
      "laufende Einführung": () => { sb.isExerciseTutorialActive = () => true; }
    };
    const unblock = () => { sb.getOpenModalName = () => null; sb.isExerciseTutorialActive = () => false; };

    // Stufe 1: 1–3 und A–C wählen eine Antwort, sonst nichts
    const { ex: choice } = setup(ctx, 1, 0);
    const answers = [];
    sb.handleAnswer = key => answers.push(key);
    sb.document.querySelector = () => ({ disabled: false });
    unblock();
    for (const [key, extra] of [["c", { ctrlKey: true }], ["a", { ctrlKey: true }], ["c", { metaKey: true }], ["1", { altKey: true }],
      ["2", { ctrlKey: true }], ["z", { ctrlKey: true }], ["b", { repeat: true }], ["b", { defaultPrevented: true }]]) {
      press(key, extra);
      assert.deepEqual(answers, [], `${JSON.stringify(extra)} + ${key} wurde als Antwort gewertet`);
    }
    for (const [name, block] of Object.entries(blocked)) {
      block();
      assert.equal(press("b"), false, name);
      assert.deepEqual(answers, [], `${name}: b wurde als Antwort gewertet`);
      unblock();
    }
    for (const key of ["a", "1", "C"]) assert.equal(press(key, { target: sb.document.body }), false, `${key} ohne Fokus bei den Antworten`);
    assert.deepEqual(answers, [], "Einzeltaste ohne Fokus bei den Antworten gewertet");
    assert.ok(press("b") && press("3") && press("A", { shiftKey: true }));
    assert.deepEqual(answers, [1, 2, 0].map(i => choice.options[i].key));

    // Stufen 2 und 3: Pfeile verschieben den Ton, Strg/Cmd+Z nimmt zurück, hinter Fenstern bleibt der Entwurf gleich
    for (const level of [2, 3]) {
      const { ex } = setup(ctx, level, 0);
      const draft = () => JSON.stringify([ex.draftBars, ex.activeBar, ex.activeGap]);
      const start = draft();
      for (const [name, block] of Object.entries(blocked)) {
        block();
        for (const key of ["ArrowUp", "ArrowRight", "Backspace"]) assert.equal(press(key), false, `Stufe ${level}, ${name}: ${key}`);
        assert.equal(draft(), start, `Stufe ${level}, ${name}: Entwurf verändert`);
        unblock();
      }
      for (const key of ["ArrowUp", "ArrowRight", "Backspace"]) assert.equal(press(key, { target: sb.document.body }), false, `Stufe ${level}: ${key} ohne Fokus`);
      assert.equal(draft(), start, `Stufe ${level}: Entwurf ohne Fokus verändert`);
      for (const mod of ["ctrlKey", "metaKey"]) {
        assert.ok(press("ArrowUp"));
        const edited = draft();
        assert.notEqual(edited, start, `Stufe ${level}: Pfeil ohne Wirkung`);
        assert.equal(press("ArrowUp", { [mod]: true }), false);
        assert.equal(draft(), edited, `Stufe ${level}: ${mod} + Pfeil verändert den Entwurf`);
        assert.ok(press("z", { [mod]: true, target: sb.document.body }));
        assert.equal(draft(), start, `Stufe ${level}: ${mod} + Z nimmt nicht zurück`);
      }
    }
  });

  t.test("Registry, Migration 15→16, Hausaufgaben, Mix mit Zeitlimit/Skip, Tutorial & Wissensartikel", ctx => {
    const { state, dom } = setup(ctx, 1, 0);
    const spec = sb.getExerciseModeSpec(mode);
    assert.equal(spec.category, "melody");
    assert.deepEqual([...spec.levels], [1, 2, 3, 4]);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.dailyRoundLevels, null);

    // Profil-Migration 15 -> 16 erhält vorhandene Daten
    const migrated = sb.migrateUserProfileSchema({
      schemaVersion: 15,
      practice: { difficulty: 3, jazzProgressionLevel: 2 },
      hearingComparisons: { majorMinor: { baseline: { score: 9 } } }
    });
    assert.equal(migrated.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
    assert.equal(migrated.practice.jazzPhraseLevel, 1);
    assert.equal(migrated.practice.jazzProgressionLevel, 2);
    assert.equal(migrated.hearingComparisons.majorMinor.baseline.score, 9);

    // Tutorial-Rezept & Demo
    const recipe = sb.getTutorialRecipe(mode);
    assert.ok(recipe && recipe.lens && recipe.guided);
    const demo = recipe.buildCuratedExample();
    assert.ok(demo.isTutorialDemo);
    assert.deepEqual(checkMarkup(recipe.lens.ideaSvg(demo)), []);

    // Alle 4 Stufen über sanitizeExerciseConfig, Profil & Hausaufgaben-Konfig
    for (const lvl of spec.levels) {
      const cfg = sb.sanitizeExerciseConfig({ mode, level: lvl });
      assert.equal(cfg.mode, mode);
      assert.equal(cfg.level, lvl);
      sb.applyFullExerciseConfigToState(cfg);
      sb.generateExercise();
      assert.equal(state.currentExercise.level, lvl);
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), `${mode}:${lvl}`);
      assert.equal(sb.sanitizeHomeworkPayload(cfg).level, lvl);
      assert.equal(sb.sanitizeUserProfile({ practice: { mode, jazzPhraseLevel: lvl } }).practice.jazzPhraseLevel, lvl);
    }

    // Wissensartikel-Brücke hin & zurück erhält laufende Aufgabe
    const activeBefore = state.currentExercise;
    assert.deepEqual(plain(getLex("KNOWLEDGE_ARTICLE_TRAIN_CATEGORY")["art-jazz-phrasing"]), { category: "melody", sectionId: mode });
    assert.equal(sb.getTrainEarTargetLabel("melody", mode), sb.getLocalizedMixModeLabel(mode));
    assert.equal(state.currentExercise, activeBefore);

    // Manuelle Übe-Mixe mit Aufgabenlimit, Zeitlimit & Überspringen
    const mix = sb.sanitizeMixEntry({
      id: "mix_jazz_phrases",
      title: "Jazz Phrases Mix",
      steps: [
        { mode, level: 1, limitType: "tasks", limitValue: 1 },
        { mode, level: 4, limitType: "minutes", limitValue: 1 }
      ]
    });
    sb.switchView = view => { state.currentView = view; };
    sb.playSequence = () => {};
    sb.openDailyRoundSummary = () => {};
    sb.getOpenModalName = () => null;
    assert.ok(sb.startPracticeMix(mix, "space"));
    sb.generateExercise();
    const skipped = state.currentExercise;
    sb.skipJazzPhrase();
    assert.equal(skipped.entryResult, "skip");
    sb.advanceJazzPhrase(skipped);
    assert.equal(state.settings.jazzPhraseLevel, 4);
    const exMix = state.currentExercise;
    assert.equal(exMix.level, 4);
    for (let i = 0; i < 60; i++) sb.tickPracticeMix();
    const round = state.practiceMix;
    assert.ok(round.timeUpInStep);
    exMix.draftBars = exMix.targetBars.map(bar => {
      const resolved = sb.resolveMelodyDictationBar(exMix.keySignatureId, bar, { clefId: "treble", draftMode: false });
      return resolved.map(ev => ({
        ...sb.cloneJazzPhraseDraftBar([ev])[0],
        sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
      }));
    });
    sb.finishJazzPhrase(exMix, false);
    sb.advanceJazzPhrase(exMix);
    assert.equal(round.done, 2);
    assert.equal(round.solved, 1);
    assert.ok(!sb.isPracticeMixActive());
    void dom;
  });
};
