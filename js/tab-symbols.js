// =====================================================
// SPIELZEICHEN (tab-symbols): Zeichen im Tab sehen und die Bedeutung wählen, oder umgekehrt
// Jedes Zeichen steht als Druckbild (js/tablature.js) und in der Schreibweise von Internet-Tabs da. Eine Norm gibt es nicht.
// Die Übung bleibt stumm. Der Name eines Zeichens steht erst nach der Antwort da, ein „H“ verriete sonst den Hammer-on.
// =====================================================
"use strict";

const TAB_SYMBOLS = "tab-symbols";
const TAB_SYMBOLS_NEXT_MS = 1900;      // Name und Internet-Form sollen lesbar sein. Ein Tipp geht sofort weiter.
const TAB_SYMBOLS_TAP_GUARD_MS = 250;  // Doppeltipp auf die richtige Antwort überspringt nichts
const TAB_SYMBOLS_CHOICES = 4;

const tabSymbolBeat = (f, tech, extra = {}) => ({ notes: [{ s: 3, f }], tech, ...extra });

/**
 * Katalog, vom Nutzer am 24.12.2026 freigegeben. level: Stufe, in der das Zeichen gesucht wird. web: Zeilen im Internet-Tab.
 * Kein Bild enthält nebenbei ein anderes Zeichen des Katalogs (etwa eine 0), sonst gäbe es zwei richtige Antworten.
 */
