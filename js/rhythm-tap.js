// Rhythmus nachklopfen: Tippfeld, Vorspielen, Eingabe und Auswertung
"use strict";

// Das Tippfeld nimmt nur Schläge an. Start, Stopp und Weiter liegen allein in der Transportleiste.
function renderRhythmTapPad() {
  const wrap = document.getElementById("rhythmTapPadWrap");
  const ex = state.currentExercise;
  if (!wrap || !ex || ex.type !== "rhythm-tap") return;

  wrap.innerHTML = `
    <button id="rhythmTapPadBtn" type="button" class="rhythm-tap-pad">
      <div class="rhythm-pad-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="8"/>
          <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>
        </svg>
      </div>
      <div id="rhythmPadTitle" class="rhythm-pad-title">${tr("Bereit zum Klopfen", "Ready to Tap")}</div>
      <div id="rhythmPadSub" class="rhythm-pad-sub">${getTapStartHint()}</div>
    </button>
  `;

  const padBtn = document.getElementById("rhythmTapPadBtn");
  if (!padBtn) return;

  let lastPointerDownWallMs = 0;

  padBtn.addEventListener("pointerdown", (e) => {
    const session = state.rhythmTapSession;
    if (!session || session.ended) return;
    lastPointerDownWallMs = Date.now();
    if (session.phase === "listen") {
      e.preventDefault();
      handleRhythmTapInput(null, extractEventInputPoint(e), e);
    } else if (session.phase === "counting" || session.phase === "demo") {
      e.preventDefault();
      const subEl = document.getElementById("rhythmPadSub");
      if (subEl) subEl.textContent = tr("Noch einen Moment – erst zu Ende hören!", "Hold on — listen to the whole demo first!");
    }
  });

  padBtn.addEventListener("click", (e) => {
    if (Date.now() - lastPointerDownWallMs < 350) return;
    const session = state.rhythmTapSession;
    if (session && !session.ended) {
      if (session.phase === "listen") {
        handleRhythmTapInput(null, extractEventInputPoint(e), e);
      } else {
        const subEl = document.getElementById("rhythmPadSub");
        if (subEl) subEl.textContent = tr("Noch einen Moment – erst zu Ende hören!", "Hold on — listen to the whole demo first!");
      }
    }
  });
  // Die Leertaste zählt schon beim Drücken (app.js), das Loslassen darf nicht noch einmal tippen
  padBtn.addEventListener("keyup", (e) => { if (e.key === " ") e.preventDefault(); });
}

// Wer am Ende einen Schlag zu viel tippt oder auf die nächste Runde wartet, soll mit der Leertaste nichts neu starten
function isRhythmTapStartLocked() {
  const session = state.rhythmTapSession;
  if (!session?.ended) return false;
  return Date.now() < (session.lockUntil || 0)
    || Boolean(state.currentExercise?.lastEvaluation?.passed && state.settings.rhythmTapAutoNext);
}

