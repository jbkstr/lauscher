/**
 * Lauscher • Routing, History, Capacitor-Bridge, Über/Rechtliches & Startseiten-Zitate
 */

"use strict";

function stopWaveAnimation() {
  if (state.waveAnimFrame) {
    cancelAnimationFrame(state.waveAnimFrame);
    state.waveAnimFrame = null;
  }
  state.waveResizeObserver?.disconnect();
  state.waveResizeObserver = null;
  state.waveResume = null;
}

const appHistoryState = {
  idx: 0,
  isApplying: false
};

function canUseHistory() {
  return typeof window !== "undefined"
    && window.history
    && typeof window.history.pushState === "function"
    && typeof window.history.replaceState === "function";
}

function getOpenModalName() {
  const mixer = document.getElementById("mixerBackdrop");
  if (mixer && !mixer.classList.contains("modal-hidden")) return "mixer";
  const settings = document.getElementById("settingsBackdrop");
  if (settings && !settings.classList.contains("modal-hidden")) return "settings";
  const about = document.getElementById("aboutBackdrop");
  if (about && !about.classList.contains("modal-hidden")) return "about";
  const breakModal = document.getElementById("breakReminderBackdrop");
  if (breakModal && !breakModal.classList.contains("modal-hidden")) return "break";
  const pathDayEnd = document.getElementById("pathDayEndBackdrop");
  if (pathDayEnd && !pathDayEnd.classList.contains("modal-hidden")) return "pathDayEnd";
  const pathMarks = document.getElementById("pathMarksBackdrop");
  if (pathMarks && !pathMarks.classList.contains("modal-hidden")) return "pathMarks";
  const listeningAid = document.getElementById("listeningAidBackdrop");
  if (listeningAid && !listeningAid.classList.contains("modal-hidden")) return "listeningAid";
  const majorMinorBreak = document.getElementById("majorMinorBreakBackdrop");
  if (majorMinorBreak && !majorMinorBreak.classList.contains("modal-hidden")) return "majorMinorBreak";
  const innerHearing = document.getElementById("innerHearingBackdrop");
  if (innerHearing && !innerHearing.classList.contains("modal-hidden")) return "innerHearing";
  const themeUnlock = document.getElementById("themeUnlockBackdrop");
  if (themeUnlock && !themeUnlock.classList.contains("modal-hidden")) return "themeUnlock";
  const hwShare = document.getElementById("homeworkShareBackdrop");
  if (hwShare && !hwShare.classList.contains("modal-hidden")) return "homeworkShare";
  const hwStart = document.getElementById("homeworkStartBackdrop");
  if (hwStart && !hwStart.classList.contains("modal-hidden")) return "homeworkStart";
  const lessonCard = document.getElementById("lessonCardBackdrop");
  if (lessonCard && !lessonCard.classList.contains("modal-hidden")) return "lessonCard";
  const settingsReceive = document.getElementById("settingsReceiveBackdrop");
  if (settingsReceive && !settingsReceive.classList.contains("modal-hidden")) return "settingsReceive";
  const explorerPin = document.getElementById("explorerPinBackdrop");
  if (explorerPin && !explorerPin.classList.contains("modal-hidden")) return "explorerPin";
  const dailyRound = document.getElementById("dailyRoundBackdrop");
  if (dailyRound && !dailyRound.classList.contains("modal-hidden")) return "dailyRound";
  const hearingComparison = document.getElementById("hearingComparisonBackdrop");
  if (hearingComparison && !hearingComparison.classList.contains("modal-hidden")) return "hearingComparison";
  const whySound = document.getElementById("whySoundBackdrop");
  if (whySound && !whySound.classList.contains("modal-hidden")) return "whySound";
  const profileImport = document.getElementById("profileImportBackdrop");
  if (profileImport && !profileImport.classList.contains("modal-hidden")) return "profileImport";
  const appInstall = document.getElementById("appInstallBackdrop");
  if (appInstall && !appInstall.classList.contains("modal-hidden")) return "appInstall";
  const accountSheet = document.getElementById("accountSheetBackdrop");
  if (accountSheet && !accountSheet.classList.contains("modal-hidden")) return "accountSheet";
  return null;
}

function isRunningInNativeApp() {
  if (typeof window !== "undefined" && window.Capacitor) {
    if (typeof window.Capacitor.isNativePlatform === "function") {
      return Boolean(window.Capacitor.isNativePlatform());
    }
    if (window.Capacitor.isNative) return true;
  }
  return Boolean(typeof getCapacitorNativePlugin === "function" && getCapacitorNativePlugin("App"));
}

function renderAboutModalContent() {
  // Kopf zeigt das App-Icon (Squircle, reines CSS) – nichts zu rendern
  document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
  document.getElementById("aboutContactFallback")?.classList.add("hidden");
  document.querySelector('[data-about-action="rate"]')?.classList.toggle("hidden", !ABOUT_RATE_ENABLED);
  document.querySelector('[data-about-action="donate"]')?.classList.toggle("hidden", !ABOUT_SUPPORT_ENABLED);
  const isNative = isRunningInNativeApp();
  document.querySelector('[data-about-action="web-version"]')?.classList.toggle("hidden", !isNative);
  const discover = document.getElementById("aboutDiscover");
  if (discover) {
    const base = isNative || window.location?.protocol === "file:" ? LAUSCHER_WEB_URL : "./";
    discover.href = base + "entdecken?lang=" + (getAppLanguage() === "de" ? "de" : "en");
  }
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

function isAboutSubPaneOpen() {
  return isAboutLegalOpen() || isAboutHelpOpen() || isAboutWhatsNewOpen();
}

function showAboutMainPane() {
  document.getElementById("aboutLegalPane")?.classList.add("hidden");
  document.getElementById("aboutHelpPane")?.classList.add("hidden");
  document.getElementById("aboutWhatsNewPane")?.classList.add("hidden");
  document.querySelector("#aboutBackdrop .about-modal-body")?.classList.remove("is-legal-open", "is-help-open", "is-whats-new-open");
}

function openAboutHelp() {
  document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
  document.getElementById("aboutContactFallback")?.classList.add("hidden");
  document.getElementById("aboutLegalPane")?.classList.add("hidden");
  document.getElementById("aboutWhatsNewPane")?.classList.add("hidden");
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  body?.classList.remove("is-legal-open", "is-whats-new-open");
  body?.classList.add("is-help-open");
  document.getElementById("aboutHelpPane")?.classList.remove("hidden");
  if (body) body.scrollTop = 0;
  try { document.getElementById("aboutHelpBackBtn")?.focus({ preventScroll: true }); } catch (_) {}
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

function closeAboutSubPane() {
  if (isAboutHelpOpen()) {
    closeAboutHelp();
    return true;
  }
  if (isAboutWhatsNewOpen()) {
    closeAboutWhatsNew();
    return true;
  }
  if (isAboutLegalOpen()) {
    closeAboutLegal();
    return true;
  }
  return false;
}

// ---------- Generisches Lazy-Loading für nachladbare App-Module ----------
// Platzhalter in index.html: script[type="text/plain"][data-lazy-module="KEY"][data-lazy-src="PFAD"]
// Im Mobile-Bundle (lauscher-mobile.html) sind alle Skripte inline eingebettet – check() liefert dann sofort true.

const LAZY_MODULE_SPECS = {
  legal: {
    check: () => typeof getLegalDocument === "function"
  },
  "whats-new": {
    check: () => typeof getWhatsNewData === "function"
  },
  "welcome-blocks": {
    check: () => typeof playWelcomeBlock === "function"
  },
  "inner-hearing": {
    check: () => typeof openInnerHearing === "function",
    init: () => initInnerHearing()
  },
  "interval-lesson": {
    check: () => typeof isIntervalLessonExercise === "function"
  },
  "tutorial-recipes": {
    deps: ["interval-lesson"],
    check: () => typeof TUTORIAL_RECIPES !== "undefined"
  },
  warmup: {
    check: () => typeof renderWarmupView === "function",
    init: () => { if (typeof initWarmupEventListeners === "function") initWarmupEventListeners(); }
  },
  metronome: {
    check: () => typeof renderMetronomeView === "function",
    init: () => { if (typeof initMetronomeEventListeners === "function") initMetronomeEventListeners(); }
  },
  tuner: {
    check: () => typeof renderTunerPreviewView === "function"
  },
  freeplay: {
    check: () => typeof renderFreeplayView === "function",
    init: () => { if (typeof initFreeplayEventListeners === "function") initFreeplayEventListeners(); }
  },
  "piano-guide": {
    deps: ["freeplay"],
    check: () => typeof renderPianoGuideView === "function"
  },
  nashville: {
    check: () => typeof renderNashvilleView === "function"
  },
  capo: {
    deps: ["nashville"],
    check: () => typeof renderCapoView === "function"
  },
  transpose: {
    deps: ["nashville"],
    check: () => typeof renderTransposeView === "function"
  },
  drone: {
    deps: ["freeplay"],
    check: () => typeof renderDroneView === "function",
    init: () => { if (typeof initDroneEventListeners === "function") initDroneEventListeners(); }
  },
  "rhythm-wheel": {
    check: () => typeof mountRhythmWheel === "function"
  },
  "knowledge-ui": {
    check: () => typeof renderKnowledgeHub === "function"
  },
  "custom-theme-editor": {
    check: () => typeof renderCustomThemeSection === "function",
    init: () => { if (typeof initCustomThemeEditorEventListeners === "function") initCustomThemeEditorEventListeners(); }
  },
  "exam-review": {
    check: () => typeof renderExamResultView === "function",
    init: () => { if (typeof initExamReviewEventListeners === "function") initExamReviewEventListeners(); }
  }
};

const VIEW_LAZY_MODULE_MAP = {
  warmup: "warmup",
  metronome: "metronome",
  tuner: "tuner",
  freeplay: "freeplay",
  fretboard: "freeplay",
  "piano-guide": "piano-guide",
  nashville: "nashville",
  capo: "capo",
  transpose: "transpose",
  drone: "drone",
  knowledge: "knowledge-ui",
  circle: "knowledge-ui",
  "exam-result": "exam-review"
};

let _lazyViewLoadGen = 0;

const _lazyModuleLoads = new Map();
const _lazyModuleInited = new Set();

function isLazyModuleLoaded(key) {
  const spec = LAZY_MODULE_SPECS[key];
  if (!spec) return false;
  if (Array.isArray(spec.deps) && spec.deps.some((dep) => !isLazyModuleLoaded(dep))) return false;
  return Boolean(spec.check());
}

function runLazyModuleInitOnce(key) {
  const spec = LAZY_MODULE_SPECS[key];
  if (spec && Array.isArray(spec.deps)) {
    spec.deps.forEach((dep) => runLazyModuleInitOnce(dep));
  }
  if (_lazyModuleInited.has(key)) return;
  _lazyModuleInited.add(key);
  if (spec && typeof spec.init === "function") {
    try {
      spec.init();
    } catch (err) {
      console.warn(`Lazy-Modul-Init (${key}):`, err);
    }
  }
}

function openTunerView(returnView = "tools") {
  state.tunerReturnView = returnView;
  switchView("tuner");
}

function openMetronomeView(returnView = "tools") {
  state.metronomeReturnView = returnView;
  if (typeof prepareMetronomeViewOpen === "function") prepareMetronomeViewOpen();
  switchView("metronome");
}

function openFreeplayView(returnView = "tools") {
  state.freeplayReturnView = returnView;
  switchView("freeplay");
  if (typeof syncMidiStatusChips === "function") syncMidiStatusChips();
}

function openPianoGuideView(returnView = "tools") {
  state.pianoGuideReturnView = returnView;
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    try { audioEngine.prefetchStem("piano"); } catch (_) {}
  }
  switchView("piano-guide");
}

function openDroneView(returnView = "tools") {
  state.droneReturnView = returnView;
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    try { audioEngine.prefetchStem("piano"); } catch (_) {}
  }
  switchView("drone");
}

function openCapoView(returnView = "tools") {
  if (typeof closeCapoDropdowns === "function") closeCapoDropdowns();
  state.capoReturnView = returnView;
  switchView("capo");
}

function openTransposeView(returnView = "tools") {
  state.transposeReturnView = returnView;
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    try { audioEngine.prefetchStem("brass"); } catch (_) {}
  }
  switchView("transpose");
}

function openNashvilleView(returnView = "tools") {
  state.nashvilleReturnView = returnView;
  switchView("nashville");
}

function openWarmupView(presetId = "full-5min", options = {}) {
  if (typeof clearWarmupTimers === "function") clearWarmupTimers();
  stopPlayback();
  const validPreset = typeof WARMUP_PRESETS !== "undefined"
    ? (WARMUP_PRESETS.some(p => p.id === presetId) ? presetId : "full-5min")
    : (presetId || "full-5min");
  state.warmupReturnView = options.returnView || "category";
  state.warmup.presetId = validPreset;
  state.warmup.status = "idle";
  state.warmup.stepIndex = 0;
  state.warmup.keyOffsetIndex = 0;
  state.warmup.transposeShift = 0;
  if (typeof resetWarmupCues === "function") resetWarmupCues(state.warmup);
  switchView("warmup");
}

const KNOWLEDGE_TAB_ORDER = ["theory", "articles", "instruments"];

