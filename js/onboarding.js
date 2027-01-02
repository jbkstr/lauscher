// =====================================================
// WILLKOMMENS-ASSISTENT & STARTBILDSCHIRM (#welcomeOnboarding, #startupSplash)
// =====================================================
"use strict";

const WELCOME_WIZARD_BASE_STEPS = [
  "welcomeStepLang",
  ...(WELCOME_FIRST_SOUND_ENABLED ? ["welcomeStepFirstSound"] : []),
  "welcomeStepProfile",
  "welcomeStepFocus"
];

// Mit geteilten Einstellungen (#set=…, js/settings-share.js) ersetzt eine Karte die Fragen zu Profil und Schwerpunkt
const WELCOME_WIZARD_SHARED_STEPS = [
  "welcomeStepLang",
  "welcomeStepShared"
];

// Mit einer Hausaufgabe (#hw=…, js/homework.js) kommt gleich nach der Sprache die Aufgabe. Wer sie startet, bekommt die
// übrigen Schritte beim nächsten App-Start, wer erst einrichten möchte, findet die Aufgabe danach wieder.
const WELCOME_WIZARD_HOMEWORK_STEP = "welcomeStepHomework";

const ALL_WELCOME_WIZARD_STEPS = [
  "welcomeStepLang",
  "welcomeStepFirstSound",
  "welcomeStepProfile",
  "welcomeStepFocus",
  "welcomeStepShared",
  "welcomeStepHomework",
  "welcomeStepGoal",
  "welcomeStepBlocks",
  "welcomeStepStats",
  "welcomeStepReminder",
  "welcomeStepGreet"
];

/** Erste Übung nach „Ich fange gerade erst an“ und „Ein Kind möchte üben“, solange kein Lernpfad gewählt ist: Dur oder Moll */
const WELCOME_FIRST_EXERCISE = { mode: "interval-chords", chordDifficulty: CHORD_ENTRY_LEVEL };

const _welcomeOnboardingState = {
  currentStep: 0,
  noInstrument: false,         // „Kein Instrument“ angetippt: Leer allein heißt noch keine Antwort
  start: null,                 // Antwort auf „Wie möchtest du anfangen?“: "new", "child", "known" oder noch keine
  keptFocuses: null,           // Schwerpunkte und Lernpfade der anderen Antworten (chooseWelcomeStart)
  keptPaths: {},
  showAllPaths: false,
  beginnerIntroOptIn: false,   // „Hörst du den Unterschied?“ zeigen
  shared: null,                // Geteilte Einstellungen aus einem Link: { payload, baseline, undo, fromUrl }
  homework: null,              // Hausaufgabe aus einem Link, solange ihre Karte im Assistenten steht
  selecting: false,
  exiting: false,
  stepTimer: null,
  autoTimer: null,
  exitTimer: null
};

// Mindestzeit des Startbildschirms ab Seitenaufruf, damit er auf schnellen Geräten nicht nur aufblitzt.
// Danach verschwindet er, sobald die App bereit ist.
const SPLASH_MIN_VISIBLE_MS = 700;
const SPLASH_MIN_VISIBLE_REDUCED_MS = 450;
const WELCOME_AUTO_ADVANCE_MS = 9000;     // so lange läuft auch der Balken (welcomeAutoProgress in css/modals-onboarding.css)
const WELCOME_MUSIC_WAIT_STEPS = 15;      // höchstens 1,5 s auf die Instrumente warten

/** Letzter Schritt: Musik und Balken beginnen gemeinsam. Laden die Instrumente noch, warten beide kurz auf sie. */
function startWelcomeGreeting(waitSteps = WELCOME_MUSIC_WAIT_STEPS) {
  if (waitSteps > 0 && !isWelcomeMusicSettled()) {
    _welcomeOnboardingState.autoTimer = setTimeout(() => startWelcomeGreeting(waitSteps - 1), 100);
    return;
  }
  startWelcomeMusic();
  document.getElementById("welcomeAutoFill")?.classList.add("is-counting");
  _welcomeOnboardingState.autoTimer = setTimeout(completeWelcomeOnboarding, WELCOME_AUTO_ADVANCE_MS);
}

function hasLocalReminderOnboardingStep() {
  return typeof getLocalNotificationsPlugin === "function" && Boolean(getLocalNotificationsPlugin());
}

function getActiveWelcomeWizardSteps() {
  const steps = [...(_welcomeOnboardingState.shared ? WELCOME_WIZARD_SHARED_STEPS : WELCOME_WIZARD_BASE_STEPS)];
  if (_welcomeOnboardingState.homework) steps.splice(1, 0, WELCOME_WIZARD_HOMEWORK_STEP);
  if (_welcomeOnboardingState.start === "new") steps.push("welcomeStepGoal");
  if (_welcomeOnboardingState.beginnerIntroOptIn) steps.push("welcomeStepBlocks");
  steps.push("welcomeStepStats");
  if (hasLocalReminderOnboardingStep()) {
    steps.push("welcomeStepReminder");
  }
  steps.push("welcomeStepGreet");
  return steps;
}

function clearWelcomeOnboardingTimers() {
  if (_welcomeOnboardingState.stepTimer) {
    clearTimeout(_welcomeOnboardingState.stepTimer);
    _welcomeOnboardingState.stepTimer = null;
  }
  if (_welcomeOnboardingState.autoTimer) {
    clearTimeout(_welcomeOnboardingState.autoTimer);
    _welcomeOnboardingState.autoTimer = null;
  }
  if (_welcomeOnboardingState.exitTimer) {
    clearTimeout(_welcomeOnboardingState.exitTimer);
    _welcomeOnboardingState.exitTimer = null;
  }
}

/**
 * Hält den 9-Sekunden-Auto-Advance und die Begrüßungsmusik auf dem letzten Onboarding-Schritt an,
 * wenn die App in den Hintergrund geht oder Audio unterbrochen wird.
 */
function pauseWelcomeOnboardingForBackground() {
  if (!isWelcomeOnboardingOpen()) return;
  if (_welcomeOnboardingState.autoTimer) {
    clearTimeout(_welcomeOnboardingState.autoTimer);
    _welcomeOnboardingState.autoTimer = null;
  }
  stopWelcomeSounds();
  const activeSteps = getActiveWelcomeWizardSteps();
  const activeStepId = activeSteps[_welcomeOnboardingState.currentStep];
  if (activeStepId === "welcomeStepGreet") {
    document.getElementById("welcomeAutoFill")?.classList.remove("is-counting");
    if (typeof fadeOutWelcomeMusic === "function") fadeOutWelcomeMusic();
  }
}

/** Hörbeispiele der Schritte anhalten (js/welcome-first-sound.js und das Lazy-Modul js/welcome-blocks.js) */
function stopWelcomeSounds() {
  stopWelcomeFirstSound();
  if (typeof stopWelcomeBlocks === "function") stopWelcomeBlocks();
}

/** Hörbeispiel aus „Hörst du den Unterschied?“ (Lazy-Modul js/welcome-blocks.js) */
function pressWelcomeBlock(key) {
  prepareAudioNonBlocking(); // iPhone: direkt beim Tipp
  ensureLazyModuleLoaded("welcome-blocks").then(ok => { if (ok) playWelcomeBlock(key); });
}

