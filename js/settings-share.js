// =====================================================
// EINSTELLUNGEN TEILEN & ÜBERNEHMEN (js/settings-share.js)
// =====================================================
// Links #set=… mit einer Zusammenstellung von Einstellungen, z. B. von einer Lehrkraft für Eltern und Kinder.
// QR-Code, Teilen-Fenster und das Lesen von Links kommen aus js/homework.js (Nutzlast { kind: "settings" }).
// Die Zusammenstellung ändert nichts an der eigenen App. Nie im Link: Name, PIN, Übungsstand, Ergebnisse,
// Übungsstatistik, Sprache, Farbschema und Geräte-Einstellungen. Die App bringt bewusst keine Vorlagen mit.
"use strict";

// ---------- 1. FORMAT ----------
// #set=c=<Kürzel+Wert je Einstellung>&i=<Instrumente>&f=<Schwerpunkte>&p=<Lernpfad>&t=<Titel als Base64url>
// Kürzel stehen in verschickten Links: nie umbenennen oder neu vergeben. Unbekannte Kürzel überspringt die App,
// Links aus neueren Versionen bleiben so lesbar. Der längste Link muss in jeder App-Sprache in den QR-Code passen (213 Byte).

const SHARED_SWITCH_CODES = Object.freeze({ 0: false, 1: true });

const SHARED_SETTINGS_FIELDS = Object.freeze([
  { id: "explorer", code: "e", codes: SHARED_SWITCH_CODES, label: "explorer.optOn", hint: "settings.explorerSub" },
  { id: "round", code: "r", codes: { s: 6, n: 12, l: 21 }, label: "home.dailyRoundTitle",
    options: { 6: "dailyRound.lengthShort", 12: "dailyRound.lengthNormal", 21: "dailyRound.lengthLong" } },
  { id: "tutorials", code: "t", codes: SHARED_SWITCH_CODES, label: "settings.tutorialsShort", hint: "settings.tutorialsHint" },
  { id: "singTips", code: "g", codes: SHARED_SWITCH_CODES, label: "settings.singTipsLabel", hint: "settings.singHint" },
  { id: "singPause", code: "u", codes: SHARED_SWITCH_CODES, label: "settings.singPauseShort", hint: "settings.singPauseSub" },
  { id: "autoNext", code: "a", codes: SHARED_SWITCH_CODES, label: "settings.autoNextShort", hint: "settings.autoNextHint" },
  { id: "answerSound", code: "k", codes: SHARED_SWITCH_CODES, label: "settings.answerSoundShort", hint: "settings.answerSoundHint" },
  { id: "tempoBpm", code: "b", codes: SHARED_SWITCH_CODES, label: "settings.tempoBpmShort", hint: "settings.tempoBpmShortSub" },
  { id: "hints", code: "h", codes: SHARED_SWITCH_CODES, label: "space.exerciseHints", hint: "settings.exerciseHintsShortSub" },
  { id: "progress", code: "p", codes: SHARED_SWITCH_CODES, label: "space.progressHints", hint: "settings.progressHintsShortSub" },
  { id: "details", code: "d", codes: SHARED_SWITCH_CODES, label: "settings.categoryDetails", hint: "settings.categoryDetailsShortSub" },
  { id: "distance", code: "x", codes: { o: "off", s: "semitones", k: "keys", f: "frets" }, label: "space.intervalDistanceHelp",
    options: { off: "space.intervalHelpOff", semitones: "space.intervalHelpSemitones", keys: "space.intervalHelpKeys", frets: "space.intervalHelpFrets" } },
  { id: "notation", code: "n", codes: { d: "de", i: "intl" }, label: "space.notationSystem",
    options: { de: "space.notationDe", intl: "space.notationIntl" } },
  { id: "intervalNotation", code: "v", codes: { d: "de", i: "intl" }, label: "space.intervalNotationSystem",
    options: { de: "space.intervalNotationDe", intl: "space.intervalNotationIntl" } },
  { id: "solfege", code: "s", codes: { s: "syllables", n: "numbers" }, label: "space.solfegeLabelSystem",
    options: { syllables: "space.solfegeSyllables", numbers: "space.solfegeNumbers" } },
  { id: "harmony", code: "y", codes: { r: "roman", f: "functions" }, label: "space.harmonyLabelSystem",
    options: { roman: "space.harmonyRoman", functions: "space.harmonyFunctions" } },
  // 0 = aus, sonst Minuten (5–30) als eine Stelle zur Basis 36
  { id: "breakMinutes", code: "z", label: "settings.breakReminderShort", hint: "settings.breakReminderHint" },
  { id: "wrongCompare", code: "w", codes: SHARED_SWITCH_CODES, label: "settings.wrongCompareShort", hint: "settings.wrongCompareHint" }
].map(field => Object.freeze(field)));

