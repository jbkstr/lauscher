"use strict";
/**
 * Lauscher • EQ im Band-Mix (Boost & Cut, prod-eq-mix)
 * 4 Stufen auf den 2-Takt-Band-Loops aus js/soundstage.js:
 * Stufe 1: Boost im Mix (5 Basisbänder)
 * Stufe 2: Boost oder Cut im Mix (5 Basisbänder)
 * Stufe 3: 7 Oktavbänder im Mix (Boost & Cut, feineres Q)
 * Stufe 4: Einzelspur-EQ mitten in der Band (instrumentgerechte Bänder + Solo-Vergleich)
 */

const STUDIO_EQ_MIX_LEVELS = Object.freeze({
  1: Object.freeze({
    scope: "mix",
    allowCut: false,
    boostDb: 8.0,
    cutDb: 0,
    q: 1.4,
    choices: Object.freeze(["125", "250", "1000", "2000", "4000"])
  }),
  2: Object.freeze({
    scope: "mix",
    allowCut: true,
    boostDb: 7.5,
    cutDb: -8.5,
    q: 1.5,
    choices: Object.freeze(["125", "250", "1000", "2000", "4000"])
  }),
  3: Object.freeze({
    scope: "mix",
    allowCut: true,
    boostDb: 6.0,
    cutDb: -7.0,
    q: 2.0,
    choices: Object.freeze(["125", "250", "500", "1000", "2000", "4000", "8000"])
  }),
  4: Object.freeze({
    scope: "track",
    allowCut: true,
    boostDb: 7.0,
    cutDb: -8.0,
    q: 1.8,
    choices: Object.freeze(["125", "250", "500", "1000", "2000", "4000", "8000"])
  })
});

const STUDIO_EQ_AXIS_TICKS = Object.freeze([
  { hz: 125,  label: "125" },
  { hz: 250,  label: "250" },
  { hz: 500,  label: "500" },
  { hz: 1000, label: "1k" },
  { hz: 2000, label: "2k" },
  { hz: 4000, label: "4k" },
  { hz: 8000, label: "8k" }
]);

function getProdEqMixLevelLabel(level) {
  switch (Number(level)) {
    case 1: return tr("Boost (5 Bänder)", "Boost (5 Bands)");
    case 2: return tr("Boost & Cut (5 Bänder)", "Boost & Cut (5 Bands)");
    case 3: return tr("Fein (7 Bänder)", "Fine (7 Bands)");
    case 4: return tr("Einzelspur im Mix", "Single Track in Mix");
    default: return tr("Boost (5 Bänder)", "Boost (5 Bands)");
  }
}

function parseStudioEqChoiceKey(rawKey) {
  const s = String(rawKey || "");
  if (s.startsWith("cut:")) return { direction: "cut", bandKey: s.slice(4) };
  if (s.startsWith("boost:")) return { direction: "boost", bandKey: s.slice(6) };
  return { direction: "boost", bandKey: s };
}

function makeStudioEqChoiceKey(direction, bandKey, allowCut) {
  if (!allowCut) return String(bandKey);
  return `${direction === "cut" ? "cut" : "boost"}:${bandKey}`;
}

function getStudioEqDirectionLabel(direction, short = false) {
  if (direction === "cut") {
    return short ? tr("− Cut", "− Cut") : tr("Absenkung (− Cut)", "Cut (−)");
  }
  return short ? tr("+ Boost", "+ Boost") : tr("Anhebung (+ Boost)", "Boost (+)");
}

function formatStudioEqTargetSummary(ex) {
  const def = getLocalizedProdFreq(ex.bandKey) || { symbol: `${ex.freqHz}\u00A0Hz`, short: "" };
  const dbStr = formatStudioDb(ex.gainDb);
  const base = `${def.symbol} · ${dbStr}`;
  if (ex.eqScope === "track" && ex.targetInstrumentId) {
    return `${getSoundstageInstrumentLabel(ex.targetInstrumentId)} · ${base}`;
  }
  return base;
}

/* =====================================================
   GENERATOR (STUFEN 1–4)
   ===================================================== */

