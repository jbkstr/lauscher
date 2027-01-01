// Lauscher – Grafiken im Wissen „Gesang & Stimme“: Stimmapparat, Vokale, Sängerformant, Register, Vibrato, Obertongesang,
// Stimmfächer und reine Stimmung. Balken und Modellklang kommen aus derselben Rechnung (buildFigureVoicePartials).
// Texte: knowledge/copy/vocals.js.
"use strict";

// Richtwerte einer Männerstimme in Hz, F1 bis F5
const VOICE_FIGURE_VOWELS = Object.freeze({
  raw: null,
  u: [320, 800, 2240, 3300, 4200],
  o: [500, 1000, 2400, 3300, 4200],
  a: [750, 1200, 2500, 3400, 4300],
  e: [400, 2050, 2600, 3500, 4300],
  i: [270, 2290, 3010, 3600, 4400]
});
// Beim Sängerformant rücken F3, F4 und F5 um 3000 Hz zusammen
const VOICE_FIGURE_RING = Object.freeze([600, 1100, 2750, 3000, 3250]);
const VOICE_FIGURE_PLAIN = Object.freeze([600, 1100, 2450, 3400, 4300]);
const VOICE_FORMANT_WIDTHS = Object.freeze([70, 90, 130, 160, 200]);
const VOICE_FIGURE_A2 = 110;

// Register: Steilheit in dB je Oktave, Ton und Formanten für den Modellklang, Dicke und schwingender Anteil für das Bild
const VOICE_FIGURE_REGISTERS = Object.freeze({
  chest: { thick: 46, edge: 1, slope: -5, midi: 52, formants: [650, 1150, 2500, 3400, 4300] },
  head: { thick: 15, edge: 0.42, slope: -12, midi: 72, formants: [560, 1100, 2700, 3500, 4300] },
  mix: { thick: 30, edge: 0.72, slope: -8, midi: 64, formants: [650, 1200, 2600, 3400, 4300] },
  belt: { thick: 42, edge: 1, slope: -3.5, midi: 70, formants: [930, 1450, 2700, 3400, 4300] }
});

const VOICE_FIGURE_OVERTONES = Object.freeze([[6, 4], [8, 0], [9, 1], [10, 2], [12, 4]]);
const VOICE_FIGURE_OVERTONE_MELODY = Object.freeze([8, 9, 10, 12, 10, 9, 8]);

// Umfänge wie im Text, sound: Beispiel mit Chor-Aufnahmen aus dieser Lage
const VOICE_FIGURE_RANGES = Object.freeze([
  { id: "soprano", low: 60, high: 84, sound: "G4,B4,D5,G5" },
  { id: "mezzo", low: 57, high: 81, sound: "D4,F#4,A4,D5" },
  { id: "alto", low: 53, high: 76, sound: "G3,Bb3,D4,F4" },
  { id: "counter", low: 53, high: 76, sound: "A3,C4,E4,A4" },
  { id: "tenor", low: 48, high: 69, sound: "C3,E3,G3,B3" },
  { id: "baritone", low: 43, high: 67, sound: "A2,C3,E3,A3" },
  { id: "bass", low: 40, high: 64, sound: "E2,G2,B2,E3" }
]);

// C-Dur vierstimmig: reines Frequenzverhältnis zum Bass und Abstand der Klaviertöne dazu in Cent
const VOICE_FIGURE_CHORD = Object.freeze([
  { id: "s", midi: 72, letter: 0, ratio: 4 },
  { id: "a", midi: 64, letter: 2, ratio: 5 / 2 },
  { id: "t", midi: 55, letter: 4, ratio: 3 / 2 },
  { id: "b", midi: 48, letter: 0, ratio: 1 }
]);

// ---------- Rechnung und Modellklang ----------

/** Pegel des Vokaltrakts in dB: Kette aus Resonanzen, tiefe Frequenzen bei 0 dB. */
function getFigureTractDb(hz, formants, widths = VOICE_FORMANT_WIDTHS) {
  return (formants || []).reduce((sum, f, i) =>
    sum + 20 * Math.log10(f * f / Math.hypot(f * f - hz * hz, widths[i] * hz)), 0);
}

/** Pegel aller Teiltöne bis maxHz in dB. slope: Abfall des Rohsignals je Oktave. */
function buildFigureVoicePartials({ hz, formants = null, slope = -6, maxHz = 4200 }) {
  return Array.from({ length: Math.floor(maxHz / hz) }, (_, i) =>
    slope * Math.log2(i + 1) + getFigureTractDb(hz * (i + 1), formants));
}

