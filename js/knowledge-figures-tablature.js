// Lauscher – Grafiken im Wissen „Tabulatur“: Tab und Griffbrett nebeneinander, Rhythmus, Spielzeichen, Stimmung und Kapodaster.
// Bausteine und Rahmen: js/knowledge-figures.js, Zeitraster: js/knowledge-figures-rhythm.js. Tab-Bild, Klang und
// Tonhöhenverlauf: js/tablature.js, Beispiele: TABLATURE_EXAMPLES (knowledge.js), Texte: knowledge/copy/tablature.js.
"use strict";

const TAB_FIGURE_SIGNS = Object.freeze({
  hammer: "5h7", pull: "7p5", slide: "5/7 · 7\\5", bend: "7b8", vibrato: "7~", palm: "PM---", mute: "x"
});
const TAB_FIGURE_FRETS = 5;
const TAB_FIGURE_NECK = Object.freeze({ nut: 46, right: KFIG_WIDTH - 4, top: 12, gap: 15 });
const TAB_FIGURE_BEND_PX = 19; // ein Halbton im Tonhöhenverlauf

/** Ein Schlag aus [[Saite, Bund], …] */
function getTabFigureBeat(notes) {
  return { notes: notes.map(([s, f]) => ({ s, f })) };
}
const TAB_FIGURE_NUMBERS = Object.freeze({
  three: [getTabFigureBeat([[1, 3]])],
  open: [getTabFigureBeat([[1, 0]])],
  muted: [getTabFigureBeat([[1, "x"]])]
});
// Derselbe Klang (G, D, G), in Drop D eine Zahl für alle drei Saiten
const TAB_FIGURE_TUNINGS = Object.freeze({
  standard: [getTabFigureBeat([[0, 3], [1, 5], [2, 5]])],
  dropD: [getTabFigureBeat([[0, 5], [1, 5], [2, 5]])]
});
const TAB_FIGURE_CAPO = Object.freeze({ none: 0, fret2: 2 });

// ---------- Baustein: Griffbrett ----------

/**
 * Griffbrett mit der hohen Saite oben, also in derselben Richtung wie der Tab darunter oder darüber.
 *   beats:  Schläge wie im Tab. Jede Stelle bekommt einen Punkt, der klingende Schlag einen Ring.
 *   capo:   Bund des Kapodasters, die Zahlen der Schläge zählen ab dort
 *   marked: Index einer hervorgehobenen Saite
 */
function buildTabNeckSVG(beats, names, { capo = 0, marked = -1 } = {}) {
  const n = value => Number(value.toFixed(1));
  const { nut, right, top, gap } = TAB_FIGURE_NECK;
  const fretW = (right - nut) / TAB_FIGURE_FRETS;
  const last = names.length - 1;
  const bottom = top + last * gap;
  const y = s => top + (last - s) * gap;
  const x = f => f ? nut + (f - 0.5) * fretW : nut - 12;
  const spot = ({ s, f }) => {
    if (f === "x") return { s, x: nut + 2.5 * fretW, isMuted: true };
    return { s, x: f ? x(f + capo) : capo ? nut + capo * fretW - 9 : x(0), isOpen: f === 0 };
  };

  const board = `<rect class="kf-neck" x="${nut}" y="${top - 8}" width="${right - nut}" height="${bottom - top + 16}"/>` +
    Array.from({ length: TAB_FIGURE_FRETS }, (_, i) => `<path class="kf-beat-line" d="M${n(nut + (i + 1) * fretW)} ${top - 8}V${bottom + 8}"/>`).join("") +
    `<path class="kf-neck-nut" d="M${nut} ${top - 8}V${bottom + 8}"/>`;
  const strings = names.map((name, s) =>
    `<path class="kf-neck-string${s === marked ? " is-marked" : ""}" d="M${nut - 22} ${y(s)}H${right}" stroke-width="${n(2.6 - s * (1.8 / last))}"/>` +
    `<text class="kf-row-label" x="2" y="${y(s) + 4}">${escapeHtml(name)}</text>`).join("");
  const frets = Array.from({ length: TAB_FIGURE_FRETS }, (_, i) =>
    `<text class="kf-line-text" x="${n(x(i + 1))}" y="${bottom + 23}">${i + 1}</text>`).join("");
  const capoBar = capo ? `<rect class="kf-neck-capo" x="${n(nut + (capo - 1) * fretW + fretW / 2 - 5)}" y="${top - 11}" width="10" height="${bottom - top + 22}" rx="5"/>` : "";

  const seen = new Set();
  const dots = beats.flatMap(beat => beat.notes).filter(({ s, f }) => !seen.has(`${s}:${f}`) && seen.add(`${s}:${f}`)).map(note => {
    const { s, x: cx, isOpen, isMuted } = spot(note);
    if (isMuted) return `<path class="kf-neck-muted" d="M${n(cx - 5)} ${y(s) - 5}l10 10m0-10l-10 10"/>`;
    return `<circle class="kf-neck-dot${isOpen ? " is-open" : ""}" cx="${n(cx)}" cy="${y(s)}" r="${isOpen ? 5 : 6.5}"/>`;
  }).join("");
  const rings = beats.map((beat, i) => `<g data-kf-step="${i}">${beat.notes.map(note =>
    `<circle class="kf-neck-ring" cx="${n(spot(note).x)}" cy="${y(note.s)}" r="9.5"/>`).join("")}</g>`).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${bottom + 28}" aria-hidden="true" focusable="false">${board}${strings}${frets}${capoBar}${dots}${rings}</svg>`;
}

