/**
 * Lauscher • „Hörst du den Unterschied?“ und die Zeichnungen im Willkommens-Assistenten (js/welcome-blocks.js, Lazy-Modul)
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
  const scale = [60, 62, 64, 65, 67, 69, 71, 72];
  // Beethoven, „Freude, schöner Götterfunken“: dieselben Töne, aber auf und ab und mit Rhythmus
  const joy = [[64, 1], [64, 1], [65, 1], [67, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 1], [60, 1], [62, 1], [64, 1], [64, 1.5], [62, .5], [62, 2]];
  return {
    step: { kind: "interval", beatMs: 700, steps: [[[60], 1], [[62], 1.4]] },
    leap: { kind: "interval", beatMs: 700, steps: [[[60], 1], [[69], 1.4]] },
    major: { kind: "chord", beatMs: 1700, steps: [[[60, 64, 67], 1, 48]] },
    minor: { kind: "chord", beatMs: 1700, steps: [[[60, 63, 67], 1, 48]] },
    open: { kind: "cadence", beatMs: 800, steps: [C, F, [G[0], 2, G[2]]] },
    home: { kind: "cadence", beatMs: 800, steps: [C, F, G, HOME] },
    scale: { kind: "scale", beatMs: 330, steps: scale.map((midi, i) => [[midi], i === 7 ? 2 : 1]) },
    song: { kind: "melody", beatMs: 380, steps: joy.map(([midi, beats]) => [[midi], beats]) }
  };
})();

/**
 * Zeichnungen: zu den Klängen 96 × 48, zu Einstieg und Zielen (WELCOME_GOALS) 96 × 72. Sie zeigen, worum es geht, ohne Fachwörter. Tusche ist currentColor,
 * die Flächen färben die Klassen art-* (css/modals-onboarding.css), damit alle Themes stimmen.
 */