async function playRhythmTapDemoOnly(options = {}) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "rhythm-tap") return;

  if (!(await ensureAudioReadyFor({
    exercise: ex,
    guard: () => !options.fromListenOnly || (state.listenOnly?.active && state.listenOnly.token === options.token)
  }))) {
    return;
  }
  if (state.exam?.active && !options.fromListenOnly && !tryConsumeExamReplay()) return;
  audioEngine.stopPlayback();
  state.rhythmTapSession = null;
  state.isPlaying = true;
  updatePlayButtonUI(true);

  const currentId = audioEngine.playbackId;
  const beatMs = 60000 / (state.activeBpm || 90);
  const beatsPerBar = ex.beatsPerBar;
  const barMs = beatsPerBar * beatMs;
  const audioEpochSec = getAudioClockSec();
  const baseAudioSec = audioEpochSec + 0.05;

  const events = [];
  for (let b = 0; b < beatsPerBar; b++) {
    events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.92 : 0.7]);
  }
  for (let b = 0; b < beatsPerBar; b++) {
    events.push([Math.round(barMs + b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.55 : 0.36]);
  }
  ex.tapSlots.forEach((slot, beatIdx) => {
    slot.cell.offsets.forEach(off => {
      events.push([Math.round(barMs + (beatIdx + off) * beatMs), "clave", 0.96]);
    });
  });

  audioEngine.playRhythmSequence(events, baseAudioSec);

  const padBtn = document.getElementById("rhythmTapPadBtn");
  const titleEl = document.getElementById("rhythmPadTitle");
  const subEl = document.getElementById("rhythmPadSub");
  padBtn?.classList.remove("is-ready", "is-hit");
  padBtn?.classList.add("is-counting");

  for (let b = 0; b < beatsPerBar; b++) {
    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("NUR ANHÖREN • VORZÄHLER", "LISTEN ONLY • COUNT-IN");
      document.getElementById("stageMainText").textContent = `${b + 1}`;
      document.getElementById("stageFunctionText").textContent = tr("Gleich erklingt das Muster…", "Pattern coming up…");
      if (titleEl) titleEl.textContent = tf("Vorzähler: {n}", "Count-in: {n}", { n: b + 1 });
      if (subEl) subEl.textContent = tr("Vorspielen – noch nicht klopfen", "Playing the pattern — don’t tap yet");
    }, 50 + Math.round(b * beatMs));

    audioEngine.registerTimer(() => {
      if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
      for (let i = 0; i < beatsPerBar; i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === b);
      }
      document.getElementById("stageSubtext").textContent = tf("MUSTER • SCHLAG {n}/{tot}", "PATTERN • BEAT {n}/{tot}", { n: b + 1, tot: beatsPerBar });
      document.getElementById("stageMainText").textContent = ex.tapSlots[b].cell.short;
      document.getElementById("stageFunctionText").textContent = tr("Hör dir den Rhythmus in Ruhe ein.", "Internalize the rhythm calmly.");
      if (titleEl) titleEl.textContent = tf("Muster: Schlag {n}", "Pattern: Beat {n}", { n: b + 1 });
    }, 50 + Math.round(barMs + b * beatMs));
  }

  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== currentId) return;
    stopPlayback();
    handleListenOnlyPromptEnded(ex);
  }, 50 + Math.round(2 * barMs + 140));
}

