"use strict";
/**
 * Lauscher • Gemeinsamer Kern für Studio-Band-Übungen
 * (prod-eq-mix, prod-balance, prod-reverb, prod-comp)
 * Nutzt die 2-Takt-Band-Arrangements aus js/soundstage.js und die Studio-Mix-Engine aus audio.js:
 * neutrale Band-Arrangements, Echtzeit-A/B-Bypass ohne Loop-Neustart, Solo-/Vergleichsleiste,
 * gemeinsame Erfolgs-/Fehler-Auswertung und Instrument-Frequenz-Eignung.
 */

const STUDIO_BAND_MODES = Object.freeze([
  "prod-eq-mix",
  "prod-balance",
  "prod-reverb",
  "prod-comp"
]);

function isStudioBandMode(mode) {
  return STUDIO_BAND_MODES.includes(String(mode || ""));
}

function isBandProductionMode(mode) {
  const m = String(mode || "");
  return m === "prod-soundstage" || STUDIO_BAND_MODES.includes(m);
}

function syncStudioBandExerciseHeader({ ex }) {
  return {
    barsGridClass: "hidden",
    title: getLocalizedExamModeName(ex.type),
    badge: `${ex.keyName} • ${tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level })}`,
    prompt: getStudioBandPrompt(ex)
  };
}

// Kurze Aufgabe bei den Antwortknöpfen. Die Bühne darüber wechselt beim Hören und Auflösen.
function getStudioBandPrompt(ex) {
  switch (ex.type) {
    case "prod-eq-mix":
      return ex.allowCut
        ? tr("Welches Band ist lauter oder leiser?", "Which band is boosted or cut?")
        : tr("Welches Frequenzband ist im Mix angehoben?", "Which frequency band is boosted in the mix?");
    case "prod-balance":
      if (ex.level === 4) return tr("Gleiche beide Spuren an die Referenz an.", "Match both tracks to the reference.");
      if (ex.level === 3) return tr("Gleiche die Spur an die Referenz an.", "Match the track to the reference.");
      return tr("Wie stark weicht der Pegel ab?", "How far off is the level?");
    case "prod-reverb":
      if (ex.level === 4) return tr("Ordne die drei Instrumente nach Tiefe.", "Place the three instruments by depth.");
      if (ex.level === 3) return tr("Wie groß klingt der Raum?", "How big does the room sound?");
      return tr("Wie nah klingt das Instrument?", "How close does the instrument sound?");
    case "prod-comp":
      if (ex.level === 1) return tr("Welcher Mix ist komprimiert?", "Which mix is compressed?");
      if (ex.level === 2) return tr("Wie stark ist die Kompression?", "How much compression do you hear?");
      if (ex.level === 3) return tr("Wie schnell setzt die Kompression ein?", "How fast is the attack?");
      return tr("Wie klingt die Kompression?", "What does the compression sound like?");
  }
}

/**
 * Frequenzbänder, in denen das Instrument auch mitten in der Band klar hörbar klingt (prod-eq-mix Stufe 4:
 * Einzelspur-EQ im Mix). Gemessen an den Samples aller Stile und Tonarten: Wo das Instrument hervortritt, ändert
 * sich das Band im ganzen Mix um mindestens 1,5 dB beim Boost und 0,6 dB beim Cut.
 * Die Stimme fehlt, sie geht im Mix in fast jedem Band unter.
 */
const STUDIO_INST_EQ_BANDS = Object.freeze({
  bass:    Object.freeze(["125", "250", "500"]),
  piano:   Object.freeze(["500", "1000", "2000"]),
  guitar:  Object.freeze(["250", "500", "1000", "2000", "4000"]),
  brass:   Object.freeze(["500", "1000", "2000", "4000"]),
  strings: Object.freeze(["1000", "2000", "4000", "8000"]),
  perc:    Object.freeze(["2000", "4000", "8000"])
});

