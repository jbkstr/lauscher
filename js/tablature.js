// =====================================================
// TABULATUR (Griffschrift für Gitarre und Bass): Zeichner, Vorlesetext & Abspielen
// Genutzt vom Griffbrett (js/fretboard.js, Schalter „Als Tab“), vom Wissensmodul „Tabulatur“ (knowledge.js) und von den
// Übungen js/tab-read.js, js/tab-ear.js, js/tab-symbols.js, js/tab-chords.js, js/tab-place.js und js/tab-dictation.js.
// Saiten wie dort: Index 0 = tiefste Saite. Gezeichnet wird die höchste oben.
// =====================================================
"use strict";

// Anteile der Zifferngröße: Breite ein- und zweistelliger Bundzahlen und einer Zahl in Klammern, halbe Höhe,
// halbe Größe des Fehlerrahmens
const TAB_DIGIT_WIDTH = Object.freeze([0.66, 1.18, 1.36]);
const TAB_DIGIT_HALF_HEIGHT = 0.36;
const TAB_RING_HALF_WIDTH = 0.72;
const TAB_RING_HALF_HEIGHT = 0.78;
const TAB_LONG_RADIUS = 0.74; // Kreis um Halbe und Ganze

// Dauern in Ticks wie in js/jazz-phrases.js: Achtel 6, Viertel 12, Halbe 24, Ganze 48
const TAB_QUARTER = 12;

const TAB_INSTRUMENTS = Object.freeze({
  guitar: Object.freeze({ strings: Object.freeze([40, 45, 50, 55, 59, 64]), sound: "guitar", gain: 1.15, hasTechniqueSounds: true }),
  bass: Object.freeze({ strings: Object.freeze([28, 33, 38, 43]), sound: "ebass", gain: 1 })
});

// Spielzeichen, die über den Linien stehen und dort Platz brauchen
const TAB_SIGNS_ABOVE = Object.freeze(["h", "p", "b", "br", "~", "pm", "lr", "nh", "t", "tr", "down", "up"]);
const TAB_SIGN_HARMONIC_SIZE = 1.15; // halbe Breite der Raute, Anteil der Zifferngröße

// Klang der Spielzeichen, alle Werte vom Nutzer nach Hörprobe freigegeben und nur nach neuer Hörprobe zu ändern.
// Nach diesen Zeichen klingt die Saite weiter: Der nächste Ton auf ihr wird nicht angeschlagen, nur die Tonhöhe ändert sich.
const TAB_TIED_SIGNS = Object.freeze(["h", "p", "/", "\\", "br", "tr"]);
const TAB_JUMP_SEC = 0.005;            // Hammer-on, Pull-off, Triller
const TAB_SLIDE_FRET_SEC = 0.055;      // je Bund, ein Slide dauert mindestens TAB_SLIDE_MIN_SEC und kommt genau auf dem Schlag an
const TAB_SLIDE_MIN_SEC = 0.09;
const TAB_SLIDE_STEP_SEC = 0.012;
const TAB_BEND_WAIT_SEC = 0.07;
const TAB_BEND_SEC = 0.25;
const TAB_VIBRATO = Object.freeze({ waitSec: 0.28, fadeSec: 0.35, hz: 5.3, semitones: 0.38 });
const TAB_TRILL = Object.freeze({ waitSec: 0.18, stepSec: 0.075 });
const TAB_PALM = Object.freeze({ sound: "guitar-palm", durSec: 0.06, releaseSec: 0.09, gain: 0.9 });
// Drei Bünde über der Leersaite. x auf mehreren Saiten: ein Schlag über alle
const TAB_MUTED = Object.freeze({ sound: "guitar-muted", fret: 3, durSec: 0.06, releaseSec: 0.04, gain: 1.2, strumSec: 0.006 });
// Ein einzelnes x bleibt eine Saite. minDurSec hebt die übliche Mindestdauer auf, sonst klänge der Klick wie ein kurzer Ton.
const TAB_MUTED_ONE = Object.freeze({ sound: "guitar-muted-one", durSec: 0.012, releaseSec: 0.14, gain: 1.2 });