function getWelcomeText(key, fallback) {
  const lang = state?.settings?.language || "de";
  return (typeof getStaticI18nText === "function" && getStaticI18nText(key, lang)) || fallback;
}

function syncWelcomeBeginnerUI() {
  const greetBegBtn = document.getElementById("welcomeGreetBeginnerBtn");
  if (greetBegBtn) {
    greetBegBtn.classList.toggle("hidden", _welcomeOnboardingState.beginnerIntroOptIn);
  }
}

function setWelcomeBeginnerIntroOptIn(enabled) {
  _welcomeOnboardingState.beginnerIntroOptIn = Boolean(enabled);
  syncWelcomeBeginnerUI();
  renderWelcomeProgress(_welcomeOnboardingState.currentStep);
}

/**
 * Antwort auf „Wie möchtest du anfangen?“. Jede Antwort zeigt nur ihre eigenen Fragen. Was eine andere gefragt hat, gilt
 * dann nicht mehr und kommt beim Zurückwechseln wieder. Sonst bliebe eine Wahl in Kraft, die niemand mehr sieht.
 */
function chooseWelcomeStart(start) {
  const wizard = _welcomeOnboardingState;
  if (start === wizard.start) return;
  const pathId = getActiveLearningPath()?.id || "";
  if (wizard.start) wizard.keptPaths[wizard.start] = pathId;
  if (start === "known") {
    if (wizard.keptFocuses) setWelcomeFocuses(wizard.keptFocuses);
  } else if (wizard.start === "known" || !wizard.start) {
    wizard.keptFocuses = getResolvedProfileFocuses(state.profile);
    setWelcomeFocuses(["allround"]);
  }
  if (isExplorerModeEnabled() !== (start === "child")) setExplorerMode(start === "child", { toast: false });
  if (wizard.start) setActiveLearningPathId(wizard.keptPaths[start] || "");
  wizard.start = start;
  wizard.showAllPaths = false;
  setWelcomeBeginnerIntroOptIn(start !== "known");
  renderWelcomeFocusStep();
}

function setWelcomeFocuses(focuses) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.focuses = [...focuses];
  state.profile.focus = focuses[0] || "allround";
  saveUserProfile(state.profile);
  renderProfileAccountView();
  renderHomeProfileGreeting();
}

/** Wer neu ist und kein Ziel gewählt hat, beginnt mit der leichtesten Hörübung. Gemerkt, sonst gilt sie nach einem Neustart nicht mehr */
function applyWelcomeFirstExercise() {
  const { start } = _welcomeOnboardingState;
  if ((start !== "new" && start !== "child") || getActiveLearningPath()) return;
  Object.assign(state.settings, WELCOME_FIRST_EXERCISE);
  rememberPracticeProgress();
  saveUserProfile(state.profile);
  renderProfileAccountView();
  renderHomeProfileGreeting();
}

/** Zeichnungen im Assistenten (Lazy-Modul js/welcome-blocks.js), bis dahin bleibt der Platz frei */
function showWelcomeArt() {
  ensureLazyModuleLoaded("welcome-blocks").then(ok => { if (ok) renderWelcomeArt(); });
}

function renderWelcomeProgress(stepIdx = _welcomeOnboardingState.currentStep) {
  const activeSteps = getActiveWelcomeWizardSteps();
  const total = activeSteps.length;
  const idx = Math.max(0, Math.min(total - 1, Number(stepIdx) || 0));
  // Die Hausaufgabe gehört nicht zum Einrichten, „Schritt 2 von 7“ würde dort nur abschrecken
  document.getElementById("welcomeProgressHeader")?.classList.toggle("hidden", activeSteps[idx] === WELCOME_WIZARD_HOMEWORK_STEP);
  const textEl = document.getElementById("welcomeProgressText");
  const fillEl = document.getElementById("welcomeProgressFill");
  if (textEl) {
    textEl.textContent = getWelcomeText("welcome.stepProgress", "Schritt {n} von {total}")
      .replace("{n}", String(idx + 1))
      .replace("{total}", String(total));
  }
  if (fillEl?.style) {
    fillEl.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
  }
}

/** Die Liste steht fest in index.html. Liefert den Knopf, der schon vor dem Laden der App getippt wurde. */
function bindWelcomeLanguageList() {
  const listEl = document.getElementById("welcomeLangList");
  if (!listEl || typeof listEl.querySelectorAll !== "function") return null;
  if (!listEl.hasAttribute("data-bound")) {
    listEl.setAttribute("data-bound", "1");
    listEl.addEventListener("click", e => {
      const btn = e.target.closest?.(".welcome-lang-btn");
      if (!btn) return;
      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) e.preventDefault?.();
      selectWelcomeLanguage(btn.dataset.welcomeLang, btn);
    });
  }
  const waiting = listEl.querySelector(".is-waiting");
  listEl.querySelectorAll(".is-selected").forEach(btn => {
    btn.classList.remove("is-selected", "is-waiting");
    btn.removeAttribute("aria-busy");
  });
  return waiting;
}

function renderWelcomeProfileStep() {
  const p = state.profile || createDefaultProfile();
  const nameInput = document.getElementById("welcomeProfileNameInput");
  if (nameInput && nameInput.value !== (p.name || "")) {
    nameInput.value = p.name || "";
  }
  const instWrap = document.getElementById("welcomeInstrumentsGroup");
  if (!instWrap || typeof document.createElement !== "function") return;
  instWrap.innerHTML = "";
  PROFILE_INSTRUMENT_OPTIONS.forEach(inst => {
    const active = (p.instruments || []).includes(inst);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `k-filter-pill${active ? " active" : ""}`;
    btn.dataset.welcomeInst = inst;
    btn.setAttribute?.("aria-pressed", String(active));
    btn.textContent = getLocalizedProfileInstrumentLabel(inst);
    btn.addEventListener("click", () => {
      if (!state.profile) state.profile = createDefaultProfile();
      const set = new Set(state.profile.instruments || []);
      if (set.has(inst)) set.delete(inst);
      else set.add(inst);
      _welcomeOnboardingState.noInstrument = false;
      state.profile.instruments = PROFILE_INSTRUMENT_OPTIONS.filter(i => set.has(i));
      saveUserProfile(state.profile);
      renderProfileAccountView();
      renderHomeProfileGreeting();
      renderWelcomeProfileStep();
    });
    instWrap.appendChild(btn);
  });

  const hasNone = _welcomeOnboardingState.noInstrument && !p.instruments?.length;
  const noneBtn = document.createElement("button");
  noneBtn.type = "button";
  noneBtn.className = `k-filter-pill${hasNone ? " active" : ""}`;
  noneBtn.dataset.welcomeInst = "none";
  noneBtn.setAttribute?.("aria-pressed", String(hasNone));
  noneBtn.textContent = tr("Kein Instrument", "No instrument");
  noneBtn.addEventListener("click", () => {
    if (!state.profile) state.profile = createDefaultProfile();
    _welcomeOnboardingState.noInstrument = true;
    state.profile.instruments = [];
    saveUserProfile(state.profile);
    renderProfileAccountView();
    renderHomeProfileGreeting();
    renderWelcomeProfileStep();
  });
  instWrap.appendChild(noneBtn);
}

