/*
 * Text-Layout-Smoke-Test für Lauscher (nur lokal, wird nie deployt).
 *
 * Öffnet die App in einem iframe fester Größe, ruft nacheinander alle wichtigen Ansichten, Fenster und
 * Übungen auf und prüft dort jeden sichtbaren Text – für jede gewählte Sprache und Fenstergröße:
 *
 *   Fehler (error)
 *     clip-x / clip-y     Text von einem Elternelement mit overflow: hidden/clip teilweise abgeschnitten
 *     hscroll             Inhalt breiter als ein senkrecht scrollender Bereich (seitliches Wackeln)
 *     page-hscroll        ganze Seite scrollt seitlich
 *     spill               Text ragt sichtbar aus seinem Kasten (Knopf, Karte, Chip …)
 *     covered             Text liegt unter einem anderen undurchsichtigen Element oder Text
 *     word-break          Wort mitten umbrochen, ohne Trennstrich (overflow-wrap: anywhere u. ä.)
 *     lone-symbol         Zeile besteht nur aus Zeichen ohne Buchstaben („?“, „▶“, „…“)
 *     punct-start         Zeile beginnt mit ? ! : ; % » … (typisch: Französisch ohne geschütztes Leerzeichen)
 *     placeholder         sichtbares {name}, ${…}, undefined, NaN oder [object …]
 *     screen / js-error   Ansicht ließ sich nicht öffnen bzw. JS-Fehler
 *   Warnungen (warn)
 *     truncate / clamp    Knopf-, Chip- oder Überschriftentext mit „…“ bzw. per line-clamp gekürzt
 *     row-wrap            Knopf in einer waagerechten Leiste (Segmente, Tabs, Chips) umbrochen
 *     hyphen-control      automatische Silbentrennung in Knopf oder Überschrift
 *     unit-split          Zahl am Zeilenende, Einheit (BPM, Hz, % …) in der nächsten Zeile
 *     german-residue      deutscher Text in einer anderen Sprache (fehlendes tr())
 *     rtl-left            linksbündiger Text in Urdu/Arabisch
 *     off-center          einzeiliger Knopftext sitzt senkrecht deutlich außermittig
 *   Hinweise (info, nur mit includeInfo: true in der Zusammenfassung)
 *     truncate / clamp    gekürzter Beschreibungstext (meist gewollt)
 *     widow               Knopf/Überschrift mit einem einzelnen Wort in der letzten Zeile
 *     tiny-font           Schrift kleiner als minFontPx (Gestaltungsfrage, kein Layoutfehler)
 *     english-fallback    Text in fr/es/… identisch mit Englisch, aber nicht mit Deutsch (nur wenn "en" mitläuft)
 *
 * Gegen Fehlalarme: Animationen & Übergänge sind im iframe abgeschaltet; jede Ansicht wird zweimal gemessen
 * und nur Befunde gezählt, die beide Male auftreten; unsichtbare, ausgeblendete und visually-hidden Texte,
 * SVG-/Canvas-Inhalte sowie Texte ganz außerhalb eines Clip-Bereichs (eingeklappte Bereiche, Karussells)
 * werden übergangen; senkrecht wird mit Glyphen-Toleranz gemessen (Andika hat hohe Ober-/Unterlängen);
 * bewusste Swipe-Reihen (overflow-x: auto ohne senkrechtes Scrollen) gelten nicht als Überlauf; fixe Leisten
 * (untere Navigation) zählen als Verdecker nur ganz unten im Scrollbereich; Umbrüche an „-“, „/“, ­ (&shy;)
 * und Zero-Width-Space sind erlaubt; URLs/E-Mails werden beim Wort-Umbruch übergangen.
 * Bewusste Ausnahmen: zentral in TEXT_SMOKE_ALLOWLIST (unten) mit Begründung, oder im Markup per
 * data-text-smoke="ignore" (ganzer Teilbaum) bzw. data-text-smoke-allow="truncate clamp …".
 *
 * Ablauf (lokaler Server, z. B. python3 -m http.server 8811 --bind 127.0.0.1):
 *   1. http://localhost:8811/ öffnen, in der Konsole:
 *        const s = document.createElement("script"); s.src = "scripts/text-layout-smoke.js"; document.head.append(s);
 *   2. runLauscherTextSmoke();                                   // alle Sprachen & Gruppen, 360×640 (~25 Min.)
 *      runLauscherTextSmoke({ langs: ["fr", "uk"], groups: ["settings", "account"] });
 *      runLauscherTextSmoke({ langs: ["de"], screens: ["home", /^category:/], viewports: "full" });
 *      Passenden Aufruf für die eigenen Änderungen liefert: python3 scripts/text-smoke-scope.py
 *      Nach Änderungen an diesem Skript: runLauscherTextSmokeSelfTest() (Prüfseite mit Soll-Befunden).
 *   3. Fortschritt & Ergebnis: window.__lauscherTextSmoke ({ status, done, total, findings, raw, summary })
 *      findings = zusammengefasste Befunde (gleicher Typ & gleiches Element über Sprachen/Größen/Ansichten),
 *      sortiert nach Schwere; am Ende steht eine Tabelle in der Konsole.
 * Gruppen: main, welcome, tools, knowledge, knowledge-detail, legal, categories, exams, paths, account, settings, modals, exercise.
 * Im Claude-Browser-Pane den Lauf ohne await starten und window.__lauscherTextSmoke.summary abfragen
 * (javascript_tool hat ein 45-s-Limit). Den Pane dabei sichtbar lassen: versteckte Seiten drosseln Timer.
 * localStorage wird vorher gesichert und danach exakt zurückgeschrieben.
 */
"use strict";

