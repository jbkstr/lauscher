/**
 * Lauscher • Zwei Profile zusammenführen („Profil laden“ → „Zusammenführen“)
 * - Nichts geht verloren: Stufen, Prüfungen und Meilensteine gelten mit dem besseren Stand, Mixe, gemerkte Übungen,
 *   Metronom-Vorlagen und eigene Themes kommen dazu. Einstellungen bleiben, wie sie auf diesem Gerät sind.
 * - Übungsstatistik zählt Geräte zusammen, aber nichts doppelt: profile.practiceShares merkt sich, welcher Teil der
 *   Summen von welchem anderen Gerät stammt. Der eigene Anteil ist immer der Rest und wird nirgends mitgeschrieben.
 *   Dieselbe Sicherung darf deshalb beliebig oft und in beide Richtungen geladen werden.
 * - Was vor Schema 35 entstand, hat keine Herkunft und steht unter PRACTICE_SHARE_BASE. Zwei Geräte könnten es schon
 *   durch eine Sicherung gemeinsam haben, darum gilt dort je Tag der höhere Wert statt der Summe.
 */
"use strict";

const PRACTICE_SHARE_BASE = "base";
const PRACTICE_SHARE_ID_RE = /^[a-z0-9]{12}$/;
const PRACTICE_SHARES_MAX = 16;

// ---------- Anteile rechnen ----------
const SHARE_SUM = (a, b) => a + b;
const SHARE_REST = (a, b) => Math.max(0, a - b);

function createEmptyPracticeShares() {
  return { id: "", devices: {} };
}

function sanitizePracticeShare(raw) {
  const src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const toCount = (v, max) => Math.min(max, Math.max(0, Math.round(Number(v)) || 0));
  return {
    counts: sanitizePracticeDayCounts(src.counts),
    seconds: sanitizePracticeDaySeconds(src.seconds),
    log: sanitizePracticeDayLog(src.log),
    solved: toCount(src.solved, 1000000),
    rounds: toCount(src.rounds, 100000)
  };
}

function isEmptyPracticeShare(share) {
  return !share.solved && !share.rounds
    && ![share.counts, share.seconds, share.log].some(days => Object.keys(days).length);
}

function getPracticeShareLastDay(share) {
  return [share.counts, share.seconds, share.log].flatMap(days => Object.keys(days)).sort().pop() || "";
}

function sanitizePracticeShares(raw) {
  const out = createEmptyPracticeShares();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  if (typeof raw.id === "string" && PRACTICE_SHARE_ID_RE.test(raw.id)) out.id = raw.id;
  const devices = raw.devices && typeof raw.devices === "object" && !Array.isArray(raw.devices) ? raw.devices : {};
  Object.entries(devices)
    .filter(([id]) => id === PRACTICE_SHARE_BASE || PRACTICE_SHARE_ID_RE.test(id))
    .map(([id, share]) => [id, sanitizePracticeShare(share)])
    .filter(([, share]) => !isEmptyPracticeShare(share))
    // Bei zu vielen Geräten fallen die am längsten nicht benutzten heraus, nie der Stand ohne Herkunft
    .sort((a, b) => (b[0] === PRACTICE_SHARE_BASE) - (a[0] === PRACTICE_SHARE_BASE)
      || getPracticeShareLastDay(b[1]).localeCompare(getPracticeShareLastDay(a[1])))
    .slice(0, PRACTICE_SHARES_MAX)
    .forEach(([id, share]) => { out.devices[id] = share; });
  return out;
}

function combineShareDays(a, b, op) {
  const out = {};
  for (const day of new Set([...Object.keys(a), ...Object.keys(b)])) out[day] = op(a[day] || 0, b[day] || 0);
  return out;
}

function combineShareLogs(a, b, op) {
  const out = {};
  for (const day of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const [x, y] = [a[day] || {}, b[day] || {}];
    const modes = {};
    for (const mode of new Set([...Object.keys(x.modes || {}), ...Object.keys(y.modes || {})])) {
      const [p, q] = [x.modes?.[mode] || [0, 0], y.modes?.[mode] || [0, 0]];
      modes[mode] = [op(p[0], q[0]), op(p[1], q[1])];
    }
    out[day] = {
      modes,
      warmups: op(x.warmups || 0, y.warmups || 0),
      dailyRound: op === SHARE_REST ? Boolean(x.dailyRound && !y.dailyRound) : Boolean(x.dailyRound || y.dailyRound)
    };
  }
  return out;
}

