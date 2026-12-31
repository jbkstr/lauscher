/**
 * Lauscher • Stell dir die Quinte vor (js/inner-hearing.js)
 *
 * Freiwillige Aufgabe zum inneren Hören, ohne Mikrofon und ohne Wertung. Einstieg auf der Seite „Intervalle“.
 * Ablauf im Fenster #innerHearingBackdrop, INNER_HEARING_TASKS Aufgaben je Runde:
 * - "intro": eine Quinte zur Erinnerung anhören
 * - "imagine": nur der Ausgangston erklingt. Die Pause danach endet erst mit „Jetzt vergleichen“.
 * - "compare": ein einzelner Ton, „War das die Quinte?“
 * - "answered": Ausgangston und Quinte als Auflösung, danach auf Wunsch der gehörte Ton
 * Ob jemand den Ton wirklich innerlich gehört hat, kann die App nicht messen. Deshalb gibt es kein Ergebnis.
 * Alles steht nur in state.innerHearing. Berührt weder Übungsstand noch Serie, Tagesrunde, Lernpfad oder Einstellungen.
 * Wird beim ersten Öffnen nachgeladen (LAZY_MODULE_SPECS in js/lazy-modules.js).
 */
"use strict";

const INNER_HEARING_TASKS = 6;
const INNER_HEARING_ROOTS = Object.freeze(Array.from({ length: 12 }, (_, i) => 53 + i)); // wie getMelodicRootMidis aufwärts
const INNER_HEARING_INTRO_ROOT = 60;
const INNER_HEARING_TONE_SEC = 1.6;   // Ausgangston und Vergleichston klingen gleich lang
const INNER_HEARING_BPM = 72;
// Andere Töne als die Quinte, jeweils [darunter, darüber]. Erst weit weg, dann so nah, dass Ausschließen nicht mehr reicht.
const INNER_HEARING_FAR = Object.freeze(["M3", "P8"]);
const INNER_HEARING_NEAR = Object.freeze(["P4", "m6"]);
const INNER_HEARING_FAR_TASKS = 2;

// ---------- Aufgaben ----------

