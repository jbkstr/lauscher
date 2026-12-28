// =====================================================
// KATEGORIE-PRÜFUNGSMODUS, AUSWERTUNG & VERLAUF
// =====================================================
"use strict";

function getExamPresetById(categoryKey, levelId = null) {
  const cat = EXAM_CATEGORY_LEVELS[categoryKey];
  if (!cat || !Array.isArray(cat.presets) || cat.presets.length === 0) return null;
  if (!levelId) return cat.presets[0];
  return cat.presets.find(p => p.id === levelId) || cat.presets[0];
}

function getExamPresetTitle(categoryKey, levelId) {
  const preset = getExamPresetById(categoryKey, levelId);
  if (!preset) return tr("Prüfung", "Exam");
  return getExamPresetTitleText(preset);
}

function getExamPresetTitleText(preset) {
  return typeof preset.title === "function" ? preset.title() : tr(preset.title.de, preset.title.en);
}

/** Titel einer abgelegten Prüfung in Verlauf und Tages-Überblick. Kombi-Prüfungen nennen ihren Bereich schon im Stufentitel. */
function getExamEntryTitle(entry) {
  const level = getExamPresetTitle(entry.categoryKey, entry.levelId);
  return entry.categoryKey === "mixed" ? level : `${getCategoryTitle(entry.categoryKey)} · ${level}`;
}

function getExamPresetDesc(preset) {
  if (!preset) return "";
  return typeof preset.desc === "function" ? preset.desc() : tr(preset.desc.de, preset.desc.en);
}

function getLocalizedExamModeName(mode) {
  if (isPhraseListeningMode(mode)) return getLocalizedMixModeLabel(mode);
  if (isNotationTheoryMode(mode)) return notationTheoryTitle(mode);
  if (isNotationIntervalMode(mode)) return getLocalizedMixModeLabel(mode);
  const names = {
    cadence: tr("Kadenzen", "Cadences"),
    "cadence-minor": tr("Kadenzen (Moll)", "Cadences (Minor)"),
    "cadence-endings": tr("Schlussarten", "Cadence Endings"),
    "cadence-endings-minor": tr("Schlussarten (Moll)", "Cadence Endings (Minor)"),
    "cadence-ending": tr("Schlussarten", "Cadence Endings"),
    "interval-melodic": tr("Intervalle (Aufwärts)", "Intervals (Ascending)"),
    "interval-melodic-down": tr("Intervalle (Abwärts)", "Intervals (Descending)"),
    "interval-harmonic": tr("Intervalle (Harmonisch)", "Intervals (Harmonic)"),
    "interval-drone": tr("Intervalle (Grundton-Fläche)", "Intervals (Root Pad)"),
    "chord-arp-up": tr("Akkord-Arpeggio (Aufwärts)", "Chord Arpeggio (Up)"),
    "chord-arp-down": tr("Akkord-Arpeggio (Abwärts)", "Chord Arpeggio (Down)"),
    "interval-chords": tr("Akkordtypen (Gleichzeitig)", "Chord Qualities (Block)"),
    "chord-inversions": tr("Akkord-Umkehrungen", "Chord Inversions"),
    "chord-type-inversion": tr("Akkordtyp + Stellung", "Chord quality + inversion"),
    solfege: tr("Solfège", "Solfège"),
    melody: getCategoryTitle("melody"),
    "modes-scale": tr("Kirchentonarten (Tonleiter)", "Modes (Scale)"),
    "modes-char": tr("Charakterton (Modi)", "Modal Color Tone"),
    "modes-cadence": tr("Modales Akkordpendel", "Modal Chord Loop"),
    "rhythm-meter": tr("Taktarten & Metrum", "Meters & Time Sigs"),
    "rhythm-dictation": tr("Rhythmus-Diktat", "Rhythm Dictation"),
    "rhythm-tap": tr("Rhythmus nachklopfen", "Rhythm Tap-Back"),
    "rhythm-groove": tr("Grooves & Mikro-Timing", "Grooves & Micro-Timing"),
    "prod-tone": tr("Isolierte Frequenzen", "Isolated Frequencies"),
    "prod-eq-noise": tr("EQ-Boost im Pink Noise", "EQ Boost in Pink Noise"),
    "prod-soundstage": tr("Stereobild & Panorama", "Soundstage & Panorama"),
    "prod-eq-mix": tr("EQ im Band-Mix", "EQ in Band Mix"),
    "prod-balance": tr("Lautstärke-Balance", "Volume Balance"),
    "prod-reverb": tr("Halltiefe & Raum", "Reverb Depth & Space"),
    "prod-comp": tr("Kompression & Dynamik", "Compression & Dynamics"),
    "notation-treble": tr("Violinschlüssel", "Treble Clef"),
    "notation-bass": tr("Bassschlüssel", "Bass Clef"),
    "notation-tenor": getLocalizedNotationClefName("tenor"),
    "notation-alto": tr("Altschlüssel", "Alto Clef"),
    "notation-mixed": tr("Schlüssel-Mix", "Clef Mix"),
    "notation-grand": tr("Doppelsystem", "Grand Staff"),
    "notation-chords": tr("Akkorde lesen", "Chord Reading"),
    "notation-symbols": tr("Symbole & Begriffe", "Symbols & Markings"),
    "midi-interval": tr("Intervalle spielen", "Play Intervals"),
    "midi-chord": tr("Akkorde greifen", "Play Chords"),
    "midi-scale": tr("Tonleitern & Modi spielen", "Play Scales & Modes")
  };
  // Nicht jede Übung hat eine Prüfung: sonst gilt der Name aus dem Übungsregister, nie der interne Schlüssel
  return names[mode] || getExerciseModeLocalizedName(mode);
}

function getCategoryBestExamPercent(categoryKey, levelId = null) {
  const list = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  let best = null;
  list.forEach(entry => {
    if (!entry || entry.categoryKey !== categoryKey) return;
    if (levelId && entry.levelId !== levelId) return;
    const pct = Number(entry.percent);
    if (Number.isFinite(pct) && (best === null || pct > best)) {
      best = pct;
    }
  });
  return best;
}

// ---------- WIEDERHOLUNGSPRÜFUNG (profile.examRefresh, Format in js/catalogs.js) ----------
// Bestanden (isExamPassed) → nach 60 Tagen fragt die Prüfungskarte sanft nach einer Wiederholung,
// nach bestandener Wiederholung nach 180 Tagen, danach gilt die Stufe als dauerhaft verfestigt (due === 0).
// Eine nicht bestandene fällige Wiederholung zählt nicht als Durchfallen: Sie geht sanft eine Intervallstufe
// zurück. Freiwillige Prüfungen vor dem Fällig-Tag verschieben den nächsten Termin (bestanden) bzw. ändern nichts.
// Höhere bestandene Prüfungen derselben Gruppe überdecken niedrigere (Frontier-Prinzip), und eine bestandene
// Prüfung frischt die zugehörigen Übungsstufen gleich mit auf.
const EXAM_COMBINED_TONALITY_PRESETS = new Set([
  "interval_major_minor",
  "interval_l3",
  "solfege_major_minor"
]);

/** Neuer Eintrag [stufe, fällig-tag, bestanden-tag] nach einer Prüfung (null = kein Eintrag) */
function getNextExamRefreshState(prev, percent, today) {
  const intervals = EXAM_REFRESH_INTERVAL_DAYS;
  const doneStage = intervals.length;
  const passed = isExamPassed(percent);
  if (!Array.isArray(prev)) return passed ? [0, today + intervals[0], today] : null;
  const [stage, due, passedDay] = prev;
  if (stage >= doneStage && due === 0) {
    return passed ? [doneStage, 0, today] : prev;
  }
  const safeStage = Math.max(0, Math.min(intervals.length - 1, Number.isInteger(stage) ? stage : 0));
  const isDue = due > 0 && today >= due;
  if (passed) {
    if (isDue) {
      if (safeStage >= intervals.length - 1) return [doneStage, 0, today];
      const next = safeStage + 1;
      return [next, today + intervals[next], today];
    }
    return [safeStage, today + intervals[safeStage], today];
  }
  if (!isDue) return prev;
  const back = Math.max(0, safeStage - 1);
  return [back, today + intervals[back], passedDay];
}

/** Ermittelt die Übungsstufen-Schlüssel, die eine Prüfung direkt abprüft (für automatisches Mit-Auffrischen) */
function getExamPresetCoveredNodeKeys(categoryKey, levelId) {
  if (typeof getPracticeNodeKeyFromSettings !== "function") return [];
  const preset = EXAM_CATEGORY_LEVELS[categoryKey]?.presets?.find(p => p.id === levelId);
  if (!preset || !isExamPresetRefreshable(preset)) return [];
  const keys = new Set();
  const addFromConfig = (mode, apply) => {
    if (!mode) return;
    const cfg = { ...(state?.settings || {}), ...(apply || {}), mode, rhythmTapReadMode: false };
    const key = getPracticeNodeKeyFromSettings(cfg);
    if (key) keys.add(key);
  };
  if (Array.isArray(preset.slots) && preset.slots.length) {
    preset.slots.forEach(slot => addFromConfig(slot.mode, slot.apply));
  } else if (Array.isArray(preset.modes)) {
    const baseApply = preset.apply || {};
    const cycle = Array.isArray(preset.difficultyCycle) && preset.difficultyCycle.length ? preset.difficultyCycle : null;
    preset.modes.forEach(mode => {
      if (cycle && mode.startsWith("interval-")) {
        cycle.forEach(lvl => addFromConfig(mode, { ...baseApply, intervalDifficulty: lvl }));
      } else {
        addFromConfig(mode, baseApply);
      }
    });
  }
  return [...keys];
}

/** Prüft, ob eine höhere Prüfungsstufe innerhalb derselben Kategorie eine niedrigere überdeckt */
function doesExamPresetCover(categoryKey, higherPreset, lowerPreset) {
  if (!higherPreset || !lowerPreset || higherPreset.id === lowerPreset.id) return false;
  if (!isExamPresetRefreshable(higherPreset) || !isExamPresetRefreshable(lowerPreset)) return false;
  const hGroup = higherPreset.examGroup || "";
  const lGroup = lowerPreset.examGroup || "";
  if (hGroup !== lGroup) return false;
  const hNum = Number(higherPreset.levelNumber) || 0;
  const lNum = Number(lowerPreset.levelNumber) || 0;
  if (!(hNum > lNum)) return false;
  if (categoryKey === "chords" && hGroup === "range") {
    return higherPreset.id === "chords_exam_type_inv_all" && lowerPreset.id === "chords_exam_type_inv_triads";
  }
  if (categoryKey === "cadence" && hGroup === "range") {
    if (higherPreset.id === "cadence_inversions" || lowerPreset.id === "cadence_inversions") return false;
  }
  const hMinor = isExamMinorPreset(higherPreset);
  const lMinor = isExamMinorPreset(lowerPreset);
  if (hMinor !== lMinor) {
    return !hMinor && EXAM_COMBINED_TONALITY_PRESETS.has(higherPreset.id);
  }
  return true;
}

/** Nach einer abgeschlossenen Prüfung aufrufen; true = fällige Wiederholung bestanden */
function recordExamRefreshResult(categoryKey, levelId, percent) {
  if (!state?.profile) return false;
  const key = getExamRefreshKey(categoryKey, levelId);
  if (!getExamRefreshPreset(key)) return false;
  if (!state.profile.examRefresh || typeof state.profile.examRefresh !== "object" || Array.isArray(state.profile.examRefresh)) {
    state.profile.examRefresh = {};
  }
  const today = getLevelStatsDay();
  const prev = state.profile.examRefresh[key] || null;
  const next = getNextExamRefreshState(prev, percent, today);
  if (next) state.profile.examRefresh[key] = next;
  if (isExamPassed(percent) && typeof markPracticeNodesFresh === "function") {
    markPracticeNodesFresh(getExamPresetCoveredNodeKeys(categoryKey, levelId), today);
  }
  return Boolean(prev && prev[1] > 0 && today >= prev[1] && isExamPassed(percent));
}

/** Fällige Wiederholungen einer Kategorie (nur sichtbare, nicht von höheren bestandenen überdeckte Stufen) */
function getDueExamRefreshLevels(categoryKey) {
  const all = state?.profile?.examRefresh;
  const cat = EXAM_CATEGORY_LEVELS[categoryKey];
  if (!all || !cat) return [];
  if (typeof isProgressHintsEnabled === "function" && !isProgressHintsEnabled()) return [];
  const presets = typeof filterExplorerExamPresets === "function" ? filterExplorerExamPresets(categoryKey, cat.presets) : cat.presets;
  const passedPresets = cat.presets.filter(p => Array.isArray(all[getExamRefreshKey(categoryKey, p.id)]));
  const today = getLevelStatsDay();
  return presets
    .map(preset => ({ preset, rec: all[getExamRefreshKey(categoryKey, preset.id)] }))
    .filter(item => Array.isArray(item.rec) && item.rec[1] > 0 && today >= item.rec[1])
    .filter(item => !passedPresets.some(other => doesExamPresetCover(categoryKey, other, item.preset)))
    .map(item => ({ preset: item.preset, dueDay: item.rec[1], daysSincePass: today - item.rec[2] }))
    .sort((a, b) => a.dueDay - b.dueDay);
}

