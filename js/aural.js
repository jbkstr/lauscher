// Gestuftes Hören. Eine Zeitachse und eine Wertung pro Aufgabe.
"use strict";

function auralLevelLabel(level, mode) {
  if (mode === "aural-pulse") return [
    tr("Puls mittippen", "Tap the beat"), tr("Mittippen und Takt bestimmen", "Tap and identify the meter"),
    tr("Zwei Takte nachtippen", "Echo two bars")
  ][level - 1];
  if (mode === "aural-features") return [
    tr("Dynamik und Artikulation", "Dynamics and articulation"), tr("Tempo und Tongeschlecht", "Tempo and tonality"),
    tr("Satzart und Form", "Texture and form")
  ][level - 1];
  return level === 1 ? tr("Zwei Akkorde in Grundstellung", "Two root-position chords")
    : tr("Drei Akkorde mit Umkehrungen", "Three chords with inversions");
}

function auralHint(mode, level = 1) {
  if (mode === "sing-voice") return singVoiceHint();
  if (mode === "aural-pulse") return [
    tr("Tippe im Puls, bis alle 8 Felder voll sind.", "Tap the beat until all 8 boxes are full."),
    tr("Fülle die 8 Felder im Puls, dann bestimme den Takt.", "Fill the 8 boxes on the beat, then name the meter."),
    tr("Höre zwei Takte und tippe den Rhythmus nach.", "Hear two bars, then tap the rhythm back.")
  ][level - 1];
  if (mode === "aural-features") return level === 3
    ? tr("Beschreibe auch den Charakter. Vergleiche danach mit dem Beispiel.", "Describe the character too. Then compare with the example.")
    : tr("Höre eine Phrase und beantworte beide Fragen vor dem Prüfen.", "Listen to one phrase and answer both questions before checking.");
  return tr("Nach der Tonika hörst du den Schluss. Wähle erst die Schlussart, dann die Akkorde.", "Hear the tonic, then the ending. Choose the cadence type first, then the chords.");
}

function auralSection(mode) {
  const title = getExerciseModeLocalizedName(mode);
  return { id: mode, title, plainTitle: title, desc: auralHint(mode), isBeginner: false,
    meta: tf("{n} Stufen", "{n} Levels", { n: getExerciseModeSpec(mode).levels.length }) };
}

function renderAuralLevels(container, mode) {
  const section = auralSection(mode);
  state.activeCategorySectionTitle = section.title;
  container.innerHTML = `<div class="subpage-section">
    <h3 class="subpage-section-title">${escapeHtml(section.title)}</h3>
    <p class="subpage-section-desc">${escapeHtml(section.desc)}</p>
    <div class="subpage-nodes-grid">${getExerciseModeSpec(mode).levels.map(level => `
      <button class="subpage-node-btn" data-launch-aural="${mode}" data-level-num="${level}">
        <span class="node-circle ${level < 3 ? "circle-sage" : "circle-peach"}">${level}</span>
        <span class="node-title">${escapeHtml(getExerciseModeLevelLabel(mode, level))}</span>
      </button>`).join("")}</div></div>`;
  container.querySelectorAll("[data-launch-aural]").forEach(btn => btn.addEventListener("click", () => {
    applyModeAndLevelFromConfig({ mode, level: Number(btn.dataset.levelNum) });
    state.exerciseReturnView = "category";
    switchView("exercise");
  }));
}

const AURAL_FEATURES = [
  ["dynamics", "articulation"], ["tempo", "tonality"], ["texture", "form"]
];
const AURAL_OPTIONS = { ...PHRASE_ANSWERS, texture: ["solo", "duet"], form: ["AA", "AB"] };
const AURAL_PULSE_BEATS = 24;     // durch 2, 3 und 4 teilbar, die Länge verrät den Takt also nicht
const AURAL_PULSE_GOAL = 8;       // so viele Treffer füllen die Reihe
const AURAL_ECHO_MISTAKES = 1;    // bei zwei Fehlern käme schon durch, wer nur den Puls tippt
const AURAL_ECHOES = [
  [0, 1, 1.5, 2, 3, 4, 4.5, 5, 6, 7],
  [0, 0.5, 1, 2, 3, 3.5, 4, 5, 5.5, 6],
  [0, 1, 2, 2.5, 3, 4, 5, 6, 6.5, 7],
  [0, 1.5, 2, 3, 4, 4.5, 5, 6, 6.5, 7]
];

// Tonika als separater Bezug. Bass und Oberstimmen gehören zum selben Klavierklang.
const AURAL_CADENCES = [
  [["V", "I"], ["V7", "I"], ["IV", "I"], ["IV", "V"], ["V", "vi"], ["V7", "vi"]],
  [["IV", "V7", "I"], ["IV6", "V", "I"], ["I6", "IV", "I"], ["I", "IV6", "V"],
   ["V64", "I6", "V"], ["IV6", "V7", "vi"], ["I6", "V", "vi"], ["I6", "V7", "I"]]
];

// Jeder Akkord hat eine feste Lage. Sie sind so gewählt, dass keine der Folgen oben in Quinten oder Oktaven parallel
// läuft: Der Leitton steigt zum Grundton, beim Trugschluss gehen die übrigen Oberstimmen dem Bass entgegen.
function auralChord(symbol, root, minor) {
  const third = minor ? 3 : 4;
  const sixth = minor ? 8 : 9;
  return ({
    I: [0, 12 + third, 19, 24], I6: [third, 12, 19, 24],
    IV: [5, 17, 12 + sixth, 24], IV6: [sixth - 12, 12, 17, 24],
    V: [-5, 14, 19, 23], V7: [-5, 14, 17, 23],
    V64: [2, 14, 19, 23], vi: [sixth - 12, 12, 12 + third, 24]
  })[symbol].map(offset => root + offset);
}

function auralLabel(key, minor) {
  if (isCadenceEndingKey(key)) return getLocalizedCadenceEndingDef(key).label;
  if (key === "solo") return tr("Einstimmig", "One voice");
  if (key === "duet") return tr("Zweistimmig", "Two voices");
  if (key === "AA" || key === "AB" || key.includes("/")) return key;
  if (/^(I|V|vi)/.test(key)) {
    const symbol = minor ? key.replace(/^IV/, "iv").replace(/^I/, "i").replace(/^vi/, "VI") : key;
    return symbol.replace("64", "⁶₄").replace("6", "⁶").replace("7", "⁷");
  }
  return phraseChoice(key).label;
}