/** Teiltöne beim Obertongesang: leise Reihe, der n-te Teilton ragt heraus. */
function buildFigureOvertonePartials(n, count = 16) {
  return Array.from({ length: count }, (_, i) => {
    const k = i + 1;
    return k === n ? 0 : k === 1 ? -2 : -9 - 2.1 * k - (Math.abs(k - n) === 1 ? 0 : 4);
  });
}

/**
 * Singt Teiltonreihen nacheinander. parts: [{ hz, partials (dB), ms, vibrato, level }]
 * Gleiche Lautheit über die Leistung aller Teiltöne, damit nur die Klangfarbe auffällt.
 */
function playFigureVoice(parts, { onStep = null, keep = false, atSec = null } = {}) {
  if (!keep) {
    prepareAudioNonBlocking();
    if (typeof stopRhythmWheel === "function") stopRhythmWheel();
    audioEngine.stopPlayback();
  }
  const ctx = audioEngine.rawCtx;
  if (!audioEngine.isInitialized || !ctx?.createPeriodicWave || !audioEngine.masterGain) return;
  const baseAt = atSec ?? audioEngine.getAudioTime() + Math.max(0.05, audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const bus = ctx.createGain();
  bus.gain.value = 1;
  bus.connect(audioEngine.masterGain);
  const oscillators = [];
  const nodes = [bus];
  const times = [];
  let ms = 0;
  parts.forEach(part => {
    const at = baseAt + ms / 1000;
    const end = at + part.ms / 1000;
    const amps = part.partials.map(db => 10 ** (db / 20));
    const power = Math.sqrt(amps.reduce((sum, amp) => sum + amp * amp, 0));
    const imag = Float32Array.from([0, ...amps.map(amp => amp / power)]);
    const osc = ctx.createOscillator();
    osc.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(imag.length), imag, { disableNormalization: true }));
    osc.frequency.value = part.hz;
    const gain = ctx.createGain();
    const level = part.level ?? 0.15;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + 0.07);
    gain.gain.setValueAtTime(level, Math.max(at + 0.07, end - 0.09));
    gain.gain.linearRampToValueAtTime(0, end);
    if (part.vibrato) {
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 6;
      [[osc.detune, 55], [gain.gain, level * 0.12]].forEach(([param, depth]) => {
        const amount = ctx.createGain();
        amount.gain.value = depth;
        lfo.connect(amount).connect(param);
        nodes.push(amount);
      });
      lfo.start(at);
      lfo.stop(end);
      oscillators.push(lfo);
    }
    osc.connect(gain).connect(bus);
    osc.start(at);
    osc.stop(end + 0.02);
    oscillators.push(osc);
    nodes.push(gain);
    times.push(ms);
    ms += part.ms;
  });
  const entry = {
    customDemo: true,
    stop: () => {
      bus.gain.setTargetAtTime(0, ctx.currentTime, 0.014);
      setTimeout(release, 90);
    }
  };
  let released = false;
  function release() {
    if (released) return;
    released = true;
    oscillators.forEach(osc => { safeStopAudioNode(osc); safeDisconnectAudioNode(osc); });
    nodes.forEach(safeDisconnectAudioNode);
    audioEngine.activeDemoNodes = audioEngine.activeDemoNodes.filter(item => item !== entry);
  }
  audioEngine.activeDemoNodes.push(entry);
  setTimeout(release, (baseAt - audioEngine.getAudioTime()) * 1000 + ms + 400);
  followKnowledgeSteps(onStep, audioEngine.playbackId, baseAt, times, ms);
}

function getFigureHz(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

/** Chor-Aufnahmen, notes wie „C3,G3“, stepMs 0 = zusammen */
function playFigureChoir(notes, durSec, stepMs = 0) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  audioEngine.playInstrumentSample("choir", notes.split(","), durSec, stepMs);
}

// ---------- Bausteine ----------

/** Obertonbild: ein Balken je Teilton, der lauteste füllt die Höhe. marks: [{ x, label }] über dem Bild */
function buildFigureSpectrumSVG({ partials, on = () => false, marks = [], axis = [], height = 108, rangeDb = 52 }) {
  const n = value => Number(value.toFixed(1));
  const top = 24;
  const slot = KFIG_WIDTH / partials.length;
  const max = Math.max(...partials);
  const bars = partials.map((db, i) => {
    const h = Math.max(1.5, (1 + (db - max) / rangeDb) * height);
    return `<rect class="kf-bar${on(i + 1) ? " is-on" : ""}" x="${n((i + 0.14) * slot)}" y="${n(top + height - h)}" width="${n(slot * 0.72)}" height="${n(h)}" rx="1.5"/>`;
  }).join("");
  const at = index => n((index - 0.5) * slot);
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${top + height + 20}" aria-hidden="true" focusable="false">` +
    marks.map(mark => `<path class="kf-curve is-soft" d="M${at(mark.index)} 18V${top + height}"/><text class="kf-label" x="${at(mark.index)}" y="12">${escapeHtml(mark.label)}</text>`).join("") +
    `${bars}<path class="kf-line" d="M0 ${top + height}H${KFIG_WIDTH}"/>` +
    axis.map(tick => `<text class="kf-note${tick.cls || ""}" x="${at(tick.index)}" y="${top + height + 15}">${escapeHtml(tick.label)}</text>`).join("") + "</svg>";
}

