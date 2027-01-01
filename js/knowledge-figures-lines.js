// Lauscher – Grafiken im Wissen „Melodie“ und „Kontrapunkt“: Linien über der Zeit (Länge = Dauer, Höhe = Tonstufe),
// Songaufbau, Obertöne. Rahmen: js/knowledge-figures.js. Texte: knowledge/copy/melody.js und knowledge/copy/counterpoint.js.
"use strict";

// ---------- Baustein: Linien ----------

/**
 * „C4 E4:2 -:1“ → Töne mit Beginn t und Dauer d in Schlägen, ohne Zahl ein Schlag, „-“ ist eine Pause.
 * step zählt Tonstufen statt Halbtöne: Ein Schritt ist im Bild überall gleich hoch, parallele Terzen laufen parallel.
 */
function parseFigureLine(text, start = 0) {
  let t = start;
  const notes = [];
  for (const part of text.split(" ")) {
    const [tone, length = "1"] = part.split(":");
    const d = Number(length);
    if (tone !== "-") {
      const letter = "CDEFGAB".indexOf(tone[0]);
      const midi = noteToMidi(tone);
      notes.push({ t, d, midi, step: Number(tone.slice(-1)) * 7 + letter, name: formatFigureToneName(midi, letter) });
    }
    t += d;
  }
  return notes;
}

function getFigureLineOnsets(notes) {
  return [...new Set(notes.map(note => note.t))].sort((a, b) => a - b);
}

function getFigureLineEnd(notes) {
  return Math.max(...notes.map(note => note.t + note.d));
}

/** Abstände zweier Stimmen an jedem neuen Ton: { t, number, dissonant }. Die Quarte zählt über dem tiefsten Ton als Dissonanz. */
function getFigureLineIntervals([upper, lower]) {
  const at = (notes, t) => notes.find(note => note.t <= t && t < note.t + note.d);
  return getFigureLineOnsets([...upper, ...lower]).flatMap(t => {
    const [high, low] = [at(upper, t), at(lower, t)];
    if (!high || !low) return [];
    const number = high.step - low.step + 1;
    const simple = (number - 1) % 7 + 1;
    const dissonant = [2, 4, 7].includes(simple) || (simple === 5 && (high.midi - low.midi) % 12 !== 7);
    return [{ t, number, dissonant }];
  });
}

/**
 *   voices:    Listen aus parseFigureLine, die erste ist die Oberstimme. Töne mit role tragen die Farbe ihrer Aufgabe im Akkord
 *   blocks:    Akkordtöne unter der Melodie, ohne verbindende Linie
 *   low/high:  Tonumfang wie „C4“, für Vergleiche in allen Bildern einer Grafik gleich wählen
 *   leaps:     true hebt Sprünge ab einer Quarte hervor
 *   lanes:     [{ tone, label, role }] – waagerechte Bahnen, zum Beispiel die Töne des Akkords
 *   over/under:[{ from, to, label }] – Klammern über und unter den Linien
 *   bars:      Taktstriche, feet: [{ t, label }] – Beschriftung unter einem Ton, intervals: true = Abstände zweier Stimmen
 *   mirror:    { tone } waagerechte oder { t } senkrechte Spiegelachse
 */
