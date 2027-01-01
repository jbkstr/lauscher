// Lauscher – Anleitungen zur Tabulatur: Probe-Aufgabe und Stufen auf dem Griffbrett.
// Aufbau und Probe-Aufgaben: js/guide-figures.js. Texte: knowledge/guides/11-tablature.js. Griffstellen je Stufe: js/tab-read.js.
// Die fünf weiteren Tabulatur-Übungen: js/guide-figures-tab-exercises.js.
"use strict";

// Saite von der tiefsten gezählt: Auf Gitarre und Bass ist 1 die A-Saite und 2 die D-Saite
const GUIDE_TAB_TASKS = Object.freeze({
  string: { right: "2", queue: [[2, 0], [3, 0], [1, 0], [0, 0]] },
  note: { right: "0", queue: [[1, 3], [2, 0], [2, 2], [1, 2]] }
});
const GUIDE_TAB_NOTES = Object.freeze([[59, 6], [60, 0], [62, 1], [64, 2]]); // H, C, D, E als Antworten

function getGuideTabNames() {
  return getTabStringNames(getTabInstrument());
}

function getGuideTabNoteName({ s, f }) {
  const midi = getTabReadMidi({ s, f }, getTabInstrument());
  const sharpLetters = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
  return formatFigureToneName(midi, sharpLetters[normalizePitchClass(midi)]);
}

/**
 * Griffbrett mit beschrifteten Punkten, hohe Saite oben wie im Tab.
 *   from/to: erster und letzter Bund, bei from = 0 mit leeren Saiten links vom Sattel
 *   dots:    [{ s, f, text, quiet, role }] – quiet = Zwischenschritt oder veränderter Ton, role setzt die Farbe direkt
 *   steps:   false, wenn im Bild darüber schon ein Tab mitläuft und die Punkte nicht dessen Schläge sind
 */
function buildGuideNeckSVG({ names, from, to, dots, marked = -1, steps = true }) {
  const left = from ? 24 : 58;
  const right = KFIG_WIDTH - 2;
  const first = Math.max(1, from);
  const count = to - first + 1;
  const fretW = (right - left) / Math.max(count, 1);
  const gap = 23;
  const top = 15;
  const bottom = top + (names.length - 1) * gap;
  const y = s => top + (names.length - 1 - s) * gap;
  const x = f => f ? GUIDE_ROUND(left + (f - first + 0.5) * fretW) : 38;
  const frets = Array.from({ length: count }, (_, i) =>
    `<path class="kf-beat-line" d="M${GUIDE_ROUND(left + (i + 1) * fretW)} ${top - 9}V${bottom + 9}"/><text class="kf-line-text" x="${x(first + i)}" y="${bottom + 25}">${first + i}</text>`).join("");
  const strings = names.map((name, s) => `<path class="kf-neck-string${s === marked ? " is-marked" : ""}" d="M${from ? left : 22} ${y(s)}H${right}" stroke-width="${GUIDE_ROUND(2.6 - s * (1.8 / (names.length - 1)))}"/>` +
    `<text class="kf-row-label" x="2" y="${y(s) + 4}">${escapeHtml(name)}</text>`).join("");
  const marks = dots.map(({ s, f, text, quiet, role: ownRole }, i) => {
    const w = Math.max(20, text.length * 7.5 + 8);
    const role = ownRole || (quiet ? "color" : f ? "seventh" : "root");
    return `<g${steps ? ` data-kf-step="${i}"` : ""}><rect class="kf-mark is-${role}" x="${GUIDE_ROUND(x(f) - w / 2)}" y="${y(s) - 9.5}" width="${w}" height="19" rx="9.5"/>` +
      `<text class="kf-mark-text is-${role}" x="${x(f)}" y="${y(s) + 4}">${escapeHtml(text)}</text></g>`;
  }).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${bottom + 30}" aria-hidden="true" focusable="false">` +
    `<rect class="kf-neck" x="${left}" y="${top - 9}" width="${right - left}" height="${bottom - top + 18}"/>${frets}` +
    (from ? "" : `<path class="kf-neck-nut" d="M${left} ${top - 9}V${bottom + 9}"/>`) + `${strings}${marks}</svg>`;
}

function getGuideTabBeats(task) {
  return GUIDE_TAB_TASKS[task].queue.map(([s, f]) => ({ notes: [{ s, f }] }));
}

