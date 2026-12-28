/**
 * Lauscher • Tempo-Anzeige: BPM oder einfach „langsam … schnell“
 *
 * Einstellung „Tempo in BPM“ (App-Einstellungen → Übungen & Lernhilfen), gespeichert in
 * profile.tempoShowBpm / profile.tempoShowBpmManual. Ohne eigene Wahl entscheidet der
 * Entdecker-Modus: dort nur Worte, sonst BPM.
 * Betrifft die Tempo-Pille & den Regler in Übungen (#moduleBpmBtn, #inlineBpmPopover) und im
 * Einsingen (#warmupBpmBtn, #warmupBpmPopover) sowie Tempo-Angaben auf der Übungsbühne und in
 * Hausaufgaben-Karten. Der Regler stellt intern immer BPM ein, nur die Beschriftung wechselt.
 */

"use strict";

function isTempoBpmDisplayEnabled() {
  const p = typeof state !== "undefined" ? state?.profile : null;
  if (p?.tempoShowBpmManual) return p.tempoShowBpm !== false;
  if (typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled()) return false;
  return true;
}

// Wortstufen 0–4 (sehr langsam … sehr schnell); auch das Nur-Hören-Tempo beim Notenlesen nutzt sie.
function getTempoStepWord(step) {
  switch (step) {
    case 0: return tr("Sehr langsam", "Very slow", { fr: "Très lent", es: "Muy lento", it: "Molto lento", nl: "Zeer langzaam", da: "Meget langsomt", no: "Svært sakte", pl: "Bardzo wolno", cs: "Velmi pomalu", tr: "Çok yavaş", uk: "Дуже повільно", ur: "بہت آہستہ", ar: "بطيء جداً", sv: "Mycket långsamt", el: "Πολύ αργά", fi: "Hyvin hidas", pt: "Muito lento", ja: "とても遅い", ko: "아주 느리게", hu: "Nagyon lassú" });
    case 1: return tr("Langsam", "Slow", { fr: "Lent", es: "Lento", it: "Lento", nl: "Langzaam", da: "Langsomt", no: "Sakte", pl: "Wolno", cs: "Pomalu", tr: "Yavaş", uk: "Повільно", ur: "آہستہ", ar: "بطيء", sv: "Långsamt", el: "Αργά", fi: "Hidas", pt: "Lento", ja: "ゆっくり", ko: "느림", hu: "Lassú" });
    case 3: return tr("Schnell", "Fast", { fr: "Rapide", es: "Rápido", it: "Veloce", nl: "Snel", da: "Hurtigt", no: "Raskt", pl: "Szybko", cs: "Rychle", tr: "Hızlı", uk: "Швидко", ur: "تیز", ar: "سريع", sv: "Snabbt", el: "Γρήγορα", fi: "Nopea", pt: "Rápido", ja: "速い", ko: "빠름", hu: "Gyors" });
    case 4: return tr("Sehr schnell", "Very fast", { fr: "Très rapide", es: "Muy rápido", it: "Molto veloce", nl: "Zeer snel", da: "Meget hurtigt", no: "Svært raskt", pl: "Bardzo szybko", cs: "Velmi rychle", tr: "Çok hızlı", uk: "Дуже швидко", ur: "بہت تیز", ar: "سريع جداً", sv: "Mycket snabbt", el: "Πολύ γρήγορα", fi: "Hyvin nopeasti", pt: "Muito rápido", ja: "とても速い", ko: "매우 빠르게", hu: "Nagyon gyorsan" });
    default: return tr("Mittel", "Medium", { fr: "Moyen", es: "Medio", it: "Medio", nl: "Gemiddeld", da: "Middel", no: "Middels", pl: "Średnio", cs: "Středně", tr: "Orta", uk: "Середньо", ur: "درمیانہ", ar: "متوسط", sv: "Medel", el: "Μέση", fi: "Puolivälissä", pt: "Médio", ja: "中間", ko: "중간", hu: "Közepes" });
  }
}

