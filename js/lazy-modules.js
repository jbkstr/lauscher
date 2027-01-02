// Nachladen: Teile der App, die erst beim Öffnen ihrer Ansicht geladen werden
"use strict";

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
  "qr-decoder": {
    check: () => typeof jsQR === "function"
  },
  "qr-scanner": {
    deps: ["qr-decoder"],
    check: () => typeof startQrScan === "function"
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
    deps: ["nashville", "freeplay"], // Akkordfelder und Tonnamen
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
  "knowledge-demos": {
    check: () => typeof bindKnowledgeAudioButtons === "function"
  },
  "knowledge-figures": {
    check: () => typeof registerKnowledgeFigure === "function"
  },
  "knowledge-figures-chords": {
    deps: ["knowledge-figures"],
    check: () => typeof CHORD_LEXICON_SYMBOLS !== "undefined"
  },
  "knowledge-figures-timeline": {
    deps: ["knowledge-figures"],
    check: () => typeof buildFigureTimelineSVG === "function"
  },
  "knowledge-figures-vocals": {
    deps: ["knowledge-figures-timeline"],
    check: () => typeof buildVoicePathSVG === "function"
  },
  "knowledge-figures-sing-and-play": {
    deps: ["knowledge-figures-timeline"],
    check: () => typeof SING_PLAY_SYLLABLES !== "undefined"
  },
  "knowledge-figures-arranging": {
    deps: ["knowledge-figures-timeline"],
    check: () => typeof ARRANGING_STYLES !== "undefined"
  },
  "knowledge-figures-sound": {
    deps: ["knowledge-figures"],
    check: () => typeof buildFigureBeatsSVG === "function"
  },
  "knowledge-figures-physics": {
    deps: ["knowledge-figures-sound", "knowledge-demos"],
    check: () => typeof PHYSICS_SPECTRUM_PROFILES !== "undefined"
  },
  "knowledge-figures-intonation": {
    deps: ["knowledge-figures-sound", "knowledge-demos"],
    check: () => typeof INTONATION_RATIOS !== "undefined"
  },
  "knowledge-figures-production": {
    deps: ["knowledge-figures-sound", "knowledge-figures-physics", "knowledge-demos"],
    check: () => typeof PRODUCTION_FILTERS !== "undefined"
  },
  "knowledge-figures-cadences": {
    deps: ["knowledge-figures"],
    check: () => typeof CADENCE_FIGURE_VOICES !== "undefined"
  },
  "knowledge-figures-lines": {
    deps: ["knowledge-figures-cadences"],
    check: () => typeof parseFigureLine === "function"
  },
  "knowledge-figures-scales": {
    deps: ["knowledge-figures"],
    check: () => typeof SCALE_FIGURE_INTERVALS !== "undefined"
  },
  "knowledge-figures-keys": {
    deps: ["knowledge-figures"],
    check: () => typeof getFigureKey === "function"
  },
  "knowledge-figures-rhythm": {
    deps: ["knowledge-figures"],
    check: () => typeof RHYTHM_FIGURE_METERS !== "undefined"
  },
  "knowledge-figures-notation": {
    deps: ["knowledge-figures-rhythm"],
    check: () => typeof NOTATION_FIGURE_LINES !== "undefined"
  },
  "knowledge-figures-marks": {
    deps: ["knowledge-figures"],
    check: () => typeof MARK_FIGURE_ROWS !== "undefined"
  },
  "knowledge-figures-tablature": {
    deps: ["knowledge-figures-rhythm"],
    check: () => typeof TAB_FIGURE_SIGNS !== "undefined"
  },
  "guide-figures": {
    deps: ["knowledge-figures", "knowledge-demos"],
    check: () => typeof registerGuideLayout === "function"
  },
  "guide-figures-harmony": {
    deps: ["guide-figures", "knowledge-figures-scales"],
    check: () => typeof GUIDE_INTERVAL_TASKS !== "undefined"
  },
  "guide-figures-chords": {
    deps: ["guide-figures"],
    check: () => typeof GUIDE_CHORD_TASKS !== "undefined"
  },
  "guide-figures-scales": {
    deps: ["guide-figures", "knowledge-figures-scales"],
    check: () => typeof GUIDE_MODE_TASKS !== "undefined"
  },
  "guide-figures-rhythm": {
    deps: ["guide-figures", "knowledge-figures-rhythm"],
    check: () => typeof GUIDE_RHYTHM_TASKS !== "undefined"
  },
  "guide-figures-warmup": {
    deps: ["guide-figures", "knowledge-figures-rhythm", "warmup"],
    check: () => typeof GUIDE_WARMUP_STEPS !== "undefined"
  },
  "guide-figures-tablature": {
    deps: ["guide-figures"],
    check: () => typeof GUIDE_TAB_TASKS !== "undefined"
  },
  "guide-figures-tab-exercises": {
    deps: ["guide-figures-tablature", "knowledge-figures-tablature"],
    check: () => typeof GUIDE_TAB_EAR_TASKS !== "undefined"
  },
  "guide-figures-notation": {
    deps: ["guide-figures", "knowledge-figures-notation"],
    check: () => typeof GUIDE_NOTATION_TASKS !== "undefined"
  },
  "guide-figures-production": {
    deps: ["guide-figures", "knowledge-figures-sound"],
    check: () => typeof GUIDE_MIX_TASKS !== "undefined"
  },
  "knowledge-ui": {
    deps: [
      "knowledge-demos", "knowledge-figures-chords", "knowledge-figures-scales", "knowledge-figures-cadences",
      "knowledge-figures-lines", "knowledge-figures-keys", "knowledge-figures-rhythm", "knowledge-figures-notation",
      "knowledge-figures-marks", "knowledge-figures-tablature", "knowledge-figures-vocals", "knowledge-figures-sing-and-play",
      "knowledge-figures-arranging", "knowledge-figures-physics", "knowledge-figures-intonation", "knowledge-figures-production"
    ],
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

// ---------- Übungs-Skripte: gleich nach dem Start ----------
// Platzhalter in index.html: script[type="text/plain"][data-lazy-group="exercises"][data-lazy-src="PFAD"]
// Startseite und Einführung brauchen diese Dateien nicht. Sie laden direkt danach von selbst, in der Reihenfolge von index.html.
// Ein Tipp, der früher kommt, wartet so lange und wird dann nachgeholt: Kein Aufrufer muss wissen, dass etwas fehlt.
// Im Mobile-Bundle und in den Logik-Tests sind die Dateien schon da, dann gilt alles sofort als geladen.

const EXERCISE_SCRIPTS_SELECTOR = 'script[data-lazy-group="exercises"][data-lazy-src]';
const EXERCISE_SCRIPTS_RETRY_MS = Object.freeze([1000, 3000, 8000]);
const EXERCISE_WAIT_NOTICE_MS = 600;
// Diese Klicks brauchen keine Übung: Sprachwahl, Startbildschirm und Links auf andere Seiten
const EXERCISE_WAIT_EXEMPT_SELECTOR = '[data-welcome-lang], #startupSplash, a[href]:not([href^="#"])';

let _exerciseScriptsDone = false;
let _exerciseScriptsLoad = null;
const _exerciseScriptsCallbacks = [];
let _heldExerciseClick = null;

function areExerciseScriptsReady() {
  if (!_exerciseScriptsDone && document.readyState !== "loading" && !document.querySelector(EXERCISE_SCRIPTS_SELECTOR)) {
    _exerciseScriptsDone = true;
  }
  return _exerciseScriptsDone;
}

/** Ruft fn auf, sobald die Übungs-Skripte da sind. Sind sie es schon, sofort. */
function whenExerciseScriptsReady(fn) {
  if (areExerciseScriptsReady()) fn();
  else _exerciseScriptsCallbacks.push(fn);
}

let _exerciseScriptsTry = 0;

/** Holt eine Datei, ohne sie auszuführen. Ergebnis: true, wenn sie da ist. */
function preloadExerciseScript(src) {
  return new Promise((resolve) => {
    const link = document.createElement("link");
    if (!link.relList?.supports?.("preload")) {
      resolve(true); // Dann lädt sie erst beim Ausführen
      return;
    }
    link.rel = "preload";
    link.as = "script";
    link.href = src;
    link.onload = () => resolve(true);
    link.onerror = () => {
      link.remove();
      resolve(false);
    };
    document.head.appendChild(link);
  });
}

/**
 * Ergebnis: die Adresse, unter der die Datei da ist, sonst null. Jeder neue Versuch braucht eine eigene Adresse: Chrome merkt
 * sich ein gescheitertes Vorladen und meldet dieselbe Adresse bis zum Neuladen der Seite als Fehler, ohne das Netz zu fragen.
 */
async function preloadExerciseScriptWithRetry(src) {
  const first = _exerciseScriptsTry ? `${src}?retry=${_exerciseScriptsTry}` : src;
  if (await preloadExerciseScript(first)) return first;
  for (const delay of EXERCISE_SCRIPTS_RETRY_MS) {
    await new Promise((resolve) => setTimeout(resolve, delay));
    _exerciseScriptsTry += 1;
    const url = `${src}?retry=${_exerciseScriptsTry}`;
    if (await preloadExerciseScript(url)) return url;
  }
  return null;
}

/** async = false: Der Browser hält die Reihenfolge ein, auch wenn alle auf einmal eingefügt werden. */
function runExerciseScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.async = false;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    script.src = src;
    document.head.appendChild(script);
  });
}

