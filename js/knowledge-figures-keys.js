// Lauscher – Grafiken im Wissen „Tonarten“ und „Quintenzirkel“: Tonleiter auf der Klaviatur, Vorzeichen im Notenbild,
// gemeinsame Töne zweier Tonarten und der Zirkel mit Schritten, Nachbarn und Wegen.
// Bausteine und Rahmen: js/knowledge-figures.js. Texte: knowledge/copy/keys.js und knowledge/copy/circle.js.
"use strict";

const KEY_FIGURE_MAJOR = Object.freeze([0, 2, 4, 5, 7, 9, 11, 12]);
const KEY_FIGURE_MINOR = Object.freeze([0, 2, 3, 5, 7, 8, 10, 12]);
const KEY_FIGURE_LETTERS = "CDEFGAB";

// ---------- Tonarten berechnen ----------

/**
 * Tonart nach ihrem Platz im Zirkel: pos = −6 (Ges-Dur, 6♭) … 0 (C-Dur) … 6 (Fis-Dur, 6♯).
 * Jede Quinte sind vier Stammtöne und sieben Halbtöne, daraus folgen Grundton und Schreibweise.
 */
function getFigureKey(position) {
  const pos = Number(position);
  const pc = normalizePitchClass(pos * 7);
  const letter = normalizeLetter(pos * 4);
  const rootMidi = 60 + (pc > 4 ? pc - 12 : pc);
  const minorMidi = rootMidi - 3 < 51 ? rootMidi + 9 : rootMidi - 3;
  const id = pos === 0 ? "none" : pos > 0 ? NOTATION_SHARP_KEY_ORDER[pos - 1] : NOTATION_FLAT_KEY_ORDER[-pos - 1];
  return {
    pos, id, letter, rootMidi, minorMidi,
    idx: normalizePitchClass(pos),
    tonic: formatFigureToneName(rootMidi, letter),
    major: notationKeyLabel(id, false),
    minor: notationKeyLabel(id, true),
    count: pos === 0 ? "0" : `${Math.abs(pos)}${pos > 0 ? "♯" : "♭"}`,
    accidentals: getNotationKeySignatureSteps("treble", id).map(item =>
      formatFigureToneName(60 + KEY_FIGURE_MAJOR[KEY_FIGURE_LETTERS.indexOf(item.letter)] + item.accidental, KEY_FIGURE_LETTERS.indexOf(item.letter)))
  };
}

/** Akkordsymbol auf einer Stufe der Dur-Tonart: degree 1 … 7 */
function getFigureKeyChord(key, degree) {
  const midi = key.rootMidi + KEY_FIGURE_MAJOR[degree - 1];
  const suffix = { 2: "m", 3: "m", 6: "m", 7: "°" }[degree] || "";
  return formatFigureToneName(midi, key.letter + degree - 1) + suffix;
}

/** Kadenz I–IV–V–I oder i–iv–V–i als Tonfolge für playKnowledgeChordSequence. */
function buildFigureCadence(rootMidi, minor = false) {
  const third = minor ? 3 : 4;
  return [[0, third], [5, third], [7, 4], [0, third]]
    .map(([off, t]) => `${rootMidi + off - 12}:${rootMidi + off},${rootMidi + off + t},${rootMidi + off + 7}`).join("|");
}

// ---------- Texte ----------

/**
 * Setzt Tonnamen und Zahlen in einen Text aus knowledge/copy ein. In Urdu und Arabisch bleiben sie von links nach rechts,
 * Koreanisch und Ungarisch bekommen danach die passenden Partikeln und Artikel.
 */
function fillKeyFigureText(text, values) {
  const rtl = ["ur", "ar"].includes(getAppLanguage());
  return resolveSentenceForms(text.replace(/\{(\w+)\}/g, (all, name) => {
    const value = values[name];
    if (value === undefined) return all;
    return rtl ? `\u2066${value}\u2069` : String(value);
  }));
}

/** Tonnamen für Texte, dazu beliebige weitere Werte: f = F, fis = Fis/F♯ … wie in der Einstellung geschrieben */
function getKeyFigureToneNames() {
  const name = (midi, letter) => formatFigureToneName(midi, letter);
  return {
    c: name(60, 0), cis: name(61, 0), d: name(62, 1), es: name(63, 2), e: name(64, 2), f: name(65, 3), fis: name(66, 3),
    g: name(67, 4), gis: name(68, 4), as: name(68, 5), a: name(69, 5), b: name(70, 6), h: name(71, 6), eis: name(65, 2)
  };
}

// ---------- Ton ----------

/** Einzelne Töne nacheinander, onStep hebt den klingenden hervor. */
function playKeyFigureNotes(midis, { stepMs = 330, onStep = null } = {}) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  const currentId = audioEngine.playbackId;
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  midis.forEach((midi, idx) => {
    const isLast = idx === midis.length - 1;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep([midiToNote(midi)], isLast ? 1.05 : stepMs / 1000 * 1.15, null, "interval", {
        atTime: baseAt + idx * stepMs / 1000,
        phrase: sequencePhrasing("scale", idx, midis.length),
        legato: "melody"
      });
    }, Math.max(0, idx * stepMs - 85));
  });
  followKnowledgeSteps(onStep, currentId, baseAt, midis.map((_, idx) => idx * stepMs), midis.length * stepMs + 600);
}

// ---------- Baustein: Tonleiter auf der Klaviatur ----------

function formatFigureStepSize(semitones) {
  return { 1: "½", 2: "1", 3: "1½" }[semitones];
}