// ---------- 1. Der Weg des Tons ----------

const VOICE_PATH_PARTS = Object.freeze(["breath", "folds", "tract"]);

registerKnowledgeFigure("voice-path", {
  initial: () => ({ part: "breath" }),
  controls: () => {
    const copy = getLocalizedVocalsReferenceCopy();
    return [{ key: "part", label: copy.pathAria, options: VOICE_PATH_PARTS.map(value => ({ value, label: copy.pathOptions[value] })) }];
  },
  stage: ({ part }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return { html: buildVoicePathSVG(part, copy.pathLabels), label: fillFigureText(copy.pathStage, { part: copy.pathOptions[part] }) };
  },
  caption: ({ part }) => getLocalizedVocalsReferenceCopy().pathCaptions[part]
});

/** Beschriftung neben einer Zeichnung. Passt sie nicht bis zum Bildrand, bricht sie am Leerzeichen in zwei Zeilen um. */
function buildVoiceSideLabel(text, x, y, side) {
  const width = side === "end" ? x : KFIG_WIDTH - x;
  const gap = text.indexOf(" ");
  const lines = gap > 0 && fitFigureFontSize(text, width) < 11.5 ? [text.slice(0, gap), text.slice(gap + 1)] : [text];
  return lines.map((line, i) => {
    const size = fitFigureFontSize(line, width);
    return `<text class="kf-label is-${side}" x="${x}" y="${y + i * 12}"${size < 11.5 ? ` style="font-size:${size}px"` : ""}>${escapeHtml(line)}</text>`;
  }).join("");
}

function buildVoicePathSVG(part, labels) {
  const area = (id, tone, d) => `<path class="kf-area${part === id ? ` is-${tone} is-active` : ""}" d="${d}"/>`;
  const label = (text, x, y, side, lineX, lineY) =>
    `<path class="kf-line" d="M${side === "end" ? x + 3 : x - 3} ${y - 4}L${lineX} ${lineY}"/>${buildVoiceSideLabel(text, x, y, side)}`;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 262" aria-hidden="true" focusable="false">` +
    // Nasenraum und Vokaltrakt: Rachen senkrecht, Mundraum waagerecht, dazwischen Gaumen und Zunge
    area("tract", "lilac", "M150 52C150 30 164 18 186 18H226C234 18 238 22 238 28V38H188C178 38 174 42 173 52Z") +
    area("tract", "lilac", "M150 52V128H176V98C176 80 184 70 200 68C214 66 226 70 240 76V54L192 50C184 50 178 52 173 56V52Z") +
    `<path class="kf-curve" d="M240 42C247 46 247 50 241 53M241 77C248 80 247 86 239 88"/>` +
    // Kehlkopf mit den beiden Stimmlippen, darunter die Luftröhre
    `<path class="kf-area" d="M155 148H171V172H155Z"/>` +
    area("folds", "peach", "M147 128H179L176 148H150Z") +
    `<path class="kf-curve" d="M151 134L161.5 140L151 145M175 134L164.5 140L175 145"/>` +
    // Lunge: zwei Flügel, darunter das Zwerchfell
    area("breath", "sage", "M155 172C132 168 104 186 96 236C114 224 138 218 156 224Z") +
    area("breath", "sage", "M171 172C194 168 222 186 230 236C212 224 188 218 170 224Z") +
    `<path class="kf-curve" d="M84 246C108 226 218 226 242 246"/>` +
    (part === "breath" ? `<path class="kf-curve is-soft" d="M84 250C112 242 214 242 242 250"/><path class="kf-stroke" d="M163 232V243M159 239L163 243L167 239"/>` : "") +
    (part === "folds" ? `<path class="kf-stroke" d="M163 168V154M159 158L163 154L167 158"/>` : "") +
    (part === "tract" ? `<path class="kf-stroke" d="M163 124V104M159 108L163 104L167 108M214 61H252M248 57L252 61L248 65"/>` : "") +
    label(labels.nose, 262, 26, "start", 236, 28) +
    label(labels.mouth, 262, 66, "start", 232, 66) +
    label(labels.throat, 124, 92, "end", 152, 88) +
    label(labels.larynx, 124, 142, "end", 150, 138) +
    label(labels.lungs, 74, 206, "end", 112, 204) +
    label(labels.diaphragm, 256, 236, "start", 236, 241) +
    "</svg>";
}

