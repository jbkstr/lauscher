/**
 * Lauscher – zentrales Icon-Register (Icon-Regelwerk, Stand Dez. 2026)
 *
 * Drei Ebenen, je eine Bildsprache:
 *   Kategorie = Was?        → gezeichnetes Motiv (cat-*), überall gleich
 *   Aufgabentyp = Wie?      → Tätigkeits-Icon aus festem Wortschatz
 *   Stufe = Wie schwer?     → Ziffer (keine Icons, siehe renderCategoryLevelTiles in js/categories.js)
 *
 * Wortschatz: Punkte = Töne (2 = Intervall, 3 = Akkord), Treppe = nacheinander,
 * Stapel mit Klammer = gleichzeitig. Mikrofon = singen, Tasten mit Fingerpunkt = spielen,
 * Note + Stift = Diktat, Tipp-Welle = klopfen.
 *
 * Stilregeln: 24er-Raster, Motiv in 20 × 20, Strich 2 (Hilfslinien 1,2 bei 55 %), runde Enden,
 * Notenköpfe gefüllte Ellipse 5,4 × 4 bei −20°. Keine Unicode-Zeichen als Icon; Schrift nur,
 * wo das Zeichen selbst der Inhalt ist (Taktart) – dann Lauscher Sans.
 *
 * Statisches Markup in index.html nutzt <svg data-icon="id"></svg>; hydrateLauscherIcons() füllt es
 * beim Laden. JS-Markup ruft getLauscherIconSVG(id) auf.
 */
"use strict";

