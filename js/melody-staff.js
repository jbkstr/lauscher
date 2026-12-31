// Melodie und Solfège im Notensystem: Tonnamen, Schlüssel, Notenbild und Rhythmus-Auswahl
"use strict";

// ---------- MELODIE IM NOTENSYSTEM ----------
// Die Aufgabe steht als echtes Notensystem (Schlüssel, Tonart, Taktart, Taktstriche) im oberen Modul.
// Ungelöste Töne verraten keine Tonhöhe: Sie stehen als Rhythmus-Notenköpfe (Schrägstrich) auf der
// Mittellinie – im Diktat sogar ohne Hals, bis der Notenwert gelöst ist. Erst gelöste Töne rücken an
// ihre echte Position, darunter erscheint die Solfège-Silbe.
const MELODY_DEGREE_INDEX = { Do_low: 0, Re: 1, Mi: 2, Me: 2, Fa: 3, Sol: 4, La: 5, Le: 5, Ti: 6, Te: 6, Do_high: 7 };
const MELODY_SYLLABLE_DEGREE = { Do: 0, Re: 1, Mi: 2, Me: 2, Fa: 3, Sol: 4, So: 4, La: 5, Le: 5, Ti: 6, Te: 6, Si: 6 };
const MELODY_STAFF_WIDTH = 360;

// Generalvorzeichen der Dur-Parallele. Die Grundtöne Db/Ab heißen in Moll cis/gis.
const MELODY_MINOR_SIGNATURES = {
  C: "Eb", G: "Bb", D: "F", A: "none", E: "G", B: "D",
  "F#": "A", Db: "E", Ab: "B", Eb: "Gb", Bb: "Db", F: "Ab"
};

function getMelodyNotationKey(ex) {
  const key = ex.keyCode || "C";
  if (ex.tonality !== "minor") return { keySig: normalizeNotationKeySigId(key), tonicLetter: key[0] };
  const keySig = MELODY_MINOR_SIGNATURES[key] || "none";
  return { keySig, tonicLetter: notationKeyTonic(keySig, true).letter };
}

// Stufe bestimmt den Buchstaben, die klingende Tonhöhe das Versetzungszeichen.
function spellMelodyPitch(midi, degreeIdx, notationKey, clefId = "treble") {
  const { keySig, tonicLetter } = notationKey;
  let letter;
  let acc;
  if (Number.isFinite(degreeIdx) && NOTATION_LETTERS.includes(tonicLetter)) {
    letter = NOTATION_LETTERS[(NOTATION_LETTERS.indexOf(tonicLetter) + degreeIdx) % 7];
    acc = normalizePitchClass(midi - NOTATION_LETTER_PC[letter] + 6) - 6;
  } else {
    const pc = ((midi % 12) + 12) % 12;
    const natural = NOTATION_LETTERS.find(l => NOTATION_LETTER_PC[l] === pc);
    if (natural) {
      letter = natural;
      acc = 0;
    } else {
      const flatKey = getKeySignatureDef(keySig).type === "flat";
      letter = NOTATION_LETTERS.find(l => NOTATION_LETTER_PC[l] === (flatKey ? (pc + 1) % 12 : (pc + 11) % 12));
      acc = flatKey ? -1 : 1;
    }
  }
  const octave = Math.round((midi - acc - NOTATION_LETTER_PC[letter]) / 12) - 1;
  const clef = NOTATION_CLEFS[clefId] || NOTATION_CLEFS.treble;
  const diatonicIndex = octave * 7 + NOTATION_LETTERS.indexOf(letter);
  const staffStep = clef.anchorStep + (diatonicIndex - clef.anchorDiatonicIndex);
  const keyAcc = getKeySignatureAccidentalForLetter(keySig, letter);
  const shownAccidental = acc === keyAcc ? 0 : acc === 2 ? "double-sharp" : acc || "nat";
  return { staffStep, letter, octave, accidental: acc, shownAccidental, ledgerCount: getLedgerLinesForStep(staffStep).length };
}

