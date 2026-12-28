"use strict";
/**
 * Lauscher • Halltiefe & Raum (prod-reverb)
 * 4 Stufen auf den 2-Takt-Band-Loops aus js/soundstage.js:
 * Stufe 1: 3 Tiefen-Ebenen (Nah/Trocken · Mitte · Fern) im Live-A/B gegen „Trocken hören“
 * Stufe 2: 5 feine Tiefen-Stufen (Trocken · Nah · Mitte · Tief · Weit hinten)
 * Stufe 3: Raumgröße & Hallfahne (Trocken · Kleiner Raum · Studio-Platte · Großer Saal)
 * Stufe 4: Tiefen-Bühne – 3 Instrumente gleichzeitig staffeln (Vorn · Mitte · Hinten)
 */

const STUDIO_REVERB_DEPTH_3 = Object.freeze([
  Object.freeze({ key: "close", depth: 0.08, space: "plate", wet: 0.00, dry: 1.04, preDelaySec: 0.000, airShelfDb: 0.0 }),
  Object.freeze({ key: "mid",   depth: 0.50, space: "plate", wet: 0.65, dry: 0.84, preDelaySec: 0.020, airShelfDb: -1.0 }),
  Object.freeze({ key: "far",   depth: 0.92, space: "hall",  wet: 1.18, dry: 0.48, preDelaySec: 0.006, airShelfDb: -3.2 })
]);

const STUDIO_REVERB_DEPTH_4 = Object.freeze([
  Object.freeze({ key: "dry",  depth: 0.06, space: "room",  wet: 0.00, dry: 1.04, preDelaySec: 0.000, airShelfDb: 0.0 }),
  Object.freeze({ key: "near", depth: 0.34, space: "room",  wet: 0.45, dry: 0.94, preDelaySec: 0.014, airShelfDb: 0.0 }),
  Object.freeze({ key: "deep", depth: 0.66, space: "plate", wet: 0.92, dry: 0.68, preDelaySec: 0.012, airShelfDb: -2.0 }),
  Object.freeze({ key: "far",  depth: 0.94, space: "hall",  wet: 1.28, dry: 0.44, preDelaySec: 0.005, airShelfDb: -3.5 })
]);

const STUDIO_REVERB_SPACES_4 = Object.freeze([
  Object.freeze({ key: "dry",   decaySec: 0.00, space: "room",  wet: 0.00, dry: 1.04, preDelaySec: 0.000, airShelfDb: 0.0 }),
  Object.freeze({ key: "room",  decaySec: 0.32, space: "room",  wet: 0.72, dry: 0.94, preDelaySec: 0.008, airShelfDb: 0.0 }),
  Object.freeze({ key: "plate", decaySec: 1.20, space: "plate", wet: 0.95, dry: 0.80, preDelaySec: 0.022, airShelfDb: 0.0 }),
  Object.freeze({ key: "hall",  decaySec: 2.85, space: "hall",  wet: 1.20, dry: 0.66, preDelaySec: 0.026, airShelfDb: -1.5 })
]);

function getProdReverbLevelLabel(level) {
  switch (Number(level)) {
    case 1: return tr("3 Tiefen-Ebenen", "3 Depth Layers");
    case 2: return tr("4 Tiefen-Stufen", "4 Depth Steps");
    case 3: return tr("Raumgröße (Hallfahne)", "Room Size (Decay)");
    case 4: return tr("Tiefen-Bühne (3 Spuren)", "Depth Stage (3 Tracks)");
    default: return tr("3 Tiefen-Ebenen", "3 Depth Layers");
  }
}

function getProdReverbOptionsForLevel(level) {
  const n = Number(level) || 1;
  if (n === 2) return STUDIO_REVERB_DEPTH_4;
  if (n === 3) return STUDIO_REVERB_SPACES_4;
  return STUDIO_REVERB_DEPTH_3;
}

function getProdReverbOptionDef(key, level = 1) {
  const k = String(key || "");
  const list = getProdReverbOptionsForLevel(level);
  return list.find(o => o.key === k)
    || STUDIO_REVERB_DEPTH_4.find(o => o.key === k)
    || STUDIO_REVERB_SPACES_4.find(o => o.key === k)
    || STUDIO_REVERB_DEPTH_3[0];
}

function getProdReverbOptionShort(key, level = 1) {
  if (Number(level) === 3) {
    switch (key) {
      case "dry":   return tr("Trocken", "Dry");
      case "room":  return tr("Raum", "Room");
      case "plate": return tr("Platte", "Plate");
      case "hall":  return tr("Saal", "Hall");
      default:      return String(key || "");
    }
  }
  switch (key) {
    case "close": return tr("Vorn", "Close");
    case "dry":   return tr("Trocken", "Dry");
    case "near":  return tr("Nah", "Near");
    case "mid":   return tr("Mitte", "Mid");
    case "deep":  return tr("Tief", "Deep");
    case "far":   return tr("Hinten", "Far Back");
    default:      return String(key || "");
  }
}

function getProdReverbOptionSub(key, level = 1) {
  if (Number(level) === 3) {
    switch (key) {
      case "dry":   return tr("ohne Hall", "no reverb");
      case "room":  return tr("kurz ~0,3\u00A0s", "short ~0.3\u00A0s");
      case "plate": return tr("mittel ~1,2\u00A0s", "medium ~1.2\u00A0s");
      case "hall":  return tr("riesig ~2,8\u00A0s", "huge ~2.8\u00A0s");
      default:      return "";
    }
  }
  switch (key) {
    case "close": return tr("Trocken", "Dry");
    case "dry":   return "0\u00A0%";
    case "near":  return tr("leichter Raum", "light room");
    case "mid":   return tr("im Raum", "in room");
    case "deep":  return tr("viel Hall", "lush hall");
    case "far":   return tr("weit weg", "far away");
    default:      return "";
  }
}

function formatProdReverbLabel(key, level = 1) {
  const short = getProdReverbOptionShort(key, level);
  const sub = getProdReverbOptionSub(key, level);
  return sub && sub !== short ? `${short} (${sub})` : short;
}

/* =====================================================
   GENERATOR (STUFEN 1–4)
   ===================================================== */