// Feste BPM-Grenzen, damit dasselbe Tempo in Übung und Einsingen gleich heißt
// (Standardtempi: 80 = langsam, 90 & 120 = mittel).
function getTempoWordStepForBpm(bpm) {
  const b = Number(bpm) || EXERCISE_DEFAULT_BPM;
  if (b < 65) return 0;
  if (b < 85) return 1;
  if (b < 125) return 2;
  if (b < 145) return 3;
  return 4;
}

function getTempoWordLabel(bpm) {
  return getTempoStepWord(getTempoWordStepForBpm(bpm));
}

function formatTempoBpm(bpm) {
  return `${bpm} BPM`;
}

// Text für die Tempo-Pille: „90 BPM“ bzw. „Tempo: Mittel“
function formatTempoChipLabel(bpm) {
  return isTempoBpmDisplayEnabled()
    ? formatTempoBpm(bpm)
    : tf("Tempo: {p}", "Pace: {p}", { p: getTempoWordLabel(bpm) });
}

// Regler-Popover: im Wort-Modus mit „Langsam … Schnell“ an den Enden (.is-tempo-words)
function syncTempoPopoverUI(popoverId, sliderId, valId, bpm) {
  const words = !isTempoBpmDisplayEnabled();
  const text = words ? getTempoWordLabel(bpm) : formatTempoBpm(bpm);
  document.getElementById(popoverId)?.classList.toggle("is-tempo-words", words);
  document.getElementById(sliderId)?.setAttribute("aria-valuetext", text);
  const valEl = document.getElementById(valId);
  if (valEl) valEl.textContent = text;
}

function syncExerciseTempoUI(bpm = state?.activeBpm) {
  const safeBpm = Number(bpm) || state?.settings?.bpm || EXERCISE_DEFAULT_BPM;
  const btn = document.getElementById("moduleBpmBtn");
  if (btn) btn.textContent = formatTempoChipLabel(safeBpm);
  if (state?.settings?.randomBpm) {
    document.getElementById("inlineBpmPopover")?.classList.toggle("is-tempo-words", !isTempoBpmDisplayEnabled());
    return;
  }
  syncTempoPopoverUI("inlineBpmPopover", "inlineBpmSlider", "inlineBpmVal", safeBpm);
}

function syncWarmupTempoUI(bpm = state?.warmup?.bpm) {
  const safeBpm = Number(bpm) || WARMUP_DEFAULT_BPM;
  const btn = document.getElementById("warmupBpmBtn");
  if (btn) btn.textContent = formatTempoChipLabel(safeBpm);
  syncTempoPopoverUI("warmupBpmPopover", "warmupBpmSlider", "warmupBpmVal", safeBpm);
}

function refreshTempoDisplays() {
  syncExerciseTempoUI();
  syncWarmupTempoUI();
  // Längere Pillen-Texte („Tempo: Sehr langsam“) können den Modulkopf umbrechen
  if (state?.currentView === "exercise" && typeof fitExerciseLayout === "function") {
    requestAnimationFrame(() => fitExerciseLayout());
  }
}

function syncTempoDisplaySettingsUI() {
  const on = isTempoBpmDisplayEnabled();
  document.querySelectorAll("[data-tempo-bpm-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(on));
  });
}

function setTempoBpmDisplayPreference(enabled) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.tempoShowBpm = Boolean(enabled);
  state.profile.tempoShowBpmManual = true;
  saveUserProfile(state.profile);
  syncTempoDisplaySettingsUI();
  refreshTempoDisplays();
}

// Beim Einschalten des Entdecker-Modus gilt wieder dessen Standard (nur Worte)
function resetTempoBpmDisplayToModeDefault() {
  if (!state?.profile?.tempoShowBpmManual) return;
  state.profile.tempoShowBpmManual = false;
  saveUserProfile(state.profile);
}

function initTempoDisplayControls() {
  document.querySelectorAll("[data-tempo-bpm-switch]").forEach(btn => {
    btn.addEventListener("click", () => setTempoBpmDisplayPreference(!isTempoBpmDisplayEnabled()));
  });
  syncTempoDisplaySettingsUI();
  refreshTempoDisplays();
}
