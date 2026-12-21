// Jazz harmony. A layout specifies degrees in ascending order, independent of quality.
"use strict";

const JAZZ_VOICING_LEVELS = Object.freeze({
  1: { keys: ["maj7", "7", "m7"], layouts: [[1, 3, 7]] },
  2: { keys: ["maj7", "7", "m7"], layouts: [[1, 7, 3], [1, 3, 5, 7], [1, 7, 3, 5], [1, 5, 7, 3]] },
  3: { keys: ["m7", "m7b5"], layouts: [[1, 3, 5, 7], [1, 7, 3, 5]] },
  // Keep the number of voices fixed. The plain dominant has a doubled root instead of a tension.
  4: { keys: ["7", "7b9", "7s9"], layouts: [[1, 3, 7, 9], [1, 7, 9, 3]] }
});

function buildJazzVoicing(rootKey, key, layout) {
  const rootMidi = HARMONIC_DATA.roots[rootKey].midi - 12;
  const degrees = getChordToneDegrees(key);
  const offsets = HARMONIC_DATA.chords[key].offsets;
  const tones = [];
  for (const slot of layout) {
    const degree = slot === 9 && key === "7" ? 1 : slot;
    const index = degrees.indexOf(degree);
    if (index < 0) throw new RangeError("Unknown jazz chord degree");
    let midi = rootMidi + offsets[index];
    // Lift thirds out of the low register.
    if (tones.length === 1 && degree === 3 && rootMidi < 48) midi += 12;
    while (tones.length && midi <= tones[tones.length - 1].midi) midi += 12;
    tones.push({ degree, midi });
  }
  return { rootKey, rootMidi, key, tones };
}

function buildJazzVoicingChoices(level, rootKey, layoutIndex) {
  const { keys, layouts } = JAZZ_VOICING_LEVELS[level];
  const choices = keys.map(key => buildJazzVoicing(rootKey, key, layouts[layoutIndex]));
  validateJazzVoicings(choices);
  return choices;
}

function validateJazzVoicings(choices) {
  // Register changes alone never establish a different quality.
  const signatures = choices.map(v => {
    const pcs = v.tones.map(t => (t.midi - v.rootMidi) % 12);
    return [...new Set(pcs)].sort((a, b) => a - b).join(",");
  });
  if (new Set(signatures).size !== choices.length) throw new RangeError("Indistinguishable jazz voicings");
}

// The root belongs to the chord stem too, including when the bass fader is down.
function jazzVoicingScore(voicing, broken = false) {
  const midis = voicing.tones.map(t => t.midi);
  const groups = broken ? midis.map(m => [m]) : [midis];
  return {
    barCount: 1, ticksPerBeat: 12, barTicks: groups.length * 12,
    beatsPerBar: groups.length,
    chords: groups.map((notes, i) => ({ midis: notes, bassMidi: i ? null : voicing.rootMidi }))
  };
}
