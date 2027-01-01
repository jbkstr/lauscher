// Lauscher – Grafiken im Wissen „Physik & Klang“: Druckwelle, Klangfarbe, Frequenzbereiche, schwingende Saite,
// Schwebung, Quintenkette und Terz. Bausteine: js/knowledge-figures-sound.js. Texte: knowledge/copy/physics.js.
"use strict";

const PHYSICS_SOUND_SPEED = 343;
const PHYSICS_C4_HZ = 261.63;

// Anteile der Teiltöne 1 bis 10 in Prozent. Instrumente typisch, Dreieck und Sägezahn nach ihrer Formel (1/n² und 1/n).
const PHYSICS_SPECTRUM_PROFILES = Object.freeze({
  sine: [100, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  triangle: [100, 0, 11.1, 0, 4, 0, 2, 0, 1.2, 0],
  sawtooth: [100, 50, 33.3, 25, 20, 16.7, 14.3, 12.5, 11.1, 10],
  piano: [100, 58, 38, 28, 22, 14, 9, 6, 4, 2],
  guitar: [86, 82, 68, 45, 36, 32, 24, 18, 12, 8],
  strings: [92, 72, 64, 54, 46, 40, 34, 28, 22, 18]
});

// Je Bereich die geometrische Mitte als Hörbeispiel
const PHYSICS_BANDS = Object.freeze([
  { id: "bass", low: 20, high: 250 },
  { id: "mids", low: 250, high: 2000 },
  { id: "presence", low: 2000, high: 6000 },
  { id: "air", low: 6000, high: 20000 }
]);

const PHYSICS_COMMA_RATIO = Math.pow(1.5, 12) / Math.pow(2, 7);
const PHYSICS_FIFTH_CENTS = 1200 * Math.log2(1.5) - 700;

function getLocalizedPhysicsReferenceCopy() {
  return pickLocalizedKnowledgeData("physicsReferenceCopy");
}

// ---------- 1. Druckwelle: Luft und Kurve ----------

/** Luftteilchen auf 3,1 m Länge (zwei Wellen bei 220 Hz): verdichtet, wo die Kurve darunter oben ist. */
function buildPhysicsAirSVG(hz, loudness) {
  const waves = hz / 110;
  const k = KFIG_TWO_PI * waves / KFIG_WIDTH;
  let dots = "";
  for (let row = 0; row < 6; row++) {
    // Auch Teilchen von außerhalb mitrechnen, die in das Bild hineinschwingen
    for (let col = -8; col < 74; col++) {
      const rest = (col + 0.5 + (row % 2 ? 0.5 : 0)) * 5;
      const x = rest + loudness * Math.cos(k * rest) / k;
      if (x >= 2 && x <= KFIG_WIDTH - 2) dots += `<circle class="kf-dot" cx="${kfNum(x)}" cy="${8 + row * 9}" r="1.7"/>`;
    }
  }
  const mid = 118;
  const path = buildFigureCurvePath(t => Math.sin(KFIG_TWO_PI * waves * t), { y: v => mid - v * loudness * 36, steps: 320 });
  const peak = KFIG_WIDTH / waves / 4;
  const next = peak + KFIG_WIDTH / waves;
  return wrapFigureSVG(184, dots + kfLine(0, mid, KFIG_WIDTH, mid, "kf-guide") + `<path class="kf-trace is-root" d="${path}"/>` +
    `<path class="kf-line" d="M${kfNum(peak)} 160v6H${kfNum(next)}v-6"/>` +
    kfText((peak + next) / 2, 181, formatPhysicsLength(PHYSICS_SOUND_SPEED / hz)));
}

function formatPhysicsLength(meters) {
  return meters < 1 ? `${formatFigureNumber(meters * 100)} cm` : `${formatFigureNumber(meters, 2)} m`;
}

registerKnowledgeFigure("phys-wave", {
  initial: () => ({ hz: 220, loudness: "loud" }),
  controls: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{
      key: "hz",
      label: copy.waveToneLabel,
      options: [220, 440, 880].map(hz => ({ value: hz, label: `${hz} Hz`, ltr: true }))
    }, {
      key: "loudness",
      label: copy.waveLoudnessLabel,
      options: [{ value: "soft", label: copy.waveSoft }, { value: "loud", label: copy.waveLoud }]
    }];
  },
  stage: ({ hz, loudness }) => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return {
      html: buildPhysicsAirSVG(Number(hz), loudness === "loud" ? 0.85 : 0.3),
      label: copy.waveAria.replace("{hz}", hz).replace("{length}", formatPhysicsLength(PHYSICS_SOUND_SPEED / hz))
    };
  },
  caption: ({ hz, loudness }) => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return `${copy.waveCaptions[hz]}<br>${loudness === "loud" ? copy.waveLoudCaption : copy.waveSoftCaption}`;
  },
  actions: () => [{ id: "octaves", label: "▶ \u2066220 → 440 → 880 Hz\u2069" }],
  play: ({ hz, loudness }, id, mark, show) => {
    const level = loudness === "loud" ? 0.3 : 0.1;
    if (!id) return playKnowledgeFreqs([Number(hz)], 1.4, "sine", level);
    const tones = [220, 440, 880];
    playKnowledgeFreqSteps(tones.map(tone => ({ freqs: [tone], dur: 0.75 })), 850, "sine",
      step => show(step < 0 ? null : { hz: tones[step] }));
  }
});

