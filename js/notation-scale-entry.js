/** Lauscher • Tonleitern bilden: Die acht Noten stehen im System, gesucht sind ihre Versetzungszeichen. */
"use strict";

// Grundton in Violin- und Bassschlüssel so tief, dass die ganze Oktave mit höchstens einer Hilfslinie auskommt.
const SCALE_ENTRY_LOWEST_STEP = -3;
const SCALE_ENTRY_NOTE_X = 80;
const SCALE_ENTRY_NOTE_SPACING = 34;
const SCALE_ENTRY_NOTE_MS = 340;
// So lange bleibt die fertige Leiter mit ihren Halbtonschritten ohne Ton stehen.
const SCALE_ENTRY_REVEAL_MS = 2200;

// "melodic-down" ist die fallende Form: dieselben Töne wie natürlich Moll, von oben gelesen.
// maxSigns: so viele der sieben Töne tragen höchstens ein Zeichen.
const SCALE_ENTRY_LEVELS = Object.freeze({
  1: { scales: ["major"], maxSigns: 3, clef: "treble" },
  2: { scales: ["natural"], maxSigns: 3, clef: "treble" },
  3: { scales: ["major", "natural"], maxSigns: 6, clef: "treble" },
  4: { scales: ["harmonic", "melodic", "melodic-down"], maxSigns: 5, clef: "treble" },
  5: { scales: ["dorian", "phrygian", "lydian", "mixolydian"], maxSigns: 4, clef: "treble" },
  6: { scales: ["major", "natural", "harmonic", "melodic", "melodic-down", "dorian", "phrygian", "lydian", "mixolydian"], maxSigns: 4, clef: "bass" }
});

function scaleEntryTitle() {
  return tr("Tonleitern bilden", "Writing scales");
}

function scaleEntryHint() {
  return tr("Die Noten stehen schon da. Setze die Kreuze und Bes, die der Tonleiter noch fehlen.",
    "The notes are already there. Add the sharps and flats the scale still needs.");
}

function scaleEntryLevelLabel(level) {
  switch (Number(level)) {
    case 1: return notationScaleLabel("major") + " · 1–3 ♯/♭";
    case 2: return notationScaleLabel("natural") + " · 1–3 ♯/♭";
    case 3: return notationScaleLabel("major") + " / " + notationScaleLabel("natural") + " · 1–6 ♯/♭";
    case 4: return notationScaleLabel("harmonic") + " / " + notationScaleLabel("melodic");
    case 5: return tr("Kirchentonarten", "Church modes");
    case 6: return getLocalizedNotationClefName("bass");
  }
  return "";
}

function scaleEntryLevelSub(level) {
  if (level <= 2) return tr("Die Halbtonschritte sind eingezeichnet", "The semitones are marked");
  if (level === 3) return tr("Ohne eingezeichnete Halbtonschritte", "Without the semitones marked");
  if (level === 4) return tr("Aufwärts", "Ascending") + " · " + tr("Abwärts", "Descending");
  if (level === 5) return SCALE_ENTRY_LEVELS[5].scales.map(notationScaleLabel).join(" · ");
  return tr("Alle Tonleitern gemischt", "All scales mixed");
}

// Diese Leitern heißen nach ihrer Tonart, die übrigen nach dem Grundton („D Dorisch“).
const SCALE_ENTRY_KEY_SCALES = Object.freeze(["major", "natural", "harmonic", "melodic", "melodic-down"]);

function parseScaleEntryKey(key) {
  const [scale, root] = String(key).split(":");
  const descending = scale === "melodic-down";
  return { scale, descending, form: descending ? "melodic" : scale,
    steps: NOTATION_SCALE_STEPS[descending ? "natural" : scale],
    letter: root[0], accidental: root[1] === "#" ? 1 : root[1] === "b" ? -1 : 0 };
}

