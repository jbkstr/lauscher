/** C4/C5 – gemeinsame Taktzeit, getrennte Stimmen und satztreue Wiedergabe. */
"use strict";

// Die Schlüssel von voices (upper, lower, …) bleiben auch bei gleicher Lage oder Dauer stabil.
function createVoiceDictationScore(voices, { keyCode = "C", tonality = "major", meterKey = "4/4" } = {}) {
  const meter = MELODY_DICT_METERS[meterKey];
  const parts = Object.values(voices);
  const barCount = parts[0]?.bars.length;
  if (!meter || !barCount || !HARMONIC_DATA.roots[keyCode] || !["major", "minor"].includes(tonality) ||
    parts.length < 2 || parts.some(part =>
    !NOTATION_CLEFS[part.clefId] || part.bars.length !== barCount ||
    part.bars.some(bar => getRhythmBarTotalTicks(bar) !== meter.barTicks ||
      bar.some(ev => !Number.isInteger(ev.ticks) || ev.ticks <= 0))
  )) throw new RangeError("Invalid voice dictation score");
  const { keySig } = getMelodyNotationKey({ keyCode, tonality });
  return { keyCode, tonality, keySig, ...meter, barCount, voices };
}

// Ein gemeinsamer Satz auch über Abschnittsgrenzen. Die Außenstimmen sind Viertel
// im selben Raster wie die Akkorde. Keine erneute Stimmführung beim Abspielen.
function createVoiceCadenceScore(degreeKeys, keyCode = "C", tonality = "major") {
  const rootMidi = HARMONIC_DATA.roots[keyCode]?.midi;
  if (!Number.isInteger(rootMidi) || !degreeKeys.length || degreeKeys.length % 4 ||
      degreeKeys.some(key => !HARMONIC_DATA.degrees[key])) throw new RangeError("Invalid cadence");
  const chords = voiceCadenceProgression(degreeKeys, rootMidi);
  const notationKey = getMelodyNotationKey({ keyCode, tonality });
  const scale = getSolfegeScaleSteps(tonality, tonality === "minor" ? "harmonic-minor" : "major");
  const voices = { upper: { clefId: "treble", bars: [] }, lower: { clefId: "bass", bars: [] } };
  chords.forEach(({ bassMidi, midis }, i) => {
    const degree = HARMONIC_DATA.degrees[degreeKeys[i]];
    if (!Number.isInteger(bassMidi) || normalizePitchClass(bassMidi - rootMidi) !== normalizePitchClass(degree.bassOffset) ||
        midis.some(midi => midi <= bassMidi)) throw new RangeError("Invalid cadence bass");
    for (const [id, voice] of Object.entries(voices)) {
      const midi = id === "upper" ? Math.max(...midis) : bassMidi;
      const step = scale.findIndex(tone => tone.semitones === normalizePitchClass(midi - rootMidi));
      const { staffStep, accidental } = spellMelodyPitch(midi, step < 0 ? null : step, notationKey, voice.clefId);
      if (i % 4 === 0) voice.bars.push([]);
      voice.bars[Math.floor(i / 4)].push({
        kind: "note", base: "quarter", ticks: MELODY_DICT_BASE_TICKS.quarter, staffStep, accidental
      });
    }
  });
  return { ...createVoiceDictationScore(voices, { keyCode, tonality }), chords };
}

// Der Taktanfang ist absolut, auch wenn im Entwurf noch ein ganzer Takt fehlt.
function getVoiceDictationSpans(score, id, draftBars = null) {
  const { clefId, bars } = score.voices[id];
  return (draftBars || bars).flatMap((bar, index) => {
    const notes = resolveMelodyDictationBar(score.keySig, bar, { clefId, draftMode: draftBars !== null });
    const offset = index * score.barTicks;
    return melodyBarToSoundSpans(notes).spans.map(span => ({
      ...span, start: offset + span.start, end: offset + span.end
    }));
  });
}

function createVoiceDictationEditor(score) {
  const ids = Object.keys(score.voices);
  const drafts = {};
  const views = {};
  const history = {};
  for (const id of ids) {
    drafts[id] = Array.from({ length: score.barCount }, () => []);
    views[id] = { cursorStep: 4, selectedValue: "quarter", dottedMode: false, selectedEventIndex: null };
    history[id] = [];
  }
  return { drafts, views, history, activeId: ids[0], bar: 0, tick: 0, barTicks: score.barTicks };
}

