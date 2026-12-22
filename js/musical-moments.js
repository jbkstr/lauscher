/**
 * Lauscher • Klingende Antwort: Nach einer richtigen Lösung klingen die Töne der Aufgabe kurz nach und kommen in einem
 * Akkord an, in dem sie zu Hause sind. Übungen liefern ihre Töne über den Hook „successEcho“ (js/catalogs.js), ohne Hook
 * bleibt es still. Reine Rückmeldung ohne Wertung und ohne Speicherung; den Ablauf steuert handleDefaultAnswer (js/playback.js).
 */
"use strict";

const SUCCESS_ECHO_ENABLED = true;

// Zeitraster der Resonanz-Ringe (js/mascot-fx.js, 125 BPM): Sechzehntel 120 ms
const ECHO_SIXTEENTH_SEC = 0.12;
const ECHO_END_SEC = 1.25;            // ab hier klingen alle Töne aus
const ECHO_TAIL_MS = 850;             // 0,4 s Ausklang, dann rund eine halbe Sekunde Stille vor der nächsten Aufgabe
const ECHO_ROOM_TAIL_MS = 1250;       // mit viel Hall (Streicher, Bläser, Stimme, Konzertsaal) klingt es 0,3 bis 0,6 s länger aus
const ECHO_ROOM_MIN_REVERB = 0.3;
const ECHO_SKIP_GUARD_MS = 320;       // ein Doppeltipp auf die Antwort überspringt den Klang nicht

// Leiser als die Aufgabe. Nie unter 0,41: Darunter lädt das Klavier eigens seine leise Anschlagsstufe nach.
const ECHO_VELOCITY = Object.freeze({ first: 0.6, second: 0.72, arrival: 0.66, left: 0.46, run: 0.46, runEnd: 0.42, runPair: 0.6 });

// Lage: Bass H1–Fis3, mindestens eine Quinte unter dem tiefsten Klangton; der Lauf bleibt zwischen A3 und G5 (voll: C6)
const ECHO_BASS_MAX_MIDI = 54;
const ECHO_BASS_OCTAVE_MIN_MIDI = 48;
const ECHO_RUN_MIN_MIDI = 57;
const ECHO_RUN_MAX_MIDI = 79;
const ECHO_RUN_MAX_MIDI_FULL = 84;

/**
 * Sechs Spielweisen, damit die Antwort nicht immer gleich klingt. In Sechzehnteln: second = zweiter Aufgabenton, chord =
 * Ankunft mit der Begleitung, run = Einsätze der freien Akkordtöne (der letzte Wert gilt für alle weiteren); tones = wie
 * viele es ohne Serie sind (sonst zwei).
 */
