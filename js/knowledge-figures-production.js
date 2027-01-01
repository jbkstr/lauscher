// Lauscher – Grafiken im Wissen „Produktion & Mixing“: Frequenz-Landkarte, EQ, Panorama, Tiefe, Kompressor und
// Hörkurven. Bausteine: js/knowledge-figures-sound.js. Texte: knowledge/copy/production.js.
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

// ---------- 3. Panorama ----------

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
    const w = name.length * 7.4 + 18;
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
    kfLine(center, 8, center, 138, "kf-grid") + kfText(12, 138, "L", "kf-degree", "start") + kfText(KFIG_WIDTH - 12, 138, "R", "kf-degree", "end") +
    kfLine(20, 146, center - 20, 172, "kf-grid") + kfLine(KFIG_WIDTH - 20, 146, center + 20, 172, "kf-grid") + marks +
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
    return block(Math.min(out, PRODUCTION_THRESHOLD_DB), -34, "kf-bar is-fundamental") +
      block(out, PRODUCTION_THRESHOLD_DB, "kf-bar is-overtone") + block(db, out, "kf-bar is-removed");
  }).join("");
  const level = (db, cls) => kfLine(44, y(db), KFIG_WIDTH, y(db), cls) + kfText(40, y(db) + 4, db ? `−${-db}` : "0", "kf-line-text", "end");
  return wrapFigureSVG(146, level(0, "kf-line") + level(-6, "kf-grid") + bars + level(PRODUCTION_THRESHOLD_DB, "kf-pointer") + kfLine(44, base, KFIG_WIDTH, base, "kf-grid") +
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
    `<path class="kf-ghost" d="${input}"/><path class="kf-band is-root" d="${output}L${KFIG_WIDTH} 136L0 136Z"/><path class="kf-curve is-root" d="${output}"/>` +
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
    const grid = [-20, -40].map(db => kfLine(0, y(db), KFIG_WIDTH, y(db), "kf-grid") + kfText(getFigureFreqX(2600), y(db) - 4, `−${-db} dB`)).join("");
    return {
      html: wrapFigureSVG(164, buildFigureFreqAxis(6, 144) + kfLine(0, y(0), KFIG_WIDTH, y(0), "kf-grid is-zero") + grid +
        `<path class="kf-curve is-root" d="${path(80)}"/><path class="kf-curve is-third is-dashed" d="${path(40)}"/>` +
        kfText(getFigureFreqX(31), y(-18), copy.sec6Loud, "kf-line-text is-root") + kfText(getFigureFreqX(210), y(-32), copy.sec6Soft, "kf-line-text is-third")),
      label: copy.sec6Aria
    };
  },
  caption: () => getLocalizedProductionReferenceCopy().sec6CurveCaption
});
