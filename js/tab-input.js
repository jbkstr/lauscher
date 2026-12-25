// =====================================================
// GRIFFBRETT ZUM ANTIPPEN: Eingabe für Tab-Übungen, immer fünf Spalten, ohne Scrollen
// Genutzt von js/tab-place.js und js/tab-dictation.js. Der Baustein kennt keine Aufgabe: Er zeigt Markierungen und meldet nur { s, f }.
// Saiten wie in js/tablature.js: Index 0 = tiefste, gezeichnet wird die höchste oben. Auch in Urdu und Arabisch links der Sattel.
// Die Schwingung der Saiten kommt aus js/fretboard.js (createStringVibrations).
// =====================================================
"use strict";

const TAB_INPUT_COLUMNS = 5;
const TAB_INPUT_NAME_PX = 24;      // Spalte der Saitennamen, wie --tab-input-name in css/tablature.css
const TAB_INPUT_TAIL_PX = 14;      // Rest rechts vom letzten Bund, wie --tab-input-tail
const TAB_INPUT_DOT_PX = 16;       // halbe Breite eines Punkts
const TAB_INPUT_BRIDGE_PX = 70;    // Steg rechts außerhalb, damit auch die Saite hinter dem letzten Bund sichtbar schwingt
const TAB_INPUT_PULSE_MS = 360;
const TAB_INPUT_VIBE_MS = 1300;
const TAB_INPUT_ROW_PX = 34;       // Zeilenhöhe des großen Griffbretts, für die gleiche Schwingung
const TAB_INPUT_MUTE_ICON = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4l12 12m0-12L4 16"/></svg>';

// Vier umsponnene Saiten, dicker und langsamer als auf der Gitarre
const TAB_INPUT_BASS_VIBE_CFG = Object.freeze([
  { width: 3.8, maxAmp: 3.6, freq: 0.044, wound: true },
  { width: 3.3, maxAmp: 3.2, freq: 0.052, wound: true },
  { width: 2.8, maxAmp: 2.9, freq: 0.062, wound: true },
  { width: 2.4, maxAmp: 2.6, freq: 0.074, wound: true }
]);

function getTabInputFrets(from) {
  return Array.from({ length: TAB_INPUT_COLUMNS }, (_, i) => from + i);
}

function getTabInputStringConfig(instrument, s) {
  return (instrument === "bass" ? TAB_INPUT_BASS_VIBE_CFG : FB_STRING_VIBE_CFG)[s];
}

function getTabInputKey({ s, f }) {
  return `${s}-${f}`;
}

function parseTabInputKey(key) {
  const [s, f] = key.split("-").map(Number);
  return { s, f };
}

/** „Saite 4 (D), 2. Bund“: Saiten zählt man von der höchsten aus. Nennt nie den Ton. */
function getTabInputPlaceName({ s, f }, instrument) {
  const names = getTabStringNames(instrument);
  const params = { n: names.length - s, name: names[s], f };
  return f === 0
    ? tf("Saite {n} ({name}), Bund 0, leer", "String {n} ({name}), fret 0, open", params)
    : tf("Saite {n} ({name}), {f}. Bund", "String {n} ({name}), fret {f}", params);
}

/** Vorlesetext eines Felds. Tonnamen stehen nur dabei, wenn die Markierung sie auch zeigt. */
function getTabInputCellLabel(place, instrument, mark) {
  const name = getTabInputPlaceName(place, instrument);
  if (!mark || mark.kind === "set") return name;
  if (mark.kind === "mute") return tf("{label}, X, nicht gespielt", "{label}, X, not played", { label: name });
  const label = mark.text ? `${name}, ${mark.text}` : name;
  if (mark.kind === "ok") return formatEntryStatusLabel(label, "correct");
  if (mark.kind === "err") return formatEntryStatusLabel(label, "wrong");
  return mark.kind === "more" ? tf("{label}, passt auch", "{label}, fits too", { label }) : label;
}

function buildTabInputDot({ f }, mark) {
  if (!mark) return "";
  if (mark.kind === "mute") return `<span class="tab-input-dot is-mute">${TAB_INPUT_MUTE_ICON}</span>`;
  const sign = { ok: "✓", err: "✗" }[mark.kind];
  return `<span class="tab-input-dot is-${mark.kind}">${escapeHtml(mark.kind === "set" || !mark.text ? String(f) : mark.text)}${sign ? `<small aria-hidden="true">${sign}</small>` : ""}</span>`;
}

