/** Lauscher • Bewegung der Glas-Elemente: Füllstand der Regler (--range-fill, 0…1) und Zustand beim Ziehen (.is-dragging),
 *  Höhe der Kopfzeile für den weichen Auslauf (--head-h), gleitende Pille der Umschalter.
 *  Aussehen: css/exercise-fit-touch.css, letzte Abschnitte. */
"use strict";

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
  const measure = () => {
    const height = bar.getBoundingClientRect().height + (parseFloat(getComputedStyle(bar).marginBottom) || 0);
    if (!height || Math.abs(height - last) < 0.1) return;
    last = height;
    shell.style.setProperty("--head-h", `${height.toFixed(2)}px`);
    shell.classList.add("has-head-fade");
  };
  new ResizeObserver(measure).observe(bar);
  window.addEventListener("resize", measure, { passive: true });
  measure();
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
    btn.classList.remove("is-seg-sliding");
  };
  const anim = ghost.animate([
    { transform: `translateX(${dx}px) scale(${ratio}, 1)` },
    { transform: `translateX(${dx * 0.3}px) scale(${1 + (ratio - 1) * 0.3 + 0.05}, 1.12)`, offset: 0.45 },
    { transform: "none" }
  ], { duration: 360, easing: "cubic-bezier(0.3, 0.1, 0.2, 1)" });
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
