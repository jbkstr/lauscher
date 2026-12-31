"use strict";
/**
 * Lauscher • Kompression & Dynamik (prod-comp)
 * 4 Stufen auf den 2-Takt-Band-Loops aus js/soundstage.js (mit dynamicAccent & Auto-Makeup):
 * Stufe 1: A oder B – Welcher Mix ist komprimiert? (direkter A/B-Umschalter)
 * Stufe 2: Kompressions-Stärke (Aus · Deutlich · Stark) im Live-A/B gegen Neutral
 * Stufe 3: Attack-Zeit (Aus · Schnell 1 ms / weich · Langsam 75 ms / punchy)
 * Stufe 4: Dynamik-Charakter (Punchy · Weich/Gezähmt · Pumpend/Atmend)
 */

// nominalGrDb: im Mittel gemessene Pegelminderung an den vier Band-Loops
const STUDIO_COMP_PRESETS = Object.freeze({
  off: Object.freeze({
    key: "off",
    active: false,
    threshold: 0,
    knee: 0,
    ratio: 1,
    attack: 0.01,
    release: 0.12,
    makeupGain: 1.0,
    nominalGrDb: 0
  }),
  ab_comp: Object.freeze({
    key: "ab_comp",
    active: true,
    threshold: -30,
    knee: 3,
    ratio: 12,
    attack: 0.003,
    release: 0.08,
    makeupGain: 0.79,
    nominalGrDb: -16
  }),
  medium: Object.freeze({
    key: "medium",
    active: true,
    threshold: -23,
    knee: 8,
    ratio: 4.5,
    attack: 0.014,
    release: 0.14,
    makeupGain: 0.62,
    nominalGrDb: -6
  }),
  heavy: Object.freeze({
    key: "heavy",
    active: true,
    threshold: -38,
    knee: 1,
    ratio: 18,
    attack: 0.001,
    release: 0.06,
    makeupGain: 1.11,
    nominalGrDb: -25
  }),
  fast: Object.freeze({
    key: "fast",
    active: true,
    threshold: -32,
    knee: 2,
    ratio: 14,
    attack: 0.001,
    release: 0.15,
    makeupGain: 0.97,
    nominalGrDb: -19
  }),
  slow: Object.freeze({
    key: "slow",
    active: true,
    threshold: -30,
    knee: 2,
    ratio: 12,
    attack: 0.055,
    release: 0.09,
    makeupGain: 0.59,
    nominalGrDb: -12
  }),
  punchy: Object.freeze({
    key: "punchy",
    active: true,
    threshold: -29,
    knee: 3,
    ratio: 10,
    attack: 0.050,
    release: 0.085,
    makeupGain: 0.58,
    nominalGrDb: -11
  }),
  smooth: Object.freeze({
    key: "smooth",
    active: true,
    threshold: -31,
    knee: 12,
    ratio: 8,
    attack: 0.002,
    release: 0.48,
    makeupGain: 0.88,
    nominalGrDb: -14
  }),
  pumping: Object.freeze({
    key: "pumping",
    active: true,
    threshold: -38,
    knee: 1,
    ratio: 20,
    attack: 0.002,
    release: 0.038,
    makeupGain: 1.00,
    nominalGrDb: -24
  })
});

const STUDIO_COMP_LEVEL_CHOICES = Object.freeze({
  1: Object.freeze(["A", "B"]),
  2: Object.freeze(["off", "medium", "heavy"]),
  3: Object.freeze(["off", "fast", "slow"]),
  4: Object.freeze(["punchy", "smooth", "pumping"])
});

/** Vollausschlag der Pegelminderungs-Anzeige */
const STUDIO_COMP_GR_SCALE_DB = 30;

let _studioCompGrRafId = 0;

function stopStudioCompGrMeterLoop() {
  if (_studioCompGrRafId && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(_studioCompGrRafId);
  }
  _studioCompGrRafId = 0;
}

function getProdCompLevelLabel(level) {
  switch (Number(level)) {
    case 1: return tr("A oder B komprimiert?", "A or B Compressed?");
    case 2: return tr("Stärke (Aus · Deutlich · Stark)", "Amount (Off · Clear · Heavy)");
    case 3: return tr("Attack-Zeit (Schnell vs. Langsam)", "Attack Time (Fast vs. Slow)");
    case 4: return tr("Charakter (Punchy · Weich · Pumpend)", "Character (Punchy · Smooth · Pumping)");
    default: return tr("A oder B komprimiert?", "A or B Compressed?");
  }
}

function getProdCompChoiceShort(key, level = 2) {
  if (Number(level) === 1) {
    return key === "A" ? tr("Mix A", "Mix A") : tr("Mix B", "Mix B");
  }
  switch (key) {
    case "off":     return tr("Aus", "Off");
    case "medium":  return tr("Deutlich", "Clear");
    case "heavy":   return tr("Stark", "Heavy");
    case "fast":    return tr("Schnell", "Fast");
    case "slow":    return tr("Langsam", "Slow");
    case "punchy":  return tr("Punchy", "Punchy");
    case "smooth":  return tr("Weich", "Smooth");
    case "pumping": return tr("Pumpend", "Pumping");
    default:        return String(key || "");
  }
}