/** Tonname in der Tonart der Aufgabe, geschrieben wie im Notensystem: Re in h-Moll ist Cis, der Leitton in gis-Moll Fisis. */
function getKeyNoteName(ex, midi, degreeIdx, withOctave = false) {
  const { letter } = spellMelodyPitch(midi, degreeIdx, getMelodyNotationKey(ex));
  return spellMidiOnLetter(midi, SPELLED_NOTE_LETTERS.indexOf(letter), withOctave);
}

// Violin- oder Bassschlüssel – je nachdem, wo die Melodie mit weniger Hilfslinien auskommt
function pickMelodyClef(ex) {
  const slots = ex?.melodySlots || [];
  if (!slots.length) return "treble";
  const notationKey = getMelodyNotationKey(ex);
  const worst = (clefId) => Math.max(...slots.map(sl => {
    const it = spellMelodyPitch(sl.playedMidi, MELODY_DEGREE_INDEX[sl.key], notationKey, clefId);
    const rawStep = it.staffStep;
    return it.ledgerCount + ((rawStep <= -7 || rawStep >= 15) ? 9 : 0);
  }));
  return worst("bass") < worst("treble") ? "bass" : "treble";
}

// Was zeigt ein Ton gerade? (Übung, Prüfung blind/mit Feedback)
function getMelodySlotView(ex, slot, idx) {
  const isDictation = ex.melodyStyle === "dictation";
  const exam = state.exam?.active ? state.exam : null;
  const isCurrent = !state.melodyCompleted && idx === (ex.melodyStep || 0);
  const octaveShift = (Number(slot.playedMidi) || 0) - (Number(slot.midi) || 0);
  const view = { midi: null, degree: null, rhythmKey: null, tone: "pending", label: "" };

  if (exam) {
    const chosenDegree = MELODY_SYLLABLE_DEGREE[slot.examChosenSyllable || slot.examPendingSyllable];
    if (slot.examAnswered && exam.feedbackMode === "blind") {
      if (Number.isFinite(slot.examPendingMidi)) {
        view.midi = slot.examPendingMidi + octaveShift;
        view.degree = chosenDegree;
      }
      view.rhythmKey = slot.examChosenRhythm || slot.rhythmKey;
      view.tone = "recorded";
      view.label = getSolfegeDisplayLabel(slot.examChosenSyllable || "?");
    } else if (slot.examAnswered) {
      view.midi = slot.playedMidi;
      view.degree = MELODY_DEGREE_INDEX[slot.key];
      view.rhythmKey = slot.rhythmKey;
      view.tone = slot.examCorrect ? "solved" : "wrong";
      view.label = getSolfegeDisplayLabel(slot.syllable);
    } else {
      if (Number.isFinite(slot.examPendingMidi)) {
        view.midi = slot.examPendingMidi + octaveShift;
        view.degree = chosenDegree;
        view.label = getSolfegeDisplayLabel(slot.examPendingSyllable);
      }
      view.rhythmKey = isDictation ? (slot.examPendingRhythm || null) : slot.rhythmKey;
      view.tone = isCurrent ? "current" : "pending";
    }
    return view;
  }

  if (slot.pitchSolved || slot.solved) {
    view.midi = slot.playedMidi;
    view.degree = MELODY_DEGREE_INDEX[slot.key];
    view.label = getSolfegeDisplayLabel(slot.syllable);
  }
  if (!isDictation || slot.rhythmSolved || slot.solved) view.rhythmKey = slot.rhythmKey;
  view.tone = slot.solved ? "solved" : (isCurrent ? "current" : "pending");
  return view;
}

