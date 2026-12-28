/**
 * Lauscher • Einstiegspunkt: DOMContentLoaded-Initialisierung & PWA-Registrierung
 * Die Fachmodule liegen in js/*.js und werden in index.html in fester Reihenfolge geladen.
 */

// Fallback-Klasse für ältere Browser ohne CSS-Container-Queries (z. B. iOS 15)
"use strict";

try {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function" || !CSS.supports("container-type: size")) {
    document.documentElement?.classList?.add("no-container-queries");
  }
} catch (_) {}

// Zeigt nach einer automatischen Web-App-Aktualisierung kurz einen Hinweis-Toast („Auf Version … aktualisiert.“).
// Auf false setzen, damit Updates künftig völlig still im Hintergrund laufen.
const PWA_UPDATE_TOAST_ENABLED = true;
const PWA_UPDATE_TOAST_KEY = "lauscher_pwa_updated_v1";
const PWA_UPDATE_RELOAD_GUARD_KEY = "lauscher_pwa_reload_at_v1";
const PWA_UPDATE_RELOAD_GUARD_MS = 10000;
const PWA_UPDATE_CHECK_COOLDOWN_MS = 5 * 60 * 1000;

const _pwaUpdateState = {
  registration: null,
  pendingWorker: null,
  reloadInFlight: false,
  lastCheckAt: 0,
  hadControllerAtBoot: false,
  listenersBound: false
};

function canApplyPwaUpdateNow() {
  if (isHearingComparisonActive()) return false;
  if (typeof isMusicalEncorePlaying === "function" && isMusicalEncorePlaying()) return false;
  if (typeof isClosingMusicActive === "function" && isClosingMusicActive()) return false;
  if (typeof isListeningPauseActive === "function" && isListeningPauseActive()) return false;
  if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return false;
  if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) return false;
  if (typeof _openMixMenuId !== "undefined" && _openMixMenuId) return false;
  if (typeof _openProfileDropdownKey !== "undefined" && _openProfileDropdownKey) return false;
  if (typeof state !== "undefined" && state) {
    if (state.currentView && state.currentView !== "home") return false;
    if (state.exam?.active || state.dailyRound?.active || state.practiceMix?.active) return false;
    if (state.listenOnly?.active) return false;
    if (state.isPlaying || state.currentExercise?.pulseSession || state.metronome?.running) return false;
  }
  if (typeof _tuner === "object" && _tuner && (_tuner.running || _tuner.starting)) return false;
  if (typeof audioEngine !== "undefined" && typeof audioEngine?.isDroneGeneratorRunning === "function" && audioEngine.isDroneGeneratorRunning()) {
    return false;
  }
  if (typeof audioEngine !== "undefined" && audioEngine?.activeStudioMixSession && !audioEngine.activeStudioMixSession.stopped) {
    return false;
  }
  if (typeof document !== "undefined") {
    const onboarding = document.getElementById("welcomeOnboarding");
    if (onboarding && !onboarding.classList.contains("hidden")) return false;
    const toast = document.getElementById("appToast");
    if (toast && toast.classList.contains("is-visible") && toast.classList.contains("has-action")) return false;
    if (typeof document.querySelector === "function" && document.querySelector(".modal-backdrop:not(.modal-hidden)")) {
      return false;
    }
  }
  try {
    if (typeof sessionStorage !== "undefined") {
      const lastReload = Number(sessionStorage.getItem(PWA_UPDATE_RELOAD_GUARD_KEY) || 0);
      if (lastReload > 0 && Date.now() - lastReload < PWA_UPDATE_RELOAD_GUARD_MS) {
        return false;
      }
    }
  } catch (_) {}
  return true;
}

function tryActivatePendingPwaUpdate() {
  const waiting = _pwaUpdateState.pendingWorker || _pwaUpdateState.registration?.waiting || null;
  if (!waiting) return false;
  if (typeof navigator === "undefined" || !navigator.serviceWorker?.controller) return false;
  if (!canApplyPwaUpdateNow()) return false;
  _pwaUpdateState.pendingWorker = null;
  try {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem(PWA_UPDATE_RELOAD_GUARD_KEY, String(Date.now()));
      if (PWA_UPDATE_TOAST_ENABLED) {
        sessionStorage.setItem(PWA_UPDATE_TOAST_KEY, "1");
      }
    }
  } catch (_) {}
  try {
    waiting.postMessage({ type: "SKIP_WAITING" });
    return true;
  } catch (_) {
    return false;
  }
}

function showPendingPwaUpdatedNotice() {
  let flag = null;
  try {
    if (typeof sessionStorage !== "undefined") {
      flag = sessionStorage.getItem(PWA_UPDATE_TOAST_KEY);
      if (flag) sessionStorage.removeItem(PWA_UPDATE_TOAST_KEY);
    }
  } catch (_) {}
  if (!flag || !PWA_UPDATE_TOAST_ENABLED) return;
  setTimeout(() => {
    if (typeof showAppToast !== "function") return;
    const ver = (typeof LAUSCHER_VERSION !== "undefined" && LAUSCHER_VERSION?.name) ? LAUSCHER_VERSION.name : "";
    const msg = ver
      ? tf("Auf Version {ver} aktualisiert.", "Updated to version {ver}.", { ver }, {
          fr: "Mis à jour vers la version {ver}.",
          es: "Actualizado a la versión {ver}.",
          it: "Aggiornato alla versione {ver}.",
          nl: "Bijgewerkt naar versie {ver}.",
          da: "Opdateret til version {ver}.",
          no: "Oppdatert til versjon {ver}.",
          pl: "Zaktualizowano do wersji {ver}.",
          cs: "Aktualizováno na verzi {ver}.",
          tr: "{ver} sürümüne güncellendi.",
          uk: "Оновлено до версії {ver}.",
          ur: "ورژن {ver} پر اپ ڈیٹ ہو گیا۔",
          ar: "تم التحديث إلى الإصدار {ver}.",
          sv: "Uppdaterad till version {ver}.",
          el: "Έγινε ενημέρωση στην έκδοση {ver}.",
          fi: "Päivitetty versioon {ver}.",
          pt: "Atualizado para a versão {ver}.",
          ja: "バージョン{ver}に更新しました。",
          ko: "버전 {ver}(으)로 업데이트했어요.",
          hu: "Frissítve a(z) {ver} verzióra."
        })
      : tr("Neue Version geladen.", "Updated to the latest version.", {
          fr: "Nouvelle version chargée.",
          es: "Nueva versión cargada.",
          it: "Nuova versione caricata.",
          nl: "Nieuwe versie geladen.",
          da: "Ny version indlæst.",
          no: "Ny versjon lastet inn.",
          pl: "Załadowano nową wersję.",
          cs: "Nová verze načtena.",
          tr: "Yeni sürüm yüklendi.",
          uk: "Завантажено нову версію.",
          ur: "نیا ورژن لوڈ ہو گیا۔",
          ar: "تم تحميل الإصدار الجديد.",
          sv: "Ny version laddad.",
          el: "Φορτώθηκε η νέα έκδοση.",
          fi: "Uusi versio ladattu.",
          pt: "Nova versão carregada.",
          ja: "最新版に更新しました。",
          ko: "최신 버전으로 업데이트했어요.",
          hu: "Betöltődött az új verzió."
        });
    showAppToast(msg, "success", 3600);
  }, 700);
}

function initPwaServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  if (typeof window === "undefined" || !window.location) return;
  try {
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) {
      return;
    }
  } catch (_) {}
  const proto = window.location.protocol;
  const host = window.location.hostname;
  const isLocal = host === "localhost" || host === "127.0.0.1" || host === "[::1]";
  if (proto !== "https:" && !(proto === "http:" && isLocal)) return;

  showPendingPwaUpdatedNotice();

  const queueWaitingWorker = (worker) => {
    if (!worker) return;
    _pwaUpdateState.pendingWorker = worker;
    tryActivatePendingPwaUpdate();
  };

  if (!_pwaUpdateState.listenersBound) {
    _pwaUpdateState.listenersBound = true;
    _pwaUpdateState.hadControllerAtBoot = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!_pwaUpdateState.hadControllerAtBoot || _pwaUpdateState.reloadInFlight) return;
      _pwaUpdateState.reloadInFlight = true;
      window.location.reload();
    });

    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState !== "visible") return;
        const reg = _pwaUpdateState.registration;
        if (!reg) return;
        if (reg.waiting) {
          queueWaitingWorker(reg.waiting);
          return;
        }
        const now = Date.now();
        if (now - _pwaUpdateState.lastCheckAt >= PWA_UPDATE_CHECK_COOLDOWN_MS) {
          _pwaUpdateState.lastCheckAt = now;
          reg.update().catch(() => {});
        }
      });
    }
  }

  const register = () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((reg) => {
      _pwaUpdateState.registration = reg;
      _pwaUpdateState.lastCheckAt = Date.now();

      if (reg.waiting && navigator.serviceWorker.controller) {
        queueWaitingWorker(reg.waiting);
      }

      reg.addEventListener("updatefound", () => {
        const installing = reg.installing;
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" && navigator.serviceWorker.controller) {
            queueWaitingWorker(reg.waiting || installing);
          }
        });
      });

      reg.update().catch(() => {});

      // Aktives Wissenspaket & Rechtstexte nach SW-Aktivierung im Runtime-Cache sichern, damit auch
      // schon nach dem allerersten Online-Besuch der komplette Wissens-Hub offline bereitsteht.
      if (navigator.serviceWorker.ready && typeof navigator.serviceWorker.ready.then === "function") {
        navigator.serviceWorker.ready.then((readyReg) => {
          const worker = readyReg?.active;
          if (!worker || typeof worker.postMessage !== "function") return;
          const lang = typeof state !== "undefined" && state?.settings?.language ? state.settings.language : "de";
          const urls = ["./knowledge/dist/knowledge-de.js", "./legal.js"];
          if (lang && lang !== "de") urls.push(`./knowledge/dist/knowledge-${lang}.js`);
          try { worker.postMessage({ type: "WARM_RUNTIME", urls }); } catch (_) {}
        }).catch(() => {});
      }
    }).catch(() => {});
  };
  if (document.readyState === "complete") {
    register();
  } else {
    window.addEventListener("load", register, { once: true });
  }
}

/**
 * Bildschirmtastatur (v. a. iOS): Die App scrollt selbst nicht und 100dvh schrumpft beim Einblenden
 * der Tastatur nicht. Liegt ein fokussiertes Textfeld danach unter der Tastatur, wird es in seinem
 * Scroll-Container sichtbar gerückt.
 */
