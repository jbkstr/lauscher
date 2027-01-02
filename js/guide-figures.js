// Lauscher – Anleitungen „So funktioniert’s“ (#viewCategoryHelp): gemeinsamer Aufbau, Probe-Aufgaben, Übungsliste und Knöpfe.
// Die Grafiken einer Gruppe stehen in js/guide-figures-<gruppe>.js, Texte in knowledge/guides/ und knowledge/copy/guides.js.
// Rahmen mit Auswahl, Bild und Hörknöpfen: js/knowledge-figures.js.
"use strict";

const GUIDE_LAYOUTS = {};

// Dieselben Zeichen wie auf den Knöpfen der Übung (index.html)
const GUIDE_BUTTON_ICONS = Object.freeze({
  dot: `<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>`,
  sound: `<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>`,
  loop: `<path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 23-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>`,
  headphones: `<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>`,
  mic: `<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>`,
  play: `<path d="M7 4v16l13-8z" fill="currentColor" stroke="none"/>`,
  bulb: `<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>`,
  erase: `<path d="M21 5H9l-6 7 6 7h12z"/><path d="m12 9.5 5 5m0-5-5 5"/>`,
  skip: `<path d="M5 4v16l11-8z"/><path d="M19 5v14"/>`,
  next: `<path d="m3 5 8 7-8 7zM12 5l8 7-8 7z"/>`,
  again: `<path d="M20 12a8 8 0 1 1-2.35-5.66"/><path d="M20 4.5v4.6h-4.6"/>`
});

// Farbe und Zeichen wie am echten Knopf. compare steht für das Paar „Deine Wahl“ und „Gesucht“.
const GUIDE_BUTTONS = Object.freeze({
  tonic: { tone: "sage", icon: "dot" },
  start: { tone: "sage", icon: "dot" },
  replayChord: { tone: "peach", icon: "sound" },
  bassNote: { tone: "peach", icon: "sound" },
  root: { tone: "sage", icon: "dot" },
  anchorFifth: { tone: "sage", icon: "dot" },
  rootPad: { tone: "sage" },
  keyChord: { tone: "lilac" },
  tonicDo: { tone: "sage", icon: "dot" },
  replayTone: { tone: "peach", icon: "sound" },
  singAlong: { tone: "sage", icon: "mic" },
  hearNote: { tone: "dark", icon: "sound" },
  noteSound: { tone: "sage", icon: "sound" },
  compare: { tone: "plain", icon: "sound" },
  pulse: { tone: "sage" },
  beatPulse: { tone: "sage", icon: "dot" },
  replayBeat: { tone: "peach", icon: "sound" },
  click: { tone: "sage", icon: "dot" },
  playPattern: { tone: "peach", icon: "sound" },
  tempo: { tone: "lilac" },
  voiceRange: { tone: "sage" },
  warmupSound: { tone: "peach" },
  semitone: { tone: "plain" },
  again: { tone: "plain", icon: "again" },
  loop: { tone: "plain", icon: "loop" },
  autoNext: { tone: "plain", icon: "next" },
  startNote: { tone: "sage", icon: "dot" },
  phrase: { tone: "peach", icon: "sound" },
  asWritten: { tone: "plain", icon: "sound" },
  hint: { tone: "dark", icon: "bulb" },
  hearChord: { tone: "dark", icon: "play" },
  muteString: { tone: "plain" },
  clearBoard: { tone: "plain" },
  targetSound: { tone: "plain", icon: "play" },
  check: { tone: "dark" },
  hearPhrase: { tone: "dark", icon: "play" },
  ownTab: { tone: "plain", icon: "play" },
  deleteNote: { tone: "plain", icon: "erase" },
  keySignature: { tone: "lilac" },
  skip: { tone: "plain", icon: "skip" },
  refTone: { tone: "sage", icon: "dot" },
  neutral: { tone: "sage", icon: "dot" },
  reference: { tone: "sage", icon: "dot" },
  stereoCheck: { tone: "sage", icon: "dot" },
  soloMix: { tone: "plain" },
  listenOnly: { tone: "plain", icon: "headphones" }
});

/**
 * Meldet den Aufbau einer Anleitung an. blocks: () => Abschnitte von oben nach unten, je einer von
 *   { heading, figure, note }   Grafik aus KNOWLEDGE_FIGURES, note = Absatz darunter
 *   { heading, label, list }    Übungen: [{ category, section, name, text }], Zeichen wie auf der Auswahlseite. label = Gruppe
 *   { heading, buttons, note }  Schlüssel aus GUIDE_BUTTONS
 * heading ist ein Schlüssel aus GUIDE_COPY.headings. Welche Anleitung welches Skript lädt, steht in
 * GUIDE_FIGURE_MODULES (js/categories.js).
 */
