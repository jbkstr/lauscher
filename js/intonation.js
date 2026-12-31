/**
 * Lauscher • Intonations-Trainer (intonation)
 *
 * Über einem Bordun (Grundton + reine Quinte + Oktave, bei der kleinen Sexte kleine Terz statt
 * Quinte) bzw. ab Stufe 5 über einem liegenden Dur-/Moll-Akkord erklingt ein zweiter Ton: zu tief,
 * sauber oder zu hoch? Reiner Hörtest, kein Mikrofon. „Sauber“ heißt rein gestimmt zum Bezug
 * (Terz 5:4, Quinte 3:2 …), so wie Streicher, Bläser und Chöre über einem liegenden Ton intonieren.
 * Abweichungen 35 bis 5 Cent.
 *
 * Kategorie: Intervalle (MODE_CATEGORY_MAP). Stufe in state.settings.intonationDifficulty.
 * Klang: audioEngine.playIntonationCue() in audio.js (exakte Frequenzen, ohne Chorus).
 */
"use strict";

const INTONATION_CHOICES = ["flat", "in", "sharp"];

// Reine Frequenzverhältnisse zum Bezugsgrundton
const INTONATION_JUST_RATIOS = {
  P1: 1,
  m3: 6 / 5,
  M3: 5 / 4,
  P4: 4 / 3,
  P5: 3 / 2,
  m6: 8 / 5,
  M6: 5 / 3,
  P8: 2
};

// intervals: mögliche Zieltöne über dem Bezug, cents: [min, max] der Abweichung, ref: Bordun oder Akkord
const INTONATION_LEVELS = {
  1: { intervals: ["P1", "P8"], cents: [30, 35], ref: "drone", choices: INTONATION_CHOICES },
  2: { intervals: ["P1", "P5", "P8"], cents: [20, 25], ref: "drone", choices: INTONATION_CHOICES },
  3: { intervals: ["P4", "P5", "P8"], cents: [12, 18], ref: "drone", choices: INTONATION_CHOICES },
  4: { intervals: ["m3", "M3", "m6", "M6"], cents: [10, 15], ref: "drone", choices: INTONATION_CHOICES },
  5: { intervals: ["P1", "third", "P5"], cents: [5, 9], ref: "chord", choices: INTONATION_CHOICES }
};

const INTONATION_MAX_LEVEL = 5;
// Bezugs-Grundton zwischen A2 und G♯3 (wie ein tiefer Bordun), Zieltöne liegen eine Oktave darüber
const INTONATION_ROOT_MIDI_MIN = 45;
const INTONATION_TARGET_DELAY_SEC = 0.85;
const INTONATION_TARGET_DUR_SEC = 2.2;

function clampIntonationLevel(level) {
  const lvl = parseInt(level, 10) || 1;
  return Math.max(1, Math.min(INTONATION_MAX_LEVEL, lvl));
}

function getIntonationLevelConfig(level) {
  return INTONATION_LEVELS[clampIntonationLevel(level)];
}

function getIntonationLevelLabel(level) {
  const lvl = clampIntonationLevel(level);
  const labels = {
    1: tr("Prime & Oktave", "Unison & Octave"),
    2: tr("Prime, Quinte & Oktave", "Unison, Fifth & Octave"),
    3: tr("Quarte, Quinte & Oktave", "Fourth, Fifth & Octave"),
    4: tr("Reine Terzen & Sexten", "Just Thirds & Sixths"),
    5: tr("Im Akkord (Profi)", "Within a Chord (Pro)")
  };
  return labels[lvl];
}

// Cent-Angaben in RTL-Sprachen (ur, ar) als links-nach-rechts isolieren, sonst dreht der
// Bidi-Algorithmus „±5–9 ct“ zu „ct 9–5 ±“ (Unicode LRI … PDI, unsichtbar).
function isolateIntonationLtr(text) {
  return `\u2066${text}\u2069`;
}

