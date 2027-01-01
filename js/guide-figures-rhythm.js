// Lauscher – Anleitungen zu Melodie und Rhythmus: Probe-Aufgaben und Stufen im Notensystem und im Zeitraster.
// Aufbau und Bausteine: js/guide-figures.js, Taktraster und Klang: js/knowledge-figures-rhythm.js.
// Texte: knowledge/guides/04-melody.js und 06-rhythm.js. Auswahl je Stufe aus js/notation.js.
"use strict";

// ---------- Melodie: Notenzeile ----------

/**
 * Melodie ab C im Violinschlüssel, gezeichnet wie in der Übung.
 *   notes: [{ midi, degree, value, tone, label, head }] – ohne midi ein Schrägstrich, ohne value kein Hals,
 *          head = Überschrift, davor steht ein Taktstrich
 *   tone:  "current" (gesucht), "pending" (noch offen) oder "solved"
 */
function buildGuideMelodySVG({ notes, tonality = "major" }) {
  const notationKey = getMelodyNotationKey({ keyCode: "C", tonality });
  const signature = getNotationKeySignatureSteps("treble", notationKey.keySig);
  const first = signature.length ? 70 + signature.length * 10.5 : 66;
  const breaks = notes.filter((note, i) => i && note.head).length;
  const gap = Math.min(64, (KFIG_WIDTH - 20 - first) / (notes.length - 1 + breaks * 0.5));
  let x = first - gap;
  const marks = notes.map((note, i) => {
    const isBreak = Boolean(i && note.head);
    x += gap * (isBreak ? 1.5 : 1);
    const glyph = buildMelodyNoteGlyphSVG({ midi: note.midi, degree: note.degree, rhythmKey: note.value }, x, "treble", notationKey);
    return (isBreak ? `<path class="kf-staff-line" d="M${GUIDE_ROUND(x - gap * 0.75)} 64V112"/>` : "") +
      (note.head ? `<text class="kf-symbol is-small" x="${GUIDE_ROUND(x)}" y="42">${escapeHtml(note.head)}</text>` : "") +
      `<g class="melody-staff-note is-${note.tone}" data-kf-step="${i}">${glyph.html}` +
      (note.tone === "current" ? `<text class="guide-note-question" x="${GUIDE_ROUND(x)}" y="${GUIDE_ROUND(Math.min(56, glyph.minY - 6))}">?</text>` : "") +
      (note.label ? `<text class="kf-staff-label" x="${GUIDE_ROUND(x)}" y="145">${escapeHtml(note.label)}</text>` : "") + "</g>";
  }).join("");
  return `<svg class="kf-svg kf-notation-staff" viewBox="0 28 ${KFIG_WIDTH} 122" aria-hidden="true" focusable="false">` +
    NOTATION_GUIDE_LINES.map(y => `<path class="kf-staff-line" d="M4 ${y}H${KFIG_WIDTH - 4}"/>`).join("") +
    getNotationClefGlyphSVG("treble", 20, 1, 1) +
    signature.map((item, i) => getNotationAccidentalGlyphSVG(item.accidental, 52 + i * 10.5, notationStepToY(item.staffStep), 0.9)).join("") +
    `${marks}</svg>`;
}

const NOTATION_GUIDE_LINES = Object.freeze([64, 76, 88, 100, 112]);

/** Tonleiterstufe ab 0 mit Tonhöhe und Silbe, in Moll mit dem Leitton der Übung */
function getGuideMelodyNote(degree, tonality = "major") {
  const step = getSolfegeScaleSteps(tonality, tonality === "minor" ? "harmonic-minor" : undefined)[degree];
  return { midi: 60 + step.semitones, degree, name: getSolfegeSyllableName(step.syllable, tonality) };
}

// ---------- Melodie: Probe-Aufgabe ----------

