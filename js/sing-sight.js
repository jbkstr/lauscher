// Vom Blatt singen – Notation und Zieltonfolge aus denselben diatonischen Stufen.
"use strict";

const SING_SIGHT_LEVELS = Object.freeze({
  1: { noteCount: 3, keys: ["C"], fallback: [0, 1, 2] },
  2: { noteCount: 5, keys: ["C"], fallback: [2, 1, 0, 1, 2] },
  3: { noteCount: 6, keys: ["C"], fallback: [0, 1, 2, 3, 2, 1] },
  4: { noteCount: 6, keys: ["G", "F"], fallback: [2, 1, 0, 2, 3, 2] },
  5: { noteCount: 6, keys: ["G", "F", "a", "d", "e"], fallback: [0, 3, 2, 1, 2, 1] }
});
const singSightHistory = { last: "" };

function getSingSightLevelLabel(level) {
  return [
    tr("C-Dur ab dem Grundton", "C major from the tonic"),
    tr("Wechselnde Starttöne", "Different starting notes"),
    tr("Aufwärts und abwärts", "Up and down"),
    tr("Terzen in G- und F-Dur", "Thirds in G and F major"),
    tr("Dur und Moll bis zur Quarte", "Major and minor up to fourths")
  ][level - 1];
}

function singSightHint() {
  return tr("Sing ab dem Startton im eigenen Tempo.", "Sing from the first note at your own pace.");
}

function singSightInstruction() {
  return tr("Sing alle Noten vom Blatt.", "Sing all the notes on the staff.");
}

function buildSingSightPhrase(level, key, degrees, voice) {
  const minor = key === key.toLowerCase();
  const sig = ({ C: "none", G: "G", F: "F", a: "none", d: "F", e: "G" })[key];
  const root = key.toUpperCase();
  const [lo, hi] = getSingMatchVoiceSpan(voice);
  const candidates = [];
  // In beiden Schlüsseln mögliche Lagen prüfen. Die ganze Quinte muss bequem sein.
  for (const clef of ["treble", "bass"]) {
    for (let step = -7; step <= 11; step++) {
      const tonic = getNotationNoteFromStaffStep(clef, step);
      if (tonic.letter !== root || tonic.midi < lo || tonic.midi + 7 > hi) continue;
      const notes = degrees.map(i => {
        const pos = step + i;
        const acc = getNotationNoteFromStaffStep(clef, pos, 0, sig).keySigAccidental;
        return getNotationNoteFromStaffStep(clef, pos, acc, sig, 0);
      });
      const cost = notes.reduce((sum, n) => sum + n.ledgerCount * 100 + Math.abs(n.staffStep - 4), 0);
      candidates.push({ tonic, notes, cost });
    }
  }
  const { tonic, notes } = candidates.sort((a, b) => a.cost - b.cost)[0];
  const info = { keyCode: root, keyName: notationKeyLabel(sig, minor) };
  const ex = makeSingPhrase("sing-sight", level, getSingSightLevelLabel(level), tonic.midi,
    minor ? "naturalMinor" : "major", info, notes.map(n => n.midi), notes.map(n => n.shortName));
  ex.singTask.promptKind = "start-note";
  ex.sightNotes = notes;
  ex.keySignatureId = sig;
  return ex;
}

function generateSingSightExercise() {
  const requested = Number(getExerciseModeCurrentLevel("sing-sight"));
  const level = SING_SIGHT_LEVELS[requested] ? requested : 1;
  const cfg = SING_SIGHT_LEVELS[level];
  const key = cfg.keys[Math.floor(Math.random() * cfg.keys.length)];
  const degrees = buildSingMelodyDegreeIndices({
    ...cfg, scaleMaxIdx: 4, maxAmbitusSemis: 7,
    startIndices: level === 1 ? [0] : [0, 2, 4],
    maxStepDegree: Math.max(1, level - 2), maxLeapCount: level >= 4 ? 2 : 0,
    requireLeap: level >= 4
  }, key === key.toLowerCase() ? "naturalMinor" : "major", singSightHistory);
  const ex = buildSingSightPhrase(level, key, degrees);
  state.currentKey = ex.keyCode;
  return ex;
}

