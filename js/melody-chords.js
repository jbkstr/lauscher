/**
 * Lauscher • „Welcher Akkord passt?“ (melody-chords): Vier Takte Melodie, je Takt ein Begleitakkord. Der letzte steht schon da.
 * Oft passen mehrere Akkorde. Was passt, liest getMelodyChordMisfits aus den Tönen des Takts, deshalb gibt es keine feste Lösung.
 * Abspielen klingt immer mit den Akkorden, die schon eingetragen sind. Die Akkordtöne stehen in
 * js/musical-moments-melody.js, die Wiedergabe in js/voice-dictation.js.
 */
"use strict";

const MELODY_CHORDS = "melody-chords";
const MELODY_CHORDS_DEFAULT_BPM = 100;
const MELODY_CHORDS_LOWEST_MIDI = 58;
const MELODY_CHORDS_POOLS = Object.freeze({
  1: ["I", "V"],
  2: ["I", "IV", "V"],
  3: ["I", "ii", "IV", "V", "vi"],
  4: ["i", "iv", "V", "VI"]
});

/**
 * Eigene Melodien: Tonleiterschritte über dem Grundton (0 = Do, 7 = Do eine Oktave höher, -1 = Ti darunter), „/2“ = zwei
 * Schläge, ohne Angabe einer. In Moll mit Leitton. chords = Akkorde, mit denen die Melodie gedacht ist, stets eine gültige Lösung.
 */
