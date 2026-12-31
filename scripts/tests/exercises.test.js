/**
 * Deterministische Logik-, Formatierungs- & SVG-Tests für js/exercises.js
 * (Suite exercise-ui).
 */
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("exercise-ui");

  t.test("Notenlesen: gehaltenes Enter löst keine weitere Klaviertaste aus", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const wrap = ctx.dom().el("solfegeKeyboardWrap");
    const create = sb.document.createElement;
    let press;
    sb.document.createElement = tag => {
      const el = create(tag);
      if (tag === "div") el.addEventListener = (name, fn) => { if (name === "keydown") press = fn; };
      return el;
    };
    sb.renderNotationKeyboard(wrap, {});
    let prevented = 0;
    const preventDefault = () => { prevented++; };
    press({ key: "Enter", repeat: false, preventDefault });
    press({ key: "Tab", repeat: true, preventDefault });
    assert.equal(prevented, 0);
    press({ key: "Enter", repeat: true, preventDefault });
    assert.equal(prevented, 1);
  });

  t.test("applyPianoKeyboardGeometry: gleiche weiße Breite, zentrierte schwarze Tasten & Randfälle", { tier: "fast" }, () => {
    const makeKey = () => {
      const classes = new Set();
      return {
        style: {},
        classList: {
          toggle(cls, force) {
            if (force) classes.add(cls);
            else classes.delete(cls);
          },
          contains(cls) { return classes.has(cls); }
        }
      };
    };

    const whiteKeys = Array.from({ length: 7 }, (_, i) => ({ midi: 60 + i }));
    const blackKeys = [
      { afterWhiteIdx: 0 }, // C#
      { afterWhiteIdx: 1 }, // D#
      { afterWhiteIdx: 3 }, // F#
      { afterWhiteIdx: 4 }, // G#
      { afterWhiteIdx: 5 }  // A#
    ];
    const whiteEls = whiteKeys.map(makeKey);
    const blackEls = blackKeys.map(makeKey);

    sb.applyPianoKeyboardGeometry(whiteEls, whiteKeys, blackEls, blackKeys);

    const expectedWhitePct = 100 / 7;
    const expectedBlackPct = expectedWhitePct * getLex("PIANO_BLACK_KEY_RATIO");
    whiteEls.forEach((el, idx) => {
      assert.equal(el.style.flex, "0 0 auto");
      assert.ok(Math.abs(parseFloat(el.style.width) - expectedWhitePct) < 1e-6);
      assert.equal(el.classList.contains("is-last-white"), idx === 6);
    });
    blackEls.forEach((el, idx) => {
      const expectedLeft = ((blackKeys[idx].afterWhiteIdx + 1) / 7) * 100;
      assert.ok(Math.abs(parseFloat(el.style.left) - expectedLeft) < 1e-6);
      assert.ok(Math.abs(parseFloat(el.style.width) - expectedBlackPct) < 1e-6);
    });

    // Leere Tastenlisten oder fehlende DOM-Referenzen werfen nicht
    sb.applyPianoKeyboardGeometry([], [], [], []);
    sb.applyPianoKeyboardGeometry([null], [{ midi: 60 }], [null], [{ afterWhiteIdx: 0 }]);
  });

  t.test("getSolvedMelodyLabel, getMelodyNotationKey & getKeyNoteName: Tonarten, Moll-Parallelen & Enharmonik", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const appState = getLex("state");
    appState.profile.notation = "de";

    // getSolvedMelodyLabel: bis 6 Töne Silbenkette, ab 7 Tönen kompaktes „✓“
    const mkSlots = (n) => Array.from({ length: n }, (_, i) => ({
      syllable: ["Do", "Re", "Mi", "Fa", "Sol", "La", "Ti"][i % 7]
    }));
    assert.equal(sb.getSolvedMelodyLabel([]), "");
    const fourLabel = sb.getSolvedMelodyLabel(mkSlots(4));
    assert.equal(fourLabel.split(" – ").length, 4);
    assert.equal(sb.getSolvedMelodyLabel(mkSlots(6)).split(" – ").length, 6);
    assert.equal(sb.getSolvedMelodyLabel(mkSlots(7)), "✓");

    // getMelodyNotationKey: Dur & Moll-Parallelen (inkl. Db→cis-Moll/E-Dur, Ab→gis-Moll/B-Dur, Default)
    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "C", tonality: "major" }) }, { keySig: "none", tonicLetter: "C" });
    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "G", tonality: "major" }) }, { keySig: "G", tonicLetter: "G" });
    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "Bb", tonality: "major" }) }, { keySig: "Bb", tonicLetter: "B" });
    assert.deepEqual({ ...sb.getMelodyNotationKey({ tonality: "major" }) }, { keySig: "none", tonicLetter: "C" });

    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "A", tonality: "minor" }) }, { keySig: "none", tonicLetter: "A" });
    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "C", tonality: "minor" }) }, { keySig: "Eb", tonicLetter: "C" });
    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "Db", tonality: "minor" }) }, { keySig: "E", tonicLetter: "C" });
    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "Ab", tonality: "minor" }) }, { keySig: "B", tonicLetter: "G" });
    assert.deepEqual({ ...sb.getMelodyNotationKey({ keyCode: "ZZ", tonality: "minor" }) }, { keySig: "none", tonicLetter: "A" });

    // getKeyNoteName: fachgerechte Stammton-Schreibweise in Moll (h-Moll Re = Cis; gis-Moll Leitton = Fisis)
    const bMinorRe = sb.getKeyNoteName({ keyCode: "B", tonality: "minor" }, 61, 1, false);
    assert.ok(/^Cis$|^C♯$/i.test(bMinorRe), `Re in h-Moll erwartet Cis/C♯, bekam ${bMinorRe}`);
    const bMinorReOct = sb.getKeyNoteName({ keyCode: "B", tonality: "minor" }, 61, 1, true);
    assert.ok(bMinorReOct.endsWith("4"), `Mit Oktave erwartet 4 am Ende, bekam ${bMinorReOct}`);
    const gSharpLeading = sb.getKeyNoteName({ keyCode: "Ab", tonality: "minor" }, 67, 6, false);
    assert.ok(/Fisis|F𝄪/i.test(gSharpLeading), `Leitton in gis-Moll erwartet Fisis/F𝄪, bekam ${gSharpLeading}`);
  });

  t.test("getMelodySlotView & buildMelodySlotRhythmHTML: Übungs-, Diktat- & Prüfungszustände", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const appState = getLex("state");

    const baseSlot = {
      key: "Mi",
      syllable: "Mi",
      midi: 64,
      playedMidi: 76, // +12 Oktavversatz
      rhythmKey: "quarter",
      restBeforeBeats: 1,
      solved: false,
      pitchSolved: false,
      rhythmSolved: false
    };

    // 1) Übung (Diktat): schrittweises Aufdecken von Tonhöhe & Notenwert
    const dictEx = { type: "melody", melodyStyle: "dictation", melodyStep: 0 };
    appState.melodyCompleted = false;
    appState.exam = null;

    const curView = sb.getMelodySlotView(dictEx, baseSlot, 0);
    assert.equal(curView.tone, "current");
    assert.equal(curView.midi, null);
    assert.equal(curView.rhythmKey, null);

    const pendView = sb.getMelodySlotView(dictEx, baseSlot, 1);
    assert.equal(pendView.tone, "pending");

    const pitchOnly = sb.getMelodySlotView(dictEx, { ...baseSlot, pitchSolved: true }, 0);
    assert.equal(pitchOnly.midi, 76);
    assert.equal(pitchOnly.rhythmKey, null);
    assert.equal(pitchOnly.tone, "current");

    const rhythmOnly = sb.getMelodySlotView(dictEx, { ...baseSlot, rhythmSolved: true }, 0);
    assert.equal(rhythmOnly.midi, null);
    assert.equal(rhythmOnly.rhythmKey, "quarter");

    const solvedView = sb.getMelodySlotView(dictEx, { ...baseSlot, solved: true }, 0);
    assert.equal(solvedView.tone, "solved");
    assert.equal(solvedView.midi, 76);
    assert.equal(solvedView.rhythmKey, "quarter");
    assert.ok(solvedView.label.length > 0);

    // 2) Prüfung: blind ("recorded" + Oktavversatz auf gewähltem Ton) vs. sofortiges Feedback ("solved" / "wrong")
    appState.exam = { active: true, feedbackMode: "blind" };
    const blindAnswered = sb.getMelodySlotView(dictEx, {
      ...baseSlot,
      examAnswered: true,
      examPendingMidi: 62,
      examChosenSyllable: "Re",
      examChosenRhythm: "eighth"
    }, 0);
    assert.equal(blindAnswered.tone, "recorded");
    assert.equal(blindAnswered.midi, 74); // 62 + 12 octaveShift
    assert.equal(blindAnswered.rhythmKey, "eighth");

    appState.exam = { active: true, feedbackMode: "immediate" };
    const immWrong = sb.getMelodySlotView(dictEx, { ...baseSlot, examAnswered: true, examCorrect: false }, 0);
    assert.equal(immWrong.tone, "wrong");
    assert.equal(immWrong.midi, 76);
    const immRight = sb.getMelodySlotView(dictEx, { ...baseSlot, examAnswered: true, examCorrect: true }, 0);
    assert.equal(immRight.tone, "solved");

    // 3) buildMelodySlotRhythmHTML: steady leer, Diktat verborgen/teilgelöst, rhythmisch mit Pause + valides Markup
    assert.equal(sb.buildMelodySlotRhythmHTML(null, dictEx), "");
    assert.equal(sb.buildMelodySlotRhythmHTML(baseSlot, { melodyStyle: "steady" }), "");

    const mysteryHtml = sb.buildMelodySlotRhythmHTML(baseSlot, dictEx);
    assert.ok(mysteryHtml.includes("is-mystery") && mysteryHtml.includes("?"));
    assert.equal(mysteryHtml.includes("melody-rest-chip"), false, "Diktat darf Pause vorab nicht verraten");
    assert.deepEqual(checkMarkup(`<div>${mysteryHtml}</div>`, "rhythm-mystery"), []);

    const partialHtml = sb.buildMelodySlotRhythmHTML({ ...baseSlot, rhythmSolved: true, solved: false }, dictEx);
    assert.ok(partialHtml.includes("is-partial-ok"));
    assert.deepEqual(checkMarkup(`<div>${partialHtml}</div>`, "rhythm-partial"), []);

    const rhythmicHtml = sb.buildMelodySlotRhythmHTML(baseSlot, { melodyStyle: "rhythmic" });
    assert.ok(rhythmicHtml.includes("melody-rest-chip"));
    assert.ok(rhythmicHtml.includes("melody-rhythm-chip"));
    assert.deepEqual(checkMarkup(`<div>${rhythmicHtml}</div>`, "rhythm-with-rest"), []);
  });

  t.test("buildMelodyStaffSVG: Violin-/Bassschlüssel, Taktstriche, Pausen, Balken (4/4 & 6/8) & sauberes SVG", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const appState = getLex("state");
    appState.exam = null;
    appState.melodyCompleted = false;

    // 1) 4/4-Melodie in g-Moll (2 Bs) über 2 Takte mit Achtelbalken, Pause (0,5 / 1 / 2) und aktuellem Fragezeichen
    const ex44 = {
      type: "melody",
      keyCode: "G",
      tonality: "minor",
      melodyStyle: "rhythmic",
      meterKey: "4/4",
      beatsPerBar: 4,
      melodyStep: 3,
      melodySlots: [
        { key: "Do_low", syllable: "Do", midi: 67, playedMidi: 67, rhythmKey: "eighth", beatOffset: 0, restBeforeBeats: 0, solved: true },
        { key: "Re", syllable: "Re", midi: 69, playedMidi: 69, rhythmKey: "eighth", beatOffset: 0.5, restBeforeBeats: 0, solved: true },
        { key: "Ti", syllable: "Ti", midi: 66, playedMidi: 66, rhythmKey: "dottedQuarter", beatOffset: 2, restBeforeBeats: 1, solved: true },
        { key: "Do_high", syllable: "Do", midi: 79, playedMidi: 79, rhythmKey: "half", beatOffset: 4, restBeforeBeats: 0.5, solved: false }
      ]
    };
    const svg44 = sb.buildMelodyStaffSVG(ex44);
    assert.deepEqual(checkMarkup(svg44, "melody-staff-4-4"), []);
    assert.equal(ex44.melodyClef, "treble");
    assert.ok(svg44.includes('data-beam="0-1"'), "Achtelpaar auf Schlag 1 muss gebalkt sein");
    assert.ok(svg44.includes("melody-barline"), "Zweiter Takt braucht einen Taktstrich");
    assert.ok(svg44.includes("melody-staff-rest"), "Pausen-Glyphen müssen im SVG erscheinen");
    assert.ok(svg44.includes('aria-current="true"'), "Aktueller Slot braucht aria-current");
    assert.ok(svg44.includes("melody-staff-question"), "Aktueller Slot zeigt Fragezeichen");

    // 2) Tiefe Bass-Melodie im 6/8-Takt mit 3er-Achtelbalken → wählt automatisch Bassschlüssel
    const ex68Bass = {
      type: "melody",
      keyCode: "D",
      tonality: "major",
      melodyStyle: "rhythmic",
      meterKey: "6/8",
      beatsPerBar: 2,
      melodyStep: 3,
      melodySlots: [
        { key: "Do_low", syllable: "Do", midi: 50, playedMidi: 50, rhythmKey: "eighth", beatOffset: 0, restBeforeBeats: 0, solved: true },
        { key: "Mi", syllable: "Mi", midi: 54, playedMidi: 54, rhythmKey: "eighth", beatOffset: 1 / 3, restBeforeBeats: 0, solved: true },
        { key: "Sol", syllable: "Sol", midi: 57, playedMidi: 57, rhythmKey: "eighth", beatOffset: 2 / 3, restBeforeBeats: 0, solved: true },
        { key: "Do_low", syllable: "Do", midi: 50, playedMidi: 50, rhythmKey: "half", beatOffset: 3, restBeforeBeats: 2, solved: true }
      ]
    };
    const svg68 = sb.buildMelodyStaffSVG(ex68Bass);
    assert.deepEqual(checkMarkup(svg68, "melody-staff-6-8-bass"), []);
    assert.equal(ex68Bass.melodyClef, "bass", "Tiefe Lage muss automatisch Bassschlüssel wählen");
    assert.ok(svg68.includes('data-beam="0-2"'), "6/8-Takt muss drei Achtel gemeinsam balken");
  });
};
