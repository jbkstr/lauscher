/**
 * Lauscher • Web-Version als App nutzen
 * - Fenster #appInstallBackdrop: Frage nach der ersten Übungsrunde (nur Handy und Tablet) und Anleitung passend zum Browser.
 * - Über-Fenster: hervorgehobener Eintrag zur Anleitung, auf Android und am Computer dazu die Downloadseite der Android-App.
 * - Die Frage kommt höchstens zweimal. „Nein danke“ und die geöffnete Anleitung beenden sie dauerhaft, der Eintrag im Über bleibt.
 * - Auf iPhone, iPad und in Safari am Mac hat die installierte Web-App einen eigenen Speicher. Wer schon geübt hat, nimmt den
 *   Fortschritt deshalb als Sicherung mit, ebenso aus Firefox auf Mac und Linux, der den Umweg über Chrome oder Edge braucht.
 *   Chrome und Edge behalten den Speicher, auf Android und Windows auch Firefox.
 * - Welcher Browser läuft, liest die Anleitung nur aus navigator.userAgent. Das wird weder gespeichert noch verschickt.
 * - Firefox auf Android bekommt ein Manifest in den Farben des Themes, damit die Systemleisten passen (applyFirefoxThemeManifest).
 * - Auf der alten Adresse (js/web-move.js) erscheint nichts davon, installiert wird erst auf lauscher.app.
 */
"use strict";

const APP_INSTALL_PROMPT_ENABLED = true;
const APP_INSTALL_STORAGE_KEY = "lauschebaer_app_install_v1";
const APP_INSTALL_HASH = "#app";           // lauscher.app/#app öffnet die Anleitung, verlinkt von android.html
const APP_INSTALL_MIN_SOLVED = 5;          // so viele gelöste Aufgaben gelten als erste Übungsrunde
const APP_INSTALL_MAX_ASKS = 2;
const APP_INSTALL_PAUSE_DAYS = 3;          // nach „Später“ frühestens so viele Tage danach
const APP_INSTALL_DELAY_MS = 900;          // erst die Startseite ankommen lassen
const FIREFOX_WINDOWS_INSTALL_VERSION = 150; // Web-Apps unter Windows gibt es ab 143, aus dem Microsoft Store erst ab 150

let _appInstallEvent = null;               // Installationsangebot des Browsers (Chrome, Edge, Samsung Internet)
let _appInstallSolved = 0;                 // gelöste Aufgaben seit dem Start
let _appInstallAsked = false;              // in diesem Start schon gefragt
let _appInstallTimer = null;
let _appInstallGuidePending = false;       // über APP_INSTALL_HASH geöffnet, wartet auf das Ende des Starts

const APP_INSTALL_ICONS = {
  save: '<path d="M12 4v10m-4-4 4 4 4-4"/><path d="M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/>',
  share: '<path d="M12 14.5V3.5M8.5 6.5 12 3l3.5 3.5"/><path d="M8.5 10H7a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 7 20h10a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 17 10h-1.5"/>',
  menu: '<path d="M5 7.5h14M5 12h14M5 16.5h9"/>',
  dots: '<path d="M12 5.5h.01M12 12h.01M12 18.5h.01" stroke-width="3.2"/>',
  more: '<path d="M5.5 12h.01M12 12h.01M18.5 12h.01" stroke-width="3.2"/>',
  expand: '<path d="m5.5 9 6.5 6.5L18.5 9"/>',
  add: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  browser: '<circle cx="12" cy="12" r="8.5"/><path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5z"/>',
  phone: '<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M11 18h2"/>'
};

// ---------- Gerät & Browser ----------
/** "ios" | "android" | "desktop", in den Apps null */
function getAppInstallPlatform() {
  if (typeof navigator === "undefined" || isRunningInNativeApp()) return null;
  if (isIOSLikeDevice()) return "ios";
  return /Android/i.test(String(navigator.userAgent || "")) ? "android" : "desktop";
}