function buildFigureLinesSVG({ voices, blocks = [], low, high, stepH = 10, leaps = false, lanes = [], over = [], under = [], bars = [], feet = [], intervals = false, mirror = null }) {
  const all = [...voices.flat(), ...blocks];
  const end = getFigureLineEnd(all);
  const left = lanes.length ? 22 : 2;
  const scale = (KFIG_WIDTH - left - 2) / end;
  const n = value => Number(value.toFixed(1));
  const x = t => n(left + t * scale);
  const stepOf = tone => parseFigureLine(tone)[0].step;
  const top = over.length ? 26 : 4;
  const y = step => top + 10 + (stepOf(high) - step) * stepH;
  const floor = y(stepOf(low)) + 14;
  const underH = under.length ? 24 : 0;
  const height = floor + underH + (intervals || feet.length ? 22 : 0);
  const rowY = floor + underH + 15;
  const onsets = getFigureLineOnsets(all);

  const bands = onsets.map((t, i) =>
    `<rect class="kf-column" data-kf-step="${i}" x="${x(t)}" y="0" width="${n(((onsets[i + 1] ?? end) - t) * scale)}" height="${height}" rx="5"/>`).join("");
  const laneRows = lanes.map(({ tone, label, role }) => `<rect class="kf-band is-${role}" x="${left}" y="${y(stepOf(tone)) - 9}" width="${KFIG_WIDTH - left}" height="18" rx="4"/>` +
    `<text class="kf-degree" x="9" y="${y(stepOf(tone)) + 5}">${label}</text>`).join("");
  const barLines = bars.map(t => `<path class="kf-bar" d="M${x(t)} ${top}V${floor}"/>`).join("");

  const pill = (note, cls) => {
    const w = n(Math.max(7, note.d * scale - 2));
    const h = Math.min(18, stepH * 2);
    const text = w >= note.name.length * 7 + 3 ? `<text class="kf-mark-text ${cls}" x="${n(x(note.t) + 1 + Math.min(w / 2, 11))}" y="${y(note.step) + 4}">${escapeHtml(note.name)}</text>` : "";
    return `<rect class="kf-mark ${cls}" x="${n(x(note.t) + 1)}" y="${y(note.step) - h / 2}" width="${w}" height="${h}" rx="${n(Math.min(h, w) / 2)}"/>${text}`;
  };
  const blockMarks = blocks.map(note => pill(note, "is-block")).join("");
  const lines = voices.map((notes, voice) => notes.slice(1).map((note, i) => {
    const from = notes[i];
    if (note.t > from.t + from.d) return "";
    const leap = leaps && Math.abs(note.step - from.step) >= 3;
    const edge = x(note.t);
    return `<path class="kf-voice ${voice ? "is-lower" : "is-upper"}${leap ? " is-leap" : leaps ? " is-step" : ""}" d="M${n(edge - Math.min(6, from.d * scale / 2))} ${y(from.step)}L${n(edge + Math.min(6, note.d * scale / 2))} ${y(note.step)}"/>`;
  }).join("")).join("");
  const marks = voices.map((notes, voice) => notes.map(note => pill(note, note.role ? `is-${note.role}` : voice ? "is-lower" : "is-upper")).join("")).join("");

  const bracket = (items, lineY, tick, textY) => items.map(({ from, to, label }) => {
    const mid = (x(from) + x(to)) / 2;
    const w = label.length * 6.4 + 8;
    return `<path class="kf-line" d="M${x(from) + 2} ${lineY + tick}v${-tick}H${x(to) - 2}v${tick}"/>` +
      `<rect class="kf-line-gap" x="${n(mid - w / 2)}" y="${lineY - 7}" width="${n(w)}" height="14"/><text class="kf-line-text" x="${n(mid)}" y="${textY}">${escapeHtml(label)}</text>`;
  }).join("");
  const axis = !mirror ? "" : mirror.tone
    ? `<path class="kf-ghost" d="M0 ${y(stepOf(mirror.tone))}H${KFIG_WIDTH}"/>`
    : `<path class="kf-ghost" d="M${x(mirror.t)} ${top}V${floor}"/>`;
  const numbers = intervals ? getFigureLineIntervals(voices).map(({ t, number, dissonant }) => {
    const cx = n(x(t) + Math.min(11, scale * 0.5));
    return (dissonant ? `<circle class="kf-dissonance" cx="${cx}" cy="${rowY - 4}" r="8"/>` : "") + `<text class="kf-number" x="${cx}" y="${rowY}">${number}</text>`;
  }).join("") : "";
  const footers = feet.map(({ t, label }) => `<text class="kf-degree" x="${n(x(t) + 12)}" y="${rowY}">${escapeHtml(label)}</text>`).join("");

  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${height}" aria-hidden="true" focusable="false">${bands}${laneRows}${barLines}${axis}${blockMarks}${lines}${marks}` +
    `${bracket(over, 9, 7, 13)}${bracket(under, floor + 12, -7, floor + 16)}${numbers}${footers}</svg>`;
}