/** Gewähltes Instrument für Tab-Übungen, die es für Gitarre und Bass gibt (hasTabInstrumentChoice). Ohne eigene Wahl entscheidet das Musiker-Profil. */
function getTabInstrument() {
  const chosen = state.settings.tabInstrument;
  if (TAB_INSTRUMENTS[chosen]) return chosen;
  const played = state.profile?.instruments || [];
  return played.includes("Bass") && !played.includes("Gitarre") ? "bass" : "guitar";
}

/** Fehlergedächtnis je Instrument. Die Gitarre behält den Namen ohne Zusatz, damit gespeicherte Gewichte weiter gelten. */
function getTabReviewScope(mode, instrument) {
  return instrument === "bass" ? `${mode}:bass` : mode;
}

function getTabDigitWidth(f) {
  const length = String(f).length;
  return TAB_DIGIT_WIDTH[Math.min(length, TAB_DIGIT_WIDTH.length) - 1];
}

/** Senkrechte Maße des Tab-Bilds, auch um vorab eine passende Größe zu suchen. Optionen wie bei buildTabSVG */
function getTabPictureMetrics(beats, { strings, gap, digit, rhythm = false, numbers = false, signRoom = false }) {
  const isLong = beat => rhythm && (beat.dur || TAB_QUARTER) >= 24;
  const longR = digit * TAB_LONG_RADIUS;
  const pad = beats.some(isLong) ? longR + 1.6 : digit * TAB_DIGIT_HALF_HEIGHT + 2;
  const topPad = pad + (signRoom || beats.some(beat => TAB_SIGNS_ABOVE.includes(beat.tech)) ? digit * 0.72 + 9 : 0);
  const bottom = topPad + (strings - 1) * gap;
  const stemTop = bottom + pad + 1;
  const stemEnd = stemTop + digit * 0.85;
  const numberSize = digit * 0.8;
  const height = rhythm ? stemEnd + 2 : bottom + pad + (numbers ? numberSize + 3 : 0);
  return { isLong, longR, topPad, bottom, stemTop, stemEnd, numberSize, height };
}