const ECHO_STYLES = Object.freeze([
  // der Akkord steigt über der Begleitung auf
  { id: "roll", second: 2, chord: 4, run: [5, 6, 7, 8], register: "above" },
  // Akkord zusammen, ein Ton kommt nach
  { id: "grip", second: 2, chord: 4, run: [4, 6, 7, 8], register: "inside" },
  // Begleitung von unten gebrochen
  { id: "wave", second: 2, chord: 4, run: [6, 6, 7, 8], register: "above", brokenBass: true },
  // punktiert, wie eine kleine Fanfare
  { id: "fanfare", second: 3, chord: 4, run: [4, 7, 8], register: "above", tones: 3 },
  // kurzer Auftakt, dann fallen Töne von oben herab
  { id: "drops", second: 1, chord: 2, run: [4, 5, 6, 7, 8], register: "above", tones: 3, falling: true },
  // ruhig, alles kommt zusammen an
  { id: "choral", second: 3, chord: 6, run: [6], register: "inside" }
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

/** Heimat-Akkord zu einem Intervall: Zieltöne, Begleitung (left) und aufsteigender Lauf (run) aus freien Akkordtönen. */
function buildIntervalEchoVoicing(lowMidi, highMidi, home, { startsHigh = false, register = "above", runLength = 2, full = false } = {}) {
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
  const top = Math.max(...upper);

  const bass = getHighestMidiOfPc(tonicPc, Math.min(ECHO_BASS_MAX_MIDI, lowest - 7));
  const left = [bass];
  if (bass + 7 < lowest) left.push(bass + 7);

  // Sonst nur freie Akkordtöne; mit der Serie nimmt der Lauf klingende Töne mit, damit er nicht springt
  const leftTop = Math.max(...left);
  const ladder = [];
  for (let m = Math.max(ECHO_RUN_MIN_MIDI, leftTop + 1); m <= (full ? ECHO_RUN_MAX_MIDI_FULL : ECHO_RUN_MAX_MIDI); m++) {
    if (chordPcs.includes(normalizePitchClass(m)) && (full || !upper.includes(m))) ladder.push(m);
  }
  const wantsInside = register === "inside" || lowest - leftTop > 12;
  const wantedStart = wantsInside
    ? ladder.findIndex(m => !upper.includes(m))
    : ladder.findIndex(m => m > top);
  const lastStart = Math.max(0, ladder.length - runLength);
  const start = wantedStart < 0 ? lastStart : Math.min(wantedStart, lastStart);
  const run = ladder.slice(start, start + runLength);
  if (arrivals.includes(run[0])) run.shift(); // schlägt schon mit dem Akkord an: Der Lauf geht von dort weiter
  return { arrivals, left, run };
}

/** Tonart-Name, wenn die Oberfläche beide Aufgabentöne so schreibt, wie sie dort heißen (sonst z. B. „Des“ neben cis-Moll). */
function getIntervalEchoKeyName(ex, tonicPc, isMinor) {
  const keyCode = CHORD_ROOT_KEY_BY_PC[tonicPc];
  const fits = tonicName => {
    const { letterIdx } = parseSpelledRootKey(tonicName);
    return [[ex.effectiveRootMidi, ex.refPreferFlat], [ex.targetMidi, ex.targetPreferFlat]].every(([midi, flat]) =>
      spellMidiOnLetter(midi, letterIdx + ECHO_LETTER_STEPS[normalizePitchClass(midi - tonicPc)], true) === midiToGermanNote(midi, Boolean(flat)));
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
  const { arrivals, left, run } = buildIntervalEchoVoicing(low, high, home, {
    startsHigh, register: style.register, runLength: (style.tones || 2) + Math.min(2, fullness), full: fullness > 0
  });
  if (style.falling) run.reverse();
  // Liegt die Quinte der Begleitung zu hoch, gibt es unten nichts zu brechen: Der Akkord steigt gleich auf
  const plan = style.brokenBass && left.length < 2 ? ECHO_STYLES[0] : style;

  const events = [];
  const add = (at, notes, velocity, until = ECHO_END_SEC) => {
    if (!notes.length) return;
    // Wer weitergeht, reicht knapp in den nächsten Ton hinein und wird dann abgedämpft (sauber gebunden)
    const movesOn = until < ECHO_END_SEC;
    events.push({ at, dur: until - at + (movesOn ? 0.04 : 0), notes, velocity, ...(movesOn ? { staccato: true } : {}) });
  };

  // Zweimal derselbe Ton braucht mindestens eine Achtel Abstand
  const secondStep = Math.max(plan.second, first === second ? 2 : 1);
  const chordStep = Math.max(plan.chord, secondStep + 1);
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

  // Nach zehn richtigen in Folge bekommt der Bass seine tiefe Oktave
  const bass = fullness >= 3 && left[0] >= ECHO_BASS_OCTAVE_MIN_MIDI ? [left[0] - 12, left[0]] : [left[0]];
  if (plan.brokenBass) {
    add(chordAt, bass, ECHO_VELOCITY.left);
    add(chordAt + ECHO_SIXTEENTH_SEC, left.slice(1), ECHO_VELOCITY.left);
  } else {
    add(chordAt, [...bass, ...left.slice(1)], ECHO_VELOCITY.left);
  }
  // Freie Akkordtöne nach Einsätzen; was gerade erst angeschlagen wurde, klopft nicht gleich noch einmal
  const steps = run.map((_, i) => plan.run[Math.min(i, plan.run.length - 1)]);
  [...new Set(steps)].forEach(step => {
    const i = steps.indexOf(step);
    const at = step * ECHO_SIXTEENTH_SEC;
    const justStruck = midi => events.some(ev => ev.notes.includes(midi) && at - ev.at < 0.2);
    const fading = ECHO_VELOCITY.run - (ECHO_VELOCITY.run - ECHO_VELOCITY.runEnd) * (i / Math.max(1, run.length - 1));
    add(at, run.filter((midi, n) => steps[n] === step && !justStruck(midi)), plan.brokenBass && i === 0 ? ECHO_VELOCITY.runPair : fading);
  });

  const label = ex.targetItem.label;
  const keyName = keyNameOf(home);
  const caption = !keyName ? "" : home.dominant
    ? tf("{label} • führt nach {key}", "{label} • resolves to {key}", { label, key: keyName })
    : tf("{label} • hier in {key}", "{label} • here in {key}", { label, key: keyName });
  // Bricht der Text um, bleibt der Punkt beim Intervall
  return { events: events.sort((a, b) => a.at - b.at), caption: caption.replace(" •", "\u00a0•") };
}

registerExerciseMode([...INTERVAL_ECHO_MODES], { successEcho: buildIntervalSuccessEcho });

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

/** Ab 3, 5 und 10 richtigen Antworten in Folge klingt die Antwort eine Spur voller. */
function getSuccessEchoFullness(streakCount) {
  return [3, 5, 10].filter(min => streakCount >= min).length;
}

/** Klingende Antwort zur gelösten Aufgabe: { events, caption } oder null, wenn es still bleiben soll. */
function prepareSuccessEcho(ex, streakCount = 0) {
  if (!SUCCESS_ECHO_ENABLED || !ex || state.exam?.active || state.listenOnly?.active || !shouldPlayCorrectAnswerAudio()) return null;
  const build = getExerciseModeHandler(ex.type, "successEcho");
  if (typeof build !== "function") return null;
  // Ohne hörbaren Akkordklang (stumm, Mixer aus, Ton noch nie gestartet) geht es ohne Wartezeit weiter
  if (!audioEngine.isInitialized || state.master.muted || !(state.master.volume > 0) || !audioEngine.getActiveChordStems().length) return null;
  const echo = build(ex, { fullness: getSuccessEchoFullness(streakCount) });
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
function playSuccessEcho(ex, echo, advance) {
  prepareAudioNonBlocking();
  const leadSec = audioEngine.getScheduleLookaheadSec();
  const startAt = getAudioClockSec() + leadSec;
  echo.events.forEach(ev => {
    audioEngine.playStep(ev.notes.map(midiToNote), ev.dur, null, "success-echo", {
      atTime: startAt + ev.at, velocity: ev.velocity, legato: false, ...(ev.staccato ? { staccato: true } : {})
    });
  });
  successEchoSession = { ex, advance, playbackId: audioEngine.playbackId, startedAt: Date.now() };
  return Math.round((leadSec + ECHO_END_SEC) * 1000) + getSuccessEchoTailMs();
}

function isSuccessEchoActive() {
  return Boolean(successEchoSession)
    && successEchoSession.playbackId === audioEngine.playbackId
    && successEchoSession.ex === state.currentExercise;
}

/** Tipp während des Nachklangs: sofort weiter zur nächsten Aufgabe. */
function skipSuccessEcho({ guard = true } = {}) {
  if (!isSuccessEchoActive() || (guard && Date.now() - successEchoSession.startedAt < ECHO_SKIP_GUARD_MS)) return false;
  const { advance } = successEchoSession;
  successEchoSession = null;
  audioEngine.stopPlayback();
  advance();
  return true;
}

function initSuccessEcho() {
  document.getElementById("centralStageCard")?.addEventListener("click", ev => {
    if (!ev.target?.closest?.("button, a")) skipSuccessEcho();
  });
}
