/**
 * Lauscher • Freiwilliger Abgleich zwischen Geräten (Konto → Lokal & Privat → „Geräte abgleichen“),
 *   auf lauscher.app und in den installierten Apps. Alle nutzen dieselbe Ablage auf lauscher.app.
 * - Kein Konto: Ein zufälliger Code (120 Bit) verbindet die Geräte. Aus ihm entstehen der Schlüssel und der Name der Ablage.
 *   Der Code verlässt das Gerät nur, wenn man ihn selbst weitergibt. Der Server kennt weder Code noch Schlüssel.
 * - Übertragen wird immer der ganze gemeinsame Stand (js/sync-merge.js), gepackt und mit AES-GCM verschlüsselt.
 * - Zeitpunkte: beim Öffnen und Zurückkehren, beim Verlassen, beim Üben höchstens einmal pro Minute, beim Herunterziehen
 *   am oberen Rand und sonst etwa alle zehn Minuten, solange die App zu sehen ist. „Automatisch abgleichen“ aus: nur noch
 *   manuell („Jetzt abgleichen“ oder Herunterziehen).
 * - Fremde Änderungen übernimmt die App nur, wenn gerade nichts läuft und niemand tippt oder scrollt. Bis dahin ruht der Abgleich.
 * - Server-Seite: .github/cloudflare/device-sync.js
 */
"use strict";

const DEVICE_SYNC_ENABLED = true;
const DEVICE_SYNC_STORAGE_KEY = "lauschebaer_device_sync_v1"; // { code, revision, statsEpoch, base, mark, lastAt, auto } – auto fehlt: eingeschaltet
const DEVICE_SYNC_HASH_RE = /#sync=([0-9A-Za-z-]{24,40})/;
// Ohne I, L, O und U: Beim Abtippen verwechselt man sie mit 1, 0 und V
const DEVICE_SYNC_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const DEVICE_SYNC_CODE_LENGTH = 24;
const DEVICE_SYNC_BLOCK_VERSION = 1;
const DEVICE_SYNC_MAX_BYTES = 1024 * 1024;
const DEVICE_SYNC_KEEPALIVE_BYTES = 60 * 1024; // mehr nimmt der Browser beim Verlassen nicht an (64 KB)
const DEVICE_SYNC_TIMEOUT_MS = 20000;
const DEVICE_SYNC_CHANGE_DELAY_MS = 60000;
const DEVICE_SYNC_RETURN_GAP_MS = 30000;
const DEVICE_SYNC_POLL_MS = 10 * 60000;    // Jede Anfrage zählt beim Gratis-Tarif des Servers: nicht beliebig verkürzen
const DEVICE_SYNC_POLL_CHECK_MS = 60000;
const DEVICE_SYNC_HELD_CHECK_MS = 10000;   // wartet etwas Geholtes, nur hier nachsehen, ohne Anfrage
const DEVICE_SYNC_CALM_MS = 1500;

let _deviceSyncRun = null;        // laufender Abgleich (Promise)
let _deviceSyncTimer = null;
let _deviceSyncMissed = false;    // während eines Abgleichs wurde gespeichert
let _deviceSyncLastTry = 0;
let _deviceSyncLastInput = 0;     // letzte Berührung, Taste oder Scrollbewegung
let _deviceSyncKeys = null;       // { code, channel, key }
let _deviceSyncRemote = null;     // zuletzt gesehener gemeinsamer Stand: { code, revision, shared }
let _deviceSyncProblem = "";      // Ergebnis des letzten Versuchs, wenn er nicht geklappt hat
let _deviceSyncPendingCode = "";  // Code aus einem Link, wartet auf das Ende von Start oder Sprachwahl
let _deviceSyncPanel = { showCode: false, showEnd: false, fromUrl: false, busy: false, scan: false };

// ---------- Code & Speicher ----------
function isDeviceSyncAvailable() {
  if (!DEVICE_SYNC_ENABLED || typeof window === "undefined") return false;
  const local = ["localhost", "127.0.0.1"].includes(window.location?.hostname);
  return (getWebMoveRole() === "new" || local || isRunningInNativeApp())
    && Boolean(window.crypto?.subtle) && typeof CompressionStream === "function" && typeof fetch === "function";
}

function createDeviceSyncCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(DEVICE_SYNC_CODE_LENGTH));
  return Array.from(bytes, b => DEVICE_SYNC_ALPHABET[b % 32]).join("");
}

/** Code aus Eingabe, Link oder ganzer Nachricht, sonst "" */
function readDeviceSyncCode(text) {
  const raw = String(text || "").slice(0, 4000);
  const code = (raw.match(DEVICE_SYNC_HASH_RE)?.[1] || raw).toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
  return code.length === DEVICE_SYNC_CODE_LENGTH && [...code].every(c => DEVICE_SYNC_ALPHABET.includes(c)) ? code : "";
}

function formatDeviceSyncCode(code) {
  return code.match(/.{1,4}/g)?.join("-") || "";
}

function getDeviceSyncLink(code) {
  // Immer die Startadresse ohne Sprache: Ältere Android-Apps öffnen nur diese, und eine Vorschau braucht der Code nicht
  return `${getHomeworkShareBaseUrl().replace(/\/[a-z]{2}$/, "/")}#sync=${formatDeviceSyncCode(code)}`;
}

function readDeviceSyncState() {
  try {
    const sync = JSON.parse(localStorage.getItem(DEVICE_SYNC_STORAGE_KEY) || "null");
    return sync && readDeviceSyncCode(sync.code) === sync.code ? sync : null;
  } catch (_err) {
    return null;
  }
}

