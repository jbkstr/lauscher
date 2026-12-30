/**
 * Lauscher • Klingende Antwort für Rhythmen: Der erkannte Takt klingt einmal als kleine Band nach, mit Bass, Akkorden und den
 * leiseren Schlaginstrumenten der Aufgabe, und kommt auf der nächsten Eins zur Ruhe. Bei Diktat und Nachklopfen spielt das
 * Klavier genau den gelösten Rhythmus. Auswahl und Ablauf stehen in js/musical-moments.js, hier nur Tonsatz und Vortrag.
 */
"use strict";

const RHYTHM_ECHO_ENABLED = true;

const RHYTHM_ECHO_REST_SEC = 0.8;             // so lange steht der Schlussakkord, bevor alles gemeinsam ausklingt
const RHYTHM_ECHO_MAX_GROOVE_SEC = 4;         // länger wird der Groove nicht: Von vier Takten klingen dann die letzten zwei
const RHYTHM_ECHO_BEAT_RANGE = Object.freeze([0.5, 0.64]);     // Viertel in Sekunden, im Tempo der Aufgabe, aber nie gehetzt
const RHYTHM_ECHO_MIN_NOTE_SEC = 0.155;        // Sechzehntel im Diktat: Sind welche dabei, wird das Tempo ruhiger
const RHYTHM_ECHO_QUICK_BEATS = 0.4;           // dichter folgt derselbe Ton nicht auf sich selbst
const RHYTHM_ECHO_EIGHTH_RANGE = Object.freeze([0.25, 0.32]);  // Achtel in 6/8 und 7/8

/**
 * Akkordwege nach Hause, notiert in C-Dur und a-Moll: [Bass, drei Oberstimmen]. Je nach Länge des Takts klingen die letzten zwei
 * bis vier Akkorde, dann home. Die Oberstimme bildet eine kleine Linie, deshalb feste Lagen statt gerechneter.
 */
const RHYTHM_ECHO_WAYS = Object.freeze([
  { id: "sunday", chords: [[48, 60, 64, 67], [45, 60, 64, 69], [41, 57, 60, 65], [43, 59, 62, 65]], home: [48, 55, 60, 64] },
  { id: "evening", chords: [[48, 60, 64, 67], [45, 60, 64, 67], [50, 60, 65, 69], [43, 59, 65, 67]], home: [48, 60, 64, 67] },
  { id: "open", chords: [[48, 60, 64, 67], [41, 60, 65, 69], [46, 58, 62, 65], [41, 57, 60, 65]], home: [48, 55, 60, 64] },
  { id: "night", minor: true, chords: [[45, 57, 60, 64], [50, 57, 62, 65], [41, 57, 60, 65], [43, 59, 62, 67]], home: [45, 60, 64, 69] },
  { id: "lantern", minor: true, chords: [[45, 60, 64, 69], [41, 60, 65, 69], [50, 57, 62, 65], [40, 56, 62, 64]], home: [45, 57, 60, 64] }
].map(way => Object.freeze(way)));
const RHYTHM_ECHO_SHIFTS = Object.freeze([-4, 4]);             // Tonart in Halbtönen über oder unter C

/**
 * Taktarten: groups = Betonungsgruppen in Schlägen, bars = Takte bis zum Schluss, perc = [Schlag, Klang, Stärke] je Takt.
 * Auf jede Gruppe kommt ein Basston, die übrigen Schläge bekommen den Akkord. So hört man, wie der Takt gebaut ist.
 */
