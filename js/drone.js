// =====================================================
// WERKZEUG: BORDUN- & STIMMTON-GENERATOR (#viewDrone)
// Kontinuierlicher Stimmton / Bordun mit 12 Grundtönen,
// Oktave 2–5, Schichtung (Grundton, reine Quinte 3:2, Oktave, Voll),
// 4 Klangfarben (Streicher, Tanpura, Orgel, Sinus), Zieltöne (Klavier)
// über dem Bordun, Kammerton-A4-Sync mit dem Tuner und Lautstärke.
// Das Markup steht statisch in index.html; renderDroneView() füllt nur
// die dynamischen Teile, Klicks aktualisieren per syncDroneView().
// =====================================================
"use strict";

const DRONE_OCTAVES = [2, 3, 4, 5];
const DRONE_VOICINGS = ["root", "fifth", "octave", "full"];
const DRONE_TIMBRES = ["strings", "tanpura", "organ", "sine"];
// Zieltöne: Halbtonabstand zum Grundton + Intervall-Kürzel (Stufen-Schreibweise wie im Griffbrett)
const DRONE_TARGETS = [
  { semis: 0, sym: "1" },
  { semis: 1, sym: "♭2" },
  { semis: 2, sym: "2" },
  { semis: 3, sym: "♭3" },
  { semis: 4, sym: "3" },
  { semis: 5, sym: "4" },
  { semis: 6, sym: "♯4" },
  { semis: 7, sym: "5" },
  { semis: 8, sym: "♭6" },
  { semis: 9, sym: "6" },
  { semis: 10, sym: "♭7" },
  { semis: 11, sym: "7" },
  { semis: 12, sym: "8" }
];

let _droneBound = false;

function getDroneState() {
  if (!state.droneState) {
    state.droneState = { pc: 0, octave: 3, voicing: "fifth", timbre: "strings", volume: 0.65 };
  }
  const ds = state.droneState;
  ds.pc = ((parseInt(ds.pc, 10) || 0) % 12 + 12) % 12;
  if (!DRONE_OCTAVES.includes(ds.octave)) ds.octave = 3;
  if (!DRONE_VOICINGS.includes(ds.voicing)) ds.voicing = "fifth";
  if (!DRONE_TIMBRES.includes(ds.timbre)) ds.timbre = "strings";
  if (!Number.isFinite(ds.volume)) ds.volume = 0.65;
  ds.volume = Math.max(0.1, Math.min(1, ds.volume));
  return ds;
}

function droneText(key, fallback) {
  const txt = typeof getStaticI18nText === "function" ? getStaticI18nText(key) : null;
  return txt || fallback;
}

function getDroneA4Hz() {
  if (typeof getTunerPrefs === "function") {
    const prefs = getTunerPrefs();
    if (prefs && Number.isFinite(prefs.a4)) return prefs.a4;
  }
  return 440;
}

function isDroneRunning() {
  return typeof audioEngine !== "undefined" && Boolean(audioEngine.isDroneGeneratorRunning?.());
}

// Bevorzugte Vorzeichen wie im Griffbrett-Grundtonraster (Es, As, B statt Dis, Gis, Ais)
function getDronePreferFlat(pc) {
  return [3, 8, 10].includes(((pc % 12) + 12) % 12);
}

function formatDronePitchClass(pc, preferFlat = getDronePreferFlat(pc)) {
  if (typeof formatFreeplayPitchClass === "function") return formatFreeplayPitchClass(pc, preferFlat);
  return ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"][((pc % 12) + 12) % 12];
}

function computeDroneFrequencyHz(pc, octave, a4Hz = 440) {
  const safePc = ((pc % 12) + 12) % 12;
  const safeOct = Number.isFinite(octave) ? octave : 3;
  const safeA4 = Number.isFinite(a4Hz) && a4Hz > 200 ? a4Hz : 440;
  const midi = (safeOct + 1) * 12 + safePc;
  return safeA4 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Klingende Töne der Schichtung: Grundton, reine Quinte (3:2) und Oktave (2:1)
 * mit Namen (Oktavlage) und Frequenz.
 */
function getDroneVoicingReadout(pc, octave, voicing, a4Hz = 440) {
  const baseHz = computeDroneFrequencyHz(pc, octave, a4Hz);
  const preferFlat = getDronePreferFlat(pc);
  const rootName = `${formatDronePitchClass(pc, preferFlat)}${octave}`;
  const fifthPc = (pc + 7) % 12;
  const fifthOct = pc + 7 >= 12 ? octave + 1 : octave;
  const items = [{ label: rootName, hz: baseHz, tag: "1" }];
  if (voicing === "fifth" || voicing === "full") {
    items.push({ label: `${formatDronePitchClass(fifthPc, preferFlat)}${fifthOct}`, hz: baseHz * 1.5, tag: "5" });
  }
  if (voicing === "octave" || voicing === "full") {
    items.push({ label: `${formatDronePitchClass(pc, preferFlat)}${octave + 1}`, hz: baseHz * 2.0, tag: "8" });
  }
  return { baseHz, rootName, items };
}

function formatDroneHz(hz) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const rounded = hz.toFixed(1);
  return ["en", "ja", "ko"].includes(lang) ? `${rounded} Hz` : `${rounded.replace(".", ",")} Hz`;
}

