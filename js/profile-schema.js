// Profil: Aufbau, Prüfung aller Felder, Umstellung alter Fassungen, Laden, Zusammenführen und Speichern
"use strict";

// Prüfungs-Snapshots (Wiedergabe & Notenbild in der Auswertung) haben je Übungsart eine andere Form.
// Statt eines Schemas pro Art gelten strukturelle Grenzen: nur JSON-Grundtypen, begrenzte Tiefe/Länge,
// harmlose Schlüsselnamen. Felder, die als Bezeichner in SVG/HTML oder Nachschlage-Tabellen landen,
// dürfen nur aus einfachen Zeichen bestehen (kein Markup aus manipulierten Sicherungen).
const EXAM_SNAPSHOT_LIMITS = Object.freeze({ maxDepth: 4, maxKeys: 40, maxArray: 128, maxString: 240, maxNodes: 2500 });
const EXAM_SNAPSHOT_KEY_RE = /^[A-Za-z][A-Za-z0-9_]{0,39}$/;
const EXAM_SNAPSHOT_ID_FIELDS = new Set([
  "type", "clefId", "keySignatureId", "svgKey", "flowScenarioId", "promptKind", "melodyStyle",
  "grooveKind", "activeTimeSig", "chordKey", "currentKey", "chosenKey", "targetKey", "cellKey", "rhythmKey"
]);
const EXAM_SNAPSHOT_ID_RE = /^[\p{L}\p{N}_#.+\-/:♭♯]{0,48}$/u;

function sanitizeExamAudioSnapshot(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const L = EXAM_SNAPSHOT_LIMITS;
  let nodes = 0;
  const clean = (value, depth, key) => {
    if (++nodes > L.maxNodes) return undefined;
    if (value === null) return null;
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
    if (typeof value === "string") {
      if (key && EXAM_SNAPSHOT_ID_FIELDS.has(key)) return EXAM_SNAPSHOT_ID_RE.test(value) ? value : undefined;
      return value.slice(0, L.maxString);
    }
    if (typeof value !== "object" || depth >= L.maxDepth) return undefined;
    if (Array.isArray(value)) {
      const arr = [];
      for (const item of value.slice(0, L.maxArray)) {
        const c = clean(item, depth + 1, key);
        arr.push(c === undefined ? null : c);
      }
      return arr;
    }
    const obj = {};
    let count = 0;
    for (const k of Object.keys(value)) {
      if (count >= L.maxKeys) break;
      if (!EXAM_SNAPSHOT_KEY_RE.test(k)) continue;
      const c = clean(value[k], depth + 1, k);
      if (c === undefined) continue;
      obj[k] = c;
      count++;
    }
    return obj;
  };
  const out = clean(raw, 0, "");
  return out && nodes <= L.maxNodes ? out : null;
}

function sanitizeExamReviewItem(raw, idx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const mode = String(raw.mode || "cadence").slice(0, 36);
  const status = ["correct", "partial", "wrong", "skipped"].includes(raw.status) ? raw.status : "wrong";
  const scoreNum = Number(raw.score);
  const score = Number.isFinite(scoreNum) ? Math.max(0, Math.min(1, Math.round(scoreNum * 100) / 100)) : 0;
  const audioSnapshot = sanitizeExamAudioSnapshot(raw.audioSnapshot);
  return {
    qIndex: Math.max(1, parseInt(raw.qIndex, 10) || (idx + 1)),
    mode: mode,
    status: status,
    score: score,
    chosenKey: raw.chosenKey !== undefined && raw.chosenKey !== null ? String(raw.chosenKey).slice(0, 40) : null,
    targetKey: raw.targetKey !== undefined && raw.targetKey !== null ? String(raw.targetKey).slice(0, 40) : null,
    chosenLabel: String(raw.chosenLabel || "").slice(0, 140),
    targetLabel: String(raw.targetLabel || "").slice(0, 140),
    detailNote: String(raw.detailNote || "").slice(0, 120),
    audioSnapshot: audioSnapshot
  };
}

function sanitizeExamHistoryEntry(raw, idx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const categoryKey = Object.prototype.hasOwnProperty.call(EXAM_CATEGORY_LEVELS, raw.categoryKey)
    ? raw.categoryKey
    : null;
  if (!categoryKey) return null;
  const presets = EXAM_CATEGORY_LEVELS[categoryKey].presets;
  const preset = presets.find(p => p.id === raw.levelId) || presets[0];
  const totalQuestions = Math.max(1, Math.min(50, parseInt(raw.totalQuestions, 10) || 10));
  const earnedNum = Number(raw.earnedScore);
  const earnedScore = Number.isFinite(earnedNum)
    ? Math.max(0, Math.min(totalQuestions, Math.round(earnedNum * 100) / 100))
    : 0;
  const percent = Math.max(0, Math.min(100, Math.round(Number.isFinite(Number(raw.percent)) ? Number(raw.percent) : (earnedScore / totalQuestions) * 100)));
  const breakdown = Array.isArray(raw.moduleBreakdown)
    ? raw.moduleBreakdown.map(b => {
        if (!b || typeof b !== "object" || !b.mode) return null;
        const tot = Math.max(1, parseInt(b.total, 10) || 1);
        const er = Math.max(0, Math.min(tot, Math.round((Number(b.earned) || 0) * 100) / 100));
        return {
          mode: String(b.mode).slice(0, 36),
          total: tot,
          earned: er,
          correct: Math.max(0, Math.min(tot, parseInt(b.correct, 10) || 0))
        };
      }).filter(Boolean).slice(0, 10)
    : [];
  const reviewItems = Array.isArray(raw.reviewItems)
    ? raw.reviewItems.map((it, i) => sanitizeExamReviewItem(it, i)).filter(Boolean).slice(0, 50)
    : [];
  const completedAtNum = Number(raw.completedAt);
  const completedAt = Number.isFinite(completedAtNum) && completedAtNum > 0
    ? Math.round(completedAtNum)
    : (Date.parse(raw.completedAt) || Date.now());
  return {
    id: String(raw.id || `exam_${completedAt}_${idx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48),
    categoryKey: categoryKey,
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    totalQuestions: totalQuestions,
    earnedScore: earnedScore,
    correctCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.correctCount, 10) || 0)),
    partialCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.partialCount, 10) || 0)),
    wrongCount: Math.max(0, Math.min(totalQuestions, parseInt(raw.wrongCount, 10) || 0)),
    percent: percent,
    durationSec: Math.max(0, Math.min(7200, Math.round(Number(raw.durationSec) || 0))),
    feedbackMode: raw.feedbackMode === "instant" ? "instant" : "blind",
    maxReplays: raw.maxReplays === 0 ? 0 : 2,
    ...(raw.realExam === true ? { realExam: true } : {}),
    completedAt: completedAt,
    moduleBreakdown: breakdown,
    reviewItems: reviewItems
  };
}

function sanitizeExamHistoryArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((e, i) => sanitizeExamHistoryEntry(e, i)).filter(Boolean).slice(0, 25);
}

// ---------- WIEDERHOLUNGSPRÜFUNG (profile.examRefresh, Logik in js/exam.js) ----------
// Bestandene Prüfungen (isExamPassed) bekommen einen eigenen, vom 25er-Verlauf unabhängigen
// Eintrag je Kategorie & Stufe: { "kategorie:stufen-id": [stufe, fällig-tag, bestanden-tag] }. Stufe = Index in
// EXAM_REFRESH_INTERVAL_DAYS (oder EXAM_REFRESH_INTERVAL_DAYS.length mit fällig-tag = 0 für dauerhaft verfestigt),
// Tage wie in profile.levelStats (lokale Kalendertage seit 1970). Ab dem Fällig-Tag fragt die Prüfungskarte
// freiwillig nach einer Wiederholung. Eigene Auswahl-Prüfungen (Intervalle/Solfège) zählen nicht, weil ihr Inhalt
// jedes Mal ein anderer sein kann.
const EXAM_REFRESH_INTERVAL_DAYS = [60, 180];

// Einzige Bestehensgrenze: gilt für das Ergebnis, die Lernpfade, die Wiederholungen, Meilensteine und Erinnerungen
const EXAM_PASS_PERCENT = 80;

function isExamPassed(percent) {
  return Number(percent) >= EXAM_PASS_PERCENT;
}

function getExamRefreshKey(categoryKey, levelId) {
  return `${categoryKey}:${levelId}`;
}

function isExamPresetRefreshable(preset) {
  return Boolean(preset && !preset.isCustomIntervalExam && !preset.isCustomSolfegeExam);
}

/** Preset zu einem examRefresh-Schlüssel (null = unbekannt oder nicht wiederholbar) */
function getExamRefreshPreset(key) {
  const sep = String(key || "").indexOf(":");
  if (sep < 1) return null;
  const categoryKey = key.slice(0, sep);
  const levelId = key.slice(sep + 1);
  if (!Object.prototype.hasOwnProperty.call(EXAM_CATEGORY_LEVELS, categoryKey)) return null;
  const preset = EXAM_CATEGORY_LEVELS[categoryKey].presets.find(p => p.id === levelId);
  return isExamPresetRefreshable(preset) ? preset : null;
}

function sanitizeExamRefresh(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const doneStage = EXAM_REFRESH_INTERVAL_DAYS.length;
  const maxStage = doneStage - 1;
  const clean = {};
  Object.keys(raw).forEach(key => {
    const rec = raw[key];
    if (!getExamRefreshPreset(key) || !Array.isArray(rec) || rec.length !== 3) return;
    const [stage, due, passedDay] = rec;
    if (!Number.isInteger(passedDay) || passedDay <= 0) return;
    if (stage === doneStage && due === 0) {
      clean[key] = [doneStage, 0, passedDay];
      return;
    }
    if (!Number.isInteger(due) || due <= 0) return;
    const cleanStage = Number.isInteger(stage) && stage >= 0 && stage <= maxStage
      ? stage
      : (stage === doneStage ? maxStage : 0);
    clean[key] = [cleanStage, due, passedDay];
  });
  return clean;
}

/**
 * Schema 3: Wiederholungs-Plan aus dem bisherigen Prüfungsverlauf ableiten (letzte bestandene Prüfung je Stufe).
 * Fällig frühestens EXAM_REFRESH_INTERVAL_DAYS[0] Tage nach dem Bestehen, sonst verteilt über die nächsten 3 Wochen.
 */
function deriveExamRefreshFromHistory(history, today = getLocalCalendarDayIndex()) {
  if (!Array.isArray(history)) return {};
  const lastPass = {};
  history.forEach(entry => {
    if (!entry || typeof entry !== "object") return;
    const key = getExamRefreshKey(entry.categoryKey, entry.levelId);
    const pct = Number(entry.percent);
    const at = Number(entry.completedAt);
    if (!getExamRefreshPreset(key) || !isExamPassed(pct) || !(at > 0)) return;
    const day = getLocalCalendarDayIndex(at);
    if (!lastPass[key] || day > lastPass[key]) lastPass[key] = day;
  });
  const keys = Object.keys(lastPass).sort((a, b) => lastPass[a] - lastPass[b]);
  const out = {};
  keys.forEach((key, idx) => {
    const spread = Math.floor(idx * NODE_REFRESH_MIGRATION_SPREAD_DAYS / keys.length);
    out[key] = [0, Math.max(lastPass[key] + EXAM_REFRESH_INTERVAL_DAYS[0], today + 1 + spread), lastPass[key]];
  });
  return out;
}

function sanitizeMetronomeBeatsArray(rawBeats) {
  if (!Array.isArray(rawBeats) || rawBeats.length === 0) {
    return getDefaultMeterBeats(4);
  }
  return rawBeats
    .slice(0, METRONOME_MAX_BEATS)
    .map(v => (METRONOME_BEAT_STATES.includes(v) ? v : "normal"));
}

function createDefaultMetronomeProfiles() {
  const t = typeof tr === "function" ? tr : ((de) => de);
  return [
    {
      id: "metro_default_4_4",
      name: t("4/4 Standard", "4/4 Standard"),
      bpm: 120,
      beats: ["accent", "normal", "normal", "normal"],
      subdivision: 1
    },
    {
      id: "metro_default_3_4",
      name: t("3/4 Walzer", "3/4 Waltz"),
      bpm: 104,
      beats: ["accent", "normal", "normal"],
      subdivision: 1
    },
    {
      id: "metro_default_gap_4_4",
      name: t("4/4 Gap (3 stumm)", "4/4 Gap (Beat 3 mute)"),
      bpm: 96,
      beats: ["accent", "normal", "muted", "normal"],
      subdivision: 1
    }
  ];
}

function sanitizeMetronomeProfileEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object") return null;
  const beats = sanitizeMetronomeBeatsArray(raw.beats);
  const bpm = clampMetronomeBpm(raw.bpm);
  const subdivision = normalizeMetronomeSubdivision(raw.subdivision);
  const sound = METRONOME_SOUND_PROFILES.includes(raw.sound) ? raw.sound : null;
  const fallbackName = `${beats.length}/4 · ${bpm} BPM`;
  const name = truncateUserText(raw.name || "", 32) || fallbackName;
  return {
    id: String(raw.id || `metro_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48) || `metro_${fallbackIdx}`,
    name,
    bpm,
    beats,
    subdivision,
    sound
  };
}

const DEFAULT_METRONOME_MIX = Object.freeze({
  master: 1.0,
  accent: 1.0,
  normal: 0.8
});

function sanitizeMetronomeMixValue(val, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.round(Math.max(0, Math.min(1, num)) * 100) / 100;
}

function sanitizeMetronomeMix(raw) {
  const src = (raw && typeof raw === "object") ? raw : {};
  return {
    master: sanitizeMetronomeMixValue(src.master, DEFAULT_METRONOME_MIX.master),
    accent: sanitizeMetronomeMixValue(src.accent, DEFAULT_METRONOME_MIX.accent),
    normal: sanitizeMetronomeMixValue(src.normal, DEFAULT_METRONOME_MIX.normal)
  };
}

const REVERB_INSTRUMENT_KEYS = ["piano", "guitar", "strings", "brass", "voice", "bass"];
const STEM_REVERB_PRESETS = Object.freeze({
  dry:     Object.freeze({ piano: 0.00, guitar: 0.00, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 }),
  natural: Object.freeze({ piano: 0.24, guitar: 0.28, strings: 0.34, brass: 0.40, voice: 0.40, bass: 0.06 }),
  concert: Object.freeze({ piano: 0.48, guitar: 0.60, strings: 0.66, brass: 0.80, voice: 0.74, bass: 0.16 })
});
const LEGACY_STEM_REVERB_PRESETS_V1 = Object.freeze({
  natural: Object.freeze({ piano: 0.24, guitar: 0.22, strings: 0.34, brass: 0.26, voice: 0.30, bass: 0.06 }),
  concert: Object.freeze({ piano: 0.48, guitar: 0.42, strings: 0.56, brass: 0.46, voice: 0.52, bass: 0.16 })
});
const DEFAULT_PIANO_SOUND = Object.freeze({
  character: "natural",
  tone: "focus",
  reverb: 0.06,
  instruments: { ...STEM_REVERB_PRESETS.natural, piano: 0.06 }
});
const PIANO_REVERB_BY_CHAR = Object.freeze({
  dry: 0.0,
  natural: 0.24,
  concert: 0.48
});
const DEFAULT_DRONE_MIX = Object.freeze({
  pad: 0.50,
  tone: 1.00
});
const DEFAULT_BREAK_REMINDER_ENABLED = true;
const DEFAULT_BREAK_REMINDER_MINUTES = 15;
const BREAK_REMINDER_MIN_MINUTES = 5;
const BREAK_REMINDER_MAX_MINUTES = 30;

function sanitizeBreakReminderMinutes(val) {
  const num = parseInt(val, 10);
  if (!Number.isFinite(num)) return DEFAULT_BREAK_REMINDER_MINUTES;
  return Math.max(BREAK_REMINDER_MIN_MINUTES, Math.min(BREAK_REMINDER_MAX_MINUTES, num));
}

function sanitizePianoSound(raw) {
  const src = (raw && typeof raw === "object") ? raw : DEFAULT_PIANO_SOUND;
  const legacyTone = ["dry", "concert"].includes(src.legacyTone) ? src.legacyTone : null;
  const tone = ["focus", "natural", "warm"].includes(src.tone) || (legacyTone && src.tone === legacyTone)
    ? src.tone : DEFAULT_PIANO_SOUND.tone;
  const charKey = Object.prototype.hasOwnProperty.call(PIANO_REVERB_BY_CHAR, src.character)
    ? src.character
    : DEFAULT_PIANO_SOUND.character;
  const presetMap = STEM_REVERB_PRESETS[charKey] || STEM_REVERB_PRESETS.natural;
  const rawInstMap = (src.instruments && typeof src.instruments === "object") ? src.instruments : {};
  const instruments = {};
  REVERB_INSTRUMENT_KEYS.forEach(stemKey => {
    const rawVal = Object.prototype.hasOwnProperty.call(rawInstMap, stemKey)
      ? rawInstMap[stemKey]
      : (stemKey === "piano" ? src.reverb : undefined);
    instruments[stemKey] = sanitizeMetronomeMixValue(rawVal, presetMap[stemKey] ?? DEFAULT_PIANO_SOUND.reverb);
  });
  return {
    character: charKey,
    tone,
    ...(legacyTone ? { legacyTone } : {}),
    reverb: instruments.piano,
    instruments: instruments
  };
}

// Ältere Raumklang-Standards wandern einmalig auf die neuen Standardwerte (Merker: pianoSoundDefaultV2),
// solange der Nutzer die Hall-Regler nicht manuell angepasst hat.
function migratePianoSoundDefaults(raw) {
  const ps = raw?.pianoSound;
  if (raw?.pianoSoundDefaultV2 || !ps || typeof ps !== "object") return ps;
  const charKey = ps.character === "concert" ? "concert" : (ps.character === "natural" ? "natural" : "");
  const legacyMap = charKey ? LEGACY_STEM_REVERB_PRESETS_V1[charKey] : null;
  const nextMap = charKey ? STEM_REVERB_PRESETS[charKey] : null;
  if (!legacyMap || !nextMap) return ps;
  if (ps.reverb != null && Number(ps.reverb) !== legacyMap.piano) return ps;
  const inst = (ps.instruments && typeof ps.instruments === "object") ? ps.instruments : null;
  if (!inst) return { ...ps, instruments: { ...nextMap } };
  const matchesLegacy = REVERB_INSTRUMENT_KEYS.every(stemKey => {
    if (!Object.prototype.hasOwnProperty.call(inst, stemKey)) return true;
    const num = Number(inst[stemKey]);
    return Number.isFinite(num) && Math.abs(num - legacyMap[stemKey]) < 0.001;
  });
  if (!matchesLegacy) return ps;
  return { ...ps, reverb: nextMap.piano, instruments: { ...nextMap } };
}

// Ältere Flächen-Standards (70 % bzw. 60 %) wandern einmalig auf den neuen Standard 50 % (Merker: droneMixDefaultV3).
const LEGACY_DRONE_PAD_DEFAULTS = [0.70, 0.60];
function migrateDroneMixDefault(raw) {
  const mix = raw?.droneMix;
  if (raw?.droneMixDefaultV3 || !mix || typeof mix !== "object") return mix;
  const padNum = Number(mix.pad);
  if (LEGACY_DRONE_PAD_DEFAULTS.some(def => Math.abs(padNum - def) < 0.001)) {
    return { ...mix, pad: DEFAULT_DRONE_MIX.pad };
  }
  return mix;
}

function sanitizeDroneMix(raw) {
  const src = (raw && typeof raw === "object") ? raw : {};
  return {
    pad: sanitizeMetronomeMixValue(src.pad, DEFAULT_DRONE_MIX.pad),
    tone: sanitizeMetronomeMixValue(src.tone, DEFAULT_DRONE_MIX.tone)
  };
}

// Struktur-Version des gespeicherten Profils (lauschebaer_profile_v1). Ändert sich die Struktur so, dass
// alte Daten umgebaut werden müssen: hochzählen und in migrateUserProfileSchema() einen Schritt ergänzen.
// 1 = alles vor Einführung des Felds, 2 = eigene Themes nur noch im Profil (Theme-Speicher ist reiner Cache),
// 3 = Auffrisch-Plan für sichere Stufen in profile.levelStats & Wiederholungsprüfungen (profile.examRefresh),
// 4 = Gemerkte Übungen (profile.savedExercises) & mehrstufige Übungsreihen in profile.mixes (steps[]),
// 5 = Frühere Maskottchen-Accessoire-Felder (companionAccessory / companionAccessories) entfernt.
// 6 = Klavierklang unabhängig vom Raumcharakter.
// 7 = Anzeige-Option für Kadenz-Stufen (profile.harmonyLabels: "roman" | "functions"), Standard römisch.
// 8 = separate Stufen für Fehlerhören und musikalische Merkmale.
// 9 = eigene Stufe für Modulationen.
// 10 = eigene Stufe für Stimmen hören, 11 = eigene Stufe für Akkordfolgen-Diktate.
// 12 = vollständige Durchgänge des persönlichen Hörvergleichs.
// 13 = eigene Stufe für Jazz-Voicings.
// 14 = eigene Stufe für Jazzverbindungen.
// 15 = zweites Hörvergleich-Thema (kleine/große Terz) in profile.hearingComparisons.
// 16 = eigene Stufe für Jazzphrasen.
// 17 = drei Hörübungen und Stimmen nachsingen.
// 18 = Titel „Klang-Meister“ gibt es für sichere Stufen statt für 1.000 Aufgaben (achievements.keptTitles).
// 19 = Schalter „Als Tab“ im Griffbrett (fretboardTab).
// 20 = eigene Stufe für „Tabs lesen“, 21 = eigene Stufe für „Tab nach Gehör“,
// 22 = eigene Stufe für „Spielzeichen“, 23 = eigene Stufe für „Akkorde im Tab“,
// 24 = Gitarre oder Bass in Tab-Übungen (tabInstrument), 25 = eigene Stufe für „Griffe setzen“,
// 26 = eigene Stufe für „Tab-Diktat“, 27 = eigene Stufen für Studio-Übungen auf Band-Loops,
// 28 = bestandene Kurztests aus den Lernpfaden (pathChecks).
// 29 = gemerkte Klangwahl (instrumentMix, js/instrument-mix.js).
// 30 = eigene Stufe für „Welcher Akkord passt?“, 31 = begrüßte Pause (achievements.stats.returnGreetedFor).
// 32 = Konzertsaal braucht 10 statt 5 Meilensteine (achievements.keptThemes),
// 33 = Analog-Studio braucht 3 Produktions-Meilensteine statt 20 beliebiger (achievements.keptThemes).
// 35 = Herkunft der Übungsstatistik (practiceShares, js/profile-merge.js), damit Zusammenführen nichts doppelt zählt.
const PROFILE_SCHEMA_VERSION = 35;

/** Schema 3: Auffrisch-Plan für sichere Stufen (Einträge mit 5 Werten), fällig verteilt ab morgen */
function migrateLevelStatsRefreshPlan(rawStats, today = getLocalCalendarDayIndex()) {
  if (!rawStats || typeof rawStats !== "object" || Array.isArray(rawStats)) return rawStats;
  const out = { ...rawStats };
  const mastered = Object.keys(out)
    .filter(key => Array.isArray(out[key]) && out[key].length === 5 && out[key][4] === 1 && Number.isInteger(out[key][2]))
    .sort((a, b) => out[a][2] - out[b][2]);
  mastered.forEach((key, idx) => {
    const rec = out[key];
    const spread = Math.floor(idx * NODE_REFRESH_MIGRATION_SPREAD_DAYS / mastered.length);
    const due = Math.max(rec[2] + NODE_REFRESH_INTERVAL_DAYS[0], today + 1 + spread);
    out[key] = [...rec, 0, due, 0];
  });
  return out;
}

/**
 * Bringt ein gespeichertes bzw. importiertes Roh-Profil schrittweise auf PROFILE_SCHEMA_VERSION.
 * Läuft vor sanitizeUserProfile(). options.legacyCustomThemes: Alt-Themes aus dem Theme-Speicher dieses
 * Geräts (nur beim Laden, nie beim Import einer Sicherung – die ersetzt alles).
 */
function migrateUserProfileSchema(raw, options = {}) {
  if (!raw || typeof raw !== "object") return raw;
  const out = { ...raw };
  const stored = Number(raw.schemaVersion);
  let version = Number.isInteger(stored) && stored >= 1 ? stored : 1;
  if (version < 2) {
    // 1 → 2: Eigene Themes lagen teils nur im Theme-Speicher. Lücken im Profil einmalig daraus füllen.
    const legacy = Array.isArray(options.legacyCustomThemes) ? options.legacyCustomThemes : null;
    if (legacy) {
      const slots = Array.isArray(out.customThemes) ? out.customThemes.slice(0, 3) : [];
      for (let i = 0; i < 3; i++) {
        if (!slots[i] && legacy[i]) slots[i] = legacy[i];
        else if (!slots[i]) slots[i] = null;
      }
      out.customThemes = slots;
    }
    version = 2;
  }
  if (version < 3) {
    // 2 → 3: Sichere Stufen bekommen einen Auffrisch-Plan. Damit nach dem Update nicht alles auf einmal
    // fällig ist, werden sie über die nächsten 3 Wochen verteilt – am längsten nicht geübte zuerst.
    if (out.levelStats) out.levelStats = migrateLevelStatsRefreshPlan(out.levelStats);
    // Bestandene Prüfungen aus dem Verlauf bekommen ihren Wiederholungs-Plan
    if (!out.examRefresh && Array.isArray(out.examHistory)) out.examRefresh = deriveExamRefreshFromHistory(out.examHistory);
    version = 3;
  }
  if (version < 4) {
    // 3 → 4: Bisherige Einzel-Mixe werden verlustfrei migriert:
    // - Selbst angelegte Einzel-Übungen wandern zusätzlich in profile.savedExercises, damit sie sofort einzeln
    //   und als Bausteine in neuen Übungsreihen bereitstehen.
    // - Unveränderte Standard-Mixe (mix_warmup, mix_intervals, mix_groove ohne steps) werden auf die neuen
    //   mehrstufigen Standard-Mixe aktualisiert.
    if (Array.isArray(out.mixes)) {
      const defaultsById = new Map(createDefaultMixes().map(m => [m.id, m]));
      const migratedSaved = Array.isArray(out.savedExercises) ? [...out.savedExercises] : [];
      const migratedMixes = out.mixes.map((m, idx) => {
        if (!m || typeof m !== "object") return null;
        if (Array.isArray(m.steps) && m.steps.length > 0) return m;
        const id = String(m.id || "");
        if (LEGACY_DEFAULT_MIX_IDS.has(id) && defaultsById.has(id)) {
          return defaultsById.get(id);
        }
        // Selbst angelegte Einzel-Übung als gemerkte Übung sichern
        migratedSaved.push({
          ...m,
          id: `ex_${id || `migrated_${idx}`}`
        });
        return m;
      }).filter(Boolean);
      out.mixes = migratedMixes;
      if (!Array.isArray(out.savedExercises) && migratedSaved.length > 0) {
        out.savedExercises = migratedSaved;
      }
    }
    version = 4;
  }
  if (version < 5) {
    // 4 → 5: Lauscher-Looks / Accessoires sind entfallen – Alt-Felder aus bestehenden Profilen bereinigen
    delete out.companionAccessory;
    delete out.companionAccessories;
    version = 5;
  }
  if (version < 6) {
    // Bis Schema 5 bestimmte der Raum auch den Anschlag. Alte Farben erhalten,
    // selbst wenn später auf einen der neuen Klänge gewechselt wird.
    const ps = out.pianoSound || {};
    const tone = ["dry", "concert"].includes(ps.character) ? ps.character : "natural";
    out.pianoSound = { ...ps, tone, ...(tone === "natural" ? {} : { legacyTone: tone }) };
    version = 6;
  }
  if (version < 7) {
    // 6 → 7: Kadenzen zeigen wahlweise Funktionssymbole. Bestehende Profile behalten die gewohnten
    // römischen Stufen; nur ein bereits gültiger Wert bleibt erhalten.
    out.harmonyLabels = out.harmonyLabels === "functions" ? "functions" : "roman";
    version = 7;
  }
  if (version < 8) {
    // Die beiden Hörübungen speichern ihre Stufen getrennt vom Melodieumfang.
    // Sicherungen ohne Übungsstand dürfen beim Import keinen Stand vortäuschen.
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { phraseErrorLevel: 1, phraseFeatureLevel: 1, ...out.practice };
    }
    version = 8;
  }
  if (version < 9) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { modulationLevel: 1, ...out.practice };
    }
    version = 9;
  }
  if (version < 10) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { voiceListeningLevel: 1, ...out.practice };
    }
    version = 10;
  }
  if (version < 11) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { cadenceDictationLevel: 1, ...out.practice };
    }
    version = 11;
  }
  if (version < 12) {
    out.hearingComparisons = {};
    version = 12;
  }
  if (version < 13) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { jazzVoicingLevel: 1, ...out.practice };
    }
    version = 13;
  }
  if (version < 14) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { jazzProgressionLevel: 1, ...out.practice };
    }
    version = 14;
  }
  if (version < 15) {
    version = 15;
  }
  if (version < 16) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { jazzPhraseLevel: 1, ...out.practice };
    }
    version = 16;
  }
  if (version < 17) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = {
        auralPulseLevel: 1, auralFeatureLevel: 1, auralCadenceLevel: 1, singVoiceDifficulty: 1,
        ...out.practice
      };
    }
    version = 17;
  }
  if (version < 18) {
    // Wer „Klang-Meister“ für 1.000 gelöste Aufgaben schon hat, behält ihn
    if (Number(out.achievements?.unlocked?.["solved-1000"]) > 0) {
      out.achievements = { ...out.achievements, keptTitles: ["title-grandmaster"] };
    }
    version = 18;
  }
  if (version < 19) {
    version = 19;
  }
  if (version < 20) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabReadLevel: 1, ...out.practice };
    }
    version = 20;
  }
  if (version < 21) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabEarLevel: 1, ...out.practice };
    }
    version = 21;
  }
  if (version < 22) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabSymbolsLevel: 1, ...out.practice };
    }
    version = 22;
  }
  if (version < 23) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabChordsLevel: 1, ...out.practice };
    }
    version = 23;
  }
  if (version < 24) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabInstrument: "", ...out.practice };
    }
    version = 24;
  }
  if (version < 25) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabPlaceLevel: 1, ...out.practice };
    }
    version = 25;
  }
  if (version < 26) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { tabDictationLevel: 1, ...out.practice };
    }
    version = 26;
  }
  if (version < 27) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { prodEqMixDifficulty: 1, prodBalanceDifficulty: 1, prodReverbDifficulty: 1, prodCompDifficulty: 1, ...out.practice };
    }
    version = 27;
  }
  if (version < 28) {
    if (!out.pathChecks) out.pathChecks = {};
    version = 28;
  }
  if (version < 29) {
    if (!out.instrumentMix) out.instrumentMix = { preset: "piano" };
    version = 29;
  }
  if (version < 30) {
    if (out.practice && typeof out.practice === "object" && Object.keys(out.practice).length) {
      out.practice = { melodyChordsLevel: 1, ...out.practice };
    }
    version = 30;
  }
  if (version < 31) {
    const { achievements } = out;
    if (achievements?.stats && typeof achievements.stats === "object") {
      out.achievements = { ...achievements, stats: { returnGreetedFor: "", ...achievements.stats } };
    }
    version = 31;
  }
  if (version < 32) {
    // Wer „Konzertsaal“ mit 5 Meilensteinen schon hat, behält ihn
    if (Object.values(out.achievements?.unlocked || {}).filter(ts => Number(ts) > 0).length >= 5) {
      out.achievements = { ...out.achievements, keptThemes: ["konzertsaal"] };
    }
    version = 32;
  }
  if (version < 33) {
    // Wer „Analog-Studio“ mit 20 beliebigen Meilensteinen schon hat, behält es
    if (Object.values(out.achievements?.unlocked || {}).filter(ts => Number(ts) > 0).length >= 20) {
      const kept = Array.isArray(out.achievements.keptThemes) ? out.achievements.keptThemes : [];
      out.achievements = { ...out.achievements, keptThemes: [...kept, "analogstudio"] };
    }
    version = 33;
  }
  if (version < 34) {
    // Früher wechselte der Ausgangston der Intervalle von Anfang an. Wer sie schon geübt hat, braucht dazu keine Ankündigung
    const { levelStats } = out;
    if (levelStats && typeof levelStats === "object" && Object.keys(levelStats).some(key => /^interval-melodic(-down)?:/.test(key))) {
      out.intervalRootChangeSeen = true;
    }
    version = 34;
  }
  if (version < 35) {
    out.practiceShares = createBasePracticeShares(out);
    version = 35;
  }
  out.schemaVersion = version;
  return out;
}

