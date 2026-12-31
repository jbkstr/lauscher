// =====================================================
// „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
// Unterübungen „Intervalle treffen“ (sing-interval) und „Stufen treffen“ (sing-degree):
// Lauscher spielt vor, dann singst du, und das Mikrofon (js/pitch-capture.js) hört zu.
// Ablauf je Aufgabe: Vorspielen (Mikro taub) → Nachhall abwarten → Zuhören → Auswerten.
// Nie gleichzeitig, weil ohne Echo-Unterdrückung sonst das Klavier statt der Stimme erkannt würde.
// Die Wertung ist bewusst großzügig und oktavunabhängig; Cent-Zahlen werden nie angezeigt.
// =====================================================

// Bequemer Tonraum je Stimmlage (MIDI), passend zu den Stimmlagen des Einsing-Helfers
"use strict";

const SING_MATCH_VOICE_SPANS = {
  mixed:   [60, 76],
  soprano: [62, 81],
  alto:    [57, 74],
  tenor:   [48, 67],
  bass:    [43, 62]
};
const SING_MATCH_VOICE_ORDER = ["mixed", "soprano", "alto", "tenor", "bass"];

const SING_MATCH_CONFIG = Object.freeze({
  hitToleranceSemis: 0.65,   // großzügig: gut ein halber Halbton daneben zählt noch als Treffer
  closeToleranceSemis: 0.3,  // darüber: Treffer mit Richtungshinweis („ein Hauch zu hoch“)
  nearMissSemis: 1.6,        // bis hier: „Fast – etwas zu hoch/tief“
  onsetSkipMs: 150,          // Anschleifen & Konsonanten am Tonanfang ignorieren
  stableStepSemis: 0.45,     // max. Sprung zwischen zwei Messpunkten innerhalb eines Tons
  stableSpreadSemis: 0.7,    // max. Abstand zum Median des Tons
  maxGapMs: 140,
  minRunMs: 300,             // so lange muss ein Ton stehen, damit er zählt
  earlyHitMs: 650,           // so lange im Ziel → sofort als Treffer werten
  silenceEndMs: 950,         // Stille nach einem gültigen Ton → Auswertung
  maxListenMs: 6500,
  settleMinMs: 220,
  settleMaxMs: 1500,
  settleQuietDb: 7,
  hopMs: 25,
  idleMicCloseMs: 45000,     // Mikrofon nach so langer Pause automatisch schließen
  autoNextDelayMs: 1700,
  traceWindowMs: 6500
});

const _singMatch = {
  phase: "idle",             // idle | starting | prompt | settle | listen | result
  token: 0,
  autoNextToken: -1,         // Runde, nach der „Automatisch weiter“ ansteht (hinfällig, sobald token weiterzählt)
  ex: null,
  frames: [],
  listenStartAt: 0,
  settleStartAt: 0,
  settleTimer: 0,
  idleTimer: 0,
  rafId: 0,
  lastFrame: null,
  result: null,
  showGuide: false,
  micError: "",
  colors: null
};

// ---------- Stimmlage ----------

function getSingMatchVoiceId() {
  const id = state?.profile?.singVoiceRange;
  return SING_MATCH_VOICE_SPANS[id] ? id : "mixed";
}

function hasChosenSingMatchVoice() {
  return Boolean(SING_MATCH_VOICE_SPANS[state?.profile?.singVoiceRange]);
}

function getSingMatchVoiceSpan(voiceId = getSingMatchVoiceId()) {
  return SING_MATCH_VOICE_SPANS[voiceId] || SING_MATCH_VOICE_SPANS.mixed;
}

function getSingMatchVoiceLabel(voiceId = getSingMatchVoiceId()) {
  if (typeof getLocalizedWarmupVoiceRange === "function") {
    return getLocalizedWarmupVoiceRange(voiceId);
  }
  return { id: voiceId, label: voiceId, sub: "" };
}

function setSingMatchVoiceRange(voiceId) {
  if (!SING_MATCH_VOICE_SPANS[voiceId]) return;
  if (!state.profile) state.profile = createDefaultProfile();
  const changed = state.profile.singVoiceRange !== voiceId;
  state.profile.singVoiceRange = voiceId;
  saveUserProfile(state.profile);
  state.singDegreeSessionTonic = null;
  closeSingMatchVoicePopover();
  if (changed && state.currentView === "exercise" && isSingMatchMode(state.currentExercise?.type)) {
    stopPlayback();
    generateExercise();
  } else {
    syncSingMatchVoiceChip();
  }
}

// ---------- Texte ----------

function getSingMatchModeTitle(mode) {
  if (mode === "sing-degree") return tr("Stufen treffen", "Sing Degrees");
  if (mode === "sing-voice") return tr("Eine Stimme nachsingen", "Sing a voice back");
  if (mode === "sing-sight") return tr("Vom Blatt singen", "Sight-Singing");
  if (mode === "sing-melody") return tr("Melodien treffen", "Sing Melodies");
  return tr("Intervalle treffen", "Sing Intervals");
}

function getSingIntervalLevelLabel(lvl) {
  const names = {
    1: tr("Einsteiger", "Beginner"),
    2: tr("Dur 1–4", "Major 1–4"),
    3: tr("Dur 5–8", "Major 5–8"),
    4: tr("Alle Dur-Intervalle", "All Major Intervals"),
    5: tr("Alle Intervalle", "All Intervals"),
    6: `${tr("Moll", "Minor")} • ${tr("Einsteiger", "Beginner")}`,
    7: tr("Moll 1–4", "Minor 1–4"),
    8: tr("Moll 5–8", "Minor 5–8"),
    9: tr("Alle Moll-Intervalle", "All Minor Intervals")
  };
  return names[lvl] || names[1];
}

function getSingDegreeLevelLabel(lvl) {
  const lab = (syl) => getSolfegeDisplayLabel(syl, "major");
  const names = {
    1: `${lab("Do")}, ${lab("Mi")}, ${lab("Sol")}`,
    2: `${lab("Do")}–${lab("Fa")}`,
    3: `${lab("Sol")}–${lab("Do")}`,
    4: tr("Ganze Dur-Tonleiter", "Full Major Scale"),
    5: tr("Ganze Moll-Tonleiter", "Full Minor Scale"),
    6: tr("Harmonisch Moll", "Harmonic Minor")
  };
  return names[lvl] || names[1];
}

function getSingIntervalDirectionLabel(dir = state?.settings?.singIntervalDirection) {
  if (dir === "down") return tr("Abwärts", "Descending");
  if (dir === "mixed") return tr("Gemischt", "Mixed");
  return tr("Aufwärts", "Ascending");
}

function getSingMatchSummaryText(mode, includeCategory = true) {
  if (mode === "sing-degree") {
    const lvl = parseInt(state.settings.singDegreeDifficulty, 10) || 1;
    const text = `${formatLevelName(lvl)} (${getSingDegreeLevelLabel(lvl)})`;
    return includeCategory ? `${getSingMatchModeTitle(mode)} • ${text}` : text;
  }
  if (mode === "sing-sight" || mode === "sing-voice") {
    const lvl = getExerciseModeCurrentLevel(mode);
    const text = `${formatLevelName(lvl)} (${getExerciseModeLevelLabel(mode, lvl)})`;
    return includeCategory ? `${getSingMatchModeTitle(mode)} • ${text}` : text;
  }
  if (mode === "sing-melody") {
    const lvl = parseInt(state.settings.singMelodyDifficulty, 10) || 1;
    const lbl = typeof getSingMelodyLevelLabel === "function" ? getSingMelodyLevelLabel(lvl) : "";
    const text = lbl ? `${formatLevelName(lvl)} (${lbl})` : formatLevelName(lvl);
    return includeCategory ? `${getSingMatchModeTitle(mode)} • ${text}` : text;
  }
  const lvl = parseInt(state.settings.singIntervalDifficulty, 10) || 1;
  const text = `${formatLevelName(lvl)} (${getSingIntervalLevelLabel(lvl)}) • ${getSingIntervalDirectionLabel()}`;
  return includeCategory ? `${getSingMatchModeTitle(mode)} • ${text}` : text;
}

function getSingMatchMicErrorText(reason) {
  if (reason === "insecure") return tr("Das Mikrofon ist nur über HTTPS oder localhost verfügbar.", "The microphone is only available via HTTPS or localhost.");
  if (reason === "denied") return tr("Mikrofon-Zugriff verweigert – bitte in den Browser- bzw. App-Einstellungen erlauben.", "Microphone access denied — please allow it in your browser or app settings.");
  if (reason === "notfound") return tr("Kein Mikrofon gefunden.", "No microphone found.");
  return tr("Das Mikrofon konnte nicht gestartet werden.", "The microphone could not be started.");
}

// ---------- Auswertung (reine Funktionen, ohne DOM) ----------

function foldSingMatchSemis(diff) {
  let x = diff % 12;
  if (x > 6) x -= 12;
  if (x < -6) x += 12;
  return x;
}