function generateProdEqMixExercise() {
  const lvl = Math.max(1, Math.min(4, parseInt(state.settings.prodEqMixDifficulty, 10) || 1));
  const cfg = STUDIO_EQ_MIX_LEVELS[lvl] || STUDIO_EQ_MIX_LEVELS[1];
  const prevEx = state.currentExercise?.type === "prod-eq-mix" ? state.currentExercise : null;

  const { styleId, arrangement } = createStudioBandArrangement({
    prevStyleId: prevEx?.styleId || null,
    prefetch: true
  });

  let targetInstrumentId = null;
  let bandPool = [...cfg.choices];
  let maskedBands = [];

  if (cfg.scope === "track") {
    const queryable = arrangement.tracks.filter(t => t.queryable && STUDIO_INST_EQ_BANDS[t.id]);
    const instCandidates = queryable.filter(t => t.id !== prevEx?.targetInstrumentId);
    const chosenTrack = (instCandidates.length ? instCandidates : queryable)[
      Math.floor(Math.random() * (instCandidates.length || queryable.length))
    ] || queryable[0];
    targetInstrumentId = chosenTrack?.id || "piano";
    bandPool = [...(STUDIO_INST_EQ_BANDS[targetInstrumentId] || cfg.choices)];
    maskedBands = STUDIO_EQ_MASKED_BANDS[styleId]?.[targetInstrumentId] || [];
  }

  const scope = `prod-eq-mix:${lvl}`;
  const toChoiceKeys = bands => bands.flatMap(b => cfg.allowCut ? [`boost:${b}`, `cut:${b}`] : [b]);
  const audibleBands = bandPool.filter(b => !maskedBands.includes(b));
  const parsed = parseStudioEqChoiceKey(pickTargetKeyWithSessionReview(scope, toChoiceKeys(audibleBands), prevEx?.reviewKey || null));
  const direction = cfg.allowCut ? parsed.direction : "boost";
  const bandKey = audibleBands.includes(parsed.bandKey) ? parsed.bandKey : audibleBands[0];
  const freqDef = getLocalizedProdFreq(bandKey) || getLocalizedProdFreq("1000");
  const gainDb = direction === "cut" ? cfg.cutDb : cfg.boostDb;
  const makeupGain = computeStudioEqMakeupGain(gainDb, cfg.q);
  const targetKey = makeStudioEqChoiceKey(direction, bandKey, cfg.allowCut);
  const dbStr = formatStudioDb(gainDb);

  const label = targetInstrumentId
    ? `${getSoundstageInstrumentLabel(targetInstrumentId)}: ${freqDef.symbol} (${dbStr})`
    : `${freqDef.symbol} (${dbStr})`;

  state.currentExercise = {
    type: "prod-eq-mix",
    level: lvl,
    levelLabel: getProdEqMixLevelLabel(lvl),
    eqScope: cfg.scope,
    allowCut: cfg.allowCut,
    styleId,
    keyName: getSoundstageStyleLabel(styleId),
    arrangement,
    targetInstrumentId,
    bandKey,
    freqHz: freqDef.freqHz,
    direction,
    gainDb,
    q: cfg.q,
    makeupGain,
    bandChoices: bandPool,
    choices: toChoiceKeys(bandPool),
    targetIndex: 0,
    targetItem: {
      key: targetKey,
      bandKey,
      freqHz: freqDef.freqHz,
      direction,
      gainDb,
      symbol: `${freqDef.symbol} ${dbStr}`,
      short: freqDef.short,
      label,
      displayMain: `${freqDef.symbol} · ${dbStr}`,
      desc: `${freqDef.label} • ${getStudioEqDirectionLabel(direction)}`
    },
    bars: [{ symbol: targetInstrumentId ? getSoundstageInstrumentLabel(targetInstrumentId) : tr("Band-Mix", "Band Mix") }],
    selectedDirection: cfg.allowCut ? null : "boost",
    selectedBandKey: null,
    lockedDirection: null,
    lockedBandKey: null,
    wrongBandKeys: [],
    lastWrongPick: null,
    studioBypassed: false,
    studioCompareMode: "mix",
    focusHelpActive: false,
    reviewScope: scope,
    reviewKey: targetKey
  };
}

/* =====================================================
   AUDIO-OPTIONEN & WIEDERGABE
   ===================================================== */

function buildProdEqMixOptions(ex, overrideEq = null) {
  const eqParams = overrideEq || {
    freqHz: ex.freqHz,
    q: ex.q,
    gainDb: ex.gainDb,
    makeupGain: ex.makeupGain
  };
  const isSolo = Boolean(ex.solved && ex.studioCompareMode === "solo" && ex.targetInstrumentId);
  const focusId = !ex.solved && ex.focusHelpActive && !state.exam?.active && ex.targetInstrumentId
    ? ex.targetInstrumentId
    : null;

  if (ex.eqScope === "track" && ex.targetInstrumentId) {
    return {
      soloTrackId: isSolo ? ex.targetInstrumentId : null,
      focusTrackId: focusId,
      headroomDb: -4.5,
      trackFx: {
        // Ohne Lautheitsausgleich, sonst würde das Instrument beim Boost im Mix leiser statt deutlicher.
        [ex.targetInstrumentId]: { eq: { ...eqParams, makeupGain: 1 } }
      }
    };
  }
  return {
    soloTrackId: null,
    focusTrackId: null,
    headroomDb: -4.5,
    masterEq: eqParams
  };
}

function playProdEqMixExercise(ex, currentId, listenOnlyCycleToken) {
  if (!ex || ex.type !== "prod-eq-mix" || !ex.arrangement) return;
  playStudioBandExercise(ex, currentId, listenOnlyCycleToken, {
    buildMixOptions: (cur) => buildProdEqMixOptions(cur),
    onCycleStart: (cur) => {
      updateProdEqMixStageHeader(cur, cur.solved ? "solved" : "playing");
      renderProdEqMixVisual(cur);
      syncProdEqMixRefBtn(cur);
    }
  });
}

function getProdEqMixRefButtonLabel(ex) {
  if (ex?.studioBypassed) return tr("Neutral: An", "Neutral: On");
  return tr("Neutral hören", "Hear Neutral");
}

function syncProdEqMixRefBtn(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-eq-mix") return;
  syncStudioRefButtonUI(
    Boolean(ex.studioBypassed),
    tr("Neutral: An", "Neutral: On"),
    tr("Neutral hören", "Hear Neutral")
  );
}

function toggleProdEqMixNeutral(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-eq-mix") return;
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  toggleStudioLiveBypass(ex, !ex.studioBypassed, {
    onUiRefresh: (cur) => {
      syncProdEqMixRefBtn(cur);
      renderProdEqMixVisual(cur);
      if (cur.solved) renderProdEqMixAnswerUI(cur);
    }
  });
}

/* =====================================================
   EQ-KURVEN-BÜHNE (SVG, DIR="LTR")
   ===================================================== */

