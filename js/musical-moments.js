/**
 * Lauscher • Klingende Antwort: Nach einer richtigen Lösung klingen die Töne der Aufgabe kurz nach und kommen in einem
 * Akkord an, in dem sie zu Hause sind. Übungen liefern ihre Töne über den Hook „successEcho“ (js/catalogs.js), ohne Hook
 * bleibt es still. Reine Rückmeldung ohne Wertung und ohne Speicherung; den Ablauf steuert handleDefaultAnswer (js/playback.js).
 */
"use strict";

const SUCCESS_ECHO_ENABLED = true;

// Zeitraster der Resonanz-Ringe (js/mascot-fx.js, 125 BPM): Sechzehntel 120 ms
const ECHO_SIXTEENTH_SEC = 0.12;
const ECHO_END_SEC = 1.05;            // ab hier klingen alle Töne gemeinsam aus (längere Antworten nennen ihr eigenes endSec)
const ECHO_FADE_SEC = 1;              // so lange dauert das Ausklingen: wie ein langsam gehobenes Pedal, nicht wie ein Dämpfer
const ECHO_PEDAL_SEC = 0.16;          // Akkordwechsel: Der alte Klang weicht so weich wie sonst in Kadenzen
const ECHO_STRUM_SEC = 0.055;         // gebrochener Akkord: so dicht, dass er als ein Griff wirkt und nicht als schneller Lauf,
const ECHO_STRUM_MAX_SEC = 0.165;     // und nach dieser Zeit steht er, auch mit den zusätzlichen Tönen einer Serie
const ECHO_TAIL_MS = 1050;            // rund 0,6 s hörbarer Ausklang, dann Stille vor der nächsten Aufgabe
const ECHO_ROOM_TAIL_MS = 1450;       // mit viel Hall (Streicher, Bläser, Stimme, Konzertsaal) klingt es länger aus
const ECHO_ROOM_MIN_REVERB = 0.3;
const ECHO_SKIP_GUARD_MS = 320;       // ein Doppeltipp auf die Antwort überspringt den Klang nicht
const COMEBACK_ECHO_FULLNESS = 3;     // „Vorhin verwechselt, jetzt erkannt“ klingt so voll wie zehn richtige Antworten in Folge

// Leiser als die Aufgabe. Nie unter 0,41: Darunter lädt das Klavier eigens seine leise Anschlagsstufe nach.
const ECHO_VELOCITY = Object.freeze({ first: 0.6, second: 0.72, arrival: 0.66, left: 0.46, run: 0.46, runEnd: 0.42 });

// Lage: Bass H1–Fis3, mindestens eine Quinte unter dem tiefsten Klangton; freie Akkordtöne zwischen A3 und G5 (mit Serie bis C6)
const ECHO_BASS_MAX_MIDI = 54;
const ECHO_BASS_OCTAVE_MIN_MIDI = 48;
const ECHO_RUN_MIN_MIDI = 57;
const ECHO_RUN_MAX_MIDI = 79;
const ECHO_RUN_MAX_MIDI_FULL = 84;

/**
 * Sechs Spielweisen, damit die Antwort nicht immer gleich klingt. In Sechzehnteln: second = zweiter Aufgabenton, chord =
 * Ankunft mit der Begleitung, run = Einsätze der freien Akkordtöne (weitere Töne durch eine Serie kommen mit dem ersten).
 * Nach der Ankunft wird es nie schneller: Der nächste Einsatz folgt frühestens nach einer Achtel, oder der Akkord perlt
 * als ein Griff nach oben (strum).
 */
const ECHO_STYLES = Object.freeze([
  // der Akkord perlt über der Begleitung nach oben
  { id: "roll", second: 2, chord: 4, run: [4.5, 4.5], register: "above", strum: true },
  // Akkord zusammen, ein Ton kommt nach
  { id: "grip", second: 2, chord: 4, run: [4, 6.25], register: "inside" },
  // erst der Bass, dann kommt der Akkord von unten nach
  { id: "wave", second: 2, chord: 4, run: [6, 6], register: "above", strum: true, bassFirst: true },
  // wiegender Auftakt, am Ende ein hoher Ton
  { id: "fanfare", second: 2.5, chord: 4, run: [4, 4, 6.5], register: "above" },
  // Töne fallen von oben herab und werden dabei langsamer
  { id: "drops", second: 1.25, chord: 2.5, run: [2.5, 4.5, 6.75], register: "above", falling: true },
  // ruhig, alles kommt zusammen an
  { id: "choral", second: 2.5, chord: 5, run: [5, 5], register: "inside" }
].map(style => Object.freeze(style)));
const ECHO_STYLE_REST = 3;            // so viele Antworten lang pausiert eine Spielweise