/** tones: [{ midi, letter, degree, altered }]. Halbtöne sind dick, damit ihre Lage auffällt. */
function buildFigureScale({ tones: raw, low, high }) {
  const tones = raw.map(({ midi, letter, degree, altered }) => ({
    midi, degree, name: formatFigureToneName(midi, letter), role: altered ? "altered" : ["1", "8"].includes(degree) ? "root" : "color"
  }));
  const sizes = tones.slice(1).map((tone, i) => tone.midi - tones[i].midi);
  return {
    html: buildFigureKeyboardSVG({
      low, high, tones, rows: 1,
      steps: sizes.map((size, i) => ({ from: tones[i].midi, to: tones[i + 1].midi, label: formatFigureStepSize(size), strong: size !== 2 }))
    }),
    label: `${describeFigureKeyboard(tones)}. ${tf("Abstände: {steps}", "Steps: {steps}", { steps: sizes.map(formatFigureStepSize).join(" – ") })}`
  };
}

// ---------- Baustein: Notenzeile ----------

/**
 * Notenzeile im Violinschlüssel.
 *   keyId:  Generalvorzeichen (js/notation.js), marked: Index des hervorgehobenen Vorzeichens
 *   notes:  [{ x, step, name, whole, sharp, cls, index }] – step wie in js/notation.js (0 = unterste Linie)
 *   scopes: [{ x1, x2, step }] – Band hinter einer Tonhöhe: so weit gilt ein Vorzeichen
 *   link:   { from, to, label } – Pfeil in der Namenszeile
 */
function buildFigureStaffSVG({ keyId = "none", marked = -1, markedName = "", notes = [], scopes = [], barlines = [], link = null }) {
  const sigX = i => 60 + i * 13;
  const nameY = 146;
  const ink = (html, cls = "") => `<g class="kf-ink${cls}">${html}</g>`;
  const lines = [0, 2, 4, 6, 8].map(step => `<path class="kf-staff" d="M6 ${notationStepToY(step)}H324"/>`).join("");
  const bars = barlines.map(x => `<path class="kf-staff" d="M${x} 64V112"/>`).join("");
  const bands = scopes.map(({ x1, x2, step }) =>
    `<rect class="kf-scope" x="${x1}" y="${notationStepToY(step) - 8}" width="${x2 - x1}" height="16" rx="8"/>`).join("");
  const signature = getNotationKeySignatureSteps("treble", keyId).map((item, i) => {
    const y = notationStepToY(item.staffStep);
    return (i === marked ? `<circle class="kf-halo" cx="${sigX(i)}" cy="${y - (item.accidental < 0 ? 3 : 0)}" r="13"/>` +
      `<text class="kf-degree" x="${sigX(i)}" y="${nameY}">${escapeHtml(markedName)}</text>` : "") +
      ink(getNotationAccidentalGlyphSVG(item.accidental, sigX(i), y));
  }).join("");
  const heads = notes.map(({ x, step, name, whole, sharp, cls = "", index }) => {
    const y = notationStepToY(step);
    const up = step < 4;
    const ledger = step >= 10 ? `<path class="kf-staff" d="M${x - 13} ${notationStepToY(10)}h26"/>` : "";
    return ledger + (sharp ? ink(getNotationAccidentalGlyphSVG(1, x - 17, y)) : "") +
      `<g class="kf-note${cls}"${index === undefined ? "" : ` data-kf-step="${index}"`}>` +
      `<ellipse class="${whole ? "kf-note-whole" : "kf-note-head"}" cx="${x}" cy="${y}" rx="7" ry="5" transform="rotate(-18 ${x} ${y})"/>` +
      (whole ? "" : `<path class="kf-note-stem" d="M${up ? x + 6.3 : x - 6.3} ${up ? y - 2 : y + 2}v${up ? -32 : 32}"/>`) +
      `<text class="kf-degree" x="${x}" y="${nameY}">${escapeHtml(name)}</text></g>`;
  }).join("");
  const arrow = link ? `<path class="kf-line" d="M${link.from} ${nameY - 4}H${link.to}m-7 -5l7 5l-7 5"/>` +
    `<text class="kf-line-text" x="${(link.from + link.to) / 2}" y="${nameY - 10}">${escapeHtml(link.label)}</text>` : "";
  return `<svg class="kf-svg" viewBox="0 30 ${KFIG_WIDTH} 122" aria-hidden="true" focusable="false">${bands}${lines}${bars}` +
    `${ink(getNotationClefGlyphSVG("treble", 14))}${signature}${heads}${arrow}</svg>`;
}

// ---------- Baustein: gemeinsame Töne zweier Tonarten ----------

/** Töne beider Tonarten nach Tonhöhe, a beginnt auf C. Gemeinsame stehen untereinander und sind verbunden. */
function compareFigureKeys(a, b) {
  const pcs = tones => tones.map(tone => normalizePitchClass(tone.midi));
  const shared = pcs(a.tones).filter(pc => pcs(b.tones).includes(pc));
  return { shared, count: shared.length };
}

function getFigureKeyTones(rootMidi, letter, minor = false) {
  return (minor ? KEY_FIGURE_MINOR : KEY_FIGURE_MAJOR).slice(0, 7).map((off, i) => ({
    midi: rootMidi + off, name: formatFigureToneName(rootMidi + off, letter + i)
  }));
}