const GUIDE_MELODY_BEAT_MS = 500;
// notes: [Stufe ab 0, Notenwert], hidden = gefragte Note
const GUIDE_MELODY_TASKS = Object.freeze({
  pitch: { notes: [[0, "half"], [1, "half"], [3, "half"], [2, "half"]], hidden: 2, right: "Fa" },
  value: { notes: [[2, "dottedQuarter"], [1, "eighth"], [0, "quarter"], [2, "quarter"]], hidden: 0, right: "dottedQuarter" },
  error: { notes: [[0, "quarter"], [1, "quarter"], [2, "quarter"], [4, "quarter"]], hidden: 2, right: "3" }
});

/** Zweite Fassung beim Fehlerhören: Der Ton an dieser Stelle weicht aus, ohne einen Nachbarn zu wiederholen */
function getGuideMelodyChange(position) {
  const degrees = GUIDE_MELODY_TASKS.error.notes.map(([degree]) => degree);
  const near = [degrees[position - 1], degrees[position + 1]];
  degrees[position] = [1, -1, 2, -2, 3].map(move => degrees[position] + move).find(degree => degree >= 0 && !near.includes(degree));
  return degrees;
}

/** Die Töne einer Aufgabe mit einer bestimmten Antwort: [{ midi, beats }] */
function getGuideMelodyPhrase(task, answer) {
  const { notes, hidden } = GUIDE_MELODY_TASKS[task];
  if (task === "error") {
    return [...notes.map(([degree]) => degree), ...getGuideMelodyChange(answer - 1)].map(degree => ({ midi: getGuideMelodyNote(degree).midi, beats: 1 }));
  }
  return notes.map(([degree, value], i) => ({
    midi: i === hidden && task === "pitch" ? 60 + SOLFEGE_SCALE_STEPS.find(step => step.syllable === answer).semitones : getGuideMelodyNote(degree).midi,
    beats: MELODY_RHYTHM_VALUES[i === hidden && task === "value" ? answer : value].beats
  }));
}

registerGuideQuiz("guide-melody-quiz", {
  tasks: () => {
    const copy = getLocalizedCategoryHelpGuide("melody").quiz;
    return Object.entries(GUIDE_MELODY_TASKS).map(([value, { right }]) => ({ value, label: copy[value].name, right }));
  },
  answers: task => {
    if (task === "pitch") return ["Do", "Re", "Mi", "Fa"].map(value => ({ value, label: getSolfegeSyllableName(value, "major") }));
    if (task === "error") return GUIDE_MELODY_TASKS.error.notes.map((_, i) => ({ value: String(i + 1), label: phraseText("number", i + 1) }));
    return MELODY_RHYTHM_ORDER.map(value => {
      const { short, label } = getLocalizedMelodyRhythmValue(value);
      return { value, label: short, icon: getMelodyNoteValueSVG(value, 24, 24), name: label };
    });
  },
  copy: () => getLocalizedCategoryHelpGuide("melody").quiz,
  values: () => getGuideSyllables("major"),
  stage: ({ task, solved }) => {
    const { notes, hidden } = GUIDE_MELODY_TASKS[task];
    if (task === "error") {
      const first = notes.map(([degree], i) => ({ ...getGuideMelodyNote(degree), value: "quarter", tone: "solved", label: String(i + 1), head: i ? "" : "A" }));
      const second = getGuideMelodyChange(hidden).map((degree, i) => ({
        ...(solved ? getGuideMelodyNote(degree) : {}), value: "quarter", tone: !solved ? "pending" : i === hidden ? "recorded" : "solved", label: String(i + 1), head: i ? "" : "B"
      }));
      return {
        html: buildGuideMelodySVG({ notes: [...first, ...second] }),
        label: `A: ${first.map(note => note.name).join(" – ")}. B: ${solved ? second.map(note => note.name).join(" – ") : "?"}`
      };
    }
    const shown = notes.map(([degree, value], i) => {
      const note = getGuideMelodyNote(degree);
      const isOpen = i === hidden && !solved;
      return isOpen && task === "pitch" ? { value, tone: "current" }
        : { ...note, label: note.name, value: isOpen ? null : value, tone: isOpen ? "current" : "solved" };
    });
    return {
      html: buildGuideMelodySVG({ notes: shown }),
      label: shown.map(({ name, value, tone }) => tone === "current" ? [name, "?"].filter(Boolean).join(" ") : `${name} (${getLocalizedMelodyRhythmValue(value).label})`).join(", ")
    };
  },
  // Wie in der Übung: erst die Tonart, dann ein Takt Vorzähler, dann die Melodie. Zum Vergleichen genügt die Melodie
  play: ({ task, answer, isWrong }, mark) => {
    const hasIntro = task !== "error" && !isWrong;
    const steps = !hasIntro ? [] : ["I", "vi", "IV", "V"].map((degree, i) => {
      const { chordNotes, bassNote } = buildChordNotes(60, HARMONIC_DATA.degrees[degree]);
      return { ms: i * 560, midis: chordNotes.map(noteToMidi), dur: 0.6, bass: noteToMidi(bassNote), kind: "cadence" };
    });
    let ms = hasIntro ? 2600 : 0;
    const clicks = hasIntro ? [0, 1, 2, 3].map(beat => [ms + beat * GUIDE_MELODY_BEAT_MS, beat ? "tick" : "accent"]) : [];
    ms += hasIntro ? 4 * GUIDE_MELODY_BEAT_MS : 0;
    const start = ms;
    getGuideMelodyPhrase(task, answer).forEach(({ midi, beats }, step) => {
      if (task === "error" && step === 4) ms += 900;
      steps.push({ ms, midis: [midi], dur: beats * GUIDE_MELODY_BEAT_MS / 1000 * 0.95, step });
      ms += beats * GUIDE_MELODY_BEAT_MS;
    });
    if (task !== "error") for (let at = start; at < ms; at += GUIDE_MELODY_BEAT_MS) clicks.push([at, "tick", 0.4]);
    playGuideSteps(steps, ms + 300, mark, clicks);
  }
});

