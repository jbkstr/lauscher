/**
 * Lauscher • Intonations-Trainer (intonation)
 *
 * Über einem Bordun (Grundton + reine Quinte + Oktave) bzw. ab Stufe 5 über einem liegenden
 * Dur-/Moll-Akkord erklingt ein zweiter Ton: zu tief, sauber oder zu hoch? Reiner Hörtest,
 * kein Mikrofon. „Sauber“ heißt rein gestimmt zum Bezug (Terz 5:4, Quinte 3:2 …), so wie
 * Streicher, Bläser und Chöre über einem liegenden Ton intonieren. Abweichungen 35 bis 5 Cent.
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
  return typeof getDroneA4Hz === "function" ? getDroneA4Hz() : 440;
}

function intonationMidiToHz(midi, a4Hz = getIntonationA4Hz()) {
  return a4Hz * Math.pow(2, (midi - 69) / 12);
}

function formatIntonationRootName(pc) {
  if (typeof formatDronePitchClass === "function") return formatDronePitchClass(pc);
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

/** Bezugs-Frequenzen (Bordun bzw. reiner Akkord) und Ziel-Frequenz einer Aufgabe. */
function buildIntonationFrequencies(rootMidi, refKind, tonality, intervalKey, cents) {
  const rootHz = intonationMidiToHz(rootMidi);
  const thirdRatio = tonality === "minor" ? INTONATION_JUST_RATIOS.m3 : INTONATION_JUST_RATIOS.M3;
  const refFreqs = refKind === "chord"
    ? [rootHz, rootHz * thirdRatio, rootHz * 1.5, rootHz * 2]
    : [rootHz, rootHz * 1.5, rootHz * 2];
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

  const choiceKey = pickIntonationChoiceKey(cfg.choices);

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
    choices: cfg.choices,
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
  return `${prefix} • ${tr("Stufe", "Level")} ${lvl} (${getIntonationLevelLabel(lvl)})`;
}

function getIntonationModuleBadgeText(ex) {
  return `${tr("Stufe", "Level")} ${ex?.level || 1} • ${getIntonationCentsRangeLabel(ex?.level || 1)}`;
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
  if (!ex || ex.type !== "intonation") return;
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  const mag = ex.compareMagnitude || Math.abs(ex.cents) || 15;
  const chosenCents = chosenKey === "sharp" ? mag : (chosenKey === "flat" ? -mag : 0);
  const cents = side === "chosen" ? chosenCents : ex.cents;
  playIntonationCueForExercise(ex, cents, { targetDelaySec: 0.6, targetDurSec: 1.7 });
}

registerExerciseMode("intonation", {
  generate: () => generateIntonationExercise(),
  play: ({ ex, currentId, keepPromptLooping }) => playIntonationExercise(ex, currentId, keepPromptLooping),
  playCompare: (ex, diag, side) => playIntonationComparisonSide(ex, diag.chosen?.key, side),
  referenceButtonLabel: () => tr("Bezug hören", "Hear Reference"),
  focusScope: () => ({
    mode: "intonation",
    setting: "intonationDifficulty",
    levels: Object.keys(INTONATION_LEVELS).map(Number),
    pool: lvl => INTONATION_LEVELS[lvl]?.choices || [],
    label: key => getIntonationChoiceItem(key)?.short || key
  }),
  tutorialGroup: "intonation",
  streakScope: (mode, s) => `intonation:${s.intonationDifficulty}`,
  refreshLabels: ex => refreshIntonationExerciseLabels(ex)
});