function buildFigureSharedTones(a, b) {
  const { shared, count } = compareFigureKeys(a, b);
  const colW = KFIG_WIDTH / 12;
  const x = pc => Number(((pc + 0.5) * colW).toFixed(1));
  const rowY = [40, 92];
  const row = (key, r) => `<text class="kf-row-title" x="2" y="${rowY[r] + (r ? 30 : -20)}">${escapeHtml(key.name)}</text>` +
    key.tones.map((tone, i) => {
      const pc = normalizePitchClass(tone.midi);
      const w = Math.max(25, tone.name.length * 7 + 6);
      const cls = shared.includes(pc) ? "is-root" : r ? "is-altered" : "is-color";
      return `<g data-kf-tone="${r}-${i}" data-x="${x(pc)}" data-y="${rowY[r]}"><g>` +
        `<rect class="kf-mark ${cls}" x="${x(pc) - w / 2}" y="${rowY[r] - 12}" width="${w}" height="24" rx="12"/>` +
        `<text class="kf-mark-text ${cls}" x="${x(pc)}" y="${rowY[r] + 4}">${escapeHtml(tone.name)}</text></g></g>`;
    }).join("");
  const links = shared.map(pc => `<path class="kf-voice is-held" d="M${x(pc)} ${rowY[0]}V${rowY[1]}"/>`).join("");
  const countText = tf("{n} von 7 Tönen gleich", "{n} of 7 notes shared", { n: count });
  return {
    html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 128" aria-hidden="true" focusable="false">${links}${row(a, 0)}${row(b, 1)}` +
      `<text class="kf-row-title is-end" x="${KFIG_WIDTH - 2}" y="122">${escapeHtml(countText)}</text></svg>`,
    label: `${a.name}: ${a.tones.map(tone => tone.name).join(", ")}. ${b.name}: ${b.tones.map(tone => tone.name).join(", ")}. ${countText}`
  };
}

// ---------- Baustein: Zirkel ----------

const KEY_FIGURE_CIRCLE = Object.freeze({ cx: 165, cy: 146, outer: 124, mid: 84, inner: 48 });

/** Namen auf einem Feld, auf 6 Uhr beide Schreibweisen. Moll klein geschrieben oder mit m, wie in der App eingestellt. */
function getFigureWedgeNames(idx, minor = false) {
  return (idx === 6 ? [6, -6] : [idx > 6 ? idx - 12 : idx]).map(pos => {
    const key = getFigureKey(pos);
    if (!minor) return key.tonic;
    const name = formatFigureToneName(key.minorMidi, key.letter + 5);
    return state.profile.notation === "intl" ? `${name}m` : name.toLowerCase();
  });
}

/**
 * Quintenzirkel mit zwölf Feldern.
 *   outer/inner(idx): { lines, tag, cls } für Außen- und Innenring, cls: is-root, is-near oder is-dim
 *   keys:       Platznummern an den Feldern, damit man sie auch antippen kann: { key, value(idx) }
 *   signatures: Vorzeichen außen anschreiben
 *   steps:      Felder in Hörreihenfolge, das klingende wird umrandet
 *   hops:       Pfeile zwischen diesen Feldern: nach links außen herum, nach rechts innen
 *   center:     bis zu zwei Zeilen in der Mitte
 */
function buildFigureCircleSVG({ outer, inner = null, keys = null, signatures = false, steps = [], hops = false, center = [] }) {
  const { cx, cy, outer: rOut, mid: rMid, inner: rIn } = KEY_FIGURE_CIRCLE;
  const at = (idx, r, shift = 0) => polarToCartesianCircle(cx, cy, r, idx * 30 - 90 + shift);
  const n = value => value.toFixed(1);
  const path = (idx, r1, r2) => buildCircleWedgeArcPath(cx, cy, r1, r2, idx * 30 - 105, idx * 30 - 75);

  const ring = (get, r1, r2, ringCls) => Array.from({ length: 12 }, (_, idx) => {
    const { lines, tag = "", cls = "" } = get(idx);
    const { x, y } = at(idx, (r1 + r2) / 2);
    const rows = tag ? [...lines, tag] : lines;
    return `<g class="kf-wedge ${ringCls}${cls ? ` ${cls}` : ""}"${keys ? ` data-kf-key="${keys.key}" data-kf-value="${keys.value(idx)}"` : ""}>` +
      `<path class="kf-wedge-area" d="${path(idx, r1, r2)}"/>` +
      rows.map((line, i) => `<text class="${tag && i === rows.length - 1 ? "kf-wedge-tag" : "kf-wedge-name"}" x="${n(x)}" ` +
        `y="${n(y + 4.5 + (i - (rows.length - 1) / 2) * 13)}">${escapeHtml(line)}</text>`).join("") + "</g>";
  }).join("");

  const labels = signatures ? Array.from({ length: 12 }, (_, idx) => {
    const { x, y } = at(idx, rOut + 13);
    return `<text class="kf-line-text" x="${n(x)}" y="${n(y + 4)}">${idx === 6 ? "6♯ / 6♭" : getFigureKey(idx > 6 ? idx - 12 : idx).count}</text>`;
  }).join("") : "";

  const glow = steps.map((idx, i) => `<path class="kf-wedge-glow" data-kf-step="${i}" d="${path(idx, rMid, rOut)}"/>`).join("");
  const arrows = hops ? steps.slice(1).map((to, i) => {
    const from = steps[i];
    const d = ((to - from + 18) % 12) - 6;
    const r = d < 0 ? rOut + 10 : rMid - 11;
    const side = Math.sign(d);
    const start = at(from, r, side * 5);
    const end = at(to, r, side * -5);
    // Pfeilspitze in Laufrichtung: Tangente am Ende des Bogens
    const angle = (to * 30 - 90 - side * 5 + side * 90) * Math.PI / 180;
    const wing = turn => `${n(end.x - 8 * Math.cos(angle + turn))} ${n(end.y - 8 * Math.sin(angle + turn))}`;
    return `<path class="kf-line is-strong" d="M${n(start.x)} ${n(start.y)}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${n(end.x)} ${n(end.y)}"/>` +
      `<path class="kf-line is-strong" d="M${wing(0.5)}L${n(end.x)} ${n(end.y)}L${wing(-0.5)}"/>`;
  }).join("") : "";

  const middle = center.map((line, i) =>
    `<text class="${i ? "kf-wedge-tag" : "kf-degree"}" x="${cx}" y="${cy + 5 + (i - (center.length - 1) / 2) * 17}">${escapeHtml(line)}</text>`).join("");
  const reach = rOut + (signatures ? 22 : hops ? 15 : 3);
  return `<svg class="kf-svg" viewBox="0 ${cy - reach} ${KFIG_WIDTH} ${reach * 2}" aria-hidden="true" focusable="false">${ring(outer, rMid, rOut, "is-outer")}` +
    `${inner ? ring(inner, rIn, rMid, "is-inner") : ""}${labels}${glow}${arrows}${middle}</svg>`;
}

