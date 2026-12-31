// Jazz progressions · The same transposed voices drive the dictation and all comparisons.
"use strict";

const JAZZ_PROGRESSIONS = "jazz-progressions";
const JAZZ_PROGRESSIONS_BY_LEVEL = Object.freeze({
  1: { ids: ["major-two", "major-four"], pool: ["ii7", "IVmaj7"], fields: 1 },
  2: { ids: ["minor-two", "minor-four"], pool: ["iiø7", "iv7", "V7"], fields: 2 },
  3: { ids: ["turn-minor", "turn-dominant"], pool: ["Imaj7", "ii7", "V7", "vi7", "VI7"], fields: 4 },
  4: { ids: ["fifth", "substitute"], pool: ["Imaj7", "♭II7", "ii7", "V7"], fields: 3 }
});
const JAZZ_SEQUENCES = Object.freeze({
  "major-two": ["ii7", "V7", "Imaj7"],
  "major-four": ["IVmaj7", "V7", "Imaj7"],
  "minor-two": ["iiø7", "V7", "i"],
  "minor-four": ["iv7", "V7", "i"],
  "turn-minor": ["Imaj7", "vi7", "ii7", "V7"],
  "turn-dominant": ["Imaj7", "VI7", "ii7", "V7"],
  fifth: ["ii7", "V7", "Imaj7"],
  substitute: ["ii7", "♭II7", "Imaj7"]
});

// Bass distance from the tonic, diatonic spelling, quality and upper voices low to high.
// In C the two dominants share F and B (C♭). Only G moves to A♭ above the bass.
const JAZZ_PROGRESSION_CHORDS = Object.freeze({
  I:      [ 0, 1, "maj",  [3, 5, 1]],
  i:      [ 0, 1, "min",  [3, 5, 1]],
  Imaj7:  [ 0, 1, "maj7", [3, 5, 7]],
  ii7:    [ 2, 2, "m7",   [3, 5, 7]],
  "iiø7": [ 2, 2, "m7b5", [3, 5, 7]],
  IVmaj7: [ 5, 4, "maj7", [7, 3, 5]],
  iv7:    [ 5, 4, "m7",   [7, 3, 5]],
  V7:     [ 7, 5, "7",    [7, 1, 3]],
  vi7:    [-3, 6, "m7",   [5, 7, 3]],
  VI7:    [-3, 6, "7",    [5, 7, 3]],
  "♭II7": [ 1, 2, "7",    [3, 5, 7]]
});

function jazzProgressionChord(tonic, symbol, rotation) {
  const [offset, , quality, upper] = JAZZ_PROGRESSION_CHORDS[symbol];
  const root = CHORD_ROOT_KEY_BY_PC[(tonic + offset) % 12];
  const voicing = buildJazzVoicing(root, quality, [1, ...upper]);
  // Place the lowest upper voice within a third or fourth of the reference.
  const shift = tonic + 3 - voicing.tones[1].midi;
  const midis = voicing.tones.slice(1).map(t => t.midi + 12 * Math.ceil(shift / 12));
  if (rotation) midis.push(midis.shift() + 12);
  return { bassMidi: tonic - 12 + offset, midis };
}

function jazzProgressionLabel(ex, symbol, absolute = ex.absolute) {
  if (!absolute) return symbol;
  const [offset, degree, quality] = JAZZ_PROGRESSION_CHORDS[symbol];
  const tonic = HARMONIC_DATA.roots[ex.keyCode].midi;
  const root = ex.tonality === "minor" ? getMinorRootKey(ex.keyCode) : ex.keyCode;
  const name = spellChordToneName(tonic + offset, tonic, root, degree, false);
  return name + (quality === "maj" ? "" : getLocalizedChordDef(quality).symbol);
}

function refreshJazzProgressionLabels(ex) {
  ex.keyName = getKeyDisplayName(ex.keyCode, ex.tonality);
  ex.targetItem = { key: ex.reviewKey, label: ex.degrees.map(d => jazzProgressionLabel(ex, d, true)).join(" – ") };
}

