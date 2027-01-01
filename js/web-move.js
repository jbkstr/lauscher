/**
 * Lauscher • Umzug der Web-App von jbkstr.github.io/lauscher nach lauscher.app
 * Browser speichern den Fortschritt je Adresse. Ein Tipp auf „Fortschritt mitnehmen“ öffnet die neue Adresse in einem
 * zweiten Tab, der alte Tab übergibt ihm die normale Profil-Sicherung (js/profile-backup.js) per postMessage.
 * - Nichts davon läuft über einen Server oder steht in einer Adresse bzw. im Browserverlauf.
 * - Beide Seiten prüfen Absender und Fenster. Übernommen wird erst nach „Profil laden?“, am alten Ort bleibt alles stehen.
 * - Als installierte Web-App (eigener Speicher, kein zweiter Tab) führt der Weg über eine Sicherungsdatei.
 */
"use strict";

// Hinweis auf der alten Adresse für alle, bei jedem Start. Bei false erscheint er nur zum Testen über …/lauscher/#umzug
const WEB_MOVE_NOTICE_ENABLED = true;
const WEB_MOVE_OLD_ORIGIN = "https://jbkstr.github.io";
const WEB_MOVE_NEW_ORIGIN = "https://lauscher.app";
const WEB_MOVE_HASH = "#umzug";
const WEB_MOVE_RETRY_MS = 500;
const WEB_MOVE_TIMEOUT_MS = 15000;

let _webMoveTarget = null;       // alter Tab: das geöffnete Fenster der neuen Adresse
let _webMoveDelivered = false;   // alter Tab: Sicherung nach diesem Tipp schon übergeben
let _webMoveWaitTimer = null;    // beide Tabs: wartet auf die Gegenseite

function getWebMoveRole() {
  const origin = typeof window !== "undefined" ? window.location?.origin : "";
  if (origin === WEB_MOVE_OLD_ORIGIN) return "old";
  return origin === WEB_MOVE_NEW_ORIGIN ? "new" : null;
}

function endWebMoveWaiting() {
  clearInterval(_webMoveWaitTimer);
  _webMoveWaitTimer = null;
}

/** Ruft alle WEB_MOVE_RETRY_MS onTick auf und nach WEB_MOVE_TIMEOUT_MS einmal onTimeout. */
function startWebMoveWaiting(onTick, onTimeout) {
  endWebMoveWaiting();
  let left = Math.round(WEB_MOVE_TIMEOUT_MS / WEB_MOVE_RETRY_MS);
  onTick?.();
  _webMoveWaitTimer = setInterval(() => {
    left -= 1;
    if (left > 0) {
      onTick?.();
      return;
    }
    endWebMoveWaiting();
    onTimeout();
  }, WEB_MOVE_RETRY_MS);
}

/** Entfernt #umzug aus der Adresse, damit Neuladen nichts wiederholt. */
function clearWebMoveHash() {
  try {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  } catch (_err) {}
}

// ---------- Alte Adresse: Hinweis & Übergabe ----------
function setWebMoveStatus(text) {
  const el = document.getElementById("homeMoveStatus");
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("hidden", !text);
}

function showWebMoveNotice(standalone = isStandaloneWebApp()) {
  document.getElementById("homeMoveNotice")?.classList.remove("hidden");
  document.getElementById("homeMoveHow")?.classList.toggle("hidden", standalone);
  document.getElementById("homeMoveHowInstalled")?.classList.toggle("hidden", !standalone);
  document.getElementById("homeMoveBtn")?.classList.toggle("hidden", standalone);
}

function hideWebMoveNotice() {
  endWebMoveWaiting();
  document.getElementById("homeMoveNotice")?.classList.add("hidden");
}

function reportWebMoveNotReached() {
  setWebMoveStatus(tr(
    "Die Übergabe hat nicht geklappt. Speichere stattdessen eine Sicherung und lade sie auf lauscher.app.",
    "The transfer didn’t work. Save a backup instead and load it at lauscher.app."
  ));
}

