/**
 * Lauscher • Klingende Antwort für Melodien: Die gelöste Melodie erklingt einmal ganz, mit leiser Begleitung und in einem Zug.
 * Melodien entstehen zufällig, deshalb sucht harmonizeMelody zu jeder passende Akkorde. Endet sie offen (Re, Fa, La, Ti), geht
 * sie danach noch einen Schritt nach Hause. Auswahl und Ablauf stehen in js/musical-moments.js, hier nur Tonsatz und Vortrag.
 */
"use strict";

const MELODY_ECHO_ENABLED = true;

// Tempo in Sekunden: Der letzte Ton soll nach rund 3,6 s da sein, aber kein Schlag schneller als in der Aufgabe und kein Ton gehetzt
const MELODY_ECHO_TARGET_SEC = 3.6;
const MELODY_ECHO_MAX_BEAT_SEC = 0.6;
const MELODY_ECHO_MIN_NOTE_SEC = 0.19;
const MELODY_ECHO_REST_SEC = 0.8;             // so lange steht der Schlussakkord, bevor alles gemeinsam ausklingt
const MELODY_ECHO_FIGURE_MIN_SEC = 0.24;      // Begleitung nie dichter als eine Achtel
const MELODY_ECHO_CHORD_MIN_SEC = 0.5;        // und kein Akkord kürzer als das

/**
 * Akkorde je Tongeschlecht in Halbtönen über dem Grundton. tension = Preis der Töne, die nicht zum Akkord gehören, sonst 1.
 * Reiben sie einen Halbton über einem Akkordton (Fa über Mi, Do über Ti), sind sie teuer; Septimen und Sexten sind mild.
 */
const MELODY_ECHO_CHORDS = Object.freeze({
  major: {
    I: { pcs: [0, 4, 7], tension: { 5: 1.7, 9: .6, 11: 1.4, 2: .8 } },
    ii: { pcs: [2, 5, 9], tension: { 0: .4, 4: .9, 7: .8, 11: 1.4 } },
    IV: { pcs: [5, 9, 0], tension: { 2: .5, 4: .9, 7: .7, 11: 1.5 } },
    V: { pcs: [7, 11, 2], seventh: 5, tension: { 5: .25, 0: 1.7, 4: 1, 9: .9 } },
    vi: { pcs: [9, 0, 4], tension: { 7: .5, 2: .8, 5: 1.6, 11: 1 } }
  },
  minor: {
    i: { pcs: [0, 3, 7], tension: { 8: 1.7, 5: 1.1, 10: .6, 2: .8, 11: 1.4 } },
    iv: { pcs: [5, 8, 0], tension: { 3: .5, 2: .6, 7: 1.2, 10: .8, 11: 1.7 } },
    V: { pcs: [7, 11, 2], seventh: 5, tension: { 5: .25, 8: .8, 0: 1.7, 3: 1.5, 10: 2 } },
    VI: { pcs: [8, 0, 3], tension: { 7: .9, 5: .6, 10: .7, 2: 1.2, 11: 1.8 } },
    VII: { pcs: [10, 2, 5], tension: { 0: .8, 3: 1.5, 7: .6, 8: .7, 11: 2.4 } }
  }
});
const MELODY_ECHO_START_COST = Object.freeze({ I: 0, i: 0, vi: .9, IV: .9, iv: .9, VI: .9, ii: 1.2, V: 1.1, VII: 1.4 });
// Wie gern ein Akkord auf den vorigen folgt, 0 = sehr gern. Fehlende Wege kosten 1,6
const MELODY_ECHO_MOVES = Object.freeze({
  I: { ii: .2, IV: .1, V: .2, vi: .3 },
  ii: { V: 0, vi: 1.2, I: 1.2, IV: 1 },
  IV: { V: .1, I: .3, ii: .4, vi: 1 },
  V: { I: 0, vi: .5 },
  vi: { ii: .1, IV: .1, V: .4, I: 1 },
  i: { iv: .1, V: .2, VI: .2, VII: .4 },
  iv: { V: 0, i: .3, VII: .3, VI: 1 },
  VI: { iv: .1, VII: .2, V: .3, i: 1 },
  VII: { i: .1, VI: .4, V: 1.4 }
});