// ---------- 2. Klangfarbe: Welle und Spektrum ----------

/** Welle aus den Teiltönen. Dreieck und Sägezahn direkt als Form, sonst liefen sie wegen der 10 Teiltöne über. */
function getPhysicsWaveShape(sound) {
  if (sound === "triangle") return t => 1 - 4 * Math.abs(((t + 0.25) % 1) - 0.5);
  if (sound === "sawtooth") return t => 2 * ((t + 0.5) % 1) - 1;
  const raw = t => PHYSICS_SPECTRUM_PROFILES[sound].reduce((sum, part, i) =>
    sum + part * Math.sin(KFIG_TWO_PI * (i + 1) * t + i * i * 0.9), 0);
  let max = 0;
  for (let i = 0; i < 200; i++) max = Math.max(max, Math.abs(raw(i / 200)));
  return t => raw(t) / max;
}

function buildPhysicsSpectrumSVG(sound) {
  const copy = getLocalizedPhysicsReferenceCopy();
  const shape = getPhysicsWaveShape(sound);
  const path = buildFigureCurvePath(t => shape((t * 3) % 1), { y: v => 52 - v * 30, steps: 480 });
  const colW = KFIG_WIDTH / 10;
  const bars = PHYSICS_SPECTRUM_PROFILES[sound].map((part, i) => {
    const h = Math.max(part * 0.92, 2);
    const x = i * colW + 4;
    return `<rect class="kf-level${part ? i ? " is-overtone" : " is-fundamental" : " is-zero"}" x="${kfNum(x)}" y="${kfNum(212 - h)}" width="${colW - 8}" height="${kfNum(h)}" rx="3"/>` +
      kfText(x + colW / 2 - 4, 227, `${i + 1}×`);
  }).join("");
  return wrapFigureSVG(232, kfText(0, 12, copy.specWaveLabel, "kf-line-text", "start") + kfLine(0, 52, KFIG_WIDTH, 52, "kf-guide") +
    `<path class="kf-trace is-root" d="${path}"/>` + kfText(0, 106, copy.specBarsLabel, "kf-line-text", "start") + bars);
}

registerKnowledgeFigure("phys-spectrum", {
  initial: () => ({ sound: "sine" }),
  controls: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{
      key: "sound",
      label: copy.specLabel,
      options: Object.keys(PHYSICS_SPECTRUM_PROFILES).map(sound => ({ value: sound, label: copy.specNames[sound] }))
    }];
  },
  stage: ({ sound }) => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return { html: buildPhysicsSpectrumSVG(sound), label: copy.specAria.replace("{sound}", copy.specNames[sound]) };
  },
  caption: ({ sound }) => getLocalizedPhysicsReferenceCopy().specCaptions[sound],
  play: ({ sound }) => {
    if (["sine", "triangle", "sawtooth"].includes(sound)) return playKnowledgeFreqs([PHYSICS_C4_HZ], 1.4, sound);
    startKnowledgeFigureSound();
    audioEngine.playInstrumentSample(sound, ["C4"], 1.5);
  }
});

// ---------- 2b. Frequenzbereiche ----------

