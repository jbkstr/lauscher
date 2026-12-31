/** Lauscher • Noteneingabe für Intervalle, Akkorde, Tonleitern und Melodielücken. */
"use strict";

function notationBuildTitle() {
  return tr("Intervalle bilden", "Writing intervals");
}

function notationBuildHint() {
  return tr("Tippe die zweite Note ins System, wähle ihr Vorzeichen und prüfe sie.",
    "Tap the second note onto the staff, choose its accidental and check it.");
}

function notationBuildPool(level) {
  return getNotationIntervalPool(level).flatMap(key => key === "TT" ? ["A4", "d5"] : [key]);
}

function populateNotationBuild(ex) {
  if (ex.isMelodyEntry) return populateMelodyEntry(ex);
  if (ex.isChordBuilding) return populateChordEntry(ex);
  if (ex.isScaleBuilding) return populateScaleEntry(ex);
  const { level, keySignatureId } = ex;
  const clefId = level >= 6 ? NOTATION_INTERVAL_CLEFS[Math.floor(Math.random() * NOTATION_INTERVAL_CLEFS.length)]
    : level === 5 ? "bass" : "treble";
  const candidates = getNotationIntervalCandidates(clefId, keySignatureId, level);
  // Beim Schreiben gibt es für den Tritonus zwei verschiedene Aufgaben.
  if (candidates.has("TT")) {
    for (const [key, distance] of [["A4", 3], ["d5", 4]]) {
      const pairs = candidates.get("TT").filter(([a, b]) => b.staffStep - a.staffStep === distance);
      if (pairs.length) candidates.set(key, pairs);
    }
    candidates.delete("TT");
  }
  const last = ex.targetItem?.key;
  const key = pickTargetKeyWithSessionReview(ex.type, [...candidates.keys()].filter(k => k !== last), last);
  const pairs = candidates.get(key);
  const tones = [...pairs[Math.floor(Math.random() * pairs.length)]];
  if (Math.random() < 0.5) tones.reverse();
  const melodic = ex.type === "notation-build-melodic" || (ex.type === "notation-build-mixed" && Math.random() < 0.5);
  ex.targetItem = { key, tones, melodic, clefId, keySignatureId, playNotes: tones.map(n => n.noteName) };
  resetNotationEntry(ex);
}

function resetNotationEntry(ex) {
  if (ex.isChordBuilding) resetChordDraft(ex);
  ex.reviewScope = ex.isMelodyEntry ? null : ex.type;
  ex.reviewKey = ex.targetItem.key;
  ex.reviewMissed = ex.reviewCounted = ex.streakCounted = ex.hadWrongAttempt = false;
  ex.entryStep = null;
  ex.entrySign = 0;
  ex.errorNote = null;
  ex.entryResult = ex.entryError = "";
  ex.notationPanelState = "";
  updateNotationEntryQueue(ex);
}

function notationEntryNote(clef, sig, step, sign) {
  const base = getNotationNoteFromStaffStep(clef, step, 0, sig);
  const accidental = sign === "nat" ? 0 : sign || base.keySigAccidental;
  return getNotationNoteFromStaffStep(clef, step, accidental, sig, sign);
}

/** anyQuality: Stufe 1 und 2 fragen nur nach der Intervallzahl, E–Gis ist dort genauso eine Terz wie E–G. */
function evaluateNotationEntry([start, goal], note, anyQuality = false) {
  if (!note) return "empty";
  if (Math.sign(goal.staffStep - start.staffStep) !== Math.sign(note.staffStep - start.staffStep)) return "direction";
  if (note.staffStep !== goal.staffStep) return note.midi === goal.midi ? "enharmonic" : "distance";
  if (note.midi !== goal.midi) return anyQuality ? "correct" : "accidental";
  return note.shownAccidental === goal.shownAccidental ? "correct" : "redundant";
}