/** Offene Schlüsse: Akkord unter dem letzten Ton und der Schritt nach Hause, je Stufe in Halbtönen */
const MELODY_ECHO_LANDINGS = Object.freeze({
  2: { chord: "V", step: -2 }, 5: { chord: "V", step: { major: -1, minor: -2 } },
  8: { chord: { major: "V", minor: "iv" }, step: -1 }, 9: { chord: "IV", step: -2 },
  10: { chord: "VII", step: 2 }, 11: { chord: "V", step: 1 }
});

/** Drei Begleitungen im Wechsel: fließend gebrochene Akkorde, liegende Akkorde, Bass und Akkord wie ein ruhiger Tanz */
const MELODY_ECHO_FIGURES = Object.freeze(["flow", "hymn", "lilt"]);

// Lautstärke der Begleitung neben der Melodie (1). Gemessen: im Ganzen rund 6 dB darunter
const MELODY_ECHO_LEVELS = Object.freeze({ bass: .5, inner: .4 });

const MELODY_ECHO_BASS_RANGE = Object.freeze([33, 50]);   // unter F2 nur, wo oben kein Platz ist
const MELODY_ECHO_INNER_RANGE = Object.freeze([47, 63]);

/** Tempo einer Melodie in Sekunden je Schlag. taskBeatSec = Tempo der Aufgabe */
function getMelodyEchoBeatSec(notes, taskBeatSec) {
  const lastBeat = notes[notes.length - 1].beat;
  const shortest = notes.reduce((min, note, i) => (i ? Math.min(min, note.beat - notes[i - 1].beat) : min), Infinity);
  const slowest = Math.min(MELODY_ECHO_MAX_BEAT_SEC, taskBeatSec);
  return Math.max(MELODY_ECHO_MIN_NOTE_SEC / shortest, Math.min(slowest, MELODY_ECHO_TARGET_SEC / lastBeat));
}

/**
 * Sucht je Schlag den Akkord, der am besten zur Melodie und zum vorigen passt (kürzester Weg durch alle Möglichkeiten).
 * Gewechselt wird am liebsten auf der Eins, nie schneller als MELODY_ECHO_CHORD_MIN_SEC. Liefert [{ from, to, key }] in Schlägen.
 */