function medianOfNumbers(values) {
  if (!values.length) return NaN;
  const sorted = values.slice().sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Zerlegt Messpunkte in stabile Töne. Liefert nur Töne mit Mindestdauer:
 * [{ startT, endT, durationMs, median }]
 */
function findSungPitchRuns(frames, cfg = SING_MATCH_CONFIG) {
  const rawRuns = [];
  let cur = null;
  const close = () => {
    if (cur) rawRuns.push(cur);
    cur = null;
  };
  for (const f of frames || []) {
    const voiced = f && f.voiced && Number.isFinite(f.midi);
    if (!voiced) {
      if (cur && f && f.t - cur.lastT > cfg.maxGapMs) close();
      continue;
    }
    if (cur) {
      const jump = Math.abs(f.midi - cur.lastMidi);
      const spread = Math.abs(f.midi - medianOfNumbers(cur.midis));
      if (f.t - cur.lastT > cfg.maxGapMs || jump > cfg.stableStepSemis || spread > cfg.stableSpreadSemis) close();
    }
    if (!cur) cur = { startT: f.t, lastT: f.t, lastMidi: f.midi, midis: [], times: [] };
    cur.midis.push(f.midi);
    cur.times.push(f.t);
    cur.lastT = f.t;
    cur.lastMidi = f.midi;
  }
  close();

  const runs = [];
  rawRuns.forEach(run => {
    const keepFrom = run.startT + cfg.onsetSkipMs;
    let kept = [];
    let firstT = null;
    run.times.forEach((t, i) => {
      if (t >= keepFrom) {
        kept.push(run.midis[i]);
        if (firstT === null) firstT = t;
      }
    });
    if (kept.length < 3) {
      kept = run.midis.slice();
      firstT = run.startT;
    }
    const durationMs = run.lastT - firstT + cfg.hopMs;
    if (durationMs < cfg.minRunMs) return;
    runs.push({ startT: firstT, endT: run.lastT, durationMs, median: medianOfNumbers(kept) });
  });
  return runs;
}

/**
 * Bewertet gesungene Messpunkte gegen den Zielton (oktavunabhängig, großzügig).
 * status: "hit" | "miss" | "none"; deviation = gefaltete Abweichung in Halbtönen (+ = zu hoch)
 */
function evaluateSungPitch(frames, targetMidi, cfg = SING_MATCH_CONFIG) {
  const runs = findSungPitchRuns(frames, cfg);
  if (!runs.length) return { status: "none", runs };
  const scored = runs.map(run => ({ ...run, deviation: foldSingMatchSemis(run.median - targetMidi) }));
  const hits = scored.filter(r => Math.abs(r.deviation) <= cfg.hitToleranceSemis);
  const pool = hits.length ? hits : scored;
  const best = pool.reduce((a, b) => (b.durationMs > a.durationMs ? b : a));
  const dev = best.deviation;
  const direction = dev > cfg.closeToleranceSemis ? "high" : (dev < -cfg.closeToleranceSemis ? "low" : "center");
  return {
    status: hits.length ? "hit" : "miss",
    sungMidi: best.median,
    deviation: dev,
    direction,
    nearMiss: !hits.length && Math.abs(dev) <= cfg.nearMissSemis,
    durationMs: best.durationMs,
    runs: scored
  };
}

const SING_SEQUENCE_CONFIG = Object.freeze({
  hitToleranceSemis: 0.65,
  closeToleranceSemis: 0.3,
  nearMissSemis: 1.6,
  onsetSkipMs: 120,
  stableStepSemis: 0.55,
  stableSpreadSemis: 0.85,
  maxGapMs: 140,
  minRunMs: 220,
  minVoicedFraction: 0.5,
  hopMs: 25,
  mergeSamePitchGapMs: 420,
  mergeSamePitchSemis: 0.65,
  maxTransitionRunMs: 260,
  missingPenalty: 2.2,
  extraPenalty: 1.4,
  transitionExtraPenalty: 0.65,
  maxMatchDeviationSemis: 3.5,
  octaveShifts: Object.freeze([-24, -12, 0, 12, 24])
});

// MIDI-Dezimalwerte und aufsummierte DP-Kosten können Rundungsfehler enthalten.
const SING_SEQUENCE_EPSILON = 1e-9;

/**
 * Stabile Phrasentöne mit ihrer tatsächlichen Dauer und optionaler Zusammenführung.
 */
function extractSungSequenceRuns(frames, options = {}) {
  const { cfg = SING_SEQUENCE_CONFIG, allowImmediateRepeats = false } = options;
  // Die Einton-Segmentierung kürzt beim Anschleifen auch die Dauer.
  // Für Übergänge und Atempausen brauchen wir die ungekürzten Run-Grenzen.
  const segmentationCfg = {
    ...cfg,
    stableStepSemis: cfg.stableStepSemis + SING_SEQUENCE_EPSILON,
    stableSpreadSemis: cfg.stableSpreadSemis + SING_SEQUENCE_EPSILON
  };
  const trimmedRuns = findSungPitchRuns(frames, { ...segmentationCfg, minRunMs: 0 });
  const trimmedByEnd = new Map(trimmedRuns.map(run => [run.endT, run]));
  const rawRuns = findSungPitchRuns(frames, { ...segmentationCfg, onsetSkipMs: 0 });
  const runs = [];
  let frameIndex = 0;

  for (const raw of rawRuns) {
    // Vereinzelte Pitch-Spikes können durch maxGapMs eine lange Zeitspanne
    // überbrücken. Ein gültiger Ton braucht auch genügend stimmhafte Messpunkte.
    let voicedCount = 0;
    while (frameIndex < frames.length) {
      const frame = frames[frameIndex];
      if (frame && frame.t > raw.endT) break;
      if (frame && frame.t >= raw.startT && frame.voiced && Number.isFinite(frame.midi)) {
        voicedCount++;
      }
      frameIndex++;
    }
    const voicedMs = voicedCount * cfg.hopMs;
    const minVoicedFraction = cfg.minVoicedFraction ?? SING_SEQUENCE_CONFIG.minVoicedFraction;
    if (voicedMs < cfg.minRunMs || voicedMs < raw.durationMs * minVoicedFraction) continue;

    const next = { ...raw, median: trimmedByEnd.get(raw.endT)?.median ?? raw.median };
    const prev = runs[runs.length - 1];
    if (!allowImmediateRepeats && prev &&
        Math.abs(next.median - prev.median) <= cfg.mergeSamePitchSemis + SING_SEQUENCE_EPSILON &&
        next.startT - prev.endT <= cfg.mergeSamePitchGapMs) {
      const durationMs = prev.durationMs + next.durationMs;
      prev.median = (prev.median * prev.durationMs + next.median * next.durationMs) / durationMs;
      prev.endT = next.endT;
      prev.durationMs = durationMs;
    } else {
      runs.push(next);
    }
  }

  return runs.map(run => ({ ...run, isTransition: run.durationMs <= cfg.maxTransitionRunMs }));
}

/** Minimale Kosten einer monotonen Zuordnung für eine feste Oktavlage. */
function alignSungSequenceRuns(runs, targets, cfg) {
  const n = targets.length;
  const m = runs.length;
  const cells = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));
  cells[0][0] = { cost: 0, hits: 0, step: null };

  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      const consider = (previous, cost, hits, step) => {
        const candidate = { cost: previous.cost + cost, hits: previous.hits + hits, step };
        const current = cells[i][j];
        if (!current || candidate.cost < current.cost - SING_SEQUENCE_EPSILON ||
            (Math.abs(candidate.cost - current.cost) <= SING_SEQUENCE_EPSILON &&
             candidate.hits > current.hits)) {
          cells[i][j] = candidate;
        }
      };
      if (i && j) {
        const absDev = Math.abs(runs[j - 1].median - targets[i - 1]);
        if (absDev <= cfg.maxMatchDeviationSemis + SING_SEQUENCE_EPSILON) {
          const isHit = absDev <= cfg.hitToleranceSemis + SING_SEQUENCE_EPSILON;
          consider(cells[i - 1][j - 1], isHit ? absDev * 0.5 : absDev, isHit ? 1 : 0, "match");
        }
      }
      if (i) {
        consider(cells[i - 1][j], cfg.missingPenalty, 0, "missing");
      }
      if (j) {
        const penalty = runs[j - 1].isTransition ? cfg.transitionExtraPenalty : cfg.extraPenalty;
        consider(cells[i][j - 1], penalty, 0, "extra");
      }
    }
  }

  const runIndices = Array(n).fill(null);
  let i = n;
  let j = m;
  while (i || j) {
    const step = cells[i][j].step;
    if (step === "match") {
      runIndices[--i] = --j;
    } else if (step === "missing") {
      i--;
    } else {
      j--;
    }
  }
  return { cost: cells[n][m].cost, runIndices };
}

/** Bewertet eine Tonfolge mit einer einzigen gemeinsamen Oktavverschiebung. */
function evaluateSungSequence(frames, targetMidis, options = {}) {
  const { cfg = SING_SEQUENCE_CONFIG } = options;
  const totalTargets = targetMidis.length;
  const missingNotes = targetMidis.map((m, index) => ({
    index, targetMidi: m, shiftedTargetMidi: m,
    status: "missing", sungMidi: null, deviation: null,
    direction: null, nearMiss: false, durationMs: 0, runIndex: null
  }));
  const runs = totalTargets ? extractSungSequenceRuns(frames, options) : [];
  if (!runs.length) {
    return {
      status: "none", octaveShift: 0, hitCount: 0, matchedCount: 0,
      totalTargets, notes: missingNotes, runs: [], extraRuns: [], majorExtraCount: 0
    };
  }

  let best = null;
  for (const shift of cfg.octaveShifts) {
    const shiftedTargets = targetMidis.map(m => m + shift);
    const { cost, runIndices } = alignSungSequenceRuns(runs, shiftedTargets, cfg);
    const notes = missingNotes.map((note, index) => {
      const shiftedTargetMidi = shiftedTargets[index];
      const runIndex = runIndices[index];
      if (runIndex === null) return { ...note, shiftedTargetMidi };

      const run = runs[runIndex];
      const deviation = run.median - shiftedTargetMidi;
      const isHit = Math.abs(deviation) <= cfg.hitToleranceSemis + SING_SEQUENCE_EPSILON;
      const direction = deviation > cfg.closeToleranceSemis + SING_SEQUENCE_EPSILON ? "high"
        : (deviation < -cfg.closeToleranceSemis - SING_SEQUENCE_EPSILON ? "low" : "center");
      return {
        ...note, shiftedTargetMidi, runIndex, deviation, direction,
        status: isHit ? "hit" : "miss",
        nearMiss: !isHit && Math.abs(deviation) <= cfg.nearMissSemis + SING_SEQUENCE_EPSILON,
        sungMidi: run.median, durationMs: run.durationMs
      };
    });
    const hitCount = notes.filter(note => note.status === "hit").length;
    if (!best || hitCount > best.hitCount ||
        (hitCount === best.hitCount && (cost < best.cost - SING_SEQUENCE_EPSILON ||
          (Math.abs(cost - best.cost) <= SING_SEQUENCE_EPSILON &&
           Math.abs(shift) < Math.abs(best.octaveShift))))) {
      best = { octaveShift: shift, hitCount, cost, notes, runIndices };
    }
  }

  const matchedIndices = new Set(best.runIndices.filter(index => index !== null));
  const extraRuns = runs.map((run, runIndex) => ({ runIndex, ...run }))
    .filter(run => !matchedIndices.has(run.runIndex));
  const majorExtraCount = extraRuns.filter(run => !run.isTransition).length;
  const { octaveShift, hitCount, notes } = best;
  const status = hitCount === totalTargets && majorExtraCount === 0 ? "hit"
    : (hitCount > 0 ? "partial" : "miss");
  return {
    status, octaveShift, hitCount, matchedCount: matchedIndices.size,
    totalTargets, notes, runs, extraRuns, majorExtraCount
  };
}

// ---------- Mikrofon-Sitzung ----------

function isSingMatchExercise(ex = state.currentExercise) {
  return Boolean(ex && isSingMatchMode(ex.type) && ex.singTask);
}

function isSingSequenceTask(task = _singMatch.ex?.singTask || state?.currentExercise?.singTask) {
  return Boolean(task && task.kind === "sequence" && Array.isArray(task.targetMidis) && task.targetMidis.length > 0);
}

function getSingMatchListenWindowMs(ex = _singMatch.ex || state?.currentExercise) {
  const task = ex?.singTask;
  if (isSingSequenceTask(task)) {
    return Math.max(8500, task.targetMidis.length * 2200 + 2500);
  }
  return SING_MATCH_CONFIG.maxListenMs;
}

function getSingMatchSettleMinMs(ex = _singMatch.ex || state?.currentExercise) {
  return isSingSequenceTask(ex?.singTask) ? 280 : SING_MATCH_CONFIG.settleMinMs;
}

function clearSingMatchIdleTimer() {
  if (_singMatch.idleTimer) clearTimeout(_singMatch.idleTimer);
  _singMatch.idleTimer = 0;
}

/**
 * Zeitlimit für das offene Mikrofon. Jeder Schritt einer Runde (Start, Zuhören, Ergebnis) stellt es neu,
 * ein Abbruch nicht. So schließt das Mikrofon auch nach „Stopp“, „Weiter“ oder einem hängenden Vorspiel.
 */
function armSingMatchIdleTimer() {
  clearSingMatchIdleTimer();
  _singMatch.idleTimer = setTimeout(() => {
    _singMatch.idleTimer = 0;
    closeSingMatchMicUnattended();
  }, SING_MATCH_CONFIG.idleMicCloseMs);
}

/** Mikrofon ohne Zutun schließen (Zeitlimit, Seite verdeckt). Eine noch laufende Runde endet dabei. */
function closeSingMatchMicUnattended() {
  if (!isSingMatchExercise() && !isPitchCaptureRunning()) return;
  if (_singMatch.phase !== "idle" && _singMatch.phase !== "result") stopPlayback();
  stopSingMatchCapture();
}

/** Mikrofon schließen und laufende Runde beenden (Ansicht verlassen, Hintergrund, Moduswechsel). */
function stopSingMatchCapture() {
  abortSingMatchRound();
  clearSingMatchIdleTimer();
  setPitchCaptureListener(null);
  if (typeof setPitchCaptureStoppedListener === "function") setPitchCaptureStoppedListener(null);
  stopPitchCapture();
  stopSingMatchTraceLoop();
  renderSingMatchPad();
}

/** Reagiert auf unerwarteten Stopp des nativen Rohmikrofon-Captures (z. B. Anruf/Assistent unter Android). */
function onSingMatchCaptureStopped() {
  clearSingMatchIdleTimer();
  setPitchCaptureListener(null);
  if (typeof setPitchCaptureStoppedListener === "function") setPitchCaptureStoppedListener(null);
  stopSingMatchTraceLoop();
  if (_singMatch.phase !== "idle" && _singMatch.phase !== "result") {
    if (state.isPlaying) stopPlayback({ preserveStage: true });
    abortSingMatchRound();
  } else {
    renderSingMatchPad();
  }
}

/** Laufendes Zuhören abbrechen (Mikrofon bleibt für die nächste Runde offen, bis das Zeitlimit abläuft). */
function abortSingMatchRound() {
  _singMatch.token += 1;
  if (_singMatch.settleTimer) clearTimeout(_singMatch.settleTimer);
  _singMatch.settleTimer = 0;
  if (typeof setPitchCaptureFloorFrozen === "function") setPitchCaptureFloorFrozen(false);
  if (isSingSequenceTask(_singMatch.ex?.singTask)) {
    clearSingSequenceCardHighlights(_singMatch.ex.singTask.targetMidis.length);
  }
  if (_singMatch.phase !== "idle" && _singMatch.phase !== "result") {
    _singMatch.phase = _singMatch.result ? "result" : "idle";
    state.isPlaying = false;
    updatePlayButtonUI(false);
    renderSingMatchPad();
    drawSingMatchTrace();
  }
}

