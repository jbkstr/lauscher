// Einstellungen teilen (js/settings-share.js): Rundlauf der Links, QR-Kapazität im schlechtesten Fall, Müll und unbekannte
// Kürzel, nichts Privates im Link, Übernehmen & Rückgängig, eingefügter Text und der Schritt im Willkommens-Assistenten.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("settings-share");

  const plain = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));
  const FIELDS = getLex("SHARED_SETTINGS_FIELDS");
  const INSTRUMENTS = [...getLex("PROFILE_INSTRUMENT_OPTIONS")];
  const FOCUSES = Object.keys(getLex("PROFILE_FOCUS_OPTIONS"));
  const PATHS = Array.from(getLex("LEARNING_PATHS"), path => path.id);
  const hashOf = (payload) => sb.encodeSharedSettingsHash(payload);
  const read = (hash) => plain(sb.parseHomeworkHash(hash));

  /** Nur die Anzeige stilllegen, Zustand und Speicher laufen echt */
  function quietUI(ctx) {
    ctx.useFakeTimers();
    const dom = ctx.dom();
    ["switchView", "pushAppHistory", "replaceAppHistory", "clearHomeworkUrlHash", "showAppToast", "refreshLanguageDependentUI", "refreshLearningPathSurfaces",
      "renderHomeDailyRoundRow", "applyProfileDisplayChanges", "resetBreakReminderTimer"].forEach(name => { sb[name] = () => {}; });
    return dom;
  }

  function randomValues(rng) {
    const pick = (list) => list[rng.int(0, list.length - 1)];
    const values = {};
    FIELDS.forEach(field => {
      if (rng() < 0.3) return;
      values[field.id] = field.id === "breakMinutes" ? pick([0, 5, 10, 17, 30]) : pick(Object.values(field.codes));
    });
    if (rng() < 0.7) values.instruments = INSTRUMENTS.filter(() => rng() < 0.4);
    if (rng() < 0.7) values.focuses = [pick(FOCUSES)];
    if (rng() < 0.7) values.path = pick(PATHS);
    return values;
  }

  t.test("Kürzel sind eindeutig, einstellig und decken jede Auswahl der App ab", { tier: "fast" }, () => {
    const codes = Array.from(FIELDS, field => field.code);
    assert.strictEqual(new Set(codes).size, codes.length, "Kürzel doppelt vergeben");
    // Eingefroren: Diese Kürzel stehen in verschickten Links. Neue anhängen, bestehende nie ändern
    assert.strictEqual(codes.join(""), "ertguakbhpdxnvsyzw");
    FIELDS.filter(field => field.codes).forEach(field => {
      Object.keys(field.codes).forEach(code => assert.strictEqual(code.length, 1, `${field.id}/${code}`));
    });
    assert.deepStrictEqual(Object.values(getLex("SHARED_INSTRUMENT_CODES")).sort(), [...INSTRUMENTS].sort());
    assert.deepStrictEqual(Object.values(getLex("SHARED_FOCUS_CODES")).sort(), [...FOCUSES].sort());
  });

  t.test("Rundlauf: Was bereinigt in den Link geht, kommt unverändert heraus", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const titles = ["", "Für den Anfang", "Klasse 7b & Eltern", "Початок 🎵", "للبداية"];
    for (let i = 0; i < ctx.iterations({ fast: 60, standard: 300, deep: 2000 }); i++) {
      const clean = plain(sb.sanitizeSharedSettingsPayload({ values: randomValues(ctx.rng), title: titles[i % titles.length] }));
      if (!clean) continue;
      assert.deepStrictEqual(read(hashOf(clean)), clean);
    }
  });

  t.test("Der längste mögliche Link passt mit einem 32-Zeichen-Titel in jeder App-Sprache in den QR-Code", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const all = Object.fromEntries(FIELDS.map(field => [field.id, field.id === "breakMinutes" ? 30 : Object.values(field.codes)[0]]));
    const longestPath = [...PATHS].sort((a, b) => b.length - a.length)[0];
    ["W", "ї", "ع", "🎹"].forEach(char => {
      const payload = { kind: "settings", values: { ...all, explorer: false, instruments: INSTRUMENTS, focuses: FOCUSES, path: longestPath }, title: char.repeat(40) };
      const url = sb.buildHomeworkShareUrl(payload);
      const bytes = Buffer.byteLength(url, "utf8");
      assert.ok(url.includes("p=" + longestPath), "Lernpfad fehlt im Vergleichslink");
      assert.ok(bytes <= 213, `Titel aus „${char}“: ${bytes} Byte`);
      assert.ok(sb.renderQrCodeSvg(url).startsWith("<svg"));
    });
  });

  t.test("Müll, Unbekanntes und Links aus neueren Versionen: nur Gültiges bleibt übrig", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    ["#set=", "#set=c=", "#set=c=e", "#set=c=e7", "#set=x=1", "#set=c=z1", "#set=p=gibts-nicht", "#set=%%%", "#set=t=RsO8cg"].forEach(hash => {
      assert.strictEqual(read(hash), null, hash);
    });
    assert.deepStrictEqual(read("#set=c=Q1e1W9rs&i=pX&f=Z&neu=1"), { kind: "settings", values: { explorer: true, round: 6, instruments: ["Klavier"] } });
    assert.deepStrictEqual(read("#set=i=0").values, { instruments: [] }, "„0“ heißt ausdrücklich kein Instrument");
    assert.strictEqual(read("#set=i=X"), null, "Unbekannte Instrumente lassen die eigenen unberührt");
    assert.strictEqual(read("#set=c=e1&t=%C3%28").title, undefined, "kaputter Titel fällt weg, der Rest bleibt");
    for (const raw of [null, 5, "x", [], {}, { values: null }, { values: [] }, { values: { explorer: "1", round: 7, focuses: "x", __proto__: { path: "x" } } }]) {
      assert.strictEqual(sb.sanitizeSharedSettingsPayload(raw), null);
    }
  });

  t.test("Lernpfad außerhalb des Entdecker-Modus wird nicht zusammen mit ihm geteilt", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const blocked = PATHS.filter(id => !sb.isSharedPathAvailable(sb.getLearningPathById(id), true));
    assert.ok(blocked.length > 0 && blocked.length < PATHS.length);
    assert.strictEqual(plain(sb.sanitizeSharedSettingsPayload({ values: { explorer: true, path: blocked[0] } })).values.path, undefined);
    assert.strictEqual(plain(sb.sanitizeSharedSettingsPayload({ values: { explorer: false, path: blocked[0] } })).values.path, blocked[0]);
    assert.strictEqual(Boolean(state.settings.explorerMode), false, "die Prüfung verstellt den eigenen Modus nicht");
  });

  t.test("Nichts Privates im Link: Name, PIN, Übungsstand, Statistik, Sprache und Farbschema fehlen", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    state.profile.name = "Geheimname";
    state.settings.language = "uk";
    state.settings.theme = "klangkosmos";
    const current = plain(sb.readCurrentSharedSettings());
    const allowed = [...Array.from(FIELDS, field => field.id), "instruments", "focuses", "path"];
    assert.deepStrictEqual(Object.keys(current).filter(key => !allowed.includes(key)), []);
    const hash = hashOf({ kind: "settings", values: { ...current, name: "Geheimname", language: "uk", explorerPin: "1234", stats: { x: 1 } } });
    assert.deepStrictEqual([...new URLSearchParams(hash.slice(5)).keys()].filter(key => !["c", "i", "f", "p", "t"].includes(key)), []);
    const back = read(hash);
    assert.deepStrictEqual(Object.keys(back.values).filter(key => !allowed.includes(key)), []);
    assert.ok(!JSON.stringify(back).includes("Geheimname"));
  });

  t.test("Übernehmen setzt jeden Wert, Rückgängig stellt Profil und Einstellungen wieder her", { tier: "fast" }, (ctx) => {
    for (let i = 0; i < ctx.iterations({ fast: 25, standard: 80, deep: 400 }); i++) {
      const state = ctx.resetAppState();
      quietUI(ctx);
      state.profile.name = "Mia";
      if (i % 2) sb.applySharedSettings(plain(sb.sanitizeSharedSettingsPayload({ values: { round: 21, ...randomValues(ctx.rng) } })).values);
      sb.applyHomeFreshStartSuggestion(); // wie beim App-Start: ohne geübte Übung gibt der Schwerpunkt den Einstieg vor
      const before = { profile: plain(state.profile), settings: plain(state.settings), shared: plain(sb.readCurrentSharedSettings()) };
      const { values } = plain(sb.sanitizeSharedSettingsPayload({ values: { round: 6, ...randomValues(ctx.rng) } }));
      const undo = sb.applySharedSettings(values);
      const after = plain(sb.readCurrentSharedSettings());
      if (values.explorer === undefined && before.shared.explorer && !sb.isSharedPathAvailable(sb.getLearningPathById(values.path), true)) {
        assert.strictEqual(after.path, before.shared.path, "im Entdecker-Modus nicht verfügbar: eigener Pfad bleibt");
        delete values.path;
      }
      for (const [key, value] of Object.entries(values)) assert.deepStrictEqual(after[key], value, `Lauf ${i}: ${key} aus ${JSON.stringify(values)}`);
      assert.strictEqual(sb.getSharedSettingsChanges(values).length, 0, "danach gibt es nichts mehr zu ändern");
      assert.strictEqual(state.profile.name, "Mia");
      undo();
      assert.deepStrictEqual(plain(sb.readCurrentSharedSettings()), before.shared, `Lauf ${i}: Rückgängig`);
      assert.deepStrictEqual(plain(state.settings), before.settings);
      assert.deepStrictEqual(plain(state.profile), before.profile);
    }
  });

  t.test("Eltern-PIN: Ohne Freigabe bleibt alles, wie es ist", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    quietUI(ctx);
    sb.setModalVisibility = () => {};
    let request = null;
    sb.requestExplorerPinProtectedAction = (action, options) => { request = { action, options }; };
    sb.showUndoToast = () => {};
    sb.isWelcomeOnboardingOpen = () => false; // Das Stub-Element des Assistenten gilt sonst als sichtbar
    sb.openSettingsReceiveModal({ kind: "settings", values: { round: 6 } });
    const before = plain(state.profile);
    sb.confirmReceivedSettings();
    assert.ok(request, "Übernehmen läuft über die PIN-Abfrage");
    assert.strictEqual(request.options.returnModal, "settingsReceive");
    assert.deepStrictEqual(plain(state.profile), before);
    request.action();
    assert.strictEqual(state.profile.dailyRoundLength, 6);
  });

  t.test("„Link einfügen“ findet den Link auch mitten in einer Nachricht", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const settings = sb.buildHomeworkShareUrl({ kind: "settings", values: { explorer: true }, title: "Start" });
    const homework = sb.buildHomeworkShareUrl({ mode: "interval-melodic", level: 1 });
    assert.strictEqual(plain(sb.parseSharedLinkText(settings)).kind, "settings");
    assert.strictEqual(plain(sb.parseSharedLinkText(`Hallo!\nHier der Link: ${settings}\nBis Dienstag`)).title, "Start");
    assert.strictEqual(plain(sb.parseSharedLinkText(`<${homework}>`)).mode, "interval-melodic");
    // Verteilte Links und QR-Codes mit der alten Adresse gelten weiter
    ["https://jbkstr.github.io/lauscher/", "https://lauscher.app/"].forEach(base => {
      const move = (url) => base + url.slice(url.indexOf("#"));
      assert.strictEqual(plain(sb.parseSharedLinkText(move(settings))).title, "Start", base);
      assert.strictEqual(plain(sb.parseSharedLinkText(move(homework))).mode, "interval-melodic", base);
      assert.strictEqual(plain(sb.parseSharedLinkText(`${base}#mix=interval-melodic:2`)).level, 2, base);
    });
    ["", null, "hallo", "https://example.org/#abc", "#set=", "https://jbkstr.github.io/lauscher/", "https://lauscher.app/"].forEach(text => assert.strictEqual(sb.parseSharedLinkText(text), null, String(text)));
  });

  t.test("Erster Start: Der Schritt mit den Einstellungen ersetzt Profil und Einstieg, Ablehnen bringt beide zurück", { tier: "fast" }, (ctx) => {
    const wizard = getLex("_welcomeOnboardingState"); // const-Objekt: Felder von Hand zurücksetzen
    const saved = { ...wizard };
    const state = ctx.resetAppState();
    quietUI(ctx);
    ["prepareAudioNonBlocking", "prepareWelcomeMusic", "saveVisualPrefs"].forEach(name => { sb[name] = () => {}; });
    const steps = () => Array.from(sb.getActiveWelcomeWizardSteps());
    try {
      sb.openFirstRunOnboarding();
      const own = steps();
      const before = plain(sb.readCurrentSharedSettings());
      assert.ok(own.includes("welcomeStepProfile") && !own.includes("welcomeStepShared"));
      sb.openSettingsReceiveModal({ kind: "settings", values: { explorer: true, round: 6, path: "first-year" } });
      assert.strictEqual(steps()[1], "welcomeStepShared");
      assert.ok(!steps().includes("welcomeStepProfile") && !steps().includes("welcomeStepFocus"));
      sb.acceptWelcomeSharedSettings();
      assert.strictEqual(state.profile.dailyRoundLength, 6);
      assert.strictEqual(state.settings.explorerMode, true);
      sb.declineWelcomeSharedSettings();
      assert.deepStrictEqual(steps(), own);
      assert.deepStrictEqual(plain(sb.readCurrentSharedSettings()), before);
    } finally {
      sb.clearWelcomeOnboardingTimers();
      Object.assign(wizard, saved);
    }
  });
};
