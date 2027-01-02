// Über-Fenster: Version, Neuigkeiten, Rechtstexte, Kontakt, Feedback, Teilen und Unterstützen
"use strict";

function renderAboutModalContent() {
  // Kopf zeigt das App-Icon (Squircle, reines CSS) – nichts zu rendern
  document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
  document.getElementById("aboutContactFallback")?.classList.add("hidden");
  document.querySelector('[data-about-action="rate"]')?.classList.toggle("hidden", !ABOUT_RATE_ENABLED);
  document.querySelector('[data-about-action="donate"]')?.classList.toggle("hidden", !ABOUT_SUPPORT_ENABLED);
  const isNative = isRunningInNativeApp();
  document.querySelector('[data-about-action="web-version"]')?.classList.toggle("hidden", !isNative);
  renderAboutInstallEntry();
  renderAboutVersionBadge();
  showAboutMainPane();
}

// ---------- Über-Fenster: Rechtstexte (Datenschutz, Nutzungsbedingungen & Lizenzen) ----------
// Texte kommen aus legal.js (gleiche Quelle wie privacy.html, terms.html & licenses.html).
// Die Ansicht ersetzt im Über-Fenster Kopf und Link-Liste; „Zurück“ (Knopf, Android-Taste)
// führt zur Übersicht, das ✕ schließt das ganze Fenster.

function isAboutLegalOpen() {
  const pane = document.getElementById("aboutLegalPane");
  return Boolean(pane && !pane.classList.contains("hidden") && getOpenModalName() === "about");
}

function isAboutHelpOpen() {
  const pane = document.getElementById("aboutHelpPane");
  return Boolean(pane && !pane.classList.contains("hidden") && getOpenModalName() === "about");
}

function isAboutWhatsNewOpen() {
  const pane = document.getElementById("aboutWhatsNewPane");
  return Boolean(pane && !pane.classList.contains("hidden") && getOpenModalName() === "about");
}

function isAboutFeedbackOpen() {
  const pane = document.getElementById("aboutFeedbackPane");
  return Boolean(pane && !pane.classList.contains("hidden") && getOpenModalName() === "about");
}

function isAboutSubPaneOpen() {
  return isAboutLegalOpen() || isAboutHelpOpen() || isAboutWhatsNewOpen() || isAboutFeedbackOpen();
}

// Unteransicht -> [Ansicht, Klasse am Fensterinhalt, „Zurück“-Knopf]
const ABOUT_SUB_PANES = {
  legal: ["aboutLegalPane", "is-legal-open", "aboutLegalBackBtn"],
  help: ["aboutHelpPane", "is-help-open", "aboutHelpBackBtn"],
  "whats-new": ["aboutWhatsNewPane", "is-whats-new-open", "aboutWhatsNewBackBtn"],
  feedback: ["aboutFeedbackPane", "is-feedback-open", "aboutFeedbackBackBtn"]
};

/** Zeigt genau eine Unteransicht, ohne Namen die Übersicht. */
function showAboutPane(name = null) {
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  Object.entries(ABOUT_SUB_PANES).forEach(([key, [paneId, bodyClass]]) => {
    document.getElementById(paneId)?.classList.toggle("hidden", key !== name);
    body?.classList.toggle(bodyClass, key === name);
  });
}

function showAboutMainPane() {
  showAboutPane();
}

function openAboutSubPane(name, { focusBack = true } = {}) {
  document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
  document.getElementById("aboutContactFallback")?.classList.add("hidden");
  showAboutPane(name);
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  if (body) body.scrollTop = 0;
  if (!focusBack) return;
  try { document.getElementById(ABOUT_SUB_PANES[name][2])?.focus({ preventScroll: true }); } catch (_) {}
}

function openAboutHelp() {
  openAboutSubPane("help");
}

function closeAboutHelp() {
  if (!isAboutHelpOpen()) return;
  showAboutMainPane();
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  if (body) body.scrollTop = 0;
  try { document.querySelector('#aboutBackdrop [data-about-action="help"]')?.focus({ preventScroll: true }); } catch (_) {}
}

function closeAboutWhatsNew() {
  if (!isAboutWhatsNewOpen()) return;
  showAboutMainPane();
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  if (body) body.scrollTop = 0;
  try { document.querySelector('#aboutBackdrop [data-about-action="whats-new"]')?.focus({ preventScroll: true }); } catch (_) {}
}

function openAboutFeedback() {
  renderAboutFeedback();
  openAboutSubPane("feedback");
  loadFeedbackDeviceHints();
}

function closeAboutFeedback() {
  if (!isAboutFeedbackOpen()) return;
  showAboutMainPane();
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  if (body) body.scrollTop = 0;
  try { document.querySelector('#aboutBackdrop [data-about-action="feedback"]')?.focus({ preventScroll: true }); } catch (_) {}
}

function closeAboutSubPane() {
  if (isAboutHelpOpen()) {
    closeAboutHelp();
    return true;
  }
  if (isAboutWhatsNewOpen()) {
    closeAboutWhatsNew();
    return true;
  }
  if (isAboutFeedbackOpen()) {
    closeAboutFeedback();
    return true;
  }
  if (isAboutLegalOpen()) {
    closeAboutLegal();
    return true;
  }
  return false;
}

function ensureLegalScriptLoaded(onLoaded) {
  if (typeof getLegalDocument === "function") {
    if (typeof onLoaded === "function") onLoaded();
    return Promise.resolve(true);
  }
  return ensureLazyModuleLoaded("legal").then((ok) => {
    if (ok && typeof onLoaded === "function") {
      try { onLoaded(); } catch (err) { console.warn("Rechtstext nach Nachladen:", err); }
    }
    return ok;
  });
}

function ensureWhatsNewScriptLoaded(onLoaded) {
  if (typeof getWhatsNewData === "function") {
    if (typeof onLoaded === "function") onLoaded();
    return Promise.resolve(true);
  }
  return ensureLazyModuleLoaded("whats-new").then((ok) => {
    if (ok && typeof onLoaded === "function") {
      try { onLoaded(); } catch (err) { console.warn("Was ist neu nach Nachladen:", err); }
    }
    return ok;
  });
}

