// Nur Tier „deep“ (vor Releases): Läufe in eigenen Node-Prozessen.
//  • Suite-Unabhängigkeit: jede Suite besteht allein – deckt Tests auf, die (unbemerkt) vom Zustand früherer Suiten leben.
//  • Zeitzonen-Matrix: datumsabhängige Suiten bestehen in östlichen/westlichen/extremen Zeitzonen (Node liest TZ beim Start).
//  • Tuner-Tonhöhe: scripts/check-audio-pitch.js (synthetische Sweeps, ±5 Cent) – ohne Browser.
// Die Kindprozesse laufen mit --tier=standard; dadurch startet dort keine weitere Deep-Suite (keine Rekursion).
"use strict";

const childProcess = require("node:child_process");
const os = require("node:os");
const { SUITES } = require("./lib/suites.js");

// Bekannte Zeitzonen-Abhängigkeiten von Bestandstests (Auftrag: Bestandstests unverändert lassen) – mit Begründung.
// Schlüssel „suite|Testname“ → Zonen, in denen der Test scheitern darf. Veraltete Einträge meldet der Test selbst.
const TZ_KNOWN_FAILURES = new Map([
  ["progress|Wiederholungsprüfung: bestanden ab 80 %, fällig nach 30 → 90 → 180 Tagen", {
    zones: ["America/Los_Angeles", "Pacific/Pago_Pago"],
    reason: "Bestandstest in scripts/run-tests.js baut Zeitstempel als 01:00 UTC eines UTC-Tages (ms = d * 86400000 + 3600000) – " +
      "westlich von UTC ist das lokal noch der Vortag. deriveExamRefreshFromHistory zählt seit dem Fix korrekt lokale Kalendertage " +
      "(Regression in profile.test.js); der Test setzt UTC-Tag = lokaler Tag voraus. Robust wäre ein Zeitstempel zur lokalen Mittagszeit."
  }]
]);
// Zeitzone → erwarteter getTimezoneOffset() am 1. Januar (Kontrolle, dass der Kindprozess wirklich dort läuft)
const TIMEZONES = { "Europe/Berlin": -60, "America/Los_Angeles": 480, "Asia/Kolkata": -330, "Pacific/Kiritimati": -840, "Pacific/Pago_Pago": 660 };