/** Spielt die Linien so, wie sie im Bild stehen. bass/blocks sind Begleitung, from/to ein Ausschnitt in Schlägen. */
function playFigureLines({ voices, blocks = [], bass = [], from = 0, to = Infinity }, beatMs, mark) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  const currentId = audioEngine.playbackId;
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const inside = note => note.t >= from && note.t < to;
  const melody = voices.flat().filter(inside);
  const end = getFigureLineEnd(melody);
  const groups = new Map();
  const add = (note, mode) => {
    const key = `${mode} ${note.t} ${note.d}`;
    if (!groups.has(key)) groups.set(key, { ...note, mode, notes: [] });
    groups.get(key).notes.push(midiToNote(note.midi));
  };
  blocks.filter(inside).forEach(note => add(note, "cadence"));
  melody.forEach(note => add(note, "interval"));
  const steps = [...groups.values()].sort((a, b) => a.t - b.t);
  steps.forEach((step, idx) => {
    const ms = (step.t - from) * beatMs;
    const isLast = step.t + step.d >= end;
    const bassNote = bass.find(note => note.t === step.t && (!blocks.length || step.mode === "cadence"));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(step.notes, step.d * beatMs / 1000 * (isLast ? 1.15 : 1.02), bassNote ? midiToNote(bassNote.midi) : null, step.mode, {
        phrase: sequencePhrasing("example", idx, steps.length),
        atTime: baseAt + ms / 1000,
        legato: step.mode === "cadence" ? "chord" : "melody"
      });
    }, Math.max(0, ms - 85));
  });
  // Die Spalten im Bild zählen alle Töne, auch wenn nur ein Ausschnitt klingt
  const onsets = getFigureLineOnsets([...voices.flat(), ...blocks]);
  const first = onsets.findIndex(t => t >= from);
  followKnowledgeSteps(mark && (i => mark(i < 0 ? -1 : i + first)), currentId, baseAt,
    onsets.filter(t => t >= from && t < to).map(t => (t - from) * beatMs), (end - from) * beatMs);
}

/** Beschreibung für Screenreader: Tonnamen je Stimme, von oben nach unten */
function describeFigureLines(title, voices) {
  return `${title}: ${voices.map(notes => notes.map(note => note.name).join(" ")).join(" / ")}`;
}

/** Grafik mit Auswahl, deren Bilder sich nur in den Linien unterscheiden. variants: { key: { voices: [Text, …], …Bild, beatMs } } */
function registerLineFigure(id, { variants, common = {}, getCopy, aria, options, captions, extra = () => ({}),
  option = (key, copy) => copy[options][key], caption = (key, copy) => copy[captions][key] }) {
  const read = key => {
    const variant = variants[key];
    const parse = text => Array.isArray(text) ? parseFigureLine(text[0], text[1]) : parseFigureLine(text);
    return { ...common, ...variant, voices: variant.voices.map(parse), blocks: (variant.blocks || []).flatMap(parse), bass: variant.bass ? parse(variant.bass) : [], ...extra(key, getCopy()) };
  };
  registerKnowledgeFigure(id, {
    lines: read,
    initial: () => ({ show: Object.keys(variants)[0] }),
    controls: () => [{
      key: "show",
      label: getCopy()[aria],
      options: Object.keys(variants).map(key => ({ value: key, label: option(key, getCopy()) }))
    }],
    stage: ({ show }) => {
      const spec = read(show);
      return { html: buildFigureLinesSVG(spec), label: describeFigureLines(option(show, getCopy()), spec.voices) };
    },
    caption: ({ show }) => caption(show, getCopy()),
    actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
    play: ({ show }, _, mark) => {
      const spec = read(show);
      playFigureLines(spec, spec.beatMs, mark);
    }
  });
}