const TAB_SYMBOL_CATALOG = Object.freeze({
  open: {
    level: 1, web: ["0"], beats: [tabSymbolBeat(0)], hint: "place",
    name: () => tr("Leersaite", "Open string"),
    meaning: () => tr("Saite ungegriffen spielen", "Play the string without fretting it"),
    look: () => tr("Eine 0 auf der Linie", "A 0 on the line")
  },
  muted: {
    level: 1, web: ["x"], beats: [tabSymbolBeat("x")], hint: "place",
    name: () => tr("Abgedämpfter Ton", "Muted note"),
    meaning: () => tr("Greifhand berührt die Saite nur, kein klarer Ton", "Fretting hand only touches the string, no clear note"),
    look: () => tr("Ein x anstelle der Zahl", "An x instead of the number")
  },
  stacked: {
    level: 1, web: ["7", "7", "5"], beats: [{ notes: [{ s: 1, f: 5 }, { s: 2, f: 7 }, { s: 3, f: 7 }] }], hint: "place",
    name: () => tr("Zahlen übereinander", "Stacked numbers"),
    meaning: () => tr("Töne gleichzeitig anschlagen", "Pluck the notes at the same time"),
    look: () => tr("7, 7 und 5 übereinander", "7, 7 and 5 stacked")
  },
  hammer: {
    level: 1, web: ["5h7"], beats: [tabSymbolBeat(5, "h"), tabSymbolBeat(7)], hint: "pair",
    name: () => tr("Hammer-on", "Hammer-on"),
    meaning: () => tr("Zweiter Ton durch Aufschlagen eines Greiffingers", "Second note comes from a fretting finger striking the string"),
    look: () => tr("5 und 7 mit Bogen, darüber ein H", "5 and 7 joined by an arc, with an H above")
  },
  pull: {
    level: 1, web: ["7p5"], beats: [tabSymbolBeat(7, "p"), tabSymbolBeat(5)], hint: "pair",
    name: () => tr("Pull-off", "Pull-off"),
    meaning: () => tr("Finger abziehen, der tiefere Ton klingt", "Pull the finger off, the lower note sounds"),
    look: () => tr("7 und 5 mit Bogen, darüber ein P", "7 and 5 joined by an arc, with a P above")
  },
  slide: {
    level: 1, web: ["5/7 7\\5"], hint: "pair",
    beats: [tabSymbolBeat(5, "/"), tabSymbolBeat(7, "", { space: 0.8 }), tabSymbolBeat(7, "\\"), tabSymbolBeat(5)],
    name: () => tr("Slide", "Slide"),
    meaning: () => tr("Finger rutscht zum nächsten Bund", "Finger slides to the next fret"),
    look: () => tr("Schrägstrich zwischen 5 und 7, dann zwischen 7 und 5", "A slanted line between 5 and 7, then between 7 and 5")
  },
  bend: {
    level: 1, web: ["7b8"], beats: [tabSymbolBeat(7, "b")], hint: "pitch",
    name: () => tr("Bending", "Bend"),
    meaning: () => tr("Saite zur Seite ziehen, der Ton steigt", "Push the string sideways, the note rises"),
    look: () => tr("7 mit gebogenem Pfeil nach oben, darüber ½", "7 with a curved arrow pointing up, ½ above it")
  },
  vibrato: {
    level: 1, web: ["7~"], beats: [tabSymbolBeat(7, "~")], hint: "pitch",
    name: () => tr("Vibrato", "Vibrato"),
    meaning: () => tr("Der Ton bebt leicht", "The note wavers slightly"),
    look: () => tr("7 mit einer Wellenlinie darüber", "7 with a wavy line above")
  },
  release: {
    level: 2, web: ["7b9r7"], beats: [tabSymbolBeat(7, "br", { amount: "full" }), tabSymbolBeat(7)], hint: "amount",
    name: () => tr("Bending mit Release", "Bend and release"),
    meaning: () => tr("Ziehen und wieder zurücklassen", "Bend up, then let it back down"),
    look: () => tr("7 mit Pfeil nach oben und wieder nach unten, darüber full", "7 with an arrow going up and back down, full above it")
  },
  bendHalf: {
    level: 2, web: ["7b8"], beats: [tabSymbolBeat(7, "b", { amount: "½" })], hint: "amount",
    name: () => tr("Halbton-Bending", "Half-step bend"),
    meaning: () => tr("Einen Halbton hochziehen", "Bend up by a half step"),
    look: () => tr("7 mit gebogenem Pfeil nach oben, darüber ½", "7 with a curved arrow pointing up, ½ above it")
  },
  bendFull: {
    level: 2, web: ["7b9"], beats: [tabSymbolBeat(7, "b", { amount: "full" })], hint: "amount",
    name: () => tr("Ganzton-Bending", "Whole-step bend"),
    meaning: () => tr("Einen Ganzton hochziehen", "Bend up by a whole step"),
    look: () => tr("7 mit gebogenem Pfeil nach oben, darüber full", "7 with a curved arrow pointing up, full above it")
  },
  palm: {
    level: 2, web: ["PM---"], beats: [3, 3, 3].map(f => ({ notes: [{ s: 0, f }], tech: "pm" })), hint: "words",
    name: () => tr("Palm Mute", "Palm mute"),
    meaning: () => tr("Handballen dämpft, der Ton bleibt erkennbar", "Side of the hand damps, the note stays recognizable"),
    look: () => tr("Drei Zahlen, darüber P.M. mit Strichlinie", "Three numbers, with P.M. and a dashed line above")
  },
  letRing: {
    level: 2, web: ["let ring---"], beats: [[1, 3], [2, 2], [4, 1]].map(([s, f]) => ({ notes: [{ s, f }], tech: "lr" })), hint: "words",
    name: () => tr("Let ring", "Let ring"),
    meaning: () => tr("Töne ineinander klingen lassen", "Let the notes sound into each other"),
    look: () => tr("Drei Zahlen, darüber let ring mit Strichlinie", "Three numbers, with let ring and a dashed line above")
  },
  harmonic: {
    level: 2, web: ["<12>"], beats: [tabSymbolBeat(12, "nh")], hint: "touch",
    name: () => tr("Flageolett", "Natural harmonic"),
    meaning: () => tr("Saite über dem Bund nur leicht berühren", "Only touch the string lightly above the fret"),
    look: () => tr("12 in einer Raute, darüber N.H.", "12 inside a diamond, with N.H. above")
  },
  tapping: {
    level: 2, web: ["12t"], beats: [tabSymbolBeat(12, "t")], hint: "hand",
    name: () => tr("Tapping", "Tapping"),
    meaning: () => tr("Finger der Anschlagshand schlägt auf den Bund", "A picking-hand finger strikes the fret"),
    look: () => tr("12 mit einem T darüber", "12 with a T above")
  },
  trill: {
    level: 2, web: ["5tr7"], beats: [tabSymbolBeat(5, "tr"), tabSymbolBeat("(7)")], hint: "hand",
    name: () => tr("Triller", "Trill"),
    meaning: () => tr("Schnell zwischen zwei Tönen wechseln", "Switch quickly between two notes"),
    look: () => tr("5 und 7 in Klammern, darüber tr mit Wellenlinie", "5 and a 7 in brackets, with tr and a wavy line above")
  },
  down: {
    level: 2, web: ["d"], beats: [tabSymbolBeat(5, "down")], hint: "stroke",
    name: () => tr("Abschlag", "Downstroke"),
    meaning: () => tr("Nach unten anschlagen", "Strike the string downwards"),
    look: () => tr("5, darüber ein eckiger Bogen, unten offen", "5 with a square bracket above, open at the bottom")
  },
  up: {
    level: 2, web: ["u"], beats: [tabSymbolBeat(5, "up")], hint: "stroke",
    name: () => tr("Aufschlag", "Upstroke"),
    meaning: () => tr("Nach oben anschlagen", "Strike the string upwards"),
    look: () => tr("5, darüber ein V", "5 with a V above")
  },
  bracket: {
    level: 2, web: ["(5)"], beats: [tabSymbolBeat("(5)")], hint: "bracket",
    name: () => tr("Zahl in Klammern", "Number in brackets"),
    meaning: () => tr("Klingt weiter oder wird nur leise gespielt", "Keeps ringing or is played only softly"),
    look: () => tr("5 in Klammern", "5 in brackets")
  }
});