module.exports = (t) => {
  const { assert, path, ROOT } = t;
  const RUNNER = path.join(ROOT, "scripts/run-tests.js");
  const seed = t.harnessOpts && Number.isFinite(t.harnessOpts.seed) ? t.harnessOpts.seed : 1;

  function spawn(args, env = {}) {
    return new Promise((resolve) => {
      const child = childProcess.spawn(process.execPath, args, { cwd: ROOT, env: { ...process.env, ...env } });
      let out = "";
      child.stdout.on("data", (d) => { out += d; });
      child.stderr.on("data", (d) => { out += d; });
      const timer = setTimeout(() => child.kill("SIGKILL"), 180000);
      child.on("close", (code) => { clearTimeout(timer); resolve({ code, out }); });
    });
  }

  async function pool(jobs, limit = Math.max(2, Math.min(4, os.cpus().length))) {
    const results = new Array(jobs.length);
    let next = 0;
    await Promise.all(Array.from({ length: limit }, async () => {
      while (next < jobs.length) {
        const i = next++;
        results[i] = await jobs[i]();
      }
    }));
    return results;
  }

  const tail = (text, n = 8) => text.trim().split("\n").slice(-n).join("\n    ");

  t.suite("deep");

  t.test("Suite-Unabhängigkeit: jede Suite besteht allein im eigenen Prozess (Tier standard, gleicher Seed)", { tier: "deep", isolate: false, realTime: true, timeoutMs: 900000 }, async () => {
    const names = Object.keys(SUITES).filter(n => n !== "deep");
    const results = await pool(names.map(name => () => spawn([RUNNER, "--tier=standard", `--suite=${name}`, `--seed=${seed}`, "--quiet"]).then(r => ({ name, ...r }))));
    const failed = results.filter(r => r.code !== 0).map(r => `${r.name} (Exit ${r.code}):\n    ${tail(r.out)}`);
    assert.deepStrictEqual(failed, [], `Suiten, die allein scheitern:\n${failed.join("\n")}`);
  });

  t.test("Zeitzonen-Matrix: alle Suiten bestehen in Berlin, Los Angeles, Kolkata (+5:30), Kiritimati (+14) & Pago Pago (−11) – bis auf die begründete Allowlist", { tier: "deep", isolate: false, realTime: true, timeoutMs: 900000 }, async () => {
    // Der Runner setzt TZ beim Start auf LAUSCHER_TEST_TZ (Standard Europe/Berlin) – deshalb diese Variable setzen
    const zones = Object.keys(TIMEZONES);
    const harnessPath = JSON.stringify(path.join(ROOT, "scripts/tests/lib/harness.js"));
    const probes = await pool(zones.map(tz => () => spawn(["-e", `require(${harnessPath}); process.stdout.write(String(new Date(2026, 0, 1).getTimezoneOffset()))`], { LAUSCHER_TEST_TZ: tz })
      .then(r => ({ tz, offset: Number(r.out.trim()) }))));
    const wrongTz = probes.filter(p => p.offset !== TIMEZONES[p.tz]).map(p => `${p.tz}: Offset ${p.offset} statt ${TIMEZONES[p.tz]}`);
    assert.deepStrictEqual(wrongTz, [], `Kindprozesse laufen nicht in der gewünschten Zeitzone:\n${wrongTz.join("\n")}`);
    const jobs = zones.map(tz => () => spawn([RUNNER, "--tier=standard", `--seed=${seed}`, "--quiet"], { LAUSCHER_TEST_TZ: tz }).then(r => ({ tz, ...r })));
    const results = await pool(jobs);
    const problems = [];
    const usedAllowlist = new Set();
    for (const r of results) {
      const failedTests = [...r.out.matchAll(/^\s*✗ \[([^\]]+)\] (.+)$/gm)].map(m => `${m[1]}|${m[2].trim()}`);
      const unexpected = failedTests.filter(key => {
        const known = TZ_KNOWN_FAILURES.get(key);
        if (known && known.zones.includes(r.tz)) { usedAllowlist.add(`${key}@${r.tz}`); return false; }
        return true;
      });
      if (unexpected.length) problems.push(`LAUSCHER_TEST_TZ=${r.tz}: ${unexpected.join("; ")}\n    ${tail(r.out)}`);
      else if (r.code !== 0 && !failedTests.length) problems.push(`LAUSCHER_TEST_TZ=${r.tz}: Exit ${r.code} ohne Testfehler\n    ${tail(r.out)}`);
    }
    const stale = [];
    for (const [key, { zones: z }] of TZ_KNOWN_FAILURES) for (const tz of z) if (!usedAllowlist.has(`${key}@${tz}`)) stale.push(`${key} @ ${tz}`);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
    assert.deepStrictEqual(stale, [], `Allowlist-Einträge, die nicht mehr scheitern (entfernen): ${stale.join(", ")}`);
  });

  t.test("Tuner-Tonhöhe: synthetische Sweeps 44,1/48 kHz (scripts/check-audio-pitch.js) bleiben unter 5 Cent", { tier: "deep", isolate: false, realTime: true, timeoutMs: 120000 }, async () => {
    const r = await spawn([path.join(ROOT, "scripts/check-audio-pitch.js")]);
    assert.strictEqual(r.code, 0, `check-audio-pitch.js: Exit ${r.code}\n    ${tail(r.out.split("\n").filter(l => !/^sweep,/.test(l)).join("\n"))}`);
    const rows = r.out.split("\n").filter(l => l.startsWith("sweep,"));
    assert.ok(rows.length >= 800, `nur ${rows.length} Sweep-Messungen`);
  });
};
