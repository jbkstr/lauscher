/**
 * Lauscher • Test-Runner-Kern (Registrierung, Stufen, Filter, Seeds, Ausgabe).
 *
 * Stufen (--tier, kumulativ):
 *   fast      statische Wächter & Kern-Invarianten (~1 s) – während der Arbeit, auch bei CSS/Text
 *   standard  Standardlauf: fast + alle Logik-Tests (Ziel < 10 s) – vor jedem Abschluss/Commit
 *   deep      standard + intensives Fuzzing, Zeitzonen- & Audio-DSP-Matrix – vor Releases/großen Umbauten
 *
 * Determinismus: Zeitzone fest (Europe/Berlin, überschreibbar per LAUSCHER_TEST_TZ), Math.random
 * pro Test aus --seed + Testname geseedet, neue Tests laufen mit eingefrorener Uhr und
 * automatischer Zustands-Isolation (scripts/tests/lib/isolation.js).
 */
"use strict";

// Muss vor jedem Date-Zugriff stehen: feste Zeitzone für alle Läufe
process.env.TZ = process.env.LAUSCHER_TEST_TZ || "Europe/Berlin";

const childProcess = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { SUITES, TIERS } = require("./suites.js");
const iso = require("./isolation.js");

const TIER_RANK = { fast: 0, standard: 1, deep: 2 };
const DEFAULT_SEED = 1;
const ASYNC_TEST_TIMEOUT_MS = 15000;
const MAX_DEFAULT_JOBS = 4;

// Bekannte Schwergewichte (relative Gewichte für ausgewogene Worker-Verteilung via LPT-Scheduling)
const SUITE_WEIGHTS = {
  "musical-moments": 70,
  generators: 58,
  profile: 36,
  "tab-ear": 32,
  cadence: 31,
  "note-names": 25,
  answers: 19,
  "answer-selection": 18,
  tools: 14,
  homework: 10,
  notation: 9,
  "guards-i18n": 8,
  "tab-dictation": 8,
  "tab-chords": 8,
  chords: 8,
  "practice-stats": 7,
  "tab-place": 6,
  "daily-round": 6,
  exam: 5,
  "jazz-phrases": 5
};

const USAGE = `Lauscher-Logik-Tests

  node scripts/run-tests.js                       Standardlauf (Tier standard)
  node scripts/run-tests.js --tier=fast           nur Wächter & Kern-Invarianten (~1 s)
  node scripts/run-tests.js --tier=deep           + intensives Fuzzing & Matrizen (vor Releases)
  node scripts/run-tests.js --suite=homework,exam nur diese Suiten (Präfix "guards" = alle guards-*)
  node scripts/run-tests.js --filter="QR"         nur Tests, deren Name den Text enthält (/regex/i möglich)
  node scripts/run-tests.js --seed=7              anderer Zufalls-Seed (--seed=random wählt einen)
  node scripts/run-tests.js --jobs=4              parallele Worker-Prozesse (1 = sequenziell)
  node scripts/run-tests.js --list [--json]       Suiten & Testzahlen je Tier
  Weitere: --quiet (nur Fehler & Summe), --timing (langsamste Tests), --bail (beim ersten Fehler stoppen)
`;