function renderWelcomeFocusStep() {
  const { start, showAllPaths } = _welcomeOnboardingState;
  document.querySelectorAll("[data-welcome-start]").forEach(btn => setToggleActive(btn, btn.dataset.welcomeStart === start));
  document.getElementById("welcomeFocusWrap")?.classList.toggle("hidden", start !== "known");
  document.getElementById("welcomePathWrap")?.classList.toggle("hidden", start !== "known");
  if (start !== "known") return;
  renderWelcomeFocusChoices();
  renderWelcomePathChoices({ showAll: showAllPaths });
}

/** „Was möchtest du lernen?“: Ohne Tipp gilt „Erst mal ausprobieren“, deshalb ist das schon gewählt. */
function renderWelcomeGoalStep() {
  const listEl = document.getElementById("welcomeGoalList");
  if (!listEl) return;
  const activeId = getActiveLearningPath()?.id || "";
  listEl.innerHTML = getWelcomeGoals().map(goal => {
    const isActive = goal.id === activeId;
    return `
      <button type="button" class="welcome-choice-card welcome-goal-card${isActive ? " active" : ""}" data-welcome-goal="${escapeHtml(goal.id)}" aria-pressed="${isActive}">
        <span class="welcome-scene" data-welcome-art="${escapeHtml(goal.id || "try")}" aria-hidden="true"></span>
        <strong>${escapeHtml(goal.title())}</strong>
        <span>${escapeHtml(goal.desc())}</span>
      </button>`;
  }).join("");
  listEl.querySelectorAll("[data-welcome-goal]").forEach(btn => {
    btn.addEventListener("click", () => {
      setActiveLearningPathId(btn.dataset.welcomeGoal);
      listEl.querySelectorAll("[data-welcome-goal]").forEach(other => setToggleActive(other, other === btn));
    });
  });
  showWelcomeArt();
}

function renderWelcomeFocusChoices() {
  const listEl = document.getElementById("welcomeFocusList");
  if (!listEl) return;
  const activeFocuses = getResolvedProfileFocuses(state.profile);
  listEl.innerHTML = Object.keys(PROFILE_FOCUS_OPTIONS).map(key => {
    const isActive = activeFocuses.includes(key);
    return `<button type="button" class="k-filter-pill${isActive ? " active" : ""}" data-welcome-focus="${key}" aria-pressed="${isActive}">${escapeHtml(getLocalizedProfileFocus(key).label)}</button>`;
  }).join("");
  listEl.querySelectorAll("[data-welcome-focus]").forEach(btn => {
    btn.addEventListener("click", () => {
      setWelcomeFocuses(toggleProfileFocusValue(getResolvedProfileFocuses(state.profile), btn.dataset.welcomeFocus));
      renderWelcomeFocusStep();
    });
  });
}

function renderWelcomeGreetStep() {
  const greetMascot = document.getElementById("welcomeGreetMascot");
  const greetTitle = document.getElementById("welcomeGreetTitle");
  const greetBody = document.getElementById("welcomeGreetBody");
  const continueBtn = document.getElementById("welcomeContinueBtn");
  const redirectHint = document.getElementById("welcomeRedirectHint");

  if (greetMascot) {
    greetMascot.innerHTML = getMascotSVG("happy", { slot: "welcomeGreet" });
  }
  const userName = String(state.profile?.name || "").trim();
  if (greetTitle) {
    greetTitle.textContent = userName
      ? getWelcomeText("welcome.greetNamedTitle", "Hallo, {name}! Schön, dass du da bist.").replace("{name}", userName)
      : getWelcomeText("welcome.greetTitle", "Hallo! Schön, dass du da bist.");
  }
  if (greetBody) {
    greetBody.textContent = getWelcomeText("welcome.greetBody", "Ich bin Lauscher und freue mich darauf, mit dir zu hören, Noten zu entdecken und Musik zu verstehen. Viel Freude und Erfolg beim Lernen!");
  }
  if (continueBtn) {
    continueBtn.textContent = getWelcomeText("welcome.continueBtn", "Los geht’s →");
  }
  if (redirectHint) {
    redirectHint.textContent = getWelcomeText("welcome.redirectHint", "Du wirst gleich zur Startseite weitergeleitet …");
  }
  syncWelcomeBeginnerUI();
}

function bindWelcomeOnboardingControls() {
  const overlay = document.getElementById("welcomeOnboarding");
  if (!overlay || overlay._welcomeWizardBound) return;
  overlay._welcomeWizardBound = true;

  document.getElementById("welcomeRestoreBtn")?.addEventListener("click", () => {
    setWelcomeRestoreStatus("");
    if (typeof openProfileBackupFilePicker === "function") openProfileBackupFilePicker();
  });
  overlay.querySelectorAll("[data-welcome-sync]").forEach(btn => {
    btn.classList.toggle("hidden", !isDeviceSyncAvailable());
    btn.addEventListener("click", () => {
      stopWelcomeSounds();
      openAccountSheet("sync");
    });
  });
  document.getElementById("welcomePasteLinkBtn")?.addEventListener("click", (e) => {
    const form = document.getElementById("welcomePasteLinkForm");
    const open = Boolean(form?.classList.contains("hidden"));
    form?.classList.toggle("hidden", !open);
    e.currentTarget.setAttribute("aria-expanded", String(open));
    if (open) document.getElementById("welcomePasteLinkInput")?.focus();
  });
  document.getElementById("welcomePasteLinkForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    submitWelcomePastedLink();
  });
  document.getElementById("welcomePasteLinkInput")?.addEventListener("input", (e) => {
    setPasteLinkStatus(document.getElementById("welcomePasteLinkStatus"), e.target, "");
  });
  document.getElementById("welcomeSharedApplyBtn")?.addEventListener("click", () => {
    if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
    acceptWelcomeSharedSettings();
  });
  document.getElementById("welcomeSharedDeclineBtn")?.addEventListener("click", declineWelcomeSharedSettings);
  document.getElementById("welcomeSharedCopyBtn")?.addEventListener("click", () => {
    copyReceivedSettingsLink(_welcomeOnboardingState.shared?.payload);
  });
  document.getElementById("welcomeHomeworkCopyBtn")?.addEventListener("click", () => copyReceivedSettingsLink(_welcomeOnboardingState.homework));
  document.getElementById("welcomeHomeworkLaunchBtn")?.addEventListener("click", launchWelcomeHomework);
  document.getElementById("welcomeHomeworkLaterBtn")?.addEventListener("click", postponeWelcomeHomework);
  ["welcomeStartNewBtn", "welcomeStartChildBtn", "welcomeStartKnownBtn"].forEach(id => {
    const btn = document.getElementById(id);
    btn?.addEventListener("click", () => chooseWelcomeStart(btn.dataset.welcomeStart));
  });
  document.getElementById("welcomePathMoreBtn")?.addEventListener("click", () => {
    _welcomeOnboardingState.showAllPaths = !_welcomeOnboardingState.showAllPaths;
    renderWelcomeFocusStep();
  });
  document.getElementById("welcomeGreetBeginnerBtn")?.addEventListener("click", () => {
    setWelcomeBeginnerIntroOptIn(true);
    goToWelcomeStep(getActiveWelcomeWizardSteps().indexOf("welcomeStepBlocks"));
  });

  const nameInput = document.getElementById("welcomeProfileNameInput");
  if (nameInput) {
    nameInput.addEventListener("input", () => {
      if (!state.profile) state.profile = createDefaultProfile();
      state.profile.name = truncateUserText(nameInput.value || "", 24);
      saveUserProfile(state.profile);
      renderProfileAccountView();
      renderHomeProfileGreeting();
    });
  }

  document.getElementById("welcomeContinueBtn")?.addEventListener("click", () => {
    completeWelcomeOnboarding();
  });

  bindWelcomeFirstSoundControls();
  overlay.querySelectorAll("[data-welcome-sound]").forEach(btn => {
    btn.addEventListener("click", () => pressWelcomeBlock(btn.dataset.welcomeSound));
  });
  [
    "welcomeFirstSoundBackBtn", "welcomeFirstSoundNextBtn",
    "welcomeProfileBackBtn", "welcomeProfileNextBtn",
    "welcomeFocusBackBtn", "welcomeFocusNextBtn",
    "welcomeGoalBackBtn", "welcomeGoalNextBtn",
    "welcomeBlocksBackBtn", "welcomeBlocksNextBtn",
    "welcomeStatsBackBtn", "welcomeStatsNextBtn",
    "welcomeReminderBackBtn", "welcomeReminderNextBtn",
    "welcomeGreetBackBtn"
  ].forEach(btnId => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
      const dir = (btn.dataset?.welcomeNav === "prev" || btnId.endsWith("BackBtn")) ? -1 : 1;
      goToWelcomeStep(_welcomeOnboardingState.currentStep + dir);
    });
  });
}