/** Der Schalter kann sich während eines Abgleichs ändern. Deshalb zählt immer, was gerade gespeichert ist. */
function writeDeviceSyncState(sync, { auto = readDeviceSyncState()?.auto } = {}) {
  try {
    localStorage.setItem(DEVICE_SYNC_STORAGE_KEY, JSON.stringify({ ...sync, auto }));
    return true;
  } catch (_err) {
    return false;
  }
}

function isDeviceSyncOn() {
  return isDeviceSyncAvailable() && readDeviceSyncState() !== null;
}

/** Gleicht dieses Gerät von selbst ab? Gilt je Gerät, nach dem Verbinden eingeschaltet. */
function isDeviceSyncAuto() {
  return isDeviceSyncOn() && readDeviceSyncState().auto !== false;
}

function setDeviceSyncAuto(on) {
  const sync = readDeviceSyncState();
  if (!sync) return;
  clearTimeout(_deviceSyncTimer);
  _deviceSyncTimer = null;
  if (!writeDeviceSyncState(sync, { auto: on })) _deviceSyncProblem = "storage";
  else if (on) runDeviceSync();
  renderDeviceSync();
}

/** Trennt nur dieses Gerät. Rückgabe: War es verbunden? */
function leaveDeviceSync() {
  const wasOn = readDeviceSyncState() !== null;
  clearTimeout(_deviceSyncTimer);
  _deviceSyncTimer = null;
  _deviceSyncKeys = null;
  _deviceSyncRemote = null;
  _deviceSyncProblem = "";
  stopDeviceSyncScan();
  _deviceSyncPanel = { showCode: false, showEnd: false, fromUrl: false, busy: false, scan: false };
  try { localStorage.removeItem(DEVICE_SYNC_STORAGE_KEY); } catch (_err) {}
  renderDeviceSync();
  return wasOn;
}

/** Gelöschte (oder per „Rückgängig“ zurückgeholte) Übungsstatistik gilt für alle verbundenen Geräte. */
function noteDeviceSyncStatsReset() {
  const sync = readDeviceSyncState();
  if (!sync) return false;
  writeDeviceSyncState({ ...sync, statsEpoch: (sync.statsEpoch || 0) + 1 });
  scheduleDeviceSync();
  return true;
}

