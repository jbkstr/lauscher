// Hörbeispiele in Wissen: Formteile, Epochen, Produktion, Harmonien, Quintenzirkel. Verbindet alle Hörknöpfe
"use strict";

// Kurze Formmodelle in C-Dur. Jede Zeile füllt zwei 2/4-Takte.
// Pro Ton stehen Tonhöhe, Länge in Achteln und ggf. der Basston.
const FORM_PART_EIGHTH_MS = 300;
const FORM_PART_NOTES = {
  A: [["C4", 1, "C3"], ["E4", 1], ["G4", 2], ["E4", 2, "G2"], ["C4", 2]],
  B: [["D5", 2, "G2"], ["B4", 2], ["G4", 4, "G2"]],
  // Schließt das zweiteilige Stück auf der Tonika. Das andere B bleibt auf der Dominante offen.
  "B:end": [["E5", 2, "C3"], ["D5", 2, "G2"], ["C5", 4, "C3"]],
  C: [["A3", 1, "F2"], ["A3", 1], ["A3", 1], ["C4", 1], ["F4", 2, "F2"], ["D4", 2, "G2"]],
  D: [["E4", 1, "C3"], ["F4", 1], ["G4", 1], ["A4", 1], ["B4", 2, "G2"], ["C5", 2, "C3"]],
  "A′": [["C4", 2, "C3"], ["E4", 1], ["G4", 1], ["E4", 1, "G2"], ["C4", 3]],
  "A″": [["C4", 1, "C3"], ["D4", 1], ["E4", 1], ["G4", 1], ["E4", 1, "G2"], ["D4", 1], ["C4", 2]],
  // Sonatenform: Die Überleitungen beginnen gleich, der Seitensatz ist nur transponiert.
  "1": [["G4", 1, "C3"], ["G4", 1], ["C5", 2], ["B4", 1, "G2"], ["D5", 1], ["C5", 2, "C3"]],
  "→:G": [["E5", 1, "C3"], ["D5", 1], ["C5", 2], ["A4", 1, "D3"], ["F#4", 1], ["D4", 2]],
  "→:C": [["E5", 1, "C3"], ["D5", 1], ["C5", 2], ["D5", 1, "G2"], ["B4", 1], ["G4", 2]],
  "2:G": [["D5", 3, "G2"], ["B4", 1], ["A4", 2, "D3"], ["G4", 2, "G2"]],
  "2:C": [["G4", 3, "C3"], ["E4", 1], ["D4", 2, "G2"], ["C4", 2, "C3"]],
  "1′:Am": [["E4", 1, "A2"], ["E4", 1], ["A4", 2], ["G#4", 1, "E2"], ["B4", 1], ["A4", 2, "A2"]],
  "1′:Dm": [["A4", 1, "D3"], ["A4", 1], ["D5", 2], ["D5", 1, "G2"], ["D5", 1], ["B4", 2]]
};

function buildMusicalFormSteps(parts) {
  const steps = [];
  let ms = 0;
  for (const part of parts) {
    for (const [note, eighths, bass] of FORM_PART_NOTES[part]) {
      const length = eighths * FORM_PART_EIGHTH_MS;
      steps.push({ ms, notes: [note], dur: (length - 35) / 1000, bass });
      ms += length;
    }
  }
  return steps;
}

// Zwölftaktiger Blues in C. Jeder Takt hat zwei Schläge, die Achtel sind geshuffelt (2 : 1).
const BLUES_BAR_MS = 4 * FORM_PART_EIGHTH_MS;
const BLUES_CHORDS = { I: ["C3", "E3", "Bb3"], IV: ["F2", "Eb3", "A3"], V: ["G2", "F3", "B3"] };
// Tonhöhe, Beginn innerhalb der Zeile und Länge in ms. Zeile 1 und 2 sind gleich, Zeile 3 antwortet.
const BLUES_CALL = [["G4", 0, 400], ["Bb4", 400, 200], ["C5", 600, 600], ["Eb5", 1200, 400], ["C5", 1600, 200], ["Bb4", 1800, 600], ["G4", 2400, 1200]];
const BLUES_ANSWER = [["D5", 0, 400], ["C5", 400, 200], ["B4", 600, 600], ["C5", 1200, 400], ["A4", 1600, 200], ["F4", 1800, 600], ["Eb4", 2400, 200], ["E4", 2600, 400], ["G4", 3000, 600], ["C4", 3600, 1200]];

function buildBluesFormSteps() {
  const steps = [];
  BLUES_FORM_BARS.forEach((chord, i) => {
    const [bass, ...notes] = BLUES_CHORDS[chord];
    const ms = i * BLUES_BAR_MS;
    steps.push({ ms, notes, dur: 0.5, bass, velocity: 0.45, legato: false });
    steps.push({ ms: ms + BLUES_BAR_MS / 2, notes, dur: 0.25, velocity: 0.38, legato: false });
  });
  [BLUES_CALL, BLUES_CALL, BLUES_ANSWER].forEach((line, i) => {
    for (const [note, ms, length] of line) {
      steps.push({ ms: i * 4 * BLUES_BAR_MS + ms, notes: [note], dur: (length - 35) / 1000 });
    }
  });
  return steps.sort((a, b) => a.ms - b.ms);
}

// Eigene Hörskizzen, keine Ausschnitte der im Artikel empfohlenen Werke.
function buildMusicHistorySteps(period) {
  const steps = [];
  function add(ms, notes, lengthMs, velocity = 0.8) {
    steps.push({ ms, notes: notes.split(" "), dur: lengthMs / 1000, velocity, legato: false });
  }
  if (period === "medieval" || period === "renaissance") {
    // Dieselbe Linie erst frei, dann in zwei zeitversetzten Stimmen.
    const line = ["D", "E", "F", "E", "D", "C", "D"];
    if (period === "medieval") {
      const lengths = [720, 340, 580, 280, 390, 510, 1050];
      let ms = 0;
      line.forEach((note, i) => {
        add(ms, note + "5", lengths[i] - 25);
        ms += lengths[i];
      });
    } else {
      line.forEach((note, i) => {
        add(i * 480, note + "5", i === 6 ? 1400 : 465);
        add((i + 2) * 480, note + "4", i === 6 ? 920 : 465);
      });
    }
  } else if (period === "baroque") {
    // Sequenz über einer absteigenden Basslinie.
    ["A4 C5 B4 A4", "G4 B4 A4 G4", "F4 A4 G4 F4", "E4 G#4 F4 E4"].forEach((group, i) => {
      add(i * 920, ["A3", "G3", "F3", "E3"][i], 875);
      group.split(" ").forEach((note, j) => add(i * 920 + j * 230, note, 195));
    });
    add(3680, "A3 C4 E4 A4", 850);
  } else if (period === "classical") {
    // Zwei Phrasen mit Alberti-Bass, Halbschluss und Ganzschluss.
    ["C3 G3 E3 G3", "G2 D3 B2 D3", "C3 G3 E3 G3", "G2 D3 B2 D3"].forEach((group, i) => {
      group.split(" ").forEach((note, j) => add(i * 1200 + j * 300, note, 245, 0.52));
    });
    for (const ms of [0, 2400]) {
      add(ms, "E4", 285);
      add(ms + 300, "F4", 285);
      add(ms + 600, "G4", 540);
      add(ms + 1200, "D4", ms === 0 ? 880 : 550);
    }
    add(4200, "B3", 550);
    add(4800, "C3 E3 G3 C4", 950);
  } else if (period === "romantic") {
    // Chromatische Oberstimme über gebrochenen Akkorden, zum Schluss langsamer.
    const melody = ["C5", "B4", "A#4", "A4", "G#4", "A4"];
    const harmony = ["C3 G3 E4", "G2 D3 G3", "C3 E3 G3", "F2 C3 F3", "E2 B2 D3", "A2 E3 C4"];
    let ms = 0;
    melody.forEach((note, i) => {
      const beat = [880, 810, 790, 890, 1080, 1400][i];
      add(ms, note, beat - 15);
      harmony[i].split(" ").forEach((tone, j) => add(ms + j * beat / 3, tone, beat * (1 - j / 3), 0.5));
      ms += beat;
    });
  } else if (period === "modern") {
    // Acht gleich lange Pulse, durch Akzente in 3 + 3 + 2 gruppiert.
    for (let i = 0; i < 16; i++) {
      const accent = [0, 3, 6].includes(i % 8);
      add(i * 270, accent ? "D3 E4 F4 B4" : "E4 F4 B4", 155, accent ? 1 : 0.38);
    }
  } else if (period === "contemporary") {
    // Konstanter Puls, in jedem Durchlauf kommt ein Ton hinzu.
    const pattern = ["D4", "A4", "E4", "F4", "C5", "G4"];
    for (let size = 3; size <= pattern.length; size++) {
      pattern.slice(0, size).forEach((note, i) => add(((size - 3) * 6 + i) * 240, note, 205));
    }
  }
  return steps.sort((a, b) => a.ms - b.ms);
}

// Kurze Besetzungs- und Taktvergleiche mit den Klängen der Instrumentenkunde.
function buildMusicalGenreSteps(genre) {
  const steps = [];
  function add(ms, instrument, notes, lengthMs, gain = 0.76) {
    steps.push({ ms, instrument, notes: notes.split(" "), dur: lengthMs / 1000, gain });
  }
  function motif(ms, instrument, notes, gain) {
    notes.forEach((note, i) => add(ms + i * 400, instrument, note, i === 2 ? 750 : 365, gain));
  }
  if (genre === "sonata") {
    motif(0, "violin", ["C5", "E5", "G5"]);
    motif(1600, "piano", ["G4", "D4", "C4"]);
    add(3200, "violin", "E5", 980);
    add(3200, "piano", "C3 G3 C4", 980);
  } else if (genre === "quartet") {
    // Die vier Stimmen setzen einzeln ein und schließen gemeinsam.
    const parts = [
      ["cello", "C3", "G2", "C3"], ["viola", "E3", "D3", "E3"],
      ["violin", "G3", "B3", "C4"], ["violin", "C5", "D5", "E5"]
    ];
    parts.forEach(([instrument, first, second, last], i) => {
      add(i * 500, instrument, first, 2330 - i * 500, 0.59);
      add(2400, instrument, second, 730, 0.59);
      add(3200, instrument, last, 1100, 0.59);
    });
  } else if (genre === "symphony" || genre === "concerto") {
    // Derselbe Orchesterruf, einmal mit Blech-, einmal mit Klavierantwort.
    motif(0, "strings", ["C4", "E4", "G4"]);
    add(0, "brass", "C3 G3", 1480, 0.48);
    if (genre === "symphony") {
      motif(1600, "brass", ["G4", "F4", "D4"]);
      add(1600, "strings", "G2 D3 B3", 1480, 0.58);
    } else {
      ["G5", "F5", "E5", "D5", "B4", "G4", "D5", "B4"].forEach((note, i) => {
        add(1600 + i * 200, "piano", note, 185);
      });
    }
    add(3200, "strings", "C3 G3 E4", 1100, 0.62);
    add(3200, "brass", "C4 G4 C5", 1100, 0.56);
  } else if (genre === "march" || genre === "waltz") {
    const beats = genre === "march" ? 2 : 3;
    ["C4", "E4", "D4", "C4"].forEach((note, bar) => {
      const start = bar * beats * 420;
      add(start, "piano", note, beats * 420 - 90);
      add(start, "piano", bar === 2 ? "G2" : "C3", 330);
      for (let beat = 1; beat < beats; beat++) {
        add(start + beat * 420, "piano", bar === 2 ? "G3 B3" : "E3 G3", 220, 0.48);
      }
    });
  } else if (genre === "lied") {
    motif(0, "choir", ["E4", "F4", "G4"]);
    add(0, "piano", "C3 G3", 775, 0.47);
    add(800, "piano", "C3 E3", 775, 0.47);
    motif(1600, "piano", ["E4", "F4", "G4"]);
    add(3200, "choir", "C4", 1050);
    add(3200, "piano", "C3 E3 G3", 1050, 0.52);
  } else if (genre === "mass") {
    ["C3 G3 E4 C5", "F3 A3 F4 C5", "G3 B3 D4 B4", "C3 G3 E4 C5"].forEach((chord, i) => {
      add(i * 960, "choir", chord, i === 3 ? 1400 : 910);
    });
  }
  return steps.sort((a, b) => a.ms - b.ms);
}