function getDroneVoicingOptions() {
  return [
    { id: "root", main: "1", sub: droneText("drone.voicingRoot", "Grundton") },
    { id: "fifth", main: "1 + 5", sub: droneText("drone.voicingFifth", "Reine Quinte") },
    { id: "octave", main: "1 + 8", sub: droneText("drone.voicingOctave", "Oktave") },
    { id: "full", main: "1 + 5 + 8", sub: droneText("drone.voicingFull", "Voll") }
  ];
}

function getDroneTimbreOptions() {
  return [
    { id: "strings", label: droneText("drone.timbreStrings", "Streicher") },
    { id: "tanpura", label: droneText("drone.timbreTanpura", "Tanpura") },
    { id: "organ", label: droneText("drone.timbreOrgan", "Orgel") },
    { id: "sine", label: droneText("drone.timbreSine", "Sinus") }
  ];
}

function restartDroneWithCurrentState() {
  if (typeof prepareAudioNonBlocking === "function") {
    prepareAudioNonBlocking();
  }
  const ds = getDroneState();
  const baseHz = computeDroneFrequencyHz(ds.pc, ds.octave, getDroneA4Hz());
  if (typeof audioEngine !== "undefined" && typeof audioEngine.startDroneGenerator === "function") {
    audioEngine.startDroneGenerator({
      baseHz,
      voicing: ds.voicing,
      timbre: ds.timbre,
      volume: ds.volume
    });
  }
  if (typeof markSessionActivity === "function") markSessionActivity();
}

// Läuft der Bordun, wird er mit den neuen Einstellungen weich neu gestartet
function applyDroneChange() {
  if (isDroneRunning()) restartDroneWithCurrentState();
  syncDroneView();
}

function toggleDronePlayback() {
  if (isDroneRunning()) {
    audioEngine.stopDroneGenerator(0.18);
  } else {
    restartDroneWithCurrentState();
  }
  syncDroneView();
}

function stopDroneSession() {
  if (typeof audioEngine !== "undefined" && typeof audioEngine.stopDroneGenerator === "function") {
    audioEngine.stopDroneGenerator(0.12);
  }
  if (state?.currentView === "drone") {
    syncDroneView();
  }
}

function stepDroneA4Hz(delta) {
  const minHz = typeof TUNER_A4_MIN === "number" ? TUNER_A4_MIN : 415;
  const maxHz = typeof TUNER_A4_MAX === "number" ? TUNER_A4_MAX : 466;
  const next = Math.max(minHz, Math.min(maxHz, getDroneA4Hz() + delta));
  if (typeof setTunerPrefs === "function") {
    setTunerPrefs({ a4: next });
  }
  applyDroneChange();
}

function stepDroneOctave(delta) {
  const ds = getDroneState();
  const idx = DRONE_OCTAVES.indexOf(ds.octave) + delta;
  if (idx < 0 || idx >= DRONE_OCTAVES.length) return;
  ds.octave = DRONE_OCTAVES[idx];
  applyDroneChange();
}

/**
 * Spielt einen Zielton (Klavier) über dem Bordun. Tiefe Borduns (bis G3) bekommen
 * die Zieltöne eine Oktave höher, damit sie gut hörbar und singbar bleiben.
 */
function playDroneTargetTone(semis) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  const ds = getDroneState();
  const rootMidi = (ds.octave + 1) * 12 + ds.pc;
  const baseMidi = rootMidi < 55 ? rootMidi + 12 : rootMidi;
  const midi = baseMidi + semis;
  const noteName = typeof midiToNote === "function" ? midiToNote(midi) : null;
  if (!noteName || typeof audioEngine === "undefined") return;
  if (typeof audioEngine.playInstrumentSample === "function") {
    audioEngine.playInstrumentSample("piano", [noteName], 1.6, 0, 0.95);
  }
  if (typeof markSessionActivity === "function") markSessionActivity();
}

function renderDroneRootGrid() {
  const host = document.getElementById("droneRootGrid");
  if (!host) return;
  const ds = getDroneState();
  host.innerHTML = Array.from({ length: 12 }, (_, pc) => {
    const active = pc === ds.pc;
    return `<button type="button" class="fb-root-btn${active ? " active" : ""}" aria-pressed="${active}" data-drone-pc="${pc}">${escapeHtml(formatDronePitchClass(pc))}</button>`;
  }).join("");
}