function harmonizeMelody(notes, { tonicPc, minor, beatsPerBar, beatSec, lastKey, random }) {
  const chords = MELODY_ECHO_CHORDS[minor ? "minor" : "major"];
  const keys = Object.keys(chords);
  const last = notes[notes.length - 1];
  const beats = Math.floor(last.beat + 1e-6) + 1;
  // Der letzte Akkord beginnt mit dem letzten Ton, auch wenn der auf eine unbetonte Zeit fällt
  const lastStart = Math.round(last.beat * 12) / 12;
  const starts = Array.from({ length: beats }, (_, b) => b).filter(b => b < lastStart - 1e-6);

  const costOf = (key, from, to) => notes.reduce((sum, note) => {
    if (note.beat >= to - 1e-6 || note.beat + note.beats <= from + 1e-6) return sum;
    const pc = normalizePitchClass(note.midi - tonicPc);
    const chord = chords[key];
    const starting = note.beat >= from - 1e-6;
    const onBeat = starting && Math.abs(note.beat - Math.round(note.beat)) < 0.01;
    const weight = (starting ? (onBeat ? 1.6 : .6) : .8) * Math.min(1.4, .5 + (Math.min(to, note.beat + note.beats) - Math.max(from, note.beat)) * beatSec);
    if (chord.pcs.includes(pc)) return sum - (starting ? .12 : 0);
    return sum + (chord.tension[pc] ?? 1) * weight;
  }, 0);
  const changeCost = b => {
    if (b % beatsPerBar === 0) return 0;
    const sinceBar = (b % beatsPerBar) * beatSec;
    const untilBar = (beatsPerBar - (b % beatsPerBar)) * beatSec;
    if (Math.min(sinceBar, untilBar) < MELODY_ECHO_CHORD_MIN_SEC - 1e-6) return 6;
    return b % beatsPerBar === beatsPerBar / 2 ? .5 : 1.3;
  };
  const wobble = keys.map(() => random.next() * .3);

  let paths = keys.map((key, k) => ({ key, cost: MELODY_ECHO_START_COST[key] + costOf(key, 0, Math.min(1, lastStart)) + wobble[k], way: [key] }));
  starts.slice(1).forEach(b => {
    paths = keys.map((key, k) => {
      const best = paths.reduce((min, path) => {
        const move = path.key === key ? (b % beatsPerBar === 0 ? .35 : 0) : (MELODY_ECHO_MOVES[path.key][key] ?? 1.6) + changeCost(b) + wobble[k];
        return !min || path.cost + move < min.cost ? { cost: path.cost + move, way: path.way } : min;
      }, null);
      return { key, cost: best.cost + costOf(key, b, Math.min(b + 1, lastStart)), way: [...best.way, key] };
    });
  });
  // Vor dem Schlussakkord möglichst ein anderer Akkord, am liebsten die Dominante
  const way = paths.reduce((min, path) => {
    const cost = path.cost + (path.key === lastKey ? 1.1 : (MELODY_ECHO_MOVES[path.key][lastKey] ?? 1.6) * 1.5);
    return !min || cost < min.cost ? { cost, way: path.way } : min;
  }, null).way;

  const windows = [];
  starts.forEach((from, i) => {
    const prev = windows[windows.length - 1];
    const to = Math.min(from + 1, lastStart);
    if (prev && prev.key === way[i] && from % beatsPerBar !== 0) prev.to = to;
    else windows.push({ from, to, key: way[i] });
  });
  return [...windows, { from: lastStart, to: lastStart + last.beats, key: lastKey }];
}

/**
 * Lage der Begleitung: Bass und zwei Mittelstimmen, gemeinsam gewählt. Sie bewegen sich wenig, bleiben unter der Melodie, und
 * jeder Akkord hat seine Terz, in den Mittelstimmen oder in der Melodie.
 */
function voiceMelodyEcho(windows, notes, { tonicPc, minor }) {
  const chords = MELODY_ECHO_CHORDS[minor ? "minor" : "major"];
  const pcOf = midi => normalizePitchClass(midi - tonicPc);
  let prev = null;
  return windows.map((win, w) => {
    const chord = chords[win.key];
    const [root, third] = chord.pcs;
    const sounding = notes.filter(note => note.beat < win.to - 1e-6 && note.beat + note.beats > win.from + 1e-6);
    const low = Math.min(...(sounding.length ? sounding : notes).map(note => note.midi));
    const melodyPcs = new Set(sounding.map(note => pcOf(note.midi)));
    const next = windows[w + 1]?.key;
    const goesHome = chord.seventh !== undefined && (next === "I" || next === "i");
    const isEdge = w === 0 || w === windows.length - 1;

    // Bass: Grundton, unterwegs auch einmal die Terz, wenn die Linie dadurch ruhiger läuft
    const bassTop = Math.min(MELODY_ECHO_BASS_RANGE[1], low - 5);
    const basses = [];
    for (let midi = Math.min(MELODY_ECHO_BASS_RANGE[0], bassTop - 11); midi <= bassTop; midi++) {
      const inverted = pcOf(midi) === third;
      if (pcOf(midi) !== root && (!inverted || isEdge)) continue;
      const leap = prev ? Math.abs(midi - prev.bass) : Math.abs(midi - 43) * .5;
      basses.push({ midi, inverted, cost: Math.min(leap, 7) * .8 + Math.max(0, leap - 7) * .25 + (inverted ? 4 : 0) + (midi > 48 ? 1 : 0) + Math.max(0, 41 - midi) * .4 });
    }

    // Mittelstimmen: die Septime nur auf dem Weg nach Hause
    const pool = goesHome ? [...chord.pcs, chord.seventh] : chord.pcs;
    const top = Math.min(MELODY_ECHO_INNER_RANGE[1], low - 2);
    let best = null;
    const consider = (bass, voices, cost) => {
      const pcs = voices.map(pcOf);
      const leading = win.key === "V" ? third : -1;
      const leadingCount = pcs.filter(pc => pc === leading).length + (melodyPcs.has(leading) ? 1 : 0) + (bass.inverted && root === 7 ? 1 : 0);
      const total = cost + bass.cost + (pcs.includes(third) || melodyPcs.has(third) || bass.inverted ? 0 : (w === windows.length - 1 ? 24 : 12))
        + Math.max(0, leadingCount - 1) * 6 + (bass.inverted && pcs.includes(third) ? 3 : 0)
        + (goesHome && pcs.includes(chord.seventh) && !melodyPcs.has(chord.seventh) ? -1.5 : 0) + Math.max(0, voices[0] - bass.midi - 14) * .8;
      if (!best || total < best.total) best = { total, bass: bass.midi, voices };
    };
    basses.forEach(bass => {
      const tones = [];
      for (let midi = Math.max(bass.midi + 5, Math.min(MELODY_ECHO_INNER_RANGE[0], top - 9)); midi <= top; midi++) {
        if (pool.includes(pcOf(midi))) tones.push(midi);
      }
      tones.forEach((a, i) => {
        consider(bass, [a], 12);
        tones.slice(i + 1).forEach(b => {
          if (b - a < 3 || b - a > 9 || pcOf(a) === pcOf(b) || (a < 50 && b - a < 5)) return;
          const from = prev?.voices.length === 2 ? prev.voices : [52, 58];
          consider(bass, [a, b], (Math.abs(a - from[0]) + Math.abs(b - from[1])) * (prev ? 1 : .6));
        });
      });
      if (!tones.length) consider(bass, [], 8);
    });
    prev = best || { bass: getHighestMidiOfPc(normalizePitchClass(tonicPc + root), low - 3), voices: [] };
    return { ...win, bass: prev.bass, voices: prev.voices };
  });
}

