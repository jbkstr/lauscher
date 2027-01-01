// Lauscher – Grafiken im Wissen „Produktion & Mixing“: Frequenz-Landkarte, EQ, Mono und Stereo, Stereo-Dreieck,
// Panorama, Surround, Tiefe, Kompressor und Hörkurven. Bausteine: js/knowledge-figures-sound.js. Texte: knowledge/copy/production.js.
"use strict";

// Tonumfang (MIDI) wie in den Instrumenten-Modulen, Stimme vom tiefen Bass bis zum hohen Sopran
const PRODUCTION_RANGES = Object.freeze({ bass: [28, 67], guitar: [40, 88], voice: [40, 84], violin: [55, 105], piano: [21, 108] });

// Grenzen der Bänder aus PRODUCTION_REFERENCE_COPY.bands, hier als Zahlen für die Achse
const PRODUCTION_BAND_LIMITS = Object.freeze([
  [63, 20, 80], [125, 80, 180], [250, 180, 350], [500, 350, 750], [1000, 750, 1500], [2000, 1500, 3000], [4000, 3000, 5500], [8000, 6000, 10000], [12000, 10000, 16000]
]);

// Bild und Hörbeispiel nutzen dieselben Werte
const PRODUCTION_FILTERS = Object.freeze({
  lowcut: { type: "highpass", freqHz: 380 },
  highcut: { type: "lowpass", freqHz: 1150 },
  "wide-q": { type: "peaking", freqHz: 1000, q: 0.75, gainDb: 9.5 },
  "narrow-q": { type: "peaking", freqHz: 1000, q: 4.6, gainDb: 10.5 },
  "cut-mid": { type: "peaking", freqHz: 500, q: 1.5, gainDb: -11 },
  shelf: { type: "highshelf", freqHz: 5000, gainDb: 8 }
});

// dry/wet = Direktschall und Hall, decay = Nachhallzeit in s, preDelaySec = Pause vor dem Hall
const PRODUCTION_DEPTHS = Object.freeze({
  near: { space: "plate", dry: 1.04, wet: 0, decay: 1.2, preDelaySec: 0, airShelfDb: 0 },
  far: { space: "hall", dry: 0.48, wet: 1.18, decay: 2.85, preDelaySec: 0.006, airShelfDb: -3.2 },
  space: { space: "plate", dry: 0.96, wet: 0.65, decay: 1.2, preDelaySec: 0.04, airShelfDb: 0 }
});

const PRODUCTION_THRESHOLD_DB = -18;
const PRODUCTION_HITS_DB = Object.freeze([-6, -22, -11, -26, -3, -20, -13, -28, -6, -24]);

// Gleicher Groove, nur die Ratio ändert sich. makeup gleicht die Lautheit an (wie in js/studio-comp.js).
const PRODUCTION_RATIOS = Object.freeze({ 1: null, 2: { makeup: 0.71 }, 4: { makeup: 0.59 }, 10: { makeup: 0.53 } });

// ISO 226:2003: so viel Dezibel schwächer als 1 kHz wirken Töne bei 40 und 80 phon
const PRODUCTION_LOUDNESS_HZ = Object.freeze([20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500]);
const PRODUCTION_LOUDNESS = Object.freeze({
  40: [-59.9, -53.9, -48.2, -42.6, -37.8, -33.1, -28.5, -24.4, -20.6, -16.7, -13.4, -10.4, -7.6, -5, -3.1, -1.3, -0.1, 0, -1.8, -2.5, 0.8, 3.5, 4.4, 3.4, 0, -5.8, -11.8, -14.3, -11.5],
  80: [-39, -34.2, -29.6, -25.3, -21.7, -18.4, -15.2, -12.5, -10.1, -7.8, -5.9, -4.3, -2.9, -1.7, -0.9, -0.2, 0.3, 0, -2.5, -3.7, -0.6, 2.1, 2.9, 1.7, -1.6, -6.8, -11.4, -11.7, -5.4]
});

const midiToFigureHz = midi => 440 * Math.pow(2, (midi - 69) / 12);

// ---------- 1. Frequenz-Landkarte ----------

function buildProductionMapSVG(hz) {
  const copy = getLocalizedProductionReferenceCopy();
  const [, low, high] = PRODUCTION_BAND_LIMITS.find(([center]) => center === hz);
  const rows = Object.entries(PRODUCTION_RANGES);
  const bottom = rows.length * 24 + 6;
  const x1 = getFigureFreqX(low);
  const x2 = getFigureFreqX(high);
  const bars = rows.map(([id, [from, to]], i) => {
    const y = 6 + i * 24;
    const a = getFigureFreqX(midiToFigureHz(from));
    const b = getFigureFreqX(midiToFigureHz(to));
    return `<rect class="kf-range" x="${kfNum(a)}" y="${y}" width="${kfNum(b - a)}" height="18" rx="5"/>` +
      kfLine(b + 3, y + 9, Math.min(b + 66, KFIG_WIDTH - 2), y + 9, "kf-ghost") + kfText(a + 6, y + 13, copy.sec1Sources[id], "kf-range-text", "start");
  }).join("");
  return wrapFigureSVG(bottom + 20, `<rect class="kf-zone is-active" x="${kfNum(x1)}" y="0" width="${kfNum(x2 - x1)}" height="${bottom}" rx="5"/>` +
    buildFigureFreqAxis(0, bottom) + bars);
}