/**
 * Tab-Bild als SVG. Die Linien sind an den Ziffern unterbrochen, nicht übermalt. So stimmt das Bild auf jeder Fläche,
 * in allen Themes und im Hochkontrast. Farben und Zustände stehen in css/tablature.css.
 *
 * beats: [{ notes: [{ s: Saite, f: Bund, "x" (abgedämpft) oder "(5)" }], state?: "main" | "dim" | "ok" | "err",
 *   check?: true (Häkchen rechts oben an der Zahl, damit „berichtigt“ nicht nur Farbe ist), rhythmError?: true (Hals umrahmt),
 *   dur?: Dauer in Ticks (12 = Viertel), tech?: Spielzeichen, amount?: Ziehweite beim Bending, space?: Abstand zum nächsten (1, mit Rhythmus nach Dauer) }]
 *   main = gefragt (größer), dim = noch nicht dran, ok = richtig, err = falsch (zusätzlich umrahmt)
 *   tech: h/p = Hammer-on/Pull-off und „/“, „\“ = Slide, jeweils zum nächsten Schlag; b = Bending, br = Bending und zurück
 *     zum nächsten Schlag, ~ = Vibrato, pm = Palm Mute, lr = let ring, nh = Flageolett, t = Tapping, tr = Triller,
 *     down/up = Abschlag/Aufschlag
 * options: strings, width, gap (Linienabstand), digit (Schriftgröße), names (Saitennamen, Index wie s), nameWidth,
 *   rhythm (Hälse und Balken unter den Linien, Halbe und Ganze eingekreist), numbers (Schläge unten durchzählen),
 *   clef („TAB“), bar (Schlussstrich), lead/tail (Luft vor der ersten/nach der letzten Zahl),
 *   slots (Plätze je Zeile, damit mehrere Zeilen gleich weit laufen), firstBeat (Zählung über Zeilen hinweg),
 *   markString (diese Linie hervorheben, Index wie s),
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
  const rhythm = options.rhythm === true;
  const numbers = options.numbers === true;
  const ticks = beat => beat.dur || TAB_QUARTER;
  const n = v => String(Math.round(v * 10) / 10);
  const { isLong, longR, topPad, bottom, stemTop, stemEnd, numberSize, height } = getTabPictureMetrics(beats, { ...options, strings, gap, digit, rhythm, numbers });
  const lineY = s => topPad + (strings - 1 - s) * gap;
  const x0 = names ? nameWidth : 6;
  const x1 = width - 6;
  const clefWidth = clef ? Math.max(16, digit * 1.35) : 0;
  const first = x0 + clefWidth + lead;
  const last = x1 - (bar ? tail : tail / 2);

  // Waagerechte Plätze: gleichmäßig, „space“ rückt den nächsten Schlag weiter ab
  const steps = beats.slice(0, -1).map(beat => beat.space || (rhythm ? Math.sqrt(ticks(beat) / TAB_QUARTER) : 1));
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
    if (isLong(beat) && notes.length) {
      // Halbe und Ganze: ein Kreis, bei mehreren Zahlen ein Langrund um alle. Er unterbricht auch die Nachbarlinien.
      const ys = notes.map(({ s }) => lineY(s));
      const yTop = Math.min(...ys);
      const yBottom = Math.max(...ys);
      marks += `<rect class="tab-long" x="${n(xs[i] - longR)}" y="${n(yTop - longR)}" width="${n(longR * 2)}" height="${n(yBottom - yTop + longR * 2)}" rx="${n(longR)}"/>`;
      for (let s = 0; s < strings; s++) {
        const dy = Math.max(yTop - lineY(s), lineY(s) - yBottom, 0);
        if (dy < longR) {
          const half = Math.sqrt(longR * longR - dy * dy);
          cuts[s].push([xs[i] - half, xs[i] + half]);
        }
      }
    }
    notes.forEach(({ s, f }) => {
      const half = getTabDigitWidth(f) * size / 2;
      let cut = beat.tech === "nh" ? digit * TAB_SIGN_HARMONIC_SIZE : half + 2;
      if (beat.state === "err") {
        const ringX = Math.max(digit * TAB_RING_HALF_WIDTH, half + 2.5, isLong(beat) ? longR + 2.5 : 0);
        const ringY = Math.max(digit * TAB_RING_HALF_HEIGHT, isLong(beat) ? longR + 2.5 : 0);
        marks += `<rect class="tab-ring" x="${n(xs[i] - ringX)}" y="${n(lineY(s) - ringY)}" width="${n(ringX * 2)}" height="${n(ringY * 2)}" rx="5"/>`;
        cut = ringX + 1;
      }
      halfColumn = Math.max(halfColumn, half);
      cuts[s].push([xs[i] - cut, xs[i] + cut]);
      digits += `<text class="tab-digit" x="${n(xs[i])}" y="${n(lineY(s) + size * (f === "x" ? 0.26 : 0.355))}" font-size="${n(size)}">${escapeHtml(f)}</text>`;
    });
    if (!notes.length) return "";
    if (beat.check) {
      const cx = xs[i] + halfColumn + 4;
      const cy = lineY(notes[0].s) - digit * 0.42;
      marks += `<path class="tab-check" d="M${n(cx)} ${n(cy)}l2.6 3 5-6.6"/>`;
    }
    // Laufmarkierung beim Abspielen: umschließt alle Zahlen des Schlags, sichtbar nur mit .is-playing
    const ys = notes.map(({ s }) => lineY(s));
    const markX = halfColumn + 3;
    const markY = size * TAB_DIGIT_HALF_HEIGHT + 2;
    const mark = `<rect class="tab-beat-mark" x="${n(xs[i] - markX)}" y="${n(Math.min(...ys) - markY)}" width="${n(markX * 2)}" height="${n(Math.max(...ys) - Math.min(...ys) + markY * 2)}" rx="5"/>`;
    return `<g class="tab-beat${beat.state ? ` is-${beat.state}` : ""}" data-tab-beat="${firstBeat + i}">${mark}${marks}${digits}</g>`;
  }).join("");
  const signsHtml = beats.map((beat, i) => (beat.tech ? buildTabSign(beats, i, { xs, lineY, gap, digit, top: lineY(strings - 1), n }) : "")).join("");
  const rhythmHtml = rhythm ? buildTabRhythm(beats, xs, stemTop, stemEnd, n) : "";
  const numbersHtml = numbers
    ? beats.map((beat, i) => `<text class="tab-beat-number" x="${n(xs[i])}" y="${n(height - numberSize * 0.12)}" font-size="${n(numberSize)}">${firstBeat + i + 1}</text>`).join("")
    : "";

  let lines = "";
  for (let s = 0; s < strings; s++) {
    const y = n(lineY(s));
    const mark = s === options.markString ? ` class="is-marked"` : "";
    let from = x0;
    cuts[s].sort((a, b) => a[0] - b[0]).concat([[x1, x1]]).forEach(([a, b]) => {
      if (a > from) lines += `<line${mark} x1="${n(from)}" y1="${y}" x2="${n(a)}" y2="${y}"/>`;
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
    `<g class="tab-lines">${lines}</g>${barHtml}${namesHtml}${clefHtml}${rhythmHtml}${numbersHtml}${signsHtml}${beatsHtml}</svg>`;
}

/** Hälse unter den Linien: Viertel und Halbe mit Hals, zwei Achtel auf einer Zählzeit mit Balken, sonst mit Fähnchen, Ganze ohne */
function buildTabRhythm(beats, xs, top, end, n) {
  let html = "";
  let at = 0;
  let beamed = false;
  beats.forEach((beat, i) => {
    const dur = beat.dur || TAB_QUARTER;
    if (dur < 48) html += `<path class="tab-stem" d="M${n(xs[i])} ${n(top)}V${n(end)}"/>`;
    if (dur < TAB_QUARTER && !beamed) {
      const next = beats[i + 1];
      beamed = at % TAB_QUARTER === 0 && Boolean(next) && (next.dur || TAB_QUARTER) < TAB_QUARTER;
      html += beamed
        ? `<path class="tab-beam" d="M${n(xs[i] - 0.75)} ${n(end)}H${n(xs[i + 1] + 0.75)}"/>`
        : `<path class="tab-stem" d="M${n(xs[i])} ${n(end)}q1-4 5-6"/>`;
    } else {
      beamed = false;
    }
    at += dur;
  });
  // Fehler im Rhythmus: ein Rahmen um alle abweichenden Hälse
  const wrong = beats.flatMap((beat, i) => (beat.rhythmError ? [xs[i]] : []));
  if (wrong.length) {
    html += `<rect class="tab-ring" x="${n(wrong[0] - 6)}" y="${n(top - 1)}" width="${n(wrong[wrong.length - 1] - wrong[0] + 12)}" height="${n(end - top + 5)}" rx="4"/>`;
  }
  return `<g class="tab-rhythm">${html}</g>`;
}