/** Wird nach jeder neuen Aufgabe aufgerufen (js/generators.js). */
function onSingMatchExerciseGenerated(ex) {
  if (!isSingMatchExercise(ex)) {
    if (isPitchCaptureRunning() || _singMatch.phase !== "idle") stopSingMatchCapture();
    _singMatch.ex = null;
    return;
  }
  _singMatch.token += 1;
  if (_singMatch.settleTimer) clearTimeout(_singMatch.settleTimer);
  _singMatch.settleTimer = 0;
  _singMatch.ex = ex;
  _singMatch.phase = "idle";
  _singMatch.frames = [];
  _singMatch.result = null;
  _singMatch.showGuide = false;
  _singMatch.micError = "";
}

/**
 * Startet eine Runde: optional Vorspielen, dann Zuhören. Muss direkt aus einem Tipp kommen
 * (iOS: synchroner Audio-Unlock vor dem ersten await).
 */
async function startSingMatchRound(options = {}) {
  const ex = state.currentExercise;
  if (!isSingMatchExercise(ex) || state.exam?.active) return;
  const withPrompt = options.withPrompt !== false;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (ex.singTask.ensemble && withPrompt && !auralMixReady()) {
    showAppToast(tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer."));
    return;
  }
  clearSingMatchIdleTimer();
  const token = ++_singMatch.token;
  if (_singMatch.settleTimer) clearTimeout(_singMatch.settleTimer);
  _singMatch.settleTimer = 0;
  _singMatch.ex = ex;
  _singMatch.frames = [];
  _singMatch.result = null;
  _singMatch.micError = "";
  if (ex.isSolved) {
    // Gelöste Aufgabe nochmal singen: nur üben, nicht neu werten
    ex.singReplay = true;
  }

  if (!isPitchCaptureRunning()) {
    _singMatch.phase = "starting";
    renderSingMatchPad();
    const res = await startPitchCapture();
    if (token !== _singMatch.token || state.currentExercise !== ex || state.currentView !== "exercise") {
      // Runde beim Mikrofonstart abgebrochen: außerhalb der Singübungen sofort schließen, sonst gilt das Zeitlimit
      if (state.currentView !== "exercise" || !isSingMatchExercise()) stopSingMatchCapture();
      else if (isPitchCaptureRunning()) armSingMatchIdleTimer();
      return;
    }
    if (!res.ok) {
      _singMatch.phase = "idle";
      if (res.reason === "cancelled") {
        renderSingMatchPad();
        return;
      }
      _singMatch.micError = getSingMatchMicErrorText(res.reason);
      renderSingMatchPad();
      setSingMatchStageText(tr("MIKROFON", "MICROPHONE"), tr("Kein Zugriff", "No access"), _singMatch.micError);
      return;
    }
  }
  armSingMatchIdleTimer();
  setPitchCaptureListener(onSingMatchFrame);
  if (typeof setPitchCaptureStoppedListener === "function") setPitchCaptureStoppedListener(onSingMatchCaptureStopped);
  startSingMatchTraceLoop();

  if (withPrompt) {
    playSingMatchPrompt(ex, token);
  } else {
    audioEngine.stopPlayback();
    beginSingMatchSettle(token);
  }
}

function getSingMatchPromptPlan(ex) {
  const task = ex.singTask;
  if (task.ensemble) return task.ensemble;
  if (isSingSequenceTask(task) && task.promptKind !== "start-note") {
    const stepSec = 0.72;
    const noteDur = 0.56;
    const events = task.targetMidis.map((midi, idx) => ({
      atSec: idx * stepSec,
      notes: [midiToNote(midi)],
      bass: null,
      dur: noteDur,
      mode: "interval",
      cardIdx: idx
    }));
    const totalMs = Math.round(((events.length - 1) * stepSec + noteDur) * 1000) + 180;
    return { events, totalMs };
  }
  if (task.kind === "degree") {
    const stepSec = 0.62;
    const chordDur = 0.78;
    const events = (ex.cadenceChords || []).map((ch, i) => ({ atSec: i * stepSec, notes: ch.notes, bass: ch.bass, dur: i === 3 ? 1.0 : chordDur, mode: "cadence" }));
    const doAt = events.length * stepSec + 0.55;
    events.push({ atSec: doAt, notes: [midiToNote(task.refMidi)], bass: null, dur: 1.05, mode: "interval", isRef: true });
    return { events, totalMs: Math.round((doAt + 1.05) * 1000) };
  }
  return {
    events: [{ atSec: 0, notes: [midiToNote(task.refMidi)], bass: null, dur: 1.25, mode: "interval", isRef: true }],
    totalMs: 1250
  };
}

function clearSingSequenceCardHighlights(count = 5) {
  for (let i = 0; i < count; i++) {
    document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
  }
}

function resetSingSequenceCards(ex = _singMatch.ex || state?.currentExercise) {
  const task = ex?.singTask;
  if (!isSingSequenceTask(task)) return;
  const staff = document.querySelector(".sing-sight-grid svg");
  if (staff?.dataset?.phrase) staff.setAttribute("aria-label", staff.dataset.phrase);
  const reveal = Boolean(_singMatch.showGuide || ex.isSolved);
  const labels = task.targetLabels || [];
  task.targetMidis.forEach((_, idx) => {
    const card = document.getElementById(`barCard_${idx}`);
    if (!card) return;
    card.classList.remove("bar-active", "is-sing-note-hit", "is-sing-note-miss", "is-sing-note-missing");
    const main = card.querySelector(".bar-roman");
    const lbl = card.querySelector(".bar-label");
    if (main) main.textContent = reveal ? (labels[idx] || "♪") : "♪";
    if (lbl) lbl.textContent = "";
    const mark = card.querySelector(".sing-sight-result");
    if (mark) mark.textContent = "";
    card.removeAttribute("aria-label");
  });
}

function updateSingSequenceCards(ex, res) {
  const task = ex?.singTask;
  if (!isSingSequenceTask(task) || !res || res.status === "none") return;
  const labels = task.targetLabels;
  (res.notes || []).forEach(note => {
    const card = document.getElementById(`barCard_${note.index}`);
    if (!card) return;
    card.classList.remove("bar-active", "bar-target", "is-sing-note-hit", "is-sing-note-miss", "is-sing-note-missing");
    const main = card.querySelector(".bar-roman");
    const lbl = card.querySelector(".bar-label");
    const noteName = labels[note.index];
    if (main) main.textContent = noteName;
    let statusText = "";
    let ariaStatus = "";
    if (note.status === "hit") {
      card.classList.add("is-sing-note-hit");
      statusText = "✓";
      ariaStatus = tr("getroffen", "hit");
    } else if (note.status === "missing") {
      card.classList.add("is-sing-note-missing");
      statusText = tr("fehlt", "missed");
      ariaStatus = statusText;
    } else {
      card.classList.add("is-sing-note-miss");
      statusText = note.deviation < 0 ? tr("zu tief", "too low") : tr("zu hoch", "too high");
      ariaStatus = statusText;
    }
    if (lbl) lbl.textContent = statusText;
    const mark = card.querySelector(".sing-sight-result");
    if (mark) mark.textContent = note.status === "hit" ? "✓" : note.status === "missing" ? "–" : note.deviation < 0 ? "↓" : "↑";
    card.setAttribute("aria-label", `${tf("Ton {n}", "Note {n}", { n: note.index + 1 })}: ${noteName}, ${ariaStatus}`);
  });
  const staff = document.querySelector(".sing-sight-grid svg");
  if (staff?.dataset?.phrase) {
    const feedback = Array.from(staff.querySelectorAll(".notation-note-group"), group => group.getAttribute("aria-label"));
    staff.setAttribute("aria-label", [staff.dataset.phrase, ...feedback].join(". "));
  }
}

function playSingMatchPrompt(ex, token) {
  audioEngine.stopPlayback();
  setPitchCaptureFloorFrozen(true);
  _singMatch.phase = "prompt";
  state.isPlaying = true;
  updatePlayButtonUI(true);
  renderSingMatchPad();
  setSingMatchStageMode("stage-playing");
  updateStageMascot("listening");
  const isSeq = isSingSequenceTask(ex.singTask);
  if (isSeq) resetSingSequenceCards(ex);
  setSingMatchStageText(
    tr("HÖR ZU", "LISTEN"),
    isSeq
      ? (ex.keyName || ex.singTask.taskMain)
      : (ex.singTask.kind === "degree" ? (ex.keyName || "") : tr("Ausgangston", "Starting Note")),
    ex.singTask.ensemble ? singVoiceHint() : ex.singTask.promptKind === "start-note" ? singSightHint() : isSeq
      ? tf("Hör dir die {n} Töne an – danach singst du sie nach.", "Listen to the {n} notes — then sing them back.", { n: ex.singTask.targetMidis.length })
      : (ex.singTask.kind === "degree"
          ? tr("Die Kadenz legt die Tonart fest – danach erklingt Do.", "The cadence sets the key — then you hear Do.")
          : tr("Merk dir den Ton – gleich bist du dran.", "Remember this note — you’re up next."))
  );
  drawSingMatchTrace();

  const plan = getSingMatchPromptPlan(ex);
  const playbackId = audioEngine.playbackId;
  const base = (typeof getAudioClockSec === "function" ? getAudioClockSec() : (audioEngine.rawCtx?.currentTime || 0))
    + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  plan.events.forEach(ev => {
    audioEngine.playStep(ev.notes, ev.dur, ev.bass, ev.mode, { atTime: base + ev.atSec, legato: false, exactVoices: Boolean(ev.exactVoices) });
    if (isSeq && Number.isInteger(ev.cardIdx)) {
      const delayMs = Math.max(0, Math.round(ev.atSec * 1000));
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== playbackId || token !== _singMatch.token) return;
        clearSingSequenceCardHighlights(ex.singTask.targetMidis.length);
        document.getElementById(`barCard_${ev.cardIdx}`)?.classList.add("bar-active");
      }, delayMs);
    }
  });
  if (!isSeq) {
    const refCard = document.getElementById("barCard_0");
    refCard?.classList.add("bar-active");
  }
  function finishPrompt() {
    if (audioEngine.playbackId !== playbackId || token !== _singMatch.token) return;
    if (ex.singTask.ensemble) {
      const remaining = plan.totalMs - 1000 * (getAudibleAudioClockSec() - base);
      if (remaining > 0) {
        audioEngine.registerTimer(finishPrompt, Math.max(15, remaining));
        return;
      }
    }
    if (isSeq) clearSingSequenceCardHighlights(ex.singTask.targetMidis.length);
    else document.getElementById("barCard_0")?.classList.remove("bar-active");
    if (ex.singTask.ensemble) {
      audioEngine.stopPlayback();
      if (!auralMixReady()) return abortSingMatchRound();
    }
    beginSingMatchSettle(token);
  }
  audioEngine.registerTimer(finishPrompt, plan.totalMs);
}

function beginSingMatchSettle(token) {
  if (token !== _singMatch.token) return;
  _singMatch.phase = "settle";
  _singMatch.settleStartAt = performance.now();
  setPitchCaptureFloorFrozen(true);
  state.isPlaying = true;
  updatePlayButtonUI(true);
  renderSingMatchPad();
  if (_singMatch.settleTimer) clearTimeout(_singMatch.settleTimer);
  _singMatch.settleTimer = setTimeout(() => {
    _singMatch.settleTimer = 0;
    if (token === _singMatch.token && _singMatch.phase === "settle") beginSingMatchListen(token);
  }, SING_MATCH_CONFIG.settleMaxMs);
}