/** Eingebettete Browser (z. B. in Instagram) können nichts auf den Startbildschirm legen. */
function isEmbeddedBrowser(platform = getAppInstallPlatform()) {
  const ua = String(navigator.userAgent || "");
  if (/FBAN|FBAV|Instagram/.test(ua)) return true;
  if (platform === "ios") return !/Safari\//.test(ua);
  return platform === "android" && /; wv\)/.test(ua);
}

/** Hauptversion von Safari, in anderen Browsern 0 */
function getSafariVersion() {
  const ua = String(navigator.userAgent || "");
  if (!/Safari\//.test(ua) || /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|Chrome|Chromium/.test(ua)) return 0;
  return Number(ua.match(/Version\/(\d+)/)?.[1]) || 0;
}

/** Browser am Computer: "safari" | "chrome" | "edge" | "firefox" (nur Windows) | "other" (kann Lauscher nicht installieren, z. B. Firefox am Mac) */
function getDesktopInstallBrowser() {
  if (getSafariVersion()) return "safari";
  const ua = String(navigator.userAgent || "");
  if (/Edg\//.test(ua)) return "edge";
  if (/Windows/.test(ua) && Number(ua.match(/Firefox\/(\d+)/)?.[1]) >= FIREFOX_WINDOWS_INSTALL_VERSION) return "firefox";
  return /Chrome\//.test(ua) && !/OPR\//.test(ua) ? "chrome" : "other";
}

/** Lässt sich die Web-Version hier noch installieren? */
function canOfferAppInstall() {
  return Boolean(getAppInstallPlatform()) && !isStandaloneWebApp() && getWebMoveRole() !== "old";
}

function hasSeparateInstallStorage(platform = getAppInstallPlatform()) {
  return platform === "ios" || (platform === "desktop" && !_appInstallEvent && ["safari", "other"].includes(getDesktopInstallBrowser()));
}

function hasProgressToKeep() {
  return Object.keys(state?.profile?.levelStats || {}).length > 0;
}

// ---------- Antwort merken ----------
function loadAppInstallChoice() {
  try {
    const raw = JSON.parse(localStorage.getItem(APP_INSTALL_STORAGE_KEY)) || {};
    return { asks: Number.isInteger(raw.asks) ? raw.asks : 0, day: Number.isInteger(raw.day) ? raw.day : 0, done: raw.done === true };
  } catch (_) {
    return { asks: 0, day: 0, done: false };
  }
}

/** Rückgabe false: Der Speicher ist gesperrt oder voll. */
function storeAppInstallChoice(choice) {
  try {
    if (choice) localStorage.setItem(APP_INSTALL_STORAGE_KEY, JSON.stringify(choice));
    else localStorage.removeItem(APP_INSTALL_STORAGE_KEY);
    return true;
  } catch (_) {
    return false;
  }
}

function finishAppInstallPrompt() {
  storeAppInstallChoice({ ...loadAppInstallChoice(), done: true });
}

/** Profil- und App-Reset */
function clearAppInstallChoice() {
  storeAppInstallChoice(null);
  _appInstallSolved = 0;
  _appInstallAsked = false;
}

// ---------- Frage nach der ersten Übungsrunde ----------
/** Aufruf aus recordPracticeNodeResult (js/categories-progress.js) */
function noteAppInstallPractice() {
  _appInstallSolved += 1;
}

function shouldAskAppInstall() {
  if (!APP_INSTALL_PROMPT_ENABLED || _appInstallAsked || _appInstallSolved < APP_INSTALL_MIN_SOLVED) return false;
  const platform = getAppInstallPlatform();
  if (!["ios", "android"].includes(platform) || !canOfferAppInstall() || isEmbeddedBrowser(platform)) return false;
  if (isExplorerModeEnabled()) return false; // Kinder sollen hier nichts installieren
  const { asks, day, done } = loadAppInstallChoice();
  return !done && asks < APP_INSTALL_MAX_ASKS && (!asks || getLevelStatsDay() - day >= APP_INSTALL_PAUSE_DAYS);
}

function isHomeFreeForAppInstall() {
  return state.currentView === "home" && !document.hidden && !getOpenModalName() && !isWelcomeOnboardingOpen()
    && !shouldShowPracticeStatsNotice() && !document.getElementById("appToast")?.classList.contains("is-visible");
}

/** Aufruf, sobald die Startseite erscheint oder ein Fenster schließt (js/navigation.js) */
function scheduleAppInstallPrompt() {
  clearTimeout(_appInstallTimer);
  if (state?.currentView !== "home" || !shouldAskAppInstall()) return;
  _appInstallTimer = setTimeout(() => {
    if (state.currentView !== "home" || !shouldAskAppInstall()) return;
    if (!isHomeFreeForAppInstall()) {
      if (!getOpenModalName()) scheduleAppInstallPrompt(); // Hinweis noch sichtbar, nach Fenstern kommt der Aufruf von selbst
      return;
    }
    askAppInstall();
  }, APP_INSTALL_DELAY_MS);
}

function askAppInstall() {
  _appInstallAsked = true;
  // Jedes Schließen gilt als „Später“. Lässt sich das nicht merken, käme die Frage immer wieder
  if (!storeAppInstallChoice({ ...loadAppInstallChoice(), asks: loadAppInstallChoice().asks + 1, day: getLevelStatsDay() })) return;
  openAppInstallModal("ask");
}

function declineAppInstall() {
  finishAppInstallPrompt();
  closeActiveModal();
  showAppToast(tr("Alles klar. Die Anleitung bleibt unter „Über Lauscher“.", "Got it. You can still find the guide under “About Lauscher”."), "success");
}

// ---------- Fenster ----------
function getAppInstallTitle(platform = getAppInstallPlatform()) {
  if (platform === "ios") return tr("Zum Home-Bildschirm hinzufügen", "Add to Home Screen");
  if (platform === "android") return tr("Zum Startbildschirm hinzufügen", "Add to home screen");
  return tr("Lauscher als App installieren", "Install Lauscher as an app");
}

function getAppInstallAskText(platform) {
  if (platform === "android") {
    return tr("Die Android-App startet mit einem Tipp und funktioniert offline. Dazu gibt es Widgets und Übe-Erinnerungen.",
      "The Android app opens with one tap and works offline. It also has widgets and practice reminders.");
  }
  return tr("Vom Home-Bildschirm startet Lauscher mit einem Tipp und im Vollbild. Vor allem ist dein Fortschritt dort sicherer: Im Browser kann er gelöscht werden, wenn du Lauscher sieben Tage lang nicht öffnest.",
    "From your Home Screen, Lauscher opens with one tap and in full screen. Most importantly, your progress is safer there: in the browser, it can be deleted if you don’t open Lauscher for seven days.");
}

function renderAppInstallAsk(platform) {
  const isAndroid = platform === "android";
  document.getElementById("appInstallMascot").innerHTML = getMascotSVG("happy", { slot: "homework" });
  document.getElementById("appInstallAskText").textContent = getAppInstallAskText(platform);
  const note = document.getElementById("appInstallAskNote");
  note.textContent = isAndroid
    ? tr("Dein Fortschritt zieht mit einer Sicherung um. Wie das geht, steht auf der Downloadseite.", "Bring your progress along with a backup. The download page shows you how.")
    : tr("Möchtest du eine kurze Anleitung?", "Would you like a short guide?");
  document.getElementById("appInstallAndroidBtn").classList.toggle("hidden", !isAndroid);
  const guideBtn = document.getElementById("appInstallGuideBtn");
  guideBtn.textContent = isAndroid
    ? tr("Web-Version auf den Startbildschirm", "Put the web version on my home screen")
    : tr("Zeig mir, wie es geht", "Show me how");
  guideBtn.classList.toggle("btn-primary-action", !isAndroid);
  guideBtn.classList.toggle("btn-secondary-action", isAndroid);
}

function getAppInstallShareStep() {
  const ua = String(navigator.userAgent || "");
  const version = getSafariVersion();
  if (!version) {
    return { icon: "share", text: tr("Tipp auf das Teilen-Symbol. Du findest es neben der Adresse oder im Menü deines Browsers.",
      "Tap the Share icon. You’ll find it next to the address or in your browser’s menu.") };
  }
  if (!/iPhone|iPod/.test(ua)) return { icon: "share", text: tr("Tipp oben auf das Teilen-Symbol.", "Tap the Share icon at the top.") };
  if (version >= 27) {
    return { icon: "menu", text: tr("Öffne das Menü links neben der Adresse und tipp auf „Teilen“.", "Open the menu to the left of the address and tap “Share”.") };
  }
  if (version === 26) {
    return { icon: "more", text: tr("Tipp auf die drei Punkte neben der Adresse und dann auf „Teilen“. Siehst du das Teilen-Symbol schon, tipp gleich darauf.",
      "Tap the three dots next to the address, then “Share”. If you can already see the Share icon, just tap that.") };
  }
  return { icon: "share", text: tr("Tipp unten auf das Teilen-Symbol.", "Tap the Share icon at the bottom.") };
}

/** Schritte passend zu Gerät und Browser: [{ icon, text, backup }] */
function getAppInstallSteps(platform = getAppInstallPlatform()) {
  if (platform !== "desktop" && isEmbeddedBrowser(platform)) {
    return [{ icon: "browser", text: platform === "ios"
      ? tr("Diese Seite ist in einer anderen App geöffnet. Öffne lauscher.app zuerst in Safari, dann findest du die Anleitung dort unter „Über Lauscher“.",
        "This page is open inside another app. Open lauscher.app in Safari first, then find the guide there under “About Lauscher”.")
      : tr("Diese Seite ist in einer anderen App geöffnet. Öffne lauscher.app zuerst in Chrome, dann findest du die Anleitung dort unter „Über Lauscher“.",
        "This page is open inside another app. Open lauscher.app in Chrome first, then find the guide there under “About Lauscher”.") }];
  }
  const steps = [];
  const takeBackup = hasSeparateInstallStorage(platform) && hasProgressToKeep();
  if (takeBackup) {
    steps.push({ icon: "save", backup: true, text: tr("Sichere zuerst deinen Fortschritt. Die App hat einen eigenen Speicher und beginnt sonst von vorn.",
      "Back up your progress first. The app has its own storage and would otherwise start from scratch.") });
  }
  if (platform === "ios") {
    steps.push(getAppInstallShareStep());
    if (/iPhone|iPod/.test(String(navigator.userAgent || "")) && getSafariVersion() >= 27) {
      // Seit iOS 27 ist das Teilen-Menü zuerst eingeklappt (am 30.12.2026 mit iOS 27.3 geprüft)
      steps.push({ icon: "expand", text: tr("Tipp im Teilen-Menü auf „Mehr anzeigen“, den Knopf mit dem Pfeil nach unten.",
        "In the share menu, tap “View More”, the button with the down arrow.") });
      steps.push({ icon: "add", text: tr("Wähl in der Liste „Zum Home-Bildschirm“. Vielleicht musst du etwas nach unten scrollen.",
        "Choose “Add to Home Screen” from the list. You may need to scroll down a little.") });
    } else {
      steps.push({ icon: "add", text: tr("Wähl „Zum Home-Bildschirm“. Siehst du den Eintrag nicht, tipp auf „Mehr anzeigen“ oder scroll nach unten.",
        "Choose “Add to Home Screen”. If you don’t see it, tap “View More” or scroll down.") });
    }
    steps.push({ icon: "check", text: tr("Tipp auf „Hinzufügen“. Gibt es dort einen Schalter für die Web-App, lass ihn eingeschaltet.",
      "Tap “Add”. If there’s a web app switch, leave it on.") });
  } else if (platform === "android") {
    if (!_appInstallEvent) {
      steps.push({ icon: "dots", text: tr("Öffne das Menü deines Browsers, meist über die drei Punkte.", "Open your browser’s menu, usually the three dots.") });
      steps.push({ icon: "add", text: tr("Wähl „Zum Startbildschirm hinzufügen“ oder „App installieren“.", "Choose “Add to Home screen” or “Install app”.") });
      steps.push({ icon: "check", text: tr("Bestätige mit „Installieren“ oder „Hinzufügen“.", "Confirm with “Install” or “Add”.") });
    }
  } else if (getDesktopInstallBrowser() === "safari") {
    steps.push({ icon: "share", text: tr("Klick oben rechts auf das Teilen-Symbol.", "Click the Share icon at the top right.") });
    steps.push({ icon: "add", text: tr("Wähl „Zum Dock hinzufügen“.", "Choose “Add to Dock”.") });
    steps.push({ icon: "check", text: tr("Bestätige mit „Hinzufügen“.", "Confirm with “Add”.") });
  } else if (getDesktopInstallBrowser() === "firefox") {
    steps.push({ icon: "add", text: tr("Klick rechts in der Adresszeile auf das Symbol, das den Tab zur Taskleiste hinzufügt. In privaten Fenstern gibt es das nicht.",
      "On the right of the address bar, click the icon that adds the tab to your taskbar. You won’t find it in private windows.") });
    steps.push({ icon: "check", text: tr("Lauscher öffnet sich in einem eigenen Fenster. Fragt Windows, ob du es anheften möchtest, wähl „Ja“.",
      "Lauscher opens in its own window. If Windows asks whether to pin it, choose “Yes”.") });
  } else if (!_appInstallEvent && getDesktopInstallBrowser() === "chrome") {
    steps.push({ icon: "add", text: tr("Klick rechts in der Adresszeile auf „Installieren“. Fehlt der Knopf, ist Lauscher vielleicht schon installiert.",
      "Click “Install” on the right of the address bar. If the button is missing, Lauscher may already be installed.") });
    steps.push({ icon: "check", text: tr("Bestätige mit „Installieren“ oder „Hinzufügen“.", "Confirm with “Install” or “Add”.") });
  } else if (!_appInstallEvent) {
    if (getDesktopInstallBrowser() === "other") steps.push({ icon: "browser", text: tr("Öffne lauscher.app in Chrome oder Edge.", "Open lauscher.app in Chrome or Edge.") });
    steps.push({ icon: "add", text: tr("Klick rechts in der Adresszeile auf das Installieren-Symbol und bestätige.", "Click the install icon on the right of the address bar and confirm.") });
  }
  if (takeBackup) {
    steps.push({ icon: "phone", text: tr("Öffne die neue App. Bei der Einrichtung wählst du „Sicherung laden“ und dann deine Datei.",
      "Open the new app. During setup, choose “Load backup” and then your file.") });
  } else if (platform === "ios") {
    steps.push({ icon: "phone", text: tr("Öffne Lauscher ab jetzt vom Home-Bildschirm.", "From now on, open Lauscher from your Home Screen.") });
  }
  return steps;
}

function renderAppInstallGuide(platform) {
  const embedded = platform !== "desktop" && isEmbeddedBrowser(platform);
  const steps = getAppInstallSteps(platform);
  const list = document.getElementById("appInstallSteps");
  list.innerHTML = steps.map(({ icon, text, backup }) => `
    <li class="app-install-step">
      <span class="app-install-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${APP_INSTALL_ICONS[icon]}</svg></span>
      <div class="app-install-step-copy">
        <p>${escapeHtml(text)}</p>
        ${backup ? `<button type="button" class="btn-tool" data-app-install-backup>${escapeHtml(getStaticI18nText("home.moveBackupBtn"))}</button>` : ""}
      </div>
    </li>`).join("");
  list.classList.toggle("hidden", !steps.length);
  const canPrompt = Boolean(_appInstallEvent) && !embedded;
  const nowBtn = document.getElementById("appInstallNowBtn");
  nowBtn.textContent = platform === "desktop" ? tr("Jetzt installieren", "Install now") : getStaticI18nText("appInstall.nowBtn");
  nowBtn.classList.toggle("hidden", !canPrompt);
  document.getElementById("appInstallDoneBtn").classList.toggle("hidden", canPrompt); // sonst wirkt „Fertig“ wie schon erledigt
  const keepsStorage = !embedded && !hasSeparateInstallStorage(platform);
  const note = document.getElementById("appInstallGuideNote");
  const notes = [];
  if (canPrompt && platform === "desktop" && getDesktopInstallBrowser() === "chrome") {
    notes.push(tr("Oder klick rechts in der Adresszeile auf „Installieren“.", "Or click “Install” on the right of the address bar."));
  }
  if (keepsStorage) {
    notes.push(tr("Dein Fortschritt aus diesem Browser ist in der installierten Web-App gleich da.", "Your progress from this browser will be there in the installed web app."));
  }
  note.textContent = notes.join(getAppLanguage() === "ja" ? "" : " ");
  note.classList.toggle("hidden", !notes.length);
}

/** view: "ask" (Frage) oder "guide" (Anleitung) */
function openAppInstallModal(view) {
  const platform = getAppInstallPlatform();
  if (!platform) return;
  const isAsk = view === "ask";
  document.getElementById("appInstallHeading").textContent = isAsk
    ? tr("Lauscher als App nutzen?", "Use Lauscher as an app?")
    : getAppInstallTitle(platform);
  document.getElementById("appInstallAsk").classList.toggle("hidden", !isAsk);
  document.getElementById("appInstallGuide").classList.toggle("hidden", isAsk);
  if (isAsk) renderAppInstallAsk(platform);
  else renderAppInstallGuide(platform);
  const prevModal = getOpenModalName();
  if (prevModal === "appInstall") {
    // Frage → Anleitung im selben Fenster: Fokus auf den Dialog, der Knopf ist verschwunden
    document.querySelector("#appInstallBackdrop .modal-body").scrollTop = 0;
    document.querySelector("#appInstallBackdrop .modal-dialog").focus({ preventScroll: true });
    return;
  }
  setModalVisibility("appInstall");
  if (prevModal) replaceAppHistory("appInstall");
  else pushAppHistory("appInstall");
}

function openAppInstallGuide() {
  finishAppInstallPrompt();
  openAppInstallModal("guide");
}

/** Downloadseite der Android-App. Es gibt sie auf Deutsch und Englisch. */
function openAndroidAppPage() {
  openLauscherSitePage(getAppLanguage() === "de" ? "android" : "en/android");
}

async function runBrowserInstall() {
  const event = _appInstallEvent;
  if (!event) return;
  _appInstallEvent = null; // gilt nur einmal
  try {
    event.prompt();
    const choice = await event.userChoice;
    if (choice?.outcome === "accepted") {
      if (getOpenModalName() === "appInstall") closeActiveModal();
      return;
    }
  } catch (_) {}
  // Abgelehnt oder nicht möglich: der Weg über das Browser-Menü bleibt
  if (getOpenModalName() === "appInstall") renderAppInstallGuide(getAppInstallPlatform());
}

// ---------- Über-Fenster ----------
function renderAboutInstallEntry() {
  const platform = getAppInstallPlatform();
  const canInstall = canOfferAppInstall();
  const showAndroid = platform === "android" || (platform === "desktop" && canInstall);
  const guideBtn = document.querySelector('[data-about-action="install-guide"]');
  const androidBtn = document.querySelector('[data-about-action="get-app"]');
  guideBtn?.classList.toggle("hidden", !canInstall);
  androidBtn?.classList.toggle("hidden", !showAndroid);
  document.getElementById("aboutInstallEntry")?.classList.toggle("hidden", !canInstall && !showAndroid);
  // Der empfohlene Weg steht oben und ist farbig: auf Android die App, sonst die Anleitung
  guideBtn?.classList.toggle("is-recommended", platform !== "android");
  androidBtn?.classList.toggle("is-recommended", platform === "android");
  const label = document.getElementById("aboutInstallLabel");
  if (label) label.textContent = getAppInstallTitle(platform);
  const sub = document.getElementById("aboutInstallSub");
  if (sub) {
    sub.textContent = platform === "ios"
      ? tr("So funktioniert Lauscher am besten und dein Fortschritt ist sicherer", "Lauscher works best this way, and your progress is safer")
      : platform === "android"
        ? tr("Die Web-Version wie eine App öffnen, ohne Download", "Open the web version like an app, no download needed")
        : tr("In einem eigenen Fenster, auch ohne Internet", "In its own window, even offline");
  }
  const androidSub = document.getElementById("aboutGetAppSub");
  if (androidSub) {
    androidSub.textContent = platform === "android"
      ? tr("So funktioniert Lauscher am besten, mit Widgets und Erinnerungen", "Lauscher works best this way, with widgets and reminders")
      : tr("Für dein Android-Handy, mit QR-Code", "For your Android phone, with QR code");
  }
}

// ---------- Start ----------
if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  // Schon beim Laden: Der Browser meldet sich teils vor DOMContentLoaded
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    _appInstallEvent = event;
  });
  window.addEventListener("appinstalled", () => {
    _appInstallEvent = null;
    finishAppInstallPrompt();
    showAppToast(tr("Lauscher ist jetzt als App installiert.", "Lauscher is now installed as an app."), "success");
  });
}