const MELODY_CHORDS_TUNES = Object.freeze([
  // ── Stufe 1: I und V ──
  { id: "mc1_01", level: 1, meter: 4, chords: "I V V I", notes: "0 1 2 4 | 3/2 1/2 | 1 2 3 1 | 0/4" },
  { id: "mc1_02", level: 1, meter: 4, chords: "I I V I", notes: "2 2 4 4 | 2 1 0/2 | 1 1 3 1 | 0/4" },
  { id: "mc1_03", level: 1, meter: 4, chords: "I V I V", notes: "4 2 0 2 | 1/2 -1/2 | 0 1 2 4 | 1/4" },
  { id: "mc1_04", level: 1, meter: 4, chords: "V I V I", notes: "-3 -3 -1 1 | 0/2 2/2 | 3 2 1 -1 | 0/4" },
  { id: "mc1_05", level: 1, meter: 3, chords: "I V V I", notes: "4 2 0 | 1/2 3 | 1/2 -1 | 0/3" },
  { id: "mc1_06", level: 1, meter: 3, chords: "I I V I", notes: "0 2 4 | 2/2 4 | 3 2 1 | 0/3" },
  { id: "mc1_07", level: 1, meter: 3, chords: "V I V I", notes: "-1 1 -3 | 0 2 4 | 3 1 -1 | 0/3" },
  { id: "mc1_08", level: 1, meter: 4, chords: "I V I I", notes: "0/2 2/2 | 1 3 1 -1 | 0 2 4 2 | 0/4" },
  { id: "mc1_09", level: 1, meter: 4, chords: "I I V I", notes: "4/1.5 3/.5 2 4 | 0 2 4/2 | 3 3 1 1 | 0/4" },
  { id: "mc1_10", level: 1, meter: 3, chords: "I V I V", notes: "2/2 0 | 1/2 -1 | 0 2 4 | 1/3" },
  { id: "mc1_11", level: 1, meter: 4, chords: "I V V I", notes: "0 2 4/2 | 4/3 4 | 3 1 -1 1 | 0/4" },
  // ── Stufe 2: I, IV und V ──
  { id: "mc2_01", level: 2, meter: 4, chords: "I IV V I", notes: "4 2 4 2 | 5 3 5/2 | 4 3 1 -1 | 0/4" },
  { id: "mc2_02", level: 2, meter: 4, chords: "I V IV I", notes: "0/2 4/2 | 6/2 4/2 | 5 3 0/2 | 2/4" },
  { id: "mc2_03", level: 2, meter: 4, chords: "IV I V I", notes: "3 3 5 3 | 2 2 4/2 | 1 2 3 1 | 0/4" },
  { id: "mc2_04", level: 2, meter: 3, chords: "I IV I V", notes: "0 2 4 | 5/2 3 | 4 2 0 | 1/3" },
  { id: "mc2_05", level: 2, meter: 3, chords: "I I IV V", notes: "2/2 4 | 7 4 2 | 5 3 5 | 4/3" },
  { id: "mc2_06", level: 2, meter: 4, chords: "I IV V I", notes: "4 4 2/2 | 3 3 0/2 | -1 0 1 3 | 2/4" },
  { id: "mc2_07", level: 2, meter: 4, chords: "I IV V I", notes: "0 2 4/2 | 7/4 | 6 5 4 3 | 2/4" },
  { id: "mc2_08", level: 2, meter: 4, chords: "I IV V I", notes: "2 3 4 2 | 3/4 | 1/2 -1/2 | 0/4" },
  { id: "mc2_09", level: 2, meter: 3, chords: "I V V I", notes: "4/2 2 | 1 2 3 | 1/2 -1 | 0/3" },
  { id: "mc2_10", level: 2, meter: 3, chords: "IV V I I", notes: "5/2 7 | 6/2 4 | 7 4 2 | 0/3" },
  { id: "mc2_11", level: 2, meter: 4, chords: "I IV I V", notes: "0 1 2 0 | 3 4 5 3 | 4 2 0 2 | 1/4" },
  { id: "mc2_12", level: 2, meter: 4, chords: "IV I V I", notes: "7/1.5 6/.5 5 3 | 4/1.5 3/.5 2 0 | 1 2 3 -1 | 0/4" },
  // ── Stufe 3: dazu ii und vi, oft passen mehrere ──
  { id: "mc3_01", level: 3, meter: 4, chords: "I vi ii V", notes: "4/2 2/2 | 2 2 5/2 | 5 3 1 3 | 4/4" },
  { id: "mc3_02", level: 3, meter: 4, chords: "I IV V I", notes: "0 2 4 2 | 5/2 7/2 | 6 6 4/2 | 7/4" },
  { id: "mc3_03", level: 3, meter: 3, chords: "I IV V I", notes: "2 3 4 | 5/2 3 | 3 1 -1 | 0/3" },
  { id: "mc3_04", level: 3, meter: 4, chords: "vi IV V I", notes: "0 2 5 2 | 3 5 7/2 | 6 5 4 6 | 7/4" },
  { id: "mc3_05", level: 3, meter: 4, chords: "I V vi IV", notes: "2 4 7/2 | 6 4 6/2 | 7 5 2 5 | 5/4" },
  { id: "mc3_06", level: 3, meter: 4, chords: "ii V I I", notes: "1 3 5 3 | 4 3 1 -1 | 0 1 2 4 | 2/4" },
  { id: "mc3_07", level: 3, meter: 3, chords: "I vi ii V", notes: "4 2 0 | 2 0 -2 | 1 3 5 | 4/3" },
  { id: "mc3_08", level: 3, meter: 3, chords: "I IV V I", notes: "0/2 2 | 0 3 5 | 4/2 1 | 2/3" },
  { id: "mc3_09", level: 3, meter: 4, chords: "vi IV V I", notes: "7 6 5/2 | 5 4 3/2 | 3 2 1/2 | 0/4" },
  { id: "mc3_10", level: 3, meter: 4, chords: "I ii V I", notes: "0 2 4 2 | 3 5 3 1 | 4 3 -1 1 | 0/4" },
  { id: "mc3_11", level: 3, meter: 4, chords: "vi ii V I", notes: "5/1.5 4/.5 2 0 | 1 3 5/2 | 4/1.5 3/.5 1 -1 | 0/4" },
  { id: "mc3_12", level: 3, meter: 4, chords: "I ii V I", notes: "4 2 4 7 | 5/2 3/2 | 4/2 6/2 | 7/4" },
  // ── Stufe 4: Moll mit i, iv, V und VI ──
  { id: "mc4_01", level: 4, meter: 4, chords: "i iv V i", notes: "0 1 2 4 | 5 4 3/2 | 4 3 1 -1 | 0/4" },
  { id: "mc4_02", level: 4, meter: 4, chords: "i VI iv V", notes: "4 2 0 2 | 5/2 7/2 | 5 3 0 3 | 4/4" },
  { id: "mc4_03", level: 4, meter: 3, chords: "i V V i", notes: "2/2 0 | 1/2 -1 | 4 3 1 | 0/3" },
  { id: "mc4_04", level: 4, meter: 4, chords: "i iv i V", notes: "0 2 4 2 | 3 5 3 0 | 2 1 0 2 | 1/4" },
  { id: "mc4_05", level: 4, meter: 4, chords: "VI i V i", notes: "5 7 5/2 | 4 3 2/2 | 3 1 -1 1 | 0/4" },
  { id: "mc4_06", level: 4, meter: 3, chords: "i iv V i", notes: "4/2 2 | 3 4 5 | 4/2 -1 | 0/3" },
  { id: "mc4_07", level: 4, meter: 4, chords: "V i iv i", notes: "-1 0 1 3 | 2/2 0/2 | 5 4 3/2 | 2/4" },
  { id: "mc4_08", level: 4, meter: 4, chords: "i V i V", notes: "4 4 2 0 | 1 2 3 1 | 0 2 4/2 | 4/4" },
  { id: "mc4_09", level: 4, meter: 3, chords: "i iv V i", notes: "7 4 2 | 5 4 3 | 3/2 1 | 0/3" },
  { id: "mc4_10", level: 4, meter: 4, chords: "i iv V i", notes: "0 2 4 2 | 5/2 3/2 | 4/2 6/2 | 7/4" },
  { id: "mc4_11", level: 4, meter: 4, chords: "i VI iv V", notes: "2 2 4 2 | 0/4 | 5 4 3 5 | 4/4" }
]);

/** Milde Zusatztöne in Halbtönen über dem Grundton der Tonart: kleine Septimen, bei IV die Sexte (F mit D klingt fast wie Dm) */
const MELODY_CHORDS_SOFT_TONES = Object.freeze({ V: 5, ii: 0, IV: 2, vi: 7, iv: 3 });
const MELODY_CHORDS_QUALITIES = Object.freeze({ I: "maj", ii: "min", IV: "maj", V: "maj", vi: "min", i: "min", iv: "min", VI: "maj" });
const MELODY_CHORDS_ROOT_DEGREES = Object.freeze({ I: 1, ii: 2, IV: 4, V: 5, vi: 6, i: 1, iv: 4, VI: 6 });

// ---------- Melodie und Bewertung ----------