function updateNotationEntryQueue(ex) {
  if (ex.isMelodyEntry) return updateMelodyEntryQueue(ex);
  const target = ex.targetItem;
  const { clefId, keySignatureId } = target;
  target.tones = target.tones.map(n => getNotationNoteFromStaffStep(clefId, n.staffStep, n.accidental, keySignatureId));
  ex.keyName = getLocalizedNotationClefName(clefId);
  if (ex.isChordBuilding) return updateChordEntryQueue(ex);
  if (ex.isScaleBuilding) return updateScaleEntryQueue(ex);
  const [start, goal] = target.tones;
  target.displayName = getNotationIntervalChoice(target.key).label;
  ex.entryNote = ex.entryStep == null ? null : notationEntryNote(clefId, keySignatureId, ex.entryStep, ex.entrySign);
  const second = ex.entryResult ? goal : ex.entryNote && { ...ex.entryNote, entryDraft: true };
  ex.notationQueue = !second ? [start] : target.melodic ? [start, second]
    : [{ ...start, isChord: true, chordTones: [start, second] }];
}

function notationBuildPrompt(ex) {
  if (ex.isMelodyEntry) return melodyEntryPrompt();
  if (ex.isChordBuilding || ex.isScaleBuilding) return ex.targetItem.displayName;
  const [a, b] = ex.targetItem.tones;
  const direction = b.staffStep > a.staffStep ? tr("Aufwärts", "Ascending") : tr("Abwärts", "Descending");
  return ex.targetItem.displayName + " · " + direction;
}

function notationEntrySigns(ex) {
  const signs = [[0, "entry-none", tr("Kein Zeichen", "No accidental")], [1, "entry-sharp", tr("Kreuz", "Sharp")],
    [-1, "entry-flat", tr("Be", "Flat")], ["nat", "entry-natural", tr("Auflösungszeichen", "Natural")]];
  if (ex?.isMelodyEntry && ex.tonality === "minor" && ["B", "F#"].includes(ex.keySignatureId)) {
    signs.push(["double-sharp", "entry-double-sharp", tr("Doppelkreuz", "Double sharp")]);
  }
  // Ohne Generalvorzeichen gibt es nichts aufzulösen.
  return ex?.isScaleBuilding ? signs.filter(([sign]) => sign !== "nat") : signs;
}

function notationEntryDescription(ex) {
  if (ex.isMelodyEntry) return melodyEntryDescription(ex);
  if (ex.isScaleBuilding) return scaleEntryDescription(ex);
  if (ex.isChordBuilding) {
    const t = ex.targetItem;
    const notes = ex.entryResult ? t.tones : [t.tones[0], ...ex.entrySlots.map(s => s.note).filter(Boolean)];
    return [ex.keyName, t.displayName, getNotationInversionLabel(t.inversion), ...notes.map(n => n.displayName)].join(" · ");
  }
  const [start, goal] = ex.targetItem.tones;
  const note = ex.entryResult ? goal : ex.entryNote;
  return [ex.keyName, start.displayName, notationBuildPrompt(ex), note?.displayName,
    note && notationEntrySigns().find(([sign]) => sign === note.shownAccidental)?.[2]].filter(Boolean).join(" · ");
}

// Nur eindeutige Verwechslungen im aktuellen Stufenpool für den Vergleichs-Drill.
function getWrittenIntervalKey(ex, pool = notationBuildPool(ex.level)) {
  const [start, goal] = ex.targetItem.tones;
  const note = ex.entryNote;
  if (!note || (note.staffStep - start.staffStep) * (goal.staffStep - start.staffStep) <= 0) return null;
  const number = Math.abs(note.staffStep - start.staffStep) + 1;
  const distance = Math.abs(note.midi - start.midi);
  return pool.find(key => {
    if (Number(key.slice(1)) !== number) return false;
    if (key.startsWith("N")) return !note.shownAccidental;
    return distance === (getNotationIntervalSemitones(key));
  }) || null;
}

