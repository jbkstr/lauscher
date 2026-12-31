// Mitsingen und Mitsummen: Hinweise, Chip, Einstellung und Summ-Pause
"use strict";

/**
 * Einladung zum Mitsingen/-summen für Intervall-, Kadenz- und Solfège-Übungen.
 * Liefert null für alle anderen Übungstypen (Hinweis bleibt dann ausgeblendet).
 */
function getSingAlongHintText(type) {
  switch (type) {
    case "interval-melodic":
      return tr("Summ beide Töne nach, bevor du antwortest – deine Stimme spürt den Abstand oft schneller als der Kopf.",
        "Hum both notes back before you answer — your voice often feels the distance faster than your head.");
    case "interval-melodic-down":
      return tr("Sing beide Töne abwärts nach – stell dir dabei eine Treppe nach unten vor.",
        "Sing both notes back going down — picture yourself walking down a staircase.");
    case "interval-harmonic":
      return tr("Summ erst den tiefen, dann den hohen Ton heraus – so wird aus dem Zusammenklang ein Schritt, den du singen kannst.",
        "Hum the low note first, then the high one — that turns the chord into a step you can sing.");
    case "interval-drone":
      return tr("Summ den Grundton der Fläche mit und sing dann den Klavierton darüber – spür, wie weit deine Stimme springen muss.",
        "Hum along with the pad’s root, then sing the piano note above it — feel how far your voice has to leap.");
    case "cadence":
      return tr("Summ den Basston des gesuchten Akkords und sing von dort zurück zum Grundton der Tonart – die Zahl der Schritte verrät dir die Stufe.",
        "Hum the bass note of the chord in question, then sing from there back to the key’s root — the number of steps tells you the degree.");
    case "cadence-ending":
      return tr("Summ die Bassstimme der letzten beiden Takte mit – landet sie auf dem Grundton, bleibt sie auf der Dominante oder steigt sie nur einen Schritt?",
        "Hum along with the bass of the last two bars — does it land on the root, stay on the dominant or rise just one step?");
    case "solfege":
      return state?.profile?.solfegeLabels === "numbers"
        ? tr("Sing jeden Ton mit seiner Stufenzahl mit (1, 2, 3 …) – so verankert sich jede Stufe fest in deinem Ohr.",
          "Sing each note with its degree number (1, 2, 3 …) — that anchors every degree firmly in your ear.")
        : tr("Sing jeden Ton mit seinem Namen mit (Do, Re, Mi …) – so verankert sich jede Stufe fest in deinem Ohr.",
          "Sing each note with its name (Do, Re, Mi …) — that anchors every degree firmly in your ear.");
    default:
      return null;
  }
}

// ---------- Mitsingen: Einführungskarte, Chip, Tipp im richtigen Moment & Summ-Pause ----------
const SING_ALONG_INTRO_LIMIT = 2;   // ausführliche Karte pro Übungsart höchstens 2× automatisch
const HUM_PAUSE_MS = 3000;          // Dauer der optionalen Summ-Pause
let singAlongPromptCounter = 0;
let humPauseTimer = null;
let singAlongHintShownAt = 0;       // performance.now() beim Öffnen des Mitsing-Fensters

function isSingAlongTipsEnabled() {
  return state?.profile?.singAlongTips !== false;
}

function isSingAlongExerciseType(type) {
  return Boolean(getSingAlongHintText(type));
}

/** Kurze, wechselnde Mitsing-Aufforderung für den Tipp-Bereich nach dem Abspielen. */
function getSingAlongShortPrompt(type) {
  const nums = state?.profile?.solfegeLabels === "numbers";
  const variants = {
    "interval-melodic": [
      tr("Summ beide Töne nach – dann tippen.", "Hum both notes back — then tap."),
      tr("Sing die Töne nach: Wie weit springt deine Stimme?", "Sing the notes back: how far does your voice jump?")
    ],
    "interval-melodic-down": [
      tr("Sing beide Töne abwärts nach – dann tippen.", "Sing both notes back going down — then tap."),
      tr("Summ den Abstieg nach: kleiner Schritt oder großer Sprung?", "Hum the descent: small step or big leap?")
    ],
    "interval-harmonic": [
      tr("Summ erst den tiefen, dann den hohen Ton.", "Hum the low note first, then the high one."),
      tr("Zerleg den Klang: unten summen, dann oben.", "Split the sound: hum the bottom, then the top.")
    ],
    "interval-drone": [
      tr("Summ den Grundton mit, dann den Klavierton.", "Hum the root, then the piano note."),
      tr("Halte den Grundton mit der Stimme – wie weit liegt der Klavierton darüber?", "Hold the root with your voice — how far above is the piano note?")
    ],
    "cadence": [
      tr("Summ den Basston des gesuchten Akkords – dann tippen.", "Hum the bass note of the chord in question — then tap."),
      tr("Sing vom gesuchten Basston zurück zum Grundton: Wie viele Schritte?", "Sing from that bass note back to the root: how many steps?")
    ],
    "cadence-ending": [
      tr("Summ den letzten Basston – bist du zuhause?", "Hum the last bass note — are you home?"),
      tr("Sing die Bassstimme der letzten zwei Takte mit – dann tippen.", "Sing along with the bass of the last two bars — then tap.")
    ],
    "solfege": nums
      ? [
          tr("Sing den Ton mit seiner Stufenzahl (1, 2, 3 …).", "Sing the note with its degree number (1, 2, 3 …)."),
          tr("Sing vom Ton zurück zur 1 – welche Stufe war’s?", "Sing from the note back to 1 — which degree was it?")
        ]
      : [
          tr("Sing den Ton mit seinem Namen (Do, Re, Mi …).", "Sing the note with its name (Do, Re, Mi …)."),
          tr("Sing vom Ton zurück zum Do – welche Stufe war’s?", "Sing from the note back to Do — which degree was it?")
        ]
  };
  const list = variants[type];
  if (!list) return null;
  const text = list[singAlongPromptCounter % list.length];
  singAlongPromptCounter += 1;
  return text;
}

