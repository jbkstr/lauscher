// Lauscher – Anleitung zu Produktion & Mixing: Probe-Aufgabe in der Band, Stufen aller sieben Übungen als Bild und Klang.
// Aufbau und Bausteine: js/guide-figures.js, Frequenzachse: js/knowledge-figures-sound.js. Texte: knowledge/guides/07-production.js.
// Bänder, Plätze, Pegel, Räume und Kompressoren kommen aus den Übungen selbst (js/notation.js, js/soundstage.js, js/studio-*.js).
"use strict";

const GUIDE_MIX_TASKS = Object.freeze({ eq: { right: "2000" }, pan: { right: "R50" }, depth: { right: "far" }, comp: { right: "heavy" } });
const GUIDE_MIX_STYLE = "soul-funk";
const GUIDE_MIX_LEAD = "guitar"; // Im Groove liegt sie ohne Zutun halb rechts

function getGuideMixCopy() {
  return getLocalizedCategoryHelpGuide("production");
}

// ---------- Klang ----------

/** Der Band-Groove der Übungen, auf den ersten Takt gekürzt. So stehen zwei Fassungen direkt nebeneinander. */
function getGuideMixBar({ pans = {}, dynamicAccent = false } = {}) {
  const { tracks, ...groove } = buildSoundstageArrangement(GUIDE_MIX_STYLE, 0, pans, [], { neutralBalance: true, dynamicAccent });
  return { ...groove, durationSec: 4 * 60 / groove.bpm, tracks: tracks.map(track => ({ ...track, events: track.events.filter(({ beat }) => beat < 4) })) };
}

const GUIDE_MIX_BAR_MS = 2500; // ein Takt bei 96 Schlägen

/** Ein Akkord auf einer eigenen Spur. hits: [{ id, sec, pan }] */
function getGuideMixChords(stem, hits) {
  return {
    bpm: 60, durationSec: hits.at(-1).sec + 1.2,
    tracks: hits.map(({ id, sec, pan = 0 }) => ({ id, stem, pan, gain: 0.9, reverbSend: 0.03, events: [
      { beat: sec, durBeats: 0.6, notes: ["C4", "E4", "G4"], bassNote: "C3", guitarVoicing: stem === "guitar", vel: 0.85 }
    ] }))
  };
}

/** Spielt Mixe nacheinander: parts = [{ arrangement, options, ms, step }], step = Stelle im Bild */
function playGuideMixes(parts, mark) {
  const { currentId, baseAt } = startKnowledgePlayback();
  const times = parts.map((part, i) => parts.slice(0, i).reduce((sum, { ms }) => sum + ms, 0));
  parts.forEach(({ arrangement, options }, i) => audioEngine.registerTimer(() => {
    if (audioEngine.playbackId === currentId) audioEngine.playStudioMix(arrangement, options);
  }, times[i]));
  followKnowledgeSteps(i => mark(i < 0 ? -1 : parts[i].step ?? -1), currentId, baseAt, times, times.at(-1) + parts.at(-1).ms);
}

/** EQ wie in der Übung: cut = Absenkung, trackId = nur dieses Instrument */
function getGuideMixEq(level, band, { cut = false, trackId = null } = {}) {
  const { q, boostDb, cutDb } = STUDIO_EQ_MIX_LEVELS[level];
  const gainDb = cut ? cutDb : boostDb;
  return buildProdEqMixOptions({
    freqHz: PROD_FREQUENCIES[band].freqHz, q, gainDb, makeupGain: computeStudioEqMakeupGain(gainDb, q),
    eqScope: trackId ? "track" : "mix", targetInstrumentId: trackId
  });
}

/** Erst der neutrale Takt, dann derselbe mit Effekt */
function playGuideMixPair(options, steps, mark, dynamicAccent = false) {
  const arrangement = getGuideMixBar({ dynamicAccent });
  const { masterEq, masterComp, trackFx, ...neutral } = options;
  playGuideMixes([{ options: neutral, step: steps[0] }, { options, step: steps[1] }].map(part => ({ ...part, arrangement, ms: GUIDE_MIX_BAR_MS })), mark);
}

function getGuideMixComp(key) {
  return buildProdCompMixOptions({ styleId: GUIDE_MIX_STYLE, compPreset: STUDIO_COMP_PRESETS[key] });
}