// ---------- Melodie ----------

registerLineFigure("melody-steps", {
  getCopy: getLocalizedMelodyReferenceCopy, aria: "sec1Aria", options: "sec1Options", captions: "sec1Captions",
  common: { low: "C4", high: "C5", leaps: true, beatMs: 340 },
  variants: {
    steps: { voices: ["C4 D4 E4 A4:2 G4 F4 E4 D4 C4:3"], bass: "C3:3 F2:3 G2:3 C3:3" },
    leaps: { voices: ["C4 B4 D4 A4 F4 C5 E4 B4:3"] }
  }
});

registerLineFigure("melody-contours", {
  getCopy: getLocalizedMelodyReferenceCopy, aria: "sec1ShapeAria", options: "sec1ShapeOptions", captions: "sec1ShapeCaptions",
  common: { low: "C4", high: "C5", beatMs: 300 },
  variants: {
    arch: { voices: ["C4 D4 E4 F4 G4:2 F4 E4 D4:2 C4:2"] },
    wave: { voices: ["E4 F4 G4 F4 E4 D4 C4 D4 E4:4"] },
    rise: { voices: ["C4 D4 E4:2 F4 G4 A4:2 B4 C5:3"] },
    fall: { voices: ["C5:2 B4 A4 G4:2 F4 E4 D4:2 C4:2"] }
  }
});

registerLineFigure("melody-motif", {
  getCopy: getLocalizedMelodyReferenceCopy, aria: "sec2Aria", options: "sec2Options", captions: "sec2Captions",
  common: { low: "C4", high: "C5", beatMs: 300, over: [0, 4, 8].map((from, i) => ({ from, to: from + 4, label: String(i + 1) })) },
  variants: {
    repeat: { voices: ["C4 D4 E4:2 C4 D4 E4:2 C4 D4 E4:2"] },
    sequence: { voices: ["C4 D4 E4:2 D4 E4 F4:2 E4 F4 G4:2"] },
    rhythm: { voices: ["C4 D4 E4:2 C4:1.5 D4:.5 E4:2 C4:.5 -:.5 D4:.5 E4:2.5"] },
    climax: { voices: ["C4 D4 E4:2 D4 E4 F4:2 E4 G4 C5:2"] }
  }
});

const MELODY_FIGURE_PERIOD = Object.freeze({
  voices: ["E4 F4 G4 E4 D4:2 -:2 E4 F4 G4 D4 C4:4"], bass: "C3:4 G2:2 -:2 C3:2 F2 G2 C3:4", answerAt: 8, beatMs: 340
});

registerKnowledgeFigure("melody-period", {
  stage: () => {
    const copy = getLocalizedMelodyReferenceCopy();
    const voices = MELODY_FIGURE_PERIOD.voices.map(text => parseFigureLine(text));
    return {
      html: buildFigureLinesSVG({
        voices, low: "C4", high: "A4",
        over: [{ from: 0, to: 6, label: copy.sec3Question }, { from: 8, to: 16, label: copy.sec3Answer }],
        feet: [{ t: 4, label: "V" }, { t: 12, label: "I" }]
      }),
      label: [0, 1].map(part => `${part ? copy.sec3Answer : copy.sec3Question}: ${voices[0].filter(note => (note.t >= MELODY_FIGURE_PERIOD.answerAt) === Boolean(part)).map(note => note.name).join(" ")} (${part ? "I" : "V"})`).join(", ")
    };
  },
  caption: () => getLocalizedMelodyReferenceCopy().sec3Caption,
  actions: () => {
    const copy = getLocalizedMelodyReferenceCopy();
    return [{ id: "question", label: copy.sec3BtnQuestion }, { id: "answer", label: copy.sec3BtnAnswer }, { id: "period", label: copy.sec3BtnPeriod }];
  },
  play: (_, id, mark) => {
    const { voices, bass, answerAt, beatMs } = MELODY_FIGURE_PERIOD;
    playFigureLines({
      voices: voices.map(text => parseFigureLine(text)), bass: parseFigureLine(bass),
      from: id === "answer" ? answerAt : 0, to: id === "question" ? answerAt : Infinity
    }, beatMs, mark);
  }
});