// Große Terz im Song: dieselbe Flötenstimme solo, mit Klavier und zum Weitersingen.
function buildSongIntervalSteps(variant) {
  const melody = [
    ["E4", 0, 480], ["D4", 500, 230], ["C4", 750, 230], ["E4", 1000, 720],
    ["F4", 1750, 230], ["D4", 2000, 480], ["C4", 2500, 1050]
  ];
  const flute = ([note, ms, length]) => ({ instrument: "flute", notes: [note], ms, dur: length / 1000 });
  if (variant === "pair") return [flute(["C4", 0, 560]), flute(["E4", 600, 720])];
  if (variant === "prompt") return melody.slice(0, 3).map(flute);
  if (variant === "solo") return melody.map(flute);
  if (variant === "song") {
    const chords = [
      { ms: 0, notes: ["C3", "G3", "E4"], dur: 0.92 },
      { ms: 1000, notes: ["A2", "E3", "C4"], dur: 0.92 },
      { ms: 2000, notes: ["G2", "F3", "B3"], dur: 0.45 },
      { ms: 2500, notes: ["C3", "E3", "G3"], dur: 1.1 }
    ];
    return melody.map(flute).concat(chords.map(chord => ({ ...chord, instrument: "piano", gain: 0.38 })))
      .sort((a, b) => a.ms - b.ms);
  }
  if (variant !== "a" && variant !== "b") return [];
  // Im Hörtest ändert sich nur der dritte Ton.
  const target = variant === "a" ? "Ab4" : "A4";
  return [["G4", 0, 400], ["F4", 420, 400], [target, 840, 610],
    ["G4", 1470, 190], ["F4", 1680, 800]].map(flute);
}

// Die beiden D-Schlüsse unterscheiden sich nur in der Terz des Klaviers.
function buildFindingKeySteps(variant) {
  const second = variant.startsWith("second-");
  const chords = second
    ? [["A2", "E3", "C4"], ["D3", "A3", "F4"], ["E3", "D4", "G#4"]]
    : [["D3", "A3", "F#4"], ["G2", "D3", "B3"], ["A2", "G3", "C#4"]];
  const melody = second ? ["E5", "C5", "A4", "F4", "G#4"] : ["A4", "F#4", "G4", "B4", "E4"];
  const steps = chords.map((notes, i) => ({
    instrument: "piano", ms: i * 1000, notes, dur: 0.96, gain: 0.55
  }));
  melody.forEach((note, i) => steps.push({
    instrument: "flute", ms: i * 500, notes: [note], dur: i === 4 ? 0.9 : 0.46, gain: 0.65
  }));
  if (!variant.endsWith("-open")) {
    const notes = second ? ["A2", "E3", "C4"] : ["D3", "A3", variant === "first-major" ? "F#4" : "F4"];
    steps.push({ instrument: "piano", ms: 3000, notes, dur: 1.5, gain: 0.55 },
      { instrument: "flute", ms: 3000, notes: [second ? "A4" : "D4"], dur: 1.3, gain: 0.65 });
  }
  return steps.sort((a, b) => a.ms - b.ms);
}

// Hörbeispiele für den Kodály-Artikel: Ruf So–Mi, Pentatonik, Dur-Tonleiter und relatives Motiv.
function buildKodalyDemoSteps(variant) {
  if (variant === "somi") {
    return [
      { ms: 0, notes: ["G4"], dur: 0.56 },
      { ms: 580, notes: ["E4"], dur: 0.9 }
    ];
  }
  if (variant === "solasomi") {
    return [
      { ms: 0, notes: ["G4"], dur: 0.44 },
      { ms: 460, notes: ["A4"], dur: 0.44 },
      { ms: 920, notes: ["G4"], dur: 0.44 },
      { ms: 1380, notes: ["E4"], dur: 0.9 }
    ];
  }
  if (variant === "pentatonic") {
    const notes = ["C4", "D4", "E4", "G4", "A4", "C5"];
    return notes.map((note, i) => ({
      ms: i * 440,
      notes: [note],
      dur: i === notes.length - 1 ? 0.95 : 0.42,
      bass: (i === 0 || i === notes.length - 1) ? "C3" : null
    }));
  }
  if (variant === "major") {
    const notes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
    return notes.map((note, i) => ({
      ms: i * 380,
      notes: [note],
      dur: i === notes.length - 1 ? 0.95 : 0.36,
      bass: (i === 0 || i === notes.length - 1) ? "C3" : null
    }));
  }
  if (variant === "rel-c" || variant === "rel-f") {
    const isF = variant === "rel-f";
    const chord = isF ? ["F3", "A3", "C4"] : ["C3", "E3", "G3"];
    const bass = isF ? "F2" : "C3";
    const motif = isF
      ? ["F4", "A4", "C5", "D5", "C5", "A4", "F4"]
      : ["C4", "E4", "G4", "A4", "G4", "E4", "C4"];
    const steps = [{ ms: 0, notes: chord, dur: 0.85, bass, mode: "cadence" }];
    motif.forEach((note, i) => {
      steps.push({
        ms: 1050 + i * 380,
        notes: [note],
        dur: i === motif.length - 1 ? 0.95 : 0.36
      });
    });
    return steps;
  }
  return [];
}

// Vier Einsen pro Hörversuch. Der Einstieg verschiebt nur den Ausschnitt, nicht den Takt.
function buildDownbeatDemo(secondGroove, counted) {
  const beatMs = 600;
  const offset = secondGroove ? 2 : 1;
  const beats = 4 * 4 - offset + 1;
  const drums = [];
  const piano = [];
  for (let i = 0; i < beats; i++) {
    const ms = i * beatMs;
    const beat = (i + offset) % 4 + 1;
    drums.push([ms, "hat", 0.46]);
    if (beat === 1) {
      piano.push({ ms, instrument: "piano", notes: ["C3", "G3", "E4"], dur: 0.55, gain: 0.85 });
      if (!secondGroove) drums.push([ms, "kick", 0.88]);
      if (counted) drums.push([ms, "wood_accent", 0.95]);
    } else if (beat === 3) {
      drums.push([ms, "kick", 0.8], [ms + beatMs / 2, "kick", 0.62]);
    } else {
      drums.push([ms, "snare", 0.77]);
    }
  }
  return { drums, piano, beatMs, offset, durationMs: beats * beatMs };
}

// Drei Oktavlagen im festen Frequenzfenster. Am Rand ist die ausgetauschte Stimme stumm.
function buildShepardDemo(kind) {
  const layer = ["low", "middle", "high"].indexOf(kind);
  const rounds = kind === "up" || kind === "down" ? 3 : 1;
  const steps = kind === "ends" ? [0, 12] : Array.from({ length: 12 * rounds + 1 }, (_, i) => i);
  const stepMs = kind === "ends" ? 850 : rounds === 3 ? 290 : 400;
  const frames = steps.map(i => {
    const position = i === rounds * 12 ? 12 : i % 12;
    const semitone = (kind === "down" ? 12 - position : position) - 6;
    return [-12, 0, 12].map(offset => {
      const distance = semitone + offset;
      const weight = (1 + Math.cos(Math.PI * distance / 18)) / 2;
      return { hz: 440 * 2 ** (distance / 12), weight };
    }).filter((_, index) => layer < 0 || index === layer);
  });
  return { frames, stepMs };
}

function followKnowledgeDemo(btn, currentId, baseAt, durationMs, partMs = 8 * FORM_PART_EIGHTH_MS, loopOffset = null) {
  const chips = btn.querySelectorAll(".form-part");
  const disclosure = btn.closest("details");
  const action = btn.querySelector(".demo-action");
  action.textContent = tr("Stopp", "Stop");
  btn.classList.add("is-playing");
  let last = -1;
  function update() {
    if (!btn.isConnected) return;
    if (disclosure && !disclosure.open && currentId === audioEngine.playbackId) audioEngine.stopPlayback();
    const elapsedMs = (getAudibleAudioClockSec() - baseAt) * 1000;
    const part = Math.floor(elapsedMs / partMs);
    const index = loopOffset !== null && chips.length && part >= 0
      ? (part + loopOffset) % chips.length : part;
    if (currentId !== audioEngine.playbackId || elapsedMs >= durationMs) {
      chips[last]?.classList.remove("is-current");
      btn.classList.remove("is-playing");
      action.textContent = tr("Abspielen", "Play");
      return;
    }
    if (chips.length && index !== last) {
      chips[last]?.classList.remove("is-current");
      chips[index]?.classList.add("is-current");
      last = index;
    }
    requestAnimationFrame(update);
  }
  update();
}

function bindKnowledgeProductionAudioButtons(rootEl) {
  // Rosa Rauschen erst neutral, dann mit EQ-Anhebung im Band (wie im Produktions-Training)
  rootEl.querySelectorAll("[data-play-eq-noise]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const freqHz = Number(btn.dataset.playEqNoise);
      if (!Number.isFinite(freqHz) || freqHz <= 0) return;
      audioEngine.playProductionNoiseEQ({
        mode: "ab-switch",
        freqHz,
        q: 1.6,
        gainDb: 10,
        flatDurationSec: 1.2,
        boostDurationSec: 2.0
      });
    });
  });

  // Reiner Sinus-Referenzton für ein Frequenzband im Wissensmodul Produktion
  rootEl.querySelectorAll("[data-play-prod-tone]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const freqHz = Number(btn.dataset.playProdTone);
      if (!Number.isFinite(freqHz) || freqHz <= 0) return;
      audioEngine.playProductionTone(freqHz, 1.3);
    });
  });

  // EQ-Filter-Demos im Rosa Rauschen (Low-Cut, High-Cut, Breiter/Schmaler Q, Cut vs. Boost)
  rootEl.querySelectorAll("[data-play-prod-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playProdFilter;
      if (kind === "lowcut") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "highpass", freqHz: 380, flatDurationSec: 1.15, boostDurationSec: 1.95 });
      } else if (kind === "highcut") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "lowpass", freqHz: 1150, flatDurationSec: 1.15, boostDurationSec: 1.95 });
      } else if (kind === "wide-q") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "peaking", freqHz: 1000, q: 0.75, gainDb: 9.5, flatDurationSec: 1.0, boostDurationSec: 1.85 });
      } else if (kind === "narrow-q") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "peaking", freqHz: 1000, q: 4.6, gainDb: 10.5, flatDurationSec: 1.0, boostDurationSec: 1.85 });
      } else if (kind === "cut-mid") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "peaking", freqHz: 500, q: 1.5, gainDb: -11, flatDurationSec: 1.05, boostDurationSec: 1.95 });
      }
    });
  });

  // Intonations-Hörbeispiele im Wissensmodul Intonation (exakte Frequenzen ohne Chorus)
  rootEl.querySelectorAll("[data-play-intonation-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playIntonationDemo;
      const currentId = audioEngine.playbackId;
      // Bezugs-Grundton C3 nach aktuellem Kammerton (Standard A4 = 440 Hz → C3 ≈ 130,81 Hz)
      const a4 = typeof getIntonationA4Hz === "function" ? getIntonationA4Hz() : 440;
      const root = a4 * Math.pow(2, (48 - 69) / 12);
      const oct = root * 2;
      const fifth = root * 1.5;
      const drone = [root, fifth, oct];
      const shift = (hz, cents) => hz * Math.pow(2, cents / 1200);

      if (kind === "flat-25") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct, -25), refDurSec: 2.7, targetDelaySec: 0.45, targetDurSec: 2.0 });
      } else if (kind === "clean-unison") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct, refDurSec: 2.7, targetDelaySec: 0.45, targetDurSec: 2.0 });
      } else if (kind === "sharp-25") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct, 25), refDurSec: 2.7, targetDelaySec: 0.45, targetDurSec: 2.0 });
      } else if (kind === "beat-30") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct * 1.5, 30), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "beat-10") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct * 1.5, 10), refDurSec: 3.1, targetDelaySec: 0.35, targetDurSec: 2.5 });
      } else if (kind === "beat-0") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * 1.5, refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "m3-et") {
        audioEngine.playIntonationCue({ refFreqs: [root, oct], targetHz: oct * Math.pow(2, 4 / 12), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "m3-just") {
        audioEngine.playIntonationCue({ refFreqs: [root, oct], targetHz: oct * (5 / 4), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "chord-compare") {
        // Erst gleichstufiger Dur-Akkord (Terz +13,7 ct), dann rein gestimmter Dur-Akkord (5:4)
        const etChord = [root, root * Math.pow(2, 7 / 12), oct, oct * Math.pow(2, 4 / 12)];
        const justChord = [root, fifth, oct, oct * (5 / 4)];
        audioEngine.playIntonationCue({ refFreqs: etChord, refDurSec: 1.9 });
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playIntonationCue({ refFreqs: justChord, refDurSec: 2.3 });
        }, 2150);
      } else if (kind === "chord-sharp") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct * (5 / 4), 18), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
      } else if (kind === "chord-just") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * (5 / 4), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
      } else if (kind === "minor-chord-just") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * (6 / 5), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
      }
    });
  });

  // Stereo-, Panorama- und Tiefenstaffelungs-Demos im Wissensmodul Produktion
  rootEl.querySelectorAll("[data-play-prod-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playProdDemo;
      if (typeof audioEngine.playSoundstageMix !== "function") return;

      const buildBandMix = (guitarPan, pianoPan) => ({
        bpm: 104,
        durationSec: 3.4,
        tracks: [
          {
            id: "kick", stem: "percussion", pan: 0, gain: 0.82, reverbSend: 0.02,
            events: [
              { beat: 0, durBeats: 0.5, percKind: "kick", vel: 0.9 },
              { beat: 1, durBeats: 0.4, percKind: "hat", vel: 0.45 },
              { beat: 2, durBeats: 0.5, percKind: "snare", vel: 0.8 },
              { beat: 3, durBeats: 0.4, percKind: "hat", vel: 0.45 },
              { beat: 4, durBeats: 0.5, percKind: "kick", vel: 0.9 },
              { beat: 5, durBeats: 0.4, percKind: "hat", vel: 0.45 },
              { beat: 6, durBeats: 0.5, percKind: "snare", vel: 0.82 }
            ]
          },
          {
            id: "bass", stem: "bass", pan: 0, gain: 0.88, reverbSend: 0.03,
            events: [
              { beat: 0, durBeats: 1.9, notes: ["C2"], vel: 0.86 },
              { beat: 2, durBeats: 1.9, notes: ["G2"], vel: 0.84 },
              { beat: 4, durBeats: 1.9, notes: ["A2"], vel: 0.86 },
              { beat: 6, durBeats: 1.6, notes: ["F2"], vel: 0.86 }
            ]
          },
          {
            id: "guitar", stem: "guitar", pan: guitarPan, gain: 0.86, reverbSend: 0.14,
            events: [
              { beat: 0, durBeats: 1.8, notes: ["C4", "E4", "G4"], bassNote: "C3", guitarVoicing: true, vel: 0.78 },
              { beat: 2, durBeats: 1.8, notes: ["G3", "B3", "D4"], bassNote: "G2", guitarVoicing: true, vel: 0.76 },
              { beat: 4, durBeats: 1.8, notes: ["A3", "C4", "E4"], bassNote: "A2", guitarVoicing: true, vel: 0.78 },
              { beat: 6, durBeats: 1.6, notes: ["F3", "A3", "C4"], bassNote: "F2", guitarVoicing: true, vel: 0.78 }
            ]
          },
          {
            id: "piano", stem: "piano", pan: pianoPan, gain: 0.82, reverbSend: 0.16,
            events: [
              { beat: 0.5, durBeats: 0.8, notes: ["E5"], vel: 0.78 },
              { beat: 1.5, durBeats: 0.8, notes: ["G5"], vel: 0.8 },
              { beat: 2.5, durBeats: 1.2, notes: ["D5"], vel: 0.76 },
              { beat: 4.5, durBeats: 0.8, notes: ["E5"], vel: 0.8 },
              { beat: 5.5, durBeats: 0.8, notes: ["C5"], vel: 0.78 },
              { beat: 6.5, durBeats: 1.1, notes: ["A4"], vel: 0.76 }
            ]
          }
        ]
      });

      if (kind === "mono-mix") {
        audioEngine.playSoundstageMix(buildBandMix(0, 0));
      } else if (kind === "stereo-mix") {
        audioEngine.playSoundstageMix(buildBandMix(-0.78, 0.76));
      } else if (kind === "pan-sweep") {
        audioEngine.playSoundstageMix({
          bpm: 100,
          durationSec: 2.8,
          tracks: [
            { id: "pL", stem: "piano", pan: -0.9, gain: 0.92, reverbSend: 0.1, events: [{ beat: 0, durBeats: 1.15, notes: ["C4", "E4", "G4"], vel: 0.84 }] },
            { id: "pC", stem: "piano", pan: 0,    gain: 0.92, reverbSend: 0.1, events: [{ beat: 1.4, durBeats: 1.15, notes: ["C4", "E4", "G4"], vel: 0.84 }] },
            { id: "pR", stem: "piano", pan: 0.9,  gain: 0.92, reverbSend: 0.1, events: [{ beat: 2.8, durBeats: 1.35, notes: ["C4", "E4", "G4"], vel: 0.84 }] }
          ]
        });
      } else if (kind === "depth-dry") {
        audioEngine.playSoundstageMix({
          bpm: 96,
          durationSec: 2.6,
          tracks: [
            {
              id: "dryLead", stem: "piano", pan: 0, gain: 1.05, reverbSend: 0,
              events: [
                { beat: 0, durBeats: 0.65, notes: ["C4", "E4", "G4"], vel: 0.9 },
                { beat: 1.0, durBeats: 0.65, notes: ["D4", "G4", "B4"], vel: 0.9 },
                { beat: 2.0, durBeats: 1.1, notes: ["E4", "G4", "C5"], vel: 0.92 }
              ]
            }
          ]
        });
      } else if (kind === "depth-wet") {
        audioEngine.playSoundstageMix({
          bpm: 96,
          durationSec: 3.1,
          tracks: [
            {
              id: "wetLead", stem: "piano", pan: 0, gain: 0.52, reverbSend: 0.85,
              events: [
                { beat: 0, durBeats: 0.75, notes: ["C4", "E4", "G4"], vel: 0.65 },
                { beat: 1.0, durBeats: 0.75, notes: ["D4", "G4", "B4"], vel: 0.65 },
                { beat: 2.0, durBeats: 1.25, notes: ["E4", "G4", "C5"], vel: 0.68 }
              ]
            }
          ]
        });
      }
    });
  });
}