function notationEntryFeedback(ex) {
  if (ex.isMelodyEntry && !ex.entryResult) return melodyEntryFeedback(ex);
  if (ex.isScaleBuilding && !ex.entryResult) return scaleEntryFeedback(ex);
  switch (ex.entryError || ex.entryResult) {
    case "missing": return tf("{note} fehlt", "{note} is missing", { note: ex.errorNote.displayName });
    case "duplicate": return tf("{note} ist doppelt", "{note} is repeated", { note: ex.errorNote.displayName });
    case "enharmonic": {
      const key = ex.isChordBuilding ? null : getWrittenIntervalKey(ex, getNotationIntervalPool(7));
      return (key ? getNotationIntervalChoice(key).short + " · " : "") + tr("Gleicher Klang, anderer Stammton.", "Same pitch, different note letter.");
    }
    case "distance": return tr("Zähle den Ausgangston mit.", "Count the starting note too.");
    case "direction": return ex.targetItem.tones[1].staffStep > ex.targetItem.tones[0].staffStep
      ? tr("Aufwärts", "Ascending") : tr("Abwärts", "Descending");
    case "accidental": return tr("Prüfe das Vorzeichen.", "Check the accidental.");
    case "redundant": return tr("Das Zeichen ist überflüssig.", "The accidental is redundant.");
    case "skip": return tr("Übersprungen", "Skipped");
    case "correct": return tr("Richtig!", "Correct!");
    default: return ex.entryNote?.displayName || tr("Note setzen", "Place a note");
  }
}

function renderNotationBuildStage(ex) {
  document.getElementById("centralStageCard").classList.add("has-entry-question");
  if (ex.isMelodyEntry) return renderMelodyEntryStage(ex);
  if (ex.isScaleBuilding) return renderScaleEntryStage(ex);
  if (ex.isChordBuilding) {
    const t = ex.targetItem;
    document.getElementById("stageSubtext").textContent = tr("enge Lage", "close voicing");
    document.getElementById("stageMainText").textContent = ex.entryError ? notationEntryFeedback(ex) : t.displayName;
    document.getElementById("stageFunctionText").textContent = ex.entryResult
      ? t.tones.map(n => n.displayName).join(" – ") : ex.entryError ? t.displayName : ex.keyName + " · " + t.tones[0].displayName;
    renderStageStreakUI();
    return;
  }
  document.getElementById("stageSubtext").textContent = getNotationIntervalVariant(ex.targetItem.melodic ? "notation-build-melodic" : "notation-build-harmonic");
  document.getElementById("stageMainText").textContent = ex.entryResult
    ? ex.targetItem.tones.map(n => n.displayName).join(" – ") : notationBuildPrompt(ex);
  document.getElementById("stageFunctionText").textContent = ex.entryResult ? notationBuildPrompt(ex) : "";
  renderStageStreakUI();
}

function bindNotationEntryStaff(ex, panel) {
  const svg = panel.querySelector("svg");
  if (!svg || ex.entryResult) return;
  svg.classList.add("entry-staff");
  svg.addEventListener("click", event => {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const point = new window.DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    if (ex.isScaleBuilding) return selectScaleEntryNoteAt(ex, point.x);
    const step = Math.round((point.y - notationStepToY(0)) / (notationStepToY(1) - notationStepToY(0)));
    if (ex.isMelodyEntry) {
      const label = event.target.closest("[data-melody-gap]");
      if (label) return selectNotationEntrySlot(ex, Number(label.dataset.melodyGap));
      const hit = event.target.closest("[data-melody-slot]");
      const gap = hit && ex.melodySlots[Number(hit.dataset.melodySlot)]?.gap;
      if (gap != null && gap >= 0) ex.entryIndex = gap;
      changeNotationEntry(ex, step, ex.entrySlots[ex.entryIndex].sign);
    } else if (ex.isChordBuilding) {
      // Weitere Tipps setzen freie Töne. Nach expliziter Feldwahl ersetzt der Tipp den gewählten Ton.
      const empty = ex.entrySlots.findIndex(slot => !slot.note);
      if (ex.entryNote && !ex.replaceEntry && empty >= 0) ex.entryIndex = empty;
      changeNotationEntry(ex, step, ex.entrySlots[ex.entryIndex].sign);
    } else changeNotationEntry(ex, step, ex.entrySign);
  });
}

