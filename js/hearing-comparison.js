/** Mein Hörvergleich · freiwillige Hörprobe außerhalb der regulären Übungen. */
"use strict";

const HEARING_COMPARISON_ENABLED = true;
let hearingComparisonSession = null;

function isHearingComparisonActive() {
  return hearingComparisonSession !== null;
}

function hearingComparisonBlocked() {
  return !["home", "space", "path-detail"].includes(state.currentView)
    || state.exam?.active || isDailyRoundActive() || isPracticeMixActive()
    || state.listenOnly?.active || state.isPlaying || state.metronome?.running
    || _tuner.running || _tuner.starting || _rwState.running
    || audioEngine.captureSessionActive || audioEngine.isDroneGeneratorRunning()
    || isMusicalEncorePlaying() || document.hidden;
}

/** Das Öffnen spielt noch keinen Ton. Die Starttaste gibt Audio im selben Tipp frei. */
function openHearingComparison(kind = "baseline") {
  if (!HEARING_COMPARISON_ENABLED || isHearingComparisonActive() || getOpenModalName()
      || isWelcomeOnboardingOpen() || hearingComparisonBlocked()) return false;
  const session = { kind, phase: "intro", answers: [], playback: null, result: null };
  session.attempt = beginHearingComparisonAttempt(kind, result => {
    if (session !== hearingComparisonSession) return;
    session.result = result;
    session.phase = result.restored ? "restored" : result.ok ? "result" : "unsaved";
    renderHearingComparison(session);
  });
  if (!session.attempt) return false;
  hearingComparisonSession = session;
  renderHearingComparison(session);
  setModalVisibility("hearingComparison");
  pushAppHistory("hearingComparison");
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
  session.attempt.cancel();
  stopHearingComparisonPlayback(session);
  if (session.phase === "unsaved") hideAppToast();
}

function interruptHearingComparison(reason = "interrupted") {
  const session = hearingComparisonSession;
  if (!session || !["loading", "playing", "answer"].includes(session.phase)) return;
  stopHearingComparisonPlayback(session);
  session.phase = "paused";
  session.reason = reason;
  renderHearingComparison(session);
}