function renderAboutWhatsNewList() {
  const list = document.getElementById("aboutWhatsNewList");
  const langNotice = document.getElementById("aboutWhatsNewLangNotice");
  if (!list) return;
  if (typeof getWhatsNewData !== "function") {
    const appLang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
    const fallback = (typeof getStaticI18nText === "function" ? getStaticI18nText("about.whatsNewLoadError") : "")
      || (appLang === "de"
        ? "Die Änderungsnotizen konnten gerade nicht geladen werden."
        : "Release notes could not be loaded right now.");
    list.replaceChildren();
    const p = document.createElement("p");
    p.className = "about-help-text";
    p.textContent = fallback;
    list.appendChild(p);
    langNotice?.classList.add("hidden");
    return;
  }
  const appLang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const data = getWhatsNewData(appLang);
  langNotice?.classList.toggle("hidden", !data.showLangNotice);

  const currentVersion = getAppVersionInfo().name;
  const currentBadgeLabel = data.lang === "de" ? "Aktuell" : "Current";

  list.setAttribute("lang", data.lang);
  list.setAttribute("dir", "ltr");
  list.replaceChildren();

  data.releases.forEach((rel, idx) => {
    const card = document.createElement("article");
    card.className = "about-help-card about-whats-new-card";

    const head = document.createElement("div");
    head.className = "about-whats-new-head";

    const versionRow = document.createElement("div");
    versionRow.className = "about-whats-new-version-row";

    const heading = document.createElement("h3");
    heading.className = "about-help-card-title about-whats-new-version";
    heading.textContent = rel.version;
    versionRow.appendChild(heading);

    if (idx === 0 && currentVersion && rel.version === currentVersion) {
      const badge = document.createElement("span");
      badge.className = "about-whats-new-badge";
      badge.textContent = currentBadgeLabel;
      versionRow.appendChild(badge);
    }

    head.appendChild(versionRow);

    if (rel.dateLabel) {
      const timeEl = document.createElement("time");
      timeEl.className = "about-whats-new-date";
      if (rel.date) timeEl.setAttribute("datetime", rel.date);
      timeEl.textContent = rel.dateLabel;
      head.appendChild(timeEl);
    }

    card.appendChild(head);

    if (rel.items.length) {
      const ul = document.createElement("ul");
      ul.className = "about-help-bullets about-whats-new-bullets";
      rel.items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    list.appendChild(card);
  });
}

function openAboutWhatsNew() {
  if (typeof getWhatsNewData !== "function") {
    ensureWhatsNewScriptLoaded().then((ok) => {
      const aboutEl = document.getElementById("aboutBackdrop");
      if (getOpenModalName() === "about" || (aboutEl && !aboutEl.classList.contains("modal-hidden"))) {
        if (ok) {
          openAboutWhatsNew();
        } else {
          renderAboutWhatsNewList();
          openAboutSubPane("whats-new");
        }
      }
    });
    return;
  }
  renderAboutWhatsNewList();
  openAboutSubPane("whats-new");
}

function openAboutLegal(kind = "privacy") {
  if (typeof getLegalDocument !== "function") {
    ensureLegalScriptLoaded(() => {
      if (getOpenModalName() === "about" || document.getElementById("aboutBackdrop") && !document.getElementById("aboutBackdrop").classList.contains("modal-hidden")) {
        openAboutLegal(kind);
      }
    });
    return;
  }
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const doc = getLegalDocument(kind, lang);
  if (!doc) return;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text || "";
  };
  setText("aboutLegalBackBtn", `← ${tr("Zurück", "Back", { fr: "Retour", es: "Volver", it: "Indietro", nl: "Terug", da: "Tilbage", no: "Tilbake", pl: "Wstecz", cs: "Zpět", tr: "Geri", uk: "Назад", ur: "واپس", ar: "رجوع", sv: "Tillbaka", el: "Πίσω", fi: "Takaisin", pt: "Voltar", ja: "戻る", ko: "뒤로", hu: "Vissza" })}`);
  setText("aboutLegalTitle", doc.title);
  setText("aboutLegalMeta", doc.updated);
  const draftEl = document.getElementById("aboutLegalDraft");
  if (draftEl) {
    draftEl.textContent = doc.draftNotice || "";
    draftEl.classList.toggle("hidden", !doc.isDraft);
  }
  const langEl = document.getElementById("aboutLegalLangNotice");
  if (langEl) {
    langEl.textContent = doc.langNotice || "";
    langEl.classList.toggle("hidden", !doc.langNotice);
  }
  const content = document.getElementById("aboutLegalContent");
  if (content) {
    content.innerHTML = doc.html;
    content.setAttribute("lang", doc.lang);
    content.setAttribute("dir", "ltr");
    content.querySelectorAll("[data-legal-nav]").forEach(link => {
      link.addEventListener("click", (e) => {
        const targetKind = link.dataset.legalNav;
        if (!targetKind) return;
        e.preventDefault();
        openAboutLegal(targetKind);
      });
    });
  }
  const onlineLink = document.getElementById("aboutLegalOnlineLink");
  const onlineRow = onlineLink?.closest(".about-legal-link-row");
  const baseUrl = doc.onlineUrl || (kind === "privacy" && typeof LAUSCHER_PRIVACY_URL === "string" ? LAUSCHER_PRIVACY_URL : "");
  if (onlineLink && baseUrl) {
    onlineLink.href = doc.lang === "en" ? `${baseUrl}?lang=en` : baseUrl;
    onlineLink.textContent = `${tr("Online-Fassung öffnen", "Open online version", { fr: "Ouvrir la version en ligne", es: "Abrir la versión en línea", it: "Apri la versione online", nl: "Online versie openen", da: "Åbn netversion", no: "Åpne nettversjon", pl: "Otwórz wersję online", cs: "Otevřít online verzi", tr: "Çevrimiçi sürümü aç", uk: "Відкрити онлайн-версію", ur: "آن لائن ورژن کھولیں", ar: "فتح النسخة عبر الإنترنت", sv: "Öppna onlineversionen", el: "Άνοιγμα διαδικτυακής έκδοσης", fi: "Avaa verkkoversio", pt: "Abrir versão online", ja: "オンライン版を開く", ko: "온라인 버전 열기", hu: "Online változat megnyitása" })} ↗`;
    onlineRow?.classList.remove("hidden");
  } else {
    onlineRow?.classList.add("hidden");
  }

  openAboutSubPane("legal", { focusBack: false });
}

