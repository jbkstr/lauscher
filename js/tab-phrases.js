// =====================================================
// TAB NACH GEHÖR: Phrasen und Regeln für falsche Antworten (Ablauf in js/tab-ear.js)
// Alle Phrasen sind eigene. Neue oder geänderte Phrasen erst nach Hörprobe übernehmen. validateTabPhrase prüft sie.
// Schreibweise: Saite und Bund („A3“ = A-Saite, 3. Bund), „/“ dahinter = Achtel statt Viertel.
// =====================================================
"use strict";

// Bassphrasen („bass-…“) schreiben sich gleich und benutzen nur die Saiten E, A, D und G.
const TAB_PHRASE_STRINGS = "EADGBe"; // Index 0 = tiefste Saite wie in js/tablature.js
const TAB_PHRASE_BAR_TICKS = 48;
const TAB_PHRASE_MAX_SPAN = 3;       // gegriffene Bünde: höchstens vier nebeneinander

// Umfang je Stufe: Anzahl Töne und erlaubte Bünde. Spielt eine Phrase höher am Hals, gilt ihre eigene Lage.
const TAB_PHRASE_RULES = Object.freeze({
  1: Object.freeze({ notes: Object.freeze([3, 4]), maxFret: 3 }),
  2: Object.freeze({ notes: Object.freeze([5, 5]), maxFret: 3 }),
  3: Object.freeze({ notes: Object.freeze([5, 6]), maxFret: 4 })
});

function parseTabPhrase(id, level, text, instrument = "guitar") {
  let at = 0;
  const beats = text.split(" ").map(token => {
    const dur = token.endsWith("/") ? 6 : 12;
    const beat = Object.freeze({
      at, dur,
      notes: Object.freeze([Object.freeze({ s: TAB_PHRASE_STRINGS.indexOf(token[0]), f: Number(token[1]) })])
    });
    at += dur;
    return beat;
  });
  return Object.freeze({ id, level, instrument, beats: Object.freeze(beats) });
}

const TAB_PHRASES = Object.freeze([
  // Stufe 1: jeder Verlauf aus zwei oder drei Schritten kommt genau einmal vor
  ["ear-1-01", 1, "D0 D2 G0"],
  ["ear-1-02", 1, "G2 G0 D2"],
  ["ear-1-03", 1, "B0 B3 B1"],
  ["ear-1-04", 1, "B1 G2 B3"],
  ["ear-1-05", 1, "A0 A3 D0 D2"],
  ["ear-1-06", 1, "A3 D0 D2 D0"],
  ["ear-1-07", 1, "D2 G0 D3 G2"],
  ["ear-1-08", 1, "G0 D2 G0 G2"],
  ["ear-1-09", 1, "A3 A0 E3 A2"],
  ["ear-1-10", 1, "B3 B1 B3 B0"],
  ["ear-1-11", 1, "G0 B1 B0 G2"],
  ["ear-1-12", 1, "B3 B1 G2 G0"],
  // Stufe 2: kleine Melodien in Dur und Moll
  ["ear-2-01", 2, "A3 D2 G0 D3 D0"],
  ["ear-2-02", 2, "A0 A3 A2 D2 D0"],
  ["ear-2-03", 2, "E3 A2 A0 D0 A2"],
  ["ear-2-04", 2, "D2 B0 G2 G0 G2"],
  ["ear-2-05", 2, "B3 e2 e0 B2 B3"],
  ["ear-2-06", 2, "D0 G2 G0 D3 D2"],
  ["ear-2-07", 2, "D3 G2 G0 B1 G3"],
  ["ear-2-08", 2, "B1 B0 G0 G2 B0"],
  ["ear-2-09", 2, "E3 E2 E0 A2 A0"],
  ["ear-2-10", 2, "e0 B1 G2 G1 G2"],
  ["ear-2-11", 2, "B3 G0 B0 B1 G2"],
  ["ear-2-12", 2, "G2 G3 G2 D3 D2"],
  // Stufe 3: Riffs über einen Takt, Mollpentatonik mit etwas Blues
  ["ear-3-01", 3, "A0 D0/ A3/ E3 A0"],
  ["ear-3-02", 3, "E0/ A0/ E3 A2 D0"],
  ["ear-3-03", 3, "D2/ D1/ D0 A3 A0"],
  ["ear-3-04", 3, "D0 G0/ G2/ D3 D0"],
  ["ear-3-05", 3, "E0 A2 A0/ E3/ E0"],
  ["ear-3-06", 3, "E3 D0 A3/ D0/ A1"],
  ["ear-3-07", 3, "e5 B8 B5 G7/ B5/"],
  ["ear-3-08", 3, "D7/ D5/ A7 A5/ A7/ D5"],
  ["ear-3-09", 3, "A0/ E3/ E0 A0/ A1/ A2"],
  ["ear-3-10", 3, "G0 D2/ D0/ D1 D2/ G0/"],
  ["ear-3-11", 3, "D0/ D3/ G2 G1 G0/ D3/"],
  ["ear-3-12", 3, "D7/ G5/ D7/ D5/ A7 A5"]
].map(([id, level, text]) => parseTabPhrase(id, level, text)));