// ---------- Tonarten 1: Warum es Vorzeichen braucht ----------

// pos = Platz im Zirkel, wrong = Töne, die auf den weißen Tasten noch nicht stimmen (Stufe)
const KEY_SCALE_STARTS = Object.freeze({
  C: { pos: 0, root: 60, letter: 0, wrong: [] },
  G: { pos: 1, root: 67, letter: 4, wrong: [7] },
  D: { pos: 2, root: 62, letter: 1, wrong: [3, 7] },
  F: { pos: -1, root: 65, letter: 3, wrong: [4] }
});

function getKeyScaleTones({ start, mode }) {
  const { pos, root, letter, wrong } = KEY_SCALE_STARTS[start];
  return KEY_FIGURE_MAJOR.map((off, i) => {
    const altered = wrong.includes(i + 1);
    return { midi: root + off - (altered && mode === "white" ? Math.sign(pos) : 0), letter: letter + i, degree: String(i + 1), altered };
  });
}

registerKnowledgeFigure("key-scale", {
  initial: () => ({ start: "G", mode: "white" }),
  controls: () => {
    const copy = getLocalizedKeysReferenceCopy();
    return [{
      key: "start", label: copy.scaleStart,
      options: Object.entries(KEY_SCALE_STARTS).map(([value, item]) => ({ value, label: getFigureKey(item.pos).tonic, name: getFigureKey(item.pos).major, ltr: true }))
    }, {
      key: "mode", label: copy.scaleMode,
      options: [{ value: "white", label: copy.scaleWhite }, { value: "signature", label: copy.scaleSignature }]
    }];
  },
  stage: figState => buildFigureScale({ tones: getKeyScaleTones(figState), low: 60, high: 79 }),
  caption: ({ start, mode }) => fillKeyFigureText(getLocalizedKeysReferenceCopy().scaleCaptions[start === "C" ? "C" : `${start}-${mode}`], getKeyFigureToneNames()),
  actions: () => [{ id: "play", label: getLocalizedKeysReferenceCopy().btnScale }],
  play: (figState, id, mark) => playKeyFigureNotes(getKeyScaleTones(figState).map(tone => tone.midi), { onStep: mark })
});

// ---------- Tonarten 2: Wie weit ein Vorzeichen gilt ----------

const KEY_SCOPE_STEPS = Object.freeze([1, 3, 1, 8, 1, 3, 1, 8]); // F4 A4 F4 F5, zweimal

function isKeyScopeRaised(scope, index) {
  return KEY_SCOPE_STEPS[index] !== 3 && (scope === "signature" || (index < 4 && KEY_SCOPE_STEPS[index] === 1));
}

registerKnowledgeFigure("key-scope", {
  initial: () => ({ scope: "signature" }),
  controls: () => {
    const copy = getLocalizedKeysReferenceCopy();
    return [{ key: "scope", label: copy.scopeAria, options: [{ value: "signature", label: copy.scopeSignature }, { value: "bar", label: copy.scopeBar }] }];
  },
  stage: ({ scope }) => {
    const names = getKeyFigureToneNames();
    const x = i => 104 + i * 27 + (i > 3 ? 14 : 0);
    const notes = KEY_SCOPE_STEPS.map((step, index) => {
      const raised = isKeyScopeRaised(scope, index);
      return { x: x(index), step, index, sharp: scope === "bar" && index === 0, cls: raised ? " is-altered" : "", name: step === 3 ? names.a : raised ? names.fis : names.f };
    });
    return {
      html: buildFigureStaffSVG({
        keyId: scope === "signature" ? "G" : "none", notes, barlines: [203, 324],
        scopes: scope === "signature" ? [{ x1: 46, x2: 322, step: 8 }, { x1: 90, x2: 322, step: 1 }] : [{ x1: 76, x2: 200, step: 1 }]
      }),
      label: tf("Zwei gleiche Takte. Es klingen: {notes}", "Two identical bars. You hear: {notes}", {
        notes: `${notes.slice(0, 4).map(note => note.name).join(", ")} | ${notes.slice(4).map(note => note.name).join(", ")}`
      })
    };
  },
  caption: ({ scope }) => fillKeyFigureText(getLocalizedKeysReferenceCopy().scopeCaptions[scope], getKeyFigureToneNames()),
  play: ({ scope }, id, mark) => playKeyFigureNotes(
    KEY_SCOPE_STEPS.map((step, i) => ({ 1: 65, 3: 69, 8: 77 }[step] + (isKeyScopeRaised(scope, i) ? 1 : 0))), { stepMs: 380, onStep: mark })
});

// ---------- Tonarten 3: Atlas ----------

const KEY_ATLAS_TONIC_STEPS = Object.freeze({ 0: 5, 1: 9, 2: 6, 3: 10, 4: 7, 5: 4, 6: 8, "-1": 8, "-2": 4, "-3": 7, "-4": 3, "-5": 6, "-6": 2 });

