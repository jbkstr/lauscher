"use strict";
/**
 * Lauscher • Lautstärke-Balance (prod-balance)
 * 4 Stufen auf den 2-Takt-Band-Loops aus js/soundstage.js:
 * Stufe 1: 5 Pegel-Zonen (−6, −3, 0, +3, +6 dB) im Live-A/B gegen Referenz
 * Stufe 2: 7 feine Stufen (−6, −3, −1,5, 0, +1,5, +3, +6 dB)
 * Stufe 3: Live-Fader-Abgleich (1 Spur stufenlos in 0,5-dB-Schritten, ±1,5 dB Toleranz)
 * Stufe 4: 2-Spur-Fader-Abgleich (2 Instrumente gleichzeitig live an die Referenz angleichen)
 */

const STUDIO_BALANCE_ZONES_5 = Object.freeze([
  Object.freeze({ key: "-6", db: -6 }),
  Object.freeze({ key: "-3", db: -3 }),
  Object.freeze({ key: "0",  db: 0 }),
  Object.freeze({ key: "+3", db: 3 }),
  Object.freeze({ key: "+6", db: 6 })
]);

const STUDIO_BALANCE_ZONES_7 = Object.freeze([
  Object.freeze({ key: "-6",   db: -6 }),
  Object.freeze({ key: "-3",   db: -3 }),
  Object.freeze({ key: "-1.5", db: -1.5 }),
  Object.freeze({ key: "0",    db: 0 }),
  Object.freeze({ key: "+1.5", db: 1.5 }),
  Object.freeze({ key: "+3",   db: 3 }),
  Object.freeze({ key: "+6",   db: 6 })
]);

const STUDIO_BALANCE_FADER_MIN_DB = -9;
const STUDIO_BALANCE_FADER_MAX_DB = 9;
const STUDIO_BALANCE_FADER_STEP_DB = 0.5;
const STUDIO_BALANCE_FADER_TOLERANCE_DB = 1.5;

const STUDIO_BALANCE_FADER_TARGETS_NEG = Object.freeze([-7, -6.5, -6, -5.5, -5, -4.5, -4, -3.5, -3]);
const STUDIO_BALANCE_FADER_TARGETS_POS = Object.freeze([3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7]);

function getProdBalanceLevelLabel(level) {
  switch (Number(level)) {
    case 1: return tr("5 Pegel-Zonen", "5 Level Zones");
    case 2: return tr("7 feine Stufen", "7 Fine Steps");
    case 3: return tr("Live-Fader (±1,5\u00A0dB)", "Live Fader (±1.5\u00A0dB)");
    case 4: return tr("2-Spur-Fader", "2-Track Faders");
    default: return tr("5 Pegel-Zonen", "5 Level Zones");
  }
}

function getProdBalanceZonesForLevel(level) {
  return Number(level) === 1 ? STUDIO_BALANCE_ZONES_5 : STUDIO_BALANCE_ZONES_7;
}

function getProdBalanceZoneDef(zoneKey, level = 2) {
  const list = getProdBalanceZonesForLevel(level);
  const str = String(zoneKey ?? "0");
  return list.find(z => z.key === str)
    || STUDIO_BALANCE_ZONES_7.find(z => z.key === str)
    || { key: str, db: Number(str) || 0 };
}

function getProdBalanceZoneSubLabel(db) {
  const n = Number(db) || 0;
  if (Math.abs(n) < 0.1) return tr("Gleich", "Equal");
  if (n <= -5) return tr("Viel leiser", "Much quieter");
  if (n <= -2.5) return tr("Leiser", "Quieter");
  if (n < 0) return tr("Hauch leiser", "Slightly softer");
  if (n >= 5) return tr("Viel lauter", "Much louder");
  if (n >= 2.5) return tr("Lauter", "Louder");
  return tr("Hauch lauter", "Slightly louder");
}

function formatProdBalanceZoneLabel(db) {
  const n = Number(db) || 0;
  return `${formatStudioDb(n)} (${getProdBalanceZoneSubLabel(n)})`;
}

function getProdBalanceTrackAudibleDeltaDb(ex, trackSpec) {
  if (!ex || !trackSpec) return 0;
  if (ex.level <= 2) return Number(trackSpec.deltaDb) || 0;
  const userFader = Number(ex.faderValues?.[trackSpec.id]) || 0;
  return Math.round((userFader - trackSpec.targetFaderDb) * 10) / 10;
}

/* =====================================================
   GENERATOR (STUFEN 1–4)
   ===================================================== */

