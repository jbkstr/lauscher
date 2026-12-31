// Tonnamen: Jeder Ton steht auf dem Stammton, den Intervall, Akkord oder Leiter verlangen (kleine Terz über As = Ces, nicht H).
// Geprüft wird nur, was auf dem Bildschirm steht, in deutscher und internationaler Schreibweise.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  const PCS = [0, 2, 4, 5, 7, 9, 11]; // C D E F G A H
  const NOTATIONS = ["de", "intl"];
  const GERMAN_ACCIDENTALS = { "": 0, is: 1, isis: 2, es: -1, s: -1, eses: -2, ses: -2, sas: -2 };
  const pcOf = midi => ((midi % 12) + 12) % 12;

  /** „Fisis4“, „B♭♭“ oder „Ab3“ → { letter: 0 … 6, acc, pc, octave } */
  function parseName(name, notation) {
    const m = /^([A-H])([a-z♯♭#]*)(-?\d+)?$/.exec(name);
    assert.ok(m, `Tonname „${name}“`);
    let letter = "CDEFGAB".indexOf(m[1]);
    let acc;
    if (notation === "de") {
      if (m[1] === "H") letter = 6;
      acc = name.startsWith("B") ? -1 : GERMAN_ACCIDENTALS[m[2]];
    } else {
      acc = /[♯#]/.test(m[2]) ? m[2].length : 0 - m[2].length;
    }
    assert.ok(letter >= 0 && Number.isInteger(acc), `Tonname „${name}“ (${notation})`);
    return { letter, acc, pc: pcOf(PCS[letter] + acc), octave: m[3] === undefined ? null : Number(m[3]) };
  }

  /** Name trifft die Tonhöhe (samt Oktave, falls angegeben) und den verlangten Stammton. */
  function checkName(name, midi, letter, notation, id) {
    const p = parseName(name, notation);
    assert.equal(p.pc, pcOf(midi), `${id}: „${name}“ trifft die Tonhöhe nicht`);
    if (p.octave !== null) assert.equal((p.octave + 1) * 12 + PCS[p.letter] + p.acc, midi, `${id}: Oktave von „${name}“`);
    if (letter !== null) assert.equal(p.letter, ((letter % 7) + 7) % 7, `${id}: „${name}“ steht auf dem falschen Stammton`);
    return p;
  }

  /** Alle Aufgaben einer Stufe: so lange erzeugen, bis `count` verschiedene da waren. */
  function collect(state, count, keyOf) {
    const seen = new Map();
    for (let i = 0; i < 20000 && seen.size < count; i++) {
      sb.generateExercise();
      const ex = state.currentExercise;
      const key = keyOf(ex);
      if (!seen.has(key)) seen.set(key, ex);
    }
    assert.equal(seen.size, count, `${state.settings.mode}: nicht alle Aufgaben gesehen`);
    return seen;
  }

  t.suite("note-names");

  t.test("„Tonleitern & Modi spielen“: Jede siebentönige Leiter nutzt sieben verschiedene Stammtöne", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.mode = "midi-scale";
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      for (const [level, count] of [[1, 12], [2, 42], [3, 132]]) {
        state.settings.midiScaleDifficulty = level;
        for (const [title, ex] of collect(state, count, e => e.midiTask.scaleTitle)) {
          const task = ex.midiTask;
          const root = parseName(task.rootName, notation);
          const degrees = { 8: [1, 2, 3, 4, 5, 6, 7, 8], 6: task.scaleKey === "pent_major" ? [1, 2, 3, 5, 6, 8] : [1, 3, 4, 5, 7, 8] }[task.scaleNoteNames.length];
          const letters = task.scaleNoteNames.map((name, i) =>
            checkName(name, task.scaleMidis[i], root.letter + degrees[i] - 1, notation, `${title}, Ton ${i + 1}`).letter);
          assert.equal(new Set(letters).size, degrees.length - 1, `${title}: Stammtöne doppelt`);
          // Gespielte Töne heißen genauso wie in der Lösung
          task.scaleMidis.forEach((midi, i) => {
            assert.equal(sb.formatMidiPlayNote(midi, { task, reveal: true }).replace(/-?\d+$/, ""), task.scaleNoteNames[i], title);
          });
        }
      }
    }
  });

  t.test("Wählt die App den Grundton, nimmt sie die einfachere Tonart (cis- statt des-Moll)", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.mode = "midi-scale";
    state.settings.midiScaleDifficulty = 3;
    const scales = [...collect(state, 132, e => e.midiTask.scaleTitle).values()].map(ex => ex.midiTask);
    const nameOf = (pc, scaleKey) => scales.find(task => task.rootPc === pc && task.scaleKey === scaleKey).scaleNoteNames.join(" ");
    assert.equal(nameOf(1, "aeolian"), "Cis Dis E Fis Gis A H Cis");
    assert.equal(nameOf(1, "ionian"), "Des Es F Ges As B C Des");
    assert.equal(nameOf(3, "aeolian"), "Es F Ges As B Ces Des Es", "Gleichstand: es-Moll wie im Rest der App");
    assert.equal(nameOf(4, "aeolian"), "E Fis G A H C D E");
    assert.equal(nameOf(6, "lydian"), "Ges As B C Des Es F Ges");
    assert.equal(nameOf(7, "harm_minor"), "G A B C D Es Fis G");
    assert.equal(nameOf(8, "harm_minor"), "Gis Ais H Cis Dis E Fisis Gis", "heißt wie die Tonart gis-Moll");
    // Doppelvorzeichen nur dort, wo die Tonart selbst eines hat: der Leitton in gis-Moll
    const doubles = scales.filter(task => task.scaleNoteNames.some(n => Math.abs(parseName(n, "de").acc) > 1)).map(task => task.scaleTitle);
    assert.deepEqual(doubles.sort(), ["gis-Moll harmonisch", "gis-Moll melodisch"]);
  });

  t.test("„Akkorde greifen“: Terz, Quinte und Septime je zwei Stammtöne höher, Kachel, Text und gespielte Töne gleich", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.mode = "midi-chord";
    const definitions = getLex("MIDI_CHORD_DEFINITIONS");
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      for (const [level, count] of [[1, 14], [2, 48], [3, 42], [4, 48]]) {
        state.settings.midiChordDifficulty = level;
        for (const [title, ex] of collect(state, count, e => e.midiTask.chordLabel)) {
          const task = ex.midiTask;
          const def = definitions[task.qualityKey];
          const names = task.toneNamesDisplay.split(" – ");
          const rootIdx = task.targetMidis.findIndex(m => def.intervals.every(iv => task.targetMidis.some(x => pcOf(x - m) === iv)));
          const root = parseName(names[rootIdx], notation);
          assert.ok(title.startsWith(names[rootIdx]), `${title}: Grundton ${names[rootIdx]}`);
          names.forEach((name, i) => {
            const midi = task.targetMidis[i];
            const third = def.intervals.indexOf(pcOf(midi - task.targetMidis[rootIdx]));
            checkName(name, midi, root.letter + 2 * third, notation, `${title}: ${task.toneNamesDisplay}`);
            assert.equal(sb.formatMidiPlayNote(midi, { task, reveal: true }).replace(/-?\d+$/, ""), name, `${title}: Kachel`);
          });
          assert.ok(names.every(n => Math.abs(parseName(n, notation).acc) < 2) || task.qualityKey === "aug", `${title}: unnötiges Doppelvorzeichen`);
        }
      }
    }
  });

  t.test("Gespielte Töne in Prüfungen: Vor der Auswertung verrät die Schreibweise nicht, ob ein Ton dazugehört", (ctx) => {
    const state = ctx.resetAppState();
    state.currentExercise = { type: "midi-chord", midiTask: { noteLetters: { 4: 2, 8: 4, 11: 6 } } }; // E-Dur
    const gis = () => sb.formatMidiPlayNote(68);
    assert.equal(gis(), "Gis4", "beim Üben wie in der Lösung");
    state.exam = { active: true, currentAnswered: false, feedbackMode: "instant" };
    assert.equal(gis(), "As4", "wie auf der Taste");
    state.exam.currentAnswered = true;
    assert.equal(gis(), "Gis4");
    state.exam.feedbackMode = "blind";
    assert.equal(gis(), "As4", "Auswertung erst am Ende");
    assert.equal(sb.formatMidiPlayNote(68, { reveal: true }), "Gis4", "Rückschau");
    assert.equal(sb.formatMidiPlayNote(null), "?", "nicht gespielt");
    assert.equal(sb.formatMidiPlayNote(70, { reveal: true }), "B4", "fremder Ton wie auf der Taste");
  });

  t.test("Intervalle hören und spielen: Die Zahl zählt die Stammtöne, der Ausgangston verrät das gesuchte Intervall nicht", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const intervals = getLex("HARMONIC_DATA").intervals;
    const numbersOf = key => (key === "TT" ? [4, 5] : [Number(key.slice(1))]);
    const check = (a, b, key, sign, root, notation, id) => {
      const from = checkName(a, root, null, notation, id);
      const to = checkName(b, root + sign * intervals[key].semitones, null, notation, id);
      const steps = (((to.letter - from.letter) * sign) % 7 + 7) % 7;
      assert.ok(numbersOf(key).some(n => (n - 1) % 7 === steps), `${id}: ${a} → ${b} ist kein Intervall „${key}“`);
    };
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      for (const mode of ["interval-melodic", "interval-melodic-down", "interval-drone", "interval-harmonic"]) {
        const sign = mode === "interval-melodic-down" ? -1 : 1;
        for (const level of [1, 2, 3, 4, 5, 6, 9, 13]) {
          state.settings.mode = mode;
          state.settings.intervalDifficulty = level;
          state.settings.keyMode = "all";
          const rootNames = new Map();
          for (let i = 0; i < ctx.iterations({ fast: 40, standard: 120, deep: 600 }); i++) {
            sb.generateExercise();
            const ex = state.currentExercise;
            const [a, b] = ex.bars.length === 2 ? ex.bars.map(bar => bar.symbol) : ex.bars[0].symbol.split(" + ");
            const id = `${mode} Stufe ${level} (${notation})`;
            check(a, b, ex.targetItem.key, sign, ex.effectiveRootMidi, notation, id);
            const known = rootNames.get(ex.effectiveRootMidi) || a;
            assert.equal(a, known, `${id}: Der Ausgangston heißt je nach Lösung ${a} oder ${known}`);
            rootNames.set(ex.effectiveRootMidi, a);
          }
        }
      }
      for (const direction of ["up", "down"]) {
        state.settings.mode = "midi-interval";
        state.settings.midiIntervalDirection = direction;
        for (const level of [1, 5, 9]) {
          state.settings.midiIntervalDifficulty = level;
          for (let i = 0; i < ctx.iterations({ fast: 40, standard: 150, deep: 600 }); i++) {
            sb.generateExercise();
            const { rootLabel, targetLabel, intervalKey, rootMidi, directionSign } = state.currentExercise.midiTask;
            check(rootLabel, targetLabel, intervalKey, directionSign, rootMidi, notation, `Intervalle spielen ${level} ${direction}`);
          }
        }
      }
    }
  });

  t.test("Übungshilfe Akkorde: Die kleine Klaviatur nennt dieselben Töne wie die Karte, auch beim eigenen Tipp", (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    state.profile.exerciseHints = true;
    const chords = getLex("HARMONIC_DATA").chords;
    const visual = (ex, options) => {
      assert.equal(sb.renderStageChordVisual(ex, options), true);
      const html = sb.document.getElementById("stageIntervalVisual").innerHTML;
      const texts = cls => [...html.matchAll(new RegExp(`<text class="${cls}[^>]*>([^<]*)<`, "g"))].map(m => m[1]);
      return { pill: texts("ivis-pill-text")[0], keys: texts("ikb-key-lbl") };
    };
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      for (const level of [1, 2, 3, 4, 5]) for (let root = 0; root < 12; root++) {
        Object.assign(state.settings, { mode: "interval-chords", chordDifficulty: level, chordRoot: String(root) });
        const seen = new Set();
        for (let i = 0; i < 40; i++) {
          sb.generateExercise();
          const ex = state.currentExercise;
          const { key, rootMidi, displayMain } = ex.targetItem;
          if (seen.has(key)) continue;
          seen.add(key);
          const card = displayMain.replace(/-?\d+|\s\(\w+\)/g, "").split(" · ");
          for (const [, name, key] of displayMain.matchAll(/(\S+)\s\((\w+)\)/g)) assert.equal(parseName(name, notation).pc, parseName(key, notation).pc, displayMain);
          const tones = card.slice(0, chords[key].offsets.length); // Stufe 5 verdoppelt den Grundton
          const solved = visual(ex, { mode: "reveal" });
          assert.ok(solved.pill.endsWith(`• ${tones.join(" · ")}`), `${displayMain}: ${solved.pill}`);
          assert.deepEqual([...solved.keys].sort(), [...tones].sort(), displayMain);

          for (const other of ex.choices.filter(c => c !== key)) {
            const { pill, keys } = visual(ex, { mode: "wrong", chosenDef: { ...sb.getLocalizedChordDef(other), key: other } });
            const names = pill.slice(pill.lastIndexOf("(") + 1, -1).split(" · ");
            const letter = parseName(card[0], notation).letter;
            const degrees = sb.getChordToneDegrees(other);
            names.forEach((name, k) => checkName(name, rootMidi + chords[other].offsets[k], letter + degrees[k] - 1, notation, `${displayMain}, Tipp ${other}`));
            assert.deepEqual([...keys].sort(), [...names].sort(), pill);
          }
          // Solange die Lösung verdeckt ist, steht nur der Grundton auf der Klaviatur
          assert.deepEqual(visual(ex, { mode: "compare-b" }).keys, [card[0]]);
        }
      }
    }
  });

  t.test("Bordun: Jeder Zielton steht auf dem Stammton seiner Stufe, der Grundton heißt wie auf seinem Knopf", (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    const targets = getLex("DRONE_TARGETS");
    const names = {};
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      for (let pc = 0; pc < 12; pc++) {
        sb.getDroneState().pc = pc;
        sb.renderDroneTargetGrid();
        const html = sb.document.getElementById("droneTargetGrid").innerHTML;
        const notes = [...html.matchAll(/drone-target-note">([^<]*)</g)].map(m => m[1]);
        const root = parseName(sb.formatDronePitchClass(pc), notation);
        assert.equal(notes.length, targets.length);
        notes.forEach((name, i) => checkName(name, pc + targets[i].semis, root.letter + sb.getRoleDegree(targets[i].sym) - 1, notation, `${notes[0]} ${targets[i].sym}`));
        assert.equal(notes[0], sb.formatDronePitchClass(pc));
        if (notation === "de") names[notes[0]] = notes.join(" ");
      }
    }
    assert.equal(names.Fis, "Fis G Gis A Ais H His Cis D Dis E Eis Fis");
    assert.equal(names.As, "As Heses B Ces C Des D Es Fes F Ges G As");
  });

  t.test("Nachsingen: „Intervalle treffen“ schreibt beide Töne passend zum gezeigten Intervall, aufwärts und abwärts", (ctx) => {
    const state = ctx.resetAppState();
    const intervals = getLex("HARMONIC_DATA").intervals;
    const names = {};
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      state.settings.mode = "sing-interval";
      for (const voice of ["high", "low", "mixed"]) for (const direction of ["up", "down"]) for (const level of [1, 5, 9]) {
        state.profile.singVoiceRange = voice;
        state.settings.singIntervalDirection = direction;
        state.settings.singIntervalDifficulty = level;
        for (let i = 0; i < ctx.iterations({ fast: 40, standard: 120, deep: 600 }); i++) {
          sb.generateExercise();
          const { singTask: task, targetItem, bars, directionSign: sign, keyName } = state.currentExercise;
          const id = `Intervalle treffen ${level} ${direction} (${notation})`;
          const key = targetItem.key;
          assert.equal(task.targetMidi, task.refMidi + sign * intervals[key].semitones, id);
          const from = checkName(bars[0].symbol, task.refMidi, null, notation, id);
          const to = checkName(bars[1].symbol, task.targetMidi, null, notation, id);
          const steps = (((to.letter - from.letter) * sign) % 7 + 7) % 7;
          const numbers = key === "TT" ? [4, 5] : [Number(key.slice(1))];
          assert.ok(numbers.some(n => (n - 1) % 7 === steps), `${id}: ${bars[0].symbol} → ${bars[1].symbol} ist kein Intervall „${key}“`);
          assert.ok(Math.abs(from.acc) < 2 && Math.abs(to.acc) < 2, `${id}: unnötiges Doppelvorzeichen ${bars[0].symbol} → ${bars[1].symbol}`);
          // Tonspur und aufgedeckte Karte rechnen den Namen neu, er muss derselbe sein
          assert.deepEqual([sb.spellMidiOnLetter(task.refMidi, task.refLetter, true), sb.spellMidiOnLetter(task.targetMidi, task.targetLetter, true),
            targetItem.displayMain], [bars[0].symbol, bars[1].symbol, bars[1].symbol], id);
          assert.ok(keyName.endsWith(` ${bars[0].symbol.replace(/\d/, "")}`), `${id}: ${keyName}`);
          if (notation === "de") names[`${key} ${direction} ${pcOf(task.refMidi)}`] = bars.map(bar => bar.symbol.replace(/\d/, "")).join("–");
        }
      }
    }
    assert.equal(names["M3 up 6"], "Fis–Ais", "nicht Fis–B");
  });

  t.test("Nachsingen: Melodien, Stimmen, Blattsingen und Stufen heißen wie in ihrer Tonart, auch der Leitton in Moll", (ctx) => {
    const state = ctx.resetAppState();
    const signatures = new Set();
    const seen = {};
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      for (const [mode, setting, levels] of [["sing-melody", "singMelodyDifficulty", [1, 2, 3, 4, 5]], ["sing-voice", "singVoiceDifficulty", [1, 2, 3]],
        ["sing-sight", "singSightDifficulty", [1, 2, 3, 4, 5]]]) {
        state.settings.mode = mode;
        for (const voice of ["high", "low", "mixed"]) for (const level of levels) {
          state.profile.singVoiceRange = voice;
          state.settings[setting] = level;
          for (let i = 0; i < ctx.iterations({ fast: 40, standard: 120, deep: 600 }); i++) {
            sb.generateExercise();
            const ex = state.currentExercise;
            const id = `${mode} Stufe ${level}, ${ex.keyName}: ${ex.singTask.targetLabels.join(" ")}`;
            assert.equal(ex.level, level, `${mode}: Stufe eingestellt`);
            const minor = ex.tonality === "minor";
            const tonic = parseName(sb.getKeyNoteName({ keyCode: ex.keyCode, tonality: ex.tonality }, ex.rootMidi, 0), notation);
            // Halbtöne über dem Grundton → Stammton in der Tonart. Moll kennt beide Septimen
            const degreeOf = minor ? { 0: 0, 2: 1, 3: 2, 5: 3, 7: 4, 8: 5, 9: 5, 10: 6, 11: 6 } : { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
            ex.singTask.targetMidis.forEach((midi, k) => {
              const degree = degreeOf[pcOf(midi - ex.rootMidi)];
              assert.ok(degree !== undefined, `${id}: Ton ${k + 1} liegt außerhalb der Tonart`);
              checkName(ex.singTask.targetLabels[k], midi, tonic.letter + degree, notation, id);
              if (notation === "de" && degree === 6 && minor) (seen[ex.keyName] ??= new Set()).add(ex.singTask.targetLabels[k].replace(/\d/, ""));
            });
            signatures.add(`${mode} ${ex.keyName}`);
          }
        }
      }
    }
    // „Stufen treffen“ zeigt neben der Tonart „Do = …“
    state.settings.mode = "sing-degree";
    for (const notation of NOTATIONS) for (const [level, tonality] of [[4, "major"], [5, "minor"], [6, "minor"]]) {
      state.profile.notation = notation;
      state.settings.singDegreeDifficulty = level;
      for (let i = 0; i < 40; i++) {
        state.singDegreeSessionTonic = null; // sonst bleibt die Tonart über die Sitzung gleich
        sb.generateExercise();
        const ex = state.currentExercise;
        assert.equal(ex.tonality, tonality);
        const tonic = sb.getKeyNoteName({ keyCode: ex.keyCode, tonality }, ex.rootMidi, 0);
        assert.ok(ex.bars[0].short.endsWith(` = ${tonic}`), `${ex.keyName}: ${ex.bars[0].short}`);
        signatures.add(`sing-degree ${ex.keyName}`);
      }
    }
    assert.ok(signatures.size > 30, "viele Tonarten gesehen");
    assert.ok(seen["h-Moll"].has("Ais"), "Leitton in h-Moll");
    assert.ok(seen["cis-Moll"].has("His"), "Leitton in cis-Moll");
    assert.ok(seen["f-Moll"].has("E") && seen["f-Moll"].has("Es"));
  });

  t.test("Eigenes Intervall-Training: Der selbst gewählte Grundton behält seinen Namen, die Töne folgen ihm", (ctx) => {
    const state = ctx.resetAppState();
    Object.assign(state.settings, { mode: "interval-melodic", intervalDifficulty: 10, intervalCustomPool: ["m2", "m3", "m6", "M7"] });
    const expected = { 1: ["Des", "Eses", "Fes", "Heses", "C"], 6: ["Fis", "G", "A", "D", "Eis"], 8: ["As", "Heses", "Ces", "Fes", "G"] };
    for (const [pc, [root, ...targets]] of Object.entries(expected)) {
      state.settings.intervalCustomRoot = pc;
      assert.equal(sb.getIntervalCustomRootLabel(), root);
      const seen = {};
      for (let i = 0; i < 80; i++) {
        sb.generateExercise();
        const { bars, targetItem } = state.currentExercise;
        assert.equal(bars[0].symbol.replace(/\d/, ""), root);
        seen[targetItem.key] = bars[1].symbol.replace(/\d/, "");
      }
      assert.deepEqual(seen, { m2: targets[0], m3: targets[1], m6: targets[2], M7: targets[3] });
    }
  });

  t.test("Eigenes Intervall-Training: Der Grundton richtet sich nach der Tonleiter (cis- statt des-Moll, gis- statt as-Phrygisch)", (ctx) => {
    const state = ctx.resetAppState();
    const rootName = (scale, pc) => {
      Object.assign(state.settings, { mode: "interval-melodic", intervalDifficulty: 10, intervalCustomScale: scale, intervalCustomScope: "full", intervalCustomPool: null, intervalCustomRoot: String(pc) });
      sb.generateExercise();
      const name = sb.getIntervalCustomRootLabel();
      assert.equal(state.currentExercise.bars[0].symbol.replace(/\d/, ""), name, `${scale}: Aufgabe und Auswahl`);
      return name;
    };
    assert.deepEqual(["ionian", "aeolian", "harm_minor", "mel_minor"].map(scale => rootName(scale, 1)), ["Des", "Cis", "Cis", "Cis"]);
    assert.deepEqual(["ionian", "phrygian", "aeolian"].map(scale => rootName(scale, 8)), ["As", "Gis", "Gis"]);
    assert.deepEqual(["ionian", "aeolian", "mixolydian"].map(scale => rootName(scale, 3)), ["Es", "Es", "Es"]);
  });

  t.test("Jazz-Verbindungen und Melodien begleiten: Der Tonika-Akkord heißt wie die Molltonart (cis- statt des-Moll)", (ctx) => {
    ctx.resetAppState();
    const tune = getLex("MELODY_CHORDS_TUNES").find(item => item.level === 4).id;
    const sequence = getLex("JAZZ_PROGRESSIONS_BY_LEVEL")[2].ids[0];
    const roots = [];
    for (const keyCode of Object.keys(getLex("HARMONIC_DATA").roots)) {
      const keyRoot = sb.getKeyDisplayName(keyCode, "minor").replace(/-?Moll$/, "").toLowerCase();
      const melody = sb.buildMelodyChords(tune, keyCode);
      const jazz = sb.buildJazzProgression(2, keyCode, false, sequence);
      const labels = [sb.jazzProgressionLabel(jazz, "i", true), sb.getMelodyChordName(melody, "i")];
      assert.deepEqual(labels.map(label => label.replace(/m$/, "").toLowerCase()), [keyRoot, keyRoot], keyCode);
      assert.doesNotMatch(`${jazz.targetItem.label} ${melody.targetItem.label}`, /isis|eses|asas|heses/i, keyCode);
      roots.push(keyRoot);
    }
    assert.ok(roots.includes("cis") && roots.includes("gis") && !roots.includes("des") && !roots.includes("as"), roots.join(" "));
  });

  t.test("Sprach- und Notationswechsel, Abstandshilfe und Einführung nennen dieselben Töne", (ctx) => {
    const state = ctx.resetAppState();
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 9;
    for (let i = 0; i < 60; i++) {
      state.profile.notation = "de";
      sb.generateExercise();
      const ex = state.currentExercise;
      const german = ex.bars.map(bar => bar.symbol);
      const text = sb.formatIntervalRevealDescription(ex, "keys");
      if (ex.targetItem.key !== "P1") assert.ok(german.every(name => text.includes(name)), `${text} ohne ${german.join(" und ")}`);
      state.profile.notation = "intl";
      sb.refreshExerciseLocalization(ex);
      ex.bars.forEach((bar, k) => {
        assert.equal(parseName(bar.symbol, "intl").letter, parseName(german[k], "de").letter, `${german[k]} → ${bar.symbol}`);
      });
    }
    state.profile.notation = "de";
    for (const mode of ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"]) {
      const demo = sb.buildCuratedIntervalDemoExercise({ type: mode, choices: ["P1", "m3", "P5", "P8"] });
      const before = demo.bars.map(bar => bar.symbol);
      sb.refreshExerciseLocalization(demo);
      assert.deepEqual([...demo.bars].map(bar => bar.symbol), [...before], mode);
    }
  });

  t.test("Griffbrett und Klaviatur: 14 Leitern und 24 Akkordtypen auf allen Grundtönen, Buchstabe passend zur Stufe am Ton", (ctx) => {
    const state = ctx.resetAppState();
    const fb = getLex("_fb");
    const saved = { ...fb };
    const buttons = ["C", "Cis", "D", "Es", "E", "F", "Fis", "G", "As", "A", "B", "H"];
    // Der getippte Grundton behält seinen Namen, außer der andere erspart Doppelvorzeichen (Dis° mit A statt Es° mit Heses)
    const renamed = { scales: [], chords: [] };
    const checkRootName = (rootName, root, list, id) => {
      if (rootName !== buttons[root]) list.push(`${rootName} ${id}`);
    };
    const degreeOf = role => Number(/\d+$/.exec(role)[0]);
    try {
      for (const notation of NOTATIONS) {
        state.profile.notation = notation;
        for (let root = 0; root < 12; root++) {
          for (const scale of getLex("FB_SCALES")) {
            Object.assign(fb, { scaleRoot: root, scaleId: scale.id });
            const letters = sb.getFretboardScaleLetters(scale);
            const piano = sb.computePianoScaleNotes(root, scale.id);
            const rootName = sb.formatFreeplayNote(root, letters);
            assert.equal(piano.rootLabel, rootName);
            if (notation === "de") checkRootName(rootName, root, renamed.scales, scale.id);
            const rootLetter = parseName(rootName, notation).letter;
            const used = scale.intervals.map((off, i) => {
              const name = sb.formatFreeplayNote(root + off, letters);
              const id = `${rootName} ${scale.de}: ${scale.degrees[i]}`;
              assert.equal(piano.pcMap.get((root + off) % 12).noteName, name, `${id}: Griffbrett und Klaviatur`);
              const { letter, acc } = checkName(name, root + off, rootLetter + degreeOf(scale.degrees[i]) - 1, notation, id);
              assert.ok(Math.abs(acc) < 2, `${id}: ${name}`);
              return letter;
            });
            if (scale.intervals.length === 7) assert.equal(new Set(used).size, 7, `${rootName} ${scale.de}: Stammtöne doppelt`);
          }
          for (const quality of getLex("FB_CHORD_QUALITIES")) {
            Object.assign(fb, { chordRoot: root, chordRootLetter: null, chordQuality: quality.id, chordBass: "root" });
            const letters = sb.getFretboardChordLetters(quality);
            const rootName = sb.formatFreeplayNote(root, letters);
            if (notation === "de") checkRootName(rootName, root, renamed.chords, quality.id);
            const rootLetter = parseName(rootName, notation).letter;
            const piano = sb.computePianoChordVoicing(root, quality.id, 0);
            for (const tone of piano.tones) {
              const id = `${piano.symbol} ${tone.intervalLabel}`;
              const { acc } = checkName(tone.noteName, tone.midi, rootLetter + degreeOf(tone.intervalLabel) - 1, notation, id);
              if (buttons[root].length > 1 || root === 10) assert.ok(Math.abs(acc) < 2, `${id}: ${tone.noteName}`);
              assert.equal(sb.formatFreeplayNote(tone.midi, letters), tone.noteName, `${id}: Griffbrett und Klaviatur`);
            }
          }
        }
      }
      assert.deepEqual(renamed, {
        scales: ["Des lydian", "Dis minor-blues", "Dis locrian", "Gis minor-blues", "Gis phrygian", "Gis locrian", "Gis phrygian-dom"],
        chords: ["Des aug", "Des 7s9", "Dis dim", "Dis m7b5", "Dis dim7", "Ges aug", "Ges 7s9", "Gis dim", "Gis m7b5", "Gis dim7", "Gis 7b9", "Ais dim7"]
      });
      state.profile.notation = "de";
      const chord = (root, id, inversion = 0, letter = null) => [...sb.computePianoChordVoicing(root, id, inversion, letter).tones].map(tone => tone.noteName).join(" ");
      assert.equal(chord(0, "7"), "C E G B");
      assert.equal(chord(8, "min"), "As Ces Es");
      assert.equal(chord(1, "aug"), "Des F A");
      assert.equal(chord(3, "dim"), "Dis Fis A");
      assert.equal(chord(3, "min"), "Es Ges B");
      assert.equal(chord(0, "dim7"), "C Es Ges Heses", "weiße Tasten haben nur einen Namen");
      assert.equal(chord(1, "maj7", 0, 1), "Des F As C", "aus „Akkord finden“ übernommen: Des bleibt Des");
    } finally {
      Object.assign(fb, saved);
    }
  });

  t.test("„Akkord finden“ und Klang-Labor: einfachste Schreibweise, fremder Basston passend zum Akkord", (ctx) => {
    const state = ctx.resetAppState();
    const read = midis => {
      const a = sb.analyzeFreeplayMidis(midis);
      return `${a.title}: ${[...a.noteRoles].map(n => n.label.replace(/-?\d+$/, "")).join(" ")}`;
    };
    assert.equal(read([48, 52, 55, 58]), "C7: C E G B");
    assert.equal(read([49, 52, 56]), "Cism: Cis E Gis");
    assert.equal(read([49, 53, 56]), "Des: Des F As");
    assert.equal(read([56, 59, 63]), "Gism: Gis H Dis");
    assert.equal(read([54, 58, 61, 65]), "Gesmaj7: Ges B Des F");
    assert.equal(read([49, 62, 66, 69]), "Dmaj7/Cis: Cis D Fis A");
    assert.equal(read([54, 60, 64, 67]), "C/Fis: Fis C E G");
    assert.equal(read([49, 60, 64, 67]), "C/Des: Des C E G");
    assert.equal(read([66, 70]), "Große Terz: Fis Ais");
    assert.equal(read([54, 65]), "Große Septime: Ges F");
    assert.equal(read([68, 71]), "Kleine Terz: Gis H");
    state.profile.notation = "intl";
    assert.equal(read([48, 52, 55, 58]), "C7: C E G B♭");
    assert.equal(read([56, 59, 62, 65]), "G♯°7: G♯ B D F");
    // Beide Rückwärtssuchen nennen denselben Akkord gleich und geben die Schreibweise des Grundtons weiter
    for (const midis of [[49, 52, 56], [49, 53, 56, 60], [56, 59, 63, 66], [54, 58, 61, 64]]) {
      const [piano] = sb.identifyPianoChordsFromMidis(midis);
      const analysis = sb.analyzeFreeplayMidis(midis);
      assert.equal(piano.slashSymbol, analysis.title);
      assert.equal(piano.rootLetter, analysis.rootLetter);
      assert.ok(sb.computePianoChordVoicing(piano.rootPc, piano.qualityId, 0, piano.rootLetter).symbol === piano.symbol, piano.symbol);
    }
  });

  t.test("Kleines Notenbild: C7 mit ♭ auf der H-Linie statt ♯ vor A, Doppelvorzeichen eingeschlossen", (ctx) => {
    ctx.resetAppState();
    const box = ctx.dom().el("fbStaffBox");
    const draw = (midis, letters) => {
      sb.renderFreeplayMiniStaff(midis, null, letters, "fbStaffBox", { forceTreble: true });
      return box.innerHTML;
    };
    const signs = svg => [...svg.matchAll(/<text[^>]*>([♯♭]+)<\/text>/g)].map(m => m[1]).join(" ");
    const c7 = sb.computePianoChordVoicing(0, "7", 0);
    const svg = draw([...c7.midis].map(m => m + 12), c7.letters);
    assert.equal(signs(svg), "♭");
    const noteY = [...svg.matchAll(/<ellipse[^>]* cy="([\d.]+)"/g)].map(m => Number(m[1]));
    assert.equal(noteY.length, 4);
    // Terzschichtung: gleicher Abstand zwischen allen vier Noten
    const gaps = noteY.slice(1).map((y, i) => (noteY[i] - y).toFixed(2));
    assert.equal(new Set(gaps).size, 1, `Abstände ${gaps}`);
    const dim7 = sb.computePianoChordVoicing(0, "dim7", 0);
    assert.equal(signs(draw([...dim7.midis].map(m => m + 12), dim7.letters)), "♭ ♭ ♭♭", "Es, Ges, Heses");
    const aug = sb.computePianoChordVoicing(11, "aug", 0);
    const augSvg = draw([...aug.midis], aug.letters);
    assert.equal(signs(augSvg), "♯", "Dis");
    assert.ok(/M-5 -5L5 5/.test(augSvg), "Fisis mit Doppelkreuz");
  });

  t.test("Notenbild der Tonleitern in Griffbrett und Klaviatur: Jedes Vorzeichen steht da, im Blues auch das Auflösungszeichen", (ctx) => {
    ctx.resetAppState();
    const box = ctx.dom().el("fbStaffBox");
    // Zeichen und Höhe je Note in Zeichenreihenfolge, „x“ = Doppelkreuz
    const draw = (root, scale) => {
      const letters = sb.computePianoScaleNotes(root, scale.id).letters;
      const midis = [...scale.intervals, 12].map(off => 48 + root + off);
      sb.renderFreeplayMiniStaff(midis, root, letters, "fbStaffBox", { octaveShift: 12, forceTreble: true, spreadHorizontal: true });
      const notes = [...box.innerHTML.matchAll(/(?:<text[^>]*>([♯♭♮]+)<\/text>|<g color="[^"]*">(<path)[^>]*M-5 -5L5 5[^>]*\/?>(?:<\/path>)?<\/g>)?<ellipse cx="([\d.]+)" cy="([\d.]+)"/g)]
        .map(m => ({ sign: m[1] || (m[2] ? "x" : ""), x: Number(m[3]), y: Number(m[4]) }));
      return { letters, midis: midis.map(m => m + 12), notes };
    };
    for (const scale of getLex("FB_SCALES")) for (let root = 0; root < 12; root++) {
      const { letters, midis, notes } = draw(root, scale);
      const id = `${scale.de} auf ${root}`;
      assert.equal(notes.length, midis.length, id);
      const altered = new Set();
      midis.forEach((midi, i) => {
        const acc = sb.getLetterAccidental(midi, letters[pcOf(midi)]);
        const expected = { "-2": "♭♭", "-1": "♭", 0: altered.has(notes[i].y) ? "♮" : "", 1: "♯", 2: "x" }[acc];
        assert.equal(notes[i].sign, expected, `${id}, Note ${i + 1}`);
        if (acc) altered.add(notes[i].y); else altered.delete(notes[i].y);
        if (i) assert.ok(notes[i].y <= notes[i - 1].y && notes[i].x - notes[i - 1].x > 10, `${id}: Note ${i + 1} zu dicht`);
      });
    }
    const signs = (root, id) => draw(root, getLex("FB_SCALES").find(s => s.id === id)).notes.map(n => n.sign || "–").join(" ");
    assert.equal(signs(3, "major"), "♭ – – ♭ ♭ – – ♭", "Es-Dur");
    assert.equal(signs(0, "minor-blues"), "– ♭ – ♭ ♮ ♭ –", "Ges und G liegen auf einer Linie");
    assert.equal(signs(1, "lydian"), "♭ ♭ – – ♭ ♭ – ♭", "Des- statt Cis-Lydisch mit Fisis");
  });

  t.test("Melodien in harmonisch Moll: Gelöste Töne heißen wie im Notenbild, in allen zwölf Tonarten", (ctx) => {
    const state = ctx.resetAppState();
    Object.assign(state.settings, { mode: "melody", melodyRange: "harmonic-minor", melodyKeyMode: "random" });
    const degrees = { Do_low: 0, Re: 1, Me: 2, Fa: 3, Sol: 4, Le: 5, Ti: 6, Do_high: 7 };
    const seen = new Set();
    for (let i = 0; i < 4000 && seen.size < 12 * 7; i++) {
      state.profile.notation = i % 2 ? "de" : "intl";
      sb.generateExercise();
      const ex = state.currentExercise;
      assert.equal(ex.tonality, "minor");
      for (const slot of ex.melodySlots) {
        const { letter, accidental } = sb.spellMelodyPitch(slot.playedMidi, degrees[slot.key], sb.getMelodyNotationKey(ex));
        const name = parseName(slot.germanNote, state.profile.notation);
        assert.equal("CDEFGAB"[name.letter], letter, `${ex.keyName}: ${slot.key} heißt ${slot.germanNote}`);
        assert.equal(name.acc, accidental, `${ex.keyName}: ${slot.key} heißt ${slot.germanNote}`);
        seen.add(`${ex.keyCode}:${degrees[slot.key] % 7}`);
      }
    }
    assert.equal(seen.size, 12 * 7, "alle Stufen aller Tonarten");
    state.profile.notation = "de";
    assert.equal(sb.getKeyNoteName({ keyCode: "C", tonality: "minor" }, 68, 5), "As", "c-Moll: Le ist As, nicht Gis");
    assert.equal(sb.getKeyNoteName({ keyCode: "Ab", tonality: "minor" }, 67, 6), "Fisis", "Leitton in gis-Moll");
  });

  t.test("Solfège-Prüfung: Rückschau nennt Stufe und Ton richtig, auch nach dem Überspringen", (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    ctx.useFakeTimers();
    const recorded = [];
    sb.recordExamQuestionEntry = entry => recorded.push(entry);
    sb.advanceExamQuestion = () => {};
    const start = () => {
      state.exam = { active: true, currentAnswered: false, feedbackMode: "instant", plan: ["solfege"], currentIdx: 0, entries: [], history: [] };
      state.solfegeAnswered = false;
      recorded.length = 0;
    };
    for (const notation of NOTATIONS) {
      state.profile.notation = notation;
      for (const keyCode of Object.keys(getLex("HARMONIC_DATA").roots)) for (const [tonality, scale] of [["major"], ["minor"], ["minor", "harmonic-minor"]]) {
        state.currentKey = keyCode;
        const rootMidi = getLex("HARMONIC_DATA").roots[keyCode].midi;
        const steps = [...sb.getSolfegeScaleSteps(tonality, scale)];
        const tonic = parseName(sb.getKeyNoteName({ keyCode, tonality }, rootMidi, 0), notation);
        steps.forEach((step, i) => {
          const wrong = steps[(i + 1) % steps.length];
          const ex = { type: "solfege", rootMidi, keyCode, tonality, scale, targetItem: { ...step, midi: rootMidi + step.semitones, noteName: "C4" } };
          const id = `${sb.getKeyDisplayName(keyCode, tonality)} ${step.syllable}`;
          const noteIn = label => /^\S+ \((.+)\)$/.exec(label)?.[1] || "";

          start();
          state.currentExercise = ex;
          sb.handleExamSolfegeAnswer(ex, { midi: rootMidi + wrong.semitones, syllable: wrong.syllable }, null);
          checkName(noteIn(recorded[0].targetLabel), rootMidi + step.semitones, tonic.letter + i, notation, id);
          checkName(noteIn(recorded[0].chosenLabel), rootMidi + wrong.semitones, tonic.letter + steps.indexOf(wrong), notation, `${id}, gewählt`);
          const answered = recorded[0].targetLabel;

          start();
          state.currentExercise = ex;
          sb.skipCurrentExamQuestion();
          assert.equal(recorded[0].status, "skipped");
          assert.equal(recorded[0].targetLabel, answered, `${id}: übersprungen`);
        });
      }
    }
    state.profile.notation = "de";
    assert.equal(sb.getExamSolfegeLabel({ keyCode: "B", tonality: "minor" }, { syllable: "Re", midi: 61 }), "Re (Cis4)", "h-Moll");
  });
};