/** Leicht zu verwechseln: Falsche Antworten kommen zuerst aus der Gruppe des gesuchten Zeichens */
const TAB_SYMBOL_GROUPS = Object.freeze([
  ["open", "muted", "stacked"],
  ["hammer", "pull", "slide"],
  ["slide", "bend", "vibrato"],
  ["bendHalf", "bendFull", "release"],
  ["palm", "letRing"],
  ["palm", "muted", "harmonic"],
  ["tapping", "hammer", "pull"],
  ["tapping", "trill"],
  ["trill", "vibrato"],
  ["down", "up"]
]);

/** Nie in derselben Aufgabe, sonst wären zwei Antworten vertretbar */
const TAB_SYMBOL_CONFLICTS = Object.freeze([
  ["bend", "bendHalf"], ["bend", "bendFull"], ["bend", "release"],
  ["release", "bendFull"],                     // im Bild des Release steht „full“
  ["trill", "hammer"], ["trill", "pull"],      // ein Triller besteht aus Hammer-ons und Pull-offs
  ["bracket", "letRing"], ["bracket", "harmonic"], ["bracket", "trill"],
  ["up", "vibrato"]                            // „v“ steht in manchen Internet-Tabs für Vibrato
]);

let tabSymbolsKeysBound = false;

function tabSymbolsLevelLabel(level) {
  return { 1: tr("Grundzeichen", "Basic signs"), 2: tr("Weitere Zeichen", "More signs") }[level] || "";
}

function tabSymbolsLevelDesc(level) {
  return {
    1: tr("Hammer-on, Slide, Bending und mehr", "Hammer-on, slide, bend and more"),
    2: tr("Palm Mute, Triller, Anschlag und mehr", "Palm mute, trill, strokes and more")
  }[level] || "";
}

// ---------- Aufgaben ----------

function getTabSymbolKeys(level) {
  return Object.keys(TAB_SYMBOL_CATALOG).filter(key => TAB_SYMBOL_CATALOG[key].level === level);
}

function isTabSymbolConflict(a, b) {
  return TAB_SYMBOL_CONFLICTS.some(pair => pair.includes(a) && pair.includes(b));
}

