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
  // Je Übung und Stufe einmal einstellen und prüfen: So fällt auf, wenn eine Funktion eine Übung nicht kennt
  // und still auf die Intervalle oder eine nicht vorhandene Einstellung zurückfällt.
  function eachModeLevel(state, visit) {
    for (const [mode, spec] of Object.entries(getLex("EXERCISE_MODE_REGISTRY"))) {
      for (const level of spec.levels) {
        state.settings.mode = mode;
        if (spec.levelSettingKey) state.settings[spec.levelSettingKey] = level;
        visit(mode, level, spec);
      }
    }
  }

  t.test("Kopfzeile: jede Übung nennt sich selbst und jede Stufe anders", (ctx) => {
    const state = ctx.resetAppState();
    const seen = new Map();
    eachModeLevel(state, (mode, level, spec) => {
      for (const long of [true, false]) {
        const text = state.getModeSummaryText(long);
        assert.ok(text && !/undefined|null|NaN/.test(text), `${mode} ${level}: „${text}“`);
        if (long && spec.category !== "interval") assert.ok(!text.startsWith("Intervalle •"), `${mode} ${level} heißt „${text}“`);
        const key = `${mode}|${long}|${text}`;
        assert.ok(!seen.has(key), `${mode}: Stufen ${seen.get(key)} und ${level} heißen beide „${text}“`);
        seen.set(key, level);
      }
    });
    state.settings.mode = "voice-listening";
    state.settings.voiceListeningLevel = 3;
    assert.equal(state.getModeSummaryText(false), "Stimmen heraushören · Stufe 3");
  });

  t.test("Stufennamen in Mixen, Hausaufgaben und Lernpfaden stimmen mit denen im Fortschritt überein", (ctx) => {
    const state = ctx.resetAppState();
    eachModeLevel(state, (mode, level) => {
      if (mode === "melody" || sb.isCadenceMode(mode)) return; // eigene Zusätze (Tonart, Zufallstakt)
      const nodeKey = sb.getPracticeNodeKeyFromSettings(state.settings);
      if (nodeKey) assert.equal(sb.getLevelDisplayForMix(mode, level), sb.describePracticeNode(nodeKey).level, `${mode} ${level}`);
    });
    assert.equal(sb.getLevelDisplayForMix("notation-grand", 4), "Stufe 4 (Akkorde • Beide Hände)");
    assert.equal(sb.getLevelDisplayForMix("notation-chords", 3), "Stufe 3 (Umkehrungen)");
    assert.equal(sb.getLevelDisplayForMix("notation-treble", 3), "Stufe 3 (±3 Hilfslinien)");
  });

  t.test("Übungsnamen in Mixen sind in allen zwölf Sprachen übersetzt", () => {
    const tables = getLex("LOCALIZED_TABLES_BY_LANG");
    const missing = [];
    for (const lang of getLex("VALID_LANGUAGES").filter(code => code !== "de")) {
      for (const mode of Object.keys(getLex("MIX_MODE_CATALOG"))) {
        if (!tables[lang]?.mixModes?.[mode]) missing.push(`${lang}: ${mode}`);
      }
    }
    assert.deepEqual(missing, []);
  });

  t.test("Eine Übung heißt überall wie auf ihrer Übungsseite, in jeder Sprache", (ctx) => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const plain = (text) => text.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/^\d+\.\s*/, "").replace(/\s+/g, "");
    let compared = 0;
    for (const language of getLex("VALID_LANGUAGES")) {
      state.settings.language = language;
      for (const category of new Set(Object.values(registry).map(spec => spec.category))) {
        sb.openCategoryPage(category, { skipHistoryPush: true });
        const cards = dom.el("categoryPageContent").innerHTML.split('data-open-cat-section="').slice(1);
        for (const card of cards) {
          const mode = card.slice(0, card.indexOf('"'));
          const title = card.match(/class="category-type-title">([\s\S]*?)class="category-type-/)?.[1];
          if (!registry[mode] || !title) continue;
          const name = sb.getLocalizedExamModeName(mode);
          assert.ok(plain(title).startsWith(plain(name).split("•")[0]), `${language} ${mode}: „${name}“ statt „${plain(title)}“`);
          compared++;
        }
      }
      for (const [mode, spec] of Object.entries(registry)) {
        const name = sb.getLocalizedExamModeName(mode);
        assert.equal(sb.getHomeworkModeDisplayName(mode), name, `${language} ${mode}`);
        if (spec.kind === "mix") assert.equal(sb.getLocalizedMixModeLabel(mode), name, `${language} ${mode}`);
      }
    }
    assert.ok(compared > 40 * getLex("VALID_LANGUAGES").length, `nur ${compared} Titel verglichen`);
  });

  t.test("Gespeicherte Übungen mit altem Standardnamen bekommen den heutigen, eigene Titel bleiben", () => {
    const legacy = getLex("LEGACY_EXERCISE_LABELS");
    for (const [mode, title] of Object.entries(legacy)) {
      const label = sb.getDefaultExerciseLabelForCatalog(mode);
      assert.notEqual(title, label, mode);
      assert.equal(sb.sanitizeSavedExerciseEntry({ mode, level: 1, title }).title, label, mode);
      assert.equal(sb.sanitizeExerciseTitle("Mein Abend", mode), "Mein Abend");
    }
    const mix = sb.sanitizeMixEntry({ title: "Akkorde (Gleichz.)", steps: [{ mode: "interval-chords", level: 1, title: "Akkorde (Gleichz.)" }] });
    assert.equal(mix.title, "Akkorde (Gleichzeitig)");
    assert.equal(mix.steps[0].title, "Akkorde (Gleichzeitig)");
  });

  t.test("Serie: gilt in jeder Übung nur für die eingestellte Stufe, beim Tippen getrennt nach Gehör und Noten", (ctx) => {
    const state = ctx.resetAppState();
    const seen = new Map();
    eachModeLevel(state, (mode, level) => {
      const key = sb.getExerciseStreakScopeKey();
      assert.ok(key.startsWith(mode) && !/undefined|null|NaN/.test(key), `${mode} ${level}: ${key}`);
      assert.ok(!seen.has(key), `${mode} ${level} teilt sich die Serie mit ${seen.get(key)}`);
      seen.set(key, `${mode} ${level}`);
    });

    state.settings.mode = "rhythm-tap";
    const countAfter = (change) => {
      sb.syncExerciseStreakScope();
      state.streakState.count = 4;
      change();
      sb.syncExerciseStreakScope();
      return state.streakState.count;
    };
    state.setRhythmLevel("rhythm-tap", 2, false);
    assert.equal(countAfter(() => {}), 4, "gleiche Übung: Serie läuft weiter");
    assert.equal(countAfter(() => state.setRhythmLevel("rhythm-tap", 2, true)), 0, "vom Gehör zu den Noten");
    assert.equal(countAfter(() => state.setRhythmLevel("rhythm-tap", 3, true)), 0, "nächste Stufe");
  });

  t.test("Registry-Wächter (B-18): Alle 70+ Modi generieren gültig, Review-Scopes überstehen Sanitizer, Obergrenzen & Fortschrittsschlüssel passen", (ctx) => {
    const state = ctx.resetAppState();
    const reg = getLex("EXERCISE_MODE_REGISTRY");
    const today = Math.floor(Date.now() / 86400000);
    const seenGroups = new Set();
    let totalModeLevels = 0;

    for (const [mode, spec] of Object.entries(reg)) {
      totalModeLevels += spec.levels.length;
      for (const level of spec.levels) {
        state.settings.mode = mode;
        if (spec.levelSettingKey) state.settings[spec.levelSettingKey] = level;
        // B-13: Jeder Modus mit mehreren Stufen hat einen gültigen Fortschritts-Schlüssel
        if (spec.levels.length > 1) {
          const nodeKey = sb.getPracticeNodeKeyFromSettings(state.settings);
          assert.ok(typeof nodeKey === "string" && nodeKey.length >= 3, `${mode} L${level}: fehlender Fortschritts-Schlüssel`);
        }
        sb.generateExercise();
        const ex = state.currentExercise;
        assert.ok(ex && typeof ex === "object" && typeof ex.type === "string" && ex.type.length > 0, `${mode} L${level}: ungültige Aufgabe`);

        // B-14: Jeder gesetzte reviewScope muss sanitizeReviewWeights überstehen
        if (ex.reviewScope) {
          const sampleKey = String(ex.reviewKey || "sample");
          const sanitized = sb.sanitizeReviewWeights({ [ex.reviewScope]: { [sampleKey]: [2.5, today] } });
          assert.ok(
            sanitized[ex.reviewScope] && sanitized[ex.reviewScope][sampleKey],
            `${mode} L${level}: reviewScope "${ex.reviewScope}" wird von sanitizeReviewWeights verworfen`
          );
        }

        // Jede Aufgabe hat eine gültige Tutorial-Gruppe, gültige Tutorial-Metadaten und übersteht refreshExerciseLocalization()
        const groupId = sb.getTutorialGroupId(ex);
        assert.ok(
          typeof groupId === "string" && /^[a-z0-9-]{2,32}$/.test(groupId),
          `${mode} L${level}: ungültige Tutorial-Gruppe "${groupId}"`
        );
        const meta = sb.getTutorialMeta(groupId, ex);
        assert.ok(
          meta && typeof meta.title === "string" && meta.title.length > 0
            && typeof meta.intro === "string" && meta.intro.length > 0
            && typeof meta.listen === "string" && meta.listen.length > 0
            && typeof meta.answerPrompt === "function",
          `${mode} L${level}: unvollständige Tutorial-Metadaten für Gruppe "${groupId}"`
        );
        sb.refreshExerciseLocalization(ex);
        seenGroups.add(groupId);
      }
    }

    // B-04, B-15, B-16: Obergrenzen müssen die tatsächliche Anzahl Modi/Gruppen/Stufen abdecken
    assert.ok(getLex("SEEN_TUTORIALS_MAX") >= seenGroups.size, `SEEN_TUTORIALS_MAX (${getLex("SEEN_TUTORIALS_MAX")}) < Tutorial-Gruppen (${seenGroups.size})`);
    assert.ok(getLex("REVIEW_WEIGHTS_MAX_SCOPES") >= Object.keys(reg).length, `REVIEW_WEIGHTS_MAX_SCOPES < Modi (${Object.keys(reg).length})`);
    assert.ok(getLex("LEVEL_STATS_MAX_ENTRIES") >= totalModeLevels * 2, `LEVEL_STATS_MAX_ENTRIES (${getLex("LEVEL_STATS_MAX_ENTRIES")}) zu knapp für ${totalModeLevels} Stufen`);

    // B-13: midi-interval Fortschritts-Schlüssel passt zwischen Settings und Knopf
    for (const lvl of reg["midi-interval"].levels) {
      state.settings.mode = "midi-interval";
      state.settings.midiIntervalDifficulty = lvl;
      assert.equal(sb.getPracticeNodeKeyFromSettings(state.settings), `midi-interval:${lvl}`);
      assert.equal(sb.getExerciseProgressNodeKey({ dataset: { launchMidiInt: String(lvl) } }), `midi-interval:${lvl}`);
    }

    // B-23: rhythmDictationGuided in Hausaufgaben-Links & keyMode/timeSig im Übungsstand
    for (const guidedMode of getLex("RHYTHM_DICTATION_GUIDED_MODES")) {
      const hash = sb.encodeHomeworkHash({ mode: guidedMode, level: 1, rhythmDictationGuided: true });
      const parsed = sb.parseHomeworkHash(hash);
      assert.equal(parsed?.rhythmDictationGuided, true, `${guidedMode}: rhythmDictationGuided fehlt nach Hash-Roundtrip`);
      state.settings.rhythmDictationGuided = false;
      sb.applyFullExerciseConfigToState(parsed);
      assert.equal(state.settings.rhythmDictationGuided, true, `${guidedMode}: rhythmDictationGuided nach Start nicht gesetzt`);
    }
    state.settings.keyMode = "easy";
    state.settings.timeSig = "6/8";
    const snap = sb.snapshotPracticeSettings(state.settings);
    assert.equal(snap.keyMode, "easy");
    assert.equal(snap.timeSig, "6/8");
  });

  // =====================================================
};