/** Hier verdecken andere Instrumente des Stils das Band. Es steht zur Wahl, wird aber nie gesucht. */
const STUDIO_EQ_MASKED_BANDS = Object.freeze({
  "soul-funk":    Object.freeze({ perc: ["2000"] }),
  "acoustic-pop": Object.freeze({ perc: ["4000"] }),
  "jazz-bossa":   Object.freeze({ brass: ["500"] }),
  "chamber-pop":  Object.freeze({ bass: ["500"], guitar: ["500", "2000"] })
});

/** Stile mit besonders knackigen Transienten (für Attack-Zeiten in prod-comp). */
const STUDIO_COMP_TRANSIENT_STYLES = Object.freeze(["soul-funk", "acoustic-pop", "jazz-bossa"]);

/** Eingangs-Normierung je Stil vor dem Studio-Kompressor für gleichmäßiges Ansprechen. */
const STUDIO_STYLE_PRECOMP_GAIN = Object.freeze({
  "soul-funk":    1.05,
  "acoustic-pop": 0.96,
  "jazz-bossa":   1.09,
  "chamber-pop":  1.15
});

/**
 * Formatiert einen dB-Wert sprachgerecht mit echtem Minuszeichen (−) und geschütztem Leerzeichen vor dB.
 */
function formatStudioDb(db, { showPlus = true, decimals = null } = {}) {
  const n = Math.round((Number(db) || 0) * 10) / 10;
  if (Math.abs(n) < 0.05) return "0\u00A0dB";
  const abs = Math.abs(n);
  const isInt = Math.abs(abs - Math.round(abs)) < 0.05;
  const digits = decimals !== null ? decimals : (isInt ? 0 : 1);
  const rawNum = abs.toFixed(digits);
  const lang = typeof state !== "undefined" ? (state.settings?.language || "de") : "de";
  const usesDot = lang === "en" || lang === "ur" || lang === "ar" || lang === "ja" || lang === "ko";
  const numStr = usesDot ? rawNum : rawNum.replace(".", ",");
  const sign = n < 0 ? "\u2212" : (showPlus ? "+" : "");
  return `${sign}${numStr}\u00A0dB`;
}

/**
 * Sanfter Lautheitsausgleich für Peaking-EQ im Band-Mix, damit Boosts nicht bloß lauter
 * und Cuts nicht bloß leiser wirken.
 */
function computeStudioEqMakeupGain(gainDb, q = 1.6) {
  const db = Number(gainDb) || 0;
  if (Math.abs(db) < 0.1) return 1.0;
  const widthFactor = Math.max(0.55, Math.min(1.25, 1.6 / Math.max(0.8, Number(q) || 1.6)));
  // Boost leicht absenken (~24 % der Bandenergie), Cut leicht anheben (~16 %)
  const compDb = db > 0 ? -db * 0.24 * widthFactor : -db * 0.16 * widthFactor;
  const lin = Math.pow(10, compDb / 20);
  return Math.max(0.76, Math.min(1.18, Math.round(lin * 1000) / 1000));
}

/**
 * Baut ein neutral ausbalanciertes 2-Takt-Band-Arrangement für Studio-Übungen
 * und lädt die benötigten Instrumenten-Stems vorab.
 */
function createStudioBandArrangement({
  allowedStyles = null,
  prevStyleId = null,
  dynamicAccent = false,
  prefetch = true
} = {}) {
  const stylePool = Array.isArray(allowedStyles) && allowedStyles.length ? allowedStyles : SOUNDSTAGE_STYLES;
  const candidates = stylePool.filter(s => s !== prevStyleId);
  const pickPool = candidates.length ? candidates : stylePool;
  const styleId = pickPool[Math.floor(Math.random() * pickPool.length)] || stylePool[0];
  const rootOffset = SOUNDSTAGE_KEY_OFFSETS[Math.floor(Math.random() * SOUNDSTAGE_KEY_OFFSETS.length)];
  const arrangement = buildSoundstageArrangement(styleId, rootOffset, {}, [], {
    neutralBalance: true,
    dynamicAccent: Boolean(dynamicAccent)
  });

  if (prefetch && typeof audioEngine !== "undefined" && typeof audioEngine.prefetchSoundstageStems === "function") {
    const stems = [...new Set(arrangement.tracks.map(t => t.stem).filter(s => s !== "percussion"))];
    audioEngine.prefetchSoundstageStems(stems);
  }
  return { styleId, rootOffset, arrangement };
}

