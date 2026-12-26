// Gestuftes Hören. Eine Zeitachse und eine Wertung pro Aufgabe.
"use strict";

function auralLevelLabel(level, mode) {
  if (mode === "aural-pulse") return [
    tr("Puls mittippen", "Tap the beat"), tr("Mittippen und Takt bestimmen", "Tap and identify the meter"),
    tr("Zwei Takte nachtippen", "Echo two bars")
  ][level - 1];
  if (mode === "aural-features") return [
    tr("Dynamik und Artikulation", "Dynamics and articulation"), tr("Tempo und Tongeschlecht", "Tempo and tonality"),
    tr("Satzart und Form", "Texture and form")
  ][level - 1];
  return level === 1 ? tr("Zwei Akkorde in Grundstellung", "Two root-position chords")
    : tr("Drei Akkorde mit Umkehrungen", "Three chords with inversions");
}

function auralHint(mode, level = 1) {
  if (mode === "sing-voice") return singVoiceHint();
  if (mode === "aural-pulse") return level === 3
    ? tr("Höre zwei Takte. Tippe den Rhythmus danach zum tiefen Puls.", "Hear two bars, then tap their rhythm to the low beat.")
    : tr("Höre einen Takt zu. Tippe dann jeden Schlag bis zum Ende mit.", "Listen for one bar. Then tap every beat to the end.");
  if (mode === "aural-features") return level === 3
    ? tr("Beschreibe auch den Charakter. Vergleiche danach mit dem Beispiel.", "Describe the character too. Then compare with the example.")
    : tr("Höre eine Phrase und beantworte beide Fragen vor dem Prüfen.", "Listen to one phrase and answer both questions before checking.");
  return tr("Nach der Tonika hörst du den Schluss. Wähle erst die Schlussart, dann die Akkorde.", "Hear the tonic, then the ending. Choose the cadence type first, then the chords.");
}

function auralSection(mode) {
  const title = getExerciseModeLocalizedName(mode);
  return { id: mode, title, plainTitle: title, desc: auralHint(mode), isBeginner: false,
    meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec(mode).levels.length }) };
}

function renderAuralLevels(container, mode) {
  const section = auralSection(mode);
  state.activeCategorySectionTitle = section.title;
  container.innerHTML = `<div class="subpage-section">
    <h3 class="subpage-section-title">${escapeHtml(section.title)}</h3>
    <p class="subpage-section-desc">${escapeHtml(section.desc)}</p>
    <div class="subpage-nodes-grid">${getExerciseModeSpec(mode).levels.map(level => `
      <button class="subpage-node-btn" data-launch-aural="${mode}" data-level-num="${level}">
        <span class="node-circle ${level < 3 ? "circle-sage" : "circle-peach"}">${level}</span>
        <span class="node-title">${escapeHtml(getExerciseModeLevelLabel(mode, level))}</span>
      </button>`).join("")}</div></div>`;
  container.querySelectorAll("[data-launch-aural]").forEach(btn => btn.addEventListener("click", () => {
    applyModeAndLevelFromConfig({ mode, level: Number(btn.dataset.levelNum) });
    state.exerciseReturnView = "category";
    switchView("exercise");
  }));
}

const AURAL_FEATURES = [
  ["dynamics", "articulation"], ["tempo", "tonality"], ["texture", "form"]
];
const AURAL_OPTIONS = { ...PHRASE_ANSWERS, texture: ["solo", "duet"], form: ["AA", "AB"] };
const AURAL_ECHOES = [
  [0, 1, 1.5, 2, 3, 4, 4.5, 5, 6, 7],
  [0, 0.5, 1, 2, 3, 3.5, 4, 5, 5.5, 6],
  [0, 1, 2, 2.5, 3, 4, 5, 6, 6.5, 7],
  [0, 1.5, 2, 3, 4, 4.5, 5, 6, 6.5, 7]
];

// Tonika als separater Bezug. Bass und Oberstimmen gehören zum selben Klavierklang.
const AURAL_CADENCES = [
  [["V", "I"], ["V7", "I"], ["IV", "I"], ["IV", "V"], ["V", "vi"], ["V7", "vi"]],
  [["IV", "V7", "I"], ["IV6", "V", "I"], ["I6", "IV", "I"], ["I", "IV6", "V"],
   ["V64", "I6", "V"], ["IV6", "V7", "vi"], ["I6", "V", "vi"], ["I6", "V7", "I"]]
];

