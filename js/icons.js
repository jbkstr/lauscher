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
 * wo das Zeichen selbst der Inhalt ist (Taktart) – dann Andika Bold.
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
  const staff = () => `<g stroke-width="1.2" opacity=".55">${[6, 9.5, 13, 16.5, 20].map(y => `<path d="M3 ${y}H21"/>`).join("")}</g>`;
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
    `<text x="12" y="${y}" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="11" fill="currentColor" stroke="none">${t}</text>`;

  const p = {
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
    "type-up": dot(5, 18.5, 2.5) + dot(12, 11.5, 2.5) + `<path d="M15.2 8.3L20 3.5M16.2 3.5H20V7.3"/>`,
    "type-arp-up": dot(4, 19.5, 2.1) + dot(9, 14.5, 2.1) + dot(14, 9.5, 2.1) + `<path d="M17 6.5L20.5 3M17.2 3H20.5V6.3"/>`,
    "type-stack2": dot(9, 8, 2.5) + dot(9, 16, 2.5) + `<path d="M14 4.5H16.5V19.5H14"/>`,
    "type-stack3": dot(9, 6, 2.2) + dot(9, 12, 2.2) + dot(9, 18, 2.2) + `<path d="M14 3.5H16.5V20.5H14"/>`,
    "type-inversion": dot(7.5, 6, 2.2) + dot(7.5, 12, 2.2) + dot(7.5, 18, 2.2) + `<path d="M12 18.5C19 18.5 19.5 5.5 12.5 5.5M15 3.2L12.5 5.5L15 7.8"/>`,
    "type-drone": dot(12, 7.5, 2.5) + `<path d="M12 11.2V14" stroke-dasharray=".01 2.6" stroke-width="1.8"/><rect x="3" y="16.8" width="18" height="3.4" rx="1.7" fill="currentColor" stroke="none"/>`,
    "type-intonation": `<path d="M4 12H20" stroke-width="1.2" opacity=".55"/><path d="M5 14.5V20.5M2.8 18.3L5 20.5L7.2 18.3M19 9.5V3.5M16.8 5.7L19 3.5L21.2 5.7"/>` + dot(12, 12, 2.8),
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
    "type-chord-read": staff() + nh(11, 16.5, 0.85) + nh(11, 13, 0.85) + nh(11, 9.5, 0.85) + `<path d="M13.2 16.1V3"/>`,
    "type-sine": `<path d="M2.5 12c1.6-5.8 4.7-5.8 6.3 0s4.7 5.8 6.3 0 4.7-5.8 6.4 0"/>`,
    "type-eq": `<path d="M2.5 18H6.3C8.6 18 9.4 6 12 6s3.4 12 5.7 12H21.5"/><path d="M2.5 21.2H21.5" stroke-width="1.2" opacity=".55"/>`,
    "type-symbols": `<path d="M5 10.5C6.5 4.8 17.5 4.8 19 10.5" stroke-width="1.9"/>` + dot(12, 9.2, 1.35) +
      `<text x="12" y="20.5" text-anchor="middle" font-family="Andika, sans-serif" font-size="11.5" font-weight="700" font-style="italic" fill="currentColor" stroke="none">mf</text>`,
    "type-stereo": `<path d="M2.5 9.8H5L8 7.3V16.7L5 14.2H2.5Z M21.5 9.8H19L16 7.3V16.7L19 14.2H21.5Z" stroke-width="1.7"/>` + dot(10.6, 12, 2.2),

    /* ---------- Aufgabentypen: Tätigkeiten ---------- */
    "type-mic": `<rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21.5M8.5 21.5H15.5"/>`,
    "type-play": keys(3) + dot(12, 16.2, 1.6),
    "type-dictation": nh(4.8, 19.5) + `<path d="M7.3 19V8.5"/><g transform="translate(8 1) scale(.66)"><path vector-effect="non-scaling-stroke" d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path vector-effect="non-scaling-stroke" d="m15 5 4 4"/></g>`,
    "type-tap": `<circle cx="12" cy="12.5" r="5.6" opacity=".7"/><circle cx="12" cy="12.5" r="9.3" opacity=".4"/>` + dot(12, 12.5, 2.6),
    "type-tap-read": nh(4.8, 18.5) + `<path d="M7.3 18V5.5"/><circle cx="16.8" cy="13" r="4.4" opacity=".7"/><circle cx="16.8" cy="13" r="6.9" opacity=".4"/>` + dot(16.8, 13, 2),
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
    "nav-tools": `<path d="M3.5 3.5H20.5L19 11H5Z"/><path d="M7.2 6.1H16.8M7.7 8.5H16.3" stroke-width="1.3" opacity=".6"/><path d="M12 11V18M12 18L6.5 21.5M12 18L17.5 21.5"/>`,
    "daily-round": `<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10H21M8 3V7M16 3V7"/><path d="M8.5 15.5L11 18L15.5 13.2"/>`,
    "minor-chord": dot(7.5, 7, 2.2) + dot(7.5, 12.5, 2.2) + dot(7.5, 18, 2.2) +
      `<path d="M15 3.5V19.5"/><path d="M15 19.5C18.6 18 20.5 16.3 20.5 14.4C20.5 12.6 18.6 11.8 16.8 12.8L15 13.9"/>`,
    "ref-counterpoint": `<path d="M5 8.8Q12 3.2 19 8" stroke-width="1.8"/><path d="M5 15.2Q12 20.8 19 16" stroke-width="1.8"/>` +
      nh(5, 8.8, 0.85) + nh(12, 5.85, 0.85) + nh(19, 8, 0.85) +
      nh(5, 15.2, 0.85) + nh(12, 18.15, 0.85) + nh(19, 16, 0.85)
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
