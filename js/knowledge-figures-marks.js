// Lauscher – Grafiken im Wissen „Vortragszeichen & Symbole“: zu jedem Zeichen ein Bild von Tonhöhe, Dauer und Lautstärke
// sowie der Weg durch Wiederholungen und Sprünge. Bausteine und Rahmen: js/knowledge-figures.js.
// Begriffe, Töne und Notenbilder: js/notation-terms.js, Texte: i18n/notation-terms.js.
"use strict";

const MARK_FIGURE_DYNAMIC_LEVELS = Object.freeze(["ppp", "pp", "p", "mp", "mf", "f", "ff", "fff"]);
const MARK_FIGURE_SCALE_LEVELS = Object.freeze(["pp", "p", "mp", "mf", "f", "ff"]); // Schritte von „dyn-scale“
const MARK_FIGURE_TEMPO_SPAN_SEC = 6.4; // gleiche Zeitachse für alle Grundtempi, damit man sie vergleichen kann

// Gliederung der Auswahl. Was hier fehlt, landet in der letzten Reihe der Gruppe.
const MARK_FIGURE_ROWS = Object.freeze({
  dynamics: [MARK_FIGURE_DYNAMIC_LEVELS],
  tempo: [
    ["largo", "adagio", "andante", "moderato", "allegretto", "allegro", "vivace", "presto"],
    ["ritardando", "accelerando", "a-tempo", "rubato", "piu-mosso", "meno-mosso", "fermata", "breath-mark"]
  ],
  articulation: [
    ["staccato", "staccatissimo", "tenuto", "portato", "accent", "marcato", "legato-slur", "tie"],
    ["trill", "mordent", "turn", "grace-note", "arpeggio", "glissando", "tremolo"]
  ],
  navigation: [["repeat-signs", "volta-brackets", "double-barline", "final-barline", "sim-bar", "multi-rest", "gp-tacet"]]
});

// Jeder Abschnitt des Ablaufs klingt anders, damit man die Rücksprünge hört
const MARK_FIGURE_FLOW_CHORDS = Object.freeze({ A: "48:60,64,67", B: "53:60,65,69", C: "55:59,62,67", D: "48:64,67,72" });

// ---------- Baustein: Tonbild ----------

/**
 * Zwei Spuren über derselben Zeit: oben Tonhöhe und Dauer als Balken, unten die Lautstärke je Anschlag.
 * events wie aus getNotationTermDemoEvents. spanSec legt die Zeitachse fest, sonst füllt das Beispiel die Breite.
 */
function buildFigureToneTraceSVG(events, { spanSec = 0 } = {}) {
  const n = value => Number(value.toFixed(1));
  const midisOf = ev => (Array.isArray(ev.notes) ? ev.notes : [ev.notes]).map(noteToMidi);
  const all = events.flatMap(midisOf);
  const low = Math.min(...all);
  const range = Math.max(5, Math.max(...all) - low);
  const end = Math.max(spanSec, ...events.map(ev => ev.t + ev.dur));
  const x = sec => 4 + sec / end * (KFIG_WIDTH - 8);
  const y = midi => 82 - (midi - low) / range * 56;
  const loudTop = 108;
  const loudH = 34;
  const times = [...new Set(events.map(ev => ev.t))];
  const body = times.map((time, step) => {
    const group = events.filter(ev => ev.t === time);
    const tones = group.flatMap(ev => midisOf(ev).map(midi => {
      // Ein Spalt zum nächsten Ton zeigt neue Anschläge, gebundene Töne berühren sich
      const next = times[step + 1];
      const stop = next === undefined ? ev.t + ev.dur : Math.min(ev.t + ev.dur, next);
      return `<rect class="kf-tone-bar" x="${n(x(ev.t))}" y="${n(y(midi) - 4)}" width="${n(Math.max(3, x(stop) - x(ev.t) - 1))}" height="8" rx="2.5"/>`;
    })).join("");
    const vel = Math.max(...group.map(ev => ev.vel));
    const stop = Math.min(times[step + 1] ?? end, Math.max(...group.map(ev => ev.t + ev.dur)));
    const width = Math.max(3, x(stop) - x(time) - 1);
    return `<g data-kf-step="${step}">${tones}<rect class="kf-loud-bar" x="${n(x(time))}" y="${n(loudTop + loudH * (1 - vel))}" width="${n(width)}" height="${n(loudH * vel)}" rx="1.5"/></g>`;
  }).join("");
  const lane = (text, at) => `<text class="kf-row-label is-lane" x="4" y="${at}">${escapeHtml(text)}</text>`;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${loudTop + loudH + 3}" aria-hidden="true" focusable="false">` +
    `${lane(tr("Tonhöhe und Dauer", "Pitch and length"), 11)}${lane(tr("Lautstärke", "Volume"), 103)}` +
    `<path class="kf-beat-line" d="M4 ${loudTop}H${KFIG_WIDTH - 4}M4 ${loudTop + loudH + 1}H${KFIG_WIDTH - 4}"/>${body}</svg>`;
}

// ---------- Zeichen je Gruppe ----------

function getMarkFigureRows(group) {
  const ids = NOTATION_TERMS_CATALOG.filter(entry => entry.group === group).map(entry => entry.id);
  const rows = MARK_FIGURE_ROWS[group];
  return [...rows, ids.filter(id => !rows.flat().includes(id))];
}

