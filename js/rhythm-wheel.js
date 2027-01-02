"use strict";
/**
 * Lauscher • Interaktives Rhythmus-Rad (Wissensreiter „Rhythmus & Takte“, Punkt 3)
 *
 * 9 rhythmische Unterteilungen (Subdivisions) eines Viertelschlags kreisförmig
 * um den konstanten Grundpuls:
 * - Viertelnote, 2 Achtel, Achteltriole, 8tel+2×16tel, 2×16tel+8tel,
 *   Synkope (16tel–8tel–16tel), punkt. 8tel+16tel, 16tel+punkt. 8tel, 4 Sechzehntel
 * - Nutzt ausschließlich die zentrale AudioEngine (kein eigener AudioContext).
 * - Standardtempo: 60 BPM.
 * - Beschriftung anpassbar: Standard „Merkwörter“ für DE/EN, sonst „Takadimi“.
 */

const RHYTHM_WHEEL_DEFAULT_BPM = 60;
const RHYTHM_WHEEL_MIN_BPM = 45;
const RHYTHM_WHEEL_MAX_BPM = 115;

const RHYTHM_WHEEL_FIGURES = [
  {
    id: "quarter",
    onsets: [0],
    durations: [1],
    getRatio: () => tr("1 Schlag", "1 Beat"),
    getName: () => tr("Viertelnote", "Quarter Note"),
    getDesc: () => tr(
      "Ein ruhiger Schlag – exakt synchron mit dem Grundpuls in der Mitte.",
      "One steady hit – locked directly onto the center pulse."
    ),
    words: { de: RHYTHM_CUE_WORDS.de.quarter, en: RHYTHM_CUE_WORDS.en.quarter },
    count: {
      de: "1", en: "1", fr: "1", es: "1", it: "1", nl: "1", da: "1", no: "1",
      pl: "1",
      cs: "1", tr: "1", uk: "1", ur: "1", ar: "1", sv: "1", el: "1", fi: "1", pt: "1", ja: "タン", ko: "1", hu: "1"
    },
    takadimi: "Ta",
    kodaly: "Ta"
  },
  {
    id: "eighths",
    onsets: [0, 0.5],
    durations: [0.5, 0.5],
    ratio: "2 × ½",
    getName: () => tr("2 Achtelnoten", "2 Eighth Notes"),
    getDesc: () => tr(
      "Teilt den Grundschlag in zwei genau gleich lange Hälften (Onbeat + Offbeat).",
      "Splits the beat into two completely even halves (onbeat + offbeat)."
    ),
    words: { de: RHYTHM_CUE_WORDS.de.eighth2, en: RHYTHM_CUE_WORDS.en.eighth2 },
    count: {
      de: "1 +", en: "1 &", fr: "1 et", es: "1 y", it: "1 e", nl: "1 en", da: "1 og", no: "1 og",
      pl: "1 i",
      cs: "1 &", tr: "1 ve", uk: "1 і", ur: "1 +", ar: "1 و", sv: "1 och", el: "1 και", fi: "1 +", pt: "1 e", ja: "タタ", ko: "1 &", hu: "1 és"
    },
    takadimi: "Ta-di",
    kodaly: "Ti-ti"
  },
  {
    id: "triplet",
    onsets: [0, 1 / 3, 2 / 3],
    durations: [1 / 3, 1 / 3, 1 / 3],
    ratio: "3 × ⅓",
    getName: () => tr("Achteltriole", "Eighth-Note Triplet"),
    getDesc: () => tr(
      "Drei gleichmäßige Schläge in der Zeit eines einzelnen Viertelschlags.",
      "Three evenly spaced notes tucked inside a single quarter-note beat."
    ),
    words: { de: RHYTHM_CUE_WORDS.de.triplet, en: RHYTHM_CUE_WORDS.en.triplet },
    count: {
      de: "1-er-lei", en: "1-trip-let", fr: "1-2-3", es: "1-2-3", it: "1-2-3", nl: "1-tri-ool", da: "1-tri-ol", no: "1-tri-ol",
      pl: "1-2-3",
      cs: "tri-o-la", tr: "1-2-3", uk: "1-2-3", ur: "1-2-3", ar: "1-2-3", sv: "1-tri-ol", el: "τρί-η-χο", fi: "tri-o-li", pt: "ter-ci-na", ja: "タタタ", ko: "1-2-3", hu: "tri-o-la"
    },
    takadimi: "Ta-ki-da",
    kodaly: "Tri-o-la"
  },
  {
    id: "eighth_two16",
    onsets: [0, 0.5, 0.75],
    durations: [0.5, 0.25, 0.25],
    ratio: "½ + ¼ + ¼",
    getName: () => tr("Achtel + 2 Sechzehntel", "Eighth + Two 16ths"),
    getDesc: () => tr(
      "Lang – kurz – kurz: klassischer vorwärtsdrängender Galopp-Rhythmus.",
      "Long – short – short: the classic forward-driving gallop pattern."
    ),
    words: { de: "Eis-be-cher", en: "Grass-hop-per" },
    count: {
      de: "1 + a", en: "1 & a", fr: "1 et a", es: "1 y a", it: "1 e a", nl: "1 en a", da: "1 og a", no: "1 og a",
      pl: "1 i a",
      cs: "1 & a", tr: "1 ve a", uk: "1 і а", ur: "1 + a", ar: "1 و أ", sv: "1 och a", el: "1 και α", fi: "1 + a", pt: "1 e a", ja: "タッタカ", ko: "1 & a", hu: "1 és a"
    },
    takadimi: "Ta-di-mi",
    kodaly: "Ti-tiri"
  },
  {
    id: "two16_eighth",
    onsets: [0, 0.25, 0.5],
    durations: [0.25, 0.25, 0.5],
    ratio: "¼ + ¼ + ½",
    getName: () => tr("2 Sechzehntel + Achtel", "Two 16ths + Eighth"),
    getDesc: () => tr(
      "Kurz – kurz – lang: umgekehrter Galopp mit zwei schnellen Startimpulsen.",
      "Short – short – long: reverse gallop starting with two quick impulses."
    ),
    words: { de: "Ka-ra-mell", en: "Kan-ga-roo" },
    count: {
      de: "1 e +", en: "1 e &", fr: "1 e et", es: "1 e y", it: "1 i e", nl: "1 e en", da: "1 e og", no: "1 e og",
      pl: "1 e i",
      cs: "1 e &", tr: "1 e ve", uk: "1 є і", ur: "1 e +", ar: "1 إ و", sv: "1 e och", el: "1 ε και", fi: "1 e +", pt: "1 i e", ja: "タカタッ", ko: "1 e &", hu: "1 e és"
    },
    takadimi: "Ta-ka-di",
    kodaly: "Tiri-ti"
  },
  {
    id: "syncopation",
    onsets: [0, 0.25, 0.75],
    durations: [0.25, 0.5, 0.25],
    ratio: "¼ + ½ + ¼",
    getName: () => tr("Synkope (16tel–8tel–16tel)", "Syncopation (16th–8th–16th)"),
    getDesc: () => tr(
      "Kurz – LANG – kurz: die längste Note liegt auf dem unbetonten zweiten Sechzehntel.",
      "Short – LONG – short: the longest note lands off the grid on the second 16th."
    ),
    words: { de: "To-ma-te", en: "To-ma-to" },
    count: {
      de: "1 e · a", en: "1 e · a", fr: "1 e · a", es: "1 e · a", it: "1 i · a", nl: "1 e · a", da: "1 e · a", no: "1 e · a",
      pl: "1 e · a",
      cs: "1 e · a", tr: "1 e · a", uk: "1 є · а", ur: "1 e · a", ar: "1 إ · أ", sv: "1 e · a", el: "1 ε · α", fi: "1 e · a", pt: "1 i · a", ja: "タカーカ", ko: "1 e · a", hu: "1 e · a"
    },
    takadimi: "Ta-ka-mi",
    kodaly: "Ti-ta-ti"
  },
  {
    id: "dotted_eighth_16",
    onsets: [0, 0.75],
    durations: [0.75, 0.25],
    ratio: "¾ + ¼",
    getName: () => tr("Punktierte Achtel + Sechzehntel", "Dotted Eighth + 16th"),
    getDesc: () => tr(
      "Sehr lang – kurz: drei Viertel des Schlages halten, dann ein knackiger Nachschlag.",
      "Very long – short: holds for three quarters of the beat before a crisp pickup."
    ),
    words: { de: "Pflau-me", en: "Moun-tain" },
    count: {
      de: "1 · · a", en: "1 · · a", fr: "1 · · a", es: "1 · · a", it: "1 · · a", nl: "1 · · a", da: "1 · · a", no: "1 · · a",
      pl: "1 · · a",
      cs: "1 · · a", tr: "1 · · a", uk: "1 · · а", ur: "1 · · a", ar: "1 · · أ", sv: "1 · · a", el: "1 · · α", fi: "1 · · a", pt: "1 · · a", ja: "タッカ", ko: "1 · · a", hu: "1 · · a"
    },
    takadimi: "Ta · mi",
    kodaly: "Tim-ri"
  },
  {
    id: "16_dotted_eighth",
    onsets: [0, 0.25],
    durations: [0.25, 0.75],
    ratio: "¼ + ¾",
    getName: () => tr("Sechzehntel + punkt. Achtel", "16th + Dotted Eighth"),
    getDesc: () => tr(
      "Umgekehrte Punktierung („Scotch Snap“): kurz und betont auf dem Schlag, dann lang.",
      "Reverse dotted rhythm (Scotch Snap): quick snap on the beat, then sustained."
    ),
    words: { de: "Ka-kao", en: "Gui-tar" },
    count: {
      de: "1 e · ·", en: "1 e · ·", fr: "1 e · ·", es: "1 e · ·", it: "1 i · ·", nl: "1 e · ·", da: "1 e · ·", no: "1 e · ·",
      pl: "1 e · ·",
      cs: "1 e · ·", tr: "1 e · ·", uk: "1 є · ·", ur: "1 e · ·", ar: "1 إ · ·", sv: "1 e · ·", el: "1 ε · ·", fi: "1 e · ·", pt: "1 i · ·", ja: "タカッ", ko: "1 e · ·", hu: "1 e · ·"
    },
    takadimi: "Ta-ka ·",
    kodaly: "Ri-tim"
  },
  {
    id: "four16",
    onsets: [0, 0.25, 0.5, 0.75],
    durations: [0.25, 0.25, 0.25, 0.25],
    ratio: "4 × ¼",
    getName: () => tr("4 Sechzehntelnoten", "4 Sixteenth Notes"),
    getDesc: () => tr(
      "Vier gleichmäßig schnelle Schritte – das feine 16tel-Raster für Funk & Pop.",
      "Four crisp, even subdivisions – the core engine of funk, pop, and hi-hats."
    ),
    words: { de: "Scho-ko-la-de", en: "Al-li-ga-tor" },
    count: {
      de: "1 e + a", en: "1 e & a", fr: "1 e et a", es: "1 e y a", it: "1 i e a", nl: "1 e en a", da: "1 e og a", no: "1 e og a",
      pl: "1 e i a",
      cs: "1 e & a", tr: "1 e ve a", uk: "1 є і а", ur: "1 e + a", ar: "1 إ و أ", sv: "1 e och a", el: "1 ε και α", fi: "1 e + a", pt: "1 i e a", ja: "タカタカ", ko: "1 e & a", hu: "1 e és a"
    },
    takadimi: "Ta-ka-di-mi",
    kodaly: "Tiri-tiri"
  }
];

