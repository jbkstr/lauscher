// Lauscher – Grafiken und Seiten im Wissen „Intervalle“, „Solfège“ und „Modi“: Schwingungen, Tonleiter-Treppe, Helligkeits-Raster.
// Bausteine und Rahmen: js/knowledge-figures.js. Texte: knowledge/copy/intervals.js, solfege.js und modes.js.
"use strict";

// Kürzel in aufsteigender Reihenfolge, Index = Halbtöne
const SCALE_FIGURE_INTERVALS = Object.freeze(["P1", "m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6", "m7", "M7", "P8", "m9", "M9"]);
const SCALE_FIGURE_C_MAJOR = Object.freeze([0, 2, 4, 5, 7, 9, 11, 12]);
// Wellen des tieferen Tons im Bild. Bei 9 passen alle glatten Verhältnisse mindestens zweimal hinein
const SCALE_FIGURE_WAVE_CYCLES = 9;

const MODE_FIGURE_ORDER = Object.freeze(["lydian", "ionian", "mixolydian", "dorian", "aeolian", "phrygian", "locrian"]);
// Stufen im Quintabstand: In dieser Reihenfolge sinkt von Modus zu Modus je ein Ton
const MODE_FIGURE_FIFTHS = Object.freeze([4, 7, 3, 6, 2, 5, 1]);
// Weiße Tasten ab C4. cls = Grundakkord: Dur, Moll oder vermindert
const MODE_FIGURE_STARTS = Object.freeze([
  ["ionian", "is-major"], ["dorian", "is-minor"], ["phrygian", "is-minor"], ["lydian", "is-major"],
  ["mixolydian", "is-major"], ["aeolian", "is-minor"], ["locrian", "is-dim"]
]);
const MODE_FIGURE_COLOR_DEGREES = Object.freeze({
  lydian: ["♯4"], ionian: ["4", "7"], mixolydian: ["♭7"], dorian: ["6"], aeolian: ["♭6", "♭7"], phrygian: ["♭2"],
  locrian: ["♭2", "♭5"], "harmonic-minor": ["♭6", "7"], "melodic-minor": ["♭3", "6", "7"]
});
// Akkordpendel über C: je Akkord Töne als [MIDI, Stammton], Grundton als [MIDI, Stammton]. color = Charakterton
const MODE_FIGURE_VAMPS = Object.freeze({
  dorian: { minor: [true, false], roots: [[48, 0], [53, 3]], color: 69, chords: [[[60, 0], [63, 2], [67, 4]], [[60, 0], [65, 3], [69, 5]]] },
  mixolydian: { minor: [false, false], roots: [[48, 0], [46, 6]], color: 58, chords: [[[60, 0], [64, 2], [67, 4]], [[58, 6], [62, 1], [65, 3]]] },
  lydian: { minor: [false, false], roots: [[48, 0], [50, 1]], color: 66, chords: [[[60, 0], [64, 2], [67, 4]], [[62, 1], [66, 3], [69, 5]]] },
  phrygian: { minor: [true, false], roots: [[48, 0], [49, 1]], color: 61, chords: [[[60, 0], [63, 2], [67, 4]], [[61, 1], [65, 3], [68, 5]]] }
});

let knowledgeSolfegeTonality = "major"; // zuletzt gewählt, gilt für diese Sitzung

function getIntervalsReferenceCopy() {
  return pickLocalizedKnowledgeData("intervalsReferenceCopy");
}

function getSolfegeReferenceCopy() {
  return pickLocalizedKnowledgeData("solfegeReferenceCopy");
}

function getModesReferenceCopy() {
  return pickLocalizedKnowledgeData("modesReferenceCopy");
}

function fillFigureCopy(text, values) {
  return text.replace(/\{(\w+)\}/g, (match, key) => key in values ? values[key] : match);
}

function formatFigureSemitoneText(n) {
  return n === 1 ? tr("1 Halbton", "1 Semitone") : tf("{n} Halbtöne", "{n} Semitones", { n });
}

function renderScaleFigureCardHead(tone, tag, chip, title) {
  return `
    <div class="k-card-top-row">
      <span class="k-card-tag tag-${tone}">${tag}</span>
      <span class="k-ratio-chip">${chip}</span>
    </div>
    <h4>${title}</h4>`;
}

// ---------- Intervalle: Namen ----------

function buildFigureIntervalTone(semitones, number, degree) {
  return {
    midi: 60 + semitones, degree, id: "top", role: getFigureToneRole(number), name: formatFigureToneName(60 + semitones, number - 1)
  };
}

function buildFigureRootTone(degree = "") {
  return { midi: 60, degree, id: "root", role: "root", name: formatFigureToneName(60, 0) };
}

