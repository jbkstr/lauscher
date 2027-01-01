// Lauscher – Grafiken im Wissen „Kadenzen & Harmonien“: Spannungsbild der Schlussarten, Stimmen aller Folgen und
// die Viererschleife mit anderem Start. Bausteine: js/knowledge-figures.js. Texte: knowledge/copy/cadences.js, knowledge/cadences.js.
"use strict";

// Grundton (Stammton) und Zusatz je Stufe in C-Dur, für die Akkordsymbole über den Spalten
const CADENCE_FIGURE_CHORDS = Object.freeze({
  I: ["C", ""], I7: ["C", "7"], Imaj7: ["C", "maj7"], ii: ["D", "m"], iii: ["E", "m"], III7: ["E", "7"],
  IV: ["F", ""], IV7: ["F", "7"], iv: ["F", "m"], V: ["G", ""], V7: ["G", "7"], Vsus4: ["G", "sus4"],
  vi: ["A", "m"], bVI: ["Ab", ""], bVII: ["Bb", ""], bII7: ["Db", "7"]
});

// Je Akkord Bass, dann drei Oberstimmen von unten nach oben. focus = Stimme, auf die der Text hinweist (0 = Bass).
const CADENCE_FIGURE_VOICES = Object.freeze({
  authentic: { focus: 3, steps: "C3 E4 G4 C5|F2 F4 A4 C5|G2 D4 G4 B4|C3 E4 G4 C5" },
  "plagal-amen": { focus: 1, steps: "C3 E4 G4 C5|F2 F4 A4 C5|C3 E4 G4 C5" },
  "half-cadence": { focus: 0, steps: "C3 E4 G4 C5|F3 F4 A4 C5|D3 F4 A4 D5|G3 G4 B4 D5" },
  pachelbel: { focus: 0, steps: "C4 E4 G4 C5|G3 D4 G4 B4|A3 C4 E4 A4|E3 B3 E4 G4|F3 A3 C4 F4|C3 G3 C4 E4|F3 A3 C4 F4|G3 B3 D4 G4" },
  pop4: { focus: 0, steps: "C3 E4 G4 C5|G2 D4 G4 B4|A2 C4 E4 A4|F2 C4 F4 A4" },
  doowop: { focus: null, steps: "C3 E4 G4 C5|A2 E4 A4 C5|F2 F4 A4 C5|G2 D4 G4 B4" },
  "sad-pop": { focus: 0, steps: "A2 E4 A4 C5|F2 F4 A4 C5|C3 E4 G4 C5|G2 D4 G4 B4" },
  "minor-plagal": { focus: 2, steps: "C3 E4 G4 C5|F2 F4 A4 C5|F2 F4 Ab4 C5|C3 E4 G4 C5" },
  "creep-chromatic": { focus: 2, steps: "C3 E4 G4 C5|E3 D4 G#4 B4|F3 C4 A4 C5|F3 C4 Ab4 C5" },
  "royal-road": { focus: 0, steps: "F3 F4 A4 C5|G3 D4 G4 B4|E3 E4 G4 B4|A3 E4 A4 C5" },
  "sus4-resolve": { focus: 3, steps: "C3 E4 G4 C5|F2 F4 A4 C5|G2 D4 G4 C5|G2 D4 G4 B4|C3 E4 G4 C5" },
  deceptive: { focus: 0, steps: "C3 E4 G4 C5|F2 F4 A4 C5|G2 D4 G4 B4|A2 C4 E4 C5" },
  "mario-cadence": { focus: 0, steps: "C3 E4 G4 C5|Ab2 Eb4 Ab4 C5|Bb2 D4 F4 Bb4|C3 E4 G4 C5" },
  "mixolydian-rock": { focus: 3, steps: "C3 E4 G4 C5|Bb2 D4 F4 Bb4|F2 C4 F4 A4|C3 C4 E4 G4" },
  andalusian: { focus: 0, steps: "A2 C4 E4 A4|G2 D4 G4 B4|F2 F4 A4 C5|E2 D4 G#4 B4" },
  jazz251: { focus: 0, steps: "D4 F4 A4 D5|G3 F4 B4 D5|C3 E4 G4 C5|C3 E4 G4 C5" },
  jazz1625: { focus: 0, steps: "C3 E4 G4 B4|A3 E4 A4 C5|D3 D4 F4 A4|G3 D4 F4 B4|C3 C4 E4 B4" },
  tritonesub: { focus: 0, steps: "D3 F4 A4 D5|Db3 F4 Ab4 Cb5|C3 E4 G4 C5|C3 E4 G4 C5" },
  blues12: { focus: null, steps: "C3 E4 G4 Bb4|F2 Eb4 A4 C5|C3 E4 G4 Bb4|G2 D4 F4 B4|F2 Eb4 A4 C5|C3 E4 G4 Bb4" }
});