const VALID_INTERVAL_DISTANCE_HELP = ["off", "semitones", "keys", "frets"];

function sanitizeIntervalDistanceHelp(raw) {
  const val = String(raw || "").trim().toLowerCase();
  return VALID_INTERVAL_DISTANCE_HELP.includes(val) ? val : "off";
}

const VALID_HOME_QUICK_MIX_MODES = ["auto", "custom"];
function sanitizeHomeQuickMixMode(raw, fallback = "auto") {
  const val = String(raw || "").trim().toLowerCase();
  if (VALID_HOME_QUICK_MIX_MODES.includes(val)) return val;
  return VALID_HOME_QUICK_MIX_MODES.includes(fallback) ? fallback : "auto";
}

function createDefaultProfile() {
  return {
    schemaVersion: PROFILE_SCHEMA_VERSION,
    name: "",
    role: PROFILE_ROLE_DEFAULT,
    instruments: [],
    focus: "allround",
    focuses: ["allround"],
    notation: "de",
    notationManual: false,
    intervalNotation: "de",
    intervalNotationManual: false,
    intervalDistanceHelp: "off",
    intervalDistanceHelpManual: false,
    exerciseHints: false,
    exerciseHintsManual: false,
    // Tempo in BPM oder nur „langsam … schnell“ (Einstellungen → Übungen & Lernhilfen, js/tempo-display.js);
    // ohne eigene Wahl entscheidet der Entdecker-Modus (dort ohne BPM)
    tempoShowBpm: true,
    tempoShowBpmManual: false,
    solfegeLabels: "syllables",
    // Kadenz-Anzeige: römische Stufen (Standard) oder Funktionssymbole (B6, Schema 7)
    harmonyLabels: "roman",
    breakReminderEnabled: DEFAULT_BREAK_REMINDER_ENABLED,
    breakReminderMinutes: DEFAULT_BREAK_REMINDER_MINUTES,
    savedExercises: [],
    mixes: createDefaultMixes(),
    metronomeProfiles: createDefaultMetronomeProfiles(),
    metronomeMix: sanitizeMetronomeMix(DEFAULT_METRONOME_MIX),
    metronomeSound: DEFAULT_METRONOME_SOUND,
    instrumentMix: sanitizeInstrumentMix(null),
    pianoSound: sanitizePianoSound(DEFAULT_PIANO_SOUND),
    pianoSoundDefaultV2: true,
    droneMix: sanitizeDroneMix(DEFAULT_DRONE_MIX),
    droneMixDefaultV2: true,
    droneMixDefaultV3: true,
    customThemes: [null, null, null],
    examHistory: [],
    examRefresh: {},
    hasPracticed: false,
    showHomeQuickMixes: false,
    homeQuickMixMode: "auto",
    singAlongTips: true,
    singAlongPause: false,
    singAlongIntroCounts: {},
    singAlongIntroDone: false,
    singVoiceRange: "",
    exerciseTutorials: true,
    seenTutorials: [],
    modesRootHintSeen: false,
    chordRootHintSeen: false,
    chordRootChangeSeen: false,
    intervalRootChangeSeen: false,
    majorMinorBreakSeen: false,
    cadenceKeyHintSeen: false,
    tuner: {},
    fretboardTab: false,
    showAchievements: true,
    showProgressHints: true,
    showCategoryDetails: false,
    // Lauschebär-Sticker auf der Übungsbühne (Einstellungen → Optik & Farbschema)
    showStageSticker: true,
    // Untere Glas-Kapsel deckend zeigen (Einstellungen → Optik & Farbschema)
    reduceTransparency: false,
    dailyRoundLength: 12,
    dailyRoundNewLevel: "",
    weeklyGoalDays: 0,
    // Aktiver Lernpfad (js/learning-paths.js); der Fortschritt selbst wird nur abgeleitet
    learningPath: { activeId: "", startedDay: 0 },
    hearingComparisons: {},
    selectedTitleId: "",
    achievements: typeof createDefaultAchievementsData === "function"
      ? createDefaultAchievementsData()
      : { unlocked: {}, stats: {} },
    practice: {},
    reviewWeights: {},
    reviewConfusions: {},
    levelStats: {},
    pathChecks: {},
    practiceShares: createEmptyPracticeShares()
  };
}