/**
 * Erzeugt die Instrumenten-Besetzungszeile (Cast-Chips) unter der Studio-Bühne.
 */
function buildStudioCastRowHtml(arrangement, { targetIds = [], badgesByTrackId = null, includeDrums = false } = {}) {
  const targets = new Set(Array.isArray(targetIds) ? targetIds : [targetIds]);
  const tracks = (arrangement?.tracks || []).filter(t => includeDrums || t.id !== "drums");
  return tracks.map(t => {
    const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { abbr: "", colorHex: "#666" };
    const isTarget = targets.has(t.id);
    const badge = badgesByTrackId && badgesByTrackId[t.id] ? ` · ${badgesByTrackId[t.id]}` : "";
    return `
      <span class="ss-cast-chip ${isTarget ? "is-target" : ""}" style="--ss-inst-color:${meta.colorHex}">
        <span class="ss-cast-dot" aria-hidden="true"></span>
        <span>${escapeHtml(getSoundstageInstrumentLabel(t.id))}${escapeHtml(badge)}</span>
      </span>
    `;
  }).join("");
}

/**
 * Baut die segmentierte Vergleichsleiste (z. B. Neutral / Mit EQ / Solo) nach dem Lösen.
 */
function buildStudioCompareBarHtml(items, activeId) {
  if (!Array.isArray(items) || !items.length) return "";
  const btns = items.map(item => {
    const isActive = item.id === activeId;
    return `
      <button type="button"
        class="btn-tool ss-compare-btn ${isActive ? "active" : ""}"
        aria-pressed="${isActive}"
        data-studio-compare="${escapeHtml(item.id)}">
        ${escapeHtml(item.label)}
      </button>
    `;
  }).join("");
  return `<div class="ss-reveal-compare studio-compare-bar is-count-${items.length}" role="group">${btns}</div>`;
}

/**
 * Aktualisiert den Zustand des Referenz-/A-B-Knopfs (#tonicRefBtn) in Studio-Band-Übungen.
 */
function syncStudioRefButtonUI(isNeutralActive, activeLabel = null, idleLabel = null) {
  const refBtn = document.getElementById("tonicRefBtn");
  const refLbl = document.getElementById("tonicRefLabel");
  if (refBtn) {
    refBtn.classList.toggle("btn-active", Boolean(isNeutralActive));
    refBtn.setAttribute("aria-pressed", String(Boolean(isNeutralActive)));
  }
  if (refLbl && (activeLabel || idleLabel)) {
    refLbl.textContent = isNeutralActive ? (activeLabel || idleLabel) : (idleLabel || activeLabel);
  }
}

/**
 * Gemeinsamer Wiedergabe-Treiber für alle Studio-Band-Übungen (Loop, Nur-Hören-A/B, Solo-Vergleich).
 */