/**
 * Jedes Intervall ist einmal in Dur und einmal in Moll zu Hause, das vertraute Zuhause steht vorn. In Halbtönen vom tieferen
 * Ton aus: tonic = Grundton des Akkords, low/high = Schritt, mit dem der tiefere/höhere Ton dort ankommt (Leitton → Grundton,
 * Septime → Terz, re → mi). Nur der Tritonus klingt vorher als Dominante (dominant = ihr Grundton) und löst sich dann auf.
 */
const INTERVAL_ECHO_HOMES = Object.freeze({
  P1: [{ tonic: 0 }, { tonic: 9, minor: true }],
  m2: [{ tonic: 1, low: 1 }, { tonic: 5, minor: true, high: -1 }],
  M2: [{ tonic: 0, high: 2 }, { tonic: 0, minor: true, high: 1 }],
  m3: [{ tonic: 0, minor: true }, { tonic: 8 }],
  M3: [{ tonic: 0 }, { tonic: 9, minor: true }],
  P4: [{ tonic: 5 }, { tonic: 5, minor: true }],
  TT: [{ tonic: 7, low: -1, high: 1, dominant: 2 }, { tonic: 7, minor: true, low: -2, high: 1, dominant: 2 }],
  P5: [{ tonic: 0 }, { tonic: 0, minor: true }],
  m6: [{ tonic: 8 }, { tonic: 5, minor: true }],
  M6: [{ tonic: 5 }, { tonic: 9, minor: true }],
  m7: [{ tonic: 5, high: -1 }, { tonic: 5, minor: true, high: -2 }],
  M7: [{ tonic: 0, high: 1 }, { tonic: 0, minor: true, high: 1 }],
  P8: [{ tonic: 0 }, { tonic: 0, minor: true }],
  m9: [{ tonic: 1, low: 1 }, { tonic: 5, minor: true, high: -1 }],
  M9: [{ tonic: 0, high: 2 }, { tonic: 0, minor: true, high: 1 }],
  m10: [{ tonic: 0, minor: true }, { tonic: 8 }],
  M10: [{ tonic: 0 }, { tonic: 9, minor: true }]
});
const INTERVAL_ECHO_MODES = Object.freeze(["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"]);
const INTERVAL_FAMILIAR_COUNT = 5;    // so oft gelöst, dann kommt das zweite Zuhause dazu

// Buchstabenschritt je Halbton über dem Grundton (kleine Sexte = 6. Stufe, Leitton = 7. Stufe)
const ECHO_LETTER_STEPS = Object.freeze([0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6]);

function getHighestMidiOfPc(pc, maxMidi) {
  return maxMidi - normalizePitchClass(maxMidi - pc);
}

/** Heimat-Akkord zu einem Intervall: Zieltöne, Begleitung (left) und freie Akkordtöne in der Reihenfolge ihrer Einsätze (run). */
function buildIntervalEchoVoicing(lowMidi, highMidi, home, { startsHigh = false, style, fullness = 0 }) {
  const tonicPc = normalizePitchClass(lowMidi + home.tonic);
  const chordPcs = [0, home.minor ? 3 : 4, 7].map(step => normalizePitchClass(tonicPc + step));
  const moves = Boolean(home.low || home.high);
  const second = startsHigh ? lowMidi : highMidi;
  const secondMoves = Boolean(startsHigh ? home.low : home.high);

  // Akkordeigene Aufgabentöne klingen weiter; wer weitergeht, kommt mit dem Akkord an
  const held = new Set();
  if (!moves) [lowMidi, highMidi].forEach(m => held.add(m));
  else if (!secondMoves) held.add(second);
  const arrivals = [];
  [[lowMidi, home.low], [highMidi, home.high]].forEach(([midi, step]) => {
    if (step && !held.has(midi + step)) arrivals.push(midi + step);
  });
  const upper = [...held, ...arrivals];
  const lowest = Math.min(...upper);

  const bass = getHighestMidiOfPc(tonicPc, Math.min(ECHO_BASS_MAX_MIDI, lowest - 7));
  const left = [bass];
  if (bass + 7 < lowest) left.push(bass + 7);

  return { arrivals, left, run: buildEchoRun(upper, left, chordPcs, { style, fullness }) };
}