const SHARED_INSTRUMENT_CODES = Object.freeze({
  p: "Klavier", g: "Gitarre", v: "Gesang", b: "Bass", d: "Percussion", s: "Streicher", w: "Bläser", m: "Produktion"
});
const SHARED_FOCUS_CODES = Object.freeze({
  a: "allround", h: "harmony", m: "melody", r: "rhythm", n: "notation", p: "production", t: "modes"
});
const SHARED_BREAK_PRESETS = Object.freeze([5, 10, 15, 20, 25]);

function isSharedSettingsPayload(payload) {
  return payload?.kind === "settings";
}

function getSharedSettingsField(id) {
  return SHARED_SETTINGS_FIELDS.find(field => field.id === id) || null;
}

function isValidSharedSettingValue(field, value) {
  if (field.id === "breakMinutes") return value === 0 || (Number.isInteger(value) && value >= 5 && value <= 30);
  return Object.values(field.codes).includes(value);
}

/** Pfad im Entdecker-Modus wählbar? Gefragt ist der Modus der Zusammenstellung, nicht der des eigenen Geräts. */
function isSharedPathAvailable(path, explorer) {
  if (!path) return false;
  const own = state.settings.explorerMode;
  state.settings.explorerMode = Boolean(explorer);
  try {
    return isLearningPathAvailable(path);
  } finally {
    state.settings.explorerMode = own;
  }
}

/** Einzige Prüfung für Werte aus Links und aus der Zusammenstellung. Fehlende Werte bleiben beim Empfänger, wie sie sind. */
function sanitizeSharedSettingsPayload(raw) {
  const src = raw?.values;
  if (!src || typeof src !== "object") return null;
  const has = (key) => Object.prototype.hasOwnProperty.call(src, key);
  const values = {};
  SHARED_SETTINGS_FIELDS.forEach(field => {
    if (has(field.id) && isValidSharedSettingValue(field, src[field.id])) values[field.id] = src[field.id];
  });
  if (has("instruments") && Array.isArray(src.instruments)) {
    values.instruments = PROFILE_INSTRUMENT_OPTIONS.filter(inst => src.instruments.includes(inst));
  }
  if (has("focuses") && Array.isArray(src.focuses) && src.focuses.some(key => Object.values(SHARED_FOCUS_CODES).includes(key))) {
    values.focuses = normalizeProfileFocuses(src.focuses);
  }
  const path = has("path") && typeof src.path === "string" ? getLearningPathById(src.path) : null;
  // Eine Zusammenstellung mit Entdecker-Modus nennt nur Pfade, die es dort gibt
  if (path && isSharedPathAvailable(path, values.explorer)) values.path = path.id;
  if (!Object.keys(values).length) return null;
  const out = { kind: "settings", values };
  const title = sanitizeHomeworkTitle(raw);
  if (title) out.title = title;
  return out;
}