/** Ein Klavier-Akkord je Raum */
function playGuideRooms(level, keys, mark) {
  playGuideMixes(keys.map(({ key, step }) => ({
    arrangement: getGuideMixChords("piano", [{ id: "piano", sec: 0 }]), options: buildProdReverbMixOptions({ level }, { piano: key }),
    ms: 900 + 900 * (getProdReverbOptionDef(key, level).wet || 0), step
  })), mark);
}

// ---------- Bilder ----------

function buildGuideMixBlock({ x, y, w, h, text, sub = "", step, isOn = false }) {
  const mid = x + w / 2;
  return `<g${step === undefined ? "" : ` data-kf-step="${step}"`}><rect class="kf-block${isOn ? " is-on" : ""}" x="${GUIDE_ROUND(x)}" y="${GUIDE_ROUND(y)}" width="${GUIDE_ROUND(w)}" height="${h}" rx="10"/>` +
    kfText(mid, y + h / 2 + (sub ? -2 : 4), text, `kf-line-text is-strong${isOn ? " is-on" : ""}`) + (sub ? kfText(mid, y + h / 2 + 12, sub, `kf-line-text${isOn ? " is-on" : ""}`) : "") + "</g>";
}

/** EQ-Hügel über der Frequenzachse. peaks: [{ band, gainDb, q, isNew }], jeder an seiner Stelle */
function buildGuideEqSVG(peaks, { top = 0, head = "" } = {}) {
  const hasCut = peaks.some(({ gainDb }) => gainDb < 0);
  const zero = top + 76;
  const bottom = zero + (hasCut ? 72 : 14);
  const x = hz => getFigureFreqX(hz);
  return wrapFigureSVG(bottom + 20, head + buildFigureFreqAxis(top + 6, bottom) + kfLine(0, zero, KFIG_WIDTH, zero, "kf-guide is-zero") + peaks.map(({ band, gainDb, q, isNew }, i) => {
    const { freqHz } = PROD_FREQUENCIES[band];
    const from = x(Math.max(KFIG_AXIS_LOW, freqHz / 5));
    const to = x(Math.min(KFIG_AXIS_HIGH, freqHz * 5));
    const hz = t => KFIG_AXIS_LOW * Math.pow(KFIG_AXIS_HIGH / KFIG_AXIS_LOW, (from + t * (to - from)) / KFIG_WIDTH);
    const path = buildFigureCurvePath(t => getFigureFilterDb({ type: "peaking", freqHz, q, gainDb }, hz(t)), { x: from, width: to - from, y: db => zero - db * 6.6, steps: 90 });
    const role = gainDb < 0 ? "third" : "root";
    return `<g data-kf-step="${i}">${isNew ? `<path class="kf-fill is-${role}" d="${path}L${kfNum(to)} ${zero}L${kfNum(from)} ${zero}Z"/>` : ""}<path class="kf-trace is-${role}${isNew ? "" : " is-echo"}" d="${path}"/></g>`;
  }).join(""));
}

/** Halbrunde Bühne von vorn. zones: [{ pan, label, isNew }], marks: [{ id, pan, text, role, step }] */
function buildGuideStageSVG({ zones = [], marks = [], zone = null }) {
  const cx = KFIG_WIDTH / 2;
  const cy = 142;
  const at = (pan, radius) => soundstagePanToArcCoords(pan, radius, cx, cy);
  const arc = (from, to) => {
    const [a, b] = [at(from, 108), at(to, 108)];
    return `M${a.x} ${a.y}A108 108 0 0 1 ${b.x} ${b.y}`;
  };
  return wrapFigureSVG(162, `<path class="kf-line" d="${arc(-1, 1)}"/>` + (zone ? `<path class="guide-stage-range" d="${arc(...zone)}"/>` : "") +
    zones.map(({ pan, label, isNew }, i) => {
      const dot = at(pan, 108);
      const text = at(pan, 128);
      return `${kfLine(cx, cy, at(pan, 98).x, at(pan, 98).y, "kf-guide")}<g data-kf-step="${i}"><circle class="kf-mark is-${isNew ? "root" : "color"}" cx="${dot.x}" cy="${dot.y}" r="8"/></g>` +
        kfText(text.x, text.y + 4, label, "kf-line-text is-strong", pan < -0.1 ? "end" : pan > 0.1 ? "start" : "middle");
    }).join("") +
    marks.map(({ id, pan, text, role, step, radius = 64 }) => {
      const { x, y } = at(pan, radius);
      return buildGuidePill({ id, step, x, y, w: getGuideTextWidth(text) * 1.1 + 20, h: 26, text, role });
    }).join("") +
    `<circle class="kf-head" cx="${cx - 11}" cy="${cy}" r="3.5"/><circle class="kf-head" cx="${cx + 11}" cy="${cy}" r="3.5"/><circle class="kf-head" cx="${cx}" cy="${cy}" r="10"/>`);
}