const CADENCE_FIGURE_ENDINGS = Object.freeze({ authentic: "authentic", half: "half-cadence", deceptive: "deceptive", plagal: "plagal-amen" });

/** „G#4“ → Tonhöhe und Name in der Schreibweise der App */
function parseFigureTone(text) {
  const midi = noteToMidi(text);
  return { midi, name: formatFigureToneName(midi, "CDEFGAB".indexOf(text[0])) };
}

function getCadenceFigureChordName(degree) {
  const [root, suffix] = CADENCE_FIGURE_CHORDS[degree];
  return parseFigureTone(`${root}4`).name + suffix;
}

function getCadenceFigureEntry(id) {
  return getLocalizedCadenceEncyclopedia().find(entry => entry.id === id);
}

function getCadenceFigureColumns(id) {
  const { focus, steps } = CADENCE_FIGURE_VOICES[id];
  const { bars } = getCadenceFigureEntry(id);
  return steps.split("|").map((step, i) => ({
    label: getCadenceFigureChordName(bars[i]),
    sub: HARMONIC_DATA.degrees[bars[i]].roman,
    tones: step.split(" ").map((tone, voice) => ({ ...parseFigureTone(tone), focus: voice === focus }))
  }));
}

/** Dieselben Töne wie im Bild als Folge für playKnowledgeChordSequence */
function getCadenceFigureSound(id) {
  return CADENCE_FIGURE_VOICES[id].steps.split("|").map(step => {
    const [bass, ...upper] = step.split(" ").map(noteToMidi);
    return `${bass}:${upper.join(",")}`;
  });
}

function playCadenceFigure(id, mark) {
  const { stepMs } = getCadenceFigureEntry(id);
  const sound = getCadenceFigureSound(id);
  playKnowledgeChordSequence(sound.join("|"), stepMs || (sound.length >= 6 ? 880 : 1050), mark);
}

// ---------- 1. Schlussarten als Weg zwischen Ruhe und Spannung ----------

const CADENCE_FIGURE_LANES = Object.freeze({ V: 24, IV: 72, ii: 72, vi: 102, I: 128 });