// ---------- SCHWÄCHEN-GEWICHTE (profile.reviewWeights) ----------
// Pro Übung (Scope, z. B. "interval-melodic", "notation-symbols:2") und Element ein Gewicht samt Tag
// der letzten Änderung: { scope: { key: [gewicht, tag] } }. Fehler erhöhen, Treffer senken es; es klingt
// mit den Tagen ab. Steuert nur, wie oft die Zufallsauswahl ein Element zieht (js/review-memory.js).
// Bleibt lokal und wandert mit in die Profil-Sicherung.
const REVIEW_WEIGHT_MAX = 4;
const REVIEW_WEIGHT_MIN = 0.15;           // darunter wird ein Eintrag gelöscht
const REVIEW_WEIGHTS_MAX_SCOPES = 120;
const REVIEW_WEIGHTS_MAX_KEYS_PER_SCOPE = 32;

// Gemeinsame Prüfung für abklingende Werte je Übung: { scope: { key: [wert, tag] } }
function sanitizeDecayingScopeMap(raw, { isValidKey, maxKeysPerScope }) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const today = Math.floor(Date.now() / 86400000);
  // Abgeklungene Einträge (siehe getEffectiveReviewWeight, Halbwertszeit 4 Tage) beim Laden aufräumen
  const effectiveWeight = (rec) => rec[0] * Math.pow(0.5, Math.max(0, today - rec[1]) / 4);
  const scopes = [];
  Object.entries(raw).forEach(([scope, entries]) => {
    if (!/^[a-z0-9:-]{2,40}$/.test(scope) || !entries || typeof entries !== "object" || Array.isArray(entries)) return;
    const clean = Object.entries(entries)
      .filter(([key, rec]) => isValidKey(key) && Array.isArray(rec) && rec.length === 2 &&
        Number.isFinite(rec[0]) && rec[0] >= REVIEW_WEIGHT_MIN && Number.isInteger(rec[1]) && rec[1] > 0 && effectiveWeight(rec) >= REVIEW_WEIGHT_MIN)
      .map(([key, rec]) => [key, [Math.min(REVIEW_WEIGHT_MAX, Math.round(rec[0] * 100) / 100), rec[1]]])
      .sort((a, b) => b[1][0] - a[1][0]) // bei zu vielen Einträgen die stärksten behalten
      .slice(0, maxKeysPerScope);
    if (!clean.length) return;
    let peak = 0;
    let newestDay = 0;
    clean.forEach(([, rec]) => {
      const eff = effectiveWeight(rec);
      if (eff > peak) peak = eff;
      if (rec[1] > newestDay) newestDay = rec[1];
    });
    scopes.push({ scope, clean, peak, newestDay });
  });
  // Bei Überlauf die aktuell wichtigsten Scopes behalten (höchstes wirksames Gewicht, dann jüngster Tag)
  const kept = scopes.length > REVIEW_WEIGHTS_MAX_SCOPES
    ? scopes.slice().sort((a, b) => (b.peak - a.peak) || (b.newestDay - a.newestDay)).slice(0, REVIEW_WEIGHTS_MAX_SCOPES)
    : scopes;
  const out = {};
  kept.forEach(({ scope, clean }) => { out[scope] = Object.fromEntries(clean); });
  return out;
}

