// Architektur-Paritäten (statisch, Tier „fast“): Listen, die an mehreren Stellen gepflegt werden müssen
// (AGENTS.md „Barrierefreiheit“ und „Neue Klang-/Mikrofon-Sitzungen“), plus Testabdeckung des Suite-Katalogs.
//  • Modals: index.html ↔ MODAL_BACKDROP_IDS ↔ setModalVisibility ↔ getOpenModalName
//  • Pillen-Fenster: index.html (.module-inline-popover) ↔ closeTransientPopovers ↔ hasOpenTransientPopover (Android-„Zurück“)
//  • Klang-Sitzungen: jede stop…Session/…Capture/…Playback-Funktion ist von stopAllAudioSessionsForBackground erreichbar
//  • typeof-Wachen in diesen Knotenfunktionen zeigen auf existierende Funktionen (Umbenennung fiele sonst still durch)
//  • Weiches Scrollen läuft über getScrollBehavior() und achtet damit auf „Bewegung reduzieren“
//  • Jede App-Datei aus index.html gehört zu mindestens einer Test-Suite (Grundlage für scripts/test-scope.py)
//  • Globale App-Skripte starten mit "use strict" (erste 25 Z.), CSP/kein ESM/kein CDN, Regel-Globs & STATUS.md ≤ 80 Z.
"use strict";

// Stopp-Funktionen, die bewusst NICHT im Hintergrund-Stopp hängen (mit Begründung)
const BACKGROUND_STOP_ALLOWLIST = new Map([
  ["stopWaveAnimation", "reine Canvas-Animation im Wissen; der Wellen-Ton läuft über audioEngine und endet mit stopPlayback()"],
  ["stopWarmupSirenAnimation", "reine Animation; Einsingen pausiert über pauseWarmupSession"],
  ["stopWarmupBreathPhaseTimer", "Atem-Anzeige; Einsingen pausiert über pauseWarmupSession"],
  ["stopBreakReminderTicker", "Pausen-Erinnerung ohne Klang"],
  ["stopPracticeMixTicker", "Minuten-Zähler eines Übe-Mixes ohne Klang"],
  ["stopActiveLearningPath", "setzt nur den gewählten Lernpfad zurück (kein Klang)"],
  ["stopDeviceSyncScan", "QR-Code scannen ohne Klang; js/qr-scanner.js schaltet die Kamera im Hintergrund selbst aus"],
  ["stopQrScan", "Kamera ohne Klang; endQrScan läuft im Hintergrund über visibilitychange"],
]);

// Einträge in Popover-Listen ohne Element in index.html (mit Begründung)
const DEAD_POPOVER_ID_ALLOWLIST = new Map([]);

// Tagesrechnung per „/ 86400000“ (AGENTS.md: Tageswerte nach lokaler Zeit) – erlaubt nur hier (mit Begründung)
const UTC_DAY_ALLOWLIST = new Map([
  ["js/catalogs.js getLocalCalendarDayIndex", "rechnet Date.UTC(lokales Jahr, Monat, Tag) – das ist der lokale Kalendertag"],
  ["js/reminders.js *", "rechnet Date.UTC aus einem lokalen Datumsschlüssel (JJJJ-MM-TT) – Tagesabstand ohne Sommerzeit-Sprung"],
  ["js/review-memory.js getReviewWeightDay", "Schwächen-Gewichte zählen bewusst UTC-Tage; geschrieben & gelesen nur mit dieser Zählung (Halbwertszeit, kein Kalenderbezug)"],
  ["js/profile-schema.js sanitizeDecayingScopeMap", "Gegenstück zu getReviewWeightDay (dieselbe UTC-Zählung beim Aufräumen abgeklungener Gewichte)"],
]);

