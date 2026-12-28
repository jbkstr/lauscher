/**
 * Lauscher • Prüfungsergebnis, Nachhören & Prüfungsverlauf
 *
 * Enthält Ergebnisansicht (#viewExamResult), Review-Audio-Wiedergabe sowie
 * Bestenliste und Prüfungsverlauf im Konto (#spaceExamHistoryCard).
 * Wird direkt nach js/exam.js geladen.
 */

"use strict";

function openExamResultView(examId, options = {}) {
  const historyList = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  const entry = options.entryObj || historyList.find(e => e.id === examId) || historyList[0] || null;
  if (!entry) return;

  state.activeExamResultId = entry.id;
  state.activeExamResultObj = entry;
  state.examSetupCategory = entry.categoryKey;
  state.examResultReturnView = options.returnView || state.examResultReturnView || "exam-setup";
  state.examResultReviewFilter = "all";
  state.activeExamIsNewBest = Boolean(options.isNewBest);
  state.activeExamRefreshPassed = Boolean(options.refreshPassed);

  renderExamResultView();
  switchView("exam-result", {
    skipHistoryPush: Boolean(options.fromHistory),
    fromHistory: Boolean(options.fromHistory),
    examCompletedTransition: true
  });
  document.getElementById("examResultTitle")?.focus?.({ preventScroll: true });
}

/** Rhythmus der Rückschau als Notenbild. Ältere Einträge ohne gespeicherte Kacheln behalten ihren Text. */
function buildExamRhythmReviewHTML(cellKeys) {
  if (!Array.isArray(cellKeys) || !cellKeys.length || !cellKeys.every(key => Object.hasOwn(RHYTHM_DICTATION_CELLS, key))) return "";
  const names = cellKeys.map(key => {
    const cell = getLocalizedRhythmCell(key);
    return cell.values ? getRhythmBarLabel(cell) : cell.label;
  });
  return `<span class="exam-review-rhythm" dir="ltr" role="img" aria-label="${escapeHtml(names.join("; "))}">${cellKeys.map(key => {
    const isBar = Boolean(RHYTHM_DICTATION_CELLS[key].values);
    return `<span class="exam-review-rhythm-cell${isBar ? " is-bar" : ""}">${getRhythmCellSVG(key, isBar ? 62 : 38, 26)}</span>`;
  }).join("")}</span>`;
}