function generateProdBalanceExercise() {
  const lvl = Math.max(1, Math.min(4, parseInt(state.settings.prodBalanceDifficulty, 10) || 1));
  const prevEx = state.currentExercise?.type === "prod-balance" ? state.currentExercise : null;

  const { styleId, arrangement } = createStudioBandArrangement({
    prevStyleId: prevEx?.styleId || null,
    prefetch: true
  });

  const queryable = arrangement.tracks.filter(t => t.queryable);
  let targetTracks = [];
  let choices = [];
  let reviewScope = null;
  let reviewKey = null;

  if (lvl === 1 || lvl === 2) {
    const zones = getProdBalanceZonesForLevel(lvl);
    const zoneKeys = zones.map(z => z.key);
    const scope = `prod-balance:${lvl}`;
    const chosenKey = typeof pickTargetKeyWithSessionReview === "function"
      ? pickTargetKeyWithSessionReview(scope, zoneKeys, prevEx?.reviewKey || null)
      : zoneKeys[Math.floor(Math.random() * zoneKeys.length)];
    const zone = getProdBalanceZoneDef(chosenKey, lvl);

    const instPool = queryable.filter(t => t.id !== prevEx?.targetInstrumentId);
    const chosenTrack = (instPool.length ? instPool : queryable)[
      Math.floor(Math.random() * (instPool.length || queryable.length))
    ] || queryable[0];

    targetTracks = [{
      id: chosenTrack.id,
      deltaDb: zone.db,
      zoneKey: zone.key,
      targetFaderDb: 0
    }];
    choices = zoneKeys;
    reviewScope = scope;
    reviewKey = zone.key;
  } else if (lvl === 3) {
    // Stufe 3: 1 Spur stufenlos per Live-Fader auf die Referenz abgleichen
    const instPool = queryable.filter(t => t.id !== prevEx?.targetInstrumentId);
    const chosenTrack = (instPool.length ? instPool : queryable)[
      Math.floor(Math.random() * (instPool.length || queryable.length))
    ] || queryable[0];

    const allTargets = [...STUDIO_BALANCE_FADER_TARGETS_NEG, ...STUDIO_BALANCE_FADER_TARGETS_POS];
    const targetFaderDb = allTargets[Math.floor(Math.random() * allTargets.length)];
    targetTracks = [{
      id: chosenTrack.id,
      deltaDb: -targetFaderDb,
      zoneKey: formatStudioDb(targetFaderDb),
      targetFaderDb
    }];
    choices = [];
  } else {
    // Stufe 4: 2 Spuren gleichzeitig live per Fader an die Referenz angleichen
    const preferred = queryable.filter(t => t.id !== "perc");
    const pickFrom = preferred.length >= 2 ? preferred : queryable;
    const shuffled = shuffleSoundstageList(pickFrom).slice(0, 2);
    // Eine Spur startet zu laut (Ziel negativ), eine zu leise (Ziel positiv) für maximalen Mix-Aha-Effekt
    const negVal = STUDIO_BALANCE_FADER_TARGETS_NEG[Math.floor(Math.random() * STUDIO_BALANCE_FADER_TARGETS_NEG.length)];
    const posVal = STUDIO_BALANCE_FADER_TARGETS_POS[Math.floor(Math.random() * STUDIO_BALANCE_FADER_TARGETS_POS.length)];
    const pairTargets = Math.random() < 0.5 ? [negVal, posVal] : [posVal, negVal];

    targetTracks = shuffled.map((trItem, idx) => ({
      id: trItem.id,
      deltaDb: -pairTargets[idx],
      zoneKey: formatStudioDb(pairTargets[idx]),
      targetFaderDb: pairTargets[idx]
    }));
    choices = [];
  }

  const primary = targetTracks[0];
  const faderValues = {};
  targetTracks.forEach(t => { faderValues[t.id] = 0; });

  const instLbl = getSoundstageInstrumentLabel(primary.id);
  const displayMain = lvl === 4
    ? targetTracks.map(t => `${getSoundstageInstrumentLabel(t.id)} ${formatStudioDb(t.targetFaderDb)}`).join(" · ")
    : (lvl === 3
      ? `${instLbl} · ${formatStudioDb(primary.targetFaderDb)}`
      : `${instLbl} · ${formatStudioDb(primary.deltaDb)}`);

  state.currentExercise = {
    type: "prod-balance",
    level: lvl,
    levelLabel: getProdBalanceLevelLabel(lvl),
    styleId,
    keyName: getSoundstageStyleLabel(styleId),
    arrangement,
    targetTracks,
    targetInstrumentId: primary.id,
    targetIndex: 0,
    targetItem: {
      key: primary.zoneKey,
      db: lvl >= 3 ? primary.targetFaderDb : primary.deltaDb,
      symbol: lvl >= 3 ? formatStudioDb(primary.targetFaderDb) : formatStudioDb(primary.deltaDb),
      short: lvl >= 3 ? formatStudioDb(primary.targetFaderDb) : getProdBalanceZoneSubLabel(primary.deltaDb),
      label: lvl >= 3 ? displayMain : `${instLbl}: ${formatProdBalanceZoneLabel(primary.deltaDb)}`,
      displayMain,
      desc: lvl >= 3
        ? tr("Fader auf Referenz-Balance abgeglichen", "Faders matched to reference balance")
        : `${instLbl} • ${formatProdBalanceZoneLabel(primary.deltaDb)}`
    },
    bars: [{ symbol: lvl === 4 ? tr("2 Spuren", "2 Tracks") : instLbl }],
    choices,
    faderValues,
    faderTouched: false,
    faderEval: {},
    wrongZoneKeys: [],
    lastSubmittedFaders: null,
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

function buildProdBalanceMixOptions(ex, overrideTrackDeltas = null) {
  const trackFx = {};
  if (overrideTrackDeltas && typeof overrideTrackDeltas === "object") {
    Object.entries(overrideTrackDeltas).forEach(([id, db]) => {
      trackFx[id] = { deltaDb: Number(db) || 0 };
    });
  } else {
    (ex.targetTracks || []).forEach(t => {
      trackFx[t.id] = { deltaDb: getProdBalanceTrackAudibleDeltaDb(ex, t) };
    });
  }

  const isSolo = Boolean(ex.solved && ex.studioCompareMode === "solo" && ex.targetInstrumentId);
  const focusId = !ex.solved && ex.focusHelpActive && !state.exam?.active && ex.level <= 2
    ? ex.targetInstrumentId
    : null;

  return {
    soloTrackId: isSolo ? ex.targetInstrumentId : null,
    focusTrackId: focusId,
    headroomDb: -5.5,
    trackFx
  };
}

function playProdBalanceExercise(ex, currentId, listenOnlyCycleToken) {
  if (!ex || ex.type !== "prod-balance" || !ex.arrangement) return;
  playStudioBandExercise(ex, currentId, listenOnlyCycleToken, {
    buildMixOptions: (cur) => buildProdBalanceMixOptions(cur),
    onCycleStart: (cur) => {
      updateProdBalanceStageHeader(cur, cur.solved ? "solved" : "playing");
      renderProdBalanceVisual(cur);
      syncProdBalanceRefBtn(cur);
    }
  });
}

function getProdBalanceRefButtonLabel(ex) {
  if (ex?.studioBypassed) return tr("Referenz: An", "Reference: On");
  return tr("Referenz (0\u00A0dB)", "Reference (0\u00A0dB)");
}

function syncProdBalanceRefBtn(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-balance") return;
  syncStudioRefButtonUI(
    Boolean(ex.studioBypassed),
    tr("Referenz: An", "Reference: On"),
    tr("Referenz (0\u00A0dB)", "Reference (0\u00A0dB)")
  );
}

function toggleProdBalanceReference(ex = state.currentExercise) {
  if (!ex || ex.type !== "prod-balance") return;
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  toggleStudioLiveBypass(ex, !ex.studioBypassed, {
    onUiRefresh: (cur) => {
      syncProdBalanceRefBtn(cur);
      renderProdBalanceVisual(cur);
      if (cur.solved) renderProdBalanceAnswerUI(cur);
    }
  });
}

/* =====================================================
   MISCHPULT-KANALZUG-BÜHNE (SVG, DIR="LTR")
   ===================================================== */

function studioBalanceDbToY(db, yZero = 58, pxPerDb = 4.2) {
  const clamped = Math.max(-9, Math.min(9, Number(db) || 0));
  return Math.round((yZero - clamped * pxPerDb) * 10) / 10;
}

function buildProdBalanceVisualSVG(ex) {
  if (!ex || ex.type !== "prod-balance") return "";
  const isSolved = Boolean(ex.solved);
  const yZero = 58;
  const yTop = studioBalanceDbToY(9, yZero);
  const yBot = studioBalanceDbToY(-9, yZero);
  const yPlus6 = studioBalanceDbToY(6, yZero);
  const yMinus6 = studioBalanceDbToY(-6, yZero);

  const displayTracks = (ex.arrangement?.tracks || []).filter(t => t.id !== "drums");
  const targetMap = new Map((ex.targetTracks || []).map(t => [t.id, t]));
  const count = Math.max(1, displayTracks.length);
  const xStart = 44;
  const xEnd = 292;
  const stepX = count > 1 ? (xEnd - xStart) / (count - 1) : 0;

  let channelsSvg = "";
  displayTracks.forEach((trItem, idx) => {
    const x = Math.round((xStart + idx * stepX) * 10) / 10;
    const meta = SOUNDSTAGE_INSTRUMENT_META[trItem.id] || { abbr: "?", colorHex: "#3C8C68", ink: "#FFFFFF" };
    const targetSpec = targetMap.get(trItem.id) || null;
    const isTarget = Boolean(targetSpec);

    channelsSvg += `
      <line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" class="st-bal-slot ${isTarget ? "is-target" : ""}" />
      <text x="${x}" y="114" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.6" font-weight="700" class="${isTarget ? "st-bal-ch-target" : "ss-axis-label"}">${escapeHtml(meta.abbr)}</text>
    `;

    if (!isTarget) {
      channelsSvg += `<rect x="${x - 8}" y="${yZero - 4}" width="16" height="8" rx="3" class="st-bal-cap is-context" />`;
      return;
    }

    if (ex.level <= 2) {
      if (isSolved) {
        const db = Number(targetSpec.deltaDb) || 0;
        const yCap = studioBalanceDbToY(db, yZero);
        const barY = Math.min(yZero, yCap);
        const barH = Math.abs(yCap - yZero);
        const tone = db > 0.1 ? "is-up" : (db < -0.1 ? "is-down" : "is-zero");
        channelsSvg += `
          ${barH > 1 ? `<rect x="${x - 3}" y="${barY}" width="6" height="${barH}" rx="3" class="st-bal-fill ${tone}" />` : ""}
          <rect x="${x - 11}" y="${yCap - 5.5}" width="22" height="11" rx="4" class="st-bal-cap is-target ${tone}" />
          <line x1="${x - 6}" y1="${yCap}" x2="${x + 6}" y2="${yCap}" class="st-bal-cap-line" />
        `;
      } else {
        channelsSvg += `
          <circle cx="${x}" cy="${yZero}" r="11" class="st-bal-mystery-circle" stroke="${meta.colorHex}" />
          <text x="${x}" y="${yZero + 3.8}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="800" class="st-bal-mystery-txt">?</text>
        `;
      }
    } else {
      // Stufen 3 & 4: Live-Fader-Position des Nutzers (bei Lösung inkl. Zielmarke)
      const userVal = Number(ex.faderValues?.[targetSpec.id]) || 0;
      const yUser = studioBalanceDbToY(userVal, yZero);
      const evalState = ex.faderEval?.[targetSpec.id] || "";
      const barY = Math.min(yZero, yUser);
      const barH = Math.abs(yUser - yZero);

      if (isSolved || evalState === "ok") {
        const yGoal = studioBalanceDbToY(targetSpec.targetFaderDb, yZero);
        channelsSvg += `
          <line x1="${x - 14}" y1="${yGoal}" x2="${x + 14}" y2="${yGoal}" class="st-bal-goal-mark" />
        `;
      }
      channelsSvg += `
        ${barH > 1 ? `<rect x="${x - 3}" y="${barY}" width="6" height="${barH}" rx="3" class="st-bal-fill ${userVal >= 0 ? "is-up" : "is-down"}" />` : ""}
        <rect x="${x - 11}" y="${yUser - 5.5}" width="22" height="11" rx="4" style="--st-ch-color:${meta.colorHex}" class="st-bal-cap is-live ${evalState === "ok" ? "is-ok" : ""} ${evalState === "wrong" ? "is-wrong" : ""}" />
        <line x1="${x - 6}" y1="${yUser}" x2="${x + 6}" y2="${yUser}" class="st-bal-cap-line" />
      `;
    }
  });

  const modeBadge = ex.studioBypassed
    ? `<g class="st-bal-ref-badge"><rect x="218" y="4" width="96" height="18" rx="9" class="st-eq-pill-bg" /><text x="266" y="16" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.4" font-weight="700" class="st-eq-pill-txt">${escapeHtml(tr("Referenz 0 dB", "Ref 0 dB"))}</text></g>`
    : "";

  return `
    <svg class="ss-stage-svg studio-bal-svg" viewBox="0 0 320 124" fill="none" aria-hidden="true">
      <line x1="26" y1="${yPlus6}" x2="304" y2="${yPlus6}" class="st-eq-grid-h" />
      <line x1="26" y1="${yMinus6}" x2="304" y2="${yMinus6}" class="st-eq-grid-h" />
      <line x1="26" y1="${yZero}" x2="304" y2="${yZero}" class="st-eq-zero-line" />
      <text x="21" y="${yPlus6 + 3}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="7.5" font-weight="700" class="ss-axis-label">+6</text>
      <text x="21" y="${yZero + 3}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="7.5" font-weight="700" class="ss-axis-label">0</text>
      <text x="21" y="${yMinus6 + 3}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="7.5" font-weight="700" class="ss-axis-label">−6</text>
      ${channelsSvg}
      ${modeBadge}
    </svg>
  `;
}

function renderProdBalanceVisual(ex = state.currentExercise) {
  const host = document.getElementById("stageSoundstageVisual");
  if (!host) return;
  if (!ex || ex.type !== "prod-balance") {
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
      badges[t.id] = formatStudioDb(ex.level >= 3 ? t.targetFaderDb : t.deltaDb);
    });
  }
  const castHtml = buildStudioCastRowHtml(ex.arrangement, { targetIds, badgesByTrackId: badges });

  host.innerHTML = `
    <div class="ss-stage-canvas" dir="ltr">${buildProdBalanceVisualSVG(ex)}</div>
    <div class="ss-cast-row">${castHtml}</div>
  `;
  host.classList.remove("hidden");
}

