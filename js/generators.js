/**
 * Lauscher • Sitzungs-Gedächtnis & Übungs-Generatoren aller Kategorien
 */

// ---------- SITZUNGS-GEDÄCHTNIS ----------
// Verwechselte Intervalle, Akkorde, Kadenz-Stufen, Modi, Solfège-Stufen, Noten, Taktarten und
// Frequenzbänder kommen in den nächsten Aufgaben gezielt wieder dran – nie direkt hintereinander:
// - Fehler: frühestens 2–3 Aufgaben später, nach dem ersten Treffer mit wachsendem Abstand (5–8, dann 8–11).
// - Gelöscht wird ein Eintrag erst nach 2 Treffern auf Anhieb (3, wenn er mehrmals verwechselt wurde).
// - Kontrast: Die fälschlich gewählte Antwort kommt ebenfalls einmal wieder, damit beide Seiten
//   einer Verwechslung (z. B. kleine/große Sexte) geübt werden.
// Das Sitzungs-Gedächtnis liegt nur im Arbeitsspeicher. Über Neustarts hinweg wirken die
// Schwächen-Gewichte (siehe unten), die lokal im Profil liegen. Keine Anzeige, keine Punkte.
"use strict";

const SESSION_REVIEW_HITS_NEEDED = 2;
const SESSION_REVIEW_HITS_NEEDED_REPEATED = 3; // bei mehrfach verwechselten Elementen
const SESSION_REVIEW_MAX_PER_SCOPE = 6;
const SESSION_REVIEW_PICK_CHANCE = 0.6;   // Chance, ein fälliges Element einzustreuen
const SESSION_REVIEW_OVERDUE = -2;         // so viele Aufgaben „überfällig“ → wird sicher eingestreut
const sessionReviewMemory = new Map();     // scope -> Map(key -> entry)

function randomIntInclusive(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

// Wartezeit bis zur nächsten Wiederholung (in Aufgaben bzw. beim Notenlesen in Noten)
function randomSessionReviewWait(entry = null) {
  const hits = entry?.hits || 0;
  if (entry?.queueBased) {
    // Notenlesen: Nach einem Fehler sorgt die Warteschlange (Platz 3–5) schon für den Abstand
    return hits === 0 ? 0 : (hits === 1 ? randomIntInclusive(4, 6) : randomIntInclusive(7, 9));
  }
  if (hits === 0) return entry?.contrast ? randomIntInclusive(3, 4) : randomIntInclusive(2, 3);
  return hits === 1 ? randomIntInclusive(5, 8) : randomIntInclusive(8, 11);
}

function getSessionReviewHitsNeeded(entry) {
  if (entry?.contrast) return 1;
  return (entry?.misses || 0) >= 2 ? SESSION_REVIEW_HITS_NEEDED_REPEATED : SESSION_REVIEW_HITS_NEEDED;
}

function getSessionReviewBucket(scope, create = false) {
  if (!scope) return null;
  let bucket = sessionReviewMemory.get(scope);
  if (!bucket && create) {
    bucket = new Map();
    sessionReviewMemory.set(scope, bucket);
  }
  return bucket || null;
}

function clearSessionReviewMemory() {
  sessionReviewMemory.clear();
}

// Platz schaffen: zuerst Kontrast-Einträge, dann fast Gelerntes (meiste Treffer), sonst der älteste Fehler
function trimSessionReviewBucket(bucket, keepKey) {
  while (bucket.size > SESSION_REVIEW_MAX_PER_SCOPE) {
    let victim = null;
    let victimRank = -1;
    bucket.forEach(entry => {
      if (entry.key === keepKey) return;
      const rank = (entry.contrast ? 100 : 0) + (entry.hits || 0);
      if (rank > victimRank) { // bei Gleichstand bleibt der ältere (früher eingefügte) Eintrag das Opfer
        victim = entry;
        victimRank = rank;
      }
    });
    if (!victim) break;
    bucket.delete(victim.key);
  }
}

function rememberSessionMistake(scope, key, payload = null, queueBased = false, { contrast = false } = {}) {
  if (!scope || key == null || state.exam?.active) return;
  const bucket = getSessionReviewBucket(scope, true);
  const existing = bucket.get(key) || null;
  // Ein echter Fehler wird durch einen Kontrast-Eintrag nicht abgeschwächt
  if (contrast && existing && !existing.contrast) return;
  const entry = existing || { key: key, payload: null };
  entry.contrast = Boolean(contrast);
  entry.misses = contrast ? 0 : ((existing && !existing.contrast ? existing.misses || 0 : 0) + 1);
  entry.queueBased = Boolean(queueBased);
  entry.hits = 0;
  entry.wait = randomSessionReviewWait(entry);
  entry.pending = false;
  entry.missedAt = Date.now();
  if (payload) entry.payload = payload;
  bucket.delete(key);
  bucket.set(key, entry);
  trimSessionReviewBucket(bucket, key);
}

/** Liefert true beim ersten Treffer nach einer Verwechslung („Vorhin verwechselt, jetzt erkannt“, js/stage-moments.js) */
function recordSessionReviewSuccess(scope, key) {
  const bucket = getSessionReviewBucket(scope);
  const entry = bucket?.get(key);
  if (!entry) return false;
  const wasRealMistake = !entry.contrast;
  entry.hits += 1;
  entry.pending = false;
  if (entry.hits >= getSessionReviewHitsNeeded(entry)) {
    bucket.delete(key);
    if (bucket.size === 0) sessionReviewMemory.delete(scope);
  } else {
    entry.wait = randomSessionReviewWait(entry);
  }
  if (wasRealMistake && typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "review-comeback" });
  }
  return wasRealMistake && entry.hits === 1;
}

// Eine neue Aufgabe beginnt: Wartezeiten herunterzählen, liegengebliebene Einstreuungen freigeben
function tickSessionReview(scope, isStillQueued = null) {
  // Prüfungsfragen zählen nicht als Übungsaufgaben (sonst wäre danach alles auf einmal „überfällig“)
  if (state.exam?.active) return;
  const bucket = getSessionReviewBucket(scope);
  if (!bucket) return;
  bucket.forEach(entry => {
    if (entry.pending) {
      if (isStillQueued && isStillQueued(entry)) return;
      entry.pending = false; // gezeigt, aber nicht beantwortet (z. B. Nur-Hören) → bald erneut
      entry.wait = 1;
    }
    entry.wait -= 1;
  });
}

function pickDueSessionReviewEntry(scope, isAllowed = null) {
  if (state.exam?.active) return null;
  const bucket = getSessionReviewBucket(scope);
  if (!bucket) return null;
  const due = [...bucket.values()].filter(e => !e.pending && e.wait <= 0 && (!isAllowed || isAllowed(e)));
  if (!due.length) return null;
  const overdue = due.filter(e => e.queueBased || e.wait <= SESSION_REVIEW_OVERDUE);
  if (!overdue.length && Math.random() >= SESSION_REVIEW_PICK_CHANCE) return null;
  let pool = overdue.length ? overdue : due;
  // Echte Fehler vor Kontrast-Einträgen
  const misses = pool.filter(e => !e.contrast);
  if (misses.length) pool = misses;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Auswahl für Übungen mit festem Antwort-Pool: liefert den Schlüssel oder null (= normal zufällig)
function pickSessionReviewKey(scope, pool, lastKey = null) {
  if (!Array.isArray(pool) || pool.length < 2) return null;
  tickSessionReview(scope);
  // Vergleichs-Drill („Gerade knifflig“, js/practice-insights.js) hat Vorrang vor dem Sitzungs-Gedächtnis
  const drillKey = typeof pickFocusDrillKey === "function" ? pickFocusDrillKey(scope, pool, lastKey) : null;
  if (drillKey != null) return drillKey;
  // Bei zwei Antworten kommt jede ohnehin ständig; „fällig, aber nicht die vorige“ würde die Lösung verraten
  if (pool.length === 2 || isAnswerSelectionDraw()) return null;
  const entry = pickDueSessionReviewEntry(scope, e => pool.includes(e.key) && e.key !== lastKey);
  if (!entry) return null;
  entry.pending = true;
  return entry.key;
}

// Während der Wartezeit soll ein verwechseltes Element nicht zufällig sofort wieder kommen
function filterCoolingSessionReviewKeys(scope, pool, lastKey = null) {
  const bucket = getSessionReviewBucket(scope);
  // Bei nur zwei Antworten bliebe eine übrig, die nächste Lösung wäre vorhersehbar
  if (!bucket || state.exam?.active || pool.length <= 2 || isAnswerSelectionDraw()) return pool;
  const free = pool.filter(k => !bucket.has(k) || (bucket.get(k).wait <= 0 && k !== lastKey));
  if (free.length) return free;
  // Kleiner Pool, alles wartet: nie die vorige Aufgabe, und frische Fehler (noch kein Treffer)
  // zuletzt – lieber ein Element, das schon einmal gesessen hat, etwas früher wiederholen
  const notLast = pool.filter(k => k !== lastKey);
  const candidates = notLast.length ? notLast : pool;
  const settled = candidates.filter(k => (bucket.get(k)?.hits || 0) > 0);
  return settled.length ? settled : candidates;
}

function pickTargetKeyWithSessionReview(scope, pool, lastKey = null) {
  const reviewKey = pickSessionReviewKey(scope, pool, lastKey);
  if (reviewKey != null) return reviewKey;
  const free = filterCoolingSessionReviewKeys(scope, pool, lastKey);
  return pickWeightedReviewItem(scope, free);
}

// ---------- SCHWÄCHEN-GEWICHTE (über Neustarts, lokal im Profil: profile.reviewWeights) ----------
// Pro Übung und Element ein kleines Gewicht: Fehler erhöhen es, Treffer auf Anhieb senken es, und es
// klingt mit den Tagen ab (Halbwertszeit REVIEW_WEIGHT_HALF_LIFE_DAYS). Die normale Zufallsauswahl zieht
// schwierige Elemente dadurch etwas häufiger – auch in späteren Sitzungen. Nur im Üben, nie in Prüfungen.
// Format & Prüfung: sanitizeReviewWeights() in js/catalogs.js ({ scope: { key: [gewicht, tag] } }).
const REVIEW_WEIGHT_MISS = 1;
const REVIEW_WEIGHT_CONTRAST = 0.5;
const REVIEW_WEIGHT_HIT = 0.5;            // Abzug pro Treffer auf Anhieb
const REVIEW_WEIGHT_HALF_LIFE_DAYS = 4;      // auch in sanitizeReviewWeights() (js/catalogs.js)
const REVIEW_WEIGHT_PICK_FACTOR = 0.75;   // Auswahl-Gewicht = 1 + Faktor × Schwäche (max. 1 + 0,75 × 4 = 4×)
let _reviewWeightsSaveTimer = null;

function getReviewWeightDay(nowMs = Date.now()) {
  return Math.floor(nowMs / 86400000);
}

function getEffectiveReviewWeight(rec, today = getReviewWeightDay()) {
  if (!Array.isArray(rec)) return 0;
  const [w, day] = rec;
  const age = Math.max(0, today - day);
  return w * Math.pow(0.5, age / REVIEW_WEIGHT_HALF_LIFE_DAYS);
}

function getReviewWeight(scope, key) {
  const rec = state?.profile?.reviewWeights?.[scope]?.[key];
  return rec ? getEffectiveReviewWeight(rec) : 0;
}

// Abklingende Werte je Übung im Profil anpassen (Schwächen-Gewichte & Verwechslungen, gleiches Format)
function adjustDecayingProfileValue(field, scope, key, delta) {
  if (!scope || key == null || state.exam?.active || !state?.profile) return;
  if (!state.profile[field] || typeof state.profile[field] !== "object" || Array.isArray(state.profile[field])) {
    state.profile[field] = {};
  }
  const all = state.profile[field];
  const k = String(key);
  const today = getReviewWeightDay();
  const current = getEffectiveReviewWeight(all[scope]?.[k], today);
  if (!current && delta <= 0) return;
  const next = Math.min(REVIEW_WEIGHT_MAX, current + delta);
  if (!all[scope]) all[scope] = {};
  if (next < REVIEW_WEIGHT_MIN) {
    delete all[scope][k];
    if (!Object.keys(all[scope]).length) delete all[scope];
  } else {
    all[scope][k] = [Math.round(next * 100) / 100, today];
  }
  scheduleReviewWeightsSave();
}

function adjustReviewWeight(scope, key, delta) {
  adjustDecayingProfileValue("reviewWeights", scope, key, delta);
}

// ---------- VERWECHSLUNGEN (profile.reviewConfusions, Format siehe js/catalogs.js) ----------
// Ein Fehler merkt sich das Paar „gesucht>gewählt“; Treffer auf Anhieb beim Gesuchten bauen seine Paare ab.
const REVIEW_CONFUSION_MISS = 1;

function getReviewConfusionPairKey(target, chosen) {
  const a = String(target ?? "");
  const b = String(chosen ?? "");
  if (!a || !b || a === b || a.includes(">") || b.includes(">")) return null;
  return `${a}>${b}`;
}

function getReviewConfusion(scope, target, chosen) {
  const pairKey = getReviewConfusionPairKey(target, chosen);
  const rec = pairKey ? state?.profile?.reviewConfusions?.[scope]?.[pairKey] : null;
  return rec ? getEffectiveReviewWeight(rec) : 0;
}

function noteReviewConfusion(scope, target, chosen) {
  const pairKey = getReviewConfusionPairKey(target, chosen);
  if (pairKey) adjustDecayingProfileValue("reviewConfusions", scope, pairKey, REVIEW_CONFUSION_MISS);
}

/** among: Antworten, die zur Wahl standen (eigene Auswahl), null = alle */
function easeReviewConfusionsForTarget(scope, target, among = null) {
  const bucket = state?.profile?.reviewConfusions?.[scope];
  if (!bucket || target == null) return;
  const prefix = `${target}>`;
  Object.keys(bucket)
    .filter(k => k.startsWith(prefix) && (!among || among.includes(k.slice(prefix.length))))
    .forEach(k => adjustDecayingProfileValue("reviewConfusions", scope, k, -REVIEW_WEIGHT_HIT));
}

function flushReviewWeightsSave() {
  if (!_reviewWeightsSaveTimer) return;
  clearTimeout(_reviewWeightsSaveTimer);
  _reviewWeightsSaveTimer = null;
  if (state?.profile && typeof saveUserProfile === "function") saveUserProfile(state.profile);
}

// Mehrere Antworten kurz hintereinander nur einmal speichern
function scheduleReviewWeightsSave() {
  if (_reviewWeightsSaveTimer) return;
  _reviewWeightsSaveTimer = setTimeout(flushReviewWeightsSave, 1500);
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("pagehide", flushReviewWeightsSave);
}
if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushReviewWeightsSave();
  });
}

// Zufallsauswahl, bei der schwierige Elemente etwas häufiger kommen (in Prüfungen und bei eigener Auswahl gleich verteilt)
function pickWeightedReviewItem(scope, items, keyOf = item => item) {
  if (!Array.isArray(items) || !items.length) return undefined;
  if (items.length === 1) return items[0];
  const weights = state.exam?.active || isAnswerSelectionDraw()
    ? items.map(() => 1)
    : items.map(item => 1 + REVIEW_WEIGHT_PICK_FACTOR * getReviewWeight(scope, keyOf(item)));
  const total = weights.reduce((sum, w) => sum + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r < 0) return items[i];
  }
  return items[items.length - 1];
}

function getLastTargetKeyForType(type) {
  const prev = state.currentExercise;
  return prev && prev.type === type ? (prev.reviewKey ?? prev.targetItem?.key ?? null) : null;
}

/**
 * Antwort-Ergebnis für Übungen mit reviewScope/reviewKey. Es zählt nur der erste Versuch einer Aufgabe.
 * chosenReviewKey: der Review-Schlüssel der fälschlich gewählten Antwort (für den Kontrast), sonst null.
 */
function noteSessionReviewAnswer(ex, isCorrect, chosenReviewKey = null) {
  if (!ex?.reviewScope || ex.reviewKey == null || state.exam?.active) return;
  if (!isCorrect) {
    ex.isComeback = false;
    if (!ex.reviewMissed) {
      ex.reviewMissed = true;
      noteLessonAnswer(ex.reviewScope, ex.reviewKey, false, chosenReviewKey);
      rememberSessionMistake(ex.reviewScope, ex.reviewKey);
      adjustReviewWeight(ex.reviewScope, ex.reviewKey, REVIEW_WEIGHT_MISS);
      if (chosenReviewKey != null && chosenReviewKey !== ex.reviewKey) {
        rememberSessionMistake(ex.reviewScope, chosenReviewKey, null, false, { contrast: true });
        adjustReviewWeight(ex.reviewScope, chosenReviewKey, REVIEW_WEIGHT_CONTRAST);
        noteReviewConfusion(ex.reviewScope, ex.reviewKey, chosenReviewKey);
      }
    }
    return;
  }
  if (!ex.reviewMissed && !ex.reviewCounted) {
    ex.reviewCounted = true;
    noteLessonAnswer(ex.reviewScope, ex.reviewKey, true);
    easeReviewConfusionsForTarget(ex.reviewScope, ex.reviewKey, ex.answerSelection);
    // Unter wenigen Antworten ist ein Treffer leichter: Die Schwäche soll in der ganzen Stufe noch einmal drankommen
    if (ex.answerSelection) return;
    ex.isComeback = recordSessionReviewSuccess(ex.reviewScope, ex.reviewKey);
    if (ex.isComeback) showStageComeback();
    adjustReviewWeight(ex.reviewScope, ex.reviewKey, -REVIEW_WEIGHT_HIT);
  }
}

// Notenlesen: Noten/Akkorde aus der Warteschlange
function getNotationReviewScope(ex) {
  return ex ? `${ex.type}|L${ex.level || 1}` : null;
}

function getNotationReviewKey(item) {
  if (!item) return null;
  if (item.isChord) return `chord|${item.clefId}|${item.staffStep}|${item.chordSymbol}|${item.inversion}`;
  return `${item.clefId}|${item.staffStep}|${item.accidental}|${item.keySignatureId || "none"}`;
}

function noteNotationReviewAnswer(ex, item, isCorrect, selectedKey = null) {
  if (ex?.isIntervalReading || ex?.isNotationEntry) return noteSessionReviewAnswer(ex, isCorrect, selectedKey);
  if (!ex || !item || state.exam?.active) return;
  const scope = getNotationReviewScope(ex);
  const key = getNotationReviewKey(item);
  if (!isCorrect) {
    if (!item.reviewMissed) {
      item.reviewMissed = true;
      noteLessonAnswer(scope, key, false);
      const { reviewMissed, ...clean } = item;
      rememberSessionMistake(scope, key, clean, true);
    }
    return;
  }
  if (!item.reviewMissed) noteLessonAnswer(scope, key, true);
  ex.isComeback = !item.reviewMissed && recordSessionReviewSuccess(scope, key);
  if (ex.isComeback) showStageComeback();
}

// Nach dem Weiterrücken: ein fälliges Element an Platz 3–5 der kommenden Noten einsetzen
function injectNotationSessionReview(ex) {
  if (!ex || !Array.isArray(ex.notationQueue) || state.exam?.active) return;
  const scope = getNotationReviewScope(ex);
  const queueKeys = ex.notationQueue.map(getNotationReviewKey);
  tickSessionReview(scope, entry => queueKeys.includes(entry.key));
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const slots = [2, 3, 4].filter(i => i < ex.notationQueue.length);
  const fitsSlot = (entry, i) => {
    if (!entry.payload) return false;
    return queueKeys[i - 1] !== entry.key && queueKeys[i + 1] !== entry.key;
  };
  const entry = pickDueSessionReviewEntry(scope, e => {
    const p = e.payload;
    if (!p || queueKeys.includes(e.key)) return false;
    if (!p.isChord && (p.keySignatureId || "none") !== keySig) return false;
    return slots.some(i => fitsSlot(e, i));
  });
  if (!entry) return;
  let okSlots = slots.filter(i => fitsSlot(entry, i));
  // Schlüssel-Mix: möglichst einen Platz im passenden Schlüssel-Block wählen
  if (ex.isMixedClef) {
    const sameClef = okSlots.filter(i => ex.notationQueue[i]?.clefId === entry.payload.clefId);
    if (sameClef.length) okSlots = sameClef;
  }
  const idx = okSlots[Math.floor(Math.random() * okSlots.length)];
  ex.notationQueue[idx] = { ...entry.payload };
  entry.pending = true;
}

function resolveSolfegeExerciseKey({ prevKey }) {
  const sCfg = getSolfegeLevelConfig(getExerciseModeCurrentLevel("solfege"));
  if (sCfg.keyMode === "fixed") return "C";
  if (sCfg.keyMode === "session") {
    if (!state.solfegeSessionKey || state.solfegeSessionKey === "C") {
      state.solfegeSessionKey = pickRandomNonCKey();
    }
    return state.solfegeSessionKey;
  }
  if (sCfg.keyMode === "custom") {
    const customKey = state.settings.solfegeCustomKey || "C";
    if (customKey === "random") return pickRandomAnyKey(prevKey);
    return HARMONIC_DATA.roots[customKey] ? customKey : "C";
  }
  // Tonartwechsel: Neue zufällige Nicht-C-Tonart nach jeder Antwort
  return pickRandomNonCKey(prevKey);
}

function resolveMelodyExerciseKey({ prevKey }) {
  return state.settings.melodyKeyMode === "random" ? pickRandomAnyKey(prevKey) : "C";
}

function resolveChordExerciseKey({ prevKey }) {
  // Akkordübungen: wählbarer Grundton (Standard C); Prüfungen bleiben bei den Tonarten der Stufe (keyMode)
  return state.exam?.active ? null : resolveChordRootKey(prevKey);
}

