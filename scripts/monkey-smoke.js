/*
 * Deterministisches Browser-Monkey-Fuzzing für Lauscher (nur lokal, wird nie deployt).
 *
 * Treibt die echte App im iframe über geseedete Zufallsfolgen aus:
 *   - schnellen Ansichts- und Moduswechseln (inkl. nachgeladener Module)
 *   - schnellen Doppel-/Mehrfach-Tipps auf Antwort-Schaltflächen
 *   - Modal-Öffnen/-Schließen (inkl. Escape)
 *   - Sprach- und Theme-Wechseln mitten im Zustand
 *   - Hintergrund-Stopps (stopAllAudioSessionsForBackground + visibilitychange)
 *   - Zurück-Navigation (navigateBackFromUI)
 *
 * Nach jedem Schritt werden Kern-Invarianten geprüft:
 *   - keine JS-Fehler (error, unhandledrejection, console.error)
 *   - #viewExercise scrollt nie vertikal (Layout-Regel „feste Höhe“)
 *   - kein horizontaler Überlauf der Seite
 *   - kein sichtbares „NaN“ oder „undefined“ im aktiven Bereich
 *   - keine hängenden Modals oder laufenden Audio-Sitzungen nach dem Aufräumen
 *
 * Start per CLI:
 *   python3 scripts/browser-check.py --monkey
 *   python3 scripts/browser-check.py --monkey --seed 42 --steps 80 --viewport 375x667
 */
"use strict";