registerKnowledgeFigure("prod-map", {
  initial: () => ({ hz: 63 }),
  stageFirst: true,
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "hz",
      label: copy.sec1BandLabel,
      variant: "tiles",
      options: copy.bands.map(({ hz, title }) => ({ value: hz, label: title.split(" • ")[0], name: title.replace(" • ", ": "), ltr: true }))
    }];
  },
  stage: ({ hz }) => {
    const copy = getLocalizedProductionReferenceCopy();
    const band = copy.bands.find(item => item.hz === Number(hz));
    return { html: buildProductionMapSVG(Number(hz)), label: copy.sec1Aria.replace("{band}", `${band.title.replace(" • ", ": ")} (${band.range})`) };
  },
  caption: ({ hz }) => {
    const { title, range, desc } = getLocalizedProductionReferenceCopy().bands.find(item => item.hz === Number(hz));
    return `<span class="k-figure-heading">${title}</span><span class="k-figure-meta" dir="ltr">${range}</span><p>${desc}</p>`;
  },
  actions: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{ id: "eq", label: copy.btnEqAb }, { id: "tone", label: copy.btnTone }];
  },
  play: ({ hz }, id) => {
    startKnowledgeFigureSound();
    if (id === "tone") return audioEngine.playProductionTone(Number(hz), 1.3);
    audioEngine.playProductionNoiseEQ({ mode: "ab-switch", freqHz: Number(hz), q: 1.6, gainDb: 10, flatDurationSec: 1.2, boostDurationSec: 2.0 });
  }
});

// ---------- 2. Equalizer ----------

registerKnowledgeFigure("prod-eq", {
  initial: () => ({ filter: "lowcut" }),
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "filter",
      label: copy.sec2FilterLabel,
      options: Object.keys(PRODUCTION_FILTERS).map(id => ({ value: id, label: copy.sec2Names[id] }))
    }];
  },
  stage: ({ filter }) => {
    const copy = getLocalizedProductionReferenceCopy();
    return { html: buildFigureFilterSVG(PRODUCTION_FILTERS[filter]), label: copy.sec2Aria.replace("{name}", copy.sec2Names[filter]) };
  },
  caption: ({ filter }) => getLocalizedProductionReferenceCopy().sec2Captions[filter],
  actions: ({ filter }) => [{ id: "ab", label: getLocalizedProductionReferenceCopy().sec2Btns[filter] }],
  play: ({ filter }) => {
    const { type, ...params } = PRODUCTION_FILTERS[filter];
    startKnowledgeFigureSound();
    audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: type, ...params, flatDurationSec: 1.1, boostDurationSec: 1.95 });
  }
});

// ---------- 3a. Mono und Stereo ----------

// Kurven über die Bildbreite (t = 0 … 1). Mitte = Ton aus beiden Kanälen, Fläche = links und rechts umgekehrt.
const PRODUCTION_CHANNEL_WAVES = Object.freeze({
  guitar: t => Math.exp(-5 * ((t * 2) % 1)) * Math.sin(KFIG_TWO_PI * 22 * t),
  piano: t => Math.exp(-3 * ((t * 1 + 0.72) % 1)) * Math.sin(KFIG_TWO_PI * 34 * t),
  middle: t => 0.5 * Math.sin(KFIG_TWO_PI * 3 * t),
  wide: t => 0.42 * Math.sin(KFIG_TWO_PI * 27 * t) * (0.8 + 0.2 * Math.sin(KFIG_TWO_PI * 2 * t))
});

/** Linker und rechter Kanal. Die Mono-Summe ist in allen Fällen (L + R) / 2. */
function getProductionChannels(kind) {
  const { guitar, piano, middle, wide } = PRODUCTION_CHANNEL_WAVES;
  if (kind === "stereo") return { left: guitar, right: piano };
  if (kind === "phase") return { left: t => middle(t) + wide(t), right: t => middle(t) - wide(t) };
  const both = t => (guitar(t) + piano(t)) / 2;
  return { left: both, right: both };
}

function buildProductionChannelsSVG(kind, step) {
  const { left, right } = getProductionChannels(kind);
  const sum = t => (left(t) + right(t)) / 2;
  const lanes = [["L", left, "is-root", 34], ["R", right, "is-third", 94], ["L + R", sum, "is-sum", 164]];
  const box = step < 0 ? "" : `<rect class="kf-zone is-row" x="1" y="${step ? 132 : 2}" width="${KFIG_WIDTH - 2}" height="${step ? 64 : 124}" rx="8"/>`;
  return wrapFigureSVG(198, box + kfLine(8, 129, KFIG_WIDTH - 8, 129, "kf-guide") + lanes.map(([name, fn, cls, mid]) =>
    kfText(8, mid + 4, name, "kf-degree", "start") + kfLine(48, mid, KFIG_WIDTH - 8, mid, "kf-guide") +
    `<path class="kf-trace ${cls}" d="${buildFigureCurvePath(fn, { x: 48, width: KFIG_WIDTH - 56, steps: 420, y: v => mid - v * 26 })}"/>`).join(""));
}

registerKnowledgeFigure("prod-channels", {
  initial: () => ({ kind: "mono", step: -1 }),
  select: figState => { figState.step = -1; },
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "kind",
      label: copy.sec3ChannelsLabel,
      options: ["mono", "stereo", "phase"].map(kind => ({ value: kind, label: copy.sec3Channels[kind] }))
    }];
  },
  stage: ({ kind, step }) => ({ html: buildProductionChannelsSVG(kind, step), label: getLocalizedProductionReferenceCopy().sec3ChannelArias[kind] }),
  caption: ({ kind }) => getLocalizedProductionReferenceCopy().sec3ChannelCaptions[kind],
  play: ({ kind }, id, mark, show) => {
    if (kind === "phase") return playProductionPhaseDemo(step => {
      show({ step });
      if (step < 0) show(null);
    });
    startKnowledgeFigureSound();
    const pan = kind === "stereo" ? 1 : 0;
    audioEngine.playSoundstageMix({
      bpm: 104,
      durationSec: 3.2,
      tracks: [
        {
          id: "guitar", stem: "guitar", pan: -pan, gain: 0.9, reverbSend: 0,
          events: [
            { beat: 0, durBeats: 1.8, notes: ["C4", "E4", "G4"], bassNote: "C3", guitarVoicing: true, vel: 0.8 },
            { beat: 2, durBeats: 2.4, notes: ["F3", "A3", "C4"], bassNote: "F2", guitarVoicing: true, vel: 0.8 }
          ]
        },
        {
          id: "piano", stem: "piano", pan, gain: 0.86, reverbSend: 0,
          events: ["E5", "G5", "A5", "C6"].map((note, i) => ({ beat: i + 0.5, durBeats: 0.9, notes: [note], vel: 0.8 }))
        }
      ]
    });
  }
});