// ---------- 2. Vokale ----------

registerKnowledgeFigure("voice-vowels", {
  initial: () => ({ vowel: "raw" }),
  controls: () => {
    const copy = getLocalizedVocalsReferenceCopy();
    return [{
      key: "vowel",
      label: copy.vowelAria,
      options: [{ value: "raw", label: copy.vowelRaw }, ...Object.entries(copy.vowelNames).map(([value, label]) => ({ value, label }))]
    }];
  },
  stage: ({ vowel }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    const formants = VOICE_FIGURE_VOWELS[vowel];
    const partials = buildFigureVoicePartials({ hz: VOICE_FIGURE_A2, formants });
    return {
      html: buildFigureSpectrumSVG({
        partials,
        on: k => Boolean(formants) && formants.slice(0, 2).some(f => Math.abs(k * VOICE_FIGURE_A2 - f) <= 160),
        marks: formants ? [0, 1].map(i => ({ index: formants[i] / VOICE_FIGURE_A2, label: `F${i + 1}` })) : [],
        axis: [1000, 2000, 3000, 4000].map(hz => ({ index: hz / VOICE_FIGURE_A2, label: hz === 4000 ? "4 kHz" : String(hz / 1000), cls: hz === 4000 ? " is-end" : "" }))
      }),
      label: formants
        ? fillFigureText(copy.vowelStage, { vowel: copy.vowelNames[vowel], f1: formants[0], f2: formants[1] })
        : copy.vowelStageRaw
    };
  },
  caption: ({ vowel }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return `${vowel === "raw" ? copy.vowelCaptionRaw : copy.vowelCaptions[vowel]}<p class="k-figure-meta">${copy.vowelNote}</p>`;
  },
  play: ({ vowel }) => playFigureVoice([{
    hz: VOICE_FIGURE_A2, ms: 1500, partials: buildFigureVoicePartials({ hz: VOICE_FIGURE_A2, formants: VOICE_FIGURE_VOWELS[vowel] })
  }])
});

// ---------- Sängerformant ----------

/** Orchester: laut um 500 Hz, darüber etwa 9 dB je Oktave leiser. Vereinfacht. */
function getFigureOrchestraDb(hz) {
  return -9 * Math.max(0, Math.log2(hz / 500)) - 5 * Math.max(0, Math.log2(300 / hz));
}

function getFigureRingVoiceDb(hz, ring) {
  return -18 - 2 * Math.log2(Math.max(hz, 200) / 200) + getFigureTractDb(hz, ring ? VOICE_FIGURE_RING : VOICE_FIGURE_PLAIN);
}

registerKnowledgeFigure("voice-ring", {
  initial: () => ({ ring: "off" }),
  controls: () => {
    const copy = getLocalizedVocalsReferenceCopy();
    return [{ key: "ring", label: copy.ringAria, options: [{ value: "off", label: copy.ringOff }, { value: "on", label: copy.ringOn }] }];
  },
  stage: ({ ring }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    const n = value => Number(value.toFixed(1));
    const x = hz => n((hz - 100) / 4100 * KFIG_WIDTH);
    const y = db => n(Math.min(132, 30 - db * 2.3));
    const curve = fn => Array.from({ length: 83 }, (_, i) => 100 + i * 50).map(hz => `${x(hz)} ${y(fn(hz))}`).join("L");
    const voice = curve(hz => getFigureRingVoiceDb(hz, ring === "on"));
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 152" aria-hidden="true" focusable="false">` +
        `<rect class="kf-area is-peach" x="${x(2800)}" y="4" width="${n(x(3200) - x(2800))}" height="128" style="stroke:none"/>` +
        `<path class="kf-area is-lilac" d="M${curve(getFigureOrchestraDb)}L${KFIG_WIDTH} 132L0 132Z" style="fill-opacity:0.75"/>` +
        `<path class="kf-curve" d="M${voice}"/><path class="kf-line" d="M0 132H${KFIG_WIDTH}"/>` +
        `<text class="kf-on-color is-start" x="12" y="122">${escapeHtml(copy.ringOrchestra)}</text>` +
        `<text class="kf-label is-start" x="${x(ring === "on" ? 3350 : 1400)}" y="${ring === "on" ? 62 : 78}">${escapeHtml(copy.ringVoice)}</text>` +
        [1000, 2000, 3000].map(hz => `<text class="kf-note" x="${x(hz)}" y="147">${hz / 1000}</text>`).join("") +
        `<text class="kf-note is-end" x="${KFIG_WIDTH}" y="147">4 kHz</text></svg>`,
      label: ring === "on" ? copy.ringStageOn : copy.ringStageOff
    };
  },
  caption: ({ ring }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return `${ring === "on" ? copy.ringCaptionOn : copy.ringCaptionOff}<p class="k-figure-meta">${copy.ringNote}</p>`;
  },
  play: ({ ring }) => {
    const hz = getFigureHz(57);
    const orchestra = [45, 52, 57, 61, 64, 69].map(getFigureHz);
    const grid = Array.from({ length: Math.floor(4200 / 55) }, (_, i) => (i + 1) * 55);
    // Orchester als eine Teiltonreihe über A1: nur Töne des A-Dur-Akkords samt ihren Obertönen klingen mit
    const inChord = f => orchestra.some(root => { const k = f / root; return k > 0.99 && Math.abs(k - Math.round(k)) < 0.012 * k; });
    playFigureVoice([{ hz: 55, ms: 2600, level: 0.12, partials: grid.map(f => inChord(f) ? getFigureOrchestraDb(f) : -90) }]);
    const startAt = audioEngine.getAudioTime?.() + 0.55;
    playFigureVoice([{
      hz, ms: 1700, vibrato: true, level: 0.055,
      partials: Array.from({ length: Math.floor(4200 / hz) }, (_, i) => getFigureRingVoiceDb(hz * (i + 1), ring === "on"))
    }], { keep: true, atSec: startAt });
  }
});