function formatExamDuration(sec) {
  const clean = Math.max(0, Math.round(Number(sec) || 0));
  const mins = Math.floor(clean / 60);
  const secs = clean % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// Datum & Uhrzeit im Format der App-Sprache (z. B. „19.11.2026, 14:30“ / „19 Nov 2026, 14:30“)
function formatExamDate(ts) {
  const d = new Date(Number(ts) || Date.now());
  try {
    const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
    const locale = (typeof getLanguageConfig === "function" && getLanguageConfig(lang)?.htmlLang) || lang || "de";
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(d);
  } catch (_e) {
    // Rückfall für sehr alte WebViews ohne Intl-Unterstützung
  }
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${dd}.${mm}.${yyyy} • ${hh}:${min}`;
}

function formatExamScoreVal(val) {
  const rounded = Math.round((Number(val) || 0) * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, "");
}

function getExamIconSVG(kind, size = 16) {
  const s = Number(size) || 16;
  const open = `<svg class="exam-svg-icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
  if (kind === "trophy") {
    return `${open}<path d="M7 4.5h10v4.8a5 5 0 0 1-10 0V4.5Z" fill="currentColor" fill-opacity="0.16"/><path d="M7 6.5H4.8a1.8 1.8 0 0 0-1.8 1.8v.4a3.4 3.4 0 0 0 3.4 3.4h.9"/><path d="M17 6.5h2.2a1.8 1.8 0 0 1 1.8 1.8v.4a3.4 3.4 0 0 1-3.4 3.4h-.9"/><path d="M12 14.3v4.2"/><path d="M8.5 19.5h7"/><path d="M9.6 18.5h4.8"/></svg>`;
  }
  if (kind === "medal") {
    return `${open}<path d="M8.5 3.5 10.6 9"/><path d="M15.5 3.5 13.4 9"/><path d="M7 3.5h10"/><circle cx="12" cy="14.5" r="5.5" fill="currentColor" fill-opacity="0.16"/><path d="M12 11.9l.8 1.7 1.8.2-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.2.8-1.7Z" stroke-width="1.5"/></svg>`;
  }
  if (kind === "leaf") {
    return `${open}<path d="M19.5 4.8C13.4 4.8 7 8.4 6.2 15.2c-.2 1.7.7 3.1 2.4 3.2 6.8.3 10.9-5.8 10.9-13.6Z" fill="currentColor" fill-opacity="0.16"/><path d="M5.5 19.5c2.4-2.8 5.6-5.7 9.6-8.2"/></svg>`;
  }
  if (kind === "headphones") {
    return `${open}<path d="M4.5 14v-1.5a7.5 7.5 0 0 1 15 0V14"/><rect x="3.5" y="13.5" width="3.8" height="6" rx="1.8" fill="currentColor" fill-opacity="0.18"/><rect x="16.7" y="13.5" width="3.8" height="6" rx="1.8" fill="currentColor" fill-opacity="0.18"/></svg>`;
  }
  if (kind === "star") {
    return `${open}<path d="M12 3.4l2.55 5.18 5.72.83-4.14 4.03.98 5.7L12 16.45l-5.11 2.69.98-5.7-4.14-4.03 5.72-.83L12 3.4Z" fill="currentColor" fill-opacity="0.22"/></svg>`;
  }
  if (kind === "check") {
    return `${open}<path d="M5 12.6l4.6 4.6L19 7.5" stroke-width="2.4"/></svg>`;
  }
  if (kind === "partial") {
    return `${open}<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16Z" fill="currentColor" stroke="none"/></svg>`;
  }
  if (kind === "cross") {
    return `${open}<path d="M7 7l10 10M17 7L7 17" stroke-width="2.3"/></svg>`;
  }
  if (kind === "skip") {
    return `${open}<path d="M5.5 6.8 13.8 12l-8.3 5.2V6.8Z" fill="currentColor" fill-opacity="0.18"/><path d="M17.5 6.8v10.4" stroke-width="2.2"/></svg>`;
  }
  if (kind === "play") {
    return getLauscherIconSVG("play", { size: s, className: "exam-svg-icon" });
  }
  if (kind === "refresh") {
    return `${open}<path d="M19.2 11.5a7.2 7.2 0 0 1-12.6 4.3"/><path d="M4.8 12.5a7.2 7.2 0 0 1 12.6-4.3"/><path d="M17.8 4.4v4h-4"/><path d="M6.2 19.6v-4h4"/></svg>`;
  }
  if (kind === "compare") {
    return `${open}<path d="M15.8 4.8 19.5 8.5l-3.7 3.7"/><path d="M19.2 8.5H5.5"/><path d="M8.2 19.2 4.5 15.5l3.7-3.7"/><path d="M4.8 15.5h13.7"/></svg>`;
  }
  if (kind === "compass") {
    return `${open}<circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8" fill="currentColor" fill-opacity="0.2"/></svg>`;
  }
  if (kind === "chevron") {
    return `<svg class="exam-row-chevron" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;
  }
  return "";
}

/** Farbe eines Prozentwerts: grün, sobald die Prüfung damit bestanden ist */
function getExamPercentClass(percent) {
  return isExamPassed(percent) ? "is-ok" : (Number(percent) >= 50 ? "is-mid" : "is-low");
}

function getLauschebaerExamBadge(percent) {
  const p = Number(percent) || 0;
  if (p >= 90) {
    return {
      tierCls: "tier-master",
      emblemCls: "is-master",
      iconKey: "trophy",
      title: tr("Lauscher-Meister", "Lauscher Master"),
      sub: tr(
        "Souveränes Gehör! Du erkennst selbst feine Details ruhig und treffsicher.",
        "Commanding ear! You recognize even subtle details calmly and accurately."
      )
    };
  }
  if (isExamPassed(p)) {
    return {
      tierCls: "tier-good",
      emblemCls: "is-medal",
      iconKey: "medal",
      title: tr("Starker Lauscher", "Sharp Listener"),
      sub: tr(
        "Sehr starke Trefferquote! Hör dir in der Rückschau kurz die wenigen Wackler im Vergleich an.",
        "Very strong accuracy! Review the few tricky spots side-by-side below."
      )
    };
  }
  if (p >= 50) {
    return {
      tierCls: "tier-good",
      emblemCls: "is-good",
      iconKey: "leaf",
      title: tr("Guter Kurs", "Solid Progress"),
      sub: tr(
        "Gute Grundlage! Mit der schwächsten Übung kommst du jetzt am schnellsten voran.",
        "Solid foundation! Your weakest exercise is the quickest way forward now."
      )
    };
  }
  return {
    tierCls: "",
    emblemCls: "is-keep",
    iconKey: "headphones",
    title: tr("Dranbleiben lohnt sich", "Keep Listening"),
    sub: tr(
      "Jede Prüfung schärft dein Ohr – vergleiche deine Antworten jetzt direkt in der Hör-Rückschau!",
      "Every exam sharpens your ear — compare your choices directly in the audio review below!"
    )
  };
}

// „Eigene Auswahl“: Felder als Dropdowns im App-Stil. renderExamCustomControls() füllt sie nach dem Aufbau der Seite.
function buildExamCustomFieldsHtml(fields, gridClass = "") {
  return `
    <div class="exam-custom-config">
      <div class="exam-custom-grid${gridClass}">
        ${fields.map(([id, label]) => `
        <div class="exam-custom-field">
          <span id="examCustom-${id}Label">${escapeHtml(label)}</span>
          <div class="field-dropdown-host" data-exam-custom-field="${id}"></div>
        </div>`).join("")}
      </div>
      <div class="exam-custom-preview" data-exam-custom-preview></div>
    </div>
  `;
}

function buildExamCustomIntervalControlsHtml() {
  return buildExamCustomFieldsHtml([
    ["interval-root", tr("Grundton", "Root Key")],
    ["interval-scale", tr("Tonleiter / Modus", "Scale / Mode")],
    ["interval-scope", tr("Umfang", "Range")]
  ]);
}

function buildExamCustomSolfegeControlsHtml() {
  return buildExamCustomFieldsHtml([
    ["solfege-tonality", tr("Tongeschlecht", "Tonality")],
    ["solfege-key", tr("Tonart", "Key")],
    ["solfege-range", tr("Tonraum", "Scale Range")],
    ["solfege-octave", tr("Oktave", "Octave")]
  ], " is-cols-2");
}

function renderExamCustomField(container, id, options, selectedKey, applyChoice) {
  renderFieldDropdown({
    containerEl: container.querySelector(`[data-exam-custom-field="${id}"]`),
    key: `field-exam-${id}`,
    ariaLabelledBy: `examCustom-${id}Label`,
    options,
    selectedKey,
    onSelect: (nextKey) => {
      applyChoice(nextKey);
      renderExamCustomControls(container);
    }
  });
}

function setExamCustomPreview(container, fieldId, text) {
  const previewEl = container.querySelector(`[data-exam-custom-field="${fieldId}"]`)?.closest(".exam-custom-config")
    ?.querySelector("[data-exam-custom-preview]");
  if (previewEl) previewEl.textContent = text;
}

function renderExamCustomControls(container) {
  if (container.querySelector('[data-exam-custom-field="interval-root"]')) renderExamCustomIntervalControls(container);
  if (container.querySelector('[data-exam-custom-field="solfege-key"]')) renderExamCustomSolfegeControls(container);
}

function renderExamCustomIntervalControls(container) {
  const settings = state.settings;
  const curScale = String(settings.intervalCustomScale || "ionian");

  renderExamCustomField(container, "interval-root", [
    { key: "random", label: tr("Zufall (alle 12)", "Random (all 12)") },
    ...MODES_ROOT_MIDI_BY_PC.map((midi, pc) => ({ key: String(pc), label: getModesRootDisplayName(midi) }))
  ], String(settings.intervalCustomRoot ?? "random"), (root) => {
    settings.intervalCustomRoot = root;
  });

  renderExamCustomField(container, "interval-scale", Object.keys(INTERVAL_SCALE_PRESETS).map(scaleId => ({
    key: scaleId, label: getLocalizedIntervalCustomScaleLabel(scaleId)
  })), curScale, (scaleId) => {
    settings.intervalCustomScale = scaleId;
    settings.intervalCustomScope = getEffectiveIntervalCustomScope(scaleId, settings.intervalCustomScope);
    settings.intervalCustomPool = null;
  });

  renderExamCustomField(container, "interval-scope", getIntervalCustomScopeIds(curScale).map(scope => ({
    key: scope, label: getLocalizedIntervalCustomScopeLabel(scope)
  })), getEffectiveIntervalCustomScope(curScale, String(settings.intervalCustomScope || "full")), (scope) => {
    settings.intervalCustomScope = scope;
    settings.intervalCustomPool = null;
  });

  const pool = getActiveIntervalCustomPool();
  setExamCustomPreview(container, "interval-root", tf("Intervall-Auswahl ({n}): {list}", "Interval Pool ({n}): {list}", {
    n: pool.length,
    list: pool.map(k => getLocalizedIntervalDef(k)?.symbol || k).join(" • ")
  }));
}

function renderExamCustomSolfegeControls(container) {
  const settings = state.settings;
  const curTonality = settings.solfegeCustomTonality === "minor" ? "minor" : "major";
  const curRange = ["do-fa", "sol-do", "full"].includes(settings.solfegeCustomRange) ? settings.solfegeCustomRange : "full";
  const keyOrder = ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];

  renderExamCustomField(container, "solfege-tonality", [
    { key: "major", label: tr("Dur", "Major") },
    { key: "minor", label: tr("Moll", "Minor") }
  ], curTonality, (tonality) => {
    settings.solfegeCustomTonality = tonality;
  });

  renderExamCustomField(container, "solfege-key", keyOrder.map(k => ({
    key: k, label: k === "random" ? tr("Zufall (alle 12)", "Random (all 12)") : getKeyDisplayName(k, curTonality)
  })), String(settings.solfegeCustomKey || "C"), (key) => {
    settings.solfegeCustomKey = key;
  });

  renderExamCustomField(container, "solfege-range", [
    { key: "do-fa", label: adaptSolfegeRangeText(tr("Do–Fa (Untere Hälfte)", "Do–Fa (Lower Half)"), curTonality) },
    { key: "sol-do", label: adaptSolfegeRangeText(tr("Sol–Do (Obere Hälfte)", "Sol–Do (Upper Half)"), curTonality) },
    { key: "full", label: adaptSolfegeRangeText(tr("Ganze Tonart (Do–Do)", "Full Scale (Do–Do)"), curTonality) }
  ], curRange, (range) => {
    settings.solfegeCustomRange = range;
  });

  renderExamCustomField(container, "solfege-octave", [
    { key: "single", label: tr("1 Oktave", "1 Octave") },
    { key: "multi", label: tr("Mehrere Oktaven", "Multi-Octave") }
  ], settings.solfegeCustomOctave === "multi" ? "multi" : "single", (octave) => {
    settings.solfegeCustomOctave = octave;
  });

  const scaleSteps = getSolfegeScaleSteps(curTonality);
  const activeSteps = curRange === "do-fa" ? scaleSteps.slice(0, 4) : (curRange === "sol-do" ? scaleSteps.slice(4, 8) : scaleSteps);
  setExamCustomPreview(container, "solfege-key", tf("Aktive Stufen ({n}): {list}", "Active Degrees ({n}): {list}", {
    n: activeSteps.length,
    list: activeSteps.map(st => getSolfegeDisplayLabel(st.syllable, curTonality)).join(" • ")
  }));
}

function isExamMinorPreset(preset) {
  if (!preset) return false;
  return Boolean(
    (preset.badge && typeof preset.badge.en === "string" && preset.badge.en.startsWith("Minor")) ||
    /minor/i.test(String(preset.id || ""))
  );
}

function getCleanExamLevelRowTitle(preset, stripLevelPrefix) {
  const raw = getExamPresetTitleText(preset);
  if (stripLevelPrefix && preset.levelNumber && raw.includes(" • ")) {
    const idx = raw.indexOf(" • ");
    const prefix = raw.slice(0, idx);
    if (prefix.includes(String(preset.levelNumber))) {
      return raw.slice(idx + 3);
    }
  }
  return raw;
}

// Icon-Regelwerk: Stufe = Ziffer, Farbe = Schwierigkeit (Salbei → Pfirsich → Flieder, wie auf den Stufen-Seiten);
// Sonderprüfungen (Spielen, Eigene Auswahl, Meister) = Symbol-Kachel mit voller Pastellfläche.
function getExamLevelTierTone(levelNumber, maxLevel) {
  const num = Number(levelNumber) || 1;
  const max = Math.max(Number(maxLevel) || num, num, 1);
  return ["sage", "peach", "lilac"][Math.min(2, Math.floor(((num - 1) * 3) / max))];
}

// Prüfungsnahe Intervall-Umfänge (examGroup "range") haben eine eigene Stufenzählung 1–3
const EXAM_RANGE_GROUP_MAX_LEVEL = 3;

function buildExamLevelTileHtml(preset, maxLevel) {
  if (preset.examGroup === "play") {
    return `<span class="exam-row-tile t-peach is-icon" aria-hidden="true">${getLauscherIconSVG("type-play", { size: 22 })}</span>`;
  }
  if (preset.examGroup === "range") {
    const tone = getExamLevelTierTone(preset.levelNumber, EXAM_RANGE_GROUP_MAX_LEVEL);
    return `<span class="exam-row-tile t-${tone}" aria-hidden="true">${escapeHtml(String(preset.levelNumber || ""))}</span>`;
  }
  if (preset.isCustomIntervalExam || preset.isCustomSolfegeExam) {
    return `<span class="exam-row-tile t-sage is-icon" aria-hidden="true">${getLauscherIconSVG("type-custom", { size: 22 })}</span>`;
  }
  if (preset.badge && preset.badge.en === "Master") {
    return `<span class="exam-row-tile t-peach is-icon" aria-hidden="true">${getExamIconSVG("trophy", 20)}</span>`;
  }
  const tone = getExamLevelTierTone(preset.levelNumber, maxLevel);
  if (isExamMinorPreset(preset)) {
    return `<span class="exam-row-tile t-${tone} is-stacked" aria-hidden="true"><span class="exam-tile-sub">${escapeHtml(tr("Moll", "Minor"))}</span><span>${escapeHtml(String(preset.levelNumber || ""))}</span></span>`;
  }
  return `<span class="exam-row-tile t-${tone}" aria-hidden="true">${escapeHtml(String(preset.levelNumber || ""))}</span>`;
}

function getSharedExamGroupModes(presets) {
  if (!Array.isArray(presets) || presets.length === 0) return null;
  const firstKey = (presets[0].modes || []).join("|");
  if (!firstKey) return null;
  const allMatch = presets.every(p => (p.modes || []).join("|") === firstKey);
  return allMatch ? presets[0].modes : null;
}

function openExamSetupPage(categoryKey = state.activeCategory, options = {}) {
  if (!categoryKey || !EXAM_CATEGORY_LEVELS[categoryKey] || (categoryKey === "mixed" && isExplorerModeEnabled())) return;
  const wasSameView = state.currentView === "exam-setup";
  const prevExamCategory = state.examSetupCategory;
  const isHistoryNav = Boolean(options.fromHistory);
  const skipHistory = Boolean(options.skipHistoryPush || isHistoryNav);
  if (!options.refreshOnly && !isHistoryNav) {
    if (categoryKey === "mixed") {
      if (Object.prototype.hasOwnProperty.call(options, "returnCategory")) {
        state.examSetupReturnCategory = options.returnCategory || null;
      } else if (wasSameView && prevExamCategory && prevExamCategory !== "mixed") {
        state.examSetupReturnCategory = prevExamCategory;
      } else if (!wasSameView && !options.preserveReturnCategory) {
        state.examSetupReturnCategory = null;
      }
    } else {
      state.examSetupReturnCategory = null;
    }
  }
  state.activeCategory = categoryKey;
  state.examSetupCategory = categoryKey;

  const container = document.getElementById("examSetupContent");
  if (!container) return;

  const catCfg = EXAM_CATEGORY_LEVELS[categoryKey];
  const explorerActive = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  const cfg = explorerActive
    ? { count: 10, feedbackMode: "instant", maxReplays: 0 }
    : (state.examConfig || { count: 10, feedbackMode: "blind", maxReplays: 2 });
  if (explorerActive && state.examConfig) {
    state.examConfig.count = 10;
    state.examConfig.feedbackMode = "instant";
    state.examConfig.maxReplays = 0;
  }
  const visiblePresets = typeof filterExplorerExamPresets === "function"
    ? filterExplorerExamPresets(categoryKey, catCfg.presets)
    : catCfg.presets;
  const examMaxLevelNumber = Math.max(1, ...catCfg.presets
    .filter(p => !p.examGroup && !p.isCustomIntervalExam && !p.isCustomSolfegeExam)
    .map(p => Number(p.levelNumber) || 0));
  const catBest = getCategoryBestExamPercent(categoryKey);
  const catBestHtml = catBest !== null
    ? `<span class="exam-sec-meta">${escapeHtml(tf("Bestwert: {pct} %", "Best: {pct}%", { pct: catBest }))}</span>`
    : "";

  const dueRefresh = new Map(getDueExamRefreshLevels(categoryKey).map(item => [item.preset.id, item]));
  const bestLabel = tr("Bestwert", "Best");

  const renderLevelRow = (preset, sharedModes) => {
    const levelBest = getCategoryBestExamPercent(categoryKey, preset.id);
    const refreshItem = dueRefresh.get(preset.id);
    const refreshHtml = refreshItem
      ? `<span class="exam-level-refresh-note">${getExamIconSVG("refresh", 13)}<span>${escapeHtml(tf(
        "Vor {n} Tagen bestanden – Lust auf eine Wiederholung?",
        "Passed {n} days ago – fancy a repeat?",
        { n: refreshItem.daysSincePass }
      ))}</span></span>`
      : "";
    const pctCls = levelBest !== null ? getExamPercentClass(levelBest) : "";
    const bestHtml = levelBest !== null
      ? `<span class="exam-level-score"><b class="${pctCls}">${escapeHtml(`${levelBest} %`)}</b><small>${escapeHtml(bestLabel)}</small></span>`
      : "";
    const isStandardNumeric = !preset.examGroup && !isExamMinorPreset(preset) && !(preset.badge && preset.badge.en === "Master");
    const rowTitle = getCleanExamLevelRowTitle(preset, isStandardNumeric);
    const showRowModes = categoryKey !== "mixed" && !sharedModes && Array.isArray(preset.modes) && preset.modes.length > 0;
    const rowModesHtml = showRowModes
      ? `<span class="exam-row-modes">${escapeHtml(preset.modes.map(getLocalizedExamModeName).join(" · "))}</span>`
      : "";

    return `
      <button type="button" class="exam-level-row${preset.examGroup === "play" ? " is-play-exam" : ""}" data-exam-level-card="${escapeHtml(preset.id)}" data-start-exam-level="${escapeHtml(preset.id)}">
        ${buildExamLevelTileHtml(preset, examMaxLevelNumber)}
        <span class="exam-level-row-body">
          <span class="exam-level-title">${escapeHtml(rowTitle)}</span>
          <span class="exam-level-desc">${escapeHtml(getExamPresetDesc(preset))}</span>
          ${rowModesHtml}
          ${refreshHtml}
        </span>
        ${bestHtml}
        ${getExamIconSVG("chevron", 18)}
      </button>
    `;
  };

  const renderCustomCard = (preset) => {
    const levelBest = getCategoryBestExamPercent(categoryKey, preset.id);
    const pctCls = levelBest !== null ? getExamPercentClass(levelBest) : "";
    const bestHtml = levelBest !== null
      ? `<span class="exam-level-score"><b class="${pctCls}">${escapeHtml(`${levelBest} %`)}</b><small>${escapeHtml(bestLabel)}</small></span>`
      : "";
    const customBoxHtml = preset.isCustomIntervalExam
      ? buildExamCustomIntervalControlsHtml()
      : (preset.isCustomSolfegeExam ? buildExamCustomSolfegeControlsHtml() : "");
    return `
      <section class="exam-setup-section" data-exam-level-card="${escapeHtml(preset.id)}">
        <div class="exam-sec-head">
          <h2 class="exam-sec-title">${escapeHtml(tr("Eigene Zusammenstellung", "Custom Setup"))}</h2>
        </div>
        <div class="exam-card-group exam-custom-card">
          <div class="exam-custom-card-body">
            <div class="exam-custom-head">
              ${buildExamLevelTileHtml(preset, examMaxLevelNumber)}
              <div class="exam-level-row-body">
                <h3 class="exam-level-title">${escapeHtml(getExamPresetTitleText(preset))}</h3>
                <p class="exam-level-desc">${escapeHtml(getExamPresetDesc(preset))}</p>
              </div>
              ${bestHtml}
            </div>
            ${customBoxHtml}
            <button type="button" class="btn-primary-action exam-start-btn" data-start-exam-level="${escapeHtml(preset.id)}">
              ${escapeHtml(tr("Prüfung starten →", "Start Exam →"))}
            </button>
          </div>
        </div>
      </section>
    `;
  };

  const customPresets = visiblePresets.filter(p => p.isCustomIntervalExam || p.isCustomSolfegeExam);
  const listenPresets = visiblePresets.filter(p => !p.examGroup && !p.isCustomIntervalExam && !p.isCustomSolfegeExam);
  const playPresets = visiblePresets.filter(p => p.examGroup === "play");
  const rangePresets = visiblePresets.filter(p => p.examGroup === "range");

  const sharedListenModes = getSharedExamGroupModes(listenPresets);
  const listenHeading = (playPresets.length > 0 || rangePresets.length > 0)
    ? tr("Hören & Erkennen", "Listening & Recognition")
    : tr("Prüfungsstufen", "Exam Levels");
  const listenSubHtml = (sharedListenModes && sharedListenModes.length > 1)
    ? `<p class="exam-sec-sub">${escapeHtml(tf("Enthält: {list}", "Includes: {list}", { list: sharedListenModes.map(getLocalizedExamModeName).join(" · ") }))}</p>`
    : "";

  const listenSectionHtml = listenPresets.length > 0
    ? `
      <section class="exam-setup-section">
        <div class="exam-sec-head">
          <h2 class="exam-sec-title">${escapeHtml(listenHeading)}</h2>
          ${catBestHtml}
        </div>
        ${listenSubHtml}
        <div class="exam-card-group exam-level-list">
          ${listenPresets.map(p => renderLevelRow(p, sharedListenModes)).join("")}
        </div>
      </section>
    `
    : "";

  const sharedRangeModes = getSharedExamGroupModes(rangePresets);
  const rangeSectionHtml = rangePresets.length > 0
    ? `
      <section class="exam-setup-section">
        <div class="exam-sec-head">
          <h2 class="exam-sec-title">${escapeHtml(categoryKey === "chords" || categoryKey === "cadence"
            ? tr("Prüfungsnah", "Exam-style")
            : tr("Nach Umfang (prüfungsnah)", "By range (exam-style)"))}</h2>
        </div>
        <p class="exam-sec-sub">${escapeHtml(categoryKey === "chords"
          ? tr(
            "Akkordtypen und Stellungen im vierstimmigen Satz, wie sie viele Musikprüfungen verlangen.",
            "Chord qualities and inversions in four-part voicing, as many music exams ask for."
          )
          : categoryKey === "cadence"
          ? tr(
            "Schlussarten und Kadenzakkorde mit Umkehrungen, wie sie viele Musikprüfungen verlangen.",
            "Cadence types and cadence chords with inversions, as many music exams ask for."
          )
          : tr(
            "Genau die Intervalle, die viele Musikprüfungen verlangen – nacheinander auf- und abwärts sowie zusammen.",
            "Exactly the intervals many music exams ask for – one after the other, up and down, and together."
          ))}</p>
        <div class="exam-card-group exam-level-list">
          ${rangePresets.map(p => renderLevelRow(p, sharedRangeModes)).join("")}
        </div>
      </section>
    `
    : "";

  const customSectionsHtml = customPresets.map(renderCustomCard).join("");

  const sharedPlayModes = getSharedExamGroupModes(playPresets);
  const playSectionHtml = playPresets.length > 0
    ? `
      <section class="exam-setup-section">
        <div class="exam-sec-head">
          <h2 class="exam-sec-title">${escapeHtml(tr("Aktiv spielen (Keyboard / Bildschirm)", "Active Playing (Keyboard / Screen)"))}</h2>
        </div>
        <p class="exam-sec-sub">${escapeHtml(tr(
          "Spiele deine Antworten direkt auf deinem Keyboard, Digitalpiano oder der Bildschirm-Klaviatur.",
          "Play your answers directly on your keyboard, digital piano or the on-screen keyboard."
        ))}</p>
        <div class="exam-card-group exam-level-list">
          ${playPresets.map(p => renderLevelRow(p, sharedPlayModes)).join("")}
        </div>
      </section>
    `
    : "";

  const configPanelHtml = explorerActive
    ? `
      <section class="exam-setup-section" aria-label="${escapeHtml(tr("Prüfungsoptionen", "Exam options"))}">
        <div class="exam-card-group explorer-exam-banner">
          <div class="exam-explorer-row">
            <span class="exam-row-tile t-sage" aria-hidden="true">${getExamIconSVG("compass", 20)}</span>
            <span class="exam-level-row-body">
              <span class="exam-level-title">${escapeHtml(tr("Entdecker-Prüfung", "Explorer Exam"))}</span>
              <span class="exam-level-desc">${escapeHtml(tr(
                "Entdecker-Prüfung: 10 kurze Fragen mit direktem Sofort-Feedback und unbegrenztem Anhören.",
                "Explorer Exam: 10 short questions with instant feedback and unlimited replays."
              ))}</span>
            </span>
          </div>
        </div>
      </section>
    `
    : `
      <section class="exam-setup-section" aria-label="${escapeHtml(tr("Prüfungsoptionen", "Exam options"))}">
        <div class="exam-sec-head">
          <h2 class="exam-sec-title">${escapeHtml(tr("Prüfungsoptionen", "Exam options"))}</h2>
        </div>
        <div class="exam-card-group exam-config-panel">
          <div class="exam-config-field">
            <span class="exam-config-label">${escapeHtml(tr("Fragenanzahl", "Questions"))}</span>
            <div class="exam-seg exam-seg-3" role="group" aria-label="${escapeHtml(tr("Fragenanzahl", "Questions"))}">
              ${[10, 20, 50].map(n => `
                <button type="button" class="exam-seg-btn ${cfg.count === n ? "active" : ""}" aria-pressed="${cfg.count === n ? "true" : "false"}" data-exam-count="${n}">
                  ${escapeHtml(tf("{n} Fragen", "{n} Questions", { n }))}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="exam-config-field">
            <span class="exam-config-label">${escapeHtml(tr("Rückmeldung", "Feedback Mode"))}</span>
            <div class="exam-seg exam-seg-2" role="group" aria-label="${escapeHtml(tr("Rückmeldung", "Feedback Mode"))}">
              <button type="button" class="exam-seg-btn ${cfg.feedbackMode === "blind" ? "active" : ""}" aria-pressed="${cfg.feedbackMode === "blind" ? "true" : "false"}" data-exam-feedback="blind">
                ${escapeHtml(tr("Auswertung am Ende (Blind)", "Evaluate at End (Blind)"))}
              </button>
              <button type="button" class="exam-seg-btn ${cfg.feedbackMode === "instant" ? "active" : ""}" aria-pressed="${cfg.feedbackMode === "instant" ? "true" : "false"}" data-exam-feedback="instant">
                ${escapeHtml(tr("Sofort-Feedback", "Instant Feedback"))}
              </button>
            </div>
          </div>

          <div class="exam-config-field">
            <span class="exam-config-label">${escapeHtml(tr("Wiederholungs-Limit", "Replay Limit"))}</span>
            <div class="exam-seg exam-seg-2" role="group" aria-label="${escapeHtml(tr("Wiederholungs-Limit", "Replay Limit"))}">
              <button type="button" class="exam-seg-btn ${cfg.maxReplays === 2 ? "active" : ""}" aria-pressed="${cfg.maxReplays === 2 ? "true" : "false"}" data-exam-replays="2">
                ${escapeHtml(tr("Max. 2× anhören", "Max 2 Replays"))}
              </button>
              <button type="button" class="exam-seg-btn ${cfg.maxReplays === 0 ? "active" : ""}" aria-pressed="${cfg.maxReplays === 0 ? "true" : "false"}" data-exam-replays="0">
                ${escapeHtml(tr("Unbegrenzt", "Unlimited"))}
              </button>
            </div>
          </div>
        </div>
      </section>
    `;

  container.innerHTML = `
    <p class="exam-setup-intro">
      ${escapeHtml(tr(
        "1 Versuch pro Frage – prüfungsfest ohne Hilfsschleifen. Am Ende warten dein Ergebnis, die Aufschlüsselung nach Übungen und der direkte Klangvergleich.",
        "1 try per question under exam conditions — no unlimited retries. Afterwards you’ll get a Lauscher summary, breakdown by exercise, and instant audio comparison."
      ))}
    </p>

    ${configPanelHtml}
    ${categoryKey === "mixed" ? `<p class="exam-sec-sub">${escapeHtml(tr(
      "Bei einzelnen Diktaten gilt ein eigenes Wiederholungs-Limit (maximal 2× nachhören).",
      "Some dictation questions have their own replay limit (up to 2 replays)."
    ))}</p>` : ""}

    ${listenSectionHtml}

    ${rangeSectionHtml}

    ${customSectionsHtml}

    ${playSectionHtml}
    ${categoryKey !== "mixed" && !explorerActive ? `
      <section class="exam-setup-section">
        <button type="button" class="btn-secondary-action exam-more-btn" data-open-mixed-exams>
          ${escapeHtml(getCategoryTitle("mixed"))}
        </button>
      </section>` : ""}
  `;
  container.querySelector("[data-open-mixed-exams]")?.addEventListener("click", () => openExamSetupPage("mixed"));

  renderExamCustomControls(container);

  container.querySelectorAll("[data-exam-count]").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = parseInt(btn.dataset.examCount, 10);
      if ([10, 20, 50].includes(val)) {
        state.examConfig.count = val;
        container.querySelectorAll("[data-exam-count]").forEach(b => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-pressed", isAct ? "true" : "false");
        });
      }
    });
  });

  container.querySelectorAll("[data-exam-feedback]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.examConfig.feedbackMode = btn.dataset.examFeedback === "instant" ? "instant" : "blind";
      container.querySelectorAll("[data-exam-feedback]").forEach(b => {
        const isAct = b === btn;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-pressed", isAct ? "true" : "false");
      });
    });
  });

  container.querySelectorAll("[data-exam-replays]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.examConfig.maxReplays = btn.dataset.examReplays === "0" ? 0 : 2;
      container.querySelectorAll("[data-exam-replays]").forEach(b => {
        const isAct = b === btn;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-pressed", isAct ? "true" : "false");
      });
    });
  });

  container.querySelectorAll("[data-start-exam-level]").forEach(btn => {
    btn.addEventListener("click", () => {
      startCategoryExam(categoryKey, btn.dataset.startExamLevel);
    });
  });

  if (!options.refreshOnly) {
    if (wasSameView) {
      state.updateHeaderSubtext();
      if (!skipHistory && typeof appHistoryState !== "undefined" && !appHistoryState.isApplying && prevExamCategory !== categoryKey && typeof pushAppHistory === "function") {
        pushAppHistory(null);
      }
      const viewEl = document.getElementById("viewExamSetup");
      if (viewEl) viewEl.scrollTop = 0;
      window.scrollTo?.(0, 0);
    } else {
      switchView("exam-setup", { skipHistoryPush: skipHistory, fromHistory: isHistoryNav });
    }
  } else {
    state.updateHeaderSubtext();
  }
}