/** Reihen im Raum, vorn unten und breit, hinten oben und schmal. rows von vorn nach hinten: [{ text, sub, isOn, depth }] */
function buildGuideDepthSVG(rows) {
  const height = rows.length * 42;
  return wrapFigureSVG(height + 30, rows.map(({ depth, ...row }, i) => {
    const w = 310 - depth * 130;
    return buildGuideMixBlock({ ...row, x: (KFIG_WIDTH - w) / 2, y: height - (i + 1) * 42 + 2, w, h: 37, step: i });
  }).join("") + `<circle class="kf-head" cx="${KFIG_WIDTH / 2}" cy="${height + 17}" r="10"/><circle class="kf-head" cx="${KFIG_WIDTH / 2 - 11}" cy="${height + 17}" r="3.5"/><circle class="kf-head" cx="${KFIG_WIDTH / 2 + 11}" cy="${height + 17}" r="3.5"/>`);
}

/** Wie lange jeder Raum nachklingt: ein Keil je Raum, seine Länge ist die Nachhallzeit */
function buildGuideDecaySVG(rooms) {
  const longest = Math.max(...rooms.map(({ decaySec }) => decaySec));
  return wrapFigureSVG(rooms.length * 38, rooms.map(({ key, decaySec }, i) => {
    const y = i * 38 + 32;
    const w = 6 + decaySec / longest * 226;
    return `<g data-kf-step="${i}"><path class="kf-fill is-root" d="M92 ${y}V${y - 24}Q${kfNum(92 + w * 0.3)} ${y - 5} ${kfNum(92 + w)} ${y}Z"/><path class="kf-trace is-root" d="M92 ${y}V${y - 24}Q${kfNum(92 + w * 0.3)} ${y - 5} ${kfNum(92 + w)} ${y}Z"/></g>` +
      kfText(0, y - 2, getProdReverbOptionShort(key, 3), "kf-line-text is-strong", "start") + kfText(KFIG_WIDTH, y - 12, getProdReverbOptionSub(key, 3), "kf-line-text", "end");
  }).join(""));
}

/** dB-Skala je Instrument. rows: [{ name, dots: [{ db, isNew }], from }], from = Fader steht noch daneben */
function buildGuideLevelSVG(rows) {
  const x = db => KFIG_WIDTH / 2 + db * 19;
  const h = rows.length > 1 ? 74 : 92;
  return wrapFigureSVG(rows.length * h, rows.map(({ name, dots = [], from }, row) => {
    const y = row * h + (rows.length > 1 ? 40 : 50);
    const limit = STUDIO_BALANCE_FADER_TOLERANCE_DB;
    const label = db => kfText(x(db), y + 26, formatStudioDb(db).replace(/\u00a0dB$/, ""), "kf-line-text is-strong");
    return kfText(0, y - 26, name, "kf-row-title", "start") + kfText(KFIG_WIDTH, y + 26, "dB", "kf-line-text", "end") + kfLine(x(-8), y, x(8), y) +
      (from === undefined ? "" : `<g data-kf-step="1"><rect class="kf-zone is-target" x="${kfNum(x(-limit))}" y="${y - 15}" width="${kfNum(x(limit) - x(-limit))}" height="30" rx="8"/></g>` +
        `<path class="kf-ghost" d="M${kfNum(x(from) - Math.sign(from) * 14)} ${y}H${kfNum(x(0))}"/>` + label(0) + label(from) +
        `<g data-kf-step="0"><rect class="kf-mark is-third" x="${kfNum(x(from) - 8)}" y="${y - 15}" width="16" height="30" rx="5"/></g>`) +
      dots.map(({ db, isNew }, i) => `<g data-kf-step="${i}"><circle class="kf-mark is-${isNew ? "root" : "color"}" cx="${kfNum(x(db))}" cy="${y}" r="9"/></g>${label(db)}`).join("");
  }).join(""));
}