const RHYTHM_ECHO_METERS = Object.freeze({
  "2/4": { groups: [2], bars: 2, perc: [[0, "kick", .5], [1, "snare", .24]] },
  "3/4": { groups: [3], bars: 2, perc: [[0, "kick", .5], [1, "hat", .24], [2, "hat", .2]] },
  "4/4": { groups: [2, 2], bars: 1, perc: [[0, "kick", .5], [1, "hat", .24], [2, "snare", .24], [3, "hat", .22]] },
  "6/8": { groups: [3, 3], bars: 1, eighths: true, perc: [[0, "kick", .5], [1, "hat", .16], [2, "hat", .18], [3, "snare", .22], [4, "hat", .16], [5, "hat", .18]] },
  "5/4": { groups: [3, 2], bars: 1, perc: [[0, "kick", .5], [1, "hat", .24], [2, "hat", .2], [3, "snare", .26], [4, "hat", .22]] },
  "7/8": { groups: [2, 2, 3], bars: 1, eighths: true, perc: [[0, "kick", .5], [1, "hat", .16], [2, "snare", .22], [3, "hat", .16], [4, "snare", .22], [5, "hat", .16], [6, "hat", .18]] }
});

/**
 * Grooves in Vierteln, je Takt zwei Akkorde (Schlag 1 und 3). bass/comp = [Schlag, Dauer, Stärke, Töne?]: Bass r = Grundton,
 * t = Terz als Schritt zum nächsten Akkord; Akkord ohne Angabe = alle Oberstimmen, sonst deren Nummern.
 */
const RHYTHM_ECHO_GROOVES = Object.freeze({
  march: {
    bass: [[0, .8, 1, "r"], [2, .8, .95, "r"]], comp: [[1, .45, .9], [3, .45, .85]],
    perc: [[0, "kick", .5], [0, "snare", .26], [1, "hat", .2], [2, "kick", .45], [2, "snare", .24], [3, "hat", .2]]
  },
  backbeat: {
    bass: [[0, 1.5, 1, "r"], [1.5, .5, .75, "r"], [2, 2, .95, "r"]], comp: [[0, 1, .85], [1, 1, .8], [2, 1, .85], [3, 1, .78]],
    perc: [[0, "kick", .5], [.5, "hat", .14], [1, "snare", .34], [1.5, "hat", .14], [2, "kick", .46], [2.5, "hat", .14], [3, "snare", .32], [3.5, "hat", .12]]
  },
  syncopation: {
    bass: [[0, 2, 1, "r"], [2, 2, .95, "r"]], comp: [[.5, .5, .95], [1.5, .5, .9], [2.5, .5, .95], [3.5, .5, .82]],
    perc: [[0, "kick", .46], [.5, "clave", .26], [1.5, "clave", .24], [2, "kick", .42], [2.5, "clave", .26], [3.5, "clave", .2]]
  },
  swing: {
    bass: [[0, 1, 1, "r"], [1, 1, .9, "t"], [2, 1, 1, "r"], [3, 1, .9, "t"]], comp: [[0, 1, .85], [5 / 3, .33, .8], [3, .9, .85]],
    perc: [[0, "kick", .3], [0, "hat", .42], [2 / 3, "hat", .22], [1, "hat", .36], [1, "snare", .14], [5 / 3, "hat", .22], [2, "kick", .28], [2, "hat", .4], [8 / 3, "hat", .22], [3, "hat", .34], [3, "snare", .13], [11 / 3, "hat", .18]]
  },
  poly32: {
    bass: [[0, 1, 1, "r"], [1, 1, .85, "r"], [2, 1, 1, "r"], [3, 1, .85, "r"]],
    comp: [[0, 2 / 3, 1.05, [0, 2]], [2 / 3, 2 / 3, 1, [1]], [4 / 3, 2 / 3, 1, [2]], [2, 2 / 3, 1.05, [0, 2]], [8 / 3, 2 / 3, 1, [1]], [10 / 3, 2 / 3, .92, [2]]],
    perc: [[0, "kick", .46], [1, "kick", .4], [2, "kick", .44], [3, "kick", .38], [0, "clave", .24], [2 / 3, "clave", .22], [4 / 3, "clave", .22], [2, "clave", .24], [8 / 3, "clave", .22], [10 / 3, "clave", .2]]
  }
});