function getProdCompChoiceSub(key, level = 2) {
  if (Number(level) === 1) {
    return key === "A" ? tr("A ist komprimiert", "A is compressed") : tr("B ist komprimiert", "B is compressed");
  }
  switch (key) {
    case "off":     return tr("0\u00A0dB · offen", "0\u00A0dB · open");
    case "medium":  return tr("~6\u00A0dB · dicht", "~6\u00A0dB · glued");
    case "heavy":   return tr("~25\u00A0dB · platt", "~25\u00A0dB · squashed");
    case "fast":    return tr("1\u00A0ms · weich", "1\u00A0ms · soft");
    case "slow":    return tr("55\u00A0ms · knackig", "55\u00A0ms · snappy");
    case "punchy":  return tr("Attack\u00A050\u00A0ms", "Attack\u00A050\u00A0ms");
    case "smooth":  return tr("Attack\u00A02\u00A0ms", "Attack\u00A02\u00A0ms");
    case "pumping": return tr("Release\u00A038\u00A0ms", "Release\u00A038\u00A0ms");
    default:        return "";
  }
}

function getProdCompPresetForChoice(choiceKey, level = 2) {
  if (Number(level) === 1) return STUDIO_COMP_PRESETS.ab_comp;
  return STUDIO_COMP_PRESETS[choiceKey] || STUDIO_COMP_PRESETS.off;
}

/* =====================================================
   GENERATOR (STUFEN 1–4)
   ===================================================== */

function generateProdCompExercise() {
  const lvl = Math.max(1, Math.min(4, parseInt(state.settings.prodCompDifficulty, 10) || 1));
  const prevEx = state.currentExercise?.type === "prod-comp" ? state.currentExercise : null;

  const allowedStyles = lvl === 3 ? STUDIO_COMP_TRANSIENT_STYLES : SOUNDSTAGE_STYLES;
  const { styleId, arrangement } = createStudioBandArrangement({
    allowedStyles,
    prevStyleId: prevEx?.styleId || null,
    dynamicAccent: true,
    prefetch: true
  });

  // Schlagzeug/Percussion sanft betonen, damit Attack-Transienten & Pumpen auch mobil sofort greifen
  arrangement.tracks.forEach(t => {
    if (t.id === "drums") t.gain = Math.round((Number(t.gain) || 0.7) * 1.18 * 100) / 100;
  });

  const choices = [...(STUDIO_COMP_LEVEL_CHOICES[lvl] || STUDIO_COMP_LEVEL_CHOICES[1])];
  const scope = `prod-comp:${lvl}`;
  const chosenKey = typeof pickTargetKeyWithSessionReview === "function"
    ? pickTargetKeyWithSessionReview(scope, choices, prevEx?.reviewKey || null)
    : choices[Math.floor(Math.random() * choices.length)];

  const preset = getProdCompPresetForChoice(chosenKey, lvl);
  const short = getProdCompChoiceShort(chosenKey, lvl);
  const sub = getProdCompChoiceSub(chosenKey, lvl);

  // In Stufe 1 startet Hörer auf Mix A: ist B komprimiert, startet A neutral (bypassed = true)
  const initialAbSlot = "A";
  const initialBypassed = lvl === 1 ? (chosenKey !== initialAbSlot) : false;

  state.currentExercise = {
    type: "prod-comp",
    level: lvl,
    levelLabel: getProdCompLevelLabel(lvl),
    styleId,
    keyName: getSoundstageStyleLabel(styleId),
    arrangement,
    presetKey: preset.key,
    compPreset: preset,
    abListeningSlot: initialAbSlot,
    targetIndex: 0,
    targetItem: {
      key: chosenKey,
      symbol: short,
      short,
      label: sub ? `${short} (${sub})` : short,
      displayMain: lvl === 1
        ? tf("{slot} war komprimiert", "{slot} was compressed", { slot: short })
        : `${short} · ${sub}`,
      desc: sub ? `${short} • ${sub}` : short
    },
    bars: [{ symbol: tr("Band-Mix", "Band Mix") }],
    choices,
    wrongKeys: [],
    studioBypassed: initialBypassed,
    studioCompareMode: "mix",
    reviewScope: scope,
    reviewKey: chosenKey
  };
}

/* =====================================================
   AUDIO-OPTIONEN & WIEDERGABE
   ===================================================== */

function buildProdCompMixOptions(ex, overridePreset = null) {
  const preset = overridePreset || ex.compPreset || STUDIO_COMP_PRESETS.off;
  const stylePre = STUDIO_STYLE_PRECOMP_GAIN[ex.styleId] || 1.05;
  const preGain = Math.round(stylePre * 1.58 * 100) / 100;

  if (!preset || !preset.active) {
    return {
      headroomDb: -5.5,
      masterComp: null
    };
  }

  return {
    headroomDb: -5.5,
    masterComp: {
      preGain,
      threshold: preset.threshold,
      knee: preset.knee,
      ratio: preset.ratio,
      attack: preset.attack,
      release: preset.release,
      makeupGain: preset.makeupGain
    }
  };
}