const _rwState = {
  mountEl: null,
  lang: null,
  labelMode: "words",
  activeIndex: 0,
  queuedIndex: null,
  running: false,
  autoTour: false,
  pulseEnabled: true,
  bpm: RHYTHM_WHEEL_DEFAULT_BPM,
  runToken: 0,
  intervalId: null,
  nextBeatTime: 0,
  beatCounter: 0,
  visualTimers: []
};

function getRhythmWheelCurrentLang() {
  if (typeof getAppLanguage === "function") return getAppLanguage();
  return state?.settings?.lang || "de";
}

function getRhythmWheelDefaultLabelMode(lang) {
  if (lang === "ja" || lang === "ko") return "count";
  if (lang === "hu") return "kodaly"; // Rhythmussilben aus dem ungarischen Musikunterricht
  return (lang === "de" || lang === "en") ? "words" : "takadimi";
}

function getRhythmWheelAvailableModes(lang) {
  if (lang === "de" || lang === "en") {
    return [
      { id: "words", label: tr("Merkwörter", "Word Cues") },
      { id: "count", label: tr("Zählzeiten", "Counting") },
      { id: "takadimi", label: "Takadimi" },
      { id: "kodaly", label: "Kodály" }
    ];
  }
  if (lang === "hu") {
    return [
      { id: "kodaly", label: "Kodály" },
      { id: "count", label: tr("Zählzeiten", "Counting") },
      { id: "takadimi", label: "Takadimi" }
    ];
  }
  return [
    { id: "takadimi", label: "Takadimi" },
    { id: "count", label: tr("Zählzeiten", "Counting") },
    { id: "kodaly", label: "Kodály" }
  ];
}