/** Ein Spielzeichen am Schlag i. Buchstaben, Pfeilspitze und Welle stehen über den Linien (signRoom in buildTabSVG) */
function buildTabSign(beats, i, { xs, lineY, gap, digit, top, n }) {
  const { tech, notes, amount } = beats[i];
  const halfWidth = f => getTabDigitWidth(f) * digit / 2;
  const { s, f } = notes[0];
  const x = xs[i];
  const y = lineY(s);
  const nextX = xs[i + 1];
  const signY = top - digit * TAB_DIGIT_HALF_HEIGHT - 9;
  const path = d => `<path class="tab-sign" d="${d}"/>`;
  const text = (tx, content) => `<text class="tab-sign-text" x="${n(tx)}" y="${n(signY)}" font-size="${n(digit * 0.84)}">${escapeHtml(content)}</text>`;
  if ((tech === "h" || tech === "p") && nextX) {
    const arcY = y - digit * TAB_DIGIT_HALF_HEIGHT - 2;
    return path(`M${n(x + 1)} ${n(arcY)}Q${n((x + nextX) / 2)} ${n(arcY - 9)} ${n(nextX - 1)} ${n(arcY)}`) + text((x + nextX) / 2, tech.toUpperCase());
  }
  if ((tech === "/" || tech === "\\") && nextX) {
    const rise = gap * 0.42 * (tech === "/" ? 1 : -1);
    return path(`M${n(x + halfWidth(f) + 3)} ${n(y + rise)}L${n(nextX - halfWidth(beats[i + 1].notes[0].f) - 3)} ${n(y - rise)}`);
  }
  if (tech === "b" || (tech === "br" && nextX)) {
    const from = x + halfWidth(f) + 3;
    const to = from + digit;
    const tip = signY + 3;
    let d = `M${n(from)} ${n(y)}Q${n(to)} ${n(y)} ${n(to)} ${n(tip + 1)}M${n(to - 3.5)} ${n(tip + 5)}L${n(to)} ${n(tip)}L${n(to + 3.5)} ${n(tip + 5)}`;
    if (tech === "br") {
      const low = y - digit * TAB_DIGIT_HALF_HEIGHT - 2;
      d += `M${n(to + 5)} ${n(tip + 2)}Q${n(nextX)} ${n(tip + 2)} ${n(nextX)} ${n(low)}M${n(nextX - 3.5)} ${n(low - 5)}L${n(nextX)} ${n(low)}L${n(nextX + 3.5)} ${n(low - 5)}`;
    }
    return path(d) + text(to, amount || "½");
  }
  if (tech === "~") {
    return path(`M${n(x - 4)} ${n(signY + 2)}${"q2.5-5 5 0t5 0".repeat(3)}`);
  }
  if (tech === "t") return text(x, "T");
  if (tech === "tr") return text(x, "tr") + path(`M${n(x + digit * 0.7)} ${n(signY - 3)}${"q2.5-5 5 0t5 0".repeat(4)}`);
  if (tech === "nh") {
    const halfX = digit * TAB_SIGN_HARMONIC_SIZE;
    const halfY = digit * 0.8;
    return path(`M${n(x - halfX)} ${n(y)}L${n(x)} ${n(y - halfY)}L${n(x + halfX)} ${n(y)}L${n(x)} ${n(y + halfY)}Z`) + text(x, "N.H.");
  }
  if (tech === "down") {
    return path(`M${n(x - 5)} ${n(signY)}V${n(signY - 9)}M${n(x + 5)} ${n(signY)}V${n(signY - 9)}`)
      + `<path class="tab-sign tab-sign-block" d="M${n(x - 5.8)} ${n(signY - 8)}H${n(x + 5.8)}"/>`;
  }
  if (tech === "up") return path(`M${n(x - 4.5)} ${n(signY - 10)}L${n(x)} ${n(signY)}L${n(x + 4.5)} ${n(signY - 10)}`);
  if ((tech === "pm" || tech === "lr") && beats[i - 1]?.tech !== tech) {
    // Beginnt an der linken Kante der ersten Zahl, die Strichlinie reicht bis zur letzten
    const [content, width] = tech === "pm" ? ["P.M.", 1.15] : ["let ring", 1.62];
    const textX = tech === "pm" ? x : x + digit * 0.9;
    let last = i;
    while (beats[last + 1]?.tech === tech) last++;
    const lineAt = n(signY - digit * 0.28);
    const dashes = last > i ? `<path class="tab-sign tab-sign-dashes" d="M${n(textX + digit * width)} ${lineAt}H${n(xs[last] + halfWidth(f))}"/>` : "";
    return text(textX, content) + dashes;
  }
  return "";
}

