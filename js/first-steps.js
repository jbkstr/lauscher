/**
 * Lauscher • Alltagsworte für die ersten Übungen (js/first-steps.js)
 *
 * Wer neu ist, kommt über die Ziele der Einführung und die Startseite zuerst zu einer dieser Stufen. Dort stehen keine
 * Fachwörter, die noch niemand erklärt hat: weder in Aufgabe und Bühne (getFirstStepText) noch in der Einführungskarte
 * (FIRST_STEP_RECIPES in js/tutorial-recipes.js). Ab der nächsten Stufe und in Prüfungen gilt der gewohnte Wortlaut.
 */
"use strict";

const FIRST_STEP_LEVELS = Object.freeze({ "chord-arp-up": CHORD_ENTRY_LEVEL, "chord-arp-down": CHORD_ENTRY_LEVEL, "interval-chords": CHORD_ENTRY_LEVEL, solfege: 1, "notation-treble": 1, "notation-bass": 1, "tab-read": 1 });

/** Dieselben Zeichnungen wie in der Einführung (WELCOME_ART), 96 × 48. Flächen färbt .tone-art im CSS. */
const TONE_ART = Object.freeze({
  maj: `<circle class="art-main" cx="48" cy="24" r="10.5"/><path d="M48 8.5V4M48 44v-4.5M32.5 24H28M68 24h-4.5M37 13l-3.2-3.2M62.2 38.2 59 35M37 35l-3.2 3.2M62.2 9.8 59 13"/>`,
  min: `<path class="art-main" d="M51 6a18 18 0 1 0 12 29A16 16 0 0 1 51 6z"/>`
});

function isFirstStepExercise(ex = state?.currentExercise) {
  if (!ex || state.exam?.active || !Object.prototype.hasOwnProperty.call(FIRST_STEP_LEVELS, ex.type)) return false;
  // Mit eigener Tonart kommen Vorzeichen dazu, dann hilft nur die ausführliche Fassung
  if (ex.keySignatureId && ex.keySignatureId !== "none") return false;
  return Number(getExerciseModeCurrentLevel(ex.type)) === FIRST_STEP_LEVELS[ex.type];
}

function getToneArtSVG(key) {
  return `<svg class="tone-art is-${key}" viewBox="24 0 48 48" focusable="false" aria-hidden="true">${TONE_ART[key]}</svg>`;
}

/** „hell“ und „weich“ stehen in der Kachel unter Dur und Moll */
function getFirstStepChordFeel(key) {
  return key === "min" ? tr("weich", "soft") : tr("hell", "bright");
}

const FIRST_STEP_TEXTS = {
  chord: {
    title: () => tr("Dur oder Moll?", "Major or minor?"),
    prompt: () => tr("Klingt es hell oder weich?", "Does it sound bright or soft?"),
    target: () => tr("Gesucht", "Target"),
    solved: ex => (ex.targetItem?.key === "min" ? tr("Moll klingt weich.", "Minor sounds soft.") : tr("Dur klingt hell.", "Major sounds bright."))
  },
  solfege: {
    title: () => tr("Vier Akkorde, dann ein Ton", "Four chords, then one note"),
    badge: () => tr("Do bis Fa", "Do to Fa"),
    prompt: () => tr("Welchen Ton hörst du?", "Which note do you hear?"),
    before: () => tr("Hör zu", "Listen"),
    beforeHint: () => tr("Nach vier Akkorden kommt der Ton.", "The note comes after four chords."),
    tonic: () => tr("Do anhören", "Hear Do"),
    solved: ex => (ex.targetItem?.syllable === "Do"
      ? tr("Bei Do kommt die Musik zur Ruhe.", "Do is where the music comes to rest.")
      : tr("Hör, wie der Ton zu Do zurückführt.", "Hear how the note leads back to Do."))
  },
  notation: {
    badge: () => tr("Stufe 1", "Level 1"),
    question: () => tr("Welche Note ist das?", "Which note is this?"),
    hint: () => tr("Lies die erste Note ganz links.", "Read the first note on the left."),
    prompt: () => tr("Tippe die passende Taste:", "Tap the matching key:"),
    solvedMain: ex => ex.targetItem?.shortName || ""
  },
  tab: {
    prompt: () => tr("Auf welcher Saite steht die erste Zahl?", "Which string is the first number on?")
  }
};

/** Text in Alltagsworten für diese Stelle, sonst null. Aufruf: getFirstStepText(ex, "prompt") ?? gewohnter Text */
function getFirstStepText(ex, slot) {
  if (!isFirstStepExercise(ex)) return null;
  const kind = isChordQualityMode(ex.type) ? "chord" : ex.type === "solfege" ? "solfege" : ex.type === "tab-read" ? "tab" : "notation";
  return FIRST_STEP_TEXTS[kind][slot]?.(ex) ?? null;
}