// ---------- Melodie: Stufen ----------

// Beispiele für die langen Phrasen: erst eine Dreiklangsbrechung, dann Schritte und kleine Sprünge
const GUIDE_MELODY_LONG = Object.freeze({ major: [0, 2, 4, 5, 4, 3, 1, 0], minor: [4, 2, 0, 2, 3, 4, 6, 7] });

function getGuideMelodyLevel(level) {
  const { semitones, tonality = "major", longPhrase } = MELODY_RANGE_CONFIG[getExerciseModeSpec("melody").levels[level - 1]];
  const scale = Array.from({ length: 8 }, (_, degree) => getGuideMelodyNote(degree, tonality));
  return { tonality, notes: longPhrase ? GUIDE_MELODY_LONG[tonality].map(degree => scale[degree]) : scale.filter(note => semitones.includes(note.midi - 60)) };
}

registerKnowledgeFigure("guide-melody-levels", {
  initial: () => ({ level: "1" }),
  controls: () => {
    const { group, texts } = getLocalizedCategoryHelpGuide("melody").levels;
    return [{ key: "level", label: group, variant: "levels", options: texts.map((_, i) => ({ value: String(i + 1), label: String(i + 1) })) }];
  },
  stage: ({ level }) => {
    const { notes, tonality } = getGuideMelodyLevel(level);
    return {
      html: buildGuideMelodySVG({ tonality, notes: notes.map(note => ({ ...note, label: note.name, value: "quarter", tone: "solved" })) }),
      label: notes.map(note => note.name).join(", ")
    };
  },
  caption: ({ level }) => fillGuideText(getLocalizedCategoryHelpGuide("melody").levels.texts[level - 1], getGuideSyllables(getGuideMelodyLevel(level).tonality)),
  actions: getFigureListenAction,
  play: ({ level }, action, mark) => {
    const { notes } = getGuideMelodyLevel(level);
    playGuideSteps(notes.map(({ midi }, i) => ({ ms: i * 400, midis: [midi], dur: i === notes.length - 1 ? 1 : 0.42, bass: i ? null : 48, step: i })), notes.length * 400 + 700, mark);
  }
});

