/**
 * Lauscher • Klingende Antwort für Kadenzen, Schlussarten, Modulation und Modi: Der gesuchte Klang erklingt noch einmal und
 * geht dann den Weg nach Hause. Modi zeigen stattdessen ihre typische Wendung über dem Grundton.
 * Auswahl, Ablauf und die sechs Spielweisen stehen in js/musical-moments.js, hier nur der Tonsatz.
 */
"use strict";

const PROGRESSION_LEFT_MIN_GAP = 5;       // tiefe Lage: mindestens eine Quarte zwischen Begleitung und Oberstimmen

// Einsätze der Akkorde in Sechzehnteln je Spielweise, für zwei und drei Akkorde. Kein Schritt ist kürzer als der vorige, so
// kommt die Folge ruhig an. run ersetzt die Einsätze der freien Töne, wo dafür sonst die Zeit zum Ausklingen fehlt.
const PROGRESSION_STEPS = Object.freeze({
  roll: { 2: [0, 4.25], 3: [0, 3.75, 7.75] },
  grip: { 2: [0, 4.25], 3: [0, 3.5, 7.25] },
  wave: { 2: [0, 4], 3: [0, 3.5, 7.25] },
  fanfare: { 2: [0, 4], 3: [0, 3.5, 7.25] },
  drops: { 2: [0, 4], 3: [0, 3.75, 7.5], run: [2.5, 2.5, 4.75] },
  choral: { 2: [0, 5], 3: [0, 4, 8] }
});
const PROGRESSION_EXTRA_SEC = 0.36;       // so viel länger dauert die Antwort mit drei Akkorden

/**
 * Wege von einer Stufe zurück zum Grundakkord, geschrieben in Dur. In Moll übersetzt toMinorCadenceKey (js/generators.js)
 * die Fortsetzung, die Dominante behält ihren Leitton.
 */
const CADENCE_ECHO_WAYS = (() => {
  const plagalOrDominant = [["IV", "I"], ["V7", "I"]];
  const viaDominant = [["V7", "I"], ["V", "I"]];
  const home = [["I"]];
  return Object.freeze({
    I: plagalOrDominant, I6: plagalOrDominant, i: plagalOrDominant, i6: plagalOrDominant,
    I64: viaDominant, i64: viaDominant,
    ii: viaDominant, ii6: viaDominant, ii65: viaDominant, iio: viaDominant, iio6: viaDominant,
    ii7b5: viaDominant, ii7b5_65: viaDominant, N6: viaDominant, "V/V": viaDominant,
    iii: plagalOrDominant, III: plagalOrDominant, vi: plagalOrDominant, VI: plagalOrDominant,
    IV: [["I"], ["V7", "I"]], iv: [["I"], ["V7", "I"]], VII: [["I"], ["V7", "I"]],
    v: [["I"], ["IV", "I"]],
    V: [["I"], ["V7", "I"]], V6: home, V7: home, V65: home, bII7: home
  });
})();

/** Akkord einer Aufgabe als Tonhöhen: { voices: Oberstimmen tief → hoch, bass } */
function toEchoChord(bar) {
  return { voices: bar.notes.map(noteToMidi).sort((a, b) => a - b), bass: noteToMidi(bar.bass) };
}

/** Führt vom zuletzt gehörten Akkord in Stimmen weiter. Bei Vierklängen liegt der Grundton im Bass, er führt nicht mit. */
function continueEchoChords(from, degrees, rootMidi) {
  if (!degrees.length) return [];
  return voiceCadenceProgression(degrees, rootMidi, {
    previousChord: { bassMidi: from.bass, midis: from.voices.slice(-3) }, resolveDominant: true
  }).map(chord => ({ voices: chord.midis, bass: chord.bassMidi }));
}