/** Vorzeichen, das den Dur-Grundton verrät: das letzte ♯ oder das vorletzte ♭. Bei einem einzelnen ♭ gibt es keins. */
function getKeyAtlasHint(pos) {
  if (pos > 0) return pos - 1;
  return pos < -1 ? -pos - 2 : -1;
}

registerKnowledgeFigure("key-atlas", {
  stageFirst: true,
  initial: () => ({ pos: 2 }),
  controls: () => {
    const copy = getLocalizedKeysReferenceCopy();
    return [[copy.atlasSharps, [0, 1, 2, 3, 4, 5, 6]], [copy.atlasFlats, [-1, -2, -3, -4, -5, -6]]].map(([label, list]) => ({
      key: "pos", label, showLabel: true, variant: "keys",
      options: list.map(pos => {
        const key = getFigureKey(pos);
        return { value: pos, label: key.tonic, sub: key.count, name: nameWithVisibleText(`${key.tonic} ${key.count}`, key.major), ltr: true };
      })
    }));
  },
  stage: figState => {
    const pos = Number(figState.pos);
    const key = getFigureKey(pos);
    const hint = getKeyAtlasHint(pos);
    return {
      html: buildFigureStaffSVG({
        keyId: key.id, marked: hint, markedName: key.accidentals[hint],
        notes: [{ x: 230, step: KEY_ATLAS_TONIC_STEPS[pos], name: key.tonic, whole: true, cls: " is-root" }],
        link: hint < 0 ? null : { from: 60 + hint * 13 + 20, to: 208, label: pos > 0 ? "+ ½" : "=" }
      }),
      label: tf("{key} im Violinschlüssel, Vorzeichen: {list}", "{key} in treble clef, signature: {list}", {
        key: key.major, list: key.accidentals.join(", ") || "0"
      })
    };
  },
  caption: figState => {
    const copy = getLocalizedKeysReferenceCopy();
    const pos = Number(figState.pos);
    const key = getFigureKey(pos);
    const tip = pickLocalizedKnowledgeData("keysCircleData").find(entry => entry.pos === (pos === -6 ? 6 : pos)).instrumentTip;
    const signature = pos === 0 ? copy.atlasNoSignature : `<span dir="ltr">${key.count}: ${key.accidentals.join(", ")}</span>`;
    const twin = { 5: copy.atlasTwinB, 6: copy.atlasTwinF, "-5": copy.atlasTwinC, "-6": copy.atlasTwinG }[pos];
    const chords = ["I", "ii", "iii", "IV", "V", "vi", "vii°"].map((roman, i) => `${roman} <strong>${getFigureKeyChord(key, i + 1)}</strong>`);
    return `<span class="k-figure-heading">${key.major} / ${key.minor}</span><span class="k-figure-meta">${signature}</span>` +
      `<p>${copy.atlasChords} <span dir="ltr">${chords.join(" · ")}</span></p>` +
      `<p>${tip}</p>${pos === -1 ? `<p>${copy.atlasOneFlat}</p>` : ""}${twin ? `<p>${twin}</p>` : ""}`;
  },
  actions: figState => {
    const key = getFigureKey(figState.pos);
    return [{ id: "major", label: `▶ ${key.major}` }, { id: "minor", label: `▶ ${key.minor}` }];
  },
  play: (figState, id) => {
    const key = getFigureKey(figState.pos);
    playKnowledgeChordSequence(buildFigureCadence(id === "minor" ? key.minorMidi : key.rootMidi, id === "minor"), 720);
  }
});

// ---------- Tonarten 4: Drei Moll-Formen ----------

const KEY_MINOR_FORMS = Object.freeze({ natural: [], harmonic: [7], melodic: [6, 7] });

/** down: klassisch fällt melodisches Moll mit den natürlichen Stufen 7 und 6 zurück */
function getKeyMinorTones(form, down = false) {
  const raised = down ? [] : KEY_MINOR_FORMS[form];
  const flat = { 3: true, 6: true, 7: true };
  return KEY_FIGURE_MINOR.map((off, i) => {
    const altered = raised.includes(i + 1);
    return { midi: 57 + off + (altered ? 1 : 0), letter: 5 + i, degree: `${flat[i + 1] && !altered ? "♭" : ""}${i + 1}`, altered };
  });
}

registerKnowledgeFigure("key-minor-forms", {
  initial: () => ({ form: "natural" }),
  controls: () => {
    const copy = getLocalizedKeysReferenceCopy();
    return [{
      key: "form", label: copy.minorAria,
      options: [{ value: "natural", label: copy.minorNatural }, { value: "harmonic", label: copy.minorHarmonic }, { value: "melodic", label: copy.minorMelodic }]
    }];
  },
  stage: ({ form, down }) => buildFigureScale({ tones: getKeyMinorTones(form, down), low: 57, high: 69 }),
  caption: ({ form }) => fillKeyFigureText(getLocalizedKeysReferenceCopy().minorCaptions[form], getKeyFigureToneNames()),
  actions: ({ form }) => {
    const copy = getLocalizedKeysReferenceCopy();
    return [{ id: "scale", label: form === "melodic" ? copy.btnUpDown : copy.btnScale }, { id: "dominant", label: copy.btnDominant[form === "natural" ? "minor" : "major"] }];
  },
  play: ({ form }, id, mark, show) => {
    if (id === "dominant") return playKnowledgeChordSequence(`52:${form === "natural" ? "55,59" : "56,59,62"},64|45:57,60,64`, 1000);
    const up = getKeyMinorTones(form).map(tone => tone.midi);
    if (form !== "melodic" || !id) return playKeyFigureNotes(up, { onStep: mark });
    const down = getKeyMinorTones(form, true).map(tone => tone.midi).reverse().slice(1);
    let isDown = false;
    playKeyFigureNotes([...up, ...down], {
      onStep: step => {
        if ((step > 7) !== isDown) {
          isDown = step > 7;
          show({ down: isDown });
        }
        mark(step > 7 ? 14 - step : step);
        if (step < 0) show(null);
      }
    });
  }
});