function combinePracticeShares(a, b, op) {
  return sanitizePracticeShare({
    counts: combineShareDays(a.counts, b.counts, op),
    seconds: combineShareDays(a.seconds, b.seconds, op),
    log: combineShareLogs(a.log, b.log, op),
    solved: op(a.solved, b.solved),
    rounds: op(a.rounds, b.rounds)
  });
}

/** Die Summen eines Profils in der Form eines Anteils */
function getPracticeTotals(profile) {
  const stats = profile?.achievements?.stats || {};
  return sanitizePracticeShare({
    counts: stats.practiceDayCounts,
    seconds: stats.practiceDaySeconds,
    log: stats.practiceDayLog,
    solved: stats.solvedCount,
    rounds: stats.dailyRoundsCompleted
  });
}

/** Was auf dem Gerät dieses Profils selbst geübt wurde: in Sicherungen ausgeschrieben, sonst Summen minus alle anderen */
function getOwnPracticeShare(profile) {
  const { id, devices } = sanitizePracticeShares(profile?.practiceShares);
  if (id && devices[id]) return devices[id];
  return Object.values(devices).reduce((rest, share) => combinePracticeShares(rest, share, SHARE_REST), getPracticeTotals(profile));
}

/** Schema 35: Alles Bisherige hat keine Herkunft. */
function createBasePracticeShares(rawProfile) {
  return sanitizePracticeShares({ devices: { [PRACTICE_SHARE_BASE]: getPracticeTotals(rawProfile) } });
}

// ---------- Sicherung schreiben und ersetzen ----------
/** Zufällige Kennung, die nichts über das Gerät verrät */
function createPracticeShareId() {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = new Uint8Array(12);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") crypto.getRandomValues(bytes);
  else bytes.forEach((_, i) => { bytes[i] = Math.floor(Math.random() * 256); });
  return Array.from(bytes, b => chars[b % chars.length]).join("");
}

/** Anteile für die Sicherungsdatei, samt dem eigenen. Die Kennung entsteht erst mit der ersten Sicherung, in der einer steht. */
function buildPracticeSharesForExport(profile) {
  const shares = sanitizePracticeShares(profile.practiceShares);
  const own = getOwnPracticeShare(profile);
  if (isEmptyPracticeShare(own)) return shares;
  if (!shares.id) {
    shares.id = createPracticeShareId();
    profile.practiceShares = { ...shares, devices: { ...shares.devices } };
    saveUserProfile(profile, { silent: true });
  }
  shares.devices[shares.id] = own;
  return shares;
}

/**
 * Nach „Ersetzen“: Alles Geladene gehört dem Gerät, von dem die Sicherung stammt. Dieses hier beginnt mit einem leeren
 * Anteil und bekommt bei der nächsten Sicherung eine neue Kennung, auch wenn es seine eigene Sicherung zurücklädt.
 */
function adoptPracticeShares(profile) {
  const shares = sanitizePracticeShares(profile.practiceShares);
  if (shares.id) {
    const own = getOwnPracticeShare(profile);
    if (!isEmptyPracticeShare(own)) shares.devices[shares.id] = own;
  }
  profile.practiceShares = { id: "", devices: shares.devices };
}

// ---------- Zusammenführen ----------
function mergePracticeTotals(local, remote) {
  const mine = sanitizePracticeShares(local.practiceShares);
  const theirs = sanitizePracticeShares(remote.practiceShares);
  let own = getOwnPracticeShare(local);
  const incoming = { ...theirs.devices };
  const remoteOwn = getOwnPracticeShare(remote);
  // Ohne Kennung war es nie eine Sicherung eines anderen Geräts, sondern ein früherer Stand von hier
  if (theirs.id) incoming[theirs.id] = remoteOwn;
  else own = combinePracticeShares(own, remoteOwn, Math.max);
  if (mine.id && incoming[mine.id]) own = combinePracticeShares(own, incoming[mine.id], Math.max);
  delete incoming[mine.id];

  const devices = { ...mine.devices };
  delete devices[mine.id];
  for (const [id, share] of Object.entries(incoming)) {
    devices[id] = devices[id] ? combinePracticeShares(devices[id], share, Math.max) : share;
  }
  const shares = sanitizePracticeShares({ id: mine.id, devices });
  return { shares, totals: Object.values(shares.devices).reduce((sum, share) => combinePracticeShares(sum, share, SHARE_SUM), own) };
}

