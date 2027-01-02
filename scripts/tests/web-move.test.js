// Umzug der Web-App (js/web-move.js): Die alte Adresse übergibt die Sicherung nur an das selbst geöffnete Fenster der
// neuen Adresse, die neue nimmt sie nur auf Nachfrage an und fragt vor dem Übernehmen.
"use strict";

module.exports = (t) => {
  const { assert, sb } = t;
  t.suite("web-move");

  const OLD = "https://jbkstr.github.io";
  const NEW = "https://lauscher.app";

  /** Fenster an einer Adresse: gesendete Nachrichten, geöffnete Fenster und Listener lassen sich ablesen */
  function withSite(ctx, { origin, hash = "", opener = null, popup = null }, run) {
    const keys = ["location", "opener", "open", "addEventListener", "history"];
    const saved = Object.fromEntries(keys.map(key => [key, sb.window[key]]));
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    ["homeMoveNotice", "homeMoveStatus", "homeMoveHowInstalled"].forEach(id => dom.el(id).classList.add("hidden"));
    const listeners = {};
    const opened = [];
    const clicks = {};
    ["homeMoveBtn", "homeMoveLaterBtn"].forEach(id => { dom.el(id).addEventListener = (_type, fn) => { clicks[id] = fn; }; });
    Object.assign(sb.window, {
      location: { origin, hash, pathname: "/", search: "" },
      opener,
      open: (url) => { opened.push(url); return popup; },
      addEventListener: (type, fn) => { listeners[type] = fn; },
      history: { state: null, replaceState: () => { sb.window.location.hash = ""; } }
    });
    const toasts = [];
    sb.showAppToast = (text) => { toasts.push(text); };
    try {
      sb.initWebMove();
      run({ state, timers, dom, listeners, opened, clicks, toasts, isVisible: id => !dom.el(id).classList.contains("hidden") });
    } finally {
      sb.endWebMoveWaiting();
      Object.assign(sb.window, saved);
    }
  }
  const fakeWindow = () => { const sent = []; return { sent, postMessage: (data, target) => sent.push({ data, target }) }; };

  t.test("Umzug: Fremde Adressen und Apps zeigen nichts, die alte Adresse zeigt den Hinweis allen", { tier: "fast" }, (ctx) => {
    for (const site of [{ origin: "http://localhost:8000", hash: "#umzug" }, { origin: "capacitor://localhost", hash: "#umzug" }]) {
      withSite(ctx, site, ({ isVisible, listeners }) => {
        assert.ok(!isVisible("homeMoveNotice"), site.origin);
        assert.strictEqual(listeners.message, undefined, site.origin);
      });
    }
    withSite(ctx, { origin: OLD }, ({ isVisible }) => assert.ok(isVisible("homeMoveNotice"), "auch ohne #umzug"));
  });

  t.test("Umzug, alte Adresse: übergibt die Sicherung einmal und nur dem geöffneten Fenster", { tier: "fast" }, (ctx) => {
    const popup = fakeWindow();
    withSite(ctx, { origin: OLD, hash: "#umzug", popup }, ({ state, listeners, clicks, opened, isVisible, dom }) => {
      assert.ok(isVisible("homeMoveNotice"));
      assert.strictEqual(sb.window.location.hash, "", "Neuladen wiederholt nichts");
      state.profile.name = "Mira";
      const ready = { origin: NEW, source: popup, data: { type: "lauscher-move-ready" } };
      listeners.message(ready);
      assert.strictEqual(popup.sent.length, 0, "ohne Tipp keine Übergabe");
      clicks.homeMoveBtn();
      assert.deepStrictEqual(opened, [`${NEW}/index.html#umzug`]);
      listeners.message({ ...ready, origin: "https://example.com" });
      listeners.message({ ...ready, source: fakeWindow() });
      listeners.message({ ...ready, data: null });
      assert.strictEqual(popup.sent.length, 0, "fremde Absender bekommen nichts");
      listeners.message(ready);
      listeners.message(ready);
      assert.strictEqual(popup.sent.length, 1);
      assert.strictEqual(popup.sent[0].target, NEW);
      assert.strictEqual(JSON.parse(popup.sent[0].data.backup).profile.name, "Mira");
      listeners.message({ ...ready, data: { type: "lauscher-move-done" } });
      assert.match(dom.el("homeMoveStatus").textContent, /^✓/);
      clicks.homeMoveLaterBtn();
      assert.ok(!isVisible("homeMoveNotice"));
    });
  });

  t.test("Umzug, alte Adresse: blockiertes oder stummes Fenster führt zur Sicherung", { tier: "fast" }, (ctx) => {
    withSite(ctx, { origin: OLD, hash: "#umzug" }, ({ clicks, dom }) => {
      clicks.homeMoveBtn();
      assert.match(dom.el("homeMoveStatus").textContent, /Sicherung/);
    });
    withSite(ctx, { origin: OLD, hash: "#umzug", popup: fakeWindow() }, ({ clicks, dom, timers }) => {
      clicks.homeMoveBtn();
      assert.doesNotMatch(dom.el("homeMoveStatus").textContent, /Sicherung/);
      timers.advance(16000);
      assert.match(dom.el("homeMoveStatus").textContent, /Sicherung/);
    });
  });

  t.test("Umzug, neue Adresse: fragt nach, prüft den Absender und übernimmt erst nach Bestätigung", { tier: "fast" }, (ctx) => {
    ctx.resetAppState().profile.name = "Mira";
    const backup = sb.exportUserProfileJSON();
    const opener = fakeWindow();
    withSite(ctx, { origin: NEW, hash: "#umzug", opener }, ({ state, listeners }) => {
      sb.setModalVisibility = () => {};
      assert.strictEqual(sb.window.location.hash, "");
      assert.deepStrictEqual(JSON.parse(JSON.stringify(opener.sent[0])), { data: { type: "lauscher-move-ready" }, target: OLD });
      const message = { origin: OLD, source: opener, data: { type: "lauscher-move-backup", backup } };
      const before = state.profile.name;
      listeners.message({ ...message, origin: "https://example.com" });
      listeners.message({ ...message, source: fakeWindow() });
      sb.confirmPendingProfileImport();
      assert.strictEqual(state.profile.name, before, "fremde Absender ändern nichts");
      listeners.message(message);
      assert.strictEqual(state.profile.name, before, "erst nach der Bestätigung");
      sb.confirmPendingProfileImport();
      assert.strictEqual(state.profile.name, "Mira");
      assert.strictEqual(opener.sent.at(-1).data.type, "lauscher-move-done");
      const count = opener.sent.length;
      listeners.message(message);
      sb.confirmPendingProfileImport();
      assert.strictEqual(opener.sent.length, count, "ungefragt kommt nichts mehr an");
    });
  });

  t.test("Umzug, neue Adresse: ohne Gegenseite kommt ein Hinweis, ohne #umzug passiert nichts", { tier: "fast" }, (ctx) => {
    withSite(ctx, { origin: NEW, hash: "#umzug" }, ({ toasts }) => assert.strictEqual(toasts.length, 1));
    withSite(ctx, { origin: NEW, hash: "#umzug", opener: fakeWindow() }, ({ toasts, timers }) => {
      timers.advance(16000);
      assert.strictEqual(toasts.length, 1);
    });
    const opener = fakeWindow();
    withSite(ctx, { origin: NEW, opener }, ({ toasts }) => {
      assert.strictEqual(toasts.length + opener.sent.length, 0);
    });
  });

  t.test("Fuzzing: fremde/mutierte postMessage-Events werfen nie, übernehmen nichts und stören den echten Umzug nicht", { tier: "fast" }, (ctx) => {
    const runs = ctx.iterations({ fast: 40, standard: 150, deep: 600 });
    const badOrigins = [
      "https://example.com",
      "https://lauscher.app.evil.test",
      "https://jbkstr.github.io.evil.test",
      "http://lauscher.app",
      "http://jbkstr.github.io",
      "null",
      "",
      undefined
    ];
    const randData = (rng) => {
      const k = rng.int(0, 7);
      if (k === 0) return null;
      if (k === 1) return undefined;
      if (k === 2) return rng.pick(["lauscher-move-ready", 42, true, []]);
      if (k === 3) return { type: rng.pick(["", "other", "lauscher-move-ready", "lauscher-move-backup", "lauscher-move-done", null]) };
      if (k === 4) return { type: "lauscher-move-backup", backup: rng.pick(["", "{kaputt", "[]", "{}", null, 123, "x".repeat(500)]) };
      if (k === 5) return JSON.parse('{"type":"lauscher-move-backup","__proto__":{"polluted":true},"backup":"{}"}');
      if (k === 6) return { type: "lauscher-move-ready", extra: { nested: [1, 2, 3] } };
      return { type: "lauscher-move-backup", backup: JSON.stringify({ app: "Lauschebaer", version: 2, profile: { name: "Fremd" } }) };
    };

    // 1) Alte Adresse unter Beschuss: keine fremde Übergabe, echter Handshake klappt danach trotzdem
    const popup = fakeWindow();
    withSite(ctx, { origin: OLD, hash: "#umzug", popup }, ({ state, listeners, clicks }) => {
      state.profile.name = "Mira";
      clicks.homeMoveBtn();
      for (let i = 0; i < runs; i++) {
        const useGoodOrigin = ctx.rng() < 0.3;
        const useGoodSource = ctx.rng() < 0.3 && !useGoodOrigin;
        listeners.message({
          origin: useGoodOrigin ? NEW : ctx.rng.pick(badOrigins),
          source: useGoodSource ? popup : ctx.rng.pick([fakeWindow(), null, undefined, {}]),
          data: randData(ctx.rng)
        });
      }
      // Auch echte Quelle + echte Herkunft, aber ungültiger/unbekannter Payload darf nichts senden
      for (const bad of [null, undefined, "str", {}, { type: "unknown" }, { type: "lauscher-move-backup" }]) {
        listeners.message({ origin: NEW, source: popup, data: bad });
      }
      assert.strictEqual(popup.sent.length, 0, "kein Versand an fremde oder ungültige Events");
      listeners.message({ origin: NEW, source: popup, data: { type: "lauscher-move-ready" } });
      assert.strictEqual(popup.sent.length, 1, "regulärer Handshake klappt weiterhin");
      assert.strictEqual(({}).polluted, undefined);
    });

    // 2) Neue Adresse unter Beschuss: kein fremder Import, Profil bleibt unverändert
    ctx.resetAppState().profile.name = "Echt";
    const validBackup = sb.exportUserProfileJSON();
    const opener = fakeWindow();
    withSite(ctx, { origin: NEW, hash: "#umzug", opener }, ({ state, listeners }) => {
      sb.setModalVisibility = () => {};
      const before = state.profile.name;
      for (let i = 0; i < runs; i++) {
        const useGoodOrigin = ctx.rng() < 0.3;
        const useGoodSource = ctx.rng() < 0.3 && !useGoodOrigin;
        listeners.message({
          origin: useGoodOrigin ? OLD : ctx.rng.pick(badOrigins),
          source: useGoodSource ? opener : ctx.rng.pick([fakeWindow(), null, undefined, {}]),
          data: randData(ctx.rng)
        });
      }
      sb.confirmPendingProfileImport();
      assert.strictEqual(state.profile.name, before, "kein fremder Import");
      listeners.message({ origin: OLD, source: opener, data: { type: "lauscher-move-backup", backup: validBackup } });
      sb.confirmPendingProfileImport();
      assert.strictEqual(state.profile.name, "Echt", "echte Sicherung kommt danach noch an");
      assert.strictEqual(({}).polluted, undefined);
    });

    // 3) Kaputte Backups selbst von echter Herkunft/Quelle werfen nie und lassen das Profil unberührt
    for (const badBackup of [null, "", "{broken", "{}", "[]", 123]) {
      withSite(ctx, { origin: NEW, hash: "#umzug", opener: fakeWindow() }, ({ state, listeners }) => {
        sb.setModalVisibility = () => {};
        const before = state.profile.name;
        listeners.message({ origin: OLD, source: sb.window.opener, data: { type: "lauscher-move-backup", backup: badBackup } });
        sb.confirmPendingProfileImport();
        assert.strictEqual(state.profile.name, before, `kaputtes Backup ${String(badBackup)}`);
      });
    }
  });
};