/** Zeitachse: Schläge → Sekunden. Das Tempo fließt zur Mitte hin und gibt am Ende nach, eng wird es nirgends */
function createMelodyEchoClock(lastBeat, beatSec, { random, shape }) {
  const lean = 1 + random.spread(.012);
  const keys = shape || [[0, 1.05], [.35, .98], [.7, .99], [.86, 1.07], [1, 1.2]];
  const grid = 1 / 12;
  const times = [0];
  for (let i = 0; i * grid < lastBeat + 4; i++) {
    times.push(times[i] + grid * beatSec * lean * PERFORMANCE_TOOLS.curve(keys, (i + .5) * grid / Math.max(1, lastBeat)));
  }
  return beat => {
    const at = Math.max(0, beat / grid);
    const i = Math.min(times.length - 2, Math.floor(at + 1e-6));
    return times[i] + (times[i + 1] - times[i]) * (at - i);
  };
}

/** Einsätze der Begleitfigur in einem Akkord: [Schlag, Töne] */
function getMelodyEchoFigure(win, figure, { beatSec, compound }) {
  const { bass, voices } = win;
  const [mid, top] = voices;
  const length = win.to - win.from;
  const full = [[win.from, [bass, ...voices]]];
  if (figure === "hymn" || !voices.length || length * beatSec < 2 * MELODY_ECHO_FIGURE_MIN_SEC) return full;
  const division = compound ? 3 : 2;
  const unit = beatSec / division >= MELODY_ECHO_FIGURE_MIN_SEC ? 1 / division : 1;
  const count = Math.floor(length / unit + 1e-6);
  if (count < 2) return full;
  const at = i => win.from + i * unit;
  // Unter tiefen Melodien ist nur Platz für eine Mittelstimme, die soll nicht pochen
  if (voices.length < 2) return [[win.from, [bass]], [at(1), voices]];
  if (figure === "lilt") {
    // Bass auf die schwere Zeit, der Akkord einmal danach (im Dreier zweimal)
    const step = Math.max(1, Math.round(1 / unit));
    const hits = [];
    for (let i = step; i < count; i += step) hits.push(i);
    if (!hits.length) return full;
    const kept = hits.length === 3 ? [hits[0], hits[2]] : hits.slice(0, 2);
    return [[win.from, [bass]], ...kept.map(i => [at(i), voices])];
  }
  if (count === 2) return [[win.from, [bass]], [at(1), voices]];
  const wave = [mid, top, mid, top];
  return Array.from({ length: count }, (_, i) => {
    const inBar = i % (count >= 8 ? 4 : Math.min(count, 6));
    return [at(i), inBar === 0 ? [i ? bass + (voices[0] - bass > 12 ? 12 : 0) : bass] : [wave[(inBar - 1) % wave.length]]];
  });
}