function sanitizeReviewWeights(raw) {
  return sanitizeDecayingScopeMap(raw, {
    isValidKey: key => key.length >= 1 && key.length <= 64,
    maxKeysPerScope: REVIEW_WEIGHTS_MAX_KEYS_PER_SCOPE
  });
}

// ---------- VERWECHSLUNGEN (profile.reviewConfusions) ----------
// Welche Antwort beim Üben für welche gehalten wurde: { scope: { "gesucht>gewählt": [gewicht, tag] } }.
// Gleiche Regeln wie die Schwächen-Gewichte (Halbwertszeit 4 Tage, Obergrenze 4). Grundlage für Hinweise
// wie „Kleine & große Sexte verwechselst du gerade öfter“. Nur beim Üben, nie in Prüfungen.
const REVIEW_CONFUSIONS_MAX_PAIRS_PER_SCOPE = 24;
const REVIEW_CONFUSION_KEY_RE = /^[^>]{1,64}>[^>]{1,64}$/;

function sanitizeReviewConfusions(raw) {
  return sanitizeDecayingScopeMap(raw, {
    isValidKey: key => REVIEW_CONFUSION_KEY_RE.test(key) && key.split(">")[0] !== key.split(">")[1],
    maxKeysPerScope: REVIEW_CONFUSIONS_MAX_PAIRS_PER_SCOPE
  });
}

// ---------- ÜBUNGSSTAND ----------
// Zuletzt gewählte Übung sowie Stufe & Optionen je Übung. Liegt im Profil (profile.practice),
// überdauert Neustarts („Weiterüben“ macht dort weiter) und wandert mit in die Profil-Sicherung.
// Hier nur die strukturelle Prüfung (läuft schon beim Laden des Profils, bevor notation.js/
// generators.js geladen sind); die Feinprüfung gegen die Musik-Kataloge macht
// applyPracticeProgressToSettings() in js/state.js.

// Stufen-Schlüssel in state.settings → Übung aus EXERCISE_MODE_REGISTRY mit maximaler Stufenliste (Obergrenze)
const PRACTICE_LEVEL_KEYS = (() => {
  const out = {};
  for (const [mode, spec] of Object.entries(EXERCISE_MODE_REGISTRY)) {
    const key = spec.levelSettingKey;
    if (!key || key === "melodyRange") continue;
    const prevMode = out[key];
    const prevLen = prevMode ? EXERCISE_MODE_REGISTRY[prevMode].levels.length : -1;
    if (!prevMode || spec.levels.length > prevLen) {
      out[key] = mode;
    }
  }
  return out;
})();

const PRACTICE_PITCH_CLASS_VALUES = Array.from({ length: 12 }, (_, pc) => String(pc));

// Akkordübungen mit wählbarem Grundton (state.settings.chordRoot). Standard "0" = C, bei Akkorden aufwärts, abwärts und
// gleichzeitig „Automatisch“ (getChordAutoRootKeys, js/root-choice.js). "C" = dort fest C.
const CHORD_ROOT_FIXED_C = "C";
const CHORD_ROOT_MODES = Object.freeze(["jazz-voicings", "chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion"]);
const RHYTHM_DICTATION_GUIDED_MODES = Object.freeze(["rhythm-dictation", "notation-rhythm-entry", "notation-melody-dictation"]);
const EXERCISE_CONFIG_ALLOWED_KEY_MODES = Object.freeze(["fixed", "easy", "all"]);
const EXERCISE_CONFIG_ALLOWED_TIME_SIGS = Object.freeze(["4/4", "3/4", "6/8", "odd", "random"]);