// ---------- 3. Register ----------

registerKnowledgeFigure("voice-registers", {
  initial: () => ({ register: "chest" }),
  controls: () => {
    const copy = getLocalizedVocalsReferenceCopy();
    return [{
      key: "register", variant: "pairs", label: copy.registerAria,
      options: Object.keys(VOICE_FIGURE_REGISTERS).map(value => ({ value, label: copy.registerOptions[value] }))
    }];
  },
  stage: ({ register }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return { html: buildVoiceRegisterSVG(register, copy.registerLabels), label: copy.registerStage[register] };
  },
  caption: ({ register }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return `${copy.registerCaptions[register]}`;
  },
  play: ({ register }) => {
    const { slope, midi, formants } = VOICE_FIGURE_REGISTERS[register];
    const hz = getFigureHz(midi);
    playFigureVoice([{ hz, ms: 1700, vibrato: register !== "chest", partials: buildFigureVoicePartials({ hz, formants, slope, maxHz: 5000 }) }]);
  }
});

function buildVoiceRegisterSVG(register, labels) {
  const { thick, edge } = VOICE_FIGURE_REGISTERS[register];
  const mid = KFIG_WIDTH / 2;
  // Rechte Stimmlippe im Querschnitt: von der Kehlkopfwand zur Mitte, oben flach, unten schräg. Links gespiegelt.
  const fold = (depth, cls) => {
    const inner = mid + 4;
    const outer = mid + 78;
    const lower = 26 + thick;
    const half = `M${inner} 30Q${inner} 26 ${inner + 6} 26H${outer}` +
      `V${lower + 14}C${outer - 24} ${lower + 12} ${inner + 22} ${lower + 4} ${inner} ${26 + thick * 0.62}Z`;
    return depth === 1
      ? `<path class="kf-area ${cls}" d="${half}"/>`
      : `<clipPath id="kf-fold-${register}"><rect x="${mid}" y="0" width="${(outer - inner) * depth}" height="120"/></clipPath>` +
        `<path class="kf-area ${cls}" d="${half}" clip-path="url(#kf-fold-${register})"/>`;
  };
  const half = fold(1, edge === 1 ? "is-peach is-active" : "") + (edge < 1 ? fold(edge, "is-peach is-active") : "");
  const bar = (x1, x2, y, tone, text, isOn) =>
    `<rect class="kf-area is-${tone}${isOn ? " is-active" : ""}" x="${x1 * KFIG_WIDTH + 1}" y="${y}" width="${(x2 - x1) * KFIG_WIDTH - 2}" height="22" rx="6"/>` +
    `<text class="kf-on-color" x="${(x1 + x2) / 2 * KFIG_WIDTH}" y="${y + 15}">${escapeHtml(text)}</text>`;
  const px = value => Number((value * KFIG_WIDTH).toFixed(1));
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 222" aria-hidden="true" focusable="false">` +
    `<path class="kf-curve" d="M${mid - 79} 8V104M${mid + 79} 8V104"/>` +
    `<g>${half}</g><g transform="translate(${KFIG_WIDTH} 0) scale(-1 1)">${half.replaceAll("kf-fold-", "kf-fold-l-")}</g>` +
    `<path class="kf-stroke" d="M${mid} 116V96M${mid - 4} 100L${mid} 96L${mid + 4} 100"/>` +
    `<text class="kf-label is-start" x="${mid + 9}" y="113">${escapeHtml(labels.air)}</text>` +
    `${buildVoiceSideLabel(labels.fold, mid + 86, 42, "start")}` +
    `<rect class="kf-area is-peach${register === "mix" ? " is-active" : ""}" x="${px(0.44)}" y="140" width="${px(0.12)}" height="62" rx="6"${register === "mix" ? "" : ' style="fill-opacity:0.5"'}/>` +
    bar(0, register === "belt" ? 0.8 : 0.56, 146, "sage", labels.chest, register === "chest" || register === "belt") +
    bar(0.44, 1, 174, "lilac", labels.head, register === "head") +
    `<text class="kf-label" x="${mid}" y="134">${escapeHtml(labels.passaggio)}</text>` +
    `<text class="kf-note is-start" x="2" y="217">${escapeHtml(labels.low)}</text>` +
    `<path class="kf-line" d="M60 213H270M264 209L270 213L264 217"/>` +
    `<text class="kf-note is-end" x="${KFIG_WIDTH - 2}" y="217">${escapeHtml(labels.high)}</text></svg>`;
}

