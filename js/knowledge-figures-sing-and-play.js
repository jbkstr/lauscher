// Lauscher – Grafiken im Wissen „Singen & Spielen“: Aufmerksamkeit, fünf Übeschritte, Übungen, Schlagpendel, Klavierschichten
// und Tonart. Bild und Klang entstehen aus denselben Spuren (js/knowledge-figures-timeline.js). Texte: knowledge/copy/sing-and-play.js.
"use strict";

// Zeile mit sechs Silben über zwei Takte: [Beginn, Länge, Ton]. „2 und“ trägt Silbe 2 und 6.
const SING_PLAY_SYLLABLES = Object.freeze([
  [0, 1.5, "E4"], [1.5, 0.5, "F4"], [2, 1.5, "G4"], [4, 1, "G4"], [5, 0.5, "A4"], [5.5, 1.5, "B4"]
]);
// Schlagmuster je Takt: Die Hand schwingt in Achteln, diese Schläge klingen
const SING_PLAY_STRUMS = Object.freeze([0, 1, 1.5, 2.5, 3, 3.5]);
const SING_PLAY_GUITAR = Object.freeze({
  C: { down: "C3 E3 G3 C4 E4", up: "E4 C4 G3" },
  G: { down: "G2 B2 D3 G3 B3 G4", up: "G4 B3 G3" }
});
const SING_PLAY_PIANO = Object.freeze({ C: "E3 G3 C4", G: "D3 G3 B3", Am: "E3 A3 C4", F: "F3 A3 C4" });
const SING_PLAY_ROOTS = Object.freeze({ C: "C2", G: "G2", Am: "A2", F: "F2" });
// Obergrenze der bequemen Lage im Bild zur Tonart
const SING_PLAY_COMFORT = Object.freeze({ low: 61, high: 69 });

function getSingPlayLine() {
  return getLocalizedSingAndPlayReferenceCopy().syllables;
}

/** Anschläge eines Musters als Pfeile und als Klang, hits = klingende Schläge je Takt */
function buildSingPlayStrums(chords, hits, bar = 4) {
  const slots = chords.flatMap((chord, i) => Array.from({ length: bar * 2 }, (_, k) => ({ chord, beat: i * bar + k / 2, air: !hits.includes(k / 2) })));
  return {
    arrows: slots.map(({ beat, air }) => ({ at: beat, arrow: beat % 1 ? "up" : "down", air })),
    // Eine Saite nach der anderen, damit es nach Anschlag klingt
    events: slots.filter(slot => !slot.air).flatMap(({ chord, beat }) => {
      const notes = SING_PLAY_GUITAR[chord][beat % 1 ? "up" : "down"].split(" ");
      return notes.map((note, i) => ({ beat: beat + i * 0.02, durBeats: 0.7, notes: [note], vel: (beat % 1 ? 0.5 : 0.62) / Math.sqrt(notes.length / 2) }));
    })
  };
}

function singPlayVoiceTrack(list, gain = 0.95) {
  return { id: "voice", stem: "voice", gain, events: figureNoteEvents(list) };
}

function singPlayMelody() {
  return SING_PLAY_SYLLABLES.map(([at, len, note]) => [note, at, len]);
}

// ---------- 1. Aufmerksamkeit ----------

// Anteile an der verfügbaren Aufmerksamkeit (1 = alles). Ein Schema, keine Messwerte.
const SING_PLAY_LOAD = Object.freeze({
  both: { hand: 0.46, pitch: 0.34, words: 0.38 },
  hand: { hand: 0.1, pitch: 0.34, words: 0.38 },
  la: { hand: 0.46, pitch: 0.34, words: 0 }
});