/** Nach dem Erzeugen einer Übung: Einführungskarte nur bei den ersten Durchgängen einer Übungsart zeigen. */
function markSingAlongIntroForExercise(ex) {
  if (!ex || state.exam?.active || !isSingAlongTipsEnabled() || !isSingAlongExerciseType(ex.type)) return;
  const p = state.profile;
  if (!p || p.singAlongIntroDone) return;
  if (!p.singAlongIntroCounts || typeof p.singAlongIntroCounts !== "object") p.singAlongIntroCounts = {};
  const seen = Number(p.singAlongIntroCounts[ex.type]) || 0;
  if (seen >= SING_ALONG_INTRO_LIMIT) return;
  p.singAlongIntroCounts[ex.type] = seen + 1;
  ex.singIntroShown = true;
  saveUserProfile(p);
}

/**
 * Ein Übungs-Tutorial startet: die automatische Mitsing-Einführung dieser Aufgabe
 * zurückstellen, damit nicht zwei Erklär-Fenster gleichzeitig offen sind. Der
 * Zähler wird zurückgegeben, die Einführung kommt bei einer späteren Aufgabe.
 */
function deferSingAlongIntroForTutorial(ex = state.currentExercise) {
  if (!ex?.singIntroShown) return;
  ex.singIntroShown = false;
  const p = state.profile;
  if (p?.singAlongIntroCounts && typeof p.singAlongIntroCounts === "object") {
    const seen = Number(p.singAlongIntroCounts[ex.type]) || 0;
    if (seen > 0) {
      p.singAlongIntroCounts[ex.type] = seen - 1;
      saveUserProfile(p);
    }
  }
}

/** Karte, Chip und Summ-Pause-Schalter im Übungskopf synchronisieren. */
function syncSingAlongUI(ex = state.currentExercise) {
  const card = document.getElementById("singAlongHint");
  const chip = document.getElementById("singAlongChipBtn");
  const singText = ex ? getSingAlongHintText(ex.type) : null;
  const available = Boolean(singText) && isSingAlongTipsEnabled() && !state.exam?.active;
  const expanded = available && Boolean(state.singAlongExpanded);
  // Während ein Übungs-Tutorial offen ist, bleibt die Mitsing-Karte zu (sonst zwei Fenster gleichzeitig).
  const tutorialOpen = typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive();
  const showCard = available && !tutorialOpen && (expanded || Boolean(ex?.singIntroShown));

  if (chip) {
    chip.classList.toggle("hidden", !available);
    chip.classList.toggle("chip-open", showCard);
    chip.setAttribute("aria-expanded", String(showCard));
    chip.textContent = tr("Mitsingen", "Sing along");
    chip.title = tr("Mitsing-Tipp ein- oder ausklappen", "Show or hide the sing-along tip");
  }
  if (!card) return;
  const wasHidden = card.classList.contains("hidden");
  card.classList.toggle("hidden", !showCard);
  if (!showCard) return;
  if (wasHidden) {
    // Zeitpunkt merken: Der Klick, der das Fenster gerade erst geöffnet hat (z. B. „Weiter“ mit neuer
    // Einführung), darf es beim Weiterreichen an document nicht gleich wieder schließen.
    singAlongHintShownAt = typeof performance !== "undefined" ? performance.now() : 0;
  }
  const titleEl = document.getElementById("singAlongTitle");
  const textEl = document.getElementById("singAlongText");
  if (titleEl) titleEl.textContent = tr("Sing mit!", "Sing along!");
  if (textEl) textEl.textContent = singText;
  const pauseBtn = document.getElementById("singAlongPauseToggle");
  if (pauseBtn) {
    const pauseOn = Boolean(state.profile?.singAlongPause);
    pauseBtn.textContent = pauseOn ? tr("Summ-Pause: An", "Hum pause: On") : tr("Summ-Pause: Aus", "Hum pause: Off");
    pauseBtn.classList.toggle("is-on", pauseOn);
    pauseBtn.setAttribute("aria-pressed", String(pauseOn));
  }
  const dismissBtn = document.getElementById("singAlongDismissBtn");
  if (dismissBtn) {
    dismissBtn.textContent = (ex?.singIntroShown && !expanded) ? tr("Verstanden", "Got it") : tr("Schließen", "Close");
  }
  // Wie die übrigen Pillen-Fenster direkt unter der Pillen-Reihe ausrichten
  if (wasHidden && typeof positionOpenModulePopovers === "function") positionOpenModulePopovers();
}