// Bass: vor allem A-, D- und G-Saite, denn die tiefe E-Saite geht auf Handylautsprechern fast unter
const TAB_BASS_PHRASES = Object.freeze([
  // Stufe 1: jeder Verlauf aus zwei oder drei Schritten kommt genau einmal vor
  ["bass-1-01", 1, "A3 D0 D2"],
  ["bass-1-02", 1, "D0 G0 D2"],
  ["bass-1-03", 1, "D2 A3 D0"],
  ["bass-1-04", 1, "D3 D0 A3"],
  ["bass-1-05", 1, "A0 A2 D0 D2"],
  ["bass-1-06", 1, "A3 D2 D3 D0"],
  ["bass-1-07", 1, "D0 D3 D2 G0"],
  ["bass-1-08", 1, "D2 G0 D3 D0"],
  ["bass-1-09", 1, "D2 A3 D0 D3"],
  ["bass-1-10", 1, "G0 D2 G2 D3"],
  ["bass-1-11", 1, "G2 G0 D2 G0"],
  ["bass-1-12", 1, "G2 G0 D3 D0"],
  // Stufe 2: kleine Basslinien in Dur und Moll
  ["bass-2-01", 2, "A3 D2 G0 D2 D0"],
  ["bass-2-02", 2, "A0 D0 D2 G0 D2"],
  ["bass-2-03", 2, "G0 D0 D2 D3 D0"],
  ["bass-2-04", 2, "D0 D3 G2 G0 D3"],
  ["bass-2-05", 2, "E3 A2 D0 D2 D0"],
  ["bass-2-06", 2, "A0 A2 A3 D2 A0"],
  ["bass-2-07", 2, "G0 D3 D2 D0 A3"],
  ["bass-2-08", 2, "A3 A2 A0 E3 A0"],
  ["bass-2-09", 2, "D2 G0 G2 D2 D0"],
  ["bass-2-10", 2, "D0 A3 D2 D3 G0"],
  ["bass-2-11", 2, "G2 D2 D3 D0 D2"],
  ["bass-2-12", 2, "D3 A3 D0 D2 D3"],
  // Stufe 3: Riffs über einen Takt
  ["bass-3-01", 3, "A0 G2/ G0/ D2 A3"],
  ["bass-3-02", 3, "D0 A3/ D0/ D3 D2"],
  ["bass-3-03", 3, "A3/ D2/ G0 G2/ G0/ D2"],
  ["bass-3-04", 3, "E3 D0/ D2/ G0 D0"],
  ["bass-3-05", 3, "G0/ D3/ D0 A3 A0"],
  ["bass-3-06", 3, "D0/ D3/ A3 A0/ A2/ D0"],
  ["bass-3-07", 3, "A5 D7/ D5/ G7 D7"],
  ["bass-3-08", 3, "E5/ A7/ D7 A7 A5"],
  ["bass-3-09", 3, "D5 G7/ G5/ D7 D5"],
  ["bass-3-10", 3, "D2/ D4/ G2 G4/ G2/ D4"],
  ["bass-3-11", 3, "A3 G0/ D2/ D0 A2"],
  ["bass-3-12", 3, "G0 G2/ G0/ D4 D0"]
].map(([id, level, text]) => parseTabPhrase(id, level, text, "bass")));

const TAB_PHRASE_BY_ID = new Map([...TAB_PHRASES, ...TAB_BASS_PHRASES].map(phrase => [phrase.id, phrase]));

function getTabPhrase(id) {
  return TAB_PHRASE_BY_ID.get(id) || null;
}

/** Phrasen einer Stufe. Stufe 4 („Fehler finden“) nutzt die aus Stufe 2. */
function getTabPhrasesForLevel(level, instrument = "guitar") {
  const source = level === 4 ? 2 : level;
  return (instrument === "bass" ? TAB_BASS_PHRASES : TAB_PHRASES).filter(phrase => phrase.level === source);
}