/* =====================================================
   BÜHNEN-KOPFZEILE
   ===================================================== */

function updateProdBalanceStageHeader(ex, phase = "idle", detailText = "") {
  if (!ex || ex.type !== "prod-balance") return;
  const subEl = document.getElementById("stageSubtext");
  const mainEl = document.getElementById("stageMainText");
  const descEl = document.getElementById("stageFunctionText");
  const primaryInst = getSoundstageInstrumentLabel(ex.targetInstrumentId);
  const titlePrompt = ex.level === 4
    ? (ex.targetTracks || []).map(t => getSoundstageInstrumentLabel(t.id)).join(" & ")
    : primaryInst;

  if (phase === "solved") {
    if (subEl) subEl.textContent = `${tr("RICHTIG!", "CORRECT!")} • ${getSoundstageStyleLabel(ex.styleId)}`;
    if (mainEl) {
      mainEl.textContent = ex.level === 4
        ? tr("Balance im Griff!", "Balance Matched!")
        : `${primaryInst} · ${formatStudioDb(ex.level === 3 ? ex.targetTracks[0].targetFaderDb : ex.targetTracks[0].deltaDb)}`;
    }
    if (descEl) {
      descEl.textContent = detailText || (
        ex.level >= 3
          ? tr("Vergleiche unten „Mein Mix“ und „Referenz (0 dB)“ zum Nachhören.", "Compare “My Mix” and “Reference (0 dB)” below.")
          : tr("Vergleiche unten „Mit Abweichung“, „Referenz“ oder „Solo“.", "Compare “With Offset”, “Reference”, or “Solo” below.")
      );
    }
    return;
  }

  if (phase === "wrong") {
    if (subEl) subEl.textContent = tr("NICHT GANZ", "NOT QUITE");
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      descEl.textContent = detailText || tr("Vergleiche kurz mit „Referenz (0 dB)“ und korrigiere.", "Compare briefly with “Reference (0 dB)” and adjust.");
    }
    return;
  }

  if (phase === "awaiting") {
    if (subEl) {
      subEl.textContent = ex.level >= 3
        ? tr("LIVE-FADER • DEIN MIX", "LIVE FADER • YOUR MIX")
        : tr("PEGEL-BALANCE • DEIN TIPP", "LEVEL BALANCE • YOUR PICK");
    }
    if (mainEl) mainEl.textContent = titlePrompt;
    if (descEl) {
      if (ex.level === 4) {
        descEl.textContent = tr("Ziehe beide Fader live auf die Lautstärke der Referenz (0 dB).", "Pull both faders live to match the Reference (0 dB) level.");
      } else if (ex.level === 3) {
        descEl.textContent = tf("Ziehe den Fader live, bis {inst} genauso laut ist wie in der Referenz.", "Move the fader live until {inst} matches the reference level.", { inst: primaryInst });
      } else if (ex.focusHelpActive) {
        descEl.textContent = tf("Fokus-Hilfe aktiv: {inst} steht etwas deutlicher vorn.", "Focus help active: {inst} sits slightly clearer in front.", { inst: primaryInst });
      } else {
        descEl.textContent = tf("Wie laut ist {inst} im Vergleich zur Referenz (0 dB)?", "How loud is {inst} compared to the Reference (0 dB)?", { inst: primaryInst });
      }
    }
    return;
  }

  if (subEl) {
    subEl.textContent = ex.level === 4
      ? tr("2-SPUR-FADER-ABGLEICH", "2-TRACK FADER MATCH")
      : (ex.level === 3 ? tr("LIVE-FADER-ABGLEICH", "LIVE FADER MATCH") : tr("LAUTSTÄRKE-BALANCE", "VOLUME BALANCE"));
  }
  if (mainEl) mainEl.textContent = titlePrompt;
  if (descEl) {
    if (ex.level === 4) {
      descEl.textContent = tr("Drücke auf Abspielen, vergleiche mit „Referenz (0 dB)“ und gleiche beide Fader an.", "Press Play, compare with “Reference (0 dB)”, and match both faders.");
    } else if (ex.level === 3) {
      descEl.textContent = tf("Spiele den Mix ab und ziehe {inst} live auf Referenz-Lautstärke.", "Play the mix and match {inst} live to the reference level.", { inst: primaryInst });
    } else if (phase === "playing") {
      descEl.textContent = tr("Tippe jederzeit auf „Referenz (0 dB)“ für den direkten A/B-Vergleich.", "Tap “Reference (0 dB)” anytime for an instant A/B comparison.");
    } else {
      descEl.textContent = tr("Drücke auf Abspielen und vergleiche mit „Referenz (0 dB)“.", "Press Play and compare with “Reference (0 dB)”.");
    }
  }
}

