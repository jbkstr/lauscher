// Profil & Speicher (Paket 2): komplette Migrationskette von jeder Startversion, Fuzzing von Migration +
// Bereinigung (nie werfen, Typen wie im Standardprofil, idempotent, kein Prototype-Pollution), Start mit kaputtem
// Speicher, Rückgängig für alle Lösch-Aktionen mit Undo-Toast, Emoji-sicheres Kürzen von Namen & Titeln und lokale
// Kalendertage in echten Zeitzonen.
// Einzelschritte 1→2, 3→4, 4→5, 5→6, Export/Import-Rundlauf, Quota-Rollback und Undo gemerkter Übungen prüfen die
// Bestandstests – hier geht es um die Kette und die Querschnitts-Invarianten.
"use strict";

const childProcess = require("node:child_process");

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, ROOT, createStubElement } = t;

  const PROFILE_KEY = "lauschebaer_profile_v1";
  const RESCUE_KEY = "lauschebaer_profile_rescue_v1";
  const RESCUE_LEX = ["_profileRescuePending", "_profileDamageFound"];
  const plain = (v) => JSON.parse(JSON.stringify(v));
  const kindOf = (v) => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);

  // Ein „altes“ Profil mit Daten für jeden Migrationsschritt
  function legacyProfile(schemaVersion, today) {
    const p = {
      name: "Mira",
      role: "student",
      customThemes: [null, null, null],
      levelStats: {
        "interval-melodic:2": [30, 0xff, today - 40, 6, 1],      // sicher, ohne Auffrisch-Plan (vor Schema 3)
        "cadence:1:last": [12, 0x0f, today - 3, 2, 0]
      },
      examHistory: [{ id: "e1", categoryKey: "interval", levelId: "interval_l1", totalQuestions: 10, earnedScore: 9, correctCount: 9, percent: 90, completedAt: (today - 20) * 86400000 + 12 * 3600000 }],
      mixes: [{ id: "my_mix_1", title: "Alt-Mix", mode: "cadence", level: 2 }],
      companionAccessory: "hat",
      pianoSound: { character: "concert" }
    };
    if (schemaVersion !== undefined) p.schemaVersion = schemaVersion;
    return p;
  }

  t.suite("profile");

  t.test("Migrationskette: jede Startversion endet bei Schema 35, Migration idempotent, ohne Datenverlust; spätere Schritte laufen nur, wenn nötig", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const target = getLex("PROFILE_SCHEMA_VERSION");
    assert.strictEqual(target, 35, "neue Schema-Version → diesen Test um den neuen Schritt erweitern");
    const today = sb.getLevelStatsDay();
    const problems = [];
    for (const start of [undefined, 0, -3, 1.5, "2", null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]) {
      const label = `Start ${JSON.stringify(start)}`;
      const raw = legacyProfile(start, today);
      const before = plain(raw);
      let out;
      try { out = sb.migrateUserProfileSchema(raw, { legacyCustomThemes: [null, null, null] }); } catch (err) { problems.push(`${label}: ${err.message}`); continue; }
      if (JSON.stringify(raw) !== JSON.stringify(before)) problems.push(`${label}: Eingabe wurde verändert`);
      if (out.schemaVersion !== target) problems.push(`${label}: endet bei ${out.schemaVersion}`);
      const again = sb.migrateUserProfileSchema(out);
      if (JSON.stringify(again) !== JSON.stringify(out)) problems.push(`${label}: zweite Migration ändert etwas`);
      const v = Number.isInteger(Number(start)) && Number(start) >= 1 ? Number(start) : 1;
      if (v < 12) assert.deepStrictEqual(plain(out.hearingComparisons), {});
      else assert.ok(!("hearingComparisons" in out), "Schritt 12 lief trotz aktuellem Schema");
      assert.deepStrictEqual(out.pathChecks && plain(out.pathChecks), v < 28 ? {} : undefined);
      assert.deepStrictEqual(out.instrumentMix && plain(out.instrumentMix), v < 29 ? { preset: "piano" } : undefined);
      // Schritt 2→3: Auffrisch-Plan & Prüfungs-Wiederholung nur für alte Profile
      const rec = out.levelStats["interval-melodic:2"];
      if (v < 3 && rec.length !== 8) problems.push(`${label}: sichere Stufe ohne Auffrisch-Plan (${JSON.stringify(rec)})`);
      if (v >= 3 && rec.length !== 5) problems.push(`${label}: Auffrisch-Plan trotz Schema ${v}`);
      if (v < 3 && !(out.examRefresh && out.examRefresh["interval:interval_l1"])) problems.push(`${label}: Prüfungs-Wiederholung fehlt`);
      if (v < 3 && rec.length === 8 && !(rec[6] > today)) problems.push(`${label}: Auffrischen sofort fällig (${rec[6]} ≤ ${today})`);
      // Schritt 3→4: Einzel-Mix wird zusätzlich gemerkte Übung
      const savedIds = (out.savedExercises || []).map(e => e.id);
      if (v < 4 && !savedIds.includes("ex_my_mix_1")) problems.push(`${label}: Alt-Mix nicht als gemerkte Übung gesichert`);
      if (v >= 4 && savedIds.length) problems.push(`${label}: Mix-Migration trotz Schema ${v}`);
      // Schritt 4→5 / 5→6
      if (v < 5 && "companionAccessory" in out) problems.push(`${label}: Accessoire-Feld nicht entfernt`);
      if (v < 6 && out.pianoSound.tone !== "concert") problems.push(`${label}: Klavierklang ${JSON.stringify(out.pianoSound)}`);
      if (v >= 6 && out.pianoSound.tone !== undefined) problems.push(`${label}: Schritt 6 lief trotz Schema 6`);
      // Schritt 6→7 (B6): Kadenz-Anzeige bleibt für Bestandsprofile römisch
      if (v < 7 && out.harmonyLabels !== "roman") problems.push(`${label}: harmonyLabels ${out.harmonyLabels}`);
      if (v >= 7 && "harmonyLabels" in out) problems.push(`${label}: Schritt 7 lief trotz Schema 7`);
      const progress = sb.migrateUserProfileSchema({ schemaVersion: start, practice: { intervalDifficulty: 4 } }).practice;
      assert.equal(progress.intervalDifficulty, 4);
      assert.equal(progress.modulationLevel, v < 9 ? 1 : undefined);
      assert.equal(progress.voiceListeningLevel, v < 10 ? 1 : undefined);
      assert.equal(progress.jazzVoicingLevel, v < 13 ? 1 : undefined);
      assert.equal(progress.jazzProgressionLevel, v < 14 ? 1 : undefined);
      assert.equal(progress.jazzPhraseLevel, v < 16 ? 1 : undefined);
      assert.equal(progress.tabReadLevel, v < 20 ? 1 : undefined);
      assert.equal(progress.tabEarLevel, v < 21 ? 1 : undefined);
      assert.equal(progress.tabSymbolsLevel, v < 22 ? 1 : undefined);
      assert.equal(progress.tabChordsLevel, v < 23 ? 1 : undefined);
      assert.equal(progress.tabInstrument, v < 24 ? "" : undefined);
      assert.equal(progress.tabPlaceLevel, v < 25 ? 1 : undefined);
      assert.equal(progress.tabDictationLevel, v < 26 ? 1 : undefined);
      assert.equal(progress.prodEqMixDifficulty, v < 27 ? 1 : undefined);
      assert.equal(progress.prodBalanceDifficulty, v < 27 ? 1 : undefined);
      assert.equal(progress.prodReverbDifficulty, v < 27 ? 1 : undefined);
      assert.equal(progress.prodCompDifficulty, v < 27 ? 1 : undefined);
      for (const key of ["auralPulseLevel", "auralFeatureLevel", "auralCadenceLevel", "singVoiceDifficulty"]) {
        assert.equal(progress[key], v < 17 ? 1 : undefined);
      }
      // Schritt 17→18: „Klang-Meister“ bleibt, wer ihn für 1.000 Aufgaben schon hat
      for (const [unlockedAt, kept] of [[1700000000000, ["title-grandmaster"]], [0, undefined]]) {
        const { achievements } = sb.migrateUserProfileSchema({ schemaVersion: start, achievements: { unlocked: { "solved-1000": unlockedAt } } });
        assert.deepEqual(achievements.keptTitles && [...achievements.keptTitles], v < 18 ? kept : undefined);
      }
      // Schritt 31→32: „Konzertsaal“ bleibt, wer ihn mit 5 Meilensteinen schon hat
      for (const [n, kept] of [[4, undefined], [5, ["konzertsaal"]]]) {
        const unlocked = Object.fromEntries(Array.from({ length: n }, (_, i) => [`m${i}`, 1700000000000]));
        const { achievements } = sb.migrateUserProfileSchema({ schemaVersion: start, achievements: { unlocked } });
        assert.deepEqual(achievements.keptThemes && [...achievements.keptThemes], v < 32 ? kept : undefined);
      }
      // Schritt 32→33: „Analog-Studio“ bleibt, wer es mit 20 Meilensteinen schon hat
      for (const [n, kept] of [[19, []], [20, ["analogstudio"]]]) {
        const unlocked = Object.fromEntries(Array.from({ length: n }, (_, i) => [`m${i}`, 1700000000000]));
        const { achievements } = sb.migrateUserProfileSchema({ schemaVersion: start, achievements: { unlocked } });
        assert.deepEqual([...(achievements.keptThemes || [])].filter(id => id === "analogstudio"), v < 33 ? kept : []);
      }
      // Schritt 33→34: Wer melodische Intervalle schon geübt hat, kennt den wechselnden Ausgangston
      for (const [key, seen] of [["interval-melodic:1", true], ["interval-melodic-down:3", true], ["interval-harmonic:1", undefined]]) {
        const { intervalRootChangeSeen } = sb.migrateUserProfileSchema({ schemaVersion: start, levelStats: { [key]: [3, 1, today, 1, 0, 0, 0, 0] } });
        assert.equal(intervalRootChangeSeen, v < 34 ? seen : undefined, `${label} ${key}`);
      }
      // Schritt 34→35: Bisherige Übungsstatistik steht als Stand ohne Herkunft da
      const { practiceShares } = sb.migrateUserProfileSchema({ schemaVersion: start, achievements: { stats: { solvedCount: 3, practiceDayCounts: { "2026-03-16": 3 } } } });
      assert.deepEqual(practiceShares && [practiceShares.id, practiceShares.devices.base.solved, { ...practiceShares.devices.base.counts }],
        v < 35 ? ["", 3, { "2026-03-16": 3 }] : undefined, label);
      // Schritt 30→31: noch keine Pause begrüßt
      const greeted = sb.migrateUserProfileSchema({ schemaVersion: start, achievements: { stats: { solvedCount: 3 } } }).achievements.stats;
      assert.deepEqual(plain(greeted), v < 31 ? { returnGreetedFor: "", solvedCount: 3 } : { solvedCount: 3 });
      assert.equal(progress.melodyChordsLevel, v < 30 ? 1 : undefined);
      assert.equal(progress.cadenceDictationLevel, v < 11 ? 1 : undefined);
      for (const key of ["phraseErrorLevel", "phraseFeatureLevel"]) assert.equal(progress[key], v < 8 ? 1 : undefined);
      // Danach bereinigt: Daten bleiben, Bereinigung idempotent, JSON-stabil
      const clean = sb.sanitizeUserProfile(out);
      if (clean.name !== "Mira" || clean.examHistory.length !== 1 || !clean.levelStats["interval-melodic:2"]) problems.push(`${label}: Daten verloren`);
      // Fehlende Listen (Metronom-Profile, Mixe, Stimmgerät) übernimmt die erste Bereinigung als rohe Standardwerte und
      // normalisiert sie erst beim nächsten Speichern (unsichtbar) – ab dann muss das Profil stabil bleiben
      const saved = sb.sanitizeUserProfile(plain(clean));
      if (JSON.stringify(sb.sanitizeUserProfile(plain(saved))) !== JSON.stringify(saved)) problems.push(`${label}: Profil ändert sich bei jedem Speichern`);
    }
    // Neuere Version (z. B. Sicherung aus einer späteren App-Version): kein Schritt läuft, nichts wirft
    const future = sb.sanitizeUserProfile(sb.migrateUserProfileSchema(legacyProfile(target + 1, today)));
    assert.strictEqual(future.name, "Mira");
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Profil-Fuzz: Migration + Bereinigung werfen nie, liefern alle Schlüssel mit Standard-Typen, sind ab dem ersten Speichern stabil & ohne Prototype-Pollution", { tier: "standard" }, (ctx) => {
    ctx.resetAppState();
    const def = plain(sb.createDefaultProfile());
    const defKeys = Object.keys(def);
    const rng = ctx.rng;
    const atoms = [null, true, false, 0, -1, 1e9, NaN, Infinity, "", "x", "__proto__", "constructor", "<img onerror=1>", "🦝".repeat(40), [], {}];
    const randomValue = (depth = 0) => {
      const r = rng();
      if (depth > 2 || r < 0.5) return rng.pick(atoms);
      if (r < 0.75) return Array.from({ length: rng.int(0, 4) }, () => randomValue(depth + 1));
      const o = {};
      for (let i = rng.int(0, 4); i > 0; i--) o[rng.pick([...defKeys, "a", "__proto__", "constructor", "prototype"])] = randomValue(depth + 1);
      return o;
    };
    const problems = [];
    const runs = ctx.iterations({ fast: 20, standard: 300, deep: 3000 });
    for (let i = 0; i < runs; i++) {
      // Mischung aus gültigem Profil mit kaputten Feldern und reinem Müll; per JSON wie aus localStorage/Datei
      const base = rng() < 0.7 ? plain(def) : {};
      for (const key of defKeys) if (rng() < 0.35) base[key] = randomValue();
      if (rng() < 0.2) base.schemaVersion = rng.pick([undefined, 0, 1, 2, 3, "x", 99]);
      let json = JSON.stringify(base);
      if (rng() < 0.2) json = json.replace("{", '{"__proto__":{"polluted":1},');
      const parsed = JSON.parse(json);
      let clean;
      try {
        clean = sb.sanitizeUserProfile(sb.migrateUserProfileSchema(parsed, { legacyCustomThemes: rng() < 0.5 ? randomValue() : null }));
      } catch (err) {
        problems.push(`#${i}: wirft ${err.message} für ${json.slice(0, 160)}`);
        continue;
      }
      for (const key of defKeys) {
        if (def[key] === null) continue;
        if (!(key in clean)) problems.push(`#${i}: Schlüssel ${key} fehlt`);
        else if (kindOf(clean[key]) !== kindOf(def[key])) problems.push(`#${i}: ${key} ist ${kindOf(clean[key])} statt ${kindOf(def[key])}`);
        else if (typeof clean[key] === "number" && !Number.isFinite(clean[key])) problems.push(`#${i}: ${key} = ${clean[key]}`);
      }
      // Stabil ab dem ersten Speichern (siehe Migrationskette): f(f(x)) = f(f(f(x)))
      const saved = sb.sanitizeUserProfile(JSON.parse(JSON.stringify(clean)));
      const again = sb.sanitizeUserProfile(JSON.parse(JSON.stringify(saved)));
      if (JSON.stringify(again) !== JSON.stringify(saved)) {
        const diff = defKeys.filter(k => JSON.stringify(again[k]) !== JSON.stringify(saved[k]));
        problems.push(`#${i}: ändert sich bei jedem Speichern (${diff.join(", ")})`);
      }
      if ({}.polluted !== undefined || Object.prototype.polluted !== undefined) problems.push(`#${i}: Object.prototype verschmutzt`);
      if (problems.length > 20) break;
    }
    assert.deepStrictEqual(problems.slice(0, 20), [], problems.slice(0, 20).join("\n"));
  });

  t.test("Start mit kaputtem Speicher: jedes Rohformat lädt ein gültiges Profil, ohne zu werfen und ohne den Speicher zu überschreiben", { tier: "fast", lex: RESCUE_LEX }, (ctx) => {
    ctx.resetAppState();
    const ls = sb.localStorage;
    const def = plain(sb.createDefaultProfile());
    const cases = ["{", "null", "[]", "\"Mira\"", "123", "true", "{\"name\":", "{\"name\":\"Mira\",\"examHistory\":\"kaputt\"}", "\u0000\u0001", "x".repeat(5000),
      JSON.stringify({ name: "Mira", schemaVersion: 1, levelStats: { "interval-melodic:2": "x" } })];
    for (const raw of cases) {
      ls.setItem(PROFILE_KEY, raw);
      let p;
      assert.doesNotThrow(() => { p = sb.loadUserProfile(); }, `loadUserProfile wirft bei ${raw.slice(0, 30)}`);
      for (const key of Object.keys(def)) {
        if (def[key] !== null) assert.strictEqual(kindOf(p[key]), kindOf(def[key]), `${raw.slice(0, 30)}: ${key}`);
      }
      assert.strictEqual(ls.getItem(PROFILE_KEY), raw, `Laden darf den Rohwert nicht ersetzen (${raw.slice(0, 30)})`);
      if (raw.includes("\"name\":\"Mira\"")) assert.strictEqual(p.name, "Mira", "lesbare Felder bleiben erhalten");
      // Bestehende (wenn auch kaputte) Daten gelten als eingerichtet – kein erneuter Willkommens-Assistent
      assert.strictEqual(sb.isFirstRunOnboardingNeeded(), false, `Assistent bei ${raw.slice(0, 30)}`);
    }
    // Ohne Speicherzugriff (Safari privat, blockiert): Standardprofil statt Absturz
    const origGet = ls.getItem;
    ls.getItem = () => { throw new Error("SecurityError"); };
    try {
      assert.doesNotThrow(() => sb.loadUserProfile());
      assert.strictEqual(sb.isFirstRunOnboardingNeeded(), false);
    } finally {
      ls.getItem = origGet;
    }
  });

  // ---------- Beschädigtes Profil: Kopie statt stillem Überschreiben ----------

  // Gespeichertes Profil mit echtem Inhalt in vielen Feldern (Text, wie er im localStorage steht)
  function storedProfileText() {
    const today = sb.getLevelStatsDay();
    const p = sb.sanitizeUserProfile(sb.migrateUserProfileSchema(legacyProfile(1, today)));
    p.notation = "intl";
    p.notationManual = true;
    p.weeklyGoalDays = 4;
    p.seenTutorials = ["interval", "cadence"];
    p.reviewWeights = sb.sanitizeReviewWeights({ "interval-melodic": { M3: [2, today] } });
    return JSON.stringify(sb.buildPersistedUserProfile(p).persisted);
  }

  t.test("Beschädigtes Profil: Der alte Text bleibt nach dem nächsten Speichern als Kopie erhalten, wertloser Text erzeugt keine", { tier: "fast", lex: RESCUE_LEX }, (ctx) => {
    const state = ctx.resetAppState();
    const ls = sb.localStorage;
    const full = storedProfileText();

    // Gesundes oder fehlendes Profil: keine Kopie
    ls.setItem(PROFILE_KEY, full);
    assert.strictEqual(sb.loadUserProfile().name, "Mira");
    assert.strictEqual(ls.getItem(RESCUE_KEY), null);
    ls.removeItem(PROFILE_KEY);
    sb.loadUserProfile();
    assert.strictEqual(ls.getItem(RESCUE_KEY), null);
    assert.strictEqual(getLex("_profileDamageFound"), false);

    // Abgeschnittener Text: unverändert aufgehoben, auch nachdem das neue Profil gespeichert ist
    const cut = full.slice(0, Math.floor(full.length * 0.7));
    ls.setItem(PROFILE_KEY, cut);
    state.profile = sb.loadUserProfile();
    assert.strictEqual(getLex("_profileDamageFound"), true);
    state.profile.name = "Neu";
    assert.strictEqual(sb.saveUserProfile(state.profile), true);
    assert.strictEqual(JSON.parse(ls.getItem(PROFILE_KEY)).name, "Neu");
    assert.strictEqual(ls.getItem(RESCUE_KEY), cut, "alter Text ist nach dem Speichern verloren");

    // Erneut beschädigt: die ausführlichere Kopie bleibt, ein längerer Stand ersetzt sie
    ls.setItem(PROFILE_KEY, "{\"name\":\"Kurz\",");
    sb.loadUserProfile();
    assert.strictEqual(ls.getItem(RESCUE_KEY), cut);
    const longer = full.slice(0, -1);
    ls.setItem(PROFILE_KEY, longer);
    sb.loadUserProfile();
    assert.strictEqual(ls.getItem(RESCUE_KEY), longer);

    // Nichts Ausgefülltes im Text: keine Kopie, Speichern geht trotzdem
    for (const junk of ["{", "null", "[]", "\"Mira\"", "123", "undefined", "{\"name\":", "{\"name\": ,", "\u0000\u0001", "x".repeat(5000)]) {
      ls.clear();
      ls.setItem(PROFILE_KEY, junk);
      state.profile = sb.loadUserProfile();
      assert.strictEqual(ls.getItem(RESCUE_KEY), null, `Kopie für ${JSON.stringify(junk.slice(0, 20))}`);
      assert.strictEqual(sb.saveUserProfile(state.profile), true);
      assert.strictEqual(JSON.parse(ls.getItem(PROFILE_KEY)).schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
    }
  });

  t.test("Beschädigtes Profil: Ein Fehler in einer Teilprüfung kostet nur dieses Feld, alles andere bleibt", { tier: "standard", lex: RESCUE_LEX }, (ctx) => {
    ctx.resetAppState();
    const ls = sb.localStorage;
    const full = storedProfileText();
    const parsed = JSON.parse(full);
    const fields = Object.keys(parsed).filter(k => k !== "schemaVersion");
    assert.ok(fields.length > 50, `nur ${fields.length} Felder im Testprofil`);
    const originalSanitize = sb.sanitizeUserProfile;
    const problems = [];
    const check = (broken) => {
      ls.clear();
      ls.setItem(PROFILE_KEY, full);
      sb.sanitizeUserProfile = (raw) => {
        if (raw && broken.some(k => Object.prototype.hasOwnProperty.call(raw, k))) throw new Error(`Programmfehler bei ${broken}`);
        return originalSanitize(raw);
      };
      const loaded = plain(sb.loadUserProfile());
      sb.sanitizeUserProfile = originalSanitize;
      const readable = Object.fromEntries(Object.entries(parsed).filter(([k]) => !broken.includes(k)));
      // Ist gar kein Feld lesbar, bleibt nur das leere Standardprofil
      const expected = plain(Object.keys(readable).length > 1 ? originalSanitize(readable) : sb.createDefaultProfile());
      if (JSON.stringify(loaded) !== JSON.stringify(expected)) {
        problems.push(`${broken}: abweichend ${Object.keys(expected).filter(k => JSON.stringify(loaded[k]) !== JSON.stringify(expected[k]))}`);
      }
      if (ls.getItem(RESCUE_KEY) !== full) problems.push(`${broken}: Kopie fehlt oder ist verändert`);
    };
    for (const field of fields) check([field]);
    for (let i = 0; i < 20; i++) check([...ctx.rng.shuffle([...fields])].slice(0, ctx.rng.int(2, 12)));
    check(fields);
    assert.deepStrictEqual(problems, [], problems.slice(0, 10).join("\n"));
  });

  t.test("Beschädigtes Profil: Ohne Platz für die Kopie bleibt der alte Stand stehen; Lesefehler beim Start überschreiben nichts ungesichert", { tier: "fast", lex: RESCUE_LEX }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.showAppToast = () => {};
    const ls = sb.localStorage;
    const full = storedProfileText();
    const cut = full.slice(0, -20);
    const origSet = ls.setItem;
    const origGet = ls.getItem;
    const blockCopy = () => { ls.setItem = (k, v) => { if (k === RESCUE_KEY) throw new Error("QuotaExceededError"); return origSet.call(ls, k, v); }; };
    try {
      ls.setItem(PROFILE_KEY, cut);
      blockCopy();
      state.profile = sb.loadUserProfile();
      assert.strictEqual(sb.saveUserProfile(state.profile), false);
      assert.strictEqual(ls.getItem(PROFILE_KEY), cut, "alter Stand trotz fehlender Kopie überschrieben");
      ls.setItem = origSet;
      assert.strictEqual(sb.saveUserProfile(state.profile), true, "sobald Platz ist, wird gespeichert");
      assert.strictEqual(ls.getItem(RESCUE_KEY), cut);

      // Bewusst eine Sicherung geladen, während die Kopie noch aussteht: danach wird normal gespeichert
      ls.clear();
      ls.setItem(PROFILE_KEY, cut);
      blockCopy();
      state.profile = sb.loadUserProfile();
      assert.strictEqual(sb.commitProfileImport(sb.prepareProfileImport(full)).ok, true);
      assert.strictEqual(sb.saveUserProfile(state.profile), true);
      ls.setItem = origSet;
      assert.strictEqual(sb.saveUserProfile(state.profile), true);
      assert.strictEqual(ls.getItem(RESCUE_KEY), null, "das geladene, gesunde Profil ist keine Kopie wert");
      assert.strictEqual(state.profile.name, "Mira");

      // Speicher beim Start kurz nicht lesbar: vor dem ersten Speichern wird der ungelesene Stand gesichert
      ls.clear();
      ls.setItem(PROFILE_KEY, full);
      ls.getItem = () => { throw new Error("InvalidStateError"); };
      state.profile = sb.loadUserProfile();
      assert.strictEqual(state.profile.name, "");
      assert.strictEqual(sb.saveUserProfile(state.profile), false);
      ls.getItem = origGet;
      assert.strictEqual(sb.saveUserProfile(state.profile), true);
      assert.strictEqual(ls.getItem(RESCUE_KEY), full);
    } finally {
      ls.setItem = origSet;
      ls.getItem = origGet;
    }
  });

  t.test("Kopie eines beschädigten Profils im Konto: sichern, wiederherstellen (mit Rückfrage), löschen (mit Rückgängig); beide Resets entfernen sie", { tier: "standard", lex: RESCUE_LEX }, async (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const { el } = ctx.dom();
    sb.document.querySelector = () => null;
    sb.document.querySelectorAll = () => [];
    const ls = sb.localStorage;
    const toasts = [];
    sb.showAppToast = (...args) => toasts.push(args);
    sb.applyThemeAndAppearance = () => {};
    const files = [];
    sb.downloadProfileBackupFile = (text, name) => { files.push({ text, name }); return true; };
    let openModal = null;
    sb.setModalVisibility = (name) => { openModal = name; };
    sb.getOpenModalName = () => openModal;
    const hintVisible = () => { sb.renderProfileRescueHint(); return !el("spaceProfileRescue").classList.contains("hidden"); };
    const full = storedProfileText();
    const cut = full.slice(0, -20);

    assert.strictEqual(hintVisible(), false);
    sb.useProfileRescueCopy();
    sb.deleteProfileRescueCopy();
    assert.deepStrictEqual([files.length, toasts.length, openModal], [0, 0, null], "ohne Kopie passiert nichts");

    // Nicht lesbar: als Datei sichern, unverändert und mit eigenem Namen; die Kopie bleibt
    ls.setItem(PROFILE_KEY, cut);
    state.profile = sb.loadUserProfile();
    assert.strictEqual(hintVisible(), true);
    assert.strictEqual(el("profileRescueMainBtn").textContent, "Kopie sichern");
    await sb.useProfileRescueCopy();
    assert.strictEqual(files.length, 1);
    assert.strictEqual(files[0].text, cut);
    assert.match(files[0].name, /^lauscher-profil-kopie-\d{4}-\d{2}-\d{2}\.json$/);
    assert.strictEqual(ls.getItem(RESCUE_KEY), cut);

    // Normale Sicherung unverändert: gültiges Profil unter dem bisherigen Namen
    await sb.saveProfileBackupLocally();
    assert.strictEqual(JSON.parse(files[1].text).app, "Lauschebaer");
    assert.match(files[1].name, /^lauscher-profil-\d{4}-\d{2}-\d{2}\.json$/);

    // Löschen: sofort weg, beim nächsten Start nicht wieder da, Rückgängig stellt exakt wieder her
    toasts.length = 0;
    sb.deleteProfileRescueCopy();
    assert.strictEqual(ls.getItem(RESCUE_KEY), null);
    assert.strictEqual(hintVisible(), false);
    sb.loadUserProfile();
    assert.strictEqual(ls.getItem(RESCUE_KEY), null, "beschädigter Stand taucht nach dem Löschen wieder auf");
    const undo = toasts.at(-1)[3];
    assert.strictEqual(undo.actionLabel, "Rückgängig");
    undo.onAction();
    assert.strictEqual(ls.getItem(RESCUE_KEY), cut);
    assert.strictEqual(hintVisible(), true);

    // Wieder lesbar (z. B. Fehler in einem App-Update behoben): laden erst nach Bestätigung
    ls.setItem(RESCUE_KEY, full);
    state.profile.name = "Zwischenstand";
    assert.strictEqual(hintVisible(), true);
    assert.strictEqual(el("profileRescueMainBtn").textContent, "Wiederherstellen");
    sb.useProfileRescueCopy();
    assert.strictEqual(openModal, "profileImport");
    assert.strictEqual(el("profileImportName").textContent, "Mira");
    sb.cancelPendingProfileImport();
    assert.strictEqual(state.profile.name, "Zwischenstand");
    assert.strictEqual(ls.getItem(RESCUE_KEY), full, "Abbrechen lässt die Kopie stehen");
    sb.useProfileRescueCopy();
    sb.confirmPendingProfileImport();
    assert.strictEqual(state.profile.name, "Mira");
    assert.strictEqual(JSON.parse(ls.getItem(PROFILE_KEY)).name, "Mira");
    assert.strictEqual(ls.getItem(RESCUE_KEY), null);
    assert.strictEqual(hintVisible(), false);

    // Scheitert das Übernehmen, bleibt die Kopie; eine normale Sicherung lässt sie ebenfalls stehen
    ls.setItem(RESCUE_KEY, full);
    const origSet = ls.setItem;
    sb.useProfileRescueCopy();
    ls.setItem = (k, v) => { if (k === PROFILE_KEY) throw new Error("QuotaExceededError"); return origSet.call(ls, k, v); };
    sb.confirmPendingProfileImport();
    ls.setItem = origSet;
    assert.strictEqual(ls.getItem(RESCUE_KEY), full);
    assert.strictEqual(sb.importUserProfileJSON(full).ok, true);
    assert.strictEqual(ls.getItem(RESCUE_KEY), full);

    // Zurücksetzen löscht alle Profildaten, also auch die Kopie
    sb.resetUserProfile();
    assert.strictEqual(ls.getItem(RESCUE_KEY), null, "Profil zurücksetzen");
    ls.setItem(RESCUE_KEY, full);
    sb.performFullAppReset();
    assert.strictEqual(ls.getItem(RESCUE_KEY), null, "App zurücksetzen");
  });

  t.test("Beschädigtes Profil: Meldung kurz nach dem Start mit Weg ins Konto, während einer Prüfung ohne Absprung", { tier: "fast", lex: RESCUE_LEX }, (ctx) => {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom();
    const ls = sb.localStorage;
    const toasts = [];
    sb.showAppToast = (...args) => toasts.push(args);
    const views = [];
    sb.switchView = (view) => views.push(view);
    const start = () => { toasts.length = 0; sb.loadUserProfile(); sb.showProfileRescueNotice(); timers.advance(5000); return toasts.length; };
    assert.strictEqual(start(), 0, "ohne Profil keine Meldung");
    ls.setItem(PROFILE_KEY, storedProfileText());
    assert.strictEqual(start(), 0, "gesundes Profil keine Meldung");
    ls.setItem(PROFILE_KEY, storedProfileText().slice(0, -20));
    assert.strictEqual(start(), 1);
    assert.ok(toasts[0][0].includes("beschädigt"));
    toasts[0][3].onAction();
    assert.deepStrictEqual(views, ["space"]);
    state.exam = { active: true };
    assert.strictEqual(start(), 1);
    assert.strictEqual(toasts[0][3], null, "Absprung würde die Prüfung beenden");
    sb.openProfileRescueHint();
    assert.deepStrictEqual(views, ["space"]);
  });

  t.test("Rückgängig: Mix, eigenes Theme (aktiv & inaktiv), Lernpfad beenden & wechseln – stellt exakt wieder her, auch gespeichert; doppelt tippen dupliziert nichts",
    { tier: "fast" }, (ctx) => {
      const state = ctx.resetAppState();
      ctx.useFakeTimers();
      ctx.dom();
      sb.document.querySelector = () => null;
      sb.document.querySelectorAll = () => [];
      const toasts = [];
      sb.showUndoToast = (msg, onUndo) => toasts.push({ msg: String(msg), onUndo });
      const stored = () => JSON.parse(sb.localStorage.getItem(PROFILE_KEY) || "null");
      const problems = [];
      const lastUndo = (label) => {
        const toast = toasts[toasts.length - 1];
        if (!toast || typeof toast.onUndo !== "function") { problems.push(`${label}: kein Rückgängig-Toast`); return () => {}; }
        return toast.onUndo;
      };

      // 1) Mix an mittlerer Position löschen → Rückgängig setzt ihn an dieselbe Stelle
      state.profile.mixes = [
        sb.sanitizeMixEntry({ id: "m_a", title: "A", mode: "cadence", level: 1 }),
        sb.sanitizeMixEntry({ id: "m_b", title: "B", mode: "cadence", level: 2 }),
        sb.sanitizeMixEntry({ id: "m_c", title: "C", mode: "cadence", level: 3 })
      ].filter(Boolean);
      const mixesBefore = plain(state.profile.mixes);
      sb.deleteProfileMix("m_b");
      if (state.profile.mixes.some(m => m.id === "m_b")) problems.push("Mix: nicht gelöscht");
      if ((stored().mixes || []).some(m => m.id === "m_b")) problems.push("Mix: Löschen nicht gespeichert");
      const undoMix = lastUndo("Mix");
      if (!toasts[toasts.length - 1]?.msg.includes("B")) problems.push("Mix: Toast nennt den Titel nicht");
      undoMix();
      undoMix();
      if (JSON.stringify(plain(state.profile.mixes)) !== JSON.stringify(mixesBefore)) problems.push(`Mix: nach Rückgängig ${state.profile.mixes.map(m => m.id)}`);
      if (JSON.stringify(stored().mixes.map(m => m.id)) !== JSON.stringify(["m_a", "m_b", "m_c"])) problems.push("Mix: Wiederherstellung nicht gespeichert");

      // 2) Eigenes Theme: inaktiv löschen; aktiv löschen fällt auf Waldlichtung zurück und Rückgängig aktiviert es wieder
      const slotIds = getLex("CUSTOM_THEME_SLOT_IDS");
      const colors = { bg: "#f4efe6", surface: "#ffffff", text: "#1d2b24", accent: "#5a8f7b" };
      state.profile.customThemes = [sb.sanitizeCustomThemeEntry({ name: "Mein Wald", colors }, 0), sb.sanitizeCustomThemeEntry({ name: "Nacht", colors }, 1), null];
      const themesBefore = plain(state.profile.customThemes);
      state.settings.theme = "waldlichtung";
      sb.deleteCustomThemeSlot(1);
      if (state.profile.customThemes[1] !== null) problems.push("Theme (inaktiv): nicht gelöscht");
      lastUndo("Theme (inaktiv)")();
      if (JSON.stringify(plain(state.profile.customThemes)) !== JSON.stringify(themesBefore)) problems.push("Theme (inaktiv): nicht exakt wiederhergestellt");
      sb.setThemePreference(slotIds[0]);
      assert.strictEqual(state.settings.theme, slotIds[0], "Vorbedingung: eigenes Theme aktiv");
      sb.deleteCustomThemeSlot(0);
      if (state.settings.theme !== "waldlichtung") problems.push(`Theme (aktiv): nach Löschen ${state.settings.theme}`);
      const undoTheme = lastUndo("Theme (aktiv)");
      undoTheme();
      undoTheme();
      if (state.settings.theme !== slotIds[0]) problems.push(`Theme (aktiv): Rückgängig aktiviert ${state.settings.theme}`);
      if (JSON.stringify(plain(state.profile.customThemes)) !== JSON.stringify(themesBefore)) problems.push("Theme (aktiv): nicht exakt wiederhergestellt");
      if (!stored().customThemes[0]) problems.push("Theme (aktiv): Wiederherstellung nicht gespeichert");

      // 3) Lernpfad: wechseln und beenden lassen sich zurücknehmen (inkl. Starttag)
      const paths = getLex("LEARNING_PATHS");
      assert.ok(paths.length >= 2, "mindestens zwei Lernpfade");
      ctx.clock.advance(-3 * 86400000);
      sb.chooseLearningPath(paths[0].id);
      const firstStart = plain(state.profile.learningPath);
      ctx.clock.advance(3 * 86400000);
      const toastsBeforeSwitch = toasts.length;
      sb.chooseLearningPath(paths[1].id);
      if (toasts.length !== toastsBeforeSwitch + 1) problems.push("Lernpfad wechseln: kein Rückgängig-Toast");
      lastUndo("Lernpfad wechseln")();
      if (JSON.stringify(plain(state.profile.learningPath)) !== JSON.stringify(firstStart)) problems.push(`Lernpfad wechseln: ${JSON.stringify(state.profile.learningPath)} statt ${JSON.stringify(firstStart)}`);
      sb.stopActiveLearningPath();
      if (state.profile.learningPath.activeId) problems.push("Lernpfad beenden: noch aktiv");
      lastUndo("Lernpfad beenden")();
      if (JSON.stringify(plain(state.profile.learningPath)) !== JSON.stringify(firstStart)) problems.push("Lernpfad beenden: Starttag/Pfad nicht wiederhergestellt");
      if (stored().learningPath.activeId !== paths[0].id) problems.push("Lernpfad: Wiederherstellung nicht gespeichert");
      assert.deepStrictEqual(problems, [], problems.join("\n"));
    });

  t.test("Nutzertext kürzen (truncateUserText): Emojis an der Längengrenze werden nie halbiert – Helfer, Profil-Sanitizer & Eingabefelder",
    { tier: "fast", lex: ["_mixEditorState"] }, (ctx) => {
      const st = ctx.resetAppState();
      const EMOJI = "\u{1F3B5}"; // 🎵, ein Surrogatpaar (2 UTF-16-Einheiten)
      const hasLoneSurrogate = (s) => /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(s);
      // Emoji genau auf der Grenze: die erste Hälfte wäre Einheit N, die zweite N+1
      const atBoundary = (n) => "a".repeat(n - 1) + EMOJI + "zz";
      const expectClean = (label, value, n) => {
        assert.strictEqual(typeof value, "string", `${label}: kein Text`);
        assert.ok(value.length <= n, `${label}: Länge ${value.length} > ${n}`);
        assert.ok(!hasLoneSurrogate(value), `${label}: einzelnes Surrogat in ${JSON.stringify(value)}`);
        assert.strictEqual(value, "a".repeat(n - 1), `${label}: unerwartetes Ergebnis`);
      };

      // 1. Helfer selbst
      for (const n of [1, 2, 24, 28, 32, 36]) {
        const once = sb.truncateUserText(atBoundary(n), n);
        expectClean(`truncateUserText(${n})`, once, n);
        assert.strictEqual(sb.truncateUserText(once, n), once, "Helfer nicht idempotent");
      }
      assert.strictEqual(sb.truncateUserText(`  ${EMOJI}${EMOJI}  `, 4), EMOJI + EMOJI, "ganze Emojis bleiben erhalten");
      assert.strictEqual(sb.truncateUserText(`ab ${EMOJI}`, 4), "ab", "Leerzeichen vor abgeschnittenem Emoji wird getrimmt");
      assert.strictEqual(sb.truncateUserText("Mix ", 36, { trim: false }), "Mix ", "Live-Eingabe behält Leerzeichen am Ende");
      assert.strictEqual(sb.truncateUserText("ab" + EMOJI, 3, { trim: false }), "ab");
      assert.strictEqual(sb.truncateUserText("kaputt\uD83C", 36), "kaputt", "schon gespeichertes halbes Emoji am Ende wird geheilt");
      assert.strictEqual(sb.truncateUserText(null, 10), "");
      assert.strictEqual(sb.truncateUserText(undefined, 10), "");

      // 2. Sanitizer im Profil (Länge, sauberes Ergebnis, erneutes Sanitizing ändert nichts)
      const checkSanitizer = (label, n, run) => {
        const first = run(atBoundary(n));
        expectClean(label, first, n);
        assert.strictEqual(run(first), first, `${label}: Sanitizing nicht idempotent`);
      };
      checkSanitizer("Eigenes Theme", 28, (name) => sb.sanitizeCustomThemeEntry({ name, colors: {} }, 0).name);
      checkSanitizer("Metronom-Profil", 32, (name) => sb.sanitizeMetronomeProfileEntry({ id: "metro_1", name, bpm: 100, beats: [] }, 0).name);
      checkSanitizer("Gemerkte Übung", 36, (title) => sb.sanitizeSavedExerciseEntry({ id: "ex_1", mode: "cadence", title }, 0).title);
      checkSanitizer("Mix-Schritt", 36, (title) => sb.sanitizeMixStep({ mode: "cadence", title }, 0).title);
      checkSanitizer("Mix", 36, (title) => sb.sanitizeMixEntry({ id: "mix_1", title, steps: [{ mode: "cadence", title: "Schritt" }] }, 0).title);
      checkSanitizer("Profilname", 24, (name) => sb.sanitizeUserProfile({ name }).name);
      // Über den ganzen Profil-Weg: Mix mit Emoji-Titel bleibt nach doppeltem Sanitizing gleich
      const profileOnce = sb.sanitizeUserProfile({ name: atBoundary(24), mixes: [{ id: "mix_1", title: atBoundary(36), steps: [{ mode: "cadence", title: atBoundary(36) }] }] });
      const profileTwice = sb.sanitizeUserProfile(plain(profileOnce));
      assert.strictEqual(JSON.stringify(profileTwice.mixes), JSON.stringify(profileOnce.mixes));
      assert.strictEqual(profileTwice.name, profileOnce.name);

      // 3. Eingabe-Wege mit eigenem Kürzen: Metronom speichern, Willkommens-Name, Mix-Editor
      const origGetById = sb.document.getElementById;
      const backupProfile = JSON.stringify(st.profile);
      const backupMetronome = st.metronome ? plain(st.metronome) : st.metronome;
      try {
        const metroEntry = sb.saveCurrentMetronomeProfile(atBoundary(32));
        expectClean("Metronom speichern", metroEntry.name, 32);

        const stubs = {};
        sb.document.getElementById = (id) => {
          if (!stubs[id]) {
            const el = createStubElement();
            el.id = id;
            el._handlers = {};
            el.addEventListener = (type, fn) => { el._handlers[type] = fn; };
            stubs[id] = el;
          }
          return stubs[id];
        };
        sb.bindWelcomeOnboardingControls();
        const nameInput = stubs.welcomeProfileNameInput;
        assert.ok(nameInput && typeof nameInput._handlers.input === "function", "Willkommens-Namensfeld nicht gebunden");
        nameInput.value = atBoundary(24);
        nameInput._handlers.input({ target: nameInput });
        expectClean("Willkommens-Name", st.profile.name, 24);

        sb.initPracticeMixControls();
        const mixInput = stubs.mixNameInput;
        assert.ok(mixInput && typeof mixInput._handlers.input === "function", "Mix-Namensfeld nicht gebunden");
        mixInput.value = atBoundary(36);
        mixInput._handlers.input({ target: mixInput });
        expectClean("Mix-Editor", getLex("_mixEditorState").title, 36);
      } finally {
        sb.document.getElementById = origGetById;
        st.profile = JSON.parse(backupProfile);
        st.metronome = backupMetronome;
      }

      // 4. Konto-Namensfeld (app.js) & Theme-Editor (js/custom-theme-editor.js): Quelle prüfen
      const appSrc = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
      const themeEditorSrc = fs.readFileSync(path.join(ROOT, "js/custom-theme-editor.js"), "utf8");
      assert.ok(/state\.profile\.name = truncateUserText\(e\.target\.value \|\| "", 24\)/.test(appSrc), "Konto-Namensfeld kürzt nicht über truncateUserText");
      assert.ok(/state\.customThemeEditor\.name = truncateUserText\(e\.target\.value \|\| "", 28, \{ trim: false \}\)/.test(themeEditorSrc), "Theme-Editor kürzt nicht über truncateUserText");
    });

  // Lokale Kalendertage in echten Zeitzonen: die Sandbox läuft in Kindprozessen mit TZ=… (Node liest TZ beim Start)
  function runInTimezone(tz, body) {
    const script = `
      const { loadAppSandbox } = require(${JSON.stringify(path.join(ROOT, "scripts/tests/lib/sandbox.js"))});
      const sb = loadAppSandbox();
      const out = (${body.toString()})(sb);
      process.stdout.write(JSON.stringify(out));
    `;
    const res = childProcess.spawnSync(process.execPath, ["-e", script], { env: { ...process.env, TZ: tz }, encoding: "utf8", timeout: 20000 });
    if (res.status !== 0) throw new Error(`TZ=${tz}: ${res.stderr || res.error}`);
    return JSON.parse(res.stdout);
  }

  t.test("Hörvergleich: sieben lokale Kalendertage über Sommerzeit, Schaltjahr und Jahreswechsel", { tier: "standard", isolate: false }, () => {
    const probe = sb => {
      const failures = [];
      for (const [year, month, day] of [[2024, 1, 25], [2024, 1, 28], [2025, 0, 25], [2025, 1, 25],
        [2026, 2, 5], [2026, 2, 25], [2026, 9, 21], [2026, 9, 29], [2026, 11, 21], [2026, 11, 28]]) {
        const start = new Date(year, month, day, 23, 59);
        const six = new Date(year, month, day + 6, 23, 59);
        const seven = new Date(year, month, day + 7, 0, 1);
        const later = new Date(year, month, day + 400, 12, 0);
        const series = { baseline: { day: sb.getLocalCalendarDayIndex(start.getTime()) } };
        const waiting = sb.getHearingComparisonStatus(series, sb.getLocalCalendarDayIndex(six.getTime()));
        const ready = sb.getHearingComparisonStatus(series, sb.getLocalCalendarDayIndex(seven.getTime()));
        const noExpiry = sb.getHearingComparisonStatus(series, sb.getLocalCalendarDayIndex(later.getTime()));
        const label = sb.formatPracticeCalendarDate(seven, { day: "numeric", month: "long", year: "numeric" });
        if (waiting.phase !== "waiting" || ready.phase !== "ready" || noExpiry.phase !== "ready"
            || sb.formatHearingComparisonDay(ready.dueDay) !== label) failures.push(start.toString());
      }
      return failures;
    };
    for (const tz of ["Europe/Berlin", "America/Los_Angeles", "Pacific/Kiritimati"]) {
      assert.deepStrictEqual(runInTimezone(tz, probe), [], tz);
    }
  });

  t.test("Regression: Profil-Migration rechnet in lokalen Kalendertagen (Prüfungs-Wiederholung & Auffrisch-Plan), auch kurz nach/vor Mitternacht", { tier: "standard", isolate: false, timeoutMs: 30000 }, (ctx) => {
    const probe = (sb) => {
      const out = [];
      for (const [y, mo, d, h, mi] of [[2026, 6, 15, 0, 30], [2026, 6, 15, 23, 30], [2026, 2, 29, 0, 15], [2026, 9, 25, 23, 50], [2026, 0, 1, 0, 5]]) {
        const at = new Date(y, mo, d, h, mi).getTime();
        const localDay = Math.floor(Date.UTC(y, mo, d) / 86400000);
        const derived = sb.deriveExamRefreshFromHistory([{ categoryKey: "interval", levelId: "interval_l1", percent: 90, completedAt: at }], localDay);
        const rec = derived["interval:interval_l1"];
        out.push({ at: `${y}-${mo + 1}-${d} ${h}:${mi}`, localDay, statsDay: sb.getLevelStatsDay(at), passedDay: rec && rec[2], dateKey: sb.getLocalDateKey(at) });
      }
      return out;
    };
    const problems = [];
    // östlich (+1/+2), westlich (−8/−7), Extremfälle (+14, −11, +5:30) nur im Deep-Tier
    const zones = ctx.tier === "deep"
      ? ["Europe/Berlin", "America/Los_Angeles", "Asia/Kolkata", "Pacific/Kiritimati", "Pacific/Pago_Pago"]
      : ["Europe/Berlin", "America/Los_Angeles", "Pacific/Kiritimati"];
    for (const tz of zones) {
      for (const r of runInTimezone(tz, probe)) {
        if (r.statsDay !== r.localDay) problems.push(`${tz} ${r.at}: getLevelStatsDay ${r.statsDay} statt ${r.localDay}`);
        if (r.passedDay !== r.localDay) problems.push(`${tz} ${r.at}: Prüfung bestanden an Tag ${r.passedDay} statt ${r.localDay}`);
        const [yy, mm, dd] = r.dateKey.split("-").map(Number);
        if (Math.floor(Date.UTC(yy, mm - 1, dd) / 86400000) !== r.localDay) problems.push(`${tz} ${r.at}: getLocalDateKey ${r.dateKey}`);
      }
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Eigene Themes mit Kontrastschutz: alle Vorlagen und Zufallspaletten erreichen 4,5:1 für Schrift-Tokens, gewählte Flächen bleiben unverändert",
    { tier: "fast" }, (ctx) => {
    const ratio = (fg, bg) => sb.contrastRatio(fg, bg);
    const solid = (fg, bg) => sb.compositeRgbaOver(fg, bg);
    const problems = [];

    function checkPalette(label, input, { strictMain = false } = {}) {
      const built = sb.buildDerivedCustomThemeVars(input);
      const v = built.cssVars;
      const bg = solid(v["--bg-base"], null);
      const surface = solid(v["--surface-white"], bg);
      const warm = solid(v["--surface-warm"], bg);
      const coherent = [bg, surface, warm].every(x => (sb.relativeLuminance(x) > 0.18) === (sb.relativeLuminance(bg) > 0.18));
      const need = (fg, bgs, what, min = 4.5) => {
        for (const b of bgs) {
          const r = ratio(fg, b);
          if (!(r >= min)) problems.push(`${label}: ${what} ${fg} auf ${sb.rgbaToCssString(b)} = ${r.toFixed(2)}:1`);
        }
      };
      const surfaces = [surface, warm, bg];
      // Knopf-Tinten erreichen 4,5:1 auf jeder Fläche, auch ohne stimmige Palette
      need(v["--btn-primary-fg"], [solid(v["--btn-primary-bg"], surface)], "--btn-primary-fg");
      need(v["--on-strong-accent"], [solid(v["--sage-strong"], surface)], "--on-strong-accent");
      need(v["--on-error-accent"], [solid(v["--status-err-text"], surface)], "--on-error-accent");
      need(v["--key-wrong-ink"], [solid(v["--key-wrong-bg"], surface)], "--key-wrong-ink");
      if (strictMain) need(v["--raccoon-dark"], surfaces, "--raccoon-dark");
      if (coherent) {
        for (const key of ["--raccoon-mid", "--raccoon-muted", "--text-muted"]) need(v[key], surfaces, key);
        for (const kind of ["ok", "warn", "err"]) {
          const tint = sb.mixRgba(solid(v[`--status-${kind}`], surface), surface, 0.14);
          need(v[`--status-${kind}-text`], [...surfaces, tint], `--status-${kind}-text`);
        }
        for (const acc of ["sage", "peach", "lilac"]) {
          need(v[`--${acc}-strong`], [solid(v[`--${acc}`], surface), solid(v[`--${acc}-soft`], surface), surface, bg], `--${acc}-strong`);
        }
        need(v["--icon-ink"], ["sage", "peach", "lilac"].map(acc => solid(v[`--${acc}`], surface)), "--icon-ink");
      }
      // Gewählte Farben bleiben gespeichert & als Fläche unverändert
      const clean = sb.sanitizeCustomThemeColors(input);
      if (JSON.stringify(built.colors) !== JSON.stringify(clean)) problems.push(`${label}: gespeicherte Farben verändert`);
      for (const [cssVar, key] of [["--bg-base", "bgBase"], ["--surface-white", "surfaceWhite"], ["--sage", "sage"], ["--peach", "peach"], ["--lilac", "lilac"],
        ["--raccoon-dark", "raccoonDark"], ["--btn-primary-bg", "raccoonDark"], ["--status-ok", "statusOk"], ["--status-warn", "statusWarn"], ["--status-err", "statusErr"]]) {
        if (v[cssVar] !== clean[key]) problems.push(`${label}: ${cssVar} ≠ gewählte Farbe ${key}`);
      }
      // Bericht für die Kontrast-Anzeige im Farb-Editor
      const rep = built.contrastReport;
      for (const part of ["mainText", "secondaryText", "statusText"]) {
        if (!rep || !Number.isFinite(rep[part]?.ratio) || typeof rep[part]?.adjusted !== "boolean") problems.push(`${label}: contrastReport.${part} fehlt`);
      }
      if (coherent && rep && rep.statusText.ratio < 4.5) problems.push(`${label}: contrastReport.statusText < 4,5`);
      return built;
    }

    const templates = getLex("CUSTOM_THEME_TEMPLATES");
    for (const [id, tpl] of Object.entries(templates)) checkPalette(`Vorlage ${id}`, tpl, { strictMain: true });

    // Schon lesbare Schriftfarben bleiben exakt erhalten
    const forest = sb.buildDerivedCustomThemeVars(templates["waldlichtung-light"]).cssVars;
    assert.strictEqual(forest["--raccoon-mid"], templates["waldlichtung-light"].raccoonMid, "lesbarer Nebentext wird nicht verändert");
    assert.strictEqual(forest["--peach-strong"], templates["waldlichtung-light"].peachStrong, "lesbare Akzent-Schrift wird nicht verändert");

    // Zufallspaletten: helle oder dunkle Grundflächen, beliebige Schrift- & Statusfarben (teils mit Deckkraft)
    const rng = ctx.rng;
    const hex = (lo, hi) => "#" + [0, 1, 2].map(() => rng.int(lo, hi).toString(16).padStart(2, "0")).join("");
    const anyColor = () => rng() < 0.15 ? `rgba(${rng.int(0, 255)}, ${rng.int(0, 255)}, ${rng.int(0, 255)}, ${(0.3 + rng() * 0.7).toFixed(2)})` : hex(0, 255);
    const runs = ctx.tier === "deep" ? 500 : 50;
    for (let i = 0; i < runs; i++) {
      const dark = rng() < 0.5;
      const surf = () => dark ? hex(0, 70) : hex(215, 255);
      const fill = () => dark ? hex(0, 90) : hex(150, 255);
      const palette = {
        bgBase: surf(), surfaceWhite: surf(), surfaceWarm: surf(), surfaceHover: surf(),
        raccoonDark: anyColor(), raccoonMid: anyColor(),
        // Akzent-Flächen wie im Editor gedacht: Pastell (hell) bzw. gedeckt (dunkel); Schrift-Varianten beliebig
        sage: fill(), sageStrong: anyColor(), peach: fill(), peachStrong: anyColor(), lilac: fill(), lilacStrong: anyColor(),
        statusOk: anyColor(), statusWarn: anyColor(), statusErr: anyColor(),
        borderStrong: anyColor()
      };
      checkPalette(`Zufall #${i} ${JSON.stringify(palette)}`, palette);
    }
    assert.deepStrictEqual(problems, [], problems.slice(0, 20).join("\n"));
  });

  t.test("Geteilte Sicherung: bleibt eine Stunde im App-Cache, der App-Reset löscht sie sofort", { tier: "fast" }, async (ctx) => {
    ctx.resetAppState();
    ctx.dom();
    const now = new Date(2026, 11, 23, 12).getTime();
    ctx.clock.set(now);
    const HOUR = 3600000;
    let files;
    const deleted = [];
    const fill = () => {
      deleted.length = 0;
      files = [
        { name: "lauscher-profil-2026-12-22.json", mtime: now - 24 * HOUR },
        { name: "lauscher-profil-2026-12-23.json", mtime: now - HOUR / 2 },
        { name: "andere-datei.json", mtime: 0 }
      ];
    };
    sb.window.Capacitor = {
      isNativePlatform: () => true,
      Plugins: { Filesystem: {
        readdir: async ({ directory }) => { assert.strictEqual(directory, "CACHE"); return { files }; },
        deleteFile: async ({ path: name, directory }) => { if (directory === "CACHE") deleted.push(name); }
      } }
    };
    fill();
    await sb.cleanupSharedProfileBackups();
    assert.deepStrictEqual(deleted, ["lauscher-profil-2026-12-22.json"], "frische Datei liest die Ziel-App vielleicht noch");
    fill();
    sb.performFullAppReset();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepStrictEqual(deleted, ["lauscher-profil-2026-12-22.json", "lauscher-profil-2026-12-23.json"]);
    sb.window.Capacitor.Plugins.Filesystem.readdir = async () => { throw new Error("kein Ordner"); };
    await sb.cleanupSharedProfileBackups();
    sb.window.Capacitor = undefined;
    await sb.cleanupSharedProfileBackups();
  });

  t.test("App-Reset: Tastenkürzel sind wieder an und ihr Schlüssel ist weg", { tier: "fast", lex: ["_keyShortcutsEnabled"] }, (ctx) => {
    ctx.resetAppState();
    ctx.dom();
    const key = getLex("KEY_SHORTCUTS_STORAGE_KEY");
    sb.setKeyShortcutsEnabled(false);
    assert.strictEqual(sb.localStorage.getItem(key), "0");
    sb.performFullAppReset();
    assert.strictEqual(sb.localStorage.getItem(key), null);
    assert.strictEqual(sb.areKeyShortcutsEnabled(), true);
  });

  t.test("Kontakt-Mail nennt die richtige Plattform", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const line = () => decodeURIComponent(sb.buildContactMailUrl()).split("\n").at(-1);
    sb.window.Capacitor = undefined;
    assert.ok(line().includes(" · Browser · "), line());
    for (const [platform, label] of [["ios", "iOS-App"], ["android", "Android-App"]]) {
      sb.window.Capacitor = { isNativePlatform: () => true, getPlatform: () => platform, Plugins: { App: {} } };
      assert.ok(line().includes(` · ${label} · `), line());
    }
  });

  t.test("Feedback-Mail: Adresse, Betreff und Fragen je Anlass, Infozeile am Ende", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    sb.window.Capacitor = undefined;
    const subjects = new Set();
    for (const kind of ["bug", "idea", "other"]) {
      const url = sb.buildFeedbackMailUrl(kind);
      assert.ok(url.startsWith("mailto:feedback@lauscher.app?subject="), url);
      assert.ok(!/%0A/.test(url.replace(/%0D%0A/g, "")), "Zeilenenden müssen CRLF sein");
      const body = decodeURIComponent(url.split("&body=")[1]);
      assert.strictEqual(body.split("\r\n").at(-1), sb.getFeedbackInfoLine());
      assert.strictEqual(/Was ist passiert\?/.test(body), kind === "bug");
      subjects.add(url.split("&body=")[0]);
    }
    assert.strictEqual(subjects.size, 3);
  });

  t.test("Feedback: Gerät und Browser aus dem User-Agent", { tier: "fast" }, () => {
    const safari = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1";
    const iosApp = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";
    const chromeAndroid = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36";
    const webView = "Mozilla/5.0 (Linux; Android 16; Pixel 8 Build/BP2A.250605; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36";
    const firefoxAndroid = "Mozilla/5.0 (Android 15; Mobile; rv:146.0) Gecko/146.0 Firefox/146.0";
    const edge = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0";
    const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15";
    const cases = [
      [safari, {}, "iPhone, iOS 26.1", "Safari 26"],
      [iosApp, {}, "iPhone, iOS 18.7+", ""],
      [mac, { isIos: true }, "iPad, iPadOS 26", "Safari 26"],
      [mac, {}, "Mac", "Safari 26"],
      [chromeAndroid, {}, "Android", "Chrome 143"],
      [chromeAndroid, { hints: { model: "Pixel 8", platformVersion: "16.0.0" } }, "Pixel 8, Android 16", "Chrome 143"],
      [webView, {}, "Pixel 8, Android 16", "WebView 143"],
      [firefoxAndroid, {}, "Android 15", "Firefox 146"],
      [edge, {}, "Windows", "Edge 143"],
      [edge, { hints: { model: "", platformVersion: "15.0.0" } }, "Windows 11", "Edge 143"],
      ["", {}, "", ""]
    ];
    for (const [ua, options, device, browser] of cases) {
      assert.strictEqual(sb.describeFeedbackDevice(ua, options), device);
      assert.strictEqual(sb.describeFeedbackBrowser(ua), browser);
    }
  });

  t.test("Profil-Sicherung iOS-App: direkt über Teilen-Menü ohne Auswahl und ohne DOCUMENTS (auch für Notfallkopie); Android unverändert", { tier: "fast" }, async (ctx) => {
    ctx.resetAppState();
    ctx.dom();
    const chooser = sb.document.getElementById("spaceBackupExportChooser");
    const exportBtn = sb.document.getElementById("exportProfileBtn");
    const origCapacitor = sb.window.Capacitor;
    const writes = [];
    const shares = [];

    const makeCap = (platform, { withShare = true } = {}) => ({
      isNativePlatform: () => true,
      getPlatform: () => platform,
      Plugins: {
        Filesystem: {
          writeFile: async (opts) => {
            writes.push({ platform, path: opts.path, directory: opts.directory, data: opts.data });
            return { uri: `file:///cache/${opts.path}` };
          }
        },
        ...(withShare ? { Share: { share: async (opts) => { shares.push({ platform, ...opts }); } } } : {})
      }
    });

    try {
      // 1. iOS-App: exportUserProfileBackup öffnet direkt Teilen über CACHE, niemals DOCUMENTS, Chooser bleibt zu
      chooser.classList.add("hidden");
      sb.window.Capacitor = makeCap("ios");
      await sb.exportUserProfileBackup();
      assert.ok(chooser.classList.contains("hidden"), "iOS-App darf #spaceBackupExportChooser nicht öffnen");
      assert.strictEqual(exportBtn.getAttribute("aria-expanded"), "false");
      assert.strictEqual(writes.length, 1);
      assert.strictEqual(writes[0].directory, "CACHE");
      assert.strictEqual(shares.length, 1);
      assert.ok(shares[0].files[0].endsWith(".json"));
      assert.strictEqual(writes.some(w => w.directory === "DOCUMENTS" || w.directory === "EXTERNAL"), false);

      // 2. iOS-App: Beschädigte Profilkopie (useProfileRescueCopy) geht ebenfalls über CACHE + Share
      writes.length = 0;
      shares.length = 0;
      const rescueKey = getLex("PROFILE_RESCUE_STORAGE_KEY");
      sb.localStorage.setItem(rescueKey, "{broken-json");
      await sb.useProfileRescueCopy();
      assert.strictEqual(writes.length, 1);
      assert.strictEqual(writes[0].directory, "CACHE");
      assert.ok(writes[0].path.startsWith("lauscher-profil-kopie-"), writes[0].path);
      assert.strictEqual(writes[0].data, "{broken-json");
      assert.strictEqual(shares.length, 1);
      sb.localStorage.removeItem(rescueKey);

      // 3. iOS-App ohne Share-Plugin: fällt NICHT auf DOCUMENTS zurück und läuft in keine Endlosschleife
      writes.length = 0;
      shares.length = 0;
      sb.window.Capacitor = makeCap("ios", { withShare: false });
      await sb.saveProfileBackupLocally();
      assert.strictEqual(writes.length, 0, "iOS-App darf auch im Fehlerfall nicht nach DOCUMENTS schreiben");

      // 4. Android-App: zeigt weiterhin den Chooser und darf lokal nach DOCUMENTS schreiben
      writes.length = 0;
      shares.length = 0;
      chooser.classList.add("hidden");
      sb.window.Capacitor = makeCap("android");
      await sb.exportUserProfileBackup();
      assert.strictEqual(chooser.classList.contains("hidden"), false, "Android-App öffnet weiterhin den Chooser");
      assert.strictEqual(exportBtn.getAttribute("aria-expanded"), "true");
      assert.strictEqual(writes.length, 0);
      await sb.saveProfileBackupLocally();
      assert.strictEqual(writes.length, 1);
      assert.strictEqual(writes[0].directory, "DOCUMENTS");
      assert.ok(writes[0].path.startsWith("Lauscher/lauscher-profil-"));
    } finally {
      sb.window.Capacitor = origCapacitor;
      chooser.classList.add("hidden");
    }
  });

  t.test("Master-Lautstärke: 85 % bei Frischinstallation, Bestands-Updates und Nutzerwerte bleiben erhalten, App-Reset setzt zurück", { tier: "fast" }, async (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    const volKey = getLex("MASTER_VOLUME_STORAGE_KEY");
    const visualKey = getLex("VISUAL_PREFS_STORAGE_KEY");
    const defVol = getLex("MASTER_VOLUME_DEFAULT");
    const legacyVol = getLex("MASTER_VOLUME_LEGACY_DEFAULT");
    assert.strictEqual(defVol, 0.85);
    assert.strictEqual(legacyVol, 0.67);

    // 1. Frische Installation: leerer Speicher -> 85 %
    assert.strictEqual(sb.loadMasterVolume(), 0.85);
    assert.strictEqual(state.master.volume, 0.85);
    assert.strictEqual(getLex("new AudioEngine()").masterLevel, 0.85);

    // Nach Abschluss des Willkommens-Assistenten bleibt 85 % gespeichert
    sb.completeWelcomeOnboarding();
    assert.strictEqual(sb.localStorage.getItem(volKey), "0.85");
    assert.strictEqual(getLex("new AppState()").master.volume, 0.85);

    // 2. Bestands-Update (Alt-Installation ohne Master-Lautstärke-Schlüssel): behält 67 %
    sb.localStorage.removeItem(volKey);
    assert.strictEqual(sb.loadMasterVolume(), 0.67);
    assert.strictEqual(getLex("new AppState()").master.volume, 0.67);

    // Auch wenn nur ein gespeichertes Profil existiert (ohne VISUAL_PREFS)
    sb.localStorage.removeItem(visualKey);
    sb.localStorage.setItem(PROFILE_KEY, JSON.stringify(sb.createDefaultProfile()));
    assert.strictEqual(sb.loadMasterVolume(), 0.67);

    // 3. Nutzer wählt eigene Lautstärke (inkl. 0 % und Grenzen): bleibt nach Neustart/Update erhalten
    assert.strictEqual(sb.saveMasterVolume(0.42), 0.42);
    assert.strictEqual(sb.localStorage.getItem(volKey), "0.42");
    assert.strictEqual(getLex("new AppState()").master.volume, 0.42);

    assert.strictEqual(sb.saveMasterVolume(0), 0);
    assert.strictEqual(sb.localStorage.getItem(volKey), "0");
    assert.strictEqual(getLex("new AppState()").master.volume, 0);

    assert.strictEqual(sb.saveMasterVolume(1.5), 1);
    assert.strictEqual(sb.saveMasterVolume(-0.2), 0);

    // Kaputter Speicherwert fällt sauber zurück (Bestand -> 67 %, frisch -> 85 %)
    sb.localStorage.setItem(volKey, "nicht-numerisch");
    assert.strictEqual(sb.loadMasterVolume(), 0.67);
    sb.localStorage.setItem(volKey, "   ");
    assert.strictEqual(sb.loadMasterVolume(), 0.67);

    // 4. Nativer Spiegel: sichert & stellt gespeicherte Lautstärke wieder her; Alt-Spiegel ohne Feld behält 67 %
    const origCapacitor = sb.window.Capacitor;
    let mirrorData = "";
    try {
      sb.window.Capacitor = {
        isNativePlatform: () => true,
        Plugins: {
          Filesystem: {
            writeFile: async ({ data }) => { mirrorData = data; },
            readFile: async () => ({ data: mirrorData }),
            deleteFile: async () => { mirrorData = ""; }
          }
        }
      };
      sb.saveVisualPrefs("light", "waldlichtung", "de", true, true, true);
      sb.saveMasterVolume(0.52);
      sb.writeNativeStorageMirrorNow();
      assert.ok(mirrorData.includes('"masterVolume":"0.52"'), mirrorData);

      // WebView-Speicher weg -> Spiegel stellt 52 % wieder her
      sb.localStorage.clear();
      assert.strictEqual(sb.loadMasterVolume(), 0.85);
      const restored = await sb.restoreNativeStorageMirrorIfNeeded();
      assert.strictEqual(restored, true);
      sb.applyRestoredNativeAppState();
      assert.strictEqual(state.master.volume, 0.52);

      // Alt-Spiegel ohne masterVolume-Feld -> behält 67 %
      const legacyMirror = JSON.parse(mirrorData);
      delete legacyMirror.masterVolume;
      mirrorData = JSON.stringify(legacyMirror);
      sb.localStorage.clear();
      assert.strictEqual(await sb.restoreNativeStorageMirrorIfNeeded(), true);
      sb.applyRestoredNativeAppState();
      assert.strictEqual(state.master.volume, 0.67);
    } finally {
      sb.window.Capacitor = origCapacitor;
    }

    // 5. App-Reset entfernt Schlüssel und setzt auf 85 % (ungestummt) zurück
    state.master.volume = 0.3;
    state.master.muted = true;
    sb.saveMasterVolume(0.3);
    sb.performFullAppReset();
    assert.strictEqual(sb.localStorage.getItem(volKey), null);
    assert.strictEqual(state.master.volume, 0.85);
    assert.strictEqual(state.master.muted, false);
    assert.strictEqual(getLex("new AppState()").master.volume, 0.85);
  });

  t.test("profile-backup.js: Import-Randfälle (Kandidaten, Größenlimit, Display-Schutz & atomarer Rollback)", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();

    // 1) getProfileBackupCandidate: Ablehnung fremder Apps, Primitiven, Arrays & einzelner Schlüssel
    for (const bad of [null, undefined, 42, "str", [], { app: "OtherApp", profile: {} }, { app: "Lauschebaer", profile: [] }, { name: "Solo" }]) {
      assert.strictEqual(sb.getProfileBackupCandidate(bad), null, `Muss abgelehnt werden: ${JSON.stringify(bad)}`);
    }
    assert.ok(sb.getProfileBackupCandidate({ name: "Mila", role: "learner" }) !== null, "Direktes Profil mit >= 2 bekannten Schlüsseln akzeptieren");

    // 2) prepareProfileImport: leer / nur BOM, > 5 MB, kaputtes JSON, Teilsicherung behält lokale Maps
    assert.deepEqual({ ...sb.prepareProfileImport("   ") }, { ok: false, error: "empty" });
    assert.deepEqual({ ...sb.prepareProfileImport("\uFEFF  \n") }, { ok: false, error: "empty" });
    assert.deepEqual({ ...sb.prepareProfileImport("{broken") }, { ok: false, error: "invalid" });
    const overLimit = "a".repeat(getLex("PROFILE_IMPORT_MAX_CHARS") + 1);
    assert.deepEqual({ ...sb.prepareProfileImport(overLimit) }, { ok: false, error: "too-large" });

    const todayDay = Math.floor(ctx.clock.now() / 86400000);
    state.profile.reviewWeights = { interval: { M3: [2.4, todayDay] } };
    const partialOld = JSON.stringify({ app: "Lauschebaer", version: 2, profile: { name: "Alt", role: "learner", schemaVersion: 10 } });
    const prepPartial = sb.prepareProfileImport(partialOld);
    assert.strictEqual(prepPartial.ok, true);
    assert.strictEqual(prepPartial.profile.name, "Alt");
    assert.strictEqual(prepPartial.profile.reviewWeights.interval?.M3?.[0], 2.4, "Fehlende reviewWeights in Altsicherung bleiben erhalten");

    // 3) resolveImportedDisplayPrefs: PIN-gesperrter Entdecker-Modus, gesperrtes Bonus-Theme & fehlendes Custom-Theme
    state.settings.theme = "metal";
    state.settings.explorerMode = false;
    state.settings.explorerPinHash = "";
    const toExplorer = sb.resolveImportedDisplayPrefs({ explorerMode: true, theme: "metal" });
    assert.strictEqual(toExplorer.explorerMode, true);
    assert.strictEqual(toExplorer.theme, "waldlichtung", "Im Entdecker-Modus verbotenes Theme fällt auf waldlichtung zurück");

    // Gesperrter Bonus-Theme-Wunsch oder leerer Custom-Slot wird ignoriert
    state.settings.theme = "morgentau";
    state.settings.explorerMode = false;
    const lockedRes = sb.resolveImportedDisplayPrefs({ theme: "custom_2", appearance: "invalid-app" });
    assert.strictEqual(lockedRes.theme, "morgentau");
    assert.strictEqual(lockedRes.appearance, state.settings.appearance);

    // PIN-Sperre verhindert Abschalten des Entdecker-Modus per Sicherung
    state.settings.explorerMode = true;
    state.settings.explorerPinHash = sb.hashExplorerPin("1234");
    const pinProtected = sb.resolveImportedDisplayPrefs({ explorerMode: false });
    assert.strictEqual(pinProtected.explorerMode, true, "PIN-gesperrter Entdecker-Modus darf per Import nicht abgeschaltet werden");
    state.settings.explorerPinHash = "";
    state.settings.explorerMode = false;

    // 4) commitProfileImport: atomarer Rollback bei Speicherfehler mitten im Schreibvorgang
    state.profile.name = "Vorher";
    sb.saveUserProfile(state.profile);
    const profileBeforeRaw = sb.localStorage.getItem(PROFILE_KEY);
    const backupText = JSON.stringify({
      app: "Lauschebaer",
      version: 2,
      profile: { ...sb.createDefaultProfile(), name: "Nachher" },
      display: { theme: "abenddaemmerung", appearance: "dark" }
    });
    const prepValid = sb.prepareProfileImport(backupText);
    assert.strictEqual(prepValid.ok, true);

    const origSetItem = sb.localStorage.setItem;
    let writeCount = 0;
    try {
      sb.localStorage.setItem = function (k, v) {
        writeCount++;
        if (writeCount === 2) throw new Error("QuotaExceededError");
        return origSetItem.call(this, k, v);
      };
      const res = sb.commitProfileImport(prepValid);
      assert.strictEqual(res.ok, false);
      assert.strictEqual(res.error, "storage");
    } finally {
      sb.localStorage.setItem = origSetItem;
    }
    assert.strictEqual(state.profile.name, "Vorher", "In-Memory-Profil muss nach Rollback unverändert sein");
    assert.strictEqual(sb.localStorage.getItem(PROFILE_KEY), profileBeforeRaw, "Gespeichertes Profil muss nach Rollback unverändert sein");
  });
};
