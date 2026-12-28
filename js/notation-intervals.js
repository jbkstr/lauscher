/** Lauscher • Intervalle lesen. Ein Notenpaar ist genau eine Aufgabe. */
"use strict";

function isNotationIntervalMode(mode) {
  return NOTATION_INTERVAL_MODES.includes(mode);
}

function getNotationIntervalVariant(mode) {
  if (mode.endsWith("-mixed")) return tr("Gemischt", "Mixed");
  return mode.endsWith("-harmonic") ? tr("Harmonisch", "Harmonic") : tr("Melodisch", "Melodic");
}

function getNotationIntervalTitle() {
  return tr("Intervalle lesen", "Reading intervals");
}

function getNotationIntervalPrompt() {
  return tr("Welches Intervall?", "Which interval?");
}

function getNotationIntervalHint() {
  return tr("Zähle beide Noten mit. Achte auf die Vorzeichen.", "Count both notes. Check the key signature and accidentals.");
}

function getNotationIntervalLevelLabel(level) {
  return [
    tr("Terz, Quinte und Oktave", "Third, fifth and octave"),
    tr("Sekunde bis Oktave", "Second to octave"),
    tr("Klein, groß oder rein?", "Minor, major or perfect?"),
    tr("Versetzungszeichen und Tritonus", "Accidentals and tritone"),
    tr("Bassschlüssel", "Bass Clef"),
    tr("Schlüssel-Mix", "Mixed Clefs"),
    tr("Übermäßig und vermindert", "Augmented and diminished"),
    tr("Oktave, None und Dezime", "Octave, ninth and tenth")
  ][level - 1];
}

// N = nur die Zahl, unabhängig von der Qualität. Ab Stufe 7 zählt beim
// Tritonus zusätzlich die Schreibweise (übermäßige Quarte, verminderte Quinte).
function getNotationIntervalPool(level) {
  if (level === 1) return ["N3", "N5", "N8"];
  if (level === 2) return ["N2", "N3", "N4", "N5", "N6", "N7", "N8"];
  if (level === 8) return ["P8", "m9", "M9", "m10", "M10"];
  const basic = ["m2", "M2", "m3", "M3", "P4", "P5", "m6", "M6", "m7", "M7", "P8"];
  if (level === 7) return ["m2", "M2", "A2", "d3", "m3", "M3", "P4", "A4", "d5", "P5", "m6", "M6", "m7", "M7", "P8"];
  if (level >= 4) basic.splice(5, 0, "TT");
  return basic;
}

function getNotationIntervalChoice(key) {
  const standard = getLocalizedIntervalDef(key);
  if (standard) return standard;
  const labels = {
    N2: tr("Sekunde", "Second"), N3: tr("Terz", "Third"), N4: tr("Quarte", "Fourth"),
    N5: tr("Quinte", "Fifth"), N6: tr("Sexte", "Sixth"), N7: tr("Septime", "Seventh"), N8: tr("Oktave", "Octave"),
    A2: tr("Übermäßige Sekunde", "Augmented second"), d3: tr("Verminderte Terz", "Diminished third"),
    A4: tr("Übermäßige Quarte", "Augmented fourth"), d5: tr("Verminderte Quinte", "Diminished fifth")
  };
  const label = labels[key];
  const number = key.slice(1);
  const symbol = key.startsWith("N") ? number
    : state.profile.intervalNotation === "intl" ? key
      : ["cs", "hu"].includes(getAppLanguage()) ? formatIntervalSymbol(key)
        : getAppLanguage() === "pt" ? number + key[0] // brasilianisch 4A, 5d
          : key.replace("A", "ü").replace("d", "v");
  const short = {
    A2: tr("überm. Sek.", "Aug 2nd"), d3: tr("verm. Terz", "Dim 3rd"),
    A4: tr("überm. Quarte", "Aug 4th"), d5: tr("verm. Quinte", "Dim 5th")
  }[key] || label;
  return { key, label, short, symbol };
}