// ---------- Vibrato ----------

registerKnowledgeFigure("voice-vibrato", {
  initial: () => ({ vibrato: "off" }),
  controls: () => {
    const copy = getLocalizedVocalsReferenceCopy();
    return [{ key: "vibrato", label: copy.vibratoAria, options: [{ value: "off", label: copy.vibratoOff }, { value: "on", label: copy.vibratoOn }] }];
  },
  stage: ({ vibrato }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    const points = Array.from({ length: 121 }, (_, i) =>
      `${(i / 120 * KFIG_WIDTH).toFixed(1)} ${(36 - (vibrato === "on" ? 18 * Math.sin(i / 120 * 12 * Math.PI) : 0)).toFixed(1)}`);
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 82" aria-hidden="true" focusable="false">` +
        `<path class="kf-curve is-soft" d="M0 36H${KFIG_WIDTH}"/><path class="kf-curve" d="M${points.join("L")}"/>` +
        `<text class="kf-note is-start" x="2" y="10">${escapeHtml(copy.vibratoAxis)}</text>` +
        `<path class="kf-line" d="M1 62V70H${KFIG_WIDTH - 1}V62"/><rect class="kf-line-gap" x="${KFIG_WIDTH / 2 - 38}" y="62" width="76" height="16"/>` +
        `<text class="kf-note" x="${KFIG_WIDTH / 2}" y="74">${escapeHtml(copy.vibratoSecond)}</text></svg>`,
      label: vibrato === "on" ? copy.vibratoStageOn : copy.vibratoStageOff
    };
  },
  caption: () => getLocalizedVocalsReferenceCopy().vibratoCaption,
  play: ({ vibrato }) => {
    const hz = getFigureHz(64);
    playFigureVoice([{ hz, ms: 2200, vibrato: vibrato === "on", partials: buildFigureVoicePartials({ hz, formants: VOICE_FIGURE_PLAIN }) }]);
  }
});

// ---------- Obertongesang ----------

function getVoiceOvertoneNames(n) {
  const letter = VOICE_FIGURE_OVERTONES.find(([k]) => k === n)[1];
  return { n, root: formatFigureToneName(48, 0), note: formatFigureToneName([0, 2, 4, 5, 7][letter], letter) };
}

registerKnowledgeFigure("voice-overtones", {
  initial: () => ({ partial: 8 }),
  controls: () => [{
    key: "partial",
    label: getLocalizedVocalsReferenceCopy().overtoneAria,
    options: VOICE_FIGURE_OVERTONES.map(([n]) => ({ value: n, label: `${n}.`, sub: getVoiceOvertoneNames(n).note, ltr: true }))
  }],
  stage: ({ partial }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    const n = Number(partial);
    return {
      html: buildFigureSpectrumSVG({
        partials: buildFigureOvertonePartials(n),
        on: k => k === n,
        height: 84,
        marks: [{ index: n, label: getVoiceOvertoneNames(n).note }],
        axis: [{ index: 0.5, label: copy.overtoneFundamental, cls: " is-start" }, ...VOICE_FIGURE_OVERTONES.map(([k]) => ({ index: k, label: String(k) }))]
      }),
      label: fillFigureText(copy.overtoneStage, getVoiceOvertoneNames(n))
    };
  },
  caption: ({ partial }) => fillFigureText(getLocalizedVocalsReferenceCopy().overtoneCaption, getVoiceOvertoneNames(Number(partial))),
  actions: () => [{ id: "melody", label: getLocalizedVocalsReferenceCopy().overtoneBtn }],
  play: ({ partial }, id, mark, show) => {
    const hz = getFigureHz(48);
    const line = id ? VOICE_FIGURE_OVERTONE_MELODY : [Number(partial)];
    playFigureVoice(line.map((n, i) => ({ hz, ms: i === line.length - 1 ? 1500 : 620, partials: buildFigureOvertonePartials(n) })), {
      onStep: id ? step => show(step < 0 ? null : { partial: line[step] }) : null
    });
  }
});