function getIntonationCentsRangeLabel(level) {
  const cfg = getIntonationLevelConfig(level);
  return isolateIntonationLtr(`±${cfg.cents[0]}–${cfg.cents[1]} ct`);
}

function getIntonationChoiceItem(choiceKey) {
  if (choiceKey === "flat") {
    const txt = tr("Zu tief", "Too low");
    return { key: "flat", symbol: "↓", short: txt, label: txt };
  }
  if (choiceKey === "sharp") {
    const txt = tr("Zu hoch", "Too high");
    return { key: "sharp", symbol: "↑", short: txt, label: txt };
  }
  const txt = tr("Sauber", "In tune");
  return { key: "in", symbol: "=", short: txt, label: txt };
}

function formatIntonationCents(cents) {
  const n = Math.round(Number(cents) || 0);
  if (n === 0) return isolateIntonationLtr("±0 ct");
  return isolateIntonationLtr(`${n > 0 ? "+" : "−"}${Math.abs(n)} ct`);
}

function getIntonationA4Hz() {
  if (typeof getDroneA4Hz === "function") return getDroneA4Hz();
  const a4 = typeof state !== "undefined" ? Number(state?.profile?.tuner?.a4) : NaN;
  return Number.isFinite(a4) && a4 > 200 ? a4 : 440;
}

function intonationMidiToHz(midi, a4Hz = getIntonationA4Hz()) {
  return a4Hz * Math.pow(2, (midi - 69) / 12);
}

function formatIntonationRootName(pc) {
  if (typeof formatDronePitchClass === "function") return formatDronePitchClass(pc);
  if (typeof formatFreeplayPitchClass === "function") {
    return formatFreeplayPitchClass(pc, [3, 8, 10].includes(((pc % 12) + 12) % 12));
  }
  return ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"][((pc % 12) + 12) % 12];
}

function getIntonationIntervalShort(intervalKey) {
  const def = typeof getLocalizedIntervalDef === "function" ? getLocalizedIntervalDef(intervalKey) : null;
  return def?.short || intervalKey;
}

function getIntonationIntervalLabel(intervalKey) {
  const def = typeof getLocalizedIntervalDef === "function" ? getLocalizedIntervalDef(intervalKey) : null;
  return def?.label || intervalKey;
}

function getIntonationRefShort(ex) {
  if (ex?.refKind === "chord") {
    return ex.tonality === "minor" ? tr("Moll-Akkord", "Minor chord") : tr("Dur-Akkord", "Major chord");
  }
  if (getIntonationDroneMiddleKey(ex?.intervalKey) === "m3") return tr("Grundton + kleine Terz", "Root + Minor Third");
  return tr("Grundton + Quinte", "Root + Fifth");
}

function getIntonationRefTag(ex) {
  return ex?.refKind === "chord" ? tr("Akkord", "Chord") : tr("Bordun", "Drone");
}

function getIntonationVerdictText(cents) {
  const n = Math.round(Number(cents) || 0);
  if (n > 0) return tf("{n} Cent zu hoch", "{n} cents sharp", { n });
  if (n < 0) return tf("{n} Cent zu tief", "{n} cents flat", { n: Math.abs(n) });
  return tr("Sauber (rein gestimmt)", "In tune (just intonation)");
}

/**
 * Mittlerer Ton des Borduns. Die kleine Sexte braucht die kleine Terz: An der Quinte reibt sie sich auch
 * sauber gestimmt, und gemeinsame Teiltöne lägen erst beim 16. Teilton des Grundtons, zu leise für eine Schwebung.
 */
function getIntonationDroneMiddleKey(intervalKey) {
  return intervalKey === "m6" ? "m3" : "P5";
}