function resolveDefaultExerciseKey() {
  if (state.settings.keyMode === "fixed") return "C";
  if (state.settings.keyMode === "easy") {
    const pool = ["C", "G", "F", "D", "Bb"];
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const keys = Object.keys(HARMONIC_DATA.roots);
  return keys[Math.floor(Math.random() * keys.length)];
}

function generateExercise() {
  // Tagesrunde & Übe-Mix: Teilwechsel bzw. Ende (dann keine neue Aufgabe)
  if (typeof beforeDailyRoundExercise === "function" && beforeDailyRoundExercise() !== null) return;
  if (typeof beforePracticeMixExercise === "function" && beforePracticeMixExercise() === "ended") return;
  const registeredResolveKey = getExerciseModeHandler(state.settings.mode, "resolveKey");
  const resolvedKey = typeof registeredResolveKey === "function"
    ? registeredResolveKey({ mode: state.settings.mode, prevKey: state.currentKey })
    : null;
  state.currentKey = resolvedKey || resolveDefaultExerciseKey();

  if (!CADENCE_TIME_SIG_PICKER_ENABLED) {
    state.activeTimeSig = "4/4";
  } else if (state.settings.timeSig === "random") {
    const sigs = ["4/4", "3/4", "6/8", "odd"];
    state.activeTimeSig = sigs[Math.floor(Math.random() * sigs.length)];
  } else {
    state.activeTimeSig = state.settings.timeSig;
  }

  if (state.settings.randomBpm) {
    const steps = [65, 75, 85, 95, 105, 115, 125, 135];
    state.activeBpm = steps[Math.floor(Math.random() * steps.length)];
  } else {
    state.activeBpm = state.settings.bpm;
  }

  const rootMidi = HARMONIC_DATA.roots[state.currentKey].midi;
  const registeredGenerate = getExerciseModeHandler(state.settings.mode, "generate");

  clearAnswerPool();
  if (typeof registeredGenerate === "function") {
    const generated = registeredGenerate({ mode: state.settings.mode, rootMidi });
    if (generated && typeof generated === "object") {
      state.currentExercise = generated;
    }
  } else {
    generateIntervalExercise(rootMidi, state.settings.mode);
  }
  attachAnswerSelection(state.currentExercise);

  state.solfegeAnswered = false;
  state.melodyCompleted = false;
  state.rhythmDictationCompleted = false;
  state.rhythmTapSession = null;
  state.exerciseSolved = false;
  state.lastAnswerWasWrong = false;
  state.wrongAnswerData = null;
  if (typeof syncExerciseStreakScope === "function") {
    syncExerciseStreakScope();
  }
  if (state.streakState) {
    state.streakState.activeNoticeMilestone = 0;
  }
  cancelHumPause();
  if (typeof resetMidiPlayRuntimeState === "function") resetMidiPlayRuntimeState();
  if (typeof onSingMatchExerciseGenerated === "function") onSingMatchExerciseGenerated(state.currentExercise);
  markSingAlongIntroForExercise(state.currentExercise);
  renderUI();
  if (typeof onExerciseGeneratedForScaffold === "function") onExerciseGeneratedForScaffold(state.currentExercise);
  // Die beim Start vorbereitete Aufgabe ist noch keine Wahl: Bis zur ersten Übung folgt der Einstieg den Schwerpunkten
  if (state.profile?.hasPracticed !== false) rememberPracticeProgress();
  if (typeof afterDailyRoundExerciseGenerated === "function") afterDailyRoundExerciseGenerated(state.currentExercise);
  if (typeof afterPracticeMixExerciseGenerated === "function") afterPracticeMixExerciseGenerated(state.currentExercise);
  announceFocusDrillWholeStage();
  announceChordRootChange(state.currentExercise);
  announceMelodicRootChange(state.currentExercise);
}

// Moll-Kadenzen: gleiche Stufen-Logik wie Dur, Stufen bezogen auf die Moll-Tonika.
// V/V7 = harmonisches Moll (Leitton), v = natürliches Moll.
const MINOR_CADENCE_POOLS = {
  1: ["i", "iv", "V", "VI"],
  2: ["i", "iio", "III", "iv", "v", "V", "VI", "VII"],
  3: ["i", "iio", "iv", "V", "V7", "VI", "V/V", "N6"],
  4: ["i", "ii7b5", "III", "iv", "V7", "VI", "VII", "V/V", "bII7"]
};
// Übersetzung der Dur-Grundmuster (Stufe 1) in ihre Moll-Entsprechung
const MAJOR_TO_MINOR_L1 = { "I": "i", "IV": "iv", "V": "V", "vi": "VI" };

// Taktart-Auswahl in Kadenz-Übungen: abgeschaltet, weil sie bei 4 Akkorden pro Aufgabe nur das
// Tempo verändert (gleicher Effekt wie die Tempo-Auswahl). Solange aus, laufen Kadenzen immer in 4/4.
const CADENCE_TIME_SIG_PICKER_ENABLED = false;

function isCadenceMode(mode) {
  return mode === "cadence" || mode === "cadence-minor";
}

function isMinorCadenceMode(mode) {
  return mode === "cadence-minor";
}

/** Schlussarten (B6): eigener Modus je Tongeschlecht, Aufgabentyp „cadence-ending“ */
function isCadenceEndingMode(mode) {
  return mode === "cadence-endings" || mode === "cadence-endings-minor";
}

function isMinorCadenceEndingMode(mode) {
  return mode === "cadence-endings-minor";
}

/** Gemeinsame Kadenz-Wiedergabe (Takt-Timing, Legato, Tonart-Pille) für Stufen- und Schlussarten-Aufgaben */
function isCadenceExerciseType(type) {
  return type === "cadence" || type === "cadence-ending";
}

function getCadenceTonicKey(tonality = "major") {
  return tonality === "minor" ? "i" : "I";
}

// B6 – Kadenz-Stufe 5: Umkehrungen & Quartsextvorhalt. Antwort = Akkord samt Stellung.
const CADENCE_INVERSION_POOLS = Object.freeze({
  major: Object.freeze(["I", "I6", "I64", "ii6", "ii65", "IV", "V", "V6", "V7", "V65", "vi"]),
  minor: Object.freeze(["i", "i6", "i64", "iio6", "ii7b5_65", "iv", "V", "V6", "V7", "V65", "VI"])
});
const CADENCE_INVERSION_MAJOR_TO_MINOR = Object.freeze({
  "I": "i", "I6": "i6", "I64": "i64", "ii": "iio6", "ii6": "iio6", "ii65": "ii7b5_65", "iii": "III",
  "IV": "iv", "iv": "iv", "V": "V", "V6": "V6", "V7": "V7", "V65": "V65", "vi": "VI"
});
// Erlaubte Fortschreitungen (Dur-Schlüssel) für idiomatische Folgen: Quartsextvorhalt nur vor V/V7,
// Sextakkorde der Dominante lösen in die Tonika, Subdominant-Sextakkorde gehen zur Dominante.
const CADENCE_INVERSION_NEXT = Object.freeze({
  "I":    ["I6", "IV", "ii6", "ii65", "V", "V6", "V65", "vi"],
  "I6":   ["IV", "ii6", "ii65", "I64", "V", "V7", "I"],
  "I64":  ["V", "V7"],
  "ii6":  ["I64", "V", "V7"],
  "ii65": ["I64", "V", "V7"],
  "IV":   ["I", "I6", "ii6", "I64", "V", "V7"],
  "V":    ["I", "I6", "vi"],
  "V6":   ["I"],
  "V7":   ["I", "vi"],
  "V65":  ["I"],
  "vi":   ["IV", "ii6", "ii65", "V", "V7"]
});

/** Alle 4er-Folgen der Stufe 5 mit Ziel `target` an Position `targetIndex` (Dur-Schlüssel) */
function listCadenceInversionPatterns(targetMajor, targetIndex) {
  const out = [];
  const seq = [];
  const walk = (pos) => {
    if (pos === 4) {
      if (seq[3] === "I64") return;
      if (targetIndex > 0 ? seq[0] !== "I" : !seq.slice(1).includes("I")) return;
      out.push([...seq]);
      return;
    }
    const prev = pos > 0 ? seq[pos - 1] : null;
    const candidates = pos === targetIndex
      ? [targetMajor]
      : (pos === 0 ? CADENCE_INVERSION_POOLS.major : (CADENCE_INVERSION_NEXT[prev] || []));
    candidates.forEach(k => {
      if (prev && (k === prev || !(CADENCE_INVERSION_NEXT[prev] || []).includes(k))) return;
      seq[pos] = k;
      walk(pos + 1);
    });
  };
  walk(0);
  return out;
}

function toMinorCadenceKey(key) {
  return CADENCE_INVERSION_MAJOR_TO_MINOR[key] || key;
}

/** Anzeige-Felder eines Kadenz-Takts aus Stufen-Schlüssel und Satz */
function buildCadenceBarFromVoicing(degKey, voiced) {
  const def = getLocalizedDegreeDef(degKey);
  return {
    key: degKey,
    symbol: def.roman,
    label: def.label,
    short: def.short,
    notes: voiced.notes,
    bass: voiced.bass
  };
}

/** Stufen-Auswahl einer Kadenz-Stufe (Dur bzw. Moll) – auch für den Vergleichs-Drill (js/practice-insights.js) */
function getCadencePoolForLevel(level, isMinor = false) {
  if (Number(level) === 5) return [...CADENCE_INVERSION_POOLS[isMinor ? "minor" : "major"]];
  const lvl = Math.max(1, Math.min(4, Number(level) || 1));
  if (isMinor) return [...MINOR_CADENCE_POOLS[lvl]];
  if (lvl === 2) return ["I", "ii", "iii", "IV", "V", "vi"];
  if (lvl === 3) return ["I", "ii", "IV", "V", "V7", "vi", "V/V"];
  if (lvl === 4) return ["I", "ii", "iii", "IV", "V", "V7", "vi", "V/V", "bII7"];
  return ["I", "IV", "V", "vi"];
}

function generateCadenceExercise(rootMidi, tonality = "major") {
  if (Number(state.settings.difficulty) === 5) {
    generateCadenceInversionExercise(rootMidi, tonality);
    return;
  }
  const isMinor = tonality === "minor";
  const tonic = getCadenceTonicKey(tonality);
  const available = getCadencePoolForLevel(state.settings.difficulty, isMinor);

  const isRandomPos = state.settings.cadencePos === "random";
  const targetIndex = isRandomPos ? Math.floor(Math.random() * 4) : 3;

  // Der letzte Takt deckt alle vier angebotenen Stufen ab, vi als Trugschluss
  const cadencesL1 = [
    ["I", "IV", "V", "I"],
    ["I", "vi", "IV", "V"],
    ["I", "V", "vi", "IV"],
    ["I", "IV", "I", "V"],
    ["I", "IV", "V", "vi"]
  ];

  // Erweiterter L1-Pool für Zufallstakte: deckt an jeder Position 1–4 alle Stufen (I, IV, V, vi) gleichmäßig ab
  const cadencesL1RandomPool = [
    ...cadencesL1,
    ["I", "I", "IV", "V"],
    ["I", "V", "I", "vi"],
    ["I", "IV", "vi", "I"],
    ["vi", "IV", "I", "V"],
    ["IV", "V", "I", "I"],
    ["IV", "I", "V", "I"],
    ["V", "I", "IV", "I"],
    ["V", "vi", "IV", "I"]
  ];

  const toTonality = (pattern) => (isMinor ? pattern.map(k => MAJOR_TO_MINOR_L1[k] || k) : pattern);
  const l1Patterns = cadencesL1.map(toTonality);
  const l1RandomPool = cadencesL1RandomPool.map(toTonality);

  // Sitzungs-Gedächtnis: Eine fällige verwechselte Stufe landet gezielt an der gesuchten Position.
  // Sonst bleibt alles zufällig wie bisher, nur Stufen in der Wartezeit werden dort ausgelassen.
  const reviewScope = isMinor ? "cadence-minor" : "cadence";
  const lastTargetKey = getLastTargetKeyForType("cadence");
  const isFixedL1 = state.settings.difficulty === 1 && !isRandomPos;
  const targetPool = limitAnswerPool(isFixedL1 ? available.filter(k => l1Patterns.some(p => p[3] === k)) : available);
  const reviewChord = pickSessionReviewKey(reviewScope, targetPool, lastTargetKey);
  const freeTargets = filterCoolingSessionReviewKeys(reviewScope, targetPool, lastTargetKey);
  const pickTargetChord = () => reviewChord ?? pickWeightedReviewItem(reviewScope, freeTargets);

  let raw;
  if (state.settings.difficulty === 1) {
    if (!isRandomPos) {
      const wantedTargets = reviewChord || isAnswerSelectionDraw() ? [pickTargetChord()] : freeTargets;
      const fitting = l1Patterns.filter(p => wantedTargets.includes(p[3]));
      const patternPool = fitting.length ? fitting : l1Patterns;
      raw = pickWeightedReviewItem(reviewScope, patternPool, p => p[3]);
    } else {
      const wantedChord = pickTargetChord();
      const matches = l1RandomPool.filter(p =>
        p[targetIndex] === wantedChord && (targetIndex > 0 || p.slice(1).includes(tonic))
      );
      raw = matches.length
        ? matches[Math.floor(Math.random() * matches.length)]
        : l1RandomPool[Math.floor(Math.random() * l1RandomPool.length)];
    }
  } else if (!isRandomPos) {
    raw = [tonic, ...Array.from({ length: 2 }, () => available[Math.floor(Math.random() * available.length)]), pickTargetChord()];
  } else {
    raw = Array.from({ length: 4 }, () => available[Math.floor(Math.random() * available.length)]);
    raw[targetIndex] = pickTargetChord();
    if (targetIndex > 0) {
      raw[0] = tonic;
    } else if (![1, 2, 3].some(i => raw[i] === tonic)) {
      // Wenn Takt 1 gesucht ist, sorgt mindestens eine sichtbare Tonika in Takt 2–4 für klaren Kontext
      raw[1 + Math.floor(Math.random() * 3)] = tonic;
    }
  }

  const bars = raw.map(degKey => {
    const def = getLocalizedDegreeDef(degKey);
    const n = buildChordNotes(rootMidi, def);
    return {
      key: degKey,
      symbol: def.roman,
      label: def.label,
      short: def.short,
      notes: n.chordNotes,
      bass: n.bassNote
    };
  });

  state.currentExercise = {
    type: "cadence",
    tonality: isMinor ? "minor" : "major",
    keyName: getKeyDisplayName(state.currentKey, isMinor ? "minor" : "major"),
    targetIndex: targetIndex,
    targetItem: bars[targetIndex],
    bars: bars,
    choices: isAnswerSelectionDraw() ? targetPool : available,
    reviewScope: reviewScope,
    reviewKey: bars[targetIndex].key
  };
}

/**
 * Kadenz-Stufe 5 (B6): idiomatische Folge mit Umkehrungen (I⁶, I⁶₄–V, ii⁶, ii⁶₅, V⁶, V⁶₅ …) im
 * vierstimmigen Satz mit geführtem Bass. Gesucht ist Akkord samt Stellung an Takt 4 bzw. zufälligem Takt.
 */
function generateCadenceInversionExercise(rootMidi, tonality = "major") {
  const isMinor = tonality === "minor";
  const available = getCadencePoolForLevel(5, isMinor);
  const isRandomPos = state.settings.cadencePos === "random";
  const reviewScope = isMinor ? "cadence-minor" : "cadence";
  const lastTargetKey = getLastTargetKeyForType("cadence");
  const toMajor = key => CADENCE_INVERSION_POOLS.major[CADENCE_INVERSION_POOLS.minor.indexOf(key)] || key;
  // Ein Quartsextvorhalt ohne nachfolgende Dominante wäre unidiomatisch: nicht als Schlussakkord gesucht
  const isSuspension = k => toMajor(k) === "I64";
  const choices = limitAnswerPool(isRandomPos ? available : available.filter(k => !isSuspension(k)));
  // Nicht jeder Akkord kann in jedem Takt stehen. Bei eigener Auswahl wird deshalb nur ein Takt gesucht, der zu allen
  // gewählten passt, sonst verriete er die Antwort. Takt 1 passt immer.
  const positions = [0, 1, 2, 3].filter(index => !isAnswerSelectionDraw()
    || choices.every(k => listCadenceInversionPatterns(toMajor(k), index).length));
  const targetIndex = isRandomPos ? positions[Math.floor(Math.random() * positions.length)] : 3;
  const targetPool = choices.filter(k => !(targetIndex === 3 && isSuspension(k)));
  const targetKey = pickTargetKeyWithSessionReview(reviewScope, targetPool, lastTargetKey) ?? targetPool[0];
  let patterns = listCadenceInversionPatterns(toMajor(targetKey), targetIndex);
  if (!patterns.length) patterns = listCadenceInversionPatterns("V", 3);
  const pattern = patterns[Math.floor(Math.random() * patterns.length)];
  const raw = isMinor ? pattern.map(toMinorCadenceKey) : pattern;
  const voiced = voiceCadenceProgression(raw, rootMidi);
  const bars = raw.map((degKey, i) => buildCadenceBarFromVoicing(degKey, voiced[i]));

  state.currentExercise = {
    type: "cadence",
    tonality: isMinor ? "minor" : "major",
    keyName: getKeyDisplayName(state.currentKey, isMinor ? "minor" : "major"),
    targetIndex,
    targetItem: bars[targetIndex],
    bars,
    choices: isAnswerSelectionDraw() ? choices : available,
    reviewScope,
    reviewKey: bars[targetIndex].key,
    cadenceLevel: 5,
    rootMidi,
    voiceLed: true
  };
}

// ---------- B6: Schlussarten ----------
// Vorlagen in Dur-Schlüsseln; das letzte Akkordpaar bestimmt eindeutig die Schlussart.
// basic = Grundstellung (ab Stufe 1), seventh = mit V7 (ab Stufe 2), inv = Umkehrungen & Quartsextvorhalt (Stufe 4).
const CADENCE_ENDING_TEMPLATES = Object.freeze({
  authentic: Object.freeze({
    basic: [["I", "IV", "V", "I"], ["I", "ii", "V", "I"], ["I", "vi", "V", "I"]],
    seventh: [["I", "IV", "V7", "I"], ["I", "ii", "V7", "I"], ["I", "vi", "V7", "I"]],
    inv: [["IV", "I64", "V", "I"], ["ii6", "I64", "V7", "I"], ["I", "ii65", "V7", "I"], ["I6", "IV", "V7", "I"], ["I", "ii6", "V", "I"], ["ii65", "I64", "V", "I"]]
  }),
  half: Object.freeze({
    basic: [["I", "IV", "I", "V"], ["I", "vi", "IV", "V"], ["I", "IV", "ii", "V"], ["I", "vi", "ii", "V"]],
    seventh: [],
    inv: [["I", "IV", "I64", "V"], ["I", "ii6", "I64", "V"], ["I6", "ii65", "I64", "V"], ["I", "V6", "I", "V"], ["I", "vi", "ii6", "V"]]
  }),
  deceptive: Object.freeze({
    basic: [["I", "IV", "V", "vi"], ["I", "ii", "V", "vi"]],
    seventh: [["I", "IV", "V7", "vi"], ["I", "ii", "V7", "vi"]],
    inv: [["IV", "I64", "V", "vi"], ["ii6", "I64", "V7", "vi"], ["I", "ii65", "V7", "vi"], ["I6", "IV", "V", "vi"]]
  }),
  plagal: Object.freeze({
    basic: [["I", "V", "IV", "I"], ["I", "vi", "IV", "I"], ["I", "iii", "IV", "I"]],
    seventh: [],
    inv: [["I", "I6", "IV", "I"], ["I6", "vi", "IV", "I"], ["I", "IV", "iv", "I"]]
  })
});

const CADENCE_ENDING_LEVEL_KEYS = Object.freeze({
  1: Object.freeze(["authentic", "half"]),
  2: Object.freeze(["authentic", "half", "deceptive"]),
  3: Object.freeze(["authentic", "half", "deceptive", "plagal"]),
  4: Object.freeze(["authentic", "half", "deceptive", "plagal"])
});

// Die letzten beiden Takte werden verdeckt; Takt 1–2 bleiben als Kontext sichtbar
const CADENCE_ENDING_HIDDEN_INDICES = Object.freeze([2, 3]);

function getCadenceEndingLevel(settings = state.settings) {
  const lvl = parseInt(settings?.cadenceEndingDifficulty, 10);
  return CADENCE_ENDING_LEVEL_KEYS[lvl] ? lvl : 1;
}

function getCadenceEndingPoolForLevel(level) {
  return [...(CADENCE_ENDING_LEVEL_KEYS[level] || CADENCE_ENDING_LEVEL_KEYS[1])];
}

/** Erkennt die Schlussart einer 4er-Folge allein am letzten Akkordpaar (Dur- oder Moll-Schlüssel) */
function classifyCadenceEnding(degKeys) {
  const keys = Array.isArray(degKeys) ? degKeys : [];
  const last = keys[keys.length - 1];
  const prev = keys[keys.length - 2];
  const isDom = k => k === "V" || k === "V7";
  const isTonic = k => k === "I" || k === "i";
  if (last === "V") return "half";
  if (isDom(prev) && isTonic(last)) return "authentic";
  if (isDom(prev) && (last === "vi" || last === "VI")) return "deceptive";
  if ((prev === "IV" || prev === "iv") && isTonic(last)) return "plagal";
  return null;
}

/** Vorlagen einer Schlussart für Stufe und Tongeschlecht (Moll: Dur-Dominante, ii → ii°⁶, Duplikate entfernt) */
function getCadenceEndingPatterns(endingKey, level, tonality = "major") {
  const tpl = CADENCE_ENDING_TEMPLATES[endingKey];
  if (!tpl) return [];
  let list = [...tpl.basic];
  if (level >= 2) list = list.concat(tpl.seventh);
  if (level >= 4) list = list.concat(tpl.inv);
  const mapped = tonality === "minor" ? list.map(p => p.map(toMinorCadenceKey)) : list.map(p => [...p]);
  const seen = new Set();
  return mapped.filter(p => {
    if (p.some((k, i) => i > 0 && k === p[i - 1])) return false;
    // In Moll klänge der Rückschritt V → iv (Leitton abwärts, übermäßige Sekunde) nicht idiomatisch
    if (tonality === "minor" && p.some((k, i) => i > 0 && k === "iv" && (p[i - 1] === "V" || p[i - 1] === "V7"))) return false;
    const id = p.join("|");
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

/**
 * Hörvergleich nach einem Fehler: dieselben Kontext-Takte 1–2 mit dem Schluss der gewählten Schlussart.
 * Bevorzugt eine Vorlage derselben Stufe mit gleichem Anfang, sonst ein kanonisches Schlusspaar.
 */
function buildCadenceEndingAlternativeKeys(ex, endingKey) {
  const keys = Array.isArray(ex?.degreeKeys) ? ex.degreeKeys : [];
  if (keys.length !== 4 || !CADENCE_ENDING_TEMPLATES[endingKey]) return null;
  if (classifyCadenceEnding(keys) === endingKey) return [...keys];
  const tonality = ex.tonality === "minor" ? "minor" : "major";
  const level = Number(ex.endingLevel) || 4;
  const same = getCadenceEndingPatterns(endingKey, Math.max(level, 2), tonality)
    .find(p => p[0] === keys[0] && p[1] === keys[1]);
  if (same) return same;
  const m = k => (tonality === "minor" ? toMinorCadenceKey(k) : k);
  const pairs = {
    authentic: [["V", "I"], ["V7", "I"]],
    half: [["IV", "V"], ["ii", "V"], ["I", "V"]],
    deceptive: [["V", "vi"], ["V7", "vi"]],
    plagal: [["IV", "I"], ["iv", "I"]]
  }[endingKey].map(pair => pair.map(m));
  const pair = pairs.find(p => p[0] !== keys[1]) || pairs[0];
  return [keys[0], keys[1], ...pair];
}

/**
 * Schlussarten (B6): vier Takte im vierstimmigen Satz, Takt 3–4 verdeckt. Gesucht ist die Art des Schlusses.
 * Stufe 1 Ganz-/Halbschluss, 2 + Trugschluss, 3 + Plagalschluss, 4 alle mit Umkehrungen & Quartsextvorhalt.
 */
function generateCadenceEndingExercise(rootMidi, tonality = "major") {
  const isMinor = tonality === "minor";
  const level = getCadenceEndingLevel();
  const available = limitAnswerPool(getCadenceEndingPoolForLevel(level));
  const reviewScope = isMinor ? "cadence-endings-minor" : "cadence-endings";
  const lastTargetKey = getLastTargetKeyForType("cadence-ending");
  const endingKey = pickTargetKeyWithSessionReview(reviewScope, available, lastTargetKey) ?? available[0];
  const patterns = getCadenceEndingPatterns(endingKey, level, tonality);
  // Auf Stufe 4 kommen Umkehrungs-Vorlagen bevorzugt dran, damit die Stufe hält, was sie verspricht
  const invPatterns = level >= 4
    ? patterns.filter(p => p.some(k => HARMONIC_DATA.degrees[k]?.upper))
    : [];
  const source = invPatterns.length && Math.random() < 0.65 ? invPatterns : patterns;
  const raw = source[Math.floor(Math.random() * source.length)];
  const voiced = voiceCadenceProgression(raw, rootMidi);
  const bars = raw.map((degKey, i) => buildCadenceBarFromVoicing(degKey, voiced[i]));
  const def = getLocalizedCadenceEndingDef(endingKey, tonality);

  state.currentExercise = {
    type: "cadence-ending",
    tonality: isMinor ? "minor" : "major",
    keyName: getKeyDisplayName(state.currentKey, isMinor ? "minor" : "major"),
    targetIndex: CADENCE_ENDING_HIDDEN_INDICES[0],
    hiddenIndices: [...CADENCE_ENDING_HIDDEN_INDICES],
    targetItem: { ...def, notes: bars[3].notes, bass: bars[3].bass },
    bars,
    degreeKeys: [...raw],
    choices: available,
    reviewScope,
    reviewKey: endingKey,
    endingLevel: level,
    rootMidi,
    voiceLed: true
  };
}

let lastMelodicRootMidi = null;

/** Stammbuchstabe des zweiten Tons. Die Zahl im Intervall zählt die Stammtöne mit: kleine Terz über As ist Ces, nicht H. */
function getIntervalTargetLetter(key, rootMidi, rootLetter, directionSign = 1) {
  const letterFor = number => normalizeLetter(rootLetter + directionSign * (number - 1));
  if (key !== "TT") return letterFor(Number(key.slice(1)));
  // Der Tritonus ist übermäßige Quarte oder verminderte Quinte, hier steht die leichter lesbare
  const targetMidi = rootMidi + directionSign * HARMONIC_DATA.intervals.TT.semitones;
  return getSpellingEffort(targetMidi, letterFor(5)) < getSpellingEffort(targetMidi, letterFor(4)) ? letterFor(5) : letterFor(4);
}

/** Stammbuchstabe des Ausgangstons, passend zu allen Intervallen der Auswahl. Nur nach dem gesuchten gewählt, verriete er die Antwort. */
function pickIntervalRootLetter(rootMidi, keys, directionSign = 1) {
  return pickRootLetter(rootMidi, letter => keys.reduce((sum, key) => sum + getSpellingEffort(
    rootMidi + directionSign * HARMONIC_DATA.intervals[key].semitones,
    getIntervalTargetLetter(key, rootMidi, letter, directionSign)
  ), 0));
}

/** stage: Ausgangstöne nach getAutoRootStage, ohne Angabe alle zwölf */
function getMelodicRootMidis(isDown, stage = AUTO_ROOT_STAGE_ALL) {
  // Sinnvoller mittlerer Tonraum (auf dem Handy & im Ensemble klar hörbar, max. None innerhalb E3–Fis5):
  // Aufwärts: F3 (53) – E4 (64), Abwärts: Fis4 (66) – F5 (77)
  const minMidi = isDown ? 66 : 53;
  const all = Array.from({ length: 12 }, (_, i) => minMidi + i);
  if (stage === AUTO_ROOT_STAGE_ALL) return all;
  const pcs = stage === AUTO_ROOT_STAGE_ONLY_C ? [0] : AUTO_ROOT_NEAR_KEYS.map(key => HARMONIC_DATA.roots[key].midi % 12);
  return all.filter(midi => pcs.includes(midi % 12));
}

function pickMelodicRootMidi(isDown, midis = getMelodicRootMidis(isDown)) {
  const candidates = midis.filter(midi => midi !== lastMelodicRootMidi);
  const picked = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : midis[0];
  lastMelodicRootMidi = picked;
  return picked;
}

function getMelodicIntervalTiming(bpm = state.activeBpm) {
  const safeBpm = Math.max(40, Math.min(220, Number(bpm) || 90));
  const beatSec = 60 / safeBpm;
  const stepMs = Math.round(beatSec * 1000);
  const note1DurSec = Math.max(0.24, beatSec * 1.05);
  const note2DurSec = Math.max(0.32, beatSec * 1.28);
  const cycleMs = Math.round(beatSec * 2.55 * 1000);
  return { beatSec, stepMs, note1DurSec, note2DurSec, cycleMs };
}

/**
 * Tempoabhängige Dauern & Pausen für „erst nacheinander, dann zusammen“:
 * Ton 1 → Ton 2 (melodisch) → deutliche Atempause → beide Töne gleichzeitig (harmonisch).
 */
function getMelodicThenHarmonicIntervalTiming(bpm = state.activeBpm) {
  const { beatSec, stepMs, note1DurSec } = getMelodicIntervalTiming(bpm);
  const note2DurSec = Math.max(0.30, beatSec * 1.1);
  const pauseMs = Math.max(180, Math.round(beatSec * 0.35 * 1000));
  const harmonicDelayMs = stepMs + Math.round(note2DurSec * 1000) + pauseMs;
  const harmonicDurSec = Math.max(0.75, Math.min(1.85, beatSec * 1.55));
  const tailMs = Math.max(220, Math.round(beatSec * 0.45 * 1000));
  const cycleMs = harmonicDelayMs + Math.round(harmonicDurSec * 1000) + tailMs;
  return { beatSec, stepMs, note1DurSec, note2DurSec, pauseMs, harmonicDelayMs, harmonicDurSec, cycleMs };
}

function getDroneIntervalTiming(bpm = state.activeBpm) {
  const safeBpm = Math.max(40, Math.min(220, Number(bpm) || 90));
  const beatSec = 60 / safeBpm;
  const delayMs = Math.max(680, Math.min(1850, Math.round(beatSec * 1.75 * 1000)));
  const pianoDurSec = Math.max(0.85, Math.min(2.2, beatSec * 2.15));
  const padDurSec = Math.max(2.0, Number((delayMs / 1000 + pianoDurSec * 0.92).toFixed(2)));
  const cycleMs = Math.round(padDurSec * 1000 + 380);
  return { beatSec, delayMs, pianoDurSec, padDurSec, cycleMs };
}

/**
 * Berechnet kompakte, musikalisch gebundene Schrittabstände und Kadenzdauern
 * (~1,5–2 Schläge je Stufe mit längerem Schlussakkord, skaliert über BPM & Taktart).
 */
function getCadenceStepTiming(bpm = state.activeBpm, timeSig = state.activeTimeSig) {
  const safeBpm = Math.max(40, Math.min(220, Number(bpm) || CADENCE_DEFAULT_BPM));
  const beatSec = 60 / safeBpm;
  let stepBeats = 1.8;
  let finalHoldBeats = 2.4;
  if (timeSig === "3/4" || timeSig === "6/8") {
    stepBeats = 1.5;
    finalHoldBeats = 2.1;
  } else if (timeSig === "odd") {
    stepBeats = 2.0;
    finalHoldBeats = 2.6;
  }
  const stepSec = stepBeats * beatSec;
  const stepMs = Math.round(stepSec * 1000);
  const finalHoldSec = finalHoldBeats * beatSec;
  const finalHoldMs = Math.round(finalHoldSec * 1000);
  const stepDurSec = Math.max(0.34, stepSec * 1.06);
  const finalDurSec = Math.max(0.62, finalHoldSec * 0.98);
  return { beatSec, stepBeats, finalHoldBeats, stepMs, finalHoldMs, stepDurSec, finalDurSec };
}

const INTERVAL_SCALE_PRESETS = {
  ionian:     { id: "ionian",     pool: ["P1", "M2", "M3", "P4", "P5", "M6", "M7", "P8"], triad: ["P1", "M3", "P5", "P8"] },
  aeolian:    { id: "aeolian",    pool: ["P1", "M2", "m3", "P4", "P5", "m6", "m7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  harm_minor: { id: "harm_minor", pool: ["P1", "M2", "m3", "P4", "P5", "m6", "M7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  mel_minor:  { id: "mel_minor",  pool: ["P1", "M2", "m3", "P4", "P5", "M6", "M7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  dorian:     { id: "dorian",     pool: ["P1", "M2", "m3", "P4", "P5", "M6", "m7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  phrygian:   { id: "phrygian",   pool: ["P1", "m2", "m3", "P4", "P5", "m6", "m7", "P8"], triad: ["P1", "m3", "P5", "P8"] },
  lydian:     { id: "lydian",     pool: ["P1", "M2", "M3", "TT", "P5", "M6", "M7", "P8"], triad: ["P1", "M3", "P5", "P8"] },
  mixolydian: { id: "mixolydian", pool: ["P1", "M2", "M3", "P4", "P5", "M6", "m7", "P8"], triad: ["P1", "M3", "P5", "P8"] },
  locrian:    { id: "locrian",    pool: ["P1", "m2", "m3", "P4", "TT", "m6", "m7", "P8"], triad: ["P1", "m3", "TT", "P8"] },
  chromatic:  { id: "chromatic",  pool: ["P1", "m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6", "M6", "m7", "M7", "P8", "m9", "M9"], triad: ["P1", "m3", "M3", "P5", "P8"] }
};

function getLocalizedIntervalCustomScaleLabel(scaleId = state?.settings?.intervalCustomScale || "ionian") {
  const map = {
    ionian:     tr("Dur (Ionisch)", "Major (Ionian)"),
    aeolian:    tr("Natürlich Moll", "Natural Minor"),
    harm_minor: tr("Harmonisch Moll", "Harmonic Minor"),
    mel_minor:  tr("Melodisch Moll", "Melodic Minor"),
    dorian:     tr("Dorisch", "Dorian"),
    phrygian:   tr("Phrygisch", "Phrygian"),
    lydian:     tr("Lydisch", "Lydian"),
    mixolydian: tr("Mixolydisch", "Mixolydian"),
    locrian:    tr("Lokrisch", "Locrian"),
    chromatic:  tr("Chromatisch", "Chromatic")
  };
  return map[scaleId] || map.ionian;
}

function getLocalizedIntervalCustomScopeLabel(scope = state?.settings?.intervalCustomScope || "full") {
  const map = {
    triad: tr("Einsteiger (1/3/5/8)", "Beginner (1/3/5/8)"),
    lower: tr("Untere Hälfte (1–4)", "Lower Half (1–4)"),
    upper: tr("Obere Hälfte (5–8)", "Upper Half (5–8)"),
    full:  tr("Ganze Tonleiter (1–8)", "Full Scale (1–8)")
  };
  return map[scope] || map.full;
}

// Eigenes Intervall-Training: 2–8 aktive Intervalle; Dezimen gibt es nur hier, nicht in den festen Stufen
const INTERVAL_CUSTOM_MIN_POOL = 2;
const INTERVAL_CUSTOM_MAX_POOL = 8;
const INTERVAL_CUSTOM_ONLY_KEYS = new Set(["m10", "M10"]);

/** Intervalle der festen Stufen (Prime bis große None, ohne die Dezimen des eigenen Trainings). */
function getStandardIntervalKeys() {
  return Object.keys(HARMONIC_DATA.intervals).filter(k => !INTERVAL_CUSTOM_ONLY_KEYS.has(k));
}

function isValidIntervalCustomPoolSize(n) {
  return n >= INTERVAL_CUSTOM_MIN_POOL && n <= INTERVAL_CUSTOM_MAX_POOL;
}

/** Wählbare Umfänge je Tonleiter: Chromatisch hätte als „ganze Tonleiter“ mehr als 8 Intervalle. */
function getIntervalCustomScopeIds(scaleId = "ionian") {
  return scaleId === "chromatic" ? ["triad", "lower", "upper"] : ["triad", "lower", "upper", "full"];
}

function getEffectiveIntervalCustomScope(scaleId = "ionian", scope = "full") {
  const ids = getIntervalCustomScopeIds(scaleId);
  if (ids.includes(scope)) return scope;
  return ids.includes("full") ? "full" : "lower";
}

/** Abwärts zählt der obere Grundton: Dieselben Tonleitertöne bilden dort andere Intervalle (C–E aufwärts, c–E abwärts). */
function getDescendingScalePool(pool) {
  const semitones = new Set(pool.map(key => 12 - HARMONIC_DATA.intervals[key].semitones));
  return getStandardIntervalKeys().filter(key => semitones.has(HARMONIC_DATA.intervals[key].semitones));
}

function getIntervalCustomDefaultPool(scaleId = "ionian", rawScope = "full", mode = null) {
  const preset = INTERVAL_SCALE_PRESETS[scaleId] || INTERVAL_SCALE_PRESETS.ionian;
  if (mode === "interval-melodic-down" && preset.id !== "chromatic") {
    return getDescendingScalePool(getIntervalCustomDefaultPool(scaleId, rawScope));
  }
  const scope = getEffectiveIntervalCustomScope(preset.id, rawScope);
  if (scope === "triad") return [...preset.triad];
  if (scope === "lower") {
    return preset.id === "chromatic"
      ? ["P1", "m2", "M2", "m3", "M3", "P4", "TT"]
      : preset.pool.slice(0, 4);
  }
  if (scope === "upper") {
    return preset.id === "chromatic"
      ? ["P5", "m6", "M6", "m7", "M7", "P8", "m9", "M9"]
      : preset.pool.slice(4, 8);
  }
  return [...preset.pool];
}

/** Selbst angetippte Intervalle, null = Vorgabe aus Tonleiter und Umfang. */
function getManualIntervalCustomPool() {
  const custom = state?.settings?.intervalCustomPool;
  if (!Array.isArray(custom)) return null;
  const valid = Object.keys(HARMONIC_DATA.intervals).filter(k => custom.includes(k));
  return isValidIntervalCustomPoolSize(valid.length) ? valid : null;
}

function getActiveIntervalCustomPool(mode = null) {
  return getManualIntervalCustomPool() || getIntervalCustomDefaultPool(
    state?.settings?.intervalCustomScale || "ionian",
    state?.settings?.intervalCustomScope || "full",
    mode
  );
}

/** Liegen alle Zieltöne in der gewählten Tonleiter? Sonst darf ihr Name nicht bei der Aufgabe stehen. */
function isIntervalCustomPoolInScale(mode = null) {
  const preset = INTERVAL_SCALE_PRESETS[state?.settings?.intervalCustomScale] || INTERVAL_SCALE_PRESETS.ionian;
  if (preset.id === "chromatic") return true;
  const semitones = key => HARMONIC_DATA.intervals[key].semitones;
  const scalePcs = new Set(preset.pool.map(key => semitones(key) % 12));
  const sign = mode === "interval-melodic-down" ? -1 : 1;
  return getActiveIntervalCustomPool(mode).every(key => scalePcs.has(normalizePitchClass(sign * semitones(key))));
}

function getIntervalCustomScaleDisplay(mode = null) {
  return isIntervalCustomPoolInScale(mode) ? getLocalizedIntervalCustomScaleLabel() : tr("Eigene Auswahl", "Custom selection");
}

/** Welche Intervalle abwärts an die Stelle der angezeigten treten, "" wenn es dieselben sind (eigene Auswahl, Chromatisch). */
function getIntervalCustomDownHint(formatKey = key => getLocalizedIntervalDef(key).short) {
  const down = getActiveIntervalCustomPool("interval-melodic-down");
  const up = getActiveIntervalCustomPool();
  if (down.length === up.length && down.every(key => up.includes(key))) return "";
  return tf("Abwärts vom Grundton sind es andere Intervalle: {list}", "Going down from the root, they are different intervals: {list}", {
    list: down.map(formatKey).join(" • ")
  });
}

/** Stammbuchstabe des selbst gewählten Grundtons. Er hängt nur von der Tonleiter ab: cis- statt des-Moll, gis- statt as-Phrygisch. */
function getIntervalCustomRootLetter(pc) {
  const { id, pool } = INTERVAL_SCALE_PRESETS[state?.settings?.intervalCustomScale] || INTERVAL_SCALE_PRESETS.ionian;
  const minorKey = ["harm_minor", "mel_minor"].includes(id) ? INTERVAL_SCALE_PRESETS.aeolian.pool : []; // auch sie: cis- statt des-Moll
  return pickIntervalRootLetter(MODES_ROOT_MIDI_BY_PC[pc], [...pool, ...minorKey]);
}

function getIntervalCustomRootLabel(rootSetting = state?.settings?.intervalCustomRoot ?? "random") {
  const v = String(rootSetting ?? "random");
  if (/^(?:[0-9]|1[01])$/.test(v)) {
    return spellMidiOnLetter(MODES_ROOT_MIDI_BY_PC[Number(v)], getIntervalCustomRootLetter(Number(v)), false);
  }
  return tr("Zufall", "Random");
}

function getIntervalCustomBadgeLabel(mode = null) {
  return `${getIntervalCustomRootLabel()} • ${getIntervalCustomScaleDisplay(mode)}`;
}

function getIntervalCustomSummaryLabel(mode = null) {
  return `${getIntervalCustomScaleDisplay(mode)} (${getIntervalCustomRootLabel()})`;
}

/** Intervall-Auswahl je Stufe (gemeinsam für Intervall-Übungen und „Intervalle treffen“), im eigenen Training je Richtung. */
function getIntervalPoolForLevel(lvl, mode = null) {
  if (lvl === 2) return ["P1", "M2", "M3", "P4"];
  if (lvl === 3) return ["P5", "M6", "M7", "P8"];
  if (lvl === 4) return ["P1", "M2", "M3", "P4", "P5", "M6", "M7", "P8"];
  if (lvl === 5) return getStandardIntervalKeys();
  if (lvl === 6) return ["P1", "m3", "P5", "P8"];
  if (lvl === 7) return ["P1", "M2", "m3", "P4"];
  if (lvl === 8) return ["P5", "m6", "m7", "P8"];
  if (lvl === 9) return ["P1", "M2", "m3", "P4", "P5", "m6", "m7", "P8"];
  if (lvl === 10) return getActiveIntervalCustomPool(mode);
  if (typeof INTERVAL_RANGE_LEVEL_POOLS === "object" && Object.prototype.hasOwnProperty.call(INTERVAL_RANGE_LEVEL_POOLS, lvl)) {
    return [...INTERVAL_RANGE_LEVEL_POOLS[lvl]];
  }
  return ["P1", "M3", "P5", "P8"];
}

/** Prüfungsstufen mit eigener Intervall-Auswahl (Hören und Spielen), sonst null. */
function getExamIntervalPool() {
  const pool = state.exam?.active ? state.exam.fixedIntervalPool : null;
  return Array.isArray(pool) && pool.length >= 2 ? [...pool] : null;
}

function generateIntervalExercise(rootMidi, intervalMode) {
  const lvl = parseInt(state.settings.intervalDifficulty, 10) || 1;
  const pool = limitAnswerPool(getExamIntervalPool() || getIntervalPoolForLevel(lvl, intervalMode));

  const chosenKey = pickTargetKeyWithSessionReview(intervalMode, pool, getLastTargetKeyForType(intervalMode));
  const targetDef = getLocalizedIntervalDef(chosenKey);

  const isMelodicUp = intervalMode === "interval-melodic";
  const isMelodicDown = intervalMode === "interval-melodic-down";
  const isMelodic = isMelodicUp || isMelodicDown;
  const isDrone = intervalMode === "interval-drone";
  const isExplorer = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  const playHarmonicAfter = Boolean(isMelodic && state.settings.intervalMelodicThenHarmonic && !isExplorer);

  let effectiveRootMidi = rootMidi;
  if (isMelodic) effectiveRootMidi = pickMelodicRootMidi(isMelodicDown, getMelodicRootMidis(isMelodicDown, getMelodicTaskRootStage(lvl)));
  else if (isDrone) effectiveRootMidi = pickMelodicRootMidi(false);
  let refLetter = null;
  if (lvl === 10 && (!state.exam?.active || state.exam?.useCustomIntervalRoot)) {
    const customRoot = String(state.settings.intervalCustomRoot ?? "random");
    if (/^(?:[0-9]|1[01])$/.test(customRoot)) {
      const baseMidi = MODES_ROOT_MIDI_BY_PC[Number(customRoot)] || 60;
      effectiveRootMidi = isMelodicDown && baseMidi < 64 ? baseMidi + 12 : baseMidi;
      refLetter = getIntervalCustomRootLetter(Number(customRoot)); // selbst gewählt: heißt wie in der Auswahl
    } else if (!isMelodic && !isDrone) {
      effectiveRootMidi = MODES_ROOT_MIDI_BY_PC[Math.floor(Math.random() * 12)];
    }
  }
  const directionSign = isMelodicDown ? -1 : 1;
  const targetMidi = effectiveRootMidi + directionSign * targetDef.semitones;

  const refNoteName = midiToNote(effectiveRootMidi);
  const targetNoteName = midiToNote(targetMidi);
  const padLowNoteName = midiToNote(effectiveRootMidi - 12);
  const padNotes = [padLowNoteName, refNoteName];

  refLetter ??= pickIntervalRootLetter(effectiveRootMidi, pool, directionSign);
  const targetLetter = getIntervalTargetLetter(chosenKey, effectiveRootMidi, refLetter, directionSign);
  const refDisplayNote = spellMidiOnLetter(effectiveRootMidi, refLetter, true);
  const targetDisplayNote = spellMidiOnLetter(targetMidi, targetLetter, true);

  let bars = [];
  let targetIdx = 0;

  if (isMelodic) {
    bars = [
      {
        symbol: refDisplayNote,
        label: isMelodicDown ? tr("Ausgangston (Hoch)", "Starting Note (High)") : tr("Ausgangston (Ton 1)", "Starting Note (Note 1)"),
        short: tr("Ausgangston", "Starting Note"),
        notes: [refNoteName],
        bass: null
      },
      {
        symbol: targetDisplayNote,
        label: targetDef.label,
        short: targetDef.short,
        notes: [targetNoteName],
        bass: null,
        key: chosenKey
      }
    ];
    targetIdx = 1;
  } else if (isDrone) {
    bars = [
      {
        symbol: refDisplayNote,
        label: tr("Grundton (Streicher-Fläche)", "Root (Strings Pad)"),
        short: tr("Streicher-Fläche", "Strings Pad"),
        notes: padNotes,
        bass: null
      },
      {
        symbol: targetDisplayNote,
        label: targetDef.label,
        short: targetDef.short,
        notes: [targetNoteName],
        bass: null,
        key: chosenKey
      }
    ];
    targetIdx = 1;
  } else {
    bars = [
      { symbol: `${refDisplayNote} + ${targetDisplayNote}`, label: targetDef.label, short: targetDef.short, notes: [refNoteName, targetNoteName], bass: null, key: chosenKey }
    ];
    targetIdx = 0;
  }

  state.currentExercise = {
    type: intervalMode,
    effectiveRootMidi: effectiveRootMidi,
    targetMidi: targetMidi,
    refLetter,
    targetLetter,
    isMelodic: isMelodic,
    isMelodicDown: isMelodicDown,
    playHarmonicAfter: playHarmonicAfter,
    isDrone: isDrone,
    padNotes: padNotes,
    keyName: `${tr("Ausgangston", "Starting note")} ${refDisplayNote.replace(/[0-9]/g, "")}`,
    targetIndex: targetIdx,
    targetItem: {
      ...targetDef,
      key: chosenKey,
      rootMidi: effectiveRootMidi,
      directionSign: directionSign,
      refNote: refNoteName,
      targetNote: targetNoteName,
      padNotes: padNotes,
      displayMain: bars[targetIdx].symbol,
      notes: [refNoteName, targetNoteName]
    },
    bars: bars,
    choices: pool,
    reviewScope: intervalMode,
    reviewKey: chosenKey
  };
}

// ---------- „… treffen“: Aufgaben zum Nachsingen (Auswertung per Mikrofon in js/sing-match.js) ----------
let lastSingMatchRootMidi = null;

function pickSingMatchRootMidi(minRoot, maxRoot) {
  let lo = Math.round(minRoot);
  let hi = Math.round(maxRoot);
  if (hi < lo) {
    const mid = Math.round((lo + hi) / 2);
    lo = mid;
    hi = mid;
  }
  const candidates = [];
  for (let m = lo; m <= hi; m++) {
    if (m !== lastSingMatchRootMidi) candidates.push(m);
  }
  const picked = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : lo;
  lastSingMatchRootMidi = picked;
  return picked;
}

function generateSingIntervalExercise() {
  const levels = SING_MATCH_MODE_CATALOG["sing-interval"].levels;
  const lvlRaw = parseInt(state.settings.singIntervalDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;
  const pool = getIntervalPoolForLevel(lvl);
  const dirSetting = state.settings.singIntervalDirection || "up";
  const isDown = dirSetting === "down" || (dirSetting === "mixed" && Math.random() < 0.5);
  const sign = isDown ? -1 : 1;

  const chosenKey = pickTargetKeyWithSessionReview("sing-interval", pool, getLastTargetKeyForType("sing-interval"));
  const def = getLocalizedIntervalDef(chosenKey);
  const semis = def.semitones;
  const [voiceLo, voiceHi] = getSingMatchVoiceSpan();
  const rootMidi = isDown
    ? pickSingMatchRootMidi(voiceLo + semis, voiceHi)
    : pickSingMatchRootMidi(voiceLo, voiceHi - semis);
  const targetMidi = rootMidi + sign * semis;

  const rootPc = ((rootMidi % 12) + 12) % 12;
  // Das Intervall steht wie bei „Intervalle spielen“ in der Aufgabe, der Ausgangston richtet sich nach ihm
  const refLetter = pickIntervalRootLetter(rootMidi, [chosenKey], sign);
  const targetLetter = getIntervalTargetLetter(chosenKey, rootMidi, refLetter, sign);
  const refDisplay = spellMidiOnLetter(rootMidi, refLetter, true);
  const targetDisplay = spellMidiOnLetter(targetMidi, targetLetter, true);
  const arrow = semis ? (isDown ? "↘" : "↗") : ""; // eine Prime hat keine Richtung
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "sing-interval",
    isSingMatch: true,
    rootMidi,
    targetMidi,
    directionSign: sign,
    keyName: `${tr("Ausgangston", "Starting note")} ${refDisplay.replace(/[0-9]/g, "")}`,
    targetIndex: 1,
    targetItem: {
      ...def,
      key: chosenKey,
      rootMidi,
      targetMidi,
      directionSign: sign,
      refNote: midiToNote(rootMidi),
      targetNote: midiToNote(targetMidi),
      displayMain: targetDisplay,
      notes: [midiToNote(rootMidi), midiToNote(targetMidi)]
    },
    bars: [
      { symbol: refDisplay, label: tr("Ausgangston", "Starting Note"), short: "♪", notes: [midiToNote(rootMidi)], bass: null },
      { symbol: targetDisplay, label: def.label, short: def.short, notes: [midiToNote(targetMidi)], bass: null, key: chosenKey }
    ],
    choices: pool,
    reviewScope: "sing-interval",
    reviewKey: chosenKey,
    singTask: {
      kind: "interval",
      refMidi: rootMidi,
      targetMidi,
      refLetter,
      targetLetter,
      taskMain: `${def.short} ${arrow}`.trim(),
      taskLabel: def.label
    }
  };
}

// ---------- Phase-2 MIDI-Spielübungen ----------

let _lastMidiPlayKey = null;

/** Tonname in den Spielübungen, international mit ♯/♭ wie auf der Bildschirm-Klaviatur. */
function spellMidiPlayNote(midi, letterIdx, withOctave = true) {
  return withAccidentalSigns(spellMidiOnLetter(midi, letterIdx, withOctave));
}

/** Stammbuchstabe je Tonklasse einer Spielaufgabe, damit gespielte Töne genauso heißen wie in der Lösung. */
function getMidiTaskNoteLetters(midis, letters) {
  return Object.fromEntries(midis.map((midi, i) => [normalizePitchClass(midi), letters[i]]));
}

function generateMidiIntervalExercise() {
  const levels = MIDI_PLAY_MODE_CATALOG["midi-interval"].levels;
  const lvlRaw = parseInt(state.settings.midiIntervalDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;
  const pool = getExamIntervalPool() || getIntervalPoolForLevel(lvl);
  const dirSetting = state.settings.midiIntervalDirection || "up";
  const isDown = dirSetting === "down" || (dirSetting === "mixed" && Math.random() < 0.5);
  const sign = isDown ? -1 : 1;

  const chosenKey = pickTargetKeyWithSessionReview("midi-interval", pool, getLastTargetKeyForType("midi-interval"));
  const def = getLocalizedIntervalDef(chosenKey);
  const semis = def.semitones;
  // Bequemer Klavier-Mittelbereich: C3 (48) bis G5 (79)
  const lo = isDown ? 52 + semis : 52;
  const hi = isDown ? 74 : 74 - semis;
  const rootMidi = lo + Math.floor(Math.random() * Math.max(1, hi - lo + 1));
  const targetMidi = rootMidi + sign * semis;
  const rootPc = ((rootMidi % 12) + 12) % 12;
  // Das Intervall steht in der Aufgabe, der Ausgangston darf sich deshalb nach ihm richten (Fis–Ais, aber Ges–F)
  const rootLetter = pickIntervalRootLetter(rootMidi, [chosenKey], sign);
  const targetLetter = getIntervalTargetLetter(chosenKey, rootMidi, rootLetter, sign);
  const refDisplay = spellMidiPlayNote(rootMidi, rootLetter);
  const targetDisplay = spellMidiPlayNote(targetMidi, targetLetter);
  const arrow = semis ? (isDown ? "↘" : "↗") : ""; // eine Prime hat keine Richtung
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "midi-interval",
    isMidiPlay: true,
    level: lvl,
    rootMidi,
    targetMidi,
    directionSign: sign,
    keyName: `${tr("Ausgangston", "Starting note")} ${refDisplay}`,
    targetIndex: 1,
    targetItem: {
      ...def,
      key: chosenKey,
      rootMidi,
      targetMidi,
      refNote: midiToNote(rootMidi),
      targetNote: midiToNote(targetMidi),
      displayMain: targetDisplay,
      notes: [midiToNote(rootMidi), midiToNote(targetMidi)]
    },
    bars: [
      { symbol: refDisplay, label: tr("Ausgangston", "Starting Note"), short: "♪", notes: [midiToNote(rootMidi)], bass: null },
      { symbol: `${def.short} ${arrow}`.trim(), label: def.label, short: def.short, notes: [midiToNote(targetMidi)], bass: null, key: chosenKey }
    ],
    choices: pool,
    reviewScope: "midi-interval",
    reviewKey: chosenKey,
    midiTask: {
      kind: "interval",
      rootMidi,
      targetMidi,
      directionSign: sign,
      directionArrow: arrow,
      rootLabel: refDisplay,
      targetLabel: targetDisplay,
      noteLetters: getMidiTaskNoteLetters([rootMidi, targetMidi], [rootLetter, targetLetter]),
      intervalKey: chosenKey,
      intervalName: def.label,
      intervalShort: def.short
    }
  };
}

const MIDI_CHORD_DEFINITIONS = {
  maj:  { intervals: [0, 4, 7],     suffix: "",     labelDe: "Dur",          labelEn: "Major" },
  min:  { intervals: [0, 3, 7],     suffix: "m",    labelDe: "Moll",         labelEn: "Minor" },
  dim:  { intervals: [0, 3, 6],     suffix: "°",    labelDe: "Vermindert",   labelEn: "Diminished" },
  aug:  { intervals: [0, 4, 8],     suffix: "+",    labelDe: "Übermäßig",    labelEn: "Augmented" },
  maj7: { intervals: [0, 4, 7, 11], suffix: "maj7", labelDe: "Major 7",      labelEn: "Major 7" },
  dom7: { intervals: [0, 4, 7, 10], suffix: "7",    labelDe: "Dominant 7",   labelEn: "Dominant 7" },
  min7: { intervals: [0, 3, 7, 10], suffix: "m7",   labelDe: "Moll 7",       labelEn: "Minor 7" },
  m7b5: { intervals: [0, 3, 6, 10], suffix: "ø7",   labelDe: "Halbverm. 7",  labelEn: "Half-dim. 7" }
};

function generateMidiChordExercise() {
  const levels = MIDI_PLAY_MODE_CATALOG["midi-chord"].levels;
  const lvlRaw = parseInt(state.settings.midiChordDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;

  const easyRoots = [0, 2, 4, 5, 7, 9, 10]; // C, D, E, F, G, A, B/Bb
  const allRoots = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  let qualities = ["maj", "min"];
  let roots = easyRoots;
  let allowInversions = false;
  if (lvl === 2) {
    qualities = ["maj", "min", "dim", "aug"];
    roots = allRoots;
  } else if (lvl === 3) {
    qualities = ["maj", "min"];
    roots = easyRoots;
    allowInversions = true;
  } else if (lvl === 4) {
    qualities = ["maj7", "dom7", "min7", "m7b5"];
    roots = allRoots;
  }

  let rootPc = roots[Math.floor(Math.random() * roots.length)];
  let qKey = qualities[Math.floor(Math.random() * qualities.length)];
  let inversion = allowInversions ? Math.floor(Math.random() * 3) : 0;
  let comboKey = `${rootPc}_${qKey}_${inversion}`;
  for (let tries = 0; tries < 6 && comboKey === _lastMidiPlayKey; tries++) {
    rootPc = roots[Math.floor(Math.random() * roots.length)];
    qKey = qualities[Math.floor(Math.random() * qualities.length)];
    inversion = allowInversions ? Math.floor(Math.random() * 3) : 0;
    comboKey = `${rootPc}_${qKey}_${inversion}`;
  }
  _lastMidiPlayKey = comboKey;

  const qDef = MIDI_CHORD_DEFINITIONS[qKey] || MIDI_CHORD_DEFINITIONS.maj;
  const rootMidi = 60 + rootPc - (rootPc >= 8 ? 12 : 0); // G3 (55) bis G4 (67)
  let midis = qDef.intervals.map(semi => rootMidi + semi);
  for (let inv = 0; inv < inversion; inv++) {
    midis[0] += 12;
    midis.sort((a, b) => a - b);
  }

  // Terzschichtung: Terz, Quinte und Septime stehen je zwei Stammtöne höher, auch in Umkehrungen
  const rootLetter = pickRootLetterForTones(rootMidi, qDef.intervals, [1, 3, 5, 7]);
  const letterOf = midi => normalizeLetter(rootLetter + 2 * qDef.intervals.indexOf(normalizePitchClass(midi - rootMidi)));
  const nameOf = midi => spellMidiPlayNote(midi, letterOf(midi), false);
  const rootName = nameOf(rootMidi);
  const bassMidi = midis[0];
  const bassPc = ((bassMidi % 12) + 12) % 12;
  const bassName = nameOf(bassMidi);
  const chordSym = `${rootName}${qDef.suffix}`;
  const invLabels = [
    tr("Grundstellung", "Root Position"),
    tr("1. Umkehrung", "1st Inversion"),
    tr("2. Umkehrung", "2nd Inversion")
  ];
  const invLabel = allowInversions ? invLabels[inversion] : "";
  const chordLabel = allowInversions && inversion > 0 ? `${chordSym}/${bassName}` : chordSym;
  const toneNamesDisplay = midis.map(nameOf).join(" – ");
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "midi-chord",
    isMidiPlay: true,
    level: lvl,
    rootMidi: bassMidi,
    keyName: chordLabel,
    targetIndex: 0,
    targetItem: {
      key: comboKey,
      label: `${rootName}-${tr(qDef.labelDe, qDef.labelEn)}`,
      displayMain: chordLabel,
      notes: midis.map(m => midiToNote(m))
    },
    bars: [
      { symbol: chordLabel, label: invLabel || tr(qDef.labelDe, qDef.labelEn), short: chordSym, notes: midis.map(m => midiToNote(m)), bass: null, key: comboKey }
    ],
    choices: [],
    reviewScope: "midi-chord",
    reviewKey: qKey,
    midiTask: {
      kind: "chord",
      rootMidi: bassMidi,
      targetMidis: midis,
      qualityKey: qKey,
      chordLabel,
      inversion,
      inversionLabel: invLabel,
      inversionDesc: allowInversions ? `${invLabel} (${tr("Bass", "Bass")}: ${bassName})` : "",
      requireBassPc: allowInversions ? bassPc : null,
      expectedBassName: bassName,
      toneNamesDisplay,
      noteLetters: getMidiTaskNoteLetters(midis, midis.map(letterOf))
    }
  };
}

const MIDI_EXTRA_SCALES = {
  mel_minor:  { intervals: [0, 2, 3, 5, 7, 9, 11, 12], labelDe: "Melodisch Moll",  labelEn: "Melodic Minor" },
  pent_major: { intervals: [0, 2, 4, 7, 9, 12],        degrees: [1, 2, 3, 5, 6, 8], labelDe: "Dur-Pentatonik",  labelEn: "Major Pentatonic" },
  pent_minor: { intervals: [0, 3, 5, 7, 10, 12],       degrees: [1, 3, 4, 5, 7, 8], labelDe: "Moll-Pentatonik", labelEn: "Minor Pentatonic" }
};

function generateMidiScaleExercise() {
  const levels = MIDI_PLAY_MODE_CATALOG["midi-scale"].levels;
  const lvlRaw = parseInt(state.settings.midiScaleDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;

  let scalePool = ["ionian", "aeolian"];
  let roots = [0, 2, 4, 5, 7, 9]; // C, D, E, F, G, A
  if (lvl === 2) {
    scalePool = ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"];
    roots = [0, 2, 4, 5, 7, 9];
  } else if (lvl === 3) {
    scalePool = ["ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian", "harm_minor", "mel_minor", "pent_major", "pent_minor"];
    roots = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  }

  let scaleKey = scalePool[Math.floor(Math.random() * scalePool.length)];
  let rootPc = roots[Math.floor(Math.random() * roots.length)];
  let comboKey = `scale_${rootPc}_${scaleKey}`;
  for (let tries = 0; tries < 6 && comboKey === _lastMidiPlayKey; tries++) {
    scaleKey = scalePool[Math.floor(Math.random() * scalePool.length)];
    rootPc = roots[Math.floor(Math.random() * roots.length)];
    comboKey = `scale_${rootPc}_${scaleKey}`;
  }
  _lastMidiPlayKey = comboKey;

  const extra = MIDI_EXTRA_SCALES[scaleKey];
  const modeDef = extra ? null : (getLocalizedModeDef(scaleKey) || getLocalizedModeDef("ionian"));
  const intervals = extra ? [...extra.intervals] : [...modeDef.intervals];
  // baseRoman: Name ohne angehängte Stufe („Lydisch“ statt „Lydisch (4)“). Harmonisch Moll hat dort nur eine Abkürzung
  const scaleName = extra ? tr(extra.labelDe, extra.labelEn)
    : scaleKey === "harm_minor" ? tr("Harmonisch Moll", "Harmonic Minor")
    : (modeDef.baseRoman || modeDef.roman || modeDef.short || scaleKey);

  const rootMidi = 60 + rootPc - (rootPc >= 9 ? 12 : 0); // A3 (57) bis G#4 (68)
  // Jeder Schritt ein neuer Stammton. Harmonisch und melodisch Moll heißen wie ihre Tonart: gis-Moll (5 ♯), nicht as-Moll (7 ♭)
  const degrees = extra?.degrees || [1, 2, 3, 4, 5, 6, 7, 8];
  const keyIntervals = ["harm_minor", "mel_minor"].includes(scaleKey) ? MODES_TRAINING_DATA.aeolian.intervals : intervals;
  const rootLetter = pickRootLetterForTones(rootMidi, keyIntervals, degrees);
  const rootName = spellMidiPlayNote(rootMidi, rootLetter, false);
  const scaleMidis = intervals.map(semi => rootMidi + semi);
  const scaleLetters = scaleMidis.map((_, i) => normalizeLetter(rootLetter + degrees[i] - 1));
  const scaleNoteNames = scaleMidis.map((m, i) => spellMidiPlayNote(m, scaleLetters[i], false));
  const scaleTitle = formatScaleTitle(rootName, scaleName);
  state.currentKey = WARMUP_KEY_CODES_BY_PC[rootPc] || "C";

  state.currentExercise = {
    type: "midi-scale",
    isMidiPlay: true,
    level: lvl,
    rootMidi,
    keyName: scaleTitle,
    targetIndex: 0,
    targetItem: {
      key: comboKey,
      label: scaleTitle,
      displayMain: scaleTitle,
      notes: scaleMidis.map(m => midiToNote(m))
    },
    bars: [
      { symbol: scaleTitle, label: tr("Tonleiter aufwärts", "Ascending Scale"), short: scaleName, notes: scaleMidis.map(m => midiToNote(m)), bass: null, key: comboKey }
    ],
    choices: [],
    reviewScope: "midi-scale",
    reviewKey: scaleKey,
    midiTask: {
      kind: "scale",
      rootMidi,
      rootPc,
      rootName,
      scaleKey,
      scaleName,
      scaleTitle,
      scaleIntervals: intervals,
      scaleMidis,
      scaleNoteNames,
      noteLetters: getMidiTaskNoteLetters(scaleMidis, scaleLetters),
      currentStep: 0,
      anchorMidi: null
    }
  };
}

// Stufen für „Stufen treffen“: Tonvorrat & Tongeschlecht
const SING_DEGREE_LEVELS = {
  1: { tonality: "major", keys: ["Do_low", "Mi", "Sol"] },
  2: { tonality: "major", keys: ["Do_low", "Re", "Mi", "Fa"] },
  3: { tonality: "major", keys: ["Sol", "La", "Ti", "Do_high"] },
  4: { tonality: "major", keys: null },
  5: { tonality: "minor", keys: null },
  6: { tonality: "minor", scale: "harmonic-minor", keys: null }
};

function getSingDegreeLevelConfig(level = state?.settings?.singDegreeDifficulty) {
  const lvl = parseInt(level, 10);
  return SING_DEGREE_LEVELS[lvl] || SING_DEGREE_LEVELS[1];
}

function getSingDegreeStepLabel(step, tonality) {
  return getSolfegeDisplayLabel(step?.syllable || "Do", tonality);
}

function generateSingDegreeExercise() {
  const cfg = getSingDegreeLevelConfig(getExerciseModeCurrentLevel("sing-degree"));
  const tonality = cfg.tonality;
  const steps = getSolfegeScaleSteps(tonality, cfg.scale);
  const activeSteps = cfg.keys ? steps.filter(st => cfg.keys.includes(st.key)) : steps;
  const activeKeys = activeSteps.map(st => st.key);
  const reviewScope = cfg.scale ? `sing-degree-${cfg.scale}` : tonality === "minor" ? "sing-degree-minor" : "sing-degree";
  const chosenKey = pickTargetKeyWithSessionReview(reviewScope, activeKeys, getLastTargetKeyForType("sing-degree"));
  const step = activeSteps.find(st => st.key === chosenKey) || activeSteps[0];

  // Tonika passend zur Stimmlage: Do bis obere Do muss bequem singbar sein; pro Sitzung gleiche Tonart
  const [voiceLo, voiceHi] = getSingMatchVoiceSpan();
  const maxTonic = Math.max(voiceLo, voiceHi - 12);
  let tonicMidi = Number(state.singDegreeSessionTonic);
  if (!Number.isFinite(tonicMidi) || tonicMidi < voiceLo || tonicMidi > maxTonic || state.singDegreeSessionTonality !== tonality) {
    tonicMidi = pickSingMatchRootMidi(voiceLo, maxTonic);
    state.singDegreeSessionTonic = tonicMidi;
    state.singDegreeSessionTonality = tonality;
  }
  const targetMidi = tonicMidi + step.semitones;
  const keyInfo = getWarmupKeyNameFromMidi(tonicMidi, tonality);
  state.currentKey = keyInfo.keyCode;

  // Kadenz-Lage für die Akkorde (mittlere Lage, unabhängig von der Stimmlage)
  const tonicPc = ((tonicMidi % 12) + 12) % 12;
  const cadenceRootMidi = 55 + ((tonicPc - 55 % 12 + 12) % 12);
  const degreeKeys = tonality === "minor" ? ["i", "iv", "V", "i"] : ["I", "IV", "V", "I"];
  const cadenceChords = degreeKeys.map(dk => {
    const n = buildChordNotes(cadenceRootMidi, HARMONIC_DATA.degrees[dk]);
    return { notes: n.chordNotes, bass: n.bassNote };
  });
  const stepLabel = getSingDegreeStepLabel(step, tonality);

  state.currentExercise = {
    type: "sing-degree",
    isSingMatch: true,
    rootMidi: tonicMidi,
    targetMidi,
    scale: cfg.scale,
    tonality,
    keyCode: keyInfo.keyCode,
    keyName: keyInfo.keyName,
    targetIndex: 1,
    cadenceChords,
    targetItem: {
      ...step,
      label: getLocalizedSolfegeStepLabel(step.key, step.label),
      key: step.key,
      midi: targetMidi,
      targetMidi,
      refNote: midiToNote(tonicMidi),
      targetNote: midiToNote(targetMidi),
      displayMain: stepLabel
    },
    bars: [
      { symbol: keyInfo.keyName, label: tr("Tonart", "Key"), short: `${getSolfegeDisplayLabel("Do", tonality)} = ${midiToGermanNote(tonicMidi, keyInfo.preferFlat).replace(/[0-9]/g, "")}`, notes: [midiToNote(tonicMidi)], bass: null },
      { symbol: stepLabel, label: getLocalizedSolfegeStepLabel(step.key, step.label), short: stepLabel, notes: [midiToNote(targetMidi)], bass: null, key: step.key }
    ],
    choices: activeKeys,
    reviewScope,
    reviewKey: step.key,
    singTask: {
      kind: "degree",
      refMidi: tonicMidi,
      targetMidi,
      preferFlat: keyInfo.preferFlat,
      taskMain: stepLabel,
      taskLabel: getLocalizedSolfegeStepLabel(step.key, step.label),
      scaleSteps: steps
    }
  };
}

function generateChordExercise(rootMidi, chordMode = "interval-chords") {
  const lvl = state.settings.chordDifficulty || 1;
  const pool = limitAnswerPool(CHORD_LEVEL_POOLS[lvl] || CHORD_LEVEL_POOLS[1]);
  const chosenKey = pickTargetKeyWithSessionReview(chordMode, pool, getLastTargetKeyForType(chordMode));
  const targetDef = getLocalizedChordDef(chosenKey);
  // Stufe 5: vierstimmig in enger Lage (Dreiklänge mit Grundton-Verdopplung), sonst wie bisher
  const voicing = getChordQualityVoicing(chosenKey, lvl);

  const chordNotes = voicing.offsets.map(s => midiToNote(rootMidi + s));
  const refNoteName = midiToNote(rootMidi);
  const notesDisplay = formatChordGermanNotes(rootMidi, voicing.offsets, state.currentKey, voicing.degrees);
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(state.currentKey)).replace(/[0-9]/g, "");

  const bars = [
    {
      symbol: notesDisplay,
      label: targetDef.label,
      short: targetDef.short,
      notes: chordNotes,
      bass: null,
      key: chosenKey
    }
  ];

  state.currentExercise = {
    type: chordMode,
    offsets: voicing.offsets,
    toneDegrees: voicing.degrees,
    chordLevel: lvl,
    rootKey: state.currentKey,
    keyName: `${getChordRootLabel()} ${rootDisplay}`,
    targetIndex: 0,
    targetItem: {
      ...targetDef,
      key: chosenKey,
      rootMidi: rootMidi,
      refNote: refNoteName,
      targetNote: chordNotes[1] || refNoteName,
      displayMain: notesDisplay,
      notes: chordNotes
    },
    bars: bars,
    choices: pool,
    reviewScope: chordMode,
    reviewKey: chosenKey
  };
}

function generateChordInversionExercise(rootMidi) {
  const lvl = state.settings.chordInversionDifficulty || 1;
  const cfg = CHORD_INVERSION_LEVELS[lvl] || CHORD_INVERSION_LEVELS[1];
  const chordKey = cfg.chordKeys[Math.floor(Math.random() * cfg.chordKeys.length)];
  const choices = limitAnswerPool(cfg.choices);
  const chosenInvKey = pickTargetKeyWithSessionReview("chord-inversions", choices, getLastTargetKeyForType("chord-inversions"));
  const invDef = getLocalizedChordInversionDef(chosenInvKey);
  const chordDef = getLocalizedChordDef(chordKey);
  // Stufen 5/6: vierstimmig in enger bzw. weiter Lage, sonst dreistimmig eng wie bisher
  const spacing = cfg.voicing || "triad";
  const invData = buildChordVoicingForSpacing(rootMidi, chordKey, invDef.stepIndex, spacing, state.currentKey);
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(state.currentKey)).replace(/[0-9]/g, "");
  const solvedShort = `${invData.slashTitle} • ${invDef.short}`;
  const fullLabel = `${invDef.label} • ${invData.slashTitle} (${chordDef.short})`;

  const bars = [
    {
      symbol: invData.noteDisplay,
      label: fullLabel,
      short: solvedShort,
      notes: invData.notes,
      bass: null,
      key: chosenInvKey
    }
  ];

  state.currentExercise = {
    type: "chord-inversions",
    chordKey: chordKey,
    inversionLevel: lvl,
    voicing: spacing,
    rootKey: state.currentKey,
    keyName: `${getChordRootLabel()} ${rootDisplay}`,
    targetIndex: 0,
    targetItem: {
      ...invDef,
      label: fullLabel,
      key: chosenInvKey,
      chordKey: chordKey,
      rootMidi: rootMidi,
      bassMidi: invData.bassMidi,
      bassNote: invData.bassNote,
      refNote: midiToNote(rootMidi),
      displayMain: invData.noteDisplay,
      slashTitle: invData.slashTitle,
      notes: invData.notes,
      midis: invData.midis,
      toneDegrees: invData.degrees
    },
    bars: bars,
    choices,
    reviewScope: "chord-inversions",
    reviewKey: chosenInvKey
  };
}

/** Lokalisierte Texte einer „Typ + Stellung“-Aufgabe (auch für den Sprachwechsel). */
function buildChordTypeInversionTexts(key, rootMidi, rootKey, midis, bassMidi, degrees) {
  const item = getChordTypeInversionChoiceItem(key);
  if (!item) return null;
  const noteDisplay = formatChordMidiNoteList(midis, rootMidi, rootKey, degrees).join(" · ");
  const slashTitle = formatInversionChordTitle(rootMidi, rootKey, item.chordKey, bassMidi, item.stepIndex);
  return {
    item,
    noteDisplay,
    slashTitle,
    solvedShort: `${slashTitle} • ${item.short}`,
    fullLabel: `${item.typeShort} · ${item.inversionLabel}`
  };
}

/**
 * „Akkordtyp + Stellung“: Gefragt sind beide Merkmale zugleich (z. B. „Moll, 1. Umkehrung“).
 * Der Antwortschlüssel verbindet beide Teile („min|inv1“), damit Sitzungs-Gedächtnis, Schwächen-
 * Gewichte, Verwechslungen und Prüfungs-Rückschau unverändert mit einem Schlüssel arbeiten.
 */
function generateChordTypeInversionExercise(rootMidi) {
  const lvl = getExerciseModeCurrentLevel("chord-type-inversion");
  const cfg = CHORD_TYPE_INVERSION_LEVELS[lvl] || CHORD_TYPE_INVERSION_LEVELS[1];
  const chosenKey = pickTargetKeyWithSessionReview("chord-type-inversion", [...cfg.choices], getLastTargetKeyForType("chord-type-inversion"));
  const parsed = parseChordTypeInversionKey(chosenKey) || parseChordTypeInversionKey(cfg.choices[0]);
  const spacing = cfg.voicings[Math.floor(Math.random() * cfg.voicings.length)] || "triad";
  const voicing = buildChordVoicingForSpacing(rootMidi, parsed.chordKey, parsed.stepIndex, spacing, state.currentKey);
  const texts = buildChordTypeInversionTexts(chosenKey, rootMidi, state.currentKey, voicing.midis, voicing.bassMidi, voicing.degrees);
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(state.currentKey)).replace(/[0-9]/g, "");

  state.currentExercise = {
    type: "chord-type-inversion",
    level: lvl,
    chordKey: parsed.chordKey,
    inversionStep: parsed.stepIndex,
    voicing: voicing.spacing || spacing,
    rootKey: state.currentKey,
    keyName: `${getChordRootLabel()} ${rootDisplay}`,
    targetIndex: 0,
    targetItem: {
      ...texts.item,
      key: chosenKey,
      symbol: texts.slashTitle,
      label: texts.fullLabel,
      rootMidi,
      bassMidi: voicing.bassMidi,
      bassNote: voicing.bassNote,
      refNote: midiToNote(rootMidi),
      displayMain: texts.noteDisplay,
      slashTitle: texts.slashTitle,
      notes: voicing.notes,
      midis: voicing.midis,
      toneDegrees: voicing.degrees
    },
    bars: [
      {
        symbol: texts.noteDisplay,
        label: texts.fullLabel,
        short: texts.solvedShort,
        notes: voicing.notes,
        bass: null,
        key: chosenKey
      }
    ],
    choices: [...cfg.choices],
    typeChoices: [...cfg.chordKeys],
    inversionChoices: [...cfg.inversionKeys],
    reviewScope: "chord-type-inversion",
    reviewKey: chosenKey
  };
}

function generateRhythmMeterExercise() {
  const lvl = state.settings.rhythmMeterDifficulty || 1;
  const pool = limitAnswerPool(RHYTHM_METER_LEVELS[lvl] || RHYTHM_METER_LEVELS[1]);
  const chosenKey = pickTargetKeyWithSessionReview("rhythm-meter", pool, getLastTargetKeyForType("rhythm-meter"));
  const targetDef = getLocalizedRhythmMeter(chosenKey) || getLocalizedRhythmMeter("4/4");

  const bars = [
    { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey },
    { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }
  ];

  state.currentExercise = {
    type: "rhythm-meter",
    level: lvl,
    keyName: tr("Metrum", "Meter"),
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
    bars: bars,
    choices: pool,
    reviewScope: "rhythm-meter",
    reviewKey: chosenKey
  };
}

// Produktion: wie bei den Modi nie zweimal dasselbe Band hintereinander, verwechselte Bänder kommen gezielt wieder
function pickProdChoiceWithSessionReview(exType, choices) {
  const prevKey = state.currentExercise?.type === exType ? state.currentExercise.targetItem?.key : null;
  const candidates = choices.length > 1 && !isAnswerSelectionDraw() ? choices.filter(k => k !== prevKey) : choices;
  const reviewKey = pickSessionReviewKey(exType, choices, prevKey);
  const freeCandidates = filterCoolingSessionReviewKeys(exType, candidates, prevKey);
  return reviewKey ?? (pickWeightedReviewItem(exType, freeCandidates) || choices[0]);
}

function generateProdToneExercise() {
  const lvl = state.settings.prodToneDifficulty || 1;
  const cfg = PROD_TONE_LEVELS[lvl] || PROD_TONE_LEVELS[1];
  const choices = limitAnswerPool(cfg.choices);
  const chosenKey = pickProdChoiceWithSessionReview("prod-tone", choices);
  const targetDef = getLocalizedProdFreq(chosenKey) || getLocalizedProdFreq("1000");

  state.currentExercise = {
    type: "prod-tone",
    level: lvl,
    levelLabel: getLocalizedProdLevelLabel("tone", lvl),
    keyName: tr("Sinuston", "Sine Wave"),
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
    bars: [
      { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }
    ],
    choices,
    reviewScope: "prod-tone",
    reviewKey: chosenKey
  };
}

function formatEqParamsLabel(boostDb, q) {
  const commaLabel = `+${String(boostDb).replace(".", ",")} dB • Q ${String(q).replace(".", ",")}`;
  return tr(commaLabel, `+${boostDb} dB • Q ${q}`, { fr: commaLabel, es: commaLabel, it: commaLabel, da: commaLabel, no: commaLabel, pl: commaLabel, cs: commaLabel, tr: commaLabel, uk: commaLabel, ur: `+${boostDb} dB • Q ${q}`, ar: `+${boostDb} dB • Q ${q}`, sv: `+${boostDb} dB • Q ${q}`, el: commaLabel, fi: commaLabel, pt: commaLabel, ja: `+${boostDb} dB • Q ${q}`, ko: `+${boostDb} dB • Q ${q}`, hu: commaLabel });
}

function generateProdEqNoiseExercise() {
  const lvl = state.settings.prodEqNoiseDifficulty || 1;
  const cfg = PROD_EQ_NOISE_LEVELS[lvl] || PROD_EQ_NOISE_LEVELS[1];
  const choices = limitAnswerPool(cfg.choices);
  const chosenKey = pickProdChoiceWithSessionReview("prod-eq-noise", choices);
  const targetDef = getLocalizedProdFreq(chosenKey) || getLocalizedProdFreq("1000");

  state.currentExercise = {
    type: "prod-eq-noise",
    level: lvl,
    levelLabel: getLocalizedProdLevelLabel("eq", lvl),
    boostDb: cfg.boostDb,
    q: cfg.q,
    noiseBypassed: false,
    keyName: formatEqParamsLabel(cfg.boostDb, cfg.q),
    targetIndex: 1,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
    bars: [
      { symbol: tr("Neutral", "Neutral"), short: tr("ohne EQ", "no EQ"), label: tr("Tippen für neutrales Rauschen", "Tap for neutral noise"), key: "ref" },
      { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }
    ],
    choices,
    reviewScope: "prod-eq-noise",
    reviewKey: chosenKey
  };
}

// ---------- Tonleitern & Modi: wählbarer Grundton ----------
// Tonklasse → Grundton-MIDI im bequemen Mittelregister (G3 … F#4)
const MODES_ROOT_MIDI_BY_PC = [60, 61, 62, 63, 64, 65, 66, 55, 56, 57, 58, 59];
const MODES_ROOT_FLAT_MIDIS = new Set([56, 58, 61, 63]); // As, B(b), Des, Es mit b schreiben
const MODES_ROOT_LEGACY_POOL = [55, 57, 58, 60, 62, 63, 64, 65]; // „Automatisch“ auf Stufen mit Zufallsgrundton

function getModesRootSetting() {
  if (state.exam?.active) return "auto"; // Prüfungen bleiben bei den Vorgaben der Stufe
  const v = String(state.settings.modesRoot ?? "auto");
  return v === "random" || /^(?:[0-9]|1[01])$/.test(v) ? v : "auto";
}

function resolveModesRootMidi(levelCfg) {
  const setting = getModesRootSetting();
  if (setting === "random") {
    return MODES_ROOT_MIDI_BY_PC[Math.floor(Math.random() * 12)];
  }
  if (setting !== "auto") return MODES_ROOT_MIDI_BY_PC[Number(setting)];
  return levelCfg?.randomRoot
    ? MODES_ROOT_LEGACY_POOL[Math.floor(Math.random() * MODES_ROOT_LEGACY_POOL.length)]
    : 60;
}

/** Anzeigename des Grundtons gemäß Notations-Einstellung (z. B. „Es“/„Eb“, „H“/„B“). */
function getModesRootDisplayName(rootMidi) {
  return midiToGermanNote(rootMidi, MODES_ROOT_FLAT_MIDIS.has(rootMidi)).replace(/-?\d+$/, "");
}

function getModesRootSettingLabel(setting = getModesRootSetting()) {
  if (setting === "random") return tr("Zufall", "Random");
  if (setting === "auto") return tr("Automatisch", "Automatic", { fr: "Automatique", es: "Automático", it: "Automatico", nl: "Automatisch", da: "Automatisk", no: "Automatisk", pl: "Automatycznie", cs: "Automaticky", tr: "Otomatik", uk: "Автоматично", ur: "خودکار", ar: "تلقائي", sv: "Automatiskt", el: "Αυτόματα", fi: "Automaattinen", pt: "Automático", ja: "自動", ko: "자동", hu: "Automatikus" });
  return getModesRootDisplayName(MODES_ROOT_MIDI_BY_PC[Number(setting)]);
}

// ---------- Akkordübungen: wählbarer Grundton ----------
// Tonklasse → Tonart-Schlüssel aus HARMONIC_DATA.roots (Lage & Schreibweise wie in den Prüfungen)
const CHORD_ROOT_KEY_BY_PC = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
const CHORD_ROOT_AUTO_MODES = Object.freeze(["chord-arp-up", "chord-arp-down", "interval-chords"]);
const MELODIC_ROOT_AUTO_MODES = Object.freeze(["interval-melodic", "interval-melodic-down"]);
// Grundton der Akkorde und Ausgangston der melodischen Intervalle beginnen bei C und wechseln erst mit etwas Übung
const AUTO_ROOT_ONLY_C_TASKS = 5;     // so viele gelöste Aufgaben bleibt es bei C
const AUTO_ROOT_NEAR_TASKS = 10;      // so viele danach wechselt es zwischen C, F und G
const AUTO_ROOT_NEAR_KEYS = Object.freeze(["C", "F", "G"]);
const AUTO_ROOT_STAGE_ONLY_C = 0;
const AUTO_ROOT_STAGE_NEAR = 1;
const AUTO_ROOT_STAGE_ALL = 2;
const ROOT_CHANGE_TOAST_MS = 7000;
const ROOT_CHANGE_READ_MS = 2500;

function isChordRootSelectableMode(mode) {
  return CHORD_ROOT_MODES.includes(mode);
}

function getChordRootSetting() {
  const v = String(state.settings.chordRoot ?? "0");
  return v === "random" || v === CHORD_ROOT_FIXED_C || /^(?:[0-9]|1[01])$/.test(v) ? v : "0";
}

/** Akkorde aufwärts, abwärts und gleichzeitig: Der Standard heißt dort „Automatisch“, der Grundton beginnt bei C und wechselt dann. */
function isChordRootAutoMode(mode = state.settings.mode) {
  return CHORD_ROOT_AUTO_MODES.includes(mode);
}

/**
 * Wie weit der Ton schon wechselt, nach den bisher gelösten Aufgaben (die am weitesten geübte Stufe dieser Übungen zählt):
 * erst nur C, dann C, F und G, danach alle. Wer eine Stufe schon kann oder im Kurztest prüft, hört gleich alle.
 */
function getAutoRootStage(modes) {
  const nodeKeys = modes.flatMap(mode => EXERCISE_MODE_REGISTRY[mode].levels.map(level => `${mode}:${level}`));
  if (isPathCheckActive() || nodeKeys.some(key => isPathCheckPassed(key) || getPracticeNodeStatus(key) === "mastered")) return AUTO_ROOT_STAGE_ALL;
  const solved = Math.max(...nodeKeys.map(key => getPracticeNodeStats(key)?.solved || 0));
  if (solved < AUTO_ROOT_ONLY_C_TASKS) return AUTO_ROOT_STAGE_ONLY_C;
  return solved < AUTO_ROOT_ONLY_C_TASKS + AUTO_ROOT_NEAR_TASKS ? AUTO_ROOT_STAGE_NEAR : AUTO_ROOT_STAGE_ALL;
}

function getChordAutoRootKeys() {
  const stage = getAutoRootStage(CHORD_ROOT_AUTO_MODES);
  if (stage === AUTO_ROOT_STAGE_ONLY_C) return ["C"];
  return stage === AUTO_ROOT_STAGE_NEAR ? [...AUTO_ROOT_NEAR_KEYS] : Object.keys(HARMONIC_DATA.roots);
}

function getMelodicRootStage() {
  return getAutoRootStage(MELODIC_ROOT_AUTO_MODES);
}

/** Prüfungen und das eigene Training (Stufe 10, dort ist „Zufall“ gewählt) nutzen von Anfang an alle Ausgangstöne */
function getMelodicTaskRootStage(level) {
  if (state.exam?.active || level === 10) return AUTO_ROOT_STAGE_ALL;
  const stage = getMelodicRootStage();
  const canChange = stage !== AUTO_ROOT_STAGE_ONLY_C && (state.profile?.intervalRootChangeSeen || isPathCheckActive() || canAnnounceRootChange());
  return canChange ? stage : AUTO_ROOT_STAGE_ONLY_C;
}

/** Solange der wechselnde Grundton eingeführt wird, bleibt auch die Hörhilfe bei C, F und G */
function getChordAidRootKeys() {
  const allKeys = Object.keys(HARMONIC_DATA.roots);
  return getChordRootSetting() === "0" && getChordAutoRootKeys().length < allKeys.length ? [...AUTO_ROOT_NEAR_KEYS] : allKeys;
}

/** Passt die einmalige Ankündigung zu dieser Aufgabe? Steht gerade eine andere Meldung da oder folgt eine, bleibt es noch bei C. */
function canAnnounceRootChange() {
  const isBlockStart = (state.dailyRound?.active && !state.dailyRound.doneInBlock) || (state.practiceMix?.active && !state.practiceMix.doneInStep);
  return state.currentView === "exercise" && !state.listenOnly?.active && !isBlockStart
    && !isExerciseTutorialActive() && !isExerciseNoticeVisible();
}

/** Der Grundton wechselt erst, wenn das einmal angekündigt ist, und nie vor dem Hinweis „Grundton wählbar“. Im Kurztest gilt das nicht. */
function canChangeChordRoot() {
  return Boolean(state.profile?.chordRootChangeSeen || isPathCheckActive() || (state.profile?.chordRootHintSeen && canAnnounceRootChange()));
}

/** Ankündigung bei der ersten Aufgabe, die nicht mehr auf C steht (Aufruf am Ende von generateExercise) */
function announceMelodicRootChange(ex) {
  if (state.profile?.intervalRootChangeSeen !== false || state.exam?.active || isPathCheckActive()
    || !MELODIC_ROOT_AUTO_MODES.includes(ex?.type) || Number(state.settings.intervalDifficulty) === 10 || ex.effectiveRootMidi % 12 === 0) return;
  state.profile.intervalRootChangeSeen = true;
  saveUserProfile(state.profile);
  ex.announcesRootChange = true;
  showAppToast(tr(
    "Ab jetzt wechselt der Ausgangston. Achte nur auf den Abstand.",
    "From now on, the starting note changes. Just listen for the distance."
  ), "info", ROOT_CHANGE_TOAST_MS);
}

/** Dasselbe für den Grundton der Akkorde */
function announceChordRootChange(ex) {
  if (state.profile?.chordRootChangeSeen !== false || state.exam?.active || isPathCheckActive()
    || !isChordRootAutoMode(ex?.type) || getChordRootSetting() !== "0" || state.currentKey === "C") return;
  state.profile.chordRootChangeSeen = true;
  saveUserProfile(state.profile);
  ex.announcesRootChange = true;
  const isMajorMinor = getExerciseModeCurrentLevel(ex.type) === CHORD_ENTRY_LEVEL;
  showAppToast(isMajorMinor ? tr(
    "Ab jetzt wechselt der Grundton. Achte nur darauf, ob es nach Dur oder Moll klingt.",
    "From now on, the root changes. Just listen for whether it sounds major or minor."
  ) : tr(
    "Ab jetzt wechselt der Grundton. Achte nur auf den Klang des Akkords.",
    "From now on, the root changes. Just focus on how the chord sounds."
  ), "info", ROOT_CHANGE_TOAST_MS);
}

/** Nächste Aufgabe von selbst vorspielen. Kündigt sie den wechselnden Grund- oder Ausgangston an, bleibt zuerst Zeit zum Lesen. */
function playNextExercise() {
  const ex = state.currentExercise;
  if (!ex?.announcesRootChange) {
    playSequence();
    return;
  }
  audioEngine.registerTimer(() => {
    if (state.currentExercise === ex && !ex.isSolved && !state.isPlaying && state.currentView === "exercise" && !getOpenModalName()) playSequence();
  }, ROOT_CHANGE_READ_MS);
}

function resolveChordRootKey(prevKey = null) {
  const setting = getChordRootSetting();
  if (setting === "random") return pickRandomAnyKey(prevKey);
  if (setting === CHORD_ROOT_FIXED_C) return "C";
  if (setting === "0" && isChordRootAutoMode()) {
    const keys = canChangeChordRoot() ? getChordAutoRootKeys() : ["C"];
    const pool = keys.filter(key => key !== prevKey);
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : keys[0];
  }
  const key = CHORD_ROOT_KEY_BY_PC[Number(setting)];
  return HARMONIC_DATA.roots[key] ? key : "C";
}

/** Anzeigename eines Tonart-Schlüssels gemäß Notations-Einstellung (z. B. „Es“/„Eb“, „H“/„B“). */
function getChordRootKeyDisplayName(key) {
  const root = HARMONIC_DATA.roots[key] || HARMONIC_DATA.roots.C;
  return midiToGermanNote(root.midi, FLAT_KEYS.has(key)).replace(/-?\d+$/, "");
}

function getChordRootSettingLabel(setting = getChordRootSetting()) {
  if (setting === "random") return tr("Zufall", "Random");
  if (setting === "0" && isChordRootAutoMode()) return getModesRootSettingLabel("auto");
  return getChordRootKeyDisplayName(setting === CHORD_ROOT_FIXED_C ? "C" : CHORD_ROOT_KEY_BY_PC[Number(setting)]);
}

/** Badge der Akkordübungen: aktueller Grundton als Knopf („Grundton Es ▾“ bzw. „Zufall • Es ▾“). */
function getChordRootBadgeText(ex) {
  const rootName = getChordRootKeyDisplayName(ex?.rootKey || state.currentKey);
  return getChordRootSetting() === "random"
    ? `${tr("Zufall", "Random")} • ${rootName} ▾`
    : `${tf("Grundton {root}", "Root {root}", { root: rootName }, { fi: "Pohjasävel {root}", pt: "Fundamental {root}", ja: "根音 {root}", ko: "근음 {root}", hu: "Alaphang: {root}" })} ▾`;
}

function renderModesRootPopover() {
  const pop = document.getElementById("inlineModesRootPopover");
  if (!pop) return;
  const exType = String(state.currentExercise?.type || state.settings.mode || "");
  if (exType === "solfege" && parseInt(state.settings.solfegeDifficulty, 10) === 17) {
    const curTonality = state.settings.solfegeCustomTonality === "minor" ? "minor" : "major";
    const curKey = String(state.settings.solfegeCustomKey || "C");
    const curRange = ["do-fa", "sol-do", "full"].includes(state.settings.solfegeCustomRange)
      ? state.settings.solfegeCustomRange
      : "full";
    const curOct = state.settings.solfegeCustomOctave === "multi" ? "multi" : "single";
    const keyOrder = ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];
    const rangeDefs = [
      { id: "do-fa",  label: getSolfegeRangeName("do-fa", curTonality) },
      { id: "sol-do", label: getSolfegeRangeName("sol-do", curTonality) },
      { id: "full",   label: tr("Ganze Tonart", "Full Scale") }
    ];
    pop.innerHTML = `
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tongeschlecht:", "Tonality:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        <button type="button" class="popover-pill-btn${curTonality === "major" ? " active" : ""}" data-solf-pop-tonality="major" aria-pressed="${curTonality === "major"}">${escapeHtml(tr("Dur", "Major"))}</button>
        <button type="button" class="popover-pill-btn${curTonality === "minor" ? " active" : ""}" data-solf-pop-tonality="minor" aria-pressed="${curTonality === "minor"}">${escapeHtml(tr("Moll", "Minor"))}</button>
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tonart:", "Key:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${keyOrder.map(k => {
          const lbl = k === "random" ? tr("Zufall", "Random") : getKeyDisplayName(k, curTonality);
          return `<button type="button" class="popover-pill-btn${k === curKey ? " active" : ""}" data-solf-pop-key="${k}" aria-pressed="${k === curKey}">${escapeHtml(lbl)}</button>`;
        }).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tonraum:", "Range:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${rangeDefs.map(r => `<button type="button" class="popover-pill-btn${r.id === curRange ? " active" : ""}" data-solf-pop-range="${r.id}" aria-pressed="${r.id === curRange}">${escapeHtml(r.label)}</button>`).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Oktave:", "Octave:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        <button type="button" class="popover-pill-btn${curOct === "single" ? " active" : ""}" data-solf-pop-oct="single" aria-pressed="${curOct === "single"}">${escapeHtml(tr("1 Oktave", "1 Octave"))}</button>
        <button type="button" class="popover-pill-btn${curOct === "multi" ? " active" : ""}" data-solf-pop-oct="multi" aria-pressed="${curOct === "multi"}">${escapeHtml(tr("Mehrere Okt.", "Multi-Oct."))}</button>
      </div>
    `;
    const refreshCustomSolfegeEx = () => {
      state.updateHeaderSubtext();
      renderModesRootPopover();
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) startListenOnlyCycle();
    };
    pop.querySelectorAll("[data-solf-pop-tonality]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomTonality = btn.dataset.solfPopTonality === "minor" ? "minor" : "major";
        refreshCustomSolfegeEx();
      });
    });
    pop.querySelectorAll("[data-solf-pop-key]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomKey = btn.dataset.solfPopKey;
        refreshCustomSolfegeEx();
      });
    });
    pop.querySelectorAll("[data-solf-pop-range]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomRange = btn.dataset.solfPopRange;
        refreshCustomSolfegeEx();
      });
    });
    pop.querySelectorAll("[data-solf-pop-oct]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomOctave = btn.dataset.solfPopOct === "multi" ? "multi" : "single";
        refreshCustomSolfegeEx();
      });
    });
    return;
  }
  if (exType.startsWith("interval-") && exType !== "interval-chords" && parseInt(state.settings.intervalDifficulty, 10) === 10) {
    const curRoot = String(state.settings.intervalCustomRoot ?? "random");
    const curScale = String(state.settings.intervalCustomScale || "ionian");
    const curScope = getEffectiveIntervalCustomScope(curScale, String(state.settings.intervalCustomScope || "full"));
    const rootOptions = ["random", ...Array.from({ length: 12 }, (_, pc) => String(pc))];
    const scaleIds = Object.keys(INTERVAL_SCALE_PRESETS);
    const scopeIds = getIntervalCustomScopeIds(curScale);
    pop.innerHTML = `
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Grundton:", "Root:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${rootOptions.map(opt => `<button type="button" class="popover-pill-btn${opt === curRoot ? " active" : ""}" data-int-pop-root="${opt}" aria-pressed="${opt === curRoot}">${escapeHtml(getIntervalCustomRootLabel(opt))}</button>`).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tonleiter / Modus:", "Scale / Mode:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${scaleIds.map(sid => `<button type="button" class="popover-pill-btn${sid === curScale ? " active" : ""}" data-int-pop-scale="${sid}" aria-pressed="${sid === curScale}">${escapeHtml(getLocalizedIntervalCustomScaleLabel(sid))}</button>`).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Umfang:", "Range:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${scopeIds.map(sc => `<button type="button" class="popover-pill-btn${sc === curScope && !state.settings.intervalCustomPool ? " active" : ""}" data-int-pop-scope="${sc}" aria-pressed="${sc === curScope && !state.settings.intervalCustomPool}">${escapeHtml(getLocalizedIntervalCustomScopeLabel(sc))}</button>`).join("")}
      </div>
    `;
    const refreshCustomIntervalEx = () => {
      state.updateHeaderSubtext();
      renderModesRootPopover();
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) startListenOnlyCycle();
    };
    pop.querySelectorAll("[data-int-pop-root]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.intervalCustomRoot = btn.dataset.intPopRoot;
        refreshCustomIntervalEx();
      });
    });
    pop.querySelectorAll("[data-int-pop-scale]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.intervalCustomScale = btn.dataset.intPopScale;
        state.settings.intervalCustomScope = getEffectiveIntervalCustomScope(btn.dataset.intPopScale, state.settings.intervalCustomScope);
        state.settings.intervalCustomPool = null;
        refreshCustomIntervalEx();
      });
    });
    pop.querySelectorAll("[data-int-pop-scope]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.intervalCustomScope = btn.dataset.intPopScope;
        state.settings.intervalCustomPool = null;
        refreshCustomIntervalEx();
      });
    });
    return;
  }
  if (isChordRootSelectableMode(exType)) {
    // Nur wo der Grundton von selbst wechselt, unterscheiden sich „Automatisch“ und ein festes C
    const hasAutoRoot = isChordRootAutoMode(exType);
    const currentChordRoot = !hasAutoRoot && getChordRootSetting() === CHORD_ROOT_FIXED_C ? "0" : getChordRootSetting();
    const chordRootOptions = ["0", ...(hasAutoRoot ? [CHORD_ROOT_FIXED_C] : []), ...Array.from({ length: 11 }, (_, i) => String(i + 1)), "random"];
    const chordRootAutoHint = hasAutoRoot
      ? `<span class="modes-root-hint">${escapeHtml(tr("„Automatisch“: erst C, dann wechselnd.", "“Automatic”: C at first, then changing."))}</span>` : "";
    const chordRootLabel = tr("Grundton:", "Root:", { fr: "Tonique :", es: "Tónica:", it: "Tonica:", nl: "Grondtoon:", da: "Grundtone:", no: "Grunntone:", pl: "Dźwięk podstawowy:", cs: "Základní tón:", tr: "Kök ses:", uk: "Тоніка:", ur: "بنیادی سُر:", ar: "النغمة الأساسية:", sv: "Grundton:", el: "Θεμέλιος:", fi: "Pohjasävel:", pt: "Fundamental:", ja: "根音：", ko: "근음:", hu: "Alaphang:" });
    const chordRootHint = tr(
      "„Zufall“: nach jeder Aufgabe ein neuer Grundton.",
      "“Random”: a new root after every task.",
      {
        fr: "« Aléatoire » : une nouvelle tonique après chaque exercice.",
        es: "«Aleatorio»: una nueva tónica tras cada ejercicio.",
        it: "«Casuale»: una nuova tonica dopo ogni esercizio.", nl: "“Willekeurig”: na elke opdracht een nieuwe grondtoon.",
        da: "»Tilfældig«: en ny grundtone efter hver opgave.",
        no: "«Tilfeldig»: en ny grunntone etter hver oppgave.",
        pl: "„Losowo”: nowy dźwięk podstawowy po każdym zadaniu.",
        cs: "„Náhodně“: po každé úloze nový základní tón.",
        tr: "“Rastgele”: her sorudan sonra yeni bir kök ses.",
        uk: "«Випадково»: нова тоніка після кожного завдання.",
        ur: "„بے ترتیب“: ہر سوال کے بعد نیا بنیادی سُر۔",
        ar: "«عشوائي»: نغمة أساسية جديدة بعد كل تمرين.",
        sv: "”Slump”: en ny grundton efter varje uppgift.",
        el: "«Τυχαία»: νέα θεμέλιος μετά από κάθε άσκηση.",
        fi: "”Satunnainen”: uusi pohjasävel jokaisen tehtävän jälkeen.",
        pt: "“Aleatória”: uma nova fundamental depois de cada tarefa.",
        ja: "「ランダム」：1問ごとに新しい根音になります。",
        ko: "‘무작위’: 문제마다 새로운 근음이 나와요.",
        hu: "„Véletlen”: minden feladat után új alaphang."
      }
    );
    pop.innerHTML = `
      <span class="popover-label visually-hidden">${escapeHtml(chordRootLabel)}</span>
      <div class="popover-pills-row modes-root-pills">
        ${chordRootOptions.map(opt => `<button type="button" class="popover-pill-btn${opt === currentChordRoot ? " active" : ""}" data-chord-root="${opt}" aria-pressed="${opt === currentChordRoot}">${escapeHtml(getChordRootSettingLabel(opt))}</button>`).join("")}
      </div>
      ${chordRootAutoHint}<span class="modes-root-hint">${escapeHtml(chordRootHint)}</span>`;
    pop.querySelectorAll("[data-chord-root]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.chordRoot = btn.dataset.chordRoot;
        pop.classList.add("hidden");
        document.getElementById("targetBarBadge")?.classList.remove("chip-open");
        cancelListenOnlyTimers();
        stopPlayback();
        generateExercise();
        if (state.listenOnly.active) startListenOnlyCycle();
      });
    });
    return;
  }
  const current = getModesRootSetting();
  const options = ["auto", ...Array.from({ length: 12 }, (_, pc) => String(pc)), "random"];
  const label = tr("Grundton:", "Root:", { fr: "Tonique :", es: "Tónica:", it: "Tonica:", nl: "Grondtoon:", da: "Grundtone:", no: "Grunntone:", pl: "Dźwięk podstawowy:", cs: "Základní tón:", tr: "Kök ses:", uk: "Тоніка:", ur: "بنیادی سُر:", ar: "النغمة الأساسية:", sv: "Grundton:", el: "Θεμέλιος:", fi: "Pohjasävel:", pt: "Tônica:", ja: "主音：", ko: "으뜸음:", hu: "Alaphang:" });
  const hint = tr(
    "„Automatisch“: C auf den Stufen 1–2, wechselnd auf Stufe 3.",
    "“Automatic”: C on levels 1–2, changing on level 3.",
    {
      fr: "« Automatique » : Do aux niveaux 1–2, variable au niveau 3.",
      es: "«Automático»: Do en los niveles 1–2, variable en el nivel 3.",
      it: "«Automatico»: Do nei livelli 1–2, variabile nel livello 3.", nl: "“Automatisch”: C op niveau 1–2, wisselend op niveau 3.",
      da: "»Automatisk«: C på niveau 1–2, skiftende på niveau 3.",
      no: "«Automatisk»: C på nivå 1–2, skiftende på nivå 3.",
      pl: "„Automatycznie”: C na poziomach 1–2, zmienny na poziomie 3.",
      cs: "„Automaticky“: C na úrovních 1–2, na úrovni 3 se střídá.",
      tr: "“Otomatik”: 1–2. seviyelerde C, 3. seviyede değişken.",
      uk: "«Автоматично»: C на рівнях 1–2, змінна на рівні 3.",
      ur: "„خودکار“: لیول 1–2 پر C، لیول 3 پر بدلتا ہوا۔",
      ar: "«تلقائي»: النغمة C في المستويين 1–2، ومتغيرة في المستوى 3.",
      sv: "”Automatiskt”: C på nivå 1–2, växlande på nivå 3.",
      el: "«Αυτόματα»: Ντο στα επίπεδα 1–2, εναλλαγή στο επίπεδο 3.",
      fi: "”Automaattinen”: tasoilla 1–2 C, tasolla 3 vaihtuva.",
      pt: "“Automática”: C nos níveis 1–2, variando no nível 3.",
      ja: "「自動」：レベル1〜2はC、レベル3では変わります。",
      ko: "‘자동’: 레벨 1~2는 C, 레벨 3에서는 바뀌어요.",
      hu: "„Automatikus”: az 1–2. szinten C, a 3. szinten változó."
    }
  );
  pop.innerHTML = `
    <span class="popover-label visually-hidden">${escapeHtml(label)}</span>
    <div class="popover-pills-row modes-root-pills">
      ${options.map(opt => `<button type="button" class="popover-pill-btn${opt === current ? " active" : ""}" data-modes-root="${opt}" aria-pressed="${opt === current}">${escapeHtml(getModesRootSettingLabel(opt))}</button>`).join("")}
    </div>
    <span class="modes-root-hint">${escapeHtml(hint)}</span>`;
  pop.querySelectorAll("[data-modes-root]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.settings.modesRoot = btn.dataset.modesRoot;
      pop.classList.add("hidden");
      document.getElementById("targetBarBadge")?.classList.remove("chip-open");
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) startListenOnlyCycle();
    });
  });
}