function closeAboutLegal() {
  if (!isAboutLegalOpen()) return;
  showAboutMainPane();
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  if (body) body.scrollTop = 0;
}

// ---------- Über-Fenster: Aktionen ----------
// Adresse der eigenen Domain, Postfach bei Proton Mail (Anbieter steht in der Datenschutzerklärung).
const LAUSCHER_CONTACT_EMAIL = "info@lauscher.app";
// Eigene Adresse für „Feedback geben“, ebenfalls auf der eigenen Domain
const LAUSCHER_FEEDBACK_EMAIL = "feedback@lauscher.app";
// „App bewerten“ erst einblenden, wenn Lauscher in den App-Stores ist (dann Store-Link in handleAboutAction ergänzen).
const ABOUT_RATE_ENABLED = false;
// Freiwillige Unterstützung (Ko-fi). Bei späterer Store-Einreichung prüfen, ob externe Links zulässig sind.
// Vorerst ausgeblendet; zum Reaktivieren auf true setzen (dann auch Ko-fi
// in legal.js wieder beschreiben: Datenschutz und Nutzungsbedingungen, DE + EN).
const LAUSCHER_SUPPORT_URL = "https://ko-fi.com/lauscher";
const ABOUT_SUPPORT_ENABLED = false;

function handleAboutAction(action) {
  document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
  document.getElementById("aboutContactFallback")?.classList.add("hidden");
  if (action === "help") {
    openAboutHelp();
    return;
  }
  if (action === "whats-new") {
    openAboutWhatsNew();
    return;
  }
  if (action === "feedback") {
    openAboutModal("feedback"); // auch aus den Einstellungen
    return;
  }
  if (action === "contact") {
    openContactMail();
    return;
  }
  if (action === "donate") {
    openSupportPage();
    return;
  }
  if (action === "imprint") {
    openAboutLegal("imprint");
    return;
  }
  if (action === "privacy") {
    openAboutLegal("privacy");
    return;
  }
  if (action === "terms") {
    openAboutLegal("terms");
    return;
  }
  if (action === "licenses") {
    openAboutLegal("licenses");
    return;
  }
  if (action === "share") {
    shareLauscherApp();
    return;
  }
  if (action === "web-version") {
    openWebVersionPage();
    return;
  }
  if (action === "install-guide") {
    openAppInstallGuide();
    return;
  }
  if (action === "discover") {
    openLauscherSitePage(getAppLanguage() === "de" ? "entdecken" : "en/discover");
    return;
  }
  if (action === "teachers") {
    openTeachersPage();
    return;
  }
  if (action === "get-app") {
    openAndroidAppPage();
    return;
  }
  // Noch nicht verknüpfte Einträge
  document.getElementById("aboutPlaceholderNotice")?.classList.remove("hidden");
}

function getAppVersionInfo() {
  const v = typeof LAUSCHER_VERSION !== "undefined" ? LAUSCHER_VERSION : null;
  return {
    name: String(v?.name || ""),
    build: Number.isFinite(Number(v?.build)) ? Number(v.build) : 0,
    date: String(v?.date || "")
  };
}

// z. B. "0.9.0-beta (Build 1)"
function getAppVersionLabel() {
  const { name, build } = getAppVersionInfo();
  if (!name) return "";
  return build ? `${name} (Build ${build})` : name;
}

function renderAboutVersionBadge() {
  const badge = document.getElementById("aboutVersionBadge");
  if (!badge) return;
  const word = (typeof getStaticI18nText === "function" ? getStaticI18nText("about.version") : "") || "Version";
  const label = getAppVersionLabel();
  badge.textContent = label ? `${word} ${label}` : word;
}

/** mailto-Adresse mit Betreff und Text. Zeilenenden als CRLF (RFC 6068), sonst zeigt Outlook alles in einer Zeile. */
function buildMailtoUrl(address, subject, body) {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
}

// Android- und iOS-App: Capacitor reicht mailto: an das Mail-Programm weiter; Browser öffnen den Standard-Mailer.
function openMailto(url) {
  const a = document.createElement("a");
  a.href = url;
  a.rel = "noopener";
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
}

