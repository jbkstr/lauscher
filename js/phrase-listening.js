/** Hörübungen mit Phrasen – Melodievergleich, Merkmale und Modulation. */
"use strict";

const MELODY_LISTENING_MODES = ["phrase-errors", "phrase-features"];
function isPhraseListeningMode(mode) {
  return mode === "modulation" || MELODY_LISTENING_MODES.includes(mode);
}

function phraseText(key, n = 1) {
  switch (key) {
    case "compare": return tr("Vergleiche die erste und die zweite Fassung.", "Compare the first and second versions.");
    case "score": return tr("Welcher Ton weicht vom Notenbild ab?", "Which note differs from the score?");
    case "features": return tr("Achte auf Lautstärke, Spielweise, Tempo und Tongeschlecht.", "Listen for volume, articulation, tempo and tonality.");
    case "early": return tr("Am Anfang", "At the start");
    case "late": return tr("Am Ende", "At the end");
    case "pitch": return tr("Tonhöhe", "Pitch");
    case "rhythm": return tr("Rhythmus", "Rhythm");
    case "loud": return tr("Lauter", "Louder");
    case "soft": return tr("Leiser", "Softer");
    case "legato": return tr("Gebunden", "Legato");
    case "staccato": return tr("Abgesetzt", "Staccato");
    case "fast": return tr("Schneller", "Faster");
    case "slow": return tr("Langsamer", "Slower");
    case "same": return tr("Gleichbleibend", "Steady");
    case "where": return tr("Wo ändert sich die Tonhöhe?", "Where does the pitch change?");
    case "what": return tr("Was ändert sich?", "What changes?");
    case "bar": return tr("Welcher Takt ändert sich?", "Which bar changes?");
    case "note": return tr("Welcher Ton ändert sich?", "Which note changes?");
    case "number": return tf("Ton {n}", "Note {n}", { n });
    case "dynamics": return tr("Wie verändert sich die Lautstärke?", "How does the volume change?");
    case "articulation": return tr("Wie sind die Töne verbunden?", "How are the notes connected?");
    case "tempo": return tr("Wie verändert sich das Tempo?", "How does the tempo change?");
    case "mixed": return tr("Alle Merkmale gemischt", "Mixed features");
    case "tonality": return tr("Dur oder Moll?", "Major or minor?");
    case "major": return tr("Dur", "Major");
    case "minor": return tr("Moll", "Minor");
    default: return "";
  }
}

const PHRASE_QUESTIONS = {
  "phrase-errors": ["where", "what", "bar", "note", "score"],
  "phrase-features": ["dynamics", "articulation", "tempo", "tonality", "mixed"]
};
const PHRASE_ANSWERS = {
  where: ["early", "late"], what: ["pitch", "rhythm"],
  bar: ["bar1", "bar2", "bar3", "bar4"],
  note: ["note1", "note2", "note3", "note4"],
  score: ["score1", "score2", "score3", "score4"],
  dynamics: ["loud", "soft", "steadyVolume"],
  articulation: ["legato", "staccato"],
  tempo: ["fast", "slow", "steadyTempo"],
  tonality: ["major", "minor"]
};

function phrasePool(mode, level) {
  if (mode === "modulation") return MODULATION_RELATIONS.slice(0, level === 1 ? 2 : 3);
  const questions = PHRASE_QUESTIONS[mode];
  const id = questions[level - 1];
  return id === "mixed" ? questions.slice(0, -1).flatMap(q => PHRASE_ANSWERS[q]) : PHRASE_ANSWERS[id];
}

function phraseLevelLabel(mode, level) {
  if (mode === "modulation") return modulationLevelLabel(level);
  return phraseText(PHRASE_QUESTIONS[mode][level - 1]);
}

function phraseTopic(ex) {
  if (ex.type === "modulation") return notationKeyLabel(ex.signature, ex.minor);
  switch (ex.question) {
    case "score": return tr("Notensystem", "Musical staff");
    case "where":
    case "note": return phraseText("pitch");
    case "what": return phraseText("pitch") + " / " + phraseText("rhythm");
    case "bar": return "2/4";
    case "tonality": return tr("Tongeschlecht", "Tonality");
    case "tempo": return tr("Tempo", "Tempo");
    case "articulation": return tr("Artikulation", "Articulation");
    default: return tr("Dynamik", "Dynamics");
  }
}

function phrasePrompt(ex) {
  if (ex.type === "modulation") return tr("Wohin wechselt die Tonart?", "Which key does it move to?");
  return phraseText(ex.question);
}

