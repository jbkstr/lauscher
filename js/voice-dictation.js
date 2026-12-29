/** C4/C5 – gemeinsame Taktzeit, getrennte Stimmen und satztreue Wiedergabe. */
"use strict";

const VOICE_DICT_EXTRA_METERS = Object.freeze({
  "2/4": Object.freeze({ meterKey: "2/4", beatsPerBar: 2, ticksPerBeat: 12, barTicks: 24 })
});

const VOICE_DICT_DEFAULT_SWING_RATIO = 2 / 3;

// Tonika vor dem ersten Abspielen (Akkordfolgen- und Melodiediktat): Klangdauer und Beginn der Aufgabe.
// Die Stille dazwischen trennt den Bezug vom ersten Klang der Aufgabe.
const DICTATION_TONIC_SEC = 1.2;
const DICTATION_TONIC_LEAD_SEC = 2;

/** Merkt sich, dass gerade die Tonika klingt, und lässt ihren Knopf leuchten. */
function setDictationTonicPlaying(ex, playing) {
  ex.playingTonic = playing;
  document.getElementById("tonicRefBtn")?.classList.toggle("btn-active", playing);
}

function showDictationTonicStage(ex) {
  setCentralStageMode("stage-playing");
  updateStageMascot("listening");
  document.getElementById("stageSubtext").textContent = tr("Tonika", "Tonic");
  document.getElementById("stageMainText").textContent = ex.keyName;
  document.getElementById("stageFunctionText").textContent = tr("Merk dir diesen Klang: Das ist dein Zuhause.", "Remember this sound: this is home.");
  renderStageStreakUI();
}

function getVoiceDictationMeter(meterKey) {
  return MELODY_DICT_METERS[meterKey] || VOICE_DICT_EXTRA_METERS[meterKey] || null;
}

// Trennt geschriebene Notation von der gespielten Zeitachse.
// Im Swing werden nur ungebundene Achtelpaare innerhalb desselben Schlags lang–kurz verteilt.
// Taktgrenzen, Pausen, Bindungen, echte Triolen und die Gesamtdauer bleiben unverändert.
function interpretMelodyBarForPlayback(resolvedEvents, { ticksPerBeat = 12, barTicks = 48, feel = "straight", swingRatio = VOICE_DICT_DEFAULT_SWING_RATIO, initialTiedFromPrev = false } = {}) {
  const events = Array.from(resolvedEvents || []);
  const isSwing = feel === "swing" && Number.isInteger(ticksPerBeat) && ticksPerBeat >= 2 && ticksPerBeat % 2 === 0;
  const ratio = Number.isFinite(swingRatio) && swingRatio > 0.5 && swingRatio < 0.85 ? swingRatio : VOICE_DICT_DEFAULT_SWING_RATIO;
  const halfBeat = ticksPerBeat / 2;
  const longDur = ticksPerBeat * ratio;
  const shortDur = ticksPerBeat - longDur;
  const spans = [];
  let cursor = 0;
  let tiedFromPrev = Boolean(initialTiedFromPrev);
  let i = 0;
  while (i < events.length) {
    const ev = events[i];
    const dur = Number(ev?.ticks) || 0;
    const next = events[i + 1];
    const canSwingPair = isSwing && !tiedFromPrev
      && ev?.kind === "note" && ev.note && next?.kind === "note" && next.note
      && !ev.tuplet && !next.tuplet
      && ev.base === "eighth" && !ev.dotted && dur === halfBeat
      && next.base === "eighth" && !next.dotted && Number(next.ticks) === halfBeat
      && !ev.tiedToNext && !next.tiedToNext
      && cursor % ticksPerBeat === 0 && cursor + ticksPerBeat <= barTicks;
    if (canSwingPair) {
      spans.push({
        start: cursor,
        end: cursor + longDur,
        midi: ev.note.midi,
        staffStep: ev.note.staffStep,
        accidental: ev.note.accidental,
        shownAccidental: ev.note.shownAccidental,
        noteName: ev.note.noteName,
        displayName: ev.note.displayName,
        articulation: ev.articulation || "legato",
        swung: true,
        swingPos: "long",
        redundantAccidental: Boolean(ev.redundantAccidental)
      });
      spans.push({
        start: cursor + longDur,
        end: cursor + ticksPerBeat,
        midi: next.note.midi,
        staffStep: next.note.staffStep,
        accidental: next.note.accidental,
        shownAccidental: next.note.shownAccidental,
        noteName: next.note.noteName,
        displayName: next.note.displayName,
        articulation: next.articulation || "normal",
        swung: true,
        swingPos: "short",
        redundantAccidental: Boolean(next.redundantAccidental)
      });
      cursor += ticksPerBeat;
      tiedFromPrev = false;
      i += 2;
      continue;
    }
    if (ev?.kind === "note" && ev.note) {
      const prev = spans[spans.length - 1];
      if (tiedFromPrev && prev && prev.midi === ev.note.midi && prev.staffStep === ev.note.staffStep) {
        prev.end += dur;
        if (ev.redundantAccidental) prev.redundantAccidental = true;
      } else {
        spans.push({
          start: cursor,
          end: cursor + dur,
          midi: ev.note.midi,
          staffStep: ev.note.staffStep,
          accidental: ev.note.accidental,
          shownAccidental: ev.note.shownAccidental,
          noteName: ev.note.noteName,
          displayName: ev.note.displayName,
          ...(ev.articulation ? { articulation: ev.articulation } : {}),
          swung: false,
          redundantAccidental: Boolean(ev.redundantAccidental)
        });
      }
      tiedFromPrev = Boolean(ev.tiedToNext);
    } else {
      tiedFromPrev = false;
    }
    cursor += dur;
    i += 1;
  }
  return { spans, totalTicks: cursor, feel: isSwing ? "swing" : "straight", swingRatio: ratio };
}