function startStudioCompGrMeterLoop(ex) {
  stopStudioCompGrMeterLoop();
  if (!ex || ex.type !== "prod-comp" || !ex.solved) return;
  if (typeof prefersReducedMotion === "function" && prefersReducedMotion()) return;
  if (typeof requestAnimationFrame !== "function") return;

  const tick = () => {
    if (!state.isPlaying || state.currentExercise !== ex || !ex.solved) {
      stopStudioCompGrMeterLoop();
      return;
    }
    const barEl = document.getElementById("studioCompGrBar");
    const txtEl = document.getElementById("studioCompGrVal");
    if (barEl) {
      const redDb = typeof audioEngine?.getStudioCompressorReductionDb === "function"
        ? Math.min(0, audioEngine.getStudioCompressorReductionDb())
        : 0;
      const frac = Math.max(0, Math.min(1, Math.abs(redDb) / STUDIO_COMP_GR_SCALE_DB));
      const h = Math.round(frac * 78 * 10) / 10;
      barEl.setAttribute("height", String(h));
      if (txtEl) {
        txtEl.textContent = Math.abs(redDb) < 0.2 ? "0\u00A0dB" : formatStudioDb(Math.round(redDb));
      }
    }
    _studioCompGrRafId = requestAnimationFrame(tick);
  };
  _studioCompGrRafId = requestAnimationFrame(tick);
}

function playProdCompExercise(ex, currentId, listenOnlyCycleToken) {
  if (!ex || ex.type !== "prod-comp" || !ex.arrangement) return;
  playStudioBandExercise(ex, currentId, listenOnlyCycleToken, {
    buildMixOptions: (cur) => buildProdCompMixOptions(cur),
    onCycleStart: (cur) => {
      updateProdCompStageHeader(cur, cur.solved ? "solved" : "playing");
      renderProdCompVisual(cur);
      syncProdCompRefBtn(cur);
      if (cur.solved) startStudioCompGrMeterLoop(cur);
    }
  });
}

function getProdCompRefButtonLabel(ex) {
  if (ex?.level === 1 && !ex.solved) {
    return ex.abListeningSlot === "B" ? tr("Höre: Mix B", "Hearing: Mix B") : tr("Höre: Mix A", "Hearing: Mix A");
  }
  if (ex?.studioBypassed) return tr("Neutral: An", "Neutral: On");
  return tr("Neutral (Aus)", "Neutral (Off)");
}

function syncProdCompRefBtn(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-comp") return;
  if (ex.level === 1 && !ex.solved) {
    syncStudioRefButtonUI(
      ex.abListeningSlot === "B",
      tr("Höre: Mix B", "Hearing: Mix B"),
      tr("Höre: Mix A", "Hearing: Mix A")
    );
    return;
  }
  syncStudioRefButtonUI(
    Boolean(ex.studioBypassed),
    tr("Neutral: An", "Neutral: On"),
    tr("Neutral (Aus)", "Neutral (Off)")
  );
}

function switchProdCompAbSlot(ex, slot) {
  if (!ex || ex.type !== "prod-comp" || ex.level !== 1) return;
  const nextSlot = slot === "B" ? "B" : "A";
  ex.abListeningSlot = nextSlot;
  const shouldBypass = nextSlot !== ex.targetItem.key;
  toggleStudioLiveBypass(ex, shouldBypass, {
    onUiRefresh: (cur) => {
      syncProdCompRefBtn(cur);
      renderProdCompVisual(cur);
      renderProdCompAnswerUI(cur);
    }
  });
}

function toggleProdCompReference(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-comp") return;
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  if (ex.level === 1 && !ex.solved) {
    switchProdCompAbSlot(ex, ex.abListeningSlot === "A" ? "B" : "A");
    return;
  }
  toggleStudioLiveBypass(ex, !ex.studioBypassed, {
    onUiRefresh: (cur) => {
      syncProdCompRefBtn(cur);
      renderProdCompVisual(cur);
      if (cur.solved) renderProdCompAnswerUI(cur);
    }
  });
}

/* =====================================================
   TRANSFERKURVEN- & GR-METER-BÜHNE (SVG, DIR="LTR")
   ===================================================== */