function getMarkFigureRowLabels(group) {
  return {
    dynamics: [tr("Lautstärken", "Volume levels"), tr("Veränderungen", "Changes")],
    tempo: [tr("Grundtempi", "Basic tempi"), tr("Tempo ändern", "Changing the tempo"), tr("Charakter", "Character")],
    articulation: [tr("Länge und Betonung", "Length and accent"), tr("Verzierungen", "Ornaments"), tr("Spielweise", "Playing technique")],
    navigation: [tr("Striche und Pausen", "Barlines and rests"), tr("Sprünge", "Jumps")]
  }[group];
}

function buildMarkFigureOption(id, isLadder) {
  const entry = getNotationTermEntry(id);
  if (isLadder) return { value: id, label: entry.abbr, name: `${entry.abbr}, ${entry.term}`, cls: `is-level-${MARK_FIGURE_DYNAMIC_LEVELS.indexOf(id) + 1}`, ltr: true };
  const label = getNotationTermTitle(entry);
  const sub = entry.bpmHint || (label.toLowerCase().includes(entry.abbr.toLowerCase()) ? "" : entry.abbr);
  return { value: id, label, sub };
}

["dynamics", "tempo", "articulation", "navigation"].forEach(group => {
  registerKnowledgeFigure(`marks-${group}`, {
    stageFirst: true,
    initial: () => ({ term: group === "dynamics" ? "mf" : MARK_FIGURE_ROWS[group][0][0] }),
    controls: () => getMarkFigureRows(group).map((ids, i) => {
      const isLadder = group === "dynamics" && i === 0;
      return {
        key: "term",
        label: getMarkFigureRowLabels(group)[i],
        showLabel: true,
        variant: isLadder ? "ladder" : "words",
        options: ids.map(id => buildMarkFigureOption(id, isLadder))
      };
    }),
    stage: ({ term }) => {
      const entry = getNotationTermEntry(term);
      const isBaseTempo = group === "tempo" && MARK_FIGURE_ROWS.tempo[0].includes(term);
      const events = entry.audioDemo ? getNotationTermDemoEvents(entry.audioDemo) : [];
      return {
        html: `<div class="k-figure-symbol" dir="ltr">${buildNotationSymbolSVG(entry.svgKey)}</div>` +
          (events.length ? buildFigureToneTraceSVG(events, { spanSec: isBaseTempo ? MARK_FIGURE_TEMPO_SPAN_SEC : 0 }) : ""),
        label: `${getNotationTermTitle(entry)}: ${getNotationTermText(term).short}`
      };
    },
    caption: ({ term }) => {
      const entry = getNotationTermEntry(term);
      const text = getNotationTermText(term);
      return `<span class="k-figure-heading">${escapeHtml(getNotationTermTitle(entry))}</span><span class="k-figure-meta">${escapeHtml(text.short)}</span>` +
        `<p>${escapeHtml(text.desc)}</p>${text.tip ? `<p>${escapeHtml(text.tip)}</p>` : ""}`;
    },
    actions: ({ term }) => [
      ...(getNotationTermEntry(term).audioDemo ? [{ id: "play", label: getNotationRefUIText("listenBtn") }] : []),
      ...(group === "dynamics" ? [{ id: "scale", label: getNotationRefUIText("dynScaleBtn") }] : [])
    ],
    play: ({ term }, id, mark, show) => {
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      if (id === "scale") {
        playNotationTermDemo("dyn-scale", step => {
          show(step < 0 ? null : { term: MARK_FIGURE_SCALE_LEVELS[step] });
          mark(step < 0 ? -1 : 0);
        });
        return;
      }
      const { audioDemo } = getNotationTermEntry(term);
      if (audioDemo) playNotationTermDemo(audioDemo, mark);
      else audioEngine.stopPlayback();
    }
  });
});

// ---------- Ablauf ----------

function getMarkFlowOrder(scenario) {
  return NOTATION_FLOW_SCENARIOS.find(item => item.id === scenario).correctOrder.split(" → ");
}

registerKnowledgeFigure("marks-flow", {
  initial: () => ({ scenario: NOTATION_FLOW_SCENARIOS[0].id, pos: -1 }),
  select: figState => { figState.pos = -1; },
  controls: () => [{
    key: "scenario",
    label: getNotationRefUIText("secNavigation"),
    variant: "pairs",
    // Ohne die Abkürzung in Klammern, sie steht im Bild
    options: NOTATION_FLOW_SCENARIOS.map(({ id }) => ({ value: id, label: getNotationFlowText(id).title.replace(/\s*[(（][^)）]*[)）]$/, "") }))
  }],
  stage: ({ scenario, pos }) => {
    const order = getMarkFlowOrder(scenario);
    const svg = buildNotationFlowDiagramSVG(scenario);
    return {
      html: `<div dir="ltr">${pos < 0 ? svg : svg.replace(`data-flow-part="${order[pos]}"`, '$& class="is-playing"')}</div>` +
        `<div class="k-flow-trail" dir="ltr">${order.map((part, i) => `<span${i === pos ? ' class="is-playing"' : ""}>${part}</span>`).join("")}</div>`,
      label: `${getNotationFlowText(scenario).title}. ${getNotationRefUIText("flowOrderLabel")} ${order.join(", ")}`
    };
  },
  caption: ({ scenario }) => escapeHtml(getNotationFlowText(scenario).desc),
  actions: () => [{ id: "play", label: getNotationRefUIText("listenBtn") }],
  play: ({ scenario }, id, mark, show) => {
    const order = getMarkFlowOrder(scenario);
    playKnowledgeChordSequence(order.map(part => MARK_FIGURE_FLOW_CHORDS[part]).join("|"), 900, step => {
      show({ pos: step });
      if (step < 0) show(null);
    });
  }
});