function getRhythmWheelFigureLabel(fig, mode, lang) {
  if (mode === "words") {
    if (fig.words && fig.words[lang]) return fig.words[lang];
    return fig.takadimi;
  }
  if (mode === "count") {
    return (fig.count && fig.count[lang]) || fig.count.de;
  }
  if (mode === "kodaly") return lang === "hu" ? fig.kodaly.replace(/(t)a/gi, "$1á") : fig.kodaly;
  return fig.takadimi;
}

function buildRhythmWheelNotationSvg(figId) {
  const headY = 27;
  const topY = 8.5;
  const beamH = 3.1;
  const beamGap = 2.1;
  const stemDx = 4.1;

  // Äußeres <g transform="translate(cx, headY)"> positioniert;
  // inneres <g class="rw-note-pop"> skaliert beim Aufleuchten ohne SVG-Transform-Konflikt.
  const noteHead = (cx, idx) => (
    `<g transform="translate(${cx}, ${headY})">` +
      `<circle class="rw-note-ring" data-rw-fig="${figId}" data-rw-ring="${idx}" cx="0" cy="0" r="9.5" fill="var(--peach)" />` +
      `<g class="rw-note-pop" data-rw-fig="${figId}" data-rw-note="${idx}">` +
        `<ellipse class="rw-note-ellipse" cx="0" cy="0" rx="4.7" ry="3.4" transform="rotate(-20)" fill="var(--raccoon-dark)" />` +
      `</g>` +
    `</g>`
  );
  const stem = (cx, yTop = topY) =>
    `<line x1="${(cx + stemDx).toFixed(1)}" y1="${headY - 1}" x2="${(cx + stemDx).toFixed(1)}" y2="${yTop}" stroke="var(--raccoon-dark)" stroke-width="1.65" stroke-linecap="round" />`;
  const beam = (x1, x2, y) =>
    `<rect x="${x1.toFixed(1)}" y="${y.toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${beamH}" rx="0.8" fill="var(--raccoon-dark)" />`;
  const dot = (cx) =>
    `<circle cx="${(cx + 8.3).toFixed(1)}" cy="${headY - 0.5}" r="1.95" fill="var(--raccoon-dark)" />`;

  if (figId === "quarter") {
    const cx = 32;
    return stem(cx, 6.5) + noteHead(cx, 0);
  }
  if (figId === "eighths") {
    const xs = [20, 46];
    return stem(xs[0]) + stem(xs[1]) +
      beam(xs[0] + stemDx - 0.8, xs[1] + stemDx + 0.8, topY) +
      noteHead(xs[0], 0) + noteHead(xs[1], 1);
  }
  if (figId === "triplet") {
    const xs = [13, 33, 53];
    const yT = 11.5;
    const s1 = xs[0] + stemDx;
    const s3 = xs[2] + stemDx;
    return (
      `<text x="${((s1 + s3) / 2).toFixed(1)}" y="8.8" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10.2" font-weight="700" font-style="italic" fill="var(--raccoon-dark)">3</text>` +
      stem(xs[0], yT) + stem(xs[1], yT) + stem(xs[2], yT) +
      beam(s1 - 0.8, s3 + 0.8, yT) +
      noteHead(xs[0], 0) + noteHead(xs[1], 1) + noteHead(xs[2], 2)
    );
  }
  if (figId === "eighth_two16") {
    const xs = [12, 36, 54];
    const s1 = xs[0] + stemDx;
    const s2 = xs[1] + stemDx;
    const s3 = xs[2] + stemDx;
    return stem(xs[0]) + stem(xs[1]) + stem(xs[2]) +
      beam(s1 - 0.8, s3 + 0.8, topY) +
      beam(s2 - 0.6, s3 + 0.8, topY + beamH + beamGap) +
      noteHead(xs[0], 0) + noteHead(xs[1], 1) + noteHead(xs[2], 2);
  }
  if (figId === "two16_eighth") {
    const xs = [12, 30, 54];
    const s1 = xs[0] + stemDx;
    const s2 = xs[1] + stemDx;
    const s3 = xs[2] + stemDx;
    return stem(xs[0]) + stem(xs[1]) + stem(xs[2]) +
      beam(s1 - 0.8, s3 + 0.8, topY) +
      beam(s1 - 0.8, s2 + 0.6, topY + beamH + beamGap) +
      noteHead(xs[0], 0) + noteHead(xs[1], 1) + noteHead(xs[2], 2);
  }
  if (figId === "syncopation") {
    const xs = [11, 28, 54];
    const s1 = xs[0] + stemDx;
    const s3 = xs[2] + stemDx;
    return stem(xs[0]) + stem(xs[1]) + stem(xs[2]) +
      beam(s1 - 0.8, s3 + 0.8, topY) +
      beam(s1 - 0.8, s1 + 8.5, topY + beamH + beamGap) +
      beam(s3 - 8.5, s3 + 0.8, topY + beamH + beamGap) +
      noteHead(xs[0], 0) + noteHead(xs[1], 1) + noteHead(xs[2], 2);
  }
  if (figId === "dotted_eighth_16") {
    const xs = [16, 48];
    const s1 = xs[0] + stemDx;
    const s2 = xs[1] + stemDx;
    return stem(xs[0]) + stem(xs[1]) +
      beam(s1 - 0.8, s2 + 0.8, topY) +
      beam(s2 - 10, s2 + 0.8, topY + beamH + beamGap) +
      noteHead(xs[0], 0) + dot(xs[0]) + noteHead(xs[1], 1);
  }
  if (figId === "16_dotted_eighth") {
    const xs = [14, 44];
    const s1 = xs[0] + stemDx;
    const s2 = xs[1] + stemDx;
    return stem(xs[0]) + stem(xs[1]) +
      beam(s1 - 0.8, s2 + 0.8, topY) +
      beam(s1 - 0.8, s1 + 10, topY + beamH + beamGap) +
      noteHead(xs[0], 0) + noteHead(xs[1], 1) + dot(xs[1]);
  }
  if (figId === "four16") {
    const xs = [9, 25, 41, 57];
    const s1 = xs[0] + stemDx;
    const s4 = xs[3] + stemDx;
    return stem(xs[0]) + stem(xs[1]) + stem(xs[2]) + stem(xs[3]) +
      beam(s1 - 0.8, s4 + 0.8, topY) +
      beam(s1 - 0.8, s4 + 0.8, topY + beamH + beamGap) +
      noteHead(xs[0], 0) + noteHead(xs[1], 1) + noteHead(xs[2], 2) + noteHead(xs[3], 3);
  }
  return "";
}