function bindKnowledgeTabAndMelodyButtons(rootEl) {
  // Tab-Beispiele: Die Markierung folgt dem Ton, ein zweiter Tipp hält an
  rootEl.querySelectorAll("[data-play-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      if (btn.classList.contains("is-playing")) {
        audioEngine.stopPlayback();
        return;
      }
      // „signs.hammer“ meint TABLATURE_EXAMPLES.signs.hammer
      const example = btn.dataset.playTab.split(".").reduce((group, key) => group[key], TABLATURE_EXAMPLES);
      const [from, to] = (btn.dataset.tabRange || `0-${example.beats.length}`).split("-").map(Number);
      const figure = btn.closest(".tab-example");
      const action = btn.querySelector(".demo-action");
      const label = action.textContent;
      playTab(example.beats.slice(from, to), {
        ...example,
        onBeat: index => {
          figure.querySelector(".tab-beat.is-playing")?.classList.remove("is-playing");
          if (index >= 0) figure.querySelector(`[data-tab-beat="${from + index}"]`)?.classList.add("is-playing");
        },
        onEnd: () => {
          btn.classList.remove("is-playing");
          action.textContent = label;
        }
      });
      // Breite halten, damit die Nachbarknöpfe nicht springen
      btn.style.minWidth = `${btn.offsetWidth}px`;
      btn.classList.add("is-playing");
      action.textContent = tr("Stopp", "Stop");
    });
  });

  // Melodie- und Phrasierungsbeispiele sowie die Hörminiaturen der Wissensartikel
  rootEl.querySelectorAll(".shepard-levels").forEach(row => {
    const kind = row.closest("button").dataset.playMelodyDemo.slice("shepard-".length);
    const { frames } = buildShepardDemo(kind);
    row.replaceChildren(...frames.map(([tone]) => {
      const bar = document.createElement("span");
      bar.className = "form-part";
      bar.style.setProperty("--level", Math.round(tone.weight * 100) + "%");
      return bar;
    }));
  });
  rootEl.querySelectorAll(".hearing-the-band, .shepard").forEach(article => {
    article.addEventListener("keydown", event => {
      if (event.repeat && event.key === "Enter") event.preventDefault();
    });
  });
  rootEl.querySelectorAll("[data-play-melody-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playMelodyDemo;
      if (btn.classList.contains("is-playing")) return;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

      const playSteps = (steps) => {
        steps.forEach((s, idx) => {
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            const atTime = baseAt + s.ms / 1000;
            if (s.instrument) {
              audioEngine.playInstrumentSample(s.instrument, s.notes, s.dur, 0, s.gain, { atTime, phrase: sequencePhrasing("example", idx, steps.length) });
              return;
            }
            audioEngine.playStep(s.notes, s.dur, s.bass || null, s.mode || "interval", {
              phrase: sequencePhrasing("example", idx, steps.length),
              atTime,
              velocity: s.velocity,
              legato: s.legato ?? (s.mode === "cadence" ? "chord" : "melody")
            });
          }, Math.max(0, s.ms - 85));
        });
      };

      const articleDemo = /^(form|history|genre)-(.+)$/.exec(kind);
      if (articleDemo) {
        const [, topic, key] = articleDemo;
        let steps;
        if (topic === "genre") steps = buildMusicalGenreSteps(key);
        else if (topic === "history") steps = buildMusicHistorySteps(key);
        else if (key === "blues") steps = buildBluesFormSteps();
        else steps = buildMusicalFormSteps(MUSICAL_FORM_EXAMPLES[key] || SONATA_FORM_EXAMPLES[key]);
        playSteps(steps);
        followKnowledgeDemo(btn, currentId, baseAt, Math.max(...steps.map(s => s.ms + s.dur * 1000)), key === "blues" ? BLUES_BAR_MS : undefined);
      } else if (kind.startsWith("shepard-")) {
        const { frames, stepMs } = buildShepardDemo(kind.slice("shepard-".length));
        frames.forEach((frame, i) => {
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            const atTime = baseAt + i * stepMs / 1000;
            for (const { hz, weight } of frame) {
              if (weight > 0) audioEngine.playFrequencies([hz], Math.min(0.55, stepMs / 1000 - 0.04), "sine", 0.18 * weight, atTime);
            }
          }, Math.max(0, i * stepMs - 90));
        });
        followKnowledgeDemo(btn, currentId, baseAt, frames.length * stepMs, stepMs);
      } else if (kind.startsWith("band-")) {
        const solo = kind.slice("band-".length);
        const band = buildSoundstageArrangement("chamber-pop");
        // Zwei Takte voranstellen. Dieselben Busse und Pegel bleiben im ganzen Beispiel erhalten.
        const beats = 8;
        if (solo !== "mix") {
          for (const track of band.tracks) {
            const repeat = track.events.map(event => ({ ...event, beat: event.beat + beats }));
            track.events = track.id === solo ? track.events.concat(repeat) : repeat;
          }
          band.durationSec += beats * 60 / band.bpm;
        }
        const duration = audioEngine.playSoundstageMix(band);
        if (duration) followKnowledgeDemo(btn, currentId, baseAt, duration, beats * 60000 / band.bpm);
      } else if (kind.startsWith("finding-key-")) {
        playSteps(buildFindingKeySteps(kind.slice("finding-key-".length)));
      } else if (kind.startsWith("kodaly-")) {
        playSteps(buildKodalyDemoSteps(kind.slice("kodaly-".length)));
      } else if (kind === "downbeat-a" || kind === "downbeat-b") {
        const demo = buildDownbeatDemo(kind === "downbeat-b", btn.hasAttribute("data-counted"));
        audioEngine.playRhythmSequence(demo.drums, baseAt);
        playSteps(demo.piano);
        followKnowledgeDemo(btn, currentId, baseAt, demo.durationMs, demo.beatMs, demo.offset);
      } else if (kind.startsWith("song-interval-")) {
        playSteps(buildSongIntervalSteps(kind.slice("song-interval-".length)));
      } else if (kind === "stepwise") {
        // Bogen-Kontur: Stufenweise + gezielter Quartsprung (E->A) + ruhiger Ausgleich abwärts
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.38, bass: "C3" },
          { ms: 340,  notes: ["D4"], dur: 0.38 },
          { ms: 680,  notes: ["E4"], dur: 0.42 },
          { ms: 1060, notes: ["A4"], dur: 0.62, bass: "F2" },
          { ms: 1640, notes: ["G4"], dur: 0.38, bass: "C3" },
          { ms: 1980, notes: ["F4"], dur: 0.38 },
          { ms: 2320, notes: ["E4"], dur: 0.38 },
          { ms: 2660, notes: ["D4"], dur: 0.42, bass: "G2" },
          { ms: 3060, notes: ["C4"], dur: 1.05, bass: "C3" }
        ]);
      } else if (kind === "jumpy") {
        // Kontrast: Nur unruhige, weite Sprünge ohne stufenweisen Ausgleich
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.36, bass: "C3" },
          { ms: 350,  notes: ["B4"], dur: 0.36 },
          { ms: 700,  notes: ["D4"], dur: 0.36 },
          { ms: 1050, notes: ["A4"], dur: 0.36 },
          { ms: 1400, notes: ["F4"], dur: 0.36 },
          { ms: 1750, notes: ["C5"], dur: 0.36 },
          { ms: 2100, notes: ["E4"], dur: 0.36 },
          { ms: 2450, notes: ["B4"], dur: 0.85 }
        ]);
      } else if (kind === "sequence") {
        // Motiv-Sequenz: 3-Ton-Figur klettert stufenweise aufwärts
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.28, bass: "C3" },
          { ms: 260,  notes: ["D4"], dur: 0.28 },
          { ms: 520,  notes: ["E4"], dur: 0.56 },
          { ms: 1120, notes: ["D4"], dur: 0.28, bass: "D3" },
          { ms: 1380, notes: ["E4"], dur: 0.28 },
          { ms: 1640, notes: ["F4"], dur: 0.56 },
          { ms: 2240, notes: ["E4"], dur: 0.28, bass: "E3" },
          { ms: 2500, notes: ["F4"], dur: 0.28 },
          { ms: 2760, notes: ["G4"], dur: 0.62, bass: "G2" },
          { ms: 3420, notes: ["C5"], dur: 1.05, bass: "C3" }
        ]);
      } else if (kind === "motif-var") {
        // Gleiche Töne (C–E–G–E), erst gerade, dann rhythmisch variiert
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.42, bass: "C3" },
          { ms: 420,  notes: ["E4"], dur: 0.42 },
          { ms: 840,  notes: ["G4"], dur: 0.42 },
          { ms: 1260, notes: ["E4"], dur: 0.55 },
          // Variation: punktiert & synkopiert
          { ms: 2050, notes: ["C4"], dur: 0.62, bass: "C3" },
          { ms: 2650, notes: ["E4"], dur: 0.24 },
          { ms: 2880, notes: ["G4"], dur: 0.48, bass: "G2" },
          { ms: 3350, notes: ["E4"], dur: 0.34 },
          { ms: 3680, notes: ["C4"], dur: 0.95, bass: "C3" }
        ]);
      } else if (kind === "question") {
        // Offene Frage (Halbschluss auf Dominante G / Ton D)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 0.8, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["E5"], dur: 0.38 },
          { ms: 380,  notes: ["F5"], dur: 0.38 },
          { ms: 760,  notes: ["G5"], dur: 0.55, bass: "C3" },
          { ms: 1320, notes: ["F5"], dur: 0.38 },
          { ms: 1700, notes: ["E5"], dur: 0.38 },
          { ms: 2080, notes: ["G3", "B3", "D4"], dur: 1.2, bass: "G2", mode: "cadence" },
          { ms: 2080, notes: ["D5"], dur: 1.15 }
        ]);
      } else if (kind === "answer") {
        // Geschlossene Antwort (Ganzschluss auf Tonika C)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 0.8, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["E5"], dur: 0.38 },
          { ms: 380,  notes: ["F5"], dur: 0.38 },
          { ms: 760,  notes: ["G5"], dur: 0.52 },
          { ms: 1280, notes: ["F5"], dur: 0.36, bass: "F2" },
          { ms: 1640, notes: ["D5"], dur: 0.42, bass: "G2" },
          { ms: 2080, notes: ["C4", "E4", "G4"], dur: 1.3, bass: "C3", mode: "cadence" },
          { ms: 2080, notes: ["C5"], dur: 1.25 }
        ]);
      } else if (kind === "period") {
        // Komplette Frage–Antwort-Periode (Vordersatz auf V, Pause, Nachsatz auf I)
        playSteps([
          { ms: 0,    notes: ["E4"], dur: 0.34, bass: "C3" },
          { ms: 340,  notes: ["F4"], dur: 0.34 },
          { ms: 680,  notes: ["G4"], dur: 0.46 },
          { ms: 1140, notes: ["E4"], dur: 0.34 },
          { ms: 1480, notes: ["D4"], dur: 0.85, bass: "G2" },
          // Atem-Pause -> Antwort
          { ms: 2560, notes: ["E4"], dur: 0.34, bass: "C3" },
          { ms: 2900, notes: ["F4"], dur: 0.34 },
          { ms: 3240, notes: ["G4"], dur: 0.46, bass: "F2" },
          { ms: 3700, notes: ["D4"], dur: 0.36, bass: "G2" },
          { ms: 4060, notes: ["C4"], dur: 1.25, bass: "C3" }
        ]);
      } else if (kind === "sentence") {
        // Satz mit demselben Anfang wie die Periode: Idee, versetzte Wiederholung, dann kürzere Glieder bis zum Schluss
        playSteps([
          { ms: 0,    notes: ["E4"], dur: 0.34, bass: "C3" },
          { ms: 340,  notes: ["F4"], dur: 0.34 },
          { ms: 680,  notes: ["G4"], dur: 0.6 },
          { ms: 1360, notes: ["D4"], dur: 0.34, bass: "G2" },
          { ms: 1700, notes: ["E4"], dur: 0.34 },
          { ms: 2040, notes: ["F4"], dur: 0.6 },
          // Halb so lange Glieder drängen zum Schluss
          { ms: 2720, notes: ["G4"], dur: 0.34, bass: "C3" },
          { ms: 3060, notes: ["E4"], dur: 0.32 },
          { ms: 3400, notes: ["A4"], dur: 0.34, bass: "F2" },
          { ms: 3740, notes: ["F4"], dur: 0.32 },
          { ms: 4080, notes: ["E4"], dur: 0.34, bass: "G2" },
          { ms: 4420, notes: ["D4"], dur: 0.34 },
          { ms: 4760, notes: ["C4"], dur: 1.25, bass: "C3" }
        ]);
      } else if (kind === "chord-tones") {
        // Reine Akkordtöne über C-Dur (stabil, aber schlicht)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 1.9, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["C5"], dur: 0.48 },
          { ms: 480,  notes: ["E5"], dur: 0.48 },
          { ms: 960,  notes: ["G5"], dur: 0.48 },
          { ms: 1440, notes: ["E5"], dur: 0.48 },
          { ms: 1920, notes: ["C4", "E4", "G4"], dur: 1.1, bass: "C3", mode: "cadence" },
          { ms: 1920, notes: ["C5"], dur: 1.05 }
        ]);
      } else if (kind === "passing-appog") {
        // Mit Durchgangstönen & ausdrucksstarkem Vorhalt (A -> G über C-Dur, F -> E)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 1.5, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["C5"], dur: 0.32 },
          { ms: 320,  notes: ["D5"], dur: 0.32 },
          { ms: 640,  notes: ["E5"], dur: 0.36 },
          { ms: 1000, notes: ["F5"], dur: 0.32 },
          { ms: 1320, notes: ["C4", "E4", "G4"], dur: 1.15, bass: "C3", mode: "cadence" },
          { ms: 1320, notes: ["A5"], dur: 0.55 },
          { ms: 1860, notes: ["G5"], dur: 0.58 },
          { ms: 2480, notes: ["G3", "B3", "D4"], dur: 0.85, bass: "G2", mode: "cadence" },
          { ms: 2480, notes: ["F5"], dur: 0.42 },
          { ms: 2900, notes: ["D5"], dur: 0.42 },
          { ms: 3340, notes: ["C4", "E4", "G4"], dur: 1.2, bass: "C3", mode: "cadence" },
          { ms: 3340, notes: ["C5"], dur: 1.15 }
        ]);
      } else if (kind === "earworm-hook") {
        // Eingängige Schleife: klares Motiv (E-G-A-G), wiederholt mit markantem Quartsprung (G -> C5) und ruhiger Rückkehr
        playSteps([
          { ms: 0,    notes: ["E4"], dur: 0.25, bass: "C3" },
          { ms: 260,  notes: ["G4"], dur: 0.25 },
          { ms: 520,  notes: ["A4"], dur: 0.48 },
          { ms: 1040, notes: ["G4"], dur: 0.45 },
          { ms: 1560, notes: ["E4"], dur: 0.25, bass: "A2" },
          { ms: 1820, notes: ["G4"], dur: 0.25 },
          { ms: 2080, notes: ["C5"], dur: 0.50 },
          { ms: 2600, notes: ["A4"], dur: 0.45 },
          { ms: 3120, notes: ["F4"], dur: 0.25, bass: "F2" },
          { ms: 3380, notes: ["G4"], dur: 0.25 },
          { ms: 3640, notes: ["A4"], dur: 0.48 },
          { ms: 4160, notes: ["G4"], dur: 0.44, bass: "G2" },
          { ms: 4680, notes: ["E4"], dur: 0.25 },
          { ms: 4940, notes: ["D4"], dur: 0.25 },
          { ms: 5200, notes: ["C4"], dur: 1.0,  bass: "C3" }
        ]);
      } else if (kind === "earworm-wandering") {
        // Kontrast ohne Motiv-Wiederholung: sprunghafte, schwer merkbare Linie im selben Rahmen
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.42, bass: "C3" },
          { ms: 440,  notes: ["B4"], dur: 0.26 },
          { ms: 720,  notes: ["F4"], dur: 0.56 },
          { ms: 1300, notes: ["C5"], dur: 0.26, bass: "A2" },
          { ms: 1580, notes: ["D4"], dur: 0.36 },
          { ms: 1960, notes: ["A4"], dur: 0.62 },
          { ms: 2620, notes: ["E4"], dur: 0.24, bass: "F2" },
          { ms: 2880, notes: ["B4"], dur: 0.46 },
          { ms: 3380, notes: ["G4"], dur: 0.26 },
          { ms: 3660, notes: ["C4"], dur: 0.52, bass: "G2" },
          { ms: 4220, notes: ["A4"], dur: 0.34 },
          { ms: 4600, notes: ["F4"], dur: 0.78 }
        ]);
      } else if (kind === "earworm-open-loop") {
        // Offenes Ende: bricht auf dem Leitton H4 über der Dominante G ab (starker Zug zum C5)
        playSteps([
          { ms: 0,    notes: ["G4"], dur: 0.25, bass: "C3" },
          { ms: 260,  notes: ["A4"], dur: 0.25 },
          { ms: 520,  notes: ["G4"], dur: 0.46 },
          { ms: 1040, notes: ["E4"], dur: 0.46 },
          { ms: 1560, notes: ["G4"], dur: 0.25, bass: "F2" },
          { ms: 1820, notes: ["A4"], dur: 0.25 },
          { ms: 2080, notes: ["C5"], dur: 0.48 },
          { ms: 2600, notes: ["A4"], dur: 0.46 },
          { ms: 3120, notes: ["G4"], dur: 0.25, bass: "G2" },
          { ms: 3380, notes: ["A4"], dur: 0.25 },
          { ms: 3640, notes: ["B4"], dur: 1.15 }
        ]);
      } else if (kind === "earworm-closed") {
        // Geschlossener Schluss: dieselbe Phrase löst ruhig auf die Tonika C5 auf
        playSteps([
          { ms: 0,    notes: ["G4"], dur: 0.25, bass: "C3" },
          { ms: 260,  notes: ["A4"], dur: 0.25 },
          { ms: 520,  notes: ["G4"], dur: 0.46 },
          { ms: 1040, notes: ["E4"], dur: 0.46 },
          { ms: 1560, notes: ["G4"], dur: 0.25, bass: "F2" },
          { ms: 1820, notes: ["A4"], dur: 0.25 },
          { ms: 2080, notes: ["C5"], dur: 0.48 },
          { ms: 2600, notes: ["A4"], dur: 0.46 },
          { ms: 3120, notes: ["G4"], dur: 0.25, bass: "G2" },
          { ms: 3380, notes: ["A4"], dur: 0.25 },
          { ms: 3640, notes: ["B4"], dur: 0.44 },
          { ms: 4160, notes: ["C5"], dur: 1.2,  bass: "C3" }
        ]);
      }
    });
  });
}

