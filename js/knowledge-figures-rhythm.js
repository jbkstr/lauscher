// Lauscher – Grafiken im Wissen „Rhythmus & Takte“: Taktarten, Notenwerte, Punktierung, Grooves und 3 gegen 2.
// Bausteine und Rahmen: js/knowledge-figures.js. Texte: knowledge/copy/rhythm.js. Bild und Klang kommen aus denselben
// Mustern (RHYTHM_KNOWLEDGE_PATTERNS), damit sie nie auseinanderlaufen.
"use strict";

const RHYTHM_FIGURE_METERS = Object.freeze({ "4-4": [4], "3-4": [3], "6-8": [3, 3], "5-4": [3, 2] });

// Teile je Schlag, unter 1 klingt der Ton über mehrere Schläge
const RHYTHM_FIGURE_VALUES = Object.freeze({ whole: 0.25, half: 0.5, quarter: 1, eighth: 2, triplet: 3, sixteenth: 4 });
const RHYTHM_FIGURE_BEAT_MS = 600;

// accents: [Instrument, Zeit in ms], die Schläge, die den Groove ausmachen
const RHYTHM_FIGURE_GROOVES = Object.freeze({
  march: { beatMs: 550, offbeat: 0.5, accents: [["snare", 0], ["snare", 1100]] },
  backbeat: { beatMs: 550, offbeat: 0.5, accents: [["snare", 550], ["snare", 1650]] },
  syncopation: { beatMs: 550, offbeat: 0.5, accents: [["clave", 825], ["kick", 1375]] },
  swing: { beatMs: 560, offbeat: 2 / 3, accents: [["hat", 930], ["hat", 2050]] }
});
const RHYTHM_FIGURE_POLY_MS = 1800;

// ---------- Baustein: Taktraster ----------