/* =====================================================
   ANTWORT-UI (5/7 ZONEN · 1-SPUR-FADER · 2-SPUR-FADER)
   ===================================================== */

function renderProdBalanceAnswerUI(ex) {
  const wrap = document.getElementById("soundstageControlWrap");
  if (!wrap) return;
  if (!ex || ex.type !== "prod-balance") {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  const restoreFocus = rememberControlFocus(wrap, { fallback: ["[data-studio-compare]", "[data-bal-fader]", "[data-bal-zone]"] });
  const isSolved = Boolean(ex.solved);
  const lvl = ex.level || 1;

  let compareBarHtml = "";
  if (isSolved && !state.exam?.active) {
    const items = lvl >= 3
      ? [
          { id: "mix", label: tr("Mein Mix", "My Mix", { fi: "Oma miksini", pt: "Meu mix", ja: "自分のミックス", ko: "내 믹스", hu: "Saját mixem" }) },
          { id: "neutral", label: tr("Referenz (0\u00A0dB)", "Reference (0\u00A0dB)") }
        ]
      : [
          { id: "mix", label: tr("Mit Abweichung", "With Offset") },
          { id: "neutral", label: tr("Referenz (0\u00A0dB)", "Reference (0\u00A0dB)") },
          { id: "solo", label: tf("Solo: {inst}", "Solo: {inst}", { inst: getSoundstageInstrumentLabel(ex.targetInstrumentId) }) }
        ];
    compareBarHtml = buildStudioCompareBarHtml(items, ex.studioCompareMode || "mix");
  }

  if (lvl === 1 || lvl === 2) {
    const zones = getProdBalanceZonesForLevel(lvl);
    const targetKey = ex.targetItem?.key;
    const buttonsHtml = zones.map(z => {
      const isCorrectZone = isSolved && z.key === targetKey;
      const isWrongZone = (ex.wrongZoneKeys || []).includes(z.key);
      return `
        <button type="button"
          class="degree-btn ss-zone-btn ${isCorrectZone ? "btn-correct" : ""} ${isWrongZone ? "btn-wrong" : ""}"
          data-bal-zone="${escapeHtml(z.key)}"
          ${isSolved ? "disabled" : ""}>
          <div class="degree-roman ss-zone-short" dir="ltr">${escapeHtml(formatStudioDb(z.db))}</div>
          <span class="degree-label ss-zone-sub">${escapeHtml(getProdBalanceZoneSubLabel(z.db))}</span>
        </button>
      `;
    }).join("");

    wrap.innerHTML = `
      ${compareBarHtml}
      <div class="ss-zone-strip is-count-${zones.length}" dir="ltr">${buttonsHtml}</div>
    `;

    wrap.querySelectorAll("[data-bal-zone]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        handleProdBalanceZoneAnswer(btn.dataset.balZone, btn, e);
      });
    });
  } else {
    // Stufe 3 (1 Live-Fader) & Stufe 4 (2 Live-Fader)
    const targets = ex.targetTracks || [];
    const faderRowsHtml = targets.map(t => {
      const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { colorHex: "#3C8C68" };
      const instName = getSoundstageInstrumentLabel(t.id);
      const val = Number(ex.faderValues?.[t.id]) || 0;
      const evalState = ex.faderEval?.[t.id] || "";
      const mark = evalState === "ok"
        ? ` <span class="studio-bal-eval-mark is-ok" aria-hidden="true">✓</span>`
        : (evalState === "wrong" ? ` <span class="studio-bal-eval-mark is-wrong" aria-hidden="true">✗</span>` : "");
      const sliderId = `studioBalSlider_${t.id}`;
      const readoutId = `studioBalReadout_${t.id}`;
      const ariaLbl = tf("{inst} Pegel einstellen", "Adjust {inst} level", { inst: instName });
      return `
        <div class="studio-bal-fader-row ${evalState === "ok" ? "is-ok" : ""} ${evalState === "wrong" ? "is-wrong" : ""}" style="--st-ch-color:${meta.colorHex}">
          <div class="studio-bal-fader-head">
            <span class="studio-bal-fader-name">
              <span class="ss-cast-dot" aria-hidden="true"></span>
              <span>${escapeHtml(instName)}</span>${mark}
            </span>
            <strong id="${readoutId}" class="studio-bal-fader-val" dir="ltr">${escapeHtml(formatStudioDb(val))}</strong>
          </div>
          <div class="studio-bal-slider-track" dir="ltr">
            <span class="ss-slider-end" aria-hidden="true">−9</span>
            <input id="${sliderId}" class="ss-pan-slider studio-bal-slider" type="range"
              min="${STUDIO_BALANCE_FADER_MIN_DB}" max="${STUDIO_BALANCE_FADER_MAX_DB}" step="${STUDIO_BALANCE_FADER_STEP_DB}"
              value="${val}"
              data-bal-fader="${escapeHtml(t.id)}"
              aria-label="${escapeHtml(ariaLbl)}"
              aria-valuetext="${escapeHtml(formatStudioDb(val))}"
              ${isSolved ? "disabled" : ""}>
            <span class="ss-slider-end" aria-hidden="true">+9</span>
          </div>
        </div>
      `;
    }).join("");

    wrap.innerHTML = `
      ${compareBarHtml}
      <div class="ss-slider-panel studio-bal-panel ${lvl === 4 ? "is-dual" : ""}">
        ${faderRowsHtml}
        <button id="studioBalSubmitBtn" type="button" class="btn-primary-action ss-submit-btn" ${isSolved ? "disabled" : ""}>
          ${escapeHtml(tr("Balance prüfen", "Check Balance"))}
        </button>
      </div>
    `;

    wrap.querySelectorAll("[data-bal-fader]").forEach(slider => {
      slider.addEventListener("input", () => {
        const trackId = slider.dataset.balFader;
        const val = Math.round((parseFloat(slider.value) || 0) * 10) / 10;
        if (!ex.faderValues) ex.faderValues = {};
        ex.faderValues[trackId] = val;
        ex.faderTouched = true;
        if (ex.faderEval?.[trackId] === "wrong") delete ex.faderEval[trackId];

        const readout = document.getElementById(`studioBalReadout_${trackId}`);
        if (readout) readout.textContent = formatStudioDb(val);
        slider.setAttribute("aria-valuetext", formatStudioDb(val));

        // Echtzeit-Pegel direkt in laufender Studio-Mix-Sitzung nachführen!
        const spec = (ex.targetTracks || []).find(t => t.id === trackId);
        if (spec && audioEngine?.activeStudioMixSession && !audioEngine.activeStudioMixSession.stopped) {
          audioEngine.setStudioMixTrackDeltaDb(trackId, val - spec.targetFaderDb);
        }
        renderProdBalanceVisual(ex);
      });
    });

    document.getElementById("studioBalSubmitBtn")?.addEventListener("click", (e) => {
      handleProdBalanceFaderSubmit(e);
    });
  }

  wrap.querySelectorAll("[data-studio-compare]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerStudioComparePlayback(ex, btn.dataset.studioCompare, {
        playFn: playProdBalanceExercise,
        onUiRefresh: (cur) => {
          syncProdBalanceRefBtn(cur);
          renderProdBalanceVisual(cur);
          renderProdBalanceAnswerUI(cur);
        }
      });
    });
  });

  restoreFocus();
}