function registerGuideLayout(guideKey, blocks) {
  GUIDE_LAYOUTS[guideKey] = blocks;
}

function renderGuideBodyHTML(guideKey) {
  const { headings } = getLocalizedGuideCopy();
  return GUIDE_LAYOUTS[guideKey]().map(({ heading, label, figure, list, buttons, note }) =>
    (heading ? `<h3>${headings[heading]}</h3>` : "") +
    (label ? `<h4 class="guide-list-label">${escapeHtml(label)}</h4>` : "") +
    (figure ? renderKnowledgeFigureHTML(figure) : "") +
    (list ? renderGuideListHTML(list) : "") +
    (buttons ? renderGuideButtonsHTML(buttons) : "") +
    (note ? `<p>${note}</p>` : "")).join("");
}

function renderGuideListHTML(items) {
  return `<ul class="guide-list">${items.filter(item => isCategorySectionAllowed(item.category, item.section)).map(({ category, section, name, text }) => `
    <li>
      <span class="guide-list-icon is-${CATEGORY_TILE_TONES[category] || "sage"}" aria-hidden="true">${getCategoryTypeIconSVG(category, section)}</span>
      <span><strong>${escapeHtml(name)}</strong><span>${text}</span></span>
    </li>`).join("")}</ul>`;
}

function renderGuideButtonsHTML(keys) {
  const copy = getLocalizedGuideCopy().buttons;
  return `<ul class="guide-buttons">${keys.map(key => {
    const { tone, icon } = GUIDE_BUTTONS[key];
    const { name, text } = copy[key];
    const svg = !icon ? "" : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${GUIDE_BUTTON_ICONS[icon]}</svg>`;
    return `<li><strong class="guide-button is-${tone}">${svg}<span>${escapeHtml(name)}</span></strong><span>${text}</span></li>`;
  }).join("")}</ul>`;
}

/** Füllt {name} in einem Text. Werte sind schon fertiges HTML. */
function fillGuideText(text, values) {
  return String(text || "").replace(/\{([^{}]+)\}/g, (match, key) => values[key] ?? match);
}

/** {Mi} im Text wird zur Silbe der gewählten Sprache */
function getGuideSyllables(tonality) {
  return Object.fromEntries(["Do", "Re", "Mi", "Me", "Fa", "Sol", "La", "Le", "Ti", "Te"].map(key => [key, `<strong><bdi>${getSolfegeSyllableName(key, tonality)}</bdi></strong>`]));
}

// ---------- Bausteine ----------

const GUIDE_ROUND = value => Number(value.toFixed(1));

/** Benannter Ton als Pille, role "ask" ist der gesuchte. Ohne h so groß wie in der Intervall-Anleitung. */
function buildGuidePill({ id, step, x, y, text, role, w = 52, h = 34 }) {
  const isSmall = h < 24;
  return `<g data-kf-tone="${id}" data-x="${GUIDE_ROUND(x)}" data-y="${GUIDE_ROUND(y)}"${step === undefined ? "" : ` data-kf-step="${step}"`}><g>` +
    `<rect class="kf-mark is-${role}" x="${GUIDE_ROUND(x - w / 2)}" y="${GUIDE_ROUND(y - h / 2)}" width="${w}" height="${h}" rx="${h / 2}"/>` +
    `<text class="kf-mark-text is-${role}${isSmall ? "" : " is-big"}" x="${GUIDE_ROUND(x)}" y="${GUIDE_ROUND(y + (isSmall ? 4 : 5.5))}">${escapeHtml(text)}</text></g></g>`;
}

/** Takte als Felder wie in der Übung, verdeckte tragen ein Fragezeichen */
function buildGuideBarsSVG({ symbols, hidden, solved, rowLabels = [] }) {
  const boxW = KFIG_WIDTH / 4;
  const labelH = rowLabels.length ? 20 : 0;
  const rowH = 54 + labelH;
  const rows = Math.ceil(symbols.length / 4);
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${rows * rowH + (rows - 1) * 6}" aria-hidden="true" focusable="false">` +
    rowLabels.map((label, row) => `<text class="kf-degree is-start" x="4" y="${row * (rowH + 6) + 13}">${escapeHtml(label)}</text>`).join("") +
    symbols.map((symbol, i) => {
      const x = GUIDE_ROUND((i % 4) * boxW + 3);
      const y = Math.floor(i / 4) * (rowH + 6) + labelH;
      const cls = !hidden.includes(i) ? "" : solved ? " is-on" : " is-ask";
      return `<g data-kf-step="${i}"><rect class="kf-block${cls}" x="${x}" y="${y + 1}" width="${GUIDE_ROUND(boxW - 6)}" height="52" rx="12"/>` +
        `<text class="kf-symbol is-bar${cls}" x="${GUIDE_ROUND(x + boxW / 2 - 3)}" y="${y + 34}">${escapeHtml(symbol)}</text></g>`;
    }).join("") + "</svg>";
}

