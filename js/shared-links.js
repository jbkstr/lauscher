/**
 * Lauscher • Geteilte Links dort öffnen, wo man es möchte (Hausaufgaben, Einstellungen, Lernpfade, Geräte-Abgleich, Wissensseiten)
 * - Android-App: Der Schalter „Geteilte Links in der App öffnen“ bestimmt, ob Android Links auf lauscher.app an die App gibt
 *   oder an den Browser (scripts/android/SharedLinksPlugin.java). Gespeichert ist das in Android, nicht im Profil.
 * - Browser auf Android: Die Karte zum Link bietet zusätzlich „In der App öffnen“ an, ohne App führt der Knopf zur Downloadseite.
 * - iPhone & iPad: Die App nimmt lauscher://-Links an. Der Knopf im Browser bleibt aus, bis es die App im App Store gibt, denn
 *   ohne App zeigt Safari dort nur eine Fehlermeldung. Solange hilft „Link kopieren“ und in der App „Link einfügen“.
 * - Empfangen wird nur der Teil ab „#“, geprüft wie jeder eingefügte Link. Nichts startet ohne Bestätigung auf der Karte.
 */
"use strict";

const SHARED_LINK_SCHEME = "lauscher";
const SHARED_LINK_ANDROID_PACKAGE = "de.jbkstr.lauscher";
const SHARED_LINK_IOS_BUTTON_ENABLED = false; // einschalten, sobald die iOS-App im App Store ist
const SHARED_LINK_URL_RE = /^(?:https:\/\/lauscher\.app(?:\/(?:[a-z]{2})?)?|lauscher:\/\/open\/?)(#[^#]*)$/i;

let _sharedLinksReady = false;   // Start abgeschlossen: Links öffnen sofort, vorher warten sie
let _sharedLinksBusy = false;

// ---------- Browser: „In der App öffnen“ ----------
/** Adresse, die den Link in der installierten App öffnet, oder "", wenn das hier nicht geht */
function getOpenInAppUrl(hash) {
  if (!/^#(?:hw|mix|set|sync)=/.test(String(hash || ""))) return "";
  const platform = getAppInstallPlatform();
  if (isEmbeddedBrowser(platform)) return ""; // z. B. Instagram: kann keine anderen Apps öffnen
  if (platform === "ios") return SHARED_LINK_IOS_BUTTON_ENABLED ? `${SHARED_LINK_SCHEME}://open${hash}` : "";
  if (platform !== "android") return "";
  const fallback = encodeURIComponent(`${LAUSCHER_WEB_URL}android`);
  return `intent://open${hash}#Intent;scheme=${SHARED_LINK_SCHEME};package=${SHARED_LINK_ANDROID_PACKAGE};S.browser_fallback_url=${fallback};end`;
}

/** Hinweis auf einer Karte: öffnet den Link in der App oder erklärt, wie man ihn kopiert */
function renderSharedLinkAppHint(boxId, { show = false, hash = "" } = {}) {
  const box = document.getElementById(boxId);
  if (!box) return;
  const visible = Boolean(show && shouldShowInstalledAppHint());
  box.classList.toggle("hidden", !visible);
  const url = visible ? getOpenInAppUrl(hash) : "";
  box.querySelectorAll("[data-app-hint]").forEach(el => el.classList.toggle("hidden", (el.dataset.appHint === "open") !== Boolean(url)));
  const link = box.querySelector("a[data-app-hint]");
  if (url) link?.setAttribute("href", url);
  else link?.removeAttribute("href"); // der Abgleich-Code soll nicht im Dokument stehen bleiben
}

// ---------- Apps: Links empfangen ----------
/** Der Teil ab „#“, wenn die Adresse ein Lauscher-Link ist, sonst "" */
function readSharedLinkHash(url) {
  const hash = String(url || "").slice(0, 4000).match(SHARED_LINK_URL_RE)?.[1] || "";
  return /^#(?:hw|mix|set|sync|go)=/.test(hash) ? hash : "";
}

/** Link von einer Wissensseite (js/onboarding.js): öffnet nur eine Ansicht, deshalb ohne Karte */
function openGoLinkFromSystem(hash) {
  if (!captureGoTarget(hash)) return false;
  if (!_sharedLinksReady) return true;
  if (state.exam?.active) {
    showAppToast(tr("Beende zuerst die laufende Prüfung.", "Finish the current exam first."), "error");
    return openPendingGoTarget();
  }
  document.getElementById("startupSplash")?._activeDismissFn?.();
  skipOnboardingForGoTarget();
  return openPendingGoTarget();
}

function openSharedLinkFromSystem(url) {
  const hash = readSharedLinkHash(url);
  if (!hash) return false;
  if (hash.startsWith("#go=")) return openGoLinkFromSystem(hash);
  const syncCode = hash.startsWith("#sync=") && isDeviceSyncAvailable() ? readDeviceSyncCode(hash) : "";
  const payload = syncCode ? null : parseHomeworkHash(hash);
  if (!syncCode && !payload) return false;

  // Vor dem Ende des Starts und vor der Sprachwahl gilt derselbe Weg wie für Links in der Adresse
  if (!_sharedLinksReady || (syncCode && isWelcomeLanguageStepOpen())) {
    if (syncCode) keepDeviceSyncCodeForLater(syncCode);
    else keepHomeworkForLater(payload);
    return true;
  }
  if (state.exam?.active) {
    showAppToast(tr("Beende zuerst die laufende Prüfung.", "Finish the current exam first."), "error");
    return false;
  }
  document.getElementById("startupSplash")?._activeDismissFn?.();
  if (syncCode) openDeviceSyncWithCode(syncCode);
  else if (isWelcomeOnboardingOpen() && !isSharedSettingsPayload(payload)) offerHomeworkInWelcome(payload);
  else openHomeworkStartModal(payload);
  return true;
}

/** Aufruf aus initStartupSplash (js/onboarding.js), sobald Assistent oder Startseite stehen */
function markSharedLinksReady() {
  _sharedLinksReady = true;
}

// ---------- Android-App: Schalter in den Einstellungen ----------
function renderSharedLinksSwitch({ supported = false, enabled = false } = {}) {
  document.getElementById("sharedLinksRow")?.classList.toggle("hidden", !supported);
  document.getElementById("sharedLinksSwitch")?.setAttribute("aria-checked", String(Boolean(enabled)));
}

/** Android kennt den Stand, auch wenn er in den Android-Einstellungen geändert wurde */
async function refreshSharedLinksSwitch() {
  const plugin = getCapacitorNativePlugin("LauscherSharedLinks");
  if (!plugin) return;
  try {
    const { enabled } = await plugin.getState();
    renderSharedLinksSwitch({ supported: true, enabled });
  } catch (_err) {
    renderSharedLinksSwitch();
  }
}

async function toggleSharedLinksInApp() {
  const plugin = getCapacitorNativePlugin("LauscherSharedLinks");
  if (!plugin || _sharedLinksBusy) return;
  _sharedLinksBusy = true;
  const want = document.getElementById("sharedLinksSwitch")?.getAttribute("aria-checked") !== "true";
  try {
    const { enabled } = await plugin.setEnabled({ enabled: want });
    renderSharedLinksSwitch({ supported: true, enabled });
    if (want && !enabled) {
      // Nur Android selbst kann das wieder erlauben, die App öffnet dafür die passende Seite
      showAppToast(tr("Erlaube in Android, dass Lauscher Links öffnet.", "Allow Lauscher to open links in Android."), "info", 7000);
      await plugin.openSystemSettings();
    }
  } catch (_err) {
    showAppToast(tr("Das hat nicht geklappt. Versuche es noch einmal.", "That didn’t work. Please try again."), "error");
  } finally {
    _sharedLinksBusy = false;
  }
}

/** Schnellzugriff oder Link, während die Web-App schon offen ist: Der Browser ändert dann nur den Teil ab „#“ */
function handleGoLinkHashChange() {
  const { hash } = window.location;
  if (!hash.startsWith("#go=")) return;
  clearWebMoveHash();
  whenExerciseScriptsReady(() => openGoLinkFromSystem(hash));
}

function initSharedLinks() {
  window.addEventListener?.("hashchange", handleGoLinkHashChange);
  const capApp = getCapacitorNativePlugin("App");
  if (typeof capApp?.addListener !== "function") return;
  // Kommt auf beiden Plattformen auch beim Kaltstart. getLaunchUrl würde denselben Link ein zweites Mal liefern
  capApp.addListener("appUrlOpen", event => {
    const open = () => openSharedLinkFromSystem(event?.url);
    if (typeof whenExerciseScriptsReady === "function") whenExerciseScriptsReady(open);
    else open();
  });
  capApp.addListener("appStateChange", event => { if (event?.isActive) refreshSharedLinksSwitch(); });
  document.getElementById("sharedLinksSwitch")?.addEventListener("click", toggleSharedLinksInApp);
  refreshSharedLinksSwitch();
}