function bindKnowledgeCounterpointButtons(rootEl) {
  // Kontrapunkt- & Stimmführungs-Hörbeispiele im Wissensmodul Kontrapunkt
  rootEl.querySelectorAll("[data-play-counterpoint-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playCounterpointDemo;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

      const playSteps = (steps) => {
        steps.forEach((s, idx) => {
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            audioEngine.playStep(s.notes, s.dur, s.bass || null, s.mode || "interval", {
              phrase: sequencePhrasing("example", idx, steps.length),
              atTime: baseAt + s.ms / 1000,
              legato: s.mode === "cadence" ? "chord" : "melody"
            });
          }, Math.max(0, s.ms - 85));
        });
      };

      if (kind === "homophony") {
        // Homophonie: Eine Melodie oben über ruhigen Akkordblöcken
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 0.92, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["E5"], dur: 0.45 },
          { ms: 480,  notes: ["F5"], dur: 0.45 },
          { ms: 960,  notes: ["G3", "B3", "D4"], dur: 0.92, bass: "G2", mode: "cadence" },
          { ms: 960,  notes: ["G5"], dur: 0.45 },
          { ms: 1440, notes: ["D5"], dur: 0.45 },
          { ms: 1920, notes: ["C4", "E4", "G4"], dur: 0.92, bass: "C3", mode: "cadence" },
          { ms: 1920, notes: ["E5"], dur: 0.45 },
          { ms: 2400, notes: ["D5"], dur: 0.45 },
          { ms: 2880, notes: ["C4", "E4", "G4"], dur: 1.25, bass: "C3", mode: "cadence" },
          { ms: 2880, notes: ["C5"], dur: 1.2 }
        ]);
      } else if (kind === "polyphony") {
        // Kontrapunkt: Zwei rhythmisch & melodisch eigenständige Stimmen im Dialog (mit Clausula vera)
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.74 },
          { ms: 0,    notes: ["E5"], dur: 0.36 },
          { ms: 380,  notes: ["G5"], dur: 0.36 },
          { ms: 760,  notes: ["D4"], dur: 0.36 },
          { ms: 760,  notes: ["F5"], dur: 0.74 },
          { ms: 1140, notes: ["A3"], dur: 0.36 },
          { ms: 1520, notes: ["B3"], dur: 0.74 },
          { ms: 1520, notes: ["D5"], dur: 0.36 },
          { ms: 1900, notes: ["G5"], dur: 0.36 },
          { ms: 2280, notes: ["C4"], dur: 0.36 },
          { ms: 2280, notes: ["E5"], dur: 0.36 },
          { ms: 2660, notes: ["D4"], dur: 0.36 },
          { ms: 2660, notes: ["B4"], dur: 0.36 },
          { ms: 3040, notes: ["C4", "C5"], dur: 1.2 }
        ]);
      } else if (kind === "motion-contrary") {
        // Gegenbewegung: Stimmen fächern auseinander und schließen sich wieder
        playSteps([
          { ms: 0,    notes: ["E4", "C5"], dur: 0.6 },
          { ms: 620,  notes: ["D4", "D5"], dur: 0.6 },
          { ms: 1240, notes: ["C4", "E5"], dur: 0.6 },
          { ms: 1860, notes: ["D4", "D5"], dur: 0.6 },
          { ms: 2480, notes: ["E4", "C5"], dur: 1.05 }
        ]);
      } else if (kind === "motion-oblique") {
        // Seitenbewegung: Untere Stimme ruht auf C4, obere bewegt sich frei darüber
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 3.15 },
          { ms: 0,    notes: ["E4"], dur: 0.56 },
          { ms: 580,  notes: ["G4"], dur: 0.56 },
          { ms: 1160, notes: ["A4"], dur: 0.56 },
          { ms: 1740, notes: ["G4"], dur: 0.56 },
          { ms: 2320, notes: ["E4"], dur: 0.95 }
        ]);
      } else if (kind === "motion-parallel") {
        // Parallelbewegung: Warme Terzen laufen im gleichen Abstand
        playSteps([
          { ms: 0,    notes: ["C4", "E4"], dur: 0.5 },
          { ms: 520,  notes: ["D4", "F4"], dur: 0.5 },
          { ms: 1040, notes: ["E4", "G4"], dur: 0.5 },
          { ms: 1560, notes: ["F4", "A4"], dur: 0.5 },
          { ms: 2080, notes: ["E4", "G4"], dur: 0.5 },
          { ms: 2600, notes: ["D4", "F4"], dur: 0.5 },
          { ms: 3120, notes: ["C4", "E4"], dur: 1.0 }
        ]);
      } else if (kind === "motion-similar") {
        // Gerade Bewegung: Beide Stimmen in gleicher Richtung, aber wechselndes Intervall (Terz <-> Sexte)
        playSteps([
          { ms: 0,    notes: ["C4", "E4"], dur: 0.64 },
          { ms: 660,  notes: ["D4", "B4"], dur: 0.64 },
          { ms: 1320, notes: ["C4", "E4"], dur: 0.64 },
          { ms: 1980, notes: ["E4", "C5"], dur: 0.64 },
          { ms: 2640, notes: ["C4", "E4"], dur: 1.05 }
        ]);
      } else if (kind === "parallel-fifths") {
        // Parallele Quinten: Stimmen verschmelzen akustisch zu einem Block
        playSteps([
          { ms: 0,    notes: ["C4", "G4"], dur: 0.5 },
          { ms: 520,  notes: ["D4", "A4"], dur: 0.5 },
          { ms: 1040, notes: ["E4", "B4"], dur: 0.5 },
          { ms: 1560, notes: ["F4", "C5"], dur: 0.5 },
          { ms: 2080, notes: ["E4", "B4"], dur: 0.5 },
          { ms: 2600, notes: ["D4", "A4"], dur: 0.5 },
          { ms: 3120, notes: ["C4", "G4"], dur: 1.0 }
        ]);
      } else if (kind === "contrary-thirds") {
        // Kontrast über derselben Unterstimme: durchgehende Gegenbewegung in Dezimen, Sexten & Terzen hält beide Linien klar
        playSteps([
          { ms: 0,    notes: ["C4", "E5"], dur: 0.5 },
          { ms: 520,  notes: ["D4", "D5"], dur: 0.5 },
          { ms: 1040, notes: ["E4", "C5"], dur: 0.5 },
          { ms: 1560, notes: ["F4", "A4"], dur: 0.5 },
          { ms: 2080, notes: ["E4", "C5"], dur: 0.5 },
          { ms: 2600, notes: ["D4", "D5"], dur: 0.5 },
          { ms: 3120, notes: ["C4", "E5"], dur: 1.05 }
        ]);
      } else if (kind === "species-1") {
        // 1. Gattung (1:1) über Cantus firmus C-D-E-F-D-C
        playSteps([
          { ms: 0,    notes: ["C4", "G4"], dur: 0.78 },
          { ms: 820,  notes: ["D4", "F4"], dur: 0.78 },
          { ms: 1640, notes: ["E4", "G4"], dur: 0.78 },
          { ms: 2460, notes: ["F4", "A4"], dur: 0.78 },
          { ms: 3280, notes: ["D4", "B4"], dur: 0.78 },
          { ms: 4100, notes: ["C4", "C5"], dur: 1.15 }
        ]);
      } else if (kind === "species-2") {
        // 2. Gattung (2:1 mit Durchgangstönen) über demselben Cantus firmus C-D-E-F-D-C
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.8 },
          { ms: 0,    notes: ["C5"], dur: 0.39 },
          { ms: 410,  notes: ["B4"], dur: 0.39 },
          { ms: 820,  notes: ["D4"], dur: 0.8 },
          { ms: 820,  notes: ["A4"], dur: 0.39 },
          { ms: 1230, notes: ["B4"], dur: 0.39 },
          { ms: 1640, notes: ["E4"], dur: 0.8 },
          { ms: 1640, notes: ["C5"], dur: 0.39 },
          { ms: 2050, notes: ["B4"], dur: 0.39 },
          { ms: 2460, notes: ["F4"], dur: 0.8 },
          { ms: 2460, notes: ["A4"], dur: 0.39 },
          { ms: 2870, notes: ["C5"], dur: 0.39 },
          { ms: 3280, notes: ["D4"], dur: 0.8 },
          // Vorletzter Takt als ganze Note (bei Fux erlaubt) – vermeidet den Tritonussprung F4 → B4
          { ms: 3280, notes: ["B4"], dur: 0.8 },
          { ms: 4100, notes: ["C4", "C5"], dur: 1.15 }
        ]);
      } else if (kind === "species-4") {
        // 4. Gattung: Klassische 7-6-Vorhaltskette (Synkopen) über absteigendem Bass G3-F3-E3-D3-C3
        playSteps([
          { ms: 0,    notes: ["G3"], dur: 0.88 },
          { ms: 0,    notes: ["G4"], dur: 0.42 },
          { ms: 450,  notes: ["E4"], dur: 0.88 }, // vorbereitet (M6), hängt in Takt 2 als M7-Vorhalt!
          { ms: 900,  notes: ["F3"], dur: 0.88 },
          { ms: 1350, notes: ["D4"], dur: 0.88 }, // löst auf (M6), hängt in Takt 3 als m7-Vorhalt!
          { ms: 1800, notes: ["E3"], dur: 0.88 },
          { ms: 2250, notes: ["C4"], dur: 0.88 }, // löst auf (m6), hängt in Takt 4 als m7-Vorhalt!
          { ms: 2700, notes: ["D3"], dur: 0.88 },
          { ms: 3150, notes: ["B3"], dur: 0.44 }, // löst in Leitton (M6) auf
          { ms: 3600, notes: ["C3", "C4"], dur: 1.25 }
        ]);
      } else if (kind === "canon") {
        // Zweistimmiger Kanon in der Oktave (Stimme 2 folgt nach 4 Schlägen exakt)
        playSteps([
          { ms: 0,    notes: ["C5"], dur: 0.34 },
          { ms: 360,  notes: ["D5"], dur: 0.34 },
          { ms: 720,  notes: ["E5"], dur: 0.34 },
          { ms: 1080, notes: ["C5"], dur: 0.34 },
          // Einsatz Stimme 2 auf C4
          { ms: 1440, notes: ["C4", "E5"], dur: 0.34 },
          { ms: 1800, notes: ["D4", "F5"], dur: 0.34 },
          { ms: 2160, notes: ["E4"], dur: 0.34 },
          { ms: 2160, notes: ["G5"], dur: 0.7 },
          { ms: 2520, notes: ["C4"], dur: 0.34 },
          { ms: 2880, notes: ["E4", "C5"], dur: 0.34 },
          { ms: 3240, notes: ["F4", "D5"], dur: 0.34 },
          { ms: 3600, notes: ["G4"], dur: 0.7 },
          { ms: 3600, notes: ["D5"], dur: 0.34 },
          { ms: 3960, notes: ["B4"], dur: 0.34 },
          { ms: 4320, notes: ["C4", "C5"], dur: 1.15 }
        ]);
      } else if (kind === "inversion") {
        // Thema allein (C4-E4-D4-F4-E4-C4), dann zusammen mit seiner exakten Spiegelung (G5-E5-F5-D5-E5-G5)
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.28 },
          { ms: 300,  notes: ["E4"], dur: 0.28 },
          { ms: 600,  notes: ["D4"], dur: 0.28 },
          { ms: 900,  notes: ["F4"], dur: 0.28 },
          { ms: 1200, notes: ["E4"], dur: 0.28 },
          { ms: 1500, notes: ["C4"], dur: 0.45 },
          // Jetzt Original + exaktes Spiegelbild gleichzeitig im Kontrapunkt:
          { ms: 2250, notes: ["C4", "G5"], dur: 0.38 },
          { ms: 2650, notes: ["E4", "E5"], dur: 0.38 },
          { ms: 3050, notes: ["D4", "F5"], dur: 0.38 },
          { ms: 3450, notes: ["F4", "D5"], dur: 0.38 },
          { ms: 3850, notes: ["E4", "E5"], dur: 0.38 },
          { ms: 4250, notes: ["C4", "G5"], dur: 1.05 }
        ]);
      }
    });
  });
}