/**
 * Lautstärke eines kurzen Grooves hinter dem Kompressor, 0 … 1 im Verhältnis zum lautesten Schlag ohne Kompressor.
 * Gleiche Zeiten, Schwelle und Ratio wie in der Übung, danach auf gleiche Lautheit gebracht.
 */
function getGuideCompCurve(key, ms = 1000) {
  const { threshold, ratio, attack, release } = STUDIO_COMP_PRESETS[key];
  const hits = [[30, 0], [270, -13], [510, -1], [750, -15]];
  const inputAt = t => Math.max(-30, ...hits.filter(([at]) => t >= at).map(([at, db]) => db - (t - at) * 0.085));
  let reduction = 0;
  const out = Array.from({ length: ms }, (_, t) => {
    const input = inputAt(t);
    // Der Kompressor im Browser hört 6 ms voraus
    const target = ratio > 1 ? Math.max(0, inputAt(t + 6) - 6 - threshold) * (1 - 1 / ratio) : 0;
    reduction += (target - reduction) * (1 - Math.exp(-1 / (1000 * (target > reduction ? attack : release))));
    return Math.pow(10, (input - reduction) / 20);
  });
  const loudness = Math.sqrt(out.reduce((sum, level) => sum + level * level, 0) / ms);
  return out.slice(28).map(level => level / loudness); // ohne die Stille vor dem ersten Schlag
}

/** Wellenform je Fassung nebeneinander. items: [{ key, text, sub, isOn }], key null = noch offen */
function buildGuideCompSVG(items) {
  const w = KFIG_WIDTH / items.length;
  const mid = 52;
  const curves = items.map(({ key }) => key ? getGuideCompCurve(key) : [0]);
  const scale = 44 / Math.max(...curves.flat());
  // „~6 dB · dicht“ in zwei Zeilen, damit es in jeder Sprache unter das eigene Bild passt
  const rows = Math.max(...items.map(({ sub }) => sub ? sub.split(" · ").length : 0));
  return wrapFigureSVG(126 + rows * 16, items.map(({ key, text, sub = "", isOn }, i) => {
    const x = i * w + 3;
    const block = `<rect class="kf-block" x="${kfNum(x)}" y="2" width="${kfNum(w - 6)}" height="100" rx="12"/>`;
    let wave = kfText(x + w / 2 - 3, mid + 9, "?", "kf-symbol");
    if (key) {
      const curve = curves[i];
      const side = sign => buildFigureCurvePath(t => curve[Math.min(curve.length - 1, Math.floor((sign > 0 ? t : 1 - t) * curve.length))], { x: sign > 0 ? x + 7 : x + w - 13, width: sign * (w - 20), y: v => mid - sign * v * scale, steps: 200 });
      wave = `<path class="kf-level is-${isOn ? "overtone" : "fundamental"}" d="${side(1)}${side(-1).replace("M", "L")}Z"/>`;
    }
    return `<g data-kf-step="${i}">${block}${wave}</g>` + kfText(x + w / 2 - 3, 120, text, "kf-row-title is-centered") + sub.split(" · ").map((line, row) => kfText(x + w / 2 - 3, 136 + row * 15, line)).join("");
  }).join(""));
}

// ---------- Probe-Aufgabe ----------