// Jeder Stammton kommt genau einmal vor. Das Zeichen ergibt sich aus dem Abstand zum Grundton.
function scaleEntryAccidentals(key) {
  const { steps, letter, accidental } = parseScaleEntryKey(key);
  const rootIdx = NOTATION_LETTERS.indexOf(letter);
  return steps.map((offset, i) => {
    const natural = NOTATION_LETTER_PC[NOTATION_LETTERS[(rootIdx + i) % 7]] + 12 * Math.floor((rootIdx + i) / 7);
    return NOTATION_LETTER_PC[letter] + accidental + offset - natural;
  });
}

function scaleEntrySignature(key) {
  const [scale, code] = key.split(":");
  return Object.keys(NOTATION_KEY_SIGNATURES).find(id => notationKeyTonic(id, scale !== "major").code === code);
}

// Alle Leitern der Stufe ohne Doppelzeichen, in denen mindestens ein Ton nach dem Grundton ein Zeichen braucht.
// as-Moll fehlt: Eine Vorzeichnung mit sieben ♭ gibt es in der App nicht.
function scaleEntryPool(level) {
  const { scales, maxSigns } = SCALE_ENTRY_LEVELS[level] || SCALE_ENTRY_LEVELS[1];
  const roots = NOTATION_LETTERS.flatMap(letter => [letter, letter + "#", letter + "b"]);
  return scales.flatMap(scale => roots.map(root => scale + ":" + root)).filter(key => {
    if (SCALE_ENTRY_KEY_SCALES.includes(key.split(":")[0]) && !scaleEntrySignature(key)) return false;
    const signs = scaleEntryAccidentals(key).slice(0, 7);
    return signs.every(a => Math.abs(a) <= 1) && signs.slice(1).some(Boolean) && signs.filter(Boolean).length <= maxSigns;
  });
}

// Sonst stünden auf Arabisch und Urdu „♭B“ und die Notenreihe rückwärts da.
function scaleEntryLtr(text) {
  return ["ur", "ar"].includes(getAppLanguage()) ? `\u2066${text}\u2069` : text;
}

function scaleEntryDisplayName(key) {
  const { scale, letter, accidental } = parseScaleEntryKey(key);
  const root = scaleEntryLtr(formatSpelledNotationNote(letter, accidental, 4, false));
  if (!SCALE_ENTRY_KEY_SCALES.includes(scale)) return formatScaleTitle(root, notationScaleLabel(scale));
  const name = notationKeyLabel(scaleEntrySignature(key), scale !== "major");
  switch (scale) {
    case "natural": return tf("{key} natürlich", "{key}, natural", { key: name });
    case "harmonic": return tf("{key} harmonisch", "{key}, harmonic", { key: name });
    case "melodic": return tf("{key} melodisch aufwärts", "{key}, melodic ascending", { key: name });
    case "melodic-down": return tf("{key} melodisch abwärts", "{key}, melodic descending", { key: name });
  }
  return name;
}

/** Stellen, zwischen denen ein Halbtonschritt liegt, als Tonnummern der steigenden Leiter: [[3, 4], [7, 8]] */
function scaleEntrySemitones(key) {
  const { steps } = parseScaleEntryKey(key);
  return steps.flatMap((offset, i) => i && offset - steps[i - 1] === 1 ? [[i, i + 1]] : []);
}

function scaleEntryRule(key) {
  const { scale } = parseScaleEntryKey(key);
  if (scale === "melodic") return tr("Moll mit ♮6 und ♮7", "Minor with ♮6 and ♮7");
  if (scale === "melodic-down") return tr("Abwärts wie natürlich Moll", "Descending like natural minor");
  if (scale === "harmonic") return getLocalizedModeDef("harm_minor").short;
  if (scale === "major" || scale === "natural") {
    return tf("Halbtonschritte: {steps}", "Semitones: {steps}",
      { steps: scaleEntrySemitones(key).map(pair => pair.join("–")).join(", ") });
  }
  return getLocalizedModeDef(scale).short;
}

// Stufe 1 und 2 zeigen den Aufbau von Anfang an, sonst erst nach einem Fehler oder mit der Lösung.
function isScaleEntryPatternShown(ex) {
  return ex.level <= 2 || Boolean(ex.entryResult) || Boolean(ex.hadWrongAttempt) || Boolean(ex.entryError);
}