function buildMelodyRestGlyphSVG(beats, x) {
  if (beats >= 2) {
    return `<rect x="${(x - 7).toFixed(1)}" y="82" width="14" height="6" fill="currentColor"/>`;
  }
  if (beats <= 0.5) {
    return `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="${(x - 3).toFixed(1)}" cy="82" r="2.4" fill="currentColor" stroke="none"/>
      <path d="M${(x - 3).toFixed(1)} 83.5 C${(x + 0.5).toFixed(1)} 84.5, ${(x + 3).toFixed(1)} 83, ${(x + 4).toFixed(1)} 80 L${(x - 1).toFixed(1)} 99"/>
    </g>`;
  }
  return `<path d="M${(x - 2.5).toFixed(1)} 74 L${(x + 3.5).toFixed(1)} 81.5 L${(x - 2).toFixed(1)} 88 L${(x + 3.5).toFixed(1)} 95 C${(x - 2.5).toFixed(1)} 93.5, ${(x - 4).toFixed(1)} 98.5, ${(x + 0.5).toFixed(1)} 102.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// Ein Ton: Notenkopf (oval an echter Höhe oder Schrägstrich auf der Mittellinie), Hals, Fähnchen, Punkt
function buildMelodyNoteGlyphSVG(view, x, clefId, notationKey, opts = {}) {
  const pitchKnown = Number.isFinite(view.midi);
  const item = view.note || (pitchKnown ? spellMelodyPitch(view.midi, view.degree, notationKey, clefId) : null);
  const step = item ? item.staffStep : 4;
  const y = notationStepToY(step);
  const rk = view.rhythmKey;
  const hollow = rk === "half";
  let html = "";
  let minY = y - 7;
  let maxY = y + 7;

  if (item) {
    getLedgerLinesForStep(step).forEach(ls => {
      const ly = notationStepToY(ls);
      html += `<line class="notation-ledger-line" x1="${(x - 12).toFixed(1)}" y1="${ly}" x2="${(x + 12).toFixed(1)}" y2="${ly}"/>`;
    });
    if (item.shownAccidental) {
      html += getNotationAccidentalGlyphSVG(item.shownAccidental, x - 14.5, y);
    }
    html += hollow
      ? `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.6" ry="4.6" transform="rotate(-18 ${x.toFixed(1)} ${y.toFixed(1)})" fill="none" stroke="currentColor" stroke-width="2.1"/>`
      : `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7.0" ry="5.1" transform="rotate(-18 ${x.toFixed(1)} ${y.toFixed(1)})" fill="currentColor"/>`;
  } else if (hollow) {
    html += `<path d="M${(x - 8).toFixed(1)} ${y + 3.5} L${(x + 2.5).toFixed(1)} ${y - 7} L${(x + 8).toFixed(1)} ${y - 3.5} L${(x - 2.5).toFixed(1)} ${y + 7} Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`;
  } else {
    html += `<path d="M${(x - 8).toFixed(1)} ${y + 3.5} L${(x + 2.5).toFixed(1)} ${y - 7} L${(x + 8).toFixed(1)} ${y - 3.5} L${(x - 2.5).toFixed(1)} ${y + 7} Z" fill="currentColor"${rk ? "" : ' opacity="0.55"'}/>`;
  }

  if (rk) {
    const stemUp = opts.stemUp !== undefined ? opts.stemUp : (!item || step < 4);
    const stemX = stemUp ? x + (item ? 6.3 : 7.4) : x - 6.3;
    const tipY = opts.tipY !== undefined ? opts.tipY : (stemUp ? y - 28 : y + 28);
    html += `<line x1="${stemX.toFixed(1)}" y1="${(stemUp ? y - 1 : y + 1).toFixed(1)}" x2="${stemX.toFixed(1)}" y2="${tipY.toFixed(1)}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`;
    minY = Math.min(minY, tipY - 1);
    maxY = Math.max(maxY, tipY + 1);
    if (rk === "eighth" && !opts.beamed) {
      html += stemUp
        ? `<path d="M${stemX.toFixed(1)} ${tipY.toFixed(1)} C${(stemX + 1).toFixed(1)} ${(tipY + 7).toFixed(1)}, ${(stemX + 10).toFixed(1)} ${(tipY + 9).toFixed(1)}, ${(stemX + 6).toFixed(1)} ${(tipY + 19).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`
        : `<path d="M${stemX.toFixed(1)} ${tipY.toFixed(1)} C${(stemX + 1).toFixed(1)} ${(tipY - 7).toFixed(1)}, ${(stemX + 10).toFixed(1)} ${(tipY - 9).toFixed(1)}, ${(stemX + 6).toFixed(1)} ${(tipY - 19).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`;
    }
    if (rk === "dottedQuarter") {
      const dotY = step % 2 === 0 ? y - 3 : y;
      html += `<circle cx="${(x + 11.5).toFixed(1)}" cy="${dotY.toFixed(1)}" r="2.1" fill="currentColor"/>`;
    }
  }
  return { html, minY, maxY, y, step, stemX: rk ? (opts.stemUp !== undefined ? (opts.stemUp ? x + 6.3 : x - 6.3) : null) : null };
}