// Optionen: Liste = erlaubte Werte, "bool" = Wahrheitswert, RegExp = Format (Feinprüfung später)
const PRACTICE_OPTION_RULES = {
  cadencePos: ["last", "random"],
  keyMode: EXERCISE_CONFIG_ALLOWED_KEY_MODES,
  timeSig: EXERCISE_CONFIG_ALLOWED_TIME_SIGS,
  intervalCustomRoot: ["random", ...PRACTICE_PITCH_CLASS_VALUES],
  intervalCustomScale: ["ionian", "aeolian", "harm_minor", "mel_minor", "dorian", "phrygian", "lydian", "mixolydian", "locrian", "chromatic"],
  intervalCustomScope: ["triad", "lower", "upper", "full"],
  intervalMelodicThenHarmonic: "bool",
  solfegeCustomKey: ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"],
  solfegeCustomTonality: ["major", "minor"],
  solfegeCustomRange: ["do-fa", "sol-do", "full"],
  solfegeCustomOctave: ["single", "multi"],
  melodyRange: EXERCISE_MODE_REGISTRY.melody.levels,
  melodyKeyMode: ["fixed", "random"],
  melodyOctaveMode: ["single", "multi"],
  melodyStyle: ["steady", "rhythmic", "dictation"],
  melodyPulse: "bool",
  modesRootPad: "bool",
  modesRoot: ["auto", "random", ...PRACTICE_PITCH_CLASS_VALUES],
  chordRoot: ["random", CHORD_ROOT_FIXED_C, ...PRACTICE_PITCH_CLASS_VALUES],
  rhythmTapReadMode: "bool",
  rhythmTapClick: "bool",
  rhythmDictationGuided: "bool",
  notationKeyMode: /^[A-Za-z0-9#_-]{1,24}$/,
  notationKeyTrainerClef: /^notation-[a-z]{3,10}$/,
  singIntervalDirection: ["up", "down", "mixed"],
  midiIntervalDirection: ["up", "down", "mixed"],
  tabInstrument: ["", "guitar", "bass"]
};

function getPracticeValidModes() {
  return Object.keys(EXERCISE_MODE_REGISTRY);
}

function sanitizePracticeProgress(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  if (typeof raw.mode === "string" && getExerciseModeSpec(raw.mode)) {
    out.mode = raw.mode;
  }
  Object.entries(PRACTICE_LEVEL_KEYS).forEach(([key, catalogMode]) => {
    const levels = getExerciseModeSpec(catalogMode)?.levels || [];
    const lvl = parseInt(raw[key], 10);
    if (levels.includes(lvl)) out[key] = lvl;
  });
  const trainerLvl = parseInt(raw.notationKeyTrainerLevel, 10);
  if (trainerLvl >= 1 && trainerLvl <= 3) out.notationKeyTrainerLevel = trainerLvl;
  Object.entries(PRACTICE_OPTION_RULES).forEach(([key, rule]) => {
    const val = raw[key];
    if (rule === "bool") {
      if (typeof val === "boolean") out[key] = val;
    } else if (Array.isArray(rule)) {
      if (typeof val === "string" && rule.includes(val)) out[key] = val;
    } else if (rule instanceof RegExp) {
      if (typeof val === "string" && rule.test(val)) out[key] = val;
    }
  });
  // Eigene Intervall-Auswahl: null (= aus der Tonleiter) oder 2–8 Intervall-Kürzel (mehr = zurück zur Tonleiter)
  if (Array.isArray(raw.intervalCustomPool)) {
    const pool = Array.from(new Set(raw.intervalCustomPool
      .filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k))));
    if (pool.length >= 2 && pool.length <= 8) out.intervalCustomPool = pool;
  }
  return out;
}

// ---------- STAND PRO STUFE (profile.levelStats) ----------
// Pro Übungsstufe (Schlüssel wie getExerciseNodeKey in js/categories.js, z. B. "interval-melodic:3",
// "cadence:2:last"): [gelöst, jüngste Ergebnisse, tag, übungstage, sicher]. „Jüngste Ergebnisse“ sind die
// bis zu 20 zuletzt gelösten Aufgaben als Bitfeld (Bit 0 = jüngste, 1 = auf Anhieb richtig); Tag = lokaler
// Kalendertag (Tage seit 1970, getLocalCalendarDayIndex) der letzten Aufgabe; Übungstage = an wie vielen Tagen die Stufe geübt wurde; sicher = 0/1
// (gemerkt, damit das Häkchen erst bei echtem Rückschritt wieder verschwindet, siehe js/categories.js).
// Ältere Einträge mit nur 3 Werten gelten als 1 Übungstag, nicht sicher. Nur beim Üben.
// Ab Schema 3 folgt der Auffrisch-Plan sicherer Stufen (js/categories.js, Wiederholen mit wachsenden Abständen):
// [..., auffrisch-stufe, fällig-tag, check-aufgaben]. Auffrisch-Stufe = Index in NODE_REFRESH_INTERVAL_DAYS,
// fällig-tag = Tag (wie oben), ab dem die Stufe wieder dran ist, check-aufgaben = wie viele Aufgaben des
// laufenden Auffrisch-Checks schon gelöst sind (ihre Ergebnisse stehen in den jüngsten Bits). Nicht sichere
// Stufen tragen [0, 0, 0].
// Platz für alle Stufen und Varianten (inkl. Notenlesen-Vorzeichengruppen und Melodie-Stile).
const LEVEL_STATS_MAX_ENTRIES = 1000;
const LEVEL_STATS_WINDOW = 20;
const LEVEL_STATS_WINDOW_MASK = (1 << LEVEL_STATS_WINDOW) - 1;
const LEVEL_STATS_SOLVED_MAX = 1000000;
// Weiter zählt keine Stufe: 20 Aufgaben braucht das Häkchen, 75 der Klang vertrauter Intervalle
// (INTERVAL_FAMILIAR_COUNT × 15 Intervalle der größten Stufe). Mehr wäre Nutzungsstatistik (js/practice-stats.js).
const LEVEL_STATS_COUNT_GOAL = 75;
const LEVEL_STATS_KEY_RE = /^[a-z0-9:-]{3,48}$/;
const LEVEL_STATS_DAYS_MAX = 9999;
// Auffrisch-Abstände in Tagen: nach dem Sicher-Werden 14 Tage, nach jedem bestandenen kurzen Check der nächste;
// nach dem letzten Check (stage === NODE_REFRESH_INTERVAL_DAYS.length, due === 0) gilt die Stufe als dauerhaft verfestigt.
const NODE_REFRESH_INTERVAL_DAYS = [14, 35, 90, 180];
const NODE_REFRESH_CHECK_TASKS = 3;            // so viele Aufgaben umfasst ein kurzer Auffrisch-Check
const NODE_REFRESH_MIGRATION_SPREAD_DAYS = 21; // Schema 3: vorhandene sichere Stufen über 3 Wochen verteilen

/**
 * Auffrisch-Felder eines levelStats-Eintrags: [stufe, fällig-tag, check-aufgaben]. Sichere Stufen ohne Plan
 * (Einträge mit 5 Werten) sind 14 Tage nach dem letzten Üben fällig; nicht sichere tragen keinen Plan.
 * Dauerhaft verfestigte Stufen tragen [NODE_REFRESH_INTERVAL_DAYS.length, 0, 0].
 */
function sanitizeNodeRefreshFields(rec, mastered) {
  if (!mastered) return [0, 0, 0];
  const doneStage = NODE_REFRESH_INTERVAL_DAYS.length;
  const maxStage = doneStage - 1;
  if (rec[5] === doneStage && rec[6] === 0) return [doneStage, 0, 0];
  const stage = Number.isInteger(rec[5]) && rec[5] >= 0 && rec[5] <= maxStage
    ? rec[5]
    : (rec[5] === doneStage && Number.isInteger(rec[6]) && rec[6] > 0 ? maxStage : 0);
  const due = Number.isInteger(rec[6]) && rec[6] > 0 ? rec[6] : rec[2] + NODE_REFRESH_INTERVAL_DAYS[0];
  const rawCheck = Number.isInteger(rec[7]) ? rec[7] : 0;
  const check = rawCheck >= 0 && rawCheck < NODE_REFRESH_CHECK_TASKS
    ? rawCheck
    : (rawCheck >= NODE_REFRESH_CHECK_TASKS && rawCheck < 5 ? NODE_REFRESH_CHECK_TASKS - 1 : 0);
  return [stage, due, check];
}

function sanitizeLevelStats(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const clean = Object.entries(raw)
    .filter(([key, rec]) => LEVEL_STATS_KEY_RE.test(key) && Array.isArray(rec) && (rec.length === 3 || rec.length === 5 || rec.length === 8) &&
      Number.isInteger(rec[0]) && rec[0] >= 1 &&
      Number.isInteger(rec[1]) && rec[1] >= 0 && rec[1] <= LEVEL_STATS_WINDOW_MASK &&
      Number.isInteger(rec[2]) && rec[2] > 0)
    .map(([key, rec]) => {
      const solved = Math.min(LEVEL_STATS_SOLVED_MAX, rec[0]);
      // Nur so viele Ergebnis-Bits, wie Aufgaben gelöst wurden
      const bits = rec[1] & ((1 << Math.min(solved, LEVEL_STATS_WINDOW)) - 1);
      const rawDays = Number.isInteger(rec[3]) ? rec[3] : 1;
      const days = Math.max(1, Math.min(LEVEL_STATS_DAYS_MAX, solved, rawDays));
      const mastered = rec[4] === 1 ? 1 : 0;
      return [key, [solved, bits, rec[2], days, mastered, ...sanitizeNodeRefreshFields(rec, mastered)]];
    });
  if (clean.length > LEVEL_STATS_MAX_ENTRIES) {
    // Sichere Stufen zuletzt verdrängen, damit lange Auffrisch-Abstände (90/180 Tage) erhalten bleiben
    clean.sort((a, b) => (b[1][4] - a[1][4]) || (b[1][2] - a[1][2]));
    clean.length = LEVEL_STATS_MAX_ENTRIES;
  }
  return Object.fromEntries(clean);
}

// ---------- KURZTESTS IM LERNPFAD (profile.pathChecks, js/path-check.js) ----------
// Pro Stufe (Schlüssel wie levelStats): [tag, rest]. rest > 0 = bestanden, so viele geübte Aufgaben fehlen noch, bis wieder
// das Üben zählt. rest 0 = nicht bestanden, der Tag sperrt den nächsten Versuch bis morgen.
function sanitizePathChecks(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(Object.entries(raw)
    .filter(([key, rec]) => LEVEL_STATS_KEY_RE.test(key) && Array.isArray(rec) && rec.length === 2 &&
      Number.isInteger(rec[0]) && rec[0] > 0 &&
      Number.isInteger(rec[1]) && rec[1] >= 0 && rec[1] <= LEVEL_STATS_WINDOW)
    .sort((a, b) => b[1][0] - a[1][0])
    .slice(0, LEVEL_STATS_MAX_ENTRIES)
    .map(([key, rec]) => [key, [...rec]]));
}

/**
 * Bereinigt eine vollständige Übungskonfiguration (Modus, Stufe, optionales Tempo & modusspezifische Optionen).
 * Wird für gemerkte Übungen, Mix-Schritte und geteilte Übungen genutzt.
 */
