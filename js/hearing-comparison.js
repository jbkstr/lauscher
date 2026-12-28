/** Mein Hörvergleich · freiwillige Hörprobe, Einstiege, Ergebnisansicht und Nachhören. */
"use strict";

const HEARING_COMPARISON_ENABLED = true;
const HEARING_COMPARISON_THIRDS_ENABLED = true;
const HEARING_COMPARISON_ROOT_NAMES_DE = Object.freeze(["C", "Des", "D", "Es", "E", "F", "Fis", "G", "As", "A", "B", "H"]);
const HEARING_COMPARISON_ROOT_NAMES_EN = Object.freeze(["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"]);
let hearingComparisonSession = null;
let hearingComparisonMidnightTimer = null;

function normalizeHearingComparisonTopic(topic) {
  return topic === "minorMajorThird" ? "minorMajorThird" : "majorMinor";
}

function isHearingComparisonTopicEnabled(topic = "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  return HEARING_COMPARISON_ENABLED && (t !== "minorMajorThird" || HEARING_COMPARISON_THIRDS_ENABLED);
}

function getHearingComparisonEnabledTopics() {
  return ["majorMinor", "minorMajorThird"].filter(isHearingComparisonTopicEnabled);
}

function clearHearingComparisonMidnightTimer() {
  if (hearingComparisonMidnightTimer !== null) {
    clearTimeout(hearingComparisonMidnightTimer);
    hearingComparisonMidnightTimer = null;
  }
}

function syncHearingComparisonMidnightTimer() {
  clearHearingComparisonMidnightTimer();
  if (!HEARING_COMPARISON_ENABLED || (typeof document !== "undefined" && document.hidden)) return;
  const anyWaiting = getHearingComparisonEnabledTopics().some(topic => {
    const series = state.profile?.hearingComparisons?.[topic];
    return series?.baseline && !series.followUp
      && !isHearingComparisonSeriesIncompatible(series, topic)
      && getHearingComparisonStatus(series).phase === "waiting";
  });
  if (!anyWaiting) return;
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 50);
  const delay = Math.max(50, nextMidnight.getTime() - now.getTime());
  hearingComparisonMidnightTimer = setTimeout(() => {
    hearingComparisonMidnightTimer = null;
    onHearingComparisonForeground();
  }, delay);
}

function isHearingComparisonActive() {
  return hearingComparisonSession !== null;
}

function hearingComparisonBlocked() {
  return !["home", "space", "path-detail"].includes(state.currentView)
    || state.exam?.active || isDailyRoundActive() || isPracticeMixActive()
    || state.listenOnly?.active || state.isPlaying || state.metronome?.running
    || (typeof _tuner === "object" && _tuner && (_tuner.running || _tuner.starting))
    || (typeof _rwState === "object" && _rwState && _rwState.running)
    || audioEngine.captureSessionActive || audioEngine.isDroneGeneratorRunning()
    || Boolean(audioEngine.activeNoiseSession)
    || isMusicalEncorePlaying() || document.hidden;
}

function cloneHearingComparisonSeries(series) {
  if (!series?.baseline) return null;
  const copyRun = run => run ? {
    day: run.day, planVersion: run.planVersion, variant: run.variant,
    order: Array.isArray(run.order) ? [...run.order] : [],
    answers: Array.isArray(run.answers) ? [...run.answers] : []
  } : undefined;
  const out = { baseline: copyRun(series.baseline) };
  if (series.followUp) out.followUp = copyRun(series.followUp);
  return out;
}

function isHearingComparisonSeriesIncompatible(series, topic = "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  if (!series?.baseline) return false;
  if (!isCompleteHearingComparison(series.baseline, t)) return true;
  if (series.followUp) {
    if (!isCompleteHearingComparison(series.followUp, t)) return true;
    if (series.baseline.planVersion !== series.followUp.planVersion) return true;
  }
  return false;
}

function formatHearingComparisonDateLabel(day, today = getLocalCalendarDayIndex()) {
  if (!isHearingComparisonDay(day)) return "";
  return day === today ? tr("Heute", "Today") : formatHearingComparisonDay(day);
}

function formatHearingComparisonQuality(quality, topic = "majorMinor") {
  if (normalizeHearingComparisonTopic(topic) === "minorMajorThird") {
    return (quality === "major3" || quality === "major") ? tr("Große Terz", "Major 3rd") : tr("Kleine Terz", "Minor 3rd");
  }
  return quality === "major" ? tr("Dur", "Major", { ja: "メジャー", ko: "메이저", hu: "Dúr" }) : tr("Moll", "Minor", { ja: "マイナー", ko: "마이너", hu: "Moll" });
}

function formatHearingComparisonRootName(id) {
  const idx = ((Number(id) || 0) % 12 + 12) % 12;
  const useGerman = ["de", "da", "sv", "no", "fi", "cs", "hu"].includes(state.settings?.language) && state.profile?.notation !== "intl";
  const names = useGerman ? HEARING_COMPARISON_ROOT_NAMES_DE : HEARING_COMPARISON_ROOT_NAMES_EN;
  return localizeGermanNoteName(names[idx]);
}

function getHearingComparisonTriadMidis(rootMidi, quality) {
  return [rootMidi, rootMidi + (quality === "major" ? 4 : 3), rootMidi + 7];
}

function getHearingComparisonCompareMidis(rootMidi, quality, topic = "majorMinor") {
  if (normalizeHearingComparisonTopic(topic) === "minorMajorThird") {
    return [rootMidi, rootMidi + (quality === "major3" || quality === "major" ? 4 : 3)];
  }
  return getHearingComparisonTriadMidis(rootMidi, quality);
}

function getHearingComparisonFirstMistake(baseline, topic = "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  const ev = evaluateHearingComparison(baseline, t);
  if (!ev || !ev.mistakes.length) return null;
  const first = ev.mistakes[0];
  const task = getHearingComparisonTask(baseline, first.id, t);
  if (!task) return null;
  return { ...task, index: first.index, previousAnswer: first.answer };
}

function getHearingComparisonSummaryCopy(score1, score2, topic = "majorMinor") {
  const isThirds = normalizeHearingComparisonTopic(topic) === "minorMajorThird";
  const total = HEARING_COMPARISON_SIZE;
  if (score1 === total && score2 === total) {
    return tr("Beide Durchgänge waren vollständig richtig.", "Both rounds were completely right.");
  }
  if (score2 > score1) {
    const diff = score2 - score1;
    if (isThirds) {
      return diff === 1
        ? tr("Beim zweiten Mal hast du eine Terz mehr erkannt.", "The second time you recognized one more third.")
        : tf("Beim zweiten Mal hast du {n} Terzen mehr erkannt.", "The second time you recognized {n} more thirds.", { n: diff });
    }
    return diff === 1
      ? tr("Beim zweiten Mal hast du einen Akkord mehr erkannt.", "The second time you recognized one more chord.")
      : tf("Beim zweiten Mal hast du {n} Akkorde mehr erkannt.", "The second time you recognized {n} more chords.", { n: diff });
  }
  if (score2 === score1) {
    if (score2 === 0) {
      return isThirds
        ? tr("An beiden Tagen war noch keine Terz richtig.", "Neither round had a correct third yet.")
        : tr("An beiden Tagen war noch kein Akkord richtig.", "Neither round had a correct chord yet.");
    }
    return tf("An beiden Tagen hast du {n} von {total} erkannt.", "On both days you recognized {n} of {total}.", { n: score2, total });
  }
  if (score2 === 0) {
    return isThirds
      ? tr("Beim zweiten Mal war keine Terz richtig.", "The second time none of the thirds were right.")
      : tr("Beim zweiten Mal war kein Akkord richtig.", "The second time none of the chords were right.");
  }
  return tf("Beim zweiten Mal waren es {n} von {total}.", "The second time it was {n} of {total}.", { n: score2, total });
}