// ---------- Tonarten 5: Verwandte Tonarten ----------

// Zweite Tonart neben C-Dur: Grundton, Stammton, Dur oder Moll und der Weg dorthin als Akkordfolge
const KEY_RELATIONS = Object.freeze({
  relative: { root: 57, letter: 5, minor: true, pos: 0, sound: "48:60,64,67|43:59,62,67|45:60,64,69|52:59,62,64,68|45:57,60,64" },
  fifth: { root: 55, letter: 4, pos: 1, sound: "48:60,64,67|45:60,64,69|50:60,62,66,69|43:59,62,67" },
  variant: { root: 60, letter: 0, minor: true, pos: -3, sound: "48:60,64,67|43:55,59,62|48:60,63,67|43:55,59,62|48:60,63,67" },
  mediant: { root: 56, letter: 5, pos: -4, sound: "48:60,64,67|44:56,60,63|48:60,64,67" },
  shift: { root: 61, letter: 1, pos: -5, sound: "41:60,65,69|43:59,62,67|48:60,64,67|49:61,65,68" }
});

function getKeyRelationPair(relation) {
  const { root, letter, minor = false, pos } = KEY_RELATIONS[relation];
  const key = getFigureKey(pos);
  return [
    { name: getFigureKey(0).major, tones: getFigureKeyTones(60, 0) },
    { name: minor ? key.minor : key.major, tones: getFigureKeyTones(root, letter, minor) }
  ];
}

registerKnowledgeFigure("key-relations", {
  initial: () => ({ relation: "relative" }),
  controls: () => {
    const copy = getLocalizedKeysReferenceCopy();
    return [{
      key: "relation", label: copy.relationAria, variant: "thirds",
      options: Object.keys(KEY_RELATIONS).map(value => ({ value, label: copy.relationNames[value], sub: getKeyRelationPair(value)[1].name }))
    }];
  },
  stage: ({ relation }) => buildFigureSharedTones(...getKeyRelationPair(relation)),
  caption: ({ relation }) => fillKeyFigureText(getLocalizedKeysReferenceCopy().relationCaptions[relation], {
    ...getKeyFigureToneNames(), gMajor: getFigureKey(1).major, eMinor: getFigureKey(1).minor, fMajor: getFigureKey(-1).major,
    asMajor: getFigureKey(-4).major, eMajor: getFigureKey(4).major
  }),
  actions: () => [{ id: "play", label: getLocalizedKeysReferenceCopy().btnChange }],
  play: ({ relation }) => playKnowledgeChordSequence(KEY_RELATIONS[relation].sound, 900)
});

// ---------- Tonarten 6: Transponierende Instrumente ----------

// shift = Halbtöne vom notierten zum klingenden Ton, pos = klingende Tonart, für die C-Dur notiert ist
const KEY_TRANSPOSING = Object.freeze({
  trumpet: { shift: -2, pos: -2 },
  tenor: { shift: -14, pos: -2 },
  alto: { shift: -9, pos: -3 },
  baritone: { shift: -21, pos: -3 },
  horn: { shift: -7, pos: -1 }
});

registerKnowledgeFigure("key-transposing", {
  initial: () => ({ instrument: "trumpet" }),
  controls: () => {
    const copy = getLocalizedKeysReferenceCopy();
    return [{
      key: "instrument", label: copy.transposingAria,
      options: Object.entries(KEY_TRANSPOSING).map(([value, { pos }]) => ({
        value, label: copy.transposingNames[value], sub: fillKeyFigureText(copy.transposingIn, { tone: getFigureKey(pos).tonic })
      }))
    }];
  },
  stage: ({ instrument }) => {
    const { shift, pos } = KEY_TRANSPOSING[instrument];
    const copy = getLocalizedKeysReferenceCopy();
    const tones = [
      { midi: 72, name: formatFigureToneName(72, 0), role: "color" },
      { midi: 72 + shift, name: getFigureKey(pos).tonic, role: "root" }
    ];
    return {
      html: buildFigureKeyboardSVG({ low: 48, high: 74, tones, moves: [{ from: 72, to: 72 + shift }] }) +
        `<div class="k-figure-legend"><span><i class="is-color"></i>${copy.transposingWritten}</span><span><i class="is-root"></i>${copy.transposingSounding}</span></div>`,
      label: `${copy.transposingWritten}: ${tones[0].name}. ${copy.transposingSounding}: ${tones[1].name}. ${formatFigureSemitones(shift)}`
    };
  },
  caption: ({ instrument }) => {
    const copy = getLocalizedKeysReferenceCopy();
    const key = getFigureKey(KEY_TRANSPOSING[instrument].pos);
    return fillKeyFigureText(`${copy.transposingCaptions[instrument]} ${copy.transposingReads}`, {
      c: getKeyFigureToneNames().c, tone: key.tonic, key: key.major, count: key.count, cMajor: getFigureKey(0).major
    });
  },
  play: ({ instrument }, id, mark) => playKeyFigureNotes([72, 72 + KEY_TRANSPOSING[instrument].shift], { stepMs: 800, onStep: mark })
});

// ---------- Quintenzirkel 1: Schritt für Schritt ----------

