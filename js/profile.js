/**
 * Lauscher • Mixer-Sync, Home-Schnellmix, Pausen-Erinnerung, Konto, Farb-Editor, Toasts, Profil-Backup & Reset
 */

"use strict";

/** Prozentwert neben einem Lautstärkeregler (0–1); Screenreader lesen dadurch „90%“ statt „0.9“ vor. */
function renderVolumePercent(slider, valEl, volume) {
  const pct = Math.round(volume * 100);
  slider?.setAttribute("aria-valuetext", `${pct}%`);
  if (!valEl) return;
  valEl.textContent = `${pct}%`;
  valEl.classList.toggle("is-zero", pct === 0);
}

function syncMixerSliders() {
  const map = { Piano: "piano", Guitar: "guitar", Strings: "strings", Brass: "brass", Voice: "voice", Bass: "bass" };
  Object.entries(map).forEach(([label, key]) => {
    const val = Number.isFinite(state.mixer[key]) ? state.mixer[key] : 0;
    const slider = document.getElementById(`mix${label}`);
    if (slider) slider.value = val;
    renderVolumePercent(slider, document.getElementById(`val${label}`), val);
  });
  if (typeof renderFreeplayInstrumentGrid === "function") {
    renderFreeplayInstrumentGrid();
  }
}

/**
 * Markiert Nutzeraktivität für die Hintergrund-Pausen-Erinnerung.
 */
function markSessionActivity() {
  if (typeof state === "undefined") return;
  const now = Date.now();
  if (state.breakReminder) {
    state.breakReminder.lastActivityWallMs = now;
    if (state.currentView === "exercise" && !state.breakReminder.promptOpen && state.breakReminder.pausedOnBreak) {
      state.breakReminder.pausedOnBreak = false;
      startBreakReminderTicker();
    }
  }
}

function getLevelDisplayForMix(mode, level) {
  if (mode === "melody") {
    return (getLocalizedMelodyRange(level)?.label) || "Do–Fa";
  }
  if (mode === "rhythm-tap" && RHYTHM_TAP_LEVELS[level]) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", {
      lvl: level,
      lbl: getLocalizedRhythmTapLevel(level).label
    });
  }
  if (mode === "prod-tone" && PROD_TONE_LEVELS[level]) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", {
      lvl: level,
      lbl: getLocalizedProdLevelLabel("tone", level)
    });
  }
  if (mode === "intonation" && typeof INTONATION_LEVELS !== "undefined" && INTONATION_LEVELS[level]) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", {
      lvl: level,
      lbl: getIntonationLevelLabel(level)
    });
  }
  if (mode === "prod-eq-noise" && PROD_EQ_NOISE_LEVELS[level]) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", {
      lvl: level,
      lbl: getLocalizedProdLevelLabel("eq", level)
    });
  }
  if (mode === "modes-scale" && MODE_SCALE_LEVELS[level]) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", {
      lvl: level,
      lbl: getLocalizedModeLevelLabel("scale", level)
    });
  }
  if (mode === "modes-char" && MODE_CHAR_LEVELS[level]) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", {
      lvl: level,
      lbl: getLocalizedModeLevelLabel("char", level)
    });
  }
  if (mode === "modes-cadence" && MODE_CADENCE_LEVELS[level]) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", {
      lvl: level,
      lbl: getLocalizedModeLevelLabel("cadence", level)
    });
  }
  if (isChordQualityMode(mode)) {
    const lbl = getChordQualityLevelShortLabels()[level];
    if (isExerciseEntryLevel(mode, level)) return tf("Einstieg ({lbl})", "Starter level ({lbl})", { lbl });
    if (lbl) return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl });
  }
  if (mode === "chord-inversions") {
    const lbl = getChordInversionLevelShortLabels()[level];
    if (lbl) return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl });
  }
  if (mode === "chord-type-inversion") {
    const lbl = getChordTypeInversionLevelShortLabels()[level];
    if (lbl) return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl });
  }
  if (isCadenceMode(mode)) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: getCadenceLevelTag(level) });
  }
  if (isCadenceEndingMode(mode)) {
    const lbl = getCadenceEndingLevelShortLabels()[level];
    if (lbl) return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl });
  }
  const rhythmLevelTag = getRhythmLevelTag(mode, level);
  if (rhythmLevelTag) return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: rhythmLevelTag });
  const registeredLevelLabel = typeof getExerciseModeLevelLabel === "function"
    ? getExerciseModeLevelLabel(mode, level)
    : "";
  if (registeredLevelLabel) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: registeredLevelLabel });
  }
  if (isNotationTheoryMode(mode)) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: notationTheoryLevelLabel(mode, level) });
  }
  if (mode === "notation-chord-build") return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: chordEntryLevelLabel(level) });
  if (isNotationIntervalMode(mode) || isNotationBuildMode(mode)) {
    return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: getNotationIntervalLevelLabel(level) });
  }
  if (isNotationSymbolsMode(mode)) {
    const lbl = typeof getNotationSymbolsLevelLabel === "function" ? getNotationSymbolsLevelLabel(level) : "";
    if (lbl) return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl });
  }
  if (mode === "notation-grand") return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: getNotationGrandLevelTag(level) });
  if (mode === "notation-chords") return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl: getNotationChordLevelTag(level) });
  if (isNotationMode(mode)) {
    const notationLvlLabels = {
      1: tr("Stammlinien", "5-Line Staff"),
      2: tr("±2 Hilfslinien", "±2 Ledger Lines"),
      3: tr("±3 Hilfslinien", "±3 Ledger Lines"),
      4: tr("±3 Hilfsl. + ♯/♭", "±3 Ledger + ♯/♭")
    };
    const lbl = notationLvlLabels[level];
    if (lbl) return tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: level, lbl });
  }
  if (mode === "solfege" && typeof getSolfegeLevelSummaryLabel === "function") {
    return getSolfegeLevelSummaryLabel(level);
  }
  if (String(mode || "").startsWith("interval-") && mode !== "interval-chords") {
    const intLvl = parseInt(level, 10) || 1;
    const intMixLabels = {
      1: tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: 1, lbl: tr("Einsteiger", "Beginner") }),
      2: tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: 2, lbl: tr("Dur 1–4", "Major 1–4") }),
      3: tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: 3, lbl: tr("Dur 5–8", "Major 5–8") }),
      4: tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: 4, lbl: tr("Dur-Tonleiter", "Major Scale") }),
      5: tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: 5, lbl: tr("Alle Intervalle", "All Intervals") }),
      6: `${tr("Moll", "Minor")} 1 (${tr("Einsteiger", "Beginner")})`,
      7: `${tr("Moll", "Minor")} 2 (${tr("Moll 1–4", "Minor 1–4")})`,
      8: `${tr("Moll", "Minor")} 3 (${tr("Moll 5–8", "Minor 5–8")})`,
      9: `${tr("Moll", "Minor")} 4 (${tr("Moll-Tonleiter", "Minor Scale")})`,
      10: tr("Eigene Tonart & Modus", "Custom Key & Mode"),
      11: tr("Bis zur Quinte", "Up to the fifth"),
      12: tr("Bis zur Oktave", "Up to the octave"),
      13: tr("Bis zur Oktave mit Tritonus", "Up to the octave with tritone")
    };
    if (intMixLabels[intLvl]) return joinJapaneseText(intMixLabels[intLvl]);
  }
  return tf("Stufe {lvl}", "Level {lvl}", { lvl: level });
}

function formatMixSubtitle(mix) {
  if (mix && Array.isArray(mix.steps) && mix.steps.length > 0 && typeof formatMixChainSummary === "function") {
    return formatMixChainSummary(mix);
  }
  const modeLabel = getLocalizedMixModeLabel(mix.mode);
  const lvlText = getLevelDisplayForMix(mix.mode, mix.level);
  const notKeyMode = isNotationStaffMode(mix.mode) ? normalizeNotationKeyMode(mix.notationKeyMode) : "none";
  const notKeyText = notKeyMode !== "none" ? ` • ${getLocalizedExerciseNotationKeyLabel(mix.mode, mix.level, notKeyMode, true)}` : "";
  const bpmText = !mix.mode.startsWith("prod-") && mix.mode !== "intonation" && !mix.mode.startsWith("modes-") && !startsExerciseSilently(mix.mode, mix.level) && (!isTabMode(mix.mode) || doesExerciseModeSupportBpm(mix.mode)) && !isBlockChordMode(mix.mode) && mix.bpm > 0 ? ` • ${mix.bpm} BPM` : "";
  return `${modeLabel} • ${lvlText}${notKeyText}${bpmText}`;
}

function applyModeAndLevelFromConfig(cfg) {
  const mode = cfg.mode;
  state.setMode(mode);
  if (isCadenceMode(mode)) {
    state.setDifficulty(cfg.level || 1);
  } else if (isCadenceEndingMode(mode)) {
    state.setCadenceEndingDifficulty(cfg.level || 1);
  } else if (isChordQualityMode(mode)) {
    state.setChordDifficulty(cfg.level || 1);
  } else if (mode === "chord-inversions") {
    state.setChordInversionDifficulty(cfg.level || 1);
  } else if (mode === "chord-type-inversion") {
    state.setChordTypeInversionDifficulty(cfg.level || 1);
  } else if (mode === "solfege") {
    state.setSolfegeDifficulty(cfg.level || 1);
  } else if (isSingMatchMode(mode)) {
    state.setSingMatchLevel(mode, cfg.level);
  } else if (isAuralMode(mode) || isTabMode(mode) || isPhraseListeningMode(mode) || mode === "jazz-voicings" || mode === "jazz-progressions" || mode === "jazz-phrases" || mode === "voice-listening" || mode === "cadence-dictation") {
    state.settings[getExerciseModeLevelSettingKey(mode)] = getExerciseModeSpec(mode).levels.includes(Number(cfg.level)) ? Number(cfg.level) : 1;
    state.updateHeaderSubtext();
    state.updateQuickStartLabel();
  } else if (isNotationMode(mode)) {
    state.setNotationLevel(mode, cfg.level || 1, cfg.notationKeyMode || "none");
  } else if (mode === "melody") {
    state.setMelodyConfig(
      cfg.melodyRange || cfg.level || "do-fa",
      cfg.melodyKeyMode || "fixed",
      cfg.melodyOctaveMode || "single",
      cfg.melodyStyle || null,
      typeof cfg.melodyPulse === "boolean" ? cfg.melodyPulse : null
    );
  } else if (mode.startsWith("rhythm-")) {
    state.setRhythmLevel(mode, cfg.level || 1);
  } else if (mode.startsWith("prod-")) {
    state.setProdLevel(mode, cfg.level || 1);
  } else if (mode === "intonation") {
    state.setIntonationLevel(cfg.level || 1);
  } else if (mode.startsWith("modes-")) {
    state.setModesLevel(mode, cfg.level || 1);
  } else {
    state.setIntervalDifficulty(cfg.level || 1);
  }

  if (cfg.bpm && Number(cfg.bpm) >= 55) {
    const b = Number(cfg.bpm);
    state.settings.bpm = b;
    state.settings.randomBpm = false;
    state.activeBpm = b;
    state.hasManualExerciseBpm = true;
    const inlineSlider = document.getElementById("inlineBpmSlider");
    if (inlineSlider) inlineSlider.value = b;
  }
}

function launchProfileMix(mixId, returnView = state.currentView === "home" ? "home" : "space") {
  if (typeof startPracticeMixById === "function") {
    return startPracticeMixById(mixId, returnView);
  }
  const mix = (state.profile?.mixes || []).find(m => m.id === mixId);
  if (!mix) return false;
  const firstStep = Array.isArray(mix.steps) && mix.steps.length > 0 ? mix.steps[0] : mix;
  markSessionActivity();
  const hasCustomBpm = Boolean(firstStep.bpm && Number(firstStep.bpm) >= 55);
  applyModeAndLevelFromConfig(firstStep);
  state.exerciseReturnView = returnView;
  switchView("exercise", { preserveBpm: hasCustomBpm });
  return true;
}

function captureCurrentExerciseAsMix(customTitle = "") {
  const payload = typeof buildHomeworkPayloadFromCurrentExercise === "function"
    ? buildHomeworkPayloadFromCurrentExercise()
    : {
        mode: state.settings.mode,
        level: getExerciseModeCurrentLevel(state.settings.mode, state.settings),
        bpm: doesExerciseModeSupportBpm(state.settings.mode) && state.hasManualExerciseBpm ? state.activeBpm : 0
      };
  if (!payload) return null;
  if (typeof saveExerciseToProfile === "function") {
    const { entry } = saveExerciseToProfile(payload, { title: customTitle || "", allowDuplicate: true });
    return entry || null;
  }
  return null;
}

function deleteProfileMix(mixId) {
  const mixes = state.profile.mixes || [];
  const idx = mixes.findIndex(m => m.id === mixId);
  if (idx < 0) return;
  const removed = mixes[idx];
  state.profile.mixes = mixes.filter(m => m.id !== mixId);
  saveUserProfile(state.profile);
  renderProfileMixes();
  showUndoToast(tf("Mix „{name}“ gelöscht.", "Mix “{name}” deleted.", { name: removed.title || "" }), () => {
    const current = state.profile.mixes || [];
    if (current.some(m => m.id === removed.id)) return;
    const next = current.slice();
    next.splice(Math.min(idx, next.length), 0, removed);
    state.profile.mixes = next;
    saveUserProfile(state.profile);
    renderProfileMixes();
  });
}