registerGuideLayout("melody", () => {
  const { more, levels } = getLocalizedCategoryHelpGuide("melody");
  const item = (section, name) => ({ category: "melody", section, name, text: more[section] });
  return [
    { heading: "try", figure: "guide-melody-quiz" },
    { heading: "levels", figure: "guide-melody-levels", note: levels.note },
    {
      heading: "more", list: [
        item("rhythmic", tr("Rhythmische Melodie", "Rhythmic Melody")),
        ...["phrase-features", "aural-features", "voice-listening", "jazz-phrases"].map(id => item(id, getLocalizedMixModeLabel(id))),
        item("sing-melody", tr("Melodien treffen", "Sing Melodies")),
        item("sing-voice", tr("Eine Stimme nachsingen", "Sing a voice back"))
      ]
    },
    { heading: "buttons", buttons: ["keyChord", "tonicDo", "replayTone", "pulse", "tempo", "autoNext", "listenOnly"] }
  ];
});

// ---------- Rhythmus: Probe-Aufgabe ----------

const GUIDE_RHYTHM_BEAT_MS = 600;
const GUIDE_RHYTHM_TASKS = Object.freeze({
  meter: { right: "3/4", choices: RHYTHM_METER_LEVELS[2] },
  dictation: { right: "eighth2", choices: ["quarter", "eighth2", "rest", "offbeat"], bar: ["quarter", "quarter", null, "rest"] },
  groove: { right: "backbeat", choices: ["march", "backbeat", "syncopation", "swing"] }
});
// Zwölf Schläge ergeben in jeder der vier Taktarten ganze Takte, so verrät die Länge nichts
const GUIDE_RHYTHM_METER_BEATS = 12;