function auralChord(symbol, root, minor) {
  const third = minor ? 3 : 4;
  const sixth = minor ? 8 : 9;
  return ({
    I: [0, 12, 12 + third, 19], I6: [third, 12, 19, 24],
    IV: [5, 12, 17, 12 + sixth], IV6: [sixth - 12, 12, 17, 12 + sixth],
    V: [-5, 11, 14, 19], V7: [-5, 11, 14, 17],
    V64: [2, 11, 14, 19], vi: [sixth - 12, 12, 12 + third, 12 + sixth]
  })[symbol].map(offset => root + offset);
}

function auralLabel(key, minor) {
  if (isCadenceEndingKey(key)) return getLocalizedCadenceEndingDef(key).label;
  if (key === "solo") return tr("Einstimmig", "One voice");
  if (key === "duet") return tr("Zweistimmig", "Two voices");
  if (key === "AA" || key === "AB" || key.includes("/")) return key;
  if (/^(I|V|vi)/.test(key)) {
    const symbol = minor ? key.replace(/^IV/, "iv").replace(/^I/, "i").replace(/^vi/, "VI") : key;
    return symbol.replace("64", "⁶₄").replace("6", "⁶").replace("7", "⁷");
  }
  return phraseChoice(key).label;
}

function auralQuestion(ex, i) {
  if (ex.type === "aural-pulse") return tr("Welcher Takt?", "Which meter?");
  if (ex.type === "aural-cadence") return i ? tf("Akkord {n}", "Chord {n}", { n: i }) : tr("Schlussart", "Cadence type");
  const key = AURAL_FEATURES[ex.level - 1][i];
  if (key === "texture") return tr("Wie viele Stimmen hörst du?", "How many voices do you hear?");
  if (key === "form") return tr("Wiederholung oder neuer Teil?", "Repeat or new section?");
  return phraseText(key);
}

function auralPool(mode, level) {
  if (mode === "aural-pulse") return level === 3 ? AURAL_ECHOES.map((_, i) => "echo" + i)
    : level === 1 ? ["4/4"] : ["2/4", "3/4", "4/4"];
  if (mode === "aural-cadence") return AURAL_CADENCES[level - 1].map(sequence => sequence.join("-"));
  const [a, b] = AURAL_FEATURES[level - 1];
  return AURAL_OPTIONS[a].flatMap(first => AURAL_OPTIONS[b].map(second => first + "-" + second));
}

function buildAuralExercise(mode, level, key, root = 60, minor = false, motif = 0) {
  const ex = {
    type: mode, level, minor, reviewScope: mode, reviewKey: key,
    bars: [], choices: [], isSolved: false, pos: 0, errors: [], answer: [], options: [], events: []
  };
  if (mode === "aural-cadence") {
    const chords = key.split("-");
    const ending = classifyCadenceEnding(chords.map(d => d.replace(/6(4)?$/, "")));
    ex.answer = [ending, ...chords];
    const patterns = AURAL_CADENCES[level - 1];
    ex.options = [CADENCE_ENDING_KEYS, ...chords.map((_, i) => [...new Set(patterns.map(row => row[i]))])];
    ex.events = ["I", ...chords].map((symbol, i) => ({
      time: i ? 1300 + (i - 1) * 950 : 0, duration: 840, midis: auralChord(symbol, root - 12, minor)
    }));
  } else if (mode === "aural-features") {
    ex.answer = key.split("-");
    ex.options = AURAL_FEATURES[level - 1].map(q => AURAL_OPTIONS[q]);
    const [a, b] = ex.answer;
    const degrees = LISTENING_CONTOURS[motif];
    const second = b === "AA" ? degrees : [4, 5, 6, 7, 5, 4, 1, 0];
    Object.assign(ex, { root, degrees: level === 3 ? second : degrees });
    const scale = b === "minor" ? NOTATION_SCALE_STEPS.natural : NOTATION_SCALE_STEPS.major;
    let time = 0;
    (level === 3 ? [...degrees, ...second] : degrees).forEach((degree, i) => {
      const t = i / 7;
      const beat = a === "fast" ? 640 - 370 * t : a === "slow" ? 270 + 370 * t : 450;
      const velocity = a === "loud" ? 0.2 + 0.8 * t : a === "soft" ? 1 - 0.8 * t : 0.75;
      const duration = b === "staccato" ? 145 : beat * (b === "legato" ? 1.05 : 0.84);
      ex.events.push({ time, duration, midis: [root + scale[degree]], velocity, legato: b === "legato", staccato: b === "staccato" });
      if (a === "duet" && i % 2 === 0) {
        ex.events.push({ time, duration: 830, midis: [root - 12 + scale[(degree + 5) % 7]], velocity: 0.62 });
      }
      time += beat + (i === 7 ? 400 : 0);
    });
  } else {
    const echo = level === 3;
    const meter = echo ? 4 : Number(key[0]);
    const beat = [640, 600, 560][motif % 3];
    const taps = echo ? AURAL_ECHOES[Number(key.slice(-1))] : Array.from({ length: 4 * meter }, (_, i) => i);
    ex.beat = beat;
    ex.startMs = beat * (echo ? 8 : meter);
    ex.expected = taps.map(t => t * beat);
    ex.endMs = ex.startMs + (echo ? 8 : 4 * meter) * beat;
    if (level === 2) {
      ex.answer = [key];
      ex.options = [auralPool(mode, level)];
    }
    const contour = LISTENING_CONTOURS[motif];
    Object.assign(ex, { root, meter });
    if (echo) {
      ex.degrees = taps.map((_, i) => contour[i % 8]);
      taps.forEach((t, i) => ex.events.push({ time: t * beat, duration: beat * 0.37,
        midis: [root + NOTATION_SCALE_STEPS.major[contour[i % 8]]] }));
    }
    for (let i = 0; i < (echo ? 16 : 5 * meter); i++) {
      const accent = i % meter === 0;
      const midi = root + NOTATION_SCALE_STEPS.major[contour[i % 8]];
      const midis = echo ? [root - (accent ? 12 : 5)] : accent ? [root - 12, midi] : [midi];
      ex.events.push({ time: i * beat, duration: beat * (echo ? 0.27 : 0.72), midis,
        velocity: accent ? 0.96 : 0.49 });
    }
  }
  ex.draft = ex.answer.map(() => null);
  refreshAuralLabels(ex);
  return ex;
}