// ---------- Ton: eigene Kanäle links und rechts ----------

/** Spielt fertig gerechnete Kanäle. sound(t) liefert [links, rechts] für die Zeit t in Sekunden.
 *  Der Pegel bleibt unter der Schwelle des Schutz-Limiters, sonst würde er den Vergleich verfälschen. */
function playProductionChannels(sound, durationSec, level = 0.12) {
  const ctx = audioEngine.rawCtx;
  const dest = audioEngine.ensureProductionBus?.();
  if (!ctx || !dest) return;
  const length = Math.round(durationSec * ctx.sampleRate);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);
  for (let i = 0; i < length; i++) [left[i], right[i]] = sound(i / ctx.sampleRate);
  const src = ctx.createBufferSource();
  const gain = ctx.createGain();
  src.buffer = buffer;
  gain.gain.value = level;
  src.connect(gain);
  gain.connect(dest);
  trackProductionSource(src, gain);
  src.start(audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045));
}

/** Meldet eine Quelle bei stopPlayback an und räumt sie nach dem Ende ab. */
function trackProductionSource(src, gain, extraNodes = []) {
  const ctx = audioEngine.rawCtx;
  const entry = {
    customDemo: true,
    stop() {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.008);
      try { src.stop(ctx.currentTime + 0.06); } catch (_) {}
    }
  };
  src.onended = () => {
    [src, gain, ...extraNodes].forEach(node => node.disconnect());
    audioEngine.activeDemoNodes = audioEngine.activeDemoNodes.filter(item => item !== entry);
  };
  audioEngine.activeDemoNodes.push(entry);
}

/** Gezupfter Ton mit Obertönen, Beginn bei t = 0 */
function getProductionPluck(hz, t) {
  if (t < 0) return 0;
  const attack = Math.min(1, t / 0.004);
  return attack * [1, 0.5, 0.34, 0.2, 0.12].reduce((sum, part, i) =>
    sum + part * Math.exp(-t * (3.2 + i * 2)) * Math.sin(KFIG_TWO_PI * hz * (i + 1) * t), 0);
}

// Breite Fläche (C-Dur-Akkord) mit umgekehrtem rechten Kanal, dazu ein Basston in der Mitte: erst Stereo, dann Mono
const PRODUCTION_PHASE_SEC = 1.9;

function getProductionPhaseSample(t) {
  const isMono = t >= PRODUCTION_PHASE_SEC;
  const local = isMono ? t - PRODUCTION_PHASE_SEC : t;
  const fade = Math.min(1, local / 0.06, (PRODUCTION_PHASE_SEC - 0.1 - local) / 0.12);
  if (fade <= 0) return [0, 0];
  const middle = 0.5 * (Math.sin(KFIG_TWO_PI * 130.81 * local) + 0.35 * Math.sin(KFIG_TWO_PI * 261.63 * local));
  const wide = 0.22 * [523.25, 659.26, 783.99].reduce((sum, hz) =>
    sum + Math.sin(KFIG_TWO_PI * hz * local) + 0.4 * Math.sin(KFIG_TWO_PI * hz * 2 * local), 0);
  const left = fade * (middle + wide);
  const right = fade * (middle - wide);
  return isMono ? [(left + right) / 2, (left + right) / 2] : [left, right];
}

function playProductionPhaseDemo(onStep) {
  const currentId = startKnowledgeFigureSound();
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  playProductionChannels(getProductionPhaseSample, PRODUCTION_PHASE_SEC * 2);
  followKnowledgeSteps(onStep, currentId, baseAt, [0, PRODUCTION_PHASE_SEC * 1000], PRODUCTION_PHASE_SEC * 2000);
}

// ---------- 3b. Stereo-Dreieck ----------

// Seitenlänge 2 m. offset = Platz neben der Mittelachse in Metern, Bild und Ton rechnen damit
const PRODUCTION_TRIANGLE_M = 2;
const PRODUCTION_SPOTS = Object.freeze({ center: { offset: 0 }, left: { offset: -0.5 }, headphones: { offset: 0 } });

/** Abstände zu beiden Lautsprechern (m), daraus Laufzeitunterschied (ms) und Pegelunterschied (dB) des rechten */
function getProductionTriangle(offset) {
  const half = PRODUCTION_TRIANGLE_M / 2;
  const depth = half * Math.sqrt(3);
  const left = Math.hypot(half + offset, depth);
  const right = Math.hypot(half - offset, depth);
  return { left, right, delayMs: (right - left) / PHYSICS_SOUND_SPEED * 1000, levelDb: 20 * Math.log10(left / right) };
}

function buildProductionSpeaker(x, y, angleDeg, name = "", role = "") {
  return `<g transform="translate(${kfNum(x)} ${kfNum(y)}) rotate(${kfNum(angleDeg)})"><rect class="kf-range${role}" x="-15" y="-11" width="30" height="20" rx="4"/><path class="kf-line" d="M-8 13H8"/></g>` +
    (name ? kfText(x, y + 4, name, "kf-range-text") : "");
}

function buildProductionHead(x, y) {
  return `<circle class="kf-head" cx="${kfNum(x - 14)}" cy="${y}" r="4"/><circle class="kf-head" cx="${kfNum(x + 14)}" cy="${y}" r="4"/>` +
    `<path class="kf-head" d="M${kfNum(x - 5)} ${y - 11}l5 -7l5 7z"/><circle class="kf-head" cx="${kfNum(x)}" cy="${y}" r="13"/>`;
}