/** Akkorde im Takt, der letzte klingt mit Begleitung und freien Tönen aus. chordPcs = Tonklassen des Schlussakkords. */
function buildProgressionEcho(chords, chordPcs, { style, fullness = 0 }) {
  const timing = PROGRESSION_STEPS[style.id];
  const steps = timing[chords.length];
  const chordStep = steps[steps.length - 1];
  const endSec = ECHO_END_SEC + (chords.length - 2) * PROGRESSION_EXTRA_SEC;
  const score = createEchoScore(endSec);
  chords.slice(0, -1).forEach((chord, i) => {
    const at = steps[i] * ECHO_SIXTEENTH_SEC;
    const until = steps[i + 1] * ECHO_SIXTEENTH_SEC;
    score.add(at, chord.voices, i ? ECHO_VELOCITY.second : ECHO_VELOCITY.first, until);
    score.add(at, [chord.bass], ECHO_VELOCITY.left, until);
  });
  addProgressionArrival(score, chords[chords.length - 1], chordPcs, {
    style: timing.run ? { ...style, run: timing.run } : style, chordStep, fullness
  });
  return { events: score.events.sort((a, b) => a.at - b.at), endSec };
}

/** Schlussakkord: Oberstimmen, Begleitung mit Quinte, wo Platz ist, und die freien Töne der Spielweise. */
function addProgressionArrival(score, { voices, bass }, chordPcs, { style, chordStep, fullness }) {
  score.add(chordStep * ECHO_SIXTEENTH_SEC, voices, ECHO_VELOCITY.arrival);
  const fifth = bass + 7;
  const left = chordPcs.includes(normalizePitchClass(fifth)) && voices[0] - fifth >= PROGRESSION_LEFT_MIN_GAP ? [bass, fifth] : [bass];
  const run = buildEchoRun(voices, left, chordPcs, { style, fullness });
  addEchoArrival(score, { style, chordStep, left, run, fullness });
}

function getTriadPcs(rootMidi, minor) {
  return [0, minor ? 3 : 4, 7].map(step => normalizePitchClass(rootMidi + step));
}

/**
 * Hook „successEcho“ der Kadenz-Übungen. Stufen: der gesuchte Akkord, dann ein Weg zum Grundakkord. Schlussarten: Ganz- und
 * Plagalschluss klingen selbst noch einmal, Halb- und Trugschluss bekommen die Auflösung, die sie offen lassen.
 */
function buildCadenceSuccessEcho(ex, { fullness = 0, pick = pickSuccessEchoScene } = {}) {
  if (!isCadenceExerciseType(ex?.type) || !Array.isArray(ex.bars)) return null;
  const minor = ex.tonality === "minor";
  const rootMidi = ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi;
  const isEnding = ex.type === "cadence-ending";
  const lastIdx = ex.bars.length - 1;
  const targetIdx = isEnding ? lastIdx : ex.targetIndex;
  const target = ex.bars[targetIdx];
  if (!Number.isFinite(rootMidi) || !target?.notes?.length || !target.bass) return null;

  const isHome = isEnding && target.key === getCadenceTonicKey(ex.tonality);
  const contexts = isHome
    ? [{ bars: [lastIdx - 1, lastIdx], way: [] }, { bars: [lastIdx - 2, lastIdx - 1, lastIdx], way: [] }]
    : (CADENCE_ECHO_WAYS[target.key] || []).map(way => ({ bars: [targetIdx], way }));
  if (!contexts.length) return null;
  const itemKey = `${ex.type}|${ex.tonality}|${isEnding ? ex.targetItem.key : target.key}`;
  const { style, context } = pick(itemKey, contexts);

  const heard = context.bars.map(i => toEchoChord(ex.bars[i]));
  const degrees = context.way.map(key => (minor ? toMinorCadenceKey(key) : key));
  const chords = [...heard, ...continueEchoChords(heard[heard.length - 1], degrees, rootMidi)];
  return buildProgressionEcho(chords, getTriadPcs(rootMidi, minor), { style, fullness });
}

/** Hook „successEcho“ der Modulation: die Ankunft in der neuen Tonart, mal direkt, mal vom alten Grundakkord aus. */
function buildModulationSuccessEcho(ex, { fullness = 0, pick = pickSuccessEchoScene } = {}) {
  if (ex?.type !== "modulation" || !(ex.chords?.length > ex.opening?.length)) return null;
  const last = ex.chords.length - 1;
  const { style, context } = pick(`modulation|${ex.minor ? "minor" : "major"}|${ex.reviewKey}`, [
    [last - 1, last], [ex.opening.length - 1, last - 1, last]
  ]);
  const target = modulationDestination(ex.signature, ex.minor, ex.reviewKey);
  const root = notationKeyTonic(target.signature, target.minor).midi;
  return buildProgressionEcho(context.map(i => toEchoChord(ex.chords[i])), getTriadPcs(root, target.minor), { style, fullness });
}