function buildExamQuestionPlan(modes, count) {
  const pool = Array.isArray(modes) && modes.length > 0 ? modes : ["cadence"];
  const total = Math.max(1, Math.min(50, parseInt(count, 10) || 10));
  const plan = [];
  for (let i = 0; i < total; i++) {
    plan.push(pool[i % pool.length]);
  }
  for (let i = plan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = plan[i];
    plan[i] = plan[j];
    plan[j] = tmp;
  }
  return plan;
}

const MIXED_EXAM_ALLOWED_MODES = Object.freeze([
  "interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone",
  "chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion",
  "cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor", "modulation",
  "solfege", "melody", "rhythm-meter", "rhythm-dictation", "rhythm-tap",
  "notation-treble", "notation-bass", "notation-alto", "notation-tenor", "notation-mixed", "notation-grand",
  "notation-interval-melodic", "notation-interval-harmonic", "notation-interval-mixed",
  "notation-chords", "notation-key-id", "notation-scales", "notation-meter", "notation-symbols"
]);

const MIXED_EXAM_DEFAULT_OPTIONS = Object.freeze({
  rhythmTapReadMode: false,
  intervalMelodicThenHarmonic: false,
  melodyStyle: "rhythmic",
  melodyKeyMode: "fixed",
  melodyOctaveMode: "single",
  melodyPulse: true,
  notationKeyMode: "none",
  cadencePos: "last",
  keyMode: "fixed",
  timeSig: "4/4",
  rhythmDictationGuided: false,
  intervalCustomPool: null
});

// Ganzzahlige, gewichtete Verteilung: zunächst jede Quelle einmal, dann nach Soll-Anteil.
function buildMixedExamQuestionSpecs(preset, count = preset?.defaultCount) {
  const slots = preset?.slots || [];
  if (!slots.length || slots.length > 50 || slots.some(slot => {
    if (!MIXED_EXAM_ALLOWED_MODES.includes(slot.mode)) return true;
    const mode = getExerciseModeSpec(slot.mode);
    return !mode.levels.includes(slot.apply?.[mode.levelSettingKey]);
  })) return [];
  const total = Math.max(slots.length, Math.min(50, Math.trunc(Number(count)) || 10));
  const weights = slots.map(slot => Math.max(1, Number(slot.weight) || 1));
  const used = slots.map(() => 0);
  const sum = weights.reduce((a, b) => a + b, 0);
  const specs = [];
  for (let i = 0; i < total; i++) {
    let index = i;
    if (i >= slots.length) {
      index = 0;
      for (let j = 1; j < slots.length; j++) {
        if (weights[j] * (i + 1) / sum - used[j] > weights[index] * (i + 1) / sum - used[index]) index = j;
      }
    }
    const slot = slots[index];
    used[index]++;
    specs.push({
      mode: slot.mode,
      category: getCategoryForMode(slot.mode),
      apply: { ...slot.apply },
      ...(slot.fixedIntervalPool ? { fixedIntervalPool: [...slot.fixedIntervalPool] } : {}),
      ...(Number.isInteger(slot.maxReplays ?? preset.maxReplays) ? { maxReplays: slot.maxReplays ?? preset.maxReplays } : {})
    });
  }
  return specs;
}

function applyMixedExamQuestion(exam, spec) {
  // Jede Frage beginnt mit den ursprünglichen Einstellungen und neutralen Aufgabenoptionen.
  state.settings = { ...exam.prevSettings, ...MIXED_EXAM_DEFAULT_OPTIONS };
  exam.fixedIntervalPool = spec.fixedIntervalPool ? [...spec.fixedIntervalPool] : null;
  exam.useCustomIntervalRoot = false;
  applyExamLevelSettings(spec, spec.mode);
}

function getCurrentExamReplayLimit(exam) {
  return exam?.questionSpecs?.[exam.currentIdx]?.maxReplays ?? exam?.maxReplays ?? 0;
}

function buildExamDifficultyPlan(cycle, count) {
  if (!Array.isArray(cycle) || cycle.length === 0) return null;
  const total = Math.max(1, Math.min(50, parseInt(count, 10) || 10));
  const plan = [];
  for (let i = 0; i < total; i++) {
    plan.push(cycle[i % cycle.length]);
  }
  for (let i = plan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = plan[i];
    plan[i] = plan[j];
    plan[j] = tmp;
  }
  return plan;
}

function applyExamLevelSettings(preset, targetMode, overrideDifficulty = null) {
  if (!state?.settings || !preset) return;
  state.settings.mode = targetMode;
  state.settings.rhythmTapReadMode = false;
  state.settings.intervalMelodicThenHarmonic = false;
  Object.assign(state.settings, preset.apply || {});
  if (Number.isInteger(overrideDifficulty)) {
    if (targetMode === "solfege") {
      state.settings.solfegeDifficulty = overrideDifficulty;
    } else {
      state.settings.intervalDifficulty = overrideDifficulty;
    }
  }
  state.settings.loop = false;
  state.settings.autoNextAfterCorrect = false;
  state.settings.solfegeAutoNext = false;
  state.settings.melodyAutoNext = false;
  state.settings.rhythmDictationAutoNext = false;
  state.settings.rhythmTapAutoNext = false;
  state.settings.singMatchAutoNext = false;
  state.settings.randomBpm = false;
  const stdBpm = getDefaultExerciseBpm(targetMode);
  state.settings.bpm = stdBpm;
  state.activeBpm = stdBpm;
}

function clearExamTimers(examObj = state.exam) {
  if (typeof cancelMidiPlayTimers === "function") cancelMidiPlayTimers();
  if (!examObj) return;
  if (examObj.advanceTimerId !== null && examObj.advanceTimerId !== undefined) {
    clearTimeout(examObj.advanceTimerId);
    examObj.advanceTimerId = null;
  }
  if (examObj.autoPlayTimerId !== null && examObj.autoPlayTimerId !== undefined) {
    clearTimeout(examObj.autoPlayTimerId);
    examObj.autoPlayTimerId = null;
  }
}

function cleanupActiveExamState(options = {}) {
  const prevExam = state.exam;
  if (prevExam) {
    clearExamTimers(prevExam);
    if (options.restoreSettings !== false && prevExam.prevSettings) {
      state.settings = { ...prevExam.prevSettings };
      state.activeBpm = state.settings.bpm || getDefaultExerciseBpm(state.settings.mode);
      state.hasManualExerciseBpm = Boolean(prevExam.prevHasManualBpm);
      syncAutoNextControls();
      state.updateQuickStartLabel();
    }
  }
  state.exam = null;
  clearActiveExamSession();
  syncExamExerciseControls();
}

const EXAM_SESSION_STORAGE_KEY = "lauschebaer_active_exam_v1";
const EXAM_SESSION_MAX_AGE_MS = 12 * 60 * 60 * 1000;

function clearActiveExamSession() {
  try {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem(EXAM_SESSION_STORAGE_KEY);
    }
  } catch (_) {}
}

function saveActiveExamSession() {
  const exam = state?.exam;
  if (!exam || !exam.active) {
    clearActiveExamSession();
    return;
  }
  try {
    if (typeof sessionStorage === "undefined") return;
    const payload = {
      v: 1,
      categoryKey: exam.categoryKey,
      levelId: exam.levelId,
      levelNumber: exam.levelNumber,
      feedbackMode: exam.feedbackMode,
      maxReplays: exam.maxReplays,
      totalQuestions: exam.totalQuestions,
      currentIdx: Math.max(0, Math.min(exam.totalQuestions, exam.questions.length)),
      plan: Array.isArray(exam.plan) ? exam.plan : [],
      isMixed: Boolean(exam.isMixed),
      returnPathId: exam.returnPathId || null,
      questionSpecs: exam.isMixed ? exam.questionSpecs : null,
      difficultyPlan: Array.isArray(exam.difficultyPlan) ? exam.difficultyPlan : null,
      fixedIntervalPool: Array.isArray(exam.fixedIntervalPool) ? exam.fixedIntervalPool : null,
      useCustomIntervalRoot: Boolean(exam.useCustomIntervalRoot),
      solfegeSessionKey: state.solfegeSessionKey || null,
      questions: Array.isArray(exam.questions) ? exam.questions : [],
      startedWallMs: exam.startedWallMs || Date.now(),
      savedAt: Date.now(),
      prevSettings: exam.prevSettings ? { ...exam.prevSettings } : null,
      prevHasManualBpm: Boolean(exam.prevHasManualBpm)
    };
    sessionStorage.setItem(EXAM_SESSION_STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {}
}

function loadSavedExamSession() {
  let rawStr = null;
  try {
    if (typeof sessionStorage === "undefined") return null;
    rawStr = sessionStorage.getItem(EXAM_SESSION_STORAGE_KEY);
  } catch (_) {
    return null;
  }
  if (!rawStr) return null;

  let raw = null;
  try {
    raw = JSON.parse(rawStr);
  } catch (_) {
    clearActiveExamSession();
    return null;
  }
  if (!raw || typeof raw !== "object" || raw.v !== 1) {
    clearActiveExamSession();
    return null;
  }
  const savedAt = Number(raw.savedAt);
  if (!Number.isFinite(savedAt) || (Date.now() - savedAt) > EXAM_SESSION_MAX_AGE_MS || savedAt > Date.now() + 60000) {
    clearActiveExamSession();
    return null;
  }
  const preset = getExamPresetById(raw.categoryKey, raw.levelId);
  if (!preset || preset.id !== raw.levelId) {
    clearActiveExamSession();
    return null;
  }
  const validModes = typeof getPracticeValidModes === "function" ? getPracticeValidModes() : [];
  if (!Array.isArray(raw.plan) || raw.plan.length === 0 || raw.plan.length > 50) {
    clearActiveExamSession();
    return null;
  }
  const plan = raw.plan.filter(m => typeof m === "string" && (validModes.length === 0 || validModes.includes(m)));
  if (plan.length !== raw.plan.length) {
    clearActiveExamSession();
    return null;
  }
  const totalQuestions = Math.max(1, Math.min(50, parseInt(raw.totalQuestions, 10) || plan.length));
  if (totalQuestions !== plan.length) {
    clearActiveExamSession();
    return null;
  }
  const isMixed = raw.categoryKey === "mixed";
  let questionSpecs = null;
  if (isMixed) {
    // Gespeicherte Quellen müssen exakt zur aktuellen Vorlage passen.
    const expected = buildMixedExamQuestionSpecs(preset, totalQuestions);
    if (isExplorerModeEnabled() || raw.isMixed !== true || !Array.isArray(raw.questionSpecs) ||
        JSON.stringify(raw.questionSpecs) !== JSON.stringify(expected) ||
        expected.some((spec, idx) => spec.mode !== plan[idx])) {
      clearActiveExamSession();
      return null;
    }
    if (expected.length !== totalQuestions) {
      clearActiveExamSession();
      return null;
    }
    questionSpecs = expected;
  } else if (raw.isMixed) {
    clearActiveExamSession();
    return null;
  }
  const difficultyPlan = Array.isArray(raw.difficultyPlan) && raw.difficultyPlan.length === totalQuestions
    ? raw.difficultyPlan.map(d => (Number.isInteger(d) ? d : null))
    : null;
  const fixedIntervalPool = Array.isArray(raw.fixedIntervalPool)
    ? raw.fixedIntervalPool.filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k)).slice(0, 16)
    : null;
  const rawQuestions = Array.isArray(raw.questions) ? raw.questions.slice(0, totalQuestions) : [];
  const questions = typeof sanitizeExamReviewItem === "function"
    ? rawQuestions.map((item, idx) => sanitizeExamReviewItem(item, idx)).filter(Boolean)
    : rawQuestions;

  if (isMixed && (questions.length !== rawQuestions.length ||
      questions.some((question, idx) => question.mode !== plan[idx] || question.qIndex !== idx + 1))) {
    clearActiveExamSession();
    return null;
  }

  const basePrev = state?.settings ? { ...state.settings } : {};
  if (raw.prevSettings && typeof raw.prevSettings === "object" && !Array.isArray(raw.prevSettings)) {
    Object.keys(basePrev).forEach(k => {
      if (Object.prototype.hasOwnProperty.call(raw.prevSettings, k)) {
        const val = raw.prevSettings[k];
        if (typeof val === typeof basePrev[k] || basePrev[k] === null) {
          basePrev[k] = val;
        }
      }
    });
  }

  return {
    preset,
    categoryKey: raw.categoryKey,
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    feedbackMode: raw.feedbackMode === "instant" ? "instant" : "blind",
    maxReplays: raw.maxReplays === 0 ? 0 : 2,
    totalQuestions,
    currentIdx: Math.max(0, Math.min(totalQuestions, questions.length)),
    plan,
    isMixed,
    returnPathId: isMixed && getLearningPathSteps(getLearningPathById(raw.returnPathId)).some(
      ({ step }) => step.kind === "exam" && step.category === "mixed" && step.preset === preset.id
    ) ? raw.returnPathId : null,
    questionSpecs,
    difficultyPlan,
    fixedIntervalPool: fixedIntervalPool && fixedIntervalPool.length > 0 ? fixedIntervalPool : null,
    useCustomIntervalRoot: Boolean(raw.useCustomIntervalRoot),
    solfegeSessionKey: typeof raw.solfegeSessionKey === "string" ? raw.solfegeSessionKey : null,
    questions,
    startedWallMs: Number.isFinite(Number(raw.startedWallMs)) ? Number(raw.startedWallMs) : Date.now(),
    prevSettings: basePrev,
    prevHasManualBpm: Boolean(raw.prevHasManualBpm)
  };
}

function restoreActiveExamSessionIfPresent() {
  if (state?.exam?.active) return false;
  const saved = loadSavedExamSession();
  if (!saved) return false;

  state.activeCategory = saved.categoryKey;
  state.examSetupCategory = saved.categoryKey;
  state.exerciseReturnView = "exam-setup";
  if (saved.solfegeSessionKey) state.solfegeSessionKey = saved.solfegeSessionKey;

  state.exam = {
    active: true,
    categoryKey: saved.categoryKey,
    levelId: saved.levelId,
    levelNumber: saved.levelNumber,
    feedbackMode: saved.feedbackMode,
    maxReplays: saved.maxReplays,
    totalQuestions: saved.totalQuestions,
    currentIdx: saved.currentIdx,
    plan: saved.plan,
    isMixed: saved.isMixed,
    returnPathId: saved.returnPathId,
    questionSpecs: saved.questionSpecs,
    difficultyPlan: saved.difficultyPlan,
    fixedIntervalPool: saved.fixedIntervalPool,
    useCustomIntervalRoot: saved.useCustomIntervalRoot,
    questions: saved.questions,
    currentAnswered: false,
    currentPromptPlayedOnce: false,
    currentReplaysUsed: 0,
    startedWallMs: saved.startedWallMs,
    advanceTimerId: null,
    autoPlayTimerId: null,
    prevSettings: saved.prevSettings,
    prevHasManualBpm: saved.prevHasManualBpm
  };

  if (saved.questions.length >= saved.totalQuestions) {
    completeCategoryExam();
    return true;
  }

  const nextMode = saved.plan[saved.currentIdx] || saved.preset.modes?.[0] || "cadence";
  const nextDiff = Array.isArray(saved.difficultyPlan) ? saved.difficultyPlan[saved.currentIdx] : null;
  if (saved.isMixed) applyMixedExamQuestion(state.exam, saved.questionSpecs[saved.currentIdx]);
  else applyExamLevelSettings(saved.preset, nextMode, Number.isInteger(nextDiff) ? nextDiff : null);
  switchView("exercise", { preserveBpm: true, skipExamLoad: true, animate: false, skipHistoryPush: true });
  loadCurrentExamQuestion({ suppressAutoPlay: true });
  if (typeof showAppToast === "function") {
    showAppToast(
      tf(
        "Prüfung wiederhergestellt (Frage {n}/{total}) – tippe auf Abspielen.",
        "Exam restored (question {n}/{total}) — tap Play.",
        { n: saved.currentIdx + 1, total: saved.totalQuestions }
      ),
      "success"
    );
  }
  return true;
}

function startCategoryExam(categoryKey, levelId, options = {}) {
  const preset = getExamPresetById(categoryKey, levelId);
  if (!preset || (categoryKey === "mixed" && (preset.id !== levelId || isExplorerModeEnabled()))) return;

  if (state.exam) {
    cleanupActiveExamState({ restoreSettings: true });
  }

  const explorerActive = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  const cfg = explorerActive
    ? { count: 10, feedbackMode: "instant", maxReplays: 0 }
    : (state.examConfig || { count: 10, feedbackMode: "blind", maxReplays: 2 });
  const isMixed = categoryKey === "mixed";
  const total = explorerActive ? 10 : ([10, 20, 50].includes(cfg.count) ? cfg.count : (preset.defaultCount || 10));
  const questionSpecs = isMixed ? buildMixedExamQuestionSpecs(preset, total) : null;
  if (isMixed && questionSpecs.length !== total) return;
  if (isMixed) prepareAudioNonBlocking();
  const plan = isMixed ? questionSpecs.map(spec => spec.mode) : buildExamQuestionPlan(preset.modes, total);
  const difficultyPlan = buildExamDifficultyPlan(preset.difficultyCycle, total);

  if (categoryKey === "solfege" && typeof getSolfegeLevelConfig === "function") {
    const firstDiff = difficultyPlan ? difficultyPlan[0] : (preset.apply?.solfegeDifficulty || 1);
    if (getSolfegeLevelConfig(firstDiff).keyMode === "session") {
      state.solfegeSessionKey = pickRandomNonCKey(state.solfegeSessionKey);
    }
  }

  state.activeCategory = categoryKey;
  state.examSetupCategory = categoryKey;
  state.exerciseReturnView = "exam-setup";

  state.exam = {
    active: true,
    categoryKey: categoryKey,
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    feedbackMode: cfg.feedbackMode === "instant" ? "instant" : "blind",
    maxReplays: cfg.maxReplays === 0 ? 0 : 2,
    totalQuestions: total,
    currentIdx: 0,
    plan: plan,
    isMixed,
    returnPathId: isMixed ? (options.returnPathId || null) : null,
    questionSpecs,
    difficultyPlan: difficultyPlan,
    fixedIntervalPool: Array.isArray(preset.fixedIntervalPool) ? [...preset.fixedIntervalPool] : null,
    useCustomIntervalRoot: Boolean(preset.isCustomIntervalExam),
    questions: [],
    currentAnswered: false,
    currentPromptPlayedOnce: false,
    currentReplaysUsed: 0,
    startedWallMs: Date.now(),
    advanceTimerId: null,
    autoPlayTimerId: null,
    prevSettings: { ...state.settings },
    prevHasManualBpm: Boolean(state.hasManualExerciseBpm)
  };

  saveActiveExamSession();
  if (isMixed) applyMixedExamQuestion(state.exam, questionSpecs[0]);
  else applyExamLevelSettings(preset, plan[0], difficultyPlan ? difficultyPlan[0] : null);
  switchView("exercise", { preserveBpm: true });
}

// „Nächste Frage“ ersetzt die Transportknöpfe, sobald die Antwort feststeht. Als eigene Zeile im Antwortbereich nähme sie im
// Querformat der Klaviatur die Höhe.
function syncExamPostAnswerDock() {
  const bar = document.getElementById("examPostAnswerBar");
  const isShown = Boolean(state.exam?.active && bar && !bar.classList.contains("hidden"));
  document.getElementById("exerciseDockBar")?.classList.toggle("is-exam-next", isShown);
}

function syncExamExerciseControls() {
  const isExam = Boolean(state?.exam?.active);
  document.getElementById("viewExercise")?.classList.toggle("is-mixed-exam", isExam && Boolean(state.exam.isMixed));
  const statusEl = document.getElementById("examStatusBar");
  const abortBanner = document.getElementById("examAbortConfirmBanner");
  const postAnswerBar = document.getElementById("examPostAnswerBar");
  const answerSoundBtn = document.getElementById("answerSoundToggleBtn");
  const listenBtn = document.getElementById("listenOnlyBtn");
  const loopBtn = document.getElementById("loopToggleBtn");
  const keyBtn = document.getElementById("moduleKeyBtn");
  const notationKeyBtn = document.getElementById("moduleNotationKeyBtn");
  const notationPaceBtn = document.getElementById("moduleNotationPaceBtn");
  const timeBtn = document.getElementById("moduleTimeSigBtn");
  const bpmBtn = document.getElementById("moduleBpmBtn");
  const melodyPulseBtn = document.getElementById("melodyPulseBtn");
  const midiDirBtn = document.getElementById("midiDirChipBtn");
  const promptEl = document.getElementById("inputPromptText");

  statusEl?.classList.toggle("hidden", !isExam);
  // „Frage 2 / 10, Welches Intervall?“: In der Prüfung gehört der Zähler zur Frage, die nach dem Wechsel den Fokus bekommt
  if (isExam) promptEl?.setAttribute("aria-labelledby", "examCounterPill inputPromptText");
  else promptEl?.removeAttribute("aria-labelledby");
  if (!isExam) {
    abortBanner?.classList.add("hidden");
    postAnswerBar?.classList.add("hidden");
  }
  syncExamPostAnswerDock();

  const isFreeEntry = Boolean(state.currentExercise?.isNotationEntry || state.currentExercise?.isRhythmEntry || state.currentExercise?.isMelodyDictation || state.currentExercise?.isCadenceDictation);
  if (answerSoundBtn) answerSoundBtn.classList.toggle("hidden", isExam || !hasAnswerSoundToggle(state?.currentExercise?.type) || Boolean(state.currentExercise?.isMelodyDictation));
  listenBtn?.classList.toggle("hidden", isListenOnlyUnavailable());
  if (loopBtn) loopBtn.classList.toggle("hidden", isExam || isFreeEntry);

  [keyBtn, notationKeyBtn, notationPaceBtn, timeBtn, bpmBtn, melodyPulseBtn, midiDirBtn].forEach(btn => {
    if (!btn) return;
    btn.classList.toggle("exam-locked", isExam);
    btn.disabled = isExam;
  });

  if (isExam) {
    closeTransientPopovers();
    if (typeof dismissCadenceKeyHint === "function") dismissCadenceKeyHint(false);
    renderExamStatusBar();
  }
  if (typeof syncExerciseHomeworkButtonVisibility === "function") {
    syncExerciseHomeworkButtonVisibility();
  }
  renderStageStreakUI();
}

function renderExamStatusBar() {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  const replayLimit = getCurrentExamReplayLimit(exam);

  const modePill = document.getElementById("examModePill");
  const counterPill = document.getElementById("examCounterPill");
  const replayPill = document.getElementById("examReplayPill");
  const fillEl = document.getElementById("examProgressFill");

  const curNum = Math.min(exam.currentIdx + 1, exam.totalQuestions);
  const curMode = exam.plan[exam.currentIdx] || state.settings.mode;
  if (modePill) {
    modePill.textContent = getLocalizedExamModeName(curMode);
  }
  if (counterPill) {
    counterPill.textContent = tf("Frage {n} / {tot}", "Question {n} / {tot}", {
      n: curNum,
      tot: exam.totalQuestions
    });
  }
  if (replayPill) {
    replayPill.classList.remove("is-warn", "is-exhausted");
    if (isNotationSymbolsMode(curMode)) {
      replayPill.textContent = tr("Ohne Audio", "Visual");
    } else if (replayLimit === 0) {
      replayPill.textContent = tr("Hören: Unbegrenzt", "Audio: Unlimited");
    } else if (!exam.currentPromptPlayedOnce) {
      replayPill.textContent = tf("1× Start + {left}× nachhören", "1× Start + {left}× replay", { left: replayLimit });
    } else {
      const left = Math.max(0, replayLimit - exam.currentReplaysUsed);
      if (left === 0) {
        replayPill.textContent = tr("Kein Replay mehr", "No replays left");
        replayPill.classList.add("is-exhausted");
      } else {
        replayPill.textContent = tf("Noch {left}× anhören", "{left}× replay left", { left });
        if (left === 1) replayPill.classList.add("is-warn");
      }
    }
  }
  if (fillEl) {
    const done = exam.questions.length;
    const pct = Math.max(0, Math.min(100, Math.round((done / Math.max(1, exam.totalQuestions)) * 100)));
    fillEl.style.width = `${pct}%`;
  }
}

