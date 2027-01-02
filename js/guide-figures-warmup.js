// Lauscher – Anleitung zum Einsingen: die vier Phasen als Bild mit Klang, Tonumfänge im Vergleich und Programme mit ihrer Dauer.
// Aufbau und Bausteine: js/guide-figures.js. Übungen, Programme und Klänge: js/warmup.js. Texte: knowledge/guides/09-warmup.js.
"use strict";

// ---------- Die vier Phasen ----------

const GUIDE_WARMUP_TONIC = 60;
// Je Phase die Übung, die das Bild zeigt (WARMUP_STEP_CATALOG)
const GUIDE_WARMUP_STEPS = Object.freeze({ breath: "breath-circle", resonance: "siren-fifth", arpeggio: "octave-staccato", choir: "choir-cadence" });
// Stimmen des Schlussakkords von unten, Abstand zum Bass in Halbtönen wie in js/warmup.js
const GUIDE_WARMUP_CHOIR = Object.freeze([["bass", 0], ["tenor", 7], ["alto", 12], ["soprano", 16]]);
const GUIDE_WARMUP_BEAT_MS = 60000 / WARMUP_DEFAULT_BPM;

/** „1 Atem“ → „Atem“, wie auf den Knöpfen der Übung */
function getGuideWarmupPhaseName(phase, steps) {
  return getWarmupPhasePillLabel(phase, steps).replace(/^\d+\s+/, "");
}

/** Atemkurve: je Abschnitt eine gleich breite Spalte, oben ist die Lunge voll */
function buildGuideBreathSVG(phases) {
  const colW = KFIG_WIDTH / phases.length;
  const [full, empty] = [16, 74];
  const levelAfter = { inhale: full, hold: full, exhale: empty, rest: empty };
  let from = empty;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 124" aria-hidden="true" focusable="false">${phases.map(({ cue, sec, de, en }, i) => {
    const x = GUIDE_ROUND(i * colW);
    const end = GUIDE_ROUND(x + colW);
    const mid = GUIDE_ROUND(x + colW / 2);
    const to = levelAfter[cue];
    const curve = `C${mid} ${from} ${mid} ${to} ${end} ${to}`;
    const html = `<g class="guide-breath" data-kf-step="${i}"><path class="guide-breath-area" d="M${x} ${empty + 8}V${from}${curve}V${empty + 8}Z"/><path class="guide-breath-line" d="M${x} ${from}${curve}"/></g>` +
      `<text class="kf-degree" x="${clampGuideTextX(tr(de, en), mid)}" y="101">${escapeHtml(tr(de, en))}</text>` +
      `<text class="kf-line-text" x="${mid}" y="118">${escapeHtml(formatGuideSeconds(sec))}</text>`;
    from = to;
    return html;
  }).join("")}</svg>`;
}

function formatGuideSeconds(sec) {
  return tf("{n} s", "{n} s", { n: sec.toLocaleString(getAppLanguage(), { maximumFractionDigits: 1 }) });
}

/** Gleitkurve der Sirene mit ihren Wendepunkten */
function buildGuideSirenSVG({ sirenWaypoints }) {
  const top = Math.max(...sirenWaypoints.map(({ semi }) => semi));
  const x = frac => GUIDE_ROUND(40 + frac * (KFIG_WIDTH - 80));
  const y = semi => GUIDE_ROUND(98 - semi / top * 68);
  const points = Array.from({ length: 49 }, (_, i) => `${x(i / 48)} ${y(evalWarmupSirenSemi(sirenWaypoints, i / 48))}`);
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 124" aria-hidden="true" focusable="false"><path class="guide-siren" d="M${points.join("L")}"/>` +
    sirenWaypoints.map(({ tFrac, semi }, i) => buildGuidePill({
      id: i, step: i, x: x(tFrac), y: y(semi), text: midiToGermanNote(GUIDE_WARMUP_TONIC + semi), role: semi ? "fifth" : "root", w: 42, h: 30
    })).join("") + "</svg>";
}