/** Freie Akkordtöne zum Schlussakkord in der Reihenfolge, in der sie einsetzen: Eine Serie bringt bis zu zwei zusätzliche. */
function buildEchoRun(upper, left, chordPcs, { style, fullness = 0 }) {
  const runLength = style.run.length + Math.min(2, fullness);
  const lowest = Math.min(...upper);
  const top = Math.max(...upper);
  const leftTop = Math.max(...left);
  const ladder = [];
  for (let m = Math.max(ECHO_RUN_MIN_MIDI, leftTop + 1); m <= (fullness > 0 ? ECHO_RUN_MAX_MIDI_FULL : ECHO_RUN_MAX_MIDI); m++) {
    if (chordPcs.includes(normalizePitchClass(m)) && !upper.includes(m)) ladder.push(m);
  }
  const wantsInside = style.register === "inside" || lowest - leftTop > 12;
  const wantedStart = wantsInside ? 0 : ladder.findIndex(m => m > top);
  const lastStart = Math.max(0, ladder.length - runLength);
  const start = wantedStart < 0 ? lastStart : Math.min(wantedStart, lastStart);
  const run = ladder.slice(start, start + runLength);
  return style.falling ? run.reverse() : run;
}

/** Notenliste mit gemeinsamem Ausklang ab endSec. Wer vorher weitergeht, reicht weich in den nächsten Klang hinein. */
function createEchoScore(endSec = ECHO_END_SEC) {
  const events = [];
  const add = (at, notes, velocity, until = endSec) => {
    if (!notes.length) return;
    const movesOn = until < endSec;
    // Auch ein später Ton steht kurz, bevor er ausklingt; verklungen sind alle zur selben Zeit
    const dur = movesOn ? until - at + 0.04 : Math.max(0.15, endSec - at);
    events.push({ at, dur, notes, velocity, releaseSec: movesOn ? ECHO_PEDAL_SEC : endSec + ECHO_FADE_SEC - at - dur });
  };
  return { events, add };
}

/** Begleitung und freie Töne des Schlussakkords. chordStep = Ankunft in Sechzehnteln, die Einsätze der Spielweise rücken mit. */
function addEchoArrival({ add }, { style, chordStep, left, run, fullness }) {
  const toSec = step => (step + chordStep - style.chord) * ECHO_SIXTEENTH_SEC;
  // Nach zehn richtigen in Folge bekommt der Bass seine tiefe Oktave
  const bass = fullness >= 3 && left[0] >= ECHO_BASS_OCTAVE_MIN_MIDI ? [left[0] - 12, left[0]] : [left[0]];
  add(toSec(style.chord), style.bassFirst ? bass : [...bass, ...left.slice(1)], ECHO_VELOCITY.left);

  // Überzählige Töne kommen mit dem ersten Einsatz: Eine Serie macht den Klang voller, aber nicht schneller
  const free = style.bassFirst ? [...left.slice(1), ...run] : run;
  const stepOf = i => style.run[Math.max(0, i - free.length + style.run.length)];
  [...new Set(style.run)].forEach((step, group, steps) => {
    const notes = free.filter((_, i) => stepOf(i) === step);
    const velocity = ECHO_VELOCITY.run - (ECHO_VELOCITY.run - ECHO_VELOCITY.runEnd) * (group / Math.max(1, steps.length - 1));
    if (!style.strum) add(toSec(step), notes, velocity);
    else notes.forEach((midi, i) => add(toSec(step) + i * Math.min(ECHO_STRUM_SEC, ECHO_STRUM_MAX_SEC / (notes.length - 1)), [midi], velocity));
  });
}