/** Trägt die Saite ein X? Dann tritt sie auf ganzer Länge zurück. */
function isTabInputStringMuted(marks, s) {
  return Object.entries(marks).some(([key, { kind }]) => kind === "mute" && parseTabInputKey(key).s === s);
}

/** Lagepunkte zwischen den Saiten: 3, 5, 7 und 9 in der Mitte, der 12. Bund doppelt */
function hasTabInputInlay({ s, f }, stringCount) {
  const middle = stringCount / 2;
  if (f === 12) return s === middle + 1 || s === middle - 1;
  return s === middle && [3, 5, 7, 9].includes(f);
}

/**
 * marks: { "Saite-Bund": { kind, text } }
 *   set = gesetzt (zeigt die Bundzahl), mute = X, diese Saite wird nicht gespielt, ok und err = gewertet, more = passt auch (Ring), show = aufgelöst
 *   text = Tonname. Ohne ihn steht auch auf gewerteten Punkten die Bundzahl.
 * hints: Felder, die die Einführung hervorhebt
 */
function buildTabInputHTML({ instrument = "guitar", from = 0, marks = {}, hints = [], label = "" }) {
  const names = getTabStringNames(instrument);
  const frets = getTabInputFrets(from);
  const rows = names.map((name, s) => {
    const { width, wound } = getTabInputStringConfig(instrument, s);
    const cells = frets.map((f, i) => {
      const place = { s, f };
      const key = getTabInputKey(place);
      const mark = marks[key];
      const classes = ["tab-input-cell", f === 0 && "is-open", hasTabInputInlay(place, names.length) && "has-inlay", hints.includes(key) && "is-hint"];
      return `<button type="button" class="${classes.filter(Boolean).join(" ")}" data-tab-cell="${key}" tabindex="${s === names.length - 1 && i === 0 ? 0 : -1}"
        aria-pressed="${Boolean(mark) && mark.kind !== "more"}" aria-label="${escapeHtml(getTabInputCellLabel(place, instrument, mark))}">${buildTabInputDot(place, mark)}</button>`;
    }).join("");
    return `<div class="tab-input-row${wound ? " is-wound" : ""}${isTabInputStringMuted(marks, s) ? " is-muted" : ""}" data-tab-input-string="${s}">
      <div class="fb-string-wire" style="height:${width}px" aria-hidden="true"></div>
      <span class="tab-input-name" aria-hidden="true">${escapeHtml(name)}</span>${cells}</div>`;
  }).reverse().join("");
  const numbers = frets.map((f, i) => `<span${i === 0 && f > 0 ? ' class="is-first"' : ""}>${f}</span>`).join("");
  return `<div class="tab-input" dir="ltr" role="group" aria-label="${escapeHtml(label)}" data-tab-input="${instrument}" data-tab-input-from="${from}" data-no-edge-back="true">
    <div class="tab-input-board">${rows}</div>
    <div class="tab-input-numbers" aria-hidden="true"><span></span>${numbers}</div>
  </div>`;
}

/** Zeichnet nur Markierungen neu. So behalten Fokus, Vorlese-Cursor und schwingende Saiten ihren Platz. */
function syncTabInput(board, { marks = {}, hints = [], label = "" }) {
  if (!board) return;
  const instrument = board.dataset.tabInput;
  board.setAttribute("aria-label", label);
  board.querySelectorAll("[data-tab-input-string]").forEach(row => row.classList.toggle("is-muted", isTabInputStringMuted(marks, Number(row.dataset.tabInputString))));
  board.querySelectorAll("[data-tab-cell]").forEach(cell => {
    const key = cell.dataset.tabCell;
    const place = parseTabInputKey(key);
    const mark = marks[key];
    cell.classList.toggle("is-hint", hints.includes(key));
    cell.setAttribute("aria-pressed", String(Boolean(mark) && mark.kind !== "more"));
    cell.setAttribute("aria-label", getTabInputCellLabel(place, instrument, mark));
    const dot = buildTabInputDot(place, mark);
    // Ein Punkt, der gerade federt, bleibt stehen
    if (cell.innerHTML.replace(" is-playing", "") !== dot) cell.innerHTML = dot;
  });
}

// ---------- Bedienung ----------

/** Ein Tab-Stopp für das ganze Griffbrett: das zuletzt benutzte Feld */
function setTabInputCurrent(board, cell) {
  board.querySelectorAll('[data-tab-cell][tabindex="0"]').forEach(el => el.setAttribute("tabindex", "-1"));
  cell.setAttribute("tabindex", "0");
}