/** Tonfolge als Stufen auf ihrer Höhe */
function buildGuideContourSVG(step) {
  const degrees = getWarmupDegrees(step);
  const top = Math.max(...step.semitones);
  const gap = (KFIG_WIDTH - 50) / (degrees.length - 1);
  const points = step.semitones.map((semi, i) => [GUIDE_ROUND(25 + i * gap), GUIDE_ROUND(102 - semi / top * 80)]);
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 124" aria-hidden="true" focusable="false"><path class="guide-siren" d="M${points.map(point => point.join(" ")).join("L")}"/>` +
    points.map(([x, y], i) => buildGuidePill({ id: i, step: i, x, y, text: degrees[i], role: getFigureToneRole(degrees[i]), w: 32, h: 30 })).join("") + "</svg>";
}

registerKnowledgeFigure("guide-warmup-phases", {
  initial: () => ({ phase: "breath" }),
  controls: () => [{
    key: "phase", label: getLocalizedCategoryHelpGuide("warmup").phases.group, variant: "words",
    options: WARMUP_PHASES.map(phase => ({ value: phase.id, label: getGuideWarmupPhaseName(phase) }))
  }],
  stage: ({ phase }) => {
    const step = WARMUP_STEP_CATALOG[GUIDE_WARMUP_STEPS[phase]];
    if (phase === "breath") {
      return { html: buildGuideBreathSVG(step.cyclePhases), label: step.cyclePhases.map(({ de, en, sec }) => `${tr(de, en)} ${formatGuideSeconds(sec)}`).join(", ") };
    }
    if (phase === "resonance") {
      return { html: buildGuideSirenSVG(step), label: step.sirenWaypoints.map(({ semi }) => midiToGermanNote(GUIDE_WARMUP_TONIC + semi)).join(" → ") };
    }
    if (phase === "arpeggio") return { html: buildGuideContourSVG(step), label: getWarmupDegrees(step).join(" – ") };
    const voices = GUIDE_WARMUP_CHOIR.map(([id, semi], i) => ({ i, name: getLocalizedWarmupVoiceRange(id).label, note: midiToGermanNote(getWarmupChoirBass(GUIDE_WARMUP_TONIC) + semi) }));
    return {
      html: buildFigureBeatGridSVG({
        beats: 7, edge: 4, rowH: 29, beatLines: false,
        rows: [...voices].reverse().map(({ i, name, note }) => ({ label: name, bars: [{ at: i, len: 7 - i, cls: "is-on", text: note, step: i }] }))
      }),
      label: voices.map(({ name, note }) => `${name} ${note}`).join(", ")
    };
  },
  caption: ({ phase }) => getLocalizedCategoryHelpGuide("warmup").phases.texts[phase],
  actions: getFigureListenAction,
  play: ({ phase }, action, mark) => playGuideWarmupPhase(phase, mark)
});

/** Spielt eine kurze Runde mit den Klängen der Übung */
function playGuideWarmupPhase(phase, mark) {
  const step = WARMUP_STEP_CATALOG[GUIDE_WARMUP_STEPS[phase]];
  const tonic = GUIDE_WARMUP_TONIC;
  const { currentId, baseAt } = startKnowledgePlayback();
  const at = (ms, run) => audioEngine.registerTimer(() => { if (audioEngine.playbackId === currentId) run(); }, ms);
  const times = [];
  let ms = 60;
  if (phase === "breath") {
    for (const { cue, sec } of step.cyclePhases) {
      at(ms, () => audioEngine.playWarmupBreathCue(cue, getWarmupBreathBaseMidi(tonic), sec));
      times.push(ms);
      ms += sec * 1000;
    }
  } else if (phase === "resonance") {
    const lenMs = step.glideBeats * GUIDE_WARMUP_BEAT_MS;
    at(ms, () => audioEngine.playWarmupSirenGlide(step.sirenWaypoints.map(({ tFrac, semi }) => ({ tFrac, midi: tonic + semi })), lenMs / 1000));
    times.push(...step.sirenWaypoints.map(({ tFrac }) => ms + Math.max(0, tFrac * lenMs - 250)));
    ms += lenMs;
  } else if (phase === "arpeggio") {
    step.semitones.forEach((semi, i) => {
      const lenMs = step.noteBeats[i] * GUIDE_WARMUP_BEAT_MS;
      const isLast = i === step.semitones.length - 1;
      at(ms, () => audioEngine.playWarmupNotes("piano-voice", [midiToNote(tonic + semi)], lenMs / 1000 * (isLast ? 1 : 0.56)));
      times.push(ms);
      ms += lenMs;
    });
  } else {
    const endMs = ms + 7 * GUIDE_WARMUP_BEAT_MS;
    for (const [, semi] of GUIDE_WARMUP_CHOIR) {
      const lenSec = (endMs - ms) / 1000;
      at(ms, () => audioEngine.playWarmupNotes("voice", [midiToNote(getWarmupChoirBass(tonic) + semi)], lenSec));
      times.push(ms);
      ms += GUIDE_WARMUP_BEAT_MS;
    }
    ms = endMs;
  }
  followKnowledgeSteps(mark, currentId, baseAt, times, ms + 200);
}