function phraseHint(mode, level) {
  if (mode === "modulation") return tr("Vergleiche die Tonika am Anfang und am Schluss.", "Compare the opening and closing tonics.");
  if (mode === "phrase-features") return phraseText("features");
  return phraseText(level === 5 ? "score" : "compare");
}

function phraseChoice(key) {
  if (MODULATION_RELATIONS.includes(key)) return modulationChoice(key);
  const n = Number(key.slice(-1));
  const label = key.startsWith("bar") ? tf("Takt {n}", "Bar {n}", { n })
    : n ? phraseText("number", n) : phraseText(key.startsWith("steady") ? "same" : key);
  return { key, label, roman: label, short: "", displayName: label };
}

function renderPhraseLevels(container, mode) {
  container.innerHTML = '<div class="subpage-section"><div class="subpage-nodes-grid">' +
    getExerciseModeSpec(mode).levels.map(level =>
      '<button class="subpage-node-btn" data-launch-phrase="' + mode + '" data-phrase-level="' + level + '">' +
      '<span class="node-circle circle-sage">' + level + '</span><span class="node-row-body"><span class="node-title">' +
      escapeHtml(phraseLevelLabel(mode, level)) + '</span></span></button>').join("") + '</div></div>';
  container.querySelectorAll("[data-launch-phrase]").forEach(btn => btn.addEventListener("click", () => {
    applyModeAndLevelFromConfig({ mode, level: Number(btn.dataset.phraseLevel) });
    state.exerciseReturnView = "category";
    switchView("exercise");
  }));
}

// Stufen ab der Tonika. Jede lange Phrase enthält die Terz und schließt auf der Tonika.
const LISTENING_CONTOURS = [
  [0, 1, 2, 4, 3, 2, 1, 0], [0, 2, 4, 5, 4, 3, 2, 0],
  [0, 4, 2, 3, 4, 2, 1, 0], [0, 2, 1, 3, 2, 4, 1, 0],
  [0, 1, 3, 2, 5, 4, 2, 0], [0, 2, 3, 4, 5, 3, 1, 0]
];

function generatePhraseListening(mode) {
  const level = Number(getExerciseModeCurrentLevel(mode));
  const pool = mode === "modulation" ? limitAnswerPool(phrasePool(mode, level)) : phrasePool(mode, level);
  const last = getLastTargetKeyForType(mode);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const key = state.listenOnly?.active || state.exam?.active ? pick(pool)
    : pickTargetKeyWithSessionReview(mode, pool, last);
  if (mode === "modulation") return generateModulation(level, key, pool);
  const question = Object.keys(PHRASE_ANSWERS).find(q => PHRASE_ANSWERS[q].includes(key));
  const short = ["where", "note", "score"].includes(question);
  const contour = pick(LISTENING_CONTOURS);
  const degrees = short ? contour.slice(0, 4) : contour.slice();
  // Am Anfang ein klarer Lautstärkevergleich desselben Motivs, später ein fließender Verlauf.
  if (question === "dynamics" && level === 1) degrees.splice(4, 4, ...degrees.slice(0, 4));
  const pair = Math.floor(Math.random() * degrees.length / 2);
  return {
    type: mode, level, question, degrees, root: question === "score" ? 60 : pick([57, 59, 60, 62, 64, 65]),
    pair, withinPair: pick([0, 1]), direction: pick([-1, 1]), rhythmChange: question === "bar" && Math.random() < 0.5,
    reviewScope: mode, reviewKey: key, targetItem: phraseChoice(key),
    choices: PHRASE_ANSWERS[question].slice(), bars: [], isSolved: false
  };
}

