/** Bestandstests für registry (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "fast";
  t.suite("registry");
  runTest("Architektur (Paket 5.1): Zentrale EXERCISE_MODE_REGISTRY konsistent über alle Kataloge (A-29)", () => {
    const reg = getLex("EXERCISE_MODE_REGISTRY");
    const mixCat = getLex("MIX_MODE_CATALOG");
    const singCat = getLex("SING_MATCH_MODE_CATALOG");
    const midiCat = getLex("MIDI_PLAY_MODE_CATALOG");
    const catMap = getLex("MODE_CATEGORY_MAP");
    const nodeKeys = getLex("PRACTICE_NODE_LEVEL_SETTING");
    const explorerPolicy = getLex("EXPLORER_MODE_POLICY");
    const dailyLevels = getLex("DAILY_ROUND_MODE_LEVELS");

    const validCats = new Set(["cadence", "interval", "chords", "melody", "solfege", "rhythm", "production", "modes", "notation"]);
    const entries = Object.entries(reg);
    assert.ok(entries.length >= 35, "EXERCISE_MODE_REGISTRY muss alle Übungsmodi enthalten");

    for (const [mode, spec] of entries) {
      assert.ok(validCats.has(spec.category), `Ungültige Kategorie für ${mode}: ${spec.category}`);
      assert.ok(typeof spec.label === "string" && spec.label.length > 0, `Fehlendes Label für ${mode}`);
      assert.ok(Array.isArray(spec.levels) && spec.levels.length >= 1, `Fehlende Stufenliste für ${mode}`);
      assert.equal(typeof spec.supportsBpm, "boolean", `supportsBpm muss Boolean sein für ${mode}`);
      assert.equal(catMap[mode], spec.category, `MODE_CATEGORY_MAP für ${mode} muss aus Registry stammen`);
      if (spec.levelSettingKey) {
        assert.ok(
          Object.prototype.hasOwnProperty.call(appState.settings, spec.levelSettingKey),
          `levelSettingKey "${spec.levelSettingKey}" von ${mode} muss in state.settings existieren`
        );
      }
      if (spec.kind === "mix") assert.ok(mixCat[mode], `${mode} muss in MIX_MODE_CATALOG sein`);
      if (spec.kind === "sing") assert.ok(singCat[mode], `${mode} muss in SING_MATCH_MODE_CATALOG sein`);
      if (spec.kind === "midi") assert.ok(midiCat[mode], `${mode} muss in MIDI_PLAY_MODE_CATALOG sein`);
      if (spec.practiceNodeLevelKey) assert.equal(nodeKeys[mode], spec.practiceNodeLevelKey);
      if (typeof spec.explorerMaxLevel === "number") assert.equal(explorerPolicy.maxLevelsByMode[mode], spec.explorerMaxLevel);
      if (Array.isArray(spec.dailyRoundLevels)) {
        assert.deepEqual([...dailyLevels[mode]], [...spec.dailyRoundLevels]);
      }
    }
    assert.equal(sb.getCategoryForMode("interval-custom"), "interval");
    assert.equal(sb.getExerciseModeLevelSettingKey("prod-soundstage"), "prodSoundstageDifficulty");
    assert.equal(sb.doesExerciseModeSupportBpm("prod-soundstage"), false);
    assert.equal(sb.doesExerciseModeSupportBpm("cadence"), true);
  });

  // =====================================================
  runTest("Architektur (Paket 5.2): js/music-utils.js & zentraler HTML-Escaper (A-29)", () => {
    assert.equal(sb.midiToNote(60), "C4");
    assert.equal(sb.midiToNote(69), "A4");
    assert.equal(sb.midiToNote(61), "C#4");
    assert.equal(sb.noteToMidi("C4"), 60);
    assert.equal(sb.noteToMidi("A4"), 69);
    assert.equal(sb.noteToMidi("F#3"), 54);
    assert.equal(sb.noteToMidi("F♯3"), 54);
    assert.equal(sb.noteToMidi("Bb2"), 46);
    assert.equal(sb.noteToMidi("E♭4"), 63);
    assert.equal(sb.noteToMidi("H3"), 59);
    assert.equal(sb.noteToMidi("ungueltig"), null);
    assert.ok(Math.abs(sb.midiToFreq(69) - 440) < 1e-9);
    assert.ok(Math.abs(sb.midiToFreq(69, 442) - 442) < 1e-9);
    assert.ok(Math.abs(sb.freqToMidi(440) - 69) < 1e-9);
    assert.ok(Math.abs(sb.freqToMidi(261.625565) - 60) < 1e-4);
    assert.equal(sb.normalizePitchClass(-1), 11);
    assert.equal(sb.formatPitchClassDisplay(11, { german: true, style: "unicode" }), "H");
    assert.equal(sb.formatPitchClassDisplay(11, { german: false, style: "unicode" }), "B");
    assert.equal(sb.escapeHtml(`<a "x"&'y'>`), "&lt;a &quot;x&quot;&amp;&#39;y&#39;&gt;");
    assert.equal(typeof sb.escapeIntervalSvgText, "undefined", "Duplikat escapeIntervalSvgText muss entfernt sein");
    assert.equal(typeof sb.escapeWhySoundHtml, "undefined", "Duplikat escapeWhySoundHtml muss entfernt sein");
  });

  // =====================================================
};