function isScaleEntryRuleShown(ex) {
  return isScaleEntryPatternShown(ex) || ex.level === 4 || ex.level === 5;
}

function generateScaleEntryExercise(mode) {
  const level = Math.max(1, Math.min(getNotationMaxLevel(mode), parseInt(getExerciseModeCurrentLevel(mode), 10) || 1));
  const ex = {
    type: mode, level, isNotationEntry: true, isScaleBuilding: true,
    keySignatureId: "none", notationKeyMode: "none", keySignaturePhraseProgress: 0,
    choices: [], bars: [], notationQueue: [], rootMidi: 60,
    notationSolvedCount: 0, notationSkippedCount: 0, targetItem: null
  };
  populateScaleEntry(ex);
  state.currentExercise = ex;
}

function populateScaleEntry(ex) {
  const last = ex.reviewKey ?? null;
  const fresh = scaleEntryPool(ex.level).filter(key => key !== last);
  setScaleEntryTarget(ex, pickTargetKeyWithSessionReview(ex.type, fresh, last), SCALE_ENTRY_LEVELS[ex.level].clef);
}

function setScaleEntryTarget(ex, key, clefId) {
  const { letter, descending } = parseScaleEntryKey(key);
  let rootStep = SCALE_ENTRY_LOWEST_STEP;
  while (getNotationNoteFromStaffStep(clefId, rootStep).letter !== letter) rootStep++;
  const tones = scaleEntryAccidentals(key).map((acc, i) => getNotationNoteFromStaffStep(clefId, rootStep + i, acc));
  if (descending) tones.reverse();
  ex.targetItem = { key, clefId, keySignatureId: "none", tones, playNotes: tones.map(n => n.noteName) };
  // Grundton und Oktave sind vorgegeben, dazwischen fehlt noch jedes Zeichen.
  ex.entrySlots = tones.slice(1, -1).map((note, i) => ({ index: i + 1, step: note.staffStep, sign: 0 }));
  ex.entryIndex = 0;
  // Das Aufgabenobjekt bleibt über alle Leitern dasselbe, im Übe-Mix zählt trotzdem jede einzeln.
  ex.practiceMixCounted = false;
  resetNotationEntry(ex);
}

function updateScaleEntryQueue(ex) {
  const { targetItem: t, entrySlots } = ex;
  t.displayName = scaleEntryDisplayName(t.key);
  entrySlots.forEach(slot => {
    const { accidental } = t.tones[slot.index];
    slot.note = getNotationNoteFromStaffStep(t.clefId, slot.step, ex.entryResult ? accidental : slot.sign);
  });
  const active = entrySlots[ex.entryIndex];
  ex.entryStep = active.step;
  ex.entrySign = active.sign;
  ex.entryNote = active.note;
  ex.notationQueue = t.tones.map((note, i) => {
    const slot = entrySlots[i - 1];
    if (!slot || ex.entryResult) return note;
    return { ...slot.note, entryDraft: true, entryActive: slot === active };
  });
}

// Erster falscher Ton von links. Alle davor stimmen, deshalb passt der Hinweis zum Abstand immer.
function evaluateScaleEntry(ex) {
  const wrong = ex.entrySlots.findIndex(slot => slot.sign !== ex.targetItem.tones[slot.index].accidental);
  if (wrong < 0) return "correct";
  ex.entryIndex = wrong;
  updateScaleEntryQueue(ex);
  return "step";
}

/** Nummer des Tons in der steigenden Leiter (1 bis 8), auch wenn sie abwärts notiert ist */
function scaleEntryDegree(ex, index) {
  return parseScaleEntryKey(ex.targetItem.key).descending ? 8 - index : index + 1;
}

function scaleEntryNoteLabel(ex, slot) {
  return tf("Ton {n}", "Note {n}", { n: scaleEntryDegree(ex, slot.index) }) + " · " + scaleEntryLtr(slot.note.shortName);
}

