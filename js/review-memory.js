// Übungs-Gedächtnis: Fehler kommen in der Sitzung wieder, schwache Aufgaben häufiger
"use strict";

// ---------- SITZUNGS-GEDÄCHTNIS ----------
// Verwechselte Intervalle, Akkorde, Kadenz-Stufen, Modi, Solfège-Stufen, Noten, Taktarten und
// Frequenzbänder kommen in den nächsten Aufgaben gezielt wieder dran – nie direkt hintereinander:
// - Fehler: frühestens 2–3 Aufgaben später, nach dem ersten Treffer mit wachsendem Abstand (5–8, dann 8–11).
// - Gelöscht wird ein Eintrag erst nach 2 Treffern auf Anhieb (3, wenn er mehrmals verwechselt wurde).
// - Kontrast: Die fälschlich gewählte Antwort kommt ebenfalls einmal wieder, damit beide Seiten
//   einer Verwechslung (z. B. kleine/große Sexte) geübt werden.
// Das Sitzungs-Gedächtnis liegt nur im Arbeitsspeicher. Über Neustarts hinweg wirken die
// Schwächen-Gewichte (siehe unten), die lokal im Profil liegen. Keine Anzeige, keine Punkte.
const SESSION_REVIEW_HITS_NEEDED = 2;
const SESSION_REVIEW_HITS_NEEDED_REPEATED = 3; // bei mehrfach verwechselten Elementen
const SESSION_REVIEW_MAX_PER_SCOPE = 6;
const SESSION_REVIEW_PICK_CHANCE = 0.6;   // Chance, ein fälliges Element einzustreuen
const SESSION_REVIEW_OVERDUE = -2;         // so viele Aufgaben „überfällig“ → wird sicher eingestreut
const sessionReviewMemory = new Map();     // scope -> Map(key -> entry)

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
// Format & Prüfung: sanitizeReviewWeights() in js/profile-schema.js ({ scope: { key: [gewicht, tag] } }).
const REVIEW_WEIGHT_MISS = 1;
const REVIEW_WEIGHT_CONTRAST = 0.5;
const REVIEW_WEIGHT_HIT = 0.5;            // Abzug pro Treffer auf Anhieb
const REVIEW_WEIGHT_HALF_LIFE_DAYS = 4;      // auch in sanitizeReviewWeights() (js/profile-schema.js)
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

// ---------- VERWECHSLUNGEN (profile.reviewConfusions, Format siehe js/profile-schema.js) ----------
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