/** Gemeinsame Statuslogik für beide Einstiege (Lernpfad und Übe-Überblick) je Thema. */
function getHearingComparisonEntryState(
  series = undefined,
  today = getLocalCalendarDayIndex(),
  topic = "majorMinor"
) {
  const t = normalizeHearingComparisonTopic(topic);
  if (!isHearingComparisonTopicEnabled(t)) return { enabled: false, phase: "disabled", topic: t };
  const resolvedSeries = series === undefined ? state.profile?.hearingComparisons?.[t] : series;
  const isThirds = t === "minorMajorThird";
  if (isHearingComparisonSeriesIncompatible(resolvedSeries, t)) {
    return {
      enabled: true,
      topic: t,
      phase: "incompatible",
      kind: "view",
      prompt: tr("Früheres Ergebnis ansehen", "View earlier result"),
      sub: tr("Aus einem früheren Aufgabenplan · auf Wunsch neu beginnen", "From an earlier task plan · start over if you like"),
      actionLabel: tr("Ansehen", "View"),
      spaceSub: tr("Früheres Ergebnis ansehen", "View earlier result"),
      hideBaseline: false
    };
  }
  const status = getHearingComparisonStatus(resolvedSeries, today);
  if (status.phase === "empty") {
    return {
      enabled: true,
      topic: t,
      phase: "empty",
      kind: "baseline",
      prompt: isThirds
        ? tr("Wie gut unterscheidest du kleine und große Terzen heute?", "How well can you tell minor from major thirds today?")
        : tr("Wie gut erkennst du Dur und Moll heute?", "How well can you tell major from minor today?"),
      sub: isThirds
        ? tr("Freiwillig · 12 Intervalle aufwärts am Flügel", "Optional · 12 ascending intervals on the piano")
        : tr("Freiwillig · 12 Akkorde am Flügel", "Optional · 12 chords on the piano"),
      actionLabel: isThirds ? tr("12 Terzen hören", "Hear 12 thirds") : tr("12 Akkorde hören", "Hear 12 chords"),
      spaceSub: isThirds
        ? tr("Wie gut unterscheidest du kleine und große Terzen heute?", "How well can you tell minor from major thirds today?")
        : tr("Wie gut erkennst du Dur und Moll heute?", "How well can you tell major from minor today?"),
      hideBaseline: false
    };
  }
  if (status.phase === "waiting") {
    const dueDate = formatHearingComparisonDay(status.dueDay);
    return {
      enabled: true,
      topic: t,
      phase: "waiting",
      kind: "view",
      dueDay: status.dueDay,
      prompt: tf("Zweiter Durchgang ab {date}", "Second check from {date}", { date: dueDate }),
      sub: tr("Erster Durchgang gespeichert · Ergebnis auf Wunsch ansehen", "First check saved · view result if you like"),
      actionLabel: tr("Erstes Ergebnis", "First result"),
      spaceSub: tf("Zweiter Durchgang ab {date}", "Second check from {date}", { date: dueDate }),
      hideBaseline: false
    };
  }
  if (status.phase === "ready") {
    // Ab Fälligkeit bis zum Abschluss keinen Hinweis auf das erste Ergebnis anzeigen.
    return {
      enabled: true,
      topic: t,
      phase: "ready",
      kind: "followUp",
      dueDay: status.dueDay,
      prompt: tr("Bereit für den zweiten Durchgang?", "Ready for the second check?"),
      sub: isThirds
        ? tr("Freiwillig · 12 neue Intervalle aufwärts am Flügel", "Optional · 12 new ascending intervals on the piano")
        : tr("Freiwillig · 12 neue Akkorde am Flügel", "Optional · 12 new chords on the piano"),
      actionLabel: tr("Zweiter Durchgang", "Second check"),
      spaceSub: tr("Bereit für den zweiten Durchgang?", "Ready for the second check?"),
      hideBaseline: true
    };
  }
  const firstDate = formatHearingComparisonDateLabel(resolvedSeries.baseline.day, today);
  const secondDate = formatHearingComparisonDateLabel(resolvedSeries.followUp.day, today);
  return {
    enabled: true,
    topic: t,
    phase: "complete",
    kind: "view",
    prompt: tr("Mein Hörvergleich ansehen", "View my listening comparison"),
    sub: tf("{first} und {second}", "{first} and {second}", { first: firstDate, second: secondDate }),
    actionLabel: tr("Ansehen", "View"),
    spaceSub: tf("{first} und {second}", "{first} and {second}", { first: firstDate, second: secondDate }),
    hideBaseline: false
  };
}

function buildLearningPathHearingComparisonHtml(topic = "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  const entry = getHearingComparisonEntryState(undefined, undefined, t);
  if (!entry.enabled) return "";
  const isThirds = t === "minorMajorThird";
  const prefix = isThirds ? "pathHearingComparisonThirds" : "pathHearingComparison";
  const entryKey = isThirds ? "path-thirds" : "path";
  return `
    <div class="hc-path-card" id="${prefix}Card">
      <div class="hc-path-copy">
        <span class="hc-path-title" id="${prefix}Title">${escapeHtml(entry.prompt)}</span>
        <span class="hc-path-sub" id="${prefix}Sub">${escapeHtml(entry.sub)}</span>
      </div>
      <button type="button" class="btn-secondary-action hc-path-btn" id="${prefix}Btn" data-hc-entry="${entryKey}" data-hc-topic="${t}">${escapeHtml(entry.actionLabel)}</button>
    </div>`;
}

function renderSpaceHearingComparison() {
  const wrap = document.getElementById("spaceHearingComparisonWrap");
  if (!wrap) return;
  const majorEntry = getHearingComparisonEntryState(undefined, undefined, "majorMinor");
  const thirdsEntry = getHearingComparisonEntryState(undefined, undefined, "minorMajorThird");
  const anyEnabled = majorEntry.enabled || thirdsEntry.enabled;
  wrap.classList.toggle("hidden", !anyEnabled);
  if (!anyEnabled) return;

  const majorBtn = document.getElementById("spaceHearingComparisonBtn");
  if (majorBtn) majorBtn.classList.toggle("hidden", !majorEntry.enabled);
  if (majorEntry.enabled) {
    const titleEl = document.getElementById("spaceHearingComparisonTitle");
    const subEl = document.getElementById("spaceHearingComparisonSub");
    const actionEl = document.getElementById("spaceHearingComparisonAction");
    if (titleEl) {
      titleEl.textContent = thirdsEntry.enabled
        ? tr("Mein Hörvergleich · Dur und Moll", "My listening comparison · Major and minor")
        : tr("Mein Hörvergleich", "My listening comparison");
    }
    if (subEl) subEl.textContent = majorEntry.spaceSub;
    if (actionEl) actionEl.textContent = majorEntry.actionLabel;
  }

  const thirdsBtn = document.getElementById("spaceHearingComparisonThirdsBtn");
  if (thirdsBtn) thirdsBtn.classList.toggle("hidden", !thirdsEntry.enabled);
  if (thirdsEntry.enabled) {
    const titleEl = document.getElementById("spaceHearingComparisonThirdsTitle");
    const subEl = document.getElementById("spaceHearingComparisonThirdsSub");
    const actionEl = document.getElementById("spaceHearingComparisonThirdsAction");
    if (titleEl) titleEl.textContent = tr("Mein Hörvergleich · Kleine und große Terz", "My listening comparison · Minor and major third");
    if (subEl) subEl.textContent = thirdsEntry.spaceSub;
    if (actionEl) actionEl.textContent = thirdsEntry.actionLabel;
  }
}

