// =====================================================
// SPIELZEICHEN (tab-symbols): Zeichen im Tab sehen und die Bedeutung wählen, oder umgekehrt (Stufe 1 und 2),
// Spielweise hören und das Zeichen wählen (Stufe 3)
// Jedes Zeichen steht als Druckbild (js/tablature.js) und in der Schreibweise von Internet-Tabs da. Eine Norm gibt es nicht.
// Stufe 1 und 2 sind bis zur richtigen Antwort stumm. Der Name eines Zeichens steht erst nach der Antwort da, ein „H“ verriete
// sonst den Hammer-on.
// =====================================================
"use strict";

const TAB_SYMBOLS = "tab-symbols";
const TAB_SYMBOLS_NEXT_MS = 1900;      // Name und Internet-Form sollen lesbar sein. Ein Tipp geht sofort weiter.
const TAB_SYMBOLS_TAP_GUARD_MS = 250;  // Doppeltipp auf die richtige Antwort überspringt nichts
const TAB_SYMBOLS_CHOICES = 4;
const TAB_SYMBOLS_EAR_LEVEL = 3;
const TAB_SYMBOLS_EAR_SCOPE = "tab-symbols:ear";
const TAB_SYMBOLS_SKIPPED_MS = 1800;   // Stufe 3 geht auch nach dem Überspringen von selbst weiter
const TAB_SYMBOLS_NEXT_TAIL_MS = 250;  // Luft nach dem Klang
const TAB_SYMBOLS_LOOP_PAUSE_MS = 700;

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
    meaning: () => tr("Finger rutscht zur nächsten Zahl", "Finger slides to the next number"),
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

/**
 * Tempo, in dem ein Zeichen nach der richtigen Antwort klingt. Was hier fehlt, bleibt stumm: Auf- und Abschlag, Klammer und
 * Tapping klingen mit unseren Gitarrentönen wie ein gewöhnlicher Ton und lehrten das Falsche.
 */
const TAB_SYMBOL_BPM = Object.freeze({
  open: 60, muted: 60, stacked: 60, hammer: 92, pull: 92, slide: 130, bend: 50, vibrato: 50,
  release: 60, bendHalf: 50, bendFull: 50, palm: 222, letRing: 130, harmonic: 50, trill: 120
});

/**
 * Stufe 3 „Nach Gehör“, vom Nutzer nach einer Hörprobe freigegeben. Alle Antworten einer Gruppe beginnen auf demselben
 * Bund. at: Startstelle { s, f }, web: Internet-Form, clue: woran man die Spielweise hört.
 */
