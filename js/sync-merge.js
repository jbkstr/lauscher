/**
 * Lauscher • Abgleich zwischen Geräten: gemeinsamer Stand und Drei-Wege-Vergleich (reine Logik, Ablauf: js/device-sync.js)
 * - Gemeinsam sind Name, Instrumente, Ziele, Lernfortschritt, Prüfungen, Statistik, Mixe, gemerkte Übungen, Vorlagen und
 *   eigene Themes. Darstellung, Klang und App-Einstellungen bleiben je Gerät und gehen nicht mit.
 * - Jedes Gerät merkt sich als „base“ Prüfsummen des zuletzt gemeinsamen Stands. Nur so lässt sich „hier gelöscht“ von
 *   „dort neu“ unterscheiden. Was sich nur auf einer Seite geändert hat, gilt. Für den Rest entscheidet mergeProfiles.
 * - Listeneinträge zählen nach Inhalt, nicht nach Kennung: Ein geänderter Mix ist „alter weg, neuer da“.
 * - statsEpoch zählt, wie oft die Übungsstatistik gelöscht wurde. Der höhere Wert gilt, der andere Stand fällt weg.
 */
"use strict";

// Bei Änderungen am Aufbau erhöhen: Ältere Fassungen der App pausieren dann den Abgleich, statt Neues zu verwerfen
const SYNC_PAYLOAD_VERSION = 1;
const SYNC_SHARED_FIELDS = Object.freeze(["name", "role", "instruments", "focus", "focuses", "weeklyGoalDays", "dailyRoundLength",
  "dailyRoundNewLevel", "learningPath", "selectedTitleId", "singVoiceRange"]);
const SYNC_SHARED_MAPS = Object.freeze(["levelStats", "pathChecks", "examRefresh", "hearingComparisons", "reviewWeights",
  "reviewConfusions", "practice"]);
// Nur Ja oder höchster Wert, deshalb ohne Vergleich mit dem letzten Stand
const SYNC_GROWING_FIELDS = Object.freeze(["hasPracticed", "seenTutorials", "singAlongIntroCounts", "singAlongIntroDone", "modesRootHintSeen",
  "chordRootHintSeen", "chordRootChangeSeen", "intervalRootChangeSeen", "majorMinorBreakSeen", "cadenceKeyHintSeen"]);
// Aus den Anteilen der Geräte errechnet, steht beim Vergleichen deshalb nicht für sich
const SYNC_DERIVED_STATS = Object.freeze(["practiceDayCounts", "practiceDaySeconds", "practiceDayLog", "solvedCount", "dailyRoundsCompleted"]);
const SYNC_OVERFLOW_MAX = 60;

const SYNC_LISTS = Object.freeze({
  mixes: { sanitize: sanitizeMixEntry, content: getEntryContent, name: entry => entry.id },
  savedExercises: { sanitize: sanitizeSavedExerciseEntry, content: getEntryContent, name: entry => entry.id },
  metronomeProfiles: { sanitize: sanitizeMetronomeProfileEntry, content: getEntryContent, name: entry => entry.id },
  // Eigene Themes haben je Gerät andere Plätze, Kennung und Platz sagen nichts aus. Abgeleitete Farben rechnet jedes Gerät selbst
  customThemes: {
    sanitize: raw => {
      const { name, colors, updatedAt } = sanitizeCustomThemeEntry(raw, 0);
      return { name, colors, updatedAt };
    },
    content: theme => stableStringify([theme.name, theme.colors]),
    name: theme => theme.name
  }
});

