/** Lauscher • Gemeinsames der Noten-Editoren (Diktate): Tasten, Auswahl per Pfeil, ✓/✗-Marken und Ansagen. */
"use strict";

// Kantenlänge der Marke neben der Taktnummer (SVG-Einheiten)
const ENTRY_MARK_SIZE = 11;

/**
 * Nächstes Element links oder rechts von der Auswahl. Am Taktende geht es in den Nachbartakt, nach dem letzten Takt
 * wieder von vorn. event ist null, wenn der Zieltakt leer ist: Dann wird nur der Takt gewählt.
 */
function stepEntrySelection(bars, barIdx, eventIdx, dir) {
  const length = bars[barIdx]?.length || 0;
  const next = (Number.isInteger(eventIdx) ? eventIdx : -1) + dir;
  if (length && next >= 0 && next < length) return { bar: barIdx, event: next };
  const bar = (barIdx + dir + bars.length) % bars.length;
  const count = bars[bar]?.length || 0;
  return { bar, event: count ? (dir > 0 ? 0 : count - 1) : null };
}

/**
 * Tasten eines Editors. Strg/Cmd+Z nimmt zurück, alle anderen Kombinationen mit Strg, Cmd oder Alt bleiben beim Browser
 * (Cmd+← blättert zurück, Strg+V fügt ein). step(dir, target), nudge(dir), remove(), undo(), extra(key) → true, wenn verbraucht.
 */
function createEntryKeyHandler({ step, remove, undo, nudge = null, extra = null }) {
  return ev => {
    const key = String(ev.key || "");
    if (isEntryUndoKey(ev)) {
      ev.preventDefault();
      undo();
      return;
    }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (key === "ArrowLeft" || key === "ArrowRight") {
      ev.preventDefault();
      step(key === "ArrowRight" ? 1 : -1, ev.target);
    } else if (nudge && (key === "ArrowUp" || key === "ArrowDown")) {
      ev.preventDefault();
      nudge(key === "ArrowUp" ? 1 : -1);
    } else if (key === "Backspace" || key === "Delete") {
      ev.preventDefault();
      remove();
    } else if (extra?.(key.toLowerCase())) {
      ev.preventDefault();
    }
  };
}

function isEntryUndoKey(ev) {
  return Boolean(ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey && String(ev.key || "").toLowerCase() === "z";
}

// Zustand in den zugänglichen Namen statt aria-invalid (für Knöpfe nicht vorgesehen). status: "correct" | "wrong" | ""
function formatEntryStatusLabel(label, status) {
  if (status === "wrong") return tf("{label}, falsch", "{label}, incorrect", { label });
  if (status === "correct") return tf("{label}, richtig", "{label}, correct", { label });
  return label;
}

// Klasse für die ✓/✗-Marke eines Knopfs (.entry-status-btn in css/exercise-fit-touch.css)
function getEntryStatusClass(status) {
  return status ? ` entry-status-btn is-${status}` : "";
}

// „Viertel, 2 von 4 · Takt 1, falsch“: ohne die Stelle klängen gleiche Noten hintereinander gleich
function formatEntrySelectionLabel(label, index, count, barLabel) {
  return [tf("{label}, {i} von {n}", "{label}, {i} of {n}", { label, i: index + 1, n: count }), barLabel].filter(Boolean).join(" · ");
}

function formatEntryWrongBars(wrongBars) {
  return wrongBars.length === 1
    ? tf("Prüfe Takt {n}", "Check bar {n}", { n: wrongBars[0] + 1 })
    : tf("Prüfe Takte {bars}", "Check bars {bars}", { bars: wrongBars.map(i => i + 1).join(", ") });
}

// ✓ oder ✗ als Pfad (nicht jede Schrift hat die Zeichen). x: linke Kante, y: Grundlinie der Zahl daneben
function buildEntryStatusMarkSVG(status, x, y, size = ENTRY_MARK_SIZE) {
  if (!status) return "";
  const p = (dx, dy) => `${(x + dx * size).toFixed(1)} ${(y - dy * size).toFixed(1)}`;
  const d = status === "correct"
    ? `M${p(0, 0.45)} L${p(0.36, 0.06)} L${p(1, 0.92)}`
    : `M${p(0.08, 0.9)} L${p(0.92, 0.06)} M${p(0.92, 0.9)} L${p(0.08, 0.06)}`;
  return `<path class="entry-status-mark is-${status}" d="${d}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}