function buildModesExercise(exType, level, levelCfg) {
  const prevKey = state.currentExercise?.type === exType ? state.currentExercise.targetItem?.key : null;
  const choices = limitAnswerPool(levelCfg.choices);
  const candidates = choices.length > 1 && !isAnswerSelectionDraw()
    ? choices.filter(k => k !== prevKey)
    : choices;
  const reviewKey = pickSessionReviewKey(exType, choices, prevKey);
  const freeCandidates = filterCoolingSessionReviewKeys(exType, candidates, prevKey);
  const chosenKey = reviewKey ?? (pickWeightedReviewItem(exType, freeCandidates) || choices[0]);
  const targetDef = getLocalizedModeDef(chosenKey) || getLocalizedModeDef("ionian");

  const rootMidi = resolveModesRootMidi(levelCfg);
  const rootLabel = getModesRootDisplayName(rootMidi);
  const preferFlat = ["dorian", "phrygian", "mixolydian", "aeolian", "locrian", "harm_minor"].includes(chosenKey)
    || [58, 63, 65].includes(rootMidi);
  const toNote = (semi) => midiToNote(rootMidi + semi, preferFlat);

  const modeKind = exType === "modes-char"
    ? "char"
    : (exType === "modes-cadence" ? "cadence" : "scale");
  const kindLabel = modeKind === "char"
    ? tr("Charakterton", "Color Tone")
    : (modeKind === "cadence" ? tr("Kadenz", "Chord Loop", { ja: "コードループ", ko: "코드 루프", hu: "Akkordkör" }) : tr("Tonleiter", "Scale"));

  state.currentExercise = {
    type: exType,
    level: level,
    modeKind: modeKind,
    chosenKey: chosenKey,
    reviewScope: exType,
    reviewKey: chosenKey,
    levelLabel: getLocalizedModeLevelLabel(modeKind, level),
    rootMidi: rootMidi,
    rootLabel: rootLabel,
    keyName: `${tr("Grundton", "Root")} ${rootLabel}`,
    anchorBass: midiToNote(rootMidi - 12, preferFlat),
    anchorNotes: [midiToNote(rootMidi - 12, preferFlat), toNote(0), toNote(7)],
    scaleNotes: targetDef.intervals.map(toNote),
    charNotes: targetDef.charTurn.map(toNote),
    vampChords: targetDef.vampOffsets.map(ch => ch.map(toNote)),
    targetIndex: 1,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
    bars: [
      { symbol: `${rootLabel}5`, short: tr("Anker-Quinte", "Anchor Fifth"), label: tf("Neutraler Ausgangsklang ({root}5)", "Neutral open fifth ({root}5)", { root: rootLabel }), key: "ref" },
      { symbol: targetDef.roman, short: targetDef.short, label: `${kindLabel} (${rootLabel})`, key: chosenKey }
    ],
    choices
  };
}