// ---------- Hilfen ----------

/**
 * Tonhöhe auf der Gitarre. Zum Vergleichen reicht das auch beim Bass: Seine vier Saiten klingen genau eine Oktave
 * tiefer. Den Klang holt playTab() aus TAB_INSTRUMENTS.
 */
function getTabBeatMidi(beat) {
  const { s, f } = beat.notes[0];
  return TAB_INSTRUMENTS.guitar.strings[s] + f;
}

/** Was man hört: Tonhöhe und Dauer je Schlag. Zwei Tabs mit gleichem Klang dürfen nie zur Wahl stehen. */
function getTabSoundKey(beats) {
  return beats.map(beat => `${getTabBeatMidi(beat)}:${beat.dur}`).join(" ");
}

/** Index der höchsten Saite, auf der eine Phrase liegen darf */
function getTabTopString({ instrument }) {
  return TAB_INSTRUMENTS[instrument].strings.length - 1;
}

function getTabSteps(beats) {
  return beats.slice(1).map((beat, i) => Math.sign(getTabBeatMidi(beat) - getTabBeatMidi(beats[i])));
}

function replaceTabNotes(beats, changes) {
  return beats.map((beat, i) => (changes[i] ? { ...beat, notes: [changes[i]] } : beat));
}

function setTabDurations(beats, durations) {
  let at = 0;
  return beats.map((beat, i) => {
    const next = { ...beat, at, dur: durations[i] };
    at += durations[i];
    return next;
  });
}

function getTabFretSpan(beats) {
  const frets = beats.map(beat => beat.notes[0].f).filter(f => f > 0);
  return frets.length ? Math.max(...frets) - Math.min(...frets) : 0;
}

/** Bünde, in denen eine falsche Zahl liegen darf: die Lage der Phrase */
function getTabFretWindow(phrase) {
  const frets = phrase.beats.map(beat => beat.notes[0].f);
  const { maxFret } = TAB_PHRASE_RULES[phrase.level];
  return Math.min(...frets) > maxFret ? [Math.min(...frets), Math.min(...frets) + TAB_PHRASE_MAX_SPAN] : [0, maxFret];
}

/** Spielbar und ohne Tonwiederholung, sonst fiele die falsche Antwort schon beim Hinsehen auf */
function isPlausibleTab(beats) {
  return getTabFretSpan(beats) <= TAB_PHRASE_MAX_SPAN && getTabSteps(beats).every(step => step !== 0);
}

// ---------- Falsche Antworten ----------
// Eine Abweichung: { kind, marks: [Schläge], notes?: { Schlag: Note }, durations?: [Dauern] }

/** Eine Zahl liegt 1 bis 2 Bünde daneben */
function listTabFretErrors(phrase) {
  const [from, to] = getTabFretWindow(phrase);
  const errors = [];
  for (let i = 1; i < phrase.beats.length; i++) {
    const { s, f } = phrase.beats[i].notes[0];
    for (const delta of [-2, -1, 1, 2]) {
      if (f + delta >= from && f + delta <= to) errors.push({ kind: "fret", marks: [i], notes: { [i]: { s, f: f + delta } } });
    }
  }
  return errors;
}

/** Zwei benachbarte Töne sind vertauscht */
function listTabSwapErrors(phrase) {
  const errors = [];
  for (let i = 1; i < phrase.beats.length - 1; i++) {
    errors.push({ kind: "swap", marks: [i, i + 1], notes: { [i]: phrase.beats[i + 1].notes[0], [i + 1]: phrase.beats[i].notes[0] } });
  }
  return errors;
}

/** Eine Zahl liegt auf der anderen Seite ihres Vorgängers: Der Schritt dorthin läuft in die falsche Richtung */
function listTabContourErrors(phrase, source = phrase.beats) {
  const [from, to] = getTabFretWindow(phrase);
  const used = phrase.beats.map(beat => beat.notes[0].s);
  const steps = getTabSteps(source);
  const errors = [];
  for (let i = 1; i < source.length; i++) {
    for (let s = Math.max(0, Math.min(...used) - 1); s <= Math.min(getTabTopString(phrase), Math.max(...used) + 1); s++) {
      for (let f = from; f <= to; f++) {
        const notes = { [i]: { s, f } };
        const beats = replaceTabNotes(source, notes);
        const distance = Math.abs(getTabBeatMidi(beats[i]) - getTabBeatMidi(beats[i - 1]));
        if (getTabSteps(beats)[i - 1] === -steps[i - 1] && distance >= 2 && distance <= 7) errors.push({ kind: "contour", marks: [i], notes });
      }
    }
  }
  return errors;
}