/** Ein Takt des Diktats als Schläge mit ihren Notenbildern, null ist gesucht */
function buildGuideCellsSVG(cells) {
  const boxW = KFIG_WIDTH / cells.length;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 78" aria-hidden="true" focusable="false">${cells.map(({ key, isOpen, isSolved }, i) => {
    const cls = isOpen ? " is-ask" : isSolved ? " is-on" : "";
    const mid = GUIDE_ROUND((i + 0.5) * boxW);
    return `<g data-kf-step="${i}"><rect class="kf-block${cls}" x="${GUIDE_ROUND(i * boxW + 3)}" y="2" width="${GUIDE_ROUND(boxW - 6)}" height="54" rx="12"/>` +
      (isOpen ? `<text class="kf-symbol is-bar${cls}" x="${mid}" y="35">?</text>` : `<g class="guide-glyph${cls}">${placeGuideGlyph(getRhythmCellSVG(key, 58, 34), mid, 29)}</g>`) +
      `</g><text class="kf-line-text" x="${mid}" y="73">${i + 1}</text>`;
  }).join("")}</svg>`;
}

/** Schläge und Anschläge einer Zelle ab startMs. Die Klicks zählen mit, der Rhythmus klingt auf dem Holzblock */
function getGuideCellEvents(key, startMs, beatMs = GUIDE_RHYTHM_BEAT_MS) {
  const { offsets, values, unit = 1 } = RHYTHM_DICTATION_CELLS[key];
  const beats = values ? values.reduce((sum, value) => sum + Math.abs(value), 0) / unit : 1;
  return {
    events: [
      ...Array.from({ length: beats }, (_, beat) => [startMs + beat * beatMs, "tick", 0.45]),
      ...offsets.map(offset => [startMs + offset * beatMs, "clave", 0.95])
    ],
    endMs: startMs + beats * beatMs
  };
}

function buildGuideGrooveSVG(key, isShown) {
  const beatMs = 600;
  const { events, barMs } = buildRhythmGrooveEvents({ grooveKind: "style" }, key, 60000 / beatMs);
  const bar = events.filter(([ms]) => ms < barMs);
  const loud = { snare: 0.7, kick: 0.7 };
  return buildFigureBeatGridSVG({
    beats: 4, rowH: 30,
    rows: [["hat", tr("Hi-Hat", "Hi-hat")], ["snare", tr("Snare", "Snare")], ["kick", tr("Bassdrum", "Kick drum")]].map(([kind, label]) => ({
      label, hits: !isShown ? [] : bar.filter(event => event[1] === kind).map(([ms, , level]) => ({
        at: ms / beatMs, r: level >= loud[kind] ? 10 : 6, cls: kind === "snare" ? "is-accent" : "is-plain", step: Math.round(ms / (beatMs / 2))
      }))
    })),
    counts: [0, 1, 2, 3].flatMap(beat => [{ at: beat, label: String(beat + 1) }, { at: beat + 0.5, label: "+" }])
  });
}

registerGuideQuiz("guide-rhythm-quiz", {
  hasLongAnswers: task => task === "groove",
  tasks: () => {
    const copy = getLocalizedCategoryHelpGuide("rhythm").quiz;
    return Object.entries(GUIDE_RHYTHM_TASKS).map(([value, { right }]) => ({ value, label: copy[value].name, right }));
  },
  answers: task => GUIDE_RHYTHM_TASKS[task].choices.map(value => {
    if (task === "meter") return { value, label: value, ltr: true };
    if (task === "groove") return { value, label: getLocalizedRhythmGroove(value).roman };
    const { short, label } = getLocalizedRhythmCell(value);
    return { value, label: short, icon: getRhythmCellSVG(value, 42, 25), name: label };
  }),
  copy: () => getLocalizedCategoryHelpGuide("rhythm").quiz,
  stage: ({ task, solved }) => {
    const { right, bar } = GUIDE_RHYTHM_TASKS[task];
    if (task === "groove") {
      return { html: buildGuideGrooveSVG(right, solved), label: solved ? getLocalizedRhythmGroove(right).label : tr("Ein Takt mit Hi-Hat, Snare und Bassdrum", "One bar with hi-hat, snare and kick drum") };
    }
    if (task === "dictation") {
      const cells = bar.map(key => ({ key: key || right, isOpen: !key && !solved, isSolved: !key && solved }));
      return { html: buildGuideCellsSVG(cells), label: cells.map(({ key, isOpen }) => isOpen ? "?" : getLocalizedRhythmCell(key).short).join(" – ") };
    }
    const perBar = RHYTHM_METERS[right].beats;
    const beats = Array.from({ length: GUIDE_RHYTHM_METER_BEATS }, (_, i) => i);
    return {
      html: buildFigureBeatGridSVG({
        beats: GUIDE_RHYTHM_METER_BEATS - 1, beatLines: false, rowH: 40,
        barLines: solved ? beats.filter(i => i && i % perBar === 0).map(i => i - 0.5) : [],
        rows: [{ hits: beats.map(i => solved
          ? { at: i, r: i % perBar ? 9 : 12, cls: i % perBar ? "is-weak" : "is-strong", text: String(i % perBar + 1), step: i }
          : { at: i, r: 9, cls: "is-plain", step: i }) }]
      }),
      label: solved ? getLocalizedRhythmMeter(right).label : tf("{n} gleich lange Schläge", "{n} equal beats", { n: GUIDE_RHYTHM_METER_BEATS })
    };
  },
  play: ({ task, answer, solved }, mark) => {
    if (task === "meter") {
      const { def, stepMs } = getRhythmMeterTiming(answer, 110);
      playFigureRhythm(buildRhythmMeterEvents(answer, 110, GUIDE_RHYTHM_METER_BEATS / def.beats).events, { mark, stepOf: ms => Math.round(ms / stepMs) });
      return;
    }
    if (task === "groove") {
      const beatMs = 600;
      const { events, barMs } = buildRhythmGrooveEvents({ grooveKind: "style" }, answer, 60000 / beatMs);
      playFigureRhythm(events, { mark: solved ? mark : null, stepOf: ms => Math.round(ms % barMs / (beatMs / 2)) });
      return;
    }
    const startMs = 4 * GUIDE_RHYTHM_BEAT_MS;
    const cells = GUIDE_RHYTHM_TASKS.dictation.bar.map((key, i) => getGuideCellEvents(key || answer, startMs + i * GUIDE_RHYTHM_BEAT_MS).events);
    const countIn = [0, 1, 2, 3].map(beat => [beat * GUIDE_RHYTHM_BEAT_MS, beat ? "tick" : "accent"]);
    playFigureRhythm([...countIn, ...cells.flat()], { mark, stepOf: ms => ms < startMs ? -1 : Math.floor((ms - startMs) / GUIDE_RHYTHM_BEAT_MS + 0.001) });
  }
});

// ---------- Rhythmus: Stufen ----------

// Stufen je Übung. Der Versatz der Snare im Mikro-Timing in Millisekunden
const GUIDE_RHYTHM_LEVELS = Object.freeze({ meter: 3, dictation: 8, tap: 4, groove: 4 });
const GUIDE_RHYTHM_TIMING_MS = Object.freeze({ 3: 55, 4: 28 });

/** Kacheln einer Stufe: [{ key, symbol, sub, isNew, glyph, name }] */
function getGuideRhythmTiles(kind, level) {
  if (kind === "meter") {
    return markGuideNewKeys(Object.values(RHYTHM_METER_LEVELS), level - 1).map(({ key, isNew }) => {
      const { short, label } = getLocalizedRhythmMeter(key);
      return { key, isNew, symbol: key, sub: short, name: label };
    });
  }
  if (kind === "groove") {
    if (level == 1) return RHYTHM_GROOVE_POOLS.style.map(key => {
      const { symbol, roman, label } = getLocalizedRhythmGroove(key);
      return { key, symbol, sub: roman, name: label };
    });
    return RHYTHM_GROOVE_POOLS.offbeat.map(key => ({ key, symbol: key.replace("+", " +"), sub: key.endsWith("+") ? tr("Offbeat", "Offbeat") : tr("Schlag", "Beat"), isNew: key === "2+", name: getLocalizedRhythmOffbeat(key).label }));
  }
  const isBars = kind === "dictation" && level > 4;
  const pools = kind === "tap" ? Object.values(RHYTHM_TAP_LEVELS).map(({ cells }) => cells) : Object.values(RHYTHM_DICTATION_LEVELS);
  return markGuideNewKeys(pools, level - 1).map(({ key, isNew }) => {
    const cell = getLocalizedRhythmCell(key);
    return {
      key, isNew: isNew && !isBars, sub: isBars ? tf("Takt {n}", "Bar {n}", { n: cell.short }) : cell.short,
      glyph: getRhythmCellSVG(key, isBars ? 76 : 44, 26), name: isBars ? getRhythmBarLabel(RHYTHM_DICTATION_CELLS[key]) : cell.label
    };
  });
}

/** Die Snare vor, auf und hinter dem Schlag */
function buildGuideTimingSVG(ms) {
  const boxW = KFIG_WIDTH / 3;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 92" aria-hidden="true" focusable="false">${RHYTHM_GROOVE_POOLS.micro.map((key, i) => {
    const mid = GUIDE_ROUND((i + 0.5) * boxW);
    const shift = { early: -1, pocket: 0, late: 1 }[key] * ms * 0.45;
    return `<g data-kf-step="${i}"><rect class="kf-block" x="${GUIDE_ROUND(i * boxW + 3)}" y="2" width="${GUIDE_ROUND(boxW - 6)}" height="66" rx="12"/>` +
      `<path class="guide-beat" d="M${mid} 12V58"/><circle class="kf-hit is-accent" cx="${GUIDE_ROUND(mid + shift)}" cy="35" r="9"/></g>` +
      `<text class="kf-line-text" x="${mid}" y="85">${escapeHtml(getLocalizedRhythmMicroTiming(key).roman.replace(/^\S+\s/, ""))}</text>`;
  }).join("")}</svg>`;
}