function refreshLearningPathHearingComparisonCard() {
  const configs = [
    { topic: "majorMinor", pathId: "songs-by-ear", prefix: "pathHearingComparison" },
    { topic: "minorMajorThird", pathId: "theory-ear-1", prefix: "pathHearingComparisonThirds" }
  ];
  for (const cfg of configs) {
    const card = document.getElementById(cfg.prefix + "Card");
    const entry = getHearingComparisonEntryState(undefined, undefined, cfg.topic);
    if (!card) {
      if (entry.enabled && state.currentView === "path-detail" && state.learningPathViewId === cfg.pathId
          && typeof renderLearningPathDetailView === "function") {
        renderLearningPathDetailView();
      }
      continue;
    }
    if (!entry.enabled) {
      card.classList.add("hidden");
      continue;
    }
    card.classList.remove("hidden");
    const titleEl = document.getElementById(cfg.prefix + "Title");
    const subEl = document.getElementById(cfg.prefix + "Sub");
    const btnEl = document.getElementById(cfg.prefix + "Btn");
    if (titleEl) titleEl.textContent = entry.prompt;
    if (subEl) subEl.textContent = entry.sub;
    if (btnEl) btnEl.textContent = entry.actionLabel;
  }
}

function refreshHearingComparisonEntries() {
  renderSpaceHearingComparison();
  refreshLearningPathHearingComparisonCard();
  syncHearingComparisonMidnightTimer();
}

function onHearingComparisonForeground() {
  refreshHearingComparisonEntries();
  const session = hearingComparisonSession;
  if (!session) return;
  const topic = normalizeHearingComparisonTopic(session.topic);
  // Wenn die zweite Probe inzwischen fällig geworden ist, darf der erste Wert nicht länger offen bleiben.
  if (["result", "restored"].includes(session.phase) && session.series?.baseline && !session.series.followUp) {
    const status = getHearingComparisonStatus(state.profile?.hearingComparisons?.[topic]);
    if (status.phase === "ready") {
      setModalVisibility(null);
    }
  }
}

function openHearingComparisonFromEntry(triggerEl = null, topic = "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic || triggerEl?.dataset?.hcTopic);
  const entry = getHearingComparisonEntryState(undefined, undefined, t);
  if (!entry.enabled) return false;
  refreshHearingComparisonEntries();
  if (triggerEl && typeof triggerEl.focus === "function" && document.activeElement !== triggerEl) {
    try { triggerEl.focus({ preventScroll: true }); } catch (_) {}
  }
  return entry.kind === "view" ? openHearingComparisonResult(t) : openHearingComparison(entry.kind, t);
}

function attachHearingComparisonAttempt(session, kind, topic = session.topic || "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  return beginHearingComparisonAttempt(kind, result => {
    if (result?.ok || result?.restored) refreshHearingComparisonEntries();
    const activeSession = hearingComparisonSession;
    if (!activeSession) return;
    if (session !== activeSession) {
      if (!result?.restored || normalizeHearingComparisonTopic(activeSession.topic) !== t) return;
      activeSession.attempt?.cancel();
      stopHearingComparisonPlayback(activeSession);
      const restoredSeries = cloneHearingComparisonSeries(state.profile?.hearingComparisons?.[t]);
      const status = getHearingComparisonStatus(restoredSeries);
      if (!isHearingComparisonSeriesIncompatible(restoredSeries, t) && status.phase === "ready") {
        setModalVisibility(null);
        return;
      }
      activeSession.result = result;
      activeSession.series = restoredSeries;
      activeSession.review = null;
      activeSession.comparePlaying = null;
      activeSession.compareReason = null;
      activeSession.phase = "restored";
      renderHearingComparison(activeSession);
      return;
    }
    if (result?.restored) {
      session.attempt?.cancel();
      stopHearingComparisonPlayback(session);
    }
    session.result = result;
    session.series = cloneHearingComparisonSeries(state.profile?.hearingComparisons?.[t]);
    session.review = null;
    session.comparePlaying = null;
    session.compareReason = null;
    session.phase = result.restored ? "restored" : result.ok ? "result" : "unsaved";
    renderHearingComparison(session);
  }, t);
}

/** Das Öffnen spielt noch keinen Ton. Die Starttaste gibt Audio im selben Tipp frei. */
function openHearingComparison(kind = "baseline", topic = "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  if (!isHearingComparisonTopicEnabled(t) || isHearingComparisonActive() || getOpenModalName()
      || isWelcomeOnboardingOpen() || hearingComparisonBlocked()) return false;
  const session = {
    topic: t, kind, phase: "intro", answers: [], playback: null, result: null,
    series: cloneHearingComparisonSeries(state.profile?.hearingComparisons?.[t]),
    profileRef: state.profile, review: null, freeRootId: 0,
    comparePlaying: null, compareReason: null
  };
  session.attempt = attachHearingComparisonAttempt(session, kind, t);
  if (!session.attempt) return false;
  hearingComparisonSession = session;
  renderHearingComparison(session);
  setModalVisibility("hearingComparison");
  pushAppHistory("hearingComparison");
  syncHearingComparisonMidnightTimer();
  return true;
}

/** Öffnet gespeicherte Ergebnisse (Tag 0–6 oder vollständiges Paar), nie bei fälliger zweiter Probe. */
function openHearingComparisonResult(topic = "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  if (!isHearingComparisonTopicEnabled(t) || isHearingComparisonActive() || getOpenModalName()
      || isWelcomeOnboardingOpen() || hearingComparisonBlocked()) return false;
  const series = state.profile?.hearingComparisons?.[t];
  if (!series?.baseline) return false;
  if (!isHearingComparisonSeriesIncompatible(series, t) && getHearingComparisonStatus(series).phase === "ready") {
    return false;
  }
  const session = {
    topic: t, kind: "view", phase: "result", answers: [], playback: null, result: null,
    attempt: null, series: cloneHearingComparisonSeries(series),
    profileRef: state.profile, review: null, freeRootId: 0,
    comparePlaying: null, compareReason: null
  };
  hearingComparisonSession = session;
  renderHearingComparison(session);
  setModalVisibility("hearingComparison");
  pushAppHistory("hearingComparison");
  syncHearingComparisonMidnightTimer();
  return true;
}

function restartHearingComparisonFromResult() {
  const session = hearingComparisonSession;
  if (!session || !["result", "restored"].includes(session.phase)) return false;
  stopHearingComparisonPlayback(session);
  const t = normalizeHearingComparisonTopic(session.topic);
  const attempt = attachHearingComparisonAttempt(session, "replace", t);
  if (!attempt) return false;
  session.attempt?.cancel();
  session.attempt = attempt;
  session.kind = "replace";
  session.phase = "intro";
  session.answers = [];
  session.result = null;
  session.review = null;
  session.reason = null;
  session.comparePlaying = null;
  session.compareReason = null;
  renderHearingComparison(session);
  return true;
}

function stopHearingComparisonPlayback(session) {
  const playback = session.playback;
  if (!playback) return;
  session.playback = null;
  clearTimeout(playback.timer);
  // Ein neuer Player kann die Engine schon übernommen haben.
  if (playback.id === audioEngine.playbackId) audioEngine.stopPlayback();
}

function discardHearingComparison() {
  const session = hearingComparisonSession;
  if (!session) return;
  hearingComparisonSession = null;
  session.attempt?.cancel();
  stopHearingComparisonPlayback(session);
  if (session.phase === "unsaved") hideAppToast();
}

function interruptHearingComparison(reason = "interrupted") {
  if (typeof document !== "undefined" && document.hidden) clearHearingComparisonMidnightTimer();
  const session = hearingComparisonSession;
  if (!session) return;
  if (["loading", "playing", "answer"].includes(session.phase)) {
    stopHearingComparisonPlayback(session);
    session.phase = "paused";
    session.reason = reason;
    renderHearingComparison(session);
    return;
  }
  if (["review-loading", "review-playing"].includes(session.phase)) {
    stopHearingComparisonPlayback(session);
    session.phase = "review-paused";
    session.reason = reason;
    renderHearingComparison(session);
    return;
  }
  if (session.phase === "review-compare" || session.phase === "free-compare") {
    const hadSound = Boolean(session.playback || session.comparePlaying);
    stopHearingComparisonPlayback(session);
    session.comparePlaying = null;
    if (reason === "muted" || reason === "audio") {
      session.compareReason = reason;
      renderHearingComparison(session);
    } else if (hadSound) {
      session.compareReason = null;
      renderHearingComparison(session);
    }
  }
}