function auralQuestion(ex, i) {
  if (ex.type === "aural-pulse") return tr("Welcher Takt?", "Which meter?");
  if (ex.type === "aural-cadence") return i ? tf("Akkord {n}", "Chord {n}", { n: i }) : tr("Schlussart", "Cadence type");
  const key = AURAL_FEATURES[ex.level - 1][i];
  if (key === "texture") return tr("Wie viele Stimmen hörst du?", "How many voices do you hear?");
  if (key === "form") return tr("Wiederholung oder neuer Teil?", "Repeat or new section?");
  return phraseText(key);
}

/** Nach einem Fehler: ein Satz, worauf man hören soll, ohne die Lösung zu nennen */
function auralMistakeHint(ex, i) {
  if (ex.type === "aural-cadence") {
    const chosen = ex.draft[i];
    if (i) {
      const bassOf = symbol => auralChord(symbol, 0, ex.minor)[0];
      const diff = bassOf(ex.answer[i]) - bassOf(chosen);
      const chord = auralLabel(chosen, ex.minor);
      if (!diff) return tr("Der Basston stimmt. Höre auf die Töne darüber.", "The bass note is right. Listen to the notes above it.");
      return diff > 0 ? tf("Der Bass liegt höher als bei {chord}.", "The bass is higher than in {chord}.", { chord })
        : tf("Der Bass liegt tiefer als bei {chord}.", "The bass is lower than in {chord}.", { chord });
    }
    switch (chosen) {
      case "authentic": return tr("Beim Ganzschluss führt die Dominante zur Tonika. Hör auf die letzten beiden Akkorde.", "In an authentic cadence the dominant leads to the tonic. Listen to the last two chords.");
      case "half": return tr("Der Halbschluss bleibt offen auf der Dominante stehen. Klingt das Ende so?", "A half cadence stops openly on the dominant. Does the ending sound like that?");
      case "deceptive": return tr("Beim Trugschluss weicht der letzte Akkord der Tonika aus. Klingt das Ende so?", "In a deceptive cadence the last chord avoids the tonic. Does the ending sound like that?");
      default: return tr("Beim Plagalschluss geht die Subdominante zur Tonika, ohne Leitton. Klingt das Ende so?", "In a plagal cadence the subdominant moves to the tonic with no leading tone. Does the ending sound like that?");
    }
  }
  switch (AURAL_FEATURES[ex.level - 1][i]) {
    case "dynamics": return tr("Vergleiche nur die Lautstärke am Anfang und am Ende.", "Compare only the volume at the start and at the end.");
    case "articulation": return tr("Achte auf die Lücken: Sind die Töne verbunden oder kurz getrennt?", "Listen for gaps: are the notes connected or briefly separated?");
    case "tempo": return tr("Achte auf die Abstände: Folgen die Töne am Ende dichter oder weiter aufeinander?", "Listen to the spacing: do the notes get closer together or further apart?");
    case "tonality": return tr("Achte auf die Terz über dem Schlusston: Klingt sie hell oder dunkel?", "Listen to the third above the final note: does it sound bright or dark?");
    case "texture": return tr("Klingt unter der Melodie noch ein längerer Ton mit?", "Is there a longer note sounding below the melody?");
    default: return tr("Vergleiche die Anfänge beider Hälften: Beginnt die zweite wie die erste?", "Compare how both halves start: does the second begin like the first?");
  }
}

function auralPool(mode, level) {
  if (mode === "aural-pulse") return level === 3 ? AURAL_ECHOES.map((_, i) => "echo" + i)
    : level === 1 ? ["4/4"] : ["2/4", "3/4", "4/4"];
  if (mode === "aural-cadence") return AURAL_CADENCES[level - 1].map(sequence => sequence.join("-"));
  const [a, b] = AURAL_FEATURES[level - 1];
  return AURAL_OPTIONS[a].flatMap(first => AURAL_OPTIONS[b].map(second => first + "-" + second));
}

function buildAuralExercise(mode, level, key, root = 60, minor = false, motif = 0) {
  const ex = {
    type: mode, level, minor, reviewScope: mode, reviewKey: key,
    bars: [], choices: [], isSolved: false, pos: 0, errors: [], answer: [], options: [], events: []
  };
  if (mode === "aural-cadence") {
    const chords = key.split("-");
    const ending = classifyCadenceEnding(chords.map(d => d.replace(/6(4)?$/, "")));
    ex.answer = [ending, ...chords];
    const patterns = AURAL_CADENCES[level - 1];
    ex.options = [CADENCE_ENDING_KEYS, ...chords.map((_, i) => [...new Set(patterns.map(row => row[i]))])];
    ex.events = ["I", ...chords].map((symbol, i) => ({
      time: i ? 1300 + (i - 1) * 950 : 0, duration: 840, midis: auralChord(symbol, root - 12, minor)
    }));
  } else if (mode === "aural-features") {
    ex.answer = key.split("-");
    ex.options = AURAL_FEATURES[level - 1].map(q => AURAL_OPTIONS[q]);
    const [a, b] = ex.answer;
    const degrees = LISTENING_CONTOURS[motif];
    const second = b === "AA" ? degrees : [4, 5, 6, 7, 5, 4, 1, 0];
    Object.assign(ex, { root, degrees: level === 3 ? second : degrees });
    const scale = b === "minor" ? NOTATION_SCALE_STEPS.natural : NOTATION_SCALE_STEPS.major;
    let time = 0;
    (level === 3 ? [...degrees, ...second] : degrees).forEach((degree, i) => {
      const t = i / 7;
      const beat = a === "fast" ? 640 - 370 * t : a === "slow" ? 270 + 370 * t : 450;
      const velocity = a === "loud" ? 0.2 + 0.8 * t : a === "soft" ? 1 - 0.8 * t : 0.75;
      const duration = b === "staccato" ? 145 : beat * (b === "legato" ? 1.05 : 0.84);
      ex.events.push({ time, duration, midis: [root + scale[degree]], velocity, legato: b === "legato", staccato: b === "staccato" });
      if (a === "duet" && i % 2 === 0) {
        ex.events.push({ time, duration: 830, midis: [root - 12 + scale[(degree + 5) % 7]], velocity: 0.62 });
      }
      time += beat + (i === 7 ? 400 : 0);
    });
  } else {
    const echo = level === 3;
    const meter = echo ? 4 : Number(key[0]);
    const beat = [640, 600, 560][motif % 3];
    const taps = echo ? AURAL_ECHOES[Number(key.slice(-1))] : Array.from({ length: AURAL_PULSE_BEATS }, (_, i) => i);
    const total = echo ? 16 : AURAL_PULSE_BEATS;
    ex.beat = beat;
    // Beim Puls zählt jeder Schlag ab dem ersten Ton, man steigt ein, wann man will. Das Echo hat einen festen Einsatz.
    ex.startMs = echo ? 8 * beat : 0;
    ex.expected = taps.map(t => t * beat);
    ex.endMs = total * beat;
    ex.tapEndMs = echo ? ex.startMs + (taps[taps.length - 1] + 0.45) * beat : ex.endMs;
    if (level === 2) {
      ex.answer = [key];
      ex.options = [auralPool(mode, level)];
    }
    const contour = LISTENING_CONTOURS[motif];
    Object.assign(ex, { root, meter });
    if (echo) {
      ex.degrees = taps.map((_, i) => contour[i % 8]);
      taps.forEach((t, i) => ex.events.push({ time: t * beat, duration: beat * 0.37,
        midis: [root + NOTATION_SCALE_STEPS.major[contour[i % 8]]] }));
    }
    for (let i = 0; i < total; i++) {
      const accent = i % meter === 0;
      const midi = root + NOTATION_SCALE_STEPS.major[contour[i % 8]];
      const midis = echo ? [root - (accent ? 12 : 5)] : accent ? [root - 12, midi] : [midi];
      ex.events.push({ time: i * beat, duration: beat * (echo ? 0.27 : 0.72), midis,
        velocity: accent ? 0.96 : 0.49 });
    }
  }
  ex.draft = ex.answer.map(() => null);
  refreshAuralLabels(ex);
  return ex;
}