/** Pfeile wandern, Entf leert die Saite, Ziffern setzen den Bund (nur mit eingeschalteten Tastaturkürzeln) */
function handleTabInputKey(event, board, { onTap, onClear }) {
  const cell = event.target?.closest?.("[data-tab-cell]");
  if (!cell || event.metaKey || event.ctrlKey || event.altKey) return;
  // Gehaltenes Enter setzt und löscht sonst im Wechsel
  if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  const { s, f } = parseTabInputKey(cell.dataset.tabCell);
  const from = Number(board.dataset.tabInputFrom);
  const last = from + TAB_INPUT_COLUMNS - 1;
  const cellAt = place => board.querySelector(`[data-tab-cell="${getTabInputKey(place)}"]`);
  const target = {
    ArrowLeft: () => ({ s, f: f - 1 }), ArrowRight: () => ({ s, f: f + 1 }),
    ArrowUp: () => ({ s: s + 1, f }), ArrowDown: () => ({ s: s - 1, f }),
    Home: () => ({ s, f: from }), End: () => ({ s, f: last })
  }[event.key]?.();
  if (target) {
    event.preventDefault();
    cellAt(target)?.focus({ preventScroll: true });
    return;
  }
  if (event.key === "Delete" || event.key === "Backspace") {
    event.preventDefault();
    onClear?.(s);
    return;
  }
  if (event.repeat || !/^\d$/.test(event.key) || !areKeyShortcutsEnabled()) return;
  const digitCell = cellAt({ s, f: Number(event.key) });
  if (!digitCell) return;
  event.preventDefault();
  digitCell.focus({ preventScroll: true });
  onTap({ s, f: Number(event.key) }, digitCell, event);
}

/** onTap(place, cell, event) bei jedem Tipp, onClear(s) bei Entf */
function connectTabInput(board, handlers) {
  if (!board) return;
  board.addEventListener("click", event => {
    const cell = event.target?.closest?.("[data-tab-cell]");
    if (cell) handlers.onTap(parseTabInputKey(cell.dataset.tabCell), cell, event);
  });
  board.addEventListener("focusin", event => {
    const cell = event.target?.closest?.("[data-tab-cell]");
    if (cell) setTabInputCurrent(board, cell);
  });
  board.addEventListener("keydown", event => handleTabInputKey(event, board, handlers));
}

// ---------- Saitenanschlag ----------

// Erst beim ersten Anschlag angelegt: js/fretboard.js lädt nach dieser Datei
let _tabInputVibrations = null;

const TAB_INPUT_VIBRATION_SOURCE = {
  getRow: s => document.querySelector(`#viewExercise .tab-input [data-tab-input-string="${s}"]`),
  getConfig: s => getTabInputStringConfig(document.querySelector("#viewExercise .tab-input")?.dataset.tabInput, s),
  getGeometry(row, fret) {
    const from = Number(row.closest(".tab-input").dataset.tabInputFrom);
    const width = row.clientWidth - TAB_INPUT_NAME_PX;
    const height = row.clientHeight;
    const column = (width - TAB_INPUT_TAIL_PX) / TAB_INPUT_COLUMNS;
    // Leer schwingt die Saite ab dem Sattel, gegriffen ab dem Finger
    const startX = fret === 0 ? column : (fret - from + 0.5) * column + TAB_INPUT_DOT_PX;
    return { width, height, startX, bridgeX: width + TAB_INPUT_BRIDGE_PX, ampScale: height / TAB_INPUT_ROW_PX };
  }
};

/** Saite schwingt, der Punkt darauf federt kurz, wie im Griffbrett unter „Werkzeuge“ */
function pluckTabInput({ s, f }, durationMs = TAB_INPUT_VIBE_MS) {
  const dot = document.querySelector(`#viewExercise .tab-input [data-tab-cell="${getTabInputKey({ s, f })}"] .tab-input-dot`);
  _tabInputVibrations ||= createStringVibrations(TAB_INPUT_VIBRATION_SOURCE);
  _tabInputVibrations.pluck(s, f, durationMs);
  if (!dot) return;
  dot.classList.add("is-playing");
  setTimeout(() => dot.classList.remove("is-playing"), TAB_INPUT_PULSE_MS);
}

/** Alle Saiten sofort still, etwa wenn eine ein X bekommt */
function dampTabInput() {
  audioEngine.stopPlayback();
  _tabInputVibrations?.stop();
}