/** Setzt ein Notenbild der Übung (SVG mit width und height) mittig an eine Stelle */
function placeGuideGlyph(svg, x, y) {
  const [, w, h] = svg.match(/width="([\d.]+)" height="([\d.]+)"/);
  return svg.replace("<svg ", `<svg x="${GUIDE_ROUND(x - w / 2)}" y="${GUIDE_ROUND(y - h / 2)}" `);
}

/** Satzschluss der Sprache: „。“ auf Japanisch, „۔“ auf Urdu */
function getGuideStop() {
  return { ja: "。", ur: "۔" }[getAppLanguage()] || ".";
}

/** „Hammer-on. Der zweite Ton …“: fetter Name vor dem Text. text ist fertiges HTML */
function buildGuideLead(name, text) {
  return `<strong>${escapeHtml(name)}${getGuideStop()}</strong>${getAppLanguage() === "ja" ? "" : " "}${text}`;
}

/** Geschätzte Breite in Zeichnungseinheiten. Japanische und koreanische Zeichen sind fast doppelt so breit */
function getGuideTextWidth(text) {
  return [...text].reduce((sum, char) => sum + (char >= "\u3000" ? 11.5 : 6.9), 0);
}

/** Beschriftung in höchstens zwei Zeilen, getrennt an der Lücke (Leerzeichen oder Bindestrich), die am gleichmäßigsten teilt */
function splitGuideLabel(text, width) {
  const cuts = [...text.matchAll(/[ -]/g)].map(({ index }) => index + 1);
  if (getGuideTextWidth(text) <= width || !cuts.length) return [text];
  const widest = cut => Math.max(getGuideTextWidth(text.slice(0, cut).trimEnd()), getGuideTextWidth(text.slice(cut)));
  const best = cuts.reduce((a, b) => widest(b) < widest(a) ? b : a);
  return [text.slice(0, best).trimEnd(), text.slice(best)];
}

/** x so nah wie möglich an der gewünschten Mitte, ohne dass der Text über den Rand ragt */
function clampGuideTextX(text, x) {
  const half = getGuideTextWidth(text) / 2;
  return GUIDE_ROUND(Math.min(KFIG_WIDTH - half, Math.max(half, x)));
}

/**
 * Auswahl einer Stufe als Kacheln, neue gefüllt.
 *   tiles: [{ symbol, sub, isNew, glyph }], columns = Kacheln je Reihe, glyph = Notenbild (SVG) statt symbol
 */