// ---------- 4. Stimmfächer ----------

registerKnowledgeFigure("voice-ranges", {
  stageFirst: true,
  initial: () => ({ voice: "soprano" }),
  controls: () => {
    const copy = getLocalizedVocalsReferenceCopy();
    return [{
      key: "voice", label: copy.rangeAria, variant: "tiles",
      options: VOICE_FIGURE_RANGES.map(({ id }) => ({ value: id, label: copy.rangeNames[id] }))
    }];
  },
  stage: ({ voice }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return {
      html: buildVoiceRangesSVG(voice, copy),
      label: fillFigureText(copy.rangeStage, { name: copy.rangeNames[voice], range: copy.rangeNotes[voice] })
    };
  },
  caption: ({ voice }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return `<strong>${copy.rangeNames[voice]}</strong> (<span dir="ltr">${copy.rangeNotes[voice]}</span>): ${copy.rangeCaptions[voice]}`;
  },
  actions: () => [{ id: "all", label: getLocalizedVocalsReferenceCopy().rangeBtn }],
  play: (_, id, mark, show) => {
    if (!id) return playFigureChoir(VOICE_FIGURE_RANGES.find(item => item.id === _.voice).sound, 0.95, 320);
    playFigureChoir("C3,G3,E4,C5", 1.4, 700);
    const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    const order = ["bass", "tenor", "alto", "soprano"];
    followKnowledgeSteps(step => show(step < 0 ? null : { voice: order[step] }), audioEngine.playbackId, baseAt, [0, 700, 1400, 2100], 3300);
  }
});

function buildVoiceRangesSVG(active, copy) {
  const low = 36;
  const high = 84;
  const whites = Array.from({ length: high - low + 1 }, (_, i) => low + i).filter(midi => !isFigureBlackKey(midi));
  const keyW = KFIG_WIDTH / whites.length;
  const n = value => Number(value.toFixed(1));
  const edge = (midi, side) => {
    const white = isFigureBlackKey(midi) ? midi - 1 : midi;
    return n((whites.indexOf(white) + side) * keyW);
  };
  const tone = { soprano: "peach", mezzo: "peach", alto: "lilac", counter: "lilac", tenor: "sage", baritone: "sage", bass: "sage" };
  const rows = VOICE_FIGURE_RANGES.map((item, i) => {
    const x = edge(item.low, 0);
    const width = n(edge(item.high, 1) - x);
    const isOn = item.id === active;
    const name = copy.rangeNames[item.id];
    return `<rect class="kf-area is-${tone[item.id]}${isOn ? " is-active" : ""}" x="${x}" y="${i * 23 + 2}" width="${width}" height="19" rx="6"${isOn ? "" : ' style="fill-opacity:0.55"'}/>` +
      `<text class="kf-on-color" x="${n(x + width / 2)}" y="${i * 23 + 15.5}" style="font-size:${fitFigureFontSize(name, width - 8)}px">${escapeHtml(name)}</text>`;
  }).join("");
  const top = VOICE_FIGURE_RANGES.length * 23 + 6;
  const on = VOICE_FIGURE_RANGES.find(item => item.id === active);
  const isIn = midi => midi >= on.low && midi <= on.high;
  const keys = whites.map((midi, i) => `<rect class="kf-key kf-white${isIn(midi) ? " is-root" : ""}" x="${n(i * keyW)}" y="${top}" width="${n(keyW)}" height="34"/>`).join("") +
    whites.slice(0, -1).filter(midi => isFigureBlackKey(midi + 1)).map(midi =>
      `<rect class="kf-key kf-black" x="${n((whites.indexOf(midi) + 1) * keyW - keyW * 0.3)}" y="${top}" width="${n(keyW * 0.6)}" height="20"/>`).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${top + 50}" aria-hidden="true" focusable="false">${rows}${keys}` +
    `<text class="kf-note" x="${n((whites.indexOf(60) + 0.5) * keyW)}" y="${top + 47}">${escapeHtml(copy.rangeMiddleC)}</text></svg>`;
}

