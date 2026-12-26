/** Freies Rhythmusdiktat (C1d-1) – 12er-Raster, Taktisolation, Klangäquivalenz, Bedienung & Audio. */
"use strict";

const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "notation-rhythm-entry";
  t.suite("notation-rhythm-entry");

  function setup(ctx, level = 1) {
    const st = ctx.resetAppState();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.settings.autoNextAfterCorrect = false;
    st.settings.playCorrectAnswerAudio = false;
    st.settings.rhythmDictationGuided = false;
    st.settings.bpm = 100;
    st.activeBpm = 100;
    st.setNotationLevel(mode, level, "none");
    sb.generateExercise();
    return st;
  }

  t.test("Rhythmus notieren: alle 5 Stufen erzeugen exakt taktfüllende Muster im 12er-Tick-Raster (inkl. 6/8 & Stufe 5 ohne Pausen)", ctx => {
    const st = setup(ctx, 1);
    const spec = sb.getExerciseModeSpec(mode);
    assert.equal(spec.category, "notation");
    assert.equal(spec.supportsBpm, true);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.dailyRoundLevels, null);
    assert.deepEqual(Array.from(spec.levels), [1, 2, 3, 4, 5]);
    assert.equal(sb.isNotationStaffMode(mode), false);

    // Alle statisch hinterlegten Muster aller 5 Stufen vollständig prüfen
    const cfgs = getLex("RHYTHM_ENTRY_LEVEL_CONFIGS");
    const meters = getLex("RHYTHM_ENTRY_METERS");
    for (let lvl = 1; lvl <= 5; lvl++) {
      const cfg = cfgs[lvl];
      for (const meterKey of cfg.meters) {
        const meter = meters[meterKey];
        for (const pat of cfg.patternsByMeter[meterKey]) {
          const events = sb.parseRhythmPatternTokens(pat.tokens);
          assert.equal(
            sb.getRhythmBarTotalTicks(events),
            meter.barTicks,
            `Stufe ${lvl} ${meterKey} Muster ${pat.id} füllt Takt nicht exakt`
          );
          assert.equal(sb.hasIncompleteRhythmTuplet(events), false, `Unvollständige Triole in ${pat.id}`);
          if (lvl === 5) {
            assert.ok(events.every(ev => ev.kind === "note"), `Stufe 5 Muster ${pat.id} darf keine Pause enthalten`);
          }
        }
      }
    }

    // Generierte Aufgaben je Stufe prüfen
    const seenL1Meters = new Set();
    for (let lvl = 1; lvl <= 5; lvl++) {
      st.setNotationLevel(mode, lvl, "none");
      for (let rep = 0; rep < 12; rep++) {
        sb.generateExercise();
        const ex = st.currentExercise;
        assert.equal(ex.type, mode);
        assert.equal(ex.level, lvl);
        assert.equal(ex.barTicks, ex.beatsPerBar * ex.ticksPerBeat);
        if (lvl === 1) {
          assert.equal(ex.targetBars.length, 2);
          assert.ok(["2/4", "4/4"].includes(ex.meterKey));
          seenL1Meters.add(ex.meterKey);
        } else if (lvl === 2) {
          assert.equal(ex.targetBars.length, 3);
          assert.equal(ex.meterKey, "3/4");
          assert.equal(ex.barTicks, 36);
        } else if (lvl === 3) {
          assert.equal(ex.targetBars.length, 4);
          assert.equal(ex.meterKey, "6/8");
          assert.equal(ex.beatsPerBar, 2);
          assert.equal(ex.ticksPerBeat, 18);
          assert.equal(ex.barTicks, 36);
        } else if (lvl === 4) {
          assert.equal(ex.targetBars.length, 4);
          assert.equal(ex.meterKey, "4/4");
          assert.equal(ex.barTicks, 48);
        } else if (lvl === 5) {
          assert.equal(ex.targetBars.length, 4);
          assert.equal(ex.meterKey, "4/4");
          assert.equal(ex.noRests, true);
          assert.ok(ex.targetBars.every(bar => bar.every(ev => ev.kind === "note")));
        }
        for (const bar of ex.targetBars) {
          assert.equal(sb.getRhythmBarTotalTicks(bar), ex.barTicks);
        }
      }
    }
    assert.ok(seenL1Meters.size >= 1);
  });

  t.test("Rhythmus notieren: Unter-/Überfüllung ist Eingabeproblem ohne Fehlwertung; Takt 1 verschiebt Takt 2 nie", ctx => {
    const st = setup(ctx, 1);
    const ex = sb.createRhythmEntryExercise({
      level: 1,
      meterKey: "2/4",
      targetBars: [
        sb.parseRhythmPatternTokens(["q", "q"]),
        sb.parseRhythmPatternTokens(["h"])
      ]
    });
    st.currentExercise = ex;
    sb.renderUI();

    // Takt 2 zuerst korrekt füllen
    sb.selectRhythmEntryBar(ex, 1);
    assert.equal(sb.appendRhythmEntryValue(ex, "half"), true);
    const bar2Snapshot = JSON.stringify(ex.draftBars[1]);

    // Zurück zu Takt 1: nur eine Viertel (unterfüllt)
    sb.selectRhythmEntryBar(ex, 0);
    assert.equal(sb.appendRhythmEntryValue(ex, "quarter"), true);
    assert.equal(JSON.stringify(ex.draftBars[1]), bar2Snapshot);

    // Versuch, in Takt 1 noch eine Halbe einzufügen -> Überfüllungsschutz ohne Fehlwertung
    assert.equal(sb.appendRhythmEntryValue(ex, "half"), false);
    assert.ok(ex.inputNotice.length > 0);
    assert.equal(ex.hadWrongAttempt, false);
    assert.equal(JSON.stringify(ex.draftBars[1]), bar2Snapshot);

    // Prüfen mit unterfülltem Takt 1 -> Eingabeproblem, keine Fehlwertung, kein Fortschritt
    const underRes = sb.finishRhythmEntry(ex, false);
    assert.equal(underRes.status, "invalid");
    assert.equal(underRes.invalidBars[0].bar, 0);
    assert.equal(underRes.invalidBars[0].kind, "underfull");
    assert.equal(ex.hadWrongAttempt, false);
    assert.equal(ex.entryResult, "");
    assert.equal(ex.activeBar, 0);
    assert.equal(JSON.stringify(ex.draftBars[1]), bar2Snapshot);

    // Reine Bewertungsfunktion prüft auch Überfüllung ohne Fehlwertung
    const overDraft = [
      sb.parseRhythmPatternTokens(["q", "h"]), // 36 > 24
      sb.parseRhythmPatternTokens(["h"])
    ];
    const overRes = sb.evaluateRhythmEntry(ex.targetBars, overDraft, 24);
    assert.equal(overRes.status, "invalid");
    assert.equal(overRes.invalidBars[0].kind, "overfull");
    assert.equal(overRes.firstInvalidBar, 0);

    // Auch bei finishRhythmEntry mit direkt überfülltem Takt bleibt hadWrongAttempt false
    ex.draftBars = overDraft;
    const overFinish = sb.finishRhythmEntry(ex, false);
    assert.equal(overFinish.status, "invalid");
    assert.equal(ex.hadWrongAttempt, false);
    assert.equal(ex.entryResult, "");
    assert.equal(JSON.stringify(ex.draftBars[1]), bar2Snapshot);

    // Jetzt Takt 1 sauber fertigstellen -> zählt immer noch als Ersttreffer!
    ex.draftBars[0] = sb.parseRhythmPatternTokens(["q", "q"]);
    const okRes = sb.finishRhythmEntry(ex, false);
    assert.equal(okRes.status, "correct");
    assert.equal(ex.hadWrongAttempt, false);
    assert.equal(sb.getPracticeNodeStats(mode + ":1").solved, 1);
    assert.equal(sb.getPracticeNodeStats(mode + ":1").recentFirstTry, 1);
  });

  t.test("Rhythmus notieren: klangliche Äquivalenz wird akzeptiert, echte Rhythmusfehler lokal je Takt erkannt", ctx => {
    ctx.resetAppState();
    const p = sb.parseRhythmPatternTokens;

    // 1. Punktierte Viertel == Viertel~ + Achtel; Halbe == Viertel~ + Viertel; 2 Achtelpausen == Viertelpause
    const target = [
      p(["dq", "e", "h"]),
      p(["q", "rq", "h"]),
      p(["q", "e~", "e", "h"])
    ];
    const equivalentDraft = [
      p(["q~", "e", "e", "q~", "q"]),
      p(["q", "re", "re", "q~", "q"]),
      p(["q", "q", "h"])
    ];
    const eqRes = sb.evaluateRhythmEntry(target, equivalentDraft, 48);
    assert.equal(eqRes.status, "correct");
    assert.deepEqual(Array.from(eqRes.wrongBars), []);

    // 2. Zwei ungebundene Viertel != Halbe (neuer Anschlag ist hörbar!)
    const extraAttackDraft = [
      p(["dq", "e", "q", "q"]),
      p(["q", "rq", "h"]),
      p(["q", "q", "h"])
    ];
    const extraRes = sb.evaluateRhythmEntry(target, extraAttackDraft, 48);
    assert.equal(extraRes.status, "wrong");
    assert.deepEqual(Array.from(extraRes.wrongBars), [0]);

    // 3. Viertel + Viertelpause != Halbe (Klangende unterscheidet sich!)
    const shorterHoldDraft = [
      p(["dq", "e", "h"]),
      p(["q", "rq", "q", "rq"]),
      p(["q", "q", "h"])
    ];
    const holdRes = sb.evaluateRhythmEntry(target, shorterHoldDraft, 48);
    assert.equal(holdRes.status, "wrong");
    assert.deepEqual(Array.from(holdRes.wrongBars), [1]);

    // 4. Triole (3×4) != Achtel + 2 Sechzehntel (6+3+3)
    const tripletTarget = [p(["t", "t", "t", "q", "h"])];
    const nonTripletDraft = [p(["e", "s", "s", "q", "h"])];
    const triRes = sb.evaluateRhythmEntry(tripletTarget, nonTripletDraft, 48);
    assert.equal(triRes.status, "wrong");
    assert.deepEqual(Array.from(triRes.wrongBars), [0]);
  });

  t.test("Rhythmus notieren: Triolen, Sechzehntel, Punktierung, Haltebogen, Undo, Löschen, Taktwechsel & SVG-Geheimhaltung", ctx => {
    const st = setup(ctx, 4);
    const p = sb.parseRhythmPatternTokens;
    const exA = sb.createRhythmEntryExercise({
      level: 4,
      meterKey: "4/4",
      targetBars: [p(["q", "t", "t", "t", "s", "s", "s", "s", "q"]), p(["dq", "e", "q~", "e", "e"])]
    });
    const exB = sb.createRhythmEntryExercise({
      level: 4,
      meterKey: "4/4",
      targetBars: [p(["h", "h"]), p(["w"])]
    });
    // Vor Abgabe darf das SVG die Lösung nicht verraten
    const svgA = sb.buildRhythmLineSVG(exA);
    const svgB = sb.buildRhythmLineSVG(exB);
    assert.equal(svgA, svgB);
    assert.doesNotMatch(svgA, /NaN|undefined|role="button"|tabindex=/);
    assert.match(svgA, /dir="ltr"/);

    st.currentExercise = exA;
    sb.renderUI();

    // Takt 1: Viertel + Achteltriole (3×4) + 4 Sechzehntel + Viertel
    assert.equal(sb.appendRhythmEntryValue(exA, "quarter"), true);
    assert.equal(sb.appendRhythmEntryTriplet(exA), true);
    assert.equal(exA.draftBars[0].filter(ev => ev.tuplet === 3).length, 3);
    assert.equal(sb.getRhythmBarTotalTicks(exA.draftBars[0]), 24);
    for (let i = 0; i < 4; i++) assert.equal(sb.appendRhythmEntryValue(exA, "sixteenth"), true);
    assert.equal(sb.appendRhythmEntryValue(exA, "quarter"), true);
    assert.equal(sb.getRhythmBarTotalTicks(exA.draftBars[0]), 48);

    // Taktwechsel zu Takt 2 erhält Takt 1 vollständig
    const bar1Before = JSON.stringify(exA.draftBars[0]);
    sb.selectRhythmEntryBar(exA, 1);
    assert.equal(exA.activeBar, 1);

    // Takt 2: Punktierte Viertel + Achtel + Viertel mit Haltebogen + Achtel + Achtel
    sb.toggleRhythmEntryDottedMode(exA);
    assert.equal(exA.dottedMode, true);
    assert.equal(sb.appendRhythmEntryValue(exA, "quarter"), true);
    assert.equal(exA.dottedMode, false); // nach Einfügen automatisch zurückgesetzt
    assert.equal(exA.draftBars[1][0].ticks, 18);
    assert.equal(sb.appendRhythmEntryValue(exA, "eighth"), true);
    assert.equal(sb.appendRhythmEntryValue(exA, "quarter"), true);
    assert.equal(sb.toggleRhythmEntryTie(exA), true);
    assert.equal(exA.draftBars[1][2].tiedToNext, true);
    assert.equal(sb.appendRhythmEntryValue(exA, "eighth"), true);
    assert.equal(sb.appendRhythmEntryValue(exA, "eighth"), true);
    assert.equal(JSON.stringify(exA.draftBars[0]), bar1Before);

    // Löschen & Undo testen
    assert.equal(sb.deleteLastRhythmEntryEvent(exA), true);
    assert.equal(sb.getRhythmBarTotalTicks(exA.draftBars[1]), 42);
    assert.equal(sb.undoRhythmEntry(exA), true);
    assert.equal(sb.getRhythmBarTotalTicks(exA.draftBars[1]), 48);

    // Triole löschen entfernt die 3er-Gruppe sauber, Undo holt sie zurück
    sb.selectRhythmEntryBar(exA, 0);
    exA.draftBars[0] = p(["q", "t", "t", "t"]);
    assert.equal(sb.deleteLastRhythmEntryEvent(exA), true);
    assert.equal(exA.draftBars[0].length, 1);
    assert.equal(sb.undoRhythmEntry(exA), true);
    assert.equal(exA.draftBars[0].length, 4);

    // Korrekt lösen
    exA.draftBars[0] = p(["q", "t", "t", "t", "s", "s", "s", "s", "q"]);
    const res = sb.finishRhythmEntry(exA, false);
    assert.equal(res.status, "correct");
    const solvedSvg = sb.buildRhythmLineSVG(exA);
    assert.match(solvedSvg, /rhythm-entry-tie/);
    assert.match(solvedSvg, /rhythm-entry-tuplet-num/);
    assert.match(solvedSvg, /rhythm-entry-beam/);
  });

  t.test("Rhythmus notieren: lokales Feedback, Fortschritt, Überspringen, Tutorial, Übe-Mix & Hausaufgaben-Roundtrip", ctx => {
    const st = setup(ctx, 2);
    const clock = ctx.useFakeTimers();
    sb.switchView = v => { st.currentView = v; };
    sb.openDailyRoundSummary = () => {};
    const p = sb.parseRhythmPatternTokens;
    const ex = sb.createRhythmEntryExercise({
      level: 2,
      meterKey: "3/4",
      targetBars: [p(["dh"]), p(["q", "h"]), p(["dq", "e", "q"])]
    });
    st.currentExercise = ex;
    sb.renderUI();

    // Takt 1 & 3 korrekt, Takt 2 falsch -> lokales Feedback auf Takt 2
    ex.draftBars = [p(["dh"]), p(["h", "q"]), p(["dq", "e", "q"])];
    const wrongRes = sb.finishRhythmEntry(ex, false);
    assert.equal(wrongRes.status, "wrong");
    assert.deepEqual(Array.from(ex.wrongBars), [1]);
    assert.equal(ex.activeBar, 1);
    assert.equal(ex.hadWrongAttempt, true);
    assert.equal(ex.entryResult, "");
    // Eingaben bleiben bearbeitbar
    assert.equal(ex.draftBars[1].length, 2);

    // Korrigieren und lösen -> genau 1 Fortschrittseintrag (notation-rhythm-entry:2), kein Ersttreffer
    ex.draftBars[1] = p(["q", "h"]);
    const okRes = sb.finishRhythmEntry(ex, false);
    assert.equal(okRes.status, "correct");
    const stats = sb.getPracticeNodeStats(mode + ":2");
    assert.equal(stats.solved, 1);
    assert.equal(stats.recentFirstTry, 0);

    // Nächste Aufgabe überspringen -> kein zusätzlicher Fortschritt
    sb.advanceRhythmEntry(ex);
    const ex2 = st.currentExercise;
    sb.skipNotationNote();
    assert.equal(ex2.entryResult, "skip");
    assert.equal(sb.getPracticeNodeStats(mode + ":2").solved, 1);

    // Tutorial-Rezept prüfen
    const recipe = sb.getTutorialRecipe(sb.getTutorialGroupId(ex2));
    assert.ok(recipe);
    const demo = recipe.buildCuratedExample(ex2);
    assert.equal(demo.isTutorialDemo, true);
    assert.equal(demo.targetBars.length, 2);
    assert.match(recipe.lens.ideaSvg(), /rhythm-entry-svg/);

    // Hausaufgaben-Link Roundtrip
    st.setNotationLevel(mode, 5, "none");
    const hw = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise()));
    assert.equal(hw.mode, mode);
    assert.equal(hw.level, 5);
    assert.ok(!hw.notationKeyMode || hw.notationKeyMode === "none");
    sb.applyFullExerciseConfigToState(hw);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":5");
    assert.ok(st.getModeSummaryText(true).includes("4/4 ohne Pausen"));

    // Übe-Mix zählt ganze Diktate
    const mix = sb.sanitizeMixEntry({
      id: "rhythm_entry_mix",
      title: "Test",
      steps: [{ mode, level: 1, limitType: "tasks", limitValue: 2 }]
    });
    assert.ok(sb.startPracticeMix(mix, "space"));
    sb.generateExercise();
    const mEx1 = st.currentExercise;
    mEx1.draftBars = sb.cloneRhythmBars(mEx1.targetBars);
    sb.finishRhythmEntry(mEx1, false);
    assert.equal(st.practiceMix.done, 1);
    assert.equal(st.practiceMix.solved, 1);
    sb.advanceRhythmEntry(mEx1);
    sb.skipNotationNote();
    assert.equal(st.practiceMix.done, 2);
    assert.equal(st.practiceMix.solved, 1);
    sb.advanceRhythmEntry(st.currentExercise);
    clock.advance(10);
    assert.equal(st.practiceMix, null);
  });

  t.test("Rhythmus notieren: planRhythmBars-Wiedergabe, durchgehende gebundene Töne, Einzel-Takt & Audio-Abbruch", async ctx => {
    const st = setup(ctx, 3);
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    const p = sb.parseRhythmPatternTokens;
    const ex = sb.createRhythmEntryExercise({
      level: 3,
      meterKey: "6/8",
      targetBars: [
        p(["q", "e~", "e", "q"]), // 3 klingende Töne (e~ + e wird zu 1 Ton gebunden!)
        p(["dq", "rdq"])           // 1 klingender Ton + Pause
      ]
    });
    st.currentExercise = ex;
    sb.renderUI();

    // 1. Gesamtwiedergabe (unguided): 4 klingende Töne insgesamt (3 + 1), kein Extra-Anschlag auf gebundener Achtel
    await sb.playSequence();
    clock.advance(15000);
    assert.equal(spy.count("playStep"), 4);
    assert.equal(spy.count("playRhythmSequence"), 1);
    assert.equal(st.isPlaying, false);

    // 2. Diktiermodus (gesamt – Takt für Takt – gesamt): spielt 3× so viele Noten (4 + 3 + 1 + 4 = 12)
    spy.reset();
    st.settings.rhythmDictationGuided = true;
    await sb.playSequence();
    clock.advance(60000);
    assert.equal(spy.count("playStep"), 12);
    assert.equal(st.isPlaying, false);

    // 3. Einzelnen Takt wiederholen (Takt 2 -> genau 1 klingender Ton)
    spy.reset();
    st.settings.rhythmDictationGuided = false;
    sb.playRhythmEntrySingleBar(1);
    clock.advance(10000);
    assert.equal(spy.count("playStep"), 1);
    assert.equal(st.isPlaying, false);

    // 4. Metronom-Referenz
    spy.reset();
    sb.playRhythmEntryMetronome();
    assert.equal(spy.count("playRhythmSequence"), 1);

    // 5. Sauberer Audio-Abbruch bei stopPlayback und stopAllAudioSessionsForBackground
    for (const cancel of [sb.stopPlayback, sb.stopAllAudioSessionsForBackground]) {
      spy.reset();
      await sb.playSequence();
      clock.advance(100);
      const before = spy.count("playStep");
      cancel();
      clock.advance(30000);
      assert.equal(spy.count("playStep"), before);
      assert.equal(st.isPlaying, false);
    }
  });

  t.test("Taktübergreifende Haltebögen: Spannen, lokale Fehlerzuordnung, Gesamtwiedergabe, Einzeltakt & SVG", async (ctx) => {
    const st = ctx.resetAppState();
    const dom = ctx.dom();
    for (const id of ["stageSubtext", "stageMainText", "stageFunctionText", "rhythmEntryPanel"]) dom.el(id);
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    const bar0 = sb.parseRhythmPatternTokens(["h", "q", "q~"]);
    const bar1 = sb.parseRhythmPatternTokens(["q", "q", "h"]);
    const barTicks = 48;

    // 1. Durchgehende Spannen über die Taktgrenze (36..60 = eine halbe Note über den Taktstrich)
    const { spans } = sb.rhythmBarsToSoundSpans([bar0, bar1], barTicks);
    assert.deepEqual(
      Array.from(spans, s => [s.start, s.end]),
      [[0, 24], [24, 36], [36, 60], [60, 72], [72, 96]]
    );

    // 2. Bewertung: korrekte Bindung = correct; vergessener Bogen in Takt 0 = nur Takt 0 falsch;
    //    Pause am Anfang von Takt 1 bei gesetztem Bogen in Takt 0 = nur Takt 1 falsch
    assert.equal(sb.evaluateRhythmEntry([bar0, bar1], [bar0, bar1], barTicks).status, "correct");

    const bar0NoTie = sb.parseRhythmPatternTokens(["h", "q", "q"]);
    const resMissingTie = sb.evaluateRhythmEntry([bar0, bar1], [bar0NoTie, bar1], barTicks);
    assert.equal(resMissingTie.status, "wrong");
    assert.deepEqual([...resMissingTie.wrongBars], [0]);

    const bar1Rest = sb.parseRhythmPatternTokens(["rq", "q", "h"]);
    const resBadNext = sb.evaluateRhythmEntry([bar0, bar1], [bar0, bar1Rest], barTicks);
    assert.equal(resBadNext.status, "wrong");
    assert.deepEqual([...resBadNext.wrongBars], [1]);

    // 3. Wiedergabe: Gesamtdiktat schlägt genau 5 Töne an (kein Neuanschlag auf Takt 2 Eins),
    //    Einzeltakt 2 spielt den hereingehaltenen Ton weich an
    const ex = sb.createRhythmEntryExercise({ level: 5, meterKey: "4/4", targetBars: [bar0, bar1] });
    st.currentExercise = ex;
    st.currentView = "exercise";
    st.settings.rhythmDictationGuided = false;

    spy.reset();
    sb.playRhythmEntry({ ex, currentId: getLex("audioEngine").playbackId });
    clock.advance(20000);
    assert.equal(spy.count("playStep"), 5, "Gesamtdiktat muss den übergebundenen Ton nahtlos durchhalten");

    spy.reset();
    sb.playRhythmEntrySingleBar(1);
    clock.advance(10000);
    assert.equal(spy.count("playStep"), 3, "Einzeltakt 2 spielt alle 3 Töne inkl. Überhang am Taktanfang");

    // 4. SVG zeigt ausgehenden und hereinkommenden Haltebogen über den Taktstrich
    ex.entryResult = "correct";
    const svg = sb.buildRhythmLineSVG(ex);
    assert.ok(svg.includes("is-cross-bar\""), "Ausgehender Haltebogen am Taktende fehlt");
    assert.ok(svg.includes("is-cross-bar-in"), "Hereinkommender Haltebogen am Taktanfang fehlt");
    assert.deepEqual(require("./lib/svg.js").checkMarkup(svg), []);
  });
};