// Generierte/externe Dateien, die keine eigene Suite brauchen (ihre Quellen sind abgedeckt)
const COVERAGE_EXEMPT = [/^samples\//];

// Alle Übungsmodi in EXERCISE_MODE_REGISTRY sind inzwischen per registerExerciseMode() registriert.
// Diese Menge bleibt dauerhaft leer; neue Modi dürfen nicht hier eingetragen werden.
const LEGACY_UNREGISTERED_MODES = new Set([]);

// Bewusst erlaubte direkte ensureAudioReady()-Aufrufe ohne ensureAudioReadyFor() (z. B. globale Regler
// ohne Ansicht/Aufgabe oder eigene interne Token-Wachen). Neue Abspiel-Handler nutzen ensureAudioReadyFor().
const RAW_ENSURE_AUDIO_ALLOWLIST = new Map([
  ["app.js", "Master-Lautstärke, Mute und Mixer-Slider/Presets wirken global unabhängig von Ansicht und Aufgabe"],
  ["js/playback.js", "Definiert ensureAudioReady(), ensureAudioReadyFor() sowie prepareAudioNonBlocking() und eigene Token-Helfer"],
  ["js/tap-latency.js", "Eigene Token-Wache beim Einmessen (_tapLatencyCalib)"],
  ["js/pitch-capture.js", "Eigener startGen-Abbruchwächter beim Mikrofonstart"],
  ["js/warmup.js", "Eigene Warmup-Sitzungs-Wachen (_warmup.sessionGen)"],
  ["js/metronome.js", "Eigene Metronom-Start-Wache"],
  ["js/rhythm-wheel.js", "Eigene Rhythmusrad-Token-Wache"],
  ["js/tutorial.js", "Eigene Tutorial-Token-Wache"],
  ["js/musical-encore.js", "Eigene Zugaben-Sitzungs-Wache"],
  ["js/exercise-notation.js", "Eigene Noten-Demo-Token-Wache"],
]);

module.exports = (t) => {
  const { assert, sb, fs, path, ROOT, getLex } = t;
  const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
  const html = read("index.html");

  // Rumpf einer Top-Level-Funktion (von „function name(“ bis zur schließenden Klammer in Spalte 0)
  function functionBody(src, name) {
    const start = src.search(new RegExp(`^(?:async\\s+)?function\\s+${name}\\s*\\(`, "m"));
    if (start < 0) return null;
    const end = src.indexOf("\n}", start);
    return src.slice(start, end > start ? end + 2 : undefined);
  }
  const ids = (text) => [...text.matchAll(/"([A-Za-z][\w-]*)"/g)].map(m => m[1]);
  const sorted = (arr) => [...new Set(arr)].sort();

  t.suite("guards-architecture");

  t.test("Modals: index.html, MODAL_BACKDROP_IDS, setModalVisibility & getOpenModalName decken sich", { tier: "fast", isolate: false }, () => {
    const nav = read("js/navigation.js");
    const htmlBackdrops = sorted([...html.matchAll(/<div id="([\w-]+)" class="modal-backdrop\b/g)].map(m => m[1]));
    const map = getLex("MODAL_BACKDROP_IDS");
    const mapIds = sorted(Object.values(map));
    assert.deepStrictEqual(mapIds, htmlBackdrops, "MODAL_BACKDROP_IDS ≠ .modal-backdrop-Elemente in index.html (Fokus/inert/Escape fehlen sonst)");

    const setBody = functionBody(nav, "setModalVisibility");
    const toggled = sorted([...setBody.matchAll(/getElementById\("([\w-]+)"\)/g)].map(m => m[1]));
    assert.deepStrictEqual(toggled, htmlBackdrops, "setModalVisibility schaltet nicht genau alle Modals um");
    for (const [name, id] of Object.entries(map)) {
      if (id === "breakReminderBackdrop") continue; // eigene Logik weiter unten in setModalVisibility
      assert.ok(setBody.includes(`getElementById("${id}")?.classList.toggle("modal-hidden", modalName !== "${name}")`),
        `setModalVisibility: ${id} muss mit Name „${name}“ umgeschaltet werden`);
    }

    const openBody = functionBody(nav, "getOpenModalName");
    const reported = [...openBody.matchAll(/getElementById\("([\w-]+)"\)[\s\S]*?return "([\w-]+)"/g)].map(m => [m[1], m[2]]);
    const reportedIds = sorted(reported.map(r => r[0]));
    assert.deepStrictEqual(reportedIds, htmlBackdrops, "getOpenModalName erkennt nicht alle Modals (Android-„Zurück“/Verlauf)");
    for (const [id, name] of reported) assert.strictEqual(map[name], id, `getOpenModalName meldet „${name}“ für ${id}, MODAL_BACKDROP_IDS sagt ${map[name]}`);
  });

  t.test("Pillen-Fenster: index.html, closeTransientPopovers & hasOpenTransientPopover decken sich", { tier: "fast", isolate: false }, () => {
    const nav = read("js/navigation.js");
    const htmlPopovers = sorted([...html.matchAll(/<div[^>]*\bid="([\w-]+)"[^>]*class="[^"]*\bmodule-inline-popover\b|<div[^>]*class="[^"]*\bmodule-inline-popover\b[^"]*"[^>]*\bid="([\w-]+)"/g)].map(m => m[1] || m[2]));
    assert.ok(htmlPopovers.length >= 10, `Pillen-Fenster in index.html nicht gefunden (${htmlPopovers.length})`);
    // Eine Liste für Schließen, Android-„Zurück“, Escape & aria-expanded: PILL_POPOVER_PAIRS (js/navigation.js)
    const pairs = getLex("PILL_POPOVER_PAIRS").map(p => [...p]);
    const pairPopIds = sorted(pairs.map(p => p[0]));
    const pairBtnIds = pairs.map(p => p[1]);
    const closeBody = functionBody(nav, "closeTransientPopovers");
    const hasBody = functionBody(nav, "hasOpenTransientPopover");
    assert.ok(/PILL_POPOVER_PAIRS\.forEach/.test(closeBody), "closeTransientPopovers nutzt PILL_POPOVER_PAIRS nicht");
    assert.ok(/PILL_POPOVER_PAIRS\.some/.test(hasBody), "hasOpenTransientPopover nutzt PILL_POPOVER_PAIRS nicht");

    // singAlongHint schließt closeSingAlongHint() (eigene Logik, auch die automatische Einführung)
    const missing = htmlPopovers.filter(id => !pairPopIds.includes(id));
    assert.deepStrictEqual(missing, [], "PILL_POPOVER_PAIRS kennt diese Pillen-Fenster nicht (Schließen, Android-„Zurück“, Escape)");
    assert.ok(/closeSingAlongHint\(\)/.test(closeBody), "closeTransientPopovers ruft closeSingAlongHint() nicht auf");
    // Jede Pille zeigt statisch auf ihr Fenster (aria-controls); das Ziel-Badge ist nur zeitweise ein Knopf (JS setzt es)
    for (const [popId, btnId] of pairs) {
      if (btnId === "targetBarBadge") continue;
      const tag = (html.match(new RegExp(`<button[^>]*\\bid="${btnId}"[^>]*>`)) || [""])[0];
      assert.ok(tag.includes(`aria-controls="${popId}"`), `#${btnId}: aria-controls="${popId}" fehlt in index.html`);
      assert.ok(/aria-expanded="false"/.test(tag), `#${btnId}: aria-expanded="false" fehlt in index.html`);
    }
    const deadIds = sorted([...pairPopIds, ...pairBtnIds].filter(id => !html.includes(`id="${id}"`)));
    assert.deepStrictEqual(deadIds, sorted([...DEAD_POPOVER_ID_ALLOWLIST.keys()]), "Popover-Listen nennen IDs, die es in index.html nicht (mehr) gibt – bzw. DEAD_POPOVER_ID_ALLOWLIST ist veraltet");
    // Offene Dropdown-Zustände: jeder in hasOpenTransientPopover abgefragte Zustand wird auch geschlossen
    const stateChecks = { _openMixMenuId: "closeProfileMixMenu", "_tuner.openDropdown": "closeTunerDropdowns", _capoOpenDropdown: "closeCapoDropdowns", _openProfileDropdownKey: "_openProfileDropdownKey = null" };
    for (const [stateName, closer] of Object.entries(stateChecks)) {
      if (!hasBody.includes(stateName)) continue;
      assert.ok(closeBody.includes(closer), `hasOpenTransientPopover prüft ${stateName}, closeTransientPopovers nutzt aber nicht ${closer}`);
    }
  });

  t.test("Klang-Sitzungen: jede Stopp-Funktion ist vom Hintergrund-Stopp erreichbar", { tier: "fast", isolate: false }, () => {
    const files = ["app.js", "audio.js"].concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`));
    const bodies = new Map();
    for (const rel of files) {
      const src = read(rel);
      for (const m of src.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm)) {
        const end = src.indexOf("\n}", m.index);
        bodies.set(m[1], src.slice(m.index, end > m.index ? end : undefined));
      }
    }
    assert.ok(bodies.has("stopAllAudioSessionsForBackground"), "stopAllAudioSessionsForBackground fehlt");
    assert.ok(bodies.has("stopRegisteredAudioSessions"), "stopRegisteredAudioSessions fehlt (js/session-registry.js)");
    assert.ok(
      /\bstopRegisteredAudioSessions\s*\(/.test(bodies.get("stopAllAudioSessionsForBackground")),
      "stopAllAudioSessionsForBackground delegiert nicht an stopRegisteredAudioSessions()"
    );
    assert.ok(
      /\bhasActiveRegisteredSession\s*\(/.test(bodies.get("canApplyPwaUpdateNow") || ""),
      "canApplyPwaUpdateNow nutzt hasActiveRegisteredSession() nicht"
    );
    const registeredSessions = getLex("getRegisteredAudioSessions")();
    assert.ok(registeredSessions.length >= 20, `zu wenige registrierte Klang-Sitzungen (${registeredSessions.length})`);
    // Erreichbar = direkt im Hintergrund-Stopp aufgerufen, über registerAudioSession() eingetragen oder von einer
    // dort aufgerufenen Stopp-Funktion erreichbar (z. B. stopTunerSession → stopPitchCapture). Nur Stopp-artige
    // Funktionen werden weiterverfolgt, sonst würde über allgemeine Helfer (renderUI …) fast alles „erreichbar“.
    const STOPPER = /^(?:stop|pause)[A-Z]\w*$|^cancel\w*Timers$/;
    const directCalls = new Set([...bodies.get("stopAllAudioSessionsForBackground").matchAll(/\b([A-Za-z_$][\w$]*)\s*\(/g)].map(m => m[1]));
    for (const entry of registeredSessions) {
      assert.strictEqual(typeof entry.stop, "function", `registrierte Sitzung „${entry.id}“ hat keine stop-Funktion`);
      if (entry.stop.name && bodies.has(entry.stop.name)) directCalls.add(entry.stop.name);
      const stopSrc = Function.prototype.toString.call(entry.stop);
      for (const m of stopSrc.matchAll(/\b([A-Za-z_$][\w$]*)\s*\(/g)) directCalls.add(m[1]);
    }
    const reachable = new Set();
    const queue = [...directCalls].filter(n => bodies.has(n));
    while (queue.length) {
      const name = queue.shift();
      if (reachable.has(name)) continue;
      reachable.add(name);
      const body = bodies.get(name) || "";
      for (const m of body.matchAll(/\b([A-Za-z_$][\w$]*)\s*\(/g)) {
        if (bodies.has(m[1]) && STOPPER.test(m[1]) && !reachable.has(m[1])) queue.push(m[1]);
      }
    }
    const missing = [];
    const usedAllow = new Set();
    for (const name of bodies.keys()) {
      if (!STOPPER.test(name) || name === "stopAllAudioSessionsForBackground") continue;
      if (reachable.has(name)) continue;
      if (BACKGROUND_STOP_ALLOWLIST.has(name)) { usedAllow.add(name); continue; }
      missing.push(name);
    }
    assert.deepStrictEqual(missing, [], "Nicht in stopAllAudioSessionsForBackground (js/navigation.js) eingetragen – oder mit Begründung in BACKGROUND_STOP_ALLOWLIST");
    const stale = [...BACKGROUND_STOP_ALLOWLIST.keys()].filter(n => !usedAllow.has(n));
    assert.deepStrictEqual(stale, [], "Veraltete Einträge in BACKGROUND_STOP_ALLOWLIST (Funktion umbenannt, entfernt oder inzwischen erreichbar)");
  });

  t.test("typeof-Wachen in Knotenfunktionen zeigen auf existierende Funktionen", { tier: "fast", isolate: false }, () => {
    // Diese Funktionen rufen Module „falls vorhanden“ auf – nach einer Umbenennung liefe der Aufruf sonst still ins Leere
    const hubs = [
      ["js/navigation.js", "stopAllAudioSessionsForBackground"],
      ["js/navigation.js", "closeTransientPopovers"],
      ["js/navigation.js", "setModalVisibility"],
      ["js/navigation.js", "switchView"],
      ["app.js", "canApplyPwaUpdateNow"],
    ];
    const problems = [];
    let checked = 0;
    for (const [rel, name] of hubs) {
      const body = functionBody(read(rel), name);
      assert.ok(body, `${rel}: ${name} nicht gefunden`);
      for (const m of body.matchAll(/typeof\s+([A-Za-z_$][\w$]*)\s*===\s*"function"/g)) {
        checked++;
        let kind;
        try { kind = getLex(`typeof ${m[1]}`); } catch (_) { kind = "error"; }
        if (kind !== "function") problems.push(`${rel} ${name}: typeof ${m[1]} ist „${kind}“`);
      }
    }
    assert.ok(checked > 30, `zu wenige typeof-Wachen gefunden (${checked})`);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Testabdeckung: jede App-Datei aus index.html gehört zu einer Suite, Suite-Dateien existieren", { tier: "fast", isolate: false }, () => {
    const { SUITES } = require("./lib/suites.js");
    const toRe = (g) => new RegExp("^" + g.split("*").map(x => x.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[^/]*") + "$");
    const globs = Object.values(SUITES).flatMap(s => s.files || []);
    const appFiles = [...new Set([...html.matchAll(/(?:src|data-lazy-src)="([^"]+\.js)"/g)].map(m => m[1]))]
      .concat(require("./lib/css.js").stylesheetPaths(ROOT), ["index.html", "sw.js", "manifest.webmanifest"]);
    const uncovered = appFiles.filter(f => !COVERAGE_EXEMPT.some(re => re.test(f)) && !globs.some(g => toRe(g).test(f)));
    assert.deepStrictEqual(uncovered, [], "App-Dateien ohne Suite – in scripts/tests/lib/suites.js bei der passenden Suite unter files eintragen");
    const deadGlobs = [];
    for (const [name, s] of Object.entries(SUITES)) {
      for (const g of s.files || []) {
        if (g.includes("*")) {
          const dir = path.join(ROOT, path.dirname(g));
          const re = toRe(path.basename(g));
          if (!fs.existsSync(dir) || !fs.readdirSync(dir).some(f => re.test(f))) deadGlobs.push(`${name}: ${g}`);
        } else if (!fs.existsSync(path.join(ROOT, g))) {
          deadGlobs.push(`${name}: ${g}`);
        }
      }
    }
    assert.deepStrictEqual(deadGlobs, [], "Suite-Katalog nennt Dateien, die es nicht gibt");
  });

  t.test("Weiches Scrollen: nur über getScrollBehavior(), damit „Bewegung reduzieren“ gilt", { tier: "fast", isolate: false }, () => {
    const files = ["app.js", ...fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`)];
    const bad = [];
    for (const rel of files) {
      read(rel).split("\n").forEach((line, i) => {
        if (/^\s*(?:\/\/|\*)/.test(line)) return;
        if (/behavior\s*[:=].*["']smooth["']/.test(line)) bad.push(`${rel}:${i + 1}`);
      });
    }
    assert.deepStrictEqual(bad, [], `behavior: getScrollBehavior() (js/navigation.js) statt "smooth" nutzen:\n${bad.join("\n")}`);
  });

  t.test("Tageswerte: keine neue UTC-Tagesrechnung (Math.floor(ms / 86400000)) außerhalb der Allowlist", { tier: "fast", isolate: false }, () => {
    const files = ["app.js", "audio.js", ...fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`)];
    const found = [];
    for (const rel of files) {
      const lines = read(rel).split("\n");
      let fn = "*";
      lines.forEach((line, i) => {
        const def = /^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/.exec(line);
        if (def) fn = def[1];
        else if (/^\S/.test(line) && !/^[}\])]/.test(line)) fn = "*";
        if (/^\s*(?:\/\/|\*)/.test(line) || !/\/\s*86400000\b/.test(line)) return;
        const key = UTC_DAY_ALLOWLIST.has(`${rel} ${fn}`) ? `${rel} ${fn}` : (UTC_DAY_ALLOWLIST.has(`${rel} *`) ? `${rel} *` : null);
        found.push({ where: `${rel}:${i + 1} (${fn})`, allowed: key });
      });
    }
    const bad = found.filter(f => !f.allowed).map(f => f.where);
    assert.deepStrictEqual(bad, [], `UTC-Tage statt lokaler Tage (getLevelStatsDay / getLocalCalendarDayIndex nutzen):\n${bad.join("\n")}`);
    const used = new Set(found.map(f => f.allowed));
    const stale = [...UTC_DAY_ALLOWLIST.keys()].filter(k => !used.has(k));
    assert.deepStrictEqual(stale, [], `veraltete Allowlist-Einträge: ${stale.join(", ")}`);
  });

  t.test("Neue Übungsmodi: registrieren generate, play & tutorialGroup per registerExerciseMode()", { tier: "fast", isolate: false }, () => {
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const handlers = getLex("EXERCISE_MODE_HANDLERS");
    const requiredHooks = ["generate", "play", "tutorialGroup"];
    const missing = [];
    const staleLegacy = [];
    for (const mode of Object.keys(registry)) {
      const h = handlers[mode];
      const hasAll = Boolean(h) && requiredHooks.every((hook) => h[hook] !== undefined);
      if (LEGACY_UNREGISTERED_MODES.has(mode)) {
        if (hasAll) staleLegacy.push(mode);
      } else if (!hasAll) {
        const missingHooks = requiredHooks.filter((hook) => !h || h[hook] === undefined);
        missing.push(`${mode} (fehlt: ${missingHooks.join(", ")})`);
      }
    }
    for (const mode of LEGACY_UNREGISTERED_MODES) {
      if (!Object.prototype.hasOwnProperty.call(registry, mode)) staleLegacy.push(`${mode} (entfernt)`);
    }
    assert.deepStrictEqual(
      missing,
      [],
      `Neue Übungsmodi müssen per registerExerciseMode() registriert werden (js/catalogs.js):\n${missing.join("\n")}`
    );
    assert.strictEqual(LEGACY_UNREGISTERED_MODES.size, 0, "LEGACY_UNREGISTERED_MODES muss dauerhaft leer bleiben");
    assert.deepStrictEqual(
      staleLegacy,
      [],
      `veraltete Einträge in LEGACY_UNREGISTERED_MODES (bereits entkoppelt/entfernt): ${staleLegacy.join(", ")}`
    );
  });

  t.test("Mode-Hooks: keine toten/unbekannten Hooks, vollständige Header-/Key-Abdeckung & entkoppelte Kern-Dispatcher", { tier: "fast", isolate: false }, () => {
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const handlers = getLex("EXERCISE_MODE_HANDLERS");
    const hookNames = [...getLex("EXERCISE_MODE_HOOK_NAMES")];
    const aliases = getLex("EXERCISE_TYPE_MODE_ALIASES");
    const chordRootModes = [...getLex("CHORD_ROOT_MODES")];
    const allowedSet = new Set(hookNames);

    // 1) Jeder registrierte Hook steht in EXERCISE_MODE_HOOK_NAMES; jeder erlaubte Hook wird mindestens einmal registriert & gelesen
    const unknownHooks = [];
    const usedHooks = new Set();
    for (const [mode, entry] of Object.entries(handlers)) {
      for (const hook of Object.keys(entry)) {
        if (!allowedSet.has(hook)) unknownHooks.push(`${mode}.${hook}`);
        usedHooks.add(hook);
      }
    }
    assert.deepStrictEqual(unknownHooks, [], `Unbekannte Hooks in EXERCISE_MODE_HANDLERS: ${unknownHooks.join(", ")}`);
    const unregHooks = hookNames.filter(h => !usedHooks.has(h));
    assert.deepStrictEqual(unregHooks, [], `Unbenutzte Hook-Namen in EXERCISE_MODE_HOOK_NAMES: ${unregHooks.join(", ")}`);

    const allSrc = ["app.js", ...fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`)]
      .map(read).join("\n");
    const unreadHooks = hookNames.filter(h =>
      !allSrc.includes(`"${h}"`)
      && !new RegExp(`\\.${h}\\b`).test(allSrc)
    );
    assert.deepStrictEqual(unreadHooks, [], `Hook-Namen ohne Lesezugriff im Code: ${unreadHooks.join(", ")}`);

    // 2) Alle Alias-Ziele existieren in Registry & Handlern
    for (const [alias, target] of Object.entries(aliases)) {
      assert.ok(Object.prototype.hasOwnProperty.call(registry, target), `EXERCISE_TYPE_MODE_ALIASES["${alias}"] zeigt auf unbekannten Modus "${target}"`);
      assert.ok(Boolean(handlers[target]), `EXERCISE_TYPE_MODE_ALIASES["${alias}"] Ziel "${target}" hat keine Handler`);
    }

    // 3) Jeder Modus synchronisiert seinen Header (über syncHeader oder eigenen render-Hook); Akkord-Grundton-Modi nutzen resolveKey
    const missingHeader = Object.keys(registry).filter(mode => !handlers[mode]?.syncHeader && !handlers[mode]?.render);
    assert.deepStrictEqual(missingHeader, [], `Modi ohne syncHeader- oder render-Hook: ${missingHeader.join(", ")}`);
    const missingChordKey = chordRootModes.filter(mode => typeof handlers[mode]?.resolveKey !== "function");
    assert.deepStrictEqual(missingChordKey, [], `CHORD_ROOT_MODES ohne resolveKey-Hook: ${missingChordKey.join(", ")}`);

    // 4) Die entkoppelten Kern-Dispatcher bleiben schlank und delegieren an die Registry-Hooks
    const refreshBody = functionBody(read("js/generators.js"), "refreshExerciseLocalization");
    assert.ok(refreshBody && refreshBody.includes('getExerciseModeHandler(ex.type, "refreshLabels")'), "refreshExerciseLocalization nutzt refreshLabels nicht");
    assert.ok(!/if\s*\(\s*ex\.type\s*===/.test(refreshBody), "refreshExerciseLocalization enthält wieder hartcodierte ex.type-Ketten");

    const syncHeaderBody = functionBody(read("js/exercises.js"), "syncExerciseModuleTitlesAndPrompts");
    assert.ok(syncHeaderBody && syncHeaderBody.includes('getExerciseModeHandler(ex.type, "syncHeader")'), "syncExerciseModuleTitlesAndPrompts nutzt syncHeader nicht");
    assert.ok(!/if\s*\(\s*ex\.type\s*===/.test(syncHeaderBody), "syncExerciseModuleTitlesAndPrompts enthält wieder hartcodierte ex.type-Ketten");

    const tutorialMetaBody = functionBody(read("js/tutorial.js"), "getTutorialMeta");
    assert.ok(tutorialMetaBody && tutorialMetaBody.includes("findRegisteredTutorialMeta"), "getTutorialMeta nutzt findRegisteredTutorialMeta nicht");
    assert.ok(!/\bswitch\s*\(/.test(tutorialMetaBody), "getTutorialMeta enthält wieder eine switch-Weiche");
  });

  t.test("Audio-Wartefenster: neue Klick-/Abspielpfade nutzen ensureAudioReadyFor() statt rohem ensureAudioReady()", { tier: "fast", isolate: false }, () => {
    const files = ["app.js", ...fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`)];
    const unexpected = [];
    const usedAllow = new Set();
    for (const rel of files) {
      const lines = read(rel).split("\n");
      let hasRaw = false;
      lines.forEach((line, i) => {
        if (/^\s*(?:\/\/|\*)/.test(line)) return;
        if (/\bensureAudioReady\s*\(/.test(line) && !/function\s+ensureAudioReady\s*\(/.test(line)) {
          hasRaw = true;
          if (!RAW_ENSURE_AUDIO_ALLOWLIST.has(rel)) {
            unexpected.push(`${rel}:${i + 1}: ${line.trim()}`);
          }
        }
      });
      if (hasRaw && RAW_ENSURE_AUDIO_ALLOWLIST.has(rel)) usedAllow.add(rel);
    }
    assert.deepStrictEqual(
      unexpected,
      [],
      `Direktes ensureAudioReady() außerhalb der Allowlist – ensureAudioReadyFor() verwenden (B-08/B-10):\n${unexpected.join("\n")}`
    );
    const stale = [...RAW_ENSURE_AUDIO_ALLOWLIST.keys()].filter(k => !usedAllow.has(k));
    assert.deepStrictEqual(stale, [], `Veraltete Einträge in RAW_ENSURE_AUDIO_ALLOWLIST: ${stale.join(", ")}`);
  });

  t.test("Rechtstexte passen zum Code: Singübungen, Ko-fi-Schalter, Menünamen, keine Platzhalter", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const singModes = Object.keys(getLex("SING_MATCH_MODE_CATALOG"));
    assert.ok(singModes.includes("sing-voice"));
    for (const lang of ["de", "en"]) {
      state.settings.language = lang;
      const privacy = sb.getLegalDocument("privacy", lang).html;
      const terms = sb.getLegalDocument("terms", lang).html;
      for (const mode of singModes) {
        const title = sb.getSingMatchModeTitle(mode);
        assert.ok(privacy.split(title).length > 2, `${lang}: „${title}“ fehlt beim Mikrofon (Kurzfassung oder Abschnitt 3)`);
      }
      for (const [name, html] of [["privacy", privacy], ["terms", terms]]) {
        assert.strictEqual(html.includes("Ko-fi"), getLex("ABOUT_SUPPORT_ENABLED"), `${lang} ${name}: Ko-fi nur beschreiben, solange der Link sichtbar ist`);
        assert.ok(!/\[[^\]<]+\]/.test(html), `${lang} ${name}: Platzhalter in eckigen Klammern`);
      }
      for (const key of ["space.backupTitle", "space.exportBtn", "space.resetBtn", "settings.appResetHeading"]) {
        assert.ok(privacy.includes(sb.getStaticI18nText(key).replace("&", "&amp;")), `${lang}: Menüname ${key} stimmt nicht mehr`);
      }
      for (const key of ["space.backupTitle", "space.exportBtn", "space.resetBtn", "settings.appResetHeading"]) {
        assert.ok(terms.includes(sb.getStaticI18nText(key).replace("&", "&amp;")), `${lang}: Menüname ${key} in den Nutzungsbedingungen stimmt nicht mehr`);
      }
      assert.ok(!/gesetzlich zulässig|permitted by law|Mit der Nutzung|By using/i.test(terms), `${lang}: unwirksame Klausel in den Nutzungsbedingungen (pauschaler Haftungsausschluss oder unterstellte Zustimmung)`);
      const micCloseSec = getLex("SING_MATCH_CONFIG").idleMicCloseMs / 1000;
      assert.ok(privacy.includes(`${micCloseSec} ${lang === "de" ? "Sekunden" : "seconds"}`), `${lang}: Zeitlimit des Mikrofons in den Singübungen (${micCloseSec} s) fehlt`);
      assert.ok(!/alle Daten bleiben|everything stays/i.test(sb.getStaticI18nText("about.helpLocalDesc")), `${lang}: Hilfetext verspricht mehr als die Datenschutzerklärung`);
    }
  });

  t.test("Anbieterangaben ohne JavaScript entsprechen dem Impressum", { tier: "fast" }, () => {
    const address = sb.getLegalDocument("imprint", "de").html.match(/<p>(Jens Strauch<br>[^\n]*?)<\/p>/)[1];
    const mail = getLex("LAUSCHER_CONTACT_EMAIL");
    for (const page of ["imprint.html", "privacy.html"]) {
      const noscript = fs.readFileSync(path.join(ROOT, page), "utf8").match(/<noscript>[\s\S]*?<\/noscript>/)[0];
      assert.ok(noscript.includes(address), `${page}: Anschrift weicht vom Impressum ab`);
      assert.ok(noscript.includes(`mailto:${mail}`), `${page}: Kontaktadresse fehlt`);
    }
  });

  t.test("lauscher.app liefert Seiten ohne Umleitung aus", { tier: "fast" }, () => {
    const dir = path.join(ROOT, ".github/cloudflare");
    const config = JSON.parse(fs.readFileSync(path.join(dir, "wrangler.jsonc"), "utf8").replace(/^\s*\/\/.*$/gm, ""));
    // Umgeleitete Antworten darf der Service Worker nicht als Seite ausgeben; fehlende Adressen zeigen 404.html mit Status 404
    assert.strictEqual(config.assets.html_handling, "none");
    assert.strictEqual(config.assets.not_found_handling, "404-page");
    // Server-Code nur für die Android-APK samt Versionsinfo (liest nur eigene Dateien) und den Abgleich (bewahrt nur verschlüsselte Blöcke auf)
    assert.deepEqual([config.main, config.assets.run_worker_first], ["worker.js", ["/android/*.apk", "/android/apk.json", "/sync/*"]], "Server-Code nur für APK, apk.json und Abgleich");
    assert.strictEqual(config.observability.enabled, false, "Der Server protokolliert nichts");
    for (const file of [config.main, "apk-download.js", "device-sync.js"]) {
      const worker = fs.readFileSync(path.join(dir, file), "utf8").replace(/^\s*\/\/.*$/gm, "");
      assert.ok(!/(?<![\w.)])fetch\((?!request\b)|console\.|cookie|CF-Connecting-IP|request\.cf\b/i.test(worker), `${file} ruft nichts Fremdes ab und protokolliert nichts`);
    }
    // Ein geänderter oder gelöschter Eintrag würde beim nächsten Merge alle abgeglichenen Daten löschen
    assert.deepEqual(config.migrations[0], { tag: "sync-1", new_sqlite_classes: ["SyncChannel"] });
    assert.ok(!/deleted_classes|renamed_classes/.test(JSON.stringify(config)));
    assert.match(fs.readFileSync(path.join(dir, "device-sync.js"), "utf8"), /\.jurisdiction\("eu"\)/, "Ablage in der EU, wie im Datenschutz versprochen");
    assert.match(fs.readFileSync(path.join(dir, "_redirects"), "utf8"), /^\/ \/index\.html 200$/m, "Startseite fehlt");
    // Cloudflare fügt sonst je nach Einstellung ein Zählskript in die Seiten ein
    const headers = fs.readFileSync(path.join(dir, "_headers"), "utf8");
    for (const page of ["/", "/*.html", "/404.html", "/android", "/entdecken", "/lehrkraefte", "/wissen", "/wissen/:page", "/en/:page", "/:lang/knowledge", "/:lang/knowledge/:page", "/nachschlagewerk", "/nachschlagewerk/:page", "/en/reference/:page", "/werkzeuge", "/werkzeuge/:page", "/en/tools/:page", "/ueben", "/ueben/:page", "/en/practice/:page"]) {
      const rule = headers.split("\n").findIndex(line => line === page);
      assert.ok(rule >= 0 && /^\s+Cache-Control:.*\bno-transform\b/.test(headers.split("\n")[rule + 1]), `no-transform fehlt für ${page}`);
    }
    assert.match(headers, /^\/404\.html\n[\s\S]*?^\s+X-Robots-Tag:\s*noindex$/m, "404.html noindex");
    assert.match(headers, /^\/android\/\*\.json\n\s+X-Robots-Tag:\s*noindex$/m, "apk.json noindex");
    assert.match(headers, /^\/android\/\*\.part\*\n\s+X-Robots-Tag:\s*noindex$/m, "apk.part noindex");
    assert.match(headers, /^\/css\/fonts\/\*\n\s+Cache-Control:\s*public, max-age=31536000, immutable$/m, "Font-Caching");
    assert.match(headers, /^\/knowledge-pages\/\*\.css\n\s+Cache-Control:\s*public, max-age=31536000, immutable$/m, "Knowledge-CSS-Caching");
    assert.match(headers, /^\/\*\n[\s\S]*?^\s+X-Frame-Options:\s*DENY$/m, "X-Frame-Options");
    assert.match(headers, /^\/\*\n[\s\S]*?^\s+X-Content-Type-Options:\s*nosniff$/m, "X-Content-Type-Options");
    assert.match(headers, /^\/\*\n[\s\S]*?^\s+Referrer-Policy:\s*strict-origin-when-cross-origin$/m, "Referrer-Policy");
    const permissions = headers.match(/^\/\*\n[\s\S]*?^\s+Permissions-Policy:\s*(.+)$/m)?.[1] || "";
    for (const used of ["camera", "microphone", "midi", "screen-wake-lock"]) {
      assert.ok(permissions.includes(`${used}=(self)`), `Permissions-Policy: Lauscher braucht ${used} (Kamera: QR-Code beim Geräte-Abgleich)`);
    }
    for (const unused of ["geolocation", "payment", "usb"]) assert.ok(permissions.includes(`${unused}=()`), `Permissions-Policy: ${unused}`);
    assert.match(headers, /^\/\*\n[\s\S]*?^\s+Strict-Transport-Security:\s*max-age=31536000;\s*includeSubDomains;\s*preload$/m, "HSTS");
    assert.match(headers, /^\/\*\n[\s\S]*?^\s+Cross-Origin-Opener-Policy:\s*same-origin$/m, "COOP");
    assert.match(headers, /^\/\*\n[\s\S]*?^\s+Content-Security-Policy:[^\n]*\bframe-ancestors 'none'$/m, "HTTP-CSP mit frame-ancestors");
    assert.match(headers, /^\/index\.html\n\s+!\s*Cross-Origin-Opener-Policy$/m, "COOP-Ausnahme für /index.html (web-move.js)");
    assert.match(read(".github/cloudflare/apk-download.js"), /"X-Robots-Tag":\s*"noindex"/, "APK noindex");
    assert.match(read(".github/cloudflare/device-sync.js"), /"X-Robots-Tag":\s*"noindex"/, "Sync noindex");
    assert.match(read(".github/workflows/deploy.yml"), /cp [^\n]*_headers _site\//);
  });

  t.test("Suche und Teilen: je Sprache eine Startadresse, einsprachige Unterseiten, Rechtstexte, 301-Regeln, Sitemap und Limits passen zusammen", { tier: "fast" }, () => {
    const { execFileSync } = require("child_process");
    const dir = path.join(ROOT, ".github/cloudflare");
    const site = fs.mkdtempSync(path.join(require("os").tmpdir(), "lauscher-site-"));
    try {
      for (const file of ["index.html", "discover.html", "teachers.html", "android.html", "imprint.html", "privacy.html", "terms.html", "licenses.html"]) {
        fs.copyFileSync(path.join(ROOT, file), path.join(site, file));
      }
      for (const file of ["_redirects", "_headers", "404.html"]) fs.copyFileSync(path.join(dir, file), path.join(site, file));
      execFileSync(process.execPath, [path.join(ROOT, "scripts/build-knowledge-pages.js"), "--site", site]);
      execFileSync(process.execPath, [path.join(ROOT, "scripts/build-content-pages.js"), "--site", site]);
      execFileSync("python3", [path.join(ROOT, "scripts/build-language-pages.py"), "--site", site]);
      const out = file => fs.readFileSync(path.join(site, file), "utf8");
      const index = read("index.html");
      const startPages = JSON.parse(read("i18n/start-pages.json"));
      const texts = startPages.app;
      const languages = [...require("vm").runInContext("Object.keys(APP_LANGUAGES)", t.sb)].filter(lang => lang !== "de" && t.sb.isLanguageAvailable(lang));
      assert.deepEqual(Object.keys(texts).sort(), languages.sort(), "i18n/start-pages.json: Sprache fehlt");
      for (const [lang, entry] of Object.entries(texts)) {
        assert.ok(entry.description.length <= 155, `i18n/start-pages.json: ${lang} Beschreibung zu lang (${entry.description.length} > 155)`);
      }

      const redirectsOut = out("_redirects");
      const redirectLines = redirectsOut.split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("#"));
      const dynamicRedirects = redirectLines.filter(l => l.includes(":") || l.includes("*"));
      const staticRedirects = redirectLines.length - dynamicRedirects.length;
      assert.ok(staticRedirects <= 2000, `Cloudflare _redirects statisch > 2000 (${staticRedirects})`);
      assert.ok(dynamicRedirects.length <= 100, `Cloudflare _redirects dynamisch > 100 (${dynamicRedirects.length})`);

      const pages = Object.fromEntries([...redirectsOut.matchAll(/^\/(\S*) \/(\S+\.html) 200$/gm)].map(m => [m[1], m[2]]));
      const redirects301 = new Map([...redirectsOut.matchAll(/^\/(\S+) \/(\S+) 301$/gm)].map(m => [m[1], m[2]]));
      const sitemapOut = out("sitemap.xml");
      const addresses = [...sitemapOut.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
      const legalDe = ["imprint.html", "privacy.html", "terms.html", "licenses.html"];
      const legalEn = ["en/imprint", "en/privacy", "en/terms", "en/licenses"];
      // Inhalt und Links der Wissensseiten (alle 21 Sprachen) sowie Nachschlagewerk/Werkzeuge/Üben
      const articles = Object.keys(pages).filter(page => /^(?:wissen|[a-z]{2}\/knowledge)(\/|$)/.test(page));
      const contentPages = Object.keys(pages).filter(page => /^(?:nachschlagewerk|en\/reference|werkzeuge|en\/tools|ueben|en\/practice)(\/|$)/.test(page));
      assert.equal(articles.length, (languages.length + 1) * (t.sb.getLocalizedKnowledgeArticles().length + 1));
      assert.equal(contentPages.length, 96, "56 Nachschlagewerk + 22 Werkzeuge + 18 Üben");
      assert.deepEqual(
        addresses.sort(),
        ["", "android", "en/android", "entdecken", "en/discover", "lehrkraefte", "en/teachers", ...legalDe, ...legalEn, ...articles, ...contentPages, ...languages].map(page => `https://lauscher.app/${page}`).sort()
      );
      assert.equal(redirects301.get("teachers"), "en/teachers", "301 /teachers -> /en/teachers");
      assert.equal(redirects301.get("knowledge"), "en/knowledge", "301 /knowledge -> /en/knowledge");
      assert.ok(redirects301.get("knowledge/find-beat-one") === "en/knowledge/find-beat-one", "301 /knowledge/<slug>");
      const hasTrailing301 = page => {
        if (redirects301.get(`${page}/`) === page) return true;
        const prefix = page.includes("/") ? page.slice(0, page.lastIndexOf("/")) : "";
        return Boolean(prefix && redirects301.get(`${prefix}/:page/`) === `${prefix}/:page`);
      };
      for (const page of Object.keys(pages)) {
        if (page) assert.ok(hasTrailing301(page), `Trailing-Slash-301 fehlt für /${page}/`);
      }
      // Alle Sitemap-Einträge haben <lastmod> und xhtml:link hreflang
      for (const block of sitemapOut.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
        assert.ok(block[1].includes("<lastmod>"), `Sitemap <lastmod> fehlt: ${block[1]}`);
        assert.ok(block[1].includes("xhtml:link"), `Sitemap hreflang fehlt: ${block[1]}`);
      }
      const headerRules = out("_headers").split("\n").filter(line => line.startsWith("/"));
      assert.ok(headerRules.length <= 100, `Cloudflare _headers überschreitet 100 Regeln (${headerRules.length})`);
      execFileSync("python3", ["-c", "import sys,xml.dom.minidom as m; m.parse(sys.argv[1])", path.join(site, "sitemap.xml")]);
      const headerMatches = page => {
        const candidates = [
          page,
          page.replace(/\/[^/]+$/, "/:page"),
          page.replace(/^[a-z]{2}\/knowledge$/, ":lang/knowledge"),
          page.replace(/^[a-z]{2}\/knowledge\/[^/]+$/, ":lang/knowledge/:page"),
        ];
        return candidates.some(cand => new RegExp(`^/${cand.replace(/[.+?^${}()|[\]\\]/g, "\\$&")}\\n\\s+Cache-Control:.*\\bno-transform\\b`, "m").test(out("_headers")));
      };
      const expectedOgImage = page => {
        if (["lehrkraefte", "en/teachers"].includes(page)) return "https://lauscher.app/share-preview-teachers.jpg";
        if (["android", "en/android"].includes(page)) return "https://lauscher.app/share-preview-android.jpg";
        if (["entdecken", "en/discover"].includes(page)) return "https://lauscher.app/share-preview-discover.jpg";
        if (/^(?:wissen|[a-z]{2}\/knowledge|nachschlagewerk|en\/reference|werkzeuge|en\/tools|ueben|en\/practice)(?:\/|$)/.test(page)) return "https://lauscher.app/share-preview-knowledge.jpg";
        return "https://lauscher.app/share-preview.jpg";
      };
      for (const [page, file] of Object.entries(pages)) {
        const html = out(file);
        const value = (attribute, name) => html.match(new RegExp(`<meta ${attribute}="${name}" content="([^"]+)"`))?.[1];
        const prefixLang = page.match(/^([a-z]{2})\//)?.[1];
        const lang = prefixLang && languages.includes(prefixLang) ? prefixLang : languages.includes(page) ? page : "de";
        assert.ok(html.includes(`<html lang="${t.sb.getLanguageConfig(lang).htmlLang}"`), `${file}: lang`);
        assert.equal(/<html [^>]*dir="rtl"/.test(html), t.sb.getLanguageConfig(lang).dir === "rtl", `${file}: dir`);
        assert.ok(html.includes(`<link rel="canonical" href="https://lauscher.app/${page}">`), `${file}: canonical`);
        assert.equal(value("property", "og:url"), `https://lauscher.app/${page}`, `${file}: og:url`);
        const title = html.match(/<title>([^<]+)</)[1];
        const visibleTitle = title.replace(/&amp;/g, "&");
        assert.ok(visibleTitle.length <= 60, `${file}: Titel > 60 (${visibleTitle.length}): ${visibleTitle}`);
        assert.ok(!visibleTitle.includes("…"), `${file}: Titel abgeschnitten: ${visibleTitle}`);
        assert.equal(value("property", "og:title"), title, `${file}: og:title`);
        assert.ok(value("name", "description"), `${file}: Beschreibung fehlt`);
        assert.equal(value("property", "og:description"), value("name", "description"), `${file}: og:description`);
        assert.equal(value("property", "og:image"), expectedOgImage(page), `${file}: og:image`);
        assert.ok(html.includes('property="og:locale:alternate"'), `${file}: og:locale:alternate fehlt`);
        assert.ok(headerMatches(page), `${file}: no-transform fehlt für /${page}`);
        const bodyOnly = html.slice(html.indexOf("<body"), html.lastIndexOf("<script"));
        if (["lehrkraefte", "android", "entdecken"].includes(page)) {
          assert.ok(!/\bclass="(?:[^"]*\s)?en(?:\s[^"]*)?"/.test(bodyOnly), `${file}: fremde .en-Elemente im DE-Body`);
        }
        if (["en/teachers", "en/android", "en/discover"].includes(page)) {
          assert.ok(!/\bclass="(?:[^"]*\s)?de(?:\s[^"]*)?"/.test(bodyOnly), `${file}: fremde .de-Elemente im EN-Body`);
          assert.ok(!/href="\.\//.test(bodyOnly), `${file}: relativer ./-Link im EN-Body`);
        }
        if (["lehrkraefte", "en/teachers", "android", "en/android", "entdecken", "en/discover", ...legalEn].includes(page)) {
          assert.ok(html.includes('hreflang="x-default"'), `${file}: hreflang x-default fehlt`);
        }
        if (["lehrkraefte", "en/teachers"].includes(page)) {
          assert.equal((bodyOnly.match(/teachers-page\/task-(?:de|en)\.webp/g) || []).length, 1, `${file}: genau ein Hero-Bild`);
          assert.ok(html.includes('"@type":"FAQPage"') && html.includes('"@type":"HowTo"') && html.includes('"@type":"BreadcrumbList"'), `${file}: JSON-LD unvollständig`);
        }
        if (["android", "en/android"].includes(page)) {
          assert.equal((bodyOnly.match(/android-page\/home-(?:de|en)\.webp/g) || []).length, 1, `${file}: genau ein Hero-Bild`);
          assert.ok(!html.includes('<section class="band gallery" aria-labelledby="examples" hidden>'), `${file}: Galerie soll statisch sichtbar sein`);
          assert.ok(html.includes('"@type":"MobileApplication"') && html.includes('"softwareVersion":') && html.includes('"@type":"FAQPage"') && html.includes('"@type":"HowTo"'), `${file}: Android JSON-LD unvollständig`);
        }
        if (["entdecken", "en/discover"].includes(page)) {
          assert.ok(html.includes('class="page-title"') && html.includes('"@type":"ItemList"') && html.includes('"@type":"BreadcrumbList"'), `${file}: Discover H1/JSON-LD fehlt`);
        }
        if (legalEn.includes(page)) {
          assert.ok(!html.includes("Please enable JavaScript"), `${file}: EN-Rechtstext nicht vorgerendert`);
        }
        if (page !== "" && !languages.includes(page)) continue;
        assert.ok(html.includes('rel="alternate" hreflang="x-default" href="https://lauscher.app/en"'), `${file}: hreflang im Kopf fehlt`);
        assert.ok(html.includes('"@type":"WebApplication"'), `${file}: WebApplication JSON-LD fehlt`);
        // Die App setzt den Titel selbst noch einmal: im Kopf von index.html und mit app.title
        assert.equal(t.sb.getStaticI18nText("app.title", lang), title, `${lang}: app.title`);
        if (lang !== "de") {
          assert.ok(index.includes(`(lang === "${lang}") document.title = "${title}"`), `${lang}: Titel im Kopf von index.html`);
          assert.ok(html.includes(`data-static-lang="${lang}"`), `${file}: lokalisierter Erststart fehlt`);
          assert.ok(html.includes(`class="welcome-lang-btn is-suggested" data-welcome-lang="${lang}"`), `${file}: Sprache nicht hervorgehoben`);
        }
      }
      for (const file of legalDe) {
        const html = out(file);
        assert.ok(!html.includes("Bitte JavaScript aktivieren"), `${file}: DE-Rechtstext nicht vorgerendert`);
        assert.ok(html.includes('hreflang="en"'), `${file}: hreflang fehlt`);
      }
      for (const href of ["/wissen", "/nachschlagewerk", "/werkzeuge", "/ueben"]) {
        assert.ok(out("index.html").includes(`href="${href}"`), `index.html: Hub-Link ${href} fehlt`);
      }
      for (const href of ["/en/knowledge", "/en/reference", "/en/tools", "/en/practice"]) {
        assert.ok(out("en.html").includes(`href="${href}"`), `en.html: Hub-Link ${href} fehlt`);
      }
      assert.ok(fs.existsSync(path.join(site, "llms.txt")), "llms.txt fehlt in _site");
      execFileSync("python3", [path.join(ROOT, "scripts/ping-indexnow.py"), "--site", site, "--key-file", path.join(dir, "indexnow.key"), "--dry-run"]);
    } finally {
      fs.rmSync(site, { recursive: true, force: true });
    }
    const indexnowKey = fs.readFileSync(path.join(dir, "indexnow.key"), "utf8").trim();
    assert.match(indexnowKey, /^[a-f0-9]{16,64}$/, "indexnow.key ungültig");
    const robotsTxt = fs.readFileSync(path.join(dir, "robots.txt"), "utf8");
    assert.match(robotsTxt, /^Sitemap: https:\/\/lauscher\.app\/sitemap\.xml$/m);
    assert.match(robotsTxt, /^Disallow: \/sync\/$/m);
    assert.match(robotsTxt, /^Disallow: \/android\/\*\.part\*$/m);
    const deploy = read(".github/workflows/deploy.yml");
    for (const file of ["robots.txt", "indexnow.key", "share-preview.jpg", "share-preview-teachers.jpg", "share-preview-android.jpg", "share-preview-discover.jpg", "share-preview-knowledge.jpg", "404.html"]) {
      assert.ok(fs.existsSync(path.join(dir, file)), `${file} fehlt in .github/cloudflare/`);
    }
    assert.ok(deploy.includes("scripts/ping-indexnow.py"), "Deploy ruft IndexNow-Ping nicht auf");
    assert.ok(deploy.includes(".github/cloudflare/share-preview*.jpg"), "share-preview*.jpg geht nicht online");
    assert.ok(deploy.includes("build-knowledge-pages.js --site _site"));
    assert.ok(deploy.includes("build-content-pages.js --site _site"));
    assert.ok(deploy.indexOf("build-content-pages.js --site") < deploy.indexOf("build-language-pages.py --site"), "Die Sitemap entsteht zuletzt");
    assert.ok(deploy.includes("minify-site.py --site _site"), "Deploy minifiziert HTML/CSS in _site");
    assert.ok(deploy.indexOf("build-language-pages.py --site") < deploy.indexOf("minify-site.py --site"), "Minifizierung läuft nach dem Sprachseiten-Bau");
    assert.ok(deploy.indexOf("minify-site.py --site") < deploy.indexOf("build-sw.py --root _site"), "sw.js wird nach der Minifizierung mit den echten _site-Hashes gebaut");
    assert.match(read("sw.js"), /KNOWLEDGE_PAGE_HREFS = \[[^\]]*"\.\/wissen"[^\]]*"\.\/nachschlagewerk"[^\]]*"\.\/werkzeuge"[^\]]*"\.\/ueben"[^\]]*"\.\/en\/knowledge"[^\]]*"\.\/ar\/knowledge"/, "Der Service Worker zeigt sonst die App statt der Seite");
  });

  t.test("Deploy-Minifizierung (scripts/minify-site.py) erhält CSS-Semantik, calc(), Strings, <script> und <pre>", { tier: "fast", isolate: false }, () => {
    const { execFileSync } = require("child_process");
    const { parseCss } = require("./lib/css.js");
    const tmp = fs.mkdtempSync(path.join(require("os").tmpdir(), "lauscher-mini-"));
    try {
      const sampleCss = [
        "/* Kommentar */",
        ".a :is(.b, .c) > .d {",
        "  width: calc(100% - var(--gap, 1rem));",
        '  content: "a : b /* kein Kommentar */";',
        '  background: url("fonts/test.woff2") format("woff2");',
        "  margin: 0 auto;",
        "}",
        "@media (max-width: 600px) and (min-height: 400px) {",
        "  .x { color: red; }",
        "}"
      ].join("\n");
      const sampleHtml = [
        "<!DOCTYPE html>",
        "<!-- Kommentar -->",
        "<html><head><style>",
        sampleCss,
        "</style></head><body>",
        "  <div class=\"x\">",
        "    <span>Hallo</span> <span>Welt</span>",
        "  </div>",
        "  <pre>  bleibt   erhalten\n  Zeile 2</pre>",
        '  <script>var s = "<!-- kein Kommentar -->  ";</script>',
        "</body></html>"
      ].join("\n");
      fs.writeFileSync(path.join(tmp, "test.css"), sampleCss);
      fs.writeFileSync(path.join(tmp, "test.html"), sampleHtml);
      execFileSync("python3", [path.join(ROOT, "scripts/minify-site.py"), "--site", tmp]);
      const cssOut = fs.readFileSync(path.join(tmp, "test.css"), "utf8");
      const htmlOut = fs.readFileSync(path.join(tmp, "test.html"), "utf8");
      assert.ok(cssOut.length < sampleCss.length, "CSS geschrumpft");
      assert.ok(cssOut.includes(".a :is(.b,.c)>.d{"), "Nachfahre-Leerzeichen vor :is() erhalten");
      assert.ok(cssOut.includes("calc(100% - var(--gap,1rem))"), "calc()-Leerzeichen um - erhalten");
      assert.ok(cssOut.includes('"a : b /* kein Kommentar */"'), "String-Inhalt erhalten");
      assert.ok(cssOut.includes('url("fonts/test.woff2") format("woff2")'), "url() + format() erhalten");
      assert.ok(cssOut.includes("@media (max-width:600px) and (min-height:400px){"), "@media and (...) erhalten");
      assert.ok(!cssOut.includes("/* Kommentar */"), "CSS-Kommentar entfernt");
      const countNodes = n => (n.children || []).reduce((a, c) => ({ rules: a.rules + 1 + countNodes(c).rules, decls: a.decls + countNodes(c).decls }), { rules: 0, decls: (n.decls || []).length });
      assert.deepStrictEqual(countNodes(parseCss(cssOut)), countNodes(parseCss(sampleCss)), "CSS-AST identisch");
      assert.ok(!htmlOut.includes("<!-- Kommentar -->"), "HTML-Kommentar entfernt");
      assert.ok(htmlOut.includes("<span>Hallo</span> <span>Welt</span>"), "Inline-Leerzeichen erhalten");
      assert.ok(htmlOut.includes("<pre>  bleibt   erhalten\n  Zeile 2</pre>"), "<pre> unverändert");
      assert.ok(htmlOut.includes('<script>var s = "<!-- kein Kommentar -->  ";</script>'), "<script> unverändert");
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  t.test("CSP der App kommt aus dem ersten Skript, damit Chrome die übrigen vorauslädt", { tier: "fast" }, () => {
    const html = read("index.html").replace(/<!--[\s\S]*?-->/g, "");
    // Ein festes <meta> mit CSP schaltet Chromes Vorausladen ab: Alle Skripte laden dann einzeln nacheinander
    assert.ok(!/<meta[^>]*Content-Security-Policy/i.test(html), "CSP nicht als <meta> ins HTML schreiben");
    const first = html.slice(0, html.indexOf("</script>"));
    assert.ok(!/<link\b/.test(first) && (first.match(/<script/g) || []).length === 1, "CSP muss vor allem anderen stehen");
    assert.match(first, /httpEquiv = "Content-Security-Policy"/);
    assert.match(first, /content = "default-src 'self'; script-src 'self' 'unsafe-inline'; [^"]*connect-src 'self'" \+ \(inApp \? " https:\/\/lauscher\.app" : ""\) \+ "; [^"]*object-src 'none'; base-uri 'self'; form-action 'self'"/);
    // Nach außen dürfen nur die installierten Apps, und nur zur Ablage für den Abgleich
    const policyAt = href => {
      const metas = [];
      new Function("document", "location", first.slice(first.indexOf("<script>") + 8))({ createElement: () => ({}), head: { appendChild: meta => metas.push(meta) } }, new URL(href));
      return metas[0].content.match(/connect-src ([^;]*);/)[1];
    };
    for (const app of ["https://localhost/", "capacitor://localhost/"]) assert.equal(policyAt(app), "'self' https://lauscher.app", app);
    for (const web of ["https://lauscher.app/", "https://jbkstr.github.io/lauscher/", "http://localhost/", "http://localhost:8000/", "https://localhost:8443/"]) assert.equal(policyAt(web), "'self'", web);
    assert.match(first, /document\.head\.appendChild\(csp\)/);
  });

  t.test("Entwurfs-Hinweis der Rechtstexte gilt je Dokument", { tier: "fast" }, () => {
    const drafts = getLex("LAUSCHER_LEGAL_DRAFT");
    for (const kind of ["imprint", "privacy", "terms"]) {
      const before = drafts[kind];
      try {
        for (const value of [true, false]) {
          drafts[kind] = value;
          for (const lang of ["de", "en"]) assert.strictEqual(sb.getLegalDocument(kind, lang).isDraft, value, `${lang} ${kind}`);
        }
      } finally {
        drafts[kind] = before;
      }
    }
    assert.strictEqual(sb.getLegalDocument("licenses", "de").isDraft, false);
  });

  t.test('Globale App-Skripte: "use strict" in den ersten 25 Zeilen', { tier: "fast", isolate: false }, () => {
    const rootJs = fs.readdirSync(ROOT)
      .filter(f => f.endsWith(".js") && f !== "sw.js" && f !== "tone.js");
    const moduleJs = fs.readdirSync(path.join(ROOT, "js"))
      .filter(f => f.endsWith(".js"))
      .map(f => `js/${f}`);
    const htmlJs = [...html.matchAll(/(?:src|data-lazy-src)="([^"]+\.js)"/g)]
      .map(m => m[1])
      .filter(rel => !/^(?:samples\/|i18n\/dist\/|knowledge\/dist\/|tone\.js$|https?:|\/\/)/.test(rel));
    const files = sorted([...rootJs, ...moduleJs, ...htmlJs]);
    assert.ok(files.length >= 100, `zu wenige globale App-Skripte gefunden (${files.length})`);

    const strictRe = /^\s*["']use strict["'];?\s*$/m;
    const missing = [];
    for (const rel of files) {
      const head = read(rel).split(/\r?\n/).slice(0, 25).join("\n");
      if (!strictRe.test(head)) missing.push(rel);
    }
    assert.deepStrictEqual(missing, [], `Globale App-Skripte ohne "use strict" in den ersten 25 Zeilen:\n${missing.join("\n")}`);
  });

  t.test("CSP & Offline-Disziplin: kein eval, new Function, ES-Module, Blob-Worker oder CDN", { tier: "fast", isolate: false }, () => {
    const rootJs = fs.readdirSync(ROOT).filter(f => f.endsWith(".js") && f !== "sw.js" && f !== "tone.js");
    const moduleJs = fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`);
    const jsFiles = sorted([...rootJs, ...moduleJs]);
    const cdnHostRe = /https?:\/\/(?:[\w-]+\.)?(?:jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|esm\.sh|skypack\.dev)\b/i;
    const issues = [];

    for (const rel of jsFiles) {
      const lines = read(rel).split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (/^\s*(?:\/\/|\*)/.test(line)) return;
        const where = `${rel}:${idx + 1}`;
        if (/\beval\s*\(/.test(line)) issues.push(`${where}: eval() verboten (CSP)`);
        if (/\bnew\s+Function\s*\(/.test(line)) issues.push(`${where}: new Function() verboten (CSP)`);
        if (/^\s*(?:import|export)\s+(?:[\w*{]|default\b|type\b)/.test(line)) issues.push(`${where}: ES-Modul-Syntax verboten`);
        if (/\bnew\s+(?:Shared)?Worker\s*\([^)]*(?:createObjectURL|blob:)/i.test(line)) issues.push(`${where}: Blob-Worker verboten (CSP)`);
        if (/\bimportScripts\s*\(/.test(line)) issues.push(`${where}: importScripts() verboten`);
        if (cdnHostRe.test(line)) issues.push(`${where}: externe CDN-URL verboten`);
      });
    }

    const htmlPages = ["index.html", "imprint.html", "privacy.html", "terms.html", "licenses.html"]
      .filter(f => fs.existsSync(path.join(ROOT, f)));
    for (const rel of htmlPages) {
      const lines = read(rel).split(/\r?\n/);
      lines.forEach((line, idx) => {
        const where = `${rel}:${idx + 1}`;
        if (/<script\b[^>]*\btype\s*=\s*["']module["']/i.test(line)) issues.push(`${where}: <script type="module"> verboten`);
        if (/<script\b[^>]*\bsrc\s*=\s*["'](?:https?:)?\/\//i.test(line)) issues.push(`${where}: externes <script> verboten`);
        if (/<link\b[^>]*\brel\s*=\s*["'][^"']*(?:stylesheet|preload|modulepreload)[^"']*["'][^>]*\bhref\s*=\s*["'](?:https?:)?\/\//i.test(line)) {
          issues.push(`${where}: externes Stylesheet/Preload verboten`);
        }
        if (cdnHostRe.test(line)) issues.push(`${where}: externe CDN-URL verboten`);
      });
    }

    for (const cssPath of require("./lib/css.js").stylesheetPaths(ROOT)) {
      const lines = read(cssPath).split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (/^\s*(?:\/\*|\*)/.test(line)) return;
        const where = `${cssPath}:${idx + 1}`;
        if (/@import\s+url\(\s*["']?(?:https?:)?\/\//i.test(line)) issues.push(`${where}: externes CSS @import verboten`);
        if (cdnHostRe.test(line)) issues.push(`${where}: externe CDN-URL in CSS verboten`);
      });
    }

    assert.deepStrictEqual(issues, [], `CSP-/Offline-Verstöße gefunden:\n${issues.join("\n")}`);
  });

  t.test("Regel-Integrität: alle paths:-Globs in .claude/rules/*.md matchen existierende Dateien", { tier: "fast", isolate: false }, () => {
    const rulesDir = path.join(ROOT, ".claude", "rules");
    const ruleFiles = fs.readdirSync(rulesDir).filter(f => f.endsWith(".md")).sort();
    assert.ok(ruleFiles.length >= 15, `zu wenige Regeldateien in .claude/rules/ (${ruleFiles.length})`);

    const skipDirs = new Set([".git", "__pycache__", "node_modules", "daw-sampling", "screenshots", "docs"]);
    const repoFiles = [];
    (function walk(dir, prefix) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.isSymbolicLink()) continue;
        const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
          if (!skipDirs.has(entry.name)) walk(path.join(dir, entry.name), rel);
        } else if (entry.isFile()) {
          repoFiles.push(rel);
        }
      }
    })(ROOT, "");

    const ruleGlobToRe = (pat) => new RegExp(
      "^" + pat.split("**").map(part =>
        part.split("*").map(seg => seg.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[^/]*")
      ).join(".*") + "$"
    );

    const problems = [];
    for (const file of ruleFiles) {
      const raw = read(`.claude/rules/${file}`);
      const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
      if (!fm) {
        problems.push(`${file}: YAML-Frontmatter mit paths: fehlt`);
        continue;
      }
      const globs = [];
      for (const line of fm[1].split(/\r?\n/)) {
        const m = /^\s*-\s*["']?(.+?)["']?\s*$/.exec(line);
        if (m) globs.push(m[1]);
      }
      if (!globs.length) {
        problems.push(`${file}: keine paths:-Einträge im Frontmatter`);
        continue;
      }
      const seen = new Set();
      for (const pat of globs) {
        if (seen.has(pat)) problems.push(`${file}: doppelter Glob „${pat}“`);
        seen.add(pat);
        const rx = ruleGlobToRe(pat);
        if (!repoFiles.some(f => rx.test(f))) {
          problems.push(`${file}: toter Glob „${pat}“ (passt auf keine Datei)`);
        }
      }
    }
    assert.deepStrictEqual(problems, [], `Fehlerhafte paths:-Globs in .claude/rules/:\n${problems.join("\n")}`);
  });

  t.test("STATUS.md bleibt kompakt (höchstens 80 Zeilen)", { tier: "fast", isolate: false }, () => {
    const raw = read("STATUS.md");
    const lines = raw.replace(/\r?\n$/, "").split(/\r?\n/);
    assert.ok(lines.length <= 80, `STATUS.md hat ${lines.length} Zeilen (Limit aus AGENTS.md: höchstens 80 Zeilen)`);
  });
};