/** Kürzel zu einer Zahl: ["P5"] oder ["m3", "M3"], beim Tritonus ["TT"]. */
function getFigureIntervalKeys(number) {
  return number === "TT" ? ["TT"] : SCALE_FIGURE_INTERVALS.filter(key => key.slice(1) === String(number));
}

registerKnowledgeFigure("interval-names", {
  stageFirst: true,
  initial: () => ({ number: "3" }),
  controls: () => {
    const copy = getIntervalsReferenceCopy();
    const option = value => ({ value, label: value, sub: copy.numberNames[value] });
    return [[copy.groupPerfect, ["1", "4", "5", "8"]], [copy.groupPairs, ["2", "3", "6", "7", "9"]], [copy.groupTritone, ["TT"]]]
      .map(([label, values]) => ({ key: "number", label, showLabel: true, variant: "tiles", options: values.map(option) }));
  },
  stage: ({ number }) => {
    const keys = getFigureIntervalKeys(number);
    const targets = keys.map(key => SCALE_FIGURE_INTERVALS.indexOf(key));
    const letters = number === "TT" ? 4 : Number(number);
    // Gezählte Stammtöne auf den weißen Tasten, die Ziele in der Farbe ihrer Stufe
    const counted = Array.from({ length: letters }, (_, i) => {
      const midi = 60 + (i < 7 ? SCALE_FIGURE_C_MAJOR[i] : SCALE_FIGURE_C_MAJOR[i - 7] + 12);
      return { midi, degree: String(i + 1), role: i ? "color" : "root", name: formatFigureToneName(midi, i), id: `n${i}` };
    }).filter(tone => tone.midi === 60 || !targets.includes(tone.midi - 60));
    const tones = [...counted, ...targets.filter(Boolean).map((semi, i) => ({
      ...buildFigureIntervalTone(semi, letters, String(letters)), id: `t${i}`
    }))];
    const brackets = targets.filter(Boolean).map((semi, i) => ({ from: 60, to: 60 + semi, label: `${formatIntervalSymbol(keys[i])}: ${formatFigureSemitones(semi)}`, level: i }));
    return { html: buildFigureKeyboardSVG({ low: 60, high: 74, tones, brackets, rows: 2 }), label: describeFigureKeyboard(tones) };
  },
  caption: ({ number }) => {
    const copy = getIntervalsReferenceCopy();
    const keys = getFigureIntervalKeys(number);
    const name = copy.numberNames[number];
    if (number === "TT") {
      return fillFigureCopy(copy.capTritone, {
        name, p4: formatIntervalSymbol("P4"), p5: formatIntervalSymbol("P5"),
        aug: formatFigureToneName(66, 3), dim: formatFigureToneName(66, 4)
      });
    }
    if (keys.length === 1) {
      return fillFigureCopy(copy.capPerfect, {
        name, n: number, sym: formatIntervalSymbol(keys[0]), st: formatFigureSemitoneText(SCALE_FIGURE_INTERVALS.indexOf(keys[0]))
      });
    }
    return fillFigureCopy(copy.capPair, { name, n: number, small: formatIntervalSymbol(keys[0]), large: formatIntervalSymbol(keys[1]) });
  },
  play: ({ number }) => {
    // Erst die kleine, dann die große Form, jeweils vom C aus
    const semis = getFigureIntervalKeys(number).map(key => SCALE_FIGURE_INTERVALS.indexOf(key));
    playKnowledgeChordSequence(semis.flatMap(semi => [60, 60 + semi]).join("|"), 620);
  }
});

function renderIntervalSchemeTableHTML(copy) {
  const isNational = state?.profile?.intervalNotation !== "intl";
  const row = (label, letters, active) => `
    <tr${active ? ' class="is-active"' : ""}>
      <th scope="row">${label}</th>${letters.split("/").map(letter => `<td dir="ltr">${letter.trim()}</td>`).join("")}
    </tr>`;
  return `
    <table class="k-figure-table is-scheme">
      <thead><tr><td></td><th scope="col">${copy.schemePerfect}</th><th scope="col">${copy.schemeMajor}</th><th scope="col">${copy.schemeMinor}</th></tr></thead>
      <tbody>${row(copy.schemeNational, copy.schemeNationalLetters, isNational)}${row(copy.schemeIntl, "P / M / m", !isNational)}</tbody>
    </table>`;
}

// ---------- Intervalle: Lexikon mit Schwingung ----------