/** Gewertet wird ohne Oktavlage. Bei Oktave und None zählt deshalb auch der nahe Ton, das sagt die Aufgabe offen dazu. */
function getSingIntervalInstruction(task) {
  const target = task?.taskLabel || "";
  const semis = Math.abs((task?.targetMidi ?? 0) - (task?.refMidi ?? 0));
  if (semis === 12) {
    return tf("Sing {target} vom Ausgangston aus. Jede Lage zählt, auch der Ausgangston selbst.",
      "Sing {target} from the starting note. Any register counts, even the starting note itself.", { target });
  }
  if (semis > 12) {
    return tf("Sing {target} vom Ausgangston aus. Jede Lage zählt, auch die Sekunde.",
      "Sing {target} from the starting note. Any register counts, even the second.", { target });
  }
  return tf("Sing {target} vom Ausgangston aus.", "Sing {target} from the starting note.", { target });
}

function beginSingMatchListen(token) {
  if (token !== _singMatch.token) return;
  if (_singMatch.settleTimer) clearTimeout(_singMatch.settleTimer);
  _singMatch.settleTimer = 0;
  setPitchCaptureFloorFrozen(false);
  armSingMatchIdleTimer();
  _singMatch.phase = "listen";
  _singMatch.frames = [];
  _singMatch.listenStartAt = performance.now();
  const ex = _singMatch.ex;
  const isSeq = isSingSequenceTask(ex?.singTask);
  if (isSeq) resetSingSequenceCards(ex);
  setSingMatchStageMode("stage-awaiting");
  updateStageMascot("listening");
  setSingMatchStageText(
    tr("JETZT DU", "YOUR TURN"),
    "",
    ex.singTask.ensemble ? singVoiceLevelLabel(ex.level) : ex.singTask.promptKind === "start-note" ? singSightInstruction() : isSeq
      ? tf("Sing alle {n} Töne der Reihe nach nach.", "Sing all {n} notes back in order.", { n: ex.singTask.targetMidis.length })
      : (ex?.singTask?.kind === "degree"
          ? tf("Sing {target} – auf der Silbe oder auf „la“.", "Sing {target} — on the syllable or on “la”.", { target: ex.singTask.taskMain })
          : getSingIntervalInstruction(ex?.singTask))
  );
  renderSingMatchPad();
}

function onSingMatchFrame(frame) {
  _singMatch.lastFrame = frame;
  const phase = _singMatch.phase;
  if (phase === "settle") {
    const elapsed = frame.t - _singMatch.settleStartAt;
    if (elapsed >= getSingMatchSettleMinMs(_singMatch.ex) && frame.db < frame.floorDb + SING_MATCH_CONFIG.settleQuietDb) {
      beginSingMatchListen(_singMatch.token);
    }
    return;
  }
  if (phase !== "listen") return;
  _singMatch.frames.push(frame);
  const cfg = SING_MATCH_CONFIG;
  const maxListenMs = getSingMatchListenWindowMs(_singMatch.ex);
  const elapsed = frame.t - _singMatch.listenStartAt;
  if (elapsed >= maxListenMs) {
    finishSingMatchListening();
    return;
  }
  const task = _singMatch.ex?.singTask;
  if (isSingSequenceTask(task)) {
    // Bei Tonfolgen kein vorzeitiger Abbruch beim 1. Ton; kurze Atempausen laufen weiter.
    const runs = extractSungSequenceRuns(_singMatch.frames, { allowImmediateRepeats: Boolean(task.allowImmediateRepeats) });
    if (runs.length) {
      let lastVoicedT = 0;
      for (let i = _singMatch.frames.length - 1; i >= 0; i--) {
        if (_singMatch.frames[i].voiced) {
          lastVoicedT = _singMatch.frames[i].t;
          break;
        }
      }
      const solidCount = runs.filter(r => !r.isTransition).length;
      const silenceLimit = solidCount >= task.targetMidis.length ? 1100 : 2000;
      if (lastVoicedT && frame.t - lastVoicedT >= silenceLimit) finishSingMatchListening();
    }
    return;
  }
  const target = task?.targetMidi;
  const runs = findSungPitchRuns(_singMatch.frames, cfg);
  if (Number.isFinite(target) && runs.some(r => r.durationMs >= cfg.earlyHitMs && Math.abs(foldSingMatchSemis(r.median - target)) <= cfg.hitToleranceSemis)) {
    finishSingMatchListening();
    return;
  }
  if (runs.length) {
    let lastVoicedT = 0;
    for (let i = _singMatch.frames.length - 1; i >= 0; i--) {
      if (_singMatch.frames[i].voiced) {
        lastVoicedT = _singMatch.frames[i].t;
        break;
      }
    }
    if (lastVoicedT && frame.t - lastVoicedT >= cfg.silenceEndMs) finishSingMatchListening();
  }
}

function finishSingMatchListening() {
  if (_singMatch.phase !== "listen") return;
  const ex = _singMatch.ex;
  armSingMatchIdleTimer();
  _singMatch.phase = "result";
  state.isPlaying = false;
  updatePlayButtonUI(false);
  if (!ex || state.currentExercise !== ex) return;
  const res = isSingSequenceTask(ex.singTask)
    ? evaluateSungSequence(_singMatch.frames, ex.singTask.targetMidis, { allowImmediateRepeats: Boolean(ex.singTask.allowImmediateRepeats) })
    : evaluateSungPitch(_singMatch.frames, ex.singTask.targetMidi);
  _singMatch.result = res;
  applySingMatchResult(ex, res);
  renderSingMatchPad();
  drawSingMatchTrace();
}

// ---------- Ergebnis anzeigen & werten ----------

function getSingMatchSungLabel(ex, res) {
  const task = ex.singTask;
  const rel = Math.round(foldSingMatchSemis(res.sungMidi - task.refMidi));
  const relPos = ((rel % 12) + 12) % 12;
  if (task.kind === "degree") {
    const step = (task.scaleSteps || []).find(st => (st.semitones % 12) === relPos);
    if (step) return getSolfegeDisplayLabel(step.syllable);
    return midiToGermanNote(Math.round(res.sungMidi), task.preferFlat).replace(/-?\d+$/, "");
  }
  // Intervall: Abstand in Singrichtung (oktavgefaltet)
  const dirRel = ex.directionSign < 0 ? ((12 - relPos) % 12) : relPos;
  const sungSemis = dirRel === 0 && Math.abs(task.targetMidi - task.refMidi) === 12 ? 12 : dirRel;
  const key = Object.keys(HARMONIC_DATA.intervals).find(k => HARMONIC_DATA.intervals[k].semitones === sungSemis);
  return key ? getLocalizedIntervalDef(key).label : midiToGermanNote(Math.round(res.sungMidi)).replace(/-?\d+$/, "");
}

function revealSingMatchTargetCard(ex) {
  if (isSingSequenceTask(ex?.singTask)) {
    ex.singTask.targetLabels.forEach((label, idx) => {
      const card = document.getElementById(`barCard_${idx}`);
      if (!card) return;
      const main = card.querySelector(".bar-roman");
      if (main) main.textContent = label;
      card.classList.remove("bar-target");
    });
    return;
  }
  const card = document.getElementById("barCard_1");
  if (!card) return;
  const main = card.querySelector(".bar-roman");
  const lbl = card.querySelector(".bar-label");
  if (main) main.textContent = ex.singTask.kind === "degree"
    ? ex.singTask.taskMain
    : spellMidiOnLetter(ex.singTask.targetMidi, ex.singTask.targetLetter, true);
  if (lbl) lbl.textContent = ex.singTask.taskLabel;
  card.classList.remove("bar-target");
  card.classList.add("bar-active");
}

function setSingMatchDemoGuideVisible(visible) {
  _singMatch.showGuide = Boolean(visible);
  drawSingMatchTrace();
}

function applySingSequenceResult(ex, res) {
  const padBtn = document.getElementById("singPadBtn");
  const fb = typeof formatSingSequenceFeedback === "function"
    ? formatSingSequenceFeedback(ex, res)
    : { sub: "", main: "", desc: "", announce: "" };
  const isReplay = Boolean(ex.singReplay);

  if (res.status === "hit") {
    if (!isReplay) noteSessionReviewAnswer(ex, true);
    ex.isSolved = true;
    state.exerciseSolved = true;
    if (!isReplay && typeof onExerciseSolvedForScaffold === "function") {
      onExerciseSolvedForScaffold(ex, true);
    }
    const streakRes = isReplay
      ? { count: state.streakState?.count || 0, isMilestone: false }
      : recordExerciseStreakSuccess(ex);
    setSingMatchStageMode("stage-playing");
    updateStageMascot("happy");
    triggerCelebrationFeedback(padBtn, { isMilestone: streakRes.isMilestone, stageBurst: !padBtn });
    setSingMatchStageText(fb.sub, fb.main, fb.desc);
    updateSingSequenceCards(ex, res);
    if (fb.announce && typeof announceForScreenReader === "function") announceForScreenReader(fb.announce);
    if (shouldPlayCorrectAnswerAudio() && Number.isFinite(ex.singTask?.targetMidi)) {
      audioEngine.playStep([midiToNote(ex.singTask.targetMidi)], 0.75, null, "interval");
    }
    if (!isReplay && state.settings.singMatchAutoNext) {
      const playbackId = audioEngine.playbackId;
      const token = _singMatch.token;
      _singMatch.autoNextToken = token;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== playbackId || token !== _singMatch.token) return;
        if (state.currentView !== "exercise" || state.currentExercise !== ex) return;
        generateExercise();
        startSingMatchRound({ withPrompt: true });
      }, holdForStageMoment(SING_MATCH_CONFIG.autoNextDelayMs));
    }
    return;
  }

  if (res.status === "none") {
    setSingMatchStageMode("stage-awaiting");
    updateStageMascot("thinking");
    setSingMatchStageText(fb.sub, fb.main, fb.desc);
    if (fb.announce && typeof announceForScreenReader === "function") announceForScreenReader(fb.announce);
    return;
  }

  if (!isReplay && !ex.isSolved) {
    noteSessionReviewAnswer(ex, false);
    recordExerciseWrongAnswer(ex);
  }
  _singMatch.showGuide = true;
  setSingMatchStageMode("stage-wrong");
  updateStageMascot("thinking");
  setSingMatchStageText(fb.sub, fb.main, fb.desc);
  updateSingSequenceCards(ex, res);
  if (fb.announce && typeof announceForScreenReader === "function") announceForScreenReader(fb.announce);
}