function buildCadenceTensionSVG(ending) {
  const { bars } = getCadenceFigureEntry(CADENCE_FIGURE_ENDINGS[ending]);
  const lanes = [
    [CADENCE_FIGURE_LANES.V, tr("Dominante", "Dominant")],
    [CADENCE_FIGURE_LANES.IV, tr("Subdominante", "Subdominant")],
    [CADENCE_FIGURE_LANES.I, tr("Tonika", "Tonic")]
  ];
  const x = i => 118 + i * 47;
  const y = degree => CADENCE_FIGURE_LANES[degree];
  const last = bars.length - 1;
  // Gestrichelt steht, was das Ohr erwartet: nach V die Tonika
  const ghostX = { half: x(last + 1), deceptive: x(last) }[ending];
  const ghostFrom = ending === "half" ? last : last - 1;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 170" aria-hidden="true" focusable="false">` +
    lanes.map(([laneY, label]) => `<line class="kf-lane" x1="0" y1="${laneY}" x2="${KFIG_WIDTH}" y2="${laneY}"/>` +
      `<text class="kf-lane-text" x="0" y="${laneY - 7}">${escapeHtml(label)}</text>`).join("") +
    (ghostX ? `<path class="kf-ghost" d="M${x(ghostFrom)} ${y(bars[ghostFrom])}L${ghostX} ${y("I")}"/>` +
      `<rect class="kf-ghost is-open" x="${ghostX - 16}" y="${y("I") - 13}" width="32" height="26" rx="13"/><text class="kf-degree is-quiet" x="${ghostX}" y="${y("I") + 5}">I</text>` : "") +
    bars.slice(1).map((degree, i) => `<path class="kf-voice" d="M${x(i)} ${y(bars[i])}L${x(i + 1)} ${y(degree)}"/>`).join("") +
    bars.map((degree, i) => `<g data-kf-tone="${i}" data-kf-step="${i}" data-x="${x(i)}" data-y="${y(degree)}"><g>` +
      `<rect class="kf-mark is-voice" x="${x(i) - 16}" y="${y(degree) - 13}" width="32" height="26" rx="13"/>` +
      `<text class="kf-mark-text is-voice" x="${x(i)}" y="${y(degree) + 4}">${degree}</text></g></g>` +
      `<text class="kf-degree" x="${x(i)}" y="163">${escapeHtml(getCadenceFigureChordName(degree))}</text>`).join("") +
    "</svg>";
}

registerKnowledgeFigure("cadence-endings", {
  initial: () => ({ ending: "authentic" }),
  controls: () => [{
    key: "ending",
    label: getLocalizedCadencesReferenceCopy().sec1Aria,
    options: CADENCE_ENDING_KEYS.map(key => ({ value: key, label: getLocalizedCadenceEndingDef(key, "major").label }))
  }],
  stage: ({ ending }) => ({
    html: buildCadenceTensionSVG(ending),
    label: `${getLocalizedCadenceEndingDef(ending, "major").label}: ${getCadenceFigureEntry(CADENCE_FIGURE_ENDINGS[ending]).bars.join(" – ")}`
  }),
  caption: ({ ending }) => getLocalizedCadencesReferenceCopy().sec1Captions[ending],
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: ({ ending }, id, mark) => playCadenceFigure(CADENCE_FIGURE_ENDINGS[ending], mark)
});

// ---------- 2. Lexikon: jede Folge mit ihren Stimmen ----------

const CADENCE_FIGURE_GROUPS = Object.freeze(["classic", "pop", "epic", "jazz"]);

/** Legende zur kräftigen Linie, z. B. „Kräftige Linie: Bass C – G – A – F“ */
function describeCadenceFocus(id) {
  const { focus } = CADENCE_FIGURE_VOICES[id];
  if (focus === null) return "";
  const copy = getLocalizedCadencesReferenceCopy();
  const voice = focus === 0 ? copy.sec2Bass : focus === 3 ? copy.sec2Top : copy.sec2Inner;
  const names = getCadenceFigureColumns(id).map(col => col.tones[focus].name).join(" – ");
  return `<span class="k-figure-meta">${copy.sec2Line} ${voice} <bdi dir="ltr">${names}</bdi></span>`;
}

