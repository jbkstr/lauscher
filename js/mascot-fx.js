/**
 * Lauscher • Gezeichnete Effekte am Lauschebär (Mockup „Lauscher-Effekte im Takt“, Dez. 2026)
 *
 * Regel: Was am Bären hängt, ist gezeichnet (verjüngte Tuschestriche in den Pigmenten der Bilder,
 * --fx-moss / --fx-terra / --fx-slate / --fx-ink in css/rhythm-home-exams.css); was an der Oberfläche hängt, ist UI.
 *   • Lauschen im Startbildschirm & auf der Startseite: Notenfaden – Noten fliegen ins Ohr.
 *   • Lauschen am Bühnen-Sticker (Übung, Singen): Tuschebögen zeichnen sich vom Ohr nach außen.
 *   • Frage: ein gezeichneter Haken in der freien Ecke neben dem Kopf.
 *   • Warten & Freude: nur die Pose, keine Zeichen.
 * Die Zeichen liegen in einer eigenen SVG-Ebene (.mascot-fx) über dem Bild, damit sie keine Sticker-Stanzkante bekommen.
 * Dauern sind Notenwerte bei 125 BPM (Sechzehntel 120 ms, Achtel 240, Viertel 480, Halbe 960).
 * Bei „Bewegung reduzieren“ steht das Endbild still.
 *
 * Lädt direkt nach samples/mascot-splash-bundle.js (vor allen anderen App-Skripten), weil schon das
 * Startbildschirm-Skript in index.html renderSplashMascotFx aufruft. Keine Abhängigkeiten.
 */

"use strict";

/*
 * Anker je Pose: [x %, y %, Seite] im Bild (0–100, Seite 1 = rechts, −1 = links).
 * Lauschen: Punkt direkt außerhalb des lauschenden Ohrs bzw. der Pfote. Frage: Mitte der freien Ecke für den Haken.
 * Schlüssel = getMascotFxPoseKey(Bild-URI), damit neue oder umsortierte Posen nicht still falsche Anker erben.
 * Fehlt ein Anker, zeigt die Pose keine Zeichen; ein Logik-Test verlangt einen Anker für jede Lausch- und Frage-Pose.
 * Neue Posen: python3 scripts/mascot-fx-anchors.py (listet fehlende Schlüssel und baut eine Vorschau mit Raster).
 */