function applySingMatchResult(ex, res) {
  const padBtn = document.getElementById("singPadBtn");
  const isSeq = isSingSequenceTask(ex?.singTask);
  if (ex?.isTutorialDemo && typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) {
    _singMatch.showGuide = true;
    if (isSeq) updateSingSequenceCards(ex, res);
    drawSingMatchTrace();
    if (res.status === "hit") {
      ex.isSolved = true;
      revealSingMatchTargetCard(ex);
      if (Number.isFinite(ex.singTask.targetMidi)) {
        audioEngine.playStep([midiToNote(ex.singTask.targetMidi)], 0.85, null, "interval");
      }
    }
    if (typeof onTutorialSingDemoResult === "function") {
      onTutorialSingDemoResult(ex, res);
    }
    return;
  }
  if (isSeq) {
    applySingSequenceResult(ex, res);
    return;
  }
  const isReplay = Boolean(ex.singReplay);
  if (res.status === "hit") {
    if (!isReplay) noteSessionReviewAnswer(ex, true);
    ex.isSolved = true;
    state.exerciseSolved = true;
    if (!isReplay && typeof onExerciseSolvedForScaffold === "function") {
      onExerciseSolvedForScaffold(ex, true);
    }
    const streakRes = isReplay
      ? { count: state.streakState?.count || 0, isMilestone: false }
      : recordExerciseStreakSuccess(ex);
    setSingMatchStageMode("stage-playing");
    updateStageMascot("happy");
    triggerCelebrationFeedback(padBtn, { isMilestone: streakRes.isMilestone, stageBurst: !padBtn });
    const hint = res.direction === "high"
      ? tr("Getroffen – ein Hauch zu hoch.", "Got it — a touch sharp.")
      : (res.direction === "low" ? tr("Getroffen – ein Hauch zu tief.", "Got it — a touch flat.") : tr("Genau in der Mitte.", "Right in the middle."));
    setSingMatchStageText(getPersonalizedCorrectStageSubtext(tr("GETROFFEN!", "SPOT ON!")), ex.singTask.taskMain, hint);
    announceForScreenReader(["high", "low"].includes(res.direction) ? hint : `${tr("Getroffen!", "Spot on!")} ${hint}`);
    revealSingMatchTargetCard(ex);
    if (shouldPlayCorrectAnswerAudio()) {
      audioEngine.playStep([midiToNote(ex.singTask.targetMidi)], 0.9, null, "interval");
    }
    if (!isReplay && state.settings.singMatchAutoNext) {
      const playbackId = audioEngine.playbackId;
      const token = _singMatch.token;
      _singMatch.autoNextToken = token;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== playbackId || token !== _singMatch.token) return;
        if (state.currentView !== "exercise" || state.currentExercise !== ex) return;
        generateExercise();
        startSingMatchRound({ withPrompt: true });
      }, holdForStageMoment(SING_MATCH_CONFIG.autoNextDelayMs));
    }
    return;
  }

  if (res.status === "none") {
    setSingMatchStageMode("stage-awaiting");
    updateStageMascot("thinking");
    setSingMatchStageText(
      tr("NICHTS GEHÖRT", "NOTHING HEARD"),
      tr("Ich habe dich nicht gehört", "I didn’t hear you"),
      tr("Sing etwas lauter oder näher am Gerät – und halte den Ton kurz.", "Sing a little louder or closer to the device — and hold the note briefly.")
    );
    announceSingMatchStageText();
    return;
  }

  // Daneben
  if (!isReplay && !ex.isSolved) {
    noteSessionReviewAnswer(ex, false);
    recordExerciseWrongAnswer(ex);
  }
  _singMatch.showGuide = true;
  setSingMatchStageMode("stage-wrong");
  updateStageMascot("thinking");
  const sungLabel = getSingMatchSungLabel(ex, res);
  const dirText = res.deviation < 0
    ? tr("Das Ziel liegt höher.", "The target is higher.")
    : tr("Das Ziel liegt tiefer.", "The target is lower.");
  if (res.nearMiss) {
    setSingMatchStageText(
      tr("NOCH NICHT GANZ", "NOT QUITE"),
      res.deviation < 0 ? tr("Etwas zu tief", "A bit too low") : tr("Etwas zu hoch", "A bit too high"),
      tr("Das Zielband hilft dir beim nächsten Versuch.", "The target band will guide your next try.")
    );
  } else {
    setSingMatchStageText(
      tr("NOCH NICHT GANZ", "NOT QUITE"),
      tf("Gesungen: {sung}", "You sang: {sung}", { sung: sungLabel }),
      `${tf("Gesucht: {target}.", "Target: {target}.", { target: ex.singTask.taskLabel })} ${dirText}`
    );
  }
  announceSingMatchStageText();
}

// ---------- Bühne: Texte & Singspur ----------

function setSingMatchStageMode(mode) {
  _singMatch.stageMode = mode;
  setCentralStageMode(mode);
}

// Ohne Kopfzeile, wie bei den Tonfolgen (js/sing-melody.js)
function announceSingMatchStageText() {
  announceFeedbackLines(["", ..._singMatch.stageText.slice(1)]);
}

function setSingMatchStageText(sub, main, desc) {
  _singMatch.stageText = [sub, main, desc];
  const subEl = document.getElementById("stageSubtext");
  const mainEl = document.getElementById("stageMainText");
  const descEl = document.getElementById("stageFunctionText");
  if (subEl) subEl.textContent = sub || "";
  if (mainEl) {
    mainEl.textContent = main || "";
    mainEl.classList.toggle("is-empty", !main);
  }
  if (descEl) descEl.textContent = desc || "";
}

function ensureSingMatchTraceCanvas() {
  const stage = document.getElementById("centralStageCard");
  if (!stage) return null;
  let canvas = document.getElementById("singTraceCanvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "singTraceCanvas";
    canvas.className = "sing-trace-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const sub = document.getElementById("stageSubtext");
    if (sub && sub.parentNode === stage) stage.insertBefore(canvas, sub.nextSibling);
    else stage.appendChild(canvas);
    // Bühne verdichtet sich (fit-*, Container-Query) → Spur in neuer Größe neu zeichnen statt strecken
    if (typeof ResizeObserver === "function") {
      _singMatch.traceResizeObserver?.disconnect();
      _singMatch.traceResizeObserver = new ResizeObserver(() => drawSingMatchTrace());
      _singMatch.traceResizeObserver.observe(canvas);
    }
  }
  return canvas;
}

/** Bühne für „… treffen“ vorbereiten bzw. aufräumen (aus renderUI). */
function syncSingMatchStage(ex = state.currentExercise) {
  const isSing = isSingMatchExercise(ex);
  if (!isSing) {
    _singMatch.traceResizeObserver?.disconnect();
    _singMatch.traceResizeObserver = null;
    document.getElementById("singTraceCanvas")?.remove();
    document.getElementById("stageMainText")?.classList.remove("is-empty");
    return;
  }
  ensureSingMatchTraceCanvas();
  invalidateSingMatchColors();
  // Läuft gerade eine Runde zu dieser Aufgabe oder steht ihr Ergebnis: Bühne nicht auf „bereit“ zurücksetzen
  // (z. B. wenn renderUI/resetCentralStage nachträglich durch einen anderen Ablauf ausgelöst wird)
  if (_singMatch.ex === ex && _singMatch.phase !== "idle" && _singMatch.stageText) {
    setCentralStageMode(_singMatch.stageMode || "stage-idle");
    const [sub, main, desc] = _singMatch.stageText;
    setSingMatchStageText(sub, main, desc);
    drawSingMatchTrace();
    return;
  }
  setSingMatchStageMode("stage-idle");
  if (_singMatch.micError) {
    setSingMatchStageText(tr("MIKROFON", "MICROPHONE"), tr("Kein Zugriff", "No access"), _singMatch.micError);
  } else if (isSingSequenceTask(ex.singTask)) {
    setSingMatchStageText(
      toAppUpperCase(getSingMatchModeTitle(ex.type)),
      ex.singTask.taskMain,
      ex.singTask.ensemble ? singVoiceHint() : ex.singTask.promptKind === "start-note" ? singSightHint() : tf("Drück ▶ – Lauscher spielt {n} Töne vor, dann singst du sie nach.", "Press ▶ — Lauscher plays {n} notes, then you sing them back.", { n: ex.singTask.targetMidis.length })
    );
  } else {
    setSingMatchStageText(
      toAppUpperCase(getSingMatchModeTitle(ex.type)),
      ex.singTask.taskMain,
      tr("Drück ▶ – Lauscher spielt vor, dann singst du.", "Press ▶ — Lauscher plays first, then you sing.")
    );
  }
  drawSingMatchTrace();
}

function invalidateSingMatchColors() {
  _singMatch.colors = null;
}

function readSingMatchColors(canvas, force = false) {
  if (!force && _singMatch.colors) return _singMatch.colors;
  const cs = canvas && typeof getComputedStyle === "function" ? getComputedStyle(canvas) : null;
  const v = (name, fallback) => (cs?.getPropertyValue(name) || "").trim() || fallback;
  const colors = {
    grid: v("--border-soft", "rgba(0,0,0,0.12)"),
    text: v("--raccoon-muted", "#7a7a7a"),
    ref: v("--lilac-strong", "#7d6bb3"),
    band: v("--sage", "#cfe3d4"),
    bandEdge: v("--sage-strong", "#2e6f4e"),
    line: v("--raccoon-dark", "#333"),
    miss: v("--peach-strong", "#c46b3c")
  };
  if (cs) _singMatch.colors = colors;
  return colors;
}

function startSingMatchTraceLoop() {
  if (_singMatch.rafId) return;
  const loop = () => {
    _singMatch.rafId = 0;
    if (!isPitchCaptureRunning() || state.currentView !== "exercise") return;
    drawSingMatchTrace();
    updateSingMatchLevelMeter();
    _singMatch.rafId = requestAnimationFrame(loop);
  };
  _singMatch.rafId = requestAnimationFrame(loop);
}

function stopSingMatchTraceLoop() {
  if (_singMatch.rafId) cancelAnimationFrame(_singMatch.rafId);
  _singMatch.rafId = 0;
}

function updateSingMatchLevelMeter() {
  const meter = document.getElementById("singPadLevel");
  if (!meter) return;
  const f = _singMatch.lastFrame;
  const listening = _singMatch.phase === "listen";
  let level = 0;
  if (f && listening && Number.isFinite(f.db)) {
    level = Math.max(0, Math.min(1, (f.db - f.floorDb) / 30));
  }
  meter.style.setProperty("--sing-level", level.toFixed(3));
  const pad = document.getElementById("singPadBtn");
  if (pad && listening) {
    const p = Math.min(1, (performance.now() - _singMatch.listenStartAt) / getSingMatchListenWindowMs(_singMatch.ex));
    pad.style.setProperty("--sing-progress", p.toFixed(3));
  }
}

function drawSingSequenceTrace(g, cssW, cssH, colors, ex) {
  const task = ex.singTask;
  const targets = task.targetMidis;
  const labels = task.targetLabels;
  const n = targets.length;
  const minT = Math.min(...targets);
  const maxT = Math.max(...targets);
  const lo = minT - 2.5;
  const hi = maxT + 2.5;
  const padL = 32;
  const padR = 8;
  const plotW = Math.max(1, cssW - padL - padR);
  const winMs = getSingMatchListenWindowMs(ex);
  const yOf = (m) => cssH - 5 - ((m - lo) / (hi - lo)) * (cssH - 10);
  const xOf = (t) => padL + Math.max(0, Math.min(1, (t - _singMatch.listenStartAt) / winMs)) * plotW;
  const reading = task.promptKind === "start-note" && _singMatch.phase === "listen";
  const revealTarget = !reading && (_singMatch.showGuide || _singMatch.phase === "result" || ex.isSolved);
  const res = _singMatch.result;

  // Halbton-Raster
  g.lineWidth = 1;
  g.strokeStyle = colors.grid;
  g.globalAlpha = 0.5;
  for (let m = Math.ceil(lo); m <= Math.floor(hi); m++) {
    const y = Math.round(yOf(m)) + 0.5;
    g.beginPath();
    g.moveTo(padL, y);
    g.lineTo(cssW - padR, y);
    g.stroke();
  }
  g.globalAlpha = 1;

  // Startton als dezente gestrichelte Bezugslinie
  const ref = targets[0];
  g.font = "700 10px 'Lauscher Sans', sans-serif";
  g.textBaseline = "middle";
  g.strokeStyle = colors.ref;
  g.lineWidth = 1.4;
  if (typeof g.setLineDash === "function") g.setLineDash([4, 4]);
  g.beginPath();
  g.moveTo(padL, yOf(ref));
  g.lineTo(cssW - padR, yOf(ref));
  g.stroke();
  if (typeof g.setLineDash === "function") g.setLineDash([]);
  g.fillStyle = colors.ref;
  const refLbl = labels[0].replace(/-?\d+$/, "");
  g.fillText(refLbl, 2, yOf(ref));

  // Zielbänder je Ton (erst nach dem Versuch bzw. nach „Ziel anhören“ / Fehlversuch)
  if (revealTarget) {
    const tol = SING_SEQUENCE_CONFIG.hitToleranceSemis;
    const hasRunResult = Boolean(res && res.status !== "none" && Array.isArray(res.notes) && res.notes.length === n);
    const segments = targets.map((midi, idx) => {
      const note = hasRunResult ? res.notes[idx] : null;
      const run = note && note.runIndex !== null ? res.runs?.[note.runIndex] : null;
      if (run) {
        const x0 = xOf(run.startT);
        const x1 = Math.max(x0 + 18, xOf(run.endT));
        return { midi, idx, x0, x1: Math.min(cssW - padR, x1), status: note.status, matched: true };
      }
      return { midi, idx, x0: null, x1: null, status: note ? note.status : "guide", matched: false };
    });

    // Ungematched / reine Vorschau sauber auf die Breite verteilen
    if (!segments.some(s => s.matched)) {
      const gap = 4;
      const segW = Math.max(12, (plotW - gap * (n - 1)) / n);
      segments.forEach((s, i) => {
        s.x0 = padL + i * (segW + gap);
        s.x1 = Math.min(cssW - padR, s.x0 + segW);
      });
    } else {
      for (let i = 0; i < n; i++) {
        if (segments[i].matched) continue;
        let prevX = padL;
        for (let p = i - 1; p >= 0; p--) {
          if (segments[p].x1 !== null) { prevX = segments[p].x1 + 3; break; }
        }
        let nextX = cssW - padR;
        let missingSpan = 1;
        for (let q = i + 1; q < n; q++) {
          if (segments[q].matched && segments[q].x0 !== null) { nextX = segments[q].x0 - 3; break; }
          missingSpan++;
        }
        const avail = Math.max(16, nextX - prevX);
        const w = Math.max(14, Math.min(46, avail / missingSpan));
        segments[i].x0 = Math.min(cssW - padR - w, prevX);
        segments[i].x1 = segments[i].x0 + w;
      }
    }

    segments.forEach(seg => {
      const yTop = yOf(seg.midi + tol);
      const yBot = yOf(seg.midi - tol);
      const yMid = yOf(seg.midi);
      const segW = Math.max(10, seg.x1 - seg.x0);
      const isHit = seg.status === "hit" || seg.status === "guide";
      const isMissing = seg.status === "missing";
      g.fillStyle = isHit ? colors.band : colors.miss;
      g.globalAlpha = isMissing ? 0.14 : (isHit ? 0.72 : 0.24);
      g.fillRect(seg.x0, yTop, segW, Math.max(4, yBot - yTop));
      g.globalAlpha = 1;

      g.strokeStyle = isHit ? colors.bandEdge : colors.miss;
      g.lineWidth = isMissing ? 1.2 : 1.6;
      if (isMissing && typeof g.setLineDash === "function") g.setLineDash([3, 3]);
      g.beginPath();
      g.moveTo(seg.x0, yMid);
      g.lineTo(seg.x0 + segW, yMid);
      g.stroke();
      if (isMissing && typeof g.setLineDash === "function") g.setLineDash([]);

      g.fillStyle = isHit ? colors.bandEdge : colors.miss;
      g.font = "700 9px 'Lauscher Sans', sans-serif";
      g.fillText(String(seg.idx + 1), seg.x0 + 3, Math.max(8, yTop - 5));
    });
  }

  // Eigene Stimme mit gemeinsamer Oktavverschiebung (Kontur bleibt intakt)
  const frames = _singMatch.frames;
  if (frames.length) {
    let shift = 0;
    if (res && res.status !== "none" && Number.isFinite(res.octaveShift)) {
      shift = -res.octaveShift;
    } else {
      const voicedMidis = [];
      for (let i = 0; i < frames.length && voicedMidis.length < 6; i++) {
        if (frames[i].voiced && Number.isFinite(frames[i].midi)) voicedMidis.push(frames[i].midi);
      }
      if (voicedMidis.length) {
        const anchor = medianOfNumbers(voicedMidis);
        const center = (minT + maxT) / 2;
        shift = 12 * Math.round((center - anchor) / 12);
      }
    }
    g.lineWidth = 2.5;
    g.lineJoin = "round";
    g.lineCap = "round";
    g.strokeStyle = (res?.status === "miss") ? colors.miss : colors.line;
    let drawing = false;
    let prevT = 0;
    g.beginPath();
    frames.forEach(f => {
      if (!f.voiced || !Number.isFinite(f.midi)) {
        drawing = false;
        return;
      }
      const clamped = Math.max(lo, Math.min(hi, f.midi + shift));
      const x = xOf(f.t);
      const y = yOf(clamped);
      if (!drawing || f.t - prevT > 140) g.moveTo(x, y);
      else g.lineTo(x, y);
      drawing = true;
      prevT = f.t;
    });
    g.stroke();
  }
}