// Gemessen: höchstens 5 dB lauter als die Schläge der Aufgabe, das Schlagwerk bleibt deutlich hörbar
const RHYTHM_ECHO_LEVELS = Object.freeze({ bass: .6, comp: .56, lead: .56, home: .56 });
const RHYTHM_ECHO_PERC_GAIN = 1.5;

function clampRhythmEcho(value, [low, high]) {
  return Math.max(low, Math.min(high, value));
}

/**
 * Baut den Groove: { events, percussion: [[Sekunde, Klang, Stärke]], endSec, home, beatSec }.
 * parts = [{ beat, dur, notes, role, level, velocity?, shiftSec? }] in Schlägen, home = Schlussakkord auf Schlag total.
 */
function buildRhythmEcho(parts, perc, { total, beatSec, home, fullness = 0, random, steady = false }) {
  const { clamp } = PERFORMANCE_TOOLS;
  // Der Puls bleibt stabil, nur der letzte Schlag vor der Eins gibt ein wenig nach
  const lastBeat = total - 1;
  const clock = beat => (beat <= lastBeat || steady ? beat * beatSec : (lastBeat + (beat - lastBeat) * 1.07) * beatSec);
  const endSec = clock(total) + RHYTHM_ECHO_REST_SEC;
  const score = createEchoScore(endSec);
  parts.forEach(part => {
    const late = part.role === "lead" ? 0 : .006 + Math.abs(random.spread(.004));
    const at = Math.max(0, clock(part.beat) + (part.shiftSec || 0) + late);
    const until = Math.max(at + .1, Math.min(clock(total), clock(part.beat + part.dur) + (part.shiftSec || 0)));
    // Ein Akkord bleibt ein Griff: Seine Töne liegen höchstens zwei Hundertstel auseinander
    part.notes.forEach((midi, i) => {
      score.add(at + i * .007, [midi], clamp((part.velocity || ECHO_VELOCITY.left) + random.spread(.008), .42, .9), until);
      score.events[score.events.length - 1].level = clamp((part.level ?? 1) * RHYTHM_ECHO_LEVELS[part.role] / Math.sqrt(part.notes.length), .15, 1);
    });
  });
  const [bass, ...voices] = home;
  const deep = fullness >= 3 && bass >= ECHO_BASS_OCTAVE_MIN_MIDI ? [bass - 12] : [];
  const crown = fullness ? [voices[voices.length - 1] + (voices.includes(voices[0] + 12) ? 0 : voices[0] + 12 - voices[voices.length - 1])].filter(midi => !voices.includes(midi)) : [];
  const chord = [...deep, bass, ...voices, ...crown];
  const strum = Math.min(ECHO_STRUM_SEC * .7, ECHO_STRUM_MAX_SEC / Math.max(1, chord.length - 1));
  chord.forEach((midi, i) => {
    const isBass = i <= deep.length;
    score.add(clock(total) + (isBass ? 0 : (i - deep.length) * strum), [midi], isBass ? .5 : .52);
    score.events[score.events.length - 1].level = isBass ? RHYTHM_ECHO_LEVELS.bass : RHYTHM_ECHO_LEVELS.home * .8;
  });
  return {
    events: score.events.sort((a, b) => a.at - b.at),
    percussion: [...perc.map(([beat, kind, velocity, shiftSec = 0]) => [Math.max(0, clock(beat) + shiftSec), kind, velocity * RHYTHM_ECHO_PERC_GAIN]), [clock(total), "kick", .4]]
      .sort((a, b) => a[0] - b[0]),
    endSec, homeSec: clock(total), beatSec
  };
}

let recentRhythmWay = "";

/** Akkordweg und Tonart im Wechsel, nie zweimal derselbe Weg hintereinander */
function pickRhythmEchoWay() {
  const rested = RHYTHM_ECHO_WAYS.filter(way => way.id !== recentRhythmWay);
  const way = rested[Math.floor(Math.random() * rested.length)];
  recentRhythmWay = way.id;
  const [low, high] = RHYTHM_ECHO_SHIFTS;
  return { way, shift: low + Math.floor(Math.random() * (high - low + 1)) };
}