// Die Schlüssel von voices (upper, lower, …) bleiben auch bei gleicher Lage oder Dauer stabil.
function createVoiceDictationScore(voices, { keyCode = "C", tonality = "major", meterKey = "4/4" } = {}) {
  const meter = getVoiceDictationMeter(meterKey);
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
// Unterstützt 2 (2/4), 3 (3/4) sowie Vielfache von 4 Akkorden (4/4, z. B. 4 oder 12).
function createVoiceCadenceScore(degreeKeys, keyCode = "C", tonality = "major", { resolveDominant = false } = {}) {
  const rootMidi = HARMONIC_DATA.roots[keyCode]?.midi;
  const len = Array.isArray(degreeKeys) ? degreeKeys.length : 0;
  const validLen = len === 2 || len === 3 || (len >= 4 && len % 4 === 0);
  if (!Number.isInteger(rootMidi) || !validLen ||
      degreeKeys.some(key => !HARMONIC_DATA.degrees[key])) throw new RangeError("Invalid cadence");
  const meterKey = len === 2 ? "2/4" : len === 3 ? "3/4" : "4/4";
  const sectionSize = len < 4 ? len : 4;
  const chords = voiceCadenceProgression(degreeKeys, rootMidi, { resolveDominant });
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
      if (i % sectionSize === 0) voice.bars.push([]);
      voice.bars[Math.floor(i / sectionSize)].push({
        kind: "note", base: "quarter", ticks: MELODY_DICT_BASE_TICKS.quarter, staffStep, accidental
      });
    }
  });
  return { ...createVoiceDictationScore(voices, { keyCode, tonality, meterKey }), chords, sectionSize };
}