function refreshAuralLabels(ex) {
  const label = ex.answer.map(k => auralLabel(k, ex.minor)).join(" · ") || auralLevelLabel(ex.level, ex.type);
  ex.targetItem = { key: ex.reviewKey, label, displayMain: label };
}

function generateAural({ mode }) {
  const level = Number(getExerciseModeCurrentLevel(mode));
  const key = pickTargetKeyWithSessionReview(mode, auralPool(mode, level), getLastTargetKeyForType(mode));
  return buildAuralExercise(mode, level, key, 57 + Math.floor(Math.random() * 9),
    mode === "aural-cadence" && Math.random() < 0.5, Math.floor(Math.random() * LISTENING_CONTOURS.length));
}

/**
 * Stand einer Runde. Puls: Jeder getroffene Schlag füllt ein Feld, jeder verpasste oder doppelte leert eins, die volle
 * Reihe beendet die Runde. Echo: ein Feld je Ton des Rhythmus. nowMs trennt verpasste Schläge von kommenden.
 */
function scoreAuralTaps(ex, taps, nowMs = Infinity) {
  const { beat, expected } = ex;
  // Beim Puls enger als beim Echo, sonst rutscht durch, wer am Tempo vorbeizieht
  const windowMs = ex.level === 3 ? Math.min(155, beat * 0.24) : beat * 0.2;
  // Mit Versatz reicht das Fenster bis 0,42 Schläge nach dem Ton, der Schlag dazwischen bleibt immer daneben
  const shift = findRhythmTapShift(expected, taps, windowMs, beat * 0.1, beat * 0.42 - windowMs);
  const matches = matchRhythmTaps(expected, taps, windowMs, shift);
  const used = new Set(matches.map(match => match?.tapIdx));
  const extraTaps = taps.map(t => t - shift).filter((_, i) => !used.has(i));
  const isOver = i => nowMs - shift > expected[i] + windowMs;

  if (ex.level === 3) {
    const slots = matches.map((match, i) => match ? "hit" : isOver(i) ? "missed" : "");
    const misses = slots.filter(slot => slot === "missed").length;
    const extras = extraTaps.length;
    const isDone = !slots.includes("");
    return { slots, matches, misses, extras, isDone, count: slots.filter(slot => slot === "hit").length,
      isPassed: isDone && misses + extras <= AURAL_ECHO_MISTAKES };
  }

  let count = 0;
  let misses = 0;
  let extras = 0;
  let started = false;
  for (let i = 0; i < expected.length && count < AURAL_PULSE_GOAL; i++) {
    const extra = extraTaps.filter(t => Math.abs(t - expected[i]) <= beat / 2).length;
    if (matches[i]) {
      started = true;
      count = Math.max(0, count + 1 - extra);
    } else if (started && (extra || isOver(i))) {
      count = Math.max(0, count - 1);
      misses++;
    }
    if (started) extras += extra;
  }
  const isPassed = count >= AURAL_PULSE_GOAL;
  return { slots: Array.from({ length: AURAL_PULSE_GOAL }, (_, i) => i < count ? "hit" : ""),
    matches, misses, extras, count, isPassed, isDone: isPassed };
}

// Gleichmäßig, aber am Puls vorbei: halbes oder doppeltes Tempo, oder immer zwischen den Schlägen
function getAuralTapHabit(ex, taps) {
  if (ex.level === 3 || taps.length < 5) return null;
  const gaps = taps.slice(1).map((t, i) => (t - taps[i]) / ex.beat).sort((a, b) => a - b);
  const gap = gaps[gaps.length >> 1];
  if (gap > 1.7 && gap < 2.3) return "half";
  if (gap < 0.65) return "extra";
  const angles = taps.map(t => t / ex.beat * 2 * Math.PI);
  const x = angles.reduce((sum, a) => sum + Math.cos(a), 0) / taps.length;
  const y = angles.reduce((sum, a) => sum + Math.sin(a), 0) / taps.length;
  const phase = Math.atan2(y, x) / (2 * Math.PI);
  return Math.abs(gap - 1) < 0.15 && Math.hypot(x, y) > 0.8 && (phase > 0.36 || phase < -0.24) ? "offset" : null;
}

function judgeAuralTaps(ex, taps) {
  if (!taps.length) return "empty";
  const { isPassed, misses, extras } = scoreAuralTaps(ex, taps);
  if (isPassed) return "hit";
  return getAuralTapHabit(ex, taps) || (extras > misses ? "extra" : misses > extras ? "missing" : "shift");
}

function auralTapHint(result) {
  switch (result) {
    case "half": return tr("Halbes Tempo – tippe jeden Schlag.", "Half speed — tap every beat.");
    case "missing": return tr("Es fehlen Schläge.", "Some taps are missing.");
    case "extra": return tr("Du hast zu oft getippt.", "You tapped too many times.");
    case "offset": return tr("Gleichmäßig, aber neben dem Schlag.", "Steady, but off the beat.");
    default: return tr("Zeitlich versetzt – höre noch einmal.", "Out of time — listen again.");
  }
}

function isAuralPulseMiss(ex) {
  return Boolean(ex.expected && !ex.entryResult && !ex.pulseSession && ex.tapResult && !["empty", "hit"].includes(ex.tapResult));
}

function getAuralScore(ex) {
  return ex.pulseSession?.score || ex.tapScore || scoreAuralTaps(ex, [], -Infinity);
}

function formatAuralHits(ex) {
  const { count, slots } = getAuralScore(ex);
  return `${count}/${slots.length}`;
}

