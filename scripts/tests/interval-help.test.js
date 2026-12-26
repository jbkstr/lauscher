/** Bestandstests für interval-help (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("interval-help");
  runTest("Intervall-Abstandshilfe: Modus, Entdecker-Auto, Texte & Mini-SVG", () => {
    const st = getLex("state");
    const prevHelp = st.profile.intervalDistanceHelp;
    const prevManual = st.profile.intervalDistanceHelpManual;
    const prevInstruments = Array.isArray(st.profile.instruments) ? [...st.profile.instruments] : ["Klavier"];
    const prevExplorer = st.settings.explorerMode;
    const prevExam = st.exam;

    try {
      // Sanitization & Profil-Defaults
      assert.equal(sb.sanitizeIntervalDistanceHelp("keys"), "keys");
      assert.equal(sb.sanitizeIntervalDistanceHelp("frets"), "frets");
      assert.equal(sb.sanitizeIntervalDistanceHelp("semitones"), "semitones");
      assert.equal(sb.sanitizeIntervalDistanceHelp("invalid"), "off");
      const defProfile = sb.createDefaultProfile();
      assert.equal(defProfile.intervalDistanceHelp, "off");
      assert.equal(defProfile.intervalDistanceHelpManual, false);

      // Normalmodus ohne manuelle Wahl -> off
      st.settings.explorerMode = false;
      st.profile.intervalDistanceHelp = "off";
      st.profile.intervalDistanceHelpManual = false;
      st.profile.instruments = ["Klavier"];
      st.exam = { active: false };
      assert.equal(sb.getEffectiveIntervalDistanceHelp(), "off");

      // Entdecker-Modus aktiviert automatisch Klaviertasten (oder Bünde bei reinem Saiten-Profil)
      st.settings.explorerMode = true;
      assert.equal(sb.getEffectiveIntervalDistanceHelp(), "keys");
      assert.equal(sb.isIntervalPlainLanguageActive(), true);
      st.profile.instruments = ["Gitarre"];
      assert.equal(sb.getEffectiveIntervalDistanceHelp(), "frets");

      // Manuelle Überschreibung gewinnt auch im Entdecker-Modus
      st.profile.intervalDistanceHelp = "semitones";
      st.profile.intervalDistanceHelpManual = true;
      assert.equal(sb.getEffectiveIntervalDistanceHelp(), "semitones");

      // In Prüfungen ist die Abstandshilfe immer aus
      st.exam = { active: true };
      assert.equal(sb.getEffectiveIntervalDistanceHelp(), "off");
      assert.equal(sb.getEffectiveIntervalDistanceHelp({ ignoreExam: true }), "semitones");
      st.exam = { active: false };

      // Kachel-Formatierung & proportionaler Balken
      const upM3 = sb.formatIntervalTileDistance(4, "interval-melodic", "keys", true);
      assert.equal(upM3.headline, "+4");
      assert.equal(upM3.subline, "4 Tasten");
      assert.equal(upM3.isZero, false);

      const downM3 = sb.formatIntervalTileDistance(4, "interval-melodic-down", "frets", false);
      assert.equal(downM3.headline, "−4");
      assert.equal(downM3.subline, "−4 Bünde");

      const unison = sb.formatIntervalTileDistance(0, "interval-melodic", "keys", true);
      assert.equal(unison.headline, "= 0");
      assert.equal(unison.subline, "Gleicher Ton");
      assert.equal(unison.isZero, true);

      assert.equal(sb.getIntervalDistanceBarPercent(0, 12), 0);
      assert.ok(sb.getIntervalDistanceBarPercent(4, 12) < sb.getIntervalDistanceBarPercent(7, 12));
      assert.equal(sb.getIntervalDistanceBarPercent(12, 12), 100);

      // Feedback- & Auflösungs-Texte
      const sampleEx = {
        type: "interval-melodic",
        effectiveRootMidi: 60,
        targetMidi: 64,
        refLetter: 0,
        targetLetter: 2,
        targetItem: { key: "M3", symbol: "G3", label: "Große Terz", short: "gr. Terz", semitones: 4, rootMidi: 60, directionSign: 1 }
      };
      const revealTxt = sb.formatIntervalRevealDescription(sampleEx, "keys");
      assert.ok(revealTxt.includes("4 Tasten") && revealTxt.includes("C4") && revealTxt.includes("E4"), `Unerwarteter Auflösungstext: ${revealTxt}`);

      const wrongLarge = sb.formatIntervalWrongChoiceFeedback(sampleEx, { key: "P5", short: "Quinte", semitones: 7 }, "keys");
      assert.ok(wrongLarge.includes("kleiner"), `Unerwartetes Fehler-Feedback: ${wrongLarge}`);

      const wrongSmall = sb.formatIntervalWrongChoiceFeedback(sampleEx, { key: "P1", short: "Prime", semitones: 0 }, "keys");
      assert.ok(wrongSmall.includes("größer"), `Unerwartetes Fehler-Feedback (zu klein): ${wrongSmall}`);

      // Mini-Klaviatur & Mini-Griffbrett SVGs
      const kbSvg = sb.buildIntervalMiniKeyboardSVG({
        rootMidi: 60, endMidi: 64, directionSign: 1, variant: "reveal", badgeText: "+4 Tasten"
      });
      assert.ok(kbSvg.includes("<svg") && kbSvg.includes("is-keyboard") && kbSvg.includes("+4 Tasten") && kbSvg.includes("is-root") && kbSvg.includes("is-end"), "Mini-Klaviatur SVG unvollständig");

      const fbSvg = sb.buildIntervalMiniFretboardSVG({
        rootMidi: 60, endMidi: 64, directionSign: 1, variant: "reveal", badgeText: "+4 Bünde"
      });
      assert.ok(fbSvg.includes("<svg") && fbSvg.includes("is-fretboard") && fbSvg.includes("+4 Bünde") && fbSvg.includes("ifb-dot"), "Mini-Griffbrett SVG unvollständig");

      const anchorSvg = sb.buildIntervalMiniKeyboardSVG({
        rootMidi: 67, endMidi: null, directionSign: -1, variant: "anchor", badgeText: "Start: G", isAnchorOnly: true
      });
      assert.ok(anchorSvg.includes("ivis-stem") && !anchorSvg.includes("ivis-arc") && !anchorSvg.includes("is-end"), "Anker-SVG darf keinen Bogen und keinen Zielton anzeigen");
    } finally {
      st.profile.intervalDistanceHelp = prevHelp;
      st.profile.intervalDistanceHelpManual = prevManual;
      st.profile.instruments = prevInstruments;
      st.settings.explorerMode = prevExplorer;
      st.exam = prevExam;
    }
  });

  runTest("Lernhilfen (Akkorde, Kadenzen, Taktarten & Solfège): Modus-Auflösung, Hinweise & Akkord-SVG", () => {
    const st = appState;
    const prevHints = st.profile.exerciseHints;
    const prevManual = st.profile.exerciseHintsManual;
    const prevExplorer = st.settings.explorerMode;
    const prevExam = st.exam;
    try {
      assert.equal(sb.isExerciseHintsSupportedType("interval-chords"), true);
      assert.equal(sb.isExerciseHintsSupportedType("chord-arp-up"), true);
      assert.equal(sb.isExerciseHintsSupportedType("chord-arp-down"), true);
      assert.equal(sb.isExerciseHintsSupportedType("cadence"), true);
      assert.equal(sb.isExerciseHintsSupportedType("rhythm-meter"), true);
      assert.equal(sb.isExerciseHintsSupportedType("solfege"), true);
      assert.equal(sb.isExerciseHintsSupportedType("interval-melodic"), false);
      assert.equal(sb.isExerciseHintsSupportedType("melody"), false);

      // Normalmodus ohne manuelle Wahl -> aus
      st.settings.explorerMode = false;
      st.profile.exerciseHints = false;
      st.profile.exerciseHintsManual = false;
      st.exam = { active: false };
      assert.equal(sb.isExerciseHintsActive(), false);

      // Entdecker-Modus aktiviert automatisch Lernhilfen
      st.settings.explorerMode = true;
      assert.equal(sb.isExerciseHintsActive(), true);

      // Manuelle Überschreibung gewinnt im Entdecker-Modus
      st.profile.exerciseHints = false;
      st.profile.exerciseHintsManual = true;
      assert.equal(sb.isExerciseHintsActive(), false);

      st.profile.exerciseHints = true;
      assert.equal(sb.isExerciseHintsActive(), true);

      // In Prüfungen sind Lernhilfen immer aus
      st.exam = { active: true };
      assert.equal(sb.isExerciseHintsActive(), false);
      assert.equal(sb.isExerciseHintsActive({ ignoreExam: true }), true);
      st.exam = { active: false };

      // Akkord-Stimmungen, Kadenz-Gefühle, Takt-Pulse
      assert.ok(sb.getChordMoodHint("maj").length > 0);
      assert.ok(sb.getChordMoodHint("min").length > 0);
      assert.ok(sb.getChordMoodHint("7s9").length > 0);
      assert.equal(sb.getChordMoodHint("unknown"), "");

      assert.ok(sb.getCadenceFeelHint("I").length > 0);
      assert.ok(sb.getCadenceFeelHint("V7").length > 0);
      assert.ok(sb.getCadenceFeelHint("N6").length > 0);
      assert.equal(sb.getCadenceFeelHint("unknown"), "");

      const pat34 = sb.getMeterPulsePattern("3/4");
      assert.deepEqual(Array.from(pat34.dots), ["accent", "weak", "weak"]);
      assert.equal(pat34.count, "1 – 2 – 3");
      assert.ok(sb.getMeterPulsePattern("7/8").dots.includes("gap"));
      assert.equal(sb.getMeterPulsePattern("11/8"), null);

      // Einfache Fragestellungen
      assert.ok(sb.getPlainExercisePromptText({ type: "interval-chords" }).includes("Akkord"));
      assert.ok(sb.getPlainExercisePromptText({ type: "cadence", targetIndex: 2 }).includes("3"));
      assert.ok(sb.getPlainExercisePromptText({ type: "rhythm-meter" }).includes("Eins"));
      assert.ok(sb.getPlainExercisePromptText({ type: "solfege" }).includes("Do (1)"));

      // Auflösungs- & Falschwahl-Texte
      const chordEx = {
        type: "interval-chords",
        targetItem: { key: "maj", label: "Dur-Dreiklang", short: "Dur", symbol: "Dur", rootMidi: 60, offsets: [0, 4, 7] }
      };
      assert.ok(sb.formatExerciseHintRevealDescription(chordEx).includes("Hell"));
      assert.ok(sb.formatExerciseHintWrongFeedback(chordEx, { key: "min", short: "Moll" }).includes("Weich"));

      const meterEx = {
        type: "rhythm-meter",
        targetItem: { key: "3/4", label: "Dreivierteltakt", short: "3/4", symbol: "3/4" }
      };
      assert.ok(sb.formatExerciseHintRevealDescription(meterEx).includes("1 – 2 – 3"));
      assert.ok(sb.formatExerciseHintWrongFeedback(meterEx, { key: "4/4", symbol: "4/4" }).includes("1 – 2 – 3 – 4"));

      // Solfège-Stufen-Badges & präziser Richtungshinweis (nah vs. weit)
      assert.equal(sb.getSolfegeDegreeBadgeText(0, "major"), "1");
      assert.equal(sb.getSolfegeDegreeBadgeText(4, "major"), "3");
      assert.equal(sb.getSolfegeDegreeBadgeText(3, "minor"), "♭3");
      assert.equal(sb.getSolfegeDegreeBadgeText(12, "major"), "8");
      const solfEx = { type: "solfege", rootMidi: 60, tonality: "major", targetItem: { midi: 64, syllable: "Mi" } };
      const closeUp = sb.getSolfegeWrongDirectionInfo(62, 64, solfEx);
      assert.equal(closeUp.direction, 1);
      assert.equal(closeUp.isClose, true);
      assert.ok(closeUp.text.includes("höher") && closeUp.text.includes("rechts"));
      const farDown = sb.getSolfegeWrongDirectionInfo(67, 64, solfEx);
      assert.equal(farDown.direction, -1);
      assert.equal(farDown.isClose, false);
      assert.ok(farDown.text.includes("tiefer") && farDown.text.includes("links"));
      assert.equal(sb.getSolfegeWrongDirectionHint(64, 64, solfEx), "");

      // Akkord-Mini-Klaviatur SVG (Reveal + A/B-Mystery)
      const chordSvg = sb.buildChordMiniKeyboardSVG({
        rootMidi: 60, offsets: [0, 4, 7], noteNames: ["C", "E", "G"], variant: "reveal", badgeText: "Dur • C · E · G"
      });
      assert.ok(chordSvg.includes("is-chord-kb") && chordSvg.includes("is-root") && chordSvg.includes("is-end") && chordSvg.includes("Dur • C · E · G"), "Akkord-SVG unvollständig");

      const mysterySvg = sb.buildChordMiniKeyboardSVG({
        rootMidi: 60, offsets: [0, 4, 7], noteNames: ["C", "E", "G"], variant: "mystery", badgeText: "Gesucht (?)", isCompareMystery: true
      });
      assert.ok(mysterySvg.includes("is-chord-kb") && mysterySvg.includes("is-root") && !mysterySvg.includes("is-end"), "A/B-Mystery-Akkord-SVG darf keine Zieltöne verraten");
    } finally {
      st.profile.exerciseHints = prevHints;
      st.profile.exerciseHintsManual = prevManual;
      st.settings.explorerMode = prevExplorer;
      st.exam = prevExam;
    }
  });
};
