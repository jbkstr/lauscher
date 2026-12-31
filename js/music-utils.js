/**
 * Lauscher • Zentrale Musik- & Ton-Hilfsfunktionen (js/music-utils.js)
 * Einzige Quelle für Tonnamen (DE/Intl, ♯/♭), Pitch-Class-Normalisierung sowie
 * MIDI ↔ Note ↔ Frequenz-Umrechnungen. Früh in index.html geladen.
 */
"use strict";

const NOTE_NAMES = Object.freeze(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]);
const GERMAN_SHARP_NAMES = Object.freeze(["C", "Cis", "D", "Dis", "E", "F", "Fis", "G", "Gis", "A", "B", "H"]);
const GERMAN_FLAT_NAMES  = Object.freeze(["C", "Des", "D", "Es",  "E", "F", "Ges", "G", "As",  "A", "B", "H"]);
const INTL_SHARP_NAMES   = Object.freeze(["C", "C#",  "D", "D#",  "E", "F", "F#",  "G", "G#",  "A", "A#", "B"]);
const INTL_FLAT_NAMES    = Object.freeze(["C", "Db",  "D", "Eb",  "E", "F", "Gb",  "G", "Ab",  "A", "Bb", "B"]);
const UNICODE_GERMAN_DISPLAY_NAMES = Object.freeze(["C", "Cis", "D", "Es", "E", "F", "Fis", "G", "As", "A", "B", "H"]);
const UNICODE_INTL_DISPLAY_NAMES   = Object.freeze(["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"]);
const GERMAN_WHITE_LABELS = Object.freeze({ 0: "C", 2: "D", 4: "E", 5: "F", 7: "G", 9: "A", 11: "H" });
const INTL_WHITE_LABELS   = Object.freeze({ 0: "C", 2: "D", 4: "E", 5: "F", 7: "G", 9: "A", 11: "B" });

const _NOTE_LETTER_TO_PC = Object.freeze({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, H: 11 });

function normalizePitchClass(pc) {
  const n = Math.round(Number(pc));
  if (!Number.isFinite(n)) return 0;
  return ((n % 12) + 12) % 12;
}

function midiToFreq(midi, a4 = 440) {
  const ref = Number.isFinite(Number(a4)) && Number(a4) > 0 ? Number(a4) : 440;
  return ref * Math.pow(2, (Number(midi) - 69) / 12);
}

function freqToMidi(freq, a4 = 440) {
  const f = Number(freq);
  const ref = Number.isFinite(Number(a4)) && Number(a4) > 0 ? Number(a4) : 440;
  if (!Number.isFinite(f) || f <= 0) return NaN;
  return 69 + 12 * Math.log2(f / ref);
}

function midiToNote(midi) {
  const m = Math.round(Number(midi));
  const octave = Math.floor(m / 12) - 1;
  const name = NOTE_NAMES[((m % 12) + 12) % 12];
  return `${name}${octave}`;
}

/**
 * Parst einen Notennamen wie "C4", "F#3", "Bb2", "C♯4", "E♭4" oder deutsches "H3" in eine MIDI-Nummer.
 * Gibt null zurück, wenn die Eingabe ungültig ist.
 */
