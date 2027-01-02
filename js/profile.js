/**
 * Lauscher • Mixer-Sync, Home-Schnellmix, Pausen-Erinnerung, Konto, Toasts & Reset
 *
 * Auswahlmenüs liegen in js/profile-dropdowns.js, der Farbdesigner in
 * js/custom-theme-editor.js und Export/Import/Multi-Tab-Schutz in js/profile-backup.js.
 */

"use strict";

// Stimmgerät und Bordun teilen die Einstellungen, unabhängig von der Ladereihenfolge.
function getTunerPrefs() {
  const raw = state.profile?.tuner || {};
  let instrument = TUNER_INSTRUMENTS[raw.instrument] ? raw.instrument : null;
  if (!instrument) {
    // Erstes Öffnen: Instrument aus dem Musiker-Profil ableiten
    const insts = state.profile?.instruments || [];
    instrument = insts.includes("Gitarre") ? "guitar"
      : (insts.includes("Bass") ? "ebass"
        : (insts.includes("Klavier") ? "piano"
          : (insts.includes("Bläser") ? "winds"
            : (insts.includes("Streicher") ? "violin"
              : (insts.includes("Gesang") ? "voice" : "chromatic")))));
  }
  const tunings = TUNER_INSTRUMENTS[instrument].tunings;
  const tuning = tunings ? (tunings[raw.tuning] ? raw.tuning : Object.keys(tunings)[0]) : "";
  const a4 = Math.max(TUNER_A4_MIN, Math.min(TUNER_A4_MAX, Math.round(Number(raw.a4) || TUNER_A4_DEFAULT)));
  const mode = raw.mode === "single" ? "single" : "auto";
  const targetMidi = Number.isFinite(Number(raw.targetMidi)) ? Math.max(21, Math.min(108, Math.round(Number(raw.targetMidi)))) : 69;
  const displayMode = raw.displayMode === "strobe" ? "strobe" : "gauge";
  const transposition = TUNER_TRANSPOSITIONS[raw.transposition] ? raw.transposition : "C";
  const guitarSweetened = Boolean(raw.guitarSweetened);
  const pianoStretch = Boolean(raw.pianoStretch);
  return { instrument, tuning, a4, mode, targetMidi, displayMode, transposition, guitarSweetened, pianoStretch };
}