function generateModesScaleExercise() {
  const lvl = state.settings.modesScaleDifficulty || 1;
  buildModesExercise("modes-scale", lvl, MODE_SCALE_LEVELS[lvl] || MODE_SCALE_LEVELS[1]);
}

function generateModesCharExercise() {
  const lvl = state.settings.modesCharDifficulty || 1;
  buildModesExercise("modes-char", lvl, MODE_CHAR_LEVELS[lvl] || MODE_CHAR_LEVELS[1]);
}

function generateModesCadenceExercise() {
  const lvl = state.settings.modesCadenceDifficulty || 1;
  buildModesExercise("modes-cadence", lvl, MODE_CADENCE_LEVELS[lvl] || MODE_CADENCE_LEVELS[1]);
}

function generateRhythmDictationExercise() {
  const lvl = getExerciseModeCurrentLevel("rhythm-dictation");
  const cfg = RHYTHM_BAR_LEVELS[lvl];
  const pool = RHYTHM_DICTATION_LEVELS[lvl] || RHYTHM_DICTATION_LEVELS[1];

  const count = cfg?.count || 4;
  let pickedKeys = null;
  for (let attempt = 0; attempt < 24; attempt++) {
    const candidate = [];
    for (let i = 0; i < count; i++) {
      let avail = pool;
      if (lvl === 1 && i === 0) {
        avail = pool.filter(k => k !== "rest");
      }
      candidate.push(avail[Math.floor(Math.random() * avail.length)]);
    }
    const distinct = new Set(candidate);
    const totalHits = candidate.reduce((sum, k) => sum + RHYTHM_DICTATION_CELLS[k].offsets.length, 0);
    if (distinct.size >= 2 && totalHits >= 2) {
      pickedKeys = candidate;
      break;
    }
  }
  if (!pickedKeys) {
    pickedKeys = Array.from({ length: count }, (_, i) => pool[i % pool.length]);
  }

  const rhythmSlots = pickedKeys.map((cellKey, idx) => {
    const cell = getLocalizedRhythmCell(cellKey);
    return {
      index: idx,
      cellKey: cellKey,
      cell: cell,
      solved: false
    };
  });

  state.currentExercise = {
    type: "rhythm-dictation",
    level: lvl,
    byBar: Boolean(cfg),
    meterKey: cfg?.meter || "4/4",
    beatsPerBar: cfg?.beats || 4,
    keyName: cfg?.meter || "4/4",
    targetIndex: 0,
    targetItem: rhythmSlots[0].cell,
    rhythmSlots: rhythmSlots,
    rhythmStep: 0,
    bars: rhythmSlots.map((_, i) => {
      const label = cfg ? tf("Takt {n}", "Bar {n}", { n: i + 1 }) : `${tr("Schlag", "Beat")} ${i + 1}`;
      return { symbol: "?", short: label, label };
    }),
    choices: pool
  };
}