function generateProdReverbExercise() {
  const lvl = Math.max(1, Math.min(4, parseInt(state.settings.prodReverbDifficulty, 10) || 1));
  const prevEx = state.currentExercise?.type === "prod-reverb" ? state.currentExercise : null;

  const { styleId, arrangement } = createStudioBandArrangement({
    prevStyleId: prevEx?.styleId || null,
    prefetch: true
  });

  // Begleitband bleibt komplett trocken und leicht zurückgenommen, damit Halltiefe & Fahne auch mobil klar heraustreten
  arrangement.tracks.forEach(t => { t.reverbSend = 0; });

  // Bass im Hall ist schwer ortbar → bevorzugt impulshafte Mittel-/Hochton-Instrumente als Ziel
  const impulsiveIds = new Set(["guitar", "piano", "brass", "perc"]);
  const preferredTargets = lvl === 3
    ? arrangement.tracks.filter(t => t.queryable && impulsiveIds.has(t.id))
    : arrangement.tracks.filter(t => t.queryable && t.id !== "bass");
  const targetPool = preferredTargets.length >= (lvl === 4 ? 3 : 1)
    ? preferredTargets
    : arrangement.tracks.filter(t => t.queryable && t.id !== "bass");

  if (lvl === 3) {
    // Zusätzliche Ausklang-Luft am Ende des Loops, damit lange Saal-Fahnen klar in die Stille nachklingen
    arrangement.durationSec = (Number(arrangement.durationSec) || 4.8) + 0.75;
  }

  let targetTracks = [];
  let choices = [];
  let reviewScope = null;
  let reviewKey = null;

  if (lvl <= 3) {
    const opts = getProdReverbOptionsForLevel(lvl);
    const optKeys = opts.map(o => o.key);
    const scope = `prod-reverb:${lvl}`;
    const chosenKey = typeof pickTargetKeyWithSessionReview === "function"
      ? pickTargetKeyWithSessionReview(scope, optKeys, prevEx?.reviewKey || null)
      : optKeys[Math.floor(Math.random() * optKeys.length)];

    const instCandidates = targetPool.filter(t => t.id !== prevEx?.targetInstrumentId);
    const chosenTrack = (instCandidates.length ? instCandidates : targetPool)[
      Math.floor(Math.random() * (instCandidates.length || targetPool.length))
    ] || targetPool[0];

    targetTracks = [{
      id: chosenTrack.id,
      reverbKey: chosenKey
    }];
    choices = optKeys;
    reviewScope = scope;
    reviewKey = chosenKey;
  } else {
    // Stufe 4: 3 Instrumente auf die 3 Tiefen-Ebenen (Vorn / Mitte / Hinten) verteilen
    const picked = shuffleSoundstageList(targetPool).slice(0, 3);
    const depthOrder = shuffleSoundstageList(["close", "mid", "far"]);
    targetTracks = picked.map((t, idx) => ({
      id: t.id,
      reverbKey: depthOrder[idx]
    }));
    choices = ["close", "mid", "far"];
  }

  const primary = targetTracks[0];
  // Zielspur(en) klar aus dem trockenen Band-Fundament herausheben (besonders wichtig auf Handylautsprechern)
  const targetIdSet = new Set(targetTracks.map(t => t.id));
  arrangement.tracks.forEach(t => {
    if (targetIdSet.has(t.id)) {
      t.gain = Math.round((Number(t.gain) || 0.85) * (lvl === 4 ? 1.18 : 1.28) * 100) / 100;
    } else {
      t.gain = Math.round((Number(t.gain) || 0.85) * 0.72 * 100) / 100;
    }
  });
  const instLbl = getSoundstageInstrumentLabel(primary.id);
  const optShort = getProdReverbOptionShort(primary.reverbKey, lvl);
  const displayMain = lvl === 4
    ? targetTracks.map(t => `${getSoundstageInstrumentLabel(t.id)}: ${getProdReverbOptionShort(t.reverbKey, 4)}`).join(" · ")
    : `${instLbl} · ${optShort}`;

  state.currentExercise = {
    type: "prod-reverb",
    level: lvl,
    levelLabel: getProdReverbLevelLabel(lvl),
    styleId,
    keyName: getSoundstageStyleLabel(styleId),
    arrangement,
    targetTracks,
    targetInstrumentId: primary.id,
    targetIndex: 0,
    targetItem: {
      key: primary.reverbKey,
      symbol: optShort,
      short: optShort,
      label: lvl === 4 ? displayMain : `${instLbl}: ${formatProdReverbLabel(primary.reverbKey, lvl)}`,
      displayMain,
      desc: lvl === 4
        ? tr("Alle 3 Instrumente in der Raumtiefe gestaffelt", "All 3 instruments placed along the depth axis")
        : `${instLbl} • ${formatProdReverbLabel(primary.reverbKey, lvl)}`
    },
    bars: [{ symbol: lvl === 4 ? tr("3 Instrumente", "3 Instruments") : instLbl }],
    choices,
    wrongKeys: [],
    multiSelectedInstId: targetTracks[0]?.id || null,
    multiAssignments: {},
    multiEval: {},
    studioBypassed: false,
    studioCompareMode: "mix",
    focusHelpActive: false,
    reviewScope,
    reviewKey
  };
}

/* =====================================================
   AUDIO-OPTIONEN & WIEDERGABE
   ===================================================== */

function buildProdReverbTrackConfig(optDef) {
  return {
    space: optDef.space || "plate",
    wet: optDef.wet,
    dry: optDef.dry,
    preDelaySec: optDef.preDelaySec || 0,
    airShelfDb: optDef.airShelfDb || 0,
    bypassWet: 0,
    bypassDry: 1.0
  };
}

function buildProdReverbMixOptions(ex, overrideMap = null) {
  const trackFx = {};
  if (overrideMap && typeof overrideMap === "object") {
    Object.entries(overrideMap).forEach(([id, revKey]) => {
      const def = getProdReverbOptionDef(revKey, ex.level);
      trackFx[id] = { reverb: buildProdReverbTrackConfig(def) };
    });
  } else {
    (ex.targetTracks || []).forEach(t => {
      const def = getProdReverbOptionDef(t.reverbKey, ex.level);
      trackFx[t.id] = { reverb: buildProdReverbTrackConfig(def) };
    });
  }

  const isSolo = Boolean(ex.solved && ex.studioCompareMode === "solo" && ex.targetInstrumentId);
  const focusId = !ex.solved && ex.focusHelpActive && !state.exam?.active && ex.level <= 3
    ? ex.targetInstrumentId
    : null;

  return {
    soloTrackId: isSolo ? ex.targetInstrumentId : null,
    focusTrackId: focusId,
    headroomDb: -4.5,
    defaultReverbSpace: ex.level === 3 ? "room" : "plate",
    trackFx
  };
}