function parseMelodyChordTune(tune, tonicMidi) {
  const scale = tune.level === 4 ? NOTATION_SCALE_STEPS.harmonic : NOTATION_SCALE_STEPS.major;
  return tune.notes.split("|").map(bar => {
    let beat = 0;
    return bar.trim().split(/\s+/).map(token => {
      const [step, beats = 1] = token.split("/").map(Number);
      const note = { step, beat, beats, midi: tonicMidi + scale[(step + 7) % 7] + 12 * Math.floor(step / 7) };
      beat += beats;
      return note;
    });
  });
}

/** Schwere Zeiten: die Eins, im Vierertakt auch die Drei */
function isMelodyChordAccent(note, meter) {
  return [0, ...(meter === 4 ? [2] : [])].some(at => note.beat <= at && note.beat + note.beats > at);
}

/**
 * Töne des Takts, die gegen den Akkord stehen; leer heißt: Der Akkord passt. Betonte Töne müssen zum Akkord gehören, unbetonte
 * dürfen auch schrittweise durchgehen. Der milde Zusatzton zählt beim Dominantakkord immer mit, sonst nur auf unbetonter Zeit
 * oder neben einem betonten Akkordton.
 */
function getMelodyChordMisfits(ex, barIndex, symbol) {
  const { pcs } = MELODY_ECHO_CHORDS[ex.tonality][symbol];
  const line = ex.melody.flat();
  const bar = ex.melody[barIndex];
  const pcOf = note => normalizePitchClass(note.midi - ex.tonicMidi);
  const accents = bar.filter(note => isMelodyChordAccent(note, ex.meter));
  const allowsSoft = symbol === "V" || accents.some(note => pcs.includes(pcOf(note)));
  const isStep = (a, b) => !a || !b || Math.abs(a.step - b.step) <= 1;
  return bar.filter(note => {
    const pc = pcOf(note);
    if (pcs.includes(pc)) return false;
    const accented = accents.includes(note);
    if (pc === MELODY_CHORDS_SOFT_TONES[symbol] && (!accented || allowsSoft)) return false;
    const at = line.indexOf(note);
    return accented || !isStep(line[at - 1], note) || !isStep(note, line[at + 1]);
  });
}

// ---------- Aufgabe ----------

function buildMelodyChords(id, keyCode = "C") {
  const tune = MELODY_CHORDS_TUNES.find(item => item.id === id);
  if (!tune) throw new RangeError("Unknown melody");
  const degrees = tune.chords.split(" ");
  const last = degrees.length - 1;
  const ex = {
    type: MELODY_CHORDS, level: tune.level, keyCode, tonality: tune.level === 4 ? "minor" : "major", meter: tune.meter,
    tonicMidi: HARMONIC_DATA.roots[keyCode].midi, degrees, pool: MELODY_CHORDS_POOLS[tune.level],
    given: degrees.map((_, i) => i === last), draft: degrees.map((d, i) => (i === last ? d : null)),
    activePos: 0, errors: [], others: null, showOthers: false, bars: [], isSolved: false,
    reviewKey: id, reviewScope: MELODY_CHORDS
  };
  ex.melody = parseMelodyChordTune(tune, ex.tonicMidi);
  // Tiefe Melodien eine Oktave höher, sonst drängt sich die Begleitung im Bass
  if (Math.min(...ex.melody.flat().map(note => note.midi)) < MELODY_CHORDS_LOWEST_MIDI) ex.melody = parseMelodyChordTune(tune, ex.tonicMidi + 12);
  ex.fits = degrees.map((d, i) => (i === last ? [d] : ex.pool.filter(symbol => !getMelodyChordMisfits(ex, i, symbol).length)));
  refreshMelodyChordLabels(ex);
  return ex;
}

function generateMelodyChords() {
  const level = Number(getExerciseModeCurrentLevel(MELODY_CHORDS));
  const ids = MELODY_CHORDS_TUNES.filter(tune => tune.level === level).map(tune => tune.id);
  // Nie dieselbe Melodie direkt noch einmal, sonst steht nach „Überspringen“ die eben gezeigte Lösung wieder da
  const last = getLastTargetKeyForType(MELODY_CHORDS);
  return buildMelodyChords(pickTargetKeyWithSessionReview(MELODY_CHORDS, ids.filter(id => id !== last), last), state.currentKey);
}

/** Eine zweite Begleitung: überall, wo mehr als ein Akkord passt, ein anderer. null, wenn es keine gibt */
function getOtherMelodyChords(ex) {
  const others = ex.draft.map((symbol, i) => {
    const free = ex.fits[i].filter(fit => fit !== symbol);
    return free.includes(ex.degrees[i]) ? ex.degrees[i] : free[0] || symbol;
  });
  return others.some((symbol, i) => symbol !== ex.draft[i]) ? others : null;
}

function getShownMelodyChords(ex) {
  return ex.showOthers && ex.others ? ex.others : ex.draft;
}

// ---------- Namen ----------

function getMelodyChordNoteName(ex, midi, degree) {
  const root = ex.tonality === "minor" ? { Db: "C#", Ab: "G#" }[ex.keyCode] || ex.keyCode : ex.keyCode;
  return spellChordToneName(midi, ex.tonicMidi, root, degree, false);
}

