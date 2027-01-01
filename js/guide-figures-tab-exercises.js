// Lauscher – Anleitungen zu „Tab nach Gehör“, „Spielzeichen“, „Akkorde im Tab“, „Griffe setzen“ und „Tab-Diktat“.
// Aufbau und Probe-Aufgaben: js/guide-figures.js, Griffbrett: js/guide-figures-tablature.js. Texte: knowledge/guides/12 bis 16.
// Phrasen, Zeichen, Griffe und Wertung kommen aus den Übungen selbst (js/tab-*.js).
"use strict";

// ---------- Bausteine ----------

/** Tab in voller Breite. ask = Index eines leeren Platzes, der wie im Tab-Diktat als Feld mit Fragezeichen dasteht */
function buildGuideTabSVG(beats, { instrument = getTabInstrument(), ask = -1, ...options } = {}) {
  const { strings, names } = getTabPictureStrings(instrument);
  const gap = strings === 4 ? 18 : 14;
  const svg = buildTabSVG(beats, { strings, names, width: KFIG_WIDTH, gap, digit: 15, lead: 26, tail: 52, clef: false, bar: false, ...options })
    .replace(/data-tab-beat="(\d+)"/g, 'data-kf-step="$1"');
  if (ask < 0) return svg;
  const x = getGuideTabX(ask, beats.length);
  const height = (strings - 1) * gap;
  return svg.replace("</svg>", `<rect class="kf-block is-ask" x="${x - 17}" y="2" width="34" height="${height + 12}" rx="8"/>` +
    `<text class="kf-symbol is-ask is-bar" x="${x}" y="${height / 2 + 15}">?</text></svg>`);
}

/** Mitte eines Schlags im Tab aus buildGuideTabSVG, alle Plätze gleich breit */
function getGuideTabX(i, count) {
  const first = 48;
  return GUIDE_ROUND(count > 1 ? first + i * (KFIG_WIDTH - 32 - first) / (count - 1) : (first + KFIG_WIDTH - 32) / 2);
}

/** Zeile unter dem Tab, etwa mit Akkordnamen: [{ i, text }] */
function buildGuideTabWordsSVG(words, count) {
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 22" aria-hidden="true" focusable="false">` +
    words.map(({ i, text }) => `<text class="kf-symbol is-small" x="${getGuideTabX(i, count)}" y="16">${escapeHtml(text)}</text>`).join("") + "</svg>";
}

function getGuideTabLevel(guideKey, label, level) {
  return `<strong>${escapeHtml(label(Number(level)))}.</strong> ${getLocalizedCategoryHelpGuide(guideKey).levels[level - 1]}`;
}

function getGuideLevelControl(mode) {
  return {
    key: "level", label: getLocalizedGuideCopy().level, showLabel: true, variant: "levels",
    options: Array.from(getExerciseModeSpec(mode).levels, level => ({ value: String(level), label: String(level) }))
  };
}

const getGuideListenAction = () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }];

/** Stelle auf dem Griffbrett als Antwort: „Saite 4 (D), 2. Bund“, value wie "2-2" */
function getGuidePlaceAnswers(places, instrument) {
  return places.map(([s, f]) => ({ value: getTabInputKey({ s, f }), label: getTabInputPlaceName({ s, f }, instrument) }));
}

function getGuidePlaceNote(key, instrument) {
  const { s, f } = parseTabInputKey(key);
  return getTabPlacePcShortName((TAB_INSTRUMENTS[instrument].strings[s] + f) % 12);
}

function getGuideAskDots(places) {
  return places.map(([s, f]) => ({ s, f, text: "?", role: "ask" }));
}

// ---------- Tab nach Gehör ----------

// Alle Beispiele aus js/tab-phrases.js: Platz in der Liste der Stufe, für Gitarre und Bass
const GUIDE_TAB_EAR_TASKS = Object.freeze({
  match: { right: "B", phrase: [1, 5] },
  error: { right: "4", phrase: [4, 0] }
});
const GUIDE_TAB_EAR_LEVELS = Object.freeze({ 1: 4, 2: 1, 3: 0, 4: 2 });

function getGuideTabPhrase(level, index) {
  return getTabPhrasesForLevel(level, getTabInstrument())[index];
}

/** Ein Tab mit genau einer falschen Zahl auf dem Platz i */
function getGuideTabMistake(phrase, i) {
  const { beats, errors: [mistake] } = listTabMistakes(phrase).find(({ errors: [{ marks }] }) => marks[0] === i);
  return { beats: phrase.beats, shownBeats: beats, mistake, instrument: phrase.instrument };
}

/** Drei Tabs wie in der Übung, der richtige steht in der Mitte */
function getGuideTabEarOptions() {
  const [right, first, second] = listTabOptionSets(getGuideTabPhrase(...GUIDE_TAB_EAR_TASKS.match.phrase))[0].sets[0];
  return [first, right, second].map(({ beats, errors }, i) => ({ key: TAB_EAR_LETTERS[i], beats, errors }));
}