function playProdReverbExercise(ex, currentId, listenOnlyCycleToken) {
  if (!ex || ex.type !== "prod-reverb" || !ex.arrangement) return;
  playStudioBandExercise(ex, currentId, listenOnlyCycleToken, {
    buildMixOptions: (cur) => buildProdReverbMixOptions(cur),
    onCycleStart: (cur) => {
      updateProdReverbStageHeader(cur, cur.solved ? "solved" : "playing");
      renderProdReverbVisual(cur);
      syncProdReverbRefBtn(cur);
    }
  });
}

function getProdReverbRefButtonLabel(ex) {
  if (ex?.studioBypassed) return tr("Trocken: An", "Dry: On");
  return tr("Trocken hören", "Hear Dry");
}

function syncProdReverbRefBtn(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-reverb") return;
  syncStudioRefButtonUI(
    Boolean(ex.studioBypassed),
    tr("Trocken: An", "Dry: On"),
    tr("Trocken hören", "Hear Dry")
  );
}

function toggleProdReverbDry(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-reverb") return;
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  toggleStudioLiveBypass(ex, !ex.studioBypassed, {
    onUiRefresh: (cur) => {
      syncProdReverbRefBtn(cur);
      renderProdReverbVisual(cur);
      if (cur.solved) renderProdReverbAnswerUI(cur);
    }
  });
}

/* =====================================================
   TIEFEN- & HALLFAHNEN-BÜHNE (SVG, DIR="LTR")
   ===================================================== */

function studioReverbDepthToY(depth01) {
  const d = Math.max(0, Math.min(1, Number(depth01) || 0));
  // 0 = Nah/unten (y = 92), 1 = Fern/oben (y = 24)
  return Math.round((92 - d * 68) * 10) / 10;
}

function buildProdReverbDecaySVG(ex) {
  const isSolved = Boolean(ex.solved);
  const x0 = 36;
  const xEnd = 294;
  const yBase = 98;
  const yTop = 22;

  const ticks = [
    { sec: 0, label: "0\u00A0s" },
    { sec: 0.7, label: "0,7\u00A0s" },
    { sec: 1.4, label: "1,4\u00A0s" },
    { sec: 2.1, label: "2,1\u00A0s" },
    { sec: 2.8, label: "2,8\u00A0s" }
  ].map(tk => {
    const x = Math.round((x0 + (tk.sec / 3.0) * (xEnd - x0)) * 10) / 10;
    return `
      <line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBase}" class="st-eq-grid-v" />
      <text x="${x}" y="113" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.2" font-weight="700" class="ss-axis-label">${tk.label}</text>
    `;
  }).join("");

  let contentSvg = "";
  if (isSolved) {
    const def = getProdReverbOptionDef(ex.targetItem.key, 3);
    const decay = def.decaySec || 0;
    if (decay <= 0.05) {
      contentSvg = `
        <line x1="${x0}" y1="${yBase}" x2="${x0}" y2="${yTop + 4}" class="st-rev-impulse" />
        <circle cx="${x0}" cy="${yTop + 4}" r="4.5" class="st-rev-dot" />
      `;
    } else {
      const pts = [];
      const steps = 36;
      const maxT = Math.min(3.0, decay * 1.04);
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * maxT;
        const env = Math.exp(-3.4 * (t / decay));
        const x = Math.round((x0 + (t / 3.0) * (xEnd - x0)) * 10) / 10;
        const y = Math.round((yBase - env * (yBase - yTop - 6)) * 10) / 10;
        pts.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
      }
      const xLast = Math.round((x0 + (maxT / 3.0) * (xEnd - x0)) * 10) / 10;
      const lineD = pts.join(" ");
      const fillD = `${lineD} L ${xLast} ${yBase} L ${x0} ${yBase} Z`;
      contentSvg = `
        <path d="${fillD}" class="st-rev-decay-fill" />
        <path d="${lineD}" class="st-rev-decay-curve" />
        <line x1="${x0}" y1="${yBase}" x2="${x0}" y2="${yTop + 4}" class="st-rev-impulse" />
      `;
    }
  } else {
    const badgeText = ex.studioBypassed
      ? tr("Trocken (ohne Hall)", "Dry (no reverb)")
      : tr("Hallfahne · Raumgröße ?", "Decay · Room Size?");
    contentSvg = `
      <g class="st-eq-mystery ${ex.studioBypassed ? "is-neutral" : "is-active"}">
        <rect x="86" y="42" width="148" height="30" rx="15" class="st-eq-pill-bg" />
        <text x="160" y="61" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700" class="st-eq-pill-txt">${escapeHtml(badgeText)}</text>
      </g>
    `;
  }

  return `
    <svg class="ss-stage-svg studio-rev-svg" viewBox="0 0 320 124" fill="none" aria-hidden="true">
      ${ticks}
      <line x1="${x0}" y1="${yBase}" x2="${xEnd}" y2="${yBase}" class="st-eq-zero-line" />
      ${contentSvg}
    </svg>
  `;
}