function tryConsumeExamReplay(options = {}) {
  const exam = state?.exam;
  if (!exam || !exam.active) return true;
  const replayLimit = getCurrentExamReplayLimit(exam);

  if (exam.currentAnswered && !options.isInitialAuto) {
    return false;
  }

  if (!exam.currentPromptPlayedOnce) {
    exam.currentPromptPlayedOnce = true;
    renderExamStatusBar();
    return true;
  }

  if (replayLimit === 0) {
    exam.currentReplaysUsed += 1;
    renderExamStatusBar();
    return true;
  }

  if (exam.currentReplaysUsed >= replayLimit) {
    renderExamStatusBar();
    const fnEl = document.getElementById("stageFunctionText");
    if (fnEl && !exam.currentAnswered) {
      fnEl.textContent = tr(
        "Wiederholungs-Limit erreicht – wähle jetzt deine Antwort.",
        "Replay limit reached — please choose your answer now."
      );
      announceForScreenReader(fnEl.textContent);
    }
    return false;
  }

  exam.currentReplaysUsed += 1;
  renderExamStatusBar();
  return true;
}

// Doppeltipp-Schutz: Bis der Ton tatsächlich startet (Audio-Bereitschaft), ist state.isPlaying noch false –
// ein zweiter Tipp in diesem Moment würde sonst eine weitere der begrenzten Wiederholungen verbrauchen.
const EXAM_PLAY_DEBOUNCE_MS = 600;

function triggerExamPlayAction() {
  const exam = state?.exam;
  if (!exam || !exam.active) {
    playSequence();
    return;
  }
  if (exam.currentAnswered) return;
  const now = Date.now();
  if (now - (exam.lastPlayTriggerAt || 0) < EXAM_PLAY_DEBOUNCE_MS) return;
  exam.lastPlayTriggerAt = now;
  playSequence();
}

// Nach dem Fragewechsel zur neuen Frage führen. Liegt der Fokus noch auf einem bedienbaren Element der Übung, bleibt er
// dort und die Frage wird nur angesagt; sonst (Antwort neu gezeichnet, „Nächste Frage“ ausgeblendet) springt er zur Frage.
function focusExamQuestion() {
  const promptEl = document.getElementById("inputPromptText");
  const active = document.activeElement;
  const hasFocus = Boolean(active?.closest?.("#viewExercise, #appBottomBar")) && !active.disabled && active.getClientRects?.().length > 0;
  if (hasFocus) announceFeedbackLines(["", document.getElementById("examCounterPill")?.textContent, promptEl?.textContent]);
  else promptEl?.focus?.({ preventScroll: true });
}

function loadCurrentExamQuestion(options = {}) {
  const exam = state?.exam;
  if (!exam || !exam.active) return;

  clearExamTimers(exam);
  stopPlayback();
  hideExamAbortBanner();
  document.getElementById("examPostAnswerBar")?.classList.add("hidden");
  syncExamPostAnswerDock();

  const preset = getExamPresetById(exam.categoryKey, exam.levelId);
  const planMode = exam.plan[exam.currentIdx] || preset?.modes?.[0] || "cadence";
  const planDiff = Array.isArray(exam.difficultyPlan) ? exam.difficultyPlan[exam.currentIdx] : null;
  if (exam.isMixed) applyMixedExamQuestion(exam, exam.questionSpecs[exam.currentIdx]);
  else applyExamLevelSettings(preset, planMode, Number.isInteger(planDiff) ? planDiff : null);

  exam.currentAnswered = false;
  exam.currentPromptPlayedOnce = false;
  exam.currentReplaysUsed = 0;
  exam.lastPlayTriggerAt = 0;

  generateExercise();
  state.updateHeaderSubtext();
  syncExamExerciseControls();
  focusExamQuestion();

  // Rhythmus-Nachklopfen & Notation warten auf bewusste Nutzereingabe (kein automatisches Zielton-Audio!)
  if (!options.suppressAutoPlay && planMode !== "rhythm-tap" && !isNotationMode(planMode)) {
    exam.autoPlayTimerId = setTimeout(() => {
      if (!state.exam || state.exam !== exam || !exam.active || state.currentView !== "exercise") return;
      if (exam.currentAnswered || exam.currentPromptPlayedOnce) return;
      exam.lastPlayTriggerAt = Date.now(); // ein Tipp direkt beim Autostart zählt nicht als Wiederholung
      playSequence({ examAutoStart: true });
    }, 150);
  }
}