registerKnowledgeFigure("sp-load", {
  initial: () => ({ load: "both" }),
  controls: () => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    return [{ key: "load", label: copy.loadAria, options: Object.entries(copy.loadOptions).map(([value, label]) => ({ value, label })) }];
  },
  stage: ({ load }) => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    const full = 262;
    let x = 0;
    const tones = { hand: "sage", pitch: "peach", words: "lilac" };
    const parts = Object.entries(SING_PLAY_LOAD[load]).filter(([, share]) => share > 0).map(([id, share]) => {
      const width = share * full;
      const html = `<rect class="kf-area is-${tones[id]}" x="${(x + 1).toFixed(1)}" y="30" width="${(width - 2).toFixed(1)}" height="38" rx="6"/>` +
        (width > 40 ? `<text class="kf-on-color" x="${(x + width / 2).toFixed(1)}" y="53" style="font-size:${fitFigureFontSize(copy.loadParts[id], width - 8)}px">${escapeHtml(copy.loadParts[id])}</text>`
          : `<text class="kf-label is-start" x="2" y="84">${escapeHtml(copy.loadParts[id])}</text>`);
      x += width;
      return html;
    }).join("");
    const over = x > full
      ? `<path class="kf-curve is-strong" d="M${full} 78V84H${(x - 1).toFixed(1)}V78"/><text class="kf-label is-end" x="${KFIG_WIDTH}" y="99">${escapeHtml(copy.loadOver)}</text>` : "";
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 103" aria-hidden="true" focusable="false"><path class="kf-line" d="M1 22V16H${full}V22"/>` +
        `<text class="kf-note is-start" x="2" y="10">${escapeHtml(copy.loadLimit)}</text>${parts}<path class="kf-curve" d="M${full} 16V29${x > full ? `M${full} 69V78` : ""}"/>${over}</svg>`,
      label: copy.loadStage[load]
    };
  },
  caption: ({ load }) => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    return `${copy.loadCaptions[load]}<p class="k-figure-meta">${copy.loadNote}</p>`;
  }
});

// ---------- 2. Fünf Übeschritte ----------

function buildSingPlayStep(step) {
  const copy = getLocalizedSingAndPlayReferenceCopy();
  const words = getSingPlayLine();
  const { arrows, events } = buildSingPlayStrums(["C", "G"], step === "simple" ? [0] : SING_PLAY_STRUMS);
  const level = note => (noteToMidi(note) - 64) / 7;
  const breath = { at: 7, len: 1, text: copy.breath, tone: "breath", level: 0.5 };
  const sung = tone => SING_PLAY_SYLLABLES.map(([at, len, note], i) => ({ at, len, text: words[i], tone, level: level(note) }));
  const spoken = tone => SING_PLAY_SYLLABLES.map(([at, len], i) => ({ at, len: Math.min(len, 1), text: words[i], tone, level: 0.5 }));
  const voice = {
    hand: { label: copy.laneCount, events: Array.from({ length: 8 }, (_, i) => ({ at: i, len: 1, text: String(i + 1), tone: "ghost", level: 0.5 })) },
    speak: { label: copy.laneSpoken, events: [...spoken("fill"), breath] },
    anchor: { label: copy.laneVoice, events: [...sung("lead").map((event, i) => [0, 5].includes(i) ? event : { ...event, tone: "ghost" }), breath] },
    simple: { label: copy.laneVoice, events: [...sung("lead"), breath] },
    slow: { label: copy.laneSilent, events: [...sung("ghost"), breath] }
  }[step];
  const guitar = { id: "guitar", stem: "guitar", gain: 0.95, pan: -0.15, events };
  const melody = singPlayVoiceTrack(singPlayMelody());
  const speech = {
    id: "speech", stem: "percussion", gain: 0.9,
    events: SING_PLAY_SYLLABLES.map(([beat]) => ({ beat, durBeats: 0.3, percKind: "wood_tick", vel: 0.85 }))
  };
  const tracks = { hand: [guitar], speak: [guitar, speech], anchor: [guitar, melody], simple: [guitar, melody], slow: [guitar] }[step];
  let beats = 8;
  if (step === "slow") {
    // Zwei Durchläufe: erst stumm, dann leise gesummt
    beats = 16;
    guitar.events = [...events, ...events.map(event => ({ ...event, beat: event.beat + 8 }))];
    tracks.push({ ...singPlayVoiceTrack(singPlayMelody().map(([note, beat, len]) => [note, beat + 8, len])), gain: 0.6 });
  }
  return {
    picture: {
      beats: 8, counts: "half", step: 0.5, eventH: 17,
      lanes: [{ ...voice, height: 42 }, { label: copy.laneHand, labelEnd: true, height: 28, events: arrows }],
      links: step === "anchor" ? [0, 5.5].map(at => ({ at, from: 0, to: 1 })) : []
    },
    sound: { bpm: step === "slow" ? 60 : 100, beats, tracks }
  };
}