// Barrierefreiheit: Der Assistent ist ein Vollbild-Dialog außerhalb von .app-shell. Solange er offen ist, sind App und
// untere Leiste inert (gleiche Regel wie bei Modals, syncModalAccessibility in js/navigation.js), der Dialog trägt den
// Namen des aktiven Schritts und der Fokus wandert beim Schrittwechsel auf dessen Überschrift.
function setWelcomeOnboardingBackgroundInert(open) {
  if (typeof document === "undefined") return;
  const modalOpen = typeof getOpenModalName === "function" && Boolean(getOpenModalName());
  const inert = Boolean(open) || modalOpen;
  const shell = document.querySelector(".app-shell");
  if (shell) shell.inert = inert;
  const bottomBar = document.getElementById("appBottomBar");
  if (bottomBar) bottomBar.inert = inert;
}

/** Überschrift eines Schritts: welcomeStepProfile → welcomeProfileTitle (Konvention in index.html). */
function getWelcomeStepHeadingId(stepId) {
  return String(stepId || "").replace(/^welcomeStep/, "welcome") + "Title";
}

function focusWelcomeStep(stepId) {
  if (typeof document === "undefined") return;
  const overlay = document.getElementById("welcomeOnboarding");
  if (!overlay) return;
  const heading = document.getElementById(getWelcomeStepHeadingId(stepId));
  if (heading) overlay.setAttribute("aria-labelledby", heading.id);
  // Liegt ein Modal darüber („Sicherung laden“), bleibt der Fokus dort
  if (overlay.inert || !heading) return;
  if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
  try { heading.focus({ preventScroll: true }); } catch (_) { heading.focus?.(); }
}

function goToWelcomeStep(targetIdx, options = {}) {
  if (_welcomeOnboardingState.exiting) return;
  const activeSteps = getActiveWelcomeWizardSteps();
  const total = activeSteps.length;
  const nextIdx = Math.max(0, Math.min(total - 1, Number(targetIdx) || 0));
  const prevIdx = _welcomeOnboardingState.currentStep;
  const prevStepId = activeSteps[prevIdx] || ALL_WELCOME_WIZARD_STEPS[prevIdx];
  const nextStepId = activeSteps[nextIdx];

  clearWelcomeOnboardingTimers();
  stopWelcomeSounds();
  fadeOutWelcomeMusic();
  if (nextIdx > 0) prepareWelcomeMusic();
  _welcomeOnboardingState.currentStep = nextIdx;
  _welcomeOnboardingState.selecting = false;

  document.getElementById("welcomeAutoFill")?.classList.remove("is-counting");

  renderWelcomeProgress(nextIdx);
  if (nextStepId === "welcomeStepFirstSound") renderWelcomeFirstSoundStep();
  if (nextStepId === "welcomeStepProfile") {
    prefetchLazyModuleOnIdle("welcome-blocks"); // Zeichnungen für den nächsten Schritt
    renderWelcomeProfileStep();
  }
  if (nextStepId === "welcomeStepFocus") {
    renderWelcomeFocusStep();
    showWelcomeArt();
  }
  if (nextStepId === "welcomeStepShared") renderWelcomeSharedStep();
  if (nextStepId === WELCOME_WIZARD_HOMEWORK_STEP) renderWelcomeHomeworkStep();
  if (nextStepId === "welcomeStepGoal") renderWelcomeGoalStep();
  if (nextStepId === "welcomeStepBlocks") showWelcomeArt();
  if (nextStepId === "welcomeStepStats") renderWelcomeStatsStep();
  if (nextStepId === "welcomeStepReminder" && typeof renderLocalReminderSettingsUI === "function") {
    renderLocalReminderSettingsUI();
  }
  if (nextStepId === "welcomeStepGreet") {
    if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
    renderWelcomeGreetStep();
  }

  const applyStepVisibility = () => {
    ALL_WELCOME_WIZARD_STEPS.forEach((stepId) => {
      const el = document.getElementById(stepId);
      if (!el) return;
      el.classList.remove("is-step-exiting");
      el.classList.toggle("hidden", stepId !== nextStepId);
    });
    // Jeder Schritt beginnt oben, auch wenn man im vorigen nach unten gescrollt hat
    const overlay = document.getElementById("welcomeOnboarding");
    if (overlay && (nextIdx > 0 || prevIdx !== nextIdx)) overlay.scrollTop = 0;
    if (!options.skipFocus && isWelcomeOnboardingOpen()) focusWelcomeStep(nextStepId);
    if (nextStepId === "welcomeStepGreet") startWelcomeGreeting();
  };

  const prevEl = prevStepId && prevStepId !== nextStepId ? document.getElementById(prevStepId) : null;
  if (options.immediate || !prevEl) {
    applyStepVisibility();
    return;
  }

  const prefersReduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  prevEl.classList.add("is-step-exiting");
  _welcomeOnboardingState.stepTimer = setTimeout(() => {
    _welcomeOnboardingState.stepTimer = null;
    applyStepVisibility();
  }, prefersReduced ? 80 : 210);
}

function isWelcomeOnboardingOpen() {
  const overlay = typeof document !== "undefined" ? document.getElementById("welcomeOnboarding") : null;
  return Boolean(overlay && !overlay.classList.contains("hidden") && !_welcomeOnboardingState.exiting);
}