function studioEqFreqToX(freqHz, xMin = 24, xMax = 296) {
  const fMin = Math.log2(63);
  const fMax = Math.log2(12000);
  const f = Math.max(63, Math.min(12000, Number(freqHz) || 1000));
  const t = (Math.log2(f) - fMin) / (fMax - fMin);
  return Math.round((xMin + t * (xMax - xMin)) * 10) / 10;
}

function studioEqDbToY(db, yZero = 58, pxPerDb = 3.6) {
  const clamped = Math.max(-11, Math.min(11, Number(db) || 0));
  return Math.round((yZero - clamped * pxPerDb) * 10) / 10;
}

function buildStudioEqCurvePath(centerHz, gainDb, q, yZero = 58) {
  const f0 = Math.max(63, Number(centerHz) || 1000);
  const qVal = Math.max(0.7, Number(q) || 1.6);
  const pts = [];
  const steps = 44;
  const fMinLog = Math.log2(63);
  const fMaxLog = Math.log2(12000);
  for (let i = 0; i <= steps; i++) {
    const f = Math.pow(2, fMinLog + (i / steps) * (fMaxLog - fMinLog));
    const ratio = (f / f0) - (f0 / f);
    const respDb = gainDb / (1 + Math.pow(qVal * ratio, 2));
    const x = studioEqFreqToX(f);
    const y = studioEqDbToY(respDb, yZero);
    pts.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
  }
  return pts.join(" ");
}

function buildProdEqMixVisualSVG(ex) {
  if (!ex || ex.type !== "prod-eq-mix") return "";
  const isSolved = Boolean(ex.solved);
  const yZero = 58;
  const yPlus6 = studioEqDbToY(6, yZero);
  const yMinus6 = studioEqDbToY(-6, yZero);

  const gridLines = STUDIO_EQ_AXIS_TICKS.map(tk => {
    const x = studioEqFreqToX(tk.hz);
    const isBandChoice = (ex.bandChoices || ex.choices || []).includes(String(tk.hz));
    return `
      <line x1="${x}" y1="16" x2="${x}" y2="96" class="st-eq-grid-v ${isBandChoice ? "is-choice" : ""}" />
      <text x="${x}" y="112" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.5" font-weight="700" class="ss-axis-label">${tk.label}</text>
    `;
  }).join("");

  let curveSvg = "";

  if (isSolved) {
    const isCut = ex.gainDb < 0;
    const curveD = buildStudioEqCurvePath(ex.freqHz, ex.gainDb, ex.q, yZero);
    const fillD = `${curveD} L ${studioEqFreqToX(12000)} ${yZero} L ${studioEqFreqToX(63)} ${yZero} Z`;
    const peakX = studioEqFreqToX(ex.freqHz);
    const peakY = studioEqDbToY(ex.gainDb, yZero);
    const toneClass = isCut ? "is-cut" : "is-boost";

    // Optional gestrichelte Vergleichskurve des letzten Fehlversuchs
    if (ex.lastWrongPick && ex.lastWrongPick.freqHz) {
      const wrongD = buildStudioEqCurvePath(ex.lastWrongPick.freqHz, ex.lastWrongPick.gainDb, ex.q, yZero);
      curveSvg += `<path d="${wrongD}" class="st-eq-wrong-curve" />`;
    }

    curveSvg += `
      <path d="${fillD}" class="st-eq-fill ${toneClass}" />
      <path d="${curveD}" class="st-eq-curve ${toneClass}" />
      <line x1="${peakX}" y1="${yZero}" x2="${peakX}" y2="${peakY}" class="st-eq-stem ${toneClass}" />
      <circle cx="${peakX}" cy="${peakY}" r="5.5" class="st-eq-dot ${toneClass}" />
    `;
  } else {
    const badgeText = ex.studioBypassed
      ? tr("Neutral (0 dB)", "Neutral (0 dB)")
      : (ex.allowCut ? tr("Mit EQ · Boost / Cut ?", "EQ On · Boost / Cut?") : tr("Mit EQ · +Boost ?", "EQ On · +Boost?"));
    const badgeClass = ex.studioBypassed ? "is-neutral" : "is-active";
    curveSvg = `
      <g class="st-eq-mystery ${badgeClass}">
        <rect x="92" y="42" width="136" height="30" rx="15" class="st-eq-pill-bg" />
        <text x="160" y="61" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10.2" font-weight="700" class="st-eq-pill-txt">${escapeHtml(badgeText)}</text>
      </g>
    `;
  }

  return `
    <svg class="ss-stage-svg studio-eq-svg" viewBox="0 0 320 124" fill="none" aria-hidden="true">
      <line x1="20" y1="${yPlus6}" x2="300" y2="${yPlus6}" class="st-eq-grid-h" />
      <line x1="20" y1="${yMinus6}" x2="300" y2="${yMinus6}" class="st-eq-grid-h" />
      ${gridLines}
      <line x1="20" y1="${yZero}" x2="300" y2="${yZero}" class="st-eq-zero-line" />
      <text x="16" y="${yPlus6 + 3}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="7.5" font-weight="700" class="ss-axis-label">+6</text>
      <text x="16" y="${yZero + 3}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="7.5" font-weight="700" class="ss-axis-label">0</text>
      <text x="16" y="${yMinus6 + 3}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="7.5" font-weight="700" class="ss-axis-label">−6</text>
      ${curveSvg}
    </svg>
  `;
}

