/** Tonartwechsel über einen gemeinsamen Akkord und eine Kadenz in der Zieltonart. */
"use strict";

const MODULATION_RELATIONS = Object.freeze(["dominant", "subdominant", "relative"]);
// Ein Schritt im Quintenzirkel ändert die Vorzeichnung um genau ein Zeichen.
// Die Paralleltonart behält die Vorzeichnung und wechselt das Tongeschlecht.
const MODULATION_SIGNATURES = Object.freeze(["Ab", "Eb", "Bb", "F", "none", "G", "D", "A", "E"]);

function modulationRelationName(key) {
  if (key === "dominant") return tr("Dominante", "Dominant");
  if (key === "subdominant") return tr("Subdominante", "Subdominant");
  return tr("Paralleltonart", "Relative key");
}

function modulationLevelLabel(level) {
  const major = tr("Dur", "Major");
  const minor = tr("Moll", "Minor");
  if (level === 1) return notationKeyLabel("none", false) + " · " + modulationRelationName("dominant") + " / " + modulationRelationName("subdominant");
  if (level === 4) return tr("Dur und Moll im Wechsel", "Alternating major and minor");
  return (level === 2 ? major : minor) + " · " + tr("Alle drei Ziele", "All three destinations");
}

function modulationDestination(signature, minor, key) {
  const step = key === "dominant" ? 1 : key === "subdominant" ? -1 : 0;
  return { signature: MODULATION_SIGNATURES[MODULATION_SIGNATURES.indexOf(signature) + step],
    minor: key === "relative" ? !minor : minor };
}

function modulationChoice(key, ex = null) {
  const roman = modulationRelationName(key);
  const target = ex && modulationDestination(ex.signature, ex.minor, key);
  const label = target ? notationKeyLabel(ex.signature, ex.minor) + " → " + notationKeyLabel(target.signature, target.minor) : roman;
  return { key, roman, label, displayName: roman, short: "" };
}

function modulationChords(ex, key) {
  const target = modulationDestination(ex.signature, ex.minor, key);
  const root = notationKeyTonic(target.signature, target.minor).midi;
  // Umdeutung in der Zieltonart: aus Dur iii/ii → vi oder ii → iv,
  // aus Moll III → VI, iv → i oder iv → ii. Der Quartsextvorhalt führt zum V7.
  const pivot = ex.minor
    ? { dominant: "VI", subdominant: "i", relative: "ii" }
    : { dominant: "vi", subdominant: "vi", relative: "iv" };
  const degrees = [pivot[key], target.minor ? "i64" : "I64", "V7", getCadenceTonicKey(target.minor ? "minor" : "major")];
  const closing = voiceCadenceProgression(degrees, root, {
    previousChord: ex.opening[ex.opening.length - 1], resolveDominant: true
  });
  return ex.opening.concat(closing);
}

function generateModulation(level, key, choices) {
  const prev = state.currentExercise;
  const minor = level === 3 || (level === 4 && prev?.type === "modulation" && prev.level === 4 && !prev.minor);
  const signature = level === 1 ? "none" : MODULATION_SIGNATURES[1 + Math.floor(Math.random() * 7)];
  const root = notationKeyTonic(signature, minor).midi;
  const tonic = minor ? "i" : "I";
  const preparation = Math.random() < 0.5 ? (minor ? "iv" : "IV") : (minor ? "iio6" : "ii6");
  const opening = voiceCadenceProgression([tonic, preparation, "V7", tonic], root, { resolveDominant: true });
  const ex = {
    type: "modulation", level, signature, minor, opening, choices, bars: [], isSolved: false,
    reviewScope: "modulation", reviewKey: key
  };
  ex.chords = modulationChords(ex, key);
  ex.targetItem = modulationChoice(key, ex);
  return ex;
}

// Gleiche Geschwindigkeit für Aufgabe und Hörvergleich, unabhängig von der letzten Übung.
// Die Kadenz-Engine plant jeden Akkord erst kurz vor seinem Einsatz.
function playModulationExample(ex, key) {
  const chords = key === ex.reviewKey ? ex.chords : modulationChords(ex, key);
  const pulses = document.querySelectorAll("#barsGrid .phrase-pulse");
  const duration = playCadenceBarsOnce(chords, {
    timing: getCadenceStepTiming(135, "4/4"),
    onBar(index) {
      pulses.forEach((pulse, i) => pulse.classList.toggle("active", i === index));
    }
  });
  audioEngine.registerTimer(() => pulses.forEach(p => p.classList.remove("active")), duration);
  return duration;
}

registerExerciseMode("modulation", {
  generate: () => generatePhraseListening("modulation"),
  play: ctx => playPhraseSequence(ctx),
  syncHeader: ({ ex, barsGrid }) => { barsGrid.classList.add("is-notation"); syncPhraseHeader(ex); },
  levelLabel: (level, mode) => phraseLevelLabel(mode, level),
  focusScope: mode => ({
    mode,
    setting: getExerciseModeLevelSettingKey(mode),
    levels: getExerciseModeSpec(mode).levels,
    pool: lvl => phrasePool(mode, lvl),
    label: key => phraseChoice(key).label
  }),
  tutorialGroup: "modulation",
  tutorialMeta: (ex) => ({
    title: getLocalizedMixModeLabel("modulation"),
    intro: phraseHint("modulation", ex.level),
    listen: phrasePrompt(ex),
    answerPrompt: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl })
  }),
  refreshLabels(ex) {
    ex.targetItem = modulationChoice(ex.reviewKey, ex);
  }
});