function sanitizeExerciseConfig(raw, options = {}) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const fallbackMode = options.fallbackMode || null;
  const spec = typeof raw.mode === "string" ? getExerciseModeSpec(raw.mode) : null;
  const mode = spec ? raw.mode : (fallbackMode && getExerciseModeSpec(fallbackMode) ? fallbackMode : null);
  if (!mode) return null;

  const validLevels = getExerciseModeSpec(mode)?.levels || [];
  let level = validLevels[0] ?? 1;
  if (mode === "melody") {
    const mr = raw.melodyRange || raw.level;
    level = validLevels.includes(mr) ? mr : "do-fa";
  } else if (mode === "interval-custom") {
    level = 1;
  } else {
    const parsed = parseInt(raw.level, 10);
    level = validLevels.includes(parsed) ? parsed : (validLevels[0] ?? 1);
  }

  const out = { mode, level };

  const bpmNum = parseInt(raw.bpm, 10);
  out.bpm = (doesExerciseModeSupportBpm(mode) && Number.isFinite(bpmNum) && bpmNum >= 55 && bpmNum <= 160) ? bpmNum : 0;

  if (mode === "cadence-endings" || mode === "cadence-endings-minor") {
    if (EXERCISE_CONFIG_ALLOWED_KEY_MODES.includes(raw.keyMode) && raw.keyMode !== "fixed") {
      out.keyMode = raw.keyMode;
    }
  }

  if (mode === "cadence" || mode === "cadence-minor") {
    if (raw.cadencePos === "random") out.cadencePos = "random";
    if (EXERCISE_CONFIG_ALLOWED_KEY_MODES.includes(raw.keyMode) && raw.keyMode !== "fixed") {
      out.keyMode = raw.keyMode;
    }
    const ts = raw.timeSignature || raw.timeSig;
    if (EXERCISE_CONFIG_ALLOWED_TIME_SIGS.includes(ts) && ts !== "4/4") {
      out.timeSignature = ts;
    }
  }

  if (mode === "interval-melodic" || mode === "interval-melodic-down" || mode === "interval-custom") {
    if (raw.intervalMelodicThenHarmonic === true) out.intervalMelodicThenHarmonic = true;
  }

  if (mode === "interval-custom") {
    if (PRACTICE_OPTION_RULES.intervalCustomRoot.includes(raw.intervalCustomRoot)) {
      out.intervalCustomRoot = raw.intervalCustomRoot;
    }
    if (PRACTICE_OPTION_RULES.intervalCustomScale.includes(raw.intervalCustomScale)) {
      out.intervalCustomScale = raw.intervalCustomScale;
    }
    if (PRACTICE_OPTION_RULES.intervalCustomScope.includes(raw.intervalCustomScope)) {
      out.intervalCustomScope = raw.intervalCustomScope;
    }
    if (Array.isArray(raw.intervalCustomPool)) {
      const pool = Array.from(new Set(raw.intervalCustomPool
        .filter(k => typeof k === "string" && /^[A-Za-z0-9]{2,4}$/.test(k))));
      if (pool.length >= 2 && pool.length <= 8) out.intervalCustomPool = pool;
    }
  }

  if (mode === "solfege" && level === 17) {
    if (PRACTICE_OPTION_RULES.solfegeCustomKey.includes(raw.solfegeCustomKey)) {
      out.solfegeCustomKey = raw.solfegeCustomKey;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomTonality.includes(raw.solfegeCustomTonality)) {
      out.solfegeCustomTonality = raw.solfegeCustomTonality;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomRange.includes(raw.solfegeCustomRange)) {
      out.solfegeCustomRange = raw.solfegeCustomRange;
    }
    if (PRACTICE_OPTION_RULES.solfegeCustomOctave.includes(raw.solfegeCustomOctave)) {
      out.solfegeCustomOctave = raw.solfegeCustomOctave;
    }
  }

  if (mode === "melody") {
    out.melodyRange = level;
    if (PRACTICE_OPTION_RULES.melodyKeyMode.includes(raw.melodyKeyMode) && raw.melodyKeyMode !== "fixed") {
      out.melodyKeyMode = raw.melodyKeyMode;
    }
    if (PRACTICE_OPTION_RULES.melodyOctaveMode.includes(raw.melodyOctaveMode) && raw.melodyOctaveMode !== "single") {
      out.melodyOctaveMode = raw.melodyOctaveMode;
    }
    if (PRACTICE_OPTION_RULES.melodyStyle.includes(raw.melodyStyle) && raw.melodyStyle !== "steady") {
      out.melodyStyle = raw.melodyStyle;
    }
    if (raw.melodyPulse === false) {
      out.melodyPulse = false;
    }
  }

  if (mode === "rhythm-tap") {
    if (raw.rhythmTapReadMode === true) out.rhythmTapReadMode = true;
    if (raw.rhythmTapClick === false) out.rhythmTapClick = false;
  }
  if (RHYTHM_DICTATION_GUIDED_MODES.includes(mode) && raw.rhythmDictationGuided === true) {
    out.rhythmDictationGuided = true;
  }

  if (mode.startsWith("modes-")) {
    if (PRACTICE_OPTION_RULES.modesRoot.includes(raw.modesRoot) && raw.modesRoot !== "auto") {
      out.modesRoot = raw.modesRoot;
    }
    if (raw.modesRootPad === true) out.modesRootPad = true;
  }

  if (CHORD_ROOT_MODES.includes(mode) && PRACTICE_OPTION_RULES.chordRoot.includes(raw.chordRoot) && raw.chordRoot !== "0") {
    out.chordRoot = raw.chordRoot;
  }

  const supportsNotationKeyMode = typeof isNotationStaffMode === "function"
    ? isNotationStaffMode(mode)
    : (mode.startsWith("notation-") && !isNotationTheoryMode(mode) && !isScaleBuildMode(mode) && mode !== "notation-symbols" && mode !== "notation-rhythm-entry" && mode !== "notation-two-voice");
  if (supportsNotationKeyMode && raw.notationKeyMode) {
    const nkm = typeof normalizeNotationKeyMode === "function"
      ? normalizeNotationKeyMode(raw.notationKeyMode)
      : String(raw.notationKeyMode).slice(0, 16);
    if (nkm && nkm !== "none") out.notationKeyMode = nkm;
  }

  if (mode === "sing-interval" && PRACTICE_OPTION_RULES.singIntervalDirection.includes(raw.singIntervalDirection) && raw.singIntervalDirection !== "up") {
    out.singIntervalDirection = raw.singIntervalDirection;
  }
  if (mode === "midi-interval" && PRACTICE_OPTION_RULES.midiIntervalDirection.includes(raw.midiIntervalDirection) && raw.midiIntervalDirection !== "up") {
    out.midiIntervalDirection = raw.midiIntervalDirection;
  }
  // Gitarre ist der Standard und steht nicht dabei. So bleiben ältere Einträge und Links gültig.
  if (hasTabInstrumentChoice(mode, out.level) && raw.tabInstrument === "bass") out.tabInstrument = "bass";

  return out;
}

/** Stabile Signatur einer Übungskonfiguration (ohne id/title), um Duplikate beim Merken zu erkennen. */
function getExerciseConfigSignature(raw) {
  const clean = sanitizeExerciseConfig(raw);
  if (!clean) return "";
  const sorted = {};
  Object.keys(clean).sort().forEach(k => {
    const v = clean[k];
    sorted[k] = Array.isArray(v) ? [...v].sort() : v;
  });
  return JSON.stringify(sorted);
}

function getDefaultExerciseLabelForCatalog(mode) {
  const spec = getExerciseModeSpec(mode);
  if (spec && spec.label) return spec.label;
  return String(mode || "");
}

// Frühere deutsche Standardnamen: Gespeicherte Übungen und Mix-Schritte tragen sie als Titel. Beim Laden bekommen
// sie den heutigen Namen, sonst gälten sie als selbst vergeben und blieben in jeder Sprache deutsch.
const LEGACY_EXERCISE_LABELS = Object.freeze({
  "interval-melodic": "Intervalle (Aufwärts)",
  "interval-melodic-down": "Intervalle (Abwärts)",
  "interval-harmonic": "Intervalle (Gleichz.)",
  "interval-drone": "Intervalle (Grundton-Fläche)",
  "intonation": "Intonation (zu hoch / zu tief)",
  "chord-arp-up": "Akkorde (Arpeggio ↗)",
  "chord-arp-down": "Akkorde (Arpeggio ↘)",
  "interval-chords": "Akkorde (Gleichz.)",
  "solfege": "Solfège",
  "rhythm-meter": "Rhythmus • Taktart",
  "rhythm-dictation": "Rhythmus • Diktat",
  "rhythm-tap": "Rhythmus • Nachklopfen",
  "rhythm-groove": "Rhythmus • Groove",
  "prod-tone": "Frequenzen • Reinton",
  "prod-eq-noise": "EQ • Boost im Noise",
  "prod-eq-mix": "EQ im Band-Mix (Boost & Cut)",
  "modes-scale": "Modi • Tonleitern erkennen",
  "modes-char": "Modi • Charakterton",
  "modes-cadence": "Modi • Kadenzen & Akkordpendel",
  "notation-treble": "Notation • Violinschlüssel",
  "notation-bass": "Notation • Bassschlüssel",
  "notation-alto": "Notation • Altschlüssel",
  "notation-tenor": "Notation • Tenorschlüssel",
  "notation-key-id": "Notation • Tonart bestimmen",
  "notation-scales": "Notation • Tonleiter erkennen",
  "notation-meter": "Notation • Taktart lesen",
  "notation-mixed": "Notation • Schlüssel-Mix",
  "notation-grand": "Notation • Doppelsystem",
  "notation-melody-entry": "Notation • Melodielücken",
  "notation-rhythm-entry": "Notation • Rhythmus notieren",
  "notation-melody-dictation": "Notation • Melodiediktat (frei)",
  "notation-two-voice": "Notation • Zweistimmiges Diktat",
  "notation-chord-build": "Notation • Akkorde bilden",
  "notation-chords": "Notation • Akkorde lesen",
  "notation-symbols": "Notation • Symbole & Begriffe",
  "interval-custom": "Intervalle (Eigene Auswahl)"
});

function sanitizeExerciseTitle(rawTitle, mode) {
  const title = truncateUserText(rawTitle || "", 36);
  return title === LEGACY_EXERCISE_LABELS[mode] ? getDefaultExerciseLabelForCatalog(mode) : title;
}

function sanitizeSavedExerciseEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const cfg = sanitizeExerciseConfig(raw);
  if (!cfg) return null;
  const idStr = String(raw.id || `ex_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const titleStr = sanitizeExerciseTitle(raw.title, cfg.mode) || getDefaultExerciseLabelForCatalog(cfg.mode);
  return {
    id: idStr || `ex_${Date.now()}_${fallbackIdx}`,
    title: titleStr,
    ...cfg
  };
}

function sanitizeMixStep(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const cfg = sanitizeExerciseConfig(raw, { fallbackMode: raw.fallbackMode || null });
  if (!cfg) return null;
  const limitType = raw.limitType === "minutes" ? "minutes" : "tasks";
  const defaultVal = limitType === "minutes" ? MIX_STEP_DEFAULT_MINUTES : MIX_STEP_DEFAULT_TASKS;
  const parsedVal = parseInt(raw.limitValue, 10);
  const limitValue = Number.isFinite(parsedVal)
    ? Math.max(MIX_STEP_MIN_LIMIT, Math.min(MIX_STEP_MAX_LIMIT, parsedVal))
    : defaultVal;
  const titleStr = sanitizeExerciseTitle(raw.title, cfg.mode) || getDefaultExerciseLabelForCatalog(cfg.mode);
  const out = {
    title: titleStr,
    ...cfg,
    limitType,
    limitValue
  };
  if (typeof raw.savedExerciseId === "string" && raw.savedExerciseId) {
    const cleanRef = raw.savedExerciseId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
    if (cleanRef) out.savedExerciseId = cleanRef;
  }
  return out;
}

function sanitizeMixEntry(raw, fallbackIdx = 0) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  let steps = [];
  if (Array.isArray(raw.steps) && raw.steps.length > 0) {
    steps = raw.steps.map((s, idx) => sanitizeMixStep(s, idx)).filter(Boolean).slice(0, MIX_MAX_STEPS);
  } else {
    // Alt-Format (Schema ≤ 3): einzelne Übung direkt auf dem Mix-Objekt → in 1-Schritt-Reihe umwandeln
    const legacyMode = typeof raw.mode === "string" && getExerciseModeSpec(raw.mode) ? raw.mode : "cadence";
    const singleStep = sanitizeMixStep({
      ...raw,
      mode: legacyMode,
      limitType: raw.limitType === "minutes" ? "minutes" : "tasks",
      limitValue: raw.limitValue ?? MIX_STEP_DEFAULT_TASKS
    }, 0);
    if (singleStep) steps = [singleStep];
  }
  if (steps.length === 0) return null;
  const idStr = String(raw.id || `mix_${Date.now()}_${fallbackIdx}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const firstStep = steps[0];
  const titleStr = sanitizeExerciseTitle(raw.title, firstStep.mode) || firstStep.title || getDefaultExerciseLabelForCatalog(firstStep.mode);
  return {
    id: idStr || `mix_${Date.now()}_${fallbackIdx}`,
    title: titleStr,
    steps,
    // Zeitpunkt der letzten Änderung im Mix-Editor: Beim Zusammenführen zweier Profile gilt die spätere Fassung
    ...(Number.isFinite(raw.updatedAt) && raw.updatedAt > 0 ? { updatedAt: Math.round(raw.updatedAt) } : {})
  };
}