const TAB_SYMBOL_EAR_OPTIONS = Object.freeze({
  pluck: {
    group: "run", beats: ({ s, f }) => [{ notes: [{ s, f }] }, { notes: [{ s, f: f + 2 }] }], web: f => `${f} ${f + 2}`,
    name: () => tr("Zwei Anschläge", "Two plucks"),
    clue: () => tr("Beide Töne werden angeschlagen.", "Both notes are plucked."),
    look: params => tf("{from} und {to} ohne Zeichen", "{from} and {to} without a symbol", params)
  },
  hammer: {
    group: "run", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "h" }, { notes: [{ s, f: f + 2 }] }], web: f => `${f}h${f + 2}`,
    name: () => TAB_SYMBOL_CATALOG.hammer.name(),
    clue: () => tr("Der zweite Ton springt ohne Anschlag hoch.", "The second note jumps up without a pluck."),
    look: params => tf("{from} und {to} mit Bogen, darüber ein H", "{from} and {to} joined by an arc, with an H above", params)
  },
  slide: {
    group: "run", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "/" }, { notes: [{ s, f: f + 2 }] }], web: f => `${f}/${f + 2}`,
    name: () => TAB_SYMBOL_CATALOG.slide.name(),
    clue: () => tr("Der Ton rutscht Bund für Bund hinauf.", "The note slides up fret by fret."),
    look: params => tf("Schrägstrich zwischen {from} und {to}", "A slanted line between {from} and {to}", params)
  },
  bend: {
    group: "run", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "b", amount: "full", dur: 24 }], web: f => `${f}b${f + 2}`,
    name: () => TAB_SYMBOL_CATALOG.bend.name(),
    clue: () => tr("Der Ton steigt ohne Stufen an.", "The note rises without steps."),
    look: params => tf("{from} mit gebogenem Pfeil nach oben, darüber full", "{from} with a curved arrow pointing up, full above it", params)
  },
  // Abwärts kein Bending mit Release: Das stiege erst an und käme zum Ausgangston zurück.
  pluckDown: {
    group: "down", beats: ({ s, f }) => [{ notes: [{ s, f }] }, { notes: [{ s, f: f - 2 }] }], web: f => `${f} ${f - 2}`,
    name: () => TAB_SYMBOL_EAR_OPTIONS.pluck.name(),
    clue: () => TAB_SYMBOL_EAR_OPTIONS.pluck.clue(),
    look: params => TAB_SYMBOL_EAR_OPTIONS.pluck.look(params)
  },
  pull: {
    group: "down", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "p" }, { notes: [{ s, f: f - 2 }] }], web: f => `${f}p${f - 2}`,
    name: () => TAB_SYMBOL_CATALOG.pull.name(),
    clue: () => tr("Der Ton springt ohne neuen Anschlag nach unten.", "The note jumps down without another pluck."),
    look: params => tf("{from} und {to} mit Bogen, darüber ein P", "{from} and {to} joined by an arc, with a P above", params)
  },
  slideDown: {
    group: "down", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "\\" }, { notes: [{ s, f: f - 2 }] }], web: f => `${f}\\${f - 2}`,
    name: () => tr("Slide abwärts", "Slide down"),
    clue: () => tr("Du hörst kurz den Bund dazwischen.", "You briefly hear the fret in between."),
    look: params => tf("Fallender Strich zwischen {from} und {to}", "A downward slanting line between {from} and {to}", params)
  },
  plain: {
    group: "tone", beats: ({ s, f }) => [{ notes: [{ s, f }] }], web: f => `${f}`,
    name: () => tr("Ohne Zeichen", "No symbol"),
    clue: () => tr("Der Ton bleibt gleich hoch.", "The pitch stays the same."),
    look: params => tf("{from} ohne Zeichen", "{from} without a symbol", params)
  },
  vibrato: {
    group: "tone", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "~" }], web: f => `${f}~`,
    name: () => TAB_SYMBOL_CATALOG.vibrato.name(),
    clue: () => tr("Der Ton bebt leicht.", "The note wavers slightly."),
    look: params => tf("{from} mit einer Wellenlinie darüber", "{from} with a wavy line above", params)
  },
  bendHalf: {
    group: "tone", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "b", amount: "½" }], web: f => `${f}b${f + 1}`,
    name: () => TAB_SYMBOL_CATALOG.bendHalf.name(),
    clue: () => tr("Der Ton steigt um einen Bund.", "The note rises by one fret."),
    look: params => tf("{from} mit gebogenem Pfeil nach oben, darüber ½", "{from} with a curved arrow pointing up, ½ above it", params)
  },
  bendFull: {
    group: "tone", beats: ({ s, f }) => [{ notes: [{ s, f }], tech: "b", amount: "full" }], web: f => `${f}b${f + 2}`,
    name: () => TAB_SYMBOL_CATALOG.bendFull.name(),
    clue: () => tr("Der Ton steigt um zwei Bünde.", "The note rises by two frets."),
    look: params => tf("{from} mit gebogenem Pfeil nach oben, darüber full", "{from} with a curved arrow pointing up, full above it", params)
  }
});
const TAB_SYMBOL_EAR_BPM = Object.freeze({ run: 92, down: 92, tone: 50 });
// G- und H-Saite, abwärts dieselben Bundpaare in umgekehrter Richtung
const TAB_SYMBOL_EAR_STRINGS = Object.freeze([3, 4]);
const TAB_SYMBOL_EAR_FRETS = Object.freeze([5, 6, 7]);
const TAB_SYMBOL_EAR_DOWN_FRETS = Object.freeze(TAB_SYMBOL_EAR_FRETS.map(f => f + 2));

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
  return { 1: tr("Grundzeichen", "Basic symbols"), 2: tr("Weitere Zeichen", "More symbols"), 3: tr("Nach Gehör", "By ear") }[level] || "";
}