/** Vier Antworten: zuerst Verwechselbares, dann Zeichen derselben Stufe, zuletzt die der ersten */
function pickTabSymbolChoices(target, level) {
  const isRelated = key => TAB_SYMBOL_GROUPS.some(group => group.includes(target) && group.includes(key));
  const rank = key => (isRelated(key) ? 0 : TAB_SYMBOL_CATALOG[key].level === level ? 1 : 2);
  const candidates = shuffleNotationArray(Object.keys(TAB_SYMBOL_CATALOG).filter(key => key !== target && TAB_SYMBOL_CATALOG[key].level <= level))
    .sort((a, b) => rank(a) - rank(b));
  const picked = [target];
  candidates.forEach(key => {
    if (picked.length < TAB_SYMBOLS_CHOICES && !picked.some(other => isTabSymbolConflict(key, other))) picked.push(key);
  });
  return shuffleNotationArray(picked);
}

/** asksSign: Bedeutung steht oben, gesucht ist das Zeichen. Sonst umgekehrt. */
function buildTabSymbolsExercise(level, key, asksSign, choices = pickTabSymbolChoices(key, level)) {
  const ex = {
    type: TAB_SYMBOLS, level, bars: [], asksSign, choices, targetItem: { key },
    reviewScope: TAB_SYMBOLS, reviewKey: key, wrongKeys: [], isSolved: false
  };
  refreshTabSymbolsLabels(ex);
  return ex;
}

function refreshTabSymbolsLabels(ex) {
  const symbol = TAB_SYMBOL_CATALOG[ex.targetItem.key];
  Object.assign(ex.targetItem, { short: symbol.name(), label: symbol.meaning() });
}

function generateTabSymbolsExercise() {
  const level = Number(getExerciseModeCurrentLevel(TAB_SYMBOLS)) || 1;
  const prev = state.currentExercise;
  const lastKey = prev?.type === TAB_SYMBOLS ? prev.reviewKey : null;
  const keys = getTabSymbolKeys(level).filter(key => key !== lastKey);
  return buildTabSymbolsExercise(level, pickTargetKeyWithSessionReview(TAB_SYMBOLS, keys, lastKey), Math.random() < 0.5);
}

// ---------- Texte ----------

/** Internet-Form in einer Zeile, für Fließtext und Vorlesen */
function getTabSymbolWebText(key) {
  const { web } = TAB_SYMBOL_CATALOG[key];
  // In Urdu und Arabisch links nach rechts isolieren, sonst wird aus „PM---“ ein „---PM“
  const text = ["ur", "ar"].includes(getAppLanguage()) ? `\u2066${web.join(" ")}\u2069` : web.join(" ");
  return web.length > 1 ? tf("{numbers} untereinander", "{numbers} on top of each other", { numbers: text }) : text;
}

/** Beschreibt nur, was zu sehen ist. Was es bedeutet und wie es heißt, ist die Aufgabe. */
function describeTabSymbol(key) {
  return tf("{look}. Im Internet-Tab: {web}", "{look}. In internet tabs: {web}", { look: TAB_SYMBOL_CATALOG[key].look(), web: getTabSymbolWebText(key) });
}

function getTabSymbolLegendNote() {
  return tr("Tabs sind nicht einheitlich. Es gilt immer die Legende.", "Tabs are not consistent. The key in your tab always decides.");
}

function getTabSymbolHint(ex) {
  return {
    place: tr("Schau, was auf der Linie steht: eine Null, ein x oder mehrere Zahlen zugleich.", "Look at what sits on the line: a zero, an x or several numbers at once."),
    pair: tr("Bei Bogen und Strich schlägst du nur den ersten Ton an. Steigen oder fallen die Zahlen?", "With an arc or a slanted line you pluck only the first note. Do the numbers go up or down?"),
    pitch: tr("Ein Pfeil zeigt, wohin der Ton geht. Bei einer Welle schwankt er.", "An arrow shows where the note goes. With a wavy line it sways."),
    amount: tr("Folge dem Pfeil bis zum Ende. Ein Ganzton entspricht zwei Bünden.", "Follow the arrow to its end. A whole step equals two frets."),
    words: tr("Die Strichlinie zeigt, wie lange es gilt. „Mute“ heißt dämpfen, „ring“ heißt klingen.", "The dashed line shows how long it lasts. “Mute” means damp, “ring” means keep sounding."),
    touch: tr("Raute oder spitze Klammern: Hier wird nicht bis aufs Griffbrett gedrückt.", "A diamond or angle brackets: here you don’t press down to the fretboard."),
    hand: tr("T und tr sind zwei Zeichen. Nur bei tr gehören zwei Töne dazu.", "T and tr are two different signs. Only tr involves two notes."),
    stroke: tr("Im Internet-Tab stehen dafür d und u, vom englischen „down“ und „up“.", "Internet tabs use d and u here, short for “down” and “up”."),
    bracket: tr("Die Klammer nimmt den Ton zurück: Er wird nicht normal angeschlagen.", "The brackets hold the note back: it isn’t plucked as usual.")
  }[TAB_SYMBOL_CATALOG[ex.targetItem.key].hint];
}