/** Bezugs-Frequenzen (Bordun bzw. reiner Akkord) und Ziel-Frequenz einer Aufgabe. */
function buildIntonationFrequencies(rootMidi, refKind, tonality, intervalKey, cents) {
  const rootHz = intonationMidiToHz(rootMidi);
  const thirdRatio = tonality === "minor" ? INTONATION_JUST_RATIOS.m3 : INTONATION_JUST_RATIOS.M3;
  const refFreqs = refKind === "chord"
    ? [rootHz, rootHz * thirdRatio, rootHz * 1.5, rootHz * 2]
    : [rootHz, rootHz * INTONATION_JUST_RATIOS[getIntonationDroneMiddleKey(intervalKey)], rootHz * 2];
  const ratio = intervalKey === "third" ? thirdRatio : (INTONATION_JUST_RATIOS[intervalKey] || 1);
  const inTuneHz = rootHz * 2 * ratio;
  return {
    refFreqs,
    inTuneHz,
    targetHz: inTuneHz * Math.pow(2, (Number(cents) || 0) / 1200)
  };
}

function pickIntonationRandomInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

// Antwort (zu tief / sauber / zu hoch) mit Sitzungs-Gedächtnis & Schwächen-Gewichten. Anders als bei
// den Produktions-Übungen darf dieselbe Antwort zweimal hintereinander kommen – bei nur 3 Antworten
// wäre sie sonst zu leicht zu erraten.
function pickIntonationChoiceKey(choices) {
  const reviewKey = typeof pickSessionReviewKey === "function" ? pickSessionReviewKey("intonation", choices, null) : null;
  if (reviewKey != null) return reviewKey;
  const free = typeof filterCoolingSessionReviewKeys === "function"
    ? filterCoolingSessionReviewKeys("intonation", choices, null)
    : choices;
  const picked = typeof pickWeightedReviewItem === "function"
    ? pickWeightedReviewItem("intonation", free)
    : free[Math.floor(Math.random() * free.length)];
  return picked || choices[0];
}

function generateIntonationExercise() {
  const lvl = clampIntonationLevel(state.settings.intonationDifficulty);
  state.settings.intonationDifficulty = lvl;
  const cfg = INTONATION_LEVELS[lvl];
  const prevEx = state.currentExercise?.type === "intonation" ? state.currentExercise : null;

  const choices = limitAnswerPool(cfg.choices);
  const choiceKey = pickIntonationChoiceKey(choices);

  // Intervall nicht zweimal hintereinander (sofern es Auswahl gibt)
  const intervalPool = cfg.intervals.length > 1 && prevEx?.intervalKey
    ? cfg.intervals.filter(k => k !== prevEx.intervalKey)
    : cfg.intervals;
  const intervalKey = intervalPool[Math.floor(Math.random() * intervalPool.length)];

  // Neuer Grundton, möglichst nicht derselbe wie zuvor
  let pc = Math.floor(Math.random() * 12);
  if (prevEx && pc === prevEx.rootPc) pc = (pc + 5) % 12;
  const rootMidi = INTONATION_ROOT_MIDI_MIN + ((pc - (INTONATION_ROOT_MIDI_MIN % 12) + 12) % 12);
  const tonality = cfg.ref === "chord" ? (Math.random() < 0.5 ? "major" : "minor") : "major";

  const magnitude = pickIntonationRandomInt(cfg.cents[0], cfg.cents[1]);
  const cents = choiceKey === "in" ? 0 : (choiceKey === "sharp" ? magnitude : -magnitude);
  const freqs = buildIntonationFrequencies(rootMidi, cfg.ref, tonality, intervalKey, cents);
  // Für den Vergleich nach Fehlern: typische Abweichung der Stufe, falls die Aufgabe „sauber“ war
  const compareMagnitude = choiceKey === "in" ? Math.round((cfg.cents[0] + cfg.cents[1]) / 2) : magnitude;

  const ex = {
    type: "intonation",
    level: lvl,
    refKind: cfg.ref,
    tonality,
    rootPc: pc,
    rootMidi,
    intervalKey: intervalKey === "third" ? (tonality === "minor" ? "m3" : "M3") : intervalKey,
    cents,
    compareMagnitude,
    refFreqs: freqs.refFreqs,
    targetHz: freqs.targetHz,
    inTuneHz: freqs.inTuneHz,
    targetIndex: 1,
    choices,
    reviewScope: "intonation",
    reviewKey: choiceKey,
    targetItem: { ...getIntonationChoiceItem(choiceKey) },
    bars: [{ key: "ref" }, { key: choiceKey }]
  };
  refreshIntonationExerciseLabels(ex);
  state.currentExercise = ex;
}

