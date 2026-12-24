// =====================================================
// TABULATUR (Griffschrift für Gitarre): Zeichner & Vorlesetext
// Genutzt vom Griffbrett (js/fretboard.js, Schalter „Als Tab“).
// Saiten wie dort: Index 0 = tiefste Saite. Gezeichnet wird die höchste oben.
// =====================================================
"use strict";

// Anteile der Zifferngröße: Breite ein- und zweistelliger Bundzahlen, halbe Höhe, halbe Größe des Fehlerrahmens
const TAB_DIGIT_WIDTH = Object.freeze([0.66, 1.18]);
const TAB_DIGIT_HALF_HEIGHT = 0.36;
const TAB_RING_HALF_WIDTH = 0.72;
const TAB_RING_HALF_HEIGHT = 0.78;

/**
 * Tab-Bild als SVG. Die Linien sind an den Ziffern unterbrochen, nicht übermalt. So stimmt das Bild auf jeder Fläche,
 * in allen Themes und im Hochkontrast. Farben und Zustände stehen in css/tablature.css.
 *
 * beats: [{ notes: [{ s: Saite, f: Bund }], state?: "main" | "dim" | "ok" | "err", space?: Abstand zum nächsten (1) }]
 *   main = gefragt (größer), dim = noch nicht dran, ok = richtig, err = falsch (zusätzlich umrahmt)
 * options: strings, width, gap (Linienabstand), digit (Schriftgröße), names (Saitennamen, Index wie s), nameWidth,
 *   clef („TAB“), bar (Schlussstrich), lead/tail (Luft vor der ersten/nach der letzten Zahl),
 *   slots (Plätze je Zeile, damit mehrere Zeilen gleich weit laufen), firstBeat (Zählung über Zeilen hinweg),
 *   label (Vorlesetext; ohne ihn ist das Bild für Bildschirmleser ausgeblendet)
 */
