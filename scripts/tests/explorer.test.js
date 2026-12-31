// Entdecker-Modus (Paket 2): Die Richtlinie (EXPLORER_MODE_POLICY, abgeleitet aus explorerMaxLevel der Registry)
// gilt an jedem Einstiegspunkt gleich: Kategorie-Seiten, Tagesrunde, Schnell-Mixe, Übe-Mixe, Lernpfade, Prüfungen,
// „Gerade knifflig“-Drill und „Jetzt im Gehör trainieren“. Hausaufgaben-Links bleiben bewusst frei (Bestandstest).
// PIN, Theme-Sperre und Grundfilter prüft der Bestandstest in run-tests.js.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  function setup(ctx) {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom();
    state.settings.explorerMode = true;
    return state;
  }

  // Die eine Wahrheit: erlaubt, wenn die Registry eine Entdecker-Höchststufe nennt und die Stufe darunter liegt.
  // Die Einstiegsstufe steht im Lernweg vor Stufe 1 und ist deshalb trotz angehängter Nummer erlaubt.
  function policyAllows(mode, level) {
    const policy = getLex("EXPLORER_MODE_POLICY");
    if (mode === "melody") return policy.allowedMelodyRanges.includes(String(level));
    const max = policy.maxLevelsByMode[mode];
    if (typeof max !== "number") return false;
    if (policy.hiddenCategories.includes(getLex("getCategoryForMode")(mode))) return false;
    return Number(level) <= max || level === getLex("EXERCISE_MODE_REGISTRY")[mode].entryLevel;
  }

  t.suite("explorer");

  t.test("Registry ↔ Richtlinie: Höchststufen gültig, freigegebene Abschnitte passen, ausgeblendete Kategorien ohne Modi", { tier: "fast" }, (ctx) => {
    setup(ctx);
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const policy = getLex("EXPLORER_MODE_POLICY");
    const problems = [];
    for (const [mode, spec] of Object.entries(registry)) {
      const max = spec.explorerMaxLevel;
      if (max === null) continue;
      if (typeof max !== "number") { problems.push(`${mode}: explorerMaxLevel ${max}`); continue; }
      if (mode !== "melody" && !spec.levels.includes(max)) problems.push(`${mode}: Höchststufe ${max} nicht in ${JSON.stringify([...spec.levels])}`);
      if (policy.hiddenCategories.includes(spec.category)) problems.push(`${mode}: Kategorie ${spec.category} ist ausgeblendet, Modus trotzdem freigegeben`);
    }
    for (const cat of policy.hiddenCategories) {
      if (!Object.values(registry).some(s => s.category === cat)) problems.push(`ausgeblendete Kategorie ${cat} gibt es nicht`);
    }
    // Jeder freigegebene Abschnitt, der ein Registry-Modus ist, hat eine Höchststufe
    for (const [cat, sections] of Object.entries(policy.allowedSections)) {
      for (const sec of sections) {
        if (registry[sec] && typeof registry[sec].explorerMaxLevel !== "number") problems.push(`${cat}/${sec}: freigegeben, aber explorerMaxLevel ${registry[sec].explorerMaxLevel}`);
      }
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Kategorie-Seiten: Stufen-Knöpfe bis zur Höchststufe sichtbar, darüber entfernt (alle Modi × Stufen)", { tier: "fast" }, (ctx) => {
    setup(ctx);
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const allowedFn = sb.isExplorerCategoryNodeAllowed;
    const problems = [];
    // Knopf-Datensätze wie in js/categories.js (data-launch-*)
    const datasetFor = (mode, level) => {
      if (mode === "cadence" || mode === "cadence-minor") return { launchCadence: String(level), cadenceTonality: mode === "cadence-minor" ? "minor" : "major" };
      if (mode.startsWith("interval-") && !["interval-custom", "interval-chords"].includes(mode)) return { launchInt: mode, intLvl: String(level) };
      if (mode === "sing-interval") return { launchSingInt: String(level) };
      if (mode === "midi-interval") return { launchMidiInt: String(level) };
      if (mode.startsWith("chord-") || mode === "interval-chords") return { launchChord: mode, chordLvl: String(level) };
      if (mode === "solfege") return { launchSolfege: String(level) };
      if (mode === "sing-degree") return { launchSingDegree: String(level) };
      if (mode.startsWith("rhythm-")) return { launchRhythm: mode, rhythmLvl: String(level) };
      if (mode.startsWith("notation-")) return { launchNotation: mode, notationLvl: String(level) };
      return null;
    };
    let checked = 0;
    for (const [mode, spec] of Object.entries(registry)) {
      for (const level of spec.levels) {
        const ds = datasetFor(mode, level);
        if (!ds) continue;
        const got = allowedFn({ dataset: ds }, spec.category);
        const want = policyAllows(mode, level);
        if (got !== want) problems.push(`${mode} L${level}: Knopf ${got ? "sichtbar" : "entfernt"}, Richtlinie sagt ${want ? "erlaubt" : "gesperrt"}`);
        checked++;
      }
    }
    // Melodie: nur do-fa / sol-do in einer Oktave
    for (const [range, octave, want] of [["do-fa", "single", true], ["sol-do", "single", true], ["full", "single", false], ["do-fa", "multi", false]]) {
      assert.strictEqual(allowedFn({ dataset: { launchMelody: range, melodyOctave: octave } }, "melody"), want, `Melodie ${range}/${octave}`);
    }
    assert.ok(checked >= 120, `nur ${checked} Knöpfe geprüft`);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Startseite und Menüs nennen im Entdecker-Modus nur, was es dort gibt", { tier: "fast" }, (ctx) => {
    const state = setup(ctx);
    // Einzahl bei genau einer Stufe, Einstiegsstufe zählt mit
    const metaOf = (category, id) => sb.filterExplorerCategoryItems(category, [{ id, meta: "x" }])[0].meta;
    assert.equal(metaOf("rhythm", "rhythm-dictation"), "1 Stufe");
    assert.equal(metaOf("rhythm", "rhythm-meter"), "2 Stufen");
    assert.equal(metaOf("chords", "chord-arp-up"), "3 Stufen");

    // Die Einladung zu den Lernpfaden wirbt genau mit den Pfaden, die dann auch erscheinen
    const invite = sb.getStaticI18nText("home.pathsEntryDescExplorer");
    const available = sb.getAvailableLearningPaths().map(p => p.id);
    for (const path of getLex("LEARNING_PATHS")) {
      assert.equal(invite.includes(path.title()), available.includes(path.id), path.id);
    }
    assert.ok(!/Umkehrung/.test(sb.getStaticI18nText("home.catChordsDesc")));
    assert.ok(!/Alt/.test(sb.getStaticI18nText("home.catNotationDescExplorer")));

    // Karten wechseln mit dem Modus den Schlüssel, damit auch ein Sprachwechsel passt
    const cards = new Map();
    sb.document.querySelector = selector => {
      if (!cards.has(selector)) cards.set(selector, { attrs: {}, textContent: "", setAttribute(k, v) { this.attrs[k] = v; } });
      return cards.get(selector);
    };
    for (const explorerMode of [true, false]) {
      state.settings.explorerMode = explorerMode;
      sb.syncExplorerHomeCardTexts(sb.isExplorerModeEnabled());
      const notation = cards.get('[data-open-category="notation"] .cat-desc');
      const key = explorerMode ? "home.catNotationDescExplorer" : "home.catNotationDesc";
      assert.equal(notation.attrs["data-i18n"], key);
      assert.equal(notation.textContent, sb.getStaticI18nText(key));
    }
  });

  t.test("Einsingen verweist auf die Singübungen, im Entdecker-Modus nur auf freigegebene", { tier: "fast" }, (ctx) => {
    const state = setup(ctx);
    const linked = () => [...sb.renderWarmupSingLinksHtml().matchAll(/data-warmup-sing-link="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(linked(), ["sing-interval", "sing-degree"]);
    state.settings.explorerMode = false;
    assert.deepEqual(linked(), ["sing-interval", "sing-degree", "sing-melody", "sing-voice", "sing-sight"]);
    for (const link of getLex("WARMUP_SING_LINKS")) {
      assert.equal(getLex("EXERCISE_MODE_REGISTRY")[link.id].category, link.category, link.id);
    }
  });

  t.test("Tagesrunde, Schnell-Mixe, Übe-Mix-Schritte & Drill-Stufen halten die Richtlinie ein", { tier: "standard" }, (ctx) => {
    const state = setup(ctx);
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const problems = [];
    // Übungsstand mit Fortschritt in allen Modi (auch hohen Stufen), damit alle Planungszweige greifen
    const rounds = ctx.iterations({ fast: 2, standard: 12, deep: 60 });
    let statsNodes = 0;
    let blocksSeen = 0;
    const blockModes = new Set();
    for (let r = 0; r < rounds; r++) {
      // Echter Fortschritt über recordPracticeNodeResult (Format & Schlüssel wie in der App), über mehrere Tage,
      // auch auf Stufen oberhalb der Entdecker-Grenze – die Planung muss sie herausfiltern
      state.profile.levelStats = {};
      const picks = Object.entries(registry).filter(([, spec]) => spec.kind === "mix" && ctx.rng() < 0.45);
      const nodes = picks.map(([mode, spec]) => {
        const level = spec.levels[ctx.rng.int(0, spec.levels.length - 1)];
        state.settings.mode = mode;
        const key = getLex("getExerciseModeLevelSettingKey")(mode);
        if (key) state.settings[key] = level;
        state.settings.cadencePos = "last";
        return sb.getPracticeNodeKeyFromSettings();
      }).filter(Boolean);
      for (let day = 0; day < 5; day++) {
        for (const nodeKey of nodes) {
          for (let k = 0; k < 6; k++) sb.recordPracticeNodeResult(ctx.rng() < 0.85, nodeKey);
        }
        ctx.clock.advance(24 * 3600 * 1000);
      }
      statsNodes += Object.keys(state.profile.levelStats).length;
      for (const len of [6, 12, 21]) {
        let plan;
        try { plan = sb.buildDailyRoundPlan(len); } catch (err) { problems.push(`Tagesrunde ${len}: ${err.message}`); continue; }
        for (const block of plan.blocks || []) {
          blocksSeen++;
          blockModes.add(block.mode);
          if (!policyAllows(block.mode, block.level)) problems.push(`Tagesrunde (${len}, Runde ${r}): ${block.kind} ${block.mode} L${block.level} verletzt die Richtlinie`);
        }
      }
      const quick = sb.getAutoQuickMixSuggestions(8);
      for (const item of (quick && quick.items) || []) {
        const level = item.melodyRange || item.level;
        if (!policyAllows(item.mode, level)) problems.push(`Schnell-Mix (Runde ${r}): ${item.mode} L${level}`);
      }
    }
    assert.ok(statsNodes > rounds * 3, `zu wenig Übungsstand erzeugt (${statsNodes})`);
    assert.ok(blocksSeen >= rounds * 3 && blockModes.size >= 5, `Tagesrunde zu einseitig: ${blocksSeen} Teile, Modi ${[...blockModes].join(", ")}`);
    // Übe-Mix-Schritte: isStepAllowedInExplorer = Richtlinie (alle Modi × Stufen)
    for (const [mode, spec] of Object.entries(registry)) {
      for (const level of spec.levels) {
        const got = sb.isStepAllowedInExplorer({ mode, level });
        if (got !== policyAllows(mode, level)) problems.push(`Übe-Mix-Schritt ${mode} L${level}: ${got}`);
      }
    }
    // „Gerade knifflig“-Drill: nur erlaubte Stufen
    const scopes = Object.keys(registry);
    for (const scope of scopes) {
      const cfg = sb.getFocusScopeConfig(scope);
      if (!cfg) continue;
      for (const lvl of sb.getFocusScopeAllowedLevels(cfg)) {
        if (!policyAllows(cfg.mode, lvl)) problems.push(`Drill ${scope}: Stufe ${lvl}`);
      }
    }
    assert.deepStrictEqual(problems.slice(0, 30), [], problems.slice(0, 30).join("\n"));
  });

  t.test("Lernpfade & Prüfungen im Entdecker-Modus: nur erlaubte Übungen, Prüfungen ≤ Stufe 2, kurz & mit Sofort-Feedback", { tier: "standard" }, (ctx) => {
    const state = setup(ctx);
    const problems = [];
    // Lernpfade: sichtbare Pfade enthalten nur erlaubte Übungen; ausgeblendete enthalten mindestens eine gesperrte
    const all = getLex("LEARNING_PATHS");
    const visible = new Set(sb.getAvailableLearningPaths().map(p => p.id));
    assert.ok(visible.size >= 1, "mindestens ein Lernpfad bleibt im Entdecker-Modus");
    for (const path of all) {
      const practice = sb.getLearningPathSteps(path).filter(({ step }) => step.kind === "practice").map(({ step }) => step);
      const blocked = practice.filter(st => !policyAllows(st.mode, st.mode === "melody" ? (st.melodyRange || st.level) : st.level));
      if (visible.has(path.id) && blocked.length) problems.push(`Lernpfad ${path.id} sichtbar, enthält aber ${blocked.map(s => `${s.mode} L${s.level}`).join(", ")}`);
      if (!visible.has(path.id) && !blocked.length) problems.push(`Lernpfad ${path.id} ausgeblendet, obwohl alle Übungen erlaubt sind`);
    }
    // Prüfungen: Vorlagen-Filter und Start-Konfiguration
    const levels = getLex("EXAM_CATEGORY_LEVELS");
    const hidden = getLex("EXPLORER_MODE_POLICY").hiddenCategories;
    sb.switchView = (view) => { state.currentView = view; };
    state.examConfig = { count: 50, feedbackMode: "blind", maxReplays: 2 };
    for (const [cat, def] of Object.entries(levels)) {
      if (cat === "mixed") {
        assert.equal(sb.filterExplorerExamPresets(cat, def.presets).length, 0);
        sb.startCategoryExam(cat, def.presets[0].id);
        assert.equal(state.exam, null);
        continue;
      }
      if (hidden.includes(cat)) continue;
      const presets = sb.filterExplorerExamPresets(cat, def.presets);
      if (!presets.length) problems.push(`${cat}: keine Prüfung im Entdecker-Modus`);
      for (const p of presets) {
        if (Number(p.levelNumber) > 2 && presets.length > 1) problems.push(`${cat}/${p.id}: Prüfungsstufe ${p.levelNumber}`);
        if (p.isCustomIntervalExam || p.isCustomSolfegeExam) problems.push(`${cat}/${p.id}: eigene Zusammenstellung im Entdecker-Modus`);
      }
      const first = presets[0];
      sb.startCategoryExam(cat, first.id);
      const exam = state.exam;
      if (!exam) { problems.push(`${cat}: Prüfung startet nicht`); continue; }
      if (exam.totalQuestions !== 10) problems.push(`${cat}: ${exam.totalQuestions} Fragen statt 10`);
      if (exam.feedbackMode !== "instant") problems.push(`${cat}: Rückmeldung ${exam.feedbackMode}`);
      if (exam.maxReplays !== 0) problems.push(`${cat}: Wiederholungen begrenzt (${exam.maxReplays})`);
      sb.cleanupActiveExamState({ restoreSettings: true });
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("„Jetzt im Gehör trainieren“: im Entdecker-Modus nur für sichtbare Kategorien & freigegebene Übungen", { tier: "fast" }, (ctx) => {
    const state = setup(ctx);
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const hidden = getLex("EXPLORER_MODE_POLICY").hiddenCategories;
    for (const cat of hidden) assert.strictEqual(sb.isTrainEarTargetAvailable(cat), false, `${cat} ausgeblendet`);
    for (const [mode, spec] of Object.entries(registry)) {
      const want = !hidden.includes(spec.category) && spec.explorerMaxLevel !== null;
      assert.strictEqual(sb.isTrainEarTargetAvailable(spec.category, mode), want, `${spec.category}/${mode}`);
    }
    state.settings.explorerMode = false;
    for (const cat of hidden) assert.strictEqual(sb.isTrainEarTargetAvailable(cat), true, `${cat} ohne Entdecker-Modus sichtbar`);
  });
};