function parseCli(argv) {
  const opts = {
    tier: "standard",
    suites: null,
    filter: null,
    seed: DEFAULT_SEED,
    seedWasRandom: false,
    jobs: null,
    worker: false,
    list: false,
    json: false,
    quiet: false,
    timing: false,
    bail: false,
    help: false
  };
  const args = Array.from(argv);
  const takeValue = (i, inline) => {
    if (inline !== undefined) return { value: inline, skip: 0 };
    return { value: args[i + 1], skip: 1 };
  };
  for (let i = 0; i < args.length; i++) {
    const raw = args[i];
    const eq = raw.indexOf("=");
    const key = eq >= 0 ? raw.slice(0, eq) : raw;
    const inline = eq >= 0 ? raw.slice(eq + 1) : undefined;
    switch (key) {
      case "--tier": {
        const { value, skip } = takeValue(i, inline);
        i += skip;
        if (!Object.prototype.hasOwnProperty.call(TIER_RANK, value)) {
          throw new Error(`Unbekanntes Tier "${value}" (erlaubt: ${TIERS.join(", ")})`);
        }
        opts.tier = value;
        break;
      }
      case "--suite":
      case "--suites": {
        const { value, skip } = takeValue(i, inline);
        i += skip;
        opts.suites = String(value || "").split(",").map(s => s.trim()).filter(Boolean);
        break;
      }
      case "--filter": {
        const { value, skip } = takeValue(i, inline);
        i += skip;
        opts.filter = String(value || "");
        break;
      }
      case "--seed": {
        const { value, skip } = takeValue(i, inline);
        i += skip;
        if (value === "random") {
          opts.seed = Math.floor(Math.random() * 0x7fffffff);
          opts.seedWasRandom = true;
        } else {
          const n = Number.parseInt(value, 10);
          if (!Number.isFinite(n)) throw new Error(`Ungültiger Seed "${value}"`);
          opts.seed = n;
        }
        break;
      }
      case "--jobs":
      case "-j": {
        const { value, skip } = takeValue(i, inline);
        i += skip;
        const n = Number.parseInt(value, 10);
        if (!Number.isFinite(n) || n < 1) throw new Error(`Ungültige Worker-Zahl "${value}"`);
        opts.jobs = n;
        break;
      }
      case "--worker": opts.worker = true; break;
      case "--list": opts.list = true; break;
      case "--json": opts.json = true; break;
      case "--quiet": case "-q": opts.quiet = true; break;
      case "--timing": opts.timing = true; break;
      case "--bail": opts.bail = true; break;
      case "--help": case "-h": opts.help = true; break;
      default:
        throw new Error(`Unbekannte Option "${raw}"\n\n${USAGE}`);
    }
  }
  return opts;
}

function buildFilter(spec) {
  if (!spec) return null;
  const m = /^\/(.+)\/([a-z]*)$/.exec(spec);
  if (m) {
    const re = new RegExp(m[1], m[2].includes("i") ? m[2] : m[2] + "i");
    return (name) => re.test(name);
  }
  const needle = spec.toLowerCase();
  return (name) => name.toLowerCase().includes(needle);
}

function suiteMatches(suiteName, entry) {
  return suiteName === entry || suiteName.startsWith(entry + "-");
}

function formatSeconds(ms) {
  return (ms / 1000).toFixed(2).replace(".", ",") + " s";
}

/**
 * Beendet den Prozess erst, wenn stdout/stderr geleert sind (Pipes sind auf macOS asynchron).
 * Explizites Ende wie früher: einzelne Bestands-Tests hinterlassen echte Node-Timer (z. B. 5 s).
 */
function flushAndExit(code) {
  process.exitCode = code;
  process.stdout.write("", () => {
    process.stderr.write("", () => process.exit(code));
  });
}

function assertKnownSuite(name, where) {
  if (!Object.prototype.hasOwnProperty.call(SUITES, name)) {
    throw new Error(`Unbekannte Suite "${name}" (${where}) – bitte in scripts/tests/lib/suites.js eintragen.`);
  }
}

function normalizeTier(tier, where) {
  const t = tier || "standard";
  if (!Object.prototype.hasOwnProperty.call(TIER_RANK, t)) {
    throw new Error(`Unbekanntes Tier "${t}" bei ${where}`);
  }
  return t;
}

/**
 * @param {object} env
 * @param {object} env.sb Sandbox
 * @param {Function} env.getLex
 * @param {object} env.internals { SANDBOX_INTERNALS, STUB_INTERNALS }
 * @param {Function} env.createStubElement
 * @param {string[]} [env.argv]
 */