function initAppInstall() {
  document.getElementById("closeAppInstallBtn")?.addEventListener("click", closeActiveModal);
  document.getElementById("appInstallLaterBtn")?.addEventListener("click", closeActiveModal);
  document.getElementById("appInstallDoneBtn")?.addEventListener("click", closeActiveModal);
  document.getElementById("appInstallNeverBtn")?.addEventListener("click", declineAppInstall);
  document.getElementById("appInstallGuideBtn")?.addEventListener("click", openAppInstallGuide);
  document.getElementById("appInstallNowBtn")?.addEventListener("click", runBrowserInstall);
  document.getElementById("appInstallAndroidBtn")?.addEventListener("click", () => {
    finishAppInstallPrompt();
    closeActiveModal();
    openAndroidAppPage();
  });
  document.getElementById("appInstallSteps")?.addEventListener("click", (e) => {
    if (e.target.closest("[data-app-install-backup]")) saveWebMoveBackup();
  });
  const backdrop = document.getElementById("appInstallBackdrop");
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeActiveModal();
  });
  if (window.location?.hash === APP_INSTALL_HASH) {
    clearWebMoveHash();
    _appInstallGuidePending = canOfferAppInstall();
  }
}

/** Aufruf nach dem Start bzw. nach dem Willkommens-Assistenten (js/onboarding.js) */
function openPendingAppInstallGuide() {
  if (!_appInstallGuidePending) return;
  _appInstallGuidePending = false;
  openAppInstallGuide();
}

