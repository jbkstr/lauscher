/**
 * Lauscher • Erster Klang in der Einführung (js/welcome-first-sound.js)
 *
 * Schritt „Geht es nach oben oder nach unten?“ (#welcomeStepFirstSound) gleich nach der Sprachwahl, vor allen Fragen zu
 * Profil und Statistik: zwei Töne im Quintabstand, zwei Antworten nach Gefühl. Freiwillig („Überspringen“), nichts zählt
 * mit und nichts wird gespeichert. Nach der Antwort spielen die beiden Pfeile ihre Richtung zum Vergleichen.
 * Der Klang beginnt nur auf Tipp, nie von selbst. Schritte und Navigation liegen in js/onboarding.js.
 */
"use strict";

const WELCOME_FIRST_SOUND_ENABLED = true;
const WELCOME_FIRST_SOUND_START = 67;  // G4: Beide Richtungen bleiben auch auf Handy-Lautsprechern gut hörbar
const WELCOME_FIRST_SOUND_STEP = 7;    // Quinte: klar unterscheidbar, ohne den Sonderfall Oktave

/** target/answer: "up" | "down", canAnswer: der zweite Ton war zu hören, sound: Kennung der laufenden Wiedergabe */
const _welcomeFirstSound = { target: "up", answer: null, started: false, canAnswer: false, failed: false, sound: null };

function resetWelcomeFirstSound() {
  Object.assign(_welcomeFirstSound, {
    target: Math.random() < .5 ? "up" : "down", answer: null, started: false, canAnswer: false, failed: false, sound: null
  });
}

/** Text über data-i18n setzen, damit ihn ein später geladenes Sprachpaket mit übersetzt */
function setWelcomeFirstSoundText(id, key, fallback) {
  const el = document.getElementById(id);
  if (!el) return;
  if (key) el.dataset.i18n = key;
  else delete el.dataset.i18n;
  const text = key ? getWelcomeText(key, fallback) : "";
  if (el.textContent !== text) el.textContent = text;
}

function renderWelcomeFirstSoundStep() {
  const { target, answer, started, canAnswer, failed, sound } = _welcomeFirstSound;
  const isRight = answer === target;

  rotateMascotSlot("welcomeFirstSoundMascot", answer ? (isRight ? "happy" : "thinking") : sound ? "listening" : "question",
    { slot: "welcomeFirstSound", keepIfSameMood: true });

  if (started) setWelcomeFirstSoundText("welcomeFirstSoundPlayText", "welcome.firstSoundAgain", "Noch einmal hören");
  else setWelcomeFirstSoundText("welcomeFirstSoundPlayText", "welcome.firstSoundPlay", "Zwei Töne anhören");
  const playBtn = document.getElementById("welcomeFirstSoundPlayBtn");
  playBtn?.classList.toggle("btn-primary-action", !started);
  playBtn?.classList.toggle("btn-secondary-action", started);

  ["up", "down"].forEach(direction => {
    const btn = document.getElementById(direction === "up" ? "welcomeFirstSoundUpBtn" : "welcomeFirstSoundDownBtn");
    if (!btn) return;
    btn.disabled = !answer && !canAnswer;
    btn.classList.toggle("is-solution", Boolean(answer) && direction === target);
    btn.classList.toggle("is-missed", Boolean(answer) && direction === answer && !isRight);
  });

  const hint = document.getElementById("welcomeFirstSoundHint");
  hint?.classList.toggle("hidden", Boolean(answer) || failed);
  if (failed) {
    setWelcomeFirstSoundText("welcomeFirstSoundResult", "welcome.firstSoundFailed", "Der Ton hat nicht gestartet. Tippe bitte noch einmal.");
  } else if (!answer) {
    setWelcomeFirstSoundText("welcomeFirstSoundResult", null);
  } else if (isRight) {
    if (target === "up") setWelcomeFirstSoundText("welcomeFirstSoundResult", "welcome.firstSoundRightUp", "Genau! Der zweite Ton liegt höher. Das war deine erste Hörübung.");
    else setWelcomeFirstSoundText("welcomeFirstSoundResult", "welcome.firstSoundRightDown", "Genau! Der zweite Ton liegt tiefer. Das war deine erste Hörübung.");
  } else if (target === "up") {
    setWelcomeFirstSoundText("welcomeFirstSoundResult", "welcome.firstSoundWrongUp", "Der zweite Ton liegt höher. Tippe auf beide Pfeile und hör den Unterschied.");
  } else {
    setWelcomeFirstSoundText("welcomeFirstSoundResult", "welcome.firstSoundWrongDown", "Der zweite Ton liegt tiefer. Tippe auf beide Pfeile und hör den Unterschied.");
  }

  // Bis zur Antwort ist „Weiter“ ein leises „Überspringen“, damit nur eine Hauptaktion lockt
  if (answer) setWelcomeFirstSoundText("welcomeFirstSoundNextBtn", "welcome.nextBtn", "Weiter →");
  else setWelcomeFirstSoundText("welcomeFirstSoundNextBtn", "ex.skipLabel", "Überspringen");
  const nextBtn = document.getElementById("welcomeFirstSoundNextBtn");
  nextBtn?.classList.toggle("btn-primary-action", Boolean(answer));
  nextBtn?.classList.toggle("btn-secondary-action", !answer);
}