function getMelodyChordName(ex, symbol) {
  const quality = MELODY_CHORDS_QUALITIES[symbol];
  const root = getMelodyChordNoteName(ex, ex.tonicMidi + MELODY_ECHO_CHORDS[ex.tonality][symbol].pcs[0], MELODY_CHORDS_ROOT_DEGREES[symbol]);
  return root + (quality === "maj" ? "" : getLocalizedChordDef(quality).symbol);
}

function getMelodyChordLabel(ex, symbol) {
  return `${getMelodyChordName(ex, symbol)} (${formatDegreeDisplaySymbol(symbol)})`;
}

function refreshMelodyChordLabels(ex) {
  ex.keyName = getKeyDisplayName(ex.keyCode, ex.tonality);
  ex.targetItem = { key: ex.reviewKey, label: ex.degrees.map(d => getMelodyChordName(ex, d)).join(" – ") };
}

/** „Takt 2: F, Dm“ für jeden Takt, in dem noch etwas anderes passt */
function formatOtherMelodyChords(ex) {
  return ex.fits.map((fits, i) => {
    const free = fits.filter(symbol => symbol !== ex.draft[i]);
    return free.length ? tf("Takt {n}: {chords}", "Bar {n}: {chords}", { n: i + 1, chords: free.map(d => getMelodyChordName(ex, d)).join(", ") }) : "";
  }).filter(Boolean).join("\u00a0· ");
}

/** Nach einem Fehler die Töne nennen, die gegen den gewählten Akkord stehen */
function formatMelodyChordMisfits(ex, i) {
  const symbol = ex.draft[i];
  const names = [...new Set(getMelodyChordMisfits(ex, i, symbol).map(note => getMelodyChordNoteName(ex, note.midi, (note.step + 7) % 7 + 1)))];
  return tf("Nicht im Akkord {chord}: {notes}", "Not in the {chord} chord: {notes}", { chord: getMelodyChordName(ex, symbol), notes: names.join(", ") });
}

// ---------- Klang ----------

/** Lage der Begleitung: Grundton im Bass, darüber der ganze Dreiklang mit kleinen Schritten und immer unter der Melodie */
function voiceMelodyChords(ex, symbols) {
  let prev = null;
  return symbols.map((symbol, i) => {
    if (!symbol) return null;
    const pcs = MELODY_ECHO_CHORDS[ex.tonality][symbol].pcs.map(pc => normalizePitchClass(ex.tonicMidi + pc));
    const highest = Math.min(64, Math.min(...ex.melody[i].map(note => note.midi)) - 1);
    let best = null;
    for (let top = highest; top > highest - 12; top--) {
      if (!pcs.includes(normalizePitchClass(top))) continue;
      const midis = pcs.map(pc => getHighestMidiOfPc(pc, top)).sort((a, b) => a - b);
      const cost = midis.reduce((sum, midi, k) => sum + Math.abs(midi - (prev?.[k] ?? 55)), 0) + Math.max(0, 48 - midis[0]) * 3;
      if (!best || cost < best.cost) best = { midis, cost };
    }
    prev = best.midis;
    return { bassMidi: getHighestMidiOfPc(pcs[0], Math.min(47, best.midis[0] - 1)), midis: best.midis };
  });
}

/** Melodie und die Akkorde, die schon stehen: voll auf der Eins, der Dreiklang danach leiser (im Dreier zweimal) */
function getMelodyChordScore(ex, symbols) {
  const { meter } = ex;
  const ticks = beat => Math.round(beat * 12);
  const notes = ex.melody.flatMap((bar, i) => bar.map(note => ({ ...note, beat: i * meter + note.beat })));
  const chords = notes.map(note => ({
    start: ticks(note.beat), end: ticks(note.beat + note.beats), midis: [note.midi], bassMidi: null,
    velocity: note.beat % meter === 0 ? .84 : .76, legato: "melody"
  }));
  voiceMelodyChords(ex, symbols).forEach((voicing, i) => {
    if (!voicing) return;
    const again = i === symbols.length - 1 ? [] : meter === 4 ? [2] : [1, 2];
    [0, ...again].forEach((at, k) => chords.push({
      start: ticks(i * meter + at), end: ticks(i * meter + (again[k] ?? meter)), midis: voicing.midis, bassMidi: k ? null : voicing.bassMidi,
      velocity: .5, level: k ? .5 : .7, legato: "chord"
    }));
  });
  return {
    barCount: symbols.length, ticksPerBeat: 12, barTicks: meter * 12, beatsPerBar: meter,
    chords: chords.sort((a, b) => a.start - b.start)
  };
}

function getMelodyChordTonic(ex) {
  return { notes: [0, ex.tonality === "minor" ? 3 : 4, 7].map(step => midiToNote(ex.tonicMidi + step)), bass: midiToNote(ex.tonicMidi - 12) };
}

function isMelodyChordsReady(ex) {
  const status = state.master.muted || !state.master.volume ? "muted" : audioEngine.getVoiceDictationMixStatus();
  if (status === "ready" && !ex.mixWarning) return true;
  ex.mixWarning = status === "ready" ? "" : status === "muted"
    ? tr("Schalte den Ton ein.", "Unmute the sound.")
    : tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer.");
  stopPlayback({ preserveStage: true });
  syncMelodyChords(ex);
  if (ex.mixWarning) announceForScreenReader(ex.mixWarning);
  return !ex.mixWarning;
}

function markMelodyChordBar(index) {
  document.querySelectorAll("[data-melody-chord-pos]").forEach(btn =>
    btn.classList.toggle("is-playing", index != null && Number(btn.dataset.melodyChordPos) === index));
}

