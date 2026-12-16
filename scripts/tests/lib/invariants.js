/**
 * Lauscher • Gemeinsame Invarianten für Aufgaben-Objekte (Generator-Fuzzing, Prüfungen, Hausaufgaben …)
 *
 * scanValue(value, opts) läuft rekursiv durch ein Objekt (ohne Funktionen, mit Zyklen-Schutz) und meldet:
 *   • NaN / ±Infinity in Zahlen
 *   • Löcher in Arrays (sparse) und undefined als Array-Element
 *   • Texte mit „undefined“, „NaN“ oder „[object Object]“ (kaputte Template-Strings)
 *   • MIDI-Felder (*midi / *Midis) außerhalb 0–127 oder nicht ganzzahlig
 *   • Notennamen wie „C#4“ in Notenfeldern (notes, bass, …Notes, …Chords), die noteToMidi nicht lesen kann
 *     oder die außerhalb des erlaubten Bereichs liegen
 *   • Frequenz-Felder (*Hz / *freq / *Freqs) ≤ 0 oder über der Nyquist-Grenze
 */
"use strict";

const NOTE_NAME_RE = /^[A-G](?:##|bb|#|b)?-?\d$/;
const BROKEN_TEXT_RE = /\bundefined\b|\bNaN\b|\[object Object\]/;
const MIDI_KEY_RE = /midi$/i;
const MIDI_LIST_KEY_RE = /midis$/i;
const FREQ_KEY_RE = /(?:hz|freq|freqs)$/i;
// Nur diese Felder tragen Notennamen („G9“ in symbol/label ist z. B. das Intervall-Kürzel „große None“)
const NOTE_KEY_RE = /(?:^|[a-z])(?:notes?|Notes|bass|Bass|chords|Chords)$/;

function scanValue(root, opts = {}) {
  const {
    noteToMidi = null,
    noteRange = [0, 127],
    maxDepth = 12,
    ignoreKeys = new Set(),
    label = "ex",
  } = opts;
  const problems = [];
  const seen = new Set();
  const push = (p, msg) => { if (problems.length < 50) problems.push(`${p}: ${msg}`); };

  const checkMidi = (p, v) => {
    if (v == null) return;
    if (typeof v !== "number") return;
    if (!Number.isInteger(v) || v < 0 || v > 127) push(p, `MIDI-Wert ${v} ungültig`);
  };

  const visit = (v, p, key, depth, inNotes = false) => {
    const noteField = inNotes || Boolean(key && NOTE_KEY_RE.test(key));
    if (depth > maxDepth) return;
    if (typeof v === "number") {
      if (!Number.isFinite(v)) push(p, `Zahl ${v}`);
      else if (key && MIDI_KEY_RE.test(key)) checkMidi(p, v);
      else if (key && FREQ_KEY_RE.test(key) && !(v > 0 && v < 24000)) push(p, `Frequenz ${v} Hz unplausibel`);
      return;
    }
    if (typeof v === "string") {
      if (BROKEN_TEXT_RE.test(v)) push(p, `kaputter Text „${v.slice(0, 60)}“`);
      if (noteToMidi && noteField && NOTE_NAME_RE.test(v)) {
        const m = noteToMidi(v);
        if (!Number.isFinite(m)) push(p, `Notenname „${v}“ unlesbar`);
        else if (m < noteRange[0] || m > noteRange[1]) push(p, `Ton ${v} (MIDI ${m}) außerhalb ${noteRange[0]}–${noteRange[1]}`);
      }
      return;
    }
    if (!v || typeof v !== "object" || typeof v === "function") return;
    if (seen.has(v)) return;
    seen.add(v);
    if (Array.isArray(v)) {
      for (let i = 0; i < v.length; i++) {
        if (!(i in v)) { push(`${p}[${i}]`, "Loch im Array"); continue; }
        if (v[i] === undefined) push(`${p}[${i}]`, "undefined im Array");
        const childKey = key && MIDI_LIST_KEY_RE.test(key) ? "midi" : (key && FREQ_KEY_RE.test(key) ? "freq" : null);
        visit(v[i], `${p}[${i}]`, childKey, depth + 1, noteField);
      }
      return;
    }
    // DOM-Stubs, Timer-Handles o. Ä. nicht durchlaufen
    if (!isPlainish(v)) return;
    for (const k of Object.keys(v)) {
      if (ignoreKeys.has(k)) continue;
      visit(v[k], `${p}.${k}`, k, depth + 1);
    }
  };
  visit(root, label, null, 0);
  return problems;
}

// Objekte aus einem anderen vm-Realm haben einen fremden Object.prototype – „plain“ heißt hier: Prototyp ist ein
// Object.prototype (egal welches Realm) oder null
function isPlainish(v) {
  const proto = Object.getPrototypeOf(v);
  if (proto === null) return true;
  return Object.getPrototypeOf(proto) === null && typeof proto.hasOwnProperty === "function";
}

/** Doppelte Einträge einer Liste (Vergleich per JSON für Objekte) */
function duplicates(list) {
  const seen = new Set();
  const dupes = [];
  for (const item of list) {
    const k = typeof item === "string" ? item : JSON.stringify(item);
    if (seen.has(k)) dupes.push(k);
    seen.add(k);
  }
  return dupes;
}

module.exports = { scanValue, duplicates, NOTE_NAME_RE };