// Bühnentexte einer Tipprunde. Das Ziel steht vor und während der Runde in der ersten Zeile.
function getAuralPulseStage(ex) {
  const session = ex.pulseSession;
  if (ex.entryResult) return {
    sub: ex.isSolved ? tf("{hit}/{tot} Treffer", "{hit}/{tot} hits", { hit: getAuralScore(ex).count, tot: getAuralScore(ex).slots.length }) : tr("Lösung", "Solution"),
    main: ex.isSolved ? tr("Geschafft!", "Well done!") : tr("Übersprungen", "Skipped"),
    text: ex.targetItem.label
  };
  if (isAuralPulseMiss(ex)) return {
    sub: tr("Noch nicht geschafft", "Not there yet"), main: formatAuralHits(ex), text: auralTapHint(ex.tapResult)
  };
  const echo = ex.level === 3;
  const sub = tf("Ziel: {n} Treffer", "Goal: {n} hits",
    { n: echo ? `${ex.expected.length - AURAL_ECHO_MISTAKES}/${ex.expected.length}` : AURAL_PULSE_GOAL });
  if (!session) return { sub, main: tr("Bereit?", "Ready?"), text: auralHint(ex.type, ex.level) };
  if (session.taps.length) return { sub, main: formatAuralHits(ex), text: session.feedback };
  if (session.ready) return echo
    ? { sub, main: tr("Jetzt du", "Your turn"), text: tr("Tippe auf die Fläche", "Tap the pad") }
    : { sub, main: tr("Tippe mit", "Tap along"), text: tr("Steig ein, sobald du den Puls spürst.", "Join in as soon as you feel the beat.") };
  return session.isNext
    ? { sub, main: tr("Gleich …", "Get ready …"), text: tr("Gleich bist du dran.", "You’re up next.") }
    : { sub, main: tr("Hör zu", "Listen"), text: auralHint(ex.type, ex.level) };
}

// Das Tippfeld nimmt nur Schläge an. Start, Stopp und Weiter liegen allein in der Transportleiste.
function getAuralPadContent(ex) {
  const session = ex.pulseSession;
  if (ex.entryResult) {
    return {
      phase: ex.isSolved ? "is-ready" : "",
      title: ex.isSolved ? tr("Geschafft!", "Well done!") : tr("Übersprungen", "Skipped"),
      sub: ex.isSolved && state.settings.autoNextAfterCorrect ? tr("Nächste Runde startet gleich…", "Next round starting soon…") : ""
    };
  }
  if (!session) {
    return { phase: "", title: isAuralPulseMiss(ex) ? tr("Noch nicht geschafft", "Not there yet") : tr("Bereit zum Klopfen", "Ready to Tap"),
      sub: ex.tapResult === "offset" ? tr("Bluetooth-Kopfhörer? Miss die Tap-Verzögerung in den Einstellungen.", "Bluetooth headphones? Measure the tap latency in Settings.")
        : getTapStartHint() };
  }
  if (!session.ready) return { phase: "is-counting",
    title: session.isNext ? tr("Gleich bist du dran.", "You’re up next.") : tr("Zuhören", "Listen"),
    sub: session.isEarly ? tr("Noch einen Moment – erst zu Ende hören!", "Hold on — listen to the whole demo first!") : "" };
  const { count, slots } = session.score;
  return {
    phase: "is-ready",
    title: !session.taps.length ? tr("Jetzt tippen", "Tap now")
      : ex.level === 3 ? tf("{n} von {total} Taps", "{n} of {total} taps", { n: session.taps.length, total: slots.length })
      : tf("Noch {n} Treffer", "Hits to go: {n}", { n: slots.length - count }),
    sub: getTapPadHint()
  };
}

function auralPadHtml(ex) {
  const { phase, title, sub } = getAuralPadContent(ex);
  return `<button type="button" class="rhythm-tap-pad ${phase}" data-aural-pad>
    <span class="rhythm-pad-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/></svg></span>
    <span class="rhythm-pad-title">${escapeHtml(title)}</span>
    <span class="rhythm-pad-sub">${escapeHtml(sub)}</span>
  </button>`;
}

function auralSlotText(slot, i) {
  return slot === "hit" ? "✓" : slot === "missed" ? "–" : String(i + 1);
}

function auralSlotClass(slot) {
  return "aural-slot" + (slot ? " is-" + slot : "");
}

function auralGoalHtml(slots) {
  return `<div class="aural-goal" style="--aural-slots:${slots.length}" dir="ltr" aria-hidden="true">${slots
    .map((slot, i) => `<span class="${auralSlotClass(slot)}">${auralSlotText(slot, i)}</span>`).join("")}</div>`;
}

function getAuralTapPrompt(ex) {
  if (!ex.pulseSession) return auralLevelLabel(ex.level, ex.type);
  return ex.pulseSession.ready ? tr("Tippe auf die Fläche", "Tap the pad") : tr("Zuhören", "Listen");
}

// Laufende Runde nachführen, ohne Neuaufbau, damit Finger und Fokus auf dem Feld bleiben
function updateAuralLive(ex) {
  const { sub, main, text } = getAuralPulseStage(ex);
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = text;
  document.getElementById("inputPromptText").textContent = getAuralTapPrompt(ex);
  const { slots } = getAuralScore(ex);
  document.querySelectorAll("#barsGrid .aural-slot").forEach((el, i) => {
    el.className = auralSlotClass(slots[i]);
    el.textContent = auralSlotText(slots[i], i);
  });
  const pad = document.querySelector("[data-aural-pad]");
  if (!pad) return;
  const content = getAuralPadContent(ex);
  pad.classList.toggle("is-counting", content.phase === "is-counting");
  pad.classList.toggle("is-ready", content.phase === "is-ready");
  pad.querySelector(".rhythm-pad-title").textContent = content.title;
  pad.querySelector(".rhythm-pad-sub").textContent = content.sub;
}

function flashAuralPad(ex, isOff) {
  const pad = document.querySelector("[data-aural-pad]");
  if (!pad) return;
  pad.classList.toggle("is-off", isOff);
  pad.classList.add("is-hit");
  const count = ex.pulseSession.taps.length;
  audioEngine.registerTimer(() => {
    if (ex.pulseSession?.taps.length === count) pad.classList.remove("is-hit", "is-off");
  }, 110);
}

// Wer nach dem letzten Treffer weitertippt, soll damit nichts auslösen
function isAuralTapLocked(ex) {
  return Date.now() < (ex.tapLockUntil || 0);
}

function cancelAuralPulse(ex) {
  ex.pulseSession = null;
  if (state.currentExercise === ex && state.currentView === "exercise") syncAural(ex);
}

function getAuralRoundMs(ex) {
  const { start, extra } = ex.pulseSession;
  return (getAudibleAudioClockSec() - start) * 1000 - extra - ex.startMs;
}