function buildContactMailUrl() {
  const subject = tr("Lauscher – Nachricht", "Lauscher – Message", {
    fr: "Lauscher – Message",
    es: "Lauscher – Mensaje",
    it: "Lauscher – Messaggio", nl: "Lauscher – Bericht",
    da: "Lauscher – Melding",
    no: "Lauscher – Melding",
    pl: "Lauscher – Wiadomość",
    cs: "Lauscher – zpráva",
    tr: "Lauscher – Mesaj",
    uk: "Lauscher – Повідомлення",
    ur: "Lauscher – پیغام",
    ar: "Lauscher – رسالة",
    sv: "Lauscher – Meddelande",
    el: "Lauscher – Μήνυμα",
    fi: "Lauscher – Viesti",
    pt: "Lauscher – Mensagem",
    ja: "Lauscher – お問い合わせ",
    ko: "Lauscher – 문의",
    hu: "Lauscher – üzenet"
  });
  const greeting = tr("Hallo,", "Hi,", { fr: "Bonjour,", es: "Hola:", it: "Ciao,", nl: "Hallo,", da: "Hej,", no: "Hei,", pl: "Cześć,", cs: "Dobrý den,", tr: "Merhaba,", uk: "Привіт,", ur: "السلام علیکم،", ar: "مرحباً،", sv: "Hej,", el: "Γεια σου,", fi: "Hei,", pt: "Olá,", ja: "こんにちは。", ko: "안녕하세요,", hu: "Szia," });
  const isNativeApp = Boolean(getCapacitorNativePlugin("App"));
  const isIosApp = isNativeApp && window.Capacitor?.getPlatform?.() === "ios";
  const platform = isIosApp
    ? tr("iOS-App", "iOS app", { fr: "Application iOS", es: "App de iOS", it: "App iOS", nl: "iOS-app", da: "iOS-app", no: "iOS-app", pl: "Aplikacja iOS", cs: "Aplikace pro iOS", tr: "iOS uygulaması", uk: "iOS-застосунок", ur: "iOS ایپ", ar: "تطبيق iOS", sv: "iOS-app", el: "Εφαρμογή iOS", fi: "iOS-sovellus", pt: "App para iOS", ja: "iOSアプリ", ko: "iOS 앱", hu: "iOS-app" })
    : isNativeApp
    ? tr("Android-App", "Android app", { fr: "Application Android", es: "App de Android", it: "App Android", nl: "Android-app", da: "Android-app", no: "Android-app", pl: "Aplikacja Android", cs: "Aplikace pro Android", tr: "Android uygulaması", uk: "Android-застосунок", ur: "اینڈرائیڈ ایپ", ar: "تطبيق أندرويد", sv: "Android-app", el: "Εφαρμογή Android", fi: "Android-sovellus", pt: "App para Android", ja: "Androidアプリ", ko: "Android 앱", hu: "Android-app" })
    : tr("Browser", "Browser", { fr: "Navigateur", es: "Navegador", it: "Browser", nl: "Browser", da: "Browser", no: "Nettleser", pl: "Przeglądarka", cs: "Prohlížeč", tr: "Tarayıcı", uk: "Браузер", ur: "براؤزر", ar: "المتصفح", sv: "Webbläsare", el: "Πρόγραμμα περιήγησης", fi: "Selain", pt: "Navegador", ja: "ブラウザ", ko: "브라우저", hu: "Böngésző" });
  const version = getAppVersionLabel();
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const infoLine = [version ? `Lauscher ${version}` : "Lauscher", platform, lang.toUpperCase()].join(" · ");
  const body = `${greeting}\n\n\n\n—\n${infoLine}`;
  return buildMailtoUrl(LAUSCHER_CONTACT_EMAIL, subject, body);
}

function openContactMail() {
  openMailto(buildContactMailUrl());
  showContactFallback();
}

// ---------- Über-Fenster: Feedback geben ----------
// Bereitet nur eine E-Mail vor, gesendet wird nichts. Die Infozeile steht sichtbar in der Ansicht
// und lässt sich in der Nachricht löschen (Datenschutz: legal.js, Abschnitt „Kontakt per E-Mail“).
let _feedbackDeviceHints = null; // Modell und Systemversion, die Chrome nicht mehr im User-Agent nennt

function loadFeedbackDeviceHints() {
  const request = typeof navigator !== "undefined" && navigator.userAgentData?.getHighEntropyValues?.(["model", "platformVersion"]);
  request?.then?.((hints) => {
    _feedbackDeviceHints = { model: String(hints?.model || ""), platformVersion: String(hints?.platformVersion || "") };
    renderAboutFeedback();
  }).catch(() => {});
}

/** Gerät und System, z. B. "iPhone, iOS 26.1", "Pixel 8, Android 16", "Windows 11" */
function describeFeedbackDevice(ua, { hints = null, isIos = false } = {}) {
  const shortVersion = (value) => String(value || "").replace(/_/g, ".").replace(/(\.0)+$/, "");
  const hintVersion = shortVersion(hints?.platformVersion);
  if (isIos || /iPhone|iPad|iPod/.test(ua)) {
    const isPhone = /iPhone|iPod/.test(ua);
    const safari = /CriOS|FxiOS|EdgiOS/.test(ua) ? "" : shortVersion(ua.match(/Version\/([\d.]+)/)?.[1]);
    const os = shortVersion(ua.match(/OS (\d+_\d+)/)?.[1]);
    // Seit iOS 26 bleibt die Systemversion im User-Agent bei 18.6/18.7 stehen, die von Safari stimmt weiter
    const version = safari || (/^18\.[67]$/.test(os) ? `${os}+` : os);
    return [isPhone ? "iPhone" : "iPad", version && `${isPhone ? "iOS" : "iPadOS"} ${version}`].filter(Boolean).join(", ");
  }
  const android = ua.match(/Android ([\d.]+)(?:; ([^;)]+))?/);
  if (android) {
    const model = hints?.model || String(android[2] || "").replace(/ Build\/.*$/, "").trim();
    const isReduced = model === "K" || android[2] === "K"; // gekürzter User-Agent: immer "Android 10; K"
    const version = hintVersion || (isReduced ? "" : shortVersion(android[1]));
    const name = /^(K|Mobile|Tablet|wv)$/.test(model) ? "" : model;
    return [name, version ? `Android ${version}` : "Android"].filter(Boolean).join(", ");
  }
  if (/Windows/.test(ua)) return hintVersion ? `Windows ${Number.parseInt(hintVersion, 10) >= 13 ? 11 : 10}` : "Windows";
  if (/Macintosh/.test(ua)) return hintVersion ? `Mac, macOS ${hintVersion}` : "Mac";
  if (/CrOS/.test(ua)) return "ChromeOS";
  return /Linux/.test(ua) ? "Linux" : "";
}

/** Browser mit Hauptversion, z. B. "Firefox 146" */
function describeFeedbackBrowser(ua) {
  const known = [
    ["Edge", /(?:Edg|EdgA|EdgiOS)\/(\d+)/], ["Opera", /(?:OPR|OPT)\/(\d+)/], ["Samsung Internet", /SamsungBrowser\/(\d+)/],
    ["Firefox", /(?:Firefox|FxiOS)\/(\d+)/], ["WebView", /; wv\).*Chrome\/(\d+)/], ["Chrome", /(?:Chrome|CriOS)\/(\d+)/],
    ["Safari", /Version\/(\d+).*Safari\//]
  ];
  const hit = known.find(([, pattern]) => pattern.test(ua));
  return hit ? `${hit[0]} ${ua.match(hit[1])[1]}` : "";
}