/** Verlauf der Melodie. Ungelöst liegen alle Töne gleich hoch und verraten nichts. */
function buildGuideTabContourSVG(beats, solved) {
  const midis = beats.map(getTabBeatMidi);
  const low = Math.min(...midis);
  const span = Math.max(...midis) - low;
  const y = i => solved ? 84 - (midis[i] - low) / span * 60 : 54;
  const x = i => 46 + i * (KFIG_WIDTH - 92) / (beats.length - 1);
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 108" aria-hidden="true" focusable="false">` +
    `<path class="kf-ghost" d="M${beats.map((_, i) => `${GUIDE_ROUND(x(i))} ${GUIDE_ROUND(y(i))}`).join("L")}"/>` +
    beats.map((beat, i) => buildGuidePill({ id: i, step: i, x: x(i), y: y(i), w: 38, h: 30, text: solved || !i ? String(beat.notes[0].f) : "?", role: solved || !i ? "seventh" : "ask" })).join("") + "</svg>";
}

registerGuideQuiz("guide-tab-ear-quiz", {
  tasks: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("tablature-ear");
    return Object.entries(GUIDE_TAB_EAR_TASKS).map(([value, { right }]) => ({ value, label: quiz[value].name, right }));
  },
  answers: task => {
    if (task === "error") return getGuideTabPhrase(...GUIDE_TAB_EAR_TASKS.error.phrase).beats.slice(1).map((_, i) => ({ value: String(i + 2), label: tf("Ton {n}", "Note {n}", { n: i + 2 }) }));
    const { strings, names } = getTabPictureStrings();
    return getGuideTabEarOptions().map(({ key, beats }) => ({
      value: key, label: key, name: `${tf("Tab {x}", "Tab {x}", { x: key })}: ${describeTab(beats, names)}`,
      icon: buildTabSVG(beats, { strings, width: 104, gap: strings === 4 ? 13 : 9, digit: 13, lead: 8, tail: 12, clef: false, bar: false })
    }));
  },
  copy: () => getLocalizedCategoryHelpGuide("tablature-ear").quiz,
  // Dieselben Hinweise wie in der Übung
  wrong: ({ task }, { value }) => {
    if (task === "error") return fillGuideText(getLocalizedCategoryHelpGuide("tablature-ear").quiz.error.wrong, { n: value });
    const options = getGuideTabEarOptions();
    return explainTabEarChoice(options[1], options.find(option => option.key === value)).join(". ");
  },
  values: () => ({
    path: escapeHtml(getTabEarContourText(getGuideTabEarOptions()[1])),
    mistake: escapeHtml(explainTabEarMistake(getGuideTabEarError()))
  }),
  stage: ({ task, solved }) => {
    const names = getGuideTabNames();
    if (task === "match") {
      const { beats } = getGuideTabEarOptions()[1];
      const label = solved ? describeTab(beats, names) : `${describeTab(beats.slice(0, 1), names)}; ${beats.slice(1).map(() => "?").join("; ")}`;
      return { html: buildGuideTabContourSVG(beats, solved), label };
    }
    const { beats, shownBeats, mistake } = getGuideTabEarError();
    const shown = solved ? beats.map((beat, i) => i === mistake.marks[0] ? { ...beat, state: "ok", check: true } : beat) : shownBeats;
    return { html: buildGuideTabSVG(shown, { numbers: true }), label: `${tr("Tabulatur", "Tablature")}: ${describeTab(shown, names)}` };
  },
  play: ({ task, answer, isWrong }, mark) => {
    const beats = task === "error" ? getGuideTabEarError().beats : getGuideTabEarOptions().find(({ key }) => key === (isWrong ? answer : "B")).beats;
    playTab(beats, { instrument: getTabInstrument(), bpm: 90, onBeat: mark });
  }
});

function getGuideTabEarError() {
  const { phrase, right } = GUIDE_TAB_EAR_TASKS.error;
  return getGuideTabMistake(getGuideTabPhrase(...phrase), Number(right) - 1);
}

/** Beispiel einer Stufe: gespielte Phrase, in Stufe 4 dazu der Tab mit dem Fehler */
function getGuideTabEarLevel(level) {
  const phrase = getGuideTabPhrase(Number(level), GUIDE_TAB_EAR_LEVELS[level]);
  if (level !== "4") return { beats: phrase.beats, shown: phrase.beats };
  const { shownBeats, mistake } = getGuideTabMistake(phrase, 2);
  return { beats: phrase.beats, shown: shownBeats.map((beat, i) => i === mistake.marks[0] ? { ...beat, state: "err" } : beat) };
}

registerKnowledgeFigure("guide-tab-ear-levels", {
  initial: () => ({ level: "1" }),
  controls: () => [getGuideLevelControl(TAB_EAR)],
  stage: ({ level }) => {
    const { shown } = getGuideTabEarLevel(level);
    const rhythm = level === "3";
    return { html: buildGuideTabSVG(shown, { rhythm }), label: describeTab(shown, getGuideTabNames(), { rhythm }) };
  },
  caption: ({ level }) => getGuideTabLevel("tablature-ear", tabEarLevelLabel, level),
  actions: getGuideListenAction,
  play: ({ level }, action, mark) => playTab(getGuideTabEarLevel(level).beats, { instrument: getTabInstrument(), bpm: 90, countIn: level === "3" ? TAB_EAR_COUNT_IN : 0, onBeat: mark })
});

