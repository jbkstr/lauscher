/**
 * Lauscher • Prüfungs-Setup, Presets, Wiederholungsprüfungen & Abzeichen
 *
 * Enthält Preset-/Titel-Helfer, Wiederholungs-Logik (profile.examRefresh),
 * Formatierungs- und Icon-/Badge-Helfer sowie die Setup-Ansicht (#viewExamSetup).
 * Wird direkt vor js/exam.js geladen.
 */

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

// Eine Übung heißt überall gleich. Nur der alte Protokoll-Schlüssel „cadence-ending“ braucht eine Übersetzung.
function getLocalizedExamModeName(mode) {
  return getExerciseModeLocalizedName(mode === "cadence-ending" ? "cadence-endings" : mode);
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

// ---------- WIEDERHOLUNGSPRÜFUNG (profile.examRefresh, Format in js/profile-schema.js) ----------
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
    ...MODES_ROOT_MIDI_BY_PC.map((_, pc) => ({ key: String(pc), label: getIntervalCustomRootLabel(String(pc)) }))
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
  const formatKey = k => getLocalizedIntervalDef(k)?.symbol || k;
  setExamCustomPreview(container, "interval-root", [
    tf("Intervall-Auswahl ({n}): {list}", "Interval Pool ({n}): {list}", { n: pool.length, list: pool.map(formatKey).join(" • ") }),
    getIntervalCustomDownHint(formatKey)
  ].filter(Boolean).join("\n"));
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

  const hasRealExamOption = visiblePresets.some(p => p.realExamDictation);
  const replayOptions = [
    { id: "2", label: tr("Max. 2× anhören", "Max 2 Replays") },
    { id: "0", label: tr("Unbegrenzt", "Unlimited") },
    ...(hasRealExamOption ? [{ id: "real", label: tr("Wie in der echten Prüfung", "As in a real exam") }] : [])
  ];
  const replayChoice = cfg.maxReplays === 0 ? "0" : hasRealExamOption && isRealExamChosen(cfg) ? "real" : "2";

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
            <div class="exam-seg exam-seg-${replayOptions.length}" role="group" aria-label="${escapeHtml(tr("Wiederholungs-Limit", "Replay Limit"))}">
              ${replayOptions.map(({ id, label }) => `
                <button type="button" class="exam-seg-btn ${replayChoice === id ? "active" : ""}" aria-pressed="${replayChoice === id ? "true" : "false"}" data-exam-replays="${id}">
                  ${escapeHtml(label)}
                </button>
              `).join("")}
            </div>
            ${hasRealExamOption ? `<p class="exam-config-hint">${escapeHtml(tr(
              "„Wie in der echten Prüfung“ gilt für die Diktate in Leistungsfach und Hochschulgrundlagen: erst alles, dann jeder Takt dreimal, dann noch einmal alles. Vier Takte dauern so gut zwei Minuten, Nachhören gibt es dabei nicht.",
              "“As in a real exam” applies to the dictations in Advanced School and College Foundations: everything first, then each bar three times, then everything once more. Four bars take just over two minutes this way, with no extra replays."
            ))}</p>` : ""}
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
      state.examConfig.realExam = btn.dataset.examReplays === "real";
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