const HOME_QUICK_MIX_CHEVRON_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;
const HOME_QUICK_MIX_PLAY_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>`;

function getHomeQuickMixMode() {
  const p = state?.profile;
  return typeof sanitizeHomeQuickMixMode === "function"
    ? sanitizeHomeQuickMixMode(p?.homeQuickMixMode, p?.showHomeQuickMixes ? "custom" : "auto")
    : (p?.homeQuickMixMode === "custom" ? "custom" : "auto");
}

function openQuickMixSettingsFromHome() {
  if (typeof switchView === "function") switchView("space");
  setTimeout(() => {
    document.getElementById("spaceMixesCard")?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "start" });
  }, 60);
}

function renderHomeQuickMixBar() {
  const wrap = document.getElementById("homeQuickMixBar");
  if (!wrap) return;

  if (!state.profile?.showHomeQuickMixes) {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  const mode = getHomeQuickMixMode();
  const maxItems = typeof AUTO_QUICK_MIX_MAX === "number" ? AUTO_QUICK_MIX_MAX : 3;

  if (mode === "auto" && typeof getAutoQuickMixSuggestions === "function") {
    const autoData = getAutoQuickMixSuggestions(maxItems);
    const items = (autoData?.items || []).slice(0, maxItems);
    if (items.length === 0) {
      wrap.classList.add("hidden");
      wrap.innerHTML = "";
      return;
    }

    const nextBadgeLabel = tr("Als Nächstes", "Up next");
    const startBadgeLabel = tr("Start", "Start");
    wrap.classList.remove("hidden");
    wrap.innerHTML = `
      <div class="section-heading-row home-quick-mix-head">
        <h2 class="section-heading">${escapeHtml(tr("Schnellstart", "Quick Start"))}</h2>
        <button type="button" class="home-quick-mix-manage-link" data-open-quick-mix-settings="1">
          <span>${escapeHtml(tr("Automatisch · Anpassen", "Automatic · Customize"))}</span>
          <span class="home-quick-mix-link-chevron" aria-hidden="true">${HOME_QUICK_MIX_CHEVRON_SVG}</span>
        </button>
      </div>
      <div class="home-quick-mix-card">
        ${items.map((item, idx) => {
          const disp = typeof formatAutoQuickMixDisplay === "function"
            ? formatAutoQuickMixDisplay(item)
            : { title: item.mode, subtitle: "", category: item.category };
          const isStart = item.badgeKind === "start";
          const badgeLabel = isStart ? startBadgeLabel : nextBadgeLabel;
          return `
            <button type="button" class="home-quick-mix-row" data-home-launch-auto="${idx}">
              ${getAccountCategoryTileHtml(disp.category)}
              <span class="home-quick-mix-body">
                <span class="home-quick-mix-title">${escapeHtml(disp.title)}</span>
                <span class="quick-mix-meta-row">
                  <span class="home-quick-mix-badge ${isStart ? "is-start" : "is-next"}">${escapeHtml(badgeLabel)}</span>
                  ${disp.subtitle ? `<span class="home-quick-mix-sub">${escapeHtml(disp.subtitle)}</span>` : ""}
                </span>
              </span>
              <span class="home-row-chevron" aria-hidden="true">${HOME_QUICK_MIX_CHEVRON_SVG}</span>
            </button>`;
        }).join("")}
      </div>
    `;

    wrap.querySelector("[data-open-quick-mix-settings]")?.addEventListener("click", openQuickMixSettingsFromHome);
    wrap.querySelectorAll("[data-home-launch-auto]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.homeLaunchAuto || "-1", 10);
        const target = items[idx];
        if (target && typeof launchAutoQuickMixItem === "function") {
          launchAutoQuickMixItem(target, "home");
        }
      });
    });
    return;
  }

  const mixes = (state.profile?.mixes || []).slice(0, maxItems);
  if (mixes.length === 0) {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  wrap.innerHTML = `
    <div class="section-heading-row home-quick-mix-head">
      <h2 class="section-heading">${escapeHtml(tr("Schnellstart", "Quick Start"))}</h2>
      <button type="button" class="home-quick-mix-manage-link" data-open-quick-mix-settings="1">
        <span>${escapeHtml(tr("Eigene Mixe · Anpassen", "Custom Mixes · Customize"))}</span>
        <span class="home-quick-mix-link-chevron" aria-hidden="true">${HOME_QUICK_MIX_CHEVRON_SVG}</span>
      </button>
    </div>
    <div class="home-quick-mix-card">
      ${mixes.map(mix => {
        const steps = Array.isArray(mix.steps) ? mix.steps : [];
        const category = typeof getMixTileCategory === "function"
          ? getMixTileCategory(mix)
          : (typeof MODE_CATEGORY_MAP !== "undefined" ? MODE_CATEGORY_MAP[steps[0]?.mode || mix.mode] : "");
        const stepBadge = steps.length > 1
          ? `<span class="mix-step-count-badge" aria-hidden="true">${steps.length}</span>`
          : "";
        return `
          <button type="button" class="home-quick-mix-row" data-home-launch-mix="${escapeHtml(mix.id)}">
            <span class="mix-tile-wrap">${getAccountCategoryTileHtml(category)}${stepBadge}</span>
            <span class="home-quick-mix-body">
              <span class="home-quick-mix-title">${escapeHtml(getLocalizedMixTitle(mix))}</span>
              <span class="home-quick-mix-sub">${escapeHtml(formatMixSubtitle(mix))}</span>
            </span>
            <span class="home-quick-mix-play" aria-hidden="true">${HOME_QUICK_MIX_PLAY_SVG}</span>
            <span class="home-row-chevron" aria-hidden="true">${HOME_QUICK_MIX_CHEVRON_SVG}</span>
          </button>`;
      }).join("")}
    </div>
  `;

  wrap.querySelector("[data-open-quick-mix-settings]")?.addEventListener("click", openQuickMixSettingsFromHome);
  wrap.querySelectorAll("[data-home-launch-mix]").forEach(btn => {
    btn.addEventListener("click", () => launchProfileMix(btn.dataset.homeLaunchMix, "home"));
  });
}

function markPracticeStarted() {
  if (!state.profile || state.profile.hasPracticed !== false) return;
  state.profile.hasPracticed = true;
  rememberPracticeProgress();
  saveUserProfile(state.profile);
  state.updateQuickStartLabel();
}

function syncHomeQuickMixToggle() {
  const enabled = Boolean(state.profile?.showHomeQuickMixes);
  const mode = getHomeQuickMixMode();
  document.getElementById("homeQuickMixToggle")?.setAttribute("aria-checked", String(enabled));
  document.querySelectorAll("#spaceMixModeGroup [data-quick-mix-mode]").forEach(btn => {
    const active = btn.dataset.quickMixMode === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function setHomeQuickMixesEnabled(enabled) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.showHomeQuickMixes = Boolean(enabled);
  saveUserProfile(state.profile);
  renderProfileMixes();
}

function setHomeQuickMixMode(mode) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.homeQuickMixMode = typeof sanitizeHomeQuickMixMode === "function"
    ? sanitizeHomeQuickMixMode(mode, "auto")
    : (mode === "custom" ? "custom" : "auto");
  saveUserProfile(state.profile);
  renderProfileMixes();
}

function syncHomeFocusHighlights() {
  if (typeof document === "undefined" || typeof getFocusedHomeCategories !== "function") return;
  const homeView = document.getElementById("viewHome");
  if (!homeView) return;

  const focusedCats = getFocusedHomeCategories(state?.profile);
  const focusLabel = (typeof getStaticI18nText === "function" && getStaticI18nText("home.focusLegend"))
    || "Dein Fokus";
  const explorerHidden = (typeof isExplorerModeEnabled === "function"
    && isExplorerModeEnabled()
    && typeof EXPLORER_MODE_POLICY !== "undefined")
    ? EXPLORER_MODE_POLICY.hiddenCategories
    : [];

  const gridAccents = new Set();
  let gridMatchCount = 0;
  let studioMatch = false;

  homeView.querySelectorAll(".category-nav-card[data-open-category]").forEach(card => {
    const cat = card.dataset?.openCategory;
    const isMatch = Boolean(cat && focusedCats.has(cat));
    card.classList.toggle("is-focus-match", isMatch);

    const legacyPill = card.querySelector(".cat-focus-pill");
    if (legacyPill) legacyPill.remove();

    let dot = card.querySelector(".cat-focus-dot");
    if (isMatch) {
      if (!dot) {
        dot = document.createElement("span");
        dot.className = "cat-focus-dot";
        const chevron = card.querySelector(".cat-chevron");
        if (chevron) card.insertBefore(dot, chevron);
        else card.appendChild(dot);
      }
      dot.setAttribute("title", focusLabel);
      dot.innerHTML = `<span class="cat-focus-dot-core" aria-hidden="true"></span><span class="visually-hidden">${escapeHtml(focusLabel)}</span>`;

      const isVisible = !explorerHidden.includes(cat);
      if (isVisible) {
        if (card.closest(".category-grid-home")) {
          gridMatchCount += 1;
          if (card.classList.contains("card-accent-peach")) gridAccents.add("peach");
          else if (card.classList.contains("card-accent-lilac")) gridAccents.add("lilac");
          else gridAccents.add("sage");
        } else if (cat === "production") {
          studioMatch = true;
        }
      }
    } else if (dot) {
      dot.remove();
    }
  });

  const mainLegend = document.getElementById("homeFocusLegend");
  if (mainLegend) {
    mainLegend.classList.toggle("hidden", gridMatchCount === 0);
    const accent = gridAccents.size === 1 ? [...gridAccents][0] : "sage";
    mainLegend.dataset.focusAccent = accent;
  }

  const studioLegend = document.getElementById("homeStudioFocusLegend");
  if (studioLegend) {
    studioLegend.classList.toggle("hidden", !(studioMatch && gridMatchCount === 0));
    studioLegend.dataset.focusAccent = "lilac";
  }
}

// Einstieg für neue Nutzer ohne Lernpfad (mit Pfad: getHomeFirstPathStep in js/learning-paths.js):
// Vor der ersten Übung (und ohne gemerkten Übungsstand) startet „Weiterüben“
// mit der Einstiegsstufe des ersten Schwerpunkts statt mit dem App-Standard (Kadenzen). Allround → Intervalle aufwärts,
// wie der empfohlene Startpunkt im Onboarding.
const HOME_FRESH_START_BY_CATEGORY = {
  interval:   s => { s.setMode("interval-melodic"); s.setIntervalDifficulty(1); },
  chords:     s => { s.setMode("chord-arp-up"); s.setChordDifficulty(CHORD_ENTRY_LEVEL); },
  cadence:    s => { s.setMode("cadence"); s.setDifficulty(1); s.setCadencePos("last"); },
  solfege:    s => { s.setMode("solfege"); s.setSolfegeDifficulty(1); },
  rhythm:     s => s.setRhythmLevel("rhythm-meter", 1, false),
  notation:   s => s.setNotationLevel("notation-treble", 1),
  production: s => s.setProdLevel("prod-tone", 1),
  modes:      s => s.setModesLevel("modes-scale", 1)
};

function applyHomeFreshStartSuggestion() {
  const profile = state?.profile;
  if (!profile || state.exam?.active) return;
  // Gemerkt wird eine Übung erst, wenn sie geöffnet, in den Kategorien eingestellt oder im Onboarding als
  // „Empfohlener Startpunkt“ gewählt wurde. Ältere Versionen merkten sich schon beim Start den App-Standard „cadence“.
  const savedMode = profile.practice?.mode;
  if (savedMode && (savedMode !== "cadence" || profile.hasPracticed !== false)) return;
  const explorerHidden = (typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled())
    ? EXPLORER_MODE_POLICY.hiddenCategories
    : [];
  const focused = typeof getFocusedHomeCategories === "function" ? [...getFocusedHomeCategories(profile)] : [];
  const cat = focused.find(c => HOME_FRESH_START_BY_CATEGORY[c] && !explorerHidden.includes(c)) || "interval";
  HOME_FRESH_START_BY_CATEGORY[cat](state);
}

function renderHomeProfileGreeting() {
  applyHomeFreshStartSuggestion();
  state.updateQuickStartLabel();
  renderHomeQuickMixBar();
  syncHomeFocusHighlights();
  if (typeof renderHomeTrickyHint === "function") renderHomeTrickyHint();
  renderPracticeStatsNotice();
  if (typeof renderHomeDailyRoundRow === "function") renderHomeDailyRoundRow();
  if (typeof renderHomeLearningPathRow === "function") renderHomeLearningPathRow();
}

function getBreakReminderMinutes() {
  const raw = state?.profile?.breakReminderMinutes;
  return sanitizeBreakReminderMinutes(raw);
}

function syncBreakReminderControls() {
  syncSingAlongSettingsControls();
  if (typeof syncTutorialSettingsControls === "function") {
    syncTutorialSettingsControls();
  }
  if (typeof syncStageStickerControls === "function") {
    syncStageStickerControls();
  }
  if (typeof syncTransparencyControls === "function") {
    syncTransparencyControls();
  }
  if (typeof syncTempoDisplaySettingsUI === "function") {
    syncTempoDisplaySettingsUI();
    refreshTempoDisplays();
  }
  const enabled = state?.profile?.breakReminderEnabled !== false;
  const mins = getBreakReminderMinutes();

  if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") {
    document.querySelectorAll("[data-break-enabled]").forEach(btn => {
      const isOnBtn = btn.dataset?.breakEnabled !== "off";
      const active = isOnBtn === enabled;
      btn.classList?.toggle("active", active);
      btn.setAttribute?.("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-break-enabled-switch]").forEach(btn => {
      btn.setAttribute?.("aria-checked", String(enabled));
    });
    document.querySelectorAll("[data-break-preset]").forEach(btn => {
      const val = parseInt(btn.dataset?.breakPreset, 10);
      btn.classList?.toggle("active", val === mins);
      btn.setAttribute?.("aria-pressed", String(val === mins));
      if (Number.isFinite(val)) {
        btn.textContent = String(val);
      }
    });
  }

  const sliderEl = document.getElementById("breakReminderSlider");
  if (sliderEl) sliderEl.value = String(mins);
  const valEl = document.getElementById("breakReminderVal");
  if (valEl) valEl.textContent = tf("{mins} Min", "{mins} min", { mins });
  const rowEl = document.getElementById("breakReminderDurationRow");
  if (rowEl) rowEl.classList.toggle("hidden", !enabled);

  if (state?.breakReminder?.promptOpen) {
    renderBreakReminderModalContent();
  }
}

function renderBreakReminderModalContent() {
  const mins = getBreakReminderMinutes();
  rotateMascotSlot("breakReminderMascot", "break", { slot: "break", forceRotate: true });
  const bodyEl = document.getElementById("breakReminderBody");
  if (bodyEl) {
    bodyEl.textContent = tf(
      "Du übst schon seit {mins} Minuten am Stück. Eine kurze Verschnaufpause von 2–3 Minuten hält deine Ohren frisch!",
      "You’ve been practicing for {mins} minutes straight. A short 2–3 minute breather keeps your ears fresh!",
      { mins }
    );
  }
  const contEl = document.getElementById("breakContinueBtn");
  if (contEl) {
    contEl.textContent = tf("Weiterüben (+{mins} Min)", "Keep Practicing (+{mins} min)", { mins });
  }
}

function stopBreakReminderTicker() {
  const br = state?.breakReminder;
  if (!br) return;
  if (br.intervalId !== null) {
    clearInterval(br.intervalId);
    br.intervalId = null;
  }
}

function startBreakReminderTicker() {
  const br = state?.breakReminder;
  if (!br || !state?.profile?.breakReminderEnabled) return;
  if (state.currentView !== "exercise" || br.promptOpen) return;
  if (br.intervalId === null) {
    br.intervalId = setInterval(() => tickBreakReminder(), 1000);
  }
}

function resetBreakReminderTimer(options = {}) {
  const br = state?.breakReminder;
  if (!br) return;
  stopBreakReminderTicker();
  br.elapsedSec = 0;
  br.hiddenSinceWallMs = null;
  br.lastActivityWallMs = Date.now();
  br.promptOpen = false;
  br.pausedOnBreak = Boolean(options.pausedOnBreak);
  if (options.restartTicker !== false && !br.pausedOnBreak && state.currentView === "exercise" && state.profile?.breakReminderEnabled) {
    startBreakReminderTicker();
  }
}

function setBreakReminderEnabled(enabled) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.breakReminderEnabled = Boolean(enabled);
  saveUserProfile(state.profile);
  if (!state.profile.breakReminderEnabled) {
    resetBreakReminderTimer();
  } else {
    state.breakReminder.pausedOnBreak = false;
    state.breakReminder.lastActivityWallMs = Date.now();
    if (state.currentView === "exercise") startBreakReminderTicker();
  }
  syncBreakReminderControls();
}

function setBreakReminderMinutes(mins) {
  if (!state.profile) state.profile = createDefaultProfile();
  const parsed = sanitizeBreakReminderMinutes(mins);
  state.profile.breakReminderMinutes = parsed;
  saveUserProfile(state.profile);
  if (state.breakReminder) {
    const targetSec = parsed * 60;
    if (state.breakReminder.elapsedSec >= targetSec) {
      state.breakReminder.elapsedSec = 0;
    }
  }
  syncBreakReminderControls();
}

function openBreakReminderModal() {
  const br = state?.breakReminder;
  if (!br || br.promptOpen) return;
  br.promptOpen = true;
  stopBreakReminderTicker();
  stopPlayback();
  renderBreakReminderModalContent();
  if (typeof audioEngine !== "undefined" && audioEngine.isInitialized && !state.master?.muted) {
    audioEngine.playStep(["E5"], 0.36, null, "interval");
    setTimeout(() => audioEngine.playStep(["G5"], 0.65, null, "interval"), 200);
  }
  setModalVisibility("break");
  pushAppHistory("break");
}

function dismissBreakReminder(action = "continue") {
  const br = state?.breakReminder;
  if (!br) return;
  if (action === "disable") {
    setBreakReminderEnabled(false);
    setModalVisibility(null);
    return;
  }
  if (action === "pause") {
    resetBreakReminderTimer({ pausedOnBreak: true, restartTicker: false });
    setModalVisibility(null);
    if (state.currentView === "exercise") {
      switchView("home");
    }
    return;
  }
  resetBreakReminderTimer({ pausedOnBreak: false, restartTicker: true });
  setModalVisibility(null);
}

/**
 * Zählt aktive Übezeit im Hintergrund ohne sichtbare Daueranzeige und meldet sich nach X Minuten.
 */
function isBreakReminderBlockedByOtherWindow() {
  if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return true;
  if (typeof getOpenModalName === "function" && getOpenModalName()) return true;
  const welcome = document.getElementById("welcomeOnboarding");
  return Boolean(welcome && !welcome.classList.contains("hidden"));
}

function tickBreakReminder(nowWallMs = Date.now()) {
  const br = state?.breakReminder;
  if (!br || !state?.profile?.breakReminderEnabled) {
    stopBreakReminderTicker();
    return;
  }
  if (state.currentView !== "exercise") {
    stopBreakReminderTicker();
    return;
  }
  if (br.promptOpen || br.pausedOnBreak) return;
  if (typeof document !== "undefined" && document.hidden) return;

  if (state.isPlaying) {
    br.lastActivityWallMs = nowWallMs;
  }
  const idleMs = nowWallMs - (br.lastActivityWallMs || nowWallMs);
  if (!state.isPlaying && idleMs >= 120000) {
    return;
  }

  br.elapsedSec += 1;
  const targetSec = getBreakReminderMinutes() * 60;
  if (br.elapsedSec >= targetSec) {
    if (state.exam?.active) return;
    // Nicht über ein anderes Fenster legen: Tutorial, offenes Modal (Mixer/Einstellungen/Über)
    // oder Willkommens-Wizard. Die Erinnerung kommt, sobald wieder frei ist.
    if (isBreakReminderBlockedByOtherWindow()) return;
    openBreakReminderModal();
  }
}

// „⋯“-Menü einer Mix- oder Gemerkte-Übung-Zeile; immer nur eines offen
let _openMixMenuId = null;
let _mixMenuCloserBound = false;

function closeProfileMixMenu() {
  if (!_openMixMenuId) return false;
  _openMixMenuId = null;
  renderProfileMixes();
  return true;
}

function bindProfileMixMenuCloser() {
  if (_mixMenuCloserBound) return;
  _mixMenuCloserBound = true;
  document.addEventListener("click", (ev) => {
    if (!_openMixMenuId) return;
    if (ev.target?.closest?.(".account-mix-menu, [data-mix-menu], [data-saved-ex-menu]")) return;
    closeProfileMixMenu();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape" || !_openMixMenuId) return;
    const btnId = _openMixMenuId;
    closeProfileMixMenu();
    const esc = CSS.escape(btnId);
    document.querySelector(`[data-mix-menu="${esc}"], [data-saved-ex-menu="${esc}"]`)?.focus();
  });
}

function renderProfileMixes() {
  syncHomeQuickMixToggle();
  const homeCardEl = document.getElementById("spaceMixesHomeCard");
  const hiddenNoteEl = document.getElementById("spaceMixesHiddenNote");
  const autoListEl = document.getElementById("spaceAutoMixList");
  const listEl = document.getElementById("spaceMixList");
  const mixesCountEl = document.getElementById("spaceMixesCountChip");
  const savedListEl = document.getElementById("spaceSavedExercisesList");
  const savedCountEl = document.getElementById("spaceSavedExercisesCountChip");
  const modeHintEl = document.getElementById("spaceMixModeHint");
  if (!listEl) {
    renderHomeQuickMixBar();
    return;
  }

  bindProfileMixMenuCloser();

  const enabled = Boolean(state.profile?.showHomeQuickMixes);
  const mode = getHomeQuickMixMode();

  // 1. Schnellstart-Steuerung für die Startseite
  if (homeCardEl && hiddenNoteEl) {
    if (!enabled) {
      homeCardEl.classList.add("hidden");
      hiddenNoteEl.textContent = tr(
        "Schnellstart ist auf der Startseite ausgeblendet – deine Übe-Mixe und gemerkten Übungen kannst du hier trotzdem jederzeit starten.",
        "Quick start is hidden on the home screen — you can still launch your mixes and saved exercises here anytime."
      );
      hiddenNoteEl.classList.remove("hidden");
    } else {
      hiddenNoteEl.classList.add("hidden");
      homeCardEl.classList.remove("hidden");

      if (mode === "auto" && autoListEl && typeof getAutoQuickMixSuggestions === "function") {
        autoListEl.classList.remove("hidden");
        const maxItems = typeof AUTO_QUICK_MIX_MAX === "number" ? AUTO_QUICK_MIX_MAX : 3;
        const autoData = getAutoQuickMixSuggestions(maxItems);
        const items = (autoData?.items || []).slice(0, maxItems);
        if (modeHintEl) {
          modeHintEl.textContent = autoData?.kind === "start"
            ? tr(
                "Noch keine Stufe sitzt sicher – deshalb werden passende Start-Übungen vorgeschlagen.",
                "No level mastered yet — suggesting suitable starter exercises to jump right in."
              )
            : tr(
                "Bis zu 3 Übungen mit der Markierung „Als Nächstes“ – bevorzugt aus deinem Fokus und zuletzt geübten Bereichen.",
                "Up to 3 exercises marked “Up next” — prioritizing your focus and recently practiced areas."
              );
        }

        const nextBadgeLabel = tr("Als Nächstes", "Up next");
        const startBadgeLabel = tr("Start", "Start");
        if (items.length === 0) {
          autoListEl.innerHTML = `<p class="account-row account-row-empty">${escapeHtml(tr("Aktuell sind keine automatischen Vorschläge verfügbar.", "No automatic suggestions available right now."))}</p>`;
        } else {
          autoListEl.innerHTML = items.map((item, idx) => {
            const disp = typeof formatAutoQuickMixDisplay === "function"
              ? formatAutoQuickMixDisplay(item)
              : { title: item.mode, subtitle: "", category: item.category };
            const isStart = item.badgeKind === "start";
            const badgeLabel = isStart ? startBadgeLabel : nextBadgeLabel;
            return `
              <button type="button" class="account-row account-auto-mix-row" data-launch-auto-mix="${idx}">
                ${getAccountCategoryTileHtml(disp.category)}
                <span class="account-row-text">
                  <span class="account-row-title">${escapeHtml(disp.title)}</span>
                  <span class="quick-mix-meta-row">
                    <span class="home-quick-mix-badge ${isStart ? "is-start" : "is-next"}">${escapeHtml(badgeLabel)}</span>
                    ${disp.subtitle ? `<span class="account-row-sub">${escapeHtml(disp.subtitle)}</span>` : ""}
                  </span>
                </span>
                <span class="home-quick-mix-play" aria-hidden="true">${HOME_QUICK_MIX_PLAY_SVG}</span>
              </button>`;
          }).join("");

          autoListEl.querySelectorAll("[data-launch-auto-mix]").forEach(btn => {
            btn.addEventListener("click", () => {
              const idx = parseInt(btn.dataset.launchAutoMix || "-1", 10);
              const target = items[idx];
              if (target && typeof launchAutoQuickMixItem === "function") {
                launchAutoQuickMixItem(target, "space");
              }
            });
          });
        }
      } else {
        autoListEl?.classList.add("hidden");
        if (modeHintEl) {
          modeHintEl.textContent = tr(
            "Zeigt bis zu 3 deiner eigenen Übe-Mixe direkt auf der Startseite.",
            "Shows up to 3 of your custom practice mixes right on the home screen."
          );
        }
      }
    }
  }

  // 2. Übe-Mixe (mehrstufige Übungsreihen) – immer im Konto sichtbar
  const mixes = state.profile?.mixes || [];
  const savedExercises = Array.isArray(state.profile?.savedExercises) ? state.profile.savedExercises : [];
  const validMenuIds = new Set([
    ...mixes.map(m => `mix:${m.id}`),
    ...savedExercises.map(e => `saved:${e.id}`)
  ]);
  if (_openMixMenuId && !validMenuIds.has(_openMixMenuId)) _openMixMenuId = null;

  if (mixesCountEl) {
    mixesCountEl.textContent = String(mixes.length);
    mixesCountEl.classList.toggle("hidden", mixes.length === 0);
  }

  const shareMixLabel = typeof getHomeworkShareActionLabel === "function"
    ? getHomeworkShareActionLabel()
    : tr("Übung teilen", "Share exercise");
  const editMixLabel = tr("Mix bearbeiten", "Edit mix");
  const removeMixLabel = tr("Mix entfernen", "Remove mix");
  const removeSavedLabel = tr("Übung entfernen", "Remove exercise");
  const moreLabel = tr("Weitere Aktionen", "More actions");

  if (mixes.length === 0) {
    listEl.innerHTML = `<p class="account-row account-row-empty">${escapeHtml(tr("Noch keine eigenen Mixe – verbinde unten mehrere Übungen zu deiner ersten Übungsreihe.", "No custom mixes yet — combine multiple exercises below into your first practice chain."))}</p>`;
  } else {
    listEl.innerHTML = mixes.map(mix => {
      const id = escapeHtml(mix.id);
      const menuKey = `mix:${mix.id}`;
      const title = getLocalizedMixTitle(mix);
      const isMenuOpen = _openMixMenuId === menuKey;
      const steps = Array.isArray(mix.steps) ? mix.steps : [];
      const category = typeof getMixTileCategory === "function"
        ? getMixTileCategory(mix)
        : (typeof MODE_CATEGORY_MAP !== "undefined" ? MODE_CATEGORY_MAP[steps[0]?.mode || mix.mode] : "");
      const stepBadge = steps.length > 1
        ? `<span class="mix-step-count-badge" aria-hidden="true">${steps.length}</span>`
        : "";
      const chainLine = typeof formatMixChainStepsLine === "function" ? formatMixChainStepsLine(mix) : "";
      const canShareSingle = steps.length <= 1;
      return `
      <div class="account-row account-mix-row${isMenuOpen ? " is-menu-open" : ""}" data-mix-id="${id}">
        <span class="mix-tile-wrap">${getAccountCategoryTileHtml(category)}${stepBadge}</span>
        <span class="account-row-text">
          <span class="account-row-title">${escapeHtml(title)}</span>
          <span class="account-row-sub">${escapeHtml(formatMixSubtitle(mix))}</span>
          ${chainLine ? `<span class="account-row-sub mix-chain-flow-line">${escapeHtml(chainLine)}</span>` : ""}
        </span>
        <button type="button" class="account-icon-btn is-play" data-launch-mix="${id}" aria-label="${escapeHtml(tf("{name} starten", "Start {name}", { name: title }))}">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>
        </button>
        <button type="button" class="account-icon-btn is-ghost" data-mix-menu="${escapeHtml(menuKey)}" aria-haspopup="menu" aria-expanded="${isMenuOpen}" aria-label="${escapeHtml(`${moreLabel}: ${title}`)}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
        </button>
        ${isMenuOpen ? `
        <div class="account-mix-menu" role="menu">
          <button type="button" role="menuitem" tabindex="-1" data-edit-mix="${id}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
            <span>${escapeHtml(editMixLabel)}</span>
          </button>
          ${canShareSingle ? `
          <button type="button" role="menuitem" tabindex="-1" data-share-mix="${id}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M19 19h2v2"/></svg>
            <span>${escapeHtml(shareMixLabel)}</span>
          </button>` : ""}
          <button type="button" role="menuitem" tabindex="-1" class="is-danger" data-delete-mix="${id}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>
            <span>${escapeHtml(removeMixLabel)}</span>
          </button>
        </div>` : ""}
      </div>`;
    }).join("");

    listEl.querySelectorAll("[data-launch-mix]").forEach(btn => {
      btn.addEventListener("click", () => launchProfileMix(btn.dataset.launchMix, "space"));
    });
    listEl.querySelectorAll("[data-mix-menu]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.mixMenu;
        _openMixMenuId = _openMixMenuId === key ? null : key;
        renderProfileMixes();
        if (_openMixMenuId) listEl.querySelector(".account-mix-menu [role=\"menuitem\"]")?.focus();
      });
    });
    listEl.querySelectorAll("[data-edit-mix]").forEach(btn => {
      btn.addEventListener("click", () => {
        _openMixMenuId = null;
        renderProfileMixes();
        if (typeof openMixEditor === "function") openMixEditor(btn.dataset.editMix);
      });
    });
    listEl.querySelectorAll("[data-share-mix]").forEach(btn => {
      btn.addEventListener("click", () => {
        _openMixMenuId = null;
        renderProfileMixes();
        if (typeof openHomeworkShareForMix === "function") openHomeworkShareForMix(btn.dataset.shareMix);
      });
    });
    listEl.querySelectorAll("[data-delete-mix]").forEach(btn => {
      btn.addEventListener("click", () => {
        _openMixMenuId = null;
        deleteProfileMix(btn.dataset.deleteMix);
      });
    });
  }

  // 3. Gemerkte Übungen (lokal gespeichert über „Übung teilen → Übung merken“)
  if (savedCountEl) {
    savedCountEl.textContent = String(savedExercises.length);
    savedCountEl.classList.toggle("hidden", savedExercises.length === 0);
  }
  if (savedListEl) {
    if (savedExercises.length === 0) {
      savedListEl.innerHTML = `<p class="account-row account-row-empty">${escapeHtml(tr("Noch keine Übungen gemerkt – tippe in einer Übung oben rechts auf das Teilen-Symbol und wähle „Übung merken“.", "No saved exercises yet — tap the Share icon at the top right of any exercise and choose “Save exercise”."))}</p>`;
    } else {
      savedListEl.innerHTML = savedExercises.map(ex => {
        const id = escapeHtml(ex.id);
        const menuKey = `saved:${ex.id}`;
        const title = typeof getSavedExerciseDisplayTitle === "function" ? getSavedExerciseDisplayTitle(ex) : (ex.title || ex.mode);
        const sub = typeof formatSavedExerciseSubtitle === "function" ? formatSavedExerciseSubtitle(ex) : "";
        const isMenuOpen = _openMixMenuId === menuKey;
        const category = typeof MODE_CATEGORY_MAP !== "undefined" ? (MODE_CATEGORY_MAP[ex.mode] || "") : "";
        return `
        <div class="account-row account-mix-row${isMenuOpen ? " is-menu-open" : ""}" data-saved-ex-id="${id}">
          ${getAccountCategoryTileHtml(category)}
          <span class="account-row-text">
            <span class="account-row-title">${escapeHtml(title)}</span>
            ${sub ? `<span class="account-row-sub">${escapeHtml(sub)}</span>` : ""}
          </span>
          <button type="button" class="account-icon-btn is-play" data-launch-saved-ex="${id}" aria-label="${escapeHtml(tf("{name} starten", "Start {name}", { name: title }))}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>
          </button>
          <button type="button" class="account-icon-btn is-ghost" data-saved-ex-menu="${escapeHtml(menuKey)}" aria-haspopup="menu" aria-expanded="${isMenuOpen}" aria-label="${escapeHtml(`${moreLabel}: ${title}`)}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
          </button>
          ${isMenuOpen ? `
          <div class="account-mix-menu" role="menu">
            <button type="button" role="menuitem" tabindex="-1" data-share-saved-ex="${id}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M19 19h2v2"/></svg>
              <span>${escapeHtml(shareMixLabel)}</span>
            </button>
            <button type="button" role="menuitem" tabindex="-1" class="is-danger" data-delete-saved-ex="${id}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>
              <span>${escapeHtml(removeSavedLabel)}</span>
            </button>
          </div>` : ""}
        </div>`;
      }).join("");

      savedListEl.querySelectorAll("[data-launch-saved-ex]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (typeof launchSavedExercise === "function") launchSavedExercise(btn.dataset.launchSavedEx, "space");
        });
      });
      savedListEl.querySelectorAll("[data-saved-ex-menu]").forEach(btn => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.savedExMenu;
          _openMixMenuId = _openMixMenuId === key ? null : key;
          renderProfileMixes();
          if (_openMixMenuId) savedListEl.querySelector(".account-mix-menu [role=\"menuitem\"]")?.focus();
        });
      });
      savedListEl.querySelectorAll("[data-share-saved-ex]").forEach(btn => {
        btn.addEventListener("click", () => {
          _openMixMenuId = null;
          renderProfileMixes();
          if (typeof openHomeworkShareForSavedExercise === "function") openHomeworkShareForSavedExercise(btn.dataset.shareSavedEx);
        });
      });
      savedListEl.querySelectorAll("[data-delete-saved-ex]").forEach(btn => {
        btn.addEventListener("click", () => {
          _openMixMenuId = null;
          if (typeof deleteSavedExercise === "function") deleteSavedExercise(btn.dataset.deleteSavedEx);
        });
      });
    }
  }

  renderHomeQuickMixBar();
}

// In der gemischten Auswahlliste fehlt der Bereich, „Tonleiter erkennen“ könnte dort auch eine Hörübung sein
function getMixModeOptionLabel(mode) {
  const label = getLocalizedMixModeLabel(mode);
  return getCategoryForMode(mode) === "notation" && !isTabMode(mode) ? `${getCategoryTitle("notation")} • ${label}` : label;
}

function populateMixCreatorControls(options = {}) {
  const modeSel = document.getElementById("mixModeSelect");
  const lvlSel = document.getElementById("mixLevelSelect");
  if (!modeSel || !lvlSel) return;

  const prevMode = modeSel.value;
  const allowedModeKeys = Object.keys(MIX_MODE_CATALOG).filter(k =>
    typeof isModeAllowedInExplorerMix !== "function" || isModeAllowedInExplorerMix(k)
  );
  if (options.forceRepopulate || !modeSel.dataset.populated) {
    modeSel.innerHTML = allowedModeKeys
      .map(k => `<option value="${k}">${escapeHtml(getMixModeOptionLabel(k))}</option>`)
      .join("");
    if (prevMode && allowedModeKeys.includes(prevMode)) {
      modeSel.value = prevMode;
    } else if (allowedModeKeys.length > 0) {
      modeSel.value = allowedModeKeys[0];
    }
    modeSel.dataset.populated = "1";
  }

  const prevLvl = lvlSel.value;
  const chosenMode = allowedModeKeys.includes(modeSel.value) ? modeSel.value : (allowedModeKeys[0] || "cadence");
  const rawLevels = MIX_MODE_CATALOG[chosenMode].levels;
  const levels = typeof getExplorerAllowedLevelsForMix === "function"
    ? getExplorerAllowedLevelsForMix(chosenMode, rawLevels)
    : rawLevels;
  lvlSel.innerHTML = levels.map(l => `
    <option value="${escapeHtml(l)}">${escapeHtml(getLevelDisplayForMix(chosenMode, l))}</option>
  `).join("");
  if (prevLvl && levels.map(String).includes(String(prevLvl))) {
    lvlSel.value = prevLvl;
  }
  if (typeof renderMixCreatorDropdowns === "function") {
    renderMixCreatorDropdowns();
  }
}

function renderProfileSingleDropdown({
  containerEl,
  key,
  options,
  selectedKey,
  ariaLabelledBy = "",
  onToggle = null,
  onSelect
}) {
  if (!containerEl || typeof document === "undefined" || typeof document.createElement !== "function") return;
  bindProfileDropdownOutsideCloser();
  bindProfileDropdownKeyboard();
  const focusSnapshot = captureProfileDropdownFocus(containerEl, key);
  containerEl.dataset.profileDropdownHost = key;
  containerEl.innerHTML = "";

  const isOpen = _openProfileDropdownKey === key;
  const activeKey = String(selectedKey ?? "");
  const selectedOpt = options.find(opt => String(opt.key) === activeKey) || options[0] || null;

  const wrap = document.createElement("div");
  wrap.className = "multi-dropdown-wrap";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = `account-select multi-dropdown-trigger${isOpen ? " is-open" : ""}`;
  trigger.dataset.dropdownTrigger = key;
  trigger.setAttribute?.("aria-haspopup", "listbox");
  trigger.setAttribute?.("aria-expanded", String(isOpen));
  const valueId = `${key}DropdownValue`;
  if (ariaLabelledBy) trigger.setAttribute?.("aria-labelledby", `${ariaLabelledBy} ${valueId}`);
  trigger.innerHTML = `<span id="${escapeHtml(valueId)}" class="multi-dropdown-summary">${escapeHtml(selectedOpt ? selectedOpt.label : "")}</span><span class="multi-dropdown-meta">${buildDropdownChevronSVG()}</span>`;
  trigger.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    _openProfileDropdownKey = isOpen ? null : key;
    markProfileDropdownKeyboardOpen(e, key, !isOpen);
    if (typeof onToggle === "function") {
      onToggle(_openProfileDropdownKey === key);
    } else {
      renderProfileAccountView();
    }
    if (_openProfileDropdownKey === key) {
      const openedMenu = containerEl.querySelector(".multi-dropdown-menu");
      openedMenu?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "nearest" });
      const activeEl = containerEl.querySelector(".multi-dropdown-option.is-selected");
      activeEl?.scrollIntoView?.({ block: "nearest" });
    }
  });
  wrap.appendChild(trigger);

  const menu = document.createElement("div");
  menu.className = `multi-dropdown-menu${isOpen ? "" : " hidden"}`;
  menu.setAttribute?.("role", "listbox");
  if (ariaLabelledBy) menu.setAttribute?.("aria-labelledby", ariaLabelledBy);

  options.forEach(opt => {
    const isSel = selectedOpt && String(opt.key) === String(selectedOpt.key);
    const isDisabled = Boolean(opt.disabled);
    const optBtn = document.createElement("button");
    optBtn.type = "button";
    optBtn.className = `multi-dropdown-option${isSel ? " is-selected" : ""}${isDisabled ? " is-disabled" : ""}`;
    optBtn.dataset.dropdownOption = String(opt.key);
    optBtn.setAttribute?.("role", "option");
    optBtn.setAttribute?.("tabindex", "-1");
    optBtn.setAttribute?.("aria-selected", String(Boolean(isSel)));
    if (isDisabled) {
      optBtn.disabled = true;
      optBtn.setAttribute?.("aria-disabled", "true");
    }
    const hintHtml = opt.hint ? `<span class="multi-dropdown-opt-hint">${escapeHtml(opt.hint)}</span>` : "";
    const tagHtml = opt.metaTag ? `<span class="multi-dropdown-opt-tag">${escapeHtml(opt.metaTag)}</span>` : "";
    optBtn.innerHTML = `<span class="multi-dropdown-check" aria-hidden="true">${isSel ? "✓" : ""}</span><span class="multi-dropdown-opt-text"><span>${escapeHtml(opt.label)}</span>${hintHtml}</span>${tagHtml}`;
    optBtn.addEventListener("click", (e) => {
      e?.stopPropagation?.();
      if (isDisabled) return;
      _openProfileDropdownKey = null;
      if (typeof onSelect === "function") onSelect(opt.key);
    });
    menu.appendChild(optBtn);
  });

  wrap.appendChild(menu);
  containerEl.appendChild(wrap);
  restoreProfileDropdownFocus(containerEl, key, focusSnapshot);
}

// ---------- Auswahlfelder außerhalb des Kontos (Griffbrett, Prüfungen, Farbdesigner) ----------
// Gleiche Liste wie im Konto, aber schwebend über dem Inhalt (.field-dropdown-host). Schlüssel beginnen mit "field-".
const _fieldDropdowns = new Map(); // Schlüssel → letzte Angaben, damit sich jedes Feld selbst neu zeichnen kann

/** options: [{ key, label, hint? }]; onSelect läuft nur, wenn sich die Auswahl ändert. */
function renderFieldDropdown(config) {
  const { containerEl, key, onSelect } = config;
  if (!containerEl) return;
  _fieldDropdowns.set(key, config);
  renderProfileSingleDropdown({
    ...config,
    onToggle: renderFieldDropdowns,
    onSelect: (nextKey) => {
      const changed = String(nextKey) !== String(config.selectedKey);
      renderFieldDropdown({ ...config, selectedKey: nextKey });
      if (changed) onSelect?.(nextKey);
    }
  });
  if (_openProfileDropdownKey === key) placeFieldDropdownMenu(containerEl);
}

function renderFieldDropdowns() {
  _fieldDropdowns.forEach((config, key) => {
    if (config.containerEl.isConnected === false) _fieldDropdowns.delete(key);
    else renderFieldDropdown(config);
  });
}

function isFieldDropdownKey(key) {
  return String(key || "").startsWith("field-");
}

/** true = es war eine Liste offen */
function closeFieldDropdown() {
  if (!isFieldDropdownKey(_openProfileDropdownKey)) return false;
  _openProfileDropdownKey = null;
  renderFieldDropdowns();
  return true;
}

// Sichtbarer Bereich für die Liste: Bildschirm, begrenzt durch Eltern, die abschneiden oder scrollen
function getFieldDropdownBounds(host) {
  const bounds = { top: 0, left: 0, right: window.innerWidth, bottom: window.innerHeight };
  for (let el = host.parentElement; el && el !== document.body; el = el.parentElement) {
    if (!/auto|scroll|hidden|clip/.test(getComputedStyle(el).overflowY)) continue;
    const rect = el.getBoundingClientRect();
    bounds.top = Math.max(bounds.top, rect.top);
    bounds.left = Math.max(bounds.left, rect.left);
    bounds.right = Math.min(bounds.right, rect.right);
    bounds.bottom = Math.min(bounds.bottom, rect.bottom);
  }
  return bounds;
}

// Die Liste klappt nach unten auf, bei zu wenig Platz nach oben, und scrollt innen statt über den Rand zu ragen
function placeFieldDropdownMenu(host) {
  const menu = host.querySelector(".multi-dropdown-menu");
  const trigger = host.querySelector(".multi-dropdown-trigger");
  if (!menu?.getBoundingClientRect || !trigger?.getBoundingClientRect || typeof getComputedStyle !== "function") return;
  const gap = 14; // Abstand zum Feld und Luft zum Rand
  const bounds = getFieldDropdownBounds(host);
  const field = trigger.getBoundingClientRect();
  const below = bounds.bottom - field.bottom - gap;
  const above = field.top - bounds.top - gap;
  const wanted = Math.min(menu.scrollHeight + 2, 320);
  const opensUp = below < wanted && above > below;
  menu.classList.toggle("is-up", opensUp);
  menu.style.maxHeight = `${Math.round(Math.max(132, Math.min(320, opensUp ? above : below)))}px`;
  const rect = menu.getBoundingClientRect();
  menu.classList.toggle("is-end", rect.left < bounds.left || rect.right > bounds.right);
}

function renderSettingsLanguageDropdown(lang = state?.settings?.language || "de") {
  const host = document.getElementById("settingsLanguageDropdown");
  const active = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(lang) : "de";
  const ordered = typeof getOrderedDropdownLanguages === "function"
    ? getOrderedDropdownLanguages(active)
    : [{ code: active, nativeName: active === "en" ? "English" : "Deutsch", disabled: false }];
  const soonTag = typeof getLanguageSoonLabel === "function" ? getLanguageSoonLabel(active) : "demnächst";

  const activeItem = ordered.find(item => item.code === active);
  const rowValEl = document.getElementById("settingsLanguageRowVal");
  if (rowValEl) {
    rowValEl.textContent = activeItem?.nativeName || activeItem?.label || active;
  }
  if (!host) return;

  host.innerHTML = ordered.map(item => {
    const isSel = item.code === active && !item.disabled;
    const label = escapeHtml(item.nativeName || item.label || item.code);
    const meta = item.disabled ? `<span class="settings-row-val settings-lang-soon">${escapeHtml(soonTag)}</span>` : "";
    const check = !item.disabled
      ? `<span class="settings-radio-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>`
      : "";
    return `
      <button type="button" class="settings-row settings-row-compact settings-row-btn settings-radio-row${isSel ? " active" : ""}${item.disabled ? " is-disabled" : ""}" role="option" aria-selected="${String(isSel)}" tabindex="${isSel ? 0 : -1}" data-lang-choice="${escapeHtml(item.code)}"${item.disabled ? " disabled" : ""}>
        <div class="settings-row-txt"><b>${label}</b></div>
        ${meta}${check}
      </button>
    `;
  }).join("");

  host.querySelectorAll("[data-lang-choice]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.langChoice;
      if (typeof isLanguageAvailable === "function" && !isLanguageAvailable(nextLang)) return;
      setLanguagePreference(nextLang);
    });
  });
}