/** Hörprobe je Kachel: [{ events, lenMs }] */
function getGuideRhythmSamples(kind, level) {
  const beatMs = GUIDE_RHYTHM_BEAT_MS;
  if (kind === "groove" && level > 1) {
    const isOffbeat = level == 2;
    return (isOffbeat ? ["2+"] : RHYTHM_GROOVE_POOLS.micro).map(key => {
      const ex = isOffbeat ? { grooveKind: "offbeat" } : { grooveKind: "micro", microMagMs: GUIDE_RHYTHM_TIMING_MS[level] };
      const { events, totalMs, barMs } = buildRhythmGrooveEvents(ex, key, 60000 / beatMs);
      // Der Offbeat braucht beide Takte, beim Timing genügt einer
      const lenMs = isOffbeat ? totalMs : barMs;
      return { events: events.filter(([ms]) => ms < lenMs - beatMs / 4), lenMs, step: isOffbeat ? RHYTHM_GROOVE_POOLS.offbeat.indexOf(key) : undefined };
    });
  }
  return getGuideRhythmTiles(kind, level).map(({ key }) => {
    if (kind === "meter") {
      const { events, totalMs } = buildRhythmMeterEvents(key, 110, 1);
      return { events, lenMs: totalMs };
    }
    if (kind === "groove") {
      const { events, barMs } = buildRhythmGrooveEvents({ grooveKind: "style" }, key, 60000 / beatMs);
      return { events: events.filter(([ms]) => ms < barMs), lenMs: barMs };
    }
    const { events, endMs } = getGuideCellEvents(key, 0);
    return { events, lenMs: endMs };
  });
}