function auralTap(ex, event = null) {
  const session = ex.pulseSession;
  if (!session || ex !== state.currentExercise || session.id !== audioEngine.playbackId) return;
  const ms = getAuralRoundMs(ex) - getInputLagMs(event);
  if (ms < -ex.beat * 0.45) {
    session.isEarly = true;
    updateAuralLive(ex);
    return;
  }
  const { taps } = session;
  if (ms >= ex.tapEndMs - ex.startMs || (taps.length && ms - taps[taps.length - 1] < TAP_BOUNCE_MS)) return;
  taps.push(ms);
  session.ready = true;
  session.score = scoreAuralTaps(ex, taps, ms);
  const match = session.score.matches.find(m => m?.tapIdx === taps.length - 1);
  const habit = match ? null : getAuralTapHabit(ex, taps.slice(-6));
  const isClose = match && Math.abs(match.diff) > ex.beat * 0.15;
  session.feedback = habit ? auralTapHint(habit) : !match ? tr("Daneben", "Missed")
    : !isClose ? tr("Im Takt!", "In time!")
    : match.diff < 0 ? tr("Etwas zu früh", "A little early") : tr("Etwas zu spät", "A little late");
  if (session.score.isDone) return endAuralRound(ex);
  updateAuralLive(ex);
  flashAuralPad(ex, !match);
}

// Zwischen den Tipps: Einsatz ankündigen und verpasste Schläge zeigen
function followAuralRound(ex) {
  const session = ex.pulseSession;
  const ms = getAuralRoundMs(ex);
  if (!session.ready) {
    const isNext = ms >= -2 * ex.beat;
    if (ms >= -240) {
      session.ready = true;
      announceForScreenReader(tr("Jetzt tippen", "Tap now"));
    } else if (isNext === Boolean(session.isNext)) return;
    session.isNext = isNext;
    updateAuralLive(ex);
    return;
  }
  if (!session.taps.length && ex.level !== 3) return;
  const { misses } = session.score;
  session.score = scoreAuralTaps(ex, session.taps, ms);
  if (session.score.isDone) return endAuralRound(ex);
  if (session.score.misses <= misses) return;
  session.feedback = getAuralTapHabit(ex, session.taps.slice(-6)) === "half" ? auralTapHint("half") : tr("Schlag verpasst", "Missed a beat");
  updateAuralLive(ex);
}

function endAuralRound(ex) {
  const { taps, start } = ex.pulseSession;
  const beatSec = ex.beat / 1000;
  ex.pulseSession = null;
  // Letzter Schlag im Raster: Von dort aus läuft der Puls in die klingende Antwort weiter
  ex.pulseEndSec = start + Math.floor((getAudioClockSec() - start) / beatSec) * beatSec;
  ex.tapLockUntil = Date.now() + ex.beat * 1.5;
  ex.tapResult = auralMixReady() ? judgeAuralTaps(ex, taps) : "empty";
  ex.tapScore = ex.tapResult === "empty" ? null : scoreAuralTaps(ex, taps);
  stopPlayback({ preserveStage: true });
  if (ex.tapResult === "empty") syncAural(ex, "[data-aural-pad]");
  else if (ex.tapResult === "hit" && ex.answer.length) syncAural(ex, "[data-aural-choice]");
  else finishAural(ex);
}

function auralMixReady() {
  return !state.master.muted && state.master.volume > 0 && audioEngine.getVoiceDictationMixStatus() === "ready";
}

function playAuralEvents(ex) {
  const start = getAudioClockSec() + Math.max(0.1, audioEngine.getScheduleLookaheadSec() || 0);
  for (const event of ex.events) {
    audioEngine.playStep(event.midis.map(midiToNote), event.duration / 1000, null,
      event.midis.length > 1 ? "cadence" : "melody-note", {
        exactVoices: true, atTime: start + event.time / 1000,
        velocity: event.velocity, legato: event.legato, staccato: event.staccato
      });
  }
  return start;
}

function playAural({ ex, currentId }) {
  ex.mixWarning = !auralMixReady();
  if (ex.mixWarning) {
    stopPlayback({ preserveStage: true });
    syncAural(ex);
    return;
  }
  const start = playAuralEvents(ex);
  const tapping = ex.expected && !ex.entryResult && ex.tapResult !== "hit" && !isExerciseTutorialRunning();
  const extra = tapping ? loadTapLatencyExtraMs() ?? 0 : 0;
  // Beim Puls ist man sofort dran, das Echo wartet auf seinen Einsatz
  if (tapping) ex.pulseSession = { start, id: currentId, extra, taps: [], ready: ex.level !== 3, feedback: "",
    score: scoreAuralTaps(ex, [], -Infinity) };
  syncAural(ex, tapping ? "[data-aural-pad]" : null);
  const end = (tapping ? ex.tapEndMs : ex.endMs) || Math.max(...ex.events.map(e => e.time + e.duration)) + 150;
  // Die Auswertung wartet auf die hörbare Uhr, auch bei Bluetooth-Ausgabe.
  function tick() {
    if (state.currentExercise !== ex || currentId !== audioEngine.playbackId) return;
    if (tapping && !ex.pulseSession) return;
    if (audioEngine.rawCtx?.state === "closed" || audioEngine.rawCtx?.state === "interrupted") {
      stopPlayback({ preserveStage: true });
      return;
    }
    const elapsed = (getAudibleAudioClockSec() - start) * 1000 - extra;
    if (elapsed < end) {
      if (tapping) followAuralRound(ex);
      if (tapping && !ex.pulseSession) return;
      audioEngine.registerTimer(tick, Math.min(60, Math.max(10, end - elapsed)));
      return;
    }
    if (tapping) return endAuralRound(ex);
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (isExerciseTutorialRunning()) onExerciseTutorialPlaybackEnded(ex);
    else if (!ex.expected && !ex.entryResult && state.settings.loop) {
      audioEngine.registerTimer(() => {
        if (state.currentExercise === ex && state.settings.loop && !ex.entryResult) playSequence();
      }, 650);
    }
  }
  audioEngine.registerTimer(tick, tapping ? 80 : end);
}

function advanceAural(ex, isAuto = false) {
  if (state.currentExercise !== ex || !ex.entryResult || ex.isTutorialDemo) return;
  stopPlayback({ preserveStage: true });
  if (!handlePracticeMixNotationAdvance(ex, ex.entryResult)) generateExercise();
  // Bliebe der Fokus auf „Weiter“, übersprünge die nächste Leertaste die neue Aufgabe
  if (ex.expected && document.activeElement?.id === "skipBtn") {
    document.querySelector("[data-aural-pad]")?.focus({ preventScroll: true });
  }
  const next = state.currentExercise;
  if (isAuto && next !== ex && next?.type === "aural-pulse" && !state.isPlaying && state.currentView === "exercise"
    && !isExerciseTutorialRunning()) playSequence();
}