// Aus der Lage ergibt sich die Intervallzahl, aus beiden Tonhöhen die Qualität.
// Nur Schreibweisen mit höchstens einem zusätzlichen Versetzungszeichen anbieten.
function getNotationIntervalSemitones(key) {
  return HARMONIC_DATA.intervals[key]?.semitones ?? ({ A2: 3, d3: 2, A4: 6, d5: 6 })[key];
}

function getNotationIntervalCandidates(clefId, sig, level) {
  const byKey = new Map(getNotationIntervalPool(level).map(key => [key, []]));
  const margin = level >= 6 ? 4 : level >= 3 ? 2 : 1;
  const notes = [];
  for (let step = -margin; step <= 8 + margin; step++) {
    const n = getNotationNoteFromStaffStep(clefId, step, 0, sig);
    notes.push(n.keySigAccidental ? getNotationNoteFromStaffStep(clefId, step, n.keySigAccidental, sig) : n);
  }
  for (const [key, pairs] of byKey) {
    const semis = getNotationIntervalSemitones(key);
    const distances = key === "TT" ? [3, 4] : [Number(key.slice(1)) - 1];
    for (const distance of distances) {
      for (let i = 0; i + distance < notes.length; i++) {
        const a = notes[i], b = notes[i + distance];
        const delta = semis == null ? 0 : semis - (b.midi - a.midi);
        if (!delta) {
          pairs.push([a, b]);
        } else if (level >= 4 && Math.abs(delta) === 1) {
          if (Math.abs(b.accidental + delta) <= 1) pairs.push([a, getNotationNoteFromStaffStep(clefId, b.staffStep, b.accidental + delta, sig)]);
          if (Math.abs(a.accidental - delta) <= 1) pairs.push([getNotationNoteFromStaffStep(clefId, a.staffStep, a.accidental - delta, sig), b]);
        }
      }
    }
    if (!pairs.length) byKey.delete(key);
  }
  return byKey;
}

function populateNotationInterval(ex) {
  const { level, type, keySignatureId } = ex;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const clef = level >= 6 ? pick(NOTATION_INTERVAL_CLEFS) : level === 5 ? "bass" : "treble";
  const candidates = getNotationIntervalCandidates(clef, keySignatureId, level);
  const pool = [...candidates.keys()];
  const last = ex.targetItem?.key;
  const fresh = pool.filter(k => k !== last);
  const key = state.listenOnly?.active || state.exam?.active ? pick(fresh) : pickTargetKeyWithSessionReview(type, fresh, last);
  const melodic = type === "notation-interval-melodic" || (type === "notation-interval-mixed" && Math.random() < 0.5);
  const tones = pick(candidates.get(key));
  if (melodic && Math.random() < 0.5) tones.reverse();

  // Begrenzte Auswahl auf kleinen Displays, mit ähnlich geschriebenen oder
  // gleich klingenden Alternativen. Die Reihenfolge bleibt aufsteigend.
  const include = new Set([key]);
  if (state.focusDrill?.scope === type && !state.exam?.active && !state.listenOnly?.active) {
    state.focusDrill.keys.filter(k => candidates.has(k)).forEach(k => include.add(k));
  }
  if (level >= 3) {
    for (const family of [["m2", "M2", "d3"], ["A2", "m3", "M3"], ["P4", "TT", "A4", "d5", "P5"], ["m6", "M6"], ["m7", "M7"]]) {
      if (family.includes(key)) family.filter(k => candidates.has(k)).forEach(k => include.add(k));
    }
  }
  for (const k of shuffleNotationArray(pool)) {
    if (include.size >= (level === 2 ? 7 : 6)) break;
    include.add(k);
  }
  ex.choices = pool.filter(k => include.has(k));
  ex.reviewScope = type;
  ex.reviewKey = key;
  ex.reviewMissed = ex.reviewCounted = false;
  ex.targetItem = { key, melodic, tones, clefId: clef, keySignatureId,
    semitones: Math.abs(tones[0].midi - tones[1].midi), playNotes: tones.map(n => n.noteName) };
  localizeNotationInterval(ex);
}