/* =====================================================
   AUSWERTUNG (STUFEN 1–4)
   ===================================================== */

function handleProdBalanceZoneAnswer(zoneKey, btnEl, inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-balance" || ex.solved || ex.isSolved) return;

  if (state.exam?.active && typeof handleExamChoiceAnswer === "function") {
    handleExamChoiceAnswer(ex, zoneKey, btnEl);
    return;
  }

  const isCorrect = zoneKey === ex.targetItem.key;
  if (isCorrect) {
    btnEl?.classList.add("btn-correct");
    finalizeStudioBandCorrect(ex, {
      btnEl,
      inputEvent,
      srText: tf("Richtig! {inst} liegt bei {db}.", "Correct! {inst} is at {db}.", {
        inst: getSoundstageInstrumentLabel(ex.targetInstrumentId),
        db: formatStudioDb(ex.targetTracks[0].deltaDb)
      }),
      updateHeader: updateProdBalanceStageHeader,
      renderVisual: renderProdBalanceVisual,
      renderAnswer: renderProdBalanceAnswerUI
    });
    return;
  }

  if (!Array.isArray(ex.wrongZoneKeys)) ex.wrongZoneKeys = [];
  if (!ex.wrongZoneKeys.includes(zoneKey)) ex.wrongZoneKeys.push(zoneKey);
  const chosenDef = getProdBalanceZoneDef(zoneKey, ex.level);
  const targetDb = ex.targetTracks[0].deltaDb;
  const dirHint = chosenDef.db < targetDb
    ? tr("In Wirklichkeit ist es etwas lauter als dein Tipp.", "In reality it is slightly louder than your pick.")
    : tr("In Wirklichkeit ist es etwas leiser als dein Tipp.", "In reality it is slightly quieter than your pick.");
  const wrongMsg = tf("Nicht ganz ({chosen}) – {hint}", "Not quite ({chosen}) — {hint}", {
    chosen: formatStudioDb(chosenDef.db),
    hint: dirHint
  });

  handleStudioBandWrong(ex, {
    chosenKey: zoneKey,
    wrongMsg,
    enableFocusHelp: true,
    whyPick: { targetKey: ex.targetItem.key, chosenKey: zoneKey },
    updateHeader: updateProdBalanceStageHeader,
    renderVisual: renderProdBalanceVisual,
    renderAnswer: renderProdBalanceAnswerUI
  });
}