const MASCOT_FX_ANCHORS = Object.freeze({
  // Standard 168 px · listening
  "1i8zajxarq": [30, 25, -1], // listening 1
  "1619epv6si": [78, 17, 1], // listening 2
  "41vext762": [83, 22, 1], // listening 3
  "en1rj26y2": [82, 20, 1], // listening 4
  "5lx1z47ha": [71, 20, 1], // listening 5
  "1ijevdp9ui": [16, 24, -1], // listening 6
  "7h85b09jq": [105, 31, 1], // listening 7
  "12h9dfneq6": [71, 18, 1], // listening 8
  "qc72ai876": [-1, 29, -1], // listening 9
  "15np6od8ua": [15, 22, -1], // listening 10
  "1wlu3ya91i": [71, 28, 1], // listening 11
  "cux61c96q": [9, 20, -1], // listening 12
  // Standard 168 px · question
  "1umfw3ha72": [85, 14, 1], // question 1
  "1htqxob74m": [78, 14, 1], // question 2
  "1jj0afa8au": [94, 14, 1], // question 3
  "152jydo77a": [74, 14, 1], // question 4
  "cdp1ql9uu": [87, 14, 1], // question 5
  "21c3lvb9e": [91, 14, 1], // question 6
  "c8t9df9fm": [90, 14, 1], // question 7
  "f4wp02bny": [91, 14, 1], // question 8
  "1j236xob9m": [91, 14, 1], // question 9
  "xyy62f9rq": [21, 14, -1], // question 10
  "aq63169km": [100, 14, 1], // question 11
  "quiyau9me": [84, 14, 1], // question 12
  "15zu2448yy": [77, 14, 1], // question 13
  "l9euja8va": [90, 14, 1], // question 14
  // Standard HD · listening
  "1vhp63xmz3": [78, 17, 1], // listening 1
  "7ml0raohz": [84, 27, 1], // listening 2
  "1n1lwhnn8z": [82, 19, 1], // listening 3
  "16c2c8loln": [71, 20, 1], // listening 4
  "10ubdx8o4n": [17, 24, -1], // listening 5
  "19advy2tln": [105, 31, 1], // listening 6
  "473dr3mnf": [71, 18, 1], // listening 7
  "1hb0q9fk5z": [-1, 29, -1], // listening 8
  "2iijz5m23": [15, 22, -1], // listening 9
  "131mv4gpvz": [71, 28, 1], // listening 10
  "1uit40flwr": [8, 20, -1], // listening 11
  // Standard HD · question
  "14ka93ko1b": [78, 14, 1], // question 1
  "1vf10jdpuv": [94, 14, 1], // question 2
  "1je20wuocn": [75, 14, 1], // question 3
  "xmnceynrv": [86, 14, 1], // question 4
  "1i1dxdrrkf": [91, 14, 1], // question 5
  "whzxkvn7n": [90, 14, 1], // question 6
  "iaexwyrvb": [91, 14, 1], // question 7
  "1ewujrapq7": [91, 14, 1], // question 8
  "co0iunn7r": [21, 14, -1], // question 9
  "5ileurrlf": [100, 14, 1], // question 10
  "1qfosbdorf": [84, 14, 1], // question 11
  "1fs5w66nef": [77, 14, 1], // question 12
  "2lw4vnnbj": [90, 14, 1], // question 13
  // Metal 168 px · listening
  "15hup02dae": [86, 22, 1], // listening 1
  "g697afbv6": [84, 25, 1], // listening 2
  "cfcvebbte": [68, 20, 1], // listening 3
  "1w39egdc36": [31, 30, -1], // listening 4
  "1bv7j5pcwm": [79, 17, 1], // listening 5
  // Metal 168 px · question
  "17dv97xbfm": [95, 14, 1], // question 1
  "44wo74ahi": [76, 14, 1], // question 2
  "18omp9sbay": [76, 14, 1], // question 3
  "4ysk4oaee": [81, 14, 1], // question 4
  "9zbcftdti": [79, 14, 1], // question 5
  "dctfj78va": [95, 15, 1], // question 6
  "etvbfx9gi": [93, 14, 1], // question 7
  "y6mon88rm": [81, 14, 1], // question 8
  // Metal HD · listening
  "1vmonhhqz7": [86, 22, 1], // listening 1
  "hwiu5drhz": [84, 25, 1], // listening 2
  "141n3ccsyj": [67, 20, 1], // listening 3
  "3no5nxsof": [31, 30, -1], // listening 4
  "1ea5byrufz": [79, 17, 1], // listening 5
  // Metal HD · question
  "1210ao3tsr": [98, 14, 1], // question 1
  "lwt27trxb": [92, 14, 1], // question 2
  "1f6myeubb": [85, 14, 1], // question 3
  "1fiy3e3q8v": [81, 14, 1], // question 4
  "yg1s48w7r": [79, 14, 1], // question 5
  "185j1jznnb": [94, 16, 1], // question 6
  "fgv4f1o0n": [92, 14, 1], // question 7
  "1nwvzp8q0f": [81, 14, 1], // question 8
});