function localizeNotationInterval(ex) {
  const target = ex.targetItem;
  const tones = target.tones.map(n => getNotationNoteFromStaffStep(n.clefId, n.staffStep, n.accidental, n.keySignatureId));
  target.tones = tones;
  target.displayName = getNotationIntervalChoice(target.key).label;
  target.toneNames = tones.map(n => target.semitones >= 12 ? n.octaveName : n.shortName).join(" – ");
  target.ledgerDesc = target.toneNames + " • " + formatIntervalUnitCount(target.semitones, "semitones");
  ex.keyName = getLocalizedNotationClefName(target.clefId);
  ex.notationQueue = target.melodic ? tones : [{ ...tones[0], isChord: true, chordTones: tones }];
}

function showNotationIntervalMistake(ex, selectedKey) {
  const { tones } = ex.targetItem;
  const number = Math.abs(tones[0].staffStep - tones[1].staffStep) + 1;
  const altered = tones.find(n => n.shownAccidental);
  const implicit = tones.find(n => n.keySigAccidental && !n.shownAccidental);
  let hint;
  if (selectedKey === "TT" ? ![4, 5].includes(number) : Number(selectedKey.slice(1)) !== number) {
    hint = tf("Zähle beide Noten mit. Du kommst auf {n}.", "Count both notes. You get {n}.", { n: number });
  } else if (altered) {
    const sign = altered.shownAccidental === "nat" ? "♮" : altered.shownAccidental === 1 ? "♯" : "♭";
    hint = tf("Beachte das {sign} vor der Note.", "Check the {sign} before the note.", { sign });
  } else if (implicit) {
    hint = tf("Durch das Vorzeichen wird aus {from} ein {to}.", "The key signature changes {from} to {to}.", {
      from: formatSpelledNotationNote(implicit.letter, 0, implicit.octave, false), to: implicit.shortName
    });
    renderNotationStaffPanel(ex, false, undefined, implicit.letter);
  } else {
    hint = selectedKey === "TT" ? getNotationIntervalHint() : tr("Die Intervallzahl stimmt. Zähle jetzt die Halbtöne.", "The interval number is right. Now count the semitones.");
  }
  const main = wrongAnswerText(getNotationIntervalChoice(selectedKey).short);
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = hint;
  announceForScreenReader(main + " " + hint);
  queueFitExerciseLayout(false);
}

// Beide Einsätze über dieselbe Audio-Sitzung, auch bei Vorschau und Rückschau.
function playNotationInterval(notes, melodic) {
  if (!Array.isArray(notes) || notes.length !== 2) return;
  if (melodic) {
    const atTime = getAudioClockSec() + audioEngine.getScheduleLookaheadSec();
    audioEngine.playStep([notes[0]], 0.48, null, "interval", intervalNoteOptions(notes[0], notes[1], 0, atTime));
    audioEngine.playStep([notes[1]], 0.55, null, "interval", intervalNoteOptions(notes[0], notes[1], 1, atTime + 0.5));
  } else {
    audioEngine.playStep(notes, 1.05, null, "interval-harmonic");
  }
}

registerExerciseMode(["notation-interval-melodic", "notation-interval-harmonic", "notation-interval-mixed"], {
  generate: ({ mode }) => generateNotationExercise(mode),
  play: (ctx) => playNotationSequence(ctx),
  syncHeader: (ctx) => syncNotationExerciseHeader(ctx),
  evaluate: (_ex, selectedKey, btnElement, options) => handleNotationTileChoice(selectedKey, btnElement, options),
  refreshLabels: refreshNotationQueueLocalization,
  tutorialGroup: "notation-intervals",
  tutorialMeta: () => ({
    title: getNotationIntervalTitle(),
    intro: getNotationIntervalHint(),
    listen: getNotationIntervalPrompt(),
    answerPrompt: (lbl) => (typeof getNotationIntervalActText === "function" ? getNotationIntervalActText(lbl) : String(lbl || ""))
  })
});