function renderProdEqMixVisual(ex = state.currentExercise) {
  const host = document.getElementById("stageSoundstageVisual");
  if (!host) return;
  if (!ex || ex.type !== "prod-eq-mix") {
    host.classList.add("hidden");
    host.innerHTML = "";
    return;
  }

  const targetIds = ex.targetInstrumentId ? [ex.targetInstrumentId] : [];
  const badges = ex.solved && ex.targetInstrumentId
    ? { [ex.targetInstrumentId]: `${getLocalizedProdFreq(ex.bandKey)?.symbol || ""} ${formatStudioDb(ex.gainDb)}` }
    : null;
  const castHtml = buildStudioCastRowHtml(ex.arrangement, { targetIds, badgesByTrackId: badges });

  host.innerHTML = `
    <div class="ss-stage-canvas" dir="ltr">${buildProdEqMixVisualSVG(ex)}</div>
    <div class="ss-cast-row">${castHtml}</div>
  `;
  host.classList.remove("hidden");
}

/* =====================================================
   BÜHNEN-KOPFZEILE
   ===================================================== */

function updateProdEqMixStageHeader(ex, phase = "idle", detailText = "") {
  if (!ex || ex.type !== "prod-eq-mix") return;
  const subEl = document.getElementById("stageSubtext");
  const mainEl = document.getElementById("stageMainText");
  const descEl = document.getElementById("stageFunctionText");
  const isTrack = ex.eqScope === "track" && Boolean(ex.targetInstrumentId);
  const instName = isTrack ? getSoundstageInstrumentLabel(ex.targetInstrumentId) : "";
  const titlePrompt = isTrack
    ? tf("EQ auf {inst}", "EQ on {inst}", { inst: instName })
    : (ex.allowCut ? tr("EQ im Band-Mix", "EQ in Band Mix") : tr("EQ-Boost im Mix", "EQ Boost in Mix"));

  if (phase === "solved") {
    if (subEl) subEl.textContent = `${tr("RICHTIG!", "CORRECT!")} • ${getSoundstageStyleLabel(ex.styleId)}`;
    if (mainEl) mainEl.textContent = formatStudioEqTargetSummary(ex);
    if (descEl) {
      descEl.textContent = detailText || (
        isTrack
          ? tr("Vergleiche unten „Mit EQ“, „Neutral“ oder „Solo“ zum Nachhören.", "Compare “EQ On”, “Neutral”, or “Solo” below.")
          : tr("Schalte unten zwischen „Mit EQ“ und „Neutral“ um und präge dir den Klang ein.", "Toggle “EQ On” and “Neutral” below to lock in the sound.")
      );
    }
    return;
  }

  if (phase === "wrong") {
    if (subEl) subEl.textContent = tr("NICHT GANZ", "NOT QUITE");
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      descEl.textContent = detailText || tr("Schalte kurz auf „Neutral hören“ um und vergleiche noch einmal.", "Toggle “Hear Neutral” briefly and compare again.");
    }
    return;
  }

  if (phase === "awaiting") {
    if (subEl) subEl.textContent = `${getSoundstageStyleLabel(ex.styleId).toUpperCase()} • ${tr("DEIN TIPP", "YOUR PICK")}`;
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      if (ex.focusHelpActive && isTrack) {
        descEl.textContent = tf("Fokus-Hilfe aktiv: {inst} steht etwas weiter vorn im Mix.", "Focus help active: {inst} is brought slightly forward in the mix.", { inst: instName });
      } else {
        descEl.textContent = ex.allowCut
          ? tr("Wähle Boost oder Cut und das veränderte Frequenzband.", "Choose Boost or Cut and the changed frequency band.")
          : tr("Welches Frequenzband ist im Mix angehoben?", "Which frequency band is boosted in the mix?");
      }
    }
    return;
  }

  if (subEl) {
    subEl.textContent = isTrack
      ? tr("EINZELSPUR-EQ IM MIX", "SINGLE-TRACK EQ IN MIX")
      : (ex.allowCut ? tr("BOOST ODER CUT IM MIX", "BOOST OR CUT IN MIX") : tr("EQ-BOOST IM MIX", "EQ BOOST IN MIX"));
  }
  if (mainEl) mainEl.textContent = titlePrompt;
  if (descEl) {
    if (ex.focusHelpActive && isTrack) {
      descEl.textContent = tf("Fokus-Hilfe aktiv: {inst} steht etwas weiter vorn im Mix.", "Focus help active: {inst} is brought slightly forward in the mix.", { inst: instName });
    } else if (phase === "playing") {
      descEl.textContent = tr("Tippe jederzeit auf „Neutral hören“ für den direkten A/B-Vergleich.", "Tap “Hear Neutral” anytime for an instant A/B comparison.");
    } else {
      descEl.textContent = tr("Drücke auf Abspielen und nutze „Neutral hören“ zum Vergleichen.", "Press Play and use “Hear Neutral” to compare.");
    }
  }
}

/* =====================================================
   ANTWORT-UI & AUSWERTUNG
   ===================================================== */