function scaleEntryFeedback(ex) {
  const slot = ex.entrySlots[ex.entryIndex];
  if (ex.entryError !== "step") return scaleEntryNoteLabel(ex, slot);
  const { tones } = ex.targetItem;
  const before = tones[slot.index - 1];
  const note = scaleEntryLtr(before.shortName);
  switch (Math.abs(tones[slot.index].midi - before.midi)) {
    case 1: return tf("Nach {note} folgt ein Halbton.", "A semitone comes after {note}.", { note });
    case 2: return tf("Nach {note} folgt ein Ganzton.", "A whole tone comes after {note}.", { note });
    default: return tf("Nach {note} folgen drei Halbtöne.", "Three semitones come after {note}.", { note });
  }
}

function scaleEntryDescription(ex) {
  const { key, displayName } = ex.targetItem;
  const notes = ex.notationQueue.map((note, i) => scaleEntryDegree(ex, i) + " " + note.shortName
    + (note.entryActive ? " " + tr("aktiv", "active") : ""));
  return [ex.keyName, displayName, isScaleEntryRuleShown(ex) ? scaleEntryRule(key) : "", ...notes].filter(Boolean).join(" · ");
}

function scaleEntryNoteX(index) {
  return SCALE_ENTRY_NOTE_X + index * SCALE_ENTRY_NOTE_SPACING;
}

function buildScaleEntryStaffSVG(ex, options = {}) {
  const { key, clefId } = ex.targetItem;
  const count = ex.notationQueue.length;
  const activeIndex = ex.entryResult || options.className ? -1 : ex.entrySlots[ex.entryIndex].index;
  const cursor = activeIndex < 0 ? "" : `<rect class="scale-entry-cursor${ex.entryError ? " is-wrong" : ""}" x="${scaleEntryNoteX(activeIndex) - 22}" y="33" width="33" height="129" rx="7"/>`;
  const numbers = ex.notationQueue.map((_, i) =>
    `<text class="scale-entry-number${i === activeIndex ? " is-active" : ""}" x="${scaleEntryNoteX(i)}" y="157" text-anchor="middle">${scaleEntryDegree(ex, i)}</text>`
  ).join("");
  const { descending } = parseScaleEntryKey(key);
  const marks = !isScaleEntryPatternShown(ex) ? "" : scaleEntrySemitones(key).map(([low]) => {
    const left = scaleEntryNoteX(descending ? 7 - low : low - 1);
    return `<path class="scale-entry-semitone" d="M${left + 3} 163l${SCALE_ENTRY_NOTE_SPACING / 2 - 3} 8 ${SCALE_ENTRY_NOTE_SPACING / 2 - 3}-8"/>`;
  }).join("");
  const notes = ex.entryError ? ex.notationQueue.map(n => ({ ...n, entryWrong: Boolean(n.entryActive) })) : ex.notationQueue;
  return buildNotationStaffSVG(notes, {
    clefId, keySignatureId: "none", level: 1, highlightAll: true,
    width: scaleEntryNoteX(count - 1) + 22, xPositions: ex.notationQueue.map((_, i) => scaleEntryNoteX(i)),
    fixedStaff: { top: 32, height: 142 }, underlayHtml: cursor + numbers + marks,
    ariaLabel: scaleEntryDescription(ex), ...options
  });
}

function renderScaleEntryStage(ex) {
  const { key, tones, displayName } = ex.targetItem;
  const solved = Boolean(ex.entryResult);
  document.getElementById("stageSubtext").textContent = solved ? displayName : tr("Schreibe diese Tonleiter", "Write this scale");
  document.getElementById("stageMainText").textContent = solved ? scaleEntryLtr(tones.map(n => n.shortName).join(" – ")) : displayName;
  document.getElementById("stageFunctionText").textContent = isScaleEntryRuleShown(ex) ? scaleEntryRule(key)
    : tr("Wo liegen die Halbtonschritte?", "Where are the semitones?");
  renderStageStreakUI();
}

function selectScaleEntryNoteAt(ex, x) {
  const index = Math.round((x - SCALE_ENTRY_NOTE_X) / SCALE_ENTRY_NOTE_SPACING);
  selectNotationEntrySlot(ex, Math.max(0, Math.min(ex.entrySlots.length - 1, index - 1)));
}