/** Die letzten count Akkorde eines Wegs und sein Schlussakkord in der gewählten Tonart */
function getRhythmEchoChords({ way, shift }, count) {
  const move = chord => chord.map(midi => midi + shift);
  return { chords: way.chords.slice(-count).map(move), home: move(way.home) };
}

/** Taktart: Bass auf den Anfang jeder Gruppe, der Akkord auf die übrigen Schläge */
function buildMeterEcho(meterKey, { taskBeatSec, fullness, random, scene }) {
  const meter = RHYTHM_ECHO_METERS[meterKey];
  if (!meter) return null;
  const beatSec = meter.eighths ? clampRhythmEcho(taskBeatSec * .52, RHYTHM_ECHO_EIGHTH_RANGE) : clampRhythmEcho(taskBeatSec, RHYTHM_ECHO_BEAT_RANGE);
  const barBeats = meter.groups.reduce((sum, beats) => sum + beats, 0);
  const groups = Array.from({ length: meter.bars }, () => meter.groups).flat();
  const { chords, home } = getRhythmEchoChords(scene, groups.length);
  const parts = [];
  let start = 0;
  groups.forEach((beats, g) => {
    const [bass, ...voices] = chords[g];
    parts.push({ beat: start, dur: beats, notes: [bass], role: "bass", velocity: .56, level: start % barBeats === 0 ? 1 : .88 });
    for (let b = 1; b < beats; b++) {
      parts.push({ beat: start + b, dur: meter.eighths ? beats - b : .85, notes: meter.eighths && beats === 3 ? (b === 1 ? voices.slice(0, 2) : voices.slice(2)) : voices, role: "comp", level: b === 1 ? 1 : .9, velocity: .5 });
    }
    start += beats;
  });
  const perc = Array.from({ length: meter.bars }, (_, bar) => meter.perc.map(([beat, kind, vel]) => [bar * barBeats + beat, kind, vel])).flat();
  return buildRhythmEcho(parts, perc, { total: start, beatSec, home, fullness, random });
}

/**
 * Gelöster Rhythmus als Klavierstimme: auf dem Schlag der ganze Akkord, auf „und“ zwei Stimmen, dazwischen einzelne Töne. In
 * schnellen Folgen wechseln sich die Stimmen ab, damit kein Ton zweimal dicht hintereinander anschlägt.
 * onsets = [{ beat, dur }] in Schlägen; die Klanghölzer der Aufgabe laufen leise mit, dazu Bass und ein dünner Puls.
 */