function buildJazzProgression(level, keyCode, rotation, id) {
  const { ids, pool, fields } = JAZZ_PROGRESSIONS_BY_LEVEL[level];
  if (!ids.includes(id)) throw new RangeError("Invalid jazz progression for level");
  const degrees = JAZZ_SEQUENCES[id];
  const tonic = level === 2 ? "i" : "I";
  const chords = {};
  for (const symbol of new Set([tonic, ...degrees, ...pool])) {
    chords[symbol] = jazzProgressionChord(HARMONIC_DATA.roots[keyCode].midi, symbol, rotation);
  }
  const ex = {
    type: JAZZ_PROGRESSIONS, level, keyCode, tonality: level === 2 ? "minor" : "major",
    tonic, chords, degrees, pool, fields, bars: [], activePos: level === 4 ? 1 : 0,
    draft: degrees.map((d, i) => i < fields ? null : d), errors: [], absolute: false,
    reviewKey: id, reviewScope: JAZZ_PROGRESSIONS, isSolved: false
  };
  refreshJazzProgressionLabels(ex);
  return ex;
}

function generateJazzProgression() {
  const level = Number(getExerciseModeCurrentLevel(JAZZ_PROGRESSIONS));
  // With only two alternatives excluding the last answer would give away the next.
  const id = pickTargetKeyWithSessionReview(JAZZ_PROGRESSIONS, JAZZ_PROGRESSIONS_BY_LEVEL[level].ids);
  const ex = buildJazzProgression(level, state.currentKey, Math.random() < 0.5, id);
  const previous = state.currentExercise;
  if (previous?.type === ex.type && !previous.isTutorialDemo) ex.absolute = previous.absolute;
  return ex;
}

function jazzProgressionScore(ex, symbols) {
  return {
    barCount: 1, ticksPerBeat: 12, barTicks: symbols.length * 12, beatsPerBar: symbols.length,
    chords: symbols.map(d => ex.chords[d])
  };
}

function playJazzExample(id) {
  const level = Number(Object.keys(JAZZ_PROGRESSIONS_BY_LEVEL).find(n => JAZZ_PROGRESSIONS_BY_LEVEL[n].ids.includes(id)));
  const ex = buildJazzProgression(level, "C", false, id);
  return playVoiceDictation(jazzProgressionScore(ex, ex.degrees), 68);
}

function jazzProgressionReady(ex) {
  const status = state.master.muted || !state.master.volume ? "muted" : audioEngine.getVoiceDictationMixStatus();
  if (status === "ready" && !ex.mixWarning) return true;
  ex.mixWarning = status === "ready" ? "" : status === "muted"
    ? tr("Schalte den Ton ein.", "Unmute the sound.")
    : tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer.");
  stopPlayback({ preserveStage: true });
  syncJazzProgression(ex);
  if (ex.mixWarning) announceForScreenReader(ex.mixWarning);
  return !ex.mixWarning;
}

function playJazzProgression(ex, mode = "full", exampleId = null) {
  if (ex !== state.currentExercise || !jazzProgressionReady(ex)) return;
  const pos = ex.activePos;
  const symbols = mode === "tonic" ? [ex.tonic]
    : mode === "single" ? [ex.degrees[pos]]
    : mode === "draft" ? [ex.draft[pos]]
    : mode === "example" ? JAZZ_SEQUENCES[exampleId]
    : [ex.tonic, ...ex.degrees];
  playVoiceDictation(jazzProgressionScore(ex, symbols), Number(state.activeBpm) || 68, {
    onStepChange(i) {
      if (i == null) return;
      const current = mode === "full" ? i - 1 : mode === "example" ? i : mode === "tonic" ? -1 : pos;
      document.getElementById("tonicRefBtn").classList.toggle("btn-active", current === -1);
      document.querySelectorAll("[data-jazz-pos]").forEach(btn =>
        btn.classList.toggle("is-playing", Number(btn.dataset.jazzPos) === current));
    },
    onEnded() {
      if (mode !== "full" || state.currentExercise !== ex) return;
      if (isExerciseTutorialRunning()) return onExerciseTutorialPlaybackEnded(ex);
      if (ex.entryResult) scheduleJazzProgressionAdvance(ex);
      else if (state.settings.loop) audioEngine.registerTimer(() => {
        if (state.currentExercise === ex && state.currentView === "exercise" && state.settings.loop && !ex.entryResult) playSequence();
      }, 650);
    }
  });
}

function scheduleJazzProgressionAdvance(ex) {
  if (ex.isTutorialDemo || ex.entryResult !== "correct" || !state.settings.autoNextAfterCorrect) return;
  audioEngine.registerTimer(() => {
    if (state.currentView === "exercise" && state.settings.autoNextAfterCorrect) advanceJazzProgression(ex);
  }, holdForStageMoment(1200));
}