registerKnowledgeFigure("sp-steps", {
  initial: () => ({ step: "hand" }),
  controls: () => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    return [{ key: "step", label: copy.stepAria, options: Object.entries(copy.stepOptions).map(([value, label], i) => ({ value, label: `${i + 1} ${label}` })) }];
  },
  stage: ({ step }) => {
    const words = getSingPlayLine();
    return {
      html: buildFigureTimelineSVG(buildSingPlayStep(step).picture),
      label: fillFigureText(getLocalizedSingAndPlayReferenceCopy().stepStage[step], { line: words.join(" "), first: words[0], last: words[5] })
    };
  },
  caption: ({ step }) => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    const words = getSingPlayLine();
    return `${fillFigureText(copy.stepCaptions[step], { first: words[0], last: words[5] })}<p class="k-figure-meta">${copy.strokeNote}</p>`;
  },
  play: ({ step }, id, mark) => playFigureArrangement(buildSingPlayStep(step).sound, mark, { step: 0.5, columns: 16 })
});

// ---------- 3. Übungen ----------

function buildSingPlayDrill(drill) {
  const copy = getLocalizedSingAndPlayReferenceCopy();
  const names = ["C", "G", "Am", "F"];
  const note = (midi, letter) => formatFigureToneName(midi, letter);
  const piano = events => ({ id: "piano", stem: "piano", gain: 0.9, pan: -0.15, events });
  const block = (text, at, len, tone = "ground", level = 0.5) => ({ at, len, text, tone, level });
  const contour = list => {
    const midis = list.map(([name]) => noteToMidi(name));
    const low = Math.min(...midis);
    const span = Math.max(1, Math.max(...midis) - low);
    return list.map(([name, at, len]) => ({ at, len, tone: "lead", h: 9, level: (noteToMidi(name) - low) / span }));
  };

  if (drill === "count") {
    const chords = names.flatMap((name, i) => [0, 1].map(k => [SING_PLAY_PIANO[name] + " " + SING_PLAY_ROOTS[name], i * 2 + k, 0.9]));
    return {
      picture: {
        beats: 8, lanes: [
          { label: copy.laneCount, height: 18, events: Array.from({ length: 8 }, (_, i) => block(String(20 - i), i, 1, "ghost")) },
          { label: copy.laneChords, height: 18, events: names.flatMap((name, i) => [0, 1].map(k => block(name, i * 2 + k, 1))) }
        ]
      },
      sound: { bpm: 92, beats: 8, tracks: [piano(figureNoteEvents(chords, 0.7))] }
    };
  }
  if (drill === "anchor") {
    const melody = [["E4", 0, 1.5], ["G4", 1.5, 0.5], ["G4", 2, 1.5], ["B4", 4, 1], ["A4", 5, 1], ["G4", 6, 1.5], ["A4", 8, 1.5], ["G4", 9.5, 0.5], ["E4", 10, 1.5], ["F4", 12, 1], ["G4", 13, 1], ["A4", 14, 1.7]];
    return {
      picture: { beats: 16, lanes: [{ label: copy.laneVoice, height: 34, events: contour(melody) }, { label: copy.laneChords, height: 18, events: names.map((name, i) => block(name, i * 4, 4)) }] },
      sound: {
        bpm: 108, beats: 16,
        tracks: [piano(figureNoteEvents(names.map((name, i) => [SING_PLAY_PIANO[name] + " " + SING_PLAY_ROOTS[name], i * 4, 3.9]), 0.75)), singPlayVoiceTrack(melody)]
      }
    };
  }
  if (drill === "open") {
    const melody = [["E4", 1, 1], ["G4", 2, 1], ["A4", 3, 1], ["G4", 4, 1], ["E4", 5, 1], ["C4", 6, 1.8]];
    const pair = `${note(48, 0)} + ${note(55, 4)}`;
    return {
      picture: { beats: 8, lanes: [{ label: copy.laneVoice, height: 40, events: contour(melody) }, { label: fillFigureText(copy.laneOpen, { notes: pair }), height: 18, events: [block(pair, 0, 8)] }] },
      sound: { bpm: 100, beats: 8, tracks: [{ id: "bourdon", stem: "strings", gain: 0.6, events: figureNoteEvents([["C3 G3", 0, 7.8]], 0.6) }, singPlayVoiceTrack(melody)] }
    };
  }
  if (drill === "early") {
    const phrases = [["E4", 3.5, 1], ["G4", 4.5, 0.5], ["A4", 5, 1.4], ["G4", 7.5, 1], ["F4", 8.5, 0.5], ["E4", 9, 1.8]];
    const chords = [["C", 0], ["F", 4], ["C", 8]];
    return {
      picture: {
        beats: 12, lanes: [
          { label: copy.laneVoice, height: 30, events: contour(phrases) },
          { label: copy.laneChords, height: 18, events: chords.map(([name, at]) => block(name, at, 4)) },
          { label: copy.lanePulse, height: 9, events: Array.from({ length: 12 }, (_, at) => ({ at: at, len: 0.3, h: 8, tone: "fill", level: 0.5 })) }
        ]
      },
      sound: {
        bpm: 96, beats: 12, tracks: [
          piano(figureNoteEvents(chords.map(([name, at]) => [SING_PLAY_PIANO[name] + " " + SING_PLAY_ROOTS[name], at, 3.8]), 0.65)),
          { id: "pulse", stem: "percussion", gain: 0.7, events: Array.from({ length: 12 }, (_, beat) => ({ beat, durBeats: 0.3, percKind: beat % 4 ? "tick" : "accent", vel: 0.6 })) },
          singPlayVoiceTrack(phrases)
        ]
      }
    };
  }
  const bass = [["C3", 0, 48, 0], ["F3", 2, 53, 3], ["G3", 4, 55, 4], ["C3", 6, 48, 0]];
  return {
    picture: {
      beats: 8, lanes: [
        { label: copy.laneVoice, height: 18, events: [block(note(67, 4), 0, 8, "lead")] },
        { label: copy.laneBass, height: 40, events: bass.map(([, at, midi, letter]) => block(note(midi, letter), at, 2, "ground", (midi - 48) / 7)) }
      ]
    },
    sound: {
      bpm: 84, beats: 8,
      tracks: [singPlayVoiceTrack([["G4", 0, 7.8]]), piano(figureNoteEvents([["C2 C3", 0, 1.95], ["F2 F3", 2, 1.95], ["G2 G3", 4, 1.95], ["C2 C3", 6, 1.95]], 0.75))]
    }
  };
}