/** Kadenz, Stufe, Auflösung zur Tonika. onStep meldet die Stelle im Auflösungsweg (0 = die Stufe selbst). */
function playKnowledgeSolfegeStep({ semitones, resolvePath, isMinor = false, onStep = null }) {
  const { currentId, baseAt } = startKnowledgePlayback();
  const cadenceDegrees = isMinor ? ["i", "VI", "iv", "V"] : ["I", "vi", "IV", "V"];

  const beatSec = 60 / (state.settings.bpm || 90);
  const chordSec = beatSec * 1.45;
  const chordStepMs = Math.round(chordSec * 1000);
  const pauseAfterCadenceMs = Math.round(beatSec * 1.35 * 1000);

  // 1. Kadenz I - vi - IV - V
  cadenceDegrees.forEach((degKey, idx) => {
    const delayMs = idx * chordStepMs;
    const isLastChord = idx === cadenceDegrees.length - 1;
    audioEngine.registerTimer(() => {
      const n = buildChordNotes(60, HARMONIC_DATA.degrees[degKey]);
      audioEngine.playStep(n.chordNotes, chordSec * (isLastChord ? 0.98 : 1.06), n.bassNote, "cadence", {
        atTime: baseAt + delayMs / 1000,
        phrase: sequencePhrasing("cadence", idx, cadenceDegrees.length),
        legato: "chord"
      });
    }, Math.max(0, delayMs - 85));
  });

  // 2. Nach deutlicher Pause: der jeweilige Solfège-Ton
  const toneStartMs = cadenceDegrees.length * chordStepMs + pauseAfterCadenceMs;
  audioEngine.registerTimer(() => {
    audioEngine.playStep([midiToNote(60 + semitones)], 1.08, null, "interval", {
      atTime: baseAt + toneStartMs / 1000,
      legato: false
    });
  }, Math.max(0, toneStartMs - 85));

  // 3. Nach kurzer Pause: Ruhige stufenweise Auflösung zur Tonika (Do-Fa abwärts, Sol-Ti aufwärts)
  const resolveStartMs = toneStartMs + 1450;
  const resolveStepSec = beatSec * 0.92;
  const resolveStepMs = Math.round(resolveStepSec * 1000);
  resolvePath.forEach((stepSemi, idx) => {
    const delayMs = resolveStartMs + idx * resolveStepMs;
    const isLast = idx === resolvePath.length - 1;
    audioEngine.registerTimer(() => {
      audioEngine.playStep([midiToNote(60 + stepSemi)], isLast ? 1.2 : resolveStepSec * 1.06, null, "interval", {
        atTime: baseAt + delayMs / 1000,
        legato: "melody"
      });
    }, Math.max(0, delayMs - 85));
  });
  followKnowledgeSteps(onStep && (i => onStep(Math.max(i < 0 ? -1 : 0, i - 1))), currentId, baseAt,
    [toneStartMs, ...resolvePath.map((_, idx) => resolveStartMs + idx * resolveStepMs)],
    resolveStartMs + resolvePath.length * resolveStepMs + 500);
}

function startKnowledgePlayback() {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  return {
    currentId: audioEngine.playbackId,
    baseAt: audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045)
  };
}

function playKnowledgePair(first, second) {
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  audioEngine.playStep([first], 0.64, null, "interval", intervalNoteOptions(first, second, 0, baseAt));
  audioEngine.registerTimer(() => {
    audioEngine.playStep([second], 1.0, null, "interval", intervalNoteOptions(first, second, 1, baseAt + .6));
  }, 515);
}