function buildProductionTriangleSVG(spot) {
  const copy = getLocalizedProductionReferenceCopy();
  const mid = KFIG_WIDTH / 2;
  const side = 176;
  const top = 42;
  const scale = side / PRODUCTION_TRIANGLE_M;
  const { offset } = PRODUCTION_SPOTS[spot];
  const { left, right } = getProductionTriangle(offset);
  const head = { x: mid + offset * scale, y: top + side * Math.sqrt(3) / 2 };
  if (spot === "headphones") {
    const y = 112;
    const cup = dir => `<rect class="kf-mark is-${dir < 0 ? "root" : "third"}" x="${mid + dir * 46 - 9}" y="${y - 22}" width="18" height="44" rx="8"/>`;
    return wrapFigureSVG(232, `<path class="kf-pointer" d="M${mid - 46} ${y - 20}C${mid - 46} ${y - 78} ${mid + 46} ${y - 78} ${mid + 46} ${y - 20}"/>` +
      `<path class="kf-head" d="M${mid - 9} ${y - 32}l9 -13l9 13z"/><circle class="kf-head" cx="${mid}" cy="${y}" r="34"/>` + cup(-1) + cup(1) +
      kfLine(mid - 30, y, mid + 30, y, "kf-ghost") + [-24, 0, 24].map(dx => `<circle class="kf-node" cx="${mid + dx}" cy="${y}" r="5"/>`).join("") +
      kfText(mid - 76, y + 5, "L", "kf-degree") + kfText(mid + 76, y + 5, "R", "kf-degree") + kfText(mid, y + 62, copy.sec3InHead));
  }
  const xL = mid - side / 2;
  const xR = mid + side / 2;
  const meters = value => `${formatFigureNumber(value, 2)} m`;
  const aim = x => Math.atan2(x - mid, side * Math.sqrt(3) / 2) * 180 / Math.PI;
  // Ohne Versatz steht der Klang in der Mitte, sonst beim näheren Lautsprecher
  const phantomX = offset ? xL + 34 : mid;
  const sideLabel = (x, value, dir) => kfText((x + head.x) / 2 + dir * (offset && dir > 0 ? 20 : 12), (top + head.y) / 2 + 6, meters(value), "kf-line-text is-strong", dir < 0 ? "end" : "start");
  return wrapFigureSVG(232,
    (offset ? `<path class="kf-guide" d="M${kfNum(xL)} ${top}L${mid} ${kfNum(head.y)}L${kfNum(xR)} ${top}"/>` : "") +
    kfLine(xL, top, xR, top, "kf-ghost") + kfLine(xL, top, head.x, head.y, "kf-trace is-root") + kfLine(xR, top, head.x, head.y, "kf-trace is-third") +
    buildProductionSpeaker(xL, top, aim(xL), "L") + buildProductionSpeaker(xR, top, aim(xR), "R") +
    `<g data-kf-tone="phantom" data-x="${kfNum(phantomX)}" data-y="${top}"><g><circle class="kf-mark is-fifth" cx="${kfNum(phantomX)}" cy="${top}" r="9"/></g></g>` +
    kfText(offset ? phantomX - 10 : mid, 16, copy.sec3Phantom) +
    sideLabel(xL, left, -1) + sideLabel(xR, right, 1) +
    (offset ? "" : kfText(mid, top + 28, meters(PRODUCTION_TRIANGLE_M), "kf-line-text is-strong") +
      `<path class="kf-line" d="M${mid - 20} ${kfNum(head.y - 34.6)}A40 40 0 0 1 ${mid + 20} ${kfNum(head.y - 34.6)}"/>` + kfText(mid, head.y - 48, "60°", "kf-line-text is-strong")) +
    buildProductionHead(head.x, kfNum(head.y)) + kfText(head.x + (offset ? -24 : 24), head.y + 5, copy.sec3You, "kf-line-text is-strong", offset ? "end" : "start"));
}

const PRODUCTION_SPOT_NOTES = Object.freeze([329.63, 392, 523.25]);

/** Drei gezupfte Töne: im Dreieck gleich, außerhalb rechts später und leiser, mit Kopfhörern links, Mitte, rechts. */
function getProductionSpotSample(spot, t) {
  const gap = 0.42;
  const phrase = time => PRODUCTION_SPOT_NOTES.reduce((sum, hz, i) => sum + getProductionPluck(hz, time - i * gap), 0);
  if (spot === "headphones") {
    const [a, b, c] = PRODUCTION_SPOT_NOTES.map((hz, i) => getProductionPluck(hz, t - i * gap * 1.4));
    return [a + b * 0.71, c + b * 0.71];
  }
  const centerSec = spot === "center" ? Infinity : 1.9;
  if (t < centerSec) return [phrase(t), phrase(t)];
  const { delayMs, levelDb } = getProductionTriangle(PRODUCTION_SPOTS[spot].offset);
  const local = t - centerSec;
  return [phrase(local), phrase(local - delayMs / 1000) * Math.pow(10, levelDb / 20)];
}

registerKnowledgeFigure("prod-triangle", {
  initial: () => ({ spot: "center" }),
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "spot",
      label: copy.sec3SpotLabel,
      options: Object.keys(PRODUCTION_SPOTS).map(spot => ({ value: spot, label: copy.sec3Spots[spot] }))
    }];
  },
  stage: ({ spot }) => ({ html: buildProductionTriangleSVG(spot), label: getLocalizedProductionReferenceCopy().sec3SpotArias[spot] }),
  caption: ({ spot }) => getLocalizedProductionReferenceCopy().sec3SpotCaptions[spot],
  play: ({ spot }) => {
    startKnowledgeFigureSound();
    playProductionChannels(t => getProductionSpotSample(spot, t), spot === "left" ? 3.8 : 2.2);
  }
});

// ---------- 3c. Panorama ----------

// Platz je Instrument: pan −1 … 1 und Reihe (0 = vorn). Panorama-Fahrt: ein Klavier an drei Stellen.
const PRODUCTION_PANS = Object.freeze({
  mono: { guitar: 0, piano: 0 },
  stereo: { guitar: -0.78, piano: 0.76 },
  sweep: [-0.9, 0, 0.9]
});