function handleRhythmTapInput(overrideRelMs = null, inputPoint = null, inputEvent = null) {
  const session = state.rhythmTapSession;
  const ex = state.currentExercise;
  if (!session || session.ended || session.phase !== "listen" || !ex || ex.type !== "rhythm-tap") {
    return null;
  }
  const tapPoint = (inputPoint && Number.isFinite(inputPoint.x) && Number.isFinite(inputPoint.y))
    ? inputPoint
    : (typeof overrideRelMs === "number" ? null : getFreshPointerInputPoint());
  session.lastTapClientPoint = tapPoint || null;

  let relMs;
  if (typeof overrideRelMs === "number" && Number.isFinite(overrideRelMs)) {
    relMs = overrideRelMs;
  } else {
    // Gemessen wird gegen den hörbaren Klang (Ausgabe-Latenz inkl.), abzüglich eingemessenem Zusatz
    const nowAudioSec = getAudioClockSec();
    if (Math.abs(nowAudioSec - session.audioEpochSec) > 0.005) {
      relMs = (getAudibleAudioClockSec() - session.playerBarAudioStartSec) * 1000 - (loadTapLatencyExtraMs() ?? 0);
    } else {
      relMs = Date.now() - session.playerBarWallStartMs - getRhythmTapLatencyMs();
    }
    relMs -= getInputLagMs(inputEvent);
  }

  const roundedMs = Math.round(relMs);
  const previousMs = session.tapsMs[session.tapsMs.length - 1];
  if (previousMs !== undefined && Math.abs(roundedMs - previousMs) < TAP_BOUNCE_MS) return null;
  session.tapsMs.push(roundedMs);

  // Nur optisch bestätigen, damit die Audio-Ausgabelatenz den Takt nicht verfälscht.
  const padBtn = document.getElementById("rhythmTapPadBtn");
  const subEl = document.getElementById("rhythmPadSub");
  if (padBtn) {
    padBtn.classList.remove("is-hit");
    void padBtn.offsetWidth;
    padBtn.classList.add("is-hit");
    setTimeout(() => {
      padBtn.classList.remove("is-hit");
    }, 115);
  }
  if (subEl) {
    const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
    if (!ex.blind) {
      subEl.textContent = tf("{n} von {total} Taps", "{n} of {total} taps", { n: session.tapsMs.length, total: session.expectedEvents.length });
    } else if (lang === "uk") {
      const n = session.tapsMs.length;
      const mod100 = n % 100;
      const mod10 = n % 10;
      const unit = (mod100 >= 11 && mod100 <= 19)
        ? "ударів"
        : (mod10 === 1 ? "удар" : (mod10 >= 2 && mod10 <= 4 ? "удари" : "ударів"));
      subEl.textContent = `${n} ${unit} записано`;
    } else if (lang === "pl") {
      const n = session.tapsMs.length;
      const mod100 = n % 100;
      const mod10 = n % 10;
      if (n === 1) {
        subEl.textContent = "1 uderzenie zapisane";
      } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        subEl.textContent = `${n} uderzenia zapisane`;
      } else {
        subEl.textContent = `${n} uderzeń zapisanych`;
      }
    } else if (lang === "cs") {
      const n = session.tapsMs.length;
      subEl.textContent = `${n} ${pickPluralForm(n, ["úder zaznamenán", "údery zaznamenány", "úderů zaznamenáno"])}`;
    } else if (lang === "ur") {
      const n = session.tapsMs.length;
      subEl.textContent = n === 1 ? "1 تھاپ ریکارڈ ہوئی" : `${n} تھاپیں ریکارڈ ہوئیں`;
    } else if (lang === "ar") {
      const n = session.tapsMs.length;
      subEl.textContent = n === 1 ? "تم تسجيل نقرة واحدة" : `تم تسجيل ${n} نقرات`;
    } else if (lang === "tr") {
      subEl.textContent = `${session.tapsMs.length} vuruş kaydedildi`;
    } else if (lang === "es") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "golpe registrado" : "golpes registrados"}`;
    } else if (lang === "it") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "colpo registrato" : "colpi registrati"}`;
    } else if (lang === "fr") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "frappe enregistrée" : "frappes enregistrées"}`;
    } else if (lang === "da") {
      subEl.textContent = `${session.tapsMs.length} slag registreret`;
    } else if (lang === "no") {
      subEl.textContent = `${session.tapsMs.length} slag registrert`;
    } else if (lang === "el") {
      subEl.textContent = session.tapsMs.length === 1 ? "Καταγράφηκε 1 χτύπημα" : `Καταγράφηκαν ${session.tapsMs.length} χτυπήματα`;
    } else if (lang === "fi") {
      subEl.textContent = session.tapsMs.length === 1 ? "1 lyönti tallennettu" : `${session.tapsMs.length} lyöntiä tallennettu`;
    } else if (lang === "pt") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "batida registrada" : "batidas registradas"}`;
    } else if (lang === "ja") {
      subEl.textContent = `${session.tapsMs.length}回記録しました`;
    } else if (lang === "hu") {
      subEl.textContent = `${session.tapsMs.length} ütés rögzítve`;
    } else if (lang === "ko") {
      subEl.textContent = `${session.tapsMs.length}번 기록했어요`;
    } else if (lang === "sv") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "tryck registrerat" : "tryck registrerade"}`;
    } else if (lang === "en") {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "tap" : "taps"} recorded`;
    } else {
      subEl.textContent = `${session.tapsMs.length} ${session.tapsMs.length === 1 ? "Schlag" : "Schläge"} erfasst`;
    }
  }
  return roundedMs;
}