function getTabSymbolSolvedNote(key) {
  if (key === "bracket") return tr("Was davon gilt, steht in der Legende.", "The key in the tab tells you which one.");
  if (key === "stacked") return tr("Im Internet-Tab steht es genauso da.", "It looks the same in internet tabs.");
  return tf("Im Internet-Tab oft: {web}", "Often in internet tabs: {web}", { web: getTabSymbolWebText(key) });
}

// ---------- Anzeige ----------

function buildTabSymbolPicture(key, options = {}) {
  const { beats } = TAB_SYMBOL_CATALOG[key];
  const hasRow = beats.length > 1;
  const isStack = beats[0].notes.length > 1;
  return buildTabSVG(beats, {
    width: 116, gap: isStack ? 12.5 : 10.5, digit: isStack ? 13 : 14, clef: false, bar: false,
    lead: hasRow ? 16 : 32, tail: hasRow ? 28 : 88, ...options
  });
}

function buildTabSymbolCode(key) {
  // Jedes Wort für sich, damit „let ring---“ nur am Leerzeichen umbricht
  const words = escapeHtml(TAB_SYMBOL_CATALOG[key].web.join("\n")).replace(/\S+/g, "<span>$&</span>");
  return `<code class="tab-symbol-code" dir="ltr">${words}</code>`;
}

function renderTabSymbolsPanel(ex) {
  const grid = document.getElementById("barsGrid");
  if (!grid) return;
  const { key } = ex.targetItem;
  const mark = ex.isSolved ? " is-correct" : ex.wrongKeys.length ? " is-wrong" : "";
  grid.className = "bars-grid is-notation";
  grid.innerHTML = `<div id="notationStaffPanel" class="notation-staff-panel tab-symbols-panel${mark}">${ex.asksSign
    ? `<p class="tab-symbol-meaning">${escapeHtml(TAB_SYMBOL_CATALOG[key].meaning())}</p>`
    : `<div class="tab-symbol-picture">${buildTabSymbolPicture(key, { label: TAB_SYMBOL_CATALOG[key].look() })}</div>
      <p class="tab-symbol-web"><span>${escapeHtml(tr("Im Internet-Tab", "In internet tabs"))}</span>${buildTabSymbolCode(key)}</p>`}
  </div>`;
}

function renderTabSymbolsAnswer({ ex, btnGrid }) {
  // Fällt der Fokus weg, hält ihn der Antwortbereich selbst, nie die nächste Karte (gehaltenes Enter wäre eine Antwort)
  resetExerciseButtonsGridClasses(btnGrid, { focusable: true });
  btnGrid.classList.add("tab-symbols-grid");
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ["#degreeButtonsGrid"] });
  btnGrid.innerHTML = ex.choices.map(key => {
    const isWrong = ex.wrongKeys.includes(key);
    const status = isWrong ? "wrong" : ex.isSolved && key === ex.targetItem.key ? "correct" : "";
    const label = ex.asksSign ? describeTabSymbol(key) : TAB_SYMBOL_CATALOG[key].meaning();
    return `<button type="button" class="degree-btn tab-symbol-btn${ex.asksSign ? " is-sign" : ""}${ex.asksSign && TAB_SYMBOL_CATALOG[key].web.length > 1 ? " is-stack" : ""}${status ? ` btn-${status}` : ""}${getEntryStatusClass(status)}" data-choice="${key}"${isWrong && !ex.isSolved ? ' aria-disabled="true"' : ""}
      aria-label="${escapeHtml(formatEntryStatusLabel(label, status))}">${ex.asksSign
        ? `<span class="tab-symbol-picture">${buildTabSymbolPicture(key)}</span>${buildTabSymbolCode(key)}`
        : `<span class="tab-symbol-text">${escapeHtml(label)}</span>`}</button>`;
  }).join("");
  btnGrid.querySelectorAll("[data-choice]").forEach(btn => {
    btn.addEventListener("click", event => handleAnswer(btn.dataset.choice, btn, { inputEvent: event }));
  });
  restoreFocus();
}