function changeNotationEntry(ex, step, sign) {
  if (ex !== state.currentExercise || ex.entryResult) return;
  // Bei Tonleitern steht die Notenzeile fest, nur das Zeichen ist offen.
  if (ex.isScaleBuilding) step = ex.entrySlots[ex.entryIndex].step;
  ex.entryStep = step == null ? null : Math.max(-4, Math.min(12, step));
  ex.entrySign = sign;
  if (ex.isChordBuilding) ex.replaceEntry = false;
  if (ex.entrySlots) {
    Object.assign(ex.entrySlots[ex.entryIndex], { step: ex.entryStep, sign });
  }
  ex.entryError = ex.notationPanelState = "";
  updateNotationEntryQueue(ex);
  renderNotationStaffPanel(ex);
  syncNotationEntryControls(ex);
  announceForScreenReader(ex.isMelodyEntry || ex.isScaleBuilding ? notationEntryFeedback(ex) : notationEntryDescription(ex));
}

function syncNotationEntryControls(ex) {
  const grid = document.getElementById("degreeButtonsGrid");
  grid.querySelectorAll("[data-entry-sign]").forEach(btn =>
    btn.setAttribute("aria-pressed", String(btn.dataset.entrySign === String(ex.entrySign))));
  const submit = grid.querySelector("[data-entry-check]");
  if (ex.entrySlots) {
    syncNotationEntrySlots(ex, grid);
    if (!ex.isTutorialDemo) renderNotationBuildStage(ex);
    else if (_exTutorial.phase === "guided-act") {
      const title = document.querySelector("#stageTutorialCoach .coach-title");
      if (title) title.textContent = ex.entryError || ex.isMelodyEntry ? notationEntryFeedback(ex) : notationBuildPrompt(ex);
    }
  }
  if (submit) submit.disabled = !ex.isMelodyEntry && !ex.entryResult && (ex.isChordBuilding ? !ex.entrySlots.some(s => s.note) : !ex.entryNote);
  const hint = grid.querySelector(".entry-feedback");
  if (hint) {
    hint.textContent = notationEntryFeedback(ex);
    hint.classList.toggle("is-error", Boolean(ex.entryError));
  }
}

function selectNotationEntrySlot(ex, index) {
  if (state.currentExercise !== ex || ex.entryResult) return;
  ex.entryIndex = index;
  const slot = ex.entrySlots[index];
  changeNotationEntry(ex, slot.step, slot.sign);
  if (ex.isChordBuilding) ex.replaceEntry = Boolean(slot.note);
}

function createNotationEntrySlots(ex) {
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
    button.addEventListener("click", () => selectNotationEntrySlot(ex, i));
    group.appendChild(button);
  });
  return group;
}

function syncNotationEntrySlots(ex, grid) {
  grid.querySelectorAll("[data-entry-slot]").forEach(btn => {
    const i = Number(btn.dataset.entrySlot);
    const note = ex.entrySlots[i].note;
    const label = ex.isMelodyEntry ? melodyGapLabel(i) : tf("Ton {n}", "Note {n}", { n: i + 1 });
    btn.textContent = ex.isMelodyEntry ? String(i + 1) : note?.displayName || String(i + 1);
    if (ex.isMelodyEntry) {
      btn.classList.toggle("is-filled", Boolean(note));
      btn.setAttribute("aria-invalid", String(Boolean(ex.entryError && ex.entryIndex === i)));
    }
    btn.setAttribute("aria-label", label + " · " + (note?.displayName || tr("Note setzen", "Place a note")));
    btn.setAttribute("aria-pressed", String(ex.entryIndex === i));
  });
}