function sanitizeWeeklyGoalDays(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return 0;
  const rounded = Math.round(n);
  if (rounded === 0) return 0;
  if (rounded >= 2 && rounded <= 7 && n === rounded) return rounded;
  return 0;
}

// Aktiver Lernpfad: nur Format prüfen – ob die ID (noch) im Katalog steht, entscheidet getActiveLearningPath()
function sanitizeLearningPathState(raw) {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const id = typeof src.activeId === "string" && /^[a-z0-9-]{2,40}$/.test(src.activeId) ? src.activeId : "";
  const day = Number(src.startedDay);
  return {
    activeId: id,
    startedDay: id && Number.isInteger(day) && day > 0 && day < 1e6 ? day : 0
  };
}

function sanitizeUserProfile(raw) {
  const def = createDefaultProfile();
  if (!raw || typeof raw !== "object") return def;

  const validRole = (typeof raw.role === "string" && Object.prototype.hasOwnProperty.call(PROFILE_ROLE_OPTIONS, raw.role))
    ? raw.role
    : PROFILE_ROLE_DEFAULT;
  const validInstruments = Array.isArray(raw.instruments)
    ? Array.from(new Set(
        raw.instruments
          .map(i => (i === "Schlagzeug" ? "Percussion" : i))
          .filter(i => PROFILE_INSTRUMENT_OPTIONS.includes(i))
      )).slice(0, PROFILE_INSTRUMENT_OPTIONS.length)
    : def.instruments;
  const focuses = normalizeProfileFocuses(raw.focuses, raw.focus);
  const breakEnabled = raw.breakReminderEnabled === undefined ? DEFAULT_BREAK_REMINDER_ENABLED : Boolean(raw.breakReminderEnabled);
  const breakMinutes = sanitizeBreakReminderMinutes(raw.breakReminderMinutes);

  let savedExercises = def.savedExercises;
  if (Array.isArray(raw.savedExercises)) {
    savedExercises = raw.savedExercises.map((e, idx) => sanitizeSavedExerciseEntry(e, idx)).filter(Boolean).slice(0, SAVED_EXERCISES_MAX);
  }

  let mixes = def.mixes;
  if (Array.isArray(raw.mixes)) {
    mixes = raw.mixes.map((m, idx) => sanitizeMixEntry(m, idx)).filter(Boolean).slice(0, MIXES_MAX);
  }

  let metronomeProfiles = def.metronomeProfiles;
  if (Array.isArray(raw.metronomeProfiles)) {
    metronomeProfiles = raw.metronomeProfiles
      .map((mp, idx) => sanitizeMetronomeProfileEntry(mp, idx))
      .filter(Boolean)
      .slice(0, METRONOME_PROFILES_MAX);
  }

  const customThemes = Array.isArray(raw.customThemes)
    ? sanitizeCustomThemesArray(raw.customThemes)
    : def.customThemes;

  const examHistory = Array.isArray(raw.examHistory)
    ? sanitizeExamHistoryArray(raw.examHistory)
    : [];

  return {
    schemaVersion: PROFILE_SCHEMA_VERSION,
    name: truncateUserText(raw.name || "", 24),
    role: validRole,
    instruments: validInstruments,
    focus: focuses[0] || "allround",
    focuses: focuses,
    notation: raw.notation === "intl" ? "intl" : "de",
    notationManual: Boolean(raw.notationManual),
    intervalNotation: raw.intervalNotation === "intl" ? "intl" : "de",
    intervalNotationManual: Boolean(raw.intervalNotationManual),
    intervalDistanceHelp: sanitizeIntervalDistanceHelp(raw.intervalDistanceHelp),
    intervalDistanceHelpManual: Boolean(raw.intervalDistanceHelpManual),
    exerciseHints: Boolean(raw.exerciseHints),
    exerciseHintsManual: Boolean(raw.exerciseHintsManual),
    tempoShowBpm: raw.tempoShowBpm !== false,
    tempoShowBpmManual: Boolean(raw.tempoShowBpmManual),
    solfegeLabels: raw.solfegeLabels === "numbers" ? "numbers" : "syllables",
    harmonyLabels: raw.harmonyLabels === "functions" ? "functions" : "roman",
    breakReminderEnabled: breakEnabled,
    breakReminderMinutes: breakMinutes,
    savedExercises: savedExercises,
    mixes: mixes,
    metronomeProfiles: metronomeProfiles,
    metronomeMix: sanitizeMetronomeMix(raw.metronomeMix),
    metronomeSound: normalizeMetronomeSoundProfile(raw.metronomeSound),
    instrumentMix: sanitizeInstrumentMix(raw.instrumentMix),
    pianoSound: sanitizePianoSound(migratePianoSoundDefaults(raw)),
    pianoSoundDefaultV2: true,
    droneMix: sanitizeDroneMix(migrateDroneMixDefault(raw)),
    droneMixDefaultV2: true,
    droneMixDefaultV3: true,
    customThemes: customThemes,
    examHistory: examHistory,
    examRefresh: sanitizeExamRefresh(raw.examRefresh),
    // Ältere Profile (vor Einführung des Felds) gelten als „schon geübt“
    hasPracticed: raw.hasPracticed === undefined ? true : Boolean(raw.hasPracticed),
    showHomeQuickMixes: Boolean(raw.showHomeQuickMixes),
    homeQuickMixMode: sanitizeHomeQuickMixMode(raw.homeQuickMixMode, raw.showHomeQuickMixes ? "custom" : "auto"),
    singAlongTips: raw.singAlongTips !== false,
    singAlongPause: Boolean(raw.singAlongPause),
    singAlongIntroCounts: (raw.singAlongIntroCounts && typeof raw.singAlongIntroCounts === "object")
      ? Object.fromEntries(Object.entries(raw.singAlongIntroCounts)
          .filter(([k, v]) => /^[a-z-]{3,32}$/.test(k) && Number.isFinite(Number(v)))
          .map(([k, v]) => [k, Math.max(0, Math.min(99, Math.round(Number(v))))]))
      : {},
    singAlongIntroDone: Boolean(raw.singAlongIntroDone),
    // Stimmlage für „… treffen“ ("" = noch nicht gewählt)
    singVoiceRange: ["mixed", "soprano", "alto", "tenor", "bass"].includes(raw.singVoiceRange) ? raw.singVoiceRange : "",
    exerciseTutorials: raw.exerciseTutorials !== false,
    seenTutorials: Array.isArray(raw.seenTutorials)
      ? Array.from(new Set(raw.seenTutorials.filter(k => typeof k === "string" && /^[a-z0-9-]{2,32}$/.test(k)))).slice(-SEEN_TUTORIALS_MAX)
      : [],
    modesRootHintSeen: Boolean(raw.modesRootHintSeen),
    chordRootHintSeen: Boolean(raw.chordRootHintSeen),
    chordRootChangeSeen: Boolean(raw.chordRootChangeSeen),
    intervalRootChangeSeen: Boolean(raw.intervalRootChangeSeen),
    majorMinorBreakSeen: Boolean(raw.majorMinorBreakSeen),
    cadenceKeyHintSeen: Boolean(raw.cadenceKeyHintSeen),
    tuner: sanitizeTunerPrefs(raw.tuner),
    fretboardTab: raw.fretboardTab === true,
    showAchievements: raw.showAchievements !== false,
    showProgressHints: raw.showProgressHints !== false,
    showCategoryDetails: raw.showCategoryDetails === true,
    showStageSticker: raw.showStageSticker !== false,
    reduceTransparency: raw.reduceTransparency === true,
    // Tagesrunde: Kurz 6 / Normal 12 / Lang 21 Aufgaben (gleiche Werte wie DAILY_ROUND_LENGTHS in js/daily-round.js)
    dailyRoundLength: [6, 12, 21].includes(Number(raw.dailyRoundLength)) ? Number(raw.dailyRoundLength) : 12,
    // Stufe, bei der „Neuer Impuls“ bleibt, z. B. „cadence:1:last“ (js/daily-round.js prüft, ob sie noch passt)
    dailyRoundNewLevel: typeof raw.dailyRoundNewLevel === "string" && LEVEL_STATS_KEY_RE.test(raw.dailyRoundNewLevel) ? raw.dailyRoundNewLevel : "",
    weeklyGoalDays: sanitizeWeeklyGoalDays(raw.weeklyGoalDays),
    learningPath: sanitizeLearningPathState(raw.learningPath),
    hearingComparisons: sanitizeHearingComparisons(raw.hearingComparisons),
    selectedTitleId: typeof raw.selectedTitleId === "string" && /^[a-z0-9-]{2,32}$/.test(raw.selectedTitleId)
      ? raw.selectedTitleId
      : "",
    achievements: typeof sanitizeAchievementsData === "function"
      ? sanitizeAchievementsData(raw.achievements)
      : (raw.achievements && typeof raw.achievements === "object" ? raw.achievements : { unlocked: {}, stats: {} }),
    practice: sanitizePracticeProgress(raw.practice),
    reviewWeights: sanitizeReviewWeights(raw.reviewWeights),
    reviewConfusions: sanitizeReviewConfusions(raw.reviewConfusions),
    levelStats: sanitizeLevelStats(raw.levelStats),
    pathChecks: sanitizePathChecks(raw.pathChecks),
    practiceShares: sanitizePracticeShares(raw.practiceShares)
  };
}

// ---------- Beschädigtes Profil ----------
// Lässt sich das gespeicherte Profil nicht vollständig lesen, übernimmt loadUserProfile() jedes noch lesbare Feld und
// hebt den alten Text unverändert als Kopie auf, bevor ihn das nächste Speichern ersetzt. Das Konto zeigt die Kopie,
// bis sie wiederhergestellt oder gelöscht ist (js/profile.js, „Kopie eines beschädigten Profils“).
let _profileRescuePending = false; // Lesen fehlgeschlagen, Kopie noch nicht angelegt
let _profileDamageFound = false;   // in dieser Sitzung aufgefallen → Hinweis nach dem Start

function getProfileRescueCopy() {
  try {
    return (typeof localStorage !== "undefined" && localStorage.getItem(PROFILE_RESCUE_STORAGE_KEY)) || "";
  } catch (_err) {
    return "";
  }
}