// ---------- Tonumfang ----------

/** Tiefster und höchster Ton eines Umfangs, gelesen aus seiner Angabe „C4–E5“ */
function getGuideWarmupRange(id) {
  return WARMUP_VOICE_RANGES[id].subEn.split("–").map(noteToMidi);
}

registerKnowledgeFigure("guide-warmup-range", {
  initial: () => ({ voice: "mixed" }),
  controls: () => [{
    key: "voice", label: getLocalizedCategoryHelpGuide("warmup").range.group, variant: "words",
    options: Object.keys(WARMUP_VOICE_RANGES).map(value => ({ value, label: getLocalizedWarmupVoiceRange(value).label, cls: value === "mixed" ? "is-wide" : "" }))
  }],
  stage: ({ voice }) => {
    const ids = Object.keys(WARMUP_VOICE_RANGES);
    const all = ids.map(getGuideWarmupRange);
    const low = Math.min(...all.map(([from]) => from));
    return {
      html: buildFigureBeatGridSVG({
        beats: Math.max(...all.map(([, to]) => to)) - low + 1, edge: 2, rowH: 28, beatLines: false,
        rows: ids.map((id, i) => {
          const isOn = id === voice;
          const [from, to] = all[i];
          const bar = { at: from - low, len: to - from + 1, cls: isOn ? "is-on" : "" };
          return { label: getLocalizedWarmupVoiceRange(id).label, bars: [isOn ? { ...bar, text: `${midiToGermanNote(from)} – ${midiToGermanNote(to)}`, step: 0 } : bar] };
        })
      }),
      label: ids.map((id, i) => `${getLocalizedWarmupVoiceRange(id).label}: ${all[i].map(midi => midiToGermanNote(midi)).join(" – ")}`).join("; ")
    };
  },
  caption: ({ voice }) => {
    const { texts } = getLocalizedCategoryHelpGuide("warmup").range;
    return texts[voice] || texts.other;
  },
  actions: () => [{ id: "play", label: getLocalizedCategoryHelpGuide("warmup").range.play }],
  play: ({ voice }, action, mark) => {
    const midis = getGuideWarmupRange(voice);
    playGuideSteps(midis.map((midi, i) => ({ ms: i * 900, midis: [midi], dur: 0.85, step: 0 })), 2000, mark);
  }
});

// ---------- Programme ----------

/** Dauer im üblichen Tempo und die Phasen, direkt aus dem Programm */
function getGuideWarmupProgram(id) {
  const steps = getWarmupStepsForPreset(id);
  const seconds = steps.reduce((sum, step) => sum + getWarmupStepRoundCount(step) * getWarmupRoundDurationSec(step), 0);
  return { minutes: Math.round(seconds / 60), phases: WARMUP_PHASES.filter(phase => steps.some(step => step.phaseId === phase.id)).map(phase => getGuideWarmupPhaseName(phase, steps)) };
}

registerGuideLayout("warmup", () => {
  const { range, keyboard } = getLocalizedCategoryHelpGuide("warmup");
  return [
    { heading: "phases", figure: "guide-warmup-phases" },
    { heading: "range", figure: "guide-warmup-range", note: range.note },
    {
      heading: "programs", list: WARMUP_PRESETS.map(({ id }) => {
        const { minutes, phases } = getGuideWarmupProgram(id);
        return { category: "warmup", section: id, name: getLocalizedWarmupPreset(id).title, text: `${tf("ca. {n} Min.", "about {n} min", { n: minutes })} · ${phases.map(escapeHtml).join(", ")}` };
      })
    },
    { heading: "buttons", buttons: ["voiceRange", "warmupSound", "tempo", "semitone", "again"], note: keyboard }
  ];
});