function stepScaleEntryNote(ex, dir) {
  const count = ex.entrySlots.length;
  selectNotationEntrySlot(ex, (ex.entryIndex + dir + count) % count);
}

function setScaleEntrySign(ex, sign) {
  changeNotationEntry(ex, ex.entryStep, sign);
}

function createScaleEntryKeyHandler(ex) {
  return createEntryKeyHandler({
    step: dir => stepScaleEntryNote(ex, dir),
    nudge: dir => setScaleEntrySign(ex, Math.max(-1, Math.min(1, ex.entrySign + dir))),
    remove: () => setScaleEntrySign(ex, 0),
    undo: () => setScaleEntrySign(ex, 0)
  });
}

function scaleEntryDurationMs(ex) {
  return ex.notationQueue.length * SCALE_ENTRY_NOTE_MS + 300;
}

// Vor der Lösung erklingt, was gerade geschrieben steht. So lässt sich die eigene Leiter vor dem Prüfen anhören.
function playScaleEntry({ ex, currentId = audioEngine.playbackId }) {
  const target = ex.targetItem;
  const notes = ex.notationQueue.map(n => n.noteName);
  const valid = () => state.currentExercise === ex && ex.targetItem === target && audioEngine.playbackId === currentId;
  const base = getAudioClockSec() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  state.isPlaying = true;
  updatePlayButtonUI(true);
  notes.forEach((note, i) => {
    const last = i === notes.length - 1;
    const delay = i * SCALE_ENTRY_NOTE_MS;
    audioEngine.registerTimer(() => {
      if (!valid()) return;
      audioEngine.playStep([note], SCALE_ENTRY_NOTE_MS / 1000 * (last ? 1.6 : 0.96), null, "melody-note", {
        atTime: base + delay / 1000, legato: "melody", phrase: sequencePhrasing("melody", i, notes.length, i),
        velocity: i === 0 || last ? 0.94 : 0.84
      });
    }, Math.max(0, delay - 70));
  });
  audioEngine.registerTimer(() => {
    if (!valid()) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (ex.isTutorialDemo) onExerciseTutorialPlaybackEnded(ex);
  }, scaleEntryDurationMs(ex));
  if (ex.entryResult) scheduleNotationBuildAdvance(ex, true);
}

// G-Dur mit der Lücke bei Fis: Nur ein Ton fehlt, und ohne Kreuz ist er deutlich zu tief.
function scaleEntryDemo(base = {}) {
  const demo = { ...base, type: "notation-scale-build", isNotationEntry: true, isScaleBuilding: true,
    level: 1, isTutorialDemo: true, keySignatureId: "none", notationKeyMode: "none" };
  setScaleEntryTarget(demo, "major:G", "treble");
  demo.entryIndex = 5;
  updateScaleEntryQueue(demo);
  return demo;
}

function buildScaleEntryLensSvg(key, solved = true) {
  // Ohne das Kreuz läge der Halbton woanders, dort bleiben die Klammern der Lösung weg (wie ab Stufe 3).
  const ex = { level: solved ? 1 : 3, type: "notation-scale-build", isNotationEntry: true, isScaleBuilding: true };
  setScaleEntryTarget(ex, key, "treble");
  if (solved) ex.entryResult = "correct";
  updateNotationEntryQueue(ex);
  if (!solved) ex.notationQueue = ex.notationQueue.map(n => ({ ...n, entryDraft: false, entryActive: false }));
  return buildScaleEntryStaffSVG(ex, { className: "ex-lens-svg" });
}

function playScaleEntryLens(sharp) {
  const notes = ["G4", "A4", "B4", "C5", "D5", "E5", sharp ? "F#5" : "F5", "G5"];
  notes.forEach((note, i) => scheduleTutorialTimer(() => audioEngine.playStep([note], 0.34, null, "interval"), i * 320));
}