/**
 * Eine Melodie mit Begleitung: { events, endSec, steps, windows, finalBeat }; steps = Einsätze der Aufgabentöne.
 * notes = [{ midi, beat, beats }]; dynamics = [Anfang, Ende] in dB, wenn die Aufgabe eine Lautstärke hatte; staccato = kurze Töne.
 */
function buildMelodyEcho(notes, { tonicPc, minor = false, beatsPerBar = 4, compound = false, taskBeatSec = .6, fullness = 0,
  figure = "flow", random = PERFORMANCE_TOOLS.createRandom(Math.random()), dynamics = null, staccato = false, legato = false, tempo = null }) {
  const { db, clamp } = PERFORMANCE_TOOLS;
  const mode = minor ? "minor" : "major";
  const home = minor ? "i" : "I";
  const last = notes[notes.length - 1];
  const beatSec = getMelodyEchoBeatSec(notes, taskBeatSec);
  const landing = MELODY_ECHO_LANDINGS[normalizePitchClass(last.midi - tonicPc)];
  const pickMode = value => (value !== null && typeof value === "object" ? value[mode] : value);
  const lastKey = landing ? pickMode(landing.chord) : home;

  let line = notes.map((note, i) => ({ ...note, beats: i < notes.length - 1 ? Math.min(note.beats, notes[i + 1].beat - note.beat) : note.beats }));
  if (landing) {
    // Der letzte Ton steht, bis der Schritt nach Hause folgt: rund eine halbe bis ganze Sekunde, auf einem vollen Schlag
    const wait = Math.max(1, Math.min(Math.round(last.beats) || 1, Math.floor(1 / beatSec) || 1));
    const homeBeat = Math.ceil(last.beat + wait - 1e-6);
    line = line.map((note, i) => (i === line.length - 1 ? { ...note, beats: homeBeat - note.beat } : note));
    line.push({ midi: last.midi + pickMode(landing.step), beat: homeBeat, beats: 2, home: true });
  }
  const finalBeat = line[line.length - 1].beat;
  let windows = harmonizeMelody(line.slice(0, notes.length), { tonicPc, minor, beatsPerBar, beatSec, lastKey, random });
  if (landing) {
    windows[windows.length - 1].to = finalBeat;
    windows.push({ from: finalBeat, to: finalBeat + 2, key: home });
  }
  windows = voiceMelodyEcho(windows, line, { tonicPc, minor });

  const clock = createMelodyEchoClock(finalBeat, beatSec, { random, shape: tempo });
  const endSec = clock(finalBeat) + MELODY_ECHO_REST_SEC;
  const score = createEchoScore(endSec);

  // Melodie: ein Bogen zum höchsten Ton in der zweiten Hälfte, schwere Zeiten etwas deutlicher, der Schluss gibt nach
  const peak = line.reduce((best, note) => (note.midi + (note.beat > finalBeat * .3 ? 2 : 0) > best.midi + (best.beat > finalBeat * .3 ? 2 : 0) ? note : best));
  const peakAt = clamp(finalBeat ? peak.beat / finalBeat : 0, .35, .8);
  const melodyDbAt = beat => {
    const x = finalBeat ? beat / finalBeat : 0;
    return dynamics ? dynamics[0] + (dynamics[1] - dynamics[0]) * x : PERFORMANCE_TOOLS.curve([[0, -1.5], [peakAt, 1.2], [1, -1.7]], x);
  };
  line.forEach((note, i) => {
    const at = clock(note.beat);
    const inBar = note.beat % beatsPerBar;
    const accent = inBar < .01 ? .5 : (Math.abs(note.beat - Math.round(note.beat)) < .01 ? 0 : -.6);
    const velocity = clamp(.67 * db(melodyDbAt(note.beat) + accent + random.spread(.25)), .46, .9);
    const isLast = i === line.length - 1;
    const until = isLast ? endSec : clock(note.beat + note.beats);
    const shorten = staccato && !isLast ? (until - at) * .45 : 0;
    score.add(at, [note.midi], velocity, isLast ? endSec : until - shorten);
    if (!isLast && (staccato || legato)) score.events[score.events.length - 1].releaseSec = staccato ? .09 : .2;
  });

  // Begleitung: leise, folgt der Melodie im Bogen und kommt einen Hauch später
  const isFinal = win => win.from >= finalBeat - 1e-6;
  const softly = beat => 1 + .12 * clamp(melodyDbAt(beat) / 2, -1, 1);
  windows.forEach(win => {
    if (isFinal(win)) {
      const deep = fullness >= 3 && win.bass >= ECHO_BASS_OCTAVE_MIN_MIDI ? [win.bass - 12] : [];
      const above = getMelodyEchoCrown(line[line.length - 1].midi, { tonicPc, minor, fullness });
      [...deep, win.bass, ...win.voices, ...above].forEach((midi, i, all) => {
        const strum = Math.min(ECHO_STRUM_SEC, ECHO_STRUM_MAX_SEC / Math.max(1, all.length - 1));
        score.add(clock(finalBeat) + .012 + i * strum, [midi], ECHO_VELOCITY.left);
        score.events[score.events.length - 1].level = MELODY_ECHO_LEVELS[i < deep.length + 1 ? "bass" : "inner"];
      });
      return;
    }
    const until = clock(win.to);
    getMelodyEchoFigure(win, figure, { beatSec, compound }).forEach(([beat, tones], i) => {
      const delay = .01 + Math.abs(random.spread(.004));
      tones.forEach((midi, k) => {
        score.add(clock(beat) + delay + k * .012, [midi], ECHO_VELOCITY.left, until);
        const base = MELODY_ECHO_LEVELS[midi === win.bass ? "bass" : "inner"];
        score.events[score.events.length - 1].level = clamp(base * softly(beat) * (i && midi !== win.bass ? .92 : 1), .2, 1);
      });
    });
  });
  return {
    events: score.events.sort((a, b) => a.at - b.at), endSec, windows, finalBeat,
    steps: notes.map((note, index) => ({ at: clock(note.beat), index }))
  };
}

