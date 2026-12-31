/**
 * Lauscher • „Hörst du den Unterschied?“ im Willkommens-Assistenten (js/welcome-blocks.js, Lazy-Modul)
 *
 * Vier Karten mit je zwei gezeichneten Klängen zum Vergleichen (#welcomeStepBlocks). Nichts spielt von selbst,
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

/**
 * Zeichnungen zu den Klängen, 96 × 48. Sie zeigen, was man hört, ohne Noten zu erklären. Tusche ist currentColor,
 * die Flächen färben die Klassen art-* (css/modals-onboarding.css), damit alle Themes stimmen.
 */
const WELCOME_BLOCK_ART = (() => {
  const note = (x, y, cls = "art-main") => `<ellipse class="${cls}" cx="${x}" cy="${y}" rx="6.4" ry="5" transform="rotate(-18 ${x} ${y})"/>`;
  const house = `<path class="art-main" d="M62.5 23.5v17.2q9.5.8 21 0V23.5"/><path class="art-accent" d="M57.5 25.2Q66 18.5 73 9.5q6.5 9 15.5 15.5-15-1.2-31 .2z"/><path class="art-paper" d="M69.5 40.8v-9.3q3.5-3.2 7 0v9.2"/>`;
  const road = `<path d="M5 41.5q14 1.2 26 .2"/><path d="M36 41.4q12-.6 22-.4" stroke-dasharray="4 5"/>`;
  const top = i => 5 + i * 4.8;
  const drawings = {
    step: `<path d="M26 42.5q22 1.2 44-.3" class="art-faint"/><path d="M39 23q8-10 17-6.5" stroke-dasharray="1 5"/>${note(37, 32)}${note(58, 26)}`,
    leap: `<path d="M8 42.5q40 1.5 80-.3" class="art-faint"/><path d="M18 27Q38-3 74 9.5" stroke-dasharray="1 5"/>${note(16, 35)}${note(82, 14)}`,
    major: `<circle class="art-main" cx="48" cy="24" r="10.5"/><path d="M48 8.5V4M48 44v-4.5M32.5 24H28M68 24h-4.5M37 13l-3.2-3.2M62.2 38.2 59 35M37 35l-3.2 3.2M62.2 9.8 59 13"/><path d="M43.5 26q4.5 4.5 9 0M44 21.5v.01M52 21.5v.01"/>`,
    minor: `<path class="art-main" d="M53 7.5a17 17 0 1 0 9.5 27.5A15 15 0 0 1 53 7.5z"/><path d="M39.5 27q3.5 3 7 .5M39 21.5q2 1.5 4 .2"/><path class="art-accent" d="M72 9.5l1.7 3.8 3.8 1.7-3.8 1.7-1.7 3.8-1.7-3.8-3.8-1.7 3.8-1.7z"/><path d="M80 29v.01M27 12v.01"/>`,
    open: `${road}${house}${note(20, 33)}<path d="M26 31.5V13.5"/>`,
    home: `<path d="M5 41.5q26 1.2 53-.4" class="art-faint"/>${house}<path d="M66.5 5.5V2M79.5 5.5 82 3M60 9l-3-2.5"/>${note(48, 34)}<path d="M54 32.5V15"/>`,
    scale: [...Array(8).keys()].map(i => `<rect class="art-main" x="${4 + i * 11.3}" y="${top(i)}" width="8.6" height="6.8" rx="3.4"/>`).join(""),
    // Dieselben acht Stufen, die Breite zeigt, wie lange der Ton im Lied klingt (Notenwerte von „song“)
    song: [[3, 9.4], [14.6, 6.8], [23.4, 3.4], [29, 14.4], [45.6, 5], [52.8, 9.4], [64.4, 9.4], [76, 17]].map(([x, width], i) =>
      `<rect class="${width > 14 ? "art-accent" : "art-main"}" x="${x}" y="${top(i)}" width="${width}" height="6.8" rx="${Math.min(3.4, width / 2)}"/>`).join("")
  };
  return Object.fromEntries(Object.entries(drawings).map(([key, art]) => [key, `<svg viewBox="0 0 96 48" focusable="false">${art}</svg>`]));
})();

function renderWelcomeBlockArt() {
  document.querySelectorAll("#welcomeStepBlocks [data-welcome-art]").forEach(el => {
    el.innerHTML = WELCOME_BLOCK_ART[el.dataset.welcomeArt] || "";
  });
}

const _welcomeBlocks = { key: null, sound: null };

/** Den Knopf markieren, dessen Klang gerade läuft */
function markPlayingWelcomeBlock() {
  document.querySelectorAll("#welcomeStepBlocks [data-welcome-sound]").forEach(btn => {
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