function buildProdReverbVisualSVG(ex) {
  if (!ex || ex.type !== "prod-reverb") return "";
  if (ex.level === 3) return buildProdReverbDecaySVG(ex);

  const isSolved = Boolean(ex.solved);
  const cx = 160;
  const lblNear = escapeHtml(tr("Vorn", "Close"));
  const lblMid = escapeHtml(tr("Mitte", "Mid"));
  const lblFar = escapeHtml(tr("Hinten", "Far"));

  // Perspektivischer Raum-Korridor (oben schmal/tief, unten breit/nah)
  let markersSvg = "";

  const drawInstMarker = (trackId, depth01, xOffset, isLive = false) => {
    const meta = SOUNDSTAGE_INSTRUMENT_META[trackId] || { abbr: "?", colorHex: "#3C8C68", ink: "#FFFFFF" };
    const x = cx + xOffset;
    const y = studioReverbDepthToY(depth01);
    const rings = depth01 >= 0.72 ? [17, 23] : (depth01 >= 0.35 ? [16] : []);
    const ringSvg = rings.map(r => `<circle cx="${x}" cy="${y}" r="${r}" class="st-rev-halo" stroke="${meta.colorHex}" />`).join("");
    return `
      ${ringSvg}
      <g class="ss-marker ${isLive ? "is-live" : "is-target"}">
        <circle cx="${x}" cy="${y}" r="11.5" fill="${meta.colorHex}" />
        <text x="${x}" y="${y + 3.6}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.8" font-weight="700" fill="${meta.ink || "#FFFFFF"}">${escapeHtml(meta.abbr)}</text>
      </g>
    `;
  };

  if (isSolved) {
    const targets = ex.targetTracks || [];
    const xOffsets = targets.length === 3 ? [-52, 0, 52] : [0];
    targets.forEach((t, idx) => {
      const def = getProdReverbOptionDef(t.reverbKey, ex.level);
      markersSvg += drawInstMarker(t.id, def.depth, xOffsets[idx] || 0, false);
    });
  } else if (ex.level === 4) {
    const targets = ex.targetTracks || [];
    const xOffsets = [-52, 0, 52];
    targets.forEach((t, idx) => {
      const assigned = ex.multiAssignments?.[t.id];
      if (!assigned) return;
      const def = getProdReverbOptionDef(assigned, 4);
      markersSvg += drawInstMarker(t.id, def.depth, xOffsets[idx] || 0, true);
    });
  } else {
    const meta = SOUNDSTAGE_INSTRUMENT_META[ex.targetInstrumentId] || { colorHex: "#3C8C68" };
    if (ex.studioBypassed) {
      markersSvg = `
        <g class="st-eq-mystery is-neutral">
          <rect x="94" y="45" width="132" height="28" rx="14" class="st-eq-pill-bg" />
          <text x="160" y="63" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700" class="st-eq-pill-txt">${escapeHtml(tr("Trocken (0 %)", "Dry (0%)"))}</text>
        </g>
      `;
    } else {
      markersSvg = `
        <g class="ss-marker is-mystery">
          <circle cx="${cx}" cy="58" r="13.5" fill="var(--surface-white)" stroke="${meta.colorHex}" stroke-width="2" stroke-dasharray="3 2.5" />
          <text x="${cx}" y="62.2" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700" fill="var(--raccoon-dark)">?</text>
        </g>
      `;
    }
  }

  return `
    <svg class="ss-stage-svg studio-rev-svg" viewBox="0 0 320 124" fill="none" aria-hidden="true">
      <polygon points="88,16 232,16 276,104 44,104" class="st-rev-room-bg" />
      <line x1="88" y1="16" x2="44" y2="104" class="st-rev-wall" />
      <line x1="232" y1="16" x2="276" y2="104" class="st-rev-wall" />
      <line x1="88" y1="16" x2="232" y2="16" class="st-rev-zone-line" />
      <line x1="68" y1="58" x2="252" y2="58" class="st-rev-zone-line" />
      <line x1="44" y1="104" x2="276" y2="104" class="ss-baseline" />
      <text x="294" y="26" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="8.4" font-weight="700" class="ss-axis-label">${lblFar}</text>
      <text x="294" y="61" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="8.4" font-weight="700" class="ss-axis-label">${lblMid}</text>
      <text x="294" y="96" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="8.4" font-weight="700" class="ss-axis-label">${lblNear}</text>
      <circle cx="${cx}" cy="112" r="5" class="ss-listener-dot" />
      ${markersSvg}
    </svg>
  `;
}

function renderProdReverbVisual(ex = state.currentExercise) {
  const host = document.getElementById("stageSoundstageVisual");
  if (!host) return;
  if (!ex || ex.type !== "prod-reverb") {
    host.classList.add("hidden");
    host.innerHTML = "";
    return;
  }

  const targets = ex.targetTracks || [];
  const targetIds = targets.map(t => t.id);
  let badges = null;
  if (ex.solved) {
    badges = {};
    targets.forEach(t => {
      badges[t.id] = getProdReverbOptionShort(t.reverbKey, ex.level);
    });
  }
  const castHtml = buildStudioCastRowHtml(ex.arrangement, { targetIds, badgesByTrackId: badges });

  host.innerHTML = `
    <div class="ss-stage-canvas" dir="ltr">${buildProdReverbVisualSVG(ex)}</div>
    <div class="ss-cast-row">${castHtml}</div>
  `;
  host.classList.remove("hidden");
}

/* =====================================================
   BÜHNEN-KOPFZEILE
   ===================================================== */

function updateProdReverbStageHeader(ex, phase = "idle", detailText = "") {
  if (!ex || ex.type !== "prod-reverb") return;
  const subEl = document.getElementById("stageSubtext");
  const mainEl = document.getElementById("stageMainText");
  const descEl = document.getElementById("stageFunctionText");
  const instName = getSoundstageInstrumentLabel(ex.targetInstrumentId);
  const titlePrompt = ex.level === 4
    ? tr("3 Instrumente staffeln", "Place 3 Instruments in Depth")
    : instName;

  if (phase === "solved") {
    if (subEl) subEl.textContent = `${tr("RICHTIG!", "CORRECT!")} • ${getSoundstageStyleLabel(ex.styleId)}`;
    if (mainEl) {
      mainEl.textContent = ex.level === 4
        ? tr("Tiefen-Bühne komplett!", "Depth Stage Mapped!")
        : `${instName} · ${getProdReverbOptionShort(ex.targetItem.key, ex.level)}`;
    }
    if (descEl) {
      descEl.textContent = detailText || tr("Vergleiche unten „Mit Hall“, „Trocken“ oder „Solo“ zum Nachhören.", "Compare “With Reverb”, “Dry”, or “Solo” below.");
    }
    return;
  }

  if (phase === "wrong") {
    if (subEl) subEl.textContent = tr("NICHT GANZ", "NOT QUITE");
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      descEl.textContent = detailText || tr("Tippe kurz auf „Trocken hören“ und vergleiche den Raum noch einmal.", "Tap “Hear Dry” briefly and compare the space again.");
    }
    return;
  }

  if (phase === "awaiting") {
    if (subEl) {
      subEl.textContent = ex.level === 3
        ? tr("RAUMGRÖSSE • DEIN TIPP", "ROOM SIZE • YOUR PICK")
        : (ex.level === 4 ? tr("3 INSTRUMENTE • TIEFENSTAFFELUNG", "3 INSTRUMENTS • DEPTH STAGING") : tr("HALLTIEFE • DEIN TIPP", "REVERB DEPTH • YOUR PICK"));
    }
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      if (ex.focusHelpActive && ex.level <= 3) {
        descEl.textContent = tf("Fokus-Hilfe aktiv: {inst} steht etwas deutlicher vorn.", "Focus help active: {inst} sits slightly clearer in front.", { inst: instName });
      } else if (ex.level === 3) {
        descEl.textContent = tf("Wie groß klingt der Raum hinter {inst}?", "How large does the space behind {inst} sound?", { inst: instName });
      } else if (ex.level === 4) {
        descEl.textContent = tr("Ordne jedes Instrument seiner Tiefe zu: Vorn, Mitte oder Hinten.", "Assign each instrument to its depth: Close, Mid, or Far Back.");
      } else {
        descEl.textContent = tf("Wie nah oder weit hinten steht {inst} im Raum?", "How close or far back does {inst} sit in the room?", { inst: instName });
      }
    }
    return;
  }

  if (subEl) {
    subEl.textContent = ex.level === 3
      ? tr("RAUMGRÖSSE & HALLFAHNE", "ROOM SIZE & DECAY")
      : (ex.level === 4 ? tr("TIEFEN-BÜHNE (3 INSTRUMENTE)", "DEPTH STAGE (3 INSTRUMENTS)") : tr("HALLTIEFE IM MIX", "REVERB DEPTH IN MIX"));
  }
  if (mainEl) mainEl.textContent = titlePrompt;
  if (descEl) {
    if (ex.level === 4) {
      descEl.textContent = tr("Wähle jedes Instrument und ordne Vorn, Mitte oder Hinten zu.", "Pick each instrument and place it Close, Mid, or Far Back.");
    } else if (phase === "playing") {
      descEl.textContent = tr("Schalte jederzeit auf „Trocken hören“ um für den direkten Raum-Kontrast.", "Toggle “Hear Dry” anytime for an instant room contrast.");
    } else {
      descEl.textContent = tr("Drücke auf Abspielen und achte auf die Raumtiefe des Instruments.", "Press Play and listen to the instrument’s room depth.");
    }
  }
}