function buildProductionPanSVG(mode, step) {
  const copy = getLocalizedProductionReferenceCopy();
  const center = KFIG_WIDTH / 2;
  const x = pan => center + pan * 118;
  const pill = (id, name, px, y, role) => {
    // Japanische, chinesische und koreanische Zeichen sind fast doppelt so breit.
    const w = [...name].reduce((sum, char) => sum + (char.charCodeAt(0) > 0x2e80 ? 12.5 : 7.4), 18);
    return `<g data-kf-tone="${id}" data-x="${kfNum(px)}" data-y="${y}"><g><rect class="kf-mark is-${role}" x="${kfNum(px - w / 2)}" y="${y - 13}" width="${kfNum(w)}" height="26" rx="13"/>` +
      kfText(px, y + 4, name, `kf-mark-text is-${role}`) + "</g></g>";
  };
  const names = copy.sec3Sources;
  const marks = mode === "sweep"
    ? pill("piano", names.piano, x(PRODUCTION_PANS.sweep[step]), 62, "third")
    : pill("drums", names.drums, center, 30, "root") + pill("bass", names.bass, center, 62, "root") +
      pill("guitar", names.guitar, x(PRODUCTION_PANS[mode].guitar), mode === "mono" ? 94 : 62, "third") +
      pill("piano", names.piano, x(PRODUCTION_PANS[mode].piano), mode === "mono" ? 126 : 62, "fifth");
  const ear = side => `<circle class="kf-head" cx="${center + side * 15}" cy="176" r="4"/>`;
  return wrapFigureSVG(196, `<rect class="kf-zone is-stage" x="1" y="1" width="${KFIG_WIDTH - 2}" height="144" rx="12"/>` +
    kfLine(center, 8, center, 138, "kf-guide") + kfText(12, 138, "L", "kf-degree", "start") + kfText(KFIG_WIDTH - 12, 138, "R", "kf-degree", "end") +
    kfLine(20, 146, center - 20, 172, "kf-guide") + kfLine(KFIG_WIDTH - 20, 146, center + 20, 172, "kf-guide") + marks +
    `${ear(-1)}${ear(1)}<circle class="kf-head" cx="${center}" cy="176" r="13"/>` + kfText(center, 180, copy.sec3You, "kf-range-text"));
}

/** Band-Mix eng oder breit, dazu ein Klavier, das von links nach rechts wandert. */
function playKnowledgeProductionDemo(kind) {
  startKnowledgeFigureSound();
  const buildBandMix = (guitarPan, pianoPan) => ({
    bpm: 104,
    durationSec: 3.4,
    tracks: [
      {
        id: "kick", stem: "percussion", pan: 0, gain: 0.82, reverbSend: 0.02,
        events: [
          { beat: 0, durBeats: 0.5, percKind: "kick", vel: 0.9 },
          { beat: 1, durBeats: 0.4, percKind: "hat", vel: 0.45 },
          { beat: 2, durBeats: 0.5, percKind: "snare", vel: 0.8 },
          { beat: 3, durBeats: 0.4, percKind: "hat", vel: 0.45 },
          { beat: 4, durBeats: 0.5, percKind: "kick", vel: 0.9 },
          { beat: 5, durBeats: 0.4, percKind: "hat", vel: 0.45 },
          { beat: 6, durBeats: 0.5, percKind: "snare", vel: 0.82 }
        ]
      },
      {
        id: "bass", stem: "bass", pan: 0, gain: 0.88, reverbSend: 0.03,
        events: [
          { beat: 0, durBeats: 1.9, notes: ["C2"], vel: 0.86 },
          { beat: 2, durBeats: 1.9, notes: ["G2"], vel: 0.84 },
          { beat: 4, durBeats: 1.9, notes: ["A2"], vel: 0.86 },
          { beat: 6, durBeats: 1.6, notes: ["F2"], vel: 0.86 }
        ]
      },
      {
        id: "guitar", stem: "guitar", pan: guitarPan, gain: 0.86, reverbSend: 0.14,
        events: [
          { beat: 0, durBeats: 1.8, notes: ["C4", "E4", "G4"], bassNote: "C3", guitarVoicing: true, vel: 0.78 },
          { beat: 2, durBeats: 1.8, notes: ["G3", "B3", "D4"], bassNote: "G2", guitarVoicing: true, vel: 0.76 },
          { beat: 4, durBeats: 1.8, notes: ["A3", "C4", "E4"], bassNote: "A2", guitarVoicing: true, vel: 0.78 },
          { beat: 6, durBeats: 1.6, notes: ["F3", "A3", "C4"], bassNote: "F2", guitarVoicing: true, vel: 0.78 }
        ]
      },
      {
        id: "piano", stem: "piano", pan: pianoPan, gain: 0.82, reverbSend: 0.16,
        events: [
          { beat: 0.5, durBeats: 0.8, notes: ["E5"], vel: 0.78 },
          { beat: 1.5, durBeats: 0.8, notes: ["G5"], vel: 0.8 },
          { beat: 2.5, durBeats: 1.2, notes: ["D5"], vel: 0.76 },
          { beat: 4.5, durBeats: 0.8, notes: ["E5"], vel: 0.8 },
          { beat: 5.5, durBeats: 0.8, notes: ["C5"], vel: 0.78 },
          { beat: 6.5, durBeats: 1.1, notes: ["A4"], vel: 0.76 }
        ]
      }
    ]
  });

  if (kind === "mono-mix") {
    audioEngine.playSoundstageMix(buildBandMix(0, 0));
  } else if (kind === "stereo-mix") {
    audioEngine.playSoundstageMix(buildBandMix(-0.78, 0.76));
  } else if (kind === "pan-sweep") {
    audioEngine.playSoundstageMix({
      bpm: 100,
      durationSec: 2.8,
      tracks: [
        { id: "pL", stem: "piano", pan: -0.9, gain: 0.92, reverbSend: 0.1, events: [{ beat: 0, durBeats: 1.15, notes: ["C4", "E4", "G4"], vel: 0.84 }] },
        { id: "pC", stem: "piano", pan: 0,    gain: 0.92, reverbSend: 0.1, events: [{ beat: 1.4, durBeats: 1.15, notes: ["C4", "E4", "G4"], vel: 0.84 }] },
        { id: "pR", stem: "piano", pan: 0.9,  gain: 0.92, reverbSend: 0.1, events: [{ beat: 2.8, durBeats: 1.35, notes: ["C4", "E4", "G4"], vel: 0.84 }] }
      ]
    });
  }
}