registerGuideQuiz("guide-mix-quiz", {
  tasks: () => Object.entries(GUIDE_MIX_TASKS).map(([value, { right }]) => ({ value, label: getGuideMixCopy().quiz[value].name, right })),
  answers: task => {
    if (task === "eq") return STUDIO_EQ_MIX_LEVELS[1].choices.map(value => ({ value, label: getLocalizedProdFreq(value).symbol, ltr: true, sub: getLocalizedProdFreq(value).short }));
    if (task === "pan") return SOUNDSTAGE_ZONES_5.map(({ key, short }) => ({ value: key, label: short, name: getSoundstageZoneSubLabel(key, 1) }));
    if (task === "depth") return STUDIO_REVERB_DEPTH_3.map(({ key }) => ({ value: key, label: getProdReverbOptionShort(key, 1), sub: getProdReverbOptionSub(key, 1) }));
    return STUDIO_COMP_LEVEL_CHOICES[2].map(value => ({ value, label: getProdCompChoiceShort(value), sub: getProdCompChoiceSub(value) }));
  },
  copy: () => getGuideMixCopy().quiz,
  stage: ({ task, solved }) => {
    const { quiz, neutral, withEffect } = getGuideMixCopy();
    const { right } = GUIDE_MIX_TASKS[task];
    const label = text => `${quiz[task].name}: ${text}`;
    if (task === "eq") {
      const { boostDb, q } = STUDIO_EQ_MIX_LEVELS[1];
      const head = [neutral, withEffect].map((text, i) => buildGuideMixBlock({ x: i * 165 + 3, y: 2, w: 159, h: 30, text, step: i })).join("");
      const open = STUDIO_EQ_MIX_LEVELS[1].choices.map(band => buildGuidePill({ id: band, x: getFigureFreqX(PROD_FREQUENCIES[band].freqHz), y: 112, w: 22, h: 22, text: "?", role: "ask" })).join("");
      const html = buildGuideEqSVG(solved ? [{ band: right, gainDb: boostDb, q, isNew: true }] : [], { top: 36, head }).replace(/data-kf-step="0"(?=><path)/, "");
      return { html: solved ? html : html.replace("</svg>", `${open}</svg>`), label: label(solved ? `${getLocalizedProdFreq(right).symbol}, ${formatStudioDb(boostDb)}` : "?") };
    }
    if (task === "pan") {
      const { pan } = getSoundstageZoneDef(right, 1);
      const name = getSoundstageInstrumentLabel(GUIDE_MIX_LEAD);
      return {
        html: buildGuideStageSVG({ zones: SOUNDSTAGE_ZONES_5.map(zone => ({ pan: zone.pan, label: zone.short, isNew: solved && zone.key === right })), marks: [solved ? { id: GUIDE_MIX_LEAD, pan, text: name, role: "third" } : { id: GUIDE_MIX_LEAD, pan: 0, text: "?", role: "ask" }] }),
        label: label(solved ? `${name}, ${getSoundstageZoneSubLabel(right, 1)}` : "?")
      };
    }
    if (task === "depth") {
      const piano = getSoundstageInstrumentLabel("piano");
      return {
        html: buildGuideDepthSVG(STUDIO_REVERB_DEPTH_3.map(({ key, depth }) => ({ depth, text: solved && key === right ? piano : getProdReverbOptionShort(key, 1), isOn: solved && key === right }))).replaceAll(/ data-kf-step="\d"/g, ""),
        label: label(solved ? `${piano}, ${getProdReverbOptionShort(right, 1)}` : "?")
      };
    }
    return { html: buildGuideCompSVG([{ key: "off", text: neutral }, { key: solved ? right : null, text: solved ? getProdCompChoiceShort(right) : withEffect, isOn: true }]), label: label(solved ? getProdCompChoiceShort(right) : "?") };
  },
  play: ({ task, answer }, mark) => {
    if (task === "eq") playGuideMixPair(getGuideMixEq(1, answer), [0, 1], mark);
    else if (task === "pan") playGuideMixes([0, 1].map(() => ({ arrangement: getGuideMixBar({ pans: { [GUIDE_MIX_LEAD]: getSoundstageZoneDef(answer, 1).pan } }), options: {}, ms: GUIDE_MIX_BAR_MS })), mark);
    else if (task === "depth") playGuideRooms(1, [0, 1].map(() => ({ key: answer })), mark);
    else playGuideMixPair(getGuideMixComp(answer), [0, 1], mark, true);
  }
});

// ---------- Stufen ----------

/** Bänder einer Stufe als [{ key, isNew }] */
function getGuideMixBands(levels, level) {
  return markGuideNewKeys(Object.keys(levels).map(key => levels[key].choices), level - 1);
}

function getGuideMixEqPeaks(level) {
  const { q, boostDb, cutDb, allowCut, scope } = STUDIO_EQ_MIX_LEVELS[level];
  if (scope === "track") return STUDIO_INST_EQ_BANDS[GUIDE_MIX_LEAD].map(band => ({ band, gainDb: boostDb, q, isNew: true }));
  const boosts = getGuideMixBands(STUDIO_EQ_MIX_LEVELS, level).map(({ key, isNew }) => ({ band: key, gainDb: boostDb, q, isNew }));
  const isFirstCut = allowCut && !STUDIO_EQ_MIX_LEVELS[level - 1].allowCut;
  return allowCut ? [...boosts, ...boosts.map(({ band, isNew }) => ({ band, gainDb: cutDb, q, isNew: isNew || isFirstCut }))] : boosts;
}