/** Beide Töne als Welle, gestrichelte Linien an den Stellen, an denen ihre Berge zusammentreffen. upper/lower: Verhältnis, z. B. 3 und 2 */
function buildFigureWavePairSVG({ upper, lower, names, role }) {
  const x0 = 34;
  const width = KFIG_WIDTH - x0 - 4;
  const x = cycles => Number((x0 + cycles / SCALE_FIGURE_WAVE_CYCLES * width).toFixed(1));
  const wave = (cycles, midY, cls) => {
    const count = Math.ceil(cycles * 12);
    const points = Array.from({ length: count + 1 }, (_, i) => {
      const part = i / count;
      return `${(x0 + part * width).toFixed(1)} ${(midY - 12 * Math.cos(2 * Math.PI * cycles * part)).toFixed(1)}`;
    });
    return `<path class="kf-wave is-${cls}" d="M${points.join("L")}"/>`;
  };
  const meets = [];
  for (let c = 0; c <= SCALE_FIGURE_WAVE_CYCLES; c += lower) meets.push(c);
  return `<svg class="kf-svg kf-waves" viewBox="0 0 ${KFIG_WIDTH} 88" aria-hidden="true" focusable="false">` +
    meets.map(c => `<path class="kf-ghost" d="M${x(c)} 10V58"/>`).join("") +
    wave(SCALE_FIGURE_WAVE_CYCLES * upper / lower, 22, role) + wave(SCALE_FIGURE_WAVE_CYCLES, 70, "root") +
    meets.map(c => `<circle class="kf-meet" cx="${x(c)}" cy="10" r="3.5"/><circle class="kf-meet" cx="${x(c)}" cy="58" r="3.5"/>`).join("") +
    `<text class="kf-degree" x="13" y="26">${escapeHtml(names[1])}</text><text class="kf-degree" x="13" y="74">${escapeHtml(names[0])}</text></svg>`;
}

function getIntervalLexiconEntry(key) {
  return getLocalizedIntervalEncyclopedia().find(entry => entry.key === key);
}

function getIntervalLexiconNumber(key) {
  return key === "TT" ? 4 : Number(key.slice(1));
}

registerKnowledgeFigure("interval-lexicon", {
  stageFirst: true,
  initial: () => ({ interval: "P5" }),
  controls: () => {
    const all = getLocalizedIntervalEncyclopedia();
    return [
      ["pure", tr("Rein & Stabil", "Pure & Stable")], ["major", tr("Dur & Hell", "Major & Bright")],
      ["minor", tr("Moll & Warm", "Minor & Warm")], ["tension", tr("Spannung & Reibung", "Tension & Grit")]
    ].map(([category, label]) => ({
      key: "interval", label, showLabel: true, variant: "tiles",
      options: all.filter(entry => entry.category === category)
        .map(entry => ({ value: entry.key, label: entry.symbol, name: `${entry.symbol}: ${entry.name}`, ltr: true }))
    }));
  },
  stage: ({ interval }) => {
    const entry = getIntervalLexiconEntry(interval);
    const semi = entry.semitones;
    const number = getIntervalLexiconNumber(interval);
    const tones = [buildFigureRootTone(semi ? "" : entry.symbol), ...(semi ? [buildFigureIntervalTone(semi, number, entry.symbol)] : [])];
    const [upper, lower] = entry.ratio.match(/\d+/g).map(Number);
    return {
      html: buildFigureKeyboardSVG({
        low: 60, high: 74, tones, brackets: semi ? [{ from: 60, to: 60 + semi, label: formatFigureSemitones(semi) }] : []
      }) + buildFigureWavePairSVG({ upper, lower, names: [tones[0].name, tones[tones.length - 1].name], role: tones[tones.length - 1].role }),
      label: `${describeFigureKeyboard(tones)}. ${getIntervalsReferenceCopy().waveLabel.replace("{ratio}", entry.ratio)}`
    };
  },
  caption: ({ interval }) => {
    const entry = getIntervalLexiconEntry(interval);
    return `
      <span class="k-figure-heading">${entry.name}</span>
      <span class="k-figure-meta">${formatFigureSemitoneText(entry.semitones)} · ${tr("Frequenz", "Ratio")} <bdi dir="ltr">${entry.ratio}</bdi></span>
      <p>${entry.mood}</p>
      <p><strong>${tr("Physik:", "Acoustics:")}</strong> ${entry.physics}</p>
      <p><strong>${tr("Aufwärts:", "Ascending:")}</strong> ${entry.songsAsc}<br><strong>${tr("Abwärts:", "Descending:")}</strong> ${entry.songsDesc}</p>
      <details class="k-figure-more">
        <summary>${tf("Was bedeutet {ratio}?", "What does {ratio} mean?", { ratio: entry.ratio })}</summary>
        <p>${entry.ratioExplain}</p>
      </details>`;
  },
  actions: () => [
    { id: "asc", label: `▶ ${tr("Aufwärts", "Ascending")}` },
    { id: "desc", label: `▶ ${tr("Abwärts", "Descending")}` },
    { id: "harm", label: `▶ ${tr("Gleichzeitig", "Harmonic")}` }
  ],
  play: ({ interval }, id, mark) => {
    const semi = SCALE_FIGURE_INTERVALS.indexOf(interval);
    playKnowledgeInterval(semi, id || "asc", { onStep: step => mark(semi ? step : Math.min(step, 0)) });
  }
});