function renderNotationEntryControls(ex, grid) {
  const step = delta => {
    const start = ex.isMelodyEntry ? ex.notationQueue[ex.entrySlots[ex.entryIndex].index - 1] : null;
    changeNotationEntry(ex, (ex.entryStep ?? start?.staffStep ?? ex.targetItem.tones[0].staffStep) + delta, ex.entrySign);
  };
  grid.classList.remove("grid-chord-combo", "has-interval-help");
  const row = document.createElement("div");
  row.className = "entry-controls" + (ex.isScaleBuilding ? " scale-entry-controls" : "");
  row.dir = "ltr";
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", notationBuildPrompt(ex));
  const add = (icon, label, action, parent = row) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-tool";
    btn.innerHTML = getLauscherIconSVG(icon, { size: 24 });
    btn.setAttribute("aria-label", label);
    btn.disabled = Boolean(ex.entryResult);
    btn.addEventListener("click", action);
    parent.appendChild(btn);
    return btn;
  };
  if (ex.isScaleBuilding) {
    add("entry-prev", tr("Vorherige Note", "Previous note"), () => stepScaleEntryNote(ex, -1));
    add("entry-next", tr("Nächste Note", "Next note"), () => stepScaleEntryNote(ex, 1));
  } else {
    add("entry-down", tr("Abwärts", "Descending"), () => step(-1));
    add("entry-up", tr("Aufwärts", "Ascending"), () => step(1));
  }
  const footer = document.createElement("div");
  for (const [sign, icon, label] of notationEntrySigns(ex)) {
    if (sign === "double-sharp" && ex.entryResult) continue;
    const parent = sign === "double-sharp" ? footer : row;
    add(icon, label, () => changeNotationEntry(ex, ex.entryStep, sign), parent).dataset.entrySign = String(sign);
  }
  footer.className = "entry-footer";
  const hint = document.createElement("span");
  hint.className = "entry-feedback";
  const check = document.createElement("button");
  check.type = "button";
  check.className = "btn-primary-action";
  check.dataset.entryCheck = "1";
  const checkLabel = document.createElement("span");
  checkLabel.className = "entry-check-label";
  checkLabel.textContent = ex.entryResult ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.appendChild(checkLabel);
  const resolved = Boolean(ex.entryResult);
  check.addEventListener("click", () => {
    if (resolved) advanceNotationBuild(ex);
    else finishNotationBuild(ex, false);
  });
  const arrows = ex.isScaleBuilding ? createScaleEntryKeyHandler(ex) : event => {
    if (ex.isMelodyEntry && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      const count = ex.entrySlots.length;
      const next = (ex.entryIndex + (event.key === "ArrowRight" ? 1 : -1) + count) % count;
      selectNotationEntrySlot(ex, next);
      if (event.target.dataset.entrySlot != null) grid.querySelector('[data-entry-slot="' + next + '"]')?.focus();
      return;
    }
    if (ex.isMelodyEntry && ["Backspace", "Delete"].includes(event.key)) {
      event.preventDefault();
      changeNotationEntry(ex, null, 0);
      return;
    }
    if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    step(event.key === "ArrowUp" ? 1 : -1);
  };
  row.addEventListener("keydown", arrows);
  footer.addEventListener("keydown", arrows);
  footer.appendChild(ex.entrySlots && !resolved && !ex.isScaleBuilding ? createNotationEntrySlots(ex) : hint);
  footer.appendChild(check);
  grid.appendChild(row);
  grid.appendChild(footer);
  syncNotationEntryControls(ex);
}