/** Tab im Maß der Grafiken, jeder Schlag ist ein Schritt für die Hervorhebung */
function buildTabFigureSVG(beats, names, options = {}) {
  return buildTabSVG(beats, { strings: names.length, names, width: KFIG_WIDTH, gap: 13, digit: 14, nameWidth: 18, ...options })
    .replace(/data-tab-beat="(\d+)"/g, 'data-kf-step="$1"');
}

function getTabFigureStage(beats, names, { tab = {}, neck = {}, note = "" } = {}) {
  return {
    html: buildTabFigureSVG(beats, names, tab) + buildTabNeckSVG(beats, names, neck),
    label: `${tr("Tabulatur", "Tablature")}${note ? `, ${note}` : ""}: ${describeTab(beats, names, tab)}`
  };
}

function playTabFigure(beats, mark, options = {}) {
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  playTab(beats, { ...options, onBeat: mark });
}

// ---------- 1. Linien und Saiten ----------

registerKnowledgeFigure("tab-strings", {
  stageFirst: true,
  initial: () => ({ string: 5 }),
  controls: () => [{
    key: "string",
    label: tr("Saite", "String"),
    options: getTabStringNames("guitar").map((name, s) => ({
      value: s, label: name, name: tf("Saite {n} ({name})", "String {n} ({name})", { n: 6 - s, name }), ltr: true
    })).reverse()
  }],
  stage: ({ string }) => getTabFigureStage([getTabFigureBeat([[Number(string), 0]])], getTabStringNames("guitar"), { neck: { marked: Number(string) } }),
  caption: ({ string }) => {
    const copy = getLocalizedTablatureReferenceCopy();
    const s = Number(string);
    const text = copy.sec1Line.replace("{name}", getTabStringNames("guitar")[s]).replaceAll("{n}", 6 - s);
    return `${text}${s === 0 ? ` ${copy.sec1Low}` : s === 5 ? ` ${copy.sec1High}` : ""}`;
  },
  play: ({ string }, id, mark) => playTabFigure([getTabFigureBeat([[Number(string), 0]])], mark, { bpm: 50 })
});

// ---------- 2. Zahlen lesen ----------

/** Einzelne Zahlen auf der A-Saite, danach der C-Dur-Akkord Ton für Ton und auf einmal */
function getTabFigureNumberBeats(kind) {
  const { beats } = TABLATURE_EXAMPLES.chord;
  return TAB_FIGURE_NUMBERS[kind] || (kind === "row" ? beats.slice(0, 5).map(({ notes }) => ({ notes })) : beats.slice(5));
}