function initKeyboardFocusVisibility() {
  const vv = window.visualViewport;
  if (!vv) return;
  let focusedField = null;
  const ensureFieldVisible = () => {
    const el = focusedField;
    if (!el || document.activeElement !== el) return;
    const rect = el.getBoundingClientRect();
    const visibleTop = vv.offsetTop;
    const visibleBottom = vv.offsetTop + vv.height;
    if (rect.bottom > visibleBottom - 8 || rect.top < visibleTop) {
      try {
        el.scrollIntoView({ block: "center", behavior: getScrollBehavior() });
      } catch (_) {
        el.scrollIntoView();
      }
    }
  };
  document.addEventListener("focusin", (e) => {
    const el = e.target;
    if (!(el instanceof HTMLElement)) return;
    if (!el.matches('input[type="text"], input[type="number"], input[type="search"], input:not([type]), textarea')) return;
    focusedField = el;
    setTimeout(ensureFieldVisible, 350);
  });
  document.addEventListener("focusout", () => {
    focusedField = null;
  });
  vv.addEventListener("resize", ensureFieldVisible);
}

// iOS Safari / WKWebView Audio-Unlock: aktiv bleiben bis AudioContext wirklich "running"
// und AudioSession entsperrt sind (touchstart/pointerdown allein genügen auf iOS oft nicht).
const AUDIO_UNLOCK_EVENTS = ["pointerdown", "touchstart", "touchend", "click", "keydown"];
let audioUnlockListenersBound = false;

function disarmAudioUnlockListeners() {
  if (!audioUnlockListenersBound) return;
  audioUnlockListenersBound = false;
  AUDIO_UNLOCK_EVENTS.forEach((evt) => {
    document.removeEventListener?.(evt, onAudioUnlockGesture, true);
  });
}

function onAudioUnlockGesture() {
  unlockWebAudioSync();
  if (typeof audioEngine?.preload === "function" && !audioEngine.preparePromise) {
    Promise.resolve(audioEngine.preload(state.master.volume, state.master.muted, state.mixer)).catch(() => {});
  }
  if (typeof audioEngine?.isAudioUnlocked === "function" && audioEngine.isAudioUnlocked()) {
    disarmAudioUnlockListeners();
  }
}

function armAudioUnlockListeners() {
  if (audioUnlockListenersBound) return;
  audioUnlockListenersBound = true;
  AUDIO_UNLOCK_EVENTS.forEach((evt) => {
    document.addEventListener(evt, onAudioUnlockGesture, true);
  });
}

/**
 * Reagiert auf AudioContext-Zustandswechsel ("interrupted" / "suspended"), z. B. durch Siri,
 * Wecker, CallKit-Anrufbanner oder Bluetooth-Wechsel bei sichtbarer Seite. Bei "interrupted"
 * werden laufende Dauer- und Mikrofon-Sitzungen sauber gestoppt, damit die UI nicht „aktiv aber
 * stumm/taub“ hängen bleibt.
 */
function handleAudioSessionInterrupted(ctxState) {
  if (ctxState === "interrupted") {
    if (typeof stopAllAudioSessionsForBackground === "function") {
      stopAllAudioSessionsForBackground({ reason: "interrupted" });
    } else {
      interruptHearingComparison();
      if (typeof stopMusicalEncore === "function") stopMusicalEncore();
      stopClosingMusic()?.();
      interruptListeningPause();
      cancelExerciseHaptics();
      stopPlayback();
      if (typeof stopMetronome === "function") stopMetronome();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      if (typeof pauseWarmupSession === "function") pauseWarmupSession({ keepPlayback: false });
      if (typeof stopTunerSession === "function") stopTunerSession();
      if (typeof stopDroneSession === "function") stopDroneSession();
      if (typeof stopSingMatchCapture === "function") stopSingMatchCapture();
      if (state.listenOnly?.active && typeof setListenOnlyMode === "function") setListenOnlyMode(false);
    }
  } else {
    interruptHearingComparison();
    if (typeof stopMusicalEncore === "function") stopMusicalEncore();
  }
  if (document.visibilityState === "visible") armAudioUnlockListeners();
}