/** mode: „full“ = Tonika und ganze Melodie, „bar“ = gewählter Takt, „tonic“ = nur die Tonika */
function playMelodyChords(ex, mode = "full") {
  if (ex !== state.currentExercise || !isMelodyChordsReady(ex)) return;
  const bpm = Number(state.activeBpm) || MELODY_CHORDS_DEFAULT_BPM;
  if (mode === "tonic") {
    const tonic = { bassMidi: ex.tonicMidi - 12, midis: [0, ex.tonality === "minor" ? 3 : 4, 7].map(step => ex.tonicMidi + step) };
    playVoiceDictation({ barCount: 1, ticksPerBeat: 12, barTicks: 24, beatsPerBar: 2, chords: [{ ...tonic, start: 0, end: 24 }] }, bpm);
    return;
  }
  playVoiceDictation(getMelodyChordScore(ex, getShownMelodyChords(ex)), bpm, {
    barIndex: mode === "bar" ? ex.activePos : null,
    tonic: mode === "full" && !ex.entryResult ? getMelodyChordTonic(ex) : null,
    onBarChange: markMelodyChordBar,
    onEnded() {
      if (mode !== "full" || state.currentExercise !== ex) return;
      if (isExerciseTutorialRunning()) return onExerciseTutorialPlaybackEnded(ex);
      if (ex.entryResult) scheduleMelodyChordsAdvance(ex);
      else if (state.settings.loop) audioEngine.registerTimer(() => {
        if (state.currentExercise === ex && state.currentView === "exercise" && state.settings.loop && !ex.entryResult) playSequence();
      }, 650);
    }
  });
}

// ---------- Ablauf ----------

function scheduleMelodyChordsAdvance(ex) {
  if (ex.isTutorialDemo || ex.showOthers || ex.entryResult !== "correct" || !state.settings.autoNextAfterCorrect) return;
  audioEngine.registerTimer(() => {
    if (state.currentView === "exercise" && state.settings.autoNextAfterCorrect) advanceMelodyChords(ex);
  }, holdForStageMoment(1200));
}

function advanceMelodyChords(ex) {
  if (ex !== state.currentExercise || !ex.entryResult || ex.isTutorialDemo) return;
  stopPlayback({ preserveStage: true });
  if (!handlePracticeMixNotationAdvance(ex, ex.entryResult)) generateExercise();
}

function enterMelodyChord(ex, symbol) {
  const pos = ex.activePos;
  if (ex.entryResult || ex !== state.currentExercise || ex.given[pos] || !ex.pool.includes(symbol)) return;
  ex.draft[pos] = symbol;
  ex.errors = ex.errors.filter(i => i !== pos);
  const next = ex.errors[0] ?? ex.draft.indexOf(null);
  if (next >= 0) ex.activePos = next;
  syncMelodyChords(ex, next >= 0 ? "[data-melody-chord-choice]" : "[data-entry-check]");
}

function finishMelodyChords(ex, skip = false) {
  if (ex !== state.currentExercise || ex.entryResult || (!skip && !isMelodyChordsReady(ex))) return;
  stopPlayback({ preserveStage: true });
  if (!skip) {
    const empty = ex.draft.indexOf(null);
    if (empty >= 0) {
      ex.activePos = empty;
      syncMelodyChords(ex, "[data-melody-chord-choice]");
      return;
    }
    ex.errors = ex.draft.flatMap((symbol, i) => (ex.fits[i].includes(symbol) ? [] : [i]));
    if (ex.errors.length) {
      if (!ex.isTutorialDemo && !ex.hadWrongAttempt) {
        noteSessionReviewAnswer(ex, false);
        resetExerciseStreakOnAttempt(ex);
      }
      ex.activePos = ex.errors[0];
      syncMelodyChords(ex, "[data-melody-chord-choice]");
      return;
    }
  } else {
    ex.draft = ex.degrees.slice();
  }
  ex.entryResult = skip ? "skip" : "correct";
  ex.isSolved = state.exerciseSolved = !skip;
  ex.errors = [];
  ex.others = getOtherMelodyChords(ex);
  if (ex.isTutorialDemo) {
    prepareAudioNonBlocking();
    syncMelodyChords(ex);
    completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
    return;
  }
  if (skip) {
    noteFocusDrillSkipped(ex);
    resetExerciseStreakOnAttempt(ex);
  } else {
    noteSessionReviewAnswer(ex, true);
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
  }
  syncMelodyChords(ex, "[data-entry-check]");
  if (!skip && shouldPlayCorrectAnswerAudio()) playMelodyChords(ex);
  else scheduleMelodyChordsAdvance(ex);
}

function toggleOtherMelodyChords(ex) {
  ex.showOthers = !ex.showOthers;
  syncMelodyChords(ex, "[data-melody-chord-others]");
  playMelodyChords(ex);
}

// ---------- Texte ----------

function melodyChordsTitle() {
  return tr("Welcher Akkord passt?", "Which chord fits?");
}

function melodyChordsHint() {
  return tr("Höre eine kurze Melodie und wähle zu jedem Takt einen Begleitakkord. Oft passen mehrere.",
    "Listen to a short melody and choose a chord for each bar. Often more than one fits.");
}