function tabSymbolsLevelDesc(level) {
  return {
    1: tr("Hammer-on, Slide, Bending und mehr", "Hammer-on, slide, bend and more"),
    2: tr("Palm Mute, Triller, Anschlag und mehr", "Palm mute, trill, strokes and more"),
    3: tr("Hören, wie gespielt wird, und das Zeichen finden", "Hear how it is played and find the symbol")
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

function isTabSymbolsByEar(ex) {
  return ex?.type === TAB_SYMBOLS && ex.level === TAB_SYMBOLS_EAR_LEVEL;
}

/** at: Startstelle { s, f } für alle Antworten. Sie stehen immer in derselben Reihenfolge, so prägt sich der Klang ein. */
function buildTabSymbolsEarExercise(key, at) {
  const { group } = TAB_SYMBOL_EAR_OPTIONS[key];
  const ex = {
    type: TAB_SYMBOLS, level: TAB_SYMBOLS_EAR_LEVEL, bars: [], asksSign: true, at, targetItem: { key },
    choices: Object.keys(TAB_SYMBOL_EAR_OPTIONS).filter(other => TAB_SYMBOL_EAR_OPTIONS[other].group === group),
    reviewScope: TAB_SYMBOLS_EAR_SCOPE, reviewKey: key, wrongKeys: [], lastWrongKey: null, isSolved: false
  };
  refreshTabSymbolsLabels(ex);
  return ex;
}

function refreshTabSymbolsLabels(ex) {
  if (isTabSymbolsByEar(ex)) {
    const option = TAB_SYMBOL_EAR_OPTIONS[ex.targetItem.key];
    Object.assign(ex.targetItem, { short: option.name(), label: option.clue() });
    return;
  }
  const symbol = TAB_SYMBOL_CATALOG[ex.targetItem.key];
  Object.assign(ex.targetItem, { short: symbol.name(), label: symbol.meaning() });
}

function generateTabSymbolsExercise() {
  const level = Number(getExerciseModeCurrentLevel(TAB_SYMBOLS)) || 1;
  prefetchTabInstrumentStem("guitar");
  const prev = state.currentExercise;
  const lastKey = prev?.type === TAB_SYMBOLS && isTabSymbolsByEar(prev) === (level === TAB_SYMBOLS_EAR_LEVEL) ? prev.reviewKey : null;
  if (level === TAB_SYMBOLS_EAR_LEVEL) {
    const earKeys = Object.keys(TAB_SYMBOL_EAR_OPTIONS).filter(key => key !== lastKey);
    const key = pickTargetKeyWithSessionReview(TAB_SYMBOLS_EAR_SCOPE, earKeys, lastKey);
    const frets = TAB_SYMBOL_EAR_OPTIONS[key].group === "down" ? TAB_SYMBOL_EAR_DOWN_FRETS : TAB_SYMBOL_EAR_FRETS;
    return buildTabSymbolsEarExercise(key, {
      s: shuffleNotationArray([...TAB_SYMBOL_EAR_STRINGS])[0], f: shuffleNotationArray([...frets])[0]
    });
  }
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

function describeTabSymbolEarOption(ex, key) {
  const { look, web, group } = TAB_SYMBOL_EAR_OPTIONS[key];
  const { f } = ex.at;
  const to = group === "down" ? f - 2 : f + 2;
  return tf("{look}. Im Internet-Tab: {web}", "{look}. In internet tabs: {web}", { look: look({ from: f, to }), web: web(f) });
}

/** Worauf man in Stufe 3 achtet, ohne die Lösung zu nennen */
function getTabSymbolsEarHint(group) {
  if (group === "down") return tr("Hörst du abwärts einen neuen Anschlag, einen Sprung oder eine Zwischenstufe?", "On the way down, do you hear another pluck, a jump or a step in between?");
  return group === "run"
    ? tr("Achte auf den zweiten Ton: neuer Anschlag, Sprung, Stufen oder gleitend?", "Listen to the second note: a new pluck, a jump, steps or a smooth rise?")
    : tr("Bleibt der Ton stehen, bebt er oder steigt er? Und wie weit?", "Does the note stay, waver or rise? And how far?");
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
    hand: tr("T und tr sind zwei Zeichen. Nur bei tr gehören zwei Töne dazu.", "T and tr are two different symbols. Only tr involves two notes."),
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

function buildTabSymbolPicture(key, options = {}, beats = TAB_SYMBOL_CATALOG[key].beats) {
  const hasRow = beats.length > 1;
  const isStack = beats[0].notes.length > 1;
  return buildTabSVG(beats, {
    width: 116, gap: isStack ? 12.5 : 10.5, digit: isStack ? 13 : 14, clef: false, bar: false,
    lead: hasRow ? 16 : 32, tail: hasRow ? 28 : 88, ...options
  });
}

function buildTabSymbolCode(key, web = TAB_SYMBOL_CATALOG[key].web.join("\n")) {
  // Jedes Wort für sich, damit „let ring---“ nur am Leerzeichen umbricht
  const words = escapeHtml(web).replace(/\S+/g, "<span>$&</span>");
  return `<code class="tab-symbol-code" dir="ltr">${words}</code>`;
}

function renderTabSymbolsPanel(ex) {
  const grid = document.getElementById("barsGrid");
  if (!grid) return;
  const { key } = ex.targetItem;
  if (isTabSymbolsByEar(ex)) {
    grid.className = "bars-grid is-notation hidden";
    grid.innerHTML = "";
    return;
  }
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
  const isByEar = isTabSymbolsByEar(ex);
  btnGrid.classList.add("tab-symbols-grid");
  btnGrid.classList.toggle("is-by-ear", isByEar);
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ["#degreeButtonsGrid"] });
  btnGrid.innerHTML = ex.choices.map(key => {
    const isWrong = ex.wrongKeys.includes(key);
    const status = isWrong ? "wrong" : ex.isSolved && key === ex.targetItem.key ? "correct" : "";
    const label = isByEar ? describeTabSymbolEarOption(ex, key) : ex.asksSign ? describeTabSymbol(key) : TAB_SYMBOL_CATALOG[key].meaning();
    const isStack = ex.asksSign && !isByEar && TAB_SYMBOL_CATALOG[key].web.length > 1;
    const sign = !ex.asksSign ? "" : isByEar
      ? `<span class="tab-symbol-picture">${buildTabSymbolPicture(key, { signRoom: true }, TAB_SYMBOL_EAR_OPTIONS[key].beats(ex.at))}</span>${buildTabSymbolCode(key, TAB_SYMBOL_EAR_OPTIONS[key].web(ex.at.f))}`
      : `<span class="tab-symbol-picture">${buildTabSymbolPicture(key)}</span>${buildTabSymbolCode(key)}`;
    return `<button type="button" class="degree-btn tab-symbol-btn${ex.asksSign ? " is-sign" : ""}${isStack ? " is-stack" : ""}${status ? ` btn-${status}` : ""}${getEntryStatusClass(status)}" data-choice="${key}"${isWrong && !ex.isSolved ? ' aria-disabled="true"' : ""}
      aria-label="${escapeHtml(formatEntryStatusLabel(label, status))}">${sign || `<span class="tab-symbol-text">${escapeHtml(label)}</span>`}</button>`;
  }).join("");
  btnGrid.querySelectorAll("[data-choice]").forEach(btn => {
    btn.addEventListener("click", event => handleAnswer(btn.dataset.choice, btn, { inputEvent: event }));
  });
  restoreFocus();
}

/** Stufe 3: nach einem Fehler das Hörpaar „Deine Wahl“ und „Gesucht“. Sonst gibt es die Zeile nicht. */
function syncTabSymbolsButtons(ex) {
  const row = document.getElementById("tonicRefRow");
  const first = document.getElementById("tonicRefBtn");
  const second = document.getElementById("repeatToneBtn");
  if (!row || !first || !second) return;
  const isPair = isTabSymbolsByEar(ex) && Boolean(ex.lastWrongKey);
  row.classList.toggle("hidden", !isPair);
  row.classList.toggle("is-hear-pair", isPair);
  first.classList.toggle("hidden", !isPair);
  second.classList.toggle("hidden", !isPair);
  if (!isPair) return;
  document.getElementById("tonicRefLabel").textContent = tr("Deine Wahl", "Your pick");
  first.title = tr("Das gewählte Zeichen anhören", "Hear the symbol you picked");
  second.querySelector("span").textContent = tr("Gesucht", "Target");
  second.title = tr("Das gesuchte Zeichen anhören", "Hear the target symbol");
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
    ex.asksSign ? tr("Welches Zeichen passt?", "Which symbol fits?") : tr("Was heißt das Zeichen?", "What does the symbol mean?"),
    isTabSymbolsByEar(ex)
      ? getTabReadPlaceName(ex.at, "guitar")
      : getTabSymbolLegendNote()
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
  document.getElementById("moduleTitleText").textContent = tr("Spielzeichen", "Playing Symbols");
  document.getElementById("targetBarBadge").textContent = tf("Stufe {lvl} • {lbl}", "Level {lvl} • {lbl}", { lvl: ex.level, lbl: tabSymbolsLevelLabel(ex.level) });
  document.getElementById("inputPromptText").textContent = ex.asksSign
    ? tr("Gedruckt und im Internet-Tab:", "In print and in internet tabs:")
    : tr("Passende Bedeutung wählen:", "Pick the matching meaning:");
  renderTabSymbolsPanel(ex);
  syncTabSymbolsButtons(ex);
  bindTabSymbolsKeys();
  // Der erste Klang kommt oft erst nach der Antwort. Bis dahin sind die Gitarrentöne da.
  prefetchTabInstrumentStem("guitar");
}

/** Nach einer Antwort: Karten und Tab neu, ohne die Bühne anzufassen */
function refreshTabSymbolsView(ex) {
  renderTabSymbolsAnswer({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  renderTabSymbolsPanel(ex);
  syncTabSymbolsButtons(ex);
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

// ---------- Klang ----------

/** follow: CSS-Selektor des Tabs, in dem die Markierung mitläuft. Rückgabe: Dauer in ms */
function playTabSymbolBeats(beats, bpm, follow = "") {
  const showBeat = index => {
    if (!follow) return;
    document.querySelectorAll(`${follow} .tab-beat`).forEach(el => el.classList.toggle("is-playing", Number(el.dataset.tabBeat) === index));
  };
  return playTab(beats, { bpm, onBeat: showBeat });
}

function getTabSymbolCardSelector(key) {
  return `#degreeButtonsGrid [data-choice="${key}"]`;
}

/** Stufe 3: Das Zeichen key ab der Startstelle der Aufgabe. Der Hauptknopf zeigt so lange „Stopp“. */
function playTabSymbolEarOption(ex, key, { follow = "", onEnd = null } = {}) {
  const { beats, group } = TAB_SYMBOL_EAR_OPTIONS[key];
  state.isPlaying = true;
  updatePlayButtonUI(true);
  const durationMs = playTabSymbolBeats(beats(ex.at), TAB_SYMBOL_EAR_BPM[group], follow);
  const { playbackId } = audioEngine;
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playbackId) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    onEnd?.();
  }, durationMs);
  return durationMs;
}

/** Vor der Lösung läuft keine Markierung mit, sie würde die Karte verraten */
function playTabSymbolEarTarget(ex, options = {}) {
  const { key } = ex.targetItem;
  return playTabSymbolEarOption(ex, key, { follow: ex.isSolved ? getTabSymbolCardSelector(key) : "", ...options });
}

/** Hauptknopf „Abspielen“ in Stufe 3 */
function playTabSymbolsEarExercise(ex, keepPromptLooping) {
  if (ex.isSolved && !ex.isTutorialDemo) {
    state.isPlaying = false;
    advanceTabSymbols(ex);
    return;
  }
  const play = () => playTabSymbolEarTarget(ex, {
    onEnd: () => {
      if (isExerciseTutorialRunning()) return onExerciseTutorialPlaybackEnded(ex);
      if (!keepPromptLooping?.() || ex.isSolved) return;
      const { playbackId } = audioEngine;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId === playbackId && state.currentExercise === ex && keepPromptLooping()) play();
      }, TAB_SYMBOLS_LOOP_PAUSE_MS);
    }
  });
  play();
}