function setKnowledgeTab(tabKey) {
  const prevTab = state.activeKnowledgeTab;
  const nextTab = KNOWLEDGE_TAB_ORDER.includes(tabKey) ? tabKey : "theory";
  state.activeKnowledgeTab = nextTab;

  const tabEls = {
    theory: document.getElementById("knowledgeTabTheory"),
    articles: document.getElementById("knowledgeTabArticles"),
    instruments: document.getElementById("knowledgeTabInstruments")
  };
  Object.entries(tabEls).forEach(([k, el]) => {
    el?.classList.toggle("hidden", k !== nextTab);
    clearTabEnterAnimation(el);
  });

  if (prevTab !== nextTab && state.currentView === "knowledge") {
    const prevIdx = KNOWLEDGE_TAB_ORDER.indexOf(prevTab);
    const nextIdx = KNOWLEDGE_TAB_ORDER.indexOf(nextTab);
    triggerTabEnterAnimation(tabEls[nextTab], nextIdx >= prevIdx ? "next" : "prev");
  }

  document.querySelectorAll("[data-ktab]").forEach(btn => {
    const active = btn.dataset.ktab === nextTab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  if (state.currentView === "knowledge") {
    state.updateHeaderSubtext();
    if (!appHistoryState.isApplying) replaceAppHistory(null);
  }
}

function openCircleOfFifthsView(returnView = "tools") {
  state.circleReturnView = returnView;
  switchView("circle");
}

function openKnowledgeRef(refKey, options = {}) {
  if (typeof openKnowledgeRefImpl === "function") {
    openKnowledgeRefImpl(refKey, options);
    return;
  }
  const gen = options.refreshOnly ? _lazyViewLoadGen : ++_lazyViewLoadGen;
  ensureLazyModuleLoaded("knowledge-ui").then((ok) => {
    if (!ok || typeof openKnowledgeRefImpl !== "function") return;
    if (!options.refreshOnly && _lazyViewLoadGen !== gen) return;
    openKnowledgeRefImpl(refKey, options);
  });
}

function openKnowledgeArticle(articleId, options = {}) {
  if (typeof openKnowledgeArticleImpl === "function") {
    openKnowledgeArticleImpl(articleId, options);
    return;
  }
  const gen = options.refreshOnly ? _lazyViewLoadGen : ++_lazyViewLoadGen;
  ensureLazyModuleLoaded("knowledge-ui").then((ok) => {
    if (!ok || typeof openKnowledgeArticleImpl !== "function") return;
    if (!options.refreshOnly && _lazyViewLoadGen !== gen) return;
    openKnowledgeArticleImpl(articleId, options);
  });
}

function openExamResultView(examId, options = {}) {
  const historyList = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  const entry = options.entryObj || historyList.find(e => e.id === examId) || historyList[0] || null;
  if (!entry) return;

  state.activeExamResultId = entry.id;
  state.activeExamResultObj = entry;
  state.examSetupCategory = entry.categoryKey;
  state.examResultReturnView = options.returnView || state.examResultReturnView || "exam-setup";
  state.examResultReviewFilter = "all";
  state.activeExamIsNewBest = Boolean(options.isNewBest);
  state.activeExamRefreshPassed = Boolean(options.refreshPassed);

  if (typeof renderExamResultView === "function") {
    runLazyModuleInitOnce("exam-review");
    renderExamResultView();
  }
  switchView("exam-result", {
    skipHistoryPush: Boolean(options.fromHistory),
    fromHistory: Boolean(options.fromHistory),
    examCompletedTransition: true
  });
  document.getElementById("examResultTitle")?.focus?.({ preventScroll: true });
}

// Erst nach dem Laden sind alle Knöpfe verdrahtet. Der erneute Versuch bleibt
// in derselben Ansicht und erzeugt keinen weiteren Eintrag im Verlauf.
function clearLazyViewStatus(view) {
  if (!view?.classList.contains("lazy-view-pending")) return;
  view.classList.remove("lazy-view-pending");
  view.querySelector(".lazy-view-status")?.remove();
}

function loadViewModule(view, targetView, key, generation) {
  const status = document.createElement("div");
  status.className = "lazy-view-status";
  status.setAttribute("role", "status");
  view.classList.add("lazy-view-pending");
  view.appendChild(status);
  const dock = targetView === "warmup" ? document.getElementById("warmupDockBar") : null;
  dock?.classList.add("hidden");

  async function load() {
    status.textContent = tr("Ansicht wird geladen…", "Loading view…");
    const ok = await ensureLazyModuleLoaded(key);
    if (_lazyViewLoadGen !== generation || state.currentView !== targetView) return;
    if (!ok) {
      status.textContent = tr("Die Ansicht konnte nicht geladen werden.", "This view could not be loaded.");
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn-primary-action";
      retry.textContent = tr("Erneut versuchen", "Try again");
      retry.addEventListener("click", () => {
        focusViewStart(view, { showRing: retry.matches(":focus-visible") });
        load();
      }, { once: true });
      status.appendChild(retry);
      return;
    }
    clearLazyViewStatus(view);
    dock?.classList.remove("hidden");
    state.updateHeaderSubtext();
    renderLazyViewAfterLoad(targetView);
  }
  return load();
}

function renderLazyViewAfterLoad(targetView) {
  if (targetView === "knowledge") {
    if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded() && typeof requestKnowledgeLanguage === "function") {
      requestKnowledgeLanguage(state.settings.language);
    } else if (typeof renderKnowledgeHub === "function") {
      renderKnowledgeHub();
    }
  } else if (targetView === "circle" && typeof renderCircleOfFifthsView === "function") {
    renderCircleOfFifthsView();
  } else if (targetView === "exam-result" && typeof renderExamResultView === "function") {
    renderExamResultView();
    document.getElementById("examResultTitle")?.focus?.({ preventScroll: true });
  } else if (targetView === "warmup" && typeof renderWarmupView === "function") {
    if (typeof WARMUP_PRESETS !== "undefined" && !WARMUP_PRESETS.some(p => p.id === state.warmup?.presetId)) {
      state.warmup.presetId = "full-5min";
    }
    if (typeof resetWarmupCues === "function") resetWarmupCues(state.warmup);
    renderWarmupView();
  } else if (targetView === "metronome" && typeof renderMetronomeView === "function") {
    if (typeof prepareMetronomeViewOpen === "function") prepareMetronomeViewOpen();
    renderMetronomeView();
  } else if (targetView === "tuner" && typeof renderTunerPreviewView === "function") {
    renderTunerPreviewView();
  } else if (targetView === "freeplay" && typeof renderFreeplayView === "function") {
    renderFreeplayView();
  } else if (targetView === "fretboard" && typeof renderFretboardView === "function") {
    renderFretboardView();
  } else if (targetView === "capo" && typeof renderCapoView === "function") {
    renderCapoView();
  } else if (targetView === "drone" && typeof renderDroneView === "function") {
    renderDroneView();
  } else if (targetView === "transpose" && typeof renderTransposeView === "function") {
    renderTransposeView();
  } else if (targetView === "piano-guide" && typeof renderPianoGuideView === "function") {
    renderPianoGuideView();
  } else if (targetView === "nashville" && typeof renderNashvilleView === "function") {
    renderNashvilleView();
  }
}

function ensureLazyModuleLoaded(key) {
  const spec = LAZY_MODULE_SPECS[key];
  if (!spec) return Promise.resolve(false);
  if (spec.check()) {
    runLazyModuleInitOnce(key);
    return Promise.resolve(true);
  }
  const existing = _lazyModuleLoads.get(key);
  if (existing) return existing;

  const promise = (async () => {
    if (Array.isArray(spec.deps) && spec.deps.length) {
      const depsOk = await ensureLazyModulesLoaded(spec.deps);
      if (!depsOk) return false;
      if (spec.check()) {
        runLazyModuleInitOnce(key);
        return true;
      }
    }

    const placeholder = typeof document !== "undefined"
      ? document.querySelector(`script[data-lazy-module="${key}"][data-lazy-src]`)
      : null;
    const src = placeholder?.getAttribute("data-lazy-src");
    if (!src) return false;

    const loaded = await new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => {
        const ok = Boolean(spec.check());
        if (!ok) script.remove?.();
        resolve(ok);
      };
      script.onerror = () => {
        script.remove?.();
        resolve(false);
      };
      document.head.appendChild(script);
    });

    if (loaded) {
      runLazyModuleInitOnce(key);
    }
    return loaded;
  })().finally(() => {
    _lazyModuleLoads.delete(key);
  });

  _lazyModuleLoads.set(key, promise);
  return promise;
}

async function ensureLazyModulesLoaded(keys) {
  if (!Array.isArray(keys) || !keys.length) return true;
  for (const key of keys) {
    const ok = await ensureLazyModuleLoaded(key);
    if (!ok) return false;
  }
  return true;
}

function prefetchLazyModuleOnIdle(key) {
  if (!LAZY_MODULE_SPECS[key] || isLazyModuleLoaded(key)) return;
  if (typeof navigator !== "undefined" && navigator.connection?.saveData) return;
  const run = () => { ensureLazyModuleLoaded(key).catch(() => {}); };
  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(run, { timeout: 4000 });
  } else {
    setTimeout(run, 1500);
  }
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
          document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
          document.getElementById("aboutContactFallback")?.classList.add("hidden");
          document.getElementById("aboutLegalPane")?.classList.add("hidden");
          document.getElementById("aboutHelpPane")?.classList.add("hidden");
          const body = document.querySelector("#aboutBackdrop .about-modal-body");
          body?.classList.remove("is-legal-open", "is-help-open");
          body?.classList.add("is-whats-new-open");
          document.getElementById("aboutWhatsNewPane")?.classList.remove("hidden");
          if (body) body.scrollTop = 0;
          try { document.getElementById("aboutWhatsNewBackBtn")?.focus({ preventScroll: true }); } catch (_) {}
        }
      }
    });
    return;
  }
  renderAboutWhatsNewList();
  document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
  document.getElementById("aboutContactFallback")?.classList.add("hidden");
  document.getElementById("aboutLegalPane")?.classList.add("hidden");
  document.getElementById("aboutHelpPane")?.classList.add("hidden");
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  body?.classList.remove("is-legal-open", "is-help-open");
  body?.classList.add("is-whats-new-open");
  document.getElementById("aboutWhatsNewPane")?.classList.remove("hidden");
  if (body) body.scrollTop = 0;
  try { document.getElementById("aboutWhatsNewBackBtn")?.focus({ preventScroll: true }); } catch (_) {}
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

  document.getElementById("aboutPlaceholderNotice")?.classList.add("hidden");
  document.getElementById("aboutContactFallback")?.classList.add("hidden");
  document.getElementById("aboutHelpPane")?.classList.add("hidden");
  document.getElementById("aboutWhatsNewPane")?.classList.add("hidden");
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  body?.classList.remove("is-help-open", "is-whats-new-open");
  body?.classList.add("is-legal-open");
  document.getElementById("aboutLegalPane")?.classList.remove("hidden");
  if (body) body.scrollTop = 0;
}

function closeAboutLegal() {
  if (!isAboutLegalOpen()) return;
  showAboutMainPane();
  const body = document.querySelector("#aboutBackdrop .about-modal-body");
  if (body) body.scrollTop = 0;
}