/** Übrige Werte der Meilensteine: Listen vereinen, Ja bleibt Ja, sonst gilt der höhere bzw. spätere Wert. */
function mergeAchievementStats(own, other) {
  const out = {};
  for (const [field, fallback] of Object.entries(createDefaultAchievementsData().stats)) {
    const [a, b] = [own[field] ?? fallback, other[field] ?? fallback];
    if (Array.isArray(fallback)) out[field] = [...new Set([...a, ...b])];
    else if (typeof fallback === "boolean") out[field] = a || b;
    else if (typeof fallback === "object") out[field] = a;
    else out[field] = a > b ? a : b;
  }
  return out;
}

/** Inhalt ohne Kennung und Änderungszeit, zum Vergleichen */
function getEntryContent(entry) {
  const { id, updatedAt, ...content } = entry;
  return JSON.stringify(content);
}

/**
 * Vereint zwei Listen mit Kennungen. Gleicher Inhalt steht nur einmal da. Bei gleicher Kennung gilt die spätere Änderung,
 * ohne bekannte Zeit bleiben beide Fassungen. Hier gelöschte Vorlagen kommen unverändert nicht zurück.
 */
function mergeEntryLists(own, incoming, max, isDefault = () => false) {
  const out = own.slice();
  let skipped = 0;
  for (const entry of incoming) {
    if (isDefault(entry) || out.some(e => getEntryContent(e) === getEntryContent(entry))) continue;
    const idx = out.findIndex(e => e.id === entry.id);
    if (idx >= 0) {
      const [here, there] = [out[idx].updatedAt || 0, entry.updatedAt || 0];
      if (there > here || isDefault(out[idx])) {
        out[idx] = entry;
        continue;
      }
      if (here > there) continue;
    }
    if (out.length >= max) {
      skipped += 1;
      continue;
    }
    let id = entry.id;
    for (let n = 2; out.some(e => e.id === id); n++) id = `${entry.id.slice(0, 44)}_${n}`;
    out.push({ ...entry, id });
  }
  return { list: out, skipped };
}

/**
 * Eigene Themes haben drei feste Plätze, ihre Kennung nennt nur den Platz. Gleicher Name heißt deshalb gleiches Theme, die
 * spätere Fassung gilt. Namen aus der Vorgabe („Eigenes Theme 1“) sagen nichts aus, dort zählen nur die Farben.
 */
function mergeCustomThemes(own, incoming) {
  const out = own.slice();
  let skipped = 0;
  const isNamed = theme => !/^[1-3]\b|[1-3]$/.test(theme.name); // die Vorgabe beginnt oder endet in jeder Sprache mit dem Platz
  for (const theme of incoming.filter(Boolean)) {
    const colors = JSON.stringify(theme.colors);
    if (out.some(t => t && t.name === theme.name && JSON.stringify(t.colors) === colors)) continue;
    const same = isNamed(theme) ? out.findIndex(t => t && t.name === theme.name) : -1;
    if (same >= 0) {
      if ((theme.updatedAt || 0) > (out[same].updatedAt || 0)) out[same] = sanitizeCustomThemeEntry({ ...theme, id: null }, same);
      continue;
    }
    const free = out.indexOf(null);
    if (free < 0) skipped += 1;
    else out[free] = sanitizeCustomThemeEntry({ ...theme, id: null }, free);
  }
  return { list: out, skipped };
}

/** { schlüssel: eintrag } vereinen, isNewer(eintrag, vorhandener) entscheidet bei gleichem Schlüssel */
function mergeRecordMaps(own, incoming, isNewer) {
  const out = { ...own };
  for (const [key, rec] of Object.entries(incoming)) {
    if (!out[key] || isNewer(rec, out[key])) out[key] = rec;
  }
  return out;
}

function mergeScopeMaps(own, incoming) {
  const out = { ...own };
  for (const [scope, entries] of Object.entries(incoming)) {
    out[scope] = mergeRecordMaps(own[scope] || {}, entries, (a, b) => a[1] > b[1] || (a[1] === b[1] && a[0] > b[0]));
  }
  return out;
}

function isNewerHearingComparison(a, b) {
  const rank = series => [series.followUp ? 1 : 0, (series.followUp || series.baseline).day];
  const [x, y] = [rank(a), rank(b)];
  return x[0] > y[0] || (x[0] === y[0] && x[1] > y[1]);
}