// ---------- Geteilte Einstellungen (js/settings-share.js) ----------

function setWelcomeSharedSettings(payload, { fromUrl = false } = {}) {
  _welcomeOnboardingState.shared = { payload, fromUrl, baseline: null, undo: null };
}

/** Link im offenen Assistenten eingefügt oder geöffnet: gleich zur Karte, vor der Sprachwahl erst danach. */
function offerSharedSettingsInWelcome(payload) {
  _welcomeOnboardingState.shared?.undo?.();
  setWelcomeSharedSettings(payload);
  if (_welcomeOnboardingState.currentStep === 0) renderWelcomeProgress();
  else goToWelcomeStep(getActiveWelcomeWizardSteps().indexOf("welcomeStepShared"));
  return true;
}

function renderWelcomeSharedStep() {
  const shared = _welcomeOnboardingState.shared;
  if (!shared) return;
  // Vergleich mit dem Stand vor dem Übernehmen, damit die Liste beim Zurückgehen gleich bleibt
  if (!shared.undo) shared.baseline = readCurrentSharedSettings();
  const titleEl = document.getElementById("welcomeSharedCustomTitle");
  if (titleEl) {
    titleEl.textContent = shared.payload.title || "";
    titleEl.classList.toggle("hidden", !shared.payload.title);
  }
  renderSharedSettingsList(document.getElementById("welcomeSharedList"), shared.payload.values, { baseline: shared.baseline, firstRun: true });
  renderSharedLinkAppHint("welcomeSharedAppHint", { show: shared.fromUrl, hash: encodeHomeworkHash(shared.payload) });
}

function acceptWelcomeSharedSettings() {
  const shared = _welcomeOnboardingState.shared;
  if (!shared) return;
  if (!shared.undo) shared.undo = applySharedSettings(shared.payload.values);
  clearHomeworkUrlHash();
  goToWelcomeStep(getActiveWelcomeWizardSteps().indexOf("welcomeStepStats"));
}

/** „Selbst einrichten“: Die Fragen des Assistenten kommen wie ohne Link. */
function declineWelcomeSharedSettings() {
  _welcomeOnboardingState.shared?.undo?.();
  _welcomeOnboardingState.shared = null;
  clearHomeworkUrlHash();
  goToWelcomeStep(getActiveWelcomeWizardSteps().indexOf("welcomeStepProfile"));
}

function submitWelcomePastedLink() {
  const status = document.getElementById("welcomePasteLinkStatus");
  submitPastedLink(document.getElementById("welcomePasteLinkInput"), status, { onHomework: offerHomeworkInWelcome });
}

// ---------- Hausaufgabe vor dem Einrichten (js/homework.js) ----------

/** Wartende Hausaufgabe für den Assistenten oder null. Im Entdecker-Modus gesperrte kommen erst danach als Karte. */
function getWelcomeHomework() {
  const hw = getPendingHomework();
  return hw && isHomeworkAllowedInExplorer(hw) ? hw : null;
}

/** Link im offenen Assistenten eingefügt oder geöffnet: gleich zur Aufgabe, vor der Sprachwahl erst danach. */
function offerHomeworkInWelcome(hw) {
  const wizard = _welcomeOnboardingState;
  keepHomeworkForLater(hw);
  if (!getWelcomeHomework()) {
    showAppToast(`✓ ${tr("Die Übung öffnet sich nach dem Einrichten", "The exercise opens after setup")}`, "success");
    return;
  }
  wizard.homework = hw;
  if (wizard.currentStep === 0) {
    renderWelcomeProgress();
    return;
  }
  // Den verlassenen Schritt gleich ausblenden, denn die neue Karte verschiebt die Zählung
  goToWelcomeStep(getActiveWelcomeWizardSteps().indexOf(WELCOME_WIZARD_HOMEWORK_STEP), { immediate: true });
}

function renderWelcomeHomeworkStep() {
  const hw = _welcomeOnboardingState.homework;
  if (!hw) return;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.classList.toggle("hidden", !text);
  };
  setText("welcomeHomeworkTitle", getHomeworkCardHeading(hw));
  setText("welcomeHomeworkCustomTitle", hw.title || "");
  setText("welcomeHomeworkModeTitle", getHomeworkSummaryTitle(hw));
  renderHomeworkCardChips(document.getElementById("welcomeHomeworkChips"), hw);
  renderHomeworkNote("welcomeHomeworkNote", "welcomeHomeworkNoteText", hw);
  renderSharedLinkAppHint("welcomeHomeworkAppHint", { show: true, hash: encodeHomeworkHash(hw) });
  const mascot = document.getElementById("welcomeHomeworkMascot");
  if (mascot) mascot.innerHTML = getMascotSVG("happy", { slot: "homework" });
}

/**
 * Startet die Hausaufgabe ohne die übrigen Fragen. `onboardingDone` bleibt false, deshalb kommt der Assistent beim
 * nächsten Start wieder, dann ohne die Sprachwahl. Bis dahin zeichnet die Übungsstatistik nichts auf.
 */
function launchWelcomeHomework() {
  const wizard = _welcomeOnboardingState;
  const hw = wizard.homework;
  if (!hw || wizard.exiting) return;
  if (!isHomeworkPathPayload(hw)) prepareAudioNonBlocking();
  clearPendingHomework();
  wizard.homework = null;
  clearWelcomeOnboardingTimers();
  stopWelcomeSounds();
  fadeOutWelcomeMusic();
  document.documentElement.removeAttribute("data-first-run");
  document.getElementById("welcomeOnboarding")?.classList.add("hidden");
  setWelcomeOnboardingBackgroundInert(false);
  if (typeof triggerDeferredFirstRunDownloads === "function") triggerDeferredFirstRunDownloads();
  if (typeof ensureInitialHomeRendered === "function") ensureInitialHomeRendered();
  applyHomeworkConfigAndLaunch(hw);
}

/** „Erst einrichten“: Die Fragen kommen wie ohne Link, die Karte wartet bis zum Ende. */
function postponeWelcomeHomework() {
  _welcomeOnboardingState.homework = null;
  goToWelcomeStep(1, { immediate: true });
}

/** Fehlermeldung unter „Sicherung laden“ im Assistenten (leer = ausblenden). */
function setWelcomeRestoreStatus(text) {
  const el = typeof document !== "undefined" ? document.getElementById("welcomeRestoreStatus") : null;
  if (!el) return;
  el.textContent = text || "";
  el.classList.toggle("hidden", !text);
}

/** Sicherung im Assistenten geladen: Profil & Anzeige stehen schon, also direkt zur Startseite. */
function finishWelcomeOnboardingAfterRestore() {
  if (!isWelcomeOnboardingOpen()) {
    // Nach einer Hausaufgabe vor dem Einrichten steht der Rest des Assistenten noch aus, die Sicherung ersetzt ihn
    if (state.settings.onboardingDone === false) storeWelcomeOnboardingDone();
    return;
  }
  setWelcomeRestoreStatus("");
  completeWelcomeOnboarding({ restored: true });
}