/** Ein Achtelpaar rückt auf eine benachbarte Zählzeit. Die Zahlen bleiben gleich. */
function listTabRhythmErrors(phrase) {
  const cells = []; // je Zählzeit die Dauern
  for (let i = 0; i < phrase.beats.length; i += cells[cells.length - 1].length) {
    cells.push(phrase.beats[i].dur === 6 ? [6, 6] : [12]);
  }
  const errors = [];
  for (let c = 0; c < cells.length - 1; c++) {
    if (cells[c].length === cells[c + 1].length) continue;
    const swapped = cells.slice();
    [swapped[c], swapped[c + 1]] = [cells[c + 1], cells[c]];
    const first = cells.slice(0, c).flat().length;
    errors.push({ kind: "rhythm", marks: [first, first + 1, first + 2], durations: swapped.flat() });
  }
  return errors;
}

function applyTabErrors(phrase, errors) {
  let beats = phrase.beats.slice();
  errors.forEach(({ notes, durations }) => {
    if (notes) beats = replaceTabNotes(beats, notes);
    if (durations) beats = setTabDurations(beats, durations);
  });
  return { beats, errors };
}

/**
 * Alle Dreiergruppen einer Phrase aus Stufe 1 bis 3: [{ share, sets: [[richtig, falsch, falsch]] }].
 * Wären die falschen Tabs immer zwei einzelne Abweichungen, stünde an jeder Stelle zweimal die richtige Zahl, und man
 * fände die Lösung durch Vergleichen, ohne hinzuhören. Deshalb steht nur in einem Drittel der Fälle die richtige
 * Antwort in der Mitte (p und q einzeln), sonst eine falsche (p neben p und q). In Stufe 2 unterscheiden sich
 * oft alle drei an derselben Stelle.
 */
function listTabOptionSets(phrase) {
  const right = applyTabErrors(phrase, []);
  const withErrors = (...errors) => applyTabErrors(phrase, errors);
  const spot = error => error.marks[0];
  // In Stufe 1 entscheidet allein der Verlauf, er ist in allen drei Tabs verschieden
  const compareKey = ({ beats }) => (phrase.level === 1 ? getTabSteps(beats).join() : getTabSoundKey(beats));
  const isFair = set => set.every(option => isPlausibleTab(option.beats)) && new Set(set.map(compareKey)).size === 3;
  const groups = [];
  if (phrase.level === 1) {
    const errors = listTabContourErrors(phrase);
    groups.push(
      { share: 1, sets: errors.flatMap(p => errors.filter(q => spot(q) > spot(p)).map(q => [right, withErrors(p), withErrors(q)])) },
      { share: 2, sets: errors.flatMap(p => listTabContourErrors(phrase, withErrors(p).beats)
        .filter(q => spot(q) !== spot(p)).map(q => [right, withErrors(p), withErrors(p, q)])) }
    );
  } else {
    const frets = listTabFretErrors(phrase);
    const others = phrase.level === 2 ? listTabSwapErrors(phrase) : listTabRhythmErrors(phrase);
    const pairs = frets.flatMap(p => others.filter(q => q.durations || !q.marks.includes(spot(p))).map(q => [p, q]));
    groups.push(
      { share: 1, sets: pairs.map(([p, q]) => [right, withErrors(p), withErrors(q)]) },
      { share: 1, sets: pairs.map(([p, q]) => [right, withErrors(p), withErrors(p, q)]) },
      { share: 1, sets: pairs.map(([p, q]) => [right, withErrors(q), withErrors(p, q)]) }
    );
    if (phrase.level === 2) {
      groups.push({
        share: 3,
        sets: frets.flatMap((p, i) => frets.slice(i + 1).filter(q => spot(q) === spot(p)).map(q => [right, withErrors(p), withErrors(q)]))
      });
    }
  }
  return groups.map(({ share, sets }) => ({ share, sets: sets.filter(isFair) }));
}

/** Eine zufällige Dreiergruppe: [richtig, falsch, falsch], jeweils { beats, errors } */
function pickTabOptionSet(phrase, allGroups = listTabOptionSets(phrase)) {
  const groups = allGroups.filter(group => group.sets.length);
  let roll = Math.random() * groups.reduce((sum, group) => sum + group.share, 0);
  const group = groups.find(({ share }) => (roll -= share) < 0) || groups[groups.length - 1];
  return group.sets[Math.floor(Math.random() * group.sets.length)];
}