function drawSingMatchTrace() {
  const canvas = document.getElementById("singTraceCanvas");
  const ex = _singMatch.ex || state.currentExercise;
  if (!canvas || !isSingMatchExercise(ex) || typeof canvas.getContext !== "function") return;
  const cssW = canvas.clientWidth;
  const cssH = canvas.clientHeight;
  if (!cssW || !cssH) return;
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const w = Math.round(cssW * dpr);
  const h = Math.round(cssH * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const g = canvas.getContext("2d");
  if (!g) return;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, cssW, cssH);
  // Spur läuft immer links → rechts (Zeit), auch bei RTL-Sprachen; sonst rutschen die Tonnamen aus dem Bild
  if ("direction" in g) g.direction = "ltr";
  const colors = readSingMatchColors(canvas);
  if (isSingSequenceTask(ex.singTask)) {
    drawSingSequenceTrace(g, cssW, cssH, colors, ex);
    return;
  }
  const task = ex.singTask;
  const ref = task.refMidi;
  const target = task.targetMidi;
  const lo = Math.min(ref, target) - 3;
  const hi = Math.max(ref, target) + 3;
  const padL = 30;
  const padR = 6;
  const yOf = (m) => cssH - 4 - ((m - lo) / (hi - lo)) * (cssH - 8);
  const xOf = (t) => padL + Math.max(0, Math.min(1, (t - _singMatch.listenStartAt) / SING_MATCH_CONFIG.traceWindowMs)) * (cssW - padL - padR);
  const revealTarget = _singMatch.showGuide || _singMatch.phase === "result" || ex.isSolved;

  // Halbton-Raster
  g.lineWidth = 1;
  g.strokeStyle = colors.grid;
  g.globalAlpha = 0.55;
  for (let m = Math.ceil(lo); m <= Math.floor(hi); m++) {
    const y = Math.round(yOf(m)) + 0.5;
    g.beginPath();
    g.moveTo(padL, y);
    g.lineTo(cssW - padR, y);
    g.stroke();
  }
  g.globalAlpha = 1;

  // Zielband (erst nach dem Versuch bzw. als Hilfe nach einem Fehlversuch)
  g.font = "700 10px 'Lauscher Sans', sans-serif";
  g.textBaseline = "middle";
  if (revealTarget) {
    const tol = SING_MATCH_CONFIG.hitToleranceSemis;
    const yTop = yOf(target + tol);
    const yBot = yOf(target - tol);
    g.fillStyle = colors.band;
    g.globalAlpha = 0.75;
    g.fillRect(padL, yTop, cssW - padL - padR, yBot - yTop);
    g.globalAlpha = 1;
    g.strokeStyle = colors.bandEdge;
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(padL, yOf(target));
    g.lineTo(cssW - padR, yOf(target));
    g.stroke();
    g.fillStyle = colors.bandEdge;
    g.fillText(task.kind === "degree" ? task.taskMain : spellMidiOnLetter(target, task.targetLetter), 2, yOf(target));
  }

  // Ausgangston / Tonika als gestrichelte Linie
  g.strokeStyle = colors.ref;
  g.lineWidth = 1.5;
  if (typeof g.setLineDash === "function") g.setLineDash([4, 4]);
  g.beginPath();
  g.moveTo(padL, yOf(ref));
  g.lineTo(cssW - padR, yOf(ref));
  g.stroke();
  if (typeof g.setLineDash === "function") g.setLineDash([]);
  g.fillStyle = colors.ref;
  g.fillText(task.kind === "degree" ? getSolfegeDisplayLabel("Do") : spellMidiOnLetter(ref, task.refLetter), 2, yOf(ref));

  // Eigene Stimme (oktavgefaltet zum Ziel, damit tiefe/hohe Stimmen am selben Ort erscheinen)
  const frames = _singMatch.frames;
  if (frames.length) {
    const center = (ref + target) / 2;
    g.lineWidth = 2.6;
    g.lineJoin = "round";
    g.lineCap = "round";
    g.strokeStyle = _singMatch.result?.status === "miss" ? colors.miss : colors.line;
    let drawing = false;
    let prevT = 0;
    g.beginPath();
    frames.forEach(f => {
      if (!f.voiced || !Number.isFinite(f.midi)) {
        drawing = false;
        return;
      }
      const m = f.midi + 12 * Math.round((center - f.midi) / 12);
      const clamped = Math.max(lo, Math.min(hi, m));
      const x = xOf(f.t);
      const y = yOf(clamped);
      if (!drawing || f.t - prevT > 140) g.moveTo(x, y);
      else g.lineTo(x, y);
      drawing = true;
      prevT = f.t;
    });
    g.stroke();
  }
}

// ---------- Sing-Pad (Antwortbereich) ----------