function storeWelcomeOnboardingDone() {
  state.settings.onboardingDone = true;
  saveVisualPrefs(
    state.settings.appearance,
    state.settings.theme,
    state.settings.language,
    state.settings.autoNextAfterCorrect,
    state.settings.playCorrectAnswerAudio,
    true
  );
}

function completeWelcomeOnboarding({ restored = false } = {}) {
  if (_welcomeOnboardingState.exiting) return;
  // Der Assistent hat gefragt, ohne Antwort bleibt die Übungsstatistik aus. Nach „Sicherung laden“ war die Frage
  // noch nicht dran, dann stellt sie der Hinweis auf der Startseite
  if (!restored && !getPracticeStatsChoice()) storePracticeStatsChoice(false);
  if (!restored) applyWelcomeFirstExercise();
  _welcomeOnboardingState.exiting = true;
  clearWelcomeOnboardingTimers();
  stopWelcomeSounds();
  fadeOutWelcomeMusic();

  const overlay = document.getElementById("welcomeOnboarding");
  const homeView = document.getElementById("viewHome");
  const prefersReduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof saveMasterVolume === "function") {
    saveMasterVolume(state.master?.volume);
  }
  storeWelcomeOnboardingDone();

  if (typeof document !== "undefined" && document.documentElement?.removeAttribute) {
    document.documentElement.removeAttribute("data-first-run");
  }
  if (typeof triggerDeferredFirstRunDownloads === "function") triggerDeferredFirstRunDownloads();
  if (typeof ensureInitialHomeRendered === "function") ensureInitialHomeRendered();
  if (state.currentView !== "home") {
    switchView("home", { animate: false, skipHistoryPush: true });
  }
  if (homeView) {
    homeView.classList.remove("home-welcome-enter");
    homeView.classList.add("home-welcome-enter");
  }
  if (overlay) {
    overlay.classList.add("welcome-out");
  }

  const exitDuration = prefersReduced ? 160 : 620;
  _welcomeOnboardingState.exitTimer = setTimeout(() => {
    if (overlay) {
      overlay.classList.add("hidden");
      overlay.classList.remove("welcome-out");
      overlay.inert = false;
    }
    setWelcomeOnboardingBackgroundInert(false);
    if (homeView) {
      homeView.classList.remove("home-welcome-enter");
    }
    _welcomeOnboardingState.selecting = false;
    _welcomeOnboardingState.exiting = false;
    _welcomeOnboardingState.exitTimer = null;
    renderPracticeStatsNotice();
    if (typeof consumePendingHomeworkIfAny === "function") {
      consumePendingHomeworkIfAny();
    }
    openPendingAppInstallGuide();
    openPendingDiscoverTarget();
    openPendingDeviceSync();
  }, exitDuration);
}

function selectWelcomeLanguage(lang, clickedBtn) {
  if (_welcomeOnboardingState.selecting || _welcomeOnboardingState.exiting) return;
  _welcomeOnboardingState.selecting = true;
  clearWelcomeOnboardingTimers();
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();

  if (clickedBtn?.classList) clickedBtn.classList.add("is-selected");
  state.settings.onboardingDone = false;
  setLanguagePreference(lang);
  if (typeof triggerDeferredFirstRunDownloads === "function") triggerDeferredFirstRunDownloads();
  renderWelcomeProfileStep();
  renderWelcomeFocusStep();
  goToWelcomeStep(1);
  openPendingDeviceSync();
}

function syncWelcomeIntroAndLinks() {
  if (typeof document === "undefined") return;
  const step = document.getElementById("welcomeStepLang");
  const lang = state?.settings?.language || "de";
  const staticLang = step?.dataset?.staticLang || "";
  if (staticLang !== lang) {
    const taglineEl = document.getElementById("welcomeIntroTagline");
    const appTitle = getWelcomeText("app.title", "");
    if (taglineEl && appTitle) {
      const parts = appTitle.split("•");
      taglineEl.textContent = (parts[1] || appTitle).trim();
    }
    const descEl = document.getElementById("welcomeIntroDesc");
    if (descEl) {
      descEl.textContent = lang === "de"
        ? "Trainiere dein Gehör mit Lauschebär: Intervalle, Akkorde, Rhythmus und Notenlesen. Kostenlos, ohne Anmeldung, Werbung und Tracker, direkt im Browser."
        : "Train your ear with Lauschebär: intervals, chords, rhythm and sight-reading. Free, no sign-up, no ads, no trackers, right in your browser.";
    }
  }
  const nav = document.getElementById("welcomeSiteLinks");
  if (!nav) return;
  const inApp = typeof isRunningInNativeApp === "function" && isRunningInNativeApp();
  const base = inApp ? (typeof LAUSCHER_WEB_URL === "string" ? LAUSCHER_WEB_URL : "https://lauscher.app/") : "/";
  const paths = lang === "de"
    ? ["wissen", "nachschlagewerk", "werkzeuge", "ueben", "entdecken", "lehrkraefte", "android", "imprint.html", "privacy.html"]
    : [`${lang}/knowledge`, "en/reference", "en/tools", "en/practice", "en/discover", "en/teachers", "en/android", "en/imprint", "en/privacy"];
  nav.querySelectorAll("a[data-site-link]").forEach((a, i) => {
    const rel = paths[i] || a.dataset.siteLink;
    a.dataset.siteLink = rel;
    a.setAttribute("href", base + rel);
    if (inApp) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      a.removeAttribute("target");
      a.removeAttribute("rel");
    }
  });
}

function openFirstRunOnboarding() {
  const overlay = document.getElementById("welcomeOnboarding");
  if (!overlay) return false;
  clearWelcomeOnboardingTimers();
  // Nach einer Hausaufgabe vor dem Einrichten steht die Sprache schon fest
  const startStep = state.settings.onboardingDone === false && state.profile?.hasPracticed === true ? 1 : 0;
  _welcomeOnboardingState.currentStep = startStep;
  _welcomeOnboardingState.noInstrument = false;
  _welcomeOnboardingState.start = null;
  _welcomeOnboardingState.keptFocuses = null;
  _welcomeOnboardingState.keptPaths = {};
  _welcomeOnboardingState.showAllPaths = false;
  _welcomeOnboardingState.beginnerIntroOptIn = false;
  _welcomeOnboardingState.shared = null;
  resetWelcomeFirstSound();
  const sharedFromUrl = takePendingSharedSettings();
  if (sharedFromUrl) setWelcomeSharedSettings(sharedFromUrl, { fromUrl: true });
  _welcomeOnboardingState.homework = getWelcomeHomework();
  _welcomeOnboardingState.selecting = false;
  _welcomeOnboardingState.exiting = false;

  if (typeof document !== "undefined" && document.documentElement?.setAttribute) {
    document.documentElement.setAttribute("data-first-run", "1");
  }
  bindWelcomeOnboardingControls();
  const langMascot = document.getElementById("welcomeLangMascot");
  // Beim ersten Besuch hat index.html die Pose schon eingesetzt
  if (langMascot && !langMascot.querySelector?.("img")) renderSplashMascotInto(langMascot);
  const earlyLanguageBtn = bindWelcomeLanguageList();
  syncWelcomeIntroAndLinks();
  applyThemeAndAppearance();
  if (startStep > 0) {
    renderWelcomeProfileStep();
    renderWelcomeFocusStep();
  } else {
    document.getElementById("welcomeFocusWrap")?.classList.add("hidden");
    document.getElementById("welcomePathWrap")?.classList.add("hidden");
  }
  goToWelcomeStep(startStep, { immediate: true, skipFocus: true });

  overlay.classList.remove("hidden", "welcome-out");
  setWelcomeOnboardingBackgroundInert(true);
  // Wer die Liste schon per Tastatur bedient, behält seinen Platz
  if (!document.activeElement?.closest?.("#welcomeLangList")) {
    focusWelcomeStep(getActiveWelcomeWizardSteps()[startStep]);
  }
  if (earlyLanguageBtn?.dataset?.welcomeLang && startStep === 0) selectWelcomeLanguage(earlyLanguageBtn.dataset.welcomeLang, earlyLanguageBtn);
  // Ohne Sprachwahl gibt es keinen späteren Schritt, der einen Abgleich-Link aufnimmt
  if (startStep > 0) {
    if (typeof triggerDeferredFirstRunDownloads === "function") triggerDeferredFirstRunDownloads();
    openPendingDeviceSync();
  }
  return true;
}