/** Infozeile am Ende der Nachricht: Version, App oder Browser, Gerät, Sprache */
function getFeedbackInfoLine() {
  const ua = typeof navigator === "undefined" ? "" : String(navigator.userAgent || "");
  const version = getAppVersionLabel();
  const app = isRunningInNativeApp()
    ? (window.Capacitor?.getPlatform?.() === "ios" ? "iOS-App" : "Android-App")
    : isStandaloneWebApp() ? "Web-App" : "Browser";
  return [
    version ? `Lauscher ${version}` : "Lauscher",
    app,
    describeFeedbackDevice(ua, { hints: _feedbackDeviceHints, isIos: isIOSLikeDevice() }),
    describeFeedbackBrowser(ua),
    getAppLanguage().toUpperCase()
  ].filter(Boolean).join(" · ");
}

function renderAboutFeedback() {
  const info = document.getElementById("aboutFeedbackInfo");
  if (info) info.textContent = getFeedbackInfoLine();
  const address = document.getElementById("aboutFeedbackAddress");
  if (address) address.textContent = LAUSCHER_FEEDBACK_EMAIL;
  const copyBtn = document.getElementById("aboutFeedbackCopyBtn");
  if (copyBtn) copyBtn.textContent = getCopyContactLabel(false);
}

/** kind: "bug" | "idea" | "other" */
function buildFeedbackMailUrl(kind) {
  const gap = "\n\n\n";
  const mails = {
    bug: {
      subject: tr("Lauscher – Fehler", "Lauscher – Bug"),
      text: `${tr("Was ist passiert?", "What happened?")}${gap}${tr("Wo in Lauscher war das, zum Beispiel in welcher Übung?", "Where in Lauscher was it, for example in which exercise?")}${gap}`
    },
    idea: {
      subject: tr("Lauscher – Idee", "Lauscher – Idea"),
      text: `${tr("Was wünschst du dir?", "What would you like to see?")}${gap}${tr("Wobei würde dir das helfen?", "What would it help you with?")}${gap}`
    },
    other: { subject: "Lauscher – Feedback", text: gap }
  };
  const { subject, text } = mails[kind] || mails.other;
  return buildMailtoUrl(LAUSCHER_FEEDBACK_EMAIL, subject, `${text}—\n${getFeedbackInfoLine()}`);
}

async function copyFeedbackAddress() {
  const btn = document.getElementById("aboutFeedbackCopyBtn");
  const ok = await copyTextToClipboard(LAUSCHER_FEEDBACK_EMAIL, document.getElementById("aboutFeedbackAddress"));
  if (!btn || !ok) return;
  btn.textContent = getCopyContactLabel(true);
  setTimeout(() => { btn.textContent = getCopyContactLabel(false); }, 1800);
}

function showContactFallback() {
  showAboutCopyFallback({
    message: tr(
      "Falls sich kein Mail-Programm geöffnet hat, schreib einfach an:",
      "If no mail app opened, just write to:",
      {
        fr: "Si aucune application de messagerie ne s’est ouverte, écris simplement à :",
        es: "Si no se ha abierto ninguna app de correo, escribe a:",
        it: "Se non si è aperta nessuna app di posta, scrivi semplicemente a:", nl: "Als er geen e-mailapp is geopend, schrijf dan gewoon naar:",
        da: "Hvis ingen e-mailapp åbnet sig, skriv kun til:",
        no: "Hvis ingen e-postapp åpnet seg, skriv bare til:",
        pl: "Jeśli nie otworzyła się aplikacja pocztowa, napisz po prostu na:",
        cs: "Pokud se neotevřel žádný e-mailový program, napiš prostě na:",
        tr: "E-posta uygulaması açılmadıysa doğrudan şu adrese yaz:",
        uk: "Якщо поштовий застосунок не відкрився, просто напиши на:",
        ur: "اگر کوئی میل ایپ نہیں کھلی تو اس پتے پر لکھیں:",
        ar: "إذا لم يُفتح تطبيق البريد، اكتب مباشرةً إلى:",
        sv: "Om ingen e-postapp öppnades kan du skriva till:",
        el: "Αν δεν άνοιξε εφαρμογή email, γράψε απλώς στη διεύθυνση:",
        fi: "Jos sähköpostisovellus ei auennut, kirjoita osoitteeseen:",
        pt: "Se nenhum app de e-mail abriu, escreva para:",
        ja: "メールアプリが開かない場合は、こちらへお送りください：",
        ko: "메일 앱이 열리지 않았다면 아래 주소로 보내 주세요:",
        hu: "Ha nem nyílt meg levelezőprogram, írj egyszerűen ide:"
      }
    ),
    value: LAUSCHER_CONTACT_EMAIL,
    kind: "address"
  });
}

// Hinweis-Box unter der Link-Liste: Text + kopierbarer Wert (Mail-Adresse oder Link)
function showAboutCopyFallback({ message = "", value = "", kind = "address" } = {}) {
  const box = document.getElementById("aboutContactFallback");
  if (!box) return;
  box.dataset.copyValue = value;
  box.dataset.copyKind = kind;
  const text = document.getElementById("aboutContactFallbackText");
  if (text) text.textContent = message;
  const addr = document.getElementById("aboutContactAddress");
  if (addr) addr.textContent = value;
  const copyBtn = document.getElementById("aboutCopyContactBtn");
  if (copyBtn) copyBtn.textContent = getCopyContactLabel(false, kind);
  document.getElementById("aboutShareTargets")?.classList.add("hidden");
  box.classList.remove("hidden");
}