/** „Deine Wahl“ und „Gesucht“. Nach der Lösung bleibt die Aufgabe dann stehen. */
function playTabSymbolsButton(ex, isSecond) {
  if (!isTabSymbolsByEar(ex) || !ex.lastWrongKey) return;
  if (ex.isSolved) holdTabSymbols(ex);
  if (isSecond) playTabSymbolEarTarget(ex);
  else playTabSymbolEarOption(ex, ex.lastWrongKey, { follow: getTabSymbolCardSelector(ex.lastWrongKey) });
}

/**
 * Nach der richtigen Antwort klingt das Zeichen einmal. Rückgabe: Wartezeit bis zur nächsten Aufgabe, 0 ohne Klang.
 * In Stufe 1 und 2 bleibt der Hauptknopf dabei „Nächste Frage“.
 */
function replayTabSymbolSolution(ex) {
  if (!shouldPlayCorrectAnswerAudio() || state.master.muted || !(state.master.volume > 0)) return 0;
  if (isTabSymbolsByEar(ex)) return playTabSymbolEarTarget(ex) + TAB_SYMBOLS_NEXT_TAIL_MS;
  const { key } = ex.targetItem;
  const bpm = TAB_SYMBOL_BPM[key];
  if (!bpm) return 0;
  return playTabSymbolBeats(TAB_SYMBOL_CATALOG[key].beats, bpm, ex.asksSign ? getTabSymbolCardSelector(key) : "#barsGrid .tab-symbols-panel") + TAB_SYMBOLS_NEXT_TAIL_MS;
}