function finishAural(ex, skip = false) {
  if (ex !== state.currentExercise || ex.entryResult) return;
  const pulseMiss = ex.expected && ex.tapResult !== "hit";
  if (!skip && pulseMiss && (!ex.tapResult || ex.tapResult === "empty")) return;
  if (!skip && !pulseMiss && ex.draft.includes(null)) return;
  stopPlayback({ preserveStage: true });
  if (!skip) {
    if (!auralMixReady()) {
      ex.mixWarning = true;
      syncAural(ex);
      return;
    }
    ex.mixWarning = false;
    ex.errors = pulseMiss ? [] : ex.answer.flatMap((k, i) => k === ex.draft[i] ? [] : [i]);
    if (pulseMiss || ex.errors.length) {
      if (!ex.hadWrongAttempt && !ex.isTutorialDemo) {
        noteSessionReviewAnswer(ex, false);
        recordExerciseWrongAnswer(ex);
      }
      ex.pos = ex.errors[0] ?? 0;
      syncAural(ex, pulseMiss ? "[data-aural-pad]" : "[data-aural-choice]");
      return;
    }
  }
  ex.entryResult = skip ? "skip" : "correct";
  ex.isSolved = state.exerciseSolved = !skip;
  ex.errors = [];
  if (ex.isTutorialDemo) {
    syncAural(ex);
    completeGuidedTileAct(ex, getTutorialRecipe(ex.type), null);
    return;
  }
  if (skip) {
    noteFocusDrillSkipped(ex);
    resetExerciseStreakOnAttempt(ex);
  }
  let successEcho = null;
  if (!skip) {
    noteSessionReviewAnswer(ex, true);
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
    successEcho = prepareSuccessEcho(ex, streak.count);
  }
  syncAural(ex, !ex.expected ? "[data-entry-check]" : skip || ex.answer.length ? "#skipBtn" : "[data-aural-pad]");
  if (!skip) {
    continueWithSuccessEcho(ex, successEcho, 1700, () => {
      if (state.currentView === "exercise" && state.settings.autoNextAfterCorrect) advanceAural(ex, true);
    }, {
      autoNext: state.settings.autoNextAfterCorrect && !isAuralDescription(ex),
      startAtSec: ex.expected ? getNextPulseSec(ex.pulseEndSec, ex.beat / 1000) : 0
    });
  }
}

function isAuralDescription(ex) {
  return ex.type === "aural-features" && ex.level === 3;
}

function auralDescription(ex) {
  return ex.answer[0] === "solo"
    ? tr("Die einzelne Melodie wirkt wie ein schlichtes Volkslied. Eine Epoche lässt sich daran allein nicht erkennen.", "The single melody sounds like a simple folk song. That alone cannot date the music.")
    : tr("Die ruhige zweite Stimme erinnert an einen Choral. Diesen Stil gibt es in mehreren Epochen.", "The steady second voice suggests a chorale. This style spans several periods.");
}

// Freier Selbstvergleich in Etappe 6. Kein Übungsstart und keine Statistik.
function auralSelfComparisonHtml() {
  return `<div class="aural-example">
    <p class="subpage-section-desc">${escapeHtml(tr(
      "Freiwillig – beschreibe den Charakter und den Verlauf in eigenen Worten. Welche Stilmerkmale hörst du?",
      "Optional – describe the character and shape in your own words. What stylistic features can you hear?"
    ))}</p>
    <button type="button" class="btn-secondary-action" data-aural-example>▶ ${escapeHtml(tr("Hörbeispiel abspielen", "Play example"))}</button>
    <details><summary>${escapeHtml(tr("Mit Musterantwort vergleichen", "Compare with a sample answer"))}</summary>
      <p class="subpage-section-desc">${escapeHtml(tr(
        "Oben höre ich eine bewegte Melodie, darunter längere Töne. Die zweite Hälfte steigt höher und kehrt zum Anfangston zurück. Der ruhige Puls erinnert mich an einen Choral. Für eine bestimmte Epoche reicht dieser Eindruck allein nicht aus.",
        "I hear a moving melody above longer notes. The second half climbs higher and returns to the opening note. The steady pulse reminds me of a chorale. That impression alone cannot place the music in a particular period."
      ))}</p>
    </details>
  </div>`;
}