function generateRhythmTapExercise() {
  const lvl = state.settings.rhythmTapDifficulty || 1;
  const cfg = RHYTHM_TAP_LEVELS[lvl] || RHYTHM_TAP_LEVELS[1];
  const meterKey = cfg.meters[Math.floor(Math.random() * cfg.meters.length)];
  const beatsPerBar = meterKey === "3/4" ? 3 : 4;

  let pickedKeys = null;
  for (let attempt = 0; attempt < 24; attempt++) {
    const candidate = [];
    let tripletCount = 0;
    for (let i = 0; i < beatsPerBar; i++) {
      let avail = cfg.cells.slice();
      if (lvl === 1 && i === 0) avail = avail.filter(k => k !== "rest");
      if (tripletCount >= 1) avail = avail.filter(k => k !== "triplet");
      const k = avail[Math.floor(Math.random() * avail.length)];
      if (k === "triplet") tripletCount++;
      candidate.push(k);
    }
    const totalHits = candidate.reduce((s, k) => s + RHYTHM_DICTATION_CELLS[k].offsets.length, 0);
    if (totalHits >= 2 && totalHits <= 7) {
      pickedKeys = candidate;
      break;
    }
  }
  if (!pickedKeys) {
    pickedKeys = beatsPerBar === 3 ? ["quarter", "rest", "quarter"] : ["quarter", "rest", "quarter", "quarter"];
  }

  const tapSlots = pickedKeys.map((cellKey, idx) => ({
    index: idx,
    cellKey: cellKey,
    cell: getLocalizedRhythmCell(cellKey)
  }));

  // Vom Blatt: Toleranz nie größer als 35 % des kleinsten Notenabstands, damit jeder Tap eindeutig einer Note zugeordnet wird
  const readMode = Boolean(state.settings.rhythmTapReadMode);
  let toleranceMs = cfg.toleranceMs;
  if (readMode) {
    const beatMsNow = 60000 / (state.activeBpm || state.settings.bpm || 90);
    const onsets = [];
    pickedKeys.forEach((k, beatIdx) => RHYTHM_DICTATION_CELLS[k].offsets.forEach(off => onsets.push((beatIdx + off) * beatMsNow)));
    let minGap = Infinity;
    for (let i = 1; i < onsets.length; i++) minGap = Math.min(minGap, onsets[i] - onsets[i - 1]);
    if (Number.isFinite(minGap)) toleranceMs = Math.max(45, Math.min(cfg.toleranceMs, Math.round(minGap * 0.35)));
  }

  state.currentExercise = {
    type: "rhythm-tap",
    level: lvl,
    readMode: readMode,
    levelLabel: getLocalizedRhythmTapLevel(lvl).label,
    meterKey: meterKey,
    beatsPerBar: beatsPerBar,
    toleranceMs: toleranceMs,
    blind: cfg.blind,
    tapSlots: tapSlots,
    tapEvaluated: false,
    lastEvaluation: null,
    targetIndex: 0,
    targetItem: tapSlots[0].cell,
    bars: tapSlots.map((s, i) => ({ symbol: String(i + 1), short: s.cell.short, label: s.cell.label })),
    choices: []
  };
}