function renderExamResultView() {
  const container = document.getElementById("examResultContent");
  const entry = state.activeExamResultObj ||
    (Array.isArray(state.profile?.examHistory) ? state.profile.examHistory.find(e => e.id === state.activeExamResultId) : null);
  if (!container) return;

  if (!entry) {
    container.innerHTML = `<div class="exam-history-empty">${escapeHtml(tr("Kein Prüfungsergebnis gefunden.", "No exam result found."))}</div>`;
    return;
  }

  const badge = getLauschebaerExamBadge(entry.percent);
  const preset = getExamPresetById(entry.categoryKey, entry.levelId);

  // Schwächstes Modul ermitteln
  let weakest = null;
  const breakdownRows = (entry.moduleBreakdown || []).map(b => {
    const pct = Math.max(0, Math.min(100, Math.round((b.earned / Math.max(1, b.total)) * 100)));
    if (!weakest || pct < weakest.pct) {
      weakest = { mode: b.mode, pct: pct };
    }
    const barCls = getExamPercentClass(pct);
    return `
      <div class="exam-breakdown-row">
        <div class="exam-breakdown-meta">
          <span class="exam-breakdown-name">${escapeHtml(getLocalizedExamModeName(b.mode))}</span>
          <span class="exam-breakdown-val ${barCls}">${escapeHtml(`${formatExamScoreVal(b.earned)} / ${b.total} · ${pct} %`)}</span>
        </div>
        <div class="exam-breakdown-bar">
          <div class="exam-breakdown-fill ${barCls}" style="width:${Math.max(pct > 0 ? 4 : 0, pct)}%;"></div>
        </div>
      </div>
    `;
  }).join("");

  const hasImprovableWeakest = Boolean(weakest && entry.percent < 100);
  const errItemsCount = (entry.reviewItems || []).filter(r => r.status !== "correct").length;
  const filterMode = state.examResultReviewFilter === "wrong" && errItemsCount > 0 ? "wrong" : "all";
  const visibleReviewItems = filterMode === "wrong"
    ? (entry.reviewItems || []).filter(r => r.status !== "correct")
    : (entry.reviewItems || []);

  const reviewHtml = visibleReviewItems.map((item, visiblePos) => {
    const itemIdx = (entry.reviewItems || []).indexOf(item);
    const snap = item.audioSnapshot;
    const isOk = item.status === "correct";
    const isPartial = item.status === "partial";
    const isSkipped = item.status === "skipped";
    const cardCls = isOk ? "is-correct" : (isPartial ? "is-partial" : (isSkipped ? "is-skipped" : "is-wrong"));
    const statusCls = isOk ? "is-ok" : (isPartial ? "is-warn" : (isSkipped ? "is-skip" : "is-err"));
    const statusIconKey = isOk
      ? "check"
      : (isPartial ? "partial" : (isSkipped ? "skip" : "cross"));
    const statusText = isOk
      ? tr("Richtig", "Correct")
      : (isPartial
          ? tf("Teils gelöst · {pts}", "Partly solved · {pts}", { pts: formatExamScoreVal(item.score) })
          : (isSkipped ? tr("Übersprungen", "Skipped") : tr("Falsch", "Wrong")));

    const targetDisplay = item.targetLabel || getExamChoiceDisplayText(item.mode, item.targetKey);
    const chosenDisplay = isSkipped
      ? tr("Übersprungen", "Skipped")
      : (item.chosenLabel || getExamChoiceDisplayText(item.mode, item.chosenKey));

    const isRhythmItem = ["rhythm-dictation", "rhythm-tap"].includes(item.mode);
    const targetRhythm = isRhythmItem ? buildExamRhythmReviewHTML(snap?.targetCellKeys) : "";
    const chosenRhythm = isRhythmItem && !isSkipped ? buildExamRhythmReviewHTML(snap?.chosenCellKeys) : "";

    const canPlayTarget = Boolean(snap && !snap.isVisualOnly);
    const canPlayChosen = Boolean(
      snap && !snap.isVisualOnly && !isSkipped && (
        snap.chosenKey || snap.chosenNoteName || snap.chosenFreqHz ||
        (Array.isArray(snap.chosenNotes) && snap.chosenNotes.length > 0) ||
        (Array.isArray(snap.chosenSlots) && snap.chosenSlots.length > 0) ||
        (Array.isArray(snap.chosenCellKeys) && snap.chosenCellKeys.length > 0) ||
        Array.isArray(snap.tapsMs)
      )
    );
    const canCompareAB = Boolean(
      !isOk && canPlayChosen && canPlayTarget &&
      !["melody", "rhythm-dictation", "rhythm-tap", "midi-scale"].includes(item.mode)
    );
    const isMidiPlayItem = typeof isMidiPlayMode === "function" && isMidiPlayMode(item.mode);

    return `
      <article class="exam-review-item ${cardCls}" data-review-idx="${itemIdx}">
        <span class="exam-review-tile ${statusCls}" aria-hidden="true">${getExamIconSVG(statusIconKey, 16)}</span>
        <div class="exam-review-body">
          <div class="exam-review-head">
            <span class="exam-review-q">${escapeHtml(tf("Frage {n} • {mod}", "Question {n} • {mod}", { n: item.qIndex || (visiblePos + 1), mod: getLocalizedExamModeName(item.mode) }))}</span>
            <span class="exam-review-status ${statusCls}">${escapeHtml(statusText)}</span>
          </div>
          ${isNotationSymbolsMode(item.mode) && snap && typeof buildNotationSymbolReviewHTML === "function" ? buildNotationSymbolReviewHTML(snap) : ""}
          ${isNotationStaffMode(item.mode) && snap && Number.isFinite(Number(snap.staffStep)) ? `
            <div class="exam-notation-review-staff">${buildNotationMiniStaffSVG(snap)}</div>
          ` : ""}
          <div class="exam-review-answers">
            <div class="exam-review-line">
              <span class="exam-review-lbl">${escapeHtml(isMidiPlayItem ? tr("Dein Spiel:", "Your play:") : tr("Deine Wahl:", "Your pick:"))}</span>
              <span>${chosenRhythm || escapeHtml(chosenDisplay)}${item.detailNote ? ` (${escapeHtml(item.detailNote)})` : ""}</span>
            </div>
            ${!isOk ? `
              <div class="exam-review-line">
                <span class="exam-review-lbl">${escapeHtml(tr("Richtig:", "Target:"))}</span>
                <strong class="exam-review-target">${targetRhythm || escapeHtml(targetDisplay)}</strong>
              </div>
            ` : ""}
          </div>
          ${canPlayTarget ? `
            <div class="exam-review-audio">
              ${canPlayChosen ? `<button type="button" class="btn-tool exam-review-audio-btn" data-review-play="${itemIdx}:chosen">${getExamIconSVG("play", 12)}<span>${escapeHtml(isMidiPlayItem ? tr("Mein Spiel", "My Play") : tr("Meine Wahl", "My Choice"))}</span></button>` : ""}
              <button type="button" class="btn-tool exam-review-audio-btn" data-review-play="${itemIdx}:target">${getExamIconSVG("play", 12)}<span>${escapeHtml(tr("Richtige Lösung", "Target Sound"))}</span></button>
              ${canCompareAB ? `<button type="button" class="btn-tool exam-review-audio-btn" data-review-play="${itemIdx}:compare">${getExamIconSVG("compare", 12)}<span>${escapeHtml(tr("A/B Vergleich", "A/B Compare"))}</span></button>` : ""}
            </div>
          ` : ""}
        </div>
      </article>
    `;
  }).join("");

  const newBestBadge = state.activeExamIsNewBest
    ? `<span class="exam-new-best-pill">${getExamIconSVG("star", 12)}<span>${escapeHtml(tr("Neuer Bestwert!", "New Best!"))}</span></span>`
    : "";

  const passHtml = isExamPassed(entry.percent)
    ? `<div id="examResultPass" class="exam-result-pass is-passed">${getExamIconSVG(state.activeExamRefreshPassed ? "refresh" : "check", 14)}<span>${escapeHtml(state.activeExamRefreshPassed
        ? tr("Wiederholung bestanden", "Repeat passed")
        : tr("Bestanden", "Passed"))}</span></div>`
    : `<div id="examResultPass" class="exam-result-pass">${escapeHtml(tf("Noch nicht bestanden · Ziel: {n} %", "Not passed yet · Goal: {n} %", { n: EXAM_PASS_PERCENT }))}</div>`;

  const reviewFilterHtml = errItemsCount > 0
    ? `
      <div class="exam-seg exam-seg-2 exam-review-filter-row" role="group" aria-label="${escapeHtml(tr("Fragen- & Fehler-Rückschau", "Question & Error Audio Review"))}">
        <button type="button" class="exam-seg-btn ${filterMode === "all" ? "active" : ""}" aria-pressed="${filterMode === "all" ? "true" : "false"}" data-review-filter="all">
          ${escapeHtml(tf("Alle ({tot})", "All ({tot})", { tot: (entry.reviewItems || []).length }))}
        </button>
        <button type="button" class="exam-seg-btn ${filterMode === "wrong" ? "active" : ""}" aria-pressed="${filterMode === "wrong" ? "true" : "false"}" data-review-filter="wrong">
          ${escapeHtml(tf("Nur Fehler ({n})", "Errors Only ({n})", { n: errItemsCount }))}
        </button>
      </div>
    `
    : "";

  container.innerHTML = `
    <section class="exam-result-hero ${badge.tierCls}">
      <div class="exam-result-emblem ${badge.emblemCls}" aria-hidden="true">${getExamIconSVG(badge.iconKey, 24)}</div>
      <div id="examResultScore" class="exam-result-score">${escapeHtml(`${entry.percent} %`)}</div>
      ${passHtml}
      <h2 id="examResultTitle" class="exam-result-title" tabindex="-1" aria-labelledby="examResultScore examResultPass examResultTitle">${escapeHtml(getExamEntryTitle(entry))}</h2>
      <div class="exam-result-badge-row">
        <span class="exam-badge-pill ${badge.emblemCls}">${escapeHtml(badge.title)}</span>
        ${newBestBadge}
      </div>
      <p class="exam-result-sub">${escapeHtml(badge.sub)}</p>
      <div class="exam-metrics-strip">
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(`${formatExamScoreVal(entry.earnedScore)} / ${entry.totalQuestions}`)}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Gelöst", "Solved"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(formatExamDuration(entry.durationSec))}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Dauer", "Duration"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(entry.feedbackMode === "instant" ? tr("Sofort", "Instant") : tr("Blind", "Blind"))}</span>
          <span class="exam-metric-lbl">${escapeHtml(entry.categoryKey === "mixed" && entry.maxReplays === 0 && (preset?.maxReplays === 2 || preset?.slots.some(slot => slot.maxReplays === 2)) ? tr("Je nach Frage", "Varies by question") : entry.maxReplays === 0 ? tr("Unbegrenzt", "Unlimited") : tr("Max. 2× Replay", "Max 2× Replay"))}</span>
        </div>
      </div>
    </section>

    <section class="exam-result-actions">
      ${hasImprovableWeakest ? `
        <button id="examPracticeWeakestBtn" type="button" class="btn-primary-action">
          ${escapeHtml(tf("Gezielt üben: {mod}", "Practice Next: {mod}", { mod: getLocalizedExamModeName(weakest.mode) }))}
        </button>
      ` : ""}
      <div class="exam-result-actions-row">
        <button id="examRetryBtn" type="button" class="btn-secondary-action exam-retry-btn">${escapeHtml(tr("Prüfung wiederholen", "Retry Exam"))}</button>
        <button id="examMoreExamsBtn" type="button" class="btn-secondary-action exam-more-btn">${escapeHtml(tr("Weitere Prüfungen", "More Exams"))}</button>
      </div>
    </section>

    ${breakdownRows ? `
      <section class="exam-result-section">
        <div class="exam-sec-head">
          <h3 class="exam-sec-title">${escapeHtml(tr("Aufschlüsselung nach Übungen", "Breakdown by Exercise"))}</h3>
        </div>
        <div class="exam-card-group exam-breakdown-list">${breakdownRows}</div>
      </section>
    ` : ""}

    <section class="exam-result-section">
      <div class="exam-sec-head">
        <h3 class="exam-sec-title">${escapeHtml(tr("Fragen- & Fehler-Rückschau", "Question & Error Audio Review"))}</h3>
      </div>
      ${reviewFilterHtml}
      <div class="exam-card-group exam-review-list">${reviewHtml}</div>
    </section>
  `;

  document.getElementById("examPracticeWeakestBtn")?.addEventListener("click", () => {
    if (weakest) launchWeakestExamModule(entry, weakest.mode);
  });
  document.getElementById("examRetryBtn")?.addEventListener("click", () => {
    startCategoryExam(entry.categoryKey, entry.levelId);
  });
  document.getElementById("examMoreExamsBtn")?.addEventListener("click", () => {
    openExamSetupPage(entry.categoryKey);
  });

  container.querySelectorAll("[data-review-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.examResultReviewFilter = btn.dataset.reviewFilter === "wrong" ? "wrong" : "all";
      renderExamResultView();
    });
  });

  container.querySelectorAll("[data-review-play]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [idxStr, side] = String(btn.dataset.reviewPlay || "").split(":");
      const idx = parseInt(idxStr, 10);
      if (Number.isInteger(idx)) {
        playExamReviewAudio(entry, idx, side || "target");
      }
    });
  });
}

