/** Lauscher • Gemeinsames der Noten-Editoren (Diktate): Tasten, Auswahl per Pfeil, ✓/✗-Marken, Takte bearbeiten und Wiedergabe. */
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

// ---------- Takte bearbeiten ----------

// Klänge eines Takts aus der ganzen Folge, in Ticks ab Taktbeginn. tiedIn/tiedOut: klingt über den Taktstrich herein/hinaus
function sliceEntrySpansForBar(allSpans, barIdx, barTicks) {
  const bStart = barIdx * barTicks;
  const bEnd = bStart + barTicks;
  const segs = [];
  for (const sp of Array.from(allSpans || [])) {
    if (sp.end <= bStart || sp.start >= bEnd) continue;
    segs.push({
      ...sp,
      start: Math.max(0, sp.start - bStart),
      end: Math.min(barTicks, sp.end - bStart),
      tiedIn: sp.start < bStart,
      tiedOut: sp.end > bEnd
    });
  }
  return segs;
}

/**
 * Bearbeiten eines Takts, gleich in allen Takt-Editoren. Der Editor liefert:
 * refresh(ex) zeichnet nach einer Änderung neu, showNotice(ex) nach einem Hinweis, showFull(ex) nach „Takt voll“,
 * pushUndo(ex) merkt den Stand, clearFeedback(ex) löscht alte Hinweise und Marken.
 */