function refreshAuralLabels(ex) {
  const label = ex.answer.map(k => auralLabel(k, ex.minor)).join(" · ") || auralLevelLabel(ex.level, ex.type);
  ex.targetItem = { key: ex.reviewKey, label, displayMain: label };
}

function generateAural({ mode }) {
  const level = Number(getExerciseModeCurrentLevel(mode));
  const key = pickTargetKeyWithSessionReview(mode, auralPool(mode, level), getLastTargetKeyForType(mode));
  return buildAuralExercise(mode, level, key, 57 + Math.floor(Math.random() * 9),
    mode === "aural-cadence" && Math.random() < 0.5, Math.floor(Math.random() * LISTENING_CONTOURS.length));
}

function judgeAuralPulse(expected, taps, beat) {
  const tolerance = Math.min(155, beat * 0.24);
  if (!taps.length) return "empty";
  if (taps.length * 2 === expected.length && taps.every((t, i) => Math.abs(t - expected[2 * i]) <= tolerance)) return "half";
  if (taps.length < expected.length) return "missing";
  if (taps.length > expected.length) return "extra";
  return taps.every((t, i) => Math.abs(t - expected[i]) <= tolerance) ? "hit" : "shift";
}

function auralTapHint(result) {
  switch (result) {
    case "half": return tr("Halbes Tempo – tippe jeden Schlag.", "Half speed — tap every beat.");
    case "missing": return tr("Es fehlen Schläge.", "Some taps are missing.");
    case "extra": return tr("Du hast zu oft getippt.", "You tapped too many times.");
    case "shift": return tr("Zeitlich versetzt – höre noch einmal.", "Out of time — listen again.");
    case "hit": return tr("Im Takt!", "In time!");
    default: return tr("Bereit zum Klopfen", "Ready to Tap");
  }
}

// Das Tippfeld nimmt nur Schläge an. Start, Stopp und Weiter liegen allein in der Transportleiste.
function getAuralPadContent(ex) {
  const session = ex.pulseSession;
  if (ex.entryResult) {
    return {
      phase: ex.isSolved ? "is-ready" : "",
      title: ex.isSolved ? tr("Im Takt!", "In time!") : tr("Übersprungen", "Skipped"),
      sub: ex.isSolved && state.settings.autoNextAfterCorrect ? tr("Nächste Runde startet gleich…", "Next round starting soon…") : ""
    };
  }
  if (!session) {
    return { phase: "", title: auralTapHint(ex.tapResult), sub: tr("Tippe „▶ Abspielen“ oder drücke die Leertaste", "Tap “▶ Play” or press Spacebar") };
  }
  if (!session.ready && !session.taps.length) return { phase: "is-counting", title: tr("Zuhören", "Listen"), sub: "" };
  return {
    phase: "is-ready",
    title: session.taps.length ? tf("{n} Schläge", "{n} beats", { n: session.taps.length }) : tr("Jetzt tippen", "Tap now"),
    sub: tr("Tippe auf das Pad oder die Leertaste", "Tap the pad or press Spacebar")
  };
}