// ---------- Über-Fenster: Aktionen ----------
// Eigenes Postfach bei Proton Mail, getrennt von der privaten Adresse (Anbieter steht in der Datenschutzerklärung).
const LAUSCHER_CONTACT_EMAIL = "lauscher-app@proton.me";
// „App bewerten“ erst einblenden, wenn Lauscher in den App-Stores ist (dann Store-Link in handleAboutAction ergänzen).
const ABOUT_RATE_ENABLED = false;
// Freiwillige Unterstützung (Ko-fi). Bei späterer Store-Einreichung prüfen, ob externe Links zulässig sind.
// Vorerst ausgeblendet; zum Reaktivieren auf true setzen (dann auch „about.linksHeading“ wieder um „Unterstützung“ ergänzen
// und Ko-fi in legal.js wieder beschreiben: Datenschutz und Nutzungsbedingungen, DE + EN).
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
  return `mailto:${LAUSCHER_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openContactMail() {
  const url = buildContactMailUrl();
  // Android-App: Capacitor leitet mailto: als Intent an das Mail-Programm weiter; Browser öffnen den Standard-Mailer.
  const a = document.createElement("a");
  a.href = url;
  a.rel = "noopener";
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
  showContactFallback();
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
// Die Webversion läuft auf jedem Gerät sofort, ohne App-Store und Installation.
const LAUSCHER_SHARE_URL = LAUSCHER_WEB_URL;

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
      await sharePlugin.share({ title, text, url: LAUSCHER_SHARE_URL, dialogTitle: tr("Lauscher teilen", "Share Lauscher", { fr: "Partager Lauscher", es: "Compartir Lauscher", it: "Condividi Lauscher", nl: "Lauscher delen", da: "Del Lauscher", no: "Del Lauscher", pl: "Udostępnij Lauscher", cs: "Sdílet Lauscher", tr: "Lauscher'ı paylaş", uk: "Поділитися Lauscher", ur: "Lauscher شیئر کریں", ar: "مشاركة Lauscher", sv: "Dela Lauscher", el: "Μοιράσου τον Lauscher", fi: "Jaa Lauscher", pt: "Compartilhar o Lauscher", ja: "Lauscherを共有", ko: "Lauscher 공유하기", hu: "A Lauscher megosztása" }) });
      return;
    }
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      await navigator.share({ title, text, url: LAUSCHER_SHARE_URL });
      return;
    }
  } catch (err) {
    if (isShareCancelError(err)) return; // Nutzer hat das Teilen-Menü geschlossen
  }
  // Kein Teilen-Menü (z. B. Desktop-Browser): Link kopieren und anzeigen
  const copied = await copyTextToClipboard(LAUSCHER_SHARE_URL);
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
    value: LAUSCHER_SHARE_URL,
    kind: "link"
  });
  renderAboutShareTargets(text, LAUSCHER_SHARE_URL);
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
  openLauscherSitePage(getAppLanguage() === "de" ? "lehrkraefte" : "teachers");
}

function openWebVersionPage() {
  const a = document.createElement("a");
  a.href = LAUSCHER_WEB_URL;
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
  } else if (legalKind) {
    openAboutLegal(legalKind);
  }
}

function syncMasterVolumeControls() {
  if (typeof state === "undefined" || !state?.master) return;
  const volSlider = document.getElementById("masterVolSlider");
  const volVal = document.getElementById("masterVolVal");
  const muteBtn = document.getElementById("masterMuteToggle");
  const settingsVolSlider = document.getElementById("settingsMasterVolSlider");
  const settingsVolVal = document.getElementById("settingsMasterVolVal");
  const settingsMuteBtn = document.getElementById("settingsMasterMuteToggle");
  const muteText = state.master.muted ? tr("Stumm", "Muted") : tr("An", "On");
  const muteTitle = state.master.muted ? tr("Ton einschalten", "Unmute Audio") : tr("Stummschalten", "Mute Audio");
  const isMuted = Boolean(state.master.muted);
  [
    [volSlider, volVal, muteBtn],
    [settingsVolSlider, settingsVolVal, settingsMuteBtn]
  ].forEach(([sl, val, btn]) => {
    if (sl) sl.value = String(state.master.volume);
    if (typeof renderVolumePercent === "function") renderVolumePercent(sl, val, state.master.volume);
    if (btn) {
      btn.textContent = muteText;
      btn.title = muteTitle;
      btn.classList.toggle("muted", isMuted);
    }
  });
  const mixerRowVal = document.getElementById("settingsMixerRowVal");
  if (mixerRowVal) {
    const activePresetBtn = document.querySelector("#mixerBackdrop [data-preset].active");
    mixerRowVal.textContent = activePresetBtn ? activePresetBtn.textContent.trim() : "";
  }
}

function openMixerModal() {
  const prevModal = getOpenModalName();
  if (prevModal === "mixer") return;
  if (typeof syncMasterVolumeControls === "function") syncMasterVolumeControls();
  setModalVisibility("mixer");
  if (prevModal) {
    replaceAppHistory("mixer");
  } else {
    pushAppHistory("mixer");
  }
}

// subKey (z. B. "midi") öffnet gleich die passende Unter-Ansicht, „Zurück“ führt von dort in die Übersicht
function openSettingsModal(subKey = null) {
  const prevModal = getOpenModalName();
  if (typeof syncMasterVolumeControls === "function") syncMasterVolumeControls();
  if (isLazyModuleLoaded("custom-theme-editor")) {
    runLazyModuleInitOnce("custom-theme-editor");
    if (typeof renderSettingsCustomThemes === "function") renderSettingsCustomThemes();
  } else {
    ensureLazyModuleLoaded("custom-theme-editor").then((ok) => {
      if (ok && typeof renderSettingsCustomThemes === "function") renderSettingsCustomThemes();
    });
  }
  if (prevModal !== "settings") {
    if (typeof closeSettingsSubView === "function") closeSettingsSubView();
    setModalVisibility("settings");
    if (prevModal) {
      replaceAppHistory("settings");
    } else {
      pushAppHistory("settings");
    }
  }
  if (subKey) openSettingsSubView(subKey);
}

// Barrierefreiheit der Modals: Fokus hinein, Hintergrund inert, Fokus beim Schließen zurück
const MODAL_BACKDROP_IDS = {
  mixer: "mixerBackdrop",
  settings: "settingsBackdrop",
  about: "aboutBackdrop",
  break: "breakReminderBackdrop",
  pathDayEnd: "pathDayEndBackdrop",
  pathMarks: "pathMarksBackdrop",
  listeningAid: "listeningAidBackdrop",
  majorMinorBreak: "majorMinorBreakBackdrop",
  innerHearing: "innerHearingBackdrop",
  themeUnlock: "themeUnlockBackdrop",
  homeworkShare: "homeworkShareBackdrop",
  homeworkStart: "homeworkStartBackdrop",
  lessonCard: "lessonCardBackdrop",
  settingsReceive: "settingsReceiveBackdrop",
  explorerPin: "explorerPinBackdrop",
  dailyRound: "dailyRoundBackdrop",
  hearingComparison: "hearingComparisonBackdrop",
  whySound: "whySoundBackdrop",
  profileImport: "profileImportBackdrop",
  appInstall: "appInstallBackdrop",
  accountSheet: "accountSheetBackdrop"
};
let _modalA11yOpenName = null;
let _modalReturnFocusEl = null;

function syncModalAccessibility(modalName) {
  const name = modalName && MODAL_BACKDROP_IDS[modalName] ? modalName : null;
  const prev = _modalA11yOpenName;
  if (name === prev) return;
  _modalA11yOpenName = name;
  // Offener Willkommens-Assistent hält die App ebenfalls inert; ein Modal darüber („Sicherung laden“) macht ihn selbst inert
  const welcomeOpen = typeof isWelcomeOnboardingOpen === "function" && isWelcomeOnboardingOpen();
  const shell = document.querySelector(".app-shell");
  if (shell) shell.inert = Boolean(name) || welcomeOpen;
  const bottomBar = document.getElementById("appBottomBar");
  if (bottomBar) bottomBar.inert = Boolean(name) || welcomeOpen;
  const welcome = document.getElementById("welcomeOnboarding");
  if (welcome) welcome.inert = Boolean(name) && welcomeOpen;
  Object.entries(MODAL_BACKDROP_IDS).forEach(([key, id]) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("aria-hidden", key === name ? "false" : "true");
  });

  if (name) {
    if (!prev) {
      const active = document.activeElement;
      _modalReturnFocusEl = active && active !== document.body && typeof active.focus === "function" ? active : null;
    }
    const dialog = document.getElementById(MODAL_BACKDROP_IDS[name])?.querySelector(".modal-dialog");
    if (dialog) {
      if (!dialog.hasAttribute("tabindex")) dialog.setAttribute("tabindex", "-1");
      try { dialog.focus({ preventScroll: true }); } catch (_) { dialog.focus?.(); }
    }
    return;
  }

  const returnEl = _modalReturnFocusEl;
  _modalReturnFocusEl = null;
  let focusTarget = returnEl;
  if (focusTarget && !focusTarget.isConnected) {
    const hcEntry = focusTarget.dataset?.hcEntry;
    focusTarget = (focusTarget.id && document.getElementById(focusTarget.id))
      || (hcEntry && document.querySelector(`[data-hc-entry="${hcEntry}"]`))
      || null;
  }
  if (focusTarget && focusTarget.isConnected && !focusTarget.closest("[inert], .hidden, .modal-hidden")) {
    try { focusTarget.focus({ preventScroll: true }); } catch (_) {}
  } else if (returnEl && typeof focusViewStart === "function") {
    // Der Auslöser ist mit dem Schließen verschwunden (z. B. gelöschter Eintrag)
    focusViewStart();
  }
}

let _activeSettingsSubView = null;
let _settingsMainScrollTop = 0; // Scrollstand der Übersicht, solange eine Unter-Ansicht offen ist

function isSettingsSubViewOpen() {
  return Boolean(_activeSettingsSubView);
}

function getSettingsSubViewTitle(subKey) {
  const keyMap = {
    "explorer-pin": "settings.explorerPinLabel",
    "distance-help": "space.intervalDistanceHelp",
    "local-reminder": "settings.localReminderHeading",
    "share-settings": "settings.shareTitle",
    "paste-link": "settings.pasteLinkTitle",
    "tap-latency": "settings.tapLatencyShort",
    midi: "settings.midiShort",
    language: "settings.languageShort",
    "color-vision": "settings.colorVisionTitle"
  };
  const key = keyMap[subKey];
  if (!key) return "";
  return typeof getStaticI18nText === "function" ? (getStaticI18nText(key) || "") : "";
}

function syncSettingsSubViewTitle() {
  if (!_activeSettingsSubView) return;
  const subTitleEl = document.getElementById("settingsSubTitle");
  if (subTitleEl) subTitleEl.textContent = getSettingsSubViewTitle(_activeSettingsSubView);
}

function openSettingsSubView(subKey) {
  const mainPane = document.getElementById("settingsMainPane");
  const subPane = document.getElementById("settingsSubPane");
  const mainTitle = document.getElementById("settingsModalTitle");
  const subTitle = document.getElementById("settingsSubTitle");
  const backBtn = document.getElementById("settingsSubBackBtn");
  const dialog = document.querySelector("#settingsBackdrop .modal-dialog");
  const body = document.getElementById("settingsModalBody");
  if (!mainPane || !subPane) return;

  const targetPanel = subPane.querySelector(`[data-settings-sub="${subKey}"]`);
  if (!targetPanel) return;

  if (!_activeSettingsSubView) _settingsMainScrollTop = body?.scrollTop || 0;
  _activeSettingsSubView = subKey;
  mainPane.classList.add("hidden");
  subPane.classList.remove("hidden");
  subPane.querySelectorAll(".settings-sub-panel").forEach(panel => {
    panel.classList.toggle("hidden", panel !== targetPanel);
  });
  if (mainTitle) mainTitle.classList.add("hidden");
  if (subTitle) {
    subTitle.textContent = getSettingsSubViewTitle(subKey);
    subTitle.classList.remove("hidden");
  }
  if (backBtn) backBtn.classList.remove("hidden");
  if (dialog) dialog.classList.add("is-settings-sub");

  if (subKey === "language" && typeof renderSettingsLanguageDropdown === "function") {
    renderSettingsLanguageDropdown();
  } else if (subKey === "midi" && typeof syncMidiSettingsUI === "function") {
    syncMidiSettingsUI();
  } else if (subKey === "tap-latency" && typeof renderTapLatencySettings === "function") {
    if (typeof setTapLatencyCalibStatus === "function") setTapLatencyCalibStatus("");
    renderTapLatencySettings();
  } else if (subKey === "local-reminder" && typeof renderLocalReminderSettingsUI === "function") {
    renderLocalReminderSettingsUI();
  } else if (subKey === "distance-help" && typeof syncIntervalHelpSettingsUI === "function") {
    syncIntervalHelpSettingsUI();
  } else if (subKey === "explorer-pin" && typeof syncExplorerModeUI === "function") {
    syncExplorerModeUI();
  } else if (subKey === "share-settings") {
    renderSettingsShareForm();
  }

  if (body) body.scrollTop = 0;
  try { backBtn?.focus({ preventScroll: true }); } catch (_) {}
}

function closeSettingsSubView() {
  if (!_activeSettingsSubView) return;
  const prevSub = _activeSettingsSubView;
  _activeSettingsSubView = null;
  if (prevSub === "tap-latency" && typeof cancelTapLatencyCalibration === "function") {
    cancelTapLatencyCalibration("");
  }
  if (prevSub === "midi" && typeof stopNativeBleScan === "function") {
    stopNativeBleScan();
  }
  if (prevSub === "share-settings") closeFieldDropdown();
  if (prevSub === "paste-link") resetPasteLinkForm();
  if (typeof _openProfileDropdownKey !== "undefined" && _openProfileDropdownKey === "settings-midi-device") {
    _openProfileDropdownKey = null;
    if (typeof renderMidiDeviceDropdown === "function") renderMidiDeviceDropdown();
  }
  const mainPane = document.getElementById("settingsMainPane");
  const subPane = document.getElementById("settingsSubPane");
  const mainTitle = document.getElementById("settingsModalTitle");
  const subTitle = document.getElementById("settingsSubTitle");
  const backBtn = document.getElementById("settingsSubBackBtn");
  const dialog = document.querySelector("#settingsBackdrop .modal-dialog");
  if (subPane) {
    subPane.classList.add("hidden");
    subPane.querySelectorAll(".settings-sub-panel").forEach(p => p.classList.add("hidden"));
  }
  if (mainPane) mainPane.classList.remove("hidden");
  if (mainTitle) mainTitle.classList.remove("hidden");
  if (subTitle) subTitle.classList.add("hidden");
  if (backBtn) backBtn.classList.add("hidden");
  if (dialog) dialog.classList.remove("is-settings-sub");

  // Rückweg in die Übersicht (nicht beim Schließen des Fensters): an derselben Stelle weiter, Fokus auf der Zeile, die geöffnet wurde
  if (getOpenModalName() !== "settings") return;
  const body = document.getElementById("settingsModalBody");
  if (body) body.scrollTop = _settingsMainScrollTop;
  const opener = mainPane?.querySelector(`[data-settings-sub-open="${prevSub}"]`);
  const focusTarget = opener && !opener.closest(".hidden") ? opener : dialog;
  // Direkt geöffnete Unter-Ansicht (openSettingsModal("midi")): Die Zeile kann außerhalb des sichtbaren Teils liegen
  if (focusTarget === opener) opener?.scrollIntoView?.({ block: "nearest" });
  try { focusTarget?.focus({ preventScroll: true }); } catch (_) {}
}

function setModalVisibility(modalName) {
  // Schließen während der Schlussmusik (Escape, „Zurück“) führt zum Rückblick
  if (!modalName && isClosingMusicActive()) {
    skipClosingMusic({ guard: false });
    return;
  }
  // Schließen während der Hörpause führt in der Runde zum nächsten Teil
  if (!modalName && isListeningPauseActive()) {
    leaveListeningPause();
    return;
  }
  if (modalName !== "hearingComparison") discardHearingComparison();
  if (modalName !== "dailyRound" && typeof stopMusicalEncore === "function") stopMusicalEncore();
  if (modalName !== "dailyRound") {
    cancelRoundClosing();
    replaceListeningPause();
  }
  document.getElementById("mixerBackdrop")?.classList.toggle("modal-hidden", modalName !== "mixer");
  document.getElementById("settingsBackdrop")?.classList.toggle("modal-hidden", modalName !== "settings");
  document.getElementById("aboutBackdrop")?.classList.toggle("modal-hidden", modalName !== "about");
  document.getElementById("themeUnlockBackdrop")?.classList.toggle("modal-hidden", modalName !== "themeUnlock");
  document.getElementById("pathDayEndBackdrop")?.classList.toggle("modal-hidden", modalName !== "pathDayEnd");
  document.getElementById("pathMarksBackdrop")?.classList.toggle("modal-hidden", modalName !== "pathMarks");
  document.getElementById("listeningAidBackdrop")?.classList.toggle("modal-hidden", modalName !== "listeningAid");
  document.getElementById("majorMinorBreakBackdrop")?.classList.toggle("modal-hidden", modalName !== "majorMinorBreak");
  document.getElementById("innerHearingBackdrop")?.classList.toggle("modal-hidden", modalName !== "innerHearing");
  document.getElementById("homeworkShareBackdrop")?.classList.toggle("modal-hidden", modalName !== "homeworkShare");
  document.getElementById("homeworkStartBackdrop")?.classList.toggle("modal-hidden", modalName !== "homeworkStart");
  document.getElementById("lessonCardBackdrop")?.classList.toggle("modal-hidden", modalName !== "lessonCard");
  document.getElementById("settingsReceiveBackdrop")?.classList.toggle("modal-hidden", modalName !== "settingsReceive");
  document.getElementById("explorerPinBackdrop")?.classList.toggle("modal-hidden", modalName !== "explorerPin");
  document.getElementById("dailyRoundBackdrop")?.classList.toggle("modal-hidden", modalName !== "dailyRound");
  document.getElementById("hearingComparisonBackdrop")?.classList.toggle("modal-hidden", modalName !== "hearingComparison");
  document.getElementById("whySoundBackdrop")?.classList.toggle("modal-hidden", modalName !== "whySound");
  document.getElementById("profileImportBackdrop")?.classList.toggle("modal-hidden", modalName !== "profileImport");
  document.getElementById("appInstallBackdrop")?.classList.toggle("modal-hidden", modalName !== "appInstall");
  document.getElementById("accountSheetBackdrop")?.classList.toggle("modal-hidden", modalName !== "accountSheet");
  // Konto-Blatt: Schließen auf jedem Weg setzt Farb-Editor-Vorschau, offene Dropdowns & Lösch-Bestätigung zurück
  if (modalName !== "accountSheet" && typeof handleAccountSheetHidden === "function") {
    handleAccountSheetHidden();
  }
  // Profil laden: Schließen auf jedem Weg (Abbrechen, ✕, Escape, „Zurück“, Außenklick) verwirft die vorbereitete Sicherung
  if (modalName !== "profileImport" && typeof discardPendingProfileImport === "function") {
    discardPendingProfileImport();
  }
  if (modalName !== "settings") {
    closeSettingsSubView();
    if (typeof cancelTapLatencyCalibration === "function") cancelTapLatencyCalibration("");
    if (typeof stopNativeBleScan === "function") stopNativeBleScan();
    if (state.appResetConfirmArmed && typeof disarmAppResetConfirm === "function") {
      disarmAppResetConfirm();
    }
    if (typeof _openProfileDropdownKey !== "undefined" && (_openProfileDropdownKey === "settings-language" || _openProfileDropdownKey === "settings-midi-device")) {
      _openProfileDropdownKey = null;
      if (typeof renderSettingsLanguageDropdown === "function") renderSettingsLanguageDropdown();
      if (typeof renderMidiDeviceDropdown === "function") renderMidiDeviceDropdown();
    }
  } else {
    if (typeof syncMasterVolumeControls === "function") syncMasterVolumeControls();
    if (typeof renderSettingsLanguageDropdown === "function") renderSettingsLanguageDropdown();
    if (typeof syncMidiSettingsUI === "function") syncMidiSettingsUI();
    if (typeof syncIntervalHelpSettingsUI === "function") syncIntervalHelpSettingsUI();
    if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
    if (typeof renderLocalReminderSettingsUI === "function") renderLocalReminderSettingsUI();
    if (typeof renderTapLatencySettings === "function") {
      if (typeof setTapLatencyCalibStatus === "function") setTapLatencyCalibStatus("");
      renderTapLatencySettings();
    }
  }
  if (modalName === "pathMarks") renderPathMarks();
  if (modalName === "about") {
    renderAboutModalContent();
  }
  const breakModal = document.getElementById("breakReminderBackdrop");
  const wasBreakOpen = breakModal && !breakModal.classList.contains("modal-hidden");
  breakModal?.classList.toggle("modal-hidden", modalName !== "break");
  if (wasBreakOpen && modalName !== "break" && state?.breakReminder?.promptOpen) {
    state.breakReminder.promptOpen = false;
    state.breakReminder.elapsedSec = 0;
    if (!state.breakReminder.pausedOnBreak && state.profile?.breakReminderEnabled && state.currentView === "exercise") {
      state.breakReminder.lastActivityWallMs = Date.now();
      startBreakReminderTicker();
    }
  }
  const leavingThemeUnlock = _modalA11yOpenName === "themeUnlock" && modalName !== "themeUnlock";
  const leavingPathDayEnd = _modalA11yOpenName === "pathDayEnd" && modalName !== "pathDayEnd";
  const leavingListeningAid = _modalA11yOpenName === "listeningAid" && modalName !== "listeningAid";
  const leavingMajorMinorBreak = _modalA11yOpenName === "majorMinorBreak" && modalName !== "majorMinorBreak";
  const leavingInnerHearing = _modalA11yOpenName === "innerHearing" && modalName !== "innerHearing";
  syncModalAccessibility(modalName);
  if (leavingPathDayEnd) resumeAfterPathDayEnd();
  if (leavingListeningAid) leaveListeningAid();
  if (leavingMajorMinorBreak) leaveMajorMinorBreak();
  if (leavingInnerHearing) leaveInnerHearing();
  if (leavingThemeUnlock && !modalName) repeatLearningPathNextHint();
  if (!modalName) scheduleAppInstallPrompt();
}

// Pillen-Fenster ([Fenster-ID, Pillen-ID]) – einzige Liste für Schließen, Android-„Zurück“, Escape und aria-expanded.
// Das Mitsing-Fenster (singAlongHint) schließt closeTransientPopovers über closeSingAlongHint (eigene Logik, auch für die
// automatische Einführung), nicht über die Klasse.
const PILL_POPOVER_PAIRS = Object.freeze([
  ["inlineBpmPopover", "moduleBpmBtn"],
  ["inlineKeyPopover", "moduleKeyBtn"],
  ["inlineNotationKeyPopover", "moduleNotationKeyBtn"],
  ["inlineNotationPacePopover", "moduleNotationPaceBtn"],
  ["inlineTimeSigPopover", "moduleTimeSigBtn"],
  ["inlineIntervalHelpPopover", "intervalHelpChipBtn"],
  ["inlineModesRootPopover", "targetBarBadge"],
  ["inlineModesPadPopover", "modesPadBtn"],
  ["inlineAnswerSelectionPopover", "answerSelectionChipBtn"],
  ["droneMixStrip", "droneMixBtn"],
  ["inlineSingVoicePopover", "singVoiceChipBtn"],
  ["inlineMidiPopover", "exerciseMidiChipBtn"],
  ["warmupVoicePopover", "warmupVoiceBtn"],
  ["warmupSoundPopover", "warmupSoundBtn"],
  ["warmupBpmPopover", "warmupBpmBtn"],
  ["singAlongHint", "singAlongChipBtn"]
].map(pair => Object.freeze(pair)));

function isPillPopoverOpen(popId) {
  const el = document.getElementById(popId);
  return Boolean(el && !el.classList.contains("hidden"));
}

// Für Escape und „Zurück“ zählt nur ein Fenster, das gerade zu sehen und bedienbar ist – nicht eines, das in einer
// ausgeblendeten Ansicht oder hinter einem Dialog offen geblieben ist (es würde den Tastendruck sonst schlucken).
function isPillPopoverReachable(popId) {
  if (!isPillPopoverOpen(popId)) return false;
  const el = document.getElementById(popId);
  if (el.closest?.("[inert]")) return false;
  return typeof el.getClientRects !== "function" || el.getClientRects().length > 0;
}

// aria-expanded der Pillen folgt der Sichtbarkeit ihres Fensters – egal, welcher Code es öffnet oder schließt.
// Nur echte Knöpfe bekommen es (das Ziel-Badge ist nur bei wählbarem Grundton ein Knopf).
function syncPillPopoverExpanded() {
  PILL_POPOVER_PAIRS.forEach(([popId, btnId]) => {
    const btn = document.getElementById(btnId);
    if (!btn || !document.getElementById(popId)) return;
    const isButton = String(btn.tagName || "").toUpperCase() === "BUTTON" || btn.getAttribute("role") === "button";
    if (!isButton) {
      btn.removeAttribute("aria-expanded");
      btn.removeAttribute("aria-controls");
      return;
    }
    btn.setAttribute("aria-controls", popId);
    btn.setAttribute("aria-expanded", String(isPillPopoverOpen(popId)));
  });
}

let _pillPopoverObserver = null;
function initPillPopoverA11y() {
  syncPillPopoverExpanded();
  if (_pillPopoverObserver || typeof MutationObserver !== "function") return;
  _pillPopoverObserver = new MutationObserver(syncPillPopoverExpanded);
  PILL_POPOVER_PAIRS.forEach(([popId, btnId]) => {
    const pop = document.getElementById(popId);
    const btn = document.getElementById(btnId);
    if (pop) _pillPopoverObserver.observe(pop, { attributes: true, attributeFilter: ["class"] });
    if (btn) _pillPopoverObserver.observe(btn, { attributes: true, attributeFilter: ["role"] });
  });
}

// Escape: offene Pillen-Fenster & Dropdowns schließen; lag der Fokus im Fenster (oder auf der Pille), zurück auf die Pille
function closeTransientPopoversFromKeyboard() {
  // Offene Stufen-Liste im Fenster „Fortschritt zurücksetzen“ zuerst schließen
  if (typeof closeCategoryProgressResetDropdown === "function" && closeCategoryProgressResetDropdown()) return;
  const open = PILL_POPOVER_PAIRS.find(([popId]) => isPillPopoverReachable(popId));
  const resetOpen = typeof isCategoryProgressResetOpen === "function" && isCategoryProgressResetOpen();
  const active = document.activeElement;
  const pop = open ? document.getElementById(open[0]) : (resetOpen ? document.getElementById("categoryProgressResetPopover") : null);
  const btn = open ? document.getElementById(open[1]) : (resetOpen ? document.getElementById("categoryProgressResetBtn") : null);
  const focusBelongs = Boolean(pop && btn && (active === btn || !active || active === document.body || pop.contains?.(active)));
  closeTransientPopovers();
  // Wie „Zurück“ schließt Escape auch die automatische Mitsing-Einführung
  if (open?.[0] === "singAlongHint" && typeof closeSingAlongHint === "function") closeSingAlongHint({ intro: true });
  if (focusBelongs) btn.focus?.({ preventScroll: true });
}

/**
 * Gemeinsamer Helfer für Outside-Click- und optionalen Escape-Dismiss bei Popovern & Dropdown-Menüs.
 * Gibt eine Aufräum-Funktion zurück; idempotentes Einmal-Binden bleibt beim aufrufenden Modul.
 */
function bindOutsideDismiss({ isOpen, isInside, onDismiss, onEscape = null, closeOnEscape = false } = {}) {
  if (typeof document === "undefined" || typeof document.addEventListener !== "function") {
    return () => {};
  }
  if (typeof isOpen !== "function" || typeof onDismiss !== "function") {
    throw new Error("bindOutsideDismiss: isOpen und onDismiss müssen Funktionen sein.");
  }
  const onClick = (ev) => {
    if (!isOpen()) return;
    if (typeof isInside === "function" && isInside(ev)) return;
    onDismiss(ev);
  };
  document.addEventListener("click", onClick);
  let onKeydown = null;
  if (closeOnEscape || typeof onEscape === "function") {
    onKeydown = (ev) => {
      if (ev.key !== "Escape" || !isOpen()) return;
      if (typeof onEscape === "function") onEscape(ev);
      else onDismiss(ev);
    };
    document.addEventListener("keydown", onKeydown);
  }
  return () => {
    document.removeEventListener("click", onClick);
    if (onKeydown) document.removeEventListener("keydown", onKeydown);
  };
}

// Echte Bereichs-Reiter (role="tablist" mit role="tab", z. B. Wissen, Griffbrett, Klaviatur, Mixer): nur der gewählte
// Reiter liegt in der Tab-Reihenfolge; ←/→ (in RTL gespiegelt), Pos1 & Ende wechseln und aktivieren den Reiter.
// Filter- und Segment-Leisten sind dagegen role="group" mit aria-pressed.
function getRovingTabs(list) {
  return Array.from(list?.querySelectorAll?.('[role="tab"]') || []).filter(tab => !tab.disabled && !tab.classList?.contains("hidden"));
}

function syncRovingTabs(list) {
  const tabs = getRovingTabs(list);
  if (!tabs.length) return;
  const selected = tabs.find(tab => tab.getAttribute("aria-selected") === "true") || tabs[0];
  tabs.forEach(tab => tab.setAttribute("tabindex", tab === selected ? "0" : "-1"));
}

function handleRovingTabKeydown(e) {
  const tab = e.target?.closest?.('[role="tab"]');
  const list = tab?.closest?.('[role="tablist"]');
  if (!tab || !list || e.altKey || e.ctrlKey || e.metaKey) return;
  const tabs = getRovingTabs(list);
  const idx = tabs.indexOf(tab);
  if (idx < 0) return;
  const rtl = document.documentElement?.getAttribute?.("dir") === "rtl";
  let next;
  if (e.key === "ArrowRight") next = rtl ? idx - 1 : idx + 1;
  else if (e.key === "ArrowLeft") next = rtl ? idx + 1 : idx - 1;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = tabs.length - 1;
  else return;
  e.preventDefault();
  const target = tabs[(next + tabs.length) % tabs.length];
  target.focus?.();
  if (target.getAttribute("aria-selected") !== "true") target.click?.();
  syncRovingTabs(list);
}

function initRovingTablists(root = document) {
  root.querySelectorAll?.('[role="tablist"]')?.forEach(list => {
    syncRovingTabs(list);
    if (list.dataset?.rovingTabs === "1") return;
    if (list.dataset) list.dataset.rovingTabs = "1";
    list.addEventListener?.("keydown", handleRovingTabKeydown);
    // Wer den Reiter auch wechselt (Klick, Wischen, Verlauf): tabindex folgt aria-selected
    if (typeof MutationObserver === "function") {
      new MutationObserver(() => syncRovingTabs(list)).observe(list, { attributes: true, subtree: true, attributeFilter: ["aria-selected", "class"] });
    }
  });
}

function closeTransientPopovers() {
  PILL_POPOVER_PAIRS.forEach(([popId, btnId]) => {
    if (popId === "singAlongHint") return;
    document.getElementById(popId)?.classList.add("hidden");
    document.getElementById(btnId)?.classList.remove("chip-open");
  });
  // Mitsing-Fenster (nur das per Pille geöffnete; die automatische Einführung stellt z. B. ein Tutorial selbst zurück)
  if (typeof closeSingAlongHint === "function") closeSingAlongHint();
  if (typeof closeCategoryProgressResetPopover === "function") closeCategoryProgressResetPopover({ restoreFocus: false });
  if (typeof closeTunerDropdowns === "function") closeTunerDropdowns();
  if (typeof closeCapoDropdowns === "function") closeCapoDropdowns();
  if (typeof closeProfileMixMenu === "function") closeProfileMixMenu();
  if (typeof closeFieldDropdown === "function") closeFieldDropdown();
  if (_openProfileDropdownKey) {
    const prevKey = _openProfileDropdownKey;
    _openProfileDropdownKey = null;
    if (typeof renderProfileAccountView === "function") renderProfileAccountView();
    if (typeof renderMixCreatorDropdowns === "function") renderMixCreatorDropdowns();
    if (prevKey === "settings-language" && typeof renderSettingsLanguageDropdown === "function") {
      renderSettingsLanguageDropdown();
    }
    if (prevKey === "settings-midi-device" && typeof renderMidiDeviceDropdown === "function") {
      renderMidiDeviceDropdown();
    }
  }
}

function captureHistorySnapshot(modalName = getOpenModalName()) {
  return {
    idx: appHistoryState.idx,
    view: state.currentView,
    activeCategory: state.activeCategory,
    activeCategorySection: state.activeCategorySection || null,
    learningPathViewId: state.learningPathViewId || null,
    pathCheckResult: Boolean(getShownPathCheckResult()),
    examSetupCategory: state.examSetupCategory,
    examSetupReturnCategory: state.examSetupReturnCategory || null,
    examResultReturnView: state.examResultReturnView,
    activeExamResultId: state.activeExamResultId,
    knowledgeTab: state.activeKnowledgeTab,
    knowledgeDetail: state.activeKnowledgeDetail ? { ...state.activeKnowledgeDetail } : null,
    exerciseReturnView: state.exerciseReturnView,
    warmupReturnView: state.warmupReturnView,
    metronomeReturnView: state.metronomeReturnView,
    tunerReturnView: state.tunerReturnView,
    freeplayReturnView: state.freeplayReturnView,
    fretboardReturnView: state.fretboardReturnView,
    circleReturnView: state.circleReturnView,
    capoReturnView: state.capoReturnView,
    droneReturnView: state.droneReturnView,
    transposeReturnView: state.transposeReturnView,
    pianoGuideReturnView: state.pianoGuideReturnView,
    nashvilleReturnView: state.nashvilleReturnView,
    modal: modalName
  };
}

function pushAppHistory(modalName = null) {
  if (!canUseHistory() || appHistoryState.isApplying) return;
  const nextIdx = appHistoryState.idx + 1;
  const snapshot = { ...captureHistorySnapshot(modalName), idx: nextIdx };
  try {
    window.history.pushState(snapshot, "");
    appHistoryState.idx = nextIdx;
  } catch (e) {
    // Fallback in stark eingeschränkten WebViews ohne History-Unterstützung
  }
}

function replaceAppHistory(modalName = getOpenModalName()) {
  if (!canUseHistory() || appHistoryState.isApplying) return;
  const snapshot = captureHistorySnapshot(modalName);
  try {
    window.history.replaceState(snapshot, "");
  } catch (e) {
    // Ignorieren, falls replaceState blockiert ist
  }
}

function applyHistorySnapshot(snapshot) {
  if (!snapshot || typeof snapshot.idx !== "number") return;
  const leadsToRoundSummary = isClosingMusicActive() || isListeningPauseActive();
  appHistoryState.isApplying = true;
  try {
    appHistoryState.idx = snapshot.idx;
    if (snapshot.exerciseReturnView) {
      state.exerciseReturnView = snapshot.exerciseReturnView;
    }
    if (snapshot.warmupReturnView) {
      state.warmupReturnView = snapshot.warmupReturnView;
    }
    if (snapshot.metronomeReturnView) {
      state.metronomeReturnView = snapshot.metronomeReturnView;
    }
    if (snapshot.tunerReturnView) {
      state.tunerReturnView = snapshot.tunerReturnView;
    }
    if (snapshot.freeplayReturnView) {
      state.freeplayReturnView = snapshot.freeplayReturnView;
    }
    if (snapshot.fretboardReturnView) {
      state.fretboardReturnView = snapshot.fretboardReturnView;
    }
    if (snapshot.circleReturnView) {
      state.circleReturnView = snapshot.circleReturnView;
    }
    if (snapshot.capoReturnView) {
      state.capoReturnView = snapshot.capoReturnView;
    }
    if (snapshot.droneReturnView) {
      state.droneReturnView = snapshot.droneReturnView;
    }
    if (snapshot.transposeReturnView) {
      state.transposeReturnView = snapshot.transposeReturnView;
    }
    if (snapshot.pianoGuideReturnView) {
      state.pianoGuideReturnView = snapshot.pianoGuideReturnView;
    }
    if (snapshot.nashvilleReturnView) {
      state.nashvilleReturnView = snapshot.nashvilleReturnView;
    }
    const prevActiveCategory = state.activeCategory;
    const prevActiveCategorySection = state.activeCategorySection || null;
    const prevExamSetupCategory = state.examSetupCategory;
    if (snapshot.activeCategory) {
      state.activeCategory = snapshot.activeCategory;
    }
    if (snapshot.examSetupCategory) {
      state.examSetupCategory = snapshot.examSetupCategory;
    }
    if ("examSetupReturnCategory" in snapshot) {
      state.examSetupReturnCategory = snapshot.examSetupReturnCategory || null;
    }
    const prevLearningPathViewId = state.learningPathViewId;
    if (snapshot.learningPathViewId) {
      state.learningPathViewId = snapshot.learningPathViewId;
    }
    if (snapshot.examResultReturnView) {
      state.examResultReturnView = snapshot.examResultReturnView;
    }
    if (snapshot.activeExamResultId !== undefined) {
      state.activeExamResultId = snapshot.activeExamResultId;
    }
    if (snapshot.knowledgeTab) {
      setKnowledgeTab(snapshot.knowledgeTab);
    }
    state.activeKnowledgeDetail = snapshot.knowledgeDetail || null;

    closeTransientPopovers();

    const targetView = snapshot.view || "home";
    const viewChanged = targetView !== state.currentView;
    const targetSection = snapshot.activeCategorySection || null;
    const targetExamCategory = snapshot.examSetupCategory || snapshot.activeCategory;
    const categoryStateChanged =
      (targetView === "category" && state.currentView === "category" &&
        (snapshot.activeCategory !== prevActiveCategory || targetSection !== prevActiveCategorySection)) ||
      (targetView === "exam-setup" && state.currentView === "exam-setup" &&
        Boolean(targetExamCategory) && targetExamCategory !== prevExamSetupCategory) ||
      (targetView === "path-detail" && state.currentView === "path-detail" &&
        Boolean(snapshot.learningPathViewId) && snapshot.learningPathViewId !== prevLearningPathViewId);
    const swipeDir = pendingSwipeDir;
    pendingSwipeDir = null;

    if (!viewChanged && getShownPathCheckResult() && !snapshot.pathCheckResult) {
      closePathCheckResult();
    } else if (viewChanged || categoryStateChanged) {
      if (targetView === "category" && snapshot.activeCategory) {
        openCategoryPage(snapshot.activeCategory, { sectionId: targetSection, skipHistoryPush: true });
      } else if (targetView === "category-help" && snapshot.activeCategory) {
        state.activeCategorySection = targetSection;
        openCategoryHelpPage(snapshot.activeCategory);
      } else if (targetView === "exam-setup" && targetExamCategory) {
        if (targetExamCategory === "mixed" && typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled()) {
          switchView("home", { skipHistoryPush: true, fromHistory: true, swipeDir });
        } else {
          openExamSetupPage(targetExamCategory, { fromHistory: true });
        }
      } else if (targetView === "exam-result") {
        openExamResultView(snapshot.activeExamResultId, { fromHistory: true, returnView: snapshot.examResultReturnView });
      } else if (targetView === "knowledge-detail" && snapshot.knowledgeDetail) {
        if (snapshot.knowledgeDetail.kind === "article") {
          openKnowledgeArticle(snapshot.knowledgeDetail.id, { pathId: snapshot.knowledgeDetail.pathId });
        } else {
          openKnowledgeRef(snapshot.knowledgeDetail.key);
        }
      } else {
        switchView(targetView, { skipHistoryPush: true, fromHistory: true, swipeDir });
      }
    }

    // Vorwärts im Browserverlauf darf einen verworfenen Durchgang nicht wieder öffnen.
    const expiredComparison = snapshot.modal === "hearingComparison" && !isHearingComparisonActive();
    const expiredDayEnd = snapshot.modal === "pathDayEnd" && !state.pathDayEnd;
    const expiredCard = snapshot.modal === "lessonCard" && !loadLessonCard();
    const expiredAid = (snapshot.modal === "listeningAid" && !state.listeningAid)
      || (snapshot.modal === "innerHearing" && !state.innerHearing)
      || (snapshot.modal === "majorMinorBreak" && !state.majorMinorBreak);
    setModalVisibility(expiredComparison || expiredDayEnd || expiredCard || expiredAid ? null : snapshot.modal || null);
  } finally {
    appHistoryState.isApplying = false;
  }
  // „Zurück“ während der Schlussmusik öffnet den Rückblick, bei „Heute nur hören“ den Abschluss. Das nächste schließt ihn, statt die App zu verlassen
  if (leadsToRoundSummary && getOpenModalName() === "dailyRound") pushAppHistory(null);
}

function closeActiveModal() {
  const openModal = getOpenModalName();
  if (!openModal) return;
  if (canUseHistory() && window.history.state?.modal === openModal && appHistoryState.idx > 0) {
    if (openModal === "hearingComparison") setModalVisibility(null);
    window.history.back();
    return;
  }
  setModalVisibility(null);
}

function navigateBackFromUI() {
  if (getOpenModalName()) {
    closeActiveModal();
    return;
  }
  const examBanner = document.getElementById("examAbortConfirmBanner");
  if (state.currentView === "exercise" && state.exam?.active) {
    if (examBanner && !examBanner.classList.contains("hidden")) {
      cancelExamAbort();
      return;
    }
    requestExamAbort();
    return;
  }
  if (canUseHistory() && appHistoryState.idx > 0 && window.history.state?.idx === appHistoryState.idx) {
    window.history.back();
    return;
  }
  if (state.currentView === "exercise") {
    switchView(state.exerciseReturnView || "home", { skipHistoryPush: true });
  } else if (state.currentView === "warmup") {
    switchView(state.warmupReturnView || "category", { skipHistoryPush: true });
  } else if (state.currentView === "metronome") {
    switchView(state.metronomeReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "tuner") {
    switchView(state.tunerReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "freeplay") {
    switchView(state.freeplayReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "fretboard") {
    switchView(state.fretboardReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "circle") {
    switchView(state.circleReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "capo") {
    switchView(state.capoReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "drone") {
    switchView(state.droneReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "transpose") {
    switchView(state.transposeReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "piano-guide") {
    switchView(state.pianoGuideReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "nashville") {
    switchView(state.nashvilleReturnView || "tools", { skipHistoryPush: true });
  } else if (state.currentView === "exam-result") {
    switchView(state.examResultReturnView || "exam-setup", { skipHistoryPush: true });
  } else if (state.currentView === "exam-setup") {
    if (state.examSetupCategory === "mixed") {
      if (state.examSetupReturnCategory && state.examSetupReturnCategory !== "mixed" && typeof EXAM_CATEGORY_LEVELS === "object" && EXAM_CATEGORY_LEVELS[state.examSetupReturnCategory]) {
        openExamSetupPage(state.examSetupReturnCategory, { skipHistoryPush: true });
      } else {
        switchView("home", { skipHistoryPush: true });
      }
    } else {
      openCategoryPage(state.examSetupCategory || state.activeCategory, { sectionId: null, skipHistoryPush: true });
    }
  } else if (state.currentView === "knowledge-detail") {
    // Beim Rückweg aus „Warum klingt das so?“ die laufende Aufgabe und ihr Tempo behalten.
    switchView(state.knowledgeReturnView || "knowledge", {
      skipHistoryPush: true,
      preserveBpm: state.knowledgeReturnView === "exercise",
      fromHistory: state.knowledgeReturnView === "exercise"
    });
  } else if (state.currentView === "category-help") {
    openCategoryPage(state.activeCategory, { sectionId: state.activeCategorySection || null, skipHistoryPush: true });
  } else if (state.currentView === "category" && state.activeCategorySection) {
    openCategoryPage(state.activeCategory, { sectionId: null, skipHistoryPush: true });
  } else if (state.currentView === "path-detail" && getShownPathCheckResult()) {
    closePathCheckResult();
  } else if (state.currentView === "path-detail") {
    switchView("paths", { skipHistoryPush: true });
  } else {
    switchView("home", { skipHistoryPush: true });
  }
}

function hasOpenTransientPopover() {
  return PILL_POPOVER_PAIRS.some(([popId]) => isPillPopoverReachable(popId)) || (typeof isCategoryProgressResetOpen === "function" && isCategoryProgressResetOpen()) || Boolean(typeof _openMixMenuId !== "undefined" && _openMixMenuId) || Boolean(typeof _tuner !== "undefined" && _tuner.openDropdown) || Boolean(typeof _capoOpenDropdown !== "undefined" && _capoOpenDropdown) || Boolean(typeof _openProfileDropdownKey !== "undefined" && _openProfileDropdownKey);
}

function minimizeOrExitNativeApp() {
  stopPlayback();
  if (typeof syncNativeStorageMirror === "function") {
    syncNativeStorageMirror(true);
  }
  const capApp = typeof window !== "undefined" ? window.Capacitor?.Plugins?.App : null;
  if (!capApp) return false;
  // minimizeApp() nutzt Androids moveTaskToBack(true) statt Activity.finish():
  // Die WebView bleibt intakt und Chromium flusht localStorage sauber auf Disk,
  // statt bei schnellem Beenden einen ungewollten App-Reset auszulösen.
  if (typeof capApp.minimizeApp === "function") {
    Promise.resolve(capApp.minimizeApp()).catch(() => {});
    return true;
  }
  if (typeof capApp.exitApp === "function") {
    capApp.exitApp();
    return true;
  }
  return false;
}

function closeOpenModalDropdown(modalName) {
  if (typeof _openProfileDropdownKey === "undefined" || !_openProfileDropdownKey) return false;
  if (typeof closeFieldDropdown === "function" && closeFieldDropdown()) return true;
  const openKey = String(_openProfileDropdownKey);
  if (modalName === "settings" && (openKey === "settings-language" || openKey === "settings-midi-device")) {
    _openProfileDropdownKey = null;
    if (openKey === "settings-language" && typeof renderSettingsLanguageDropdown === "function") renderSettingsLanguageDropdown();
    if (openKey === "settings-midi-device" && typeof renderMidiDeviceDropdown === "function") renderMidiDeviceDropdown();
    return true;
  }
  if (modalName === "accountSheet" &&
      ((typeof PROFILE_EDIT_DROPDOWN_KEYS !== "undefined" && PROFILE_EDIT_DROPDOWN_KEYS.has(openKey)) ||
       openKey.startsWith("mix-"))) {
    _openProfileDropdownKey = null;
    if (openKey.startsWith("mix-")) {
      if (typeof renderMixCreatorDropdowns === "function") renderMixCreatorDropdowns();
    } else if (typeof renderProfileAccountView === "function") {
      renderProfileAccountView({ keepMascot: true });
    }
    return true;
  }
  return false;
}

function handleNativeBackButton() {
  const welcome = document.getElementById("welcomeOnboarding");
  if (welcome && !welcome.classList.contains("hidden")) {
    // „Sicherung laden“ im Assistenten: das Bestätigungsfenster liegt darüber und schließt zuerst
    if (getOpenModalName()) {
      setModalVisibility(null);
      return true;
    }
    if (_welcomeOnboardingState.currentStep > 0) {
      goToWelcomeStep(_welcomeOnboardingState.currentStep - 1);
      return true;
    }
    return minimizeOrExitNativeApp();
  }

  const openModal = getOpenModalName();
  if (openModal) {
    if (closeOpenModalDropdown(openModal)) return true;
    if (openModal === "settings" && isSettingsSubViewOpen()) {
      closeSettingsSubView();
      return true;
    }
    if (openModal === "about" && isAboutSubPaneOpen()) {
      closeAboutSubPane();
      return true;
    }
    closeActiveModal();
    return true;
  }

  if (typeof closeCategoryProgressResetDropdown === "function" && closeCategoryProgressResetDropdown()) return true;
  if (hasOpenTransientPopover()) {
    closeTransientPopovers();
    // „Zurück“ schließt auch die automatische Mitsing-Einführung
    if (typeof closeSingAlongHint === "function") closeSingAlongHint({ intro: true });
    return true;
  }

  // Offenes Übungs-Tutorial zuerst schließen (wie Escape), statt die Übung zu verlassen
  if (typeof dismissExerciseTutorialByUser === "function" && dismissExerciseTutorialByUser()) {
    return true;
  }

  const examBanner = document.getElementById("examAbortConfirmBanner");
  if (examBanner && !examBanner.classList.contains("hidden")) {
    cancelExamAbort();
    return true;
  }

  if (state.currentView !== "home") {
    navigateBackFromUI();
    return true;
  }

  return minimizeOrExitNativeApp();
}

function syncNativeSystemBars(effectiveAppearance = null) {
  const sysBars = typeof window !== "undefined" ? window.Capacitor?.Plugins?.SystemBars : null;
  if (!sysBars || typeof sysBars.setStyle !== "function") return;
  const resolved = effectiveAppearance
    || (typeof document !== "undefined" ? document.documentElement?.getAttribute("data-appearance") : null)
    || "light";
  // Kein Theme legt mehr eine eigene Leiste unter die Statusleiste – sie folgt immer Hell/Dunkel.
  // Capacitor SystemBars: "LIGHT" = helle App-Oberfläche (dunkle Indikatoren), "DARK" = dunkle App (helle Indikatoren)
  const baseStyle = resolved === "dark" ? "DARK" : "LIGHT";
  Promise.resolve(sysBars.setStyle({ style: baseStyle })).catch(() => {});
}

function initCapacitorNativeBridge() {
  if (typeof document !== "undefined" && document.documentElement && isRunningInNativeApp()) {
    document.documentElement.setAttribute("data-native-app", "1");
  }
  syncNativeSystemBars();
  const capApp = typeof window !== "undefined" ? window.Capacitor?.Plugins?.App : null;
  if (!capApp || typeof capApp.addListener !== "function") return;
  if (initCapacitorNativeBridge._bound) return;
  initCapacitorNativeBridge._bound = true;

  // Android Hardware-Zurück-Button & System-Zurück-Wischgeste über @capacitor/app abfangen
  capApp.addListener("backButton", () => {
    handleNativeBackButton();
  });

  // Laufende Audio-Sessions beim Wechseln der App pausieren/stoppen und Systemleiste abgleichen
  capApp.addListener("appStateChange", ({ isActive } = {}) => {
    if (isActive === false) {
      if (typeof syncNativeStorageMirror === "function") syncNativeStorageMirror(true);
      if (typeof refreshLocalRemindersContentIfEnabled === "function") refreshLocalRemindersContentIfEnabled();
      if (typeof scheduleAndroidWidgetSync === "function") scheduleAndroidWidgetSync({ immediate: true });
      stopAllAudioSessionsForBackground();
      stopBreakReminderTicker();
    } else if (isActive === true) {
      syncNativeSystemBars();
      cleanupSharedProfileBackups();
      // Rückkehr nach Kontrollzentrum/Siri/System-Banner (oft ohne visibilitychange auf iOS)
      if (typeof setWebAudioSessionType === "function" && !audioEngine?.captureSessionActive) {
        setWebAudioSessionType("playback");
      }
      if (typeof audioEngine?.isAudioUnlocked !== "function" || !audioEngine.isAudioUnlocked()) {
        audioEngine?.markAudioSessionInterrupted?.();
        if (typeof armAudioUnlockListeners === "function") armAudioUnlockListeners();
      }
      if (typeof onMidiAppForeground === "function") onMidiAppForeground();
      if (typeof onHearingComparisonForeground === "function") onHearingComparisonForeground();
      refreshHomeStaff();
      if (typeof refreshLocalRemindersContentIfEnabled === "function") refreshLocalRemindersContentIfEnabled();
      if (typeof scheduleAndroidWidgetSync === "function") scheduleAndroidWidgetSync();
      if (state?.currentView === "exercise" && state.breakReminder?.pausedOnBreak === false && state.profile?.breakReminderEnabled) {
        state.breakReminder.lastActivityWallMs = Date.now();
        startBreakReminderTicker();
      }
    }
  });
}

/**
 * Stoppt alle laufenden Klang-Sitzungen, wenn die App in den Hintergrund geht (Android-App über
 * appStateChange, iOS-Safari/Home-Bildschirm-App über visibilitychange). iOS unterbricht WebAudio im
 * Hintergrund ohnehin; ohne Stopp blieben Metronom & Co. als „läuft“ markiert, aber stumm.
 */
function stopAllAudioSessionsForBackground(options = {}) {
  if (typeof stopRegisteredAudioSessions === "function") {
    stopRegisteredAudioSessions(options);
  }
}

const MAIN_TAB_ORDER = ["home", "tools", "knowledge", "space"];
let pendingSwipeDir = null;
let activeViewLeaveState = null;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// Für scrollTo()/scrollIntoView(): Der Browser scrollt sonst auch bei „Bewegung reduzieren“ sichtbar
function getScrollBehavior() {
  return prefersReducedMotion() ? "auto" : "smooth";
}

function getTabForView(view) {
  if (view === "home" || view === "category" || view === "category-help" || view === "exam-setup" || view === "paths" || view === "path-detail") return "home";
  if (view === "tools" || view === "metronome" || view === "tuner" || view === "drone" || view === "freeplay" || view === "fretboard" || view === "piano-guide" || view === "circle" || view === "capo" || view === "transpose" || view === "nashville") return "tools";
  if (view === "exam-result") return state.examResultReturnView === "space" ? "space" : "home";
  if (view === "knowledge" || view === "knowledge-detail") return "knowledge";
  if (view === "space") return "space";
  return null;
}

function getViewOrderInfo(view) {
  const tab = getTabForView(view) || "home";
  const tabIdx = MAIN_TAB_ORDER.indexOf(tab);
  let depth = 0;
  if (view === "category" || view === "paths" || view === "knowledge-detail" || view === "metronome" || view === "tuner" || view === "drone" || view === "freeplay" || view === "fretboard" || view === "piano-guide" || view === "circle" || view === "capo" || view === "transpose" || view === "nashville") depth = 1;
  else if (view === "category-help" || view === "exam-setup" || view === "path-detail") depth = 2;
  else if (view === "exercise" || view === "warmup") depth = 3;
  else if (view === "exam-result") depth = 4;
  return { tabIdx, depth };
}

function inferTransitionDirection(prevView, targetView) {
  if (!prevView || prevView === targetView) return null;
  const from = getViewOrderInfo(prevView);
  const to = getViewOrderInfo(targetView);
  if (from.tabIdx !== to.tabIdx) {
    return to.tabIdx > from.tabIdx ? "next" : "prev";
  }
  if (from.depth !== to.depth) {
    return to.depth > from.depth ? "next" : "prev";
  }
  return "next";
}

// Nur Rückfall, falls „animationend“ ausbleibt (z. B. App im Hintergrund). Bewusst viel länger als die Animationen in
// css/base-nav-views.css: Die Zeit läuft schon, während die neue Ansicht noch gezeichnet wird. Ein knapper Timer
// schneidet die Bewegung auf langsamen Geräten mittendrin ab.
const VIEW_ANIM_FALLBACK_MS = 900;

/** Ruft done() auf, sobald die Animation von el selbst (nicht die eines Kindes) endet. Rückgabe: vorher abmelden. */
function onViewAnimationEnd(el, done) {
  const cancel = () => {
    clearTimeout(timer);
    el.removeEventListener?.("animationend", onEnd);
  };
  const onEnd = (ev) => {
    if (ev && ev.target !== el) return;
    cancel();
    done();
  };
  const timer = setTimeout(onEnd, VIEW_ANIM_FALLBACK_MS);
  el.addEventListener?.("animationend", onEnd);
  return cancel;
}

function getVisualSwipeDir(swipeDir) {
  const isRtl = typeof document !== "undefined" && document.documentElement?.dir === "rtl";
  return isRtl ? (swipeDir === "next" ? "prev" : "next") : swipeDir;
}

/** Blendet die bisherige Ansicht aus und verbirgt sie danach. */
function triggerViewLeaveAnimation(viewEl, swipeDir) {
  // Schnelles Weitertippen: Eine Ansicht, die selbst noch einblendet, blendet aus ihrer jetzigen Deckkraft aus,
  // sonst blitzt sie kurz voll auf.
  if (viewEl._enterAnimCleanup && typeof getComputedStyle === "function") {
    viewEl.style.setProperty("--view-leave-from", getComputedStyle(viewEl).opacity);
  }
  clearTabEnterAnimation(viewEl);
  viewEl.classList.add("view-leaving", getVisualSwipeDir(swipeDir) === "next" ? "view-leave-to-left" : "view-leave-to-right");
  activeViewLeaveState = { el: viewEl, cancel: onViewAnimationEnd(viewEl, finishActiveViewLeave) };
}

function finishActiveViewLeave() {
  if (!activeViewLeaveState) return;
  const { el, cancel } = activeViewLeaveState;
  activeViewLeaveState = null;
  cancel();
  el.classList.remove("view-leaving", "view-leave-to-left", "view-leave-to-right");
  el.style.removeProperty("--view-leave-from");
  el.classList.add("hidden");
}

/** Bricht das Einblenden einer Ansicht bzw. eines Wissens-Reiters ab und räumt auf. */
function clearTabEnterAnimation(viewEl) {
  viewEl?._enterAnimCleanup?.();
}

/** afterLeave: Die alte Ansicht blendet gerade noch aus, die neue wartet kurz (.view-enter-after-leave). */
function triggerTabEnterAnimation(viewEl, swipeDir, { afterLeave = false } = {}) {
  if (!viewEl || !swipeDir) return;
  clearTabEnterAnimation(viewEl);
  if (prefersReducedMotion()) return;
  // Reflow anstoßen, damit aufeinanderfolgende Wechsel wieder sauber animieren
  if (typeof viewEl.offsetWidth === "number") {
    void viewEl.offsetWidth;
  }
  viewEl.classList.add(getVisualSwipeDir(swipeDir) === "next" ? "view-enter-from-right" : "view-enter-from-left");
  viewEl.classList.toggle("view-enter-after-leave", afterLeave);
  const cleanup = () => {
    viewEl._enterAnimCleanup = null;
    cancel();
    viewEl.classList.remove("view-enter-from-right", "view-enter-from-left", "view-enter-after-leave");
  };
  const cancel = onViewAnimationEnd(viewEl, cleanup);
  viewEl._enterAnimCleanup = cleanup;
}

function triggerTilePulse(tileEl) {
  if (!tileEl || prefersReducedMotion()) return;
  tileEl.classList.remove("tile-selected-pulse");
  if (typeof tileEl.offsetWidth === "number") {
    void tileEl.offsetWidth;
  }
  tileEl.classList.add("tile-selected-pulse");
  if (tileEl._pulseTimer) clearTimeout(tileEl._pulseTimer);
  tileEl._pulseTimer = setTimeout(() => {
    tileEl.classList.remove("tile-selected-pulse");
    tileEl._pulseTimer = null;
  }, 300);
}

function navigateToMainTab(targetTab, swipeDir = null) {
  if (!MAIN_TAB_ORDER.includes(targetTab)) return false;
  if (targetTab === state.currentView) return false;

  const activeTab = getTabForView(state.currentView);
  const canHistory = canUseHistory();

  if (
    targetTab === "home" &&
    (state.currentView === "tools" || state.currentView === "knowledge" || state.currentView === "space" || state.currentView === "category") &&
    canHistory &&
    appHistoryState.idx === 1 &&
    window.history.state?.idx === 1
  ) {
    pendingSwipeDir = swipeDir;
    window.history.back();
    return true;
  }

  if (
    targetTab === "tools" &&
    (state.currentView === "metronome" || state.currentView === "tuner" || state.currentView === "drone" || state.currentView === "freeplay" || state.currentView === "fretboard" || state.currentView === "piano-guide" || state.currentView === "circle" || state.currentView === "capo" || state.currentView === "transpose" || state.currentView === "nashville") &&
    canHistory &&
    appHistoryState.idx >= 1 &&
    window.history.state?.idx >= 1
  ) {
    pendingSwipeDir = swipeDir;
    window.history.back();
    return true;
  }

  if (
    targetTab === "knowledge" &&
    state.currentView === "knowledge-detail" &&
    canHistory &&
    appHistoryState.idx >= 1 &&
    window.history.state?.idx >= 1
  ) {
    pendingSwipeDir = swipeDir;
    window.history.back();
    return true;
  }

  let resolvedDir = swipeDir;
  if (!resolvedDir && activeTab) {
    const curIdx = MAIN_TAB_ORDER.indexOf(activeTab);
    const nextIdx = MAIN_TAB_ORDER.indexOf(targetTab);
    if (curIdx !== -1 && nextIdx !== -1 && curIdx !== nextIdx) {
      resolvedDir = nextIdx > curIdx ? "next" : "prev";
    }
  }

  switchView(targetTab, { swipeDir: resolvedDir });
  return true;
}

function hasHorizontalScrollableAncestor(target) {
  let node = target;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.dataset?.noSwipe === "true") return true;
    const tag = (node.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || node.isContentEditable) {
      return true;
    }
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function" && node.nodeType === 1) {
      const style = window.getComputedStyle(node);
      if (style && (style.overflowX === "auto" || style.overflowX === "scroll")) {
        if (typeof node.scrollWidth === "number" && typeof node.clientWidth === "number") {
          if (node.scrollWidth > node.clientWidth + 2) return true;
        }
      }
    }
    node = node.parentElement || node.parentNode || null;
  }
  return false;
}

function isTabSwipeBlockedView(view) {
  return view === "exercise" || view === "warmup" || view === "metronome" || view === "tuner" || view === "drone" || view === "freeplay" || view === "fretboard" || view === "piano-guide" || view === "circle" || view === "capo" || view === "transpose" || view === "nashville";
}

function handleHorizontalTabSwipe({ startX, startY, endX, endY, durationMs, viewportWidth, target }) {
  if (isTabSwipeBlockedView(state.currentView)) return false;
  if (getOpenModalName() !== null) return false;

  const splash = document.getElementById("startupSplash");
  if (splash && !splash.classList.contains("splash-hidden")) return false;
  const welcome = document.getElementById("welcomeOnboarding");
  if (welcome && !welcome.classList.contains("hidden")) return false;

  if (target && hasHorizontalScrollableAncestor(target)) return false;

  const vw = typeof viewportWidth === "number" && viewportWidth > 0 ? viewportWidth : 390;
  // Bildschirmränder (28px) aussparen, damit Androids System-Zurück-Geste weiterhin Vorrang hat
  const edgeGuardPx = 28;
  if (startX < edgeGuardPx || startX > vw - edgeGuardPx) return false;

  const dx = endX - startX;
  const dy = endY - startY;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);

  if (durationMs > 650 || absDx < 56) return false;
  if (absDx <= absDy * 1.45) return false;

  const activeTab = getTabForView(state.currentView);
  if (!activeTab) return false;

  const curIdx = MAIN_TAB_ORDER.indexOf(activeTab);
  if (curIdx === -1) return false;

  const isRtl = typeof document !== "undefined" && document.documentElement?.dir === "rtl";
  const step = isRtl ? (dx > 0 ? 1 : -1) : (dx < 0 ? 1 : -1);
  const nextTab = MAIN_TAB_ORDER[curIdx + step];
  if (!nextTab) return false;

  const swipeDir = step > 0 ? "next" : "prev";
  return navigateToMainTab(nextTab, swipeDir);
}

// Pinch-Zoom (Barrierefreiheit): eingezoomt kein Reiter-Wischen, Ansicht frei verschiebbar
function isPagePinchZoomed() {
  const scale = window.visualViewport?.scale;
  return Number.isFinite(scale) && scale > 1.02;
}

function initPinchZoomStateTracking() {
  const vv = window.visualViewport;
  if (!vv || typeof vv.addEventListener !== "function") return;
  const sync = () => {
    document.documentElement.classList.toggle("is-pinch-zoomed", isPagePinchZoomed());
  };
  vv.addEventListener("resize", sync, { passive: true });
  sync();
}

function initTabSwipeNavigation() {
  initPinchZoomStateTracking();
  initIosEdgeBackGesture();
  const swipeSurface = document.querySelector(".app-shell") || document.body || document.documentElement;
  if (!swipeSurface || typeof swipeSurface.addEventListener !== "function") return;

  const edgeGuardPx = 28;
  let tracker = null;

  swipeSurface.addEventListener("touchstart", (e) => {
    const touches = e.touches;
    if (!touches || touches.length !== 1) {
      tracker = null;
      return;
    }
    if (isTabSwipeBlockedView(state.currentView) || getOpenModalName() !== null || isPagePinchZoomed()) {
      tracker = null;
      return;
    }
    const splash = document.getElementById("startupSplash");
    if (splash && !splash.classList.contains("splash-hidden")) {
      tracker = null;
      return;
    }
    const welcome = document.getElementById("welcomeOnboarding");
    if (welcome && !welcome.classList.contains("hidden")) {
      tracker = null;
      return;
    }

    const t = touches[0];
    const vw = window.innerWidth || document.documentElement?.clientWidth || 390;
    if (t.clientX < edgeGuardPx || t.clientX > vw - edgeGuardPx) {
      tracker = null;
      return;
    }
    if (hasHorizontalScrollableAncestor(e.target)) {
      tracker = null;
      return;
    }

    tracker = {
      startX: t.clientX,
      startY: t.clientY,
      startTime: Date.now(),
      viewportWidth: vw,
      target: e.target,
      aborted: false
    };
  }, { passive: true });

  swipeSurface.addEventListener("touchmove", (e) => {
    if (!tracker || tracker.aborted) return;
    if (!e.touches || e.touches.length !== 1) {
      tracker.aborted = true;
      return;
    }
    const t = e.touches[0];
    const dx = t.clientX - tracker.startX;
    const dy = t.clientY - tracker.startY;
    if (Math.abs(dy) > 28 && Math.abs(dy) > Math.abs(dx) * 1.1) {
      tracker.aborted = true;
    }
  }, { passive: true });

  swipeSurface.addEventListener("touchend", (e) => {
    if (!tracker) return;
    const current = tracker;
    tracker = null;
    if (current.aborted) return;

    const changed = e.changedTouches && e.changedTouches[0];
    if (!changed) return;

    handleHorizontalTabSwipe({
      startX: current.startX,
      startY: current.startY,
      endX: changed.clientX,
      endY: changed.clientY,
      durationMs: Date.now() - current.startTime,
      viewportWidth: current.viewportWidth,
      target: current.target
    });
  }, { passive: true });

  swipeSurface.addEventListener("touchcancel", () => {
    tracker = null;
  }, { passive: true });
}

// =====================================================
// iOS RAND-ZURÜCK-GESTE (NATIVE iOS-APP & HOME-SCREEN-PWA)
// =====================================================
// Auf iOS gibt es keine systemweite Zurück-Geste wie auf Android. Im normalen Safari-Browser
// übernimmt Safari den Bildschirmrand selbst; in der nativen Capacitor-iOS-App (WKWebView)
// und als iOS-Home-Screen-PWA ermöglicht diese Rand-Geste das gewohnte Zurückwischen vom
// linken Rand (bei RTL vom rechten Rand) – mit strengem Schutz gegen Fehlauslöser auf
// Klaviaturen, Griffbrett, Schiebereglern, Farbwähler, Tap-Pads & horizontalen Scroll-Bereichen.

const IOS_EDGE_BACK_BLOCKED_CLASSES = [
  "piano-keyboard",
  "piano-key",
  "freeplay-kb-white",
  "freeplay-kb-black",
  "pg-key",
  "solfege-keyboard-wrap",
  "warmup-keyboard-wrap",
  "freeplay-keyboard-wrap",
  "pg-kb-scroll",
  "fb-neck-scroll",
  "fb-neck-host",
  "fb-nut-cell",
  "fb-board",
  "tab-input",
  "tab-input-board",
  "tab-input-cell",
  "rhythm-tap-wrap",
  "rhythm-tap-pad",
  "metro-tap-circle",
  "cp-sv-pad"
];

function isIosEdgeBackGestureEnabled() {
  if (typeof window === "undefined") return false;
  try {
    const cap = window.Capacitor;
    if (cap) {
      if (typeof cap.getPlatform === "function") {
        const platform = cap.getPlatform();
        if (platform === "ios") return true;
        if (platform === "android") return false;
      }
      if (typeof cap.isNativePlatform === "function" && cap.isNativePlatform()) {
        return typeof isIOSLikeDevice === "function" && isIOSLikeDevice();
      }
    }
  } catch (_) {}
  // iOS Home-Screen-PWA (Standalone): ebenfalls ohne Safari-Browser-Wischgeste
  const isStandalone = typeof navigator !== "undefined" && navigator.standalone === true;
  return isStandalone && typeof isIOSLikeDevice === "function" && isIOSLikeDevice();
}

function isMainTabRootView(view) {
  return view === "home" || view === "tools" || view === "knowledge" || view === "space";
}

function canTriggerIosEdgeBack() {
  const splash = document.getElementById("startupSplash");
  if (splash && !splash.classList.contains("splash-hidden")) return false;

  const welcome = document.getElementById("welcomeOnboarding");
  if (welcome && !welcome.classList.contains("hidden")) {
    if (getOpenModalName() !== null) return true;
    return typeof _welcomeOnboardingState !== "undefined" && _welcomeOnboardingState.currentStep > 0;
  }

  if (getOpenModalName() !== null) return true;
  if (hasOpenTransientPopover()) return true;
  if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) return true;

  const examBanner = document.getElementById("examAbortConfirmBanner");
  if (examBanner && !examBanner.classList.contains("hidden")) return true;

  return !isMainTabRootView(state.currentView);
}

function isIosEdgeBackBlockedTarget(target) {
  let node = target;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.dataset?.noSwipe === "true" || node.dataset?.noEdgeBack === "true") {
      return true;
    }
    const tag = (node.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || node.isContentEditable) {
      return true;
    }
    const role = typeof node.getAttribute === "function" ? node.getAttribute("role") : null;
    if (role === "slider") {
      return true;
    }
    if (node.id === "tapLatencyPad" || node.id === "cpSvPad" || node.id === "fbNeckScroll" || node.id === "pgKeyboardScroll") {
      return true;
    }
    if (node.classList && typeof node.classList.contains === "function") {
      for (let i = 0; i < IOS_EDGE_BACK_BLOCKED_CLASSES.length; i++) {
        if (node.classList.contains(IOS_EDGE_BACK_BLOCKED_CLASSES[i])) {
          return true;
        }
      }
    }
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function" && node.nodeType === 1) {
      const style = window.getComputedStyle(node);
      if (style && (style.overflowX === "auto" || style.overflowX === "scroll")) {
        if (typeof node.scrollWidth === "number" && typeof node.clientWidth === "number") {
          if (node.scrollWidth > node.clientWidth + 2) {
            return true;
          }
        }
      }
    }
    node = node.parentElement || node.parentNode || null;
  }
  return false;
}

function getIosEdgeBackZonePx(isRtl) {
  const basePx = 24;
  if (typeof document === "undefined" || typeof window === "undefined" || typeof window.getComputedStyle !== "function") {
    return basePx;
  }
  const shell = document.querySelector(".app-shell");
  if (!shell) return basePx;
  const style = window.getComputedStyle(shell);
  if (!style) return basePx;
  // Im Querformat mit Dynamic Island/Notch links (bzw. rechts bei RTL) liegt die physische Kante
  // vor der Aussparung – das berechnete Shell-Padding enthält bereits safe-area-inset-left/right.
  const padPx = parseFloat(isRtl ? style.paddingRight : style.paddingLeft) || 0;
  const safeApprox = Math.max(0, padPx - 14);
  if (safeApprox <= 6) return basePx;
  return Math.min(84, Math.max(basePx, Math.round(safeApprox + 18)));
}

function evaluateIosEdgeBackGesture({
  startX,
  startY,
  endX,
  endY,
  durationMs,
  viewportWidth = 390,
  edgeZonePx = 24,
  isRtl = false,
  target = null
}) {
  if (target && isIosEdgeBackBlockedTarget(target)) return false;
  const vw = typeof viewportWidth === "number" && viewportWidth > 0 ? viewportWidth : 390;
  const zone = typeof edgeZonePx === "number" && edgeZonePx > 0 ? edgeZonePx : 24;
  const inStartZone = isRtl ? (startX >= vw - zone) : (startX <= zone);
  if (!inStartZone) return false;

  const inwardDx = isRtl ? (startX - endX) : (endX - startX);
  const absDy = Math.abs(endY - startY);
  if (inwardDx <= 0 || durationMs > 1200) return false;

  const fullThreshold = Math.max(64, Math.min(110, vw * 0.22));
  const isQuickFlick = durationMs <= 280 && inwardDx >= 52 && inwardDx > absDy * 1.8;
  const isFullDrag = inwardDx >= fullThreshold && inwardDx > absDy * 1.35;
  return isQuickFlick || isFullDrag;
}

function handleIosEdgeBack() {
  if (!canTriggerIosEdgeBack()) return false;

  const welcome = document.getElementById("welcomeOnboarding");
  if (welcome && !welcome.classList.contains("hidden")) {
    if (getOpenModalName()) {
      setModalVisibility(null);
      return true;
    }
    if (typeof _welcomeOnboardingState !== "undefined" && _welcomeOnboardingState.currentStep > 0) {
      goToWelcomeStep(_welcomeOnboardingState.currentStep - 1);
      return true;
    }
    return false;
  }

  const openModal = getOpenModalName();
  if (openModal) {
    if (closeOpenModalDropdown(openModal)) return true;
    if (openModal === "settings" && isSettingsSubViewOpen()) {
      closeSettingsSubView();
      return true;
    }
    if (openModal === "about" && isAboutSubPaneOpen()) {
      closeAboutSubPane();
      return true;
    }
    closeActiveModal();
    return true;
  }

  if (typeof closeCategoryProgressResetDropdown === "function" && closeCategoryProgressResetDropdown()) return true;
  if (hasOpenTransientPopover()) {
    closeTransientPopovers();
    // „Zurück“ schließt auch die automatische Mitsing-Einführung
    if (typeof closeSingAlongHint === "function") closeSingAlongHint({ intro: true });
    return true;
  }

  if (typeof dismissExerciseTutorialByUser === "function" && dismissExerciseTutorialByUser()) {
    return true;
  }

  const examBanner = document.getElementById("examAbortConfirmBanner");
  if (examBanner && !examBanner.classList.contains("hidden")) {
    cancelExamAbort();
    return true;
  }

  if (!isMainTabRootView(state.currentView)) {
    // Sanfte Rückwärts-Slide-Animation bei normalem Zurück-Wischen (nicht bei Prüfungs-Abbruch-Banner)
    const isExamGuard = state.currentView === "exercise" && state.exam?.active;
    if (!isExamGuard) {
      pendingSwipeDir = "prev";
    }
    navigateBackFromUI();
    return true;
  }

  return false;
}

function initIosEdgeBackGesture() {
  if (!isIosEdgeBackGestureEnabled()) return;
  if (typeof document === "undefined" || typeof document.addEventListener !== "function") return;
  if (initIosEdgeBackGesture._bound) return;
  initIosEdgeBackGesture._bound = true;

  const indicator = document.getElementById("iosEdgeBackIndicator");
  let tracker = null;
  let suppressClickUntil = 0;

  const resetIndicator = () => {
    if (!indicator) return;
    indicator.classList.remove("is-dragging", "is-armed");
    indicator.style.opacity = "";
    indicator.style.transform = "";
    indicator.style.top = "";
  };

  const updateIndicator = (progress, armed, yPx, isRtl) => {
    if (!indicator) return;
    const clamped = Math.max(0, Math.min(1, progress));
    const vh = window.innerHeight || document.documentElement?.clientHeight || 700;
    const safeTopY = Math.max(88, Math.min(vh - 88, yPx));
    const travel = Math.round(-44 + clamped * 60);
    const tx = isRtl ? -travel : travel;
    const scale = (0.82 + clamped * 0.18 + (armed ? 0.06 : 0)).toFixed(3);
    indicator.classList.add("is-dragging");
    indicator.classList.toggle("is-armed", armed);
    indicator.style.top = `${safeTopY}px`;
    indicator.style.opacity = String(Math.min(0.96, clamped * 1.15).toFixed(2));
    indicator.style.transform = `translate3d(${tx}px, -50%, 0) scale(${scale})`;
  };

  // Nach eingerasteter Rand-Geste versehentliche Klicks auf darunterliegende Elemente unterdrücken
  document.addEventListener("click", (e) => {
    if (Date.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  document.addEventListener("touchstart", (e) => {
    const touches = e.touches;
    if (!touches || touches.length !== 1 || isPagePinchZoomed() || !canTriggerIosEdgeBack()) {
      tracker = null;
      resetIndicator();
      return;
    }

    const t = touches[0];
    const vw = window.innerWidth || document.documentElement?.clientWidth || 390;
    const isRtl = document.documentElement?.dir === "rtl";
    const edgeZonePx = getIosEdgeBackZonePx(isRtl);
    const inStartZone = isRtl ? (t.clientX >= vw - edgeZonePx) : (t.clientX <= edgeZonePx);
    if (!inStartZone || isIosEdgeBackBlockedTarget(e.target)) {
      tracker = null;
      resetIndicator();
      return;
    }

    tracker = {
      startX: t.clientX,
      startY: t.clientY,
      startTime: Date.now(),
      viewportWidth: vw,
      edgeZonePx,
      isRtl,
      target: e.target,
      engaged: false,
      aborted: false
    };
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!tracker || tracker.aborted) return;
    if (!e.touches || e.touches.length !== 1) {
      tracker.aborted = true;
      resetIndicator();
      return;
    }
    const t = e.touches[0];
    const inwardDx = tracker.isRtl ? (tracker.startX - t.clientX) : (t.clientX - tracker.startX);
    const absDy = Math.abs(t.clientY - tracker.startY);

    if (!tracker.engaged) {
      // Bewegung nach außen oder klares vertikales Scrollen bricht sofort ab
      if (inwardDx < -8 || (absDy > 18 && absDy > Math.abs(inwardDx) * 0.85)) {
        tracker.aborted = true;
        resetIndicator();
        return;
      }
      if (inwardDx >= 14 && inwardDx > absDy * 1.25) {
        tracker.engaged = true;
      } else {
        return;
      }
    }

    const fullThreshold = Math.max(64, Math.min(110, tracker.viewportWidth * 0.22));
    const progress = inwardDx / fullThreshold;
    const armed = inwardDx >= fullThreshold && inwardDx > absDy * 1.35;
    updateIndicator(progress, armed, t.clientY, tracker.isRtl);
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (!tracker) return;
    const current = tracker;
    tracker = null;
    resetIndicator();
    if (current.aborted) return;

    const changed = e.changedTouches && e.changedTouches[0];
    if (!changed) return;

    const shouldBack = evaluateIosEdgeBackGesture({
      startX: current.startX,
      startY: current.startY,
      endX: changed.clientX,
      endY: changed.clientY,
      durationMs: Date.now() - current.startTime,
      viewportWidth: current.viewportWidth,
      edgeZonePx: current.edgeZonePx,
      isRtl: current.isRtl,
      target: current.target
    });
    if (shouldBack) {
      suppressClickUntil = Date.now() + 360;
      handleIosEdgeBack();
    } else if (current.engaged) {
      suppressClickUntil = Date.now() + 240;
    }
  }, { passive: true });

  document.addEventListener("touchcancel", () => {
    tracker = null;
    resetIndicator();
  }, { passive: true });
}

function getDefaultExerciseBpm(mode = state?.settings?.mode) {
  // Feste Standardtempi je Übungsart:
  // Kadenz & Solfège: 120 BPM, Akkord-Arpeggien: 80 BPM, übrige Übungen: 90 BPM
  if (mode === "jazz-progressions") return 68;
  if (mode === "jazz-phrases") return JAZZ_PHRASES_DEFAULT_BPM;
  if (mode === "melody-chords") return MELODY_CHORDS_DEFAULT_BPM;
  if (mode === "cadence-dictation") return CADENCE_DICT_DEFAULT_BPM;
  if (isCadenceMode(mode) || isCadenceEndingMode(mode)) return CADENCE_DEFAULT_BPM;
  if (mode === "solfege") return SOLFEGE_DEFAULT_BPM;
  if (isChordArpeggioMode(mode)) return CHORD_ARPEGGIO_DEFAULT_BPM;
  return EXERCISE_DEFAULT_BPM;
}

function switchView(targetView, options = {}) {
  const prevView = state.currentView;
  const viewLoadGen = ++_lazyViewLoadGen;
  if (prevView !== targetView && isHearingComparisonActive()) setModalVisibility(null);
  // Aktive Übezeit (js/practice-insights.js): Übe-Phase beim Verlassen einer Übe-Ansicht abschließen
  if (prevView !== targetView && typeof endPracticeTimePhase === "function") {
    endPracticeTimePhase();
  }
  if (typeof state.listenOnly === "object" && state.listenOnly.active && (targetView !== "exercise" || prevView !== "exercise")) {
    setListenOnlyMode(false, { keepPlayback: true });
  }
  if (prevView === "exercise" && targetView !== "exercise" && typeof stopExerciseTutorial === "function") {
    stopExerciseTutorial({ keepPlayback: true });
  }
  if (prevView === "exercise" && targetView !== "exercise" && typeof clearExerciseScaffold === "function") {
    clearExerciseScaffold();
  }
  if (prevView === "exercise" && targetView !== "exercise") leaveStageMoments();
  if (prevView === "exercise" && targetView !== "exercise" && state.dailyRound?.active && typeof endDailyRound === "function") {
    endDailyRound({ reason: "left" });
  }
  if (prevView === "exercise" && targetView !== "exercise" && state.practiceMix?.active && typeof endPracticeMix === "function") {
    endPracticeMix({ reason: "left" });
  }
  if (prevView === "path-detail" && targetView !== "path-detail") clearPathCheckResult();
  // Lernpfad-Schritt endet mit der Übung („Warum?“ führt kurz ins Wissen und zurück – dort bleibt er)
  if (prevView === "exercise" && targetView !== "exercise" && targetView !== "knowledge-detail" && typeof clearLearningPathRun === "function") {
    clearLearningPathRun();
  }
  if (prevView === "exercise" && targetView !== "exercise" && state.exam?.active) {
    cleanupActiveExamState({ restoreSettings: !options.examCompletedTransition });
  }
  if (prevView === "warmup" && targetView !== "warmup" && typeof pauseWarmupSession === "function") {
    pauseWarmupSession({ keepPlayback: true });
  }
  if (prevView === "metronome" && targetView !== "metronome" && typeof stopMetronome === "function") {
    stopMetronome();
  }
  if (prevView === "tuner" && targetView !== "tuner" && typeof stopTunerSession === "function") {
    stopTunerSession();
  }
  if (prevView === "drone" && targetView !== "drone" && typeof stopDroneSession === "function") {
    stopDroneSession();
  }
  if (prevView === "exercise" && targetView !== "exercise" && typeof stopSingMatchCapture === "function") {
    stopSingMatchCapture();
  }
  if (prevView === "freeplay" && targetView !== "freeplay" && typeof stopFreeplaySession === "function") {
    stopFreeplaySession();
  }
  if (prevView === "fretboard" && targetView !== "fretboard" && typeof stopFretboardSession === "function") {
    stopFretboardSession();
  }
  if (prevView === "piano-guide" && targetView !== "piano-guide" && typeof stopPianoGuideSession === "function") {
    stopPianoGuideSession();
  }
  if (prevView === "space" && targetView !== "space") {
    state.examHistoryClearArmed = false;
  }
  stopPlayback();
  if (typeof stopNashvillePlayback === "function") {
    stopNashvillePlayback(true);
  }
  stopWaveAnimation();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  closeTransientPopovers();
  dismissModesRootHint(false);
  dismissCadenceKeyHint(false);
  cancelHumPause();
  if (typeof cancelNotationTileAdvance === "function" && (state.currentExercise?.isChordReading || state.currentExercise?.isIntervalReading)) {
    cancelNotationTileAdvance(state.currentExercise);
  }
  state.currentView = targetView;
  // Ein wechselndes Instrument gilt nur in der Übung (js/instrument-mix.js)
  if (prevView === "exercise" && targetView !== "exercise" && state.activePreset === "rotate") applyPlaybackMixer();
  if (prevView !== targetView && typeof notePracticeTimeActivity === "function") {
    notePracticeTimeActivity();
  }
  if (targetView === "exercise" || targetView === "warmup") {
    markPracticeStarted();
  }
  if (!options.refreshOnly && typeof recordAchievementEvent === "function" && typeof ACHIEVEMENT_TOOL_VIEWS !== "undefined" && ACHIEVEMENT_TOOL_VIEWS.has(targetView)) {
    recordAchievementEvent({ type: "tool-used", tool: targetView });
  }

  // Beim Starten eines Übungsmoduls wird zunächst das modulspezifische Standardtempo übernommen
  // (Kadenz & Solfège: 120 BPM, übrige Module: defaultBpm), bis der Nutzer im Modul manuell anpasst (außer bei Mix-Direktstart mit eigenem BPM).
  if (targetView === "exercise" && prevView !== "exercise" && !options.preserveBpm && (!options.fromHistory || !state.currentExercise)) {
    const startBpm = getDefaultExerciseBpm(state.settings.mode);
    state.hasManualExerciseBpm = false;
    state.settings.randomBpm = false;
    state.settings.bpm = startBpm;
    state.activeBpm = startBpm;
    const inlineSlider = document.getElementById("inlineBpmSlider");
    if (inlineSlider) inlineSlider.value = startBpm;
  }

  const views = {
    home: document.getElementById("viewHome"),
    tools: document.getElementById("viewTools"),
    category: document.getElementById("viewCategory"),
    paths: document.getElementById("viewPaths"),
    "path-detail": document.getElementById("viewPathDetail"),
    "category-help": document.getElementById("viewCategoryHelp"),
    "exam-setup": document.getElementById("viewExamSetup"),
    "exam-result": document.getElementById("viewExamResult"),
    knowledge: document.getElementById("viewKnowledge"),
    "knowledge-detail": document.getElementById("viewKnowledgeDetail"),
    space: document.getElementById("viewSpace"),
    exercise: document.getElementById("viewExercise"),
    warmup: document.getElementById("viewWarmup"),
    metronome: document.getElementById("viewMetronome"),
    tuner: document.getElementById("viewTuner"),
    freeplay: document.getElementById("viewFreeplay"),
    fretboard: document.getElementById("viewFretboard"),
    circle: document.getElementById("viewCircle"),
    capo: document.getElementById("viewCapo"),
    drone: document.getElementById("viewDrone"),
    transpose: document.getElementById("viewTranspose"),
    "piano-guide": document.getElementById("viewPianoGuide"),
    nashville: document.getElementById("viewNashville")
  };

  finishActiveViewLeave();

  const prevEl = prevView ? views[prevView] : null;
  const nextEl = views[targetView];
  clearLazyViewStatus(prevEl);
  const animDir = options.swipeDir || inferTransitionDirection(prevView, targetView);
  const shouldAnimateLeave = Boolean(
    prevView &&
    prevEl &&
    nextEl &&
    prevEl !== nextEl &&
    animDir &&
    options.animate !== false &&
    !prefersReducedMotion()
  );

  Object.entries(views).forEach(([key, el]) => {
    if (!el) return;
    if (key === targetView) {
      el.classList.remove("hidden", "view-leaving", "view-leave-to-left", "view-leave-to-right");
      if (targetView !== prevView && !options.fromHistory && typeof el.scrollTop === "number") {
        el.scrollTop = 0;
      }
      if (typeof syncHeadFade === "function") syncHeadFade(el);
      return;
    }
    if (shouldAnimateLeave && key === prevView) {
      triggerViewLeaveAnimation(el, animDir);
    } else {
      clearTabEnterAnimation(el);
      el.classList.remove("view-leaving", "view-leave-to-left", "view-leave-to-right");
      el.classList.add("hidden");
    }
  });

  if (nextEl && animDir && options.animate !== false) {
    triggerTabEnterAnimation(nextEl, animDir, { afterLeave: shouldAnimateLeave });
  }

  const isMainTabView = targetView === "home" || targetView === "tools" || targetView === "knowledge" || targetView === "space";
  const activeTab = getTabForView(targetView);
  const showBottomNav = !isTabSwipeBlockedView(targetView);
  const showExerciseDock = targetView === "exercise";
  const showWarmupDock = targetView === "warmup";
  const showAnyBottomBar = showBottomNav || showExerciseDock || showWarmupDock;
  document.getElementById("appBottomBar")?.classList.toggle("hidden", !showAnyBottomBar);
  document.querySelector(".app-shell")?.classList.toggle("has-bottom-bar", showAnyBottomBar);
  document.getElementById("bottomNav")?.classList.toggle("hidden", !showBottomNav);
  document.getElementById("exerciseDockBar")?.classList.toggle("hidden", !showExerciseDock);
  document.getElementById("warmupDockBar")?.classList.toggle("hidden", !showWarmupDock);
  document.getElementById("backBtn")?.classList.toggle("hidden", isMainTabView);
  if (typeof syncExerciseHomeworkButtonVisibility === "function") {
    syncExerciseHomeworkButtonVisibility();
  }
  if (typeof syncCategoryProgressResetButton === "function") {
    syncCategoryProgressResetButton();
  }

  document.querySelectorAll(".nav-tab").forEach(tab => {
    const isCurrent = Boolean(activeTab && tab.dataset.nav === activeTab);
    tab.classList.toggle("active", isCurrent);
    if (isCurrent) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });

  state.updateHeaderSubtext();

  if (prevView === "space" && targetView !== "space" && state.resetConfirmArmed && typeof disarmProfileResetConfirm === "function") {
    disarmProfileResetConfirm();
  }

  const lazyViewMod = VIEW_LAZY_MODULE_MAP[targetView];
  let lazyViewPending = false;
  if (lazyViewMod) {
    if (isLazyModuleLoaded(lazyViewMod)) {
      runLazyModuleInitOnce(lazyViewMod);
    } else {
      lazyViewPending = true;
      loadViewModule(nextEl, targetView, lazyViewMod, viewLoadGen);
    }
  }

  if (targetView === "home") {
    renderHomeProfileGreeting();
    renderHomeQuickMixBar();
    if (typeof tryActivatePendingPwaUpdate === "function") {
      tryActivatePendingPwaUpdate();
    }
    scheduleAppInstallPrompt();
  } else if (targetView === "space") {
    renderProfileAccountView();
    if (isLazyModuleLoaded("custom-theme-editor")) {
      runLazyModuleInitOnce("custom-theme-editor");
    } else {
      ensureLazyModuleLoaded("custom-theme-editor").then((ok) => {
        if (ok && typeof renderCustomThemeSection === "function") renderCustomThemeSection();
      });
    }
    if (isLazyModuleLoaded("exam-review")) {
      runLazyModuleInitOnce("exam-review");
    } else {
      ensureLazyModuleLoaded("exam-review").then((ok) => {
        if (ok && typeof renderExamHistoryCard === "function") renderExamHistoryCard();
      });
    }
  } else if (targetView === "category" && typeof refreshCategoryNodeProgress === "function") {
    refreshCategoryNodeProgress();
  } else if (targetView === "paths" && typeof renderLearningPathsView === "function") {
    renderLearningPathsView();
  } else if (!lazyViewPending && targetView === "knowledge") {
    if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded() && typeof requestKnowledgeLanguage === "function") {
      requestKnowledgeLanguage(state.settings.language);
    } else if (typeof renderKnowledgeHub === "function" && !document.getElementById("articlesNavList")?.children?.length) {
      renderKnowledgeHub();
    }
  } else if (targetView === "path-detail" && typeof renderLearningPathDetailView === "function") {
    if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded() && typeof requestKnowledgeLanguage === "function") {
      requestKnowledgeLanguage(state.settings.language);
    }
    renderLearningPathDetailView();
  } else if (!lazyViewPending && targetView === "exam-result" && typeof renderExamResultView === "function") {
    renderExamResultView();
  } else if (!lazyViewPending && targetView === "warmup" && typeof renderWarmupView === "function") {
    renderWarmupView();
  } else if (!lazyViewPending && targetView === "metronome" && typeof renderMetronomeView === "function") {
    renderMetronomeView();
  } else if (!lazyViewPending && targetView === "tuner" && typeof renderTunerPreviewView === "function") {
    renderTunerPreviewView();
  } else if (!lazyViewPending && targetView === "freeplay" && typeof renderFreeplayView === "function") {
    renderFreeplayView();
  } else if (!lazyViewPending && targetView === "fretboard" && typeof renderFretboardView === "function") {
    renderFretboardView();
  } else if (!lazyViewPending && targetView === "circle" && typeof renderCircleOfFifthsView === "function") {
    renderCircleOfFifthsView();
  } else if (!lazyViewPending && targetView === "capo" && typeof renderCapoView === "function") {
    renderCapoView();
  } else if (!lazyViewPending && targetView === "drone" && typeof renderDroneView === "function") {
    renderDroneView();
  } else if (!lazyViewPending && targetView === "transpose" && typeof renderTransposeView === "function") {
    renderTransposeView();
  } else if (!lazyViewPending && targetView === "piano-guide" && typeof renderPianoGuideView === "function") {
    renderPianoGuideView();
  } else if (!lazyViewPending && targetView === "nashville" && typeof renderNashvilleView === "function") {
    renderNashvilleView();
  }

  if (prevView === "exercise" && targetView !== "exercise" && typeof resetExerciseStreakState === "function") {
    resetExerciseStreakState(null);
  } else if (typeof renderStageStreakUI === "function") {
    renderStageStreakUI();
  }

  if (targetView === "exercise") {
    if (prevView !== "exercise" && !options.fromHistory && typeof resetExerciseStreakState === "function") {
      resetExerciseStreakState(null);
      state.answerSelection = null;
      if (!options.startsFocusDrill) endFocusDrillPairs();
    }
    if (state.exam?.active && !options.skipExamLoad) {
      loadCurrentExamQuestion();
    } else if (!options.fromHistory || !state.currentExercise) {
      generateExercise();
      if (!state.exam?.active && typeof maybeOfferExerciseTutorial === "function") {
        maybeOfferExerciseTutorial(state.currentExercise);
      }
    } else if (state.profileDisplayDirty) {
      renderUI();
    } else if (isCadenceExerciseType(state.currentExercise?.type) && !state.exam?.active) {
      maybeShowCadenceKeyHint(document.getElementById("moduleKeyBtn"));
    }
    state.profileDisplayDirty = false;
    if (state.breakReminder) {
      state.breakReminder.pausedOnBreak = false;
      state.breakReminder.lastActivityWallMs = Date.now();
      startBreakReminderTicker();
    }
  } else {
    stopBreakReminderTicker();
  }

  if (!options.skipHistoryPush && !appHistoryState.isApplying && targetView !== prevView) {
    const secondaryMainTabs = new Set(["tools", "knowledge", "space"]);
    const isMainSwitchBetweenTabs =
      secondaryMainTabs.has(prevView) &&
      secondaryMainTabs.has(targetView) &&
      prevView !== targetView;

    if (isMainSwitchBetweenTabs) {
      replaceAppHistory(null);
    } else {
      pushAppHistory(null);
    }
  }
}


function getProfileUserName(shortForStage = false) {
  const raw = String(state.profile?.name || "").trim();
  if (!raw) return "";
  if (shortForStage && raw.length > 16) {
    const firstWord = raw.split(/\s+/)[0] || raw;
    return firstWord.slice(0, 16);
  }
  return raw;
}

// Die Bubble folgt demselben Ziel wie der Hauptknopf. Kein Rückschluss aus
// Fehlern, Übetagen oder Namen. Die Auswahl lebt nur bis zum nächsten App-Start.
function getHeroQuotePool(mode) {
  const pool = [];
  LAUSCHEBAER_QUOTES.forEach((quote, index) => {
    if (!quote.modes || quote.modes.includes(mode)) pool.push(index);
  });
  return pool;
}

function pickHeroQuote(mode, firstStart, advance = false) {
  const context = (firstStart ? "start:" : "continue:") + mode;
  const changed = context !== state.heroQuoteContext;
  if (!changed && !advance && state.currentQuoteIndex >= 0) return;

  if (changed || !state.heroQuoteRemaining.length) {
    state.heroQuoteRemaining = getHeroQuotePool(mode);
    state.heroQuoteContext = context;
  }

  // Erst begrüßen, danach einen passenden Impuls bevorzugen. Beim Blättern
  // jeden passenden Text nur einmal zeigen, bevor der Vorrat neu beginnt.
  const remaining = state.heroQuoteRemaining;
  if (!remaining.length) return;
  const previous = LAUSCHEBAER_QUOTES[state.currentQuoteIndex];
  const fresh = remaining.filter(i => i !== state.currentQuoteIndex);
  const choices = fresh.length ? fresh : remaining;
  const draw = pool => pool[Math.floor(Math.random() * pool.length)];
  let preferred = [];
  if (changed) {
    const greetings = choices.filter(i => LAUSCHEBAER_QUOTES[i].badge === "hero.welcome");
    const tips = choices.filter(i => LAUSCHEBAER_QUOTES[i].modes);
    // Beim erneuten Öffnen konkurriert eine Begrüßung mit den passenden Tipps.
    // So führt auch eine Übung mit nur einem Tipp nicht immer zum selben Satz.
    if (firstStart || !tips.length) preferred = greetings;
    else if (!previous && greetings.length) preferred = [...tips, draw(greetings)];
    else preferred = tips;
  } else if (previous?.badge === "hero.welcome") {
    preferred = choices.filter(i => LAUSCHEBAER_QUOTES[i].modes);
  }
  if (!preferred.length) {
    preferred = choices.filter(i => LAUSCHEBAER_QUOTES[i].badge !== previous?.badge);
  }
  const next = draw(preferred.length ? preferred : choices);
  remaining.splice(remaining.indexOf(next), 1);
  state.currentQuoteIndex = next;
}

function renderHeroQuote(mode, firstStart, advance = false) {
  if (renderHomeReturnQuote(advance)) {
    renderHomeStaff();
    return;
  }
  const previous = state.currentQuoteIndex;
  pickHeroQuote(mode, firstStart, advance);
  const index = state.currentQuoteIndex;
  const item = getLocalizedQuote(index);
  if (!item) return;
  renderHomeStaff(advance && previous !== index);
  const badgeEl = document.getElementById("quoteCategoryBadge");
  const textEl = document.getElementById("heroQuoteText");
  if (badgeEl) badgeEl.textContent = item.cat;
  if (textEl) textEl.textContent = item.text;
  if (previous !== index) {
    const mood = LAUSCHEBAER_QUOTES[index].badge === "hero.listen" ? "listening" : "idle";
    rotateMascotSlot("heroMascotSvg", mood, { slot: "hero", forceRotate: true, animate: advance });
  }
  if (advance) announceForScreenReader(item.cat + ". " + item.text);
}