function getCopyContactLabel(copied, kind = "address") {
  if (copied) {
    return tr("✓ Kopiert", "✓ Copied", { fr: "✓ Copié", es: "✓ Copiado", it: "✓ Copiato", nl: "✓ Gekopieerd", da: "✓ Kopieret", no: "✓ Kopiert", pl: "✓ Skopiowano", cs: "✓ Zkopírováno", tr: "✓ Kopyalandı", uk: "✓ Скопійовано", ur: "✓ کاپی ہو گیا", ar: "✓ تم النسخ", sv: "✓ Kopierat", el: "✓ Αντιγράφηκε", fi: "✓ Kopioitu", pt: "✓ Copiado", ja: "✓ コピーしました", ko: "✓ 복사됨", hu: "✓ Másolva" });
  }
  return kind === "link"
    ? tr("Link kopieren", "Copy link", { fr: "Copier le lien", es: "Copiar enlace", it: "Copia link", nl: "Link kopiëren", da: "Kopier link", no: "Kopier lenke", pl: "Kopiuj link", cs: "Kopírovat odkaz", tr: "Bağlantıyı kopyala", uk: "Копіювати посилання", ur: "لنک کاپی کریں", ar: "نسخ الرابط", sv: "Kopiera länk", el: "Αντιγραφή συνδέσμου", fi: "Kopioi linkki", pt: "Copiar link", ja: "リンクをコピー", ko: "링크 복사", hu: "Link másolása" })
    : tr("Adresse kopieren", "Copy address", { fr: "Copier l’adresse", es: "Copiar dirección", it: "Copia indirizzo", nl: "Adres kopiëren", da: "Kopier adresse", no: "Kopier adresse", pl: "Kopiuj adres", cs: "Kopírovat adresu", tr: "Adresi kopyala", uk: "Копіювати адресу", ur: "پتہ کاپی کریں", ar: "نسخ العنوان", sv: "Kopiera adressen", el: "Αντιγραφή διεύθυνσης", fi: "Kopioi osoite", pt: "Copiar endereço", ja: "アドレスをコピー", ko: "주소 복사", hu: "Cím másolása" });
}

async function copyTextToClipboard(value, selectEl = null) {
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      ok = true;
    }
  } catch (_e) {}
  if (!ok && selectEl) {
    // Rückfall: Text markieren, damit er per Systemmenü kopiert werden kann
    const sel = window.getSelection?.();
    if (sel && document.createRange) {
      const range = document.createRange();
      range.selectNodeContents(selectEl);
      sel.removeAllRanges();
      sel.addRange(range);
      try { ok = document.execCommand?.("copy") || false; } catch (_e) {}
    }
  }
  return ok;
}

async function copyContactAddressToClipboard() {
  const box = document.getElementById("aboutContactFallback");
  const btn = document.getElementById("aboutCopyContactBtn");
  const value = box?.dataset.copyValue || LAUSCHER_CONTACT_EMAIL;
  const kind = box?.dataset.copyKind || "address";
  const ok = await copyTextToClipboard(value, document.getElementById("aboutContactAddress"));
  if (btn && ok) {
    btn.textContent = getCopyContactLabel(true, kind);
    setTimeout(() => { btn.textContent = getCopyContactLabel(false, kind); }, 1800);
  }
}

// ---------- Über-Fenster: Lauscher teilen ----------
const LAUSCHER_WEB_URL = "https://lauscher.app/";

/** Adresse zum Weitergeben, je Sprache eine eigene (/en, /fr …): Messenger zeigen dazu Titel und Text der Seite (scripts/build-language-pages.py) */
function getLauscherShareUrl() {
  const lang = getAppLanguage();
  return lang === "de" ? LAUSCHER_WEB_URL : `${LAUSCHER_WEB_URL}${lang}`;
}

function getShareLauscherText() {
  return tr(
    "Lauscher – ruhiges Gehörtraining ohne Werbung und Tracking. Probier es gleich im Browser aus:",
    "Lauscher – calm ear training without ads or tracking. Try it right in your browser:",
    {
      fr: "Lauscher – un entraînement de l’oreille au calme, sans pub ni pistage. Essaie-le directement dans le navigateur :",
      es: "Lauscher: entrenamiento auditivo tranquilo, sin anuncios ni rastreo. Pruébalo directamente en el navegador:",
      it: "Lauscher – allenamento dell’orecchio in tranquillità, senza pubblicità né tracciamento. Provalo subito nel browser:", nl: "Lauscher – rustige gehoortraining zonder reclame en tracking. Probeer het meteen in de browser:",
      da: "Lauscher – rolig hørelære uden reklame og sporing. Prøv det direkte i browseren:",
      no: "Lauscher – rolig hørelære uten reklame og sporing. Prøv det rett i nettleseren:",
      pl: "Lauscher – spokojny trening słuchu bez reklam i śledzenia. Wypróbuj od razu w przeglądarce:",
      cs: "Lauscher – klidný trénink hudebního sluchu bez reklam a sledování. Vyzkoušej ho rovnou v prohlížeči:",
      tr: "Lauscher – reklamsız ve izlemesiz, sakin kulak eğitimi. Hemen tarayıcıda dene:",
      uk: "Lauscher – спокійне тренування слуху без реклами й стеження. Спробуй одразу в браузері:",
      ur: "Lauscher – اشتہارات اور ٹریکنگ کے بغیر پُرسکون سماعتی تربیت۔ اسے ابھی براؤزر میں آزمائیں:",
      ar: "Lauscher – تدريب سمعي هادئ بلا إعلانات أو تتبّع. جرّبه مباشرةً في المتصفح:",
      sv: "Lauscher – lugn gehörsträning utan reklam eller spårning. Testa direkt i webbläsaren:",
      el: "Lauscher – ήρεμη εξάσκηση της ακοής χωρίς διαφημίσεις και παρακολούθηση. Δοκίμασέ το κατευθείαν στο πρόγραμμα περιήγησης:",
      fi: "Lauscher – rauhallista sävelkorvan harjoittelua ilman mainoksia ja seurantaa. Kokeile heti selaimessa:",
      pt: "Lauscher: percepção musical com calma, sem anúncios nem rastreamento. Experimente direto no navegador:",
      ja: "Lauscher – 広告もトラッキングもない、落ち着いた耳のトレーニング。ブラウザですぐに試せます：",
      ko: "Lauscher – 광고도 추적도 없는 차분한 음감 훈련. 브라우저에서 바로 사용해 보세요:",
      hu: "Lauscher – nyugodt hallásfejlesztés reklám és követés nélkül. Próbáld ki rögtön a böngészőben:"
    }
  );
}