registerKnowledgeFigure("phys-bands", {
  initial: () => ({ band: "bass" }),
  controls: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{
      key: "band",
      label: copy.bandsLabel,
      options: PHYSICS_BANDS.map(({ id }) => ({ value: id, label: copy.bandNames[id] }))
    }];
  },
  stage: ({ band }) => {
    const copy = getLocalizedPhysicsReferenceCopy();
    const active = PHYSICS_BANDS.find(item => item.id === band);
    const blocks = PHYSICS_BANDS.map(({ id, low, high }) => {
      const x1 = getFigureFreqX(low);
      const x2 = getFigureFreqX(high);
      return `<rect class="kf-zone ${id === band ? "is-active" : "is-idle"}" x="${kfNum(x1 + 1)}" y="42" width="${kfNum(x2 - x1 - 2)}" height="42" rx="6"/>`;
    }).join("");
    const from = getFigureFreqX(27.5);
    const to = getFigureFreqX(4186);
    return {
      html: wrapFigureSVG(112, `<path class="kf-line" d="M${kfNum(from)} 30v-6H${kfNum(to)}v6"/>` +
        kfText((from + to) / 2, 16, copy.bandsPiano) + blocks + buildFigureFreqAxis(42, 92)),
      label: `${copy.bandNames[band]}: ${copy.bandsAria.replace("{low}", active.low).replace("{high}", active.high)}`
    };
  },
  caption: ({ band }) => getLocalizedPhysicsReferenceCopy().bandCaptions[band],
  play: ({ band }) => {
    const { low, high } = PHYSICS_BANDS.find(item => item.id === band);
    startKnowledgeFigureSound();
    audioEngine.playProductionNoiseEQ({ mode: "ab-switch", freqHz: Math.sqrt(low * high), q: 0.9, gainDb: 10, flatDurationSec: 1.0, boostDurationSec: 1.9 });
  }
});

// ---------- 4. Schwingende Saite ----------

function getPhysicsOvertones() {
  return pickLocalizedKnowledgeData("physicsOvertones");
}

function buildPhysicsStringSVG(partial) {
  const left = 12;
  const width = KFIG_WIDTH - 24;
  const mid = 46;
  const shape = t => Math.sin(Math.PI * partial * t);
  const up = buildFigureCurvePath(shape, { x: left, width, y: v => mid - v * 32 });
  const down = buildFigureCurvePath(shape, { x: left, width, y: v => mid + v * 32 });
  const nodes = Array.from({ length: partial + 1 }, (_, i) =>
    `<circle class="kf-node${i % partial ? "" : " is-end"}" cx="${kfNum(left + i / partial * width)}" cy="${mid}" r="${i % partial ? 4 : 6}"/>`).join("");
  return wrapFigureSVG(92, kfLine(left, mid, left + width, mid, "kf-guide") + `<path class="kf-trace is-root" d="${up}"/>` +
    `<path class="kf-trace is-root is-echo" d="${down}"/>${nodes}`);
}

registerKnowledgeFigure("phys-overtones", {
  stageFirst: true,
  initial: () => ({ partial: 1 }),
  controls: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{
      key: "partial",
      label: copy.partialsLabel,
      variant: "tiles",
      options: getPhysicsOvertones().map(({ num, note }) => ({ value: num, label: `${num}×`, sub: note, ltr: true }))
    }];
  },
  stage: ({ partial }) => ({
    html: buildPhysicsStringSVG(Number(partial)),
    label: getLocalizedPhysicsReferenceCopy().partialAria.replace("{n}", partial)
  }),
  caption: ({ partial }) => {
    const copy = getLocalizedPhysicsReferenceCopy();
    const { num, note, ratio, freq } = getPhysicsOvertones()[partial - 1];
    const text = num === 1 ? copy.partialFirst : copy.partialCaption;
    return text.replace(/\{n\}/g, num).replace("{note}", num === 1 ? note : `${note} (${ratio.split(" · ")[1]})`).replace("{hz}", formatFigureNumber(freq)) +
      (copy.partialNotes[num] ? ` ${copy.partialNotes[num]}` : "");
  },
  actions: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{ id: "series", label: copy.partialBtnSeries }, { id: "major", label: copy.partialBtnMajor }, { id: "minor", label: copy.partialBtnMinor }];
  },
  play: ({ partial }, id, mark, show) => {
    const freqs = getPhysicsOvertones().map(item => item.freq);
    if (!id) return playKnowledgeFreqs([freqs[partial - 1]], 1.15, "triangle");
    if (id === "series") {
      return playKnowledgeFreqSteps(freqs.map(freq => ({ freqs: [freq], dur: 0.65 })), 480, "triangle",
        step => show(step < 0 ? null : { partial: step + 1 }));
    }
    playKnowledgeFreqs([1, id === "major" ? 1.25 : 1.2, 1.5].map(ratio => PHYSICS_C4_HZ * ratio), 2, "triangle");
  }
});