function renderProdEqMixAnswerUI(ex) {
  const wrap = document.getElementById("soundstageControlWrap");
  if (!wrap) return;
  if (!ex || ex.type !== "prod-eq-mix") {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  const restoreFocus = rememberControlFocus(wrap, { fallback: ["[data-studio-compare]", "[data-eq-dir]", "[data-eq-band]"] });
  const isSolved = Boolean(ex.solved);

  let compareBarHtml = "";
  if (isSolved && !state.exam?.active) {
    const compareItems = [
      { id: "mix", label: tr("Mit EQ", "EQ On") },
      { id: "neutral", label: tr("Neutral", "Neutral") }
    ];
    if (ex.eqScope === "track" && ex.targetInstrumentId) {
      compareItems.push({
        id: "solo",
        label: tf("Solo: {inst}", "Solo: {inst}", { inst: getSoundstageInstrumentLabel(ex.targetInstrumentId) })
      });
    }
    compareBarHtml = buildStudioCompareBarHtml(compareItems, ex.studioCompareMode || "mix");
  }

  let dirRowHtml = "";
  if (ex.allowCut) {
    const activeDir = isSolved ? ex.direction : (ex.lockedDirection || ex.selectedDirection);
    const boostCorrect = isSolved && ex.direction === "boost";
    const cutCorrect = isSolved && ex.direction === "cut";
    const boostLocked = !isSolved && ex.lockedDirection === "boost";
    const cutLocked = !isSolved && ex.lockedDirection === "cut";
    const boostWrong = !isSolved && ex.wrongDirection === "boost";
    const cutWrong = !isSolved && ex.wrongDirection === "cut";
    const boostMark = (boostCorrect || boostLocked) ? ` <span class="studio-eq-dir-mark" aria-hidden="true">✓</span>` : (boostWrong ? ` <span class="studio-eq-dir-mark" aria-hidden="true">✗</span>` : "");
    const cutMark = (cutCorrect || cutLocked) ? ` <span class="studio-eq-dir-mark" aria-hidden="true">✓</span>` : (cutWrong ? ` <span class="studio-eq-dir-mark" aria-hidden="true">✗</span>` : "");
    dirRowHtml = `
      <div class="studio-eq-dir-row" role="group" aria-label="${escapeHtml(tr("Richtung wählen: Boost oder Cut", "Choose direction: Boost or Cut"))}">
        <button type="button"
          class="btn-tool studio-eq-dir-btn is-boost ${activeDir === "boost" ? "active" : ""} ${boostCorrect || boostLocked ? "btn-correct" : ""} ${boostWrong ? "btn-wrong" : ""}"
          aria-pressed="${activeDir === "boost"}"
          data-eq-dir="boost"
          ${isSolved ? "disabled" : ""}>
          <span class="studio-eq-dir-sign" aria-hidden="true">+</span>
          <span>${escapeHtml(tr("Boost", "Boost"))}</span>
          <span class="studio-eq-dir-sub">${escapeHtml(tr("angehoben", "boosted"))}</span>${boostMark}
        </button>
        <button type="button"
          class="btn-tool studio-eq-dir-btn is-cut ${activeDir === "cut" ? "active" : ""} ${cutCorrect || cutLocked ? "btn-correct" : ""} ${cutWrong ? "btn-wrong" : ""}"
          aria-pressed="${activeDir === "cut"}"
          data-eq-dir="cut"
          ${isSolved ? "disabled" : ""}>
          <span class="studio-eq-dir-sign" aria-hidden="true">−</span>
          <span>${escapeHtml(tr("Cut", "Cut"))}</span>
          <span class="studio-eq-dir-sub">${escapeHtml(tr("abgesenkt", "cut"))}</span>${cutMark}
        </button>
      </div>
    `;
  }

  const bands = Array.isArray(ex.bandChoices) ? ex.bandChoices : [];
  const bandsHtml = bands.map(bKey => {
    const def = getLocalizedProdFreq(bKey) || { symbol: `${bKey}\u00A0Hz`, short: "" };
    const isCorrect = isSolved && bKey === ex.bandKey;
    const isLockedOk = !isSolved && ex.lockedBandKey === bKey;
    const isSelected = !isSolved && ex.selectedBandKey === bKey && !isLockedOk;
    const isWrong = !isSolved && (ex.wrongBandKeys || []).includes(bKey);
    return `
      <button type="button"
        class="degree-btn ss-zone-btn studio-eq-band-btn ${isCorrect || isLockedOk ? "btn-correct" : ""} ${isSelected ? "is-selected" : ""} ${isWrong ? "btn-wrong" : ""}"
        data-eq-band="${escapeHtml(bKey)}"
        aria-pressed="${isSelected || isLockedOk || isCorrect}"
        ${isSolved ? "disabled" : ""}>
        <div class="degree-roman ss-zone-short" dir="ltr">${escapeHtml(def.symbol)}</div>
        <span class="degree-label ss-zone-sub">${escapeHtml(def.short)}</span>
      </button>
    `;
  }).join("");

  wrap.innerHTML = `
    ${compareBarHtml}
    ${dirRowHtml}
    <div class="ss-zone-strip studio-eq-band-strip is-count-${bands.length}" dir="ltr">${bandsHtml}</div>
  `;

  wrap.querySelectorAll("[data-eq-dir]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      handleProdEqMixDirectionPick(btn.dataset.eqDir, btn, e);
    });
  });

  wrap.querySelectorAll("[data-eq-band]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      handleProdEqMixBandPick(btn.dataset.eqBand, btn, e);
    });
  });

  wrap.querySelectorAll("[data-studio-compare]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerStudioComparePlayback(ex, btn.dataset.studioCompare, {
        playFn: playProdEqMixExercise,
        onUiRefresh: (cur) => {
          syncProdEqMixRefBtn(cur);
          renderProdEqMixVisual(cur);
          renderProdEqMixAnswerUI(cur);
        }
      });
    });
  });

  restoreFocus();
}