function buildProdCompVisualSVG(ex) {
  if (!ex || ex.type !== "prod-comp") return "";
  const isSolved = Boolean(ex.solved);

  // Links: Input/Output-Kennlinie (−48..0 dB)
  const x0 = 28;
  const x1 = 176;
  const y0 = 98; // -48 dB
  const y1 = 18; // 0 dB
  const mapIn = (db) => Math.round((x0 + ((db + 48) / 48) * (x1 - x0)) * 10) / 10;
  const mapOut = (db) => Math.round((y0 - ((db + 48) / 48) * (y0 - y1)) * 10) / 10;

  // Rechts: Gain-Reduction-Meter (0..-18 dB)
  const gx = 226;
  const gw = 26;
  const gyTop = 20;
  const ghMax = 78;

  let curveSvg = "";
  let grBarH = 0;
  let grLabel = "0\u00A0dB";

  if (isSolved) {
    const preset = ex.compPreset || STUDIO_COMP_PRESETS.off;
    if (!preset.active) {
      curveSvg = `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="st-comp-curve is-off" />`;
    } else {
      const th = Math.max(-44, Math.min(-6, preset.threshold));
      const ratio = Math.max(1, preset.ratio);
      const outAt0 = th + (0 - th) / ratio;
      const xTh = mapIn(th);
      const yTh = mapOut(th);
      const yEnd = mapOut(outAt0);
      curveSvg = `
        <line x1="${xTh}" y1="${y0}" x2="${xTh}" y2="${yTh}" class="st-comp-thresh-line" />
        <polyline points="${x0},${y0} ${xTh},${yTh} ${x1},${yEnd}" class="st-comp-curve is-active" />
        <circle cx="${xTh}" cy="${yTh}" r="4.5" class="st-comp-dot" />
      `;
      const nomGr = Math.abs(Number(preset.nominalGrDb) || 0);
      grBarH = Math.round(Math.min(1, nomGr / STUDIO_COMP_GR_SCALE_DB) * ghMax * 10) / 10;
      grLabel = formatStudioDb(-nomGr);
    }
  } else {
    let badgeText = "";
    let isNeutralState = false;
    if (ex.level === 1) {
      badgeText = ex.abListeningSlot === "B" ? tr("Höre: Mix B", "Hearing: Mix B") : tr("Höre: Mix A", "Hearing: Mix A");
    } else if (ex.studioBypassed) {
      badgeText = tr("Neutral (Aus)", "Neutral (Off)");
      isNeutralState = true;
    } else {
      badgeText = tr("Dynamik · ?", "Dynamics · ?");
    }
    curveSvg = `
      <g class="st-eq-mystery ${isNeutralState ? "is-neutral" : "is-active"}">
        <rect x="44" y="44" width="116" height="28" rx="14" class="st-eq-pill-bg" />
        <text x="102" y="62" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="9.6" font-weight="700" class="st-eq-pill-txt">${escapeHtml(badgeText)}</text>
      </g>
    `;
  }

  return `
    <svg class="ss-stage-svg studio-comp-svg" viewBox="0 0 320 124" fill="none" aria-hidden="true">
      <rect x="${x0}" y="${y1}" width="${x1 - x0}" height="${y0 - y1}" rx="4" class="st-comp-box" />
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="st-comp-unity" />
      ${curveSvg}
      <text x="${(x0 + x1) / 2}" y="113" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.2" font-weight="700" class="ss-axis-label">${escapeHtml(tr("Eingang → Ausgang", "Input → Output"))}</text>

      <rect x="${gx}" y="${gyTop}" width="${gw}" height="${ghMax}" rx="5" class="st-comp-gr-track" />
      <rect id="studioCompGrBar" x="${gx + 2}" y="${gyTop + 2}" width="${gw - 4}" height="${isSolved ? grBarH : 0}" rx="3.5" class="st-comp-gr-fill" />
      <text x="${gx + gw + 8}" y="${gyTop + 8}" text-anchor="start" font-family="'Lauscher Sans', sans-serif" font-size="7.6" font-weight="700" class="ss-axis-label">0</text>
      <text x="${gx + gw + 8}" y="${gyTop + Math.round(ghMax / 2) + 3}" text-anchor="start" font-family="'Lauscher Sans', sans-serif" font-size="7.6" font-weight="700" class="ss-axis-label">−${STUDIO_COMP_GR_SCALE_DB / 2}</text>
      <text x="${gx + gw + 8}" y="${gyTop + ghMax}" text-anchor="start" font-family="'Lauscher Sans', sans-serif" font-size="7.6" font-weight="700" class="ss-axis-label">−${STUDIO_COMP_GR_SCALE_DB}</text>
      <text id="studioCompGrVal" x="${gx + gw / 2}" y="113" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.2" font-weight="700" class="ss-axis-label">${isSolved ? escapeHtml(grLabel) : "GR"}</text>
    </svg>
  `;
}

function renderProdCompVisual(ex = state.currentExercise) {
  const host = document.getElementById("stageSoundstageVisual");
  if (!host) return;
  if (!ex || ex.type !== "prod-comp") {
    host.classList.add("hidden");
    host.innerHTML = "";
    return;
  }

  const castHtml = buildStudioCastRowHtml(ex.arrangement, { includeDrums: true });
  host.innerHTML = `
    <div class="ss-stage-canvas" dir="ltr">${buildProdCompVisualSVG(ex)}</div>
    <div class="ss-cast-row">${castHtml}</div>
  `;
  host.classList.remove("hidden");
}