function buildMelodyStaffSVG(ex) {
  const slots = ex.melodySlots || [];
  const clefId = ex.melodyClef || (ex.melodyClef = pickMelodyClef(ex));
  const notationKey = ex.isMelodyEntry ? { keySig: ex.keySignatureId } : getMelodyNotationKey(ex);
  const { keySig } = notationKey;
  const bpb = ex.beatsPerBar || 4;
  const [meterTop, meterBottom] = String(ex.meterKey || "4/4").split("/");
  const width = Math.max(MELODY_STAFF_WIDTH, 90 + slots.length * 31 + getKeySignatureDef(keySig).count * 10);
  const startX = 6;
  const endX = width - 6;

  const sigItems = getNotationKeySignatureSteps(clefId, keySig);
  const sigPitch = sigItems.length > 4 ? 9.5 : 10.5;
  const sigStartX = startX + 44;
  const sigHtml = sigItems.map((ks, i) =>
    getNotationAccidentalGlyphSVG(ks.accidental, sigStartX + i * sigPitch, notationStepToY(ks.staffStep), 0.88)
  ).join("");
  const sigRight = sigItems.length ? sigStartX + (sigItems.length - 1) * sigPitch + 8 : startX + 40;
  const timeX = sigRight + 11;
  const timeHtml = `<g class="melody-time-sig" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="21" text-anchor="middle" fill="currentColor">
      <text x="${timeX}" y="83.5">${escapeHtml(meterTop || "4")}</text>
      <text x="${timeX}" y="107.5">${escapeHtml(meterBottom || "4")}</text>
    </g>`;

  // Ereignisfolge: Pausen, Noten, Taktstriche
  const items = [];
  let curBar = 0;
  slots.forEach((slot, idx) => {
    const view = ex.isMelodyEntry ? melodyEntryView(ex, slot, idx) : getMelodySlotView(ex, slot, idx);
    const restBeats = Number(slot.restBeforeBeats) || 0;
    const events = [];
    if (restBeats > 0 && view.rhythmKey) {
      events.push({ type: "rest", beats: restBeats, offset: (Number(slot.beatOffset) || 0) - restBeats });
    }
    events.push({ type: "note", idx, slot, view, offset: ex.isMelodyEntry ? slot.start / ex.ticksPerBeat : Number(slot.beatOffset) || 0 });
    events.forEach(ev => {
      const bar = Math.floor((ev.offset + 0.001) / bpb);
      if (bar > curBar) {
        items.push({ type: "bar" });
        curBar = bar;
      }
      items.push(ev);
    });
  });

  const weight = { note: 1, rest: 0.72, bar: 0.42 };
  // Platz für das Versetzungszeichen vor einem aufgedeckten Leitton.
  const leadingSpace = it => (it.view?.note?.shownAccidental || (ex.tonality === "minor" && it.view?.degree === 6)) ? 0.32 : 0;
  const contentStart = timeX + 18;
  const contentEnd = endX - 14;
  const totalW = items.reduce((sum, it) => sum + weight[it.type] + leadingSpace(it), 0) || 1;
  const unit = (contentEnd - contentStart) / totalW;
  let cursor = contentStart;
  items.forEach(it => {
    cursor += unit * leadingSpace(it);
    it.x = cursor + (unit * weight[it.type]) / 2;
    cursor += unit * weight[it.type];
  });

  // Pro Puls zwei Achtel, im 6/8-Takt drei. Nie über Taktstriche oder Pausen balken.
  const beams = new Map();
  const groupSize = ex.meterKey === "6/8" ? 3 : 2;
  for (let i = 0; i <= items.length - groupSize; i++) {
    const start = items[i].offset;
    if (!Number.isFinite(start) || Math.abs(start - Math.round(start)) > 0.01) continue;
    const group = items.slice(i, i + groupSize);
    if (!group.every((n, k) => n.type === "note" && n.view.rhythmKey === "eighth"
        && Math.abs(n.offset - start - k / groupSize) < 0.01)) continue;
    const steps = group.map(n => Number.isFinite(n.view.midi)
      ? n.view.note?.staffStep ?? spellMelodyPitch(n.view.midi, n.view.degree, notationKey, clefId).staffStep : 4);
    const stemUp = group.every(n => !Number.isFinite(n.view.midi))
      || steps.reduce((sum, st) => sum + st, 0) < 4 * groupSize;
    const ys = steps.map(notationStepToY);
    const tipY = stemUp ? Math.min(...ys) - 27 : Math.max(...ys) + 27;
    const first = group[0];
    const last = group[groupSize - 1];
    const stemX = n => (n.x + (stemUp ? (Number.isFinite(n.view.midi) ? 6.3 : 7.4) : -6.3)).toFixed(1);
    const line = `<line class="melody-beam" x1="${stemX(first)}" y1="${tipY}" x2="${stemX(last)}" y2="${tipY}" stroke="currentColor" stroke-width="4.6" data-beam="${first.idx}-${last.idx}"/>`;
    group.forEach(n => beams.set(n.idx, { stemUp, tipY, beamed: true, line: n === first ? line : "" }));
  }

  let inkMinY = clefId === "bass" ? 60 : 44;
  let inkMaxY = clefId === "bass" ? 116 : 132;
  sigItems.forEach(ks => {
    const ky = notationStepToY(ks.staffStep);
    inkMinY = Math.min(inkMinY, ks.accidental === -1 ? (ky - 14) : (ky - 10));
    inkMaxY = Math.max(inkMaxY, ky + 9);
  });
  const labelEntries = [];
  let labelBaseline = ex.isMelodyEntry ? 155 : 132;
  const noteHtml = items.map(it => {
    if (it.type === "bar") {
      return `<line class="melody-barline" x1="${it.x.toFixed(1)}" y1="64" x2="${it.x.toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.4"/>`;
    }
    if (it.type === "rest") {
      return `<g class="melody-staff-rest">${buildMelodyRestGlyphSVG(it.beats, it.x)}</g>`;
    }
    const opts = beams.get(it.idx) || {};
    const beamHtml = opts.line || "";
    const glyph = buildMelodyNoteGlyphSVG(it.view, it.x, clefId, notationKey, opts);
    inkMinY = Math.min(inkMinY, glyph.minY);
    inkMaxY = Math.max(inkMaxY, glyph.maxY);
    let extra = beamHtml;
    if (it.view.active) {
      extra += `<rect x="${it.x - 13}" y="35" width="26" height="106" rx="7" stroke="currentColor" stroke-width="2.5" fill="currentColor" fill-opacity=".09"/>`;
    }
    if (it.view.tone === "current") {
      extra += `<text class="melody-staff-question" x="${it.x.toFixed(1)}" y="${Math.min(52, glyph.minY - 6).toFixed(1)}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="16" fill="currentColor">?</text>`;
      inkMinY = Math.min(inkMinY, Math.min(52, glyph.minY - 6) - 14);
    }
    if (it.view.label) {
      labelEntries.push({ x: it.x, tone: it.view.tone, text: it.view.label, gap: it.slot.gap });
      labelBaseline = Math.max(labelBaseline, glyph.maxY + 13);
    }
    // Gelöste und gesuchte Töne sind einzeln anhörbar – auch per Tastatur (siehe renderMelodyStaffPanel)
    const replayable = !ex.isMelodyEntry && (Boolean(it.slot?.solved) || it.idx === ex.melodyStep);
    const a11y = replayable
      ? ` role="button" tabindex="0"${it.view.tone === "current" ? ' aria-current="true"' : ""} aria-label="${escapeHtml(tf("Ton {n}", "Note {n}", { n: it.idx + 1 }))}"`
      : "";
    return `<g id="barCard_${it.idx}" class="melody-staff-note is-${it.view.tone}" data-melody-slot="${it.idx}"${a11y}>
        <rect class="melody-staff-hit" x="${(it.x - 15).toFixed(1)}" y="40" width="30" height="100" fill="transparent"/>
        ${glyph.html}${extra}
      </g>`;
  }).join("");

  // Silben unter den Noten auf einer gemeinsamen Grundlinie
  const labelsHtml = labelEntries.map(l =>
    `<text class="melody-staff-label is-${l.tone}"${ex.isMelodyEntry ? ` data-melody-gap="${l.gap}"` : ""} x="${l.x.toFixed(1)}" y="${labelBaseline.toFixed(1)}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="${slots.length > 6 ? 14 : 11}">${escapeHtml(l.text)}</text>`
  ).join("");
  if (labelEntries.length) inkMaxY = Math.max(inkMaxY, labelBaseline + 3);

  // Balken liegen in der Gruppe des ersten Achtels und übernehmen dessen Farbe
  const staffLines = [0, 2, 4, 6, 8].map(st => {
    const ly = notationStepToY(st);
    return `<line class="notation-staff-line" x1="${startX}" y1="${ly}" x2="${endX}" y2="${ly}"/>`;
  }).join("");
  const finalBar = `<line x1="${endX - 5}" y1="64" x2="${endX - 5}" y2="112" stroke="currentColor" stroke-width="1.3"/>
    <line x1="${endX - 1.5}" y1="64" x2="${endX - 1.5}" y2="112" stroke="currentColor" stroke-width="3.4"/>`;

  if (ex.isMelodyEntry) {
    inkMinY = Math.min(inkMinY, 22);
    inkMaxY = Math.max(inkMaxY, 152);
  }
  const vbTop = Math.floor(Math.min(inkMinY, 42) - 3);
  const vbBottom = Math.ceil(Math.max(inkMaxY, clefId === "bass" ? 118 : 132) + 4);
  return `<svg class="notation-staff-svg melody-staff-svg" viewBox="0 ${vbTop} ${width} ${vbBottom - vbTop}" xmlns="http://www.w3.org/2000/svg" role="${ex.isMelodyEntry ? "img" : "group"}" aria-label="${escapeHtml(ex.isMelodyEntry ? melodyEntryDescription(ex) : tr("Melodie im Notensystem", "Melody on the staff"))}">
    ${staffLines}
    ${getNotationClefGlyphSVG(clefId, startX + 8, 1, 1)}
    ${sigHtml ? `<g class="notation-keysig-layer">${sigHtml}</g>` : ""}
    ${timeHtml}
    ${finalBar}
    ${noteHtml}
    <g class="melody-label-layer">${labelsHtml}</g>
  </svg>`;
}