function buildExamChoiceSnapshot(ex, chosenKey) {
  if (!ex) return null;
  const targetKey = ex.targetItem?.key || null;
  const type = ex.type;

  if (type === "modulation") {
    const bars = chords => chords.map(chord => ({ notes: chord.notes, bass: chord.bass }));
    return {
      type,
      activeBpm: 135,
      bars: bars(ex.chords),
      chosenBars: MODULATION_RELATIONS.includes(chosenKey) ? bars(modulationChords(ex, chosenKey)) : null,
      chosenKey,
      targetKey
    };
  }
  if (isNotationTheoryMode(type)) {
    return {
      type, chosenKey, targetKey,
      rootStep: ex.rootStep, meterVariant: ex.meterVariant
    };
  }
  if (type === "cadence") {
    return {
      type: "cadence",
      rootMidi: ex.targetItem?.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      currentKey: state.currentKey,
      activeBpm: state.activeBpm,
      activeTimeSig: state.activeTimeSig,
      targetIndex: ex.targetIndex,
      bars: (ex.bars || []).map(b => ({ symbol: b.symbol, notes: b.notes, bass: b.bass })),
      // Stufe 5 (B6): eigene Wahl im selben Satz-Kontext nachspielen
      ...(ex.voiceLed ? { voiceLed: true, keys: (ex.bars || []).map(b => b.key) } : {}),
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "cadence-ending") {
    return {
      type: "cadence-ending",
      rootMidi: ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      currentKey: state.currentKey,
      activeBpm: state.activeBpm,
      activeTimeSig: state.activeTimeSig,
      tonality: ex.tonality || "major",
      endingLevel: ex.endingLevel || 1,
      degreeKeys: Array.isArray(ex.degreeKeys) ? [...ex.degreeKeys] : [],
      bars: (ex.bars || []).map(b => ({ symbol: b.symbol, notes: b.notes, bass: b.bass })),
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (isChordQualityMode(type)) {
    return {
      type: type,
      rootMidi: ex.targetItem?.rootMidi || 60,
      chordLevel: Number(ex.chordLevel) || 1,
      targetNotes: Array.isArray(ex.targetItem?.notes) ? [...ex.targetItem.notes] : [],
      activeBpm: state.activeBpm,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "chord-type-inversion") {
    return {
      type: type,
      rootMidi: ex.targetItem?.rootMidi || 60,
      currentKey: ex.rootKey || state.currentKey || "C",
      voicing: ex.voicing || "triad",
      targetNotes: Array.isArray(ex.targetItem?.notes) ? [...ex.targetItem.notes] : [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type.startsWith("interval-")) {
    return {
      type: type,
      rootMidi: ex.effectiveRootMidi ?? ex.targetItem?.rootMidi ?? 60,
      directionSign: ex.isMelodicDown ? -1 : 1,
      playHarmonicAfter: Boolean(ex.playHarmonicAfter),
      refNote: ex.targetItem?.refNote || midiToNote(ex.effectiveRootMidi || 60),
      targetNote: ex.targetItem?.targetNote || ex.targetItem?.notes?.[1] || midiToNote(67),
      padNotes: Array.isArray(ex.padNotes) ? [...ex.padNotes] : undefined,
      activeBpm: state.activeBpm,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "chord-inversions") {
    return {
      type: "chord-inversions",
      rootMidi: ex.targetItem?.rootMidi || 60,
      chordKey: ex.chordKey || ex.targetItem?.chordKey || "maj",
      currentKey: ex.rootKey || state.currentKey || "C",
      voicing: ex.voicing || "triad",
      targetNotes: Array.isArray(ex.targetItem?.notes) ? [...ex.targetItem.notes] : [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type.startsWith("modes-")) {
    return {
      type: type,
      rootMidi: ex.rootMidi || 60,
      anchorBass: ex.anchorBass || midiToNote((ex.rootMidi || 60) - 12),
      anchorNotes: Array.isArray(ex.anchorNotes) ? [...ex.anchorNotes] : [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "rhythm-meter") {
    return {
      type: "rhythm-meter",
      activeBpm: state.activeBpm || 90,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "rhythm-groove") {
    return {
      type: "rhythm-groove",
      activeBpm: state.activeBpm || 90,
      grooveKind: ex.grooveKind || "style",
      bars: ex.bars || [],
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-tone") {
    const chosenDef = chosenKey ? getChoiceItem("prod-tone", chosenKey) : null;
    return {
      type: "prod-tone",
      targetFreqHz: ex.targetItem?.freqHz || 1000,
      chosenFreqHz: chosenDef?.freqHz || null,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-eq-noise") {
    const chosenDef = chosenKey ? getChoiceItem("prod-eq-noise", chosenKey) : null;
    return {
      type: "prod-eq-noise",
      targetFreqHz: ex.targetItem?.freqHz || 1000,
      chosenFreqHz: chosenDef?.freqHz || null,
      q: ex.q || 2.8,
      boostDb: ex.boostDb || 4,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-soundstage") {
    return {
      type: "prod-soundstage",
      arrangement: ex.arrangement,
      targetInstrumentId: ex.targetInstrumentId,
      targetPct: ex.targetItem?.pct ?? 0,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-eq-mix") {
    return {
      type: "prod-eq-mix",
      arrangement: ex.arrangement,
      eqScope: ex.eqScope,
      targetInstrumentId: ex.targetInstrumentId,
      freqHz: ex.freqHz,
      gainDb: ex.gainDb,
      q: ex.q,
      makeupGain: ex.makeupGain,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-balance") {
    return {
      type: "prod-balance",
      arrangement: ex.arrangement,
      targetTracks: ex.targetTracks,
      targetInstrumentId: ex.targetInstrumentId,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-reverb") {
    return {
      type: "prod-reverb",
      arrangement: ex.arrangement,
      level: ex.level,
      targetTracks: ex.targetTracks,
      targetInstrumentId: ex.targetInstrumentId,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  if (type === "prod-comp") {
    return {
      type: "prod-comp",
      styleId: ex.styleId,
      level: ex.level,
      arrangement: ex.arrangement,
      compPreset: ex.compPreset,
      chosenKey: chosenKey,
      targetKey: targetKey
    };
  }
  return null;
}

function getExamChoiceDisplayText(mode, key) {
  if (!key) return tr("Übersprungen", "Skipped");
  const item = getChoiceItem(mode, key);
  if (!item) return String(key);
  const sym = item.roman || item.symbol;
  return sym && item.label && sym !== item.label ? `${sym} • ${item.label}` : (item.label || sym || String(key));
}

function getExamPickedTargetLine(chosen, target) {
  return tf("Gewählt: {ch} • Lösung: {tg}", "Picked: {ch} • Target: {tg}", { ch: chosen, tg: target });
}

// Mehrteilige Fragen (Melodie, Rhythmusdiktat): nächste Teilfrage ansagen, bei Sofort-Feedback mit dem Ergebnis davor
function announceExamSlotStep(isCorrect, chosen, target, { stepElId = "inputPromptText", ...options } = {}) {
  const result = state.exam?.feedbackMode === "blind" ? ""
    : (isCorrect ? tr("Richtig!", "Correct!") : getExamPickedTargetLine(chosen, target));
  announceFeedbackLines(["", result, document.getElementById(stepElId)?.textContent], options);
}

// Nach der Antwort ist „Nächste Frage“ der nächste Schritt. Der Fokus geht dorthin, wenn er in der Antwort oder auf der
// Frage lag oder mit dem Neuzeichnen verschwunden ist; andere Knöpfe (Wiedergabe, Abbrechen) behalten ihn. Ausnahme
// Nachklopfen: Ein verspäteter Schlag mit der Leertaste würde sonst das Ergebnis überspringen.
const EXAM_ANSWER_AREA_SELECTOR = "#inputPromptText, #degreeButtonsGrid, #melodyRhythmPicker, #solfegeKeyboardWrap, #midiPlayPadWrap, #soundstageControlWrap";

function focusExamNextButton(nextBtn) {
  if (state.currentExercise?.type === "rhythm-tap") return;
  const active = document.activeElement;
  if (!isControlFocusLost(active) && !active.closest?.(EXAM_ANSWER_AREA_SELECTOR)) return;
  // Kein Fokusring nach Maus oder Tippen
  nextBtn.focus(getFreshPointerInputPoint() ? { preventScroll: true, focusVisible: false } : { preventScroll: true });
}

// resultLine: kürzere oder genauere Ansage, wenn die Bühne nur das Kürzel der Lösung zeigt oder sie doppelt nennt
function showExamPostAnswerNextBar(resultLine = "") {
  const exam = state?.exam;
  const bar = document.getElementById("examPostAnswerBar");
  const nextBtn = document.getElementById("examNextQuestionBtn");
  if (!exam || !exam.active || !bar || !nextBtn) return;
  const isLast = exam.currentIdx >= exam.totalQuestions - 1;
  nextBtn.textContent = isLast ? tr("Auswertung ansehen →", "View Results →") : tr("Nächste Frage →", "Next Question →");
  bar.classList.remove("hidden");
  syncExamPostAnswerDock();
  updatePlayButtonUI(false);
  // Vor der Ansage, sonst unterbricht der Fokuswechsel das Ergebnis
  focusExamNextButton(nextBtn);
  if (resultLine) announceFeedbackLines([document.getElementById("stageSubtext")?.textContent, resultLine]);
  else announceStageFeedback();
  queueFitExerciseLayout(false);
}

function scheduleExamAutoAdvance(delayMs = 260) {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  clearExamTimers(exam);
  exam.advanceTimerId = setTimeout(() => {
    if (!state.exam || state.exam !== exam || !exam.active || state.currentView !== "exercise") return;
    advanceExamQuestion();
  }, Math.max(80, delayMs));
}

function recordExamQuestionEntry(entry) {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  if (exam.feedbackMode === "instant" && entry.status !== "skipped") {
    playExerciseHaptics(state.currentExercise, entry.feedbackCorrect ?? (entry.status === "correct"));
  }
  const idx = exam.questions.length;
  // Moll-Kadenzen laufen als ex.type "cadence" (gemeinsame Wiedergabe & Auswertung). Im Verlauf zählt der
  // Prüfungsmodus – sonst zeigt die Aufschlüsselung „Kadenzen“ und „Schwächstes Modul üben“ startet Dur.
  const planMode = Array.isArray(exam.plan) ? exam.plan[exam.currentIdx] : null;
  const mode = (planMode === "cadence-minor" && entry.mode === "cadence") || (isCadenceEndingMode(planMode) && entry.mode === "cadence-ending")
    ? planMode
    : entry.mode;
  exam.questions.push({
    qIndex: idx + 1,
    mode,
    status: entry.status,
    score: Math.max(0, Math.min(1, Number(entry.score) || 0)),
    chosenKey: entry.chosenKey ?? null,
    targetKey: entry.targetKey ?? null,
    chosenLabel: entry.chosenLabel || "",
    targetLabel: entry.targetLabel || "",
    detailNote: entry.detailNote || "",
    audioSnapshot: entry.audioSnapshot || null
  });
  renderExamStatusBar();
  saveActiveExamSession();
}

function handleExamChoiceAnswer(ex, selectedKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered) return;

  exam.currentAnswered = true;
  ex.isSolved = true;
  state.exerciseSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  const isCorrect = selectedKey === ex.targetItem?.key;
  const targetKey = ex.targetItem?.key || "";
  const chosenDef = getChoiceItem(ex.type, selectedKey);
  const snapshot = buildExamChoiceSnapshot(ex, selectedKey);

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: selectedKey,
    targetKey: targetKey,
    chosenLabel: getExamChoiceDisplayText(ex.type, selectedKey),
    targetLabel: getExamChoiceDisplayText(ex.type, targetKey),
    audioSnapshot: snapshot
  });

  if (exam.feedbackMode === "blind") {
    btnElement?.classList.add("exam-choice-recorded");
    if (ex.type === "chord-type-inversion" && typeof lockChordComboChoiceGrid === "function") {
      lockChordComboChoiceGrid(ex, selectedKey, "exam-choice-recorded");
    }
    if (ex.type === "prod-soundstage" || (typeof isStudioBandMode === "function" && isStudioBandMode(ex.type))) {
      document.querySelectorAll("#soundstageControlWrap button").forEach(el => {
        el.disabled = true;
      });
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = "✓";
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  // Sofort-Feedback innerhalb der Prüfung (1 Versuch!)
  if (isCorrect) {
    btnElement?.classList.add("btn-correct");
    if (ex.type === "chord-type-inversion" && typeof markChordComboAnswerTiles === "function") {
      markChordComboAnswerTiles(ex, selectedKey);
    }
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG!", "CORRECT!");
  } else {
    btnElement?.classList.add("btn-wrong");
    document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
      if (el.dataset.choice === targetKey) el.classList.add("btn-correct");
    });
    if (ex.type === "chord-type-inversion" && typeof markChordComboAnswerTiles === "function") {
      markChordComboAnswerTiles(ex, selectedKey, { revealTarget: true });
    }
    state.lastAnswerWasWrong = true;
    state.wrongAnswerData = { chosen: chosenDef, target: ex.targetItem };
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
  }

  if (ex.type === "prod-soundstage") {
    ex.solved = true;
    if (!isCorrect) {
      if (!Array.isArray(ex.wrongZoneKeys)) ex.wrongZoneKeys = [];
      if (!ex.wrongZoneKeys.includes(selectedKey)) ex.wrongZoneKeys.push(selectedKey);
    }
    if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
    if (typeof renderSoundstageAnswerUI === "function") renderSoundstageAnswerUI(ex);
  } else if (typeof isStudioBandMode === "function" && isStudioBandMode(ex.type)) {
    ex.solved = true;
    if (!isCorrect) {
      if (!Array.isArray(ex.wrongKeys)) ex.wrongKeys = [];
      if (!ex.wrongKeys.includes(selectedKey)) ex.wrongKeys.push(selectedKey);
    }
    const renderMode = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "render") : null;
    const renderAns = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "renderAnswer") : null;
    if (renderMode) renderMode({ ex, phase: isCorrect ? "solved" : "wrong" });
    if (renderAns) renderAns({ ex });
  }

  document.getElementById("stageMainText").textContent = ex.targetItem.roman || ex.targetItem.symbol;
  document.getElementById("stageFunctionText").textContent = ex.type === "notation-meter"
    ? notationMeterExplanation(targetKey)
    : ex.targetItem.label;

  const revealAllNonRef = ex.type === "rhythm-meter" || (ex.type === "rhythm-groove" && ex.grooveKind === "style");
  if (Array.isArray(ex.hiddenIndices) && typeof revealCadenceEndingBars === "function") revealCadenceEndingBars(ex);
  ex.bars.forEach((bar, i) => {
    if (Array.isArray(ex.hiddenIndices)) return;
    if (i === ex.targetIndex || (revealAllNonRef && bar.key !== "ref")) {
      const card = document.getElementById(`barCard_${i}`);
      if (card) {
        const romanEl = card.querySelector(".bar-roman");
        if (romanEl) romanEl.textContent = ex.targetItem.displayMain || ex.targetItem.roman || ex.targetItem.symbol;
        const labelEl = card.querySelector(".bar-label");
        if (labelEl) labelEl.textContent = (ex.type === "chord-inversions" || ex.type === "chord-type-inversion") ? (bar.short || ex.targetItem.short) : ex.targetItem.short;
        card.classList.remove("bar-target");
        card.classList.add("bar-active");
      }
    }
  });

  if (!isCorrect) {
    renderWrongChoiceFeedbackCard(ex, chosenDef, selectedKey, true);
  }

  // Angesagt wird das Kürzel nur, wenn der volle Name nicht selbst damit beginnt („V • Dominante“, aber „3/4-Takt (Walzer)“)
  const getSpokenName = (key) => {
    const { roman, label } = getChoiceItem(ex.type, key) || {};
    return label && (!roman || label.startsWith(roman.replace(/ \(.*/, ""))) ? label : getExamChoiceDisplayText(ex.type, key);
  };
  showExamPostAnswerNextBar(isCorrect
    ? getSpokenName(targetKey)
    : getExamPickedTargetLine(getSpokenName(selectedKey), getSpokenName(targetKey)));
}

/** Stufe samt Ton für die Rückschau, z. B. „Re (Cis4)“ in h-Moll. */
function getExamSolfegeLabel(ex, { syllable, midi }) {
  return `${getSolfegeDisplayLabel(syllable)} (${getKeyNoteName(ex, midi, MELODY_SYLLABLE_DEGREE[syllable], true)})`;
}

function handleExamSolfegeAnswer(ex, clickedKeyDef, keyBtn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.solfegeAnswered) return;

  exam.currentAnswered = true;
  state.solfegeAnswered = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  const target = ex.targetItem;
  const isCorrect = clickedKeyDef.midi === target.midi ||
    (target.syllable === "Do" && clickedKeyDef.syllable === "Do");
  const chosenNoteName = midiToNote(clickedKeyDef.midi);

  recordExamQuestionEntry({
    mode: "solfege",
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: clickedKeyDef.syllable,
    targetKey: target.syllable,
    chosenLabel: getExamSolfegeLabel(ex, clickedKeyDef),
    targetLabel: getExamSolfegeLabel(ex, target),
    audioSnapshot: {
      type: "solfege",
      rootMidi: ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      targetNoteName: target.noteName,
      targetSyllable: target.syllable,
      chosenNoteName: chosenNoteName,
      chosenSyllable: clickedKeyDef.syllable
    }
  });

  if (exam.feedbackMode === "blind") {
    keyBtn?.classList.add("key-exam-recorded");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = getSolfegeDisplayLabel(clickedKeyDef.syllable);
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-wrong", "key-correct");
  });
  const targetEl = document.getElementById(`solfegeKey_${target.midi}`);
  if (isCorrect) {
    (targetEl || keyBtn)?.classList.add("key-correct");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG!", "CORRECT!");
  } else {
    keyBtn?.classList.add("key-wrong");
    targetEl?.classList.add("key-correct");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = getSolfegeDisplayLabel(target.syllable);
  const pickedTargetLine = getExamPickedTargetLine(getSolfegeDisplayLabel(clickedKeyDef.syllable), getSolfegeDisplayLabel(target.syllable));
  document.getElementById("stageFunctionText").textContent = pickedTargetLine;
  showExamPostAnswerNextBar(isCorrect ? "" : pickedTargetLine);
}

function handleExamNotationAnswer(ex, clickedKeyDef, keyBtn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.targetItem) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback();
  state.exerciseSolved = true;
  ex.isSolved = true;

  const target = ex.targetItem;
  const isCorrect = clickedKeyDef?.fromMidi && typeof clickedKeyDef.midiExactOk === "boolean"
    ? clickedKeyDef.midiExactOk
    : Boolean(clickedKeyDef && Number(clickedKeyDef.pc) === Number(target.pc));
  const rawPickedLabel = clickedKeyDef?.noteLabel
    ? String(clickedKeyDef.noteLabel).replace(/\s*\n\s*/g, " / ")
    : "?";
  const chosenDisplay = isCorrect ? target.displayName : rawPickedLabel;
  const chosenNoteName = isCorrect
    ? target.noteName
    : (Number.isFinite(Number(clickedKeyDef?.midi)) ? midiToNote(clickedKeyDef.midi) : null);

  const sigId = normalizeNotationKeySigId(target.keySignatureId || ex.keySignatureId || "none");
  const detailText = sigId !== "none"
    ? `${getLocalizedNotationClefName(target.clefId)} • ${getLocalizedNotationKeySigName(sigId, true)} (${getLocalizedNotationKeySigBadge(sigId, false)})`
    : getLocalizedNotationClefName(target.clefId);

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: chosenDisplay,
    targetKey: target.displayName,
    chosenLabel: chosenDisplay,
    targetLabel: target.displayName,
    detailNote: detailText,
    audioSnapshot: {
      type: ex.type,
      clefId: target.clefId,
      staffStep: target.staffStep,
      accidental: target.accidental,
      keySignatureId: sigId,
      shownAccidental: target.shownAccidental !== undefined ? target.shownAccidental : target.accidental,
      targetNoteName: target.noteName,
      chosenNoteName: chosenNoteName
    }
  });

  if (exam.feedbackMode === "blind") {
    keyBtn?.classList.add("key-exam-recorded");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = chosenDisplay;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-wrong", "key-correct");
  });
  const targetEl = Array.from(document.querySelectorAll("#solfegeKeyboardWrap [data-pc]"))
    .find(el => parseInt(el.dataset.pc, 10) === target.pc) || null;
  const panelEl = document.getElementById("notationStaffPanel");
  panelEl?.classList.remove("is-wrong", "is-correct");

  if (isCorrect) {
    (targetEl || keyBtn)?.classList.add("key-correct");
    panelEl?.classList.add("is-correct");
    audioEngine.playStep([target.noteName], 0.9, null, "interval");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG GELESEN!", "READ CORRECTLY!");
  } else {
    keyBtn?.classList.add("key-wrong");
    targetEl?.classList.add("key-correct");
    panelEl?.classList.add("is-wrong");
    audioEngine.playStep([target.noteName], 0.9, null, "interval");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = target.displayName;
  const pickedTargetLine = getExamPickedTargetLine(chosenDisplay, target.displayName);
  document.getElementById("stageFunctionText").textContent = pickedTargetLine;
  showExamPostAnswerNextBar(isCorrect ? "" : pickedTargetLine);
}

function getNotationPairSnapshot(ex) {
  const target = ex.targetItem;
  const tones = target.tones || target.chordTones;
  return {
    type: ex.type, clefId: target.clefId, keySignatureId: target.keySignatureId || ex.keySignatureId || "none",
    staffStep: tones[0].staffStep, accidental: tones[0].accidental,
    isChord: true, melodic: Boolean(target.melodic),
    chordTonesSpec: tones.map(t => ({ step: t.staffStep, acc: t.accidental, shownAcc: t.shownAccidental })),
    targetNotes: getNotationPlayNotes(target)
  };
}

function handleExamNotationTileAnswer(ex, selectedKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.targetItem) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback();
  state.exerciseSolved = true;
  ex.isSolved = true;

  const target = ex.targetItem;
  const isCorrect = selectedKey === target.key;
  const chosenDef = getChoiceItem(ex.type, selectedKey);
  const chosenDisplay = ex.isIntervalReading ? chosenDef.label : chosenDef?.symbol || selectedKey || "?";
  const sigId = normalizeNotationKeySigId(target.keySignatureId || ex.keySignatureId || "none");
  const baseDetail = `${getLocalizedNotationClefName(target.clefId)}${target.inversionDesc ? ` • ${target.inversionDesc}` : ""}`;
  const detailText = sigId !== "none"
    ? `${baseDetail} • ${getLocalizedNotationKeySigName(sigId, true)} (${getLocalizedNotationKeySigBadge(sigId, false)})`
    : baseDetail;

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: selectedKey,
    targetKey: target.key,
    chosenLabel: chosenDisplay,
    targetLabel: target.displayName,
    detailNote: detailText,
    audioSnapshot: {
      ...getNotationPairSnapshot(ex),
      chosenNotes: chosenDef?.notes || null
    }
  });

  if (exam.feedbackMode === "blind") {
    btnElement?.classList.add("exam-choice-recorded");
    if (ex.type === "chord-type-inversion" && typeof lockChordComboChoiceGrid === "function") {
      lockChordComboChoiceGrid(ex, selectedKey, "exam-choice-recorded");
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = chosenDisplay;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
    el.classList.remove("btn-wrong", "btn-correct");
    if (el.dataset.choice === target.key) el.classList.add("btn-correct");
  });
  const panelEl = document.getElementById("notationStaffPanel");
  panelEl?.classList.remove("is-wrong", "is-correct");

  if (ex.isIntervalReading) playNotationInterval(target.playNotes, target.melodic);
  else audioEngine.playStep(getNotationPlayNotes(target), 1.15, null, "interval");
  if (isCorrect) {
    btnElement?.classList.add("btn-correct");
    panelEl?.classList.add("is-correct");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG GELESEN!", "READ CORRECTLY!");
  } else {
    btnElement?.classList.add("btn-wrong");
    panelEl?.classList.add("is-wrong");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = target.displayName;
  const pickedTargetLine = getExamPickedTargetLine(chosenDisplay, target.displayName);
  document.getElementById("stageFunctionText").textContent = pickedTargetLine;
  showExamPostAnswerNextBar(isCorrect ? "" : pickedTargetLine);
}

function handleExamNotationSymbolAnswer(ex, selectedKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.targetItem) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback({ preserveStage: true });
  state.exerciseSolved = true;
  ex.isSolved = true;

  const target = ex.targetItem;
  const isCorrect = selectedKey === target.key;
  const chosenMeta = ex.symbolChoiceMeta?.[selectedKey];
  const chosenDisplay = ex.promptKind === "flow-order"
    ? (chosenMeta?.text || selectedKey || "?")
    : (ex.promptKind === "meaning-to-symbol"
        ? (chosenMeta ? `${chosenMeta.term} (${chosenMeta.abbr})` : selectedKey)
        : (chosenMeta?.short || selectedKey || "?"));
  const detailText = ex.promptKind === "flow-order"
    ? (target.termLabel || "")
    : `${target.termLabel || ""}${target.abbr ? ` (${target.abbr})` : ""}`;

  recordExamQuestionEntry({
    mode: ex.type,
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: selectedKey,
    targetKey: target.key,
    chosenLabel: chosenDisplay,
    targetLabel: target.displayName,
    detailNote: detailText,
    audioSnapshot: {
      type: "notation-symbols",
      isVisualOnly: true,
      promptKind: ex.promptKind,
      svgKey: ex.svgKey || target.svgKey || null,
      flowScenarioId: ex.flowScenarioId || null,
      promptText: ex.promptKind === "meaning-to-symbol" ? (ex.promptQuestion || "") : (ex.promptTitle || "")
    }
  });

  if (exam.feedbackMode === "blind") {
    btnElement?.classList.add("exam-choice-recorded");
    if (ex.type === "chord-type-inversion" && typeof lockChordComboChoiceGrid === "function") {
      lockChordComboChoiceGrid(ex, selectedKey, "exam-choice-recorded");
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = chosenDisplay;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(260);
    return;
  }

  document.querySelectorAll("#degreeButtonsGrid .degree-btn").forEach(el => {
    el.classList.remove("btn-wrong", "btn-correct");
    if (el.dataset.choice === target.key) el.classList.add("btn-correct");
  });
  const panelEl = document.getElementById("notationStaffPanel");
  panelEl?.classList.remove("is-wrong", "is-correct");

  if (isCorrect) {
    btnElement?.classList.add("btn-correct");
    panelEl?.classList.add("is-correct");
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    document.getElementById("stageSubtext").textContent = tr("RICHTIG!", "CORRECT!");
  } else {
    btnElement?.classList.add("btn-wrong");
    panelEl?.classList.add("is-wrong");
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    document.getElementById("stageSubtext").textContent = tr("NICHT GANZ", "NOT QUITE");
  }
  document.getElementById("stageMainText").textContent = ex.promptKind === "flow-order"
    ? target.displayName
    : `${target.termLabel} (${target.abbr})`;
  document.getElementById("stageFunctionText").textContent = target.explanation || target.shortMeaning || "";
  showExamPostAnswerNextBar(isCorrect ? "" : getExamPickedTargetLine(chosenDisplay, target.displayName));
}

function finalizeExamMelodySlot(ex, idx) {
  const exam = state?.exam;
  const slots = ex?.melodySlots || [];
  const slot = slots[idx];
  const totalSlots = slots.length || 4;
  if (!exam || !slot) return;

  const isDictation = ex.melodyStyle === "dictation";
  const chosenSyl = slot.examPendingSyllable;
  const chosenNoteName = slot.examPendingNoteName || (slot.examPendingMidi ? midiToNote(slot.examPendingMidi) : slot.noteName);
  const chosenRhythm = slot.examPendingRhythm || slot.rhythmKey || "quarter";
  const pitchOk = chosenSyl === slot.syllable;
  const rhythmOk = isDictation ? (chosenRhythm === slot.rhythmKey) : true;

  slot.examAnswered = true;
  slot.examChosenSyllable = chosenSyl;
  slot.examChosenNoteName = chosenNoteName;
  slot.examChosenRhythm = chosenRhythm;
  slot.examPitchCorrect = pitchOk;
  slot.examRhythmCorrect = rhythmOk;
  slot.examCorrect = pitchOk && rhythmOk;
  slot.examSlotScore = isDictation ? ((pitchOk ? 0.5 : 0) + (rhythmOk ? 0.5 : 0)) : (pitchOk ? 1 : 0);
  const formatExamSlot = (s, isTarget) => {
    const syl = getSolfegeDisplayLabel(isTarget ? s.syllable : (s.examChosenSyllable || "?"));
    if (!isDictation) return syl;
    const rk = isTarget ? s.rhythmKey : (s.examChosenRhythm || s.rhythmKey);
    return `${syl} (${getLocalizedMelodyRhythmValue(rk).short})`;
  };

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-pending-pair");
  });

  const keyBtn = slot.examPendingMidi ? document.getElementById(`solfegeKey_${slot.examPendingMidi}`) : null;
  const card = null; // Melodie steht im Notensystem → unten per renderMelodyStaffPanel neu zeichnen
  const divCls = slot.barDivider ? " melody-bar-divider" : "";

  if (exam.feedbackMode === "blind") {
    if (card) {
      card.className = `bar-card exam-slot-neutral tile-selected-pulse${divCls}`;
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      const chipsEl = card.querySelector(".melody-card-chips");
      if (rEl) rEl.textContent = getSolfegeDisplayLabel(chosenSyl);
      if (lEl) lEl.textContent = isDictation ? getLocalizedMelodyRhythmValue(chosenRhythm).short : tr("Erfasst", "Recorded");
      if (chipsEl && isDictation) {
        const cDef = getLocalizedMelodyRhythmValue(chosenRhythm);
        chipsEl.innerHTML = `<span class="melody-rhythm-chip">${getMelodyNoteValueSVG(chosenRhythm, 14, 14)}<span>${cDef.short}</span></span>`;
      }
    }
    keyBtn?.classList.add("key-exam-recorded");
    const cId = audioEngine.playbackId;
    setTimeout(() => {
      if (audioEngine.playbackId === cId) keyBtn?.classList.remove("key-exam-recorded");
    }, 240);
  } else {
    if (slot.examCorrect) slot.solved = true;
    keyBtn?.classList.add(pitchOk ? "key-correct" : "key-wrong");
    if (card) {
      card.className = `bar-card ${slot.examCorrect ? "melody-slot-solved" : "bar-target"} tile-selected-pulse${divCls}`;
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      const chipsEl = card.querySelector(".melody-card-chips");
      if (rEl) rEl.textContent = pitchOk ? getSolfegeDisplayLabel(slot.syllable) : `${getSolfegeDisplayLabel(chosenSyl)} → ${getSolfegeDisplayLabel(slot.syllable)}`;
      if (lEl) {
        lEl.textContent = slot.examCorrect
          ? `✓ ${slot.germanNote}`
          : (slot.examSlotScore > 0 ? `~ ${slot.germanNote}` : `✗ ${slot.germanNote}`);
      }
      if (chipsEl && isDictation) {
        const tDef = getLocalizedMelodyRhythmValue(slot.rhythmKey);
        const cDef = getLocalizedMelodyRhythmValue(chosenRhythm);
        chipsEl.innerHTML = rhythmOk
          ? `<span class="melody-rhythm-chip is-partial-ok">${getMelodyNoteValueSVG(slot.rhythmKey, 14, 14)}<span>✓ ${tDef.short}</span></span>`
          : `<span class="melody-rhythm-chip">${getMelodyNoteValueSVG(slot.rhythmKey, 14, 14)}<span>${cDef.short}→${tDef.short}</span></span>`;
      }
    }
  }

  if (idx < totalSlots - 1) {
    ex.melodyStep = idx + 1;
    renderMelodyStaffPanel(ex);
    document.getElementById(`barCard_${idx}`)?.classList.add("tile-selected-pulse");
    syncMelodyHeaderAndPromptUI(ex);
    if (isDictation) {
      renderMelodyRhythmPicker(ex);
    }
    announceExamSlotStep(slot.examCorrect, formatExamSlot(slot, false), formatExamSlot(slot, true), { delayMs: A11Y_PROGRESS_DELAY_MS });
    return;
  }

  // Alle Töne eingegeben -> Teilpunkte berechnen
  exam.currentAnswered = true;
  state.melodyCompleted = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  renderMelodyStaffPanel(ex);
  syncMelodyHeaderAndPromptUI(ex);
  if (isDictation) {
    renderMelodyRhythmPicker(ex);
  }

  const totalScoreSum = slots.reduce((sum, s) => sum + (Number(s.examSlotScore) || 0), 0);
  const fullHits = slots.filter(s => s.examCorrect).length;
  const score = Math.round((totalScoreSum / totalSlots) * 100) / 100;
  const status = totalScoreSum >= totalSlots - 0.001 ? "correct" : (totalScoreSum > 0 ? "partial" : "wrong");

  const chosenSeqLabel = slots.map(s => formatExamSlot(s, false)).join(" – ");
  const targetSeqLabel = slots.map(s => formatExamSlot(s, true)).join(" – ");

  recordExamQuestionEntry({
    mode: "melody",
    status: status,
    score: score,
    chosenKey: chosenSeqLabel,
    targetKey: targetSeqLabel,
    chosenLabel: chosenSeqLabel,
    targetLabel: targetSeqLabel,
    detailNote: isDictation
      ? tf("{pts}/{tot} gelöst ({hits} komplett)", "{pts}/{tot} solved ({hits} exact)", { pts: Number(totalScoreSum.toFixed(1)), tot: totalSlots, hits: fullHits })
      : tf("{hit}/{tot} Töne richtig", "{hit}/{tot} notes right", { hit: fullHits, tot: totalSlots }),
    audioSnapshot: {
      type: "melody",
      activeBpm: state.activeBpm || 90,
      melodyStyle: ex.melodyStyle || "rhythmic",
      melodyPulse: Boolean(state.settings.melodyPulse),
      beatsPerBar: ex.beatsPerBar || 4,
      totalMelodyBeats: ex.totalMelodyBeats || 8,
      targetSlots: slots.map(s => ({
        syllable: s.syllable,
        noteName: s.noteName,
        beatOffset: s.beatOffset,
        durationBeats: s.durationBeats,
        rhythmKey: s.rhythmKey,
        velocity: s.velocity
      })),
      chosenSlots: slots.map(s => {
        const cRhythm = s.examChosenRhythm || s.rhythmKey;
        const cDur = melodyDurationInBeats(cRhythm, ex.meterKey);
        return {
          syllable: s.examChosenSyllable || s.syllable,
          noteName: s.examChosenNoteName || s.noteName,
          beatOffset: s.beatOffset,
          durationBeats: isDictation ? cDur : (s.durationBeats || 1),
          rhythmKey: cRhythm,
          velocity: s.velocity
        };
      })
    }
  });

  if (exam.feedbackMode === "blind") {
    setCentralStageMode("stage-playing");
    updateStageMascot("listening");
    document.getElementById("stageSubtext").textContent = tf("{tot} / {tot} ERFASST", "{tot} / {tot} RECORDED", { tot: totalSlots });
    document.getElementById("stageMainText").textContent = "✓";
    document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    scheduleExamAutoAdvance(280);
    return;
  }

  setCentralStageMode(totalScoreSum >= totalSlots - 0.001 ? "stage-playing" : "stage-wrong");
  updateStageMascot(totalScoreSum >= totalSlots - 0.001 ? "happy" : "thinking");
  document.getElementById("stageSubtext").textContent = tf("ERGEBNIS: {hit} / {tot}", "RESULT: {hit} / {tot}", { hit: Number(totalScoreSum.toFixed(1)), tot: totalSlots });
  document.getElementById("stageMainText").textContent = targetSeqLabel;
  document.getElementById("stageFunctionText").textContent = tf("Deine Eingabe: {ch}", "Your entry: {ch}", { ch: chosenSeqLabel });
  showExamPostAnswerNextBar();
}

function handleExamMelodyRhythmChoice(ex, rhythmKey, btn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.melodyCompleted) return;
  if (!ex || ex.type !== "melody" || ex.melodyStyle !== "dictation") return;

  const idx = ex.melodyStep || 0;
  const slot = ex.melodySlots?.[idx];
  if (!slot) return;

  slot.examPendingRhythm = rhythmKey;
  if (slot.examPendingSyllable) {
    finalizeExamMelodySlot(ex, idx);
    return;
  }

  renderMelodyRhythmPicker(ex);
  renderMelodyStaffPanel(ex);
}

function handleExamMelodyAnswer(ex, clickedKeyDef, keyBtn) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.melodyCompleted) return;

  const idx = ex.melodyStep || 0;
  const slot = ex.melodySlots?.[idx];
  if (!slot) return;

  slot.examPendingSyllable = clickedKeyDef.syllable;
  slot.examPendingMidi = clickedKeyDef.midi;
  slot.examPendingNoteName = midiToNote(clickedKeyDef.midi);

  if (ex.melodyStyle !== "dictation") {
    slot.examPendingRhythm = slot.rhythmKey || "half";
    finalizeExamMelodySlot(ex, idx);
    return;
  }

  if (slot.examPendingRhythm) {
    finalizeExamMelodySlot(ex, idx);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key").forEach(el => {
    el.classList.remove("key-pending-pair");
  });
  keyBtn?.classList.add("key-pending-pair");

  renderMelodyStaffPanel(ex);
  renderMelodyRhythmPicker(ex);
}

function handleExamRhythmDictationAnswer(ex, cellKey, btnElement) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || state.rhythmDictationCompleted) return;

  const idx = ex.rhythmStep;
  const slot = ex.rhythmSlots?.[idx];
  if (!slot) return;

  const slotCorrect = cellKey === slot.cellKey;
  slot.examAnswered = true;
  slot.examChosenCellKey = cellKey;
  slot.examCorrect = slotCorrect;

  const chosenCell = getChoiceItem("rhythm-dictation", cellKey);
  const card = document.getElementById(`barCard_${idx}`);

  if (exam.feedbackMode === "blind") {
    if (card) {
      card.className = "bar-card exam-slot-neutral tile-selected-pulse";
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      if (rEl) rEl.innerHTML = getRhythmCellSVG(cellKey, 40, 22);
      if (lEl) lEl.textContent = tr("Erfasst", "Recorded");
    }
    btnElement?.classList.add("exam-choice-recorded");
    setTimeout(() => btnElement?.classList.remove("exam-choice-recorded"), 220);
  } else {
    if (slotCorrect) slot.solved = true;
    if (card) {
      card.className = `bar-card ${slotCorrect ? "melody-slot-solved" : "bar-target"} tile-selected-pulse`;
      const rEl = card.querySelector(".bar-roman");
      const lEl = card.querySelector(".bar-label");
      if (rEl) rEl.innerHTML = getRhythmCellSVG(slot.cellKey, 40, 22);
      if (lEl) lEl.textContent = slotCorrect ? `✓ ${slot.cell.short}` : `✗ ${chosenCell?.short || cellKey} → ${slot.cell.short}`;
    }
  }

  if (idx < ex.rhythmSlots.length - 1) {
    ex.rhythmStep = idx + 1;
    ex.targetIndex = ex.rhythmStep;
    ex.targetItem = ex.rhythmSlots[ex.rhythmStep].cell;
    const nextIdx = ex.rhythmStep;
    const nextCard = document.getElementById(`barCard_${nextIdx}`);
    if (nextCard) {
      nextCard.classList.remove("melody-slot-pending");
      nextCard.classList.add("bar-target", "rhythm-slot-clickable");
      nextCard.setAttribute("role", "button");
      nextCard.setAttribute("tabindex", "0");
      const nl = nextCard.querySelector(".bar-label");
      if (nl) nl.textContent = tr("Gesucht", "Target", { ja: "今ここ", ko: "지금", hu: "Keresett" });
    }
    updateRhythmDictationPrompt(ex);
    // Taktweise nennt nur das Abzeichen den nächsten Takt („Takt 2 / 4“), die Frage bleibt gleich
    announceExamSlotStep(slotCorrect, chosenCell?.short || cellKey, slot.cell.short, ex.byBar ? { stepElId: "targetBarBadge" } : {});
    return;
  }

  exam.currentAnswered = true;
  state.rhythmDictationCompleted = true;
  state.exerciseSolved = true;
  ex.isSolved = true;
  audioEngine.stopPlayback();
  state.isPlaying = false;
  updatePlayButtonUI(false);

  const correctBeats = ex.rhythmSlots.filter(s => s.examCorrect).length;
  const totalBeats = ex.rhythmSlots.length || 4;
  const score = Math.round((correctBeats / totalBeats) * 100) / 100;
  const status = correctBeats === totalBeats ? "correct" : (correctBeats > 0 ? "partial" : "wrong");

  const chosenStr = ex.rhythmSlots.map(s => getChoiceItem("rhythm-dictation", s.examChosenCellKey || s.cellKey)?.short || "?").join(" • ");
  const targetStr = ex.rhythmSlots.map(s => s.cell.short).join(" • ");

  recordExamQuestionEntry({
    mode: "rhythm-dictation",
    status: status,
    score: score,
    chosenKey: ex.rhythmSlots.map(s => s.examChosenCellKey || "").join(","),
    targetKey: ex.rhythmSlots.map(s => s.cellKey).join(","),
    chosenLabel: chosenStr,
    targetLabel: targetStr,
    detailNote: ex.byBar ? `${ex.meterKey} · ${correctBeats}/${totalBeats} ✓` : tf("{hit}/{tot} Zählzeiten richtig", "{hit}/{tot} beats right", { hit: correctBeats, tot: totalBeats }),
    audioSnapshot: {
      type: "rhythm-dictation",
      barBeats: ex.byBar ? ex.beatsPerBar : null,
      activeBpm: state.activeBpm || 90,
      targetCellKeys: ex.rhythmSlots.map(s => s.cellKey),
      chosenCellKeys: ex.rhythmSlots.map(s => s.examChosenCellKey || s.cellKey)
    }
  });

  if (exam.feedbackMode === "blind") {
    setCentralStageMode("stage-playing");
    updateStageMascot("listening");
    document.getElementById("stageSubtext").textContent = ex.byBar ? tr("Erfasst", "Recorded") : tr("4 / 4 ERFASST", "4 / 4 RECORDED");
    document.getElementById("stageMainText").textContent = "✓";
    document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    scheduleExamAutoAdvance(280);
    return;
  }

  setCentralStageMode(correctBeats === totalBeats ? "stage-playing" : "stage-wrong");
  updateStageMascot(correctBeats === totalBeats ? "happy" : "thinking");
  document.getElementById("stageSubtext").textContent = tf("ERGEBNIS: {hit} / {tot}", "RESULT: {hit} / {tot}", { hit: correctBeats, tot: totalBeats });
  document.getElementById("stageMainText").textContent = targetStr;
  document.getElementById("stageFunctionText").textContent = tf("Deine Eingabe: {ch}", "Your entry: {ch}", { ch: chosenStr });
  showExamPostAnswerNextBar();
}

function handleExamRhythmTapFinished(ex, session, res) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered) return;

  exam.currentAnswered = true;
  const totalExpected = Math.max(1, session.expectedEvents.length);
  const rawScore = (res.exactCount + 0.65 * res.closeCount - 0.25 * res.extraCount) / totalExpected;
  const score = Math.max(0, Math.min(1, Math.round(rawScore * 100) / 100));
  const status = (res.passed && score >= 0.85) ? "correct" : (score >= 0.35 ? "partial" : "wrong");

  const padBtn = document.getElementById("rhythmTapPadBtn");
  padBtn?.classList.remove("is-counting", "is-ready", "is-hit");

  const patternShort = (ex.tapSlots || []).map(s => s.cell.short).join(" • ");
  const avgStr = res.avgDiffMs !== null ? `${res.avgDiffMs > 0 ? "+" : ""}${res.avgDiffMs} ms` : "–";

  recordExamQuestionEntry({
    mode: "rhythm-tap",
    status: status,
    // „Sauber im Takt“ gilt auch mit Teilpunkten für knapp getroffene Schläge.
    feedbackCorrect: res.passed,
    score: score,
    chosenKey: `${res.exactCount + res.closeCount}/${totalExpected}`,
    targetKey: ex.meterKey || "4/4",
    chosenLabel: tf("{hit}/{tot} Treffer • Ø {avg} • Extra: {extra}", "{hit}/{tot} hits • Avg {avg} • Extra: {extra}", {
      hit: res.exactCount + res.closeCount,
      tot: totalExpected,
      avg: avgStr,
      extra: res.extraCount
    }),
    targetLabel: `${ex.meterKey} • ${patternShort}`,
    detailNote: getRhythmTapToleranceText(ex),
    audioSnapshot: {
      type: "rhythm-tap",
      activeBpm: state.activeBpm || 90,
      beatsPerBar: ex.beatsPerBar || 4,
      targetCellKeys: (ex.tapSlots || []).map(s => s.cellKey),
      expectedOffsets: session.expectedEvents.map(ev => ev.relMs),
      tapsMs: (session.tapsMs || []).slice(0, 24)
    }
  });

  if (exam.feedbackMode === "blind") {
    for (let i = 0; i < ex.beatsPerBar; i++) {
      const c = document.getElementById(`barCard_${i}`);
      if (c) {
        c.className = "bar-card exam-slot-neutral";
        const l = c.querySelector(".bar-label");
        if (l) l.textContent = tr("Erfasst", "Recorded");
      }
    }
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("KLOPFRUNDE ERFASST", "TAP ROUND RECORDED");
      document.getElementById("stageMainText").textContent = "✓";
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    const titleEl = document.getElementById("rhythmPadTitle");
    if (titleEl) titleEl.textContent = tr("Runde erfasst ✓", "Round recorded ✓");
    updatePlayButtonUI(false);
    scheduleExamAutoAdvance(320);
    return;
  }

  const diagnosis = diagnoseRhythmTaps(res, session.beatMs);
  for (let i = 0; i < ex.beatsPerBar; i++) {
    const card = document.getElementById(`barCard_${i}`);
    if (!card) continue;
    card.classList.remove("bar-active", "rhythm-blind", "melody-slot-pending", "rhythm-tap-exact", "rhythm-tap-close", "rhythm-tap-missed");
    const lblEl = card.querySelector(".bar-label");
    const beatEvents = res.expResults.filter(r => r.beatIdx === i);
    if (beatEvents.length === 0) {
      const hitRest = res.extraTapsMs.some(t => t >= i * session.beatMs - 60 && t < (i + 1) * session.beatMs - 60);
      card.classList.add(hitRest ? "rhythm-tap-missed" : "rhythm-tap-exact");
      if (lblEl) lblEl.textContent = hitRest ? tr("Stille!", "Rest!") : tr("✓ Pause", "✓ Rest");
    } else if (beatEvents.some(r => r.status === "missed")) {
      card.classList.add("rhythm-tap-missed");
      if (lblEl) lblEl.textContent = getRhythmTapMissLabel(diagnosis, i);
    } else if (beatEvents.some(r => r.status === "close")) {
      card.classList.add("rhythm-tap-close");
      if (lblEl) lblEl.textContent = tr("~ Knapp", "~ Close");
    } else {
      card.classList.add("rhythm-tap-exact");
      if (lblEl) lblEl.textContent = tr("✓ Exakt", "✓ Exact");
    }
  }

  if (document.getElementById("centralStageCard")) {
    setCentralStageMode(res.passed ? "stage-playing" : "stage-wrong");
    updateStageMascot(res.passed ? "happy" : "thinking");
    document.getElementById("stageSubtext").textContent = res.passed ? tr("SAUBER IM TAKT!", "SOLID TIMING!") : tr("NOCH NICHT GANZ", "NOT QUITE");
    document.getElementById("stageMainText").textContent = `${res.exactCount + res.closeCount}/${totalExpected}`;
    document.getElementById("stageFunctionText").textContent = tf("Ø {avg} • Extra: {extra}", "Avg {avg} • Extra: {extra}", { avg: avgStr, extra: res.extraCount });
  }
  const titleEl = document.getElementById("rhythmPadTitle");
  if (titleEl) titleEl.textContent = tf("Runde beendet ({hit}/{tot})", "Round complete ({hit}/{tot})", { hit: res.exactCount + res.closeCount, tot: totalExpected });
  showExamPostAnswerNextBar();
}