function hearingComparisonStillCurrent(session) {
  if (session !== hearingComparisonSession) return false;
  if (!session.attempt.isCurrent()) {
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
  if (!playback.ctx || playback.ctx.state === "closed"
      || (session.phase !== "loading" && !audioEngine.isAudioUnlocked())) {
    interruptHearingComparison("audio");
    return false;
  }
  return true;
}

function playHearingComparisonTask(session) {
  session.phase = "loading";
  session.reason = null;
  renderHearingComparison(session);
  try {
    prepareAudioNonBlocking();
    audioEngine.stopPlayback();
    if (!audioEngine.demoPianoBufferMap) audioEngine.prioritizeStemDecode("piano");
    const playback = session.playback = {
      id: audioEngine.playbackId, ctx: audioEngine.getRawAudioContext(),
      deadline: performance.now() + 8000
    };

    // Der Audio-Unlock und das Decodieren des Flügels können später fertig werden.
    // Nur der aktuelle Auftrag darf einmal planen. Keine unkontrollierten Promise-Fortsetzungen.
    function advance() {
      if (!checkHearingComparisonAudio(session, playback)) return;
      if (session.phase === "loading") {
        if (!audioEngine.isInitialized || !audioEngine.isAudioUnlocked() || !audioEngine.demoPianoBufferMap) {
          if (performance.now() >= playback.deadline) return interruptHearingComparison("audio");
          playback.timer = setTimeout(advance, 50);
          return;
        }
        const plan = session.attempt.plan;
        const task = getHearingComparisonTask(plan, plan.order[session.answers.length]);
        let timing;
        try {
          timing = audioEngine.playReferencePianoTriad(task.midis);
        } catch (_) {
          return interruptHearingComparison("audio");
        }
        if (!Number.isFinite(timing?.endAt) || !(timing.endAt > timing.startAt)) {
          return interruptHearingComparison("audio");
        }
        playback.endAt = timing.endAt;
        playback.deadline = performance.now() + 5000;
        session.phase = "playing";
        renderHearingComparison(session);
      }
      // Auch bei langsamer Ausgabe (z. B. Bluetooth) den hörbaren Ausklang abwarten.
      const now = Math.min(playback.ctx.currentTime, getAudibleAudioClockSec());
      if (now >= playback.endAt) {
        session.phase = "answer";
        renderHearingComparison(session);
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

function startHearingComparison() {
  const session = hearingComparisonSession;
  if (!session || !["intro", "paused"].includes(session.phase) || !hearingComparisonStillCurrent(session)) return;
  if (session.kind === "followUp" && getHearingComparisonStatus(state.profile.hearingComparisons.majorMinor).phase !== "ready") {
    setModalVisibility(null);
    return;
  }
  if (hearingComparisonBlocked()) return;
  playHearingComparisonTask(session);
}

function answerHearingComparison(answer) {
  const session = hearingComparisonSession;
  if (!session || session.phase !== "answer" || (answer !== "major" && answer !== "minor")
      || !checkHearingComparisonAudio(session, session.playback)) return;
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

function renderHearingComparison(session) {
  const el = name => document.getElementById("hearingComparison" + name);
  const { phase, kind, reason, result } = session;
  const waiting = phase === "answer";
  const playing = phase === "loading" || phase === "playing";
  const testing = waiting || playing || phase === "paused";
  const count = session.answers.length;
  const total = HEARING_COMPARISON_SIZE;
  let heading, message, action = "";
  if (phase === "intro") {
    heading = tr("Dur oder Moll?", "Major or minor?");
    message = tr("Du hörst zwölf Akkorde jeweils einmal. Wähle nach jedem Akkord Dur oder Moll. Das Ergebnis siehst du am Ende.",
      "You’ll hear twelve chords once each. Choose major or minor after each chord. You’ll see your score at the end.");
    if (kind === "replace") message += " " + tr("Erst nach der letzten Antwort ersetzt du deinen bisherigen Vergleich.",
      "Your previous comparison is replaced only after the last answer.");
    action = tr("Start", "Start");
  } else if (testing) {
    heading = tf("Aufgabe {n} von {total}", "Question {n} of {total}", { n: count + 1, total });
    if (phase === "paused") {
      message = reason === "muted"
        ? tr("Der Ton ist aus. Schalte ihn ein und starte die Hörprobe erneut.", "Sound is off. Turn it on and restart the listening round.")
        : reason === "audio"
          ? tr("Der Akkord konnte nicht abgespielt werden. Versuche es erneut.", "The chord could not be played. Try again.")
          : tr("Unterbrochen. Beim Fortsetzen hörst du denselben Akkord noch einmal.", "Paused. Resume to hear the same chord again.");
      action = tr("Fortsetzen", "Resume");
    } else {
      message = waiting ? tr("Dur oder Moll?", "Major or minor?")
        : phase === "loading" ? tr("Der Flügel wird vorbereitet.", "Preparing the piano.") : tr("Hör zu.", "Listen.");
    }
  } else if (phase === "restored") {
    heading = tr("Voriger Hörvergleich wiederhergestellt.", "Previous listening comparison restored.");
    message = "";
  } else {
    heading = tf("{n} von {total} richtig", "{n} of {total} correct", { n: evaluateHearingComparison(result.run).score, total });
    message = formatHearingComparisonDay(result.run.day);
    if (phase === "unsaved") {
      message += " · " + result.message;
      action = tr("Erneut versuchen", "Try again");
    }
  }
  // Während des Akkords keine laufenden Ansagen des Screenreaders auslösen.
  if (playing) el("Status").setAttribute("aria-busy", "true");
  el("Title").textContent = tr("Mein Hörvergleich", "My listening comparison");
  el("Heading").textContent = heading;
  el("Message").textContent = message;
  el("Progress").classList.toggle("hidden", !testing);
  el("Progress").querySelector("span").style.width = (100 * count / total) + "%";
  el("Choices").classList.toggle("hidden", !waiting && !playing);
  el("Major").textContent = tr("Dur", "Major");
  el("Minor").textContent = tr("Moll", "Minor");
  el("Major").disabled = el("Minor").disabled = !waiting;
  el("Choices").setAttribute("aria-hidden", String(!waiting));
  el("Action").textContent = action;
  el("Action").classList.toggle("hidden", !action);
  el("Exit").textContent = testing ? tr("Abbrechen", "Cancel") : phase === "intro"
    ? getStaticI18nText("homework.laterBtn") : tr("Fertig", "Done");
  if (!playing) {
    el("Status").setAttribute("aria-busy", "false");
    if (phase !== "intro" && document.activeElement === document.body) el("Status").focus({ preventScroll: true });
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
  const bind = (suffix, handler) => document.getElementById("hearingComparison" + suffix).addEventListener("click", handler);
  bind("Close", closeActiveModal);
  bind("Exit", closeActiveModal);
  bind("Major", () => answerHearingComparison("major"));
  bind("Minor", () => answerHearingComparison("minor"));
  bind("Action", () => {
    if (hearingComparisonSession?.phase === "unsaved") {
      hideAppToast();
      hearingComparisonSession.result.retry();
    } else startHearingComparison();
  });
  window.addEventListener("pagehide", () => interruptHearingComparison());
}