function getRhythmWheelNodeCoords(index) {
  const cx = 280;
  const cy = 280;
  const radius = 202;
  const angle = (-Math.PI / 2) + (index * (2 * Math.PI) / RHYTHM_WHEEL_FIGURES.length);
  return {
    cx,
    cy,
    radius,
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
    angle
  };
}

function clearRhythmWheelVisualTimers() {
  for (const id of _rwState.visualTimers) {
    clearTimeout(id);
  }
  _rwState.visualTimers = [];
}

function clearRhythmWheelHighlights() {
  const root = _rwState.mountEl;
  if (!root || !root.isConnected) return;
  root.querySelectorAll(".rw-note-pop.is-lit, .rw-note-ring.is-lit").forEach(el => {
    el.classList.remove("is-lit");
  });
  root.querySelectorAll("[data-rw-hub-beat]").forEach(dot => {
    dot.setAttribute("fill", "var(--dot-idle-bg)");
  });
}

function renderRhythmWheelSvg() {
  const root = _rwState.mountEl;
  if (!root || !root.isConnected) return;
  const spokesLayer = root.querySelector("[data-rw-spokes]");
  const centerLayer = root.querySelector("[data-rw-center]");
  const nodesLayer = root.querySelector("[data-rw-nodes]");
  if (!spokesLayer || !centerLayer || !nodesLayer) return;

  const lang = getRhythmWheelCurrentLang();
  const cx = 280;
  const cy = 280;
  const radius = 202;

  let spokesHtml = `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="var(--border-soft)" stroke-width="1.4" stroke-dasharray="4 6" />`;
  RHYTHM_WHEEL_FIGURES.forEach((fig, idx) => {
    const { angle } = getRhythmWheelNodeCoords(idx);
    const startR = 54;
    const endR = radius - 48;
    const x1 = cx + Math.cos(angle) * startR;
    const y1 = cy + Math.sin(angle) * startR;
    const x2 = cx + Math.cos(angle) * endR;
    const y2 = cy + Math.sin(angle) * endR;
    const isActive = idx === _rwState.activeIndex;
    const isQueued = idx === _rwState.queuedIndex;
    spokesHtml += (
      `<line class="rw-spoke" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" ` +
      `stroke="${isActive ? "var(--sage-strong)" : isQueued ? "var(--lilac-strong)" : "var(--border-strong)"}" ` +
      `stroke-width="${isActive ? "3" : "1.6"}" ` +
      `${isQueued ? 'stroke-dasharray="5 4" ' : ""}` +
      `stroke-linecap="round" opacity="${isActive ? "1" : isQueued ? "0.85" : "0.55"}" />`
    );
  });
  spokesLayer.innerHTML = spokesHtml;

  const beatDotsHtml = [0, 1, 2, 3].map(b => {
    const dx = (b - 1.5) * 11;
    return `<circle data-rw-hub-beat="${b}" cx="${(cx + dx).toFixed(1)}" cy="${cy + 34}" r="2.7" fill="var(--dot-idle-bg)" />`;
  }).join("");

  const hubWord = _rwState.running
    ? tr("Puls", "Pulse")
    : tr("Start", "Start");
  const hubAria = _rwState.running
    ? tr("Rhythmus-Rad stoppen", "Stop Rhythm Wheel")
    : tr("Rhythmus-Rad starten", "Start Rhythm Wheel");

  centerLayer.innerHTML = (
    `<g class="rw-hub-hit" data-rw-hub role="button" tabindex="0" aria-label="${escapeHtml(nameWithVisibleText(hubWord, hubAria))}">` +
      `<circle class="rw-hub-wave" data-rw-hub-wave cx="${cx}" cy="${cy}" r="47" fill="none" stroke="var(--sage-strong)" stroke-width="2.5" />` +
      `<g class="rw-hub-inner" data-rw-hub-inner>` +
        `<circle cx="${cx}" cy="${cy}" r="49" fill="var(--surface-white)" stroke="${_rwState.running ? "var(--sage-strong)" : "var(--border-strong)"}" stroke-width="${_rwState.running ? "2.6" : "1.8"}" />` +
        `<circle cx="${cx}" cy="${cy}" r="42" fill="${_rwState.running ? "var(--sage-soft)" : "var(--surface-warm)"}" />` +
        `<g transform="translate(${cx - 34}, ${cy - 27}) scale(1.04)">` +
          `<line x1="36.2" y1="27" x2="36.2" y2="5" stroke="var(--raccoon-dark)" stroke-width="2.1" stroke-linecap="round" />` +
          `<ellipse cx="31.5" cy="27.5" rx="5.5" ry="4" transform="rotate(-20 31.5 27.5)" fill="${_rwState.running ? "var(--sage-strong)" : "var(--raccoon-dark)"}" />` +
        `</g>` +
        `<text x="${cx}" y="${cy + 22}" text-anchor="middle" font-family="'Lauscher Sans', system-ui, sans-serif" font-size="9.5" font-weight="700" letter-spacing="0.05em" fill="${_rwState.running ? "var(--sage-strong)" : "var(--raccoon-muted)"}">${escapeHtml(hubWord.toUpperCase())}</text>` +
        beatDotsHtml +
      `</g>` +
    `</g>`
  );

  const cardW = 104;
  const cardH = 74;
  let nodesHtml = "";
  RHYTHM_WHEEL_FIGURES.forEach((fig, idx) => {
    const { x, y } = getRhythmWheelNodeCoords(idx);
    const isActive = idx === _rwState.activeIndex;
    const isQueued = idx === _rwState.queuedIndex;
    const label = getRhythmWheelFigureLabel(fig, _rwState.labelMode, lang);
    const figName = fig.getName();
    const fill = isActive ? "var(--sage-soft)" : isQueued ? "var(--lilac-soft)" : "var(--surface-white)";
    const stroke = isActive ? "var(--sage-strong)" : isQueued ? "var(--lilac-strong)" : "var(--border-soft)";
    const textFill = isActive ? "var(--sage-strong)" : isQueued ? "var(--lilac-strong)" : "var(--raccoon-dark)";
    const fontSize = label.length >= 11 ? "11.2" : "12.1";

    nodesHtml += (
      `<g class="rw-node-hit" data-rw-node="${idx}" transform="translate(${(x - cardW / 2).toFixed(1)}, ${(y - cardH / 2).toFixed(1)})" role="button" tabindex="0" aria-pressed="${isActive ? "true" : "false"}" aria-label="${escapeHtml(figName)}: ${escapeHtml(label)}">` +
        `<g class="rw-node-inner">` +
          `<rect class="rw-node-bg" x="0" y="0" width="${cardW}" height="${cardH}" rx="15" fill="${fill}" stroke="${stroke}" stroke-width="${isActive ? "2.4" : isQueued ? "2" : "1.4"}" ${isQueued ? 'stroke-dasharray="5 3"' : ""} />` +
          `<text x="${cardW / 2}" y="20" text-anchor="middle" font-family="'Lauscher Sans', system-ui, sans-serif" font-size="${fontSize}" font-weight="700" fill="${textFill}">${escapeHtml(label)}</text>` +
          `<g transform="translate(${(cardW - 68) / 2}, 27)">${buildRhythmWheelNotationSvg(fig.id)}</g>` +
          (_rwState.autoTour
            ? `<circle cx="11" cy="11" r="7" fill="${isActive ? "var(--sage-strong)" : "var(--surface-warm)"}" stroke="${isActive ? "var(--sage-strong)" : "var(--border-soft)"}" stroke-width="1" />` +
              `<text x="11" y="14.2" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.8" font-weight="700" fill="${isActive ? "var(--surface-white)" : "var(--raccoon-muted)"}">${idx + 1}</text>`
            : "") +
        `</g>` +
      `</g>`
    );
  });
  nodesLayer.innerHTML = nodesHtml;

  const hubEl = centerLayer.querySelector("[data-rw-hub]");
  if (hubEl) {
    const onHubActivate = () => toggleRhythmWheel();
    hubEl.addEventListener("click", onHubActivate);
    hubEl.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!e.repeat) onHubActivate();
      }
    });
  }

  nodesLayer.querySelectorAll("[data-rw-node]").forEach(el => {
    const idx = Number(el.dataset.rwNode);
    const onNodeActivate = () => selectRhythmWheelFigure(idx);
    el.addEventListener("click", onNodeActivate);
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onNodeActivate();
      }
    });
  });
}

