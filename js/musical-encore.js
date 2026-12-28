/** Kurze musikalische Zugaben für Dur/Moll (Schlüsse) und kleine/große Terz (Melodieanfänge). Keine Bewertung oder Speicherung. */
"use strict";

const MUSICAL_ENCORE_ENABLED = true;
const ENCORE_PIECES = [
  { beat: 0.565, root: 60, chords: [[41, 53, 56, 60], [43, 53, 59, 62]],
    melody: [[0, .68, 72], [.75, .22, 75], [1, .82, 72], [2, .47, 71], [2.5, .44, 69], [3, .86, 71]] },
  { beat: 0.621, root: 62, chords: [[43, 55, 58, 62], [45, 55, 61, 64]],
    melody: [[0, .45, 70], [.5, .4, 74], [1, 1.15, 77], [2.25, .62, 76], [3, .38, 73], [3.5, .44, 76]] }
];
// Zwei Original-Melodieanfänge mit offener Quint-Begleitung (ohne Terz).
// Nur der Terzton des Anfangssprungs ändert sich um einen Halbton (+4 vs. +3).
const ENCORE_THIRD_PIECES = [
  { beat: 0.577, root: 60, openFifths: [[0, 3.6, [48, 55]], [4, 2.4, [43, 55]]],
    melodyBefore: [[0, .88, 60]], thirdSlot: [1, 1.35],
    melodyAfter: [[2.5, .45, 67], [3, .85, 65], [4, .85, 62], [5, 1.45, 60]] },
  { beat: 0.625, root: 62, openFifths: [[0, 3.6, [50, 57]], [4, 2.2, [45, 57]]],
    melodyBefore: [[0, .68, 62]], thirdSlot: [.75, 1.15],
    melodyAfter: [[2, .88, 69], [3, .45, 67], [3.5, .45, 64], [4, 1.75, 62]] }
];
let encoreTopic = "majorMinor";
let encoreIndex = 0;
let encoreSession = null;

function getEncorePieces(topic = encoreTopic) {
  return topic === "minorMajorThird" ? ENCORE_THIRD_PIECES : ENCORE_PIECES;
}

function getEncoreLabel(topic = "majorMinor") {
  return topic === "minorMajorThird"
    ? tr("♫ Zugabe hören · Kleine und große Terz", "♫ Hear an encore · Minor and major third")
    : tr("♫ Zugabe hören · Dur und Moll", "♫ Hear an encore · Major and minor");
}

function isMusicalEncorePlaying() {
  return encoreSession !== null;
}

function stopMusicalEncore() {
  if (!encoreSession) return;
  clearTimeout(encoreSession.timer);
  encoreSession = null;
  audioEngine.stopPlayback();
  const status = document.getElementById("encoreStatus");
  if (status) status.textContent = "";
}

function buildEncoreEvents(piece, choice, topic = "majorMinor") {
  const { beat, root } = piece;
  const events = [];
  if (topic === "minorMajorThird") {
    if (choice === "thirds") {
      return [
        { at: 0, dur: .55, notes: [root], velocity: .75 },
        { at: .58, dur: .85, notes: [root + 4], velocity: .78 },
        { at: 1.75, dur: .55, notes: [root], velocity: .75 },
        { at: 2.33, dur: .85, notes: [root + 3], velocity: .78 }
      ];
    }
    const versions = choice === "both" ? [4, 3] : [(choice === "major" || choice === "major3") ? 4 : 3];
    versions.forEach((third, i) => {
      const start = i * (beat * 6.8 + .85);
      const add = (pos, length, notes, velocity) => events.push({
        at: start + pos * beat, dur: length * beat, notes, velocity
      });
      piece.openFifths.forEach(([pos, length, notes]) => add(pos, length, notes, .58));
      piece.melodyBefore.forEach(([pos, length, note]) => add(pos, length, [note], .78));
      add(piece.thirdSlot[0], piece.thirdSlot[1], [root + third], .86);
      piece.melodyAfter.forEach(([pos, length, note]) => add(pos, length, [note], .72));
    });
    return events.sort((a, b) => a.at - b.at);
  }
  if (choice === "thirds") {
    return [4, 3].map((step, i) => ({ at: i * 1.15, dur: .9, notes: [root + step], velocity: .75 }));
  }
  const versions = choice === "both" ? [4, 3] : [choice === "major" ? 4 : 3];
  versions.forEach((third, i) => {
    const start = i * (beat * 7 + .85);
    const add = (pos, length, notes, velocity) => events.push({
      at: start + pos * beat, dur: length * beat, notes, velocity
    });
    piece.chords.forEach((notes, idx) => add(idx * 2, 1.8, notes, .66));
    piece.melody.forEach(([pos, length, note]) => add(pos, length, [note], .61));
    add(4, 2.55, [root - 12, root, root + third, root + 7], .96);
  });
  return events.sort((a, b) => a.at - b.at);
}