/** Sprachabhängige Texte einer Aufgabe (auch nach Sprachwechsel über refreshExerciseLocalization). */
function refreshIntonationExerciseLabels(ex) {
  if (!ex || ex.type !== "intonation") return;
  const choice = getIntonationChoiceItem(ex.targetItem?.key);
  const intervalShort = getIntonationIntervalShort(ex.intervalKey);
  const centsText = formatIntonationCents(ex.cents);
  ex.levelLabel = getIntonationLevelLabel(ex.level);
  ex.keyName = formatIntonationRootName(ex.rootPc);
  Object.assign(ex.targetItem, choice, {
    roman: centsText,
    displayMain: centsText,
    label: `${getIntonationIntervalLabel(ex.intervalKey)} • ${getIntonationVerdictText(ex.cents)}`
  });
  ex.bars[0] = {
    key: "ref",
    symbol: ex.keyName,
    short: getIntonationRefShort(ex),
    label: getIntonationRefShort(ex)
  };
  ex.bars[1] = {
    key: choice.key,
    symbol: centsText,
    short: intervalShort,
    label: intervalShort
  };
}

function getIntonationSummaryText(includeCategory = true) {
  const lvl = clampIntonationLevel(state?.settings?.intonationDifficulty);
  const prefix = includeCategory ? tr("Intervalle: Intonation", "Intervals: Intonation") : tr("Intonation", "Intonation");
  return `${prefix} • ${formatLevelName(lvl)} (${getIntonationLevelLabel(lvl)})`;
}

function getIntonationModuleBadgeText(ex) {
  return `${formatLevelName(ex?.level || 1)} • ${getIntonationCentsRangeLabel(ex?.level || 1)}`;
}

// ---------- WIEDERGABE ----------

function playIntonationCueForExercise(ex, cents = ex?.cents, opts = {}) {
  if (!ex || typeof audioEngine === "undefined") return;
  const freqs = buildIntonationFrequencies(ex.rootMidi, ex.refKind, ex.tonality, ex.intervalKey, cents);
  const delaySec = Number.isFinite(opts.targetDelaySec) ? opts.targetDelaySec : INTONATION_TARGET_DELAY_SEC;
  const targetDurSec = Number.isFinite(opts.targetDurSec) ? opts.targetDurSec : INTONATION_TARGET_DUR_SEC;
  audioEngine.playIntonationCue({
    refFreqs: freqs.refFreqs,
    targetHz: opts.refOnly ? null : freqs.targetHz,
    refDurSec: opts.refOnly ? (opts.refDurSec || 2.2) : delaySec + targetDurSec + 0.3,
    targetDelaySec: delaySec,
    targetDurSec
  });
  return Math.round((delaySec + targetDurSec + 0.3) * 1000);
}