// Der Taktanfang ist absolut, auch wenn im Entwurf noch ein ganzer Takt fehlt.
// Haltebögen am Taktende verbinden sich bei gleicher Tonhöhe nahtlos mit dem Folgetakt.
function getVoiceDictationSpans(score, id, draftBars = null, options = null) {
  const { clefId, bars } = score.voices[id];
  const feel = options?.feel ?? score.feel ?? "straight";
  const swingRatio = options?.swingRatio ?? score.swingRatio ?? VOICE_DICT_DEFAULT_SWING_RATIO;
  const sourceBars = draftBars || bars;
  const resolvedBars = resolveMelodyDictationBars(score.keySig, sourceBars, { clefId, draftMode: draftBars !== null });
  const spans = [];
  let prevBarTiedOut = false;
  resolvedBars.forEach((notes, index) => {
    const offset = index * score.barTicks;
    const interpreted = feel === "swing" || notes.some(ev => ev?.articulation)
      ? interpretMelodyBarForPlayback(notes, {
          ticksPerBeat: score.ticksPerBeat,
          barTicks: score.barTicks,
          feel,
          swingRatio,
          initialTiedFromPrev: prevBarTiedOut
        })
      : melodyBarToSoundSpans(notes);
    interpreted.spans.forEach((span, spIdx) => {
      const absStart = offset + span.start;
      const absEnd = offset + span.end;
      const prev = spans[spans.length - 1];
      if (spIdx === 0 && prevBarTiedOut && prev && prev.end === absStart
        && prev.midi === span.midi && prev.staffStep === span.staffStep) {
        prev.end = absEnd;
        if (span.redundantAccidental) prev.redundantAccidental = true;
      } else {
        spans.push({ ...span, start: absStart, end: absEnd });
      }
    });
    const lastEv = notes[notes.length - 1];
    prevBarTiedOut = Boolean(
      interpreted.totalTicks === score.barTicks && lastEv?.kind === "note" && lastEv.note && lastEv.tiedToNext
    );
  });
  return spans;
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

function planVoiceDictationPlayback(score, { voiceIds = null, barIndex = null, includeAccompaniment = true, feel = null, swingRatio = null } = {}) {
  const singleBar = Number.isInteger(barIndex) && barIndex >= 0 && barIndex < score.barCount ? barIndex : null;
  const barStart = singleBar != null ? singleBar * score.barTicks : 0;
  const barEnd = singleBar != null ? (singleBar + 1) * score.barTicks : score.barCount * score.barTicks;
  if (score.chords && !voiceIds) {
    const hasExplicitTiming = score.chords.length > 0
      && Number.isFinite(score.chords[0].start) && Number.isFinite(score.chords[0].end);
    if (hasExplicitTiming) {
      return score.chords.flatMap((chord, i) => {
        if (chord.end <= barStart || chord.start >= barEnd) return [];
        const relStart = Math.max(chord.start, barStart) - barStart;
        const relEnd = Math.min(chord.end, barEnd) - barStart;
        return [{
          start: relStart, end: relEnd,
          notes: chord.midis.map(midiToNote), bass: chord.bassMidi == null ? null : midiToNote(chord.bassMidi),
          chordIndex: i,
          ...(Number.isFinite(chord.velocity) ? { velocity: chord.velocity } : {}),
          ...(Number.isFinite(chord.level) ? { level: chord.level } : {}),
          ...(chord.legato !== undefined ? { legato: chord.legato } : {})
        }];
      }).sort((a, b) => a.start - b.start);
    }
    const sectionSize = score.sectionSize || score.beatsPerBar || 4;
    const startIdx = singleBar != null ? singleBar * sectionSize : 0;
    const endIdx = singleBar != null ? Math.min(score.chords.length, startIdx + sectionSize) : score.chords.length;
    return score.chords.slice(startIdx, endIdx).map((chord, i) => ({
      start: i * score.ticksPerBeat, end: (i + 1) * score.ticksPerBeat,
      notes: chord.midis.map(midiToNote), bass: chord.bassMidi == null ? null : midiToNote(chord.bassMidi),
      chordIndex: startIdx + i
    }));
  }
  // Gleichzeitig beginnende, gleich lange Töne gemeinsam anschlagen. Verschiedene
  // Dauern bleiben getrennt, beziehen sich aber auf dieselbe Audiozeit.
  const ids = Array.isArray(voiceIds) && voiceIds.length
    ? voiceIds.filter(id => Object.prototype.hasOwnProperty.call(score.voices, id))
    : Object.keys(score.voices || {});
  const spanOpts = {
    feel: feel ?? score.feel ?? "straight",
    swingRatio: swingRatio ?? score.swingRatio ?? VOICE_DICT_DEFAULT_SWING_RATIO
  };
  const groups = new Map();
  for (const id of ids) {
    for (const span of getVoiceDictationSpans(score, id, null, spanOpts)) {
      const { start, end, noteName, articulation, swung, swingPos } = span;
      if (end <= barStart || start >= barEnd) continue;
      // Bei Einzeltakt-Wiedergabe einen über den linken Taktstrich hereingehaltenen Ton weich anspielen,
      // damit keine vermeintliche Pause am Taktanfang entsteht.
      const isTiedInClip = singleBar != null && start < barStart;
      const relStart = isTiedInClip ? 0 : (start - barStart);
      const relEnd = Math.min(end, barEnd) - barStart;
      if (relEnd <= relStart) continue;
      const key = `${relStart}:${relEnd}:${articulation || ""}:${swingPos || ""}:${isTiedInClip ? "in" : ""}`;
      if (!groups.has(key)) {
        groups.set(key, {
          start: relStart, end: relEnd, notes: [], bass: null,
          ...(articulation ? { articulation } : {}),
          ...(swung ? { swung: true, swingPos } : {}),
          ...(isTiedInClip ? { velocity: 0.72 } : {})
        });
      }
      groups.get(key).notes.push(noteName);
    }
  }
  const steps = Array.from(groups.values());
  if (includeAccompaniment && Array.isArray(score.accompaniment) && score.accompaniment.length) {
    score.accompaniment.forEach((chord, idx) => {
      if (!chord || chord.end <= barStart || chord.start >= barEnd) return;
      const relStart = Math.max(chord.start, barStart) - barStart;
      const relEnd = Math.min(chord.end, barEnd) - barStart;
      if (relEnd <= relStart) return;
      steps.push({
        start: relStart,
        end: relEnd,
        notes: chord.midis.map(midiToNote),
        bass: chord.bassMidi == null ? null : midiToNote(chord.bassMidi),
        role: "accompaniment",
        chordIndex: Number.isInteger(chord.chordIndex) ? chord.chordIndex : idx,
        velocity: Number.isFinite(chord.velocity) ? chord.velocity : 0.62,
        legato: chord.legato !== undefined ? chord.legato : "chord",
        gate: Number.isFinite(chord.gate) ? chord.gate : 0.92
      });
    });
  }
  return steps.sort((a, b) => a.start - b.start || (a.role === "accompaniment" ? -1 : 0) - (b.role === "accompaniment" ? -1 : 0));
}

// Aufruf synchron aus der Nutzeraktion. Ausschließlich die vorhandene Playback-Sitzung
// nutzen, damit auch Hintergrundwechsel und PWA-Updates den üblichen Regeln folgen.
// tonic ({ notes, bass }) klingt vorab, die Aufgabe samt Markierung beginnt entsprechend später.
function playVoiceDictation(score, bpm = 90, { voiceIds = null, barIndex = null, tonic = null, includeAccompaniment = true, feel = null, swingRatio = null, onBarChange = null, onStepChange = null, onEnded = null } = {}) {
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
  const steps = planVoiceDictationPlayback(score, { voiceIds, barIndex: singleBar, includeAccompaniment, feel, swingRatio });
  const totalBars = singleBar != null ? 1 : score.barCount;
  const lookahead = Math.max(0.05, audioEngine.getScheduleLookaheadSec());
  const tonicSec = tonic ? DICTATION_TONIC_LEAD_SEC : 0;
  const lead = lookahead + tonicSec;
  const now = audioEngine.getAudioTime();
  const base = now + lead;
  state.isPlaying = true;
  updatePlayButtonUI(true);
  if (tonic) {
    audioEngine.playStep(tonic.notes, DICTATION_TONIC_SEC, tonic.bass, "cadence", {
      atTime: now + lookahead, exactVoices: true, guitarVoicing: false, legato: false
    });
  }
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
  if (typeof onStepChange === "function") {
    const sectionSize = score.sectionSize || score.beatsPerBar || 4;
    const baseStepOffset = singleBar != null ? singleBar * sectionSize : 0;
    const seenStepStarts = new Set();
    for (const step of steps) {
      if (seenStepStarts.has(step.start)) continue;
      seenStepStarts.add(step.start);
      const stepIdx = Number.isInteger(step.chordIndex)
        ? step.chordIndex
        : baseStepOffset + Math.round(step.start / score.ticksPerBeat);
      const offsetMs = (lead + step.start * secondsPerTick) * 1000;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== id || !state.isPlaying) return;
        if (view !== state.currentView || exercise !== state.currentExercise) return;
        onStepChange(stepIdx);
      }, Math.max(0, offsetMs));
    }
  }
  for (const step of steps) {
    const offset = step.start * secondsPerTick;
    const isAccomp = step.role === "accompaniment";
    const stepMode = (score.chords && !voiceIds) || isAccomp ? "cadence" : "melody-note";
    const gate = Number.isFinite(step.gate)
      ? step.gate
      : (step.articulation === "staccato" ? 0.52 : step.articulation === "legato" || step.articulation === "tenuto" ? 0.96 : 0.94);
    const playOpts = {
      atTime: base + offset,
      phrase: { kind: "score" },
      exactVoices: true,
      guitarVoicing: false,
      legato: step.legato !== undefined ? step.legato : (step.articulation === "legato" ? "melody" : false)
    };
    if (Number.isFinite(step.velocity)) {
      playOpts.velocity = step.velocity;
    } else if (step.articulation === "accent") {
      playOpts.velocity = 0.98;
    } else if (step.articulation === "tenuto") {
      playOpts.velocity = 0.92;
    } else if (step.swung) {
      playOpts.velocity = step.swingPos === "short" ? 0.92 : 0.86;
    }
    if (Number.isFinite(step.level)) playOpts.level = step.level;
    if (step.articulation === "staccato") playOpts.staccato = true;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== id || !state.isPlaying) return;
      if (view !== state.currentView || exercise !== state.currentExercise ||
          audioEngine.getVoiceDictationMixStatus() !== "ready") {
        stopPlayback({ preserveStage: true });
        return;
      }
      audioEngine.playStep(step.notes, (step.end - step.start) * secondsPerTick * gate,
        step.bass, stepMode, playOpts);
    }, Math.max(0, (tonicSec + offset) * 1000 - 100));
  }
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== id) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (typeof onBarChange === "function") onBarChange(null);
    if (typeof onStepChange === "function") onStepChange(null);
    if (typeof onEnded === "function") onEnded();
  }, (lead + totalBars * score.barTicks * secondsPerTick) * 1000);
  return "playing";
}