function handleExamMidiIntervalAnswer(ex, playedMidi, res, options = {}) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.midiTask) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  state.exerciseSolved = true;
  ex.isSolved = true;

  const task = ex.midiTask;
  const isCorrect = Boolean(res?.ok);
  const rootLbl = task.rootLabel || formatMidiNoteDisplay(task.rootMidi);
  const targetLbl = task.targetLabel || formatMidiNoteDisplay(task.targetMidi);
  const playedLbl = formatMidiPlayNote(playedMidi);

  let detailNote = "";
  if (!isCorrect) {
    if (res?.status === "wrong-octave") {
      const dirWord = res.octaveDiff > 0 ? tr("zu hoch", "too high") : tr("zu tief", "too low");
      detailNote = tf("Richtiger Ton, aber {dir}", "Right note, but {dir}", { dir: dirWord });
    } else if (typeof describePlayedIntervalFromSemis === "function") {
      detailNote = describePlayedIntervalFromSemis(res?.playedSemis || 0);
    }
  }

  recordExamQuestionEntry({
    mode: "midi-interval",
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: String(playedMidi),
    targetKey: String(task.targetMidi),
    chosenLabel: `${rootLbl} → ${formatMidiPlayNote(playedMidi, { reveal: true })}`,
    targetLabel: `${task.intervalName} ${task.directionArrow} (${rootLbl} → ${targetLbl})`,
    detailNote,
    audioSnapshot: {
      type: "midi-interval",
      refNote: midiToNote(task.rootMidi),
      targetNoteName: midiToNote(task.targetMidi),
      chosenNoteName: midiToNote(playedMidi)
    }
  });

  if (typeof renderMidiPlayPad === "function") renderMidiPlayPad(ex);

  if (exam.feedbackMode === "blind") {
    const keyEl = document.querySelector(`#solfegeKeyboardWrap [data-midi="${playedMidi}"]`);
    keyEl?.classList.add("key-exam-recorded");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = playedLbl;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(300);
    return;
  }

  document.querySelectorAll("#solfegeKeyboardWrap [data-midi]").forEach(el => {
    el.classList.remove("key-wrong", "key-correct", "key-exam-recorded");
  });
  const targetKeyEl = document.querySelector(`#solfegeKeyboardWrap [data-midi="${task.targetMidi}"]`);
  const playedKeyEl = document.querySelector(`#solfegeKeyboardWrap [data-midi="${playedMidi}"]`);

  if (isCorrect) {
    targetKeyEl?.classList.add("key-correct");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-correct");
      updateStageMascot("happy");
      document.getElementById("stageSubtext").textContent = tr("SAUBER GESPIELT!", "NICELY PLAYED!");
      document.getElementById("stageMainText").textContent = `${task.intervalName} ✓`;
      document.getElementById("stageFunctionText").textContent = `${rootLbl} → ${targetLbl}`;
    }
  } else {
    playedKeyEl?.classList.add("key-wrong");
    targetKeyEl?.classList.add("key-correct");
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = res?.status === "wrong-octave"
        ? tr("RICHTIGER TON, ANDERE OKTAVE", "RIGHT NOTE, WRONG OCTAVE")
        : tr("NOCH NICHT GANZ", "NOT QUITE");
      document.getElementById("stageMainText").textContent = `${playedLbl} (${tr("Ziel", "Target")}: ${targetLbl})`;
      document.getElementById("stageFunctionText").textContent = `${task.intervalName} ${task.directionArrow} (${rootLbl} → ${targetLbl})`;
    }
  }
  showExamPostAnswerNextBar();
}

function handleExamMidiChordAnswer(ex, heldMidis, res) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.midiTask) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  state.exerciseSolved = true;
  ex.isSolved = true;

  const task = ex.midiTask;
  const sortedHeld = Array.isArray(heldMidis) ? [...heldMidis].sort((a, b) => a - b) : [];
  const isCorrect = Boolean(res?.ok);
  const formatHeld = options => sortedHeld.map(m => formatMidiPlayNote(m, options)).join(" · ") || "–";
  const targetDisplay = `${task.chordLabel} (${task.toneNamesDisplay})`;

  let detailNote = "";
  if (!isCorrect && res?.status === "wrong-bass") {
    detailNote = tf("Basston musste {bass} sein", "Bass note had to be {bass}", { bass: task.expectedBassName });
  }

  recordExamQuestionEntry({
    mode: "midi-chord",
    status: isCorrect ? "correct" : "wrong",
    score: isCorrect ? 1 : 0,
    chosenKey: sortedHeld.join(","),
    targetKey: (task.targetMidis || []).join(","),
    chosenLabel: formatHeld({ reveal: true }),
    targetLabel: targetDisplay,
    detailNote,
    audioSnapshot: {
      type: "midi-chord",
      targetNotes: (task.targetMidis || []).map(m => midiToNote(m)),
      chosenNotes: sortedHeld.map(m => midiToNote(m))
    }
  });

  if (typeof renderMidiPlayPad === "function") renderMidiPlayPad(ex);

  if (exam.feedbackMode === "blind") {
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("ANTWORT ERFASST", "ANSWER RECORDED");
      document.getElementById("stageMainText").textContent = formatHeld();
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(320);
    return;
  }

  const targetPcSet = new Set((task.targetMidis || []).map(m => ((m % 12) + 12) % 12));
  document.querySelectorAll("#solfegeKeyboardWrap [data-midi]").forEach(el => {
    el.classList.remove("key-wrong", "key-correct", "is-selected");
    const m = parseInt(el.dataset.midi, 10);
    const pc = ((m % 12) + 12) % 12;
    if (sortedHeld.includes(m)) {
      el.classList.add(isCorrect || targetPcSet.has(pc) ? "key-correct" : "key-wrong");
    } else if (!isCorrect && (task.targetMidis || []).includes(m)) {
      el.classList.add("key-correct");
    }
  });

  if (document.getElementById("centralStageCard")) {
    if (isCorrect) {
      setCentralStageMode("stage-correct");
      updateStageMascot("happy");
      document.getElementById("stageSubtext").textContent = tr("SAUBER GESPIELT!", "NICELY PLAYED!");
      document.getElementById("stageMainText").textContent = `${task.chordLabel} ✓`;
      document.getElementById("stageFunctionText").textContent = task.toneNamesDisplay;
    } else {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = res?.status === "wrong-bass"
        ? tr("BASSTON PRÜFEN", "CHECK THE BASS NOTE")
        : tr("NOCH NICHT GANZ", "NOT QUITE");
      document.getElementById("stageMainText").textContent = task.chordLabel;
      document.getElementById("stageFunctionText").textContent = detailNote
        ? `${detailNote} • ${task.toneNamesDisplay}`
        : `${tr("Töne", "Notes")}: ${task.toneNamesDisplay}`;
    }
  }
  showExamPostAnswerNextBar();
}

function handleExamMidiScaleFinished(ex, runRes) {
  const exam = state?.exam;
  if (!exam || !exam.active || exam.currentAnswered || !ex?.midiTask) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  state.exerciseSolved = true;
  ex.isSolved = true;

  const task = ex.midiTask;
  const steps = Array.isArray(runRes?.steps) ? runRes.steps : [];
  const wrongSteps = Array.isArray(runRes?.wrongSteps) ? runRes.wrongSteps : [];
  const total = runRes?.total || task.scaleIntervals.length;
  const okCount = runRes?.correctCount || 0;
  const status = runRes?.status || "wrong";
  const score = Number.isFinite(Number(runRes?.score)) ? Number(runRes.score) : 0;
  if (Number.isFinite(runRes?.anchorMidi)) task.anchorMidi = runRes.anchorMidi; // Oktave der Auswertung auch für die Tasten

  const playedDisplay = steps
    .map(s => formatMidiPlayNote(s.playedMidi, { reveal: true }))
    .join(" – ");
  const targetDisplay = `${task.scaleTitle} (${task.scaleNoteNames.join(" – ")})`;
  const errorDetail = wrongSteps.length > 0
    ? wrongSteps.slice(0, 4).map(s => {
        const got = formatMidiPlayNote(s.playedMidi, { reveal: true });
        const exp = formatMidiPlayNote(s.expectedMidi, { reveal: true });
        return tf("Ton {n}: {got} statt {exp}", "Note {n}: {got} instead of {exp}", { n: s.stepNumber, got, exp });
      }).join(" · ")
    : "";

  recordExamQuestionEntry({
    mode: "midi-scale",
    status,
    score,
    chosenKey: steps.map(s => s.playedMidi).join(","),
    targetKey: (runRes?.expectedMidis || task.scaleMidis || []).join(","),
    chosenLabel: `${okCount}/${total} (${playedDisplay})`,
    targetLabel: targetDisplay,
    detailNote: errorDetail,
    audioSnapshot: {
      type: "midi-scale",
      targetNotes: (runRes?.expectedMidis || task.scaleMidis || []).map(m => midiToNote(m)),
      chosenNotes: steps.filter(s => Number.isFinite(s.playedMidi)).map(s => midiToNote(s.playedMidi))
    }
  });

  if (typeof renderMidiPlayPad === "function") renderMidiPlayPad(ex);
  if (typeof syncMidiPlayFallbackKeyboardMarks === "function") syncMidiPlayFallbackKeyboardMarks(ex);

  if (exam.feedbackMode === "blind") {
    if (document.getElementById("centralStageCard")) {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = tr("TONLEITER ERFASST", "SCALE RECORDED");
      document.getElementById("stageMainText").textContent = task.scaleTitle;
      document.getElementById("stageFunctionText").textContent = tr("Weiter zur nächsten Frage…", "Moving to the next question…");
    }
    scheduleExamAutoAdvance(340);
    return;
  }

  if (document.getElementById("centralStageCard")) {
    if (status === "correct") {
      setCentralStageMode("stage-correct");
      updateStageMascot("happy");
      document.getElementById("stageSubtext").textContent = tr("SAUBER GESPIELT!", "NICELY PLAYED!");
      document.getElementById("stageMainText").textContent = `${task.scaleTitle} ✓`;
      document.getElementById("stageFunctionText").textContent = task.scaleNoteNames.join(" – ");
    } else {
      setCentralStageMode("stage-wrong");
      updateStageMascot("thinking");
      document.getElementById("stageSubtext").textContent = tf("{ok}/{tot} TÖNE RICHTIG", "{ok}/{tot} NOTES CORRECT", {
        ok: okCount,
        tot: total
      });
      document.getElementById("stageMainText").textContent = task.scaleTitle;
      document.getElementById("stageFunctionText").textContent = errorDetail || task.scaleNoteNames.join(" – ");
    }
  }
  showExamPostAnswerNextBar();
}

function skipCurrentExamQuestion() {
  const exam = state?.exam;
  const ex = state?.currentExercise;
  if (!exam || !exam.active || exam.currentAnswered) return;

  exam.currentAnswered = true;
  clearExamTimers(exam);
  stopPlayback();

  const curMode = ex?.type || exam.plan[exam.currentIdx] || "cadence";
  let targetLabel = "";
  let snapshot = null;

  if (curMode === "solfege" && ex?.targetItem) {
    targetLabel = getExamSolfegeLabel(ex, ex.targetItem);
    snapshot = {
      type: "solfege",
      rootMidi: HARMONIC_DATA.roots[state.currentKey]?.midi || 60,
      targetNoteName: ex.targetItem.noteName,
      targetSyllable: ex.targetItem.syllable,
      chosenNoteName: null,
      chosenSyllable: null
    };
  } else if (curMode === "melody" && ex?.melodySlots) {
    const isDictation = ex.melodyStyle === "dictation";
    targetLabel = ex.melodySlots.map(s => {
      const syl = getSolfegeDisplayLabel(s.syllable);
      return isDictation ? `${syl} (${getLocalizedMelodyRhythmValue(s.rhythmKey).short})` : syl;
    }).join(" – ");
    snapshot = {
      type: "melody",
      activeBpm: state.activeBpm || 90,
      melodyStyle: ex.melodyStyle || "rhythmic",
      melodyPulse: Boolean(state.settings.melodyPulse),
      beatsPerBar: ex.beatsPerBar || 4,
      totalMelodyBeats: ex.totalMelodyBeats || 8,
      targetSlots: ex.melodySlots.map(s => ({
        syllable: s.syllable,
        noteName: s.noteName,
        beatOffset: s.beatOffset,
        durationBeats: s.durationBeats,
        rhythmKey: s.rhythmKey,
        velocity: s.velocity
      })),
      chosenSlots: null
    };
  } else if (curMode === "rhythm-dictation" && ex?.rhythmSlots) {
    targetLabel = ex.rhythmSlots.map(s => s.cell.short).join(" • ");
    snapshot = {
      type: "rhythm-dictation",
      barBeats: ex.byBar ? ex.beatsPerBar : null,
      activeBpm: state.activeBpm || 90,
      targetCellKeys: ex.rhythmSlots.map(s => s.cellKey),
      chosenCellKeys: null
    };
  } else if (curMode === "rhythm-tap" && ex?.tapSlots) {
    const beatMs = 60000 / (state.activeBpm || 90);
    const exp = [];
    ex.tapSlots.forEach((slot, beatIdx) => {
      slot.cell.offsets.forEach(off => exp.push(Math.round((beatIdx + off) * beatMs)));
    });
    targetLabel = `${ex.meterKey} • ${ex.tapSlots.map(s => s.cell.short).join(" • ")}`;
    snapshot = {
      type: "rhythm-tap",
      activeBpm: state.activeBpm || 90,
      beatsPerBar: ex.beatsPerBar || 4,
      targetCellKeys: ex.tapSlots.map(s => s.cellKey),
      expectedOffsets: exp,
      tapsMs: null
    };
  } else if (isNotationSymbolsMode(curMode) && ex?.targetItem) {
    targetLabel = ex.targetItem.displayName;
    snapshot = {
      type: "notation-symbols",
      isVisualOnly: true,
      promptKind: ex.promptKind,
      svgKey: ex.svgKey || ex.targetItem.svgKey || null,
      flowScenarioId: ex.flowScenarioId || null,
      promptText: ex.promptKind === "meaning-to-symbol" ? (ex.promptQuestion || "") : (ex.promptTitle || "")
    };
  } else if (isNotationTheoryMode(curMode) && ex?.targetItem) {
    targetLabel = getExamChoiceDisplayText(curMode, ex.targetItem.key);
    snapshot = buildExamChoiceSnapshot(ex, null);
  } else if (ex?.isIntervalReading && ex.targetItem) {
    targetLabel = ex.targetItem.displayName;
    snapshot = getNotationPairSnapshot(ex);
  } else if (isNotationMode(curMode) && ex?.targetItem) {
    targetLabel = ex.targetItem.displayName;
    const sigId = normalizeNotationKeySigId(ex.targetItem.keySignatureId || ex.keySignatureId || "none");
    snapshot = {
      type: curMode,
      clefId: ex.targetItem.clefId,
      staffStep: ex.targetItem.staffStep,
      accidental: ex.targetItem.accidental,
      keySignatureId: sigId,
      shownAccidental: ex.targetItem.shownAccidental !== undefined ? ex.targetItem.shownAccidental : ex.targetItem.accidental,
      isChord: Boolean(ex.targetItem.isChord),
      chordTonesSpec: ex.targetItem.isChord && Array.isArray(ex.targetItem.chordTones)
        ? ex.targetItem.chordTones.map(t => ({
            step: t.staffStep,
            acc: t.accidental,
            shownAcc: t.shownAccidental !== undefined ? t.shownAccidental : t.accidental
          }))
        : undefined,
      targetNotes: ex.targetItem.isChord ? getNotationPlayNotes(ex.targetItem) : undefined,
      targetNoteName: ex.targetItem.noteName,
      chosenNoteName: null
    };
  } else if (isMidiPlayMode(curMode) && ex?.midiTask) {
    const task = ex.midiTask;
    if (curMode === "midi-interval") {
      const rootLbl = task.rootLabel || formatMidiNoteDisplay(task.rootMidi);
      const targetLbl = task.targetLabel || formatMidiNoteDisplay(task.targetMidi);
      targetLabel = `${task.intervalName} ${task.directionArrow} (${rootLbl} → ${targetLbl})`;
      snapshot = {
        type: "midi-interval",
        refNote: midiToNote(task.rootMidi),
        targetNoteName: midiToNote(task.targetMidi),
        chosenNoteName: null
      };
    } else if (curMode === "midi-chord") {
      targetLabel = `${task.chordLabel} (${task.toneNamesDisplay})`;
      snapshot = {
        type: "midi-chord",
        targetNotes: (task.targetMidis || []).map(m => midiToNote(m)),
        chosenNotes: null
      };
    } else if (curMode === "midi-scale") {
      targetLabel = `${task.scaleTitle} (${task.scaleNoteNames.join(" – ")})`;
      snapshot = {
        type: "midi-scale",
        targetNotes: (task.scaleMidis || []).map(m => midiToNote(m)),
        chosenNotes: null
      };
    }
  } else if (ex) {
    targetLabel = getExamChoiceDisplayText(curMode, ex.targetItem?.key);
    snapshot = buildExamChoiceSnapshot(ex, null);
  }

  recordExamQuestionEntry({
    mode: curMode,
    status: "skipped",
    score: 0,
    chosenKey: null,
    targetKey: ex?.targetItem?.key || null,
    chosenLabel: tr("Übersprungen", "Skipped"),
    targetLabel: targetLabel,
    audioSnapshot: snapshot
  });

  advanceExamQuestion();
}