function isSingAlongHintOpen() {
  const card = document.getElementById("singAlongHint");
  return Boolean(card && !card.classList.contains("hidden"));
}

/**
 * Mitsing-Fenster schließen – wie die übrigen Pillen-Fenster (andere Pille, Außenklick, Android-„Zurück“).
 * Die automatische Einführung schließt nur mit `intro: true` (sonst bliebe sie z. B. beim Start eines
 * Tutorials nicht zurückstellbar). `afterEvent` überspringt den Klick, der das Fenster erst geöffnet hat.
 */
function closeSingAlongHint({ intro = false, afterEvent = null } = {}) {
  const ex = state.currentExercise;
  if (!isSingAlongHintOpen()) {
    state.singAlongExpanded = false;
    return false;
  }
  if (afterEvent && Number(afterEvent.timeStamp) <= singAlongHintShownAt) return false;
  if (!state.singAlongExpanded && ex?.singIntroShown && !intro) return false;
  state.singAlongExpanded = false;
  if (ex) ex.singIntroShown = false;
  syncSingAlongUI(ex);
  return true;
}

function syncSingAlongSettingsControls() {
  const tipsOn = isSingAlongTipsEnabled();
  const pauseOn = Boolean(state?.profile?.singAlongPause);
  document.querySelectorAll("[data-sing-tips]").forEach(btn => {
    const active = (btn.dataset.singTips === "on") === tipsOn;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-sing-tips-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(tipsOn));
  });
  document.querySelectorAll("[data-sing-pause]").forEach(btn => {
    const active = (btn.dataset.singPause === "on") === pauseOn;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-sing-pause-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(pauseOn));
  });
}

function setSingAlongPreference(key, value) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile[key] = Boolean(value);
  saveUserProfile(state.profile);
  syncSingAlongSettingsControls();
  syncSingAlongUI();
  if (key === "singAlongPause" && !value) cancelHumPause(true);
}

function shouldRunHumPause(ex) {
  return Boolean(ex && state.profile?.singAlongPause && isSingAlongTipsEnabled()
    && isSingAlongExerciseType(ex.type) && !state.exam?.active && !state.listenOnly?.active);
}

function cancelHumPause(showAwaiting = false) {
  const wasActive = Boolean(humPauseTimer);
  if (humPauseTimer) {
    clearTimeout(humPauseTimer);
    humPauseTimer = null;
  }
  document.body?.classList.remove("is-hum-pause");
  document.getElementById("humPauseBar")?.remove();
  if (wasActive && showAwaiting) showAwaitingAnswerStage(state.currentExercise);
}

/** Optionale Summ-Pause: kurze Phase nach dem Abspielen, in der erst gesummt und dann geantwortet wird. */
/** Bühne für die Summ-Pause: Hinweis, kurze Mitsing-Aufforderung und ablaufender Balken. */
function renderHumPauseStage(ex, subtext = tr("SUMM-PAUSE", "HUM PAUSE")) {
  const stageCard = document.getElementById("centralStageCard");
  if (!stageCard) return null;
  document.getElementById("humPauseBar")?.remove();
  setCentralStageMode("stage-awaiting");
  updateStageMascot("listening");
  document.getElementById("stageSubtext").textContent = subtext;
  document.getElementById("stageMainText").textContent = tr("Jetzt summen…", "Hum it now…");
  document.getElementById("stageFunctionText").textContent = getSingAlongShortPrompt(ex.type) || "";
  document.body.classList.add("is-hum-pause");
  const bar = document.createElement("div");
  bar.id = "humPauseBar";
  bar.className = "hum-pause-bar";
  bar.style.setProperty("--hum-ms", `${HUM_PAUSE_MS}ms`);
  bar.innerHTML = "<span></span>";
  stageCard.appendChild(bar);
  return bar;
}

function startHumPause(ex) {
  cancelHumPause();
  const bar = renderHumPauseStage(ex);
  if (!bar) {
    showAwaitingAnswerStage(ex);
    return;
  }
  humPauseTimer = setTimeout(() => {
    humPauseTimer = null;
    document.body.classList.remove("is-hum-pause");
    bar.remove();
    if (state.currentView === "exercise" && state.currentExercise === ex && !isCurrentExerciseSolved(ex)) {
      showAwaitingAnswerStage(ex);
    }
  }, HUM_PAUSE_MS);
}
