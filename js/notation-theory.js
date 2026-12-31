/** Musiklehre im Notenbild – Einzelaufgaben mit Antwortkacheln, ohne Noten-Warteschlange. */
"use strict";

function notationTheoryTitle(mode) {
  if (mode === "notation-key-id") return tr("Tonart bestimmen", "Identify the key");
  if (mode === "notation-scales") return tr("Tonleiter erkennen", "Identify the scale");
  return tr("Taktart lesen", "Read the meter");
}

// Mit Stufe der konkrete Lösungsweg für die Bühne, ohne Stufe die allgemeine Beschreibung für Auswahl und Tutorial.
function notationTheoryHint(mode, level = null) {
  if (mode === "notation-key-id") return tr("Zähle die Vorzeichen und achte auf Dur oder Moll.", "Count the accidentals and check whether major or minor is asked for.");
  if (mode === "notation-scales") return tr("Wo liegen die Halbtonschritte?", "Where are the semitones?");
  if (level === 1) return tr("Zähle die Klammern. Jede ist so lang wie eine Viertelnote.", "Count the brackets. Each one lasts a quarter note.");
  if (level === 2) return tr("Jede Klammer fasst drei Achtel zusammen. Zähle alle Achtel.", "Each bracket groups three eighth notes. Count all the eighths.");
  if (level === 3) return tr("Oben: wie viele? Unten: welcher Notenwert? Achte auf die Länge der Klammern.", "Top: how many? Bottom: which note value? Watch the length of the brackets.");
  return tr("Die Klammern zeigen, wie viele Schläge der Takt hat und wie lang sie sind.", "The brackets show how many beats the bar has and how long they are.");
}

function notationTheoryPrompt(ex) {
  if (ex.type === "notation-key-id") return ex.minor
    ? tr("Welche Molltonart?", "Which minor key?")
    : tr("Welche Durtonart?", "Which major key?");
  return ex.type === "notation-scales" ? tr("Welche Tonleiter?", "Which scale?") : tr("Welche Taktart?", "Which meter?");
}

function notationTheoryLevelLabel(mode, level) {
  const major = tr("Dur", "Major");
  const minor = tr("Moll", "Minor");
  if (mode === "notation-key-id") {
    const kind = level === 5 ? major + " / " + minor : level <= 2 ? major : minor;
    return kind + (level === 1 || level === 3 ? " · 0–3 ♯/♭" : " · 0–6 ♯/♭");
  }
  if (mode === "notation-scales") {
    return [major + " / " + notationScaleLabel("natural"),
      notationScaleLabel("harmonic") + " / " + notationScaleLabel("melodic"),
      tr("Kirchentonarten und Chromatik", "Modes and chromatic scale")][level - 1];
  }
  return NOTATION_METER_LEVELS[level - 1].join(" · ");
}

// Ein Vorzeichenbild pro Schreibweise, auch bei enharmonisch gleichen Tonhöhen.
// Die Moll-Tonika liegt zwei Stammtöne unter der Dur-Tonika.
function notationKeyTonic(signature, minor) {
  const root = getKeySignatureDef(signature).rootKey;
  const letter = NOTATION_LETTERS[(NOTATION_LETTERS.indexOf(root[0]) + (minor ? 5 : 0)) % 7];
  const accidental = getKeySignatureAccidentalForLetter(signature, letter);
  const midi = 60 + NOTATION_LETTER_PC[letter] + accidental;
  return { letter, accidental, midi, code: letter + (accidental === 1 ? "#" : accidental === -1 ? "b" : "") };
}

function notationKeyLabel(signature, minor) {
  const { letter, accidental, code } = notationKeyTonic(signature, minor);
  const lang = getAppLanguage();
  if (lang === "de" || lang === "en") {
    const name = formatSpelledNotationNote(letter, accidental, 4, false);
    if (lang === "en") return name + " " + (minor ? tr("Moll", "Minor") : tr("Dur", "Major"));
    return minor ? (state.profile.notation === "intl" ? name : name.toLowerCase()) + "-Moll" : name + "-Dur";
  }
  if (!minor) return code === "Gb" ? getLocalizedNotationKeySigName(code) : getKeyDisplayName(code);
  if (code === "D#" && lang === "hu") return formatSpelledNotationNote(letter, accidental, 4, false).toLowerCase() + "-moll";
  if (code === "D#" && (lang === "ja" || lang === "ko")) return getKeyDisplayName(code, "minor");
  // dis-Moll hat im Tonartenkatalog nur die enharmonische Entsprechung es-Moll.
  if (code === "D#") return formatSpelledNotationNote(letter, accidental, 4, false) + " " + tr("Moll", "Minor");
  // Der bestehende Tonartenkatalog indiziert cis und gis über Des und As.
  return getKeyDisplayName(code === "C#" ? "Db" : code === "G#" ? "Ab" : code, "minor");
}