/* =====================================================
   BÜHNEN-KOPFZEILE
   ===================================================== */

function updateProdCompStageHeader(ex, phase = "idle", detailText = "") {
  if (!ex || ex.type !== "prod-comp") return;
  const subEl = document.getElementById("stageSubtext");
  const mainEl = document.getElementById("stageMainText");
  const descEl = document.getElementById("stageFunctionText");
  const promptTitles = {
    1: tr("Mix A oder Mix B?", "Mix A or Mix B?"),
    2: tr("Kompressions-Stärke", "Compression Amount"),
    3: tr("Attack-Zeit", "Attack Time"),
    4: tr("Dynamik-Charakter", "Dynamics Character")
  };
  const titlePrompt = promptTitles[ex.level] || promptTitles[1];

  if (phase === "solved") {
    if (subEl) subEl.textContent = `${tr("RICHTIG!", "CORRECT!")} • ${getSoundstageStyleLabel(ex.styleId)}`;
    if (mainEl) mainEl.textContent = ex.targetItem.displayMain;
    if (descEl) {
      descEl.textContent = detailText || tr("Schalte unten zwischen „Komprimiert“ und „Neutral“ um und beobachte den GR-Balken.", "Toggle “Compressed” and “Neutral” below and watch the GR meter.");
    }
    return;
  }

  if (phase === "wrong") {
    if (subEl) subEl.textContent = tr("NICHT GANZ", "NOT QUITE");
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      descEl.textContent = detailText || tr("Achte auf Snare-Knack, leise Ausklänge und vergleiche kurz mit „Neutral (Aus)“.", "Listen to snare snap, quiet tails, and compare briefly with “Neutral (Off)”.");
    }
    return;
  }

  if (phase === "awaiting") {
    if (subEl) subEl.textContent = `${getSoundstageStyleLabel(ex.styleId).toUpperCase()} • ${tr("DEIN TIPP", "YOUR PICK")}`;
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      if (ex.level === 1) descEl.textContent = tr("Wechsle zwischen Mix A und Mix B – welcher ist dichter und stärker komprimiert?", "Switch between Mix A and Mix B — which one sounds denser and compressed?");
      else if (ex.level === 2) descEl.textContent = tr("Wie stark drückt der Kompressor den Mix zusammen?", "How heavily is the compressor squeezing the mix?");
      else if (ex.level === 3) descEl.textContent = tr("Lässt der Kompressor den ersten Schlag durch (langsam) oder kappt er ihn sofort (schnell)?", "Does the compressor let the initial hit through (slow) or clamp it immediately (fast)?");
      else descEl.textContent = tr("Welcher Kompressor-Charakter prägt den Band-Mix?", "Which compressor character shapes this band mix?");
    }
    return;
  }

  if (subEl) subEl.textContent = tr("KOMPRESSION & DYNAMIK", "COMPRESSION & DYNAMICS");
  if (mainEl) mainEl.textContent = titlePrompt;
  if (descEl) {
    if (ex.level === 1) {
      descEl.textContent = tr("Hör Mix A und Mix B im Wechsel an und wähle den komprimierten Mix.", "Switch between Mix A and Mix B and pick the compressed one.");
    } else if (phase === "playing") {
      descEl.textContent = tr("Tippe jederzeit auf „Neutral (Aus)“ für den direkten Dynamik-Vergleich.", "Tap “Neutral (Off)” anytime for an instant dynamics comparison.");
    } else {
      descEl.textContent = tr("Drücke auf Abspielen und vergleiche die Dynamik mit „Neutral (Aus)“.", "Press Play and compare the dynamics against “Neutral (Off)”.");
    }
  }
}

/* =====================================================
   ANTWORT-UI & AUSWERTUNG (STUFEN 1–4)
   ===================================================== */