// Direkte Ziele (E-Mail, WhatsApp, Telegram) für Geräte ohne eigenes Teilen-Fenster
function renderAboutShareTargets(text, url) {
  const wrap = document.getElementById("aboutShareTargets");
  if (!wrap) return;
  const message = `${text} ${url}`;
  const mail = document.getElementById("aboutShareMail");
  if (mail) {
    mail.textContent = tr("E-Mail", "Email", { fr: "E-mail", es: "Correo", it: "E-mail", nl: "E-mail", da: "E-post", no: "E-post", pl: "E-mail", cs: "E-mail", tr: "E-posta", uk: "Ел. пошта", ur: "ای میل", ar: "البريد الإلكتروني", sv: "E-post", el: "Email", fi: "Sähköposti", pt: "E-mail", ja: "メール", ko: "이메일", hu: "E-mail" });
    mail.href = `mailto:?subject=${encodeURIComponent("Lauscher")}&body=${encodeURIComponent(message)}`;
    mail.removeAttribute("target");
  }
  const wa = document.getElementById("aboutShareWhatsApp");
  if (wa) wa.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
  const tg = document.getElementById("aboutShareTelegram");
  if (tg) tg.href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  wrap.classList.remove("hidden");
}

async function shareLauscherApp() {
  const title = "Lauscher";
  const text = getShareLauscherText();
  const sharePlugin = getCapacitorNativePlugin("Share");
  try {
    if (sharePlugin) {
      await sharePlugin.share({ title, text, url: getLauscherShareUrl(), dialogTitle: tr("Lauscher teilen", "Share Lauscher", { fr: "Partager Lauscher", es: "Compartir Lauscher", it: "Condividi Lauscher", nl: "Lauscher delen", da: "Del Lauscher", no: "Del Lauscher", pl: "Udostępnij Lauscher", cs: "Sdílet Lauscher", tr: "Lauscher'ı paylaş", uk: "Поділитися Lauscher", ur: "Lauscher شیئر کریں", ar: "مشاركة Lauscher", sv: "Dela Lauscher", el: "Μοιράσου τον Lauscher", fi: "Jaa Lauscher", pt: "Compartilhar o Lauscher", ja: "Lauscherを共有", ko: "Lauscher 공유하기", hu: "A Lauscher megosztása" }) });
      return;
    }
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      await navigator.share({ title, text, url: getLauscherShareUrl() });
      return;
    }
  } catch (err) {
    if (isShareCancelError(err)) return; // Nutzer hat das Teilen-Menü geschlossen
  }
  // Kein Teilen-Menü (z. B. Desktop-Browser): Link kopieren und anzeigen
  const copied = await copyTextToClipboard(getLauscherShareUrl());
  if (copied) {
    showAppToast(`✓ ${tr("Link zu Lauscher kopiert", "Link to Lauscher copied", { fr: "Lien vers Lauscher copié", es: "Enlace a Lauscher copiado", it: "Link di Lauscher copiato", nl: "Link naar Lauscher gekopieerd", da: "Link til Lauscher kopieret", no: "Lenke til Lauscher kopiert", pl: "Skopiowano link do Lauscher", cs: "Odkaz na Lauscher zkopírován", tr: "Lauscher bağlantısı kopyalandı", uk: "Посилання на Lauscher скопійовано", ur: "Lauscher کا لنک کاپی ہو گیا", ar: "تم نسخ رابط Lauscher", sv: "Länken till Lauscher har kopierats", el: "Ο σύνδεσμος για τον Lauscher αντιγράφηκε", fi: "Linkki Lauscheriin kopioitu", pt: "Link do Lauscher copiado", ja: "Lauscherへのリンクをコピーしました", ko: "Lauscher 링크를 복사했어요", hu: "A Lauscher linkje a vágólapra másolva" })}`, "success");
  }
  showAboutCopyFallback({
    message: tr(
      "Dein Gerät bietet hier kein Teilen-Fenster an. Schick den Link direkt weiter oder kopiere ihn:",
      "Your device doesn’t offer a share window here. Send the link directly or copy it:",
      {
        fr: "Ton appareil ne propose pas de fenêtre de partage ici. Envoie le lien directement ou copie-le :",
        es: "Tu dispositivo no ofrece aquí una ventana para compartir. Envía el enlace directamente o cópialo:",
        it: "Il tuo dispositivo non offre qui una finestra di condivisione. Invia direttamente il link o copialo:", nl: "Je apparaat ondersteunt hier geen deelvenster. Stuur de link rechtstreeks door of kopieer hem:",
        da: "Din enhed understøtter ikke deling her. Send linket direkte, eller kopiér det:",
        no: "Enheten din støtter ikke delingsmeny her. Send lenken direkte eller kopier den:",
        pl: "Twoje urządzenie nie oferuje tu okna udostępniania. Wyślij link bezpośrednio albo go skopiuj:",
        cs: "Tvoje zařízení tu nenabízí okno pro sdílení. Pošli odkaz přímo dál, nebo ho zkopíruj:",
        tr: "Cihazın burada bir paylaşım penceresi sunmuyor. Bağlantıyı doğrudan gönder veya kopyala:",
        uk: "Твій пристрій тут не пропонує вікна «Поділитися». Надішли посилання напряму або скопіюй його:",
        ur: "آپ کا آلہ یہاں شیئر کرنے کی ونڈو نہیں دیتا۔ لنک سیدھا بھیجیں یا کاپی کریں:",
        ar: "لا يوفر جهازك نافذة مشاركة هنا. أرسل الرابط مباشرةً أو انسخه:",
        sv: "Din enhet erbjuder inget delningsfönster här. Skicka länken direkt eller kopiera den:",
        el: "Η συσκευή σου δεν προσφέρει εδώ παράθυρο κοινοποίησης. Στείλε τον σύνδεσμο απευθείας ή αντίγραψέ τον:",
        fi: "Laitteessasi ei ole tässä jakoikkunaa. Lähetä linkki suoraan tai kopioi se:",
        pt: "Seu aparelho não oferece uma janela de compartilhamento aqui. Envie o link diretamente ou copie-o:",
        ja: "この端末では、共有画面を開けません。リンクを直接送るか、コピーしてください：",
        ko: "이 기기에서는 공유 창을 열 수 없어요. 링크를 직접 보내거나 복사하세요:",
        hu: "Az eszközöd itt nem kínál megosztási ablakot. Küldd tovább közvetlenül a linket, vagy másold ki:"
      }
    ),
    value: getLauscherShareUrl(),
    kind: "link"
  });
  renderAboutShareTargets(text, getLauscherShareUrl());
}