/** Stufe 4: Tabs mit einer falschen Zahl, im falschen Bund oder auf der falschen Saite. Der erste Ton stimmt immer. */
function listTabMistakes(phrase) {
  const wrongString = phrase.beats.flatMap((beat, i) => {
    const { s, f } = beat.notes[0];
    return i === 0 ? [] : [s - 1, s + 1].filter(other => other >= 0 && other <= getTabTopString(phrase))
      .map(other => ({ kind: "string", marks: [i], notes: { [i]: { s: other, f } } }));
  });
  return [...listTabFretErrors(phrase), ...wrongString]
    .map(error => applyTabErrors(phrase, [error]))
    .filter(({ beats }) => isPlausibleTab(beats));
}

/** Prüft eine Phrase samt aller falschen Antworten. Rückgabe: Liste der Probleme, leer = in Ordnung */
function validateTabPhrase(phrase) {
  const problems = [];
  const rules = TAB_PHRASE_RULES[phrase?.level];
  if (!rules || !Array.isArray(phrase.beats) || !phrase.beats.length) return ["Stufe oder Schläge fehlen"];
  const { strings } = TAB_INSTRUMENTS[phrase.instrument];
  let at = 0;
  phrase.beats.forEach((beat, i) => {
    const { s, f } = beat.notes?.[0] || {};
    if (beat.notes?.length !== 1) problems.push(`Schlag ${i + 1}: nicht genau ein Ton`);
    if (!Number.isInteger(s) || !strings[s]) problems.push(`Schlag ${i + 1}: Saite ${s}`);
    if (!Number.isInteger(f) || f < 0 || f > 9) problems.push(`Schlag ${i + 1}: Bund ${f}`);
    if (beat.at !== at) problems.push(`Schlag ${i + 1}: beginnt bei ${beat.at} statt ${at}`);
    if (beat.dur !== 6 && beat.dur !== 12) problems.push(`Schlag ${i + 1}: Dauer ${beat.dur}`);
    at += beat.dur;
  });
  if (problems.length) return problems;

  const [min, max] = rules.notes;
  if (phrase.beats.length < min || phrase.beats.length > max) problems.push(`${phrase.beats.length} Töne statt ${min} bis ${max}`);
  if (!isPlausibleTab(phrase.beats)) problems.push("mehr als vier Bünde oder ein Ton zweimal nacheinander");
  const [from, to] = getTabFretWindow(phrase);
  if (phrase.beats.some(({ notes: [{ f }] }) => f < from || f > to)) problems.push(`Bünde außerhalb von ${from} bis ${to}`);
  if (phrase.level === 1 && new Set(phrase.beats.map(beat => beat.notes[0].s)).size > 2) problems.push("mehr als zwei Saiten");
  if (phrase.level < 3 && phrase.beats.some(beat => beat.dur !== 12)) problems.push("Rhythmus vor Stufe 3");
  if (phrase.level === 3) {
    if (at !== TAB_PHRASE_BAR_TICKS) problems.push(`Takt dauert ${at} statt ${TAB_PHRASE_BAR_TICKS}`);
    let ticks = 0;
    phrase.beats.forEach((beat, i) => {
      if (beat.dur === 6 && ticks % 12 === 0 && phrase.beats[i + 1]?.dur !== 6) problems.push(`Schlag ${i + 1}: einzelne Achtel`);
      ticks += beat.dur;
    });
  }

  if (problems.length) return problems;

  const startKey = JSON.stringify(phrase.beats[0].notes[0]);
  listTabOptionSets(phrase).forEach(({ sets }, i) => {
    if (!sets.length) problems.push(`Gruppe ${i + 1}: keine falschen Antworten`);
    sets.forEach(set => {
      if (set.some(({ beats }) => JSON.stringify(beats[0].notes[0]) !== startKey)) problems.push(`Gruppe ${i + 1}: anderer Startton`);
      if (new Set(set.map(({ beats }) => getTabSoundKey(beats))).size !== 3) problems.push(`Gruppe ${i + 1}: zwei Antworten klingen gleich`);
    });
  });
  if (phrase.level === 2) {
    const spots = new Set(listTabMistakes(phrase).map(({ errors: [{ marks: [i] }] }) => i));
    for (let i = 1; i < phrase.beats.length; i++) if (!spots.has(i)) problems.push(`Ton ${i + 1}: kein Fehler für Stufe 4`);
  }
  return [...new Set(problems)];
}