/** Geschätzte Breite einer Zeilenbeschriftung; japanische und koreanische Zeichen sind fast doppelt so breit. */
function getFigureRowLabelWidth(label) {
  const width = [...label].reduce((sum, char) => sum + (/[\u1100-\u11ff\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/.test(char) ? 11.5 : 6.5), 6);
  return Math.min(128, width);
}

/**
 * Zeitraster: eine Zeile je Instrument oder Stimme, die Zeit läuft von links nach rechts.
 *   beats:  Länge in Schlägen, an jedem Schlag steht eine dünne Linie (ohne Linien: beatLines = false)
 *   rows:   [{ label, glyph, hits, bars }]
 *     hits: [{ at, r, cls, text, step }] – Anschläge als Kreise, Größe und Füllung zeigen die Betonung
 *     bars: [{ at, len, cls, text, step, glyph }] – Töne mit ihrer Dauer als Balken
 *   groups: [{ from, to, label }] – Klammern über den Zeilen
 *   counts: [{ at, label }] – Zählweise unter dem Raster
 */
function buildFigureBeatGridSVG({ beats, rows, groups = [], counts = [], barLines = [], beatLines = true, rowH = 26, edge = 13 }) {
  const n = value => Number(value.toFixed(1));
  const labelW = Math.max(0, ...rows.map(row => row.glyph ? 46 : row.label ? getFigureRowLabelWidth(row.label) : 0));
  const left = labelW + edge;
  const x = at => left + at / beats * (KFIG_WIDTH - left - edge);
  const top = groups.length ? 26 : 4;
  const bottom = top + rows.length * rowH;
  const height = bottom + (counts.length ? 20 : 4);

  const lines = beatLines
    ? Array.from({ length: Math.ceil(beats) }, (_, i) => `<path class="kf-beat-line" d="M${n(x(i))} ${top}V${bottom}"/>`).join("") : "";
  const bars = barLines.map(at => `<path class="kf-bar-line" d="M${n(x(at))} ${top}V${bottom}"/>`).join("");
  const brackets = groups.map(({ from, to, label }) => {
    const mid = (x(from) + x(to)) / 2;
    return `<path class="kf-line" d="M${n(x(from) - 8)} 21v-9H${n(x(to) + 8)}v9"/><rect class="kf-line-gap" x="${n(mid - 9)}" y="5" width="18" height="14"/>` +
      `<text class="kf-line-text" x="${n(mid)}" y="16">${escapeHtml(label)}</text>`;
  }).join("");

  const body = rows.map((row, i) => {
    const y = top + (i + 0.5) * rowH;
    const label = row.glyph ? buildFigureNoteValueGlyph(row.glyph, 18, y)
      : row.label ? `<text class="kf-row-label" x="0" y="${y + 4}">${escapeHtml(row.label)}</text>` : "";
    const barMarks = (row.bars || []).map(bar => {
      const x1 = x(bar.at);
      const w = x(bar.at + bar.len) - x1 - 2;
      const h = rowH - 8;
      return `<g${bar.step === undefined ? "" : ` data-kf-step="${bar.step}"`}><rect class="kf-note-bar${bar.cls ? ` ${bar.cls}` : ""}" x="${n(x1)}" y="${y - h / 2}" width="${n(w)}" height="${h}" rx="4"/>` +
        (bar.text ? `<text class="kf-note-bar-text${bar.cls ? ` ${bar.cls}` : ""}" x="${n(x1 + w / 2)}" y="${y + 4}">${escapeHtml(bar.text)}</text>` : "") +
        (bar.glyph ? buildFigureNoteValueGlyph(bar.glyph, n(x1 + w / 2), y) : "") + "</g>";
    }).join("");
    const hitMarks = (row.hits || []).map(hit =>
      `<g data-kf-step="${hit.step}"><circle class="kf-hit${hit.cls ? ` ${hit.cls}` : ""}" cx="${n(x(hit.at))}" cy="${y}" r="${hit.r}"/>` +
      (hit.text ? `<text class="kf-hit-text${hit.cls ? ` ${hit.cls}` : ""}" x="${n(x(hit.at))}" y="${y + 4}">${escapeHtml(hit.text)}</text>` : "") + "</g>").join("");
    return label + barMarks + hitMarks;
  }).join("");
  const countMarks = counts.map(({ at, label }) =>
    `<text class="kf-line-text" x="${n(x(at))}" y="${bottom + 14}">${escapeHtml(label)}</text>`).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${height}" aria-hidden="true" focusable="false">${lines}${bars}${brackets}${body}${countMarks}</svg>`;
}

/** Notenwert als kleines Zeichen, Mitte des Kopfs bei x, senkrecht um y verteilt. */
function buildFigureNoteValueGlyph(value, x, y) {
  const headY = y + 6;
  const top = y - 9;
  const head = (cx, open) => `<ellipse class="kf-glyph-head${open ? " is-open" : ""}" cx="${cx}" cy="${headY}" rx="4.6" ry="3.3" transform="rotate(-20 ${cx} ${headY})"/>`;
  const stem = cx => `<path class="kf-glyph-line" d="M${cx + 4.3} ${headY - 1}V${top}"/>`;
  const flag = (cx, dy = 0) => `<path class="kf-glyph-line" d="M${cx + 4.3} ${top + dy}q1 4 5 6"/>`;
  if (value === "whole") return head(x, true);
  if (value === "half") return head(x, true) + stem(x);
  if (value === "quarter") return head(x) + stem(x);
  if (value === "dottedQuarter") return head(x) + stem(x) + `<circle class="kf-glyph-head" cx="${x + 9}" cy="${headY - 1}" r="1.7"/>`;
  if (value === "eighth") return head(x) + stem(x) + flag(x);
  if (value === "sixteenth") return head(x) + stem(x) + flag(x) + flag(x, 5);
  // Triole: drei Köpfe unter einem Balken mit der Ziffer 3
  const xs = [x - 12, x, x + 12];
  return xs.map(cx => head(cx) + `<path class="kf-glyph-line" d="M${cx + 4.3} ${headY - 1}V${top + 4}"/>`).join("") +
    `<path class="kf-glyph-beam" d="M${xs[0] + 3.5} ${top + 4}H${xs[2] + 5}"/><text class="kf-glyph-text" x="${x + 4}" y="${top + 1}">3</text>`;
}

// ---------- Klang ----------

/** Zeitpunkte ohne Doppelte, aufsteigend. Gleichzeitige Schläge sind ein Schritt. */
function getFigureRhythmTimes(events) {
  return [...new Set(events.map(([ms]) => ms))].sort((a, b) => a - b);
}

/** Spielt [ms, Instrument]-Ereignisse und dazu gehaltene Töne [[ms, Dauer in ms]]. stepOf(ms) nennt die Marke im Bild. */
function playFigureRhythm(events, { mark = null, stepOf = null, held = [], tailMs = 500 } = {}) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  const currentId = audioEngine.playbackId;
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  audioEngine.playRhythmSequence(events, baseAt);
  held.forEach(([ms, durMs]) => {
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(["C5"], durMs / 1000, null, "interval", { atTime: baseAt + ms / 1000, legato: "melody" });
    }, Math.max(0, ms - 85));
  });
  const times = getFigureRhythmTimes([...events, ...held]);
  followKnowledgeSteps(mark && (i => mark(i < 0 ? -1 : stepOf ? stepOf(times[i]) : i)), currentId, baseAt, times, times[times.length - 1] + tailMs);
}