function noteToMidi(noteStr) {
  if (typeof noteStr !== "string") return null;
  const trimmed = noteStr.trim();
  const m = /^([A-GH])([#♯b♭]?)(-?\d+)$/i.exec(trimmed);
  if (!m) return null;
  const letter = m[1].toUpperCase();
  const basePc = _NOTE_LETTER_TO_PC[letter];
  if (basePc === undefined) return null;
  const accRaw = m[2];
  const acc = (accRaw === "#" || accRaw === "♯") ? 1 : ((accRaw === "b" || accRaw === "♭") ? -1 : 0);
  const oct = parseInt(m[3], 10);
  return (oct + 1) * 12 + basePc + acc;
}

/** Schwedisch und Norwegisch nutzen H und B wie im Deutschen, schreiben die Endungen aber mit Doppel-s: Ciss, Ess, Ass, Hessess. */
function localizeGermanNoteName(name) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  if (lang === "hu") return name.replace(/s/g, "sz"); // Cisz, Esz, Asz, Ceszesz
  return ["sv", "no"].includes(lang) ? name.replace(/s/g, "ss") : name;
}

function midiToGermanNote(midi, preferFlat = false) {
  const octave = Math.floor(midi / 12) - 1;
  const pc = ((midi % 12) + 12) % 12;
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  const names = useIntl
    ? (preferFlat ? INTL_FLAT_NAMES : INTL_SHARP_NAMES)
    : (preferFlat ? GERMAN_FLAT_NAMES : GERMAN_SHARP_NAMES);
  return `${localizeGermanNoteName(names[pc])}${octave}`;
}

function formatPitchClassDisplay(pc, options = null) {
  const idx = normalizePitchClass(pc);
  const german = Boolean(options?.german);
  const style = options?.style || "unicode";
  const preferFlat = Boolean(options?.preferFlat);
  if (style === "unicode") {
    return german ? localizeGermanNoteName(UNICODE_GERMAN_DISPLAY_NAMES[idx]) : UNICODE_INTL_DISPLAY_NAMES[idx];
  }
  const table = german
    ? (preferFlat ? GERMAN_FLAT_NAMES : GERMAN_SHARP_NAMES)
    : (preferFlat ? INTL_FLAT_NAMES : INTL_SHARP_NAMES);
  return localizeGermanNoteName(table[idx]);
}

// ---------- Buchstabengenaue Schreibung (Akkordtöne, auch Doppel-♯/♭) ----------
// Stammbuchstaben in internationaler Reihenfolge (B = deutsches H) mit Tonklasse.
const SPELLED_NOTE_LETTERS = Object.freeze(["C", "D", "E", "F", "G", "A", "B"]);
const SPELLED_LETTER_PCS = Object.freeze([0, 2, 4, 5, 7, 9, 11]);
// Deutsche Namen je Stammbuchstabe für die Vorzeichen −2 … +2 (Bb = B, Bbb = Heses, Ebb = Eses, Abb = Asas).
const GERMAN_SPELLED_NOTE_NAMES = Object.freeze({
  C: Object.freeze(["Ceses", "Ces", "C", "Cis", "Cisis"]),
  D: Object.freeze(["Deses", "Des", "D", "Dis", "Disis"]),
  E: Object.freeze(["Eses", "Es", "E", "Eis", "Eisis"]),
  F: Object.freeze(["Feses", "Fes", "F", "Fis", "Fisis"]),
  G: Object.freeze(["Geses", "Ges", "G", "Gis", "Gisis"]),
  A: Object.freeze(["Asas", "As", "A", "Ais", "Aisis"]),
  B: Object.freeze(["Heses", "B", "H", "His", "Hisis"])
});
const INTL_SPELLED_ACCIDENTALS = Object.freeze(["bb", "b", "", "#", "##"]);

/** Tonname aus Stammbuchstabe (Index in SPELLED_NOTE_LETTERS) und Vorzeichen −2 … +2, ohne Oktave. */
function formatSpelledPitchName(letterIdx, accidental = 0) {
  const acc = Math.max(-2, Math.min(2, Math.round(Number(accidental)) || 0));
  const letter = SPELLED_NOTE_LETTERS[normalizeLetter(letterIdx)];
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  return useIntl ? `${letter}${INTL_SPELLED_ACCIDENTALS[acc + 2]}` : localizeGermanNoteName(GERMAN_SPELLED_NOTE_NAMES[letter][acc + 2]);
}

/** H und B wie im Deutschen? Gilt für Nashville, Kapodaster, Transponieren, Stimmgerät und MIDI. */
function nnsUseGermanH() {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const prefIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  return ["de", "da", "sv", "no", "fi", "cs", "hu", "pl"].includes(lang) && !prefIntl;
}

/** Tonname nach der Einstellung wie auf der Klaviatur: H, B, Es, Fis oder B, B♭, E♭, F♯ */
function formatNnsPitch(noteStr) {
  if (!noteStr || !nnsUseGermanH()) return noteStr || "";
  const accidental = noteStr.endsWith("♭") ? -1 : noteStr.endsWith("♯") ? 1 : 0;
  return localizeGermanNoteName(GERMAN_SPELLED_NOTE_NAMES[noteStr[0]][accidental + 2]);
}

/** Stammbuchstabe als Index 0 … 6, auch wenn beim Weiterzählen die Oktave überschritten ist. */
function normalizeLetter(letterIdx) {
  return ((Math.round(Number(letterIdx)) % 7) + 7) % 7;
}

/** Vorzeichen, mit dem ein Stammbuchstabe die Note trifft (−2 … +2). null, wenn es mehr als zwei bräuchte. */
function getLetterAccidental(midi, letterIdx) {
  const m = Math.round(Number(midi));
  if (!Number.isFinite(m)) return null;
  let acc = normalizePitchClass(m) - SPELLED_LETTER_PCS[normalizeLetter(letterIdx)];
  if (acc > 6) acc -= 12;
  if (acc < -6) acc += 12;
  return Math.abs(acc) > 2 ? null : acc;
}

/**
 * Schreibt eine MIDI-Note auf einem vorgegebenen Stammbuchstaben (z. B. Terz von As = C-Buchstabe → „Ces“).
 * Liegt die Note mehr als zwei Halbtöne vom Stammton entfernt, gibt es keine sinnvolle Schreibung (null).
 * Mit `withOctave` folgt die wissenschaftliche Oktavzahl des Stammbuchstabens (His3 = C4, Ces4 = H3).
 */
function spellMidiOnLetter(midi, letterIdx, withOctave = false) {
  const acc = getLetterAccidental(midi, letterIdx);
  if (acc === null) return null;
  const name = formatSpelledPitchName(letterIdx, acc);
  return withOctave ? `${name}${Math.floor((Math.round(Number(midi)) - acc) / 12) - 1}` : name;
}

/** Internationale Namen mit echten Vorzeichen (C#4 → C♯4, Bbb → B♭♭). Deutsche Namen wie „Es“ oder „B“ bleiben unverändert. */
function withAccidentalSigns(name) {
  return String(name ?? "").replace(/^([A-G])(#{1,2}|b{1,2})/, (_, letter, acc) => letter + acc.replace(/#/g, "♯").replace(/b/g, "♭"));
}

// ---------- Die passende Schreibung wählen ----------
// Übliche Stammbuchstaben je Tonklasse wie in den Dur-Tonarten der App (Des, Es, Fis, As, B)
const USUAL_ROOT_LETTERS = Object.freeze([0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6]);
const DOUBLE_ACCIDENTAL_EFFORT = 20; // Ein Doppelvorzeichen wiegt schwerer als alle einfachen einer Leiter

/** Wie mühsam sich eine Note auf einem Stammbuchstaben liest: 0 ohne Vorzeichen, 1 mit einem. */
function getSpellingEffort(midi, letterIdx) {
  const acc = getLetterAccidental(midi, letterIdx);
  if (acc === null) return 2 * DOUBLE_ACCIDENTAL_EFFORT;
  return Math.abs(acc) === 2 ? DOUBLE_ACCIDENTAL_EFFORT : Math.abs(acc);
}

/**
 * Stammbuchstabe für einen Grundton, dessen Schreibung die App selbst wählt: der mit dem kleineren Aufwand,
 * also cis- statt des-Moll und Des- statt Cis-Dur. Bei Gleichstand gilt der übliche Name, weiße Tasten behalten ihren.
 * `getEffort(letterIdx)` bewertet alle Töne, die mit dem Grundton zusammen erscheinen.
 */
function pickRootLetter(rootMidi, getEffort, usualLetters = USUAL_ROOT_LETTERS) {
  const usual = usualLetters[normalizePitchClass(rootMidi)];
  const accidental = getLetterAccidental(rootMidi, usual);
  if (!accidental) return usual;
  const other = normalizeLetter(usual + accidental);
  return getEffort(other) < getEffort(usual) ? other : usual;
}

/** Wie pickRootLetter für einen Akkord oder eine Leiter: `degrees` nennt zu jedem Halbton-Abstand die Tonstufe (1 = Grundton). */
function pickRootLetterForTones(rootMidi, offsets, degrees, usualLetters = USUAL_ROOT_LETTERS) {
  return pickRootLetter(rootMidi, letterIdx =>
    offsets.reduce((sum, offset, i) => sum + getSpellingEffort(rootMidi + offset, letterIdx + degrees[i] - 1), 0), usualLetters);
}

/** Zerlegt einen Tonart-/Grundton-Schlüssel wie „C“, „Bb“, „F#“, „Db“ in Stammbuchstabe und Vorzeichen. */
function parseSpelledRootKey(key) {
  const m = /^([A-G])(#{1,2}|b{1,2})?$/.exec(String(key || ""));
  if (!m) return null;
  const acc = !m[2] ? 0 : (m[2][0] === "#" ? m[2].length : -m[2].length);
  return { letterIdx: SPELLED_NOTE_LETTERS.indexOf(m[1]), accidental: acc };
}

/**
 * Oktavgenauer Notenname in Helmholtz-Schreibweise (deutsche Tradition):
 * Subkontra C₂, Kontra C₁, große Oktave C, kleine Oktave c, eingestrichen c', zweigestrichen c'' …
 * `baseName` ist der Tonname ohne Oktave („C“, „Fis“, „B♭“), `octave` die wissenschaftliche
 * Oktavzahl (C4 = mittleres C = c').
 */
const HELMHOLTZ_SUBSCRIPT_DIGITS = Object.freeze(["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"]);

function formatHelmholtzNoteName(baseName, octave) {
  const base = String(baseName || "C");
  const oct = Math.round(Number(octave));
  if (!Number.isFinite(oct)) return base;
  if (oct >= 3) {
    return base.charAt(0).toLowerCase() + base.slice(1) + "'".repeat(oct - 3);
  }
  if (oct === 2) return base.charAt(0).toUpperCase() + base.slice(1);
  const sub = String(2 - oct).split("").map(d => HELMHOLTZ_SUBSCRIPT_DIGITS[Number(d)] || d).join("");
  return base.charAt(0).toUpperCase() + base.slice(1) + sub;
}

/**
 * Kürzt nutzergetippten Text (Namen, Titel) auf höchstens `maxLength` UTF-16-Einheiten,
 * ohne ein Surrogatpaar (z. B. Emoji) zu zerschneiden – sonst bliebe ein halbes Zeichen
 * stehen, das als „�“ erscheint und so ins Profil wandert. Trimmt standardmäßig vorher
 * und nachher (idempotent); `{ trim: false }` für Live-Eingaben, bei denen ein Leerzeichen
 * am Ende beim Tippen erhalten bleiben muss. Nicht für IDs oder reine ASCII-Felder nötig.
 */
function truncateUserText(value, maxLength, options = null) {
  const trim = !(options && options.trim === false);
  const max = Math.max(0, Math.floor(Number(maxLength)) || 0);
  let text = String(value ?? "");
  if (trim) text = text.trim();
  text = text.slice(0, max).replace(/[\uD800-\uDBFF]$/, "");
  return trim ? text.trim() : text;
}

// ---------- Gemeinsame Tonklassen-/Tonart-Helfer für Übungen & Lazy-Werkzeuge ----------

function formatFreeplayPitchClass(pc, preferFlat = false) {
  const norm = ((pc % 12) + 12) % 12;
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  if (useIntl) {
    const sharp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
    const flat  = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"];
    return (preferFlat ? flat : sharp)[norm];
  }
  const sharpDe = ["C", "Cis", "D", "Dis", "E", "F", "Fis", "G", "Gis", "A", "B", "H"];
  const flatDe  = ["C", "Des", "D", "Es",  "E", "F", "Ges", "G", "As",  "A", "B", "H"];
  return localizeGermanNoteName((preferFlat ? flatDe : sharpDe)[norm]);
}

function getFreeplayPreferFlatForRoot(rootPc, tplId = "") {
  if ([5, 10, 3, 8, 1].includes(rootPc)) return true;
  if (tplId === "min" || tplId === "m7" || tplId === "dim" || tplId === "dim7" || tplId === "m7b5") {
    return [0, 5, 7, 10, 3, 8].includes(rootPc);
  }
  return false;
}

const WARMUP_KEY_CODES_BY_PC = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
const WARMUP_FLAT_PITCH_CLASSES = new Set([1, 3, 5, 8, 10]);
// Enharmonische Zuordnung passend zu MINOR_KEY_NAMES_DE/_INTL (cis/fis/gis mit #, es/b mit b)
const WARMUP_MINOR_FLAT_PITCH_CLASSES = new Set([0, 2, 3, 5, 7, 10]);

const WARMUP_VOICE_RANGES = {
  mixed:   { id: "mixed",   baseMidi: 60, de: "Chor-Mitte", en: "Choir Mid", subDe: "c¹–e² (C4–E5)", subEn: "C4–E5" },
  soprano: { id: "soprano", baseMidi: 62, de: "Sopran",     en: "Soprano",   subDe: "d¹–a² (D4–A5)", subEn: "D4–A5" },
  alto:    { id: "alto",    baseMidi: 57, de: "Alt",        en: "Alto",      subDe: "a–d² (A3–D5)", subEn: "A3–D5" },
  tenor:   { id: "tenor",   baseMidi: 48, de: "Tenor",      en: "Tenor",     subDe: "c–g¹ (C3–G4)", subEn: "C3–G4" },
  bass:    { id: "bass",    baseMidi: 43, de: "Bass",       en: "Bass",      subDe: "G–d¹ (G2–D4)", subEn: "G2–D4" }
};

function getLocalizedWarmupVoiceRange(voiceId = state?.warmup?.voiceRange) {
  const raw = WARMUP_VOICE_RANGES[voiceId] || WARMUP_VOICE_RANGES.mixed;
  return {
    ...raw,
    label: tr(raw.de, raw.en),
    sub: tr(raw.subDe, raw.subEn)
  };
}

function getWarmupKeyNameFromMidi(midi, tonality = "major") {
  const pc = ((midi % 12) + 12) % 12;
  const keyCode = WARMUP_KEY_CODES_BY_PC[pc] || "C";
  const isMinor = tonality === "minor";
  return {
    keyCode,
    keyName: getKeyDisplayName(keyCode, isMinor ? "minor" : "major"),
    preferFlat: isMinor ? WARMUP_MINOR_FLAT_PITCH_CLASSES.has(pc) : WARMUP_FLAT_PITCH_CLASSES.has(pc)
  };
}