// A und B sowie beide Seiten des Fehlervergleichs teilen dieselben Zufallsentscheidungen.
// Rhythmus: zwei Viertel → punktiertes Viertel und Achtel, ohne den nächsten Takt zu verschieben.
function phraseEvents(ex, key = ex.reviewKey) {
  const errors = ex.type === "phrase-errors";
  const scale = key === "minor" ? NOTATION_SCALE_STEPS.natural : NOTATION_SCALE_STEPS.major;
  const pair = ex.question === "bar" ? Number(key.slice(-1)) - 1 : key === "early" ? 0 : key === "late" ? 1 : ex.pair;
  const position = ["note", "score"].includes(ex.question) ? Number(key.slice(-1)) - 1 : pair * 2 + ex.withinPair;
  const rhythm = key === "rhythm" || ex.rhythmChange;
  const events = [];
  let time = 0;
  function append(changed) {
    ex.degrees.forEach((degree, i) => {
      const t = i / (ex.degrees.length - 1);
      const progress = ex.level === 1 ? Number(i >= 4) : t;
      let velocity = ex.question === "bar" && i % 2 === 0 ? 0.9 : 0.72;
      if (key === "loud") velocity = 0.2 + 0.8 * progress;
      if (key === "soft") velocity = 1 - 0.8 * progress;
      let beat = key === "fast" ? 650 - 400 * t : key === "slow" ? 250 + 400 * t : 450;
      if (changed && rhythm && Math.floor(i / 2) === pair) beat *= i % 2 ? 0.5 : 1.5;
      if (changed && !rhythm && i === position) {
        const adjacent = [ex.degrees[i - 1], ex.degrees[i + 1]];
        const alternatives = [ex.direction, -ex.direction, 2, -2, 3].map(step => degree + step);
        degree = alternatives.find(d => d >= 0 && d <= 7 && !adjacent.includes(d));
      }
      const duration = key === "staccato" ? 145 : beat * (key === "legato" ? 1.06 : 0.83);
      events.push({ time, beat, duration, velocity, midi: ex.root + scale[degree], i, changed });
      time += beat;
    });
  }
  if (errors && ex.question !== "score") {
    append(false);
    time += 900; // Zwei volle Schläge Pause zwischen A und B.
  }
  append(errors);
  return events;
}

function syncPhraseHeader(ex) {
  document.getElementById("moduleTitleText").textContent = getLocalizedMixModeLabel(ex.type);
  document.getElementById("targetBarBadge").textContent = tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level });
  document.getElementById("inputPromptText").textContent = phrasePrompt(ex);
}

function buildPhrasePanel(ex) {
  if (ex.question === "score") {
    const notes = ex.degrees.map(d => getNotationNoteFromStaffStep("treble", d - 2));
    return '<div class="notation-staff-panel" dir="ltr">' +
      buildNotationStaffSVG(notes, { level: 1, highlightAll: true, width: 280, noteSpacing: 51 }) + '</div>';
  }
  const pair = ex.type === "phrase-errors";
  const row = label => '<div class="phrase-line">' + label + (ex.chords || ex.degrees).map((_, i) =>
    '<span class="phrase-pulse">' + (ex.question === "bar" ? Math.floor(i / 2) + 1 : i + 1) + '</span>').join("") + '</div>';
  return '<div class="phrase-panel" dir="ltr">' + (pair ? row("A") + row("B") : row("")) + '</div>';
}

function playPhraseExample(ex, key = ex.reviewKey) {
  if (ex.type === "modulation") return playModulationExample(ex, key);
  const id = audioEngine.playbackId;
  const start = getAudioClockSec() + 0.06;
  const events = phraseEvents(ex, key);
  const pulses = document.querySelectorAll("#barsGrid .phrase-pulse");
  events.forEach((event, index) => {
    audioEngine.playStep([midiToNote(event.midi)], event.duration / 1000, null, "melody-note",
      { atTime: start + event.time / 1000, velocity: event.velocity, legato: key === "legato", staccato: key === "staccato" });
    if (pulses.length && ex.question !== "tempo") audioEngine.registerTimer(() => {
      if (id !== audioEngine.playbackId || state.currentExercise !== ex) return;
      pulses.forEach((pulse, j) => pulse.classList.toggle("active", j === index));
    }, event.time + 60);
  });
  const last = events[events.length - 1];
  const duration = last.time + last.beat + 180;
  audioEngine.registerTimer(() => pulses.forEach(p => p.classList.remove("active")), duration);
  return duration;
}

function playPhraseSequence({ ex, currentId, listenOnlyCycleToken }) {
  const duration = playPhraseExample(ex);
  audioEngine.registerTimer(() => {
    if (currentId !== audioEngine.playbackId || state.currentExercise !== ex) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (isExerciseTutorialRunning()) onExerciseTutorialPlaybackEnded(ex);
    else if (state.listenOnly?.active && state.listenOnly.token === listenOnlyCycleToken) handleListenOnlyPromptEnded(ex);
  }, duration);
}

registerExerciseMode(["phrase-errors", "phrase-features"], {
  generate: ({ mode }) => generatePhraseListening(mode),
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
  tutorialGroup: ex => ex.type,
  tutorialMeta: (ex, groupId) => {
    const id = groupId || ex?.type;
    return {
      title: getLocalizedMixModeLabel(id),
      intro: phraseHint(id, ex.level),
      listen: phrasePrompt(ex),
      answerPrompt: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl })
    };
  },
  refreshLabels(ex) {
    ex.targetItem = phraseChoice(ex.reviewKey);
  }
});
