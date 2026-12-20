/** Zwei kurze Dur/Moll-Vergleiche für Tagesrunde und Lernpfad. Keine Bewertung oder Speicherung. */
"use strict";

const MUSICAL_ENCORE_ENABLED = true;
const ENCORE_PIECES = [
  { beat: 0.565, root: 60, chords: [[41, 53, 56, 60], [43, 53, 59, 62]],
    melody: [[0, .68, 72], [.75, .22, 75], [1, .82, 72], [2, .47, 71], [2.5, .44, 69], [3, .86, 71]] },
  { beat: 0.621, root: 62, chords: [[43, 55, 58, 62], [45, 55, 61, 64]],
    melody: [[0, .45, 70], [.5, .4, 74], [1, 1.15, 77], [2.25, .62, 76], [3, .38, 73], [3.5, .44, 76]] }
];
let encoreIndex = 0;
let encoreSession = null;

function getEncoreLabel() {
  return tr("♫ Zugabe hören · Dur und Moll", "♫ Hear an encore · Major and minor");
}

function isMusicalEncorePlaying() {
  return encoreSession !== null;
}

function stopMusicalEncore() {
  if (!encoreSession) return;
  clearTimeout(encoreSession.timer);
  encoreSession = null;
  audioEngine.stopPlayback();
  document.getElementById("encoreStatus").textContent = "";
}

function buildEncoreEvents(piece, choice) {
  const { beat, root } = piece;
  const events = [];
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
    const events = buildEncoreEvents(ENCORE_PIECES[encoreIndex], choice);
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
    status.textContent = choice === "thirds"
      ? tr("Die Terz sinkt um einen Halbton.", "The third drops by a semitone.")
      : choice === "both" ? tr("Zuerst Dur, dann Moll.", "First major, then minor.")
      : choice === "major" ? tr("Schluss in Dur", "Major ending") : tr("Schluss in Moll", "Minor ending");
  } catch (_) {
    if (session !== encoreSession) return;
    stopMusicalEncore();
    status.textContent = tr("Bitte starte die Wiedergabe erneut.", "Please try playing again.");
  }
}

function openMusicalEncore(fromPath) {
  if (!MUSICAL_ENCORE_ENABLED || state.exam?.active) return;
  renderMusicalEncore(fromPath);
  playMusicalEncore("both");
}

function renderMusicalEncore(fromPath) {
  encoreIndex = 0;
  const pane = document.getElementById("encorePane");
  const labels = {
    major: tr("▶ Dur", "▶ Major"), minor: tr("▶ Moll", "▶ Minor"),
    thirds: tr("Nur den Unterschied hören", "Hear just the difference"),
    next: tr("Anderes Stück hören", "Hear the other piece")
  };
  pane.querySelectorAll("[data-encore]").forEach(btn => { btn.textContent = labels[btn.dataset.encore]; });
  document.getElementById("encorePrompt").textContent = tr("Nur ein Ton ändert sich. Welcher Schluss gefällt dir besser?", "Just one note changes. Which ending do you prefer?");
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
  document.getElementById("dailyRoundEncoreBtn")?.addEventListener("click", () => openMusicalEncore(false));
  document.getElementById("encoreDone")?.addEventListener("click", () => setModalVisibility(null));
  document.getElementById("encoreBack")?.addEventListener("click", () => {
    stopMusicalEncore();
    showDailyRoundPane("summary");
    document.getElementById("dailyRoundEncoreBtn").focus();
  });
  document.querySelectorAll("[data-encore]").forEach(btn => btn.addEventListener("click", () => {
    const choice = btn.dataset.encore;
    if (choice === "next") encoreIndex = (encoreIndex + 1) % ENCORE_PIECES.length;
    playMusicalEncore(choice === "next" ? "both" : choice);
  }));
}