// ---------- Systemleisten und Icon in Firefox auf Android ----------
/**
 * Leisten: Firefox auf Android färbt Status- und Navigationsleiste der installierten App nur nach dem Manifest: Die
 * Statusleiste nimmt theme_color, die Navigationsleiste wird je nach background_color schwarz oder weiß.
 * <meta name="theme-color"> beachtet es dort nicht. Es liest das Manifest einmal je Seitenaufruf nach DOMContentLoaded,
 * merkt sich Änderungen (nur bei gleicher start_url), lädt dabei das Icon neu und nutzt die Farben beim nächsten Öffnen.
 * Icon: Unter derselben Adresse verwendet Firefox das Icon nur einmal je Programmstart, danach erscheint der
 * Android-Platzhalter (https://bugzilla.mozilla.org/show_bug.cgi?id=2106885). Deshalb hängt an den Adressen ein Zusatz:
 * im Browser bei jedem Laden ein neuer, in der installierten App nur bei neuer Farbe, sonst gälte jeder Start als Änderung.
 * War das Icon dabei nicht erreichbar, zeigt Firefox stattdessen einen Buchstaben. Dann bekommt es beim nächsten Öffnen
 * eine neue Adresse, bis es einmal geklappt hat (confirmFirefoxIcon).
 */