function generateRhythmGrooveExercise() {
  const lvl = state.settings.rhythmGrooveDifficulty || 1;

  if (lvl === 1) {
    const pool = limitAnswerPool(["march", "backbeat", "syncopation", "swing", "poly32"]);
    const chosenKey = pool[Math.floor(Math.random() * pool.length)];
    const targetDef = getLocalizedRhythmGroove(chosenKey);
    state.currentExercise = {
      type: "rhythm-groove",
      level: lvl,
      grooveKind: "style",
      keyName: tr("4/4 Groove", "4/4 Groove"),
      targetIndex: 0,
      targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
      bars: [
        { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey },
        { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey }
      ],
      choices: pool
    };
    return;
  }

  if (lvl === 2) {
    const pool = limitAnswerPool(["1", "1+", "2", "2+", "3", "3+", "4", "4+"]);
    const chosenKey = pool[Math.floor(Math.random() * pool.length)];
    const targetDef = getLocalizedRhythmOffbeat(chosenKey);
    state.currentExercise = {
      type: "rhythm-groove",
      level: lvl,
      grooveKind: "offbeat",
      keyName: tr("Akzent-Takt", "Accent Bar"),
      targetIndex: 1,
      targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
      bars: [
        { symbol: "1–4", short: tr("Puls", "Pulse"), label: tr("Referenz-Takt", "Reference Bar"), key: "ref" },
        { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey }
      ],
      choices: pool
    };
    return;
  }

  // Stufe 3 (Mittel: 48–66 ms) & Stufe 4 (Profi: 24–34 ms)
  const pool = limitAnswerPool(["early", "pocket", "late"]);
  const chosenKey = pool[Math.floor(Math.random() * pool.length)];
  const targetDef = getLocalizedRhythmMicroTiming(chosenKey);
  const minMag = lvl >= 4 ? 24 : 48;
  const maxMag = lvl >= 4 ? 34 : 66;
  const microMagMs = chosenKey === "pocket"
    ? 0
    : minMag + Math.floor(Math.random() * (maxMag - minMag + 1));

  state.currentExercise = {
    type: "rhythm-groove",
    level: lvl,
    grooveKind: "micro",
    microMagMs: microMagMs,
    keyName: lvl >= 4 ? tr("Profi ±28 ms", "Pro ±28 ms") : tr("Pocket ±55 ms", "Pocket ±55 ms"),
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
    bars: [
      { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey }
    ],
    choices: pool
  };
}

/**
 * Erstellt eine Solfège-Aufgabe für alle 6 Schwierigkeitsstufen:
 * - Stufe 1: C-Dur, 1 Oktave (mittlere Höhe)
 * - Stufe 2: Nicht C-Dur (fest für Sitzung), 1 Oktave
 * - Stufe 3: C-Dur, mehrere Oktaven
 * - Stufe 4: Nicht C-Dur (fest für Sitzung), mehrere Oktaven
 * - Stufe 5: Nicht C-Dur (neu nach jeder Antwort), 1 Oktave
 * - Stufe 6: Nicht C-Dur (neu nach jeder Antwort), mehrere Oktaven
 */
// Kreispfeil („nochmal/neu/wechseln“) als Linien-Icon. Das Zeichen „↻“ fehlt in der App-Schrift Lauscher Sans
// und erschien auf Mobilgeräten/in der App als fremdes Emoji-/Systemsymbol.
const REFRESH_ICON_SVG = '<svg class="inline-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.35-5.66"/><path d="M20 4.5v4.6h-4.6"/></svg>';

// Solfège „Mehrere Oktaven“: drei feste Tonlagen (je 12 Halbtöne, jede Tonstufe passt genau einmal hinein).
// Tief ≈ um C3, mittel ≈ um C4, hoch ≈ um C5 – unabhängig davon, wo die Tonart auf der Klaviatur liegt.
const SOLFEGE_OCTAVE_BANDS = {
  low:  { min: 43, max: 54 },   // G2 – Fis3
  mid:  { min: 55, max: 66 },   // G3 – Fis4
  high: { min: 67, max: 78 }    // G4 – Fis5
};
let solfegeOctaveBag = [];
let lastSolfegeOctaveBand = null;

/**
 * Gemischte, aber gleichmäßige Lagen: In jedem Dreierblock kommt jede Lage genau einmal vor
 * (Reihenfolge zufällig, keine direkte Wiederholung über die Blockgrenze).
 */
function nextSolfegeOctaveBand() {
  if (!solfegeOctaveBag.length) {
    const bag = Object.keys(SOLFEGE_OCTAVE_BANDS);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    if (bag[0] === lastSolfegeOctaveBand) bag.push(bag.shift());
    solfegeOctaveBag = bag;
  }
  lastSolfegeOctaveBand = solfegeOctaveBag.shift();
  return lastSolfegeOctaveBand;
}

/** Oktavverschiebung (Vielfaches von 12), die den Klaviatur-Ton in die gewünschte Lage bringt. */
function getSolfegeOctaveShiftForBand(keyboardMidi, bandKey) {
  const band = SOLFEGE_OCTAVE_BANDS[bandKey];
  if (!band) return 0;
  for (let shift = -36; shift <= 36; shift += 12) {
    const m = keyboardMidi + shift;
    if (m >= band.min && m <= band.max) return shift;
  }
  return 0;
}

/** Abgefragte Solfège-Stufen einer Stufen-Konfiguration (getSolfegeLevelConfig) */
function getSolfegeActiveSteps(sCfg) {
  const scaleSteps = getSolfegeScaleSteps(sCfg?.tonality, sCfg?.scale);
  if (sCfg?.range === "do-fa") return scaleSteps.slice(0, 4);
  if (sCfg?.range === "sol-do") return scaleSteps.slice(4, 8);
  return scaleSteps;
}

function generateSolfegeExercise(rootMidi) {
  const sCfg = getSolfegeLevelConfig(getExerciseModeCurrentLevel("solfege"));
  const tonality = sCfg.tonality;
  const solfegeRange = sCfg.range;
  const isMultiOctave = sCfg.isMultiOctave;
  const activeKeys = limitAnswerPool(getSolfegeActiveSteps(sCfg).map(st => st.key));
  const activeSteps = getSolfegeActiveSteps(sCfg).filter(st => activeKeys.includes(st.key));
  const activeSemitones = activeSteps.map(st => st.semitones);
  const reviewScope = sCfg.scale ? `solfege-${sCfg.scale}` : tonality === "minor" ? "solfege-minor" : "solfege";

  // Typ ist immer "solfege" (auch in Moll), der Scope unterscheidet nur das Gedächtnis
  const solfegeLastKey = getLastTargetKeyForType("solfege");
  const solfegeReviewKey = pickSessionReviewKey(reviewScope, activeKeys, solfegeLastKey);
  const solfegeFreeKeys = filterCoolingSessionReviewKeys(reviewScope, activeKeys, solfegeLastKey);
  const solfegeKey = solfegeReviewKey ?? pickWeightedReviewItem(reviewScope, solfegeFreeKeys);
  const chosenStep = activeSteps.find(st => st.key === solfegeKey) || activeSteps[0];
  const keyboardMidi = rootMidi + chosenStep.semitones;

  // Bei „Mehrere Oktaven“ erklingt der abgefragte Ton in einer von drei festen Lagen
  // (tief/mittel/hoch, gleichmäßig rotiert), während die Klaviatur 1 Oktave zeigt.
  let octaveShift = 0;
  if (isMultiOctave) {
    octaveShift = getSolfegeOctaveShiftForBand(keyboardMidi, nextSolfegeOctaveBand());
  }

  const playedMidi = keyboardMidi + octaveShift;
  const keyboardResolveMidis = chosenStep.resolveOffsets.map(off => rootMidi + off);
  const audioResolveMidis = chosenStep.resolveOffsets.map(off => rootMidi + off + octaveShift);
  const cadenceBars = buildContextCadenceBars(rootMidi, tonality);

  const { firstWhite: leftFrameMidi, lastWhite: rightFrameMidi } = getSolfegeKeyboardBounds(rootMidi);
  const leftFrameName = getWhiteNoteLabel(((leftFrameMidi % 12) + 12) % 12);
  const rightFrameName = getWhiteNoteLabel(((rightFrameMidi % 12) + 12) % 12);
  const keyBaseName = getKeyDisplayName(state.currentKey, tonality);

  state.currentExercise = {
    type: "solfege",
    rootMidi: rootMidi,
    keyCode: state.currentKey,
    tonality: tonality,
    scale: sCfg.scale,
    solfegeRange: solfegeRange,
    activeSemitones: activeSemitones,
    isCustomSolfege: sCfg.isCustom,
    keyName: `${keyBaseName} (${leftFrameName}–${rightFrameName})`,
    isMultiOctave: isMultiOctave,
    targetIndex: 4,
    reviewScope: reviewScope,
    reviewKey: chosenStep.key,
    targetItem: {
      ...chosenStep,
      label: getLocalizedSolfegeStepLabel(chosenStep.key, chosenStep.label),
      midi: keyboardMidi,
      playedMidi: playedMidi,
      noteName: midiToNote(playedMidi),
      resolveMidis: keyboardResolveMidis,
      audioResolveMidis: audioResolveMidis
    },
    bars: cadenceBars
  };
}

// Tonraum und Rhythmusvorlage bleiben unabhängig von der Solfège-Eingabe.
function generateMelodyExercise(rootMidi) {
  const melodyStyle = state.settings.melodyStyle || "rhythmic";
  const range = getExerciseModeCurrentLevel("melody");
  const rangeCfg = getLocalizedMelodyRange(range) || getLocalizedMelodyRange("do-fa");
  const isMultiOctave = state.settings.melodyOctaveMode === "multi";
  const isRandomKey = state.settings.melodyKeyMode === "random";
  const allowedSemitones = new Set(rangeCfg.semitones);
  const tonality = rangeCfg.tonality || "major";
  const scale = tonality === "minor" ? "harmonic-minor" : "major";
  const pool = getSolfegeScaleSteps(tonality, scale).filter(step => allowedSemitones.has(step.semitones));

  const template = pickMelodyPhraseTemplate(range, melodyStyle);
  const generatedSteps = generateMusicalMelodySteps(pool, template, isMultiOctave, rootMidi);

  const beatsPerBar = template.beatsPerBar || 4;

  const melodySlots = generatedSteps.map((entry, idx) => {
    const step = entry.step;
    const stepTiming = template.steps[idx] || { offset: idx * 2, beats: 2, rhythm: "half" };
    const beatOffset = Number(stepTiming.offset) || 0;
    const durationBeats = Number(stepTiming.beats) || 2;
    const rhythmKey = stepTiming.rhythm || "half";
    const barIndex = Math.floor((beatOffset + 0.0001) / beatsPerBar);
    const prevBarIndex = idx > 0
      ? Math.floor(((template.steps[idx - 1]?.offset || 0) + 0.0001) / beatsPerBar)
      : 0;
    const beatInBar = beatOffset - barIndex * beatsPerBar;
    const isDownbeat = Math.abs(beatInBar) < 0.01;
    const isOnBeat = Math.abs(beatInBar - Math.round(beatInBar)) < 0.05;
    const velocity = isDownbeat ? 0.96 : (isOnBeat ? 0.84 : 0.72);

    const keyboardMidi = rootMidi + step.semitones;
    const playedMidi = keyboardMidi + (entry.octaveShift || 0);
    return {
      index: idx,
      key: step.key,
      syllable: step.syllable,
      label: getLocalizedSolfegeStepLabel(step.key, step.label),
      midi: keyboardMidi,
      playedMidi: playedMidi,
      noteName: midiToNote(playedMidi),
      germanNote: getKeyNoteName({ keyCode: state.currentKey, tonality }, playedMidi, MELODY_DEGREE_INDEX[step.key]),
      beatOffset: beatOffset,
      durationBeats: durationBeats,
      rhythmKey: rhythmKey,
      restBeforeBeats: Number(stepTiming.restBefore) || 0,
      barIndex: barIndex,
      barDivider: idx > 0 && barIndex > prevBarIndex,
      isDownbeat: isDownbeat,
      velocity: velocity,
      pitchSolved: false,
      rhythmSolved: melodyStyle !== "dictation",
      solved: false
    };
  });

  const { firstWhite: leftFrameMidi, lastWhite: rightFrameMidi } = getSolfegeKeyboardBounds(rootMidi);
  const leftFrameName = getWhiteNoteLabel(((leftFrameMidi % 12) + 12) % 12);
  const rightFrameName = getWhiteNoteLabel(((rightFrameMidi % 12) + 12) % 12);
  const keyBaseName = getKeyDisplayName(state.currentKey, tonality);

  state.currentExercise = {
    type: "melody",
    tonality,
    scale,
    melodyStyle: melodyStyle,
    templateId: template.id,
    meterKey: template.meter || "4/4",
    beatsPerBar: beatsPerBar,
    totalMelodyBeats: Number(template.totalBeats) || 8,
    totalSlots: melodySlots.length,
    rootMidi: rootMidi,
    keyCode: state.currentKey,
    range: range,
    rangeLabel: rangeCfg.label,
    isRandomKey: isRandomKey,
    isMultiOctave: isMultiOctave,
      keyName: `${keyBaseName} (${leftFrameName}–${rightFrameName})`,
      activeSemitones: rangeCfg.semitones,
      cadenceBars: buildContextCadenceBars(rootMidi, tonality),
      melodySlots: melodySlots,
      melodyStep: 0,
      bars: melodySlots
    };
  }

function isNotationGrandMode(mode) {
  return mode === "notation-grand";
}

function isNotationChordMode(mode) {
  return mode === "notation-chords";
}

function getNotationPlayNotes(item) {
  if (Array.isArray(item?.playNotes) && item.playNotes.length > 0) return item.playNotes;
  return item?.noteName ? [item.noteName] : [];
}

// Akkorde lesen (Multiple Choice): Stufe 1 Violin, 2 Bass, 3 + Umkehrungen, 4 Alle Typen & Septakkorde
const NOTATION_CHORD_LEVELS = {
  1: {
    clefs: ["treble"],
    inversions: false,
    sevenths: false,
    minStep: -2,
    maxStep: 10,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2"]
  },
  2: {
    clefs: ["bass"],
    inversions: false,
    sevenths: false,
    minStep: -2,
    maxStep: 10,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2"]
  },
  3: {
    clefs: ["treble", "bass"],
    inversions: true,
    sevenths: false,
    minStep: -2,
    maxStep: 10,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2"]
  },
  4: {
    clefs: ["treble", "bass"],
    inversions: true,
    sevenths: true,
    minStep: -3,
    maxStep: 11,
    qualities: ["maj", "min", "dim", "aug", "sus4", "sus2", "7", "maj7", "m7", "m7b5", "dim7", "mMaj7"]
  }
};

const NOTATION_CHORD_SPECS = {
  maj:   { suffix: "",        steps: [[0, 0], [2, 4], [4, 7]],         isSeventh: false },
  min:   { suffix: "m",       steps: [[0, 0], [2, 3], [4, 7]],         isSeventh: false },
  dim:   { suffix: "°",       steps: [[0, 0], [2, 3], [4, 6]],         isSeventh: false },
  aug:   { suffix: "+",       steps: [[0, 0], [2, 4], [4, 8]],         isSeventh: false },
  sus4:  { suffix: "sus4",    steps: [[0, 0], [3, 5], [4, 7]],         isSeventh: false },
  sus2:  { suffix: "sus2",    steps: [[0, 0], [1, 2], [4, 7]],         isSeventh: false },
  "7":   { suffix: "7",       steps: [[0, 0], [2, 4], [4, 7], [6, 10]], isSeventh: true },
  maj7:  { suffix: "maj7",    steps: [[0, 0], [2, 4], [4, 7], [6, 11]], isSeventh: true },
  m7:    { suffix: "m7",      steps: [[0, 0], [2, 3], [4, 7], [6, 10]], isSeventh: true },
  m7b5:  { suffix: "m7♭5",    steps: [[0, 0], [2, 3], [4, 6], [6, 10]], isSeventh: true },
  dim7:  { suffix: "°7",      steps: [[0, 0], [2, 3], [4, 6], [6, 9]],  isSeventh: true },
  mMaj7: { suffix: "m(maj7)", steps: [[0, 0], [2, 3], [4, 7], [6, 11]], isSeventh: true }
};

const NOTATION_CHORD_QUALITY_ORDER = [
  "maj", "min", "dim", "aug", "sus4", "sus2", "7", "maj7", "m7", "m7b5", "dim7", "mMaj7"
];

const NOTATION_CHORD_FAMILIES_TRIAD = {
  maj:  [["maj", "min", "dim", "sus4"], ["maj", "min", "aug", "sus4"], ["maj", "min", "sus4", "sus2"]],
  min:  [["maj", "min", "dim", "sus4"], ["maj", "min", "dim", "sus2"], ["maj", "min", "aug", "sus4"]],
  dim:  [["maj", "min", "dim", "sus4"], ["min", "dim", "aug", "sus2"]],
  aug:  [["maj", "min", "aug", "sus4"], ["maj", "dim", "aug", "sus2"]],
  sus4: [["maj", "min", "sus4", "sus2"], ["maj", "min", "dim", "sus4"]],
  sus2: [["maj", "min", "sus4", "sus2"], ["maj", "min", "aug", "sus2"]]
};

const NOTATION_CHORD_FAMILIES_FULL = {
  maj:   [["maj", "min", "7", "sus4"], ["maj", "min", "maj7", "sus4"], ["maj", "7", "maj7", "m7"]],
  min:   [["maj", "min", "7", "sus4"], ["min", "m7", "m7b5", "mMaj7"], ["maj", "min", "m7", "7"]],
  dim:   [["maj", "min", "dim", "7"], ["min", "dim", "m7b5", "dim7"]],
  aug:   [["maj", "min", "aug", "7"], ["maj", "aug", "maj7", "7"]],
  sus4:  [["maj", "min", "7", "sus4"], ["maj", "sus4", "sus2", "7"]],
  sus2:  [["maj", "min", "sus4", "sus2"], ["maj", "sus2", "sus4", "7"]],
  "7":   [["maj", "min", "7", "sus4"], ["7", "maj7", "m7", "sus4"], ["maj", "7", "maj7", "m7"]],
  maj7:  [["maj", "7", "maj7", "m7"], ["maj", "maj7", "m7", "mMaj7"]],
  m7:    [["maj", "min", "7", "m7"], ["min", "m7", "m7b5", "dim7"], ["7", "maj7", "m7", "sus4"]],
  m7b5:  [["min", "m7", "m7b5", "dim7"], ["dim", "m7", "m7b5", "7"]],
  dim7:  [["dim", "m7", "m7b5", "dim7"], ["min", "dim", "m7b5", "dim7"]],
  mMaj7: [["min", "m7", "maj7", "mMaj7"], ["maj", "min", "maj7", "mMaj7"]]
};

function makeNotationChordChoiceKey(letter = "C", acc = 0, qualityKey = "maj") {
  const safeLetter = NOTATION_LETTER_PC[letter] !== undefined ? letter : "C";
  const safeAcc = acc > 0 ? 1 : (acc < 0 ? -1 : 0);
  const safeQual = NOTATION_CHORD_SPECS[qualityKey] ? qualityKey : "maj";
  return `${safeLetter}:${safeAcc}|${safeQual}`;
}

function parseNotationChordChoiceKey(choiceKey) {
  const raw = String(choiceKey || "C:0|maj");
  const [rootPart, qualPart] = raw.split("|");
  const [rawLetter, rawAcc] = (rootPart || "C:0").split(":");
  const letter = NOTATION_LETTER_PC[rawLetter] !== undefined ? rawLetter : "C";
  const accNum = parseInt(rawAcc, 10);
  const acc = accNum > 0 ? 1 : (accNum < 0 ? -1 : 0);
  const qualityKey = NOTATION_CHORD_SPECS[qualPart] ? qualPart : "maj";
  return { letter, acc, qualityKey };
}

function formatNotationChordSymbol(letter = "C", acc = 0, qualityKey = "maj") {
  const rootName = formatSpelledNotationNote(letter, acc, 4, false);
  const suffix = NOTATION_CHORD_SPECS[qualityKey]?.suffix ?? "";
  return `${rootName}${suffix}`;
}

function getNotationChordChoiceItem(choiceKey) {
  const { letter, acc, qualityKey } = parseNotationChordChoiceKey(choiceKey);
  const symbol = formatNotationChordSymbol(letter, acc, qualityKey);
  const def = getLocalizedChordDef(qualityKey);
  const spelled = spellNotationChord(letter, acc, qualityKey);
  const midiNotes = spelled
    ? spelled.toneSpecs.map((ts, idx) => 60 + ((ts.pc - spelled.rootPc + 12) % 12) + (idx > 0 && ts.deg >= 7 ? 12 : 0))
    : [60, 64, 67];
  return {
    key: makeNotationChordChoiceKey(letter, acc, qualityKey),
    symbol: symbol,
    roman: symbol,
    short: def.short || symbol,
    label: `${symbol} • ${def.label || def.short}`,
    rootLetter: letter,
    rootAcc: acc,
    rootPc: ((NOTATION_LETTER_PC[letter] + acc) % 12 + 12) % 12,
    qualityKey: qualityKey,
    notes: midiNotes.map(m => midiToNote(m))
  };
}

function spellNotationChord(letter, acc, qualityKey) {
  const spec = NOTATION_CHORD_SPECS[qualityKey];
  if (!spec || NOTATION_LETTER_PC[letter] === undefined) return null;
  const safeAcc = acc > 0 ? 1 : (acc < 0 ? -1 : 0);
  const rootPc = ((NOTATION_LETTER_PC[letter] + safeAcc) % 12 + 12) % 12;
  const rootIdx = NOTATION_LETTERS.indexOf(letter);
  const toneSpecs = [];
  for (const [degOff, semiOff] of spec.steps) {
    const tIdx = (rootIdx + degOff) % 7;
    const tLetter = NOTATION_LETTERS[tIdx];
    const targetPc = (rootPc + semiOff) % 12;
    const toneAcc = ((targetPc - NOTATION_LETTER_PC[tLetter] + 18) % 12) - 6;
    if (Math.abs(toneAcc) > 1) return null;
    toneSpecs.push({ deg: degOff, letterIdx: tIdx, letter: tLetter, acc: toneAcc, pc: targetPc });
  }
  return { letter, acc: safeAcc, rootPc, qualityKey, toneSpecs };
}

function getNotationInversionLabel(inversion) {
  if (inversion === 1) return tr("1. Umkehrung", "1st inversion");
  if (inversion === 2) return tr("2. Umkehrung", "2nd inversion");
  if (inversion === 3) return tr("3. Umkehrung", "3rd inversion");
  return tr("Grundstellung", "Root position");
}

function pickNotationChordQualityFamily(level, targetQualityKey, rootLetter, rootAcc) {
  const cfg = NOTATION_CHORD_LEVELS[level] || NOTATION_CHORD_LEVELS[1];
  const validInPool = cfg.qualities.filter(q => Boolean(spellNotationChord(rootLetter, rootAcc, q)));
  const familyMap = cfg.sevenths ? NOTATION_CHORD_FAMILIES_FULL : NOTATION_CHORD_FAMILIES_TRIAD;
  const templates = familyMap[targetQualityKey] || [];
  const validTemplates = templates.filter(tpl => tpl.every(q => validInPool.includes(q)));
  let group = validTemplates.length > 0
    ? [...validTemplates[Math.floor(Math.random() * validTemplates.length)]]
    : [targetQualityKey];

  for (const q of validInPool) {
    if (group.length >= 4) break;
    if (!group.includes(q)) group.push(q);
  }
  group = group.slice(0, 4);
  group.sort((a, b) => NOTATION_CHORD_QUALITY_ORDER.indexOf(a) - NOTATION_CHORD_QUALITY_ORDER.indexOf(b));
  return group;
}

function pickNotationChordDistractorRoot(targetChord, qualityGroup, keySig, lowestTone, inversion) {
  const { letter: rootLetter, acc: rootAcc, rootPc } = targetChord;
  const rootIdx = NOTATION_LETTERS.indexOf(rootLetter);
  const candidates = [];
  const seen = new Set([`${rootLetter}:${rootAcc}`]);
  const pushCandidate = (letter, acc) => {
    const k = `${letter}:${acc}`;
    if (seen.has(k) || NOTATION_LETTER_PC[letter] === undefined) return;
    const candPc = ((NOTATION_LETTER_PC[letter] + acc) % 12 + 12) % 12;
    if (candPc === rootPc) return;
    seen.add(k);
    candidates.push({ letter, acc });
  };

  // Bei Umkehrungen zuerst den Basston als verlockenden Alternativ-Grundton anbieten
  if (inversion > 0 && lowestTone && lowestTone.letter) {
    pushCandidate(lowestTone.letter, lowestTone.accidental || 0);
    if (keySig !== "none") {
      pushCandidate(lowestTone.letter, getKeySignatureAccidentalForLetter(keySig, lowestTone.letter));
    }
  }

  // Nachbartöne (+1/-1) und Terz-/Schlüssel-Sprünge (+2/-2)
  const stepDeltas = [1, -1, 2, -2, 3, -3, 4, -4];
  // Reihenfolge leicht durchmischen, damit nicht immer derselbe Abstand gewinnt
  for (let i = stepDeltas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [stepDeltas[i], stepDeltas[j]] = [stepDeltas[j], stepDeltas[i]];
  }
  for (const d of stepDeltas) {
    const l = NOTATION_LETTERS[(rootIdx + d + 7) % 7];
    const sigAcc = keySig !== "none" ? getKeySignatureAccidentalForLetter(keySig, l) : 0;
    pushCandidate(l, sigAcc);
    if (sigAcc !== 0) pushCandidate(l, 0);
  }
  // Rückfall auf Stammtöne
  NOTATION_LETTERS.forEach(l => pushCandidate(l, 0));

  // Kein zweiter richtiger Name: E–A–H ist zugleich Esus4 und Asus2, auch C+ und E+ bestehen aus denselben Tönen.
  const getToneSet = chord => chord.toneSpecs.map(tone => tone.pc).sort((a, b) => a - b).join();
  const targetToneSet = getToneSet(targetChord);
  for (const cand of candidates) {
    const chords = qualityGroup.map(q => spellNotationChord(cand.letter, cand.acc, q));
    if (chords.every(chord => chord && getToneSet(chord) !== targetToneSet)) return cand;
  }
  return null;
}

