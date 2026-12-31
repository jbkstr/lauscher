// Gespeichertes und Verschicktes bleibt gültig: feste Vergleichsliste in fixtures/saved-data.json.
// Übungs- und Stufen-IDs, Fortschritts-Schlüssel, Prüfungen, Lernpfade, Meilensteine, Themes, Speicherschlüssel,
// geteilte Links und alte Profile. Rundlauf-Tests merken nicht, wenn sich Schreiben und Lesen gemeinsam ändern.
//
// Bestehende Einträge nie ändern: Sie stehen in Profilen und in verschickten Links. Neues ergänzt
//   LAUSCHER_ADD_SAVED_DATA=1 node scripts/run-tests.js --suite=saved-data
// Der Lauf trägt nur fehlende Einträge nach und überschreibt nichts.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, ROOT } = t;
  t.suite("saved-data");

  const FILE = path.join(ROOT, "scripts/tests/fixtures/saved-data.json");
  const ADD = process.env.LAUSCHER_ADD_SAVED_DATA === "1";
  const plain = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const load = () => JSON.parse(fs.readFileSync(FILE, "utf8"));

  /** Vergleicht je Eintrag. Fehlt etwas in der Liste, muss es bewusst ergänzt werden. */
  function compare(section, current) {
    const saved = load();
    const known = saved[section] || {};
    const now = plain(current);
    const problems = [];
    for (const [id, value] of Object.entries(known)) {
      if (!(id in now)) problems.push(`${id}: gibt es nicht mehr`);
      else if (JSON.stringify(now[id]) !== JSON.stringify(value)) problems.push(`${id}: ${JSON.stringify(value)} → ${JSON.stringify(now[id])}`);
    }
    assert.deepStrictEqual(problems.slice(0, 20), [], `${section}: Gespeichertes oder Verschicktes würde ungültig\n${problems.slice(0, 20).join("\n")}`);
    const added = Object.keys(now).filter(id => !(id in known));
    if (added.length && ADD) {
      saved[section] = { ...known, ...Object.fromEntries(added.map(id => [id, now[id]])) };
      fs.writeFileSync(FILE, formatSections(saved));
      return;
    }
    assert.deepStrictEqual(added, [], `${section}: neu und noch nicht in der Vergleichsliste (Befehl steht oben in dieser Datei)`);
  }

  /** Eine Zeile je Eintrag, damit Änderungen im Diff lesbar bleiben */
  function formatSections(saved) {
    const body = Object.entries(saved).map(([section, entries]) => `  ${JSON.stringify(section)}: {\n${
      Object.entries(entries).map(([id, value]) => `    ${JSON.stringify(id)}: ${JSON.stringify(value)}`).join(",\n")}\n  }`);
    return `{\n${body.join(",\n")}\n}\n`;
  }

  const ids = (list) => Object.fromEntries(Array.from(list, id => [id, true]));

  t.test("Übungen und Stufen: Link, Start und Fortschritts-Schlüssel bleiben gleich", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    const base = plain(state.settings);
    const levels = {};
    for (const [mode, spec] of Object.entries(getLex("EXERCISE_MODE_REGISTRY"))) {
      for (const level of mode === "melody" ? ["do-fa", "sol-do", "full"] : spec.levels) {
        state.settings = plain(base);
        const hash = sb.encodeHomeworkHash({ mode, level });
        sb.applyFullExerciseConfigToState(sb.parseHomeworkHash(hash));
        assert.strictEqual(state.settings.mode, mode, `${hash} startet ${state.settings.mode}`);
        levels[`${mode}|${level}`] = [hash, sb.getPracticeNodeKeyFromSettings(state.settings)];
      }
    }
    compare("levels", levels);
  });

  t.test("Übungen: Kategorie und gespeicherte Stufen-Einstellung", { tier: "fast" }, () => {
    compare("modes", Object.fromEntries(Object.entries(getLex("EXERCISE_MODE_REGISTRY")).map(([mode, spec]) =>
      [mode, [spec.category, spec.levelSettingKey ?? null, spec.practiceNodeLevelKey ?? null]])));
  });

  t.test("Verschickte Links mit Optionen werden gelesen wie bisher", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const { links } = load();
    assert.ok(Object.keys(links).length >= 80, "Links fehlen");
    compare("links", Object.fromEntries(Object.keys(links).map(hash => [hash, sb.parseHomeworkHash(hash)])));
  });

  t.test("IDs von Prüfungen, Lernpfaden, Meilensteinen, Titeln und Themes", { tier: "fast" }, () => {
    const exams = Object.entries(getLex("EXAM_CATEGORY_LEVELS")).flatMap(([cat, def]) => def.presets.map(p => `${cat}:${p.id}`));
    compare("exams", ids([...exams, ...Array.from(getLex("MIXED_EXAM_PRESETS"), p => `mixed:${p.id}`)]));
    // Etappen zählen über ihre Position (Links und pathChecks), ihre Schritte dürfen sich ändern
    compare("paths", ids(Array.from(getLex("LEARNING_PATHS")).flatMap(p => Array.from(p.stages, (_, i) => `${p.id}|${i}`))));
    compare("achievements", ids(getLex("ACHIEVEMENT_VALID_IDS")));
    compare("titles", ids(getLex("ACHIEVEMENT_VALID_TITLE_IDS")));
    compare("themes", ids(getLex("ALL_VALID_THEMES")));
  });

  t.test("Speicherschlüssel im Browser", { tier: "fast" }, () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const files = [...html.matchAll(/\ssrc="((?:js\/)?[\w-]+\.js)|data-lazy-src="((?:js\/)?[\w-]+\.js)/g)].map(m => m[1] || m[2]);
    const code = [html, ...files.map(f => fs.readFileSync(path.join(ROOT, f), "utf8"))].join("\n");
    compare("storage", ids([...new Set([...code.matchAll(/["'`]((?:lauschebaer|lauscher)_\w+_v\d+)["'`]/g)].map(m => m[1]))].sort()));
  });

  t.test("Alte Profile kommen nach dem Umstellen mit denselben Werten an", { tier: "fast" }, (ctx) => {
    ctx.clock.set("2026-12-31T12:00:00");
    ctx.resetAppState();
    const { profiles } = load();
    assert.ok(Object.keys(profiles).length >= 5, "Profile fehlen");
    const problems = [];
    for (const [label, { before, after }] of Object.entries(profiles)) {
      const now = plain(sb.sanitizeUserProfile(sb.migrateUserProfileSchema(plain(before), { legacyCustomThemes: [null, null, null] })));
      for (const [key, value] of Object.entries(after)) {
        // Neue Felder dürfen dazukommen, vorhandene nicht anders ausfallen
        if (key === "schemaVersion") continue;
        try { assert.deepStrictEqual(now[key], value); } catch (_) {
          problems.push(`${label}.${key}: ${JSON.stringify(value)} → ${JSON.stringify(now[key])}`);
        }
      }
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });
};