/** Eine Serie macht den Schlussakkord voller: ein oder zwei Akkordtöne über der Melodie, im selben Griff */
function getMelodyEchoCrown(topMidi, { tonicPc, minor, fullness }) {
  if (!fullness) return [];
  const pcs = MELODY_ECHO_CHORDS[minor ? "minor" : "major"][minor ? "i" : "I"].pcs;
  const crown = [];
  for (let midi = topMidi + 3; midi <= Math.min(ECHO_RUN_MAX_MIDI_FULL, topMidi + 12) && crown.length < Math.min(2, fullness); midi++) {
    if (pcs.includes(normalizePitchClass(midi - tonicPc))) crown.push(midi);
  }
  return crown;
}

// ---------- Übungen ----------
let recentMelodyFigures = [];

/** Begleitung im Wechsel: nie zweimal dieselbe hintereinander */
function pickMelodyEchoFigure() {
  const rested = MELODY_ECHO_FIGURES.filter(figure => figure !== recentMelodyFigures[recentMelodyFigures.length - 1]);
  const figure = rested[Math.floor(Math.random() * rested.length)];
  recentMelodyFigures = [...recentMelodyFigures, figure].slice(-1);
  return figure;
}

function getTaskBeatSec() {
  return 60 / (state.activeBpm || 90);
}