function buildNotationChordItem(ex, prevItem = null) {
  const lvl = Math.max(1, Math.min(4, parseInt(ex.level, 10) || 1));
  const cfg = NOTATION_CHORD_LEVELS[lvl] || NOTATION_CHORD_LEVELS[1];
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const extraRoots = [
    { letter: "F", acc: 1 },
    { letter: "B", acc: -1 },
    { letter: "E", acc: -1 },
    { letter: "A", acc: -1 },
    { letter: "C", acc: 1 }
  ];

  for (let attempt = 0; attempt < 60; attempt++) {
    const clefId = cfg.clefs[Math.floor(Math.random() * cfg.clefs.length)];
    let qualityKey = cfg.qualities[Math.floor(Math.random() * cfg.qualities.length)];
    // Gewichtung: gebräuchliche Typen (Dur, Moll, Dom.7, Maj7, Moll7, Sus4) etwas häufiger
    if (lvl === 4 && Math.random() < 0.45) {
      const coreL4 = ["maj", "min", "7", "sus4", "m7", "maj7"];
      qualityKey = coreL4[Math.floor(Math.random() * coreL4.length)];
    } else if (lvl <= 3 && Math.random() < 0.35) {
      const coreTriad = ["maj", "min", "sus4", "dim"];
      qualityKey = coreTriad[Math.floor(Math.random() * coreTriad.length)];
    }

    let rootLetter = NOTATION_LETTERS[Math.floor(Math.random() * 7)];
    let rootAcc = 0;
    if (keySig !== "none") {
      rootAcc = Math.random() < 0.8
        ? getKeySignatureAccidentalForLetter(keySig, rootLetter)
        : 0;
    } else if ((lvl >= 3 && Math.random() < 0.24) || (lvl === 2 && Math.random() < 0.14)) {
      const pick = extraRoots[Math.floor(Math.random() * extraRoots.length)];
      rootLetter = pick.letter;
      rootAcc = pick.acc;
    }

    // Eindeutige Standard-Grundtöne bevorzugen (keine theoretischen Eis/His/Ces/Fes-Grundtöne)
    if (
      (rootAcc === 1 && (rootLetter === "E" || rootLetter === "B")) ||
      (rootAcc === -1 && (rootLetter === "C" || rootLetter === "F"))
    ) {
      rootAcc = 0;
    }

    const spelled = spellNotationChord(rootLetter, rootAcc, qualityKey);
    if (!spelled) continue;

    const qualityGroup = pickNotationChordQualityFamily(lvl, qualityKey, rootLetter, rootAcc);
    if (qualityGroup.length < 4) continue;

    const size = spelled.toneSpecs.length;
    const inversion = cfg.inversions && Math.random() < 0.65
      ? Math.floor(Math.random() * size)
      : 0;
    const voiced = spelled.toneSpecs.slice(inversion).concat(spelled.toneSpecs.slice(0, inversion));

    const offsets = [0];
    for (let i = 1; i < voiced.length; i++) {
      let d = (voiced[i].letterIdx - voiced[i - 1].letterIdx + 7) % 7;
      if (d === 0) d = 7;
      offsets.push(offsets[i - 1] + d);
    }
    const span = offsets[offsets.length - 1];
    const lowSteps = [];
    for (let s = cfg.minStep; s + span <= cfg.maxStep; s++) {
      const probe = getNotationNoteFromStaffStep(clefId, s, 0);
      if (NOTATION_LETTERS.indexOf(probe.letter) === voiced[0].letterIdx) lowSteps.push(s);
    }
    if (lowSteps.length === 0) continue;
    const baseStep = lowSteps[Math.floor(Math.random() * lowSteps.length)];

    const tones = offsets.map((o, idx) =>
      getNotationNoteFromStaffStep(clefId, baseStep + o, voiced[idx].acc, keySig)
    );
    const symbol = formatNotationChordSymbol(rootLetter, rootAcc, qualityKey);
    const targetChoiceKey = makeNotationChordChoiceKey(rootLetter, rootAcc, qualityKey);

    if (prevItem?.isChord && prevItem.key === targetChoiceKey && prevItem.staffStep === baseStep && attempt < 45) {
      continue;
    }

    const distractorRoot = pickNotationChordDistractorRoot(spelled, qualityGroup, keySig, tones[0], inversion);
    if (!distractorRoot) continue;

    const groupA = qualityGroup.map(q => makeNotationChordChoiceKey(rootLetter, rootAcc, q));
    const groupB = qualityGroup.map(q => makeNotationChordChoiceKey(distractorRoot.letter, distractorRoot.acc, q));
    const choices = Math.random() < 0.5 ? [...groupA, ...groupB] : [...groupB, ...groupA];

    const toneNames = tones.map(t => t.shortName).join(" – ");
    const invDesc = getNotationInversionLabel(inversion);
    return {
      ...tones[0],
      isChord: true,
      key: targetChoiceKey,
      qualityKey: qualityKey,
      rootLetter: rootLetter,
      rootAcc: rootAcc,
      rootPc: spelled.rootPc,
      chordTones: tones,
      pcs: [...new Set(tones.map(t => t.pc))],
      playNotes: tones.map(t => t.noteName),
      chordSymbol: symbol,
      inversion: inversion,
      inversionDesc: invDesc,
      chordSize: size,
      choices: choices,
      displayName: symbol,
      shortName: symbol,
      toneNames: toneNames,
      ledgerDesc: getNotationLedgerDescription(tones[0].staffStep)
    };
  }

  // Rückfall: E-Dur im Violinschlüssel gegen D-Dur-Familie
  const fbTones = [
    getNotationNoteFromStaffStep("treble", 0, 0, keySig),
    getNotationNoteFromStaffStep("treble", 2, 1, keySig),
    getNotationNoteFromStaffStep("treble", 4, 0, keySig)
  ];
  const fbKey = makeNotationChordChoiceKey("E", 0, "maj");
  const fbGroup = ["maj", "min", "dim", "sus4"];
  const fbSymbol = formatNotationChordSymbol("E", 0, "maj");
  return {
    ...fbTones[0],
    isChord: true,
    key: fbKey,
    qualityKey: "maj",
    rootLetter: "E",
    rootAcc: 0,
    rootPc: 4,
    chordTones: fbTones,
    pcs: fbTones.map(t => t.pc),
    playNotes: fbTones.map(t => t.noteName),
    chordSymbol: fbSymbol,
    inversion: 0,
    inversionDesc: getNotationInversionLabel(0),
    chordSize: 3,
    choices: [
      ...fbGroup.map(q => makeNotationChordChoiceKey("E", 0, q)),
      ...fbGroup.map(q => makeNotationChordChoiceKey("G", 0, q))
    ],
    displayName: fbSymbol,
    shortName: fbSymbol,
    toneNames: fbTones.map(t => t.shortName).join(" – "),
    ledgerDesc: getNotationLedgerDescription(fbTones[0].staffStep)
  };
}

function pickNotationGrandClef(ex) {
  const hist = Array.isArray(ex.grandClefHistory) ? ex.grandClefHistory : [];
  let clefId = Math.random() < 0.5 ? "treble" : "bass";
  // Höchstens zwei Noten hintereinander im selben System
  if (hist.length >= 2 && hist[hist.length - 1] === hist[hist.length - 2]) {
    clefId = hist[hist.length - 1] === "treble" ? "bass" : "treble";
  }
  ex.grandClefHistory = [...hist.slice(-3), clefId];
  return clefId;
}

function findNotationStaffStepsForLetter(clefId, letterIdx, minStep, maxStep) {
  const res = [];
  for (let s = minStep; s <= maxStep; s++) {
    const probe = getNotationNoteFromStaffStep(clefId, s, 0);
    if (NOTATION_LETTERS.indexOf(probe.letter) === letterIdx) res.push(s);
  }
  return res;
}

function buildNotationGrandMultiEntry(trebleTones, bassTones, keySig, chordSymbol = "") {
  const sortedBass = [...bassTones].sort((a, b) => a.midi - b.midi);
  const sortedTreble = [...trebleTones].sort((a, b) => a.midi - b.midi);
  const allTones = [...sortedBass, ...sortedTreble].sort((a, b) => a.midi - b.midi);
  const targetMidis = [...new Set(allTones.map(t => t.midi))].sort((a, b) => a - b);
  const pcs = [...new Set(allTones.map(t => t.pc))];
  const lhText = sortedBass.map(t => t.displayName).join("–");
  const rhText = sortedTreble.map(t => t.displayName).join("–");
  const handSummary = `${lhText} + ${rhText}`;
  const displayName = chordSymbol ? `${chordSymbol} (${handSummary})` : handSummary;

  return {
    ...allTones[0],
    isGrandMulti: true,
    isChord: true,
    clefId: "grand",
    keySignatureId: keySig,
    trebleTones: sortedTreble,
    bassTones: sortedBass,
    chordTones: allTones,
    targetMidis,
    pcs,
    playNotes: allTones.map(t => t.noteName),
    chordSymbol: chordSymbol || "",
    displayName,
    shortName: chordSymbol || handSummary,
    toneNames: allTones.map(t => t.displayName).join(" · "),
    handSummary,
    key: `grand:${targetMidis.join(",")}`
  };
}

function pickNotationGrandSingleNote(ex, prevNote = null) {
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const clefId = pickNotationGrandClef(ex);
  if ((ex.level || 1) === 1) {
    return pickRandomNotationNoteItem(clefId, 1, prevNote, keySig);
  }
  // Stufe 2: ±2 Hilfslinien + Versetzungszeichen (♯/♭)
  for (let attempt = 0; attempt < 24; attempt++) {
    const step = -4 + Math.floor(Math.random() * 17); // -4..12 (±2 Hilfslinien)
    const probe = getNotationNoteFromStaffStep(clefId, step, 0, keySig);
    let acc = getKeySignatureAccidentalForLetter(keySig, probe.letter);
    if (keySig === "none" && Math.random() < 0.36) {
      acc = Math.random() < 0.5 ? 1 : -1;
      // Doppelte Enharmonik (Eis/His/Ces/Fes) vermeiden
      if ((probe.letter === "E" || probe.letter === "B") && acc === 1) acc = 0;
      if ((probe.letter === "C" || probe.letter === "F") && acc === -1) acc = 0;
    } else if (keySig !== "none" && Math.random() < 0.14) {
      acc = acc === 0 ? (Math.random() < 0.5 ? 1 : -1) : 0;
      if ((probe.letter === "E" || probe.letter === "B") && acc === 1) acc = getKeySignatureAccidentalForLetter(keySig, probe.letter);
      if ((probe.letter === "C" || probe.letter === "F") && acc === -1) acc = getKeySignatureAccidentalForLetter(keySig, probe.letter);
    }
    const item = getNotationNoteFromStaffStep(clefId, step, acc, keySig);
    if (prevNote && prevNote.midi === item.midi && attempt < 18) continue;
    return item;
  }
  return pickRandomNotationNoteItem(clefId, 2, prevNote, keySig);
}

const GRAND_STAFF_CHORD_ROOTS_EASY = [
  { letter: "C", acc: 0 }, { letter: "D", acc: 0 }, { letter: "E", acc: 0 },
  { letter: "F", acc: 0 }, { letter: "G", acc: 0 }, { letter: "A", acc: 0 },
  { letter: "B", acc: -1 }, { letter: "E", acc: -1 }
];
const GRAND_STAFF_CHORD_ROOTS_ALL = [
  ...GRAND_STAFF_CHORD_ROOTS_EASY,
  { letter: "B", acc: 0 }, { letter: "A", acc: -1 }, { letter: "D", acc: -1 }, { letter: "F", acc: 1 }
];

function buildNotationGrandDyadItem(ex, prevNote = null, extended = false) {
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const bassMin = extended ? -2 : 0;
  const bassMax = extended ? 9 : 8;
  const trebleMin = extended ? -3 : -2;
  const trebleMax = extended ? 10 : 8;
  // Harmonisch angenehme Zweihand-Abstände in diatonischen Stufen (Terz, Quarte, Quinte, Sexte, Oktave, Dezime)
  const goodSemiMod = new Set([0, 3, 4, 5, 7, 8, 9]);

  for (let attempt = 0; attempt < 48; attempt++) {
    const bStep = bassMin + Math.floor(Math.random() * (bassMax - bassMin + 1));
    const tStep = trebleMin + Math.floor(Math.random() * (trebleMax - trebleMin + 1));
    const bProbe = getNotationNoteFromStaffStep("bass", bStep, 0, keySig);
    const tProbe = getNotationNoteFromStaffStep("treble", tStep, 0, keySig);
    let bAcc = getKeySignatureAccidentalForLetter(keySig, bProbe.letter);
    let tAcc = getKeySignatureAccidentalForLetter(keySig, tProbe.letter);
    if (extended && keySig === "none") {
      if (Math.random() < 0.24 && !["E", "B"].includes(bProbe.letter)) bAcc = 1;
      if (Math.random() < 0.24 && !["C", "F"].includes(tProbe.letter)) tAcc = -1;
    }
    const bTone = getNotationNoteFromStaffStep("bass", bStep, bAcc, keySig);
    const tTone = getNotationNoteFromStaffStep("treble", tStep, tAcc, keySig);
    const diff = tTone.midi - bTone.midi;
    if (diff < 7 || diff > 24) continue;
    if (!goodSemiMod.has(((diff % 12) + 12) % 12) && attempt < 36) continue;
    if (prevNote?.isGrandMulti && prevNote.targetMidis?.join(",") === `${bTone.midi},${tTone.midi}` && attempt < 40) continue;
    return buildNotationGrandMultiEntry([tTone], [bTone], keySig);
  }
  const fbBass = getNotationNoteFromStaffStep("bass", 3, 0, keySig);
  const fbTreble = getNotationNoteFromStaffStep("treble", 0, 0, keySig);
  return buildNotationGrandMultiEntry([fbTreble], [fbBass], keySig);
}

function buildNotationGrandChordVoicingItem(ex, prevNote = null, allowSevenths = false) {
  const keySig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  const rootsPool = allowSevenths ? GRAND_STAFF_CHORD_ROOTS_ALL : GRAND_STAFF_CHORD_ROOTS_EASY;
  const qualities = allowSevenths
    ? ["maj", "min", "maj7", "dom7", "min7"]
    : ["maj", "min"];

  for (let attempt = 0; attempt < 60; attempt++) {
    const rSpec = rootsPool[Math.floor(Math.random() * rootsPool.length)];
    const qKey = qualities[Math.floor(Math.random() * qualities.length)];
    const spelled = spellNotationChord(rSpec.letter, rSpec.acc, qKey);
    if (!spelled || !Array.isArray(spelled.toneSpecs) || spelled.toneSpecs.length < 3) continue;

    const specs = spelled.toneSpecs;
    const isSeventh = specs.length >= 4;
    let bassSpecs;
    let trebleSpecs;

    if (isSeventh) {
      // Vierklang auf beide Hände aufgeteilt: (1+5) links + (3+7) rechts oder (1+7) links + (3+5) rechts
      if (Math.random() < 0.55) {
        bassSpecs = [specs[0], specs[2]];
        trebleSpecs = [specs[1], specs[3]];
      } else {
        bassSpecs = [specs[0], specs[3]];
        trebleSpecs = [specs[1], specs[2]];
      }
    } else if (Math.random() < 0.5) {
      // Klassisches Klavier-Voicing: Basston links + Dreiklang rechts (inkl. Umkehrung)
      const inv = Math.floor(Math.random() * 3);
      bassSpecs = [specs[0]];
      trebleSpecs = specs.slice(inv).concat(specs.slice(0, inv));
    } else {
      // Offene 3-stimmige Verteilung auf beide Hände: (1+5) links + (3) rechts oder (1) links + (3+5) rechts
      if (Math.random() < 0.6) {
        bassSpecs = [specs[0], specs[2]];
        trebleSpecs = [specs[1]];
      } else {
        bassSpecs = [specs[0]];
        trebleSpecs = [specs[1], specs[2]];
      }
    }

    const buildHandTones = (clefId, handSpecs, minStep, maxStep) => {
      const offsets = [0];
      for (let i = 1; i < handSpecs.length; i++) {
        let d = (handSpecs[i].letterIdx - handSpecs[i - 1].letterIdx + 7) % 7;
        if (d === 0) d = 7;
        offsets.push(offsets[i - 1] + d);
      }
      const span = offsets[offsets.length - 1];
      if (span > 7) return null; // pro Hand höchstens eine Oktave Spannweite
      const candidates = findNotationStaffStepsForLetter(clefId, handSpecs[0].letterIdx, minStep, maxStep - span);
      if (candidates.length === 0) return null;
      const baseStep = candidates[Math.floor(Math.random() * candidates.length)];
      return offsets.map((o, idx) => getNotationNoteFromStaffStep(clefId, baseStep + o, handSpecs[idx].acc, keySig));
    };

    const bassTones = buildHandTones("bass", bassSpecs, -1, 8);
    const trebleTones = buildHandTones("treble", trebleSpecs, -2, 9);
    if (!bassTones || !trebleTones) continue;
    // Keine überkreuzten Hände
    if (trebleTones[0].midi <= bassTones[bassTones.length - 1].midi + 1) continue;

    const symbol = formatNotationChordSymbol(rSpec.letter, rSpec.acc, qKey);
    const entry = buildNotationGrandMultiEntry(trebleTones, bassTones, keySig, symbol);
    if (prevNote?.isGrandMulti && prevNote.key === entry.key && attempt < 48) continue;
    return entry;
  }

  // Rückfall: C-Dur (C3 links + E4–G4 rechts)
  const fbBass = [getNotationNoteFromStaffStep("bass", 3, 0, keySig)];
  const fbTreble = [
    getNotationNoteFromStaffStep("treble", 0, 0, keySig),
    getNotationNoteFromStaffStep("treble", 2, 0, keySig)
  ];
  return buildNotationGrandMultiEntry(fbTreble, fbBass, keySig, "C");
}

function buildNotationGrandItem(ex, prevNote = null) {
  const lvl = Math.max(1, Math.min(5, parseInt(ex?.level, 10) || 1));
  if (lvl <= 2) return pickNotationGrandSingleNote(ex, prevNote);
  if (lvl === 3) return buildNotationGrandDyadItem(ex, prevNote, false);
  if (lvl === 4) return buildNotationGrandChordVoicingItem(ex, prevNote, false);
  // Stufe 5: Meisterstufe Blattspiel – Mix aus Zweiklängen, Dreiklängen & Septakkorden in beiden Systemen
  const roll = Math.random();
  if (roll < 0.22) return buildNotationGrandDyadItem(ex, prevNote, true);
  return buildNotationGrandChordVoicingItem(ex, prevNote, true);
}

function buildNextNotationQueueNote(ex, prevNote = null) {
  if (isNotationChordMode(ex.type)) return buildNotationChordItem(ex, prevNote);
  if (isNotationGrandMode(ex.type)) {
    return buildNotationGrandItem(ex, prevNote);
  }
  let clefId = ex.baseClefId || "treble";
  if (ex.isMixedClef && !state.exam?.active) {
    // Im Schlüssel-Mix alle 3 Noten geordnet den Schlüssel wechseln (mit kleinem Wechsel-Schlüssel)
    ex.mixedCounter = (ex.mixedCounter || 0);
    if (prevNote && ex.mixedCounter > 0 && ex.mixedCounter % 3 === 0) {
      const nextIdx = ((ex.mixedClefCursor || 0) + 1) % NOTATION_ACTIVE_CLEFS.length;
      ex.mixedClefCursor = nextIdx;
    }
    clefId = NOTATION_ACTIVE_CLEFS[ex.mixedClefCursor || 0];
    ex.mixedCounter += 1;
  }
  return pickRandomNotationNoteItem(clefId, ex.level, prevNote, ex.keySignatureId || "none");
}

/**
 * Die Notenreihe hat keine Taktstriche: Ein Versetzungszeichen gilt also für alle folgenden Noten an derselben Stelle.
 * Weicht eine davon ab (F nach Fis), bekommt sie ihr eigenes Zeichen und behält es beim Weiterrücken.
 */
function markNotationQueueSigns(ex) {
  const valid = new Map();
  const mark = tone => {
    const place = `${tone.clefId}|${tone.staffStep}`;
    const needsSign = !tone.shownAccidental && valid.has(place) && valid.get(place) !== tone.accidental;
    valid.set(place, tone.accidental);
    return needsSign ? { ...tone, shownAccidental: tone.accidental || "nat" } : tone;
  };
  ex.notationQueue.forEach((item, idx, queue) => {
    if (item.isGrandMulti) {
      const trebleTones = item.trebleTones.map(mark);
      const bassTones = item.bassTones.map(mark);
      queue[idx] = { ...item, trebleTones, bassTones, chordTones: [...bassTones, ...trebleTones].sort((a, b) => a.midi - b.midi) };
    } else if (item.isChord) {
      const chordTones = item.chordTones.map(mark);
      queue[idx] = { ...item, chordTones, shownAccidental: chordTones[0].shownAccidental };
    } else {
      queue[idx] = mark(item);
    }
  });
}

function populateNotationExerciseQueue(ex) {
  if (!ex) return;
  if (ex.isNotationEntry) return populateNotationBuild(ex);
  if (ex.isIntervalReading) return populateNotationInterval(ex);
  const isGrandMultiLvl = Boolean(ex.isGrandStaff && (ex.level || 1) >= 3);
  const queueLen = state.exam?.active ? 1 : ((ex.isChordReading || isGrandMultiLvl) ? 5 : NOTATION_QUEUE_SIZE);
  ex.notationQueue = [];
  ex.mixedCounter = 0;
  for (let i = 0; i < queueLen; i++) {
    const prev = i > 0 ? ex.notationQueue[i - 1] : null;
    ex.notationQueue.push(buildNextNotationQueueNote(ex, prev));
  }
  markNotationQueueSigns(ex);
  ex.targetItem = ex.notationQueue[0] || null;
  ex.choices = ex.isChordReading && Array.isArray(ex.targetItem?.choices) ? [...ex.targetItem.choices] : [];
  ex.keyName = getLocalizedNotationClefName(ex.targetItem?.clefId || ex.baseClefId || "treble");
}

const _notationSymbolsRecentIds = [];

function shuffleNotationArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateNotationSymbolsExercise(levelOverride = null) {
  const lvl = Math.max(1, Math.min(5, parseInt(levelOverride ?? state.settings.notationDifficulty, 10) || 1));
  const scope = `notation-symbols:${lvl}`;
  // Heruntergezählt wird nur einmal pro Aufgabe, in pickSessionReviewKey()

  const levelPool = lvl === 5
    ? NOTATION_TERMS_CATALOG
    : NOTATION_TERMS_CATALOG.filter(item => item.level === lvl);
  const allowFlow = lvl === 4 || lvl === 5;
  const flowChance = lvl === 4 ? 0.34 : 0.18;

  // Fällige Wiederholung aus dem Sitzungs-Gedächtnis bevorzugen
  const allReviewKeys = [
    ...levelPool.map(e => `term:${e.id}`),
    ...(allowFlow ? NOTATION_FLOW_SCENARIOS.map(s => `flow:${s.id}`) : [])
  ];
  const lastId = _notationSymbolsRecentIds[_notationSymbolsRecentIds.length - 1] || null;
  const dueReviewKey = pickSessionReviewKey(scope, allReviewKeys, lastId);

  let chosenFlow = null;
  let chosenEntry = null;

  if (dueReviewKey && dueReviewKey.startsWith("flow:") && allowFlow) {
    const fid = dueReviewKey.slice(5);
    chosenFlow = NOTATION_FLOW_SCENARIOS.find(s => s.id === fid) || null;
  } else if (dueReviewKey && dueReviewKey.startsWith("term:")) {
    const tid = dueReviewKey.slice(5);
    chosenEntry = levelPool.find(e => e.id === tid) || null;
  }

  if (!chosenFlow && !chosenEntry) {
    if (allowFlow && Math.random() < flowChance) {
      const flowCandidates = NOTATION_FLOW_SCENARIOS.filter(s => !_notationSymbolsRecentIds.slice(-3).includes(`flow:${s.id}`));
      const pool = flowCandidates.length ? flowCandidates : NOTATION_FLOW_SCENARIOS;
      chosenFlow = pickWeightedReviewItem(scope, pool, s => `flow:${s.id}`);
    } else {
      const recentWindow = Math.min(6, Math.max(2, Math.floor(levelPool.length / 2)));
      const recentSlice = _notationSymbolsRecentIds.slice(-recentWindow);
      const fresh = levelPool.filter(e => !recentSlice.includes(`term:${e.id}`));
      const pool = fresh.length ? fresh : levelPool;
      chosenEntry = pickWeightedReviewItem(scope, pool, e => `term:${e.id}`);
    }
  }

  let ex;
  if (chosenFlow) {
    const recentKey = `flow:${chosenFlow.id}`;
    _notationSymbolsRecentIds.push(recentKey);
    if (_notationSymbolsRecentIds.length > 16) _notationSymbolsRecentIds.shift();

    const flowTxt = getNotationFlowText(chosenFlow.id);
    const choiceObjs = shuffleNotationArray([
      { key: chosenFlow.correctOrder, text: chosenFlow.correctOrder, isCorrect: true },
      ...chosenFlow.wrongOrders.slice(0, 3).map(ord => ({ key: ord, text: ord, isCorrect: false }))
    ]);

    ex = {
      type: "notation-symbols",
      isNotationSymbols: true,
      level: lvl,
      promptKind: "flow-order",
      reviewScope: scope,
      reviewKey: recentKey,
      flowScenarioId: chosenFlow.id,
      promptTitle: flowTxt.title,
      promptQuestion: flowTxt.prompt,
      choices: choiceObjs.map(c => c.key),
      symbolChoiceMeta: Object.fromEntries(choiceObjs.map(c => [c.key, {
        key: c.key,
        text: c.text,
        isFlowOrder: true
      }])),
      targetItem: {
        key: chosenFlow.correctOrder,
        displayName: chosenFlow.correctOrder,
        termLabel: flowTxt.title,
        explanation: flowTxt.desc,
        tip: "",
        flowScenarioId: chosenFlow.id
      },
      isSolved: false,
      hintRevealed: false,
      notationPanelState: "",
      advanceTimerId: null,
      advanceToken: 0,
      bars: []
    };
  } else {
    const entry = chosenEntry || levelPool[0];
    const recentKey = `term:${entry.id}`;
    _notationSymbolsRecentIds.push(recentKey);
    if (_notationSymbolsRecentIds.length > 16) _notationSymbolsRecentIds.shift();

    // Fragetyp wählen: „meaning-to-symbol“ (~38 % wenn visuell starkes Symbol & genug Symbol-Distraktoren im Pool)
    const symbolCandidatesPool = levelPool.filter(e => e.id !== entry.id && e.canBeSymbolChoice);
    const useMeaningToSymbol = Boolean(entry.canBeSymbolChoice && symbolCandidatesPool.length >= 3 && Math.random() < 0.38);
    const promptKind = useMeaningToSymbol ? "meaning-to-symbol" : "symbol-to-meaning";

    // 3 plausible Distraktoren bauen (zuerst confusables, dann gleiche Gruppe, dann Gesamtpool)
    const distractors = [];
    const addCandidate = (cand) => {
      if (!cand || cand.id === entry.id) return;
      if (distractors.some(d => d.id === cand.id)) return;
      if (useMeaningToSymbol && !cand.canBeSymbolChoice) return;
      // Sicherstellen, dass keine zwei Kacheln denselben Text haben
      const candTxt = getNotationTermText(cand.id).short;
      const entryTxt = getNotationTermText(entry.id).short;
      if (!useMeaningToSymbol && (candTxt === entryTxt || distractors.some(d => getNotationTermText(d.id).short === candTxt))) return;
      distractors.push(cand);
    };

    shuffleNotationArray(entry.confusables || []).forEach(cid => {
      if (distractors.length < 3) addCandidate(getNotationTermEntry(cid));
    });
    if (distractors.length < 3) {
      shuffleNotationArray(levelPool.filter(e => e.group === entry.group)).forEach(c => {
        if (distractors.length < 3) addCandidate(c);
      });
    }
    if (distractors.length < 3) {
      shuffleNotationArray(NOTATION_TERMS_CATALOG.filter(e => e.group === entry.group)).forEach(c => {
        if (distractors.length < 3) addCandidate(c);
      });
    }
    if (distractors.length < 3) {
      shuffleNotationArray(NOTATION_TERMS_CATALOG).forEach(c => {
        if (distractors.length < 3) addCandidate(c);
      });
    }

    const allEntries = shuffleNotationArray([entry, ...distractors.slice(0, 3)]);
    const targetTxt = getNotationTermText(entry.id);

    const choiceMeta = {};
    allEntries.forEach(item => {
      const itemTxt = getNotationTermText(item.id);
      choiceMeta[item.id] = {
        key: item.id,
        term: getNotationTermTitle(item),
        abbr: item.abbr,
        svgKey: item.svgKey,
        short: itemTxt.short,
        isSvgChoice: useMeaningToSymbol
      };
    });

    ex = {
      type: "notation-symbols",
      isNotationSymbols: true,
      level: lvl,
      promptKind: promptKind,
      reviewScope: scope,
      reviewKey: recentKey,
      termId: entry.id,
      svgKey: entry.svgKey,
      group: entry.group,
      promptTitle: getNotationTermTitle(entry),
      promptAbbr: entry.abbr,
      promptQuestion: useMeaningToSymbol ? targetTxt.short : "",
      choices: allEntries.map(e => e.id),
      symbolChoiceMeta: choiceMeta,
      targetItem: {
        key: entry.id,
        displayName: useMeaningToSymbol ? `${getNotationTermTitle(entry)} (${entry.abbr})` : targetTxt.short,
        termLabel: getNotationTermTitle(entry),
        abbr: entry.abbr,
        shortMeaning: targetTxt.short,
        explanation: targetTxt.desc,
        tip: targetTxt.tip,
        svgKey: entry.svgKey
      },
      isSolved: false,
      hintRevealed: false,
      notationPanelState: "",
      advanceTimerId: null,
      advanceToken: 0,
      bars: []
    };
  }

  state.currentExercise = ex;
}