// ---------- Verschlüsselung ----------
async function getDeviceSyncKeys(code) {
  if (_deviceSyncKeys?.code === code) return _deviceSyncKeys;
  const text = new TextEncoder();
  const secret = await crypto.subtle.importKey("raw", text.encode(code), "HKDF", false, ["deriveBits", "deriveKey"]);
  const derive = info => ({ name: "HKDF", hash: "SHA-256", salt: text.encode("lauscher-sync"), info: text.encode(info) });
  const channelBytes = new Uint8Array(await crypto.subtle.deriveBits(derive("channel"), secret, 128));
  const key = await crypto.subtle.deriveKey(derive("key"), secret, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const channel = btoa(String.fromCharCode(...channelBytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  _deviceSyncKeys = { code, channel, key };
  return _deviceSyncKeys;
}

async function runThroughStream(bytes, stream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}

/** Block = Fassung (1 Byte), Zufallswert (12 Byte), verschlüsselter Inhalt. Der Kanal ist mitgesichert, Blöcke lassen sich nicht vertauschen. */
async function encryptSharedState(text, { key, channel }) {
  const packed = await runThroughStream(new TextEncoder().encode(text), new CompressionStream("gzip"));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const params = { name: "AES-GCM", iv, additionalData: new TextEncoder().encode(channel) };
  const sealed = new Uint8Array(await crypto.subtle.encrypt(params, key, packed));
  const block = new Uint8Array(13 + sealed.length);
  block[0] = DEVICE_SYNC_BLOCK_VERSION;
  block.set(iv, 1);
  block.set(sealed, 13);
  return block;
}

async function decryptSharedState(block, { key, channel }) {
  if (block[0] > DEVICE_SYNC_BLOCK_VERSION) return { error: "newer" };
  try {
    const params = { name: "AES-GCM", iv: block.slice(1, 13), additionalData: new TextEncoder().encode(channel) };
    const packed = new Uint8Array(await crypto.subtle.decrypt(params, key, block.slice(13)));
    return parseSharedState(new TextDecoder().decode(await runThroughStream(packed, new DecompressionStream("gzip"))));
  } catch (_err) {
    return { error: "invalid" };
  }
}

// ---------- Server ----------
/** Die Apps laufen unter eigener Adresse und brauchen die ganze. CSP dafür: erstes Skript in index.html. */
function getDeviceSyncUrl(channel) {
  return `${isRunningInNativeApp() ? WEB_MOVE_NEW_ORIGIN : ""}/sync/${channel}`;
}

/** Antwort { status, revision, block }, status 0 ohne Verbindung. Die Adresse enthält nur den Kanal, nie den Code. */
async function requestDeviceSync(method, channel, { revision = null, block = null } = {}) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), DEVICE_SYNC_TIMEOUT_MS);
  try {
    const response = await fetch(getDeviceSyncUrl(channel), {
      method,
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: abort.signal,
      headers: revision === null ? {} : { "Sync-Revision": String(revision) },
      // keepalive: Auch wenn die App gleich zugeht, kommt der Block noch an
      ...(block ? { body: block, keepalive: block.length <= DEVICE_SYNC_KEEPALIVE_BYTES } : {})
    });
    if (response.status === 413) return { status: 413, revision: 0, block: null };
    // Ohne diese Angabe hat nicht die Ablage geantwortet: kein Grund, den Abgleich für beendet zu halten
    if (!response.headers.has("Sync-Revision")) return { status: 0, revision: 0, block: null };
    return {
      status: response.status,
      revision: Number(response.headers.get("Sync-Revision")) || 0,
      block: method === "GET" && response.status === 200 ? new Uint8Array(await response.arrayBuffer()) : null
    };
  } catch (_err) {
    return { status: 0, revision: 0, block: null };
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Ablauf ----------
/** Fremde Änderungen ersetzen das Profil im Speicher. Das darf keine Übung, Prüfung, Bearbeitung oder „Rückgängig“ treffen.
 *  Auch ein angehaltenes Einsingen gilt noch als Übung. */
function canApplyDeviceSync(manual) {
  if (state.exam?.active || state.dailyRound?.active || state.practiceMix?.active || state.customThemeEditor?.open) return false;
  if (["exercise", "warmup"].includes(state.currentView) || _openMixMenuId) return false;
  const modal = getOpenModalName();
  if (modal && !isDeviceSyncSheetOpen()) return false;
  if (manual) return true;
  const toast = document.getElementById("appToast");
  if (toast?.classList.contains("is-visible") && toast.classList.contains("has-action")) return false;
  return !isWelcomeOnboardingOpen() && !hasActiveRegisteredSession() && isDeviceSyncCalm();
}

function noteDeviceSyncInput(event) {
  // Eine Maus, die nur über die Seite fährt, stört nicht. Ein gezogener Regler schon
  if (event.type !== "pointermove" || event.buttons) _deviceSyncLastInput = Date.now();
}

/** Kein Tippen, Ziehen, Scrollen oder Schreiben: Dann kann die Ansicht neu entstehen, ohne dass etwas verloren geht. */
function isDeviceSyncCalm() {
  if (document.hidden) return true;
  const typing = document.activeElement?.matches?.("textarea, select, [contenteditable], input:not([type='checkbox'], [type='radio'], [type='range'], [type='button'])");
  return !typing && Date.now() - _deviceSyncLastInput >= DEVICE_SYNC_CALM_MS;
}

/** Gerade wird noch getippt oder gescrollt: kurz warten, statt den geholten Stand gleich wieder wegzuwerfen. */
async function waitForDeviceSyncCalm() {
  for (let i = 0; i < 16 && !isDeviceSyncCalm(); i++) await new Promise(resolve => setTimeout(resolve, 500));
}

/** Auf dem Server liegt etwas, das hier gerade nicht hineindarf. Erneutes Holen würde daran nichts ändern. */
function isDeviceSyncHeld() {
  return _deviceSyncProblem === "busy" && !canApplyDeviceSync(false);
}

/** Die Ansicht entsteht beim Übernehmen teils neu. Rückgabe: setzt den Fokus wieder auf dasselbe Bedienelement (Tastatur, Screenreader). */
function keepDeviceSyncFocus() {
  const el = document.activeElement;
  const view = el?.closest?.("main");
  if (!view) return () => {};
  const keyOf = node => [node.id, node.className, node.getAttribute("aria-label"), node.textContent].join("|");
  const key = keyOf(el);
  return () => {
    if (!el.isConnected) [...view.querySelectorAll(el.tagName)].find(node => keyOf(node) === key)?.focus({ preventScroll: true });
  };
}

/** Holt den gemeinsamen Stand, wenn er sich geändert hat: { shared, revision } oder { error } */
async function pullSharedState(sync, keys) {
  const cached = _deviceSyncRemote?.code === sync.code && _deviceSyncRemote.revision === sync.revision ? _deviceSyncRemote : null;
  const isIdle = sync.revision > 0 && sync.mark === getLocalSyncMark(state.profile, sync.statsEpoch, isPracticeStatsEnabled());
  const answer = await requestDeviceSync("GET", keys.channel, { revision: cached || isIdle ? sync.revision : null });
  if (answer.status === 204) return { shared: cached?.shared || null, revision: sync.revision, unchanged: isIdle };
  if (answer.status === 404) return { error: sync.revision ? "ended" : "unknown" };
  if (answer.status !== 200) return { error: "offline" };
  const shared = await decryptSharedState(answer.block, keys);
  if (shared.error) return { error: shared.error };
  _deviceSyncRemote = { code: sync.code, revision: answer.revision, shared };
  return { shared, revision: answer.revision };
}

/**
 * Ein Durchgang: holen, zusammenführen, hier speichern, abgeben. Kommt ein anderes Gerät dazwischen, von vorn.
 * sync: gespeicherter Stand, beim Starten und Verbinden ein neuer mit revision 0. create: Es gibt noch keine Ablage.
 */
async function performDeviceSync(sync, { manual = false, create = false } = {}) {
  const keys = await getDeviceSyncKeys(sync.code);
  let current = sync;
  let skipped = 0;
  for (let attempt = 0; attempt < 4; attempt++) {
    const pulled = create ? { shared: null, revision: 0 } : await pullSharedState(current, keys);
    if (pulled.error) return { result: pulled.error };
    if (!manual && pulled.shared && pulled.revision !== current.revision) await waitForDeviceSyncCalm();
    // Während des Wartens getrennt, neu verbunden oder die Statistik gelöscht?
    const stored = readDeviceSyncState();
    if (current.revision > 0) {
      if (stored?.code !== sync.code) return { result: "off" };
      current = { ...current, statsEpoch: stored.statsEpoch };
    }
    if (pulled.unchanged) {
      writeDeviceSyncState({ ...current, lastAt: Date.now() });
      return { result: "ok" };
    }

    const statsOn = isPracticeStatsEnabled();
    // Die Kennung für den eigenen Anteil muss gespeichert sein, bevor er zu den anderen kommt
    if (statsOn) buildPracticeSharesForExport(state.profile);
    const merged = mergeSharedState(state.profile, pulled.shared, { base: current.base, statsEpoch: current.statsEpoch, statsOn });
    if (merged.changedHere) {
      if (!canApplyDeviceSync(manual)) return { result: "busy" };
      const restoreFocus = keepDeviceSyncFocus();
      if (!commitProfileImport({ ok: true, merge: true, ready: true, profile: merged.profile }).ok) return { result: "storage" };
      restoreFocus();
    }
    skipped = merged.skipped;
    current = {
      code: sync.code,
      revision: pulled.revision,
      statsEpoch: merged.statsEpoch,
      base: merged.pulledBase,
      mark: merged.changedThere ? "" : getLocalSyncMark(state.profile, merged.statsEpoch, statsOn),
      lastAt: merged.changedThere ? sync.lastAt || 0 : Date.now()
    };
    if (!create && !writeDeviceSyncState(current)) return { result: "storage" };
    if (!merged.changedThere) return { result: "ok", skipped };

    const mark = getLocalSyncMark(state.profile, merged.statsEpoch, statsOn);
    const block = await encryptSharedState(serializeSharedState(merged.shared), keys);
    if (block.length > DEVICE_SYNC_MAX_BYTES) return { result: "too-large" };
    const pushed = await requestDeviceSync("PUT", keys.channel, { revision: pulled.revision, block });
    if (pushed.status === 409) continue;
    if (pushed.status === 404) return { result: "ended" };
    if (pushed.status === 413) return { result: "too-large" };
    if (pushed.status !== 200 && pushed.status !== 201) return { result: "offline" };
    if (!create && readDeviceSyncState()?.code !== sync.code) return { result: "off" };
    // Inzwischen gelöschte Statistik: der höhere Zähler bleibt und geht beim nächsten Mal mit
    const statsEpoch = create ? merged.statsEpoch : readDeviceSyncState().statsEpoch;
    const saved = writeDeviceSyncState({ ...current, revision: pushed.revision, base: merged.pushedBase, statsEpoch, mark, lastAt: Date.now() });
    _deviceSyncRemote = { code: sync.code, revision: pushed.revision, shared: merged.shared };
    return { result: saved ? "ok" : "storage", skipped };
  }
  return { result: "offline" };
}

/** Immer nur ein Abgleich oder Beenden, auch über mehrere Tabs hinweg */
function withDeviceSyncLock(task) {
  return navigator.locks?.request ? navigator.locks.request("lauscher-device-sync", task) : task();
}

/** Liegt nach einem Abgleich noch etwas da, das währenddessen gespeichert wurde? Das Übernehmen selbst speichert auch, zählt aber nicht. */
function hasUnsentDeviceSyncChanges() {
  const sync = readDeviceSyncState();
  return Boolean(sync) && sync.mark !== getLocalSyncMark(state.profile, sync.statsEpoch, isPracticeStatsEnabled());
}

function runDeviceSync({ manual = false, sync = null, create = false } = {}) {
  if (_deviceSyncRun) return _deviceSyncRun.then(done => manual ? runDeviceSync({ manual, sync, create }) : done);
  const start = async () => {
    const target = sync || readDeviceSyncState();
    if (!target) return { result: "off" };
    return performDeviceSync(target, { manual, create });
  };
  clearTimeout(_deviceSyncTimer);
  _deviceSyncTimer = null;
  _deviceSyncMissed = false;
  _deviceSyncLastTry = Date.now();
  _deviceSyncRun = withDeviceSyncLock(start)
    .catch(() => ({ result: "invalid" }))
    .then(done => {
      _deviceSyncRun = null;
      _deviceSyncProblem = ["ok", "off"].includes(done.result) ? "" : done.result;
      if (done.result === "ended" && leaveDeviceSync()) {
        _deviceSyncProblem = "ended";
        showAppToast(getDeviceSyncProblemText("ended"), "error", 7000);
      }
      const missed = _deviceSyncMissed && done.result !== "busy" && hasUnsentDeviceSyncChanges();
      if (missed && done.result === "ok" && document.hidden && isDeviceSyncAuto()) runDeviceSync(); // Im Hintergrund liefe der Timer vielleicht nie ab
      else if (missed || done.result === "busy") scheduleDeviceSync();
      renderDeviceSync();
      return done;
    });
  renderDeviceSync();
  return _deviceSyncRun;
}

/** Nach jedem Speichern aufgerufen (js/profile-schema.js): sammelt Änderungen, statt jede einzeln zu schicken. */
function scheduleDeviceSync() {
  if (_deviceSyncRun) _deviceSyncMissed = true; // runDeviceSync sieht danach selbst nach
  if (_deviceSyncTimer || _deviceSyncRun || !isDeviceSyncAuto()) return;
  _deviceSyncTimer = setTimeout(() => {
    _deviceSyncTimer = null;
    if (isDeviceSyncHeld()) scheduleDeviceSync();
    else runDeviceSync();
  }, _deviceSyncProblem === "busy" ? DEVICE_SYNC_HELD_CHECK_MS : DEVICE_SYNC_CHANGE_DELAY_MS);
}

/** Holt, was andere Geräte abgegeben haben, auch wenn hier nichts passiert. Fragt nur an, wenn es gleich übernommen werden kann. */
function pollDeviceSync() {
  if (document.hidden || _deviceSyncRun || Date.now() - _deviceSyncLastTry < DEVICE_SYNC_POLL_MS) return;
  if (isDeviceSyncAuto() && canApplyDeviceSync(false)) runDeviceSync();
}

function handleDeviceSyncVisibility() {
  if (!isDeviceSyncAuto() || isDeviceSyncHeld()) return;
  if (document.hidden) {
    // Wartet etwas, gleich abgeben: Danach hält das Handy die App vielleicht an
    if (_deviceSyncTimer) runDeviceSync();
  } else if (Date.now() - _deviceSyncLastTry > DEVICE_SYNC_RETURN_GAP_MS) {
    runDeviceSync();
  }
}

// ---------- Starten, verbinden, beenden ----------
function requestDeviceSyncPermission(action) {
  requestExplorerPinProtectedAction(() => {
    // Das PIN-Fenster hatte das Blatt abgelöst
    if (getAccountSheetKind() !== "sync") openAccountSheet("sync");
    action();
  }, {
    description: tr("Gib die Eltern-PIN ein, um Geräte abzugleichen.", "Enter the parent PIN to sync devices."),
    returnModal: "accountSheet",
    replaceHistory: true
  });
}

async function startDeviceSync() {
  _deviceSyncPanel.busy = true;
  const done = await runDeviceSync({ manual: true, create: true, sync: { code: createDeviceSyncCode(), revision: 0, statsEpoch: 0, base: null } });
  _deviceSyncPanel.busy = false;
  _deviceSyncPanel.showCode = done.result === "ok";
  renderDeviceSync();
  document.getElementById(done.result === "ok" ? "deviceSyncCode" : "deviceSyncStartBtn")?.focus();
}

async function joinDeviceSync(code, { retryId = "deviceSyncCodeInput" } = {}) {
  _deviceSyncPanel.busy = true;
  const inWelcome = isWelcomeOnboardingOpen();
  const done = await runDeviceSync({ manual: true, sync: { code, revision: 0, statsEpoch: 0, base: null } });
  _deviceSyncPanel.busy = false;
  // Geholt und übernommen zählt als verbunden. Was noch abzugeben ist, folgt beim nächsten Mal
  if (!readDeviceSyncState()) {
    _deviceSyncProblem = ""; // steht gleich beim Eingabefeld
    setDeviceSyncJoinStatus(getDeviceSyncProblemText(done.result));
    renderDeviceSync();
    document.getElementById(retryId)?.focus();
    return;
  }
  const input = document.getElementById("deviceSyncCodeInput");
  if (input) input.value = "";
  _deviceSyncPanel.fromUrl = false;
  renderDeviceSync();
  showAppToast(done.skipped
    ? tr("Verbunden. Einige Mixe, Übungen oder eigene Themes hatten hier keinen Platz mehr.", "Connected. There was no room here for some mixes, exercises or custom themes.")
    : `✓ ${tr("Gerät verbunden", "Device connected")}`, "success", done.skipped ? 7000 : undefined);
  if (inWelcome) {
    closeAccountSheet();
    finishWelcomeOnboardingAfterRestore();
  } else {
    document.getElementById("deviceSyncNowBtn")?.focus();
  }
}

// ---------- QR-Code scannen (js/qr-scanner.js, lädt erst hier) ----------
/** Nur mit Kamera-Schnittstelle. Steht der Code schon da, weil ein Link ihn mitgebracht hat, gibt es nichts zu scannen. */
function canScanDeviceSyncCode() {
  return Boolean(navigator.mediaDevices?.getUserMedia) && !_deviceSyncPanel.fromUrl;
}

function setDeviceSyncScanStatus(text) {
  const el = document.getElementById("deviceSyncScanStatus");
  if (!el || el.textContent === text) return; // kommt bei einem falschen Code mehrmals pro Sekunde
  el.textContent = text;
  el.classList.toggle("hidden", !text);
}

async function startDeviceSyncScan() {
  if (_deviceSyncPanel.scan) return;
  const scan = {};
  _deviceSyncPanel.scan = scan;
  const isCurrent = () => _deviceSyncPanel.scan === scan;
  setDeviceSyncJoinStatus("");
  setDeviceSyncScanStatus("");
  renderDeviceSync();
  // Kamerabild ganz zeigen, der Fokus allein rollt nur bis zum Knopf darunter
  document.getElementById("deviceSyncScanStopBtn")?.focus({ preventScroll: true });
  document.getElementById("deviceSyncScanBox")?.scrollIntoView({ block: "start" });
  const loaded = await ensureLazyModuleLoaded("qr-scanner");
  if (!isCurrent()) return;
  const result = !loaded ? "failed" : await startQrScan(document.getElementById("deviceSyncVideo"), {
    onText: text => {
      const code = readDeviceSyncCode(text);
      if (!code) {
        setDeviceSyncScanStatus(getDeviceSyncWrongQrText());
        return false;
      }
      const input = document.getElementById("deviceSyncCodeInput");
      if (input) input.value = formatDeviceSyncCode(code);
      stopDeviceSyncScan({ focus: true });
      joinDeviceSync(code, { retryId: "deviceSyncScanBtn" }); // nicht ins Textfeld, sonst springt die Tastatur auf
      return true;
    },
    onStop: () => stopDeviceSyncScan({ focus: true })
  });
  if (result === "ok" || !isCurrent()) return;
  stopDeviceSyncScan({ focus: true });
  setDeviceSyncScanStatus(getDeviceSyncScanProblemText(result));
}

function getDeviceSyncWrongQrText() {
  return tr("Das ist kein QR-Code zum Abgleichen. Auf dem anderen Gerät findest du ihn unter Konto → „Geräte abgleichen“.", "This is not a sync QR code. You’ll find it on your other device under Account → “Sync devices”.");
}

function getDeviceSyncScanProblemText(result) {
  switch (result) {
    case "denied":
      return tr("Lauscher darf die Kamera nicht benutzen. Erlaube sie in den Einstellungen deines Geräts oder gib den Code ein.", "Lauscher isn’t allowed to use the camera. Allow it in your device settings or enter the code.");
    case "no-camera":
      return tr("Dieses Gerät hat keine Kamera. Gib den Code ein.", "This device has no camera. Enter the code.");
    default:
      return tr("Die Kamera lässt sich nicht starten. Gib den Code ein oder versuche es noch einmal.", "The camera can’t be started. Enter the code or try again.");
  }
}

function stopDeviceSyncScan({ focus = false } = {}) {
  if (!_deviceSyncPanel.scan) return;
  _deviceSyncPanel.scan = false;
  if (typeof stopQrScan === "function") stopQrScan();
  setDeviceSyncScanStatus("");
  renderDeviceSync();
  if (focus) document.getElementById("deviceSyncScanBtn")?.focus();
}

function submitDeviceSyncCode() {
  const input = document.getElementById("deviceSyncCodeInput");
  const code = readDeviceSyncCode(input?.value);
  if (!code) {
    setDeviceSyncJoinStatus(input?.value.trim()
      ? tr("Das ist kein vollständiger Code. Er hat 24 Zeichen.", "This is not a complete code. It has 24 characters.")
      : tr("Gib zuerst den Code vom anderen Gerät ein.", "Enter the code from your other device first."));
    input?.focus();
    return;
  }
  setDeviceSyncJoinStatus("");
  stopDeviceSyncScan();
  requestDeviceSyncPermission(() => joinDeviceSync(code));
}

async function endDeviceSyncEverywhere() {
  const sync = readDeviceSyncState();
  if (!sync || _deviceSyncPanel.busy) return;
  _deviceSyncPanel.busy = true;
  renderDeviceSync();
  while (_deviceSyncRun) await _deviceSyncRun;
  // Löschen und Trennen in einem Zug: Ein Abgleich dazwischen (auch aus einem anderen Tab) hielte den Abgleich für fremd beendet
  _deviceSyncRun = withDeviceSyncLock(async () => {
    const { channel } = await getDeviceSyncKeys(sync.code);
    const answer = await requestDeviceSync("DELETE", channel);
    if (![204, 404].includes(answer.status)) return { result: "offline" };
    leaveDeviceSync();
    return { result: "off" };
  }).catch(() => ({ result: "offline" }));
  const done = await _deviceSyncRun;
  _deviceSyncRun = null;
  _deviceSyncPanel.busy = false;
  if (done.result === "offline") {
    _deviceSyncProblem = "offline";
    renderDeviceSync();
    return;
  }
  renderDeviceSync();
  showAppToast(tr("Abgleich beendet. Die Daten auf dem Server sind gelöscht.", "Sync ended. The data on the server has been deleted."), "success", 5000);
  document.getElementById("deviceSyncStartBtn")?.focus();
}

function endDeviceSyncHere() {
  leaveDeviceSync();
  showAppToast(tr("Dieses Gerät ist getrennt. Dein Stand bleibt hier.", "This device is disconnected. Your progress stays here."), "success", 5000);
  document.getElementById("deviceSyncStartBtn")?.focus();
}

// ---------- Links ----------
/** Beim Start: Code aus der Adresse nehmen und sie sofort bereinigen, er soll nicht im Verlauf stehen bleiben. */
function captureDeviceSyncLink() {
  const code = readDeviceSyncCode(String(window.location?.hash || "").match(DEVICE_SYNC_HASH_RE)?.[0]);
  if (!code) return false;
  try {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  } catch (_err) {}
  if (!isDeviceSyncAvailable()) return false;
  _deviceSyncPendingCode = code;
  return true;
}

/** Link in der App angekommen, bevor der Start oder die Sprachwahl fertig ist */
function keepDeviceSyncCodeForLater(code) {
  _deviceSyncPendingCode = code;
}

function openPendingDeviceSync() {
  if (!_deviceSyncPendingCode) return false;
  const code = _deviceSyncPendingCode;
  _deviceSyncPendingCode = "";
  openDeviceSyncWithCode(code, { fromUrl: true });
  return true;
}

function openDeviceSyncWithCode(code, { fromUrl = false } = {}) {
  stopDeviceSyncScan();
  _deviceSyncPanel.fromUrl = fromUrl;
  const input = document.getElementById("deviceSyncCodeInput");
  if (input) input.value = formatDeviceSyncCode(code);
  setDeviceSyncJoinStatus("");
  const connected = readDeviceSyncState()?.code;
  openAccountSheet("sync");
  if (!connected) document.getElementById("deviceSyncJoinBtn")?.focus();
  else if (connected !== code) {
    showAppToast(tr("Dieses Gerät ist schon verbunden. Beende hier zuerst den Abgleich.", "This device is already connected. End sync here first."), "error", 6000);
  }
}

// ---------- Ansicht ----------
function getDeviceSyncProblemText(problem) {
  switch (problem) {
    case "":
    case "ok":
    case "off":
      return "";
    case "busy":
      return tr("Der Abgleich wartet, bis du mit dem Üben fertig bist.", "Sync is waiting until you have finished practicing.");
    case "unknown":
      return tr("Zu diesem Code gibt es keinen Abgleich. Prüfe die Zeichen oder starte auf dem anderen Gerät neu.", "There is no sync for this code. Check the characters or start again on the other device.");
    case "ended":
      return tr("Der Abgleich wurde beendet oder war 12 Monate unbenutzt. Dein Stand bleibt auf diesem Gerät.", "Sync was ended or was not used for 12 months. Your progress stays on this device.");
    case "newer":
      return tr("Ein anderes Gerät nutzt schon eine neuere Fassung von Lauscher. Schließe die App hier ganz und öffne sie neu.", "Another device is already using a newer version of Lauscher. Close the app completely here and open it again.");
    case "storage":
      return tr("Speichern fehlgeschlagen (Speicher voll oder blockiert).", "Saving failed (storage full or blocked).");
    case "too-large":
      return tr("Dein Profil ist zu groß für den Abgleich. Lösche alte Prüfungen und versuche es noch einmal.", "Your profile is too large to sync. Delete old exams and try again.");
    case "invalid":
      return tr("Die Daten auf dem Server lassen sich nicht lesen. Beende den Abgleich überall und starte ihn neu.", "The data on the server cannot be read. End sync everywhere and start it again.");
    default:
      if (readDeviceSyncState()?.auto === false) return tr("Keine Verbindung zum Server. Versuche es später noch einmal.", "No connection to the server. Try again later.");
      return tr("Keine Verbindung zum Server. Lauscher versucht es später noch einmal.", "No connection to the server. Lauscher will try again later.");
  }
}

function setDeviceSyncJoinStatus(text) {
  setPasteLinkStatus(document.getElementById("deviceSyncJoinStatus"), document.getElementById("deviceSyncCodeInput"), text);
}

function formatDeviceSyncTime(ts) {
  const lang = state.settings?.language || "de";
  const time = new Date(ts).toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
  const isToday = new Date(ts).toDateString() === new Date().toDateString();
  return isToday ? time : `${formatProfileBackupDate(ts)}, ${time}`;
}

function getDeviceSyncStatusText(sync) {
  if (_deviceSyncRun || _deviceSyncPanel.busy) return tr("Gleicht ab …", "Syncing …");
  return sync.lastAt
    ? tf("Zuletzt abgeglichen: {time}", "Last synced: {time}", { time: formatDeviceSyncTime(sync.lastAt) })
    : tr("Noch nicht abgeglichen", "Not synced yet");
}

/** Nach der Eltern-PIN ist das Blatt wieder offen, ohne dass openAccountSheet davon weiß. Deshalb nicht getAccountSheetKind. */
function isDeviceSyncSheetOpen() {
  const sheet = document.getElementById("accountSheetBackdrop");
  return Boolean(sheet && !sheet.classList.contains("modal-hidden") && sheet.dataset.sheet === "sync");
}

/** Zeile im Konto und Blatt „Geräte abgleichen“ */
function renderDeviceSync() {
  const row = document.getElementById("deviceSyncRow");
  if (!row) return;
  const available = isDeviceSyncAvailable();
  row.classList.toggle("hidden", !available);
  if (!available) return;
  const sync = readDeviceSyncState();
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.textContent !== text) el.textContent = text;
    el.classList.toggle("hidden", !text);
  };
  setText("deviceSyncRowSub", sync ? getDeviceSyncStatusText(sync) : tr("Auf mehreren Geräten weiterüben, ohne Konto", "Keep practicing on several devices, no account needed"));
  if (!isDeviceSyncSheetOpen()) return;

  const working = Boolean(_deviceSyncRun || _deviceSyncPanel.busy);
  document.getElementById("deviceSyncOff")?.classList.toggle("hidden", Boolean(sync));
  document.getElementById("deviceSyncOn")?.classList.toggle("hidden", !sync);
  // aria-disabled statt disabled: Der Fokus bleibt während des Wartens auf dem Knopf
  ["deviceSyncStartBtn", "deviceSyncScanBtn", "deviceSyncJoinBtn", "deviceSyncNowBtn", "deviceSyncEndAllBtn", "deviceSyncEndHereBtn"]
    .forEach(id => document.getElementById(id)?.setAttribute("aria-disabled", String(working)));
  renderSharedLinkAppHint("deviceSyncAppHint", {
    show: _deviceSyncPanel.fromUrl && !sync,
    hash: `#sync=${document.getElementById("deviceSyncCodeInput")?.value || ""}`
  });
  const canScan = canScanDeviceSyncCode();
  const scanning = Boolean(_deviceSyncPanel.scan);
  const scanBtn = document.getElementById("deviceSyncScanBtn");
  scanBtn?.classList.toggle("hidden", !canScan || scanning);
  scanBtn?.setAttribute("aria-expanded", String(scanning));
  document.getElementById("deviceSyncScanBox")?.classList.toggle("hidden", !scanning);
  setText("deviceSyncCodeLabel", canScan ? tr("Oder Code eingeben", "Or enter the code") : tr("Code eingeben", "Enter the code"));
  // Ohne Kamera-Schnittstelle (z. B. im Browser anderer Apps) hilft die Kamera-App: Der QR-Code enthält den Link
  document.getElementById("deviceSyncScanHint")?.classList.toggle("hidden", canScan || _deviceSyncPanel.fromUrl);
  // Im Willkommens-Assistenten gibt es hier noch keinen Stand: nur verbinden, nicht starten
  const inWelcome = isWelcomeOnboardingOpen();
  document.getElementById("deviceSyncWelcomeHint")?.classList.toggle("hidden", !inWelcome || _deviceSyncPanel.fromUrl);
  document.getElementById("deviceSyncIntro")?.classList.toggle("hidden", inWelcome && !_deviceSyncPanel.fromUrl);
  document.getElementById("deviceSyncCodeInput")?.setAttribute("aria-describedby", `${inWelcome ? "deviceSyncWelcomeHint" : "deviceSyncJoinHint"} deviceSyncJoinStatus`);
  ["deviceSyncStartCard", "deviceSyncJoinTitle", "deviceSyncJoinHint"].forEach(id => document.getElementById(id)?.classList.toggle("hidden", inWelcome));
  setText("deviceSyncOffStatus", working ? tr("Gleicht ab …", "Syncing …") : getDeviceSyncProblemText(_deviceSyncProblem));
  if (!sync) return;

  setText("deviceSyncStatus", getDeviceSyncStatusText(sync));
  document.getElementById("deviceSyncAutoSwitch")?.setAttribute("aria-checked", String(sync.auto !== false));
  setText("deviceSyncProblem", working ? "" : getDeviceSyncProblemText(_deviceSyncProblem));
  const { showCode, showEnd } = _deviceSyncPanel;
  document.getElementById("deviceSyncCodeBox")?.classList.toggle("hidden", !showCode);
  document.getElementById("deviceSyncShowCodeBtn")?.setAttribute("aria-expanded", String(showCode));
  setText("deviceSyncShowCodeBtn", showCode ? tr("Code verbergen", "Hide code") : tr("Code zeigen", "Show code"));
  document.getElementById("deviceSyncEndBox")?.classList.toggle("hidden", !showEnd);
  document.getElementById("deviceSyncEndBtn")?.setAttribute("aria-expanded", String(showEnd));
  setText("deviceSyncCode", showCode ? formatDeviceSyncCode(sync.code) : "");
  const qr = document.getElementById("deviceSyncQr");
  if (qr) qr.innerHTML = showCode ? renderQrCodeSvg(getDeviceSyncLink(sync.code), { ariaLabel: tr("QR-Code zum Verbinden", "QR code for connecting") }) : "";
}