function playAuralSelfComparison() {
  prepareAudioNonBlocking();
  stopPlayback({ preserveStage: true });
  if (!auralMixReady()) {
    showAppToast(tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer."));
    return;
  }
  playAuralEvents(buildAuralExercise("aural-features", 3, "duet-AB"));
}

function syncAural(ex, focus) {
  renderAural({ ex });
  renderAuralControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  if (focus) document.querySelector(focus)?.focus({ preventScroll: true });
  queueFitExerciseLayout(false);
  // Nach einer Tipprunde zählt das Ergebnis, sonst die nächste Frage
  if (ex.expected && !ex.isTutorialDemo && (ex.isSolved || isAuralPulseMiss(ex))) announceStageFeedback();
  else announceFeedbackLines(["", document.getElementById("inputPromptText").textContent,
    !ex.expected && ex.errors.includes(ex.pos) ? auralMistakeHint(ex, ex.pos) : ""]);
}

function selectAural(ex, key) {
  if (ex.entryResult || ex !== state.currentExercise || !ex.options[ex.pos]?.includes(key)) return;
  ex.draft[ex.pos] = key;
  ex.errors = ex.errors.filter(i => i !== ex.pos);
  const next = ex.errors[0] ?? ex.draft.indexOf(null);
  if (next >= 0) ex.pos = next;
  syncAural(ex, next < 0 ? "[data-entry-check]" : "[data-aural-choice]");
}

function renderAural({ ex }) {
  const resolved = Boolean(ex.entryResult);
  const tapping = ex.expected && !resolved && ex.tapResult !== "hit";
  const wrong = ex.errors.length > 0 || isAuralPulseMiss(ex);
  const label = auralLevelLabel(ex.level, ex.type);
  const cadence = ex.type === "aural-cadence";
  const features = ex.type === "aural-features";
  const topic = features ? AURAL_FEATURES[ex.level - 1][ex.pos] : null;
  const topicTitle = topic === "texture" ? tr("Satzart", "Texture") : topic === "form" ? tr("Form", "Form")
    : features ? phraseTopic({ question: topic }) : "";
  const prompt = resolved ? ex.expected && ex.isSolved ? tr("Geschafft!", "Well done!") : tr("Lösung", "Solution") : tapping ? getAuralTapPrompt(ex)
    : auralQuestion(ex, ex.pos);
  document.getElementById("moduleTitleText").textContent = getLocalizedMixModeLabel(ex.type);
  document.getElementById("targetBarBadge").textContent = ex.type === "aural-cadence"
    ? phraseText(ex.minor ? "minor" : "major") : tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level });
  document.getElementById("inputPromptText").textContent = wrong && !tapping
    ? tf("Korrigiere – {field}", "Try again – {field}", { field: prompt }) : prompt;
  document.getElementById("tonicRefRow").classList.add("hidden");
  const grid = document.getElementById("barsGrid");
  grid.className = "bars-grid is-cadence-dictation is-symbols-only";
  grid.innerHTML = tapping || !ex.answer.length
    ? auralGoalHtml(getAuralScore(ex).slots)
    : `<div class="cd-pos-strip jazz-positions aural-fields${cadence ? " aural-chords" : ""}" style="--cd-cols:${ex.answer.length}">
      ${ex.answer.map((key, i) => {
        const shown = resolved ? key : ex.draft[i];
        const value = shown ? auralLabel(shown, ex.minor) : "?";
        const number = cadence ? (i || tr("Schluss", "Ending")) : i + 1;
        const error = ex.errors.includes(i);
        return `<button class="cd-pos-card${ex.pos === i ? " is-selected" : ""}${error ? " is-wrong" : ""}"
          data-aural-pos="${i}" aria-pressed="${ex.pos === i}" aria-invalid="${error}"
          aria-label="${escapeHtml(formatEntryStatusLabel(`${number}: ${value} · ${auralQuestion(ex, i)}`, error ? "wrong" : ""))}"
          ${resolved || (i > 0 && !ex.draft[0]) ? "disabled" : ""}>
          <span class="cd-pos-num">${number}${error ? " ×" : ""}</span>
          <span class="cd-pos-sym">${escapeHtml(value)}</span></button>`;
      }).join("")}</div>`;
  grid.querySelectorAll("[data-aural-pos]").forEach(btn => btn.addEventListener("click", () => {
    ex.pos = Number(btn.dataset.auralPos);
    syncAural(ex, "[data-aural-choice]");
  }));
  if (ex.isTutorialDemo) return;
  setCentralStageMode(wrong || ex.mixWarning ? "stage-wrong" : ex.isSolved ? "stage-playing" : "stage-idle");
  updateStageMascot(ex.isSolved ? "happy" : wrong ? "thinking" : "idle");
  const mistake = ex.errors.includes(ex.pos) && !ex.expected ? auralMistakeHint(ex, ex.pos) : "";
  const pulse = ex.expected ? tapping || resolved ? getAuralPulseStage(ex) : {
    sub: tf("{hit}/{tot} Treffer", "{hit}/{tot} hits", { hit: getAuralScore(ex).count, tot: getAuralScore(ex).slots.length }),
    main: prompt, text: tr("Zähle von einem Akzent zum nächsten.", "Count from one accent to the next.")
  } : null;
  document.getElementById("stageSubtext").textContent = pulse ? pulse.sub : resolved
    ? tr("Lösung", "Solution") : ex.errors.length ? tr("NOCH NICHT GANZ", "NOT QUITE") : features ? label : tr("Tonika + Schluss", "Tonic + ending");
  document.getElementById("stageMainText").textContent = ex.mixWarning
    ? tr("Mixer öffnen", "Open mixer") : pulse ? pulse.main : resolved
      ? ex.isSolved ? tr("Richtig!", "Correct!") : tr("Übersprungen", "Skipped")
      : topicTitle || prompt;
  document.getElementById("stageFunctionText").textContent = ex.mixWarning
    ? tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer.")
    : mistake ? mistake : pulse ? pulse.text : resolved
      ? ex.targetItem.label : cadence ? tr("Zähle ab dem zweiten Klang.", "Count from the second chord.")
      : features && !isAuralDescription(ex) ? prompt : auralHint(ex.type, ex.level);
  renderStageStreakUI();
}

function renderAuralControls({ ex, btnGrid }) {
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "cadence-dict-grid");
  const tapping = ex.expected && !ex.entryResult && ex.tapResult !== "hit";
  const pulseDone = Boolean(ex.expected && ex.entryResult);
  const choices = tapping || (ex.entryResult && !ex.expected) ? [] : ex.options[ex.pos] || [];
  const chosen = pulseDone ? ex.answer[ex.pos] : ex.draft[ex.pos];
  const action = ex.entryResult ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  btnGrid.innerHTML = `<div class="jazz-entry aural-controls${ex.expected ? " is-pulse" : ""}">
    ${ex.entryResult && isAuralDescription(ex) ? `<div class="aural-description">${escapeHtml(auralDescription(ex))}</div>` : ""}
    ${ex.mixWarning && !ex.entryResult ? `<button class="cd-soft-btn" data-aural-mixer>${tr("Mixer öffnen", "Open mixer")}</button>`
    : tapping || (pulseDone && !choices.length) ? auralPadHtml(ex)
    : `${choices.length ? `<div class="cd-segment-tray${ex.type === "aural-cadence" && !ex.pos ? " aural-endings" : ""}" role="group" aria-label="${escapeHtml(auralQuestion(ex, ex.pos))}">
      ${choices.map(k => `<button class="cd-segment-btn" data-aural-choice="${k}" aria-pressed="${chosen === k}"${pulseDone ? " disabled" : ""}>${escapeHtml(auralLabel(k, ex.minor))}</button>`).join("")}
    </div>` : ""}
    ${pulseDone ? "" : `<div class="entry-footer cd-footer"><button class="btn-primary-action" data-entry-check="1"
      ${!ex.entryResult && ex.draft.includes(null) ? "disabled" : ""}>${action}</button></div>`}`}
    </div>`;
  btnGrid.querySelector("[data-aural-mixer]")?.addEventListener("click", () => openMixerModal());
  btnGrid.querySelectorAll("[data-aural-choice]").forEach(btn =>
    btn.addEventListener("click", () => {
      if (!isAuralTapLocked(ex)) selectAural(ex, btn.dataset.auralChoice);
    }));
  // Nach der Lösung führt nur noch „Weiter“ in der Transportleiste weiter, deshalb hebt sie es hervor
  document.getElementById("skipBtn")?.classList.toggle("is-next-ready", pulseDone && !ex.isTutorialDemo);
  btnGrid.querySelector("[data-entry-check]")?.addEventListener("click", () => {
    if (ex.entryResult) advanceAural(ex);
    else finishAural(ex);
  });
  const pad = btnGrid.querySelector("[data-aural-pad]");
  if (!pad) return;
  pad.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    e.preventDefault();
    auralTap(ex, e);
  });
  pad.addEventListener("click", e => { if (!e.detail) auralTap(ex); });
  // Die Leertaste zählt schon beim Drücken (app.js), das Loslassen darf nicht noch einmal tippen
  pad.addEventListener("keyup", e => { if (e.key === " ") e.preventDefault(); });
}

