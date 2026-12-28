/** Lauscher • Melodielücken mit festem Rhythmus und taktgebundenen Versetzungszeichen. */
"use strict";

function melodyEntryTitle() {
  return tr("Melodielücken", "Melody gaps");
}

function melodyEntryPrompt() {
  return tr("Höre die Melodie und ergänze die Lücken.", "Listen and fill in the gaps.");
}

function melodyEntryHint() {
  return tr("Höre die ganze Melodie. Wähle eine Lücke und tippe die Tonhöhe ins System. Der Rhythmus bleibt vorgegeben.",
    "Listen to the whole melody. Select a gap and tap its pitch on the staff. The rhythm is given.");
}

function melodyEntryKeyHint() {
  return tr("In harmonisch Moll ist die siebte Stufe erhöht.", "Harmonic minor has a raised seventh.");
}

function isMelodyEntryMinorLevel(level) {
  return Number(level) === 5;
}

function melodyEntryLevelLabel(level) {
  switch (level) {
    case 1: return tr("Dur · 2 Takte · 1 Lücke", "Major · 2 bars · 1 gap");
    case 2: return tr("Dur · 2 Takte · 2 Lücken", "Major · 2 bars · 2 gaps");
    case 3: return tr("Dur · 4 Takte · 3 Lücken", "Major · 4 bars · 3 gaps");
    case 4: return tr("Dur · 4 Takte im 6/8-Takt", "Major · 4 bars in 6/8");
    case 5: return tr("Harmonisch Moll · 4 Takte", "Harmonic minor · 4 bars");
  }
}

function populateMelodyEntry(ex) {
  const { level } = ex;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const templates = MELODY_PHRASE_TEMPLATES.filter(t => t.longPhrase && !t.steady
    && t.totalBeats / t.beatsPerBar === (level < 3 ? 2 : 4)
    && (level === 5 || (t.meter === "6/8") === (level === 4)));
  const template = pick(templates);
  const pool = getSolfegeScaleSteps(level === 5 ? "minor" : "major", level === 5 ? "harmonic-minor" : "major");
  const degrees = generateLongMelodySteps(pool, template.steps.length, false).map(e => MELODY_DEGREE_INDEX[e.step.key]);
  const gaps = new Set();
  if (level === 5) {
    // Der erste Leitton verlangt ein eigenes Zeichen, auch bei späterer Wiederholung.
    if (!degrees.includes(6)) degrees.splice(-3, 3, 4, 6, 7);
    gaps.add(degrees.indexOf(6));
  }
  const candidates = degrees.map((_, i) => i).slice(1, -1);
  while (gaps.size < Math.min(level, 3)) {
    gaps.add(pick(candidates.filter(i => !gaps.has(i))));
  }
  setMelodyEntryPhrase(ex, template, degrees, [...gaps].sort((a, b) => a - b));
}

function setMelodyEntryPhrase(ex, template, degrees, gaps) {
  const sig = ex.keySignatureId;
  const minor = isMelodyEntryMinorLevel(ex.level);
  const tonic = notationKeyTonic(sig, minor);
  const scale = getSolfegeScaleSteps(minor ? "minor" : "major", minor ? "harmonic-minor" : "major");
  ex.tonality = minor ? "minor" : "major";
  ex.rootMidi = tonic.midi;
  ex.melodyClef = "treble";
  ex.meterKey = template.meter;
  ex.beatsPerBar = template.beatsPerBar;
  ex.totalMelodyBeats = template.totalBeats;
  // Die Zeitachse enthält keine Zieltonhöhen. Ein Viertel hat zwölf Einheiten.
  const ticks = template.meter === "6/8" ? 18 : 12;
  ex.ticksPerBeat = ticks;
  ex.melodySlots = template.steps.map(({ offset, beats, rhythm }, i) => ({
    bar: Math.floor((offset + 0.001) / template.beatsPerBar),
    start: Math.round(offset * ticks), duration: Math.round(beats * ticks), tied: false,
    rhythmKey: rhythm, gap: gaps.indexOf(i)
  }));
  const pitches = degrees.map(d => spellMelodyPitch(tonic.midi + scale[d].semitones, d,
    { keySig: sig, tonicLetter: tonic.letter }));
  const tones = resolveMelodyEntryNotes(sig, ex.melodySlots, pitches);
  ex.targetItem = { clefId: "treble", keySignatureId: sig, tones, key: template.id };
  ex.entrySlots = gaps.map(index => ({ index, step: null, sign: 0 }));
  ex.entryIndex = 0;
  resetNotationEntry(ex);
}