/** Aufgabe vorspielen: Bezug → Zielton darüber; mit Wiederholen-Schalter als Schleife. */
function playIntonationExercise(ex, playbackId, keepLooping) {
  const isListenOnly = Boolean(state.listenOnly?.active);
  const targetDurSec = isListenOnly ? 2.8 : INTONATION_TARGET_DUR_SEC;
  const runCycle = () => {
    if (!state.isPlaying || audioEngine.playbackId !== playbackId) return;
    document.getElementById("barCard_0")?.classList.add("bar-active");
    document.getElementById("barCard_1")?.classList.remove("bar-active");
    setCentralStageMode("stage-target");
    updateStageMascot("listening");
    document.getElementById("stageSubtext").textContent = tf("INTONATION • STUFE {lvl}", "INTONATION • LEVEL {lvl}", { lvl: ex.level });
    document.getElementById("stageMainText").textContent = "?";
    document.getElementById("stageFunctionText").textContent =
      tr("Hör auf die Schwebung: zu tief, sauber oder zu hoch?", "Listen for the beating: too low, in tune or too high?");

    const cycleMs = playIntonationCueForExercise(ex, ex.cents, { targetDurSec });
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== playbackId) return;
      document.getElementById("barCard_1")?.classList.add("bar-active");
    }, Math.round(INTONATION_TARGET_DELAY_SEC * 1000));
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== playbackId) return;
      document.getElementById("barCard_0")?.classList.remove("bar-active");
      document.getElementById("barCard_1")?.classList.remove("bar-active");
      if (keepLooping()) {
        audioEngine.registerTimer(() => {
          if (!state.isPlaying || audioEngine.playbackId !== playbackId) return;
          runCycle();
        }, 450);
      } else {
        completePromptPlayback(ex);
      }
    }, cycleMs + 150);
  };
  runCycle();
}

/** Nur den Bezug (Bordun bzw. Akkord) anspielen – Referenz-Knopf, Bezugs-Karte & „Bezug hören“. */
function playIntonationReference(ex = state.currentExercise) {
  if (!ex || ex.type !== "intonation") return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  playIntonationCueForExercise(ex, 0, { refOnly: true, refDurSec: 2.2 });
}

/**
 * Nach richtiger Antwort (Aufgabe war zu tief/zu hoch): einmal die saubere Version
 * (0 Cent, rein gestimmt zum Bezug) vorspielen. Gibt die Dauer in ms zurück.
 */
function playIntonationCleanReveal(ex) {
  if (!ex || ex.type !== "intonation" || !ex.cents) return 0;
  const fnEl = document.getElementById("stageFunctionText");
  if (fnEl) {
    fnEl.textContent = tf("Richtig: {c}. So klingt es sauber:", "Correct: {c}. This is how it sounds in tune:", {
      c: formatIntonationCents(ex.cents)
    });
  }
  return playIntonationCueForExercise(ex, 0, { targetDelaySec: 0.6, targetDurSec: 1.6 }) || 0;
}

/**
 * Hörpaar nach einem Fehler: „chosen“ spielt die gewählte Variante (zu tief / sauber / zu hoch),
 * „target“ noch einmal die Aufgabe. Die Lösung bleibt dabei verdeckt.
 */
function playIntonationComparisonSide(ex, chosenKey, side) {
  if (!ex || ex.type !== "intonation") return 0;
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  const mag = ex.compareMagnitude || Math.abs(ex.cents) || 15;
  const chosenCents = chosenKey === "sharp" ? mag : (chosenKey === "flat" ? -mag : 0);
  const cents = side === "chosen" ? chosenCents : ex.cents;
  return playIntonationCueForExercise(ex, cents, { targetDelaySec: 0.6, targetDurSec: 1.7 });
}


// ---------- TUTORIAL-REZEPT (INTONATION) ----------