function renderProdCompAnswerUI(ex) {
  const wrap = document.getElementById("soundstageControlWrap");
  if (!wrap) return;
  if (!ex || ex.type !== "prod-comp") {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  const restoreFocus = rememberControlFocus(wrap, { fallback: ["[data-studio-compare]", "[data-comp-ab]", "[data-comp-choice]"] });
  const isSolved = Boolean(ex.solved);
  const lvl = ex.level || 1;

  let topBarHtml = "";
  if (isSolved && !state.exam?.active) {
    const compLabel = ex.compPreset?.active ? tr("Komprimiert", "Compressed") : tr("Mix (Aus)", "Mix (Off)");
    topBarHtml = buildStudioCompareBarHtml([
      { id: "mix", label: compLabel },
      { id: "neutral", label: tr("Neutral (Aus)", "Neutral (Off)") }
    ], ex.studioCompareMode || "mix");
  } else if (lvl === 1 && !isSolved) {
    // Direkter A/B-Hörumschalter in Stufe 1
    topBarHtml = `
      <div class="ss-reveal-compare studio-comp-ab-bar" role="group" aria-label="${escapeHtml(tr("Zwischen Mix A und Mix B umschalten", "Switch between Mix A and Mix B"))}">
        <button type="button" class="btn-tool ss-compare-btn ${ex.abListeningSlot === "A" ? "active" : ""}" aria-pressed="${ex.abListeningSlot === "A"}" data-comp-ab="A">
          ${escapeHtml(tr("Mix A hören", "Hear Mix A"))}
        </button>
        <button type="button" class="btn-tool ss-compare-btn ${ex.abListeningSlot === "B" ? "active" : ""}" aria-pressed="${ex.abListeningSlot === "B"}" data-comp-ab="B">
          ${escapeHtml(tr("Mix B hören", "Hear Mix B"))}
        </button>
      </div>
    `;
  }

  const choices = Array.isArray(ex.choices) ? ex.choices : [];
  const targetKey = ex.targetItem?.key;
  const buttonsHtml = choices.map(cKey => {
    const isCorrect = isSolved && cKey === targetKey;
    const isWrong = (ex.wrongKeys || []).includes(cKey);
    return `
      <button type="button"
        class="degree-btn ss-zone-btn ${isCorrect ? "btn-correct" : ""} ${isWrong ? "btn-wrong" : ""}"
        data-comp-choice="${escapeHtml(cKey)}"
        ${isSolved ? "disabled" : ""}>
        <div class="degree-roman ss-zone-short">${escapeHtml(getProdCompChoiceShort(cKey, lvl))}</div>
        <span class="degree-label ss-zone-sub">${escapeHtml(getProdCompChoiceSub(cKey, lvl))}</span>
      </button>
    `;
  }).join("");

  wrap.innerHTML = `
    ${topBarHtml}
    <div class="ss-zone-strip is-count-${choices.length}">${buttonsHtml}</div>
  `;

  wrap.querySelectorAll("[data-comp-ab]").forEach(btn => {
    btn.addEventListener("click", () => {
      switchProdCompAbSlot(ex, btn.dataset.compAb);
    });
  });

  wrap.querySelectorAll("[data-comp-choice]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      handleProdCompAnswer(btn.dataset.compChoice, btn, e);
    });
  });

  wrap.querySelectorAll("[data-studio-compare]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerStudioComparePlayback(ex, btn.dataset.studioCompare, {
        playFn: playProdCompExercise,
        onUiRefresh: (cur) => {
          syncProdCompRefBtn(cur);
          renderProdCompVisual(cur);
          renderProdCompAnswerUI(cur);
          if (cur.solved) startStudioCompGrMeterLoop(cur);
        }
      });
    });
  });

  restoreFocus();
}

function handleProdCompAnswer(choiceKey, btnEl, inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-comp" || ex.solved || ex.isSolved) return;

  if (state.exam?.active && typeof handleExamChoiceAnswer === "function") {
    handleExamChoiceAnswer(ex, choiceKey, btnEl);
    return;
  }

  const isCorrect = choiceKey === ex.targetItem.key;
  if (isCorrect) {
    btnEl?.classList.add("btn-correct");
    finalizeStudioBandCorrect(ex, {
      btnEl,
      inputEvent,
      srText: tf("Richtig! {summary}", "Correct! {summary}", { summary: ex.targetItem.displayMain }),
      updateHeader: updateProdCompStageHeader,
      renderVisual: renderProdCompVisual,
      renderAnswer: renderProdCompAnswerUI
    });
    return;
  }

  if (!Array.isArray(ex.wrongKeys)) ex.wrongKeys = [];
  if (!ex.wrongKeys.includes(choiceKey)) ex.wrongKeys.push(choiceKey);
  const chosenLbl = getProdCompChoiceShort(choiceKey, ex.level);
  const wrongMsg = ex.level === 1
    ? tf("Nicht ganz ({chosen}) – hör Mix A und Mix B noch einmal im Wechsel!", "Not quite ({chosen}) — switch between Mix A and Mix B once more!", { chosen: chosenLbl })
    : tf("Nicht ganz ({chosen}) – vergleiche kurz mit „Neutral (Aus)“!", "Not quite ({chosen}) — compare briefly with “Neutral (Off)”!", { chosen: chosenLbl });

  handleStudioBandWrong(ex, {
    chosenKey: choiceKey,
    wrongMsg,
    whyPick: { targetKey: ex.targetItem.key, chosenKey: choiceKey },
    updateHeader: updateProdCompStageHeader,
    renderVisual: renderProdCompVisual,
    renderAnswer: renderProdCompAnswerUI
  });
}

/* =====================================================
   TUTORIAL-REZEPT (KOMPRESSION & DYNAMIK)
   ===================================================== */