/**
 * Holt erst alle Dateien und führt sie dann zusammen in der Reihenfolge von index.html aus. So läuft nie eine Datei, deren
 * Vorgängerin fehlt. Fehlt eine auch nach den Wiederholungen, läuft keine, und der nächste Tipp versucht es neu.
 * Alle zusammen statt einzeln nacheinander: Sonst kostet jede Datei einen Bildwechsel, auf dem Handy fast eine Sekunde.
 * Ergebnis: true, wenn alles geladen ist.
 */
function loadExerciseScripts() {
  if (areExerciseScriptsReady()) return Promise.resolve(true);
  if (_exerciseScriptsLoad) return _exerciseScriptsLoad;
  _exerciseScriptsLoad = (async () => {
    const placeholders = [...document.querySelectorAll(EXERCISE_SCRIPTS_SELECTOR)];
    const sources = placeholders.map((el) => el.getAttribute("data-lazy-src"));
    const fetched = await Promise.all(sources.map(preloadExerciseScriptWithRetry));
    if (fetched.includes(null)) {
      _exerciseScriptsTry += 1;
      return false;
    }
    const ran = await Promise.all(fetched.map(runExerciseScript));
    // Schon ausgeführte Dateien dürfen kein zweites Mal laufen (const), nur fehlende bleiben als Platzhalter stehen
    placeholders.forEach((el, i) => { if (ran[i]) el.remove(); });
    if (ran.includes(false)) {
      _exerciseScriptsTry += 1;
      return false;
    }
    _exerciseScriptsDone = true;
    _exerciseScriptsCallbacks.splice(0).forEach((fn) => {
      try {
        fn();
      } catch (err) {
        console.warn("Übungs-Skripte, Nachstart:", err);
      }
    });
    return true;
  })().finally(() => {
    _exerciseScriptsLoad = null;
  });
  return _exerciseScriptsLoad;
}