registerKnowledgeFigure("guide-rhythm-levels", {
  initial: () => ({ kind: "dictation", level: "1" }),
  select: figState => { figState.level = String(Math.min(figState.level, GUIDE_RHYTHM_LEVELS[figState.kind])); },
  controls: ({ kind }) => {
    const { levels } = getLocalizedCategoryHelpGuide("rhythm");
    return [
      { key: "kind", label: levels.kind, variant: "words", options: Object.keys(GUIDE_RHYTHM_LEVELS).map(value => ({ value, label: levels.kinds[value] })) },
      { key: "level", label: levels.group, showLabel: GUIDE_RHYTHM_LEVELS[kind] < 8, variant: "levels", options: Array.from({ length: GUIDE_RHYTHM_LEVELS[kind] }, (_, i) => ({ value: String(i + 1), label: String(i + 1) })) }
    ];
  },
  stage: ({ kind, level }) => {
    if (kind === "groove" && level > 2) {
      return { html: buildGuideTimingSVG(GUIDE_RHYTHM_TIMING_MS[level]), label: RHYTHM_GROOVE_POOLS.micro.map(key => getLocalizedRhythmMicroTiming(key).label).join(", ") };
    }
    const tiles = getGuideRhythmTiles(kind, level);
    return { html: buildGuideTilesSVG(tiles, tiles.length === 8 && kind === "groove" ? 4 : 3), label: tiles.map(({ name }) => name).join(", ") };
  },
  caption: ({ kind, level }) => {
    const { texts, marked } = getLocalizedCategoryHelpGuide("rhythm").levels;
    const isMarked = level > 1 && kind !== "groove" && getGuideRhythmTiles(kind, level).some(tile => tile.isNew);
    return `${texts[kind][level - 1]}${isMarked ? ` ${marked}` : ""}`;
  },
  actions: getFigureListenAction,
  play: ({ kind, level }, action, mark) => {
    let startMs = 0;
    const starts = [];
    const events = getGuideRhythmSamples(kind, level).flatMap(({ events: own, lenMs, step }, i) => {
      const at = startMs;
      starts.push([at, step ?? i]);
      startMs += lenMs + (kind === "groove" && level > 2 ? GUIDE_RHYTHM_BEAT_MS : 0);
      return own.map(([ms, ...rest]) => [at + ms, ...rest]);
    });
    playFigureRhythm(events, { mark, stepOf: ms => starts.filter(([at]) => at <= ms).pop()[1] });
  }
});

// ---------- Rhythmus: Zeitstrahl nach dem Klopfen ----------

// Ein Takt in Vierteln: gewollte Schläge und die Tipps dazu, in Millisekunden
const GUIDE_RHYTHM_TAPS = Object.freeze({ wanted: [0, 600, 1200, 1800], tapped: [10, 720, 1505, 1810] });

/** Bewertung wie in der Übung auf Stufe 1, je Marke: [{ status, ms, tapMs }] in zeitlicher Folge */
function getGuideTapMarks() {
  const { wanted, tapped } = GUIDE_RHYTHM_TAPS;
  const { expResults, extraTapsMs } = evaluateRhythmTaps(wanted.map(relMs => ({ relMs })), tapped, RHYTHM_TAP_LEVELS[1].toleranceMs, { barMs: 2400 });
  return [...expResults.map(({ status, relMs, diffMs }) => ({ status, ms: relMs, tapMs: relMs + (diffMs || 0) })), ...extraTapsMs.map(ms => ({ status: "extra", ms, tapMs: ms }))]
    .sort((a, b) => a.ms - b.ms);
}

