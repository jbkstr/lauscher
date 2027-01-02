/**
 * Abgleich zwischen Geräten (js/device-sync.js, js/sync-merge.js) gegen den echten Server-Code aus .github/cloudflare.
 * Jedes „Gerät“ hat einen eigenen Speicher, dazwischen liegt nur, was die Ablage bekommt: verschlüsselte Blöcke.
 */
"use strict";

const path = require("path");
const { pathToFileURL } = require("url");
const { scanValue } = require("./lib/invariants.js");

module.exports = (t) => {
  const { assert, sb, getLex, ROOT } = t;
  const plain = value => JSON.parse(JSON.stringify(value));
  const DAY = "2026-03-17";
  const SYNC_KEY = getLex("DEVICE_SYNC_STORAGE_KEY");

  /** Nach jedem Test setzt die Isolation die Sandbox zurück */
  const stub = (name, value) => { sb[name] = value; };

  t.suite("device-sync");

  /** Ablage wie auf lauscher.app: je Kanal ein SyncChannel mit eigenem Speicher */
  async function createServer() {
    const { default: worker, SyncChannel } = await import(pathToFileURL(path.join(ROOT, ".github/cloudflare/worker.js")).href);
    const channels = new Map();
    const createStorage = () => {
      const data = new Map();
      let alarm = null;
      return {
        data,
        get: async key => data.get(key),
        put: async entries => { Object.entries(entries).forEach(([k, v]) => data.set(k, v)); },
        deleteAll: async () => data.clear(),
        getAlarm: async () => alarm,
        setAlarm: async ts => { alarm = ts; },
        deleteAlarm: async () => { alarm = null; }
      };
    };
    const namespace = {
      idFromName: name => name,
      get(name) {
        if (!channels.has(name)) channels.set(name, createStorage());
        const channel = new SyncChannel({ storage: channels.get(name) });
        return { fetch: request => channel.fetch(request), alarm: () => channel.alarm() };
      }
    };
    const places = [];
    const env = { SYNC_CHANNELS: { jurisdiction: place => { places.push(place); return namespace; } }, ASSETS: { fetch: async () => new Response("Seite", { status: 404 }) } };
    const server = {
      online: true,
      requests: [],
      channels,
      places,
      namespace,
      /** Läuft vor dem nächsten PUT, um ein anderes Gerät dazwischen zu schieben */
      beforePut: null,
      async fetch(url, options = {}) {
        if (!server.online) throw new TypeError("offline");
        const method = options.method || "GET";
        if (method === "PUT" && server.beforePut) {
          const hook = server.beforePut;
          server.beforePut = null;
          await hook();
        }
        server.requests.push(`${method} ${url}`);
        const headers = { ...options.headers, ...(options.body ? { "Content-Length": String(options.body.length) } : {}) };
        return worker.fetch(new Request(new URL(url, "https://lauscher.app"), { method, headers, body: options.body ? Uint8Array.from(options.body) : undefined }), env, {});
      }
    };
    return server;
  }

  /** use(name) macht ein Gerät aktiv, sync(name) gleicht es ab */
  async function createDevices(ctx, names) {
    const server = await createServer();
    const state = ctx.resetAppState();
    const globals = { crypto: globalThis.crypto, CompressionStream, DecompressionStream, Blob, Response, TextDecoder, AbortController,
      Uint8Array, fetch: (...args) => server.fetch(...args), isDeviceSyncAvailable: () => true };
    for (const [key, value] of Object.entries(globals)) stub(key, value);
    const keys = [getLex("PERSONAL_PROFILE_STORAGE_KEY"), SYNC_KEY, getLex("PRACTICE_STATS_STORAGE_KEY")];
    const stored = Object.fromEntries(names.map(n => [n, [null, null, "on"]]));
    let active = null;
    const save = () => {
      if (active) stored[active] = keys.map(key => sb.localStorage.getItem(key));
    };
    const d = {
      state,
      server,
      use(name) {
        save();
        active = name;
        sb.notePersistedProfileRaw(null);
        keys.forEach((key, i) => stored[name][i] === null ? sb.localStorage.removeItem(key) : sb.localStorage.setItem(key, stored[name][i]));
        state.profile = sb.loadUserProfile();
        return state.profile;
      },
      change(name, fn) {
        const profile = d.use(name);
        fn(profile);
        assert.ok(sb.saveUserProfile(state.profile));
      },
      practise(name, tasks) {
        d.change(name, profile => {
          const s = profile.achievements.stats;
          const ts = Date.parse(`${DAY}T12:00:00`);
          sb.addPracticeDayCount(s, tasks, ts);
          sb.addPracticeDaySeconds(s, tasks * 10, ts);
          sb.addPracticeDay(s, ts);
          s.solvedCount += tasks;
        });
      },
      count: name => d.use(name).achievements.stats.practiceDayCounts[DAY] || 0,
      async start(name) {
        d.use(name);
        const done = await sb.runDeviceSync({ manual: true, create: true, sync: { code: sb.createDeviceSyncCode(), revision: 0, statsEpoch: 0, base: null } });
        assert.equal(done.result, "ok");
        d.code = sb.readDeviceSyncState().code;
      },
      async join(name, code = d.code) {
        d.use(name);
        return sb.runDeviceSync({ manual: true, sync: { code, revision: 0, statsEpoch: 0, base: null } });
      },
      async sync(name, expected = "ok") {
        d.use(name);
        const done = await sb.runDeviceSync();
        assert.equal(done.result, expected, name);
      },
      puts: () => server.requests.filter(r => r.startsWith("PUT")).length
    };
    return d;
  }

  const addMix = (id, title) => profile => profile.mixes.push(sb.sanitizeMixEntry({ id, title, updatedAt: 1000, steps: [{ mode: "solfege", level: 1, limitType: "tasks", limitValue: 5 }] }));
  const mixTitles = profile => plain(profile.mixes).map(m => m.title).filter(title => !["Morgen-Warmup", "Intervall-Fokus", "Timing & Blindflug"].includes(title)).sort();

  t.test("Code: Eingabe, Link und ganze Nachricht, verwechselte Zeichen, Müll", { tier: "fast" }, () => {
    stub("crypto", globalThis.crypto);
    const code = sb.createDeviceSyncCode();
    assert.match(code, /^[0-9A-HJKMNP-TV-Z]{24}$/);
    assert.notEqual(code, sb.createDeviceSyncCode());
    const shown = sb.formatDeviceSyncCode(code);
    assert.match(shown, /^(?:[0-9A-Z]{4}-){5}[0-9A-Z]{4}$/);
    for (const text of [code, shown, shown.toLowerCase(), ` ${code.replace(/(.{4})/g, "$1 ")}`, `Hier: ${sb.getDeviceSyncLink(code)} bis gleich`]) {
      assert.equal(sb.readDeviceSyncCode(text), code, text);
    }
    assert.equal(sb.readDeviceSyncCode("OIL0-0000-0000-0000-0000-0000"), "011000000000000000000000");
    for (const text of ["", "abc", `${code}X`, "U".repeat(24), "https://lauscher.app/#set=c=e1", null]) assert.equal(sb.readDeviceSyncCode(text), "", String(text));
    assert.ok(sb.renderQrCodeSvg(sb.getDeviceSyncLink(code)).startsWith("<svg"));
  });

  t.test("Zwei Geräte: alles kommt an, nichts doppelt, und ohne Änderung wird nichts geschrieben", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    d.practise("handy", 10);
    d.change("handy", profile => { profile.name = "Alex"; profile.instruments = ["Gitarre"]; profile.levelStats["solfege:1"] = [20, 1023, 20500, 2, 1, 0, 20530, 0]; addMix("mix_a", "Vom Handy")(profile); });
    d.practise("tablet", 15);
    d.change("tablet", addMix("mix_b", "Vom Tablet"));
    await d.start("handy");
    assert.equal((await d.join("tablet")).result, "ok");
    assert.equal(d.count("tablet"), 25);
    assert.equal(d.state.profile.name, "Alex", "Name vom ersten Gerät");
    assert.deepEqual(plain(d.state.profile.levelStats["solfege:1"]).slice(0, 5), [20, 1023, 20500, 2, 1]);
    assert.deepEqual(mixTitles(d.state.profile), ["Vom Handy", "Vom Tablet"]);
    await d.sync("handy");
    assert.equal(d.count("handy"), 25);
    assert.deepEqual(mixTitles(d.state.profile), ["Vom Handy", "Vom Tablet"]);
    const puts = d.puts();
    for (const name of ["tablet", "handy", "tablet", "handy"]) await d.sync(name);
    assert.equal(d.puts(), puts, "kein Hin und Her");
    d.practise("handy", 1);
    d.practise("tablet", 2);
    for (const name of ["handy", "tablet", "handy"]) await d.sync(name);
    assert.deepEqual([d.count("handy"), d.count("tablet")], [28, 28]);
    assert.ok(d.server.places.every(place => place === "eu"));
  });

  t.test("Löschen und Ändern gilt überall, auch bei Themes, Stufen und Prüfungen", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    const theme = sb.sanitizeCustomThemeEntry({ name: "Blau", colors: { bgBase: "#102030" }, updatedAt: 1000 }, 0);
    d.change("handy", profile => {
      addMix("mix_a", "Alt")(profile);
      addMix("mix_b", "Bleibt")(profile);
      profile.customThemes[0] = theme;
      profile.levelStats["solfege:1"] = [20, 1023, 20500, 2, 1, 0, 20530, 0];
      profile.examHistory = sb.sanitizeExamHistoryArray([{ id: "exam_1", categoryKey: Object.keys(getLex("EXAM_CATEGORY_LEVELS"))[0], completedAt: 1000, percent: 90 }]);
    });
    assert.equal(d.state.profile.examHistory.length, 1);
    await d.start("handy");
    await d.join("tablet");
    assert.deepEqual([d.state.profile.examHistory.length, d.state.profile.customThemes.filter(Boolean).length], [1, 1]);

    d.change("tablet", profile => {
      const mix = profile.mixes.find(m => m.title === "Alt");
      Object.assign(mix, { title: "Neu", updatedAt: 2000 });
      profile.customThemes = [null, null, null];
      profile.examHistory = [];
      delete profile.levelStats["solfege:1"];
      profile.weeklyGoalDays = 3;
    });
    await d.sync("tablet");
    await d.sync("handy");
    assert.deepEqual(mixTitles(d.state.profile), ["Bleibt", "Neu"]);
    assert.deepEqual([d.state.profile.examHistory.length, d.state.profile.customThemes.filter(Boolean).length, d.state.profile.weeklyGoalDays], [0, 0, 3]);
    assert.equal(d.state.profile.levelStats["solfege:1"], undefined, "zurückgesetzte Stufe kommt nicht wieder");

    // Gleichzeitig: hier gelöscht, dort geändert → die Änderung bleibt
    d.change("handy", profile => { profile.mixes = profile.mixes.filter(m => m.title !== "Bleibt"); });
    d.change("tablet", profile => { Object.assign(profile.mixes.find(m => m.title === "Bleibt"), { title: "Geändert", updatedAt: 3000 }); });
    for (const name of ["handy", "tablet", "handy"]) await d.sync(name);
    assert.deepEqual(mixTitles(d.use("handy")), ["Geändert", "Neu"]);
    assert.deepEqual(mixTitles(d.use("tablet")), ["Geändert", "Neu"]);
  });

  t.test("Volle Listen: Was auf einem Gerät keinen Platz hat, bleibt für die anderen erhalten", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    const max = getLex("MIXES_MAX");
    for (const name of ["handy", "tablet"]) {
      d.change(name, profile => {
        profile.mixes = [];
        for (let i = 0; i < max; i++) addMix(`mix_${name}_${i}`, `${name} ${i}`)(profile);
      });
    }
    await d.start("handy");
    assert.equal((await d.join("tablet")).skipped, max);
    for (const name of ["handy", "tablet", "handy"]) await d.sync(name);
    assert.ok(mixTitles(d.use("handy")).every(title => title.startsWith("handy")));
    assert.equal(d.state.profile.mixes.length, max);
    d.change("handy", profile => { profile.mixes.pop(); });
    await d.sync("handy");
    assert.equal(d.use("tablet").mixes.length, max);
    assert.equal(mixTitles(d.use("handy")).filter(title => title.startsWith("tablet")).length, 1, "frei gewordener Platz wird gefüllt");
  });

  t.test("Übungsstatistik: ausgeschaltet bleibt ausgeschaltet, Löschen gilt überall, „Rückgängig“ auch", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    d.practise("handy", 10);
    d.change("handy", profile => { profile.levelStats["solfege:1"] = [200, 1023, 20500, 9, 1, 0, 20530, 0]; });
    await d.start("handy");
    d.use("tablet");
    sb.storePracticeStatsChoice(false);
    await d.join("tablet");
    assert.equal(sb.hasStoredPracticeStats(d.state.profile), false);
    d.change("tablet", profile => { profile.levelStats["solfege:1"][1] = 511; });
    await d.sync("tablet");
    await d.sync("handy");
    assert.equal(d.count("handy"), 10, "die Statistik der anderen bleibt in der Ablage");
    assert.deepEqual(plain(d.state.profile.levelStats["solfege:1"]).slice(0, 2), [200, 511]);

    d.use("tablet");
    sb.storePracticeStatsChoice(true);
    await d.sync("tablet");
    assert.equal(d.count("tablet"), 10);
    let undo = null;
    stub("showUndoToast", (_msg, onUndo) => { undo = onUndo; });
    d.use("handy");
    assert.ok(sb.deletePracticeStats());
    await d.sync("handy");
    await d.sync("tablet");
    assert.equal(d.count("tablet"), 0, "auch auf dem anderen Gerät gelöscht");
    d.practise("tablet", 3);
    await d.sync("tablet");
    await d.sync("handy");
    assert.equal(d.count("handy"), 3);
    d.use("handy");
    assert.ok(sb.deletePracticeStats());
    undo();
    await d.sync("handy");
    await d.sync("tablet");
    assert.deepEqual([d.count("handy"), d.count("tablet")], [3, 3]);
  });

  t.test("Während einer Übung wird Fremdes nicht übernommen, Eigenes aber abgegeben", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    await d.start("handy");
    await d.join("tablet");
    d.state.currentView = "exercise";
    d.practise("handy", 4);
    await d.sync("handy");
    d.practise("handy", 1);
    await d.sync("handy");
    d.change("tablet", addMix("mix_t", "Vom Tablet"));
    await d.sync("tablet", "busy");
    d.state.currentView = "home";
    await d.sync("tablet");
    assert.equal(d.count("tablet"), 5);
    assert.deepEqual(mixTitles(d.state.profile), ["Vom Tablet"]);
  });

  t.test("Regelmäßig: holt Fremdes von selbst, fragt beim Üben gar nicht erst an und lässt sich abschalten", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    await d.start("handy");
    await d.join("tablet");
    const requests = () => d.server.requests.length;
    const poll = async ({ due = true } = {}) => {
      getLex(`_deviceSyncLastTry = ${due ? 0 : Date.now()}; pollDeviceSync()`);
      await getLex("_deviceSyncRun");
    };
    const addFromPhone = async id => {
      d.change("handy", addMix(id, id));
      await d.sync("handy");
      d.use("tablet");
    };

    await addFromPhone("mix_a");
    let before = requests();
    assert.equal(getLex("DEVICE_SYNC_POLL_MS"), 10 * 60000, "Hintergrund-Abgleich läuft alle zehn Minuten");
    await poll({ due: false });
    assert.equal(requests(), before, "erst nach zehn Minuten wieder");
    for (const view of ["exercise", "warmup"]) {
      d.state.currentView = view;
      await poll();
      assert.equal(requests(), before, view);
    }
    d.state.currentView = "home";
    await poll();
    assert.equal(requests(), before + 1);
    assert.deepEqual(mixTitles(d.state.profile), ["mix_a"]);

    // Der Schalter gilt auch nach einem Abgleich von Hand weiter und lässt sich wieder einschalten
    await addFromPhone("mix_b");
    sb.setDeviceSyncAuto(false);
    before = requests();
    await poll();
    assert.ok(sb.saveUserProfile(d.state.profile));
    assert.equal(getLex("_deviceSyncTimer"), null);
    assert.equal(requests(), before);
    assert.equal((await sb.runDeviceSync({ manual: true })).result, "ok");
    assert.equal(mixTitles(d.state.profile).length, 2);
    assert.equal(sb.readDeviceSyncState().auto, false);
    await addFromPhone("mix_c");
    sb.setDeviceSyncAuto(true);
    await getLex("_deviceSyncRun");
    assert.equal(sb.isDeviceSyncAuto(), true);
    assert.equal(mixTitles(d.state.profile).length, 3);
  });

  t.test("Was während eines Abgleichs gespeichert wird, geht danach auch mit", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy"]);
    stub("setTimeout", () => 7); // Kennung eines Timers, der hier nie abläuft
    await d.start("handy");
    const changeDuringPut = id => {
      d.change("handy", addMix(`${id}_1`, `${id} 1`));
      d.server.beforePut = async () => { addMix(`${id}_2`, `${id} 2`)(d.state.profile); sb.saveUserProfile(d.state.profile); };
    };
    changeDuringPut("mix_a");
    assert.equal((await sb.runDeviceSync()).result, "ok");
    assert.ok(getLex("_deviceSyncTimer"), "sichtbar: gleich wieder vorgemerkt");
    assert.equal((await sb.runDeviceSync()).result, "ok");
    assert.equal(getLex("_deviceSyncTimer"), null, "nichts mehr offen");

    changeDuringPut("mix_b");
    const before = d.puts();
    sb.document.hidden = true;
    await sb.runDeviceSync();
    await getLex("_deviceSyncRun");
    sb.document.hidden = false;
    assert.equal(d.puts(), before + 2, "im Hintergrund sofort, der Timer liefe dort vielleicht nie ab");
    assert.equal(getLex("_deviceSyncRun"), null);
  });

  t.test("Überall beenden: ein Abgleich im selben Moment meldet keinen fremden Abbruch", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy"]);
    const toasts = [];
    stub("showAppToast", (_text, kind) => { toasts.push(kind); });
    await d.start("handy");
    const ending = sb.endDeviceSyncEverywhere();
    const meanwhile = sb.runDeviceSync();
    await ending;
    assert.equal((await meanwhile).result, "off");
    assert.deepEqual(toasts, ["success"]);
    assert.equal(sb.readDeviceSyncState(), null);
    assert.equal(getLex("_deviceSyncRun"), null);
  });

  t.test("Zu groß für den Server heißt „zu groß“, nicht „offline“", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy"]);
    await d.start("handy");
    d.change("handy", addMix("mix_a", "Neu"));
    sb.fetch = async (url, options) => options.method === "PUT" ? new Response(null, { status: 413 }) : d.server.fetch(url, options);
    assert.equal((await sb.runDeviceSync()).result, "too-large");
  });

  t.test("Gleichzeitiges Schreiben und Ausfälle verlieren nichts", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    await d.start("handy");
    await d.join("tablet");
    // Das Tablet schreibt genau zwischen Holen und Abgeben des Handys: sein Block ersetzt den bekannten Stand
    d.change("handy", addMix("mix_h", "Vom Handy"));
    const handyState = sb.localStorage.getItem(SYNC_KEY);
    const channel = [...d.server.channels.values()][0];
    d.change("tablet", addMix("mix_t", "Vom Tablet"));
    await d.sync("tablet");
    const [block, revision] = [channel.data.get("block"), channel.data.get("revision")];
    d.server.beforePut = async () => { channel.data.set("block", block); channel.data.set("revision", revision + 1); };
    await d.sync("handy");
    assert.notEqual(sb.localStorage.getItem(SYNC_KEY), handyState);
    assert.deepEqual(mixTitles(d.state.profile), ["Vom Handy", "Vom Tablet"]);

    d.server.online = false;
    d.change("handy", addMix("mix_o", "Offline"));
    await d.sync("handy", "offline");
    assert.ok(sb.readDeviceSyncState(), "bleibt verbunden");
    d.server.online = true;
    // Antwort ohne die Angabe der Ablage (z. B. Fehlerseite): Der Abgleich gilt nicht als beendet
    stub("fetch", async () => new Response("Not found", { status: 404 }));
    await d.sync("handy", "offline");
    assert.ok(sb.readDeviceSyncState());
    sb.fetch = (...args) => d.server.fetch(...args);
    await d.sync("handy");
    await d.sync("tablet");
    assert.deepEqual(mixTitles(d.state.profile), ["Offline", "Vom Handy", "Vom Tablet"]);
  });

  t.test("Die Ablage sieht nur Verschlüsseltes, Verändertes und Neueres wird nicht übernommen", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    d.change("handy", profile => { profile.name = "Geheimname"; });
    await d.start("handy");
    const [[name, storage]] = [...d.server.channels];
    const seen = Buffer.from(storage.data.get("block")).toString("latin1") + name + d.server.requests.join();
    for (const secret of ["Geheimname", "profile", d.code, sb.formatDeviceSyncCode(d.code)]) assert.ok(!seen.includes(secret), secret);
    assert.match(name, /^[A-Za-z0-9_-]{22}$/);

    const other = sb.createDeviceSyncCode();
    assert.equal((await d.join("tablet", other)).result, "unknown");
    assert.equal(sb.readDeviceSyncState(), null);
    const good = storage.data.get("block");
    const bad = new Uint8Array(good.slice(0));
    bad[bad.length - 1] ^= 1;
    storage.data.set("block", bad);
    assert.equal((await d.join("tablet")).result, "invalid");
    const newer = new Uint8Array(good.slice(0));
    newer[0] = 2;
    storage.data.set("block", newer);
    assert.equal((await d.join("tablet")).result, "newer");
    storage.data.set("block", good);
    assert.equal((await d.join("tablet")).result, "ok");
    assert.equal(d.state.profile.name, "Geheimname");
    assert.equal(sb.parseSharedState(JSON.stringify({ version: 1, schemaVersion: 999, profile: {}, lists: {} })).error, "newer");
    for (const junk of ["", "[]", "{}", "{\"profile\":1}"]) assert.equal(sb.parseSharedState(junk).error, "invalid", junk);
  });

  t.test("Beenden: überall löscht die Ablage, andere Geräte behalten ihren Stand und schreiben nichts zurück", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy", "tablet"]);
    d.change("handy", addMix("mix_a", "Bleibt"));
    await d.start("handy");
    await d.join("tablet");
    await sb.endDeviceSyncEverywhere();
    assert.equal(sb.readDeviceSyncState(), null);
    const storage = [...d.server.channels.values()][0];
    assert.equal(storage.data.size, 0);
    d.change("handy", addMix("mix_b", "Später"));
    await d.sync("handy", "ended");
    assert.equal(sb.readDeviceSyncState(), null);
    assert.equal(storage.data.size, 0);
    assert.deepEqual(mixTitles(d.state.profile), ["Bleibt", "Später"]);

    // Nach der Frist löscht sich der Kanal selbst
    await d.start("handy");
    const [name, fresh] = [...d.server.channels].pop();
    const days = (await fresh.getAlarm() - Date.now()) / 86400000;
    assert.ok(days > 364 && days <= 365, `Frist ${days} Tage`);
    await d.server.namespace.get(name).alarm();
    assert.equal(fresh.data.size, 0);
  });

  t.test("„Ersetzen“ und Zurücksetzen trennen das Gerät, sonst käme der alte Stand zurück", { tier: "fast" }, async (ctx) => {
    const d = await createDevices(ctx, ["handy"]);
    d.change("handy", addMix("mix_a", "Alt"));
    const backup = sb.exportUserProfileJSON();
    assert.ok(!backup.includes("lauschebaer_device_sync"));
    await d.start("handy");
    assert.ok(!sb.exportUserProfileJSON().includes(d.code), "Code steht in keiner Sicherung");
    const merging = sb.prepareProfileImport(backup);
    merging.merge = true;
    sb.finishProfileImport(merging);
    assert.ok(sb.readDeviceSyncState());
    sb.finishProfileImport(sb.prepareProfileImport(backup));
    assert.equal(sb.readDeviceSyncState(), null);
    await d.start("handy");
    sb.resetUserProfile();
    assert.equal(sb.readDeviceSyncState(), null);
  });

  t.test("Installierte Apps: volle Adresse, und der Server antwortet nur ihnen über die Herkunft hinweg", { tier: "fast" }, async (ctx) => {
    const channel = "abcdefghijklmnopqrstuv";
    assert.equal(sb.getDeviceSyncUrl(channel), `/sync/${channel}`);
    const d = await createDevices(ctx, ["app", "browser"]);
    sb.window.Capacitor = { isNativePlatform: () => true };
    try {
      assert.equal(sb.isDeviceSyncAvailable(), true);
      assert.equal(sb.getDeviceSyncUrl(channel), `https://lauscher.app/sync/${channel}`);
      await d.start("app");
      assert.match(d.server.requests.at(-1), /^PUT https:\/\/lauscher\.app\/sync\/[\w-]{22}$/);
    } finally {
      delete sb.window.Capacitor;
    }
    await d.join("browser");

    const ask = (origin, method, headers = {}) => d.server.fetch(`/sync/${channel}`, { method, headers: { ...(origin ? { Origin: origin } : {}), ...headers } });
    for (const origin of ["https://localhost", "capacitor://localhost"]) {
      const preflight = await ask(origin, "OPTIONS", { "Access-Control-Request-Method": "PUT", "Access-Control-Request-Headers": "sync-revision" });
      assert.equal(preflight.status, 204);
      assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), origin);
      assert.match(preflight.headers.get("Access-Control-Allow-Methods"), /PUT/);
      assert.match(preflight.headers.get("Access-Control-Allow-Headers"), /Sync-Revision/);
      const missing = await ask(origin, "GET");
      assert.deepEqual([missing.status, missing.headers.get("Access-Control-Allow-Origin"), missing.headers.get("Access-Control-Expose-Headers"), missing.headers.get("Sync-Revision")], [404, origin, "Sync-Revision", "0"]);
    }
    for (const origin of ["", "https://example.org", "http://localhost:8000", "https://localhost:8443", "null"]) {
      assert.equal((await ask(origin, "OPTIONS")).status, 405, origin);
      assert.equal((await ask(origin, "GET")).headers.has("Access-Control-Allow-Origin"), false, origin);
    }
  });

  t.test("Server: ungültige Anfragen", { tier: "fast" }, async () => {
    const server = await createServer();
    const url = "/sync/abcdefghijklmnopqrstuv";
    const status = async (target, options) => (await server.fetch(target, options)).status;
    const put = (revision, body = new Uint8Array(3)) => ({ method: "PUT", headers: revision === null ? {} : { "Sync-Revision": revision }, body });
    assert.equal(await status(url), 404);
    assert.equal(await status(url, put("1")), 404, "gelöschte Kanäle entstehen nicht neu");
    assert.equal(await status(url, put(null)), 400);
    assert.equal(await status(url, put("x")), 400);
    assert.equal(await status(url, { method: "PUT", headers: { "Sync-Revision": "0" } }), 400);
    assert.equal(await status(url, put("0", new Uint8Array(1024 * 1024 + 1))), 413);
    // Ohne Content-Length (Übertragung in Stücken) gelten dieselben Grenzen
    const chunked = size => server.namespace.get("abcdefghijklmnopqrstuv").fetch(new Request(`https://lauscher.app${url}`, {
      method: "PUT", headers: { "Sync-Revision": "0" }, duplex: "half",
      body: new Blob([new Uint8Array(size)]).stream()
    }));
    assert.equal((await chunked(1024 * 1024 + 1)).status, 413);
    assert.equal((await chunked(0)).status, 400);
    assert.equal((await chunked(3)).status, 201);
    assert.equal(await status(url, { method: "DELETE" }), 204);
    assert.equal(await status(url, put("0")), 201);
    assert.equal(await status(url, put("0")), 409);
    assert.equal(await status(url, { method: "POST" }), 405);
    for (const path of ["/sync/", "/sync/kurz", `${url}/x`, "/sync/../index.html"]) assert.equal(await status(path), 404, path);
  });

  t.test("Fuzzing: 3 Geräte mit zufälligen Änderungen, Konflikten & Offline-Phasen konvergieren stabil ohne Ping-Pong", { tier: "standard" }, async (ctx) => {
    const names = ["handy", "tablet", "desktop"];
    const examCategory = Object.keys(getLex("EXAM_CATEGORY_LEVELS"))[0];
    const rounds = ctx.iterations({ fast: 2, standard: 6, deep: 20 });

    for (let round = 0; round < rounds; round++) {
      const d = await createDevices(ctx, names);
      await d.start(names[0]);
      for (const name of names.slice(1)) assert.equal((await d.join(name)).result, "ok");

      let seq = 0;
      let stamp = 1000;
      let expectedTotal = 0;
      let statsReset = false;
      const steps = ctx.rng.int(10, 18);

      for (let step = 0; step < steps; step++) {
        const who = ctx.rng.pick(names);
        const r = ctx.rng();
        if (r < 0.25) {
          const n = ctx.rng.int(1, 4);
          d.practise(who, n);
          expectedTotal += n;
        } else if (r < 0.58) {
          stamp += 50;
          seq += 1;
          d.change(who, profile => {
            const pick = ctx.rng.int(0, 6);
            if (pick === 0) {
              profile.name = ctx.rng.pick(["Mira", "Alex", "Lina", ""]);
            } else if (pick === 1) {
              profile.weeklyGoalDays = ctx.rng.int(1, 7);
            } else if (pick === 2 && profile.mixes.length < getLex("MIXES_MAX")) {
              addMix(`fuzz_${who}_${seq}`, `Mix ${seq}`)(profile);
            } else if (pick === 3) {
              const custom = profile.mixes.filter(m => m.id.startsWith("fuzz_"));
              if (custom.length > 0) {
                const target = ctx.rng.pick(custom);
                if (ctx.rng() < 0.5) profile.mixes = profile.mixes.filter(m => m.id !== target.id);
                else Object.assign(target, { title: `Edit ${seq}`, updatedAt: stamp });
              }
            } else if (pick === 4) {
              const slot = ctx.rng.int(0, 2);
              profile.customThemes[slot] = ctx.rng() < 0.6
                ? sb.sanitizeCustomThemeEntry({ name: `T${seq}`, colors: { bgBase: `#${(0x183048 + seq * 13).toString(16).slice(0, 6)}` }, updatedAt: stamp }, slot)
                : null;
            } else if (pick === 5) {
              const node = ctx.rng.pick(["solfege:1", "solfege:2"]);
              if (ctx.rng() < 0.35) delete profile.levelStats[node];
              else profile.levelStats[node] = [10 + seq, 1023, 20500, 2, 1, 0, 20530, 0];
            } else {
              profile.examHistory = sb.sanitizeExamHistoryArray([
                { id: `ex_${who}_${seq}`, categoryKey: examCategory, completedAt: 1000 + stamp, percent: ctx.rng.int(60, 100) },
                ...profile.examHistory
              ]);
            }
          });
        } else if (r < 0.65) {
          // Statistik löschen (manchmal mit sofortigem Rückgängig)
          let undo = null;
          stub("showUndoToast", (_msg, fn) => { undo = fn; });
          d.use(who);
          if (sb.deletePracticeStats()) {
            // Sowohl Löschen als auch „Rückgängig“ erhöhen statsEpoch und setzen ältere ungesyncte Stände anderer Geräte zurück
            statsReset = true;
            if (ctx.rng() < 0.45 && undo) undo();
          }
        } else if (r < 0.73) {
          // Offline-Versuch darf Zustand nicht beschädigen oder Verbindung trennen
          d.server.online = false;
          await d.sync(who, "offline");
          assert.ok(sb.readDeviceSyncState(), `Runde ${round}: nach offline noch verbunden`);
          d.server.online = true;
        } else if (r < 0.80) {
          // Konkurrierendes Schreiben genau zwischen GET und PUT provozieren
          const rival = ctx.rng.pick(names.filter(n => n !== who));
          d.server.beforePut = async () => {
            const channel = [...d.server.channels.values()][0];
            const rev = channel.data.get("revision") || 0;
            channel.data.set("revision", rev + 1);
          };
          d.practise(rival, 1);
          expectedTotal += 1;
          await d.sync(who);
          d.server.beforePut = null;
        } else {
          await d.sync(who);
        }
      }

      d.server.online = true;
      d.server.beforePut = null;
      for (let pass = 0; pass < 3; pass++) {
        for (const name of names) await d.sync(name);
      }

      const putsBefore = d.puts();
      for (const name of names) await d.sync(name);
      assert.equal(d.puts(), putsBefore, `Runde ${round} (Seed ${ctx.seed}): kein Ping-Pong nach Konvergenz`);

      const snap = (name) => {
        const p = plain(d.use(name));
        assert.deepStrictEqual(scanValue(p, { label: `sync R${round} ${name}` }), []);
        return {
          count: p.achievements.stats.practiceDayCounts[DAY] || 0,
          solved: p.achievements.stats.solvedCount,
          name: p.name,
          goal: p.weeklyGoalDays,
          mixes: mixTitles(p),
          themes: p.customThemes.filter(Boolean).map(x => x.name).sort(),
          levels: Object.keys(p.levelStats).sort(),
          exams: p.examHistory.map(e => e.id)
        };
      };

      const ref = snap(names[0]);
      if (!statsReset) {
        assert.equal(ref.count, expectedTotal, `Runde ${round} (Seed ${ctx.seed}): count`);
        assert.equal(ref.solved, expectedTotal, `Runde ${round} (Seed ${ctx.seed}): solvedCount`);
      }
      for (const name of names.slice(1)) {
        assert.deepStrictEqual(snap(name), ref, `Runde ${round} (Seed ${ctx.seed}): Konvergenz ${name}`);
      }
    }
  });

  t.test("Fuzzing: Sync-Codes, Shared-State-Payloads & Server-Anfragen mit Müll/Mutation werfen nie", { tier: "fast" }, async (ctx) => {
    stub("crypto", globalThis.crypto);
    const server = await createServer();
    const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_/#=?&% \t\n\r\u0000\uD83C🎹OILU";
    const runs = ctx.iterations({ fast: 40, standard: 200, deep: 1000 });

    const randStr = (maxLen) => {
      let s = "";
      for (let k = ctx.rng.int(0, maxLen); k > 0; k--) s += alphabet[ctx.rng.int(0, alphabet.length - 1)];
      return s;
    };

    const randJunk = (depth = 0) => {
      const kind = ctx.rng.int(0, depth > 2 ? 4 : 7);
      if (kind === 0) return null;
      if (kind === 1) return ctx.rng() < 0.5;
      if (kind === 2) return ctx.rng.pick([0, -1, 1, 999, 1e12, -1e12, 1.5]);
      if (kind === 3) return randStr(24);
      if (kind === 4) return [];
      if (kind === 5) return Array.from({ length: ctx.rng.int(0, 5) }, () => randJunk(depth + 1));
      const obj = {};
      const keys = ["version", "schemaVersion", "statsEpoch", "profile", "lists", "name", "mixes", "__proto__", "constructor", "prototype"];
      for (let k = ctx.rng.int(0, 5); k > 0; k--) obj[ctx.rng.pick(keys)] = randJunk(depth + 1);
      return obj;
    };

    for (let i = 0; i < runs; i++) {
      // 1) Sync-Code-Parser: echter Code mutiert oder Zufalls-String
      const rawCode = i % 2 === 0
        ? (() => {
            const base = sb.formatDeviceSyncCode(sb.createDeviceSyncCode());
            const cut = ctx.rng.int(0, base.length);
            return base.slice(0, cut) + randStr(4) + base.slice(cut + ctx.rng.int(0, 3));
          })()
        : randStr(48);
      const parsedCode = sb.readDeviceSyncCode(rawCode);
      assert.ok(parsedCode === "" || /^[0-9A-HJKMNP-TV-Z]{24}$/.test(parsedCode), `Code #${i}: ${parsedCode}`);

      // 2) parseSharedState: kaputtes JSON oder zufälliges Objekt
      const rawJson = i % 3 === 0 ? randStr(80) : JSON.stringify(randJunk());
      const stateRes = sb.parseSharedState(rawJson);
      assert.ok(stateRes && typeof stateRes === "object", `State #${i}`);
      if (stateRes.error) {
        assert.ok(stateRes.error === "invalid" || stateRes.error === "newer", `Unerwarteter Fehlercode #${i}: ${stateRes.error}`);
      } else {
        assert.ok(stateRes.profile && typeof stateRes.profile === "object");
        assert.ok(stateRes.lists && typeof stateRes.lists === "object");
      }
      assert.strictEqual(({}).polluted, undefined, "kein Prototype-Pollution");
    }

    // 3) Server-Worker: zufällige Methoden, Pfade, Header & Bodies liefern nie 5xx oder Absturz
    const methods = ["GET", "PUT", "DELETE", "OPTIONS", "POST", "HEAD", "PATCH"];
    const serverRuns = ctx.iterations({ fast: 20, standard: 80, deep: 300 });
    for (let i = 0; i < serverRuns; i++) {
      const method = ctx.rng.pick(methods);
      const pathPart = ctx.rng() < 0.5 ? `/sync/${randStr(26).replace(/[\r\n?#%]/g, "a")}` : `/sync/abcdefghijklmnopqrstuv`;
      const headers = {};
      if (ctx.rng() < 0.5) headers["Sync-Revision"] = ctx.rng.pick(["0", "1", "-1", "abc", "", "99999999999999999999"]);
      if (ctx.rng() < 0.5) headers.Origin = ctx.rng.pick(["https://localhost", "capacitor://localhost", "https://evil.example", "null"]);
      const body = method === "PUT" && ctx.rng() < 0.7 ? new Uint8Array(ctx.rng.int(0, 64)) : undefined;
      const res = await server.fetch(pathPart, { method, headers, body });
      assert.ok(res.status >= 200 && res.status < 500, `Worker #${i} (${method} ${pathPart}): HTTP ${res.status}`);
    }
  });

  /** QR-Code als Kamerabild: weißer Rand, `scale` Pixel je Feld */
  function drawQr(text, scale = 4) {
    const { modules } = sb.generateQrMatrix(text);
    const size = (modules.length + 8) * scale;
    const data = new Uint8ClampedArray(size * size * 4).fill(255);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (modules[Math.floor(y / scale) - 4]?.[Math.floor(x / scale) - 4]) data.fill(0, (y * size + x) * 4, (y * size + x) * 4 + 3);
      }
    }
    return { data, size };
  }

  /** Kamera zum Mitzählen: video zeigt, was `frame` gerade liefert */
  function stubCamera(ctx, { error = null, frame = null } = {}) {
    const cam = { running: 0, frame, release: null, timers: [] };
    const track = () => ({ stop() { cam.running--; }, addEventListener() {} });
    const open = () => {
      cam.running++;
      const tracks = [track()];
      return { getTracks: () => tracks, getVideoTracks: () => tracks };
    };
    cam.video = { videoWidth: 0, videoHeight: 0, srcObject: null, play: async () => {} };
    stub("navigator", { mediaDevices: { getUserMedia: () => error
      ? Promise.reject(Object.assign(new Error(error), { name: error }))
      : new Promise(resolve => { cam.release = () => resolve(open()); if (cam.frame) cam.release(); }) } });
    stub("setTimeout", fn => cam.timers.push(fn));
    stub("clearTimeout", () => { cam.timers = []; });
    stub("readQrFrame", () => cam.frame);
    return cam;
  }

  t.test("QR-Code: Der Leser versteht den eigenen QR-Code mit Link, und daraus wird wieder der Code", () => {
    stub("crypto", globalThis.crypto);
    const code = sb.createDeviceSyncCode();
    const { data, size } = drawQr(sb.getDeviceSyncLink(code));
    const found = getLex("jsQR")(data, size, size, { inversionAttempts: "dontInvert" });
    assert.strictEqual(sb.readDeviceSyncCode(found?.data || ""), code);
    assert.strictEqual(sb.readDeviceSyncCode("https://lauscher.app/#hw=abc"), "", "eine Hausaufgabe ist kein Abgleich-Code");
  });

  t.test("QR-Code: falscher Code sucht weiter, der passende schaltet die Kamera aus", async ctx => {
    const cam = stubCamera(ctx, { frame: "falsch" });
    const seen = [];
    assert.strictEqual(await sb.startQrScan(cam.video, { onText: text => { seen.push(text); return text === "richtig"; } }), "ok");
    assert.strictEqual(cam.running, 1);
    cam.frame = "richtig";
    cam.timers.shift()();
    assert.deepStrictEqual(seen, ["falsch", "richtig"]);
    assert.strictEqual(cam.running, 0);
    assert.strictEqual(cam.video.srcObject, null);
    assert.strictEqual(cam.timers.length, 0);
  });

  t.test("QR-Code: Abbrechen während der Nachfrage lässt keine Kamera an, Fehler haben klare Gründe", async ctx => {
    const cam = stubCamera(ctx);
    const pending = sb.startQrScan(cam.video, { onText: () => true });
    sb.stopQrScan();
    cam.release();
    assert.strictEqual(await pending, "stopped");
    assert.strictEqual(cam.running, 0);
    for (const [error, result] of [["NotAllowedError", "denied"], ["NotFoundError", "no-camera"], ["NotReadableError", "failed"]]) {
      const broken = stubCamera(ctx, { error });
      assert.strictEqual(await sb.startQrScan(broken.video, { onText: () => true }), result);
      assert.ok(sb.getDeviceSyncScanProblemText(result));
    }
  });
};
