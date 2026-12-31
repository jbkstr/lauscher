// B7 – Musiklehre lesen. Die Sollwerte sind unabhängig von den App-Katalogen.
"use strict";

const { checkMarkup } = require("./lib/svg.js");
const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const modes = ["notation-tenor", "notation-key-id", "notation-scales", "notation-meter"];
  const svg = markup => {
    assert.match(markup, /<svg /);
    assert.deepEqual(checkMarkup(markup, "Musiklehre"), []);
  };
  t.suite("notation");

  t.test("Bildschirmleser: jede Lage eindeutig, nur gedruckte Zeichen und markierte Noten", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const positions = Array.from({ length: 23 }, (_, i) => sb.notationReadingPosition(i - 7));
    assert.equal(new Set(positions).size, 23);
    assert.equal(sb.notationReadingPosition(-3), "Unter der 1. Hilfslinie unten");
    assert.equal(sb.notationReadingPosition(14), "Auf der 3. Hilfslinie oben");
    const a = { staffStep: 3, shownAccidental: 0, accidental: 1, shortName: "LÖSUNG", midi: 123 };
    const b = { staffStep: 6, shownAccidental: "nat" };
    const describe = (first, interval = false) => sb.notationReadingDescription({
      notationQueue: [first, b], isIntervalReading: interval
    }, "treble", "none");
    assert.equal(describe(a), "Violinschlüssel. 2. Zwischenraum von unten");
    assert.equal(describe(a, true), "Violinschlüssel. Nacheinander von links nach rechts. 2. Zwischenraum von unten. 4. Linie von unten, Auflösungszeichen");
    assert.equal(describe({ isChord: true, chordTones: [b, a], displayName: "LÖSUNG" }),
      "Violinschlüssel. Gleichzeitig von unten nach oben. 2. Zwischenraum von unten. 4. Linie von unten, Auflösungszeichen");
    assert.equal(describe({ isGrandMulti: true, trebleTones: [a], bassTones: [b] }),
      "Violinschlüssel. 2. Zwischenraum von unten. Bassschlüssel. 4. Linie von unten, Auflösungszeichen");
    const key = sb.buildNotationTheorySVG({ type: "notation-key-id", keySignatureId: "G", baseClefId: "treble" });
    assert.match(key, /aria-label="Violinschlüssel\. Vorzeichen der Tonart: 5\. Linie von unten, Kreuz"/);
    const meter = sb.buildNotationMeterSVG([[1, 1], [-2]]);
    assert.match(meter, /aria-label="Klammer: Achtelnote, Achtelnote\. Klammer: Viertelpause"/);
    const scale = sb.buildNotationTheorySVG({ type: "notation-scales", reviewKey: "chromatic", rootStep: 0 });
    assert.doesNotMatch(scale, /[Cc]hromati/);
    assert.match(scale, /Nacheinander.*Kreuz/);
  });

  t.test("Notenansage: eine pro Aufgabe, unabhängig von Antwort und Hinweisen", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const messages = [];
    sb.announceForScreenReader = (text, options) => messages.push([text, options.regionId]);
    const grid = { querySelector: () => ({ getAttribute: () => "Position" }) };
    const ex = { targetItem: {} };
    sb.announceNotationTask(ex, grid);
    sb.announceNotationTask(ex, grid);
    ex.targetItem = {};
    sb.announceNotationTask(ex, grid);
    assert.deepEqual(messages, [["Position", "a11yNotationAnnouncer"], ["Position", "a11yNotationAnnouncer"]]);
    sb.clearNotationAnnouncement();
  });

  t.test("Tenor: Anker C4, Linien, Hilfslinien, Vorzeichen und Auflösungszeichen", ctx => {
    ctx.resetAppState();
    const expected = [38, 40, 41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76];
    for (let step = -7; step <= 15; step++) {
      for (const acc of [-1, 0, 1]) {
        const note = sb.getNotationNoteFromStaffStep("tenor", step, acc);
        assert.equal(note.midi, expected[step + 7] + acc);
        assert.equal(note.shownAccidental, acc);
        assert.equal(note.ledgerSteps.length, Math.max(0, Math.floor((Math.abs(step - 4) - 4) / 2)));
        svg(sb.buildNotationStaffSVG([note], { level: 4 }));
      }
    }
    const natural = sb.getNotationNoteFromStaffStep("tenor", 2, 0, "G");
    assert.equal(natural.shownAccidental, "nat");
    assert.equal(natural.letter, "F");
    svg(sb.buildNotationStaffSVG([natural], { level: 4 }));
    assert.deepEqual(Array.from(sb.getNotationKeySignatureSteps("tenor", "F#"), n => n.staffStep), [2, 6, 3, 7, 4, 8]);
    assert.deepEqual(Array.from(sb.getNotationKeySignatureSteps("tenor", "Gb"), n => n.staffStep), [5, 8, 4, 7, 3, 6]);
    assert.equal(sb.getNotationKeysDemoVariant({ type: modes[0] }), "tenor");
    assert.match(sb.buildTutorialStaffAnchorSvg("line", "tenor"), /C/);
    sb.generateNotationExercise("notation-mixed");
    const ex = getLex("state").currentExercise;
    const seen = new Set(ex.notationQueue.map(n => n.clefId));
    for (let i = 0; i < 12; i++) seen.add(sb.buildNextNotationQueueNote(ex, ex.targetItem).clefId);
    assert.deepEqual([...seen].sort(), ["alto", "bass", "tenor", "treble"]);
  });

  t.test("Lage im Lösungstext: auf und neben einer Hilfslinie sind zwei verschiedene Angaben", ctx => {
    ctx.resetAppState();
    const at = step => sb.getNotationLedgerDescription(step);
    assert.deepEqual([-1, -2, -3, -4, -5].map(at),
      ["Unter der 1. Linie", "1. Hilfslinie unten", "Unter der 1. Hilfslinie", "2. Hilfslinie unten", "Unter der 2. Hilfslinie"]);
    assert.deepEqual([9, 10, 11, 12, 13].map(at),
      ["Über der 5. Linie", "1. Hilfslinie oben", "Über der 1. Hilfslinie", "2. Hilfslinie oben", "Über der 2. Hilfslinie"]);
  });

  t.test("Vorzeichnung: alle Dur-/Mollpaare, beide Sechser-Schreibweisen und vier Schlüssel", ctx => {
    const state = ctx.resetAppState();
    const signatures = ["none", "G", "D", "A", "E", "B", "F#", "F", "Bb", "Eb", "Ab", "Db", "Gb"];
    const de = ["C a", "G e", "D h", "A fis", "E cis", "H gis", "Fis dis", "F d", "B g", "Es c", "As f", "Des b", "Ges es"];
    const intl = ["C A", "G E", "D B", "A F♯", "E C♯", "B G♯", "F♯ D♯", "F D", "B♭ G", "E♭ C", "A♭ F", "D♭ B♭", "G♭ E♭"];
    const pcs = [new Set(), new Set()];
    signatures.forEach((id, i) => {
      const count = i > 6 ? i - 6 : i;
      for (const clef of ["treble", "bass", "alto", "tenor"]) {
        const signs = sb.getNotationKeySignatureSteps(clef, id);
        assert.equal(signs.length, count);
        assert.equal(signs.map(s => s.letter).join(""), (i > 6 ? "BEADGC" : "FCGDAE").slice(0, count));
        for (const sign of signs) {
          assert.equal(sign.accidental, i > 6 ? -1 : 1);
          assert.equal(sb.getNotationNoteFromStaffStep(clef, sign.staffStep).letter, sign.letter);
        }
        svg(sb.buildNotationTheorySVG({ type: modes[1], baseClefId: clef, keySignatureId: id }));
      }
      for (const minor of [false, true]) {
        const idx = Number(minor);
        pcs[idx].add(sb.notationKeyTonic(id, minor).midi % 12);
        for (const notation of ["de", "intl"]) {
          state.profile.notation = notation;
          const name = (notation === "de" ? de : intl)[i].split(" ")[idx];
          assert.equal(sb.notationKeyLabel(id, minor), name + (minor ? "-Moll" : "-Dur"));
        }
      }
    });
    assert.deepEqual(pcs.map(set => set.size), [12, 12]);
    assert.deepEqual([1, 2, 3, 4, 5].map(level => sb.getNotationTheoryPool(modes[1], level).length), [7, 13, 7, 13, 26]);
  });

  const distances = {
    major: "2212221", natural: "2122122", harmonic: "2122131", melodic: "2122221",
    dorian: "2122212", phrygian: "1222122", lydian: "2221221", mixolydian: "2212212", chromatic: "111111111111"
  };

  t.test("Tonleitern: Ganz- und Halbtonschritte, übermäßige Sekunde und Stammtöne über eine Oktave", ctx => {
    ctx.resetAppState();
    assert.deepEqual([1, 2, 3].map(l => sb.getNotationTheoryPool(modes[2], l).length), [2, 4, 9]);
    for (const [key, steps] of Object.entries(distances)) {
      for (let root = -2; root <= 3; root++) {
        const notes = sb.notationScaleNotes(key, root);
        assert.equal(notes.slice(1).map((n, i) => n.midi - notes[i].midi).join(""), steps);
        assert.equal(notes.at(-1).staffStep, root + 7);
        notes.forEach((n, i) => {
          assert.equal(n.shownAccidental, n.accidental);
          if (key !== "chromatic") assert.equal(n.staffStep, root + i);
          else assert.ok(n.accidental >= 0);
        });
        svg(sb.buildNotationTheorySVG({ type: modes[2], reviewKey: key, rootStep: root }));
      }
    }
  });

  t.test("Notenlesen: Der Hinweis führt von der Schlüssellinie zur Note, ohne sie zu nennen", () => {
    for (const clefId of ["treble", "bass", "alto", "tenor"]) for (let staffStep = -7; staffStep <= 15; staffStep++) {
      const anchor = sb.getNotationAnchorLine({ clefId, staffStep, keySignatureId: "none" });
      assert.ok(anchor.line >= 1 && anchor.line <= 5 && Number.isInteger(anchor.line), `${clefId} ${staffStep}`);
      assert.equal(anchor.step + anchor.steps, staffStep);
      assert.equal(anchor.name, sb.getNotationNoteFromStaffStep(clefId, anchor.step).shortName);
    }
    const text = (clefId, staffStep, keySignatureId = "none") => sb.getNotationAnchorText(sb.getNotationAnchorLine({ clefId, staffStep, keySignatureId }));
    assert.equal(text("treble", 2), "Genau diese Linie zeigt dir der Schlüssel an.");
    assert.equal(text("treble", 3), "Auf der 2. Linie liegt G. Gehe von dort 1 Schritt nach oben.");
    assert.equal(text("bass", 4), "Auf der 4. Linie liegt F. Gehe von dort 2 Schritte nach unten.");
  });

  t.test("Taktarten: Summe, eindeutige Schlaggruppen, Balken und Pausen in sämtlichen Varianten", ctx => {
    ctx.resetAppState();
    const groups = {
      "2/4": "22", "3/4": "222", "4/4": "2222", "2/2": "44", "3/8": "3", "6/8": "33",
      "9/8": "333", "12/8": "3333", "3/2": "444", "4/2": "4444", "6/4": "66", "5/4": "22222", "7/8": "223"
    };
    for (const level of [1, 2, 3]) {
      const pool = sb.getNotationTheoryPool(modes[3], level);
      assert.equal(pool.length, [3, 4, 13][level - 1]);
      assert.equal(pool.includes("2/2"), level === 3, "2/2 erst neben den anderen halben Schlägen");
      for (const key of pool) {
        const [n, d] = key.split("/").map(Number);
        for (let variant = 0; variant < 4; variant++) {
          const bar = sb.notationMeterBar(key, variant);
          const lengths = bar.map(g => g.reduce((sum, v) => sum + Math.abs(v), 0));
          assert.equal(lengths.reduce((a, b) => a + b), n * 8 / d);
          assert.deepEqual(Object.keys(groups).filter(k => groups[k] === lengths.join("")), [key]);
          assert.ok(bar.flat().some(v => v > 0));
          const markup = sb.buildNotationMeterSVG(bar);
          svg(markup);
          assert.equal([...markup.matchAll(/data-eighths="(\d+)"/g)].map(m => m[1]).join(""), groups[key]);
          const beams = bar.reduce((sum, g) => sum + g.filter((v, i) => v === 1 && g[i + 1] === 1).length, 0);
          assert.equal((markup.match(/stroke-width="3"/g) || []).length, beams);
        }
      }
    }
  });

  t.test("Taktarten: Hinweis je Stufe, Auflösung nennt Klammern und Notenwert, Fehler verrät die Lösung nicht", ctx => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const expected = {
      "2/4": "2 Klammern, jede so lang wie eine Viertelnote.", "3/4": "3 Klammern, jede so lang wie eine Viertelnote.",
      "4/4": "4 Klammern, jede so lang wie eine Viertelnote.", "5/4": "5 Klammern, jede so lang wie eine Viertelnote.",
      "2/2": "2 Klammern, jede so lang wie eine halbe Note.", "3/2": "3 Klammern, jede so lang wie eine halbe Note.",
      "4/2": "4 Klammern, jede so lang wie eine halbe Note.", "3/8": "1 Klammer mit 3 Achteln.",
      "6/8": "2 Klammern mit je 3 Achteln = 6 Achtel.", "9/8": "3 Klammern mit je 3 Achteln = 9 Achtel.",
      "12/8": "4 Klammern mit je 3 Achteln = 12 Achtel.", "6/4": "2 Klammern mit je 3 Vierteln = 6 Viertel.",
      "7/8": "Klammern mit 2+2+3 Achteln = 7 Achtel."
    };
    for (const key of sb.getNotationTheoryPool(modes[3], 3)) assert.equal(sb.notationMeterExplanation(key), expected[key]);
    assert.equal(new Set([null, 1, 2, 3].map(level => sb.notationTheoryHint(modes[3], level))).size, 4);

    state.settings.mode = modes[3];
    state.settings.notationDifficulty = 3;
    state.currentView = "exercise";
    const ex = sb.generateNotationTheoryExercise(modes[3]);
    state.currentExercise = ex;
    const wrong = ex.choices.find(key => key !== ex.reviewKey);
    sb.handleAnswer(wrong, null);
    const text = () => dom.el("stageFunctionText").textContent;
    assert.equal(text(), `${wrong} wäre: ${expected[wrong]}`);
    sb.handleAnswer(ex.reviewKey, null);
    assert.equal(text(), expected[ex.reviewKey]);
  });

  t.test("B7: Stufenschlüssel, Mix, Hausaufgabe, QR, Entdecker und unveränderte Prüfungen und Pfadwahl ab B10", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    for (const [i, mode] of modes.entries()) {
      const spec = sb.getExerciseModeSpec(mode);
      assert.equal(spec.category, "notation");
      assert.equal(spec.levels.length, [4, 5, 3, 3][i]);
      assert.equal(sb.doesExerciseModeSupportBpm(mode), false);
      state.settings.explorerMode = true;
      assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
      state.settings.explorerMode = false;
      for (const level of spec.levels) {
        const cfg = sb.sanitizeExerciseConfig({ mode, level, notationKeyMode: "hard" });
        assert.equal(cfg.notationKeyMode, i === 0 ? "hard" : undefined);
        const parsed = sb.parseHomeworkHash(sb.encodeHomeworkHash(cfg));
        assert.ok(sb.generateQrMatrix(sb.buildHomeworkShareUrl(cfg)).version <= 10);
        sb.applyFullExerciseConfigToState(parsed);
        assert.equal(state.settings.mode, mode);
        assert.equal(sb.getExerciseModeCurrentLevel(mode), level);
        state.setNotationKeyMode("hard");
        const btn = { dataset: { launchNotation: mode, notationLvl: String(level), notationKeygroup: "hard" } };
        assert.equal(sb.getExerciseProgressNodeKey(btn), sb.getPracticeNodeKeyFromSettings());
        assert.equal(sb.getPracticeNodeKeyFromSettings(), mode + ":" + level + (i ? "" : ":hard"));
        sb.generateNotationExercise(mode);
        const ex = state.currentExercise;
        if (i === 0) {
          assert.equal(ex.targetItem.clefId, "tenor");
          assert.equal(sb.getNotationKeyProgressGroup(ex.keySignatureId), "hard");
          assert.equal(sb.evaluateMidiNotationMatch(ex.targetItem, ex.targetItem.midi, { exactOctave: true }).ok, true);
          continue;
        }
        assert.equal(ex.reviewScope, mode);
        assert.equal(ex.reviewKey, ex.targetItem.key);
        assert.equal(ex.choices.filter(k => k === ex.reviewKey).length, 1);
        assert.equal(new Set(ex.choices.map(k => sb.getChoiceItem(mode, k).label)).size, ex.choices.length);
        if (i === 1) assert.ok(ex.choices.every(k => k.startsWith(ex.minor ? "minor:" : "major:")));
        const wrong = ex.choices.find(k => k !== ex.reviewKey);
        sb.noteSessionReviewAnswer(ex, false, wrong);
        assert.ok(sb.getSessionReviewBucket(mode).has(ex.reviewKey));
        assert.equal(sb.getFocusDrillLevel(mode, [wrong, ex.reviewKey]), level);
      }
    }
    const presets = getLex("EXAM_CATEGORY_LEVELS").notation.presets;
    for (let i = 1; i <= 6; i++) {
      const p = presets.find(preset => preset.id === "notation_l" + i);
      assert.deepEqual([...p.modes], i === 1 ? ["notation-treble", "notation-bass"] : ["notation-treble", "notation-bass", "notation-alto"]);
      assert.equal(p.apply.notationDifficulty, [1, 2, 3, 4, 2, 4][i - 1]);
    }
    assert.deepEqual([...getLex("NOTATION_INTERVAL_CLEFS")], ["treble", "bass", "alto"]);
    for (const mode of modes) {
      const paths = getLex("LEARNING_PATHS").filter(p => sb.getLearningPathSteps(p).some(e => e.step.mode === mode));
      assert.deepEqual(Array.from(paths, p => p.id), mode === "notation-tenor"
        ? ["entrance-ear"] : ["theory-ear-1", "theory-ear-2", "theory-ear-3"]);
    }
  });

  t.test("Musiklehre: Notenbild und Audio stimmen überein, Hörvergleich, Nur-Hören und Abbruch", async ctx => {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    sb.prepareAudioNonBlocking = () => {};
    sb.ensureAudioReady = () => Promise.resolve();
    state.currentView = "exercise";
    const engine = getLex("audioEngine");
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    for (const key of Object.keys(distances)) {
      spy.reset();
      sb.playNotationTheoryExample({ type: modes[2], rootStep: -2, reviewKey: key });
      timers.advance(6000);
      assert.deepEqual(spy.calls.filter(c => c.name === "playStep").map(c => sb.noteToMidi(c.args[0][0])),
        Array.from(sb.notationScaleNotes(key, -2), n => n.midi));
    }
    for (const mode of modes.slice(1)) {
      state.setNotationLevel(mode, 3);
      sb.generateExercise();
      const ex = state.currentExercise;
      spy.reset();
      await sb.playSequence();
      if (mode === modes[3]) {
        const events = spy.calls.find(c => c.name === "playRhythmSequence").args[0];
        assert.equal(events.filter(e => e[1] === "kick").length, ex.groups.length);
        assert.equal(events.filter(e => e[1] === "snare").length, ex.groups.flat().filter(v => v > 0).length);
      }
      timers.advance(100);
      sb.stopPlayback();
      spy.reset();
      timers.advance(8000);
      assert.equal(spy.soundCalls().length, 0);
      sb.handleAnswer(ex.choices.find(k => k !== ex.reviewKey), null);
      for (const side of ["chosen", "target"]) {
        spy.reset();
        sb.playWrongAnswerCompareSide(side);
        assert.ok(spy.soundCalls().length > 0);
        sb.stopPlayback();
      }
      sb.setListenOnlyMode(true);
      for (let i = 0; i < 6; i++) await Promise.resolve();
      timers.advance(12000);
      assert.ok(ex.isSolved || state.currentExercise !== ex);
      sb.setListenOnlyMode(false);
      sb.stopAllAudioSessionsForBackground();
      spy.reset();
      timers.advance(10000);
      assert.equal(spy.soundCalls().length, 0);
    }
  });
};