function renderDroneOptionGrids() {
  const ds = getDroneState();
  const voicingHost = document.getElementById("droneVoicingGrid");
  if (voicingHost) {
    voicingHost.innerHTML = getDroneVoicingOptions().map(opt => {
      const active = opt.id === ds.voicing;
      return `
        <button type="button" class="opt-btn opt-btn-stacked drone-opt-btn${active ? " active" : ""}" aria-pressed="${active}" data-drone-voicing="${opt.id}">
          <span class="opt-btn-line-main" dir="ltr">${escapeHtml(opt.main)}</span>
          <span class="opt-btn-line-sub">${escapeHtml(opt.sub)}</span>
        </button>`;
    }).join("");
  }
  const timbreHost = document.getElementById("droneTimbreGrid");
  if (timbreHost) {
    timbreHost.innerHTML = getDroneTimbreOptions().map(opt => {
      const active = opt.id === ds.timbre;
      return `<button type="button" class="opt-btn drone-opt-btn${active ? " active" : ""}" aria-pressed="${active}" data-drone-timbre="${opt.id}">${escapeHtml(opt.label)}</button>`;
    }).join("");
  }
}

function renderDroneTargetGrid() {
  const host = document.getElementById("droneTargetGrid");
  if (!host) return;
  const ds = getDroneState();
  host.innerHTML = DRONE_TARGETS.map(t => {
    // Die Stufe bestimmt den Stammton: 3 über Fis ist Ais, ♭3 über As ist Ces
    const note = withAccidentalSigns(spellMidiOnLetter(ds.pc + t.semis, FREEPLAY_ROOT_LETTERS[ds.pc] + getRoleDegree(t.sym) - 1));
    const isAnchor = t.semis === 0 || t.semis === 7 || t.semis === 12;
    return `
      <button type="button" class="drone-target-btn${isAnchor ? " is-anchor" : ""}" data-drone-target="${t.semis}">
        <span class="drone-target-sym">${escapeHtml(t.sym)}</span>
        <span class="drone-target-note">${escapeHtml(note)}</span>
      </button>`;
  }).join("");
}