function getSingPlayDrillNames() {
  const [c, f, g] = [[48, 0], [53, 3], [55, 4]].map(([midi, letter]) => formatFigureToneName(midi, letter));
  return { note: g, clash: f, bass: `${c} – ${f} – ${g} – ${c}` };
}

registerKnowledgeFigure("sp-drills", {
  initial: () => ({ drill: "count" }),
  controls: () => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    return [{ key: "drill", label: copy.drillAria, options: Object.entries(copy.drillOptions).map(([value, label]) => ({ value, label })) }];
  },
  stage: ({ drill }) => ({
    html: buildFigureTimelineSVG({ ...buildSingPlayDrill(drill).picture, minHeight: 138 }),
    label: fillFigureText(getLocalizedSingAndPlayReferenceCopy().drillStage[drill], getSingPlayDrillNames())
  }),
  caption: ({ drill }) => fillFigureText(getLocalizedSingAndPlayReferenceCopy().drillCaptions[drill], getSingPlayDrillNames()),
  play: ({ drill }, id, mark) => playFigureArrangement(buildSingPlayDrill(drill).sound, mark)
});

// ---------- 4. Schlagpendel, Klavierschichten, Tonart ----------

registerKnowledgeFigure("sp-swing", {
  initial: () => ({ swing: "gaps" }),
  controls: () => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    return [{ key: "swing", label: copy.swingAria, options: [{ value: "all", label: copy.swingAll }, { value: "gaps", label: copy.swingGaps }] }];
  },
  stage: ({ swing }) => {
    const hits = getSingPlaySwing(swing);
    const slot = KFIG_WIDTH / 8;
    const x = i => (i + 0.5) * slot;
    // Bahn der Hand: Im Anschlag ist sie auf Höhe der Saiten (Mitte), dazwischen oben oder unten
    const path = Array.from({ length: 161 }, (_, i) => `${(i / 160 * KFIG_WIDTH).toFixed(1)} ${(55 - 27 * Math.cos(i / 160 * 8 * Math.PI)).toFixed(1)}`).join("L");
    const marks = Array.from({ length: 8 }, (_, i) => {
      const isHit = hits.includes(i / 2);
      return `<g data-kf-step="${i}" data-kf-tone="${i}" data-x="${x(i)}" data-y="55"><g><circle class="kf-event is-${isHit ? "lead" : "ghost"}" cx="${x(i)}" cy="55" r="${isHit ? 9 : 6}"/></g></g>` +
        `<text class="kf-count${i % 2 ? " is-off" : ""}" x="${x(i)}" y="14">${i % 2 ? "+" : i / 2 + 1}</text>`;
    }).join("");
    const arrows = Array.from({ length: 8 }, (_, i) => drawFigureStroke(x(i), 92, 20, { arrow: i % 2 ? "up" : "down", air: !hits.includes(i / 2) })).join("");
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 116" aria-hidden="true" focusable="false"><path class="kf-grid is-bar" d="M0 51H${KFIG_WIDTH}M0 55H${KFIG_WIDTH}M0 59H${KFIG_WIDTH}"/>` +
        `<path class="kf-curve" d="M${path}"/>${marks}${arrows}</svg>`,
      label: fillFigureText(getLocalizedSingAndPlayReferenceCopy().swingStage, { hits: hits.map(beat => beat % 1 ? `${Math.floor(beat) + 1}+` : beat + 1).join(", ") })
    };
  },
  caption: () => getLocalizedSingAndPlayReferenceCopy().swingCaption,
  play: ({ swing }, id, mark) => playFigureArrangement({
    bpm: 96, beats: 8, tracks: [{ id: "guitar", stem: "guitar", gain: 1, events: buildSingPlayStrums(["C", "G"], getSingPlaySwing(swing)).events }]
  }, mark, { step: 0.5, columns: 8 })
});