/** Tonart-Name, wenn die Oberfläche beide Aufgabentöne so schreibt, wie sie dort heißen (sonst z. B. „Des“ neben cis-Moll). */
function getIntervalEchoKeyName(ex, tonicPc, isMinor) {
  const keyCode = CHORD_ROOT_KEY_BY_PC[tonicPc];
  const fits = tonicName => {
    const { letterIdx } = parseSpelledRootKey(tonicName);
    return [[ex.effectiveRootMidi, ex.refLetter], [ex.targetMidi, ex.targetLetter]].every(([midi, letter]) =>
      normalizeLetter(letterIdx + ECHO_LETTER_STEPS[normalizePitchClass(midi - tonicPc)]) === letter);
  };
  if (isMinor) return fits({ Db: "C#", Ab: "G#" }[keyCode] || keyCode) ? getKeyDisplayName(keyCode, "minor") : "";
  if (fits(keyCode)) return getKeyDisplayName(keyCode);
  return keyCode === "F#" && fits("Gb") ? getLocalizedNotationKeySigName("Gb") : "";
}

/** Schon ein paar Mal gelöst? Geschätzt aus dem Stand je Stufe (gelöste Aufgaben geteilt durch die Intervalle der Stufe). */
function isIntervalFamiliar(key) {
  const solved = Object.entries(state.profile?.levelStats || {}).reduce((sum, [node, rec]) => {
    const [mode, level] = node.split(":");
    const pool = INTERVAL_ECHO_MODES.includes(mode) ? getIntervalPoolForLevel(Number(level)) : [];
    return pool.includes(key) ? sum + (Number(rec?.[0]) || 0) / pool.length : sum;
  }, 0);
  return solved >= INTERVAL_FAMILIAR_COUNT;
}

/** Hook „successEcho“ der Intervall-Übungen: beide Töne wie in der Aufgabe, dann ein Akkord, in dem sie zu Hause sind. */
function buildIntervalSuccessEcho(ex, { fullness = 0, pick = pickSuccessEchoScene } = {}) {
  const key = ex?.targetItem?.key;
  const homes = INTERVAL_ECHO_HOMES[key];
  const root = ex?.effectiveRootMidi;
  const target = ex?.targetMidi;
  if (!homes || !Number.isFinite(root) || !Number.isFinite(target)) return null;
  const low = Math.min(root, target);
  const high = Math.max(root, target);
  const keyNameOf = home => getIntervalEchoKeyName(ex, normalizePitchClass(low + home.tonic), Boolean(home.minor));

  // Das zweite Zuhause erst, wenn das Intervall vertraut ist und sich die Tonart im Text nennen lässt
  const familiar = isIntervalFamiliar(key);
  const { style, context: home } = pick(key, homes.filter((h, i) => i === 0 || (familiar && keyNameOf(h))));

  const startsHigh = target < root;
  const first = startsHigh ? high : low;
  const second = startsHigh ? low : high;
  const { arrivals, left, run } = buildIntervalEchoVoicing(low, high, home, { startsHigh, style, fullness });

  const score = createEchoScore();
  const { events, add } = score;

  // Zweimal derselbe Ton braucht mindestens eine Achtel Abstand
  const secondStep = Math.max(style.second, first === second ? 2 : 1);
  const chordStep = Math.max(style.chord, secondStep + 1.25);
  const secondAt = secondStep * ECHO_SIXTEENTH_SEC;
  const chordAt = chordStep * ECHO_SIXTEENTH_SEC;
  const moves = Boolean(home.low || home.high);
  const secondMoves = Boolean(startsHigh ? home.low : home.high);
  add(0, [first], ECHO_VELOCITY.first, home.dominant ? chordAt : (moves ? secondAt : ECHO_END_SEC));
  add(secondAt, [second], ECHO_VELOCITY.second, secondMoves ? chordAt : ECHO_END_SEC);
  if (home.dominant) {
    // Die Spannung braucht mindestens eine Achtel; bei kurzem zweitem Ton liegt der Dominant-Bass schon unter dem ersten
    const dominantAt = chordStep - secondStep >= 2 ? secondAt : 0;
    add(dominantAt, [getHighestMidiOfPc(normalizePitchClass(low + home.dominant), low - 7)], ECHO_VELOCITY.left, chordAt);
  }
  add(chordAt, arrivals, ECHO_VELOCITY.arrival);

  addEchoArrival(score, { style, chordStep, left, run, fullness });

  const label = ex.targetItem.label;
  const keyName = keyNameOf(home);
  const caption = !keyName ? "" : home.dominant
    ? tf("{label} • führt nach {key}", "{label} • resolves to {key}", { label, key: keyName })
    : tf("{label} • hier in {key}", "{label} • here in {key}", { label, key: keyName });
  // Bricht der Text um, bleibt der Punkt beim Intervall
  return { events: events.sort((a, b) => a.at - b.at), caption: caption.replace(" •", "\u00a0•") };
}