registerExerciseMode("notation-scale-build", {
  generate: ({ mode }) => generateScaleEntryExercise(mode),
  play: playScaleEntry,
  syncHeader: ctx => syncNotationExerciseHeader(ctx),
  evaluate: () => {},
  levelLabel: scaleEntryLevelLabel,
  refreshLabels: refreshNotationQueueLocalization,
  focusScope: scope => {
    const spec = getExerciseModeSpec(scope);
    return { mode: scope, setting: spec.levelSettingKey, levels: spec.levels, pool: scaleEntryPool, label: scaleEntryDisplayName };
  },
  tutorialGroup: "notation-scale-build",
  tutorialMeta: () => ({ title: scaleEntryTitle(), intro: scaleEntryHint(), listen: scaleEntryHint(), answerPrompt: scaleEntryHint }),
  tutorialRecipe: {
    groupId: "notation-scale-build", title: scaleEntryTitle,
    lens: {
      ideaTitle: () => tr("Ganze und halbe Schritte", "Whole and half steps"),
      ideaText: () => tr("Eine Dur-Tonleiter geht in Ganztönen nach oben. Nur zwischen 3 und 4 und zwischen 7 und 8 liegt ein Halbton.",
        "A major scale climbs in whole tones. Only 3 to 4 and 7 to 8 are semitones."),
      ideaMascotNote: () => tf("{a} und {b} sowie {c} und {d} liegen von selbst einen Halbton auseinander.",
        "{a} and {b}, and {c} and {d}, are a semitone apart all by themselves.", {
          a: formatSpelledNotationNote("E", 0, 4, false), b: formatSpelledNotationNote("F", 0, 4, false),
          c: formatSpelledNotationNote("B", 0, 4, false), d: formatSpelledNotationNote("C", 0, 4, false) }),
      ideaSvg: () => buildScaleEntryLensSvg("major:C"),
      contrastTitle: () => tr("Mit und ohne Kreuz", "With and without the sharp"),
      contrastHint: () => tr("Beide Leitern beginnen gleich. Achte auf den vorletzten Ton.",
        "Both scales start the same. Listen to the second-to-last note."),
      contrastDoneHint: () => tr("Erst mit dem Kreuz führt der siebte Ton in einem Halbton nach Hause.",
        "Only with the sharp does the seventh note lead home by a semitone."),
      contrastSvg: id => buildScaleEntryLensSvg("major:G", id !== "plain"),
      contrastOptions: () => [
        { id: "plain", tone: "peach", title: tr("Ohne Kreuz", "Without the sharp"),
          sub: scaleEntryLtr(formatSpelledNotationNote("F", 0, 5, false) + " – " + formatSpelledNotationNote("G", 0, 5, false)),
          play: () => playScaleEntryLens(false) },
        { id: "sharp", tone: "sage", title: tr("Mit Kreuz", "With the sharp"),
          sub: scaleEntryLtr(formatSpelledNotationNote("F", 1, 5, false) + " – " + formatSpelledNotationNote("G", 0, 5, false)),
          play: () => playScaleEntryLens(true) }
      ],
      trickTitle: scaleEntryTitle,
      tricks: () => [
        tr("Geh von links nach rechts und prüfe jeden Abstand zur Note davor.", "Go from left to right and check each step from the note before."),
        tr("Hör dir deine Tonleiter an, bevor du sie prüfst.", "Listen to your scale before you check it.")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: scaleEntryDemo,
    guided: {
      mode: "entry",
      listenTitle: () => scaleEntryDisplayName("major:G"),
      listenText: () => tr("So klingt die Leiter ohne Vorzeichen. Der siebte Ton ist noch zu tief.",
        "This is the scale without accidentals. The seventh note is still too low."),
      actTitle: () => scaleEntryDisplayName("major:G"),
      actText: () => tr("Ton 7 ist schon gewählt. Setze das Kreuz und drücke „Prüfen“.", "Note 7 is already selected. Add the sharp and press “Check”."),
      doneTitle: () => tr("Richtig!", "Correct!"),
      doneText: ex => scaleEntryLtr(ex.targetItem.tones.map(n => n.shortName).join(" – ")),
      playConfirmation: ex => playScaleEntry({ ex })
    },
    scaffold: {
      anchorText: scaleEntryHint,
      tipText: ex => scaleEntryRule(ex.targetItem.key),
      ahaText: () => tr("Richtig!", "Correct!")
    }
  }
});
