/** Lauscher • Akkorde in enger Lage schreiben. */
"use strict";

function chordEntryTitle() {
  return tr("Akkorde bilden", "Writing chords");
}

function chordEntryHint() {
  return tr("Setze die fehlenden Töne über dem Bass in enger Lage. Zum Ändern wähle unten einen Ton.",
    "Add the missing notes in close position above the bass. Select a note below to edit it.");
}

function chordEntryLevelLabel(level) {
  switch (level) {
    case 1: return tr("Dur & Moll", "Major & Minor");
    case 2: return ["dim", "aug"].map(k => getLocalizedChordDef(k).short).join(" · ");
    case 3: return tr("Umkehrungen", "Inversions");
    case 4: return tr("Septakkorde", "Seventh chords");
    case 5: return tr("Septakkorde", "Seventh chords") + " · " + tr("Umkehrungen", "Inversions");
  }
}

function chordEntryPool(level) {
  if (level === 1) return ["maj", "min"];
  if (level === 2) return ["dim", "aug"];
  if (level === 3) return ["maj", "min", "dim", "aug"];
  return NOTATION_CHORD_QUALITY_ORDER.filter(key => NOTATION_CHORD_SPECS[key].isSeventh);
}

// Vom Basston aus ergibt sich für jeden weiteren Buchstaben genau eine
// Position innerhalb der Oktave. Die Schreibweise liefert der Lesekatalog.
function chordEntryTones(spelled, inversion, clef, sig, bassStep) {
  const bass = spelled.toneSpecs[inversion];
  return spelled.toneSpecs.map(tone => {
    const distance = (tone.deg - bass.deg + 7) % 7;
    return getNotationNoteFromStaffStep(clef, bassStep + distance, tone.acc, sig);
  }).sort((a, b) => a.staffStep - b.staffStep);
}

function populateChordEntry(ex) {
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const { level, keySignatureId: sig } = ex;
  const pool = chordEntryPool(level);
  const key = pickTargetKeyWithSessionReview(ex.type, pool, ex.reviewKey);
  const clef = level < 3 ? "treble" : pick(["treble", "bass"]);
  const inversion = level === 3 ? pick([1, 2]) : level === 5 ? pick([1, 2, 3]) : 0;
  const roots = NOTATION_LETTERS.map(letter => spellNotationChord(letter, getKeySignatureAccidentalForLetter(sig, letter), key))
    .filter(Boolean);
  // Bei vielen ♭ kann jeder leitereigene Grundton ein Doppelzeichen erfordern.
  const spelled = pick(roots.length ? roots : NOTATION_LETTERS.map(l => spellNotationChord(l, 0, key)).filter(Boolean));
  const bass = spelled.toneSpecs[inversion];
  const steps = findNotationStaffStepsForLetter(clef, bass.letterIdx, -2, level >= 3 ? 5 : 6);
  const tones = chordEntryTones(spelled, inversion, clef, sig, pick(steps));
  ex.targetItem = { key, tones, inversion, clefId: clef, keySignatureId: sig,
    rootLetter: spelled.letter, rootAcc: spelled.acc, playNotes: tones.map(n => n.noteName) };
  resetNotationEntry(ex);
}

function resetChordDraft(ex) {
  ex.entrySlots = ex.targetItem.tones.slice(1).map(() => ({ step: null, sign: 0 }));
  ex.entryIndex = 0;
  ex.replaceEntry = false;
}

function updateChordEntryQueue(ex) {
  const t = ex.targetItem;
  const bass = t.tones[0];
  const symbol = formatNotationChordSymbol(t.rootLetter, t.rootAcc, t.key);
  t.displayName = symbol + " · " + getLocalizedChordDef(t.key).short;
  ex.entrySlots.forEach(slot => {
    slot.note = slot.step == null ? null : notationEntryNote(t.clefId, t.keySignatureId, slot.step, slot.sign);
  });
  const active = ex.entrySlots[ex.entryIndex];
  ex.entryStep = active.step;
  ex.entrySign = ex.entryResult ? t.tones[1].shownAccidental : active.sign;
  ex.entryNote = active.note;
  const chordTones = [bass];
  for (const slot of [active, ...ex.entrySlots.filter(s => s !== active)]) {
    if (!slot.note || chordTones.some(n => n.staffStep === slot.step)) continue;
    chordTones.push({ ...slot.note, entryDraft: true, entryActive: slot === active });
  }
  ex.notationQueue = [{ ...bass, isChord: true, chordTones: ex.entryResult ? t.tones : chordTones }];
}

function evaluateChordEntry(tones, slots) {
  const notes = slots.map(slot => slot.note).filter(Boolean);
  const seen = new Set([tones[0].midi]);
  for (const n of notes) {
    if (seen.has(n.midi)) return { result: "duplicate", note: n };
    seen.add(n.midi);
  }
  for (const expected of tones.slice(1)) {
    if (notes.some(n => n.staffStep === expected.staffStep && n.midi === expected.midi)) continue;
    if (notes.some(n => n.midi === expected.midi)) return { result: "enharmonic" };
    if (notes.some(n => n.staffStep === expected.staffStep)) return { result: "accidental" };
    return { result: "missing", note: expected };
  }
  const redundant = notes.some(n => tones.find(t => t.staffStep === n.staffStep).shownAccidental !== n.shownAccidental);
  return { result: redundant ? "redundant" : "correct" };
}

function selectChordEntrySlot(ex, index) {
  if (state.currentExercise !== ex || ex.entryResult) return;
  ex.entryIndex = index;
  const slot = ex.entrySlots[index];
  changeNotationEntry(ex, slot.step, slot.sign);
  ex.replaceEntry = Boolean(slot.note);
}

function createChordEntrySlots(ex) {
  const group = document.createElement("div");
  group.className = "entry-slots";
  group.dir = "ltr";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", notationBuildPrompt(ex));
  ex.entrySlots.forEach((slot, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn-tool";
    button.dataset.entrySlot = String(i);
    button.addEventListener("click", () => selectChordEntrySlot(ex, i));
    group.appendChild(button);
  });
  return group;
}

function syncChordEntrySlots(ex, grid) {
  grid.querySelectorAll("[data-entry-slot]").forEach(btn => {
    const i = Number(btn.dataset.entrySlot);
    const note = ex.entrySlots[i].note;
    const label = tf("Ton {n}", "Note {n}", { n: i + 1 });
    btn.textContent = note?.displayName || String(i + 1);
    btn.setAttribute("aria-label", label + " · " + (note?.displayName || tr("Note setzen", "Place a note")));
    btn.setAttribute("aria-pressed", String(ex.entryIndex === i));
  });
}