function renderMelodyStaffPanel(ex = state.currentExercise, targetGrid = document.getElementById("barsGrid")) {
  if (!ex || ex.type !== "melody" || !targetGrid) return;
  targetGrid.classList.remove("cols-2", "cols-3", "cols-4", "cols-5");
  targetGrid.classList.add("cols-1", "is-melody-staff");
  const panel = document.createElement("div");
  panel.className = "notation-staff-panel melody-staff-panel";
  panel.id = "melodyStaffPanel";
  panel.innerHTML = buildMelodyStaffSVG(ex);
  const replaySlotFrom = (target) => {
    const g = target?.closest?.("[data-melody-slot]");
    if (!g) return false;
    const idx = parseInt(g.dataset.melodySlot, 10);
    const slot = ex.melodySlots?.[idx];
    if (!slot || !(slot.solved || idx === ex.melodyStep)) return false;
    repeatMelodySlotTone(idx);
    return true;
  };
  panel.addEventListener("click", (e) => {
    replaySlotFrom(e.target);
  });
  panel.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (replaySlotFrom(e.target)) e.preventDefault();
  });
  targetGrid.innerHTML = "";
  targetGrid.appendChild(panel);
}

function syncMelodySlotCardUI(ex, idx) {
  // Melodien stehen im Notensystem: bei jeder Änderung neu zeichnen (idx bleibt für Aufrufer kompatibel)
  if (ex && ex.type === "melody" && document.getElementById("melodyStaffPanel")) {
    renderMelodyStaffPanel(ex);
  }
}

