/**
 * Lauscher • Schlussmusik: Ist eine Tagesrunde oder ein Übe-Mix ganz geschafft, erklingen im Rundenfenster gut sechs Sekunden
 * Musik, danach erscheint der Rückblick. Jedes Mal etwas anderes, passend zu den geübten Klängen. Ein Tipp überspringt sie.
 * Noten in js/closing-music-score.js, Vortrag in js/closing-music-performance.js, Klang in audio.js (playClosingMusic).
 *
 * Aufrufe: prepareClosingMusic(run) kurz vor dem Ende (lädt die Instrumente), startClosingMusic(run, onDone) am Ende,
 * skipClosingMusic() bei Tipp, Escape und „Zurück“ (führt immer zum Rückblick).
 */
"use strict";

const CLOSING_MUSIC_ENABLED = true;

const CLOSING_MUSIC_STORAGE_KEY = "lauschebaer_closing_music_v1"; // zuletzt gespielte Fassungen, nur auf diesem Gerät
const CLOSING_MUSIC_HISTORY_MAX = 18;       // alle Fassungen einmal
const CLOSING_MUSIC_REST_SEC = 0.6;         // so lange steht der Schlussakkord, bevor der Rückblick erscheint
const CLOSING_MUSIC_SKIP_GUARD_MS = 400;    // der Tipp auf die letzte Antwort überspringt nicht gleich die Musik
const CLOSING_MUSIC_PREPARE_TASKS = 2;      // so viele Aufgaben vor Schluss werden die Instrumente geladen

/** Pegel je Fassung in dB: Alle klingen gleich laut, etwa so laut wie die klingende Antwort (gemessen) */
const CLOSING_MUSIC_GAIN_DB = Object.freeze({
  "major-piano": 4.3, "major-strings": 2.2, "major-guitar": 2,
  "minor-piano": 4.6, "minor-strings": 2, "minor-guitar": 0.9,
  "cadence-piano": 6, "cadence-strings": 2.6, "cadence-choir": 2.4,
  "mode-piano": 5.5, "mode-strings": 2.5, "mode-guitar": 2.2,
  "rhythm-piano": 4.2, "rhythm-guitar": 1.4, "rhythm-band": 2.5,
  "neutral-piano": 4.9, "neutral-strings": 2.4, "neutral-guitar": 3.3
});

/** Welche Phrasen zu einer Übungskategorie passen. Die neutrale passt immer. */
const CLOSING_MUSIC_TOPICS = Object.freeze({
  interval: ["major", "minor"], chords: ["major", "minor"], solfege: ["major", "minor"], melody: ["major", "minor"],
  cadence: ["cadence"], modes: ["mode"], rhythm: ["rhythm"]
});

let closingMusicHistory = null;             // [„major-piano“, …], die neueste hinten
let closingMusicSession = null;             // { onDone, timer, startedAt }