/**
 * Typische Wendungen in Halbtönen über dem Grundton. turn = drei Töne, der Charakterton geht zu seinem Ziel; vamp =
 * Akkordpendel vom Grundakkord zum Akkord mit dem Charakterton (bass = dessen Basston) und zurück. home = Schlussakkord;
 * lokrisch ruht ohne seine verminderte Quinte.
 */
const MODE_ECHO_MOVES = Object.freeze({
  ionian: { home: [0, 4, 7], turn: [7, 11, 12], vamp: [-1, 2, 7], bass: -17 },
  dorian: { home: [0, 3, 7], turn: [10, 9, 7], vamp: [0, 5, 9], bass: -12 },
  phrygian: { home: [0, 3, 7], turn: [15, 13, 12], vamp: [1, 5, 8], bass: -12 },
  lydian: { home: [0, 4, 7], turn: [4, 6, 7], vamp: [2, 6, 9], bass: -12 },
  mixolydian: { home: [0, 4, 7], turn: [9, 10, 12], vamp: [-2, 2, 5], bass: -14 },
  aeolian: { home: [0, 3, 7], turn: [7, 8, 7], vamp: [0, 3, 8], bass: -16 },
  locrian: { home: [0, 3], turn: [18, 13, 12], vamp: [1, 5, 8], bass: -12, start: [0, 3, 6] },
  harm_minor: { home: [0, 3, 7], turn: [8, 11, 12], vamp: [-1, 2, 5, 7], bass: -17 }
});

/** Hook „successEcho“ der Modi: beim Akkordpendel steht das Pendel vorn, sonst die Melodiewendung. */
function buildModeSuccessEcho(ex, { fullness = 0, pick = pickSuccessEchoScene } = {}) {
  const move = MODE_ECHO_MOVES[ex?.chosenKey];
  const root = ex?.rootMidi;
  if (!move || !Number.isFinite(root)) return null;
  const { style, context } = pick(`mode|${ex.chosenKey}`, ex.type === "modes-cadence" ? ["vamp", "turn"] : ["turn", "vamp"]);
  const chordPcs = move.home.map(step => normalizePitchClass(root + step));
  const bass = root - 12;
  const above = steps => steps.map(step => root + step);

  if (context === "vamp") {
    return buildProgressionEcho([
      { voices: above(move.start || move.home), bass },
      { voices: above(move.vamp), bass: root + move.bass },
      { voices: above(move.home), bass }
    ], chordPcs, { style, fullness });
  }

  // Melodiewendung über dem liegenden Grundton; der Zielton liegt oben im Schlussakkord
  const [first, second, goal] = above(move.turn);
  const secondAt = style.second * ECHO_SIXTEENTH_SEC;
  const chordAt = style.chord * ECHO_SIXTEENTH_SEC;
  const score = createEchoScore();
  score.add(0, [first], ECHO_VELOCITY.first, secondAt);
  score.add(0, [bass], ECHO_VELOCITY.left, chordAt);
  score.add(secondAt, [second], ECHO_VELOCITY.second, chordAt);
  const lowest = goal - 12;
  const inner = above([...move.home, ...move.home.map(step => step + 12)]).filter(midi => midi > lowest && midi < goal);
  addProgressionArrival(score, { voices: [...inner, goal], bass }, chordPcs, { style, chordStep: style.chord, fullness });
  return { events: score.events.sort((a, b) => a.at - b.at) };
}

registerExerciseMode(["cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor"], { successEcho: buildCadenceSuccessEcho });
registerExerciseMode("modulation", { successEcho: buildModulationSuccessEcho });
registerExerciseMode(["modes-scale", "modes-char", "modes-cadence"], { successEcho: buildModeSuccessEcho });
