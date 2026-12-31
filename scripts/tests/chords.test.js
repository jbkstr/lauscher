// Akkorde (B5): Sixte ajoutée (6/m6), prüfungsnahe Stufe 5, Umkehrungen inkl. vermindert, vierstimmiger Satz
// (enge/weite Lage) und die kombinierte Abfrage „Akkordtyp + Stellung“ (chord-type-inversion).
// Abgesichert: Kataloge & unveränderte Bestandsstufen, buchstabengenaue Schreibung, Stimmführung/Umfang aller
// Lagen über alle 12 Grundtöne, Generatoren, Teil-Auswertung, Sitzungs-Gedächtnis, Fortschritts- & Streak-
// Schlüssel, Speichern/Wiederherstellen (Übungsstand, Mix, Hausaufgabe), Entdecker-Sperren, Prüfung inkl.
// Rückschau sowie Wiedergabe, Fehlervergleich, Nur-Hören und Abbruch ohne nachlaufende Töne (Audio-Spion).
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  const ROOT_KEYS = ["C", "G", "D", "F", "Bb", "Eb", "Ab", "A", "E", "B", "F#", "Db"];
  const pcsOf = arr => [...new Set([...arr].map(m => ((m % 12) + 12) % 12))].sort((a, b) => a - b);

  function setupPlayback(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    state.currentView = "exercise";
    state.settings.loop = false;
    state.settings.autoNextAfterCorrect = false;
    return { state, timers, engine, spy };
  }

  // Alle Knoten eines Stub-Baums (Stub-Elemente kennen nur children)
  function walk(node, out = []) {
    if (!node) return out;
    out.push(node);
    (node.children || []).forEach(child => walk(child, out));
    return out;
  }

  t.suite("chords");

  t.test("Sixte ajoutée & Stufe 5: Kataloge, unveränderte Stufen 1–4, Generatoren aller Akkordmodi", (ctx) => {
    const state = ctx.resetAppState();
    const chords = getLex("HARMONIC_DATA").chords;
    const pools = getLex("CHORD_LEVEL_POOLS");
    assert.deepEqual([...chords["6"].offsets], [0, 4, 7, 9], "Dur + große Sexte");
    assert.deepEqual([...chords.m6.offsets], [0, 3, 7, 9], "Moll + große Sexte");
    assert.deepEqual([...sb.getChordToneDegrees("6")], [1, 3, 5, 6]);
    assert.deepEqual([...sb.getChordToneDegrees("m6")], [1, 3, 5, 6]);

    // Bestehende Stufen 1–4 bleiben exakt erhalten
    assert.deepEqual([...pools[1]], ["maj", "min", "dim", "aug"]);
    assert.deepEqual([...pools[2]], ["maj", "min", "dim", "aug", "sus4", "7", "maj7", "m7"]);
    assert.deepEqual([...pools[3]], ["maj", "min", "dim", "aug", "sus4", "7", "maj7", "m7", "sus2", "m7b5", "dim7", "mMaj7"]);
    assert.deepEqual([...pools[4]], ["maj", "min", "dim", "aug", "sus4", "7", "maj7", "m7", "sus2", "m7b5", "dim7", "mMaj7", "maj9", "7b9", "7s9"]);
    assert.deepEqual([...pools[5]], ["maj", "min", "aug", "7", "maj7", "m7", "dim7", "6", "m6"], "Stufe 5 = prüfungsnahes Spektrum");
    for (let lvl = 1; lvl <= 4; lvl++) {
      assert.ok(!pools[lvl].includes("6") && !pools[lvl].includes("m6"), `Stufe ${lvl} ohne Sext-Akkorde`);
    }

    // Registry: Einstieg (6) vor Stufe 1 und Stufe 5 für alle drei Akkordtyp-Modi, Entdecker-Grenze unverändert
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    for (const mode of ["chord-arp-up", "chord-arp-down", "interval-chords"]) {
      assert.deepEqual([...registry[mode].levels], [6, 1, 2, 3, 4, 5]);
      assert.equal(registry[mode].explorerMaxLevel, 2);
      assert.deepEqual([...registry[mode].dailyRoundLevels], [6, 1, 2, 3, 4]);
      assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchChord: mode, chordLvl: "5" } }, "chords"), false);
      assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchChord: mode, chordLvl: "2" } }, "chords"), true);
    }

    // Genug Runden, damit beide Sext-Akkorde bei jedem Seed praktisch sicher vorkommen
    const rounds = ctx.iterations({ fast: 120, standard: 120, deep: 240 });
    for (const mode of ["interval-chords", "chord-arp-up", "chord-arp-down"]) {
      // Stufen 1–4: klingen exakt wie im Katalog (keine Verdopplung)
      for (let lvl = 1; lvl <= 4; lvl++) {
        state.setMode(mode);
        state.setChordDifficulty(lvl);
        for (let i = 0; i < 6; i++) {
          sb.generateExercise();
          const ex = state.currentExercise;
          assert.deepEqual([...ex.choices], [...pools[lvl]]);
          assert.deepEqual([...ex.offsets], [...chords[ex.targetItem.key].offsets], `${mode} L${lvl}: Klang unverändert`);
          assert.equal(ex.targetItem.notes.length, chords[ex.targetItem.key].offsets.length);
        }
      }
      // Stufe 5: alle 12 Grundtöne, vierstimmig (Dreiklänge mit Oktavverdopplung), Umfang g bis c³
      state.setMode(mode);
      state.setChordDifficulty(5);
      const seen = new Set();
      for (let i = 0; i < rounds; i++) {
        state.settings.chordRoot = String(i % 12);
        sb.generateExercise();
        const ex = state.currentExercise;
        const key = ex.targetItem.key;
        seen.add(key);
        assert.ok(pools[5].includes(key));
        assert.equal(ex.targetItem.notes.length, 4, `${mode} L5 ${key}: vierstimmig`);
        const midis = ex.targetItem.notes.map(n => sb.noteToMidi(n));
        assert.ok(midis.every(m => m >= 55 && m <= 84), `${mode} L5 ${key}: ${midis} außerhalb g–c³`);
        assert.deepEqual(pcsOf(midis), pcsOf(chords[key].offsets.map(o => o + ex.targetItem.rootMidi)), `${mode} L5 ${key}: Tonklassen`);
        assert.equal(midis[0], ex.targetItem.rootMidi, "Grundstellung: Grundton unten");
        assert.equal(ex.chordLevel, 5);
      }
      assert.ok(seen.has("6") && seen.has("m6"), `${mode}: Sixte ajoutée kommt vor`);
    }
  });

  t.test("Einstieg „Dur oder Moll“: nur zwei Klänge, eigener Name und eigener Schlüssel in allen drei Akkordübungen", (ctx) => {
    const state = ctx.resetAppState();
    const entry = getLex("CHORD_ENTRY_LEVEL");
    assert.deepEqual([...getLex("CHORD_LEVEL_POOLS")[entry]], ["maj", "min"]);
    for (const mode of ["chord-arp-up", "chord-arp-down", "interval-chords"]) {
      assert.equal(sb.isExerciseEntryLevel(mode, String(entry)), true);
      assert.equal(sb.isExerciseEntryLevel(mode, 1), false);
      state.setMode(mode);
      state.setChordDifficulty(entry);
      const seen = new Set();
      for (let i = 0; i < 40; i++) {
        sb.generateExercise();
        seen.add(state.currentExercise.targetItem.key);
        assert.deepEqual([...state.currentExercise.choices], ["maj", "min"], mode);
      }
      assert.deepEqual([...seen].sort(), ["maj", "min"], mode);

      // Der Name verrät nie die angehängte Nummer
      const key = sb.getPracticeNodeKeyFromSettings();
      assert.equal(key, `${mode}:${entry}`);
      assert.equal(sb.getLevelDisplayForMix(mode, entry), "Einstieg (Dur oder Moll)");
      assert.equal(sb.describePracticeNode(key).level, "Einstieg (Dur oder Moll)");
      for (const long of [true, false]) assert.match(state.getModeSummaryText(long), /Einstieg \(Dur oder Moll\)$/);

      // Hausaufgabe und gemerkte Übung behalten die Stufe
      const decoded = sb.parseHomeworkHash(sb.encodeHomeworkHash({ mode, level: entry }));
      assert.equal(decoded.level, entry);
      assert.equal(sb.sanitizeExerciseConfig({ mode, level: entry }).level, entry);
    }
    assert.equal(sb.isExerciseEntryLevel("chord-inversions", entry), false, "nur Übungen mit eigener Einstiegsstufe");
  });

  t.test("Einstieg „Dur oder Moll“: steht vor Stufe 1 und schickt niemanden zurück", (ctx) => {
    const state = ctx.resetAppState();
    const today = sb.getLevelStatsDay();
    const mastered = [30, 0xFFFFF, today, 3, 1, 0, 0, 0];
    const started = [5, 0b11111, today, 1, 0, 0, 0, 0];
    const next = levelStats => {
      state.profile.levelStats = levelStats;
      return sb.getDailyRoundNextLevel("chord-arp-up");
    };
    assert.equal(next({}), 6);
    assert.equal(next({ "chord-arp-up:6": started }), 6);
    assert.equal(next({ "chord-arp-up:6": mastered }), 1);
    assert.equal(next({ "chord-arp-up:1": started }), 1, "wer schon auf Stufe 1 übt, bleibt dort");
    assert.equal(next({ "chord-arp-up:1": mastered }), 2);
    assert.equal(next({ "chord-arp-down:1": mastered }), 6, "jede Übung zählt für sich");
    // Der Einstieg deckt keine Stufe ab, jede andere Stufe deckt ihn ab
    for (let lvl = 1; lvl <= 5; lvl++) {
      assert.equal(sb.doesPracticeNodeCover("chord-arp-up:6", `chord-arp-up:${lvl}`), false);
      assert.equal(sb.doesPracticeNodeCover(`chord-arp-up:${lvl}`, "chord-arp-up:6"), true);
    }
  });

  t.test("Buchstabengenaue Schreibung: Sixte ajoutée, Doppel-♭/♯ und internationale Notation", (ctx) => {
    const state = ctx.resetAppState();
    const notes = (rootKey, chordKey, level = 1) => {
      const root = getLex("HARMONIC_DATA").roots[rootKey].midi;
      const v = sb.getChordQualityVoicing(chordKey, level);
      return sb.formatChordGermanNotes(root, v.offsets, rootKey, v.degrees);
    };
    state.profile.notation = "de";
    assert.equal(notes("C", "6"), "C4 · E4 · G4 · A4");
    assert.equal(notes("C", "m6"), "C4 · Es4 · G4 · A4");
    assert.equal(notes("Eb", "m6"), "Es4 · Ges4 · B4 · C5");
    assert.equal(notes("F#", "6"), "Fis4 · Ais4 · Cis5 · Dis5");
    assert.equal(notes("F#", "m6"), "Fis4 · A4 · Cis5 · Dis5");
    assert.equal(notes("Ab", "m6"), "As3 · Ces4 · Es4 · F4");
    assert.equal(notes("Db", "6"), "Des4 · F4 · As4 · B4");
    assert.equal(notes("Ab", "min"), "As3 · Ces4 · Es4");
    assert.equal(notes("C", "dim7"), "C4 · Es4 · Ges4 · Heses4\u00a0(A)", "Doppelvorzeichen mit der Taste dazu");
    assert.equal(notes("Eb", "dim"), "Es4 · Ges4 · Heses4\u00a0(A)", "der Grundton bleibt, sonst verriete er den Akkord");
    assert.equal(notes("E", "aug"), "E4 · Gis4 · His4");
    assert.equal(notes("B", "aug"), "H3 · Dis4 · Fisis4\u00a0(G)");
    assert.equal(notes("C", "maj", 5), "C4 · E4 · G4 · C5", "Stufe 5: Grundton oben verdoppelt");
    // Schrägstrich-Titel mit buchstabengenauem Bass
    assert.equal(sb.formatInversionChordTitle(56, "Ab", "min", 59, 1), "Asm/Ces");
    assert.equal(sb.formatInversionChordTitle(60, "C", "dim", 66, 2), "C°/Ges");
    assert.equal(sb.formatInversionChordTitle(60, "C", "m7b5", 70, 3), "Cø7/B");
    state.profile.notation = "intl";
    assert.equal(notes("Ab", "m6"), "Ab3 · Cb4 · Eb4 · F4");
    assert.equal(notes("C", "dim7"), "C4 · Eb4 · Gb4 · Bbb4\u00a0(A)");
    assert.equal(sb.formatInversionChordTitle(56, "Ab", "min", 59, 1), "Abm/Cb");
    // Oktavzahl folgt dem Stammbuchstaben (His3 = C4)
    assert.equal(sb.spellMidiOnLetter(60, 6, true), "B#3");
    state.profile.notation = "de";
    assert.equal(sb.spellMidiOnLetter(60, 6, true), "His3");
    assert.equal(sb.spellMidiOnLetter(60, 2, true), null, "C auf E-Buchstabe wäre Eseses – keine Schreibung");
  });

  t.test("Umkehrungen: Stufen 1–3 unverändert, vermindert ab Stufe 4, vierstimmige enge & weite Lage", (ctx) => {
    const state = ctx.resetAppState();
    const levels = getLex("CHORD_INVERSION_LEVELS");
    const chords = getLex("HARMONIC_DATA").chords;
    assert.deepEqual([...levels[1].chordKeys], ["maj"]);
    assert.deepEqual([...levels[2].chordKeys], ["maj", "min"]);
    assert.deepEqual([...levels[3].chordKeys], ["7", "maj7", "m7"]);
    assert.deepEqual([...levels[3].choices], ["inv0", "inv1", "inv2", "inv3"]);
    for (const lvl of [1, 2, 3]) assert.equal(levels[lvl].voicing, undefined, `Stufe ${lvl} bleibt dreistimmig eng`);
    for (const lvl of [4, 5, 6]) {
      assert.deepEqual([...levels[lvl].chordKeys], ["maj", "min", "dim"]);
      assert.ok(!levels[lvl].chordKeys.includes("aug"), "übermäßig ist bewusst ausgeschlossen (symmetrisch)");
    }
    assert.equal(levels[5].voicing, "close");
    assert.equal(levels[6].voicing, "open");
    assert.deepEqual([...getLex("EXERCISE_MODE_REGISTRY")["chord-inversions"].levels], [1, 2, 3, 4, 5, 6]);

    // Verminderter Dreiklang: alle Stellungen klingen verschieden (Intervallfolge vom Bass aus)
    const structure = step => {
      const v = sb.buildChordInversionNotes(60, "dim", step, "C");
      return v.midis.slice(1).map((m, i) => m - v.midis[i]).join(",");
    };
    assert.deepEqual([structure(0), structure(1), structure(2)], ["3,3", "3,6", "6,3"]);
    // Übermäßig: jede Umkehrung hat dieselbe Intervallfolge – deshalb nicht als Stellung abgefragt
    const aug = [0, 1, 2].map(step => {
      const v = sb.buildChordInversionNotes(60, "aug", step, "C");
      return v.midis.slice(1).map((m, i) => m - v.midis[i]).join(",");
    });
    assert.equal(new Set(aug).size, 1);

    // Vierstimmiger Satz über alle 12 Grundtöne: Bass, Verdopplung, Lage, Umfang, kein Rückfall
    const problems = [];
    const keys = ["maj", "min", "dim", "7", "maj7", "m7", "m7b5"];
    for (const rootKey of ROOT_KEYS) {
      const rootMidi = getLex("HARMONIC_DATA").roots[rootKey].midi;
      for (const chordKey of keys) {
        const offsets = chords[chordKey].offsets;
        const chordPcs = pcsOf(offsets.map(o => rootMidi + o));
        for (let step = 0; step < offsets.length; step++) {
          for (const spacing of ["close", "open"]) {
            const v = sb.buildFourVoiceChordVoicing(rootMidi, chordKey, step, spacing, rootKey);
            const lbl = `${rootKey}${chordKey} inv${step} ${spacing}`;
            const m = [...v.midis];
            if (v.spacing !== spacing) problems.push(`${lbl}: Rückfall auf ${v.spacing}`);
            if (m.length !== 4) problems.push(`${lbl}: ${m.length} Stimmen`);
            if (Math.min(...m) !== m[0]) problems.push(`${lbl}: Bass nicht tiefster Ton`);
            if (((m[0] - rootMidi - offsets[step]) % 12 + 12) % 12 !== 0) problems.push(`${lbl}: falscher Basston ${m[0]}`);
            if (JSON.stringify(pcsOf(m)) !== JSON.stringify(chordPcs)) problems.push(`${lbl}: Tonklassen ${pcsOf(m)}`);
            if (offsets.length === 3) {
              const bassPc = ((m[0] % 12) + 12) % 12;
              const doubled = m.slice(1).filter(x => ((x % 12) + 12) % 12 === bassPc).length;
              if (doubled !== 1) problems.push(`${lbl}: Basston nicht genau einmal verdoppelt`);
            } else if (new Set(m.map(x => x % 12)).size !== 4) {
              problems.push(`${lbl}: Vierklang mit Verdopplung`);
            }
            if (Math.max(...m) > 84) problems.push(`${lbl}: über c³ (${m})`);
            if (m[0] < (spacing === "close" ? 55 : 52)) problems.push(`${lbl}: Bass zu tief (${m[0]})`);
            const upper = m.slice(1).sort((a, b) => a - b);
            if (upper[0] - m[0] < 3) problems.push(`${lbl}: Sekunde/Prime über dem Bass (dumpf)`);
            if (spacing === "close" && upper[2] - upper[0] >= 12) problems.push(`${lbl}: enge Lage über eine Oktave`);
            if (spacing === "open") {
              if (upper[2] - upper[0] <= 12) problems.push(`${lbl}: weite Lage nicht über eine Oktave`);
              if (upper[1] - upper[0] > 12 || upper[2] - upper[1] > 12) problems.push(`${lbl}: Nachbarstimmen > Oktave`);
            }
            if (step > 0 && !v.slashTitle.includes("/")) problems.push(`${lbl}: Titel ohne Bass (${v.slashTitle})`);
            if (!Array.isArray(v.degrees) || v.degrees.length !== 4) problems.push(`${lbl}: Tonstufen fehlen`);
          }
        }
      }
    }
    assert.deepEqual(problems.slice(0, 20), [], problems.slice(0, 20).join("\n"));

    // Generator: Stufen 1–3 dreistimmig wie bisher, 4 inkl. vermindert, 5/6 vierstimmig eng/weit
    for (let lvl = 1; lvl <= 6; lvl++) {
      state.setMode("chord-inversions");
      state.setChordInversionDifficulty(lvl);
      for (let i = 0; i < 12; i++) {
        state.settings.chordRoot = String(i);
        sb.generateExercise();
        const ex = state.currentExercise;
        assert.ok(levels[lvl].chordKeys.includes(ex.chordKey));
        assert.ok(levels[lvl].choices.includes(ex.targetItem.key));
        const expected = levels[lvl].voicing || "triad";
        assert.equal(ex.voicing, expected);
        if (expected === "triad") {
          const old = sb.buildChordInversionNotes(ex.targetItem.rootMidi, ex.chordKey, ex.targetItem.stepIndex, ex.rootKey);
          assert.deepEqual([...ex.targetItem.notes], [...old.notes], `Stufe ${lvl}: Klang wie bisher`);
        } else {
          assert.equal(ex.targetItem.notes.length, 4);
        }
        assert.equal(sb.noteToMidi(ex.targetItem.notes[0]), ex.targetItem.bassMidi);
      }
      const btnKey = sb.getExerciseNodeKey({ dataset: { launchChord: "chord-inversions", chordLvl: String(lvl) } });
      assert.equal(btnKey, `chord-inversions:${lvl}`);
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), btnKey);
      assert.equal(sb.getExerciseStreakScopeKey(), `chord-inversions:${lvl}`, "Streak je Stufe (vorher immer „undefined“)");
    }
  });

  t.test("Akkordtyp + Stellung: Antwortmengen, Teil-Auswertung, Gedächtnis, Fortschritt & Streak", (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    state.currentView = "exercise";
    state.settings.autoNextAfterCorrect = false;
    const levels = getLex("CHORD_TYPE_INVERSION_LEVELS");
    const chords = getLex("HARMONIC_DATA").chords;
    const spec = getLex("EXERCISE_MODE_REGISTRY")["chord-type-inversion"];
    assert.equal(spec.category, "chords");
    assert.deepEqual([...spec.levels], [1, 2, 3, 4]);
    assert.equal(spec.explorerMaxLevel, null);
    assert.equal(spec.dailyRoundLevels, null);
    assert.equal(spec.supportsBpm, false);
    assert.equal(getLex("EXPLORER_MODE_POLICY").maxLevelsByMode["chord-type-inversion"], undefined);
    assert.ok(getLex("CHORD_ROOT_MODES").includes("chord-type-inversion"));

    for (const lvl of [1, 2, 3, 4]) {
      const cfg = levels[lvl];
      // Nur hörbar eindeutige Typen: kein übermäßig, kein °7, keine Sixte ajoutée
      for (const banned of ["aug", "dim7", "6", "m6"]) assert.ok(!cfg.chordKeys.includes(banned), `L${lvl} ohne ${banned}`);
      for (const key of cfg.choices) {
        const p = sb.parseChordTypeInversionKey(key);
        assert.ok(p, `L${lvl}: ungültiger Schlüssel ${key}`);
        assert.ok(p.stepIndex < chords[p.chordKey].offsets.length, `L${lvl}: ${key} unmöglich`);
      }
      const expectedCount = cfg.chordKeys.reduce((n, k) => n + chords[k].offsets.length, 0);
      assert.equal(cfg.choices.length, expectedCount);
      assert.equal(new Set(cfg.choices).size, cfg.choices.length);

      // Jede Kombination klingt anders (gleicher Grundton, gleiche Lage → verschiedene Klänge)
      for (const spacing of cfg.voicings) {
        const sounds = new Set(cfg.choices.map(key => {
          const p = sb.parseChordTypeInversionKey(key);
          const v = sb.buildChordVoicingForSpacing(60, p.chordKey, p.stepIndex, spacing, "C");
          return `${v.midis[0] % 12}|${pcsOf(v.midis).join(",")}`;
        }));
        assert.equal(sounds.size, cfg.choices.length, `L${lvl} ${spacing}: zwei Antworten klingen gleich`);
      }

      state.setMode("chord-type-inversion");
      state.setChordTypeInversionDifficulty(lvl);
      for (let i = 0; i < 16; i++) {
        state.settings.chordRoot = String(i % 12);
        sb.generateExercise();
        const ex = state.currentExercise;
        assert.equal(ex.type, "chord-type-inversion");
        assert.deepEqual([...ex.choices], [...cfg.choices]);
        assert.deepEqual([...ex.typeChoices], [...cfg.chordKeys]);
        assert.deepEqual([...ex.inversionChoices], [...cfg.inversionKeys]);
        assert.ok(cfg.choices.includes(ex.targetItem.key));
        assert.equal(ex.reviewScope, "chord-type-inversion");
        assert.equal(ex.reviewKey, ex.targetItem.key);
        assert.ok(cfg.voicings.includes(ex.voicing));
        const p = sb.parseChordTypeInversionKey(ex.targetItem.key);
        const v = sb.buildChordVoicingForSpacing(ex.targetItem.rootMidi, p.chordKey, p.stepIndex, ex.voicing, ex.rootKey);
        assert.deepEqual([...ex.targetItem.notes], [...v.notes]);
        assert.equal(ex.targetItem.symbol, ex.targetItem.slashTitle);
        assert.ok(!/undefined|NaN/.test(JSON.stringify(ex.bars)));
      }
      const btnKey = sb.getExerciseNodeKey({ dataset: { launchChord: "chord-type-inversion", chordLvl: String(lvl) } });
      assert.equal(btnKey, `chord-type-inversion:${lvl}`);
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), btnKey);
      assert.ok(getLex("LEVEL_STATS_KEY_RE").test(btnKey));
      assert.equal(sb.getExerciseStreakScopeKey(), btnKey);
      assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchChord: "chord-type-inversion", chordLvl: String(lvl) } }, "chords"), false);
    }

    // Zweiteilige Eingabe: erst beide Teile, dann Auswertung; unmögliche Paare gesperrt
    state.setMode("chord-type-inversion");
    state.setChordTypeInversionDifficulty(4);
    sb.generateExercise();
    const ex = state.currentExercise;
    const target = sb.parseChordTypeInversionKey(ex.targetItem.key);
    const calls = [];
    const realHandle = sb.handleAnswer;
    sb.handleAnswer = (key, btn, opts) => { calls.push(key); return realHandle(key, btn, opts); };
    const pick = sb.getChordComboPick(ex);
    assert.equal(sb.isChordComboTileBlocked("inv", "inv3", { type: "maj", inv: null }), true, "Dreiklang + 3. Umkehrung gesperrt");
    assert.equal(sb.isChordComboTileBlocked("type", "min", { type: null, inv: "inv3" }), true);
    assert.equal(sb.isChordComboTileBlocked("type", "m7", { type: null, inv: "inv3" }), false);

    // Falsche Stellung, richtiger Typ
    const wrongInv = ex.inversionChoices.find(k => k !== target.inversionKey
      && getLex("HARMONIC_DATA").chordInversions[k].stepIndex < chords[target.chordKey].offsets.length);
    sb.handleChordComboTileClick(ex, "type", target.chordKey, null, null);
    assert.equal(calls.length, 0, "Nach einem Teil noch keine Auswertung");
    assert.equal(pick.type, target.chordKey);
    sb.handleChordComboTileClick(ex, "inv", wrongInv, null, null);
    assert.deepEqual(calls, [`${target.chordKey}|${wrongInv}`]);
    assert.ok(!ex.isSolved, "Falsche Kombination löst die Aufgabe nicht");
    assert.equal(state.wrongAnswerData.chosen.key, `${target.chordKey}|${wrongInv}`);
    assert.equal(state.wrongAnswerData.chosen.chordKey, target.chordKey);
    assert.equal(pick.type, target.chordKey, "Richtiger Teil bleibt gewählt");
    assert.equal(pick.inv, null, "Falscher Teil wird abgewählt");
    assert.equal(ex.reviewMissed, true);
    const confusions = state.profile.reviewConfusions["chord-type-inversion"] || {};
    assert.ok(Object.keys(confusions).includes(`${ex.targetItem.key}>${target.chordKey}|${wrongInv}`), "Verwechslung mit kombiniertem Schlüssel gemerkt");
    const bucket = getLex("sessionReviewMemory").get("chord-type-inversion");
    assert.ok(bucket && bucket.has(ex.targetItem.key), "Sitzungs-Gedächtnis kennt die Aufgabe");
    // „Warum?“: gleicher Typ → Vergleich der Stellungen statt der Akkordfarben
    assert.equal(JSON.stringify(sb.getWhySoundPick(ex)), JSON.stringify({ kind: "inversion", targetKey: target.inversionKey, chosenKey: wrongInv }));

    // Jetzt die richtige Stellung → gelöst
    sb.handleChordComboTileClick(ex, "inv", target.inversionKey, null, null);
    assert.equal(calls[calls.length - 1], ex.targetItem.key);
    assert.equal(ex.isSolved, true);
    // Nach dem Lösen nimmt die Aufgabe keine Eingaben mehr an
    sb.handleChordComboTileClick(ex, "type", target.chordKey, null, null);
    assert.equal(calls.length, 2);
    sb.handleAnswer = realHandle;

    // Falscher Typ → „Warum?“ vergleicht die Akkordtypen
    sb.generateExercise();
    const ex2 = state.currentExercise;
    const t2 = sb.parseChordTypeInversionKey(ex2.targetItem.key);
    const otherType = ex2.typeChoices.find(k => k !== t2.chordKey && chords[k].offsets.length > t2.stepIndex);
    sb.handleAnswer(`${otherType}|${t2.inversionKey}`, null);
    assert.equal(sb.getChordComboPick(ex2).inv, t2.inversionKey);
    assert.equal(sb.getChordComboPick(ex2).type, null);
    assert.equal(sb.canShowWhySound(ex2), true);
    assert.ok(sb.buildWhySoundCard("chord", ex2.targetItem.key, ex2).title);

    // Antwortkacheln: zwei Gruppen mit Typ- und Stellungs-Kacheln
    const grid = sb.document.createElement("div");
    sb.renderChordComboChoiceGrid(ex2, grid);
    const nodes = walk(grid);
    const typeTiles = nodes.filter(n => n.dataset && n.dataset.comboPart === "type");
    const invTiles = nodes.filter(n => n.dataset && n.dataset.comboPart === "inv");
    assert.deepEqual(typeTiles.map(n => n.dataset.comboKey), [...ex2.typeChoices]);
    assert.deepEqual(invTiles.map(n => n.dataset.comboKey), [...ex2.inversionChoices]);
    assert.ok(nodes.filter(n => n.getAttribute && n.getAttribute("role") === "group").length === 2);
    assert.equal(grid.style.getPropertyValue("--max-cols"), "4");
  });

  t.test("Akkordtyp + Stellung & neue Stufen: Speichern, Mix, Hausaufgabe, Fokus-Drill, Prüfung, Lernpfade", (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    // Übungsstand
    state.setMode("chord-type-inversion");
    state.setChordTypeInversionDifficulty(3);
    state.settings.chordRoot = "random";
    sb.rememberPracticeProgress();
    const saved = { ...state.profile.practice };
    assert.equal(saved.mode, "chord-type-inversion");
    assert.equal(saved.chordTypeInversionDifficulty, 3);
    state.setMode("cadence");
    state.setChordTypeInversionDifficulty(1);
    state.settings.chordRoot = "0";
    sb.applyPracticeProgressToSettings(saved, { resetMissing: true });
    assert.equal(state.settings.mode, "chord-type-inversion");
    assert.equal(state.settings.chordTypeInversionDifficulty, 3);
    assert.equal(state.settings.chordRoot, "random");
    assert.equal(getLex("PRACTICE_LEVEL_KEYS").chordTypeInversionDifficulty !== undefined, true);
    // Ungültige Stufe wird beim Laden verworfen
    const cleaned = sb.sanitizePracticeProgress({ mode: "chord-type-inversion", chordTypeInversionDifficulty: 9 });
    assert.notEqual(cleaned.chordTypeInversionDifficulty, 9);

    // Hausaufgaben-Link & Mix (inkl. Grundton) für neuen Modus und neue Stufen
    for (const [mode, level] of [["chord-type-inversion", 4], ["chord-inversions", 6], ["interval-chords", 5], ["chord-arp-down", 5]]) {
      const parsed = sb.parseHomeworkHash(sb.encodeHomeworkHash({ mode, level, chordRoot: "random" }));
      assert.equal(parsed.mode, mode);
      assert.equal(parsed.level, level);
      assert.equal(parsed.chordRoot, "random");
      sb.applyFullExerciseConfigToState(parsed);
      assert.equal(state.settings.mode, mode);
      assert.equal(sb.getExerciseModeCurrentLevel(mode), level);
      assert.equal(state.settings.chordRoot, "random");
      const label = sb.getLevelDisplayForMix(mode, level);
      assert.ok(label.includes(String(level)) && !/undefined/.test(label), `Mix-Beschriftung ${mode} ${level}: ${label}`);
      const cfg = sb.sanitizeExerciseConfig({ mode, level });
      assert.equal(cfg.level, level);
      assert.equal(cfg.bpm, 0);
    }
    state.setMode("chord-type-inversion");
    state.setChordTypeInversionDifficulty(2);
    assert.equal(state.getModeSummaryText(true), "Akkordtyp + Stellung • Stufe 2 (Dreiklänge vierstimmig)");
    state.setMode("chord-inversions");
    state.setChordInversionDifficulty(5);
    assert.ok(state.getModeSummaryText(false).includes("enge Lage"));

    // Fokus-Drill
    const focus = sb.getFocusScopeConfig("chord-type-inversion");
    assert.deepEqual(focus.levels, [1, 2, 3, 4]);
    state.setMode("cadence");
    assert.equal(sb.getFocusDrillLevel("chord-type-inversion", ["min|inv1", "dim|inv1"]), 1);
    assert.equal(sb.getFocusDrillLevel("chord-type-inversion", ["m7|inv3", "7|inv3"]), 3);
    assert.equal(sb.getFocusDrillLevel("chord-type-inversion", ["m7|inv3", "min|inv1"]), 4);
    assert.ok(sb.getFocusScopeConfig("interval-chords").levels.includes(5));
    assert.equal(sb.getFocusDrillLevel("interval-chords", ["6", "m6"]), 5);

    // Bestehende Akkord-Prüfungsvorlagen bleiben unverändert
    const presets = getLex("EXAM_CATEGORY_LEVELS").chords.presets;
    const byId = id => presets.find(p => p.id === id);
    const oldModes = ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"];
    [[1, 1, "fixed"], [2, 2, "easy"], [3, 3, "easy"], [3, 3, "all"]].forEach(([cd, ci, km], i) => {
      const p = byId(`chords_l${i + 1}`);
      assert.deepEqual([...p.modes], oldModes);
      assert.deepEqual({ ...p.apply }, { chordDifficulty: cd, chordInversionDifficulty: ci, keyMode: km });
      assert.equal(p.examGroup, undefined);
    });
    [1, 2, 3, 4].forEach(n => {
      const p = byId(`midi_chord_l${n}`);
      assert.deepEqual([...p.modes], ["midi-chord"]);
      assert.deepEqual({ ...p.apply }, { midiChordDifficulty: n });
    });
    // Neue prüfungsnahe Vorlagen: eigener Abschnitt, im Entdecker-Modus ausgeblendet
    for (const id of ["chords_exam_spectrum", "chords_exam_type_inv_triads", "chords_exam_type_inv_all"]) {
      assert.equal(byId(id).examGroup, "range");
    }
    state.settings.explorerMode = true;
    assert.ok(sb.filterExplorerExamPresets("chords", presets).every(p => p.examGroup !== "range"));
    state.settings.explorerMode = false;

    // Prüfung „Drei- und Vierklänge: Typ + Stellung“: Antwort, Protokoll & Rückschau-Snapshot
    sb.startCategoryExam("chords", "chords_exam_type_inv_all");
    assert.equal(state.exam.active, true);
    assert.equal(state.currentExercise.type, "chord-type-inversion");
    assert.equal(state.settings.chordTypeInversionDifficulty, 4);
    const exEx = state.currentExercise;
    const wrong = exEx.choices.find(k => k !== exEx.targetItem.key);
    sb.handleAnswer(wrong, null);
    const entry = state.exam.questions[state.exam.questions.length - 1];
    assert.ok(entry, "Prüfungsantwort protokolliert");
    assert.equal(entry.status, "wrong");
    assert.equal(entry.chosenKey, wrong);
    assert.equal(entry.audioSnapshot.type, "chord-type-inversion");
    assert.equal(entry.audioSnapshot.voicing, exEx.voicing);
    assert.ok(entry.chosenLabel.includes("·"), `Rückschau-Text: ${entry.chosenLabel}`);
    assert.equal(sb.getChordComboPick(exEx).type, null, "In der Prüfung keine Teil-Hilfe");
    sb.cleanupActiveExamState();

    // B10 ergänzt in D3 die verminderten Dreiklänge, im Hochschulpfad die vierstimmigen Lagen.
    const steps = getLex("LEARNING_PATHS").flatMap(p => sb.getLearningPathSteps(p).map(e => e.step)).filter(s => s.mode === "chord-inversions");
    assert.deepEqual(Array.from(steps, s => s.level), [1, 4, 2, 2, 3, 5, 6]);
  });

  t.test("Wiedergabe: vierstimmige Lagen, Typ + Stellung, Fehlervergleich, Rückschau, Nur-Hören & Abbruch", async (ctx) => {
    const { state, timers, engine, spy } = setupPlayback(ctx);
    const steps = () => spy.soundCalls().filter(c => c.name === "playStep");

    // 1. Typ + Stellung (weite Lage): Blockakkord genau mit den Aufgabentönen
    state.setMode("chord-type-inversion");
    state.setChordTypeInversionDifficulty(4);
    sb.generateExercise();
    let ex = state.currentExercise;
    spy.reset();
    await sb.playSequence();
    timers.runAll({ maxMs: 20000 });
    assert.equal(steps().length, 1);
    assert.deepEqual([...steps()[0].args[0]], [...ex.targetItem.notes]);
    assert.equal(state.isPlaying, false);

    // Abbruch direkt nach dem Start: danach plant kein Timer mehr Klang
    spy.reset();
    await sb.playSequence();
    sb.stopPlayback();
    assert.equal(engine.activeTimers.length, 0);
    spy.reset();
    timers.advance(20000);
    assert.deepEqual(spy.soundCalls().map(c => c.name), []);

    // 2. Fehlervergleich: eigene Wahl in derselben Lage über demselben Grundton
    const target = sb.parseChordTypeInversionKey(ex.targetItem.key);
    const wrongKey = ex.choices.find(k => sb.parseChordTypeInversionKey(k).chordKey !== target.chordKey);
    sb.handleAnswer(wrongKey, null);
    spy.reset();
    sb.playWrongAnswerCompareSide("chosen");
    timers.runAll({ maxMs: 20000 });
    const wp = sb.parseChordTypeInversionKey(wrongKey);
    const expectedChosen = sb.buildChordVoicingForSpacing(ex.targetItem.rootMidi, wp.chordKey, wp.stepIndex, ex.voicing, ex.rootKey).notes;
    assert.deepEqual([...steps()[0].args[0]], [...expectedChosen]);
    spy.reset();
    sb.playWrongAnswerCompareSide("target");
    timers.runAll({ maxMs: 20000 });
    assert.deepEqual([...steps()[0].args[0]], [...ex.targetItem.notes]);
    // Basston-Knopf der Diagnose-Karte
    assert.equal(sb.getDiagBassButtonLabel(ex), sb.getDiagBassButtonLabel({ type: "chord-inversions" }));

    // 3. Prüfungs-Rückschau beider Seiten
    const snap = {
      type: "chord-type-inversion", rootMidi: 60, currentKey: "C", voicing: "open",
      targetNotes: sb.buildChordVoicingForSpacing(60, "min", 1, "open", "C").notes,
      targetKey: "min|inv1", chosenKey: "maj|inv2"
    };
    spy.reset();
    sb.playSingleExamReviewSnapshot(snap, "chosen");
    timers.runAll({ maxMs: 20000 });
    assert.deepEqual([...steps()[0].args[0]], [...sb.buildChordVoicingForSpacing(60, "maj", 2, "open", "C").notes]);
    spy.reset();
    sb.playSingleExamReviewSnapshot(snap, "target");
    timers.runAll({ maxMs: 20000 });
    assert.deepEqual([...steps()[0].args[0]], [...snap.targetNotes]);

    // 4. Umkehrungen Stufe 6 (weite Lage): Vergleich in derselben Lage
    state.setMode("chord-inversions");
    state.setChordInversionDifficulty(6);
    sb.generateExercise();
    ex = state.currentExercise;
    const wrongInv = ex.choices.find(k => k !== ex.targetItem.key);
    sb.handleAnswer(wrongInv, null);
    spy.reset();
    sb.playWrongAnswerCompareSide("chosen");
    timers.runAll({ maxMs: 20000 });
    const invStep = getLex("HARMONIC_DATA").chordInversions[wrongInv].stepIndex;
    assert.deepEqual([...steps()[0].args[0]], [...sb.buildFourVoiceChordVoicing(ex.targetItem.rootMidi, ex.chordKey, invStep, "open", ex.rootKey).notes]);

    // 5. Akkordtypen Stufe 5: Vergleich vierstimmig (Dreiklang mit Grundton-Verdopplung), Rückschau ebenso
    state.setMode("interval-chords");
    state.setChordDifficulty(5);
    let guard = 0;
    do { sb.generateExercise(); guard++; } while (state.currentExercise.targetItem.key === "maj" && guard < 50);
    ex = state.currentExercise;
    sb.handleAnswer("maj", null);
    spy.reset();
    sb.playWrongAnswerCompareSide("chosen");
    timers.runAll({ maxMs: 20000 });
    const rootMidi = ex.targetItem.rootMidi;
    assert.deepEqual([...steps()[0].args[0]], [0, 4, 7, 12].map(o => sb.midiToNote(rootMidi + o)));
    spy.reset();
    sb.playSingleExamReviewSnapshot({ type: "interval-chords", rootMidi: 60, chordLevel: 5, targetNotes: ["C4", "E4", "G4", "A4"], targetKey: "6", chosenKey: "min", activeBpm: 90 }, "chosen");
    timers.runAll({ maxMs: 20000 });
    assert.deepEqual([...steps()[0].args[0]], ["C4", "D#4", "G4", "C5"]);

    // 6. Nur-Hören: Typ + Stellung spielt, löst sich selbst auf und läuft weiter – Stopp beendet alles
    state.setMode("chord-type-inversion");
    state.setChordTypeInversionDifficulty(2);
    sb.generateExercise();
    const firstEx = state.currentExercise;
    spy.reset();
    sb.setListenOnlyMode(true);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    timers.advance(15000);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    assert.ok(steps().length >= 1, "Nur-Hören spielt die Aufgabe");
    assert.ok(firstEx.isSolved || state.currentExercise !== firstEx, "Nur-Hören deckt die Lösung auf");
    assert.ok(!firstEx.reviewMissed, "Nur-Hören zählt nicht als Fehler");
    sb.setListenOnlyMode(false);
    sb.stopAllAudioSessionsForBackground();
    spy.reset();
    timers.advance(30000);
    assert.deepEqual(spy.soundCalls().map(c => c.name), [], "Nach Stopp keine nachlaufenden Töne");
  });

  // ---------- Grundton in drei Schritten ----------

  const ENTRY = getLex("CHORD_ENTRY_LEVEL");
  const ENTRY_MODES = ["chord-arp-up", "chord-arp-down", "interval-chords"];

  function setupEntry(ctx, mode = "chord-arp-up", solved = 0) {
    const state = ctx.resetAppState();
    ctx.dom().el("appToast").classList.add("hidden");
    ctx.dom().el("welcomeOnboarding").classList.add("hidden");
    state.settings.mode = mode;
    state.settings.chordDifficulty = ENTRY;
    state.profile.chordRootChangeSeen = true;
    if (solved) state.profile.levelStats = { [`${mode}:${ENTRY}`]: [solved, 0, 1, 1, 0, 0, 0, 0] };
    return state;
  }
  const drawRoots = (state, count = 240) => {
    const roots = Array.from({ length: count }, () => {
      sb.generateExercise();
      return state.currentKey;
    });
    return { all: [...new Set(roots)].sort().join(), repeats: roots.some((r, i) => i && r === roots[i - 1]) };
  };
  const ALL_ROOTS = Object.keys(getLex("HARMONIC_DATA").roots).sort().join();

  t.test("Grundton der Akkorde: erst nur C, nach 5 Aufgaben C, F und G, nach 15 alle Grundtöne", { tier: "fast" }, ctx => {
    for (const mode of ENTRY_MODES) {
      for (const [solved, expected] of [[0, "C"], [4, "C"], [5, "C,F,G"], [14, "C,F,G"], [15, ALL_ROOTS], [75, ALL_ROOTS]]) {
        const { all, repeats } = drawRoots(setupEntry(ctx, mode, solved));
        assert.equal(all, expected, `${mode} nach ${solved}`);
        assert.equal(repeats, expected === "C", `${mode} nach ${solved}: jede Aufgabe ein anderer Grundton`);
      }
    }
    // Eine andere Spielweise fängt nicht wieder bei C an
    const state = setupEntry(ctx, "chord-arp-up", 15);
    state.settings.mode = "interval-chords";
    assert.equal(drawRoots(state).all, ALL_ROOTS);
    // Wer mit Stufe 1 beginnt, bekommt dieselbe Einführung. Wer im Einstieg weiter ist, beginnt dort nicht wieder bei C
    for (const mode of ENTRY_MODES) {
      for (const level of [1, 2, 3, 4, 5]) {
        for (const [key, solved, expected] of [[`${mode}:${level}`, 4, "C"], [`${mode}:${level}`, 5, "C,F,G"], [`chord-arp-up:${ENTRY}`, 15, ALL_ROOTS]]) {
          const later = setupEntry(ctx, mode);
          later.settings.chordDifficulty = level;
          later.profile.levelStats = { [key]: [solved, 0, 1, 1, 0, 0, 0, 0] };
          assert.equal(drawRoots(later).all, expected, `${mode} L${level}, ${key} nach ${solved}`);
        }
      }
    }
    // Wer eine höhere Stufe sicher kann oder den Kurztest bestanden hat, ebenso wenig
    const known = setupEntry(ctx);
    known.profile.levelStats = { "chord-arp-up:1": [40, 1048575, 1, 2, 1, 0, 0, 0] };
    assert.equal(drawRoots(known).all, ALL_ROOTS);
    const checked = setupEntry(ctx);
    checked.profile.pathChecks = { [`chord-arp-up:${ENTRY}`]: [1, 20] };
    assert.equal(drawRoots(checked).all, ALL_ROOTS);
  });

  t.test("Grundton der Akkorde: selbst gewählter Grundton bleibt, Umkehrungen und Jazz bleiben bei C, Prüfungen unverändert", { tier: "fast" }, ctx => {
    for (const [setting, expected] of [["C", "C"], ["2", "D"], ["random", ALL_ROOTS]]) {
      const state = setupEntry(ctx, "chord-arp-up", 30);
      state.settings.chordRoot = setting;
      assert.equal(drawRoots(state).all, expected);
    }
    const state = setupEntry(ctx, "chord-arp-up", 30);
    for (const mode of ["chord-inversions", "chord-type-inversion", "jazz-voicings"]) {
      state.settings.mode = mode;
      for (const setting of ["0", "C"]) {
        state.settings.chordRoot = setting;
        assert.equal(drawRoots(state, 40).all, "C", mode);
      }
    }
    state.settings.mode = "chord-arp-up";
    state.settings.chordRoot = "0";
    state.settings.keyMode = "fixed";
    state.exam = { ...state.exam, active: true };
    assert.equal(sb.resolveChordExerciseKey({}), null, "Prüfungen richten sich nach der Tonart der Stufe");
    state.exam.active = false;

    // Festes C geht in Mixe und Hausaufgaben mit, der Standard steht dort nicht
    const config = chordRoot => sb.sanitizeExerciseConfig({ mode: "chord-arp-up", level: ENTRY, chordRoot });
    assert.equal(config("0").chordRoot, undefined);
    assert.equal(config("C").chordRoot, "C");
    assert.equal(sb.parseHomeworkHash(sb.encodeHomeworkHash(config("C"))).chordRoot, "C");
    assert.equal(sb.sanitizePracticeProgress({ mode: "chord-arp-up", chordRoot: "C" }).chordRoot, "C");
    assert.deepEqual(["0", "C", "2", "random"].map(value => sb.getChordRootSettingLabel(value)), ["Automatisch", "C", "D", "Zufall"]);
  });

  t.test("Grundton der Akkorde: Der wechselnde Grundton wird genau einmal angekündigt, vor dem Klang", { tier: "standard" }, ctx => {
    const state = setupEntry(ctx, "chord-arp-up", 4);
    state.profile.chordRootChangeSeen = false;
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("appToast").classList.add("hidden");
    sb.setModalVisibility(null);
    const toasts = [];
    const saved = { showAppToast: sb.showAppToast, playSequence: sb.playSequence };
    let plays = 0;
    sb.showAppToast = msg => toasts.push(msg);
    sb.playSequence = () => { plays += 1; };
    // Solange die Ankündigung nicht passt, bleibt es bei C
    const staysOnC = label => {
      assert.equal(drawRoots(state, 12).all, "C", label);
      assert.equal(toasts.length, 0, label);
    };
    try {
      state.currentView = "exercise";
      staysOnC("vor der sechsten Aufgabe");
      state.profile.levelStats[`chord-arp-up:${ENTRY}`][0] = 5;
      state.currentView = "home";
      staysOnC("außerhalb der Übung");
      state.currentView = "exercise";
      dom.el("appToast").classList.remove("hidden");
      staysOnC("unter einer anderen Meldung");
      dom.el("appToast").classList.add("hidden");
      staysOnC("solange „Grundton wählbar“ aussteht");
      state.profile.chordRootHintSeen = true;
      state.settings.chordRoot = "2";
      sb.generateExercise();
      assert.equal(toasts.length, 0, "nicht bei selbst gewähltem Grundton");
      state.currentKey = "C";
      state.settings.chordRoot = "0";
      sb.generateExercise();
      assert.equal(toasts.length, 1);
      assert.match(toasts[0], /Ab jetzt wechselt der Grundton/);
      assert.equal(state.profile.chordRootChangeSeen, true);
      assert.equal(sb.sanitizeUserProfile(state.profile).chordRootChangeSeen, true, "gilt auch nach einem Neustart");
      sb.playNextExercise();
      assert.equal(plays, 0, "erst lesen");
      timers.advance(getLex("ROOT_CHANGE_READ_MS") + 10);
      assert.equal(plays, 1);
      sb.generateExercise();
      assert.equal(toasts.length, 1);
      sb.playNextExercise();
      assert.equal(plays, 2, "danach ohne Wartezeit");

      // Ab Stufe 1 gibt es mehr als Dur und Moll
      state.settings.chordDifficulty = 1;
      state.profile.chordRootChangeSeen = false;
      state.currentKey = "C";
      sb.generateExercise();
      assert.equal(toasts.length, 2);
      assert.match(toasts[1], /Achte nur auf den Klang des Akkords/);
    } finally {
      Object.assign(sb, saved);
    }
  });
};