function handleProdEqMixDirectionPick(dir, btnEl, inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-eq-mix" || ex.solved || ex.isSolved || !ex.allowCut) return;
  ex.selectedDirection = dir === "cut" ? "cut" : "boost";
  ex.wrongDirection = null;
  const activeBand = ex.lockedBandKey || ex.selectedBandKey;
  if (activeBand) {
    evaluateProdEqMixPick(ex, ex.selectedDirection, activeBand, btnEl, inputEvent);
  } else {
    renderProdEqMixAnswerUI(ex);
    if (typeof announceForScreenReader === "function") {
      announceForScreenReader(tf("{dir} gewählt – jetzt das Frequenzband wählen.", "{dir} selected — now pick the frequency band.", {
        dir: getStudioEqDirectionLabel(ex.selectedDirection, true)
      }));
    }
  }
}

function handleProdEqMixBandPick(bandKey, btnEl, inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-eq-mix" || ex.solved || ex.isSolved) return;
  if (!ex.allowCut) {
    evaluateProdEqMixPick(ex, "boost", bandKey, btnEl, inputEvent);
    return;
  }
  ex.selectedBandKey = bandKey;
  const activeDir = ex.lockedDirection || ex.selectedDirection;
  if (activeDir) {
    evaluateProdEqMixPick(ex, activeDir, bandKey, btnEl, inputEvent);
  } else {
    renderProdEqMixAnswerUI(ex);
    const def = getLocalizedProdFreq(bandKey);
    const descEl = document.getElementById("stageFunctionText");
    if (descEl) {
      descEl.textContent = tf("{band} gewählt – jetzt oben + Boost oder − Cut wählen!", "{band} selected — now pick + Boost or − Cut above!", {
        band: def?.symbol || bandKey
      });
    }
    if (typeof announceForScreenReader === "function") {
      announceForScreenReader(tf("{band} gewählt – jetzt Boost oder Cut wählen.", "{band} selected — now choose Boost or Cut.", {
        band: def?.symbol || bandKey
      }));
    }
  }
}

function evaluateProdEqMixPick(ex, pickedDir, pickedBand, btnEl, inputEvent = null) {
  if (!ex || ex.type !== "prod-eq-mix" || ex.solved || ex.isSolved) return;
  const chosenKey = makeStudioEqChoiceKey(pickedDir, pickedBand, ex.allowCut);

  if (state.exam?.active && typeof handleExamChoiceAnswer === "function") {
    handleExamChoiceAnswer(ex, chosenKey, btnEl);
    return;
  }

  const bandOk = pickedBand === ex.bandKey;
  const dirOk = !ex.allowCut || pickedDir === ex.direction;

  if (bandOk && dirOk) {
    finalizeStudioBandCorrect(ex, {
      btnEl,
      inputEvent,
      srText: tf("Richtig! {summary}", "Correct! {summary}", { summary: formatStudioEqTargetSummary(ex) }),
      updateHeader: updateProdEqMixStageHeader,
      renderVisual: renderProdEqMixVisual,
      renderAnswer: renderProdEqMixAnswerUI
    });
    return;
  }

  const cfg = STUDIO_EQ_MIX_LEVELS[ex.level] || STUDIO_EQ_MIX_LEVELS[1];
  const pickedDef = getLocalizedProdFreq(pickedBand);
  ex.lastWrongPick = {
    bandKey: pickedBand,
    freqHz: pickedDef?.freqHz || 1000,
    direction: pickedDir,
    gainDb: pickedDir === "cut" ? (cfg.cutDb || -7.5) : cfg.boostDb
  };

  let wrongMsg = "";
  if (ex.allowCut && bandOk && !dirOk) {
    ex.lockedBandKey = pickedBand;
    ex.selectedDirection = null;
    ex.wrongDirection = pickedDir;
    wrongMsg = tf(
      "Band stimmt ({band}) – aber angehoben (+ Boost) oder abgesenkt (− Cut)?",
      "Band matches ({band}) — but is it boosted (+ Boost) or cut (− Cut)?",
      { band: pickedDef?.symbol || pickedBand }
    );
  } else if (ex.allowCut && dirOk && !bandOk) {
    ex.lockedDirection = pickedDir;
    ex.selectedBandKey = null;
    if (!ex.wrongBandKeys.includes(pickedBand)) ex.wrongBandKeys.push(pickedBand);
    wrongMsg = tf(
      "Richtung stimmt ({dir}) – {band} war es noch nicht, hör nochmal rein!",
      "Direction matches ({dir}) — not {band}, listen again!",
      { dir: getStudioEqDirectionLabel(pickedDir, true), band: pickedDef?.symbol || pickedBand }
    );
  } else {
    ex.selectedBandKey = null;
    if (!ex.wrongBandKeys.includes(pickedBand)) ex.wrongBandKeys.push(pickedBand);
    if (ex.allowCut && !dirOk) {
      ex.wrongDirection = pickedDir;
      ex.selectedDirection = null;
    }
    wrongMsg = tf(
      "Nicht ganz ({band}) – schalte kurz auf „Neutral hören“ um!",
      "Not quite ({band}) — toggle “Hear Neutral” to compare!",
      { band: pickedDef?.symbol || pickedBand }
    );
  }

  handleStudioBandWrong(ex, {
    chosenKey,
    wrongMsg,
    enableFocusHelp: ex.eqScope === "track",
    whyPick: { targetKey: ex.targetItem.key, chosenKey },
    updateHeader: updateProdEqMixStageHeader,
    renderVisual: renderProdEqMixVisual,
    renderAnswer: renderProdEqMixAnswerUI
  });
}

/* =====================================================
   TUTORIAL-REZEPT (EQ IM BAND-MIX)
   ===================================================== */