function stopWelcomeFirstSound() {
  if (!_welcomeFirstSound.sound) return;
  _welcomeFirstSound.sound = null;
  audioEngine.stopPlayback();
}

/** Spielt die Aufgabe, nach der Antwort auf Wunsch die andere Richtung vom selben Ton aus */
async function playWelcomeFirstSound(direction = _welcomeFirstSound.target) {
  const first = _welcomeFirstSound;
  prepareAudioNonBlocking(); // iPhone: direkt beim Tipp
  audioEngine.stopPlayback();
  const sound = first.sound = {};
  const isCurrent = () => first.sound === sound && isWelcomeOnboardingOpen();
  Object.assign(first, { started: true, failed: false });
  renderWelcomeFirstSoundStep();
  try {
    if (!(await ensureAudioReadyFor({ trackGen: false, guard: isCurrent }))) return;
    const second = WELCOME_FIRST_SOUND_START + (direction === "up" ? 1 : -1) * WELCOME_FIRST_SOUND_STEP;
    const durationMs = playMelodicIntervalPair(midiToNote(WELCOME_FIRST_SOUND_START), midiToNote(second));
    audioEngine.registerTimer(() => {
      if (!isCurrent()) return;
      first.canAnswer = true;
      renderWelcomeFirstSoundStep();
    }, getMelodicIntervalTiming().stepMs);
    audioEngine.registerTimer(() => {
      if (!isCurrent()) return;
      first.sound = null;
      renderWelcomeFirstSoundStep();
    }, durationMs);
  } catch (_) {
    if (first.sound !== sound) return;
    Object.assign(first, { sound: null, failed: true });
    renderWelcomeFirstSoundStep();
  }
}

/** Erster Tipp auf einen Pfeil antwortet (der Ton klingt dabei aus), danach spielt jeder Pfeil seine Richtung */
function pressWelcomeFirstSoundDirection(direction) {
  const first = _welcomeFirstSound;
  if (first.answer) {
    playWelcomeFirstSound(direction);
    return;
  }
  if (!first.canAnswer) return;
  first.answer = direction;
  renderWelcomeFirstSoundStep();
}

function bindWelcomeFirstSoundControls() {
  document.getElementById("welcomeFirstSoundPlayBtn")?.addEventListener("click", () => playWelcomeFirstSound());
  document.getElementById("welcomeFirstSoundUpBtn")?.addEventListener("click", () => pressWelcomeFirstSoundDirection("up"));
  document.getElementById("welcomeFirstSoundDownBtn")?.addEventListener("click", () => pressWelcomeFirstSoundDirection("down"));
}
