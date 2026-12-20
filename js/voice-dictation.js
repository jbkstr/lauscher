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

function cloneVoiceDictationBar(events) {
  return Array.from(events || [], ev => {
    const kind = ev.kind === "rest" ? "rest" : (ev.kind === "empty" ? "empty" : "note");
    return {
      kind,
      base: ev.base,
      dotted: Boolean(ev.dotted),
      ticks: Number(ev.ticks) || 0,
      tiedToNext: kind === "note" && Boolean(ev.tiedToNext),
      staffStep: kind === "note" && ev.staffStep != null ? Number(ev.staffStep) : null,
      sign: kind === "note" ? (ev.sign ?? 0) : 0,
      accidental: kind === "note" && ev.accidental != null ? Number(ev.accidental) : null
    };
  });
}

function replaceVoiceDictationBar(editor, events) {
  const { activeId: id, bar, tick } = editor;
  const stack = editor.history[id];
  stack.push({ bar, tick, events: editor.drafts[id][bar], view: { ...editor.views[id] } });
  if (stack.length > 60) stack.shift();
  editor.drafts[id][bar] = cloneVoiceDictationBar(events);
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

function evaluateVoiceDictation(score, drafts, { voiceIds = null } = {}) {
  const ids = Array.isArray(voiceIds) && voiceIds.length
    ? voiceIds.filter(id => Object.prototype.hasOwnProperty.call(score.voices, id))
    : Object.keys(score.voices);
  const results = {};
  for (const id of ids) {
    const { bars, clefId } = score.voices[id];
    const draftBars = drafts[id] || [];
    const incompleteBars = [];
    for (let b = 0; b < bars.length; b++) {
      const bar = Array.from(draftBars[b] || []);
      const emptyIdx = bar.findIndex(ev => ev?.kind === "empty");
      if (emptyIdx >= 0) {
        incompleteBars.push({ bar: b, kind: "incomplete", firstEmptyIndex: emptyIdx, barTicks: score.barTicks });
      }
    }
    if (incompleteBars.length > 0) {
      results[id] = {
        status: "invalid",
        keySigOk: true,
        keySigDetail: "",
        invalidBars: incompleteBars,
        firstInvalidBar: incompleteBars[0].bar,
        wrongBars: [],
        barDetails: Array.from({ length: bars.length }, (_, b) => {
          const inv = incompleteBars.find(item => item.bar === b);
          return { ok: false, invalidKind: inv ? inv.kind : null, rhythmOk: !inv, pitchOk: !inv, pitchDetail: "", redundant: false };
        })
      };
      continue;
    }
    results[id] = evaluateMelodyDictation(score.keySig, bars, draftBars, score.barTicks, clefId);
  }
  const statuses = Object.values(results).map(result => result.status);
  const status = ["invalid", "wrong", "redundant", "correct"].find(value => statuses.includes(value));
  return { status, results };
}

function planVoiceDictationPlayback(score, { voiceIds = null, barIndex = null } = {}) {
  const singleBar = Number.isInteger(barIndex) && barIndex >= 0 && barIndex < score.barCount ? barIndex : null;
  if (score.chords && !voiceIds) {
    const startIdx = singleBar != null ? singleBar * 4 : 0;
    const endIdx = singleBar != null ? Math.min(score.chords.length, startIdx + 4) : score.chords.length;
    return score.chords.slice(startIdx, endIdx).map((chord, i) => ({
      start: i * score.ticksPerBeat, end: (i + 1) * score.ticksPerBeat,
      notes: chord.midis.map(midiToNote), bass: midiToNote(chord.bassMidi)
    }));
  }
  // Gleichzeitig beginnende, gleich lange Töne gemeinsam anschlagen. Verschiedene
  // Dauern bleiben getrennt, beziehen sich aber auf dieselbe Audiozeit.
  const ids = Array.isArray(voiceIds) && voiceIds.length
    ? voiceIds.filter(id => Object.prototype.hasOwnProperty.call(score.voices, id))
    : Object.keys(score.voices);
  const barStart = singleBar != null ? singleBar * score.barTicks : 0;
  const barEnd = singleBar != null ? (singleBar + 1) * score.barTicks : score.barCount * score.barTicks;
  const groups = new Map();
  for (const id of ids) {
    for (const { start, end, noteName } of getVoiceDictationSpans(score, id)) {
      if (start < barStart || start >= barEnd) continue;
      const relStart = start - barStart;
      const relEnd = Math.min(end, barEnd) - barStart;
      const key = `${relStart}:${relEnd}`;
      if (!groups.has(key)) groups.set(key, { start: relStart, end: relEnd, notes: [], bass: null });
      groups.get(key).notes.push(noteName);
    }
  }
  return Array.from(groups.values()).sort((a, b) => a.start - b.start);
}

// Aufruf synchron aus der Nutzeraktion. Ausschließlich die vorhandene Playback-Sitzung
// nutzen, damit auch Hintergrundwechsel und PWA-Updates den üblichen Regeln folgen.
function playVoiceDictation(score, bpm = 90, { voiceIds = null, barIndex = null, onBarChange = null, onEnded = null } = {}) {
  if (!Number.isFinite(bpm) || bpm <= 0) throw new RangeError("Invalid tempo");
  const singleBar = Number.isInteger(barIndex) && barIndex >= 0 && barIndex < score.barCount ? barIndex : null;
  stopPlayback({ preserveStage: true });
  prepareAudioNonBlocking();
  const mix = audioEngine.getVoiceDictationMixStatus();
  if (state.master.muted || !state.master.volume) return "muted";
  if (mix !== "ready") return mix;
  const id = audioEngine.playbackId;
  const view = state.currentView;
  const exercise = state.currentExercise;
  const secondsPerTick = 60 / bpm / score.ticksPerBeat;
  const steps = planVoiceDictationPlayback(score, { voiceIds, barIndex: singleBar });
  const totalBars = singleBar != null ? 1 : score.barCount;
  const lead = Math.max(0.05, audioEngine.getScheduleLookaheadSec());
  const base = audioEngine.getAudioTime() + lead;
  state.isPlaying = true;
  updatePlayButtonUI(true);
  if (typeof onBarChange === "function") {
    for (let i = 0; i < totalBars; i++) {
      const targetBar = singleBar != null ? singleBar : i;
      const offsetMs = (lead + i * score.barTicks * secondsPerTick) * 1000;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== id || !state.isPlaying) return;
        if (view !== state.currentView || exercise !== state.currentExercise) return;
        onBarChange(targetBar);
      }, Math.max(0, offsetMs));
    }
  }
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
    if (typeof onBarChange === "function") onBarChange(null);
    if (typeof onEnded === "function") onEnded();
  }, (lead + totalBars * score.barTicks * secondsPerTick) * 1000);
  return "playing";
}