/** Legt die Kopie an, falls eine aussteht. false: noch nicht möglich, das Profil darf dann nicht überschrieben werden. */
function keepProfileRescueCopy() {
  if (!_profileRescuePending) return true;
  try {
    const raw = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY) || "";
    // Ohne ein einziges ausgefülltes Feld gibt es nichts zu retten; eine ausführlichere ältere Kopie bleibt stehen
    if (/"\w+"\s*:\s*[^\s,}]/.test(raw) && raw.length > getProfileRescueCopy().length) {
      localStorage.setItem(PROFILE_RESCUE_STORAGE_KEY, raw);
    }
    _profileRescuePending = false;
    return true;
  } catch (_err) {
    return false;
  }
}

/** Kopie bewusst aufgeben (gelöscht, wiederhergestellt oder alles zurückgesetzt). */
function clearProfileRescueCopy() {
  _profileRescuePending = false;
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(PROFILE_RESCUE_STORAGE_KEY);
  } catch (_err) {}
}

function readStoredUserProfile(parsed) {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new TypeError("profile is not an object");
  const needsLegacyThemes = !(Number(parsed.schemaVersion) >= 2);
  return sanitizeUserProfile(migrateUserProfileSchema(parsed, {
    legacyCustomThemes: needsLegacyThemes ? loadLegacyCustomThemesFromStorage() : null
  }));
}

/** Feld für Feld: Ein einzelner Fehler (kaputter Wert, Fehler in einer Teilprüfung) kostet nur dieses Feld. */
function rescueReadableProfileFields(parsed) {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const { schemaVersion, ...fields } = parsed;
  let kept = { schemaVersion };
  let rescued = null;
  for (const [key, value] of Object.entries(fields)) {
    try {
      const next = { ...kept, [key]: value };
      rescued = readStoredUserProfile(next);
      kept = next;
    } catch (_err) {}
  }
  return rescued;
}

// Merkt sich den zuletzt geladenen bzw. geschriebenen Profil-String dieses Tabs,
// um gleichzeitige Änderungen aus einem anderen Tab nicht still zu überschreiben (B-19).
let _lastPersistedProfileJson = null;

function notePersistedProfileRaw(rawJson) {
  _lastPersistedProfileJson = typeof rawJson === "string" ? rawJson : null;
}

function getLastPersistedProfileRaw() {
  return _lastPersistedProfileJson;
}

/**
 * Führt Fortschritte aus einem anderen Tab (remoteProfile) nicht-destruktiv mit dem lokalen
 * Stand (localProfile) zusammen, damit paralleles Üben in zwei Tabs keinen Fortschritt verliert.
 */
function mergeExternalProfileChanges(localProfile, remoteProfile) {
  if (!localProfile || !remoteProfile || typeof remoteProfile !== "object") return localProfile;
  const merged = sanitizeUserProfile(localProfile);
  const remote = sanitizeUserProfile(remoteProfile);

  // 1) Stufen-Fortschritt: fehlende oder deutlich weiter fortgeschrittene / sicherere Stufen retten
  const localStats = merged.levelStats || {};
  const remoteStats = remote.levelStats || {};
  for (const [key, rRec] of Object.entries(remoteStats)) {
    const lRec = localStats[key];
    if (!lRec) {
      localStats[key] = rRec.slice();
    } else {
      const rBetter = (rRec[4] > lRec[4])
        || (rRec[4] === lRec[4] && (rRec[2] > lRec[2] || (rRec[2] === lRec[2] && rRec[0] > lRec[0])));
      if (rBetter) localStats[key] = rRec.slice();
    }
  }
  merged.levelStats = sanitizeLevelStats(localStats);
  for (const [key, rec] of Object.entries(remote.pathChecks)) {
    const own = merged.pathChecks[key];
    if (!own || rec[0] > own[0] || (rec[0] === own[0] && rec[1] > own[1])) merged.pathChecks[key] = rec;
  }

  // 2) Meilensteine & Tageswerte (Vereinigungsmenge bzw. Maximum je Tag)
  const lAch = merged.achievements || { unlocked: {}, stats: {} };
  const rAch = remote.achievements || { unlocked: {}, stats: {} };
  const unlocked = { ...(rAch.unlocked || {}), ...(lAch.unlocked || {}) };
  for (const [id, rVal] of Object.entries(rAch.unlocked || {})) {
    const lVal = lAch.unlocked?.[id];
    if (lVal && rVal && typeof lVal === "number" && typeof rVal === "number") {
      unlocked[id] = Math.min(lVal, rVal);
    }
  }
  const lAStats = lAch.stats || {};
  const rAStats = rAch.stats || {};
  const daySet = new Set([
    ...(Array.isArray(lAStats.practiceDays) ? lAStats.practiceDays : []),
    ...(Array.isArray(rAStats.practiceDays) ? rAStats.practiceDays : [])
  ]);
  const mergeDayMap = (a, b) => {
    const out = { ...(b || {}), ...(a || {}) };
    for (const [k, v] of Object.entries(b || {})) {
      if (Number.isFinite(v)) out[k] = Math.max(Number(out[k]) || 0, v);
    }
    return out;
  };
  merged.achievements = typeof sanitizeAchievementsData === "function"
    ? sanitizeAchievementsData({
        ...lAch,
        unlocked,
        stats: {
          ...rAStats,
          ...lAStats,
          practiceDays: Array.from(daySet).sort(),
          practiceDayCounts: mergeDayMap(lAStats.practiceDayCounts, rAStats.practiceDayCounts),
          practiceDaySeconds: mergeDayMap(lAStats.practiceDaySeconds, rAStats.practiceDaySeconds),
          solvedCount: Math.max(Number(lAStats.solvedCount) || 0, Number(rAStats.solvedCount) || 0),
          bestPracticeDaySeconds: Math.max(Number(lAStats.bestPracticeDaySeconds) || 0, Number(rAStats.bestPracticeDaySeconds) || 0)
        }
      })
    : lAch;

  // 3) Prüfungsverlauf (fehlende Prüfungs-IDs erhalten)
  const seenExamIds = new Set((merged.examHistory || []).map(e => e?.id).filter(Boolean));
  const extraExams = (remote.examHistory || []).filter(e => e?.id && !seenExamIds.has(e.id));
  if (extraExams.length) {
    // Neueste zuerst, damit beim Kürzen die ältesten herausfallen
    merged.examHistory = sanitizeExamHistoryArray([...(merged.examHistory || []), ...extraExams]
      .sort((a, b) => b.completedAt - a.completedAt));
  }

  // 4) Gesehene Tutorials (Vereinigungsmenge)
  if (Array.isArray(remote.seenTutorials) && remote.seenTutorials.length) {
    merged.seenTutorials = Array.from(new Set([...(remote.seenTutorials || []), ...(merged.seenTutorials || [])])).slice(-SEEN_TUTORIALS_MAX);
  }

  // 5) Anteile anderer Geräte: Hat der andere Tab eine Sicherung geladen, gehören sie zu den Summen von oben
  for (const [id, share] of Object.entries(remote.practiceShares.devices)) {
    const known = merged.practiceShares.devices[id];
    merged.practiceShares.devices[id] = known ? combinePracticeShares(known, share, Math.max) : share;
  }
  merged.practiceShares.id ||= remote.practiceShares.id;

  return merged;
}

function loadUserProfile() {
  let parsed = null;
  try {
    if (typeof localStorage === "undefined") {
      _lastPersistedProfileJson = null;
      return createDefaultProfile();
    }
    const raw = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY);
    if (raw) {
      parsed = JSON.parse(raw);
      const loaded = readStoredUserProfile(parsed);
      _lastPersistedProfileJson = raw;
      return loaded;
    }
    _lastPersistedProfileJson = null;
  } catch (_err) {
    _lastPersistedProfileJson = null;
    _profileDamageFound = true;
    _profileRescuePending = true;
    keepProfileRescueCopy();
    const rescued = rescueReadableProfileFields(parsed);
    if (rescued) return rescued;
  }
  // Kein (lesbares) Profil, aber evtl. Alt-Themes aus einer sehr frühen Version
  const def = createDefaultProfile();
  def.customThemes = loadLegacyCustomThemesFromStorage();
  return def;
}

// Die Start-Aufgabe, die app.js beim Laden im Hintergrund erzeugt, darf nichts speichern: Bei einem Erststart
// stünde sonst schon ein Profil im Speicher, isFirstRunOnboardingNeeded() wäre falsch und der Willkommens-
// Assistent würde übersprungen (u. a. nach dem Neuinstallieren der Android-App). Änderungen bleiben im
// Arbeitsspeicher und landen mit dem nächsten echten Speichern im Profil.
let _profilePersistSuspendDepth = 0;

function runWithoutProfilePersist(fn) {
  _profilePersistSuspendDepth += 1;
  try {
    return fn();
  } finally {
    _profilePersistSuspendDepth -= 1;
  }
}

/** Bis zum Neuladen der Seite nichts mehr speichern (handleExternalAppReset) */
function suspendProfilePersistUntilReload() {
  _profilePersistSuspendDepth += 1;
}

function buildPersistedUserProfile(profile) {
  const sanitized = sanitizeUserProfile(profile);
  const compactThemes = sanitized.customThemes.map(t => t ? {
    id: t.id,
    slotIndex: t.slotIndex,
    name: t.name,
    colors: t.colors,
    updatedAt: t.updatedAt
  } : null);
  return {
    sanitized,
    persisted: { ...sanitized, customThemes: compactThemes }
  };
}

/**
 * Speichert das Profil. Rückgabe true, wenn das Profil selbst sicher im localStorage steht
 * (der Theme-Darstellungs-Cache zählt nicht). options.silent: keinen allgemeinen Speicher-Hinweis zeigen.
 * options.requireWrite: aufgeschobenes Speichern gilt nicht als bestätigter Schreibvorgang.
 */
function saveUserProfile(profile, options = null) {
  if (_profilePersistSuspendDepth > 0) return !options?.requireWrite;
  let sanitized = null;
  try {
    if (typeof localStorage === "undefined") return false;
    let sourceProfile = profile;
    if (!options?.forceOverwrite && _lastPersistedProfileJson !== null) {
      const currentRaw = localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY);
      if (currentRaw && currentRaw !== _lastPersistedProfileJson) {
        try {
          const remoteProfile = readStoredUserProfile(JSON.parse(currentRaw));
          sourceProfile = mergeExternalProfileChanges(profile, remoteProfile);
        } catch (_mergeErr) {}
      }
    }
    const built = buildPersistedUserProfile(sourceProfile);
    sanitized = built.sanitized;
    // Ein beschädigter alter Stand wird erst ersetzt, wenn seine Kopie sicher liegt
    if (!keepProfileRescueCopy()) throw new Error("profile copy missing");
    const serialized = JSON.stringify(built.persisted);
    localStorage.setItem(PERSONAL_PROFILE_STORAGE_KEY, serialized);
    _lastPersistedProfileJson = serialized;
    if (sourceProfile !== profile && profile && typeof profile === "object") {
      Object.assign(profile, sanitized);
    }
  } catch (_err) {
    if (!options?.silent) notifyStorageSaveFailed();
    return false;
  }
  try {
    saveCustomThemesToStorage(sanitized.customThemes);
    syncNativeStorageMirror();
    if (typeof scheduleLocalRemindersContentRefresh === "function") scheduleLocalRemindersContentRefresh();
    if (typeof scheduleAndroidWidgetSync === "function") scheduleAndroidWidgetSync();
    if (typeof scheduleDeviceSync === "function") scheduleDeviceSync(); // lädt erst nach dieser Datei
  } catch (_cacheErr) {}
  return true;
}