function shuffleInnerHearing(items) {
  const list = items.slice();
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** Vergleichstöne einer Runde. Zwei bis vier davon sind die Quinte, damit Mitzählen die letzte Antwort nicht verrät. */
function planInnerHearingRound() {
  const fifths = 2 + Math.floor(Math.random() * 3);
  const isFifth = shuffleInnerHearing(Array.from({ length: INNER_HEARING_TASKS }, (_, i) => i < fifths));
  // Abwechselnd der tiefere und der höhere Ton des Paares: Beides kommt in jeder Runde vor, nie zweimal derselbe hintereinander
  let side = Math.floor(Math.random() * 2);
  return isFifth.map((fifth, i) => fifth ? "P5" : (i < INNER_HEARING_FAR_TASKS ? INNER_HEARING_FAR : INNER_HEARING_NEAR)[side++ % 2]);
}

function openInnerHearing() {
  if (state.exam?.active || getOpenModalName()) return false;
  audioEngine.stopPlayback();
  state.innerHearing = {
    phase: "intro", index: 0, plan: planInnerHearingRound(), rootMidi: INNER_HEARING_INTRO_ROOT,
    candidate: null, answer: null, isHeard: false, sound: null, problem: ""
  };
  renderInnerHearing();
  setModalVisibility("innerHearing");
  pushAppHistory("innerHearing");
  return true;
}

function startInnerHearingTask() {
  const task = state.innerHearing;
  if (!task) return;
  if (task.index >= INNER_HEARING_TASKS) Object.assign(task, { index: 0, plan: planInnerHearingRound() });
  const roots = INNER_HEARING_ROOTS.filter(midi => midi !== task.rootMidi);
  Object.assign(task, {
    phase: "imagine", rootMidi: roots[Math.floor(Math.random() * roots.length)], candidate: task.plan[task.index],
    index: task.index + 1, answer: null, isHeard: false
  });
  playInnerHearing("start");
}

function compareInnerHearing() {
  const task = state.innerHearing;
  if (task?.phase !== "imagine" || !task.isHeard) return;
  Object.assign(task, { phase: "compare", isHeard: false });
  playInnerHearing("candidate");
}

function answerInnerHearing(isFifth) {
  const task = state.innerHearing;
  if (task?.phase !== "compare" || !task.isHeard) return;
  Object.assign(task, { phase: "answered", answer: isFifth });
  playInnerHearing("fifth");
}

// ---------- Klang ----------

function stopInnerHearingPlayback() {
  const task = state.innerHearing;
  if (!task?.sound) return;
  task.sound = null;
  audioEngine.stopPlayback();
  renderInnerHearing();
}

function playInnerHearingTone(midi) {
  audioEngine.playStep([midiToNote(midi)], INNER_HEARING_TONE_SEC, null, "cadence");
  return Math.round(INNER_HEARING_TONE_SEC * 1000) + 120;
}

/** what: "start" (nur Ausgangston), "candidate" (nur Vergleichston), "fifth"/"heard" (Ausgangston und Quinte oder gehörter Ton) */
async function playInnerHearing(what) {
  const task = state.innerHearing;
  if (!task) return;
  prepareAudioNonBlocking(); // iPhone: direkt beim Tipp
  audioEngine.stopPlayback();
  const sound = task.sound = {};
  const isCurrent = () => state.innerHearing === task && task.sound === sound;
  const finish = problem => {
    Object.assign(task, { sound: null, problem });
    renderInnerHearing();
  };
  task.problem = "";
  renderInnerHearing();
  try {
    if (!(await ensureAudioReadyFor({ trackGen: false, guard: isCurrent }))) return;
    if (state.master.muted || !(state.master.volume > 0) || !audioEngine.getActiveChordStems().length) {
      finish(tr("Bitte schalte den Ton und ein Akkordinstrument im Mixer ein.", "Please turn on sound and a chord instrument in the mixer."));
      return;
    }
    const midi = key => task.rootMidi + HARMONIC_DATA.intervals[key].semitones;
    const durationMs = what === "start" ? playInnerHearingTone(task.rootMidi)
      : what === "candidate" ? playInnerHearingTone(midi(task.candidate))
      : playMelodicIntervalPair(midiToNote(task.rootMidi), midiToNote(midi(what === "heard" ? task.candidate : "P5")), { bpm: INNER_HEARING_BPM });
    task.isHeard = true;
    audioEngine.registerTimer(() => { if (isCurrent()) finish(""); }, durationMs);
    renderInnerHearing();
  } catch (_) {
    if (isCurrent()) finish(tr("Bitte starte die Wiedergabe erneut.", "Please try playing again."));
  }
}

// ---------- Fenster ----------

function getInnerHearingView(task) {
  const count = tf("Aufgabe {n} von {total}", "Question {n} of {total}", { n: task.index, total: INNER_HEARING_TASKS });
  switch (task.phase) {
    case "intro": return {
      heading: tr("Zur Erinnerung: So klingt eine Quinte.", "As a reminder, this is what a fifth sounds like."),
      message: tr(
        "Gleich hörst du nur den Ausgangston. Stell dir die Quinte darüber vor, so lange du möchtest, und vergleiche dann.",
        "Next you’ll hear only the starting note. Imagine the fifth above it for as long as you like, then compare."
      ),
      replay: tr("▶\u00A0Quinte hören", "▶\u00A0Hear a fifth"),
      next: tr("▶\u00A0Jetzt selbst probieren", "▶\u00A0Try it myself")
    };
    case "imagine": return {
      heading: count,
      message: tr("Stell dir die Quinte darüber vor. Du kannst sie auch leise summen.", "Imagine the fifth above it. You can also hum it softly."),
      replay: tr("Ausgangston wiederholen", "Repeat starting note"),
      next: tr("Jetzt vergleichen", "Compare now")
    };
    case "compare": return {
      heading: tr("War das die Quinte?", "Was that the fifth?"),
      message: count,
      replay: tr("Noch einmal hören", "Listen again"),
      next: ""
    };
    default: {
      const isFifth = task.candidate === "P5";
      const isRight = task.answer === isFifth;
      const isLower = HARMONIC_DATA.intervals[task.candidate].semitones < HARMONIC_DATA.intervals.P5.semitones;
      return {
        heading: isRight ? tr("Richtig!", "Correct!") : tr("Noch nicht ganz.", "Not quite."),
        message: isFifth ? tr("Das war die Quinte.", "That was the fifth.")
          : isLower ? tr("Der Ton lag tiefer als die Quinte.", "The note was lower than the fifth.")
          : tr("Der Ton lag höher als die Quinte.", "The note was higher than the fifth."),
        replay: "",
        next: task.index >= INNER_HEARING_TASKS ? tr("Noch eine Runde", "Another round") : tr("Weiter", "Next")
      };
    }
  }
}

function renderInnerHearing() {
  const task = state.innerHearing;
  if (!task) return;
  const el = name => document.getElementById("innerHearing" + name);
  const view = getInnerHearingView(task);
  const isCompare = task.phase === "compare";
  const isAnswered = task.phase === "answered";
  const isDone = isAnswered && task.index >= INNER_HEARING_TASKS;
  const setButton = (name, text) => {
    el(name).textContent = text;
    el(name).classList.toggle("hidden", !text);
  };

  // Während des Klangs keine Ansage dazwischen. Sie folgt, sobald er verklungen ist.
  if (task.sound) el("Status").setAttribute("aria-busy", "true");
  el("Title").textContent = tr("Stell dir die Quinte vor", "Imagine the fifth");
  el("Heading").textContent = view.heading;
  el("Message").textContent = view.message;
  el("Choices").classList.toggle("hidden", !isCompare);
  el("Yes").textContent = tr("Ja", "Yes");
  el("No").textContent = tr("Nein", "No");
  el("Yes").disabled = el("No").disabled = !task.isHeard;
  // Nach der Quinte selbst genügt ein Durchgang, sonst lassen sich beide Töne vom selben Ausgangston vergleichen
  el("Sounds").classList.toggle("hidden", !isAnswered);
  el("Sounds").classList.toggle("is-single", task.candidate === "P5");
  el("PlayFifth").textContent = `▶\u00A0${getLocalizedIntervalDef("P5").label}`;
  setButton("PlayHeard", isAnswered && task.candidate !== "P5" ? `▶\u00A0${getLocalizedIntervalDef(task.candidate).label}` : "");
  setButton("Replay", view.replay);
  setButton("Next", view.next);
  el("Next").disabled = task.phase === "imagine" && !task.isHeard;
  setButton("Done", isDone ? tr("Fertig", "Done") : "");
  el("Next").classList.toggle("btn-primary-action", !isDone);
  el("Next").classList.toggle("btn-secondary-action", isDone);
  el("Sound").textContent = task.problem;
  if (!task.sound) el("Status").setAttribute("aria-busy", "false");

  // Der gedrückte Knopf kann verschwunden oder gesperrt sein: Fokus auf die neue Überschrift
  const backdrop = el("Backdrop");
  const active = document.activeElement;
  const isFocusLost = !active || active === document.body
    || (backdrop.contains(active) && Boolean(active.disabled || active.closest?.(".hidden")));
  if (!backdrop.classList.contains("modal-hidden") && isFocusLost) el("Status").focus({ preventScroll: true });
}

/** Aufruf aus setModalVisibility, egal wie das Fenster geschlossen wurde */
function leaveInnerHearing() {
  stopInnerHearingPlayback();
  state.innerHearing = null;
}

function initInnerHearing() {
  const backdrop = document.getElementById("innerHearingBackdrop");
  if (!backdrop) return;
  // Gehaltenes Enter darf keine Antwort auf die nächste Aufgabe geben
  backdrop.addEventListener("keydown", event => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeActiveModal();
  });
  const bind = (name, handler) => document.getElementById("innerHearing" + name)?.addEventListener("click", handler);
  bind("Close", () => closeActiveModal());
  bind("Done", () => closeActiveModal());
  bind("Yes", () => answerInnerHearing(true));
  bind("No", () => answerInnerHearing(false));
  bind("PlayFifth", () => playInnerHearing("fifth"));
  bind("PlayHeard", () => playInnerHearing("heard"));
  bind("Replay", () => {
    const phase = state.innerHearing?.phase;
    if (phase) playInnerHearing(phase === "intro" ? "fifth" : phase === "imagine" ? "start" : "candidate");
  });
  bind("Next", () => state.innerHearing?.phase === "imagine" ? compareInnerHearing() : startInnerHearingTask());
}

registerAudioSession("inner-hearing", {
  order: 16,
  stop: () => stopInnerHearingPlayback(),
  isActive: () => Boolean(state?.innerHearing)
});