function hearingComparisonStillCurrent(session) {
  if (session !== hearingComparisonSession) return false;
  const activeAttemptPhase = ["intro", "loading", "playing", "answer", "paused", "saving", "unsaved"].includes(session.phase);
  if (activeAttemptPhase && session.attempt) {
    if (!session.attempt.isCurrent()) {
      setModalVisibility(null);
      return false;
    }
    return true;
  }
  if (session.profileRef !== state.profile) {
    setModalVisibility(null);
    return false;
  }
  return true;
}

function checkHearingComparisonAudio(session, playback) {
  if (!hearingComparisonStillCurrent(session) || playback !== session.playback) return false;
  if (playback.id !== audioEngine.playbackId || playback.ctx !== audioEngine.getRawAudioContext()
      || hearingComparisonBlocked()) {
    interruptHearingComparison();
    return false;
  }
  if (state.master.muted || !state.master.volume || audioEngine.masterMuted || !audioEngine.masterLevel) {
    interruptHearingComparison("muted");
    return false;
  }
  const loading = session.phase === "loading" || session.phase === "review-loading" || Boolean(playback.waitingForReady);
  if (!playback.ctx || playback.ctx.state === "closed"
      || (!loading && !audioEngine.isAudioUnlocked())) {
    interruptHearingComparison("audio");
    return false;
  }
  return true;
}

function startHearingComparisonPianoPlayback(session, midis, { onStarted, onEnded }) {
  try {
    prepareAudioNonBlocking();
    audioEngine.stopPlayback();
    if (!audioEngine.demoPianoBufferMap) audioEngine.prioritizeStemDecode("piano");
    const playback = session.playback = {
      id: audioEngine.playbackId,
      ctx: audioEngine.getRawAudioContext(),
      deadline: performance.now() + 8000,
      waitingForReady: true
    };

    // Der Audio-Unlock und das Decodieren des Flügels können später fertig werden.
    // Nur der aktuelle Auftrag darf einmal planen. Keine unkontrollierten Promise-Fortsetzungen.
    function advance() {
      if (!checkHearingComparisonAudio(session, playback)) return;
      if (playback.waitingForReady) {
        if (!audioEngine.isInitialized || !audioEngine.isAudioUnlocked() || !audioEngine.demoPianoBufferMap) {
          if (performance.now() >= playback.deadline) return interruptHearingComparison("audio");
          playback.timer = setTimeout(advance, 50);
          return;
        }
        let timing;
        try {
          timing = normalizeHearingComparisonTopic(session.topic) === "minorMajorThird"
            ? audioEngine.playReferencePianoInterval(midis)
            : audioEngine.playReferencePianoTriad(midis);
        } catch (_) {
          return interruptHearingComparison("audio");
        }
        if (!Number.isFinite(timing?.endAt) || !(timing.endAt > timing.startAt)) {
          return interruptHearingComparison("audio");
        }
        playback.waitingForReady = false;
        playback.endAt = timing.endAt;
        playback.deadline = performance.now() + 5000;
        onStarted?.();
      }
      // Auch bei langsamer Ausgabe (z. B. Bluetooth) den hörbaren Ausklang abwarten.
      const now = Math.min(playback.ctx.currentTime, getAudibleAudioClockSec());
      if (now >= playback.endAt) {
        onEnded?.(playback);
        return;
      }
      if (!Number.isFinite(now) || performance.now() >= playback.deadline) {
        return interruptHearingComparison("audio");
      }
      playback.timer = setTimeout(advance, Math.min(150, Math.max(16, (playback.endAt - now) * 1000)));
    }
    advance();
  } catch (_) {
    interruptHearingComparison("audio");
  }
}

function playHearingComparisonTask(session) {
  session.phase = "loading";
  session.reason = null;
  renderHearingComparison(session);
  const topic = normalizeHearingComparisonTopic(session.topic);
  const plan = session.attempt.plan;
  const task = getHearingComparisonTask(plan, plan.order[session.answers.length], topic);
  startHearingComparisonPianoPlayback(session, task.midis, {
    onStarted() {
      session.phase = "playing";
      renderHearingComparison(session);
    },
    onEnded() {
      session.phase = "answer";
      renderHearingComparison(session);
    }
  });
}

function startHearingComparison() {
  const session = hearingComparisonSession;
  if (!session || !["intro", "paused"].includes(session.phase) || !hearingComparisonStillCurrent(session)) return;
  const topic = normalizeHearingComparisonTopic(session.topic);
  if (session.kind === "followUp" && getHearingComparisonStatus(state.profile.hearingComparisons?.[topic]).phase !== "ready") {
    setModalVisibility(null);
    return;
  }
  if (hearingComparisonBlocked()) return;
  playHearingComparisonTask(session);
}

function isValidHearingComparisonAnswer(answer, topic = "majorMinor") {
  return normalizeHearingComparisonTopic(topic) === "minorMajorThird"
    ? (answer === "minor3" || answer === "major3")
    : (answer === "major" || answer === "minor");
}

function answerHearingComparison(answer) {
  const session = hearingComparisonSession;
  if (!session) return;
  const topic = normalizeHearingComparisonTopic(session.topic);
  if (!isValidHearingComparisonAnswer(answer, topic)) return;
  if (session.phase === "review-answer") {
    answerHearingComparisonReview(answer);
    return;
  }
  if (session.phase !== "answer" || !checkHearingComparisonAudio(session, session.playback)) return;
  session.answers.push(answer);
  if (session.answers.length < HEARING_COMPARISON_SIZE) {
    playHearingComparisonTask(session);
    return;
  }
  session.phase = "saving";
  stopHearingComparisonPlayback(session);
  const result = session.attempt.finish(session.answers);
  if (!result.ok && result.error !== "storage") setModalVisibility(null);
}

function getActiveHearingComparisonSeries(session) {
  const topic = normalizeHearingComparisonTopic(session?.topic);
  return session?.series || state.profile?.hearingComparisons?.[topic] || null;
}

function startHearingComparisonReview() {
  const session = hearingComparisonSession;
  if (!session || session.phase !== "result" || !hearingComparisonStillCurrent(session)) return false;
  const topic = normalizeHearingComparisonTopic(session.topic);
  const series = getActiveHearingComparisonSeries(session);
  if (!series?.baseline || !series?.followUp || isHearingComparisonSeriesIncompatible(series, topic)) return false;
  const mistake = getHearingComparisonFirstMistake(series.baseline, topic);
  if (!mistake) {
    session.phase = "free-compare";
    session.review = null;
    session.comparePlaying = null;
    session.compareReason = null;
    renderHearingComparison(session);
    return true;
  }
  session.review = {
    id: mistake.id,
    quality: mistake.quality,
    midis: [...mistake.midis],
    rootMidi: mistake.midis[0],
    previousAnswer: mistake.previousAnswer,
    baselineDay: series.baseline.day,
    currentAnswer: null
  };
  playHearingComparisonReviewChord(session);
  return true;
}

function playHearingComparisonReviewChord(session = hearingComparisonSession) {
  if (!session || !session.review || !hearingComparisonStillCurrent(session) || hearingComparisonBlocked()) return;
  stopHearingComparisonPlayback(session);
  session.phase = "review-loading";
  session.reason = null;
  renderHearingComparison(session);
  startHearingComparisonPianoPlayback(session, session.review.midis, {
    onStarted() {
      session.phase = "review-playing";
      renderHearingComparison(session);
    },
    onEnded(playback) {
      if (session.playback === playback) session.playback = null;
      session.phase = "review-answer";
      renderHearingComparison(session);
    }
  });
}