/** Nur auf dem Bass: Handylautsprecher geben tiefe Töne leise wieder */
function getGuideBassNote() {
  return getTabInstrument() === "bass" ? getLocalizedGuideCopy().bassNote : "";
}

registerGuideLayout("tablature-ear", () => [
  { heading: "try", figure: "guide-tab-ear-quiz", note: getGuideBassNote() },
  { heading: "levels", figure: "guide-tab-ear-levels" },
  { heading: "buttons", buttons: ["startNote", "phrase", "tempo", "compare", "asWritten"] }
]);

// ---------- Spielzeichen ----------

const GUIDE_TAB_SIGN_TASKS = Object.freeze({
  meaning: { right: "bend", choices: ["open", "slide", "vibrato", "bend"] },
  hear: { right: "hammer", choices: ["pluck", "hammer", "slide", "bend"] }
});
const GUIDE_TAB_SIGN_AT = Object.freeze({ s: 3, f: 5 });
const GUIDE_TAB_SIGN_GROUPS = Object.freeze({ run: 5, down: 7, tone: 7 }); // Startbund je Gruppe der Stufe 3

/** Was zu sehen und zu hören ist: { beats, bpm } */
function getGuideTabSign(task, key) {
  if (task === "hear") return { beats: TAB_SYMBOL_EAR_OPTIONS[key].beats(GUIDE_TAB_SIGN_AT), bpm: TAB_SYMBOL_EAR_BPM.run };
  return { beats: TAB_SYMBOL_CATALOG[key].beats, bpm: TAB_SYMBOL_BPM[key] };
}

/** Zeichen im Druck. Wenige Schläge rücken zusammen, damit ein Bogen nicht durch das ganze Bild läuft. */
function buildGuideTabSignSVG(beats) {
  const tail = beats.length > 3 ? 40 : 110;
  return buildGuideTabSVG(beats, { instrument: "guitar", signRoom: true, gap: 13, lead: tail - 20, tail });
}

/** Fragezeichen an der Stelle des Klangbilds, gleich hoch */
function buildGuideCoverSVG(height) {
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${height}" aria-hidden="true" focusable="false">` +
    `<rect class="kf-block is-ask" x="2" y="4" width="${KFIG_WIDTH - 4}" height="${height - 8}" rx="12"/><text class="kf-symbol is-ask" x="${KFIG_WIDTH / 2}" y="${height / 2 + 9}">?</text></svg>`;
}

registerGuideQuiz("guide-tab-sign-quiz", {
  tasks: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("tablature-symbols");
    return Object.entries(GUIDE_TAB_SIGN_TASKS).map(([value, { right }]) => ({ value, label: quiz[value].name, right }));
  },
  hasLongAnswers: () => true,
  answers: task => GUIDE_TAB_SIGN_TASKS[task].choices.map(key => {
    if (task === "meaning") return { value: key, label: TAB_SYMBOL_CATALOG[key].meaning() };
    const { beats, web, look } = TAB_SYMBOL_EAR_OPTIONS[key];
    const { f } = GUIDE_TAB_SIGN_AT;
    return {
      value: key, label: web(f), name: look({ from: f, to: f + 2 }),
      icon: buildTabSVG(beats(GUIDE_TAB_SIGN_AT), { strings: 6, width: 128, gap: 8, digit: 13, lead: 24, tail: 48, clef: false, bar: false, signRoom: true })
    };
  }),
  copy: () => getLocalizedCategoryHelpGuide("tablature-symbols").quiz,
  wrong: ({ task }, { value }) => {
    const { name, web, clue } = (task === "hear" ? TAB_SYMBOL_EAR_OPTIONS : TAB_SYMBOL_CATALOG)[value];
    return fillGuideText(getLocalizedCategoryHelpGuide("tablature-symbols").quiz[task].wrong, {
      name: escapeHtml(name()), clue: clue ? escapeHtml(clue()) : "", sign: task === "hear" ? "" : `<code dir="ltr">${escapeHtml(web.join(" "))}</code>`
    });
  },
  stage: ({ task, solved }) => {
    const { right } = GUIDE_TAB_SIGN_TASKS[task];
    const sign = getGuideTabSign(task, right);
    const shown = solved || task === "meaning" ? sign.beats : [{ notes: [GUIDE_TAB_SIGN_AT] }];
    const look = task === "meaning" ? TAB_SYMBOL_CATALOG[right].look() : solved ? TAB_SYMBOL_EAR_OPTIONS[right].look({ from: GUIDE_TAB_SIGN_AT.f, to: GUIDE_TAB_SIGN_AT.f + 2 }) : describeTab(shown, getTabStringNames("guitar"));
    return {
      html: buildGuideTabSignSVG(shown) + (solved ? buildTabSignCurveSVG(sign) : buildGuideCoverSVG(74)),
      label: solved ? `${look}: ${(task === "meaning" ? TAB_SYMBOL_CATALOG : TAB_SYMBOL_EAR_OPTIONS)[right].name()}` : `${look}, ?`
    };
  },
  play: ({ task, answer }, mark) => playTab(getGuideTabSign(task, answer).beats, { ...getGuideTabSign(task, answer), onBeat: mark })
});

