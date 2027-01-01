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