function buildTutorialWaveSvg(activeKind = "overview") {
  const cleanHi = activeKind === "clean";
  const detunedHi = activeKind === "detuned";
  const isOverview = !cleanHi && !detunedHi;
  const lblClean = escapeHtml(tr("Sauber · ruhig", "In tune · smooth"));
  const lblWobble = escapeHtml(tr("Verstimmt · Wabern", "Out of tune · beating"));

  const smoothPath = "M18 32 Q42 12 66 32 T114 32 T162 32 T210 32 T246 32";
  const wobblePath = "M18 76 Q30 62 42 76 T66 76 Q78 72 90 76 T114 76 Q126 56 138 76 T162 76 Q174 71 186 76 T210 76 Q222 60 234 76 T246 76";

  if (cleanHi) {
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 96" role="img" aria-hidden="true" dir="ltr">
        <line x1="16" y1="46" x2="248" y2="46" stroke="var(--border-soft)" stroke-width="1.5"/>
        <path d="M18 46 Q42 22 66 46 T114 46 T162 46 T210 46 T246 46" fill="none" stroke="var(--sage-strong)" stroke-width="3.2" stroke-linecap="round"/>
        <text x="132" y="84" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">${lblClean}</text>
      </svg>
    `;
  }
  if (detunedHi) {
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 96" role="img" aria-hidden="true" dir="ltr">
        <line x1="16" y1="46" x2="248" y2="46" stroke="var(--border-soft)" stroke-width="1.5"/>
        <path d="M18 46 Q30 28 42 46 T66 46 Q78 41 90 46 T114 46 Q126 20 138 46 T162 46 Q174 40 186 46 T210 46 Q222 25 234 46 T246 46" fill="none" stroke="var(--peach-strong)" stroke-width="3.2" stroke-linecap="round"/>
        <text x="132" y="84" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">${lblWobble}</text>
      </svg>
    `;
  }

  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 106" role="img" aria-hidden="true" dir="ltr">
      <path d="${smoothPath}" fill="none" stroke="var(--sage-strong)" stroke-width="2.8" stroke-linecap="round"/>
      <text x="132" y="51" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblClean}</text>
      <path d="${wobblePath}" fill="none" stroke="var(--peach-strong)" stroke-width="2.8" stroke-linecap="round"/>
      <text x="132" y="99" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblWobble}</text>
    </svg>
  `;
}

function buildCuratedIntonationDemoExercise(baseEx) {
  const lvl = clampIntonationLevel(baseEx?.level || state?.settings?.intonationDifficulty || 1);
  const rootMidi = 48; // C3 Bordun
  const intervalKey = lvl >= 2 ? "P5" : "P8";
  const cents = -32; // deutlich zu tief, damit das „Wabern“ sofort hörbar ist
  const freqs = buildIntonationFrequencies(rootMidi, "drone", "major", intervalKey, cents);
  const ex = {
    type: "intonation",
    isTutorialDemo: true,
    level: lvl,
    refKind: "drone",
    tonality: "major",
    rootPc: 0,
    rootMidi,
    intervalKey,
    cents,
    compareMagnitude: 32,
    refFreqs: freqs.refFreqs,
    targetHz: freqs.targetHz,
    inTuneHz: freqs.inTuneHz,
    targetIndex: 1,
    choices: INTONATION_CHOICES,
    reviewScope: "intonation",
    reviewKey: "flat",
    targetItem: { ...getIntonationChoiceItem("flat") },
    bars: [{ key: "ref" }, { key: "flat" }]
  };
  refreshIntonationExerciseLabels(ex);
  return ex;
}

function getIntonationScaffoldTip(ex) {
  const key = ex?.targetItem?.key;
  if (key === "in") return tr("Tipp: Hör genau hin – kein Wabern, der Ton verschmilzt ruhig.", "Tip: Listen closely — no beating, the note blends smoothly.");
  if (key === "flat") return tr("Tipp: Erst „Sauber“ hören, dann die Aufgabe – der Ton hängt leicht darunter.", "Tip: Listen to “In tune” first, then the task — the note sits slightly below.");
  return tr("Tipp: Erst „Sauber“ hören, dann die Aufgabe – der Ton zieht leicht nach oben.", "Tip: Listen to “In tune” first, then the task — the note pulls slightly above.");
}

function getIntonationScaffoldAha(ex) {
  const key = ex?.targetItem?.key;
  if (key === "in") return tr("Ganz ruhig ohne Wabern – genau so klingt reine Stimmung!", "Completely smooth with no beating — that is pure intonation!");
  if (key === "flat") return tr("Zu tief erkannt! Das leichte Wabern verrät die Verstimmung sofort.", "Spotted too low! The gentle beating reveals the detuning right away.");
  return tr("Zu hoch erkannt! Sobald es ruhig wird, passt die Stimmung.", "Spotted too high! As soon as it settles smoothly, it is in tune.");
}

const INTONATION_TUTORIAL_RECIPE = {
    groupId: "intonation",
    title: () => tr("Intonation verstehen", "Understanding Intonation"),
    lens: {
      ideaTitle: () => tr("Sauber oder „Wabern“?", "Smooth or “wobbling”?"),
      ideaText: () => tr(
        "Wenn zwei Töne perfekt zusammenpassen, klingt es ruhig und glatt. Ist ein Ton verstimmt, hörst du ein leichtes „Wabern“ (Schwebung).",
        "When two notes fit perfectly, the sound feels calm and smooth. If one is out of tune, you hear a gentle “wobble” (beating)."
      ),
      ideaMascotNote: () => tr(
        "Verlass dich auf dieses ruhige oder unruhige Gefühl – man hört es sofort!",
        "Trust that calm vs. restless feeling — you can hear it right away!"
      ),
      ideaSvg: () => buildTutorialWaveSvg("overview"),
      contrastTitle: () => tr("Sauber vs. Schwebung hören", "Hear In Tune vs. Beating"),
      contrastHint: () => tr(
        "Tippe beide an – hörst du das ruhige Verschmelzen vs. das Wabern?",
        "Tap both — can you hear the smooth blend versus the wobble?"
      ),
      contrastDoneHint: () => tr(
        "Genau dieses Wabern ist dein Kompass für jede Intonations-Aufgabe!",
        "That exact wobble is your compass for every intonation task!"
      ),
      contrastSvg: (activeId) => buildTutorialWaveSvg(activeId || "overview"),
      contrastOptions: () => [
        {
          id: "clean",
          tone: "sage",
          title: tr("Sauber (0 ct)", "In tune (0 ct)"),
          sub: tr("ruhig · glatte Welle", "calm · smooth wave"),
          play: () => {
            if (!audioEngine?.isInitialized || typeof buildIntonationFrequencies !== "function") return;
            const f = buildIntonationFrequencies(48, "drone", "major", "P5", 0);
            audioEngine.playIntonationCue({ refFreqs: f.refFreqs, targetHz: f.targetHz, refDurSec: 2.0, targetDelaySec: 0.35, targetDurSec: 1.5 });
          }
        },
        {
          id: "detuned",
          tone: "peach",
          title: tr("Verstimmt (−32 ct)", "Out of tune (−32 ct)"),
          sub: tr("unruhig · Wabern", "restless · beating"),
          play: () => {
            if (!audioEngine?.isInitialized || typeof buildIntonationFrequencies !== "function") return;
            const f = buildIntonationFrequencies(48, "drone", "major", "P5", -32);
            audioEngine.playIntonationCue({ refFreqs: f.refFreqs, targetHz: f.targetHz, refDurSec: 2.0, targetDelaySec: 0.35, targetDurSec: 1.5 });
          }
        }
      ],
      trickTitle: () => tr("Dein Intonations-Trick", "Your intonation trick"),
      tricks: () => [
        tr("Erst prüfen: Ist der Klang ruhig (sauber) oder wabernd?", "Check first: is the sound smooth (in tune) or wobbling?"),
        tr("Wenn es wabert: Hängt der Ton nach unten (zu tief) oder zieht er hoch?", "If it wobbles: does the pitch sag low (flat) or pull high (sharp)?")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedIntonationDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: () => tr(
        "Hör den Zielton über dem Bordun – spürst du das Wabern? Vergleiche gern mit „Sauber“!",
        "Hear the target note over the drone — feel the wobble? Compare with “In tune” too!"
      ),
      extraListenAction: {
        label: () => tr("Sauber vergleichen", "Hear in tune"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
          if (typeof playIntonationCueForExercise === "function") {
            playIntonationCueForExercise(ex, 0, { targetDelaySec: 0.35, targetDurSec: 1.45 });
          }
        }
      },
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: () => tr(
        "Der Ton hängt deutlich darunter: Tippe unten selbst auf „Zu tief“!",
        "The pitch sits noticeably below: tap “Too low” below yourself!"
      ),
      doneTitle: () => tr("Zu tief erkannt ✓", "Spotted Too low ✓"),
      doneText: () => tr(
        "Hör den direkten Vergleich (zu tief → sauber)! Jetzt starten 2 Aufgaben mit Stützrädern.",
        "Hear the direct comparison (too low → in tune)! Now 2 tasks start with training wheels."
      ),
      playConfirmation: (ex) => {
        if (!ex || typeof playIntonationCueForExercise !== "function") return;
        const firstMs = playIntonationCueForExercise(ex, ex.cents, { targetDelaySec: 0.25, targetDurSec: 1.0 });
        scheduleTutorialTimer(() => {
          playIntonationCueForExercise(ex, 0, { targetDelaySec: 0.25, targetDurSec: 1.2 });
        }, (firstMs || 1300) + 180);
      }
    },
    scaffold: {
      anchorText: () => tr("Achte auf Schwebung („Wabern“) über dem Bezug.", "Listen for beating (“wobbling”) over the reference."),
      showWaveHint: true,
      compareCleanAction: true,
      tipText: (ex) => getIntonationScaffoldTip(ex),
      ahaText: (ex) => getIntonationScaffoldAha(ex)
    }
  };

registerExerciseMode("intonation", {
  generate: () => generateIntonationExercise(),
  play: ({ ex, currentId, keepPromptLooping }) => playIntonationExercise(ex, currentId, keepPromptLooping),
  playCompare: (ex, diag, side) => playIntonationComparisonSide(ex, diag.chosen?.key, side),
  // Immer die saubere Fassung: Klingt sie wie eben, war der Ton schon sauber
  listenOnlyReveal: ex => (ex.cents ? playIntonationCleanReveal(ex) : playIntonationCueForExercise(ex, 0, { targetDelaySec: 0.6, targetDurSec: 1.6 })),
  syncHeader({ ex }) {
    return {
      barsGridClass: "cols-2",
      title: tr("Intonation", "Intonation"),
      badge: getIntonationModuleBadgeText(ex),
      prompt: tr("Ist der Zielton zu tief, sauber oder zu hoch?", "Is the target tone too low, in tune or too high?")
    };
  },
  referenceButtonLabel: () => tr("Bezug hören", "Hear Reference"),
  focusScope: () => ({
    mode: "intonation",
    setting: "intonationDifficulty",
    levels: Object.keys(INTONATION_LEVELS).map(Number),
    pool: lvl => INTONATION_LEVELS[lvl]?.choices || [],
    label: key => getIntonationChoiceItem(key)?.short || key
  }),
  tutorialGroup: "intonation",
  tutorialMeta: () => ({
    title: tr("So funktioniert: Intonation", "How it works: Intonation"),
    intro: tr(
      "Höre den Zielton über dem Bezug und entscheide, ob er zu tief, sauber oder zu hoch klingt.",
      "Listen to the target pitch over the reference and decide if it is too low, in tune, or too high."
    ),
    listen: tr(
      "Hör auf Schwebung („Wabern“) – ruhig bedeutet sauber.",
      "Listen for beating (“wobbling”) — smooth means in tune."
    ),
    answerPrompt: (lbl) => tf(
      "Die passende Antwort ist {lbl} – tippe unten auf die hervorgehobene Kachel.",
      "The matching answer is {lbl} — tap the highlighted tile below.",
      { lbl }
    )
  }),
  tutorialRecipe: INTONATION_TUTORIAL_RECIPE,
  streakScope: (mode, s) => `intonation:${s.intonationDifficulty}`,
  refreshLabels: ex => refreshIntonationExerciseLabels(ex)
});