(function () {
  // Im App-iframe geladen: nur eine Brücke zu den globalen const/let-Bindungen der App bereitstellen
  // (die stehen nicht auf window, und eval verbietet die CSP).
  if (window.parent !== window && /[?&]textsmoke=1/.test(location.search)) {
    /* global state, audioEngine, EXERCISE_MODE_REGISTRY, CATEGORY_PAGE_BUILDERS, EXAM_CATEGORY_LEVELS,
       ACCOUNT_SHEET_KINDS, KNOWLEDGE_TAB_ORDER, APP_LANGUAGES, _knowledgeLazyLoads */
    window.__lauscherTextSmokeBridge = {
      get state() { return typeof state !== "undefined" ? state : null; },
      get audioEngine() { return typeof audioEngine !== "undefined" ? audioEngine : null; },
      get intervalLesson() { return typeof _intervalLesson !== "undefined" ? _intervalLesson : null; },
      get welcomeFirstSound() { return typeof _welcomeFirstSound !== "undefined" ? _welcomeFirstSound : {}; },
      registry: typeof EXERCISE_MODE_REGISTRY !== "undefined" ? EXERCISE_MODE_REGISTRY : {},
      categories: typeof CATEGORY_PAGE_BUILDERS !== "undefined" ? Object.keys(CATEGORY_PAGE_BUILDERS) : [],
      examCategories: typeof EXAM_CATEGORY_LEVELS !== "undefined" ? Object.keys(EXAM_CATEGORY_LEVELS) : [],
      accountSheets: typeof ACCOUNT_SHEET_KINDS !== "undefined" ? ACCOUNT_SHEET_KINDS.slice() : [],
      knowledgeTabs: typeof KNOWLEDGE_TAB_ORDER !== "undefined" ? KNOWLEDGE_TAB_ORDER.slice() : [],
      learningPaths: typeof LEARNING_PATHS !== "undefined" ? LEARNING_PATHS.map((p) => p.id) : [],
      languages: typeof APP_LANGUAGES !== "undefined"
        ? Object.keys(APP_LANGUAGES).filter((k) => APP_LANGUAGES[k].available !== false && !APP_LANGUAGES[k].placeholder)
        : ["de", "en"],
      knowledgeLoaded(lang) {
        if (!document.querySelector(`script[data-lazy-lang="${lang}"][data-lazy-src]`)) return true;
        const baseOk = typeof isKnowledgeBaseLoaded === "function" ? isKnowledgeBaseLoaded() : true;
        const langOk = typeof isKnowledgeLanguageLoaded === "function"
          ? isKnowledgeLanguageLoaded(lang)
          : (typeof _knowledgeLazyLoads !== "undefined" && Boolean(_knowledgeLazyLoads[lang]?.done));
        return baseOk && langOk;
      }
    };
    return;
  }

  // ------------------------------------------------------------------------------------------------
  // Bewusste Ausnahmen. Jede Zeile: types (Befund-Typen), selector (passt auf das Text-Element oder einen
  // Vorfahren), optional langs / screens (RegExp auf die Ansichts-ID) und immer eine Begründung.
  // ------------------------------------------------------------------------------------------------
  const TEXT_SMOKE_ALLOWLIST = [
    { types: ["german-residue", "english-fallback"], selector: "#settingsLanguageDropdown .settings-row-txt b, #welcomeLangList",
      reason: "Sprachnamen stehen bewusst in der eigenen Sprache (Türkçe, Deutsch …)" },
    { types: ["english-fallback"], selector: "#welcomeIntroDesc",
      reason: "Die 20 nicht-deutschen Beschreibungen im Erststart-Einstieg setzt scripts/build-language-pages.py beim Deploy aus i18n/start-pages.json ein; lokal auf index.html gilt Englisch als Fallback" },
    { types: ["row-wrap", "widow"], selector: ".solfege-key-box",
      reason: "Schwarze Tasten zeigen beide enharmonischen Namen bewusst übereinander (Cis / Des)" },
    { types: ["row-wrap", "hyphen-control"], selector: ".degree-btn",
      reason: "Antwort-Kacheln in Übungen: lange Antworten (fr „Contretemps“, pl „Długa–krótka“) dürfen zweizeilig mit Silbentrennung umbrechen, die Kachel wächst mit" },
    { types: ["row-wrap"], selector: "#feedbackContainer .btn-tool, #feedbackContainer .feedback-pair-btn",
      reason: "Diagnose- und Vergleichs-Knöpfe nach falscher Antwort sind bewusst zweizeilig erlaubt (white-space: normal); in der Notreserve fit-4 entfällt dafür der Feedback-Text" },
    { types: ["row-wrap"], selector: ".exam-seg-btn",
      reason: "Zweier-Segment der Prüfungs-Optionen mit beschreibenden Texten („Auswertung am Ende (Blind)“): zweizeilig gewollt" },
    { types: ["row-wrap", "hyphen-control"], selector: ".warmup-phase-pill",
      reason: "Phasen-Leiste des Einsing-Helfers (5 Schritte auf Handybreite): lange Phasennamen umbrechen bewusst mit Silbentrennung (css/rhythm-home-exams.css)" },
    { types: ["hyphen-control"], selector: ".freeplay-inst-name",
      reason: "Instrument-Chips im Klang-Labor: Umbruch mit Silbentrennung statt „…“ ist gewollt (Kommentar in css/tools-exercise-layout.css)" },
    { types: ["hyphen-control"], selector: "#settingsBackdrop .settings-seg-btn",
      reason: "Einstellungs-Segmente: passt ein Einzelwort knapp nicht (pl „Międzynarodowa“, v. a. neben einer klassischen Scrollleiste), lieber Trennstrich als Umbruch mitten im Wort" },
    { types: ["hyphen-control"], selector: ".ss-multi-inst-name",
      reason: "Stereobild Stufe 4: drei Instrument-Knöpfe nebeneinander, lange Namen (pl „Perkusjonalia“) brechen zweizeilig mit Silbentrennung statt „…“" },
    { types: ["hyphen-control"], selector: ".cof-chord-role, .nns-deg-role",
      reason: "Funktionsnamen (Subdominante, Ввідний домінантовий …) in 60–70 px breiten Akkord-Kacheln: Silbentrennung statt Überstand" },
    { types: ["lone-symbol"], selector: ".legal-license-text",
      reason: "Wortgetreuer Original-Lizenztext (SIL OFL 1.1) enthält offizielle ASCII-Trennlinien aus Bindestrichen" },
  ];

  const VIEWPORT_PRESETS = {
    phone: [[360, 640]],
    full: [[360, 640], [667, 375], [1024, 768]]
  };

  const DEFAULT_OPTS = {
    viewports: "phone",      // "phone" (360×640) | "full" (+ 667×375 Querformat, 1024×768 Tablet) | [[b, h], …]
    langs: "all",            // "all" oder z. B. ["de", "fr"]
    groups: null,            // null = alle Gruppen, sonst z. B. ["settings", "account"]
    screens: null,           // null = alle, sonst Liste aus ID-Präfixen (String) oder RegExp
    exerciseLevels: "max",   // "max" | "minmax"
    exerciseWrong: true,     // Übungen zusätzlich nach falscher Antwort (+ „Warum?“-Fenster) prüfen
    settleMs: 350,           // Wartezeit nach dem Öffnen einer Ansicht
    recheckMs: 250,          // Abstand der zweiten Messung (Stabilitätsprüfung)
    stable: true,            // nur Befunde zählen, die in beiden Messungen auftreten
    minFontPx: 10,
    probe: null,             // eigene Messung statt der Textprüfung: async (w, roots, meta), siehe a11y-smoke.js
    includeInfo: false,      // Hinweise (info) in Zusammenfassung & Tabelle aufnehmen
    keepFrame: false         // iframe nach dem Lauf stehen lassen (zum Ansehen)
  };

  const TYPE_LABELS = {
    "clip-x": "Text seitlich abgeschnitten",
    "clip-y": "Text oben/unten abgeschnitten",
    "hscroll": "Inhalt breiter als Scrollbereich",
    "page-hscroll": "Seite scrollt seitlich",
    "spill": "Text ragt aus seinem Kasten",
    "covered": "Text verdeckt",
    "truncate": "Text mit … gekürzt",
    "clamp": "Zeilen per line-clamp abgeschnitten",
    "word-break": "Wort mitten umbrochen",
    "hyphen-control": "Silbentrennung in Knopf/Überschrift",
    "lone-symbol": "Zeichen allein in einer Zeile",
    "punct-start": "Satzzeichen am Zeilenanfang",
    "unit-split": "Zahl und Einheit getrennt",
    "row-wrap": "Knopf in Leiste umbrochen",
    "widow": "Einzelwort in letzter Zeile",
    "placeholder": "Platzhalter sichtbar",
    "german-residue": "Deutscher Text in anderer Sprache",
    "english-fallback": "Englischer Rückfall",
    "tiny-font": "Schrift sehr klein",
    "rtl-left": "Linksbündig in RTL",
    "off-center": "Knopftext nicht mittig",
    "screen": "Ansicht nicht geöffnet",
    "js-error": "JS-Fehler"
  };
  const SEVERITY_RANK = { error: 0, warn: 1, info: 2 };

  const SKIP_SELECTOR = "svg, script, style, noscript, template, textarea, select, canvas, .visually-hidden, .sr-only, [data-text-smoke='ignore']";
  // Bewusst schwebende Ebenen (Popover, Hinweis-Blasen, Toasts) dürfen Inhalt überdecken
  const OVERLAY_SELECTOR = "[role='tooltip'], [role='dialog'], [class*='popover'], [class*='bubble'], [class*='tooltip'], [class*='toast'], #appToast";
  const CONTROL_SELECTOR = "button, a[href], [role='button'], [role='tab'], [role='switch'], [role='radio'], [role='option'], [role='menuitem'], summary";
  const CONTROL_CLASS_RE = /(^|-)(chip|btn|pill|badge|tag|seg)(-|$)/;
  const HEADING_CLASS_RE = /(^|-)(title|heading|headline)(-|$)/;
  const URLISH_RE = /:\/\/|@|www\.|\.[a-z]{2,4}\/|^[\w.-]+\.(js|css|html|json|md)$/i;
  const OK_BREAK_AFTER = new Set(["-", "‐", "‑", "–", "—", "/", "­", "​", "·", "|", "_", "+", "="]);
  // „%“ nur ohne folgende Ziffer: im Türkischen steht das Prozentzeichen vorn („%80“) und darf eine Zeile beginnen
  const PUNCT_START_RE = /^(?:[?!:;»…›)\]}]|%(?!\d))/u;
  // Im Dänischen öffnen » und › ein Zitat. Am Zeilenanfang stören hier « und ‹.
  const PUNCT_START_DA_RE = /^(?:[?!:;«…‹)\]}]|%(?!\d))/u;
  const CJK_RE = /[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/;
  const HANGUL_RE = /[\uac00-\ud7a3]/;
  const KATAKANA_RE = /[\u30a1-\u30fa\u30fc]/;
  const UNIT_RE = /^(BPM|bpm|Hz|kHz|ct|Cent|cent|cents|dB|ms|s|sek|min|%|px|×|x|Takte?|bars?|beats?|Schläge|Tage?|days?)\b[.,:;)]*$/u;
  const NUMBER_RE = /^[-+]?\d+([.,]\d+)?$/;
  const GERMAN_WORD_RE = /(?<![\p{L}])(und|oder|nicht|für|mit|werden|wird|ist|sind|eine|einen|einem|Übung|Übungen|Stufe|Stufen|Aufgabe|Aufgaben|Einstellungen)(?![\p{L}])/gu;
  const GERMAN_CHAR_RE_BY_LANG = { tr: /[äÄß]/, fr: /[äÄöÖß]/, es: /[äÄöÖß]/, sv: /[üÜß]/, fi: /[üÜß]/, cs: /[äÄöÖüÜß]/, hu: /[äÄß]/ };
  const GERMAN_CHAR_RE_DEFAULT = /[äöüÄÖÜß]/;
  const BRAND_RE = /Lauscheb(ä|ae)r\w*|Lauscher\w*/g;

  // ResizeObserver-Schleifen-Hinweis ist eine harmlose Browser-Meldung, kein App-Fehler
  const BENIGN_ERROR_RE = /ResizeObserver loop/;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------------------------------------------------------------- Speicher sichern / zurückschreiben
  function snapshotStorage() {
    const snap = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /^lausche/.test(k)) snap[k] = localStorage.getItem(k);
      }
    } catch (e) { /* Speicher nicht verfügbar */ }
    return snap;
  }

  function restoreStorage(snap) {
    try {
      const current = [];
      for (let i = 0; i < localStorage.length; i++) current.push(localStorage.key(i));
      current.filter((k) => k && /^lausche/.test(k) && !(k in snap)).forEach((k) => localStorage.removeItem(k));
      Object.entries(snap).forEach(([k, v]) => localStorage.setItem(k, v));
    } catch (e) { /* Speicher nicht verfügbar */ }
  }

  // ---------------------------------------------------------------- App im iframe
  async function waitForApp(w, timeoutMs = 20000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      try {
        if (w.document.readyState === "complete" && typeof w.switchView === "function" &&
            w.document.getElementById("viewHome")) {
          if (!w.__lauscherTextSmokeBridge) {
            const s = w.document.createElement("script");
            s.src = "scripts/text-layout-smoke.js";
            w.document.head.append(s);
            const t1 = Date.now();
            while (!w.__lauscherTextSmokeBridge && Date.now() - t1 < 5000) await sleep(100);
          }
          if (!w.__lauscherTextSmokeBridge) return false;
          await sleep(1200);
          return true;
        }
      } catch (e) { /* noch nicht bereit */ }
      await sleep(150);
    }
    return false;
  }

  function hookErrors(w, sink) {
    w.addEventListener("error", (e) => sink.push(String(e.message || e.error || "error")));
    w.addEventListener("unhandledrejection", (e) => sink.push("unhandledrejection: " + String(e.reason?.message || e.reason)));
    const origError = w.console.error.bind(w.console);
    w.console.error = (...args) => {
      sink.push(args.map((a) => (a && a.message) || String(a)).join(" ").slice(0, 200));
      origError(...args);
    };
  }

  function freezeMotion(d) {
    const st = d.createElement("style");
    st.id = "textSmokeNoMotion";
    st.textContent = "*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;" +
      "transition-duration:0s!important;transition-delay:0s!important;scroll-behavior:auto!important;caret-color:transparent!important}";
    d.head.append(st);
  }

  // Der Willkommens-Assistent bleibt für die Gruppe „welcome“ im Dokument, darf aber sonst nichts verdecken oder sperren
  function closeWelcome(w) {
    const overlay = w.document.getElementById("welcomeOnboarding");
    if (!overlay) return;
    w.clearWelcomeOnboardingTimers();
    overlay.classList.add("hidden");
    w.document.documentElement.removeAttribute("data-first-run");
    w.setWelcomeOnboardingBackgroundInert(false);
  }

  function dismissOverlays(w) {
    const d = w.document;
    d.getElementById("startupSplash")?.remove();
    closeWelcome(w);
    const st = w.__lauscherTextSmokeBridge.state;
    if (st?.profile) st.profile.exerciseTutorials = false;
    d.getElementById("exerciseTutorialBackdrop")?.classList.add("hidden");
  }

  function closeEverything(w) {
    try { w.closeTransientPopovers?.(); } catch (e) { /* egal */ }
    try { if (typeof w.getOpenModalName === "function" && w.getOpenModalName()) w.setModalVisibility(null); } catch (e) { /* egal */ }
    try { w.__lauscherTextSmokeBridge.audioEngine?.stopPlayback?.(); } catch (e) { /* egal */ }
    try { w.stopPlayback?.(); } catch (e) { /* egal */ }
  }

  async function switchLanguage(w, lang) {
    const B = w.__lauscherTextSmokeBridge;
    if (typeof w.setLanguagePreference === "function") w.setLanguagePreference(lang);
    const t0 = Date.now();
    while (Date.now() - t0 < 8000) {
      const i18nOk = typeof w.isI18nLanguageLoaded !== "function" || w.isI18nLanguageLoaded(lang);
      if (i18nOk && B.knowledgeLoaded(lang)) break;
      await sleep(100);
    }
    await sleep(400);
    try { await w.document.fonts.ready; } catch (e) { /* egal */ }
  }

  // ---------------------------------------------------------------- Ansichten
  function shellRoots(d) {
    return [d.querySelector(".app-shell"), d.getElementById("appBottomBar")].filter(Boolean);
  }
  function modalRoots(d, id) {
    const el = d.getElementById(id);
    return el ? [el] : [];
  }

  function buildScreens(w, opts) {
    const d = w.document;
    const B = w.__lauscherTextSmokeBridge;
    const screens = [];
    const view = (id, group, fn) => screens.push({ id, group, async open() { fn(); return shellRoots(d); } });
    const modal = (id, group, backdropId, fn) => screens.push({ id, group, async open() { await fn(); return modalRoots(d, backdropId); } });

    view("home", "main", () => w.switchView("home"));
    view("tools", "main", () => w.switchView("tools"));
    view("space", "main", () => w.switchView("space"));

    // Willkommens-Assistent: jeder Schritt, „Wie möchtest du anfangen?“ mit beiden Antworten. Auswahl gilt nur für die Messung
    const welcome = (id, stepId, prepare) => screens.push({ id: `welcome:${id}`, group: "welcome",
      async open() {
        this._prev = { profile: B.state.profile, settings: { ...B.state.settings } };
        B.state.profile = JSON.parse(JSON.stringify(B.state.profile));
        w.openFirstRunOnboarding();
        prepare?.();
        w.goToWelcomeStep(w.getActiveWelcomeWizardSteps().indexOf(stepId), { immediate: true });
        w.clearWelcomeOnboardingTimers(); // sonst geht es während der Messung zur Startseite weiter
        return modalRoots(d, "welcomeOnboarding");
      },
      cleanup() {
        if (!this._prev) return;
        if (w.isExplorerModeEnabled() !== Boolean(this._prev.settings.explorerMode)) w.setExplorerMode(this._prev.settings.explorerMode, { toast: false });
        Object.assign(B.state.settings, this._prev.settings);
        B.state.profile = this._prev.profile;
        closeWelcome(w);
      } });
    welcome("language", "welcomeStepLang");
    const firstSound = { target: "up", started: true, canAnswer: true };
    welcome("first-sound", "welcomeStepFirstSound");
    welcome("first-sound-right", "welcomeStepFirstSound", () => Object.assign(B.welcomeFirstSound, firstSound, { answer: "up" }));
    welcome("first-sound-wrong", "welcomeStepFirstSound", () => Object.assign(B.welcomeFirstSound, firstSound, { target: "down", answer: "up" }));
    welcome("profile", "welcomeStepProfile");
    // Das Blatt liegt über dem Assistenten, gemessen wird nur das Blatt
    welcome("device-sync", "welcomeStepFirstSound");
    const syncInWelcome = screens.at(-1);
    const openWelcome = syncInWelcome.open;
    syncInWelcome.open = async function () {
      await openWelcome.call(this);
      w.openAccountSheet("sync");
      return modalRoots(d, "accountSheetBackdrop");
    };
    welcome("start", "welcomeStepFocus");
    welcome("start-new", "welcomeStepFocus", () => w.chooseWelcomeStart("new"));
    welcome("start-known", "welcomeStepFocus", () => w.chooseWelcomeStart("known"));
    welcome("start-all-paths", "welcomeStepFocus", () => {
      B.state.profile.instruments = ["Gitarre"];
      w.chooseWelcomeStart("known");
      d.getElementById("welcomePathMoreBtn").click();
    });
    welcome("start-child", "welcomeStepFocus", () => w.chooseWelcomeStart("child"));
    welcome("goal", "welcomeStepGoal", () => { B.state.profile.instruments = ["Gitarre", "Gesang"]; w.chooseWelcomeStart("new"); });
    welcome("blocks", "welcomeStepBlocks", () => w.setWelcomeBeginnerIntroOptIn(true));
    const sharedSettings = { kind: "settings", title: "Piano 1", values: { ...w.readCurrentSharedSettings(), explorer: true, round: 6,
      path: "first-year", instruments: ["Klavier", "Gesang"], focuses: ["allround"], hints: true, singPause: true, distance: "keys", breakMinutes: 10 } };
    welcome("shared-settings", "welcomeStepShared", () => w.setWelcomeSharedSettings(sharedSettings));
    const homework = { mode: "interval-melodic", level: 2, limitType: "tasks", limitValue: 10, note: "Erst mitsummen, dann antworten. Jeden Tag ein paar Minuten!" };
    welcome("homework", "welcomeStepHomework", () => { w.offerHomeworkInWelcome(w.sanitizeHomeworkPayload(homework)); w.clearPendingHomework(); });
    welcome("paste-link", "welcomeStepProfile", () => d.getElementById("welcomePasteLinkBtn").click());
    welcome("stats", "welcomeStepStats");
    welcome("greet", "welcomeStepGreet");

    const toolOpeners = {
      metronome: "openMetronomeView", tuner: "openTunerView", freeplay: "openFreeplayView",
      fretboard: "openFretboardView", circle: "openCircleOfFifthsView", capo: "openCapoView",
      nashville: "openNashvilleView", drone: "openDroneView", transpose: "openTransposeView",
      "piano-guide": "openPianoGuideView"
    };
    Object.entries(toolOpeners).forEach(([name, fn]) => {
      view(`tool:${name}`, "tools", () => (typeof w[fn] === "function" ? w[fn]() : w.switchView(name)));
    });
    // Griffbrett mit eingeschalteter Tab-Anzeige; der Akkord-Reiter kommt zuletzt, denn er bleibt für die nächste Sprache offen
    [["fbTabReverseBtn", "empty"], ["fbTabScalesBtn", "scale"], ["fbTabChordsBtn", "chord"]].forEach(([tabId, name]) => {
      view(`tool:fretboard-tab-${name}`, "tools", () => {
        const before = B.state.profile.fretboardTab;
        B.state.profile.fretboardTab = true;
        w.openFretboardView("tools");
        d.getElementById(tabId).click();
        B.state.profile.fretboardTab = before;
      });
    });
    // Auch nach einem erfolgreichen Abruf den Fehlerzustand mit echtem Wiederholungs-Knopf messen.
    view("tool:load-error", "tools", () => {
      const { isLazyModuleLoaded, ensureLazyModuleLoaded } = w;
      try {
        w.isLazyModuleLoaded = key => key !== "capo" && isLazyModuleLoaded(key);
        w.ensureLazyModuleLoaded = key => key === "capo" ? Promise.resolve(false) : ensureLazyModuleLoaded(key);
        w.openCapoView();
      } finally {
        w.isLazyModuleLoaded = isLazyModuleLoaded;
        w.ensureLazyModuleLoaded = ensureLazyModuleLoaded;
      }
    });
    // Klaviatur nach dem Wechsel von Dur zu Moll: „Vorher“ und „Jetzt“, in der Umkehrung mit den längsten Namen
    view("tool:piano-guide-compare", "tools", () => {
      Object.assign(w.getPianoGuideState(), { tab: "chords", rootPc: 6, rootLetter: null, qualityId: "maj", inversion: 1, compare: null });
      w.openPianoGuideView("tools");
      d.querySelector('[data-pg-quality="min"]').click();
      w.stopPianoGuideSession();
    });
    view("tool:warmup", "tools", () => w.openWarmupView("full-5min", { returnView: "tools" }));

    B.knowledgeTabs.forEach((tab) => view(`knowledge:${tab}`, "knowledge", () => {
      w.switchView("knowledge");
      w.setKnowledgeTab(tab);
    }));
    // Wissens-Seiten aus den Kacheln des Hubs sammeln (alle Reiter)
    const articles = new Set();
    try {
      w.switchView("knowledge");
      const refs = new Set();
      B.knowledgeTabs.forEach((tab) => {
        w.setKnowledgeTab(tab);
        d.querySelectorAll("#viewKnowledge [data-open-ref]").forEach((el) => el.dataset.openRef && refs.add(el.dataset.openRef));
        d.querySelectorAll("#viewKnowledge [data-open-article]").forEach((el) => el.dataset.openArticle && articles.add(el.dataset.openArticle));
      });
      refs.forEach((key) => view(`knowledge-ref:${key}`, "knowledge-detail", () => w.openKnowledgeRef(key)));
      articles.forEach((id) => view(`knowledge-article:${id}`, "knowledge-detail", () => w.openKnowledgeArticle(id)));
      // Aus einem Lernpfad geöffnet: zusätzliche Karte „Als Nächstes“ am Artikelende
      view("knowledge-path-article", "knowledge-detail", () => w.openKnowledgeArticle("art-song-tricks", { pathId: "songs-by-ear" }));
    } catch (e) { /* Wissens-Hub nicht verfügbar */ }
    // Ohne Artikelliste blieben alle Artikel still ungeprüft, das muss als Fehler auffallen
    if (!articles.size) view("knowledge-article:fehlt", "knowledge-detail", () => { throw new Error("Keine Wissensartikel im Hub gefunden"); });

    B.categories.forEach((cat) => {
      view(`category:${cat}`, "categories", () => w.openCategoryPage(cat));
      view(`category-help:${cat}`, "categories", () => w.openCategoryHelpPage(cat));
    });
    for (const [mode, guide, instrument] of [["tab-read", "tablature"], ["tab-ear", "tablature-ear"], ["tab-symbols", "tablature-symbols"],
      ["tab-chords", "tablature-chords"], ["tab-place", "tablature-place"], ["tab-dictation", "tablature-dictation"], ["tab-read", "tablature", "bass"], ["tab-ear", "tablature-ear", "bass"],
      ["tab-place", "tablature-place", "bass"], ["tab-dictation", "tablature-dictation", "bass"]]) {
      const openPage = () => {
        B.state.settings.tabInstrument = instrument || "guitar";
        w.openCategoryPage("notation", { sectionId: "tab-read" });
        w.document.querySelector(`[data-tablature-page="${mode}"]`)?.click();
      };
      const suffix = instrument ? `-${instrument}` : "";
      view(`category:notation:${mode}${suffix}`, "categories", openPage);
      view(`category-help:${guide}${suffix}`, "categories", () => {
        openPage();
        w.openCategoryHelpPage("notation");
      });
    }
    // Alle Unterseiten aus den Karten der Übersichten sammeln, dazu die nur per Dur/Moll-Umschalter erreichbaren
    B.categories.forEach((cat) => {
      const sectionsIn = (attr) => [...d.querySelectorAll(`#categoryPageContent [${attr}]`)].map((el) => el.getAttribute(attr));
      w.openCategoryPage(cat);
      const sections = new Set(sectionsIn("data-open-cat-section").filter((id) => id !== "notation-intervals" || cat === "notation"));
      sections.forEach((sectionId) => {
        w.openCategoryPage(cat, { sectionId });
        sectionsIn("data-category-tonality").forEach((id) => sections.add(id));
        const id = `category:${cat}:${sectionId.replace(/^notation-/, "")}`;
        if (!screens.some((screen) => screen.id === id)) view(id, "categories", () => w.openCategoryPage(cat, { sectionId }));
      });
    });
    B.examCategories.forEach((cat) => view(`exam-setup:${cat}`, "exams", () => w.openExamSetupPage(cat)));

    B.accountSheets.forEach((kind) => {
      if (kind === "day") {
        modal("account-sheet:day", "account", "accountSheetBackdrop", () => {
          w.switchView("space");
          const key = typeof w.getLocalDateKey === "function" ? w.getLocalDateKey(new Date()) : null;
          if (key && typeof w.openPracticeDaySheet === "function") w.openPracticeDaySheet(key);
          else w.openAccountSheet("day");
        });
        return;
      }
      modal(`account-sheet:${kind}`, "account", "accountSheetBackdrop", () => {
        w.switchView("space");
        w.openAccountSheet(kind);
      });
    });

    // Hinweis auf die Kopie eines beschädigten Profils (nur als Datei zu sichern bzw. wieder lesbar), ohne Speicherzugriff
    for (const [label, copy] of [["save", "{\"name\":\"Mira\","], ["restore", JSON.stringify({ name: "Mira", role: "student" })]]) {
      screens.push({ id: `space-profile-rescue:${label}`, group: "account",
        async open() {
          this._readCopy = w.getProfileRescueCopy;
          w.getProfileRescueCopy = () => copy;
          w.switchView("space");
          d.getElementById("spaceProfileRescue")?.scrollIntoView({ block: "center" });
          return shellRoots(d);
        },
        cleanup() {
          if (this._readCopy) w.getProfileRescueCopy = this._readCopy;
          w.renderProfileRescueHint();
        } });
    }

    // Nach einer langen Pause: Begrüßung und „Drei leichte Aufgaben“ (js/home-return.js), danach ihr Rückblick
    const withReturn = (id, group, fn) => screens.push({ id, group,
      async open() {
        const { profile } = B.state;
        this._prev = { levelStats: profile.levelStats, hasPracticed: profile.hasPracticed, achievements: profile.achievements, choice: w.getPracticeStatsChoice() };
        const lastDay = w.getLevelStatsDay() - 12;
        profile.levelStats = { "interval-melodic:1": [20, 0xFFFFF, lastDay, 2, 1, 0, 0, 0] };
        profile.hasPracticed = true;
        profile.achievements = w.createDefaultAchievementsData();
        w.forgetPracticeStatsChoice();
        w.switchView("home");
        w.renderHomeProfileGreeting();
        return fn();
      },
      cleanup() {
        if (!this._prev) return;
        const { choice, ...profile } = this._prev;
        Object.assign(B.state.profile, profile);
        if (choice) w.storePracticeStatsChoice(choice === "on");
        w.setModalVisibility(null);
        w.renderHomeProfileGreeting();
      } });
    withReturn("home:return", "main", () => shellRoots(d));
    withReturn("home:return-summary", "modals", () => {
      w.openDailyRoundSummary({ completed: true, isReturn: true, done: 3, firstTry: 2, notes: [] });
      return modalRoots(d, "dailyRoundBackdrop");
    });

    // Freiwillige Übungsstatistik: Startseiten-Hinweis, Konto und Einstellungen mit bisherigen Daten, Lade-Fenster mit Schalter
    const withPracticeStats = (id, group, { choice, stats }, fn) => screens.push({ id, group,
      async open() {
        const saved = B.state.profile.achievements.stats;
        this._prev = { choice: w.getPracticeStatsChoice(), stats: saved };
        const today = w.getLocalDateKey(Date.now());
        B.state.profile.achievements.stats = { ...saved, ...(stats
          ? { practiceDays: [today], practiceDayCounts: { [today]: 12 }, practiceDaySeconds: { [today]: 900 }, solvedCount: 12 }
          : { practiceDays: [], practiceDayCounts: {}, practiceDayLog: {}, practiceDaySeconds: {}, bestPracticeDaySeconds: 0, solvedCount: 0, dailyRoundsCompleted: 0 }) };
        if (choice) w.storePracticeStatsChoice(choice === "on");
        else w.forgetPracticeStatsChoice();
        w.refreshPracticeStatsViews();
        return fn();
      },
      cleanup() {
        if (!this._prev) return;
        B.state.profile.achievements.stats = this._prev.stats;
        if (this._prev.choice) w.storePracticeStatsChoice(this._prev.choice === "on");
        else w.forgetPracticeStatsChoice();
        w.refreshPracticeStatsViews();
      } });
    const showShell = (viewName, elId) => () => {
      w.switchView(viewName);
      d.getElementById(elId)?.scrollIntoView({ block: "center" });
      return shellRoots(d);
    };
    withPracticeStats("practice-stats:notice", "main", { choice: null, stats: true }, showShell("home", "homePracticeStatsNotice"));
    for (const installed of [false, true]) {
      screens.push({ id: `web-move:${installed ? "installed" : "notice"}`, group: "main",
        async open() {
          w.showWebMoveNotice(installed);
          return showShell("home", "homeMoveNotice")();
        },
        cleanup() { w.hideWebMoveNotice(); } });
    }
    withPracticeStats("practice-stats:account-off", "account", { choice: "off", stats: false }, showShell("space", "spaceOverviewCard"));
    withPracticeStats("practice-stats:account-kept", "account", { choice: "off", stats: true }, showShell("space", "spaceOverviewCard"));
    withPracticeStats("practice-stats:account-on", "account", { choice: "on", stats: true }, showShell("space", "spaceOverviewCard"));
    for (const choice of ["off", "on"]) {
      withPracticeStats(`practice-stats:settings-${choice}`, "settings", { choice, stats: true }, () => {
        w.openSettingsModal();
        d.getElementById("practiceStatsSwitch")?.scrollIntoView({ block: "center" });
        return modalRoots(d, "settingsBackdrop");
      });
    }
    for (const mode of ["merge", "replace"]) {
      withPracticeStats(`practice-stats:import-${mode}`, "account", { choice: "off", stats: true }, () => {
        w.switchView("space");
        w.openProfileImportConfirm(w.prepareProfileImport(w.exportUserProfileJSON()));
        w.setProfileImportMode(mode === "merge");
        return modalRoots(d, "profileImportBackdrop");
      });
    }

    modal("settings", "settings", "settingsBackdrop", () => w.openSettingsModal());
    [...new Set([...d.querySelectorAll("[data-settings-sub-open]")].map((el) => el.dataset.settingsSubOpen))]
      .filter(Boolean)
      .forEach((sub) => modal(`settings-sub:${sub}`, "settings", "settingsBackdrop", () => {
        w.openSettingsModal();
        w.openSettingsSubView(sub);
      }));

    for (const tone of ["focus", "natural", "warm", "concert"]) {
      // Wechselnde Hinweise und das zusätzliche Segment alter Profile ohne Speicherung prüfen.
      modal(`mixer-sound:${tone}`, "modals", "mixerBackdrop", () => {
        const original = B.state.profile.pianoSound;
        try {
          B.state.profile.pianoSound = { ...original, tone, legacyTone: tone === "concert" ? tone : null };
          w.syncPianoSoundControls();
          w.setModalVisibility("mixer");
          w.switchMixerTab("reverb");
        } finally {
          B.state.profile.pianoSound = original;
        }
      });
      screens[screens.length - 1].cleanup = () => w.syncPianoSoundControls();
    }
    // Wechselndes Instrument hat den längsten Hinweis unter den Mix-Presets; ohne Speicherung anzeigen.
    modal("mixer-rotate", "modals", "mixerBackdrop", () => {
      const original = B.state.activePreset;
      try {
        B.state.activePreset = "rotate";
        w.syncInstrumentMixControls();
        w.setModalVisibility("mixer");
        w.switchMixerTab("levels");
      } finally {
        B.state.activePreset = original;
      }
    });
    screens[screens.length - 1].cleanup = () => w.syncInstrumentMixControls();
    modal("about", "modals", "aboutBackdrop", () => w.openAboutModal());
    modal("about-help", "modals", "aboutBackdrop", () => {
      w.openAboutModal();
      w.openAboutHelp();
    });
    modal("about-feedback", "modals", "aboutBackdrop", () => w.openAboutModal("feedback"));
    modal("about-whats-new", "modals", "aboutBackdrop", async () => {
      if (typeof w.ensureWhatsNewScriptLoaded === "function") await w.ensureWhatsNewScriptLoaded();
      w.openAboutModal();
      w.openAboutWhatsNew();
    });
    ["imprint", "privacy", "terms", "licenses"].forEach((kind) => modal(`about-legal:${kind}`, "legal", "aboutBackdrop", async () => {
      if (typeof w.ensureLegalScriptLoaded === "function") await w.ensureLegalScriptLoaded();
      w.openAboutModal();
      w.openAboutLegal(kind);
    }));
    modal("daily-round", "modals", "dailyRoundBackdrop", () => {
      w.switchView("home");
      w.openDailyRoundStart();
    });

    [["closing", {}], ["mix-closing", { kind: "mix", mixTitle: w.tr("Mein Mix", "My Mix") }]].forEach(([id, extra]) =>
      modal(`daily-round:${id}`, "modals", "dailyRoundBackdrop", () => {
        w.openDailyRoundSummary({ completed: true, done: 12, firstTry: 8, notes: [], ...extra });
        w.renderDailyRoundMascot("listening");
        w.renderClosingMusic(w.getClosingMusicSoundName("chord-arp-up", "min"));
        w.showDailyRoundPane("closing");
      }));
    modal("daily-round:listen", "modals", "dailyRoundBackdrop", () => {
      w.openDailyRoundStart();
      d.getElementById("dailyRoundListenBtn").click();
    });
    // Hörpause: warten, jeder Zusatz beim Namen, Stille mit dem längsten Thema, angehalten und Abschluss
    const pauseState = (kind, extra) => () => {
      const piece = w.getListeningSessionPiece("endings-strings");
      w.openListeningPause({ kind, pieces: Array(10).fill(piece), idx: 8, onDone: () => {}, ...extra });
    };
    [["round", "round", { phase: "ready", fromRound: true }],
      ["name", "round", { phase: "playing", cell: { sound: ["cadence-endings", "deceptive"], sub: "turns-away", named: true } }],
      ["session", "session", { phase: "playing", cell: { sound: ["modes-scale", "dorian"], sub: "major-sixth", named: true } }],
      ["rhythm", "session", { phase: "playing", cell: { name: "♪ ♩ ♪ ♩ ♩", sub: "as-music", named: true } }],
      ["next", "session", { phase: "gap" }],
      ["stopped", "session", { phase: "ready" }],
      ["done", "session", { phase: "done" }]
    ].forEach(([id, kind, extra]) => modal(`daily-round:pause-${id}`, "modals", "dailyRoundBackdrop", pauseState(kind, extra)));
    modal("daily-round:summary", "modals", "dailyRoundBackdrop", () => {
      w.openDailyRoundSummary({ completed: true, done: 12, firstTry: 8, hasEncore: true,
        notes: [w.tf("{item} hast du zuletzt zweimal auf Anhieb erkannt.", "You recognised {item} on the first try both times after a mix-up.", { item: w.getLocalizedChordDef("min").label })] });
    });
    modal("daily-round:mix-summary", "modals", "dailyRoundBackdrop", () => {
      w.openDailyRoundSummary({
        kind: "mix",
        mixTitle: w.tr("Mein Mix", "My Mix"),
        completed: true,
        done: 8,
        firstTry: 6,
        highlight: w.tf("{item} hast du zuletzt zweimal auf Anhieb erkannt.", "You recognised {item} on the first try both times after a mix-up.", { item: w.getLocalizedChordDef("min").label }),
        notes: [
          `${w.tr("Akkorde gleichzeitig", "Block Chords")}: ${w.tf("{done} Aufgaben", "{done} tasks", { done: 4 })}`,
          `${w.tr("Intervalle nacheinander", "Melodic Intervals")}: ${w.tf("{done} Aufgaben (alles auf Anhieb)", "{done} tasks (all first try)", { done: 4 })}`
        ]
      });
    });
    for (const [id, pathId] of [["day-end", "songs-by-ear"], ["day-end-first-year", "first-year"], ["day-end-theory", "theory-ear-1"]]) modal(`paths:${id}`, "modals", "pathDayEndBackdrop", () => {
      const run = B.state.learningPathRun;
      B.state.learningPathRun = { pathId, stepKey: pathId === "theory-ear-1" ? "interval-melodic:1" : "chord-arp-up:6" };
      w.renderPathDayEnd();
      B.state.learningPathRun = run;
      w.setModalVisibility("pathDayEnd");
    });
    modal("paths:day-end-listened", "modals", "pathDayEndBackdrop", () => {
      const { pathDayEnd } = B.state;
      B.state.pathDayEnd = { ex: null, resume: false, listened: true };
      w.renderPathDayEnd();
      B.state.pathDayEnd = pathDayEnd;
      w.setModalVisibility("pathDayEnd");
    });
    // „So bekommst du Häkchen“ (js/path-marks.js), in einem Pfad mit Prüfungen und Artikeln
    modal("paths:marks", "modals", "pathMarksBackdrop", () => {
      const viewed = B.state.learningPathViewId;
      B.state.learningPathViewId = "theory-ear-1";
      w.setModalVisibility("pathMarks");
      B.state.learningPathViewId = viewed;
    });
    // Hörhilfe: Vergleich, Aufgabe, danebengelegen und richtig nach der letzten Aufgabe
    // „Stell dir die Quinte vor“ (js/inner-hearing.js), ohne Klang gestellt
    const innerHearing = (id, task) => modal(`inner-hearing:${id}`, "modals", "innerHearingBackdrop", async () => {
      await w.ensureLazyModulesLoaded(["inner-hearing"]);
      B.state.innerHearing = { plan: [], rootMidi: 60, candidate: "M3", answer: null, isHeard: true, sound: null, problem: "", ...task };
      w.renderInnerHearing();
      w.setModalVisibility("innerHearing");
    });
    innerHearing("intro", { phase: "intro", index: 0 });
    innerHearing("imagine", { phase: "imagine", index: 1 });
    innerHearing("compare", { phase: "compare", index: 1 });
    innerHearing("missed", { phase: "answered", index: 2, candidate: "m6", answer: true });
    innerHearing("done", { phase: "answered", index: 6, candidate: "P5", answer: true });
    // Hörlektion der Intervalle (js/interval-lesson.js): Karte über der Übung, ohne Klang gestellt
    const intervalLesson = (id, step, data) => screens.push({ id: `interval-lesson:${id}`, group: "modals",
      async open() {
        this._prev = { ...B.state.settings };
        await w.ensureLazyModulesLoaded(["tutorial-recipes"]);
        Object.assign(B.state.settings, { mode: "interval-melodic", intervalDifficulty: 1 });
        w.switchView("exercise");
        w.generateExercise();
        w.openExerciseTutorialLens(B.state.currentExercise, "interval", 0, { autoOffered: true });
        w.openIntervalLessonStep(step);
        Object.assign(B.intervalLesson, data);
        w.renderIntervalLesson();
        return modalRoots(d, "exerciseTutorialCard");
      },
      cleanup() {
        w.stopExerciseTutorial();
        Object.assign(B.state.settings, this._prev);
        w.switchView("home");
      } });
    intervalLesson("compare", 0, {});
    intervalLesson("compare-four", 2, {});
    intervalLesson("task", 1, { phase: "task", index: 2, target: "P5", canAnswer: true, isNewRoot: true });
    intervalLesson("task-four", 2, { phase: "task", index: 2, target: "P5", canAnswer: true, isNewRoot: true });
    intervalLesson("missed", 1, { phase: "answered", index: 1, target: "M3", answer: "P5" });
    intervalLesson("done", 2, { phase: "answered", index: 3, target: "P8", answer: "P8" });
    // Einführungskarte der ersten Übungen (js/first-steps.js), ohne Klang gestellt
    for (const [mode, level] of [["chord-arp-up", 6], ["solfege", 1], ["notation-treble", 1], ["notation-bass", 1], ["tab-read", 1]]) {
      screens.push({ id: `first-step:${mode}`, group: "modals",
        async open() {
          this._prev = { ...B.state.settings };
          await w.ensureLazyModulesLoaded(["tutorial-recipes"]);
          w.applyFullExerciseConfigToState({ mode, level });
          w.switchView("exercise");
          w.generateExercise();
          const ex = B.state.currentExercise;
          w.openExerciseTutorialLens(ex, w.getTutorialGroupId(ex), 0, { autoOffered: true });
          return modalRoots(d, "exerciseTutorialCard");
        },
        cleanup() {
          w.stopExerciseTutorial();
          Object.assign(B.state.settings, this._prev);
          w.switchView("home");
        } });
    }
    const listeningAid = (id, aid) => modal(`listening-aid:${id}`, "modals", "listeningAidBackdrop", () => {
      B.state.listeningAid = { ex: null, spot: null, baseMidi: 60, rootMidi: 60, kind: "majorMinor", index: 0, target: "min", answer: null, sound: null, status: "", ...aid };
      w.renderListeningAid(B.state.listeningAid);
      w.setModalVisibility("listeningAid");
    });
    modal("major-minor-break", "modals", "majorMinorBreakBackdrop", () => {
      w.renderMajorMinorBreak();
      w.setModalVisibility("majorMinorBreak");
    });
    // Eigene Antwort-Auswahl (js/answer-selection.js): Fenster über der Übung mit laufender Auswahl und verwechseltem Paar
    for (const [mode, level] of [["interval-harmonic", 5], ["interval-chords", 4], ["modes-scale", 2], ["cadence-endings", 4], ["modulation", 4], ["rhythm-groove", 1]]) {
      screens.push({ id: `answer-selection:${mode}`, group: "modals",
        async open() {
          this._prev = { profile: B.state.profile, settings: { ...B.state.settings } };
          B.state.profile = JSON.parse(JSON.stringify(B.state.profile));
          Object.assign(B.state.settings, { mode, [w.getExerciseModeLevelSettingKey(mode)]: level });
          w.switchView("exercise");
          w.generateExercise();
          const { answerPool, reviewScope } = B.state.currentExercise;
          const pair = answerPool.slice(1, 3);
          if (reviewScope) w.noteReviewConfusion(reviewScope, ...pair);
          w.toggleAnswerSelectionPopover();
          w.setAnswerSelection(pair);
          return modalRoots(d, "inlineAnswerSelectionPopover");
        },
        cleanup() {
          Object.assign(B.state, { profile: this._prev.profile, answerSelection: null });
          Object.assign(B.state.settings, this._prev.settings);
          w.switchView("home");
        } });
    }
    listeningAid("compare", { phase: "compare", status: w.tr("Zuerst Dur, dann Moll.", "First major, then minor.") });
    listeningAid("task", { phase: "task", index: 1 });
    listeningAid("missed", { phase: "answered", index: 1, answer: "maj" });
    listeningAid("done", { phase: "answered", index: 3, answer: "min" });
    listeningAid("fifth-compare", { kind: "fourthFifth", phase: "compare", status: "…" });
    listeningAid("fifth-task", { kind: "fourthFifth", phase: "task", index: 1, target: "P4" });
    listeningAid("fifth-missed", { kind: "fourthFifth", phase: "answered", index: 1, target: "P4", answer: "P5" });
    modal("daily-round:encore", "modals", "dailyRoundBackdrop", () => {
      w.setModalVisibility("dailyRound");
      w.renderMusicalEncore(false, "majorMinor");
    });
    // Letzten Akkord und erste Terz heraushören: Zugabe mit Angebot, Frage, danebengelegen und richtig
    const endingQuiz = (id, quiz) => modal(`daily-round:ending-${id}`, "modals", "dailyRoundBackdrop", () => {
      w.setModalVisibility("dailyRound");
      const topic = id.startsWith("thirds-") ? "minorMajorThird" : "majorMinor";
      w.renderMusicalEncore(id.endsWith("missed"), topic);
      if (!quiz) {
        w.document.getElementById("encoreQuizBtn").classList.remove("hidden");
        w.showDailyRoundPane("encore");
        return;
      }
      w.showDailyRoundPane("ending");
      B.state.endingQuiz = { topic, quality: "minor", answer: null, heard: true, ...quiz, status: quiz.status?.() || "" };
      w.renderEndingQuiz();
    });
    endingQuiz("offer", null);
    endingQuiz("task", { heard: false });
    endingQuiz("missed", { answer: "major", status: () => w.tr("Die Terz sinkt um einen Halbton.", "The third drops by a semitone.") });
    endingQuiz("done", { answer: "minor", status: () => w.tr("Bitte schalte den Ton und ein Akkordinstrument im Mixer ein.", "Please turn on sound and a chord instrument in the mixer.") });
    endingQuiz("thirds-offer", null);
    endingQuiz("thirds-task", {});
    endingQuiz("thirds-missed", { answer: "major", status: () => w.tr("Zuerst die große, dann die kleine Terz vom selben Ausgangston.", "First the major third, then the minor third from the same starting note.") });
    modal("daily-round:encore-thirds", "modals", "dailyRoundBackdrop", () => {
      w.setModalVisibility("dailyRound");
      w.renderMusicalEncore(false, "minorMajorThird");
    });

    // Statische Dialogzustände und beide Einstiege, ohne Ton oder echten Speichervorgang.
    const hcToday = typeof w.getLocalCalendarDayIndex === "function" ? w.getLocalCalendarDayIndex() : 20808;
    const hcBase = { planVersion: 1, variant: "A", order: [7, 3, 0, 10, 4, 9, 1, 8, 6, 11, 5, 2], day: hcToday - 10,
      answers: ["major", "minor", "minor", "major", "minor", "major", "minor", "minor", "minor", "major", "major", "minor"] };
    const hcBaseWaiting = { ...hcBase, day: hcToday - 2 };
    const hcBaseReady = { ...hcBase, day: hcToday - 7 };
    const hcFollow = { planVersion: 1, variant: "B", order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], day: hcToday,
      answers: ["minor", "major", "major", "minor", "major", "minor", "major", "minor", "minor", "major", "minor", "minor"] };
    const hcIncompatible = { baseline: { ...hcBase, planVersion: 0 }, followUp: hcFollow };
    const withHcSeries = (id, group, series, openView) => screens.push({
      id,
      group,
      async open() {
        const prof = w.state?.profile;
        this._prevHc = prof ? JSON.parse(JSON.stringify(prof.hearingComparisons || {})) : null;
        if (prof) prof.hearingComparisons = series ? { majorMinor: JSON.parse(JSON.stringify(series)) } : {};
        openView();
        return shellRoots(d);
      },
      cleanup() {
        const prof = w.state?.profile;
        if (prof && this._prevHc !== null) {
          prof.hearingComparisons = this._prevHc;
          if (typeof w.refreshHearingComparisonEntries === "function") w.refreshHearingComparisonEntries();
        }
      }
    });
    for (const [label, series] of [
      ["empty", null],
      ["waiting", { baseline: hcBaseWaiting }],
      ["ready", { baseline: hcBaseReady }],
      ["complete", { baseline: hcBase, followUp: hcFollow }]
    ]) {
      withHcSeries(`hearing-comparison:entry-path-${label}`, "paths", series, () => {
        w.openLearningPathDetail("songs-by-ear");
        d.getElementById("pathHearingComparisonCard")?.scrollIntoView({ block: "center" });
      });
      withHcSeries(`hearing-comparison:entry-space-${label}`, "account", series, () => {
        w.switchView("space");
        d.getElementById("spaceHearingComparisonWrap")?.scrollIntoView({ block: "center" });
      });
    }
    for (const phase of ["intro", "playing", "answer", "paused", "unsaved"]) {
      modal(`hearing-comparison:${phase}`, "modals", "hearingComparisonBackdrop", () => {
        const run = { ...w.createHearingComparisonPlan(null, () => 0.25), day: hcToday, answers: Array(12).fill("minor") };
        w.setModalVisibility("hearingComparison");
        const message = w.tr("Der frühere Hörvergleich konnte nicht wiederhergestellt werden.", "The previous listening comparison could not be restored.");
        w.renderHearingComparison({ kind: "replace", phase, answers: run.answers.slice(0, 10), result: { run, message } });
      });
    }
    modal("hearing-comparison:result-single", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ kind: "view", phase: "result", answers: [], series: { baseline: hcBaseWaiting }, freeRootId: 0 });
    });
    modal("hearing-comparison:result-pair", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ kind: "view", phase: "result", answers: [], series: { baseline: hcBase, followUp: hcFollow }, freeRootId: 0 });
    });
    modal("hearing-comparison:incompatible", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ kind: "view", phase: "result", answers: [], series: hcIncompatible, freeRootId: 0 });
    });
    modal("hearing-comparison:review-answer", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ kind: "view", phase: "review-answer", answers: [], series: { baseline: hcBase, followUp: hcFollow },
        review: { id: 3, quality: "major", midis: [51, 55, 58], rootMidi: 51, previousAnswer: "minor", baselineDay: hcBase.day, currentAnswer: null } });
    });
    modal("hearing-comparison:review-paused", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ kind: "view", phase: "review-paused", reason: "interrupted", answers: [], series: { baseline: hcBase, followUp: hcFollow },
        review: { id: 3, quality: "major", midis: [51, 55, 58], rootMidi: 51, previousAnswer: "minor", baselineDay: hcBase.day, currentAnswer: null } });
    });
    modal("hearing-comparison:review-compare", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ kind: "view", phase: "review-compare", answers: [], series: { baseline: hcBase, followUp: hcFollow },
        review: { id: 3, quality: "major", midis: [51, 55, 58], rootMidi: 51, previousAnswer: "minor", baselineDay: hcBase.day, currentAnswer: "major" } });
    });
    modal("hearing-comparison:free-compare", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ kind: "view", phase: "free-compare", answers: [], series: { baseline: hcBase, followUp: hcFollow }, freeRootId: 0 });
    });
    const hcThirdBase = { planVersion: 1, variant: "A", order: [0, 2, 5, 7, 9, 10, 1, 3, 4, 6, 8, 11], day: hcToday - 10,
      answers: ["major3", "minor3", "major3", "major3", "major3", "major3", "minor3", "minor3", "minor3", "minor3", "minor3", "minor3"] };
    const hcThirdFollow = { planVersion: 1, variant: "B", order: [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0], day: hcToday,
      answers: ["major3", "minor3", "minor3", "major3", "minor3", "major3", "minor3", "major3", "major3", "minor3", "major3", "minor3"] };
    modal("hearing-comparison:thirds-intro", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ topic: "minorMajorThird", kind: "baseline", phase: "intro", answers: [], freeRootId: 0 });
    });
    modal("hearing-comparison:thirds-answer", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ topic: "minorMajorThird", kind: "baseline", phase: "answer", answers: hcThirdBase.answers.slice(0, 5), freeRootId: 0 });
    });
    modal("hearing-comparison:thirds-result-pair", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ topic: "minorMajorThird", kind: "view", phase: "result", answers: [], series: { baseline: hcThirdBase, followUp: hcThirdFollow }, freeRootId: 0 });
    });
    modal("hearing-comparison:thirds-review-compare", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ topic: "minorMajorThird", kind: "view", phase: "review-compare", answers: [], series: { baseline: hcThirdBase, followUp: hcThirdFollow },
        review: { id: 2, quality: "major3", midis: [62, 66], rootMidi: 62, previousAnswer: "minor3", baselineDay: hcThirdBase.day, currentAnswer: "major3" } });
    });
    modal("hearing-comparison:thirds-free-compare", "modals", "hearingComparisonBackdrop", () => {
      w.setModalVisibility("hearingComparison");
      w.renderHearingComparison({ topic: "minorMajorThird", kind: "view", phase: "free-compare", answers: [], series: { baseline: hcThirdBase, followUp: hcThirdFollow }, freeRootId: 0 });
    });
    screens.push({
      id: "hearing-comparison:entry-path-thirds",
      group: "paths",
      async open() {
        w.openLearningPathDetail("theory-ear-1");
        d.getElementById("pathHearingComparisonThirdsCard")?.scrollIntoView({ block: "center" });
        return shellRoots(d);
      }
    });

    modal("settings-share:link", "modals", "homeworkShareBackdrop", () => w.openHomeworkShareModal(sharedSettings));
    modal("settings-share:receive", "modals", "settingsReceiveBackdrop", () => w.openSettingsReceiveModal(sharedSettings, { fromUrl: true }));

    // Verbunden, mit sichtbarem Code und geöffnetem „Abgleich beenden“. Der Code ist erfunden, es geht nichts ins Netz
    modal("device-sync:connected", "account", "accountSheetBackdrop", () => {
      const key = "lauschebaer_device_sync_v1";
      w.localStorage.setItem(key, JSON.stringify({ code: "0123456789ABCDEFGHJKMNPQ", revision: 1, statsEpoch: 0, lastAt: Date.now() - 2 * 86400000 }));
      w.openAccountSheet("sync");
      ["deviceSyncShowCodeBtn", "deviceSyncEndBtn"].forEach((id) => {
        if (d.getElementById(id)?.getAttribute("aria-expanded") === "false") d.getElementById(id).click();
      });
      w.localStorage.removeItem(key);
    });

    // „QR-Code scannen“ offen, mit Meldung zum falschen Code. Ohne Kamera, nur die Ansicht
    modal("device-sync:scan", "account", "accountSheetBackdrop", () => {
      w.openAccountSheet("sync");
      d.getElementById("deviceSyncScanBtn").classList.add("hidden");
      ["deviceSyncScanBox", "deviceSyncScanStatus"].forEach((id) => d.getElementById(id).classList.remove("hidden"));
      d.getElementById("deviceSyncScanStatus").textContent = w.getDeviceSyncWrongQrText();
    });

    modal("homework-share:assignment", "modals", "homeworkShareBackdrop", () => w.openHomeworkShareModal(homework));
    const lessonCard = { homework: w.sanitizeHomeworkPayload({ ...homework, title: "J. S. Bach, BWV 846" }), done: 10, firstTry: 6, tricky: [
      { scope: "interval-melodic", keys: ["M3", "P4"], count: 2 }, { scope: "interval-melodic", keys: ["m2", "M2"], count: 1 }] };
    modal("lesson-card:summary", "modals", "dailyRoundBackdrop", () => {
      w.openDailyRoundSummary({ kind: "mix", mixTitle: w.tr("Hausaufgabe", "Homework"), homework, completed: true, done: 10, firstTry: 6, lessonCard });
    });
    modal("lesson-card:saved", "modals", "lessonCardBackdrop", () => {
      w.storeLessonCard(lessonCard);
      w.openLessonCard();
      w.storeLessonCard(null);
    });
    modal("homework-start:assignment", "modals", "homeworkStartBackdrop", () => w.openHomeworkStartModal(homework));

    // Lauscher als App: Geräte und Browser über ihre Kennung nachstellen
    const appDevices = {
      "iphone-27": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1",
      "iphone-26": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1",
      "iphone-app": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 400.0",
      android: "Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36",
      desktop: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:146.0) Gecko/20100101 Firefox/146.0",
      "desktop-chrome": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
      "desktop-safari": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15"
    };
    for (const [device, ua] of Object.entries(appDevices)) {
      for (const view of ["ask", "guide", "about"]) {
        if (view === "ask" && !["iphone-27", "android"].includes(device)) continue;
        if (view === "about" && ["iphone-26", "iphone-app", "desktop-chrome", "desktop-safari"].includes(device)) continue;
        let savedStats = null;
        screens.push({ id: `app-install:${view}-${device}`, group: "modals",
          async open() {
            Object.defineProperty(w.navigator, "userAgent", { value: ua, configurable: true });
            savedStats = B.state.profile.levelStats;
            B.state.profile.levelStats = { ...savedStats, "interval:interval-melodic:1": [5, 31, 1, 1, 0] };
            if (view === "about") w.openAboutModal();
            else w.openAppInstallModal(view);
            return modalRoots(d, view === "about" ? "aboutBackdrop" : "appInstallBackdrop");
          },
          cleanup() {
            delete w.navigator.userAgent;
            B.state.profile.levelStats = savedStats;
            w.setModalVisibility(null);
          } });
      }
    }

    // Lernpfade: Übersicht, jede Pfad-Seite und die Flächen mit aktivem Pfad (Startseite, Konto).
    // Der aktive Pfad wird nur für die Messung gesetzt und danach zurückgestellt (cleanup).
    if (B.learningPaths.length) {
      view("paths", "paths", () => w.openLearningPathsOverview());
      B.learningPaths.forEach((id) => view(`path-detail:${id}`, "paths", () => w.openLearningPathDetail(id)));
      const pathHomework = { kind: "path", path: B.learningPaths[B.learningPaths.length - 1], stage: 1 };
      modal("homework-share:path", "paths", "homeworkShareBackdrop", () => w.openHomeworkShareModal(pathHomework));
      modal("homework-start:path", "paths", "homeworkStartBackdrop", () => w.openHomeworkStartModal(pathHomework));
      const withActive = (id, group, fn) => screens.push({ id, group,
        async open() {
          this._prev = w.setActiveLearningPathId(B.learningPaths[0]);
          fn();
          return shellRoots(d);
        },
        cleanup() {
          if (this._prev) w.setActiveLearningPathId(this._prev.activeId || "", { startedDay: this._prev.startedDay });
        } });
      screens.push({ id: "daily-round:path-active", group: "modals",
        async open() {
          this._prev = w.setActiveLearningPathId(B.learningPaths[0]);
          w.switchView("home");
          w.openDailyRoundStart();
          return modalRoots(d, "dailyRoundBackdrop");
        },
        cleanup() {
          if (this._prev) w.setActiveLearningPathId(this._prev.activeId || "", { startedDay: this._prev.startedDay });
        } });
      // Kurztest: Hinweis nach dem Test an allen Etappen, Ergebnis mit bestandener, enthaltener und offener Übung
      const pathCheck = (id, prepare) => screens.push({ id, group: "paths",
        async open() {
          this._prev = B.state.profile.pathChecks;
          const path = w.getLearningPathById("entrance-ear");
          w.openLearningPathDetail(path.id);
          prepare(path);
          w.renderLearningPathDetailView();
          return shellRoots(d);
        },
        cleanup() {
          B.state.profile.pathChecks = this._prev;
          w.clearPathCheckResult();
        } });
      pathCheck("paths:check-tried", (path) => {
        const today = w.getLevelStatsDay();
        B.state.profile.pathChecks = Object.fromEntries(w.getLearningPathProgress(path).entries
          .filter((entry) => entry.step.kind === "practice").map((entry) => [w.getLearningPathStepKey(entry.step), [today, 0]]));
      });
      pathCheck("paths:check-result", () => {
        B.state.pathCheckResult = { pathId: "entrance-ear", stageIdx: 4, results: [
          { nodeKey: "chord-inversions:2", passed: true },
          { nodeKey: "chord-inversions:5", firstTry: 5, tasks: 6, passed: true },
          { nodeKey: "chord-inversions:6", firstTry: 3, tasks: 6, passed: false }
        ] };
      });
      withActive("paths:home-active", "paths", () => w.switchView("home"));
      withActive("paths:account-active", "paths", () => {
        w.switchView("space");
        d.getElementById("spaceLearningPathWrap")?.scrollIntoView({ block: "center" });
      });
    }

    screens.push({ id: "selftest", group: "selftest", async open() {
      w.switchView("home");
      injectSelfTestFixture(d);
      return [d.getElementById("textSmokeFixture")];
    } });

    // Übungen: ein Eintrag je Modus & Stufe; die Messung nach falscher Antwort läuft im selben Schritt
    const reg = B.registry;
    Object.keys(reg).forEach((mode) => {
      const levels = Array.isArray(reg[mode].levels) && reg[mode].levels.length ? reg[mode].levels : [null];
      const picked = opts.exerciseLevels === "minmax" && levels.length > 1 ? [levels[0], levels[levels.length - 1]] : [levels[levels.length - 1]];
      picked.forEach((level) => screens.push({ id: `exercise:${mode}:L${level}`, group: "exercise", mode, level, exercise: true }));
    });

    return screens.filter((s) => {
      if (s.group === "selftest" && !(opts.groups || []).includes("selftest")) return false;
      if (opts.groups && !opts.groups.includes(s.group)) return false;
      if (!opts.screens) return true;
      return opts.screens.some((p) => (p instanceof RegExp ? p.test(s.id) : s.id === p || s.id.startsWith(p)));
    });
  }

  // ---------------------------------------------------------------- Mess-Helfer
  function makeCtx(w) {
    const styles = new Map();
    const inkCache = new Map();
    let canvasCtx = null;
    const ctx = {
      w,
      d: w.document,
      vw: w.innerWidth,
      vh: w.innerHeight,
      controlTally: new Map(),
      style(el) {
        let cs = styles.get(el);
        if (!cs) { cs = w.getComputedStyle(el); styles.set(el, cs); }
        return cs;
      },
      // Sichtbare Glyphen-Ausdehnung relativ zum Inhaltsbereich (Range-Rechteck) als Anteil:
      // Range-Rechtecke umfassen die Font-Metrik (bei Andika sehr hoch), nicht die tatsächliche Tinte.
      inkFor(el, text) {
        const cs = ctx.style(el);
        const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const sample = text.replace(/\s+/g, " ").trim().slice(0, 80) || "x";
        const key = font + "|" + sample;
        let ink = inkCache.get(key);
        if (!ink) {
          if (!canvasCtx) canvasCtx = w.document.createElement("canvas").getContext("2d");
          canvasCtx.font = font;
          const m = canvasCtx.measureText(sample);
          const fa = m.fontBoundingBoxAscent;
          const fd = m.fontBoundingBoxDescent;
          const ia = m.actualBoundingBoxAscent;
          const id = m.actualBoundingBoxDescent;
          ink = [fa, fd, ia, id].every(Number.isFinite) && fa + fd > 0
            ? { fa, fd, ia, id }
            : null;
          inkCache.set(key, ink || false);
        }
        return ink || null;
      }
    };
    return ctx;
  }

  // Tinten-Rechteck einer Textzeile: Grundlinie aus der Font-Metrik, Höhe aus den tatsächlichen Glyphen
  function withInk(ctx, r, node) {
    const out = { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height, node, inkTop: r.top, inkBottom: r.bottom };
    const ink = ctx.inkFor(node.parentElement, node.nodeValue);
    if (ink && r.bottom - r.top > 0) {
      const h = r.bottom - r.top;
      const baseline = r.top + h * ink.fa / (ink.fa + ink.fd);
      const scale = h / (ink.fa + ink.fd);
      out.inkTop = baseline - Math.max(0, ink.ia) * scale;
      out.inkBottom = baseline + Math.max(0, ink.id) * scale;
    }
    return out;
  }

  // Sichtbarer Ausschnitt eines Elements: Fenster ∩ es selbst und alle Vorfahren mit overflow ≠ visible
  function visibleClip(ctx, el) {
    let clip = { left: 0, top: 0, right: ctx.vw, bottom: ctx.vh };
    for (let cur = el; cur && cur.nodeType === 1 && cur !== ctx.d.documentElement; cur = cur.parentElement) {
      const s = ctx.style(cur);
      if (s.overflowX === "visible" && s.overflowY === "visible") continue;
      const b = paddingBox(cur);
      clip = {
        left: Math.max(clip.left, s.overflowX !== "visible" ? b.left : -Infinity),
        right: Math.min(clip.right, s.overflowX !== "visible" ? b.right : Infinity),
        top: Math.max(clip.top, s.overflowY !== "visible" ? b.top : -Infinity),
        bottom: Math.min(clip.bottom, s.overflowY !== "visible" ? b.bottom : Infinity)
      };
      if (s.position === "fixed") break;
    }
    return clip;
  }

  const px = (v) => parseFloat(v) || 0;

  function alphaOf(color) {
    if (!color || color === "transparent") return 0;
    const m = color.match(/rgba?\(([^)]+)\)/);
    if (!m) return 1;
    const parts = m[1].split(/[ ,/]+/).filter(Boolean);
    return parts.length >= 4 ? parseFloat(parts[3]) : 1;
  }

  function blockOwner(ctx, el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const disp = ctx.style(cur).display;
      if (disp !== "inline" && disp !== "contents") return cur;
      cur = cur.parentElement;
    }
    return el;
  }

  // Inhalt eines geschlossenen <details> (außer dessen erster <summary>) ist unsichtbar, hat aber Maße
  function isInClosedDetails(el) {
    for (let det = el.closest("details"); det; det = det.parentElement?.closest("details")) {
      if (det !== el && !det.open && !det.querySelector(":scope > summary")?.contains(el)) return true;
    }
    return false;
  }

  function isVisible(ctx, el) {
    if (isInClosedDetails(el)) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 2 || r.height <= 2) return false; // auch visually-hidden (1×1 px)
    const cs = ctx.style(el);
    if (cs.visibility !== "visible") return false;
    let op = 1;
    for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
      const s = ctx.style(cur);
      if (s.display === "none") return false;
      op *= parseFloat(s.opacity);
      if (op < 0.05) return false;
      if (cur.hidden || cur.classList.contains("hidden") || cur.classList.contains("modal-hidden")) {
        if (s.display === "none" || s.visibility !== "visible") return false;
      }
    }
    return true;
  }

  function contentBox(ctx, el) {
    const r = el.getBoundingClientRect();
    const s = ctx.style(el);
    return {
      left: r.left + px(s.borderLeftWidth) + px(s.paddingLeft),
      right: r.right - px(s.borderRightWidth) - px(s.paddingRight),
      top: r.top + px(s.borderTopWidth) + px(s.paddingTop),
      bottom: r.bottom - px(s.borderBottomWidth) - px(s.paddingBottom)
    };
  }

  function paddingBox(el) {
    const r = el.getBoundingClientRect();
    return {
      left: r.left + el.clientLeft,
      top: r.top + el.clientTop,
      right: r.left + el.clientLeft + el.clientWidth,
      bottom: r.top + el.clientTop + el.clientHeight
    };
  }

  function findUp(el, maxDepth, pred) {
    let cur = el;
    for (let i = 0; cur && cur.nodeType === 1 && i <= maxDepth; i++, cur = cur.parentElement) {
      if (pred(cur)) return cur;
    }
    return null;
  }

  function classTokenMatch(el, re) {
    return [...el.classList].some((c) => re.test(c));
  }

  function findControlRaw(owner) {
    return owner.closest(CONTROL_SELECTOR) || findUp(owner, 2, (el) => classTokenMatch(el, CONTROL_CLASS_RE));
  }

  function findControl(ctx, owner) {
    const c = findControlRaw(owner);
    if (!c) return null;
    const t = ctx.controlTally.get(c);
    if (!t || t.n > 2 || t.len > 60) return null;
    const r = c.getBoundingClientRect();
    return r.height <= 140 ? c : null;
  }

  function isHeading(owner) {
    return Boolean(findUp(owner, 1, (el) => /^H[1-6]$/.test(el.tagName) || el.getAttribute("role") === "heading" || classTokenMatch(el, HEADING_CLASS_RE)));
  }

  function elementPath(el, roots) {
    const parts = [];
    let cur = el;
    let depth = 0;
    while (cur && cur.nodeType === 1 && depth < 6) {
      if (cur.id) { parts.unshift(`#${cur.id}`); return parts.join(" > "); }
      let sig = cur.tagName.toLowerCase();
      const cls = [...cur.classList].filter((c) => !/^(active|hidden|is-|has-|fit-\d|selected|open|show|visible|view-enter|correct|wrong|disabled)/.test(c)).slice(0, 2);
      if (cls.length) sig += "." + cls.join(".");
      const parent = cur.parentElement;
      if (parent) {
        const same = [...parent.children].filter((c) => c.tagName === cur.tagName && cls.every((k) => c.classList.contains(k)));
        if (same.length > 1) sig += `:nth(${same.indexOf(cur) + 1})`;
      }
      parts.unshift(sig);
      if (roots.includes(cur)) break;
      cur = parent;
      depth++;
    }
    return "… " + parts.join(" > ");
  }

  function clusterLines(rects) {
    const sorted = rects.slice().sort((a, b) => a.top - b.top || a.left - b.left);
    const lines = [];
    for (const r of sorted) {
      const line = lines.find((l) => {
        const ov = Math.min(l.bottom, r.bottom) - Math.max(l.top, r.top);
        return ov > 0.5 * Math.min(l.bottom - l.top, r.bottom - r.top);
      });
      if (line) {
        line.left = Math.min(line.left, r.left); line.right = Math.max(line.right, r.right);
        line.top = Math.min(line.top, r.top); line.bottom = Math.max(line.bottom, r.bottom);
        line.inkTop = Math.min(line.inkTop, r.inkTop); line.inkBottom = Math.max(line.inkBottom, r.inkBottom);
        line.rects.push(r);
      } else {
        lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom, inkTop: r.inkTop, inkBottom: r.inkBottom, rects: [r] });
      }
    }
    lines.sort((a, b) => a.top - b.top);
    return lines;
  }

  function lineIndexOf(lines, rect) {
    const cy = (rect.top + rect.bottom) / 2;
    let best = -1;
    let bestDist = Infinity;
    lines.forEach((l, i) => {
      const dist = cy < l.top ? l.top - cy : (cy > l.bottom ? cy - l.bottom : 0);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    return best;
  }

  function isAllowed(ctx, type, owner, meta) {
    const attrEl = owner.closest("[data-text-smoke-allow]");
    if (attrEl) {
      const list = attrEl.getAttribute("data-text-smoke-allow").split(/\s+/);
      if (list.includes("all") || list.includes(type)) return true;
    }
    return TEXT_SMOKE_ALLOWLIST.some((a) => {
      if (a.types && !a.types.includes(type)) return false;
      if (a.langs && !a.langs.includes(meta.lang)) return false;
      if (a.screens && !a.screens.test(meta.screen)) return false;
      try { return Boolean(owner.closest(a.selector)); } catch (e) { return false; }
    });
  }

  // ---------------------------------------------------------------- Textblöcke sammeln
  function collectBlocks(ctx, roots) {
    const { w, d } = ctx;
    const byOwner = new Map();
    for (const root of roots) {
      const walker = d.createTreeWalker(root, w.NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          if (!/\S/.test(n.nodeValue)) return w.NodeFilter.FILTER_REJECT;
          const p = n.parentElement;
          if (!p || p.closest(SKIP_SELECTOR)) return w.NodeFilter.FILTER_REJECT;
          return w.NodeFilter.FILTER_ACCEPT;
        }
      });
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const owner = blockOwner(ctx, n.parentElement);
        let block = byOwner.get(owner);
        if (!block) { block = { owner, nodes: [] }; byOwner.set(owner, block); }
        block.nodes.push(n);
      }
    }
    const blocks = [];
    const range = d.createRange();
    for (const block of byOwner.values()) {
      if (!isVisible(ctx, block.owner)) continue;
      const rects = [];
      for (const n of block.nodes) {
        // Auch inline-Eltern müssen sichtbar sein (visibility: hidden, opacity: 0 an einem <span>)
        if (n.parentElement !== block.owner) {
          const ps = ctx.style(n.parentElement);
          if (ps.visibility !== "visible" || parseFloat(ps.opacity) < 0.05) continue;
        }
        range.selectNodeContents(n);
        for (const r of range.getClientRects()) {
          if (r.width > 0.5 && r.height > 0.5) rects.push(withInk(ctx, r, n));
        }
      }
      if (!rects.length) continue;
      block.rects = rects;
      block.lines = clusterLines(rects);
      block.text = block.nodes.map((n) => n.nodeValue).join("").replace(/\s+/g, " ").trim();
      blocks.push(block);
    }
    // Als „Knopf“ zählt nur ein Bedienelement mit schlichter Beschriftung (≤ 2 Textblöcke, kurz),
    // nicht eine ganze Karte mit Titel & Beschreibung.
    const tally = new Map();
    blocks.forEach((b) => {
      const c = findControlRaw(b.owner);
      if (!c) return;
      const t = tally.get(c) || { n: 0, len: 0 };
      t.n++; t.len += b.text.length;
      tally.set(c, t);
    });
    ctx.controlTally = tally;
    return blocks;
  }

  // ---------------------------------------------------------------- Einzelprüfungen
  function checkBlock(ctx, block, meta, opts, add) {
    const { w, d } = ctx;
    const { owner, lines, text } = block;
    const cs = ctx.style(owner);
    const fontPx = px(cs.fontSize) || 16;
    const control = findControl(ctx, owner);
    const heading = !control && isHeading(owner);
    const emphasized = Boolean(control || heading);
    const sample = text.slice(0, 70);

    // Platzhalter & Sprachreste
    if (/\{[A-Za-z_]\w*\}|\$\{|(?<![\p{L}])(undefined|NaN)(?![\p{L}])|\[object [A-Za-z]+\]/u.test(text)) {
      add("placeholder", "error", owner, sample);
    }
    const langEl = owner.closest("[lang]");
    const foreignLang = langEl && langEl !== d.documentElement && langEl.getAttribute("lang") !== meta.lang;
    if (meta.lang !== "de" && !foreignLang) {
      const plain = text.replace(BRAND_RE, "");
      const charRe = GERMAN_CHAR_RE_BY_LANG[meta.lang] || GERMAN_CHAR_RE_DEFAULT;
      // Kurze Texte (Beschriftungen): ein Treffer reicht. Längere Texte zitieren oft deutsche Fachbegriffe
      // („Quinte“, „übermäßig“) – dort erst ab zwei deutschen Funktionswörtern melden.
      // „mit“ heißt auf Ungarisch „was“
      const words = (plain.match(GERMAN_WORD_RE) || []).filter(w => meta.lang !== "hu" || w !== "mit").length;
      const hit = plain.length <= 40 ? (words > 0 || charRe.test(plain)) : words >= 2;
      if (/\p{L}{2}/u.test(plain) && hit) add("german-residue", "warn", owner, sample);
    }
    if (fontPx < opts.minFontPx && /\p{L}/u.test(text)) add("tiny-font", "info", owner, sample, `${fontPx}px`);

    // Gekürzt per text-overflow: ellipsis
    let truncatedBy = null;
    const ellipsisEl = findUp(owner, 3, (el) => {
      const s = ctx.style(el);
      return s.textOverflow === "ellipsis" && s.overflowX !== "visible";
    });
    if (ellipsisEl) {
      const box = contentBox(ctx, ellipsisEl);
      const minLeft = Math.min(...block.rects.map((r) => r.left));
      const maxRight = Math.max(...block.rects.map((r) => r.right));
      const over = Math.max(maxRight - box.right, box.left - minLeft);
      if (over > 0.75) {
        truncatedBy = ellipsisEl;
        add("truncate", emphasized ? "warn" : "info", owner, sample, `${Math.round(over)}px zu breit`);
      }
    }
    // Gekürzt per line-clamp
    const clampEl = findUp(owner, 2, (el) => {
      const v = ctx.style(el).webkitLineClamp;
      return v && v !== "none";
    });
    if (clampEl) {
      const box = paddingBox(clampEl);
      const hiddenLines = lines.filter((l) => l.inkTop >= box.bottom - 0.5).length;
      if (hiddenLines > 0) {
        truncatedBy = truncatedBy || clampEl;
        add("clamp", emphasized ? "warn" : "info", owner, sample, `${hiddenLines} Zeile(n) verdeckt`);
      }
    }

    // Abgeschnitten durch Vorfahren, seitlicher Überlauf
    let doneX = false;
    let doneY = false;
    for (let cur = owner; cur && cur.nodeType === 1 && !(doneX && doneY); cur = cur.parentElement) {
      const s = ctx.style(cur);
      const clipsX = s.overflowX !== "visible";
      const clipsY = s.overflowY !== "visible";
      if (!clipsX && !clipsY) continue;
      if (cur === d.documentElement || cur === d.body) break;
      const box = paddingBox(cur);
      const scrollX = s.overflowX === "auto" || s.overflowX === "scroll";
      const scrollY = s.overflowY === "auto" || s.overflowY === "scroll";
      if (clipsX && !doneX) {
        const hit = lines.find((l) => (l.left < box.left - 1 || l.right > box.right + 1) && l.right > box.left && l.left < box.right && l.bottom > box.top && l.top < box.bottom);
        const outside = lines.some((l) => l.right <= box.left || l.left >= box.right);
        if (hit) {
          if (scrollX) {
            const verticalScroller = scrollY && cur.scrollHeight > cur.clientHeight + 1;
            const intendedSwipe = !verticalScroller || /x|both|inline/.test(s.scrollSnapType || "");
            if (!intendedSwipe) add("hscroll", "error", owner, sample, `in ${elementPath(cur, meta.roots)}`);
          } else if (cur !== truncatedBy && cur !== ellipsisEl) {
            const over = Math.round(Math.max(hit.right - box.right, box.left - hit.left));
            add("clip-x", "error", owner, sample, `${over}px, durch ${elementPath(cur, meta.roots)}`);
          }
          doneX = true;
        } else if (outside || scrollX) {
          doneX = scrollX || doneX;
        }
      }
      if (clipsY && !doneY) {
        const hit = lines.find((l) => {
          const partial = l.inkBottom > box.top && l.inkTop < box.bottom;
          return partial && (l.inkTop < box.top - 1.5 || l.inkBottom > box.bottom + 1.5) && l.right > box.left && l.left < box.right;
        });
        if (hit && !scrollY && cur !== truncatedBy && cur !== clampEl) {
          const over = Math.round(Math.max(hit.inkBottom - box.bottom, box.top - hit.inkTop));
          add("clip-y", "error", owner, sample, `${over}px, durch ${elementPath(cur, meta.roots)}`);
        }
        if (hit || scrollY) doneY = true;
      }
    }

    // Text ragt aus seinem sichtbaren Kasten (ohne Abschneiden)
    if (!truncatedBy) {
      // Nächster sichtbarer Kasten (Hintergrund oder Rahmen) – aber nur bis zum ersten Vorfahren, der
      // selbst abschneidet oder scrollt: dahinter ist es ein Fall für clip-*/hscroll, nicht für spill.
      let boxEl = null;
      for (let el = owner, i = 0; el && el.nodeType === 1 && i <= 4; el = el.parentElement, i++) {
        if (el === d.body || el === d.documentElement || el.matches(".app-shell, .view-container, [id^='view'], .modal-backdrop, [id$='Backdrop']")) break;
        const s = ctx.style(el);
        if (s.overflowX !== "visible" || s.overflowY !== "visible") break;
        const bg = alphaOf(s.backgroundColor) > 0.05 || (s.backgroundImage && s.backgroundImage !== "none");
        const border = px(s.borderLeftWidth) + px(s.borderRightWidth) > 0 && alphaOf(s.borderLeftColor) > 0.05;
        if (bg || border) { boxEl = el; break; }
      }
      if (boxEl) {
        const r = boxEl.getBoundingClientRect();
        const hit = lines.find((l) => {
          const inside = l.right > r.left && l.left < r.right && l.bottom > r.top && l.top < r.bottom;
          return inside && (l.left < r.left - 1 || l.right > r.right + 1 || l.inkTop < r.top - 1 || l.inkBottom > r.bottom + 1);
        });
        if (hit) {
          const over = Math.round(Math.max(hit.right - r.right, r.left - hit.left, r.top - hit.inkTop, hit.inkBottom - r.bottom));
          add("spill", "error", owner, sample, `${over}px über ${elementPath(boxEl, meta.roots)}`);
        }
      }
    }

    // Senkrechte Lage in einzeiligen Knöpfen ohne weitere Inhalte
    if (control && lines.length === 1 && control === owner) {
      const hasOtherBoxes = [...control.querySelectorAll("svg, img, canvas, .icon, [class*='icon']")]
        .some((el) => { const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2; });
      if (!hasOtherBoxes && control.children.length === 0) {
        const box = contentBox(ctx, control);
        const l = lines[0];
        const off = (l.top + l.bottom) / 2 - (box.top + box.bottom) / 2;
        const boxH = box.bottom - box.top;
        if (boxH > l.bottom - l.top + 4 && Math.abs(off) > Math.max(3, fontPx * 0.2)) {
          add("off-center", "warn", owner, sample, `${Math.round(off)}px ${off > 0 ? "zu tief" : "zu hoch"}`);
        }
      }
    }

    // RTL: linksbündiger Text
    if (cs.direction === "rtl" && cs.textAlign === "left") {
      const box = contentBox(ctx, owner);
      const widest = Math.max(...lines.map((l) => l.right - l.left));
      if (box.right - box.left - widest > 24) add("rtl-left", "warn", owner, sample);
    }

    if (lines.length < 2) return;

    // Umbrüche: Wörter & Zeilenanfänge
    const range = d.createRange();
    const tokens = [];
    for (const n of block.nodes) {
      const val = n.nodeValue;
      const re = /\S+/g;
      let m;
      while ((m = re.exec(val))) {
        range.setStart(n, m.index);
        range.setEnd(n, m.index + 1);
        const first = range.getClientRects()[0];
        if (!first) continue;
        const tok = { text: m[0], node: n, start: m.index, line: lineIndexOf(lines, first) };
        tokens.push(tok);
        if (m[0].length < 2) continue;
        range.setStart(n, m.index);
        range.setEnd(n, m.index + m[0].length);
        const wordRects = [...range.getClientRects()].filter((r) => r.width > 0.5);
        const wordLines = new Set(wordRects.map((r) => lineIndexOf(lines, r)));
        if (wordLines.size < 2) continue;
        // Wo bricht das Wort? Erstes Zeichen in einer anderen Zeile suchen
        let breakAt = -1;
        for (let i = 1; i < m[0].length; i++) {
          range.setStart(n, m.index + i);
          range.setEnd(n, m.index + i + 1);
          // Nach ­ (&shy;) liefert Chrome zuerst das Rechteck des Trennstrichs, dann das des Zeichens
          const r = [...range.getClientRects()].at(-1);
          if (r && lineIndexOf(lines, r) !== tok.line) { breakAt = i; break; }
        }
        if (breakAt < 1) continue;
        // Der Rest des Wortes steht in der nächsten Zeile (wichtig für „Zeile beginnt mit …“)
        range.setStart(n, m.index + breakAt);
        range.setEnd(n, m.index + breakAt + 1);
        const contRect = [...range.getClientRects()].at(-1);
        if (contRect) tokens.push({ text: m[0].slice(breakAt), node: n, start: m.index + breakAt, line: lineIndexOf(lines, contRect), cont: true });
        const before = m[0][breakAt - 1];
        if (OK_BREAK_AFTER.has(before) || URLISH_RE.test(m[0])) continue;
        // Japanisch bricht zwischen fast allen Zeichen um. Störend sind nur zerteilte Katakana-Wörter in Knöpfen und Überschriften.
        const after = m[0][breakAt];
        if ((CJK_RE.test(before) || CJK_RE.test(after)) && !(emphasized && KATAKANA_RE.test(before) && KATAKANA_RE.test(after))) continue;
        // Koreanisch schreibt Klammern ohne Leerzeichen ans Wort. Davor umzubrechen ist üblich, das Wort bleibt ganz.
        if (after === "(" && HANGUL_RE.test(m[0])) continue;
        const shown = `${m[0].slice(0, breakAt)}|${m[0].slice(breakAt)}`;
        if (ctx.style(n.parentElement).hyphens === "auto") {
          if (emphasized) add("hyphen-control", "warn", owner, sample, shown);
        } else {
          add("word-break", "error", owner, sample, shown);
        }
      }
    }
    // Atomare Inline-Elemente (Akkord-Pillen, Symbole, SVG, inline-block) stehen ebenfalls in der Zeile –
    // als Platzhalter „■“ mitzählen, sonst wirkt „(“ + Pille + „)“ wie eine Zeile nur aus Klammern.
    owner.querySelectorAll("*").forEach((el) => {
      const disp = ctx.style(el).display;
      const atomic = /^inline-(block|flex|grid|table)$/.test(disp) || (disp === "inline" && /^(svg|img|canvas|video|input|button|select)$/i.test(el.tagName));
      if (!atomic) return;
      // nur direkte Inline-Kinder dieses Blocks (nicht verschachtelt in einem anderen atomaren Element)
      let p = el.parentElement;
      while (p && p !== owner && ctx.style(p).display === "inline") p = p.parentElement;
      if (p !== owner) return;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      tokens.push({ text: "■", node: el, start: 0, line: lineIndexOf(lines, r), obj: true });
    });
    const cmpDoc = (a, b) => {
      if (a.node === b.node) return a.start - b.start;
      const rel = a.node.compareDocumentPosition(b.node);
      if (rel & 16) return -1;  // b liegt in a → a zuerst
      if (rel & 8) return 1;    // a liegt in b → b zuerst
      return rel & 4 ? -1 : 1;
    };
    tokens.sort(cmpDoc);
    const lineTokens = lines.map((_, i) => tokens.filter((t) => t.line === i));
    const lineTexts = lineTokens.map((toks) => toks.map((t) => t.text));
    lineTexts.forEach((toks, i) => {
      if (!toks.length) return;
      const joined = toks.join(" ");
      const hasObject = lineTokens[i].some((t) => t.obj);
      if (!hasObject && !/[\p{L}\p{N}\u266D-\u266F\u{1D12A}\u{1D12B}]/u.test(joined)) {
        add("lone-symbol", "error", owner, sample, `Zeile ${i + 1}: „${joined}“`);
      } else if (i > 0 && (owner.matches(":lang(da), :lang(hu)") ? PUNCT_START_DA_RE : PUNCT_START_RE).test(toks[0]) && !lineTokens[i][0].cont) {
        add("punct-start", "error", owner, sample, `Zeile ${i + 1} beginnt mit „${toks[0]}“`);
      }
      if (i > 0) {
        const prev = lineTexts[i - 1];
        if (prev.length && NUMBER_RE.test(prev[prev.length - 1]) && UNIT_RE.test(toks[0])) {
          add("unit-split", "warn", owner, sample, `${prev[prev.length - 1]} | ${toks[0]}`);
        }
      }
    });

    const soleLabel = Boolean(control && ctx.controlTally.get(control)?.n === 1);
    if (soleLabel) {
      const parent = control.parentElement;
      const r = control.getBoundingClientRect();
      const rowSiblings = parent ? [...parent.children].filter((c) => {
        if (c === control || c.tagName !== control.tagName) return false;
        const cr = c.getBoundingClientRect();
        return cr.width > 2 && Math.abs(cr.top - r.top) < 4;
      }) : [];
      if (rowSiblings.length) {
        add("row-wrap", "warn", owner, sample, `${lines.length} Zeilen`);
        return;
      }
    }
    if (soleLabel || heading) {
      const last = lineTexts[lineTexts.length - 1];
      if (last.length === 1 && /\p{L}/u.test(last[0])) add("widow", "info", owner, sample, `„${last[0]}“`);
    }
  }

  // Verdeckt: an Stichpunkten jeder Textzeile das oberste Element ermitteln; fixe/sticky Leisten zählen
  // nur, wenn der Bereich ganz nach unten gescrollt ist (sonst lässt sich der Text darunter hervorscrollen).
  function findScroller(ctx, roots) {
    const { d } = ctx;
    const cands = [d.scrollingElement];
    roots.forEach((root) => [root, ...root.querySelectorAll("*")].forEach((el) => {
      if (el.clientHeight < 150) return;
      const s = ctx.style(el);
      if ((s.overflowY === "auto" || s.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1) cands.push(el);
    }));
    return cands.filter((el) => el && el.scrollHeight > el.clientHeight + 1)
      .sort((a, b) => b.clientHeight - a.clientHeight)[0] || null;
  }

  const FLOATING_BARS = "#appBottomBar, .app-shell > .top-bar";

  function isFixedLike(ctx, el) {
    // Schwebende Kapsel unten: Inhalt läuft absichtlich darunter durch, muss sich aber ganz hervorscrollen lassen
    // (ebenso die Kopfzeile oben, unter der scrollende Ansichten ausblenden)
    if (el.closest?.(FLOATING_BARS)) return true;
    for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
      const p = ctx.style(cur).position;
      if (p === "fixed" || p === "sticky") return true;
    }
    return false;
  }

  function coverAt(ctx, block, textEl, x, y, atTop, atBottom, scrolling) {
    const { d } = ctx;
    const stack = d.elementsFromPoint(x, y);
    const owner = block.owner;
    // Bezug ist das Element des Textknotens: auch ein positioniertes Geschwister im selben Block kann verdecken
    const idx = stack.findIndex((el) => el.contains(textEl));
    if (idx <= 0) return null;
    for (let i = 0; i < idx; i++) {
      const el = stack[i];
      if (el.contains(textEl) || textEl.contains(el)) continue;
      const r = el.getBoundingClientRect();
      const insideBox = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      if (!insideBox) continue; // nur unsichtbare Tippfläche (::before) oder Überhang
      const s = ctx.style(el);
      if (s.visibility !== "visible" || !isVisible(ctx, el)) continue;
      if (el.closest(OVERLAY_SELECTOR)) continue;
      const tag = el.tagName.toLowerCase();
      const opaque = alphaOf(s.backgroundColor) > 0.3 || (s.backgroundImage && s.backgroundImage !== "none") ||
        ["img", "svg", "canvas", "video", "picture", "input"].includes(tag);
      let textHit = false;
      if (!opaque) {
        const range = d.createRange();
        const walker = d.createTreeWalker(el, ctx.w.NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n && !textHit; n = walker.nextNode()) {
          if (!/\S/.test(n.nodeValue) || n.parentElement.closest(SKIP_SELECTOR)) continue;
          range.selectNodeContents(n);
          textHit = [...range.getClientRects()].some((rr) => {
            const ink = withInk(ctx, rr, n);
            return x >= rr.left && x <= rr.right && y >= ink.inkTop && y <= ink.inkBottom;
          });
        }
      }
      if (!opaque && !textHit) continue;
      // Fixe/sticky Leiste oben zählt nur ganz oben, unten nur ganz unten im Scrollbereich –
      // sonst lässt sich der Text darunter hervorscrollen.
      // Unter Kopfzeile und Kapsel gilt das auch für Text, der nur seitlich haftet (Saitennamen am Griffbrett).
      const bar = el.closest(FLOATING_BARS);
      if (scrolling && (bar ? !bar.contains(owner) : isFixedLike(ctx, el) && !isFixedLike(ctx, owner))) {
        const upper = (r.top + r.bottom) / 2 < ctx.vh / 2;
        if (upper ? !atTop : !atBottom) continue;
      }
      return el;
    }
    return null;
  }

  async function checkCovered(ctx, blocks, roots, meta, add) {
    const scroller = findScroller(ctx, roots);
    const positions = [0];
    if (scroller) {
      const max = scroller.scrollHeight - scroller.clientHeight;
      for (let p = Math.round(scroller.clientHeight * 0.8); p < max; p += Math.round(scroller.clientHeight * 0.8)) positions.push(p);
      positions.push(max);
    }
    const startTop = scroller ? scroller.scrollTop : 0;
    const reported = new Set();
    for (let pi = 0; pi < positions.length; pi++) {
      if (scroller) {
        scroller.scrollTop = positions[pi];
        await sleep(30);
      }
      const atBottom = pi === positions.length - 1;
      for (const block of blocks) {
        if (reported.has(block.owner)) continue;
        const range = ctx.d.createRange();
        // Rechtecke neu holen (Scrollposition hat sich geändert); nur den tatsächlich sichtbaren Ausschnitt
        // abtasten – herausgescrollter Text liegt sonst scheinbar „unter“ Kopfzeile oder Navigation.
        const clip = visibleClip(ctx, block.owner);
        const rects = [];
        for (const n of block.nodes) {
          range.selectNodeContents(n);
          for (const r of range.getClientRects()) if (r.width > 4 && r.height > 4) rects.push(withInk(ctx, r, n));
        }
        for (const r of rects) {
          const y = (r.inkTop + r.inkBottom) / 2;
          if (y < clip.top + 1 || y > clip.bottom - 1) continue;
          const xs = [r.left + Math.min(3, r.width / 4), (r.left + r.right) / 2, r.right - Math.min(3, r.width / 4)];
          let cover = null;
          for (const x of xs) {
            if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
            if (x < clip.left + 1 || x > clip.right - 1) continue;
            cover = coverAt(ctx, block, r.node.parentElement, x, y, pi === 0, atBottom, Boolean(scroller));
            if (cover) break;
          }
          if (cover) {
            reported.add(block.owner);
            add("covered", "error", block.owner, block.text.slice(0, 70), `von ${elementPath(cover, meta.roots)}`);
            break;
          }
        }
      }
    }
    if (scroller) scroller.scrollTop = startTop;
  }

  async function measureScreen(w, roots, meta, opts) {
    const ctx = makeCtx(w);
    const findings = [];
    const seen = new Set();
    const add = (type, severity, owner, text, detail = "") => {
      if (isAllowed(ctx, type, owner, meta)) return;
      const path = elementPath(owner, roots);
      const key = `${type}|${path}`;
      if (seen.has(key)) return;
      seen.add(key);
      findings.push({ type, severity, path, text, detail, key });
    };
    const metaR = { ...meta, roots };
    const blocks = collectBlocks(ctx, roots);
    blocks.forEach((b) => {
      try { checkBlock(ctx, b, metaR, opts, add); } catch (e) { findings.push({ type: "screen", severity: "error", path: elementPath(b.owner, roots), text: b.text.slice(0, 70), detail: `Prüf-Ausnahme: ${e.message}`, key: `screen|${e.message}` }); }
    });
    const de = ctx.d.documentElement;
    if (de.scrollWidth > de.clientWidth + 1) {
      findings.push({ type: "page-hscroll", severity: "error", path: "html", text: "", detail: `${de.scrollWidth - de.clientWidth}px breiter`, key: "page-hscroll|html" });
    }
    await checkCovered(ctx, blocks, roots, metaR, add);
    const texts = {};
    blocks.forEach((b) => { texts[elementPath(b.owner, roots)] = b.text; });
    return { findings, texts, blockCount: blocks.length };
  }

  async function measureStable(w, roots, meta, opts) {
    if (opts.probe) {
      await opts.probe(w, roots, meta);
      return { findings: [], texts: {} };
    }
    const first = await measureScreen(w, roots, meta, opts);
    if (!opts.stable || !first.findings.length) return first;
    await sleep(opts.recheckMs);
    const second = await measureScreen(w, roots, meta, opts);
    const keys = new Set(second.findings.map((f) => f.key));
    return { ...first, findings: first.findings.filter((f) => keys.has(f.key)) };
  }

  // ---------------------------------------------------------------- Übungen
  function answerWrong(w) {
    const ex = w.__lauscherTextSmokeBridge.state?.currentExercise;
    if (!ex || !ex.targetItem || !Array.isArray(ex.choices)) return false;
    if (ex.isNotationEntry) {
      w.changeNotationEntry(ex, ex.isMelodyEntry ? -4 : ex.targetItem.tones[0].staffStep, 0);
      w.finishNotationBuild(ex, false);
      return true;
    }
    if (w.isNotationStaffMode(ex.type) && !ex.isIntervalReading && !ex.isChordReading && !ex.targetItem.isChord) {
      const wrongKey = [...w.document.querySelectorAll("#solfegeKeyboardWrap button[data-pc]")]
        .find(btn => Number(btn.dataset.pc) !== ex.targetItem.pc);
      if (!wrongKey) throw new Error("Klaviatur für Notenlesen fehlt");
      wrongKey.click();
      return true;
    }
    const wrong = ex.choices.find((k) => k !== ex.targetItem.key);
    if (wrong == null) return false;
    w.handleAnswer(wrong, null);
    return true;
  }

  async function runExerciseScreen(w, screen, meta, opts, record) {
    const B = w.__lauscherTextSmokeBridge;
    const d = w.document;
    const st = B.state;
    st.settings.mode = screen.mode;
    st.settings.autoNextAfterCorrect = false;
    const key = typeof w.getExerciseModeLevelSettingKey === "function" ? w.getExerciseModeLevelSettingKey(screen.mode) : null;
    if (key && screen.level != null) st.settings[key] = screen.level;
    if (st.currentView !== "exercise") w.switchView("exercise");
    w.generateExercise();
    await sleep(opts.settleMs + 100);
    w.fitExerciseLayout?.(false);
    record(`${screen.id}`, await measureStable(w, shellRoots(d), { ...meta, screen: screen.id }, opts));
    if (!opts.exerciseWrong || !answerWrong(w)) return;
    await sleep(opts.settleMs + 300);
    w.fitExerciseLayout?.(false);
    record(`${screen.id}:falsch`, await measureStable(w, shellRoots(d), { ...meta, screen: `${screen.id}:falsch` }, opts));
    const ex = st.currentExercise;
    if (typeof w.canShowWhySound === "function" && w.canShowWhySound(ex) && typeof w.openWhySoundModal === "function") {
      w.openWhySoundModal();
      await sleep(opts.settleMs);
      record(`${screen.id}:warum`, await measureStable(w, modalRoots(d, "whySoundBackdrop"), { ...meta, screen: `${screen.id}:warum` }, opts));
      closeEverything(w);
    }
  }

  // ---------------------------------------------------------------- Auswertung
  function aggregate(raw, includeInfo) {
    const groups = new Map();
    raw.forEach((f) => {
      const k = `${f.type}|${f.path}`;
      let g = groups.get(k);
      if (!g) {
        g = { severity: f.severity, type: f.type, label: TYPE_LABELS[f.type] || f.type, path: f.path,
          langs: new Set(), viewports: new Set(), screens: new Set(), count: 0, example: f };
        groups.set(k, g);
      }
      if (SEVERITY_RANK[f.severity] < SEVERITY_RANK[g.severity]) g.severity = f.severity;
      g.langs.add(f.lang); g.viewports.add(f.viewport); g.screens.add(f.screen); g.count++;
    });
    return [...groups.values()]
      .filter((g) => includeInfo || g.severity !== "info")
      .map((g) => ({
        severity: g.severity, type: g.type, label: g.label, path: g.path,
        langs: [...g.langs].join(" "), viewports: [...g.viewports].join(" "),
        screens: [...g.screens].slice(0, 4).join(", ") + (g.screens.size > 4 ? ` (+${g.screens.size - 4})` : ""),
        count: g.count,
        text: g.example.text, detail: g.example.detail,
        example: `${g.example.viewport} ${g.example.lang} ${g.example.screen}`
      }))
      .sort((a, b) => SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity] || b.count - a.count);
  }

  function englishFallbacks(textsByScreen, report) {
    Object.entries(textsByScreen).forEach(([screenKey, byLang]) => {
      const en = byLang.en;
      const de = byLang.de;
      if (!en) return;
      Object.entries(byLang).forEach(([lang, texts]) => {
        if (lang === "de" || lang === "en") return;
        Object.entries(texts).forEach(([path, txt]) => {
          if (txt !== en[path] || (de && de[path] === txt)) return;
          if (!/\p{L}{3,}\s+\p{L}{3,}/u.test(txt)) return;
          const [viewport, screen] = screenKey.split("|");
          report.raw.push({ type: "english-fallback", severity: "info", path, text: txt.slice(0, 70), detail: "", lang, viewport, screen });
        });
      });
    });
  }


  // ---------------------------------------------------------------- Selbsttest
  // Prüfseite mit absichtlich kaputten Texten (tsf-<typ>[~variante] muss diesen Typ liefern) und korrekten
  // Sonderfällen (tsf-ok-…, dürfen nichts liefern). Nach Änderungen an den Regeln laufen lassen.
  const SELF_TEST_CASES = [
    ["clip-x", '<div style="width:80px;overflow:hidden;white-space:nowrap">Abgeschnittener langer Text</div>'],
    ["clip-y", '<div style="height:9px;overflow:hidden;font-size:16px;line-height:1">Oben</div>'],
    ["truncate", '<button type="button" style="width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Sehr lange Beschriftung</button>'],
    ["clamp", '<h4 style="width:120px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden;margin:0">Eine Überschrift über mehrere Zeilen hinweg</h4>'],
    ["word-break", '<div style="width:48px;overflow-wrap:anywhere;hyphens:manual">Subdominante</div>'],
    ["lone-symbol", '<div style="width:200px">Kapitel öffnen<br>→</div>'],
    ["punct-start", '<div style="width:200px">Prêt<br>? Allons-y</div>'],
    ["ok-da-quote", '<div lang="da" style="width:200px">Vælg<br>»Lyt kun«</div>'],
    ["punct-start~da", '<div lang="da" style="width:200px">»Lyt kun<br>« og spil</div>'],
    ["punct-start~fr", '<div lang="fr" style="width:200px">« Écouter<br>» et jouer</div>'],
    ["spill", '<button type="button" style="width:46px;white-space:nowrap;overflow:visible;background:#ddd;border:0;padding:0">Désactivée</button>'],
    ["covered", '<div style="position:relative;height:24px"><span>Darunter liegender Text</span><span style="position:absolute;left:0;top:0;width:60px;height:24px;background:#c33"></span></div>'],
    ["placeholder", '<div>Hallo {name}, du hast undefined Punkte</div>'],
    ["row-wrap", '<div style="display:flex;width:160px;gap:4px"><button type="button" style="flex:1">Kurz</button><button type="button" style="flex:1">Sehr lange Segment-Beschriftung</button></div>'],
    ["unit-split", '<div style="width:200px">Tempo 120<br>BPM</div>'],
    ["ok-swipe", '<div style="display:flex;overflow-x:auto;overflow-y:hidden;width:120px;gap:4px;white-space:nowrap"><button type="button">Erster Chip</button><button type="button">Zweiter Chip</button><button type="button">Dritter Chip</button></div>'],
    ["ok-collapsed", '<div style="max-height:0;overflow:hidden"><p>Eingeklappter Inhalt</p></div>'],
    ["ok-hidden", '<span class="visually-hidden">Nur für Screenreader</span><span style="visibility:hidden">Unsichtbar</span><span style="opacity:0">Durchsichtig</span>'],
    ["ok-hyphen", '<div style="width:70px">Dur-Akkord Moll-Akkord</div>'],
    // Knappe, aber ausreichende Zeilenhöhe: Bei Andika passen Ä-Punkte & Unterlängen ab line-height 1.25
    // (bei 1.05 ragen sie gut 2 px hinaus und werden tatsächlich angeschnitten – das wäre ein echter Befund)
    ["ok-tall-glyphs", '<div style="overflow:hidden;line-height:1.25;font-size:18px">Ägypten gibt Qualität</div>'],
    ["ok-url", '<div style="width:90px;overflow-wrap:anywhere">https://jbkstr.github.io/lauscher/</div>'],
    ["ok-ellipsis-fits", '<button type="button" style="width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Passt</button>'],
    // Chrome bricht nach einem inline-block vor „)“ um – echte Fehlerquelle bei Akkord-Pillen in Klammern
    ["punct-start~pill", '<div style="width:150px">Ketten wie (<span style="display:inline-block;padding:0 4px;background:#eee">ii – V – I</span>) wandern weiter</div>'],
    ["ok-inline-object", '<div style="width:220px">Ketten wie (<span style="display:inline-block;padding:0 4px;background:#eee">ii – V – I</span>) wandern weiter</div>'],
    ["ok-wrap-text", '<p style="width:120px">Ein normaler Absatz mit mehreren Wörtern umbricht ganz normal.</p>'],
    // Zugeklappter Inhalt behält in Chromium seine Maße, obwohl ihn niemand sieht
    ["ok-details-closed", '<details><summary>Antwort zeigen</summary><div style="height:9px;overflow:hidden;font-size:16px;line-height:1">Oben</div></details>'],
    ["clip-y~details-open", '<details open><summary>Antwort zeigen</summary><div style="height:9px;overflow:hidden;font-size:16px;line-height:1">Oben</div></details>'],
    ["clip-y~summary", '<details><summary style="height:9px;overflow:hidden;font-size:16px;line-height:1">Oben</summary><p>Zugeklappter Text</p></details>'],
    // Türkisch stellt das Prozentzeichen vor die Zahl – „%80“ am Zeilenanfang ist korrekt
    ["ok-prefix-percent", '<div style="width:200px">Sınav<br>%80 ile geçilir</div>']
  ];

  function injectSelfTestFixture(d) {
    d.getElementById("textSmokeFixture")?.remove();
    const host = d.createElement("section");
    host.id = "textSmokeFixture";
    host.style.cssText = "position:fixed;inset:0;z-index:99999;overflow:auto;background:#fff;color:#111;padding:12px;font-size:15px";
    host.innerHTML = SELF_TEST_CASES.map(([name, html]) => `<div id="tsf-${name.replace("~", "--")}" style="margin:0 0 14px">${html}</div>`).join("");
    d.body.append(host);
  }

  async function runLauscherTextSmokeSelfTest() {
    const report = await runLauscherTextSmoke({ groups: ["selftest"], langs: ["de"], viewports: [[360, 640]], includeInfo: true });
    const types = (name) => report.raw.filter((f) => f.path.startsWith(`#tsf-${name.replace("~", "--")} `) || f.path === `#tsf-${name.replace("~", "--")}`).map((f) => f.type);
    const missing = [];
    const unexpected = [];
    SELF_TEST_CASES.forEach(([name]) => {
      const got = types(name);
      if (name.startsWith("ok-")) {
        if (got.length) unexpected.push(`${name}: ${got.join(", ")}`);
      } else if (!got.includes(name.split("~")[0])) {
        missing.push(`${name} (gefunden: ${got.join(", ") || "nichts"})`);
      }
    });
    const result = { ok: !missing.length && !unexpected.length, missing, unexpected };
    report.selfTest = result;
    console.log("[Lauscher-Text-Smoke] Selbsttest " + (result.ok ? "bestanden" : "FEHLGESCHLAGEN"), result);
    return result;
  }

  // ---------------------------------------------------------------- Ablauf
  async function runLauscherTextSmoke(userOpts = {}) {
    const opts = { ...DEFAULT_OPTS, ...userOpts };
    if (typeof opts.viewports === "string") opts.viewports = VIEWPORT_PRESETS[opts.viewports] || VIEWPORT_PRESETS.phone;
    const report = window.__lauscherTextSmoke = {
      status: "running", done: 0, total: 0, current: "", raw: [], findings: [], errors: [], summary: "", startedAt: Date.now()
    };
    const storageSnap = snapshotStorage();
    const frame = document.createElement("iframe");
    frame.title = "Lauscher-Text-Smoke-Test";
    frame.style.cssText = "position:fixed;top:0;left:0;z-index:2147483647;border:0;box-sizing:content-box;outline:2px solid #36c;background:#fff;";
    const textsByScreen = {};
    try {
      let w = null;
      let screens = null;
      let langs = null;
      for (const [vw, vh] of opts.viewports) {
        frame.style.width = `${vw}px`;
        frame.style.height = `${vh}px`;
        if (!w) {
          frame.src = "index.html?textsmoke=1";
          document.body.append(frame);
          await sleep(50);
          w = frame.contentWindow;
          if (!(await waitForApp(w))) throw new Error("App im iframe nicht geladen");
          hookErrors(w, report.errors);
          if (!opts.probe) freezeMotion(w.document);
          dismissOverlays(w);
          const B = w.__lauscherTextSmokeBridge;
          langs = opts.langs === "all" ? B.languages : opts.langs;
          // Basis-Wissenspaket (DE) vor buildScreens sicherstellen, damit alle Artikel- und Referenz-Ansichten gefunden werden
          if (!B.knowledgeLoaded("de")) {
            w.requestKnowledgeLanguage?.("de");
            const kt0 = Date.now();
            while (Date.now() - kt0 < 8000 && !B.knowledgeLoaded("de")) await sleep(60);
          }
          // Die Kacheln des Wissens-Hubs entstehen erst mit dem nachgeladenen Modul
          await w.ensureLazyModuleLoaded?.("knowledge-ui");
          // Ohne diese Skripte stünde auf den Anleitungen beim Messen noch die vorige Ansicht
          await w.ensureLazyModulesLoaded?.(["guide-figures-harmony", "guide-figures-chords", "guide-figures-scales", "guide-figures-rhythm", "guide-figures-warmup", "guide-figures-tablature", "guide-figures-tab-exercises", "guide-figures-notation", "guide-figures-production"]);
          screens = buildScreens(w, opts);
          report.plan = { langs, groups: [...new Set(screens.map((s) => s.group))], viewports: opts.viewports.map((v) => v.join("×")), screens: screens.map((s) => s.id) };
          report.total = opts.viewports.length * langs.length * screens.length;
        }
        await sleep(300);
        for (const lang of langs) {
          await switchLanguage(w, lang);
          for (const screen of screens) {
            const viewport = `${vw}×${vh}`;
            report.current = `${viewport} ${lang} ${screen.id}`;
            const errBefore = report.errors.length;
            const meta = { lang, viewport, screen: screen.id };
            const record = (screenId, res) => {
              res.findings.forEach((f) => report.raw.push({ ...f, lang, viewport, screen: screenId }));
              const sk = `${viewport}|${screenId}`;
              (textsByScreen[sk] = textsByScreen[sk] || {})[lang] = res.texts;
            };
            try {
              dismissOverlays(w);
              closeEverything(w);
              if (screen.exercise) {
                await runExerciseScreen(w, screen, meta, opts, record);
              } else {
                const roots = await screen.open();
                // Lizenztexte und Musterantwort aufgeklappt messen, sonst bliebe ihr Text ungeprüft
                if (["legal", "paths"].includes(screen.group)) {
                  roots.forEach((r) => r.querySelectorAll("details").forEach((det) => { det.open = true; }));
                }
                await sleep(opts.settleMs);
                try { await w.document.fonts.ready; } catch (e) { /* egal */ }
                if (!roots.length || !roots.some((r) => isVisible(makeCtx(w), r))) {
                  report.raw.push({ type: "screen", severity: "error", path: screen.id, text: "", detail: "Wurzel unsichtbar", lang, viewport, screen: screen.id });
                } else {
                  record(screen.id, await measureStable(w, roots, meta, opts));
                }
              }
            } catch (e) {
              report.raw.push({ type: "screen", severity: "error", path: screen.id, text: "", detail: `Ausnahme: ${e.message}`, lang, viewport, screen: screen.id });
            }
            report.errors.slice(errBefore).filter((m) => !BENIGN_ERROR_RE.test(m)).forEach((m) => {
              report.raw.push({ type: "js-error", severity: "error", path: m.slice(0, 120), text: "", detail: m, lang, viewport, screen: screen.id });
            });
            try { screen.cleanup?.(); } catch (e) { /* egal */ }
            closeEverything(w);
            w.document.getElementById("textSmokeFixture")?.remove();
            report.done++;
          }
        }
      }
      englishFallbacks(textsByScreen, report);
      report.status = "done";
    } catch (e) {
      report.status = "error";
      report.fatal = e.message;
    } finally {
      try { closeEverything(frame.contentWindow); } catch (e) { /* egal */ }
      if (!opts.keepFrame) frame.remove();
      restoreStorage(storageSnap);
      report.findings = aggregate(report.raw, opts.includeInfo);
      const count = (sev) => report.findings.filter((f) => f.severity === sev).length;
      const mins = Math.round((Date.now() - report.startedAt) / 6000) / 10;
      report.summary = `${report.status}: ${report.done}/${report.total} Ansichten in ${mins} min, ` +
        `${count("error")} Fehler, ${count("warn")} Warnungen` +
        (opts.includeInfo ? `, ${count("info")} Hinweise` : "") +
        (report.fatal ? `, Abbruch: ${report.fatal}` : "");
      console.log("[Lauscher-Text-Smoke] " + report.summary);
      if (report.findings.length) {
        console.table(report.findings.map(({ severity, label, path, langs, viewports, screens, text, detail }) =>
          ({ severity, label, path, langs, viewports, screens, text, detail })));
      }
    }
    return report;
  }

  window.runLauscherTextSmoke = runLauscherTextSmoke;
  window.runLauscherTextSmokeSelfTest = runLauscherTextSmokeSelfTest;
  // Zum Nachmessen einzelner Stellen im iframe (keepFrame: true): __lauscherTextSmokeDebug.measure(iframeWindow, [wurzel])
  window.__lauscherTextSmokeDebug = {
    measure: (w, roots, lang = "de") => measureScreen(w, roots, { lang, viewport: "debug", screen: "debug" }, { ...DEFAULT_OPTS }),
    blocks: (w, roots) => collectBlocks(makeCtx(w), roots),
    helpers: { makeCtx, isVisible, visibleClip, elementPath } // für a11y-smoke.js
  };
  window.TEXT_SMOKE_ALLOWLIST = TEXT_SMOKE_ALLOWLIST;
})();