function auralPadHtml(ex) {
  const { phase, title, sub } = getAuralPadContent(ex);
  return `<button type="button" class="rhythm-tap-pad ${phase}" data-aural-pad>
    <span class="rhythm-pad-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/></svg></span>
    <span class="rhythm-pad-title">${escapeHtml(title)}</span>
    <span class="rhythm-pad-sub">${escapeHtml(sub)}</span>
  </button>`;
}

// Ohne Neuaufbau, damit Finger und Fokus auf dem Feld bleiben
function updateAuralPad(ex, isHit = false) {
  const pad = document.querySelector("[data-aural-pad]");
  if (!pad) return;
  const { phase, title, sub } = getAuralPadContent(ex);
  pad.classList.toggle("is-counting", phase === "is-counting");
  pad.classList.toggle("is-ready", phase === "is-ready");
  pad.querySelector(".rhythm-pad-title").textContent = title;
  pad.querySelector(".rhythm-pad-sub").textContent = sub;
  if (!isHit) return;
  pad.classList.add("is-hit");
  const count = ex.pulseSession.taps.length;
  audioEngine.registerTimer(() => {
    if (ex.pulseSession?.taps.length === count) pad.classList.remove("is-hit");
  }, 110);
}

// Wer am Ende einen Schlag zu viel tippt, soll damit nichts auslösen
function isAuralTapLocked(ex) {
  return Date.now() < (ex.tapLockUntil || 0);
}

function cancelAuralPulse(ex) {
  ex.pulseSession = null;
  if (state.currentExercise === ex && state.currentView === "exercise") syncAural(ex);
}

function auralTap(ex) {
  const session = ex.pulseSession;
  if (!session || ex !== state.currentExercise || session.id !== audioEngine.playbackId) return;
  const ms = (getAudibleAudioClockSec() - session.start) * 1000 - session.extra - ex.startMs;
  if (ms < -ex.beat * 0.45 || ms >= ex.endMs - ex.startMs) return;
  session.taps.push(ms);
  document.querySelectorAll(".aural-rhythm .phrase-pulse").forEach((el, i) =>
    el.classList.toggle("active", i === (session.taps.length - 1) % 8));
  updateAuralPad(ex, true);
}

function auralMixReady() {
  return !state.master.muted && state.master.volume > 0 && audioEngine.getVoiceDictationMixStatus() === "ready";
}

function playAuralEvents(ex) {
  const start = getAudioClockSec() + Math.max(0.1, audioEngine.getScheduleLookaheadSec() || 0);
  for (const event of ex.events) {
    audioEngine.playStep(event.midis.map(midiToNote), event.duration / 1000, null,
      event.midis.length > 1 ? "cadence" : "melody-note", {
        exactVoices: true, atTime: start + event.time / 1000,
        velocity: event.velocity, legato: event.legato, staccato: event.staccato
      });
  }
  return start;
}

function playAural({ ex, currentId }) {
  ex.mixWarning = !auralMixReady();
  if (ex.mixWarning) {
    stopPlayback({ preserveStage: true });
    syncAural(ex);
    return;
  }
  const start = playAuralEvents(ex);
  const tapping = ex.expected && !ex.entryResult && ex.tapResult !== "hit" && !isExerciseTutorialRunning();
  const extra = tapping ? loadTapLatencyExtraMs() ?? 0 : 0;
  if (tapping) ex.pulseSession = { start, id: currentId, extra, taps: [] };
  syncAural(ex, tapping ? "[data-aural-pad]" : null);
  const end = ex.endMs || Math.max(...ex.events.map(e => e.time + e.duration)) + 150;
  // Die Auswertung wartet auf die hörbare Uhr, auch bei Bluetooth-Ausgabe.
  function tick() {
    if (state.currentExercise !== ex || currentId !== audioEngine.playbackId) return;
    if (tapping && !ex.pulseSession) return;
    if (audioEngine.rawCtx?.state === "closed" || audioEngine.rawCtx?.state === "interrupted") {
      stopPlayback({ preserveStage: true });
      return;
    }
    const elapsed = (getAudibleAudioClockSec() - start) * 1000 - extra;
    if (elapsed < end) {
      if (tapping && elapsed >= ex.startMs - 240 && !ex.pulseSession.ready) {
        ex.pulseSession.ready = true;
        updateAuralPad(ex);
        document.getElementById("stageMainText").textContent = tr("Jetzt du", "Your turn");
        announceForScreenReader(tr("Jetzt tippen", "Tap now"));
      }
      audioEngine.registerTimer(tick, Math.min(60, Math.max(10, end - elapsed)));
      return;
    }
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (tapping) {
      const taps = ex.pulseSession.taps;
      ex.pulseSession = null;
      ex.pulseEndSec = start + ex.endMs / 1000;
      ex.tapLockUntil = Date.now() + ex.beat;
      ex.tapResult = auralMixReady() ? judgeAuralPulse(ex.expected, taps, ex.beat) : "empty";
      if (ex.tapResult !== "empty" && (ex.tapResult !== "hit" || !ex.answer.length)) return finishAural(ex);
      syncAural(ex, "[data-aural-choice]");
    }
    if (isExerciseTutorialRunning()) onExerciseTutorialPlaybackEnded(ex);
    else if (!ex.expected && !ex.entryResult && state.settings.loop) {
      audioEngine.registerTimer(() => {
        if (state.currentExercise === ex && state.settings.loop && !ex.entryResult) playSequence();
      }, 650);
    }
  }
  audioEngine.registerTimer(tick, tapping ? 80 : end);
}