/**
 * Führt das Profil einer Sicherung (remoteRaw) mit dem dieses Geräts zusammen, ohne eines der beiden zu ändern.
 * skipped: so viele Mixe, Übungen, Vorlagen und Themes passten nicht mehr in ihre Listen.
 */
function mergeProfiles(localRaw, remoteRaw) {
  const local = sanitizeUserProfile(localRaw);
  const remote = sanitizeUserProfile(remoteRaw);
  // Stufen, Kurztests, freigeschaltete Meilensteine, Prüfungsverlauf und gesehene Anleitungen wie zwischen zwei Tabs
  const merged = mergeExternalProfileChanges(local, remote);
  const { shares, totals } = mergePracticeTotals(local, remote);
  merged.practiceShares = shares;
  merged.achievements = {
    unlocked: merged.achievements.unlocked,
    keptTitles: [...local.achievements.keptTitles, ...remote.achievements.keptTitles],
    keptThemes: [...local.achievements.keptThemes, ...remote.achievements.keptThemes],
    stats: {
      ...mergeAchievementStats(local.achievements.stats, remote.achievements.stats),
      practiceDayCounts: totals.counts,
      practiceDaySeconds: totals.seconds,
      practiceDayLog: totals.log,
      solvedCount: totals.solved,
      dailyRoundsCompleted: totals.rounds
    }
  };

  let skipped = 0;
  const take = result => {
    skipped += result.skipped;
    return result.list;
  };
  const defaultMixes = createDefaultMixes().map(sanitizeMixEntry);
  merged.mixes = take(mergeEntryLists(local.mixes, remote.mixes, MIXES_MAX,
    mix => defaultMixes.some(d => d.id === mix.id && getEntryContent(d) === getEntryContent(mix))));
  merged.savedExercises = take(mergeEntryLists(local.savedExercises, remote.savedExercises, SAVED_EXERCISES_MAX));
  // Mitgelieferte Vorlagen lassen sich nicht ändern, ihr Name hängt aber von der Sprache ab
  const defaultMetronomeIds = createDefaultMetronomeProfiles().map(p => p.id);
  merged.metronomeProfiles = take(mergeEntryLists(local.metronomeProfiles, remote.metronomeProfiles, METRONOME_PROFILES_MAX,
    p => defaultMetronomeIds.includes(p.id)));
  merged.customThemes = take(mergeCustomThemes(local.customThemes, remote.customThemes));

  merged.examRefresh = mergeRecordMaps(local.examRefresh, remote.examRefresh, (a, b) => a[2] > b[2] || (a[2] === b[2] && a[0] > b[0]));
  merged.hearingComparisons = mergeRecordMaps(local.hearingComparisons, remote.hearingComparisons, isNewerHearingComparison);
  merged.reviewWeights = mergeScopeMaps(local.reviewWeights, remote.reviewWeights);
  merged.reviewConfusions = mergeScopeMaps(local.reviewConfusions, remote.reviewConfusions);
  merged.singAlongIntroCounts = mergeRecordMaps(local.singAlongIntroCounts, remote.singAlongIntroCounts, (a, b) => a > b);
  // Einmal gesehene Hinweise nicht wiederholen
  for (const key of ["singAlongIntroDone", "modesRootHintSeen", "chordRootHintSeen", "chordRootChangeSeen",
    "intervalRootChangeSeen", "majorMinorBreakSeen", "cadenceKeyHintSeen"]) {
    merged[key] = local[key] || remote[key];
  }
  // Was hier noch leer ist, kommt aus der Sicherung
  merged.name = local.name || remote.name;
  merged.dailyRoundNewLevel = local.dailyRoundNewLevel || remote.dailyRoundNewLevel;
  merged.singVoiceRange = local.singVoiceRange || remote.singVoiceRange;
  if (!local.learningPath.activeId) merged.learningPath = remote.learningPath;
  if (!local.hasPracticed) merged.practice = remote.practice;
  merged.hasPracticed = local.hasPracticed || remote.hasPracticed;
  return { profile: sanitizeUserProfile(merged), skipped };
}

/** Gibt es hier schon etwas, das beim Ersetzen verloren ginge? */
function hasProfileDataToMerge(profile = state?.profile) {
  if (!profile) return false;
  return Object.keys(profile.levelStats || {}).length > 0
    || (profile.examHistory || []).length > 0
    || Object.keys(profile.achievements?.unlocked || {}).length > 0
    || (profile.savedExercises || []).length > 0
    || (profile.customThemes || []).some(Boolean)
    || hasStoredPracticeStats(profile);
}