/** Steht im Assistenten noch die Sprachwahl an? Erst danach öffnet sich ein Abgleich-Link. */
function isWelcomeLanguageStepOpen() {
  return isWelcomeOnboardingOpen() && _welcomeOnboardingState.currentStep === 0;
}

function applyRestoredNativeAppState() {
  if (typeof isHearingComparisonActive === "function" && isHearingComparisonActive()) setModalVisibility(null);
  const restoredVisual = loadVisualPrefs();
  state.settings.appearance = restoredVisual.appearance;
  state.settings.theme = restoredVisual.theme;
  state.settings.language = restoredVisual.language;
  state.settings.autoNextAfterCorrect = restoredVisual.autoNextAfterCorrect;
  state.settings.playCorrectAnswerAudio = restoredVisual.playCorrectAnswerAudio;
  state.settings.playWrongAnswerCompare = restoredVisual.playWrongAnswerCompare;
  state.settings.onboardingDone = restoredVisual.onboardingDone;
  state.settings.explorerMode = Boolean(restoredVisual.explorerMode);
  state.settings.explorerPinHash = restoredVisual.explorerPinHash || "";
  state.profile = loadUserProfile();
  if (typeof loadMasterVolume === "function" && state.master) {
    state.master.volume = loadMasterVolume();
    if (typeof syncMasterVolumeControls === "function") syncMasterVolumeControls();
    audioEngine?.setMasterVolume?.(state.master.volume, state.master.muted);
  }
  if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
  if (typeof applyPracticeProgressToSettings === "function") applyPracticeProgressToSettings();

  if (typeof applyThemeAndAppearance === "function") applyThemeAndAppearance();
  if (typeof applyStaticDomLanguage === "function") applyStaticDomLanguage(state.settings.language);
  if (typeof requestI18nLanguage === "function") requestI18nLanguage(state.settings.language);
  if (typeof requestKnowledgeLanguage === "function") requestKnowledgeLanguage(state.settings.language);
  if (typeof syncLanguageControls === "function") syncLanguageControls(state.settings.language);
  if (typeof syncAutoNextControls === "function") syncAutoNextControls();
  if (typeof syncAnswerSoundToggleUI === "function") syncAnswerSoundToggleUI();
  if (typeof reloadReminderPrefsFromStorage === "function") reloadReminderPrefsFromStorage();
  if (typeof rescheduleLocalRemindersIfEnabled === "function") rescheduleLocalRemindersIfEnabled();
  if (typeof refreshPracticeStatsViews === "function") refreshPracticeStatsViews();
  else if (typeof initPracticeStats === "function") initPracticeStats();
  if (typeof renderHomeProfileGreeting === "function") renderHomeProfileGreeting();
  if (typeof renderProfileAccountView === "function") renderProfileAccountView();
  if (typeof state.updateHeaderSubtext === "function") state.updateHeaderSubtext();
  if (typeof state.updateQuickStartLabel === "function") state.updateQuickStartLabel();
}

// Nur die sechs festen Ziele von /entdecken. Der Link trägt weder Einstellungen
// noch Profildaten und wird nach der Einführung genau einmal eingelöst.
let pendingDiscoverTarget = null;

function captureDiscoverTarget(hash) {
  const targets = new Map([
    ["#discover=cadence", "cadence"],
    ["#discover=rhythm", "rhythm-dictation"],
    ["#discover=piano", "solfege"],
    ["#discover=guitar", "tab-place"],
    ["#discover=studio", "prod-balance"],
    ["#discover=sound", "appearance"]
  ]);
  pendingDiscoverTarget = targets.get(hash) || null;
  if (pendingDiscoverTarget) clearWebMoveHash();
}

function openPendingDiscoverTarget() {
  const mode = pendingDiscoverTarget;
  pendingDiscoverTarget = null;
  if (!mode || state.exam?.active || state.currentView !== "home") return false;
  if (mode === "appearance") {
    openSettingsModal();
    requestAnimationFrame(() => {
      const current = document.querySelector("#appearanceGroup [aria-pressed=true], #appearanceGroup button.active");
      current?.focus({ preventScroll: true });
      document.getElementById("settingsAppearanceGroupLabel")?.scrollIntoView({ block: "start" });
    });
    return true;
  }
  if (!isModeAllowedInExplorerMix(mode)) return false;
  const level = getExerciseModeCurrentLevel(mode);
  if (isExplorerModeEnabled() && !isLevelWithinExplorerLimit(mode, level)) {
    applyModeAndLevelFromConfig({ mode, level: 1 });
  } else {
    state.setMode(mode);
  }
  state.exerciseReturnView = "home";
  switchView("exercise", { preserveBpm: true });
  return true;
}

// Links von den Wissens-, Nachschlagewerk-, Werkzeug- und Übungsseiten sowie Schnellzugriffe am App-Symbol (manifest.webmanifest,
// scripts/android/res/xml/lauscher_shortcuts.xml, scripts/sync-ios.sh). Jeder wird einmal eingelöst:
// #go=article/<Artikel>[/<Hörbeispiel>], #go=practice/<Artikel>, #go=category/<Kategorie>, #go=ref/<Nachschlagewerk>, #go=tool/<Werkzeug>,
// #go=open/round (Tagesrunde)
const GO_TARGET_RE = /^#go=(article|practice|category|ref|tool|open)\/([a-z0-9-]{2,60})(?:\/(\d{1,2}))?$/;
const GO_EXTRA_REFS = new Set(["circle-of-fifths", "physics", "keys", "arranging"]);
const GO_CATEGORIES = new Set(["interval", "chords", "cadence", "rhythm", "melody", "solfege", "modes", "notation", "warmup", "production"]);
const GO_TOOLS = Object.freeze({
  tuner: () => openTunerView(),
  metronome: () => openMetronomeView(),
  circle: () => openCircleOfFifthsView(),
  capo: () => openCapoView(),
  nashville: () => openNashvilleView(),
  transpose: () => openTransposeView(),
  drone: () => openDroneView(),
  freeplay: () => openFreeplayView(),
  fretboard: () => openFretboardView(),
  "piano-guide": () => openPianoGuideView()
});
let pendingGoTarget = null;