const MIX_BPM_OPTION_SPECS = [
  { key: "0",   i18nKey: "space.mixBpmDefault", fallback: "Standardtempo" },
  { key: "70",  i18nKey: "space.mixBpm70",      fallback: "70 BPM (Ruhig)" },
  { key: "85",  i18nKey: "space.mixBpm85",      fallback: "85 BPM (Entspannt)" },
  { key: "95",  i18nKey: "space.mixBpm95",      fallback: "95 BPM (Mittel)" },
  { key: "110", i18nKey: "space.mixBpm110",     fallback: "110 BPM (Flott)" },
  { key: "125", i18nKey: "space.mixBpm125",     fallback: "125 BPM (Sportlich)" }
];

function renderMixCreatorDropdowns() {
  const modeSel = document.getElementById("mixModeSelect");
  const lvlSel = document.getElementById("mixLevelSelect");
  const bpmSel = document.getElementById("mixBpmSelect");
  const modeHost = document.getElementById("mixModeDropdown");
  const lvlHost = document.getElementById("mixLevelDropdown");
  const bpmHost = document.getElementById("mixBpmDropdown");
  if (!modeSel || !lvlSel || !bpmSel) return;

  const allowedModeKeys = Object.keys(MIX_MODE_CATALOG).filter(k =>
    typeof isModeAllowedInExplorerMix !== "function" || isModeAllowedInExplorerMix(k)
  );
  const chosenMode = allowedModeKeys.includes(modeSel.value) ? modeSel.value : (allowedModeKeys[0] || "cadence");
  if (modeHost) {
    const modeOptions = allowedModeKeys.map(k => ({
      key: k,
      label: getMixModeOptionLabel(k)
    }));
    renderProfileSingleDropdown({
      containerEl: modeHost,
      key: "mix-mode",
      options: modeOptions,
      selectedKey: chosenMode,
      ariaLabelledBy: "mixModeLabel",
      onSelect: (nextMode) => {
        modeSel.value = nextMode;
        populateMixCreatorControls();
      }
    });
  }

  if (lvlHost) {
    const rawLevels = MIX_MODE_CATALOG[chosenMode].levels || [];
    const levels = typeof getExplorerAllowedLevelsForMix === "function"
      ? getExplorerAllowedLevelsForMix(chosenMode, rawLevels)
      : rawLevels;
    const levelOptions = levels.map(l => ({
      key: String(l),
      label: getLevelDisplayForMix(chosenMode, l)
    }));
    const currentLvl = levelOptions.some(o => o.key === String(lvlSel.value))
      ? String(lvlSel.value)
      : (levelOptions[0]?.key || "1");
    if (lvlSel.value !== currentLvl) lvlSel.value = currentLvl;
    renderProfileSingleDropdown({
      containerEl: lvlHost,
      key: "mix-level",
      options: levelOptions,
      selectedKey: currentLvl,
      ariaLabelledBy: "mixLevelLabel",
      onSelect: (nextLevel) => {
        lvlSel.value = String(nextLevel);
        renderMixCreatorDropdowns();
      }
    });
  }

  if (bpmHost) {
    const bpmOptions = MIX_BPM_OPTION_SPECS.map(spec => {
      const localized = typeof getStaticI18nText === "function" ? getStaticI18nText(spec.i18nKey) : null;
      return { key: spec.key, label: localized || spec.fallback };
    });
    const currentBpm = bpmOptions.some(o => o.key === String(bpmSel.value)) ? String(bpmSel.value) : "0";
    if (bpmSel.value !== currentBpm) bpmSel.value = currentBpm;
    renderProfileSingleDropdown({
      containerEl: bpmHost,
      key: "mix-bpm",
      options: bpmOptions,
      selectedKey: currentBpm,
      ariaLabelledBy: "mixBpmLabel",
      onSelect: (nextBpm) => {
        bpmSel.value = String(nextBpm);
        renderMixCreatorDropdowns();
      }
    });
  }
}

function applyProfileDisplayChanges() {
  state.profileDisplayDirty = true;
  const ex = state.currentExercise;
  if (ex) {
    refreshExerciseLocalization(ex);
    if (state.currentView === "exercise") {
      renderUI();
      if (ex.isSolved && (String(ex.type || "").startsWith("interval-") || isChordMode(ex.type) || isCadenceExerciseType(ex.type) || ex.type === "rhythm-meter") && ex.targetItem) {
        const stageMain = document.getElementById("stageMainText");
        const stageFn = document.getElementById("stageFunctionText");
        if (stageMain) stageMain.textContent = ex.targetItem.roman || ex.targetItem.symbol;
        const hintRevealDesc = typeof formatExerciseHintRevealDescription === "function"
          ? formatExerciseHintRevealDescription(ex)
          : "";
        const intervalRevealDesc = !hintRevealDesc && typeof formatIntervalRevealDescription === "function"
          ? formatIntervalRevealDescription(ex)
          : "";
        if (stageFn) stageFn.textContent = hintRevealDesc || intervalRevealDesc || ex.targetItem.label;
        if (typeof renderStageIntervalVisual === "function" && renderStageIntervalVisual(ex, { mode: "reveal" })) {
          // Intervall-Visual gerendert
        } else if (typeof renderStageChordVisual === "function") {
          renderStageChordVisual(ex, { mode: "reveal" });
        }
        const targetCard = Array.isArray(ex.hiddenIndices) ? null : document.getElementById(`barCard_${ex.targetIndex}`);
        if (targetCard) {
          const romanEl = targetCard.querySelector(".bar-roman");
          const lblEl = targetCard.querySelector(".bar-label");
          if (romanEl) romanEl.textContent = ex.targetItem.displayMain || ex.targetItem.roman || ex.targetItem.symbol;
          if (lblEl) {
            lblEl.textContent = (ex.type === "chord-inversions" || ex.type === "chord-type-inversion")
              ? (ex.bars?.[ex.targetIndex]?.short || ex.targetItem.short)
              : ex.targetItem.short;
          }
        }
      }
      if (state.lastAnswerWasWrong && state.wrongAnswerData?.chosen) {
        const chosenDef = state.wrongAnswerData.chosen;
        if (typeof renderStageIntervalVisual === "function" && renderStageIntervalVisual(ex, { mode: "wrong", chosenDef })) {
          // Intervall-Visual gerendert
        } else if (typeof renderStageChordVisual === "function") {
          renderStageChordVisual(ex, { mode: "wrong", chosenDef });
        }
        renderWrongChoiceFeedbackCard(ex, chosenDef, chosenDef.key || "?", false);
      }
      state.profileDisplayDirty = false;
    }
  }
  if (state.currentView === "category-help") {
    openCategoryHelpPage(state.activeCategory, { refreshOnly: true });
  } else if (state.currentView === "freeplay" && typeof renderFreeplayView === "function") {
    renderFreeplayView();
  } else if (state.currentView === "fretboard" && typeof renderFretboardView === "function") {
    renderFretboardView();
  } else if (state.currentView === "knowledge-detail" && state.activeKnowledgeDetail) {
    if (state.activeKnowledgeDetail.kind === "article") {
      openKnowledgeArticle(state.activeKnowledgeDetail.id, { refreshOnly: true });
    } else if (state.activeKnowledgeDetail.kind === "ref") {
      openKnowledgeRef(state.activeKnowledgeDetail.key, { refreshOnly: true });
    }
  }
}

let _openProfileDropdownKey = null;
let _profileDropdownOutsideBound = false;
let _profileDropdownKeyboardBound = false;
let _profileDropdownPendingOptionFocus = null;

// Barrierefreiheit: Dropdowns werden bei jeder Änderung neu gezeichnet – Fokus auf das gleiche Element zurücksetzen
function captureProfileDropdownFocus(containerEl, key) {
  const active = typeof document !== "undefined" ? document.activeElement : null;
  if (!active || !containerEl?.contains?.(active)) return null;
  if (active.dataset?.dropdownTrigger) return { kind: "trigger" };
  if (active.dataset?.dropdownOption != null) return { kind: "option", value: active.dataset.dropdownOption };
  if (active.dataset?.dropdownRemove != null) return { kind: "trigger" };
  return { kind: "trigger" };
}

function restoreProfileDropdownFocus(containerEl, key, snapshot) {
  if (!containerEl || typeof containerEl.querySelector !== "function") return;
  const menu = containerEl.querySelector(".multi-dropdown-menu");
  const menuOpen = Boolean(menu && !menu.classList.contains("hidden"));
  const trigger = containerEl.querySelector("[data-dropdown-trigger]");
  const focusEl = (el) => {
    if (!el || typeof el.focus !== "function") return;
    try { el.focus({ preventScroll: true }); } catch (_) { el.focus(); }
  };
  if (_profileDropdownPendingOptionFocus === key) {
    _profileDropdownPendingOptionFocus = null;
    if (menuOpen) {
      const target = menu.querySelector(".multi-dropdown-option.is-selected:not(:disabled)") ||
        menu.querySelector(".multi-dropdown-option:not(:disabled)");
      if (target) {
        focusEl(target);
        return;
      }
    }
  }
  if (!snapshot) return;
  if (snapshot.kind === "option" && menuOpen) {
    const match = Array.from(menu.querySelectorAll("[data-dropdown-option]"))
      .find(el => el.dataset.dropdownOption === snapshot.value && !el.disabled);
    if (match) {
      focusEl(match);
      return;
    }
  }
  focusEl(trigger);
}

// Per Tastatur geöffnet (click ohne Mauszeiger, detail = 0) → nach dem Neuzeichnen in die Liste springen
function markProfileDropdownKeyboardOpen(e, key, opening) {
  _profileDropdownPendingOptionFocus = opening && e && e.detail === 0 ? key : null;
}

function bindProfileDropdownKeyboard() {
  if (_profileDropdownKeyboardBound || typeof document === "undefined" || typeof document.addEventListener !== "function") {
    return;
  }
  _profileDropdownKeyboardBound = true;
  document.addEventListener("keydown", (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== "function") return;
    const wrap = target.closest(".multi-dropdown-wrap");
    if (!wrap || !wrap.closest("[data-profile-dropdown-host]")) return;
    const trigger = wrap.querySelector("[data-dropdown-trigger]");
    const menu = wrap.querySelector(".multi-dropdown-menu");
    if (!trigger || !menu) return;
    const isOpen = !menu.classList.contains("hidden");
    const opts = Array.from(menu.querySelectorAll(".multi-dropdown-option:not(:disabled)"));

    if (e.key === "Escape") {
      if (!isOpen) return;
      e.preventDefault();
      e.stopPropagation();
      trigger.click();
      return;
    }

    if (target === trigger) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      if (!isOpen) {
        _profileDropdownPendingOptionFocus = trigger.dataset.dropdownTrigger;
        trigger.click();
        return;
      }
      (e.key === "ArrowUp" ? opts[opts.length - 1] : opts[0])?.focus();
      return;
    }

    const current = target.closest(".multi-dropdown-option");
    if (!current || !menu.contains(current)) return;
    const idx = opts.indexOf(current);
    let next = null;
    if (e.key === "ArrowDown") next = opts[Math.min(opts.length - 1, idx + 1)];
    else if (e.key === "ArrowUp") next = idx <= 0 ? trigger : opts[idx - 1];
    else if (e.key === "Home") next = opts[0];
    else if (e.key === "End") next = opts[opts.length - 1];
    else return;
    e.preventDefault();
    next?.focus();
  }, true);
}

function bindProfileDropdownOutsideCloser() {
  if (_profileDropdownOutsideBound || typeof document === "undefined" || typeof document.addEventListener !== "function") {
    return;
  }
  _profileDropdownOutsideBound = true;
  document.addEventListener("click", (e) => {
    if (!_openProfileDropdownKey) return;
    const host = typeof e?.target?.closest === "function"
      ? e.target.closest("[data-profile-dropdown-host]")
      : null;
    if (!host || host.dataset?.profileDropdownHost !== _openProfileDropdownKey) {
      const prevKey = _openProfileDropdownKey;
      _openProfileDropdownKey = null;
      if (prevKey === "settings-language") {
        if (typeof renderSettingsLanguageDropdown === "function") renderSettingsLanguageDropdown();
      } else if (prevKey === "settings-midi-device") {
        if (typeof renderMidiDeviceDropdown === "function") renderMidiDeviceDropdown();
      } else if (prevKey === "category-progress-reset") {
        if (typeof renderCategoryProgressResetDropdown === "function") renderCategoryProgressResetDropdown();
      } else if (isFieldDropdownKey(prevKey)) {
        renderFieldDropdowns();
      } else {
        renderProfileAccountView();
      }
    }
  });
}