// ---------- 5. Reine Stimmung ----------

/** Frequenzen und Abweichung von der reinen Stimmung in Cent, von oben nach unten */
function getVoiceTuning(tuning) {
  const root = getFigureHz(48);
  return VOICE_FIGURE_CHORD.map(part => {
    const pure = root * part.ratio;
    const hz = tuning === "piano" ? getFigureHz(part.midi) : pure;
    return { ...part, hz, cents: Math.round(1200 * Math.log2(hz / pure)) };
  });
}

/** Schwebung zwischen dem 5. Teilton des Basses und dem 2. Teilton der Terz im Alt, in Hz */
function getVoiceTuningBeats(parts) {
  const hz = id => parts.find(part => part.id === id).hz;
  return Math.abs(hz("b") * 5 - hz("a") * 2);
}

registerKnowledgeFigure("voice-tuning", {
  initial: () => ({ tuning: "piano" }),
  controls: () => {
    const copy = getLocalizedVocalsReferenceCopy();
    return [{ key: "tuning", label: copy.tuningAria, options: [{ value: "piano", label: copy.tuningPiano }, { value: "choir", label: copy.tuningChoir }] }];
  },
  stage: ({ tuning }) => {
    const copy = getLocalizedVocalsReferenceCopy();
    return { html: buildVoiceTuningSVG(getVoiceTuning(tuning), copy), label: tuning === "piano" ? copy.tuningStagePiano : copy.tuningStageChoir };
  },
  caption: ({ tuning }) => getLocalizedVocalsReferenceCopy()[tuning === "piano" ? "tuningCaptionPiano" : "tuningCaptionChoir"],
  play: ({ tuning }) => {
    prepareAudioNonBlocking();
    if (typeof stopRhythmWheel === "function") stopRhythmWheel();
    audioEngine.stopPlayback();
    audioEngine.playIntonationCue({ refFreqs: getVoiceTuning(tuning).map(part => part.hz), refDurSec: 2.8 });
  }
});

function buildVoiceTuningSVG(parts, copy) {
  const mid = 205;
  const perCent = 6;
  const n = value => Number(value.toFixed(1));
  const rows = parts.map((part, i) => {
    const y = i * 27 + 34;
    const name = formatFigureToneName(part.midi, part.letter);
    const x = mid + part.cents * perCent;
    const cents = part.cents ? fillFigureText(copy.tuningCents, { n: `${part.cents > 0 ? "+" : "−"}${Math.abs(part.cents)}` }) : "";
    const side = part.cents < 0 ? -1 : 1;
    return `<text class="kf-label is-start" x="2" y="${y + 4}">${escapeHtml(copy.tuningParts[part.id])}</text>` +
      `<path class="kf-grid" d="M88 ${y}H${KFIG_WIDTH}"/>` +
      (part.cents ? `<path class="kf-anchor" d="M${mid} ${y}H${x}"/><text class="kf-note is-${side < 0 ? "end" : "start"}" x="${x + side * (side < 0 ? 16 : -18)}" y="${y - 12}">${escapeHtml(cents)}</text>` : "") +
      `<g data-kf-tone="${part.id}" data-x="${x}" data-y="${y}"><g><rect class="kf-mark is-${{ C: "root", E: "third", G: "fifth" }["CDEFGAB"[part.letter]]}" x="${x - 13}" y="${y - 11}" width="26" height="22" rx="11"/>` +
      `<text class="kf-mark-text" x="${x}" y="${y + 4}">${escapeHtml(name)}</text></g></g>`;
  }).join("");
  const beats = getVoiceTuningBeats(parts);
  const amp = t => 15 * (beats < 0.5 ? 1 : Math.abs(Math.cos(Math.PI * beats * t)));
  const wave = Array.from({ length: 331 }, (_, i) => `${i} ${n(172 - amp(i / 330) * Math.sin(i * 1.15))}`).join("L");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 190" aria-hidden="true" focusable="false">` +
    `<path class="kf-curve is-soft" d="M${mid} 18V128"/>` +
    `<text class="kf-note is-end" x="${mid - 40}" y="12">${escapeHtml(copy.tuningLow)}</text><text class="kf-label" x="${mid}" y="12">${escapeHtml(copy.tuningPure)}</text>` +
    `<text class="kf-note is-start" x="${mid + 40}" y="12">${escapeHtml(copy.tuningHigh)}</text>${rows}` +
    `<text class="kf-label is-start" x="2" y="149">${escapeHtml(copy.tuningBeats)}</text><path class="kf-curve" d="M${wave}" style="stroke-width:1.1"/></svg>`;
}