registerExerciseMode([...INTERVAL_ECHO_MODES], { successEcho: buildIntervalSuccessEcho });
// Eigene Auswahl: beim Üben still, in „Nur hören“ ist der Klang die Lösung
registerExerciseMode("interval-custom", {
  listenOnlyReveal: ex => {
    const echo = buildIntervalSuccessEcho(ex);
    return echo ? playSuccessEcho(ex, echo) : 0;
  }
});

// ---------- Auswählen, abspielen, überspringen ----------
let recentEchoStyles = [];            // zuletzt gespielte Spielweisen, die neueste hinten
let echoPlays = {};                   // wie oft jede Kombination seit dem Start schon klang
let successEchoSession = null;

/** Wählt Umgebung und Spielweise: Jede Spielweise pausiert drei Antworten lang, zuerst kommt, was hier am seltensten dran war. */
function pickSuccessEchoScene(itemKey, contexts) {
  const contextIdx = Math.floor(Math.random() * contexts.length);
  const idOf = style => `${itemKey}|${contextIdx}|${style.id}`;
  const rested = ECHO_STYLES.filter(style => !recentEchoStyles.includes(style.id));
  const fewest = Math.min(...rested.map(style => echoPlays[idOf(style)] || 0));
  const pool = rested.filter(style => (echoPlays[idOf(style)] || 0) === fewest);
  const style = pool[Math.floor(Math.random() * pool.length)];
  recentEchoStyles = [...recentEchoStyles, style.id].slice(-ECHO_STYLE_REST);
  echoPlays = { ...echoPlays, [idOf(style)]: fewest + 1 };
  return { style, context: contexts[contextIdx] };
}

/** Ab 3, 5 und 10 richtigen Antworten in Folge klingt die Antwort eine Spur voller, höchstens Stufe 3. */
function getSuccessEchoFullness(streakCount) {
  return [3, 5, 10].filter(min => streakCount >= min).length;
}

/**
 * Klingende Antwort zur gelösten Aufgabe: { events, caption?, endSec?, percussion?, steps? } oder null, wenn es still bleiben
 * soll. percussion = [[Sekunde, Klang, Stärke]], steps = [{ at, index }] lässt die Kacheln mitlaufen. Würdigt die Bühne
 * gerade eine Stufe, ist es deren Musik (js/musical-moments-mastery.js), auch in Übungen ohne eigenen Hook.
 */
function prepareSuccessEcho(ex, streakCount = 0) {
  if (!SUCCESS_ECHO_ENABLED || !ex || state.exam?.active || !shouldPlayCorrectAnswerAudio()) return null;
  // Ohne hörbaren Akkordklang (stumm, Mixer aus, Ton noch nie gestartet) geht es ohne Wartezeit weiter
  if (!audioEngine.isInitialized || state.master.muted || !(state.master.volume > 0) || !audioEngine.getActiveChordStems().length) return null;
  const levelMusic = prepareLevelMusic(ex);
  if (levelMusic) return levelMusic;
  // Der Aufgabentyp heißt nicht immer wie die Übung (Schlussarten: „cadence-ending“)
  const build = getExerciseModeHandler(ex.type, "successEcho") || getExerciseModeHandler(state.settings.mode, "successEcho");
  if (typeof build !== "function") return null;
  const fullness = ex.isComeback ? COMEBACK_ECHO_FULLNESS : getSuccessEchoFullness(streakCount);
  const echo = build(ex, { fullness });
  return echo?.events?.length ? echo : null;
}