registerKnowledgeFigure("prod-pan", {
  initial: () => ({ mode: "mono", step: 0 }),
  select: figState => { figState.step = 0; },
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "mode",
      label: copy.sec3ModeLabel,
      options: ["mono", "stereo", "sweep"].map(mode => ({ value: mode, label: copy.sec3Modes[mode] }))
    }];
  },
  stage: ({ mode, step }) => ({ html: buildProductionPanSVG(mode, step), label: getLocalizedProductionReferenceCopy().sec3Arias[mode] }),
  caption: ({ mode }) => {
    const copy = getLocalizedProductionReferenceCopy();
    if (mode === "sweep") return copy.sec3SweepCaption;
    return mode === "mono" ? `<strong>${copy.sec3LeftTitle}</strong><br>${copy.sec3LeftText}` : `<strong>${copy.sec3RightTitle}</strong><br>${copy.sec3RightText}`;
  },
  play: ({ mode }, id, mark, show) => {
    playKnowledgeProductionDemo({ mono: "mono-mix", stereo: "stereo-mix", sweep: "pan-sweep" }[mode]);
    if (mode !== "sweep") return;
    const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    followKnowledgeSteps(step => show(step < 0 ? null : { step }), audioEngine.playbackId, baseAt, [0, 840, 1680], 2800);
  }
});

// ---------- 3d. Surround ----------

// Winkel von vorn (0°) nach rechts, up = Höhe in Grad. Nach ITU-R BS.775 (5.1) und den Aufbau-Empfehlungen von Dolby (7.1, 7.1.4)
const PRODUCTION_FRONT = [["L", -30], ["R", 30]];
const PRODUCTION_SURROUNDS = Object.freeze({
  "2.0": PRODUCTION_FRONT,
  "5.1": [["L", -30], ["C", 0], ["R", 30], ["Rs", 110], ["Ls", -110], ["LFE", null]],
  "7.1": [["L", -30], ["C", 0], ["R", 30], ["Rs", 90], ["Rb", 145], ["Lb", -145], ["Ls", -90], ["LFE", null]],
  "7.1.4": [["L", -30], ["C", 0], ["R", 30], ["Rs", 90], ["Rb", 145], ["Lb", -145], ["Ls", -90], ["LFE", null],
    ["↑", -45, 45], ["↑", 45, 45], ["↑", 135, 45], ["↑", -135, 45]]
});

function buildProductionSurroundSVG(format) {
  const copy = getLocalizedProductionReferenceCopy();
  const mid = KFIG_WIDTH / 2;
  const cy = 122;
  const radius = 96;
  const marks = PRODUCTION_SURROUNDS[format].map(([name, angle, up = 0], i) => {
    const isLfe = angle === null;
    const r = up ? radius * 0.52 : radius;
    const rad = (angle || 0) / 360 * KFIG_TWO_PI;
    const x = isLfe ? 30 : mid + r * Math.sin(rad);
    const y = isLfe ? 26 : cy - r * Math.cos(rad);
    const w = isLfe ? 42 : 30;
    const shape = up
      ? `<circle class="kf-mark is-fifth" cx="${kfNum(x)}" cy="${kfNum(y)}" r="12"/>`
      : `<rect class="kf-mark is-${isLfe ? "seventh" : Math.abs(angle) > 60 ? "third" : "root"}" x="${kfNum(x - w / 2)}" y="${kfNum(y - 12)}" width="${w}" height="24" rx="6"/>`;
    return `<g data-kf-step="${i}" data-kf-tone="${name}${angle}-${up}" data-x="${kfNum(x)}" data-y="${kfNum(y)}"><g>${shape}` +
      kfText(x, y + 4, name, `kf-mark-text is-${isLfe ? "seventh" : up ? "fifth" : Math.abs(angle) > 60 ? "third" : "root"}`) + "</g></g>";
  }).join("");
  return wrapFigureSVG(236, `<circle class="kf-guide" cx="${mid}" cy="${cy}" r="${radius}"/>` + kfText(KFIG_WIDTH - 4, 16, copy.sec3Front, "kf-line-text", "end") +
    buildProductionHead(mid, cy) + marks);
}

/** Kurzes Klopfgeräusch: breitbandig, damit man die Richtung gut hört */
function getProductionTapBuffer(ctx) {
  const length = Math.round(ctx.sampleRate * 0.36);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let seed = 7;
  for (let i = 0; i < length; i++) {
    seed = (seed * 16807) % 2147483647;
    const t = i / ctx.sampleRate;
    const env = [0, 0.13, 0.26].reduce((sum, at) => sum + (t >= at ? Math.exp(-(t - at) * 60) : 0), 0);
    data[i] = (seed / 1073741823.5 - 1) * env;
  }
  return buffer;
}

function playProductionSurround(format, onStep) {
  const currentId = startKnowledgeFigureSound();
  const ctx = audioEngine.rawCtx;
  const dest = audioEngine.ensureProductionBus?.();
  if (!ctx || !dest || typeof ctx.createPanner !== "function") return;
  const stepSec = 0.58;
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const tap = getProductionTapBuffer(ctx);
  const speakers = PRODUCTION_SURROUNDS[format];
  speakers.forEach(([, angle, up = 0], i) => {
    const at = baseAt + i * stepSec;
    const gain = ctx.createGain();
    if (angle === null) {
      const bass = ctx.createOscillator();
      bass.frequency.value = 55;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.2, at + 0.05);
      gain.gain.setValueAtTime(0.2, at + 0.36);
      gain.gain.linearRampToValueAtTime(0, at + 0.5);
      bass.connect(gain);
      gain.connect(dest);
      trackProductionSource(bass, gain);
      bass.start(at);
      bass.stop(at + 0.52);
      return;
    }
    const src = ctx.createBufferSource();
    const panner = ctx.createPanner();
    const az = angle / 360 * KFIG_TWO_PI;
    const el = up / 360 * KFIG_TWO_PI;
    panner.panningModel = "HRTF";
    panner.setPosition(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    src.buffer = tap;
    gain.gain.value = 0.45;
    src.connect(panner);
    panner.connect(gain);
    gain.connect(dest);
    trackProductionSource(src, gain, [panner]);
    src.start(at);
  });
  followKnowledgeSteps(onStep, currentId, baseAt, speakers.map((_, i) => i * stepSec * 1000), speakers.length * stepSec * 1000);
}