/** Hinweis nach einer Runde mit Fehlern. Mit Merkwörtern ist das Mitsprechen der nächste Schritt. */
function showRhythmTapHint(ex, diagnosis) {
  const el = document.getElementById("stageFunctionText");
  const hint = getRhythmTapHint(diagnosis);
  const words = diagnosis.kind === "empty" ? null : getRhythmTapCueWords(ex);
  el.textContent = words ? `${hint.match(/^[^.]+\./)[0]} ${words.sayAlong}` : hint;
  if (!words) return;
  // Die Wörter stehen sichtbar über den Noten, für die Ansage folgen sie hier ohne Silbenstriche
  const spoken = document.createElement("span");
  spoken.className = "visually-hidden";
  spoken.textContent = ` ${ex.tapSlots.map(({ cellKey, cell }) => words[cellKey]?.replace(/-/g, "") || cell.short).join(", ")}.`;
  el.appendChild(spoken);
}

function finishRhythmTapRound() {
  const session = state.rhythmTapSession;
  const ex = state.currentExercise;
  if (!session || session.ended || !ex || ex.type !== "rhythm-tap") return null;

  session.ended = true;
  session.phase = "done";
  session.lockUntil = Date.now() + session.beatMs;
  state.isPlaying = false;

  const res = evaluateRhythmTaps(session.expectedEvents, session.tapsMs, ex.toleranceMs, { barMs: session.barMs });
  ex.tapEvaluated = true;
  ex.lastEvaluation = res;
  state.exerciseSolved = true;
  ex.isSolved = true;

  if (state.exam?.active) {
    handleExamRhythmTapFinished(ex, session, res);
    return res;
  }

  const padBtn = document.getElementById("rhythmTapPadBtn");
  padBtn?.classList.remove("is-counting", "is-ready", "is-hit");
  const diagnosis = diagnoseRhythmTaps(res, session.beatMs);
  // Kam gar kein Schlag an, liegt es nicht am Rhythmus
  if (!res.passed && diagnosis.kind !== "empty") ex.showCueWords = true;

  for (let i = 0; i < ex.beatsPerBar; i++) {
    const card = document.getElementById(`barCard_${i}`);
    if (!card) continue;
    const tagEl = card.querySelector(".bar-tag");
    if (tagEl) updateRhythmTapBeatTag(tagEl, ex, i);
    card.classList.remove("bar-active", "rhythm-blind", "melody-slot-pending", "rhythm-tap-exact", "rhythm-tap-close", "rhythm-tap-missed");
    const lblEl = card.querySelector(".bar-label");
    const beatEvents = res.expResults.filter(r => r.beatIdx === i);

    if (beatEvents.length === 0) {
      const hitDuringRest = res.extraTapsMs.some(
        t => t >= i * session.beatMs - 60 && t < (i + 1) * session.beatMs - 60
      );
      card.classList.add(hitDuringRest ? "rhythm-tap-missed" : "rhythm-tap-exact");
      if (lblEl) lblEl.textContent = hitDuringRest ? tr("Stille!", "Rest!") : tr("✓ Pause", "✓ Rest");
    } else if (beatEvents.some(r => r.status === "missed")) {
      card.classList.add("rhythm-tap-missed");
      if (lblEl) lblEl.textContent = getRhythmTapMissLabel(diagnosis, i);
    } else if (beatEvents.some(r => r.status === "close")) {
      card.classList.add("rhythm-tap-close");
      const firstDiff = (beatEvents.find(r => r.status === "close") || beatEvents.find(r => r.diffMs !== null))?.diffMs ?? 0;
      if (lblEl) lblEl.textContent = `~ ${firstDiff > 0 ? "+" : ""}${firstDiff}\u00A0ms`;
    } else {
      card.classList.add("rhythm-tap-exact");
      if (lblEl) lblEl.textContent = tr("✓ Exakt", "✓ Exact");
    }
  }

  renderRhythmTapTimeline(ex, res, session.beatMs);
  queueFitExerciseLayout(false);

  const totalExpected = session.expectedEvents.length;
  const hitCount = res.exactCount + res.closeCount;
  const badge = document.getElementById("targetBarBadge");
  if (badge) badge.textContent = res.passed ? tr("Treffer ✓", "Hit ✓") : tr("Nochmal!", "Try Again!");

  const streakRes = res.passed
    ? recordExerciseStreakSuccess(ex)
    : (recordExerciseWrongAnswer(ex), { count: 0, isMilestone: false });
  if (res.passed && typeof onExerciseSolvedForScaffold === "function") {
    onExerciseSolvedForScaffold(ex, true);
  }

  if (document.getElementById("centralStageCard")) {
    const tapPadBtn = document.getElementById("rhythmTapPadBtn");
    const tapCelebratePoint = session.lastTapClientPoint || null;
    if (res.passed && res.closeCount === 0 && res.extraCount === 0) {
      setCentralStageMode("stage-playing");
      updateStageMascot("happy");
      triggerCelebrationFeedback(tapPadBtn, {
        isMilestone: streakRes.isMilestone,
        stageBurst: !tapPadBtn,
        inputPoint: tapCelebratePoint
      });
      document.getElementById("stageSubtext").textContent = tr("PERFEKT GETROFFEN!", "NAILED IT!");
      document.getElementById("stageMainText").textContent = `${res.exactCount}/${totalExpected}`;
      const avg = res.avgDiffMs !== null ? `${res.avgDiffMs > 0 ? "+" : ""}${res.avgDiffMs} ms` : "0 ms";
      document.getElementById("stageFunctionText").textContent = isRhythmTapToleranceShown(ex)
        ? tf("Durchschnitt {avg} (Toleranz ±{tol} ms)", "Average {avg} (tolerance ±{tol} ms)", { avg, tol: ex.toleranceMs })
        : tf("Durchschnitt {avg}", "Average {avg}", { avg });
    } else if (res.passed) {
      setCentralStageMode("stage-playing");
      updateStageMascot("happy");
      triggerCelebrationFeedback(tapPadBtn, {
        isMilestone: streakRes.isMilestone,
        stageBurst: !tapPadBtn,
        inputPoint: tapCelebratePoint
      });
      document.getElementById("stageSubtext").textContent = tr("SAUBER IM TAKT!", "SOLID TIMING!");
      document.getElementById("stageMainText").textContent = `${hitCount}/${totalExpected}`;
      document.getElementById("stageFunctionText").textContent =
        tf("{exact} exakt, {close} knapp • Ø {avg} ms", "{exact} exact, {close} close • Avg {avg} ms", {
          exact: res.exactCount,
          close: res.closeCount,
          avg: `${res.avgDiffMs > 0 ? "+" : ""}${res.avgDiffMs ?? 0}`
        });
    } else {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
      document.getElementById("stageMainText").textContent = tf("{hit}/{tot} Treffer", "{hit}/{tot} hits", { hit: hitCount, tot: totalExpected });
      showRhythmTapHint(ex, diagnosis);
    }
    announceStageFeedback();
  }

  const titleEl = document.getElementById("rhythmPadTitle");
  const subEl = document.getElementById("rhythmPadSub");
  if (titleEl) {
    titleEl.textContent = res.passed
      ? tf("Sauber! {hit}/{tot} Treffer", "Clean! {hit}/{tot} hits", { hit: hitCount, tot: totalExpected })
      : tf("{hit}/{tot} Treffer", "{hit}/{tot} hits", { hit: hitCount, tot: totalExpected });
  }
  if (subEl) {
    subEl.textContent = res.passed && state.settings.rhythmTapAutoNext
      ? tr("Nächste Runde startet gleich…", "Next round starting soon…")
      : getTapStartHint();
  }
  document.getElementById("skipBtn")?.classList.toggle("is-next-ready", res.passed);

  updatePlayButtonUI(false);

  if (res.passed) {
    const beatSec = session.beatMs / 1000;
    const startAtSec = getNextPulseSec(session.playerBarAudioStartSec + ex.beatsPerBar * beatSec, beatSec);
    continueWithSuccessEcho(ex, prepareSuccessEcho(ex, streakRes.count), 1350, () => {
      if (state.currentView !== "exercise" || state.settings.mode !== "rhythm-tap" || state.currentExercise !== ex) return;
      generateExercise();
      playSequence();
    }, { autoNext: Boolean(state.settings.rhythmTapAutoNext), startAtSec });
  }

  return res;
}