function getFigureListenAction() {
  return [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }];
}

// ---------- 1. Taktarten ----------

/** Schläge des Musters mit ihrer Stärke. Wo Hi-Hats zählen, ist der Tick die Nebenbetonung. */
function getRhythmMeterBeats(meter) {
  const pattern = RHYTHM_KNOWLEDGE_PATTERNS[`meter-${meter}`];
  const perBar = Number(meter[0]);
  const hasHat = pattern.some(([, kind]) => kind === "hat");
  return pattern.map(([, kind], i) => ({
    count: i % perBar + 1,
    strength: kind === "accent" ? "strong" : kind === "snare" || (hasHat && kind === "tick") ? "medium" : "weak"
  }));
}

registerKnowledgeFigure("rhythm-meter", {
  initial: () => ({ meter: "4-4" }),
  controls: () => [{
    key: "meter",
    label: tr("Taktart", "Meter"),
    options: Object.keys(RHYTHM_FIGURE_METERS).map(meter => ({ value: meter, label: meter.replace("-", "/"), ltr: true }))
  }],
  stage: ({ meter }) => {
    const list = getRhythmMeterBeats(meter);
    const perBar = Number(meter[0]);
    const bars = Array.from({ length: list.length / perBar }, (_, i) => i * perBar);
    const groups = bars.flatMap(start => {
      let at = start;
      return RHYTHM_FIGURE_METERS[meter].map(size => {
        const group = { from: at, to: at + size - 1, label: String(size) };
        at += size;
        return group;
      });
    });
    const radius = { strong: 12.5, medium: 11, weak: 9 };
    return {
      html: buildFigureBeatGridSVG({
        beats: list.length - 1, beatLines: false, rowH: 34, groups,
        barLines: bars.slice(1).map(start => start - 0.5),
        rows: [{ hits: list.map(({ count, strength }, i) => ({ at: i, r: radius[strength], cls: `is-${strength}`, text: String(count), step: i })) }]
      }),
      label: tf("{meter}-Takt, in Gruppen zu {groups}. Betont: {beats}", "{meter} time, in groups of {groups}. Accented: {beats}", {
        meter: meter.replace("-", "/"),
        groups: RHYTHM_FIGURE_METERS[meter].join(" + "),
        beats: list.slice(0, perBar).filter(beat => beat.strength !== "weak").map(beat => beat.count).join(", ")
      })
    };
  },
  caption: ({ meter }) => getLocalizedRhythmReferenceCopy().sec1Captions[meter],
  actions: getFigureListenAction,
  play: ({ meter }, id, mark) => playFigureRhythm(RHYTHM_KNOWLEDGE_PATTERNS[`meter-${meter}`], { mark })
});

// ---------- 2. Notenwerte ----------