/** Hook „successEcho“ der Melodie-Phrasen: Töne und Rhythmus genau wie in der Aufgabe */
function buildMelodyPhraseSuccessEcho(ex, { fullness = 0, pickFigure = pickMelodyEchoFigure, random } = {}) {
  if (!MELODY_ECHO_ENABLED || ex?.type !== "melody" || !(ex.melodySlots?.length > 1)) return null;
  const notes = ex.melodySlots.map(slot => ({ midi: slot.playedMidi, beat: slot.beatOffset, beats: slot.durationBeats }));
  const echo = buildMelodyEcho(notes, {
    tonicPc: normalizePitchClass(ex.rootMidi), minor: ex.tonality === "minor", beatsPerBar: ex.beatsPerBar,
    compound: ex.meterKey === "6/8", taskBeatSec: getTaskBeatSec(), fullness, figure: pickFigure(), random
  });
  return { ...echo, caption: tf("Mit Begleitung in {key}", "With accompaniment in {key}", { key: getKeyDisplayName(ex.keyCode, ex.tonality) }) };
}

/** Acht gleichmäßige Töne: Der vorletzte verweilt, damit der letzte auf der Eins ankommt. Vier Töne füllen einen Takt */
function getListeningPhraseNotes(degrees, root, scale) {
  return degrees.map((degree, i) => {
    const beat = i === 7 ? 8 : i;
    return { midi: root + scale[degree], beat, beats: i === 6 ? 2 : 1 };
  });
}

/** Klangliche Eigenschaft der Aufgabe: Sie bleibt hörbar, aber milder, und am Ende wird es immer ruhig */
const LISTENING_ECHO_SHADES = Object.freeze({
  loud: { dynamics: [-3.2, 1.6] }, soft: { dynamics: [1.8, -3.2] },
  fast: { tempo: [[0, 1.3], [.5, 1.02], [.75, .9], [.9, 1.05], [1, 1.2]] },
  slow: { tempo: [[0, .9], [.4, .98], [.75, 1.16], [1, 1.36]] },
  staccato: { staccato: true, figure: "hymn" }, legato: { legato: true, figure: "flow" }
});

/** Hook „successEcho“ für Fehlerhören, musikalische Merkmale und zwei Hörfragen: die richtige Fassung der Phrase, einmal ganz */
function buildListeningPhraseSuccessEcho(ex, { fullness = 0, pickFigure = pickMelodyEchoFigure, random } = {}) {
  if (!MELODY_ECHO_ENABLED || !MELODY_LISTENING_MODES.includes(ex?.type) || !(ex.degrees?.length > 1) || !Number.isFinite(ex.root)) return null;
  const key = ex.reviewKey;
  return buildShadedPhraseEcho(ex.degrees, ex.root, key === "minor", [key], { fullness, pickFigure, random });
}

function buildShadedPhraseEcho(degrees, root, minor, traits, { fullness, pickFigure, random }) {
  const shade = Object.assign({}, ...traits.map(trait => LISTENING_ECHO_SHADES[trait] || {}));
  const notes = getListeningPhraseNotes(degrees, root, minor ? NOTATION_SCALE_STEPS.natural : NOTATION_SCALE_STEPS.major);
  const figure = pickFigure();
  return buildMelodyEcho(notes, {
    tonicPc: normalizePitchClass(root), minor, taskBeatSec: .5, fullness, random, ...shade, figure: shade.figure || figure
  });
}

/** Zwei Hörfragen: Bei zwei Teilen klingt nur der zweite nach, die Lösung bleibt danach stehen */
function buildAuralFeaturesSuccessEcho(ex, { fullness = 0, pickFigure = pickMelodyEchoFigure, random } = {}) {
  if (!MELODY_ECHO_ENABLED || ex?.type !== "aural-features" || !(ex.degrees?.length > 1) || !Number.isFinite(ex.root)) return null;
  return buildShadedPhraseEcho(ex.degrees, ex.root, ex.answer.includes("minor"), ex.answer, { fullness, pickFigure, random });
}

registerExerciseMode("melody", { successEcho: buildMelodyPhraseSuccessEcho });
registerExerciseMode(["phrase-errors", "phrase-features"], { successEcho: buildListeningPhraseSuccessEcho });
registerExerciseMode("aural-features", { successEcho: buildAuralFeaturesSuccessEcho });