const LAUSCHER_ICON_PATHS = (() => {
  const f = n => Number(n.toFixed(2));
  const nh = (x, y, s = 1) =>
    `<ellipse cx="${x}" cy="${y}" rx="${f(2.7 * s)}" ry="${f(2 * s)}" transform="rotate(-20 ${x} ${y})" fill="currentColor" stroke="none"/>`;
  const dot = (x, y, r = 2.3) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="currentColor" stroke="none"/>`;
  const flip = s => `<g transform="translate(0 24) scale(1 -1)">${s}</g>`;
  const staff = (opacity = .55) => `<g stroke-width="1.2" opacity="${opacity}">${[6, 9.5, 13, 16.5, 20].map(y => `<path d="M3 ${y}H21"/>`).join("")}</g>`;
  const clefStaff = staff(.36);
  const trebleClef = `<path d="M11 16.5c-3-3.1 2.8-6.1 5-2.8 2.9 4.5-6.2 7.3-8.8 2.2C4.4 10.3 17.8 7.1 13 2c-1.6-1.4-2.9 2.4-2.3 5.2l2.5 12.1c.6 3.2-3.3 3.8-4.1 1.3" stroke-width="1.8"/>`;
  const bassClef = dot(6, 9.5, 2.2) + `<path d="M5 9.5C5 2 16.5 2 16 10c-.3 5-6 8.7-11 10.5"/>` +
    dot(19.5, 7.75, 1.25) + dot(19.5, 11.25, 1.25);
  // Dieselbe C-Schlüssel-Form, mit der Spitze auf der dritten bzw. vierten Linie.
  const cClef = y => clefStaff + `<g transform="translate(0 ${y})">
    <path d="M6 -7V7" stroke-width="2.6"/><path d="M9.5 -7V7" stroke-width="1.5"/>
    <path d="M13 -4.5C11 -7.5 18 -8.5 18 -4.2C18 -.8 13.5 -2.2 11 0C13.5 2.2 18 .8 18 4.2C18 8.5 11 7.5 13 4.5"/>
  </g>`;
  const keys = (n) => {
    const w = 19 / n;
    let s = `<rect x="2.5" y="5" width="19" height="14" rx="2.5"/>`;
    for (let i = 1; i < n; i++) s += `<path d="M${f(2.5 + w * i)} 12.5V19" stroke-width="1.6"/>`;
    for (let i = 1; i < n; i++) {
      if (n === 4 && i === 3) continue;
      s += `<rect x="${f(2.5 + w * i - 1.35)}" y="5" width="2.7" height="7.5" rx=".6" fill="currentColor" stroke="none"/>`;
    }
    return s;
  };
  const glyph = (t, y) =>
    `<text x="12" y="${y}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="11" fill="currentColor" stroke="none">${t}</text>`;

  const p = {
    "play": '<path d="M6 4 20 12 6 20Z" fill="currentColor" stroke="none"/>',
    "eighth-note": nh(9, 17.5, 1.4) + `<path d="M12 17V5c1 3 6 3.5 5 8" stroke-width="2.5"/>`,
    /* ---------- Kategorien (Was?) ---------- */
    "cat-intervals": nh(6.5, 18.5) + `<path d="M9 18V7.5"/>` + nh(16, 13.5) + `<path d="M18.5 13V3"/><path d="M9.6 16.4L13.4 14.6" stroke-dasharray=".01 2.9"/>`,
    "cat-chords": nh(10, 19.6, 0.95) + nh(10, 14.6, 0.95) + nh(10, 9.6, 0.95) + `<path d="M12.4 19.2V2.8"/>`,
    "cat-cadence": [[4.5, [17, 13.5, 10]], [9.5, [15.5, 12, 8.5]], [14.5, [18.5, 15, 11.5]]]
      .map(([x, ys]) => ys.map(y => dot(x, y, 1.6)).join("")).join("") +
      `<path d="M18.6 6V20" stroke-width="1.5"/><rect x="20.2" y="6" width="2.2" height="14" rx=".4" fill="currentColor" stroke="none"/>`,
    "cat-degrees": `<path d="M2.5 21H8.5V16H14V11H21.5" stroke-width="1.8"/>` + nh(5.6, 18.6) + nh(11.2, 13.6) + nh(16.8, 8.6),
    "cat-ladder": `<path d="M7 3V21M17 3V21M7 7.5H17M7 12H17M7 16.5H17"/>`,
    "cat-melody": `<path d="M3.5 9.5C8 3 16 2.5 21 6.5" stroke-width="1.7"/>` + nh(5, 18) + nh(10.5, 12.5) + nh(15.5, 15.5) + nh(20.2, 10.5),
    "cat-rhythm": nh(5, 18.5) + `<path d="M7.5 18V5"/>` + nh(13, 18.5) + `<path d="M15.5 18V5"/>` + nh(19.5, 18.5) +
      `<path d="M22 18V5"/><path d="M15.5 5.8H22" stroke-width="3.2" stroke-linecap="butt"/>`,
    "cat-notation": staff() + nh(9.5, 16.5) + `<path d="M12 16V5"/>` + nh(16, 9.5) + `<path d="M18.5 9V1.8"/>`,

    /* ---------- Aufgabentypen (Wie?): Hören ---------- */
    // Gleiche optische Höhe, unabhängig von Schrift und Grundlinie.
    "entry-none": `<path d="M4 12h16"/>`,
    "entry-double-sharp": `<path d="M5 5l14 14M5 19L19 5M5 9V5h4m6 0h4v4M5 15v4h4m6 0h4v-4"/>`,
    "entry-sharp": `<path d="M8.5 4v17m7-18v17M5 10l14-3M5 17l14-3"/>`,
    "entry-flat": `<path d="M8 3v18c4-2 8-5 8-8.5 0-4-5-4-8 .5"/>`,
    "entry-natural": `<path d="M8.5 3v14l7-2V7l-7 2m7 6v6"/>`,
    "entry-down": `<path d="M12 4v16m-6-6 6 6 6-6"/>`,
    "entry-prev": `<path d="M20 12H4m6-6-6 6 6 6"/>`,
    "entry-next": `<path d="M4 12h16m-6-6 6 6-6 6"/>`,
    "entry-up": `<path d="M12 20V4m-6 6 6-6 6 6"/>`,
    "type-up": dot(5, 18.5, 2.5) + dot(12, 11.5, 2.5) + `<path d="M15.2 8.3L20 3.5M16.2 3.5H20V7.3"/>`,
    "type-arp-up": dot(4, 19.5, 2.1) + dot(9, 14.5, 2.1) + dot(14, 9.5, 2.1) + `<path d="M17 6.5L20.5 3M17.2 3H20.5V6.3"/>`,
    "type-melody-chords": dot(5, 9, 2.1) + dot(12, 4.5, 2.1) + dot(19, 7.5, 2.1) + `<path d="M3.5 15.5H9.5M3.5 20H9.5M14.5 15.5H20.5M14.5 20H20.5"/>`,
    "type-stack2": dot(9, 8, 2.5) + dot(9, 16, 2.5) + `<path d="M14 4.5H16.5V19.5H14"/>`,
    "type-stack3": dot(9, 6, 2.2) + dot(9, 12, 2.2) + dot(9, 18, 2.2) + `<path d="M14 3.5H16.5V20.5H14"/>`,
    "type-inversion": dot(7.5, 6, 2.2) + dot(7.5, 12, 2.2) + dot(7.5, 18, 2.2) + `<path d="M12 18.5C19 18.5 19.5 5.5 12.5 5.5M15 3.2L12.5 5.5L15 7.8"/>`,
    // Akkordtyp + Stellung: Dreiklang mit Klammer (Typ) und Umkehrungs-Pfeil (Stellung)
    "type-chord-inversion": dot(5, 6, 2) + dot(5, 12, 2) + dot(5, 18, 2) + `<path d="M9 3.5H11V20.5H9"/><path d="M14.5 18.5C21.5 18.5 22 5.5 15 5.5M17.5 3.2L15 5.5L17.5 7.8"/>`,
    // Schlussarten: die letzten zwei Akkorde, Auflösungsbogen, Schlussstrich
    "type-cadence-ending": [[5, [18.5, 15, 11.5]], [12, [19.5, 16, 12.5]]]
      .map(([x, ys]) => ys.map(y => dot(x, y, 1.7)).join("")).join("") +
      `<path d="M4.5 7.5C6.5 3.8 10.5 3.8 12.2 7.2M9.6 6.6L12.2 7.2L12.6 4.6"/>` +
      `<path d="M17 4V21" stroke-width="1.5"/><rect x="19" y="4" width="2.4" height="17" rx=".4" fill="currentColor" stroke="none"/>`,
    "type-drone": dot(12, 7.5, 2.5) + `<path d="M12 11.2V14" stroke-dasharray=".01 2.6" stroke-width="1.8"/><rect x="3" y="16.8" width="18" height="3.4" rx="1.7" fill="currentColor" stroke="none"/>`,
    "type-intonation": `<path d="M4 12H20" stroke-width="1.2" opacity=".55"/><path d="M5 14.5V20.5M2.8 18.3L5 20.5L7.2 18.3M19 9.5V3.5M16.8 5.7L19 3.5L21.2 5.7"/>` + dot(12, 12, 2.8),
    // Ausgangston, darüber der vorgestellte Ton
    "type-imagine": dot(12, 18, 2.8) + `<path d="M12 13.6V11.4" stroke-dasharray=".01 2.6" stroke-width="1.8"/><circle cx="12" cy="6" r="3.2" stroke-width="1.6" stroke-dasharray="2.1 1.9"/>`,
    "type-bars-last": dot(4, 16, 1.7) + dot(8.5, 16, 1.7) + dot(13, 16, 1.7) + `<path d="M17.5 21V3.5"/><path d="M17.5 4H22L20.3 7L22 10H17.5Z" fill="currentColor" stroke-width="1.4"/>`,
    "type-shuffle": `<path d="M3 7h2.8c4.4 0 6.4 10 10.8 10H21M3 17h2.8c1.7 0 3-1.5 4.1-3.4M13.9 10.4c1.1-1.9 2.4-3.4 4.1-3.4H21M18 4l3 3-3 3M18 14l3 3-3 3"/>`,
    "type-ladder-accent": `<path d="M7 3V21M17 3V21M7 7.5H17M7 16.5H17"/><path d="M7 12H17" stroke-width="1.4" opacity=".6"/>` + dot(12, 12, 2.8),
    "type-pendulum": [4.5, 19.5].map(x => dot(x, 8, 1.7) + dot(x, 12, 1.7) + dot(x, 16, 1.7)).join("") +
      `<path d="M8.5 10H15.5M13.4 8L15.5 10L13.4 12M15.5 14H8.5M10.6 12L8.5 14L10.6 16" stroke-width="1.8"/>`,
    "type-notes-even": nh(5, 18) + `<path d="M7.5 17.5V8"/>` + nh(12, 15) + `<path d="M14.5 14.5V5"/>` + nh(18.8, 12) + `<path d="M21.3 11.5V2"/>`,
    "type-notes-rhythm": `<ellipse cx="5" cy="17.5" rx="2.6" ry="1.9" transform="rotate(-20 5 17.5)" stroke-width="1.6"/><path d="M7.4 17V6.5"/>` +
      nh(13.5, 15.5) + `<path d="M16 15V4.6"/>` + nh(19.3, 12) + `<path d="M21.8 11.5V4.6"/><path d="M16 5.4H21.8" stroke-width="3" stroke-linecap="butt"/>`,
    "type-meter": glyph("3", 10.6) + glyph("4", 21.4),
    "type-groove": `<path d="M3 5.5L7.5 8L3 10.5" stroke-width="1.8"/><path d="M3 20.5H21" stroke-width="1.2" opacity=".55"/>` +
      dot(5, 16.2, 2.6) + dot(11, 16.2, 1.8) + dot(15.5, 16.2, 1.8) + dot(20, 16.2, 1.8),
    "type-clef-treble": clefStaff + trebleClef,
    "type-clef-bass": clefStaff + bassClef,
    "type-clef-alto": cClef(13),
    "type-clef-tenor": cClef(9.5),
    "type-clef-mixed": `<g transform="translate(-3.35 1.2) scale(.86 .9)">${trebleClef}</g>` +
      `<g transform="translate(11 3.5) scale(.56 .7)" stroke-width="3">${bassClef}</g>`,
    "type-grand-staff": `<path d="M5 3C3 4 5 10 2.5 12C5 14 3 20 5 21M8 4V20"/>` +
      `<path d="M8 4H21M8 7H21M8 10H21M8 14H21M8 17H21M8 20H21" stroke-width="1.2" opacity=".55"/>` +
      nh(16, 8.5, .85) + nh(13.5, 15.5, .85) + `<path d="M18 8V2.5M11.5 16v5.5"/>`,
    "type-key-signature": `<path d="M5 5v15M10 4v15M2.5 10L12.5 8M2.5 16l10-2M16 3v17c3-1.6 6-4 6-7 0-3.2-3.8-3.4-6 .1"/>`,
    "type-interval-read": staff() + nh(7, 16.5) + nh(16, 11.25) + `<path d="M9.5 16V7M18.5 10.75V2.5"/>`,
    "type-chord-read": staff() + nh(11, 16.5, 0.85) + nh(11, 13, 0.85) + nh(11, 9.5, 0.85) + `<path d="M13.2 16.1V3"/>`,
    "type-sine": `<path d="M2.5 12c1.6-5.8 4.7-5.8 6.3 0s4.7 5.8 6.3 0 4.7-5.8 6.4 0"/>`,
    "type-eq": `<path d="M2.5 18H6.3C8.6 18 9.4 6 12 6s3.4 12 5.7 12H21.5"/><path d="M2.5 21.2H21.5" stroke-width="1.2" opacity=".55"/>`,
    "type-symbols": `<path d="M3.5 10C5.5 2 18.5 2 20.5 10" stroke-width="1.9"/>` + dot(12, 8.7, 1.5) +
      `<text x="12" y="21" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="12.5" font-weight="700" font-style="italic" fill="currentColor" stroke="none">mf</text>`,
    "type-stereo": `<path d="M2.5 9.8H5L8 7.3V16.7L5 14.2H2.5Z M21.5 9.8H19L16 7.3V16.7L19 14.2H21.5Z" stroke-width="1.7"/>` + dot(10.6, 12, 2.2),
    "type-faders": `<path d="M6 3.5v17M12 3.5v17M18 3.5v17" stroke-width="1.6"/><rect x="4" y="6.5" width="4" height="3.2" rx="1" fill="currentColor" stroke="none"/><rect x="10" y="13.5" width="4" height="3.2" rx="1" fill="currentColor" stroke="none"/><rect x="16" y="9.2" width="4" height="3.2" rx="1" fill="currentColor" stroke="none"/>`,
    "type-reverb": dot(12, 18.5, 2.1) + `<path d="M8.2 15.2a5.2 5.2 0 0 1 7.6 0M5.3 11.7a9.4 9.4 0 0 1 13.4 0M3 8a13.2 13.2 0 0 1 18 0" stroke-width="1.6"/>`,
    "type-comp": `<path d="M3.5 20.5H20.5M3.5 20.5V3.5" stroke-width="1.3" opacity=".55"/><path d="M4.5 19.5L11.5 12.5L20 9.5" stroke-width="2"/><path d="M11.5 12.5L19.5 4.5" stroke-width="1.3" stroke-dasharray="2.4 2.4" opacity=".6"/>`,

    /* ---------- Aufgabentypen: Tätigkeiten ---------- */
    "type-mic": `<rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21.5M8.5 21.5H15.5"/>`,
    "type-play": keys(3) + dot(12, 16.2, 1.6),
    "type-dictation": nh(4.8, 19.5) + `<path d="M7.3 19V8.5"/><g transform="translate(8 1) scale(.66)"><path vector-effect="non-scaling-stroke" d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path vector-effect="non-scaling-stroke" d="m15 5 4 4"/></g>`,
    "type-tap": `<circle cx="12" cy="12.5" r="5.6" opacity=".7"/><circle cx="12" cy="12.5" r="9.3" opacity=".4"/>` + dot(12, 12.5, 2.6),
    "type-tap-read": nh(4.8, 18.5) + `<path d="M7.3 18V5.5"/><circle cx="16.8" cy="13" r="4.4" opacity=".7"/><circle cx="16.8" cy="13" r="6.9" opacity=".4"/>` + dot(16.8, 13, 2),
    // Vier Linien, an den Bundzahlen unterbrochen wie im Tab-Bild (js/tablature.js)
    "type-tab": `<path d="M2 4.5H22M2 9.5H5.2M12.4 9.5H22M2 14.5H11.6M18.8 14.5H22M2 19.5H22" stroke-width="1.2"/>` +
      [[8.8, 13, 2], [15.2, 18, 0]].map(([x, y, t]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-weight="800" font-size="9.6" fill="currentColor" stroke="none">${t}</text>`).join(""),
    "type-custom": `<path d="M3.5 6.2L5.2 7.9L8.3 4.6M3.5 12.2L5.2 13.9L8.3 10.6M11.5 6.2H20.5M11.5 12.2H20.5M11.5 18.2H20.5"/><circle cx="5.6" cy="18.2" r="1.9" stroke-width="1.7"/>`,

    /* ---------- Singen ---------- */
    "type-breath": `<path d="M3 8h10.5a2.8 2.8 0 1 0-2.8-2.8M3 12h15a3 3 0 1 1-3 3M3 16h6.5"/>`,
    "type-siren": `<path d="M3 16.5c2.6 0 3.6-8 6.6-8s3.9 9 6.6 9c1.6 0 2.7-2.6 3.6-6.4M17.6 12.6L20.8 11L21.9 14.4"/>`,
    "type-bolt": `<path d="M13 2.5L4.5 13.5H11L10 21.5L19.5 9.5H13Z"/>`,
    "type-timer": `<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5L15 10.5M10 2.5H14M12 2.5V6"/>`,
    "type-choir": `<circle cx="6" cy="9.5" r="2.3"/><circle cx="12" cy="7" r="2.6"/><circle cx="18" cy="9.5" r="2.3"/><path d="M2.8 20.5a9.2 7 0 0 1 18.4 0"/>`,

    /* ---------- Werkzeuge ---------- */
    "tool-metronome": `<path d="M8.8 3.5H15.2L19 20.5H5L8.8 3.5Z"/><path d="M7 16H17" stroke-width="1.6"/><path d="M12 16L17.2 6.8"/>` + dot(15.6, 9.6, 1.7),
    "tool-tuner": `<path d="M3.5 17a8.5 8.5 0 0 1 17 0"/><path d="M12 17l3.6-5.6"/><path d="M12 6.9v1.8M5.4 10l1.3 1.1M18.6 10l-1.3 1.1" stroke-width="1.6"/>` + dot(12, 17, 1.5),
    "tool-fork": `<path d="M8.5 3v6.5a3.5 3.5 0 0 0 7 0V3M12 13v8.5"/><path d="M18.5 6.5a5 5 0 0 1 0 5M20.7 4.8a8 8 0 0 1 0 8.4" stroke-width="1.6" opacity=".6"/>`,
    "tool-pads": `<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2" fill="currentColor"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><rect x="13" y="13" width="7.5" height="7.5" rx="2"/>`,
    "tool-keyboard": keys(4),
    "tool-fretboard": `<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M4.4 6V18" stroke-width="2.6"/><path d="M10 6V18M15.5 6V18" stroke-width="1.4"/><path d="M2.5 10H21.5M2.5 14H21.5" stroke-width="1.1" opacity=".6"/>` + dot(12.8, 10, 1.7),
    "tool-circle": `<circle cx="12" cy="12" r="8.8"/>` + Array.from({ length: 12 }, (_, i) => {
      const a = i * Math.PI / 6;
      return `<path d="M${f(12 + 6 * Math.sin(a))} ${f(12 - 6 * Math.cos(a))}L${f(12 + 7.6 * Math.sin(a))} ${f(12 - 7.6 * Math.cos(a))}" stroke-width="1.3"/>`;
    }).join("") + dot(12, 12, 1.8),
    "tool-capo": `<rect x="8" y="2.5" width="8" height="19" rx="1.4"/><path d="M10.7 2.5V21.5M13.3 2.5V21.5" stroke-width="1.1" opacity=".6"/><rect x="4.5" y="9" width="15" height="3.6" rx="1.8" fill="currentColor" stroke="none"/>`,
    "tool-transpose": `<path d="M4 8H18M15 5L18 8L15 11M20 16H6M9 13L6 16L9 19"/>`,

    /* ---------- Navigation & Sonstiges ---------- */
    "nav-home": `<path d="M3 9.5L12 3l9 6.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20V9.5z"/><polyline points="9 21.5 9 13 15 13 15 21.5"/>`,
    "nav-tools": `<path d="M3.5 3.5H20.5L19 11H5Z"/><path d="M7.2 6.1H16.8M7.7 8.5H16.3" stroke-width="1.3" opacity=".6"/><path d="M12 11V18M12 18L6.5 21.5M12 18L17.5 21.5"/>`,
    "nav-knowledge": `<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>`,
    "nav-space": `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
    // „Nochmal“: fast geschlossener Kreis mit gefüllter Pfeilspitze (Uhrzeigersinn, wird in RTL nicht gespiegelt)
    "ui-replay": `<path d="M18.4 5.9A8.8 8.8 0 1 0 20.3 14.9"/><path d="M21 3.9V9.3H15.6Z" fill="currentColor" stroke-width="2"/>`,
    "ui-help": `<circle cx="12" cy="12" r="9.5"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-2.92 2.6-2.92 4"/>` + dot(12, 17.2, 1.15),
    "ui-feedback": `<path d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.8V17h-1A2.5 2.5 0 0 1 3 14.5v-8A2.5 2.5 0 0 1 5.5 4Z"/><path d="M8 8.7h8M8 12.3h5"/>`,
    "ui-bug": `<path d="M12 3.6 21.2 19.4H2.8Z"/><path d="M12 9.6v4.4"/>` + dot(12, 16.8, 1.15),
    "ui-idea": `<path d="M8.6 16.2a6.6 6.6 0 1 1 6.8 0v1.6H8.6Z"/><path d="M10 21h4"/>`,
    "ui-volume": `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>`,
    "ui-settings": `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>`,
    // Auge mit halb gefüllter Iris: Themes für Farbsehschwächen
    "color-vision": `<path d="M2.4 12S6 5.6 12 5.6S21.6 12 21.6 12S18 18.4 12 18.4S2.4 12 2.4 12Z"/><circle cx="12" cy="12" r="3.3"/>` +
      `<path d="M12 8.7A3.3 3.3 0 0 1 12 15.3Z" fill="currentColor" stroke="none"/>`,
    "lesson-card": `<rect x="5" y="4.5" width="14" height="17" rx="2.5"/><path d="M9 4.5V3H15V4.5"/><path d="M8.8 12.2L10.9 14.3L15.2 9.9M9 18H15"/>`,
    "daily-round": `<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10H21M8 3V7M16 3V7"/><path d="M8.5 15.5L11 18L15.5 13.2"/>`,
    "minor-chord": dot(7.5, 7, 2.2) + dot(7.5, 12.5, 2.2) + dot(7.5, 18, 2.2) +
      `<path d="M15 3.5V19.5"/><path d="M15 19.5C18.6 18 20.5 16.3 20.5 14.4C20.5 12.6 18.6 11.8 16.8 12.8L15 13.9"/>`,
    "ref-counterpoint": `<path d="M5 8.8Q12 3.2 19 8" stroke-width="1.8"/><path d="M5 15.2Q12 20.8 19 16" stroke-width="1.8"/>` +
      nh(5, 8.8, 0.85) + nh(12, 5.85, 0.85) + nh(19, 8, 0.85) +
      nh(5, 15.2, 0.85) + nh(12, 18.15, 0.85) + nh(19, 16, 0.85),

    /* ---------- Instrumente: Familien & Einzelinstrumente ---------- */
    // Streichinstrumente (Violine mit symmetrischer 8er-Taille, Wirbeln, Steg & Bogen)
    "inst-strings": `<path d="M10 8.4C7.5 8.4 6 9.7 6 11.5C6 12.7 7.3 13.2 7.3 14.1C7.3 15 5.1 15.8 5.1 18C5.1 20.1 7.1 21.3 10 21.3C12.9 21.3 14.9 20.1 14.9 18C14.9 15.8 12.7 15 12.7 14.1C12.7 13.2 14 12.7 14 11.5C14 9.7 12.5 8.4 10 8.4Z"/>` +
      `<path d="M10 2.7V13.8"/><path d="M8.3 4.4H11.7" stroke-width="1.5"/><path d="M8.3 16.4H11.7M10 18.6V21" stroke-width="1.3" opacity=".65"/>` +
      `<path d="M19.8 3.2L17.4 20.8" stroke-width="1.8"/><path d="M18.3 5.2L16.4 19" stroke-width="1.1" opacity=".55"/>`,
    "inst-violin": `<path d="M10 8.4C7.5 8.4 6 9.7 6 11.5C6 12.7 7.3 13.2 7.3 14.1C7.3 15 5.1 15.8 5.1 18C5.1 20.1 7.1 21.3 10 21.3C12.9 21.3 14.9 20.1 14.9 18C14.9 15.8 12.7 15 12.7 14.1C12.7 13.2 14 12.7 14 11.5C14 9.7 12.5 8.4 10 8.4Z"/>` +
      `<path d="M10 2.7V13.8"/><path d="M8.3 4.4H11.7" stroke-width="1.5"/><path d="M8.3 16.4H11.7M10 18.6V21" stroke-width="1.3" opacity=".65"/>` +
      `<path d="M19.8 3.2L17.4 20.8" stroke-width="1.8"/><path d="M18.3 5.2L16.4 19" stroke-width="1.1" opacity=".55"/>`,
    "inst-viola": `<path d="M10.5 7.8C7.6 7.8 5.8 9.2 5.8 11.2C5.8 12.5 7.4 13.1 7.4 14.1C7.4 15.1 5 15.9 5 18.2C5 20.3 7.3 21.5 10.5 21.5C13.7 21.5 16 20.3 16 18.2C16 15.9 13.6 15.1 13.6 14.1C13.6 13.1 15.2 12.5 15.2 11.2C15.2 9.2 13.4 7.8 10.5 7.8Z"/>` +
      `<path d="M10.5 2.5V13.4"/><path d="M8.7 4.1H12.3" stroke-width="1.5"/><path d="M3.5 17.5L20.5 12.5" stroke-width="1.7"/><path d="M8.8 16.2H12.2" stroke-width="1.3" opacity=".6"/>`,
    "inst-cello": `<path d="M10.5 7.4C7.7 7.4 6 8.8 6 10.7C6 11.9 7.5 12.5 7.5 13.4C7.5 14.3 5.2 15.1 5.2 17.1C5.2 19 7.4 20 10.5 20C13.6 20 15.8 19 15.8 17.1C15.8 15.1 13.5 14.3 13.5 13.4C13.5 12.5 15 11.9 15 10.7C15 8.8 13.3 7.4 10.5 7.4Z"/>` +
      `<path d="M10.5 2.4V12.8M10.5 20V22.2"/><path d="M8.8 3.9H12.2" stroke-width="1.5"/><path d="M8.6 15.4H12.4" stroke-width="1.3" opacity=".65"/><path d="M19.8 4.2L18 20.8" stroke-width="1.7"/>`,
    "inst-double-bass": `<path d="M10.5 7C8.2 8.2 6.5 9.8 6.5 11.4C6.5 12.5 7.8 13 7.8 13.8C7.8 14.7 5.2 15.6 5.2 17.6C5.2 19.3 7.4 20.2 10.5 20.2C13.6 20.2 15.8 19.3 15.8 17.6C15.8 15.6 13.2 14.7 13.2 13.8C13.2 13 14.5 12.5 14.5 11.4C14.5 9.8 12.8 8.2 10.5 7Z"/>` +
      `<path d="M10.5 2.2V13.4M10.5 20.2V22.2"/><path d="M8.5 3.4H12.5M8.8 5.1H12.2" stroke-width="1.4"/><path d="M8.4 15.8H12.6" stroke-width="1.3" opacity=".6"/><path d="M18.8 11a4.5 4.5 0 0 1 0 5.5" stroke-width="1.5" opacity=".65"/>`,
    "inst-string-modern": `<path d="M11 2.6V21.2"/><path d="M9.2 4.2H12.8" stroke-width="1.5"/>` +
      `<path d="M11 8.4C7 8.4 5.5 10.5 6.8 12.8C8 14.8 5 16.4 6.2 18.8C7.1 20.4 9.1 21 11 21"/>` +
      `<path d="M11 9.5C15.5 9.8 16.5 13 13.5 15C16.2 16.8 15.2 20.2 11 20.6" stroke-width="1.6" opacity=".8"/>` +
      `<path d="M9.2 15.8H12.8" stroke-width="1.3" opacity=".65"/><path d="M19.8 3.6L17.8 20.4" stroke-width="1.6"/>`,

    // Holzblasinstrumente
    "inst-woodwinds": `<path d="M17.2 3.2L19.6 5.6L8.2 17L9 19.6L4.4 15L7 15.8Z" stroke-width="1.8"/>` +
      dot(14.5, 8.3, 1.1) + dot(12, 10.8, 1.1) + dot(9.5, 13.3, 1.1) +
      `<path d="M18.4 4.4L20.4 2.4" stroke-width="1.8"/>`,
    "inst-flute": `<path d="M2.5 14.6L21.5 9.4" stroke-width="2.4"/>` +
      `<ellipse cx="6.2" cy="13.6" rx="1.2" ry=".75" transform="rotate(-15 6.2 13.6)" fill="currentColor" stroke="none"/>` +
      dot(10.6, 12.4, 1.05) + dot(13.6, 11.55, 1.05) + dot(16.6, 10.75, 1.05) + dot(19.2, 10.05, 1.05) +
      `<path d="M4.2 11.4C5 10.2 6.5 9.6 7.8 9.8" stroke-width="1.2" opacity=".55"/>`,
    "inst-recorder": `<path d="M10.4 3.4L13.4 2.4L14.2 6L13.5 21.2H10.5L9.8 6Z" stroke-width="1.8"/>` +
      `<path d="M10.4 7.6H13.6" stroke-width="1.3" opacity=".65"/>` +
      dot(12, 10.6, 1.0) + dot(12, 13.4, 1.0) + dot(12, 16.2, 1.0) + dot(12, 18.8, 1.0),
    "inst-oboe": `<path d="M12 2.2V4.6"/><path d="M10.8 4.8H13.2L14 18.2L15.4 21.2H8.6L10 18.2Z" stroke-width="1.8"/>` +
      dot(12, 8.6, 1.0) + dot(12, 11.8, 1.0) + dot(12, 15, 1.0) +
      `<path d="M9.6 18.2H14.4" stroke-width="1.2" opacity=".6"/>`,
    "inst-clarinet": `<path d="M10.6 2.8L13.4 4.2V6.2H10.6Z"/><path d="M10.6 6.2H13.4V17.4L15.8 21.2H8.2L10.6 17.4Z" stroke-width="1.8"/>` +
      dot(12, 9.2, 1.05) + dot(12, 12.2, 1.05) + dot(12, 15.2, 1.05),
    "inst-bassoon": `<path d="M8.5 3.4V18.8A2.8 2.8 0 0 0 14.1 18.8V7.2H8.5"/><path d="M11.3 7.2V19.2" stroke-width="1.2" opacity=".55"/>` +
      `<path d="M14.1 7.2C15.8 4.4 18.6 4.4 20 6.2"/>` + dot(9.9, 11.4, 0.95) + dot(9.9, 14.4, 0.95) + dot(12.7, 13, 0.95),
    "inst-saxophone": `<path d="M5.2 3.8H8.6L10.4 6.2V16.8A3.2 3.2 0 0 0 16.8 16.8V13.2L19.6 11.4L14 11.4L16.8 13.2"/>` +
      `<path d="M10.4 10H12.4M10.4 13.2H12.4M10.4 16H12.4" stroke-width="1.4" opacity=".7"/>`,

    // Blechblasinstrumente
    "inst-brass": `<path d="M2.5 11.5H15.2L20.8 7.4V16.6L15.2 12.5"/>` +
      `<path d="M6.4 12.5V15.4A1.8 1.8 0 0 0 8.2 17.2H12.8A1.8 1.8 0 0 0 14.6 15.4V12.5"/>` +
      `<path d="M8.6 8.3V11.5M10.8 8.3V11.5M13 8.3V11.5" stroke-width="1.6"/><path d="M2.5 9.8V13.2" stroke-width="1.8"/>`,
    "inst-trumpet": `<path d="M2.5 11.5H15.2L20.8 7.4V16.6L15.2 12.5"/>` +
      `<path d="M6.4 12.5V15.4A1.8 1.8 0 0 0 8.2 17.2H12.8A1.8 1.8 0 0 0 14.6 15.4V12.5"/>` +
      `<path d="M8.6 8.3V11.5M10.8 8.3V11.5M13 8.3V11.5" stroke-width="1.6"/><path d="M2.5 9.8V13.2" stroke-width="1.8"/>`,
    "inst-french-horn": `<circle cx="10.2" cy="11.2" r="5.5"/><path d="M3.2 7.2L6.2 8.2"/><path d="M14.6 14.5C16.2 15.8 18 16.5 21.2 16.2L18.2 21.2C16.6 19 15.2 17.4 13.4 15.8"/>` +
      dot(8.4, 11.2, 0.95) + dot(10.3, 11.2, 0.95) + dot(12.2, 11.2, 0.95),
    "inst-trombone": `<path d="M3 9.5H13.5L17.8 6.4V12.6L13.5 9.5"/>` +
      `<path d="M7.5 9.5V15.4H20A1.6 1.6 0 0 0 20 12.2H9.8"/>` +
      `<path d="M3 8V11" stroke-width="1.8"/>`,
    "inst-tuba": `<path d="M8.5 3.6H17.5L15.2 8.2H10.8Z"/><path d="M10.8 8.2V16.8A3.8 3.8 0 0 1 5.6 17.6A3.6 3.6 0 0 1 5.6 11.4H10.8"/>` +
      `<path d="M15.2 8.2V16.2A4.4 4.4 0 0 1 10.8 20.6H9.2"/><path d="M13 11.4H15.2M13 13.8H15.2" stroke-width="1.5" opacity=".7"/><path d="M5.6 14.5H3.2" stroke-width="1.6"/>`,

    // Tasteninstrumente
    "inst-grand-piano": `<path d="M4 18.8V5.2A2 2 0 0 1 6 3.2H11.5C15.2 3.2 16 6.2 16.8 8.6C17.5 10.8 20 11.2 20 14.2V18.8Z"/>` +
      `<path d="M4 15H20"/><path d="M7.2 15V18.6M10.4 15V18.6M13.6 15V18.6M16.8 15V18.6" stroke-width="1.3" opacity=".65"/>`,
    "inst-harpsichord": `<path d="M4 19V4.5A1.5 1.5 0 0 1 5.5 3H10.5L19.5 11.2V19Z"/>` +
      `<path d="M4 14.6H19.5M4 16.8H19.5" stroke-width="1.4"/><path d="M7.5 14.6V19M11.5 14.6V19M15.5 14.6V19" stroke-width="1.2" opacity=".6"/>`,
    "inst-pipe-organ": `<path d="M4.5 15V5.5M8.2 15V3.5M12 15V7M15.8 15V3.5M19.5 15V5.5"/>` +
      `<path d="M3 15H21V20H3Z"/><path d="M6.6 15V20M10.2 15V20M13.8 15V20M17.4 15V20" stroke-width="1.3" opacity=".6"/>`,
    "inst-epiano": `<rect x="3" y="6" width="18" height="9" rx="2"/><path d="M3 11.2H21"/><path d="M6.5 11.2V15M10 11.2V15M13.5 11.2V15M17 11.2V15" stroke-width="1.3" opacity=".6"/>` +
      `<path d="M5.5 15L4.5 21M18.5 15L19.5 21"/>` + dot(6.2, 8.6, 0.95) + dot(9.2, 8.6, 0.95),
    "inst-hammond": `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10.5H21M3 15.2H21"/>` +
      `<path d="M6.5 6.2V8.6M9.5 6.2V9M12.5 6.2V8.2M15.5 6.2V9.1M18 6.2V8.4" stroke-width="1.5"/>` +
      `<path d="M7.5 10.5V15.2M12 10.5V15.2M16.5 10.5V15.2M7.5 15.2V20M12 15.2V20M16.5 15.2V20" stroke-width="1.2" opacity=".6"/>`,
    "inst-accordion": `<rect x="2.5" y="5" width="5.2" height="14" rx="1.4"/><rect x="16.3" y="5" width="5.2" height="14" rx="1.4"/>` +
      `<path d="M7.7 6.5H16.3M7.7 17.5H16.3M10.2 6.5V17.5M13.8 6.5V17.5" stroke-width="1.6"/>` +
      `<path d="M5.2 8.2H7.7M5.2 11H7.7M5.2 13.8H7.7" stroke-width="1.3" opacity=".7"/>` +
      dot(18.9, 9.2, 0.9) + dot(18.9, 12, 0.9) + dot(18.9, 14.8, 0.9),

    // Zupf- & Gitarreninstrumente (saubere klassische Akustikgitarre mit 8er-Korpus, Schallloch & Steg)
    "inst-plucked": `<path d="M12 10C9.1 10 7.4 11.1 7.4 12.6C7.4 13.6 8.8 14 8.8 14.8C8.8 15.6 6.2 16.4 6.2 18.4C6.2 20.5 8.5 21.6 12 21.6C15.5 21.6 17.8 20.5 17.8 18.4C17.8 16.4 15.2 15.6 15.2 14.8C15.2 14 16.6 13.6 16.6 12.6C16.6 11.1 14.9 10 12 10Z"/>` +
      `<rect x="10.4" y="2.3" width="3.2" height="3.1" rx=".8" stroke-width="1.7"/><path d="M12 5.4V10.1" stroke-width="2.1"/>` +
      `<circle cx="12" cy="14.5" r="1.75" stroke-width="1.5"/><path d="M9.6 18.6H14.4" stroke-width="1.7"/>`,
    "inst-acoustic-guitar": `<path d="M12 10C9.1 10 7.4 11.1 7.4 12.6C7.4 13.6 8.8 14 8.8 14.8C8.8 15.6 6.2 16.4 6.2 18.4C6.2 20.5 8.5 21.6 12 21.6C15.5 21.6 17.8 20.5 17.8 18.4C17.8 16.4 15.2 15.6 15.2 14.8C15.2 14 16.6 13.6 16.6 12.6C16.6 11.1 14.9 10 12 10Z"/>` +
      `<rect x="10.4" y="2.3" width="3.2" height="3.1" rx=".8" stroke-width="1.7"/><path d="M12 5.4V10.1" stroke-width="2.1"/>` +
      `<circle cx="12" cy="14.5" r="1.75" stroke-width="1.5"/><path d="M9.6 18.6H14.4" stroke-width="1.7"/>`,
    "inst-electric-guitar": `<path d="M12 10.6C10.8 10.6 9.8 9.2 8.7 9.6C7.5 10.1 7.6 12.4 8.5 13.8C7 15.1 6.2 16.6 6.4 18.5C6.7 20.6 9 21.6 12 21.6C15.1 21.6 17.6 20.3 17.6 18.2C17.6 16.4 16.5 15.3 15.5 14.2C16.4 12.8 16.6 10.8 15.4 10.3C14.3 9.9 13.2 10.6 12 10.6Z"/>` +
      `<path d="M12 5.2V11"/><path d="M10.6 2.5L13.8 3.2L13.2 5.4H10.8Z" stroke-width="1.6"/>` +
      `<path d="M9.8 14.5H14.2M9.8 17.3H14.2" stroke-width="1.6" opacity=".75"/>`,
    "inst-electric-bass": `<path d="M12 11.4C10.5 11.4 9.6 9.6 8.4 10.2C7.4 10.7 7.8 13.2 8.6 14.5C7 15.8 6.4 17.2 6.6 18.8C6.9 20.7 9.1 21.6 12 21.6C15 21.6 17.4 20.4 17.4 18.5C17.4 16.9 16.4 15.8 15.4 14.8C16.2 13.5 16.4 11.8 15.3 11.3C14.2 10.9 13.2 11.4 12 11.4Z"/>` +
      `<path d="M12 4.6V11.6"/><path d="M10.8 2.2H13.4V4.8H10.8Z" stroke-width="1.5"/><path d="M13.5 2.7H15.2M13.5 4.1H15.2" stroke-width="1.3"/>` +
      `<path d="M9.8 15.8H12M12 17H14.2" stroke-width="1.8" opacity=".8"/>`,
    "inst-harp": `<path d="M6.2 21V4.2C6.2 3.2 7.5 2.8 8.4 3.4C10.8 5 14.2 5.4 18.8 3.8L12.6 21H5.2Z"/>` +
      `<path d="M9.2 5.2V20.5M12 6.1V20.5M14.8 5.8V14.8" stroke-width="1.2" opacity=".6"/>`,
    "inst-banjo": `<circle cx="12" cy="16.2" r="5.3"/><circle cx="12" cy="16.2" r="3.4" stroke-width="1.2" opacity=".55"/>` +
      `<path d="M12 5V10.9" stroke-width="2"/><rect x="10.6" y="2.3" width="2.8" height="2.8" rx=".7" stroke-width="1.6"/>` +
      `<path d="M10.2 17.6H13.8" stroke-width="1.5"/>`,
    "inst-oud": `<path d="M12 9.4C8.4 11.6 6.4 14.2 6.4 16.8C6.4 19.7 8.8 21.6 12 21.6C15.2 21.6 17.6 19.7 17.6 16.8C17.6 14.2 15.6 11.6 12 9.4Z"/>` +
      `<path d="M12 9.4V4.6L15.8 2.6"/><circle cx="12" cy="15.2" r="1.8" stroke-width="1.4"/><path d="M9.8 18.8H14.2" stroke-width="1.5"/>`,

    // Rhythmus-Instrumente & Percussion
    "inst-percussion": `<ellipse cx="12" cy="10.2" rx="7.6" ry="3"/><path d="M4.4 10.2V16.8C4.4 18.5 7.8 19.8 12 19.8C16.2 19.8 19.6 18.5 19.6 16.8V10.2"/>` +
      `<path d="M8.4 13V19.2M15.6 13V19.2" stroke-width="1.4" opacity=".65"/><path d="M5.8 3.6L11 8.2M18.2 3.6L13 8.2" stroke-width="1.9"/>`,
    "inst-snare": `<ellipse cx="12" cy="10.2" rx="7.6" ry="3"/><path d="M4.4 10.2V16.8C4.4 18.5 7.8 19.8 12 19.8C16.2 19.8 19.6 18.5 19.6 16.8V10.2"/>` +
      `<path d="M8.4 13V19.2M15.6 13V19.2" stroke-width="1.4" opacity=".65"/><path d="M5.8 3.6L11 8.2M18.2 3.6L13 8.2" stroke-width="1.9"/>`,
    "inst-kick": `<circle cx="12" cy="11.5" r="7.6"/><circle cx="12" cy="11.5" r="5" stroke-width="1.2" opacity=".55"/>` +
      dot(14.5, 13.4, 1.5) + `<path d="M6.2 17.2L4.2 21M17.8 17.2L19.8 21"/>`,
    "inst-cymbals": `<path d="M4 8.2Q12 5.4 20 8.2M4.5 10.6Q12 12.6 19.5 10.6"/><path d="M12 3.2V19.2M12 17.5L7 21.2M12 17.5L17 21.2"/>`,
    "inst-toms": `<ellipse cx="7.4" cy="8.5" rx="4.2" ry="1.8"/><path d="M3.2 8.5V14.2C3.2 15.2 5.1 16 7.4 16C9.7 16 11.6 15.2 11.6 14.2V8.5"/>` +
      `<ellipse cx="16.2" cy="10.4" rx="4.6" ry="2"/><path d="M11.6 10.4V18.2C11.6 19.3 13.7 20.2 16.2 20.2C18.7 20.2 20.8 19.3 20.8 18.2V10.4"/>`,
    "inst-cajon": `<path d="M5.5 6L12 3.2L18.5 6V18L12 20.8L5.5 18Z"/><path d="M12 3.2V20.8M5.5 6L12 8.8L18.5 6" stroke-width="1.3" opacity=".6"/>` +
      `<circle cx="15.2" cy="13.2" r="1.7" stroke-width="1.5"/>`,
    "inst-congas": `<ellipse cx="8" cy="5.2" rx="3.4" ry="1.4"/><path d="M4.6 5.2L5.6 19.2C5.6 20 6.7 20.5 8 20.5C9.3 20.5 10.4 20 10.4 19.2L11.4 5.2"/>` +
      `<ellipse cx="16" cy="7.2" rx="3.2" ry="1.3"/><path d="M12.8 7.2L13.7 19.4C13.7 20.1 14.7 20.6 16 20.6C17.3 20.6 18.3 20.1 18.3 19.4L19.2 7.2"/>` +
      `<path d="M5 10.6H11M13.2 12.2H18.8" stroke-width="1.2" opacity=".55"/>`,
    "inst-timpani": `<ellipse cx="12" cy="9.5" rx="7.8" ry="2.8"/><path d="M4.2 9.5C4.2 15.6 7.5 18.4 12 18.4C16.5 18.4 19.8 15.6 19.8 9.5"/>` +
      `<path d="M9.5 18.2L7.5 21.4M14.5 18.2L16.5 21.4M7 3.8L10.6 7.4M17 3.8L13.4 7.4"/>` + dot(10.8, 7.6, 1.1) + dot(13.2, 7.6, 1.1),
    "inst-claves": `<path d="M4.5 18.5L19.5 5.5" stroke-width="2.5"/><path d="M5 6.5L19 17.5" stroke-width="2.5"/>` +
      `<path d="M10.2 3.2A4 4 0 0 1 13.8 3.2M10.2 20.8A4 4 0 0 0 13.8 20.8" stroke-width="1.3" opacity=".6"/>`,
    "inst-shaker": `<ellipse cx="14.2" cy="9.5" rx="4.4" ry="5.6" transform="rotate(35 14.2 9.5)"/><path d="M10.5 13.8L5.2 19.6" stroke-width="2.4"/>` +
      `<path d="M11.6 7.8L16.8 11.2" stroke-width="1.3" opacity=".6"/><path d="M5.2 6.5A5 5 0 0 1 8.5 3.6M19.8 14.5A5 5 0 0 1 17 17.8" stroke-width="1.5" opacity=".65"/>`,
    "inst-cowbell": `<path d="M9.5 5.5H14.5L17.4 19.2H6.6Z"/><path d="M10.2 5.5V3.5H13.8V5.5"/>` +
      `<path d="M4 11.5L9.5 13.8" stroke-width="1.8"/><path d="M7.6 16.6H16.4" stroke-width="1.2" opacity=".55"/>`,
    "inst-mallet": `<path d="M3.8 6.5V19M7.9 7.5V18.2M12 8.5V17.4M16.1 9.5V16.6M20.2 10.5V15.8" stroke-width="2.3"/>` +
      `<path d="M3 12.6H21" stroke-width="1.2" opacity=".55"/>` +
      `<path d="M12.5 3.6L16.5 6.6" stroke-width="1.5"/>` + dot(16.8, 6.8, 1.3),
    "inst-rhythm-section": `<circle cx="7.6" cy="14" r="4.6"/><path d="M4.6 18.2L3.4 20.5M10.6 18.2L11.8 20.5" stroke-width="1.6"/>` +
      nh(16.6, 17.6, 0.95) + `<path d="M19 17.2V5.2L21.5 6.8"/>`,

    // Moderne & Elektronische Instrumente
    "inst-electronic": `<rect x="2.8" y="4" width="18.4" height="16" rx="2.4"/><path d="M2.8 13.2H21.2"/>` +
      `<path d="M6.6 13.2V20M10.2 13.2V20M13.8 13.2V20M17.4 13.2V20" stroke-width="1.3" opacity=".6"/>` +
      `<path d="M5.5 9.8L8.2 6.8L10.6 10.4L13 7.2L15 9.6" stroke-width="1.7"/>` + dot(18, 8.6, 1.3),
    "inst-synth-analog": `<rect x="2.8" y="4" width="18.4" height="16" rx="2.4"/><path d="M2.8 13.2H21.2"/>` +
      `<path d="M6.6 13.2V20M10.2 13.2V20M13.8 13.2V20M17.4 13.2V20" stroke-width="1.3" opacity=".6"/>` +
      `<path d="M5.5 9.8L8.2 6.8L10.6 10.4L13 7.2L15 9.6" stroke-width="1.7"/>` + dot(18, 8.6, 1.3),
    "inst-synth-fm": `<rect x="2.8" y="4.5" width="18.4" height="15" rx="2.4"/>` +
      `<path d="M5.2 12C6.4 7.5 7.4 7.5 8.2 12C9 16.5 9.8 16.5 10.4 12C11 6.5 11.7 6.5 12.2 12C12.7 17.5 13.4 17.5 14 12C14.8 8 15.8 8 16.8 12C17.6 15.2 18.2 14.5 18.8 12" stroke-width="1.7"/>`,
    "inst-drum-machine": `<rect x="3" y="3.5" width="18" height="17" rx="2.4"/>` +
      `<rect x="6" y="6.8" width="3.2" height="3.2" rx=".7" fill="currentColor" stroke="none"/>` +
      `<rect x="10.4" y="6.8" width="3.2" height="3.2" rx=".7" stroke-width="1.4"/>` +
      `<rect x="14.8" y="6.8" width="3.2" height="3.2" rx=".7" fill="currentColor" stroke="none"/>` +
      `<rect x="6" y="11.4" width="3.2" height="3.2" rx=".7" stroke-width="1.4"/>` +
      `<rect x="10.4" y="11.4" width="3.2" height="3.2" rx=".7" fill="currentColor" stroke="none"/>` +
      `<rect x="14.8" y="11.4" width="3.2" height="3.2" rx=".7" stroke-width="1.4"/>` +
      `<path d="M6 17.4H18" stroke-width="1.5" opacity=".65"/>`,
    "inst-daw": `<rect x="2.8" y="4" width="18.4" height="16" rx="2.2"/>` +
      `<path d="M6 8.5H13M6 12H18M6 15.5H11" stroke-width="2.2"/>` +
      `<path d="M14.5 4V20" stroke-width="1.3" opacity=".6"/>`,
    "inst-effects-pedal": `<rect x="5.5" y="3" width="13" height="18" rx="2.2"/>` +
      dot(9, 7, 1.1) + dot(12, 7, 1.1) + dot(15, 7, 1.1) +
      `<rect x="8.2" y="11.4" width="7.6" height="6.8" rx="1.3" stroke-width="1.5"/>` +
      `<path d="M3 10H5.5M18.5 10H21" stroke-width="1.8"/>`,

    // Orchester, Band & Ensembles
    "inst-ensembles": `<path d="M3.5 17.5A8.5 8.5 0 0 1 20.5 17.5"/><path d="M7.2 17.5A4.8 4.8 0 0 1 16.8 17.5" stroke-width="1.6" opacity=".75"/>` +
      dot(12, 18.4, 1.6) + `<path d="M12 16.6L16.8 10.6" stroke-width="1.7"/>`,
    "inst-orchestra": `<path d="M3.5 17.5A8.5 8.5 0 0 1 20.5 17.5"/><path d="M7.2 17.5A4.8 4.8 0 0 1 16.8 17.5" stroke-width="1.6" opacity=".75"/>` +
      dot(12, 18.4, 1.6) + `<path d="M12 16.6L16.8 10.6" stroke-width="1.7"/>`,
    "inst-quartet": `<path d="M4.8 17.2A7.5 7.5 0 0 1 19.2 17.2" stroke-width="1.4" opacity=".55"/>` +
      dot(5.4, 15.6, 1.7) + dot(9.2, 9.6, 1.7) + dot(14.8, 9.6, 1.7) + dot(18.6, 15.6, 1.7) +
      `<path d="M8 18.5H16" stroke-width="1.5" opacity=".7"/>`,
    "inst-bigband": `<path d="M3 10.2H12.2L18.2 5.4V13.4L12.2 10.2"/><path d="M7 17.4H14.4L19.6 14.2V20.6L14.4 17.4" stroke-width="1.7"/>` +
      `<path d="M6.2 7.8V10.2M8.8 7.8V10.2" stroke-width="1.4"/><path d="M20.5 7.4L21.8 6.4M20.6 11.4L21.9 12" stroke-width="1.3" opacity=".6"/>`,
    "inst-rockband": `<rect x="3.5" y="6.5" width="12.5" height="13.5" rx="2"/><circle cx="9.75" cy="14.2" r="3.4" stroke-width="1.6"/>` +
      `<path d="M6.2 9.4H13.3" stroke-width="1.4" opacity=".65"/>` +
      `<path d="M19.2 7.5V20M17.2 20H21.2" stroke-width="1.7"/><circle cx="19.2" cy="5.4" r="1.8"/>`,
    "inst-choir-ensemble": `<circle cx="6.2" cy="8.5" r="2.1"/><circle cx="12" cy="6.2" r="2.4"/><circle cx="17.8" cy="8.5" r="2.1"/>` +
      `<path d="M3.2 19.5A8.8 6.2 0 0 1 20.8 19.5"/><path d="M8.5 15.2Q12 13.2 15.5 15.2" stroke-width="1.3" opacity=".6"/>`,

    // Können-Meilensteine: erste sichere Stufe, fünf Stufen, fünf Bereiche, nach 90 Tagen noch sicher
    "goal-mastered": `<circle cx="12" cy="12" r="8.6"/><path d="M8.2 12.4L11 15.1L15.9 9.4"/>`,
    "goal-foundation": `<rect x="8" y="4.2" width="8" height="5" rx="1.2"/><rect x="3.6" y="9.2" width="8.4" height="5" rx="1.2"/>` +
      `<rect x="12" y="9.2" width="8.4" height="5" rx="1.2"/><rect x="3.6" y="14.2" width="16.8" height="5.4" rx="1.2"/>`,
    "goal-areas": dot(12, 12, 2.6) + [0, 1, 2, 3, 4].map(i => {
      const a = (i * 72 - 90) * Math.PI / 180;
      return `<circle cx="${f(12 + 7.6 * Math.cos(a))}" cy="${f(12.4 + 7.6 * Math.sin(a))}" r="2.2"/>`;
    }).join(""),
    "goal-lasting": `<circle cx="12" cy="5.4" r="2.2"/><path d="M12 7.6V20.4M8.4 11H15.6M4.2 13.4C4.6 17.8 7.8 20.4 12 20.4C16.2 20.4 19.4 17.8 19.8 13.4"/>`
  };
  p["type-down"] = flip(p["type-up"]);
  p["type-arp-down"] = flip(p["type-arp-up"]);
  return Object.freeze(p);
})();

/** Komplettes SVG zu einer Icon-ID (24er-viewBox, Strich 2). Unbekannte IDs liefern "". */
function getLauscherIconSVG(id, options = {}) {
  const inner = LAUSCHER_ICON_PATHS[id];
  if (!inner) return "";
  const cls = options.className ? ` class="${options.className}"` : "";
  const size = options.size ? ` width="${options.size}" height="${options.size}"` : "";
  const sw = options.strokeWidth || 2;
  return `<svg${cls}${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
}

/** Füllt statische <svg data-icon="id">-Platzhalter (index.html) aus dem Register. Idempotent. */
function hydrateLauscherIcons(root = document) {
  if (!root || typeof root.querySelectorAll !== "function") return;
  root.querySelectorAll("svg[data-icon]").forEach(svg => {
    const id = svg.getAttribute("data-icon");
    const inner = LAUSCHER_ICON_PATHS[id];
    if (!inner || svg.dataset.iconFilled === id) return;
    const defaults = {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      focusable: "false"
    };
    Object.entries(defaults).forEach(([k, v]) => {
      if (!svg.hasAttribute(k)) svg.setAttribute(k, v);
    });
    svg.innerHTML = inner;
    svg.dataset.iconFilled = id;
  });
}

// Statische Platzhalter stehen im Markup vor diesem Skript und sind schon geparst.
hydrateLauscherIcons(document);