// ---------- Hinweis und Antwort ----------

/** Hauptknopf in Stufe 1 und 2: vor der Lösung „Hinweis“, danach „Nächste Frage“ (playSequence in js/playback.js) */
function pressTabSymbolsMainButton(ex) {
  if (ex.isSolved) {
    advanceTabSymbols(ex);
    return;
  }
  setTabSymbolsStage(ex, { mode: "stage-target", mascot: "thinking", isHint: true, texts: () => [tr("MERKHILFE", "HINT"), getTabSymbolHint(ex), ""] });
  announceStageFeedback();
  queueFitExerciseLayout(false);
}

function holdTabSymbols(ex) {
  clearTimeout(ex.advanceTimer);
  ex.advanceTimer = null;
  document.getElementById("skipBtn")?.classList.add("is-next-ready");
}

function advanceTabSymbols(ex) {
  clearTimeout(ex.advanceTimer);
  ex.advanceTimer = null;
  if (state.currentExercise !== ex || state.currentView !== "exercise") return;
  stopPlayback({ preserveStage: true });
  generateExercise();
  if (state.currentExercise === ex) return; // Runde zu Ende, es kommt keine neue Aufgabe
  // Im Übe-Mix kann als Nächstes eine Übung kommen, die mit Klang beginnt
  if (!startsExerciseSilently(state.settings.mode)) playSequence();
}