// Stufen ohne Taktfrage: Das Tutorial zeigt die Felder und lässt richtiges und falsches Tippen vergleichen
function auralTapLens(sourceEx) {
  const { level } = sourceEx;
  const echo = level === 3;
  const ex = buildAuralExercise("aural-pulse", level, auralPool("aural-pulse", level)[0]);
  const beats = Array.from({ length: 8 }, (_, i) => i * ex.beat);
  const taps = {
    right: echo ? ex.expected : beats,
    wrong: echo ? beats : beats.map(t => t + ex.beat / 2)
  };
  const score = id => id ? scoreAuralTaps(ex, taps[id]) : scoreAuralTaps(ex, taps.right.slice(0, 5), taps.right[4]);
  return {
    title: auralLevelLabel(level, ex.type),
    goal: auralHint(ex.type, level),
    note: echo ? tr("Jeder Ton hat ein Feld. Ein Fehler ist erlaubt.", "Every note has a box. One mistake is allowed.")
      : tr("Steig ein, wann du willst. Ein verpasster Schlag leert ein Feld.", "Join in whenever you like. A missed beat empties a box."),
    tip: echo ? tr("Tippe jeden Ton, nicht nur den Puls.", "Tap every note, not just the beat.")
      : tr("Tippe genau auf die Töne, nicht dazwischen.", "Tap right on the notes, not in between."),
    row: id => auralGoalHtml(score(id).slots),
    options: ["right", "wrong"].map(id => ({
      id, tone: id === "right" ? "sage" : "peach",
      title: id === "right" ? tr("Richtig getippt", "Tapped right") : echo ? tr("Nur der Puls", "Just the beat") : tr("Dazwischen", "In between"),
      sub: tf("{hit}/{tot} Treffer", "{hit}/{tot} hits", { hit: score(id).count, tot: score(id).slots.length }),
      play() {
        prepareAudioNonBlocking();
        audioEngine.stopPlayback();
        const endMs = 8 * ex.beat;
        const start = playAuralEvents({ ...ex, events: ex.events.filter(event => event.time < endMs) });
        audioEngine.playRhythmSequence(taps[id].map(t => [t, "clave", 0.9]), start);
      }
    }))
  };
}

function auralTutorial(mode) {
  const pulse = mode === "aural-pulse";
  const level = pulse ? 2 : 1;
  const pair = pulse ? ["3/4", "4/4"] : mode === "aural-cadence" ? ["V-I", "IV-I"] : ["loud-legato", "soft-staccato"];
  const demo = key => {
    const ex = { ...buildAuralExercise(mode, level, key), isTutorialDemo: true, tapResult: pulse ? "hit" : null };
    if (!pulse) return ex;
    // Zum Vergleichen reichen zwölf Schläge
    const endMs = 12 * ex.beat;
    return { ...ex, endMs, events: ex.events.filter(event => event.time < endMs) };
  };
  const hint = () => auralHint(mode, level);
  const tip = () => pulse ? tr("Zähle von einem Akzent zum nächsten.", "Count from one accent to the next.")
    : mode === "aural-cadence" ? tr("Höre auf den Sprung im Bass.", "Listen for the leap in the bass.")
    : tr("Achte auf Lautstärke und Lücken zwischen den Tönen.", "Listen for volume and gaps between notes.");
  const graphic = key => {
    const ex = demo(pair.includes(key) ? key : pair[0]);
    const dots = ex.events.slice(0, 8).map((ev, i) =>
      `<circle cx="${25 + 32 * i}" cy="${60 - (ev.midis[0] - 60) * 2}" r="${4 + 8 * (ev.velocity || 0.6)}"/>`).join("");
    return `<svg viewBox="0 0 280 110" aria-hidden="true" fill="currentColor">${dots}</svg>`;
  };
  const tapLens = ex => pulse && ex?.type === mode && ex.level !== level ? auralTapLens(ex) : null;
  return {
    groupId: mode, title: () => getLocalizedMixModeLabel(mode),
    lens: {
      ideaTitle: ex => tapLens(ex)?.title || auralLevelLabel(level, mode), ideaText: ex => tapLens(ex)?.goal || hint(),
      ideaMascotNote: ex => tapLens(ex)?.note || tip(), ideaSvg: ex => tapLens(ex)?.row() || graphic(),
      contrastTitle: () => tr("Vergleich", "Comparison"), contrastHint: ex => tapLens(ex)?.tip || tip(),
      contrastDoneHint: ex => tapLens(ex)?.goal || hint(), contrastSvg: (id, ex) => tapLens(ex)?.row(id) || graphic(id),
      contrastOptions: ex => tapLens(ex)?.options || pair.map((id, i) => ({
        id, tone: i ? "sage" : "peach", title: demo(id).targetItem.label, sub: auralLevelLabel(level, mode),
        play() {
          prepareAudioNonBlocking();
          audioEngine.stopPlayback();
          playAuralEvents(demo(id));
        }
      })),
      trickTitle: () => tr("Hörtipps", "Listening tips"),
      tricks: ex => { const lens = tapLens(ex); return lens ? [lens.tip, lens.note] : [tip(), hint()]; },
      startsExercise: ex => Boolean(tapLens(ex)),
      startCta: () => tr("Gemeinsam üben", "Practice together")
    },
    buildCuratedExample: () => demo(pair[0]),
    guided: {
      mode: "entry", listenTitle: () => auralLevelLabel(level, mode), listenText: tip,
      actTitle: () => tr("Jetzt du", "Your turn"),
      actText: (_, ex) => tf("Wähle {answer} und tippe auf „Prüfen“.", "Choose {answer} and tap “Check”.", { answer: ex.targetItem.label }),
      doneTitle: () => tr("Richtig!", "Correct!"), doneText: ex => ex.targetItem.label,
      playConfirmation: ex => playAuralEvents(ex)
    },
    scaffold: { anchorText: ex => auralLevelLabel(ex.level, mode), tipText: ex => auralHint(mode, ex.level), ahaText: ex => ex.targetItem.label }
  };
}

for (const mode of ["aural-pulse", "aural-features", "aural-cadence"]) {
  registerExerciseMode(mode, {
    generate: generateAural, play: playAural, render: renderAural, renderAnswer: renderAuralControls,
    levelLabel: auralLevelLabel, refreshLabels: refreshAuralLabels,
    streakScope: (id, settings) => id + ":" + getExerciseModeCurrentLevel(id, settings),
    tutorialGroup: mode, tutorialRecipe: auralTutorial(mode)
  });
}