registerKnowledgeFigure("guide-rhythm-taps", {
  initial: () => ({ status: "exact" }),
  controls: () => {
    const { group, texts } = getLocalizedCategoryHelpGuide("rhythm").taps;
    const names = { exact: tr("exakt", "exact"), close: tr("knapp", "close"), missed: tr("verpasst", "missed"), extra: tr("zu viel", "extra") };
    return [{ key: "status", label: group, variant: "words", options: Object.keys(texts).map(value => ({ value, label: names[value] })) }];
  },
  stage: ({ status }) => {
    const x = ms => GUIDE_ROUND(26 + ms / 2400 * (KFIG_WIDTH - 52));
    const marks = getGuideTapMarks().map((tap, i) => {
      const cx = x(tap.ms);
      return `<g class="guide-tap is-${tap.status}" data-kf-step="${i}">` +
        (tap.status === status ? `<circle class="guide-tap-ring" cx="${cx}" cy="26" r="17"/>` : "") +
        (tap.status === "extra" ? `<path d="M${cx - 6} 20l12 12M${cx + 6} 20l-12 12"/>` : `<circle cx="${cx}" cy="26" r="7.5"/>`) +
        (tap.status === "close" ? `<path d="M${cx} 26H${x(tap.tapMs)}"/>` : "") + "</g>";
    }).join("");
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 68" aria-hidden="true" focusable="false"><path class="kf-staff-line" d="M${x(0)} 26H${x(2400)}"/>` +
        [0, 1, 2, 3, 4].map(beat => `<path class="kf-staff-line" d="M${x(beat * 600)} 14V38"/>`).join("") +
        [0, 1, 2, 3].map(beat => `<text class="kf-line-text" x="${x(beat * 600)}" y="62">${beat + 1}</text>`).join("") + `${marks}</svg>`,
      label: tr("Ein Takt: Schlag 1 exakt, Schlag 2 knapp zu spät, Schlag 3 verpasst, danach ein Tipp zu viel, Schlag 4 exakt", "One bar: beat 1 exact, beat 2 slightly late, beat 3 missed, then one extra tap, beat 4 exact")
    };
  },
  caption: ({ status }) => getLocalizedCategoryHelpGuide("rhythm").taps.texts[status],
  actions: getFigureListenAction,
  // Klick auf jedem Schlag, der Holzblock ist dein Tippen
  play: (figState, action, mark) => {
    const { wanted, tapped } = GUIDE_RHYTHM_TAPS;
    const marks = getGuideTapMarks();
    playFigureRhythm([...wanted.map(ms => [ms, "tick"]), ...tapped.map(ms => [ms, "clave"])], {
      mark, stepOf: ms => marks.reduce((last, { ms: at, tapMs }, i) => Math.min(at, tapMs) <= ms ? i : last, -1)
    });
  }
});

registerGuideLayout("rhythm", () => {
  const { more, taps } = getLocalizedCategoryHelpGuide("rhythm");
  const item = (section, name) => ({ category: "rhythm", section, name, text: more[section] });
  return [
    { heading: "try", figure: "guide-rhythm-quiz" },
    { heading: "levels", figure: "guide-rhythm-levels" },
    {
      heading: "more", list: [
        item("rhythm-tap", tr("Rhythmus nachklopfen (Tap-Pad)", "Rhythm Tap-Back (Tap Pad)")),
        item("rhythm-tap-read", tr("Rhythmus vom Blatt tappen", "Tap Rhythms from Notation")),
        item("aural-pulse", getLocalizedMixModeLabel("aural-pulse"))
      ]
    },
    { heading: "taps", figure: "guide-rhythm-taps", note: taps.note },
    { heading: "buttons", buttons: ["beatPulse", "replayBeat", "click", "playPattern", "tempo", "autoNext", "listenOnly"] }
  ];
});