function advanceAural(ex) {
  if (state.currentExercise !== ex || !ex.entryResult || ex.isTutorialDemo) return;
  stopPlayback({ preserveStage: true });
  if (!handlePracticeMixNotationAdvance(ex, ex.entryResult)) generateExercise();
  // Bliebe der Fokus auf „Weiter“, übersprünge die nächste Leertaste die neue Aufgabe
  if (ex.expected && document.activeElement?.id === "skipBtn") {
    document.querySelector("[data-aural-pad]")?.focus({ preventScroll: true });
  }
}

function finishAural(ex, skip = false) {
  if (ex !== state.currentExercise || ex.entryResult) return;
  const pulseMiss = ex.expected && ex.tapResult !== "hit";
  if (!skip && pulseMiss && (!ex.tapResult || ex.tapResult === "empty")) return;
  if (!skip && !pulseMiss && ex.draft.includes(null)) return;
  stopPlayback({ preserveStage: true });
  if (!skip) {
    if (!auralMixReady()) {
      ex.mixWarning = true;
      syncAural(ex);
      return;
    }
    ex.mixWarning = false;
    ex.errors = pulseMiss ? [] : ex.answer.flatMap((k, i) => k === ex.draft[i] ? [] : [i]);
    if (pulseMiss || ex.errors.length) {
      if (!ex.hadWrongAttempt && !ex.isTutorialDemo) {
        noteSessionReviewAnswer(ex, false);
        recordExerciseWrongAnswer(ex);
      }
      ex.pos = ex.errors[0] ?? 0;
      syncAural(ex, pulseMiss ? "[data-aural-pad]" : "[data-aural-choice]");
      return;
    }
  }
  ex.entryResult = skip ? "skip" : "correct";
  ex.isSolved = state.exerciseSolved = !skip;
  ex.errors = [];
  if (ex.isTutorialDemo) {
    syncAural(ex);
    completeGuidedTileAct(ex, getTutorialRecipe(ex.type), null);
    return;
  }
  if (skip) {
    noteFocusDrillSkipped(ex);
    resetExerciseStreakOnAttempt(ex);
  }
  let successEcho = null;
  if (!skip) {
    noteSessionReviewAnswer(ex, true);
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
    successEcho = prepareSuccessEcho(ex, streak.count);
  }
  syncAural(ex, !ex.expected ? "[data-entry-check]" : skip || ex.answer.length ? "#skipBtn" : "[data-aural-pad]");
  if (!skip) {
    continueWithSuccessEcho(ex, successEcho, 1700, () => {
      if (state.currentView === "exercise" && state.settings.autoNextAfterCorrect) advanceAural(ex);
    }, {
      autoNext: state.settings.autoNextAfterCorrect && !isAuralDescription(ex),
      startAtSec: ex.expected ? getNextPulseSec(ex.pulseEndSec, ex.beat / 1000) : 0
    });
  }
}

function isAuralDescription(ex) {
  return ex.type === "aural-features" && ex.level === 3;
}

function auralDescription(ex) {
  return ex.answer[0] === "solo"
    ? tr("Die einzelne Melodie wirkt wie ein schlichtes Volkslied. Eine Epoche lässt sich daran allein nicht erkennen.", "The single melody sounds like a simple folk song. That alone cannot date the music.")
    : tr("Die ruhige zweite Stimme erinnert an einen Choral. Diesen Stil gibt es in mehreren Epochen.", "The steady second voice suggests a chorale. This style spans several periods.");
}