function buildGuideTilesSVG(tiles, columns = 4) {
  const boxW = KFIG_WIDTH / columns;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${Math.ceil(tiles.length / columns) * 58}" aria-hidden="true" focusable="false">${tiles.map(({ symbol, sub, isNew, glyph }, i) => {
    const x = GUIDE_ROUND((i % columns) * boxW + 3);
    const y = Math.floor(i / columns) * 58 + 2;
    const mid = GUIDE_ROUND(x + boxW / 2 - 3);
    const on = isNew ? " is-on" : "";
    // Lange Namen wie „Mixolydisch“ kleiner statt über den Rand
    const lines = splitGuideLabel(sub, boxW - 14);
    const size = symbol && getGuideTextWidth(symbol) > boxW * 0.62 ? "is-tiny" : "is-small";
    return `<g data-kf-step="${i}"><rect class="kf-block${on}" x="${x}" y="${y}" width="${GUIDE_ROUND(boxW - 6)}" height="50" rx="12"/>` +
      (glyph ? `<g class="guide-glyph${on}">${placeGuideGlyph(glyph, mid, y + (lines.length > 1 ? 13 : 18))}</g>` : `<text class="kf-symbol ${size}${on}" x="${mid}" y="${y + (lines.length > 1 ? 20 : 24)}">${escapeHtml(symbol)}</text>`) +
      lines.map((line, row) => `<text class="kf-line-text${getGuideTextWidth(line) > boxW ? " is-tiny" : ""}${on}" x="${mid}" y="${y + (lines.length > 1 ? 33 + row * 12 : 41)}">${escapeHtml(line)}</text>`).join("") + "</g>";
  }).join("")}</svg>`;
}

/** Kacheln mit der Angabe, was gegenüber den früheren Stufen neu ist. pools: Auswahl je Stufe, aufsteigend */
function markGuideNewKeys(pools, index) {
  const known = new Set(pools.slice(0, index).flat());
  return pools[index].map(key => ({ key, isNew: !known.has(key) }));
}

function playGuideBars(bars, stepMs, mark) {
  playKnowledgeChordSequence(bars.map(({ bassNote, chordNotes }) => `${noteToMidi(bassNote)}:${chordNotes.map(noteToMidi).join(",")}`).join("|"), stepMs, mark);
}

/**
 * Spielt Töne und Akkorde nach Zeitplan.
 *   steps: [{ ms, midis, dur, bass, kind, step }] – kind "cadence" klingt wie ein Akkord der Übung, step = Stelle im Bild (sonst −1)
 *   clicks: [[ms, Instrument]] – Schläge dazu, etwa ein Vorzähler
 */
function playGuideSteps(steps, endMs, mark, clicks = []) {
  const { currentId, baseAt } = startKnowledgePlayback();
  if (clicks.length) audioEngine.playRhythmSequence(clicks, baseAt);
  steps.forEach(({ ms, midis, dur, bass = null, kind = "interval" }) => {
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(midis.map(midiToNote), dur, bass === null ? null : midiToNote(bass), kind,
        { atTime: baseAt + ms / 1000, legato: kind === "cadence" ? "chord" : "melody" });
    }, Math.max(0, ms - 85));
  });
  followKnowledgeSteps(i => mark(i < 0 ? -1 : steps[i].step ?? -1), currentId, baseAt, steps.map(({ ms }) => ms), endMs);
}

// ---------- Probe-Aufgabe ----------

/**
 * Kleine Probe-Aufgabe mit demselben Ablauf wie in der Übung: hören, antworten, vergleichen. Nichts wird gewertet
 * oder gespeichert.
 *   tasks()     [{ value, label, right }] – right ist die richtige Antwort
 *   answers(t)  [{ value, label, sub, name, icon }] – icon = Notenbild als SVG, name ausgeschrieben, für {answer} und Screenreader
 *   copy()      { [Aufgabe]: { ask, solved } } und wrong, darin {answer}
 *   stage(s)    Bild zu { task, answer, solved }
 *   play(s, mark) spielt { task, answer, isWrong, solved }: die Aufgabe, nach einer falschen Antwort deren Klang
 *   wrong(s, answer) optional: eigener Satz nach einer falschen Antwort
 *   hasLongAnswers(t) optional: ganze Wörter als Antwort, dann stehen je zwei nebeneinander
 *   values()    optional: Werte für {name} in den Texten
 */
function registerGuideQuiz(id, quiz) {
  const taskOf = figState => quiz.tasks().find(task => task.value === figState.task);
  const view = figState => ({ ...figState, solved: figState.answer === taskOf(figState).right });
  registerKnowledgeFigure(id, {
    initial: () => ({ task: quiz.tasks()[0].value, answer: null }),
    select: (figState, key) => { if (key === "task") figState.answer = null; },
    controls: () => [{ key: "task", label: getLocalizedGuideCopy().quizTask, variant: "words", options: quiz.tasks().map(({ value, label }) => ({ value, label })) }],
    answers: figState => [{
      key: "answer",
      label: getLocalizedGuideCopy().quizAnswer,
      variant: quiz.hasLongAnswers?.(figState.task) ? "answers is-pairs" : "answers",
      options: quiz.answers(figState.task).map(option => {
        const isPicked = figState.answer === option.value;
        const { solved } = view(figState);
        const label = isPicked ? `${solved ? "✓" : "✗"} ${option.label}` : option.label;
        return {
          ...option, label, cls: isPicked ? (solved ? "is-right" : "is-wrong") : "",
          name: option.name && nameWithVisibleText([label, option.sub].filter(Boolean).join(" "), option.name)
        };
      })
    }],
    stage: figState => quiz.stage(view(figState)),
    caption: figState => {
      const copy = quiz.copy();
      const { solved } = view(figState);
      const answer = quiz.answers(figState.task).find(option => option.value === figState.answer);
      const text = !answer ? copy[figState.task].ask : solved ? copy[figState.task].solved
        : quiz.wrong?.(figState, answer) ?? getLocalizedGuideCopy().quizWrong;
      return fillGuideText(text, { ...quiz.values?.(), answer: answer ? `<bdi>${escapeHtml(answer.name || answer.label)}</bdi>` : "" });
    },
    actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
    // Der Hörknopf spielt immer die Aufgabe, ein Tipp auf eine falsche Antwort deren Klang
    play: (figState, action, mark) => {
      const isWrong = !action && figState.answer !== null && !view(figState).solved;
      quiz.play({ task: figState.task, answer: isWrong ? figState.answer : taskOf(figState).right, isWrong, solved: view(figState).solved }, mark);
    }
  });
}
