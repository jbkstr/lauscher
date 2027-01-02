/** Klangwahl: gemerkte Mix-Presets und wechselndes Instrument je Aufgabe (js/instrument-mix.js). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("instrument-mix");
  const plain = value => JSON.parse(JSON.stringify(value));
  const audioEngine = getLex("audioEngine");
  const STEMS = plain(getLex("INSTRUMENT_ROTATION_STEMS"));
  const MODES = plain(getLex("INSTRUMENT_ROTATION_MODES"));
  const PIANO = plain(getLex("INSTRUMENT_MIX_PRESETS")).piano;
  const sounding = () => Object.entries(plain(sb.getPlaybackMixer())).filter(([, level]) => level > 0).map(([stem]) => stem);

  function resetRotation(readyStems) {
    getLex("instrumentRotationBag = []; lastInstrumentRotationStem = null; instrumentRotationLoad = null; instrumentRotationRequested.clear()");
    Object.keys(audioEngine.sampledStems).forEach(stem => { audioEngine.sampledStems[stem] = readyStems.includes(stem); });
  }

  /** Übungsansicht mit wechselndem Instrument, danach ist die Engine wie vorher */
  function withRotation(ctx, readyStems, fn) {
    const state = ctx.resetAppState();
    const before = { ...audioEngine.sampledStems };
    const { graphBuilt, prefetchStem } = audioEngine;
    resetRotation(readyStems);
    sb.setInstrumentPreset("rotate");
    state.currentView = "exercise";
    state.settings.mode = "interval-melodic";
    try { return fn(state); } finally {
      resetRotation([]);
      Object.assign(audioEngine.sampledStems, before);
      audioEngine.graphBuilt = graphBuilt;
      audioEngine.prefetchStem = prefetchStem;
    }
  }

  t.test("Klangwahl übersteht Neustart, Import und Sicherung; Zurücksetzen bringt das Klavier", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const restart = () => plain(sb.readInstrumentMixState(sb.loadUserProfile()));
    assert.equal(state.activePreset, "piano");
    for (const preset of ["duo", "ensemble", "orchestra", "rotate", "piano"]) {
      assert.ok(sb.setInstrumentPreset(preset));
      assert.equal(restart().activePreset, preset);
      assert.deepEqual(restart().mixer, plain(getLex("INSTRUMENT_MIX_PRESETS"))[preset]);
    }
    assert.equal(sb.setInstrumentPreset("unbekannt"), false);

    state.mixer = { ...state.mixer, piano: 0, strings: 0.55 };
    sb.adoptCustomInstrumentMix();
    assert.equal(restart().activePreset, "custom");
    assert.deepEqual(restart().mixer, { ...PIANO, piano: 0, strings: 0.55 });
    // Ein anderes Preset vergisst den eigenen Mix nicht
    sb.setInstrumentPreset("duo");
    assert.equal(restart().customMixer.strings, 0.55);

    state.profile = sb.createDefaultProfile();
    sb.applyInstrumentMixFromProfile();
    assert.equal(state.activePreset, "piano");
    assert.deepEqual(plain(state.mixer), PIANO);
  });

  t.test("Stumme oder kaputte Klangwahl wird beim Laden zum Klavier", { tier: "fast" }, () => {
    const silent = { piano: 0, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0.9 };
    for (const raw of [undefined, null, [], "duo", {}, { preset: "toString" }, { preset: "custom" }, { preset: "custom", custom: silent },
      { preset: "custom", custom: { piano: "1", guitar: NaN } }]) {
      assert.deepEqual(plain(sb.sanitizeInstrumentMix(raw)), { preset: "piano", custom: PIANO }, JSON.stringify(raw));
    }
    const loud = plain(sb.sanitizeInstrumentMix({ preset: "custom", custom: { guitar: 7, brass: -1, other: 1 } }));
    assert.deepEqual(loud, { preset: "custom", custom: { ...PIANO, piano: 0, guitar: 1 } });
    assert.deepEqual(plain(sb.sanitizeInstrumentMix(loud)), loud);
  });

  t.test("Wechselnd: genau ein Instrument je Aufgabe, nie zweimal hintereinander, alle gleich oft", { tier: "fast" }, ctx => {
    withRotation(ctx, STEMS, state => {
      const count = Object.fromEntries(STEMS.map(stem => [stem, 0]));
      let last = null;
      for (let i = 0; i < 200; i++) {
        sb.generateExercise();
        const [stem, ...more] = sounding();
        assert.deepEqual(more, []);
        assert.notEqual(stem, last);
        // Wiederholen, Vergleich und klingende Antwort bleiben beim Instrument
        assert.deepEqual([sounding(), sounding()], [[stem], [stem]]);
        assert.equal(state.currentExercise.rotationStem, stem);
        count[stem]++;
        last = stem;
      }
      for (const stem of STEMS) assert.ok(count[stem] >= 34 && count[stem] <= 46, `${stem}: ${count[stem]}`);
    });
  });

  t.test("Wechselnd gilt nur in passenden Übungen, nie in Prüfungen, Werkzeugen und auf der Startseite", { tier: "fast" }, ctx => {
    withRotation(ctx, ["guitar"], state => {
      state.currentExercise = { rotationStem: "guitar" };
      assert.deepEqual(sounding(), ["guitar"]);
      sb.applyPlaybackMixer();
      assert.equal(audioEngine.stemTrims.guitar, getLex("INSTRUMENT_ROTATION_TRIMS").guitar);
      for (const patch of [{ currentView: "home" }, { currentView: "freeplay" }, { exam: { active: true } }, { currentExercise: null }, { activePreset: "piano" }]) {
        const old = Object.fromEntries(Object.keys(patch).map(key => [key, state[key]]));
        Object.assign(state, patch);
        assert.deepEqual(sounding(), ["piano"], JSON.stringify(patch));
        sb.applyPlaybackMixer();
        assert.deepEqual(plain(audioEngine.stemTrims), {});
        Object.assign(state, old);
      }
      for (const mode of Object.keys(getLex("EXERCISE_MODE_REGISTRY"))) {
        state.settings.mode = mode;
        assert.deepEqual(sounding(), [MODES.includes(mode) ? "guitar" : "piano"], mode);
      }
      for (const mode of MODES) assert.ok(getLex("EXERCISE_MODE_REGISTRY")[mode], mode);
    });
  });

  t.test("Wechselnd: Gitarre behält enge und weite Lage, Quinte und Kadenzbass", { tier: "fast" }, () => {
    const engine = getLex("new AudioEngine()");
    engine.rawCtx = { currentTime: 0 };
    engine.isInitialized = true;
    const played = [];
    engine.guitar = { triggerAttackRelease(notes) { played.push([...notes]); } };
    const guitar = { ...PIANO, piano: 0, guitar: 0.9 };
    engine.setMixerGains(guitar, getLex("INSTRUMENT_ROTATION_TRIMS"));
    const c7 = ["C4", "E4", "G4", "A#4"];
    const cases = [c7, ...["close", "open"].map(spacing =>
      [...sb.buildChordVoicingForSpacing(60, "maj", 1, spacing, "C").notes])];
    for (const notes of cases) {
      engine.playStep(notes, 1.2, null, "cadence");
      assert.deepEqual(played.pop(), notes);
    }
    engine.playStep(c7, 1, "E3", "cadence");
    assert.deepEqual(played.pop(), ["E3", ...c7]);
    engine.setMixerGains(guitar);
    engine.playStep(c7, 1.2, null, "cadence");
    assert.deepEqual(played.pop(), [...sb.getGuitarChordVoicing(c7)], "eigener Mix behält Gitarrengriffe");
  });

  t.test("Wechselnd: Pegel folgen der Tonlage, der erste Intervallton verrät keine Lösung", { tier: "fast" }, () => {
    const gain = sb.rotationNoteGain;
    for (const stem of STEMS) {
      assert.equal(getLex("ROTATION_PITCH_DB10")[stem].length, 49);
      for (let midi = 24; midi <= 96; midi++) {
        const single = gain(stem, midi, "interval", null, 0.85);
        const echo = gain(stem, midi, "success-echo", null, 0.25);
        assert.ok(single > 0.3 && single < 2 && echo > 0.3 && echo < 2);
        assert.notEqual(single, echo);
      }
      const up = sb.intervalPhrasing("F3", "C4", 0);
      const down = sb.intervalPhrasing("F3", "C3", 0);
      const first = gain(stem, 53, "interval", up, 0.7);
      assert.equal(first, gain(stem, 53, "interval", down, 0.7));
      assert.equal(first, gain(stem, 60, "interval", { ...up, index: 1 }, 0.9));
    }
    assert.ok(gain("strings", 65, "interval", null, 0.45) > gain("strings", 65, "interval", null, 0.85));
    assert.ok(gain("guitar", 48, "interval", null, 0.85) < 1);
    assert.ok(gain("guitar", 77, "interval", null, 0.85) > 1);
    assert.ok(gain("strings", 60, "cadence", null, 2.4) < gain("strings", 60, "cadence", null, 0.8));
  });

  t.test("Wechselnd: klingende Antwort behält Anschlag und Dynamik, eigene Mischungen bleiben unverändert", { tier: "fast" }, () => {
    const engine = getLex("new AudioEngine()");
    engine.rawCtx = { currentTime: 0 };
    engine.isInitialized = true;
    const calls = [];
    engine.piano = { triggerAttackRelease(notes, dur, at, vel, env) { calls.push({ vel, env }); } };
    for (const trims of [getLex("INSTRUMENT_ROTATION_TRIMS"), null]) {
      engine.setMixerGains(PIANO, trims);
      engine.playStep(["C4", "G4"], 0.3, null, "success-echo", { velocity: 0.65, releaseSec: 0.2 });
    }
    const [rotating, plainPiano] = calls;
    assert.equal(rotating.vel, plainPiano.vel);
    assert.equal(rotating.env.dynamic, 0.65);
    assert.equal(rotating.env.releaseSec, 0.2);
    assert.equal(rotating.env.rotationGain(60), sb.rotationNoteGain("piano", 60, "success-echo", null, 0.3));
    assert.notEqual(rotating.env.rotationGain(60), rotating.env.rotationGain(67));
    assert.equal(plainPiano.env.rotationGain, undefined);
  });

  t.test("Fehlende Aufnahmen laden einzeln, bis dahin wechselt nur, was bereit ist", { tier: "fast" }, ctx => {
    withRotation(ctx, ["piano"], () => {
      const asked = [];
      audioEngine.graphBuilt = true;
      audioEngine.prefetchStem = stem => asked.push(stem);
      const next = () => { sb.generateExercise(); return sounding()[0]; };
      assert.equal(next(), "piano");
      assert.equal(next(), "piano");
      assert.deepEqual(asked, ["guitar"], "nur eine Aufnahme zugleich");
      audioEngine.sampledStems.guitar = true;
      assert.deepEqual([next(), next(), next(), next()].sort(), ["guitar", "guitar", "piano", "piano"]);
      assert.deepEqual(asked, ["guitar", "strings"]);
      // Kommt eine Aufnahme nicht an, blockiert sie die übrigen nicht
      sb.loadNextRotationStem(ctx.clock.now() + 20000);
      sb.loadNextRotationStem(ctx.clock.now() + 60000);
      sb.loadNextRotationStem(ctx.clock.now() + 120000);
      assert.deepEqual(asked, ["guitar", "strings", "brass", "voice"]);
      // … und bekommt später einen neuen Versuch, z. B. nach kurzem Offline
      sb.loadNextRotationStem(ctx.clock.now() + 200000);
      assert.deepEqual(asked.slice(4), ["strings"]);
    });
  });

  t.test("N-07: iOS-LRU entlädt älteste ungenutzte Stems, schützt Klavier & aktive Stimmen und lädt bei Rotation neu", { tier: "fast" }, ctx => {
    const engine = getLex("new AudioEngine()");
    const disconnected = [];
    const makeNode = name => ({ disconnect() { disconnected.push(name); } });
    for (const key of ["piano", "guitar", "strings", "brass"]) {
      engine.sampledStems[key] = true;
      engine[`${key}FallbackSynth`] = { fallback: key };
      engine[key] = { activeVoices: [], releaseAll() {}, velocityLayerStore: { samples: { p: [1] }, loading: {} } };
      engine.markStemUsed(key);
    }
    engine.demoGains.guitar = makeNode("demoGain:guitar");
    engine.demoReverbSends.guitar = makeNode("demoRev:guitar");
    engine.demoSamplers.guitar = { activeVoices: [], releaseAll() {} };
    engine.stemLevels = { piano: 0.9, guitar: 0, strings: 0.7, brass: 0, voice: 0, bass: 0 };
    sb.window.EARLAB_SAMPLE_PACKS = { guitar: { notes: { C4: "x" }, velocityLayers: { p: { notes: { C4: "y" } } } } };

    // strings ist im Mixer aktiv, brass ist geschützt → nur guitar wird entladen, piano bleibt immer
    const evicted = plain(engine.evictUnusedSampledStems({ maxNonPiano: 1, protectedStems: ["brass"], force: true }));
    assert.deepEqual(evicted, ["guitar"]);
    assert.equal(engine.sampledStems.piano, true);
    assert.equal(engine.sampledStems.strings, true);
    assert.equal(engine.sampledStems.brass, true);
    assert.equal(engine.sampledStems.guitar, false);
    assert.deepEqual(plain(engine.guitar), { fallback: "guitar" });
    assert.equal("guitar" in sb.window.EARLAB_SAMPLE_PACKS, false);
    assert.deepEqual(disconnected.sort(), ["demoGain:guitar", "demoRev:guitar"]);

    // Was Raumklang, Studio-Mix, Hörpause oder Schlussmusik gerade braucht, bleibt zusammen geladen, bis etwas anderes dran ist
    const band = ["guitar", "strings", "brass", "bass"];
    const mixEngine = getLex("new AudioEngine()");
    mixEngine.stemLevels = { piano: 0.9 };
    mixEngine.prefetchStem = stem => {
      mixEngine.sampledStems[stem] = true;
      mixEngine.markStemUsed(stem);
      mixEngine.evictUnusedSampledStems({ protectedStems: [stem], force: true });
    };
    mixEngine.sampledStems.piano = true;
    mixEngine.sampledStems.voice = true;
    mixEngine.prefetchClosingMusic(["piano", ...band, "perc"], []);
    assert.equal(mixEngine.isClosingMusicReady(["piano", ...band]), true, "alle Instrumente des Stücks sind zugleich bereit");
    assert.equal(mixEngine.sampledStems.voice, false, "ungenutzte weichen");
    mixEngine.prefetchSoundstageStems(["piano", "voice"]);
    assert.deepEqual(band.filter(stem => mixEngine.sampledStems[stem]), ["bass"], "danach gilt wieder die Obergrenze");

    // Laufende Stimmen schützen einen Stem vor Entladung
    engine.brass.activeVoices = [{}];
    assert.deepEqual(plain(engine.evictUnusedSampledStems({ maxNonPiano: 0, force: true })), []);

    // Entladener Stem wird in der Rotation nach einem vollen Durchlauf wieder angefordert
    withRotation(ctx, ["piano", "strings", "brass", "voice"], () => {
      const asked = [];
      audioEngine.graphBuilt = true;
      audioEngine.prefetchStem = stem => asked.push(stem);
      sb.loadNextRotationStem(Date.now());
      assert.deepEqual(asked, ["guitar"]);
      audioEngine.sampledStems.guitar = true;
      sb.noteInstrumentRotationStemEvicted("guitar");
      audioEngine.sampledStems.guitar = false;
      sb.loadNextRotationStem(Date.now() + 20000);
      assert.deepEqual(asked, ["guitar", "guitar"]);
    });

    // Studio-Bus trennt Filter- & Breiten-Nodes sauber und Studio-Hall-IRs lassen sich freigeben
    const studioNodes = [];
    const stubNode = (name) => ({
      gain: { value: 0, cancelScheduledValues() {}, setTargetAtTime() {} },
      frequency: { value: 0 }, Q: { value: 0 }, pan: { value: 0 },
      connect() {}, disconnect() { studioNodes.push(name); }
    });
    engine.rawCtx = {
      currentTime: 0,
      createGain: () => stubNode("gain"),
      createStereoPanner: () => stubNode("panner"),
      createBiquadFilter: () => stubNode("filter"),
      createChannelSplitter: () => stubNode("splitter"),
      createChannelMerger: () => stubNode("merger")
    };
    engine.masterGain = stubNode("master");
    const bus = engine.createSoundstageTrackBus(0, 0.8, 0, { width: 0.5, filterHz: 4000 });
    assert.equal(bus.extraNodes.length, 7, "1 Filter + Splitter + Merger + 4 Share-Gains");
    engine.studioReverbIRs = { rawCtx: engine.rawCtx, buffers: { room: {} } };
    assert.equal(engine.releaseStudioReverbIRs(), true);
    assert.equal(engine.studioReverbIRs, null);
  });
};