// Töne außerhalb von C-Dur (1, 3, 5) bleiben umrandet wie jeder Farbton
const MELODY_FIGURE_CHORD_ROLES = Object.freeze({ C: "root", E: "third", G: "fifth" });

registerKnowledgeFigure("melody-chord-tones", (() => {
  const variants = {
    chord: "C5 E5 G5 E5 C5:4",
    passing: "C5 D5 E5 F5 E5:2 C5:2",
    leaning: "C5:2 E5:2 A5:2 G5:2"
  };
  const read = show => parseFigureLine(variants[show]).map((note, i) => ({ ...note, role: MELODY_FIGURE_CHORD_ROLES[variants[show].split(" ")[i][0]] || "color" }));
  return {
    initial: () => ({ show: "chord" }),
    controls: () => {
      const copy = getLocalizedMelodyReferenceCopy();
      return [{ key: "show", label: copy.sec4Aria, options: Object.keys(variants).map(key => ({ value: key, label: copy.sec4Options[key] })) }];
    },
    stage: ({ show }) => ({
      html: buildFigureLinesSVG({
        voices: [read(show)], low: "C5", high: "A5", stepH: 11, bars: [4],
        lanes: [{ tone: "C5", label: "1", role: "root" }, { tone: "E5", label: "3", role: "third" }, { tone: "G5", label: "5", role: "fifth" }]
      }),
      label: describeFigureLines(getLocalizedMelodyReferenceCopy().sec4Options[show], [read(show)])
    }),
    caption: ({ show }) => getLocalizedMelodyReferenceCopy().sec4Captions[show],
    actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
    play: ({ show }, _, mark) => playFigureLines({
      voices: [read(show)], blocks: ["C4:4 C4:4", "E4:4 E4:4", "G4:4 G4:4"].flatMap(text => parseFigureLine(text)), bass: parseFigureLine("C3:4 C3:4")
    }, 400, mark)
  };
})());

// Anteil der Höhe am Anfang und am Ende: Pre-Chorus steigt, Outro fällt. Schema, keine Messung.
const MELODY_SONG_LEVELS = Object.freeze([[0.32, 0.32], [0.45, 0.45], [0.55, 0.82], [0.9, 0.9], [0.6, 0.6], [0.5, 0.2]]);
const MELODY_SONG_ORDER = Object.freeze([0, 1, 2, 3, 1, 2, 3, 4, 3, 5]);