registerKnowledgeFigure("prod-surround", {
  initial: () => ({ format: "5.1" }),
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "format",
      label: copy.sec3FormatLabel,
      options: Object.keys(PRODUCTION_SURROUNDS).map(format => ({ value: format, label: format, ltr: true }))
    }];
  },
  stage: ({ format }) => ({ html: buildProductionSurroundSVG(format), label: getLocalizedProductionReferenceCopy().sec3FormatArias[format] }),
  caption: ({ format }) => getLocalizedProductionReferenceCopy().sec3FormatCaptions[format],
  play: ({ format }, id, mark) => playProductionSurround(format, mark)
});

// ---------- 4. Tiefe ----------

/** Schallpegel nach einem kurzen Klang: erst der direkte Schall, dann der Hall, der ausklingt (0,5 s). */
function buildProductionDepthSVG(depth) {
  const copy = getLocalizedProductionReferenceCopy();
  const { dry, wet, decay, preDelaySec } = PRODUCTION_DEPTHS[depth];
  const base = 124;
  const x = sec => 16 + sec / 0.5 * (KFIG_WIDTH - 26);
  let tail = "";
  if (wet) {
    for (let t = preDelaySec + 0.012, i = 0; t < 0.5; t += 0.011, i++) {
      // 60 dB Abfall in der Nachhallzeit, leicht ungleichmäßig wie echte Reflexionen
      const h = wet * 74 * Math.pow(10, -3 * (t - preDelaySec) / decay) * (0.78 + 0.22 * Math.sin(i * 2.4));
      tail += kfLine(x(t), base, x(t), base - h, "kf-spike is-tail");
    }
  }
  return wrapFigureSVG(148, kfLine(8, base, KFIG_WIDTH, base) + tail + kfLine(x(0), base, x(0), base - dry * 96, "kf-spike is-direct") +
    kfText(x(0) + 10, 30, copy.sec4Direct, "kf-line-text is-root", "start") +
    (wet ? kfText(x(0.3), 30, copy.sec4Tail, "kf-line-text is-third") : "") +
    (preDelaySec > 0.02 ? `<path class="kf-line" d="M${kfNum(x(0))} 130v5H${kfNum(x(preDelaySec))}v-5"/>` : "") +
    kfText(x(0.5), 142, "0,5 s".replace(",", formatFigureNumber(1.5, 1)[1]), "kf-line-text", "end") +
    (preDelaySec > 0.02 ? kfText(x(preDelaySec) + 6, 142, `Pre-Delay ${Math.round(preDelaySec * 1000)} ms`, "kf-line-text", "start") : ""));
}

registerKnowledgeFigure("prod-depth", {
  initial: () => ({ depth: "near" }),
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "depth",
      label: copy.sec4DepthLabel,
      options: Object.keys(PRODUCTION_DEPTHS).map(depth => ({ value: depth, label: copy.sec4Names[depth] }))
    }];
  },
  stage: ({ depth }) => {
    const copy = getLocalizedProductionReferenceCopy();
    return { html: buildProductionDepthSVG(depth), label: copy.sec4Arias[depth] };
  },
  caption: ({ depth }) => getLocalizedProductionReferenceCopy().sec4Captions[depth],
  play: ({ depth }) => {
    const { space, dry, wet, preDelaySec, airShelfDb } = PRODUCTION_DEPTHS[depth];
    startKnowledgeFigureSound();
    audioEngine.playStudioMix({
      bpm: 96,
      durationSec: 3.4,
      tracks: [{
        id: "lead", stem: "piano", pan: 0, gain: 0.95, reverbSend: 0,
        events: [
          { beat: 0, durBeats: 0.65, notes: ["C4", "E4", "G4"], vel: 0.85 },
          { beat: 1, durBeats: 0.65, notes: ["D4", "G4", "B4"], vel: 0.85 },
          { beat: 2, durBeats: 1.1, notes: ["E4", "G4", "C5"], vel: 0.88 }
        ]
      }]
    }, { trackFx: { lead: { reverb: { space, dry, wet, preDelaySec, airShelfDb } } } });
  }
});

// ---------- 5. Kompressor ----------

/** Pegel hinter dem Kompressor: Was über der Schwelle liegt, wird durch die Ratio geteilt. */
function compressProductionDb(db, ratio) {
  return db <= PRODUCTION_THRESHOLD_DB ? db : PRODUCTION_THRESHOLD_DB + (db - PRODUCTION_THRESHOLD_DB) / ratio;
}

function buildProductionRatioSVG(ratio) {
  const y = db => 12 - db * 3.6;
  const base = y(-34);
  const bars = PRODUCTION_HITS_DB.map((db, i) => {
    const x = 50 + i * 28;
    const out = compressProductionDb(db, ratio);
    const block = (from, to, cls) => from - to < 0.05 ? "" :
      `<rect class="${cls}" x="${x}" y="${kfNum(y(from))}" width="20" height="${kfNum(y(to) - y(from))}" rx="2"/>`;
    return block(Math.min(out, PRODUCTION_THRESHOLD_DB), -34, "kf-level is-fundamental") +
      block(out, PRODUCTION_THRESHOLD_DB, "kf-level is-overtone") + block(db, out, "kf-level is-removed");
  }).join("");
  const level = (db, cls) => kfLine(44, y(db), KFIG_WIDTH, y(db), cls) + kfText(40, y(db) + 4, db ? `−${-db}` : "0", "kf-line-text", "end");
  return wrapFigureSVG(146, level(0, "kf-line") + level(-6, "kf-guide") + bars + level(PRODUCTION_THRESHOLD_DB, "kf-pointer") + kfLine(44, base, KFIG_WIDTH, base, "kf-guide") +
    kfText(40, base + 4, "dBFS", "kf-line-text", "end"));
}