/* =====================================================
   ANTWORT-UI & AUSWERTUNG (STUFEN 1–4)
   ===================================================== */

function renderProdReverbAnswerUI(ex) {
  const wrap = document.getElementById("soundstageControlWrap");
  if (!wrap) return;
  if (!ex || ex.type !== "prod-reverb") {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  const restoreFocus = rememberControlFocus(wrap, { fallback: ["[data-studio-compare]", "[data-rev-inst]", "[data-rev-choice]"] });
  const isSolved = Boolean(ex.solved);
  const lvl = ex.level || 1;

  let compareBarHtml = "";
  if (isSolved && !state.exam?.active) {
    const soloInst = getSoundstageInstrumentLabel(ex.targetInstrumentId);
    compareBarHtml = buildStudioCompareBarHtml([
      { id: "mix", label: tr("Mit Hall", "With Reverb") },
      { id: "neutral", label: tr("Trocken", "Dry") },
      { id: "solo", label: tf("Solo: {inst}", "Solo: {inst}", { inst: soloInst }) }
    ], ex.studioCompareMode || "mix");
  }

  if (lvl <= 3) {
    const opts = getProdReverbOptionsForLevel(lvl);
    const targetKey = ex.targetItem?.key;
    const buttonsHtml = opts.map(o => {
      const isCorrect = isSolved && o.key === targetKey;
      const isWrong = (ex.wrongKeys || []).includes(o.key);
      return `
        <button type="button"
          class="degree-btn ss-zone-btn ${isCorrect ? "btn-correct" : ""} ${isWrong ? "btn-wrong" : ""}"
          data-rev-choice="${escapeHtml(o.key)}"
          ${isSolved ? "disabled" : ""}>
          <div class="degree-roman ss-zone-short">${escapeHtml(getProdReverbOptionShort(o.key, lvl))}</div>
          <span class="degree-label ss-zone-sub">${escapeHtml(getProdReverbOptionSub(o.key, lvl))}</span>
        </button>
      `;
    }).join("");

    wrap.innerHTML = `
      ${compareBarHtml}
      <div class="ss-zone-strip is-count-${opts.length}">${buttonsHtml}</div>
    `;

    wrap.querySelectorAll("[data-rev-choice]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        handleProdReverbChoiceAnswer(btn.dataset.revChoice, btn, e);
      });
    });
  } else {
    // Stufe 4: 3 Instrumente auf Vorn / Mitte / Hinten verteilen
    const targets = ex.targetTracks || [];
    const activeId = ex.multiSelectedInstId || targets[0]?.id;
    const assignedMap = ex.multiAssignments || {};
    const allAssigned = targets.length > 0 && targets.every(t => Boolean(assignedMap[t.id]));

    const instTabsHtml = targets.map(t => {
      const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { abbr: "?", colorHex: "#3C8C68" };
      const assignedKey = assignedMap[t.id] || "";
      const isSelected = t.id === activeId;
      const evalState = ex.multiEval?.[t.id] || "";
      const mark = evalState === "ok" ? " ✓" : (evalState === "wrong" ? " ✗" : "");
      return `
        <button type="button"
          class="ss-multi-inst-btn ${isSelected ? "active" : ""} ${assignedKey ? "is-assigned" : ""} ${evalState === "ok" ? "is-ok" : ""} ${evalState === "wrong" ? "is-wrong" : ""}"
          aria-pressed="${isSelected}"
          data-rev-inst="${escapeHtml(t.id)}"
          style="--ss-inst-color:${meta.colorHex}">
          <span class="ss-multi-inst-icon">${buildSoundstageInstrumentIconSVG(t.id)}</span>
          <span class="ss-multi-inst-name">${escapeHtml(getSoundstageInstrumentLabel(t.id))}${mark}</span>
          <span class="ss-multi-inst-pos">${escapeHtml(assignedKey ? getProdReverbOptionShort(assignedKey, 4) : "–")}</span>
        </button>
      `;
    }).join("");

    const depthOpts = STUDIO_REVERB_DEPTH_3;
    const activeAssignedKey = assignedMap[activeId] || "";
    const zonesHtml = depthOpts.map(o => {
      const occupiedBy = targets.filter(t => assignedMap[t.id] === o.key);
      const dotsHtml = occupiedBy.map(t => {
        const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { abbr: "?", colorHex: "#3C8C68" };
        return `<span class="ss-zone-tag" style="background:${meta.colorHex};color:${meta.ink || "#FFFFFF"}">${escapeHtml(meta.abbr)}</span>`;
      }).join("");
      return `
        <button type="button"
          class="degree-btn ss-zone-btn ss-zone-multi ${activeAssignedKey === o.key ? "is-selected" : ""}"
          aria-pressed="${activeAssignedKey === o.key}"
          data-rev-multi-depth="${escapeHtml(o.key)}"
          ${isSolved ? "disabled" : ""}>
          <div class="degree-roman ss-zone-short">${escapeHtml(getProdReverbOptionShort(o.key, 4))}</div>
          <span class="ss-zone-tags">${dotsHtml}</span>
        </button>
      `;
    }).join("");

    wrap.innerHTML = `
      ${compareBarHtml}
      <div class="ss-multi-inst-row">${instTabsHtml}</div>
      <div class="ss-zone-strip is-count-3">${zonesHtml}</div>
      <button id="studioRevMultiSubmitBtn" type="button" class="btn-primary-action ss-submit-btn" ${isSolved || !allAssigned ? "disabled" : ""}>
        ${escapeHtml(tr("Tiefen prüfen", "Check Depth"))}
      </button>
    `;

    wrap.querySelectorAll("[data-rev-inst]").forEach(btn => {
      btn.addEventListener("click", () => {
        ex.multiSelectedInstId = btn.dataset.revInst;
        if (isSolved) ex.targetInstrumentId = ex.multiSelectedInstId;
        renderProdReverbAnswerUI(ex);
      });
    });

    wrap.querySelectorAll("[data-rev-multi-depth]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (isSolved || !activeId) return;
        if (!ex.multiAssignments) ex.multiAssignments = {};
        ex.multiAssignments[activeId] = btn.dataset.revMultiDepth;
        const nextUnset = targets.find(t => !ex.multiAssignments[t.id]);
        if (nextUnset) ex.multiSelectedInstId = nextUnset.id;
        renderProdReverbVisual(ex);
        renderProdReverbAnswerUI(ex);
      });
    });

    document.getElementById("studioRevMultiSubmitBtn")?.addEventListener("click", (e) => {
      handleProdReverbMultiSubmit(e);
    });
  }

  wrap.querySelectorAll("[data-studio-compare]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerStudioComparePlayback(ex, btn.dataset.studioCompare, {
        playFn: playProdReverbExercise,
        onUiRefresh: (cur) => {
          syncProdReverbRefBtn(cur);
          renderProdReverbVisual(cur);
          renderProdReverbAnswerUI(cur);
        }
      });
    });
  });

  restoreFocus();
}