// Der Zeitanker bleibt mitten in einer langen Note erhalten. So führt der Rückwechsel
// zum ursprünglichen Schlag, auch wenn die andere Stimme dort noch leer ist.
function selectVoiceDictationPosition(editor, id, bar = editor.bar, tick = editor.tick) {
  const events = editor.drafts[id]?.[bar];
  if (!events || !Number.isInteger(tick) || tick < 0 || tick >= editor.barTicks) {
    throw new RangeError("Invalid voice position");
  }
  let end = 0;
  const index = events.findIndex(ev => {
    end += ev.ticks;
    return tick < end;
  });
  editor.activeId = id;
  editor.bar = bar;
  editor.tick = tick;
  editor.views[id].selectedEventIndex = index < 0 ? null : index;
}

function replaceVoiceDictationBar(editor, events) {
  const { activeId: id, bar, tick } = editor;
  const stack = editor.history[id];
  stack.push({ bar, tick, events: editor.drafts[id][bar], view: { ...editor.views[id] } });
  if (stack.length > 60) stack.shift();
  editor.drafts[id][bar] = cloneMelodyDictBar(events);
  selectVoiceDictationPosition(editor, id);
}

function undoVoiceDictationEdit(editor) {
  const id = editor.activeId;
  const previous = editor.history[id].pop();
  if (!previous) return false;
  editor.drafts[id][previous.bar] = previous.events;
  editor.views[id] = previous.view;
  selectVoiceDictationPosition(editor, id, previous.bar, previous.tick);
  return true;
}

function evaluateVoiceDictation(score, drafts) {
  const results = {};
  for (const [id, { bars, clefId }] of Object.entries(score.voices)) {
    results[id] = evaluateMelodyDictation(score.keySig, bars, drafts[id], score.barTicks, clefId);
  }
  const statuses = Object.values(results).map(result => result.status);
  const status = ["invalid", "wrong", "redundant", "correct"].find(value => statuses.includes(value));
  return { status, results };
}

function planVoiceDictationPlayback(score, { voiceIds = null } = {}) {
  if (score.chords && !voiceIds) {
    return score.chords.map((chord, i) => ({
      start: i * score.ticksPerBeat, end: (i + 1) * score.ticksPerBeat,
      notes: chord.midis.map(midiToNote), bass: midiToNote(chord.bassMidi)
    }));
  }
  // Gleichzeitig beginnende, gleich lange Töne gemeinsam anschlagen. Verschiedene
  // Dauern bleiben getrennt, beziehen sich aber auf dieselbe Audiozeit.
  const ids = Array.isArray(voiceIds) && voiceIds.length
    ? voiceIds.filter(id => Object.prototype.hasOwnProperty.call(score.voices, id))
    : Object.keys(score.voices);
  const groups = new Map();
  for (const id of ids) {
    for (const { start, end, noteName } of getVoiceDictationSpans(score, id)) {
      const key = `${start}:${end}`;
      if (!groups.has(key)) groups.set(key, { start, end, notes: [], bass: null });
      groups.get(key).notes.push(noteName);
    }
  }
  return Array.from(groups.values()).sort((a, b) => a.start - b.start);
}

// Aufruf synchron aus der Nutzeraktion. Ausschließlich die vorhandene Playback-Sitzung
// nutzen, damit auch Hintergrundwechsel und PWA-Updates den üblichen Regeln folgen.
function playVoiceDictation(score, bpm = 90, { voiceIds = null, onEnded = null } = {}) {
  if (!Number.isFinite(bpm) || bpm <= 0) throw new RangeError("Invalid tempo");
  stopPlayback({ preserveStage: true });
  prepareAudioNonBlocking();
  const mix = audioEngine.getVoiceDictationMixStatus();
  if (state.master.muted || !state.master.volume) return "muted";
  if (mix !== "ready") return mix;
  const id = audioEngine.playbackId;
  const view = state.currentView;
  const exercise = state.currentExercise;
  const secondsPerTick = 60 / bpm / score.ticksPerBeat;
  const steps = planVoiceDictationPlayback(score, { voiceIds });
  const lead = Math.max(0.05, audioEngine.getScheduleLookaheadSec());
  const base = audioEngine.getAudioTime() + lead;
  state.isPlaying = true;
  updatePlayButtonUI(true);
  for (const step of steps) {
    const offset = step.start * secondsPerTick;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== id || !state.isPlaying) return;
      if (view !== state.currentView || exercise !== state.currentExercise ||
          audioEngine.getVoiceDictationMixStatus() !== "ready") {
        stopPlayback({ preserveStage: true });
        return;
      }
      audioEngine.playStep(step.notes, (step.end - step.start) * secondsPerTick * 0.94,
        step.bass, score.chords && !voiceIds ? "cadence" : "melody-note", {
          atTime: base + offset, exactVoices: true, guitarVoicing: false, legato: false
        });
    }, Math.max(0, offset * 1000 - 100));
  }
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== id) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (typeof onEnded === "function") onEnded();
  }, (lead + score.barCount * score.barTicks * secondsPerTick) * 1000);
  return "playing";
}