function advanceJazzProgression(ex) {
  if (ex !== state.currentExercise || !ex.entryResult || ex.isTutorialDemo) return;
  stopPlayback({ preserveStage: true });
  if (!handlePracticeMixNotationAdvance(ex, ex.entryResult)) generateExercise();
}

function finishJazzProgression(ex, skip = false) {
  if (ex !== state.currentExercise || ex.entryResult || (!skip && !jazzProgressionReady(ex))) return;
  stopPlayback({ preserveStage: true });
  if (!skip) {
    const empty = ex.draft.indexOf(null);
    if (empty >= 0) {
      ex.activePos = empty;
      syncJazzProgression(ex, "[data-jazz-choice]");
      return;
    }
    ex.errors = ex.draft.flatMap((d, i) => d === ex.degrees[i] ? [] : [i]);
    if (ex.errors.length) {
      if (!ex.isTutorialDemo && !ex.hadWrongAttempt) {
        const chosen = JAZZ_PROGRESSIONS_BY_LEVEL[ex.level].ids.find(id =>
          JAZZ_SEQUENCES[id].every((d, i) => d === ex.draft[i]));
        noteSessionReviewAnswer(ex, false, chosen);
        resetExerciseStreakOnAttempt(ex);
      }
      ex.activePos = ex.errors[0];
      syncJazzProgression(ex, "[data-jazz-choice]");
      return;
    }
  }
  ex.entryResult = skip ? "skip" : "correct";
  ex.isSolved = state.exerciseSolved = !skip;
  ex.errors = [];
  if (ex.isTutorialDemo) {
    prepareAudioNonBlocking();
    syncJazzProgression(ex);
    completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
    return;
  }
  if (skip) {
    noteFocusDrillSkipped(ex);
    resetExerciseStreakOnAttempt(ex);
  } else {
    noteSessionReviewAnswer(ex, true);
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
  }
  syncJazzProgression(ex, "[data-entry-check]");
  if (!skip && shouldPlayCorrectAnswerAudio()) playJazzProgression(ex);
  else scheduleJazzProgressionAdvance(ex);
}

function jazzProgressionHint() {
  return tr("Höre die Tonika und dann die Folge. Trage die fehlenden Akkorde ein.",
    "Listen to the tonic, then the progression. Fill in the missing chords.");
}

function jazzProgressionLevelLabel(level) {
  return [
    tr("Anfang in Dur", "Opening in major"),
    tr("Auflösung in Moll", "Resolving to minor"),
    tr("Dur-Turnaround", "Major turnaround"),
    tr("Tritonussubstitution", "Tritone substitution")
  ][level - 1];
}

function jazzProgressionTip(level) {
  return [
    tr("Beginnt der Bass auf der zweiten oder vierten Stufe?", "Does the bass start on the second or fourth degree?"),
    tr("Am Ende hörst du einen Molldreiklang.", "The last chord is a minor triad."),
    tr("Achte auf die Terz im zweiten Akkord.", "Listen for the third of the second chord."),
    tr("Fällt der Bass am Schluss um einen Halbton?", "Does the bass fall a semitone at the end?")
  ][level - 1];
}