function startWebMove() {
  _webMoveDelivered = false;
  // Ohne noopener: Der neue Tab meldet sich über window.opener
  // Mit Dateiname: Die reine Startadresse kann Android statt im neuen Tab in der installierten App öffnen (js/shared-links.js)
  _webMoveTarget = window.open(`${WEB_MOVE_NEW_ORIGIN}/index.html${WEB_MOVE_HASH}`, "lauscherWebMove");
  if (!_webMoveTarget) {
    reportWebMoveNotReached();
    return;
  }
  setWebMoveStatus(tr("lauscher.app wird geöffnet …", "Opening lauscher.app …"));
  startWebMoveWaiting(null, reportWebMoveNotReached);
}

function handleWebMoveMessageOnOldSite(event) {
  if (event.origin !== WEB_MOVE_NEW_ORIGIN || !_webMoveTarget || event.source !== _webMoveTarget) return;
  if (event.data?.type === "lauscher-move-done") {
    setWebMoveStatus(tr(
      "✓ Dein Fortschritt ist jetzt auf lauscher.app. Übe am besten ab sofort dort weiter.",
      "✓ Your progress is now at lauscher.app. It’s best to keep practicing there from now on."
    ));
    return;
  }
  if (event.data?.type !== "lauscher-move-ready" || _webMoveDelivered) return;
  endWebMoveWaiting();
  const backup = buildVerifiedProfileBackupJSON();
  if (!backup) {
    reportWebMoveNotReached();
    return;
  }
  _webMoveDelivered = true;
  _webMoveTarget.postMessage({ type: "lauscher-move-backup", backup }, WEB_MOVE_NEW_ORIGIN);
  setWebMoveStatus(tr("Bestätige die Übernahme im neuen Tab.", "Confirm the transfer in the new tab."));
}

function saveWebMoveBackup() {
  if (canShareProfileBackup()) shareProfileBackup();
  else saveProfileBackupLocally();
}

// ---------- Neue Adresse: Empfang ----------
function requestWebMoveBackup() {
  if (window.location.hash !== WEB_MOVE_HASH) return;
  clearWebMoveHash();
  const fail = () => showAppToast(tr(
    "Kein Fortschritt angekommen. Lade ihn im Konto aus einer Sicherung.",
    "No progress arrived. Load it from a backup in your account."
  ), "error", 7000);
  const opener = window.opener;
  if (!opener) {
    fail();
    return;
  }
  startWebMoveWaiting(() => opener.postMessage({ type: "lauscher-move-ready" }, WEB_MOVE_OLD_ORIGIN), fail);
}

function handleWebMoveMessageOnNewSite(event) {
  if (event.origin !== WEB_MOVE_OLD_ORIGIN || !window.opener || event.source !== window.opener) return;
  // Nur, solange dieser Tab danach gefragt hat
  if (event.data?.type !== "lauscher-move-backup" || !_webMoveWaitTimer) return;
  endWebMoveWaiting();
  const prepared = prepareProfileImport(event.data.backup);
  if (!prepared.ok) {
    reportProfileImportError(prepared.error);
    return;
  }
  prepared.fromWebMove = true;
  openProfileImportConfirm(prepared);
}

/** Aufruf aus finishProfileImport (js/profile-backup.js), sobald der Fortschritt gespeichert ist. */
function confirmWebMoveDone() {
  try {
    window.opener?.postMessage({ type: "lauscher-move-done" }, WEB_MOVE_OLD_ORIGIN);
  } catch (_err) {}
}

function initWebMove() {
  const role = getWebMoveRole();
  if (role === "new") {
    window.addEventListener("message", handleWebMoveMessageOnNewSite);
    window.addEventListener("hashchange", requestWebMoveBackup); // zweiter Versuch im selben Tab
    requestWebMoveBackup();
    return;
  }
  if (role !== "old") return;
  const isTest = window.location.hash === WEB_MOVE_HASH;
  if (!WEB_MOVE_NOTICE_ENABLED && !isTest) return;
  if (isTest) clearWebMoveHash();
  window.addEventListener("message", handleWebMoveMessageOnOldSite);
  document.getElementById("homeMoveBtn")?.addEventListener("click", startWebMove);
  document.getElementById("homeMoveBackupBtn")?.addEventListener("click", saveWebMoveBackup);
  document.getElementById("homeMoveLaterBtn")?.addEventListener("click", hideWebMoveNotice);
  showWebMoveNotice();
}
