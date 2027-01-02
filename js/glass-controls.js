/** Lauscher • Bewegung der Glas-Elemente: Füllstand der Regler (--range-fill, 0…1) und Zustand beim Ziehen (.is-dragging),
 *  Wölbung der Navigation, weicher Auslauf der Kopfzeile (--head-h), gleitende Pille der Umschalter.
 *  Aussehen: css/exercise-fit-touch.css, letzte Abschnitte. */
"use strict";

const CAPSULE_REFRACTION_ENABLED = true;

/** Kleine statische Verschiebungskarte in CSS-Pixeln, ohne Inhalte der Seite.
 * Die Normale zeigt auf das nächste Stück der Mittelachse der Kapsel.
 * 128 = keine Verschiebung, der volle Bereich entspricht 36 px in #capsuleLens. */
function makeCapsuleLensMap(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(width, height);
  const pixels = image.data;
  const radius = height / 2;
  for (let y = 0; y < height; y++) {
    const dy = y + 0.5 - radius;
    for (let x = 0; x < width; x++) {
      const px = x + 0.5;
      const dx = px - Math.max(radius, Math.min(width - radius, px));
      const length = Math.hypot(dx, dy);
      const depth = Math.max(0, radius - length);
      const edge = Math.exp(-depth / 3.4);
      const shift = (16.5 * edge + 1.15 * Math.exp(-depth / 10)) * 255 / 36 / (length || 1);
      const i = 4 * (y * width + x);
      pixels[i] = 127.5 - dx * shift;
      pixels[i + 1] = 127.5 - dy * shift;
      pixels[i + 2] = 212 * edge;
      pixels[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

function initCapsuleLens() {
  const nav = document.getElementById("bottomNav");
  const map = document.getElementById("capsuleLensMap");
  if (!CAPSULE_REFRACTION_ENABLED || !nav || !map || typeof ResizeObserver !== "function" ||
      typeof SVGFEDisplacementMapElement === "undefined") return;
  let lastSize = "";
  const observer = new ResizeObserver(() => {
    const width = nav.offsetWidth;
    const height = nav.offsetHeight;
    const size = width + "x" + height;
    if (!height || width < height || size === lastSize) return;
    try {
      const src = makeCapsuleLensMap(width, height);
      if (!src) return;
      map.setAttribute("href", src);
      nav.classList.add("has-capsule-lens");
      lastSize = size;
    } catch {
      // Ohne Canvas-Export bleibt die normale Weichzeichnung erhalten.
      nav.classList.remove("has-capsule-lens");
      observer.disconnect();
    }
  });
  observer.observe(nav);
}

function getRangeFillRatio(min, max, value) {
  const lo = Number.isFinite(Number(min)) && min !== "" ? Number(min) : 0;
  const hi = Number.isFinite(Number(max)) && max !== "" ? Number(max) : 100;
  if (!(hi > lo)) return 0;
  return Math.min(1, Math.max(0, (Number(value) - lo) / (hi - lo))) || 0;
}

function updateRangeFill(slider) {
  slider?.style?.setProperty?.("--range-fill", getRangeFillRatio(slider.min, slider.max, slider.value).toFixed(4));
}

/** Nach dem Aufbau von Reglern per innerHTML aufrufen. Setzt der Code später .value, folgt die Füllung von selbst. */
function initGlassRanges(root = document) {
  const native = typeof HTMLInputElement === "undefined" ? null : Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  root?.querySelectorAll?.('input[type="range"]').forEach(slider => {
    if (native?.set && !Object.prototype.hasOwnProperty.call(slider, "value")) {
      Object.defineProperty(slider, "value", {
        configurable: true,
        enumerable: true,
        get() { return native.get.call(this); },
        set(next) {
          native.set.call(this, next);
          updateRangeFill(this);
        }
      });
    }
    updateRangeFill(slider);
  });
}

// iOS setzt :active auf Reglern nicht zuverlässig, daher eigene Klasse. Auf Touch-Geräten zählt das Ende der Berührung:
// pointercancel kommt dort schon, wenn der Browser das Ziehen übernimmt.
function initGlassRangeDragging() {
  let dragged = null;
  const isRange = (el) => el?.matches?.('input[type="range"]');
  const stop = () => {
    dragged?.classList.remove("is-dragging");
    dragged = null;
  };
  document.addEventListener("pointerdown", (e) => {
    stop();
    if (!isRange(e.target) || e.target.disabled) return;
    dragged = e.target;
    dragged.classList.add("is-dragging");
  }, { passive: true });
  document.addEventListener("input", (e) => {
    if (isRange(e.target)) updateRangeFill(e.target);
  }, true);
  ["pointerup", "touchend", "touchcancel"].forEach(type => document.addEventListener(type, stop, { passive: true }));
  document.addEventListener("pointercancel", (e) => {
    if (e.pointerType !== "touch") stop();
  }, { passive: true });
  window.addEventListener("blur", stop);
}

// ---------- Kopfzeile: Höhe für den weichen Auslauf der scrollenden Ansichten ----------

/** Merkt am Element, ob es gescrollt ist. Auch nach dem Einblenden aufrufen, dabei kommt nicht immer ein scroll-Ereignis. */
function syncHeadFade(viewEl) {
  if (!viewEl?.classList?.contains("view-container")) return;
  viewEl.classList.toggle("is-scrolled", viewEl.scrollTop > 2);
}

function initHeadFade() {
  const shell = document.querySelector(".app-shell");
  const bar = shell?.querySelector(".top-bar");
  const stage = shell?.querySelector(".views-stage");
  if (!bar || !stage || typeof ResizeObserver !== "function") return;
  let last = 0;
  const measure = (entries) => {
    const boxH = entries?.[0]?.borderBoxSize?.[0]?.blockSize;
    const rectH = typeof boxH === "number" ? boxH : bar.getBoundingClientRect().height;
    if (!rectH) return;
    const height = rectH + (parseFloat(getComputedStyle(bar).marginBottom) || 0);
    if (!height || Math.abs(height - last) < 0.1) return;
    last = height;
    shell.style.setProperty("--head-h", `${height.toFixed(2)}px`);
    shell.classList.add("has-head-fade");
  };
  new ResizeObserver(measure).observe(bar);
  window.addEventListener("resize", () => measure(), { passive: true });
  // scroll steigt nicht auf, daher in der Capture-Phase
  stage.addEventListener("scroll", (e) => syncHeadFade(e.target), { capture: true, passive: true });
}

// ---------- Umschalter: Die Glaspille gleitet zur neuen Auswahl ----------

// Gilt für jede Leiste, die in CSS --glass-seg: 1 trägt (Abschnitt „UMSCHALTER“)
const GLASS_SEG_ACTIVE = ":scope > :is(.active, .is-active)";

function isGlassSeg(el) {
  return getComputedStyle(el).getPropertyValue("--glass-seg").trim() === "1";
}

/** Leisten, die ein Klick neu aufbaut, werden an ihrer Lage wiedererkannt. */
function findGlassSegTray(tray, rect) {
  if (tray.isConnected) return tray;
  return [...document.getElementsByClassName(tray.classList[0] || "")].find(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && Math.abs(r.left - rect.left) < 2 && Math.abs(r.top - rect.top) < 2 && Math.abs(r.width - rect.width) < 2;
  }) || null;
}

function slideGlassSeg(from, btn) {
  const to = btn.getBoundingClientRect();
  if (!to.width || Math.abs(from.top - to.top) > 2 || Math.abs(from.left - to.left) < 2) return;
  btn.querySelector(":scope > .glass-seg-ghost")?.remove();
  const ghost = document.createElement("span");
  ghost.className = "glass-seg-ghost";
  ghost.setAttribute("aria-hidden", "true");
  btn.appendChild(ghost);
  btn.classList.add("is-seg-sliding");
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const ratio = from.width / to.width;
  const done = () => {
    ghost.remove();
    if (!btn.querySelector(":scope > .glass-seg-ghost")) btn.classList.remove("is-seg-sliding");
  };
  const anim = ghost.animate([
    { transform: `translateX(${dx}px) scale(${ratio}, 1)` },
    { transform: "none" }
  ], { duration: 280, easing: "cubic-bezier(0.2, 0.8, 0.24, 1)" });
  anim.onfinish = done;
  anim.oncancel = done;
}

function initGlassSegments() {
  if (typeof Element === "undefined" || typeof Element.prototype.animate !== "function") return;
  document.addEventListener("click", (e) => {
    const tray = e.target?.closest?.("button")?.parentElement;
    const before = tray?.querySelector(GLASS_SEG_ACTIVE);
    if (!before || !isGlassSeg(tray) || prefersReducedMotion()) return;
    const from = before.getBoundingClientRect();
    const trayRect = tray.getBoundingClientRect();
    requestAnimationFrame(() => {
      const after = findGlassSegTray(tray, trayRect)?.querySelector(GLASS_SEG_ACTIVE);
      if (after && after !== before) slideGlassSeg(from, after);
    });
  }, true);
}