function renderJazzProgressionLevels(container) {
  container.innerHTML = `<div class="subpage-section">
    <h3 class="subpage-section-title">${escapeHtml(getLocalizedMixModeLabel(JAZZ_PROGRESSIONS))}</h3>
    <p class="subpage-section-desc">${escapeHtml(jazzProgressionHint())}</p>
    <div class="subpage-nodes-grid">${getExerciseModeSpec(JAZZ_PROGRESSIONS).levels.map(level => `
      <button class="subpage-node-btn" data-launch-jazz-progression="${level}" data-level-num="${level}">
        <span class="node-circle ${level <= 2 ? "circle-sage" : "circle-peach"}">${level}</span>
        <span class="node-title">${escapeHtml(jazzProgressionLevelLabel(level))}</span>
        <span class="node-sub" dir="ltr">${["ii7 / IVmaj7", "iiø7 / iv7", "vi7 / VI7", "V7 / ♭II7"][level - 1]}</span>
      </button>`).join("")}</div></div>`;
  container.querySelectorAll("[data-launch-jazz-progression]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyModeAndLevelFromConfig({ mode: JAZZ_PROGRESSIONS, level: Number(btn.dataset.launchJazzProgression) });
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
}

function syncJazzProgression(ex, focus) {
  renderJazzProgression({ ex });
  renderJazzProgressionControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  if (focus) document.querySelector(focus)?.focus({ preventScroll: true });
  queueFitExerciseLayout(false);
  announceForScreenReader(document.getElementById("inputPromptText").textContent);
}

function enterJazzProgressionChord(ex, d) {
  if (ex.entryResult || ex !== state.currentExercise || ex.activePos >= ex.fields || !ex.pool.includes(d)) return;
  ex.draft[ex.activePos] = d;
  ex.errors = ex.errors.filter(i => i !== ex.activePos);
  const next = ex.errors[0] ?? ex.draft.indexOf(null);
  if (next >= 0) ex.activePos = next;
  syncJazzProgression(ex, next >= 0 ? "[data-jazz-choice]" : "[data-entry-check]");
}

function renderJazzProgression({ ex }) {
  const pos = ex.activePos;
  const wrong = ex.errors.includes(pos);
  const resolved = Boolean(ex.entryResult);
  const position = tf("Akkord {n}", "Chord {n}", { n: pos + 1 });
  document.getElementById("moduleTitleText").textContent = getLocalizedMixModeLabel(ex.type);
  document.getElementById("targetBarBadge").textContent = tf("{n} Akkorde", "{n} chords", { n: ex.degrees.length });
  document.getElementById("moduleKeyBtn").classList.toggle("hidden", Boolean(ex.isTutorialDemo));
  document.getElementById("inputPromptText").textContent = resolved ? tr("Lösung", "Solution")
    : wrong ? tf("Korrigiere Akkord {n}", "Check chord {n}", { n: pos + 1 })
    : tf("Welcher Akkord an Stelle {n}?", "Which chord at position {n}?", { n: pos + 1 });
  document.getElementById("tonicRefRow").classList.remove("hidden");
  const tonic = document.getElementById("tonicRefBtn");
  tonic.classList.remove("hidden");
  tonic.title = tr("Tonika abspielen", "Play tonic chord");
  document.getElementById("tonicRefLabel").textContent = tr("Tonika", "Tonic");
  const repeat = document.getElementById("repeatToneBtn");
  repeat.classList.remove("hidden");
  const repeatText = repeat.querySelector("span");
  if (repeatText) repeatText.textContent = position;
  else repeat.textContent = position;
  repeat.title = position;

  const grid = document.getElementById("barsGrid");
  grid.className = "bars-grid is-cadence-dictation is-symbols-only";
  grid.innerHTML = `<div class="cd-pos-strip jazz-positions" dir="ltr" style="--cd-cols:${ex.degrees.length}">
    ${ex.degrees.map((d, i) => {
      const shown = resolved ? d : ex.draft[i];
      const error = ex.errors.includes(i);
      const value = shown ? jazzProgressionLabel(ex, shown) : "?";
      return `<button type="button" class="cd-pos-card${pos === i ? " is-selected" : ""}${error ? " is-wrong" : ""}"
        data-jazz-pos="${i}" aria-pressed="${pos === i}" aria-invalid="${error}"
        aria-label="${escapeHtml(formatEntryStatusLabel(`${i + 1}: ${value}`, error ? "wrong" : ""))}" ${!resolved && i >= ex.fields ? "disabled" : ""}>
        <span class="cd-pos-num">${i + 1}${error ? " ×" : ""}</span>
        <span class="cd-pos-sym">${escapeHtml(value)}</span>
      </button>`;
    }).join("")}</div>`;
  grid.querySelectorAll("[data-jazz-pos]").forEach(btn => btn.addEventListener("click", () => {
    ex.activePos = Number(btn.dataset.jazzPos);
    syncJazzProgression(ex, `[data-jazz-pos="${ex.activePos}"]`);
  }));
  if (ex.isTutorialDemo) return;
  setCentralStageMode(ex.mixWarning || wrong ? "stage-wrong" : ex.isSolved ? "stage-playing" : "stage-idle");
  updateStageMascot(ex.isSolved ? "happy" : wrong ? "thinking" : "idle");
  document.getElementById("stageSubtext").textContent = resolved ? ex.keyName : wrong ? tr("NOCH NICHT GANZ", "NOT QUITE") : tr("Tonika + Folge", "Tonic + progression");
  document.getElementById("stageMainText").textContent = ex.mixWarning || (ex.isSolved
    ? tr("Akkordfolge richtig!", "Progression correct!")
    : resolved ? tr("Übersprungen", "Skipped") : jazzProgressionLevelLabel(ex.level));
  document.getElementById("stageFunctionText").textContent = resolved ? ex.targetItem.label
    : wrong ? tr("Vergleiche deine Eingabe mit der Lösung.", "Compare your entry with the solution.")
    : jazzProgressionTip(ex.level);
  renderStageStreakUI();
}

function renderJazzProgressionControls({ ex, btnGrid }) {
  const resolved = Boolean(ex.entryResult);
  const pos = ex.activePos;
  const label = d => escapeHtml(jazzProgressionLabel(ex, d));
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "cadence-dict-grid");
  btnGrid.innerHTML = "";
  if (resolved && ex.isTutorialDemo) return;
  const actions = [];
  if (ex.mixWarning) {
    actions.push(`<button class="cd-soft-btn" data-jazz-mixer>${tr("Mixer öffnen", "Open mixer")}</button>`);
  } else if (ex.errors.includes(pos)) {
    actions.push(`<button class="cd-soft-btn" data-jazz-play="draft">▶ ${tr("Eingabe", "Entry")} <bdi dir="ltr">${label(ex.draft[pos])}</bdi></button>
      <button class="cd-soft-btn" data-jazz-play="single">▶ ${tr("Lösung", "Solution")} <bdi dir="ltr">${label(ex.degrees[pos])}</bdi></button>`);
  } else if (!resolved && ex.level === 4 && pos === 1) {
    for (const id of JAZZ_PROGRESSIONS_BY_LEVEL[4].ids) {
      actions.push(`<button class="cd-soft-btn" data-jazz-example="${id}" dir="ltr">▶ ${JAZZ_SEQUENCES[id].map(label).join(" – ")}</button>`);
    }
  } else if (resolved && !state.practiceMix?.active && !ex.isTutorialDemo) {
    actions.push(`<button class="cd-soft-btn" data-jazz-guide>${tr("Jazzverbindungen verstehen", "Explore jazz progressions")}</button>`);
  }
  btnGrid.innerHTML = `<div class="jazz-entry">
    ${actions.length ? `<div class="cd-nav-bar">${actions.join("")}</div>` : ""}
    ${resolved ? "" : `<div class="cd-segment-tray" dir="ltr">
      ${ex.pool.map(d => `<button type="button" class="cd-segment-btn" data-jazz-choice="${d}" aria-pressed="${d === ex.draft[pos]}">${label(d)}</button>`).join("")}
    </div>`}
    <div class="entry-footer cd-footer">
      <button type="button" class="cd-soft-btn" data-jazz-toggle>${ex.absolute ? tr("Stufen", "Degrees") : tr("Akkorde", "Chords")}</button>
      <button type="button" class="btn-primary-action" data-entry-check="1" ${!resolved && ex.draft.includes(null) ? "disabled" : ""}>${resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check")}</button>
    </div></div>`;
  btnGrid.querySelectorAll("[data-jazz-choice]").forEach(btn =>
    btn.addEventListener("click", () => enterJazzProgressionChord(ex, btn.dataset.jazzChoice)));
  btnGrid.querySelector("[data-jazz-toggle]").addEventListener("click", () => {
    ex.absolute = !ex.absolute;
    syncJazzProgression(ex, "[data-jazz-toggle]");
  });
  btnGrid.querySelectorAll("[data-jazz-play]").forEach(btn =>
    btn.addEventListener("click", () => playJazzProgression(ex, btn.dataset.jazzPlay)));
  btnGrid.querySelectorAll("[data-jazz-example]").forEach(btn =>
    btn.addEventListener("click", () => playJazzProgression(ex, "example", btn.dataset.jazzExample)));
  btnGrid.querySelector("[data-jazz-mixer]")?.addEventListener("click", () => openMixerModal());
  btnGrid.querySelector("[data-jazz-guide]")?.addEventListener("click", () => openKnowledgeArticle("art-jazz-progressions", { returnView: "exercise" }));
  btnGrid.querySelector("[data-entry-check]").addEventListener("click", e => {
    if (e.detail > 1) return;
    if (resolved) advanceJazzProgression(ex);
    else finishJazzProgression(ex);
  });
}