function setTunerPrefs(patch) {
  if (!state.profile) return;
  state.profile.tuner = { ...getTunerPrefs(), ...patch };
  saveUserProfile(state.profile);
}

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
      4: tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: 4, lbl: tr("Alle Dur-Intervalle", "All Major Intervals") }),
      5: tf("Stufe {lvl} ({lbl})", "Level {lvl} ({lbl})", { lvl: 5, lbl: tr("Alle Intervalle", "All Intervals") }),
      6: `${tr("Moll", "Minor")} 1 (${tr("Einsteiger", "Beginner")})`,
      7: `${tr("Moll", "Minor")} 2 (${tr("Moll 1–4", "Minor 1–4")})`,
      8: `${tr("Moll", "Minor")} 3 (${tr("Moll 5–8", "Minor 5–8")})`,
      9: `${tr("Moll", "Minor")} 4 (${tr("Alle Moll-Intervalle", "All Minor Intervals")})`,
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
  } else if (isAuralMode(mode) || isTabMode(mode) || isPhraseListeningMode(mode) || mode === "jazz-voicings" || mode === "jazz-progressions" || mode === "jazz-phrases" || mode === "melody-chords" || mode === "voice-listening" || mode === "cadence-dictation") {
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
  renderHomeLessonRow();
  if (typeof renderHomeReturnRow === "function") renderHomeReturnRow();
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
  bindOutsideDismiss({
    isOpen: () => Boolean(_openMixMenuId),
    isInside: (ev) => Boolean(ev.target?.closest?.(".account-mix-menu, [data-mix-menu], [data-saved-ex-menu]")),
    onDismiss: () => closeProfileMixMenu(),
    onEscape: () => {
      const btnId = _openMixMenuId;
      closeProfileMixMenu();
      const esc = CSS.escape(btnId);
      document.querySelector(`[data-mix-menu="${esc}"], [data-saved-ex-menu="${esc}"]`)?.focus();
    }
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

// Leeres Profil ohne Übung: „Profil bearbeiten“ im Konto hervorheben (früher klappte das Formular automatisch auf)
function shouldAutoOpenProfileEdit(profile) {
  if (!profile || typeof profile !== "object") return false;
  return !String(profile.name || "").trim() && profile.hasPracticed === false;
}

// ---------- Konto-Blatt (#accountSheetBackdrop) ----------
// Ein Fenster für alles, was früher in den Konto-Karten aufklappte: Profil bearbeiten, Meilenstein-Sammlung,
// Prüfungsverlauf, neuer Mix und Farb-Editor. Die Inhalte bleiben dauerhaft im DOM (IDs unverändert),
// sichtbar ist nur das Panel der geöffneten Art.
const ACCOUNT_SHEET_KINDS = ["profile", "achievements", "day", "exams", "mix", "theme", "privacy", "sync"];
// Titel des Blatts = bereits übersetzter Text aus dem Konto (keine eigenen Übersetzungen nötig)
const ACCOUNT_SHEET_TITLE_SOURCES = {
  profile: "#spaceProfileEditBtn span",
  achievements: "#spaceAchievementsHeading",
  exams: "#spaceExamHistoryHeading",
  mix: "#mixNewRowTitle",
  theme: "#spaceThemesHeading",
  privacy: "#spaceBackupHeading",
  sync: "#deviceSyncRowTitle"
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
  } else if (kind === "exams") {
    if (typeof renderExamHistoryCard === "function") {
      if (typeof runLazyModuleInitOnce === "function") runLazyModuleInitOnce("exam-review");
      renderExamHistoryCard();
    } else if (typeof ensureLazyModuleLoaded === "function") {
      ensureLazyModuleLoaded("exam-review").then((ok) => {
        if (ok && _accountSheetKind === "exams" && typeof renderExamHistoryCard === "function") {
          renderExamHistoryCard();
        }
      });
    }
  } else if (kind === "theme") {
    if (typeof renderCustomThemeSection === "function") {
      if (typeof runLazyModuleInitOnce === "function") runLazyModuleInitOnce("custom-theme-editor");
      renderCustomThemeSection();
    } else if (typeof ensureLazyModuleLoaded === "function") {
      ensureLazyModuleLoaded("custom-theme-editor").then((ok) => {
        if (ok && _accountSheetKind === "theme" && typeof renderCustomThemeSection === "function") {
          renderCustomThemeSection();
        }
      });
    }
  } else if (kind === "mix") {
    populateMixCreatorControls();
    if (typeof renderMixBuilderSheet === "function") renderMixBuilderSheet();
  }

  if (!alreadyOpen) {
    setModalVisibility("accountSheet");
    pushAppHistory("accountSheet");
  }
  if (kind === "sync") renderDeviceSync();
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
  if (kind === "sync") resetDeviceSyncPanel();
  if (state.customThemeEditor?.open && typeof closeCustomThemeEditor === "function") {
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

function renderProfileAccountView(options = {}) {
  const p = state.profile || createDefaultProfile();
  // Maskottchen und Karten stehen nur im Konto. switchView zeichnet sie beim Öffnen, vorher sieht sie niemand.
  // Felder in Einstellungen und Blättern darunter sind auch aus anderen Ansichten erreichbar und immer aktuell.
  const isAccountOpen = state.currentView === "space";
  if (isAccountOpen && !options.keepMascot) {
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

  if (typeof renderExamHistoryCard === "function") renderExamHistoryCard();
  if (typeof renderProfileTitleSelector === "function") renderProfileTitleSelector();
  if (isAccountOpen) {
    if (typeof renderSpaceAchievementsCard === "function") renderSpaceAchievementsCard();
    if (typeof renderSpaceOverviewCard === "function") renderSpaceOverviewCard();
    if (typeof renderSpaceLearningPathSection === "function") renderSpaceLearningPathSection();
  }
  if (typeof syncProgressHintsSettingsUI === "function") syncProgressHintsSettingsUI();
  renderPracticeStatsSettings();
  if (typeof syncCategoryDetailsUI === "function") syncCategoryDetailsUI();
  renderProfileMixes();
  renderMixCreatorDropdowns();
  if (typeof renderCustomThemeSection === "function") renderCustomThemeSection();
  if (typeof syncHomeworkRoleCopy === "function") syncHomeworkRoleCopy();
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
function queueAppToast(...toast) {
  if (document.getElementById("appToast")?.classList.contains("is-visible")) _appToastQueue.push(toast);
  else showAppToast(...toast);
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
  if (typeof isHearingComparisonActive === "function" && isHearingComparisonActive()) setModalVisibility(null);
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
  clearLessonCard();
  clearAppInstallChoice();
  const hadStatsOn = isPracticeStatsEnabled();
  storePracticeStatsChoice(false);
  // Sonst käme der alte Stand mit dem nächsten Abgleich zurück
  const wasSynced = leaveDeviceSync();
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
  setSpaceBackupStatus([
    hadStatsOn
      ? tr("Lokales Profil auf Standardwerte zurückgesetzt. Die Übungsstatistik ist jetzt ausgeschaltet.", "Local profile reset to defaults. Practice statistics are now turned off.")
      : tr("Lokales Profil auf Standardwerte zurückgesetzt.", "Local profile reset to defaults."),
    wasSynced ? tr("Dieses Gerät ist jetzt vom Abgleich getrennt.", "This device is now disconnected from sync.") : ""
  ].filter(Boolean).join(" "));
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
  if (typeof isHearingComparisonActive === "function" && isHearingComparisonActive()) setModalVisibility(null);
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
  state.settings.playWrongAnswerCompare = true;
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
  clearLessonCard();
  clearAppInstallChoice();
  forgetPracticeStatsChoice();
  leaveDeviceSync();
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
  if (typeof renderKnowledgeHub === "function") renderKnowledgeHub();
  generateExercise();
  // Damit ein Neustart mitten im Onboarding es nicht überspringt, „Onboarding offen“ ausdrücklich speichern
  saveVisualPrefs(state.settings.appearance, state.settings.theme, "de", true, true, false);

  setModalVisibility(null);
  switchView("home", { animate: false, skipHistoryPush: true });
  replaceAppHistory(null);
  openFirstRunOnboarding();
}