async function playMusicalEncore(choice) {
  stopMusicalEncore();
  const status = document.getElementById("encoreStatus");
  const topic = encoreTopic;
  const pieces = getEncorePieces(topic);
  const session = encoreSession = {};
  try {
    prepareAudioNonBlocking();
    if (!audioEngine.isInitialized) await ensureAudioReady();
    if (session !== encoreSession) return;
    if (state.master.muted || !state.master.volume || !audioEngine.getActiveChordStems().length) {
      encoreSession = null;
      status.textContent = tr("Bitte schalte den Ton und ein Akkordinstrument im Mixer ein.", "Please turn on sound and a chord instrument in the mixer.");
      return;
    }
    audioEngine.stopPlayback();
    const clock = audioEngine.getRawAudioContext();
    const start = clock.currentTime + audioEngine.getScheduleLookaheadSec();
    const events = buildEncoreEvents(pieces[encoreIndex % pieces.length], choice, topic);
    // Nur kurz vorausplanen. So bleiben alle Stimmen bis zum Abbruch stoppbar.
    let index = 0;
    const schedule = () => {
      if (session !== encoreSession) return;
      while (index < events.length && start + events[index].at <= clock.currentTime + .25) {
        const event = events[index++];
        audioEngine.playStep(event.notes.map(n => midiToNote(n)), event.dur, null, "encore",
          { atTime: start + event.at, exactVoices: true, velocity: event.velocity });
      }
      const last = events[events.length - 1];
      session.timer = index < events.length
        ? setTimeout(schedule, 80)
        : setTimeout(stopMusicalEncore, (start + last.at + last.dur + 1.2 - clock.currentTime) * 1000);
    };
    schedule();
    if (topic === "minorMajorThird") {
      status.textContent = choice === "thirds"
        ? tr("Zuerst die große, dann die kleine Terz vom selben Ausgangston.", "First the major third, then the minor third from the same starting note.")
        : choice === "both" ? tr("Zuerst große, dann kleine Terz.", "First major third, then minor third.")
        : choice === "major" ? tr("Anfang mit großer Terz", "Opening with a major third")
        : tr("Anfang mit kleiner Terz", "Opening with a minor third");
    } else {
      status.textContent = choice === "thirds"
        ? tr("Die Terz sinkt um einen Halbton.", "The third drops by a semitone.")
        : choice === "both" ? tr("Zuerst Dur, dann Moll.", "First major, then minor.")
        : choice === "major" ? tr("Schluss in Dur", "Major ending") : tr("Schluss in Moll", "Minor ending");
    }
  } catch (_) {
    if (session !== encoreSession) return;
    stopMusicalEncore();
    status.textContent = tr("Bitte starte die Wiedergabe erneut.", "Please try playing again.");
  }
}

function openMusicalEncore(fromPath, topic = "majorMinor") {
  if (!MUSICAL_ENCORE_ENABLED || state.exam?.active) return;
  renderMusicalEncore(fromPath, topic);
  playMusicalEncore("both");
}

function renderMusicalEncore(fromPath, topic = "majorMinor") {
  encoreTopic = topic === "minorMajorThird" ? "minorMajorThird" : "majorMinor";
  encoreIndex = 0;
  const pane = document.getElementById("encorePane");
  const isThirds = encoreTopic === "minorMajorThird";
  const labels = isThirds
    ? {
        major: tr("▶ Große Terz", "▶ Major 3rd"),
        minor: tr("▶ Kleine Terz", "▶ Minor 3rd"),
        thirds: tr("Nur den Unterschied hören", "Hear just the difference"),
        next: tr("Anderes Stück hören", "Hear the other piece")
      }
    : {
        major: tr("▶ Dur", "▶ Major"), minor: tr("▶ Moll", "▶ Minor"),
        thirds: tr("Nur den Unterschied hören", "Hear just the difference"),
        next: tr("Anderes Stück hören", "Hear the other piece")
      };
  pane.querySelectorAll("[data-encore]").forEach(btn => { btn.textContent = labels[btn.dataset.encore]; });
  document.getElementById("encorePrompt").textContent = isThirds
    ? tr("Nur der zweite Ton ändert sich. Welcher Anfang gefällt dir besser?", "Just the second note changes. Which opening do you prefer?")
    : tr("Nur ein Ton ändert sich. Welcher Schluss gefällt dir besser?", "Just one note changes. Which ending do you prefer?");
  document.getElementById("encoreBack").classList.toggle("hidden", fromPath);
  document.getElementById("encoreBack").textContent = tr("Zurück zum Rückblick", "Back to recap");
  document.getElementById("encoreDone").textContent = fromPath
    ? tr("Zurück zum Lernpfad", "Back to learning path") : tr("Fertig für heute", "Done for today");
  if (fromPath) document.getElementById("dailyRoundMascot").innerHTML = getMascotSVG("happy", { slot: "dailyRound" });
  showDailyRoundPane("encore");
  if (fromPath) setModalVisibility("dailyRound");
  pane.querySelector("[data-encore]").focus();
}

function initMusicalEncore() {
  document.getElementById("dailyRoundEncoreBtn")?.addEventListener("click", () => {
    const topic = (typeof _dailyRoundLastSummary !== "undefined" && _dailyRoundLastSummary?.encoreTopic) || "majorMinor";
    openMusicalEncore(false, topic);
  });
  document.getElementById("encoreDone")?.addEventListener("click", () => setModalVisibility(null));
  document.getElementById("encoreBack")?.addEventListener("click", () => {
    stopMusicalEncore();
    showDailyRoundPane("summary");
    document.getElementById("dailyRoundEncoreBtn").focus();
  });
  document.querySelectorAll("[data-encore]").forEach(btn => btn.addEventListener("click", () => {
    const choice = btn.dataset.encore;
    const pieces = getEncorePieces();
    if (choice === "next") encoreIndex = (encoreIndex + 1) % pieces.length;
    playMusicalEncore(choice === "next" ? "both" : choice);
  }));
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("musical-encore", {
    order: 20,
    stop: () => stopMusicalEncore(),
    isActive: () => isMusicalEncorePlaying()
  });
}