/** Beschriftung der Balken: Zählzeit und Silben, bei langen Noten die gehaltenen Schläge. */
function getRhythmValueCounts(value) {
  const perBeat = RHYTHM_FIGURE_VALUES[value];
  if (perBeat < 1) {
    const len = 1 / perBeat;
    return Array.from({ length: 4 / len }, (_, i) => Array.from({ length: len }, (_unused, k) => i * len + k + 1).join(" – "));
  }
  const syllables = (getLocalizedRhythmReferenceCopy().sec2Counts[value] || "").split(" ");
  return Array.from({ length: 4 * perBeat }, (_, i) => i % perBeat ? syllables[i % perBeat - 1] : String(i / perBeat + 1));
}

function getRhythmValueName(value) {
  return {
    whole: tr("Ganze", "Whole note"), half: tr("Halbe", "Half note"), quarter: tr("Viertel", "Quarter note"),
    eighth: tr("Achtel", "Eighth note"), triplet: tr("Triole", "Triplet"),
    // Der Schlüssel steht sonst für die Mehrzahl (Übung), hier wie die anderen Namen in der Einzahl
    sixteenth: tr("Sechzehntel", "16th", {
      fr: "Double croche", es: "Semicorchea", it: "Semicroma", pt: "Semicolcheia", nl: "Zestiende", da: "Sekstendedel", no: "Sekstendedel", sv: "Sextondel",
      fi: "16-osa", pl: "Szesnastka", cs: "Šestnáctina", hu: "Tizenhatod", tr: "Onaltılık", uk: "Шістнадцята", el: "Δέκατο έκτο", ur: "سولہواں", ar: "ذات السنّين"
    })
  }[value];
}

registerKnowledgeFigure("rhythm-values", {
  initial: () => ({ value: "quarter" }),
  controls: () => [{
    key: "value",
    label: tr("Notenwert", "Note value"),
    variant: "triple",
    options: Object.keys(RHYTHM_FIGURE_VALUES).map(value => ({ value, label: getRhythmValueName(value) }))
  }],
  stage: ({ value }) => ({
    html: buildFigureBeatGridSVG({
      beats: 4, edge: 4, rowH: 28,
      rows: Object.entries(RHYTHM_FIGURE_VALUES).map(([key, perBeat]) => {
        const isOn = key === value;
        const texts = isOn ? getRhythmValueCounts(key) : [];
        return {
          glyph: key,
          bars: Array.from({ length: 4 * perBeat }, (_, i) => ({
            at: i / perBeat, len: 1 / perBeat, cls: isOn ? "is-on" : "", text: texts[i], step: isOn ? i : undefined
          }))
        };
      })
    }),
    label: tf("Vier Schläge. {name}, Anzahl der Töne: {n}", "Four beats. {name}, number of notes: {n}", {
      n: 4 * RHYTHM_FIGURE_VALUES[value], name: getRhythmValueName(value)
    })
  }),
  caption: ({ value }) => getLocalizedRhythmReferenceCopy().sec2Captions[value],
  actions: getFigureListenAction,
  play: ({ value }, id, mark) => {
    const perBeat = RHYTHM_FIGURE_VALUES[value];
    const noteMs = RHYTHM_FIGURE_BEAT_MS / perBeat;
    const stepOf = ms => Math.floor(ms / noteMs + 0.01);
    if (perBeat >= 1) return playFigureRhythm(RHYTHM_KNOWLEDGE_PATTERNS[`sub-${value}`], { mark, stepOf });
    playFigureRhythm([0, 1, 2, 3].map(beat => [beat * RHYTHM_FIGURE_BEAT_MS, "kick"]), {
      mark, stepOf, held: Array.from({ length: 4 * perBeat }, (_, i) => [i * noteMs, noteMs * 0.96])
    });
  }
});

// Der Punkt zeigt sich als angesetztes Stück Balken: Note + die Hälfte
const RHYTHM_FIGURE_DOTS = Object.freeze({
  even: [[0, 1, "quarter"], [1, 1, "quarter"]],
  dotted: [[0, 1.5, "dottedQuarter"], [1.5, 0.5, "eighth"]]
});