function singSightStaff(ex) {
  const notes = ex.sightNotes;
  const ariaLabel = [getLocalizedNotationClefName(notes[0].clefId), ex.keyName, ...notes.map(n => n.scientificName)].join(", ");
  return buildNotationStaffSVG(notes, {
    className: "sing-sight-staff", keySignatureId: ex.keySignatureId, highlightAll: true,
    compact: true, width: 96 + 42 * notes.length, ariaLabel,
    xPositions: notes.map((_, i) => 92 + i * 42)
  });
}

function renderSingSight({ ex }) {
  const grid = document.getElementById("barsGrid");
  grid.className = "bars-grid sing-sight-grid";
  grid.innerHTML = singSightStaff(ex);
  const svg = grid.querySelector("svg");
  if (!svg?.viewBox) return;
  svg.dataset.phrase = svg.getAttribute("aria-label");
  const box = svg.viewBox.baseVal;
  box.height += 18;
  svg.querySelectorAll(".notation-note-group").forEach((group, i) => {
    group.id = "barCard_" + i;
    const label = document.createElementNS(svg.namespaceURI, "text");
    label.setAttribute("class", "sing-sight-result");
    label.setAttribute("x", 92 + i * 42);
    label.setAttribute("y", box.y + box.height - 4);
    group.appendChild(label);
  });
  if (_singMatch.ex === ex && _singMatch.phase === "result") updateSingSequenceCards(ex, _singMatch.result);
}

function singSightExample() {
  return { ...buildSingSightPhrase(1, "C", [0, 1, 2]), isTutorialDemo: true };
}

function playSingSightExample(ex, full = false) {
  prepareAudioNonBlocking();
  abortSingMatchRound();
  audioEngine.stopPlayback();
  const singTask = full ? { ...ex.singTask, promptKind: "echo" } : ex.singTask;
  playTutorialSingPromptOnly({ singTask });
}

const SING_SIGHT_TUTORIAL_RECIPE = {
  groupId: "sing-sight",
  title: () => getSingMatchModeTitle("sing-sight"),
  lens: {
    ...SING_MELODY_TUTORIAL_RECIPE.lens,
    ideaTitle: singSightInstruction, ideaText: singSightHint,
    ideaSvg: () => singSightStaff(singSightExample()),
    contrastTitle: () => tr("Vom Startton zur Melodie", "From the first note to the melody"),
    contrastHint: singSightHint,
    contrastSvg: () => singSightStaff(singSightExample()),
    contrastOptions: () => [
      { id: "prompt", tone: "lilac", title: tr("Startton", "Starting Note"), sub: "C",
        play: () => playSingSightExample(singSightExample()) },
      { id: "answer", tone: "sage", title: tr("Melodie anhören", "Hear melody"), sub: "C – D – E",
        play: () => playSingSightExample(singSightExample(), true) }
    ]
  },
  buildCuratedExample: singSightExample,
  guided: {
    ...SING_MELODY_TUTORIAL_RECIPE.guided,
    extraListenAction: { label: () => tr("Startton", "Starting Note"), onClick: ex => playSingSightExample(ex) },
    extraActAction: { label: () => tr("Startton", "Starting Note"), onClick: ex => playSingSightExample(ex) },
    listenTitle: () => tr("Hör den Startton", "Hear the first note"),
    listenText: singSightHint, actText: singSightInstruction
  },
  scaffold: { ...SING_MELODY_TUTORIAL_RECIPE.scaffold, anchorText: singSightHint }
};

registerExerciseMode("sing-sight", {
  generate: generateSingSightExercise, render: renderSingSight,
  play: () => {
    if (state.currentExercise?.isSolved) generateExercise();
    startSingMatchRound({ withPrompt: true });
  },
  syncHeader: syncSingMatchExerciseHeader,
  levelLabel: getSingSightLevelLabel,
  tutorialGroup: "sing-sight",
  tutorialMeta: () => ({
    title: getSingMatchModeTitle("sing-sight"),
    intro: singSightHint(),
    listen: singSightHint(),
    answerPrompt: singSightInstruction
  }),
  tutorialRecipe: SING_SIGHT_TUTORIAL_RECIPE
});
