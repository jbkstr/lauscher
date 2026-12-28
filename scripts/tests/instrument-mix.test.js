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
      sb.loadNextRotationStem(Date.now() + 20000);
      sb.loadNextRotationStem(Date.now() + 60000);
      sb.loadNextRotationStem(Date.now() + 120000);
      assert.deepEqual(asked, ["guitar", "strings", "brass", "voice"]);
    });
  });
};