// Freier Selbstvergleich in Etappe 6. Kein Übungsstart und keine Statistik.
function auralSelfComparisonHtml() {
  return `<div class="aural-example">
    <p class="subpage-section-desc">${escapeHtml(tr(
      "Freiwillig – beschreibe den Charakter und den Verlauf in eigenen Worten. Welche Stilmerkmale hörst du?",
      "Optional – describe the character and shape in your own words. What stylistic features can you hear?"
    ))}</p>
    <button type="button" class="btn-secondary-action" data-aural-example>▶ ${escapeHtml(tr("Hörbeispiel abspielen", "Play example"))}</button>
    <details><summary>${escapeHtml(tr("Mit Musterantwort vergleichen", "Compare with a sample answer"))}</summary>
      <p class="subpage-section-desc">${escapeHtml(tr(
        "Oben höre ich eine bewegte Melodie, darunter längere Töne. Die zweite Hälfte steigt höher und kehrt zum Anfangston zurück. Der ruhige Puls erinnert mich an einen Choral. Für eine bestimmte Epoche reicht dieser Eindruck allein nicht aus.",
        "I hear a moving melody above longer notes. The second half climbs higher and returns to the opening note. The steady pulse reminds me of a chorale. That impression alone cannot place the music in a particular period."
      ))}</p>
    </details>
  </div>`;
}

function playAuralSelfComparison() {
  prepareAudioNonBlocking();
  stopPlayback({ preserveStage: true });
  if (!auralMixReady()) {
    showAppToast(tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer."));
    return;
  }
  playAuralEvents(buildAuralExercise("aural-features", 3, "duet-AB"));
}

function syncAural(ex, focus) {
  renderAural({ ex });
  renderAuralControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  if (focus) document.querySelector(focus)?.focus({ preventScroll: true });
  queueFitExerciseLayout(false);
  announceForScreenReader(document.getElementById("inputPromptText").textContent);
}

function selectAural(ex, key) {
  if (ex.entryResult || ex !== state.currentExercise || !ex.options[ex.pos]?.includes(key)) return;
  ex.draft[ex.pos] = key;
  ex.errors = ex.errors.filter(i => i !== ex.pos);
  const next = ex.errors[0] ?? ex.draft.indexOf(null);
  if (next >= 0) ex.pos = next;
  syncAural(ex, next < 0 ? "[data-entry-check]" : "[data-aural-choice]");
}

function renderAural({ ex }) {
  const resolved = Boolean(ex.entryResult);
  const tapping = ex.expected && !resolved && ex.tapResult !== "hit";
  const wrong = ex.errors.length > 0 || (tapping && ex.tapResult && ex.tapResult !== "empty" && !ex.pulseSession);
  const label = auralLevelLabel(ex.level, ex.type);
  const cadence = ex.type === "aural-cadence";
  const features = ex.type === "aural-features";
  const topic = features ? AURAL_FEATURES[ex.level - 1][ex.pos] : null;
  const topicTitle = topic === "texture" ? tr("Satzart", "Texture") : topic === "form" ? tr("Form", "Form")
    : features ? phraseTopic({ question: topic }) : "";
  const prompt = resolved ? tr("Lösung", "Solution") : tapping ? ex.pulseSession
    ? tr("Tippe auf die Fläche", "Tap the pad") : label
    : auralQuestion(ex, ex.pos);
  document.getElementById("moduleTitleText").textContent = getLocalizedMixModeLabel(ex.type);
  document.getElementById("targetBarBadge").textContent = ex.type === "aural-cadence"
    ? phraseText(ex.minor ? "minor" : "major") : tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level });
  document.getElementById("inputPromptText").textContent = wrong && !tapping
    ? tf("Korrigiere – {field}", "Correct – {field}", { field: prompt }) : prompt;
  document.getElementById("tonicRefRow").classList.add("hidden");
  const grid = document.getElementById("barsGrid");
  grid.className = "bars-grid is-cadence-dictation is-symbols-only";
  grid.innerHTML = tapping || !ex.answer.length
    ? `<div class="aural-rhythm" dir="ltr" aria-hidden="true">${Array.from({ length: 8 }, () =>
      '<span class="phrase-pulse">•</span>').join("")}</div>`
    : `<div class="cd-pos-strip jazz-positions aural-fields${cadence ? " aural-chords" : ""}" style="--cd-cols:${ex.answer.length}">
      ${ex.answer.map((key, i) => {
        const shown = resolved ? key : ex.draft[i];
        const value = shown ? auralLabel(shown, ex.minor) : "?";
        const number = cadence ? (i || tr("Schluss", "Ending")) : i + 1;
        const error = ex.errors.includes(i);
        return `<button class="cd-pos-card${ex.pos === i ? " is-selected" : ""}${error ? " is-wrong" : ""}"
          data-aural-pos="${i}" aria-pressed="${ex.pos === i}" aria-invalid="${error}"
          aria-label="${escapeHtml(`${number}: ${auralQuestion(ex, i)} · ${value}`)}"
          ${resolved || (i > 0 && !ex.draft[0]) ? "disabled" : ""}>
          <span class="cd-pos-num">${number}${error ? " ×" : ""}</span>
          <span class="cd-pos-sym">${escapeHtml(value)}</span></button>`;
      }).join("")}</div>`;
  grid.querySelectorAll("[data-aural-pos]").forEach(btn => btn.addEventListener("click", () => {
    ex.pos = Number(btn.dataset.auralPos);
    syncAural(ex, "[data-aural-choice]");
  }));
  if (ex.isTutorialDemo) return;
  setCentralStageMode(wrong || ex.mixWarning ? "stage-wrong" : ex.isSolved ? "stage-playing" : "stage-idle");
  updateStageMascot(ex.isSolved ? "happy" : wrong ? "thinking" : "idle");
  document.getElementById("stageSubtext").textContent = resolved
    ? tr("Lösung", "Solution") : features ? label : cadence
      ? tr("Tonika + Schluss", "Tonic + ending") : tr("Puls und Echo", "Pulse and echo");
  document.getElementById("stageMainText").textContent = ex.mixWarning
    ? tr("Mixer öffnen", "Open mixer") : resolved
      ? ex.isSolved ? tr("Richtig!", "Correct!") : tr("Übersprungen", "Skipped")
      : tapping ? ex.pulseSession ? tr("Hör zu", "Listen") : tr("Bereit?", "Ready?")
      : topicTitle || prompt;
  document.getElementById("stageFunctionText").textContent = ex.mixWarning
    ? tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer.")
    : wrong && tapping ? auralTapHint(ex.tapResult) : resolved
      ? ex.targetItem.label : cadence ? tr("Zähle ab dem zweiten Klang.", "Count from the second chord.")
      : features && !isAuralDescription(ex) ? prompt : auralHint(ex.type, ex.level);
  renderStageStreakUI();
}