function buildDropdownChevronSVG() {
  return `<svg class="multi-dropdown-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
}

function formatMultiDropdownSummary(selectedItems, placeholderText) {
  if (!selectedItems || selectedItems.length === 0) {
    return { text: placeholderText, isPlaceholder: true };
  }
  if (selectedItems.length <= 2) {
    return { text: selectedItems.map(it => it.label).join(", "), isPlaceholder: false };
  }
  return {
    text: `${selectedItems[0].label}, ${selectedItems[1].label} (+${selectedItems.length - 2})`,
    isPlaceholder: false
  };
}

function renderProfileMultiDropdown({
  containerEl,
  key,
  options,
  selectedKeys,
  placeholderText,
  emptyTagsText,
  resetOption = null,
  onToggle,
  onReset = null
}) {
  if (!containerEl || typeof document === "undefined") return;
  bindProfileDropdownOutsideCloser();
  bindProfileDropdownKeyboard();
  const focusSnapshot = captureProfileDropdownFocus(containerEl, key);
  containerEl.dataset.profileDropdownHost = key;
  containerEl.innerHTML = "";

  const isOpen = _openProfileDropdownKey === key;
  const selectedSet = new Set(selectedKeys || []);
  const selectedOptions = options.filter(opt => selectedSet.has(opt.key));
  const summaryInfo = formatMultiDropdownSummary(selectedOptions, placeholderText);

  if (typeof document.createElement !== "function") return;

  const wrap = document.createElement("div");
  wrap.className = "multi-dropdown-wrap";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = `account-select multi-dropdown-trigger${isOpen ? " is-open" : ""}`;
  trigger.dataset.dropdownTrigger = key;
  trigger.setAttribute?.("aria-haspopup", "listbox");
  trigger.setAttribute?.("aria-expanded", String(isOpen));
  const badgeHtml = selectedOptions.length > 0
    ? `<span class="multi-dropdown-count" title="${escapeHtml(tf("{n} ausgewählt", "{n} selected", { n: selectedOptions.length }))}">${selectedOptions.length}</span>`
    : "";
  trigger.innerHTML = `<span class="multi-dropdown-summary${summaryInfo.isPlaceholder ? " is-placeholder" : ""}">${escapeHtml(summaryInfo.text)}</span><span class="multi-dropdown-meta">${badgeHtml}${buildDropdownChevronSVG()}</span>`;
  trigger.addEventListener("click", (e) => {
    e?.stopPropagation?.();
    _openProfileDropdownKey = isOpen ? null : key;
    markProfileDropdownKeyboardOpen(e, key, !isOpen);
    renderProfileAccountView();
  });
  wrap.appendChild(trigger);

  const menu = document.createElement("div");
  menu.className = `multi-dropdown-menu${isOpen ? "" : " hidden"}`;
  menu.setAttribute?.("role", "listbox");
  menu.setAttribute?.("aria-multiselectable", "true");

  if (resetOption && typeof onReset === "function") {
    const isResetActive = Boolean(resetOption.isActive);
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = `multi-dropdown-option multi-dropdown-option-divider${isResetActive ? " is-selected" : ""}`;
    resetBtn.dataset.dropdownOption = resetOption.key;
    resetBtn.setAttribute?.("role", "option");
    resetBtn.setAttribute?.("tabindex", "-1");
    resetBtn.setAttribute?.("aria-selected", String(isResetActive));
    resetBtn.innerHTML = `<span class="multi-dropdown-check" aria-hidden="true">${isResetActive ? "✓" : ""}</span><span class="multi-dropdown-opt-text"><span>${escapeHtml(resetOption.label)}</span></span>`;
    resetBtn.addEventListener("click", (e) => {
      e?.stopPropagation?.();
      onReset();
    });
    menu.appendChild(resetBtn);
  }

  options.forEach(opt => {
    const isSel = selectedSet.has(opt.key);
    const optBtn = document.createElement("button");
    optBtn.type = "button";
    optBtn.className = `multi-dropdown-option${isSel ? " is-selected" : ""}`;
    optBtn.dataset.dropdownOption = opt.key;
    optBtn.setAttribute?.("role", "option");
    optBtn.setAttribute?.("tabindex", "-1");
    optBtn.setAttribute?.("aria-selected", String(isSel));
    const hintHtml = opt.hint ? `<span class="multi-dropdown-opt-hint">${escapeHtml(opt.hint)}</span>` : "";
    optBtn.innerHTML = `<span class="multi-dropdown-check" aria-hidden="true">${isSel ? "✓" : ""}</span><span class="multi-dropdown-opt-text"><span>${escapeHtml(opt.label)}</span>${hintHtml}</span>`;
    optBtn.addEventListener("click", (e) => {
      e?.stopPropagation?.();
      onToggle(opt.key);
    });
    menu.appendChild(optBtn);
  });

  wrap.appendChild(menu);
  containerEl.appendChild(wrap);

  const tagsRow = document.createElement("div");
  tagsRow.className = "multi-selected-tags";
  if (selectedOptions.length === 0) {
    const emptyEl = document.createElement("span");
    emptyEl.className = "multi-empty-note";
    emptyEl.textContent = emptyTagsText;
    tagsRow.appendChild(emptyEl);
  } else {
    selectedOptions.forEach(opt => {
      if (opt.fixed) {
        const fixedEl = document.createElement("span");
        fixedEl.className = "multi-selected-tag is-fixed";
        fixedEl.dataset.selectedBadge = opt.key;
        fixedEl.textContent = opt.label;
        tagsRow.appendChild(fixedEl);
        return;
      }
      const chipBtn = document.createElement("button");
      chipBtn.type = "button";
      chipBtn.className = "multi-selected-tag";
      chipBtn.dataset.dropdownRemove = opt.key;
      chipBtn.setAttribute?.("aria-label", tf("{item} entfernen", "Remove {item}", { item: opt.label }));
      chipBtn.innerHTML = `<span>${escapeHtml(opt.label)}</span><span class="multi-selected-remove" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg></span>`;
      chipBtn.addEventListener("click", (e) => {
        e?.stopPropagation?.();
        onToggle(opt.key);
      });
      tagsRow.appendChild(chipBtn);
    });
  }
  containerEl.appendChild(tagsRow);
  restoreProfileDropdownFocus(containerEl, key, focusSnapshot);
}

const PROFILE_EDIT_DROPDOWN_KEYS = new Set([
  "profile-role",
  "instruments",
  "focus",
  "profile-title"
]);
// Leeres Profil ohne Übung: „Profil bearbeiten“ im Konto hervorheben (früher klappte das Formular automatisch auf)
function shouldAutoOpenProfileEdit(profile) {
  if (!profile || typeof profile !== "object") return false;
  return !String(profile.name || "").trim() && profile.hasPracticed === false;
}

// ---------- Konto-Blatt (#accountSheetBackdrop) ----------
// Ein Fenster für alles, was früher in den Konto-Karten aufklappte: Profil bearbeiten, Meilenstein-Sammlung,
// Prüfungsverlauf, neuer Mix und Farb-Editor. Die Inhalte bleiben dauerhaft im DOM (IDs unverändert),
// sichtbar ist nur das Panel der geöffneten Art.
const ACCOUNT_SHEET_KINDS = ["profile", "achievements", "day", "exams", "mix", "theme", "privacy"];
// Titel des Blatts = bereits übersetzter Text aus dem Konto (keine eigenen Übersetzungen nötig)
const ACCOUNT_SHEET_TITLE_SOURCES = {
  profile: "#spaceProfileEditBtn span",
  achievements: "#spaceAchievementsHeading",
  exams: "#spaceExamHistoryHeading",
  mix: "#mixNewRowTitle",
  theme: "#spaceThemesHeading",
  privacy: "#spaceBackupHeading"
};
let _accountSheetKind = null;

function getAccountSheetKind() {
  return _accountSheetKind;
}

function openAccountSheet(kind) {
  if (!ACCOUNT_SHEET_KINDS.includes(kind)) return;
  const backdrop = document.getElementById("accountSheetBackdrop");
  if (!backdrop) return;
  const alreadyOpen = getOpenModalName() === "accountSheet";
  _accountSheetKind = kind;
  backdrop.dataset.sheet = kind;
  backdrop.querySelectorAll("[data-account-sheet-panel]").forEach(panel => {
    panel.classList.toggle("hidden", panel.dataset.accountSheetPanel !== kind);
  });
  const headingEl = document.getElementById("accountSheetHeading");
  if (kind === "day") {
    if (headingEl) headingEl.textContent = tr("Tages-Überblick", "Day Overview");
  } else {
    const titleSrc = document.querySelector(ACCOUNT_SHEET_TITLE_SOURCES[kind]);
    if (headingEl) headingEl.textContent = String(titleSrc?.textContent || "").trim();
  }

  if (kind === "profile") {
    renderProfileAccountView({ keepMascot: true });
  } else if (kind === "achievements" && typeof renderSpaceAchievementsCollection === "function") {
    renderSpaceAchievementsCollection();
  } else if (kind === "day" && typeof renderPracticeDaySheet === "function") {
    renderPracticeDaySheet();
  } else if (kind === "exams" && typeof renderExamHistoryCard === "function") {
    renderExamHistoryCard();
  } else if (kind === "mix") {
    populateMixCreatorControls();
    if (typeof renderMixBuilderSheet === "function") renderMixBuilderSheet();
  }

  if (!alreadyOpen) {
    setModalVisibility("accountSheet");
    pushAppHistory("accountSheet");
  }
  // Erst nach dem Einblenden zurückscrollen (ausgeblendet merkt sich der Browser die alte Position)
  const body = backdrop.querySelector(".account-sheet-body");
  if (body) body.scrollTop = 0;
}

function closeAccountSheet() {
  if (getOpenModalName() === "accountSheet") closeActiveModal();
}

// Vor einem Ansichtswechsel aus dem Blatt heraus: ohne history.back (der Rücksprung käme sonst erst nach dem Wechsel an)
function dismissAccountSheetForNavigation() {
  if (getOpenModalName() !== "accountSheet") return;
  setModalVisibility(null);
  replaceAppHistory(null);
}

// Läuft bei jedem Schließen (✕, Escape, Außenklick, „Zurück“) aus setModalVisibility
function handleAccountSheetHidden() {
  if (!_accountSheetKind) return;
  const kind = _accountSheetKind;
  _accountSheetKind = null;
  if (state.customThemeEditor?.open) {
    closeCustomThemeEditor(true);
  }
  closeFieldDropdown();
  const openKey = String(_openProfileDropdownKey || "");
  if (openKey && (PROFILE_EDIT_DROPDOWN_KEYS.has(openKey) || openKey.startsWith("mix-"))) {
    _openProfileDropdownKey = null;
    if (kind === "profile") renderProfileAccountView({ keepMascot: true });
    else renderMixCreatorDropdowns();
  }
  if (state.examHistoryClearArmed) {
    state.examHistoryClearArmed = false;
    if (typeof renderExamHistoryCard === "function") renderExamHistoryCard();
  }
}

function initAccountSheet() {
  const backdrop = document.getElementById("accountSheetBackdrop");
  if (!backdrop) return;
  document.getElementById("closeAccountSheetBtn")?.addEventListener("click", closeAccountSheet);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target?.closest?.("[data-account-sheet-close]")) closeAccountSheet();
  });
  // Auslöser im Konto (auch nachträglich gerenderte wie „Sammlung anzeigen“)
  document.getElementById("viewSpace")?.addEventListener("click", (e) => {
    const trigger = e.target?.closest?.("[data-account-sheet-open]");
    if (trigger) openAccountSheet(trigger.dataset.accountSheetOpen);
  });
}

// Kategorie-Kachel wie auf der Startseite (gleiches Symbol & gleiche Farbe), für Mixe und Prüfungen
function getAccountCategoryTileHtml(categoryKey) {
  const key = /^[a-z-]+$/.test(String(categoryKey || "")) ? categoryKey : "";
  const src = key ? document.querySelector(`[data-open-category="${key}"] .cat-icon-box`) : null;
  if (src) {
    const clone = src.cloneNode(true);
    clone.classList.add("account-row-tile");
    clone.setAttribute("aria-hidden", "true");
    return clone.outerHTML;
  }
  return `<span class="account-row-tile tile-neutral" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="7" cy="17" r="3"/><circle cx="17" cy="14" r="3"/><path d="M9 17V6l11-3v11h-1.6V5.2L10.6 7.4V17z"/></svg></span>`;
}

const ACCOUNT_ROW_CHEVRON_SVG = `<svg class="account-row-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;

function renderProfileAccountView(options = {}) {
  const p = state.profile || createDefaultProfile();
  if (!options.keepMascot) {
    rotateMascotSlot("spaceMascotSvg", "idle", { slot: "space", forceRotate: true });
  }
  document.getElementById("spaceProfileEditBtn")?.classList.toggle("is-suggested", shouldAutoOpenProfileEdit(p));
  renderProfileRescueHint();

  const titleEl = document.getElementById("spaceGreetingTitle");
  const subEl = document.getElementById("spaceGreetingSub");
  const focusKeys = getResolvedProfileFocuses(p);
  const focusDefs = focusKeys.map(getLocalizedProfileFocus);

  if (titleEl) {
    titleEl.textContent = p.name
      ? tf("Hallo, {name}!", "Hi, {name}!", { name: p.name })
      : tr("Dein Musiker-Profil", "Your Musician Profile");
  }
  if (subEl) {
    const roleDef = typeof getLocalizedProfileRole === "function"
      ? getLocalizedProfileRole(p.role)
      : (PROFILE_ROLE_OPTIONS[p.role] || PROFILE_ROLE_OPTIONS[PROFILE_ROLE_DEFAULT]);
    const instText = p.instruments && p.instruments.length > 0
      ? p.instruments.map(getLocalizedProfileInstrumentLabel).join(" • ")
      : tr("Kein Instrument gewählt", "No instrument selected");
    const focusSummary = focusDefs.length === 1
      ? focusDefs[0].hint
      : focusDefs.map(d => d.label).join(" • ");
    subEl.textContent = `${roleDef.label} • ${instText} — ${focusSummary}`;
  }

  const nameInput = document.getElementById("profileNameInput");
  if (nameInput && nameInput.value !== p.name) {
    nameInput.value = p.name;
  }

  const roleWrap = document.getElementById("profileRoleDropdown");
  if (roleWrap) {
    const activeRole = Object.prototype.hasOwnProperty.call(PROFILE_ROLE_OPTIONS, p.role)
      ? p.role
      : PROFILE_ROLE_DEFAULT;
    const roleOptions = Object.values(PROFILE_ROLE_OPTIONS).map(opt => {
      const def = typeof getLocalizedProfileRole === "function" ? getLocalizedProfileRole(opt.key) : opt;
      return {
        key: opt.key,
        label: def.label,
        hint: def.hint
      };
    });
    renderProfileSingleDropdown({
      containerEl: roleWrap,
      key: "profile-role",
      options: roleOptions,
      selectedKey: activeRole,
      ariaLabelledBy: "profileRoleLabel",
      onSelect: (nextRole) => {
        if (!Object.prototype.hasOwnProperty.call(PROFILE_ROLE_OPTIONS, nextRole)) return;
        state.profile.role = nextRole;
        saveUserProfile(state.profile);
        if (typeof syncHomeworkRoleCopy === "function") syncHomeworkRoleCopy();
        renderProfileAccountView();
        renderHomeProfileGreeting();
      }
    });
  }

  const instWrap = document.getElementById("profileInstrumentsGroup");
  if (instWrap) {
    const activeInsts = p.instruments || [];
    const instOptions = PROFILE_INSTRUMENT_OPTIONS.map(inst => ({
      key: inst,
      label: getLocalizedProfileInstrumentLabel(inst)
    }));
    renderProfileMultiDropdown({
      containerEl: instWrap,
      key: "instruments",
      options: instOptions,
      selectedKeys: activeInsts,
      placeholderText: tr("Kein Instrument", "No instrument"),
      emptyTagsText: tr("Kein Instrument gewählt", "No instrument selected"),
      resetOption: {
        key: "none",
        label: tr("Kein Instrument", "No instrument"),
        isActive: activeInsts.length === 0
      },
      onReset: () => {
        state.profile.instruments = [];
        saveUserProfile(state.profile);
        renderProfileAccountView();
        renderHomeProfileGreeting();
        renderWelcomeProfileStep();
      },
      onToggle: (inst) => {
        const set = new Set(state.profile.instruments || []);
        if (set.has(inst)) set.delete(inst);
        else set.add(inst);
        state.profile.instruments = PROFILE_INSTRUMENT_OPTIONS.filter(i => set.has(i));
        saveUserProfile(state.profile);
        renderProfileAccountView();
        renderHomeProfileGreeting();
        renderWelcomeProfileStep();
      }
    });
  }

  const focusWrap = document.getElementById("profileFocusGroup");
  const focusSuggRow = document.getElementById("spaceFocusSuggestionRow");
  if (focusWrap) {
    const focusOptions = Object.values(PROFILE_FOCUS_OPTIONS).map(opt => {
      const def = getLocalizedProfileFocus(opt.key);
      return {
        key: opt.key,
        label: def.label,
        hint: def.hint,
        fixed: opt.key === "allround"
      };
    });
    renderProfileMultiDropdown({
      containerEl: focusWrap,
      key: "focus",
      options: focusOptions,
      selectedKeys: focusKeys,
      placeholderText: tr("Auswählen …", "Choose …"),
      emptyTagsText: getLocalizedProfileFocus("allround").label,
      onToggle: (focusKey) => {
        const nextList = toggleProfileFocusValue(getResolvedProfileFocuses(state.profile), focusKey);
        state.profile.focuses = nextList;
        state.profile.focus = nextList[0] || "allround";
        saveUserProfile(state.profile);
        renderProfileAccountView();
        renderHomeProfileGreeting();
      }
    });
  }
  if (focusSuggRow) {
    const specificDefs = focusKeys.filter(k => k !== "allround").map(getLocalizedProfileFocus);
    if (specificDefs.length > 0) {
      focusSuggRow.classList.remove("hidden");
      const primaryDef = specificDefs[0];
      const hintSummary = specificDefs.length === 1
        ? primaryDef.hint
        : specificDefs.map(d => d.label).join(" • ");
      focusSuggRow.innerHTML = `
        <span>${tf("Empfehlung: {hint}", "Suggested: {hint}", { hint: hintSummary })}</span>
        <div class="account-focus-actions">
          ${specificDefs.map((def, idx) => `
            <button type="button" ${idx === 0 ? 'id="launchFocusSuggestionBtn"' : ""} class="btn-tool" data-launch-focus-mode="${escapeHtml(def.mode)}">
              ${escapeHtml(specificDefs.length > 1 ? `${def.label} ▶` : tr("Jetzt üben ▶", "Practice Now ▶"))}
            </button>
          `).join("")}
        </div>
      `;
      focusSuggRow.querySelectorAll("[data-launch-focus-mode]").forEach(btn => {
        btn.addEventListener("click", () => {
          applyModeAndLevelFromConfig({ mode: btn.dataset.launchFocusMode, level: 1, melodyRange: "do-fa" });
          state.exerciseReturnView = "space";
          switchView("exercise");
        });
      });
    } else {
      focusSuggRow.classList.add("hidden");
      focusSuggRow.innerHTML = "";
    }
  }

  document.querySelectorAll("[data-notation]").forEach(btn => {
    const active = btn.dataset.notation === p.notation;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-interval-notation]").forEach(btn => {
    const active = btn.dataset.intervalNotation === (p.intervalNotation === "intl" ? "intl" : "de");
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  if (typeof syncIntervalHelpSettingsUI === "function") syncIntervalHelpSettingsUI();
  if (typeof syncExerciseHintsSettingsUI === "function") syncExerciseHintsSettingsUI();
  document.querySelectorAll("[data-solfege-labels]").forEach(btn => {
    const active = btn.dataset.solfegeLabels === p.solfegeLabels;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  if (typeof syncHarmonyLabelsSettingsUI === "function") syncHarmonyLabelsSettingsUI();
  syncLanguageControls(state.settings.language);

  renderExamHistoryCard();
  if (typeof renderProfileTitleSelector === "function") renderProfileTitleSelector();
  if (typeof renderSpaceAchievementsCard === "function") renderSpaceAchievementsCard();
  if (typeof renderSpaceOverviewCard === "function") renderSpaceOverviewCard();
  if (typeof renderSpaceLearningPathSection === "function") renderSpaceLearningPathSection();
  if (typeof syncProgressHintsSettingsUI === "function") syncProgressHintsSettingsUI();
  renderPracticeStatsSettings();
  if (typeof syncCategoryDetailsUI === "function") syncCategoryDetailsUI();
  renderProfileMixes();
  renderMixCreatorDropdowns();
  renderCustomThemeSection();
  if (typeof syncHomeworkRoleCopy === "function") syncHomeworkRoleCopy();
}

// Startvorlage für einen leeren Theme-Platz: passend zum aktiven Theme UND zum gerade sichtbaren Hell/Dunkel-Modus.
// Sonst würde die Live-Vorschau eine helle Vorlage über ein dunkles Theme legen und die App sprünge auf hell,
// während in den Einstellungen weiter „Dunkel“ aktiv ist.
function getCustomThemeStartTemplateKey() {
  const theme = state.settings.theme;
  if (theme === "metal") return "metal-dark";
  const customEntry = typeof getCustomThemeEntry === "function" ? getCustomThemeEntry(theme) : null;
  const isDark = customEntry
    ? Boolean(customEntry.isDark)
    : (theme === "mitternacht" || theme === "klangkosmos" || resolveEffectiveAppearance(state.settings.appearance) === "dark");
  const base = ["morgentau", "abenddaemmerung", "ambient"].includes(theme) ? theme : "waldlichtung";
  return `${base}-${isDark ? "dark" : "light"}`;
}

function getThemeEditorTemplateColors(templateKey) {
  const tpl = CUSTOM_THEME_TEMPLATES[templateKey] || CUSTOM_THEME_TEMPLATES["waldlichtung-light"];
  return sanitizeCustomThemeColors(tpl);
}

function getCustomThemeSlotLabel(slotIndex) {
  return tf("Platz {n}", "Slot {n}", { n: (Number(slotIndex) || 0) + 1 });
}

// Nur wenn dauerhafter Browser-Speicher fehlt (im Farb-Editor); sonst ist alles wie gewohnt lokal gesichert
function renderCustomThemeStorageHint() {
  const el = document.getElementById("customThemeStorageHint");
  if (!el) return;
  const writable = isCustomThemeStorageWritable();
  el.classList.toggle("hidden", writable);
  el.textContent = writable
    ? ""
    : tr(
        "Hinweis: Dauerhafter Browser-Speicher ist hier eingeschränkt – deine 3 Themes gelten für diese Sitzung (über .json unten sicherbar).",
        "Note: Persistent browser storage is restricted here — your 3 custom themes stay active for this session (back up via .json below)."
      );
}

// Drei Plätze als gleich große Kacheln: belegt = Farbtupfer + Name (Antippen bearbeitet), frei = „+“
function renderCustomThemeSlots() {
  const listEl = document.getElementById("spaceCustomThemeSlots");
  if (!listEl) return;

  const slots = Array.isArray(state.profile?.customThemes) ? state.profile.customThemes : [null, null, null];
  const activeTheme = state.settings.theme;

  listEl.innerHTML = CUSTOM_THEME_SLOT_IDS.map((slotId, idx) => {
    const entry = slots[idx];
    const slotBadge = getCustomThemeSlotLabel(idx);
    if (!entry) {
      const aria = `${slotBadge}: ${tr("Freier Speicherplatz", "Empty Save Slot")} – ${tr("+ Gestalten", "+ Design")}`;
      return `
        <button type="button" class="custom-theme-tile is-empty" data-edit-custom-slot="${idx}" aria-label="${escapeHtml(aria)}">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          <span class="custom-theme-tile-meta">${escapeHtml(slotBadge)}</span>
        </button>
      `;
    }

    const isActive = activeTheme === entry.id;
    const sw = (entry.paletteMeta?.swatches || [entry.colors.bgBase, entry.colors.sage, entry.colors.peach, entry.colors.lilac]).slice(0, 3);
    const meta = isActive ? `${slotBadge} · ${tr("Aktiv", "Active")}` : slotBadge;
    return `
      <button type="button" class="custom-theme-tile is-filled${isActive ? " is-active" : ""}" data-edit-custom-slot="${idx}" aria-label="${escapeHtml(`${tr("Theme bearbeiten", "Edit theme")}: ${entry.name} (${meta})`)}">
        <span class="custom-theme-tile-swatches" aria-hidden="true">
          ${sw.map(col => `<span class="swatch-dot swatch-dot-checker"><span class="swatch-dot-fill" style="background:${escapeHtml(col)};"></span></span>`).join("")}
        </span>
        <span class="custom-theme-tile-text">
          <span class="custom-theme-tile-name">${escapeHtml(entry.name)}</span>
          <span class="custom-theme-tile-meta">${escapeHtml(meta)}</span>
        </span>
      </button>
    `;
  }).join("");

  listEl.querySelectorAll("[data-edit-custom-slot]").forEach(btn => {
    btn.addEventListener("click", () => {
      openCustomThemeEditor(parseInt(btn.dataset.editCustomSlot, 10) || 0);
    });
  });
}

function renderSettingsCustomThemes() {
  const wrap = document.getElementById("settingsCustomThemeList");
  const outerWrap = document.getElementById("settingsCustomThemeWrap");
  if (!wrap) return;
  const slots = Array.isArray(state.profile?.customThemes) ? state.profile.customThemes : [];
  const saved = slots.filter(Boolean);
  if (saved.length === 0) {
    wrap.classList.add("hidden");
    outerWrap?.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  outerWrap?.classList.remove("hidden");
  const activeTheme = state.settings.theme;
  wrap.innerHTML = saved.map(entry => {
    const isSel = activeTheme === entry.id;
    const sw = entry.paletteMeta?.swatches || [entry.colors.bgBase, entry.colors.sage, entry.colors.peach, entry.colors.lilac];
    return `
      <button class="theme-preview-item settings-theme-card ${isSel ? "active" : ""}" type="button" data-theme-choice="${escapeHtml(entry.id)}" aria-pressed="${String(isSel)}">
        <div class="settings-theme-top">
          <div class="theme-swatches">
            ${sw.map((col, sIdx) => `<span class="swatch-dot swatch-dot-checker"><span class="swatch-dot-fill" data-swatch="${sIdx}" style="background:${escapeHtml(col)};"></span></span>`).join("")}
          </div>
          <span class="settings-theme-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>
        </div>
        <div class="theme-info">
          <span class="theme-name">${escapeHtml(entry.name)}</span>
          <span class="theme-status">${isSel ? tr("Aktiv", "Active") : escapeHtml(getCustomThemeSlotLabel(entry.slotIndex))}</span>
        </div>
      </button>
    `;
  }).join("");

  wrap.querySelectorAll("[data-theme-choice]").forEach(btn => {
    btn.addEventListener("click", () => setThemePreference(btn.dataset.themeChoice));
  });
}

function applyCustomThemeDraftPreview() {
  const ed = state.customThemeEditor;
  if (!ed?.open || !ed.livePreview) return;
  const built = buildDerivedCustomThemeVars(ed.colors);
  applyCustomThemeCssVars(built);
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.setAttribute("data-theme", CUSTOM_THEME_SLOT_IDS[ed.slotIndex] || "custom_1");
    document.documentElement.setAttribute("data-appearance", built.isDark ? "dark" : "light");
  }
  const metaEl = typeof document !== "undefined" ? document.getElementById("metaThemeColor") : null;
  if (metaEl && built.metaBg) {
    metaEl.setAttribute("content", built.metaBg);
  }
}

function renderCustomThemeMiniPreview() {
  const wrap = document.getElementById("customThemeMiniPreview");
  if (!wrap) return;
  const ed = state.customThemeEditor;
  const built = buildDerivedCustomThemeVars(ed.colors);
  const v = built.cssVars;
  const previewName = (ed.name || "").trim() || tr("Vorschau", "Preview", { fr: "Aperçu", it: "Anteprima", da: "Forhåndsvisning", no: "Forhåndsvisning", tr: "Önizleme", ar: "معاينة" });

  wrap.style.backgroundColor = v["--bg-base"];
  wrap.style.borderColor = v["--border-strong"];

  wrap.innerHTML = `
    <div class="theme-mini-card" style="background:${escapeHtml(v["--surface-white"])};border:1px solid ${escapeHtml(v["--border-soft"])};">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
        <strong style="font-size:0.8rem;color:${escapeHtml(v["--raccoon-dark"])};">${escapeHtml(previewName)}</strong>
        <span style="font-size:0.68rem;color:${escapeHtml(v["--raccoon-mid"])};">${tr("Live-Vorschau", "Live Preview", { fr: "Aperçu en direct", it: "Anteprima dal vivo", da: "Forhåndsvisning i realtid", no: "Forhåndsvisning i sanntid", tr: "Canlı önizleme", ar: "معاينة مباشرة" })}</span>
      </div>
      <div class="theme-mini-badges">
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--sage"])};color:${escapeHtml(v["--sage-strong"])};">${tr("Tonika / Salbei", "Tonic / Sage")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--peach"])};color:${escapeHtml(v["--peach-strong"])};">${tr("Dominante", "Dominant")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--lilac"])};color:${escapeHtml(v["--lilac-strong"])};">${tr("Moll / Klang", "Minor / Color")}</span>
      </div>
      <div class="theme-mini-badges">
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--surface-warm"])};color:${escapeHtml(v["--status-ok-text"])};border:1px solid ${escapeHtml(v["--status-ok"])};">✓ ${tr("OK", "OK")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--surface-warm"])};color:${escapeHtml(v["--status-warn-text"])};border:1px solid ${escapeHtml(v["--status-warn"])};">! ${tr("Warnung", "Warn")}</span>
        <span class="theme-mini-pill" style="background:${escapeHtml(v["--surface-warm"])};color:${escapeHtml(v["--status-err-text"])};border:1px solid ${escapeHtml(v["--status-err"])};">✕ ${tr("Fehler", "Err")}</span>
      </div>
    </div>
  `;
  renderCustomThemeContrastReport(built.contrastReport);
}

// Kontrastverhältnis in Landesschreibweise, z. B. „4,5:1“
function formatContrastRatioLabel(ratio) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const num = (Math.floor(Math.max(1, Number(ratio) || 1) * 10) / 10).toFixed(1);
  return `${["en", "ur", "ar", "ja", "ko"].includes(lang) ? num : num.replace(".", ",")}:1`;
}

// Lesbarkeit im Farb-Editor: Haupttext (gewählte Farbe), Nebentext & Statustexte (automatisch geschützt)
function renderCustomThemeContrastReport(report) {
  const wrap = document.getElementById("customThemeContrastReport");
  if (!wrap) return;
  if (!report) {
    wrap.innerHTML = "";
    return;
  }
  const minRatio = typeof CUSTOM_THEME_MIN_TEXT_CONTRAST === "number" ? CUSTOM_THEME_MIN_TEXT_CONTRAST : 4.5;
  const stateText = {
    ok: tr("gut lesbar", "easy to read", {
      fr: "bien lisible", es: "fácil de leer", it: "ben leggibile", nl: "goed leesbaar", da: "godt læsbar", no: "godt lesbar", pl: "dobrze czytelny", cs: "dobře čitelné",
      tr: "kolay okunur", uk: "добре читається", ur: "واضح", ar: "سهل القراءة", sv: "lätt att läsa", el: "ευανάγνωστο", fi: "helppolukuinen", pt: "fácil de ler", ja: "読みやすい", ko: "잘 보여요", hu: "jól olvasható"
    }),
    adjusted: tr("angepasst", "adjusted", {
      fr: "ajusté", es: "ajustado", it: "regolato", nl: "aangepast", da: "tilpasset", no: "tilpasset", pl: "dopasowany", cs: "upraveno",
      tr: "ayarlandı", uk: "скориговано", ur: "درست کیا گیا", ar: "معدّل", sv: "anpassad", el: "προσαρμοσμένο", fi: "mukautettu", pt: "ajustado", ja: "自動調整", ko: "조정됨", hu: "igazítva"
    }),
    low: tr("schwer lesbar", "hard to read", {
      fr: "peu lisible", es: "difícil de leer", it: "poco leggibile", nl: "moeilijk leesbaar", da: "svært at læse", no: "vanskelig å lese", pl: "słabo czytelny", cs: "špatně čitelné",
      tr: "zor okunur", uk: "важко читати", ur: "پڑھنا مشکل", ar: "صعب القراءة", sv: "svår att läsa", el: "δυσανάγνωστο", fi: "vaikealukuinen", pt: "difícil de ler", ja: "読みにくい", ko: "잘 안 보여요", hu: "nehezen olvasható"
    })
  };
  const rows = [
    {
      label: tr("Haupttext", "Main text", {
        fr: "Texte principal", es: "Texto principal", it: "Testo principale", nl: "Hoofdtekst", da: "Hovedtekst", no: "Hovedtekst", pl: "Tekst główny", cs: "Hlavní text",
        tr: "Ana metin", uk: "Основний текст", ur: "مرکزی متن", ar: "النص الرئيسي", sv: "Huvudtext", el: "Κύριο κείμενο", fi: "Pääteksti", pt: "Texto principal", ja: "本文", ko: "본문", hu: "Fő szöveg"
      }),
      part: report.mainText
    },
    { label: tr("Nebentext", "Secondary text"), part: report.secondaryText },
    {
      label: tr("Statustexte", "Status text", {
        fr: "Textes d’état", es: "Textos de estado", it: "Testi di stato", nl: "Statusteksten", da: "Statustekster", no: "Statustekster", pl: "Teksty statusu", cs: "Stavové texty",
        tr: "Durum metinleri", uk: "Тексти стану", ur: "حالت کے متن", ar: "نصوص الحالة", sv: "Statustexter", el: "Κείμενα κατάστασης", fi: "Tilatekstit", pt: "Textos de status", ja: "状態の文字", ko: "상태 표시", hu: "Állapotszövegek"
      }),
      part: report.statusText
    }
  ].map(row => {
    const ratio = Number(row.part?.ratio) || 1;
    const state = ratio < minRatio ? "low" : (row.part?.adjusted ? "adjusted" : "ok");
    return { ...row, ratio, state };
  });
  const anyAdjusted = rows.some(r => r.state === "adjusted");
  const mainLow = rows[0].state === "low";
  const notes = [];
  if (mainLow) {
    notes.push(tr(
      "Der Haupttext hebt sich kaum vom Hintergrund ab – wähle eine dunklere oder hellere Farbe.",
      "Main text barely stands out from the background – pick a darker or lighter color.",
      {
        fr: "Le texte principal se distingue à peine du fond – choisis une couleur plus foncée ou plus claire.",
        es: "El texto principal apenas se distingue del fondo: elige un color más oscuro o más claro.",
        it: "Il testo principale si distingue appena dallo sfondo: scegli un colore più scuro o più chiaro.", nl: "De hoofdtekst steekt nauwelijks af tegen de achtergrond – kies een donkerdere of lichtere kleur.",
        da: "Hovedteksten skiller sig knapt fra baggrunden – vælg en mørkere eller lysere farve.",
        no: "Hovedteksten skiller seg knapt fra bakgrunnen – velg en mørkere eller lysere farge.",
        pl: "Tekst główny ledwo odróżnia się od tła – wybierz ciemniejszy lub jaśniejszy kolor.",
        cs: "Hlavní text se od pozadí skoro neodlišuje – zvol tmavší nebo světlejší barvu.",
        tr: "Ana metin arka plandan zor ayırt ediliyor – daha koyu veya daha açık bir renk seç.",
        uk: "Основний текст ледве вирізняється на тлі – обери темніший або світліший колір.",
        ur: "مرکزی متن پس منظر سے مشکل سے الگ دکھائی دیتا ہے – گہرا یا ہلکا رنگ چنیں۔",
        ar: "النص الرئيسي بالكاد يظهر على الخلفية – اختر لونًا أغمق أو أفتح.",
        sv: "Huvudtexten syns knappt mot bakgrunden – välj en mörkare eller ljusare färg.",
        el: "Το κύριο κείμενο μόλις ξεχωρίζει από το φόντο. Διάλεξε πιο σκούρο ή πιο ανοιχτό χρώμα.",
        fi: "Pääteksti erottuu taustasta huonosti – valitse tummempi tai vaaleampi väri.",
        pt: "O texto principal quase não se destaca do fundo. Escolha uma cor mais escura ou mais clara.",
        ja: "本文が背景に埋もれています。もっと濃い色か、明るい色を選んでください。",
        ko: "본문이 배경과 거의 구별되지 않아요. 더 어둡거나 더 밝은 색을 고르세요.",
        hu: "A fő szöveg alig válik el a háttértől – válassz sötétebb vagy világosabb színt."
      }
    ));
  }
  if (anyAdjusted) {
    notes.push(tr(
      "Schriftfarben mit zu wenig Kontrast passt Lauscher automatisch an, damit Texte lesbar bleiben. Flächen behalten deine Farbe.",
      "Lauscher automatically adjusts text colors with too little contrast so text stays readable. Fills keep your color.",
      {
        fr: "Lauscher ajuste automatiquement les couleurs de texte trop peu contrastées pour qu’elles restent lisibles. Les surfaces gardent ta couleur.",
        es: "Lauscher ajusta automáticamente los colores de texto con poco contraste para que sigan siendo legibles. Las superficies conservan tu color.",
        it: "Lauscher regola automaticamente i colori del testo con poco contrasto, così resta leggibile. Le superfici mantengono il tuo colore.", nl: "Tekstkleuren met te weinig contrast past Lauscher automatisch aan, zodat teksten leesbaar blijven. Vlakken behouden jouw kleur.",
        da: "Lauscher tilpasser automatisk tekstfarver med for lav kontrast så teksten forbliver læsbar. Felterne beholder den farve, du har valgt.",
        no: "Lauscher tilpasser automatisk tekstfarger med for lav kontrast slik at teksten forblir lesbar. Flatene beholder fargen din.",
        pl: "Lauscher automatycznie dopasowuje kolory tekstu o zbyt małym kontraście, aby pozostał czytelny. Powierzchnie zachowują twój kolor.",
        cs: "Barvy písma s příliš malým kontrastem Lauscher automaticky upraví, aby texty zůstaly čitelné. Plochy si nechají tvou barvu.",
        tr: "Lauscher, kontrastı düşük metin renklerini okunur kalsın diye otomatik olarak ayarlar. Yüzeyler senin rengini korur.",
        uk: "Lauscher автоматично коригує кольори тексту із замалим контрастом, щоб текст залишався читабельним. Поверхні зберігають твій колір.",
        ur: "Lauscher کم کنٹراسٹ والے متن کے رنگ خود بخود درست کرتا ہے تاکہ متن پڑھنے کے قابل رہے۔ سطحیں تمہارا رنگ برقرار رکھتی ہیں۔",
        ar: "يضبط Lauscher تلقائيًا ألوان النص ذات التباين المنخفض لتبقى مقروءة. تحتفظ الأسطح بلونك.",
        sv: "Lauscher justerar automatiskt textfärger med för låg kontrast så att texten går att läsa. Ytorna behåller din färg.",
        el: "Ο Lauscher προσαρμόζει αυτόματα τα χρώματα κειμένου με μικρή αντίθεση, ώστε να διαβάζονται. Οι επιφάνειες κρατούν το χρώμα σου.",
        fi: "Lauscher säätää liian heikosti erottuvia tekstivärejä automaattisesti, jotta teksti pysyy luettavana. Täyttövärit pysyvät valitsemissasi väreissä.",
        pt: "O Lauscher ajusta automaticamente cores de texto com pouco contraste para manter a leitura fácil. As superfícies mantêm a sua cor.",
        ja: "コントラストが足りない文字色は、Lauscherが読みやすいように自動で調整します。塗りの色はそのままです。",
        ko: "대비가 부족한 글자색은 읽기 쉽도록 Lauscher가 자동으로 조정해요. 배경 면의 색은 그대로예요.",
        hu: "A túl kevés kontrasztú betűszíneket a Lauscher magától igazítja, hogy a szövegek olvashatók maradjanak. A felületek megtartják a választott színt."
      }
    ));
  }
  const heading = tr("Lesbarkeit", "Readability", {
    fr: "Lisibilité", es: "Legibilidad", it: "Leggibilità", nl: "Leesbaarheid", da: "Læsbarhed", no: "Lesbarhet", pl: "Czytelność", cs: "Čitelnost",
    tr: "Okunabilirlik", uk: "Читабельність", ur: "پڑھنے میں آسانی", ar: "سهولة القراءة", sv: "Läsbarhet", el: "Αναγνωσιμότητα", fi: "Luettavuus", pt: "Legibilidade", ja: "読みやすさ", ko: "읽기 쉬운 정도", hu: "Olvashatóság"
  });
  wrap.innerHTML = `
    <div class="theme-contrast-head">${escapeHtml(heading)}</div>
    <ul class="theme-contrast-list">
      ${rows.map(r => `
        <li class="theme-contrast-item is-${r.state}">
          <span class="theme-contrast-label">${escapeHtml(r.label)}</span>
          <bdi class="theme-contrast-ratio" dir="ltr">${escapeHtml(formatContrastRatioLabel(r.ratio))}</bdi>
          <span class="theme-contrast-state">${escapeHtml(stateText[r.state])}</span>
        </li>
      `).join("")}
    </ul>
    ${notes.map(n => `<p class="theme-contrast-note">${escapeHtml(n)}</p>`).join("")}
  `;
}

function rescueColorPickerToHost() {
  const pickerEl = document.getElementById("rgbaColorPicker");
  const hostEl = document.getElementById("customThemePickerHost");
  if (!pickerEl) return;
  pickerEl.classList?.add("hidden");
  if (hostEl && pickerEl.parentNode !== hostEl && typeof hostEl.appendChild === "function") {
    hostEl.appendChild(pickerEl);
  }
}

function syncActiveRoleDrawer() {
  const ed = state.customThemeEditor;
  const pickerEl = document.getElementById("rgbaColorPicker");
  const roleGrid = document.getElementById("customThemeRoleGrid");
  if (!pickerEl) return;

  roleGrid?.querySelectorAll?.("[data-role-item]")?.forEach(item => {
    const isAct = item.dataset?.roleItem === ed.activeRole;
    item.classList?.toggle("is-open", isAct);
  });
  roleGrid?.querySelectorAll?.("[data-theme-role]")?.forEach(btn => {
    const isAct = btn.dataset?.themeRole === ed.activeRole;
    btn.classList?.toggle("active", isAct);
    btn.setAttribute?.("aria-expanded", String(isAct));
  });

  if (!ed.activeRole) {
    rescueColorPickerToHost();
    return;
  }

  let targetDrawer = null;
  roleGrid?.querySelectorAll?.("[data-role-drawer]")?.forEach(dr => {
    if (dr.dataset?.roleDrawer === ed.activeRole) targetDrawer = dr;
  });
  if (targetDrawer && typeof targetDrawer.appendChild === "function" && pickerEl.parentNode !== targetDrawer) {
    targetDrawer.appendChild(pickerEl);
  }
  pickerEl.classList?.remove("hidden");
}

function syncColorPickerUI() {
  const ed = state.customThemeEditor;

  document.querySelectorAll("[data-theme-role]").forEach(chip => {
    const key = chip.dataset?.themeRole;
    chip.classList?.toggle("active", key === ed.activeRole);
    chip.setAttribute?.("aria-expanded", String(key === ed.activeRole));
    const dot = chip.querySelector?.(".theme-role-dot");
    if (dot?.style && ed.colors[key]) {
      dot.style.backgroundColor = ed.colors[key];
    }
    const valEl = chip.querySelector?.(".theme-role-val");
    if (valEl && ed.colors[key]) {
      valEl.textContent = ed.colors[key];
    }
  });

  if (!ed.activeRole) {
    renderCustomThemeMiniPreview();
    return;
  }

  const field = CUSTOM_THEME_COLOR_FIELDS.find(f => f.key === ed.activeRole) || CUSTOM_THEME_COLOR_FIELDS[0];
  const colorStr = ed.colors[field.key] || field.def;
  const rgba = parseCssColorToRgba(colorStr, field.def);
  const hsv = ed.pickerHsv || rgbToHsv(rgba);

  const roleNameEl = document.getElementById("cpActiveRoleName");
  if (roleNameEl) roleNameEl.textContent = tr(field.de, field.en);

  const swatchEl = document.getElementById("cpPreviewSwatch");
  if (swatchEl?.style) swatchEl.style.backgroundColor = rgbaToExplicitString(rgba);

  const rgbaReadout = document.getElementById("cpReadoutRgba");
  if (rgbaReadout) rgbaReadout.textContent = rgbaToExplicitString(rgba);

  const hexReadout = document.getElementById("cpReadoutHex");
  if (hexReadout) hexReadout.textContent = rgbaToHex(rgba, true);

  const nativeInput = document.getElementById("cpNativeColorInput");
  if (nativeInput) nativeInput.value = rgbaToHex(rgba, false);

  const svPad = document.getElementById("cpSvPad");
  if (svPad?.style) svPad.style.backgroundColor = `hsl(${hsv.h}, 100%, 50%)`;
  // Zwei Werte in einem Regler: aria-valuenow trägt die Sättigung, vorgelesen werden beide
  svPad?.setAttribute("aria-valuenow", String(Math.round(hsv.s)));
  svPad?.setAttribute("aria-valuetext", tf("Sättigung {s} %, Helligkeit {v} %", "Saturation {s}%, brightness {v}%", { s: Math.round(hsv.s), v: Math.round(hsv.v) }));

  const svThumb = document.getElementById("cpSvThumb");
  if (svThumb?.style) {
    svThumb.style.left = `${Math.max(0, Math.min(100, hsv.s))}%`;
    svThumb.style.top = `${100 - Math.max(0, Math.min(100, hsv.v))}%`;
    svThumb.style.backgroundColor = `rgb(${rgba.r}, ${rgba.g}, ${rgba.b})`;
  }

  const hueSlider = document.getElementById("cpHueSlider");
  const hueVal = document.getElementById("cpHueVal");
  if (hueSlider) hueSlider.value = String(hsv.h);
  if (hueVal) hueVal.textContent = `${hsv.h}°`;

  const rRange = document.getElementById("cpRangeR");
  const rNum = document.getElementById("cpNumR");
  const gRange = document.getElementById("cpRangeG");
  const gNum = document.getElementById("cpNumG");
  const bRange = document.getElementById("cpRangeB");
  const bNum = document.getElementById("cpNumB");
  const aRange = document.getElementById("cpRangeA");
  const aNum = document.getElementById("cpNumA");
  const aTrack = document.getElementById("cpAlphaTrackFill");

  if (rRange) {
    rRange.value = String(rgba.r);
    if (rRange.style) rRange.style.background = `linear-gradient(to right, rgb(0, ${rgba.g}, ${rgba.b}), rgb(255, ${rgba.g}, ${rgba.b}))`;
  }
  if (rNum) rNum.value = String(rgba.r);

  if (gRange) {
    gRange.value = String(rgba.g);
    if (gRange.style) gRange.style.background = `linear-gradient(to right, rgb(${rgba.r}, 0, ${rgba.b}), rgb(${rgba.r}, 255, ${rgba.b}))`;
  }
  if (gNum) gNum.value = String(rgba.g);

  if (bRange) {
    bRange.value = String(rgba.b);
    if (bRange.style) bRange.style.background = `linear-gradient(to right, rgb(${rgba.r}, ${rgba.g}, 0), rgb(${rgba.r}, ${rgba.g}, 255))`;
  }
  if (bNum) bNum.value = String(rgba.b);

  if (aRange) aRange.value = String(Math.round(rgba.a * 100));
  if (aNum) aNum.value = rgba.a.toFixed(2);
  if (aTrack?.style) {
    aTrack.style.background = `linear-gradient(to right, rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, 0), rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, 1))`;
  }

  renderCustomThemeMiniPreview();
}

function setCustomThemeRoleColorFromRgba(nextRgba, syncHsv = true) {
  const ed = state.customThemeEditor;
  if (!ed.activeRole) return;
  const rgba = {
    r: clampByte(nextRgba?.r),
    g: clampByte(nextRgba?.g),
    b: clampByte(nextRgba?.b),
    a: clampAlpha(nextRgba?.a)
  };
  ed.colors[ed.activeRole] = rgbaToCssString(rgba);
  if (syncHsv) {
    const computed = rgbToHsv(rgba);
    const keepHue = (rgba.r === rgba.g && rgba.g === rgba.b) ? (ed.pickerHsv?.h || 0) : computed.h;
    ed.pickerHsv = { h: keepHue, s: computed.s, v: computed.v };
  }
  syncColorPickerUI();
  if (ed.open && ed.livePreview) {
    applyCustomThemeDraftPreview();
  }
}

function toggleCustomThemeRole(roleKey) {
  const ed = state.customThemeEditor;
  if (!CUSTOM_THEME_COLOR_FIELDS.some(f => f.key === roleKey)) return;
  if (ed.activeRole === roleKey) {
    ed.activeRole = null;
    syncActiveRoleDrawer();
    return;
  }
  ed.activeRole = roleKey;
  const rgba = parseCssColorToRgba(ed.colors[roleKey]);
  ed.pickerHsv = rgbToHsv(rgba);
  syncActiveRoleDrawer();
  syncColorPickerUI();
}

function selectCustomThemeEditorSlot(slotIndex) {
  const idx = Math.max(0, Math.min(2, Number(slotIndex) || 0));
  const ed = state.customThemeEditor;
  ed.slotIndex = idx;
  ed.activeRole = null;
  const existing = state.profile?.customThemes?.[idx];
  if (existing) {
    ed.name = existing.name;
    ed.colors = sanitizeCustomThemeColors(existing.colors);
  } else {
    ed.name = tf("Eigenes Theme {n}", "Custom Theme {n}", { n: idx + 1 });
    ed.colors = getThemeEditorTemplateColors(getCustomThemeStartTemplateKey());
  }
  const activeRgba = parseCssColorToRgba(ed.colors.bgBase);
  ed.pickerHsv = rgbToHsv(activeRgba);
}

const CUSTOM_THEME_TEMPLATE_SPECS = [
  { key: "waldlichtung-light",    i18nKey: "space.tplForestLight",  fallback: "Folk • Hell" },
  { key: "waldlichtung-dark",     i18nKey: "space.tplForestDark",   fallback: "Folk • Dunkel" },
  { key: "morgentau-light",       i18nKey: "space.tplCoastLight",   fallback: "Klassik • Hell" },
  { key: "morgentau-dark",        i18nKey: "space.tplCoastDark",    fallback: "Klassik • Dunkel" },
  { key: "abenddaemmerung-light", i18nKey: "space.tplDuskLight",    fallback: "Jazz • Hell" },
  { key: "abenddaemmerung-dark",  i18nKey: "space.tplDuskDark",     fallback: "Jazz • Dunkel" },
  { key: "ambient-light",         i18nKey: "space.tplAmbientLight", fallback: "Ambient • Hell" },
  { key: "ambient-dark",          i18nKey: "space.tplAmbientDark",  fallback: "Ambient • Dunkel" },
  { key: "metal-dark",            i18nKey: "space.tplMetal",        fallback: "Metal • Dunkel" }
];
let _customThemeTemplateKey = CUSTOM_THEME_TEMPLATE_SPECS[0].key;

// Die Metal-Vorlage gibt es im Entdecker-Modus nicht
function getCustomThemeTemplateOptions() {
  const explorer = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  return CUSTOM_THEME_TEMPLATE_SPECS
    .filter(spec => !explorer || spec.key !== "metal-dark")
    .map(spec => ({ key: spec.key, label: getStaticI18nText(spec.i18nKey) || spec.fallback }));
}

function getSelectedCustomThemeTemplateKey() {
  const options = getCustomThemeTemplateOptions();
  return options.some(opt => opt.key === _customThemeTemplateKey) ? _customThemeTemplateKey : options[0].key;
}

function renderCustomThemeTemplateDropdown() {
  renderFieldDropdown({
    containerEl: document.getElementById("customThemeTemplateDropdown"),
    key: "field-theme-template",
    ariaLabelledBy: "customThemeTemplateLabel",
    options: getCustomThemeTemplateOptions(),
    selectedKey: getSelectedCustomThemeTemplateKey(),
    onSelect: (nextKey) => { _customThemeTemplateKey = nextKey; }
  });
}

function renderCustomThemeEditor() {
  const edEl = document.getElementById("customThemeEditor");
  if (!edEl) return;
  const ed = state.customThemeEditor;
  edEl.classList.toggle("hidden", !ed.open);
  if (!ed.open) {
    rescueColorPickerToHost();
    return;
  }

  document.querySelectorAll("[data-editor-slot]").forEach(btn => {
    const idx = parseInt(btn.dataset?.editorSlot, 10);
    setToggleActive(btn, idx === ed.slotIndex);
    btn.textContent = getCustomThemeSlotLabel(idx);
  });

  const nameInput = document.getElementById("customThemeNameInput");
  if (nameInput && nameInput.value !== ed.name) {
    nameInput.value = ed.name;
  }

  const liveChk = document.getElementById("customThemeLivePreviewChk");
  if (liveChk) liveChk.checked = Boolean(ed.livePreview);
  // Löschen nur für einen belegten Platz
  document.getElementById("customThemeDeleteBtn")?.classList.toggle("hidden", !state.profile?.customThemes?.[ed.slotIndex]);

  const roleGrid = document.getElementById("customThemeRoleGrid");
  if (roleGrid) {
    rescueColorPickerToHost();
    roleGrid.innerHTML = CUSTOM_THEME_COLOR_FIELDS.map(f => {
      const val = ed.colors[f.key] || f.def;
      const isAct = ed.activeRole === f.key;
      const label = tr(f.de, f.en);
      return `
        <div class="theme-role-item ${isAct ? "is-open" : ""}" data-role-item="${f.key}">
          <button type="button" class="theme-role-chip ${isAct ? "active" : ""}" data-theme-role="${f.key}" aria-expanded="${String(isAct)}">
            <span class="theme-role-dot-wrap swatch-dot-checker"><span class="swatch-dot-fill theme-role-dot" style="background:${escapeHtml(val)};"></span></span>
            <span class="theme-role-text">
              <span class="theme-role-label">${escapeHtml(label)}</span>
              <span class="theme-role-val">${escapeHtml(val)}</span>
            </span>
            <span class="theme-role-chevron" aria-hidden="true">▾</span>
          </button>
          <div class="theme-role-drawer" data-role-drawer="${f.key}"></div>
        </div>
      `;
    }).join("");

    let dragStartX = 0;
    let dragStartY = 0;
    let touchMoved = false;
    roleGrid.querySelectorAll("[data-theme-role]").forEach(btn => {
      btn.addEventListener("pointerdown", (e) => {
        dragStartX = e.clientX || 0;
        dragStartY = e.clientY || 0;
        touchMoved = false;
      });
      btn.addEventListener("pointermove", (e) => {
        if (Math.abs((e.clientX || 0) - dragStartX) > 8 || Math.abs((e.clientY || 0) - dragStartY) > 8) {
          touchMoved = true;
        }
      });
      btn.addEventListener("click", () => {
        if (touchMoved) {
          touchMoved = false;
          return;
        }
        toggleCustomThemeRole(btn.dataset.themeRole);
      });
    });
  }

  renderCustomThemeTemplateDropdown();
  syncActiveRoleDrawer();
  syncColorPickerUI();
  if (ed.livePreview) {
    applyCustomThemeDraftPreview();
  }
}

// Der Farb-Editor lebt im Konto-Blatt; Schließen des Blatts (auf jedem Weg) schließt auch den Editor
function openCustomThemeEditor(slotIndex = 0) {
  selectCustomThemeEditorSlot(slotIndex);
  state.customThemeEditor.open = true;
  renderCustomThemeEditor();
  openAccountSheet("theme");
}

function closeCustomThemeEditor(revertPreview = true) {
  state.customThemeEditor.open = false;
  state.customThemeEditor.activeRole = null;
  rescueColorPickerToHost();
  document.getElementById("customThemeEditor")?.classList.add("hidden");
  if (revertPreview) {
    applyThemeAndAppearance();
  }
  if (getAccountSheetKind() === "theme") closeAccountSheet();
}

function saveCustomThemeSlot() {
  const ed = state.customThemeEditor;
  const idx = Math.max(0, Math.min(2, Number(ed.slotIndex) || 0));
  const rawName = (document.getElementById("customThemeNameInput")?.value ?? ed.name).trim();
  const entry = sanitizeCustomThemeEntry({
    id: CUSTOM_THEME_SLOT_IDS[idx],
    name: rawName || tf("Eigenes Theme {n}", "Custom Theme {n}", { n: idx + 1 }),
    colors: ed.colors,
    updatedAt: Date.now()
  }, idx);

  if (!Array.isArray(state.profile.customThemes)) {
    state.profile.customThemes = [null, null, null];
  }
  state.profile.customThemes[idx] = entry;
  saveUserProfile(state.profile);
  ed.open = false;
  ed.activeRole = null;
  rescueColorPickerToHost();
  document.getElementById("customThemeEditor")?.classList.add("hidden");
  if (getAccountSheetKind() === "theme") closeAccountSheet();
  setThemePreference(entry.id);
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "personal-style" });
  }
  return entry;
}