/** Zeichen der Stufe 3, die nebeneinander zur Wahl stehen */
function getGuideTabEarSigns(group) {
  const at = { s: GUIDE_TAB_SIGN_AT.s, f: GUIDE_TAB_SIGN_GROUPS[group] };
  return Object.entries(TAB_SYMBOL_EAR_OPTIONS).filter(([, option]) => option.group === group)
    .map(([key, option]) => ({ key, name: option.name(), clue: option.clue(), beats: option.beats(at), look: option.look({ from: at.f, to: at.f + (group === "down" ? -2 : 2) }) }));
}

/** Bilder nebeneinander, je eines pro Spielweise */
function buildGuideTabSignTilesSVG(signs) {
  const boxW = (KFIG_WIDTH - 6) / 2;
  const rowH = 96;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${Math.ceil(signs.length / 2) * (rowH + 6)}" aria-hidden="true" focusable="false">${signs.map(({ name, beats }, i) => {
    const x = (i % 2) * (boxW + 6);
    const y = Math.floor(i / 2) * (rowH + 6);
    const picture = buildTabSVG(beats, { strings: 6, width: 140, gap: 8, digit: 13, lead: 28, tail: 54, clef: false, bar: false, signRoom: true });
    return `<g data-kf-step="${i}"><rect class="kf-block" x="${x + 2}" y="${y + 2}" width="${boxW - 4}" height="${rowH}" rx="12"/>${placeGuideGlyph(picture, x + boxW / 2, y + 40)}` +
      `<text class="kf-degree" x="${x + boxW / 2}" y="${y + rowH - 8}">${escapeHtml(name)}</text></g>`;
  }).join("")}</svg>`;
}

/** Kürzel wie in Internet-Tabs, der Name steht erst nach dem Tipp da. „let ring“ ohne Strichlinie, sonst bräche es um. */
function getGuideTabSignOption(value) {
  const { web, name } = TAB_SYMBOL_CATALOG[value];
  const label = value === "stacked" ? web.join("·") : value === "letRing" ? "let ring" : web.join(" ");
  return { value, label, name: nameWithVisibleText(label, name()), ltr: true };
}

registerKnowledgeFigure("guide-tab-sign-levels", {
  initial: () => ({ level: "1", sign1: "hammer", sign2: "palm", group: "run" }),
  controls: ({ level }) => {
    const copy = getLocalizedCategoryHelpGuide("tablature-symbols").signs;
    const second = level === "3"
      ? { key: "group", label: copy.group, options: Object.keys(GUIDE_TAB_SIGN_GROUPS).map(value => ({ value, label: copy[value] })) }
      : { key: `sign${level}`, label: copy.sign, variant: "quad", options: getTabSymbolKeys(Number(level)).map(getGuideTabSignOption) };
    return [getGuideLevelControl(TAB_SYMBOLS), second];
  },
  stage: figState => {
    if (figState.level === "3") {
      const signs = getGuideTabEarSigns(figState.group);
      return { html: buildGuideTabSignTilesSVG(signs), label: signs.map(({ name, look }) => `${name}: ${look}`).join(", ") };
    }
    const { beats, look } = TAB_SYMBOL_CATALOG[figState[`sign${figState.level}`]];
    return { html: buildGuideTabSignSVG(beats), label: look() };
  },
  caption: figState => {
    if (figState.level === "3") return getGuideTabEarSigns(figState.group).map(({ name, clue }) => `<strong>${escapeHtml(name)}:</strong> ${escapeHtml(clue)}`).join("<br>");
    const { name, meaning } = TAB_SYMBOL_CATALOG[figState[`sign${figState.level}`]];
    return `<strong>${escapeHtml(name())}.</strong> ${escapeHtml(meaning())}.`;
  },
  // Auf- und Abschlag, Klammer und Tapping bleiben stumm wie in der Übung (TAB_SYMBOL_BPM)
  actions: figState => figState.level === "3" || TAB_SYMBOL_BPM[figState[`sign${figState.level}`]] ? getGuideListenAction() : [],
  play: (figState, action, mark) => {
    if (figState.level !== "3") {
      const key = figState[`sign${figState.level}`];
      if (TAB_SYMBOL_BPM[key]) playTab(TAB_SYMBOL_CATALOG[key].beats, { bpm: TAB_SYMBOL_BPM[key], letRing: key === "letRing", onBeat: mark });
      else audioEngine.stopPlayback();
      return;
    }
    // Eine Spielweise nach der anderen, dazwischen eine Viertelpause
    const queue = getGuideTabEarSigns(figState.group).flatMap(({ beats }, i) => [...beats.map(beat => ({ beat, i })), { beat: { notes: [] }, i: -1 }]);
    playTab(queue.map(({ beat }) => beat), { bpm: TAB_SYMBOL_EAR_BPM[figState.group], onBeat: step => mark(queue[step]?.i ?? -1) });
  }
});

registerGuideLayout("tablature-symbols", () => [
  { heading: "try", figure: "guide-tab-sign-quiz", note: getLocalizedCategoryHelpGuide("tablature-symbols").quizNote },
  { heading: "levels", figure: "guide-tab-sign-levels", note: getLocalizedCategoryHelpGuide("tablature-symbols").legend },
  { heading: "buttons", buttons: ["hint", "compare"] }
]);

// ---------- Akkorde im Tab ----------

const GUIDE_TAB_CHORD_TASKS = Object.freeze({
  grip: { level: 1, right: "9:min", choices: ["4:maj", "4:min", "9:maj", "9:min"] },
  third: { level: 1, right: "4:maj", choices: ["4:maj", "4:min", "9:maj", "9:min"] },
  broken: { level: 3, right: "0:maj", choices: ["0:maj", "7:maj", "9:min", "2:maj"] }
});
// Griffe je Stufe, in Stufe 4 zweimal dieselbe Form und ein Powerchord
const GUIDE_TAB_CHORD_LEVELS = Object.freeze({
  1: ["4:maj", "9:min", "0:maj"], 2: ["4:7", "9:7", "2:7"], 3: ["9:min", "0:maj"], 4: ["5:maj", "7:maj", "9:5"]
});

/** Aufgabe wie in js/tab-chords.js, nur mit festem Zupfmuster */
function getGuideTabChordTask(task) {
  const { level, right } = GUIDE_TAB_CHORD_TASKS[task];
  const frets = getTabChordOpenGrip(right);
  return { level, frets, pick: level === 3 ? listTabChordPicks(frets)[0] : null, targetItem: { key: right } };
}

/** Griff auf dem Griffbrett: nur Bundzahlen oder Tonnamen mit dem Grundton in Salbei */
function getGuideGripDots(key, frets, hasNames = true) {
  const { root } = parseTabChord(key);
  return getTabChordNotes(frets).map(({ s, f }) => {
    const interval = (TAB_INSTRUMENTS.guitar.strings[s] + f - root + 12) % 12;
    const isInChord = getFretboardQualityDef(parseTabChord(key).quality).intervals.includes(interval);
    return { s, f, text: !hasNames ? String(f) : isInChord ? spellTabChordTone(key, interval) : getGuidePlaceNote(`${s}-${f}`, "guitar"), role: !hasNames || interval ? "seventh" : "root", isInChord };
  });
}

function getGuideTabChordBeats(ex) {
  return ex.pick ? buildTabChordPickBeats(ex.frets, ex.pick) : buildTabChordStrum(ex.frets);
}

registerGuideQuiz("guide-tab-chord-quiz", {
  tasks: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("tablature-chords");
    return Object.entries(GUIDE_TAB_CHORD_TASKS).map(([value, { right }]) => ({ value, label: quiz[value].name, right }));
  },
  answers: task => GUIDE_TAB_CHORD_TASKS[task].choices.map(key => ({ value: key, label: getTabChordSymbol(key), name: getTabChordSpokenName(key) })),
  copy: () => getLocalizedCategoryHelpGuide("tablature-chords").quiz,
  wrong: ({ task }, { value }) => explainTabChordChoice(getGuideTabChordTask(task), value).map(escapeHtml).join(". "),
  values: () => ({ ...Object.fromEntries(["4:maj", "4:min", "9:min", "0:maj"].map(key => [key, `<strong><bdi>${escapeHtml(getTabChordSymbol(key))}</bdi></strong>`])), g: escapeHtml(getTabStringNames("guitar")[3]) }),
  stage: ({ task, solved }) => {
    const ex = getGuideTabChordTask(task);
    const names = getTabStringNames("guitar");
    const beats = getGuideTabChordBeats(ex).map(beat => ({ ...beat, dur: TAB_QUARTER }));
    const dots = getGuideGripDots(ex.targetItem.key, ex.frets, solved);
    return {
      html: buildGuideTabSVG(beats, { instrument: "guitar" }) + buildGuideNeckSVG({ names, from: 0, to: 4, dots, steps: false }),
      label: `${tr("Tabulatur", "Tablature")}: ${describeTab(beats, names)}${solved ? `, ${dots.map(dot => dot.text).join(" – ")}` : ""}`
    };
  },
  play: ({ task, answer }, mark) => {
    const ex = getGuideTabChordTask(task);
    playTab(getTabChordComparisonBeats(ex, answer), { bpm: TAB_CHORDS_BPM, onBeat: step => mark(answer === ex.targetItem.key ? step : -1) });
  }
});

/** Griffe einer Stufe als Schläge, words = Akkordname unter dem ersten Schlag */
function getGuideTabChordLevel(level) {
  const beats = [];
  const words = GUIDE_TAB_CHORD_LEVELS[level].map(key => {
    const frets = level === "4" ? buildTabChordMovableGrip(key, 0) : getTabChordOpenGrip(key);
    const word = { i: beats.length, text: getTabChordSymbol(key), key, frets };
    beats.push(...(level === "3" ? buildTabChordPickBeats(frets, listTabChordPicks(frets)[0]) : [{ notes: getTabChordNotes(frets), dur: 24 }]));
    return word;
  });
  return { beats, words };
}

registerKnowledgeFigure("guide-tab-chord-levels", {
  initial: () => ({ level: "1" }),
  controls: () => [getGuideLevelControl(TAB_CHORDS)],
  stage: ({ level }) => {
    const { beats, words } = getGuideTabChordLevel(level);
    const names = getTabStringNames("guitar");
    // Ohne Notenwerte: Die Kreise um halbe Noten gehören hier nicht hin
    const shown = beats.map(({ notes }) => ({ notes }));
    return { html: buildGuideTabSVG(shown, { instrument: "guitar" }) + buildGuideTabWordsSVG(words, beats.length), label: `${words.map(word => word.text).join(", ")}: ${describeTab(shown, names)}` };
  },
  caption: ({ level }) => getGuideTabLevel("tablature-chords", tabChordsLevelLabel, level),
  actions: getGuideListenAction,
  play: ({ level }, action, mark) => playTab(getGuideTabChordLevel(level).beats, { bpm: TAB_CHORDS_BPM, onBeat: mark })
});

registerGuideLayout("tablature-chords", () => [
  { heading: "try", figure: "guide-tab-chord-quiz" },
  { heading: "levels", figure: "guide-tab-chord-levels", note: getLocalizedCategoryHelpGuide("tablature-chords").places },
  { heading: "buttons", buttons: ["hearChord", "compare"] }
]);

// ---------- Griffe setzen ----------

const GUIDE_TAB_PLACE_TASKS = Object.freeze({
  note: { right: "1-3", places: [[1, 2], [1, 3], [2, 2], [2, 3]] },
  chord: { right: "3-2", places: [[3, 1], [3, 2], [1, 3], [1, 2]], key: "2:maj", given: [-1, -1, 0, -1, 3, 2] }
});
const GUIDE_TAB_PLACE_NOTE = 0; // C
// Griffe für C-Dur, gewertet wird mit checkTabPlaceGrip wie in der Übung
const GUIDE_TAB_GRIPS = Object.freeze({
  full: [-1, 3, 2, 0, 1, 0], few: [-1, 3, 2, 0, -1, -1], bass: [0, 3, 2, 0, 1, 0], foreign: [-1, 3, 2, 2, 1, 0], missing: [-1, 3, 2, -1, 1, -1]
});
const GUIDE_TAB_GRIP_CHORD = "0:maj";

function getGuidePlaceInstrument(task) {
  return task === "chord" ? "guitar" : getTabInstrument();
}

registerGuideQuiz("guide-tab-place-quiz", {
  tasks: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("tablature-place");
    return Object.entries(GUIDE_TAB_PLACE_TASKS).map(([value, { right }]) => ({ value, label: quiz[value].name, right }));
  },
  hasLongAnswers: () => true,
  answers: task => getGuidePlaceAnswers(GUIDE_TAB_PLACE_TASKS[task].places, getGuidePlaceInstrument(task)),
  copy: () => getLocalizedCategoryHelpGuide("tablature-place").quiz,
  wrong: ({ task }, { value }) => fillGuideText(getLocalizedCategoryHelpGuide("tablature-place").quiz[task].wrong, { note: escapeHtml(getGuidePlaceNote(value, getGuidePlaceInstrument(task))) }),
  values: () => ({
    c: escapeHtml(getTabPlacePcShortName(GUIDE_TAB_PLACE_NOTE)),
    path: `<bdi dir="ltr">${[0, 1, 2, 3].map(f => escapeHtml(getGuidePlaceNote(`1-${f}`, getTabInstrument()))).join(" – ")}</bdi>`,
    d: `<strong><bdi>${escapeHtml(getTabChordSymbol("2:maj"))}</bdi></strong>`,
    tones: `<bdi dir="ltr">${[0, 4, 7].map(interval => escapeHtml(spellTabChordTone("2:maj", interval))).join(" – ")}</bdi>`
  }),
  stage: ({ task, solved }) => {
    const instrument = getGuidePlaceInstrument(task);
    const names = getTabStringNames(instrument);
    const { places, key, given } = GUIDE_TAB_PLACE_TASKS[task];
    const dots = task === "note"
      ? (solved ? getTabPlaceSpots(GUIDE_TAB_PLACE_NOTE, 0, instrument).map(spot => ({ ...spot, text: getTabPlacePcShortName(GUIDE_TAB_PLACE_NOTE), quiet: spot.s !== 1 })) : getGuideAskDots(places))
      : solved ? getGuideGripDots(key, getTabChordOpenGrip(key)) : [...getGuideGripDots(key, given), ...getGuideAskDots(places)];
    return { html: buildGuideNeckSVG({ names, from: 0, to: 4, dots }), label: `${tr("Griffbrett", "Fretboard")}: ${dots.map(dot => `${getTabInputPlaceName(dot, instrument)}: ${dot.text}`).join("; ")}` };
  },
  play: ({ task, answer, solved }, mark) => {
    const { key } = GUIDE_TAB_PLACE_TASKS[task];
    if (task === "chord" && solved) playTab(buildTabChordStrum(getTabChordOpenGrip(key)), { bpm: TAB_CHORDS_BPM });
    else playTab([{ notes: [parseTabInputKey(answer)] }], { instrument: getGuidePlaceInstrument(task), bpm: TAB_PLACE_NOTE_BPM });
  }
});

/** Beispiel je Stufe: eine Stelle und ihre Zwillinge, alle Stellen in einem höheren Ausschnitt, dann Griffe */
function getGuideTabPlaceLevel(level) {
  const instrument = Number(level) < 3 ? getTabInstrument() : "guitar";
  if (instrument === "bass" || Number(level) < 3) {
    const from = level === "1" ? 0 : 5;
    const text = getTabPlacePcShortName(GUIDE_TAB_PLACE_NOTE);
    return { instrument, from, dots: getTabPlaceSpots(GUIDE_TAB_PLACE_NOTE, from, instrument).map((spot, i) => ({ ...spot, text, quiet: level === "1" && i > 0 })) };
  }
  const key = { 3: "2:maj", 4: "0:7", 5: "5:maj" }[level];
  const frets = level === "5" ? buildTabChordMovableGrip(key, 0) : getTabChordOpenGrip(key);
  return { instrument, from: level === "5" ? 1 : 0, key, frets, dots: getGuideGripDots(key, frets) };
}

registerKnowledgeFigure("guide-tab-place-levels", {
  initial: () => ({ level: "1" }),
  controls: () => [getGuideLevelControl(TAB_PLACE)],
  stage: ({ level }) => {
    const { instrument, from, key, dots } = getGuideTabPlaceLevel(level);
    return {
      html: buildGuideNeckSVG({ names: getTabStringNames(instrument), from, to: from + TAB_INPUT_COLUMNS - 1, dots }),
      label: `${key ? `${getTabChordSpokenName(key)}, ` : ""}${getTabPlaceWindowText(from)}: ${dots.map(dot => `${getTabInputPlaceName(dot, instrument)}: ${dot.text}`).join("; ")}`
    };
  },
  caption: ({ level }) => getGuideTabLevel("tablature-place", tabPlaceLevelLabel, level),
  actions: getGuideListenAction,
  play: ({ level }, action, mark) => {
    const { instrument, frets, dots } = getGuideTabPlaceLevel(level);
    if (frets) playTab(buildTabChordStrum(frets), { bpm: TAB_CHORDS_BPM });
    else playTab(dots.map(({ s, f }) => ({ notes: [{ s, f }] })), { instrument, bpm: TAB_PLACE_NOTE_BPM, onBeat: mark });
  }
});

/** Urteil der Übung über einen Griff für C-Dur: { isOk, text } */
function judgeGuideTabGrip(id) {
  const frets = GUIDE_TAB_GRIPS[id];
  const result = checkTabPlaceGrip(GUIDE_TAB_GRIP_CHORD, frets);
  const ex = { instrument: "guitar", isChord: true, frets, targetItem: { key: GUIDE_TAB_GRIP_CHORD, short: getTabChordSymbol(GUIDE_TAB_GRIP_CHORD) } };
  return { isOk: result.kind === "ok", strings: result.strings, text: result.kind === "ok" ? getLocalizedCategoryHelpGuide("tablature-place").grips.texts[id] : explainTabPlaceGrip(ex, result).map(escapeHtml).join(". ") };
}

registerKnowledgeFigure("guide-tab-grips", {
  initial: () => ({ grip: "few" }),
  controls: () => {
    const { label, names } = getLocalizedCategoryHelpGuide("tablature-place").grips;
    return [{ key: "grip", label, variant: "words", options: Object.keys(GUIDE_TAB_GRIPS).map(value => ({ value, label: names[value] })) }];
  },
  stage: ({ grip }) => {
    const { strings } = judgeGuideTabGrip(grip);
    const dots = getGuideGripDots(GUIDE_TAB_GRIP_CHORD, GUIDE_TAB_GRIPS[grip]).map(dot => strings.includes(dot.s) ? { ...dot, role: "third" } : dot);
    return { html: buildGuideNeckSVG({ names: getTabStringNames("guitar"), from: 0, to: 4, dots }), label: `${getTabChordSpokenName(GUIDE_TAB_GRIP_CHORD)}: ${dots.map(dot => `${getTabInputPlaceName(dot, "guitar")}: ${dot.text}`).join("; ")}` };
  },
  caption: ({ grip }) => {
    const { isOk, text } = judgeGuideTabGrip(grip);
    const { counts, fails } = getLocalizedCategoryHelpGuide("tablature-place").grips;
    return `<strong>${isOk ? `✓ ${counts}` : `✗ ${fails}`}</strong> ${text}`;
  },
  actions: getGuideListenAction,
  play: ({ grip }) => playTab(buildTabChordStrum(GUIDE_TAB_GRIPS[grip]), { bpm: TAB_CHORDS_BPM })
});

registerGuideLayout("tablature-place", () => {
  const { guitarOnly } = getLocalizedCategoryHelpGuide("tablature-place");
  return [
    { heading: "try", figure: "guide-tab-place-quiz" },
    { heading: "levels", figure: "guide-tab-place-levels", note: getTabInstrument() === "bass" ? guitarOnly : "" },
    { heading: "grips", figure: "guide-tab-grips" },
    { heading: "buttons", buttons: ["muteString", "clearBoard", "targetSound", "check"], note: getLocalizedGuideCopy().keyboardNote }
  ];
});

// ---------- Tab-Diktat ----------

// D0 D2 G0 und G0 G2 H0: liegen auf Gitarre wie Bass an denselben Stellen, die H-Saite hat nur die Gitarre
const GUIDE_TAB_DICTATION_TASKS = Object.freeze({
  next: { right: "3-0", beats: [[2, 0], [2, 2], [3, 0]], places: [[2, 3], [3, 0], [3, 2], [1, 3]] },
  twin: { right: "3-4", beats: [[3, 0], [3, 2], [4, 0]], places: [[3, 3], [3, 4], [4, 1], [2, 4]], guitarOnly: true }
});
const GUIDE_TAB_DICTATION_LEVELS = Object.freeze({ 1: [1, 4], 2: [2, 1], 3: [3, 0], 4: [2, 2] });

function getGuideTabDictationBeats(task) {
  return GUIDE_TAB_DICTATION_TASKS[task].beats.map(([s, f]) => ({ notes: [{ s, f }] }));
}

registerGuideQuiz("guide-tab-dictation-quiz", {
  tasks: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("tablature-dictation");
    return Object.entries(GUIDE_TAB_DICTATION_TASKS).filter(([, { guitarOnly }]) => !guitarOnly || getTabInstrument() === "guitar")
      .map(([value, { right }]) => ({ value, label: quiz[value].name, right }));
  },
  hasLongAnswers: () => true,
  answers: task => getGuidePlaceAnswers(GUIDE_TAB_DICTATION_TASKS[task].places, getTabInstrument()),
  copy: () => getLocalizedCategoryHelpGuide("tablature-dictation").quiz,
  wrong: ({ task }, { value }) => {
    const { wrongLow, wrongHigh } = getLocalizedCategoryHelpGuide("tablature-dictation").quiz;
    const beats = getGuideTabDictationBeats(task);
    const isLow = getTabDictationMidi(parseTabInputKey(value)) < getTabDictationMidi(beats[2].notes[0]);
    return fillGuideText(isLow ? wrongLow : wrongHigh, { note: escapeHtml(getGuidePlaceNote(value, getTabInstrument())) });
  },
  values: () => ({ h: escapeHtml(getTabStringNames("guitar")[4]), g: escapeHtml(getTabStringNames("guitar")[3]) }),
  stage: ({ task, solved }) => {
    const instrument = getTabInstrument();
    const names = getTabStringNames(instrument);
    const { right, places } = GUIDE_TAB_DICTATION_TASKS[task];
    const beats = getGuideTabDictationBeats(task);
    const isOpen = task === "next" && !solved;
    const shown = isOpen ? [...beats.slice(0, 2), { notes: [] }] : task === "next" ? beats.map((beat, i) => i === 2 ? { ...beat, state: "ok", check: true } : beat) : beats;
    const spots = solved ? [parseTabInputKey(right), ...(task === "twin" ? [beats[2].notes[0]] : [])] : [];
    const dots = solved ? spots.map(spot => ({ ...spot, text: getGuidePlaceNote(getTabInputKey(spot), instrument) })) : getGuideAskDots(places);
    return {
      html: buildGuideTabSVG(shown, { instrument, ask: isOpen ? 2 : -1 }) + buildGuideNeckSVG({ names, from: 0, to: 4, dots, steps: false }),
      label: `${tr("Tabulatur", "Tablature")}: ${describeTab(shown, names)}${isOpen ? "; ?" : ""}. ${tr("Griffbrett", "Fretboard")}: ${dots.map(dot => `${getTabInputPlaceName(dot, instrument)}: ${dot.text}`).join("; ")}`
    };
  },
  // Eine falsche Stelle klingt allein, sonst die ganze Phrase
  play: ({ task, answer, isWrong }, mark) => playTab(isWrong ? [{ notes: [parseTabInputKey(answer)] }] : getGuideTabDictationBeats(task),
    { instrument: getTabInstrument(), bpm: 90, onBeat: step => mark(isWrong ? -1 : step) })
});

registerKnowledgeFigure("guide-tab-dictation-levels", {
  initial: () => ({ level: "1" }),
  controls: () => [getGuideLevelControl(TAB_DICTATION)],
  stage: ({ level }) => {
    const { beats } = getGuideTabPhrase(...GUIDE_TAB_DICTATION_LEVELS[level]);
    const rhythm = level === "3";
    // Was schon dasteht, ist kräftig, der Rest blass
    const shown = beats.map((beat, i) => i || level === "4" ? { ...beat, state: "dim" } : beat);
    return { html: buildGuideTabSVG(shown, { rhythm }), label: describeTab(beats, getGuideTabNames(), { rhythm }) };
  },
  caption: ({ level }) => getGuideTabLevel("tablature-dictation", tabDictationLevelLabel, level),
  actions: getGuideListenAction,
  play: ({ level }, action, mark) => playTab(getGuideTabPhrase(...GUIDE_TAB_DICTATION_LEVELS[level]).beats,
    { instrument: getTabInstrument(), bpm: 90, countIn: level === "3" ? TAB_DICTATION_COUNT_IN : 0, onBeat: mark })
});

registerGuideLayout("tablature-dictation", () => [
  { heading: "try", figure: "guide-tab-dictation-quiz", note: getGuideBassNote() },
  { heading: "levels", figure: "guide-tab-dictation-levels", note: getLocalizedCategoryHelpGuide("tablature-dictation").pale },
  { heading: "buttons", buttons: ["hearPhrase", "ownTab", "deleteNote", "check", "tempo"], note: getLocalizedGuideCopy().keyboardNote }
]);