const FIREFOX_MANIFEST_STORAGE_KEY = "lauschebaer_firefox_manifest_v1"; // { color, icon, ok } der installierten App
const FIREFOX_ICON_CHECK_MS = 2000; // so lange wartet auch Firefox auf die Verbindung

/**
 * Inhalt wie manifest.webmanifest, dazu theme_color (fehlt dort wegen Chrome), ohne shortcuts (kennt Firefox auf Android nicht). Der Test „Als App: Manifest für Firefox“ hält beide gleich.
 * baseUrl ist der Ordner der App mit Schrägstrich am Ende: Im data:-Manifest gehen keine relativen Adressen.
 */
function buildThemedManifest(color, baseUrl, iconTag) {
  const icon = (src, size, purpose) => ({ src: `${baseUrl}${src}?i=${iconTag}`, sizes: `${size}x${size}`, type: "image/png", purpose });
  return {
    name: "Lauscher",
    short_name: "Lauscher",
    description: "Gehörbildung und Musiktheorie – kostenlos, lokal und offline.",
    lang: "de",
    start_url: baseUrl,
    scope: baseUrl,
    display: "standalone",
    orientation: "any",
    background_color: color,
    theme_color: color,
    icons: [
      icon("icons/icon-192.png", 192, "any"),
      icon("icons/icon-512.png", 512, "any"),
      icon("icons/icon-maskable-192.png", 192, "maskable"),
      icon("icons/icon-maskable-512.png", 512, "maskable")
    ]
  };
}