function createBarEntryEditor({ refresh, showNotice, showFull = showNotice, pushUndo, clearFeedback }) {
  // Eingabe geht nicht: Hinweis statt Fehlwertung
  function refuse(ex, notice, show = showNotice) {
    ex.inputNotice = notice;
    if (state.currentExercise === ex) {
      show(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }

  // change() ändert den Entwurf, describe() liefert die Ansage und läuft erst nach dem Zeichnen
  function edit(ex, change, describe) {
    pushUndo(ex);
    clearFeedback(ex);
    change();
    if (state.currentExercise === ex) {
      refresh(ex);
      announceForScreenReader(describe());
    }
    return true;
  }

  // formatTooLong(taktnummer, rest) nur, wenn der Satz vom üblichen abweicht (Triole)
  function hasRoom(ex, ticks, formatTooLong = null) {
    const rem = ex.barTicks - getRhythmBarTotalTicks(ex.draftBars[ex.activeBar]);
    if (ticks <= rem) return true;
    const n = ex.activeBar + 1;
    if (rem <= 0) return refuse(ex, tf("Takt {n} ist bereits voll.", "Bar {n} is already full.", { n }), showFull);
    const free = formatRhythmTicksAsBeats(rem, ex.ticksPerBeat);
    return refuse(ex, formatTooLong
      ? formatTooLong(n, free)
      : tf("Passt nicht mehr in Takt {n} (noch {rem} frei).", "Does not fit in bar {n} ({rem} left).", { n, rem: free }), showFull);
  }

  function toggleTie(ex, selected, index = ex.selectedEventIndex) {
    if (!selected || selected.kind !== "note") return refuse(ex, tr("Wähle zuerst eine Note.", "Select a note first."));
    return edit(ex, () => {
      selected.tiedToNext = !selected.tiedToNext;
      ex.selectedEventIndex = index;
    }, () => (selected.tiedToNext ? tr("Haltebogen gesetzt", "Tie added") : tr("Haltebogen entfernt", "Tie removed")));
  }

  return { refuse, edit, hasRoom, toggleTie };
}

function clampEntryStaffStep(step) {
  return Math.max(-4, Math.min(12, step));
}

/**
 * Takt-Editor mit Tonhöhen (Melodie- und Jazz-Diktat). Zusätzlich zu createBarEntryEditor liefert der Editor:
 * getSelected(ex) → { bar, index, event }, resolveBar(ex, bar) → Noten mit Namen, startStep(ex) → Höhe ohne Cursor,
 * defaultNote: Notenwert ohne Auswahl, extraFields: weitere Felder neuer Einträge.
 */
function createPitchEntryEditor({ getSelected, resolveBar, startStep, defaultNote, extraFields = {}, ...base }) {
  const editor = createBarEntryEditor(base);
  const noteName = (ex, bar, index) => resolveBar(ex, bar)[index]?.note?.displayName || "";

  function append(ex, kind, staffStep, options = {}) {
    const isNote = kind === "note";
    const value = options.base || ex.selectedValue || (isNote ? defaultNote : "quarter");
    const dotted = options.dotted != null ? Boolean(options.dotted) : Boolean(ex.dottedMode);
    const ticks = getMelodyDictSelectedTicks(ex, { base: value, dotted });
    if (!ticks || !editor.hasRoom(ex, ticks)) return false;
    const bar = ex.draftBars[ex.activeBar];
    const step = isNote ? clampEntryStaffStep(Math.round(Number(staffStep) || 0)) : null;
    return editor.edit(ex, () => {
      bar.push({
        kind,
        base: value,
        dotted,
        ticks,
        tiedToNext: false,
        staffStep: step,
        sign: isNote ? options.sign ?? 0 : 0,
        accidental: null,
        ...extraFields
      });
      ex.selectedEventIndex = bar.length - 1;
      if (isNote) ex.cursorStep = step;
      if (dotted && options.dotted == null) ex.dottedMode = false;
    }, () => (isNote ? noteName(ex, bar, bar.length - 1) : tr("Pause", "Rest")) + " · " + getRhythmBarStatusText(ex, ex.activeBar));
  }

  // Ohne ausgewählte Note (leerer Takt oder Pause) entsteht eine neue auf der angepassten Höhe
  function nudge(ex, delta) {
    const { bar, index, event: selected } = getSelected(ex);
    if (!selected || selected.kind !== "note") {
      return append(ex, "note", clampEntryStaffStep((ex.cursorStep ?? startStep(ex)) + (bar.length ? delta : 0)));
    }
    const next = clampEntryStaffStep(selected.staffStep + delta);
    if (next === selected.staffStep) return false;
    return editor.edit(ex, () => {
      selected.staffStep = next;
      ex.selectedEventIndex = index;
      ex.cursorStep = next;
    }, () => noteName(ex, bar, index));
  }

  function toggleAccidental(ex, sign) {
    const { bar, index, event: selected } = getSelected(ex);
    if (!selected || selected.kind !== "note") {
      return editor.refuse(ex, tr("Setze zuerst eine Note, um ihr ein Vorzeichen zu geben.", "Place a note first to add an accidental."));
    }
    return editor.edit(ex, () => {
      selected.sign = selected.sign === sign ? 0 : sign;
      ex.selectedEventIndex = index;
    }, () => noteName(ex, bar, index));
  }

  function selectBar(ex, barIdx) {
    const next = Math.max(0, Math.min(ex.targetBars.length - 1, Number(barIdx) || 0));
    if (next === ex.activeBar) return false;
    ex.activeBar = next;
    const bar = ex.draftBars[next] || [];
    ex.selectedEventIndex = bar.length ? bar.length - 1 : null;
    ex.inputNotice = "";
    const lastNote = [...bar].reverse().find(ev => ev.kind === "note");
    if (lastNote && lastNote.staffStep != null) ex.cursorStep = lastNote.staffStep;
    if (state.currentExercise === ex) {
      base.refresh(ex);
      announceForScreenReader(getMelodyDictBarLabel(ex, next));
    }
    return true;
  }

  function toggleSelectedTie(ex) {
    const { index, event } = getSelected(ex);
    return editor.toggleTie(ex, event, index);
  }

  return { ...editor, append, nudge, toggleAccidental, toggleSelectedTie, selectBar };
}

// ---------- Tasten unter dem Notenbild ----------

function createEntryRow(className, label) {
  const row = document.createElement("div");
  row.className = className;
  row.dir = "ltr";
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", label);
  return row;
}

// Symboltaste. dataKey/key: data-Attribut für Tests und Fokus, pressed nur bei Umschaltern
function addEntryButton(row, { dataKey, key, icon, label, action, pressed = null, disabled = false }) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn-tool";
  btn.dataset[dataKey] = key;
  btn.innerHTML = icon;
  btn.setAttribute("aria-label", label);
  btn.title = label;
  if (pressed !== null) btn.setAttribute("aria-pressed", String(Boolean(pressed)));
  btn.disabled = disabled;
  btn.addEventListener("click", action);
  row.appendChild(btn);
  return btn;
}

/** Notenwerte in Diktaten mit Tonhöhe: + Note, Halbe, Viertel, Achtel, Punkt, Pause, Haltebogen. note: markierte Note oder null */
function buildEntryValueRow({ className = "", resolved, note, selectedValue, dotted, onNote, onValue, onDot, onRest, onTie }) {
  const row = createEntryRow(`entry-controls melody-dict-values${className}`, tr("Notenwerte, Pause und Haltebogen", "Note values, rest and tie"));
  const add = (key, icon, label, action, pressed = null, disabled = false) =>
    addEntryButton(row, { dataKey: "melodyVal", key, icon, label, action, pressed, disabled: resolved || disabled });
  add("add-note", getMelodyDictAddIconSVG(), tr("Note einfügen", "Insert note"), onNote);
  add("half", getRhythmValueIconSVG("half"), tr("Halbe Note wählen", "Select half note"), () => onValue("half"), selectedValue === "half");
  add("quarter", getRhythmValueIconSVG("quarter"), tr("Viertelnote wählen", "Select quarter note"), () => onValue("quarter"), selectedValue === "quarter");
  add("eighth", getRhythmValueIconSVG("eighth"), tr("Achtelnote wählen", "Select eighth note"), () => onValue("eighth"), selectedValue === "eighth");
  add("dot", getRhythmModIconSVG("dot"), tr("Punktierung umschalten", "Toggle dotted value"), onDot, Boolean(dotted));
  add("rest", getRhythmModIconSVG("rest"), tr("Pause einfügen", "Insert rest"), onRest);
  add("tie", getRhythmModIconSVG("tie"), tr("Haltebogen an markierter Note", "Tie selected note"), onTie, Boolean(note?.tiedToNext), !note);
  return row;
}

/** Tonhöhe und Korrektur: ↓, ↑, ♯, ♭, ♮, Rückgängig, Löschen. note: markierte Note oder null */
function buildEntryPitchRow({ className = "", resolved, note, canUndo, canDelete, deleteLabel = null, onNudge, onSign, onUndo, onDelete }) {
  const row = createEntryRow(`entry-controls melody-dict-pitch${className}`, tr("Tonhöhe, Vorzeichen und Korrektur", "Pitch, accidentals and edit"));
  const add = (key, icon, label, action, pressed = null, disabled = false) =>
    addEntryButton(row, { dataKey: "melodyPitch", key, icon, label, action, pressed, disabled: resolved || disabled });
  const addSign = (key, sign, label) =>
    add(key, getLauscherIconSVG(`entry-${key}`, { size: 22 }), label, () => onSign(sign), note?.sign === sign, !note);
  add("down", getLauscherIconSVG("entry-down", { size: 22 }), tr("Tonhöhe tiefer", "Pitch down"), () => onNudge(-1));
  add("up", getLauscherIconSVG("entry-up", { size: 22 }), tr("Tonhöhe höher", "Pitch up"), () => onNudge(1));
  addSign("sharp", 1, tr("Kreuz", "Sharp"));
  addSign("flat", -1, tr("Be", "Flat"));
  addSign("natural", "nat", tr("Auflösungszeichen", "Natural"));
  add("undo", getRhythmModIconSVG("undo"), tr("Rückgängig", "Undo"), onUndo, null, !canUndo);
  add("delete", getRhythmModIconSVG("delete"), deleteLabel || tr("Markiertes Element löschen", "Delete selected item"), onDelete, null, !canDelete);
  return row;
}

/** Takt-Auswahl in der Fußzeile: voller Takt gefüllt, unvollständige und geprüfte Takte markiert */
function buildEntryBarSlots(ex, { dataKey, getStatus, getLabel, onSelect }) {
  const slots = createEntryRow("entry-slots", tr("Takt auswählen", "Select bar"));
  const invalidSet = new Set((ex.invalidBars || []).map(item => item.bar));
  ex.targetBars.forEach((_, idx) => {
    const full = getRhythmBarTotalTicks(ex.draftBars[idx]) === ex.barTicks;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-tool" + (full ? " is-filled" : "") + (invalidSet.has(idx) ? " is-invalid" : "") + getEntryStatusClass(getStatus(ex, idx));
    btn.dataset[dataKey] = String(idx);
    btn.textContent = String(idx + 1);
    btn.setAttribute("aria-pressed", String(ex.activeBar === idx));
    btn.setAttribute("aria-label", getLabel(ex, idx));
    btn.addEventListener("click", () => onSelect(ex, idx));
    slots.appendChild(btn);
  });
  return slots;
}

// „Prüfen“, nach der Lösung „Weiter“
function buildEntryCheckButton(resolved, action) {
  const check = document.createElement("button");
  check.type = "button";
  check.className = "btn-primary-action";
  check.dataset.entryCheck = "1";
  check.textContent = resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.addEventListener("click", action);
  return check;
}

// ---------- Wiedergabe im Editor ----------

// Einzelnen Takt der Aufgabe hören. play: Wiedergabe der Übungsart ({ ex, currentId, singleIndex })
function playEntrySingleBar(ex, barIdx, play) {
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  const idx = typeof barIdx === "number" ? barIdx : ex.activeBar;
  if (idx < 0 || idx >= ex.targetBars.length) return;
  if (typeof _playRequestGen === "number") ++_playRequestGen;
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  play({ ex, currentId: audioEngine.playbackId, singleIndex: idx });
}

// Antwort des Mixers nach dem Start: Hinweis bei fehlendem Akkordinstrument oder stummem Ton, sonst Anzeige der gehörten Stimme
function applyDictationPlaybackStatus(ex, status, modeLabel, { sync, redraw }) {
  if (!ex) return;
  if (status === "needs-chord-stem" || status === "muted") {
    ex.mixWarning = status;
    sync(ex);
    announceForScreenReader(status === "muted"
      ? tr("Der Ton ist stummgeschaltet.", "Audio is muted.")
      : tr("Im Mixer ist nur der Bass aktiv. Bitte ein Akkordinstrument dazuschalten.",
        "Only bass is active in the mixer. Please enable a chord instrument."));
    return;
  }
  ex.mixWarning = null;
  ex.activePlaybackView = modeLabel;
  if (state.currentExercise === ex) redraw(ex);
}

// Akkordfolgen brauchen Ton und ein Akkordinstrument. Sonst steht der Grund auf der Bühne (ex.mixWarning)
function isChordMixReady(ex, sync) {
  const status = state.master.muted || !state.master.volume ? "muted" : audioEngine.getVoiceDictationMixStatus();
  if (status === "ready" && !ex.mixWarning) return true;
  ex.mixWarning = status === "ready" ? "" : status === "muted"
    ? tr("Schalte den Ton ein.", "Unmute the sound.")
    : tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer.");
  stopPlayback({ preserveStage: true });
  sync(ex);
  if (ex.mixWarning) announceForScreenReader(ex.mixWarning);
  return !ex.mixWarning;
}
