/** Lauscher • Regler im Glas-Stil: Füllstand der Spur (--range-fill, 0…1) und Zustand beim Ziehen (.is-dragging).
 *  Aussehen: css/exercise-fit-touch.css, Abschnitt „GLAS-KNÖPFE, REGLER & SCHALTER“. */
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