function createHarness(env) {
  let opts;
  try {
    opts = parseCli(env.argv || process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    process.exit(2);
  }
  if (opts.help) {
    console.log(USAGE);
    process.exit(0);
  }

  const { sb } = env;
  const isolation = iso.createIsolation(sb, env.internals);
  const tests = [];
  let legacySuite = null;
  let legacyTier = "standard";

  // ---------- Registrierung: bestehende Tests in run-tests.js ----------
  function setLegacySuite(name, suiteOpts = {}) {
    assertKnownSuite(name, "run-tests.js");
    legacySuite = name;
    legacyTier = normalizeTier(suiteOpts.tier, `suite("${name}")`);
  }

  function addLegacy(name, fn, isAsync) {
    if (!legacySuite) throw new Error(`Test "${name}" in run-tests.js steht vor dem ersten suite(...)-Marker`);
    tests.push({
      name,
      fn,
      suite: legacySuite,
      tier: legacyTier,
      kind: isAsync ? "legacy-async" : "legacy-sync",
      file: "scripts/run-tests.js",
      isolate: false
    });
  }

  // ---------- Registrierung: modulare Suiten scripts/tests/*.test.js ----------
  function loadSuiteFiles(dir, shared) {
    const files = fs.readdirSync(dir).filter(f => f.endsWith(".test.js")).sort();
    for (const file of files) {
      const full = path.join(dir, file);
      const rel = path.relative(path.resolve(dir, "..", ".."), full).split(path.sep).join("/");
      let currentSuite = null;
      const api = {
        ...shared,
        suite(name) {
          assertKnownSuite(name, rel);
          currentSuite = name;
        },
        /**
         * t.test(name, [options], fn)
         * options: tier ("fast" | "standard" | "deep"), isolate (Standard true), realTime (Standard false:
         * eingefrorene Uhr), lex (zusätzliche `let`-Variablen für die Isolation),
         * practiceStats (freiwillige Übungsstatistik eingeschaltet, Standard false wie in der App)
         */
        test(name, optsOrFn, maybeFn) {
          const testOpts = typeof optsOrFn === "function" ? {} : (optsOrFn || {});
          const fn = typeof optsOrFn === "function" ? optsOrFn : maybeFn;
          if (!currentSuite) throw new Error(`${rel}: t.test("${name}") vor t.suite(...)`);
          if (typeof fn !== "function") throw new Error(`${rel}: t.test("${name}") ohne Funktion`);
          tests.push({
            name,
            fn,
            suite: currentSuite,
            tier: normalizeTier(testOpts.tier, `${rel} › ${name}`),
            kind: "modern",
            file: rel,
            isolate: testOpts.isolate !== false,
            realTime: Boolean(testOpts.realTime),
            lex: testOpts.lex || [],
            practiceStats: Boolean(testOpts.practiceStats),
            timeoutMs: testOpts.timeoutMs || ASYNC_TEST_TIMEOUT_MS
          });
        }
      };
      const register = require(full);
      if (typeof register !== "function") {
        throw new Error(`${rel} muss eine Registrierungsfunktion exportieren (module.exports = (t) => { … })`);
      }
      register(api);
    }
  }

  // ---------- Auswahl ----------
  function select() {
    const nameFilter = buildFilter(opts.filter);
    if (opts.suites) {
      const known = Object.keys(SUITES);
      const unknown = opts.suites.filter(entry => !known.some(s => suiteMatches(s, entry)));
      if (unknown.length > 0) {
        console.error(`Unbekannte Suite(n): ${unknown.join(", ")}\nVerfügbar: ${known.join(", ")}`);
        process.exit(2);
      }
    }
    const names = new Set();
    for (const t of tests) {
      const key = `${t.suite}::${t.name}`;
      if (names.has(key)) throw new Error(`Doppelter Testname in Suite "${t.suite}": ${t.name}`);
      names.add(key);
    }
    const matchSuite = opts.worker
      ? (suiteName, entry) => suiteName === entry
      : suiteMatches;
    return tests.filter(t =>
      TIER_RANK[t.tier] <= TIER_RANK[opts.tier] &&
      (!opts.suites || opts.suites.some(entry => matchSuite(t.suite, entry))) &&
      (!nameFilter || nameFilter(t.name))
    );
  }

  function listSuites() {
    const rows = Object.entries(SUITES).map(([name, spec]) => {
      const own = tests.filter(t => t.suite === name);
      const counts = {};
      for (const tier of TIERS) counts[tier] = own.filter(t => TIER_RANK[t.tier] <= TIER_RANK[tier]).length;
      return {
        name,
        title: spec.title,
        files: spec.files,
        counts,
        tests: opts.json ? own.map(t => ({ name: t.name, tier: t.tier, file: t.file })) : undefined
      };
    });
    if (opts.json) {
      process.stdout.write(JSON.stringify({ tiers: TIERS, suites: rows }, null, 2) + "\n");
      return;
    }
    const pad = Math.max(...rows.map(r => r.name.length));
    console.log(`${"Suite".padEnd(pad)}  fast  std  deep  Beschreibung`);
    for (const r of rows) {
      console.log(`${r.name.padEnd(pad)}  ${String(r.counts.fast).padStart(4)}  ${String(r.counts.standard).padStart(3)}  ${String(r.counts.deep).padStart(4)}  ${r.title}`);
    }
    const tot = {};
    for (const tier of TIERS) tot[tier] = tests.filter(t => TIER_RANK[t.tier] <= TIER_RANK[tier]).length;
    console.log(`${"Summe".padEnd(pad)}  ${String(tot.fast).padStart(4)}  ${String(tot.standard).padStart(3)}  ${String(tot.deep).padStart(4)}`);
  }

  // ---------- Ausführung ----------
  // Modulweites Generator-Gedächtnis (js/generators.js: „nicht zweimal derselbe Grundton/dieselbe Oktavlage“,
  // Sitzungs-Gedächtnis). Gewollt in der App, für unabhängige Tests aber pro resetAppState() zu leeren.
  const GENERATOR_MEMORY_RESET = [
    "if (typeof clearSessionReviewMemory === 'function') clearSessionReviewMemory();",
    "if (typeof lastMelodicRootMidi !== 'undefined') lastMelodicRootMidi = null;",
    "if (typeof lastSingMatchRootMidi !== 'undefined') lastSingMatchRootMidi = null;",
    "if (typeof _lastMidiPlayKey !== 'undefined') _lastMidiPlayKey = null;",
    "if (typeof _exTutorial !== 'undefined') _exTutorial.active = false;",
    "if (typeof solfegeOctaveBag !== 'undefined') solfegeOctaveBag = [];",
    "if (typeof lastSolfegeOctaveBand !== 'undefined') lastSolfegeOctaveBand = null;",
    "if (typeof _notationSymbolsRecentIds !== 'undefined') _notationSymbolsRecentIds.length = 0;",
    "if (typeof _localReminderPracticedDay !== 'undefined') _localReminderPracticedDay = '';",
    "if (typeof stageMoment !== 'undefined') { stageMoment = null; stageComebackUntil = 0; }"
  ].join("\n");
  function resetGeneratorMemory() {
    env.getLex(GENERATOR_MEMORY_RESET);
  }

  const ITERATION_DEFAULTS = { fast: 2, standard: 15, deep: 100 };

  function makeContext(test, rng, clock, state) {
    return {
      rng,
      seed: opts.seed,
      tier: opts.tier,
      clock,
      /** Wiederholungszahl je Lauf-Tier, z. B. ctx.iterations({ fast: 2, standard: 15, deep: 100 }) */
      iterations(spec = ITERATION_DEFAULTS) {
        const merged = { ...ITERATION_DEFAULTS, ...spec };
        return merged[opts.tier];
      },
      /** Virtuelle Timer (setTimeout & Co. in der Sandbox), von der Isolation zurückgesetzt */
      useFakeTimers() {
        if (state.timers) return state.timers;
        const timers = iso.createFakeTimers(clock);
        state.timers = timers;
        sb.setTimeout = timers.setTimeout;
        sb.clearTimeout = timers.clearTimeout;
        sb.setInterval = timers.setInterval;
        sb.clearInterval = timers.clearInterval;
        sb.requestAnimationFrame = timers.requestAnimationFrame;
        sb.cancelAnimationFrame = timers.cancelAnimationFrame;
        const perfStart = clock.now();
        sb.performance = { now: () => 1000 + (clock.now() - perfStart) };
        return timers;
      },
      /** document.getElementById liefert Stub-Elemente je ID (siehe isolation.installDomStubs) */
      dom(domOpts) {
        return iso.installDomStubs(sb, env.createStubElement, domOpts);
      },
      /** Frischer App-Zustand: leere Speicher, neues AppState-Objekt (Einstellungen & Profil auf Standard) */
      resetAppState() {
        const internals = env.internals.SANDBOX_INTERNALS.get(sb);
        internals.storage.clear();
        internals.sessionStore.clear();
        if (test.practiceStats) sb.storePracticeStatsChoice(true);
        env.getLex("_profileRescuePending = false; _profileDamageFound = false;");
        const fresh = env.getLex("new AppState()");
        const st = env.getLex("state");
        for (const k of Object.keys(st)) {
          if (!Object.prototype.hasOwnProperty.call(fresh, k)) delete st[k];
        }
        for (const k of Object.keys(fresh)) st[k] = fresh[k];
        sb.renderUI = () => {};
        resetGeneratorMemory();
        return st;
      },
      /** Verschachtelte Isolation innerhalb eines Tests */
      isolate: (fn, isoOpts) => isolation.withIsolatedState(fn, isoOpts)
    };
  }

  async function runOne(test) {
    const rng = iso.createRng(iso.hashSeed(opts.seed, test.suite, test.name));
    // Math ist in der Sandbox dasselbe Objekt wie in Node: Math.random wird pro Test geseedet
    // (Bestands-Tests überschreiben Math.random teils selbst – das bleibt so wirksam wie bisher)
    const saved = { random: Math.random, Date: sb.Date };
    Math.random = rng;
    const clock = iso.createClock(saved.Date);
    const state = { timers: null };
    if (test.kind === "modern" && !test.realTime) sb.Date = clock.Date;
    const snap = test.isolate ? isolation.snapshot({ lex: test.lex }) : null;
    const t0 = process.hrtime.bigint();
    let error = null;
    let timeoutHandle = null;
    if (test.practiceStats) sb.storePracticeStatsChoice(true);
    try {
      if (test.kind === "legacy-sync") {
        test.fn();
      } else {
        const ctx = test.kind === "modern" ? makeContext(test, rng, clock, state) : undefined;
        const result = test.fn(ctx);
        if (result && typeof result.then === "function") {
          const limit = test.timeoutMs || ASYNC_TEST_TIMEOUT_MS;
          await Promise.race([
            result,
            new Promise((_, reject) => {
              timeoutHandle = setTimeout(() => reject(new Error(`Zeitüberschreitung nach ${limit} ms (hängender Promise?)`)), limit);
            })
          ]);
        }
      }
    } catch (err) {
      error = err;
    } finally {
      if (test.practiceStats) sb.forgetPracticeStatsChoice();
      if (timeoutHandle) clearTimeout(timeoutHandle);
      if (snap) {
        try {
          isolation.restore(snap);
        } catch (restoreErr) {
          error = error || restoreErr;
        }
      }
      Math.random = saved.random;
      sb.Date = saved.Date;
    }
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    return { test, ok: !error, err: error, ms };
  }

  async function run() {
    if (opts.list) {
      listSuites();
      return; // Auch große JSON-Kataloge vollständig in die Pipe schreiben lassen.
    }
    const selected = select();
    if (selected.length === 0) {
      if (opts.worker) {
        if (typeof process.send === "function") {
          await new Promise(resolve => process.send({ type: "done", results: [] }, resolve));
        }
        flushAndExit(0);
        return;
      }
      console.error(`✗ Keine Tests für diese Auswahl (Tier ${opts.tier}${opts.suites ? `, Suiten ${opts.suites.join(",")}` : ""}${opts.filter ? `, Filter "${opts.filter}"` : ""}).`);
      process.exit(1);
    }

    // Absicherung: endet der Prozess ohne Zusammenfassung (hängender Promise), gilt der Lauf als fehlgeschlagen
    let finished = false;
    let currentName = "";
    process.exitCode = 1;
    process.on("exit", () => {
      if (!finished) {
        console.error(`\n✗ Testlauf vorzeitig beendet${currentName ? ` (zuletzt: ${currentName})` : ""}.`);
        process.exitCode = 1;
      }
    });

    const started = process.hrtime.bigint();
    const results = [];
    const report = (r) => {
      results.push(r);
      if (opts.worker) return;
      if (r.ok) {
        if (!opts.quiet) console.log(`  ✓ [${r.test.suite}] ${r.test.name}`);
      } else {
        console.error(`  ✗ [${r.test.suite}] ${r.test.name}`);
        console.error(`    ${r.err && r.err.stack ? r.err.stack : r.err}`);
      }
    };

    // Reihenfolge wie bisher: synchrone Bestands-Tests in einem Zug, dann asynchrone, dann modulare Suiten
    const legacySync = selected.filter(t => t.kind === "legacy-sync");
    const legacyAsync = selected.filter(t => t.kind === "legacy-async");
    const modern = selected.filter(t => t.kind === "modern");
    let bailed = false;
    const pending = [];
    for (const t of legacySync) {
      currentName = t.name;
      const savedRandom = Math.random;
      Math.random = iso.createRng(iso.hashSeed(opts.seed, t.suite, t.name));
      const t0 = process.hrtime.bigint();
      let err = null;
      try { t.fn(); } catch (e) { err = e; } finally { Math.random = savedRandom; }
      pending.push({ test: t, ok: !err, err, ms: Number(process.hrtime.bigint() - t0) / 1e6 });
      if (err && opts.bail) { bailed = true; break; }
    }
    pending.forEach(report);
    if (!bailed) {
      for (const t of [...legacyAsync, ...modern]) {
        currentName = t.name;
        const r = await runOne(t);
        report(r);
        if (!r.ok && opts.bail) { bailed = true; break; }
      }
    }
    currentName = "";

    const totalMs = Number(process.hrtime.bigint() - started) / 1e6;
    const failed = results.filter(r => !r.ok);
    if (opts.worker) {
      finished = true;
      const payload = results.map(r => ({
        suite: r.test.suite,
        name: r.test.name,
        ok: r.ok,
        ms: r.ms,
        errText: r.ok ? null : (r.err && r.err.stack ? String(r.err.stack) : String(r.err))
      }));
      if (typeof process.send === "function") {
        await new Promise(resolve => process.send({ type: "done", results: payload }, resolve));
      }
      flushAndExit(failed.length > 0 || bailed ? 1 : 0);
      return;
    }
    if (opts.timing) {
      console.log("\nLangsamste Tests:");
      [...results].sort((a, b) => b.ms - a.ms).slice(0, 10)
        .forEach(r => console.log(`  ${formatSeconds(r.ms).padStart(8)}  [${r.test.suite}] ${r.test.name}`));
    }
    const suiteCount = new Set(results.map(r => r.test.suite)).size;
    const scope = [
      `Tier ${opts.tier}`,
      opts.suites ? `Suiten ${opts.suites.join(",")}` : `${suiteCount} Suiten`,
      opts.filter ? `Filter "${opts.filter}"` : null,
      formatSeconds(totalMs),
      `Seed ${opts.seed}${opts.seedWasRandom ? " (zufällig)" : ""}`
    ].filter(Boolean).join(" · ");
    finished = true;
    if (failed.length > 0) {
      console.error(`\n✗ ${failed.length} von ${results.length} Logik-Tests fehlgeschlagen (${scope}).`);
      const first = failed[0].test;
      console.error(`  Erneut prüfen: node scripts/run-tests.js --tier=${opts.tier} --seed=${opts.seed} --suite=${first.suite} --filter=${JSON.stringify(first.name.slice(0, 40))}`);
      flushAndExit(1);
      return;
    }
    if (bailed) {
      console.error("\n✗ Abgebrochen (--bail).");
      flushAndExit(1);
      return;
    }
    console.log(`✓ ${results.length} Logik-Tests bestanden (${scope}).`);
    flushAndExit(0);
  }

  return { opts, setLegacySuite, addLegacy, loadSuiteFiles, run, isolation, tests };
}

/**
 * Startet Suiten bei breiten Läufen (ohne --list/--filter/--bail/--tier=deep) auf mehreren Worker-Prozessen,
 * bevor die App-Sandbox im Elternprozess überhaupt geladen werden muss. Gibt true zurück, wenn parallel gelaufen wird.
 */
function maybeRunParallel(runnerPath, argv = process.argv.slice(2)) {
  let opts;
  try {
    opts = parseCli(argv);
  } catch (err) {
    console.error(err.message);
    process.exit(2);
  }
  if (opts.help) {
    console.log(USAGE);
    process.exit(0);
  }
  if (opts.worker || opts.list || opts.filter || opts.bail || opts.tier === "deep") return false;

  const known = Object.keys(SUITES);
  if (opts.suites) {
    const unknown = opts.suites.filter(entry => !known.some(s => suiteMatches(s, entry)));
    if (unknown.length > 0) {
      console.error(`Unbekannte Suite(n): ${unknown.join(", ")}\nVerfügbar: ${known.join(", ")}`);
      process.exit(2);
    }
  }
  const targetSuites = known.filter(s =>
    s !== "deep" &&
    (!opts.suites || opts.suites.some(entry => suiteMatches(s, entry)))
  );

  const envJobs = Number.parseInt(process.env.LAUSCHER_TEST_JOBS || "", 10);
  const autoJobs = Number.isFinite(envJobs) && envJobs >= 1
    ? envJobs
    : Math.min(MAX_DEFAULT_JOBS, Math.max(1, os.cpus().length));
  const jobCount = Math.min(opts.jobs ?? autoJobs, targetSuites.length);
  if (jobCount <= 1 || targetSuites.length < 4) return false;

  // LPT-Scheduling: rechenintensive Suiten zuerst auf die Worker mit der geringsten Gesamtlast verteilen
  const buckets = Array.from({ length: jobCount }, () => ({ load: 0, suites: [] }));
  const weighted = [...targetSuites].sort((a, b) => (SUITE_WEIGHTS[b] || 2) - (SUITE_WEIGHTS[a] || 2) || a.localeCompare(b));
  for (const name of weighted) {
    buckets.sort((a, b) => a.load - b.load);
    buckets[0].suites.push(name);
    buckets[0].load += SUITE_WEIGHTS[name] || 2;
  }

  const started = process.hrtime.bigint();
  const suiteOrder = new Map(known.map((s, i) => [s, i]));
  const spawnWorker = (suites) => new Promise((resolve) => {
    const args = [
      "--worker",
      `--tier=${opts.tier}`,
      `--seed=${opts.seed}`,
      `--suite=${suites.join(",")}`,
      "--jobs=1"
    ];
    if (opts.quiet) args.push("--quiet");
    if (opts.timing) args.push("--timing");
    const child = childProcess.fork(runnerPath, args, {
      cwd: process.cwd(),
      env: process.env,
      stdio: ["ignore", "pipe", "pipe", "ipc"]
    });
    let doneMsg = null;
    let out = "";
    let err = "";
    child.stdout.on("data", (d) => { out += d; });
    child.stderr.on("data", (d) => { err += d; });
    child.on("message", (msg) => {
      if (msg && msg.type === "done") doneMsg = msg;
    });
    child.on("close", (code, signal) => {
      resolve({ suites, code, signal, doneMsg, out, err });
    });
  });

  Promise.all(buckets.map(b => spawnWorker(b.suites))).then((workerResults) => {
    const crashed = workerResults.filter(w => !w.doneMsg);
    if (crashed.length > 0) {
      for (const w of crashed) {
        console.error(`✗ Test-Worker abgebrochen (Exit ${w.code}${w.signal ? `, Signal ${w.signal}` : ""}, Suiten: ${w.suites.join(",")})`);
        if (w.err.trim()) console.error(w.err.trim());
        if (w.out.trim()) console.error(w.out.trim());
      }
      flushAndExit(1);
      return;
    }

    const results = workerResults.flatMap(w => w.doneMsg.results);
    results.sort((a, b) => (suiteOrder.get(a.suite) ?? 999) - (suiteOrder.get(b.suite) ?? 999));

    if (results.length === 0) {
      console.error(`✗ Keine Tests für diese Auswahl (Tier ${opts.tier}${opts.suites ? `, Suiten ${opts.suites.join(",")}` : ""}).`);
      flushAndExit(1);
      return;
    }

    for (const r of results) {
      if (r.ok) {
        if (!opts.quiet) console.log(`  ✓ [${r.suite}] ${r.name}`);
      } else {
        console.error(`  ✗ [${r.suite}] ${r.name}`);
        console.error(`    ${r.errText}`);
      }
    }

    const totalMs = Number(process.hrtime.bigint() - started) / 1e6;
    const failed = results.filter(r => !r.ok);
    if (opts.timing) {
      console.log("\nLangsamste Tests:");
      [...results].sort((a, b) => b.ms - a.ms).slice(0, 10)
        .forEach(r => console.log(`  ${formatSeconds(r.ms).padStart(8)}  [${r.suite}] ${r.name}`));
    }
    const suiteCount = new Set(results.map(r => r.suite)).size;
    const scope = [
      `Tier ${opts.tier}`,
      opts.suites ? `Suiten ${opts.suites.join(",")}` : `${suiteCount} Suiten`,
      formatSeconds(totalMs),
      `Seed ${opts.seed}${opts.seedWasRandom ? " (zufällig)" : ""}`
    ].filter(Boolean).join(" · ");

    if (failed.length > 0) {
      console.error(`\n✗ ${failed.length} von ${results.length} Logik-Tests fehlgeschlagen (${scope}).`);
      const first = failed[0];
      console.error(`  Erneut prüfen: node scripts/run-tests.js --tier=${opts.tier} --seed=${opts.seed} --suite=${first.suite} --filter=${JSON.stringify(first.name.slice(0, 40))}`);
      flushAndExit(1);
      return;
    }
    console.log(`✓ ${results.length} Logik-Tests bestanden (${scope}).`);
    flushAndExit(0);
  }).catch((err) => {
    console.error(err && err.stack ? err.stack : err);
    flushAndExit(1);
  });
  return true;
}

module.exports = { createHarness, maybeRunParallel, parseCli, TIER_RANK, SUITES, TIERS };