registerKnowledgeFigure("tab-numbers", {
  initial: () => ({ kind: "three" }),
  controls: () => {
    const copy = getLocalizedTablatureReferenceCopy();
    return [{
      key: "kind",
      label: tr("Was im Tab steht", "What the tab shows"),
      variant: "words",
      options: [
        { value: "three", label: "3" }, { value: "open", label: "0" }, { value: "muted", label: "x" },
        { value: "row", label: copy.sec1BtnSeq }, { value: "stack", label: copy.sec1BtnAll }
      ]
    }];
  },
  stage: ({ kind }) => getTabFigureStage(getTabFigureNumberBeats(kind), getTabStringNames("guitar")),
  caption: ({ kind }) => {
    const points = getLocalizedTablatureReferenceCopy().sec2Points;
    return { three: points[0], open: points[1], muted: points[2], row: points[3], stack: `${points[3]} ${points[4]}` }[kind];
  },
  actions: getFigureListenAction,
  play: ({ kind }, id, mark) => playTabFigure(getTabFigureNumberBeats(kind), mark, {
    bpm: kind === "row" ? TABLATURE_EXAMPLES.chord.bpm : 60, letRing: true
  })
});

[["tab-riff", "riff", "sec2FigText"], ["tab-bass", "bass", "sec7FigText"]].forEach(([id, key, textKey]) => {
  const instrument = key === "bass" ? "bass" : "guitar";
  registerKnowledgeFigure(id, {
    stage: () => getTabFigureStage(TABLATURE_EXAMPLES[key].beats, getTabStringNames(instrument)),
    caption: () => getLocalizedTablatureReferenceCopy()[textKey],
    actions: getFigureListenAction,
    play: (figState, action, mark) => playTabFigure(TABLATURE_EXAMPLES[key].beats, mark, TABLATURE_EXAMPLES[key])
  });
});

// ---------- 4. Rhythmus ----------

/** Dauer jedes Schlags in Vierteln */
function getTabFigureBars(beats) {
  let at = 0;
  return beats.map((beat, step) => {
    const bar = { at, len: (beat.dur || TAB_QUARTER) / TAB_QUARTER, text: String(beat.notes[0].f), cls: "is-plain", step };
    at += bar.len;
    return bar;
  });
}

registerKnowledgeFigure("tab-rhythm", {
  initial: () => ({ version: "none" }),
  controls: () => {
    const copy = getLocalizedTablatureReferenceCopy();
    return [{
      key: "version",
      label: tr("Rhythmus", "Rhythm"),
      options: [
        { value: "none", label: tr("Ohne Rhythmus", "No rhythm") },
        { value: "rhythmA", label: copy.sec4ATitle }, { value: "rhythmB", label: copy.sec4BTitle }
      ]
    }];
  },
  stage: ({ version }) => {
    const isOpen = version === "none";
    const names = getTabStringNames("guitar");
    const beats = isOpen ? TABLATURE_EXAMPLES.rhythmA.beats.map(({ notes }) => ({ notes })) : TABLATURE_EXAMPLES[version].beats;
    return {
      html: buildTabFigureSVG(beats, names, { rhythm: !isOpen }) + buildFigureBeatGridSVG({
        beats: 4, edge: 8, rowH: 30,
        rows: [{ bars: isOpen ? [] : getTabFigureBars(beats) }],
        counts: [0, 1, 2, 3].map(beat => ({ at: beat, label: String(beat + 1) }))
      }),
      label: `${tr("Tabulatur", "Tablature")}: ${describeTab(beats, names, { rhythm: !isOpen })}`
    };
  },
  caption: ({ version }) => {
    const copy = getLocalizedTablatureReferenceCopy();
    return { none: copy.sec4Points[0], rhythmA: copy.sec4AText, rhythmB: copy.sec4BText }[version];
  },
  actions: ({ version }) => version === "none" ? [] : getFigureListenAction(),
  play: ({ version }, id, mark) => {
    if (version === "none") audioEngine.stopPlayback();
    else playTabFigure(TABLATURE_EXAMPLES[version].beats, mark, TABLATURE_EXAMPLES[version]);
  }
});