const MascotFx = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const S16 = 120, E8 = 240, Q = 480, H2 = 960;
  const EASE = { out: "cubic-bezier(.22,1,.36,1)", io: "cubic-bezier(.45,0,.55,1)", pl: "cubic-bezier(.34,1.45,.64,1)" };
  const PIG = { moss: "var(--fx-moss, #6E7D5E)", terra: "var(--fx-terra, #B8694B)", slate: "var(--fx-slate, #6A7F99)", ink: "var(--fx-ink, #4E4741)" };
  const NOTE_PIGMENTS = [PIG.terra, PIG.moss, PIG.slate];
  let uid = 0;

  const r2 = v => Math.round(v * 100) / 100;
  const reducedMotion = () => {
    try {
      return typeof window !== "undefined" && typeof window.matchMedia === "function"
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_e) {
      return false;
    }
  };

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function rng(seed) {
    let s = seed;
    return () => ((s = s * 16807 % 2147483647) / 2147483647);
  }
  function cubic(p0, p1, p2, p3, n) {
    const o = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      o.push([
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
      ]);
    }
    return o;
  }
  function arcPts(cx, cy, r, a0, a1, n = 22, wob = 0, seed = 1) {
    const o = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = (a0 + (a1 - a0) * t) * Math.PI / 180;
      const rr = r * (1 + wob * Math.sin(t * 5.3 + seed) * Math.sin(t * Math.PI));
      o.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    return o;
  }
  const ptsD = p => "M" + p.map(q => r2(q[0]) + " " + r2(q[1])).join("L");

  /* Pinselstrich als gefüllte Fläche: verjüngte Enden, leicht unruhige Kante (wie die Noten in den Gemini-Posen) */
  function brush(p, w, o = {}) {
    const R = rng(o.seed || 7), head = o.head ?? 0.22, tail = o.tail ?? 0.38, n = p.length, L = [], Rt = [];
    const ease = x => (x <= 0 ? 0 : Math.sin(Math.min(1, x) * Math.PI / 2));
    for (let i = 0; i < n; i++) {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1];
      const l = Math.hypot(tx, ty) || 1;
      tx /= l; ty /= l;
      const t = i / (n - 1), prof = Math.min(ease(t / head), ease((1 - t) / tail));
      const hw = w * (0.14 + 0.86 * prof) * (1 + (R() - 0.5) * 0.16) / 2;
      L.push([p[i][0] - ty * hw, p[i][1] + tx * hw]);
      Rt.push([p[i][0] + ty * hw, p[i][1] - tx * hw]);
    }
    return ptsD(L) + "L" + Rt.reverse().map(q => r2(q[0]) + " " + r2(q[1])).join("L") + "Z";
  }

  /* WAAPI mit Standbild: bei „Bewegung reduzieren“ (oder ohne element.animate) gilt sofort Frame `still` */
  function anim(node, frames, opt, still) {
    if (!node) return null;
    if (reducedMotion() || typeof node.animate !== "function") {
      const f = { ...frames[still ?? frames.length - 1] };
      delete f.offset;
      delete f.easing;
      Object.assign(node.style, f);
      return null;
    }
    return node.animate(frames, { fill: "both", easing: EASE.out, ...opt });
  }
  function origin(node, x, y) {
    node.style.transformBox = "view-box";
    node.style.transformOrigin = `${r2(x)}px ${r2(y)}px`;
  }

  /* Strich, der sich entlang seiner Mittellinie aufzeichnet (Maske mit stroke-dashoffset) */
  function inkStroke(svg, pts, w, color, o = {}) {
    const id = "mfx" + (++uid);
    const mask = el("mask", { id, maskUnits: "userSpaceOnUse", x: -400, y: -400, width: 1200, height: 1200 }, svg);
    const mp = el("path", {
      d: ptsD(pts), fill: "none", stroke: "#fff", "stroke-width": w * 4, "stroke-linecap": "butt",
      pathLength: 1, "stroke-dasharray": "1 1.02", "stroke-dashoffset": 1
    }, mask);
    const g = el("g", { mask: `url(#${id})` }, svg);
    const p = el("path", { d: brush(pts, w, o), fill: color }, g);
    return { g, p, mp };
  }
  // Nach dem Aufzeichnen fällt die Maske weg: Chrome zeichnet animierte Masken-Inhalte nicht immer neu
  // (v. a. bei gedrosselten Hintergrund-Seiten), der Strich bliebe sonst unsichtbar.
  function drawOn(s, dur, delay) {
    const a = anim(s.mp, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: dur, delay, easing: EASE.out });
    const unmask = () => {
      s.g.removeAttribute("mask");
      s.mp.parentNode?.remove();
    };
    if (a?.finished) a.finished.then(unmask, () => {});
    else unmask();
    return a;
  }

  /* Handgezeichnete Note: schräger Kopf, verjüngter Hals, geschwungene Fahne (kind "q" = Viertel ohne Fahne) */
  function note(parent, size, color, kind, seed) {
    const g = el("g", { class: "mascot-note" }, parent), s = size;
    el("ellipse", { cx: 0, cy: 0, rx: r2(s * 0.29), ry: r2(s * 0.2), transform: "rotate(-22)", fill: color }, g);
    el("path", { d: brush([[s * 0.25, -s * 0.05], [s * 0.265, -s * 0.5], [s * 0.28, -s * 0.98]], Math.max(1.1, s * 0.1), { head: 0.05, tail: 0.12, seed }), fill: color }, g);
    if (kind !== "q") {
      el("path", { d: brush(cubic([s * 0.28, -s * 0.98], [s * 0.6, -s * 0.8], [s * 0.66, -s * 0.6], [s * 0.5, -s * 0.38], 10), Math.max(1, s * 0.1), { head: 0.1, tail: 0.5, seed: seed + 3 }), fill: color }, g);
    }
  }

  /* ---------- die drei Zeichen ---------- */

  /* Lauschen (Bühne): Tuschebögen um einen gemeinsamen Mittelpunkt hinter dem Ohr, ruhig pulsierend */
  function fxArcs(m, o = {}) {
    const s = m.size, ex = m.ear[0], ey = m.ear[1], sd = m.side, n = o.n ?? (s >= 80 ? 3 : 2), d0 = o.delay ?? 0;
    const r1 = Math.max(s * 0.07, 8), gap = Math.max(s * 0.052, 5.6), cx = ex - sd * r1, cy = ey;
    for (let k = 0; k < n; k++) {
      const r = r1 + gap * k, span = 48 - 4 * k, base = (sd > 0 ? 0 : 180) - 6 * sd;
      const w = Math.max(2.1, s * 0.018) * (1 - 0.12 * k);
      const st = inkStroke(m.svg, arcPts(cx, cy, r, base - span, base + span, 26, 0.035, k * 1.7), w, PIG.moss, { head: 0.34, tail: 0.4, seed: 11 + k });
      const rest = [1, 0.72, 0.5][k];
      origin(st.g, cx, cy);
      drawOn(st, E8, d0 + S16 * k);
      anim(st.g, [{ opacity: 0, transform: "scale(.88)" }, { opacity: rest, transform: "scale(1)" }], { duration: E8, delay: d0 + S16 * k });
      if (o.loop) {
        anim(st.p, [{ opacity: 1 }, { opacity: 0.35, offset: 0.25 }, { opacity: 1, offset: 0.5 }, { opacity: 1 }], { duration: H2, delay: d0 + Q + S16 * k, iterations: o.loop, easing: EASE.io }, 0);
      }
    }
  }

  /* Lauschen (Startbildschirm, Startseite): Noten fliegen auf einer Kurve ins Ohr, danach zuckt ein kurzer Bogen am Ohr */
  function fxNotes(m, o = {}) {
    const s = m.size, ex = m.ear[0], ey = m.ear[1], sd = m.side, n = o.n ?? (s >= 120 ? 3 : 2), d0 = o.delay ?? 0;
    const ns = Math.max(9, s * 0.085);
    const path = cubic([ex + sd * s * 0.27, ey - s * 0.15], [ex + sd * s * 0.31, ey + s * 0.07], [ex + sd * s * 0.13, ey + s * 0.09], [ex + sd * s * 0.01, ey + s * 0.02], 10);
    for (let k = 0; k < n; k++) {
      // Flugbahn und Notenform getrennt halten, damit nur die Bahn dem Bären folgt.
      const g = el("g", {}, m.svg);
      note(g, ns, NOTE_PIGMENTS[k % 3], k === 1 ? "q" : "e", 5 + k);
      origin(g, 0, 0);
      const frames = path.map((p, i) => ({
        opacity: i === 0 ? 0 : (i >= path.length - 2 ? (i === path.length - 1 ? 0 : 0.8) : 1),
        transform: `translate(${r2(p[0])}px,${r2(p[1])}px) scale(${r2(1 - 0.45 * i / 10)}) rotate(${r2(sd * (-8 + 4 * Math.sin(i)))}deg)`
      }));
      anim(g, frames, { duration: 720, delay: d0 + S16 * k * 1.5, easing: "linear" }, 5);
    }
    const flick = inkStroke(m.svg, arcPts(ex, ey, Math.max(s * 0.07, 6.5), (sd > 0 ? 0 : 180) - 36, (sd > 0 ? 0 : 180) + 36), Math.max(1.5, s * 0.016), PIG.moss, { head: 0.3, tail: 0.3 });
    drawOn(flick, E8, d0 + 600);
    anim(flick.g, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: reducedMotion() ? 1 : 0 }], { duration: H2, delay: d0 + 600 }, 1);
  }

  /* Frage: Haken zeichnet sich, der Punkt springt hinein, dann wiegt sich das Zeichen zweimal */
  function fxQuestion(m) {
    const s = m.size, fx = m.free[0], fy = m.free[1], sd = m.side, h = Math.max(s * 0.3, 15), w = Math.max(1.7, s * 0.028);
    const pts = cubic([-0.2, -0.22], [-0.2, -0.52], [0.28, -0.52], [0.25, -0.24], 12)
      .concat(cubic([0.25, -0.24], [0.22, -0.06], [0, -0.06], [0.01, 0.12], 10).slice(1))
      .map(p => [fx + p[0] * h, fy + p[1] * h]);
    const g = el("g", {}, m.svg);
    const st = inkStroke(g, pts, w, PIG.terra, { head: 0.08, tail: 0.3, seed: 4 });
    const dot = el("ellipse", { cx: r2(fx + 0.02 * h), cy: r2(fy + 0.34 * h), rx: r2(w * 0.75), ry: r2(w * 0.68), fill: PIG.terra }, g);
    origin(g, fx, fy + 0.4 * h);
    origin(dot, fx, fy + 0.34 * h);
    drawOn(st, Q, 0);
    anim(dot, [{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: E8, delay: Q - S16, easing: EASE.pl });
    anim(g, [
      { transform: "rotate(0)" },
      { transform: `rotate(${7 * sd}deg)`, offset: 0.25 },
      { transform: `rotate(${-3 * sd}deg)`, offset: 0.6 },
      { transform: "rotate(0)" }
    ], { duration: H2 * 2, delay: Q + E8, iterations: 2, easing: EASE.io }, 0);
  }

  /* ---------- Ebene & Anker ---------- */

  function makeLayer(host, size) {
    host.querySelectorAll(":scope > svg.mascot-fx").forEach(n => n.remove());
    const svg = el("svg", { class: "mascot-fx", viewBox: `0 0 ${size} ${size}`, "aria-hidden": "true", focusable: "false" });
    host.appendChild(svg);
    return svg;
  }

  function poseKey(uri) {
    if (typeof uri !== "string" || !uri) return "";
    let h = 2166136261;
    const n = uri.length, step = Math.max(1, Math.floor(n / 509));
    for (let i = 0; i < n; i += step) {
      h ^= uri.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36) + n.toString(36);
  }

  function anchorFor(uri) {
    const a = MASCOT_FX_ANCHORS[poseKey(uri)];
    return Array.isArray(a) ? { x: a[0], y: a[1], side: a[2] < 0 ? -1 : 1 } : null;
  }

  /*
   * Zeichen für ein Maskottchen aus getMascotSVG (Bild bei 2…62 im 64er-viewBox, füllt den Host).
   * options.variant: "notes" (Startseite) oder "arcs" (Bühne). Unter 48 px (Tutorial-Karte) nur die Pose.
   */
  function render(host, mood, uri, options = {}) {
    if (!host || typeof document === "undefined" || typeof document.createElementNS !== "function") return false;
    host.querySelectorAll?.(":scope > svg.mascot-fx").forEach(n => n.remove());
    if (mood !== "listening" && mood !== "question") return false;
    const a = anchorFor(uri);
    if (!a) return false;
    const size = Math.round(host.offsetWidth || host.getBoundingClientRect?.().width || options.size || 0);
    if (size < 48) return false;
    const px = v => (2 + 0.6 * v) / 64 * size;
    const m = { svg: makeLayer(host, size), size, side: a.side, ear: [px(a.x), px(a.y)], free: [px(a.x), px(a.y)] };
    if (mood === "question") fxQuestion(m);
    else if (options.variant === "notes") fxNotes(m, { delay: options.delay ?? 0 });
    else {
      // Bei den beiden liegenden Posen ragen schon die inneren Bögen über den Bildrand.
      if (a.x < 0 || a.x > 100) m.svg.setAttribute("data-arc-edge", a.x < 0 ? "left" : "right");
      fxArcs(m, { loop: 3 });
    }
    return true;
  }

  /* Startbildschirm & erste Assistenten-Seite: Bild füllt den Host, Anker = wave aus SPLASH_POSES (Mitte neben dem Ohr) */
  function renderSplash(host, wave) {
    if (!host || typeof document === "undefined" || typeof document.createElementNS !== "function") return false;
    const size = Math.round(host.offsetWidth || 0) || 220;
    const w = Array.isArray(wave) ? wave : [84, 14];
    const m = { svg: makeLayer(host, size), size, side: 1, ear: [(Number(w[0]) - 1) / 100 * size, Number(w[1]) / 100 * size] };
    fxNotes(m, { delay: E8 });
    return true;
  }

  /* Nicken nach einer richtigen Antwort (Erfolg „Resonanz“): nur das Bild, nicht der Sticker-Rahmen */
  function nod(host, delay = 0) {
    const art = host?.querySelector?.(":scope > svg[data-mascot-mood], :scope > img");
    if (!art || reducedMotion()) return;
    const sd = document.documentElement?.getAttribute("dir") === "rtl" ? -1 : 1;
    art.style.transformOrigin = "50% 100%";
    anim(art, [{ transform: "none" }, { transform: `translateY(-3px) rotate(${2 * sd}deg)`, offset: 0.4 }, { transform: "none" }], { duration: Q, delay, easing: EASE.pl, fill: "none" }, 0);
  }

  /* Erfolg „Resonanz“: die getippte Antwort schwingt nach wie eine gezupfte Saite (Ringe), die Bühne hellt sich von unten auf */
  function resonance(anchorEl, stageEl, options = {}) {
    if (reducedMotion() || typeof document === "undefined") return;
    const rings = Math.max(1, Math.min(2, options.rings || 1));
    if (anchorEl && typeof anchorEl.getBoundingClientRect === "function") {
      const r = anchorEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const layer = getOverlay();
        /* Ring immer weich gerundet, auch um eckige Anker (Klaviertasten haben Radius 0) */
        const radius = roundedRadiusOf(anchorEl, r.width + 4, r.height + 4, RING_MIN_RADIUS);
        for (let i = 0; i < rings; i++) {
          const ring = document.createElement("span");
          ring.className = i === 0 ? "fx-resonance-ring is-ink" : "fx-resonance-ring";
          ring.style.left = `${r2(r.left - 2)}px`;
          ring.style.top = `${r2(r.top - 2)}px`;
          ring.style.width = `${r2(r.width + 4)}px`;
          ring.style.height = `${r2(r.height + 4)}px`;
          ring.style.borderRadius = radius;
          layer.appendChild(ring);
          const a = anim(ring, [{ opacity: 0.8, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.22,1.3)" }], { duration: Q + E8, delay: S16 * 2 * i, easing: "cubic-bezier(.2,.6,.35,1)" }, 0);
          if (a) a.onfinish = () => drop(ring);
          else drop(ring);
        }
      }
    }
    if (stageEl) {
      const host = stageEl.querySelector?.(":scope > .stage-burst-layer") || stageEl;
      host.querySelectorAll?.(":scope > .fx-resonance-wash").forEach(drop);
      const wash = document.createElement("span");
      wash.className = "fx-resonance-wash";
      host.appendChild(wash);
      const a = anim(wash, [{ opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { opacity: 0 }], { duration: H2, easing: EASE.io }, 0);
      if (a) a.onfinish = () => drop(wash);
      else drop(wash);
      if (options.stageRing && typeof stageEl.getBoundingClientRect === "function") {
        const r = stageEl.getBoundingClientRect();
        if (r.width > 0) {
          const ring = document.createElement("span");
          ring.className = "fx-resonance-ring is-stage";
          ring.style.left = `${r2(r.left - 1)}px`;
          ring.style.top = `${r2(r.top - 1)}px`;
          ring.style.width = `${r2(r.width + 2)}px`;
          ring.style.height = `${r2(r.height + 2)}px`;
          ring.style.borderRadius = radiusOf(stageEl, "16px");
          getOverlay().appendChild(ring);
          const ra = anim(ring, [{ opacity: 0.7, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04,1.12)" }], { duration: Q + E8, delay: E8 }, 0);
          if (ra) ra.onfinish = () => drop(ring);
          else drop(ring);
        }
      }
    }
  }

  const drop = n => (typeof n?.remove === "function" ? n.remove() : n?.parentNode?.removeChild?.(n));
  /* Mindestrundung der Resonanz-Ringe (px), passend zu den 12-px-Kacheln des Clean-Designs */
  const RING_MIN_RADIUS = 12;
  const CORNER_PROPS = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"];
  /* Eckenradien des Ankers übernehmen, jede Ecke aber mindestens minPx (höchstens die halbe kurze Seite) */
  const roundedRadiusOf = (node, w, h, minPx) => {
    const cap = Math.max(0, Math.min(w, h) / 2);
    const floor = Math.min(minPx, cap);
    let cs = null;
    try {
      cs = typeof getComputedStyle === "function" ? getComputedStyle(node) : null;
    } catch (_e) {
      cs = null;
    }
    return CORNER_PROPS.map(prop => {
      const raw = String(cs?.[prop] || "").trim().split(/\s+/)[0] || "";
      let px = parseFloat(raw);
      if (!Number.isFinite(px)) px = 0;
      else if (raw.endsWith("%")) px = (px / 100) * Math.min(w, h);
      return `${r2(Math.min(cap, Math.max(floor, px)))}px`;
    }).join(" ");
  };
  const radiusOf = (node, fallback) => {
    try {
      return (typeof getComputedStyle === "function" && getComputedStyle(node).borderRadius) || fallback;
    } catch (_e) {
      return fallback;
    }
  };

  function getOverlay() {
    let layer = document.getElementById("fxOverlayLayer");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "fxOverlayLayer";
      layer.className = "fx-overlay-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    return layer;
  }

  return { render, renderSplash, nod, resonance, poseKey, anchorFor };
})();

function getMascotFxPoseKey(uri) {
  return MascotFx.poseKey(uri);
}

function getMascotFxAnchor(uri) {
  return MascotFx.anchorFor(uri);
}

/** Zeichnet die Zeichen zur Stimmung über ein Maskottchen aus getMascotSVG (Aufruf nach dem Einsetzen ins DOM). */
function renderMascotFx(host, mood, uri, options = {}) {
  return MascotFx.render(host, mood, uri, options);
}

/** Notenfaden am Startbildschirm-Bären (Bild füllt den Host). */
function renderSplashMascotFx(host, wave) {
  return MascotFx.renderSplash(host, wave);
}

/** Erfolg in Übungen: Resonanz-Ringe um die Antwort, Aufhellen der Bühne, Nicken des Bühnen-Stickers. */
function playMascotFxResonance(anchorEl, stageEl, options = {}) {
  MascotFx.resonance(anchorEl, stageEl, options);
}

function playMascotFxNod(host, delay = 0) {
  MascotFx.nod(host, delay);
}