function getGuideMixZones(level) {
  return markGuideNewKeys([SOUNDSTAGE_ZONES_5, SOUNDSTAGE_ZONES_7].map(zones => zones.map(({ key }) => key)), level - 1)
    .map(({ key, isNew }) => ({ ...getSoundstageZoneDef(key, level), isNew }));
}

function getGuideMixLevelDots(level) {
  return markGuideNewKeys([STUDIO_BALANCE_ZONES_5, STUDIO_BALANCE_ZONES_7].map(zones => zones.map(({ key }) => key)), level - 1)
    .map(({ key, isNew }) => ({ db: getProdBalanceZoneDef(key, level).db, isNew }));
}

// Beispiel je Stufe: welcher Hügel in der Band erklingt (Platz in getGuideMixEqPeaks)
const GUIDE_MIX_EQ_EXAMPLES = Object.freeze({ 1: ["2000"], 2: ["1000", { cut: true }], 3: ["8000"], 4: ["2000", { trackId: GUIDE_MIX_LEAD }] });
const GUIDE_MIX_FADERS = Object.freeze({ 3: { piano: 6 }, 4: { piano: -6, guitar: 5 } });
const GUIDE_MIX_STAGE = Object.freeze({ piano: -0.65, guitar: 0, brass: 0.65 }); // drei Plätze aus den sieben Zonen
const GUIDE_MIX_ROWS = Object.freeze({ guitar: "close", piano: "mid", brass: "far" });
const GUIDE_MIX_COMP_ROWS = Object.freeze({ 1: ["off", "ab_comp"] }); // A und B, sonst die Antworten der Stufe