function refreshNotationSymbolExerciseLocalization(ex) {
  if (!ex || !ex.isNotationSymbols) return;
  if (ex.promptKind === "flow-order" && ex.flowScenarioId) {
    const flowTxt = getNotationFlowText(ex.flowScenarioId);
    ex.promptTitle = flowTxt.title;
    ex.promptQuestion = flowTxt.prompt;
    if (ex.targetItem) {
      ex.targetItem.termLabel = flowTxt.title;
      ex.targetItem.explanation = flowTxt.desc;
    }
    return;
  }
  const entry = getNotationTermEntry(ex.termId);
  if (!entry) return;
  const targetTxt = getNotationTermText(entry.id);
  const useMeaningToSymbol = ex.promptKind === "meaning-to-symbol";
  ex.promptQuestion = useMeaningToSymbol ? targetTxt.short : "";
  if (ex.targetItem) {
    ex.targetItem.displayName = useMeaningToSymbol ? `${getNotationTermTitle(entry)} (${entry.abbr})` : targetTxt.short;
    ex.targetItem.shortMeaning = targetTxt.short;
    ex.targetItem.explanation = targetTxt.desc;
    ex.targetItem.tip = targetTxt.tip;
  }
  if (ex.symbolChoiceMeta) {
    Object.keys(ex.symbolChoiceMeta).forEach(cid => {
      const cEntry = getNotationTermEntry(cid);
      if (cEntry) {
        ex.symbolChoiceMeta[cid].short = getNotationTermText(cid).short;
      }
    });
  }
}

function generateNotationExercise(modeOverride = state.settings.mode) {
  if (state.currentExercise?.isChordReading || state.currentExercise?.isIntervalReading) {
    cancelNotationTileAdvance(state.currentExercise);
  }
  if (state.currentExercise?.isNotationSymbols && typeof cancelNotationSymbolAdvance === "function") {
    cancelNotationSymbolAdvance(state.currentExercise);
  }
  const mode = isNotationMode(modeOverride) ? modeOverride : "notation-treble";
  if (isNotationTheoryMode(mode)) {
    state.currentExercise = generateNotationTheoryExercise(mode);
    return;
  }
  if (isNotationSymbolsMode(mode)) {
    generateNotationSymbolsExercise();
    return;
  }
  const isGrand = isNotationGrandMode(mode);
  const maxLvl = getNotationMaxLevel(mode);
  const lvl = Math.max(1, Math.min(maxLvl, parseInt(getExerciseModeCurrentLevel(mode), 10) || 1));
  const keyMode = normalizeNotationKeyMode(state.settings.notationKeyMode);
  const initialKeySig = resolveNotationKeySignatureId(keyMode);
  const isMixed = mode === "notation-mixed";
  const initialClef = isMixed
    ? NOTATION_ACTIVE_CLEFS[Math.floor(Math.random() * NOTATION_ACTIVE_CLEFS.length)]
    : (isNotationChordMode(mode) ? (NOTATION_CHORD_LEVELS[lvl]?.clefs?.[0] || "treble") : getNotationClefFromMode(mode));
  const lvlCfg = NOTATION_LEVELS[Math.min(4, lvl)] || NOTATION_LEVELS[1];

  const ex = {
    type: mode,
    level: lvl,
    notationKeyMode: keyMode,
    keySignatureId: initialKeySig,
    keySignaturePhraseProgress: 0,
    keySignaturePhraseLength: NOTATION_KEY_PHRASE_LEN,
    allowAccidentals: Boolean(lvlCfg.allowAccidentals || (isGrand && lvl >= 2) || initialKeySig !== "none"),
    isMixedClef: isMixed,
    isGrandStaff: isGrand,
    isChordReading: isNotationChordMode(mode),
    isNotationEntry: isNotationEntryMode(mode),
    isMelodyEntry: mode === "notation-melody-entry",
    isChordBuilding: mode === "notation-chord-build",
    isIntervalReading: isNotationIntervalMode(mode),
    chordFoundPcs: [],
    grandFoundMidis: [],
    chordAdvanceLock: false,
    chordAdvanceToken: 0,
    chordAdvanceTimerId: null,
    choices: [],
    grandClefHistory: [],
    baseClefId: initialClef,
    mixedClefCursor: Math.max(0, NOTATION_ACTIVE_CLEFS.indexOf(initialClef)),
    mixedCounter: 0,
    rootMidi: 60,
    notationQueue: [],
    notationSolvedCount: 0,
    notationSkippedCount: 0,
    notationDidShift: false,
    notationPanelState: "",
    notationLastFeedback: null,
    targetItem: null,
    bars: []
  };

  populateNotationExerciseQueue(ex);
  state.currentExercise = ex;
}

function refreshNotationQueueLocalization(ex) {
  if (!ex || !Array.isArray(ex.notationQueue)) return;
  if (ex.isNotationEntry) return updateNotationEntryQueue(ex);
  if (ex.isIntervalReading) return localizeNotationInterval(ex);
  const exSig = normalizeNotationKeySigId(ex.keySignatureId || "none");
  ex.notationQueue = ex.notationQueue.map(n => {
    if (n?.isGrandMulti && Array.isArray(n.trebleTones) && Array.isArray(n.bassTones)) {
      const sig = n.keySignatureId || exSig;
      const trebleTones = n.trebleTones.map(t =>
        getNotationNoteFromStaffStep("treble", t.staffStep, t.accidental, sig, t.shownAccidental)
      );
      const bassTones = n.bassTones.map(t =>
        getNotationNoteFromStaffStep("bass", t.staffStep, t.accidental, sig, t.shownAccidental)
      );
      return buildNotationGrandMultiEntry(trebleTones, bassTones, sig, n.chordSymbol || "");
    }
    if (n?.isChord && Array.isArray(n.chordTones)) {
      const sig = n.keySignatureId || exSig;
      const tones = n.chordTones.map(t =>
        getNotationNoteFromStaffStep(t.clefId, t.staffStep, t.accidental, sig, t.shownAccidental)
      );
      const symbol = formatNotationChordSymbol(n.rootLetter || "C", n.rootAcc || 0, n.qualityKey || "maj");
      return {
        ...tones[0],
        isChord: true,
        key: n.key,
        qualityKey: n.qualityKey,
        rootLetter: n.rootLetter,
        rootAcc: n.rootAcc,
        rootPc: n.rootPc,
        chordTones: tones,
        pcs: [...new Set(tones.map(t => t.pc))],
        playNotes: tones.map(t => t.noteName),
        chordSymbol: symbol,
        inversion: n.inversion || 0,
        inversionDesc: getNotationInversionLabel(n.inversion || 0),
        chordSize: tones.length,
        choices: Array.isArray(n.choices) ? [...n.choices] : [],
        displayName: symbol,
        shortName: symbol,
        toneNames: tones.map(t => t.shortName).join(" – "),
        ledgerDesc: getNotationLedgerDescription(tones[0].staffStep)
      };
    }
    return getNotationNoteFromStaffStep(n.clefId, n.staffStep, n.accidental, n.keySignatureId || exSig, n.shownAccidental);
  });
  ex.targetItem = ex.notationQueue[0] || null;
  if (ex.isChordReading && ex.targetItem) {
    ex.choices = Array.isArray(ex.targetItem.choices) ? [...ex.targetItem.choices] : [];
  }
  if (ex.targetItem) {
    ex.keyName = getLocalizedNotationClefName(ex.targetItem.clefId);
  }
}

function refreshCadenceEndingExerciseLabels(ex) {
  ex.keyName = getKeyDisplayName(state.currentKey, ex.tonality || "major");
  (ex.bars || []).forEach(bar => {
    const def = getLocalizedDegreeDef(bar.key);
    if (def) {
      bar.symbol = def.roman;
      bar.label = def.label;
      bar.short = def.short;
    }
  });
  const endDef = getLocalizedCadenceEndingDef(ex.targetItem?.key, ex.tonality);
  if (endDef && ex.targetItem) Object.assign(ex.targetItem, endDef);
}

function refreshCadenceExerciseLabels(ex) {
  ex.keyName = getKeyDisplayName(state.currentKey, ex.tonality || "major");
  (ex.bars || []).forEach(bar => {
    const def = getLocalizedDegreeDef(bar.key);
    if (def) {
      bar.symbol = def.roman;
      bar.label = def.label;
      bar.short = def.short;
    }
  });
}

function refreshChordQualityExerciseLabels(ex) {
  const def = getLocalizedChordDef(ex.targetItem?.key);
  if (!def) return;
  const rootMidi = ex.targetItem.rootMidi;
  const rootKey = ex.rootKey || state.currentKey;
  const notesDisplay = formatChordGermanNotes(rootMidi, ex.offsets || def.offsets, rootKey, ex.toneDegrees || getChordToneDegrees(ex.targetItem?.key));
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(rootKey)).replace(/[0-9]/g, "");
  ex.keyName = `${getChordRootLabel()} ${rootDisplay}`;
  Object.assign(ex.targetItem, def, { displayMain: notesDisplay });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = notesDisplay;
    ex.bars[0].label = def.label;
    ex.bars[0].short = def.short;
  }
}

function refreshChordInversionsExerciseLabels(ex) {
  const invDef = getLocalizedChordInversionDef(ex.targetItem?.key);
  const chordDef = getLocalizedChordDef(ex.chordKey);
  if (!invDef || !chordDef) return;
  const rootMidi = ex.targetItem.rootMidi;
  const rootKey = ex.rootKey || state.currentKey;
  const midis = ex.targetItem.midis || [];
  const noteDisplay = formatChordMidiNoteList(midis, rootMidi, rootKey, ex.targetItem.toneDegrees || null).join(" · ");
  const slashTitle = formatInversionChordTitle(rootMidi, rootKey, ex.chordKey, ex.targetItem.bassMidi, invDef.stepIndex);
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(rootKey)).replace(/[0-9]/g, "");
  const solvedShort = `${slashTitle} • ${invDef.short}`;
  const fullLabel = `${invDef.label} • ${slashTitle} (${chordDef.short})`;
  ex.keyName = `${getChordRootLabel()} ${rootDisplay}`;
  Object.assign(ex.targetItem, invDef, {
    label: fullLabel,
    displayMain: noteDisplay,
    slashTitle: slashTitle
  });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = noteDisplay;
    ex.bars[0].label = fullLabel;
    ex.bars[0].short = solvedShort;
  }
}

function refreshChordTypeInversionExerciseLabels(ex) {
  const rootMidi = ex.targetItem?.rootMidi;
  const rootKey = ex.rootKey || state.currentKey;
  const texts = buildChordTypeInversionTexts(ex.targetItem?.key, rootMidi, rootKey, ex.targetItem?.midis || [], ex.targetItem?.bassMidi, ex.targetItem?.toneDegrees || null);
  if (!texts) return;
  const rootDisplay = midiToGermanNote(rootMidi, FLAT_KEYS.has(rootKey)).replace(/[0-9]/g, "");
  ex.keyName = `${getChordRootLabel()} ${rootDisplay}`;
  Object.assign(ex.targetItem, texts.item, {
    key: ex.targetItem.key,
    symbol: texts.slashTitle,
    label: texts.fullLabel,
    displayMain: texts.noteDisplay,
    slashTitle: texts.slashTitle
  });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = texts.noteDisplay;
    ex.bars[0].label = texts.fullLabel;
    ex.bars[0].short = texts.solvedShort;
  }
}

function refreshIntervalExerciseLabels(ex) {
  const def = getLocalizedIntervalDef(ex.targetItem?.key);
  if (!def) return;
  const refDisplayNote = spellMidiOnLetter(ex.effectiveRootMidi, ex.refLetter, true);
  const targetDisplayNote = spellMidiOnLetter(ex.targetMidi, ex.targetLetter, true);
  ex.keyName = `${tr("Ausgangston", "Starting note")} ${refDisplayNote.replace(/[0-9]/g, "")}`;
  if (ex.isMelodic && ex.bars?.length >= 2) {
    ex.bars[0].symbol = refDisplayNote;
    ex.bars[0].short = tr("Ausgangston", "Starting Note");
    ex.bars[0].label = ex.isMelodicDown ? tr("Ausgangston (Hoch)", "Starting Note (High)") : tr("Ausgangston (Ton 1)", "Starting Note (Note 1)");
    ex.bars[1].symbol = targetDisplayNote;
    ex.bars[1].short = def.short;
    ex.bars[1].label = def.label;
  } else if (ex.type === "interval-drone" && ex.bars?.length >= 2) {
    ex.bars[0].symbol = refDisplayNote;
    ex.bars[0].short = tr("Streicher-Fläche", "Strings Pad");
    ex.bars[0].label = tr("Grundton (Streicher-Fläche)", "Root (Strings Pad)");
    ex.bars[1].symbol = targetDisplayNote;
    ex.bars[1].short = def.short;
    ex.bars[1].label = def.label;
  } else if (ex.bars?.[0]) {
    ex.bars[0].symbol = `${refDisplayNote} + ${targetDisplayNote}`;
    ex.bars[0].short = def.short;
    ex.bars[0].label = def.label;
  }
  Object.assign(ex.targetItem, def, { displayMain: ex.bars[ex.targetIndex]?.symbol || targetDisplayNote });
  if (state.wrongAnswerData && state.wrongAnswerData.target === ex.targetItem && state.wrongAnswerData.chosen?.key) {
    const refreshedChosen = getLocalizedIntervalDef(state.wrongAnswerData.chosen.key);
    if (refreshedChosen) {
      state.wrongAnswerData.chosen = { ...state.wrongAnswerData.chosen, ...refreshedChosen };
    }
  }
}

function refreshRhythmMeterExerciseLabels(ex) {
  const def = getLocalizedRhythmMeter(ex.targetItem?.key);
  if (!def) return;
  ex.keyName = tr("Metrum", "Meter");
  Object.assign(ex.targetItem, def, { displayMain: def.symbol });
  (ex.bars || []).forEach(b => {
    b.symbol = def.symbol;
    b.short = def.short;
    b.label = def.label;
  });
}

function refreshProdToneExerciseLabels(ex) {
  const def = getLocalizedProdFreq(ex.targetItem?.key);
  if (!def) return;
  ex.levelLabel = getLocalizedProdLevelLabel("tone", ex.level);
  ex.keyName = tr("Sinuston", "Sine Wave");
  Object.assign(ex.targetItem, def, { displayMain: def.symbol });
  if (ex.bars?.[0]) {
    ex.bars[0].symbol = def.symbol;
    ex.bars[0].short = def.short;
    ex.bars[0].label = def.label;
  }
}

function refreshProdEqNoiseExerciseLabels(ex) {
  const def = getLocalizedProdFreq(ex.targetItem?.key);
  if (!def) return;
  ex.levelLabel = getLocalizedProdLevelLabel("eq", ex.level);
  ex.keyName = formatEqParamsLabel(ex.boostDb, ex.q);
  Object.assign(ex.targetItem, def, { displayMain: def.symbol });
  if (ex.bars?.[0]) {
    ex.bars[0].short = tr("ohne EQ", "no EQ");
    ex.bars[0].label = tr("Tippen für neutrales Rauschen", "Tap for neutral noise");
  }
  if (ex.bars?.[1]) {
    ex.bars[1].symbol = def.symbol;
    ex.bars[1].short = def.short;
    ex.bars[1].label = def.label;
  }
}

function refreshModesExerciseLabels(ex) {
  const key = ex.chosenKey || ex.targetItem?.key;
  const def = getLocalizedModeDef(key);
  if (!def) return;
  const modeKind = ex.modeKind || (ex.type === "modes-char" ? "char" : (ex.type === "modes-cadence" ? "cadence" : "scale"));
  const kindLabel = modeKind === "char"
    ? tr("Charakterton", "Color Tone")
    : (modeKind === "cadence" ? tr("Kadenz", "Chord Loop", { ja: "コードループ", ko: "코드 루프", hu: "Akkordkör" }) : tr("Tonleiter", "Scale"));
  ex.levelLabel = getLocalizedModeLevelLabel(modeKind, ex.level);
  ex.keyName = `${tr("Grundton", "Root")} ${ex.rootLabel}`;
  Object.assign(ex.targetItem, def, { displayMain: def.roman });
  if (ex.bars?.[0]) {
    ex.bars[0].short = tr("Anker-Quinte", "Anchor Fifth");
    ex.bars[0].label = tf("Neutraler Ausgangsklang ({root}5)", "Neutral open fifth ({root}5)", { root: ex.rootLabel });
  }
  if (ex.bars?.[1]) {
    ex.bars[1].symbol = def.roman;
    ex.bars[1].short = def.short;
    ex.bars[1].label = `${kindLabel} (${ex.rootLabel})`;
  }
}

function refreshRhythmDictationExerciseLabels(ex) {
  ex.keyName = ex.meterKey || "4/4";
  (ex.rhythmSlots || []).forEach((slot, i) => {
    const cell = getLocalizedRhythmCell(slot.cellKey);
    if (cell) slot.cell = cell;
    if (ex.bars?.[i]) {
      ex.bars[i].short = ex.byBar ? tf("Takt {n}", "Bar {n}", { n: i + 1 }) : `${tr("Schlag", "Beat")} ${i + 1}`;
      ex.bars[i].label = ex.bars[i].short;
    }
  });
  const curSlot = ex.rhythmSlots?.[ex.rhythmStep || 0];
  if (curSlot) ex.targetItem = curSlot.cell;
}

function refreshRhythmTapExerciseLabels(ex) {
  ex.levelLabel = getLocalizedRhythmTapLevel(ex.level)?.label || ex.levelLabel;
  (ex.tapSlots || []).forEach((slot, i) => {
    const cell = getLocalizedRhythmCell(slot.cellKey);
    if (cell) {
      slot.cell = cell;
      if (ex.bars?.[i]) {
        ex.bars[i].short = cell.short;
        ex.bars[i].label = cell.label;
      }
    }
  });
  if (ex.tapSlots?.[0]) ex.targetItem = ex.tapSlots[0].cell;
}

function refreshRhythmGrooveExerciseLabels(ex) {
  const key = ex.targetItem?.key;
  if (ex.grooveKind === "style") {
    const def = getLocalizedRhythmGroove(key);
    if (!def) return;
    ex.keyName = tr("4/4 Groove", "4/4 Groove");
    Object.assign(ex.targetItem, def, { displayMain: def.roman });
    (ex.bars || []).forEach(b => {
      b.symbol = def.roman;
      b.short = def.short;
      b.label = def.label;
    });
  } else if (ex.grooveKind === "offbeat") {
    const def = getLocalizedRhythmOffbeat(key);
    if (!def) return;
    ex.keyName = tr("Akzent-Takt", "Accent Bar");
    Object.assign(ex.targetItem, def, { displayMain: def.roman });
    if (ex.bars?.[0]) {
      ex.bars[0].short = tr("Puls", "Pulse");
      ex.bars[0].label = tr("Referenz-Takt", "Reference Bar");
    }
    if (ex.bars?.[1]) {
      ex.bars[1].symbol = def.roman;
      ex.bars[1].short = def.short;
      ex.bars[1].label = def.label;
    }
  } else {
    const def = getLocalizedRhythmMicroTiming(key);
    if (!def) return;
    ex.keyName = ex.level >= 4 ? tr("Profi ±28 ms", "Pro ±28 ms") : tr("Pocket ±55 ms", "Pocket ±55 ms");
    Object.assign(ex.targetItem, def, { displayMain: def.roman });
    if (ex.bars?.[0]) {
      ex.bars[0].symbol = def.roman;
      ex.bars[0].short = def.short;
      ex.bars[0].label = def.label;
    }
  }
}

function refreshSolfegeExerciseLabels(ex) {
  const keyCode = ex.keyCode || state.currentKey;
  const tonality = ex.tonality || "major";
  const { firstWhite: leftFrameMidi, lastWhite: rightFrameMidi } = getSolfegeKeyboardBounds(ex.rootMidi);
  const leftFrameName = getWhiteNoteLabel(((leftFrameMidi % 12) + 12) % 12);
  const rightFrameName = getWhiteNoteLabel(((rightFrameMidi % 12) + 12) % 12);
  ex.keyName = `${getKeyDisplayName(keyCode, tonality)} (${leftFrameName}–${rightFrameName})`;
  if (ex.targetItem?.key) {
    const baseStep = getSolfegeScaleSteps(tonality, ex.scale).find(s => s.key === ex.targetItem.key);
    ex.targetItem.label = getLocalizedSolfegeStepLabel(ex.targetItem.key, baseStep?.label || ex.targetItem.label);
  }
  ex.bars = buildContextCadenceBars(ex.rootMidi, tonality);
}

function refreshMelodyExerciseLabels(ex) {
  const keyCode = ex.keyCode || state.currentKey;
  const rangeCfg = getLocalizedMelodyRange(ex.range) || getLocalizedMelodyRange("do-fa");
  const { firstWhite: leftFrameMidi, lastWhite: rightFrameMidi } = getSolfegeKeyboardBounds(ex.rootMidi);
  const leftFrameName = getWhiteNoteLabel(((leftFrameMidi % 12) + 12) % 12);
  const rightFrameName = getWhiteNoteLabel(((rightFrameMidi % 12) + 12) % 12);
  ex.rangeLabel = rangeCfg.label;
  ex.keyName = `${getKeyDisplayName(keyCode, ex.tonality)} (${leftFrameName}–${rightFrameName})`;
  ex.cadenceBars = buildContextCadenceBars(ex.rootMidi, ex.tonality);
  (ex.melodySlots || []).forEach(slot => {
    const baseStep = getSolfegeScaleSteps(ex.tonality, ex.scale).find(s => s.key === slot.key);
    slot.label = getLocalizedSolfegeStepLabel(slot.key, baseStep?.label || slot.label);
    slot.germanNote = getKeyNoteName(ex, slot.playedMidi, MELODY_DEGREE_INDEX[slot.key]);
  });
}

function refreshExerciseLocalization(ex) {
  if (typeof renderStageStreakUI === "function") renderStageStreakUI();
  if (!ex) return;
  const registeredRefresh = getExerciseModeHandler(ex.type, "refreshLabels");
  if (typeof registeredRefresh === "function") {
    registeredRefresh(ex);
  }
}

function generateNotationTheoryExercise(mode) {
  const level = Math.min(getNotationMaxLevel(mode), Number(getExerciseModeCurrentLevel(mode)) || 1);
  const pool = getNotationTheoryPool(mode, level);
  const last = getLastTargetKeyForType(mode);
  const fresh = pool.filter(k => k !== last);
  const key = state.listenOnly?.active || state.exam?.active
    ? fresh[Math.floor(Math.random() * fresh.length)]
    : pickTargetKeyWithSessionReview(mode, pool.length === 2 ? pool : fresh, last);
  const ex = {
    type: mode, level, reviewScope: mode, reviewKey: key, targetItem: getNotationTheoryChoice(mode, key),
    bars: [], isSolved: false
  };
  let alternatives = pool.filter(k => k !== key);
  if (mode === "notation-key-id") {
    const [kind, signature] = key.split(":");
    ex.minor = kind === "minor";
    ex.keySignatureId = signature;
    ex.baseClefId = level === 1 || level === 3 || Math.random() < 0.5 ? "treble" : "bass";
    alternatives = alternatives.filter(k => k.startsWith(kind + ":"));
  } else if (mode === "notation-scales") {
    // Natürliche Grundtöne C4 bis A4 erfordern in keiner Leiter Doppelvorzeichen.
    ex.rootStep = Math.floor(Math.random() * 6) - 2;
  } else {
    ex.meterVariant = Math.floor(Math.random() * 4);
    ex.groups = notationMeterBar(key, ex.meterVariant);
  }
  // Im Drill den Vergleichspartner anbieten. Bei gleicher Taktsumme zählt die Gruppierung.
  const drill = state.focusDrill?.scope === mode ? state.focusDrill.keys : [];
  const rank = candidate => {
    if (drill.includes(candidate)) return 0;
    if (mode === "notation-meter") {
      const sum = meter => NOTATION_METER_GROUPS[meter].reduce((a, b) => a + b, 0);
      if (sum(key) === sum(candidate)) return 1;
    }
    return 2;
  };
  const sorted = shuffleNotationArray(alternatives).sort((a, b) => rank(a) - rank(b));
  ex.choices = shuffleNotationArray([key, ...sorted.slice(0, 3)]);
  return ex;
}