registerKnowledgeFigure("rhythm-dot", {
  initial: () => ({ mode: "dotted" }),
  controls: () => [{
    key: "mode",
    label: tr("Punktierung", "Dotted notes"),
    options: [{ value: "even", label: tr("Ohne Punkt", "Without a dot") }, { value: "dotted", label: tr("Mit Punkt", "With a dot") }]
  }],
  stage: ({ mode }) => {
    const notes = RHYTHM_FIGURE_DOTS[mode];
    return {
      html: buildFigureBeatGridSVG({
        beats: 2, edge: 14, rowH: 34,
        rows: [{
          bars: notes.flatMap(([at, len, glyph], step) => len === 1.5
            ? [{ at, len: 1, cls: "is-plain", glyph, step }, { at: at + 1, len: 0.5, cls: "is-accent", text: "+ ½", step }]
            : [{ at, len, cls: "is-plain", glyph, step }])
        }],
        counts: [0, 0.5, 1, 1.5].map(at => ({ at, label: at % 1 ? "+" : String(at + 1) }))
      }),
      label: mode === "even"
        ? tr("Zwei Schläge mit zwei gleich langen Vierteln", "Two beats with two equal quarter notes")
        : tr("Zwei Schläge: eine punktierte Viertel, eineinhalb Schläge lang, dann eine Achtel", "Two beats: a dotted quarter note, one and a half beats long, then an eighth note")
    };
  },
  caption: ({ mode }) => getLocalizedRhythmReferenceCopy().sec2DotCaptions[mode],
  actions: getFigureListenAction,
  play: ({ mode }, id, mark) => {
    const barMs = 2 * RHYTHM_FIGURE_BEAT_MS;
    const starts = RHYTHM_FIGURE_DOTS[mode].map(([at]) => at * RHYTHM_FIGURE_BEAT_MS);
    playFigureRhythm([0, 1].flatMap(bar => [
      ...[0, 1].map(beat => [bar * barMs + beat * RHYTHM_FIGURE_BEAT_MS, "kick"]),
      ...starts.map(ms => [bar * barMs + ms, "clave"])
    ]), { mark, stepOf: ms => ms % barMs >= starts[1] ? 1 : 0 });
  }
});

// ---------- 4. Grooves ----------

/** Erster Takt eines Grooves je Instrument: [{ at in Schlägen, isAccent, step }] */
function getRhythmGrooveRows(groove) {
  const { beatMs, accents } = RHYTHM_FIGURE_GROOVES[groove];
  const bar = RHYTHM_KNOWLEDGE_PATTERNS[`beat-${groove}`].filter(([ms]) => ms < 4 * beatMs);
  const times = getFigureRhythmTimes(bar);
  return [
    ["clave", tr("Holzblock", "Woodblock")], ["hat", tr("Hi-Hat", "Hi-hat")], ["snare", tr("Snare", "Snare")], ["kick", tr("Bassdrum", "Kick drum")]
  ].map(([kind, label]) => ({
    kind, label,
    hits: bar.filter(event => event[1] === kind).map(([ms]) => ({
      at: ms / beatMs, step: times.indexOf(ms), isAccent: accents.some(([accentKind, accentMs]) => accentKind === kind && accentMs === ms)
    }))
  }));
}