const WELCOME_ART = (() => {
  const note = (x, y, cls = "art-main") => `<ellipse class="${cls}" cx="${x}" cy="${y}" rx="6.4" ry="5" transform="rotate(-18 ${x} ${y})"/>`;
  const house = `<path class="art-main" d="M62.5 23.5v17.2q9.5.8 21 0V23.5"/><path class="art-accent" d="M57.5 25.2Q66 18.5 73 9.5q6.5 9 15.5 15.5-15-1.2-31 .2z"/><path class="art-paper" d="M69.5 40.8v-9.3q3.5-3.2 7 0v9.2"/>`;
  const road = `<path d="M5 41.5q14 1.2 26 .2"/><path d="M36 41.4q12-.6 22-.4" stroke-dasharray="4 5"/>`;
  // Ein Strich je Ton: Höhe = Tonhöhe, Breite = Dauer. Kommt aus den gespielten Noten, damit Bild und Klang zusammenpassen
  const contour = (key) => {
    const { steps } = WELCOME_BLOCK_SOUNDS[key];
    const pitches = steps.map(([[midi]]) => midi);
    const low = Math.min(...pitches), row = 28 / (Math.max(...pitches) - low);
    const beat = 90 / steps.reduce((sum, [, beats]) => sum + beats, 0);
    let x = 3, area = "M3 46", bars = "";
    steps.forEach(([[midi], beats]) => {
      const y = 33 - (midi - low) * row, width = beats * beat;
      area += `V${y.toFixed(1)}h${width.toFixed(1)}`;
      bars += `<rect x="${(x + .6).toFixed(1)}" y="${(y - 2).toFixed(1)}" width="${(width - 1.2).toFixed(1)}" height="4" rx="1.8"/>`;
      x += width;
    });
    return `<path class="art-main" stroke="none" d="${area}V46Z"/><g class="art-ink" stroke="none">${bars}</g>`;
  };
  const drawings = {
    step: `<path d="M26 42.5q22 1.2 44-.3" class="art-faint"/><path d="M39 23q8-10 17-6.5" stroke-dasharray="1 5"/>${note(37, 32)}${note(58, 26)}`,
    leap: `<path d="M8 42.5q40 1.5 80-.3" class="art-faint"/><path d="M18 27Q38-3 74 9.5" stroke-dasharray="1 5"/>${note(16, 35)}${note(82, 14)}`,
    major: `<circle class="art-main" cx="48" cy="24" r="10.5"/><path d="M48 8.5V4M48 44v-4.5M32.5 24H28M68 24h-4.5M37 13l-3.2-3.2M62.2 38.2 59 35M37 35l-3.2 3.2M62.2 9.8 59 13"/><path d="M43.5 26q4.5 4.5 9 0M44 21.5v.01M52 21.5v.01"/>`,
    minor: `<path class="art-main" d="M53 7.5a17 17 0 1 0 9.5 27.5A15 15 0 0 1 53 7.5z"/><path d="M39.5 27q3.5 3 7 .5M39 21.5q2 1.5 4 .2"/><path class="art-accent" d="M72 9.5l1.7 3.8 3.8 1.7-3.8 1.7-1.7 3.8-1.7-3.8-3.8-1.7 3.8-1.7z"/><path d="M80 29v.01M27 12v.01"/>`,
    open: `${road}${house}${note(20, 33)}<path d="M26 31.5V13.5"/>`,
    home: `<path d="M5 41.5q26 1.2 53-.4" class="art-faint"/>${house}<path d="M66.5 5.5V2M79.5 5.5 82 3M60 9l-3-2.5"/>${note(48, 34)}<path d="M54 32.5V15"/>`,
    scale: contour("scale"),
    song: contour("song")
  };
  const scenes = {
    "songs-by-ear": `<path d="M22 45v-7a26 26 0 0 1 52 0v7"/><path d="M28 45v-6.5a20 20 0 0 1 40 0V45" class="art-faint"/><rect class="art-main" x="15" y="41" width="13" height="22" rx="6"/><rect class="art-main" x="68" y="41" width="13" height="22" rx="6"/><ellipse class="art-accent" cx="42" cy="53.5" rx="5" ry="4" transform="rotate(-18 42 53.5)"/><ellipse class="art-accent" cx="56" cy="50.5" rx="5" ry="4" transform="rotate(-18 56 50.5)"/><path d="M46.7 52.3V36.2q7-1 14-3.2v16.2M46.7 41q7-1 14-3.2"/>`,
    "first-year": `<path class="art-paper" d="M13 36q35-1.5 70 0 1 14.5 0 28-35 1.5-70 0-1-14 0-28z"/><path class="art-accent" d="M41 35.3h14v29.3q-7 .2-14 0z"/><path d="M27 35.5v29M41 35.3v29.5M55 35.3v29.5M69 35.5v29"/><path class="art-ink" d="M23.5 36h7v15h-7zM37.5 36h7v15h-7zM65.5 36h7v15h-7z"/><ellipse class="art-main" cx="45" cy="25" rx="6" ry="4.7" transform="rotate(-18 45 25)"/><path d="M50.7 23.5V6q2.5 5.5 8.5 7.5"/>`,
    "choir-fit": `<path class="art-accent" d="M7 65q1-13 14.5-13T36 65"/><circle class="art-paper" cx="21.5" cy="41" r="10.5"/><path class="art-accent" d="M60 65q1-13 14.5-13T89 65"/><circle class="art-paper" cx="74.5" cy="41" r="10.5"/><path class="art-main" d="M29 67q1.5-17 19-17t19 17"/><circle class="art-paper" cx="48" cy="35" r="13"/><path d="M41 32.5q2.3-2.5 4.5 0M50.5 32.5q2.3-2.5 4.5 0M16.5 39q1.7-2 3.5 0M23.5 39q1.7-2 3.5 0M69 39q1.7-2 3.5 0M76 39q1.7-2 3.5 0"/><ellipse class="art-ink" cx="48" cy="40.5" rx="3" ry="3.8"/><ellipse class="art-ink" cx="21.8" cy="45" rx="2.2" ry="2.7"/><ellipse class="art-ink" cx="74.2" cy="45" rx="2.2" ry="2.7"/><ellipse class="art-main" cx="24" cy="19" rx="4" ry="3.2" transform="rotate(-18 24 19)"/><path d="M27.8 18V7q2 3.5 5.5 4.5"/><ellipse class="art-main" cx="68" cy="16" rx="4" ry="3.2" transform="rotate(-18 68 16)"/><path d="M71.8 15V4"/>`,
    "reading-tabs": `<path d="M10 14.5q38 1 76 0M10 28.5q38-1 76 0M10 42.5q38 1 76 0M10 56.5q38-1 76 0"/><circle class="art-main" cx="24" cy="42.5" r="8.5"/><text class="art-text" x="24" y="46.5">2</text><circle class="art-accent" cx="43" cy="28.5" r="8.5"/><text class="art-text" x="43" y="32.5">3</text><circle class="art-main" cx="62" cy="28.5" r="8.5"/><text class="art-text" x="62" y="32.5">1</text><circle class="art-accent" cx="80" cy="14.5" r="8.5"/><text class="art-text" x="80" y="18.5">0</text>`,
    try: `<path class="art-main" d="M57.5 47.5l5-5 16.5 15.5q2 3-.5 5.5t-5.5.5z"/><circle class="art-paper" cx="42" cy="31" r="21.5"/><ellipse class="art-accent" cx="38" cy="39" rx="6" ry="4.7" transform="rotate(-18 38 39)"/><path d="M43.7 37.5V19q3 6 9 8"/><path d="M27.5 25q2.5-6 8-8" class="art-faint"/><path class="art-accent" d="M77 10l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z"/>`,
    new: `<path d="M16 63.5q32 2 64-.3" class="art-faint"/><ellipse class="art-main" cx="42" cy="56" rx="9" ry="7" transform="rotate(-18 42 56)"/><path d="M50.5 53.5q-1.5-16 .5-33"/><path class="art-accent" d="M50.8 32q3-14 22-15.5-2 16.5-22 15.5z"/><path class="art-accent" d="M50.5 24q-1-12-17-14 0 14 17 14z"/><path d="M50.8 32q8-9 15-11.5M50.5 24q-5-7-11.5-10" class="art-faint"/>`,
    child: `<path d="M9 30q39 6 78 11M9 53q39-4 78-6" class="art-faint"/><rect class="art-main" x="12" y="17" width="12" height="46" rx="5"/><rect class="art-accent" x="28" y="21" width="12" height="40" rx="5"/><rect class="art-third" x="44" y="25" width="12" height="34" rx="5"/><rect class="art-main" x="60" y="29" width="12" height="28" rx="5"/><rect class="art-accent" x="76" y="33" width="12" height="22" rx="5"/><path d="M18 23v.01M34 27v.01M50 31v.01M66 35v.01M82 39v.01"/><path d="M53 20 78 7"/><circle class="art-third" cx="50.5" cy="21" r="4.8"/>`,
    known: `<circle class="art-paper" cx="43" cy="39" r="27"/><circle class="art-main" cx="43" cy="39" r="18"/><circle class="art-paper" cx="43" cy="39" r="9.5"/><circle class="art-accent" cx="43" cy="39" r="3.5"/><path d="M43 39 76 11"/><path class="art-accent" d="M70 16l1-8 8-5 .5 6.5 6.5.5-5.5 7.5z"/>`
  };
  const toSvg = (art, height) => Object.entries(art).map(([key, svg]) => [key, `<svg viewBox="0 0 96 ${height}" focusable="false">${svg}</svg>`]);
  return Object.fromEntries([...toSvg(drawings, 48), ...toSvg(scenes, 72)]);
})();

function renderWelcomeArt() {
  document.querySelectorAll("#welcomeOnboarding [data-welcome-art]").forEach(el => {
    if (!el.firstElementChild) el.innerHTML = WELCOME_ART[el.dataset.welcomeArt] || "";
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