function handleProdBalanceFaderSubmit(inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-balance" || ex.level < 3 || ex.solved || ex.isSolved) return;

  const targets = ex.targetTracks || [];
  const evalMap = {};
  let okCount = 0;
  let maxErr = 0;
  let firstWrong = null;
  let firstWrongErr = 0;

  targets.forEach(t => {
    const userVal = Number(ex.faderValues?.[t.id]) || 0;
    const err = Math.round((userVal - t.targetFaderDb) * 10) / 10; // > 0 = zu laut, < 0 = zu leise
    const absErr = Math.abs(err);
    if (absErr > maxErr) maxErr = absErr;
    const isOk = absErr <= STUDIO_BALANCE_FADER_TOLERANCE_DB;
    evalMap[t.id] = isOk ? "ok" : "wrong";
    if (isOk) {
      okCount += 1;
    } else if (!firstWrong) {
      firstWrong = t;
      firstWrongErr = err;
    }
  });

  ex.faderEval = evalMap;
  ex.lastSubmittedFaders = { ...(ex.faderValues || {}) };

  if (okCount === targets.length) {
    const msg = maxErr < 0.1
      ? tr("Punktlandung! Exakt auf Referenz-Balance.", "Bullseye! Exact reference balance.")
      : (ex.level === 4
        ? tf("Beide Spuren sitzen! (max. ±{err})", "Both tracks matched! (max. ±{err})", { err: formatStudioDb(maxErr, { showPlus: false }) })
        : tf("Stark! Abweichung nur ±{err} zur Referenz.", "Great ear! Only ±{err} from reference.", { err: formatStudioDb(maxErr, { showPlus: false }) }));

    finalizeStudioBandCorrect(ex, {
      btnEl: document.getElementById("studioBalSubmitBtn"),
      inputEvent,
      detailText: msg,
      srText: msg,
      updateHeader: updateProdBalanceStageHeader,
      renderVisual: renderProdBalanceVisual,
      renderAnswer: renderProdBalanceAnswerUI
    });
    return;
  }

  const instName = getSoundstageInstrumentLabel(firstWrong.id);
  const wrongMsg = firstWrongErr > 0
    ? (ex.level === 4 && okCount > 0
      ? tf("1 von 2 passt ✓ · {inst} ist noch zu laut – zieh den Fader etwas herunter.", "1 of 2 matched ✓ · {inst} is still too loud — pull its fader down.", { inst: instName })
      : tf("{inst} ist noch etwas zu laut – zieh den Fader weiter nach links.", "{inst} is still a bit too loud — pull the fader further left.", { inst: instName }))
    : (ex.level === 4 && okCount > 0
      ? tf("1 von 2 passt ✓ · {inst} ist noch zu leise – zieh den Fader etwas hoch.", "1 of 2 matched ✓ · {inst} is still too quiet — push its fader up.", { inst: instName })
      : tf("{inst} ist noch etwas zu leise – zieh den Fader weiter nach rechts.", "{inst} is still a bit too quiet — push the fader further right.", { inst: instName }));

  handleStudioBandWrong(ex, {
    wrongMsg,
    whyPick: {
      targetKey: "0",
      chosenKey: String(Math.max(-6, Math.min(6, Math.round(firstWrongErr * 2) / 2))),
      trackId: firstWrong.id
    },
    updateHeader: updateProdBalanceStageHeader,
    renderVisual: renderProdBalanceVisual,
    renderAnswer: renderProdBalanceAnswerUI
  });
}

/* =====================================================
   TUTORIAL-REZEPT (LAUTSTÄRKE-BALANCE)
   ===================================================== */