/** Bühne im Ruhezustand oder mit der letzten Rückmeldung (aus resetCentralStage) */
function renderTabSymbolsStage(ex) {
  const { mode, mascot, texts, isHint } = ex.stage || {};
  if (mode) {
    setCentralStageMode(mode);
    updateStageMascot(mascot);
  }
  const [sub, main, desc] = texts ? texts() : [
    tr("TABULATUR", "TABLATURE"),
    ex.asksSign ? tr("Welches Zeichen passt?", "Which sign fits?") : tr("Was heißt das Zeichen?", "What does the sign mean?"),
    getTabSymbolLegendNote()
  ];
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = desc;
  // Der Hinweis ist länger als ein Zeichenname und steht deshalb kleiner in der Hauptzeile
  document.getElementById("degreeButtonsGrid")?.classList.toggle("has-stage-hint", Boolean(isHint));
  renderStageStreakUI();
  if (!texts) syncExerciseTutorialStageUI(ex);
}

function setTabSymbolsStage(ex, stage) {
  ex.stage = stage;
  if (!document.getElementById("centralStageCard")) return;
  resetCentralStage();
}

function renderTabSymbolsExercise({ ex }) {
  document.getElementById("moduleTitleText").textContent = tr("Spielzeichen", "Playing Signs");
  document.getElementById("targetBarBadge").textContent = tf("Stufe {lvl} • {lbl}", "Level {lvl} • {lbl}", { lvl: ex.level, lbl: tabSymbolsLevelLabel(ex.level) });
  document.getElementById("inputPromptText").textContent = ex.asksSign
    ? tr("Gedruckt und im Internet-Tab:", "In print and in internet tabs:")
    : tr("Passende Bedeutung wählen:", "Pick the matching meaning:");
  renderTabSymbolsPanel(ex);
  bindTabSymbolsKeys();
}