const SING_PAD_MIC_SVG = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><line x1="12" y1="17.5" x2="12" y2="21.5"/><line x1="8.5" y1="21.5" x2="15.5" y2="21.5"/></svg>`;

function renderSingMatchPad() {
  const wrap = document.getElementById("singPadWrap");
  const ex = state.currentExercise;
  if (!wrap || !isSingMatchExercise(ex)) return;
  if (!document.getElementById("singPadBtn")) {
    wrap.innerHTML = `
      <button id="singPadBtn" type="button" class="sing-pad">
        <span class="sing-pad-icon">${SING_PAD_MIC_SVG}</span>
        <span class="sing-pad-copy">
          <span id="singPadTitle" class="sing-pad-title"></span>
          <span id="singPadSub" class="sing-pad-sub"></span>
        </span>
        <span id="singPadLevel" class="sing-pad-level" aria-hidden="true"><span></span></span>
        <span class="sing-pad-progress" aria-hidden="true"></span>
      </button>
    `;
    document.getElementById("singPadBtn").addEventListener("click", handleSingMatchPadTap);
  }
  const pad = document.getElementById("singPadBtn");
  const titleEl = document.getElementById("singPadTitle");
  const subEl = document.getElementById("singPadSub");
  const phase = _singMatch.phase;
  const micOn = isPitchCaptureRunning();
  const isSeq = isSingSequenceTask(ex.singTask);
  pad.classList.toggle("is-busy", phase === "starting" || phase === "prompt" || phase === "settle");
  pad.classList.toggle("is-listening", phase === "listen");
  pad.classList.toggle("is-hit", phase === "result" && _singMatch.result?.status === "hit");
  pad.classList.toggle("is-miss", phase === "result" && (_singMatch.result?.status === "miss" || _singMatch.result?.status === "partial"));
  pad.classList.toggle("mic-on", micOn);
  if (phase !== "listen") pad.style.setProperty("--sing-progress", "0");

  let title = "";
  let sub = "";
  if (phase === "starting") {
    title = tr("Mikrofon wird gestartet …", "Starting microphone …");
    sub = tr("Es wird kein Ton aufgenommen.", "No audio is recorded.");
  } else if (phase === "prompt") {
    title = tr("Hör zu …", "Listen …");
    sub = tr("Gleich bist du dran.", "You’re up next.");
  } else if (phase === "settle") {
    title = tr("Gleich …", "Get ready …");
    sub = tr("Warte, bis der Klang verklungen ist.", "Wait for the sound to fade.");
  } else if (phase === "listen") {
    title = tr("Jetzt singen!", "Sing now!");
    sub = isSeq
      ? tf("Sing alle {n} Töne – tippe hier, wenn du fertig bist.", "Sing all {n} notes — tap here when you’re done.", { n: ex.singTask.targetMidis.length })
      : tr("Tippe hier, wenn du fertig bist.", "Tap here when you’re done.");
  } else if (phase === "result") {
    const status = _singMatch.result?.status;
    if (status === "hit") {
      title = tr("Getroffen!", "Spot on!");
      sub = _singMatch.autoNextToken === _singMatch.token
        ? tr("Die nächste Aufgabe kommt gleich …", "Next task coming up …")
        : tr("Tippe für die nächste Aufgabe.", "Tap for the next task.");
    } else {
      title = tr("Nochmal singen", "Sing again");
      sub = tr("Tippe hier – oder ▶, um nochmal zu hören.", "Tap here — or ▶ to listen again.");
    }
  } else if (_singMatch.micError) {
    title = tr("Mikrofon nicht verfügbar", "Microphone unavailable");
    sub = _singMatch.micError;
  } else {
    title = tr("Tippen und singen", "Tap and sing");
    sub = micOn
      ? tr("Lauscher hört nur zu, solange die Übung läuft.", "Lauscher only listens while the exercise is running.")
      : tr("Lauscher hört dir per Mikrofon zu. Nichts wird aufgenommen.", "Lauscher listens through the microphone. Nothing is recorded.");
  }
  if (isPitchCaptureBluetooth() && (phase === "listen" || phase === "settle")) {
    sub = tr("Bluetooth-Mikrofon aktiv – das eingebaute Mikrofon ist genauer.", "Bluetooth microphone active — the built-in mic is more accurate.");
  }
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = sub;
  pad.setAttribute("aria-label", `${title}. ${sub}`);
}

function handleSingMatchPadTap() {
  const ex = state.currentExercise;
  if (!isSingMatchExercise(ex)) return;
  const phase = _singMatch.phase;
  if (phase === "listen") {
    finishSingMatchListening();
    return;
  }
  if (phase === "settle") {
    beginSingMatchListen(_singMatch.token);
    return;
  }
  if (phase === "starting" || phase === "prompt") return;
  if (phase === "result" && _singMatch.result?.status === "hit" && !ex.singReplay) {
    stopPlayback({ preserveStage: true });
    generateExercise();
    startSingMatchRound({ withPrompt: true });
    return;
  }
  if (phase === "result") {
    startSingMatchRound({ withPrompt: false });
    return;
  }
  startSingMatchRound({ withPrompt: true });
}

/** „Ziel anhören“: spielt Ausgangston + Ziel bzw. den Zielton und zeigt das Zielband. */
function playSingMatchTargetReveal() {
  const ex = state.currentExercise;
  if (!isSingMatchExercise(ex)) return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  abortSingMatchRound();
  if (!ex.isSolved && !ex.hadWrongAttempt) {
    resetExerciseStreakOnAttempt(ex);
  }
  _singMatch.showGuide = true;
  audioEngine.stopPlayback();
  setPitchCaptureFloorFrozen(true);
  const task = ex.singTask;
  const base = (typeof getAudioClockSec === "function" ? getAudioClockSec() : (audioEngine.rawCtx?.currentTime || 0))
    + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const playbackId = audioEngine.playbackId;
  if (isSingSequenceTask(task)) {
    const stepSec = 0.66;
    const noteDur = 0.52;
    task.targetMidis.forEach((midi, idx) => {
      audioEngine.playStep([midiToNote(midi)], noteDur, null, "interval", { atTime: base + idx * stepSec, legato: false });
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== playbackId) return;
        clearSingSequenceCardHighlights(task.targetMidis.length);
        document.getElementById(`barCard_${idx}`)?.classList.add("bar-active");
      }, Math.round(idx * stepSec * 1000));
    });
    const endMs = Math.round(((task.targetMidis.length - 1) * stepSec + noteDur) * 1000) + 320;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playbackId) return;
      clearSingSequenceCardHighlights(task.targetMidis.length);
      setPitchCaptureFloorFrozen(false);
    }, endMs);
    revealSingMatchTargetCard(ex);
    setSingMatchStageText(
      tr("ZIEL", "TARGET"),
      (task.targetLabels || []).join(" · ") || task.taskMain,
      tr("Jetzt du: Tippe aufs Mikrofon und sing die Melodie nach.", "Your turn: tap the microphone and sing the melody back.")
    );
    drawSingMatchTrace();
    renderSingMatchPad();
    return;
  }
  audioEngine.playStep([midiToNote(task.refMidi)], 0.85, null, "interval", { atTime: base, legato: false });
  audioEngine.playStep([midiToNote(task.targetMidi)], 1.1, null, "interval", { atTime: base + 0.9, legato: false });
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId === playbackId) setPitchCaptureFloorFrozen(false);
  }, 2100);
  revealSingMatchTargetCard(ex);
  setSingMatchStageText(
    tr("ZIEL", "TARGET"),
    task.taskMain,
    tr("Jetzt du: Tippe aufs Mikrofon und sing den Zielton.", "Your turn: tap the microphone and sing the target note.")
  );
  drawSingMatchTrace();
  renderSingMatchPad();
}

// ---------- Stimmlage-Chip & Popover im Übungskopf ----------

function syncSingMatchVoiceChip() {
  const chip = document.getElementById("singVoiceChipBtn");
  const ex = state.currentExercise;
  const show = isSingMatchExercise(ex) && !state.exam?.active;
  if (chip) {
    chip.classList.toggle("hidden", !show);
    if (show) {
      const voice = getSingMatchVoiceLabel();
      chip.textContent = `${tr("Stimme", "Voice")}: ${voice.label}`;
      chip.title = tr("Stimmlage wählen", "Choose your voice range");
    }
  }
  const dirChip = document.getElementById("singDirChipBtn");
  if (dirChip) {
    const showDir = show && ex.type === "sing-interval";
    dirChip.classList.toggle("hidden", !showDir);
    if (showDir) {
      const arrows = { up: "↗", down: "↘", mixed: "↗↘" };
      dirChip.textContent = `${arrows[state.settings.singIntervalDirection] || "↗"} ${getSingIntervalDirectionLabel()}`;
      dirChip.title = tr("Richtung umschalten", "Switch direction");
    }
  }
  if (!show) closeSingMatchVoicePopover();
}

function renderSingMatchVoicePopover() {
  const pop = document.getElementById("inlineSingVoicePopover");
  if (!pop) return;
  const cur = hasChosenSingMatchVoice() ? getSingMatchVoiceId() : "";
  pop.innerHTML = `
    <span class="popover-label visually-hidden">${escapeHtml(tr("Deine Stimmlage:", "Your voice range:"))}</span>
    <div class="popover-pills-row">
      ${SING_MATCH_VOICE_ORDER.map(id => {
        const v = getSingMatchVoiceLabel(id);
        return `<button type="button" class="popover-pill-btn${cur === id ? " active" : ""}" aria-pressed="${cur === id}" data-sing-voice="${id}">${escapeHtml(v.label)} <span class="sing-voice-sub">${escapeHtml(v.sub)}</span></button>`;
      }).join("")}
    </div>
    <span class="sing-voice-hint">${escapeHtml(tr("Die Aufgaben liegen dann bequem in deiner Lage. Oktaven zählen gleich.", "Tasks then sit comfortably in your range. Octaves count the same."))}</span>
  `;
  pop.querySelectorAll("[data-sing-voice]").forEach(btn => {
    btn.addEventListener("click", () => setSingMatchVoiceRange(btn.dataset.singVoice));
  });
}

function toggleSingMatchVoicePopover(forceOpen = null) {
  const pop = document.getElementById("inlineSingVoicePopover");
  const chip = document.getElementById("singVoiceChipBtn");
  if (!pop) return;
  const open = forceOpen === null ? pop.classList.contains("hidden") : Boolean(forceOpen);
  if (open) renderSingMatchVoicePopover();
  pop.classList.toggle("hidden", !open);
  chip?.classList.toggle("chip-open", open);
  chip?.setAttribute("aria-expanded", open ? "true" : "false");
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(true);
}

function closeSingMatchVoicePopover() {
  const pop = document.getElementById("inlineSingVoicePopover");
  if (!pop || pop.classList.contains("hidden")) return false;
  pop.classList.add("hidden");
  const chip = document.getElementById("singVoiceChipBtn");
  chip?.classList.remove("chip-open");
  chip?.setAttribute("aria-expanded", "false");
  return true;
}

function cycleSingIntervalDirection() {
  const order = ["up", "down", "mixed"];
  const cur = order.indexOf(state.settings.singIntervalDirection);
  state.settings.singIntervalDirection = order[(cur + 1) % order.length];
  state.updateHeaderSubtext();
  stopPlayback();
  generateExercise();
}

/** Ab renderUI: Chips, Pad und Bühne für „… treffen“ synchronisieren. */
function syncSingMatchUI(ex = state.currentExercise) {
  syncSingMatchVoiceChip();
  if (!isSingMatchExercise(ex)) return;
  renderSingMatchPad();
  // Beim ersten Mal (einmal pro Sitzung) direkt die Stimmlage abfragen – nicht bei jeder neuen Aufgabe
  if (!hasChosenSingMatchVoice() && !state.exam?.active && !_singMatch.voicePromptShown && state.currentView === "exercise") {
    _singMatch.voicePromptShown = true;
    // erst nach dem auslösenden Klick öffnen, sonst schließt ihn der Außenklick-Handler sofort wieder
    setTimeout(() => {
      if (state.currentView === "exercise" && isSingMatchExercise() && !hasChosenSingMatchVoice()) {
        toggleSingMatchVoicePopover(true);
      }
    }, 0);
  }
}

function initSingMatchControls() {
  document.getElementById("singVoiceChipBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleSingMatchVoicePopover();
  });
  document.getElementById("singDirChipBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    cycleSingIntervalDirection();
  });
}

if (typeof document !== "undefined" && document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSingMatchControls);
} else {
  initSingMatchControls();
}

// ---------- TUTORIAL-REZEPT (SINGEN / TREFFEN) ----------

function getSingDemoVariant(ex) {
  if (ex?.type === "sing-degree" || ex?.singTask?.kind === "degree") return "degree";
  if (Number(ex?.directionSign) < 0) return "interval-down";
  return "interval-up";
}

function buildTutorialSingSvg(activeKind = "overview", variant = "interval-up") {
  const promptHi = activeKind === "prompt";
  const answerHi = activeKind === "answer";
  const anyHi = promptHi || answerHi;
  const isDown = variant === "interval-down";
  const isDegree = variant === "degree";

  const yRef = isDown ? 34 : 78;
  const yTarget = isDown ? 78 : 34;
  const refLbl = isDegree ? tr("Kadenz + Do", "Cadence + Do") : tr("1. Lauscher", "1. Lauscher");
  const targetLbl = isDegree ? tr("2. Stufe singen", "2. Sing degree") : tr("2. Du singst", "2. You sing");
  const curve = isDown
    ? "M88 34 C122 34, 134 78, 174 78"
    : "M88 78 C122 78, 134 34, 174 34";

  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      <rect x="24" y="${yTarget - 14}" width="216" height="28" rx="10"
            fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="${answerHi ? 2.2 : 1.3}"
            opacity="${promptHi ? 0.32 : 0.92}"/>
      <line x1="24" y1="${yRef}" x2="240" y2="${yRef}" stroke="var(--lilac-strong)" stroke-width="1.6" stroke-dasharray="5 4" opacity="${answerHi ? 0.45 : 0.95}"/>
      <path d="${curve}" fill="none" stroke="var(--sage-strong)" stroke-width="3" stroke-linecap="round" opacity="${anyHi && !answerHi ? 0.35 : 1}"/>
      <g opacity="${anyHi && !promptHi ? 0.38 : 1}">
        <circle cx="72" cy="${yRef}" r="${promptHi ? 12 : 10}" fill="var(--lilac-strong)"/>
        <text x="72" y="${isDown ? 17 : 103}" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(refLbl)}</text>
      </g>
      <g opacity="${anyHi && !answerHi ? 0.38 : 1}">
        <circle cx="192" cy="${yTarget}" r="${answerHi ? 12 : 10}" fill="var(--sage-strong)"/>
        <text x="192" y="${isDown ? 103 : 17}" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(targetLbl)}</text>
      </g>
    </svg>
  `;
}

function buildCuratedSingDemoExercise(baseEx) {
  if (baseEx && (baseEx.type === "sing-interval" || baseEx.type === "sing-degree") && baseEx.singTask) {
    return {
      ...baseEx,
      isTutorialDemo: true,
      isSolved: false,
      singReplay: false
    };
  }
  if (baseEx?.type === "sing-degree" && typeof generateSingDegreeExercise === "function") {
    generateSingDegreeExercise();
  } else if (typeof generateSingIntervalExercise === "function") {
    generateSingIntervalExercise();
  }
  return { ...state.currentExercise, isTutorialDemo: true, isSolved: false, singReplay: false };
}

function playTutorialSingPromptOnly(ex) {
  if (!ex?.singTask || !audioEngine?.isInitialized) return;
  const plan = typeof getSingMatchPromptPlan === "function" ? getSingMatchPromptPlan(ex) : null;
  if (plan?.events?.length) {
    const base = (typeof getAudioClockSec === "function" ? getAudioClockSec() : (audioEngine.rawCtx?.currentTime || 0)) + 0.04;
    plan.events.forEach(ev => {
      audioEngine.playStep(ev.notes, ev.dur, ev.bass, ev.mode, { atTime: base + ev.atSec, legato: false, exactVoices: Boolean(ev.exactVoices) });
    });
  } else if (Number.isFinite(ex.singTask.refMidi)) {
    audioEngine.playStep([midiToNote(ex.singTask.refMidi)], 1.0, null, "interval");
  }
}