registerGuideQuiz("guide-tab-quiz", {
  tasks: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("tablature");
    return Object.entries(GUIDE_TAB_TASKS).map(([value, { right }]) => ({ value, label: quiz[value].name, right }));
  },
  answers: task => task === "string"
    ? getGuideTabNames().map((name, s, all) => ({ value: String(s), label: name, sub: String(all.length - s), name: tf("Saite {n} ({name})", "String {n} ({name})", { n: all.length - s, name }) })).reverse()
    : GUIDE_TAB_NOTES.map(([midi, letter]) => ({ value: String(letter), label: formatFigureToneName(midi, letter) })),
  copy: () => getLocalizedCategoryHelpGuide("tablature").quiz,
  wrong: ({ task }) => getLocalizedCategoryHelpGuide("tablature").quiz[task].wrong,
  values: () => ({
    string: escapeHtml(getGuideTabNames()[2]),
    note: escapeHtml(getGuideTabNoteName({ s: 1, f: 3 })),
    path: `<bdi dir="ltr">${[0, 1, 2, 3].map(f => escapeHtml(getGuideTabNoteName({ s: 1, f }))).join(" – ")}</bdi>`
  }),
  // Gefragt ist die erste Zahl, die übrigen sind blass wie in der Übung
  stage: ({ task, solved }) => {
    const names = getGuideTabNames();
    const beats = getGuideTabBeats(task);
    const [s, f] = GUIDE_TAB_TASKS[task].queue[0];
    const dots = !solved ? [] : Array.from({ length: f + 1 }, (_, fret) => ({ s, f: fret, text: getGuideTabNoteName({ s, f: fret }), quiet: fret > 0 && fret < f }));
    const tab = buildTabSVG(beats, { strings: names.length, width: KFIG_WIDTH, gap: 15, digit: 17, lead: 26, tail: 40 })
      .replace(/class="tab-beat" data-tab-beat="([1-9])"/g, 'class="tab-beat is-dim" data-tab-beat="$1"');
    return {
      html: tab + buildGuideNeckSVG({ names, from: 0, to: 4, dots, marked: solved ? s : -1 }),
      label: `${tr("Tabulatur", "Tablature")}: ${describeTab(beats.slice(0, 1), names)}${solved ? `, ${dots.map(dot => dot.text).join(" – ")}` : ""}`
    };
  },
  // Ohne Ausweichklang: Eine falsche Antwort nennt den Zählweg, es klingt die Stelle aus dem Tab
  play: ({ task }, mark) => playTab(getGuideTabBeats(task).slice(0, 1), { instrument: getTabInstrument(), bpm: 50, onBeat: step => mark(step < 0 ? -1 : GUIDE_TAB_TASKS[task].queue[0][1]) })
});

function getGuideTabDots(level) {
  return getTabReadPlaces(Number(level), getTabInstrument()).map(({ s, f }) => {
    const text = getGuideTabNoteName({ s, f });
    return { s, f, text, quiet: !isWhiteMidi(getTabReadMidi({ s, f }, getTabInstrument())) };
  });
}

registerKnowledgeFigure("guide-tab-levels", {
  initial: () => ({ level: "1" }),
  controls: () => [{
    key: "level", label: getLocalizedCategoryHelpGuide("tablature").levels.group, showLabel: true, variant: "levels",
    options: Object.keys(TAB_READ_LEVELS).map(value => ({ value, label: value }))
  }],
  stage: ({ level }) => {
    const [from, to] = getTabReadConfig(Number(level)).frets;
    const dots = getGuideTabDots(level);
    const names = getGuideTabNames();
    return {
      html: buildGuideNeckSVG({ names, from, to: to || 4, dots }),
      label: names.map((name, s) => `${name}: ${dots.filter(dot => dot.s === s).map(dot => dot.text).join(" ")}`).join(", ")
    };
  },
  caption: ({ level }) => {
    const copy = getLocalizedCategoryHelpGuide("tablature").levels;
    return `<strong>${escapeHtml(tabReadLevelLabel(Number(level)))}.</strong> ${level === "4" && getTabInstrument() === "bass" ? copy.bass4 : copy.texts[level - 1]}`;
  },
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  // Stufe 1 alle leeren Saiten, sonst die Töne der A-Saite
  play: ({ level }, action, mark) => {
    const dots = getGuideTabDots(level).map((dot, i) => ({ ...dot, i })).filter(dot => level === "1" || dot.s === 1);
    playTab(dots.map(({ s, f }) => ({ notes: [{ s, f }] })), { instrument: getTabInstrument(), bpm: 100, onBeat: step => mark(step < 0 ? -1 : dots[step]?.i ?? -1) });
  }
});

registerGuideLayout("tablature", () => [
  { heading: "try", figure: "guide-tab-quiz", note: getLocalizedCategoryHelpGuide("tablature").quizNote },
  { heading: "levels", figure: "guide-tab-levels" },
  { heading: "buttons", buttons: ["hearNote", "noteSound", "listenOnly"] }
]);