function isFirefoxOnAndroid() {
  const ua = typeof navigator === "undefined" ? "" : String(navigator.userAgent || "");
  return /Android/.test(ua) && /Firefox\//.test(ua);
}

function loadFirefoxManifestChoice() {
  try {
    const raw = JSON.parse(localStorage.getItem(FIREFOX_MANIFEST_STORAGE_KEY));
    return /^#[0-9a-fA-F]{6}$/.test(raw?.color) && Number.isInteger(raw.icon)
      ? { color: raw.color, icon: raw.icon, ok: raw.ok === true } : null;
  } catch (_) {
    return null;
  }
}

function storeFirefoxManifestChoice(choice) {
  try {
    localStorage.setItem(FIREFOX_MANIFEST_STORAGE_KEY, JSON.stringify(choice));
    return true;
  } catch (_) {
    return false;
  }
}

/** { color, icon, ok } für dieses Laden. null: Manifest weglassen, dann behält Firefox Farben und Icon der installierten App. */
function chooseFirefoxManifest(color) {
  const stored = isStandaloneWebApp() ? loadFirefoxManifestChoice() : null;
  // Ohne Netz bekäme Firefox das Icon nicht und ersetzte es durch einen Buchstaben
  if (navigator.onLine === false) return stored;
  if (stored?.ok && stored.color === color) return stored;
  let icon = Math.floor(Math.random() * 10000);
  if (icon === stored?.icon) icon += 1;
  const next = { color, icon, ok: false };
  if (!isStandaloneWebApp()) return next;
  return storeFirefoxManifestChoice(next) ? next : null; // ohne Speicher gälte jeder Start als Änderung
}