function buildTabSVG(beats, options = {}) {
  const strings = options.strings || 6;
  const width = options.width || 296;
  const gap = options.gap || 12.5;
  const digit = options.digit || 13;
  const names = options.names || null;
  const nameWidth = options.nameWidth || 22;
  const clef = options.clef !== false;
  const bar = options.bar !== false;
  const lead = options.lead ?? digit * 1.3;
  const tail = options.tail ?? digit * 1.5;
  const slots = options.slots || 0;
  const firstBeat = options.firstBeat || 0;
  const label = options.label || "";
  const n = v => String(Math.round(v * 10) / 10);
  const topPad = digit * TAB_DIGIT_HALF_HEIGHT + 2;
  const lineY = s => topPad + (strings - 1 - s) * gap;
  const bottom = lineY(0);
  const height = bottom + topPad;
  const x0 = names ? nameWidth : 6;
  const x1 = width - 6;
  const clefWidth = clef ? Math.max(16, digit * 1.35) : 0;
  const first = x0 + clefWidth + lead;
  const last = x1 - (bar ? tail : tail / 2);

  // Waagerechte Plätze: gleichmäßig, „space“ rückt den nächsten Schlag weiter ab
  const steps = beats.slice(0, -1).map(beat => beat.space || 1);
  const total = Math.max(slots - 1, steps.reduce((sum, v) => sum + v, 0));
  let walked = 0;
  const xs = beats.map((beat, i) => {
    const x = total > 0 ? first + (last - first) * walked / total : (first + last) / 2;
    walked += steps[i] || 0;
    return x;
  });

  const cuts = Array.from({ length: strings }, () => []);
  if (clef) cuts.forEach(list => list.push([x0 - 1, x0 + clefWidth * 0.62 + digit * 0.62]));

  const beatsHtml = beats.map((beat, i) => {
    const size = beat.state === "main" ? digit * 1.16 : digit;
    const notes = beat.notes || [];
    let marks = "";
    let digits = "";
    let halfColumn = 0;
    notes.forEach(({ s, f }) => {
      const half = TAB_DIGIT_WIDTH[String(f).length > 1 ? 1 : 0] * size / 2;
      let cut = half + 2;
      if (beat.state === "err") {
        const ringX = Math.max(digit * TAB_RING_HALF_WIDTH, half + 2.5);
        const ringY = digit * TAB_RING_HALF_HEIGHT;
        marks += `<rect class="tab-ring" x="${n(xs[i] - ringX)}" y="${n(lineY(s) - ringY)}" width="${n(ringX * 2)}" height="${n(ringY * 2)}" rx="5"/>`;
        cut = ringX + 1;
      }
      halfColumn = Math.max(halfColumn, half);
      cuts[s].push([xs[i] - cut, xs[i] + cut]);
      digits += `<text class="tab-digit" x="${n(xs[i])}" y="${n(lineY(s) + size * 0.355)}" font-size="${n(size)}">${escapeHtml(f)}</text>`;
    });
    if (!notes.length) return "";
    // Laufmarkierung beim Abspielen: umschließt alle Zahlen des Schlags, sichtbar nur mit .is-playing
    const ys = notes.map(({ s }) => lineY(s));
    const markX = halfColumn + 3;
    const markY = size * TAB_DIGIT_HALF_HEIGHT + 2;
    const mark = `<rect class="tab-beat-mark" x="${n(xs[i] - markX)}" y="${n(Math.min(...ys) - markY)}" width="${n(markX * 2)}" height="${n(Math.max(...ys) - Math.min(...ys) + markY * 2)}" rx="5"/>`;
    return `<g class="tab-beat${beat.state ? ` is-${beat.state}` : ""}" data-tab-beat="${firstBeat + i}">${mark}${marks}${digits}</g>`;
  }).join("");

  let lines = "";
  for (let s = 0; s < strings; s++) {
    const y = n(lineY(s));
    let from = x0;
    cuts[s].sort((a, b) => a[0] - b[0]).concat([[x1, x1]]).forEach(([a, b]) => {
      if (a > from) lines += `<line x1="${n(from)}" y1="${y}" x2="${n(a)}" y2="${y}"/>`;
      from = Math.max(from, b);
    });
  }

  const clefSize = Math.min(gap * (strings - 1) / 3 * 0.92, digit * 1.55);
  const clefHtml = clef
    ? ["T", "A", "B"].map((letter, i) => `<text class="tab-clef" x="${n(x0 + clefWidth * 0.62)}" y="${n(topPad + (bottom - topPad) * (1 + 2 * i) / 6 + clefSize * 0.35)}" font-size="${n(clefSize)}">${letter}</text>`).join("")
    : "";
  const namesHtml = names
    ? names.map((name, s) => `<text class="tab-string-name" x="${n(nameWidth / 2 - 1)}" y="${n(lineY(s) + digit * 0.3)}" font-size="${n(digit * 0.84)}">${escapeHtml(name)}</text>`).join("")
    : "";
  const top = lineY(strings - 1);
  const barHtml = bar
    ? `<path class="tab-bar" d="M${n(x1 - 4)} ${n(top - 0.5)}V${n(bottom + 0.5)}" stroke-width="1.3"/><path class="tab-bar" d="M${n(x1 - 0.8)} ${n(top - 0.5)}V${n(bottom + 0.5)}" stroke-width="2.8"/>`
    : "";
  const access = label ? `role="img" aria-label="${escapeHtml(label)}"` : `aria-hidden="true"`;

  return `<svg class="tab-staff-svg" viewBox="0 0 ${n(width)} ${n(height)}" width="${n(width)}" height="${n(height)}" ${access}>` +
    `<g class="tab-lines">${lines}</g>${barHtml}${namesHtml}${clefHtml}${beatsHtml}</svg>`;
}

/** Vorlesetext: Saite mit Nummer, weil Namen doppelt vorkommen (e/E, in DADGAD dreimal D). names: Index wie s */
function describeTab(beats, names) {
  return beats.filter(beat => beat.notes?.length).map(beat => beat.notes.map(({ s, f }) => {
    const params = { n: names.length - s, name: names[s], f };
    return f === 0
      ? tf("Saite {n} ({name}) leer", "string {n} ({name}) open", params)
      : tf("Saite {n} ({name}) Bund {f}", "string {n} ({name}) fret {f}", params);
  }).join(", ")).join("; ");
}