/**
 * Muss der Start auf die Übungs-Skripte warten? Ja, wenn er gleich in eine Übung oder einen geteilten Link führt oder die
 * zuletzt geübte Art in einer dieser Dateien steckt. Alle anderen sehen die Startseite früher.
 */
function needsExerciseScriptsAtStart() {
  if (areExerciseScriptsReady()) return false;
  if (window.Capacitor || window.location.hash || window.location.search) return true;
  try {
    if (sessionStorage.getItem(EXAM_SESSION_STORAGE_KEY)) return true;
  } catch (_) {}
  if (typeof getExerciseModeHandler(state.settings.mode, "generate") !== "function") return true;
  try {
    // Beschreibung der obersten Zeile auf der Startseite (updateQuickStartLabel in js/state.js)
    const step = getHomeFirstPathStep()?.step;
    if (step) getLearningPathStepSub(step);
    state.getModeSummaryText(false);
    return false;
  } catch (_) {
    return true;
  }
}

function holdClickForExerciseScripts(event) {
  if (areExerciseScriptsReady()) return;
  const target = event.target;
  if (!target?.closest || target.closest(EXERCISE_WAIT_EXEMPT_SELECTOR)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  // Nur dieser echte Tipp darf auf dem iPhone den Ton freigeben, der nachgeholte nicht mehr
  if (typeof unlockWebAudioSync === "function") unlockWebAudioSync();
  const isFirst = !_heldExerciseClick;
  // Bei mehreren Tipps zählt der letzte. Ein Symbol im Knopf (SVG) hat kein click(), dann das Element darum herum
  _heldExerciseClick = typeof target.click === "function" ? target : target.closest("svg")?.parentElement;
  if (!isFirst) return;
  const notice = setTimeout(() => {
    if (typeof showAppToast === "function") showAppToast(tr("Ansicht wird geladen…", "Loading view…"));
  }, EXERCISE_WAIT_NOTICE_MS);
  const parsed = document.readyState === "loading"
    ? new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }))
    : Promise.resolve();
  parsed.then(loadExerciseScripts).then((ok) => new Promise((resolve) => {
    setTimeout(() => resolve(ok), 0); // Wartet der Start selbst auf die Skripte (app.js), ist er jetzt durch
  })).then((ok) => {
    clearTimeout(notice);
    const held = _heldExerciseClick;
    _heldExerciseClick = null;
    if (!ok) showAppToast(tr("Die Ansicht konnte nicht geladen werden.", "This view could not be loaded."), "error");
    else if (held?.isConnected) held.click();
  });
}

function activateLazyStylesheets(force = false) {
  if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") return;
  const deferUntilLoaded = !force && Boolean(document.documentElement?.hasAttribute?.("data-first-run"));
  document.querySelectorAll('link[rel="stylesheet"][data-lazy-css]').forEach((link) => {
    if (link.media === "all") return;
    if (!deferUntilLoaded || link.sheet) {
      link.media = "all";
      return;
    }
    if (!link._lazyCssBound) {
      link._lazyCssBound = true;
      link.addEventListener("load", () => { link.media = "all"; }, { once: true });
      link.addEventListener("error", () => { link.media = "all"; }, { once: true });
    }
  });
}

if (typeof window !== "undefined") {
  window.addEventListener?.("click", holdClickForExerciseScripts, true);
  if (document.readyState === "loading") {
    document.addEventListener?.("DOMContentLoaded", activateLazyStylesheets, { once: true });
  } else {
    activateLazyStylesheets();
  }
}