/** Griffbild zum Vergleich mit dem Tab: Saiten senkrecht, tiefste links. frets: Index wie s, -1 = nicht spielen */
function buildTabGripSVG(frets, label) {
  const x = s => 14 + s * 16;
  const y = f => 24 + f * 20;
  const rows = 4;
  const right = x(frets.length - 1);
  let html = `<path class="tab-grip-nut" d="M${x(0) - 1} ${y(0)}H${right + 1}"/>`;
  for (let f = 1; f <= rows; f++) html += `<path class="tab-grip-line" d="M${x(0)} ${y(f)}H${right}"/>`;
  frets.forEach((f, s) => {
    html += `<path class="tab-grip-line" d="M${x(s)} ${y(0)}V${y(rows)}"/>`;
    if (f > 0) html += `<circle class="tab-grip-dot" cx="${x(s)}" cy="${y(f) - 10}" r="6.4"/>`;
    else if (f === 0) html += `<circle class="tab-sign" cx="${x(s)}" cy="12" r="4"/>`;
    else html += `<path class="tab-sign" d="M${x(s) - 3.6} 8.4l7.2 7.2m0-7.2l-7.2 7.2"/>`;
  });
  return `<svg class="tab-staff-svg tab-grip-svg" viewBox="0 0 ${right + 14} ${y(rows) + 4}" role="img" aria-label="${escapeHtml(label)}">${html}</svg>`;
}