function deleteCustomThemeSlot(slotIndex) {
  const idx = Math.max(0, Math.min(2, Number(slotIndex) || 0));
  if (!Array.isArray(state.profile.customThemes)) return;
  const removed = state.profile.customThemes[idx];
  if (!removed) return;
  state.profile.customThemes[idx] = null;
  saveUserProfile(state.profile);

  const deletedId = CUSTOM_THEME_SLOT_IDS[idx];
  const wasActive = state.settings.theme === deletedId;
  if (wasActive) {
    setThemePreference("waldlichtung");
  } else {
    renderCustomThemeSlots();
    renderSettingsCustomThemes();
  }
  showUndoToast(tf("Theme „{name}“ gelöscht.", "Theme “{name}” deleted.", { name: removed.name || "" }), () => {
    if (!Array.isArray(state.profile.customThemes) || state.profile.customThemes[idx]) return;
    state.profile.customThemes[idx] = removed;
    saveUserProfile(state.profile);
    if (wasActive) {
      setThemePreference(deletedId);
    } else {
      renderCustomThemeSlots();
      renderSettingsCustomThemes();
    }
  });
}

function renderCustomThemeSection() {
  renderCustomThemeStorageHint();
  renderCustomThemeSlots();
  renderSettingsCustomThemes();
  if (state.customThemeEditor?.open) {
    renderCustomThemeEditor();
  }
}