function renderAuralControls({ ex, btnGrid }) {
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "cadence-dict-grid");
  const tapping = ex.expected && !ex.entryResult && ex.tapResult !== "hit";
  const pulseDone = Boolean(ex.expected && ex.entryResult);
  const choices = tapping || (ex.entryResult && !ex.expected) ? [] : ex.options[ex.pos] || [];
  const chosen = pulseDone ? ex.answer[ex.pos] : ex.draft[ex.pos];
  const action = ex.entryResult ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  btnGrid.innerHTML = `<div class="jazz-entry aural-controls">
    ${ex.entryResult && isAuralDescription(ex) ? `<div class="aural-description">${escapeHtml(auralDescription(ex))}</div>` : ""}
    ${ex.mixWarning && !ex.entryResult ? `<button class="cd-soft-btn" data-aural-mixer>${tr("Mixer öffnen", "Open mixer")}</button>`
    : tapping || (pulseDone && !choices.length) ? auralPadHtml(ex)
    : `${choices.length ? `<div class="cd-segment-tray${ex.type === "aural-cadence" && !ex.pos ? " aural-endings" : ""}" role="group" aria-label="${escapeHtml(auralQuestion(ex, ex.pos))}">
      ${choices.map(k => `<button class="cd-segment-btn" data-aural-choice="${k}" aria-pressed="${chosen === k}"${pulseDone ? " disabled" : ""}>${escapeHtml(auralLabel(k, ex.minor))}</button>`).join("")}
    </div>` : ""}
    ${pulseDone ? "" : `<div class="entry-footer cd-footer"><button class="btn-primary-action" data-entry-check="1"
      ${!ex.entryResult && ex.draft.includes(null) ? "disabled" : ""}>${action}</button></div>`}`}
    </div>`;
  btnGrid.querySelector("[data-aural-mixer]")?.addEventListener("click", () => document.getElementById("openMixerBtn").click());
  btnGrid.querySelectorAll("[data-aural-choice]").forEach(btn =>
    btn.addEventListener("click", () => {
      if (!isAuralTapLocked(ex)) selectAural(ex, btn.dataset.auralChoice);
    }));
  // Nach der Lösung führt nur noch „Weiter“ in der Transportleiste weiter, deshalb hebt sie es hervor
  document.getElementById("skipBtn")?.classList.toggle("is-next-ready", pulseDone && !ex.isTutorialDemo);
  btnGrid.querySelector("[data-entry-check]")?.addEventListener("click", () => {
    if (ex.entryResult) advanceAural(ex);
    else finishAural(ex);
  });
  const pad = btnGrid.querySelector("[data-aural-pad]");
  if (!pad) return;
  pad.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    e.preventDefault();
    auralTap(ex);
  });
  pad.addEventListener("click", e => { if (!e.detail) auralTap(ex); });
  // Die Leertaste zählt schon beim Drücken (app.js), das Loslassen darf nicht noch einmal tippen
  pad.addEventListener("keyup", e => { if (e.key === " ") e.preventDefault(); });
}