/** Saitennamen eines Instruments aus TAB_INSTRUMENTS, Index wie s */
function getTabStringNames(instrument = "guitar") {
  const midis = TAB_INSTRUMENTS[instrument].strings;
  return midis.map((_, s) => getFretboardStringLabel({ midis }, s));
}

/** Linien und Saitennamen für buildTabSVG */
function getTabPictureStrings(instrument = getTabInstrument()) {
  const names = getTabStringNames(instrument);
  return { strings: names.length, names };
}

function getTabDurationName(dur = TAB_QUARTER) {
  return {
    6: tr("Achtel", "Eighth note"), 12: tr("Viertel", "Quarter note"),
    24: tr("Halbe", "Half note"), 48: tr("Ganze", "Whole note")
  }[dur];
}

/**
 * Vorlesetext: Saite mit Nummer, weil Namen doppelt vorkommen (e/E, in DADGAD dreimal D). names: Index wie s.
 * rhythm: nennt zu jedem Schlag auch die Dauer
 */
function describeTab(beats, names, { rhythm = false } = {}) {
  return beats.filter(beat => beat.notes?.length).map(beat => {
    const parts = beat.notes.map(({ s, f }) => {
      const params = { n: names.length - s, name: names[s], f };
      if (f === "x") return tf("Saite {n} ({name}) abgedämpft", "string {n} ({name}) muted", params);
      return f === 0
        ? tf("Saite {n} ({name}) leer", "string {n} ({name}) open", params)
        : tf("Saite {n} ({name}) Bund {f}", "string {n} ({name}) fret {f}", params);
    });
    const duration = rhythm ? getTabDurationName(beat.dur) : "";
    return (duration ? [...parts, duration] : parts).join(", ");
  }).join("; ");
}

/** Bundzahl auch aus „(7)“ */
function getTabFret(f) {
  return typeof f === "number" ? f : parseInt(String(f).replace(/\D/g, ""), 10);
}

/** Weiche Kurve von einer Tonhöhe zur anderen: [[Sekunden, Halbtöne], …] */
function buildTabBendCurve(fromSec, durSec, from, to) {
  return Array.from({ length: 21 }, (_, i) => {
    const x = i / 20;
    return [fromSec + durSec * x, from + (to - from) * x * x * (3 - 2 * x)];
  });
}

/**
 * Tonhöhenverlauf ab einem Anschlag (envOverride.pitch in audio.js) und der letzte Schlag, den dieser Anschlag trägt.
 * starts: Beginn jedes Schlags in Sekunden, stopSecOf(last): wann die Saite danach verstummt
 */