function buildTutorialStudioEqSvg(activeKind = "overview") {
  const isBoost = activeKind === "boost";
  const isCut = activeKind === "cut";
  const isNeutral = activeKind === "neutral";
  const anyHi = isBoost || isCut || isNeutral;
  const lblBoost = escapeHtml(tr("+ Boost", "+ Boost"));
  const lblCut = escapeHtml(tr("− Cut", "− Cut"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <line x1="22" y1="60" x2="242" y2="60" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="${isNeutral ? "none" : "4 3"}"/>
      <g opacity="${anyHi && !isBoost ? 0.25 : 1}">
        <path d="M 38 60 Q 86 60 104 24 Q 122 60 170 60" fill="none" stroke="var(--sage-strong)" stroke-width="${isBoost ? 3.4 : 2.5}" stroke-linecap="round"/>
        <text x="104" y="16" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblBoost}</text>
      </g>
      <g opacity="${anyHi && !isCut ? 0.25 : 1}">
        <path d="M 94 60 Q 142 60 160 96 Q 178 60 226 60" fill="none" stroke="var(--peach-strong)" stroke-width="${isCut ? 3.4 : 2.5}" stroke-linecap="round"/>
        <text x="160" y="111" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblCut}</text>
      </g>
    </svg>
  `;
}

function playTutorialStudioEqContrast(kind) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  const arr = buildSoundstageArrangement("soul-funk", 0, {}, [], { neutralBalance: true });
  const opts = kind === "boost"
    ? { headroomDb: -4.5, masterEq: { freqHz: 2000, q: 1.4, gainDb: 9, makeupGain: computeStudioEqMakeupGain(9, 1.4) } }
    : kind === "cut"
      ? { headroomDb: -4.5, masterEq: { freqHz: 1000, q: 1.4, gainDb: -10, makeupGain: computeStudioEqMakeupGain(-10, 1.4) } }
      : { headroomDb: -4.5 };
  if (audioEngine?.isInitialized) {
    audioEngine.playStudioMix(arr, opts);
  }
}

function buildCuratedStudioEqDemoExercise(baseEx) {
  if (baseEx?.type === "prod-eq-mix" && baseEx.arrangement) {
    return { ...baseEx, isTutorialDemo: true, solved: false, studioBypassed: false };
  }
  generateProdEqMixExercise();
  return { ...state.currentExercise, isTutorialDemo: true, solved: false, studioBypassed: false };
}

const STUDIO_EQ_TUTORIAL_RECIPE = {
  groupId: "studio-eq",
  title: () => tr("EQ im Band-Mix hören", "Hearing EQ in a Band Mix"),
  lens: {
    ideaTitle: () => tr("Was verändert der Equalizer?", "What does the equalizer change?"),
    ideaText: () => tr(
      "Ein Equalizer hebt einzelne Frequenzbereiche an (+ Boost) oder nimmt sie zurück (− Cut). Im Band-Mix merkst du das sofort im Vergleich zum neutralen Originalsignal.",
      "An equalizer boosts (+ Boost) or cuts (− Cut) a specific frequency band. Inside a band mix, you spot it right away by comparing against the neutral signal."
    ),
    ideaMascotNote: () => tr(
      "Schalte während der Loop läuft ruhig oft zwischen „Neutral“ und „Mit EQ“ um – der Kontrast macht den Unterschied sofort klar!",
      "Toggle freely between “Neutral” and “EQ On” while the loop plays — the contrast reveals the band immediately!"
    ),
    ideaSvg: () => buildTutorialStudioEqSvg("overview"),
    contrastTitle: () => tr("Neutral · Boost · Cut vergleichen!", "Compare Neutral · Boost · Cut!"),
    contrastHint: () => tr(
      "Hör dir denselben Band-Groove einmal neutral, einmal mit Anhebung und einmal mit Absenkung an.",
      "Hear the same band groove neutral, with a boost, and with a cut."
    ),
    contrastDoneHint: () => tr(
      "Stark! Ein Boost springt hervor, ein Cut höhlt den Bereich spürbar aus.",
      "Great! A boost jumps forward while a cut noticeably hollows out that range."
    ),
    contrastSvg: (activeId) => buildTutorialStudioEqSvg(activeId || "overview"),
    contrastOptions: () => [
      { id: "neutral", tone: "lilac", title: tr("Neutral", "Neutral"), sub: tr("unveränderter Mix", "unprocessed mix"), play: () => playTutorialStudioEqContrast("neutral") },
      { id: "boost", tone: "sage", title: tr("+ Boost (2 kHz)", "+ Boost (2 kHz)"), sub: tr("Präsenz hervorgehoben", "presence pushed forward"), play: () => playTutorialStudioEqContrast("boost") },
      { id: "cut", tone: "peach", title: tr("− Cut (1 kHz)", "− Cut (1 kHz)"), sub: tr("Mitten ausgehöhlt", "midrange scooped out"), play: () => playTutorialStudioEqContrast("cut") }
    ],
    trickTitle: () => tr("Dein EQ-Trick", "Your EQ trick"),
    tricks: () => [
      tr("Erst grob einordnen: Tief (125–250 Hz), Mitte (500 Hz–2 kHz) oder Höhen (4–8 kHz)?", "Narrow down roughly first: lows (125–250 Hz), mids (500 Hz–2 kHz), or highs (4–8 kHz)?"),
      tr("A/B-Schalter nutzen: Beim Wechsel auf „Neutral“ fällt der Unterschied am klarsten auf.", "Use the A/B toggle: switching to “Neutral” makes the change jump right out.")
    ],
    startCta: () => tr("▶\u00A01× gemeinsam heraushören", "▶\u00A0Spot 1× together")
  },
  buildCuratedExample: buildCuratedStudioEqDemoExercise,
  guided: {
    mode: "studio-control",
    playPrompt: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, { ...buildProdEqMixOptions(ex), bypassed: false });
      }
    },
    extraListenAction: {
      label: () => tr("Neutral hören", "Hear Neutral"),
      onClick: (ex) => {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playStudioMix(ex.arrangement, { ...buildProdEqMixOptions(ex), bypassed: true });
        }
      }
    },
    prepareGuidedTarget: (ex, wrap) => {
      if (ex.allowCut) {
        ex.selectedDirection = ex.direction;
        renderProdEqMixAnswerUI(ex);
      }
      return wrap?.querySelector(`[data-eq-band="${ex.bandKey}"]`) || null;
    },
    listenTitle: () => tr("Erst den Band-Mix hören", "Listen to the band mix first"),
    listenText: () => tr("Hör den bearbeiteten Mix und vergleiche ihn gern mit „Neutral hören“.", "Listen to the processed mix and compare with “Hear Neutral”."),
    actTitle: () => tr("Jetzt du – wähle das erkannte Band!", "Your turn — tap the matching band!"),
    actText: (lbl) => tf("Hier liegt der EQ bei {lbl} – tippe unten auf die markierte Kachel!", "The EQ sits at {lbl} — tap the highlighted tile below!", { lbl }),
    doneTitle: () => tr("Sauber erkannt ✓", "Spotted cleanly ✓"),
    doneText: () => tr("Gleich starten 2 Aufgaben mit kleinen Hörhilfen.", "Next up are 2 tasks with gentle listening tips."),
    playConfirmation: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, { ...buildProdEqMixOptions(ex), bypassed: false });
      }
    }
  },
  scaffold: {
    anchorText: () => tr("Schalte kurz auf „Neutral hören“ um – was verschwindet oder kommt zurück?", "Switch briefly to “Hear Neutral” — what disappears or comes back?"),
    tipText: (ex) => {
      const hz = Number(ex?.freqHz) || 1000;
      const region = hz <= 250
        ? tr("im Tiefen-/Wärmebereich (125–250 Hz)", "in the low/warmth range (125–250 Hz)")
        : (hz <= 2000
          ? tr("in den Mitten (500 Hz–2 kHz)", "in the midrange (500 Hz–2 kHz)")
          : tr("in den Höhen (4–8 kHz)", "in the highs (4–8 kHz)"));
      const dirHint = ex?.direction === "cut"
        ? tr("abgesenkt (− Cut)", "cut (− Cut)")
        : tr("angehoben (+ Boost)", "boosted (+ Boost)");
      return tf("Tipp: Der EQ wirkt {region} und ist {dir}.", "Tip: The EQ acts {region} and is {dir}.", { region, dir: dirHint });
    },
    ahaText: () => tr("Genau! Mit dem Neutral-Vergleich nach der Lösung prägt sich jedes Band schnell ein.", "Spot on! Comparing with Neutral after solving locks each band into memory.")
  }
};

/* =====================================================
   MODUS-REGISTRIERUNG
   ===================================================== */

function renderProdEqMixStage(ex, phase = null) {
  if (!ex || ex.type !== "prod-eq-mix") return;
  const resolvedPhase = phase || (ex.solved ? "solved" : "idle");
  updateProdEqMixStageHeader(ex, resolvedPhase);
  renderProdEqMixVisual(ex);
  syncProdEqMixRefBtn(ex);
}

registerExerciseMode("prod-eq-mix", {
  generate: () => generateProdEqMixExercise(),
  play: ({ ex, currentId, listenOnlyCycleToken }) => playProdEqMixExercise(ex, currentId, listenOnlyCycleToken),
  syncHeader: syncStudioBandExerciseHeader,
  render: ({ ex, phase }) => renderProdEqMixStage(ex, phase),
  renderAnswer: ({ ex }) => renderProdEqMixAnswerUI(ex),
  playReference: ({ ex }) => toggleProdEqMixNeutral(ex),
  referenceButtonLabel: (ex) => getProdEqMixRefButtonLabel(ex),
  levelLabel: (lvl) => getProdEqMixLevelLabel(lvl),
  streakScope: (_mode, s) => `prod-eq-mix:${s.prodEqMixDifficulty || 1}`,
  tutorialGroup: "studio-eq",
  tutorialRecipe: STUDIO_EQ_TUTORIAL_RECIPE,
  refreshLabels(ex) {
    ex.levelLabel = getProdEqMixLevelLabel(ex.level);
    ex.keyName = getSoundstageStyleLabel(ex.styleId);
    const def = getLocalizedProdFreq(ex.bandKey);
    if (ex.targetItem && def) {
      const dbStr = formatStudioDb(ex.gainDb);
      ex.targetItem.short = def.short;
      ex.targetItem.symbol = `${def.symbol} ${dbStr}`;
      ex.targetItem.displayMain = `${def.symbol} · ${dbStr}`;
      ex.targetItem.label = ex.targetInstrumentId
        ? `${getSoundstageInstrumentLabel(ex.targetInstrumentId)}: ${def.symbol} (${dbStr})`
        : `${def.symbol} (${dbStr})`;
      ex.targetItem.desc = `${def.label} • ${getStudioEqDirectionLabel(ex.direction)}`;
    }
    if (ex.bars?.[0]) {
      ex.bars[0].symbol = ex.targetInstrumentId ? getSoundstageInstrumentLabel(ex.targetInstrumentId) : tr("Band-Mix", "Band Mix");
    }
  }
});