let _appToastHideTimer = null;
let _appToastFadeTimer = null;
let _appToastReturnFocus = [];
const _appToastQueue = [];
const APP_TOAST_HOLD_RECHECK_MS = 1500;

// Solange jemand auf dem Hinweis steht (Fokus oder Mauszeiger), läuft seine Zeit nicht ab (WCAG 2.2.1).
// Auf Touch-Geräten bleibt :hover nach einem Tipp hängen und zählt deshalb nicht.
function isAppToastHeld(el) {
  if (el.contains?.(document.activeElement)) return true;
  return Boolean(window.matchMedia?.("(hover: hover)")?.matches && el.matches?.(":hover"));
}

function scheduleAppToastHide(delayMs) {
  clearTimeout(_appToastFadeTimer);
  _appToastFadeTimer = setTimeout(() => {
    const el = document.getElementById("appToast");
    if (el && isAppToastHeld(el)) scheduleAppToastHide(APP_TOAST_HOLD_RECHECK_MS);
    else hideAppToast();
  }, delayMs);
}

// Bevor „Rückgängig“ verschwindet, den Fokus dorthin zurückgeben, wo er vorher war
function releaseAppToastFocus(el) {
  if (!el.contains?.(document.activeElement)) return;
  const target = _appToastReturnFocus
    .map(item => typeof item === "string" ? document.querySelector(item) : item)
    .find(item => item && !isControlFocusLost(item) && !item.closest?.(".hidden, .modal-hidden, [inert]"));
  if (target) target.focus({ preventScroll: true });
  else focusViewStart();
}

function showAppToast(msg, variant = "success", durationMs = 3400, options = null) {
  const el = document.getElementById("appToast");
  if (!el || !msg) return;
  clearTimeout(_appToastHideTimer);
  clearTimeout(_appToastFadeTimer);
  releaseAppToastFocus(el);
  _appToastReturnFocus = [options?.returnFocus].filter(Boolean);
  el.textContent = "";
  const textEl = document.createElement("span");
  textEl.className = "app-toast-text";
  textEl.textContent = msg;
  el.appendChild(textEl);
  // Optionale Aktion (z. B. „Rückgängig“ nach dem Löschen)
  const hasAction = Boolean(options?.actionLabel && typeof options.onAction === "function");
  if (hasAction) {
    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.className = "app-toast-action";
    actionBtn.textContent = options.actionLabel;
    actionBtn.addEventListener("click", () => {
      hideAppToast();
      options.onAction();
    }, { once: true });
    actionBtn.addEventListener("focus", (e) => {
      // Auch als Selektor: „Rückgängig“ zeichnet die Liste neu
      if (e.relatedTarget) _appToastReturnFocus.unshift(e.relatedTarget, getControlSelector(e.relatedTarget));
    }, { once: true });
    el.appendChild(actionBtn);
  }
  el.classList.remove("hidden", "is-visible", "is-success", "is-error", "has-action");
  if (variant === "error") el.classList.add("is-error");
  else if (variant === "success") el.classList.add("is-success");
  if (hasAction) el.classList.add("has-action");
  void el.offsetWidth;
  el.classList.add("is-visible");
  announceForScreenReader(hasAction ? `${msg} ${options.actionLabel}` : msg, { regionId: "a11yToastAnnouncer" });
  scheduleAppToastHide(Math.max(hasAction ? 5000 : 1500, durationMs));
}

function hideAppToast() {
  const el = document.getElementById("appToast");
  if (!el) return;
  clearTimeout(_appToastFadeTimer);
  clearTimeout(_appToastHideTimer);
  el.classList.remove("is-visible");
  _appToastHideTimer = setTimeout(() => {
    releaseAppToastFocus(el);
    el.classList.add("hidden");
    el.classList.remove("has-action");
    el.textContent = "";
    clearScreenReaderAnnouncement("a11yToastAnnouncer");
    const next = _appToastQueue.shift();
    if (next) showAppToast(...next);
  }, 220);
}

/** Wie showAppToast, wartet aber, bis ein sichtbarer Hinweis (etwa „Schritt geschafft“ mit „Weiter“) weg ist. */
function queueAppToast(msg, variant, durationMs) {
  if (document.getElementById("appToast")?.classList.contains("is-visible")) _appToastQueue.push([msg, variant, durationMs]);
  else showAppToast(msg, variant, durationMs);
}

// Einheitliches Muster für destruktive Aktionen:
// Wiederherstellbares (Übe-Mix, eigenes Theme) wird sofort gelöscht und per „Rückgängig“-Toast zurückgeholt;
// Unwiderrufliches (Konto- und App-Reset) braucht eine zweite Bestätigung.
// returnFocus: Selektor für den Fokus danach, falls der Auslöser selbst verschwindet.
function showUndoToast(msg, onUndo, { returnFocus = null } = {}) {
  showAppToast(msg, "success", 6500, {
    actionLabel: tr("Rückgängig", "Undo"),
    onAction: onUndo,
    returnFocus
  });
}

function setSpaceBackupStatus(msg, isError = false, options = null) {
  const el = document.getElementById("spaceBackupStatus");
  if (el) {
    el.textContent = msg;
    el.classList.toggle("is-error", Boolean(isError));
    el.classList.toggle("hidden", !msg);
    if (msg) {
      el.scrollIntoView?.({ behavior: getScrollBehavior(), block: "nearest" });
    }
  }
  if (msg && options?.toast !== false) {
    const toastText = typeof options?.toastText === "string" && options.toastText ? options.toastText : msg;
    showAppToast(toastText, isError ? "error" : "success");
  }
}

function setSettingsAppResetStatus(msg) {
  const el = document.getElementById("settingsAppResetStatus");
  if (!el) return;
  el.textContent = msg;
  el.style.color = "var(--status-err-text)";
  el.classList.toggle("hidden", !msg);
}

// Format-Version der Sicherungsdatei (lauscher-profil-JJJJ-MM-TT.json)
const PROFILE_BACKUP_FORMAT_VERSION = 2;

function exportUserProfileJSON() {
  const cleanProf = sanitizeUserProfile(state.profile);
  cleanProf.customThemes = cleanProf.customThemes.map(t => t ? {
    id: t.id,
    slotIndex: t.slotIndex,
    name: t.name,
    colors: t.colors,
    updatedAt: t.updatedAt
  } : null);
  // Übungsstand immer frisch aus den aktuellen Einstellungen (auch wenn seit dem Start nichts geübt wurde)
  if (typeof snapshotPracticeSettings === "function" && !state.exam?.active) {
    cleanProf.practice = snapshotPracticeSettings();
  }
  // Version 2: komplette Sicherung für den Gerätewechsel. profile enthält Profil, Übungsstand (practice),
  // Prüfungsverlauf (examHistory), Hörvergleiche und Meilensteine (achievements); display die Darstellung;
  // reminders die lokalen Übe-Erinnerungen (Tage, Uhrzeit, Aktiv-Status).
  // Bewusst nicht enthalten: gerätespezifische Werte wie die Tap-Latenz.
  const reminderPrefs = typeof getReminderPrefs === "function" && typeof sanitizeReminderPrefs === "function"
    ? sanitizeReminderPrefs(getReminderPrefs())
    : null;
  const payload = {
    app: "Lauschebaer",
    version: PROFILE_BACKUP_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    appVersion: typeof LAUSCHER_VERSION === "object" ? `${LAUSCHER_VERSION.name} (${LAUSCHER_VERSION.build})` : "",
    progressStored: true,
    display: {
      appearance: state.settings.appearance,
      theme: state.settings.theme,
      language: state.settings.language,
      autoNextAfterCorrect: state.settings.autoNextAfterCorrect !== false,
      playCorrectAnswerAudio: state.settings.playCorrectAnswerAudio !== false,
      playWrongAnswerCompare: shouldPlayWrongAnswerCompare(),
      explorerMode: Boolean(state.settings.explorerMode)
    },
    ...(reminderPrefs ? { reminders: reminderPrefs } : {}),
    profile: cleanProf
  };
  return JSON.stringify(payload, null, 2);
}

/** Berechnet die aus einer Sicherung übernehmbaren Darstellungs-Einstellungen (ohne Nebenwirkungen). */
function resolveImportedDisplayPrefs(display) {
  const s = state.settings;
  const nextAutoNext = typeof display?.autoNextAfterCorrect === "boolean"
    ? display.autoNextAfterCorrect
    : (s.autoNextAfterCorrect !== false);
  const nextAnswerAudio = typeof display?.playCorrectAnswerAudio === "boolean"
    ? display.playCorrectAnswerAudio
    : (s.playCorrectAnswerAudio !== false);
  const nextWrongCompare = typeof display?.playWrongAnswerCompare === "boolean"
    ? display.playWrongAnswerCompare
    : (s.playWrongAnswerCompare === true);
  const nextAppearance = VALID_APPEARANCES.includes(display?.appearance)
    ? display.appearance
    : s.appearance;
  let nextExplorerMode = Boolean(s.explorerMode);
  if (typeof display?.explorerMode === "boolean") {
    const pinLocked = typeof isExplorerPinLockActive === "function" && isExplorerPinLockActive();
    if (!pinLocked) {
      nextExplorerMode = display.explorerMode;
    }
  }
  // Theme nur, wenn es mit dem geladenen Profil verfügbar ist (Bonus-Theme freigeschaltet, eigenes Theme vorhanden, im Entdecker-Modus erlaubt)
  const theme = display?.theme;
  const bonusInfo = typeof getBonusThemeLockInfo === "function" ? getBonusThemeLockInfo(theme) : { isBonus: false };
  const allowedInExplorer = !nextExplorerMode
    || typeof isThemeAllowedInExplorer !== "function"
    || isThemeAllowedInExplorer(theme);
  const themeOk = ALL_VALID_THEMES.includes(theme)
    && allowedInExplorer
    && !(bonusInfo.isBonus && !bonusInfo.unlocked)
    && (!CUSTOM_THEME_SLOT_IDS.includes(theme) || Boolean(getCustomThemeEntry(theme)));
  let nextTheme = s.theme;
  if (themeOk) {
    nextTheme = theme;
  } else if (nextExplorerMode && typeof isThemeAllowedInExplorer === "function" && !isThemeAllowedInExplorer(s.theme)) {
    nextTheme = "waldlichtung";
  }
  const normalizedLang = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(display?.language) : null;
  const nextLanguage = normalizedLang || s.language;
  return {
    appearance: nextAppearance,
    theme: nextTheme,
    language: nextLanguage,
    autoNextAfterCorrect: nextAutoNext,
    playCorrectAnswerAudio: nextAnswerAudio,
    playWrongAnswerCompare: nextWrongCompare,
    explorerMode: nextExplorerMode
  };
}

/** Darstellung aus einer Sicherung übernehmen (Theme, Hell/Dunkel, Sprache, Automatisch weiter, Notenton). */
function applyImportedDisplayPrefs(display) {
  if (!display || typeof display !== "object") return;
  const resolved = resolveImportedDisplayPrefs(display);
  if (resolved.autoNextAfterCorrect !== (state.settings.autoNextAfterCorrect !== false)) {
    setAutoNextPreference(resolved.autoNextAfterCorrect);
  }
  if (resolved.playCorrectAnswerAudio !== (state.settings.playCorrectAnswerAudio !== false)) {
    setPlayCorrectAnswerAudioPreference(resolved.playCorrectAnswerAudio);
  }
  if (resolved.playWrongAnswerCompare !== shouldPlayWrongAnswerCompare()) {
    setWrongAnswerComparePreference(resolved.playWrongAnswerCompare);
  }
  state.settings.appearance = resolved.appearance;
  state.settings.explorerMode = resolved.explorerMode;
  state.settings.theme = resolved.theme;
  saveVisualPrefs(state.settings.appearance, state.settings.theme, state.settings.language);
  if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
  if (resolved.language && resolved.language !== state.settings.language) {
    setLanguagePreference(resolved.language);
  }
}

// ---------- Profil-Sicherung (Export) ----------
// iOS-App: „Profil sichern“ (und beschädigte Profilkopien) öffnen direkt das System-Teilen-Menü
// (z. B. „In Dateien sichern“), ohne in den privaten App-Ordner (DOCUMENTS) zu schreiben.
// Android-App & mobile Browser mit Web Share: Auswahl zwischen lokalem Speichern
// (Android: Dokumente/Lauscher/…, Browser: Download) und System-Teilen-Menü.
// Desktop: direkter lokaler Download mit In-App-Bestätigung.
function getCapacitorNativePlugin(name) {
  if (typeof window === "undefined") return null;
  const cap = window.Capacitor;
  if (!cap || typeof cap.isNativePlatform !== "function" || !cap.isNativePlatform()) return null;
  return cap.Plugins?.[name] || null;
}

function isNativeIOSProfileApp() {
  if (typeof window === "undefined") return false;
  const cap = window.Capacitor;
  if (!cap || typeof cap.isNativePlatform !== "function" || !cap.isNativePlatform()) return false;
  return typeof cap.getPlatform === "function" && cap.getPlatform() === "ios";
}

// ---------- Speicher-Persistenz (Safari/iOS) ----------
// Safari löscht script-beschreibbaren Speicher (localStorage) von Seiten, die 7 Tage lang nicht
// geöffnet wurden. Home-Bildschirm-Web-Apps und die native App sind davon ausgenommen.
function isStandaloneWebApp() {
  try {
    if (typeof navigator !== "undefined" && navigator.standalone === true) return true;
    return Boolean(window.matchMedia?.("(display-mode: standalone)")?.matches);
  } catch (_) {
    return false;
  }
}

async function initStoragePersistence() {
  const isNative = Boolean(window.Capacitor?.isNativePlatform?.());
  let persisted = false;
  try {
    const storage = typeof navigator !== "undefined" ? navigator.storage : null;
    if (!isNative && storage && typeof storage.persist === "function") {
      persisted = typeof storage.persisted === "function" ? await storage.persisted() : false;
      // Firefox (Desktop/Android) fragt hier per Dialog nach – dort nicht ungefragt anstoßen
      const ua = String(navigator.userAgent || "");
      const isGeckoFirefox = /Firefox\//.test(ua) && !/FxiOS/.test(ua);
      if (!persisted && !isGeckoFirefox) {
        persisted = await storage.persist();
      }
    }
  } catch (_) {}
  const showSafariHint = !isNative && !persisted && !isStandaloneWebApp()
    && typeof isIOSLikeDevice === "function" && isIOSLikeDevice();
  document.getElementById("spaceStorageHint")?.classList.toggle("hidden", !showSafariHint);
}