function auralTutorial(mode) {
  const pulse = mode === "aural-pulse";
  const level = pulse ? 2 : 1;
  const pair = pulse ? ["3/4", "4/4"] : mode === "aural-cadence" ? ["V-I", "IV-I"] : ["loud-legato", "soft-staccato"];
  const demo = key => ({ ...buildAuralExercise(mode, level, key), isTutorialDemo: true, tapResult: pulse ? "hit" : null });
  const hint = () => auralHint(mode);
  const tip = () => pulse ? tr("Zähle von einem Akzent zum nächsten.", "Count from one accent to the next.")
    : mode === "aural-cadence" ? tr("Höre auf den Sprung im Bass.", "Listen for the leap in the bass.")
    : tr("Achte auf Lautstärke und Lücken zwischen den Tönen.", "Listen for volume and gaps between notes.");
  const graphic = key => {
    const ex = demo(pair.includes(key) ? key : pair[0]);
    const dots = ex.events.slice(0, 8).map((ev, i) =>
      `<circle cx="${25 + 32 * i}" cy="${60 - (ev.midis[0] - 60) * 2}" r="${4 + 8 * (ev.velocity || 0.6)}"/>`).join("");
    return `<svg viewBox="0 0 280 110" aria-hidden="true" fill="currentColor">${dots}</svg>`;
  };
  return {
    groupId: mode, title: () => getLocalizedMixModeLabel(mode),
    lens: {
      ideaTitle: () => auralLevelLabel(level, mode), ideaText: hint, ideaMascotNote: tip, ideaSvg: () => graphic(),
      contrastTitle: () => tr("Hörvergleich", "Listening comparison"), contrastHint: tip,
      contrastDoneHint: hint, contrastSvg: graphic,
      contrastOptions: () => pair.map((id, i) => ({
        id, tone: i ? "sage" : "peach", title: demo(id).targetItem.label, sub: auralLevelLabel(level, mode),
        play() {
          prepareAudioNonBlocking();
          audioEngine.stopPlayback();
          playAuralEvents(demo(id));
        }
      })),
      trickTitle: () => tr("Hörtipps", "Listening tips"), tricks: () => [tip(), hint()],
      startCta: () => tr("Gemeinsam üben", "Practise together")
    },
    buildCuratedExample: () => demo(pair[0]),
    guided: {
      mode: "entry", listenTitle: () => auralLevelLabel(level, mode), listenText: tip,
      actTitle: () => tr("Jetzt du", "Your turn"),
      actText: (_, ex) => tf("Wähle {answer} und tippe auf „Prüfen“.", "Choose {answer} and tap “Check”.", { answer: ex.targetItem.label }),
      doneTitle: () => tr("Richtig!", "Correct!"), doneText: ex => ex.targetItem.label,
      playConfirmation: ex => playAuralEvents(ex)
    },
    scaffold: { anchorText: ex => auralLevelLabel(ex.level, mode), tipText: ex => auralHint(mode, ex.level), ahaText: ex => ex.targetItem.label }
  };
}

for (const mode of ["aural-pulse", "aural-features", "aural-cadence"]) {
  registerExerciseMode(mode, {
    generate: generateAural, play: playAural, render: renderAural, renderAnswer: renderAuralControls,
    levelLabel: auralLevelLabel, refreshLabels: refreshAuralLabels,
    streakScope: (id, settings) => id + ":" + getExerciseModeCurrentLevel(id, settings),
    tutorialGroup: mode, tutorialRecipe: auralTutorial(mode)
  });
}