// ---------- Intervalle: Umkehrung ----------

registerKnowledgeFigure("interval-inversion", {
  initial: () => ({ interval: "M3" }),
  controls: () => [{
    key: "interval",
    label: tr("Intervall", "Interval"),
    variant: "tiles",
    options: SCALE_FIGURE_INTERVALS.slice(1, 7).map((key, i) => ({
      value: key, label: `${formatIntervalSymbol(key)} + ${formatIntervalSymbol(SCALE_FIGURE_INTERVALS[11 - i])}`, ltr: true
    }))
  }],
  stage: ({ interval }) => {
    const semi = SCALE_FIGURE_INTERVALS.indexOf(interval);
    const other = SCALE_FIGURE_INTERVALS[12 - semi];
    const tones = [
      buildFigureRootTone("1"), buildFigureIntervalTone(semi, getIntervalLexiconNumber(interval), ""),
      { ...buildFigureRootTone("8"), midi: 72, id: "octave" }
    ];
    const label = (key, n) => `${formatIntervalSymbol(key)}: ${n}`;
    return {
      html: buildFigureKeyboardSVG({
        low: 60, high: 72, tones, rows: 2, brackets: [
          { from: 60, to: 60 + semi, label: label(interval, semi) }, { from: 60 + semi, to: 72, label: label(other, 12 - semi) },
          { from: 60, to: 72, label: formatFigureSemitones(12), level: 1 }
        ]
      }),
      label: `${describeFigureKeyboard(tones)}. ${label(interval, semi)}, ${label(other, 12 - semi)}`
    };
  },
  caption: ({ interval }) => {
    const copy = getIntervalsReferenceCopy();
    const semi = SCALE_FIGURE_INTERVALS.indexOf(interval);
    const rule = interval === "TT" ? "tritone" : interval === "P4" ? "perfect" : "mixed";
    return `${fillFigureCopy(copy.invSum, {
      a: formatIntervalSymbol(interval), b: formatIntervalSymbol(SCALE_FIGURE_INTERVALS[12 - semi]), n: semi, m: 12 - semi
    })} ${copy.invRules[rule]}`;
  },
  actions: () => [{ id: "both", label: getIntervalsReferenceCopy().invPlay }],
  play: ({ interval }) => {
    const mid = 60 + SCALE_FIGURE_INTERVALS.indexOf(interval);
    playKnowledgeChordSequence(`60,${mid}|${mid},72`, 1000);
  }
});

function renderIntervalsReferenceHTML() {
  const copy = getIntervalsReferenceCopy();
  const scheme = ["P5", "M3", "m3"].map(key => formatIntervalSymbol(key)).join(" · ");
  return `
    <div class="knowledge-list">
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("sage", copy.nameTag, `<bdi dir="ltr">${scheme}</bdi>`, copy.nameTitle)}
        <p>${copy.nameLead}</p>
        ${renderKnowledgeFigureHTML("interval-names")}
        ${renderIntervalSchemeTableHTML(copy)}
        <p>${copy.schemeNote}</p>
      </article>
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("peach", copy.lexTag, '<bdi dir="ltr">3 : 2</bdi>', copy.lexTitle)}
        <p>${copy.lexLead}</p>
        ${renderKnowledgeFigureHTML("interval-lexicon")}
        <p>${copy.lexTuning}</p>
      </article>
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("lilac", copy.invTag, formatFigureSemitoneText(12), copy.invTitle)}
        <p>${copy.invLead}</p>
        ${renderKnowledgeFigureHTML("interval-inversion")}
      </article>
    </div>`;
}

// ---------- Solfège: Tonleiter-Treppe ----------

function formatFigureStepSize(semitones) {
  return { 1: "½", 2: "1", 3: "1½" }[semitones] || String(semitones / 2);
}

/**
 * Tonleiter als Treppe: eine Spalte je Stufe, die Stufenhöhe entspricht dem Abstand in Halbtönen.
 *   steps: [{ semitones, name, degree, role }], path: Spalten des Wegs in Spielreihenfolge, die erste ist die gewählte
 */