function getProfileBackupFileName(prefix = "") {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `lauscher-profil-${prefix}${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
}

// Beim Teilen liegt die Sicherung als Datei im App-Cache. Die Ziel-App (Mail, Messenger, Cloud) liest sie
// teils erst nach dem Schließen des Teilen-Menüs, deshalb wird sie nicht sofort, sondern beim nächsten
// Start bzw. Zurückkehren nach dieser Frist gelöscht. Der App-Reset löscht sofort (all: true).
const SHARED_BACKUP_KEEP_MS = 60 * 60 * 1000;

async function cleanupSharedProfileBackups({ all = false } = {}) {
  const fs = getCapacitorNativePlugin("Filesystem");
  if (typeof fs?.readdir !== "function" || typeof fs.deleteFile !== "function") return;
  try {
    const { files } = await fs.readdir({ path: "", directory: "CACHE" });
    for (const file of files || []) {
      if (!/^lauscher-profil-.*\.json$/.test(file?.name || "")) continue;
      if (!all && Date.now() - Number(file.mtime) < SHARED_BACKUP_KEEP_MS) continue;
      await fs.deleteFile({ path: file.name, directory: "CACHE" }).catch(() => {});
    }
  } catch (_) {}
}

function isShareCancelError(err) {
  const msg = String(err?.message || err || "").toLowerCase();
  return err?.name === "AbortError" || msg.includes("cancel") || msg.includes("abort");
}

function downloadProfileBackupFile(json, fileName) {
  if (typeof Blob === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return false;
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
  // Safari (iOS) fragt erst „Laden?“ – die Blob-URL muss so lange gültig bleiben
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}

function canShareProfileBackup() {
  const fsPlugin = getCapacitorNativePlugin("Filesystem");
  const sharePlugin = getCapacitorNativePlugin("Share");
  if (fsPlugin && sharePlugin) return true;
  const isTouch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;
  if (!isTouch || typeof File === "undefined" || typeof navigator === "undefined" || typeof navigator.share !== "function") {
    return false;
  }
  try {
    if (typeof navigator.canShare === "function") {
      const probe = new File(["{}"], "probe.json", { type: "application/json" });
      return navigator.canShare({ files: [probe] });
    }
    return true;
  } catch (_e) {
    return false;
  }
}

/**
 * Erzeugt die Sicherung und prüft sie sofort wie beim Laden – so landet nie eine Datei auf dem Gerät,
 * die sich später nicht wieder laden ließe. null, wenn etwas schiefgeht.
 */
function buildVerifiedProfileBackupJSON() {
  try {
    const json = exportUserProfileJSON();
    return prepareProfileImport(json).ok ? json : null;
  } catch (_err) {
    return null;
  }
}

// Doppeltipp-Schutz: Ein laufendes Teilen-Menü bzw. Speichern wird nicht ein zweites Mal gestartet
let _profileBackupBusy = false;

async function runProfileBackupOnce(task) {
  if (_profileBackupBusy) return;
  _profileBackupBusy = true;
  try {
    await task();
  } catch (_err) {
    setSpaceBackupStatus(tr("Sicherung fehlgeschlagen – bitte erneut versuchen.", "Backup failed – please try again."), true);
  } finally {
    _profileBackupBusy = false;
  }
}

function hideProfileExportChooser() {
  const chooser = document.getElementById("spaceBackupExportChooser");
  chooser?.classList.add("hidden");
  document.getElementById("exportProfileBtn")?.setAttribute("aria-expanded", "false");
}

function saveProfileBackupLocally() {
  return runProfileBackupOnce(() => saveProfileBackupLocallyNow());
}

async function saveProfileBackupLocallyNow(json = buildVerifiedProfileBackupJSON(), fileName = getProfileBackupFileName()) {
  if (isNativeIOSProfileApp()) {
    return shareProfileBackupNow(json, fileName);
  }
  hideProfileExportChooser();
  const failMsg = tr("Sicherung fehlgeschlagen – bitte erneut versuchen.", "Backup failed – please try again.");
  if (!json) {
    setSpaceBackupStatus(failMsg, true);
    return;
  }
  const toastOk = `✓ ${tr("Profil lokal gespeichert", "Profile saved locally")}`;

  const fsPlugin = getCapacitorNativePlugin("Filesystem");
  if (fsPlugin) {
    try {
      if (typeof fsPlugin.requestPermissions === "function") {
        try { await fsPlugin.requestPermissions(); } catch (_permErr) {}
      }
      await fsPlugin.writeFile({
        path: `Lauscher/${fileName}`,
        data: json,
        directory: "DOCUMENTS",
        encoding: "utf8",
        recursive: true
      });
      setSpaceBackupStatus(
        `✓ ${tf("Profil gespeichert unter Dokumente/Lauscher/{file}", "Profile saved to Documents/Lauscher/{file}", { file: fileName })}`,
        false,
        { toastText: toastOk }
      );
      return;
    } catch (_docErr) {
      try {
        await fsPlugin.writeFile({
          path: `Lauscher/${fileName}`,
          data: json,
          directory: "EXTERNAL",
          encoding: "utf8",
          recursive: true
        });
        setSpaceBackupStatus(
          `✓ ${tf("Profil lokal gespeichert ({file})", "Profile saved locally ({file})", { file: fileName })}`,
          false,
          { toastText: toastOk }
        );
        return;
      } catch (_extErr) {
        setSpaceBackupStatus(failMsg, true);
        return;
      }
    }
  }

  // iOS-Home-Bildschirm-App: Downloads sind dort unzuverlässig → Teilen-Menü („In Dateien sichern“)
  if (typeof isIOSLikeDevice === "function" && isIOSLikeDevice() && isStandaloneWebApp()
    && typeof File !== "undefined" && typeof navigator.share === "function") {
    try {
      const file = new File([json], fileName, { type: "application/json" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file] });
        setSpaceBackupStatus(
          `✓ ${tf("Profil-Sicherung geteilt ({file})", "Profile backup shared ({file})", { file: fileName })}`,
          false,
          { toastText: `✓ ${tr("Profil-Sicherung geteilt", "Profile backup shared")}` }
        );
        return;
      }
    } catch (err) {
      if (isShareCancelError(err)) {
        setSpaceBackupStatus(tr("Sicherung abgebrochen – es wurde nichts gespeichert.", "Backup canceled – nothing was saved."), true, { toast: false });
        return;
      }
    }
  }

  if (downloadProfileBackupFile(json, fileName)) {
    // Ob der Download wirklich gespeichert wurde, kann der Browser nicht melden
    setSpaceBackupStatus(
      `✓ ${tf("Download gestartet ({file})", "Download started ({file})", { file: fileName })}`,
      false,
      { toastText: `✓ ${tr("Download gestartet", "Download started")}` }
    );
  } else {
    setSpaceBackupStatus(failMsg, true);
  }
}

function shareProfileBackup() {
  return runProfileBackupOnce(() => shareProfileBackupNow());
}

async function shareProfileBackupNow(json = buildVerifiedProfileBackupJSON(), fileName = getProfileBackupFileName()) {
  hideProfileExportChooser();
  const failMsg = tr("Sicherung fehlgeschlagen – bitte erneut versuchen.", "Backup failed – please try again.");
  if (!json) {
    setSpaceBackupStatus(failMsg, true);
    return;
  }
  const shareTitle = tr("Lauscher-Profil sichern", "Back up Lauscher profile");
  const sharedMsg = `✓ ${tf("Profil-Sicherung geteilt ({file})", "Profile backup shared ({file})", { file: fileName })}`;
  const sharedToast = `✓ ${tr("Profil-Sicherung geteilt", "Profile backup shared")}`;
  const cancelMsg = tr("Sicherung abgebrochen – es wurde nichts gespeichert.", "Backup canceled – nothing was saved.");

  const fsPlugin = getCapacitorNativePlugin("Filesystem");
  const sharePlugin = getCapacitorNativePlugin("Share");
  if (fsPlugin && sharePlugin) {
    try {
      const written = await fsPlugin.writeFile({ path: fileName, data: json, directory: "CACHE", encoding: "utf8" });
      await sharePlugin.share({ title: shareTitle, dialogTitle: shareTitle, files: [written.uri] });
      setSpaceBackupStatus(sharedMsg, false, { toastText: sharedToast });
    } catch (err) {
      if (isShareCancelError(err)) {
        setSpaceBackupStatus(cancelMsg, true, { toast: false });
      } else {
        setSpaceBackupStatus(failMsg, true);
      }
    }
    return;
  }

  if (isNativeIOSProfileApp()) {
    setSpaceBackupStatus(failMsg, true);
    return;
  }

  if (typeof File !== "undefined" && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      const file = new File([json], fileName, { type: "application/json" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ title: shareTitle, files: [file] });
        setSpaceBackupStatus(sharedMsg, false, { toastText: sharedToast });
        return;
      }
    } catch (err) {
      if (isShareCancelError(err)) {
        setSpaceBackupStatus(cancelMsg, true, { toast: false });
        return;
      }
    }
  }

  // Teilen nicht möglich: lokal speichern (läuft noch im selben Doppeltipp-Schutz)
  await saveProfileBackupLocallyNow(json, fileName);
}

async function exportUserProfileBackup() {
  if (isNativeIOSProfileApp()) {
    hideProfileExportChooser();
    await shareProfileBackup();
    return;
  }
  if (canShareProfileBackup()) {
    const chooser = document.getElementById("spaceBackupExportChooser");
    const btn = document.getElementById("exportProfileBtn");
    if (chooser) {
      const willOpen = chooser.classList.contains("hidden");
      chooser.classList.toggle("hidden", !willOpen);
      btn?.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        chooser.scrollIntoView?.({ behavior: getScrollBehavior(), block: "nearest" });
      }
      return;
    }
  }
  await saveProfileBackupLocally();
}

/**
 * Liefert das Profil-Objekt einer Lauscher-Sicherung oder null, wenn die Datei keine ist.
 * Akzeptiert das Sicherungsformat ({ app: "Lauschebaer", profile }) und ältere Dateien,
 * die direkt ein Profil-Objekt enthalten (mindestens zwei bekannte Profil-Schlüssel).
 */
function getProfileBackupCandidate(parsed) {
  const isPlainObject = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  if (!isPlainObject(parsed)) return null;
  if (parsed.app === "Lauschebaer") {
    return isPlainObject(parsed.profile) ? parsed.profile : null;
  }
  if (parsed.app !== undefined) return null;
  const knownKeys = Object.keys(createDefaultProfile());
  const hits = knownKeys.filter(k => Object.prototype.hasOwnProperty.call(parsed, k)).length;
  return hits >= 2 ? parsed : null;
}

// ---------- Profil laden (Import) ----------
// Ablauf: Datei lesen (loadProfileBackupFromFile) → komplett prüfen & aufbereiten (prepareProfileImport,
// ändert noch nichts) → Bestätigung im App-Fenster #profileImportBackdrop → atomar übernehmen
// (commitProfileImport). Klappt das Speichern nicht, bleibt der bisherige Stand vollständig erhalten.
const PROFILE_IMPORT_MAX_CHARS = 5 * 1024 * 1024;
let _pendingProfileImport = null;
let _profileImportReading = false;

/**
 * Prüft eine Sicherung vollständig, ohne etwas zu ändern.
 * Ergebnis: { ok: true, profile, display, meta } oder { ok: false, error: "empty" | "too-large" | "invalid" }.
 */
function prepareProfileImport(rawText) {
  const text = String(rawText ?? "").replace(/^﻿/, "").trim();
  if (!text) return { ok: false, error: "empty" };
  if (text.length > PROFILE_IMPORT_MAX_CHARS) return { ok: false, error: "too-large" };
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch (_parseErr) {
    return { ok: false, error: "invalid" };
  }
  const candidate = getProfileBackupCandidate(parsed);
  if (!candidate) return { ok: false, error: "invalid" };
  let profile = null;
  try {
    // Sicherungen älterer Versionen schrittweise umbauen (ohne Themes dieses Geräts: der Import ersetzt alles)
    profile = sanitizeUserProfile(migrateUserProfileSchema(candidate));
  } catch (_sanitizeErr) {
    return { ok: false, error: "invalid" };
  }
  // Sicherungen ohne Schwächen-Gewichte, Verwechslungen oder Stand pro Stufe (älter als diese Felder):
  // die aktuellen Werte behalten
  const current = state.profile || {};
  const isMissingMap = (v) => !v || typeof v !== "object" || Array.isArray(v);
  if (isMissingMap(candidate.reviewWeights)) {
    profile.reviewWeights = sanitizeReviewWeights(current.reviewWeights || {});
  }
  if (isMissingMap(candidate.reviewConfusions)) {
    profile.reviewConfusions = sanitizeReviewConfusions(current.reviewConfusions || {});
  }
  if (isMissingMap(candidate.levelStats)) {
    profile.levelStats = sanitizeLevelStats(current.levelStats || {});
  }
  if (isMissingMap(candidate.pathChecks)) {
    profile.pathChecks = sanitizePathChecks(current.pathChecks);
  }
  const isBackupFile = parsed.app === "Lauschebaer";
  const display = isBackupFile && parsed.display && typeof parsed.display === "object" && !Array.isArray(parsed.display)
    ? parsed.display
    : null;
  const reminders = isBackupFile && parsed.reminders && typeof parsed.reminders === "object" && !Array.isArray(parsed.reminders)
    ? (typeof sanitizeReminderPrefs === "function" ? sanitizeReminderPrefs(parsed.reminders) : null)
    : null;
  const exportedAt = isBackupFile && typeof parsed.exportedAt === "string" ? Date.parse(parsed.exportedAt) : NaN;
  const comparisonMap = candidate.hearingComparisons && typeof candidate.hearingComparisons === "object"
    ? candidate.hearingComparisons : {};
  const newerComparison = Object.values(comparisonMap).some(series =>
    [series?.baseline, series?.followUp]
      .some(run => Number.isInteger(run?.planVersion) && run.planVersion > HEARING_COMPARISON_PLAN_VERSION)
  );
  const meta = {
    name: profile.name,
    exportedAt: Number.isFinite(exportedAt) ? exportedAt : null,
    appVersion: isBackupFile && typeof parsed.appVersion === "string" ? parsed.appVersion.trim().slice(0, 40) : "",
    examCount: Array.isArray(profile.examHistory) ? profile.examHistory.length : 0,
    milestoneCount: Object.keys(profile.achievements?.unlocked || {}).length,
    // Sicherung aus einer neueren App-Version: Unbekanntes fällt beim Prüfen weg
    isNewer: (isBackupFile && Number(parsed.version) > PROFILE_BACKUP_FORMAT_VERSION)
      || Number(candidate.schemaVersion) > PROFILE_SCHEMA_VERSION || newerComparison
  };
  return { ok: true, profile, display, reminders, meta };
}

/**
 * Übernimmt eine mit prepareProfileImport geprüfte Sicherung atomar über alle drei localStorage-Schlüssel
 * (Profil, Custom-Themes-Cache, Darstellungs-Einstellungen). Schlägt einer der Schreibvorgänge fehl,
 * werden alle vorherigen Schlüssel und der In-Memory-Zustand vollständig wiederhergestellt.
 */
function commitProfileImport(prepared) {
  if (!prepared?.ok || !prepared.profile) return { ok: false, error: "invalid" };
  const prevProfile = state.profile;
  const prevSettingsSnapshot = {
    appearance: state.settings.appearance,
    theme: state.settings.theme,
    language: state.settings.language,
    autoNextAfterCorrect: state.settings.autoNextAfterCorrect,
    singMatchAutoNext: state.settings.singMatchAutoNext,
    playCorrectAnswerAudio: state.settings.playCorrectAnswerAudio,
    playWrongAnswerCompare: state.settings.playWrongAnswerCompare,
    explorerMode: state.settings.explorerMode
  };
  const storageKeys = [PERSONAL_PROFILE_STORAGE_KEY, CUSTOM_THEMES_STORAGE_KEY, VISUAL_PREFS_STORAGE_KEY];
  if (typeof REMINDER_PREFS_STORAGE_KEY === "string") {
    storageKeys.push(REMINDER_PREFS_STORAGE_KEY);
  }
  const prevStorage = {};
  if (typeof localStorage !== "undefined") {
    for (const key of storageKeys) {
      try {
        prevStorage[key] = localStorage.getItem(key);
      } catch (_) {
        prevStorage[key] = null;
      }
    }
  }

  const rollbackImport = () => {
    state.profile = prevProfile;
    Object.assign(state.settings, prevSettingsSnapshot);
    if (typeof localStorage !== "undefined") {
      // Erst zuvor nicht vorhandene Schlüssel entfernen (schafft Platz bei knapper Quota), dann Altwerte wiederherstellen
      for (const key of storageKeys) {
        if (prevStorage[key] === null || prevStorage[key] === undefined) {
          try { localStorage.removeItem(key); } catch (_) {}
        }
      }
      for (const key of storageKeys) {
        if (prevStorage[key] !== null && prevStorage[key] !== undefined) {
          try { localStorage.setItem(key, prevStorage[key]); } catch (_) {}
        }
      }
    }
    try {
      if (typeof reloadReminderPrefsFromStorage === "function") reloadReminderPrefsFromStorage();
    } catch (_) {}
    try { applyThemeAndAppearance(); } catch (_) {}
  };

  const next = prepared.profile;
  // Die Übungsstatistik einer Sicherung kommt nur mit, wenn sie hier eingeschaltet ist oder ausdrücklich gewählt wurde.
  // An der Entscheidung dieses Geräts ändert ein Import nie etwas
  if (!isPracticeStatsEnabled() && !prepared.includeStats) stripPracticeStats(next);
  let hasPractice = false;
  try {
    if (typeof localStorage === "undefined") {
      throw new Error("storage-unavailable");
    }
    state.profile = next;
    if (typeof invalidateExerciseProgressResetUndo === "function") invalidateExerciseProgressResetUndo();
    if (typeof syncRetroactiveAchievements === "function") {
      syncRetroactiveAchievements({ save: false });
    }
    // Ältere Sicherungen (Version 1) enthalten keinen Übungsstand: dann den aktuellen behalten
    hasPractice = Object.keys(next.practice || {}).length > 0;
    if (!hasPractice && typeof snapshotPracticeSettings === "function") {
      next.practice = snapshotPracticeSettings();
    }

    const builtProfile = buildPersistedUserProfile(next);
    const { renderCache } = buildCustomThemesRenderCache(builtProfile.sanitized.customThemes);
    const writes = [
      [PERSONAL_PROFILE_STORAGE_KEY, JSON.stringify(builtProfile.persisted)],
      [CUSTOM_THEMES_STORAGE_KEY, JSON.stringify(renderCache)]
    ];
    if (prepared.display) {
      const resolvedDisplay = resolveImportedDisplayPrefs(prepared.display);
      const visualPayload = buildVisualPrefsPayload(
        resolvedDisplay.appearance,
        resolvedDisplay.theme,
        resolvedDisplay.language,
        resolvedDisplay.autoNextAfterCorrect,
        resolvedDisplay.playCorrectAnswerAudio,
        state.settings.onboardingDone,
        resolvedDisplay.explorerMode,
        state.settings.explorerPinHash || "",
        resolvedDisplay.playWrongAnswerCompare
      );
      writes.push([VISUAL_PREFS_STORAGE_KEY, JSON.stringify(visualPayload)]);
    }
    if (prepared.reminders && typeof REMINDER_PREFS_STORAGE_KEY === "string") {
      writes.push([REMINDER_PREFS_STORAGE_KEY, JSON.stringify(prepared.reminders)]);
    }

    for (const [key, serialized] of writes) {
      localStorage.setItem(key, serialized);
    }
    if (typeof notePersistedProfileRaw === "function") {
      notePersistedProfileRaw(writes[0][1]);
    }
    // Ein beschädigter alter Stand ist damit bewusst ersetzt, es steht keine Kopie mehr aus
    _profileRescuePending = false;
  } catch (_saveErr) {
    rollbackImport();
    return { ok: false, error: "storage" };
  }

  // Ab hier sind alle Schlüssel sicher gespeichert; Fehler beim Neuzeichnen dürfen sie nicht mehr zurückdrehen
  if (isHearingComparisonActive()) setModalVisibility(null);
  try {
    if (typeof clearSessionReviewMemory === "function") clearSessionReviewMemory();
    if (hasPractice) applyPracticeProgressToSettings(next.practice);
    if (prepared.display) applyImportedDisplayPrefs(prepared.display);
    if (state.customThemeEditor) state.customThemeEditor.open = false;
    applyThemeAndAppearance();
    applyProfileDisplayChanges();
    renderProfileAccountView();
    renderHomeProfileGreeting();
    if (typeof sanitizeMetronomeMix === "function" && state.metronome) {
      state.metronome.mix = sanitizeMetronomeMix(state.profile.metronomeMix);
    }
    if (typeof normalizeMetronomeSoundProfile === "function" && state.metronome) {
      state.metronome.sound = normalizeMetronomeSoundProfile(state.profile.metronomeSound);
    }
    if (typeof syncMetronomeVolumeUI === "function") syncMetronomeVolumeUI();
    if (typeof syncMetronomeSoundUI === "function") syncMetronomeSoundUI();
    syncPianoSoundControls();
    syncDroneMixControls();
    applyInstrumentMixFromProfile();
    resetBreakReminderTimer();
    syncBreakReminderControls();
    if (prepared.reminders && typeof applyImportedReminderPrefs === "function") {
      applyImportedReminderPrefs(prepared.reminders);
    } else if (typeof refreshLocalRemindersContentIfEnabled === "function") {
      refreshLocalRemindersContentIfEnabled();
    }
    if (typeof renderMetronomeProfiles === "function") renderMetronomeProfiles();
  } catch (renderErr) {
    if (typeof console !== "undefined") console.warn("Profil geladen, Ansicht nicht vollständig aktualisiert:", renderErr);
  }
  // Android: Spiegel-Datei sofort schreiben, damit ein frisch geladenes Profil nicht verloren geht
  if (typeof syncNativeStorageMirror === "function") syncNativeStorageMirror(true);
  return { ok: true };
}

function getProfileImportErrorText(code) {
  switch (code) {
    case "empty":
      return tr("Die Datei ist leer.", "The file is empty.");
    case "too-large":
      return tr("Die Datei ist zu groß für eine Profil-Sicherung.", "The file is too large for a profile backup.");
    case "read":
      return tr("Die Datei konnte nicht gelesen werden – bitte erneut versuchen.", "The file could not be read – please try again.");
    case "storage":
      return tr(
        "Speichern fehlgeschlagen (Speicher voll oder blockiert) – dein bisheriges Profil bleibt unverändert.",
        "Saving failed (storage full or blocked) – your current profile stays unchanged."
      );
    default:
      return tr(
        "Diese Datei ist keine Lauscher-Sicherung. Wähle eine Datei „lauscher-profil-….json“.",
        "This file is not a Lauscher backup. Choose a “lauscher-profil-….json” file."
      );
  }
}

function reportProfileImportError(code) {
  if (typeof setWelcomeRestoreStatus === "function") setWelcomeRestoreStatus(getProfileImportErrorText(code));
  setSpaceBackupStatus(getProfileImportErrorText(code), true, {
    toastText: tr("Profil nicht geladen", "Profile not loaded")
  });
}

function finishProfileImport(prepared) {
  const result = commitProfileImport(prepared);
  if (result.ok) {
    if (prepared.fromRescueCopy) {
      clearProfileRescueCopy();
      renderProfileRescueHint();
    }
    // Kurz & kompakt wie alle Bestätigungen; die Statuszeile darunter wird geleert statt doppelt zu melden
    setSpaceBackupStatus("", false, { toast: false });
    showAppToast(`✓ ${tr("Profil geladen", "Profile loaded")}`, "success");
    // Sicherung im Willkommens-Assistenten geladen (z. B. nach Neuinstallation): Einrichtung ist damit erledigt
    if (typeof finishWelcomeOnboardingAfterRestore === "function") finishWelcomeOnboardingAfterRestore();
  } else {
    reportProfileImportError(result.error);
  }
  return result;
}

/**
 * Lädt eine Sicherung aus Text. options.confirmOverwrite: erst im Bestätigungsfenster nachfragen
 * (Ergebnis dann { ok: false, pending: true }); ohne die Option wird direkt übernommen (Logik-Tests).
 */
function importUserProfileJSON(rawText, options = {}) {
  const prepared = prepareProfileImport(rawText);
  if (!prepared.ok) {
    reportProfileImportError(prepared.error);
    return prepared;
  }
  if (options.confirmOverwrite) {
    if (openProfileImportConfirm(prepared)) return { ok: false, pending: true };
  }
  return finishProfileImport(prepared);
}

function formatProfileBackupDate(ts) {
  if (!Number.isFinite(ts)) return "";
  try {
    const lang = state.settings?.language || "de";
    const date = new Date(ts).toLocaleDateString(lang === "de" ? "de-DE" : lang, {
      day: "numeric",
      month: "short",
      // Finnisch kürzt den Monat nicht ab: 27.12.26 statt 27.12.2026, sonst bricht das Datum auf dem Handy um
      year: lang === "fi" ? "2-digit" : "numeric"
    });
    // Portugiesisch in der kurzen Form „27 dez. 2026“ statt „27 de dez. de 2026“
    return lang === "pt" ? date.replace(/ de /g, " ") : date;
  } catch (_err) {
    return "";
  }
}

/** Zeigt das Bestätigungsfenster; false, wenn es fehlt (dann ohne Rückfrage nicht übernehmen). */
function openProfileImportConfirm(prepared) {
  const backdrop = typeof document !== "undefined" ? document.getElementById("profileImportBackdrop") : null;
  if (!backdrop || typeof setModalVisibility !== "function") return false;
  const meta = prepared.meta || {};
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("profileImportName", meta.name || tr("Lauscher-Sicherung", "Lauscher backup"));
  const versionEl = document.getElementById("profileImportVersion");
  if (versionEl) {
    versionEl.textContent = meta.appVersion ? `Lauscher ${meta.appVersion}` : "";
    versionEl.classList.toggle("hidden", !meta.appVersion);
  }
  setText("profileImportDate", formatProfileBackupDate(meta.exportedAt) || "–");
  setText("profileImportExams", String(meta.examCount || 0));
  setText("profileImportMilestones", String(meta.milestoneCount || 0));
  document.getElementById("profileImportNewerHint")?.classList.toggle("hidden", !meta.isNewer);
  document.getElementById("profileImportStatsRow")?.classList
    .toggle("hidden", isPracticeStatsEnabled() || !hasStoredPracticeStats(prepared.profile));
  document.getElementById("profileImportStatsSwitch")?.setAttribute("aria-checked", "false");
  // Im Willkommens-Assistenten gibt es noch kein Profil zum Ersetzen: passender Text & Knopf
  const fromWelcome = typeof isWelcomeOnboardingOpen === "function" && isWelcomeOnboardingOpen();
  backdrop.classList.toggle("is-welcome", fromWelcome);
  backdrop.setAttribute("aria-describedby", fromWelcome ? "profileImportIntroWelcome" : "profileImportIntro");
  _pendingProfileImport = prepared;
  setModalVisibility("profileImport");
  return true;
}

/** Wird von setModalVisibility aufgerufen, sobald das Fenster auf irgendeinem Weg schließt. */
function discardPendingProfileImport() {
  _pendingProfileImport = null;
}

function confirmPendingProfileImport() {
  const prepared = _pendingProfileImport;
  _pendingProfileImport = null;
  if (typeof getOpenModalName === "function" && getOpenModalName() === "profileImport") {
    setModalVisibility(null);
  }
  // Doppeltipp: der zweite Tipp findet nichts mehr vor
  if (!prepared) return;
  prepared.includeStats = document.getElementById("profileImportStatsSwitch")?.getAttribute("aria-checked") === "true";
  finishProfileImport(prepared);
}

function cancelPendingProfileImport() {
  _pendingProfileImport = null;
  if (typeof getOpenModalName === "function" && getOpenModalName() === "profileImport") {
    setModalVisibility(null);
  }
}

/** Öffnet die Dateiauswahl für eine Profil-Sicherung (Konto & Willkommens-Assistent). */
function openProfileBackupFilePicker() {
  const input = typeof document !== "undefined" ? document.getElementById("importProfileFile") : null;
  if (!input) return;
  // Android-Dateiauswahl graut .json aus Drive/Downloads oft aus (falscher MIME-Typ) –
  // in der App deshalb ohne Filter; ungültige Dateien fängt importUserProfileJSON ab.
  if (getCapacitorNativePlugin("Filesystem")) input.removeAttribute?.("accept");
  input.click?.();
}

/** Liest die gewählte Datei; abgebrochene Auswahl (kein file) und Doppelauslösung tun nichts. */
function loadProfileBackupFromFile(file) {
  if (!file || _profileImportReading || _pendingProfileImport) return;
  if (Number(file.size) > PROFILE_IMPORT_MAX_CHARS * 2) {
    reportProfileImportError("too-large");
    return;
  }
  if (typeof FileReader === "undefined") {
    reportProfileImportError("read");
    return;
  }
  _profileImportReading = true;
  const reader = new FileReader();
  const fail = () => {
    _profileImportReading = false;
    reportProfileImportError("read");
  };
  reader.onload = () => {
    _profileImportReading = false;
    importUserProfileJSON(reader.result, { confirmOverwrite: true });
  };
  reader.onerror = fail;
  reader.onabort = fail;
  try {
    reader.readAsText(file);
  } catch (_readErr) {
    fail();
  }
}

function initProfileImportModal() {
  const backdrop = document.getElementById("profileImportBackdrop");
  if (!backdrop) return;
  document.getElementById("profileImportConfirmBtn")?.addEventListener("click", confirmPendingProfileImport);
  document.getElementById("profileImportCancelBtn")?.addEventListener("click", cancelPendingProfileImport);
  document.getElementById("closeProfileImportBtn")?.addEventListener("click", cancelPendingProfileImport);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) cancelPendingProfileImport();
  });
}

// ---------- Kopie eines beschädigten Profils ----------
// Angelegt beim Laden (js/catalogs.js, „Beschädigtes Profil“). Der Hinweis unter „Lokal & Privat“ bietet an, sie als
// Datei zu sichern. Lässt sie sich wieder vollständig lesen (etwa nach einem App-Update), bietet er stattdessen an,
// sie wie eine Sicherung zu laden.
const PROFILE_RESCUE_NOTICE_DELAY_MS = 1700; // nach dem Startbild

function renderProfileRescueHint() {
  const wrap = document.getElementById("spaceProfileRescue");
  if (!wrap) return;
  const copy = getProfileRescueCopy();
  wrap.classList.toggle("hidden", !copy);
  if (!copy) return;
  const restorable = prepareProfileImport(copy).ok;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("spaceProfileRescueText", restorable
    ? tr(
      "Dein früheres Profil war beschädigt. Die aufgehobene Kopie lässt sich jetzt wieder vollständig lesen.",
      "Your earlier profile was damaged. The copy that was kept can now be read completely again."
    )
    : tr(
      "Dein gespeichertes Profil war beschädigt. Alles noch Lesbare ist übernommen, der alte Stand liegt als Kopie auf diesem Gerät.",
      "Your saved profile was damaged. Everything still readable has been kept, and the old state is stored as a copy on this device."
    ));
  setText("profileRescueMainBtn", restorable ? tr("Wiederherstellen", "Restore") : tr("Kopie sichern", "Save Copy"));
  setText("profileRescueDeleteBtn", tr("Kopie löschen", "Delete Copy"));
}

/** Kopie laden (mit derselben Rückfrage wie „Profil laden“) oder, solange sie nicht lesbar ist, als Datei sichern. */
function useProfileRescueCopy() {
  const copy = getProfileRescueCopy();
  if (!copy) return undefined;
  const prepared = prepareProfileImport(copy);
  if (prepared.ok) return openProfileImportConfirm({ ...prepared, fromRescueCopy: true });
  return runProfileBackupOnce(() => saveProfileBackupLocallyNow(copy, getProfileBackupFileName("kopie-")));
}

function deleteProfileRescueCopy() {
  const copy = getProfileRescueCopy();
  if (!copy) return;
  clearProfileRescueCopy();
  // Übernommenen Stand gleich speichern, sonst fiele das beschädigte Profil beim nächsten Start erneut auf
  saveUserProfile(state.profile, { forceOverwrite: true });
  renderProfileRescueHint();
  showUndoToast(tr("Kopie gelöscht.", "Copy deleted."), () => {
    try { localStorage.setItem(PROFILE_RESCUE_STORAGE_KEY, copy); } catch (_err) {}
    renderProfileRescueHint();
  });
}

/** Kurz nach dem Start einmal melden, dass das Profil beschädigt war. */
function showProfileRescueNotice() {
  setTimeout(() => {
    if (!_profileDamageFound || !getProfileRescueCopy()) return;
    const msg = tr(
      "Dein Profil war beschädigt. Eine Kopie davon liegt unter „Konto“.",
      "Your profile was damaged. A copy of it is kept under “Account”."
    );
    // Eine wiederhergestellte Prüfung nicht durch den Wechsel ins Konto abbrechen
    showAppToast(msg, "error", 9000, state.exam?.active ? null : {
      actionLabel: tr("Ansehen", "View"),
      onAction: openProfileRescueHint
    });
  }, PROFILE_RESCUE_NOTICE_DELAY_MS);
}

function openProfileRescueHint() {
  if (state.exam?.active) return;
  switchView("space");
  setTimeout(() => {
    document.getElementById("spaceProfileRescue")?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "center" });
  }, 60);
}

// Konto-Reset: zweistufig wie beim App-Reset. Der eigentliche Lösch-Knopf liegt unterhalb
// (andere Stelle) und ist erst nach kurzer Sperrzeit aktiv – ein Doppeltipp bricht ab.
const PROFILE_RESET_CONFIRM_DELAY_MS = 2000;
const PROFILE_RESET_CONFIRM_TIMEOUT_MS = 15000;
let profileResetConfirmTimers = [];

function clearProfileResetConfirmTimers() {
  profileResetConfirmTimers.forEach(id => clearTimeout(id));
  profileResetConfirmTimers = [];
}

function getProfileResetConfirmLabel(secondsLeft = 0) {
  const base = tr("Endgültig zurücksetzen", "Permanently reset", {
    fr: "Réinitialiser définitivement",
    es: "Restablecer definitivamente",
    it: "Reimposta definitivamente", nl: "Definitief resetten",
    da: "Nulstil permanent",
    no: "Tilbakestill permanent",
    pl: "Zresetuj na stałe",
    cs: "Definitivně resetovat",
    tr: "Kalıcı olarak sıfırla",
    uk: "Остаточно скинути",
    ur: "مستقل طور پر ری سیٹ کریں",
    ar: "إعادة التعيين نهائياً",
    sv: "Återställ permanent",
    el: "Οριστική επαναφορά",
    fi: "Nollaa lopullisesti",
    pt: "Redefinir definitivamente",
    ja: "完全にリセット",
    ko: "완전히 초기화",
    hu: "Végleges visszaállítás"
  });
  return secondsLeft > 0 ? `${base} (${secondsLeft})` : base;
}

function armProfileResetConfirm() {
  clearProfileResetConfirmTimers();
  state.resetConfirmArmed = true;
  state.resetConfirmReadyAt = Date.now() + PROFILE_RESET_CONFIRM_DELAY_MS;
  setSpaceBackupStatus("");

  const btn = document.getElementById("resetProfileBtn");
  const label = document.getElementById("resetProfileBtnLabel");
  const cancelLabel = tr("Abbrechen", "Cancel", { fr: "Annuler", es: "Cancelar", it: "Annulla", nl: "Annuleren", da: "Annuller", no: "Avbryt", pl: "Anuluj", cs: "Zrušit", tr: "İptal", uk: "Скасувати", ur: "منسوخ کریں", ar: "إلغاء", sv: "Avbryt", el: "Ακύρωση", fi: "Peruuta", pt: "Cancelar", ja: "キャンセル", ko: "취소", hu: "Mégse" });
  if (label) label.textContent = cancelLabel;
  btn?.classList.add("is-cancel-mode");

  const panel = document.getElementById("profileResetConfirmPanel");
  const text = document.getElementById("profileResetConfirmText");
  const confirmBtn = document.getElementById("profileResetConfirmBtn");
  if (text) {
    text.textContent = tr(
      "Profil wirklich zurücksetzen? Name, Übungsstand, Prüfungsverlauf, Meilensteine und eigene Themes gehen verloren – das lässt sich nicht rückgängig machen. Tipp: Sichere vorher dein Profil oben über „Profil sichern“.",
      "Really reset your profile? Name, practice progress, exam history, milestones and custom themes will be lost – this cannot be undone. Tip: back up your profile first using “Back Up Profile” above.",
      {
        fr: "Vraiment réinitialiser le profil ? Nom, progression, examens, jalons et thèmes personnalisés seront perdus – impossible d’annuler. Astuce : sauvegarde d’abord ton profil ci-dessus.",
        es: "¿De verdad quieres restablecer tu perfil? Se perderán el nombre, el progreso, los exámenes, los logros y los temas propios, y no se puede deshacer. Consejo: guarda antes tu perfil arriba.",
        it: "Vuoi davvero ripristinare il profilo? Nome, progressi, esami, traguardi e temi personalizzati andranno persi: non si può annullare. Consiglio: salva prima il profilo qui sopra.", nl: "Profiel echt resetten? Naam, voortgang, examens, mijlpalen en eigen thema’s gaan verloren – dit kan niet ongedaan worden gemaakt. Tip: sla hierboven eerst je profiel op.",
        da: "Vil du virkelig tilbagestille profilen? Navn, fremgang, prøver, milepæle og egne temaer går tabt – dette kan ikke angres. Tip: Gem din profil ovenfor først.",
        no: "Vil du virkelig tilbakestille profilen? Navn, fremgang, prøver, milepæler og egne temaer går tapt – dette kan ikke angres. Tips: Lagre profilen din ovenfor først.",
        pl: "Na pewno wyczyścić profil? Imię, postępy, egzaminy, osiągnięcia i własne motywy zostaną utracone – tego nie da się cofnąć. Wskazówka: najpierw zapisz profil powyżej.",
        cs: "Opravdu resetovat profil? Jméno, postup ve cvičení, historie zkoušek, milníky a vlastní motivy se ztratí – nejde to vrátit zpět. Tip: Nejdřív si profil zálohuj nahoře přes „Zálohovat profil“.",
        tr: "Profili gerçekten sıfırlamak istiyor musun? İsim, alıştırma durumu, sınav geçmişi, dönüm noktaları ve özel temalar kaybolacak – geri alınamaz. İpucu: Önce yukarıdan profilini yedekle.",
        uk: "Справді скинути профіль? Ім’я, прогрес, історію іспитів, досягнення та власні теми буде втрачено – це не можна скасувати. Порада: спершу збережи профіль вище.",
        ur: "کیا واقعی پروفائل ری سیٹ کرنا ہے؟ نام، مشق کی پیش رفت، امتحانات، سنگ میل اور ذاتی تھیمز ختم ہو جائیں گے – یہ واپس نہیں ہو سکتا۔ مشورہ: پہلے اوپر پروفائل محفوظ کریں۔",
        ar: "هل تريد حقاً إعادة ضبط الملف الشخصي؟ سيُفقد الاسم وتقدم التدريب وسجل الاختبارات والإنجازات والسمات المخصّصة – ولا يمكن التراجع. نصيحة: احفظ ملفك أولاً من الأعلى.",
        sv: "Vill du verkligen återställa profilen? Namn, framsteg, provhistorik, milstolpar och egna teman försvinner – det går inte att ångra. Tips: spara först profilen med ”Säkerhetskopiera profil” ovan.",
        el: "Θέλεις σίγουρα να επαναφέρεις το προφίλ; Όνομα, πρόοδος, ιστορικό εξετάσεων, ορόσημα και δικά σου θέματα θα χαθούν, και αυτό δεν αναιρείται. Συμβουλή: κράτα πρώτα αντίγραφο με το «Αντίγραφο προφίλ» πιο πάνω.",
        fi: "Nollataanko profiilisi varmasti? Nimi, edistyminen, koehistoria, saavutukset ja omat teemat menetetään – tätä ei voi perua. Vinkki: tee ensin varmuuskopio yläpuolen toiminnolla ”Varmuuskopioi profiili”.",
        pt: "Redefinir mesmo o perfil? Nome, progresso, histórico de provas, conquistas e temas próprios serão perdidos, e isso não pode ser desfeito. Dica: faça antes um backup com “Fazer backup do perfil”, acima.",
        ja: "本当にプロフィールをリセットしますか？ 名前、練習の進み具合、テストの履歴、実績、自作のテーマが失われ、元に戻せません。ヒント：先に、上の「プロフィールをバックアップ」で保存しておきましょう。",
        ko: "프로필을 정말 초기화할까요? 이름, 연습 진도, 테스트 기록, 업적, 내 테마가 사라지고 되돌릴 수 없어요. 팁: 먼저 위의 ‘프로필 백업’으로 백업해 두세요.",
        hu: "Biztosan visszaállítod a profilt? A név, a haladás, a vizsgák, a mérföldkövek és a saját témák elvesznek – ez nem vonható vissza. Tipp: előbb mentsd el a profilodat fent a „Profil mentése” gombbal."
      }
    );
  }
  if (panel) panel.classList.remove("hidden");
  if (confirmBtn) {
    confirmBtn.disabled = true;
    const totalSec = Math.ceil(PROFILE_RESET_CONFIRM_DELAY_MS / 1000);
    confirmBtn.textContent = getProfileResetConfirmLabel(totalSec);
    for (let i = 1; i <= totalSec; i++) {
      profileResetConfirmTimers.push(setTimeout(() => {
        if (!state.resetConfirmArmed) return;
        const left = totalSec - i;
        confirmBtn.textContent = getProfileResetConfirmLabel(left);
        if (left <= 0) confirmBtn.disabled = false;
      }, i * 1000));
    }
  }
  profileResetConfirmTimers.push(setTimeout(disarmProfileResetConfirm, PROFILE_RESET_CONFIRM_TIMEOUT_MS));
}

function disarmProfileResetConfirm() {
  clearProfileResetConfirmTimers();
  state.resetConfirmArmed = false;
  state.resetConfirmReadyAt = 0;
  const btn = document.getElementById("resetProfileBtn");
  const label = document.getElementById("resetProfileBtnLabel");
  const resetLabel = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("space.resetBtn") || "Profil zurücksetzen")
    : "Profil zurücksetzen";
  if (label) label.textContent = resetLabel;
  btn?.classList.remove("is-confirm-armed", "is-cancel-mode");
  document.getElementById("profileResetConfirmPanel")?.classList.add("hidden");
  const confirmBtn = document.getElementById("profileResetConfirmBtn");
  if (confirmBtn) confirmBtn.disabled = true;
}

function resetUserProfile() {
  if (isHearingComparisonActive()) setModalVisibility(null);
  state.heroQuoteContext = null;
  state.profile = createDefaultProfile();
  if (typeof invalidateExerciseProgressResetUndo === "function") invalidateExerciseProgressResetUndo();
  // Schwächen-Gewichte sind mit dem neuen Profil leer; das Sitzungs-Gedächtnis ebenfalls leeren
  if (typeof clearSessionReviewMemory === "function") clearSessionReviewMemory();
  // Übungsstand (Stufen & Optionen aller Übungen) ebenfalls auf die App-Standards
  applyPracticeProgressToSettings({}, { resetMissing: true });
  const langCfg = typeof getLanguageConfig === "function" ? getLanguageConfig(state.settings.language) : null;
  if (langCfg) {
    if (!state.profile.notationManual) state.profile.notation = langCfg.defaultNotation;
    if (!state.profile.intervalNotationManual) state.profile.intervalNotation = langCfg.defaultIntervalNotation;
  } else if (state.settings.language === "en") {
    if (!state.profile.notationManual) state.profile.notation = "intl";
    if (!state.profile.intervalNotationManual) state.profile.intervalNotation = "intl";
  }
  clearProfileRescueCopy();
  const hadStatsOn = isPracticeStatsEnabled();
  storePracticeStatsChoice(false);
  saveUserProfile(state.profile, { forceOverwrite: true });
  if (state.customThemeEditor) state.customThemeEditor.open = false;
  if (CUSTOM_THEME_SLOT_IDS.includes(state.settings.theme)) {
    state.settings.theme = "waldlichtung";
    saveVisualPrefs(state.settings.appearance, state.settings.theme, state.settings.language);
  }
  state.resetConfirmArmed = false;
  state.appResetConfirmArmed = false;
  state.examHistoryClearArmed = false;
  state.streakState = { count: 0, activeNoticeMilestone: 0, scopeKey: null };
  if (typeof renderStageStreakUI === "function") renderStageStreakUI();
  resetBreakReminderTimer();
  syncBreakReminderControls();
  if (typeof resetMetronomeStateToDefault === "function") resetMetronomeStateToDefault();
  syncPianoSoundControls();
  syncDroneMixControls();
  applyInstrumentMixFromProfile();
  applyThemeAndAppearance();
  applyProfileDisplayChanges();
  renderProfileAccountView();
  renderHomeProfileGreeting();
  disarmProfileResetConfirm();
  disarmAppResetConfirm();
  setSettingsAppResetStatus("");
  setSpaceBackupStatus(hadStatsOn
    ? tr("Lokales Profil auf Standardwerte zurückgesetzt. Die Übungsstatistik ist jetzt ausgeschaltet.", "Local profile reset to defaults. Practice statistics are now turned off.")
    : tr("Lokales Profil auf Standardwerte zurückgesetzt.", "Local profile reset to defaults."));
}

// App-Reset: zweistufig. Der eigentliche Lösch-Knopf liegt unterhalb (andere Stelle)
// und ist erst nach kurzer Sperrzeit aktiv – ein Doppeltipp kann so nichts löschen.
const APP_RESET_CONFIRM_DELAY_MS = 2000;
const APP_RESET_CONFIRM_TIMEOUT_MS = 15000;
let appResetConfirmTimers = [];

function clearAppResetConfirmTimers() {
  appResetConfirmTimers.forEach(id => clearTimeout(id));
  appResetConfirmTimers = [];
}

function getAppResetConfirmLabel(secondsLeft = 0) {
  const base = tr("Endgültig alles löschen", "Permanently delete everything", {
    fr: "Tout effacer définitivement",
    es: "Borrar todo definitivamente",
    it: "Elimina tutto definitivamente", nl: "Alles definitief wissen",
    da: "Slet alt permanent",
    no: "Slett alt permanent",
    pl: "Usuń wszystko na stałe",
    cs: "Definitivně smazat všechno",
    tr: "Her şeyi kalıcı olarak sil",
    uk: "Остаточно видалити все",
    ur: "سب کچھ مستقل طور پر حذف کریں",
    ar: "حذف كل شيء نهائياً",
    sv: "Radera allt permanent",
    el: "Οριστική διαγραφή όλων",
    fi: "Poista kaikki lopullisesti",
    pt: "Excluir tudo definitivamente",
    ja: "すべて完全に削除",
    ko: "모두 완전히 삭제",
    hu: "Minden végleges törlése"
  });
  return secondsLeft > 0 ? `${base} (${secondsLeft})` : base;
}

function armAppResetConfirm() {
  clearAppResetConfirmTimers();
  state.appResetConfirmArmed = true;
  state.appResetConfirmReadyAt = Date.now() + APP_RESET_CONFIRM_DELAY_MS;
  setSettingsAppResetStatus("");

  const btn = document.getElementById("appResetBtn");
  const titleEl = document.getElementById("appResetBtnTitle");
  const subEl = document.getElementById("appResetBtnSub");
  const cancelLabel = tr("Abbrechen", "Cancel", { fr: "Annuler", es: "Cancelar", it: "Annulla", nl: "Annuleren", da: "Annuller", no: "Avbryt", pl: "Anuluj", cs: "Zrušit", tr: "İptal", uk: "Скасувати", ur: "منسوخ کریں", ar: "إلغاء", sv: "Avbryt", el: "Ακύρωση", fi: "Peruuta", pt: "Cancelar", ja: "キャンセル", ko: "취소", hu: "Mégse" });
  if (titleEl) {
    titleEl.textContent = cancelLabel;
    subEl?.classList.add("hidden");
  } else if (btn) {
    btn.textContent = cancelLabel;
  }
  btn?.classList.add("is-cancel-mode");
  const panel = document.getElementById("appResetConfirmPanel");
  const text = document.getElementById("appResetConfirmText");
  const confirmBtn = document.getElementById("appResetConfirmBtn");
  if (text) {
    text.textContent = tr(
      "Wirklich alles löschen? Einstellungen, Themes und Profil gehen verloren – das lässt sich nicht rückgängig machen. Tipp: Sichere vorher dein Profil unter Konto → Datensicherung.",
      "Really delete everything? Settings, themes and your profile will be lost – this cannot be undone. Tip: back up your profile first under Account → Backup.",
      {
        fr: "Vraiment tout effacer ? Réglages, thèmes et profil seront perdus – impossible d’annuler. Astuce : sauvegarde d’abord ton profil dans Compte → Sauvegarde.",
        es: "¿De verdad quieres borrarlo todo? Se perderán los ajustes, los temas y el perfil, y no se puede deshacer. Consejo: guarda antes tu perfil en Cuenta → Copia de seguridad.",
        it: "Vuoi davvero eliminare tutto? Impostazioni, temi e profilo andranno persi: l’operazione non si può annullare. Consiglio: salva prima il tuo profilo in Account → Backup.", nl: "Echt alles wissen? Instellingen, thema's en profiel gaan verloren – dit kun je niet ongedaan maken. Tip: maak eerst een back-up van je profiel via Account → Back-up.",
        da: "Vil du virkelig slette alt? Indstillinger, temaer og profil går tabt – dette kan ikke angres. Tip: Tag sikkerhedskopi af din profil under Konto → Sikkerhedskopi først.",
        no: "Vil du virkelig slette alt? Innstillinger, temaer og profil går tapt – dette kan ikke angres. Tips: Ta sikkerhetskopi av profilen din under Konto → Sikkerhetskopi først.",
        pl: "Na pewno usunąć wszystko? Ustawienia, motywy i profil zostaną utracone – tego nie da się cofnąć. Wskazówka: najpierw zapisz profil w Konto → Kopia zapasowa.",
        cs: "Opravdu smazat všechno? Nastavení, motivy a profil se ztratí – nejde to vrátit zpět. Tip: Nejdřív si profil zálohuj v části Můj profil → Záloha dat.",
        tr: "Her şeyi gerçekten silmek istiyor musun? Ayarlar, temalar ve profilin kaybolacak – bu işlem geri alınamaz. İpucu: Önce Hesap → Yedekleme altından profilini yedekle.",
        uk: "Справді видалити все? Налаштування, теми й профіль буде втрачено – це не можна скасувати. Порада: спершу збережи профіль у Профіль → Резервна копія.",
        ur: "کیا واقعی سب کچھ حذف کرنا ہے؟ سیٹنگز، تھیمز اور پروفائل ختم ہو جائیں گے – اسے واپس نہیں کیا جا سکتا۔ مشورہ: پہلے اکاؤنٹ ← بیک اپ میں اپنا پروفائل محفوظ کریں۔",
        ar: "هل تريد حقاً حذف كل شيء؟ ستُفقد الإعدادات والسمات والملف الشخصي – ولا يمكن التراجع عن هذا الإجراء. نصيحة: احفظ ملفك أولاً من الحساب ← النسخ الاحتياطي.",
        sv: "Vill du verkligen radera allt? Inställningar, teman och din profil försvinner – det går inte att ångra. Tips: säkerhetskopiera först profilen under Konto → Säkerhetskopiering.",
        el: "Θέλεις σίγουρα να τα διαγράψεις όλα; Ρυθμίσεις, θέματα και το προφίλ σου θα χαθούν, και αυτό δεν αναιρείται. Συμβουλή: κράτα πρώτα αντίγραφο του προφίλ σου στον λογαριασμό → «Αντίγραφο και επαναφορά προφίλ».",
        fi: "Poistetaanko varmasti kaikki? Asetukset, teemat ja profiilisi menetetään – tätä ei voi perua. Vinkki: varmuuskopioi ensin profiilisi kohdassa Oma profiili → Varmuuskopiointi.",
        pt: "Excluir mesmo tudo? Ajustes, temas e seu perfil serão perdidos, e isso não pode ser desfeito. Dica: faça antes um backup do perfil em Conta → Backup.",
        ja: "本当にすべて削除しますか？ 設定、テーマ、プロフィールが失われ、元に戻せません。ヒント：先に、アカウント → バックアップでプロフィールを保存しておきましょう。",
        ko: "정말 모두 삭제할까요? 설정, 테마, 프로필이 사라지고 되돌릴 수 없어요. 팁: 먼저 마이페이지 → 백업에서 프로필을 백업해 두세요.",
        hu: "Biztosan mindent törölsz? A beállítások, a témák és a profil elvesznek – ez nem vonható vissza. Tipp: előbb mentsd el a profilodat a Profilom → Adatmentés alatt."
      }
    );
  }
  if (panel) panel.classList.remove("hidden");
  if (confirmBtn) {
    confirmBtn.disabled = true;
    const totalSec = Math.ceil(APP_RESET_CONFIRM_DELAY_MS / 1000);
    confirmBtn.textContent = getAppResetConfirmLabel(totalSec);
    for (let i = 1; i <= totalSec; i++) {
      appResetConfirmTimers.push(setTimeout(() => {
        if (!state.appResetConfirmArmed) return;
        const left = totalSec - i;
        confirmBtn.textContent = getAppResetConfirmLabel(left);
        if (left <= 0) confirmBtn.disabled = false;
      }, i * 1000));
    }
  }
  appResetConfirmTimers.push(setTimeout(disarmAppResetConfirm, APP_RESET_CONFIRM_TIMEOUT_MS));
}

function disarmAppResetConfirm() {
  clearAppResetConfirmTimers();
  state.appResetConfirmArmed = false;
  state.appResetConfirmReadyAt = 0;
  const btn = document.getElementById("appResetBtn");
  const titleEl = document.getElementById("appResetBtnTitle");
  const subEl = document.getElementById("appResetBtnSub");
  const resetLabel = typeof getStaticI18nText === "function"
    ? (getStaticI18nText("settings.appResetHeading") || "App zurücksetzen")
    : "App zurücksetzen";
  if (titleEl) {
    titleEl.textContent = resetLabel;
    subEl?.classList.remove("hidden");
  } else if (btn) {
    btn.textContent = resetLabel;
  }
  btn?.classList.remove("is-confirm-armed", "is-cancel-mode");
  document.getElementById("appResetConfirmPanel")?.classList.add("hidden");
  const confirmBtn = document.getElementById("appResetConfirmBtn");
  if (confirmBtn) confirmBtn.disabled = true;
}

function performFullAppReset() {
  if (isHearingComparisonActive()) setModalVisibility(null);
  if (typeof stopMetronome === "function") stopMetronome();
  if (typeof stopPlayback === "function") {
    stopPlayback();
  } else {
    audioEngine?.stopPlayback?.();
    state.isPlaying = false;
    updatePlayButtonUI?.(false);
  }

  state.appResetConfirmArmed = false;
  state.resetConfirmArmed = false;
  state.examHistoryClearArmed = false;
  state.exam = null;
  state.streakState = { count: 0, activeNoticeMilestone: 0, scopeKey: null };
  if (typeof renderStageStreakUI === "function") renderStageStreakUI();

  state.heroQuoteContext = null;
  state.profile = createDefaultProfile();
  if (typeof invalidateExerciseProgressResetUndo === "function") invalidateExerciseProgressResetUndo();
  // Wie beim Erststart: Hell/Dunkel des Systems übernehmen
  state.settings.appearance = "system";
  state.settings.theme = "waldlichtung";
  state.settings.language = "de";
  state.settings.autoNextAfterCorrect = true;
  state.settings.playCorrectAnswerAudio = true;
  state.settings.playWrongAnswerCompare = false;
  state.settings.solfegeAutoNext = true;
  state.settings.melodyAutoNext = true;
  state.settings.rhythmDictationAutoNext = true;
  state.settings.rhythmTapAutoNext = true;
  state.settings.singMatchAutoNext = true;
  state.settings.onboardingDone = false;
  state.settings.explorerMode = false;
  state.settings.explorerPinHash = "";
  if (state.customThemeEditor) state.customThemeEditor.open = false;

  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(VISUAL_PREFS_STORAGE_KEY);
      localStorage.removeItem(PERSONAL_PROFILE_STORAGE_KEY);
      localStorage.removeItem(CUSTOM_THEMES_STORAGE_KEY);
    }
  } catch (_err) {
    // Auf eingeschränkten WebViews ignorieren
  }
  clearProfileRescueCopy();
  forgetPracticeStatsChoice();
  if (typeof clearNativeStorageMirror === "function") {
    clearNativeStorageMirror();
  }
  cleanupSharedProfileBackups({ all: true });
  // Gerätespezifische Einstellungen (MIDI, Tap-Latenz, Vibration, Tastenkürzel, lokale Erinnerungen) und laufende Prüfung beim Reset leeren
  if (typeof clearActiveExamSession === "function") clearActiveExamSession();
  if (typeof clearMasterVolumeForAppReset === "function") clearMasterVolumeForAppReset();
  if (state.master) {
    state.master.volume = typeof MASTER_VOLUME_DEFAULT === "number" ? MASTER_VOLUME_DEFAULT : 0.85;
    state.master.muted = false;
    if (typeof syncMasterVolumeControls === "function") syncMasterVolumeControls();
    audioEngine?.setMasterVolume?.(state.master.volume, state.master.muted);
  }
  setExerciseHaptics(false);
  setKeyShortcutsEnabled(true);
  resetClosingMusicHistory();
  resetListeningPauseHistory();
  if (typeof resetMidiForAppReset === "function") resetMidiForAppReset();
  if (typeof saveTapLatencyExtraMs === "function") saveTapLatencyExtraMs(null);
  if (typeof resetLocalRemindersForAppReset === "function") resetLocalRemindersForAppReset();
  if (typeof clearAndroidWidgetSnapshot === "function") clearAndroidWidgetSnapshot();
  // Übungs-Einstellungen auf Standard, sonst schreibt generateExercise() die alten Stufen sofort zurück
  if (typeof applyPracticeProgressToSettings === "function") {
    applyPracticeProgressToSettings({}, { resetMissing: true });
  }

  clearCustomThemeCssVars();
  applyThemeAndAppearance();
  if (typeof applyStaticDomLanguage === "function") {
    applyStaticDomLanguage("de");
  }
  syncLanguageControls("de");
  syncAnswerSoundToggleUI();
  syncAutoNextControls();
  if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
  syncPianoSoundControls();
  syncDroneMixControls();
  applyInstrumentMixFromProfile();

  hideProfileExportChooser();
  disarmProfileResetConfirm();
  disarmAppResetConfirm();
  setSettingsAppResetStatus("");
  const statusEl = document.getElementById("spaceBackupStatus");
  if (statusEl) {
    statusEl.textContent = "";
    statusEl.classList.add("hidden");
  }

  renderProfileAccountView();
  renderHomeProfileGreeting();
  renderHomeQuickMixBar();
  if (typeof resetMetronomeStateToDefault === "function") resetMetronomeStateToDefault();
  state.updateQuickStartLabel();
  renderKnowledgeHub();
  generateExercise();
  // Damit ein Neustart mitten im Onboarding es nicht überspringt, „Onboarding offen“ ausdrücklich speichern
  saveVisualPrefs(state.settings.appearance, state.settings.theme, "de", true, true, false);

  setModalVisibility(null);
  switchView("home", { animate: false, skipHistoryPush: true });
  replaceAppHistory(null);
  openFirstRunOnboarding();
}

// ---------- MULTI-TAB-SCHUTZ (storage-Event, B-19) ----------
let _crossTabSyncBound = false;
let _lastCrossTabToastAt = 0;

/**
 * Verarbeitet Profil-Änderungen aus einem anderen Browser-Tab, damit paralleles Üben
 * in mehreren Tabs keinen Fortschritt still überschreibt.
 */
function handleExternalProfileStorageChange(rawValue) {
  if (typeof rawValue !== "string" || !rawValue) return false;
  if (typeof getLastPersistedProfileRaw === "function" && rawValue === getLastPersistedProfileRaw()) {
    return false;
  }
  let incoming = null;
  try {
    incoming = readStoredUserProfile(JSON.parse(rawValue));
  } catch (_err) {
    return false;
  }
  const now = Date.now();
  const canToast = now - _lastCrossTabToastAt > 4000;
  const busyInSession = Boolean(state?.exam?.active || state?.customThemeEditor?.open);
  if (busyInSession) {
    // Laufende Prüfung oder Theme-Bearbeitung nicht unterbrechen: _lastPersistedProfileJson bleibt bewusst
    // auf dem eigenen Stand, sodass saveUserProfile() beim nächsten Speichern beide Stände zusammenführt.
    if (canToast && typeof showAppToast === "function") {
      _lastCrossTabToastAt = now;
      showAppToast(tr(
        "Anderer Tab hat dein Profil geändert – Fortschritt wird beim Speichern zusammengeführt.",
        "Another tab updated your profile — progress will be merged when saving."
      ));
    }
    return false;
  }
  state.profile = incoming;
  if (typeof notePersistedProfileRaw === "function") notePersistedProfileRaw(rawValue);
  if (typeof invalidateExerciseProgressResetUndo === "function") invalidateExerciseProgressResetUndo();
  try {
    if (typeof renderHomeProfileGreeting === "function") renderHomeProfileGreeting();
    if (typeof renderHomeQuickMixBar === "function") renderHomeQuickMixBar();
    if (typeof renderHomeTrickyHint === "function") renderHomeTrickyHint();
    if (state.currentView === "space" && typeof renderProfileAccountView === "function") {
      renderProfileAccountView();
    }
    if (state.currentView === "category" && typeof markExerciseNodeProgress === "function") {
      const catContent = document.getElementById("categoryPageContent");
      if (catContent) markExerciseNodeProgress(catContent);
    }
  } catch (_syncErr) {}
  if (canToast && typeof showAppToast === "function") {
    _lastCrossTabToastAt = now;
    showAppToast(tr("Profil aus anderem Tab übernommen.", "Profile synced from another tab."));
  }
  return true;
}

function initCrossTabProfileSync() {
  if (_crossTabSyncBound || typeof window === "undefined" || typeof window.addEventListener !== "function") return;
  _crossTabSyncBound = true;
  window.addEventListener("storage", (event) => {
    if (!event || event.key !== PERSONAL_PROFILE_STORAGE_KEY) return;
    handleExternalProfileStorageChange(event.newValue);
  });
}