function scheduleTabSymbolsAdvance(ex, delayMs) {
  if (!state.settings.autoNextAfterCorrect) {
    if (isTabSymbolsByEar(ex)) holdTabSymbols(ex);
    return;
  }
  const advance = () => advanceTabSymbols(ex);
  ex.advanceTimer = setTimeout(advance, holdForStageMoment(delayMs, advance));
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
    if (Date.now() - ex.solvedAt > TAB_SYMBOLS_TAP_GUARD_MS && !skipSuccessEcho()) advanceTabSymbols(ex);
    return;
  }
  if (ex.wrongKeys.includes(key) || !ex.choices.includes(key)) return;
  const isCorrect = key === ex.targetItem.key;
  noteSessionReviewAnswer(ex, isCorrect, isCorrect ? null : key);
  stopPlayback({ preserveStage: true });
  const isByEar = isTabSymbolsByEar(ex);

  if (!isCorrect) {
    recordExerciseWrongAnswer(ex);
    ex.wrongKeys.push(key);
    ex.lastWrongKey = key;
    refreshTabSymbolsView(ex);
    const chosen = isByEar ? TAB_SYMBOL_EAR_OPTIONS[key] : TAB_SYMBOL_CATALOG[key];
    setTabSymbolsStage(ex, {
      mode: "stage-wrong", mascot: "thinking",
      texts: () => [
        tr("NOCH NICHT GANZ", "NOT QUITE"),
        tf("Das wäre: {name}", "That would be: {name}", { name: chosen.name() }),
        isByEar ? chosen.clue() : ex.asksSign ? chosen.meaning() : getTabSymbolSolvedNote(key)
      ]
    });
    announceStageFeedback();
    return;
  }

  solveTabSymbols(ex, { mode: "stage-playing", mascot: "happy", texts: () => [tr("RICHTIG!", "CORRECT!"), ex.targetItem.short, getTabSymbolSolvedText(ex)] });
  const streak = recordExerciseStreakSuccess(ex);
  renderStageStreakUI();
  announceStageFeedback();
  triggerCelebrationFeedback(document.querySelector(`#degreeButtonsGrid [data-choice="${key}"]`), { isMilestone: streak.isMilestone, inputPoint: options.inputPoint });
  onExerciseSolvedForScaffold(ex, true);
  // Wird die Stufe gerade sicher, klingt deren Musik statt des Zeichens
  const music = prepareSuccessEcho(ex, streak.count);
  const waitMs = music ? playSuccessEcho(ex, music, () => advanceTabSymbols(ex)) : replayTabSymbolSolution(ex);
  scheduleTabSymbolsAdvance(ex, Math.max(TAB_SYMBOLS_NEXT_MS, waitMs));
}

function getTabSymbolSolvedText(ex) {
  return isTabSymbolsByEar(ex) ? ex.targetItem.label : getTabSymbolSolvedNote(ex.targetItem.key);
}