function buildTutorialStudioCompSvg(activeKind = "overview") {
  const isOpen = activeKind === "open";
  const isComp = activeKind === "comp";
  const anyHi = isOpen || isComp;
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <rect x="34" y="14" width="196" height="84" rx="8" fill="var(--surface-warm)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <g opacity="${anyHi && !isOpen ? 0.25 : 1}">
        <line x1="46" y1="88" x2="218" y2="24" stroke="var(--sage-strong)" stroke-width="${isOpen ? 3.2 : 2.2}" stroke-dasharray="5 3"/>
        <text x="86" y="34" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${escapeHtml(tr("Offen (1:1)", "Open (1:1)"))}</text>
      </g>
      <g opacity="${anyHi && !isComp ? 0.25 : 1}">
        <polyline points="46,88 124,59 218,46" fill="none" stroke="var(--peach-strong)" stroke-width="${isComp ? 3.4 : 2.4}" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="124" cy="59" r="4.5" fill="var(--peach-strong)"/>
        <text x="184" y="64" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${escapeHtml(tr("Komprimiert", "Compressed"))}</text>
      </g>
    </svg>
  `;
}

function playTutorialStudioCompContrast(kind) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  const arr = buildSoundstageArrangement("soul-funk", 0, {}, [], { neutralBalance: true, dynamicAccent: true });
  arr.tracks.forEach(t => { if (t.id === "drums") t.gain *= 1.18; });
  const preset = kind === "comp" ? STUDIO_COMP_PRESETS.heavy : STUDIO_COMP_PRESETS.off;
  if (audioEngine?.isInitialized) {
    audioEngine.playStudioMix(arr, buildProdCompMixOptions({ styleId: "soul-funk", compPreset: preset }));
  }
}

function buildCuratedStudioCompDemoExercise(baseEx) {
  if (baseEx?.type === "prod-comp" && baseEx.arrangement) {
    return { ...baseEx, isTutorialDemo: true, solved: false };
  }
  generateProdCompExercise();
  return { ...state.currentExercise, isTutorialDemo: true, solved: false };
}

const STUDIO_COMP_TUTORIAL_RECIPE = {
  groupId: "studio-comp",
  title: () => tr("Kompression & Dynamik hören", "Hearing Compression & Dynamics"),
  lens: {
    ideaTitle: () => tr("Was macht ein Kompressor?", "What does a compressor do?"),
    ideaText: () => tr(
      "Ein Kompressor bremst laute Spitzen (wie Kick & Snare) und rückt leise Details (wie Shaker & Ausklänge) dichter zusammen – bei gleicher Gesamtlautstärke.",
      "A compressor tames loud peaks (like kick & snare) and brings quiet details (like shakers & tails) closer together — at the same overall loudness."
    ),
    ideaMascotNote: () => tr(
      "Hör nicht auf „lauter oder leiser“, sondern auf die Transienten: Bleibt die Snare spitz und offen, oder wirkt alles dichter und runder?",
      "Don’t listen for louder vs. quieter — listen to the transients: does the snare stay sharp and open, or does everything feel denser and tighter?"
    ),
    ideaSvg: () => buildTutorialStudioCompSvg("overview"),
    contrastTitle: () => tr("Offen vs. Komprimiert vergleichen!", "Compare Open vs. Compressed!"),
    contrastHint: () => tr(
      "Hör dir denselben Soul-Funk-Groove einmal offen und einmal stark verdichtet an.",
      "Hear the same soul-funk groove open first, then heavily compressed."
    ),
    contrastDoneHint: () => tr(
      "Aha! Im komprimierten Mix kommen Shaker und Nachklänge sofort viel dichter nach vorn.",
      "Aha! In the compressed mix, shakers and tails immediately step right up front."
    ),
    contrastSvg: (activeId) => buildTutorialStudioCompSvg(activeId || "overview"),
    contrastOptions: () => [
      { id: "open", tone: "sage", title: tr("Offen (Aus)", "Open (Off)"), sub: tr("volle Dynamikspitzen", "full dynamic peaks"), play: () => playTutorialStudioCompContrast("open") },
      { id: "comp", tone: "peach", title: tr("Stark komprimiert", "Heavily Compressed"), sub: tr("dicht & pumpend", "dense & pumping"), play: () => playTutorialStudioCompContrast("comp") }
    ],
    trickTitle: () => tr("Dein Dynamik-Trick", "Your dynamics trick"),
    tricks: () => [
      tr("Snare-Anschlag beobachten: Schneller Attack macht ihn weich, langsamer Attack lässt ihn knackig durch.", "Watch the snare hit: fast attack softens it, slow attack lets its snap punch through."),
      tr("Zwischen den Schlägen lauschen: Wenn leise Hi-Hats und Raumfahnen plötzlich hochkommen, arbeitet der Kompressor stark.", "Listen between beats: when quiet hi-hats and tails suddenly rise up, the compressor is working hard.")
    ],
    startCta: () => tr("▶\u00A01× gemeinsam heraushören", "▶\u00A0Spot 1× together")
  },
  buildCuratedExample: buildCuratedStudioCompDemoExercise,
  guided: {
    mode: "studio-control",
    playPrompt: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, { ...buildProdCompMixOptions(ex), bypassed: false });
      }
    },
    extraListenAction: {
      label: () => tr("Neutral (Aus)", "Neutral (Off)"),
      onClick: (ex) => {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playStudioMix(ex.arrangement, { ...buildProdCompMixOptions(ex), bypassed: true });
        }
      }
    },
    prepareGuidedTarget: (ex, wrap) => wrap?.querySelector(`[data-comp-choice="${ex.targetItem?.key}"]`) || null,
    listenTitle: () => tr("Erst den Band-Mix hören", "Listen to the band mix first"),
    listenText: () => tr("Achte auf Kick, Snare und die leisen Shaker – vergleiche gern mit „Neutral (Aus)“.", "Listen to kick, snare, and quiet shakers — compare with “Neutral (Off)”."),
    actTitle: () => tr("Jetzt du – bestätige den Dynamik-Eindruck!", "Your turn — confirm what you heard!"),
    actText: (lbl) => tf("Hier passt {lbl} – tippe unten auf die markierte Kachel!", "Here {lbl} fits — tap the highlighted tile below!", { lbl }),
    doneTitle: () => tr("Sauber erkannt ✓", "Spotted cleanly ✓"),
    doneText: () => tr("Gleich starten 2 Aufgaben mit kleinen Hörhilfen.", "Next up are 2 tasks with gentle listening tips."),
    playConfirmation: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, { ...buildProdCompMixOptions(ex), bypassed: false });
      }
    }
  },
  scaffold: {
    anchorText: () => tr("Vergleiche den ersten Anschlag der Snare und die leisen Stellen zwischen den Schlägen.", "Compare the initial snap of the snare and the quiet spaces between hits."),
    tipText: (ex) => {
      const k = ex?.targetItem?.key;
      if (k === "off") return tr("Tipp: Hier ist der Kompressor aus – Neutral und Mix klingen identisch.", "Tip: The compressor is off here — Neutral and Mix sound identical.");
      if (k === "slow" || k === "punchy") return tr("Tipp: Der erste Schlag knallt spitz durch, bevor der Kompressor zupackt.", "Tip: The first hit punches sharply through before the compressor clamps down.");
      if (k === "pumping" || k === "heavy") return tr("Tipp: Der Mix wirkt sehr dicht und leise Stellen atmen zwischen den Schlägen hoch.", "Tip: The mix feels very dense and quiet parts breathe up between beats.");
      return tr("Tipp: Schalte kurz auf „Neutral (Aus)“ und achte auf Dichte und Anschlag.", "Tip: Switch briefly to “Neutral (Off)” and listen for density and attack.");
    },
    ahaText: () => tr("Genau! Wer Kompression ohne Lautheits-Trick hört, mischt sofort ruhiger und sicherer.", "Spot on! Hearing compression without loudness tricks makes every mix cleaner.")
  }
};

/* =====================================================
   MODUS-REGISTRIERUNG
   ===================================================== */

function renderProdCompStage(ex, phase = null) {
  if (!ex || ex.type !== "prod-comp") return;
  const resolvedPhase = phase || (ex.solved ? "solved" : "idle");
  updateProdCompStageHeader(ex, resolvedPhase);
  renderProdCompVisual(ex);
  syncProdCompRefBtn(ex);
}

registerExerciseMode("prod-comp", {
  generate: () => generateProdCompExercise(),
  play: ({ ex, currentId, listenOnlyCycleToken }) => playProdCompExercise(ex, currentId, listenOnlyCycleToken),
  syncHeader: syncStudioBandExerciseHeader,
  render: ({ ex, phase }) => renderProdCompStage(ex, phase),
  renderAnswer: ({ ex }) => renderProdCompAnswerUI(ex),
  playReference: ({ ex }) => toggleProdCompReference(ex),
  referenceButtonLabel: (ex) => getProdCompRefButtonLabel(ex),
  levelLabel: (lvl) => getProdCompLevelLabel(lvl),
  streakScope: (_mode, s) => `prod-comp:${s.prodCompDifficulty || 1}`,
  tutorialGroup: "studio-comp",
  tutorialRecipe: STUDIO_COMP_TUTORIAL_RECIPE,
  refreshLabels(ex) {
    ex.levelLabel = getProdCompLevelLabel(ex.level);
    ex.keyName = getSoundstageStyleLabel(ex.styleId);
    if (ex.targetItem) {
      const short = getProdCompChoiceShort(ex.targetItem.key, ex.level);
      const sub = getProdCompChoiceSub(ex.targetItem.key, ex.level);
      ex.targetItem.symbol = short;
      ex.targetItem.short = short;
      ex.targetItem.label = sub ? `${short} (${sub})` : short;
      ex.targetItem.displayMain = ex.level === 1
        ? tf("{slot} war komprimiert", "{slot} was compressed", { slot: short })
        : `${short} · ${sub}`;
      ex.targetItem.desc = sub ? `${short} • ${sub}` : short;
    }
    if (ex.bars?.[0]) ex.bars[0].symbol = tr("Band-Mix", "Band Mix");
  }
});

if (typeof registerAudioSession === "function") {
  registerAudioSession("studio-comp-meter", {
    order: 60,
    stop: () => stopStudioCompGrMeterLoop(),
    blocksPwaUpdate: false
  });
}