function buildRiffEcho(onsets, { total, beatsPerBar, beatSec, fullness, random, scene, steady = false }) {
  const bars = Math.max(1, Math.round(total / beatsPerBar));
  // Ein Takt bekommt zwei Akkorde (im Dreier auf 1 und 3), zwei und mehr Takte je einen
  const changes = bars > 1 ? Array.from({ length: bars }, (_, bar) => bar * beatsPerBar)
    : [0, beatsPerBar === 3 ? 2 : Math.floor(beatsPerBar / 2)];
  const { chords, home } = getRhythmEchoChords(scene, changes.length);
  const chordAt = beat => chords[changes.reduce((found, from, i) => (beat >= from - 1e-6 ? i : found), 0)];
  const parts = changes.map((from, i) => ({
    beat: from, dur: (changes[i + 1] ?? total) - from, notes: [chords[i][0]], role: "bass", velocity: .56, level: i ? .92 : 1
  }));
  const struck = [-9, -9, -9];
  onsets.forEach(({ beat, dur }, i) => {
    const voices = chordAt(beat).slice(1);
    const inBeat = beat - Math.floor(beat + 1e-6);
    const strong = inBeat < .01;
    const half = Math.abs(inBeat - .5) < .01;
    const isQuickNext = (onsets[i + 1]?.beat ?? total) - beat < RHYTHM_ECHO_QUICK_BEATS;
    const rested = [1, 0, 2].filter(v => beat - struck[v] > RHYTHM_ECHO_QUICK_BEATS);
    // Vor einem schnellen Ton bleibt die mittlere Stimme frei
    const wanted = strong || half ? rested.filter(v => (strong || v > 0) && !(isQuickNext && v === 1)) : rested.slice(0, 1);
    const played = (wanted.length ? wanted : rested.length ? rested.slice(-1) : [struck.indexOf(Math.min(...struck))]).sort();
    played.forEach(v => { struck[v] = beat; });
    const notes = played.map(v => voices[v]);
    const bend = PERFORMANCE_TOOLS.curve([[0, 0], [.55, .05], [1, -.03]], beat / total);
    parts.push({ beat, dur, notes, role: "lead", velocity: (strong ? .66 : half ? .6 : .55) + bend, level: strong ? 1.25 : half ? 1.1 : .95, index: i });
  });
  const perc = onsets.map(({ beat }) => [beat, "clave", Math.abs(beat - Math.round(beat)) < .01 ? .24 : .19]);
  for (let beat = 0; beat < total; beat++) {
    const inBar = beat % beatsPerBar;
    if (inBar === 0) perc.push([beat, "kick", .44]);
    else perc.push([beat, inBar === beatsPerBar / 2 ? "kick" : "hat", inBar === beatsPerBar / 2 ? .34 : .18]);
  }
  return buildRhythmEcho(parts, perc, { total, beatSec, home, fullness, random, steady });
}