registerKnowledgeFigure("circle-steps", {
  stageFirst: true,
  initial: () => ({ pos: 2 }),
  controls: () => {
    const copy = getLocalizedCircleReferenceCopy();
    const options = list => list.map(pos => {
      const key = getFigureKey(pos);
      return { value: pos, label: key.tonic, sub: key.count, name: nameWithVisibleText(`${key.tonic} ${key.count}`, key.major), ltr: true };
    });
    return [
      { key: "pos", label: copy.stepsRight, showLabel: true, variant: "keys", options: options([0, 1, 2, 3, 4, 5, 6]) },
      { key: "pos", label: copy.stepsLeft, showLabel: true, variant: "keys", options: options([0, -1, -2, -3, -4, -5, -6]) }
    ];
  },
  stage: figState => {
    const pos = Number(figState.pos);
    const key = getFigureKey(pos);
    const onWay = idx => {
      const at = idx > 6 ? idx - 12 : idx;
      return pos >= 0 ? idx <= pos : at <= 0 && at >= pos || (pos === -6 && idx === 6);
    };
    const cls = idx => idx === key.idx ? "is-root" : onWay(idx) ? "is-near" : "";
    return {
      html: buildFigureCircleSVG({
        outer: idx => ({ lines: getFigureWedgeNames(idx), cls: cls(idx) }),
        inner: idx => ({ lines: getFigureWedgeNames(idx, true), cls: cls(idx) }),
        keys: { key: "pos", value: idx => idx > 6 ? idx - 12 : idx },
        signatures: true,
        center: [key.count]
      }),
      label: tf("Quintenzirkel, markiert: {major} und {minor}, {count}", "Circle of fifths, marked: {major} and {minor}, {count}", key)
    };
  },
  caption: figState => {
    const copy = getLocalizedCircleReferenceCopy();
    const pos = Number(figState.pos);
    const key = getFigureKey(pos);
    const list = key.accidentals;
    const text = pos === 0 ? copy.stepsHome : pos > 0 ? copy.stepsSharp : pos === -1 ? copy.stepsOneFlat : copy.stepsFlat;
    return fillKeyFigureText(text + (Math.abs(pos) === 6 ? ` ${copy.stepsMeet}` : ""), {
      major: key.major, minor: key.minor, signature: `${key.count}: ${list.join(", ")}`,
      added: list[list.length - 1], tonic: key.tonic, hint: list[list.length - 2],
      sharpKey: getFigureKey(6).major, flatKey: getFigureKey(-6).major
    });
  },
  actions: () => [{ id: "round", label: getLocalizedCircleReferenceCopy().btnRound }],
  play: (figState, id, mark, show) => {
    const triad = pos => {
      const root = getFigureKey(pos).rootMidi;
      return `${root - 12}:${root},${root + 4},${root + 7}`;
    };
    if (!id) {
      const pos = Number(figState.pos);
      return playKnowledgeChordSequence([...(pos ? [triad(0)] : []), triad(pos)].join("|"), 850);
    }
    // Einmal herum: sechs Schritte nach rechts, auf 6 Uhr die Schreibweise wechseln und weiter bis C
    const way = [0, 1, 2, 3, 4, 5, 6, -5, -4, -3, -2, -1, 0];
    playKnowledgeChordSequence(way.map(triad).join("|"), 620, step => show(step < 0 ? null : { pos: way[step] }));
  }
});

// ---------- Quintenzirkel 2: Nachbarn sind die Akkorde der Tonart ----------

// Akkord → Feld relativ zur Tonika und Ring
const CIRCLE_BLOCK_CHORDS = Object.freeze({ 4: [-1, "outer", "IV"], 1: [0, "outer", "I"], 5: [1, "outer", "V"], 2: [-1, "inner", "ii"], 6: [0, "inner", "vi"], 3: [1, "inner", "iii"] });
const CIRCLE_BLOCK_SONG = Object.freeze([1, 5, 6, 4]);

registerKnowledgeFigure("circle-block", {
  initial: () => ({ pos: 0 }),
  controls: () => [{
    key: "pos", label: getLocalizedCircleReferenceCopy().blockAria,
    options: [-2, -1, 0, 1, 2, 3].map(pos => ({ value: pos, label: getFigureKey(pos).tonic, name: getFigureKey(pos).major, ltr: true }))
  }],
  stage: figState => {
    const key = getFigureKey(figState.pos);
    const cell = (idx, ring) => {
      const degree = Object.keys(CIRCLE_BLOCK_CHORDS).find(d => CIRCLE_BLOCK_CHORDS[d][1] === ring && normalizePitchClass(key.idx + CIRCLE_BLOCK_CHORDS[d][0]) === idx);
      if (!degree) return { lines: getFigureWedgeNames(idx, ring === "inner"), cls: "is-dim" };
      return { lines: [getFigureKeyChord(key, Number(degree))], tag: CIRCLE_BLOCK_CHORDS[degree][2], cls: degree === "1" ? "is-root" : "is-near" };
    };
    return {
      html: buildFigureCircleSVG({ outer: idx => cell(idx, "outer"), inner: idx => cell(idx, "inner"), center: [key.tonic] }),
      label: tf("Block um {key}: {chords}", "Block around {key}: {chords}", {
        key: key.major, chords: [4, 1, 5, 2, 6, 3].map(d => `${CIRCLE_BLOCK_CHORDS[d][2]} ${getFigureKeyChord(key, d)}`).join(", ")
      })
    };
  },
  caption: figState => {
    const key = getFigureKey(figState.pos);
    return fillKeyFigureText(getLocalizedCircleReferenceCopy().blockCaption, {
      key: key.major, song: CIRCLE_BLOCK_SONG.map(degree => getFigureKeyChord(key, degree)).join("–")
    });
  },
  actions: () => [{ id: "song", label: "▶ I–V–vi–IV" }],
  play: figState => {
    const base = getFigureKey(figState.pos).rootMidi;
    const rootMidi = base < 55 ? base + 12 : base;
    playKnowledgeChordSequence(CIRCLE_BLOCK_SONG.map(degree => {
      const root = rootMidi + KEY_FIGURE_MAJOR[degree - 1];
      // Oberstimmen nah beisammen, der Grundton liegt im Bass
      const upper = [0, degree === 6 ? 3 : 4, 7].map(off => root + off).map(midi => midi > rootMidi + 9 ? midi - 12 : midi).sort((a, b) => a - b);
      return `${(root > 60 ? root - 24 : root - 12)}:${upper.join(",")}`;
    }).join("|"), 900);
  }
});

