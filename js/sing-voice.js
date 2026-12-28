// Eine Stimme aus dem C4-Satz wiedergeben. C2 bewertet ausschließlich Tonhöhen.
"use strict";

function singVoiceHint() {
  return tr("Erst hören, dann allein singen. Nur die Tonfolge zählt.",
    "Listen first, then sing alone. Only pitch order counts.");
}

function singVoiceLevelLabel(level) {
  return [
    tr("Oberstimme aus zwei Stimmen", "Upper of two voices"),
    tr("Unterstimme aus zwei Stimmen", "Lower of two voices"),
    tr("Tiefste von drei Stimmen", "Lowest of three voices")
  ][level - 1];
}

function singVoiceTemplates(level) {
  const part = level === 1 ? "upper" : "lower";
  return getVoiceListeningTemplatesForLevel(level === 3 ? 5 : level).filter(t => {
    const bars = t.voices[part].bars;
    return bars.length === 1 && bars[0].length === 4 && bars[0].every((note, i) =>
      note.r === "q" && (!i || bars[0][i - 1].d !== note.d));
  });
}

function buildSingVoice(level, template, span = getSingMatchVoiceSpan(), variation = 0) {
  const score = realizeVoiceListeningScore(template, "C");
  const part = level === 1 ? "upper" : "lower";
  const names = getVoiceDictationSpans(score, part).map(s => s.noteName);
  const line = names.map(noteToMidi);
  const lo = span[0] - Math.min(...line);
  const hi = span[1] - Math.max(...line);
  const shift = Math.max(lo, Math.min(hi, Math.round((lo + hi) / 2) + variation));
  const midis = line.map(n => n + shift);
  const tonic = 60 + shift;
  const key = getWarmupKeyNameFromMidi(tonic, template.tonality);
  // Der Satz steht in C, sein Stammton ist also schon die Stufe in jeder anderen Tonart
  const labels = midis.map((n, i) =>
    getKeyNoteName({ keyCode: key.keyCode, tonality: template.tonality }, n, SPELLED_NOTE_LETTERS.indexOf(names[i][0]), true));
  const ex = makeSingPhrase("sing-voice", level, singVoiceLevelLabel(level), tonic, template.tonality, key, midis, labels);
  const events = planVoiceDictationPlayback(score).map(step => ({
    atSec: step.start / score.ticksPerBeat * 0.72,
    dur: (step.end - step.start) / score.ticksPerBeat * 0.56,
    notes: step.notes.map(name => midiToNote(noteToMidi(name) + shift)), bass: null,
    mode: "cadence", exactVoices: true, cardIdx: step.start / score.ticksPerBeat
  }));
  ex.singTask.ensemble = { events, totalMs: Math.ceil(Math.max(...events.map(e => e.atSec + e.dur)) * 1000) + 250 };
  ex.reviewKey = template.id;
  return ex;
}

function generateSingVoice() {
  const level = Number(getExerciseModeCurrentLevel("sing-voice"));
  const pool = singVoiceTemplates(level);
  const id = pickTargetKeyWithSessionReview("sing-voice", pool.map(t => t.id), getLastTargetKeyForType("sing-voice"));
  const ex = buildSingVoice(level, pool.find(t => t.id === id), getSingMatchVoiceSpan(), Math.floor(Math.random() * 7) - 3);
  state.currentKey = ex.keyCode;
  return ex;
}

function singVoiceDemo() {
  return { ...buildSingVoice(1, singVoiceTemplates(1)[0]), isTutorialDemo: true };
}

function previewSingVoice(ex, solo = false) {
  prepareAudioNonBlocking();
  abortSingMatchRound();
  audioEngine.stopPlayback();
  playTutorialSingPromptOnly(solo ? { singTask: { ...ex.singTask, ensemble: null } } : ex);
}

function singVoiceGraphic(solo = false) {
  return `<svg viewBox="0 0 260 110" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true">
    <path d="M30 35 L95 22 L165 48 L230 61"/>
    ${solo ? "" : '<path opacity=".5" d="M30 85 L95 72 L165 98 L230 85"/>'}
  </svg>`;
}

const SING_VOICE_TUTORIAL = {
  groupId: "sing-voice", title: () => getSingMatchModeTitle("sing-voice"),
  lens: {
    ...SING_MELODY_TUTORIAL_RECIPE.lens,
    ideaTitle: () => singVoiceLevelLabel(1), ideaText: singVoiceHint,
    ideaSvg: () => singVoiceGraphic(),
    contrastTitle: () => tr("Zusammen und einzeln", "Together and apart"),
    contrastHint: () => singVoiceLevelLabel(1), contrastDoneHint: singVoiceHint,
    contrastSvg: id => singVoiceGraphic(id === "solo"),
    contrastOptions: () => [
      { id: "both", tone: "sage", title: tr("Beide Stimmen", "Both voices"), sub: singVoiceLevelLabel(1),
        play: () => previewSingVoice(singVoiceDemo()) },
      { id: "solo", tone: "peach", title: tr("Oberstimme", "Upper voice"), sub: "Solo",
        play: () => previewSingVoice(singVoiceDemo(), true) }
    ]
  },
  buildCuratedExample: singVoiceDemo,
  guided: {
    ...SING_MELODY_TUTORIAL_RECIPE.guided,
    listenTitle: () => singVoiceLevelLabel(1), listenText: singVoiceHint,
    actTitle: () => tr("Sing die Oberstimme nach", "Sing back the upper voice"), actText: singVoiceHint,
    extraListenAction: { label: () => tr("Beide Stimmen", "Both voices"), onClick: ex => previewSingVoice(ex) },
    extraActAction: { label: () => tr("Oberstimme", "Upper voice"), onClick: ex => previewSingVoice(ex, true) }
  },
  scaffold: { ...SING_MELODY_TUTORIAL_RECIPE.scaffold, anchorText: ex => singVoiceLevelLabel(ex.level) }
};

registerExerciseMode("sing-voice", {
  generate: generateSingVoice, levelLabel: singVoiceLevelLabel,
  play: () => startSingMatchRound({ withPrompt: true }),
  syncHeader: syncSingMatchExerciseHeader,
  tutorialGroup: "sing-voice",
  tutorialMeta: () => ({
    title: getSingMatchModeTitle("sing-voice"),
    intro: singVoiceHint(),
    listen: singVoiceHint(),
    answerPrompt: singVoiceHint
  }),
  tutorialRecipe: SING_VOICE_TUTORIAL
});