function playStudioBandExercise(ex, currentId, listenOnlyCycleToken, {
  buildMixOptions,
  onCycleStart = null
} = {}) {
  if (!ex || !ex.arrangement || typeof buildMixOptions !== "function") return;
  const isListenOnly = Boolean(state.listenOnly?.active);

  function runCycle(forceBypass = null) {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    if (forceBypass !== null) ex.studioBypassed = Boolean(forceBypass);

    setCentralStageMode(ex.solved ? "stage-playing" : "stage-target");
    updateStageMascot(ex.solved ? "listening" : "question");
    if (typeof onCycleStart === "function") onCycleStart(ex);

    const mixOpts = buildMixOptions(ex) || {};
    audioEngine.playStudioMix(ex.arrangement, {
      ...mixOpts,
      bypassed: forceBypass !== null ? Boolean(forceBypass) : Boolean(ex.studioBypassed),
      onEnded: () => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        if (isListenOnly) {
          // Im Modus „Nur hören“: erst Neutral, dann Bearbeitet, dann Auflösung
          if (ex.studioBypassed && !ex.solved) {
            audioEngine.registerTimer(() => {
              if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
              runCycle(false);
            }, 340);
            return;
          }
          if (state.listenOnly?.active && state.listenOnly.token === listenOnlyCycleToken && state.currentExercise === ex) {
            handleListenOnlyPromptEnded(ex);
          }
          return;
        }
        if (state?.settings?.loop && !state.exam?.active && !ex.solved) {
          audioEngine.registerTimer(() => {
            if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
            runCycle(null);
          }, 380);
        } else if (typeof completePromptPlayback === "function") {
          completePromptPlayback(ex);
        } else {
          state.isPlaying = false;
          if (typeof updatePlayButtonUI === "function") updatePlayButtonUI(false);
        }
      }
    });
  }

  runCycle(isListenOnly && !ex.solved ? true : null);
}

/**
 * Schaltet Neutral / Bearbeitet live im laufenden Loop um – oder startet den Loop direkt im gewünschten Zustand.
 */
function toggleStudioLiveBypass(ex, nextBypassed, { onUiRefresh = null } = {}) {
  if (!ex || !ex.arrangement) return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  ex.studioBypassed = Boolean(nextBypassed);
  if (ex.solved) {
    ex.studioCompareMode = ex.studioBypassed ? "neutral" : "mix";
  }

  const liveSwitched = Boolean(
    state.isPlaying
    && audioEngine?.activeStudioMixSession
    && !audioEngine.activeStudioMixSession.stopped
    && audioEngine.setStudioMixBypass(ex.studioBypassed)
  );

  if (typeof onUiRefresh === "function") onUiRefresh(ex);

  if (!liveSwitched && typeof playSequence === "function") {
    playSequence();
  }
}

/**
 * Nach-Lösungs-Vergleich (z. B. „Mix“ / „Neutral“ / „Solo“) für alle Studio-Band-Übungen.
 */
function triggerStudioComparePlayback(ex, mode, {
  playFn,
  onUiRefresh = null
} = {}) {
  if (!ex || !ex.arrangement) return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  const prevMode = ex.studioCompareMode || "mix";
  ex.studioCompareMode = mode;
  ex.studioBypassed = mode === "neutral";

  const canLiveSwitch = (prevMode === "mix" || prevMode === "neutral")
    && (mode === "mix" || mode === "neutral")
    && state.isPlaying
    && audioEngine?.activeStudioMixSession
    && !audioEngine.activeStudioMixSession.stopped;

  if (canLiveSwitch && audioEngine.setStudioMixBypass(ex.studioBypassed)) {
    if (typeof onUiRefresh === "function") onUiRefresh(ex);
    return;
  }

  if (typeof onUiRefresh === "function") onUiRefresh(ex);
  if (typeof stopPlayback === "function") stopPlayback();
  state.isPlaying = true;
  if (typeof updatePlayButtonUI === "function") updatePlayButtonUI(true);
  const currentId = audioEngine.playbackId;
  if (typeof playFn === "function") playFn(ex, currentId, 0);
}

/**
 * Gemeinsamer Erfolgs-Abschluss für Studio-Band-Übungen (Analogie zu finalizeSoundstageCorrect):
 * stoppt aktives Playback sauber vor dem Auto-Weiter-Timer, damit onEnded den Timer nie löscht.
 */