function encodeSharedTitle(title) {
  const binary = Array.from(qrUtf8Bytes(title), byte => String.fromCharCode(byte)).join("");
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharedTitle(code) {
  try {
    const binary = atob(String(code || "").replace(/-/g, "+").replace(/_/g, "/"));
    return decodeURIComponent(Array.from(binary, ch => `%${ch.charCodeAt(0).toString(16).padStart(2, "0")}`).join(""));
  } catch (_) {
    return "";
  }
}

function findSharedCode(codes, value) {
  return Object.keys(codes).find(code => codes[code] === value) || "";
}

function encodeSharedSettingsHash(payload) {
  const clean = sanitizeSharedSettingsPayload(payload);
  if (!clean) return "";
  const { values } = clean;
  const params = new URLSearchParams();
  const compact = SHARED_SETTINGS_FIELDS
    .filter(field => values[field.id] !== undefined)
    .map(field => field.code + (field.id === "breakMinutes" ? values.breakMinutes.toString(36) : findSharedCode(field.codes, values[field.id])))
    .join("");
  if (compact) params.set("c", compact);
  if (values.instruments) params.set("i", values.instruments.map(inst => findSharedCode(SHARED_INSTRUMENT_CODES, inst)).join("") || "0");
  if (values.focuses) params.set("f", values.focuses.map(key => findSharedCode(SHARED_FOCUS_CODES, key)).join(""));
  if (values.path) params.set("p", values.path);
  if (clean.title) params.set("t", encodeSharedTitle(clean.title));
  return `#set=${params.toString()}`;
}

function parseSharedSettingsQuery(query) {
  const params = new URLSearchParams(query);
  const values = {};
  const compact = params.get("c") || "";
  for (let i = 0; i + 1 < compact.length; i += 2) {
    const field = SHARED_SETTINGS_FIELDS.find(entry => entry.code === compact[i]);
    if (!field) continue;
    const value = compact[i + 1];
    if (field.id === "breakMinutes") values.breakMinutes = parseInt(value, 36);
    else if (Object.prototype.hasOwnProperty.call(field.codes, value)) values[field.id] = field.codes[value];
  }
  const readList = (key, codes) => Array.from(params.get(key))
    .filter(code => Object.prototype.hasOwnProperty.call(codes, code))
    .map(code => codes[code]);
  if (params.has("i")) {
    const instruments = readList("i", SHARED_INSTRUMENT_CODES);
    // „0“ heißt ausdrücklich „kein Instrument“; nur Unbekanntes lässt die Instrumente unberührt
    if (instruments.length || params.get("i") === "0") values.instruments = instruments;
  }
  if (params.has("f")) values.focuses = readList("f", SHARED_FOCUS_CODES);
  if (params.has("p")) values.path = params.get("p");
  return sanitizeSharedSettingsPayload({ values, title: decodeSharedTitle(params.get("t")) });
}

/** Sucht in eingefügtem Text (auch einer ganzen Nachricht) den ersten Lauscher-Link: Einstellungen, Hausaufgabe oder Mix. */
function parseSharedLinkText(text) {
  const match = String(text || "").slice(0, 4000).match(/#(?:set|hw|mix)=[^\s<>"]+/);
  return match ? parseHomeworkHash(match[0]) : null;
}

// ---------- 2. TEXTE ----------

function getSharedSettingLabel(id) {
  if (id === "instruments") return tr("Instrumente", "Instruments");
  if (id === "focuses") return tr("Schwerpunkt", "Focus");
  if (id === "path") return tr("Lernpfad", "Learning path");
  return getStaticI18nText(getSharedSettingsField(id)?.label) || id;
}

function getSharedSettingValueText(id, value) {
  const onOff = (on) => getStaticI18nText(on ? "settings.autoNextOn" : "settings.autoNextOff");
  if (id === "instruments") {
    return value.length ? value.map(getLocalizedProfileInstrumentLabel).join(", ") : tr("Kein Instrument", "No instrument");
  }
  if (id === "focuses") return value.map(key => getLocalizedProfileFocus(key).label).join(", ");
  if (id === "path") return getLearningPathById(value)?.title() || "";
  if (id === "breakMinutes") return value ? tf("nach {n} Min.", "after {n} min", { n: value }) : onOff(false);
  const optionKey = getSharedSettingsField(id)?.options?.[value];
  return optionKey ? getStaticI18nText(optionKey) : onOff(value);
}

/** Kurzfassung für das Teilen-Fenster: was den Einstieg prägt, nicht jede Lernhilfe */
function formatSharedSettingsChips(payload) {
  const { values } = payload;
  const chips = [];
  if (values.explorer) chips.push(getSharedSettingLabel("explorer"));
  if (values.instruments?.length) chips.push(getSharedSettingValueText("instruments", values.instruments));
  if (values.focuses) chips.push(getSharedSettingValueText("focuses", values.focuses));
  if (values.path) chips.push(getSharedSettingValueText("path", values.path));
  if (values.round) chips.push(`${getSharedSettingLabel("round")}: ${getSharedSettingValueText("round", values.round)}`);
  return chips;
}

// ---------- 3. LESEN, ÜBERNEHMEN & RÜCKGÄNGIG ----------

/** Was auf diesem Gerät gerade gilt, einschließlich der Vorgaben des Entdecker-Modus */
function readCurrentSharedSettings() {
  const p = state.profile || createDefaultProfile();
  const values = {
    explorer: isExplorerModeEnabled(),
    round: getDailyRoundLength(),
    tutorials: isExerciseTutorialsEnabled(),
    singTips: isSingAlongTipsEnabled(),
    singPause: Boolean(p.singAlongPause),
    autoNext: state.settings.autoNextAfterCorrect !== false,
    answerSound: shouldPlayCorrectAnswerAudio(),
    wrongCompare: shouldPlayWrongAnswerCompare(),
    tempoBpm: isTempoBpmDisplayEnabled(),
    hints: isExerciseHintsActive({ ignoreExam: true }),
    progress: isProgressHintsEnabled(),
    details: isCategoryDetailsEnabled(),
    distance: getEffectiveIntervalDistanceHelp({ ignoreExam: true }),
    notation: p.notation === "intl" ? "intl" : "de",
    intervalNotation: p.intervalNotation === "intl" ? "intl" : "de",
    solfege: p.solfegeLabels === "numbers" ? "numbers" : "syllables",
    harmony: p.harmonyLabels === "functions" ? "functions" : "roman",
    breakMinutes: p.breakReminderEnabled !== false ? getBreakReminderMinutes() : 0,
    instruments: [...(p.instruments || [])],
    focuses: getResolvedProfileFocuses(p)
  };
  const path = getActiveLearningPath();
  if (path) values.path = path.id;
  return values;
}

/** Ohne Angabe zum Entdecker-Modus zählt für den Lernpfad der Modus dieses Geräts */
function isSharedPathUsable(values, ownExplorer) {
  return isSharedPathAvailable(getLearningPathById(values.path), values.explorer ?? ownExplorer);
}

/** Schlüssel, deren Wert sich gegenüber `current` ändern würde, in der Reihenfolge der Anzeige */
function getSharedSettingsChanges(values, current = readCurrentSharedSettings()) {
  return ["explorer", "instruments", "focuses", "path", ...SHARED_SETTINGS_FIELDS.map(field => field.id).filter(id => id !== "explorer")]
    .filter(id => id !== "path" || isSharedPathUsable(values, current.explorer))
    .filter(id => values[id] !== undefined && JSON.stringify(values[id]) !== JSON.stringify(current[id]));
}

const SHARED_PROFILE_KEYS = Object.freeze([
  "instruments", "focus", "focuses", "learningPath", "dailyRoundLength", "exerciseTutorials", "singAlongTips", "singAlongPause",
  "tempoShowBpm", "tempoShowBpmManual", "exerciseHints", "exerciseHintsManual", "showProgressHints", "showCategoryDetails",
  "intervalDistanceHelp", "intervalDistanceHelpManual", "notation", "notationManual", "intervalNotation", "intervalNotationManual",
  "solfegeLabels", "harmonyLabels", "breakReminderEnabled", "breakReminderMinutes"
]);
const SHARED_APP_SETTING_KEYS = Object.freeze([
  "theme", "playCorrectAnswerAudio", "playWrongAnswerCompare", "autoNextAfterCorrect", "solfegeAutoNext", "melodyAutoNext",
  "rhythmDictationAutoNext", "rhythmTapAutoNext", "singMatchAutoNext"
]);

// Alles Übrige in state.settings beschreibt die gewählte Übung (Modus, Stufen, Optionen)
const SHARED_NON_EXERCISE_KEYS = Object.freeze([
  ...SHARED_APP_SETTING_KEYS, "appearance", "language", "onboardingDone", "explorerMode", "explorerPinHash"
]);

function pickCopy(source, keys) {
  return JSON.parse(JSON.stringify(Object.fromEntries(keys.map(key => [key, source[key]]))));
}

function refreshAfterSharedSettings() {
  saveUserProfile(state.profile);
  saveVisualPrefs(state.settings.appearance, state.settings.theme, state.settings.language);
  resetBreakReminderTimer();
  syncExplorerModeUI();
  syncAutoNextControls();
  syncAnswerSoundToggleUI();
  syncIntervalHelpSettingsUI();
  syncExerciseHintsSettingsUI();
  syncProgressHintsSettingsUI();
  syncCategoryDetailsUI();
  syncHarmonyLabelsSettingsUI();
  applyProfileDisplayChanges();
  refreshLanguageDependentUI(state.settings.language);
  refreshLearningPathSurfaces();
  renderHomeDailyRoundRow();
}

/** Übernimmt die Werte auf diesem Gerät und liefert die Funktion zum Rückgängigmachen. */
function applySharedSettings(values) {
  if (!state.profile) state.profile = createDefaultProfile();
  const readExercise = () => ({
    settings: pickCopy(state.settings, Object.keys(state.settings).filter(key => !SHARED_NON_EXERCISE_KEYS.includes(key))),
    practice: JSON.parse(JSON.stringify(state.profile.practice || {}))
  });
  const before = {
    explorer: isExplorerModeEnabled(),
    profile: pickCopy(state.profile, SHARED_PROFILE_KEYS),
    settings: pickCopy(state.settings, SHARED_APP_SETTING_KEYS),
    exercise: readExercise(),
    examConfig: state.examConfig ? { ...state.examConfig } : null
  };

  // Zuerst der Entdecker-Modus: er bringt eigene Vorgaben mit, die der Link danach überschreibt
  if (values.explorer !== undefined && values.explorer !== before.explorer) setExplorerMode(values.explorer, { toast: false });

  const p = state.profile;
  const set = (id, write) => { if (values[id] !== undefined) write(values[id]); };
  set("instruments", v => { p.instruments = [...v]; });
  set("focuses", v => { p.focuses = [...v]; p.focus = v[0]; });
  if (isSharedPathUsable(values, before.explorer)) set("path", v => { if (p.learningPath?.activeId !== v) p.learningPath = { activeId: v, startedDay: getLevelStatsDay() }; });
  set("round", v => { p.dailyRoundLength = v; });
  set("tutorials", v => { p.exerciseTutorials = v; });
  set("singTips", v => { p.singAlongTips = v; });
  set("singPause", v => { p.singAlongPause = v; });
  set("tempoBpm", v => { p.tempoShowBpm = v; p.tempoShowBpmManual = true; });
  set("hints", v => { p.exerciseHints = v; p.exerciseHintsManual = true; });
  set("progress", v => { p.showProgressHints = v; });
  set("details", v => { p.showCategoryDetails = v; });
  set("distance", v => { p.intervalDistanceHelp = v; p.intervalDistanceHelpManual = true; });
  set("notation", v => { p.notation = v; p.notationManual = true; });
  set("intervalNotation", v => { p.intervalNotation = v; p.intervalNotationManual = true; });
  set("solfege", v => { p.solfegeLabels = v; });
  set("harmony", v => { p.harmonyLabels = v; });
  set("breakMinutes", v => {
    p.breakReminderEnabled = v > 0;
    if (v > 0) p.breakReminderMinutes = v;
  });
  set("answerSound", v => { state.settings.playCorrectAnswerAudio = v; });
  set("wrongCompare", v => { state.settings.playWrongAnswerCompare = v; });
  set("autoNext", v => setAutoNextPreference(v));
  refreshAfterSharedSettings();
  // Erst jetzt: Wer noch nicht geübt hat, bekommt mit neuen Instrumenten auch einen anderen Einstieg vorgeschlagen
  const exerciseAfter = readExercise();

  return () => {
    // Vor dem Zurückstellen lesen, denn der Moduswechsel schlägt selbst eine Übung vor.
    // Eine inzwischen selbst gewählte Übung bleibt, sonst gilt wieder die von vorher.
    const now = readExercise();
    const exercise = JSON.stringify(now) === JSON.stringify(exerciseAfter) ? before.exercise : now;
    if (isExplorerModeEnabled() !== before.explorer) setExplorerMode(before.explorer, { toast: false, applyFriendlyDefaults: false });
    Object.assign(state.profile, before.profile);
    Object.assign(state.settings, before.settings, exercise.settings);
    state.profile.practice = exercise.practice;
    if (before.examConfig) state.examConfig = before.examConfig;
    refreshAfterSharedSettings();
  };
}

// ---------- 4. EMPFANGEN: KARTE & SCHRITT IM WILLKOMMENS-ASSISTENTEN ----------

let _receivedSharedSettings = null; // { payload, fromUrl }

/** Liste „Einstellung – neuer Wert“. Beim ersten Start gehören auch Angaben dazu, die schon so voreingestellt sind. */
function renderSharedSettingsList(listEl, values, { baseline = readCurrentSharedSettings(), firstRun = false } = {}) {
  if (!listEl) return 0;
  const ids = getSharedSettingsChanges(values, baseline);
  const shown = firstRun
    ? [...["explorer", "instruments", "focuses", "path"].filter(id => values[id] !== undefined && !ids.includes(id)), ...ids]
    : ids;
  listEl.innerHTML = shown.map(id => `
    <div class="shared-settings-row">
      <dt>${escapeHtml(getSharedSettingLabel(id))}</dt>
      <dd>${escapeHtml(getSharedSettingValueText(id, values[id]))}</dd>
    </div>`).join("");
  listEl.classList.toggle("hidden", !shown.length);
  return shown.length;
}

/** Im Browser am Handy geöffnet: Ist Lauscher dort als App installiert, landet der Link sonst am falschen Ort. */
function shouldShowInstalledAppHint() {
  if (isRunningInNativeApp() || isStandaloneWebApp()) return false;
  return Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
}

/** Auch für Hausaufgaben (js/homework.js, js/onboarding.js) */
async function copyReceivedSettingsLink(payload) {
  if (!payload) return;
  const copied = await copyTextToClipboard(buildHomeworkShareUrl(payload));
  if (copied) showAppToast(`✓ ${tr("Link kopiert", "Link copied")}`, "success");
  else showAppToast(tr("Kopieren hat nicht geklappt. Kopiere den Link bitte aus der Nachricht, mit der er kam.", "Copying didn’t work. Please copy the link from the message it came in."), "error");
}

function renderSettingsReceiveModal() {
  if (!_receivedSharedSettings) return;
  const { payload, fromUrl } = _receivedSharedSettings;
  const titleEl = document.getElementById("settingsReceiveCustomTitle");
  if (titleEl) {
    titleEl.textContent = payload.title || "";
    titleEl.classList.toggle("hidden", !payload.title);
  }
  const count = renderSharedSettingsList(document.getElementById("settingsReceiveList"), payload.values);
  const introEl = document.getElementById("settingsReceiveIntro");
  if (introEl) {
    introEl.textContent = count
      ? tr("Das ändert sich auf diesem Gerät:", "This will change on this device:")
      : tr("Auf diesem Gerät ist schon alles so eingestellt.", "Everything on this device is already set up this way.");
  }
  document.getElementById("settingsReceiveNote")?.classList.toggle("hidden", !count);
  document.getElementById("settingsReceiveApplyBtn")?.classList.toggle("hidden", !count);
  const cancelBtn = document.getElementById("settingsReceiveCancelBtn");
  if (cancelBtn) cancelBtn.textContent = count ? tr("Nicht übernehmen", "Don’t apply") : tr("Fertig", "Done");
  renderSharedLinkAppHint("settingsReceiveAppHint", { show: fromUrl, hash: encodeHomeworkHash(payload) });
}

function openSettingsReceiveModal(rawPayload, { fromUrl = false } = {}) {
  const payload = sanitizeSharedSettingsPayload(rawPayload);
  if (!payload) return false;
  if (isWelcomeOnboardingOpen()) return offerSharedSettingsInWelcome(payload);
  if (fromUrl) clearHomeworkUrlHash(); // Grund: siehe openHomeworkStartModal
  _receivedSharedSettings = { payload, fromUrl };
  const prevModal = getOpenModalName();
  renderSettingsReceiveModal();
  setModalVisibility("settingsReceive");
  if (prevModal) replaceAppHistory("settingsReceive");
  else pushAppHistory("settingsReceive");
  return true;
}

function closeSettingsReceiveModal() {
  _receivedSharedSettings = null;
  closeActiveModal();
}

function confirmReceivedSettings() {
  if (!_receivedSharedSettings) return;
  if (state.exam?.active) {
    showAppToast(tr("Beende zuerst die laufende Prüfung.", "Finish the current exam first."), "error");
    return;
  }
  requestExplorerPinProtectedAction(() => {
    const { payload } = _receivedSharedSettings;
    const undo = applySharedSettings(payload.values);
    closeSettingsReceiveModal();
    showUndoToast(tr("Einstellungen übernommen.", "Settings applied."), undo);
  }, {
    description: tr("Gib die Eltern-PIN ein, um die geteilten Einstellungen zu übernehmen.", "Enter the parent PIN to apply the shared settings."),
    returnModal: "settingsReceive",
    replaceHistory: true
  });
}

/** Nach einem Sprachwechsel: per JS gesetzte Texte neu schreiben */
function refreshSharedSettingsUI() {
  if (getOpenModalName() === "settingsReceive") renderSettingsReceiveModal();
  if (_settingsShareDraft && _activeSettingsSubView === "share-settings") renderSettingsShareForm();
}

// ---------- 5. ZUSAMMENSTELLEN (Einstellungen → „Einstellungen teilen“) ----------

// Bleibt bis zum Neustart erhalten, damit ein versehentliches Schließen nichts verwirft
let _settingsShareDraft = null; // { values, title, touched }

function startSettingsShareDraft() {
  _settingsShareDraft = { values: readCurrentSharedSettings(), title: "", touched: new Set() };
}

function isSettingsShareDraftChanged() {
  return Boolean(_settingsShareDraft && (_settingsShareDraft.touched.size || _settingsShareDraft.title));
}

function setSettingsShareValue(id, value) {
  const draft = _settingsShareDraft;
  if (!draft) return;
  draft.values[id] = value;
  draft.touched.add(id);
  if (id === "explorer") {
    // Wie beim Einschalten in der App: Der Modus bringt eigene Vorgaben mit. Selbst Gewähltes bleibt.
    const own = readCurrentSharedSettings();
    const defaults = value
      ? { autoNext: true, answerSound: true, tempoBpm: false, hints: true, distance: getDefaultExplorerIntervalDistanceHelp() }
      : own;
    ["autoNext", "answerSound", "tempoBpm", "hints", "distance"].forEach(key => {
      if (!draft.touched.has(key)) draft.values[key] = defaults[key];
    });
    if (draft.values.path && !isSharedPathAvailable(getLearningPathById(draft.values.path), value)) delete draft.values.path;
  }
  syncSettingsShareForm();
}

function buildShareSwitchRow(field) {
  const labelId = `shareSet-${field.id}`;
  return `
    <div class="settings-row settings-switch-row">
      <div class="settings-row-txt">
        <b id="${labelId}">${escapeHtml(getSharedSettingLabel(field.id))}</b>
        <span>${escapeHtml(getStaticI18nText(field.hint) || "")}</span>
      </div>
      <button type="button" class="account-switch" role="switch" aria-checked="false" aria-labelledby="${labelId}" data-share-switch="${field.id}"></button>
    </div>`;
}

function buildShareSegment(id, options, label = getSharedSettingLabel(id)) {
  const labelId = `shareSet-${id}`;
  const columns = options.length === 4 ? 2 : options.length;
  return `
    <div class="settings-field" data-share-field="${id}">
      <div class="settings-field-head"><b id="${labelId}">${escapeHtml(label)}</b></div>
      <div class="settings-seg settings-seg-${columns}" role="group" aria-labelledby="${labelId}">
        ${options.map(([value, text]) => `<button type="button" class="settings-seg-btn opt-btn-stacked" data-share-option="${id}" data-share-value="${value}" data-share-text="${escapeHtml(text)}" aria-pressed="false"></button>`).join("")}
      </div>
    </div>`;
}

function buildSharePills(id, entries) {
  const labelId = `shareSet-${id}`;
  return `
    <div class="settings-field">
      <div class="settings-field-head"><b id="${labelId}">${escapeHtml(getSharedSettingLabel(id))}</b></div>
      <div class="profile-pills-wrap" role="group" aria-labelledby="${labelId}">
        ${entries.map(([value, text]) => `<button type="button" class="k-filter-pill" data-share-pill="${id}" data-share-value="${escapeHtml(value)}" aria-pressed="false">${escapeHtml(text)}</button>`).join("")}
      </div>
    </div>`;
}

function buildShareGroup(headingKey, headingText, html, cardClass = "") {
  return `
    <div class="settings-block">
      <div class="settings-sec-head"><h4>${escapeHtml(headingKey ? getStaticI18nText(headingKey) : headingText)}</h4></div>
      <div class="settings-card${cardClass}">${html}</div>
    </div>`;
}

function renderSettingsShareForm() {
  const host = document.getElementById("settingsShareForm");
  if (!host) return;
  if (!_settingsShareDraft) startSettingsShareDraft();
  const segment = (id) => {
    const { options } = getSharedSettingsField(id);
    return buildShareSegment(id, Object.keys(options).map(value => [value, getStaticI18nText(options[value]) || value]));
  };
  const switches = (ids) => ids.map(id => buildShareSwitchRow(getSharedSettingsField(id))).join("");
  host.innerHTML = [
    `<div class="settings-card">${switches(["explorer"])}</div>`,
    buildShareGroup(null, tr("Einstieg", "Getting started"), [
      buildSharePills("instruments", PROFILE_INSTRUMENT_OPTIONS.map(inst => [inst, getLocalizedProfileInstrumentLabel(inst)])),
      buildSharePills("focuses", Object.keys(PROFILE_FOCUS_OPTIONS).map(key => [key, getLocalizedProfileFocus(key).label])),
      `<div class="settings-field">
        <div class="settings-field-head"><b id="shareSet-path">${escapeHtml(getSharedSettingLabel("path"))}</b></div>
        <div id="settingsSharePathHost" class="field-dropdown-host"></div>
      </div>`,
      segment("round")
    ].join(""), " has-dropdown"),
    buildShareGroup("settings.groupPracticeHelp", "",
      switches(["tutorials", "singTips", "singPause", "autoNext", "answerSound", "wrongCompare", "tempoBpm", "hints", "progress", "details"]) + segment("distance")),
    buildShareGroup(null, tr("Noten & Namen", "Notes & names"), ["notation", "intervalNotation", "solfege", "harmony"].map(segment).join("")),
    buildShareGroup("settings.groupBreaks", "",
      switches(["breakMinutes"]) + buildShareSegment("breakPreset", SHARED_BREAK_PRESETS.map(n => [n, String(n)]), tr("Erinnerung nach (Minuten)", "Remind after (minutes)")))
  ].join("");
  host.querySelectorAll("[data-share-text]").forEach(btn => setElementLocalizedText(btn, btn.dataset.shareText));
  const titleInput = document.getElementById("settingsShareTitleInput");
  if (titleInput) titleInput.value = _settingsShareDraft.title;
  syncSettingsShareForm();
}

function syncSettingsShareForm() {
  const host = document.getElementById("settingsShareForm");
  const draft = _settingsShareDraft;
  if (!host || !draft) return;
  const { values } = draft;
  host.querySelectorAll("[data-share-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(Boolean(values[btn.dataset.shareSwitch])));
  });
  host.querySelectorAll("[data-share-option]").forEach(btn => {
    const id = btn.dataset.shareOption === "breakPreset" ? "breakMinutes" : btn.dataset.shareOption;
    setToggleActive(btn, String(values[id]) === btn.dataset.shareValue);
  });
  host.querySelectorAll("[data-share-pill]").forEach(btn => {
    setToggleActive(btn, (values[btn.dataset.sharePill] || []).includes(btn.dataset.shareValue));
  });
  host.querySelector('[data-share-field="breakPreset"]')?.classList.toggle("hidden", !values.breakMinutes);
  renderFieldDropdown({
    containerEl: document.getElementById("settingsSharePathHost"),
    key: "field-share-path",
    ariaLabelledBy: "shareSet-path",
    options: [
      { key: "", label: tr("Nicht festlegen", "Don’t set") },
      ...LEARNING_PATHS.filter(path => isSharedPathAvailable(path, values.explorer)).map(path => ({ key: path.id, label: path.title() }))
    ],
    selectedKey: values.path || "",
    onSelect: (id) => setSettingsShareValue("path", id || undefined)
  });
  document.getElementById("settingsShareResetBtn")?.classList.toggle("hidden", !isSettingsShareDraftChanged());
}

function handleSettingsShareClick(e) {
  const draft = _settingsShareDraft;
  if (!draft) return;
  const row = e.target.closest(".settings-switch-row");
  const switchBtn = row?.querySelector("[data-share-switch]");
  if (switchBtn) {
    const id = switchBtn.dataset.shareSwitch;
    if (id === "breakMinutes") setSettingsShareValue(id, draft.values.breakMinutes ? 0 : getBreakReminderMinutes());
    else setSettingsShareValue(id, !draft.values[id]);
    return;
  }
  const option = e.target.closest("[data-share-option]");
  if (option) {
    const id = option.dataset.shareOption;
    const raw = option.dataset.shareValue;
    if (id === "breakPreset") setSettingsShareValue("breakMinutes", Number(raw));
    else setSettingsShareValue(id, id === "round" ? Number(raw) : raw);
    return;
  }
  const pill = e.target.closest("[data-share-pill]");
  if (!pill) return;
  const value = pill.dataset.shareValue;
  if (pill.dataset.sharePill === "focuses") {
    setSettingsShareValue("focuses", toggleProfileFocusValue(draft.values.focuses, value));
  } else {
    const chosen = new Set(draft.values.instruments);
    if (chosen.has(value)) chosen.delete(value);
    else chosen.add(value);
    setSettingsShareValue("instruments", PROFILE_INSTRUMENT_OPTIONS.filter(inst => chosen.has(inst)));
  }
}

// ---------- 6. „LINK EINFÜGEN“ (Einstellungen & Willkommens-Assistent) ----------

function setPasteLinkStatus(statusEl, inputEl, text) {
  if (statusEl) {
    statusEl.textContent = text;
    statusEl.classList.toggle("hidden", !text);
  }
  if (text) inputEl?.setAttribute("aria-invalid", "true");
  else inputEl?.removeAttribute("aria-invalid");
}

/** Liest das Feld und öffnet den Link. onHomework: abweichender Weg für Übungen (im Assistenten erst nach dem Einrichten). */
function submitPastedLink(inputEl, statusEl, { onHomework = openHomeworkStartModal } = {}) {
  if (!inputEl) return false;
  const syncCode = isDeviceSyncAvailable() ? readDeviceSyncCode(inputEl.value) : "";
  if (syncCode) {
    setPasteLinkStatus(statusEl, inputEl, "");
    inputEl.value = "";
    openDeviceSyncWithCode(syncCode);
    return true;
  }
  const payload = parseSharedLinkText(inputEl.value);
  if (!payload) {
    setPasteLinkStatus(statusEl, inputEl, inputEl.value.trim()
      ? tr("Darin steckt kein Lauscher-Link. Kopiere den ganzen Link und füge ihn hier ein.", "There is no Lauscher link in this. Copy the whole link and paste it here.")
      : tr("Füge zuerst einen Link ein.", "Paste a link first."));
    inputEl.focus();
    return false;
  }
  setPasteLinkStatus(statusEl, inputEl, "");
  inputEl.value = "";
  if (isSharedSettingsPayload(payload)) openSettingsReceiveModal(payload);
  else onHomework(payload);
  return true;
}

/** Beim Verlassen der Ansicht: Feld leeren, damit kein alter Link stehen bleibt */
function resetPasteLinkForm() {
  const input = document.getElementById("settingsPasteLinkInput");
  if (input) input.value = "";
  setPasteLinkStatus(document.getElementById("settingsPasteLinkStatus"), input, "");
}

function initSettingsShareControls() {
  document.getElementById("settingsShareForm")?.addEventListener("click", handleSettingsShareClick);
  document.getElementById("settingsShareTitleInput")?.addEventListener("input", (e) => {
    if (!_settingsShareDraft) return;
    _settingsShareDraft.title = e.target.value;
    syncSettingsShareForm();
  });
  document.getElementById("settingsShareResetBtn")?.addEventListener("click", () => {
    startSettingsShareDraft();
    renderSettingsShareForm();
    // Der Knopf ist jetzt ausgeblendet, der Fokus braucht ein neues Ziel
    document.getElementById("settingsShareTitleInput")?.focus();
  });
  document.getElementById("settingsShareCreateBtn")?.addEventListener("click", () => {
    if (!_settingsShareDraft) return;
    openHomeworkShareModal({ kind: "settings", values: _settingsShareDraft.values, title: _settingsShareDraft.title });
  });

  const pasteInput = document.getElementById("settingsPasteLinkInput");
  const pasteStatus = document.getElementById("settingsPasteLinkStatus");
  document.getElementById("settingsPasteLinkForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    submitPastedLink(pasteInput, pasteStatus);
  });
  pasteInput?.addEventListener("input", () => setPasteLinkStatus(pasteStatus, pasteInput, ""));

  document.getElementById("closeSettingsReceiveBtn")?.addEventListener("click", closeSettingsReceiveModal);
  document.getElementById("settingsReceiveCancelBtn")?.addEventListener("click", closeSettingsReceiveModal);
  document.getElementById("settingsReceiveApplyBtn")?.addEventListener("click", confirmReceivedSettings);
  document.getElementById("settingsReceiveCopyBtn")?.addEventListener("click", () => copyReceivedSettingsLink(_receivedSharedSettings?.payload));
  const backdrop = document.getElementById("settingsReceiveBackdrop");
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeSettingsReceiveModal();
  });
}