function launchWeakestExamModule(entry, weakestMode) {
  if (!entry || !weakestMode) return;
  const preset = getExamPresetById(entry.categoryKey, entry.levelId);
  const slot = entry.categoryKey === "mixed" ? preset?.slots.find(source => source.mode === weakestMode) : preset;
  if (slot?.apply) {
    if (entry.categoryKey === "mixed") Object.assign(state.settings, MIXED_EXAM_DEFAULT_OPTIONS);
    Object.assign(state.settings, slot.apply);
  }
  state.setMode(weakestMode);
  state.exerciseReturnView = "exam-result";
  switchView("exercise");
}

function playSingleExamReviewSnapshot(snap, side) {
  if (!snap) return 0;
  const key = side === "chosen" ? snap.chosenKey : snap.targetKey;
  const currentId = audioEngine.playbackId;
  const type = snap.type;

  if (isNotationTheoryMode(type)) {
    if (!getNotationTheoryPool(type, getNotationMaxLevel(type)).includes(key)) return 0;
    const ex = {
      type, reviewKey: snap.targetKey,
      rootStep: Number.isInteger(snap.rootStep) ? Math.max(-2, Math.min(3, snap.rootStep)) : 0,
      meterVariant: Number.isInteger(snap.meterVariant) ? Math.max(0, Math.min(3, snap.meterVariant)) : 0
    };
    if (type === "notation-meter") ex.groups = notationMeterBar(key, ex.meterVariant);
    return playNotationTheoryExample(ex, key);
  }

  if (type === "cadence" || type === "cadence-ending" || type === "modulation") {
    const bpm = snap.activeBpm || 120;
    const timing = getCadenceStepTiming(bpm, snap.activeTimeSig || "4/4");
    let bars = Array.isArray(snap.bars) ? [...snap.bars] : [];
    if (type === "modulation") {
      if (side === "chosen" && Array.isArray(snap.chosenBars)) bars = snap.chosenBars;
    } else if (type === "cadence-ending") {
      if (side === "chosen" && key) {
        const altKeys = buildCadenceEndingAlternativeKeys({
          degreeKeys: snap.degreeKeys, tonality: snap.tonality, endingLevel: snap.endingLevel
        }, key);
        if (altKeys) bars = voiceCadenceProgression(altKeys, snap.rootMidi || 60).map(v => ({ notes: v.notes, bass: v.bass }));
      }
    } else if (side === "chosen" && key && HARMONIC_DATA.degrees[key] && Number.isInteger(snap.targetIndex) && bars[snap.targetIndex]) {
      if (snap.voiceLed && Array.isArray(snap.keys) && snap.keys.length === bars.length) {
        const keys = [...snap.keys];
        keys[snap.targetIndex] = key;
        const v = voiceCadenceProgression(keys, snap.rootMidi || 60)[snap.targetIndex];
        bars[snap.targetIndex] = { notes: v.notes, bass: v.bass };
      } else {
        const ch = buildChordNotes(snap.rootMidi || 60, HARMONIC_DATA.degrees[key]);
        bars[snap.targetIndex] = { notes: ch.chordNotes, bass: ch.bassNote };
      }
    }
    return playCadenceBarsOnce(bars, { timing, playbackId: currentId });
  }

  if (isChordQualityMode(type)) {
    const def = key ? getLocalizedChordDef(key) : null;
    const rawNotes = side === "chosen" && def
      ? getChordQualityVoicing(key, snap.chordLevel || 1).offsets.map(s => midiToNote((snap.rootMidi || 60) + s))
      : (Array.isArray(snap.targetNotes) ? snap.targetNotes : []);
    if (isChordArpeggioMode(type)) {
      const seqNotes = type === "chord-arp-down" ? [...rawNotes].reverse() : rawNotes;
      const { stepMs, noteDurSec, lastNoteDurSec, cycleMs } = getChordArpeggioPromptTiming(seqNotes.length, snap.activeBpm || 90);
      seqNotes.forEach((n, idx) => {
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([n], idx === seqNotes.length - 1 ? lastNoteDurSec : noteDurSec, null, "cadence", {
            phrase: sequencePhrasing("arpeggio", idx, seqNotes.length)
          });
        }, idx * stepMs);
      });
      return cycleMs;
    }
    audioEngine.playStep(rawNotes, 1.2, null, "cadence");
    return 1250;
  }

  if (type && type.startsWith("interval-")) {
    const def = key ? getLocalizedIntervalDef(key) : null;
    const semi = def ? def.semitones : 0;
    const rootMidi = snap.rootMidi || 60;
    const targetMidi = rootMidi + (snap.directionSign || 1) * semi;
    const secondNote = (side !== "chosen" && snap.targetNote) ? snap.targetNote : midiToNote(targetMidi);
    const refNote = snap.refNote || midiToNote(rootMidi);
    return playMelodicIntervalPair(refNote, secondNote, {
      bpm: snap.activeBpm || 90,
      playHarmonicAfter: Boolean(snap.playHarmonicAfter),
      playbackId: currentId,
      stepMode: "cadence"
    });
  }

  if (type === "chord-inversions") {
    let notes = snap.targetNotes || [];
    if (side === "chosen" && key) {
      const invDef = getLocalizedChordInversionDef(key);
      if (invDef) {
        notes = buildChordVoicingForSpacing(snap.rootMidi || 60, snap.chordKey || "maj", invDef.stepIndex, snap.voicing || "triad", snap.currentKey || "C").notes;
      }
    }
    audioEngine.playStep(notes, 1.2, null, "cadence");
    return 1250;
  }

  if (type === "chord-type-inversion") {
    let notes = snap.targetNotes || [];
    if (side === "chosen" && key) {
      const parsed = parseChordTypeInversionKey(key);
      if (parsed) {
        notes = buildChordVoicingForSpacing(snap.rootMidi || 60, parsed.chordKey, parsed.stepIndex, snap.voicing || "triad", snap.currentKey || "C").notes;
      }
    }
    audioEngine.playStep(notes, 1.2, null, "cadence");
    return 1250;
  }

  if (type === "solfege") {
    const refNote = snap.refNote || midiToNote(snap.rootMidi || 60);
    const noteName = side === "chosen" ? snap.chosenNoteName : snap.targetNoteName;
    if (!noteName) return 0;
    const { stepMs, note1DurSec, note2DurSec } = getMelodicIntervalTiming(snap.activeBpm || 90);
    audioEngine.playStep([refNote], note1DurSec, null, "interval", intervalNoteOptions(refNote, noteName, 0));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep([noteName], note2DurSec, null, "interval", intervalNoteOptions(refNote, noteName, 1));
    }, stepMs);
    return stepMs + Math.round(note2DurSec * 1000) + 120;
  }

  if (isNotationMode(type)) {
    if (isNotationIntervalMode(type)) {
      playNotationInterval(snap.targetNotes, snap.melodic);
      return 1150;
    }
    if (snap.isChord) {
      const notes = side === "chosen" ? snap.chosenNotes : snap.targetNotes;
      if (Array.isArray(notes) && notes.length > 0) {
        audioEngine.playStep(notes, 1.15, null, "interval");
        return 1200;
      }
    }
    const noteName = side === "chosen" ? snap.chosenNoteName : snap.targetNoteName;
    if (noteName) audioEngine.playStep([noteName], 1.05, null, "interval");
    return 1100;
  }

  if (type === "melody") {
    const rawSlots = side === "chosen" && Array.isArray(snap.chosenSlots) ? snap.chosenSlots : (snap.targetSlots || []);
    const bpm = snap.activeBpm || 90;
    const beatSec = 60 / bpm;
    const beatMs = beatSec * 1000;
    const isSteady = snap.melodyStyle === "steady" || !snap.melodyStyle;
    const isDictation = snap.melodyStyle === "dictation";
    const beatsPerBar = snap.beatsPerBar || 4;

    let accBeats = 0;
    const items = rawSlots.map((s, idx) => {
      const durBeats = Number(s.durationBeats) || (isSteady ? 2 : 1);
      const beatOffset = (side === "chosen" && isDictation)
        ? accBeats
        : (Number.isFinite(Number(s.beatOffset)) ? Number(s.beatOffset) : idx * 2);
      accBeats = beatOffset + durBeats;
      return {
        noteName: s.noteName,
        beatOffset: beatOffset,
        durationBeats: durBeats,
        velocity: s.velocity || 0.88
      };
    });

    const totalBeats = items.length > 0
      ? Math.max(snap.totalMelodyBeats || 0, ...items.map(it => it.beatOffset + it.durationBeats))
      : 4;
    const baseAudioTime = getAudioClockSec() + 0.04;
    const lookaheadMs = 95;

    if (!isSteady && snap.melodyPulse) {
      const clickEvents = [];
      const totalClicks = Math.ceil(totalBeats);
      for (let b = 0; b < totalClicks; b++) {
        clickEvents.push([
          Math.round(b * beatMs),
          b % beatsPerBar === 0 ? "accent" : "tick",
          b % beatsPerBar === 0 ? 0.56 : 0.36
        ]);
      }
      audioEngine.playRhythmSequence(clickEvents, baseAudioTime);
    }

    items.forEach(it => {
      const delayMs = Math.round(it.beatOffset * beatMs);
      const timerDelay = Math.max(0, delayMs - lookaheadMs);
      const durSec = Math.max(0.16, it.durationBeats * beatSec * 0.86);
      const targetAt = baseAudioTime + delayMs / 1000;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([it.noteName], durSec, null, "melody-note", {
          atTime: targetAt,
          velocity: it.velocity
        });
      }, timerDelay);
    });

    return Math.round(totalBeats * beatMs) + 180;
  }

  if (type === "rhythm-meter") {
    const res = buildRhythmMeterEvents(key || "4/4", snap.activeBpm || 90, 1, false);
    audioEngine.playRhythmSequence(res.events, getAudioClockSec() + 0.04);
    return Math.round(res.totalMs) + 120;
  }

  if (type === "rhythm-dictation") {
    const keys = side === "chosen" && Array.isArray(snap.chosenCellKeys) ? snap.chosenCellKeys : (snap.targetCellKeys || []);
    const beatMs = 60000 / (snap.activeBpm || 90);
    if (snap.barBeats) {
      const plan = planRhythmBars(keys.length, snap.barBeats, false, null, false);
      scheduleRhythmBars(plan, keys.map(getLocalizedRhythmCell), snap.barBeats, beatMs,
        getAudioClockSec() + 0.04, audioEngine.playbackId);
      return Math.round(plan.totalBeats * beatMs) + 150;
    }
    const events = [];
    for (let b = 0; b < 4; b++) {
      events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.52 : 0.36]);
      const cell = getChoiceItem("rhythm-dictation", keys[b]);
      if (cell && Array.isArray(cell.offsets)) {
        cell.offsets.forEach(off => events.push([Math.round((b + off) * beatMs), "clave", 0.96]));
      }
    }
    audioEngine.playRhythmSequence(events, getAudioClockSec() + 0.04);
    return Math.round(4 * beatMs) + 150;
  }

  if (type === "rhythm-tap") {
    const beatMs = 60000 / (snap.activeBpm || 90);
    const beatsPerBar = snap.beatsPerBar || 4;
    const events = [];
    for (let b = 0; b < beatsPerBar; b++) {
      events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.56 : 0.38]);
    }
    if (side === "chosen" && Array.isArray(snap.tapsMs)) {
      snap.tapsMs.forEach(t => {
        events.push([Math.max(0, Math.round(t)), "clave", 0.96]);
      });
    } else if (Array.isArray(snap.expectedOffsets)) {
      snap.expectedOffsets.forEach(t => {
        events.push([Math.max(0, Math.round(t)), "clave", 0.96]);
      });
    }
    audioEngine.playRhythmSequence(events, getAudioClockSec() + 0.04);
    return Math.round(beatsPerBar * beatMs) + 220;
  }

  if (type === "rhythm-groove") {
    const res = buildRhythmGrooveEvents(
      { grooveKind: snap.grooveKind || "style", bars: snap.bars || [], targetItem: { key: key || "backbeat" } },
      key || "backbeat",
      snap.activeBpm || 90
    );
    audioEngine.playRhythmSequence(res.events, getAudioClockSec() + 0.04);
    return Math.round(res.totalMs) + 150;
  }

  if (type === "prod-tone") {
    const hz = side === "chosen" && snap.chosenFreqHz ? snap.chosenFreqHz : snap.targetFreqHz;
    if (hz) audioEngine.playProductionTone(hz, 1.1);
    return 1150;
  }

  if (type === "prod-eq-noise") {
    const hz = side === "chosen" && snap.chosenFreqHz ? snap.chosenFreqHz : snap.targetFreqHz;
    if (hz) {
      audioEngine.playProductionNoiseEQ({
        mode: "boost-only",
        freqHz: hz,
        q: snap.q || 2.8,
        gainDb: snap.boostDb || 4,
        durationSec: 1.15
      });
    }
    return 1220;
  }

  if (type === "prod-soundstage" && snap.arrangement) {
    const soloId = side === "target" ? snap.targetInstrumentId : null;
    const totalMs = audioEngine.playSoundstageMix(snap.arrangement, { soloTrackId: soloId });
    return Math.min(3400, totalMs || 2600);
  }

  if (type === "prod-eq-mix" && snap.arrangement && typeof buildProdEqMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const parsed = typeof parseStudioEqChoiceKey === "function" ? parseStudioEqChoiceKey(pickKey) : { direction: "boost", bandKey: pickKey };
    const def = typeof getLocalizedProdFreq === "function" ? getLocalizedProdFreq(parsed.bandKey) : null;
    const gainAbs = Math.abs(Number(snap.gainDb) || 8);
    const gainDb = parsed.direction === "cut" ? -gainAbs : gainAbs;
    const q = Number(snap.q) || 1.6;
    const eqParams = {
      freqHz: def?.freqHz || snap.freqHz || 1000,
      q,
      gainDb,
      makeupGain: typeof computeStudioEqMakeupGain === "function" ? computeStudioEqMakeupGain(gainDb, q) : 1
    };
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdEqMixOptions(snap, eqParams),
      bypassed: false
    });
    return Math.min(3600, totalMs || 2600);
  }

  if (type === "prod-balance" && snap.arrangement && typeof buildProdBalanceMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const z = typeof getProdBalanceZoneDef === "function" ? getProdBalanceZoneDef(pickKey, 2) : { db: Number(pickKey) || 0 };
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdBalanceMixOptions(snap, { [snap.targetInstrumentId]: z.db }),
      bypassed: false
    });
    return Math.min(3600, totalMs || 2600);
  }

  if (type === "prod-reverb" && snap.arrangement && typeof buildProdReverbMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdReverbMixOptions(snap, { [snap.targetInstrumentId]: pickKey }),
      bypassed: false
    });
    return Math.min(4200, totalMs || 3200);
  }

  if (type === "prod-comp" && snap.arrangement && typeof buildProdCompMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const lvl = snap.level || 2;
    const preset = lvl === 1
      ? (pickKey === snap.targetKey ? STUDIO_COMP_PRESETS.ab_comp : STUDIO_COMP_PRESETS.off)
      : (typeof getProdCompPresetForChoice === "function" ? getProdCompPresetForChoice(pickKey, lvl) : snap.compPreset);
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdCompMixOptions(snap, preset),
      bypassed: false
    });
    return Math.min(3600, totalMs || 2600);
  }

  if (type === "midi-interval") {
    const refNote = snap.refNote;
    const secondNote = side === "chosen" ? snap.chosenNoteName : snap.targetNoteName;
    if (!refNote || !secondNote) return 0;
    audioEngine.playStep([refNote], 0.55, null, "interval", intervalNoteOptions(refNote, secondNote, 0));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep([secondNote], 0.9, null, "interval", intervalNoteOptions(refNote, secondNote, 1));
    }, 480);
    return 1420;
  }

  if (type === "midi-chord") {
    const notes = side === "chosen" ? snap.chosenNotes : snap.targetNotes;
    if (!Array.isArray(notes) || notes.length === 0) return 0;
    audioEngine.playStep(notes, 1.35, null, "chord", { velocity: 0.78 });
    return 1400;
  }

  if (type === "midi-scale") {
    const notes = side === "chosen" ? snap.chosenNotes : snap.targetNotes;
    if (!Array.isArray(notes) || notes.length === 0) return 0;
    const stepMs = 230;
    notes.forEach((n, idx) => {
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([n], idx === notes.length - 1 ? 0.7 : 0.34, null, "interval", { velocity: 0.78, phrase: sequencePhrasing("scale", idx, notes.length) });
      }, idx * stepMs);
    });
    return Math.max(0, notes.length - 1) * stepMs + 750;
  }

  if (type && type.startsWith("modes-")) {
    const modeDef = key ? getLocalizedModeDef(key) : null;
    if (modeDef) {
      return playModeExercisePattern({ type: type, rootMidi: snap.rootMidi || 60, anchorBass: snap.anchorBass }, modeDef, 0);
    }
  }
  return 0;
}

