/**
 * Lauscher • Hörpausen: Zwischen zwei Teilen der Tagesrunde kehren zwei Klänge rund 15 Sekunden lang in einer ruhigen Akkordfolge
 * wieder. Der Bildschirm nennt jeden beim Namen, sobald er erklingt. Sie beginnen erst nach Tipp auf „Anhören“ und lassen sich
 * überspringen (Entscheidung des Nutzers vom 23.12.2026). „Heute nur hören“ reiht zehn davon zu rund drei Minuten aneinander,
 * zählt als Übungstag, aber nie für „sicher“.
 * Noten in js/listening-pause-score.js, Vortrag in js/listening-pause-performance.js, Klang in audio.js (playClosingMusic).
 *
 * Ablauf im Rundenfenster (#listeningPausePane): offerRoundListeningPause(run, onDone) zwischen zwei Teilen,
 * startListeningSession() für „Heute nur hören“, leaveListeningPause() bei Tipp, Escape und ✕, interruptListeningPause() im
 * Hintergrund (hält an, „Anhören“ setzt fort), cancelListeningPause() ohne Folgen.
 */
"use strict";

const LISTENING_PAUSE_ENABLED = true;

const LISTENING_PAUSE_STORAGE_KEY = "lauschebaer_listening_pause_v1"; // zuletzt gespielte Stücke, nur auf diesem Gerät
const LISTENING_PAUSE_RECENT = 3;           // so viele zuletzt gespielte Stücke kommen möglichst nicht gleich wieder
const LISTENING_PAUSE_COUNTS = Object.freeze({ 6: 1, 12: 2, 21: 3 });
const LISTENING_PAUSE_SEC = 16;             // Dauer einer Hörpause samt Übergang, für die angezeigte Rundenlänge
const LISTENING_PAUSE_REST_SEC = 0.4;       // Stille nach dem Ausklang, bevor der nächste Teil beginnt
const LISTENING_PAUSE_SKIP_GUARD_MS = 400;  // der Tipp auf „Anhören“ überspringt nicht gleich wieder
const LISTENING_PAUSE_PREPARE_TASKS = 1;    // so viele Aufgaben vor dem Teilwechsel werden die Instrumente geladen
const LISTENING_PAUSE_LOAD_MAX_MS = 6000;   // so lange wartet „Anhören“ auf die Instrumente

const LISTENING_SESSION_PIECES = 10;
const LISTENING_SESSION_MINUTES = 3;
const LISTENING_SESSION_GAP_SEC = 1.2;      // Stille zwischen zwei Stücken, damit sich das Ohr auf Neues einstellt
const LISTENING_SESSION_DAY_MIN_SEC = 60;   // ab so viel Musik zählt der Tag als Übungstag

/** Wozu ein Stück passt: Übungskategorie und Klänge. onlyIfHeard = nur, wenn einer davon in der Runde dran war */
const LISTENING_PAUSE_TOPICS = Object.freeze({
  thirds: { category: "interval", keys: ["m3", "M3"] },
  tritone: { category: "interval", keys: ["TT", "P4"], onlyIfHeard: true },
  triads: { category: "chords", keys: ["min", "maj"] },
  endings: { category: "cadence", keys: [] },
  modes: { category: "modes", keys: ["dorian", "aeolian"] },
  degrees: { category: "solfege", keys: ["Fa", "Ti"] },
  rhythm: { category: "rhythm", keys: [] }
});
const LISTENING_PAUSE_NEUTRAL_TOPICS = Object.freeze(["thirds", "triads"]);

/** Reihenfolge für „Heute nur hören“: verwandte Tonarten, wechselnde Instrumente. Vom Nutzer als abwechslungsreich bestätigt */
const LISTENING_SESSION_ORDER = Object.freeze([
  "thirds-piano", "triads-guitar", "endings-strings", "modes-guitar", "triads-strings", "thirds-guitar",
  "modes-strings", "rhythm-guitar", "tritone-piano", "thirds-strings", "degrees-strings", "endings-piano"
]);

let listeningPauseHistory = null;           // [„thirds-piano“, …], das neueste hinten
let listeningPause = null;                  // { kind, pieces, idx, phase, onDone, heardSec, … }, siehe openListeningPause