// Ohne Entwurf: objektiv nötige Zeichen der Musterlösung. Mit Entwurf: ausschließlich
// sichtbare Noten durchlaufen. Eine Vorgabe korrigiert ggf. das Zeichen einer früheren
// Eingabe und wird dadurch selbst zum neuen Bezug für weitere Lücken im selben Takt.
function resolveMelodyEntryNotes(sig, timeline, pitches, draft = null) {
  const alterations = new Map();
  return timeline.map(({ bar, gap }, i) => {
    if (!i || timeline[i - 1].bar !== bar) alterations.clear();
    const slot = draft && gap >= 0 ? draft[gap] : null;
    const step = slot ? slot.step : pitches[i].staffStep;
    if (step == null) return null;
    const prior = alterations.get(step) ?? getNotationNoteFromStaffStep("treble", step, 0, sig).keySigAccidental;
    const acc = slot ? (slot.sign === "nat" ? 0 : slot.sign === "double-sharp" ? 2 : slot.sign || prior)
      : pitches[i].accidental;
    const shown = slot ? slot.sign : acc === prior ? 0 : acc === 2 ? "double-sharp" : acc || "nat";
    alterations.set(step, acc);
    return getNotationNoteFromStaffStep("treble", step, acc, sig, shown);
  });
}

function updateMelodyEntryQueue(ex) {
  const { targetItem: t, melodySlots, entrySlots, keySignatureId: sig } = ex;
  ex.keyName = notationKeyLabel(sig, ex.tonality === "minor");
  ex.notationQueue = ex.entryResult ? t.tones : resolveMelodyEntryNotes(sig, melodySlots, t.tones, entrySlots);
  entrySlots.forEach(slot => { slot.note = ex.notationQueue[slot.index]; });
  const active = entrySlots[ex.entryIndex];
  ex.entryStep = active.step;
  ex.entrySign = active.sign;
  ex.entryNote = active.note;
}

function evaluateMelodyEntry(ex) {
  const { tones } = ex.targetItem;
  let result = "correct";
  for (const [i, slot] of ex.entrySlots.entries()) {
    const goal = tones[slot.index];
    const start = tones[slot.index - 1];
    const note = slot.note;
    let error = evaluateNotationEntry([start, goal], note);
    if (!note) error = "gap";
    else if (note.midi === goal.midi && note.staffStep !== goal.staffStep) error = "enharmonic";
    if (error === "redundant") result = error;
    else if (error !== "correct") {
      ex.entryIndex = i;
      updateMelodyEntryQueue(ex);
      return error;
    }
  }
  return result;
}

function melodyGapLabel(i) {
  return tf("Lücke {n}", "Gap {n}", { n: i + 1 });
}

function melodyEntryFeedback(ex) {
  const { index, note } = ex.entrySlots[ex.entryIndex];
  const goal = ex.targetItem.tones[index];
  const prefix = melodyGapLabel(ex.entryIndex) + " · ";
  switch (ex.entryError) {
    case "gap": return prefix + tr("Note fehlt", "Note missing");
    case "direction": {
      const prior = ex.targetItem.tones[index - 1];
      if (goal.staffStep === prior.staffStep) return prefix + tr("Ton wiederholen", "Repeat the note");
      return prefix + (goal.staffStep > prior.staffStep ? tr("Aufwärts", "Ascending") : tr("Abwärts", "Descending"));
    }
    case "distance": return prefix + (note.staffStep < goal.staffStep
      ? tr("Zu tief", "Too low") : tr("Zu hoch", "Too high"));
    case "enharmonic": return prefix + tr("Anderer Stammton", "Different note letter");
    case "accidental": return prefix + tr("Vorzeichen prüfen", "Check accidental");
    default: return prefix + (note?.displayName || tr("Note setzen", "Place a note"));
  }
}

function melodyEntryDescription(ex) {
  const parts = [ex.keyName, getLocalizedNotationClefName("treble"), ex.meterKey];
  ex.melodySlots.forEach(({ bar, rhythmKey, gap }, i) => {
    if (i === 0 || ex.melodySlots[i - 1].bar !== bar) parts.push(tf("Takt {n}", "Bar {n}", { n: bar + 1 }));
    const note = ex.notationQueue[i];
    const kind = gap < 0 ? tr("Vorgabe", "Fixed") : melodyGapLabel(gap)
      + (!ex.entryResult && gap === ex.entryIndex ? " " + tr("aktiv", "active") : "");
    const sign = note && notationEntrySigns(ex).find(([s]) => s === note.shownAccidental)?.[2];
    parts.push([kind, getLocalizedMelodyRhythmValue(rhythmKey).label, note?.displayName, sign].filter(Boolean).join(" "));
  });
  return parts.join(" · ");
}

function melodyEntryView(ex, slot, i) {
  const note = ex.notationQueue[i];
  const active = !ex.entryResult && slot.gap === ex.entryIndex;
  return { note, midi: note?.midi, rhythmKey: slot.rhythmKey, active,
    tone: active && ex.entryError ? "wrong" : active ? "cursor" : slot.gap < 0 ? "fixed" : "gap",
    label: slot.gap < 0 ? "" : String(slot.gap + 1) };
}

function renderMelodyEntryStage(ex) {
  document.getElementById("stageSubtext").textContent = ex.keyName + " · " + ex.meterKey;
  document.getElementById("stageMainText").textContent = ex.entryResult
    ? ex.entrySlots.map(s => s.note.displayName).join(" – ") : melodyEntryFeedback(ex);
  const slot = ex.melodySlots[ex.entrySlots[ex.entryIndex].index];
  document.getElementById("stageFunctionText").textContent = ex.entryResult ? ""
    : tf("Takt {n}", "Bar {n}", { n: slot.bar + 1 }) + " · " + getLocalizedMelodyRhythmValue(slot.rhythmKey).label;
  renderStageStreakUI();
}