/** „Weiter“: Eine offene Aufgabe wird erst aufgelöst, der zweite Tipp geht weiter. Stufe 3 spielt die Lösung dabei vor. */
function skipTabSymbols() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== TAB_SYMBOLS) return;
  if (ex.isSolved) {
    advanceTabSymbols(ex);
    return;
  }
  stopPlayback({ preserveStage: true });
  notePracticeMixSkipped(ex);
  noteSessionReviewAnswer(ex, false);
  resetExerciseStreakOnAttempt(ex);
  solveTabSymbols(ex, {
    mode: "stage-target", mascot: "idle",
    texts: () => [tr("ÜBERSPRUNGEN • DAS WAR:", "SKIPPED • THAT WAS:"), ex.targetItem.short, getTabSymbolSolvedText(ex)]
  });
  announceStageFeedback();
  if (isTabSymbolsByEar(ex)) scheduleTabSymbolsAdvance(ex, Math.max(TAB_SYMBOLS_SKIPPED_MS, replayTabSymbolSolution(ex)));
}

// ---------- Einführung ----------

function buildTabSymbolsDemo(activeId) {
  return activeId === "web"
    ? `<p class="tab-symbol-demo">${buildTabSymbolCode("hammer")}</p>`
    : buildTabSymbolPicture("hammer", { names: getTabStringNames("guitar"), width: 280, gap: 14, digit: 15, lead: 60, tail: 76, label: TAB_SYMBOL_CATALOG.hammer.look() });
}