function readClosingMusicHistory() {
  if (closingMusicHistory) return closingMusicHistory;
  closingMusicHistory = [];
  try {
    const saved = JSON.parse(localStorage.getItem(CLOSING_MUSIC_STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) closingMusicHistory = saved.filter(id => typeof id === "string").slice(-CLOSING_MUSIC_HISTORY_MAX);
  } catch (_) {}
  return closingMusicHistory;
}

function noteClosingMusicPlayed(id) {
  closingMusicHistory = [...readClosingMusicHistory().filter(other => other !== id), id].slice(-CLOSING_MUSIC_HISTORY_MAX);
  try { localStorage.setItem(CLOSING_MUSIC_STORAGE_KEY, JSON.stringify(closingMusicHistory)); } catch (_) {}
}

function resetClosingMusicHistory() {
  closingMusicHistory = null;
  try { localStorage.removeItem(CLOSING_MUSIC_STORAGE_KEY); } catch (_) {}
}

/** Was in der Runde oder im Mix vorkam: { modes: Übungen, sounds: Klang → Übung, in der er dran war } */
function getClosingMusicMaterial(run) {
  const steps = run.plan?.blocks || run.steps || [];
  const stats = run.blockStats || run.stepStats || [];
  const modes = [...new Set(steps.filter((_, i) => stats[i]?.done > 0).map(step => step.mode))];
  const sounds = new Map(Object.values(run.results || {}).map(({ scope, key }) => [key, scope]));
  return { modes, sounds };
}

/** Passende Phrasen, immer mindestens zwei, damit nie dieselbe zweimal hintereinander kommt */
function getClosingMusicPhrases({ modes, sounds }) {
  const fitting = new Set(["neutral"]);
  modes.forEach(mode => {
    const category = MODE_CATEGORY_MAP[mode];
    // Kadenzen in Moll enden mit der Moll-Phrase
    const topics = category === "cadence" && mode.includes("minor") ? ["minor"] : CLOSING_MUSIC_TOPICS[category] || [];
    // Dur und Moll beginnen mit einem Klang der Runde. War nur für eine der beiden einer dabei, klingt auch nur diese
    const known = topics.filter(id => CLOSING_MUSIC_PHRASES.some(p => p.id === id && Object.keys(p.motifs || {}).some(key => sounds.has(key))));
    (topics.length > 1 && known.length ? known : topics).forEach(id => fitting.add(id));
  });
  if (fitting.size < 2) fitting.add("major");
  return CLOSING_MUSIC_PHRASES.filter(phrase => fitting.has(phrase.id));
}

function getClosingMusicStems(phrase, take) {
  return [...new Set([...(phrase.motifs || phrase.melody.length ? ["piano"] : []), ...Object.keys(take.tracks)])];
}

/**
 * Wählt Phrase, Begleitung und Baustein. Nie dieselbe Phrase wie zuletzt, sonst die Fassung, die am längsten nicht dran war,
 * bei Gleichstand eine mit einem Klang der Runde. isReady = nur Fassungen, deren Instrumente geladen sind.
 */
function pickClosingMusic(material, isReady = () => true) {
  const history = readClosingMusicHistory();
  const lastPhrase = history[history.length - 1]?.split("-")[0];
  const choices = getClosingMusicPhrases(material)
    .filter(phrase => phrase.id !== lastPhrase)
    .flatMap(phrase => phrase.takes.map(take => {
      const known = Object.keys(phrase.motifs || {}).filter(key => material.sounds.has(key));
      const motif = known.length && !known.includes(take.sound) ? known[phrase.takes.indexOf(take) % known.length] : take.sound;
      const id = `${phrase.id}-${take.id}`;
      return { id, phrase, take, motif, stems: getClosingMusicStems(phrase, take), playedAt: history.indexOf(id), fits: material.sounds.has(motif) };
    }))
    .filter(choice => isReady(choice.stems));
  return choices.sort((a, b) => a.playedAt - b.playedAt || b.fits - a.fits)[0] || null;
}

/** Gleiche Bedingungen wie bei der klingenden Antwort: Wer Stille möchte oder nichts hören würde, sieht gleich den Rückblick. */
function canPlayClosingMusic() {
  return CLOSING_MUSIC_ENABLED && !state.exam?.active && shouldPlayCorrectAnswerAudio() && audioEngine.isInitialized
    && !state.master.muted && state.master.volume > 0 && audioEngine.getActiveChordStems().length > 0;
}

/** Kurz vor dem Ende: Fassung wählen und ihre Instrumente laden. Auf dem iPhone sind sonst nur die eingestellten geladen. */
function prepareClosingMusic(run) {
  if (run.closingMusic || !canPlayClosingMusic()) return;
  run.closingMusic = pickClosingMusic(getClosingMusicMaterial(run));
  if (run.closingMusic) audioEngine.prefetchClosingMusic(run.closingMusic.stems);
}

/** Spielt die Schlussmusik und ruft danach onDone() auf. false = es bleibt still, onDone() ist dann Sache des Aufrufers. */
function startClosingMusic(run, onDone) {
  if (!canPlayClosingMusic()) return false;
  const isReady = stems => audioEngine.isClosingMusicReady(stems);
  const material = getClosingMusicMaterial(run);
  const choice = run.closingMusic && isReady(run.closingMusic.stems) ? run.closingMusic : pickClosingMusic(material, isReady);
  if (!choice) return false;
  const { id, phrase, take, motif } = choice;
  prepareAudioNonBlocking();
  const notes = performClosingMusic(phrase, take, { motif });
  const leadSec = audioEngine.playClosingMusic(notes, { gain: Math.pow(10, (CLOSING_MUSIC_GAIN_DB[id] || 0) / 20), mix: take.mix });
  if (leadSec === null) return false;
  noteClosingMusicPlayed(id);
  const arrivalSec = Math.min(...notes.filter(note => note.beat === phrase.arrival).map(note => note.at));
  closingMusicSession = {
    onDone, startedAt: Date.now(),
    // Eigener Timer statt registerTimer: Der Rückblick kommt auch dann, wenn etwas anderes die Musik anhält
    timer: setTimeout(finishClosingMusic, (leadSec + arrivalSec + CLOSING_MUSIC_REST_SEC) * 1000)
  };
  renderClosingMusic(getClosingMusicSoundName(material.sounds.get(motif), motif));
  return true;
}

/**
 * Name des Klangs, aus dem die Musik entstanden ist, wie in der Übung, aber ohne Zusatz in Klammern („Moll-Dreiklang (1–♭3–5)“).
 * Schlussarten mit vollem Namen, die Kurzform heißt in manchen Sprachen nur „Rompue“. Leer, wenn der Klang nicht dran war.
 */
function getClosingMusicSoundName(scope, key) {
  if (!scope) return "";
  try {
    const name = getLocalizedCadenceEndingDef(key)?.label || getFocusScopeConfig(scope)?.label(key) || "";
    return String(name).replace(/\s*\([^()]*\)/g, "");
  } catch (_) { return ""; }
}

function renderClosingMusic(soundName) {
  document.getElementById("closingMusicTitle").textContent = tr("Zum Abschluss ein wenig Musik", "A little music to finish");
  const sound = document.getElementById("closingMusicSound");
  sound.textContent = soundName ? tf("Mit einem Klang von eben: {item}", "Built on a sound you just heard: {item}", { item: soundName }) : "";
  sound.classList.toggle("hidden", !soundName);
  document.getElementById("closingMusicNextBtn").textContent = tr("Weiter", "Next");
}

function isClosingMusicActive() {
  return closingMusicSession !== null;
}

/** Die Musik klingt weiter aus, während der Rückblick erscheint. */
function finishClosingMusic() {
  if (!closingMusicSession) return;
  const { onDone, timer } = closingMusicSession;
  clearTimeout(timer);
  closingMusicSession = null;
  onDone();
}

/** Hält Musik und Timer an und liefert onDone, damit der Aufrufer entscheidet, ob der Rückblick kommt. Sonst null. */
function stopClosingMusic() {
  if (!closingMusicSession) return null;
  const { onDone, timer } = closingMusicSession;
  clearTimeout(timer);
  closingMusicSession = null;
  audioEngine.stopPlayback();
  return onDone;
}

/** Tipp, Escape, „Zurück“ oder die App geht in den Hintergrund: gleich zum Rückblick */
function skipClosingMusic({ guard = true } = {}) {
  if (guard && closingMusicSession && Date.now() - closingMusicSession.startedAt < CLOSING_MUSIC_SKIP_GUARD_MS) return;
  stopClosingMusic()?.();
}