const NOTATION_SCALE_STEPS = {
  major:      [0, 2, 4, 5, 7, 9, 11, 12],
  natural:    [0, 2, 3, 5, 7, 8, 10, 12],
  harmonic:   [0, 2, 3, 5, 7, 8, 11, 12],
  melodic:    [0, 2, 3, 5, 7, 9, 11, 12],
  dorian:     [0, 2, 3, 5, 7, 9, 10, 12],
  phrygian:   [0, 1, 3, 5, 7, 8, 10, 12],
  lydian:     [0, 2, 4, 6, 7, 9, 11, 12],
  mixolydian: [0, 2, 4, 5, 7, 9, 10, 12],
  chromatic:  Array.from({ length: 13 }, (_, i) => i)
};

function notationScaleLabel(key) {
  return {
    major: tr("Dur", "Major"), natural: tr("Natürlich Moll", "Natural minor"),
    harmonic: tr("Harmonisch Moll", "Harmonic minor"), melodic: tr("Melodisch Moll", "Melodic minor"),
    dorian: tr("Dorisch", "Dorian"), phrygian: tr("Phrygisch", "Phrygian"),
    lydian: tr("Lydisch", "Lydian"), mixolydian: tr("Mixolydisch", "Mixolydian"),
    chromatic: tr("Chromatisch", "Chromatic")
  }[key];
}

function notationScaleNotes(key, rootStep) {
  const root = getNotationNoteFromStaffStep("treble", rootStep);
  const spelling = { tonicLetter: root.letter, keySig: "none" };
  return NOTATION_SCALE_STEPS[key].map((offset, i) => {
    // Ohne feste Stufe schreibt spellMelodyPitch die Chromatik aufwärts mit Kreuzen.
    const degree = key === "chromatic" ? null : i;
    const pitch = spellMelodyPitch(root.midi + offset, degree, spelling);
    return getNotationNoteFromStaffStep("treble", pitch.staffStep, pitch.accidental);
  });
}

// Schlaggruppen in Achteln. Die Klammern legen die metrische Lesart auch dort
// fest, wo dieselbe Balkung in mehreren Taktarten zulässig wäre (z. B. 2/2).
const NOTATION_METER_GROUPS = {
  "2/4": [2, 2], "3/4": [2, 2, 2], "4/4": [2, 2, 2, 2], "2/2": [4, 4],
  "3/8": [3], "6/8": [3, 3], "9/8": [3, 3, 3], "12/8": [3, 3, 3, 3],
  "3/2": [4, 4, 4], "4/2": [4, 4, 4, 4], "6/4": [6, 6],
  "5/4": [2, 2, 2, 2, 2], "7/8": [2, 2, 3]
};
const NOTATION_METER_LEVELS = [
  ["2/4", "3/4", "4/4"], ["3/8", "6/8", "9/8", "12/8"],
  ["2/2", "3/2", "4/2", "6/4", "5/4", "7/8"]
];
// So lange bleibt die Erklärung nach einer richtigen Antwort stehen, bevor die nächste Aufgabe kommt.
const NOTATION_METER_REVEAL_MS = 2600;

// Erklärt eine Taktart aus ihren Klammern: für die Auflösung und für die eigene falsche Wahl.
function notationMeterExplanation(key) {
  const groups = NOTATION_METER_GROUPS[key];
  const n = groups.length;
  if (key === "7/8") return tr("Klammern mit 2+2+3 Achteln = 7 Achtel.", "Brackets of 2+2+3 eighths = 7 eighths.");
  if (key === "3/8") return tr("1 Klammer mit 3 Achteln.", "1 bracket of 3 eighths.");
  if (groups[0] === 2) return tf("{n} Klammern, jede so lang wie eine Viertelnote.", "{n} brackets, each as long as a quarter note.", { n });
  if (groups[0] === 4) return tf("{n} Klammern, jede so lang wie eine halbe Note.", "{n} brackets, each as long as a half note.", { n });
  return groups[0] === 3
    ? tf("{n} Klammern mit je 3 Achteln = {sum} Achtel.", "{n} brackets of 3 eighths = {sum} eighths.", { n, sum: n * 3 })
    : tf("{n} Klammern mit je 3 Vierteln = {sum} Viertel.", "{n} brackets of 3 quarters = {sum} quarters.", { n, sum: n * 3 });
}