function melodyChordsLevelLabel(level) {
  return [
    tr("Zwei Akkorde in Dur", "Two chords in major"),
    tr("Drei Akkorde in Dur", "Three chords in major"),
    tr("Fünf Akkorde in Dur", "Five chords in major"),
    tr("Vier Akkorde in Moll", "Four chords in minor")
  ][level - 1];
}

function melodyChordsTip(level) {
  return [
    tr("Achte auf die betonten Töne: Ruht der Takt oder zieht er weiter?", "Listen to the stressed notes: is the bar at rest or pulling onward?"),
    tr("Klingt der Takt nach Zuhause, nach Aufbruch oder nach Heimweg?", "Does the bar sound like home, setting out or heading back?"),
    tr("Oft passen mehrere Akkorde. Nimm den, der dir gefällt.", "Often several chords fit. Pick the one you like."),
    tr("In Moll zieht der Dur-Akkord der fünften Stufe nach Hause.", "In minor, the major chord on the fifth degree pulls home.")
  ][level - 1];
}

function getMelodyChordsStageTexts(ex) {
  const resolved = Boolean(ex.entryResult);
  if (resolved) {
    const list = formatOtherMelodyChords(ex);
    return {
      sub: ex.keyName, main: ex.isSolved ? tr("Das passt!", "That fits!") : tr("Übersprungen", "Skipped"),
      text: list ? tf("Auch möglich: {list}", "Also possible: {list}", { list }) : ex.draft.map(d => getMelodyChordName(ex, d)).join(" – ")
    };
  }
  if (ex.errors.includes(ex.activePos)) return {
    sub: tr("NOCH NICHT GANZ", "NOT QUITE"), main: tf("Takt {n}", "Bar {n}", { n: ex.activePos + 1 }),
    text: formatMelodyChordMisfits(ex, ex.activePos)
  };
  return { sub: tr("Tonika + Melodie", "Tonic + melody"), main: melodyChordsLevelLabel(ex.level), text: melodyChordsTip(ex.level) };
}

// ---------- Anzeige ----------