// ---------- Vergleichen ----------
/** JSON mit sortierten Schlüsseln: gleicher Inhalt ergibt auf jedem Gerät denselben Text */
function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(v => stableStringify(v === undefined ? null : v)).join(",")}]`;
  if (!value || typeof value !== "object") return JSON.stringify(value ?? null);
  return `{${Object.keys(value).filter(k => value[k] !== undefined).sort()
    .map(k => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(",")}}`;
}

/** Kurze Prüfsumme (cyrb53) zum Erkennen von Änderungen, keine Verschlüsselung. "" steht für „nicht vorhanden“. */
function getSyncHash(value) {
  if (value === undefined) return "";
  const text = typeof value === "string" ? value : stableStringify(value);
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

/** Mitgelieferte Mixe und Vorlagen hat jedes Gerät selbst */
function isSyncDefaultEntry(list, entry) {
  if (list === "metronomeProfiles") return createDefaultMetronomeProfiles().some(p => p.id === entry.id);
  return list === "mixes" && createDefaultMixes().map(sanitizeMixEntry)
    .some(d => d.id === entry.id && getEntryContent(d) === getEntryContent(entry));
}

/** Einträge einer Liste ohne Doppeltes und Mitgeliefertes, ohne Obergrenze (die gilt erst beim Übernehmen) */
function readSyncList(list, raw) {
  const spec = SYNC_LISTS[list];
  const seen = new Set();
  return (Array.isArray(raw) ? raw : []).slice(0, 200)
    .map((entry, idx) => entry && typeof entry === "object" ? spec.sanitize(entry, idx) : null)
    .filter(entry => {
      if (!entry || isSyncDefaultEntry(list, entry) || seen.has(spec.content(entry))) return false;
      seen.add(spec.content(entry));
      return true;
    });
}

// ---------- Gemeinsamer Stand ----------
/** Karten als { schlüssel: wert }, der Prüfungsverlauf nach Kennung der Prüfung */
function getSyncMaps(profile) {
  const maps = Object.fromEntries(SYNC_SHARED_MAPS.map(field => [field, profile[field] || {}]));
  maps.examHistory = Object.fromEntries((profile.examHistory || []).filter(e => e?.id).map(e => [e.id, e]));
  return maps;
}

function setSyncMapEntry(profile, field, key, value) {
  if (field === "examHistory") {
    profile.examHistory = profile.examHistory.filter(e => e.id !== key);
    if (value !== undefined) profile.examHistory.push(value);
    profile.examHistory.sort((a, b) => b.completedAt - a.completedAt);
  } else if (value === undefined) {
    delete profile[field][key];
  } else {
    profile[field][key] = value;
  }
}

/** Ohne Übungsstatistik enden die Zähler einer Stufe beim Ziel. Dann zählt auch beim Vergleichen nur der gekürzte Stand. */
function getSyncMapHash(field, value, statsOn) {
  if (field === "levelStats" && value && !statsOn) {
    return getSyncHash(stripPracticeStats({ levelStats: { x: value.slice() } }).levelStats.x);
  }
  return getSyncHash(value);
}

function createSyncBase(shared, heldLists, statsOn) {
  const { profile } = shared;
  return {
    fields: Object.fromEntries(SYNC_SHARED_FIELDS.map(f => [f, getSyncHash(profile[f])])),
    maps: Object.fromEntries(Object.entries(getSyncMaps(profile)).map(([field, map]) =>
      [field, Object.fromEntries(Object.entries(map).map(([key, value]) => [key, getSyncMapHash(field, value, statsOn)]))])),
    // Nur was wirklich auf beiden Seiten steht. Was hier keinen Platz fand, gilt sonst beim nächsten Mal als gelöscht
    lists: Object.fromEntries(Object.keys(SYNC_LISTS).map(list => {
      const held = new Set(heldLists[list].map(SYNC_LISTS[list].content));
      return [list, shared.lists[list].map(SYNC_LISTS[list].content).filter(c => held.has(c)).map(c => getSyncHash(c))];
    }))
  };
}

/**
 * Erstes Verbinden: Name, Ziele und eingestellte Stufen kommen von den anderen Geräten, sofern dort etwas steht.
 * Alles Übrige gilt als neu und wird vereint.
 */
function createJoinBase(local, remote) {
  const defaults = sanitizeUserProfile(createDefaultProfile());
  const isEmpty = f => stableStringify(remote[f]) === stableStringify(defaults[f]);
  return {
    fields: Object.fromEntries(SYNC_SHARED_FIELDS.map(f => [f, getSyncHash((isEmpty(f) ? remote : local)[f])])),
    maps: { practice: Object.fromEntries(Object.entries(local.practice)
      .filter(([key]) => remote.practice[key] !== undefined)
      .map(([key, value]) => [key, getSyncHash(value)])) },
    lists: {}
  };
}

/** Der Teil eines Profils, der für alle Geräte gilt. lists: vollständige Listen, auch über die Obergrenze hinaus */
function createSharedState(profile, lists, statsEpoch) {
  const shared = {};
  [...SYNC_SHARED_FIELDS, ...SYNC_SHARED_MAPS, ...SYNC_GROWING_FIELDS, "examHistory", "achievements", "practiceShares"]
    .forEach(field => { shared[field] = profile[field]; });
  return { profile: shared, lists, statsEpoch };
}

/** Text zum Vergleichen zweier gemeinsamer Stände: Reihenfolgen, Kennungen und Errechnetes spielen keine Rolle */
function getSharedFingerprint({ profile, lists, statsEpoch }) {
  const sortText = arr => arr.slice().sort();
  const stats = Object.fromEntries(Object.entries(profile.achievements.stats)
    .filter(([field]) => !SYNC_DERIVED_STATS.includes(field))
    .map(([field, value]) => [field, Array.isArray(value) ? sortText(value) : value]));
  const growing = Object.fromEntries(SYNC_GROWING_FIELDS.map(f => [f, Array.isArray(profile[f]) ? sortText(profile[f]) : profile[f]]));
  return getSyncHash({
    fields: SYNC_SHARED_FIELDS.map(f => profile[f]),
    maps: getSyncMaps(profile),
    growing,
    achievements: { unlocked: profile.achievements.unlocked, titles: sortText(profile.achievements.keptTitles), themes: sortText(profile.achievements.keptThemes), stats },
    shares: profile.practiceShares.devices,
    lists: Object.keys(SYNC_LISTS).map(list => sortText(lists[list].map(SYNC_LISTS[list].content))),
    statsEpoch
  });
}

function serializeSharedState(shared) {
  return JSON.stringify({ version: SYNC_PAYLOAD_VERSION, schemaVersion: PROFILE_SCHEMA_VERSION, ...shared });
}

/** Liest einen entschlüsselten Stand. error: "newer" (andere Geräte haben eine neuere App-Fassung) oder "invalid" */
function parseSharedState(text) {
  let raw = null;
  try {
    raw = JSON.parse(text);
  } catch (_err) {}
  const isObject = v => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  if (!isObject(raw) || !isObject(raw.profile) || !isObject(raw.lists)) return { error: "invalid" };
  if (Number(raw.version) > SYNC_PAYLOAD_VERSION || Number(raw.schemaVersion) > PROFILE_SCHEMA_VERSION) return { error: "newer" };
  const lists = Object.fromEntries(Object.keys(SYNC_LISTS).map(list => [list, readSyncList(list, raw.lists[list])]));
  let profile = null;
  try {
    profile = sanitizeUserProfile(migrateUserProfileSchema({ ...raw.profile, schemaVersion: raw.schemaVersion, mixes: [], savedExercises: [], metronomeProfiles: [], customThemes: [] }));
  } catch (_err) {
    return { error: "invalid" };
  }
  return createSharedState(profile, lists, Math.max(0, Math.round(Number(raw.statsEpoch)) || 0));
}

// ---------- Drei-Wege-Vergleich ----------
/** Was sich nur auf einer Seite geändert hat, bekommt die andere, auch ein Löschen. Ändert beide Profile. */
function applyOneSidedChanges(local, remote, base, statsOn) {
  for (const field of SYNC_SHARED_FIELDS) {
    const known = base.fields[field];
    if (getSyncHash(local[field]) === known) local[field] = remote[field];
    else if (getSyncHash(remote[field]) === known) remote[field] = local[field];
  }
  const [mine, theirs] = [getSyncMaps(local), getSyncMaps(remote)];
  for (const field of Object.keys(mine)) {
    const known = base.maps[field] || {};
    for (const key of new Set([...Object.keys(mine[field]), ...Object.keys(theirs[field])])) {
      const [a, b] = [mine[field][key], theirs[field][key]];
      const [x, y] = [a, b].map(v => getSyncMapHash(field, v, statsOn));
      if (x === y) continue;
      if (x === (known[key] || "")) setSyncMapEntry(local, field, key, b);
      else if (y === (known[key] || "")) setSyncMapEntry(remote, field, key, a);
    }
  }
}

/** { mine, theirs } ohne das, was auf der jeweils anderen Seite gelöscht oder geändert wurde */
function pruneSyncLists(list, mine, theirs, base) {
  const { content } = SYNC_LISTS[list];
  const known = new Set(base.lists[list] || []);
  const keep = (own, other) => {
    const there = new Set(other.map(content));
    return own.filter(e => there.has(content(e)) || !known.has(getSyncHash(content(e))));
  };
  return { mine: keep(mine, theirs), theirs: keep(theirs, mine) };
}

/** Ohne Übungsstatistik auf diesem Gerät bleibt die der anderen Geräte in der Ablage, wie sie ist */
function keepRemoteStats(shared, remoteStats) {
  const { achievements, levelStats } = shared.profile;
  const stats = { ...achievements.stats };
  PRACTICE_STATS_FIELDS.forEach(field => { stats[field] = remoteStats.stats[field]; });
  Object.keys(SKILL_COUNTER_GOALS).forEach(field => { stats[field] = Math.max(stats[field], remoteStats.stats[field]); });
  shared.profile.achievements = { ...achievements, stats };
  shared.profile.practiceShares = remoteStats.shares;
  shared.profile.levelStats = Object.fromEntries(Object.entries(levelStats).map(([key, rec]) => {
    const other = remoteStats.levelStats[key];
    const out = rec.slice();
    if (other) [0, 3].forEach(i => { out[i] = Math.max(out[i], other[i]); });
    return [key, out];
  }));
}

/**
 * Führt das Profil dieses Geräts mit dem gemeinsamen Stand zusammen, ohne eines von beiden zu ändern.
 * remote: aus parseSharedState oder null (es gibt noch keinen). base: null beim ersten Verbinden.
 * Ergebnis: profile (für dieses Gerät), shared (für die Ablage), changedHere, changedThere, skipped und die neuen Prüfsummen:
 * pulledBase gilt, sobald profile gespeichert ist, pushedBase, sobald auch shared in der Ablage liegt.
 */
function mergeSharedState(localRaw, remote, { base = null, statsEpoch = 0, statsOn = false } = {}) {
  const clone = value => JSON.parse(JSON.stringify(value));
  const original = sanitizeUserProfile(clone(localRaw));
  const local = clone(original);
  const epoch = Math.max(statsEpoch, remote?.statsEpoch || 0);
  const readOwnLists = profile => Object.fromEntries(Object.keys(SYNC_LISTS).map(list => [list, readSyncList(list, profile[list])]));

  if (!remote) {
    const own = clone(local);
    if (!statsOn) stripPracticeStats(own);
    const lists = readOwnLists(own);
    const shared = createSharedState(own, lists, epoch);
    shared.profile.practiceShares = getSharedPracticeShares(own);
    return { profile: original, shared, changedHere: false, changedThere: true, skipped: 0, statsEpoch: epoch, pulledBase: null, pushedBase: createSyncBase(shared, lists, statsOn) };
  }

  const other = sanitizeUserProfile({ ...clone(remote.profile), mixes: [], savedExercises: [], metronomeProfiles: [], customThemes: [] });
  if (remote.statsEpoch > statsEpoch) stripPracticeStats(local);
  if (remote.statsEpoch < statsEpoch) stripPracticeStats(other);
  const remoteStats = { stats: clone(other.achievements.stats), levelStats: clone(other.levelStats), shares: clone(other.practiceShares) };
  if (!statsOn) stripPracticeStats(other);

  const known = base || createJoinBase(local, other);
  applyOneSidedChanges(local, other, known, statsOn);
  const incoming = {};
  for (const list of Object.keys(SYNC_LISTS)) {
    const { content } = SYNC_LISTS[list];
    const pruned = pruneSyncLists(list, readSyncList(list, local[list]), remote.lists[list], known);
    incoming[list] = pruned.theirs;
    const kept = new Set(pruned.mine.map(content));
    local[list] = local[list].map(e => !e || isSyncDefaultEntry(list, e) || kept.has(content(e)) ? e : null);
    if (list !== "customThemes") local[list] = local[list].filter(Boolean);
    // mergeProfiles kürzt auf die Obergrenze, deshalb nur anbieten, was hier noch fehlt
    other[list] = pruned.theirs.filter(e => !kept.has(content(e)));
  }
  const { profile: merged, skipped } = mergeProfiles(local, other);

  const held = readOwnLists(merged);
  const lists = Object.fromEntries(Object.keys(SYNC_LISTS).map(list => {
    const { content, name } = SYNC_LISTS[list];
    const [contents, names] = [content, name].map(get => new Set(held[list].map(get)));
    // Kein Platz mehr auf diesem Gerät: für die anderen trotzdem aufheben
    const rest = incoming[list].filter(e => !contents.has(content(e)) && !names.has(name(e)));
    return [list, [...held[list], ...rest.slice(0, SYNC_OVERFLOW_MAX)]];
  }));
  const shared = createSharedState(clone(merged), lists, epoch);
  shared.profile.practiceShares = getSharedPracticeShares(merged);
  if (!statsOn) keepRemoteStats(shared, remoteStats);

  return {
    profile: merged,
    shared,
    changedHere: stableStringify(merged) !== stableStringify(original),
    changedThere: getSharedFingerprint(shared) !== getSharedFingerprint(remote),
    skipped,
    statsEpoch: epoch,
    pulledBase: createSyncBase(remote, held, statsOn),
    pushedBase: createSyncBase(shared, held, statsOn)
  };
}

/** Alle Anteile samt dem eigenen, ohne die Kennung dieses Geräts: Der gemeinsame Stand gehört keinem Gerät. */
function getSharedPracticeShares(profile) {
  const shares = sanitizePracticeShares(profile.practiceShares);
  const own = getOwnPracticeShare(profile);
  if (shares.id && !isEmptyPracticeShare(own)) shares.devices[shares.id] = own;
  return { id: "", devices: shares.devices };
}

/** Ändert sich genau dann, wenn dieses Gerät etwas abzugeben hat (auch eigene Übezeit) */
function getLocalSyncMark(rawProfile, statsEpoch, statsOn) {
  const profile = sanitizeUserProfile(JSON.parse(JSON.stringify(rawProfile)));
  if (!statsOn) stripPracticeStats(profile);
  const lists = Object.fromEntries(Object.keys(SYNC_LISTS).map(list => [list, readSyncList(list, profile[list])]));
  const shared = createSharedState(profile, lists, statsEpoch);
  shared.profile.practiceShares = getSharedPracticeShares(profile);
  return `${getSharedFingerprint(shared)}${statsOn ? "+" : ""}`;
}