/** Aktualisiert Anzeige & Zustände, ohne das Markup neu aufzubauen (Ringe laufen weiter). */
function syncDroneView() {
  const ds = getDroneState();
  const a4Hz = getDroneA4Hz();
  const running = isDroneRunning();
  const readout = getDroneVoicingReadout(ds.pc, ds.octave, ds.voicing, a4Hz);
  const voicing = getDroneVoicingOptions().find(o => o.id === ds.voicing);
  const timbre = getDroneTimbreOptions().find(o => o.id === ds.timbre);

  const heroCard = document.getElementById("droneHeroCard");
  heroCard?.classList.toggle("is-playing", running);
  document.getElementById("droneRings")?.classList.toggle("is-playing", running);

  const badge = document.getElementById("droneStatusBadge");
  if (badge) {
    badge.textContent = running ? droneText("drone.statusPlaying", "Klingt") : droneText("drone.statusReady", "Bereit");
    badge.className = `k-card-tag ${running ? "tag-peach" : "tag-sage"}`;
  }

  const titleEl = document.getElementById("droneNoteTitle");
  if (titleEl) titleEl.textContent = readout.rootName;
  const subEl = document.getElementById("droneNoteSub");
  if (subEl) subEl.textContent = `${voicing?.sub || ""} · ${timbre?.label || ""}`;

  const freqRow = document.getElementById("droneFreqRow");
  if (freqRow) {
    freqRow.innerHTML = readout.items.map(item => `
      <span class="freeplay-note-pill drone-freq-pill${item.tag === "1" ? " is-root" : ""}">
        <span>${escapeHtml(item.label)}</span>
        <span class="freeplay-note-pill-role">${escapeHtml(formatDroneHz(item.hz))}${item.tag === "5" ? " · 3:2" : ""}</span>
      </span>
    `).join("");
  }

  const toggleBtn = document.getElementById("droneToggleBtn");
  if (toggleBtn) {
    const label = running
      ? droneText("drone.stopBtn", "■ Bordun stoppen")
      : droneText("drone.startBtn", "▶ Bordun starten");
    if (typeof setDockActionButtonContent === "function") {
      setDockActionButtonContent(toggleBtn, label);
    } else {
      toggleBtn.textContent = label;
    }
    toggleBtn.classList.toggle("is-playing", running);
    toggleBtn.setAttribute("aria-pressed", String(running));
  }

  const octLabel = document.getElementById("droneOctLabel");
  if (octLabel) octLabel.textContent = readout.rootName;
  const octDown = document.getElementById("droneOctDownBtn");
  const octUp = document.getElementById("droneOctUpBtn");
  if (octDown) octDown.disabled = ds.octave <= DRONE_OCTAVES[0];
  if (octUp) octUp.disabled = ds.octave >= DRONE_OCTAVES[DRONE_OCTAVES.length - 1];

  document.querySelectorAll("#droneRootGrid [data-drone-pc]").forEach(btn => {
    const active = Number(btn.dataset.dronePc) === ds.pc;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("#droneVoicingGrid [data-drone-voicing]").forEach(btn => {
    const active = btn.dataset.droneVoicing === ds.voicing;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("#droneTimbreGrid [data-drone-timbre]").forEach(btn => {
    const active = btn.dataset.droneTimbre === ds.timbre;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  renderDroneTargetGrid();

  const a4Val = document.getElementById("droneA4Val");
  if (a4Val) a4Val.textContent = `A = ${a4Hz} Hz`;
  const a4Down = document.getElementById("droneA4DownBtn");
  const a4Up = document.getElementById("droneA4UpBtn");
  if (a4Down) a4Down.disabled = a4Hz <= (typeof TUNER_A4_MIN === "number" ? TUNER_A4_MIN : 415);
  if (a4Up) a4Up.disabled = a4Hz >= (typeof TUNER_A4_MAX === "number" ? TUNER_A4_MAX : 466);

  const volPct = Math.round(ds.volume * 100);
  const slider = document.getElementById("droneVolumeSlider");
  if (slider && Number(slider.value) !== volPct) slider.value = String(volPct);
  const volVal = document.getElementById("droneVolumeVal");
  if (volVal) volVal.textContent = `${volPct}%`;
}

function renderDroneView() {
  if (!document.getElementById("viewDrone")) return;
  initDroneEventListeners();
  renderDroneRootGrid();
  renderDroneOptionGrids();
  syncDroneView();
}

function initDroneEventListeners() {
  if (_droneBound) return;
  const view = document.getElementById("viewDrone");
  if (!view) return;
  _droneBound = true;

  document.getElementById("droneToggleBtn")?.addEventListener("click", toggleDronePlayback);
  document.getElementById("droneA4DownBtn")?.addEventListener("click", () => stepDroneA4Hz(-1));
  document.getElementById("droneA4UpBtn")?.addEventListener("click", () => stepDroneA4Hz(1));
  document.getElementById("droneOctDownBtn")?.addEventListener("click", () => stepDroneOctave(-1));
  document.getElementById("droneOctUpBtn")?.addEventListener("click", () => stepDroneOctave(1));

  // Delegation: Raster werden bei Sprachwechsel neu aufgebaut
  view.addEventListener("click", (e) => {
    const ds = getDroneState();
    const pcBtn = e.target.closest("[data-drone-pc]");
    if (pcBtn) {
      const nextPc = Number(pcBtn.dataset.dronePc);
      if (ds.pc !== nextPc) {
        ds.pc = nextPc;
        applyDroneChange();
      }
      return;
    }
    const voicingBtn = e.target.closest("[data-drone-voicing]");
    if (voicingBtn) {
      if (ds.voicing !== voicingBtn.dataset.droneVoicing) {
        ds.voicing = voicingBtn.dataset.droneVoicing;
        applyDroneChange();
      }
      return;
    }
    const timbreBtn = e.target.closest("[data-drone-timbre]");
    if (timbreBtn) {
      if (ds.timbre !== timbreBtn.dataset.droneTimbre) {
        ds.timbre = timbreBtn.dataset.droneTimbre;
        applyDroneChange();
      }
      return;
    }
    const targetBtn = e.target.closest("[data-drone-target]");
    if (targetBtn) {
      playDroneTargetTone(Number(targetBtn.dataset.droneTarget) || 0);
    }
  });

  const slider = document.getElementById("droneVolumeSlider");
  slider?.addEventListener("input", () => {
    const ds = getDroneState();
    const pct = Math.max(10, Math.min(100, parseInt(slider.value, 10) || 65));
    ds.volume = pct / 100;
    const volVal = document.getElementById("droneVolumeVal");
    if (volVal) volVal.textContent = `${pct}%`;
    if (isDroneRunning()) audioEngine.setDroneGeneratorVolume(ds.volume);
  });
}

function openDroneView(returnView = "tools") {
  state.droneReturnView = returnView;
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    try { audioEngine.prefetchStem("piano"); } catch (_) {}
  }
  switchView("drone");
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("drone", {
    order: 150,
    stop: () => stopDroneSession(),
    isActive: () => Boolean(
      typeof audioEngine !== "undefined" &&
      typeof audioEngine?.isDroneGeneratorRunning === "function" &&
      audioEngine.isDroneGeneratorRunning()
    )
  });
}
