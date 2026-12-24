/**
 * Lauscher • Farbsehschwächen nachrechnen (ohne Abhängigkeiten), für die Themes „cvd-…“ in css/color-vision.css.
 *
 * simulateColorVision(farbe, art): So wirkt eine Farbe bei vollständiger Farbenblindheit. protan/deutan/tritan nach
 * Brettel, Viénot & Mollon 1997 (Halbebenen in linearem sRGB, hergeleitet mit DaltonLens 0.1.5), achromat über die Leuchtdichte.
 * Schwächere Formen liegen zwischen dieser Ansicht und normalem Sehen, sind also der leichtere Fall.
 * deltaE2000(a, b): wahrgenommener Farbabstand (CIEDE2000). Ab etwa 10 sieht man den Unterschied sofort.
 */
"use strict";

const { relativeLuminance } = require("./css.js");

// normal: Trennebene; je Seite eine Matrix (Zeilen: r, g, b)
const BRETTEL = {
  protan: {
    normal: [0.10442, 0.89558, -1],
    positive: [[0.1451, 1.20165, -0.34675], [0.10447, 0.85316, 0.04237], [0.00429, -0.00603, 1.00174]],
    negative: [[0.14115, 1.16782, -0.30897], [0.10495, 0.8573, 0.03776], [0.00431, -0.00586, 1.00155]]
  },
  deutan: {
    normal: [-0.31228, -0.68772, 1],
    positive: [[0.36198, 0.86755, -0.22953], [0.26099, 0.64512, 0.09389], [-0.01975, 0.02686, 0.99289]],
    negative: [[0.37009, 0.8854, -0.25549], [0.25767, 0.63782, 0.10451], [-0.0195, 0.02741, 0.99209]]
  },
  tritan: {
    normal: [1, -0.71481, -0.28519],
    positive: [[1.01354, 0.14268, -0.15622], [-0.01181, 0.87561, 0.13619], [0.07707, 0.81208, 0.11085]],
    negative: [[0.93337, 0.19999, -0.13336], [0.05809, 0.82565, 0.11626], [-0.37923, 1.13825, 0.24098]]
  }
};

const toLinear = (v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const toByte = (l) => {
  const v = Math.min(1, Math.max(0, l));
  return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function simulateColorVision(color, kind) {
  if (kind === "achromat") {
    const gray = toByte(relativeLuminance(color));
    return { r: gray, g: gray, b: gray, a: 1 };
  }
  const model = BRETTEL[kind];
  if (!model) throw new Error(`Unbekannte Farbsehschwäche: ${kind}`);
  const rgb = [color.r, color.g, color.b].map(toLinear);
  const matrix = dot(model.normal, rgb) >= 0 ? model.positive : model.negative;
  const [r, g, b] = matrix.map(row => toByte(dot(row, rgb)));
  return { r, g, b, a: 1 };
}

function toLab(color) {
  const rgb = [color.r, color.g, color.b].map(toLinear);
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const x = f(dot([0.4124564, 0.3575761, 0.1804375], rgb) / 0.95047);
  const y = f(dot([0.2126729, 0.7151522, 0.072175], rgb));
  const z = f(dot([0.0193339, 0.119192, 0.9503041], rgb) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

function deltaE2000(colorA, colorB) {
  const rad = (deg) => deg * Math.PI / 180;
  const [l1, a1, b1] = toLab(colorA);
  const [l2, a2, b2] = toLab(colorB);
  const meanC = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const g = 0.5 * (1 - Math.sqrt(meanC ** 7 / (meanC ** 7 + 25 ** 7)));
  const c1 = Math.hypot(a1 * (1 + g), b1);
  const c2 = Math.hypot(a2 * (1 + g), b2);
  const hue = (a, b) => (a || b ? (Math.atan2(b, a) * 180 / Math.PI + 360) % 360 : 0);
  const h1 = hue(a1 * (1 + g), b1);
  const h2 = hue(a2 * (1 + g), b2);
  const gray = c1 * c2 === 0;
  let dh = gray ? 0 : h2 - h1;
  if (dh > 180) dh -= 360;
  else if (dh < -180) dh += 360;
  let hm = h1 + h2;
  if (!gray) hm = Math.abs(h1 - h2) <= 180 ? hm / 2 : (hm < 360 ? hm + 360 : hm - 360) / 2;
  const dL = l2 - l1;
  const dC = c2 - c1;
  const dH = 2 * Math.sqrt(c1 * c2) * Math.sin(rad(dh / 2));
  const lm = (l1 + l2) / 2;
  const cm = (c1 + c2) / 2;
  const t = 1 - 0.17 * Math.cos(rad(hm - 30)) + 0.24 * Math.cos(rad(2 * hm)) + 0.32 * Math.cos(rad(3 * hm + 6)) - 0.2 * Math.cos(rad(4 * hm - 63));
  const sl = 1 + 0.015 * (lm - 50) ** 2 / Math.sqrt(20 + (lm - 50) ** 2);
  const sc = 1 + 0.045 * cm;
  const sh = 1 + 0.015 * cm * t;
  const rt = -2 * Math.sqrt(cm ** 7 / (cm ** 7 + 25 ** 7)) * Math.sin(rad(60 * Math.exp(-(((hm - 275) / 25) ** 2))));
  return Math.sqrt((dL / sl) ** 2 + (dC / sc) ** 2 + (dH / sh) ** 2 + rt * (dC / sc) * (dH / sh));
}

module.exports = { simulateColorVision, deltaE2000 };