function buildTutorialStudioBalanceSvg(activeKind = "overview") {
  const isQuiet = activeKind === "quiet";
  const isRef = activeKind === "ref";
  const isLoud = activeKind === "loud";
  const anyHi = isQuiet || isRef || isLoud;
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <line x1="28" y1="58" x2="236" y2="58" stroke="var(--border-strong)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <g opacity="${anyHi && !isQuiet ? 0.25 : 1}">
        <line x1="66" y1="22" x2="66" y2="94" stroke="var(--border-strong)" stroke-width="3" stroke-linecap="round"/>
        <rect x="52" y="76" width="28" height="12" rx="4" fill="var(--peach-strong)"/>
        <text x="66" y="109" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">−6 dB</text>
      </g>
      <g opacity="${anyHi && !isRef ? 0.25 : 1}">
        <line x1="132" y1="22" x2="132" y2="94" stroke="var(--border-strong)" stroke-width="3" stroke-linecap="round"/>
        <rect x="118" y="52" width="28" height="12" rx="4" fill="var(--lilac-strong)"/>
        <text x="132" y="109" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">0 dB</text>
      </g>
      <g opacity="${anyHi && !isLoud ? 0.25 : 1}">
        <line x1="198" y1="22" x2="198" y2="94" stroke="var(--border-strong)" stroke-width="3" stroke-linecap="round"/>
        <rect x="184" y="28" width="28" height="12" rx="4" fill="var(--sage-strong)"/>
        <text x="198" y="109" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">+6 dB</text>
      </g>
    </svg>
  `;
}

function playTutorialStudioBalanceContrast(kind) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  const arr = buildSoundstageArrangement("soul-funk", 0, {}, [], { neutralBalance: true });
  const deltaDb = kind === "quiet" ? -6 : (kind === "loud" ? 6 : 0);
  if (audioEngine?.isInitialized) {
    audioEngine.playStudioMix(arr, {
      headroomDb: -5.5,
      trackFx: { guitar: { deltaDb } }
    });
  }
}

function buildCuratedStudioBalanceDemoExercise(baseEx) {
  if (baseEx?.type === "prod-balance" && baseEx.arrangement) {
    return { ...baseEx, isTutorialDemo: true, solved: false, studioBypassed: false };
  }
  generateProdBalanceExercise();
  return { ...state.currentExercise, isTutorialDemo: true, solved: false, studioBypassed: false };
}

const STUDIO_BALANCE_TUTORIAL_RECIPE = {
  groupId: "studio-balance",
  title: () => tr("Lautstärke-Balance hören", "Hearing Volume Balance"),
  lens: {
    ideaTitle: () => tr("Wie viel ist ein dB im Mix?", "How much is a dB in a mix?"),
    ideaText: (ex) => (ex?.level || 1) >= 3
      ? tr(
          "Hier regelst du den Kanal-Fader live während die Band spielt! Vergleiche jederzeit mit „Referenz (0 dB)“ und ziehe das Instrument genau auf dieselbe Lautstärke.",
          "Here you move the channel fader live while the band plays! Compare with “Reference (0 dB)” anytime and match the exact level."
        )
      : tr(
          "Schon ±3 dB verändern, ob ein Instrument nach vorn tritt oder im Band-Klang zurückweicht. Mit dem A/B-Knopf „Referenz (0 dB)“ spürst du jeden Sprung sofort.",
          "Even ±3 dB shifts whether an instrument steps forward or recedes into the band. Toggling “Reference (0 dB)” makes every step unmistakable."
        ),
    ideaMascotNote: () => tr(
      "Tipp: Erst kurz „Referenz (0 dB)“ drücken, dann zurück in den Mix – dein Ohr merkt sofort, ob das Instrument springt oder wegtaucht!",
      "Tip: Tap “Reference (0 dB)” briefly, then switch back — your ear immediately catches whether the instrument jumps forward or ducks away!"
    ),
    ideaSvg: () => buildTutorialStudioBalanceSvg("overview"),
    contrastTitle: () => tr("−6 dB · 0 dB · +6 dB spüren!", "Feel −6 dB · 0 dB · +6 dB!"),
    contrastHint: () => tr(
      "Hör dir die Funk-Gitarre einmal deutlich leiser, einmal ausgewogen und einmal deutlich lauter an.",
      "Hear the funk guitar much quieter, balanced, and much louder."
    ),
    contrastDoneHint: () => tr(
      "Super! Genau dieses Gefühl trainierst du hier bis auf ±1,5 dB genau.",
      "Great! That’s the exact level instinct you sharpen here down to ±1.5 dB."
    ),
    contrastSvg: (activeId) => buildTutorialStudioBalanceSvg(activeId || "overview"),
    contrastOptions: () => [
      { id: "quiet", tone: "peach", title: tr("−6 dB (Leiser)", "−6 dB (Quieter)"), sub: tr("Gitarre tritt zurück", "guitar steps back"), play: () => playTutorialStudioBalanceContrast("quiet") },
      { id: "ref", tone: "lilac", title: tr("0 dB (Referenz)", "0 dB (Reference)"), sub: tr("ausgewogener Mix", "balanced mix"), play: () => playTutorialStudioBalanceContrast("ref") },
      { id: "loud", tone: "sage", title: tr("+6 dB (Lauter)", "+6 dB (Louder)"), sub: tr("Gitarre dominiert", "guitar jumps forward"), play: () => playTutorialStudioBalanceContrast("loud") }
    ],
    trickTitle: () => tr("Dein Balance-Trick", "Your balance trick"),
    tricks: () => [
      tr("Nicht isoliert raten: Vergleiche das Zielinstrument immer mit dem Schlagzeug oder Bass als Anker.", "Don’t guess in isolation: compare the target instrument against drums or bass as your anchor."),
      tr("Beim Live-Fader ruhig kurz über das Ziel hinausziehen und dann sauber in die Mitte einpendeln.", "With the live fader, overshoot slightly once and then settle right into the sweet spot.")
    ],
    startCta: () => tr("▶\u00A01× gemeinsam einpegeln", "▶\u00A0Match 1× together")
  },
  buildCuratedExample: buildCuratedStudioBalanceDemoExercise,
  guided: {
    mode: "studio-control",
    playPrompt: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, { ...buildProdBalanceMixOptions(ex), bypassed: false });
      }
    },
    extraListenAction: {
      label: () => tr("Referenz (0\u00A0dB)", "Reference (0\u00A0dB)"),
      onClick: (ex) => {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playStudioMix(ex.arrangement, { ...buildProdBalanceMixOptions(ex), bypassed: true });
        }
      }
    },
    prepareGuidedTarget: (ex, wrap) => {
      if ((ex.level || 1) >= 3) {
        ex.faderValues = {};
        (ex.targetTracks || []).forEach(t => { ex.faderValues[t.id] = t.targetFaderDb; });
        renderProdBalanceAnswerUI(ex);
        renderProdBalanceVisual(ex);
        return document.getElementById("studioBalSubmitBtn");
      }
      return wrap?.querySelector(`[data-bal-zone="${ex.targetItem?.key}"]`) || null;
    },
    listenTitle: () => tr("Erst den Band-Mix hören", "Listen to the band mix first"),
    listenText: (ex) => {
      const inst = getSoundstageInstrumentLabel(ex?.targetInstrumentId);
      return (ex?.level || 1) === 4
        ? tr("Hör den Mix und vergleiche ihn mit „Referenz (0 dB)“ – zwei Spuren sind verstellt.", "Hear the mix and compare with “Reference (0 dB)” — two tracks are off.")
        : tf("Achte auf die Lautstärke von „{inst}“ und vergleiche mit „Referenz (0 dB)“!", "Focus on “{inst}” and compare with “Reference (0 dB)”!", { inst });
    },
    actTitle: () => tr("Jetzt du – bestätige die Balance!", "Your turn — confirm the balance!"),
    actText: (lbl, ex) => (ex?.level || 1) >= 3
      ? tf("Der Fader steht auf dem Ziel ({lbl}) – tippe unten auf „Balance prüfen“!", "The fader is set to the target ({lbl}) — tap “Check Balance” below!", { lbl })
      : tf("Das Instrument liegt bei {lbl} – tippe unten auf die markierte Kachel!", "The instrument sits at {lbl} — tap the highlighted tile below!", { lbl }),
    doneTitle: () => tr("Sauber eingepegelt ✓", "Balanced cleanly ✓"),
    doneText: () => tr("Gleich starten 2 Aufgaben mit kleinen Hörhilfen.", "Next up are 2 tasks with gentle listening tips."),
    playConfirmation: (ex) => {
      if (ex?.arrangement && audioEngine?.isInitialized) {
        audioEngine.playStudioMix(ex.arrangement, { ...buildProdBalanceMixOptions(ex), bypassed: true });
      }
    }
  },
  scaffold: {
    anchorText: () => tr("Wechsle zwischen Mix und „Referenz (0 dB)“ – springt das Instrument nach vorn oder weicht es zurück?", "Switch between Mix and “Reference (0 dB)” — does the instrument jump forward or step back?"),
    tipText: (ex) => {
      const t = ex?.targetTracks?.[0];
      if (!t) return "";
      const err = ex.level >= 3 ? -t.targetFaderDb : t.deltaDb;
      if (Math.abs(err) < 0.1) return tr("Tipp: Hier ist gar nichts verändert – beide Versionen sind gleich laut.", "Tip: Nothing changed here — both versions have the exact same level.");
      return err > 0
        ? tr("Tipp: Das Zielinstrument klingt im Mix spürbar lauter als in der Referenz.", "Tip: The target instrument sounds noticeably louder in the mix than in the reference.")
        : tr("Tipp: Das Zielinstrument klingt im Mix spürbar leiser als in der Referenz.", "Tip: The target instrument sounds noticeably quieter in the mix than in the reference.");
    },
    ahaText: () => tr("Stark! Das A/B-Gefühl für ±3 dB und ±1,5 dB hilft dir bei jedem Mix.", "Awesome! Feeling ±3 dB and ±1.5 dB pays off in every single mix.")
  }
};

/* =====================================================
   MODUS-REGISTRIERUNG
   ===================================================== */

function renderProdBalanceStage(ex, phase = null) {
  if (!ex || ex.type !== "prod-balance") return;
  const resolvedPhase = phase || (ex.solved ? "solved" : "idle");
  updateProdBalanceStageHeader(ex, resolvedPhase);
  renderProdBalanceVisual(ex);
  syncProdBalanceRefBtn(ex);
}

registerExerciseMode("prod-balance", {
  generate: () => generateProdBalanceExercise(),
  play: ({ ex, currentId, listenOnlyCycleToken }) => playProdBalanceExercise(ex, currentId, listenOnlyCycleToken),
  syncHeader: syncStudioBandExerciseHeader,
  render: ({ ex, phase }) => renderProdBalanceStage(ex, phase),
  renderAnswer: ({ ex }) => renderProdBalanceAnswerUI(ex),
  playReference: ({ ex }) => toggleProdBalanceReference(ex),
  referenceButtonLabel: (ex) => getProdBalanceRefButtonLabel(ex),
  levelLabel: (lvl) => getProdBalanceLevelLabel(lvl),
  streakScope: (_mode, s) => `prod-balance:${s.prodBalanceDifficulty || 1}`,
  tutorialGroup: "studio-balance",
  tutorialRecipe: STUDIO_BALANCE_TUTORIAL_RECIPE,
  refreshLabels(ex) {
    ex.levelLabel = getProdBalanceLevelLabel(ex.level);
    ex.keyName = getSoundstageStyleLabel(ex.styleId);
    const primary = ex.targetTracks?.[0];
    if (ex.targetItem && primary) {
      const instLbl = getSoundstageInstrumentLabel(primary.id);
      if (ex.level === 4) {
        ex.targetItem.displayMain = (ex.targetTracks || [])
          .map(t => `${getSoundstageInstrumentLabel(t.id)} ${formatStudioDb(t.targetFaderDb)}`)
          .join(" · ");
        ex.targetItem.label = ex.targetItem.displayMain;
        ex.targetItem.desc = tr("Fader auf Referenz-Balance abgeglichen", "Faders matched to reference balance");
      } else if (ex.level === 3) {
        ex.targetItem.displayMain = `${instLbl} · ${formatStudioDb(primary.targetFaderDb)}`;
        ex.targetItem.label = ex.targetItem.displayMain;
        ex.targetItem.desc = tr("Fader auf Referenz-Balance abgeglichen", "Faders matched to reference balance");
      } else {
        ex.targetItem.short = getProdBalanceZoneSubLabel(primary.deltaDb);
        ex.targetItem.symbol = formatStudioDb(primary.deltaDb);
        ex.targetItem.displayMain = `${instLbl} · ${formatStudioDb(primary.deltaDb)}`;
        ex.targetItem.label = `${instLbl}: ${formatProdBalanceZoneLabel(primary.deltaDb)}`;
        ex.targetItem.desc = `${instLbl} • ${formatProdBalanceZoneLabel(primary.deltaDb)}`;
      }
      if (ex.bars?.[0]) ex.bars[0].symbol = ex.level === 4 ? tr("2 Spuren", "2 Tracks") : instLbl;
    }
  }
});