function jazzProgressionGraphic(id = "major-two") {
  return `<svg viewBox="0 0 300 64" width="100%" aria-hidden="true" fill="currentColor" text-anchor="middle">
    ${JAZZ_SEQUENCES[id].map((d, i) => `<g transform="translate(${50 + i * 100},0)">
      <rect x="-45" y="2" width="90" height="60" rx="12" opacity="${i ? 0.06 : 0.15}"/>
      <text y="25" font-size="16" font-weight="700">${d}</text>
      <text y="48" font-size="14">${escapeHtml(jazzProgressionLabel({ keyCode: "C" }, d, true))}</text>
    </g>`).join("")}</svg>`;
}

registerExerciseMode(JAZZ_PROGRESSIONS, {
  generate: generateJazzProgression,
  play: ({ ex }) => playJazzProgression(ex),
  playReference: ex => playJazzProgression(ex, "tonic"),
  render: renderJazzProgression,
  renderAnswer: renderJazzProgressionControls,
  refreshLabels: refreshJazzProgressionLabels,
  levelLabel: jazzProgressionLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  focusScope: mode => ({
    mode, setting: getExerciseModeLevelSettingKey(mode), levels: getExerciseModeSpec(mode).levels,
    pool: level => JAZZ_PROGRESSIONS_BY_LEVEL[level].ids,
    label: id => JAZZ_SEQUENCES[id].join(" – ")
  }),
  tutorialGroup: JAZZ_PROGRESSIONS,
  tutorialRecipe: {
    groupId: JAZZ_PROGRESSIONS,
    title: () => getLocalizedMixModeLabel(JAZZ_PROGRESSIONS),
    lens: {
      ideaTitle: () => tr("Zwei Wege zur Tonika", "Two paths to the tonic"),
      ideaText: jazzProgressionHint,
      ideaMascotNote: () => tr("Der erste Klang gibt dir die Tonart vor. Die Nummerierung beginnt danach.", "The first sound sets the key. Start counting chords after it."),
      ideaSvg: () => jazzProgressionGraphic(),
      contrastTitle: () => tr("Gleicher Schluss, anderer Anfang", "Same ending, different opening"),
      contrastHint: () => tr("Vergleiche den ersten Basston.", "Compare the first bass note."),
      contrastDoneHint: () => tr("Beide Wege führen über G7 zu Cmaj7.", "Both paths lead through G7 to Cmaj7."),
      contrastSvg: key => jazzProgressionGraphic(key || "major-two"),
      contrastOptions: () => JAZZ_PROGRESSIONS_BY_LEVEL[1].ids.map((id, i) => ({
        id, tone: i ? "peach" : "sage", title: i ? "Fmaj7" : "Dm7",
        sub: JAZZ_SEQUENCES[id].join(" – "), play: () => playJazzExample(id)
      })),
      trickTitle: () => tr("Höre die Basslinie", "Follow the bass line"),
      tricks: () => [
        jazzProgressionTip(1),
        tr("Wähle ein Feld und höre den Akkord einzeln.", "Select a field to replay its chord."),
        tr("Wechsle zwischen Stufen und Akkordnamen. Deine Eingaben bleiben erhalten.", "Switch between degrees and chord names without losing your entries.")
      ],
      startCta: () => tr("Gemeinsam üben", "Practice together")
    },
    buildCuratedExample: () => ({ ...buildJazzProgression(1, "C", false, "major-two"), isTutorialDemo: true }),
    guided: {
      mode: "entry",
      listenTitle: () => tr("Von D nach C", "From D to C"),
      listenText: () => tr("Nach der Tonika hörst du Dm7, G7 und Cmaj7.", "After the tonic you hear Dm7, G7 and Cmaj7."),
      actTitle: () => tr("Ergänze den ersten Akkord", "Fill in the first chord"),
      actText: () => tr("Wähle ii7 (Dm7) und tippe auf „Prüfen“.", "Select ii7 (Dm7) and tap “Check”."),
      doneTitle: () => tr("Du hast ii–V–I erkannt!", "You recognized ii–V–I!"),
      doneText: ex => ex.targetItem.label,
      playConfirmation: ex => playJazzProgression(ex)
    },
    scaffold: {
      anchorText: ex => jazzProgressionLevelLabel(ex.level),
      tipText: ex => jazzProgressionTip(ex.level),
      ahaText: ex => ex.targetItem.label
    }
  }
});