const MELODY_ENTRY_BEAT_MS = 640;

function melodyEntryDurationMs(ex) {
  return Math.round(ex.totalMelodyBeats * MELODY_ENTRY_BEAT_MS) + 200;
}

function playMelodyEntry({ ex, currentId = audioEngine.playbackId }) {
  const target = ex.targetItem;
  const valid = () => state.currentExercise === ex && ex.targetItem === target && audioEngine.playbackId === currentId;
  const base = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const tickMs = MELODY_ENTRY_BEAT_MS / ex.ticksPerBeat;
  state.isPlaying = true;
  updatePlayButtonUI(true);
  ex.melodySlots.forEach(({ start, duration, bar }, i) => {
    const delay = start * tickMs;
    audioEngine.registerTimer(() => {
      if (!valid()) return;
      audioEngine.playStep([target.tones[i].noteName], duration * tickMs / 1000 * 0.94, null, "melody-note", {
        atTime: base + delay / 1000, legato: "melody",
        phrase: sequencePhrasing("melody", i, ex.melodySlots.length, start / ex.ticksPerBeat),
        velocity: !i || ex.melodySlots[i - 1].bar !== bar ? 0.96 : 0.82
      });
    }, Math.max(0, delay - 70));
  });
  audioEngine.registerTimer(() => {
    if (!valid()) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (ex.isTutorialDemo) onExerciseTutorialPlaybackEnded(ex);
  }, melodyEntryDurationMs(ex));
  if (ex.entryResult) scheduleNotationBuildAdvance(ex, true);
}

registerExerciseMode("notation-melody-entry", {
  generate: ({ mode }) => generateNotationExercise(mode),
  play: playMelodyEntry,
  syncHeader: syncNotationExerciseHeader,
  evaluate: () => {},
  usesMinorKeySignature: isMelodyEntryMinorLevel,
  levelLabel: melodyEntryLevelLabel,
  refreshLabels(ex) {
    ex.targetItem.tones = resolveMelodyEntryNotes(ex.keySignatureId, ex.melodySlots, ex.targetItem.tones);
    updateMelodyEntryQueue(ex);
  },
  streakScope: (mode, settings) => getNotationProgressNodeKey(mode, getExerciseModeCurrentLevel(mode, settings), settings.notationKeyMode),
  tutorialGroup: "notation-melody-entry",
  tutorialMeta: () => ({ title: melodyEntryTitle(), intro: melodyEntryHint(), listen: melodyEntryPrompt(), answerPrompt: melodyEntryHint }),
  tutorialRecipe: {
    groupId: "notation-melody-entry", title: melodyEntryTitle,
    get lens() {
      return {
        ...((typeof TUTORIAL_RECIPES !== "undefined" && TUTORIAL_RECIPES.melody?.lens) || {}),
        ideaTitle: melodyEntryTitle, ideaText: melodyEntryHint, ideaMascotNote: melodyEntryPrompt,
        ideaSvg: () => buildMelodyStaffSVG(melodyEntryDemo()),
        trickTitle: melodyEntryTitle,
        tricks: () => [tr("Links und rechts wechseln die Lücke. Hoch und runter ändern die Tonhöhe.",
          "Left and right switch gaps. Up and down change the pitch."),
          tr("Ein Vorzeichen gilt für dieselbe Note in derselben Oktave bis zum Taktstrich.",
            "An accidental applies to the same note in the same octave until the bar line.")],
        startCta: () => tr("Gemeinsam üben", "Practice together")
      };
    },
    buildCuratedExample: melodyEntryDemo,
    guided: {
      mode: "entry", listenTitle: melodyEntryTitle, listenText: melodyEntryHint,
      actTitle: melodyEntryPrompt,
      actText: () => tr("Setze den fehlenden Ton mit den Pfeilen oder tippe ins System. Dann drücke „Prüfen“.",
        "Use the arrows or tap the staff to place the missing note. Then press “Check”."),
      doneTitle: () => tr("Richtig!", "Correct!"), doneText: ex => ex.targetItem.tones.map(n => n.displayName).join(" – "),
      playConfirmation: ex => playMelodyEntry({ ex })
    },
    scaffold: { anchorText: melodyEntryTitle, tipText: melodyEntryHint, ahaText: () => tr("Richtig!", "Correct!") }
  }
});

function melodyEntryDemo(base = {}) {
  const demo = { ...base, type: "notation-melody-entry", isNotationEntry: true, isMelodyEntry: true,
    level: 1, isTutorialDemo: true, keySignatureId: "none", notationKeyMode: "none" };
  setMelodyEntryPhrase(demo, makeLongMelodyTemplate("3/4", ["qqq", "qh"]), [0, 1, 2, 1, 0], [1]);
  return demo;
}