function answerHearingComparisonReview(answer) {
  const session = hearingComparisonSession;
  if (!session || session.phase !== "review-answer" || !session.review) return;
  const topic = normalizeHearingComparisonTopic(session.topic);
  if (!isValidHearingComparisonAnswer(answer, topic) || !hearingComparisonStillCurrent(session)) return;
  stopHearingComparisonPlayback(session);
  session.review.currentAnswer = answer;
  session.phase = "review-compare";
  session.comparePlaying = null;
  session.compareReason = null;
  renderHearingComparison(session);
}

function playHearingComparisonCompare(quality) {
  const session = hearingComparisonSession;
  if (!session || !hearingComparisonStillCurrent(session) || hearingComparisonBlocked()) return;
  const topic = normalizeHearingComparisonTopic(session.topic);
  const normalized = topic === "minorMajorThird"
    ? ((quality === "major" || quality === "major3") ? "major3" : (quality === "minor" || quality === "minor3") ? "minor3" : null)
    : ((quality === "major" || quality === "minor") ? quality : null);
  if (!normalized) return;
  if (session.phase !== "review-compare" && session.phase !== "free-compare") return;
  stopHearingComparisonPlayback(session);
  const baseMidi = topic === "minorMajorThird" ? 60 : 48;
  const rootMidi = session.phase === "review-compare" && session.review
    ? session.review.rootMidi
    : baseMidi + (session.freeRootId || 0);
  const midis = getHearingComparisonCompareMidis(rootMidi, normalized, topic);
  session.comparePlaying = normalized;
  session.compareReason = null;
  renderHearingComparison(session);
  startHearingComparisonPianoPlayback(session, midis, {
    onStarted() {
      renderHearingComparison(session);
    },
    onEnded(playback) {
      if (session.playback === playback) session.playback = null;
      session.comparePlaying = null;
      renderHearingComparison(session);
    }
  });
}

function cycleHearingComparisonFreeRoot() {
  const session = hearingComparisonSession;
  if (!session || session.phase !== "free-compare" || !hearingComparisonStillCurrent(session)) return;
  stopHearingComparisonPlayback(session);
  session.comparePlaying = null;
  session.compareReason = null;
  session.freeRootId = ((session.freeRootId || 0) + 1) % HEARING_COMPARISON_SIZE;
  renderHearingComparison(session);
}

function backToHearingComparisonResult() {
  const session = hearingComparisonSession;
  if (!session || !hearingComparisonStillCurrent(session)) return;
  stopHearingComparisonPlayback(session);
  session.comparePlaying = null;
  session.compareReason = null;
  session.reason = null;
  session.phase = "result";
  renderHearingComparison(session);
}

/**
 * Übung hinter „Weiterüben“, auf der passenden Pfadseite als Schritt des Pfads (`pathId`). Dur und Moll beginnen beim
 * Einstieg „Dur oder Moll“, im Pfad mit dessen erstem Schritt. Wer darüber hinaus ist, übt „Akkorde gleichzeitig“ Stufe 1.
 */
function getHearingComparisonPracticeTarget(topic) {
  const isThirds = normalizeHearingComparisonTopic(topic) === "minorMajorThird";
  const id = isThirds ? "theory-ear-1" : "songs-by-ear";
  const pathId = state.currentView === "path-detail" && state.learningPathViewId === id ? id : null;
  if (isThirds) return { mode: "interval-melodic", level: 11, pathId };
  const mode = pathId ? "chord-arp-up" : "interval-chords";
  const entryKey = `${mode}:${CHORD_ENTRY_LEVEL}`;
  const isEntryDone = getPracticeNodeStatus(entryKey) === "mastered" || isEntryLevelOutgrown(entryKey);
  return isEntryDone ? { mode: "interval-chords", level: 1, pathId } : { mode, level: CHORD_ENTRY_LEVEL, pathId };
}

function continuePracticeFromHearingComparison() {
  if (!isHearingComparisonActive()) return false;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  const { pathId, ...targetConfig } = getHearingComparisonPracticeTarget(hearingComparisonSession?.topic);
  const returnView = state.currentView === "space" ? "space" : (state.currentView || "home");
  setModalVisibility(null);
  if (typeof replaceAppHistory === "function" && window.history?.state?.modal === "hearingComparison") {
    replaceAppHistory(null);
  }
  if (pathId && typeof launchLearningPathStep === "function") {
    return launchLearningPathStep(pathId, `${targetConfig.mode}:${targetConfig.level}`);
  }
  if (typeof applyFullExerciseConfigToState === "function") {
    if (state.exam?.active && typeof cleanupActiveExamState === "function") {
      cleanupActiveExamState({ restoreSettings: true });
    }
    if (state.dailyRound?.active && typeof endDailyRound === "function") endDailyRound({ reason: "replaced" });
    if (state.practiceMix?.active && typeof endPracticeMix === "function") endPracticeMix({ reason: "replaced" });
    const { applied, hasCustomBpm } = applyFullExerciseConfigToState(targetConfig);
    if (!applied) return false;
    if (typeof markSessionActivity === "function") markSessionActivity();
    state.exerciseReturnView = returnView;
    switchView("exercise", { preserveBpm: hasCustomBpm });
    return true;
  }
  return false;
}

function canOfferHearingComparisonEncore(topic = hearingComparisonSession?.topic || "majorMinor") {
  const t = normalizeHearingComparisonTopic(topic);
  const expectedPath = t === "minorMajorThird" ? "theory-ear-1" : "songs-by-ear";
  return typeof MUSICAL_ENCORE_ENABLED !== "undefined" && MUSICAL_ENCORE_ENABLED
    && typeof openMusicalEncore === "function"
    && state.currentView === "path-detail"
    && state.learningPathViewId === expectedPath
    && !state.exam?.active;
}

function openEncoreFromHearingComparison() {
  const topic = normalizeHearingComparisonTopic(hearingComparisonSession?.topic);
  if (!isHearingComparisonActive() || !canOfferHearingComparisonEncore(topic)) return false;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  openMusicalEncore(true, topic);
  if (typeof replaceAppHistory === "function" && window.history?.state?.modal === "hearingComparison") {
    replaceAppHistory("dailyRound");
  }
  return true;
}

function renderHearingComparisonScoreCards(cardsEl, items) {
  if (!cardsEl) return;
  cardsEl.classList.toggle("hidden", !items.length);
  cardsEl.classList.toggle("is-pair", items.length === 2);
  if (!items.length) {
    cardsEl.innerHTML = "";
    return;
  }
  cardsEl.innerHTML = items.map(item => `
    <div class="hc-score-card">
      <span class="hc-score-label">${escapeHtml(item.label)}</span>
      <span class="hc-score-value">${escapeHtml(item.scoreText)}</span>
      <span class="hc-score-date">${escapeHtml(item.dateText)}</span>
    </div>`).join("");
}

