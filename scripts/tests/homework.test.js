// Hausaufgaben-Links (Paket 2): Rundlauf-Matrix für jeden Registry-Modus × jede Stufe × zufällige gültige Optionen,
// Fuzzing mit Müll-Payloads und kaputten Hashes, Grenzfälle der Bereinigung und die QR-Kapazität (Version 10-M,
// 213 Byte). Die Einzelbeispiele, Kurzform, Doppel-Encoding und ISO-Struktur prüft der Bestandstest in run-tests.js.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const plain = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

  // Zufällige, aber gültige Optionen aus PRACTICE_OPTION_RULES (dieselbe Quelle wie die Bereinigung)
  function randomOptions(rng, mode) {
    const R = getLex("PRACTICE_OPTION_RULES");
    const pick = (arr) => arr[rng.int(0, arr.length - 1)];
    const opts = {};
    if (rng() < 0.5) opts.bpm = rng.int(55, 160);
    if (rng() < 0.5) opts.title = rng() < 0.5 ? "Hausaufgabe 7b" : "Übung für Dienstag – Mi & Do";
    opts.cadencePos = pick(R.cadencePos);
    opts.keyMode = pick(["fixed", "easy", "all"]);
    opts.timeSignature = pick(["4/4", "3/4", "6/8", "odd", "random"]);
    opts.intervalCustomRoot = pick(R.intervalCustomRoot);
    opts.intervalCustomScale = pick(R.intervalCustomScale);
    opts.intervalCustomScope = pick(R.intervalCustomScope);
    const keys = ["m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6", "m7", "M7", "P8"];
    opts.intervalCustomPool = keys.filter(() => rng() < 0.5).slice(0, 8);
    opts.intervalMelodicThenHarmonic = rng() < 0.5;
    opts.solfegeCustomKey = pick(R.solfegeCustomKey);
    opts.solfegeCustomTonality = pick(R.solfegeCustomTonality);
    opts.solfegeCustomRange = pick(R.solfegeCustomRange);
    opts.solfegeCustomOctave = pick(R.solfegeCustomOctave);
    opts.melodyKeyMode = pick(R.melodyKeyMode);
    opts.melodyOctaveMode = pick(R.melodyOctaveMode);
    opts.melodyStyle = pick(R.melodyStyle);
    opts.melodyPulse = rng() < 0.5;
    opts.rhythmTapReadMode = rng() < 0.5;
    opts.rhythmTapClick = rng() < 0.5;
    opts.modesRoot = pick(R.modesRoot);
    opts.modesRootPad = rng() < 0.5;
    opts.chordRoot = pick(R.chordRoot);
    opts.notationKeyMode = pick(["none", "G", "F", "D", "Bb", "sharps", "flats"]);
    opts.singIntervalDirection = pick(R.singIntervalDirection);
    opts.midiIntervalDirection = pick(R.midiIntervalDirection);
    opts.tabInstrument = pick(R.tabInstrument);
    if (mode === "melody") opts.melodyRange = pick(R.melodyRange);
    return opts;
  }

  function randomJunk(rng, depth = 0) {
    const r = rng();
    if (depth > 2 || r < 0.15) return null;
    if (r < 0.3) return rng.int(-1e6, 1e6) / (rng() < 0.3 ? 0 : 7);
    if (r < 0.45) return rng() < 0.5;
    if (r < 0.7) {
      const chars = "abcxyz019 -_=&#%:,/?<>\"'\\äß🎵‮\u0000";
      const pool = rng() < 0.7 ? [...chars] : chars; // ganze Zeichen, sonst auch einzelne Hälften des Emojis
      let s = "";
      for (let i = rng.int(0, 40); i > 0; i--) s += pool[rng.int(0, pool.length - 1)];
      return s;
    }
    if (r < 0.85) return Array.from({ length: rng.int(0, 10) }, () => randomJunk(rng, depth + 1));
    // Eigene Eigenschaften wie bei JSON.parse („__proto__“ wird Schlüssel, nicht Prototyp)
    const o = {};
    for (let i = rng.int(0, 6); i > 0; i--) {
      const key = ["mode", "level", "bpm", "title", "__proto__", "constructor", "intervalCustomPool", "melodyStyle"][rng.int(0, 7)];
      Object.defineProperty(o, key, { value: randomJunk(rng, depth + 1), enumerable: true, writable: true, configurable: true });
    }
    return o;
  }

  // Halbe Emojis gibt es nur in kaputter Eingabe: „u“ liest Paare als ein Zeichen und findet nur einzelne Hälften
  const isBrokenText = text => /[\uD800-\uDFFF]/u.test(text);

  /** source: der Text, aus dem der Titel stammt */
  function checkClean(clean, label, source = "") {
    const problems = [];
    if (clean === null) return problems;
    const modes = getLex("getPracticeValidModes")();
    if (!modes.includes(clean.mode)) problems.push(`${label}: ungültiger Modus ${clean.mode}`);
    const levels = getLex("getHomeworkValidLevelsForMode")(clean.mode);
    if (clean.mode === "melody") {
      if (!["do-fa", "sol-do", "full"].includes(clean.level)) problems.push(`${label}: Melodie-Umfang ${clean.level}`);
    } else if (clean.mode !== "interval-custom" && !levels.includes(clean.level)) {
      problems.push(`${label}: Stufe ${clean.level} nicht in ${JSON.stringify([...levels])}`);
    }
    if (clean.bpm !== undefined && !(Number.isInteger(clean.bpm) && clean.bpm >= 55 && clean.bpm <= 160)) problems.push(`${label}: BPM ${clean.bpm}`);
    if (clean.title !== undefined) {
      if (typeof clean.title !== "string" || clean.title.length > 32 || clean.title !== clean.title.trim()) problems.push(`${label}: Titel ${JSON.stringify(clean.title)}`);
      // Das Kürzen darf kein Emoji halbieren (einzelne Hälften aus kaputter Eingabe bleiben, wie sie sind)
      if (!isBrokenText(source) && isBrokenText(clean.title)) problems.push(`${label}: Titel enthält ein halbes Emoji ${JSON.stringify(clean.title)}`);
    }
    if (Object.prototype.hasOwnProperty.call(clean, "__proto__") || Object.prototype.hasOwnProperty.call(clean, "constructor")) problems.push(`${label}: fremder Schlüssel übernommen`);
    // Bereinigung ist idempotent (stehen am Ende mehrere einzelne Hälften, fällt je Durchgang eine weg)
    const again = plain(sb.sanitizeHomeworkPayload(clean));
    const once = plain(clean);
    if (isBrokenText(source)) [again, once].forEach(payload => { delete payload?.title; });
    try { assert.deepStrictEqual(again, once); } catch (_) { problems.push(`${label}: sanitize nicht idempotent`); }
    return problems;
  }

  // Werte, die encodeHomeworkHash als Standard weglässt und applyHomeworkConfigAndLaunch wieder einsetzt
  const OMITTED_DEFAULTS = {
    intervalCustomRoot: "random", intervalCustomScale: "ionian", intervalCustomScope: "full",
    solfegeCustomKey: "C", solfegeCustomTonality: "major", solfegeCustomRange: "full", solfegeCustomOctave: "single",
  };
  const withoutDefaults = (obj) => {
    const out = plain(obj);
    if (!out) return out;
    for (const [k, v] of Object.entries(OMITTED_DEFAULTS)) if (out[k] === v) delete out[k];
    return out;
  };

  // Startet eine Hausaufgabe und liefert die daraus entstandenen Einstellungen
  function launchSettings(state, hw) {
    state.settings = JSON.parse(JSON.stringify(state.__baseSettings));
    state.activeBpm = 90;
    state.hasManualExerciseBpm = false;
    sb.applyHomeworkConfigAndLaunch(hw);
    return JSON.parse(JSON.stringify({ settings: state.settings, bpm: state.activeBpm, manual: state.hasManualExerciseBpm }));
  }

  t.suite("homework");

  t.test("Lernpfad-Links: Rundlauf, QR und ungültige Etappen", { tier: "standard" }, () => {
    const paths = getLex("LEARNING_PATHS");
    assert.strictEqual(paths.length, 11);
    for (const path of paths) {
      for (const stage of [undefined, 1, path.stages.length]) {
        const payload = { kind: "path", path: path.id, stage, title: "Etappe 🎵 & Übung" };
        const clean = plain(sb.sanitizeHomeworkPayload(payload));
        const hash = sb.encodeHomeworkHash(payload);
        assert.deepStrictEqual(plain(sb.parseHomeworkHash(hash)), clean);
        assert.deepStrictEqual(plain(sb.parseHomeworkHash("#hw=" + encodeURIComponent(hash.slice(4)))), clean);
        const url = sb.buildHomeworkShareUrl(payload);
        assert.ok(Buffer.byteLength(url, "utf8") <= 213);
        assert.ok(sb.renderQrCodeSvg(url).startsWith("<svg"));
        assert.ok(sb.formatHomeworkSummaryChips(clean).length > 0);
      }
      assert.equal(sb.sanitizeHomeworkPayload({ kind: "path", path: path.id, stage: 0 }).stage, 1);
      assert.equal(sb.sanitizeHomeworkPayload({ kind: "path", path: path.id, stage: 999 }).stage, path.stages.length);
      for (const stage of [null, "", "2x", 1.5, Infinity, true]) {
        assert.equal(sb.sanitizeHomeworkPayload({ kind: "path", path: path.id, stage }), null);
      }
    }
    const sample = { kind: "path", path: paths[0].id, title: "a".repeat(31) + "🎵" };
    assert.equal(sb.sanitizeHomeworkPayload(sample).title, "a".repeat(31));
    assert.equal(sb.parseHomeworkHash("#hw=path=unknown&stage=1"), null);
  });

  t.test("Geteilte Links führen zu lauscher.app, auch aus den Apps und von der alten Adresse", { tier: "fast" }, () => {
    const saved = sb.window.location;
    const linkAt = (href, capacitor) => {
      const { protocol, hostname, origin, pathname } = new URL(href);
      sb.window.location = { protocol, hostname, origin: origin === "null" ? `${protocol}//${hostname}` : origin, pathname, hash: "", search: "", href };
      if (capacitor) sb.window.Capacitor = capacitor;
      try {
        return sb.buildHomeworkShareUrl({ mode: "interval-melodic", level: 2 }).split("#")[0];
      } finally {
        if (capacitor) delete sb.window.Capacitor;
      }
    };
    const native = { isNativePlatform: () => true };
    try {
      for (const href of ["https://lauscher.app/", "https://jbkstr.github.io/lauscher/", "http://localhost:8000/", "file:///lauscher-mobile.html"]) {
        assert.strictEqual(linkAt(href), "https://lauscher.app/", href);
      }
      for (const href of ["https://localhost/", "capacitor://localhost/"]) {
        assert.strictEqual(linkAt(href, native), "https://lauscher.app/", `App: ${href}`);
      }
      assert.strictEqual(linkAt("https://example.org/ueben/"), "https://example.org/ueben/", "andere Adressen teilen sich selbst");
    } finally {
      sb.window.location = saved;
    }
  });

  t.test("Lernpfad-Start: ansehen, aktivieren, Explorer-Sperre und Dialogwechsel", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const paths = getLex("LEARNING_PATHS");
    let opened;
    sb.setModalVisibility = () => {};
    sb.pushAppHistory = () => {};
    sb.clearHomeworkUrlHash = () => {};
    sb.refreshLearningPathSurfaces = () => {};
    sb.openLearningPathDetail = (id, opts) => { opened = [id, opts.focusStageIdx]; };
    sb.showUndoToast = () => {};
    sb.showAppToast = () => {};
    state.settings.explorerMode = false;
    sb.chooseLearningPath(paths[0].id);
    const hw = { kind: "path", path: paths[1].id, stage: 2 };
    sb.openHomeworkStartModal(hw);
    const save = dom.el("homeworkStartSaveMixBtn");
    const launch = dom.el("homeworkStartLaunchBtn");
    assert.ok(!save.classList.contains("hidden"));
    assert.ok(sb.applyHomeworkConfigAndLaunch(hw, { activatePath: false }));
    assert.equal(state.profile.learningPath.activeId, paths[0].id);
    assert.deepStrictEqual(opened, [paths[1].id, 1]);
    assert.ok(sb.applyHomeworkConfigAndLaunch(hw));
    assert.equal(state.profile.learningPath.activeId, paths[1].id);
    sb.openHomeworkStartModal(hw);
    assert.ok(save.classList.contains("hidden"));
    state.settings.explorerMode = true;
    const blocked = paths.find(path => !sb.isLearningPathAvailable(path));
    assert.ok(blocked);
    const blockedHw = { kind: "path", path: blocked.id };
    sb.openHomeworkStartModal(blockedHw);
    assert.ok(launch.disabled && save.classList.contains("hidden"));
    assert.equal(sb.applyHomeworkConfigAndLaunch(blockedHw), false);
    assert.equal(sb.applyHomeworkConfigAndLaunch(blockedHw, { activatePath: false }), false);
    assert.equal(state.profile.learningPath.activeId, paths[1].id);
    state.settings.explorerMode = false;
    sb.openHomeworkStartModal({ mode: "interval-melodic", level: 1 });
    assert.ok(!launch.disabled && !save.classList.contains("hidden"));
    assert.ok(!save.disabled);
    sb.syncHomeworkShareSaveButton(hw);
    assert.ok(dom.el("homeworkShareSaveBtn").classList.contains("hidden"));
    sb.syncHomeworkShareSaveButton({ mode: "interval-melodic", level: 1 });
    assert.ok(!dom.el("homeworkShareSaveBtn").classList.contains("hidden"));
  });

  t.test("Rundlauf-Matrix: jeder Modus × jede Stufe × zufällige Optionen → encode/parse verlustfrei, Start identisch", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.switchView = () => {};
    sb.setModalVisibility = () => {};
    sb.clearHomeworkUrlHash = () => {};
    state.__baseSettings = JSON.parse(JSON.stringify(state.settings));
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const rounds = ctx.iterations({ fast: 1, standard: 3, deep: 20 });
    const problems = [];
    let cases = 0;
    for (const [mode, spec] of Object.entries(registry)) {
      const levels = mode === "melody" ? ["do-fa", "sol-do", "full"] : [...spec.levels];
      for (const level of levels) {
        for (let i = 0; i < rounds; i++) {
          const raw = { mode, level, ...randomOptions(ctx.rng, mode) };
          if (mode === "melody") raw.melodyRange = level;
          const clean = sb.sanitizeHomeworkPayload(raw);
          const label = `${mode} L${level} #${i}`;
          if (!clean) { problems.push(`${label}: gültige Eingabe abgelehnt`); continue; }
          if (mode !== "interval-custom" && clean.level !== level) problems.push(`${label}: Stufe ${clean.level} statt ${level}`);
          problems.push(...checkClean(clean, label));
          const hash = sb.encodeHomeworkHash(raw);
          const parsed = sb.parseHomeworkHash(hash);
          try {
            assert.deepStrictEqual(withoutDefaults(parsed), withoutDefaults(clean));
          } catch (_) {
            problems.push(`${label}: Rundlauf verändert Daten\n    ${JSON.stringify(plain(clean))}\n  → ${JSON.stringify(plain(parsed))}`);
          }
          // Entscheidend für Schüler: Start aus dem Link = Start aus der Vorlage
          if (i === 0 && parsed) {
            try {
              assert.deepStrictEqual(launchSettings(state, parsed), launchSettings(state, clean));
            } catch (_) {
              problems.push(`${label}: Start aus dem Link weicht von der Vorlage ab`);
            }
          }
          // Kurzform #mix=mode:level[:bpm]
          if (mode !== "interval-custom") {
            const short = sb.parseHomeworkHash(`#mix=${mode}:${level}${clean.bpm ? ":" + clean.bpm : ""}`);
            if (!short || short.mode !== mode || short.level !== level || (clean.bpm && short.bpm !== clean.bpm)) problems.push(`${label}: Kurzform #mix= ${JSON.stringify(plain(short))}`);
          }
          cases++;
        }
      }
    }
    delete state.__baseSettings;
    assert.ok(cases >= 150, `zu wenige Fälle (${cases})`);
    assert.deepStrictEqual(problems.slice(0, 20), [], problems.slice(0, 20).join("\n"));
  });

  t.test("Start aus dem Link übernimmt jede Option und ersetzt eigene Voreinstellungen (danach geteilt ergibt sich derselbe Link)", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.switchView = () => {};
    sb.setModalVisibility = () => {};
    sb.clearHomeworkUrlHash = () => {};
    const rounds = ctx.iterations({ fast: 1, standard: 4, deep: 25 });
    const comparable = (hw) => {
      const out = withoutDefaults(hw);
      delete out.title;
      if (out.intervalCustomPool) out.intervalCustomPool.sort();
      return out;
    };
    const problems = [];
    let combos = 0;
    for (const [mode, spec] of Object.entries(getLex("EXERCISE_MODE_REGISTRY"))) {
      for (const level of spec.levels) {
        for (let i = 0; i < rounds; i++) {
          // Auf dem Gerät ist dieselbe Übung bereits mit anderen Optionen eingestellt
          sb.applyHomeworkConfigAndLaunch({ mode, level, ...randomOptions(ctx.rng, mode), ...(mode === "melody" ? { melodyRange: level } : {}) });
          state.hasManualExerciseBpm = false;
          const link = sb.encodeHomeworkHash({ mode, level, ...randomOptions(ctx.rng, mode), ...(mode === "melody" ? { melodyRange: level } : {}) });
          const hw = sb.parseHomeworkHash(link);
          if (hw.intervalMelodicThenHarmonic) combos++;
          assert.ok(sb.applyHomeworkConfigAndLaunch(hw));
          try {
            assert.deepStrictEqual(comparable(sb.buildHomeworkPayloadFromCurrentExercise()), comparable(hw));
          } catch (_) {
            problems.push(`${mode} L${level} #${i}: ${JSON.stringify(comparable(hw))}\n  → ${JSON.stringify(comparable(sb.buildHomeworkPayloadFromCurrentExercise()))}`);
          }
        }
      }
    }
    assert.ok(combos > 5, "„Nacheinander + zusammen“ kam im Test nicht vor");
    assert.deepStrictEqual(problems.slice(0, 10), [], problems.slice(0, 10).join("\n"));
  });

  t.test("Fuzzing: Müll-Payloads & kaputte Hashes → nie eine Exception, nur null oder gültige bereinigte Daten", { tier: "standard" }, (ctx) => {
    ctx.resetAppState();
    const n = ctx.iterations({ fast: 100, standard: 600, deep: 6000 });
    const problems = [];
    const modes = getLex("getPracticeValidModes")();
    const chars = "abcmlt=&%#:,0123456789ABCDEF-_+.~!*'()[]ä🎵";
    for (let i = 0; i < n && problems.length < 20; i++) {
      // 1. Payload-Objekte
      const junk = randomJunk(ctx.rng);
      if (junk && typeof junk === "object" && !Array.isArray(junk) && ctx.rng() < 0.6) junk.mode = modes[ctx.rng.int(0, modes.length - 1)];
      try {
        problems.push(...checkClean(sb.sanitizeHomeworkPayload(junk), `sanitize#${i}`, String(junk?.title ?? "")));
      } catch (err) {
        problems.push(`sanitize#${i}: ${err.message} für ${JSON.stringify(junk)}`);
      }
      // 2. Hash-Strings: echte Hashes verstümmelt oder Zufall
      let hash;
      const alphabet = ctx.rng() < 0.7 ? [...chars] : chars; // wie in randomJunk
      if (ctx.rng() < 0.5) {
        hash = sb.encodeHomeworkHash({ mode: modes[ctx.rng.int(0, modes.length - 1)], level: ctx.rng.int(0, 20), ...randomOptions(ctx.rng, "") });
        const cut = ctx.rng.int(0, hash.length);
        hash = hash.slice(0, cut) + (ctx.rng() < 0.5 ? alphabet[ctx.rng.int(0, alphabet.length - 1)] : "") + hash.slice(cut + ctx.rng.int(0, 3));
      } else {
        hash = (ctx.rng() < 0.5 ? "#hw=" : "#mix=");
        for (let k = ctx.rng.int(0, 80); k > 0; k--) hash += alphabet[ctx.rng.int(0, alphabet.length - 1)];
      }
      try {
        problems.push(...checkClean(sb.parseHomeworkHash(hash), `parse#${i} ${JSON.stringify(hash)}`, hash));
      } catch (err) {
        problems.push(`parse#${i}: ${err.message} für ${JSON.stringify(hash)}`);
      }
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Bereinigung: Grenzen von BPM, Pool, Titel & Optionen; fremde Schlüssel werden verworfen", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const S = (raw) => plain(sb.sanitizeHomeworkPayload(raw));
    for (const bad of [null, undefined, 0, "", "cadence", [], [{ mode: "cadence" }], { mode: "nope" }, { level: 1 }, { mode: ["cadence"] }]) {
      assert.strictEqual(sb.sanitizeHomeworkPayload(bad), null, `abgelehnt: ${JSON.stringify(bad)}`);
    }
    // BPM 55–160 nur bei Modi mit Tempo
    assert.strictEqual(S({ mode: "interval-melodic", level: 1, bpm: 55 }).bpm, 55);
    assert.strictEqual(S({ mode: "interval-melodic", level: 1, bpm: 160 }).bpm, 160);
    assert.strictEqual(S({ mode: "interval-melodic", level: 1, bpm: 54 }).bpm, undefined);
    assert.strictEqual(S({ mode: "interval-melodic", level: 1, bpm: 161 }).bpm, undefined);
    assert.strictEqual(S({ mode: "interval-melodic", level: 1, bpm: "1e2" }).bpm, undefined, "„1e2“ ist kein Tempo");
    const noBpmMode = Object.keys(getLex("EXERCISE_MODE_REGISTRY")).find(m => !getLex("doesExerciseModeSupportBpm")(m));
    assert.ok(noBpmMode, "es gibt Modi ohne Tempo");
    assert.strictEqual(S({ mode: noBpmMode, level: 1, bpm: 100 }).bpm, undefined, `${noBpmMode} hat kein Tempo`);
    // Stufe außerhalb → erste Stufe
    const spec = getLex("EXERCISE_MODE_REGISTRY")["interval-melodic"];
    assert.strictEqual(S({ mode: "interval-melodic", level: 999 }).level, spec.levels[0]);
    assert.strictEqual(S({ mode: "interval-melodic", level: "2abc" }).level, 2, "parseInt-Verhalten: führende Ziffern zählen");
    // Eigenes Intervall-Training: Pool 2–8 eindeutige, wohlgeformte Schlüssel
    const P = (pool) => S({ mode: "interval-custom", level: 1, intervalCustomPool: pool }).intervalCustomPool;
    assert.strictEqual(P(["m3"]), undefined, "1 Intervall reicht nicht");
    assert.deepStrictEqual(P(["m3", "m3", "M3"]), ["m3", "M3"], "Dubletten entfernt");
    assert.strictEqual(P(["m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6"]), undefined, "9 sind zu viele");
    assert.deepStrictEqual(P(["m3", "<b>", "M3", 5, "x"]), ["m3", "M3"], "nur wohlgeformte Schlüssel");
    // Titel: getrimmt, höchstens 32 UTF-16-Einheiten
    assert.strictEqual(S({ mode: "cadence", level: 1, title: "   " }).title, undefined);
    assert.strictEqual(S({ mode: "cadence", level: 1, title: "  Hallo  " }).title, "Hallo");
    assert.strictEqual(S({ mode: "cadence", level: 1, title: "x".repeat(40) }).title.length, 32);
    // Standardwerte werden nicht mitgeschickt (kurze Links)
    const defaults = S({ mode: "cadence", level: 1, keyMode: "fixed", timeSignature: "4/4", cadencePos: "last" });
    assert.deepStrictEqual(Object.keys(defaults).sort(), ["level", "mode"]);
    // Prototyp-Schlüssel aus JSON-Payloads
    const evil = JSON.parse('{"mode":"cadence","level":1,"__proto__":{"polluted":true},"constructor":{"x":1}}');
    const clean = sb.sanitizeHomeworkPayload(evil);
    assert.strictEqual(clean.polluted, undefined);
    assert.strictEqual({}.polluted, undefined, "kein Prototype-Pollution");
    // Optionen nur beim passenden Modus
    assert.strictEqual(S({ mode: "interval-melodic", level: 1, melodyStyle: "dictation", cadencePos: "random", chordRoot: "5" }).melodyStyle, undefined);
  });

  t.test("Regression: Emoji an der 32-Zeichen-Grenze des Titels wird nicht halbiert (kein „�“ im geteilten Link)", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    // Mix-Titel dürfen 36 Zeichen lang sein; der Hausaufgaben-Titel kürzt auf 32 UTF-16-Einheiten
    const title = "x".repeat(31) + "🎵 Rhythmus";
    const clean = sb.sanitizeHomeworkPayload({ mode: "cadence", level: 1, title });
    assert.strictEqual(clean.title, "x".repeat(31), "halbes Emoji am Ende wird entfernt");
    const parsed = sb.parseHomeworkHash(sb.encodeHomeworkHash({ mode: "cadence", level: 1, title }));
    assert.strictEqual(parsed.title, "x".repeat(31));
    assert.ok(!parsed.title.includes("�"), "kein Ersatzzeichen im Link");
    // Ganzes Emoji vor der Grenze bleibt erhalten
    const whole = sb.sanitizeHomeworkPayload({ mode: "cadence", level: 1, title: "x".repeat(30) + "🎵yyy" });
    assert.strictEqual(whole.title, "x".repeat(30) + "🎵");
    // Über einen gespeicherten Übe-Mix (Titel bis 36 Zeichen)
    const viaMix = sb.buildHomeworkPayloadFromMix({ title: "Hausaufgabe Rhythmus Woche 12 🥁🥁!", mode: "rhythm-meter", level: 1 });
    assert.ok(viaMix && !/[\uD800-\uDBFF]$/.test(viaMix.title), `Mix-Titel ${JSON.stringify(viaMix && viaMix.title)}`);
  });

  t.test("QR-Kapazität: Versionsgrenzen (V1 14 Byte … V10 213 Byte), jeder Modus passt mit allen Optionen & 32-Zeichen-Titel", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const sel = getLex("qrSelectVersionM");
    assert.strictEqual(sel(14), 1);
    assert.strictEqual(sel(15), 2);
    assert.strictEqual(sel(213), 10, "213 Byte sind das Maximum von Version 10-M");
    assert.strictEqual(sel(214), -1, "214 Byte passen in keine unterstützte Version");
    assert.strictEqual(sb.generateQrMatrix("x".repeat(214)), null);
    assert.strictEqual(sb.renderQrCodeSvg("x".repeat(214)), "", "zu lang → leer (Fenster zeigt den Kopier-Hinweis)");
    // Umlaute zählen als 2 Byte (UTF-8)
    assert.strictEqual(sel(getLex("qrUtf8Bytes")("ä".repeat(7)).length), 1);
    assert.strictEqual(sel(getLex("qrUtf8Bytes")("ä".repeat(8)).length), 2);

    const R = getLex("PRACTICE_OPTION_RULES");
    const last = (a) => a[a.length - 1];
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    let maxBytes = 0;
    let maxMode = "";
    for (const [mode, spec] of Object.entries(registry)) {
      const raw = {
        mode, level: mode === "melody" ? "full" : last(spec.levels), bpm: 159, cadencePos: "random", keyMode: "all", timeSignature: "random",
        intervalCustomRoot: last(R.intervalCustomRoot), intervalCustomScale: last(R.intervalCustomScale), intervalCustomScope: "upper",
        intervalCustomPool: ["m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6"], solfegeCustomKey: "F#", solfegeCustomTonality: "minor",
        solfegeCustomRange: "sol-do", solfegeCustomOctave: "multi", melodyRange: "full", melodyKeyMode: "random", melodyOctaveMode: "multi",
        melodyStyle: "dictation", melodyPulse: false, rhythmTapReadMode: true, rhythmTapClick: false, modesRoot: "11", modesRootPad: true,
        chordRoot: "11", notationKeyMode: "sharps-flats", singIntervalDirection: "mixed", midiIntervalDirection: "mixed", tabInstrument: "bass",
        title: "Hausaufgabe für Mittwoch, Kl. 7b",
      };
      const url = sb.buildHomeworkShareUrl(raw);
      const bytes = Buffer.byteLength(url, "utf8");
      if (bytes > maxBytes) { maxBytes = bytes; maxMode = mode; }
      const svg = sb.renderQrCodeSvg(url);
      assert.ok(svg.startsWith("<svg") && !/NaN|undefined/.test(svg), `${mode}: QR-SVG (${bytes} Byte)`);
    }
    assert.ok(maxBytes <= 213, `längster Link ${maxMode} mit ${maxBytes} Byte passt nicht in den QR-Code`);
  });

  t.test("Entdecker-Modus: Hausaufgaben-Links starten nur freigegebene Modi & Stufen (Startkarte sperrt, Start-Pfad blockt)", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    let launched = 0;
    const toasts = [];
    sb.switchView = () => { launched++; };
    sb.setModalVisibility = () => {};
    sb.pushAppHistory = () => {};
    sb.clearHomeworkUrlHash = () => {};
    sb.showAppToast = (msg, kind) => { toasts.push(kind); };
    const policy = getLex("EXPLORER_MODE_POLICY");
    const categoryOf = getLex("getCategoryForMode");
    const allowedByPolicy = (mode, level) => {
      if (mode === "melody") return policy.allowedMelodyRanges.includes(String(level));
      const max = policy.maxLevelsByMode[mode];
      if (typeof max !== "number") return false;
      if (policy.hiddenCategories.includes(categoryOf(mode))) return false;
      return Number(level) <= max || level === getLex("EXERCISE_MODE_REGISTRY")[mode].entryLevel;
    };
    const baseSettings = JSON.parse(JSON.stringify(state.settings));
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const problems = [];
    let blockedCases = 0;
    let allowedCases = 0;
    for (const [mode, spec] of Object.entries(registry)) {
      const levels = mode === "melody" ? ["do-fa", "sol-do", "full"] : [...spec.levels];
      for (const level of levels) {
        Object.assign(state.settings, JSON.parse(JSON.stringify(baseSettings)), { explorerMode: true });
        const hw = sb.sanitizeHomeworkPayload({ mode, level });
        if (!hw || String(hw.level) !== String(level)) continue; // Bereinigung hat die Stufe verworfen (eigener Test)
        const want = allowedByPolicy(mode, level);
        want ? allowedCases++ : blockedCases++;

        sb.openHomeworkStartModal(hw);
        const launchDisabled = Boolean(dom.el("homeworkStartLaunchBtn").disabled);
        const hintHidden = dom.el("homeworkStartExplorerHint").classList.contains("hidden");
        if (launchDisabled === want) problems.push(`${mode}/${level}: Start-Knopf ${launchDisabled ? "gesperrt" : "frei"}, erwartet ${want ? "frei" : "gesperrt"}`);
        if (hintHidden !== want) problems.push(`${mode}/${level}: Hinweis ${hintHidden ? "verborgen" : "sichtbar"}`);

        const before = launched;
        const toastsBefore = toasts.length;
        const ok = sb.applyHomeworkConfigAndLaunch(hw);
        if (Boolean(ok) !== want || (launched > before) !== want) problems.push(`${mode}/${level}: Start ${ok ? "ausgeführt" : "geblockt"}, erwartet ${want ? "Start" : "Block"}`);
        if (!want && toasts.length === toastsBefore) problems.push(`${mode}/${level}: kein Hinweis-Toast beim Blocken`);
      }
    }
    assert.ok(blockedCases > 0 && allowedCases > 0, `zu wenige Fälle (frei ${allowedCases}, gesperrt ${blockedCases})`);
    assert.deepStrictEqual(problems, [], "Entdecker-Modus bei Hausaufgaben:\n  " + problems.join("\n  "));

    // Ohne Entdecker-Modus bleibt alles startbar
    state.settings.explorerMode = false;
    const hidden = Object.keys(registry).find(mode => !allowedByPolicy(mode, registry[mode].levels[0]) && mode !== "melody");
    const hw = sb.sanitizeHomeworkPayload({ mode: hidden, level: registry[hidden].levels[0] });
    assert.strictEqual(Boolean(sb.applyHomeworkConfigAndLaunch(hw)), true, `${hidden} ohne Entdecker-Modus nicht startbar`);
  });

  t.test("Umfang und Hinweis: Rundlauf, Grenzen und schon verteilte Links", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const S = (raw) => plain(sb.sanitizeHomeworkPayload(raw));
    const roundTrip = (raw) => plain(sb.parseHomeworkHash(sb.encodeHomeworkHash(raw)));
    const base = { mode: "interval-melodic", level: 2 };
    const note = "Erst mitsummen, dann antworten";
    for (const extra of [{ limitType: "tasks", limitValue: 10 }, { limitType: "minutes", limitValue: 5 }, { note }, { homework: true }, { limitType: "tasks", limitValue: 10, note }]) {
      assert.deepStrictEqual(roundTrip({ ...base, ...extra }), S({ ...base, ...extra }));
      assert.ok(sb.isHomeworkAssignment(roundTrip({ ...base, ...extra })), JSON.stringify(extra));
    }
    assert.match(sb.encodeHomeworkHash({ ...base, limitType: "tasks", limitValue: 10 }), /&n=10$/);
    assert.match(sb.encodeHomeworkHash({ ...base, limitType: "minutes", limitValue: 5 }), /&min=5$/);
    // Schon verteilte Links bleiben Zeichen für Zeichen gleich und starten ohne Umfang
    assert.strictEqual(sb.encodeHomeworkHash(base), "#hw=m=interval-melodic&l=2");
    assert.deepStrictEqual(plain(sb.parseHomeworkHash("#hw=m=interval-melodic&l=2&t=Woche+3")), { ...base, title: "Woche 3" });
    assert.ok(!sb.isHomeworkAssignment(sb.parseHomeworkHash("#mix=interval-melodic:2")));
    // Unbrauchbarer Umfang fällt weg, zu großer gilt als Höchstwert, die Übung bleibt
    for (const bad of ["0", "-3", "abc", "1.5", "", "1e2"]) assert.deepStrictEqual(plain(sb.parseHomeworkHash(`#hw=m=interval-melodic&l=2&n=${bad}`)), base, bad);
    assert.strictEqual(sb.parseHomeworkHash("#hw=m=interval-melodic&l=2&n=999").limitValue, getLex("MIX_STEP_MAX_LIMIT"));
    assert.deepStrictEqual(S({ ...base, limitType: "hours", limitValue: 3 }), base);
    // Hinweis: eine Zeile, 60 Zeichen, keine umgedrehte Leserichtung, kein halbes Emoji
    assert.strictEqual(S({ ...base, note: "  Erst\n\tsummen\u202e, dann\u0000 los  " }).note, "Erst summen, dann los");
    assert.strictEqual(S({ ...base, note: "x".repeat(59) + "🎵" }).note, "x".repeat(59));
    for (const bad of [{}, ["a"], 5, null, "   ", "\u202e"]) assert.strictEqual(S({ ...base, note: bad }).note, undefined);
    // Lange Schriften überstehen auch die doppelte Kodierung mancher Messenger
    const japanese = { ...base, title: "宿".repeat(32), note: "題".repeat(60) };
    assert.strictEqual(roundTrip(japanese).note, japanese.note);
    assert.strictEqual(sb.parseHomeworkHash("#hw=" + encodeURIComponent(sb.encodeHomeworkHash(japanese).slice(4))).note, japanese.note);
    // Lernpfade tragen einen Hinweis, aber keinen Umfang
    const pathHw = roundTrip({ kind: "path", path: getLex("LEARNING_PATHS")[0].id, stage: 1, note, limitType: "tasks", limitValue: 5 });
    assert.strictEqual(pathHw.note, note);
    assert.strictEqual(pathHw.limitValue, undefined);
    // Der Umfang eines Übe-Mixes wird nicht ungefragt zur Hausaufgabe
    assert.ok(!sb.isHomeworkAssignment(sb.buildHomeworkPayloadFromMix({ title: "Mix", steps: [{ ...base, limitType: "tasks", limitValue: 5 }] })));
  });

  t.test("Umfang und Hinweis: Deutscher Satz mit 60 Zeichen passt bei jeder Übung in den QR-Code", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const note = "Übe täglich fünf Minuten: erst mitsummen, dann antworten!!!!".slice(0, 60);
    for (const [mode, spec] of Object.entries(getLex("EXERCISE_MODE_REGISTRY"))) {
      const url = sb.buildHomeworkShareUrl({ mode, level: spec.levels[spec.levels.length - 1], bpm: 120, limitType: "minutes", limitValue: 10, note });
      assert.ok(sb.renderQrCodeSvg(url).startsWith("<svg"), `${mode}: ${Buffer.byteLength(url, "utf8")} Byte`);
    }
  });

  t.test("Teilen-Fenster: Umfang und Hinweis ändern Link und Karte, fremder Text bleibt Text", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    sb.setModalVisibility = () => {};
    sb.pushAppHistory = () => {};
    sb.clearHomeworkUrlHash = () => {};
    const link = () => sb.parseHomeworkHash(dom.el("homeworkShareUrlInput").value.split("https://lauscher.app/")[1]);
    sb.openHomeworkShareModal({ mode: "interval-melodic", level: 2 });
    assert.strictEqual(link().limitValue, undefined);
    sb.setHomeworkShareLimit({ limitType: "tasks", limitValue: 10 });
    sb.updateHomeworkShareData({ note: "Erst mitsummen" });
    assert.strictEqual(link().limitValue, 10);
    assert.strictEqual(link().note, "Erst mitsummen");
    assert.match(dom.el("homeworkShareSummaryChips").innerHTML, /10 Aufgaben/);
    sb.setHomeworkShareLimit(null);
    assert.strictEqual(link().limitValue, undefined);
    assert.strictEqual(link().note, "Erst mitsummen", "der Hinweis bleibt");
    // Eine Lehrkraft teilt auch ohne Umfang eine Hausaufgabe
    state.profile.role = "teacher";
    sb.openHomeworkShareModal({ mode: "interval-melodic", level: 2 });
    assert.strictEqual(link().homework, true);
    // Empfang: Überschrift aus dem Link, Hinweis nie als HTML
    state.profile.role = "self";
    const evil = "<img src=x onerror=alert(1)>";
    sb.openHomeworkStartModal({ mode: "interval-melodic", level: 2, note: evil });
    assert.strictEqual(dom.el("homeworkStartHeading").textContent, "Deine Hausaufgabe");
    assert.strictEqual(dom.el("homeworkStartNoteText").textContent, evil);
    assert.ok(!dom.el("homeworkStartNote").classList.contains("hidden"));
    sb.openHomeworkStartModal({ mode: "interval-melodic", level: 2 });
    assert.strictEqual(dom.el("homeworkStartHeading").textContent, "Geteilte Übung");
    assert.ok(dom.el("homeworkStartNote").classList.contains("hidden"));
  });

  t.test("Start mit Umfang: läuft als Runde, zeigt den Hinweis und stellt eigene Einstellungen wieder her", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const toasts = [];
    const summaries = [];
    ["setModalVisibility", "clearHomeworkUrlHash", "switchView", "playSequence", "prepareAudioNonBlocking", "replaceAppHistory"].forEach(name => { sb[name] = () => {}; });
    sb.showAppToast = (msg) => { toasts.push(msg); };
    sb.finishRoundWithMusic = (_r, summary) => { summaries.push(summary); };
    state.settings.mode = "chord-arp-up";
    const hw = sb.parseHomeworkHash("#hw=m=interval-melodic&l=2&n=3&h=Erst+mitsummen");
    try {
      assert.strictEqual(sb.applyHomeworkConfigAndLaunch(hw), true);
      assert.ok(sb.isPracticeMixActive());
      assert.strictEqual(state.settings.mode, "interval-melodic");
      assert.strictEqual(state.settings.intervalDifficulty, 2);
      assert.strictEqual(toasts.at(-1), "Erst mitsummen");
      assert.match(sb.getPracticeMixHeaderText(), /^Hausaufgabe • 1 \/ 3$/);
      for (let i = 0; i < 3; i++) sb.notePracticeMixSolved({ type: "interval-melodic", practiceMixTask: true, hadWrongAttempt: i === 0 });
      sb.completePracticeMix();
      assert.strictEqual(summaries.length, 1);
      assert.strictEqual(summaries[0].mixTitle, "Hausaufgabe");
      assert.strictEqual(summaries[0].done, 3);
      assert.strictEqual(summaries[0].firstTry, 2);
      assert.deepStrictEqual(plain(summaries[0].homework), plain(hw), "„Noch eine Runde“ startet dieselbe Hausaufgabe");
      assert.strictEqual(state.settings.mode, "chord-arp-up");
      // Überschrift am Ende: eigener Satz ohne Titel, mit Titel dessen Name
      state.settings.language = "es";
      sb.openDailyRoundSummary(summaries[0]);
      assert.strictEqual(dom.el("dailyRoundHeading").textContent, "¡Tarea completada!");
      state.settings.language = "de";
      sb.openDailyRoundSummary({ ...summaries[0], mixTitle: "Woche 3", homework: { ...hw, title: "Woche 3" } });
      assert.strictEqual(dom.el("dailyRoundHeading").textContent, "Woche 3 geschafft!");
    } finally {
      state.practiceMix = null;
    }
  });

  t.test("Karte „Für deine Stunde“: sammelt nur in der Hausaufgabe, nennt Verwechslungen und lässt Gelerntes weg", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    ["setModalVisibility", "clearHomeworkUrlHash", "switchView", "playSequence", "prepareAudioNonBlocking", "replaceAppHistory", "showAppToast"].forEach(name => { sb[name] = () => {}; });
    const summaries = [];
    sb.finishRoundWithMusic = (_r, summary) => { summaries.push(summary); };
    const scope = "interval-melodic";
    const answer = (key, wrong = []) => {
      const ex = { type: scope, practiceMixTask: true, reviewScope: scope, reviewKey: key, hadWrongAttempt: wrong.length > 0 };
      wrong.forEach(chosen => sb.noteSessionReviewAnswer(ex, false, chosen));
      sb.noteSessionReviewAnswer(ex, true);
      sb.notePracticeMixSolved(ex);
    };
    const run = (hash, play) => {
      assert.strictEqual(sb.applyHomeworkConfigAndLaunch(sb.parseHomeworkHash(hash)), true);
      play();
      sb.completePracticeMix();
      return plain(summaries.at(-1).lessonCard);
    };
    try {
      const card = run("#hw=m=interval-melodic&l=6&n=8", () => {
        answer("M3", ["P4", "P5"]); // nur der erste Versuch zählt
        answer("P4", ["M3"]);       // andere Richtung, dasselbe Paar
        answer("M2", ["m2"]);
        answer("M2");
        answer("M2");               // sitzt wieder
        answer("P5", ["P8"]);
        answer("P5");
        answer("P5", [null]);       // Fehler ohne gewählte Antwort: das Paar steht schon da
      });
      assert.strictEqual(card.done, 8);
      assert.strictEqual(card.firstTry, 3);
      assert.deepStrictEqual(card.tricky, [{ scope, keys: ["M3", "P4"], count: 2 }, { scope, keys: ["P5", "P8"], count: 1 }]);
      const html = sb.buildLessonCardHtml(card);
      const label = key => sb.getLocalizedIntervalDef(key).label;
      assert.ok(html.includes(`<li>${label("M3")} ↔ ${label("P4")} · 2×</li>`), html);
      assert.match(html, /Auf Anhieb richtig: 3 von 8/);
      assert.match(html, /8 Aufgaben/);

      // Alles richtig: kein Abschnitt „Noch knifflig“
      assert.ok(!sb.buildLessonCardHtml(run("#hw=m=interval-melodic&l=2&n=2", () => { answer("M2"); answer("m2"); })).includes("Noch knifflig"));

      // Notenlesen: gelesene Note mit Oktave, auch nach „Überspringen“
      const staff = run("#hw=m=notation-treble&l=1&n=1", () => {
        const ex = { type: "notation-treble", level: 1, practiceMixTask: true, hadWrongAttempt: true };
        const item = sb.getNotationNoteFromStaffStep("treble", 4);
        sb.noteNotationReviewAnswer(ex, item, false);
        sb.noteNotationReviewAnswer(ex, item, true);
        sb.countPracticeMixTask(ex, { solved: true, forceStaffNotation: true });
      });
      assert.strictEqual(staff.tricky.length, 1);
      assert.ok(sb.buildLessonCardHtml(staff).includes(`<li>${sb.escapeHtml(sb.getNotationNoteFromStaffStep("treble", 4).octaveName)}</li>`));

      // Ohne Fortschrittshinweise keine kniffligen Paare, die Trefferzahl bleibt
      state.profile.showProgressHints = false;
      const quiet = run("#hw=m=interval-melodic&l=2&n=1", () => answer("M2", ["m2"]));
      assert.deepStrictEqual(quiet.tricky, []);
      assert.strictEqual(quiet.firstTry, 0);
      state.profile.showProgressHints = true;

      // Eigener Übe-Mix und abgebrochene Hausaufgabe: keine Karte
      sb.startPracticeMix({ title: "Mix", steps: [{ mode: scope, level: 2, limitType: "tasks", limitValue: 1 }] });
      answer("M2", ["m2"]);
      assert.strictEqual(state.practiceMix.lessonLog, undefined);
      sb.completePracticeMix();
      assert.strictEqual(summaries.at(-1).lessonCard, null);
      sb.applyHomeworkConfigAndLaunch(sb.parseHomeworkHash("#hw=m=interval-melodic&l=2&n=5"));
      answer("M2");
      assert.strictEqual(sb.buildPracticeMixSummary(state.practiceMix, { completed: false }).lessonCard, null);
    } finally {
      state.practiceMix = null;
    }
  });

  t.test("Karte „Für deine Stunde“: bleibt nur auf Wunsch, eine je Gerät, ohne Datum und nicht in der Sicherung", { tier: "fast" }, (ctx) => {
    const KEY = getLex("LESSON_CARD_STORAGE_KEY");
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    const toasts = [];
    sb.setModalVisibility = () => {};
    sb.showAppToast = (msg, kind) => { toasts.push([msg, kind]); };
    let undo = null;
    sb.showUndoToast = (_msg, fn) => { undo = fn; };
    const make = (title) => sb.sanitizeLessonCard({
      homework: { mode: "interval-melodic", level: 2, limitType: "tasks", limitValue: 10, title },
      done: 10, firstTry: 7, tricky: [{ scope: "interval-melodic", keys: ["M2", "m2"], count: 1 }]
    });
    const show = (lessonCard) => sb.openDailyRoundSummary({ kind: "mix", mixTitle: "Hausaufgabe", homework: lessonCard.homework, completed: true, done: 10, firstTry: 7, notes: ["Intervalle: 10 Aufgaben"], lessonCard });
    const hidden = id => dom.el(id).classList.contains("hidden");
    const title = () => sb.loadLessonCard()?.homework.title;
    try {
      sb.clearLessonCard();
      const evil = "<img src=x onerror=1>";
      show(make(evil));
      assert.strictEqual(sb.localStorage.getItem(KEY), null, "ohne Tipp wird nichts gespeichert");
      assert.ok(!hidden("lessonSummary") && hidden("dailyRoundSummaryFirstTry") && hidden("dailyRoundSummaryNotes") && hidden("homeLessonRow"));
      assert.ok(!dom.el("lessonSummaryCard").innerHTML.includes("<img"));
      sb.toggleLessonCardSaved();
      assert.strictEqual(title(), evil);
      assert.strictEqual(dom.el("lessonSaveBtn").getAttribute("aria-pressed"), "true");
      assert.ok(!hidden("homeLessonRow"));
      assert.deepStrictEqual(Object.keys(JSON.parse(sb.localStorage.getItem(KEY))).sort(), ["done", "firstTry", "homework", "tricky"], "weder Datum noch Übezeit");
      assert.ok(!JSON.stringify(state.profile).includes("onerror"), "nicht im Profil und damit nicht in der Sicherung");

      // Die nächste Karte ersetzt sie, beides lässt sich zurücknehmen
      show(make("B"));
      sb.toggleLessonCardSaved();
      assert.strictEqual(title(), "B");
      sb.toggleLessonCardSaved();
      assert.strictEqual(title(), evil);
      sb.toggleLessonCardSaved();
      undo();
      assert.strictEqual(title(), evil);
      assert.strictEqual(dom.el("lessonSaveBtn").getAttribute("aria-pressed"), "false");

      // Löschen mit „Rückgängig“, Reset endgültig
      sb.deleteLessonCard();
      assert.strictEqual(sb.loadLessonCard(), null);
      assert.ok(hidden("homeLessonRow"));
      undo();
      assert.strictEqual(title(), evil);
      sb.clearLessonCard();
      assert.strictEqual(sb.localStorage.getItem(KEY), null);

      // Tagesrunde und eigener Mix: gewohnter Rückblick
      sb.openDailyRoundSummary({ completed: true, done: 6, firstTry: 5, notes: [] });
      assert.ok(hidden("lessonSummary") && !hidden("dailyRoundSummaryFirstTry") && !hidden("dailyRoundSummaryHeadline"));

      // Unlesbares fällt weg
      const ok = plain(make("ok"));
      for (const bad of ["{", "null", "[]", "5", JSON.stringify({ ...ok, homework: null }), JSON.stringify({ ...ok, firstTry: 11 }), JSON.stringify({ ...ok, done: "10" }),
        JSON.stringify({ ...ok, homework: { mode: "interval-melodic", level: 2 } })]) {
        sb.localStorage.setItem(KEY, bad);
        assert.strictEqual(sb.loadLessonCard(), null, bad);
      }
      sb.localStorage.setItem(KEY, JSON.stringify({ ...ok, tricky: [null, { scope: "__proto__", keys: ["x"], count: 1 }, { scope: "a", keys: ["b", "c", "d"], count: 1 }] }));
      assert.ok(!sb.buildLessonCardHtml(sb.loadLessonCard()).includes("Noch knifflig"));
    } finally {
      sb.clearLessonCard();
    }
  });

  t.test("Erster Start mit Hausaufgabe: Aufgabe gleich nach der Sprache, der Rest der Einführung beim nächsten Start", { tier: "fast" }, (ctx) => {
    const wizard = getLex("_welcomeOnboardingState"); // const-Objekt: Felder von Hand zurücksetzen
    const saved = { ...wizard };
    const state = ctx.resetAppState();
    const dom = ctx.dom();
    ctx.useFakeTimers();
    ["prepareAudioNonBlocking", "prepareWelcomeMusic", "saveVisualPrefs", "setLanguagePreference", "showAppToast"].forEach(name => { sb[name] = () => {}; });
    const launched = [];
    sb.applyHomeworkConfigAndLaunch = (hw) => { launched.push(hw); return true; };
    const steps = () => Array.from(sb.getActiveWelcomeWizardSteps());
    const hw = sb.sanitizeHomeworkPayload({ mode: "interval-melodic", level: 2, limitType: "tasks", limitValue: 10 });
    state.settings.onboardingDone = false;
    state.profile.hasPracticed = false;
    try {
      sb.clearPendingHomework();
      sb.openFirstRunOnboarding();
      const own = steps();
      assert.ok(!own.includes("welcomeStepHomework"));

      sb.keepHomeworkForLater(hw);
      sb.openFirstRunOnboarding();
      assert.strictEqual(wizard.currentStep, 0, "die Sprache kommt zuerst");
      assert.deepStrictEqual(steps(), [own[0], "welcomeStepHomework", ...own.slice(1)]);

      // „Erst einrichten“: gewohnte Schritte, die Aufgabe wartet
      sb.goToWelcomeStep(1, { immediate: true });
      assert.ok(dom.el("welcomeProgressHeader").classList.contains("hidden"));
      sb.postponeWelcomeHomework();
      assert.deepStrictEqual(steps(), own);
      assert.strictEqual(wizard.currentStep, 1);
      assert.ok(!dom.el("welcomeProgressHeader").classList.contains("hidden"));
      assert.deepStrictEqual(plain(sb.getPendingHomework()), plain(hw));

      // „Loslegen“: startet sofort, das Einrichten steht noch aus
      sb.offerHomeworkInWelcome(hw);
      assert.strictEqual(steps()[wizard.currentStep], "welcomeStepHomework");
      sb.launchWelcomeHomework();
      sb.launchWelcomeHomework();
      assert.strictEqual(launched.length, 1, "Doppeltipp startet nur einmal");
      assert.strictEqual(sb.getPendingHomework(), null);
      assert.ok(dom.el("welcomeOnboarding").classList.contains("hidden"));
      assert.strictEqual(state.settings.onboardingDone, false);

      // Nächster Start: ohne Sprachwahl weiter
      state.profile.hasPracticed = true;
      sb.openFirstRunOnboarding();
      assert.strictEqual(wizard.currentStep, 1);
      assert.deepStrictEqual(steps(), own);

      // Im Entdecker-Modus gesperrt: erst nach dem Einrichten als Karte
      state.settings.explorerMode = true;
      const blocked = Object.keys(getLex("EXERCISE_MODE_REGISTRY")).map(mode => sb.sanitizeHomeworkPayload({ mode, level: getLex("EXERCISE_MODE_REGISTRY")[mode].levels[0] }))
        .find(entry => entry && !sb.isHomeworkAllowedInExplorer(entry));
      sb.keepHomeworkForLater(blocked);
      sb.openFirstRunOnboarding();
      assert.deepStrictEqual(steps(), own);
      assert.ok(sb.getPendingHomework());
    } finally {
      sb.clearPendingHomework();
      sb.clearWelcomeOnboardingTimers();
      Object.assign(wizard, saved);
    }
  });
};