document.addEventListener("DOMContentLoaded", () => {
  // Gemerkten Übungsstand (Übung, Stufen, Optionen) übernehmen – erst hier sind alle Kataloge geladen
  applyPracticeProgressToSettings();
  initExerciseFitObserver();
  initAnswerFeedbackAnnouncer();
  if (typeof initGlassRanges === "function") {
    initGlassRanges();
    initGlassRangeDragging();
    initCapsuleLens();
    initHeadFade();
    initGlassSegments();
  }
  if (typeof initStageStickerControls === "function") {
    initStageStickerControls();
    initTransparencyControls();
  }
  if (typeof initTempoDisplayControls === "function") {
    initTempoDisplayControls();
  }
  if (typeof initExerciseTutorialUI === "function") {
    initExerciseTutorialUI();
  }
  bindGlobalPointerInputTracker();
  hydrateMascotStaticSlots();
  startMascotAmbientRotation();
  if (typeof applyStaticDomLanguage === "function") {
    applyStaticDomLanguage(state.settings.language);
  }
  // Sprachpaket (außer DE/EN) sofort laden; Wissens- und HD-Maskottchen-Bundles erst nach dem Start (window.load)
  requestI18nLanguage(state.settings.language);
  syncLanguageControls(state.settings.language);
  // Kopfzeilen-Titel steht statisch in index.html – beim Start passend zur Ansicht & Sprache setzen.
  state.updateHeaderSubtext();
  renderHomeProfileGreeting();
  renderProfileAccountView();
  populateMixCreatorControls();

  state.updateQuickStartLabel();
  if (typeof isKnowledgeBaseLoaded !== "function" || isKnowledgeBaseLoaded()) {
    renderKnowledgeHub();
  }
  // Start-Aufgabe nur vorbereiten, nicht speichern (sonst wird beim Erststart der Willkommens-Assistent übersprungen)
  runWithoutProfilePersist(() => generateExercise());

  // Globale Aktivitätserfassung für die Hintergrund-Pausen-Erinnerung
  let lastActivitySampleMs = 0;
  const onAnyUserActivity = () => {
    const now = Date.now();
    if (now - lastActivitySampleMs < 1000) return;
    lastActivitySampleMs = now;
    markSessionActivity();
    // zugleich Lebenszeichen für die aktive Übezeit im Übe-Kalender
    if (typeof notePracticeTimeActivity === "function") notePracticeTimeActivity(now);
  };
  document.addEventListener("pointerdown", onAnyUserActivity);
  document.addEventListener("keydown", onAnyUserActivity);
  document.addEventListener("scroll", onAnyUserActivity);
  document.addEventListener("visibilitychange", () => {
    const br = state.breakReminder;
    if (!br) return;
    if (document.hidden) {
      br.hiddenSinceWallMs = Date.now();
    } else {
      br.hiddenSinceWallMs = null;
      br.lastActivityWallMs = Date.now();
    }
  });

  // Konto-Steuerung: Profil, Übe-Mixe, Notation & Backup
  document.getElementById("profileNameInput")?.addEventListener("input", (e) => {
    state.profile.name = truncateUserText(e.target.value || "", 24);
    saveUserProfile(state.profile);
    const titleEl = document.getElementById("spaceGreetingTitle");
    if (titleEl) {
      titleEl.textContent = state.profile.name
        ? tf("Hallo, {name}!", "Hi, {name}!", { name: state.profile.name })
        : tr("Dein Musiker-Profil", "Your Musician Profile");
    }
    renderHomeProfileGreeting();
  });

  document.getElementById("mixModeSelect")?.addEventListener("change", () => {
    populateMixCreatorControls();
  });
  // Konto-Blatt (Profil bearbeiten, Sammlung, Prüfungsverlauf, Mix-Builder, Farb-Editor)
  initAccountSheet();
  document.getElementById("mixToggleCreateBtn")?.addEventListener("click", () => {
    if (typeof openMixEditor === "function") openMixEditor(null);
    else openAccountSheet("mix");
  });
  if (typeof initPracticeMixControls === "function") initPracticeMixControls();

  // Nutzer-Reiter: Eigene Themes (3 Speicherplätze) & RGBA Color-Picker
  document.querySelectorAll("[data-editor-slot]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.editorSlot, 10) || 0;
      selectCustomThemeEditorSlot(idx);
      renderCustomThemeEditor();
    });
  });

  document.getElementById("customThemeNameInput")?.addEventListener("input", (e) => {
    state.customThemeEditor.name = truncateUserText(e.target.value || "", 28, { trim: false });
    renderCustomThemeMiniPreview();
  });

  document.getElementById("customThemeLoadTemplateBtn")?.addEventListener("click", () => {
    state.customThemeEditor.colors = getThemeEditorTemplateColors(getSelectedCustomThemeTemplateKey());
    if (state.customThemeEditor.activeRole) {
      const activeRgba = parseCssColorToRgba(state.customThemeEditor.colors[state.customThemeEditor.activeRole]);
      state.customThemeEditor.pickerHsv = rgbToHsv(activeRgba);
    }
    syncColorPickerUI();
    if (state.customThemeEditor.open && state.customThemeEditor.livePreview) {
      applyCustomThemeDraftPreview();
    }
  });

  const bindRgbaChannelControl = (channelKey, rangeId, numId) => {
    const onChannelInput = (rawVal) => {
      const ed = state.customThemeEditor;
      if (!ed.activeRole) return;
      const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
      if (channelKey === "a") {
        cur.a = rangeId === numId ? clampAlpha(rawVal) : clampAlpha(parseFloat(rawVal));
      } else {
        cur[channelKey] = clampByte(rawVal);
      }
      setCustomThemeRoleColorFromRgba(cur, channelKey !== "a");
    };
    document.getElementById(rangeId)?.addEventListener("input", (e) => {
      const val = channelKey === "a" ? (parseFloat(e.target.value) / 100) : e.target.value;
      onChannelInput(val);
    });
    document.getElementById(numId)?.addEventListener("input", (e) => {
      onChannelInput(e.target.value);
    });
  };
  bindRgbaChannelControl("r", "cpRangeR", "cpNumR");
  bindRgbaChannelControl("g", "cpRangeG", "cpNumG");
  bindRgbaChannelControl("b", "cpRangeB", "cpNumB");
  bindRgbaChannelControl("a", "cpRangeA", "cpNumA");

  document.getElementById("cpHueSlider")?.addEventListener("input", (e) => {
    const ed = state.customThemeEditor;
    if (!ed.activeRole) return;
    const h = Math.max(0, Math.min(360, parseInt(e.target.value, 10) || 0));
    ed.pickerHsv = { ...(ed.pickerHsv || { h: 0, s: 100, v: 100 }), h };
    const rgb = hsvToRgb(ed.pickerHsv);
    const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
    setCustomThemeRoleColorFromRgba({ ...rgb, a: cur.a }, false);
  });

  document.getElementById("cpNativeColorInput")?.addEventListener("input", (e) => {
    const ed = state.customThemeEditor;
    if (!ed.activeRole) return;
    const parsed = parseCssColorToRgba(e.target.value);
    const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
    setCustomThemeRoleColorFromRgba({ r: parsed.r, g: parsed.g, b: parsed.b, a: cur.a }, true);
  });

  const svPad = document.getElementById("cpSvPad");
  if (svPad) {
    let svDragging = false;
    const setPadSv = (s, v) => {
      const ed = state.customThemeEditor;
      if (!ed.activeRole) return;
      const clampPct = value => Math.max(0, Math.min(100, Math.round(value)));
      ed.pickerHsv = { h: ed.pickerHsv?.h || 0, s: clampPct(s), v: clampPct(v) };
      const cur = parseCssColorToRgba(ed.colors[ed.activeRole]);
      setCustomThemeRoleColorFromRgba({ ...hsvToRgb(ed.pickerHsv), a: cur.a }, false);
    };
    const updateSvFromPointer = (clientX, clientY) => {
      const rect = svPad.getBoundingClientRect?.();
      if (!rect || !rect.width || !rect.height) return;
      setPadSv((clientX - rect.left) / rect.width * 100, (1 - (clientY - rect.top) / rect.height) * 100);
    };
    // ←/→ ändert die Sättigung, ↑/↓ die Helligkeit; mit Umschalt in Zehnerschritten
    svPad.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const { s = 0, v = 0 } = state.customThemeEditor.pickerHsv || {};
      const step = e.shiftKey ? 10 : 1;
      const next = {
        ArrowLeft: [s - step, v], ArrowRight: [s + step, v], ArrowDown: [s, v - step], ArrowUp: [s, v + step],
        PageDown: [s, v - 10], PageUp: [s, v + 10], Home: [0, v], End: [100, v]
      }[e.key];
      if (!next) return;
      e.preventDefault();
      setPadSv(...next);
    });
    svPad.addEventListener("pointerdown", (e) => {
      svDragging = true;
      svPad.setPointerCapture?.(e.pointerId);
      updateSvFromPointer(e.clientX, e.clientY);
    });
    svPad.addEventListener("pointermove", (e) => {
      if (svDragging) updateSvFromPointer(e.clientX, e.clientY);
    });
    const endSvDrag = () => { svDragging = false; };
    svPad.addEventListener("pointerup", endSvDrag);
    svPad.addEventListener("pointercancel", endSvDrag);
  }

  document.getElementById("customThemeLivePreviewChk")?.addEventListener("change", (e) => {
    state.customThemeEditor.livePreview = Boolean(e.target.checked);
    if (state.customThemeEditor.livePreview) {
      applyCustomThemeDraftPreview();
    } else {
      applyThemeAndAppearance();
    }
  });

  document.getElementById("customThemeSaveBtn")?.addEventListener("click", () => {
    saveCustomThemeSlot();
  });

  document.getElementById("customThemeDeleteBtn")?.addEventListener("click", () => {
    const idx = state.customThemeEditor.slotIndex;
    closeCustomThemeEditor(true);
    deleteCustomThemeSlot(idx);
  });

  document.querySelectorAll("[data-notation]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.profile.notation = btn.dataset.notation === "intl" ? "intl" : "de";
      state.profile.notationManual = true;
      saveUserProfile(state.profile);
      applyProfileDisplayChanges();
      renderProfileAccountView();
    });
  });
  document.querySelectorAll("[data-interval-notation]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.profile.intervalNotation = btn.dataset.intervalNotation === "intl" ? "intl" : "de";
      state.profile.intervalNotationManual = true;
      saveUserProfile(state.profile);
      applyProfileDisplayChanges();
      renderProfileAccountView();
    });
  });
  document.querySelectorAll("[data-interval-distance-help]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof setIntervalDistanceHelpPreference === "function") {
        setIntervalDistanceHelpPreference(btn.dataset.intervalDistanceHelp);
      }
    });
  });
  document.querySelectorAll("[data-exercise-hints]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof setExerciseHintsPreference === "function") {
        setExerciseHintsPreference(btn.dataset.exerciseHints === "on");
      }
    });
  });
  document.querySelectorAll("[data-exercise-hints-switch]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof setExerciseHintsPreference === "function") {
        setExerciseHintsPreference(!isExerciseHintsActive({ ignoreExam: true }));
      }
    });
  });
  document.querySelectorAll("[data-harmony-labels]").forEach(btn => {
    btn.addEventListener("click", () => {
      setHarmonyLabelsPreference(btn.dataset.harmonyLabels);
      renderProfileAccountView();
    });
  });
  document.querySelectorAll("[data-solfege-labels]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.profile.solfegeLabels = btn.dataset.solfegeLabels === "numbers" ? "numbers" : "syllables";
      saveUserProfile(state.profile);
      applyProfileDisplayChanges();
      renderProfileAccountView();
    });
  });

  document.getElementById("exportProfileBtn")?.addEventListener("click", () => {
    exportUserProfileBackup();
  });
  document.getElementById("exportSaveLocalBtn")?.addEventListener("click", () => {
    saveProfileBackupLocally();
  });
  document.getElementById("exportShareBtn")?.addEventListener("click", () => {
    shareProfileBackup();
  });
  document.getElementById("importProfileBtn")?.addEventListener("click", openProfileBackupFilePicker);
  document.getElementById("profileRescueMainBtn")?.addEventListener("click", useProfileRescueCopy);
  document.getElementById("profileRescueDeleteBtn")?.addEventListener("click", deleteProfileRescueCopy);
  document.getElementById("importProfileFile")?.addEventListener("change", (e) => {
    const file = e.target?.files?.[0];
    // Zurücksetzen, damit dieselbe Datei erneut gewählt werden kann (die File-Referenz bleibt gültig)
    if (e.target) e.target.value = "";
    loadProfileBackupFromFile(file);
  });
  initProfileImportModal();
  document.getElementById("resetProfileBtn")?.addEventListener("click", () => {
    // Erster Tipp öffnet die Bestätigung unterhalb, ein zweiter Tipp an derselben Stelle bricht ab.
    if (state.resetConfirmArmed) {
      disarmProfileResetConfirm();
    } else {
      armProfileResetConfirm();
    }
  });
  document.getElementById("profileResetConfirmBtn")?.addEventListener("click", () => {
    if (!state.resetConfirmArmed || Date.now() < (state.resetConfirmReadyAt || 0)) return;
    resetUserProfile();
  });
  document.getElementById("appResetBtn")?.addEventListener("click", () => {
    // Erster Tipp öffnet die Bestätigung, ein zweiter Tipp an derselben Stelle bricht ab.
    if (state.appResetConfirmArmed) {
      disarmAppResetConfirm();
    } else if (typeof requestExplorerPinProtectedAction === "function" && typeof isExplorerPinLockActive === "function" && isExplorerPinLockActive()) {
      requestExplorerPinProtectedAction(() => armAppResetConfirm(), {
        description: tr(
          "Gib die Eltern-PIN ein, um den App-Reset freizugeben.",
          "Enter the parent PIN to unlock the app reset."
        ),
        returnModal: "settings"
      });
    } else {
      armAppResetConfirm();
    }
  });
  document.getElementById("appResetConfirmBtn")?.addEventListener("click", () => {
    if (!state.appResetConfirmArmed || Date.now() < (state.appResetConfirmReadyAt || 0)) return;
    performFullAppReset();
  });

  const triggerHeroQuoteRefresh = () => state.updateQuickStartLabel({ nextQuote: true });
  document.getElementById("heroMascotBtn")?.addEventListener("click", triggerHeroQuoteRefresh);
  document.getElementById("refreshQuoteBtn")?.addEventListener("click", triggerHeroQuoteRefresh);

  // Untere 4-Icon Reiter-Navigation
  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.nav;
      if (target) navigateToMainTab(target);
    });
  });

  // Zurück-Pfeil oben links
  document.getElementById("backBtn")?.addEventListener("click", () => {
    navigateBackFromUI();
  });

  // Startseite: Übungstyp-Karten öffnen die Kategorie-Unterseite
  document.querySelectorAll("[data-open-category]").forEach(card => {
    card.addEventListener("click", () => {
      openCategoryPage(card.dataset.openCategory);
    });
  });

  // Tools-Tab: Metronom, Tuner & Freies Spiel
  document.getElementById("openMetronomeBtn")?.addEventListener("click", () => {
    openMetronomeView("tools");
  });
  document.getElementById("openTunerBtn")?.addEventListener("click", () => {
    openTunerView("tools");
  });
  document.getElementById("openDroneBtn")?.addEventListener("click", () => {
    openDroneView("tools");
  });
  document.getElementById("openFreeplayBtn")?.addEventListener("click", () => {
    openFreeplayView("tools");
  });
  document.getElementById("openFretboardBtn")?.addEventListener("click", () => {
    openFretboardView("tools");
  });
  document.getElementById("openPianoGuideBtn")?.addEventListener("click", () => {
    openPianoGuideView("tools");
  });
  document.getElementById("openCircleBtn")?.addEventListener("click", () => {
    openCircleOfFifthsView("tools");
  });
  document.getElementById("openCapoBtn")?.addEventListener("click", () => {
    openCapoView("tools");
  });
  document.getElementById("openTransposeBtn")?.addEventListener("click", () => {
    openTransposeView("tools");
  });
  document.getElementById("openNashvilleBtn")?.addEventListener("click", () => {
    openNashvilleView("tools");
  });
  initMetronomeEventListeners();
  initFreeplayEventListeners();
  initFretboardEventListeners();

  // Wissens-Hub: Reiter (Theorie & Artikel / Instrumentenkunde) & Kacheln
  document.querySelectorAll("[data-ktab]").forEach(btn => {
    btn.addEventListener("click", () => {
      setKnowledgeTab(btn.dataset.ktab);
    });
  });
  setKnowledgeTab(state.activeKnowledgeTab);

  document.querySelectorAll("[data-open-ref]").forEach(tile => {
    tile.addEventListener("click", () => {
      openKnowledgeRef(tile.dataset.openRef);
    });
  });

  // Weiterüben-Zeile in der Hero-Karte der Startseite
  document.getElementById("quickStartBtn")?.addEventListener("click", () => {
    if (launchHomeFirstPathStep()) return;
    state.exerciseReturnView = "home";
    switchView("exercise");
  });

  // Transport-Steuerung in der Übung
  initSuccessEcho();
  initTabEar();
  initStageMoments();
  syncAnswerSoundToggleUI();
  document.getElementById("answerSoundToggleBtn")?.addEventListener("click", () => {
    if (state.exam?.active || !hasAnswerSoundToggle(state.currentExercise?.type)) return;
    setPlayCorrectAnswerAudioPreference(!(state.settings.playCorrectAnswerAudio !== false));
  });
  document.getElementById("listenOnlyBtn")?.addEventListener("click", () => {
    if (state.exam?.active || state.dailyRound?.active || state.practiceMix?.active || isNotationSymbolsMode(state.currentExercise?.type)) return;
    setListenOnlyMode(!state.listenOnly.active);
  });

  document.getElementById("playBtn")?.addEventListener("click", () => {
    if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) {
      stopExerciseTutorial({ keepPlayback: false });
    }
    if (state.exam?.active) {
      if (state.exam.currentAnswered && state.exam.feedbackMode === "instant") {
        advanceExamQuestion();
        return;
      }
      if (state.isPlaying) stopPlayback();
      else triggerExamPlayAction();
      return;
    }
    if (state.listenOnly.active) {
      setListenOnlyMode(false);
      return;
    }
    if (state.settings.mode === "solfege" && state.solfegeAnswered) {
      generateExercise();
      playSequence();
      return;
    }
    if (state.isPlaying) stopPlayback();
    else playSequence();
  });

  document.getElementById("skipBtn")?.addEventListener("click", () => {
    if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) {
      stopExerciseTutorial({ keepPlayback: false });
    }
    if (state.exam?.active) {
      if (state.exam.currentAnswered) {
        advanceExamQuestion();
      } else {
        skipCurrentExamQuestion();
      }
      return;
    }
    if (skipSuccessEcho({ guard: false })) return;
    if (isNotationMode(state.settings.mode) && !isNotationTheoryMode(state.settings.mode)) {
      skipNotationNote();
      return;
    }
    if (isAuralMode(state.currentExercise?.type)) {
      const ex = state.currentExercise;
      if (ex.entryResult) advanceAural(ex);
      else finishAural(ex, true);
      return;
    }
    if (state.currentExercise?.type === "jazz-progressions") {
      const ex = state.currentExercise;
      if (ex.entryResult) advanceJazzProgression(ex);
      else finishJazzProgression(ex, true);
      return;
    }
    if (state.currentExercise?.type === "jazz-phrases") {
      skipJazzPhrase();
      return;
    }
    if (state.currentExercise?.type === "tab-read") {
      skipTabRead();
      return;
    }
    if (state.currentExercise?.type === "tab-ear") {
      skipTabEar();
      return;
    }
    if (state.currentExercise?.type === "tab-symbols") {
      skipTabSymbols();
      return;
    }
    if (state.currentExercise?.type === "tab-chords") {
      skipTabChords();
      return;
    }
    if (state.currentExercise?.type === "tab-place") {
      skipTabPlace();
      return;
    }
    if (state.currentExercise?.type === "tab-dictation") {
      skipTabDictation();
      return;
    }
    if (state.settings.mode === "cadence-dictation" && state.currentExercise?.isCadenceDictation) {
      skipCadenceDictation();
      return;
    }
    if (state.listenOnly.active) {
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      startListenOnlyCycle();
      return;
    }
    stopPlayback();
    if (typeof noteFocusDrillSkipped === "function") noteFocusDrillSkipped(state.currentExercise);
    if (typeof noteDailyRoundSkipped === "function") noteDailyRoundSkipped(state.currentExercise);
    if (typeof notePracticeMixSkipped === "function") notePracticeMixSkipped(state.currentExercise);
    generateExercise();
    // Bliebe der Fokus auf „Weiter“, übersprünge die nächste Leertaste die neue Runde
    if (state.settings.mode === "rhythm-tap" && document.activeElement?.id === "skipBtn") {
      document.getElementById("rhythmTapPadBtn")?.focus({ preventScroll: true });
    }
    if (state.settings.mode === "solfege" || state.settings.mode === "melody" || state.settings.mode === "rhythm-dictation" || isSingMatchMode(state.settings.mode)) {
      playSequence();
    }
  });

  document.getElementById("repeatToneBtn")?.addEventListener("click", () => {
    if (isSingMatchMode(state.settings.mode)) {
      playSingMatchTargetReveal();
      return;
    }
    if (state.currentExercise?.type === "jazz-progressions") {
      const ex = state.currentExercise;
      playJazzProgression(ex, "single");
      return;
    }
    if (state.currentExercise?.type === "jazz-phrases") {
      const ex = state.currentExercise;
      if (ex.level === 1) playJazzPhrase(ex, { isolated: true });
      else playJazzPhrase(ex, { barIndex: ex.activeBar });
      return;
    }
    if (state.currentExercise?.type === "tab-ear") {
      playTabEarButton(state.currentExercise, true);
      return;
    }
    if (state.currentExercise?.type === "tab-chords") {
      playTabChordsButton(state.currentExercise, true);
      return;
    }
    if (state.currentExercise?.type === "tab-symbols") {
      playTabSymbolsButton(state.currentExercise, true);
      return;
    }
    if (state.settings.mode === "voice-listening" && state.currentExercise?.type === "voice-listening") {
      if (state.listenOnly.active) setListenOnlyMode(false, { keepPlayback: true });
      playVoiceListeningPassage(state.currentExercise, { solo: true, asHelp: !state.currentExercise.isSolved });
      return;
    }
    if (state.listenOnly.active) {
      setListenOnlyMode(false, { keepPlayback: true });
    }
    repeatSolfegeTargetTone();
  });

  document.getElementById("examNextQuestionBtn")?.addEventListener("click", () => {
    if (state.exam?.active) advanceExamQuestion();
  });
  // Der Fokus springt nach der Antwort hierher: Gehaltenes Enter darf das Ergebnis nicht gleich überspringen
  document.getElementById("examNextQuestionBtn")?.addEventListener("keydown", (e) => {
    if (e.repeat) e.preventDefault();
  });
  // Nach dem Lösen wandert der Fokus zum Hörvergleich. Gehaltenes Enter darf ihn nicht starten.
  document.getElementById("soundstageControlWrap")?.addEventListener("keydown", (e) => {
    if (e.repeat && e.key === "Enter") e.preventDefault();
  });
  document.getElementById("examAbortBtn")?.addEventListener("click", () => {
    requestExamAbort();
  });
  document.getElementById("examContinueBtn")?.addEventListener("click", () => {
    cancelExamAbort();
  });
  document.getElementById("examConfirmAbortBtn")?.addEventListener("click", () => {
    abortCategoryExam();
  });
  document.getElementById("clearExamHistoryBtn")?.addEventListener("click", () => {
    handleClearExamHistoryClick();
  });
  document.getElementById("confirmClearExamHistoryBtn")?.addEventListener("click", () => {
    confirmClearExamHistory();
  });
  document.getElementById("cancelClearExamHistoryBtn")?.addEventListener("click", () => {
    cancelClearExamHistory();
  });
  document.getElementById("toggleAllExamHistoryBtn")?.addEventListener("click", () => {
    state.examHistoryShowAll = !state.examHistoryShowAll;
    renderExamHistoryCard();
  });

  const loopBtn = document.getElementById("loopToggleBtn");
  loopBtn?.addEventListener("click", () => {
    if (state.exam?.active) return;
    if (state.settings.mode === "melody") {
      state.settings.melodyAutoNext = !state.settings.melodyAutoNext;
      loopBtn.classList.toggle("btn-active", state.settings.melodyAutoNext);
    } else if (state.settings.mode === "rhythm-dictation") {
      state.settings.rhythmDictationAutoNext = !state.settings.rhythmDictationAutoNext;
      loopBtn.classList.toggle("btn-active", state.settings.rhythmDictationAutoNext);
    } else if (state.settings.mode === "rhythm-tap") {
      state.settings.rhythmTapAutoNext = !state.settings.rhythmTapAutoNext;
      loopBtn.classList.toggle("btn-active", state.settings.rhythmTapAutoNext);
    } else if (isSingMatchMode(state.settings.mode)) {
      state.settings.singMatchAutoNext = !state.settings.singMatchAutoNext;
      loopBtn.classList.toggle("btn-active", state.settings.singMatchAutoNext);
    } else {
      state.settings.loop = !state.settings.loop;
      if (state.settings.loop && state.listenOnly.active) {
        setListenOnlyMode(false, { keepPlayback: true });
      }
      loopBtn.classList.toggle("btn-active", state.settings.loop);
      if (state.settings.mode === "solfege") {
        const ex = state.currentExercise;
        if (state.settings.loop) {
          if (!state.isPlaying && ex?.solfegePromptPlayed && !state.solfegeAnswered) {
            startSolfegeTargetLoop(true);
          }
        } else if (state.isPlaying && ex?.solfegePromptPlayed && !state.solfegeAnswered) {
          stopPlayback();
        }
      }
    }
  });

  // Tonart-Button links neben Tonika (spielt in Solfège den Tonika-Dreiklang der aktuellen Tonart an)
  document.getElementById("solfegeKeyBtn")?.addEventListener("click", async () => {
    const ex = state.currentExercise;
    if (!(await ensureAudioReadyFor({ view: "exercise", exercise: ex }))) return;
    const rootMidi = ex?.rootMidi || HARMONIC_DATA.roots[state.currentKey].midi;
    const tonicKey = ex?.tonality === "minor" ? "i" : "I";
    const tonicNotes = buildChordNotes(rootMidi, HARMONIC_DATA.degrees[tonicKey]);
    audioEngine.playStep(tonicNotes.chordNotes, 1.15, tonicNotes.bassNote, "cadence");
  });

  // Tonika / Ausgangston / Rhythmus-Klick-Referenz
  document.getElementById("tonicRefBtn")?.addEventListener("click", async () => {
    const mode = state.settings.mode;
    const ex = state.currentExercise;
    const playRef = getExerciseModeHandler(mode, "playReference");
    if (playRef && ex?.type === mode) return playRef(ex);
    // „… treffen“: Ausgangston bzw. Do in der Stimmlage – direkt im Tipp (iOS), Mikrofon kurz taub schalten
    if (isSingMatchMode(mode) && ex?.singTask) {
      prepareAudioNonBlocking();
      if (typeof abortSingMatchRound === "function") abortSingMatchRound();
      if (typeof setPitchCaptureFloorFrozen === "function") setPitchCaptureFloorFrozen(true);
      audioEngine.playStep([midiToNote(ex.singTask.refMidi)], 1.1, null, "interval");
      setTimeout(() => {
        if (typeof setPitchCaptureFloorFrozen === "function") setPitchCaptureFloorFrozen(false);
      }, 1500);
      return;
    }
    if (isMidiPlayMode(mode) && ex?.midiTask) {
      if (typeof playMidiPlayPrompt === "function") playMidiPlayPrompt(ex);
      return;
    }
    if (mode === "prod-soundstage") {
      if (typeof triggerSoundstageLRCheck === "function") triggerSoundstageLRCheck();
      return;
    }
    // Intonation: nur den Bezug (Bordun bzw. Akkord) – direkt im Tipp (iOS)
    if (mode === "intonation" && ex?.type === "intonation") {
      if (state.listenOnly.active) setListenOnlyMode(false, { keepPlayback: true });
      playIntonationReference(ex);
      return;
    }
    if (mode === "rhythm-dictation" && ex?.byBar) {
      prepareAudioNonBlocking();
      audioEngine.playRhythmSequence(getDictationPulse(ex.beatsPerBar, 60000 / (state.activeBpm || 90)));
      return;
    }
    if (mode === "notation-rhythm-entry" && ex?.isRhythmEntry) {
      playRhythmEntryMetronome();
      return;
    }
    if (mode === "notation-melody-dictation" && ex?.isMelodyDictation) {
      if (ex.hasIntroCadence) playMelodyDictationCadenceOnly();
      else playMelodyDictationTonic();
      return;
    }
    if (mode === "notation-two-voice" && ex?.isTwoVoiceDictation) {
      if (state.listenOnly.active) setListenOnlyMode(false, { keepPlayback: true });
      playTwoVoiceTonic(ex);
      return;
    }
    if (mode === "voice-listening" && ex?.type === "voice-listening") {
      if (state.listenOnly.active) setListenOnlyMode(false, { keepPlayback: true });
      playVoiceListeningTonic(ex);
      return;
    }
    if (mode === "cadence-dictation" && ex?.isCadenceDictation) {
      if (state.listenOnly.active) setListenOnlyMode(false, { keepPlayback: true });
      playCadenceDictationTonic(ex);
      return;
    }
    if (!(await ensureAudioReadyFor({ view: "exercise", exercise: ex }))) return;

    if (mode === "rhythm-tap") {
      if (ex?.blind) return;
      state.settings.rhythmTapClick = !state.settings.rhythmTapClick;
      const btn = document.getElementById("tonicRefBtn");
      const lbl = document.getElementById("tonicRefLabel");
      if (lbl) lbl.textContent = state.settings.rhythmTapClick ? tr("Klick: An", "Click: On") : tr("Klick: Aus", "Click: Off");
      if (btn) btn.classList.toggle("click-muted", !state.settings.rhythmTapClick);
      if (state.settings.rhythmTapClick) {
        audioEngine.triggerPercussion("tick", null, 0.72);
      }
      return;
    }

    if (mode === "prod-tone") {
      if (state.listenOnly.active) {
        setListenOnlyMode(false, { keepPlayback: true });
      }
      audioEngine.stopPlayback();
      audioEngine.playProductionTone(1000, 1.05);
      return;
    }

    if (mode === "prod-eq-noise") {
      if (state.listenOnly.active && (!state.isPlaying || !audioEngine.activeNoiseSession)) {
        setListenOnlyMode(false, { keepPlayback: true });
      }
      await triggerProdEqNoiseComparison(null);
      return;
    }

    if (mode.startsWith("modes-") && ex?.anchorNotes) {
      audioEngine.playStep(ex.anchorNotes, 1.2, null, "cadence");
      return;
    }

    if (startsExerciseSilently(mode)) return;

    if (mode.startsWith("rhythm-")) {
      const beatMs = 60000 / (state.activeBpm || 90);
      audioEngine.playRhythmSequence([
        [0, "accent", 0.92],
        [Math.round(beatMs), "tick", 0.68],
        [Math.round(2 * beatMs), "tick", 0.68],
        [Math.round(3 * beatMs), "tick", 0.68]
      ]);
      return;
    }

    const rootMidi = HARMONIC_DATA.roots[state.currentKey].midi;
    if (isCadenceMode(mode) || isCadenceEndingMode(mode)) {
      const tonicNotes = buildChordNotes(rootMidi, HARMONIC_DATA.degrees[getCadenceTonicKey(ex?.tonality)]);
      audioEngine.playStep(tonicNotes.chordNotes, 1.2, tonicNotes.bassNote, "cadence");
    } else if ((mode.startsWith("interval") || isChordMode(mode)) && ex?.targetItem?.refNote) {
      audioEngine.playStep([ex.targetItem.refNote], 1.1, null, "cadence");
    } else {
      const refNote = midiToNote(rootMidi);
      audioEngine.playStep([refNote], 1.1, null, "cadence");
    }
  });

  // Master-Lautstärke & Mute (im Mixer-Modal und oben in den App-Einstellungen synchron)
  const volSlider = document.getElementById("masterVolSlider");
  const muteBtn = document.getElementById("masterMuteToggle");
  const settingsVolSlider = document.getElementById("settingsMasterVolSlider");
  const settingsMuteBtn = document.getElementById("settingsMasterMuteToggle");
  syncMasterVolumeControls();

  const onMasterVolInput = async (e) => {
    state.master.volume = typeof saveMasterVolume === "function"
      ? saveMasterVolume(e.target.value)
      : parseFloat(e.target.value);
    if (state.master.volume > 0 && state.master.muted) {
      state.master.muted = false;
    }
    syncMasterVolumeControls();
    await ensureAudioReady();
    audioEngine.setMasterVolume(state.master.volume, state.master.muted);
  };
  volSlider?.addEventListener("input", onMasterVolInput);
  settingsVolSlider?.addEventListener("input", onMasterVolInput);

  const onMasterMuteClick = async () => {
    state.master.muted = !state.master.muted;
    syncMasterVolumeControls();
    await ensureAudioReady();
    audioEngine.setMasterVolume(state.master.volume, state.master.muted);
  };
  muteBtn?.addEventListener("click", onMasterMuteClick);
  settingsMuteBtn?.addEventListener("click", onMasterMuteClick);

  // Modals öffnen & schließen
  const mixerModal = document.getElementById("mixerBackdrop");
  const settingsModal = document.getElementById("settingsBackdrop");
  const aboutModal = document.getElementById("aboutBackdrop");
  const breakModal = document.getElementById("breakReminderBackdrop");
  const themeUnlockModal = document.getElementById("themeUnlockBackdrop");
  const homeworkShareModal = document.getElementById("homeworkShareBackdrop");
  const homeworkStartModal = document.getElementById("homeworkStartBackdrop");
  const explorerPinModal = document.getElementById("explorerPinBackdrop");
  if (typeof initHomeworkControls === "function") initHomeworkControls();
  if (typeof initExplorerModeControls === "function") initExplorerModeControls();
  if (typeof initKnowledgeBridge === "function") initKnowledgeBridge();
  if (typeof initCrossTabProfileSync === "function") initCrossTabProfileSync();

  document.getElementById("openAboutBtn")?.addEventListener("click", () => {
    openAboutModal();
  });
  document.querySelectorAll("[data-welcome-legal]").forEach(btn => {
    btn.addEventListener("click", () => {
      openAboutModal(btn.dataset.welcomeLegal);
    });
  });
  document.getElementById("closeAboutBtn")?.addEventListener("click", () => closeActiveModal());
  document.querySelectorAll("[data-about-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      handleAboutAction(btn.dataset.aboutAction);
    });
  });
  document.getElementById("aboutLegalBackBtn")?.addEventListener("click", () => {
    closeAboutLegal();
  });
  document.getElementById("aboutHelpBackBtn")?.addEventListener("click", () => {
    closeAboutHelp();
  });
  document.getElementById("aboutCopyContactBtn")?.addEventListener("click", () => {
    copyContactAddressToClipboard();
  });

  document.getElementById("settingsOpenMixerBtn")?.addEventListener("click", () => {
    openMixerModal();
  });
  document.getElementById("closeMixerBtn")?.addEventListener("click", () => closeActiveModal());

  document.getElementById("openSettingsBtn")?.addEventListener("click", () => {
    openSettingsModal();
  });
  document.getElementById("closeSettingsBtn")?.addEventListener("click", () => closeActiveModal());
  document.getElementById("settingsSubBackBtn")?.addEventListener("click", () => {
    if (typeof closeSettingsSubView === "function") closeSettingsSubView();
  });
  document.querySelectorAll("[data-settings-sub-open]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof openSettingsSubView === "function") {
        openSettingsSubView(btn.dataset.settingsSubOpen);
      }
    });
  });
  // Ganze Schalter-Zeile tippbar machen (wie native App-Einstellungen)
  document.querySelectorAll("#settingsBackdrop .settings-switch-row").forEach(row => {
    row.addEventListener("click", (e) => {
      if (e.target.closest("button, a, input, select")) return;
      const sw = row.querySelector('button[role="switch"]');
      if (sw && !sw.disabled) sw.click();
    });
  });
  document.getElementById("settingsManageMixesBtn")?.addEventListener("click", () => {
    setModalVisibility(null);
    switchView("space", { skipHistoryPush: true });
    replaceAppHistory(null);
    setTimeout(() => {
      document.getElementById("spaceMixesCard")?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "start" });
    }, 60);
  });
  // Farbdesigner im Konto → Theme-Auswahl gibt es nur in den App-Einstellungen
  document.getElementById("spaceChooseThemeBtn")?.addEventListener("click", () => {
    if (typeof closeSettingsSubView === "function") closeSettingsSubView();
    if (getOpenModalName() !== "settings") {
      setModalVisibility("settings");
      pushAppHistory("settings");
    }
    setTimeout(() => {
      document.getElementById("settingsAppearanceGroupLabel")?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "start" });
    }, 60);
  });
  document.getElementById("settingsCustomizeThemesBtn")?.addEventListener("click", () => {
    setModalVisibility(null);
    switchView("space", { skipHistoryPush: true });
    replaceAppHistory(null);
    const activeSlotIdx = CUSTOM_THEME_SLOT_IDS.indexOf(state.settings.theme);
    const firstEmptyIdx = (state.profile?.customThemes || []).findIndex(slot => !slot);
    const targetSlot = activeSlotIdx >= 0 ? activeSlotIdx : (firstEmptyIdx >= 0 ? firstEmptyIdx : 0);
    openCustomThemeEditor(targetSlot);
    setTimeout(() => {
      document.getElementById("spaceThemesCard")?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "start" });
    }, 60);
  });

  // Schnellstart-Mixe auf der Startseite ein-/ausblenden & Quelle (Automatisch | Eigene Mixe)
  document.getElementById("homeQuickMixToggle")?.addEventListener("click", () => {
    setHomeQuickMixesEnabled(!state.profile?.showHomeQuickMixes);
  });
  document.querySelectorAll("#spaceMixModeGroup [data-quick-mix-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      setHomeQuickMixMode(btn.dataset.quickMixMode);
    });
  });

  // Pausen-Erinnerung bei Übungen: Einstellungen & Dialog-Aktionen
  document.querySelectorAll("[data-break-enabled]").forEach(btn => {
    btn.addEventListener("click", () => {
      setBreakReminderEnabled(btn.dataset.breakEnabled !== "off");
    });
  });
  document.querySelectorAll("[data-break-enabled-switch]").forEach(btn => {
    btn.addEventListener("click", () => {
      setBreakReminderEnabled(!(state?.profile?.breakReminderEnabled !== false));
    });
  });
  document.getElementById("breakReminderSlider")?.addEventListener("input", (e) => {
    setBreakReminderMinutes(e.target.value);
  });
  document.querySelectorAll("[data-break-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      setBreakReminderMinutes(btn.dataset.breakPreset);
    });
  });
  document.getElementById("breakTakePauseBtn")?.addEventListener("click", () => {
    dismissBreakReminder("pause");
  });
  document.getElementById("breakContinueBtn")?.addEventListener("click", () => {
    dismissBreakReminder("continue");
  });
  document.getElementById("breakDisableBtn")?.addEventListener("click", () => {
    dismissBreakReminder("disable");
  });
  syncBreakReminderControls();

  [mixerModal, settingsModal, aboutModal, breakModal, themeUnlockModal, homeworkShareModal, homeworkStartModal, explorerPinModal].forEach(backdrop => {
    backdrop?.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        if (backdrop === homeworkStartModal && typeof clearHomeworkUrlHash === "function") {
          clearHomeworkUrlHash();
        }
        if (backdrop === explorerPinModal && typeof closeExplorerPinModalToReturn === "function") {
          closeExplorerPinModalToReturn();
          return;
        }
        closeActiveModal();
      }
    });
  });

  // Direkt im oberen Aufgabenmodul ausklappbare Steuerungen (Tempo-Schieberegler, Tonart, Taktart)
  const moduleBpmBtn = document.getElementById("moduleBpmBtn");
  const moduleKeyBtn = document.getElementById("moduleKeyBtn");
  const moduleNotationKeyBtn = document.getElementById("moduleNotationKeyBtn");
  const moduleNotationPaceBtn = document.getElementById("moduleNotationPaceBtn");
  const moduleTimeSigBtn = document.getElementById("moduleTimeSigBtn");
  const melodyPulseBtn = document.getElementById("melodyPulseBtn");

  const inlineBpmPopover = document.getElementById("inlineBpmPopover");
  const inlineKeyPopover = document.getElementById("inlineKeyPopover");
  const inlineModesRootPopover = document.getElementById("inlineModesRootPopover");
  const modesRootBadge = document.getElementById("targetBarBadge");
  const inlineModesPadPopover = document.getElementById("inlineModesPadPopover");
  const modesPadBtn = document.getElementById("modesPadBtn");
  const droneMixStrip = document.getElementById("droneMixStrip");
  const droneMixBtn = document.getElementById("droneMixBtn");
  const inlineNotationKeyPopover = document.getElementById("inlineNotationKeyPopover");
  const inlineNotationPacePopover = document.getElementById("inlineNotationPacePopover");
  const inlineNotationPaceSlider = document.getElementById("inlineNotationPaceSlider");
  const inlineTimeSigPopover = document.getElementById("inlineTimeSigPopover");
  const inlineIntervalHelpPopover = document.getElementById("inlineIntervalHelpPopover");
  const intervalHelpChipBtn = document.getElementById("intervalHelpChipBtn");

  const singAlongHint = document.getElementById("singAlongHint");

  function closeAllInlinePopovers(exceptPopover = null) {
    // Mitsing-Fenster: gleiche Stelle wie die übrigen Pillen-Fenster, also beim Öffnen einer anderen Pille schließen
    if (singAlongHint && singAlongHint !== exceptPopover && typeof closeSingAlongHint === "function") {
      closeSingAlongHint({ intro: true });
    }
    [
      [inlineBpmPopover, moduleBpmBtn],
      [inlineKeyPopover, moduleKeyBtn],
      [inlineNotationKeyPopover, moduleNotationKeyBtn],
      [inlineNotationPacePopover, moduleNotationPaceBtn],
      [inlineTimeSigPopover, moduleTimeSigBtn],
      [inlineIntervalHelpPopover, intervalHelpChipBtn],
      [inlineModesRootPopover, modesRootBadge],
      [inlineModesPadPopover, modesPadBtn],
      [droneMixStrip, droneMixBtn]
    ].forEach(([pop, btn]) => {
      if (pop && pop !== exceptPopover) {
        pop.classList.add("hidden");
        btn?.classList.remove("chip-open");
        if (btn === intervalHelpChipBtn) btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  moduleBpmBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeAllInlinePopovers(inlineBpmPopover);
    const isHidden = inlineBpmPopover.classList.toggle("hidden");
    moduleBpmBtn.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  // Mitsingen-Pille: öffnet ihr Fenster wie die übrigen Pillen schwebend unter der Pillen-Reihe
  // (verändert das Übungs-Layout nicht, daher kein erneutes fitExerciseLayout nötig)
  document.getElementById("singAlongChipBtn")?.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    const isOpen = isSingAlongHintOpen();
    closeAllInlinePopovers(singAlongHint);
    if (isOpen) {
      closeSingAlongHint({ intro: true });
      return;
    }
    state.singAlongExpanded = true;
    syncSingAlongUI(state.currentExercise);
  });
  document.getElementById("singAlongDismissBtn")?.addEventListener("click", () => {
    const ex = state.currentExercise;
    if (ex?.singIntroShown && !state.singAlongExpanded && state.profile) {
      state.profile.singAlongIntroDone = true;
      saveUserProfile(state.profile);
    }
    closeSingAlongHint({ intro: true });
  });
  document.getElementById("singAlongPauseToggle")?.addEventListener("click", () => {
    setSingAlongPreference("singAlongPause", !state.profile?.singAlongPause);
  });
  document.querySelectorAll("[data-sing-tips]").forEach(btn => {
    btn.addEventListener("click", () => setSingAlongPreference("singAlongTips", btn.dataset.singTips === "on"));
  });
  document.querySelectorAll("[data-sing-tips-switch]").forEach(btn => {
    btn.addEventListener("click", () => setSingAlongPreference("singAlongTips", !isSingAlongTipsEnabled()));
  });
  document.querySelectorAll("[data-sing-pause]").forEach(btn => {
    btn.addEventListener("click", () => setSingAlongPreference("singAlongPause", btn.dataset.singPause === "on"));
  });
  document.querySelectorAll("[data-sing-pause-switch]").forEach(btn => {
    btn.addEventListener("click", () => setSingAlongPreference("singAlongPause", !Boolean(state?.profile?.singAlongPause)));
  });

  // Tonleitern & Modi: Flächen-Chip öffnet An/Aus + Lautstärke
  modesPadBtn?.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    if (state.exam?.active || !inlineModesPadPopover) return;
    closeAllInlinePopovers(inlineModesPadPopover);
    renderModesPadPopover();
    const isHidden = inlineModesPadPopover.classList.toggle("hidden");
    modesPadBtn.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  droneMixBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!droneMixStrip) return;
    closeAllInlinePopovers(droneMixStrip);
    const isHidden = droneMixStrip.classList.toggle("hidden");
    droneMixBtn.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  melodyPulseBtn?.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    if (state.exam?.active) return;
    closeAllInlinePopovers();
    state.settings.melodyPulse = !state.settings.melodyPulse;
    const pulseOn = Boolean(state.settings.melodyPulse);
    melodyPulseBtn.textContent = pulseOn ? tr("Puls: An", "Pulse: On") : tr("Puls: Aus", "Pulse: Off");
    melodyPulseBtn.classList.toggle("btn-active", pulseOn);
    melodyPulseBtn.classList.toggle("click-muted", !pulseOn);
    if (pulseOn && audioEngine.isInitialized) {
      audioEngine.triggerPercussion("accent", undefined, 0.45);
    }
    state.updateQuickStartLabel();
  });

  moduleKeyBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissCadenceKeyHint(true);
    closeAllInlinePopovers(inlineKeyPopover);
    const isHidden = inlineKeyPopover.classList.toggle("hidden");
    moduleKeyBtn.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  moduleNotationKeyBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.exam?.active) return;
    closeAllInlinePopovers(inlineNotationKeyPopover);
    renderInlineNotationKeyPopover();
    const isHidden = inlineNotationKeyPopover.classList.toggle("hidden");
    moduleNotationKeyBtn.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  moduleNotationPaceBtn?.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    if (state.exam?.active) return;
    closeAllInlinePopovers(inlineNotationPacePopover);
    syncNotationPaceUI();
    const isHidden = inlineNotationPacePopover.classList.toggle("hidden");
    moduleNotationPaceBtn.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  inlineNotationPaceSlider?.addEventListener("input", (e) => {
    setNotationListenOnlyPace(e.target.value);
  });

  moduleTimeSigBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeAllInlinePopovers(inlineTimeSigPopover);
    const isHidden = inlineTimeSigPopover.classList.toggle("hidden");
    moduleTimeSigBtn.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  intervalHelpChipBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.exam?.active || !inlineIntervalHelpPopover) return;
    closeAllInlinePopovers(inlineIntervalHelpPopover);
    const isHidden = inlineIntervalHelpPopover.classList.toggle("hidden");
    intervalHelpChipBtn.classList.toggle("chip-open", !isHidden);
    intervalHelpChipBtn.setAttribute("aria-expanded", String(!isHidden));
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  });

  document.querySelectorAll("[data-inline-interval-help]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof setIntervalDistanceHelpPreference === "function") {
        setIntervalDistanceHelpPreference(btn.dataset.inlineIntervalHelp);
      }
      inlineIntervalHelpPopover?.classList.add("hidden");
      intervalHelpChipBtn?.classList.remove("chip-open");
      intervalHelpChipBtn?.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("exerciseHintsChipBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.exam?.active) return;
    closeAllInlinePopovers();
    if (typeof isExerciseHintsActive === "function" && typeof setExerciseHintsPreference === "function") {
      setExerciseHintsPreference(!isExerciseHintsActive());
    }
  });

  [inlineBpmPopover, inlineKeyPopover, inlineNotationKeyPopover, inlineNotationPacePopover, inlineTimeSigPopover, inlineIntervalHelpPopover, inlineModesRootPopover, inlineModesPadPopover, droneMixStrip, document.getElementById("inlineSingVoicePopover"), singAlongHint].forEach(pop => {
    pop?.addEventListener("click", (e) => e.stopPropagation());
  });

  // Tonleitern & Modi: Grundton-Badge öffnet die Grundton-Auswahl
  const toggleModesRootPopover = (e) => {
    e?.stopPropagation?.();
    if (!modesRootBadge?.classList.contains("module-badge-btn") || !inlineModesRootPopover) return;
    dismissModesRootHint(true);
    closeAllInlinePopovers(inlineModesRootPopover);
    renderModesRootPopover();
    const isHidden = inlineModesRootPopover.classList.toggle("hidden");
    modesRootBadge.classList.toggle("chip-open", !isHidden);
    if (!isHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
  };
  modesRootBadge?.addEventListener("click", toggleModesRootPopover);
  modesRootBadge?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleModesRootPopover(e);
    }
  });
  // aria-expanded/aria-controls der Pillen folgen ihren Fenstern; echte Reiter-Leisten mit Pfeiltasten
  initPillPopoverA11y();
  if (typeof initCategoryProgressResetUI === "function") initCategoryProgressResetUI();
  initRovingTablists();

  document.addEventListener("click", (e) => {
    closeAllInlinePopovers(singAlongHint);
    if (typeof closeSingAlongHint === "function") closeSingAlongHint({ intro: true, afterEvent: e });
    if (typeof closeSingMatchVoicePopover === "function") closeSingMatchVoicePopover();
  });

  function setActivePresetButton(presetKey) {
    document.querySelectorAll("[data-preset]").forEach(b => {
      setToggleActive(b, b.dataset.preset === presetKey);
    });
  }

  // Mixer Sliders & Presets
  ["Piano", "Guitar", "Strings", "Brass", "Voice", "Bass"].forEach(ch => {
    document.getElementById(`mix${ch}`)?.addEventListener("input", async (e) => {
      const key = ch.toLowerCase();
      state.mixer[key] = parseFloat(e.target.value);
      renderVolumePercent(e.target, document.getElementById(`val${ch}`), state.mixer[key]);
      // Sobald ein Preset manuell verändert wird, automatisch "Benutzerdefiniert" aktivieren & Stand sichern
      state.customMixer = { ...state.mixer };
      state.activePreset = "custom";
      setActivePresetButton("custom");
      if (typeof renderFreeplayInstrumentGrid === "function") renderFreeplayInstrumentGrid();
      await ensureAudioReady();
      audioEngine.setMixerGains(state.mixer);
    });
  });

  const MIX_PRESETS = {
    duo:       { piano: 0.90, guitar: 0.85, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 },
    ensemble:  { piano: 0.85, guitar: 0.70, strings: 0.45, brass: 0.00, voice: 0.00, bass: 0.80 },
    orchestra: { piano: 0.35, guitar: 0.00, strings: 0.85, brass: 0.65, voice: 0.00, bass: 0.85 },
    piano:     { piano: 0.90, guitar: 0.00, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 }
  };

  document.querySelectorAll("[data-preset]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const presetKey = btn.dataset.preset;
      const preset = presetKey === "custom" ? state.customMixer : MIX_PRESETS[presetKey];
      if (!preset) return;
      state.activePreset = presetKey;
      setActivePresetButton(presetKey);
      state.mixer = { voice: 0.00, ...preset };
      syncMixerSliders();
      await ensureAudioReady();
      audioEngine.setMixerGains(state.mixer);
    });
  });

  syncMixerSliders();
  setActivePresetButton(state.activePreset);

  // Einstellungen: Tonart, Tempo (Schieberegler inline & Modal), Taktart
  document.querySelectorAll("[data-keymode]").forEach(btn => {
    btn.addEventListener("click", () => {
      const chosenMode = btn.dataset.keymode;
      document.querySelectorAll("[data-keymode]").forEach(b => {
        setToggleActive(b, b.dataset.keymode === chosenMode);
      });
      state.settings.keyMode = chosenMode;
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) {
        startListenOnlyCycle();
      }
    });
  });

  const inlineBpmSlider = document.getElementById("inlineBpmSlider");

  function syncExerciseBpmUI(newBpm, isManualInExercise = false) {
    if (isManualInExercise) {
      state.hasManualExerciseBpm = true;
    }
    state.settings.randomBpm = false;
    state.settings.bpm = newBpm;
    state.activeBpm = newBpm;

    if (inlineBpmSlider) inlineBpmSlider.value = newBpm;
    syncExerciseTempoUI(newBpm);
  }

  // Manueller Tempo-Schieberegler im Übungsmodul:
  inlineBpmSlider?.addEventListener("input", (e) => {
    syncExerciseBpmUI(parseInt(e.target.value, 10), true);
  });

  document.querySelectorAll("[data-timesig]").forEach(btn => {
    btn.addEventListener("click", () => {
      const chosenSig = btn.dataset.timesig;
      document.querySelectorAll("[data-timesig]").forEach(b => {
        setToggleActive(b, b.dataset.timesig === chosenSig);
      });
      state.settings.timeSig = chosenSig;
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) {
        startListenOnlyCycle();
      }
    });
  });

  // Diagnose-Werkzeuge bei Fehlern
  document.getElementById("btnDiagBass")?.addEventListener("click", async () => {
    if (!state.wrongAnswerData) return;
    const ex = state.currentExercise;
    if (!(await ensureAudioReadyFor({ view: "exercise", exercise: ex, requireWrongAnswer: true }))) return;
    if (ex.type === "cadence") {
      audioEngine.playStep([], 1.2, state.wrongAnswerData.target.bass, "cadence");
    } else if (ex.type === "cadence-ending") {
      // Schlussarten: Basston-Schritt der letzten beiden Takte (z. B. Quintfall beim Ganzschluss)
      stopPlayback();
      const pair = (ex.hiddenIndices || [2, 3]).map(i => ex.bars?.[i]?.bass).filter(Boolean);
      const playId = audioEngine.playbackId;
      pair.forEach((bass, i) => {
        if (i === 0) audioEngine.playStep([], 0.9, bass, "cadence");
        else audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== playId) return;
          audioEngine.playStep([], 1.2, bass, "cadence");
        }, 850 * i);
      });
    } else if (ex.type === "intonation") {
      playIntonationReference(ex);
    } else if (ex.type === "prod-tone") {
      stopPlayback();
      audioEngine.playProductionTone(1000, 0.95);
    } else if (ex.type === "prod-eq-noise") {
      stopPlayback();
      audioEngine.playProductionNoiseEQ({
        mode: "ab-switch",
        freqHz: state.wrongAnswerData.target.freqHz,
        q: ex.q,
        gainDb: ex.boostDb,
        flatDurationSec: 0.75,
        boostDurationSec: 1.30
      });
    } else if (ex.type.startsWith("modes-")) {
      stopPlayback();
      audioEngine.playStep(ex.anchorNotes, 1.2, null, "cadence");
    } else if (ex.type.startsWith("rhythm-")) {
      const bpm = state.activeBpm || 90;
      if (ex.type === "rhythm-meter") {
        const pulse = buildRhythmMeterEvents(ex.targetItem.key, bpm, 1, true);
        audioEngine.playRhythmSequence(pulse.events);
      } else {
        const beatMs = 60000 / bpm;
        audioEngine.playRhythmSequence([
          [0, "accent", 0.92],
          [Math.round(beatMs), "tick", 0.68],
          [Math.round(2 * beatMs), "tick", 0.68],
          [Math.round(3 * beatMs), "tick", 0.68]
        ]);
      }
    } else if (ex.type === "chord-inversions" || ex.type === "chord-type-inversion") {
      stopPlayback();
      audioEngine.playStep([state.wrongAnswerData.target.bassNote || state.wrongAnswerData.target.refNote], 1.3, null, "interval");
    } else if (ex.type === "interval-drone") {
      stopPlayback();
      const padNotes = ex.padNotes || state.wrongAnswerData.target.padNotes || [state.wrongAnswerData.target.refNote];
      audioEngine.playInstrumentSample("strings", padNotes, 1.85, 0, audioEngine.dronePadGainScale, { attackSec: 0.14, releaseSec: 0.85 });
    } else {
      audioEngine.playStep([state.wrongAnswerData.target.refNote], 1.3, null, "interval");
    }
  });

  // Hörpaar der Fehler-Karte: eigene Wahl bzw. gesuchte Lösung einzeln anhören (js/playback.js)
  document.getElementById("btnDiagChosen")?.addEventListener("click", () => playWrongAnswerCompareSide("chosen"));
  document.getElementById("btnDiagTarget")?.addEventListener("click", () => playWrongAnswerCompareSide("target"));

  // Browser- & Android-Zurück-Geste / Zurück-Taste via History API synchronisieren
  appHistoryState.idx = 0;
  replaceAppHistory(null);

  window.addEventListener("popstate", (e) => {
    if (e.state && typeof e.state.idx === "number") {
      applyHistorySnapshot(e.state);
    } else {
      applyHistorySnapshot({
        idx: 0,
        view: "home",
        activeCategory: state.activeCategory,
        knowledgeTab: state.activeKnowledgeTab,
        knowledgeDetail: null,
        exerciseReturnView: state.exerciseReturnView,
        modal: null
      });
    }
  });

  initStartupSplash();
  showProfileRescueNotice();
  if (typeof setWebAudioSessionType === "function") {
    setWebAudioSessionType("playback");
  }
  const initPianoPrefs = getActivePianoSoundSettings();
  const initDroneMix = getActiveDroneMixSettings();
  audioEngine?.setPianoSoundProfile?.(initPianoPrefs.character, initPianoPrefs.instruments, initPianoPrefs.tone);
  audioEngine?.setDroneIntervalMix?.(initDroneMix.pad, initDroneMix.tone);
  // AudioContext + Faltungshall nicht synchron in DOMContentLoaded anlegen (~370 ms Freeze):
  // Erst direkt nach dem ersten Frame vorbereiten; ein früher Nutzer-Tipp entsperrt weiterhin synchron.
  const scheduleAudioPreload = () => {
    if (typeof audioEngine?.preload === "function" && !audioEngine.preparePromise) {
      Promise.resolve(audioEngine.preload(state.master.volume, state.master.muted, state.mixer)).catch(() => {});
    }
  };
  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(() => setTimeout(scheduleAudioPreload, 0));
  } else {
    setTimeout(scheduleAudioPreload, 0);
  }
  // Nach dem vollständigen Seitenstart (window.load) Wissenspaket der aktiven Sprache sowie HD-Maskottchen
  // gestaffelt nachladen, damit sie weder den Kaltstart noch Welle-1-Klaviersamples ausbremsen.
  const schedulePostLoadEnhancements = () => {
    setTimeout(() => {
      requestKnowledgeLanguage(state.settings.language);
    }, 0);
    const startHdMascot = () => {
      const runHd = () => {
        if (typeof loadMascotHdBundle === "function") loadMascotHdBundle();
      };
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(runHd, { timeout: 2500 });
      } else {
        setTimeout(runHd, 400);
      }
    };
    setTimeout(() => {
      const wave1 = audioEngine?.wave1SamplesPromise;
      if (wave1 && typeof wave1.then === "function") {
        Promise.race([
          wave1.catch(() => {}),
          new Promise(resolve => setTimeout(resolve, 2500))
        ]).then(startHdMascot);
      } else {
        startHdMascot();
      }
    }, 900);
  };
  if (document.readyState === "complete") {
    schedulePostLoadEnhancements();
  } else {
    window.addEventListener("load", schedulePostLoadEnhancements, { once: true });
  }
  armAudioUnlockListeners();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      if (typeof setWebAudioSessionType === "function" && !audioEngine?.captureSessionActive) {
        setWebAudioSessionType("playback");
      }
      if (typeof audioEngine?.isAudioUnlocked !== "function" || !audioEngine.isAudioUnlocked()) {
        audioEngine?.markAudioSessionInterrupted?.();
        armAudioUnlockListeners();
      }
      if (typeof onMidiAppForeground === "function") onMidiAppForeground();
      if (typeof onHearingComparisonForeground === "function") onHearingComparisonForeground();
      refreshHomeStaff();
    } else if (document.visibilityState === "hidden") {
      interruptHearingComparison();
      // Mikrofon der Singübungen überall schließen (der Tuner stoppt in js/tuner.js selbst)
      closeSingMatchMicUnattended();
      if (typeof onMidiAppBackground === "function") onMidiAppBackground();
      if (isIOSLikeDevice() && !window.Capacitor?.isNativePlatform?.()) {
        // iOS-Safari/Home-Bildschirm-App: WebAudio wird im Hintergrund unterbrochen → Sitzungen sauber stoppen
        // (die Android-App erledigt das über appStateChange in initCapacitorNativeBridge)
        if (typeof stopAllAudioSessionsForBackground === "function") stopAllAudioSessionsForBackground();
      }
    }
  });
  // Unterbrechung bei sichtbarer Seite (Siri, Wecker, Anruf-Banner): Sitzungen anhalten und Unlock-Listener neu scharf stellen,
  // damit schon der nächste beliebige Tipp die Ausgabe wieder freigibt
  if (audioEngine) {
    audioEngine.onSessionInterrupted = handleAudioSessionInterrupted;
  }
  initTabSwipeNavigation();
  initCapacitorNativeBridge();
  cleanupSharedProfileBackups();
  initPwaServiceWorker();
  if (typeof initAchievementsSystem === "function") {
    initAchievementsSystem();
  }
  initHearingComparison();
  if (typeof initPracticeInsights === "function") initPracticeInsights();
  initPracticeStats();
  if (typeof initCategoryDetailsToggle === "function") initCategoryDetailsToggle();
  if (typeof initDailyRound === "function") initDailyRound();
  if (typeof initLearningPaths === "function") initLearningPaths();
  initExerciseHaptics();
  if (typeof initLocalReminders === "function") initLocalReminders();
  applyThemeAndAppearance();
  if (typeof initAndroidWidgets === "function") initAndroidWidgets();
  syncAutoNextControls();
  if (typeof initTapLatencySettings === "function") initTapLatencySettings();
  if (typeof initMidiModule === "function") initMidiModule();
  document.getElementById("midiDirChipBtn")?.addEventListener("click", () => {
    if (typeof cycleMidiIntervalDirection === "function") cycleMidiIntervalDirection();
  });
  if (typeof initStoragePersistence === "function") initStoragePersistence().catch(() => {});
  initKeyboardFocusVisibility();
  initA11yFocus();
  syncPianoSoundControls();
  syncDroneMixControls();

  document.getElementById("dronePadVolSlider")?.addEventListener("input", (e) => {
    const pct = parseFloat(e.target.value);
    if (Number.isFinite(pct)) {
      setDroneMixValue("pad", pct / 100);
    }
  });

  document.getElementById("droneToneVolSlider")?.addEventListener("input", (e) => {
    const pct = parseFloat(e.target.value);
    if (Number.isFinite(pct)) {
      setDroneMixValue("tone", pct / 100);
    }
  });

  document.querySelectorAll("[data-mixer-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      switchMixerTab(btn.dataset.mixerTab);
    });
  });

  document.querySelectorAll("[data-piano-tone]").forEach(btn => {
    btn.addEventListener("click", () => setPianoTonePreference(btn.dataset.pianoTone));
  });

  document.querySelectorAll("[data-piano-char]").forEach(btn => {
    btn.addEventListener("click", () => {
      setPianoCharacterPreference(btn.dataset.pianoChar);
    });
  });

  document.querySelectorAll("[data-reverb-slider]").forEach(slider => {
    slider.addEventListener("input", (e) => {
      const pct = parseFloat(e.target.value);
      if (Number.isFinite(pct)) {
        setInstrumentReverbPreference(slider.dataset.reverbSlider, pct / 100);
      }
    });
  });

  document.querySelectorAll("[data-reverb-preview]").forEach(btn => {
    btn.addEventListener("click", () => {
      previewInstrumentReverbSound(btn.dataset.reverbPreview);
    });
  });

  const languageSelectEl = document.getElementById("languageSelect");
  if (languageSelectEl) {
    languageSelectEl.addEventListener("change", () => {
      if (typeof isLanguageAvailable === "function" && !isLanguageAvailable(languageSelectEl.value)) {
        syncLanguageControls(state.settings.language);
        return;
      }
      setLanguagePreference(languageSelectEl.value);
    });
  }

  document.querySelectorAll("[data-auto-next]").forEach(btn => {
    btn.addEventListener("click", () => {
      setAutoNextPreference(btn.dataset.autoNext);
    });
  });
  document.querySelectorAll("[data-auto-next-switch]").forEach(btn => {
    btn.addEventListener("click", () => {
      setAutoNextPreference(state.settings.autoNextAfterCorrect === false ? "on" : "off");
    });
  });
  document.querySelectorAll("[data-answer-sound-switch]").forEach(btn => {
    btn.addEventListener("click", () => {
      setPlayCorrectAnswerAudioPreference(!shouldPlayCorrectAnswerAudio());
    });
  });

  document.getElementById("wrongCompareSwitch")?.addEventListener("click", () => {
    setWrongAnswerComparePreference(!shouldPlayWrongAnswerCompare());
  });

  document.querySelectorAll("button[data-appearance]").forEach(btn => {
    btn.addEventListener("click", () => {
      setAppearancePreference(btn.dataset.appearance);
    });
  });

  document.querySelectorAll("[data-theme-choice]").forEach(card => {
    card.addEventListener("click", () => {
      setThemePreference(card.dataset.themeChoice);
    });
  });

  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    const colorSchemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemAppearanceChange = () => {
      if (state.settings.appearance === "system") {
        applyThemeAndAppearance();
      }
    };
    if (typeof colorSchemeMedia.addEventListener === "function") {
      colorSchemeMedia.addEventListener("change", onSystemAppearanceChange);
    } else if (typeof colorSchemeMedia.addListener === "function") {
      colorSchemeMedia.addListener(onSystemAppearanceChange);
    }
  }

  // Subtile Auswahl-/Tipp-Animation auf allen interaktiven Kacheln & Auswahlelementen
  document.addEventListener("click", (e) => {
    const tile = typeof e.target?.closest === "function"
      ? e.target.closest(
          ".category-nav-card, .subpage-node-btn, .warmup-range-btn, .ref-hub-card, .degree-btn, .opt-btn:not(:disabled), .theme-preview-item, .popover-pill-btn, .k-filter-pill, .knowledge-tab-btn, .tonic-btn, .answer-sound-btn, .listen-only-btn, .warmup-phase-pill, .overtone-btn, .category-help-btn, .btn-primary-action, .btn-secondary-action, .module-chip-btn, .btn-tool"
        )
      : null;
    if (tile) triggerTilePulse(tile);
  });

  // Transport-Steuerung im Einsing-Helfer (#viewWarmup)
  document.getElementById("warmupVoiceBtn")?.addEventListener("click", () => {
    toggleWarmupPopover("warmupVoicePopover", "warmupVoiceBtn");
  });
  document.getElementById("warmupSoundBtn")?.addEventListener("click", () => {
    toggleWarmupPopover("warmupSoundPopover", "warmupSoundBtn");
  });
  document.getElementById("warmupBpmBtn")?.addEventListener("click", () => {
    toggleWarmupPopover("warmupBpmPopover", "warmupBpmBtn");
  });

  document.querySelectorAll("[data-warmup-voice]").forEach(btn => {
    btn.addEventListener("click", () => {
      setWarmupVoiceRange(btn.dataset.warmupVoice);
    });
  });

  document.querySelectorAll("[data-warmup-sound]").forEach(btn => {
    btn.addEventListener("click", () => {
      setWarmupSoundMode(btn.dataset.warmupSound);
    });
  });

  document.getElementById("warmupBpmSlider")?.addEventListener("input", (e) => {
    setWarmupBpm(parseInt(e.target.value, 10) || WARMUP_DEFAULT_BPM);
  });

  document.getElementById("warmupKeyDownBtn")?.addEventListener("click", () => {
    shiftWarmupTranspose(-1);
  });
  document.getElementById("warmupReplayStepBtn")?.addEventListener("click", () => {
    replayWarmupRound();
  });
  document.getElementById("warmupKeyUpBtn")?.addEventListener("click", () => {
    shiftWarmupTranspose(1);
  });
  document.getElementById("warmupPrevBtn")?.addEventListener("click", () => {
    stepWarmupIndex(-1);
  });
  document.getElementById("warmupPlayBtn")?.addEventListener("click", () => {
    toggleWarmupPlayPause();
  });
  document.getElementById("warmupNextBtn")?.addEventListener("click", () => {
    stepWarmupIndex(1);
  });

  // Leertaste als Takt-/Tap-Taste (Rhythmus) bzw. Start/Pause (Einsing-Helfer); Escape schließt Tutorial
  document.addEventListener("keydown", (e) => {
    const tutorialOpen = typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive();
    if (e.key === "Escape" && tutorialOpen && !getOpenModalName()) {
      dismissExerciseTutorialByUser();
      return;
    }
    // Escape schließt zuerst offene Pillen-Fenster & Dropdowns (auch innerhalb von Fenstern), Fokus zurück auf die Pille
    if (e.key === "Escape" && !e.defaultPrevented && typeof hasOpenTransientPopover === "function" && hasOpenTransientPopover()) {
      e.preventDefault();
      closeTransientPopoversFromKeyboard();
      return;
    }
    // Escape schließt das Prüfungs-Abbruch-Banner wie „Weiterprüfen“ (Fokus zurück zum Auslöser)
    const examAbortBanner = document.getElementById("examAbortConfirmBanner");
    if (e.key === "Escape" && !e.defaultPrevented && !getOpenModalName() && examAbortBanner && !examAbortBanner.classList.contains("hidden")) {
      e.preventDefault();
      cancelExamAbort();
      return;
    }
    // Escape schließt das offene Modal (oder zuerst die Unter-Ansicht in Einstellungen / Über)
    if (e.key === "Escape" && !e.defaultPrevented && getOpenModalName()) {
      e.preventDefault();
      if (getOpenModalName() === "settings" && typeof isSettingsSubViewOpen === "function" && isSettingsSubViewOpen()) {
        closeSettingsSubView();
        return;
      }
      if (getOpenModalName() === "about" && typeof isAboutSubPaneOpen === "function" && isAboutSubPaneOpen()) {
        closeAboutSubPane();
        return;
      }
      closeActiveModal();
      return;
    }
    if (e.code !== "Space" && e.key !== " ") return;
    if (e.repeat) return;
    const tag = e.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    // Per Tastatur fokussierte Bedienelemente behalten die Leertaste (Knopf auslösen, Dropdown öffnen) –
    // außer dem Tap-Pad, das genau dafür da ist. Nach Mausklick (kein :focus-visible) bleibt die Abkürzung.
    const focusedControl = e.target?.closest?.('button, a[href], summary, [role="button"], [role="option"], [role="listbox"], [role="menuitem"], [role="switch"], [role="checkbox"], [contenteditable=""], [contenteditable="true"]');
    if (focusedControl && focusedControl.id !== "rhythmTapPadBtn" && !focusedControl.matches("[data-aural-pad]")) {
      let keyboardFocused = true;
      try { keyboardFocused = focusedControl.matches(":focus-visible"); } catch (_) {}
      if (keyboardFocused) return;
    }
    if (getOpenModalName()) return;

    if (state.currentView === "warmup") {
      e.preventDefault();
      toggleWarmupPlayPause();
      return;
    }

    if (state.currentView === "metronome") {
      e.preventDefault();
      toggleMetronomePlayback();
      return;
    }

    if (state.currentView === "exercise" && state.currentExercise?.type === "aural-pulse" && document.querySelector("[data-aural-pad]")) {
      e.preventDefault();
      if (tutorialOpen) return;
      const ex = state.currentExercise;
      if (ex.pulseSession) auralTap(ex, e);
      else if (!state.isPlaying && !ex.entryResult && !isAuralTapLocked(ex)) playSequence();
      return;
    }
    if (state.currentView !== "exercise" || state.settings.mode !== "rhythm-tap" || state.listenOnly?.active) return;
    // Offenes Tutorial: Leertaste darf weder Wiedergabe starten noch in die Vorführung tippen
    if (tutorialOpen) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    const session = state.rhythmTapSession;
    if (session && !session.ended) {
      if (session.phase === "listen") {
        handleRhythmTapInput(null, null, e);
      }
    } else if (!state.isPlaying && !isSuccessEchoActive() && !isRhythmTapStartLocked()) {
      if (state.exam?.active) {
        if (!state.exam.currentAnswered) triggerExamPlayAction();
      } else {
        playSequence();
      }
    }
  });
});