const SING_MATCH_TUTORIAL_RECIPE = {
    groupId: "sing-match",
    title: (ex) => ex?.type === "sing-degree"
      ? tr("Stufen treffen verstehen", "Understanding Sing Degrees")
      : tr("Intervalle treffen verstehen", "Understanding Sing Intervals"),
    lens: {
      ideaTitle: () => tr("Erst hören – dann nachsingen!", "Listen first — then sing back!"),
      ideaText: (ex) => {
        const v = getSingDemoVariant(ex);
        if (v === "degree") {
          return tr(
            "Lauscher spielt dir zuerst eine kurze Kadenz und das Zuhause (Do) vor. Danach wartet das Mikrofon – und du singst oder summst einfach die gesuchte Stufe!",
            "Lauscher first plays a short cadence and home (Do). Then the microphone listens — and you simply sing or hum the target degree!"
          );
        }
        return v === "interval-down"
          ? tr(
              "Lauscher spielt dir den Ausgangston vor. Danach wartet das Mikrofon – und du singst das gesuchte Intervall abwärts nach!",
              "Lauscher plays the starting note first. Then the microphone listens — and you sing the target interval going down!"
            )
          : tr(
              "Lauscher spielt dir den Ausgangston vor. Danach wartet das Mikrofon – und du singst das gesuchte Intervall aufwärts nach!",
              "Lauscher plays the starting note first. Then the microphone listens — and you sing the target interval going up!"
            );
      },
      ideaMascotNote: () => tr(
        "Keine Sorge wegen deiner Stimmlage: Tief oder hoch (Oktave) ist völlig egal – du kannst sogar einfach „mm“ oder „la“ summen!",
        "Don’t worry about vocal range: any octave counts — you can even just hum “mm” or sing “la”!"
      ),
      ideaSvg: (ex) => buildTutorialSingSvg("overview", getSingDemoVariant(ex)),
      contrastTitle: () => tr("So klingt Ruf & Antwort!", "Hear Call & Response!"),
      contrastHint: () => tr(
        "Hör erst den Ausgangston von Lauscher und danach, wie dein gesungener Zielton dazu klingt.",
        "First hear Lauscher’s prompt, then hear how your sung target pitch fits on top."
      ),
      contrastDoneHint: () => tr(
        "Genau so! Erst ruhig zuhören, dann den Zielton kurz und entspannt halten.",
        "Exactly like that! Listen calmly first, then hold your target note gently."
      ),
      contrastSvg: (activeId, ex) => buildTutorialSingSvg(activeId || "overview", getSingDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getSingDemoVariant(ex);
        if (v === "degree") {
          return [
            {
              id: "prompt",
              tone: "lilac",
              title: tr("1. Lauscher: Kadenz + Do", "1. Lauscher: Cadence + Do"),
              sub: tr("gibt dir dein Zuhause", "anchors your home note"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                const seq = [
                  { notes: ["C4", "E4", "G4"], bass: "C3", dur: 0.45 },
                  { notes: ["F4", "A4", "C5"], bass: "F3", dur: 0.45 },
                  { notes: ["G4", "B4", "D5"], bass: "G3", dur: 0.45 },
                  { notes: ["C4", "E4", "G4"], bass: "C3", dur: 0.65 }
                ];
                seq.forEach((ch, idx) => {
                  scheduleTutorialTimer(() => {
                    audioEngine.playStep(ch.notes, ch.dur, ch.bass, "cadence");
                  }, idx * 460);
                });
              }
            },
            {
              id: "answer",
              tone: "sage",
              title: tr("2. Antwort: Do → Mi", "2. Response: Do → Mi"),
              sub: tr("dein gesungener Zielton", "your sung target pitch"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                audioEngine.playStep(["C4"], 0.5, null, "interval");
                scheduleTutorialTimer(() => audioEngine.playStep(["E4"], 0.9, null, "interval"), 560);
              }
            }
          ];
        }
        const isDown = v === "interval-down";
        const refN = isDown ? "G4" : "C4";
        const tgtN = isDown ? "C4" : "G4";
        return [
          {
            id: "prompt",
            tone: "lilac",
            title: tr("1. Lauscher: Ausgangston", "1. Lauscher: Starting note"),
            sub: tr("kurz anhören & merken", "listen & lock it in"),
            play: () => {
              if (audioEngine?.isInitialized) audioEngine.playStep([refN], 0.95, null, "interval");
            }
          },
          {
            id: "answer",
            tone: "sage",
            title: isDown ? tr("2. Ziel: Quinte abwärts ↘", "2. Target: 5th down ↘") : tr("2. Ziel: Quinte aufwärts ↗", "2. Target: 5th up ↗"),
            sub: tr("Ausgangston → dein Zielton", "starting note → your target"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              audioEngine.playStep([refN], 0.52, null, "interval");
              scheduleTutorialTimer(() => audioEngine.playStep([tgtN], 0.95, null, "interval"), 580);
            }
          }
        ];
      },
      trickTitle: () => tr("Dein Sing-Trick", "Your singing trick"),
      tricks: () => [
        tr("Erst auf „Jetzt du“ warten: Solange das Klavier klingt, hört das Mikro kurz weg, damit es nur deine Stimme misst.", "Wait for “Your turn”: while the piano plays, the mic pauses so it only hears your voice."),
        tr("1 Sekunde ruhig halten: Sing oder summe einfach auf „la“ oder „mm“ – die Oktave spielt keine Rolle!", "Hold steadily for 1 second: sing or hum on “la” or “mm” — any octave works!")
      ],
      startCta: () => tr("▶ 1× gemeinsam ausprobieren", "▶ Try 1× together")
    },
    buildCuratedExample: buildCuratedSingDemoExercise,
    guided: {
      mode: "sing-demo",
      playPrompt: playTutorialSingPromptOnly,
      extraListenAction: {
        label: () => tr("Zielton vorhören", "Preview target"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (Number.isFinite(ex?.singTask?.targetMidi) && audioEngine?.isInitialized) {
            audioEngine.playStep([midiToNote(ex.singTask.targetMidi)], 0.95, null, "interval");
          }
        }
      },
      extraActAction: {
        label: () => tr("Zielton vorhören", "Preview target"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (Number.isFinite(ex?.singTask?.targetMidi) && audioEngine?.isInitialized) {
            audioEngine.playStep([midiToNote(ex.singTask.targetMidi)], 0.95, null, "interval");
          }
        }
      },
      actSkipAction: {
        label: () => tr("Ohne Mikro weiter →", "Continue without mic →")
      },
      listenTitle: () => tr("Erst den Ausgangston hören", "Hear the starting note first"),
      listenText: () => tr(
        "Hör dir den Ausgangston an – mit „Zielton vorhören“ kannst du in der Proberunde sogar schon spicken, wie dein Ziel klingt!",
        "Listen to the starting note — tap “Preview target” during the practice run to peek at your target pitch!"
      ),
      actTitle: () => tr("Jetzt du – sing ins Zielband!", "Your turn — sing into the target band!"),
      actText: () => tr(
        "Tippe unten auf das Mikrofon-Pad und sing den Ton nach (das Zielband hilft dir) – oder geh ohne Mikro direkt weiter.",
        "Tap the microphone pad below and sing the note (the target band guides you) — or continue without a mic."
      ),
      doneTitle: () => tr("Proberunde geschafft ✓", "Practice run complete ✓"),
      doneText: () => tr(
        "Stark! Gleich starten 2 Aufgaben mit kleinen Stützrädern.",
        "Awesome! Next up are 2 tasks with gentle training wheels."
      )
    },
    scaffold: {
      anchorText: () => tr("Kurz zuhören, dann den Ton ~1 Sekunde ruhig halten (Oktave egal).", "Listen first, then hold your note steadily for ~1 second (any octave)."),
      compareAction: {
        label: () => tr("Ausgangston", "Starting Note"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (Number.isFinite(ex?.singTask?.refMidi) && audioEngine?.isInitialized) {
            audioEngine.playStep([midiToNote(ex.singTask.refMidi)], 0.95, null, "interval");
          }
        }
      },
      tipText: (ex) => {
        if (ex?.type === "sing-degree") {
          return tf("Tipp: Summe dich im Kopf leise von Do hoch bis {target}.", "Tip: Silently walk up in your head from Do to {target}.", { target: ex?.singTask?.taskMain || "" });
        }
        const dirWord = Number(ex?.directionSign) < 0 ? tr("abwärts", "downward") : tr("aufwärts", "upward");
        return tf("Tipp: Stell dir den Sprung {dir} zuerst kurz im Kopf vor, bevor du singst.", "Tip: Imagine the {dir} leap in your head for a split second before singing.", { dir: dirWord });
      },
      ahaText: () => tr("Super gesungen! Deine Stimme und dein Gehör arbeiten perfekt zusammen.", "Nicely sung! Your voice and ear are syncing up fast.")
    }
  };

function syncSingMatchExerciseHeader({ ex }) {
  const isSingSeq = typeof isSingSequenceTask === "function" && isSingSequenceTask(ex.singTask);
  let barsGridClass = "cols-2";
  if (isSingSeq) {
    const len = ex.bars?.length || ex.singTask.targetMidis.length;
    barsGridClass = len === 3 ? "cols-3" : (len >= 5 ? "cols-5" : "");
  }
  return {
    barsGridClass,
    title: getSingMatchModeTitle(ex.type),
    badge: ex.type === "sing-degree"
      ? (ex.keyName || "")
      : (isSingSequenceTask(ex.singTask)
          ? formatLevelName(ex.level || state.settings.singMelodyDifficulty || 1)
          : formatLevelName(state.settings.singIntervalDifficulty || 1)),
    prompt: ex.singTask.ensemble ? singVoiceLevelLabel(ex.level) : ex.singTask.promptKind === "start-note" ? singSightInstruction() : isSingSeq
      ? tf("Sing die {n} Töne nach:", "Sing back the {n} notes:", { n: ex.singTask.targetMidis.length })
      : (ex.type === "sing-degree"
          ? tf("Sing {target} in der Tonart:", "Sing {target} in the key:", { target: ex.singTask.taskMain })
          : tf("Sing {target} vom Ausgangston:", "Sing {target} from the starting note:", { target: ex.singTask.taskLabel }))
  };
}

function buildSingMatchTutorialMeta() {
  return {
    title: tr("So funktioniert: Nachsingen", "How it works: Sing Match"),
    intro: tr(
      "Lauscher spielt dir zuerst den Startton vor – danach singst oder summst du den gesuchten Ton nach (Oktave egal).",
      "Lauscher plays the reference first — then you sing or hum the target note (any octave)."
    ),
    listen: tr(
      "Hör dir den Ausgangston an und merke dir die Zielhöhe.",
      "Listen to the starting note and hear the target pitch in your head."
    ),
    answerPrompt: (lbl) => tf(
      "Gesucht ist {lbl} – sing den Ton kurz und ruhig über das Mikrofon-Pad.",
      "The target is {lbl} — sing the note steadily using the microphone pad.",
      { lbl }
    )
  };
}

registerExerciseMode("sing-interval", {
  levelLabel: getSingIntervalLevelLabel,
  generate: () => generateSingIntervalExercise(),
  play: () => startSingMatchRound({ withPrompt: true }),
  syncHeader: syncSingMatchExerciseHeader,
  tutorialGroup: "sing-match",
  tutorialMeta: buildSingMatchTutorialMeta,
  tutorialRecipe: SING_MATCH_TUTORIAL_RECIPE
});

registerExerciseMode("sing-degree", {
  levelLabel: getSingDegreeLevelLabel,
  generate: () => generateSingDegreeExercise(),
  play: () => startSingMatchRound({ withPrompt: true }),
  syncHeader: syncSingMatchExerciseHeader,
  tutorialGroup: "sing-match",
  tutorialMeta: buildSingMatchTutorialMeta,
  tutorialRecipe: SING_MATCH_TUTORIAL_RECIPE
});

if (typeof registerAudioSession === "function") {
  registerAudioSession("sing-match", {
    order: 160,
    stop: () => stopSingMatchCapture(),
    isActive: () => Boolean(
      (typeof isPitchCaptureRunning === "function" && isPitchCaptureRunning()) ||
      (_singMatch.phase && _singMatch.phase !== "idle" && _singMatch.phase !== "result")
    )
  });
}