/** Bild und Klang je Übung: levels = Zahl der Stufen, stage(Stufe) und play(Stufe, mark) */
const GUIDE_MIX_EXERCISES = Object.freeze({
  "prod-tone": {
    levels: () => Object.keys(PROD_TONE_LEVELS).length,
    stage: level => {
      const tiles = getGuideMixBands(PROD_TONE_LEVELS, level).map(({ key, isNew }) => ({ symbol: getLocalizedProdFreq(key).symbol, sub: getLocalizedProdFreq(key).short, isNew }));
      return buildGuideTilesSVG(tiles, tiles.length % 4 ? 3 : 4);
    },
    play: (level, mark) => {
      const tones = getGuideMixBands(PROD_TONE_LEVELS, level).map(({ key, isNew }, step) => ({ key, isNew, step })).filter(({ isNew }) => isNew);
      playGuideNoiseSteps(tones.map(({ key, step }) => ({ step, ms: 1000, play: () => audioEngine.playProductionTone(PROD_FREQUENCIES[key].freqHz, 0.85) })), mark);
    }
  },
  "prod-eq-noise": {
    levels: () => Object.keys(PROD_EQ_NOISE_LEVELS).length,
    stage: level => buildGuideEqSVG(getGuideMixBands(PROD_EQ_NOISE_LEVELS, level).map(({ key, isNew }) => ({ band: key, gainDb: PROD_EQ_NOISE_LEVELS[level].boostDb, q: PROD_EQ_NOISE_LEVELS[level].q, isNew }))),
    play: (level, mark) => {
      const { q, boostDb: gainDb } = PROD_EQ_NOISE_LEVELS[level];
      const bands = getGuideMixBands(PROD_EQ_NOISE_LEVELS, level).map(({ key, isNew }, step) => ({ key, isNew, step })).filter(({ isNew }) => isNew);
      playGuideNoiseSteps([{ ms: 1100, play: () => audioEngine.playProductionNoiseEQ({ mode: "flat-only", durationSec: 1 }) }, ...bands.map(({ key, step }) => ({
        step, ms: 1100, play: () => audioEngine.playProductionNoiseEQ({ mode: "boost-only", freqHz: PROD_FREQUENCIES[key].freqHz, q, gainDb, durationSec: 1 })
      }))], mark);
    }
  },
  "prod-eq-mix": {
    levels: () => Object.keys(STUDIO_EQ_MIX_LEVELS).length,
    stage: level => buildGuideEqSVG(getGuideMixEqPeaks(level)),
    play: (level, mark) => {
      const [band, more = {}] = GUIDE_MIX_EQ_EXAMPLES[level];
      const step = getGuideMixEqPeaks(level).findIndex(peak => peak.band === band && peak.gainDb < 0 === Boolean(more.cut));
      playGuideMixPair(getGuideMixEq(level, band, more), [-1, step], mark);
    }
  },
  "prod-soundstage": {
    levels: () => 4,
    stage: level => {
      if (level < 3) return buildGuideStageSVG({ zones: getGuideMixZones(level).map(({ pan, short, isNew }) => ({ pan, label: short, isNew })) });
      const mark = (id, pan, role) => ({ id, pan, role, text: getSoundstageInstrumentLabel(id), radius: 108 });
      const ends = [-1, 1].map(pan => ({ pan, label: getSoundstageZoneDef(pan < 0 ? "L100" : "R100").short }));
      const limit = SOUNDSTAGE_SLIDER_TOLERANCE_PCT / 100;
      return level === 3 ? buildGuideStageSVG({ zones: ends, zone: [0.5 - limit, 0.5 + limit], marks: [{ ...mark(GUIDE_MIX_LEAD, 0.5, "third"), radius: 64 }] })
        : buildGuideStageSVG({ zones: ends, marks: Object.entries(GUIDE_MIX_STAGE).map(([id, pan], i) => mark(id, pan, ["root", "third", "fifth"][i])) });
    },
    play: (level, mark) => {
      if (level > 2) {
        playGuideMixes([0, 1].map(() => ({ arrangement: getGuideMixBar({ pans: level === 4 ? GUIDE_MIX_STAGE : {} }), options: {}, ms: GUIDE_MIX_BAR_MS })), mark);
        return;
      }
      const hits = getGuideMixZones(level).map((zone, step) => ({ ...zone, step })).filter(({ isNew }) => isNew);
      playGuideMixes(hits.map(({ pan, step }) => ({ arrangement: getGuideMixChords("guitar", [{ id: "guitar", sec: 0, pan }]), options: {}, ms: 1000, step })), mark);
    }
  },
  "prod-balance": {
    levels: () => 4,
    stage: level => buildGuideLevelSVG(level < 3 ? [{ name: getSoundstageInstrumentLabel("piano"), dots: getGuideMixLevelDots(level) }]
      : Object.entries(GUIDE_MIX_FADERS[level]).map(([id, from]) => ({ name: getSoundstageInstrumentLabel(id), from }))),
    play: (level, mark) => {
      const bar = (deltas, step) => ({ arrangement: getGuideMixBar(), options: buildProdBalanceMixOptions({ level }, deltas), ms: GUIDE_MIX_BAR_MS, step });
      if (level > 2) {
        playGuideMixes([bar(GUIDE_MIX_FADERS[level], 0), bar({}, 1)], mark);
        return;
      }
      playGuideMixes(getGuideMixLevelDots(level).map(({ db }, step) => ({
        arrangement: getGuideMixChords("piano", [{ id: "piano", sec: 0 }]), options: buildProdBalanceMixOptions({ level }, { piano: db }), ms: 850, step
      })), mark);
    }
  },
  "prod-reverb": {
    levels: () => 4,
    stage: level => {
      if (level === 3) return buildGuideDecaySVG(STUDIO_REVERB_SPACES_4);
      const names = Object.fromEntries(Object.entries(GUIDE_MIX_ROWS).map(([id, key]) => [key, getSoundstageInstrumentLabel(id)]));
      return buildGuideDepthSVG(getProdReverbOptionsForLevel(level).map(({ key, depth }) => {
        const [text, sub] = [getProdReverbOptionShort(key, level), getProdReverbOptionSub(key, level)];
        return level === 4 ? { depth, text: names[key], sub: text, isOn: true } : { depth, text, sub, isOn: true };
      }));
    },
    play: (level, mark) => {
      if (level !== 4) {
        playGuideRooms(level, getProdReverbOptionsForLevel(level).map(({ key }, step) => ({ key, step })), mark);
        return;
      }
      playGuideMixes([0, 1].map(() => ({ arrangement: getGuideMixBar(), options: buildProdReverbMixOptions({ level }, GUIDE_MIX_ROWS), ms: GUIDE_MIX_BAR_MS })), mark);
    }
  },
  "prod-comp": {
    levels: () => Object.keys(STUDIO_COMP_LEVEL_CHOICES).length,
    stage: level => buildGuideCompSVG(getGuideCompItems(level)),
    play: (level, mark) => playGuideMixes(getGuideCompItems(level).map(({ key }, step) => ({
      arrangement: getGuideMixBar({ dynamicAccent: true }), options: getGuideMixComp(key), ms: GUIDE_MIX_BAR_MS, step
    })), mark)
  }
});

