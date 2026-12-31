/** Bestandstests für tutorial (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("tutorial");
  runTest("4-Stufen-Demo-System (Welle 1): Rezepte, Paradebeispiele & Stützräder-Ablauf", () => {
    assert.equal(sb.getTutorialGroupId({ type: "intonation" }), "intonation");
    assert.equal(sb.getTutorialGroupId({ type: "interval-melodic" }), "interval");
    assert.equal(sb.getTutorialGroupId({ type: "cadence" }), "cadence");
    assert.equal(sb.getTutorialGroupId({ type: "rhythm-tap" }), "rhythm-tap");

    const pilots = [
      { groupId: "interval", seed: { type: "interval-melodic", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
      { groupId: "interval", seed: { type: "interval-melodic-down", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
      { groupId: "interval", seed: { type: "interval-harmonic", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
      { groupId: "interval", seed: { type: "interval-drone", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
      { groupId: "cadence", seed: { type: "cadence", tonality: "major", choices: ["I", "IV", "V", "vi"] }, minOpts: 3 },
      { groupId: "rhythm-tap", seed: { type: "rhythm-tap", level: 1, meterKey: "4/4", readMode: false }, minOpts: 2 },
      { groupId: "intonation", seed: { type: "intonation", level: 1 }, minOpts: 2 }
    ];

    // Alle 4 Intervall-Untertypen müssen unterschiedliche Schaubilder erzeugen
    const ivRecipe = sb.getTutorialRecipe("interval");
    const ivSvgs = ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"]
      .map(t => ivRecipe.lens.ideaSvg({ type: t }));
    assert.equal(new Set(ivSvgs).size, 4, "Alle 4 Intervall-Untertypen brauchen eigene Grafiken");

    for (const p of pilots) {
      const recipe = sb.getTutorialRecipe(p.groupId);
      assert.ok(recipe, `Rezept für ${p.groupId} muss existieren`);
      assert.ok(recipe.lens.ideaSvg(p.seed).includes("<svg"), `${p.groupId}: Hör-Brille-SVG fehlt`);
      const opts = recipe.lens.contrastOptions(p.seed);
      assert.ok(opts.length >= p.minOpts, `${p.groupId}: mindestens ${p.minOpts} Kontrast-Optionen erwartet`);
      assert.ok(recipe.lens.tricks(p.seed).length >= 2, `${p.groupId}: mindestens 2 Hör-Tricks erwartet`);

      const demoEx = recipe.buildCuratedExample(p.seed);
      assert.equal(demoEx.isTutorialDemo, true, `${p.groupId}: Paradebeispiel muss isTutorialDemo markieren`);
      assert.ok(demoEx.targetItem, `${p.groupId}: targetItem fehlt im Paradebeispiel`);
      if (recipe.guided.mode === "tiles") {
        assert.ok(demoEx.choices.includes(demoEx.targetItem.key), `${p.groupId}: Ziel muss in choices vorkommen`);
      } else {
        assert.ok(Array.isArray(demoEx.tapSlots) && demoEx.tapSlots.length >= 3, `${p.groupId}: tapSlots fehlen`);
      }

      assert.ok(recipe.scaffold.anchorText(demoEx).length > 4, `${p.groupId}: Stützrad-Anker fehlt`);
      assert.ok(recipe.scaffold.tipText(demoEx).length > 4, `${p.groupId}: Stützrad-Tipp fehlt`);
      assert.ok(recipe.scaffold.ahaText(demoEx).length > 4, `${p.groupId}: Aha-Brücke fehlt`);
    }

    // Stützräder-Zähler: 2 Aufgaben aktiv (2 -> 1 -> graduated -> aus), nur nach Lösung dekrementiert
    const prevView = appState.currentView;
    try {
      sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
      appState.currentView = "exercise";
      sb.activateExerciseScaffold("intonation");
      const t1 = { type: "intonation", targetItem: { key: "flat" } };
      const t2 = { type: "intonation", targetItem: { key: "in" } };
      const t3 = { type: "intonation", targetItem: { key: "sharp" } };
      const t4 = { type: "intonation", targetItem: { key: "in" } };

      sb.onExerciseGeneratedForScaffold(t1);
      assert.equal(sb.getExerciseScaffoldState().active, true);
      assert.equal(sb.getExerciseScaffoldState().remaining, 2);

      // Überspringen ohne Lösung verbraucht kein Stützrad
      sb.onExerciseGeneratedForScaffold(t2);
      assert.equal(sb.getExerciseScaffoldState().remaining, 2);

      // Nach Lösung von Aufgabe 1 zählt Aufgabe 2 herunter
      sb.onExerciseSolvedForScaffold(t2, true);
      sb.onExerciseGeneratedForScaffold(t3);
      assert.equal(sb.getExerciseScaffoldState().active, true);
      assert.equal(sb.getExerciseScaffoldState().remaining, 1);
      assert.equal(sb.getExerciseScaffoldState().graduated, false);

      // Nach Lösung von Aufgabe 2 erscheint bei Aufgabe 3 die kurze Abschluss-Mitteilung („Stützräder ab!“)
      sb.onExerciseSolvedForScaffold(t3, true);
      sb.onExerciseGeneratedForScaffold(t4);
      assert.equal(sb.getExerciseScaffoldState().active, true);
      assert.equal(sb.getExerciseScaffoldState().graduated, true);

      // Nach Aufgabe 3 verschwindet die Abschluss-Mitteilung automatisch
      sb.onExerciseSolvedForScaffold(t4, true);
      assert.equal(sb.getExerciseScaffoldState().active, false);
      assert.equal(sb.getExerciseScaffoldState().graduated, false);

      // Abwechslungsreiche Abschluss-Mitteilungen: zwei aufeinanderfolgende Aufrufe wiederholen sich nicht
      const m1 = sb.pickNextGraduatedScaffoldText();
      const m2 = sb.pickNextGraduatedScaffoldText();
      assert.ok(m1.length > 8 && m2.length > 8);
      assert.notEqual(m1, m2, "Abschluss-Mitteilungen sollen abwechslungsreich variieren");
    } finally {
      sb.clearExerciseScaffold();
      appState.currentView = prevView;
    }
  });

  runTest("4-Stufen-Demo-System (Welle 2): Akkorde, Solfège, Notenlesen, Taktart & Groove", () => {
    assert.equal(sb.getTutorialGroupId({ type: "notation-symbols", isNotationSymbols: true }), "notation-symbols");
    assert.equal(sb.getTutorialGroupId({ type: "chord-inversions" }), "chord");
    assert.equal(sb.getTutorialGroupId({ type: "solfege" }), "solfege");
    assert.equal(sb.getTutorialGroupId({ type: "rhythm-groove" }), "rhythm-choice");

    // Akkord-Untertypen brauchen eigene Schaubilder (Arpeggio ↗/↘, Gleichzeitig, Umkehrungen)
    const chRecipe = sb.getTutorialRecipe("chord");
    const chSvgs = ["interval-chords", "chord-arp-up", "chord-arp-down", "chord-inversions"]
      .map(t => chRecipe.lens.ideaSvg({ type: t }));
    assert.equal(new Set(chSvgs).size, 4, "Alle 4 Akkord-Untertypen brauchen eigene Grafiken");
    assert.equal(chRecipe.lens.contrastOptions({ type: "chord-inversions" }).length, 3, "Umkehrungen brauchen 3 Lagen im Kontrast");

    // Solfège: 3 kontextuelle Beispiele (Zuhause, Offen, Zugkraft)
    const solRecipe = sb.getTutorialRecipe("solfege");
    assert.equal(solRecipe.lens.contrastOptions({ type: "solfege", tonality: "major" }).length, 3);
    assert.equal(solRecipe.guided.mode, "keyboard");
    const solDemo = solRecipe.buildCuratedExample({ type: "solfege", tonality: "major" });
    assert.equal(solDemo.isTutorialDemo, true);
    assert.ok(Number.isFinite(solDemo.targetItem?.midi));

    // Notenlesen: Schlüssel-Untertypen (Violin, Bass, Alt, Doppelsystem) + Symbole + Akkorde
    const nkRecipe = sb.getTutorialRecipe("notation-keys");
    const nkSvgs = ["notation-treble", "notation-bass", "notation-alto", "notation-grand"]
      .map(t => nkRecipe.lens.ideaSvg({ type: t }));
    assert.equal(new Set(nkSvgs).size, 4, "Notenlesen-Schlüssel brauchen eigene Anker-Grafiken");
    assert.equal(nkRecipe.guided.mode, "keyboard");

    const ncRecipe = sb.getTutorialRecipe("notation-chords");
    assert.ok(ncRecipe.lens.ideaSvg({}).includes("<svg"));
    const nsRecipe = sb.getTutorialRecipe("notation-symbols");
    assert.ok(nsRecipe.lens.ideaSvg({ promptKind: "symbol-to-meaning" }).includes("<svg"));
    assert.notEqual(
      nsRecipe.lens.ideaSvg({ promptKind: "symbol-to-meaning" }),
      nsRecipe.lens.ideaSvg({ promptKind: "flow-order" }),
      "Symbole & Sprungzeichen brauchen eigene Grafiken"
    );

    // Taktart & Groove: 4 Untertypen (Meter, Style, Offbeat, Micro)
    const rcRecipe = sb.getTutorialRecipe("rhythm-choice");
    const rcSeeds = [
      { type: "rhythm-meter", level: 1, choices: ["2/4", "3/4", "4/4"] },
      { type: "rhythm-groove", level: 1, grooveKind: "style" },
      { type: "rhythm-groove", level: 2, grooveKind: "offbeat" },
      { type: "rhythm-groove", level: 3, grooveKind: "micro" }
    ];
    const rcSvgs = rcSeeds.map(s => rcRecipe.lens.ideaSvg(s));
    assert.equal(new Set(rcSvgs).size, 4, "Taktart & die 3 Groove-Stufen brauchen eigene Grafiken");
    for (const s of rcSeeds) {
      const demo = rcRecipe.buildCuratedExample(s);
      assert.equal(demo.isTutorialDemo, true);
      assert.ok(demo.choices.includes(demo.targetItem.key));
    }
  });

  runTest("Einführungsbeispiele kommen aus denselben Bausteinen wie echte Aufgaben", () => {
    const { currentExercise, settings } = appState;
    const root = 60;
    const cases = [
      ["interval-melodic", () => sb.generateIntervalExercise(root, "interval-melodic")],
      ["interval-melodic-down", () => sb.generateIntervalExercise(root, "interval-melodic-down")],
      ["interval-harmonic", () => sb.generateIntervalExercise(root, "interval-harmonic")],
      ["interval-drone", () => sb.generateIntervalExercise(root, "interval-drone")],
      ["cadence", () => sb.generateCadenceExercise(root, "major")],
      ["interval-chords", () => sb.generateChordExercise(root)],
      ["chord-inversions", () => sb.generateChordInversionExercise(root)],
      ["chord-type-inversion", () => sb.generateChordTypeInversionExercise(root)],
      ["solfege", () => sb.generateSolfegeExercise(root)],
      ["rhythm-meter", () => sb.generateRhythmMeterExercise()],
      ["rhythm-groove", () => sb.generateRhythmGrooveExercise()],
      ["rhythm-dictation", () => sb.generateRhythmDictationExercise()],
      ["rhythm-tap", () => sb.generateRhythmTapExercise()],
      ["prod-tone", () => sb.generateProdToneExercise()],
      ["prod-eq-noise", () => sb.generateProdEqNoiseExercise()]
    ];
    const fields = obj => Object.keys(obj || {}).sort();
    try {
      appState.settings = { ...settings };
      for (const [mode, generate] of cases) {
        appState.settings.mode = mode;
        appState.settings[sb.getExerciseModeLevelSettingKey(mode)] = 1;
        generate();
        const real = appState.currentExercise;
        assert.equal(real.type, mode);
        const { isTutorialDemo, ...demo } = sb.getTutorialRecipe(sb.getTutorialGroupId(real)).buildCuratedExample(real);
        assert.equal(isTutorialDemo, true, mode);
        assert.deepEqual(fields(demo), fields(real), `${mode}: Felder der Aufgabe`);
        assert.deepEqual(fields(demo.targetItem), fields(real.targetItem), `${mode}: Felder der gesuchten Antwort`);
      }
    } finally {
      appState.settings = settings;
      appState.currentExercise = currentExercise;
    }
  });

  runTest("4-Stufen-Demo-System (Welle 3): Melodie, Rhythmus-Diktat, Stereobild, Produktion & Modi", () => {
    // Gruppen-Zuordnung
    assert.equal(sb.getTutorialGroupId({ type: "melody", melodyStyle: "play" }), "melody");
    assert.equal(sb.getTutorialGroupId({ type: "melody", melodyStyle: "dictation" }), "melody-dictation");
    assert.equal(sb.getTutorialGroupId({ type: "rhythm-dictation" }), "rhythm-dictation");
    assert.equal(sb.getTutorialGroupId({ type: "prod-soundstage" }), "soundstage");
    assert.equal(sb.getTutorialGroupId({ type: "prod-tone" }), "production");
    assert.equal(sb.getTutorialGroupId({ type: "prod-eq-noise" }), "production");
    assert.equal(sb.getTutorialGroupId({ type: "modes-scale" }), "modes");
    assert.equal(sb.getTutorialGroupId({ type: "modes-char" }), "modes");
    assert.equal(sb.getTutorialGroupId({ type: "modes-cadence" }), "modes");

    // Melodie & Melodie-Diktat: unterschiedliche Grafiken, multi-keyboard, kuratierte Demo-Slots
    const melRecipe = sb.getTutorialRecipe("melody");
    const melDictRecipe = sb.getTutorialRecipe("melody-dictation");
    assert.equal(melRecipe.guided.mode, "multi-keyboard");
    assert.equal(melDictRecipe.guided.mode, "multi-keyboard");
    assert.notEqual(melRecipe.lens.ideaSvg({}), melDictRecipe.lens.ideaSvg({}), "Melodie & Melodie-Diktat brauchen eigene Grafiken");
    const melDemo = melRecipe.buildCuratedExample({
      type: "melody",
      melodyStyle: "play",
      melodySlots: [{ midi: 60, syllable: "do" }, { midi: 62, syllable: "re" }, { midi: 64, syllable: "mi" }]
    });
    assert.equal(melDemo.isTutorialDemo, true);
    assert.equal(melDemo.melodySlots.length, 3);
    assert.equal(melDemo.melodySlots.every(s => !s.pitchSolved && s.rhythmSolved), true);

    const melDictDemo = melDictRecipe.buildCuratedExample({
      type: "melody",
      melodyStyle: "dictation",
      melodySlots: [
        { midi: 60, syllable: "do", rhythmKey: "quarter" },
        { midi: 62, syllable: "re", rhythmKey: "quarter" },
        { midi: 64, syllable: "mi", rhythmKey: "half" }
      ]
    });
    assert.equal(melDictDemo.isTutorialDemo, true);
    assert.equal(melDictDemo.melodyStyle, "dictation");
    assert.equal(melDictDemo.melodySlots.length, 3);
    assert.equal(melDictDemo.melodySlots.every(s => !s.pitchSolved && !s.rhythmSolved), true);

    // Rhythmus-Diktat: 3 Bausteine im Kontrast (Viertel, 2 Achtel, Pause), multi-tiles, 4 Slots
    const rdRecipe = sb.getTutorialRecipe("rhythm-dictation");
    assert.equal(rdRecipe.guided.mode, "multi-tiles");
    assert.equal(rdRecipe.lens.contrastOptions({}).length, 3, "Rhythmus-Diktat braucht 3 Grund-Bausteine inkl. Pause");
    const rdDemo = rdRecipe.buildCuratedExample({ type: "rhythm-dictation", level: 1, choices: ["quarter", "eighth2", "rest"] });
    assert.equal(rdDemo.isTutorialDemo, true);
    assert.equal(rdDemo.rhythmSlots.length, 4);
    assert.ok(rdDemo.choices.includes("rest"));

    // Stereobild: 3 Positionen (L / Mitte / R), soundstage-Modus, kuratierter Mix
    const ssRecipe = sb.getTutorialRecipe("soundstage");
    assert.equal(ssRecipe.guided.mode, "soundstage");
    assert.equal(ssRecipe.lens.contrastOptions({ level: 1 }).length, 3, "Stereobild braucht Links/Mitte/Rechts");
    const ssDemo1 = ssRecipe.buildCuratedExample({
      type: "prod-soundstage",
      level: 1,
      arrangement: { tracks: [] },
      targetPan: -0.7
    });
    assert.equal(ssDemo1.isTutorialDemo, true);
    assert.equal(ssDemo1.solved, false);

    // Produktion: 2 Unter-Typen (prod-tone vs prod-eq-noise) mit eigenen Grafiken & 3 Kontrasten
    const prodRecipe = sb.getTutorialRecipe("production");
    assert.notEqual(
      prodRecipe.lens.ideaSvg({ type: "prod-tone" }),
      prodRecipe.lens.ideaSvg({ type: "prod-eq-noise" }),
      "Sinuston & EQ-Rauschen brauchen eigene Grafiken"
    );
    assert.equal(prodRecipe.lens.contrastOptions({ type: "prod-tone" }).length, 3);
    assert.equal(prodRecipe.lens.contrastOptions({ type: "prod-eq-noise" }).length, 3);
    const prodToneDemo = prodRecipe.buildCuratedExample({ type: "prod-tone", choices: ["250", "1000", "4000"] });
    assert.equal(prodToneDemo.isTutorialDemo, true);
    assert.ok(prodToneDemo.choices.includes(prodToneDemo.targetItem.key));
    const prodEqDemo = prodRecipe.buildCuratedExample({ type: "prod-eq-noise", choices: ["250", "1000", "4000"] });
    assert.equal(prodEqDemo.isTutorialDemo, true);
    assert.ok(prodEqDemo.choices.includes(prodEqDemo.targetItem.key));

    // Tonleitern & Modi: 3 Unter-Typen (modes-scale, modes-char, modes-cadence) mit eigenen Grafiken & 3 Kontrasten
    const modeRecipe = sb.getTutorialRecipe("modes");
    const modeTypes = ["modes-scale", "modes-char", "modes-cadence"];
    const modeSvgs = modeTypes.map(t => modeRecipe.lens.ideaSvg({ type: t }));
    assert.equal(new Set(modeSvgs).size, 3, "Alle 3 Modi-Untertypen brauchen eigene Grafiken");
    for (const t of modeTypes) {
      assert.equal(modeRecipe.lens.contrastOptions({ type: t }).length, 3);
      const mDemo = modeRecipe.buildCuratedExample({
        type: t,
        choices: ["ionian", "aeolian", "dorian", "lydian"],
        targetItem: { key: "dorian", label: "Dorisch" }
      });
      assert.equal(mDemo.isTutorialDemo, true);
      assert.ok(mDemo.choices.includes(mDemo.targetItem.key));
    }
  });

  runTest("4-Stufen-Demo-System (Welle 4): Nachsingen (Mikrofon), Aktiv spielen (MIDI/Klaviatur) & Solfège-Mi", () => {
    // Solfège-Proberunde nutzt standardmäßig Mi (Dur) bzw. Me (Moll) als Zielton
    const solRecipe = sb.getTutorialRecipe("solfege");
    const prevSolfDiff = appState.settings.solfegeDifficulty;
    appState.settings.solfegeDifficulty = 1;
    const solDemoMajor = solRecipe.buildCuratedExample({ type: "solfege", tonality: "major" });
    assert.equal(solDemoMajor.targetItem?.key, "Mi", "Solfège-Proberunde (Dur) soll standardmäßig Mi wählen");
    appState.settings.solfegeDifficulty = 9;
    const solDemoMinor = solRecipe.buildCuratedExample({ type: "solfege", tonality: "minor" });
    assert.equal(solDemoMinor.targetItem?.key, "Me", "Solfège-Proberunde (Moll) soll standardmäßig Me wählen");
    appState.settings.solfegeDifficulty = prevSolfDiff;

    // Gruppen-Zuordnung Welle 4
    assert.equal(sb.getTutorialGroupId({ type: "sing-interval" }), "sing-match");
    assert.equal(sb.getTutorialGroupId({ type: "sing-degree" }), "sing-match");
    assert.equal(sb.getTutorialGroupId({ type: "midi-interval" }), "midi-play");
    assert.equal(sb.getTutorialGroupId({ type: "midi-chord" }), "midi-play");
    assert.equal(sb.getTutorialGroupId({ type: "midi-scale" }), "midi-play");

    // sing-match: 3 eigene Unter-Typ-Grafiken (Intervall ↗ / Intervall ↘ / Stufen) & Skip-Option ohne Mikro
    const singRecipe = sb.getTutorialRecipe("sing-match");
    assert.equal(singRecipe.guided.mode, "sing-demo");
    assert.ok(singRecipe.guided.actSkipAction, "Sing-Demo braucht stressfreie Weiter-Option ohne Mikro");
    const singSvgs = [
      singRecipe.lens.ideaSvg({ type: "sing-interval", directionSign: 1 }),
      singRecipe.lens.ideaSvg({ type: "sing-interval", directionSign: -1 }),
      singRecipe.lens.ideaSvg({ type: "sing-degree", singTask: { kind: "degree" } })
    ];
    assert.equal(new Set(singSvgs).size, 3, "Sing-Untertypen (↗ / ↘ / Stufen) brauchen eigene Grafiken");
    const singDemo = singRecipe.buildCuratedExample({
      type: "sing-interval",
      directionSign: 1,
      singTask: { kind: "interval", refMidi: 60, targetMidi: 67, taskMain: "5 ↗", taskLabel: "Reine Quinte" }
    });
    assert.equal(singDemo.isTutorialDemo, true);
    assert.equal(singDemo.isSolved, false);

    // midi-play: 5 Unter-Typ-Grafiken (Intervall ↗/↘, Akkord, Umkehrung, Tonleiter)
    const midiRecipe = sb.getTutorialRecipe("midi-play");
    assert.equal(midiRecipe.guided.mode, "midi-play");
    const midiSeeds = [
      { type: "midi-interval", midiTask: { directionSign: 1, rootMidi: 60, targetMidi: 67 } },
      { type: "midi-interval", midiTask: { directionSign: -1, rootMidi: 67, targetMidi: 60 } },
      { type: "midi-chord", midiTask: { targetMidis: [60, 64, 67], requireBassPc: null } },
      { type: "midi-chord", midiTask: { targetMidis: [64, 67, 72], requireBassPc: 4 } },
      { type: "midi-scale", midiTask: { rootMidi: 60, scaleMidis: [60, 62, 64, 65, 67, 69, 71, 72] } }
    ];
    const midiSvgs = midiSeeds.map(s => midiRecipe.lens.ideaSvg(s));
    assert.equal(new Set(midiSvgs).size, 5, "Alle 5 MIDI-Untertypen brauchen eigene Grafiken");
    for (const s of midiSeeds) {
      const mDemo = midiRecipe.buildCuratedExample(s);
      assert.equal(mDemo.isTutorialDemo, true);
      assert.equal(mDemo.isSolved, false);
      assert.equal(mDemo.midiTask.currentStep, 0);
    }
  });

  runTest("Fokus in der Einführung: im selben Schritt auf dem Knopf, sonst am Anfang des neuen Schritts, danach am Anfang der Übung", () => {
    const doc = sb.document;
    const saved = { active: doc.activeElement, getById: doc.getElementById, view: sb.getActiveViewElement, css: sb.CSS };
    const makeBox = (id) => {
      const box = {
        id, isOpen: true, isConnected: true, buttons: [],
        getClientRects: () => (box.isOpen ? [{}] : []),
        closest: sel => (sel.includes(`#${id}`) ? box : null),
        querySelector: sel => box.buttons.find(b => sel === `[data-coach-action="${b.action}"]`) || null,
        matches: () => true, setAttribute() {}, addEventListener() {},
        focus(options) { doc.activeElement = box; box.options = options; },
        draw(...actions) {
          box.buttons.forEach(b => { b.isConnected = false; });
          box.buttons = actions.map(action => {
            const button = {
              action, id: "", ring: true, isConnected: true, attributes: [{ name: "data-coach-action", value: action }],
              getClientRects: box.getClientRects, closest: box.closest, matches: () => button.ring,
              focus(options) { doc.activeElement = button; button.options = options; }
            };
            return button;
          });
        }
      };
      return box;
    };
    const card = makeBox("exerciseTutorialCard");
    const coach = makeBox("stageTutorialCoach");
    const view = makeBox("viewExercise");
    const run = (from, change) => {
      from.focus();
      const restore = sb.rememberTutorialFocus();
      change();
      restore();
      return doc.activeElement.action || doc.activeElement.id;
    };
    try {
      doc.getElementById = id => ({ exerciseTutorialCard: card, stageTutorialCoach: coach })[id] || null;
      sb.getActiveViewElement = () => view;
      sb.CSS = { escape: s => s };
      card.isOpen = false;

      coach.draw("close", "replay", "next");
      assert.equal(run(coach.buttons[1], () => coach.draw("close", "replay", "next")), "replay", "Beispiel zu Ende, gleicher Schritt");
      assert.equal(run(coach.buttons[2], () => coach.draw("close", "replay")), "stageTutorialCoach", "„Weiter“ ist weg: Anfang des Kastens, kein Nachbarknopf");
      assert.equal(run(coach, () => coach.draw("close", "start-real")), "stageTutorialCoach", "Fokus auf dem Kasten selbst bleibt dort");

      // Nach Maus oder Tippen blitzt kein Rahmen auf, nach einer Taste schon
      coach.draw("next");
      coach.buttons[0].ring = false;
      run(coach.buttons[0], () => coach.draw("close"));
      assert.equal(coach.options.focusVisible, false);

      card.isOpen = true;
      card.draw("start");
      assert.equal(run(card.buttons[0], () => { card.isOpen = false; coach.draw("close", "next"); }), "stageTutorialCoach", "Letzte Karte: weiter im Kasten");
      assert.equal(run(coach.buttons[0], () => { coach.isOpen = false; }), "viewExercise", "Geschlossen: Anfang der Übung");

      // Wer woanders steht, z. B. auf der richtigen Antwort, bleibt dort
      const tile = { id: "answer", isConnected: true, closest: () => null, getClientRects: () => [{}], focus() { doc.activeElement = tile; } };
      assert.equal(run(tile, () => coach.draw("start-real")), "answer");
    } finally {
      doc.activeElement = saved.active;
      doc.getElementById = saved.getById;
      sb.getActiveViewElement = saved.view;
      sb.CSS = saved.css;
    }

    // Jede Funktion, die Karte oder Kasten neu zeichnet oder schließt, nimmt diesen Weg
    const src = fs.readFileSync(path.join(ROOT, "js/tutorial.js"), "utf8");
    const bodies = new Map([...src.matchAll(/^(?:async )?function (\w+)\([\s\S]*?^}/gm)].map(m => [m[1], m[0]]));
    const drawing = [...bodies].filter(([, body]) => /(?:coach|actionsEl)\.innerHTML = `/.test(body)).map(([name]) => name);
    assert.ok(drawing.length >= 3, drawing.join(", "));
    for (const name of new Set([...drawing, "updateTutorialCardUI", "startGuidedTutorialStep", "stopExerciseTutorial", "clearExerciseScaffold"])) {
      assert.match(bodies.get(name), /const restoreFocus = rememberTutorialFocus\(\);[\s\S]*restoreFocus\(\);/, name);
    }
  });

  runTest("4-Stufen-Demo-Buttons: einheitliche Position (Sekundär links, Primär rechts, Ghost in Meta-Zeile)", () => {
    const doneActs = sb.buildTutorialDoneActions("interval");
    assert.equal(doneActs.length, 2);
    assert.ok(doneActs[0].cls.includes("is-secondary"), "Abschluss-Demo: Sekundär-Button zuerst (links)");
    assert.ok(doneActs[1].cls.includes("is-primary"), "Abschluss-Demo: Primär-Button zuletzt (rechts)");

    // Hilfs-DOM für renderTutorialCardActions & openExerciseTutorialLens (Schritte 0, 1, 2)
    let focused = null;
    const makeNode = (tag) => {
      const n = {
        tagName: String(tag || "div").toUpperCase(),
        className: "",
        textContent: "",
        children: [],
        _listeners: {},
        classList: {
          add() {},
          remove() {},
          toggle() {}
        },
        appendChild(c) { this.children.push(c); return c; },
        addEventListener(ev, fn) { this._listeners[ev] = fn; },
        setAttribute() {},
        focus() { focused = this; },
        querySelectorAll() { return []; },
        set innerHTML(v) { if (v === "") this.children = []; this._html = v; },
        get innerHTML() { return this._html || ""; }
      };
      return n;
    };

    const origGetById = sb.document.getElementById;
    const origCreate = sb.document.createElement;
    const prevView = appState.currentView;
    const actionsEl = makeNode("div");
    const cardEl = makeNode("div");
    const stubs = {
      exerciseTutorialCard: cardEl,
      exTutorialActions: actionsEl,
      exTutorialStepBadge: makeNode("span"),
      exTutorialDots: makeNode("div"),
      exTutorialTitle: makeNode("strong"),
      exTutorialText: makeNode("p"),
      exTutorialRichBody: makeNode("div"),
      exTutorialMascot: makeNode("div")
    };

    try {
      sb.document.getElementById = (id) => stubs[id] || null;
      sb.document.createElement = (tag) => makeNode(tag);
      appState.currentView = "exercise";
      const seedEx = { type: "interval-melodic", choices: ["m2", "M2", "P5", "P8"] };

      // Schritt 1 (Hör-Idee) mit autoOffered: Sekundär links, Primär rechts, Ghost separat in Meta-Zeile
      sb.openExerciseTutorialLens(seedEx, "interval", 0, { autoOffered: true });
      assert.equal(actionsEl.children.length, 2, "Schritt 1 (autoOffered) hat Hauptzeile + Meta-Zeile");
      assert.equal(focused, cardEl, "Die Karte bekommt beim Öffnen den Fokus, sonst führt Tab durch die verdeckte Übung");
      const step0Row = actionsEl.children[0];
      const step0Meta = actionsEl.children[1];
      assert.equal(step0Row.className, "ex-tutorial-actions-row");
      assert.equal(step0Meta.className, "ex-tutorial-actions-meta");
      assert.ok(step0Row.children[0].className.includes("is-secondary"), "Schritt 1: Sekundär-Button links");
      assert.ok(step0Row.children[1].className.includes("is-primary"), "Schritt 1: Primär-Button rechts");
      assert.ok(step0Meta.children[0].className.includes("is-ghost"), "Schritt 1: Ghost-Link in eigener Meta-Zeile");

      // Schritt 2 (Direkt-Kontrast): Sekundär links, Primär rechts
      sb.openExerciseTutorialLens(seedEx, "interval", 1, { autoOffered: false });
      assert.equal(actionsEl.children.length, 1);
      const step1Row = actionsEl.children[0];
      assert.ok(step1Row.children[0].className.includes("is-secondary"), "Schritt 2: Zurück-Button links");
      assert.ok(step1Row.children[1].className.includes("is-primary"), "Schritt 2: Weiter-Button rechts");

      // Schritt 3 (Dein Hör-Trick): Sekundär links, Primär rechts
      sb.openExerciseTutorialLens(seedEx, "interval", 2, { autoOffered: false });
      assert.equal(actionsEl.children.length, 1);
      const step2Row = actionsEl.children[0];
      assert.ok(step2Row.children[0].className.includes("is-secondary"), "Schritt 3: Zurück-Button links");
      assert.ok(step2Row.children[1].className.includes("is-primary"), "Schritt 3: Start-CTA rechts");

      // Querformat-Bühne: setCentralStageMode behält has-detached-mascot & Coach-Klassen bei
      const stageClasses = new Set(["central-stage", "has-tutorial-coach", "is-coach-guided", "has-detached-mascot"]);
      const stageStub = {
        set className(v) {
          stageClasses.clear();
          String(v || "").split(/\s+/).filter(Boolean).forEach(c => stageClasses.add(c));
        },
        get className() { return Array.from(stageClasses).join(" "); },
        classList: {
          contains: (c) => stageClasses.has(c),
          add: (...cs) => cs.forEach(c => stageClasses.add(c)),
          remove: (...cs) => cs.forEach(c => stageClasses.delete(c)),
          toggle: (c, f) => { if (f === undefined ? !stageClasses.has(c) : f) stageClasses.add(c); else stageClasses.delete(c); }
        }
      };
      stubs.centralStageCard = stageStub;
      sb.setCentralStageMode("stage-playing");
      assert.ok(stageStub.classList.contains("has-detached-mascot"), "has-detached-mascot bleibt bei setCentralStageMode erhalten");
      assert.ok(stageStub.classList.contains("is-coach-guided"), "Coach-Klassen bleiben bei setCentralStageMode erhalten");
    } finally {
      sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
      sb.document.getElementById = origGetById;
      sb.document.createElement = origCreate;
      appState.currentView = prevView;
    }
  });

  t.test("Gesehene Einführungen: jede Gruppe bleibt nach dem Neustart gemerkt, auch wenn alle Übungen geöffnet wurden", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    state.currentView = "exercise";
    const groups = new Set();
    for (const [mode, spec] of Object.entries(getLex("EXERCISE_MODE_REGISTRY"))) {
      for (const level of spec.levels) {
        for (const melodyStyle of mode === "melody" ? ["play", "dictation"] : [undefined]) {
          sb.applyFullExerciseConfigToState({ mode, level, melodyStyle });
          sb.generateExercise();
          const id = sb.getTutorialGroupId(state.currentExercise);
          if (id) groups.add(id);
        }
      }
    }
    assert.ok(groups.size > 32, `nur ${groups.size} Gruppen gefunden – Aufzählung prüfen`);
    for (const id of groups) sb.markTutorialGroupSeen(id);

    const forgotten = (seen) => [...groups].filter(id => !seen.has(id));
    assert.deepStrictEqual(forgotten(sb.getSeenTutorialSet()), [], "direkt nach dem Ansehen vergessen");
    const reloaded = sb.loadUserProfile();
    assert.deepStrictEqual(forgotten(new Set(reloaded.seenTutorials)), [], "nach dem Neustart vergessen");

    // Obergrenze: genug Luft für neue Übungen; ist sie doch erreicht, fallen die ältesten Einträge heraus
    const max = getLex("SEEN_TUTORIALS_MAX");
    assert.ok(groups.size * 1.5 <= max, `SEEN_TUTORIALS_MAX (${max}) wird knapp für ${groups.size} Gruppen`);
    state.profile.seenTutorials = Array.from({ length: max }, (_, i) => `alt-${i}`);
    sb.markTutorialGroupSeen("neu");
    assert.equal(state.profile.seenTutorials.length, max);
    assert.ok(sb.getSeenTutorialSet().has("neu"));
    assert.ok(sb.loadUserProfile().seenTutorials.includes("neu"));
  });

  const FIRST_STEPS = [["chord-arp-up", 6], ["chord-arp-down", 6], ["interval-chords", 6], ["solfege", 1], ["notation-treble", 1], ["notation-bass", 1], ["tab-read", 1]];
  const makeExercise = (mode, level) => {
    sb.applyFullExerciseConfigToState({ mode, level });
    sb.generateExercise();
    return appState.currentExercise;
  };

  runTest("Erste Übungen: eine Karte in Alltagsworten, ab der nächsten Stufe wie gewohnt", () => {
    assert.deepEqual(Object.entries(getLex("FIRST_STEP_LEVELS")).sort(), [...FIRST_STEPS].sort());
    for (const [mode, level] of FIRST_STEPS) {
      const ex = makeExercise(mode, level);
      assert.ok(sb.isFirstStepExercise(ex), `${mode} ${level}: gilt nicht als erste Übung`);
      const recipe = sb.getTutorialRecipeFor(sb.getTutorialGroupId(ex), ex);
      assert.equal(recipe.isFirstStep, true, `${mode}: Einführung in Alltagsworten fehlt`);
      const options = recipe.lens.options(ex);
      assert.ok(options.length >= 2 && options.every(o => o.art.includes("<svg") && o.title && typeof o.play === "function"), `${mode}: Klänge mit Zeichnung fehlen`);
      const texts = [recipe.lens.title(ex), recipe.lens.text(ex), recipe.lens.note(ex), ...options.map(o => `${o.title} ${o.sub || ""}`),
        recipe.scaffold.anchorText(ex), recipe.scaffold.tipText?.(ex), sb.getFirstStepText(ex, "prompt"), sb.getFirstStepText(ex, "title")].filter(Boolean).join(" ");
      assert.doesNotMatch(texts, /Dreiklang|Arpeggio|Kadenz|Tonika|Tonart|Intervall|Terz|Stammton|Stufe \d|undefined|null/, `${mode}: unerklärtes Fachwort`);
    }
    for (const [mode, level] of [["chord-arp-up", 1], ["solfege", 2], ["notation-treble", 2], ["tab-read", 2]]) {
      const ex = makeExercise(mode, level);
      assert.equal(sb.isFirstStepExercise(ex), false, `${mode} ${level}: darf nicht als erste Übung gelten`);
      assert.equal(sb.getFirstStepText(ex, "prompt"), null);
      assert.ok(!sb.getTutorialRecipeFor(sb.getTutorialGroupId(ex), ex).isFirstStep);
    }
  });

  runTest("Erste Übungen: Prüfungen behalten den gewohnten Wortlaut", () => {
    const ex = makeExercise("chord-arp-up", 6);
    const prev = appState.exam;
    appState.exam = { ...prev, active: true };
    try {
      assert.equal(sb.isFirstStepExercise(ex), false);
    } finally {
      appState.exam = prev;
    }
  });

  runTest("Erste Übungen: Solfège stellt nur Töne vor, die auf Stufe 1 auch vorkommen, und der Tipp passt zum Ton", () => {
    const tips = new Map();
    let ex;
    for (let i = 0; i < 80; i++) {
      ex = makeExercise("solfege", 1);
      const recipe = sb.getTutorialRecipeFor("solfege", ex);
      tips.set(ex.targetItem.syllable, recipe.scaffold.tipText(ex));
    }
    const shown = sb.getTutorialRecipeFor("solfege", ex).lens.options(ex).map(o => o.id);
    assert.deepEqual([...tips.keys()].filter(s => !shown.includes(s)), []);
    assert.equal(new Set(tips.values()).size, tips.size, "jeder Ton braucht seinen eigenen Tipp");
  });

  runTest("Erste Übungen: Notentipp zählt von unten und nennt die richtige Richtung", () => {
    const recipeFor = ex => sb.getTutorialRecipeFor(sb.getTutorialGroupId(ex), ex);
    const ex = makeExercise("notation-treble", 1);
    const tip = staffStep => recipeFor(ex).scaffold.tipText({ ...ex, targetItem: { ...ex.targetItem, clefId: "treble", staffStep } });
    assert.equal(tip(3), "Die 2. Linie von unten ist G. Zähle von dort nach oben.");
    assert.equal(tip(-1), "Die 1. Linie von unten ist E. Zähle von dort nach unten.");
    assert.equal(tip(2), "Genau diese Linie zeigt dir der Schlüssel an.");
  });
};