/** Intervall über lowMidi: "asc", "desc" oder "harm" (gleichzeitig). onStep meldet 0 = unterer, 1 = oberer Ton. */
function playKnowledgeInterval(semitones, mode = "asc", { lowMidi = 60, onStep = null } = {}) {
  const { currentId, baseAt } = startKnowledgePlayback();
  const low = midiToNote(lowMidi);
  const high = midiToNote(lowMidi + semitones);
  if (mode === "harm") {
    audioEngine.playStep([low, high], 1.3, null, "interval-harmonic");
    return;
  }
  const isDown = mode === "desc";
  playKnowledgePair(isDown ? high : low, isDown ? low : high);
  followKnowledgeSteps(onStep && (i => onStep(i < 0 || !isDown ? i : 1 - i)), currentId, baseAt, [0, 600], 1500);
}

function bindKnowledgeIntervalAndNoteButtons(rootEl) {
  [["[data-play-int-asc]", "playIntAsc", "asc"], ["[data-play-int-desc]", "playIntDesc", "desc"], ["[data-play-int-harm]", "playIntHarm", "harm"]]
    .forEach(([selector, key, mode]) => {
      rootEl.querySelectorAll(selector).forEach(btn => {
        btn.addEventListener("click", () => {
          const semi = parseInt(btn.dataset[key], 10);
          playKnowledgeInterval(semi, mode, { lowMidi: mode === "desc" ? 72 - semi : 60 });
        });
      });
    });

  rootEl.querySelectorAll("[data-play-interval-mel]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const def = HARMONIC_DATA.intervals[btn.dataset.playIntervalMel];
      if (!def) return;
      playKnowledgePair("C4", midiToNote(60 + def.semitones));
    });
  });

  rootEl.querySelectorAll("[data-play-interval-harm]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const def = HARMONIC_DATA.intervals[btn.dataset.playIntervalHarm];
      if (!def) return;
      audioEngine.playStep(["C4", midiToNote(60 + def.semitones)], 1.3, null, "interval-harmonic");
    });
  });

  rootEl.querySelectorAll("[data-play-progression]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const degrees = btn.dataset.playProgression.split(",");
      const customStepMs = parseInt(btn.dataset.stepMs || "", 10);
      const customDur = parseFloat(btn.dataset.chordDur || "");
      const stepMs = Number.isFinite(customStepMs) && customStepMs > 0
        ? customStepMs
        : (degrees.length >= 6 ? 880 : 1050);
      const stepSec = stepMs / 1000;
      const chordDur = Number.isFinite(customDur) && customDur > 0
        ? Math.max(customDur, stepSec * 1.04)
        : stepSec * 1.06;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      degrees.forEach((degKey, idx) => {
        const delayMs = idx * stepMs;
        const isLast = idx === degrees.length - 1;
        audioEngine.registerTimer(() => {
          const def = HARMONIC_DATA.degrees[degKey];
          if (!def) return;
          const n = buildChordNotes(60, def);
          audioEngine.playStep(n.chordNotes, isLast ? Math.max(chordDur, stepSec * 1.1) : chordDur, n.bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, degrees.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-note]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      audioEngine.playStep(["C2", btn.dataset.playNote], 1.15, "C2", "interval");
    });
  });

  rootEl.querySelectorAll("[data-play-solo-note]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const note = btn.dataset.playSoloNote;
      if (note) {
        audioEngine.playStep([note], 1.15, null, "interval");
      }
    });
  });

  rootEl.querySelectorAll("[data-play-freqs]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const freqs = btn.dataset.playFreqs.split(",").map(Number).filter(f => !Number.isNaN(f) && f > 0);
      if (!freqs.length) return;
      const osc = btn.dataset.osc || "sine";
      const dur = parseFloat(btn.dataset.dur) || 1.8;
      const seqStepMs = parseInt(btn.dataset.seqStep, 10);

      if (seqStepMs > 0) {
        freqs.forEach((f, idx) => {
          audioEngine.registerTimer(() => {
            audioEngine.playFrequencies([f], dur, osc);
          }, idx * seqStepMs);
        });
      } else {
        audioEngine.playFrequencies(freqs, dur, osc);
      }
    });
  });

  rootEl.querySelectorAll("[data-play-rhythm]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const pattern = typeof RHYTHM_KNOWLEDGE_PATTERNS !== "undefined"
        ? RHYTHM_KNOWLEDGE_PATTERNS[btn.dataset.playRhythm]
        : null;
      if (pattern) {
        audioEngine.playRhythmSequence(pattern);
      }
    });
  });

  // Funktionales Solfège-Hörbeispiel im Wissens-Modul (gekoppelt an die aktuelle Tempovorgabe state.settings.bpm):
  // 1. Ruhige Kadenz (I - vi - IV - V) -> 2. Deutliche Pause -> 3. Gesuchter Ton -> 4. Pause -> 5. Ruhige Auflösung zur Tonika
  rootEl.querySelectorAll("[data-play-solfege-functional]").forEach(btn => {
    btn.addEventListener("click", () => playKnowledgeSolfegeStep({
      resolvePath: btn.dataset.resolvePath.split(",").map(Number),
      semitones: parseInt(btn.dataset.playSolfegeFunctional, 10),
      isMinor: btn.dataset.solfegeTonality === "minor"
    }));
  });
}

function playKnowledgeCultureCustomDemo(type) {
  const playMicroSteps = (steps, oscType = "triangle", lvl = 0.24) => {
    steps.forEach(s => {
      audioEngine.registerTimer(() => {
        audioEngine.playFrequencies(
          Array.isArray(s.f) ? s.f : [s.f],
          s.dur || 0.52,
          s.osc || oscType,
          s.lvl || lvl
        );
      }, s.ms);
    });
  };
  if (type === "culture-maqam-rast") {
    // Grundton-Bordun C3 + Maqam Rast auf C mit echten 3/4-Tönen (Eb+ ~350 ct = 320.24 Hz, Bb+ ~1050 ct = 479.82 Hz)
    audioEngine.playFrequencies([130.81], 5.6, "triangle", 0.12);
    playMicroSteps([
      { ms: 0,    f: 261.63, dur: 0.55 }, // C4 (Rast)
      { ms: 380,  f: 293.66, dur: 0.42 }, // D4 (Dukah)
      { ms: 760,  f: 320.24, dur: 0.62 }, // Eb+ (Sikah ~350 ct)
      { ms: 1220, f: 349.23, dur: 0.42 }, // F4 (Jaharkah)
      { ms: 1600, f: 392.00, dur: 0.45 }, // G4 (Nawa)
      { ms: 1980, f: 440.00, dur: 0.42 }, // A4 (Husayni)
      { ms: 2360, f: 479.82, dur: 0.55 }, // Bb+ (~1050 ct)
      { ms: 2780, f: 523.25, dur: 0.68 }, // C5 (Kardan)
      { ms: 3400, f: 392.00, dur: 0.36 }, // G4
      { ms: 3740, f: 349.23, dur: 0.36 }, // F4
      { ms: 4080, f: 320.24, dur: 0.55 }, // Eb+ (neutral 3rd)
      { ms: 4540, f: 293.66, dur: 0.38 }, // D4
      { ms: 4920, f: 261.63, dur: 0.95 }  // C4
    ], "triangle", 0.25);
  } else if (type === "culture-maqam-contrast") {
    // Direkter Vergleich über C: 1) Westliche Durterz (400 ct), 2) Arabische neutrale Terz Eb+ (350 ct), 3) Westliche Mollterz (300 ct)
    playMicroSteps([
      { ms: 0,    f: [130.81, 261.63, 329.63], dur: 1.05, lvl: 0.26 },
      { ms: 1350, f: [130.81, 261.63, 320.24], dur: 1.15, lvl: 0.26 },
      { ms: 2800, f: [130.81, 261.63, 311.13], dur: 1.05, lvl: 0.26 }
    ], "triangle", 0.26);
  } else if (type === "culture-maqam-bayati") {
    // Maqam Bayati auf D4 mit ~150-ct-Sekunde Eb+ (320.24 Hz über 293.66 Hz)
    audioEngine.playFrequencies([146.83], 3.9, "triangle", 0.12);
    playMicroSteps([
      { ms: 0,    f: 293.66, dur: 0.48 },
      { ms: 380,  f: 320.24, dur: 0.55 },
      { ms: 820,  f: 349.23, dur: 0.42 },
      { ms: 1220, f: 392.00, dur: 0.58 },
      { ms: 1760, f: 349.23, dur: 0.38 },
      { ms: 2140, f: 320.24, dur: 0.62 },
      { ms: 2680, f: 293.66, dur: 0.95 }
    ], "triangle", 0.25);
  } else if (type === "culture-raga-bhairav") {
    // Tanpura-Drone C3 + G3 unter Raga Bhairav in reiner 22-Shruti-Intonation (Ati-Komal Re 275.62 Hz, Ga 5:4, Ma 4:3, Pa 3:2, Komal Dha 413.43 Hz, Ni 15:8)
    audioEngine.playFrequencies([130.81, 196.22], 5.9, "triangle", 0.14);
    playMicroSteps([
      { ms: 250,  f: 261.63, dur: 0.45 }, // Sa
      { ms: 650,  f: 275.62, dur: 0.55 }, // Komal Re (256:243)
      { ms: 1120, f: 327.03, dur: 0.45 }, // Shuddha Ga (5:4)
      { ms: 1520, f: 348.83, dur: 0.42 }, // Shuddha Ma (4:3)
      { ms: 1920, f: 392.44, dur: 0.52 }, // Pa (3:2)
      { ms: 2400, f: 413.43, dur: 0.52 }, // Komal Dha
      { ms: 2860, f: 490.55, dur: 0.42 }, // Shuddha Ni (15:8)
      { ms: 3260, f: 523.25, dur: 0.65 }, // Tar Sa
      { ms: 3880, f: 413.43, dur: 0.42 }, // Komal Dha
      { ms: 4280, f: 392.44, dur: 0.42 }, // Pa
      { ms: 4680, f: 327.03, dur: 0.42 }, // Ga
      { ms: 5060, f: 275.62, dur: 0.48 }, // Komal Re
      { ms: 5480, f: 261.63, dur: 0.95 }  // Sa
    ], "triangle", 0.24);
  } else if (type === "culture-gamelan-slendro") {
    // Indonesisches Slendro: ~5 gleichmäßige 240-Cent-Stufen pro Oktave
    playMicroSteps([
      { ms: 0,    f: 261.63, dur: 0.55 },
      { ms: 400,  f: 300.53, dur: 0.55 },
      { ms: 800,  f: 345.21, dur: 0.55 },
      { ms: 1200, f: 396.54, dur: 0.55 },
      { ms: 1600, f: 455.50, dur: 0.55 },
      { ms: 2000, f: 523.25, dur: 0.65 },
      { ms: 2560, f: 455.50, dur: 0.45 },
      { ms: 2940, f: 396.54, dur: 0.45 },
      { ms: 3320, f: 345.21, dur: 0.50 },
      { ms: 3740, f: 261.63, dur: 0.85 }
    ], "sine", 0.26);
  } else if (type === "culture-gamelan-ombak") {
    // Gamelan Ombak ("Welle"): paarweise ~7 Hz verstimmte Bronzeklänge erzeugen Schwebung
    playMicroSteps([
      { ms: 0,    f: [392.00, 399.00], dur: 1.55, osc: "sine", lvl: 0.27 },
      { ms: 1450, f: [440.00, 447.00], dur: 1.55, osc: "sine", lvl: 0.27 },
      { ms: 2900, f: [523.25, 530.25], dur: 1.85, osc: "sine", lvl: 0.27 }
    ], "sine", 0.27);
  } else if (type === "culture-westafrica-poly") {
    // 12/8 Standard-Glocken-Timeline (0,2,4,5,7,9,11) + 4-Beat-Fuss-Puls (0,3,6,9) + 3-Cross-Claps (0,4,8)
    const stepMs = 175;
    const evts = [];
    for (let bar = 0; bar < 2; bar++) {
      const offset = bar * 12 * stepMs;
      [0, 2, 4, 5, 7, 9, 11].forEach(p => evts.push([offset + p * stepMs, "cowbell", p === 0 ? 0.82 : 0.62]));
      [0, 3, 6, 9].forEach(p => evts.push([offset + p * stepMs, "kick", p === 0 ? 0.92 : 0.72]));
      [0, 4, 8].forEach(p => evts.push([offset + p * stepMs, "snare", 0.58]));
    }
    audioEngine.playRhythmSequence(evts);
    [
      { ms: 0,              n: ["C4"] },
      { ms: 4 * stepMs,     n: ["E4"] },
      { ms: 7 * stepMs,     n: ["G4"] },
      { ms: 12 * stepMs,    n: ["A4"] },
      { ms: 16 * stepMs,    n: ["G4"] },
      { ms: 19 * stepMs,    n: ["E4"] },
      { ms: 21 * stepMs,    n: ["C4", "G4"] }
    ].forEach(m => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep(m.n, 0.34, null, "interval");
      }, m.ms);
    });
  }
}