function buildTabPitch(beats, first, s, starts, stopSecOf) {
  const noteAt = i => beats[i]?.notes.find(note => note.s === s && note.f !== "x");
  const base = getTabFret(noteAt(first).f);
  const at = i => starts[i] - starts[first];
  const points = [[0, 0]];
  let last = first;
  let now = 0;
  while (TAB_TIED_SIGNS.includes(beats[last].tech) && noteAt(last + 1)) {
    const { tech, amount } = beats[last];
    const fromSec = at(last);
    const toSec = at(last + 1);
    const target = getTabFret(noteAt(last + 1).f) - base;
    last++;
    if (tech === "tr") {
      // Beide Töne im Wechsel, bis die Saite verstummt. Am Ende steht der erste.
      const endSec = stopSecOf(last) - starts[first];
      const count = Math.max(1, Math.floor((endSec - fromSec - TAB_TRILL.waitSec) / TAB_TRILL.stepSec / 2)) * 2;
      for (let k = 0; k < count; k++) {
        const sec = fromSec + TAB_TRILL.waitSec + k * TAB_TRILL.stepSec;
        points.push([sec, k % 2 ? target : now], [sec + TAB_JUMP_SEC, k % 2 ? now : target]);
      }
      return { last, points };
    }
    if (tech === "br") {
      // Hoch wie beim Bending, zurück genau auf dem nächsten Schlag. Kurze Schläge stauchen beides.
      const scale = Math.min(1, (toSec - fromSec) / (TAB_BEND_WAIT_SEC + 2 * TAB_BEND_SEC));
      const top = now + getTabBendSemitones(amount);
      points.push([fromSec, now], ...buildTabBendCurve(fromSec + TAB_BEND_WAIT_SEC * scale, TAB_BEND_SEC * scale, now, top),
        ...buildTabBendCurve(toSec - TAB_BEND_SEC * scale, TAB_BEND_SEC * scale, top, target));
    } else if (tech === "/" || tech === "\\") {
      const frets = Math.abs(target - now);
      const step = Math.sign(target - now);
      const slideSec = Math.min(Math.max(TAB_SLIDE_MIN_SEC, frets * TAB_SLIDE_FRET_SEC), (toSec - fromSec) * 0.8);
      for (let k = 1; k <= frets; k++) {
        const sec = toSec - slideSec + slideSec / frets * k;
        points.push([sec - Math.min(TAB_SLIDE_STEP_SEC, slideSec / frets), now + step * (k - 1)], [sec, now + step * k]);
      }
    } else {
      points.push([toSec, now], [toSec + TAB_JUMP_SEC, target]);
    }
    now = target;
  }
  const { tech, amount } = beats[last];
  const fromSec = at(last);
  if (tech === "b") {
    points.push([fromSec, now], ...buildTabBendCurve(fromSec + TAB_BEND_WAIT_SEC, TAB_BEND_SEC, now, now + getTabBendSemitones(amount)));
  } else if (tech === "~") {
    const { waitSec, fadeSec, hz, semitones } = TAB_VIBRATO;
    const endSec = stopSecOf(last) - starts[first] + 0.7; // bebt auch im Ausklang
    points.push([fromSec + waitSec, now]);
    for (let x = 0.01; fromSec + waitSec + x < endSec; x += 0.01) {
      points.push([fromSec + waitSec + x, now + semitones * Math.min(1, x / fadeSec) * (1 - Math.cos(2 * Math.PI * hz * x)) / 2]);
    }
  }
  return { last, points: points.length > 1 ? points : null };
}

/** „full“ ist ein Ganzton, sonst ein Halbton */
function getTabBendSemitones(amount) {
  return amount === "full" ? 2 : 1;
}

/**
 * Alle Anschläge eines Tabs: [{ beat, atSec, durSec, sound, midis, gain, env }]. Zeiten ab dem ersten Schlag.
 * Ohne Spielzeichen klingt jeder Schlag einfach neu, siehe playTab.
 */
function planTabHits(beats, starts, endSec, { strings, sound, gain, hasTechniqueSounds }, letRing) {
  const hits = [];
  const tied = new Set(); // „Schlag:Saite“, dort klingt die Saite noch vom Anschlag davor
  beats.forEach((beat, i) => {
    const rings = letRing || beat.tech === "lr";
    const stopSecOf = (last, own) => {
      const next = rings ? beats.findIndex((other, k) => k > last && other.notes.some(({ s }) => own.includes(s))) : last + 1;
      return starts[next] ?? endSec;
    };
    const picked = beat.notes.filter(({ s, f }) => f !== "x" && !tied.has(`${i}:${s}`));
    const plain = [];
    picked.forEach(({ s, f }) => {
      const { last, points } = buildTabPitch(beats, i, s, starts, index => stopSecOf(index, [s]));
      for (let k = i + 1; k <= last; k++) tied.add(`${k}:${s}`);
      if (!points) {
        plain.push({ s, f });
        return;
      }
      hits.push({
        beat: i, atSec: starts[i], durSec: stopSecOf(last, [s]) - starts[i], sound, midis: [strings[s] + getTabFret(f)],
        gain: gain / Math.sqrt(picked.length), env: { pitch: points }
      });
    });
    if (plain.length) {
      const midis = plain.map(({ s, f }) => strings[s] + getTabFret(f));
      const hit = { beat: i, atSec: starts[i], durSec: stopSecOf(i, plain.map(({ s }) => s)) - starts[i], sound, midis, gain, env: {} };
      if (hasTechniqueSounds && beat.tech === "pm") {
        Object.assign(hit, { sound: TAB_PALM.sound, durSec: TAB_PALM.durSec, gain: TAB_PALM.gain, env: { releaseSec: TAB_PALM.releaseSec } });
      } else if (hasTechniqueSounds && beat.tech === "nh" && plain.length === 1 && plain[0].f === 12) {
        hit.sound = "guitar-harmonic";
      }
      hits.push(hit);
    }
    if (!hasTechniqueSounds) return;
    const muted = beat.notes.filter(({ f }) => f === "x").map(({ s }) => s).sort((a, b) => a - b);
    const isOne = muted.length === 1;
    const { sound: mutedSound, durSec, releaseSec, gain: mutedGain } = isOne ? TAB_MUTED_ONE : TAB_MUTED;
    muted.forEach((s, k) => {
      hits.push({
        beat: i, atSec: starts[i] + k * TAB_MUTED.strumSec, durSec, sound: mutedSound, midis: [strings[s] + TAB_MUTED.fret], gain: mutedGain,
        env: { releaseSec, keepSame: true, ...(isOne ? { minDurSec: durSec } : {}) }
      });
    });
  });
  return hits;
}