/** „Strophe (Verse)“ → „Strophe“ */
function getSongPartShortName(part) {
  return part.name.replace(/\s*[(（].*$/, "");
}

registerKnowledgeFigure("melody-song", {
  stageFirst: true,
  initial: () => ({ part: 3 }),
  controls: () => {
    const copy = getLocalizedMelodyReferenceCopy();
    return [{ key: "part", label: copy.sec5Aria, options: copy.sec5Parts.map((part, i) => ({ value: i, label: getSongPartShortName(part) })) }];
  },
  stage: ({ part }) => {
    const parts = getLocalizedMelodyReferenceCopy().sec5Parts;
    const w = KFIG_WIDTH / MELODY_SONG_ORDER.length;
    const floor = 150;
    const y = level => floor - level * 140;
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${floor + 2}" aria-hidden="true" focusable="false">${MELODY_SONG_ORDER.map((id, i) => {
        const [start, stop] = MELODY_SONG_LEVELS[id];
        const x = i * w;
        const on = id === Number(part) ? " is-on" : "";
        return `<path class="kf-block${on}" d="M${x + 1} ${floor}V${y(start)}L${x + w - 1} ${y(stop)}V${floor}Z"/>` +
          `<text class="kf-vertical${on}" transform="translate(${x + w / 2 + 4} ${floor - 8}) rotate(-90)">${escapeHtml(getSongPartShortName(parts[id]))}</text>`;
      }).join("")}</svg>`,
      label: MELODY_SONG_ORDER.map(id => getSongPartShortName(parts[id])).join(" – ")
    };
  },
  caption: ({ part }) => {
    const { name, role, desc } = getLocalizedMelodyReferenceCopy().sec5Parts[part];
    return `<span class="k-figure-heading">${name}</span><span class="k-figure-meta">${role}</span><p>${desc}</p>`;
  }
});

// ---------- Kontrapunkt ----------

const COUNTERPOINT_FIGURE = Object.freeze({ getCopy: getLocalizedCounterpointReferenceCopy });

registerLineFigure("cp-texture", {
  ...COUNTERPOINT_FIGURE, aria: "sec1Aria", options: "sec1Options", captions: "sec1Captions",
  common: { low: "A3", high: "G5" },
  variants: {
    homo: { voices: ["E5 F5 G5 D5 E5 D5 C5:2"], blocks: ["C4:2 B3:2 C4:2 C4:2", "E4:2 D4:2 E4:2 E4:2", "G4:2 G4:2 G4:2 G4:2"], beatMs: 480 },
    poly: { voices: ["E5 G5 F5:2 D5 G5 E5 B4 C5:2", "C4:2 D4 A3 B3:2 C4 D4 C4:2"], beatMs: 390 }
  }
});

registerLineFigure("cp-motion", {
  ...COUNTERPOINT_FIGURE, aria: "sec2Aria", options: "sec2Options", captions: "sec2Captions",
  common: { low: "C4", high: "E5", intervals: true, beatMs: 600 },
  variants: {
    contrary: { voices: ["C5 D5 E5 D5 C5", "E4 D4 C4 D4 E4"] },
    oblique: { voices: ["E4 G4 A4 G4 E4", "C4:5"] },
    parallel: { voices: ["E4 F4 G4 A4 G4 F4 E4", "C4 D4 E4 F4 E4 D4 C4"] },
    similar: { voices: ["E4 B4 E4 C5 E4", "C4 D4 C4 E4 C4"] }
  }
});

registerLineFigure("cp-parallels", {
  ...COUNTERPOINT_FIGURE, aria: "sec3Aria", options: "sec3Options", captions: "sec3Captions",
  common: { low: "C4", high: "E5", intervals: true, beatMs: 520 },
  variants: {
    fifths: { voices: ["G4 A4 B4 C5 B4 A4 G4", "C4 D4 E4 F4 E4 D4 C4"] },
    contrary: { voices: ["E5 D5 C5 A4 C5 D5 E5", "C4 D4 E4 F4 E4 D4 C4"] }
  }
});

// Die Bilder 1, 2, 3 und 5 stehen über demselben Cantus firmus C–D–E–F–D–C. Die Vorhaltskette braucht einen fallenden.
const COUNTERPOINT_CANTUS = "C4:4 D4:4 E4:4 F4:4 D4:4 C4:4";

registerLineFigure("cp-species", {
  ...COUNTERPOINT_FIGURE, aria: "sec4Aria",
  option: key => key,
  caption: (key, copy) => {
    const { name, role, desc } = copy.sec4Species[key - 1];
    return `<span class="k-figure-heading">${name}</span><span class="k-figure-meta">${role}</span><p>${desc}${key === "4" ? ` ${copy.sec4Hint}` : ""}</p>`;
  },
  common: { low: "A3", high: "E5", intervals: true, bars: [4, 8, 12, 16, 20], beatMs: 230 },
  variants: {
    1: { voices: ["G4:4 F4:4 G4:4 A4:4 B4:4 C5:4", COUNTERPOINT_CANTUS] },
    2: { voices: ["C5:2 B4:2 A4:2 B4:2 C5:2 B4:2 A4:2 C5:2 B4:4 C5:4", COUNTERPOINT_CANTUS] },
    3: { voices: ["C5 B4 A4 G4 F4 A4 B4 A4 G4 A4 B4 C5 D5 C5 B4 A4 F4 G4 A4 B4 C5:4", COUNTERPOINT_CANTUS] },
    4: { voices: ["G4:2 E4:4 D4:4 C4:4 B3:2 C4:4", "G3:4 F3:4 E3:4 D3:4 C3:4"], low: "C3", high: "G4", bars: [4, 8, 12, 16] },
    5: { voices: ["C5:2 B4 A4 F4:2 A4:2 G4:2 C5:2 A4 B4 C5:4 B4:2 C5:4", COUNTERPOINT_CANTUS] }
  }
});

registerLineFigure("cp-imitation", {
  ...COUNTERPOINT_FIGURE, aria: "sec5Aria", options: "sec5Options", captions: "sec5Captions",
  variants: {
    canon: { voices: ["C5 D5 E5 C5 E5 F5 G5:2 C5 D5:2 B4 C5:3", ["C4 D4 E4 C4 E4 F4 G4:2 C4:3", 4]], low: "C4", high: "G5", beatMs: 360 },
    fugue: { voices: [["G4 B4:.5 C5:.5 D5 B4 C5:2", 4], "C4 E4:.5 F4:.5 G4 E4 E4 D4:.5 C4:.5 B3:.5 C4:.5 D4 C4:2"], low: "B3", high: "D5", beatMs: 520 }
  },
  extra: (key, copy) => key === "canon"
    ? { over: [{ from: 0, to: 8, label: copy.sec5Theme }], under: [{ from: 4, to: 12, label: copy.sec5Theme }] }
    : { over: [{ from: 4, to: 8, label: "Comes" }], under: [{ from: 0, to: 4, label: "Dux" }, { from: 4, to: 8, label: copy.sec5Countersubject }] }
});

registerLineFigure("cp-transform", {
  ...COUNTERPOINT_FIGURE, aria: "sec5TransformAria", options: "sec5TransformOptions", captions: "sec5TransformCaptions",
  common: { low: "C4", high: "G4", stepH: 14, beatMs: 330 },
  variants: {
    inversion: { voices: ["C4 E4 D4 F4 E4 C4", ["G4 E4 F4 D4 E4 G4", 6]], mirror: { tone: "E4" } },
    retrograde: { voices: ["C4 E4 D4 F4 E4 C4", ["C4 E4 F4 D4 E4 C4", 6]], mirror: { t: 6 } },
    augmentation: { voices: ["C4 E4 D4 F4 E4 C4", ["C4:2 E4:2 D4:2 F4:2 E4:2 C4:2", 6]] }
  },
  extra: (key, copy) => ({
    over: [{ from: 0, to: 6, label: copy.sec5Theme }, { from: 6, to: key === "augmentation" ? 18 : 12, label: copy.sec5TransformOptions[key] }]
  })
});

// ---------- Kontrapunkt: gemeinsame Obertöne ----------

const COUNTERPOINT_OVERTONE_GROUPS = Object.freeze({ perfect: ["P1", "P5", "P8"], imperfect: ["M3", "M6"], dissonant: ["M2", "P4", "TT", "M7"] });
const COUNTERPOINT_OVERTONE_LETTERS = Object.freeze({ P1: "C4", M2: "D4", M3: "E4", P4: "F4", TT: "F#4", P5: "G4", M6: "A4", M7: "B4", P8: "C5" });
const COUNTERPOINT_PARTIALS = 8;

/** Obertöne beider Töne bis zum achten des tieferen, in reiner Stimmung. shared = Paare mit derselben Frequenz. */
function getSharedOvertones(key) {
  const { ratio } = getLocalizedIntervalEncyclopedia().find(entry => entry.key === key);
  const [upper, lower] = ratio.match(/\d+/g).map(Number);
  const shared = [];
  for (let k = 1; k * upper <= COUNTERPOINT_PARTIALS * lower; k++) if (k * upper % lower === 0) shared.push([k * upper / lower, k]);
  return { upper, lower, ratio, shared, upperCount: Math.floor(COUNTERPOINT_PARTIALS * lower / upper) };
}

registerKnowledgeFigure("cp-overtones", {
  stageFirst: true,
  initial: () => ({ interval: "P5" }),
  controls: () => {
    const copy = getLocalizedCounterpointReferenceCopy();
    return Object.entries(COUNTERPOINT_OVERTONE_GROUPS).map(([group, keys]) => ({
      key: "interval",
      label: copy.sec3Groups[group],
      showLabel: true,
      variant: "tiles",
      options: keys.map(key => ({ value: key, label: key === "TT" ? "TT" : key.slice(1), sub: parseFigureTone(COUNTERPOINT_OVERTONE_LETTERS[key]).name }))
    }));
  },
  stage: ({ interval }) => {
    const { upper, lower, shared, upperCount } = getSharedOvertones(interval);
    const x = f => Number((44 + (f - 1) * 39).toFixed(1));
    const isShared = (row, k) => shared.some(pair => pair[row] === k);
    const row = (count, y, pos, which, name) => `<line class="kf-lane" x1="28" y1="${y}" x2="${KFIG_WIDTH}" y2="${y}"/>` +
      `<text class="kf-degree" x="11" y="${y + 5}">${escapeHtml(name)}</text>` +
      Array.from({ length: count }, (_, i) => {
        const cls = isShared(which, i + 1) ? "is-root" : "is-voice";
        return `<circle class="kf-mark ${cls}" cx="${x(pos(i + 1))}" cy="${y}" r="10"/><text class="kf-mark-text ${cls}" x="${x(pos(i + 1))}" y="${y + 4}">${i + 1}</text>`;
      }).join("");
    const names = ["C4", COUNTERPOINT_OVERTONE_LETTERS[interval]].map(tone => parseFigureTone(tone).name);
    const copy = getLocalizedCounterpointReferenceCopy();
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 92" aria-hidden="true" focusable="false">` +
        shared.map(([low]) => `<rect class="kf-shared" x="${x(low) - 15}" y="5" width="30" height="82" rx="15"/>`).join("") +
        row(upperCount, 24, k => k * upper / lower, 1, names[1]) + row(COUNTERPOINT_PARTIALS, 68, k => k, 0, names[0]) + "</svg>",
      label: copy.sec3OvertoneLabel.replaceAll("{a}", names[0]).replaceAll("{b}", names[1]).replace("{n}", shared.length).replace("{max}", COUNTERPOINT_PARTIALS)
    };
  },
  caption: ({ interval }) => {
    const copy = getLocalizedCounterpointReferenceCopy();
    const { name, ratio } = getLocalizedIntervalEncyclopedia().find(entry => entry.key === interval);
    const group = Object.keys(COUNTERPOINT_OVERTONE_GROUPS).find(key => COUNTERPOINT_OVERTONE_GROUPS[key].includes(interval));
    return `<span class="k-figure-heading">${name.replace(/\s*[(（].*$/, "")} <bdi dir="ltr">${ratio}</bdi></span><p>${copy.sec3OvertoneCaptions[interval === "P4" ? "fourth" : group]}</p>`;
  },
  play: ({ interval }) => playKnowledgeChord({ offsets: [...new Set([0, noteToMidi(COUNTERPOINT_OVERTONE_LETTERS[interval]) - 60])], bassMidi: null })
});