registerKnowledgeFigure("tab-legend", {
  stage: () => {
    const { beats } = TABLATURE_EXAMPLES.legend;
    const names = getTabStringNames("guitar");
    return {
      html: buildTabFigureSVG(beats, names, { rhythm: true }),
      label: `${tr("Tabulatur", "Tablature")}: ${describeTab(beats, names, { rhythm: true })}`
    };
  },
  caption: () => getLocalizedTablatureReferenceCopy().sec4LegendText
});

// ---------- 5. Spielzeichen ----------

/** Beginn jedes Schlags und Ende des Beispiels in Sekunden, wie in playTab */
function getTabFigureTimes({ beats, bpm }) {
  const tickSec = 60 / bpm / TAB_QUARTER;
  let endSec = 0;
  const starts = beats.map(beat => {
    const start = endSec;
    endSec += (beat.dur || TAB_QUARTER) * tickSec;
    return start;
  });
  return { starts, endSec };
}

/**
 * Tonhöhe über der Zeit, aus demselben Plan wie der Klang (planTabHits). Linien stehen für Bünde, Punkte für jedes
 * Zupfen. Wo kein Punkt steht, klingt die Saite weiter.
 */
function buildTabSignCurveSVG(example) {
  const n = value => Number(value.toFixed(1));
  const { starts, endSec } = getTabFigureTimes(example);
  const hits = planTabHits(example.beats, starts, endSec, TAB_INSTRUMENTS.guitar, false);
  const frets = example.beats.flatMap(beat => beat.notes.map(({ f }) => f)).filter(f => f !== "x");
  const openMidi = TAB_INSTRUMENTS.guitar.strings[example.beats[0].notes[0].s];
  const base = frets.length ? Math.min(...frets) : 0;
  const tops = hits.flatMap(hit => (hit.env.pitch || [[0, 0]]).map(([, semis]) => hit.midis[0] - openMidi + semis));
  const levels = frets.length ? Math.max(0, Math.ceil(Math.max(...tops) - base - 0.05)) : 0;
  const left = 30;
  const x = sec => left + 8 + sec / endSec * (KFIG_WIDTH - left - 16);
  const y = fret => 24 + (2 - (fret - base)) * TAB_FIGURE_BEND_PX;
  const grid = frets.length ? Array.from({ length: levels + 1 }, (_, i) =>
    `<path class="kf-beat-line" d="M${left} ${y(base + i)}H${KFIG_WIDTH}"/><text class="kf-line-text" x="14" y="${y(base + i) + 4}">${base + i}</text>`).join("") : "";
  // x auf mehreren Saiten ist ein Schlag, also ein Kreuz
  const lines = (frets.length ? hits : hits.slice(0, 1)).map(hit => {
    const at = x(hit.atSec);
    if (!frets.length) return `<path class="kf-neck-muted" d="M${n(at - 5)} ${y(base) - 5}l10 10m0-10l-10 10"/>`;
    const fret = hit.midis[0] - openMidi;
    const stop = Math.min(endSec, hit.atSec + hit.durSec);
    const points = (hit.env.pitch || [[0, 0]]).filter(([sec]) => hit.atSec + sec <= stop);
    const end = points[points.length - 1][1];
    return `<path class="kf-pitch" d="${points.map(([sec, semis], i) => `${i ? "L" : "M"}${n(x(hit.atSec + sec))} ${n(y(fret + semis))}`).join("")}L${n(x(stop))} ${n(y(fret + end))}"/>` +
      `<circle class="kf-hit is-accent" cx="${n(at)}" cy="${y(fret)}" r="5.5"/>`;
  }).join("");
  const title = frets.length ? tr("Klang: Höhe in Bünden, Punkt = gezupft", "Sound: pitch in frets, dot = plucked") : tr("Klang: nur ein Klick", "Sound: just a click");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${y(base) + 12}" aria-hidden="true" focusable="false">` +
    `<text class="kf-row-label is-lane" x="4" y="10">${escapeHtml(title)}</text>${grid}${lines}</svg>`;
}