registerKnowledgeFigure("cadence-lexicon", {
  stageFirst: true,
  initial: () => ({ group: "classic", cadence: "authentic" }),
  select: (figState, changed) => {
    if (changed === "group") figState.cadence = getLocalizedCadenceEncyclopedia().find(entry => entry.category === figState.group).id;
  },
  controls: ({ group }) => [{
    key: "group",
    label: getLocalizedCadencesReferenceCopy().sec2GroupAria,
    options: [
      { value: "classic", label: tr("Basis & Klassisch", "Core & Classic") },
      { value: "pop", label: tr("Pop & Evergreen", "Pop & Classics") },
      { value: "epic", label: tr("Film & Epik", "Film & Cinematic") },
      { value: "jazz", label: tr("Jazz & Blues", "Jazz & Blues") }
    ]
  }, {
    key: "cadence",
    label: getLocalizedCadencesReferenceCopy().sec2Aria,
    variant: "formulas",
    options: getLocalizedCadenceEncyclopedia().filter(entry => entry.category === group)
      .map(entry => ({ value: entry.id, label: entry.formula, ltr: true }))
  }],
  stage: ({ cadence }) => {
    const columns = getCadenceFigureColumns(cadence);
    return {
      html: buildFigureVoiceLinesSVG({ columns, low: 40, high: 74, stepH: 6 }),
      label: `${getCadenceFigureEntry(cadence).name}: ${columns.map(col => `${col.label} (${col.tones.map(tone => tone.name).join(" ")})`).join(", ")}`
    };
  },
  caption: ({ cadence }) => describeCadenceFocus(cadence) + renderCadenceLexiconTextHTML(getCadenceFigureEntry(cadence)),
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: ({ cadence }, id, mark) => playCadenceFigure(cadence, mark)
});

// ---------- 3. Dieselben vier Akkorde, anderer Start ----------

const CADENCE_FIGURE_LOOP = Object.freeze(["I", "V", "vi", "IV"]);

function buildCadenceLoopSVG(first) {
  const at = [[165, 30], [262, 100], [165, 170], [68, 100]];
  const arcs = ["M190 32Q246 40 259 82", "M259 118Q246 160 190 168", "M140 168Q84 160 71 118", "M71 82Q84 40 140 32"];
  const tips = ["M252 74L260 84L264 72", "M200 160L190 168L202 173", "M78 126L71 116L66 128", "M130 40L140 32L128 27"];
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 200" aria-hidden="true" focusable="false">` +
    arcs.map((d, i) => `<path class="kf-line" d="${d}"/><path class="kf-line" d="${tips[i]}"/>`).join("") +
    CADENCE_FIGURE_LOOP.map((degree, i) => {
      const [x, y] = at[i];
      const step = (i - first + 4) % 4;
      return `<g data-kf-step="${step}" data-kf-tone="${i}" data-x="${x}" data-y="${y}"><g>` +
        `<rect class="kf-mark ${step === 0 ? "is-seventh" : "is-voice"}" x="${x - 23}" y="${y - 17}" width="46" height="34" rx="17"/>` +
        `<text class="kf-mark-text ${step === 0 ? "is-seventh" : "is-voice"}" x="${x}" y="${y + 5}">${escapeHtml(getCadenceFigureChordName(degree))}</text></g></g>` +
        `<text class="kf-line-text" x="${[165, 308, 165, 22][i]}" y="${[66, 105, 142, 105][i]}">${step + 1}. ${degree}</text>`;
    }).join("") + "</svg>";
}

registerKnowledgeFigure("cadence-loop", {
  initial: () => ({ start: 0 }),
  controls: () => {
    const copy = getLocalizedCadencesReferenceCopy();
    return [{
      key: "start",
      label: copy.sec3Aria,
      options: [
        { value: 0, label: copy.sec3Major, sub: "I – V – vi – IV" },
        { value: 2, label: copy.sec3Minor, sub: "vi – IV – I – V" }
      ]
    }];
  },
  stage: ({ start }) => ({
    html: buildCadenceLoopSVG(Number(start)),
    label: [0, 1, 2, 3].map(i => getCadenceFigureChordName(CADENCE_FIGURE_LOOP[(i + Number(start)) % 4])).join(" → ")
  }),
  caption: ({ start }) => getLocalizedCadencesReferenceCopy()[Number(start) === 0 ? "sec3MajorCaption" : "sec3MinorCaption"],
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: ({ start }, id, mark) => {
    const round = getCadenceFigureSound("pop4");
    const loop = [...round.slice(Number(start)), ...round.slice(0, Number(start))];
    playKnowledgeChordSequence([...loop, ...loop].join("|"), 780, step => mark(step < 0 ? -1 : step % 4));
  }
});