function parseGoTarget(hash) {
  const [, kind, id, example] = String(hash || "").match(GO_TARGET_RE) || [];
  const isKnown = {
    article: () => id.startsWith("art-"),
    practice: () => Object.hasOwn(KNOWLEDGE_ARTICLE_TRAIN_CATEGORY, id),
    category: () => GO_CATEGORIES.has(id),
    ref: () => GO_EXTRA_REFS.has(id) || Object.hasOwn(KNOWLEDGE_REF_TRAIN_CATEGORY, id),
    tool: () => Object.hasOwn(GO_TOOLS, id),
    open: () => id === "round"
  }[kind];
  return isKnown?.() ? { kind, id, example: example === undefined ? null : Number(example) } : null;
}

function captureGoTarget(hash) {
  const target = parseGoTarget(hash);
  if (!target) return false;
  pendingGoTarget = target;
  return true;
}

/**
 * Wer zum ersten Mal kommt, will den Artikel und keine Fragen. Wie nach einer Hausaufgabe (launchWelcomeHomework) bleibt
 * `onboardingDone` false: Der Assistent kommt beim nächsten Start.
 */
function skipOnboardingForGoTarget() {
  if (!pendingGoTarget || !isFirstRunOnboardingNeeded()) return;
  clearWelcomeOnboardingTimers();
  stopWelcomeSounds();
  fadeOutWelcomeMusic();
  document.documentElement.removeAttribute("data-first-run");
  document.getElementById("welcomeOnboarding")?.classList.add("hidden");
  setWelcomeOnboardingBackgroundInert(false);
  if (typeof triggerDeferredFirstRunDownloads === "function") triggerDeferredFirstRunDownloads();
  if (typeof ensureInitialHomeRendered === "function") ensureInitialHomeRendered();
  state.settings.onboardingDone = false;
  setLanguagePreference(state.settings.language);
}

function openPendingGoTarget() {
  const target = pendingGoTarget;
  pendingGoTarget = null;
  if (!target || state.exam?.active) return false;
  if (target.kind === "article") openKnowledgeArticle(target.id, { example: target.example });
  else if (target.kind === "ref") openKnowledgeRef(target.id);
  else if (target.kind === "tool") GO_TOOLS[target.id]();
  else if (target.kind === "open") openReminderTarget(target.id); // lässt Laufendes in Ruhe und startet nichts
  else if (target.kind === "category") openTrainEarCategory(target.id);
  else {
    const { category, sectionId } = resolveTrainEarTarget(KNOWLEDGE_ARTICLE_TRAIN_CATEGORY[target.id]);
    openTrainEarCategory(category, sectionId);
  }
  return true;
}

function initStartupSplash() {
  captureDiscoverTarget(window.location?.hash);
  if (captureGoTarget(window.location?.hash)) clearWebMoveHash();
  captureDeviceSyncLink();
  hydrateMascotStaticSlots();
  if (typeof capturePendingHomeworkFromLocation === "function") {
    capturePendingHomeworkFromLocation();
  }
  const splash = document.getElementById("startupSplash");
  const welcome = document.getElementById("welcomeOnboarding");

  const continueAfterRestoreCheck = () => {
    markSharedLinksReady();
    skipOnboardingForGoTarget();
    if (isFirstRunOnboardingNeeded() && welcome && !pendingGoTarget) {
      if (splash) {
        splash.classList.add("splash-out");
        splash.classList.add("splash-hidden");
      }
      openFirstRunOnboarding();
      return;
    }

    if (welcome) {
      welcome.classList.add("hidden");
      welcome.classList.remove("welcome-out");
    }
    if (typeof document !== "undefined" && document.documentElement?.removeAttribute) {
      document.documentElement.removeAttribute("data-first-run");
    }
    if (typeof triggerDeferredFirstRunDownloads === "function") triggerDeferredFirstRunDownloads();
    if (typeof ensureInitialHomeRendered === "function") ensureInitialHomeRendered();

    // Hausaufgaben-Link (#hw=… / #mix=…) oder wiederhergestellte Prüfung überspringen den Splash
    if (typeof hasPendingHomeworkFromUrl === "function" && hasPendingHomeworkFromUrl()) {
      if (splash) {
        splash.classList.add("splash-out");
        splash.classList.add("splash-hidden");
      }
      if (typeof consumePendingHomeworkIfAny === "function") {
        consumePendingHomeworkIfAny();
      }
      return;
    }
    if (typeof restoreActiveExamSessionIfPresent === "function" && restoreActiveExamSessionIfPresent()) {
      if (splash) {
        splash.classList.add("splash-out");
        splash.classList.add("splash-hidden");
      }
      return;
    }

    if (openPendingDiscoverTarget()) {
      splash?.classList.add("splash-out", "splash-hidden");
      return;
    }
    // Der Startbildschirm bleibt, bis der Artikel geladen ist
    openPendingGoTarget();
    openPendingAppInstallGuide();
    if (openPendingDeviceSync()) {
      splash?.classList.add("splash-out", "splash-hidden");
      return;
    }
    if (!splash) return;

    splash.classList.remove("splash-out");
    splash.classList.remove("splash-hidden");

    let dismissed = false;
    let autoTimer = null;

    function dismissSplash() {
      if (dismissed) return;
      dismissed = true;
      if (autoTimer) clearTimeout(autoTimer);
      splash.classList.add("splash-out");
      setTimeout(() => {
        splash.classList.add("splash-hidden");
      }, 360);
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!splash._dismissSplashBound) {
      splash._dismissSplashBound = true;
      splash.addEventListener("click", () => {
        if (splash._activeDismissFn) splash._activeDismissFn();
      });
    }
    splash._activeDismissFn = dismissSplash;
    const minVisibleMs = prefersReduced ? SPLASH_MIN_VISIBLE_REDUCED_MS : SPLASH_MIN_VISIBLE_MS;
    autoTimer = setTimeout(dismissSplash, Math.max(0, minVisibleMs - performance.now()));
  };

  if (
    isFirstRunOnboardingNeeded() &&
    typeof restoreNativeStorageMirrorIfNeeded === "function" &&
    typeof getNativeMirrorFilesystem === "function" &&
    getNativeMirrorFilesystem()
  ) {
    restoreNativeStorageMirrorIfNeeded()
      .then(restored => {
        if (restored) applyRestoredNativeAppState();
        continueAfterRestoreCheck();
      })
      .catch(() => {
        continueAfterRestoreCheck();
      });
    return;
  }

  // Bei vorhandenem localStorage den nativen Spiegel einmal still nachziehen (für Alt-Installationen)
  if (!isFirstRunOnboardingNeeded() && typeof syncNativeStorageMirror === "function") {
    syncNativeStorageMirror();
  }
  continueAfterRestoreCheck();
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("welcome-onboarding", {
    order: 250,
    stop: () => pauseWelcomeOnboardingForBackground(),
    blocksPwaUpdate: false
  });
}