function buildFigureScaleStairsSVG({ steps, path }) {
  const colW = KFIG_WIDTH / steps.length;
  const stepH = 10;
  const top = 44;
  const bottom = top + steps[steps.length - 1].semitones * stepH + 30;
  const n = value => Number(value.toFixed(1));
  const x = col => n((col + 0.5) * colW);
  const tread = col => bottom - 30 - steps[col].semitones * stepH;
  const markY = col => tread(col) - 13;
  const bars = steps.map((step, col) => `<rect class="kf-stair${path.includes(col) ? " is-path" : ""}" x="${n(col * colW + 0.5)}" y="${tread(col)}" width="${n(colW - 1)}" height="${bottom - tread(col)}"/>` +
    (col ? `<text class="kf-line-text" x="${n(col * colW + 10)}" y="${n((tread(col) + tread(col - 1)) / 2 + 4)}">${formatFigureStepSize(step.semitones - steps[col - 1].semitones)}</text>` : "") +
    `<text class="kf-degree" x="${x(col)}" y="${bottom - 9}">${step.degree}</text>`).join("");
  const arrows = path.slice(1).map((to, i) => {
    const from = path[i];
    const [x1, y1, x2, y2] = [x(from), markY(from) - 13, x(to), markY(to) - 13];
    const dir = Math.sign(x2 - x1);
    const peak = Math.min(y1, y2) - 14;
    const angle = Math.atan2(y2 - peak, (x2 - x1) / 2);
    const wing = side => `${n(x2 - 7 * Math.cos(angle + side * 0.5))} ${n(y2 - 7 * Math.sin(angle + side * 0.5))}`;
    return `<path class="kf-route" d="M${n(x1 + dir * 3)} ${y1}Q${n((x1 + x2) / 2)} ${peak} ${x2} ${y2}M${wing(1)}L${x2} ${y2}L${wing(-1)}"/>`;
  }).join("");
  const marks = steps.map((step, col) => {
    const w = Math.max(26, step.name.length * 7 + 10);
    const at = path.indexOf(col);
    return `<g data-kf-tone="${col}" data-x="${x(col)}" data-y="${markY(col)}"${at < 0 ? "" : ` data-kf-step="${at}"`}><g>` +
      `<rect class="kf-mark is-${step.role}${at === 0 ? " is-chosen" : ""}" x="${n(x(col) - w / 2)}" y="${markY(col) - 11}" width="${w}" height="22" rx="11"/>` +
      `<text class="kf-mark-text is-${step.role}" x="${x(col)}" y="${markY(col) + 4}">${escapeHtml(step.name)}</text></g></g>`;
  }).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${bottom}" aria-hidden="true" focusable="false">${bars}${arrows}${marks}</svg>`;
}

function getSolfegeFigureEntries(tonality) {
  return tonality === "minor" ? getLocalizedSolfegeMinorSteps() : getLocalizedSolfegeSteps();
}

/** Acht Spalten der Treppe, die achte ist das hohe Do. */
function getSolfegeFigureSteps(tonality) {
  const entries = getSolfegeFigureEntries(tonality);
  return [...entries, { ...entries[0], semitones: 12 }].map((entry, i) => {
    const degree = `${["Me", "Le", "Te"].includes(entry.syllable) ? "♭" : ""}${i + 1}`;
    return { semitones: entry.semitones, name: getSolfegeSyllableName(entry.syllable, tonality), degree, role: getFigureToneRole(degree) };
  });
}