function playExamReviewAudio(entry, itemIdx, side = "target") {
  const item = entry?.reviewItems?.[itemIdx];
  const snap = item?.audioSnapshot;
  if (!snap) return;

  prepareAudioNonBlocking();
  stopPlayback();
  const playId = audioEngine.playbackId;

  if (side === "compare") {
    const firstMs = playSingleExamReviewSnapshot(snap, "chosen");
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playId) return;
      playSingleExamReviewSnapshot(snap, "target");
    }, Math.max(450, firstMs + 280));
    return;
  }

  playSingleExamReviewSnapshot(snap, side === "chosen" ? "chosen" : "target");
}

// Konto: Bestwert je Kategorie (zuletzt geprüfte zuerst, höchstens 3); der volle Verlauf steht im Konto-Blatt
const EXAM_BEST_LIST_LIMIT = 3;

function renderExamBestList(history) {
  const listEl = document.getElementById("spaceExamBestList");
  const allBtn = document.getElementById("spaceExamAllBtn");
  if (allBtn) {
    allBtn.classList.toggle("hidden", history.length === 0);
    allBtn.textContent = history.length > 0 ? tf("Alle ({n})", "All ({n})", { n: history.length }) : "";
  }
  if (!listEl) return;
  if (history.length === 0) {
    listEl.innerHTML = `
      <div class="account-row account-row-empty">
        <span class="account-row-tile tile-neutral" aria-hidden="true">${getExamIconSVG("trophy", 20)}</span>
        <span class="account-row-sub">${escapeHtml(tr(
          "Noch keine Prüfung abgelegt. Öffne auf der Startseite eine Kategorie und wähle „Kategorie-Prüfung ablegen“.",
          "No exams completed yet. Open any category on Home and tap “Take Category Exam”."
        ))}</span>
      </div>
    `;
    return;
  }

  const byCategory = new Map();
  history.forEach(entry => {
    const key = entry.categoryKey;
    const pct = Number(entry.percent) || 0;
    const ts = Number(entry.completedAt) || 0;
    const cur = byCategory.get(key);
    if (!cur) {
      byCategory.set(key, { best: entry, lastAt: ts });
      return;
    }
    cur.lastAt = Math.max(cur.lastAt, ts);
    const bestPct = Number(cur.best.percent) || 0;
    if (pct > bestPct || (pct === bestPct && ts > (Number(cur.best.completedAt) || 0))) cur.best = entry;
  });
  const rows = [...byCategory.entries()]
    .sort((a, b) => b[1].lastAt - a[1].lastAt)
    .slice(0, EXAM_BEST_LIST_LIMIT);

  const bestLabel = tr("Bestwert", "Best");
  listEl.innerHTML = rows.map(([categoryKey, { best }]) => {
    const preset = getExamPresetById(best.categoryKey, best.levelId);
    const levelShort = preset ? getExamPresetTitleText(preset) : tf("Stufe {n}", "Level {n}", { n: best.levelNumber });
    const tile = typeof getAccountCategoryTileHtml === "function" ? getAccountCategoryTileHtml(categoryKey) : "";
    return `
      <button type="button" class="account-row account-exam-row" data-open-exam-result="${escapeHtml(best.id)}">
        ${tile}
        <span class="account-row-text">
          <span class="account-row-title">${escapeHtml(getCategoryTitle(categoryKey))}</span>
          <span class="account-row-sub">${escapeHtml(`${levelShort} · ${formatExamDate(best.completedAt)}`)}</span>
        </span>
        <span class="account-exam-score">
          <span class="exam-history-pct">${escapeHtml(`${best.percent} %`)}</span>
          <span class="account-exam-score-label">${escapeHtml(bestLabel)}</span>
        </span>
      </button>
    `;
  }).join("");

  listEl.querySelectorAll("[data-open-exam-result]").forEach(rowBtn => {
    rowBtn.addEventListener("click", () => {
      openExamResultView(rowBtn.dataset.openExamResult, { returnView: "space" });
    });
  });
}