function playKnowledgeHarmonicCustomDemo(type) {
  if (type === "scale-unresolved") {
    const notes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4"];
    const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    notes.forEach((n, i) => {
      const delayMs = i * 380;
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], i === 6 ? 1.3 : 0.41, null, "interval", {
          atTime: baseAt + delayMs / 1000,
          legato: "melody"
        });
      }, Math.max(0, delayMs - 85));
    });
  } else if (type === "leading-tone") {
    audioEngine.playStep(["B4"], 0.7, "G2", "cadence");
    audioEngine.registerTimer(() => {
      audioEngine.playStep(["C5"], 1.2, "C3", "cadence");
    }, 750);
  } else if (type === "tritone-collapse") {
    // H unter F: Nur die verminderte Quinte löst sich nach innen auf, die übermäßige Quarte F–H ginge auseinander.
    audioEngine.playStep(["B3", "F4"], 0.95, "G2", "cadence");
    audioEngine.registerTimer(() => {
      audioEngine.playStep(["C4", "E4"], 1.3, "C3", "cadence");
    }, 1000);
  } else if (type === "plagal-major") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["F4", "A4", "C5"], bass: "F2" },
      { notes: ["C4", "E4", "G4"], bass: "C3" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 1.0, s.bass, "cadence"), i * 1050);
    });
  } else if (type === "plagal-minor") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["F4", "A4", "C5"], bass: "F2" },
      { notes: ["F4", "G#4", "C5"], bass: "F2" },
      { notes: ["C4", "E4", "G4"], bass: "C3" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 1.0, s.bass, "cadence"), i * 1050);
    });
  } else if (type === "overtone-series") {
    const overtones = ["C2", "C3", "G3", "C4", "E4", "G4", "A#4", "C5"];
    overtones.forEach((n, i) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], 0.55, i === 0 ? "C2" : null, "interval");
      }, i * 480);
    });
  } else if (type === "context-c") {
    const cMaj = buildChordNotes(60, HARMONIC_DATA.degrees["I"]);
    audioEngine.playStep(cMaj.chordNotes, 0.9, cMaj.bassNote, "cadence");
    audioEngine.registerTimer(() => audioEngine.playStep(["E4"], 1.2, null, "interval"), 1000);
  } else if (type === "context-f") {
    const fMaj = buildChordNotes(65, HARMONIC_DATA.degrees["I"]);
    audioEngine.playStep(fMaj.chordNotes, 0.9, fMaj.bassNote, "cadence");
    audioEngine.registerTimer(() => audioEngine.playStep(["E4"], 1.2, null, "interval"), 1000);
  } else if (type === "isol-maj7") {
    audioEngine.playStep(["C4", "B4"], 1.45, null, "interval");
  } else if (type === "chord-maj7") {
    audioEngine.playStep(["C4", "E4", "G4", "B4"], 1.75, "C3", "cadence");
  } else if (type === "key-variant") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["G3", "B3", "D4"], bass: "G2" },
      { notes: ["C4", "Eb4", "G4"], bass: "C3" },
      { notes: ["G3", "B3", "D4"], bass: "G2" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 0.9, s.bass, "cadence"), i * 850);
    });
  } else if (type === "key-mediant") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["Ab3", "C4", "Eb4"], bass: "Ab2" },
      { notes: ["C4", "E4", "G4"], bass: "C3" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 1.0, s.bass, "cadence"), i * 950);
    });
  } else if (type === "sp-drone") {
    audioEngine.playStep(["C3", "G3"], 3.8, "C2", "cadence");
    const mel = ["E4", "G4", "A4", "G4", "E4", "C4"];
    mel.forEach((n, idx) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], idx === mel.length - 1 ? 1.0 : 0.45, null, "cadence");
      }, 500 + idx * 520);
    });
  } else if (type === "sp-syncopation") {
    const beatMs = 620;
    const clickEvts = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [
      i * beatMs,
      i % 4 === 0 ? "accent" : "tick",
      i % 4 === 0 ? 0.9 : 0.65
    ]);
    audioEngine.playRhythmSequence(clickEvts);
    // Gesangseinsatz bewusst vorgezogen auf "und" (zwischen den Schlägen)
    [
      { ms: Math.round(beatMs * 3.5), notes: ["E4"], dur: 0.35 },
      { ms: Math.round(beatMs * 4.5), notes: ["G4"], dur: 0.45 },
      { ms: Math.round(beatMs * 5.5), notes: ["F4"], dur: 0.35 },
      { ms: Math.round(beatMs * 6.0), notes: ["E4"], dur: 0.65 }
    ].forEach(step => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep(step.notes, step.dur, null, "cadence");
      }, step.ms);
    });
  } else if (type === "sp-poly") {
    const prog = [
      { bass: "C2", top: ["G4"] },
      { bass: "F2", top: ["G4"] },
      { bass: "G2", top: ["G4"] },
      { bass: "C2", top: ["G4"] }
    ];
    prog.forEach((s, idx) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep(s.top, 0.85, s.bass, "cadence");
      }, idx * 920);
    });
  } else if (type === "talk-dense") {
    audioEngine.playStep(["C3", "D3", "E3", "G3", "A3"], 1.55, "C3", "cadence");
  } else if (type === "talk-open") {
    audioEngine.playStep(["C3", "G3", "D4", "A4", "E5"], 1.85, "C2", "cadence");
  } else if (type === "talk-warm") {
    audioEngine.playStep(["F3", "A3", "C4", "E4"], 2.0, "F2", "cadence");
  } else if (type === "talk-sharp") {
    ["E5", "B5", "F5", "C6"].forEach((n, idx) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], 0.16, null, "interval");
      }, idx * 170);
    });
  } else if (type === "talk-drive") {
    const driveEvts = [
      [0, "kick", 0.92], [180, "hat", 0.55], [360, "snare", 0.85], [540, "hat", 0.55],
      [720, "kick", 0.92], [900, "hat", 0.58], [1080, "snare", 0.88], [1260, "kick", 0.72], [1440, "hat", 0.65]
    ];
    audioEngine.playRhythmSequence(driveEvts);
    [
      { ms: 0, n: "C3" }, { ms: 360, n: "Eb3" }, { ms: 720, n: "G3" }, { ms: 1080, n: "Bb3" }, { ms: 1440, n: "C4" }
    ].forEach(p => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([p.n], 0.22, null, "interval");
      }, p.ms);
    });
  } else if (type === "talk-float") {
    audioEngine.playStep(["D4", "A4", "E5"], 1.75, null, "cadence");
    audioEngine.registerTimer(() => {
      audioEngine.playStep(["C4", "G4", "D5"], 1.95, null, "cadence");
    }, 1250);
  } else if (type === "arr-sketch") {
    // Nackte Skizze: nur einzelne Melodie + trockener Grundton
    const steps = [
      { ms: 0,    notes: ["E4"], bass: "C2", dur: 0.75 },
      { ms: 850,  notes: ["G4"], bass: null, dur: 0.75 },
      { ms: 1700, notes: ["A4"], bass: "F2", dur: 0.75 },
      { ms: 2550, notes: ["G4"], bass: "G2", dur: 1.15 }
    ];
    steps.forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "interval"), s.ms);
    });
  } else if (type === "arr-full-layers") {
    // Volles 4-Schichten-Arrangement: Groove + Bass + Harmonie-Polster + Melodie & Antwort-Fill
    const grooveEvts = [
      [0, "kick", 0.85], [425, "hat", 0.45], [850, "snare", 0.78], [1275, "hat", 0.45],
      [1700, "kick", 0.85], [2125, "hat", 0.45], [2550, "snare", 0.8], [2975, "hat", 0.5]
    ];
    audioEngine.playRhythmSequence(grooveEvts);
    const steps = [
      { ms: 0,    notes: ["G3", "C4", "E4", "E5"], bass: "C2", dur: 0.82 },
      { ms: 850,  notes: ["G3", "B3", "D4", "G5"], bass: "E2", dur: 0.82 },
      { ms: 1700, notes: ["A3", "C4", "F4", "A5"], bass: "F2", dur: 0.82 },
      { ms: 2550, notes: ["G3", "C4", "D4", "G5"], bass: "G2", dur: 0.52 },
      { ms: 3000, notes: ["G3", "B3", "D4", "F5"], bass: null, dur: 0.65 }
    ];
    steps.forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-voicing-muddy") {
    // Matschiges Voicing: enge Terzen tief im Bassregister (C2-E2-G2-B2-C3)
    audioEngine.playStep(["C2", "E2", "G2", "B2", "C3"], 1.9, "C2", "cadence");
  } else if (type === "arr-voicing-open") {
    // Offenes Studio-Voicing: Oktave/Quinte unten, warme Terz & Septime luftig oben (C2-G2-E3-B3-D4-G4)
    audioEngine.playStep(["G3", "E4", "B4", "D5", "G5"], 2.1, "C2", "cadence");
  } else if (type === "arr-call-response") {
    // Call & Response: Melodie ruft (Takt 1), Begleit-Lick antwortet in der Gesangspause (Takt 2)
    [
      { ms: 0,    notes: ["E5"], bass: "C3", dur: 0.42 },
      { ms: 440,  notes: ["G5"], bass: null, dur: 0.42 },
      { ms: 880,  notes: ["A5"], bass: "F2", dur: 0.85 },
      // Antwort-Lick in der tieferen Lage während die Hauptstimme pausiert:
      { ms: 1850, notes: ["C4", "E4"], bass: null, dur: 0.32 },
      { ms: 2200, notes: ["D4", "F4"], bass: null, dur: 0.32 },
      { ms: 2550, notes: ["E4", "G4"], bass: "C3", dur: 0.95 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-counterpoint") {
    // Gegenläufiger Kontrapunkt: Obere Melodie steigt (C5 -> D5 -> E5 -> G5), untere Gegenstimme fällt (E4 -> D4 -> C4 -> B3)
    [
      { ms: 0,    notes: ["E4", "C5"], bass: "C3", dur: 0.72 },
      { ms: 780,  notes: ["D4", "D5"], bass: "B2", dur: 0.72 },
      { ms: 1560, notes: ["C4", "E5"], bass: "A2", dur: 0.72 },
      { ms: 2340, notes: ["B3", "G5"], bass: "G2", dur: 1.15 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-reharm-plain") {
    // Dieselbe Melodie (E5 - D5 - C5) über schlichten Grunddreiklängen (C - G - C)
    [
      { ms: 0,    notes: ["G3", "C4", "E5"], bass: "C3", dur: 0.9 },
      { ms: 980,  notes: ["G3", "B3", "D5"], bass: "G2", dur: 0.9 },
      { ms: 1960, notes: ["E3", "G3", "C5"], bass: "C3", dur: 1.35 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-reharm-cinema") {
    // Exakt dieselbe Melodie (E5 - D5 - C5) über cineastischer Reharmonisation (Fmaj7 - Fm6 - Am9)
    [
      { ms: 0,    notes: ["A3", "C4", "E4", "E5"], bass: "F2", dur: 0.95 },
      { ms: 1020, notes: ["Ab3", "C4", "D4", "D5"], bass: "F2", dur: 0.95 },
      { ms: 2040, notes: ["G3", "B3", "E4", "C5"], bass: "A2", dur: 1.45 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  }
}

function bindKnowledgeCustomDemoButtons(rootEl) {
  rootEl.querySelectorAll("[data-play-custom]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const type = btn.dataset.playCustom;
      if (type && type.startsWith("culture-")) {
        playKnowledgeCultureCustomDemo(type);
      } else {
        playKnowledgeHarmonicCustomDemo(type);
      }
    });
  });
}

function parseKnowledgeMidiList(text) {
  return String(text || "").split(",").map(s => parseInt(s.trim(), 10)).filter(n => !Number.isNaN(n));
}

/** Meldet den hörbaren Schritt (Index), am Ende oder beim Stoppen −1. times = Beginn je Schritt in ms. */
function followKnowledgeSteps(onStep, currentId, baseAt, times, endMs) {
  if (typeof onStep !== "function") return;
  let last = -1;
  function update() {
    const elapsedMs = (getAudibleAudioClockSec() - baseAt) * 1000;
    if (currentId !== audioEngine.playbackId || elapsedMs >= endMs) {
      onStep(-1);
      return;
    }
    let index = -1;
    times.forEach((time, i) => { if (elapsedMs >= time) index = i; });
    if (index !== last) {
      last = index;
      onStep(index);
    }
    requestAnimationFrame(update);
  }
  update();
}

/** Ein Akkord über rootMidi: "block", "exact", "arp-up", "arp-down" oder "build" (Ton für Ton, dann alle zusammen). */
function playKnowledgeChord({ offsets, rootMidi = 60, bassMidi = rootMidi - 12, mode = "block", onStep = null }) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  if (!offsets?.length) return;
  const chordNotes = offsets.map(off => midiToNote(rootMidi + off));
  const bassNote = bassMidi !== null ? midiToNote(bassMidi) : null;
  const currentId = audioEngine.playbackId;
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

  if (mode === "exact") {
    audioEngine.playStep(chordNotes, 1.25, bassNote, "cadence", {
      atTime: baseAt, exactVoices: true, guitarVoicing: false, legato: false
    });
  } else if (mode === "arp-up" || mode === "arp-down") {
    const seq = mode === "arp-down" ? chordNotes.slice().reverse() : chordNotes;
    const stepMs = 260;
    seq.forEach((noteName, idx) => {
      const delayMs = idx * stepMs;
      const isLast = idx === seq.length - 1;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([noteName], isLast ? 1.15 : 0.42, null, "interval", {
          atTime: baseAt + delayMs / 1000,
          phrase: sequencePhrasing("arpeggio", idx, seq.length),
          legato: "melody"
        });
      }, Math.max(0, delayMs - 85));
    });
    followKnowledgeSteps(onStep && (i => onStep(i < 0 || mode === "arp-up" ? i : seq.length - 1 - i)),
      currentId, baseAt, seq.map((_, idx) => idx * stepMs), seq.length * stepMs + 800);
  } else if (mode === "build") {
    const stepMs = 310;
    chordNotes.forEach((noteName, idx) => {
      const delayMs = idx * stepMs;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([noteName], 0.48, null, "interval", {
          atTime: baseAt + delayMs / 1000,
          legato: "melody"
        });
      }, Math.max(0, delayMs - 85));
    });
    const fullDelayMs = chordNotes.length * stepMs + 220;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(chordNotes, 1.55, bassNote, "cadence", {
        atTime: baseAt + fullDelayMs / 1000,
        legato: "chord"
      });
    }, Math.max(0, fullDelayMs - 85));
    followKnowledgeSteps(onStep, currentId, baseAt, chordNotes.map((_, idx) => idx * stepMs), fullDelayMs);
  } else {
    audioEngine.playStep(chordNotes, 1.55, bassNote, "cadence", { atTime: baseAt, legato: "chord" });
  }
}