function getSingPlaySwing(swing) {
  return swing === "all" ? [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5] : SING_PLAY_STRUMS;
}

function buildSingPlayLayers(count) {
  const copy = getLocalizedSingAndPlayReferenceCopy();
  const left = [["C2 C3", 0, 3.9], ["G2", 4, 3.9]];
  const triads = [["C", 0], ["C", 2], ["G", 4], ["G", 6]].map(([name, at]) => [SING_PLAY_PIANO[name], at, 1.9]);
  const broken = ["E3 G3 C4 G3", "E3 G3 C4 G3", "D3 G3 B3 G3", "D3 G3 B3 G3"].flatMap((group, i) => group.split(" ").map((note, k) => [note, i * 2 + k / 2, 0.48]));
  const tracks = [
    { ...singPlayVoiceTrack(singPlayMelody()), label: copy.laneVoice, tone: "lead", height: 28 },
    { id: "right", stem: "piano", label: copy.laneRight, tone: "pad", height: 28, gain: 0.8, range: ["D3", "C4"].map(noteToMidi), events: count === 0 ? [] : figureNoteEvents(count === 1 ? triads : broken, 0.6) },
    { id: "left", stem: "piano", label: copy.laneLeft, tone: "ground", height: 18, gain: 0.9, events: figureNoteEvents(left, 0.75) }
  ];
  return { bpm: 92, beats: 8, tracks };
}