// Die Lösung bleibt nach einem Fehler verdeckt, deshalb beschreibt die Bühne nur, woran man die eigene Wahl erkennen würde.
function notationMeterWrongText(key) {
  return tf("{meter} wäre: {text}", "{meter} would be: {text}", { meter: key, text: notationMeterExplanation(key) });
}

function notationMeterBar(key, variant = 0) {
  const patterns = {
    2: [[1, 1], [2], [-2]],
    3: [[1, 1, 1], [3], [2, 1], [-2, 1]],
    4: [[4], [2, 2], [1, 1, 1, 1], [2, -2]],
    6: [[2, 2, 2], [4, 2], [2, -2, 2], [3, 3]]
  };
  return NOTATION_METER_GROUPS[key].map((unit, i) => {
    const choices = patterns[unit];
    // Der erste Schlag führt die charakteristische Gruppe vor, nie eine Pause.
    const idx = i === 0 ? 0 : (variant + i - 1) % choices.length;
    return choices[idx];
  });
}

function getNotationTheoryPool(mode, level) {
  if (mode === "notation-key-id") {
    const ids = Object.keys(NOTATION_KEY_SIGNATURES)
      .filter(id => (level !== 1 && level !== 3) || getKeySignatureDef(id).count <= 3);
    const kinds = level === 5 ? ["major", "minor"] : [level <= 2 ? "major" : "minor"];
    return kinds.flatMap(kind => ids.map(id => kind + ":" + id));
  }
  if (mode === "notation-scales") return Object.keys(NOTATION_SCALE_STEPS).slice(0, [2, 4, 9][level - 1]);
  return level === 3 ? NOTATION_METER_LEVELS.flat() : NOTATION_METER_LEVELS[level - 1];
}

function getNotationTheoryChoice(mode, key) {
  let label = key;
  if (mode === "notation-key-id") {
    const [kind, id] = key.split(":");
    label = notationKeyLabel(id, kind === "minor");
  } else if (mode === "notation-scales") {
    label = notationScaleLabel(key);
  }
  return { key, label, roman: label, short: "", displayName: label };
}

function buildNotationTheorySVG(ex) {
  if (ex.type === "notation-meter") return buildNotationMeterSVG(ex.groups);
  if (ex.type === "notation-key-id") {
    return buildNotationStaffSVG([], { clefId: ex.baseClefId, keySignatureId: ex.keySignatureId, compact: true, width: 178,
      ariaLabel: notationReadingStaff(ex.baseClefId, ex.keySignatureId, []) });
  }
  const notes = notationScaleNotes(ex.reviewKey, ex.rootStep);
  const spacing = notes.length > 8 ? 26 : 34;
  return buildNotationStaffSVG(notes, {
    ariaLabel: notationReadingStaff("treble", "none", notes),
    level: 1, highlightAll: true, width: 102 + (notes.length - 1) * spacing, noteSpacing: spacing
  });
}

registerExerciseMode(["notation-key-id", "notation-scales", "notation-meter"], {
  generate: ({ mode }) => generateNotationExercise(mode),
  play: (ctx) => playNotationTheorySequence(ctx),
  syncHeader: (ctx) => syncNotationExerciseHeader(ctx),
  refreshLabels: (ex) => { ex.targetItem = getNotationTheoryChoice(ex.type, ex.reviewKey); },
  tutorialGroup: (ex) => ex?.type || "notation-key-id",
  tutorialMeta: (ex, groupId) => {
    const id = groupId || ex?.type || "notation-key-id";
    return {
      title: notationTheoryTitle(id),
      intro: notationTheoryHint(id),
      listen: notationTheoryPrompt(ex),
      answerPrompt: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl })
    };
  }
});