/** Fassungen einer Kompressor-Stufe. In Stufe 1 heißen sie nur A und B, hier ist B komprimiert. */
function getGuideCompItems(level) {
  const keys = GUIDE_MIX_COMP_ROWS[level] || STUDIO_COMP_LEVEL_CHOICES[level];
  return keys.map((key, i) => level === 1
    ? { key, text: getProdCompChoiceShort("AB"[i], 1), sub: i ? getGuideMixCopy().withEffect : getGuideMixCopy().neutral, isOn: Boolean(i) }
    : { key, text: getProdCompChoiceShort(key, level), sub: getProdCompChoiceSub(key, level), isOn: key !== "off" });
}

/** Töne oder Rauschen nacheinander: steps = [{ ms, play, step }] */
function playGuideNoiseSteps(steps, mark) {
  const { currentId, baseAt } = startKnowledgePlayback();
  const times = steps.map((_, i) => steps.slice(0, i).reduce((sum, { ms }) => sum + ms, 0));
  steps.forEach(({ play }, i) => audioEngine.registerTimer(() => { if (audioEngine.playbackId === currentId) play(); }, times[i]));
  followKnowledgeSteps(i => mark(i < 0 ? -1 : steps[i].step ?? -1), currentId, baseAt, times, times.at(-1) + steps.at(-1).ms);
}

registerKnowledgeFigure("guide-mix-levels", {
  initial: () => ({ exercise: "prod-tone", level: "1" }),
  select: (figState, key) => { if (key === "exercise") figState.level = "1"; },
  controls: ({ exercise }) => [
    { key: "exercise", label: getGuideMixCopy().exercise, variant: "words", options: Object.keys(GUIDE_MIX_EXERCISES).map(value => ({ value, label: getGuideMixCopy().exercises[value] })) },
    { key: "level", label: getLocalizedGuideCopy().level, showLabel: true, variant: "levels", options: Array.from({ length: GUIDE_MIX_EXERCISES[exercise].levels() }, (_, i) => ({ value: String(i + 1), label: String(i + 1) })) }
  ],
  stage: figState => ({
    html: GUIDE_MIX_EXERCISES[figState.exercise].stage(Number(figState.level)),
    label: `${getGuideMixCopy().exercises[figState.exercise]}, ${getLocalizedGuideCopy().level} ${Number(figState.level)}`
  }),
  caption: figState => {
    const level = Number(figState.level);
    const db = { "prod-eq-noise": PROD_EQ_NOISE_LEVELS, "prod-eq-mix": STUDIO_EQ_MIX_LEVELS }[figState.exercise]?.[level].boostDb;
    return fillGuideText(getGuideMixCopy().levels[figState.exercise][level - 1], {
      db: db && formatStudioDb(db, { showPlus: false }), instrument: getSoundstageInstrumentLabel(GUIDE_MIX_LEAD),
      percent: SOUNDSTAGE_SLIDER_TOLERANCE_PCT, limit: formatStudioDb(STUDIO_BALANCE_FADER_TOLERANCE_DB, { showPlus: false })
    });
  },
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: (figState, action, mark) => GUIDE_MIX_EXERCISES[figState.exercise].play(Number(figState.level), mark)
});

registerGuideLayout("production", () => {
  const { more, note } = getGuideMixCopy();
  return [
    { heading: "try", figure: "guide-mix-quiz", note },
    { heading: "levels", figure: "guide-mix-levels" },
    { heading: "more", list: [
      { section: "prod-tone", name: tr("Frequenzen erkennen", "Frequency Recognition") },
      { section: "prod-eq-noise", name: tr("EQ-Boost im Pink Noise", "EQ Boost in Pink Noise") },
      { section: "prod-balance", name: tr("Lautstärke-Balance", "Volume Balance") }
    ].map(item => ({ category: "production", ...item, text: more[item.section] })) },
    { heading: "buttons", buttons: ["refTone", "neutral", "reference", "stereoCheck", "soloMix", "loop", "listenOnly"] }
  ];
});