function renderExamHistoryCard() {
  const summaryEl = document.getElementById("spaceExamHistorySummary");
  const listEl = document.getElementById("spaceExamHistoryList");
  const footerEl = document.getElementById("spaceExamHistoryFooter");
  const toggleBtn = document.getElementById("toggleAllExamHistoryBtn");
  const clearBtn = document.getElementById("clearExamHistoryBtn");
  const confirmBox = document.getElementById("examHistoryClearConfirm");
  if (!listEl) return;

  const history = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  if (history.length === 0) {
    state.examHistoryClearArmed = false;
  }
  renderExamBestList(history);
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", history.length === 0);
    clearBtn.classList.toggle("is-armed", Boolean(state.examHistoryClearArmed && history.length > 0));
    clearBtn.setAttribute("aria-expanded", state.examHistoryClearArmed && history.length > 0 ? "true" : "false");
    clearBtn.textContent = tr("Verlauf löschen", "Clear History");
  }
  if (confirmBox) {
    confirmBox.classList.toggle("hidden", !(state.examHistoryClearArmed && history.length > 0));
  }

  if (history.length === 0) {
    if (summaryEl) summaryEl.innerHTML = "";
    footerEl?.classList.add("hidden");
    listEl.innerHTML = `
      <div class="exam-history-empty">
        ${escapeHtml(tr(
          "Noch keine Prüfung abgelegt. Öffne auf der Startseite eine Kategorie und wähle „Kategorie-Prüfung ablegen“.",
          "No exams completed yet. Open any category on Home and tap “Take Category Exam”."
        ))}
      </div>
    `;
    return;
  }

  const avgPct = Math.round(history.reduce((s, e) => s + (Number(e.percent) || 0), 0) / history.length);
  const bestPct = Math.max(...history.map(e => Number(e.percent) || 0));

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="exam-metrics-strip exam-history-metrics">
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(String(history.length))}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Prüfungen", "Exams"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(`${avgPct} %`)}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Durchschnitt", "Average"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val is-best">${escapeHtml(`${bestPct} %`)}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Bestwert", "Best"))}</span>
        </div>
      </div>
    `;
  }

  const showAll = Boolean(state.examHistoryShowAll);
  const visible = showAll ? history : history.slice(0, 5);

  const rowsHtml = visible.map(entry => {
    const pctCls = getExamPercentClass(entry.percent);
    const tile = typeof getAccountCategoryTileHtml === "function" ? getAccountCategoryTileHtml(entry.categoryKey) : "";
    return `
      <button type="button" class="exam-history-row" data-open-exam-result="${escapeHtml(entry.id)}">
        ${tile}
        <span class="exam-history-main">
          <span class="exam-history-title">${escapeHtml(getExamEntryTitle(entry))}</span>
          <span class="exam-history-meta">${escapeHtml(`${formatExamDate(entry.completedAt)} · ${entry.totalQuestions} ${tr("Fragen", "Questions")} · ${formatExamDuration(entry.durationSec)}`)}</span>
        </span>
        <span class="exam-history-score">
          <span class="exam-history-pct ${pctCls}">${escapeHtml(`${entry.percent} %`)}</span>
        </span>
        ${getExamIconSVG("chevron", 18)}
      </button>
    `;
  }).join("");

  listEl.innerHTML = `
    <div class="exam-sec-head">
      <h4 class="exam-sec-title">${escapeHtml(tr("Letzte Prüfungen", "Recent Exams"))}</h4>
    </div>
    <div class="exam-card-group exam-history-group">${rowsHtml}</div>
  `;

  listEl.querySelectorAll("[data-open-exam-result]").forEach(rowBtn => {
    rowBtn.addEventListener("click", () => {
      // Die Zeilen stehen im Konto-Blatt: erst schließen (ohne history.back), dann wechseln
      if (typeof dismissAccountSheetForNavigation === "function") dismissAccountSheetForNavigation();
      openExamResultView(rowBtn.dataset.openExamResult, { returnView: "space" });
    });
  });

  if (footerEl && toggleBtn) {
    if (history.length > 5) {
      footerEl.classList.remove("hidden");
      toggleBtn.textContent = showAll
        ? tr("Weniger anzeigen", "Show less")
        : tf("Alle {n} Prüfungen anzeigen", "Show all {n} exams", { n: history.length });
    } else {
      footerEl.classList.add("hidden");
    }
  }
}

function handleClearExamHistoryClick() {
  const history = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  if (history.length === 0) return;
  // Öffnet bzw. schließt den abgesetzten Bestätigungs-Banner – doppeltes Klicken an derselben Stelle löscht nie versehentlich
  state.examHistoryClearArmed = !state.examHistoryClearArmed;
  renderExamHistoryCard();
}

function cancelClearExamHistory() {
  state.examHistoryClearArmed = false;
  renderExamHistoryCard();
}

function confirmClearExamHistory() {
  state.examHistoryClearArmed = false;
  state.examHistoryShowAll = false;
  if (state.profile) {
    state.profile.examHistory = [];
    state.profile.examRefresh = {}; // mit dem Verlauf auch die Wiederholungs-Erinnerungen
    saveUserProfile(state.profile);
  }
  renderExamHistoryCard();
  if (typeof closeAccountSheet === "function") closeAccountSheet();
}