(function () {
  // Brücke im App-iframe: legt die globalen const/let-Bindungen für den Monkey frei (CSP verbietet eval)
  if (window.parent !== window && /[?&]monkey=1/.test(location.search)) {
    /* global state, EXERCISE_MODE_REGISTRY, MODAL_BACKDROP_IDS, VIEW_LAZY_MODULE_MAP, isLazyModuleLoaded */
    window.__lauscherMonkeyBridge = {
      get state() { return typeof state !== "undefined" ? state : null; },
      get registry() { return typeof EXERCISE_MODE_REGISTRY !== "undefined" ? EXERCISE_MODE_REGISTRY : null; },
      get modals() { return typeof MODAL_BACKDROP_IDS !== "undefined" ? MODAL_BACKDROP_IDS : null; },
      get lazyMap() { return typeof VIEW_LAZY_MODULE_MAP !== "undefined" ? VIEW_LAZY_MODULE_MAP : null; },
      isLazyLoaded(name) { return typeof isLazyModuleLoaded === "function" ? isLazyModuleLoaded(name) : true; }
    };
    return;
  }

  const DEFAULT_OPTS = {
    seed: 1,
    steps: 45,
    viewports: [[375, 667], [667, 300]],
    langs: ["de", "en"],
    settleMs: 120,
    keepFrame: false
  };

  const VIEWS = [
    "home", "category", "exercise", "tools", "knowledge", "space", "paths",
    "warmup", "metronome", "tuner", "freeplay", "fretboard", "circle",
    "capo", "drone", "transpose", "piano-guide", "nashville"
  ];
  const SAFE_MODALS = ["settings", "about", "practiceMix", "savedExercises", "homeworkShare"];

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function makeRng(seed) {
    let a = (Number(seed) >>> 0) || 1;
    const next = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    next.int = (min, max) => min + Math.floor(next() * (max - min + 1));
    next.pick = (arr) => arr[next.int(0, arr.length - 1)];
    return next;
  }

  function snapshotStorage() {
    const snap = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /^lausche/.test(k)) snap[k] = localStorage.getItem(k);
      }
    } catch (_e) {}
    return snap;
  }

  function restoreStorage(snap) {
    try {
      const current = [];
      for (let i = 0; i < localStorage.length; i++) current.push(localStorage.key(i));
      current.filter((k) => k && /^lausche/.test(k) && !(k in snap)).forEach((k) => localStorage.removeItem(k));
      Object.entries(snap).forEach(([k, v]) => localStorage.setItem(k, v));
    } catch (_e) {}
  }

  function hookErrors(w, sink) {
    w.addEventListener("error", (e) => sink.push(String(e.message || e.error || "error")));
    w.addEventListener("unhandledrejection", (e) => sink.push("unhandledrejection: " + String(e.reason?.message || e.reason)));
    const origError = w.console.error.bind(w.console);
    w.console.error = (...args) => {
      sink.push(args.map((a) => (a && a.message) || String(a)).join(" ").slice(0, 220));
      origError(...args);
    };
  }

  async function waitForApp(w, timeoutMs = 20000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      try {
        if (w.document.readyState === "complete" && typeof w.switchView === "function" && w.document.getElementById("viewExercise")) {
          if (typeof w.loadExerciseScripts === "function") await w.loadExerciseScripts();
          if (!w.__lauscherMonkeyBridge) {
            const s = w.document.createElement("script");
            s.src = "scripts/monkey-smoke.js";
            w.document.head.append(s);
            const t1 = Date.now();
            while (!w.__lauscherMonkeyBridge && Date.now() - t1 < 5000) await sleep(80);
          }
          if (w.__lauscherMonkeyBridge?.state && w.__lauscherMonkeyBridge?.registry && typeof w.generateExercise === "function") {
            await sleep(400);
            return true;
          }
        }
      } catch (_e) {}
      await sleep(120);
    }
    return false;
  }

  function dismissOverlays(w) {
    const d = w.document;
    ["welcomeOnboarding", "startupSplash"].forEach((id) => d.getElementById(id)?.remove());
    const st = w.__lauscherMonkeyBridge.state;
    if (st?.profile) {
      st.profile.exerciseTutorials = false;
      if (!st.profile.singVoiceRange) st.profile.singVoiceRange = "mixed";
    }
    w.closeTransientPopovers?.();
    const tut = d.getElementById("exerciseTutorialBackdrop");
    if (tut) tut.classList.add("hidden");
  }

  function checkInvariants(w, { viewportLabel, step, action, errors, startErrCount }) {
    const problems = [];
    if (errors.length > startErrCount) {
      problems.push(...errors.slice(startErrCount).map((e) => `Konsole: ${e}`));
    }
    const d = w.document;
    const st = w.__lauscherMonkeyBridge.state;

    // 1) Kein horizontaler Überlauf
    const overflowX = d.documentElement.scrollWidth - w.innerWidth;
    if (overflowX > 2) problems.push(`horizontaler Überlauf (+${Math.round(overflowX)} px)`);

    // 2) #viewExercise scrollt nie vertikal (wenn sichtbar und kein Modal darüber liegt)
    const exView = d.getElementById("viewExercise");
    const openModal = typeof w.getOpenModalName === "function" ? w.getOpenModalName() : null;
    if (exView && !exView.classList.contains("hidden") && !openModal && !exView.classList.contains("fit-overflow")) {
      const card = d.getElementById("exerciseModuleCard");
      const popovers = card ? [...card.querySelectorAll(":scope > .module-inline-popover:not(.hidden)")] : [];
      popovers.forEach((p) => { p.style.display = "none"; });
      const overflowY = exView.scrollHeight - exView.clientHeight;
      popovers.forEach((p) => { p.style.display = ""; });
      if (overflowY > 3) problems.push(`#viewExercise scrollt vertikal (+${Math.round(overflowY)} px, Modus ${st?.settings?.mode})`);
    }

    // 3) Kein sichtbares NaN/undefined im aktuellen View
    const activeId = st?.currentView
      ? "view" + st.currentView.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("")
      : null;
    const activeEl = activeId ? d.getElementById(activeId) : null;
    if (activeEl && !activeEl.classList.contains("hidden")) {
      const txt = activeEl.innerText || "";
      if (/\b(?:NaN|undefined)\b/.test(txt)) {
        const hit = txt.match(/.{0,25}\b(?:NaN|undefined)\b.{0,25}/)?.[0] || "";
        problems.push(`kaputter Text (${st.currentView}): „${hit.trim()}“`);
      }
    }

    if (problems.length) {
      return { viewport: viewportLabel, step, action, problems: problems.join(" · ") };
    }
    return null;
  }

  async function waitLazyIfNeeded(w, view) {
    const lazy = w.__lauscherMonkeyBridge.lazyMap?.[view];
    if (!lazy) return;
    for (let i = 0; i < 40 && !w.__lauscherMonkeyBridge.isLazyLoaded(lazy); i++) await sleep(50);
  }

  window.runLauscherMonkey = async function runLauscherMonkey(userOpts = {}) {
    const opts = { ...DEFAULT_OPTS, ...userOpts };
    const total = opts.viewports.length * opts.steps;
    const report = {
      status: "running",
      seed: opts.seed,
      done: 0,
      total,
      current: "",
      failures: [],
      history: [],
      summary: "",
      fatal: null
    };
    window.__lauscherMonkey = report;

    const savedStorage = snapshotStorage();
    const rng = makeRng(opts.seed);
    let frame = null;

    try {
      for (const [vw, vh] of opts.viewports) {
        const viewportLabel = `${vw}x${vh}`;
        if (frame) frame.remove();
        localStorage.setItem("lauschebaer_visual_prefs_v1", JSON.stringify({ onboardingDone: true }));
        frame = document.createElement("iframe");
        frame.style.cssText = `position:fixed;top:0;left:0;width:${vw}px;height:${vh}px;border:0;z-index:999999;background:#fff;`;
        frame.src = `index.html?monkey=1&v=${Date.now()}`;
        document.body.append(frame);

        const w = frame.contentWindow;
        const errors = [];
        hookErrors(w, errors);

        const ready = await waitForApp(w);
        if (!ready) {
          report.fatal = `App im iframe (${viewportLabel}) nicht rechtzeitig bereit`;
          report.status = "error";
          return report;
        }
        dismissOverlays(w);

        const st = w.__lauscherMonkeyBridge.state;
        const registryEntries = Object.entries(w.__lauscherMonkeyBridge.registry).filter(([, spec]) => spec.kind === "mix");
        const modalIds = w.__lauscherMonkeyBridge.modals || {};
        const availableModals = SAFE_MODALS.filter((m) => m in modalIds);

        for (let step = 0; step < opts.steps; step++) {
          const startErrCount = errors.length;
          const r = rng();
          let action = "";

          if (r < 0.28) {
            // Ansichtswechsel (inkl. Lazy-Module)
            const view = rng.pick(VIEWS);
            action = `switchView(${view})`;
            w.setModalVisibility?.(null);
            w.switchView(view, { animate: false });
            await waitLazyIfNeeded(w, view);
          } else if (r < 0.56) {
            // Zufälliger Übungsmodus + Stufe
            const [mode, spec] = rng.pick(registryEntries);
            const level = rng.pick(spec.levels);
            action = `exercise(${mode}@L${level})`;
            w.setModalVisibility?.(null);
            st.settings.mode = mode;
            const key = typeof w.getExerciseModeLevelSettingKey === "function" ? w.getExerciseModeLevelSettingKey(mode) : null;
            if (key) st.settings[key] = level;
            w.switchView("exercise", { animate: false });
            w.generateExercise();
            w.fitExerciseLayout?.(true);
          } else if (r < 0.74) {
            // Doppel-/Mehrfach-Tipp auf echte sichtbare Antwort-Buttons
            action = "doubleTapAnswer";
            if (st.currentView !== "exercise" || !st.currentExercise) {
              const [mode, spec] = rng.pick(registryEntries);
              st.settings.mode = mode;
              const key = typeof w.getExerciseModeLevelSettingKey === "function" ? w.getExerciseModeLevelSettingKey(mode) : null;
              if (key) st.settings[key] = rng.pick(spec.levels);
              w.switchView("exercise", { animate: false });
              w.generateExercise();
            }
            const btns = [...w.document.querySelectorAll("#answerArea button:not(:disabled)")].filter((b) => b.offsetParent !== null);
            if (btns.length > 0) {
              const taps = rng.int(1, 3);
              for (let k = 0; k < taps; k++) {
                rng.pick(btns).click();
                await sleep(15);
              }
            }
            w.fitExerciseLayout?.(false);
          } else if (r < 0.84 && availableModals.length > 0) {
            // Modal öffnen und wieder per Escape / null schließen
            const modal = rng.pick(availableModals);
            action = `modal(${modal})`;
            w.setModalVisibility?.(modal);
            await sleep(40);
            if (rng() < 0.5) {
              w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
              await sleep(30);
            }
            w.setModalVisibility?.(null);
          } else if (r < 0.91) {
            // Zurück-Navigation
            action = "navigateBack";
            w.navigateBackFromUI?.();
          } else if (r < 0.96) {
            // Hintergrund-Stopp & Sichtbarkeitswechsel
            action = "backgroundStop";
            w.stopAllAudioSessionsForBackground?.();
            w.document.dispatchEvent(new w.Event("visibilitychange"));
            if (st.isPlaying) {
              report.failures.push({ viewport: viewportLabel, step, action, problems: "Audio läuft nach Hintergrund-Stopp weiter" });
            }
          } else {
            // Sprache oder Theme mitten im Lauf wechseln
            if (rng() < 0.5) {
              const lang = rng.pick(opts.langs);
              action = `lang(${lang})`;
              st.settings.language = lang;
              w.applyLanguage?.();
            } else {
              const theme = rng.pick(["klassik", "nacht", "wald"]);
              action = `theme(${theme})`;
              st.settings.theme = theme;
              w.applyTheme?.();
            }
            if (st.currentView === "exercise") w.fitExerciseLayout?.(true);
          }

          await sleep(opts.settleMs);
          report.current = `${viewportLabel} #${step + 1}/${opts.steps} ${action}`;
          report.history.push(`${viewportLabel}#${step}:${action}`);
          if (report.history.length > 200) report.history.shift();

          const finding = checkInvariants(w, { viewportLabel, step, action, errors, startErrCount });
          if (finding) report.failures.push(finding);
          report.done++;
        }

        // Sauberer Abschluss auf der Startseite
        const endErrStart = errors.length;
        w.setModalVisibility?.(null);
        w.stopAllAudioSessionsForBackground?.();
        w.switchView("home", { animate: false });
        await sleep(150);
        if (w.getOpenModalName?.() !== null) {
          report.failures.push({ viewport: viewportLabel, step: opts.steps, action: "cleanup", problems: `Modal hängt offen: ${w.getOpenModalName()}` });
        }
        if (st.isPlaying) {
          report.failures.push({ viewport: viewportLabel, step: opts.steps, action: "cleanup", problems: "Audio-Sitzung nach Aufräumen noch aktiv" });
        }
        if (errors.length > endErrStart) {
          report.failures.push({ viewport: viewportLabel, step: opts.steps, action: "cleanup", problems: "Konsole: " + errors.slice(endErrStart).join(" · ") });
        }
      }

      report.status = "done";
      report.summary = `Monkey-Fuzz (Seed ${opts.seed}): ${report.done}/${report.total} Schritte in ${opts.viewports.map((v) => v.join("x")).join(", ")} · ${report.failures.length} Befunde`;
      return report;
    } catch (err) {
      report.fatal = String(err && err.stack || err);
      report.status = "error";
      report.summary = `Monkey-Fuzz Abbruch: ${err && err.message || err}`;
      return report;
    } finally {
      if (frame && !opts.keepFrame) frame.remove();
      restoreStorage(savedStorage);
    }
  };
})();