function playProductionGroove(masterComp) {
  startKnowledgeFigureSound();
  const groove = buildSoundstageArrangement("soul-funk", 0, {}, [], { neutralBalance: true, dynamicAccent: true });
  const options = buildProdCompMixOptions({ styleId: "soul-funk", compPreset: masterComp && { active: true, ...masterComp } });
  audioEngine.playStudioMix(groove, options);
}

registerKnowledgeFigure("prod-ratio", {
  initial: () => ({ ratio: 4 }),
  controls: () => [{
    key: "ratio",
    label: "Ratio",
    options: Object.keys(PRODUCTION_RATIOS).map(ratio => ({ value: ratio, label: `${ratio}:1`, sub: getLocalizedProductionReferenceCopy().sec5RatioNames[ratio] }))
  }],
  stage: ({ ratio }) => {
    const copy = getLocalizedProductionReferenceCopy();
    return { html: buildProductionRatioSVG(Number(ratio)), label: copy.sec5RatioAria.replace("{ratio}", `${ratio}:1`) };
  },
  caption: ({ ratio }) => getLocalizedProductionReferenceCopy().sec5RatioCaptions[ratio],
  play: ({ ratio }) => {
    const preset = PRODUCTION_RATIOS[ratio];
    playProductionGroove(preset && { threshold: -23, knee: 8, ratio: Number(ratio), attack: 0.014, release: 0.14, makeupGain: preset.makeup });
  }
});

/** Pegel eines lauten Klangs hinter dem Kompressor. attackMs und releaseMs sind die Zeitkonstanten der Regelung. */
function getProductionAttackCurve(attackMs, releaseMs = 45) {
  const points = [];
  let reduction = 0;
  for (let ms = 0; ms <= 300; ms++) {
    const input = ms >= 40 && ms < 180 ? -6 : -24;
    const target = input - compressProductionDb(input, 4);
    reduction += (target - reduction) * (1 - Math.exp(-1 / (target > reduction ? attackMs / 2 : releaseMs)));
    points.push({ input, output: input - reduction });
  }
  return points;
}

function buildProductionAttackSVG(attackMs) {
  const copy = getLocalizedProductionReferenceCopy();
  const curve = getProductionAttackCurve(attackMs);
  const y = db => 20 - (db + 6) * 4.6;
  const at = key => t => curve[Math.min(300, Math.round(t * 300))][key];
  const input = buildFigureCurvePath(at("input"), { y, steps: 300 });
  const output = buildFigureCurvePath(at("output"), { y, steps: 300 });
  const x = ms => ms / 300 * KFIG_WIDTH;
  return wrapFigureSVG(166, kfLine(0, y(PRODUCTION_THRESHOLD_DB), KFIG_WIDTH, y(PRODUCTION_THRESHOLD_DB), "kf-pointer") +
    kfText(KFIG_WIDTH, y(PRODUCTION_THRESHOLD_DB) - 6, "Threshold", "kf-line-text", "end") +
    `<path class="kf-ghost" d="${input}"/><path class="kf-fill is-root" d="${output}L${KFIG_WIDTH} 136L0 136Z"/><path class="kf-trace is-root" d="${output}"/>` +
    kfText(x(44), 14, copy.sec5Input, "kf-line-text", "start") +
    `<path class="kf-line" d="M${x(40)} 142v5H${x(180)}v-5M${x(184)} 142v5H${x(296)}v-5"/>` +
    kfText(x(110), 160, "Attack") + kfText(x(240), 160, "Release"));
}

const PRODUCTION_ATTACKS = Object.freeze({
  fast: { ms: 3, comp: { threshold: -32, knee: 2, ratio: 14, attack: 0.003, release: 0.15, makeupGain: 0.97 } },
  slow: { ms: 40, comp: { threshold: -30, knee: 2, ratio: 12, attack: 0.04, release: 0.09, makeupGain: 0.62 } }
});

registerKnowledgeFigure("prod-attack", {
  initial: () => ({ attack: "slow" }),
  controls: () => {
    const copy = getLocalizedProductionReferenceCopy();
    return [{
      key: "attack",
      label: "Attack",
      options: [{ value: "fast", label: copy.sec5AttackNames.fast, sub: "3 ms" }, { value: "slow", label: copy.sec5AttackNames.slow, sub: "40 ms" }]
    }];
  },
  stage: ({ attack }) => {
    const copy = getLocalizedProductionReferenceCopy();
    return { html: buildProductionAttackSVG(PRODUCTION_ATTACKS[attack].ms), label: copy.sec5AttackArias[attack] };
  },
  caption: ({ attack }) => {
    const copy = getLocalizedProductionReferenceCopy();
    return `${copy.sec5AttackCaptions[attack]}<br><strong>${copy.sec5Release.title}:</strong> ${copy.sec5Release.text}`;
  },
  play: ({ attack }) => playProductionGroove(PRODUCTION_ATTACKS[attack].comp)
});

// ---------- 6. Leise und laut ----------

registerKnowledgeFigure("prod-loudness", {
  stage: () => {
    const copy = getLocalizedProductionReferenceCopy();
    const y = db => 18 - db * 2;
    const path = phon => PRODUCTION_LOUDNESS[phon].map((db, i) =>
      `${i ? "L" : "M"}${kfNum(getFigureFreqX(PRODUCTION_LOUDNESS_HZ[i]))} ${kfNum(y(db))}`).join("");
    const grid = [-20, -40].map(db => kfLine(0, y(db), KFIG_WIDTH, y(db), "kf-guide") + kfText(getFigureFreqX(2600), y(db) - 4, `−${-db} dB`)).join("");
    return {
      html: wrapFigureSVG(164, buildFigureFreqAxis(6, 144) + kfLine(0, y(0), KFIG_WIDTH, y(0), "kf-guide is-zero") + grid +
        `<path class="kf-trace is-root" d="${path(80)}"/><path class="kf-trace is-third is-dashed" d="${path(40)}"/>` +
        kfText(getFigureFreqX(31), y(-18), copy.sec6Loud, "kf-line-text is-root") + kfText(getFigureFreqX(210), y(-32), copy.sec6Soft, "kf-line-text is-third")),
      label: copy.sec6Aria
    };
  },
  caption: () => getLocalizedProductionReferenceCopy().sec6CurveCaption
});