function handleProdReverbChoiceAnswer(choiceKey, btnEl, inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-reverb" || ex.level > 3 || ex.solved || ex.isSolved) return;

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
      srText: tf("Richtig! {inst}: {label}.", "Correct! {inst}: {label}.", {
        inst: getSoundstageInstrumentLabel(ex.targetInstrumentId),
        label: getProdReverbOptionShort(choiceKey, ex.level)
      }),
      updateHeader: updateProdReverbStageHeader,
      renderVisual: renderProdReverbVisual,
      renderAnswer: renderProdReverbAnswerUI
    });
    return;
  }

  if (!Array.isArray(ex.wrongKeys)) ex.wrongKeys = [];
  if (!ex.wrongKeys.includes(choiceKey)) ex.wrongKeys.push(choiceKey);
  const chosenLbl = getProdReverbOptionShort(choiceKey, ex.level);
  let hint = tr("Tippe kurz auf „Trocken hören“ und achte auf die Hallfahne.", "Tap “Hear Dry” briefly and listen for the reverb tail.");
  if (ex.level <= 2) {
    const cDef = getProdReverbOptionDef(choiceKey, ex.level);
    const tDef = getProdReverbOptionDef(ex.targetItem.key, ex.level);
    hint = cDef.depth < tDef.depth
      ? tr("Das Instrument steht noch weiter hinten (mehr Raum).", "The instrument sits further back (more room).")
      : tr("Das Instrument steht weiter vorn (trockener).", "The instrument sits closer up front (drier).");
  }
  const wrongMsg = tf("Nicht ganz ({chosen}) – {hint}", "Not quite ({chosen}) — {hint}", { chosen: chosenLbl, hint });

  handleStudioBandWrong(ex, {
    chosenKey: choiceKey,
    wrongMsg,
    enableFocusHelp: true,
    whyPick: { targetKey: ex.targetItem.key, chosenKey: choiceKey },
    updateHeader: updateProdReverbStageHeader,
    renderVisual: renderProdReverbVisual,
    renderAnswer: renderProdReverbAnswerUI
  });
}

function handleProdReverbMultiSubmit(inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-reverb" || ex.level !== 4 || ex.solved || ex.isSolved) return;

  const targets = ex.targetTracks || [];
  const assigned = ex.multiAssignments || {};
  const evalMap = {};
  let okCount = 0;

  targets.forEach(t => {
    const ok = assigned[t.id] === t.reverbKey;
    evalMap[t.id] = ok ? "ok" : "wrong";
    if (ok) okCount += 1;
  });

  ex.multiEval = evalMap;
  if (okCount === targets.length) {
    finalizeStudioBandCorrect(ex, {
      btnEl: document.getElementById("studioRevMultiSubmitBtn"),
      inputEvent,
      detailText: tr("Alle 3 Instrumente sitzen exakt in ihrer Raumtiefe!", "All 3 instruments placed accurately in depth!"),
      srText: tr("Alle 3 Instrumente richtig in der Raumtiefe zugeordnet!", "All 3 instruments placed accurately in depth!"),
      updateHeader: updateProdReverbStageHeader,
      renderVisual: renderProdReverbVisual,
      renderAnswer: renderProdReverbAnswerUI
    });
    return;
  }

  const firstWrong = targets.find(t => evalMap[t.id] === "wrong");
  if (firstWrong) ex.multiSelectedInstId = firstWrong.id;
  const wrongMsg = tf(
    "{ok} von {total} richtig – korrigiere die markierten Instrumente!",
    "{ok} of {total} right — adjust the highlighted instruments!",
    { ok: okCount, total: targets.length }
  );

  handleStudioBandWrong(ex, {
    wrongMsg,
    whyPick: firstWrong && assigned[firstWrong.id]
      ? { targetKey: firstWrong.reverbKey, chosenKey: assigned[firstWrong.id], trackId: firstWrong.id }
      : null,
    updateHeader: updateProdReverbStageHeader,
    renderVisual: renderProdReverbVisual,
    renderAnswer: renderProdReverbAnswerUI
  });
}