function renderRhythmWheelInfoStrip() {
  const root = _rwState.mountEl;
  if (!root || !root.isConnected) return;
  const fig = RHYTHM_WHEEL_FIGURES[_rwState.activeIndex] || RHYTHM_WHEEL_FIGURES[0];
  const titleEl = root.querySelector("[data-rw-info-title]");
  const descEl = root.querySelector("[data-rw-info-desc]");
  const ratioEl = root.querySelector("[data-rw-info-ratio]");
  if (titleEl) titleEl.textContent = fig.getName();
  if (descEl) descEl.textContent = fig.getDesc();
  if (ratioEl) ratioEl.textContent = typeof fig.getRatio === "function" ? fig.getRatio() : fig.ratio;
}

function updateRhythmWheelControlsUI() {
  const root = _rwState.mountEl;
  if (!root || !root.isConnected) return;
  const playBtn = root.querySelector("[data-rw-play]");
  if (playBtn) {
    playBtn.textContent = _rwState.running
      ? `■ ${tr("Stopp", "Stop")}`
      : `▶ ${tr("Abspielen", "Play")}`;
    playBtn.classList.toggle("is-running", _rwState.running);
    playBtn.setAttribute("aria-pressed", _rwState.running ? "true" : "false");
  }
  const tourBtn = root.querySelector("[data-rw-tour]");
  if (tourBtn) {
    tourBtn.classList.toggle("is-on", _rwState.autoTour);
    tourBtn.setAttribute("aria-pressed", _rwState.autoTour ? "true" : "false");
  }
  const pulseBtn = root.querySelector("[data-rw-pulse]");
  if (pulseBtn) {
    pulseBtn.classList.toggle("is-on", _rwState.pulseEnabled);
    pulseBtn.setAttribute("aria-pressed", _rwState.pulseEnabled ? "true" : "false");
  }
  const bpmValEl = root.querySelector("[data-rw-bpm-val]");
  if (bpmValEl) bpmValEl.textContent = `${_rwState.bpm} BPM`;
  root.querySelectorAll("[data-rw-mode]").forEach(btn => {
    const active = btn.dataset.rwMode === _rwState.labelMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function scheduleRhythmWheelVisual(whenSec, nowAudioSec, runToken, fn) {
  const delayMs = Math.max(0, Math.round((whenSec - nowAudioSec) * 1000));
  if (delayMs <= 6) {
    if (_rwState.running && _rwState.runToken === runToken) fn();
    return;
  }
  const id = setTimeout(() => {
    _rwState.visualTimers = _rwState.visualTimers.filter(t => t !== id);
    if (_rwState.running && _rwState.runToken === runToken) fn();
  }, delayMs);
  _rwState.visualTimers.push(id);
}

function flashRhythmWheelCenterHub(beatIdx) {
  const root = _rwState.mountEl;
  if (!root || !root.isConnected) return;
  const inner = root.querySelector("[data-rw-hub-inner]");
  const wave = root.querySelector("[data-rw-hub-wave]");
  if (inner) {
    inner.classList.add("is-pulsing");
    const t = setTimeout(() => {
      _rwState.visualTimers = _rwState.visualTimers.filter(x => x !== t);
      inner.classList.remove("is-pulsing");
    }, 110);
    _rwState.visualTimers.push(t);
  }
  if (wave) {
    wave.classList.remove("animate");
    void wave.offsetWidth;
    wave.classList.add("animate");
  }
  root.querySelectorAll("[data-rw-hub-beat]").forEach(dot => {
    const idx = Number(dot.dataset.rwHubBeat);
    dot.setAttribute("fill", idx === beatIdx ? "var(--sage-strong)" : "var(--dot-idle-bg)");
  });
}

function flashRhythmWheelNote(figId, noteIdx, durationMs) {
  const root = _rwState.mountEl;
  if (!root || !root.isConnected) return;
  const pop = root.querySelector(`.rw-note-pop[data-rw-fig="${figId}"][data-rw-note="${noteIdx}"]`);
  const ring = root.querySelector(`.rw-note-ring[data-rw-fig="${figId}"][data-rw-ring="${noteIdx}"]`);
  const hold = Math.min(Math.max(Math.round(durationMs * 0.72), 70), 260);
  if (pop) {
    pop.classList.add("is-lit");
    const t = setTimeout(() => {
      _rwState.visualTimers = _rwState.visualTimers.filter(x => x !== t);
      pop.classList.remove("is-lit");
    }, hold);
    _rwState.visualTimers.push(t);
  }
  if (ring) {
    ring.classList.add("is-lit");
    const t2 = setTimeout(() => {
      _rwState.visualTimers = _rwState.visualTimers.filter(x => x !== t2);
      ring.classList.remove("is-lit");
    }, hold);
    _rwState.visualTimers.push(t2);
  }
}

function scheduleRhythmWheelBeat(beatTime, nowAudio, runToken) {
  const beatInBar = _rwState.beatCounter % 4;
  let switched = false;

  if (_rwState.queuedIndex !== null) {
    _rwState.activeIndex = _rwState.queuedIndex;
    _rwState.queuedIndex = null;
    switched = true;
  } else if (_rwState.autoTour && _rwState.beatCounter > 0 && beatInBar === 0) {
    _rwState.activeIndex = (_rwState.activeIndex + 1) % RHYTHM_WHEEL_FIGURES.length;
    switched = true;
  }

  const fig = RHYTHM_WHEEL_FIGURES[_rwState.activeIndex] || RHYTHM_WHEEL_FIGURES[0];
  const beatSec = 60 / _rwState.bpm;

  if (switched) {
    const targetIdx = _rwState.activeIndex;
    scheduleRhythmWheelVisual(beatTime, nowAudio, runToken, () => {
      _rwState.activeIndex = targetIdx;
      renderRhythmWheelSvg();
      renderRhythmWheelInfoStrip();
    });
  }

  // 1) Grundpuls (Mitte): warmer, tiefer Kick-Puls
  if (_rwState.pulseEnabled && audioEngine?.isInitialized) {
    audioEngine.triggerPercussion("kick", beatTime, beatInBar === 0 ? 0.86 : 0.68, null, "rhythm-wheel");
  }
  scheduleRhythmWheelVisual(beatTime, nowAudio, runToken, () => flashRhythmWheelCenterHub(beatInBar));

  // 2) Unterteilungs-Stimme (außen): heller Holzblock / Clave
  fig.onsets.forEach((frac, nIdx) => {
    const noteTime = beatTime + frac * beatSec;
    const durMs = fig.durations[nIdx] * beatSec * 1000;
    if (audioEngine?.isInitialized) {
      const kind = nIdx === 0 ? "wood_accent" : "clave";
      const vel = nIdx === 0 ? 0.92 : 0.76;
      audioEngine.triggerPercussion(kind, noteTime, vel, null, "rhythm-wheel");
    }
    scheduleRhythmWheelVisual(noteTime, nowAudio, runToken, () => flashRhythmWheelNote(fig.id, nIdx, durMs));
  });

  _rwState.beatCounter += 1;
}

function scheduleRhythmWheelLoop() {
  if (!_rwState.running) return;
  if (!_rwState.mountEl || !_rwState.mountEl.isConnected) {
    stopRhythmWheel();
    return;
  }
  const runToken = _rwState.runToken;
  const nowAudio = (typeof audioEngine !== "undefined" && typeof audioEngine.getAudioTime === "function")
    ? audioEngine.getAudioTime()
    : 0;
  const lookaheadSec = 0.11;

  if (_rwState.nextBeatTime < nowAudio - 0.5) {
    _rwState.nextBeatTime = nowAudio + 0.03;
  }

  let guard = 0;
  while (_rwState.running && _rwState.nextBeatTime < nowAudio + lookaheadSec && guard < 8) {
    guard += 1;
    scheduleRhythmWheelBeat(_rwState.nextBeatTime, nowAudio, runToken);
    _rwState.nextBeatTime += 60 / _rwState.bpm;
  }
}

async function startRhythmWheel() {
  if (typeof unlockWebAudioSync === "function") unlockWebAudioSync();
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof stopMetronome === "function" && state?.metronome?.running) stopMetronome();
  if (typeof stopPlayback === "function") stopPlayback({ keepRhythmWheel: true });

  _rwState.runToken += 1;
  const token = _rwState.runToken;
  _rwState.running = true;
  keepScreenAwake("rhythm-wheel", true);
  updateRhythmWheelControlsUI();
  renderRhythmWheelSvg();

  if (!audioEngine?.isInitialized && typeof ensureAudioReady === "function") {
    await ensureAudioReady();
    if (!_rwState.running || _rwState.runToken !== token) return;
  }

  if (_rwState.intervalId) {
    clearInterval(_rwState.intervalId);
    _rwState.intervalId = null;
  }
  clearRhythmWheelVisualTimers();

  const nowAudio = (typeof audioEngine !== "undefined" && typeof audioEngine.getAudioTime === "function")
    ? audioEngine.getAudioTime()
    : 0;
  _rwState.nextBeatTime = nowAudio + 0.04;
  _rwState.beatCounter = 0;

  scheduleRhythmWheelLoop();
  _rwState.intervalId = setInterval(() => {
    scheduleRhythmWheelLoop();
  }, 25);
}

function stopRhythmWheel() {
  const wasRunning = _rwState.running || _rwState.intervalId !== null || _rwState.visualTimers.length > 0;
  _rwState.runToken += 1;
  _rwState.running = false;
  keepScreenAwake("rhythm-wheel", false);
  _rwState.queuedIndex = null;
  if (_rwState.intervalId) {
    clearInterval(_rwState.intervalId);
    _rwState.intervalId = null;
  }
  clearRhythmWheelVisualTimers();
  audioEngine?.cancelPendingPercussion?.("rhythm-wheel");
  if (wasRunning && _rwState.mountEl && _rwState.mountEl.isConnected) {
    clearRhythmWheelHighlights();
    updateRhythmWheelControlsUI();
    renderRhythmWheelSvg();
  }
}

function toggleRhythmWheel() {
  if (_rwState.running) stopRhythmWheel();
  else startRhythmWheel();
}

function selectRhythmWheelFigure(idx) {
  if (idx < 0 || idx >= RHYTHM_WHEEL_FIGURES.length) return;
  if (!_rwState.running) {
    _rwState.activeIndex = idx;
    _rwState.queuedIndex = null;
    renderRhythmWheelInfoStrip();
    startRhythmWheel();
    return;
  }
  if (idx === _rwState.activeIndex) {
    _rwState.queuedIndex = null;
    renderRhythmWheelSvg();
    return;
  }
  _rwState.queuedIndex = idx;
  renderRhythmWheelSvg();
}

function setRhythmWheelBpm(nextBpm) {
  const clamped = Math.max(RHYTHM_WHEEL_MIN_BPM, Math.min(RHYTHM_WHEEL_MAX_BPM, Math.round(Number(nextBpm) || RHYTHM_WHEEL_DEFAULT_BPM)));
  _rwState.bpm = clamped;
  const bpmValEl = _rwState.mountEl?.querySelector("[data-rw-bpm-val]");
  if (bpmValEl) bpmValEl.textContent = `${clamped} BPM`;
  if (_rwState.running && typeof audioEngine?.getAudioTime === "function") {
    const now = audioEngine.getAudioTime();
    const maxNext = now + (60 / clamped) + 0.06;
    if (_rwState.nextBeatTime > maxNext) {
      _rwState.nextBeatTime = maxNext;
    }
  }
}

function mountRhythmWheel(rootContainer) {
  const mountEl = rootContainer ? rootContainer.querySelector("[data-rhythm-wheel-mount]") : null;
  if (!mountEl) return;

  stopRhythmWheel();
  _rwState.mountEl = mountEl;

  const lang = getRhythmWheelCurrentLang();
  const modes = getRhythmWheelAvailableModes(lang);
  if (_rwState.lang !== lang || !modes.some(m => m.id === _rwState.labelMode)) {
    _rwState.lang = lang;
    _rwState.labelMode = getRhythmWheelDefaultLabelMode(lang);
  }

  const modeButtonsHtml = modes.map(m => (
    `<button type="button" class="rw-seg-btn${m.id === _rwState.labelMode ? " is-active" : ""}" data-rw-mode="${m.id}" aria-pressed="${m.id === _rwState.labelMode ? "true" : "false"}">${escapeHtml(m.label)}</button>`
  )).join("");

  mountEl.innerHTML = `
    <div class="rw-seg-row">
      <span class="rw-seg-label">${escapeHtml(tr("Beschriftung", "Labels"))}</span>
      <div class="rw-seg-bar" role="group" aria-label="${escapeHtml(tr("Rhythmus-Beschriftung wählen", "Choose rhythm labels"))}">
        ${modeButtonsHtml}
      </div>
    </div>

    <div class="rw-stage-wrap" dir="ltr">
      <svg class="rw-wheel-svg" viewBox="0 0 560 560" role="group" aria-label="${escapeHtml(tr("Interaktives Rhythmus-Rad mit 9 Unterteilungen", "Interactive Rhythm Wheel with 9 subdivisions"))}">
        <g data-rw-spokes></g>
        <g data-rw-center></g>
        <g data-rw-nodes></g>
      </svg>
    </div>

    <div class="rw-info-strip">
      <div class="rw-info-copy">
        <div class="rw-info-title" data-rw-info-title></div>
        <div class="rw-info-desc" data-rw-info-desc></div>
      </div>
      <span class="rw-info-ratio" data-rw-info-ratio></span>
    </div>

    <div class="rw-controls">
      <div class="rw-controls-left">
        <button type="button" class="btn-tool rw-play-btn" data-rw-play aria-pressed="false">▶ ${escapeHtml(tr("Abspielen", "Play"))}</button>
        <button type="button" class="rw-toggle-pill${_rwState.autoTour ? " is-on" : ""}" data-rw-tour aria-pressed="${_rwState.autoTour ? "true" : "false"}">
          <span class="rw-toggle-dot" aria-hidden="true"></span>
          <span>${escapeHtml(tr("Auto-Tour", "Auto-Tour"))}</span>
        </button>
        <button type="button" class="rw-toggle-pill${_rwState.pulseEnabled ? " is-on" : ""}" data-rw-pulse aria-pressed="${_rwState.pulseEnabled ? "true" : "false"}">
          <span class="rw-toggle-dot" aria-hidden="true"></span>
          <span>${escapeHtml(tr("Grundpuls", "Pulse"))}</span>
        </button>
      </div>
      <label class="rw-tempo">
        <span>${escapeHtml(tr("Tempo", "Tempo"))}</span>
        <input type="range" class="rw-tempo-slider" data-rw-bpm min="${RHYTHM_WHEEL_MIN_BPM}" max="${RHYTHM_WHEEL_MAX_BPM}" step="1" value="${_rwState.bpm}" aria-label="${escapeHtml(tr("Tempo in BPM", "Tempo in BPM"))}" />
        <span class="rw-tempo-val" data-rw-bpm-val>${_rwState.bpm} BPM</span>
      </label>
    </div>
  `;

  if (typeof initGlassRanges === "function") initGlassRanges(mountEl);
  mountEl.querySelectorAll("[data-rw-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      _rwState.labelMode = btn.dataset.rwMode;
      updateRhythmWheelControlsUI();
      renderRhythmWheelSvg();
    });
  });

  mountEl.querySelector("[data-rw-play]")?.addEventListener("click", toggleRhythmWheel);
  mountEl.querySelector("[data-rw-tour]")?.addEventListener("click", () => {
    _rwState.autoTour = !_rwState.autoTour;
    updateRhythmWheelControlsUI();
    renderRhythmWheelSvg();
  });
  mountEl.querySelector("[data-rw-pulse]")?.addEventListener("click", () => {
    _rwState.pulseEnabled = !_rwState.pulseEnabled;
    updateRhythmWheelControlsUI();
  });
  mountEl.querySelector("[data-rw-bpm]")?.addEventListener("input", e => {
    setRhythmWheelBpm(e.target.value);
  });

  renderRhythmWheelSvg();
  renderRhythmWheelInfoStrip();
  updateRhythmWheelControlsUI();
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("rhythm-wheel", {
    order: 120,
    stop: () => stopRhythmWheel(),
    isActive: () => Boolean(_rwState.running)
  });
}