registerKnowledgeFigure("rhythm-groove", {
  initial: () => ({ groove: "march" }),
  controls: () => [{
    key: "groove",
    label: tr("Groove", "Groove"),
    options: [
      { value: "march", label: tr("Marsch", "March") },
      { value: "backbeat", label: tr("Backbeat", "Backbeat") },
      { value: "syncopation", label: tr("Synkope", "Syncopation") },
      { value: "swing", label: tr("Swing", "Swing") }
    ]
  }],
  stage: ({ groove }) => {
    const { offbeat } = RHYTHM_FIGURE_GROOVES[groove];
    const rows = getRhythmGrooveRows(groove);
    const nameOf = at => at % 1 ? `${Math.floor(at) + 1}+` : String(at + 1);
    return {
      html: buildFigureBeatGridSVG({
        beats: 4,
        rows: rows.map(row => ({
          label: row.label,
          hits: row.hits.map(hit => ({ at: hit.at, step: hit.step, r: hit.isAccent ? 10 : 6.5, cls: hit.isAccent ? "is-accent" : "is-plain" }))
        })),
        counts: [0, 1, 2, 3].flatMap(beat => [{ at: beat, label: String(beat + 1) }, { at: beat + offbeat, label: "+" }])
      }),
      label: rows.filter(row => row.hits.length).map(row => `${row.label}: ${row.hits.map(hit => nameOf(hit.at)).join(", ")}`).join("; ")
    };
  },
  caption: ({ groove }) => getLocalizedRhythmReferenceCopy().sec4Captions[groove],
  actions: getFigureListenAction,
  play: ({ groove }, id, mark) => {
    const pattern = RHYTHM_KNOWLEDGE_PATTERNS[`beat-${groove}`];
    const barMs = 4 * RHYTHM_FIGURE_GROOVES[groove].beatMs;
    const times = getFigureRhythmTimes(pattern.filter(([ms]) => ms < barMs));
    playFigureRhythm(pattern, { mark, stepOf: ms => times.indexOf(ms % barMs) });
  }
});

// ---------- 5. 3 gegen 2 ----------

const RHYTHM_FIGURE_POLY_KINDS = Object.freeze({ both: ["clave", "kick"], three: ["clave"], two: ["kick"] });

registerKnowledgeFigure("rhythm-poly", {
  initial: () => ({ layer: "both" }),
  controls: () => [{
    key: "layer",
    label: tr("Ebene", "Layer"),
    options: [
      { value: "three", label: tr("Nur die 3", "Only the 3") },
      { value: "two", label: tr("Nur die 2", "Only the 2") },
      { value: "both", label: tr("Beide", "Both") }
    ]
  }],
  stage: ({ layer }) => {
    const pattern = RHYTHM_KNOWLEDGE_PATTERNS["poly-3-2"].filter(([ms]) => ms < RHYTHM_FIGURE_POLY_MS);
    const times = getFigureRhythmTimes(pattern);
    const row = (kind, label) => {
      const isOn = RHYTHM_FIGURE_POLY_KINDS[layer].includes(kind);
      const starts = pattern.filter(event => event[1] === kind).map(([ms]) => ms);
      return {
        label,
        bars: starts.map(ms => ({ at: ms / RHYTHM_FIGURE_POLY_MS, len: 1 / starts.length, cls: isOn ? "is-plain" : "" })),
        hits: starts.map((ms, i) => ({
          at: ms / RHYTHM_FIGURE_POLY_MS, r: 10.5, text: String(i + 1), step: isOn ? times.indexOf(ms) : -2, cls: isOn ? "is-strong" : "is-weak"
        }))
      };
    };
    return {
      html: buildFigureBeatGridSVG({
        beats: 1, rowH: 34, rows: [row("clave", tr("Holzblock", "Woodblock")), row("kick", tr("Bassdrum", "Kick drum"))]
      }),
      label: tr("Derselbe Zeitraum, oben in drei, unten in zwei gleiche Teile geteilt", "The same span of time, split into three equal parts above and two below")
    };
  },
  caption: ({ layer }) => getLocalizedRhythmReferenceCopy().sec5Captions[layer],
  actions: getFigureListenAction,
  play: ({ layer }, id, mark) => {
    const pattern = RHYTHM_KNOWLEDGE_PATTERNS["poly-3-2"];
    const times = getFigureRhythmTimes(pattern.filter(([ms]) => ms < RHYTHM_FIGURE_POLY_MS));
    playFigureRhythm(pattern.filter(([, kind]) => RHYTHM_FIGURE_POLY_KINDS[layer].includes(kind)), {
      mark, stepOf: ms => times.indexOf(ms % RHYTHM_FIGURE_POLY_MS)
    });
  }
});