function renderMelodyChordsLevels(container) {
  container.innerHTML = `${renderHarmonyLabelsSegment()}<div class="subpage-section">
    <h3 class="subpage-section-title">${escapeHtml(getLocalizedMixModeLabel(MELODY_CHORDS))}</h3>
    <p class="subpage-section-desc">${escapeHtml(melodyChordsHint())}</p>
    <div class="subpage-nodes-grid">${getExerciseModeSpec(MELODY_CHORDS).levels.map(level => `
      <button class="subpage-node-btn" data-launch-melody-chords="${level}" data-level-num="${level}">
        <span class="node-circle ${level <= 2 ? "circle-sage" : "circle-peach"}">${level}</span>
        <span class="node-title">${escapeHtml(melodyChordsLevelLabel(level))}</span>
        <span class="node-sub" data-melody-chords-pool="${level}" dir="ltr">${escapeHtml(formatMelodyChordsPool(level))}</span>
      </button>`).join("")}</div></div>`;
  bindHarmonyLabelsSegment(container);
  container.querySelectorAll("[data-category-harmony-labels]").forEach(btn => btn.addEventListener("click", () => {
    container.querySelectorAll("[data-melody-chords-pool]").forEach(el => {
      el.textContent = formatMelodyChordsPool(Number(el.dataset.melodyChordsPool));
    });
  }));
  container.querySelectorAll("[data-launch-melody-chords]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyModeAndLevelFromConfig({ mode: MELODY_CHORDS, level: Number(btn.dataset.launchMelodyChords) });
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
}

function formatMelodyChordsPool(level) {
  return MELODY_CHORDS_POOLS[level].map(d => formatDegreeDisplaySymbol(d)).join(" · ");
}

function syncMelodyChords(ex, focus) {
  renderMelodyChords({ ex });
  renderMelodyChordsControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  if (focus) document.querySelector(focus)?.focus({ preventScroll: true });
  queueFitExerciseLayout(false);
  const { main, text } = getMelodyChordsStageTexts(ex);
  announceForScreenReader(ex.entryResult || ex.errors.length ? `${main} ${text}` : document.getElementById("inputPromptText").textContent);
}

function renderMelodyChords({ ex }) {
  const pos = ex.activePos;
  const wrong = ex.errors.includes(pos);
  const resolved = Boolean(ex.entryResult);
  const barName = tf("Takt {n}", "Bar {n}", { n: pos + 1 });
  document.getElementById("moduleTitleText").textContent = getLocalizedMixModeLabel(ex.type);
  document.getElementById("targetBarBadge").textContent = `${ex.meter}/4`;
  document.getElementById("moduleKeyBtn").classList.toggle("hidden", Boolean(ex.isTutorialDemo));
  document.getElementById("inputPromptText").textContent = resolved
    ? ex.showOthers ? tr("Andere Begleitung", "Another accompaniment") : ex.isSolved ? tr("Deine Begleitung", "Your accompaniment") : tr("Lösung", "Solution")
    : ex.given[pos] ? tr("Dieser Akkord steht schon da", "This chord is already given")
    : tf("Welcher Akkord passt zu Takt {n}?", "Which chord fits bar {n}?", { n: pos + 1 });
  document.getElementById("tonicRefRow").classList.remove("hidden");
  const tonic = document.getElementById("tonicRefBtn");
  tonic.classList.remove("hidden");
  tonic.title = tr("Tonika abspielen", "Play tonic chord");
  document.getElementById("tonicRefLabel").textContent = tr("Tonika", "Tonic");
  const repeat = document.getElementById("repeatToneBtn");
  repeat.classList.remove("hidden");
  const repeatText = repeat.querySelector("span");
  if (repeatText) repeatText.textContent = barName;
  else repeat.textContent = barName;
  repeat.title = barName;

  const shown = getShownMelodyChords(ex);
  const grid = document.getElementById("barsGrid");
  grid.className = "bars-grid is-cadence-dictation is-symbols-only";
  grid.innerHTML = `<div class="cd-pos-strip jazz-positions" dir="ltr" style="--cd-cols:${ex.draft.length}">
    ${shown.map((symbol, i) => {
      const error = ex.errors.includes(i);
      const name = `${tf("Takt {n}", "Bar {n}", { n: i + 1 })}: ${symbol ? getMelodyChordLabel(ex, symbol) : "?"}`;
      return `<button type="button" class="cd-pos-card${pos === i ? " is-selected" : ""}${error ? " is-wrong" : ""}"
        data-melody-chord-pos="${i}" aria-pressed="${pos === i}" aria-label="${escapeHtml(formatEntryStatusLabel(name, error ? "wrong" : ""))}">
        <span class="cd-pos-num">${i + 1}${error ? " ×" : ""}</span>
        <span class="cd-pos-sym">${symbol ? escapeHtml(getMelodyChordName(ex, symbol)) : "?"}</span>
        <span class="mc-degree">${symbol ? escapeHtml(formatDegreeDisplaySymbol(symbol)) : "&nbsp;"}</span>
      </button>`;
    }).join("")}</div>`;
  grid.querySelectorAll("[data-melody-chord-pos]").forEach(btn => btn.addEventListener("click", () => {
    ex.activePos = Number(btn.dataset.melodyChordPos);
    syncMelodyChords(ex, `[data-melody-chord-pos="${ex.activePos}"]`);
  }));
  if (ex.isTutorialDemo) return;
  setCentralStageMode(ex.mixWarning || wrong ? "stage-wrong" : ex.isSolved ? "stage-playing" : "stage-idle");
  updateStageMascot(ex.isSolved ? "happy" : wrong ? "thinking" : "idle");
  const { sub, main, text } = getMelodyChordsStageTexts(ex);
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = ex.mixWarning || main;
  document.getElementById("stageFunctionText").textContent = text;
  renderStageStreakUI();
}

function renderMelodyChordsControls({ ex, btnGrid }) {
  const resolved = Boolean(ex.entryResult);
  const pos = ex.activePos;
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "cadence-dict-grid");
  btnGrid.innerHTML = "";
  if (resolved && ex.isTutorialDemo) return;
  let action = "";
  if (ex.mixWarning) {
    action = `<button type="button" class="cd-soft-btn" data-melody-chord-mixer>${tr("Mixer öffnen", "Open mixer")}</button>`;
  } else if (resolved && ex.others) {
    action = `<button type="button" class="cd-soft-btn" data-melody-chord-others>▶ ${ex.showOthers
      ? ex.isSolved ? tr("Deine Akkorde", "Your chords") : tr("Lösung", "Solution") : tr("Andere Akkorde", "Other chords")}</button>`;
  }
  btnGrid.innerHTML = `<div class="jazz-entry">
    ${action ? `<div class="cd-nav-bar">${action}</div>` : ""}
    ${resolved ? "" : `<div class="cd-segment-tray" dir="ltr">
      ${ex.pool.map(d => `<button type="button" class="cd-segment-btn mc-choice" data-melody-chord-choice="${d}" aria-pressed="${d === ex.draft[pos]}"
        ${ex.given[pos] ? "disabled" : ""} aria-label="${escapeHtml(getMelodyChordLabel(ex, d))}"><span>${escapeHtml(getMelodyChordName(ex, d))}</span><span class="mc-degree">${escapeHtml(formatDegreeDisplaySymbol(d))}</span></button>`).join("")}
    </div>`}
    <div class="entry-footer cd-footer">
      <button type="button" class="btn-primary-action" data-entry-check="1" ${!resolved && ex.draft.includes(null) ? "disabled" : ""}>${resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check")}</button>
    </div></div>`;
  btnGrid.querySelectorAll("[data-melody-chord-choice]").forEach(btn =>
    btn.addEventListener("click", () => enterMelodyChord(ex, btn.dataset.melodyChordChoice)));
  btnGrid.querySelector("[data-melody-chord-others]")?.addEventListener("click", () => toggleOtherMelodyChords(ex));
  btnGrid.querySelector("[data-melody-chord-mixer]")?.addEventListener("click", () => openMixerModal());
  btnGrid.querySelector("[data-entry-check]").addEventListener("click", e => {
    if (e.detail > 1) return;
    if (resolved) advanceMelodyChords(ex);
    else finishMelodyChords(ex);
  });
}

// ---------- Einführung ----------

const MELODY_CHORDS_DEMO_BAR = 2;

/** Dritter Takt offen: Re und Ti gehören beide zu G, keiner zu C */
function buildMelodyChordsDemo() {
  const ex = buildMelodyChords("mc1_05", "C");
  ex.given = ex.degrees.map((_, i) => i !== MELODY_CHORDS_DEMO_BAR);
  ex.draft = ex.degrees.map((d, i) => (ex.given[i] ? d : null));
  return Object.assign(ex, { activePos: MELODY_CHORDS_DEMO_BAR, isTutorialDemo: true });
}

