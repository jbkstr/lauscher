/**
 * Lauscher • „Die Bausteine der Musik“ in der Einsteiger-Tour (js/welcome-blocks.js, Lazy-Modul)
 *
 * Vier Karten mit je zwei Klängen zum Vergleichen (#welcomeStepBeginner1). Nichts spielt von selbst,
 * zählt mit oder wird gespeichert.
 * Lädt erst in der Einführung (goToWelcomeStep in js/onboarding.js), nie vor der Startseite des Assistenten.
 */
"use strict";

/**
 * steps: [Töne (MIDI), Dauer in Schlägen, Bass], beatMs: Länge eines Schlags, kind: Vortrag (js/phrasing.js)
 */
const WELCOME_BLOCK_SOUNDS = (() => {
  const C = [[60, 64, 67], 1, 48], F = [[60, 65, 69], 1, 53], G = [[59, 62, 67], 1, 43], HOME = [[60, 64, 67], 2, 48];
  const scale = [72, 71, 69, 67, 65, 64, 62, 60];
  const joy = [2, 1.5, .5, 3, 1, 2, 2, 4];  // Händel zugeschrieben, „Joy to the World“: beginnt mit der Tonleiter abwärts
  return {
    step: { kind: "interval", beatMs: 700, steps: [[[60], 1], [[62], 1.4]] },
    leap: { kind: "interval", beatMs: 700, steps: [[[60], 1], [[69], 1.4]] },
    major: { kind: "chord", beatMs: 1700, steps: [[[60, 64, 67], 1, 48]] },
    minor: { kind: "chord", beatMs: 1700, steps: [[[60, 63, 67], 1, 48]] },
    open: { kind: "cadence", beatMs: 800, steps: [C, F, [G[0], 2, G[2]]] },
    home: { kind: "cadence", beatMs: 800, steps: [C, F, G, HOME] },
    scale: { kind: "scale", beatMs: 360, steps: scale.map((midi, i) => [[midi], i === 7 ? 2 : 1]) },
    song: { kind: "melody", beatMs: 330, steps: scale.map((midi, i) => [[midi], joy[i]]) }
  };
})();

const _welcomeBlocks = { key: null, sound: null };

/** Den Knopf markieren, dessen Klang gerade läuft */
function markPlayingWelcomeBlock() {
  document.querySelectorAll("#welcomeStepBeginner1 [data-welcome-sound]").forEach(btn => {
    btn.classList.toggle("is-playing", btn.dataset.welcomeSound === _welcomeBlocks.key);
  });
}

function stopWelcomeBlocks() {
  if (!_welcomeBlocks.sound) return;
  Object.assign(_welcomeBlocks, { key: null, sound: null });
  audioEngine.stopPlayback();
  markPlayingWelcomeBlock();
}

function playWelcomeBlockStep({ kind, steps, beatMs }, index) {
  const [midis, beats, bass] = steps[index];
  const notes = midis.map(midiToNote);
  const sec = beats * beatMs / 1000;
  if (kind === "interval") {
    const [first, second] = steps.map(([[midi]]) => midiToNote(midi));
    audioEngine.playStep(notes, sec, null, "interval", intervalNoteOptions(first, second, index));
  } else if (kind === "chord") {
    audioEngine.playStep(notes, sec, midiToNote(bass), "chord");
  } else if (kind === "cadence") {
    audioEngine.playStep(notes, sec, midiToNote(bass), "cadence", { phrase: sequencePhrasing("cadence", index, steps.length) });
  } else {
    audioEngine.playStep(notes, sec, null, kind === "scale" ? "interval" : "melody-note", { phrase: sequencePhrasing(kind, index, steps.length) });
  }
}

async function playWelcomeBlock(key) {
  const block = WELCOME_BLOCK_SOUNDS[key];
  if (!block) return;
  audioEngine.stopPlayback();
  const sound = {};
  Object.assign(_welcomeBlocks, { key, sound });
  const isCurrent = () => _welcomeBlocks.sound === sound && isWelcomeOnboardingOpen();
  const finish = () => {
    Object.assign(_welcomeBlocks, { key: null, sound: null });
    markPlayingWelcomeBlock();
  };
  markPlayingWelcomeBlock();
  try {
    if (!(await ensureAudioReadyFor({ trackGen: false, guard: isCurrent }))) {
      if (_welcomeBlocks.sound === sound) finish();
      return;
    }
    let atMs = 0;
    block.steps.forEach(([, beats], index) => {
      const play = () => { if (isCurrent()) playWelcomeBlockStep(block, index); };
      if (index) audioEngine.registerTimer(play, atMs);
      else play();
      atMs += beats * block.beatMs;
    });
    audioEngine.registerTimer(() => { if (isCurrent()) finish(); }, atMs);
  } catch (_) {
    if (_welcomeBlocks.sound !== sound) return;
    finish();
    showAppToast(getWelcomeText("welcome.firstSoundFailed", "Der Ton hat nicht gestartet. Tippe bitte noch einmal."), "error");
  }
}