/** Akkordfolge aus "Bass:Ton,Ton,Ton|…" (MIDI-Nummern, Bass darf fehlen). */
function playKnowledgeChordSequence(sequence, customStepMs = 0, onStep = null) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  const rawSteps = String(sequence || "").split("|").map(s => s.trim()).filter(Boolean);
  if (!rawSteps.length) return;
  const stepMs = Number.isFinite(customStepMs) && customStepMs > 0 ? customStepMs : 920;
  const stepSec = stepMs / 1000;
  const currentId = audioEngine.playbackId;
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

  rawSteps.forEach((raw, idx) => {
    const hasBass = raw.includes(":");
    const [bassPart, notesPart] = hasBass ? raw.split(":") : ["", raw];
    const midis = parseKnowledgeMidiList(notesPart);
    if (!midis.length) return;
    const bassNum = parseInt(bassPart, 10);
    const bassNote = !Number.isNaN(bassNum) ? midiToNote(bassNum) : null;
    const chordNotes = midis.map(midiToNote);
    const delayMs = idx * stepMs;
    const isLast = idx === rawSteps.length - 1;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(chordNotes, isLast ? Math.max(1.25, stepSec * 1.15) : stepSec * 1.06, bassNote, "cadence", {
        atTime: baseAt + delayMs / 1000,
        phrase: sequencePhrasing("cadence", idx, rawSteps.length),
        legato: "chord"
      });
    }, Math.max(0, delayMs - 85));
  });
  followKnowledgeSteps(onStep, currentId, baseAt, rawSteps.map((_, idx) => idx * stepMs), rawSteps.length * stepMs + 300);
}

function parseKnowledgeNoteList(text) {
  return String(text || "").split(",").map(s => s.trim()).filter(Boolean);
}

/** Tonleiter aufwärts über liegendem Basston. bassNote = null spielt ohne Bass. */
function playKnowledgeScale(notes, { bassNote = "C3", onStep = null } = {}) {
  const { currentId, baseAt } = startKnowledgePlayback();
  if (bassNote) audioEngine.playStep([], 3.0, bassNote, "cadence", { atTime: baseAt, legato: false });
  notes.forEach((n, idx) => {
    const delayMs = idx * 320;
    const isLast = idx === notes.length - 1;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep([n], isLast ? 1.0 : 0.35, null, "interval", {
        atTime: baseAt + delayMs / 1000,
        phrase: sequencePhrasing("scale", idx, notes.length),
        legato: "melody"
      });
    }, Math.max(0, delayMs - 85));
  });
  followKnowledgeSteps(onStep, currentId, baseAt, notes.map((_, idx) => idx * 320), notes.length * 320 + 700);
}

function playKnowledgeModeVamp(modeObj) {
  const { currentId, baseAt } = startKnowledgePlayback();
  const chords = modeObj?.vampChords || [];
  chords.forEach((ch, idx) => {
    const delayMs = idx * 920;
    const isLast = idx === chords.length - 1;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(ch.slice(1), isLast ? 1.05 : 0.98, ch[0], "cadence", {
        atTime: baseAt + delayMs / 1000,
        phrase: sequencePhrasing("cadence", idx, chords.length),
        legato: "chord"
      });
    }, Math.max(0, delayMs - 85));
  });
}

function bindKnowledgeHarmonyAndModeButtons(rootEl) {
  // Charakter-Wendung eines Modus über liegendem Grundton (wie „Charakterton & Klangfarbe“)
  rootEl.querySelectorAll("[data-play-mode-turn]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const modeDef = typeof MODES_TRAINING_DATA !== "undefined" ? MODES_TRAINING_DATA[btn.dataset.playModeTurn] : null;
      const offsets = modeDef?.charTurn || modeDef?.intervals;
      if (!offsets?.length) return;
      const currentId = audioEngine.playbackId;
      const stepMs = 420;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      audioEngine.playStep([], (offsets.length * stepMs + 900) / 1000, "C3", "cadence", { atTime: baseAt, legato: false });
      offsets.forEach((semi, idx) => {
        const delayMs = idx * stepMs;
        const isLast = idx === offsets.length - 1;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([midiToNote(60 + semi)], isLast ? 1.0 : (stepMs / 1000) * 1.08, null, "interval", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("scale", idx, offsets.length),
            legato: "melody"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-inst]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const style = btn.dataset.style || "piano";
      const notes = (btn.dataset.notes || "").split(",").map(s => s.trim()).filter(Boolean);
      const dur = parseFloat(btn.dataset.dur || "1.35");
      const stepMs = parseInt(btn.dataset.step || "0", 10);
      const articulation = btn.dataset.articulation || "auto";
      audioEngine.playInstrumentSample(style, notes, dur, stepMs, 1.0, { articulation });
    });
  });

  rootEl.querySelectorAll("[data-play-ensemble]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      if (typeof audioEngine.playInstrumentEnsembleDemo === "function") {
        audioEngine.playInstrumentEnsembleDemo(btn.dataset.playEnsemble);
      }
    });
  });

  const findMode = id => typeof MODES_ENCYCLOPEDIA !== "undefined" ? MODES_ENCYCLOPEDIA.find(m => m.id === id) : null;
  rootEl.querySelectorAll("[data-play-mode-scale]").forEach(btn => {
    btn.addEventListener("click", () => {
      const notes = parseKnowledgeNoteList(findMode(btn.dataset.playModeScale)?.notes);
      if (notes.length) playKnowledgeScale(notes);
    });
  });

  rootEl.querySelectorAll("[data-play-mode-vamp]").forEach(btn => {
    btn.addEventListener("click", () => playKnowledgeModeVamp(findMode(btn.dataset.playModeVamp)));
  });

  rootEl.querySelectorAll("[data-play-key-cadence]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const rootMidi = parseInt(btn.dataset.playKeyCadence || "60", 10);
      const keyMode = btn.dataset.keyMode === "minor" ? "minor" : "major";
      const prog = keyMode === "minor"
        ? [
            { rootOff: 0,  triad: [0, 3, 7] },
            { rootOff: 5,  triad: [5, 8, 12] },
            { rootOff: 7,  triad: [7, 11, 14] },
            { rootOff: 0,  triad: [0, 3, 7] }
          ]
        : [
            { rootOff: 0,  triad: [0, 4, 7] },
            { rootOff: 5,  triad: [5, 9, 12] },
            { rootOff: 7,  triad: [7, 11, 14] },
            { rootOff: 0,  triad: [0, 4, 7] }
          ];
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      prog.forEach((step, idx) => {
        const delayMs = idx * 720;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          const chordNotes = step.triad.map(off => midiToNote(rootMidi + off));
          const bassNote = midiToNote(rootMidi + step.rootOff - 12);
          audioEngine.playStep(chordNotes, idx === 3 ? 1.05 : 0.77, bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, prog.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-chord-offsets]").forEach(btn => {
    btn.addEventListener("click", () => {
      const bassAttr = btn.dataset.chordBass;
      const rootMidi = parseInt(btn.dataset.chordRoot || "60", 10);
      playKnowledgeChord({
        offsets: parseKnowledgeMidiList(btn.dataset.playChordOffsets),
        rootMidi,
        mode: btn.dataset.chordPlayMode || "block",
        bassMidi: bassAttr === "none" ? null : (Number.isNaN(parseInt(bassAttr, 10)) ? rootMidi - 12 : parseInt(bassAttr, 10))
      });
    });
  });

  rootEl.querySelectorAll("[data-play-jazz-progression]").forEach(btn => {
    btn.addEventListener("click", () => playJazzExample(btn.dataset.playJazzProgression));
  });

  rootEl.querySelectorAll("[data-play-jazz-phrase]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [exampleKey, feel, soloFlag] = String(btn.dataset.playJazzPhrase || "").split(":");
      if (typeof playJazzPhraseArticleExample === "function") {
        playJazzPhraseArticleExample(exampleKey, feel || null, { isolated: soloFlag === "solo" });
      }
    });
  });

  rootEl.querySelectorAll("[data-play-chord-seq]").forEach(btn => {
    btn.addEventListener("click", () => {
      playKnowledgeChordSequence(btn.dataset.playChordSeq, parseInt(btn.dataset.stepMs || "", 10));
    });
  });
}

function bindKnowledgeCircleAudioButtons(rootEl) {
  rootEl.querySelectorAll("[data-play-cof-chord]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const midis = String(btn.dataset.playCofChord || "").split(",").map(Number).filter(n => !Number.isNaN(n));
      if (!midis.length) return;
      const bassMidi = parseInt(btn.dataset.cofBass || "", 10);
      const chordNotes = midis.map(midiToNote);
      const bassNote = !Number.isNaN(bassMidi) ? midiToNote(bassMidi) : null;
      audioEngine.playStep(chordNotes, 1.05, bassNote, "cadence");
    });
  });

  rootEl.querySelectorAll("[data-play-cof-scale]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const midis = String(btn.dataset.playCofScale || "").split(",").map(Number).filter(n => !Number.isNaN(n));
      if (!midis.length) return;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      midis.forEach((m, idx) => {
        const delayMs = idx * 290;
        const isLast = idx === midis.length - 1;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([midiToNote(m)], isLast ? 0.95 : 0.32, null, "interval", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("scale", idx, midis.length),
            legato: "melody"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-cof-mod]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const baseMidi = parseInt(btn.dataset.playCofMod || "60", 10);
      const keyMode = btn.dataset.keyMode === "minor" ? "minor" : "major";
      const bassFor = m => midiToNote(m >= 58 ? m - 12 : m);
      const prog = keyMode === "minor"
        ? [
            { chord: [0, 3, 7], bass: 0 },
            { chord: [5, 8, 12], bass: 5 },
            { chord: [5, 7, 11, 14], bass: 10 },
            { chord: [3, 7, 12], bass: 3 }
          ]
        : [
            { chord: [0, 4, 7], bass: 0 },
            { chord: [0, 4, 9], bass: 9 },
            { chord: [0, 2, 6, 9], bass: 2 },
            { chord: [-1, 2, 7], bass: 7 }
          ];
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      prog.forEach((step, idx) => {
        const delayMs = idx * 780;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          const chordNotes = step.chord.map(o => midiToNote(baseMidi + o));
          const bassNote = bassFor(baseMidi + step.bass);
          audioEngine.playStep(chordNotes, idx === 3 ? 1.12 : 0.83, bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, prog.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });
}

/** Verbindet alle interaktiven Audio-Buttons im Wissens-Bereich. */
function bindKnowledgeAudioButtons(rootEl) {
  bindKnowledgeNavAndToolButtons(rootEl);
  bindKnowledgeProductionAudioButtons(rootEl);
  bindKnowledgeTabAndMelodyButtons(rootEl);
  bindKnowledgeCounterpointButtons(rootEl);
  bindKnowledgeIntervalAndNoteButtons(rootEl);
  bindKnowledgeCustomDemoButtons(rootEl);
  bindKnowledgeHarmonyAndModeButtons(rootEl);
  bindKnowledgeCircleAudioButtons(rootEl);
  if (typeof bindKnowledgeFigures === "function") bindKnowledgeFigures(rootEl);
}