function getMelodyChordsDemoNotes() {
  const ex = buildMelodyChordsDemo();
  const [a, b] = ex.melody[MELODY_CHORDS_DEMO_BAR].map(note => getMelodyChordNoteName(ex, note.midi, (note.step + 7) % 7 + 1));
  return { a, b };
}

function playMelodyChordsDemoBar(symbol) {
  const ex = buildMelodyChordsDemo();
  playVoiceDictation(getMelodyChordScore(ex, ex.draft.map(d => d || symbol)), MELODY_CHORDS_DEFAULT_BPM, { barIndex: MELODY_CHORDS_DEMO_BAR });
}

function melodyChordsGraphic(symbol = null) {
  const ex = buildMelodyChordsDemo();
  const names = ex.draft.map(d => (d || symbol ? getMelodyChordName(ex, d || symbol) : "?"));
  const beatWidth = 64 / ex.meter;
  return `<svg viewBox="0 0 300 92" width="100%" aria-hidden="true" fill="currentColor" text-anchor="middle">
    ${names.map((name, i) => `<g><rect x="${12 + i * 70}" y="56" width="64" height="32" rx="10" opacity="${ex.given[i] ? .06 : .16}"/>
      <text x="${44 + i * 70}" y="78" font-size="16" font-weight="700">${escapeHtml(name)}</text></g>`).join("")}
    ${ex.melody.flatMap((bar, i) => bar.map(note => `<rect x="${(13 + i * 70 + note.beat * beatWidth).toFixed(1)}" y="${38 - note.step * 8}" width="${(note.beats * beatWidth - 2).toFixed(1)}" height="7" rx="3.5"
      opacity="${ex.given[i] ? .45 : 1}"/>`)).join("")}</svg>`;
}

registerExerciseMode(MELODY_CHORDS, {
  generate: generateMelodyChords,
  play: ({ ex }) => playMelodyChords(ex),
  playReference: ex => playMelodyChords(ex, "tonic"),
  render: renderMelodyChords,
  renderAnswer: renderMelodyChordsControls,
  refreshLabels: refreshMelodyChordLabels,
  levelLabel: melodyChordsLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: MELODY_CHORDS,
  tutorialRecipe: {
    groupId: MELODY_CHORDS,
    title: melodyChordsTitle,
    lens: {
      ideaTitle: () => tr("Die Melodie verrät den Akkord", "The melody points to the chord"),
      ideaText: melodyChordsHint,
      ideaMascotNote: () => tr("Ein Akkord passt, wenn die betonten Töne des Takts zu ihm gehören.", "A chord fits when the stressed notes of the bar belong to it."),
      ideaSvg: () => melodyChordsGraphic(),
      contrastTitle: () => tr("Gleicher Takt, zwei Akkorde", "Same bar, two chords"),
      contrastHint: () => tr("Bei welchem Akkord reibt sich die Melodie?", "Which chord clashes with the melody?"),
      contrastDoneHint: () => tf("Die Melodie spielt {a} und {b}. Beide gehören zu G, keiner zu C.", "The melody plays {a} and {b}. Both belong to G, neither to C.", getMelodyChordsDemoNotes()),
      contrastSvg: key => melodyChordsGraphic(key),
      contrastOptions: () => ["V", "I"].map((d, i) => ({
        id: d, tone: i ? "peach" : "sage", title: i ? "C" : "G", sub: formatDegreeDisplaySymbol(d), play: () => playMelodyChordsDemoBar(d)
      })),
      trickTitle: () => tr("So findest du passende Akkorde", "How to find chords that fit"),
      tricks: () => [
        tr("Höre auf die Eins: Der Ton dort sagt am meisten über den Akkord.", "Listen to beat one: the note there says the most about the chord."),
        tr("„Abspielen“ nimmt die Akkorde mit, die du schon gewählt hast. So hörst du vor dem Prüfen, ob sie passen.", "“Play” includes the chords you have already chosen, so you can hear whether they fit before you check."),
        tr("Oft gibt es mehrere gute Lösungen. Nach dem Prüfen kannst du eine andere anhören.", "There is often more than one good answer. After checking you can listen to another one.")
      ],
      startCta: () => tr("Gemeinsam üben", "Practice together")
    },
    buildCuratedExample: buildMelodyChordsDemo,
    guided: {
      mode: "entry",
      listenTitle: () => tr("Eine Melodie in C-Dur", "A melody in C major"),
      listenText: () => tr("Im dritten Takt fehlt der Akkord. Höre, wie die Melodie dort zum Schluss hinzieht.", "The chord in bar three is missing. Hear how the melody pulls toward the ending there."),
      actTitle: () => tr("Ergänze Takt 3", "Fill in bar 3"),
      actText: () => tr("Wähle G und tippe auf „Prüfen“.", "Select G and tap “Check”."),
      doneTitle: () => tr("Das passt!", "That fits!"),
      doneText: ex => ex.targetItem.label,
      playConfirmation: ex => playMelodyChords(ex)
    },
    scaffold: {
      anchorText: ex => melodyChordsLevelLabel(ex.level),
      tipText: ex => melodyChordsTip(ex.level),
      ahaText: ex => ex.targetItem.label
    }
  }
});