function renderMelodyRhythmPicker(ex = state.currentExercise) {
  const wrap = document.getElementById("melodyRhythmPicker");
  if (!wrap) return;
  if (!ex || ex.type !== "melody" || ex.melodyStyle !== "dictation") {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  const slots = ex.melodySlots || [];
  const tot = slots.length || 4;
  const idx = Math.min(ex.melodyStep || 0, tot - 1);
  const slot = slots[idx];
  const isExam = Boolean(state.exam?.active);
  const examLocked = isExam && Boolean(state.exam?.currentAnswered);
  const solvedAll = Boolean(state.melodyCompleted) || examLocked;

  let statusText = tf("Ton {n} / {tot}: Reihenfolge egal", "Note {n} / {tot}: Either order", { n: idx + 1, tot });
  if (solvedAll) {
    statusText = tr("Alle Töne erfasst ✓", "All notes recorded ✓");
  } else if (isExam && slot) {
    if (slot.examPendingRhythm) {
      const rDef = getLocalizedMelodyRhythmValue(slot.examPendingRhythm);
      statusText = tf("Notenwert: {val} — jetzt Tonhöhe wählen", "Note value: {val} — now pick pitch", { val: rDef.short });
    } else if (slot.examPendingSyllable) {
      statusText = tf("Ton: {syl} — jetzt Notenwert wählen", "Pitch: {syl} — now pick note value", { syl: getSolfegeDisplayLabel(slot.examPendingSyllable) });
    } else {
      statusText = tf("Ton {n} / {tot}: Tonhöhe + Notenwert", "Note {n} / {tot}: Pitch + Note value", { n: idx + 1, tot });
    }
  } else if (slot) {
    if (slot.rhythmSolved && !slot.solved) {
      const rDef = getLocalizedMelodyRhythmValue(slot.rhythmKey);
      statusText = tf("Notenwert ✓ ({val}) — jetzt Tonhöhe", "Note value ✓ ({val}) — now pick pitch", { val: rDef.short });
    } else if (slot.pitchSolved && !slot.solved) {
      statusText = tf("Tonhöhe ✓ ({syl}) — jetzt Notenwert", "Pitch ✓ ({syl}) — now pick note value", { syl: getSolfegeDisplayLabel(slot.syllable) });
    }
  }

  const wrongSet = slot?.wrongRhythms instanceof Set ? slot.wrongRhythms : null;

  wrap.innerHTML = "";
  const head = document.createElement("div");
  head.className = "melody-rhythm-picker-head";
  const headLbl = document.createElement("span");
  headLbl.textContent = tr("Notenwert wählen:", "Choose note value:");
  const stateEl = document.createElement("span");
  stateEl.id = "melodyRhythmPickerState";
  stateEl.className = "melody-rhythm-picker-state";
  stateEl.textContent = statusText;
  head.appendChild(headLbl);
  head.appendChild(stateEl);

  const grid = document.createElement("div");
  grid.className = "melody-rhythm-grid";

  MELODY_RHYTHM_ORDER.forEach(key => {
    const def = getLocalizedMelodyRhythmValue(key);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = `melodyRhythmBtn_${key}`;
    btn.dataset.rhythmKey = key;
    btn.className = "melody-rhythm-btn";
    btn.setAttribute("aria-label", `${def.label} (${def.short})`);

    if (!solvedAll && isExam && slot?.examPendingRhythm === key) btn.classList.add("is-selected");
    if (!solvedAll && !isExam && slot?.rhythmSolved && slot.rhythmKey === key) btn.classList.add("is-correct");
    if (!solvedAll && !isExam && wrongSet?.has(key)) btn.classList.add("is-wrong");
    if (solvedAll) btn.disabled = true;

    btn.innerHTML = `${getMelodyNoteValueSVG(key, 18, 18)}<strong style="font-size:0.73rem;line-height:1">${escapeHtml(def.short)}</strong><span class="melody-rhythm-btn-lbl">${escapeHtml(def.label)}</span>`;
    btn.addEventListener("click", (e) => handleMelodyRhythmClick(key, btn, { inputEvent: e }));
    grid.appendChild(btn);
  });

  wrap.appendChild(head);
  wrap.appendChild(grid);
}