/** Zeit vom letzten Ton bis zur nächsten Aufgabe: Der Klang soll verklungen sein und einen Moment nachwirken. */
function getSuccessEchoTailMs() {
  const reverb = audioEngine.getActiveChordStems().map(stem => audioEngine.instrumentReverbMix[stem] || 0);
  return Math.max(0, ...reverb) > ECHO_ROOM_MIN_REVERB ? ECHO_ROOM_TAIL_MS : ECHO_TAIL_MS;
}

/**
 * Spielt die klingende Antwort und liefert die Wartezeit bis zur nächsten Aufgabe in ms. Alle Töne sind sofort geplant;
 * stopPlayback() nimmt auch die noch nicht erklungenen zurück, deshalb hängt die Sitzung nur an der playbackId.
 */
function playSuccessEcho(ex, echo, advance, { startAtSec = 0 } = {}) {
  prepareAudioNonBlocking();
  const nowSec = getAudioClockSec();
  const startAt = Math.max(nowSec + audioEngine.getScheduleLookaheadSec(), startAtSec);
  const leadSec = startAt - nowSec;
  echo.events.forEach(ev => {
    audioEngine.playStep(ev.notes.map(midiToNote), ev.dur, null, "success-echo", {
      atTime: startAt + ev.at, velocity: ev.velocity, level: ev.level, legato: false, releaseSec: ev.releaseSec
    });
  });
  (echo.percussion || []).forEach(([at, kind, velocity]) => {
    audioEngine.triggerPercussion(kind, startAt + at, velocity, null, "playback");
  });
  successEchoSession = { ex, advance, playbackId: audioEngine.playbackId, startedAt: Date.now() };
  followSuccessEchoSteps(echo, leadSec);
  return Math.round((leadSec + (echo.endSec || ECHO_END_SEC)) * 1000) + getSuccessEchoTailMs();
}

/** Die Kacheln der Aufgabe laufen mit dem Klang mit, wie bei der Wiedergabe */
function followSuccessEchoSteps({ steps = [], endSec = ECHO_END_SEC }, leadSec) {
  if (!steps.length) return;
  const mark = active => {
    if (!isSuccessEchoActive()) return;
    steps.forEach(({ index }) => document.getElementById(`barCard_${index}`)?.classList.toggle("bar-active", index === active));
  };
  steps.forEach(({ at, index }) => audioEngine.registerTimer(() => mark(index), Math.round((leadSec + at) * 1000)));
  audioEngine.registerTimer(() => mark(null), Math.round((leadSec + endSec) * 1000));
}

/**
 * Für Übungen mit eigenem Antwortweg (Melodie, Diktat, Nachklopfen …): spielt die klingende Antwort, falls es eine gibt, und geht
 * frühestens nach minMs mit advance weiter. Ohne autoNext klingt sie nur nach, die Aufgabe bleibt stehen.
 */
function continueWithSuccessEcho(ex, echo, minMs, advance, { autoNext = true, startAtSec = 0 } = {}) {
  const echoMs = echo ? playSuccessEcho(ex, echo, autoNext ? advance : null, { startAtSec }) : 0;
  if (!autoNext) return;
  const playbackId = audioEngine.playbackId;
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId === playbackId) advance();
  }, holdForStageMoment(Math.max(minMs, echoMs), echo ? advance : null));
}

function isSuccessEchoActive() {
  return Boolean(successEchoSession)
    && successEchoSession.playbackId === audioEngine.playbackId
    && successEchoSession.ex === state.currentExercise;
}

/** Tipp während des Nachklangs: sofort weiter zur nächsten Aufgabe. Geht die Übung nicht von selbst weiter, wird es nur still. */
function skipSuccessEcho({ guard = true } = {}) {
  if (!isSuccessEchoActive() || (guard && Date.now() - successEchoSession.startedAt < ECHO_SKIP_GUARD_MS)) return false;
  const { advance } = successEchoSession;
  successEchoSession = null;
  audioEngine.stopPlayback();
  advance?.();
  return Boolean(advance);
}

function initSuccessEcho() {
  document.getElementById("centralStageCard")?.addEventListener("click", ev => {
    if (!ev.target?.closest?.("button, a")) skipSuccessEcho();
  });
}