function renderHearingComparison(session) {
  const el = name => document.getElementById("hearingComparison" + name);
  const { phase, kind, reason, result } = session;
  const topic = normalizeHearingComparisonTopic(session.topic);
  const isThirds = topic === "minorMajorThird";
  const total = HEARING_COMPARISON_SIZE;
  const count = session.answers.length;
  const today = getLocalCalendarDayIndex();
  const series = getActiveHearingComparisonSeries(session);
  const opensEntryLevel = getHearingComparisonPracticeTarget(topic).level === CHORD_ENTRY_LEVEL;

  const testPlaying = phase === "loading" || phase === "playing";
  const testWaiting = phase === "answer";
  const testing = testWaiting || testPlaying || phase === "paused";
  const reviewPlaying = phase === "review-loading" || phase === "review-playing";
  const reviewWaiting = phase === "review-answer";
  const reviewStep = reviewWaiting || reviewPlaying || phase === "review-paused";
  const compareStep = phase === "review-compare" || phase === "free-compare";
  const busyPlaying = testPlaying || reviewPlaying;

  let heading = "";
  let message = "";
  let note = "";
  let action = "";
  let practiceLabel = "";
  let encoreLabel = "";
  let backLabel = "";
  let restartLabel = "";
  let scoreCards = [];
  let revealHtml = "";
  let compareStatus = "";

  if (phase === "intro") {
    heading = isThirds
      ? (kind === "followUp"
          ? tr("Zweiter Durchgang · Kleine oder große Terz?", "Second check · Minor or major third?")
          : tr("Kleine oder große Terz?", "Minor or major third?"))
      : (kind === "followUp"
          ? tr("Zweiter Durchgang · Dur oder Moll?", "Second check · Major or minor?")
          : tr("Dur oder Moll?", "Major or minor?"));
    message = isThirds
      ? tr(
          "Du hörst zwölf Terzen aufwärts jeweils einmal. Wähle danach kleine oder große Terz. Das Ergebnis siehst du am Ende.",
          "You’ll hear twelve ascending thirds once each. Choose minor or major third after each one. You’ll see your score at the end."
        )
      : tr(
          "Du hörst zwölf Akkorde jeweils einmal. Wähle nach jedem Akkord Dur oder Moll. Das Ergebnis siehst du am Ende.",
          "You’ll hear twelve chords once each. Choose major or minor after each chord. You’ll see your score at the end."
        );
    if (kind === "replace") {
      message += " " + tr(
        "Erst nach zwölf vollständigen Antworten ersetzt du deinen bisherigen Vergleich. Ein Abbruch hat keine Folgen.",
        "Your previous comparison is replaced only after twelve complete answers. Canceling leaves everything as it was."
      );
    }
    action = isThirds ? tr("12 Terzen hören", "Hear 12 thirds") : tr("12 Akkorde hören", "Hear 12 chords");
  } else if (testing) {
    heading = tf("Aufgabe {n} von {total}", "Question {n} of {total}", { n: count + 1, total });
    if (phase === "paused") {
      message = reason === "muted"
        ? tr("Der Ton ist aus. Schalte ihn ein und starte den Durchgang erneut.", "Sound is off. Turn it on and restart the check.")
        : reason === "audio"
          ? (isThirds
              ? tr("Das Intervall konnte nicht abgespielt werden. Versuche es erneut.", "The interval could not be played. Try again.")
              : tr("Der Akkord konnte nicht abgespielt werden. Versuche es erneut.", "The chord could not be played. Try again."))
          : (isThirds
              ? tr("Unterbrochen. Beim Fortsetzen hörst du dasselbe Intervall noch einmal.", "Paused. Resume to hear the same interval again.")
              : tr("Unterbrochen. Beim Fortsetzen hörst du denselben Akkord noch einmal.", "Paused. Resume to hear the same chord again."));
      action = tr("Fortsetzen", "Resume");
    } else {
      message = testWaiting
        ? (isThirds ? tr("Kleine oder große Terz?", "Minor or major third?") : tr("Dur oder Moll?", "Major or minor?"))
        : phase === "loading" ? tr("Der Flügel wird vorbereitet.", "Preparing the piano.") : tr("Hör zu.", "Listen.");
    }
  } else if (phase === "restored") {
    heading = tr("Voriger Hörvergleich wiederhergestellt.", "Previous listening comparison restored.");
    message = "";
  } else if (phase === "unsaved") {
    const score = result?.run ? evaluateHearingComparison(result.run, topic)?.score : null;
    heading = Number.isInteger(score)
      ? tf("{n} von {total} richtig", "{n} of {total} correct", { n: score, total })
      : tr("Hörvergleich nicht gespeichert.", "Listening comparison not saved.");
    message = [result?.run ? formatHearingComparisonDay(result.run.day) : "", result?.message].filter(Boolean).join(" · ");
    action = tr("Erneut versuchen", "Try again");
  } else if (reviewStep) {
    // Vor der erneuten Wahl weder frühere Antwort noch Lösung anzeigen.
    heading = isThirds ? tr("Ein früheres Intervall", "An earlier interval") : tr("Ein früherer Akkord", "An earlier chord");
    if (phase === "review-paused") {
      message = reason === "muted"
        ? (isThirds
            ? tr("Der Ton ist aus. Schalte ihn ein und hör das Intervall noch einmal.", "Sound is off. Turn it on and listen to the interval again.")
            : tr("Der Ton ist aus. Schalte ihn ein und hör den Akkord noch einmal.", "Sound is off. Turn it on and listen to the chord again."))
        : reason === "audio"
          ? (isThirds
              ? tr("Das Intervall konnte nicht abgespielt werden. Versuche es erneut.", "The interval could not be played. Try again.")
              : tr("Der Akkord konnte nicht abgespielt werden. Versuche es erneut.", "The chord could not be played. Try again."))
          : (isThirds
              ? tr("Unterbrochen. Du kannst dasselbe Intervall noch einmal abspielen.", "Paused. You can play the same interval again.")
              : tr("Unterbrochen. Du kannst denselben Akkord noch einmal abspielen.", "Paused. You can play the same chord again."));
      action = tr("Noch einmal hören", "Listen again");
    } else if (reviewPlaying) {
      message = phase === "review-loading"
        ? tr("Der Flügel wird vorbereitet.", "Preparing the piano.")
        : tr("Hör noch einmal hin.", "Listen again.");
    } else {
      message = isThirds
        ? tr("Kleine oder große Terz? Danach siehst du deine frühere Wahl und die Lösung.", "Minor or major third? Right after, you’ll see your earlier choice and the answer.")
        : tr("Dur oder Moll? Danach siehst du deine frühere Wahl und die Lösung.", "Major or minor? Right after, you’ll see your earlier choice and the answer.");
      action = tr("Noch einmal hören", "Listen again");
    }
    backLabel = tr("Zurück zum Ergebnis", "Back to result");
  } else if (phase === "review-compare" && session.review) {
    const rev = session.review;
    heading = rev.currentAnswer === rev.quality
      ? tr("Diesmal erkannt", "Recognized this time")
      : tr("Im direkten Vergleich", "Side by side");
    message = isThirds
      ? tr("Vergleiche kleine und große Terz aufwärts vom selben Ausgangston.", "Compare minor and major third ascending from the exact same starting note.")
      : tr("Vergleiche Dur und Moll auf genau demselben Grundton.", "Compare major and minor on the exact same root.");
    const prevDate = formatHearingComparisonDateLabel(rev.baselineDay, today);
    const solutionLabel = isThirds ? tr("Dieses Intervall", "This interval") : tr("Dieser Akkord", "This chord");
    revealHtml = `
      <div class="hc-reveal-row"><span class="hc-reveal-label">${escapeHtml(tf("Damals ({date})", "Earlier ({date})", { date: prevDate }))}</span><span class="hc-reveal-val">${escapeHtml(formatHearingComparisonQuality(rev.previousAnswer, topic))}</span></div>
      <div class="hc-reveal-row"><span class="hc-reveal-label">${escapeHtml(tr("Gerade gewählt", "Just chosen"))}</span><span class="hc-reveal-val">${escapeHtml(formatHearingComparisonQuality(rev.currentAnswer, topic))}</span></div>
      <div class="hc-reveal-row"><span class="hc-reveal-label">${escapeHtml(solutionLabel)}</span><span class="hc-reveal-val">${escapeHtml(formatHearingComparisonQuality(rev.quality, topic))}</span></div>`;
    compareStatus = session.compareReason === "muted"
      ? tr("Der Ton ist aus. Schalte ihn ein, um zu vergleichen.", "Sound is off. Turn it on to compare.")
      : session.compareReason === "audio"
        ? (isThirds
            ? tr("Das Intervall konnte nicht abgespielt werden. Versuche es erneut.", "The interval could not be played. Try again.")
            : tr("Der Akkord konnte nicht abgespielt werden. Versuche es erneut.", "The chord could not be played. Try again."))
        : isThirds
          ? (session.comparePlaying === "major3" ? tr("Große Terz klingt …", "Playing major 3rd…")
            : session.comparePlaying === "minor3" ? tr("Kleine Terz klingt …", "Playing minor 3rd…") : "")
          : (session.comparePlaying === "major" ? tr("Dur klingt …", "Playing major…")
            : session.comparePlaying === "minor" ? tr("Moll klingt …", "Playing minor…") : "");
    backLabel = tr("Zurück zum Ergebnis", "Back to result");
  } else if (phase === "free-compare") {
    heading = isThirds
      ? tr("Kleine und große Terz vergleichen", "Compare minor and major third")
      : tr("Dur und Moll vergleichen", "Compare major and minor");
    message = isThirds
      ? tr("Hör beide Terzen aufwärts frei vom selben Ausgangston am Flügel.", "Listen freely to both ascending thirds from the same starting note on the piano.")
      : tr("Hör beide Dreiklänge frei auf demselben Grundton am Flügel.", "Listen freely to both triads on the same root on the piano.");
    compareStatus = session.compareReason === "muted"
      ? tr("Der Ton ist aus. Schalte ihn ein, um zu vergleichen.", "Sound is off. Turn it on to compare.")
      : session.compareReason === "audio"
        ? (isThirds
            ? tr("Das Intervall konnte nicht abgespielt werden. Versuche es erneut.", "The interval could not be played. Try again.")
            : tr("Der Akkord konnte nicht abgespielt werden. Versuche es erneut.", "The chord could not be played. Try again."))
        : isThirds
          ? (session.comparePlaying === "major3" ? tr("Große Terz klingt …", "Playing major 3rd…")
            : session.comparePlaying === "minor3" ? tr("Kleine Terz klingt …", "Playing minor 3rd…") : "")
          : (session.comparePlaying === "major" ? tr("Dur klingt …", "Playing major…")
            : session.comparePlaying === "minor" ? tr("Moll klingt …", "Playing minor…") : "");
    backLabel = tr("Zurück zum Ergebnis", "Back to result");
  } else if (phase === "result") {
    const incompatible = isHearingComparisonSeriesIncompatible(series, topic);
    if (incompatible) {
      heading = tr("Früheres Ergebnis", "Earlier result");
      message = tr(
        "Diese Ergebnisse stammen aus verschiedenen Aufgabenplänen und werden nicht direkt verglichen.",
        "These results come from different task plans and are not compared directly."
      );
      const ev1 = evaluateHearingComparison(series?.baseline, topic);
      const ev2 = evaluateHearingComparison(series?.followUp, topic);
      if (series?.baseline) {
        scoreCards.push({
          label: tr("Erster Durchgang", "First check"),
          scoreText: ev1 ? tf("{n} von {total}", "{n} of {total}", { n: ev1.score, total }) : "–",
          dateText: formatHearingComparisonDateLabel(series.baseline.day, today)
        });
      }
      if (series?.followUp) {
        scoreCards.push({
          label: tr("Zweiter Durchgang", "Second check"),
          scoreText: ev2 ? tf("{n} von {total}", "{n} of {total}", { n: ev2.score, total }) : "–",
          dateText: formatHearingComparisonDateLabel(series.followUp.day, today)
        });
      }
      action = tr("Neu beginnen", "Start over");
    } else if (series?.baseline && series?.followUp) {
      const ev1 = evaluateHearingComparison(series.baseline, topic);
      const ev2 = evaluateHearingComparison(series.followUp, topic);
      heading = getHearingComparisonSummaryCopy(ev1.score, ev2.score, topic);
      message = tr(
        "Beide Werte sind Momentaufnahmen – Tagesform spielt immer mit.",
        "Both scores are snapshots — how you feel on the day always plays a part."
      );
      scoreCards = [
        {
          label: tr("Erster Durchgang", "First check"),
          scoreText: tf("{n} von {total}", "{n} of {total}", { n: ev1.score, total }),
          dateText: formatHearingComparisonDateLabel(series.baseline.day, today)
        },
        {
          label: tr("Zweiter Durchgang", "Second check"),
          scoreText: tf("{n} von {total}", "{n} of {total}", { n: ev2.score, total }),
          dateText: formatHearingComparisonDateLabel(series.followUp.day, today)
        }
      ];
      note = isThirds
        ? tr(
            "„Weiterüben“ öffnet „Intervalle nacheinander“ (Bis zur Quinte) – dort kommen auch Sekunden, Quarte und Quinte vor.",
            "“Keep practicing” opens “Melodic Intervals” (Up to the 5th) — it also includes seconds, fourth and fifth."
          )
        : opensEntryLevel
          ? tr("„Weiterüben“ öffnet den Einstieg „Dur oder Moll“.", "“Keep practicing” opens the starter level “Major or minor”.")
          : tr(
              "„Weiterüben“ öffnet „Akkorde gleichzeitig“ (Stufe 1) – dort kommen auch andere Dreiklänge vor.",
              "“Keep practicing” opens “Block Chords” (Level 1) — it also includes other triads."
            );
      action = ev1.mistakes.length > 0
        ? (isThirds ? tr("Früheres Intervall noch einmal hören", "Hear an earlier interval again") : tr("Früheren Akkord noch einmal hören", "Hear an earlier chord again"))
        : (isThirds ? tr("Kleine und große Terz frei vergleichen", "Compare minor and major third freely") : tr("Dur und Moll frei vergleichen", "Compare major and minor freely"));
      practiceLabel = tr("Weiterüben", "Keep practicing");
      if (canOfferHearingComparisonEncore(topic)) encoreLabel = getEncoreLabel(topic);
      restartLabel = tr("Neu beginnen", "Start over");
    } else if (series?.baseline || result?.run) {
      const run = series?.baseline || result.run;
      const ev = evaluateHearingComparison(run, topic);
      const dueDay = run.day + HEARING_COMPARISON_GAP_DAYS;
      heading = tf("{n} von {total} richtig", "{n} of {total} correct", { n: ev.score, total });
      message = tf(
        "Ab {date} kannst du den zweiten Durchgang machen.",
        "You can take the second listening check from {date}.",
        { date: formatHearingComparisonDay(dueDay) }
      );
      scoreCards = [{
        label: tr("Erster Durchgang", "First check"),
        scoreText: tf("{n} von {total}", "{n} of {total}", { n: ev.score, total }),
        dateText: formatHearingComparisonDateLabel(run.day, today)
      }];
      note = isThirds
        ? tr(
            "Eine Momentaufnahme ohne Einfluss auf deinen Übungsstand. „Weiterüben“ öffnet „Intervalle nacheinander“ (Bis zur Quinte) mit weiteren Intervallen.",
            "A snapshot with no effect on your practice progress. “Keep practicing” opens “Melodic Intervals” (Up to the 5th), which also includes other intervals."
          )
        : opensEntryLevel
          ? tr(
              "Eine Momentaufnahme ohne Einfluss auf deinen Übungsstand. „Weiterüben“ öffnet den Einstieg „Dur oder Moll“.",
              "A snapshot with no effect on your practice progress. “Keep practicing” opens the starter level “Major or minor”."
            )
          : tr(
              "Eine Momentaufnahme ohne Einfluss auf deinen Übungsstand. „Weiterüben“ öffnet „Akkorde gleichzeitig“ (Stufe 1) mit weiteren Dreiklängen.",
              "A snapshot with no effect on your practice progress. “Keep practicing” opens “Block Chords” (Level 1), which also includes other triads."
            );
      practiceLabel = tr("Weiterüben", "Keep practicing");
      restartLabel = tr("Neu beginnen", "Start over");
    }
  }

  // Während des Klangs keine laufenden Ansagen des Screenreaders auslösen.
  if (busyPlaying) el("Status")?.setAttribute("aria-busy", "true");
  el("Title").textContent = isThirds
    ? tr("Mein Hörvergleich · Terzen", "My listening comparison · Thirds")
    : tr("Mein Hörvergleich", "My listening comparison");
  el("Heading").textContent = heading;
  el("Message").textContent = message;

  el("Progress").classList.toggle("hidden", !testing);
  const progressBar = el("Progress").querySelector("span");
  if (progressBar) progressBar.style.width = (100 * count / total) + "%";

  renderHearingComparisonScoreCards(el("Cards"), scoreCards);

  const noteEl = el("Note");
  if (noteEl) {
    noteEl.textContent = note;
    noteEl.classList.toggle("hidden", !note);
  }

  const revealEl = el("Reveal");
  if (revealEl) {
    revealEl.innerHTML = revealHtml;
    revealEl.classList.toggle("hidden", !revealHtml);
  }

  const showChoices = testWaiting || testPlaying || reviewWaiting || reviewPlaying;
  const choicesEnabled = testWaiting || reviewWaiting;
  el("Choices").classList.toggle("hidden", !showChoices);
  el("Major").textContent = isThirds ? tr("Kleine Terz", "Minor 3rd") : tr("Dur", "Major", { ja: "メジャー", ko: "메이저", hu: "Dúr" });
  el("Minor").textContent = isThirds ? tr("Große Terz", "Major 3rd") : tr("Moll", "Minor", { ja: "マイナー", ko: "마이너", hu: "Moll" });
  el("Major").disabled = el("Minor").disabled = !choicesEnabled;
  el("Choices").setAttribute("aria-hidden", String(!choicesEnabled));

  const compareEl = el("Compare");
  if (compareEl) {
    compareEl.classList.toggle("hidden", !compareStep);
    const rootRow = el("RootRow");
    if (rootRow) rootRow.classList.toggle("hidden", phase !== "free-compare");
    const rootLabel = el("RootLabel");
    if (rootLabel && phase === "free-compare") {
      rootLabel.textContent = isThirds
        ? tf("Ausgangston: {note}", "Starting note: {note}", { note: formatHearingComparisonRootName(session.freeRootId) })
        : tf("Grundton: {note}", "Root: {note}", { note: formatHearingComparisonRootName(session.freeRootId) });
    }
    const rootNext = el("RootNext");
    if (rootNext) {
      rootNext.textContent = isThirds ? tr("Anderer Ausgangston", "Other starting note") : tr("Anderer Grundton", "Other root");
    }
    const playMaj = el("PlayMajor");
    const playMin = el("PlayMinor");
    if (playMaj) playMaj.textContent = isThirds ? tr("▶ Kleine Terz", "▶ Minor 3rd") : tr("▶ Dur", "▶ Major");
    if (playMin) playMin.textContent = isThirds ? tr("▶ Große Terz", "▶ Major 3rd") : tr("▶ Moll", "▶ Minor");
    const cStatus = el("CompareStatus");
    if (cStatus) cStatus.textContent = compareStatus;
  }

  el("Action").textContent = action;
  el("Action").classList.toggle("hidden", !action);

  const practiceBtn = el("Practice");
  if (practiceBtn) {
    practiceBtn.textContent = practiceLabel;
    practiceBtn.classList.toggle("hidden", !practiceLabel);
  }

  const encoreBtn = el("Encore");
  if (encoreBtn) {
    encoreBtn.textContent = encoreLabel;
    encoreBtn.classList.toggle("hidden", !encoreLabel);
  }

  const backBtn = el("Back");
  if (backBtn) {
    backBtn.textContent = backLabel;
    backBtn.classList.toggle("hidden", !backLabel);
  }

  el("Exit").textContent = testing ? tr("Abbrechen", "Cancel")
    : phase === "intro" ? getStaticI18nText("homework.laterBtn")
    : tr("Fertig", "Done");

  const restartBtn = el("Restart");
  if (restartBtn) {
    restartBtn.textContent = restartLabel;
    restartBtn.classList.toggle("hidden", !restartLabel);
  }

  if (!busyPlaying) el("Status")?.setAttribute("aria-busy", "false");
  // Start und Antwort sperren den gerade gedrückten Knopf: Den Fokus sofort auf den Status legen, nicht erst nach dem Klang
  const backdrop = document.getElementById("hearingComparisonBackdrop");
  const active = document.activeElement;
  const focusLost = !active || active === document.body
    || (backdrop?.contains?.(active) && (active.disabled || Boolean(active.closest?.(".hidden"))));
  if (backdrop && !backdrop.classList.contains("modal-hidden") && focusLost) {
    el("Status")?.focus({ preventScroll: true });
  }
}