/** Nach einer Antwort: Karten und Tab neu, ohne die Bühne anzufassen */
function refreshTabSymbolsView(ex) {
  renderTabSymbolsAnswer({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  renderTabSymbolsPanel(ex);
  updatePlayButtonUI(false);
  queueFitExerciseLayout(false);
}

/** 1 bis 4 wählt eine Antwort, nur mit eingeschalteten Tastaturkürzeln */
function bindTabSymbolsKeys() {
  if (tabSymbolsKeysBound) return;
  tabSymbolsKeysBound = true;
  document.addEventListener("keydown", e => {
    const ex = state.currentExercise;
    if (state.currentView !== "exercise" || ex?.type !== TAB_SYMBOLS) return;
    // Gehaltenes Enter auf einer Karte beantwortet nicht gleich die nächste Aufgabe
    if (e.repeat && (e.key === "Enter" || e.key === " ") && e.target?.closest?.("#degreeButtonsGrid")) e.preventDefault();
    if (e.defaultPrevented || !areKeyShortcutsEnabled() || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (getOpenModalName() || isExerciseTutorialActive() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
    const choice = /^[1-4]$/.test(e.key) && ex.choices[Number(e.key) - 1];
    if (!choice) return;
    e.preventDefault();
    handleAnswer(choice, document.querySelector(`#degreeButtonsGrid [data-choice="${choice}"]`));
  });
}

// ---------- Hinweis und Antwort ----------

/** Hauptknopf: vor der Lösung „Hinweis“, danach „Nächste Frage“ (playSequence in js/playback.js) */
function pressTabSymbolsMainButton(ex) {
  if (ex.isSolved) {
    advanceTabSymbols(ex);
    return;
  }
  setTabSymbolsStage(ex, { mode: "stage-target", mascot: "thinking", isHint: true, texts: () => [tr("MERKHILFE", "HINT"), getTabSymbolHint(ex), ""] });
  announceStageFeedback();
  queueFitExerciseLayout(false);
}

function advanceTabSymbols(ex) {
  clearTimeout(ex.advanceTimer);
  ex.advanceTimer = null;
  if (state.currentExercise !== ex || state.currentView !== "exercise") return;
  generateExercise();
}

function solveTabSymbols(ex, stage) {
  ex.isSolved = true;
  ex.solvedAt = Date.now();
  state.exerciseSolved = true;
  refreshTabSymbolsView(ex);
  setTabSymbolsStage(ex, stage);
}

function evaluateTabSymbolsAnswer(ex, key, btn, options = {}) {
  if (isExerciseTutorialRunning()) return;
  if (ex.isSolved) {
    if (Date.now() - ex.solvedAt > TAB_SYMBOLS_TAP_GUARD_MS) advanceTabSymbols(ex);
    return;
  }
  if (ex.wrongKeys.includes(key) || !ex.choices.includes(key)) return;
  const isCorrect = key === ex.targetItem.key;
  noteSessionReviewAnswer(ex, isCorrect, isCorrect ? null : key);

  if (!isCorrect) {
    recordExerciseWrongAnswer(ex);
    ex.wrongKeys.push(key);
    refreshTabSymbolsView(ex);
    const chosen = TAB_SYMBOL_CATALOG[key];
    setTabSymbolsStage(ex, {
      mode: "stage-wrong", mascot: "thinking",
      texts: () => [
        tr("NOCH NICHT GANZ", "NOT QUITE"),
        tf("Das wäre: {name}", "That would be: {name}", { name: chosen.name() }),
        ex.asksSign ? chosen.meaning() : getTabSymbolSolvedNote(key)
      ]
    });
    announceStageFeedback();
    return;
  }

  solveTabSymbols(ex, { mode: "stage-playing", mascot: "happy", texts: () => [tr("RICHTIG!", "CORRECT!"), ex.targetItem.short, getTabSymbolSolvedNote(ex.targetItem.key)] });
  const streak = recordExerciseStreakSuccess(ex);
  renderStageStreakUI();
  announceStageFeedback();
  triggerCelebrationFeedback(document.querySelector(`#degreeButtonsGrid [data-choice="${key}"]`), { isMilestone: streak.isMilestone, inputPoint: options.inputPoint });
  onExerciseSolvedForScaffold(ex, true);
  if (!state.settings.autoNextAfterCorrect) return;
  const advance = () => advanceTabSymbols(ex);
  ex.advanceTimer = setTimeout(advance, holdForStageMoment(TAB_SYMBOLS_NEXT_MS, advance));
}

/** „Weiter“: Eine offene Aufgabe wird erst aufgelöst, der zweite Tipp geht weiter. */
function skipTabSymbols() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== TAB_SYMBOLS) return;
  if (ex.isSolved) {
    advanceTabSymbols(ex);
    return;
  }
  notePracticeMixSkipped(ex);
  noteSessionReviewAnswer(ex, false);
  resetExerciseStreakOnAttempt(ex);
  solveTabSymbols(ex, {
    mode: "stage-target", mascot: "idle",
    texts: () => [tr("ÜBERSPRUNGEN • DAS WAR:", "SKIPPED • THAT WAS:"), ex.targetItem.short, getTabSymbolSolvedNote(ex.targetItem.key)]
  });
  announceStageFeedback();
}

// ---------- Einführung ----------

function buildTabSymbolsDemo(activeId) {
  return activeId === "web"
    ? `<p class="tab-symbol-demo">${buildTabSymbolCode("hammer")}</p>`
    : buildTabSymbolPicture("hammer", { names: getTabStringNames("guitar"), width: 280, gap: 14, digit: 15, lead: 60, tail: 76, label: TAB_SYMBOL_CATALOG.hammer.look() });
}

const TAB_SYMBOLS_TUTORIAL = {
  groupId: TAB_SYMBOLS,
  title: () => tr("Spielzeichen", "Playing Signs"),
  lens: {
    isSilent: true,
    ideaTitle: () => tr("Zeichen sagen, wie du spielst", "Signs tell you how to play"),
    ideaText: () => tr("Die Zahl nennt den Bund. Kleine Zeichen daneben sagen, ob du den Ton aufschlägst, ziehst oder dämpfst.",
      "The number tells you the fret. Small signs beside it say whether to hammer, bend or damp the note."),
    ideaMascotNote: () => getTabSymbolLegendNote(),
    ideaSvg: () => buildTabSymbolsDemo("print"),
    contrastTitle: () => tr("Ein Zeichen, zwei Formen", "One sign, two forms"),
    contrastHint: () => tr("Sieh dir beide Formen an.", "Look at both forms."),
    contrastDoneHint: () => tr("Beides heißt: 5 anschlagen, den Finger auf 7 aufschlagen.", "Both mean: pluck 5, then hammer a finger onto 7."),
    contrastSvg: activeId => buildTabSymbolsDemo(activeId),
    contrastOptions: () => [
      { id: "print", tone: "sage", title: tr("Gedruckt", "In print"), sub: tr("Bogen mit H", "Arc with an H") },
      { id: "web", tone: "peach", title: tr("Im Internet-Tab", "In internet tabs"), sub: tr("Buchstabe zwischen den Zahlen", "A letter between the numbers") }
    ],
    trickTitle: () => tr("So merkst du dir die Zeichen", "How to remember the signs"),
    tricks: () => [
      tr("Viele Buchstaben kommen aus dem Englischen: h für hammer, p für pull, b für bend.", "Many letters are short for the technique: h for hammer, p for pull, b for bend."),
      tr("Ein Pfeil zeigt, wohin der Ton geht. Bei einer Welle schwankt er.", "An arrow shows where the note goes. With a wavy line it sways."),
      tr("Lies zuerst die Zeichenerklärung am Anfang oder Ende des Tabs.", "Read the key at the beginning or end of the tab first.")
    ],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample(baseEx) {
    const ex = (baseEx?.level || 1) === 1
      ? buildTabSymbolsExercise(1, "hammer", false, ["pull", "hammer", "slide", "vibrato"])
      : buildTabSymbolsExercise(2, "palm", false, ["letRing", "harmonic", "palm", "tapping"]);
    return { ...ex, isTutorialDemo: true };
  },
  guided: {
    mode: "choice",
    skipListenAudio: true,
    listenTitle: () => tr("Schau dir das Zeichen an", "Look at the sign"),
    listenText: () => tr("Oben steht es gedruckt, daneben so, wie es in Internet-Tabs aussieht.", "It is shown as printed, and next to it the way it looks in internet tabs."),
    actTitle: () => tr("Was heißt das Zeichen?", "What does the sign mean?"),
    actText: (_, ex) => tf("Tippe unten auf „{lbl}“.", "Tap “{lbl}” below.", { lbl: ex.targetItem.label }),
    doneTitle: (_, ex) => tf("Das ist: {name}", "That is: {name}", { name: ex?.targetItem?.short || "" }),
    doneText: () => tr("Den Namen erfährst du immer nach der Antwort.", "You always learn the name after you answer.")
  },
  scaffold: {
    // Kurz: Der Hinweis selbst steht nach dem Tipp schon auf der Bühne
    anchorText: () => tr("Unsicher? „Hinweis“ hilft.", "Not sure? Tap “Hint”."),
    tipText: () => getTabSymbolLegendNote(),
    ahaText: ex => `${ex.targetItem.short} · ${ex.targetItem.label}`
  }
};

registerExerciseMode(TAB_SYMBOLS, {
  generate: generateTabSymbolsExercise,
  play: ({ ex }) => pressTabSymbolsMainButton(ex),
  render: renderTabSymbolsExercise,
  renderAnswer: renderTabSymbolsAnswer,
  evaluate: evaluateTabSymbolsAnswer,
  levelLabel: tabSymbolsLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: TAB_SYMBOLS,
  tutorialRecipe: TAB_SYMBOLS_TUTORIAL,
  refreshLabels: refreshTabSymbolsLabels
});