/* =====================================================
   TUTORIAL-REZEPT (HALLTIEFE & RAUM)
   ===================================================== */

function buildTutorialStudioReverbSvg(activeKind = "overview") {
  const isClose = activeKind === "close";
  const isMid = activeKind === "mid";
  const isFar = activeKind === "far";
  const anyHi = isClose || isMid || isFar;
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <polygon points="74,14 190,14 224,96 40,96" fill="var(--surface-warm)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <g opacity="${anyHi && !isFar ? 0.25 : 1}">
        <circle cx="132" cy="28" r="14" fill="none" stroke="var(--lilac-strong)" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle cx="132" cy="28" r="8" fill="var(--lilac-strong)"/>
        <text x="208" y="31" text-anchor="start" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${escapeHtml(tr("Hinten", "Far"))}</text>
      </g>
      <g opacity="${anyHi && !isMid ? 0.25 : 1}">
        <circle cx="132" cy="56" r="12" fill="none" stroke="var(--sage-strong)" stroke-width="1.4" stroke-dasharray="3 2"/>
        <circle cx="132" cy="56" r="8" fill="var(--sage-strong)"/>
        <text x="208" y="59" text-anchor="start" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${escapeHtml(tr("Mitte", "Mid"))}</text>
      </g>
      <g opacity="${anyHi && !isClose ? 0.25 : 1}">
        <circle cx="132" cy="84" r="8.5" fill="var(--peach-strong)"/>
        <text x="208" y="87" text-anchor="start" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${escapeHtml(tr("Vorn", "Close"))}</text>
      </g>
    </svg>
  `;
}

function playTutorialStudioReverbContrast(kind) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  const arr = buildSoundstageArrangement("acoustic-pop", 0, {}, [], { neutralBalance: true });
  const def = getProdReverbOptionDef(kind, 1);
  if (audioEngine?.isInitialized) {
    audioEngine.playStudioMix(arr, {
      headroomDb: -4.5,
      trackFx: { guitar: { reverb: buildProdReverbTrackConfig(def) } }
    });
  }
}

function buildCuratedStudioReverbDemoExercise(baseEx) {
  if (baseEx?.type === "prod-reverb" && baseEx.arrangement) {
    return { ...baseEx, isTutorialDemo: true, solved: false, studioBypassed: false };
  }
  generateProdReverbExercise();
  return { ...state.currentExercise, isTutorialDemo: true, solved: false, studioBypassed: false };
}

const STUDIO_REVERB_TUTORIAL_RECIPE = {
  groupId: "studio-reverb",
  title: () => tr("Halltiefe & Raum hören", "Hearing Reverb Depth & Space"),
  lens: {
    ideaTitle: () => tr("Wie entsteht Tiefe im Mix?", "How does depth happen in a mix?"),
    ideaText: () => tr(
      "Trockene Klänge wirken ganz nah vor dir. Je mehr Hall dazu kommt und je weicher das Direktsignal wird, desto weiter wandert das Instrument in den Raum hinein.",
      "Dry sounds feel right in front of you. The more reverb you add and the softer the direct signal gets, the further back into the room the instrument moves."
    ),
    ideaMascotNote: () => tr(
      "Achte besonders auf die kurzen Lücken zwischen den Noten – dort hörst du die Hallfahne am deutlichsten!",
      "Listen closely to the tiny gaps between notes — that’s where the reverb tail stands out clearest!"
    ),
    ideaSvg: () => buildTutorialStudioReverbSvg("overview"),
    contrastTitle: () => tr("Vorn · Mitte · Hinten spüren!", "Feel Close · Mid · Far!"),
    contrastHint: () => tr(
      "Hör dir dieselbe Akustik-Gitarre erst ganz trocken, dann im Raum und dann tief hinten an.",
      "Hear the same acoustic guitar completely dry, then in the room, then far back."
    ),
    contrastDoneHint: () => tr(
      "Klasse! Genau diese dritte Dimension – die Tiefenstaffelung – trainierst du hier.",
      "Awesome! That third dimension — depth staging — is exactly what you train here."
    ),
    contrastSvg: (activeId) => buildTutorialStudioReverbSvg(activeId || "overview"),
    contrastOptions: () => [
      { id: "close", tone: "peach", title: tr("Vorn (Trocken)", "Close (Dry)"), sub: tr("direkt & intim", "direct & intimate"), play: () => playTutorialStudioReverbContrast("close") },
      { id: "mid", tone: "sage", title: tr("Mitte (Raum)", "Mid (Room)"), sub: tr("natürlich eingebettet", "naturally seated"), play: () => playTutorialStudioReverbContrast("mid") },
      { id: "far", tone: "lilac", title: tr("Hinten (Tief)", "Far (Deep)"), sub: tr("viel Hallfahne", "lush reverb tail"), play: () => playTutorialStudioReverbContrast("far") }
    ],
    trickTitle: () => tr("Dein Raum-Trick", "Your depth trick"),
    tricks: () => [
      tr("Zwischenräume belauschen: Klingt ein Ton sofort ab oder schwebt eine Fahne hinterher?", "Listen between hits: does a note vanish right away or leave a tail floating behind?"),
      tr("Trocken-Schalter nutzen: Beim Umschalten auf „Trocken hören“ spürst du sofort, wie viel Raum auf der Spur lag.", "Use “Hear Dry”: toggling dry immediately reveals how much room sat on the track.")
    ],
    startCta: () => tr("▶\u00A01× gemeinsam einordnen", "▶\u00A0Place 1× together")
  },
  buildCuratedExample: buildCuratedStudioReverbDemoExercise,
  guided: {
    mode: "studio-control",
    playPrompt: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, { ...buildProdReverbMixOptions(ex), bypassed: false });
      }
    },
    extraListenAction: {
      label: () => tr("Trocken hören", "Hear Dry"),
      onClick: (ex) => {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playStudioMix(ex.arrangement, { ...buildProdReverbMixOptions(ex), bypassed: true });
        }
      }
    },
    prepareGuidedTarget: (ex, wrap) => {
      if ((ex.level || 1) === 4) {
        ex.multiAssignments = {};
        (ex.targetTracks || []).forEach(t => { ex.multiAssignments[t.id] = t.reverbKey; });
        renderProdReverbAnswerUI(ex);
        renderProdReverbVisual(ex);
        return document.getElementById("studioRevMultiSubmitBtn");
      }
      return wrap?.querySelector(`[data-rev-choice="${ex.targetItem?.key}"]`) || null;
    },
    listenTitle: () => tr("Erst den Band-Mix hören", "Listen to the band mix first"),
    listenText: (ex) => {
      const inst = getSoundstageInstrumentLabel(ex?.targetInstrumentId);
      return (ex?.level || 1) === 4
        ? tr("Hör in den Mix hinein und vergleiche die Tiefen der 3 Instrumente.", "Listen into the mix and compare the depth of the 3 instruments.")
        : tf("Achte auf den Raum um „{inst}“ – probier gern auch „Trocken hören“!", "Focus on the space around “{inst}” — try “Hear Dry” too!", { inst });
    },
    actTitle: () => tr("Jetzt du – bestätige die Tiefe!", "Your turn — confirm the depth!"),
    actText: (lbl, ex) => (ex?.level || 1) === 4
      ? tf("Alle 3 Spuren sind gesetzt ({lbl}) – tippe unten auf „Tiefen prüfen“!", "All 3 tracks are set ({lbl}) — tap “Check Depth” below!", { lbl })
      : tf("Hier passt {lbl} – tippe unten auf die markierte Kachel!", "Here {lbl} fits — tap the highlighted tile below!", { lbl }),
    doneTitle: () => tr("Sauber verortet ✓", "Placed cleanly ✓"),
    doneText: () => tr("Gleich starten 2 Aufgaben mit kleinen Hörhilfen.", "Next up are 2 tasks with gentle listening tips."),
    playConfirmation: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, {
          ...buildProdReverbMixOptions(ex),
          soloTrackId: (ex.level || 1) === 4 ? null : ex.targetInstrumentId,
          bypassed: false
        });
      }
    }
  },
  scaffold: {
    anchorText: () => tr("Schalte kurz auf „Trocken hören“ um – verschwindet eine deutliche Hallfahne?", "Toggle “Hear Dry” briefly — does a noticeable reverb tail vanish?"),
    tipText: (ex) => {
      if (ex?.level === 3) {
        const key = ex.targetItem?.key;
        if (key === "dry") return tr("Tipp: Hier liegt gar kein Hall auf der Spur – sie klingt sofort ab.", "Tip: There’s no reverb on this track — notes stop right away.");
        if (key === "hall") return tr("Tipp: Die Hallfahne trägt sehr lang nach (über 2 Sekunden).", "Tip: The reverb tail lingers very long (over 2 seconds).");
        return tr("Tipp: Achte darauf, wie schnell die Fahne nach einem Schlag verklingt.", "Tip: Listen to how quickly the tail decays after each hit.");
      }
      const def = getProdReverbOptionDef(ex?.targetItem?.key, ex?.level || 1);
      if (def.depth <= 0.15) return tr("Tipp: Das Instrument steht ganz vorn und fast völlig trocken.", "Tip: The instrument sits right up front and nearly dry.");
      if (def.depth >= 0.70) return tr("Tipp: Das Instrument schwimmt spürbar im Hall weit hinten.", "Tip: The instrument floats noticeably back in the reverb.");
      return tr("Tipp: Das Instrument steht ausgewogen im mittleren Raum.", "Tip: The instrument sits evenly in the middle of the room.");
    },
    ahaText: () => tr("Genau! Mit dem Solo- & Trocken-Vergleich schärfst du dein Raumgefühl blitzschnell.", "Spot on! Comparing Solo and Dry sharpens your sense of depth fast.")
  }
};

/* =====================================================
   MODUS-REGISTRIERUNG
   ===================================================== */

function renderProdReverbStage(ex, phase = null) {
  if (!ex || ex.type !== "prod-reverb") return;
  const resolvedPhase = phase || (ex.solved ? "solved" : "idle");
  updateProdReverbStageHeader(ex, resolvedPhase);
  renderProdReverbVisual(ex);
  syncProdReverbRefBtn(ex);
}

registerExerciseMode("prod-reverb", {
  generate: () => generateProdReverbExercise(),
  play: ({ ex, currentId, listenOnlyCycleToken }) => playProdReverbExercise(ex, currentId, listenOnlyCycleToken),
  syncHeader: syncStudioBandExerciseHeader,
  render: ({ ex, phase }) => renderProdReverbStage(ex, phase),
  renderAnswer: ({ ex }) => renderProdReverbAnswerUI(ex),
  playReference: ({ ex }) => toggleProdReverbDry(ex),
  referenceButtonLabel: (ex) => getProdReverbRefButtonLabel(ex),
  levelLabel: (lvl) => getProdReverbLevelLabel(lvl),
  streakScope: (_mode, s) => `prod-reverb:${s.prodReverbDifficulty || 1}`,
  tutorialGroup: "studio-reverb",
  tutorialRecipe: STUDIO_REVERB_TUTORIAL_RECIPE,
  refreshLabels(ex) {
    ex.levelLabel = getProdReverbLevelLabel(ex.level);
    ex.keyName = getSoundstageStyleLabel(ex.styleId);
    const primary = ex.targetTracks?.[0];
    if (ex.targetItem && primary) {
      const instLbl = getSoundstageInstrumentLabel(primary.id);
      const optShort = getProdReverbOptionShort(primary.reverbKey, ex.level);
      ex.targetItem.symbol = optShort;
      ex.targetItem.short = optShort;
      ex.targetItem.displayMain = ex.level === 4
        ? (ex.targetTracks || []).map(t => `${getSoundstageInstrumentLabel(t.id)}: ${getProdReverbOptionShort(t.reverbKey, 4)}`).join(" · ")
        : `${instLbl} · ${optShort}`;
      ex.targetItem.label = ex.level === 4 ? ex.targetItem.displayMain : `${instLbl}: ${formatProdReverbLabel(primary.reverbKey, ex.level)}`;
      ex.targetItem.desc = ex.level === 4
        ? tr("Alle 3 Instrumente in der Raumtiefe gestaffelt", "All 3 instruments placed along the depth axis")
        : `${instLbl} • ${formatProdReverbLabel(primary.reverbKey, ex.level)}`;
      if (ex.bars?.[0]) ex.bars[0].symbol = ex.level === 4 ? tr("3 Instrumente", "3 Instruments") : instLbl;
    }
  }
});