// ---------- 5. Schwebung ----------

registerKnowledgeFigure("phys-beats", {
  initial: () => ({ diff: 2 }),
  controls: () => [{
    key: "diff",
    label: getLocalizedPhysicsReferenceCopy().beatsLabel,
    options: [0, 2, 6, 26].map(diff => ({ value: diff, label: `${diff} Hz`, sub: `440 + ${440 + diff}`, ltr: true }))
  }],
  stage: ({ diff }) => ({
    html: buildFigureBeatsSVG(Number(diff)),
    label: getLocalizedPhysicsReferenceCopy().beatsAria.replace("{n}", diff)
  }),
  caption: ({ diff }) => getLocalizedPhysicsReferenceCopy().beatsCaptions[diff],
  play: ({ diff }) => playKnowledgeFreqs([440, 440 + Number(diff)], 2.5, "sine")
});

// ---------- 6. Zwölf Quinten und die große Terz ----------

function getPhysicsFifthChain() {
  return Array.from({ length: 13 }, (_, i) => ({
    cents: i * PHYSICS_FIFTH_CENTS,
    name: formatFigureToneName(60 + i * 7, i * 4)
  }));
}

registerKnowledgeFigure("phys-fifths", {
  stage: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    const chain = getPhysicsFifthChain();
    const base = 132;
    const x = i => 14 + i * 23;
    const y = cents => base - cents * 4.3;
    const last = chain[12];
    const marks = chain.map(({ cents, name }, i) => `<circle class="kf-mark is-third" cx="${x(i)}" cy="${kfNum(y(cents))}" r="5.5"/>` +
      kfText(x(i), base + 18, name, "kf-degree is-small")).join("");
    return {
      html: wrapFigureSVG(156, kfLine(x(0), base, x(12) + 10, base, "kf-trace is-root") + kfLine(x(0), base, x(12), y(last.cents), "kf-voice") + marks +
        `<path class="kf-line" d="M${x(12) + 10} ${kfNum(y(last.cents))}h6V${base}h-6"/>` +
        kfText(KFIG_WIDTH, y(last.cents) - 8, formatFigureCents(last.cents), "kf-degree", "end") +
        kfText(x(3), y(18), copy.fifthsPure, "kf-line-text is-third") + kfText(x(9), base - 8, copy.fifthsPiano, "kf-line-text is-root")),
      label: copy.fifthsAria
    };
  },
  caption: () => getLocalizedPhysicsReferenceCopy().fifthsCaption,
  actions: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{ id: "comma", label: copy.fifthsBtn }];
  },
  play: () => playKnowledgeFreqs([PHYSICS_C4_HZ, PHYSICS_C4_HZ * PHYSICS_COMMA_RATIO], 2.6, "triangle")
});

registerKnowledgeFigure("phys-third", {
  initial: () => ({ tuning: "pure" }),
  controls: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{
      key: "tuning",
      label: copy.thirdLabel,
      options: [{ value: "pure", label: copy.thirdPure, sub: "5 : 4" }, { value: "piano", label: copy.thirdPiano, sub: "+14 ct" }]
    }];
  },
  stage: ({ tuning }) => {
    const copy = getLocalizedPhysicsReferenceCopy();
    const pure = tuning === "pure";
    return {
      html: buildFigureCentScaleSVG({
        range: 24,
        ticks: [{ cents: -14, label: copy.thirdPure }, { cents: 0, label: copy.thirdPiano }],
        marker: { cents: pure ? -14 : 0, label: formatFigureToneName(64, 2), role: pure ? "root" : "fifth" }
      }),
      label: pure ? copy.thirdPureAria : copy.thirdPianoAria
    };
  },
  caption: ({ tuning }) => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return tuning === "pure" ? copy.thirdPureCaption : copy.thirdPianoCaption;
  },
  actions: () => {
    const copy = getLocalizedPhysicsReferenceCopy();
    return [{ id: "third", label: copy.thirdBtn }, { id: "triad", label: copy.triadBtn }];
  },
  play: ({ tuning }, id) => {
    const size = id === "triad" ? 3 : 2;
    if (tuning === "pure") return playKnowledgeFreqs([1, 1.25, 1.5].slice(0, size).map(ratio => PHYSICS_C4_HZ * ratio), 2.3, "sawtooth");
    startKnowledgeFigureSound();
    audioEngine.playInstrumentSample("piano", ["C4", "E4", "G4"].slice(0, size), 2.3);
  }
});