function finalizeStudioBandCorrect(ex, {
  btnEl = null,
  inputEvent = null,
  detailText = "",
  srText = "",
  updateHeader = null,
  renderVisual = null,
  renderAnswer = null
} = {}) {
  ex.solved = true;
  ex.isSolved = true;
  state.exerciseSolved = true;
  ex.studioBypassed = false;
  ex.studioCompareMode = "mix";
  syncStudioRefButtonUI(false, null, getExerciseModeHandler(ex.type, "referenceButtonLabel")(ex));
  if (typeof clearWhySoundPick === "function") clearWhySoundPick(ex);

  const shouldAutoContinue = Boolean(state?.settings?.autoNextAfterCorrect || state?.settings?.loop);
  audioEngine.stopPlayback();
  state.isPlaying = false;
  if (typeof updatePlayButtonUI === "function") updatePlayButtonUI(false);
  const solvedPlaybackId = audioEngine.playbackId;

  if (typeof noteSessionReviewAnswer === "function" && ex.reviewScope && ex.reviewKey != null) {
    noteSessionReviewAnswer(ex, true, null);
  }
  const streakRes = typeof recordExerciseStreakSuccess === "function"
    ? recordExerciseStreakSuccess(ex)
    : { count: 0, isMilestone: false };
  if (typeof onExerciseSolvedForScaffold === "function") onExerciseSolvedForScaffold(ex, true);

  document.getElementById("feedbackContainer")?.classList.add("hidden");
  setCentralStageMode("stage-playing");
  updateStageMascot("happy");
  if (typeof updateHeader === "function") updateHeader(ex, "solved", detailText);
  if (typeof renderVisual === "function") renderVisual(ex);
  if (typeof renderAnswer === "function") renderAnswer(ex);
  if (typeof fitExerciseLayout === "function") fitExerciseLayout(false);

  if (typeof triggerCelebrationFeedback === "function") {
    const inputPoint = inputEvent && Number.isFinite(inputEvent.clientX)
      ? { x: inputEvent.clientX, y: inputEvent.clientY }
      : null;
    triggerCelebrationFeedback(btnEl || document.getElementById("centralStageCard"), {
      isMilestone: streakRes.isMilestone,
      inputPoint
    });
  }
  if (typeof announceForScreenReader === "function") {
    announceForScreenReader(srText || detailText || tr("Richtig!", "Correct!"));
  }

  if (!state.exam?.active && !state.listenOnly?.active) {
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== solvedPlaybackId) return;
      if (state.currentView !== "exercise" || state.currentExercise !== ex || state.exam?.active) return;
      if (typeof generateExercise === "function") generateExercise();
      if (shouldAutoContinue && typeof playSequence === "function") playSequence();
    }, typeof holdForStageMoment === "function" ? holdForStageMoment(1850) : 1850);
  }
}

/**
 * Gemeinsame Fehler-Behandlung für Studio-Band-Übungen.
 */
function handleStudioBandWrong(ex, {
  chosenKey = null,
  wrongMsg = "",
  srText = "",
  enableFocusHelp = false,
  whyPick = null,
  updateHeader = null,
  renderVisual = null,
  renderAnswer = null
} = {}) {
  if (typeof recordExerciseWrongAnswer === "function") recordExerciseWrongAnswer(ex);
  if (typeof noteSessionReviewAnswer === "function" && ex.reviewScope && ex.reviewKey != null && chosenKey != null) {
    noteSessionReviewAnswer(ex, false, chosenKey);
  }
  if (enableFocusHelp && typeof isExerciseHintsActive === "function" && isExerciseHintsActive()) {
    ex.focusHelpActive = true;
  }

  document.getElementById("feedbackContainer")?.classList.add("hidden");
  setCentralStageMode("stage-wrong");
  if (typeof updateHeader === "function") updateHeader(ex, "wrong", wrongMsg);
  if (typeof renderVisual === "function") renderVisual(ex);
  if (typeof renderAnswer === "function") renderAnswer(ex);
  if (typeof announceForScreenReader === "function") {
    announceForScreenReader(srText || wrongMsg || tr("Noch nicht ganz – probiere es nochmal.", "Not quite — try again."));
  }
  if (whyPick && typeof noteWhySoundPick === "function") {
    noteWhySoundPick(ex, whyPick);
  }
}