function initHearingComparison() {
  const backdrop = document.getElementById("hearingComparisonBackdrop");
  if (!HEARING_COMPARISON_ENABLED || !backdrop) return;
  backdrop.addEventListener("keydown", event => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeActiveModal();
  });
  const bind = (suffix, handler) => document.getElementById("hearingComparison" + suffix)?.addEventListener("click", handler);
  bind("Close", closeActiveModal);
  bind("Exit", closeActiveModal);
  bind("Major", () => {
    const isThirds = normalizeHearingComparisonTopic(hearingComparisonSession?.topic) === "minorMajorThird";
    answerHearingComparison(isThirds ? "minor3" : "major");
  });
  bind("Minor", () => {
    const isThirds = normalizeHearingComparisonTopic(hearingComparisonSession?.topic) === "minorMajorThird";
    answerHearingComparison(isThirds ? "major3" : "minor");
  });
  bind("Action", () => {
    const session = hearingComparisonSession;
    if (!session) return;
    const topic = normalizeHearingComparisonTopic(session.topic);
    if (session.phase === "unsaved") {
      hideAppToast();
      session.result.retry();
    } else if (session.phase === "result") {
      const series = getActiveHearingComparisonSeries(session);
      if (isHearingComparisonSeriesIncompatible(series, topic)) restartHearingComparisonFromResult();
      else startHearingComparisonReview();
    } else if (session.phase === "review-answer" || session.phase === "review-paused") {
      playHearingComparisonReviewChord(session);
    } else {
      startHearingComparison();
    }
  });
  bind("Practice", () => continuePracticeFromHearingComparison());
  bind("Encore", () => openEncoreFromHearingComparison());
  bind("Back", () => backToHearingComparisonResult());
  bind("Restart", () => restartHearingComparisonFromResult());
  bind("PlayMajor", () => {
    const isThirds = normalizeHearingComparisonTopic(hearingComparisonSession?.topic) === "minorMajorThird";
    playHearingComparisonCompare(isThirds ? "minor3" : "major");
  });
  bind("PlayMinor", () => {
    const isThirds = normalizeHearingComparisonTopic(hearingComparisonSession?.topic) === "minorMajorThird";
    playHearingComparisonCompare(isThirds ? "major3" : "minor");
  });
  bind("RootNext", () => cycleHearingComparisonFreeRoot());
  document.getElementById("spaceHearingComparisonBtn")?.addEventListener("click", e => {
    openHearingComparisonFromEntry(e.currentTarget, "majorMinor");
  });
  document.getElementById("spaceHearingComparisonThirdsBtn")?.addEventListener("click", e => {
    openHearingComparisonFromEntry(e.currentTarget, "minorMajorThird");
  });
  window.addEventListener("focus", () => onHearingComparisonForeground());
  window.addEventListener("pagehide", () => {
    clearHearingComparisonMidnightTimer();
    interruptHearingComparison();
  });
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("hearing-comparison", {
    order: 10,
    stop: () => interruptHearingComparison(),
    isActive: () => isHearingComparisonActive()
  });
}