/** Groove-Stil, Akzent-Position oder Mikro-Timing in einem Takt */
function buildGrooveEcho(ex, { taskBeatSec, fullness, random, scene }) {
  const key = ex.targetItem?.key;
  const beatSec = clampRhythmEcho(taskBeatSec, RHYTHM_ECHO_BEAT_RANGE);
  const { chords, home } = getRhythmEchoChords(scene, 2);
  const chordAt = beat => chords[beat >= 2 - 1e-6 ? 1 : 0];
  const parts = [];
  const bassAt = (beat, dur, level, step) => {
    const [bass, ...voices] = chordAt(beat);
    // Terz des Akkords direkt über dem Basston: große oder kleine Terz, je nachdem, was in den Oberstimmen liegt
    const third = voices.map(midi => normalizePitchClass(midi - bass)).find(gap => gap === 3 || gap === 4) || 7;
    parts.push({ beat, dur, notes: [step === "t" ? bass + third : bass], role: "bass", velocity: .56, level });
  };
  let perc;
  if (ex.grooveKind === "style") {
    const groove = RHYTHM_ECHO_GROOVES[key];
    if (!groove) return null;
    groove.bass.forEach(([beat, dur, level, step]) => bassAt(beat, dur, level, step));
    groove.comp.forEach(([beat, dur, level, pick]) => {
      const voices = chordAt(beat).slice(1);
      parts.push({ beat, dur, notes: pick ? pick.map(i => voices[i]) : voices, role: "comp", velocity: .54, level });
    });
    perc = groove.perc;
  } else if (ex.grooveKind === "offbeat") {
    // Der gesuchte Schlag trägt den Akkord, alles andere hält nur den Puls
    const target = RHYTHM_OFFBEAT_POSITIONS[key]?.beatPos;
    if (!Number.isFinite(target)) return null;
    bassAt(0, 2, .9, "r");
    bassAt(2, 2, .85, "r");
    parts.push({ beat: target, dur: Math.min(1.5, 4 - target), notes: chordAt(target).slice(1), role: "lead", velocity: .72, level: 1.5 });
    perc = [[0, "kick", .44], [.5, "hat", .12], [1, "hat", .2], [1.5, "hat", .12], [2, "kick", .4], [2.5, "hat", .12], [3, "hat", .2], [3.5, "hat", .1], [target, "cowbell", .2]];
  } else if (ex.grooveKind === "micro") {
    // Snare und Akkord liegen gemeinsam vor, auf oder hinter dem Schlag, Bass und Becken bleiben im Raster
    const shiftSec = (key === "early" ? -1 : key === "late" ? 1 : 0) * (ex.microMagMs || 0) / 1000;
    bassAt(0, 1.5, 1, "r");
    bassAt(1.5, .5, .7, "r");
    bassAt(2, 2, .95, "r");
    [1, 3].forEach(beat => parts.push({ beat, dur: .8, notes: chordAt(beat).slice(1), role: "comp", velocity: .58, level: 1.15, shiftSec }));
    perc = [[0, "kick", .5], [2, "kick", .46], ...[0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map(beat => [beat, "hat", beat % 1 ? .13 : .2]), [1, "snare", .38, shiftSec], [3, "snare", .36, shiftSec]];
  } else return null;
  return buildRhythmEcho(parts, perc, { total: 4, beatSec, home, fullness, random });
}

// ---------- Übungen ----------

/**
 * Nächster Schlag nach dem Ende einer geklopften Runde: Setzt der Groove dort ein, läuft der Puls ohne Bruch weiter. Kam die
 * Lösung erst später (etwa durch eine Auswahl danach), geht es gleich los (0). Ist der nächste Schlag zu nah, um ihn noch
 * pünktlich zu treffen (etwa nach einem etwas zu frühen letzten Tipp), beginnt der Groove einen Schlag danach.
 */
function getNextPulseSec(endSec, beatSec) {
  const passedSec = getAudioClockSec() - endSec;
  if (!Number.isFinite(endSec) || passedSec > beatSec) return 0;
  return endSec + Math.max(1, Math.ceil((passedSec + 0.12) / beatSec)) * beatSec;
}

function getRhythmEchoOptions({ fullness = 0, pickWay = pickRhythmEchoWay, random = PERFORMANCE_TOOLS.createRandom(Math.random()) } = {}) {
  return { fullness, random, scene: pickWay(), taskBeatSec: getTaskBeatSec() };
}

/** Gelöste Felder als Einsätze in Schlägen. Kurze Noten enden mit dem nächsten Einsatz, lange klingen höchstens ihre Notenlänge */
function getRhythmEchoOnsets(slots, beatsPerSlot) {
  const total = slots.length * beatsPerSlot;
  const hits = slots.flatMap(({ cell }, i) => cell.offsets.map((offset, k) => ({ beat: i * beatsPerSlot + offset, dur: cell.durations?.[k] })));
  return hits.map((hit, i) => {
    const gap = (hits[i + 1]?.beat ?? total) - hit.beat;
    return { beat: hit.beat, dur: Math.min(gap, hit.dur ?? 1) };
  });
}

function buildRhythmMeterSuccessEcho(ex, options) {
  if (!RHYTHM_ECHO_ENABLED || ex?.type !== "rhythm-meter") return null;
  return buildMeterEcho(ex.targetItem?.key, getRhythmEchoOptions(options));
}

function buildRhythmGrooveSuccessEcho(ex, options) {
  if (!RHYTHM_ECHO_ENABLED || ex?.type !== "rhythm-groove") return null;
  return buildGrooveEcho(ex, getRhythmEchoOptions(options));
}

/** Rhythmus-Diktat: ein Takt aus vier Schlägen oder mehrere Takte. Was zu lang wäre, klingt mit den letzten zwei Takten nach */
function buildRhythmDictationSuccessEcho(ex, options) {
  if (!RHYTHM_ECHO_ENABLED || ex?.type !== "rhythm-dictation" || !ex.rhythmSlots?.length) return null;
  const { taskBeatSec, ...rest } = getRhythmEchoOptions(options);
  const shortest = getRhythmEchoOnsets(ex.rhythmSlots, ex.byBar ? ex.beatsPerBar : 1)
    .reduce((min, onset, i, all) => (i ? Math.min(min, onset.beat - all[i - 1].beat) : min), Infinity);
  const beatsPerSlot = ex.byBar ? ex.beatsPerBar : 1;
  const isTooLong = ex.rhythmSlots.length * beatsPerSlot * RHYTHM_ECHO_BEAT_RANGE[0] > RHYTHM_ECHO_MAX_GROOVE_SEC;
  const slots = isTooLong ? ex.rhythmSlots.slice(-2) : ex.rhythmSlots;
  const calmest = RHYTHM_ECHO_MAX_GROOVE_SEC / (slots.length * beatsPerSlot);
  const beatSec = Math.max(RHYTHM_ECHO_MIN_NOTE_SEC / shortest, clampRhythmEcho(Math.min(taskBeatSec, calmest), RHYTHM_ECHO_BEAT_RANGE));
  const echo = buildRiffEcho(getRhythmEchoOnsets(slots, beatsPerSlot), {
    ...rest, total: slots.length * beatsPerSlot, beatsPerBar: ex.byBar ? ex.beatsPerBar : 4, beatSec
  });
  const steps = slots.map((slot, i) => ({ at: i * beatsPerSlot * beatSec, index: slot.index }));
  return { ...echo, steps, caption: tr("Dein Rhythmus als Groove", "Your rhythm as a groove") };
}

/** Nachklopfen: gleiches Tempo wie in der Runde, der Puls läuft ohne Bruch weiter (Startzeit siehe finishRhythmTapRound) */
function buildRhythmTapSuccessEcho(ex, options) {
  if (!RHYTHM_ECHO_ENABLED || ex?.type !== "rhythm-tap" || !ex.tapSlots?.length) return null;
  const { taskBeatSec, ...rest } = getRhythmEchoOptions(options);
  const beatSec = Math.max(.4, Math.min(.8, taskBeatSec));
  return buildRiffEcho(getRhythmEchoOnsets(ex.tapSlots, 1), { ...rest, total: ex.tapSlots.length, beatsPerBar: ex.beatsPerBar, beatSec, steady: true });
}

/** Puls und Echo: Die Taktart klingt als Groove im gehörten Tempo, das Echo-Motiv als kleine Melodie */
function buildAuralPulseSuccessEcho(ex, { fullness = 0, pickFigure = pickMelodyEchoFigure, ...options } = {}) {
  if (!RHYTHM_ECHO_ENABLED || ex?.type !== "aural-pulse" || !(ex.beat > 0)) return null;
  const taskBeatSec = ex.beat / 1000;
  if (ex.level !== 3) return buildMeterEcho(ex.reviewKey, { ...getRhythmEchoOptions({ ...options, fullness }), taskBeatSec });
  const notes = ex.expected.map((ms, i) => ({
    midi: ex.root + NOTATION_SCALE_STEPS.major[ex.degrees[i]], beat: ms / ex.beat, beats: ((ex.expected[i + 1] ?? ex.beat * 8) - ms) / ex.beat
  }));
  return buildMelodyEcho(notes, { tonicPc: normalizePitchClass(ex.root), taskBeatSec, fullness, figure: pickFigure(), random: options.random });
}

registerExerciseMode("aural-pulse", { successEcho: buildAuralPulseSuccessEcho });
registerExerciseMode("rhythm-meter", { successEcho: buildRhythmMeterSuccessEcho });
registerExerciseMode("rhythm-groove", { successEcho: buildRhythmGrooveSuccessEcho });
registerExerciseMode("rhythm-dictation", { successEcho: buildRhythmDictationSuccessEcho });
registerExerciseMode("rhythm-tap", { successEcho: buildRhythmTapSuccessEcho });