/** Beim Schließen des Blatts: Code wieder verbergen, Eingabe leeren */
function resetDeviceSyncPanel() {
  if (getOpenModalName() === "explorerPin") return; // kommt gleich zurück
  stopDeviceSyncScan();
  setDeviceSyncScanStatus("");
  _deviceSyncPanel = { ..._deviceSyncPanel, showCode: false, showEnd: false, fromUrl: false };
  if (!_deviceSyncRun) _deviceSyncProblem = "";
  const input = document.getElementById("deviceSyncCodeInput");
  if (input) input.value = "";
  setDeviceSyncJoinStatus("");
  renderSharedLinkAppHint("deviceSyncAppHint");
  renderDeviceSync();
  // Verborgen steht der Code auch nicht im Dokument
  ["deviceSyncCode", "deviceSyncQr"].forEach(id => document.getElementById(id)?.replaceChildren());
}

async function copyDeviceSyncText(text, message) {
  const copied = await copyTextToClipboard(text, document.getElementById("deviceSyncCode"));
  if (copied) showAppToast(`✓ ${message}`, "success");
  else showAppToast(tr("Kopieren hat nicht geklappt. Gib den Code bitte von Hand ein.", "Copying didn’t work. Please type in the code by hand."), "error");
}

function initDeviceSync() {
  const onClick = (id, action) => document.getElementById(id)?.addEventListener("click", event => {
    if (event.currentTarget.getAttribute("aria-disabled") !== "true") action();
  });
  const toggle = field => () => {
    _deviceSyncPanel[field] = !_deviceSyncPanel[field];
    renderDeviceSync();
  };
  onClick("deviceSyncStartBtn", () => requestDeviceSyncPermission(startDeviceSync));
  onClick("deviceSyncScanBtn", () => requestDeviceSyncPermission(startDeviceSyncScan));
  onClick("deviceSyncScanStopBtn", () => stopDeviceSyncScan({ focus: true }));
  onClick("deviceSyncNowBtn", () => runDeviceSync({ manual: true }));
  onClick("deviceSyncAutoSwitch", () => setDeviceSyncAuto(readDeviceSyncState()?.auto === false));
  onClick("deviceSyncShowCodeBtn", toggle("showCode"));
  onClick("deviceSyncEndBtn", toggle("showEnd"));
  onClick("deviceSyncEndHereBtn", endDeviceSyncHere);
  onClick("deviceSyncEndAllBtn", endDeviceSyncEverywhere);
  onClick("deviceSyncCopyCodeBtn", () => copyDeviceSyncText(formatDeviceSyncCode(readDeviceSyncState()?.code || ""), tr("Code kopiert", "Code copied")));
  onClick("deviceSyncCopyLinkBtn", () => copyDeviceSyncText(getDeviceSyncLink(readDeviceSyncState()?.code || ""), tr("Link kopiert", "Link copied")));
  onClick("deviceSyncHintCopyBtn", () => copyDeviceSyncText(document.getElementById("deviceSyncCodeInput")?.value || "", tr("Code kopiert", "Code copied")));
  document.getElementById("deviceSyncJoinForm")?.addEventListener("submit", event => {
    event.preventDefault();
    if (document.getElementById("deviceSyncJoinBtn")?.getAttribute("aria-disabled") !== "true") submitDeviceSyncCode();
  });
  const codeInput = document.getElementById("deviceSyncCodeInput");
  codeInput?.addEventListener("input", () => {
    setDeviceSyncJoinStatus("");
    renderDeviceSync(); // „In der App öffnen“ gibt den Code aus dem Feld weiter
  });
  // Zweizeilig, damit der ganze Code zu sehen ist. Enter schickt trotzdem ab
  codeInput?.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    codeInput.form?.requestSubmit();
  });
  renderDeviceSync();
  if (!isDeviceSyncAvailable()) return;
  document.addEventListener("visibilitychange", handleDeviceSyncVisibility);
  window.addEventListener("hashchange", () => {
    if (captureDeviceSyncLink()) openPendingDeviceSync();
  });
  ["pointerdown", "pointermove", "pointerup", "keydown", "wheel", "scroll"]
    .forEach(type => document.addEventListener(type, noteDeviceSyncInput, { capture: true, passive: true }));
  setInterval(pollDeviceSync, DEVICE_SYNC_POLL_CHECK_MS);
  // Erst wenn die Startseite steht, der Abgleich hat es nie eilig
  if (isDeviceSyncAuto()) setTimeout(() => runDeviceSync(), 2500);
}