function getTabFigureSignInfo(sign) {
  const copy = getLocalizedTablatureReferenceCopy();
  return {
    hammer: ["Hammer-on", copy.sec5Hammer], pull: ["Pull-off", copy.sec5Pull], slide: ["Slide", copy.sec5Slide],
    bend: ["Bending", copy.sec5Bend], vibrato: ["Vibrato", copy.sec5Vibrato], palm: ["Palm Mute", copy.sec5Palm],
    mute: [copy.sec5MuteName, copy.sec5Mute]
  }[sign];
}

registerKnowledgeFigure("tab-signs", {
  stageFirst: true,
  initial: () => ({ sign: "hammer" }),
  controls: () => [{
    key: "sign",
    label: tr("Spielzeichen", "Playing symbol"),
    variant: "words",
    options: Object.entries(TAB_FIGURE_SIGNS).map(([sign, ascii]) => ({ value: sign, label: getTabFigureSignInfo(sign)[0], sub: ascii }))
  }],
  stage: ({ sign }) => {
    const example = TABLATURE_EXAMPLES.signs[sign];
    return {
      html: buildTabFigureSVG(example.beats, getTabStringNames("guitar"), { signRoom: true, lead: 50, tail: 80 }) + buildTabSignCurveSVG(example),
      label: `${getTabFigureSignInfo(sign)[0]}: ${describeTab(example.beats, getTabStringNames("guitar"))}`
    };
  },
  caption: ({ sign }) => {
    const [name, text] = getTabFigureSignInfo(sign);
    return `<span class="k-figure-heading">${name} <code dir="ltr">${TAB_FIGURE_SIGNS[sign]}</code></span><p>${text}</p>`;
  },
  actions: getFigureListenAction,
  play: ({ sign }, id, mark) => playTabFigure(TABLATURE_EXAMPLES.signs[sign].beats, mark, TABLATURE_EXAMPLES.signs[sign])
});

// ---------- 6. Stimmung und Kapodaster ----------

registerKnowledgeFigure("tab-tuning", {
  initial: () => ({ tuning: "standard" }),
  controls: () => [{
    key: "tuning",
    label: tr("Stimmung", "Tuning"),
    options: [{ value: "standard", label: tr("Standard", "Standard") }, { value: "dropD", label: "Drop D" }]
  }],
  stage: ({ tuning }) => {
    const names = getTabStringNames("guitar");
    return getTabFigureStage(TAB_FIGURE_TUNINGS[tuning], tuning === "dropD" ? [names[2], ...names.slice(1)] : names, {
      neck: { marked: tuning === "dropD" ? 0 : -1 }
    });
  },
  caption: ({ tuning }) => {
    const copy = getLocalizedTablatureReferenceCopy();
    return tuning === "dropD" ? `${copy.sec6FigText} ${copy.sec6Same}` : copy.sec6Standard;
  },
  actions: getFigureListenAction,
  // Beide Griffe klingen gleich, gespielt wird der in Standardstimmung
  play: (figState, id, mark) => playTabFigure(TAB_FIGURE_TUNINGS.standard, mark, { bpm: 50 })
});

registerKnowledgeFigure("tab-capo", {
  initial: () => ({ capo: "none" }),
  controls: () => [{
    key: "capo",
    label: tr("Kapodaster", "Capo"),
    options: [{ value: "none", label: tr("Ohne Kapo", "No capo") }, { value: "fret2", label: tr("Kapo im 2. Bund", "Capo at fret 2") }]
  }],
  stage: ({ capo }) => getTabFigureStage(TABLATURE_EXAMPLES.riff.beats, getTabStringNames("guitar"), {
    neck: { capo: TAB_FIGURE_CAPO[capo] }, note: capo === "none" ? "" : tr("Kapo im 2. Bund", "Capo at fret 2")
  }),
  caption: ({ capo }) => {
    const copy = getLocalizedTablatureReferenceCopy();
    return capo === "none" ? copy.sec6NoCapo : copy.sec6Points.join(" ");
  },
  actions: getFigureListenAction,
  play: ({ capo }, id, mark) => playTabFigure(
    TABLATURE_EXAMPLES.riff.beats.map(beat => ({ ...beat, notes: beat.notes.map(({ s, f }) => ({ s, f: f + TAB_FIGURE_CAPO[capo] })) })),
    mark, { bpm: TABLATURE_EXAMPLES.riff.bpm }
  )
});