registerKnowledgeFigure("solfege-steps", {
  initial: () => ({ tonality: knowledgeSolfegeTonality, degree: 4 }),
  select: figState => { knowledgeSolfegeTonality = figState.tonality; },
  controls: ({ tonality }) => [{
    key: "tonality",
    label: tr("Tonart", "Key"),
    options: [{ value: "major", label: tr("Dur", "Major") }, { value: "minor", label: tr("Moll", "Minor") }]
  }, {
    key: "degree",
    label: tr("Stufe", "Degree"),
    variant: "degrees",
    options: getSolfegeFigureSteps(tonality).slice(0, 7).map((step, i) => ({ value: i, label: step.name, cls: "is-plain", ltr: true }))
  }],
  stage: ({ tonality, degree }) => {
    const steps = getSolfegeFigureSteps(tonality);
    const entry = getSolfegeFigureEntries(tonality)[degree];
    const path = entry.resolvePath.map(semi => steps.findIndex(step => step.semitones === semi));
    return { html: buildFigureScaleStairsSVG({ steps, path }), label: entry.resolveDesc };
  },
  caption: ({ tonality, degree }) => {
    const entry = getSolfegeFigureEntries(tonality)[degree];
    return `
      <span class="k-figure-heading">${getSolfegeSyllableName(entry.syllable, tonality)}: ${entry.character}</span>
      <span class="k-figure-meta">${entry.degree}</span>
      <p>${entry.desc}</p>
      ${tonality === "minor" ? `<p>${getSolfegeReferenceCopy().minorNote}</p>` : ""}`;
  },
  actions: ({ tonality, degree }) => [{
    id: "cadence",
    label: `▶ ${tf("Kadenz + „{s}“ + Auflösung hören", "Cadence + “{s}” + Resolution", {
      s: getSolfegeSyllableName(getSolfegeFigureEntries(tonality)[degree].syllable, tonality)
    })}`
  }],
  play: ({ tonality, degree }, id, mark) => {
    const { semitones, resolvePath } = getSolfegeFigureEntries(tonality)[degree];
    const isMinor = tonality === "minor";
    if (id) playKnowledgeSolfegeStep({ semitones, resolvePath, isMinor, onStep: mark });
    else playKnowledgeChordSequence([`48:60,${isMinor ? 63 : 64},67`, ...resolvePath.map(semi => 60 + semi)].join("|"), 640, step => mark(step - 1));
  }
});

// ---------- Solfège: Do wandert ----------

const SOLFEGE_FIGURE_ROOTS = Object.freeze([[60, 0], [62, 1], [65, 3]]);

registerKnowledgeFigure("solfege-movable", {
  initial: () => ({ root: 0 }),
  controls: () => [{
    key: "root",
    label: getSolfegeReferenceCopy().moveKeyLabel,
    options: SOLFEGE_FIGURE_ROOTS.map(([midi, letter], value) => ({
      value, label: `${getSolfegeSyllableName("Do", "major")} = ${formatFigureToneName(midi, letter)}`, ltr: true
    }))
  }],
  stage: ({ root }) => {
    const [rootMidi, rootLetter] = SOLFEGE_FIGURE_ROOTS[root];
    const tones = getSolfegeFigureSteps("major").map((step, i) => ({
      midi: rootMidi + step.semitones, name: step.name, role: step.role, degree: formatFigureToneName(rootMidi + step.semitones, rootLetter + i)
    }));
    // Im Bild steht nur der Name des Grundtons, sonst stoßen „Fis“ und „G“ aneinander
    const drawn = tones.map((tone, i) => i % 7 ? { ...tone, degree: "" } : tone);
    return { html: buildFigureKeyboardSVG({ low: 60, high: 77, tones: drawn, rows: 0 }), label: describeFigureKeyboard(tones) };
  },
  caption: ({ root }) => getSolfegeReferenceCopy().moveCaption.replace("{note}", formatFigureToneName(...SOLFEGE_FIGURE_ROOTS[root])),
  actions: () => [{ id: "scale", label: getSolfegeReferenceCopy().movePlay }],
  play: ({ root }, id, mark) => {
    const [rootMidi] = SOLFEGE_FIGURE_ROOTS[root];
    playKnowledgeScale(SCALE_FIGURE_C_MAJOR.map(semi => midiToNote(rootMidi + semi)), { bassNote: midiToNote(rootMidi - 12), onStep: mark });
  }
});

function renderSolfegeReferenceHTML() {
  const copy = getSolfegeReferenceCopy();
  const range = `<bdi dir="ltr">${getSolfegeSyllableName("Do", "major")} – ${getSolfegeSyllableName("Ti", "major")}</bdi>`;
  return `
    <div class="knowledge-list">
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("sage", copy.stepsTag, range, copy.stepsTitle)}
        <p>${copy.stepsLead}</p>
        ${renderKnowledgeFigureHTML("solfege-steps")}
        <p>${copy.stepsListen}</p>
      </article>
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("peach", copy.moveTag, SOLFEGE_FIGURE_ROOTS.map(root => formatFigureToneName(...root)).join(" · "), copy.moveTitle)}
        <p>${copy.moveLead}</p>
        ${renderKnowledgeFigureHTML("solfege-movable")}
      </article>
    </div>`;
}

// ---------- Modi ----------

function getModeFigureEntry(id) {
  return getLocalizedModesEncyclopedia().find(mode => mode.id === id);
}

