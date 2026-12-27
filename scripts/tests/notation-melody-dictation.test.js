/** Freies Melodiediktat (C1d-2) – Tonhöhe & Dauer gemeinsam, Takt-Vorzeichenregel, Klangäquivalenz, lokales Feedback & Audio. */
"use strict";

const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "notation-melody-dictation";
  t.suite("notation-melody-dictation");

  function setup(ctx, level = 1, sig = "none") {
    const st = ctx.resetAppState();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.settings.autoNextAfterCorrect = false;
    st.settings.playCorrectAnswerAudio = false;
    st.settings.rhythmDictationGuided = false;
    st.settings.bpm = 100;
    st.activeBpm = 100;
    st.setNotationLevel(mode, level, sig);
    sb.generateExercise();
    return st;
  }

  function makeNote(base, staffStep, { dotted = false, sign = 0, tiedToNext = false, accidental = null } = {}) {
    const baseTicks = { half: 24, quarter: 12, eighth: 6 }[base];
    return {
      kind: "note",
      base,
      dotted,
      ticks: dotted ? Math.round(baseTicks * 1.5) : baseTicks,
      tiedToNext,
      staffStep,
      sign,
      accidental
    };
  }

  function makeRest(base, { dotted = false } = {}) {
    const baseTicks = { half: 24, quarter: 12, eighth: 6 }[base];
    return {
      kind: "rest",
      base,
      dotted,
      ticks: dotted ? Math.round(baseTicks * 1.5) : baseTicks,
      tiedToNext: false,
      staffStep: null,
      sign: 0,
      accidental: null
    };
  }

  t.test("Freies Melodiediktat: alle 5 Stufen in allen 13 Tonarten, taktfüllend und mit Leitton in harmonisch Moll", ctx => {
    const st = setup(ctx, 1, "none");
    const spec = sb.getExerciseModeSpec(mode);
    assert.equal(spec.category, "notation");
    assert.equal(spec.supportsBpm, true);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.dailyRoundLevels, null);
    assert.deepEqual(Array.from(spec.levels), [1, 2, 3, 4, 5, 6]);
    assert.equal(sb.isNotationStaffMode(mode), true);
    assert.equal(sb.doesExerciseModeUseMinorKey(mode, 1), false);
    assert.equal(sb.doesExerciseModeUseMinorKey(mode, 5), true);
    assert.equal(sb.doesExerciseModeUseMinorKey(mode, 6), false);

    const seenL5Meters = new Set();
    for (const sig of Object.keys(getLex("NOTATION_KEY_SIGNATURES"))) {
      for (let lvl = 1; lvl <= 5; lvl++) {
        st.setNotationLevel(mode, lvl, sig);
        for (let rep = 0; rep < 3; rep++) {
          sb.generateExercise();
          const ex = st.currentExercise;
          assert.equal(ex.type, mode);
          assert.equal(ex.level, lvl);
          assert.equal(ex.keySignatureId, sig);
          assert.equal(ex.barTicks, ex.beatsPerBar * ex.ticksPerBeat);
          if (lvl === 1) { assert.equal(ex.targetBars.length, 2); assert.equal(ex.meterKey, "4/4"); }
          if (lvl === 2) { assert.equal(ex.targetBars.length, 2); assert.equal(ex.meterKey, "3/4"); }
          if (lvl === 3) { assert.equal(ex.targetBars.length, 4); assert.equal(ex.meterKey, "4/4"); }
          if (lvl === 4) { assert.equal(ex.targetBars.length, 4); assert.equal(ex.meterKey, "6/8"); assert.equal(ex.ticksPerBeat, 18); }
          if (lvl === 5) {
            assert.equal(ex.targetBars.length, 4);
            assert.ok(["4/4", "3/4", "6/8"].includes(ex.meterKey));
            seenL5Meters.add(ex.meterKey);
          }

          const scale = lvl === 5 ? [0, 2, 3, 5, 7, 8, 11, 12] : [0, 2, 4, 5, 7, 9, 11, 12];
          let hasLeading = false;
          for (const bar of ex.targetBars) {
            assert.equal(sb.getRhythmBarTotalTicks(bar), ex.barTicks);
            const resolved = sb.resolveMelodyDictationBar(sig, bar, { clefId: "treble", draftMode: false });
            for (const ev of resolved) {
              if (ev.kind === "note") {
                assert.ok(ev.note.staffStep >= -4 && ev.note.staffStep <= 12, `staffStep außer Bereich: ${ev.note.staffStep}`);
                assert.ok(scale.includes(ev.note.midi - ex.rootMidi), `Ton nicht in Skala: ${ev.note.midi - ex.rootMidi}`);
                if (lvl === 5 && ev.note.midi === ex.rootMidi + 11) {
                  hasLeading = true;
                  if (["B", "F#"].includes(sig)) assert.equal(sb.melodyDictationNeedsDoubleSharp(ex), true);
                }
              }
            }
          }
          if (lvl === 5) assert.ok(hasLeading, `Leitton fehlt in Stufe 5 (${sig})`);

          // Musterlösung selbst muss exakt mit "correct" bestehen
          const selfEval = sb.evaluateMelodyDictation(sig, ex.targetBars, ex.targetBars, ex.barTicks, "treble");
          assert.equal(selfEval.status, "correct");
        }
      }
    }
    assert.ok(seenL5Meters.size >= 2);
  });

  t.test("Freies Melodiediktat: Takt-Vorzeichenregel wirkt nur in einer Oktave bis zum Taktstrich, Warnvorzeichen zählt", ctx => {
    ctx.resetAppState();
    // G-Dur (F# = step 1 ist vorgezeichnet). Takt 1: F4 mit ♮, F5 (andere Oktave -> bleibt F#!), F4 (bleibt ♮). Takt 2: F4 (wieder F#!).
    const bar1 = [
      makeNote("quarter", 1, { sign: "nat" }),
      makeNote("quarter", 8, { sign: 0 }),
      makeNote("half", 1, { sign: 0 })
    ];
    const bar2 = [
      makeNote("half", 1, { sign: 0 }),
      makeNote("half", 1, { sign: 1 }) // Warnvorzeichen (# auf vorgezeichnetem F#)
    ];
    const r1 = sb.resolveMelodyDictationBar("G", bar1, { draftMode: true });
    const r2 = sb.resolveMelodyDictationBar("G", bar2, { draftMode: true });
    assert.deepEqual(Array.from(r1, e => e.note.midi), [65, 78, 65]);
    assert.deepEqual(Array.from(r2, e => e.note.midi), [66, 66]);
    assert.equal(r2[0].redundantAccidental, false);
    assert.equal(r2[1].redundantAccidental, true);

    // Doppelkreuz in gis-Moll (H-Dur-Vorzeichnung: 5#)
    const dsBar = [makeNote("half", 1, { sign: "double-sharp" }), makeNote("half", 1, { sign: 0 })];
    const rDs = sb.resolveMelodyDictationBar("B", dsBar, { draftMode: true });
    assert.deepEqual(Array.from(rDs, e => e.note.midi), [67, 67]); // Fx4 = G4 = 67

    // Warnvorzeichen bei Evaluation liefert "redundant" (zählt als Treffer)
    const target = [[makeNote("half", 1, { accidental: 1 }), makeNote("half", 1, { accidental: 1 })]];
    const draft = [[makeNote("half", 1, { sign: 1 }), makeNote("half", 1, { sign: 0 })]];
    const ev = sb.evaluateMelodyDictation("G", target, draft, 48);
    assert.equal(ev.status, "redundant");
  });

  t.test("Freies Melodiediktat: Unter-/Überfüllung ohne Fehlwertung, Taktisolation, Klangäquivalenz & lokale Rhythmus-/Tonhöhenfehler", ctx => {
    const st = setup(ctx, 1, "none");
    // C-Dur: Takt 1 = C4(dq) D4(e) E4(h), Takt 2 = D4(q) Pause(q) C4(h)
    const targetBars = [
      [makeNote("quarter", -2, { dotted: true, accidental: 0 }), makeNote("eighth", -1, { accidental: 0 }), makeNote("half", 0, { accidental: 0 })],
      [makeNote("quarter", -1, { accidental: 0 }), makeRest("quarter"), makeNote("half", -2, { accidental: 0 })]
    ];
    const ex = sb.createMelodyDictationExercise({ level: 1, keySignatureId: "none", meterKey: "4/4", targetBars });
    st.currentExercise = ex;
    sb.renderUI();

    // Takt 2 vollständig füllen, Takt 1 unterfüllt lassen
    sb.selectMelodyDictationBar(ex, 1);
    ex.draftBars[1] = [makeNote("quarter", -1), makeRest("eighth"), makeRest("eighth"), makeNote("quarter", -2, { tiedToNext: true }), makeNote("quarter", -2)];
    const bar2Snap = JSON.stringify(ex.draftBars[1]);
    sb.selectMelodyDictationBar(ex, 0);
    ex.draftBars[0] = [makeNote("quarter", -2)]; // nur 12 von 48 Ticks

    // Unterfüllung -> Eingabeproblem, keine Fehlwertung, Takt 2 unverändert
    const invRes = sb.finishMelodyDictation(ex, false);
    assert.equal(invRes.status, "invalid");
    assert.equal(invRes.firstInvalidBar, 0);
    assert.equal(ex.hadWrongAttempt, false);
    assert.equal(ex.entryResult, "");
    assert.equal(JSON.stringify(ex.draftBars[1]), bar2Snap);

    // Überfüllung in reiner Bewertung -> ebenfalls invalid ohne Fehlwertung
    const overRes = sb.evaluateMelodyDictation("none", targetBars, [
      [makeNote("half", -2), makeNote("half", -1), makeNote("quarter", 0)],
      ex.draftBars[1]
    ], 48);
    assert.equal(overRes.status, "invalid");
    assert.equal(overRes.invalidBars[0].kind, "overfull");

    // Klangliche Gleichwertigkeit: Takt 1 mit Viertel~ + Achtel statt punktierter Viertel,
    // Takt 2 mit 2 Achtelpausen + gebundener Halbe -> Treffer!
    ex.draftBars[0] = [
      makeNote("quarter", -2, { tiedToNext: true }),
      makeNote("eighth", -2),
      makeNote("eighth", -1),
      makeNote("half", 0)
    ];
    const eqEval = sb.evaluateMelodyDictation("none", targetBars, ex.draftBars, 48);
    assert.equal(eqEval.status, "correct");

    // Lokaler Tonhöhenfehler (zu hoch) nur in Takt 2
    const pitchWrong = sb.evaluateMelodyDictation("none", targetBars, [
      ex.draftBars[0],
      [makeNote("quarter", 0), makeRest("quarter"), makeNote("half", -2)]
    ], 48);
    assert.equal(pitchWrong.status, "wrong");
    assert.deepEqual(Array.from(pitchWrong.wrongBars), [1]);
    assert.equal(pitchWrong.barDetails[1].rhythmOk, true);
    assert.equal(pitchWrong.barDetails[1].pitchOk, false);
    assert.equal(pitchWrong.barDetails[1].pitchDetail, "too-high");

    // Vorzeichenfehler (gleicher Stammton, falsches MIDI)
    const accWrong = sb.evaluateMelodyDictation("none", targetBars, [
      ex.draftBars[0],
      [makeNote("quarter", -1, { sign: 1 }), makeRest("quarter"), makeNote("half", -2)]
    ], 48);
    assert.equal(accWrong.barDetails[1].pitchDetail, "accidental");

    // Enharmonischer Fehler (D#4 statt Eb4 -> hier C#4 vs Db4, testen mit F#4 vs Gb4)
    const enhTarget = [[makeNote("half", 1, { accidental: 1 }), makeNote("half", 2, { accidental: 0 })]];
    const enhDraft = [[makeNote("half", 2, { sign: -1 }), makeNote("half", 2, { sign: "nat" })]];
    const enhRes = sb.evaluateMelodyDictation("none", enhTarget, enhDraft, 48);
    assert.equal(enhRes.barDetails[0].pitchDetail, "enharmonic");

    // Reiner Rhythmusfehler (gleiche Tonhöhen, aber falscher Rhythmus)
    const rhyWrong = sb.evaluateMelodyDictation("none", targetBars, [
      [makeNote("quarter", -2), makeNote("quarter", -1), makeNote("half", 0)],
      ex.draftBars[1]
    ], 48);
    assert.equal(rhyWrong.status, "wrong");
    assert.deepEqual(Array.from(rhyWrong.wrongBars), [0]);
    assert.equal(rhyWrong.barDetails[0].rhythmOk, false);
    assert.equal(rhyWrong.barDetails[0].pitchOk, true);

    // Jetzt mit der äquivalenten Eingabe lösen -> zählt als Ersttreffer!
    const okRes = sb.finishMelodyDictation(ex, false);
    assert.equal(okRes.status, "correct");
    assert.equal(sb.getPracticeNodeStats(mode + ":1").solved, 1);
    assert.equal(sb.getPracticeNodeStats(mode + ":1").recentFirstTry, 1);
  });

  t.test("Freies Melodiediktat: Eingabe, Vorzeichen, Haltebogen, Undo, Löschen, Taktwechsel & SVG-Geheimhaltung", ctx => {
    const st = setup(ctx, 2, "G");
    const tA = [[makeNote("half", 0, { accidental: 0 }), makeNote("quarter", 1, { accidental: 1 })], [makeNote("half", 2, { dotted: true, accidental: 0 })]];
    const tB = [[makeNote("quarter", 4, { accidental: 0 }), makeNote("half", 3, { accidental: 0 })], [makeNote("half", 2, { dotted: true, accidental: 0 })]];
    const exA = sb.createMelodyDictationExercise({ level: 2, keySignatureId: "G", notationKeyMode: "G", meterKey: "3/4", targetBars: tA });
    const exB = sb.createMelodyDictationExercise({ level: 2, keySignatureId: "G", notationKeyMode: "G", meterKey: "3/4", targetBars: tB });

    // Vor Abgabe sind SVG und Beschreibung unabhängig von der Lösung
    const svgA = sb.buildMelodyDictationSVG(exA);
    const svgB = sb.buildMelodyDictationSVG(exB);
    assert.equal(svgA, svgB);
    assert.doesNotMatch(svgA, /NaN|undefined|role="button"|tabindex=/);
    assert.match(svgA, /dir="ltr"/);

    st.currentExercise = exA;
    sb.renderUI();

    // Takt 1 eingeben: Halbe auf Step 0, dann Viertel auf Step 0 -> per nudge hoch auf Step 1, Vorzeichen testen + Undo
    assert.equal(sb.selectMelodyDictationValue(exA, "half"), true);
    assert.equal(sb.appendMelodyDictationNote(exA, 0), true);
    assert.equal(sb.selectMelodyDictationValue(exA, "quarter"), true);
    assert.equal(sb.appendMelodyDictationNote(exA, 0), true);
    assert.equal(sb.nudgeMelodyDictationPitch(exA, 1), true);
    assert.equal(exA.draftBars[0][1].staffStep, 1);
    assert.equal(sb.toggleMelodyDictationAccidental(exA, "nat"), true);
    assert.equal(exA.draftBars[0][1].sign, "nat");
    assert.equal(sb.undoMelodyDictation(exA), true);
    assert.equal(exA.draftBars[0][1].sign, 0);

    // Überfüllungsschutz in Takt 1
    assert.equal(sb.appendMelodyDictationRest(exA), false);
    assert.ok(exA.inputNotice.length > 0);

    // Taktwechsel zu Takt 2 erhält Takt 1
    const b1Snap = JSON.stringify(exA.draftBars[0]);
    sb.selectMelodyDictationBar(exA, 1);
    sb.selectMelodyDictationValue(exA, "half");
    sb.toggleMelodyDictationDot(exA);
    assert.equal(exA.dottedMode, true);
    assert.equal(sb.appendMelodyDictationNote(exA, 2), true);
    assert.equal(exA.dottedMode, false);
    assert.equal(sb.getRhythmBarTotalTicks(exA.draftBars[1]), 36);
    assert.equal(JSON.stringify(exA.draftBars[0]), b1Snap);

    // Löschen & Undo
    assert.equal(sb.deleteLastMelodyDictationEvent(exA), true);
    assert.equal(exA.draftBars[1].length, 0);
    assert.equal(sb.undoMelodyDictation(exA), true);
    assert.equal(exA.draftBars[1].length, 1);

    // Prüfen -> Treffer (zählt unter G-Dur -> easy!)
    const ok = sb.finishMelodyDictation(exA, false);
    assert.equal(ok.status, "correct");
    assert.equal(sb.getPracticeNodeStats(mode + ":2:easy").solved, 1);
    assert.equal(sb.getPracticeNodeStats(mode + ":2:easy").recentFirstTry, 1);
  });

  t.test("Freies Melodiediktat: Moll-Labels, Hausaufgaben, Tutorial, Überspringen & Übe-Mix", ctx => {
    const st = setup(ctx, 5, "G");
    const clock = ctx.useFakeTimers();
    sb.switchView = v => { st.currentView = v; };
    sb.openDailyRoundSummary = () => {};

    // Moll-Label auf Stufe 5 in Status, Profil & Hausaufgaben
    assert.ok(st.getModeSummaryText(true).includes("e-Moll (1♯)"));
    assert.ok(sb.formatMixSubtitle({ mode, level: 5, notationKeyMode: "G" }).includes("e-Moll (1♯)"));
    assert.ok(sb.formatHomeworkSummaryChips({ mode, level: 5, notationKeyMode: "G" }).join(" | ").includes("e-Moll (1♯)"));

    // Hausaufgaben-Roundtrip
    const hw = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise()));
    assert.equal(hw.mode, mode);
    assert.equal(hw.level, 5);
    assert.equal(hw.notationKeyMode, "G");
    sb.applyFullExerciseConfigToState(hw);
    assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":5:easy");

    // Tutorial-Rezept prüfen
    const ex = st.currentExercise;
    const recipe = sb.getTutorialRecipe(sb.getTutorialGroupId(ex));
    assert.ok(recipe);
    const demo = recipe.buildCuratedExample(ex);
    assert.equal(demo.isTutorialDemo, true);
    assert.match(recipe.lens.ideaSvg(), /melody-dict-svg/);

    // Überspringen bringt keinen Erfolg
    sb.skipNotationNote();
    assert.equal(ex.entryResult, "skip");
    assert.ok(!sb.getPracticeNodeStats(mode + ":5:easy")?.solved);

    // Übe-Mix zählt ganze Phrasen über handlePracticeMixNotationAdvance
    const mix = sb.sanitizeMixEntry({
      id: "mel_dict_mix",
      title: "Test",
      steps: [{ mode, level: 1, notationKeyMode: "none", limitType: "tasks", limitValue: 2 }]
    });
    assert.ok(sb.startPracticeMix(mix, "space"));
    sb.generateExercise();
    const m1 = st.currentExercise;
    m1.draftBars = sb.cloneMelodyDictBars(m1.targetBars);
    sb.finishMelodyDictation(m1, false);
    sb.advanceMelodyDictation(m1);
    assert.equal(st.practiceMix.done, 1);
    assert.equal(st.practiceMix.solved, 1);
    sb.skipNotationNote();
    sb.advanceMelodyDictation(st.currentExercise);
    clock.advance(10);
    assert.equal(st.practiceMix, null);
  });

  t.test("Freies Melodiediktat: Die Klaviatur der vorigen Notenübung bleibt nicht stehen, auch nicht mit MIDI-Keyboard", ctx => {
    const st = setup(ctx);
    const dom = ctx.dom();
    const keyboard = dom.el("solfegeKeyboardWrap").classList;
    const midiBar = dom.el("notationMidiBar").classList;
    st.notationMidiKbExpanded = true;
    // renderUI blendet die Klaviatur aus oder ein, danach gleicht diese Funktion sie mit dem MIDI-Gerät ab
    const syncAfterRender = (level, name) => {
      st.setNotationLevel(name, level, "none");
      sb.generateExercise();
      keyboard.toggle("hidden", !sb.usesNotationKeyboard(st.currentExercise));
      sb.syncNotationMidiKeyboardVisibility(st.currentExercise);
      return [keyboard.contains("hidden"), midiBar.contains("hidden")];
    };
    for (const connected of [false, true]) {
      sb.isMidiConnected = () => connected;
      assert.deepEqual(syncAfterRender(5, "notation-grand"), [false, !connected], "Doppelsystem wird auf der Klaviatur beantwortet");
      assert.deepEqual(syncAfterRender(6, mode), [true, true], "das Diktat hat keine Klaviatur");
      assert.deepEqual(syncAfterRender(3, "notation-chords"), [true, true], "Akkorde lesen hat Kacheln");
    }
  });

  t.test("Freies Melodiediktat: planRhythmBars-Wiedergabe, gebundene Töne, Einzeltakt, Tonika & Audio-Abbruch", async ctx => {
    const st = setup(ctx, 3, "none");
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    const targetBars = [
      // Takt 1: C4(q) + D4(e~) + D4(e) + E4(h) -> 3 klingende Töne (D4 gebunden!)
      [makeNote("quarter", -2, { accidental: 0 }), makeNote("eighth", -1, { tiedToNext: true, accidental: 0 }), makeNote("eighth", -1, { accidental: 0 }), makeNote("half", 0, { accidental: 0 })],
      // Takt 2: C4(h) + Pause(h) -> 1 klingender Ton
      [makeNote("half", -2, { accidental: 0 }), makeRest("half")]
    ];
    const ex = sb.createMelodyDictationExercise({ level: 3, keySignatureId: "none", meterKey: "4/4", targetBars });
    st.currentExercise = ex;
    sb.renderUI();

    // 1. Gesamtwiedergabe: vorab die Tonika, dann genau 4 klingende Töne (C4, D4, E4, C4), kein zweiter Anschlag auf gebundener D4
    await sb.playSequence();
    clock.advance(20000);
    const [tonic, ...melody] = spy.calls.filter(c => c.name === "playStep");
    assert.deepEqual([[...tonic.args[0]], tonic.args[2], tonic.args[3]], [["C4", "E4", "G4"], "C3", "cadence"]);
    assert.deepEqual(melody.map(c => c.args[0][0]), ["C4", "D4", "E4", "C4"]);
    assert.equal(st.isPlaying, false);

    // 2. Diktiermodus (gesamt – Takt für Takt – gesamt): 4 × 3 = 12 Töne
    spy.reset();
    st.settings.rhythmDictationGuided = true;
    await sb.playSequence();
    clock.advance(60000);
    assert.equal(spy.count("playStep"), 12);
    assert.equal(st.isPlaying, false);

    // 3. Einzeltakt wiederholen (Takt 2 -> genau 1 Ton: C4)
    spy.reset();
    st.settings.rhythmDictationGuided = false;
    sb.playMelodyDictationSingleBar(1);
    clock.advance(10000);
    assert.deepEqual(spy.calls.filter(c => c.name === "playStep").map(c => c.args[0][0]), ["C4"]);
    assert.equal(st.isPlaying, false);

    // 4. Tonika-Referenz: derselbe Akkord wie vor dem ersten Abspielen
    spy.reset();
    sb.playMelodyDictationTonic();
    const [reference, ...rest] = spy.calls.filter(c => c.name === "playStep");
    assert.deepEqual([[...reference.args[0]], reference.args[2]], [[...tonic.args[0]], tonic.args[2]]);
    assert.equal(rest.length, 0);

    // 5. Sauberer Abbruch bei stopPlayback, stopAllAudioSessionsForBackground und Tonartwechsel
    st.setNotationLevel(mode, 3, "easy");
    st.currentExercise = sb.createMelodyDictationExercise({ level: 3, notationKeyMode: "easy" });
    sb.renderUI();
    for (const cancel of [sb.stopPlayback, sb.stopAllAudioSessionsForBackground, sb.rotateNotationExerciseKeyNow]) {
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

  t.test("Freies Melodiediktat: Tonika nur vor dem ersten Abspielen der Stufen 1–5, Stopp, Einzeltakt, Markierung und Bühne", async ctx => {
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    const steps = () => spy.calls.filter(c => c.name === "playStep");
    const stage = () => ["stageSubtext", "stageMainText", "stageFunctionText"].map(id => sb.document.getElementById(id).textContent);
    const tonicLit = () => sb.document.getElementById("tonicRefBtn").classList.contains("btn-active");
    const play = async () => { spy.reset(); await sb.playSequence(); };

    for (let level = 1; level <= 6; level++) {
      for (const sig of ["none", "G", "Bb"]) {
        const label = `Stufe ${level} (${sig})`;
        const st = setup(ctx, level, "none");
        st.activeBpm = 90;
        st.settings.rhythmDictationGuided = false;
        const ex = sb.createMelodyDictationExercise({ level, keySignatureId: sig });
        st.currentExercise = ex;
        sb.resetCentralStage();
        sb.updatePlayButtonUI(false);
        // Die Bühne verweist auf den Knopf, er spielt eine Melodie und keinen einzelnen Ton
        assert.match(sb.document.getElementById("playBtn").innerHTML, />Abspielen</, label);
        // Ein über den Taktstrich gebundener Ton (Stufe 5) klingt durch und zählt als ein Anschlag
        const notes = sb.melodyBarsToSoundSpans(
          sb.resolveMelodyDictationBars(ex.keySignatureId, ex.targetBars, { clefId: "treble", draftMode: false }), ex.barTicks
        ).spans.length;
        const chordCount = () => steps().filter(c => c.args[3] === "cadence").length;

        // Stufe 6 behält ihre Kadenz bei jedem Abspielen
        if (level === 6) {
          for (let round = 0; round < 2; round++) {
            await play();
            clock.advance(40000);
            assert.deepEqual([chordCount(), steps().length], [4, 4 + notes], label);
          }
          continue;
        }

        assert.match(stage()[2], /^Abspielen: erst die Tonika/, label);
        // Ein einzelner Takt braucht keine Tonika und zählt nicht als erstes Abspielen
        spy.reset();
        sb.playMelodyDictationSingleBar(0);
        clock.advance(20000);
        assert.deepEqual([chordCount(), ex.hasPlayedFull], [0, false], label);

        // Stopp während der Tonika: Ruhe, beim nächsten Mal wieder mit Tonika
        await play();
        assert.deepEqual([stage()[0], stage()[1], tonicLit()], ["Tonika", ex.keyName, true], label);
        clock.advance(900);
        sb.stopPlayback();
        clock.advance(20000);
        assert.deepEqual([steps().length, ex.hasPlayedFull, ex.playingTonic, tonicLit()], [1, false, false, false], label);
        assert.match(stage()[2], /^Abspielen: erst/, label);

        // Erstes Abspielen: Grundakkord der Tonart, dann Vorzähler und Melodie
        await play();
        clock.advance(1900);
        assert.deepEqual([steps().length, spy.count("playRhythmSequence"), ex.playingBar], [1, 1, null], label);
        const [tonic] = steps();
        const root = sb.noteToMidi(tonic.args[2]) % 12;
        assert.equal(root, ex.rootMidi % 12, label);
        assert.deepEqual([...tonic.args[0]].map(n => (sb.noteToMidi(n) - root + 120) % 12), [0, level === 5 ? 3 : 4, 7], label);
        const pulses = spy.calls.find(c => c.name === "playRhythmSequence");
        assert.ok(Math.abs(pulses.args[1] - tonic.args[4].atTime - 2) < 1e-6, `${label}: Der Vorzähler beginnt nach der Tonika`);
        clock.advance(200);
        assert.deepEqual([stage()[1], tonicLit(), ex.hasPlayedFull], [`1 / ${ex.beatsPerBar}`, false, true], label);
        clock.advance(ex.beatsPerBar * 60000 / 90);
        assert.equal(ex.playingBar, 0, label);

        // Stopp in der Melodie löscht die Markierung, danach klingt nur noch die Melodie
        sb.stopPlayback();
        assert.equal(ex.playingBar, null, label);
        assert.doesNotMatch(stage()[2], /^Abspielen: erst/, label);
        await play();
        clock.advance(40000);
        assert.deepEqual([chordCount(), steps().length], [0, notes], label);
      }
    }
  });

  t.test("Freies Melodiediktat: Erst die Tonika, dann klingt ein Ton über den Taktstrich durch, jeder Takt beginnt leicht betont", async ctx => {
    const st = setup(ctx, 3, "none");
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    // E4 (halb), G4, F4 | gebundenes F4, E4, D4 (halb)
    const targetBars = [
      [makeNote("half", 0, { accidental: 0 }), makeNote("quarter", 2, { accidental: 0 }), makeNote("quarter", 1, { accidental: 0, tiedToNext: true })],
      [makeNote("quarter", 1, { accidental: 0 }), makeNote("quarter", 0, { accidental: 0 }), makeNote("half", -1, { accidental: 0 })]
    ];
    st.currentExercise = sb.createMelodyDictationExercise({ level: 3, keySignatureId: "none", meterKey: "4/4", targetBars });
    sb.renderUI();
    const beatSec = 60 / (st.activeBpm || 90);
    const lead = getLex("DICTATION_TONIC_LEAD_SEC");
    const play = async () => {
      spy.reset();
      await sb.playSequence();
      clock.advance(20000);
      const steps = spy.calls.filter(c => c.name === "playStep");
      const start = steps[0].args[4].atTime;
      return steps.map(({ args: [notes, sec, , , { atTime, velocity }] }) => [notes.length > 1 ? "Tonika" : notes[0], atTime - start, sec / 0.94, velocity]);
    };
    const near = (actual, expected, label) => assert.ok(Math.abs(actual - expected) < 0.002, `${label}: ${actual} statt ${expected}`);
    // Ton, Beginn und Länge in Schlägen, Betonung. F4 reicht über den Taktstrich, in Takt 2 ist deshalb erst E4 ein neuer Anschlag
    const melody = [["E4", 0, 2, 0.94], ["G4", 2, 1, 0.84], ["F4", 3, 2, 0.84], ["E4", 5, 1, 0.94], ["D4", 6, 2, 0.84]];
    // Vor dem ersten Takt zählt immer ein Takt ein, beim ersten Abspielen klingt davor die Tonika
    for (const [round, intro] of [["erstes Abspielen", lead + 4 * beatSec], ["Wiederholung", 0]]) {
      const steps = await play();
      if (intro) assert.equal(steps.shift()[0], "Tonika", round);
      assert.deepEqual(steps.map(s => [s[0], s[3]]), melody.map(m => [m[0], m[3]]), round);
      steps.forEach(([note, at, sec], i) => {
        near(at, intro + melody[i][1] * beatSec, `${round}, ${note} beginnt`);
        near(sec, melody[i][2] * beatSec, `${round}, ${note} klingt`);
      });
    }
  });

  t.test("Freies Melodiediktat Stufe 6 (C1d-3): Ambitus > 1 Oktave, alle Tonarten in Dur & harmonisch Moll, Kadenz & Standard-Pool", ctx => {
    const st = setup(ctx, 6, "none");
    const defaultPool = new Set(getLex("MELODY_DICT_SELF_KEY_POOL"));
    const seenDefaultSigs = new Set();
    const seenTonalities = new Set();
    for (let i = 0; i < 40; i++) {
      sb.generateExercise();
      const ex = st.currentExercise;
      assert.equal(ex.level, 6);
      assert.equal(ex.meterKey, "4/4");
      assert.equal(ex.targetBars.length, 4);
      assert.equal(ex.selfKeySignature, true);
      assert.equal(ex.draftKeySignatureId, "none");
      assert.equal(ex.hasIntroCadence, true);
      assert.equal(ex.cadenceBars.length, 4);
      assert.ok(defaultPool.has(ex.keySignatureId), `Unerwartete Standard-Tonart ${ex.keySignatureId}`);
      seenDefaultSigs.add(ex.keySignatureId);
      seenTonalities.add(ex.tonality);
      const expectedKeys = ex.tonality === "minor" ? ["i", "iv", "V", "i"] : ["I", "IV", "V", "I"];
      assert.deepEqual(Array.from(ex.cadenceBars, c => c.key), expectedKeys);
    }
    assert.ok(seenDefaultSigs.size >= 4, "Standard-Pool 0–3 Vorzeichen rotiert über mehrere Tonarten");
    assert.ok(seenTonalities.has("major") && seenTonalities.has("minor"), "Stufe 6 mischt Dur und harmonisch Moll");

    // Alle 13 Tonarten × Dur & harmonisch Moll: Ambitus > 1 Oktave, staffStep im sichtbaren Bereich [-3..10], Leitton in Moll
    for (const sig of Object.keys(getLex("NOTATION_KEY_SIGNATURES"))) {
      for (const minor of [false, true]) {
        const ex = sb.createMelodyDictationExercise({ level: 6, keySignatureId: sig, notationKeyMode: "all", minor });
        const resolved = sb.resolveMelodyDictationBars(sig, ex.targetBars, { clefId: "treble", draftMode: false });
        const notes = resolved.flat().filter(ev => ev.kind === "note" && ev.note);
        assert.ok(notes.length >= 8);
        const midis = notes.map(ev => ev.note.midi);
        const steps = notes.map(ev => ev.note.staffStep);
        const ambitus = Math.max(...midis) - Math.min(...midis);
        assert.ok(ambitus > 12, `Ambitus in ${sig} (${minor ? "Moll" : "Dur"}) zu klein: ${ambitus}`);
        assert.ok(Math.min(...steps) >= -3 && Math.max(...steps) <= 10, `staffStep außerhalb [-3..10] in ${sig} (${minor ? "Moll" : "Dur"}): ${Math.min(...steps)}..${Math.max(...steps)}`);
        if (minor) {
          const tonicPc = ((sb.notationKeyTonic(sig, true).midi % 12) + 12) % 12;
          const leadingPc = (tonicPc + 11) % 12;
          assert.ok(midis.some(m => ((m % 12) + 12) % 12 === leadingPc), `Erhöhter Leitton fehlt in ${sig} Moll`);
        }
      }
    }
  });

  t.test("Freies Melodiediktat Stufe 6 (C1d-3): Generalvorzeichen-Bewertung, Entwurfs-Auflösung, Undo & Spoilerfreiheit", ctx => {
    const st = setup(ctx, 6, "none");
    // Feste Aufgabe in G-Dur (1♯): Takt 1 mit F#4 (staffStep 1, ohne explizites Zeichen bei 1♯)
    const targetBars = [
      [makeNote("half", 2, { accidental: 0 }), makeNote("half", 1, { accidental: 1 })], // G4, F#4
      [makeNote("half", 2, { accidental: 0 }), makeNote("half", 4, { accidental: 0 })], // G4, B4
      [makeNote("half", 6, { accidental: 0 }), makeNote("half", 4, { accidental: 0 })], // D5, B4
      [makeNote("half", 2, { accidental: 0 }), makeNote("half", 2, { accidental: 0 })]  // G4, G4
    ];
    const ex = sb.createMelodyDictationExercise({ level: 6, keySignatureId: "G", notationKeyMode: "none", minor: false, targetBars });
    st.currentExercise = ex;
    sb.renderInlineNotationKeyPopover();

    // Spoilerfreiheit vor Auflösung: SVG & Beschreibung zeigen 0 Vorzeichen (Entwurf), nicht 1♯; Popover zeigt keine Einzeltonart-Badges
    const svgBefore = sb.buildMelodyDictationSVG(ex);
    assert.ok(!svgBefore.includes("notation-keysig-layer"), "Vor Auflösung keine Ziel-Vorzeichen im SVG");
    assert.ok(svgBefore.includes("notation-keysig-placeholder"), "Platzhalter sichtbar bei 0 Vorzeichen");
    const descBefore = sb.melodyDictationDescription(ex);
    assert.ok(descBefore.includes("Keine Vorzeichen") || descBefore.includes("No key signature"));
    assert.ok(!descBefore.includes("1 Kreuz") && !descBefore.includes("1 sharp"));
    const pop = sb.document.getElementById("inlineNotationKeyPopover");
    assert.ok(pop && pop.innerHTML.includes("0–3"), "Inline-Popover zeigt Standard-Pool 0–3 in Stufe 6");
    assert.ok(!pop.innerHTML.includes("notation-key-pop-grid"), "Inline-Popover blendet Einzeltonart-Spoiler in Stufe 6 aus");

    // Noten exakt wie Musterlösung (F auf Step 1 ohne #), aber noch 0 Generalvorzeichen -> missing + Takt 1 falsch (F statt Fis!)
    ex.draftBars = sb.cloneMelodyDictBars(targetBars);
    let res = sb.evaluateMelodyDictation("G", targetBars, ex.draftBars, 48, "treble", {
      requireKeySignature: true,
      draftKeySignatureId: "none"
    });
    assert.equal(res.status, "wrong");
    assert.equal(res.keySigOk, false);
    assert.equal(res.keySigDetail, "missing");
    assert.deepEqual(Array.from(res.wrongBars), [0]);

    // Manuelles # auf F4 statt Generalvorzeichen -> Takt 1 klingt richtig, aber keySigOk bleibt false!
    const manualBars = sb.cloneMelodyDictBars(targetBars);
    manualBars[0][1].sign = 1;
    res = sb.evaluateMelodyDictation("G", targetBars, manualBars, 48, "treble", {
      requireKeySignature: true,
      draftKeySignatureId: "none"
    });
    assert.equal(res.status, "wrong");
    assert.equal(res.keySigOk, false);
    assert.equal(res.keySigDetail, "missing");
    assert.deepEqual(Array.from(res.wrongBars), []);

    // Falsche Vorzeichenart (1♭ statt 1♯) -> wrong-type
    res = sb.evaluateMelodyDictation("G", targetBars, ex.draftBars, 48, "treble", {
      requireKeySignature: true,
      draftKeySignatureId: "F"
    });
    assert.equal(res.keySigOk, false);
    assert.equal(res.keySigDetail, "wrong-type");

    // Falsche Anzahl (2♯ statt 1♯) -> wrong-count
    res = sb.evaluateMelodyDictation("G", targetBars, ex.draftBars, 48, "treble", {
      requireKeySignature: true,
      draftKeySignatureId: "D"
    });
    assert.equal(res.keySigOk, false);
    assert.equal(res.keySigDetail, "wrong-count");

    // Unerwartete Vorzeichen bei C-Dur -> unexpected
    res = sb.evaluateMelodyDictation("none", [targetBars[3]], [targetBars[3]], 48, "treble", {
      requireKeySignature: true,
      draftKeySignatureId: "G"
    });
    assert.equal(res.keySigOk, false);
    assert.equal(res.keySigDetail, "unexpected");

    // Stepper & Undo testen: +1 (G / 1♯) -> +1 (D / 2♯) -> Undo (G / 1♯) -> Reset (none) -> Undo (G / 1♯)
    assert.equal(sb.adjustMelodyDictationKeySig(ex, 1), true);
    assert.equal(ex.draftKeySignatureId, "G");
    assert.equal(sb.adjustMelodyDictationKeySig(ex, 1), true);
    assert.equal(ex.draftKeySignatureId, "D");
    assert.equal(sb.undoMelodyDictation(ex), true);
    assert.equal(ex.draftKeySignatureId, "G");
    assert.equal(sb.resetMelodyDictationKeySig(ex), true);
    assert.equal(ex.draftKeySignatureId, "none");
    assert.equal(sb.undoMelodyDictation(ex), true);
    assert.equal(ex.draftKeySignatureId, "G");

    // Mit gesetztem 1♯ löst finishMelodyDictation korrekt auf und zählt genau einmal unter notation-melody-dictation:6
    const finalRes = sb.finishMelodyDictation(ex, false);
    assert.equal(finalRes.status, "correct");
    assert.equal(ex.entryResult, "correct");
    assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":6");
    assert.equal(sb.getPracticeNodeStats(mode + ":6")?.solved, 1);
  });

  t.test("Freies Melodiediktat Stufe 6 (C1d-3): Einleitende Kadenz, Kadenz-Referenz, Einzeltakt ohne Kadenz & Abbruch", async ctx => {
    const st = setup(ctx, 6, "none");
    const clock = ctx.useFakeTimers();
    const spy = installAudioSpy(getLex("audioEngine"));
    const targetBars = [
      [makeNote("half", 0, { accidental: 0 }), makeNote("half", 2, { accidental: 0 })],
      [makeNote("half", 4, { accidental: 0 }), makeNote("half", 2, { accidental: 0 })]
    ];
    const ex = sb.createMelodyDictationExercise({ level: 6, keySignatureId: "none", notationKeyMode: "none", minor: false, targetBars });
    st.currentExercise = ex;

    // 1. Kadenz-Flag & Referenz-Wiedergabe spielt genau 4 Kadenz-Akkorde
    assert.equal(ex.hasIntroCadence, true);
    spy.reset();
    sb.playMelodyDictationCadenceOnly();
    clock.advance(10000);
    const cadenceOnlyCalls = spy.calls.filter(c => c.name === "playStep");
    assert.equal(cadenceOnlyCalls.length, 4);
    assert.ok(cadenceOnlyCalls.every(c => c.args[3] === "cadence"));
    assert.equal(st.isPlaying, false);

    // 2. Gesamtwiedergabe spielt zuerst 4 Kadenz-Akkorde, danach die 4 Melodietöne
    spy.reset();
    await sb.playSequence();
    clock.advance(25000);
    const fullCalls = spy.calls.filter(c => c.name === "playStep");
    assert.equal(fullCalls.filter(c => c.args[3] === "cadence").length, 4);
    assert.equal(fullCalls.filter(c => c.args[3] === "melody-note").length, 4);
    assert.equal(fullCalls[0].args[3], "cadence");
    assert.equal(fullCalls[3].args[3], "cadence");
    assert.equal(fullCalls[4].args[3], "melody-note");
    assert.equal(st.isPlaying, false);

    // 3. Einzeltakt-Wiedergabe spielt KEINE Kadenz vorab (nur 2 Töne aus Takt 2)
    spy.reset();
    sb.playMelodyDictationSingleBar(1);
    clock.advance(10000);
    const singleCalls = spy.calls.filter(c => c.name === "playStep");
    assert.equal(singleCalls.filter(c => c.args[3] === "cadence").length, 0);
    assert.equal(singleCalls.filter(c => c.args[3] === "melody-note").length, 2);

    // 4. Abbruch mitten in der Kadenz stoppt alle folgenden Kadenz- und Melodietöne sauber
    spy.reset();
    await sb.playSequence();
    clock.advance(150);
    const beforeStop = spy.count("playStep");
    sb.stopPlayback();
    clock.advance(25000);
    assert.equal(spy.count("playStep"), beforeStop);
    assert.equal(st.isPlaying, false);
  });

  t.test("Freies Melodiediktat: Plus-Button ganz links, aktive Note markiert & frühere Noten per Auswahl bearbeitbar", ctx => {
    const st = setup(ctx, 1, "none");
    const ex = st.currentExercise;

    // 1. Plus-Button steht ganz links in der Notenwert-Reihe (vor Halbe/Viertel/Achtel)
    const btnGrid = sb.document.getElementById("degreeButtonsGrid");
    sb.renderMelodyDictationControls({ ex, btnGrid });
    const valRow = btnGrid.children.find(el => String(el.className || "").includes("melody-dict-values"));
    assert.ok(valRow && valRow.children.length === 7, "Wert-Reihe hat 7 Tasten");
    assert.equal(valRow.children[0].dataset.melodyVal, "add-note");
    assert.equal(valRow.children[1].dataset.melodyVal, "half");

    // 2. Drei Noten in Takt 1 und eine Note in Takt 2 eingeben
    assert.equal(sb.selectMelodyDictationValue(ex, "quarter"), true);
    assert.equal(sb.appendMelodyDictationNote(ex, 0), true);
    assert.equal(sb.appendMelodyDictationNote(ex, 2), true);
    assert.equal(sb.appendMelodyDictationNote(ex, 4), true);
    assert.equal(ex.selectedEventIndex, 2);

    // SVG markiert standardmäßig die letzte gesetzte Note (Index 2) mit Fokus-Kapsel
    const svgAfterAppend = sb.buildMelodyDictationSVG(ex);
    assert.match(svgAfterAppend, /class="melody-dict-event is-selected" data-melody-bar="0" data-melody-event="2"/);
    assert.ok(svgAfterAppend.includes("melody-dict-event-focus"));
    assert.ok(svgAfterAppend.includes("melody-dict-event-hit"));

    // 3. Frühere Note (Index 0) auswählen und gezielt per ↑, ♯, Haltebogen bearbeiten
    assert.equal(sb.selectMelodyDictationEvent(ex, 0, 0), true);
    assert.equal(ex.selectedEventIndex, 0);
    assert.equal(ex.cursorStep, 0);
    const svgSelected0 = sb.buildMelodyDictationSVG(ex);
    assert.match(svgSelected0, /class="melody-dict-event is-selected" data-melody-bar="0" data-melody-event="0"/);
    assert.doesNotMatch(svgSelected0, /class="melody-dict-event is-selected" data-melody-bar="0" data-melody-event="2"/);

    assert.equal(sb.nudgeMelodyDictationPitch(ex, 1), true);
    assert.equal(ex.draftBars[0][0].staffStep, 1);
    assert.equal(ex.draftBars[0][1].staffStep, 2);
    assert.equal(ex.draftBars[0][2].staffStep, 4);

    assert.equal(sb.toggleMelodyDictationAccidental(ex, 1), true);
    assert.equal(ex.draftBars[0][0].sign, 1);
    assert.equal(ex.draftBars[0][2].sign, 0);

    assert.equal(sb.toggleMelodyDictationTie(ex), true);
    assert.equal(ex.draftBars[0][0].tiedToNext, true);

    // 4. Löschen entfernt die ausgewählte Note (Index 0) und Undo stellt Note + Auswahl wieder her
    assert.equal(sb.deleteLastMelodyDictationEvent(ex), true);
    assert.equal(ex.draftBars[0].length, 2);
    assert.equal(ex.draftBars[0][0].staffStep, 2);
    assert.equal(ex.selectedEventIndex, 0);

    assert.equal(sb.undoMelodyDictation(ex), true);
    assert.equal(ex.draftBars[0].length, 3);
    assert.equal(ex.draftBars[0][0].staffStep, 1);
    assert.equal(ex.draftBars[0][0].sign, 1);
    assert.equal(ex.selectedEventIndex, 0);

    // 5. Auswahl einer Note in einem anderen Takt wechselt Takt und Auswahl gemeinsam
    assert.equal(sb.selectMelodyDictationBar(ex, 1), true);
    assert.equal(sb.appendMelodyDictationNote(ex, 6), true);
    assert.equal(ex.activeBar, 1);
    assert.equal(ex.selectedEventIndex, 0);
    assert.equal(sb.selectMelodyDictationEvent(ex, 0, 1), true);
    assert.equal(ex.activeBar, 0);
    assert.equal(ex.selectedEventIndex, 1);

    // 6. Nach Auflösung keine aktive Auswahlmarkierung mehr im SVG
    ex.entryResult = "correct";
    const svgResolved = sb.buildMelodyDictationSVG(ex);
    assert.ok(!svgResolved.includes("melody-dict-event-focus"));
    assert.ok(!svgResolved.includes("melody-dict-event-hit"));
  });

  t.test("Taktübergreifende Haltebögen: Taktvorzeichen-Regel über Taktstrich, Bewertung & SVG", (ctx) => {
    ctx.resetAppState();
    // C-Dur (keine Generalvorzeichen): Takt 0 endet auf F#4 (staffStep=1, accidental=1, tiedToNext=true)
    // Takt 1 beginnt auf demselben staffStep=1 (erbt F#4 ohne neues Zeichen), danach neues F4 (staffStep=1, accidental=0)
    const targetBars = [
      [
        makeNote("half", 0, { accidental: 0 }),
        makeNote("quarter", 2, { accidental: 0 }),
        makeNote("quarter", 1, { accidental: 1, tiedToNext: true })
      ],
      [
        makeNote("quarter", 1, { accidental: 1 }),
        makeNote("quarter", 1, { accidental: 0 }),
        makeNote("half", 0, { accidental: 0 })
      ]
    ];

    // 1. Zielauflösung: F#4 im Folgetakt braucht kein neues Vorzeichen; nachfolgendes ungebundenes F4 bleibt F (♮ nicht nötig)
    const resolvedTarget = sb.resolveMelodyDictationBars("none", targetBars, { clefId: "treble", draftMode: false });
    assert.equal(resolvedTarget[0][2].note.midi, 66);
    assert.equal(resolvedTarget[0][2].note.shownAccidental, 1);
    assert.equal(resolvedTarget[1][0].note.midi, 66, "Angebundene Note erbt Fis aus Takt 1");
    assert.equal(resolvedTarget[1][0].note.shownAccidental, 0, "Angebundene Note zeigt kein erneutes Kreuz");
    assert.equal(resolvedTarget[1][0].tiedFromPrevBar, true);
    assert.equal(resolvedTarget[1][1].note.midi, 65, "Spätere ungebundene Note in Takt 2 folgt wieder Generalvorzeichnung");
    assert.equal(resolvedTarget[1][1].note.shownAccidental, 0);

    // 2. Spannen über beide Takte: 36..60 (F#4 gehalten über den Taktstrich)
    const spans = sb.melodyBarsToSoundSpans(resolvedTarget, 48).spans;
    assert.deepEqual(Array.from(spans, s => [s.start, s.end, s.midi]), [
      [0, 24, 64], [24, 36, 67], [36, 60, 66], [60, 72, 65], [72, 96, 64]
    ]);

    // 3. Entwurf ohne wiederholtes Kreuz am Taktanfang von Takt 2 → correct
    const draftOk = [
      [
        makeNote("half", 0),
        makeNote("quarter", 2),
        makeNote("quarter", 1, { sign: 1, tiedToNext: true })
      ],
      [
        makeNote("quarter", 1, { sign: 0 }),
        makeNote("quarter", 1, { sign: 0 }),
        makeNote("half", 0)
      ]
    ];
    assert.equal(sb.evaluateMelodyDictation("none", targetBars, draftOk, 48, "treble").status, "correct");

    // 4. Wiederholtes Kreuz an der gebundenen Note am Taktanfang → redundant (danach braucht F4 ein ♮, weil das Kreuz im Takt gesetzt wurde)
    const draftRedundant = [
      draftOk[0],
      [makeNote("quarter", 1, { sign: 1 }), makeNote("quarter", 1, { sign: "nat" }), makeNote("half", 0)]
    ];
    assert.equal(sb.evaluateMelodyDictation("none", targetBars, draftRedundant, 48, "treble").status, "redundant");

    // 5. Vergessener Bogen am Ende von Takt 0 (trotz richtigem Kreuz in Takt 1) → genau Takt 0 falsch
    const draftNoTie = [
      [makeNote("half", 0), makeNote("quarter", 2), makeNote("quarter", 1, { sign: 1, tiedToNext: false })],
      [makeNote("quarter", 1, { sign: 1 }), makeNote("quarter", 1, { sign: "nat" }), makeNote("half", 0)]
    ];
    const evalNoTie = sb.evaluateMelodyDictation("none", targetBars, draftNoTie, 48, "treble");
    assert.equal(evalNoTie.status, "wrong");
    assert.deepEqual([...evalNoTie.wrongBars], [0]);

    // 6. SVG zeichnet ausgehenden & hereinkommenden Bogen über den Taktstrich
    const ex = sb.createMelodyDictationExercise({ level: 3, keySignatureId: "none", meterKey: "4/4", targetBars });
    ex.entryResult = "correct";
    const svg = sb.buildMelodyDictationSVG(ex);
    assert.ok(svg.includes("is-cross-bar\""), "Ausgehender Melodie-Haltebogen fehlt");
    assert.ok(svg.includes("is-cross-bar-in"), "Hereinkommender Melodie-Haltebogen fehlt");
    // Beide Hälften treffen sich am Taktstrich im selben Punkt und laufen dort waagerecht: ein Bogen ohne Knick
    const out = svg.match(/is-cross-bar" d="M\S+ \S+ Q\S+ (\S+) (\S+) (\S+)"/).slice(1).map(Number);
    const inc = svg.match(/is-cross-bar-in" d="M(\S+) (\S+) Q\S+ (\S+) /).slice(1).map(Number);
    assert.ok(Math.abs(out[1] - inc[0]) < 2, `Lücke am Taktstrich: ${out[1]} / ${inc[0]}`);
    assert.deepEqual([out[0], inc[1], inc[2]], [out[2], out[2], out[2]]);
    assert.deepEqual(require("./lib/svg.js").checkMarkup(svg), []);
  });

  t.test("Taktübergreifende Haltebögen als Aufgabe: nur Stufe 5, gleicher Ton, Synkope, Vorzeichen & Musterlösung", { tier: "standard" }, (ctx) => {
    ctx.resetAppState();
    const crossTies = ex => ex.targetBars.slice(0, -1).filter(bar => bar[bar.length - 1].tiedToNext).length;
    const n = ctx.iterations({ fast: 60, standard: 300, deep: 2000 });
    for (const level of [1, 2, 3, 4, 6]) {
      for (let i = 0; i < 20; i++) {
        assert.equal(crossTies(sb.createMelodyDictationExercise({ level, keySignatureId: "none" })), 0, `Stufe ${level} ohne Bogen über den Taktstrich`);
      }
    }

    const sigs = Object.keys(getLex("NOTATION_KEY_SIGNATURES"));
    const tiedMeters = new Set();
    let tiedCount = 0;
    let tiedLeading = 0;
    for (let i = 0; i < n; i++) {
      const sig = sigs[i % sigs.length];
      const ex = sb.createMelodyDictationExercise({ level: 5, keySignatureId: sig });
      const count = crossTies(ex);
      assert.ok(count <= 1, "Höchstens ein Bogen über den Taktstrich je Aufgabe");
      assert.equal(ex.targetBars[3][ex.targetBars[3].length - 1].tiedToNext, false, "Der letzte Takt endet ohne offenen Bogen");
      assert.equal(ex.patternIds.some(id => id.endsWith("~")), count === 1, "Der Aufgabenschlüssel unterscheidet die gebundene Fassung");

      const resolved = sb.resolveMelodyDictationBars(sig, ex.targetBars, { clefId: "treble", draftMode: false });
      const spans = Array.from(sb.melodyBarsToSoundSpans(resolved, ex.barTicks).spans);
      assert.ok([0, 7].includes(((spans[spans.length - 1].midi - ex.rootMidi) % 12 + 12) % 12), "Die Melodie endet weiter auf Grundton oder Quinte");
      assert.equal(sb.evaluateMelodyDictation(sig, ex.targetBars, ex.targetBars, ex.barTicks, "treble").status, "correct");
      if (!count) continue;

      tiedCount++;
      tiedMeters.add(ex.meterKey);
      const b = ex.targetBars.slice(0, -1).findIndex(bar => bar[bar.length - 1].tiedToNext);
      const last = resolved[b][resolved[b].length - 1];
      const first = resolved[b + 1][0];
      assert.ok(last.ticks <= ex.ticksPerBeat, "Gebunden wird nur eine kurze Schlussnote");
      assert.equal(first.kind, "note");
      assert.equal(first.note.midi, last.note.midi);
      assert.equal(first.tiedFromPrevBar, true);
      assert.equal(first.sign, 0, "Die gebundene Note wiederholt das Vorzeichen nicht");
      const line = (b + 1) * ex.barTicks;
      assert.ok(spans.some(sp => sp.start < line && sp.end > line), "Der Ton klingt über den Taktstrich");
      if (last.sign) tiedLeading++;

      // Ohne den Bogen ist die Lösung falsch
      const noTie = sb.cloneMelodyDictBars(ex.targetBars);
      noTie[b][noTie[b].length - 1].tiedToNext = false;
      const res = sb.evaluateMelodyDictation(sig, ex.targetBars, noTie, ex.barTicks, "treble");
      assert.equal(res.status, "wrong");
      assert.ok(Array.from(res.wrongBars).includes(b));
    }
    assert.ok(tiedCount > n * 0.2 && tiedCount < n * 0.65, `Bogen über den Taktstrich gelegentlich, nicht immer: ${tiedCount} von ${n}`);
    assert.equal(tiedMeters.size, 3, "Alle drei Taktarten kommen mit Bogen vor");
    if (n >= 300) assert.ok(tiedLeading > 0, "Auch der erhöhte Leitton wird gelegentlich übergebunden");

    // Gebundener Leitton in a-Moll: Folgenote ohne Kreuz, ein neuer Anschlag im selben Takt braucht es wieder
    const bars = sb.buildMelodyDictationTargetBars("none", "4/4",
      [{ tokens: ["h", "q", "q~"] }, { tokens: ["q", "q", "h"] }], [0, 1, 6, 6, 7], true);
    assert.deepEqual(Array.from(bars.flat(), ev => ev.sign), [0, 0, 1, 0, 1, 0]);
  });

  t.test("Notenbild: vier Takte in einer oder zwei Zeilen, Notenlinien über der Taktfläche, größere Noten je Zeile", (ctx) => {
    ctx.resetAppState();
    const count = (svg, re) => (svg.match(re) || []).length;
    const { checkMarkup } = require("./lib/svg.js");
    for (const level of [1, 2, 3, 4, 5, 6]) {
      for (const sig of ["none", "Eb", "F#", "Gb"]) {
        const ex = sb.createMelodyDictationExercise({ level, keySignatureId: sig });
        const bars = ex.targetBars.length;
        ex.draftBars = sb.cloneMelodyDictBars(ex.targetBars);
        for (const systems of [1, 2]) {
          const layout = sb.getMelodyDictStaffLayout(ex, systems);
          const rows = systems === 2 && bars === 4 ? 2 : 1;
          assert.equal(layout.systems, rows, `Stufe ${level}: Zeilen`);
          assert.equal(layout.perSystem, bars / rows);
          layout.rows.forEach(row => {
            assert.ok(row.barW >= 132, `Stufe ${level} (${sig}): Takt zu schmal ${row.barW}`);
            assert.ok(Math.abs(row.headerW + row.barW * layout.perSystem + 10 - layout.width) < 1e-6, "Jede Zeile füllt die Breite");
          });
          ex.staffSystems = systems;
          const svg = sb.buildMelodyDictationSVG(ex);
          assert.deepEqual(checkMarkup(svg), []);
          assert.equal(count(svg, /<g class="melody-dict-bar/g), bars, "Alle Takte sind gezeichnet");
          assert.equal(count(svg, /class="melody-time-sig"/g), 1, "Taktart nur in der ersten Zeile");
          assert.equal(count(svg, /class="notation-staff-line"/g), 5 * (rows + bars));
          assert.match(svg, /melody-dict-bar-bg"[^>]*\/><line class="notation-staff-line"/, "Notenlinien liegen über der Taktfläche");
        }
      }
    }
    const ex = sb.createMelodyDictationExercise({ level: 5, keySignatureId: "none" });
    assert.ok(sb.getMelodyDictStaffLayout(ex, 2).width < 0.65 * sb.getMelodyDictStaffLayout(ex, 1).width, "Zwei Zeilen erlauben deutlich größere Noten");
  });
};