/** Merkt sich, ob das Icon gerade erreichbar war. HEAD, weil der Service Worker GET aus seinem Cache beantwortet. */
async function confirmFirefoxIcon(choice, iconUrl) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), FIREFOX_ICON_CHECK_MS);
  try {
    const response = await fetch(iconUrl, { method: "HEAD", cache: "no-store", signal: abort.signal });
    if (response.ok) storeFirefoxManifestChoice({ ...choice, ok: true });
  } catch (_) {
    // nicht erreichbar: beim nächsten Öffnen neu versuchen
  } finally {
    clearTimeout(timer);
  }
}

/** Muss vor DOMContentLoaded laufen, die Farbe hat das Skript im <head> schon gesetzt. */
function applyFirefoxThemeManifest() {
  if (!isFirefoxOnAndroid()) return;
  const link = document.querySelector('link[rel="manifest"]');
  const color = document.getElementById("metaThemeColor")?.getAttribute("content") || "";
  if (!link || !/^#[0-9a-fA-F]{6}$/.test(color)) return;
  const choice = chooseFirefoxManifest(color);
  if (!choice) {
    link.remove();
    return;
  }
  const manifest = buildThemedManifest(choice.color, new URL("./", window.location.href).href, choice.icon);
  link.setAttribute("href", `data:application/manifest+json,${encodeURIComponent(JSON.stringify(manifest))}`);
  if (isStandaloneWebApp() && !choice.ok && navigator.onLine !== false) {
    // Firefox lädt das Icon ebenfalls erst nach dem Start
    window.addEventListener("load", () => confirmFirefoxIcon(choice, manifest.icons[3].src), { once: true });
  }
}

applyFirefoxThemeManifest();