function advanceExamQuestion() {
  const exam = state?.exam;
  if (!exam || !exam.active) return;
  clearExamTimers(exam);
  stopPlayback();

  if (exam.currentIdx + 1 >= exam.totalQuestions) {
    completeCategoryExam();
    return;
  }

  exam.currentIdx += 1;
  saveActiveExamSession();
  loadCurrentExamQuestion();
}

// Abbruch-Banner: Fokus beim Öffnen auf „Weiterprüfen“ (sichere Wahl), beim Schließen zurück zum Auslöser
let _examAbortReturnFocusEl = null;

function requestExamAbort() {
  if (!state?.exam?.active) return;
  const banner = document.getElementById("examAbortConfirmBanner");
  if (!banner) return;
  if (banner.classList.contains("hidden")) {
    const active = document.activeElement;
    _examAbortReturnFocusEl = active && active !== document.body && !banner.contains(active) ? active : null;
  }
  banner.classList.remove("hidden");
  document.getElementById("examContinueBtn")?.focus?.({ preventScroll: true });
}

function hideExamAbortBanner() {
  const banner = document.getElementById("examAbortConfirmBanner");
  const returnEl = _examAbortReturnFocusEl;
  _examAbortReturnFocusEl = null;
  if (!banner) return;
  const hadFocus = Boolean(document.activeElement && banner.contains(document.activeElement));
  banner.classList.add("hidden");
  // Nur zurückgeben, wenn der Fokus im Banner lag – sonst niemandem den Fokus wegnehmen
  if (!hadFocus) return;
  const canReturn = returnEl && returnEl.isConnected && !returnEl.disabled
    && !returnEl.closest?.(".hidden, .modal-hidden, [inert]");
  const target = canReturn ? returnEl : document.getElementById("examAbortBtn");
  target?.focus?.({ preventScroll: true });
}

function cancelExamAbort() {
  hideExamAbortBanner();
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(true);
}

function abortCategoryExam() {
  if (!state?.exam?.active) return;
  const cat = state.exam.categoryKey || state.examSetupCategory || "interval";
  const returnPathId = state.exam.returnPathId;
  stopPlayback();
  cleanupActiveExamState({ restoreSettings: true });
  if (returnPathId) {
    state.learningPathViewId = returnPathId;
    switchView("path-detail", { skipHistoryPush: true });
  } else {
    openExamSetupPage(cat, { skipHistoryPush: true, preserveReturnCategory: true });
  }
}

