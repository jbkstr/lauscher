/** Lauscher • Optionale Antwortimpulse in der Android- und iOS-App. */
"use strict";

const HAPTICS_STORAGE_KEY = "lauschebaer_haptics_v1";
let exerciseHapticsEnabled = false;
let exerciseHapticsTimer = null;

function cancelExerciseHaptics() {
  clearTimeout(exerciseHapticsTimer);
  exerciseHapticsTimer = null;
}

async function playLightImpact() {
  if (!exerciseHapticsEnabled || document.hidden) return;
  try {
    // Die native Rückmeldung darf weder Audio noch Auswertung aufhalten.
    await getCapacitorNativePlugin("Haptics")?.impact({ style: "LIGHT" });
  } catch (_) {}
}

function setExerciseHaptics(enabled) {
  cancelExerciseHaptics();
  exerciseHapticsEnabled = enabled;
  document.getElementById("exerciseHapticsSwitch")?.setAttribute("aria-checked", String(enabled));
  try {
    if (enabled) localStorage.setItem(HAPTICS_STORAGE_KEY, "1");
    else localStorage.removeItem(HAPTICS_STORAGE_KEY);
  } catch (_) {}
}

function initExerciseHaptics() {
  const button = document.getElementById("exerciseHapticsSwitch");
  if (!button || !getCapacitorNativePlugin("Haptics")) return;
  try {
    exerciseHapticsEnabled = localStorage.getItem(HAPTICS_STORAGE_KEY) === "1";
  } catch (_) {}
  button.setAttribute("aria-checked", String(exerciseHapticsEnabled));
  document.getElementById("exerciseHapticsRow")?.classList.remove("hidden");
  button.addEventListener("click", () => {
    setExerciseHaptics(!exerciseHapticsEnabled);
    if (exerciseHapticsEnabled) playLightImpact();
  });
}

function canPlayExerciseHaptics(ex) {
  if (!exerciseHapticsEnabled || !ex || document.hidden ||
      state.currentView !== "exercise" || state.currentExercise !== ex ||
      state.listenOnly?.active || ex.isTutorialDemo || isExerciseTutorialActive()) return false;
  if (state.exam?.active && state.exam.feedbackMode !== "instant") return false;
  if (isMidiPlayMode(ex.type) || ex.usedMidiInput || (isMidiSupportedForExercise(ex) && isMidiConnected())) return false;
  return true;
}

function playExerciseHaptics(ex, correct) {
  if (!canPlayExerciseHaptics(ex)) return;
  // Schnelle Fehlversuche zusammenfassen. Eine Korrektur beendet das Fehlermuster.
  if (!correct && exerciseHapticsTimer !== null) return;
  cancelExerciseHaptics();
  playLightImpact();
  if (correct) return;
  const target = ex.targetItem;
  exerciseHapticsTimer = setTimeout(() => {
    exerciseHapticsTimer = null;
    if (canPlayExerciseHaptics(ex) && ex.targetItem === target) playLightImpact();
  }, 110);
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("exercise-haptics", {
    order: 50,
    stop: () => cancelExerciseHaptics(),
    blocksPwaUpdate: false
  });
}