function readListeningPauseHistory() {
  if (listeningPauseHistory) return listeningPauseHistory;
  listeningPauseHistory = [];
  try {
    const saved = JSON.parse(localStorage.getItem(LISTENING_PAUSE_STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) listeningPauseHistory = saved.filter(id => LISTENING_PAUSES.some(piece => piece.id === id)).slice(-LISTENING_PAUSES.length);
  } catch (_) {}
  return listeningPauseHistory;
}

function noteListeningPausePlayed(id) {
  listeningPauseHistory = [...readListeningPauseHistory().filter(other => other !== id), id];
  try { localStorage.setItem(LISTENING_PAUSE_STORAGE_KEY, JSON.stringify(listeningPauseHistory)); } catch (_) {}
}

function resetListeningPauseHistory() {
  listeningPauseHistory = null;
  try { localStorage.removeItem(LISTENING_PAUSE_STORAGE_KEY); } catch (_) {}
}

// ---------- Auswahl ----------
function getListeningPauseStems(piece) {
  return [...new Set(piece.cells.flatMap(cell => Object.keys(cell.tracks)))];
}

/**
 * Stück für eine Hörpause. Am liebsten mit einem Klang, der in dieser Runde verwechselt wurde, dann mit einem anderen aus der
 * Runde, dann aus derselben Kategorie, sonst Terzen oder Dreiklänge. Nie dasselbe Stück wie zuletzt, kürzlich gespielte hinten.
 * Ergebnis: { piece, fromRound = ein Klang war in der Runde dran }
 */
function pickListeningPause(run, isReady = () => true) {
  const stats = run.blockStats || [];
  const practised = new Set((run.plan?.blocks || []).filter((_, i) => stats[i]?.done > 0).map(block => getCategoryForMode(block.mode)));
  const results = Object.values(run.results || {}).map(({ scope, key, seq }) => ({ category: getCategoryForMode(scope), key, missed: seq.includes(0) }));
  const history = readListeningPauseHistory();
  const lastId = history[history.length - 1];
  const recent = history.slice(-LISTENING_PAUSE_RECENT);
  return LISTENING_PAUSES.map(piece => {
    const { category, keys, onlyIfHeard } = LISTENING_PAUSE_TOPICS[piece.topic];
    const heard = results.filter(result => result.category === category && keys.includes(result.key));
    let rank = heard.some(result => result.missed) ? 0 : heard.length ? 1 : practised.has(category) && !onlyIfHeard ? 2
      : LISTENING_PAUSE_NEUTRAL_TOPICS.includes(piece.topic) ? 4 : null;
    if (rank !== null && recent.includes(piece.id)) rank += 2.5;
    return { piece, rank, fromRound: heard.length > 0, playedAt: history.indexOf(piece.id) };
  }).filter(choice => choice.rank !== null && choice.piece.id !== lastId && isReady(getListeningPauseStems(choice.piece)))
    .sort((a, b) => a.rank - b.rank || a.playedAt - b.playedAt)[0] || null;
}

function getListeningSessionPiece(id) {
  return LISTENING_PAUSES.find(piece => piece.id === id);
}

/** Stücke für „Heute nur hören“: weiter in der Reihenfolge, wo die letzte Hörpause aufgehört hat, ohne ausgeblendete Kategorien */
function buildListeningSession() {
  const allowed = getDailyRoundAllowedCategories(), explorer = isExplorerModeEnabled();
  const pieces = LISTENING_SESSION_ORDER.map(getListeningSessionPiece).filter(({ topic }) =>
    allowed.includes(LISTENING_PAUSE_TOPICS[topic].category) && !(explorer && LISTENING_PAUSE_TOPICS[topic].onlyIfHeard));
  const history = readListeningPauseHistory();
  const start = pieces.findIndex(piece => piece.id === history[history.length - 1]) + 1;
  return pieces.length ? Array.from({ length: LISTENING_SESSION_PIECES }, (_, i) => pieces[(start + i) % pieces.length]) : [];
}

/** Nach welchen Teilen der Runde eine Hörpause kommt: möglichst gleichmäßig über die Aufgaben verteilt */
function getListeningPauseBlocks(plan) {
  let done = 0;
  const ends = plan.blocks.slice(0, -1).map(block => (done += block.quota));
  const count = Math.min(LISTENING_PAUSE_COUNTS[plan.length] || 0, ends.length);
  const free = ends.map((_, i) => i), chosen = [];
  for (let k = 1; k <= count; k++) {
    const goal = plan.length * k / (count + 1);
    chosen.push(free.splice(free.reduce((best, block, i) => Math.abs(ends[block] - goal) < Math.abs(ends[free[best]] - goal) ? i : best, 0), 1)[0]);
  }
  return chosen.sort((a, b) => a - b);
}

// ---------- Voraussetzungen ----------
function canHearListeningPause() {
  return LISTENING_PAUSE_ENABLED && !state.exam?.active && !state.master.muted && state.master.volume > 0;
}

/** Zwischen den Teilen gelten dieselben Bedingungen wie für die Schlussmusik: Wer Stille möchte, übt ohne Pause weiter */
function canOfferListeningPause() {
  return canHearListeningPause() && canPlayClosingMusic();
}

/** Angezeigte Rundenlänge in Minuten samt Hörpausen */
function getDailyRoundMinutes(length) {
  const pauses = LISTENING_PAUSE_ENABLED && shouldPlayCorrectAnswerAudio() && !state.master.muted ? LISTENING_PAUSE_COUNTS[length] : 0;
  return Math.round(DAILY_ROUND_MINUTES[length] + pauses * LISTENING_PAUSE_SEC / 60);
}

function prefetchListeningPause(piece) {
  audioEngine.prefetchClosingMusic(getListeningPauseStems(piece), ["piano", "guitar"]);
}

/** Kurz vor dem Teilwechsel: Instrumente des voraussichtlichen Stücks laden. Gewählt wird erst nach der letzten Aufgabe */
function prepareRoundListeningPause(run) {
  if (!canOfferListeningPause() || !getListeningPauseBlocks(run.plan).includes(run.blockIdx)) return;
  const choice = pickListeningPause(run);
  if (choice) prefetchListeningPause(choice.piece);
}

// ---------- Ablauf ----------
/** Bietet nach dem laufenden Teil eine Hörpause an. true = das Fenster ist offen, danach ruft es onDone() auf. */
function offerRoundListeningPause(run, onDone) {
  if (run.listeningPauseAfter === run.blockIdx) return false;                  // schon angeboten
  if (!canOfferListeningPause() || !getListeningPauseBlocks(run.plan).includes(run.blockIdx)) return false;
  const choice = pickListeningPause(run);
  if (!choice) return false;
  run.listeningPauseAfter = run.blockIdx;
  openListeningPause({ kind: "round", pieces: [choice.piece], run, fromRound: choice.fromRound, onDone });
  return true;
}

/** „Heute nur hören“ beginnt direkt mit dem Tipp auf „Anhören“ im Startfenster */
function startListeningSession() {
  const pieces = canHearListeningPause() ? buildListeningSession() : [];
  if (!pieces.length) {
    showAppToast(tr("Der Ton ist stummgeschaltet.", "Audio is muted."), "error");
    return false;
  }
  openListeningPause({ kind: "session", pieces, onDone: () => {} });
  playListeningPause();
  return true;
}

function openListeningPause(session) {
  // phase: ready (wartet auf „Anhören“), loading, playing, gap (Stille zwischen zwei Stücken), done
  listeningPause = { idx: 0, phase: "ready", heardSec: 0, timers: [], openedAt: Date.now(), ...session };
  prefetchListeningPause(listeningPause.pieces[0]);
  renderDailyRoundMascot("listening");
  showDailyRoundPane("pause");
  renderListeningPause();
  setModalVisibility("dailyRound");
}

function isListeningPauseActive() {
  return listeningPause !== null;
}

/** Läuft Musik oder kommt sie gleich? Dann führt in der Runde jeder Tipp weiter */
function isListeningPausePlaying() {
  return ["loading", "playing", "gap"].includes(listeningPause?.phase);
}

function clearListeningPauseTimers() {
  listeningPause?.timers.forEach(clearTimeout);
  if (listeningPause) listeningPause.timers = [];
}

function laterInListeningPause(run, ms) {
  const session = listeningPause;
  session.timers.push(setTimeout(() => { if (listeningPause === session) run(); }, ms));
}

/** Spielt das aktuelle Stück. Beim Tipp aufrufen, damit das iPhone den Ton erlaubt */
function playListeningPause() {
  const session = listeningPause;
  if (!session || session.phase === "done") return;
  prepareAudioNonBlocking();
  clearListeningPauseTimers();
  session.phase = "loading";
  session.loadUntil = Date.now() + LISTENING_PAUSE_LOAD_MAX_MS;
  session.startedAt = Date.now();
  if (session.kind === "session") requestListeningWakeLock();
  tryListeningPausePiece();
}

function tryListeningPausePiece() {
  const session = listeningPause;
  const isReady = piece => audioEngine.isInitialized && audioEngine.isClosingMusicReady(getListeningPauseStems(piece));
  let piece = session.pieces[session.idx];
  if (!isReady(piece)) {
    prefetchListeningPause(piece);
    if (Date.now() < session.loadUntil) {
      renderListeningPause();
      laterInListeningPause(tryListeningPausePiece, 250);
      return;
    }
    // Die Instrumente fehlen noch immer: „Heute nur hören“ hält an, die Runde nimmt ein anderes Stück oder geht weiter
    if (session.kind === "session") {
      session.phase = "ready";
      renderListeningPause();
      showAppToast(tr("Die Klänge sind noch nicht geladen. Bitte versuch es gleich noch einmal.", "The sounds have not loaded yet. Please try again in a moment."), "error");
      return;
    }
    piece = audioEngine.isInitialized ? pickListeningPause(session.run, stems => audioEngine.isClosingMusicReady(stems))?.piece : null;
    if (!piece) { closeListeningPause(); return; }
    session.pieces[session.idx] = piece;
    session.fromRound = false;
  }
  const { notes, cells, length } = performListeningPause(piece);
  const leadSec = audioEngine.playClosingMusic(notes, { gain: Math.pow(10, piece.gainDb / 20), mix: piece.mix });
  if (leadSec === null) { finishListeningPausePiece(); return; }
  noteListeningPausePlayed(piece.id);
  Object.assign(session, { phase: "playing", cell: null, pieceStartedAt: Date.now() });
  piece.cells.forEach((cell, i) => {
    if (!cell.sound && !cell.name) return;                                     // Ausklang: der letzte Name bleibt stehen
    const show = named => () => {
      session.cell = { ...cell, named };
      renderListeningPause();
      if (named) announceForScreenReader(describeListeningPause().name);
    };
    // Bei Schlüssen und Tonleiterstufen steht der Name erst da, wenn sich der Klang zeigt
    if (cells[i].nameAt > cells[i].at + 0.01) laterInListeningPause(show(false), (leadSec + cells[i].at) * 1000);
    laterInListeningPause(show(true), (leadSec + cells[i].nameAt) * 1000);
  });
  laterInListeningPause(finishListeningPausePiece, (leadSec + length + (session.kind === "round" ? LISTENING_PAUSE_REST_SEC : 0)) * 1000);
  renderListeningPause();
  const next = session.pieces[session.idx + 1];
  if (next) prefetchListeningPause(next);
}

/** Zählt die gehörte Zeit des laufenden Stücks */
function countListeningPauseTime() {
  if (listeningPause?.phase === "playing") listeningPause.heardSec += (Date.now() - listeningPause.pieceStartedAt) / 1000;
}

function finishListeningPausePiece() {
  const session = listeningPause;
  countListeningPauseTime();
  clearListeningPauseTimers();
  if (session.kind === "round") {
    closeListeningPause();
    return;
  }
  session.cell = null;
  if (session.idx >= session.pieces.length - 1) {
    endListeningSession();
    return;
  }
  session.idx += 1;
  session.phase = "gap";
  renderListeningPause();
  laterInListeningPause(() => {
    session.loadUntil = Date.now() + LISTENING_PAUSE_LOAD_MAX_MS;
    tryListeningPausePiece();
  }, LISTENING_SESSION_GAP_SEC * 1000);
}

/** „Nächstes Stück“: Das laufende bricht ab, das nächste beginnt nach der gewohnten Stille */
function skipListeningPausePiece() {
  if (!["loading", "playing"].includes(listeningPause?.phase)) return;
  audioEngine.stopPlayback();
  finishListeningPausePiece();
}

/** „Heute nur hören“ ist zu Ende oder wird beendet. Ab einer Minute Musik zählt der Tag, dann folgt ein kurzer Abschluss. */
function endListeningSession() {
  const heardSec = Math.round(listeningPause.heardSec);
  if (heardSec < LISTENING_SESSION_DAY_MIN_SEC) {
    closeListeningPause();
    return;
  }
  listeningPause.phase = "done";
  releaseListeningWakeLock();
  recordAchievementEvent({ type: "listening-session", seconds: heardSec });
  renderHomeDailyRoundRow();
  renderDailyRoundMascot("happy");
  renderListeningPause();
}

/** Schließt das Fenster und übergibt an onDone(), in der Runde also an den nächsten Teil */
function closeListeningPause() {
  const { onDone } = listeningPause;
  cancelListeningPause();
  setModalVisibility(null);
  onDone();
}

/** Beendet die Hörpause ohne onDone(), etwa wenn die Runde verlassen wird. Klang nur anhalten, wenn er von hier kommt. */
function cancelListeningPause() {
  if (!listeningPause) return false;
  const playing = listeningPause.phase === "playing";
  clearListeningPauseTimers();
  listeningPause = null;
  releaseListeningWakeLock();
  if (playing) audioEngine.stopPlayback();
  return true;
}

/** Ein anderes Fenster öffnet sich darüber: Die Runde geht still beim nächsten Teil weiter */
function replaceListeningPause() {
  const onDone = listeningPause?.kind === "round" ? listeningPause.onDone : null;
  if (cancelListeningPause()) onDone?.({ play: false });
}

/** Tipp, Escape oder ✕: in der Runde gleich weiter mit dem nächsten Teil, sonst zum Abschluss von „Heute nur hören“ */
function leaveListeningPause({ guard = false } = {}) {
  const session = listeningPause;
  if (!session || (guard && Date.now() - (session.startedAt || session.openedAt) < LISTENING_PAUSE_SKIP_GUARD_MS)) return;
  countListeningPauseTime();
  if (session.phase === "playing") audioEngine.stopPlayback();
  clearListeningPauseTimers();
  if (session.kind === "round" || session.phase === "done") {
    session.phase = "ready";
    closeListeningPause();
  } else {
    session.phase = "ready";
    endListeningSession();
  }
}

/** Tipp irgendwo ins Fenster: führt in der Runde weiter, bei „Heute nur hören“ passiert nichts */
function tapListeningPause() {
  if (listeningPause?.kind === "round") leaveListeningPause({ guard: true });
}

/** App im Hintergrund: Musik anhalten und auf „Anhören“ warten, statt still weiterzulaufen */
function interruptListeningPause() {
  if (!isListeningPausePlaying()) return;
  countListeningPauseTime();
  clearListeningPauseTimers();
  if (listeningPause.phase === "playing") audioEngine.stopPlayback();
  Object.assign(listeningPause, { phase: "ready", cell: null });
  releaseListeningWakeLock();
  renderListeningPause();
}

// ---------- Bildschirm anlassen ----------
let listeningWakeLock = null;               // drei Minuten ohne Tipp: Sonst sperrt sich das Handy und die Musik bricht ab

async function requestListeningWakeLock() {
  try {
    if (listeningWakeLock || !navigator.wakeLock?.request) return;
    const lock = await navigator.wakeLock.request("screen");
    // Inzwischen beendet: gleich wieder freigeben, sonst bleibt der Bildschirm an
    if (listeningWakeLock || !isListeningPausePlaying()) await lock.release();
    else listeningWakeLock = lock;
  } catch (_) {}
}

function releaseListeningWakeLock() {
  try { listeningWakeLock?.release?.()?.catch?.(() => {}); } catch (_) {}
  listeningWakeLock = null;
}

// ---------- Anzeige ----------
function getListeningPauseSub(sub) {
  const texts = {
    "turns-away": () => tr("will nach Hause und biegt ab", "heads for home, then turns away"),
    "arrives-home": () => tr("kommt zu Hause an", "arrives home"),
    "major-sixth": () => tr("mit großer Sexte", "with a major sixth"),
    "minor-sixth": () => tr("mit kleiner Sexte", "with a minor sixth"),
    "to-mi": () => tr("zieht zu Mi", "pulls towards Mi"),
    "to-do": () => tr("zieht zu Do", "pulls towards Do"),
    wood: () => tr("das Holz allein", "the wood block alone"),
    "as-music": () => tr("derselbe Rhythmus als Musik", "the same rhythm as music")
  };
  return texts[sub]?.() || "";
}

function getListeningPauseHeading() {
  return listeningPause?.kind === "session" ? tr("Heute nur hören", "Just listening today") : tr("Hörpause", "Listening break");
}

/** { kicker, name, sub, primary, secondary } für den Stand der Hörpause. primary/secondary: [Text, Aktion] */
function describeListeningPause() {
  const { kind, phase, idx, pieces, cell, fromRound } = listeningPause;
  const isRound = kind === "round";
  const count = isRound ? "" : tf("Stück {n} von {total}", "Piece {n} of {total}", { n: idx + 1, total: pieces.length });
  const listen = [tr("Anhören", "Listen"), playListeningPause];
  if (phase === "done") {
    return { kicker: "", name: tr("Schön, dass du zugehört hast", "Thanks for listening"), sub: tr("Heute zählt als Übungstag.", "Today counts as a practice day."),
      primary: [tr("Fertig", "Done"), leaveListeningPause] };
  }
  if (phase === "ready") {
    return isRound
      ? { kicker: "", name: tr("Zeit zum Zuhören", "Time to listen"), sub: fromRound
          ? tr("Klänge aus deiner Runde kehren als Musik wieder. Du musst nichts tun.", "Sounds from your round return as music. There is nothing to do.")
          : tr("Ein wenig Musik zum Zurücklehnen. Du musst nichts tun.", "A little music to sit back to. There is nothing to do."),
          primary: listen, secondary: [tr("Überspringen", "Skip"), leaveListeningPause] }
      : { kicker: count, name: tr("Angehalten", "Paused"), sub: "", primary: [tr("Weiter hören", "Keep listening"), playListeningPause], secondary: [tr("Beenden", "End"), leaveListeningPause] };
  }
  const actions = isRound
    ? { primary: [tr("Weiter", "Next"), leaveListeningPause] }
    : idx === pieces.length - 1 ? { primary: [tr("Beenden", "End"), leaveListeningPause] }
      : { primary: [tr("Nächstes Stück", "Next piece"), skipListeningPausePiece], secondary: [tr("Beenden", "End"), leaveListeningPause] };
  if (phase === "playing" && cell) {
    return { kicker: count, name: cell.named ? cell.name || getClosingMusicSoundName(...cell.sound) : "…", sub: cell.named ? getListeningPauseSub(cell.sub) : "", ...actions };
  }
  // Während der Stille steht da, worauf sich das Ohr einstellen kann
  const topic = getCategoryTitle(LISTENING_PAUSE_TOPICS[pieces[idx].topic].category);
  return { kicker: count, name: isRound ? "…" : tf("Als Nächstes: {topic}", "Up next: {topic}", { topic }), sub: "", ...actions };
}

function renderListeningPause() {
  const pane = document.getElementById("listeningPausePane");
  if (!pane || !listeningPause) return;
  const view = describeListeningPause();
  [["listeningPauseKicker", view.kicker], ["listeningPauseName", view.name], ["listeningPauseSub", view.sub]].forEach(([id, text]) => {
    const el = document.getElementById(id);
    if (el.textContent !== text) el.textContent = text;
  });
  document.getElementById("listeningPauseKicker").classList.toggle("hidden", listeningPause.kind === "round");
  [["listeningPausePrimaryBtn", view.primary], ["listeningPauseSecondaryBtn", view.secondary]].forEach(([id, action]) => {
    const btn = document.getElementById(id);
    if (!action && document.activeElement === btn) document.getElementById("listeningPausePrimaryBtn").focus({ preventScroll: true });
    btn.classList.toggle("hidden", !action);
    if (action && btn.textContent !== action[0]) btn.textContent = action[0];
  });
  document.querySelector("#dailyRoundBackdrop .daily-round-dialog")?.classList.toggle("is-skippable", listeningPause.kind === "round" && isListeningPausePlaying());
}

function initListeningPause() {
  [["listeningPausePrimaryBtn", "primary"], ["listeningPauseSecondaryBtn", "secondary"]].forEach(([id, key]) => {
    document.getElementById(id)?.addEventListener("click", (event) => {
      event.stopPropagation();                                                 // sonst zählt der Tipp auch als „überspringen“
      if (listeningPause) describeListeningPause()[key]?.[1]();                // ohne das Klick-Ereignis als Angabe
    });
  });
}