function completeCategoryExam() {
  const exam = state?.exam;
  if (!exam || !exam.active) return;

  clearExamTimers(exam);
  stopPlayback();

  const totalQuestions = Math.max(1, exam.questions.length || exam.totalQuestions);
  const earnedScore = Math.round(exam.questions.reduce((sum, q) => sum + (Number(q.score) || 0), 0) * 100) / 100;
  const percent = Math.max(0, Math.min(100, Math.round((earnedScore / totalQuestions) * 100)));
  const correctCount = exam.questions.filter(q => q.status === "correct").length;
  const partialCount = exam.questions.filter(q => q.status === "partial").length;
  const wrongCount = exam.questions.filter(q => q.status === "wrong" || q.status === "skipped").length;
  const durationSec = Math.max(1, Math.round((Date.now() - (exam.startedWallMs || Date.now())) / 1000));

  const byMode = new Map();
  exam.questions.forEach(q => {
    if (!byMode.has(q.mode)) {
      byMode.set(q.mode, { mode: q.mode, total: 0, earned: 0, correct: 0 });
    }
    const row = byMode.get(q.mode);
    row.total += 1;
    row.earned = Math.round((row.earned + (Number(q.score) || 0)) * 100) / 100;
    if (q.status === "correct") row.correct += 1;
  });

  const prevBest = getCategoryBestExamPercent(exam.categoryKey, exam.levelId);
  const isNewBest = prevBest !== null && percent > prevBest;

  const entry = sanitizeExamHistoryEntry({
    id: `exam_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    categoryKey: exam.categoryKey,
    levelId: exam.levelId,
    levelNumber: exam.levelNumber,
    totalQuestions: totalQuestions,
    earnedScore: earnedScore,
    correctCount: correctCount,
    partialCount: partialCount,
    wrongCount: wrongCount,
    percent: percent,
    durationSec: durationSec,
    feedbackMode: exam.feedbackMode,
    maxReplays: exam.maxReplays,
    completedAt: Date.now(),
    moduleBreakdown: Array.from(byMode.values()),
    reviewItems: exam.questions
  });

  let refreshPassed = false;
  if (entry) {
    if (!Array.isArray(state.profile.examHistory)) state.profile.examHistory = [];
    state.profile.examHistory.unshift(entry);
    state.profile.examHistory = state.profile.examHistory.slice(0, 25);
    refreshPassed = recordExamRefreshResult(exam.categoryKey, exam.levelId, percent);
    saveUserProfile(state.profile);
  }
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({
      type: "exam-completed",
      categoryKey: exam.categoryKey,
      levelId: exam.levelId,
      questionCount: exam.questions.filter(q => q.status !== "skipped").length, // für den Übe-Kalender
      percent,
      feedbackMode: exam.feedbackMode,
      maxReplays: exam.maxReplays
    });
  }

  cleanupActiveExamState({ restoreSettings: true });
  if (exam.returnPathId) state.learningPathViewId = exam.returnPathId;
  openExamResultView(entry?.id || null, {
    entryObj: entry,
    isNewBest: isNewBest,
    refreshPassed,
    returnView: exam.returnPathId ? "path-detail" : "exam-setup"
  });
}

function openExamResultView(examId, options = {}) {
  const historyList = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  const entry = options.entryObj || historyList.find(e => e.id === examId) || historyList[0] || null;
  if (!entry) return;

  state.activeExamResultId = entry.id;
  state.activeExamResultObj = entry;
  state.examSetupCategory = entry.categoryKey;
  state.examResultReturnView = options.returnView || state.examResultReturnView || "exam-setup";
  state.examResultReviewFilter = "all";
  state.activeExamIsNewBest = Boolean(options.isNewBest);
  state.activeExamRefreshPassed = Boolean(options.refreshPassed);

  renderExamResultView();
  switchView("exam-result", {
    skipHistoryPush: Boolean(options.fromHistory),
    fromHistory: Boolean(options.fromHistory),
    examCompletedTransition: true
  });
  document.getElementById("examResultTitle")?.focus?.({ preventScroll: true });
}

/** Rhythmus der Rückschau als Notenbild. Ältere Einträge ohne gespeicherte Kacheln behalten ihren Text. */
function buildExamRhythmReviewHTML(cellKeys) {
  if (!Array.isArray(cellKeys) || !cellKeys.length || !cellKeys.every(key => Object.hasOwn(RHYTHM_DICTATION_CELLS, key))) return "";
  const names = cellKeys.map(key => {
    const cell = getLocalizedRhythmCell(key);
    return cell.values ? getRhythmBarLabel(cell) : cell.label;
  });
  return `<span class="exam-review-rhythm" dir="ltr" role="img" aria-label="${escapeHtml(names.join("; "))}">${cellKeys.map(key => {
    const isBar = Boolean(RHYTHM_DICTATION_CELLS[key].values);
    return `<span class="exam-review-rhythm-cell${isBar ? " is-bar" : ""}">${getRhythmCellSVG(key, isBar ? 62 : 38, 26)}</span>`;
  }).join("")}</span>`;
}

function renderExamResultView() {
  const container = document.getElementById("examResultContent");
  const entry = state.activeExamResultObj ||
    (Array.isArray(state.profile?.examHistory) ? state.profile.examHistory.find(e => e.id === state.activeExamResultId) : null);
  if (!container) return;

  if (!entry) {
    container.innerHTML = `<div class="exam-history-empty">${escapeHtml(tr("Kein Prüfungsergebnis gefunden.", "No exam result found."))}</div>`;
    return;
  }

  const badge = getLauschebaerExamBadge(entry.percent);
  const preset = getExamPresetById(entry.categoryKey, entry.levelId);

  // Schwächstes Modul ermitteln
  let weakest = null;
  const breakdownRows = (entry.moduleBreakdown || []).map(b => {
    const pct = Math.max(0, Math.min(100, Math.round((b.earned / Math.max(1, b.total)) * 100)));
    if (!weakest || pct < weakest.pct) {
      weakest = { mode: b.mode, pct: pct };
    }
    const barCls = getExamPercentClass(pct);
    return `
      <div class="exam-breakdown-row">
        <div class="exam-breakdown-meta">
          <span class="exam-breakdown-name">${escapeHtml(getLocalizedExamModeName(b.mode))}</span>
          <span class="exam-breakdown-val ${barCls}">${escapeHtml(`${formatExamScoreVal(b.earned)} / ${b.total} · ${pct} %`)}</span>
        </div>
        <div class="exam-breakdown-bar">
          <div class="exam-breakdown-fill ${barCls}" style="width:${Math.max(pct > 0 ? 4 : 0, pct)}%;"></div>
        </div>
      </div>
    `;
  }).join("");

  const hasImprovableWeakest = Boolean(weakest && entry.percent < 100);
  const errItemsCount = (entry.reviewItems || []).filter(r => r.status !== "correct").length;
  const filterMode = state.examResultReviewFilter === "wrong" && errItemsCount > 0 ? "wrong" : "all";
  const visibleReviewItems = filterMode === "wrong"
    ? (entry.reviewItems || []).filter(r => r.status !== "correct")
    : (entry.reviewItems || []);

  const reviewHtml = visibleReviewItems.map((item, visiblePos) => {
    const itemIdx = (entry.reviewItems || []).indexOf(item);
    const snap = item.audioSnapshot;
    const isOk = item.status === "correct";
    const isPartial = item.status === "partial";
    const isSkipped = item.status === "skipped";
    const cardCls = isOk ? "is-correct" : (isPartial ? "is-partial" : (isSkipped ? "is-skipped" : "is-wrong"));
    const statusCls = isOk ? "is-ok" : (isPartial ? "is-warn" : (isSkipped ? "is-skip" : "is-err"));
    const statusIconKey = isOk
      ? "check"
      : (isPartial ? "partial" : (isSkipped ? "skip" : "cross"));
    const statusText = isOk
      ? tr("Richtig", "Correct")
      : (isPartial
          ? tf("Teils gelöst · {pts}", "Partly solved · {pts}", { pts: formatExamScoreVal(item.score) })
          : (isSkipped ? tr("Übersprungen", "Skipped") : tr("Falsch", "Wrong")));

    const targetDisplay = item.targetLabel || getExamChoiceDisplayText(item.mode, item.targetKey);
    const chosenDisplay = isSkipped
      ? tr("Übersprungen", "Skipped")
      : (item.chosenLabel || getExamChoiceDisplayText(item.mode, item.chosenKey));

    const isRhythmItem = ["rhythm-dictation", "rhythm-tap"].includes(item.mode);
    const targetRhythm = isRhythmItem ? buildExamRhythmReviewHTML(snap?.targetCellKeys) : "";
    const chosenRhythm = isRhythmItem && !isSkipped ? buildExamRhythmReviewHTML(snap?.chosenCellKeys) : "";

    const canPlayTarget = Boolean(snap && !snap.isVisualOnly);
    const canPlayChosen = Boolean(
      snap && !snap.isVisualOnly && !isSkipped && (
        snap.chosenKey || snap.chosenNoteName || snap.chosenFreqHz ||
        (Array.isArray(snap.chosenNotes) && snap.chosenNotes.length > 0) ||
        (Array.isArray(snap.chosenSlots) && snap.chosenSlots.length > 0) ||
        (Array.isArray(snap.chosenCellKeys) && snap.chosenCellKeys.length > 0) ||
        Array.isArray(snap.tapsMs)
      )
    );
    const canCompareAB = Boolean(
      !isOk && canPlayChosen && canPlayTarget &&
      !["melody", "rhythm-dictation", "rhythm-tap", "midi-scale"].includes(item.mode)
    );
    const isMidiPlayItem = typeof isMidiPlayMode === "function" && isMidiPlayMode(item.mode);

    return `
      <article class="exam-review-item ${cardCls}" data-review-idx="${itemIdx}">
        <span class="exam-review-tile ${statusCls}" aria-hidden="true">${getExamIconSVG(statusIconKey, 16)}</span>
        <div class="exam-review-body">
          <div class="exam-review-head">
            <span class="exam-review-q">${escapeHtml(tf("Frage {n} • {mod}", "Question {n} • {mod}", { n: item.qIndex || (visiblePos + 1), mod: getLocalizedExamModeName(item.mode) }))}</span>
            <span class="exam-review-status ${statusCls}">${escapeHtml(statusText)}</span>
          </div>
          ${isNotationSymbolsMode(item.mode) && snap && typeof buildNotationSymbolReviewHTML === "function" ? buildNotationSymbolReviewHTML(snap) : ""}
          ${isNotationStaffMode(item.mode) && snap && Number.isFinite(Number(snap.staffStep)) ? `
            <div class="exam-notation-review-staff">${buildNotationMiniStaffSVG(snap)}</div>
          ` : ""}
          <div class="exam-review-answers">
            <div class="exam-review-line">
              <span class="exam-review-lbl">${escapeHtml(isMidiPlayItem ? tr("Dein Spiel:", "Your play:") : tr("Deine Wahl:", "Your pick:"))}</span>
              <span>${chosenRhythm || escapeHtml(chosenDisplay)}${item.detailNote ? ` (${escapeHtml(item.detailNote)})` : ""}</span>
            </div>
            ${!isOk ? `
              <div class="exam-review-line">
                <span class="exam-review-lbl">${escapeHtml(tr("Richtig:", "Target:"))}</span>
                <strong class="exam-review-target">${targetRhythm || escapeHtml(targetDisplay)}</strong>
              </div>
            ` : ""}
          </div>
          ${canPlayTarget ? `
            <div class="exam-review-audio">
              ${canPlayChosen ? `<button type="button" class="btn-tool exam-review-audio-btn" data-review-play="${itemIdx}:chosen">${getExamIconSVG("play", 12)}<span>${escapeHtml(isMidiPlayItem ? tr("Mein Spiel", "My Play") : tr("Meine Wahl", "My Choice"))}</span></button>` : ""}
              <button type="button" class="btn-tool exam-review-audio-btn" data-review-play="${itemIdx}:target">${getExamIconSVG("play", 12)}<span>${escapeHtml(tr("Richtige Lösung", "Target Sound"))}</span></button>
              ${canCompareAB ? `<button type="button" class="btn-tool exam-review-audio-btn" data-review-play="${itemIdx}:compare">${getExamIconSVG("compare", 12)}<span>${escapeHtml(tr("A/B Vergleich", "A/B Compare"))}</span></button>` : ""}
            </div>
          ` : ""}
        </div>
      </article>
    `;
  }).join("");

  const newBestBadge = state.activeExamIsNewBest
    ? `<span class="exam-new-best-pill">${getExamIconSVG("star", 12)}<span>${escapeHtml(tr("Neuer Bestwert!", "New Best!"))}</span></span>`
    : "";

  const passHtml = isExamPassed(entry.percent)
    ? `<div id="examResultPass" class="exam-result-pass is-passed">${getExamIconSVG(state.activeExamRefreshPassed ? "refresh" : "check", 14)}<span>${escapeHtml(state.activeExamRefreshPassed
        ? tr("Wiederholung bestanden", "Repeat passed")
        : tr("Bestanden", "Passed"))}</span></div>`
    : `<div id="examResultPass" class="exam-result-pass">${escapeHtml(tf("Noch nicht bestanden · Ziel: {n} %", "Not passed yet · Goal: {n} %", { n: EXAM_PASS_PERCENT }))}</div>`;

  const reviewFilterHtml = errItemsCount > 0
    ? `
      <div class="exam-seg exam-seg-2 exam-review-filter-row" role="group" aria-label="${escapeHtml(tr("Fragen- & Fehler-Rückschau", "Question & Error Audio Review"))}">
        <button type="button" class="exam-seg-btn ${filterMode === "all" ? "active" : ""}" aria-pressed="${filterMode === "all" ? "true" : "false"}" data-review-filter="all">
          ${escapeHtml(tf("Alle ({tot})", "All ({tot})", { tot: (entry.reviewItems || []).length }))}
        </button>
        <button type="button" class="exam-seg-btn ${filterMode === "wrong" ? "active" : ""}" aria-pressed="${filterMode === "wrong" ? "true" : "false"}" data-review-filter="wrong">
          ${escapeHtml(tf("Nur Fehler ({n})", "Errors Only ({n})", { n: errItemsCount }))}
        </button>
      </div>
    `
    : "";

  container.innerHTML = `
    <section class="exam-result-hero ${badge.tierCls}">
      <div class="exam-result-emblem ${badge.emblemCls}" aria-hidden="true">${getExamIconSVG(badge.iconKey, 24)}</div>
      <div id="examResultScore" class="exam-result-score">${escapeHtml(`${entry.percent} %`)}</div>
      ${passHtml}
      <h2 id="examResultTitle" class="exam-result-title" tabindex="-1" aria-labelledby="examResultScore examResultPass examResultTitle">${escapeHtml(getExamEntryTitle(entry))}</h2>
      <div class="exam-result-badge-row">
        <span class="exam-badge-pill ${badge.emblemCls}">${escapeHtml(badge.title)}</span>
        ${newBestBadge}
      </div>
      <p class="exam-result-sub">${escapeHtml(badge.sub)}</p>
      <div class="exam-metrics-strip">
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(`${formatExamScoreVal(entry.earnedScore)} / ${entry.totalQuestions}`)}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Gelöst", "Solved"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(formatExamDuration(entry.durationSec))}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Dauer", "Duration"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(entry.feedbackMode === "instant" ? tr("Sofort", "Instant") : tr("Blind", "Blind"))}</span>
          <span class="exam-metric-lbl">${escapeHtml(entry.categoryKey === "mixed" && entry.maxReplays === 0 && (preset?.maxReplays === 2 || preset?.slots.some(slot => slot.maxReplays === 2)) ? tr("Je nach Frage", "Varies by question") : entry.maxReplays === 0 ? tr("Unbegrenzt", "Unlimited") : tr("Max. 2× Replay", "Max 2× Replay"))}</span>
        </div>
      </div>
    </section>

    <section class="exam-result-actions">
      ${hasImprovableWeakest ? `
        <button id="examPracticeWeakestBtn" type="button" class="btn-primary-action">
          ${escapeHtml(tf("Gezielt üben: {mod}", "Practice Next: {mod}", { mod: getLocalizedExamModeName(weakest.mode) }))}
        </button>
      ` : ""}
      <div class="exam-result-actions-row">
        <button id="examRetryBtn" type="button" class="btn-secondary-action exam-retry-btn">${escapeHtml(tr("Prüfung wiederholen", "Retry Exam"))}</button>
        <button id="examMoreExamsBtn" type="button" class="btn-secondary-action exam-more-btn">${escapeHtml(tr("Weitere Prüfungen", "More Exams"))}</button>
      </div>
    </section>

    ${breakdownRows ? `
      <section class="exam-result-section">
        <div class="exam-sec-head">
          <h3 class="exam-sec-title">${escapeHtml(tr("Aufschlüsselung nach Übungen", "Breakdown by Exercise"))}</h3>
        </div>
        <div class="exam-card-group exam-breakdown-list">${breakdownRows}</div>
      </section>
    ` : ""}

    <section class="exam-result-section">
      <div class="exam-sec-head">
        <h3 class="exam-sec-title">${escapeHtml(tr("Fragen- & Fehler-Rückschau", "Question & Error Audio Review"))}</h3>
      </div>
      ${reviewFilterHtml}
      <div class="exam-card-group exam-review-list">${reviewHtml}</div>
    </section>
  `;

  document.getElementById("examPracticeWeakestBtn")?.addEventListener("click", () => {
    if (weakest) launchWeakestExamModule(entry, weakest.mode);
  });
  document.getElementById("examRetryBtn")?.addEventListener("click", () => {
    startCategoryExam(entry.categoryKey, entry.levelId);
  });
  document.getElementById("examMoreExamsBtn")?.addEventListener("click", () => {
    openExamSetupPage(entry.categoryKey);
  });

  container.querySelectorAll("[data-review-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.examResultReviewFilter = btn.dataset.reviewFilter === "wrong" ? "wrong" : "all";
      renderExamResultView();
    });
  });

  container.querySelectorAll("[data-review-play]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [idxStr, side] = String(btn.dataset.reviewPlay || "").split(":");
      const idx = parseInt(idxStr, 10);
      if (Number.isInteger(idx)) {
        playExamReviewAudio(entry, idx, side || "target");
      }
    });
  });
}

function launchWeakestExamModule(entry, weakestMode) {
  if (!entry || !weakestMode) return;
  const preset = getExamPresetById(entry.categoryKey, entry.levelId);
  const slot = entry.categoryKey === "mixed" ? preset?.slots.find(source => source.mode === weakestMode) : preset;
  if (slot?.apply) {
    if (entry.categoryKey === "mixed") Object.assign(state.settings, MIXED_EXAM_DEFAULT_OPTIONS);
    Object.assign(state.settings, slot.apply);
  }
  state.setMode(weakestMode);
  state.exerciseReturnView = "exam-result";
  switchView("exercise");
}

function playSingleExamReviewSnapshot(snap, side) {
  if (!snap) return 0;
  const key = side === "chosen" ? snap.chosenKey : snap.targetKey;
  const currentId = audioEngine.playbackId;
  const type = snap.type;

  if (isNotationTheoryMode(type)) {
    if (!getNotationTheoryPool(type, getNotationMaxLevel(type)).includes(key)) return 0;
    const ex = {
      type, reviewKey: snap.targetKey,
      rootStep: Number.isInteger(snap.rootStep) ? Math.max(-2, Math.min(3, snap.rootStep)) : 0,
      meterVariant: Number.isInteger(snap.meterVariant) ? Math.max(0, Math.min(3, snap.meterVariant)) : 0
    };
    if (type === "notation-meter") ex.groups = notationMeterBar(key, ex.meterVariant);
    return playNotationTheoryExample(ex, key);
  }

  if (type === "cadence" || type === "cadence-ending" || type === "modulation") {
    const bpm = snap.activeBpm || 120;
    const timing = getCadenceStepTiming(bpm, snap.activeTimeSig || "4/4");
    let bars = Array.isArray(snap.bars) ? [...snap.bars] : [];
    if (type === "modulation") {
      if (side === "chosen" && Array.isArray(snap.chosenBars)) bars = snap.chosenBars;
    } else if (type === "cadence-ending") {
      if (side === "chosen" && key) {
        const altKeys = buildCadenceEndingAlternativeKeys({
          degreeKeys: snap.degreeKeys, tonality: snap.tonality, endingLevel: snap.endingLevel
        }, key);
        if (altKeys) bars = voiceCadenceProgression(altKeys, snap.rootMidi || 60).map(v => ({ notes: v.notes, bass: v.bass }));
      }
    } else if (side === "chosen" && key && HARMONIC_DATA.degrees[key] && Number.isInteger(snap.targetIndex) && bars[snap.targetIndex]) {
      if (snap.voiceLed && Array.isArray(snap.keys) && snap.keys.length === bars.length) {
        const keys = [...snap.keys];
        keys[snap.targetIndex] = key;
        const v = voiceCadenceProgression(keys, snap.rootMidi || 60)[snap.targetIndex];
        bars[snap.targetIndex] = { notes: v.notes, bass: v.bass };
      } else {
        const ch = buildChordNotes(snap.rootMidi || 60, HARMONIC_DATA.degrees[key]);
        bars[snap.targetIndex] = { notes: ch.chordNotes, bass: ch.bassNote };
      }
    }
    return playCadenceBarsOnce(bars, { timing, playbackId: currentId });
  }

  if (isChordQualityMode(type)) {
    const def = key ? getLocalizedChordDef(key) : null;
    const rawNotes = side === "chosen" && def
      ? getChordQualityVoicing(key, snap.chordLevel || 1).offsets.map(s => midiToNote((snap.rootMidi || 60) + s))
      : (Array.isArray(snap.targetNotes) ? snap.targetNotes : []);
    if (isChordArpeggioMode(type)) {
      const seqNotes = type === "chord-arp-down" ? [...rawNotes].reverse() : rawNotes;
      const { stepMs, noteDurSec, lastNoteDurSec, cycleMs } = getChordArpeggioPromptTiming(seqNotes.length, snap.activeBpm || 90);
      seqNotes.forEach((n, idx) => {
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([n], idx === seqNotes.length - 1 ? lastNoteDurSec : noteDurSec, null, "cadence", {
            phrase: sequencePhrasing("arpeggio", idx, seqNotes.length)
          });
        }, idx * stepMs);
      });
      return cycleMs;
    }
    audioEngine.playStep(rawNotes, 1.2, null, "cadence");
    return 1250;
  }

  if (type && type.startsWith("interval-")) {
    const def = key ? getLocalizedIntervalDef(key) : null;
    const semi = def ? def.semitones : 0;
    const rootMidi = snap.rootMidi || 60;
    const targetMidi = rootMidi + (snap.directionSign || 1) * semi;
    const secondNote = (side !== "chosen" && snap.targetNote) ? snap.targetNote : midiToNote(targetMidi);
    const refNote = snap.refNote || midiToNote(rootMidi);
    return playMelodicIntervalPair(refNote, secondNote, {
      bpm: snap.activeBpm || 90,
      playHarmonicAfter: Boolean(snap.playHarmonicAfter),
      playbackId: currentId,
      stepMode: "cadence"
    });
  }

  if (type === "chord-inversions") {
    let notes = snap.targetNotes || [];
    if (side === "chosen" && key) {
      const invDef = getLocalizedChordInversionDef(key);
      if (invDef) {
        notes = buildChordVoicingForSpacing(snap.rootMidi || 60, snap.chordKey || "maj", invDef.stepIndex, snap.voicing || "triad", snap.currentKey || "C").notes;
      }
    }
    audioEngine.playStep(notes, 1.2, null, "cadence");
    return 1250;
  }

  if (type === "chord-type-inversion") {
    let notes = snap.targetNotes || [];
    if (side === "chosen" && key) {
      const parsed = parseChordTypeInversionKey(key);
      if (parsed) {
        notes = buildChordVoicingForSpacing(snap.rootMidi || 60, parsed.chordKey, parsed.stepIndex, snap.voicing || "triad", snap.currentKey || "C").notes;
      }
    }
    audioEngine.playStep(notes, 1.2, null, "cadence");
    return 1250;
  }

  if (type === "solfege") {
    const refNote = snap.refNote || midiToNote(snap.rootMidi || 60);
    const noteName = side === "chosen" ? snap.chosenNoteName : snap.targetNoteName;
    if (!noteName) return 0;
    const { stepMs, note1DurSec, note2DurSec } = getMelodicIntervalTiming(snap.activeBpm || 90);
    audioEngine.playStep([refNote], note1DurSec, null, "interval", intervalNoteOptions(refNote, noteName, 0));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep([noteName], note2DurSec, null, "interval", intervalNoteOptions(refNote, noteName, 1));
    }, stepMs);
    return stepMs + Math.round(note2DurSec * 1000) + 120;
  }

  if (isNotationMode(type)) {
    if (isNotationIntervalMode(type)) {
      playNotationInterval(snap.targetNotes, snap.melodic);
      return 1150;
    }
    if (snap.isChord) {
      const notes = side === "chosen" ? snap.chosenNotes : snap.targetNotes;
      if (Array.isArray(notes) && notes.length > 0) {
        audioEngine.playStep(notes, 1.15, null, "interval");
        return 1200;
      }
    }
    const noteName = side === "chosen" ? snap.chosenNoteName : snap.targetNoteName;
    if (noteName) audioEngine.playStep([noteName], 1.05, null, "interval");
    return 1100;
  }

  if (type === "melody") {
    const rawSlots = side === "chosen" && Array.isArray(snap.chosenSlots) ? snap.chosenSlots : (snap.targetSlots || []);
    const bpm = snap.activeBpm || 90;
    const beatSec = 60 / bpm;
    const beatMs = beatSec * 1000;
    const isSteady = snap.melodyStyle === "steady" || !snap.melodyStyle;
    const isDictation = snap.melodyStyle === "dictation";
    const beatsPerBar = snap.beatsPerBar || 4;

    let accBeats = 0;
    const items = rawSlots.map((s, idx) => {
      const durBeats = Number(s.durationBeats) || (isSteady ? 2 : 1);
      const beatOffset = (side === "chosen" && isDictation)
        ? accBeats
        : (Number.isFinite(Number(s.beatOffset)) ? Number(s.beatOffset) : idx * 2);
      accBeats = beatOffset + durBeats;
      return {
        noteName: s.noteName,
        beatOffset: beatOffset,
        durationBeats: durBeats,
        velocity: s.velocity || 0.88
      };
    });

    const totalBeats = items.length > 0
      ? Math.max(snap.totalMelodyBeats || 0, ...items.map(it => it.beatOffset + it.durationBeats))
      : 4;
    const baseAudioTime = getAudioClockSec() + 0.04;
    const lookaheadMs = 95;

    if (!isSteady && snap.melodyPulse) {
      const clickEvents = [];
      const totalClicks = Math.ceil(totalBeats);
      for (let b = 0; b < totalClicks; b++) {
        clickEvents.push([
          Math.round(b * beatMs),
          b % beatsPerBar === 0 ? "accent" : "tick",
          b % beatsPerBar === 0 ? 0.56 : 0.36
        ]);
      }
      audioEngine.playRhythmSequence(clickEvents, baseAudioTime);
    }

    items.forEach(it => {
      const delayMs = Math.round(it.beatOffset * beatMs);
      const timerDelay = Math.max(0, delayMs - lookaheadMs);
      const durSec = Math.max(0.16, it.durationBeats * beatSec * 0.86);
      const targetAt = baseAudioTime + delayMs / 1000;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([it.noteName], durSec, null, "melody-note", {
          atTime: targetAt,
          velocity: it.velocity
        });
      }, timerDelay);
    });

    return Math.round(totalBeats * beatMs) + 180;
  }

  if (type === "rhythm-meter") {
    const res = buildRhythmMeterEvents(key || "4/4", snap.activeBpm || 90, 1, false);
    audioEngine.playRhythmSequence(res.events, getAudioClockSec() + 0.04);
    return Math.round(res.totalMs) + 120;
  }

  if (type === "rhythm-dictation") {
    const keys = side === "chosen" && Array.isArray(snap.chosenCellKeys) ? snap.chosenCellKeys : (snap.targetCellKeys || []);
    const beatMs = 60000 / (snap.activeBpm || 90);
    if (snap.barBeats) {
      const plan = planRhythmBars(keys.length, snap.barBeats, false, null, false);
      scheduleRhythmBars(plan, keys.map(getLocalizedRhythmCell), snap.barBeats, beatMs,
        getAudioClockSec() + 0.04, audioEngine.playbackId);
      return Math.round(plan.totalBeats * beatMs) + 150;
    }
    const events = [];
    for (let b = 0; b < 4; b++) {
      events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.52 : 0.36]);
      const cell = getChoiceItem("rhythm-dictation", keys[b]);
      if (cell && Array.isArray(cell.offsets)) {
        cell.offsets.forEach(off => events.push([Math.round((b + off) * beatMs), "clave", 0.96]));
      }
    }
    audioEngine.playRhythmSequence(events, getAudioClockSec() + 0.04);
    return Math.round(4 * beatMs) + 150;
  }

  if (type === "rhythm-tap") {
    const beatMs = 60000 / (snap.activeBpm || 90);
    const beatsPerBar = snap.beatsPerBar || 4;
    const events = [];
    for (let b = 0; b < beatsPerBar; b++) {
      events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.56 : 0.38]);
    }
    if (side === "chosen" && Array.isArray(snap.tapsMs)) {
      snap.tapsMs.forEach(t => {
        events.push([Math.max(0, Math.round(t)), "clave", 0.96]);
      });
    } else if (Array.isArray(snap.expectedOffsets)) {
      snap.expectedOffsets.forEach(t => {
        events.push([Math.max(0, Math.round(t)), "clave", 0.96]);
      });
    }
    audioEngine.playRhythmSequence(events, getAudioClockSec() + 0.04);
    return Math.round(beatsPerBar * beatMs) + 220;
  }

  if (type === "rhythm-groove") {
    const res = buildRhythmGrooveEvents(
      { grooveKind: snap.grooveKind || "style", bars: snap.bars || [], targetItem: { key: key || "backbeat" } },
      key || "backbeat",
      snap.activeBpm || 90
    );
    audioEngine.playRhythmSequence(res.events, getAudioClockSec() + 0.04);
    return Math.round(res.totalMs) + 150;
  }

  if (type === "prod-tone") {
    const hz = side === "chosen" && snap.chosenFreqHz ? snap.chosenFreqHz : snap.targetFreqHz;
    if (hz) audioEngine.playProductionTone(hz, 1.1);
    return 1150;
  }

  if (type === "prod-eq-noise") {
    const hz = side === "chosen" && snap.chosenFreqHz ? snap.chosenFreqHz : snap.targetFreqHz;
    if (hz) {
      audioEngine.playProductionNoiseEQ({
        mode: "boost-only",
        freqHz: hz,
        q: snap.q || 2.8,
        gainDb: snap.boostDb || 4,
        durationSec: 1.15
      });
    }
    return 1220;
  }

  if (type === "prod-soundstage" && snap.arrangement) {
    const soloId = side === "target" ? snap.targetInstrumentId : null;
    const totalMs = audioEngine.playSoundstageMix(snap.arrangement, { soloTrackId: soloId });
    return Math.min(3400, totalMs || 2600);
  }

  if (type === "prod-eq-mix" && snap.arrangement && typeof buildProdEqMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const parsed = typeof parseStudioEqChoiceKey === "function" ? parseStudioEqChoiceKey(pickKey) : { direction: "boost", bandKey: pickKey };
    const def = typeof getLocalizedProdFreq === "function" ? getLocalizedProdFreq(parsed.bandKey) : null;
    const gainAbs = Math.abs(Number(snap.gainDb) || 8);
    const gainDb = parsed.direction === "cut" ? -gainAbs : gainAbs;
    const q = Number(snap.q) || 1.6;
    const eqParams = {
      freqHz: def?.freqHz || snap.freqHz || 1000,
      q,
      gainDb,
      makeupGain: typeof computeStudioEqMakeupGain === "function" ? computeStudioEqMakeupGain(gainDb, q) : 1
    };
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdEqMixOptions(snap, eqParams),
      bypassed: false
    });
    return Math.min(3600, totalMs || 2600);
  }

  if (type === "prod-balance" && snap.arrangement && typeof buildProdBalanceMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const z = typeof getProdBalanceZoneDef === "function" ? getProdBalanceZoneDef(pickKey, 2) : { db: Number(pickKey) || 0 };
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdBalanceMixOptions(snap, { [snap.targetInstrumentId]: z.db }),
      bypassed: false
    });
    return Math.min(3600, totalMs || 2600);
  }

  if (type === "prod-reverb" && snap.arrangement && typeof buildProdReverbMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdReverbMixOptions(snap, { [snap.targetInstrumentId]: pickKey }),
      bypassed: false
    });
    return Math.min(4200, totalMs || 3200);
  }

  if (type === "prod-comp" && snap.arrangement && typeof buildProdCompMixOptions === "function") {
    const pickKey = side === "chosen" && snap.chosenKey ? snap.chosenKey : snap.targetKey;
    const lvl = snap.level || 2;
    const preset = lvl === 1
      ? (pickKey === snap.targetKey ? STUDIO_COMP_PRESETS.ab_comp : STUDIO_COMP_PRESETS.off)
      : (typeof getProdCompPresetForChoice === "function" ? getProdCompPresetForChoice(pickKey, lvl) : snap.compPreset);
    const totalMs = audioEngine.playStudioMix(snap.arrangement, {
      ...buildProdCompMixOptions(snap, preset),
      bypassed: false
    });
    return Math.min(3600, totalMs || 2600);
  }

  if (type === "midi-interval") {
    const refNote = snap.refNote;
    const secondNote = side === "chosen" ? snap.chosenNoteName : snap.targetNoteName;
    if (!refNote || !secondNote) return 0;
    audioEngine.playStep([refNote], 0.55, null, "interval", intervalNoteOptions(refNote, secondNote, 0));
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep([secondNote], 0.9, null, "interval", intervalNoteOptions(refNote, secondNote, 1));
    }, 480);
    return 1420;
  }

  if (type === "midi-chord") {
    const notes = side === "chosen" ? snap.chosenNotes : snap.targetNotes;
    if (!Array.isArray(notes) || notes.length === 0) return 0;
    audioEngine.playStep(notes, 1.35, null, "chord", { velocity: 0.78 });
    return 1400;
  }

  if (type === "midi-scale") {
    const notes = side === "chosen" ? snap.chosenNotes : snap.targetNotes;
    if (!Array.isArray(notes) || notes.length === 0) return 0;
    const stepMs = 230;
    notes.forEach((n, idx) => {
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep([n], idx === notes.length - 1 ? 0.7 : 0.34, null, "interval", { velocity: 0.78, phrase: sequencePhrasing("scale", idx, notes.length) });
      }, idx * stepMs);
    });
    return Math.max(0, notes.length - 1) * stepMs + 750;
  }

  if (type && type.startsWith("modes-")) {
    const modeDef = key ? getLocalizedModeDef(key) : null;
    if (modeDef) {
      return playModeExercisePattern({ type: type, rootMidi: snap.rootMidi || 60, anchorBass: snap.anchorBass }, modeDef, 0);
    }
  }
  return 0;
}

function playExamReviewAudio(entry, itemIdx, side = "target") {
  const item = entry?.reviewItems?.[itemIdx];
  const snap = item?.audioSnapshot;
  if (!snap) return;

  prepareAudioNonBlocking();
  stopPlayback();
  const playId = audioEngine.playbackId;

  if (side === "compare") {
    const firstMs = playSingleExamReviewSnapshot(snap, "chosen");
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playId) return;
      playSingleExamReviewSnapshot(snap, "target");
    }, Math.max(450, firstMs + 280));
    return;
  }

  playSingleExamReviewSnapshot(snap, side === "chosen" ? "chosen" : "target");
}

// Konto: Bestwert je Kategorie (zuletzt geprüfte zuerst, höchstens 3); der volle Verlauf steht im Konto-Blatt
const EXAM_BEST_LIST_LIMIT = 3;

function renderExamBestList(history) {
  const listEl = document.getElementById("spaceExamBestList");
  const allBtn = document.getElementById("spaceExamAllBtn");
  if (allBtn) {
    allBtn.classList.toggle("hidden", history.length === 0);
    allBtn.textContent = history.length > 0 ? tf("Alle ({n})", "All ({n})", { n: history.length }) : "";
  }
  if (!listEl) return;
  if (history.length === 0) {
    listEl.innerHTML = `
      <div class="account-row account-row-empty">
        <span class="account-row-tile tile-neutral" aria-hidden="true">${getExamIconSVG("trophy", 20)}</span>
        <span class="account-row-sub">${escapeHtml(tr(
          "Noch keine Prüfung abgelegt. Öffne auf der Startseite eine Kategorie und wähle „Kategorie-Prüfung ablegen“.",
          "No exams completed yet. Open any category on Home and tap “Take Category Exam”."
        ))}</span>
      </div>
    `;
    return;
  }

  const byCategory = new Map();
  history.forEach(entry => {
    const key = entry.categoryKey;
    const pct = Number(entry.percent) || 0;
    const ts = Number(entry.completedAt) || 0;
    const cur = byCategory.get(key);
    if (!cur) {
      byCategory.set(key, { best: entry, lastAt: ts });
      return;
    }
    cur.lastAt = Math.max(cur.lastAt, ts);
    const bestPct = Number(cur.best.percent) || 0;
    if (pct > bestPct || (pct === bestPct && ts > (Number(cur.best.completedAt) || 0))) cur.best = entry;
  });
  const rows = [...byCategory.entries()]
    .sort((a, b) => b[1].lastAt - a[1].lastAt)
    .slice(0, EXAM_BEST_LIST_LIMIT);

  const bestLabel = tr("Bestwert", "Best");
  listEl.innerHTML = rows.map(([categoryKey, { best }]) => {
    const preset = getExamPresetById(best.categoryKey, best.levelId);
    const levelShort = preset ? getExamPresetTitleText(preset) : tf("Stufe {n}", "Level {n}", { n: best.levelNumber });
    const tile = typeof getAccountCategoryTileHtml === "function" ? getAccountCategoryTileHtml(categoryKey) : "";
    return `
      <button type="button" class="account-row account-exam-row" data-open-exam-result="${escapeHtml(best.id)}">
        ${tile}
        <span class="account-row-text">
          <span class="account-row-title">${escapeHtml(getCategoryTitle(categoryKey))}</span>
          <span class="account-row-sub">${escapeHtml(`${levelShort} · ${formatExamDate(best.completedAt)}`)}</span>
        </span>
        <span class="account-exam-score">
          <span class="exam-history-pct">${escapeHtml(`${best.percent} %`)}</span>
          <span class="account-exam-score-label">${escapeHtml(bestLabel)}</span>
        </span>
      </button>
    `;
  }).join("");

  listEl.querySelectorAll("[data-open-exam-result]").forEach(rowBtn => {
    rowBtn.addEventListener("click", () => {
      openExamResultView(rowBtn.dataset.openExamResult, { returnView: "space" });
    });
  });
}

function renderExamHistoryCard() {
  const summaryEl = document.getElementById("spaceExamHistorySummary");
  const listEl = document.getElementById("spaceExamHistoryList");
  const footerEl = document.getElementById("spaceExamHistoryFooter");
  const toggleBtn = document.getElementById("toggleAllExamHistoryBtn");
  const clearBtn = document.getElementById("clearExamHistoryBtn");
  const confirmBox = document.getElementById("examHistoryClearConfirm");
  if (!listEl) return;

  const history = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  if (history.length === 0) {
    state.examHistoryClearArmed = false;
  }
  renderExamBestList(history);
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", history.length === 0);
    clearBtn.classList.toggle("is-armed", Boolean(state.examHistoryClearArmed && history.length > 0));
    clearBtn.setAttribute("aria-expanded", state.examHistoryClearArmed && history.length > 0 ? "true" : "false");
    clearBtn.textContent = tr("Verlauf löschen", "Clear History");
  }
  if (confirmBox) {
    confirmBox.classList.toggle("hidden", !(state.examHistoryClearArmed && history.length > 0));
  }

  if (history.length === 0) {
    if (summaryEl) summaryEl.innerHTML = "";
    footerEl?.classList.add("hidden");
    listEl.innerHTML = `
      <div class="exam-history-empty">
        ${escapeHtml(tr(
          "Noch keine Prüfung abgelegt. Öffne auf der Startseite eine Kategorie und wähle „Kategorie-Prüfung ablegen“.",
          "No exams completed yet. Open any category on Home and tap “Take Category Exam”."
        ))}
      </div>
    `;
    return;
  }

  const avgPct = Math.round(history.reduce((s, e) => s + (Number(e.percent) || 0), 0) / history.length);
  const bestPct = Math.max(...history.map(e => Number(e.percent) || 0));

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="exam-metrics-strip exam-history-metrics">
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(String(history.length))}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Prüfungen", "Exams"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val">${escapeHtml(`${avgPct} %`)}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Durchschnitt", "Average"))}</span>
        </div>
        <div class="exam-metric-cell">
          <span class="exam-metric-val is-best">${escapeHtml(`${bestPct} %`)}</span>
          <span class="exam-metric-lbl">${escapeHtml(tr("Bestwert", "Best"))}</span>
        </div>
      </div>
    `;
  }

  const showAll = Boolean(state.examHistoryShowAll);
  const visible = showAll ? history : history.slice(0, 5);

  const rowsHtml = visible.map(entry => {
    const pctCls = getExamPercentClass(entry.percent);
    const tile = typeof getAccountCategoryTileHtml === "function" ? getAccountCategoryTileHtml(entry.categoryKey) : "";
    return `
      <button type="button" class="exam-history-row" data-open-exam-result="${escapeHtml(entry.id)}">
        ${tile}
        <span class="exam-history-main">
          <span class="exam-history-title">${escapeHtml(getExamEntryTitle(entry))}</span>
          <span class="exam-history-meta">${escapeHtml(`${formatExamDate(entry.completedAt)} · ${entry.totalQuestions} ${tr("Fragen", "Questions")} · ${formatExamDuration(entry.durationSec)}`)}</span>
        </span>
        <span class="exam-history-score">
          <span class="exam-history-pct ${pctCls}">${escapeHtml(`${entry.percent} %`)}</span>
        </span>
        ${getExamIconSVG("chevron", 18)}
      </button>
    `;
  }).join("");

  listEl.innerHTML = `
    <div class="exam-sec-head">
      <h4 class="exam-sec-title">${escapeHtml(tr("Letzte Prüfungen", "Recent Exams"))}</h4>
    </div>
    <div class="exam-card-group exam-history-group">${rowsHtml}</div>
  `;

  listEl.querySelectorAll("[data-open-exam-result]").forEach(rowBtn => {
    rowBtn.addEventListener("click", () => {
      // Die Zeilen stehen im Konto-Blatt: erst schließen (ohne history.back), dann wechseln
      if (typeof dismissAccountSheetForNavigation === "function") dismissAccountSheetForNavigation();
      openExamResultView(rowBtn.dataset.openExamResult, { returnView: "space" });
    });
  });

  if (footerEl && toggleBtn) {
    if (history.length > 5) {
      footerEl.classList.remove("hidden");
      toggleBtn.textContent = showAll
        ? tr("Weniger anzeigen", "Show less")
        : tf("Alle {n} Prüfungen anzeigen", "Show all {n} exams", { n: history.length });
    } else {
      footerEl.classList.add("hidden");
    }
  }
}

function handleClearExamHistoryClick() {
  const history = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];
  if (history.length === 0) return;
  // Öffnet bzw. schließt den abgesetzten Bestätigungs-Banner – doppeltes Klicken an derselben Stelle löscht nie versehentlich
  state.examHistoryClearArmed = !state.examHistoryClearArmed;
  renderExamHistoryCard();
}

function cancelClearExamHistory() {
  state.examHistoryClearArmed = false;
  renderExamHistoryCard();
}

function confirmClearExamHistory() {
  state.examHistoryClearArmed = false;
  state.examHistoryShowAll = false;
  if (state.profile) {
    state.profile.examHistory = [];
    state.profile.examRefresh = {}; // mit dem Verlauf auch die Wiederholungs-Erinnerungen
    saveUserProfile(state.profile);
  }
  renderExamHistoryCard();
  if (typeof closeAccountSheet === "function") closeAccountSheet();
}
