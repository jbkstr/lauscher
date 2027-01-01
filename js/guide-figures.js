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
  mic: `<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>`
});

// Farbe und Zeichen wie am echten Knopf. compare steht für das Paar „Deine Wahl“ und „Gesucht“.
const GUIDE_BUTTONS = Object.freeze({
  tonic: { tone: "sage", icon: "dot" },
  start: { tone: "sage", icon: "dot" },
  replayChord: { tone: "peach", icon: "sound" },
  bassNote: { tone: "peach", icon: "sound" },
  singAlong: { tone: "sage", icon: "mic" },
  hearNote: { tone: "dark", icon: "sound" },
  noteSound: { tone: "sage", icon: "sound" },
  compare: { tone: "plain", icon: "sound" },
  loop: { tone: "plain", icon: "loop" },
  listenOnly: { tone: "plain", icon: "headphones" }
});

/**
 * Meldet den Aufbau einer Anleitung an. blocks: () => Abschnitte von oben nach unten, je einer von
 *   { heading, figure, note }   Grafik aus KNOWLEDGE_FIGURES, note = Absatz darunter
 *   { heading, list }           Übungen: [{ category, section, name, text }], Zeichen wie auf der Auswahlseite
 *   { heading, buttons, note }  Schlüssel aus GUIDE_BUTTONS
 * heading ist ein Schlüssel aus GUIDE_COPY.headings. Welche Anleitung welches Skript lädt, steht in
 * GUIDE_FIGURE_MODULES (js/categories.js).
 */
function registerGuideLayout(guideKey, blocks) {
  GUIDE_LAYOUTS[guideKey] = blocks;
}

function renderGuideBodyHTML(guideKey) {
  const { headings } = getLocalizedGuideCopy();
  return GUIDE_LAYOUTS[guideKey]().map(({ heading, figure, list, buttons, note }) =>
    (heading ? `<h3>${headings[heading]}</h3>` : "") +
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
    const svg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${GUIDE_BUTTON_ICONS[icon]}</svg>`;
    return `<li><strong class="guide-button is-${tone}">${svg}<span>${escapeHtml(name)}</span></strong><span>${text}</span></li>`;
  }).join("")}</ul>`;
}

/** Füllt {name} in einem Text. Werte sind schon fertiges HTML. */
function fillGuideText(text, values) {
  return String(text || "").replace(/\{([^{}]+)\}/g, (match, key) => values[key] ?? match);
}

/**
 * Kleine Probe-Aufgabe mit demselben Ablauf wie in der Übung: hören, antworten, vergleichen. Nichts wird gewertet
 * oder gespeichert.
 *   tasks()     [{ value, label, right }] – right ist die richtige Antwort
 *   answers(t)  [{ value, label, sub, name }] – name ausgeschrieben, für {answer} und Screenreader
 *   copy()      { [Aufgabe]: { ask, solved } } und wrong, darin {answer}
 *   stage(s)    Bild zu { task, answer, solved }
 *   play(s, mark) spielt die Aufgabe, nach einer falschen Antwort deren Klang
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
      quiz.play({ task: figState.task, answer: isWrong ? figState.answer : taskOf(figState).right, isWrong }, mark);
    }
  });
}