/** Name ohne Zusatz in Klammern: „Äolisch (Natürliches Moll)“ wird „Äolisch“. */
function getModeFigureName(id) {
  return getModeFigureEntry(id).name.replace(/\s*[(（].*$/, "");
}

function getModeFigureDegrees(id) {
  return getModeFigureEntry(id).formula.match(/[♭♯]?\d/g);
}

/** Klammern mit der Schrittgröße zwischen benachbarten Tönen. only = nur diese Größe in Halbtönen */
function buildFigureStepBrackets(midis, only = 0) {
  return midis.slice(1).map((midi, i) => ({ from: midis[i], to: midi, label: formatFigureStepSize(midi - midis[i]) }))
    .filter(({ from, to }) => !only || to - from === only);
}

registerKnowledgeFigure("mode-relative", {
  initial: () => ({ start: 1 }),
  controls: () => [{
    key: "start",
    label: getModesReferenceCopy().relStart,
    variant: "degrees",
    options: MODE_FIGURE_STARTS.map(([id, cls], value) => {
      const note = formatFigureToneName(60 + SCALE_FIGURE_C_MAJOR[value], value);
      return { value, label: note, name: `${note}: ${getModeFigureName(id)}`, cls, ltr: true };
    })
  }],
  stage: ({ start }) => {
    const tones = getModeFigureScale(start).map((midi, i) => ({
      midi, degree: String(i + 1), role: i % 7 ? "color" : "root", name: formatFigureToneName(midi, Number(start) + i)
    }));
    return {
      html: buildFigureKeyboardSVG({ low: 60, high: 83, tones, brackets: buildFigureStepBrackets(tones.map(tone => tone.midi), 1) }),
      label: describeFigureKeyboard(tones)
    };
  },
  caption: ({ start }) => {
    const scale = getModeFigureScale(start);
    const [a, b] = scale.slice(1).map((midi, i) => midi - scale[i] === 1 ? `${i + 1}–${i + 2}` : "").filter(Boolean);
    return fillFigureCopy(getModesReferenceCopy().relCaption, {
      root: formatFigureToneName(scale[0], Number(start)), mode: getModeFigureEntry(MODE_FIGURE_STARTS[start][0]).name, a, b
    });
  },
  actions: () => [{ id: "scale", label: getModesReferenceCopy().btnScale }],
  play: ({ start }, id, mark) => {
    const scale = getModeFigureScale(start);
    playKnowledgeScale(scale.map(midiToNote), { bassNote: midiToNote(scale[0] - 12), onStep: mark });
  }
});

/** Acht weiße Tasten ab dem Startton (0 = C … 6 = H). */
function getModeFigureScale(start) {
  return Array.from({ length: 8 }, (_, i) => {
    const step = Number(start) + i;
    return 60 + SCALE_FIGURE_C_MAJOR[step % 7] + (step >= 7 ? 12 : 0);
  });
}

function renderModeBrightnessTableHTML() {
  return `
    <table class="k-figure-table is-recipe is-brightness" dir="ltr">
      <tbody>${MODE_FIGURE_ORDER.map(id => {
        const degrees = getModeFigureDegrees(id);
        return `
        <tr>
          <th scope="row"><button type="button" class="btn-tool" data-play-mode-scale="${id}"><span dir="auto">${getModeFigureName(id)}</span></button></th>
          ${MODE_FIGURE_FIFTHS.map(number => {
            const degree = degrees[number - 1];
            const shift = degree.startsWith("♭") ? " is-lowered" : degree.startsWith("♯") ? " is-raised" : "";
            return `<td>${shift ? `<span class="k-figure-dot${shift}">${degree}</span>` : degree}</td>`;
          }).join("")}
        </tr>`;
      }).join("")}</tbody>
    </table>`;
}

registerKnowledgeFigure("mode-lexicon", {
  stageFirst: true,
  initial: () => ({ mode: "dorian" }),
  controls: () => {
    const all = getLocalizedModesEncyclopedia();
    return ["major", "minor", "variant"].map(family => {
      const modes = all.filter(mode => mode.family === family);
      return {
        key: "mode", label: modes[0].familyLabel, showLabel: true, variant: "tiles",
        options: modes.map(mode => ({ value: mode.id, label: getModeFigureName(mode.id), cls: "is-wide" }))
      };
    });
  },
  stage: ({ mode }) => {
    const midis = parseKnowledgeNoteList(getModeFigureEntry(mode).notes).map(noteToMidi);
    const degrees = [...getModeFigureDegrees(mode), "8"];
    const tones = midis.map((midi, i) => ({
      midi, degree: degrees[i], name: formatFigureToneName(midi, i),
      role: i % 7 ? MODE_FIGURE_COLOR_DEGREES[mode].includes(degrees[i]) ? "seventh" : "color" : "root"
    }));
    return {
      html: buildFigureKeyboardSVG({ low: 60, high: 72, tones, brackets: buildFigureStepBrackets(midis) }),
      label: describeFigureKeyboard(tones)
    };
  },
  caption: ({ mode }) => {
    const entry = getModeFigureEntry(mode);
    return `
      <span class="k-figure-heading">${entry.name}</span>
      <span class="k-figure-meta">${entry.brightness}<br>${entry.stammton}</span>
      <p><strong>${getModesReferenceCopy().charNote}</strong> ${entry.charNote}</p>
      <p>${entry.desc}</p>
      <p>${entry.usage}</p>`;
  },
  actions: ({ mode }) => {
    const copy = getModesReferenceCopy();
    return [{ id: "scale", label: copy.btnScale }, { id: "vamp", label: copy.btnVamp.replace("{chords}", getModeFigureEntry(mode).vamp) }];
  },
  play: ({ mode }, id, mark) => {
    const entry = getModeFigureEntry(mode);
    if (id === "vamp") playKnowledgeModeVamp(entry);
    else playKnowledgeScale(parseKnowledgeNoteList(entry.notes), { onStep: mark });
  }
});

// ---------- Modi: Akkordpendel ----------

/** Vier Akkorde (hin und her zweimal) als Spalten der Stimmenlinien. */
function getModeVampColumns(mode, bass) {
  const { chords, roots, minor, color } = MODE_FIGURE_VAMPS[mode];
  const home = formatFigureToneName(...roots[0]);
  return [0, 1, 0, 1].map(i => ({
    label: `${formatFigureToneName(...roots[i])}${minor[i] ? "m" : ""}${i && bass === "hold" ? `/${home}` : ""}`,
    tones: chords[i].map(([midi, letter]) => ({
      midi, name: formatFigureToneName(midi, letter), role: i && midi === color ? "seventh" : "voice"
    }))
  }));
}

registerKnowledgeFigure("mode-vamp", {
  initial: () => ({ mode: "dorian", bass: "move" }),
  controls: () => {
    const copy = getModesReferenceCopy();
    return [{
      key: "mode", label: copy.vampMode, options: Object.keys(MODE_FIGURE_VAMPS).map(value => ({ value, label: getModeFigureName(value) }))
    }, {
      key: "bass", label: copy.vampBass,
      options: [{ value: "move", label: copy.vampBassMoves }, { value: "hold", label: copy.vampBassHolds }]
    }];
  },
  stage: ({ mode, bass }) => {
    const columns = getModeVampColumns(mode, bass);
    return {
      html: buildFigureVoiceLinesSVG({ columns, low: 58, high: 69 }),
      label: columns.slice(0, 2).map(col => `${col.label} (${col.tones.map(tone => tone.name).join(" ")})`).join(", ")
    };
  },
  caption: ({ mode, bass }) => {
    const copy = getModesReferenceCopy();
    const { color, chords } = MODE_FIGURE_VAMPS[mode];
    const note = formatFigureToneName(...chords[1].find(([midi]) => midi === color));
    return fillFigureCopy(copy.vampCaption, { mode: getModeFigureName(mode), note, degree: MODE_FIGURE_COLOR_DEGREES[mode][0] }) +
      (bass === "hold" ? `<br>${copy.vampHoldNote}` : "");
  },
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: ({ mode, bass }, id, mark) => playKnowledgeChordSequence(getModeVampSound(mode, bass), 900, mark)
});

function getModeVampSound(mode, bass) {
  const { chords, roots } = MODE_FIGURE_VAMPS[mode];
  return [0, 1, 0, 1].map(i => `${bass === "hold" ? roots[0][0] : roots[i][0]}:${chords[i].map(([midi]) => midi).join(",")}`).join("|");
}

function renderModesReferenceHTML() {
  const copy = getModesReferenceCopy();
  return `
    <div class="knowledge-list">
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("peach", copy.relTag, copy.relChip, copy.relTitle)}
        <p>${copy.relLead}</p>
        ${renderKnowledgeFigureHTML("mode-relative")}
        <p>${copy.relAfter}</p>
      </article>
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("sage", copy.brightTag, copy.brightChip, copy.brightTitle)}
        <p>${copy.brightLead}</p>
        ${renderModeBrightnessTableHTML()}
      </article>
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("lilac", copy.lexTag, formatFigureToneName(60, 0), copy.lexTitle)}
        <p>${copy.lexLead}</p>
        ${renderKnowledgeFigureHTML("mode-lexicon")}
      </article>
      <article class="knowledge-card">
        ${renderScaleFigureCardHead("peach", copy.vampTag, copy.vampChip, copy.vampTitle)}
        <p>${copy.vampLead}</p>
        ${renderKnowledgeFigureHTML("mode-vamp")}
        <p>${copy.vampTrap}</p>
      </article>
    </div>`;
}