function finishNotationBuild(ex, skip) {
  if (ex !== state.currentExercise || state.exam?.active || ex.entryResult) return;
  if (ex.isTutorialDemo && _exTutorial.phase !== "guided-act") return;
  const target = ex.targetItem;
  const anyQuality = /^N\d/.test(target.key);
  const chord = ex.isChordBuilding && !skip ? evaluateChordEntry(target.tones, ex.entrySlots) : null;
  ex.errorNote = chord?.note;
  const result = skip ? "skip" : ex.isMelodyEntry ? evaluateMelodyEntry(ex) : ex.isScaleBuilding ? evaluateScaleEntry(ex)
    : chord ? chord.result : evaluateNotationEntry(target.tones, ex.entryNote, anyQuality);
  if (result === "empty") return;
  const correct = result === "correct" || result === "redundant";
  if (!skip && !correct) {
    ex.entryError = result;
    if (!ex.isTutorialDemo) {
      recordExerciseWrongAnswer(ex);
      noteSessionReviewAnswer(ex, false, ex.entrySlots ? null : getWrittenIntervalKey(ex));
    }
    if (ex.isMelodyEntry || ex.isScaleBuilding) renderNotationStaffPanel(ex);
    document.getElementById("notationStaffPanel")?.classList.add("is-wrong");
    syncNotationEntryControls(ex);
    announceForScreenReader(notationEntryFeedback(ex));
    queueFitExerciseLayout(false);
    return;
  }
  stopPlayback();
  ex.entryError = "";
  ex.entryResult = result;
  if (anyQuality && result === "correct") {
    // Die eigene Schreibweise bleibt stehen und klingt auch so.
    target.tones = [target.tones[0], ex.entryNote];
    target.playNotes = target.tones.map(n => n.noteName);
  }
  if (!ex.entrySlots) ex.entrySign = target.tones[1].shownAccidental;
  ex.notationPanelState = skip ? "" : "is-correct";
  updateNotationEntryQueue(ex);
  renderNotationStaffPanel(ex);
  if (ex.isTutorialDemo) {
    prepareAudioNonBlocking();
    completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
    return;
  }
  noteSessionReviewAnswer(ex, correct);
  if (skip) {
    ex.notationSkippedCount++;
    resetExerciseStreakOnAttempt(ex);
  } else {
    ex.notationSolvedCount++;
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
  }
  const withAudio = shouldPlayCorrectAnswerAudio();
  if (withAudio) {
    prepareAudioNonBlocking();
    playNotationEntrySolution(ex);
  }
  updatePlayButtonUI(state.isPlaying);
  renderExerciseChoiceButtonsGrid(ex);
  renderNotationBuildStage(ex);
  document.querySelector("[data-entry-check]")?.focus({ preventScroll: true });
  announceForScreenReader(notationEntryFeedback(ex) + " " + notationEntryDescription(ex));
  queueFitExerciseLayout(false);
  if (!(ex.isMelodyEntry || ex.isScaleBuilding) || !withAudio) scheduleNotationBuildAdvance(ex, withAudio);
}

// Die Wartezeit umfasst die ganze Hörvorlage. Der Timer gehört zur
// Wiedergabe, damit Stopp, erneutes Anhören und manuelles Weiter ihn aufheben.
function scheduleNotationBuildAdvance(ex, withAudio) {
  if (!state.settings.autoNextAfterCorrect || ex.isTutorialDemo || !["correct", "redundant"].includes(ex.entryResult)) return;
  const target = ex.targetItem;
  const audioDelay = ex.isMelodyEntry ? melodyEntryDurationMs(ex) + 400 : ex.isScaleBuilding ? scaleEntryDurationMs(ex) + 400 : 1550;
  const delay = (withAudio ? audioDelay : ex.isScaleBuilding ? SCALE_ENTRY_REVEAL_MS : 1000) + (ex.entryResult === "redundant" ? 600 : 0);
  audioEngine.registerTimer(() => {
    if (state.currentView !== "exercise" || state.exam?.active || !state.settings.autoNextAfterCorrect) return;
    if (ex.targetItem === target) advanceNotationBuild(ex);
  }, holdForStageMoment(delay));
}

function playNotationEntrySolution(ex) {
  if (ex.isMelodyEntry) return playMelodyEntry({ ex });
  if (ex.isScaleBuilding) return playScaleEntry({ ex });
  const { playNotes, melodic } = ex.targetItem;
  if (ex.isChordBuilding) audioEngine.playStep(playNotes, 1.05, null, "interval");
  else playNotationInterval(playNotes, melodic);
}

function advanceNotationBuild(ex) {
  if (ex !== state.currentExercise || !ex.entryResult) return;
  stopPlayback();
  if (handlePracticeMixNotationAdvance(ex, ex.entryResult === "skip" ? "skip" : "correct")) return;
  if (!advanceNotationPhraseKeyIfNeeded(ex)) populateNotationBuild(ex);
  renderUI();
  document.querySelector(".entry-controls button")?.focus({ preventScroll: true });
}

registerExerciseMode(["notation-build-melodic", "notation-build-harmonic", "notation-build-mixed"], {
  generate: ({ mode }) => generateNotationExercise(mode),
  play: (ctx) => playNotationSequence(ctx),
  syncHeader: (ctx) => syncNotationExerciseHeader(ctx),
  evaluate: () => {},
  refreshLabels: refreshNotationQueueLocalization,
  tutorialGroup: "notation-build",
  tutorialMeta: (ex) => ({ title: notationBuildTitle(), intro: notationBuildHint(), listen: notationBuildPrompt(ex), answerPrompt: notationBuildHint })
});