// ---------- Über-Fenster: Lauscher unterstützen (Ko-fi) ----------
function openSupportPage() {
  const a = document.createElement("a");
  a.href = LAUSCHER_SUPPORT_URL;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
  showAboutCopyFallback({
    message: tr(
      "Falls sich die Unterstützungs-Seite nicht automatisch geöffnet hat, findest du sie hier:",
      "If the support page didn’t open automatically, you can find it here:",
      {
        fr: "Si la page de soutien ne s’est pas ouverte automatiquement, tu la trouveras ici :",
        es: "Si la página de apoyo no se abrió automáticamente, la encontrarás aquí:",
        it: "Se la pagina di supporto non si è aperta automaticamente, la trovi qui:", nl: "Als de supportpagina niet automatisch is geopend, vind je die hier:",
        da: "Hvis støttesiden ikke åbnet sig automatisk, finder du den her:",
        no: "Hvis støttesiden ikke åpnet seg automatisk, finner du den her:",
        pl: "Jeśli strona wsparcia nie otworzyła się automatycznie, znajdziesz ją tutaj:",
        cs: "Pokud se stránka podpory neotevřela automaticky, najdeš ji tady:",
        tr: "Destek sayfası otomatik olarak açılmadıysa burada bulabilirsin:",
        uk: "Якщо сторінка підтримки не відкрилася автоматично, її можна знайти тут:",
        ur: "اگر سپورٹ صفحہ خودکار طور پر نہیں کھلا تو آپ اسے یہاں کھول سکتے ہیں:",
        ar: "إذا لم تُفتح صفحة الدعم تلقائياً، يمكنك العثور عليها هنا:",
        sv: "Om supportsidan inte öppnades automatiskt hittar du den här:",
        el: "Αν η σελίδα υποστήριξης δεν άνοιξε αυτόματα, θα τη βρεις εδώ:",
        fi: "Jos tukisivu ei auennut automaattisesti, löydät sen täältä:",
        pt: "Se a página de apoio não abriu sozinha, você a encontra aqui:",
        ja: "応援ページが自動で開かなかった場合は、こちらから開けます：",
        ko: "후원 페이지가 자동으로 열리지 않았다면 여기에서 열 수 있어요:",
        hu: "Ha a támogatói oldal nem nyílt meg magától, itt találod:"
      }
    ),
    value: LAUSCHER_SUPPORT_URL,
    kind: "link"
  });
}

/** Eigene Seite auf lauscher.app in einem neuen Tab öffnen */
function openLauscherSitePage(path) {
  const a = document.createElement("a");
  a.href = `${LAUSCHER_WEB_URL}${path}`;
  a.target = "_blank";
  a.rel = "noopener";
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
}

/** Seite für Lehrkräfte (teachers.html). Es gibt sie auf Deutsch und Englisch. */
function openTeachersPage() {
  openLauscherSitePage(getAppLanguage() === "de" ? "lehrkraefte" : "en/teachers");
}

function openWebVersionPage() {
  const a = document.createElement("a");
  // Mit Dateiname: Die reine Startadresse gibt Android an die App zurück (js/shared-links.js)
  a.href = `${LAUSCHER_WEB_URL}index.html`;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
  showAboutCopyFallback({
    message: tr(
      "Falls sich die Webversion nicht automatisch geöffnet hat, findest du sie hier:",
      "If the web version didn’t open automatically, you can find it here:",
      {
        fr: "Si la version web ne s’est pas ouverte automatiquement, tu la trouveras ici :",
        es: "Si la versión web no se abrió automáticamente, la encontrarás aquí:",
        it: "Se la versione web non si è aperta automaticamente, la trovi qui:", nl: "Als de webversie niet automatisch is geopend, vind je die hier:",
        da: "Hvis netversionen ikke åbnet sig automatisk, finder du den her:",
        no: "Hvis nettversjonen ikke åpnet seg automatisk, finner du den her:",
        pl: "Jeśli wersja przeglądarkowa nie otworzyła się automatycznie, znajdziesz ją tutaj:",
        cs: "Pokud se webová verze neotevřela automaticky, najdeš ji tady:",
        tr: "Web sürümü otomatik olarak açılmadıysa burada bulabilirsin:",
        uk: "Якщо вебверсія не відкрилася автоматично, її можна знайти тут:",
        ur: "اگر ویب ورژن خودکار طور پر نہیں کھلا تو آپ اسے یہاں کھول سکتے ہیں:",
        ar: "إذا لم تُفتح نسخة الويب تلقائياً، يمكنك العثور عليها هنا:",
        sv: "Om webbversionen inte öppnades automatiskt hittar du den här:",
        el: "Αν η έκδοση web δεν άνοιξε αυτόματα, θα τη βρεις εδώ:",
        fi: "Jos verkkoversio ei auennut automaattisesti, löydät sen täältä:",
        pt: "Se a versão web não abriu sozinha, você a encontra aqui:",
        ja: "Web版が自動で開かなかった場合は、こちらから開けます：",
        ko: "웹 버전이 자동으로 열리지 않았다면 여기에서 열 수 있어요:",
        hu: "Ha a webes változat nem nyílt meg magától, itt találod:"
      }
    ),
    value: LAUSCHER_WEB_URL,
    kind: "link"
  });
}

function openAboutModal(legalKind = null) {
  ensureLegalScriptLoaded();
  ensureWhatsNewScriptLoaded();
  const prevModal = getOpenModalName();
  if (prevModal !== "about") {
    renderAboutModalContent();
    setModalVisibility("about");
    if (prevModal) {
      replaceAppHistory("about");
    } else {
      pushAppHistory("about");
    }
  } else {
    renderAboutModalContent();
  }
  if (legalKind === "whats-new") {
    openAboutWhatsNew();
  } else if (legalKind === "feedback") {
    openAboutFeedback();
  } else if (legalKind) {
    openAboutLegal(legalKind);
  }
}