const TAB_SYMBOLS_TUTORIAL = {
  groupId: TAB_SYMBOLS,
  title: () => tr("Spielzeichen", "Playing Symbols"),
  lens: {
    isSilent: true,
    ideaTitle: () => tr("Zeichen sagen, wie du spielst", "Symbols tell you how to play"),
    ideaText: () => tr("Die Zahl nennt den Bund. Kleine Zeichen daneben sagen, ob du den Ton aufschlägst, ziehst oder dämpfst.",
      "The number tells you the fret. Small symbols beside it say whether to hammer, bend or damp the note."),
    ideaMascotNote: () => getTabSymbolLegendNote(),
    ideaSvg: () => buildTabSymbolsDemo("print"),
    contrastTitle: () => tr("Ein Zeichen, zwei Formen", "One symbol, two forms"),
    contrastHint: () => tr("Sieh dir beide Formen an.", "Look at both forms."),
    contrastDoneHint: () => tr("Beides heißt: 5 anschlagen, den Finger auf 7 aufschlagen.", "Both mean: pluck 5, then hammer a finger onto 7."),
    contrastSvg: activeId => buildTabSymbolsDemo(activeId),
    contrastOptions: () => [
      { id: "print", tone: "sage", title: tr("Gedruckt", "In print"), sub: tr("Bogen mit H", "Arc with an H") },
      { id: "web", tone: "peach", title: tr("Im Internet-Tab", "In internet tabs"), sub: tr("Buchstabe zwischen den Zahlen", "A letter between the numbers") }
    ],
    trickTitle: () => tr("So merkst du dir die Zeichen", "How to remember the symbols"),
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
    listenTitle: () => tr("Schau dir das Zeichen an", "Look at the symbol"),
    listenText: () => tr("Oben steht es gedruckt, daneben so, wie es in Internet-Tabs aussieht.", "It is shown as printed, and next to it the way it looks in internet tabs."),
    actTitle: () => tr("Was heißt das Zeichen?", "What does the symbol mean?"),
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

const TAB_SYMBOLS_DEMO_AT = Object.freeze({ s: 3, f: 5 });

function buildTabSymbolsEarDemo(key) {
  return buildTabSymbolPicture(key, { names: getTabStringNames("guitar"), width: 280, gap: 14, digit: 15, lead: 60, tail: 76, signRoom: true },
    TAB_SYMBOL_EAR_OPTIONS[key].beats(TAB_SYMBOLS_DEMO_AT));
}

/** Eigene Einführung für Stufe 3: Wer Stufe 1 kennt, hat das Hören noch nicht gesehen */
const TAB_SYMBOLS_EAR_TUTORIAL = {
  groupId: "tab-symbols-ear",
  title: () => tr("Spielzeichen nach Gehör", "Playing symbols by ear"),
  lens: {
    ideaTitle: () => tr("Jede Spielweise klingt anders", "Every technique sounds different"),
    ideaText: () => tr("Vom selben Bund aus kannst du auf viele Arten weiterspielen. Du hörst eine davon und wählst das passende Zeichen.",
      "From the same fret you can play on in many ways. You hear one of them and pick the matching symbol."),
    ideaMascotNote: () => tr("Alle Antworten beginnen auf demselben Bund. Achte auch abwärts auf die Spielweise.", "All answers start on the same fret. Listen for the technique on the way down, too."),
    ideaSvg: () => buildTabSymbolsEarDemo("hammer"),
    contrastTitle: () => tr("Mit oder ohne Anschlag", "With or without a pluck"),
    contrastHint: () => tr("Tippe beide an und achte auf den zweiten Ton.", "Tap both and listen to the second note."),
    contrastDoneHint: () => tr("Beim Hammer-on fehlt das Zupfen vor dem zweiten Ton. Er klingt weicher.", "With a hammer-on there is no pluck before the second note. It sounds softer."),
    contrastSvg: activeId => buildTabSymbolsEarDemo(activeId || "pluck"),
    contrastOptions: () => ["pluck", "hammer"].map(key => ({
      id: key, tone: key === "pluck" ? "sage" : "peach", title: TAB_SYMBOL_EAR_OPTIONS[key].name(),
      sub: `\u2066${TAB_SYMBOL_EAR_OPTIONS[key].web(TAB_SYMBOLS_DEMO_AT.f)}\u2069`, // sonst stünde auf Arabisch und Urdu „7 5“ da
      play: () => playTab(TAB_SYMBOL_EAR_OPTIONS[key].beats(TAB_SYMBOLS_DEMO_AT), { bpm: TAB_SYMBOL_EAR_BPM.run })
    })),
    trickTitle: () => tr("Darauf kannst du achten", "What to listen for"),
    tricks: () => [
      getTabSymbolsEarHint("run"),
      getTabSymbolsEarHint("tone"),
      tr("Nach einem Fehler kannst du deine Wahl und das gesuchte Zeichen vergleichen.", "After a mistake you can compare your pick with the target symbol.")
    ],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample: () => ({ ...buildTabSymbolsEarExercise("hammer", TAB_SYMBOLS_DEMO_AT), isTutorialDemo: true }),
  guided: {
    mode: "choice",
    listenTitle: () => tr("Hör genau hin", "Listen closely"),
    listenText: ex => getTabSymbolsEarHint(TAB_SYMBOL_EAR_OPTIONS[ex.targetItem.key].group),
    actTitle: () => tr("Welches Zeichen passt?", "Which symbol fits?"),
    actText: (_, ex) => tf("Tippe unten auf die Karte mit {web}.", "Tap the card with {web} below.", { web: TAB_SYMBOL_EAR_OPTIONS[ex.targetItem.key].web(ex.at.f) }),
    doneTitle: () => tr("Richtig gehört", "Well heard"),
    doneText: ex => `${ex.targetItem.short}: ${ex.targetItem.label}`,
    playConfirmation(ex) {
      ex.isSolved = true;
      playTabSymbolEarTarget(ex);
    }
  },
  scaffold: {
    anchorText: ex => getTabSymbolsEarHint(TAB_SYMBOL_EAR_OPTIONS[ex.targetItem.key].group),
    tipText: ex => getTabSymbolsEarHint(TAB_SYMBOL_EAR_OPTIONS[ex.targetItem.key].group),
    ahaText: ex => `${ex.targetItem.short} · ${ex.targetItem.label}`
  }
};

registerExerciseMode(TAB_SYMBOLS, {
  generate: generateTabSymbolsExercise,
  play: ({ ex, keepPromptLooping }) => (isTabSymbolsByEar(ex) ? playTabSymbolsEarExercise(ex, keepPromptLooping) : pressTabSymbolsMainButton(ex)),
  playReference: ex => playTabSymbolsButton(ex, false),
  syncHeader: syncNotationExerciseHeader,
  render: renderTabSymbolsExercise,
  renderAnswer: renderTabSymbolsAnswer,
  evaluate: evaluateTabSymbolsAnswer,
  levelLabel: tabSymbolsLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: ex => (isTabSymbolsByEar(ex) ? TAB_SYMBOLS_EAR_TUTORIAL.groupId : TAB_SYMBOLS),
  tutorialRecipe: [TAB_SYMBOLS_TUTORIAL, TAB_SYMBOLS_EAR_TUTORIAL],
  refreshLabels: refreshTabSymbolsLabels
});