/**
 * Spielt Tab-Schläge direkt beim Tipp ab, samt Spielzeichen (beat.tech): Nach Hammer-on, Pull-off, Slide, Release und Triller
 * klingt die Saite weiter, statt neu angeschlagen zu werden. onBeat(i) folgt dem hörbaren Ton, onBeat(-1) und onEnd kommen am
 * Schluss oder bei Abbruch (audioEngine.stopPlayback). letRing: Töne klingen weiter, bis ihre Saite neu angeschlagen wird.
 * countIn: so viele leise Viertel vorab. Rückgabe: Dauer in ms samt Ausklang
 */
function playTab(beats, { instrument = "guitar", bpm = 90, letRing = false, countIn = 0, onBeat = null, onEnd = null } = {}) {
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  const playbackId = audioEngine.playbackId;
  const tickSec = 60 / bpm / TAB_QUARTER;
  const countInSec = countIn * TAB_QUARTER * tickSec;
  const countAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const startAt = countAt + countInSec;
  const starts = [];
  let endSec = 0;
  beats.forEach(beat => {
    starts.push(endSec);
    endSec += (beat.dur || TAB_QUARTER) * tickSec;
  });
  const tailSec = 0.5;

  for (let i = 0; i < countIn; i++) {
    const clickSec = i * TAB_QUARTER * tickSec;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playbackId) return;
      audioEngine.triggerPercussion("tick", countAt + clickSec, i ? 0.4 : 0.55, null, "playback");
    }, Math.max(0, clickSec * 1000 - 85));
  }
  planTabHits(beats, starts, endSec + tailSec, TAB_INSTRUMENTS[instrument], letRing).forEach(({ atSec, durSec, sound, midis, gain, env }) => {
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playbackId) return;
      audioEngine.playInstrumentSample(sound, midis.map(midiToNote), durSec, 0, gain, { atTime: startAt + atSec, ...env });
    }, Math.max(0, (countInSec + atSec) * 1000 - 85));
  });

  let current = -1;
  const follow = () => {
    const elapsed = getAudibleAudioClockSec() - startAt;
    const isOver = audioEngine.playbackId !== playbackId || elapsed >= endSec + tailSec;
    let index = -1;
    if (!isOver) starts.forEach((start, i) => { if (start <= elapsed) index = i; });
    if (index !== current) {
      current = index;
      onBeat?.(index);
    }
    if (isOver) onEnd?.();
    else requestAnimationFrame(follow);
  };
  follow();
  return (countInSec + endSec + tailSec) * 1000;
}

/** Lädt die Samples für Gitarre oder Bass schon beim Start/Generieren einer Tabulatur-Übung vorab. */
function prefetchTabInstrumentStem(instrument = "guitar") {
  const stem = instrument === "bass" ? "bass" : "guitar";
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    try { audioEngine.prefetchStem(stem); } catch (_) {}
  }
}