registerKnowledgeFigure("sp-layers", {
  initial: () => ({ layer: 0 }),
  controls: () => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    return [{ key: "layer", label: copy.layerAria, options: copy.layerOptions.map((label, value) => ({ value, label })) }];
  },
  stage: ({ layer }) => ({
    html: buildFigureTimelineSVG({ beats: 8, lanes: buildFigureArrangementLanes(buildSingPlayLayers(Number(layer))) }),
    label: getLocalizedSingAndPlayReferenceCopy().layerStage[layer]
  }),
  caption: ({ layer }) => getLocalizedSingAndPlayReferenceCopy().layerCaptions[layer],
  play: ({ layer }, id, mark) => playFigureArrangement(buildSingPlayLayers(Number(layer)), mark)
});

/** Melodie in C-Dur oder zwei Halbtöne tiefer in B-Dur: [MIDI, Stammton] */
function getSingPlayKeyTones(key) {
  const letters = [2, 3, 4, 4, 5, 6];
  return SING_PLAY_SYLLABLES.map(([, , note], i) => {
    const midi = noteToMidi(note) - (key === "down" ? 2 : 0);
    const letter = (letters[i] + (key === "down" ? 6 : 0)) % 7;
    return { midi, name: formatFigureToneName(midi, letter) };
  });
}

registerKnowledgeFigure("sp-key", {
  initial: () => ({ key: "original" }),
  controls: () => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    return [{ key: "key", label: copy.keyAria, options: [{ value: "original", label: copy.keyOriginal }, { value: "down", label: copy.keyDown }] }];
  },
  stage: ({ key }) => {
    const copy = getLocalizedSingAndPlayReferenceCopy();
    const tones = getSingPlayKeyTones(key);
    const y = midi => 14 + (71 - midi) * 12;
    const x = i => 32 + i * 53;
    const zoneTop = y(SING_PLAY_COMFORT.high) - 12;
    const isOut = tone => tone.midi > SING_PLAY_COMFORT.high;
    const out = tones.filter(isOut).map(tone => tone.name);
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 150" aria-hidden="true" focusable="false">` +
        `<rect class="kf-area is-sage" x="1" y="${zoneTop}" width="${KFIG_WIDTH - 2}" height="${y(SING_PLAY_COMFORT.low) + 12 - zoneTop}" rx="8" style="fill-opacity:0.5"/>` +
        `<text class="kf-label is-end" x="${KFIG_WIDTH - 8}" y="138">${escapeHtml(copy.keyZone)}</text>` +
        `<path class="kf-curve is-soft" d="M${tones.map((tone, i) => `${x(i)} ${y(tone.midi)}`).join("L")}"/>` +
        tones.map((tone, i) => `<g data-kf-step="${i}" data-kf-tone="${i}" data-x="${x(i)}" data-y="${y(tone.midi)}"><g>` +
          `<rect class="kf-mark is-${isOut(tone) ? "third" : "voice"}" x="${x(i) - 13}" y="${y(tone.midi) - 10}" width="26" height="20" rx="10"/>` +
          `<text class="kf-mark-text is-${isOut(tone) ? "third" : "voice"}" x="${x(i)}" y="${y(tone.midi) + 4}">${escapeHtml(tone.name)}</text></g></g>`).join("") + "</svg>",
      label: fillFigureText(copy.keyStage, { notes: tones.map(tone => tone.name).join(" "), out: out.join(", ") || copy.keyNone })
    };
  },
  caption: ({ key }) => getLocalizedSingAndPlayReferenceCopy()[key === "down" ? "keyCaptionDown" : "keyCaptionOriginal"],
  play: ({ key }, id, mark) => {
    const list = getSingPlayKeyTones(key).map(({ midi }, i) => [midiToNote(midi), i, i === 5 ? 1.8 : 0.95]);
    playFigureArrangement({ bpm: 108, beats: 7, tracks: [singPlayVoiceTrack(list)] }, step => mark(Math.min(step, 5)));
  }
});