// ---------- Quintenzirkel 3: Akkordfolgen als Wege ----------

const CIRCLE_PATHS = Object.freeze({
  fall: { romans: ["vi", "ii", "V7", "I"], steps: [3, 2, 1, 0], sound: "45:60,64,69|50:57,62,65|43:59,62,65,67|48:60,64,67" },
  chain: { romans: ["iii", "vi", "ii", "V", "I"], steps: [4, 3, 2, 1, 0], sound: "52:59,64,67|45:60,64,69|50:57,62,65|43:59,62,67|48:60,64,67" },
  secondary: { romans: ["I", "V/V", "V", "I"], steps: [0, 2, 1, 0], sound: "48:60,64,67|50:60,62,66,69|43:59,62,67|48:60,64,67" },
  colors: { romans: ["I", "IV", "I", "V", "I"], steps: [0, 11, 0, 1, 0], sound: "48:60,64,67|41:60,65,69|48:60,64,67|43:59,62,67|48:60,64,67" }
});

/** Akkordsymbole einer Folge. Alle stehen in C-Dur, nur V/V holt einen Ton von nebenan. */
function getCirclePathChords(path) {
  const key = getFigureKey(0);
  return CIRCLE_PATHS[path].romans.map(roman => roman === "V/V"
    ? `${getKeyFigureToneNames().d}7`
    : getFigureKeyChord(key, { I: 1, ii: 2, iii: 3, IV: 4, V: 5, V7: 5, vi: 6 }[roman]) + (roman === "V7" ? "7" : ""));
}

registerKnowledgeFigure("circle-paths", {
  initial: () => ({ path: "fall" }),
  controls: () => {
    const copy = getLocalizedCircleReferenceCopy();
    return [{
      key: "path", label: copy.pathAria, variant: "halves",
      options: Object.entries(CIRCLE_PATHS).map(([value, { romans }]) => ({ value, label: copy.pathNames[value], sub: romans.join("–") }))
    }];
  },
  stage: ({ path }) => {
    const { romans, steps } = CIRCLE_PATHS[path];
    const chords = getCirclePathChords(path);
    return {
      html: buildFigureCircleSVG({
        outer: idx => {
          const i = steps.indexOf(idx);
          return i < 0 ? { lines: getFigureWedgeNames(idx), cls: "is-dim" } : { lines: [chords[i]], tag: romans[i], cls: idx === 0 ? "is-root" : "is-near" };
        },
        steps, hops: true, center: [getFigureKey(0).major]
      }),
      label: tf("Weg im Quintenzirkel: {chords}", "Path on the circle of fifths: {chords}", { chords: chords.map((chord, i) => `${chord} (${romans[i]})`).join(", ") })
    };
  },
  caption: ({ path }) => fillKeyFigureText(getLocalizedCircleReferenceCopy().pathCaptions[path], getKeyFigureToneNames()),
  actions: () => [{ id: "play", label: getLocalizedCircleReferenceCopy().btnPath }],
  play: ({ path }, id, mark) => playKnowledgeChordSequence(CIRCLE_PATHS[path].sound, 900, mark)
});

// ---------- Quintenzirkel 4: Nähe und Abstand ----------

function getCircleDistancePair(distance) {
  const key = getFigureKey(distance);
  return [
    { name: getFigureKey(0).major, tones: getFigureKeyTones(60, 0) },
    { name: key.major, tones: getFigureKeyTones(key.rootMidi, key.letter) }
  ];
}

registerKnowledgeFigure("circle-distance", {
  initial: () => ({ distance: 1 }),
  controls: () => [{
    key: "distance", label: getLocalizedCircleReferenceCopy().distanceAria,
    options: [1, 2, 3, 4, 5, 6].map(pos => ({ value: pos, label: String(pos), sub: getFigureKey(pos).tonic, name: nameWithVisibleText(`${pos} ${getFigureKey(pos).tonic}`, getFigureKey(pos).major) }))
  }],
  stage: ({ distance }) => buildFigureSharedTones(...getCircleDistancePair(distance)),
  caption: ({ distance }) => {
    const copy = getLocalizedCircleReferenceCopy();
    const n = Number(distance);
    return fillKeyFigureText(n === 1 ? copy.distanceNear : n === 6 ? copy.distanceFar : copy.distanceMiddle, { key: getFigureKey(n).major, n });
  },
  actions: () => [{ id: "play", label: getLocalizedCircleReferenceCopy().btnChange }],
  play: ({ distance }) => {
    // C-Dur, dann Dominantseptakkord und Tonika der neuen Tonart
    const { rootMidi: root } = getFigureKey(distance);
    const fifth = root - 5;
    playKnowledgeChordSequence(`48:60,64,67|${fifth - 12}:${[fifth, fifth + 4, fifth + 7, fifth + 10].map(m => m < 55 ? m + 12 : m).sort((a, b) => a - b).join(",")}|${root - 12}:${root},${root + 4},${root + 7}`, 950);
  }
});
