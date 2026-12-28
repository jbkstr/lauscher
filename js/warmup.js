// =====================================================
// EINSING-HELFER / VOCAL WARMUP ENGINE (#viewWarmup)
// =====================================================
"use strict";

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

const WARMUP_SOUND_MODES = {
  piano:         { id: "piano",       de: "Klavier",         en: "Piano" },
  "piano-voice": { id: "piano-voice", de: "Klavier + Stimme",en: "Piano + Voice" },
  voice:         { id: "voice",       de: "Stimme",          en: "Voice" }
};

const WARMUP_PHASES = [
  { id: "breath",    num: 1, cls: "phase-breath",    shortDe: "1 Atem",     shortEn: "1 Breath",    labelDe: "PHASE 1 • ATEM & KÖRPER",       labelEn: "PHASE 1 • BREATH & BODY" },
  { id: "resonance", num: 2, cls: "phase-resonance", shortDe: "2 Summen",   shortEn: "2 Humming",   labelDe: "PHASE 2 • RESONANZ & STIMMSITZ", labelEn: "PHASE 2 • RESONANCE & TONE" },
  { id: "arpeggio",  num: 3, cls: "phase-arpeggio",  shortDe: "3 Arpeggio", shortEn: "3 Arpeggios", labelDe: "PHASE 3 • ARPEGGIOS & UMFANG",  labelEn: "PHASE 3 • ARPEGGIOS & RANGE" },
  { id: "choir",     num: 4, cls: "phase-choir",     shortDe: "4 Chorklang",shortEn: "4 Choir",     labelDe: "PHASE 4 • VOKALE & CHORKLANG",  labelEn: "PHASE 4 • VOWELS & BLEND" }
];

const WARMUP_STEP_CATALOG = {
  "breath-circle": {
    id: "breath-circle",
    phaseId: "breath",
    kind: "breath-orb",
    titleDe: "Ruhige Bauchatmung",
    titleEn: "Calm Diaphragmatic Breathing",
    syllableDe: "ffff · ssss",
    syllableEn: "ffff · ssss",
    hintDe: "Schultern entspannt lassen – sanft in den Bauch einatmen und gleichmäßig auf ffff/ssss ausströmen.",
    hintEn: "Keep shoulders relaxed — breathe low into the belly and exhale steadily on ffff/ssss.",
    cycles: 4,
    cyclePhases: [
      { cue: "inhale", sec: 4.0, de: "Einatmen", en: "Inhale",  detailDe: "Tief in den Bauch einatmen…",         detailEn: "Inhale deeply into the belly…" },
      { cue: "hold",   sec: 1.5, de: "Halten",   en: "Hold",    detailDe: "Kurz weich und offen halten",         detailEn: "Hold gently without tension" },
      { cue: "exhale", sec: 5.5, de: "Ausatmen", en: "Exhale",  detailDe: "Gleichmäßig ausströmen: ffff / ssss", detailEn: "Exhale steadily: ffff / ssss" },
      { cue: "rest",   sec: 1.5, de: "Lösen",    en: "Release", detailDe: "Bauchdecke lösen & nachspüren",       detailEn: "Release & soften between cycles" }
    ]
  },
  "diaphragm-pulse": {
    id: "diaphragm-pulse",
    phaseId: "breath",
    kind: "breath-pulse",
    titleDe: "Zwerchfell-Impulse",
    titleEn: "Diaphragm Pulses",
    syllableDe: "P – T – K – Sch!",
    syllableEn: "P – T – K – Sh!",
    hintDe: "Kurze, federnde Bauchimpulse im Puls setzen – zwischen den Takten locker einatmen.",
    hintEn: "Articulate crisp rhythmic pulses from the core — let breath drop back in between bars.",
    rounds: 5,
    pulseCount: 4,
    restBeats: 2.5
  },
  "breath-478": {
    id: "breath-478",
    phaseId: "breath",
    kind: "breath-orb",
    titleDe: "4–7–8 Entspannungsatmung",
    titleEn: "4–7–8 Relaxing Breath",
    syllableDe: "4 Ein · 7 Halten · 8 Aus",
    syllableEn: "4 In · 7 Hold · 8 Out",
    hintDe: "Beruhigt Puls und Hochatmung vor dem Singen: 4 s ruhig einatmen, 7 s locker halten, 8 s weich ausströmen.",
    hintEn: "Calms nerves and upper-chest tension: inhale 4 s, hold gently 7 s, exhale softly for 8 s.",
    cycles: 4,
    cyclePhases: [
      { cue: "inhale", sec: 4.0, de: "Einatmen", en: "Inhale",  detailDe: "4 s ruhig durch die Nase in den Bauch",     detailEn: "4 s calm inhale into the belly" },
      { cue: "hold",   sec: 7.0, de: "Halten",   en: "Hold",    detailDe: "7 s weit und entspannt halten – kein Druck", detailEn: "7 s gentle hold — no throat tension" },
      { cue: "exhale", sec: 8.0, de: "Ausatmen", en: "Exhale",  detailDe: "8 s sanft und gleichmäßig auf ffff / ssss",  detailEn: "8 s soft, steady exhale on ffff / ssss" },
      { cue: "rest",   sec: 1.5, de: "Lösen",    en: "Release", detailDe: "Schultern & Bauchdecke komplett lösen",      detailEn: "Release shoulders & belly completely" }
    ]
  },
  "breath-farinelli": {
    id: "breath-farinelli",
    phaseId: "breath",
    kind: "breath-orb",
    titleDe: "Farinelli-Atemleiter",
    titleEn: "Farinelli Breath Ladder",
    syllableDe: "4 → 6 → 8 → 10 Sek.",
    syllableEn: "4 → 6 → 8 → 10 sec",
    hintDe: "Klassische Sänger-Steigerung: Einatmen, Rippen offen halten und Ausströmen werden jede Runde 2 Sekunden länger.",
    hintEn: "Classic singer’s drill: inhale, open-rib hold, and steady exhale grow by 2 seconds each round.",
    cycleRounds: [
      {
        labelDe: "Stufe 4–4–4", labelEn: "Step 4–4–4",
        phases: [
          { cue: "inhale", sec: 4.0, de: "Einatmen", en: "Inhale",  detailDe: "4 s gleichmäßig bis in die Flanken einatmen", detailEn: "4 s steady inhale into lower ribs" },
          { cue: "hold",   sec: 4.0, de: "Weiten",   en: "Suspend", detailDe: "4 s Rippen weit & Kehlkopf offen halten",     detailEn: "4 s suspend ribs wide, throat open" },
          { cue: "exhale", sec: 4.0, de: "Ausatmen", en: "Exhale",  detailDe: "4 s ruhiger Luftstrom auf ssss",              detailEn: "4 s steady airflow on ssss" },
          { cue: "rest",   sec: 2.0, de: "Lösen",    en: "Release", detailDe: "Kurz entspannen vor der nächsten Stufe",      detailEn: "Relax briefly before the next step" }
        ]
      },
      {
        labelDe: "Stufe 6–6–6", labelEn: "Step 6–6–6",
        phases: [
          { cue: "inhale", sec: 6.0, de: "Einatmen", en: "Inhale",  detailDe: "6 s langsam und dosiert einfüllen",           detailEn: "6 s slow, measured inhale" },
          { cue: "hold",   sec: 6.0, de: "Weiten",   en: "Suspend", detailDe: "6 s ruhig aufgespannt bleiben",               detailEn: "6 s stay gently expanded" },
          { cue: "exhale", sec: 6.0, de: "Ausatmen", en: "Exhale",  detailDe: "6 s fein dosiert auf ssss ausströmen",        detailEn: "6 s steady controlled ssss exhale" },
          { cue: "rest",   sec: 2.0, de: "Lösen",    en: "Release", detailDe: "Bauchdecke weich fallen lassen",              detailEn: "Let the belly soften" }
        ]
      },
      {
        labelDe: "Stufe 8–8–8", labelEn: "Step 8–8–8",
        phases: [
          { cue: "inhale", sec: 8.0, de: "Einatmen", en: "Inhale",  detailDe: "8 s fein einteilen – nicht zu früh voll sein", detailEn: "8 s pace the inhale — don’t rush" },
          { cue: "hold",   sec: 8.0, de: "Weiten",   en: "Suspend", detailDe: "8 s offen halten ohne den Hals zu schließen",  detailEn: "8 s keep open without locking the throat" },
          { cue: "exhale", sec: 8.0, de: "Ausatmen", en: "Exhale",  detailDe: "8 s konstanter Stützstrom auf ssss",           detailEn: "8 s constant supported ssss stream" },
          { cue: "rest",   sec: 2.0, de: "Lösen",    en: "Release", detailDe: "Kurz nachatmen für die Finalrunde",           detailEn: "Reset for the final round" }
        ]
      },
      {
        labelDe: "Stufe 10–10–10", labelEn: "Step 10–10–10",
        phases: [
          { cue: "inhale", sec: 10.0, de: "Einatmen", en: "Inhale",  detailDe: "10 s ultraruhig bis in Rücken & Flanken",     detailEn: "10 s ultra-calm fill into ribs & back" },
          { cue: "hold",   sec: 10.0, de: "Weiten",   en: "Suspend", detailDe: "10 s Weite halten – Gesicht bleibt weich",    detailEn: "10 s hold width — keep face soft" },
          { cue: "exhale", sec: 10.0, de: "Ausatmen", en: "Exhale",  detailDe: "10 s gleichmäßig bis zum letzten Moment",     detailEn: "10 s steady all the way to the finish" },
          { cue: "rest",   sec: 2.0,  de: "Lösen",    en: "Release", detailDe: "Stark! Tief durchatmen und lösen",            detailEn: "Great! Breathe naturally and release" }
        ]
      }
    ]
  },
  "breath-sustain": {
    id: "breath-sustain",
    phaseId: "breath",
    kind: "breath-orb",
    titleDe: "Langer Zisch-Ausatem (Stütze)",
    titleEn: "Long Hiss Exhale (Support)",
    syllableDe: "8 → 12 → 16 → 20 Sek.",
    syllableEn: "8 → 12 → 16 → 20 sec",
    hintDe: "Kurz und reflexartig einatmen (2 s), dann auf „ssss“ möglichst lange und gleichmäßig ohne Druckverlust ausströmen.",
    hintEn: "Take a quick, relaxed 2 s drop-in breath, then sustain a steady, even “ssss” stream without collapsing.",
    cycleRounds: [
      {
        labelDe: "Ausdauer 8 s", labelEn: "Sustain 8 s",
        phases: [
          { cue: "inhale", sec: 2.0, de: "Einfallen", en: "Drop in", detailDe: "2 s entspannt tief einfallen lassen",           detailEn: "2 s relaxed low drop-in breath" },
          { cue: "exhale", sec: 8.0, de: "ssss…",     en: "ssss…",   detailDe: "8 s völlig gleichmäßiger Luftstrom auf ssss",   detailEn: "8 s completely even airflow on ssss", tickEverySec: 4 },
          { cue: "rest",   sec: 2.0, de: "Lösen",     en: "Release", detailDe: "Bauchdecke lösen – Luft strömt von selbst nach", detailEn: "Release belly — let air drop back in" }
        ]
      },
      {
        labelDe: "Ausdauer 12 s", labelEn: "Sustain 12 s",
        phases: [
          { cue: "inhale", sec: 2.0,  de: "Einfallen", en: "Drop in", detailDe: "2 s locker in die Flanken einatmen",           detailEn: "2 s easy breath into the ribs" },
          { cue: "exhale", sec: 12.0, de: "ssss…",     en: "ssss…",   detailDe: "12 s schmal & sparsam dosieren – Rippen weit", detailEn: "12 s narrow, steady stream — keep ribs wide", tickEverySec: 4 },
          { cue: "rest",   sec: 2.0,  de: "Lösen",     en: "Release", detailDe: "Kurz entspannen vor 16 Sekunden",              detailEn: "Relax briefly before 16 seconds" }
        ]
      },
      {
        labelDe: "Ausdauer 16 s", labelEn: "Sustain 16 s",
        phases: [
          { cue: "inhale", sec: 2.0,  de: "Einfallen", en: "Drop in", detailDe: "2 s tief und geräuschlos einatmen",            detailEn: "2 s deep, silent inhale" },
          { cue: "exhale", sec: 16.0, de: "ssss…",     en: "ssss…",   detailDe: "16 s halten: feiner Strahl, nicht verschenken", detailEn: "16 s hold: thin steady stream, no waste", tickEverySec: 4 },
          { cue: "rest",   sec: 2.5,  de: "Lösen",     en: "Release", detailDe: "Schultern lockern für die 20-s-Runde",         detailEn: "Loosen shoulders for the 20 s round" }
        ]
      },
      {
        labelDe: "Ausdauer 20 s", labelEn: "Sustain 20 s",
        phases: [
          { cue: "inhale", sec: 2.5,  de: "Einfallen", en: "Drop in", detailDe: "2,5 s tief & weit einatmen",                   detailEn: "2.5 s deep, wide inhale" },
          { cue: "exhale", sec: 20.0, de: "ssss…",     en: "ssss…",   detailDe: "20 s Königsklasse: ruhig & gleichmäßig halten", detailEn: "20 s endurance: steady & calm to the end", tickEverySec: 4 },
          { cue: "rest",   sec: 2.0,  de: "Lösen",     en: "Release", detailDe: "Hervorragend! Frei weiteratmen",               detailEn: "Excellent! Breathe freely again" }
        ]
      }
    ]
  },
  "breath-staccato-sustain": {
    id: "breath-staccato-sustain",
    phaseId: "breath",
    kind: "breath-pulse",
    titleDe: "Staccato- & Stützstrom-Wechsel",
    titleEn: "Staccato-to-Sustain Core Drill",
    syllableDe: "F – F – F – F – FFFFF!",
    syllableEn: "F – F – F – F – FFFFF!",
    hintDe: "4 knackige Zwerchfell-Stöße direkt in einen stabil gehaltenen Ausatem überführen – ohne zwischendurch abzusetzen.",
    hintEn: "Fire 4 crisp core impulses straight into one steady sustained exhale without breaking airflow.",
    rounds: 4,
    pulseCount: 4,
    sustainBeats: 4.5,
    restBeats: 2.5
  },
  "siren-fifth": {
    id: "siren-fifth",
    phaseId: "resonance",
    kind: "vocal-siren",
    titleDe: "Sanfte Quinte-Sirene",
    titleEn: "Gentle 5th Vocal Siren",
    syllableDe: "Ng / Brrrr / Wuu",
    syllableEn: "Ng / Brrrr / Woo",
    degreesText: "1 ↗ 5 ↘ 1",
    hintDe: "Stufenlos und weich wie eine Sirene nach oben und wieder zurück gleiten – keine Stufen, kein Druck!",
    hintEn: "Glide smoothly up and back down like a siren — continuous pitch, zero strain!",
    sirenWaypoints: [
      { tFrac: 0.0, semi: 0 },
      { tFrac: 0.5, semi: 7 },
      { tFrac: 1.0, semi: 0 }
    ],
    glideBeats: 5.5,
    keyOffsets: [0, 1, 2, 3, 4, 5],
    cueChordBeats: 1.2,
    breathGapBeats: 0.75,
    postRestBeats: 0.9
  },
  "siren-octave": {
    id: "siren-octave",
    phaseId: "resonance",
    kind: "vocal-siren",
    titleDe: "Oktav-Sirene (Passaggio)",
    titleEn: "Octave Siren (Passaggio)",
    syllableDe: "Ng / Wuu / Mmm",
    syllableEn: "Ng / Woo / Mmm",
    degreesText: "1 ↗ 8 ↘ 1",
    hintDe: "Lass die Stimme stufenlos durch den Registerübergang (Brust → Kopf → Brust) gleiten – oben schlank und leicht bleiben.",
    hintEn: "Slide smoothly through your vocal bridge (chest → head → chest) — stay light and narrow at the top.",
    sirenWaypoints: [
      { tFrac: 0.0, semi: 0 },
      { tFrac: 0.5, semi: 12 },
      { tFrac: 1.0, semi: 0 }
    ],
    glideBeats: 7.0,
    keyOffsets: [0, 1, 2, 3, 4],
    cueChordBeats: 1.2,
    breathGapBeats: 0.8,
    postRestBeats: 1.0
  },
  "siren-wave": {
    id: "siren-wave",
    phaseId: "resonance",
    kind: "vocal-siren",
    titleDe: "Sirenen-Welle (Achterbahn)",
    titleEn: "Rollercoaster Siren Wave",
    syllableDe: "Wuu ↗ ↘ ↗ ↘",
    syllableEn: "Woo ↗ ↘ ↗ ↘",
    degreesText: "1 ↗ 5 ↘ 3 ↗ 8 ↘ 1",
    hintDe: "Folge dem Leuchtpunkt geschmeidig über beide Gipfel – ideal für flexible Stimmführung durch alle Register.",
    hintEn: "Follow the glowing dot smoothly across both peaks — builds effortless flexibility through the registers.",
    sirenWaypoints: [
      { tFrac: 0.00, semi: 0 },
      { tFrac: 0.27, semi: 7 },
      { tFrac: 0.48, semi: 4 },
      { tFrac: 0.75, semi: 12 },
      { tFrac: 1.00, semi: 0 }
    ],
    glideBeats: 8.5,
    keyOffsets: [0, 1, 2, 3],
    cueChordBeats: 1.2,
    breathGapBeats: 0.8,
    postRestBeats: 1.0
  },
  "humming-wave": {
    id: "humming-wave",
    phaseId: "resonance",
    kind: "vocal-pattern",
    titleDe: "Summen & Lippenflattern",
    titleEn: "Humming & Lip Trills",
    syllableDe: "Mmm / Brrrr",
    syllableEn: "Mmm / Brrrr",
    hintDe: "Weich nach vorne an die Lippen summen oder locker blubbern lassen (SOVT).",
    hintEn: "Hum gently forward to the lips or flutter with a relaxed lip trill (SOVT).",
    semitones: [0, 2, 4, 2, 0],
    noteBeats: [0.9, 0.9, 0.9, 0.9, 1.75],
    keyOffsets: [0, 1, 2, 3, 4, 5, 6],
    cueChordBeats: 1.25,
    breathGapBeats: 0.75,
    postRestBeats: 0.85,
    staccato: false
  },
  "fifth-sigh": {
    id: "fifth-sigh",
    phaseId: "resonance",
    kind: "vocal-pattern",
    titleDe: "Seufzer-Abgang (Quinte)",
    titleEn: "Descending 5th Sigh",
    syllableDe: "Mjaa – Nuu",
    syllableEn: "Myaa – Noo",
    hintDe: "Mit einem sanften Seufzer von oben weich durch das Register gleiten – Kiefer bleibt locker.",
    hintEn: "Glide gently downward like a relaxed sigh — keep the jaw soft and effortless.",
    semitones: [7, 5, 4, 2, 0],
    noteBeats: [1.0, 0.9, 0.9, 0.9, 1.85],
    keyOffsets: [5, 4, 3, 2, 1, 0],
    cueChordBeats: 1.25,
    breathGapBeats: 0.75,
    postRestBeats: 0.85,
    staccato: false
  },
  "major-scale": {
    id: "major-scale",
    phaseId: "arpeggio",
    isScale: true,
    tonality: "major",
    kind: "vocal-pattern",
    titleDe: "Dur-Tonleiter (auf & ab)",
    titleEn: "Major Scale (Up & Down)",
    syllableDe: "La – la / Do – Re – Mi",
    syllableEn: "La – la / Do – Re – Mi",
    hintDe: "Gleichmäßig legato über die ganze Oktave singen – die Halbtonschritte 3–4 und 7–8 bewusst hoch denken.",
    hintEn: "Sing smoothly legato across the full octave — keep semitones 3–4 and 7–8 bright and lifted.",
    semitones: [0, 2, 4, 5, 7, 9, 11, 12, 11, 9, 7, 5, 4, 2, 0],
    noteBeats: [0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 1.44],
    keyOffsets: [0, 1, 2, 3, 4],
    cueChordBeats: 1.25,
    breathGapBeats: 0.75,
    postRestBeats: 0.9,
    staccato: false
  },
  "minor-natural-scale": {
    id: "minor-natural-scale",
    phaseId: "arpeggio",
    isScale: true,
    tonality: "minor",
    kind: "vocal-pattern",
    titleDe: "Natürliches Moll (auf & ab)",
    titleEn: "Natural Minor Scale (Up & Down)",
    syllableDe: "Na – na – na",
    syllableEn: "Na – na – na",
    hintDe: "Weiche Moll-Farbe halten – auf die kleine Terz (♭3) und die entspannten Stufen ♭6 und ♭7 achten.",
    hintEn: "Keep a warm minor color — listen closely to the minor 3rd (♭3) and relaxed ♭6 and ♭7.",
    semitones: [0, 2, 3, 5, 7, 8, 10, 12, 10, 8, 7, 5, 3, 2, 0],
    noteBeats: [0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 1.44],
    keyOffsets: [0, 1, 2, 3, 4],
    cueChordBeats: 1.25,
    breathGapBeats: 0.75,
    postRestBeats: 0.9,
    staccato: false
  },
  "minor-harmonic-scale": {
    id: "minor-harmonic-scale",
    phaseId: "arpeggio",
    isScale: true,
    tonality: "minor",
    kind: "vocal-pattern",
    titleDe: "Harmonisches Moll (auf & ab)",
    titleEn: "Harmonic Minor Scale (Up & Down)",
    syllableDe: "Ma – ma – ma",
    syllableEn: "Ma – ma – ma",
    hintDe: "Zwischen ♭6 und erhöhter 7. Stufe sauber spannen – der Leitton (7) zieht eng zur Oktave.",
    hintEn: "Span the wider step between ♭6 and raised 7 cleanly — let the leading tone (7) pull into the octave.",
    semitones: [0, 2, 3, 5, 7, 8, 11, 12, 11, 8, 7, 5, 3, 2, 0],
    noteBeats: [0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 1.44],
    keyOffsets: [0, 1, 2, 3, 4],
    cueChordBeats: 1.25,
    breathGapBeats: 0.75,
    postRestBeats: 0.9,
    staccato: false
  },
  "minor-melodic-scale": {
    id: "minor-melodic-scale",
    phaseId: "arpeggio",
    isScale: true,
    tonality: "minor",
    kind: "vocal-pattern",
    titleDe: "Melodisches Moll (auf & ab)",
    titleEn: "Melodic Minor Scale (Up & Down)",
    syllableDe: "La – le – li – lo",
    syllableEn: "La – le – li – lo",
    hintDe: "Aufwärts mit hoher 6. und 7. Stufe fließend öffnen, abwärts weich über ♭7 und ♭6 natürlich zurückkehren.",
    hintEn: "Ascend smoothly with raised 6th and 7th, then descend naturally through ♭7 and ♭6.",
    semitones: [0, 2, 3, 5, 7, 9, 11, 12, 10, 8, 7, 5, 3, 2, 0],
    noteBeats: [0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 0.72, 1.44],
    keyOffsets: [0, 1, 2, 3, 4],
    cueChordBeats: 1.25,
    breathGapBeats: 0.75,
    postRestBeats: 0.9,
    staccato: false
  },
  "triad-syllables": {
    id: "triad-syllables",
    phaseId: "arpeggio",
    kind: "vocal-pattern",
    titleDe: "Dreiklangs-Arpeggio",
    titleEn: "Triad Syllable Arpeggio",
    syllableDe: "Ma – Me – Mi – Mo – Mu",
    syllableEn: "Mah – Meh – Mee – Moh – Moo",
    hintDe: "Vokale auf demselben Stimmstrom verbinden, bei jedem Halbton frisch nach oben denken.",
    hintEn: "Link vowels on one steady airflow; think gently upward as each semitone rises.",
    semitones: [0, 4, 7, 4, 0],
    noteBeats: [0.85, 0.85, 0.9, 0.85, 1.7],
    keyOffsets: [0, 1, 2, 3, 4, 5, 6, 7],
    cueChordBeats: 1.25,
    breathGapBeats: 0.7,
    postRestBeats: 0.8,
    staccato: false
  },
  "octave-staccato": {
    id: "octave-staccato",
    phaseId: "arpeggio",
    kind: "vocal-pattern",
    titleDe: "Oktav-Arpeggio (federnd)",
    titleEn: "Bouncy Octave Arpeggio",
    syllableDe: "Ha – ha – ha – ha!",
    syllableEn: "Ha – ha – ha – ha!",
    hintDe: "Leicht und präzise aus dem Zwerchfell abfedern – oben offen und ohne Druck klingen.",
    hintEn: "Bounce lightly from the core — let the top octave ring open without pushing.",
    semitones: [0, 4, 7, 12, 7, 4, 0],
    noteBeats: [0.65, 0.65, 0.65, 0.95, 0.65, 0.65, 1.55],
    keyOffsets: [2, 3, 4, 5, 6, 7],
    cueChordBeats: 1.25,
    breathGapBeats: 0.75,
    postRestBeats: 0.85,
    staccato: true
  },
  "cool-down-arp": {
    id: "cool-down-arp",
    phaseId: "arpeggio",
    kind: "vocal-pattern",
    titleDe: "Lagen-Ausgleich (Abwärts)",
    titleEn: "Register Cool-Down (Descending)",
    syllableDe: "Joo – oo – ooh",
    syllableEn: "Yoh – oh – ooh",
    hintDe: "Kopfklang behutsam in die entspannte Mittellage mitnehmen und weich abrunden.",
    hintEn: "Carry head resonance smoothly back down into a relaxed middle voice.",
    semitones: [12, 7, 4, 0],
    noteBeats: [1.0, 0.9, 0.9, 1.85],
    keyOffsets: [6, 5, 4, 3, 2],
    cueChordBeats: 1.2,
    breathGapBeats: 0.7,
    postRestBeats: 0.85,
    staccato: false
  },
  "vowel-blend": {
    id: "vowel-blend",
    phaseId: "choir",
    kind: "vowel-blend",
    titleDe: "Vokal-Wandern (Chor-Blend)",
    titleEn: "Vowel Morph & Blend",
    syllableDe: "U → O → A → E → I",
    syllableEn: "Oo → Oh → Ah → Eh → Ee",
    hintDe: "Auf einem liegenden Ton weich von dunklem U bis hellem I übergehen, ohne dass der Klang abreißt.",
    hintEn: "Morph smoothly across all five vowels on one steady pitch without breaking the line.",
    vowelsDe: ["Uuuu…", "Oooo…", "Aaaa…", "Eeee…", "Iiii…"],
    vowelsEn: ["Oooo…", "Ohhh…", "Ahhh…", "Ehhh…", "Eeee…"],
    vowelsFr: ["Ouuu…", "Oooo…", "Aaaa…", "Éééé…", "Iiii…"],
    vowelsEs: ["Uuuu…", "Oooo…", "Aaaa…", "Eeee…", "Iiii…"],
    vowelsIt: ["Uuuu…", "Oooo…", "Aaaa…", "Eeee…", "Iiii…"],
    vowelsPl: ["Uuuu…", "Oooo…", "Aaaa…", "Eeee…", "Iiii…"],
    vowelsTr: ["Uuuu…", "Oooo…", "Aaaa…", "Eeee…", "İiii…"],
    vowelsUk: ["Уууу…", "Оооо…", "Аааа…", "Ееее…", "Іііі…"],
    vowelsUr: ["اُووو…", "اووو…", "آااا…", "اےےے…", "اِییی…"],
    vowelsAr: ["أُووو…", "أووو…", "آااا…", "إيهه…", "إييي…"],
    vowelsSv: ["Oooo…", "Åååå…", "Aaaa…", "Eeee…", "Iiii…"],
    vowelsNl: ["Oeoe…", "Oooo…", "Aaaa…", "Eeee…", "Ieie…"],
    vowelsEl: ["Ουουου…", "Οοοο…", "Αααα…", "Εεεε…", "Ιιιι…"],
    vowelsJa: ["ウー…", "オー…", "アー…", "エー…", "イー…"],
    vowelsKo: ["우…", "오…", "아…", "에…", "이…"],
    vowelsHu: ["Uuuu…", "Oooo…", "Áááá…", "Eeee…", "Iiii…"],
    vowelsNo: ["Oooo…", "Åååå…", "Aaaa…", "Eeee…", "Iiii…"],
    keyOffsets: [0, 2, 4, 5],
    cueChordBeats: 1.35,
    breathGapBeats: 0.8,
    vowelStepBeats: 1.9,
    postRestBeats: 1.0
  },
  "choir-cadence": {
    id: "choir-cadence",
    phaseId: "choir",
    kind: "choir-cadence",
    titleDe: "SATB Chor-Blend & Schlusskadenz",
    titleEn: "SATB Choir Blend & Cadence",
    syllableDe: "Nuu / Ahh (SATB)",
    syllableEn: "Noo / Ahh (SATB)",
    hintDe: "Jede Stimme rastet nacheinander in den reinen Schlussakkord ein – ruhig lauschen und einschwingen.",
    hintEn: "Hear each voice lock in from root up to 3rd and 8ve — blend smoothly into just intonation.",
    keyOffsets: [0, 2, 4],
    breathGapBeats: 0.8,
    stackStepBeats: 1.15,
    holdBeats: 4.5,
    postRestBeats: 1.4
  }
};

const WARMUP_PRESETS = [
  {
    id: "arpeggio-focus",
    badge: `<span>1·3</span><span>5·8</span>`,
    circle: "circle-peach node-circle-stack node-circle-arpeggio",
    titleDe: "Arpeggio & Register-Training",
    titleEn: "Arpeggio & Register Drill",
    descDe: "Fokus auf Beweglichkeit, Staccato-Oktaven und sanften Lagen-Ausgleich",
    descEn: "Focused agility work: humming, triad vows, staccato octaves & cool-down",
    steps: [
      { id: "humming-wave", keyOffsets: [0, 2, 4] },
      { id: "triad-syllables" },
      { id: "octave-staccato" },
      { id: "cool-down-arp" },
      { id: "choir-cadence", keyOffsets: [0] }
    ]
  },
  {
    id: "scales-focus",
    badge: "1↗8",
    circle: "circle-peach",
    titleDe: "Tonleitern (Dur & Moll)",
    titleEn: "Scales (Major & Minor)",
    descDe: "Ganze Oktav-Tonleitern singen: Dur sowie natürliches, harmonisches & melodisches Moll",
    descEn: "Sing full octave scales: major plus natural, harmonic & melodic minor",
    steps: [
      { id: "humming-wave", keyOffsets: [0, 2, 4] },
      { id: "major-scale" },
      { id: "minor-natural-scale" },
      { id: "minor-harmonic-scale" },
      { id: "minor-melodic-scale" },
      { id: "choir-cadence", keyOffsets: [0] }
    ]
  },
  {
    id: "breath-intensive",
    badge: "4·7·8",
    circle: "circle-sage",
    titleDe: "Atem & Stütze",
    titleEn: "Breath & Support",
    descDe: "4–7–8 Entspannung, Farinelli-Atemleiter (4–10 s), langer Zisch-Ausatem (bis 20 s) & Stützstrom-Drill",
    descEn: "4–7–8 relaxation, Farinelli ladder (4–10 s), long hiss sustain (up to 20 s) & core pulse-to-sustain",
    steps: [
      { id: "breath-478" },
      { id: "breath-farinelli" },
      { id: "breath-sustain" },
      { id: "breath-staccato-sustain" }
    ]
  },
  {
    id: "siren-flow",
    badge: "∿",
    circle: "circle-lilac",
    titleDe: "Sirenen & Register-Flow",
    titleEn: "Vocal Sirens & Register Flow",
    descDe: "Stufenloses Gleiten durch das Passaggio: Quinte-Sirene, Oktav-Sirene & Achterbahn-Welle mit Live-Kurve",
    descEn: "Smooth gliding through your vocal bridge: 5th siren, octave siren & rollercoaster wave with live pitch curve",
    steps: [
      { id: "breath-circle", cycles: 2 },
      { id: "siren-fifth" },
      { id: "siren-octave" },
      { id: "siren-wave" },
      { id: "cool-down-arp", keyOffsets: [4, 3, 2] }
    ]
  },
  {
    id: "quick-3min",
    badge: "3:00",
    circle: "circle-lilac",
    titleDe: "Kompakt-Warmup (ca. 3 Min.)",
    titleEn: "Compact Warmup (~3 Min.)",
    descDe: "Kurzer Start für die Unterrichtsstunde: Atem, Summen, Dreiklang & Chorklang",
    descEn: "Fast lesson opener: breathing, humming, triad syllables & closing choir blend",
    steps: [
      { id: "breath-circle", cycles: 3 },
      { id: "humming-wave", keyOffsets: [0, 1, 2, 3, 4, 5, 6] },
      { id: "fifth-sigh", keyOffsets: [5, 4, 3, 2, 1] },
      { id: "triad-syllables" },
      { id: "vowel-blend", keyOffsets: [0, 2] },
      { id: "choir-cadence", keyOffsets: [0, 2] }
    ]
  },
  {
    id: "full-5min",
    badge: "5:00",
    circle: "circle-sage",
    titleDe: "5-Minuten Komplett-Einsingen",
    titleEn: "5-Min Complete Vocal Warmup",
    descDe: "Alle 4 Phasen: Atem, Summen, Tonleitern (Dur/Moll), Arpeggios & SATB-Chorklang",
    descEn: "All 4 phases: breathing, humming, major & minor scales, arpeggios & SATB blend",
    steps: [
      { id: "breath-circle", cycles: 3 },
      { id: "diaphragm-pulse", rounds: 4 },
      { id: "humming-wave", keyOffsets: [0, 1, 2, 3, 4] },
      { id: "siren-fifth", keyOffsets: [0, 2, 4] },
      { id: "fifth-sigh", keyOffsets: [4, 3, 2, 1] },
      { id: "major-scale", keyOffsets: [0, 1, 2] },
      { id: "minor-natural-scale", keyOffsets: [0, 1, 2] },
      { id: "triad-syllables", keyOffsets: [0, 1, 2, 3, 4] },
      { id: "octave-staccato", keyOffsets: [2, 3, 4, 5] },
      { id: "cool-down-arp", keyOffsets: [5, 4, 3, 2] },
      { id: "vowel-blend", keyOffsets: [0, 2, 4] },
      { id: "choir-cadence", keyOffsets: [0, 2] }
    ]
  },
  {
    id: "breath-choir",
    badge: "SATB",
    circle: "circle-sage",
    titleDe: "Chor-Atem & Intonation",
    titleEn: "Choir Breath & Intonation",
    descDe: "Atemstütze, Zwerchfell-Impulse, Vokalausgleich und reiner Chorklang",
    descEn: "Breath support, core pulses, vowel morphing & pure choral chord tuning",
    steps: [
      { id: "breath-circle" },
      { id: "diaphragm-pulse" },
      { id: "humming-wave", keyOffsets: [0, 1, 2, 3] },
      { id: "vowel-blend" },
      { id: "choir-cadence" }
    ]
  }
];

function getLocalizedWarmupPreset(presetId = state?.warmup?.presetId) {
  const raw = WARMUP_PRESETS.find(p => p.id === presetId) || WARMUP_PRESETS[0];
  return {
    ...raw,
    title: tr(raw.titleDe, raw.titleEn).replace(/(\d) (?=\S)/g, "$1\u00a0"),
    desc: tr(raw.descDe, raw.descEn)
  };
}

function getLocalizedWarmupVoiceRange(voiceId = state?.warmup?.voiceRange) {
  const raw = WARMUP_VOICE_RANGES[voiceId] || WARMUP_VOICE_RANGES.mixed;
  return {
    ...raw,
    label: tr(raw.de, raw.en),
    sub: tr(raw.subDe, raw.subEn)
  };
}

function getLocalizedWarmupSoundMode(soundId = state?.warmup?.soundMode) {
  const raw = WARMUP_SOUND_MODES[soundId] || WARMUP_SOUND_MODES["piano-voice"];
  return { ...raw, label: tr(raw.de, raw.en) };
}

function getWarmupStepsForPreset(presetId = state?.warmup?.presetId) {
  const preset = WARMUP_PRESETS.find(p => p.id === presetId) || WARMUP_PRESETS[0];
  return preset.steps.map(entry => {
    const base = WARMUP_STEP_CATALOG[entry.id];
    return { ...base, ...entry };
  });
}

function getWarmupPhaseInfo(phaseId) {
  const raw = WARMUP_PHASES.find(p => p.id === phaseId) || WARMUP_PHASES[0];
  return {
    ...raw,
    short: tr(raw.shortDe, raw.shortEn),
    label: tr(raw.labelDe, raw.labelEn)
  };
}

function getWarmupPhasePillLabel(phase, steps) {
  if (phase.id === "resonance" && Array.isArray(steps)) {
    const p2Steps = steps.filter(s => s.phaseId === "resonance");
    const hasSirens = p2Steps.some(s => s.kind === "vocal-siren");
    const hasNonSirens = p2Steps.some(s => s.kind !== "vocal-siren");
    if (hasSirens && !hasNonSirens) return tr("2 Sirenen", "2 Sirens");
  }
  if (phase.id === "arpeggio" && Array.isArray(steps)) {
    const p3Steps = steps.filter(s => s.phaseId === "arpeggio");
    const hasScales = p3Steps.some(s => s.isScale);
    const hasNonScales = p3Steps.some(s => !s.isScale);
    if (hasScales && !hasNonScales) return tr("3 Tonleitern", "3 Scales");
    if (hasScales && hasNonScales) return tr("3 Umfang", "3 Range");
  }
  return tr(phase.shortDe, phase.shortEn);
}

function getWarmupStagePhaseLabel(step, phaseInfo) {
  if (step?.kind === "vocal-siren") {
    return tr("PHASE 2 • SIRENEN & REGISTER-FLOW", "PHASE 2 • VOCAL SIRENS & FLOW");
  }
  if (step?.phaseId === "arpeggio" && step?.isScale) {
    return tr("PHASE 3 • TONLEITERN (DUR & MOLL)", "PHASE 3 • SCALES (MAJOR & MINOR)");
  }
  return phaseInfo.label;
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

function getWarmupStepRoundCount(step) {
  if (!step) return 1;
  if (step.kind === "breath-orb") return 1;
  if (step.kind === "breath-pulse") return step.rounds || 4;
  return Array.isArray(step.keyOffsets) && step.keyOffsets.length ? step.keyOffsets.length : 1;
}

const WARMUP_BREATH_RELEASE_MS = 220;

function getWarmupRoundDurationSec(step, bpm = WARMUP_DEFAULT_BPM) {
  const beatSec = 60 / Math.max(60, Math.min(140, Number(bpm) || WARMUP_DEFAULT_BPM));
  if (step.kind === "breath-orb") {
    if (Array.isArray(step.cycleRounds) && step.cycleRounds.length > 0) {
      return WARMUP_BREATH_RELEASE_MS / 1000 + step.cycleRounds.reduce(
        (sum, r) => sum + (r.phases || []).reduce((ps, p) => ps + p.sec, 0),
        0
      );
    }
    const oneCycle = (step.cyclePhases || []).reduce((sum, p) => sum + p.sec, 0);
    return (step.cycles || 3) * oneCycle + WARMUP_BREATH_RELEASE_MS / 1000;
  }
  if (step.kind === "breath-pulse") {
    return ((step.pulseCount || 4) + (step.sustainBeats || 0) + (step.restBeats || 2.5)) * beatSec;
  }
  if (step.kind === "vocal-siren") {
    return ((step.cueChordBeats || 1.2) + (step.breathGapBeats || 0.75) + (step.glideBeats || 6.0) + (step.postRestBeats || 0.9)) * beatSec;
  }
  if (step.kind === "vowel-blend") {
    const vowelsLen = (step.vowelsDe || []).length || 5;
    return ((step.cueChordBeats || 1.35) + (step.breathGapBeats || 0.8) + vowelsLen * (step.vowelStepBeats || 1.9) + (step.postRestBeats || 1.0)) * beatSec;
  }
  if (step.kind === "choir-cadence") {
    return ((step.cueChordBeats || 1.25) + (step.breathGapBeats || 0.75) + 4 * (step.stackStepBeats || 1.15) + (step.holdBeats || 4.5) + (step.postRestBeats || 1.4)) * beatSec;
  }
  const notesBeats = (step.noteBeats || []).reduce((sum, b) => sum + b, 0);
  return ((step.cueChordBeats || 1.25) + (step.breathGapBeats || 0.75) + notesBeats + (step.postRestBeats || 0.85)) * beatSec;
}

function getWarmupRemainingSec(w = state.warmup) {
  const steps = getWarmupStepsForPreset(w?.presetId);
  const bpm = w?.bpm || WARMUP_DEFAULT_BPM;
  const sIdx = Math.max(0, Math.min(steps.length, w?.stepIndex || 0));
  if (w?.status === "completed") return 0;

  let totalSec = 0;
  for (let i = sIdx; i < steps.length; i++) {
    const step = steps[i];
    const roundCount = getWarmupStepRoundCount(step);
    const roundSec = getWarmupRoundDurationSec(step, bpm);
    const startRound = i === sIdx ? Math.max(0, Math.min(roundCount - 1, w?.keyOffsetIndex || 0)) : 0;
    totalSec += (roundCount - startRound) * roundSec;
    // Bereits geplante Töne behalten beim Verschieben des Reglers ihr ursprüngliches Tempo.
    if (i === sIdx && w.status === "running" && w.roundBpm && w.roundBpm !== bpm) {
      totalSec += getWarmupRoundDurationSec(step, w.roundBpm) - roundSec;
    }
  }
  return Math.max(0, Math.round(totalSec));
}

function getWarmupTonicMidi(step, roundIdx = 0, w = state.warmup) {
  const voiceDef = getLocalizedWarmupVoiceRange(w?.voiceRange);
  const offset = Array.isArray(step?.keyOffsets) && step.keyOffsets.length > 0
    ? step.keyOffsets[Math.max(0, Math.min(step.keyOffsets.length - 1, roundIdx))]
    : 0;
  const rawMidi = voiceDef.baseMidi + offset + (w?.transposeShift || 0);
  return Math.max(36, Math.min(82, rawMidi));
}

// Atem-Legende: zeigt, welcher Klang zu welcher Atemphase gehört (Chips unter der Atemkugel).
// Außerhalb einer laufenden Übung spielt ein Tipp auf einen Chip den Klang zum Probehören.
const WARMUP_BREATH_LEGEND_ITEMS = {
  inhale: { de: "Einatmen", en: "Inhale",  icon: '<path d="M3 11 11 3"/><path d="M5.5 3H11v5.5"/>' },
  hold:   { de: "Halten",   en: "Hold",    icon: '<path d="M2 6h10a5 5 0 0 1-10 0z"/>' },
  exhale: { de: "Ausatmen", en: "Exhale",  icon: '<path d="M3 3l8 8"/><path d="M11 5.5V11H5.5"/>' },
  rest:   { de: "Lösen",    en: "Release", icon: '<circle cx="7" cy="7" r="2.6" fill="currentColor" stroke="none"/>' },
  pulse:  { de: "Impuls",   en: "Pulse",   icon: '<path d="M8.2 1.5 3.8 8h3.4l-1 4.5L10.6 6H7.2z"/>' }
};
const WARMUP_BREATH_PREVIEW_SEC = { inhale: 2.8, hold: 2.4, exhale: 2.8, rest: 1.4, pulse: 0.5 };
let _warmupBreathPreviewTimerId = null;

// Tiefes, erdendes Bass-Register (C2–H2 als Grundton) für ruhige Atemführung
function getWarmupBreathBaseMidi(tonicMidi) {
  let base = Number.isFinite(tonicMidi) ? tonicMidi : 48;
  while (base > 47) base -= 12;
  while (base < 36) base += 12;
  return base;
}

function getWarmupBreathLegendCues(step) {
  if (!step) return [];
  if (step.kind === "breath-pulse") {
    return ["pulse", (step.sustainBeats || 0) > 0 ? "exhale" : null, "inhale"].filter(Boolean);
  }
  if (step.kind !== "breath-orb") return [];
  const used = new Set();
  const rounds = Array.isArray(step.cycleRounds) && step.cycleRounds.length > 0
    ? step.cycleRounds
    : [{ phases: step.cyclePhases || [] }];
  rounds.forEach(rnd => (rnd.phases || []).forEach(p => used.add(p.cue)));
  return ["inhale", "hold", "exhale", "rest"].filter(cue => used.has(cue));
}

function syncWarmupBreathLegendActive(cueKey) {
  const legend = document.getElementById("warmupBreathLegend");
  if (!legend) return;
  legend.querySelectorAll(".warmup-breath-legend-chip").forEach(chip => {
    chip.classList.toggle("is-active", chip.dataset.cue === cueKey);
  });
}

function renderWarmupBreathLegend(step, show) {
  const legend = document.getElementById("warmupBreathLegend");
  if (!legend) return;
  const cues = show ? getWarmupBreathLegendCues(step) : [];
  legend.classList.toggle("hidden", cues.length === 0);
  if (cues.length === 0) return;
  const w = state.warmup;
  const lang = getAppLanguage();
  const buildKey = `${step.id}|${lang}`;
  if (legend.dataset.key !== buildKey) {
    legend.dataset.key = buildKey;
    legend.innerHTML = "";
    const chipsRow = document.createElement("div");
    chipsRow.className = "warmup-breath-legend-chips";
    cues.forEach(cue => {
      const item = WARMUP_BREATH_LEGEND_ITEMS[cue];
      const label = tr(item.de, item.en);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "warmup-breath-legend-chip";
      chip.dataset.cue = cue;
      chip.title = `${tr("Klang anhören", "Play sound")}: ${label}`;
      chip.setAttribute("aria-label", chip.title);
      chip.innerHTML = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.icon}</svg><span></span>`;
      chip.querySelector("span").textContent = label;
      chip.addEventListener("click", () => previewWarmupBreathCue(cue));
      chipsRow.appendChild(chip);
    });
    const hint = document.createElement("span");
    hint.className = "warmup-breath-legend-hint";
    hint.textContent = tr("Antippen zum Anhören", "Tap to listen");
    legend.append(chipsRow, hint);
  }
  legend.classList.toggle("is-running", w?.status === "running");
  legend.querySelectorAll("button").forEach(chip => { chip.disabled = w?.status === "running"; });
  syncWarmupBreathLegendActive(w?.status === "running" ? w.breathCueKey : "");
}

function previewWarmupBreathCue(cue) {
  const w = state.warmup;
  if (!w || w.status === "running" || !WARMUP_BREATH_LEGEND_ITEMS[cue]) return;
  const steps = getWarmupStepsForPreset(w.presetId);
  const step = steps[Math.min(w.stepIndex, steps.length - 1)];
  const baseMidi = getWarmupBreathBaseMidi(getWarmupTonicMidi(step, w.keyOffsetIndex || 0, w));
  const durSec = WARMUP_BREATH_PREVIEW_SEC[cue] || 2;
  const checkToken = w.token;
  const play = () => {
    if (state.currentView !== "warmup" || state.warmup.token !== checkToken || state.warmup.status === "running") return;
    audioEngine.stopPlayback?.();
    if (cue === "pulse") audioEngine.playWarmupBreathPulse(baseMidi, true);
    else audioEngine.playWarmupBreathCue(cue, baseMidi, durSec);
  };
  // iOS: Ton direkt im Tipp starten (kein await vor dem Abspielen)
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (audioEngine.isInitialized) play();
  else ensureAudioReady().then(play).catch(() => {});

  // Kugel und Chip zeigen kurz die angehörte Phase
  const orb = document.getElementById("warmupBreathOrb");
  const cueEl = document.getElementById("warmupBreathCue");
  if (orb) {
    orb.style.setProperty("--breath-dur", `${Math.max(0.3, durSec * 0.9).toFixed(2)}s`);
    orb.className = `warmup-breath-orb is-${cue}`;
  }
  if (cueEl) {
    const item = WARMUP_BREATH_LEGEND_ITEMS[cue];
    cueEl.textContent = tr(item.de, item.en);
  }
  syncWarmupBreathLegendActive(cue);
  if (_warmupBreathPreviewTimerId !== null) clearTimeout(_warmupBreathPreviewTimerId);
  _warmupBreathPreviewTimerId = setTimeout(() => {
    _warmupBreathPreviewTimerId = null;
    if (state.warmup.token !== checkToken || state.warmup.status === "running") return;
    if (state.currentView === "warmup") renderWarmupView();
  }, Math.max(700, durSec * 1000 + 250));
}

let _warmupBreathPhaseTimerId = null;
let _warmupSirenRafId = null;

function stopWarmupBreathPhaseTimer() {
  if (_warmupBreathPhaseTimerId !== null) {
    clearInterval(_warmupBreathPhaseTimerId);
    _warmupBreathPhaseTimerId = null;
  }
}

function startWarmupBreathPhaseTimer(durationSec, token) {
  stopWarmupBreathPhaseTimer();
  const timerEl = document.getElementById("warmupBreathTimer");
  if (!timerEl) return;
  const totalSec = Math.max(1, Number(durationSec) || 1);
  const startWall = Date.now();
  const update = () => {
    if (!state.warmup || state.warmup.token !== token || state.warmup.status !== "running") {
      stopWarmupBreathPhaseTimer();
      return;
    }
    const left = Math.max(0, totalSec - (Date.now() - startWall) / 1000);
    const shown = Math.ceil(left);
    timerEl.classList.remove("hidden");
    timerEl.textContent = shown > 0 ? `${shown} s` : "";
  };
  update();
  _warmupBreathPhaseTimerId = setInterval(update, 160);
}

function stopWarmupSirenAnimation() {
  if (_warmupSirenRafId !== null) {
    cancelAnimationFrame(_warmupSirenRafId);
    _warmupSirenRafId = null;
  }
}

function evalWarmupSirenSemi(waypoints, frac) {
  if (!Array.isArray(waypoints) || waypoints.length === 0) return 0;
  const f = Math.max(0, Math.min(1, frac));
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (f <= b.tFrac || i === waypoints.length - 2) {
      const span = Math.max(0.0001, b.tFrac - a.tFrac);
      const u = Math.max(0, Math.min(1, (f - a.tFrac) / span));
      const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
      return a.semi + (b.semi - a.semi) * ease;
    }
  }
  return waypoints[waypoints.length - 1].semi || 0;
}

function renderWarmupSirenStage(step, tonicMidi, progressFrac = -1) {
  const wrap = document.getElementById("warmupSirenWrap");
  if (!wrap || !step || step.kind !== "vocal-siren") return;
  const wps = Array.isArray(step.sirenWaypoints) && step.sirenWaypoints.length >= 2
    ? step.sirenWaypoints
    : [{ tFrac: 0, semi: 0 }, { tFrac: 0.5, semi: 7 }, { tFrac: 1, semi: 0 }];

  const maxSemi = Math.max(5, ...wps.map(p => p.semi || 0));
  const keyInfo = getWarmupKeyNameFromMidi(tonicMidi, "major");
  const lowNoteLabel = midiToGermanNote(tonicMidi, keyInfo.preferFlat);
  const highNoteLabel = midiToGermanNote(tonicMidi + maxSemi, keyInfo.preferFlat);

  const x0 = 42;
  const x1 = 255;
  const yBot = 74;
  const yTop = 20;
  const toX = (f) => x0 + f * (x1 - x0);
  const toY = (semi) => yBot - (semi / maxSemi) * (yBot - yTop);

  const samples = 48;
  const pts = [];
  for (let i = 0; i <= samples; i++) {
    const f = i / samples;
    pts.push(`${toX(f).toFixed(1)},${toY(evalWarmupSirenSemi(wps, f)).toFixed(1)}`);
  }
  const fullPath = `M ${pts[0]} L ${pts.slice(1).join(" L ")}`;

  const activeFrac = progressFrac >= 0 ? Math.max(0, Math.min(1, progressFrac)) : 0;
  const curSemi = evalWarmupSirenSemi(wps, activeFrac);
  const dotX = toX(activeFrac);
  const dotY = toY(curSemi);

  let activePath = "";
  if (progressFrac >= 0) {
    const activePts = [];
    const activeSteps = Math.max(2, Math.round(samples * activeFrac));
    for (let i = 0; i <= activeSteps; i++) {
      const f = (i / activeSteps) * activeFrac;
      activePts.push(`${toX(f).toFixed(1)},${toY(evalWarmupSirenSemi(wps, f)).toFixed(1)}`);
    }
    activePath = `M ${activePts[0]} L ${activePts.slice(1).join(" L ")}`;
  }

  wrap.innerHTML = `
    <svg class="warmup-siren-svg" viewBox="0 0 280 94" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="${x0}" y1="${yTop}" x2="${x1}" y2="${yTop}" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.22"/>
      <line x1="${x0}" y1="${yBot}" x2="${x1}" y2="${yBot}" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.22"/>
      <text x="${x0 - 6}" y="${yTop + 4}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="13" font-weight="700" fill="var(--lilac-strong, #8b7ec8)">${escapeHtml(highNoteLabel)}</text>
      <text x="${x0 - 6}" y="${yBot + 4}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="13" font-weight="700" fill="currentColor">${escapeHtml(lowNoteLabel)}</text>
      <path class="warmup-siren-track" d="${fullPath}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.22"/>
      <path id="warmupSirenActivePath" class="warmup-siren-active" d="${activePath}" fill="none" stroke="var(--lilac-strong, #8b7ec8)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle id="warmupSirenGlow" cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="${progressFrac >= 0 ? 11 : 7}" fill="var(--peach-strong, #e07a5f)" opacity="${progressFrac >= 0 ? 0.28 : 0.16}"/>
      <circle id="warmupSirenDot" cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="5.6" fill="var(--peach-strong, #e07a5f)" stroke="var(--surface-white, #fff)" stroke-width="2"/>
    </svg>
  `;
}

function startWarmupSirenAnimation(step, tonicMidi, glideDurMs, token) {
  stopWarmupSirenAnimation();
  const wps = step.sirenWaypoints || [{ tFrac: 0, semi: 0 }, { tFrac: 0.5, semi: 7 }, { tFrac: 1, semi: 0 }];
  const maxSemi = Math.max(5, ...wps.map(p => p.semi || 0));
  const x0 = 42;
  const x1 = 255;
  const yBot = 74;
  const yTop = 20;
  const toX = (f) => x0 + f * (x1 - x0);
  const toY = (semi) => yBot - (semi / maxSemi) * (yBot - yTop);

  renderWarmupSirenStage(step, tonicMidi, 0);
  const startMs = (typeof performance !== "undefined" && typeof performance.now === "function") ? performance.now() : Date.now();
  const reducedMotion = Boolean(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const tick = (nowMs) => {
    _warmupSirenRafId = null;
    if (!state.warmup || state.warmup.token !== token || state.warmup.status !== "running" || state.currentView !== "warmup") {
      return;
    }
    const frac = Math.max(0, Math.min(1, (nowMs - startMs) / Math.max(200, glideDurMs)));
    const curSemi = evalWarmupSirenSemi(wps, frac);
    const dot = document.getElementById("warmupSirenDot");
    const glow = document.getElementById("warmupSirenGlow");
    const activePath = document.getElementById("warmupSirenActivePath");

    if (dot && glow) {
      const cx = toX(frac).toFixed(1);
      const cy = toY(curSemi).toFixed(1);
      dot.setAttribute("cx", cx);
      dot.setAttribute("cy", cy);
      glow.setAttribute("cx", cx);
      glow.setAttribute("cy", cy);
      glow.setAttribute("r", reducedMotion ? "8" : String((10 + Math.sin(frac * Math.PI * 6) * 2).toFixed(1)));
    }
    if (activePath) {
      const stepsCount = Math.max(2, Math.round(44 * frac));
      const pts = [];
      for (let i = 0; i <= stepsCount; i++) {
        const f = (i / stepsCount) * frac;
        pts.push(`${toX(f).toFixed(1)},${toY(evalWarmupSirenSemi(wps, f)).toFixed(1)}`);
      }
      activePath.setAttribute("d", `M ${pts[0]} L ${pts.slice(1).join(" L ")}`);
    }

    const nearestMidi = Math.round(tonicMidi + curSemi);
    if (!state.warmup.activeMidis || state.warmup.activeMidis[0] !== nearestMidi) {
      state.warmup.activeMidis = [nearestMidi];
      updateWarmupKeyboardHighlights(tonicMidi, [nearestMidi]);
    }

    if (frac < 1) {
      _warmupSirenRafId = requestAnimationFrame(tick);
    }
  };

  _warmupSirenRafId = requestAnimationFrame(tick);
}

function resetWarmupCues(w) {
  w.activeMidis = [];
  w.patternIndex = -1;
  w.breathCueKey = "idle";
  w.breathCueText = "";
  w.vowelLabel = "";
  w.hintText = "";
  w.roundBpm = null;
  w.roundStartedWallMs = 0;
}

function clearWarmupTimers() {
  const w = state.warmup;
  if (!w) return;
  w.token += 1;
  if (_warmupBreathPreviewTimerId !== null) {
    clearTimeout(_warmupBreathPreviewTimerId);
    _warmupBreathPreviewTimerId = null;
  }
  stopWarmupBreathPhaseTimer();
  stopWarmupSirenAnimation();
  if (w.timerId !== null) {
    clearTimeout(w.timerId);
    w.timerId = null;
  }
  if (w.tickIntervalId !== null) {
    clearInterval(w.tickIntervalId);
    w.tickIntervalId = null;
  }
}

function scheduleWarmupCallback(fn, delayMs, expectedToken) {
  const w = state.warmup;
  if (!w) return;
  if (w.timerId !== null) {
    clearTimeout(w.timerId);
    w.timerId = null;
  }
  w.timerId = setTimeout(() => {
    w.timerId = null;
    if (!state.warmup || state.warmup.token !== expectedToken || state.warmup.status !== "running" || state.currentView !== "warmup") {
      return;
    }
    fn(expectedToken);
  }, Math.max(0, Math.round(delayMs)));
}

function toggleWarmupPopover(popoverId, btnId) {
  const target = document.getElementById(popoverId);
  if (!target) return;
  const wasHidden = target.classList.contains("hidden");
  closeTransientPopovers();
  if (wasHidden) {
    target.classList.remove("hidden");
    document.getElementById(btnId)?.classList.add("chip-open");
  }
}

// Auch für Tenor und Bass muss der Grundton des Schlussakkords erhalten bleiben.
function getWarmupChoirBass(tonicMidi) {
  return tonicMidi >= 48 ? tonicMidi - 12 : tonicMidi;
}

function renderWarmupKeyboard(tonicMidi, activeMidis = []) {
  const wrap = document.getElementById("warmupKeyboardWrap");
  if (!wrap) return;

  const activeSet = new Set(Array.isArray(activeMidis) ? activeMidis : []);
  const step = getWarmupStepsForPreset()[state.warmup.stepIndex];
  const lowest = step?.kind === "choir-cadence" ? getWarmupChoirBass(tonicMidi) : tonicMidi - 2;
  const startBase = Math.max(36, Math.min(72, lowest));
  const firstWhite = prevWhiteMidi(startBase);

  const whiteKeys = [];
  const blackKeys = [];
  let m = firstWhite;
  while (whiteKeys.length < 15 && m <= 96) {
    if (isWhiteMidi(m)) {
      whiteKeys.push({ midi: m, label: getWhiteNoteLabel(m % 12) });
    } else {
      blackKeys.push({ midi: m, afterWhiteIdx: whiteKeys.length - 1 });
    }
    m += 1;
  }

  const kb = document.createElement("div");
  kb.className = "warmup-kb";

  whiteKeys.forEach(wk => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "warmup-kb-white";
    btn.id = `warmupKey_${wk.midi}`;
    btn.dataset.midi = wk.midi;
    btn.setAttribute("aria-label", midiToGermanNote(wk.midi));
    if (wk.midi === tonicMidi) btn.classList.add("is-tonic");
    if (activeSet.has(wk.midi)) btn.classList.add("is-active");

    const pc = ((wk.midi % 12) + 12) % 12;
    if (pc === 0) btn.classList.add("is-c-key");
    if (pc === 0 || wk.midi === tonicMidi) {
      const oct = Math.floor(wk.midi / 12) - 1;
      const lbl = document.createElement("span");
      lbl.className = "warmup-kb-note";
      lbl.textContent = pc === 0 ? `${wk.label}${oct}` : wk.label;
      btn.appendChild(lbl);
    }

    btn.addEventListener("click", () => auditionWarmupKeyboardNote(wk.midi));
    kb.appendChild(btn);
  });

  const whiteCount = whiteKeys.length || 15;
  const blackWidthPct = (100 / whiteCount) * 0.62;

  blackKeys.forEach(bk => {
    if (bk.afterWhiteIdx < 0 || bk.afterWhiteIdx >= whiteCount - 1) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "warmup-kb-black";
    btn.id = `warmupKey_${bk.midi}`;
    btn.dataset.midi = bk.midi;
    btn.setAttribute("aria-label", midiToGermanNote(bk.midi));
    btn.style.left = `${((bk.afterWhiteIdx + 1) / whiteCount) * 100}%`;
    btn.style.width = `${blackWidthPct}%`;
    if (bk.midi === tonicMidi) btn.classList.add("is-tonic");
    if (activeSet.has(bk.midi)) btn.classList.add("is-active");

    btn.addEventListener("click", () => auditionWarmupKeyboardNote(bk.midi));
    kb.appendChild(btn);
  });

  wrap.innerHTML = "";
  wrap.appendChild(kb);
}

function updateWarmupKeyboardHighlights(tonicMidi, activeMidis = []) {
  const wrap = document.getElementById("warmupKeyboardWrap");
  if (!wrap) return;
  const hasTonicEl = document.getElementById(`warmupKey_${tonicMidi}`);
  const activeArr = Array.isArray(activeMidis) ? activeMidis : [];
  const missingActive = activeArr.some(m => !document.getElementById(`warmupKey_${m}`));
  if (!hasTonicEl || missingActive) {
    renderWarmupKeyboard(tonicMidi, activeArr);
    return;
  }
  const activeSet = new Set(activeArr);
  wrap.querySelectorAll("[data-midi]").forEach(el => {
    const midi = parseInt(el.dataset.midi, 10);
    el.classList.toggle("is-tonic", midi === tonicMidi);
    el.classList.toggle("is-active", activeSet.has(midi));
  });
}

async function auditionWarmupKeyboardNote(midi) {
  const w = state.warmup;
  const token = w.token;
  prepareAudioNonBlocking();
  if (!audioEngine.isInitialized) await ensureAudioReady();
  if (w.token !== token || state.currentView !== "warmup") return;
  audioEngine.playWarmupNotes(w.soundMode, [midiToNote(midi)], 0.85, false);
  w.activeMidis = [midi];
  updateWarmupKeyboardHighlights(w.currentTonicMidi, [midi]);
  setTimeout(() => {
    if (w.token === token && w.activeMidis[0] === midi && w.status !== "running") {
      state.warmup.activeMidis = [];
      updateWarmupKeyboardHighlights(state.warmup.currentTonicMidi, []);
    }
  }, 550);
}

function syncWarmupCountdownDisplay() {
  const w = state.warmup;
  const steps = getWarmupStepsForPreset(w.presetId);
  const step = steps[w.stepIndex];
  const elapsed = w.status === "running" && w.roundStartedWallMs
    ? Math.max(0, (Date.now() - w.roundStartedWallMs) / 1000) : 0;
  const badge = document.getElementById("warmupRemainingBadge");
  if (badge) badge.textContent = formatSessionMMSS(Math.max(0, getWarmupRemainingSec(w) - Math.floor(elapsed)));

  const progress = document.getElementById("warmupProgressFill");
  if (!progress) return;
  const fraction = step ? Math.min(1, elapsed / getWarmupRoundDurationSec(step, w.roundBpm || w.bpm)) : 0;
  const position = w.stepIndex + (w.keyOffsetIndex + fraction) / getWarmupStepRoundCount(step);
  progress.style.width = w.status === "completed" ? "100%" : `${100 * position / steps.length}%`;
}

// Die tatsächliche Tonfolge abbilden, einschließlich der abwärts veränderten melodischen Molltonleiter.
function getWarmupDegrees(step) {
  const labels = ["1", "♭2", "2", "♭3", "3", "4", "♯4", "5", "♭6", "6", "♭7", "7", "8"];
  return step.semitones.map(semi => labels[semi]);
}

function renderWarmupContour(step, index) {
  const wrap = document.getElementById("warmupContour");
  if (!wrap) return;
  wrap.classList.toggle("hidden", !step);
  if (!step) return;
  if (wrap.dataset.step !== step.id) {
    wrap.dataset.step = step.id;
    const degrees = getWarmupDegrees(step);
    const spacing = step.isScale ? 23 : 38;
    const width = 28 + (degrees.length - 1) * spacing;
    const pitchScale = step.isScale ? 3.65 : 3.2;
    const height = 28 + Math.max(...step.semitones) * pitchScale;
    const points = step.semitones.map((semi, i) => [14 + i * spacing, height - 14 - semi * pitchScale]);
    const nodes = points.map(([x, y], i) => `
      <g transform="translate(${x} ${y})">
        <circle r="${step.isScale ? 10.5 : 13}"/>
        <text y="4" text-anchor="middle">${degrees[i]}</text>
      </g>`).join("");
    wrap.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${degrees.join(" – ")}">
        <polyline points="${points.join(" ")}" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".42"/>
        ${nodes}
      </svg>`;
  }
  highlightWarmupDegree(index);
}

function highlightWarmupDegree(index) {
  const nodes = document.querySelectorAll("#warmupContour g");
  nodes.forEach((node, i) => node.classList.toggle("is-current", i === index));
}

function renderWarmupView() {
  if (typeof syncExerciseLandscapeDock === "function") {
    syncExerciseLandscapeDock(document.getElementById("viewWarmup"));
  }
  const w = state.warmup;
  if (!w) return;
  const preset = getLocalizedWarmupPreset(w.presetId);
  const steps = getWarmupStepsForPreset(w.presetId);
  const safeIdx = Math.max(0, Math.min(steps.length - 1, w.stepIndex));
  const step = steps[safeIdx];
  const phaseInfo = getWarmupPhaseInfo(step.phaseId);
  const voiceRange = getLocalizedWarmupVoiceRange(w.voiceRange);
  const soundMode = getLocalizedWarmupSoundMode(w.soundMode);
  const tonicMidi = getWarmupTonicMidi(step, w.keyOffsetIndex, w);
  w.currentTonicMidi = tonicMidi;

  const titleEl = document.getElementById("warmupTitleText");
  if (titleEl) titleEl.textContent = preset.title;

  const voiceBtn = document.getElementById("warmupVoiceBtn");
  if (voiceBtn) voiceBtn.textContent = voiceRange.label;
  document.querySelectorAll("[data-warmup-voice]").forEach(btn => {
    const selected = btn.dataset.warmupVoice === w.voiceRange;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });

  const soundBtn = document.getElementById("warmupSoundBtn");
  if (soundBtn) soundBtn.textContent = soundMode.label;
  document.querySelectorAll("[data-warmup-sound]").forEach(btn => {
    const selected = btn.dataset.warmupSound === w.soundMode;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });

  const bpmSlider = document.getElementById("warmupBpmSlider");
  if (bpmSlider) bpmSlider.value = w.bpm;
  syncWarmupTempoUI(w.bpm);

  syncWarmupCountdownDisplay();

  const pillsWrap = document.getElementById("warmupPhasePills");
  if (pillsWrap) {
    const phases = WARMUP_PHASES.filter(p => steps.some(s => s.phaseId === p.id));
    pillsWrap.classList.toggle("hidden", phases.length < 2);
    // Vorhandene Knöpfe behalten, damit beim Phasenwechsel der Tastaturfokus bleibt.
    const key = `${w.presetId}|${getAppLanguage()}`;
    if (pillsWrap.dataset.key !== key) {
      pillsWrap.dataset.key = key;
      pillsWrap.replaceChildren(...phases.map(p => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "warmup-phase-pill";
        pill.dataset.warmupPhase = p.id;
        // Die Nummern in den Sprachpaketen beziehen sich auf das vollständige Programm.
        pill.textContent = getWarmupPhasePillLabel(p, steps).replace(/^\d+\s+/, "");
        pill.addEventListener("click", () => jumpToWarmupPhase(p.id));
        return pill;
      }));
    }
    phases.forEach((phase, i) => {
      const pill = pillsWrap.children[i];
      const active = phase.id === step.phaseId && w.status !== "completed";
      pill.classList.toggle("is-done", phase.num < phaseInfo.num || w.status === "completed");
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });
  }

  const counterEl = document.getElementById("warmupStepCounter");
  if (counterEl) {
    counterEl.textContent = w.status === "completed"
      ? tr("Fertig ✓", "Done ✓")
      : `${safeIdx + 1} / ${steps.length}`;
  }

  const isBreath = step.kind === "breath-orb" || step.kind === "breath-pulse";
  const isSiren = step.kind === "vocal-siren";
  const stageCard = document.getElementById("warmupStageCard");
  if (stageCard) {
    stageCard.className = `central-stage warmup-stage-card ${phaseInfo.cls}${isBreath && w.status !== "completed" ? " is-breath-step" : ""}${isSiren && w.status !== "completed" ? " is-siren-step" : ""}`;
  }

  const mascotEl = document.getElementById("warmupMascotWrap");
  if (mascotEl) {
    const mood = w.status === "completed" ? "happy" : (isBreath ? "break" : (w.status === "running" ? "listening" : "idle"));
    rotateMascotSlot(mascotEl, mood, { slot: "warmup", keepIfSameMood: true });
  }

  const phaseBadgeEl = document.getElementById("warmupPhaseBadge");
  if (phaseBadgeEl) {
    phaseBadgeEl.textContent = w.status === "completed"
      ? tr("TRAINING ABGESCHLOSSEN", "SESSION COMPLETE")
      : getWarmupStagePhaseLabel(step, phaseInfo).split("•").pop().trim();
  }

  const orbWrap = document.getElementById("warmupBreathOrbWrap");
  const orb = document.getElementById("warmupBreathOrb");
  const orbCue = document.getElementById("warmupBreathCue");
  const orbTimer = document.getElementById("warmupBreathTimer");
  if (orbWrap && orb && orbCue) {
    orbWrap.classList.toggle("hidden", !isBreath || w.status === "completed");
    orb.className = "warmup-breath-orb";
    if (w.breathCueKey === "inhale") orb.classList.add("is-inhale");
    else if (w.breathCueKey === "hold") orb.classList.add("is-hold");
    else if (w.breathCueKey === "exhale") orb.classList.add("is-exhale");
    else if (w.breathCueKey === "rest") orb.classList.add("is-rest");
    else if (w.breathCueKey === "pulse") orb.classList.add("is-pulse");
    orbCue.textContent = w.breathCueText || tr("Bereit", "Ready");
    renderWarmupBreathLegend(step, isBreath && w.status !== "completed");
    if (orbTimer && (!isBreath || w.status !== "running")) {
      orbTimer.classList.add("hidden");
      orbTimer.textContent = "";
    }
  }

  const sirenWrap = document.getElementById("warmupSirenWrap");
  if (sirenWrap) {
    const showSiren = isSiren && w.status !== "completed";
    sirenWrap.classList.toggle("hidden", !showSiren);
    if (showSiren && _warmupSirenRafId === null) {
      renderWarmupSirenStage(step, tonicMidi, -1);
    }
  }

  const titleStepEl = document.getElementById("warmupStepTitle");
  if (titleStepEl) {
    titleStepEl.textContent = w.status === "completed"
      ? tr("Stimme ist warm & bereit!", "Voice is warm & ready!")
      : tr(step.titleDe, step.titleEn);
  }

  const sylEl = document.getElementById("warmupSyllableMain");
  if (sylEl) {
    sylEl.textContent = w.status === "completed"
      ? tr("Bravo!", "Great job!")
      : (w.vowelLabel || tr(step.syllableDe, step.syllableEn));
  }

  const degEl = document.getElementById("warmupPatternDegrees");
  renderWarmupContour(step.kind === "vocal-pattern" && w.status !== "completed" ? step : null, w.patternIndex);
  const showDeg = (isSiren || step.kind === "choir-cadence") && w.status !== "completed";
  if (degEl) {
    degEl.classList.toggle("hidden", !showDeg);
    if (showDeg) {
      degEl.textContent = isSiren ? step.degreesText : ["bass", "tenor", "alto", "soprano"]
        .map(id => getLocalizedWarmupVoiceRange(id).label).join(" → ");
    }
  }

  const stepTonality = step.tonality === "minor" ? "minor" : "major";
  const keyInfo = getWarmupKeyNameFromMidi(tonicMidi, stepTonality);
  const noteText = midiToGermanNote(tonicMidi, keyInfo.preferFlat);
  const keyBadgeEl = document.getElementById("warmupKeyNoteBadge");
  const roundTotal = getWarmupStepRoundCount(step);
  const showKeyBadge = !isBreath && w.status !== "completed";
  if (keyBadgeEl) {
    keyBadgeEl.classList.toggle("hidden", !showKeyBadge);
    if (showKeyBadge) {
      keyBadgeEl.textContent = `${keyInfo.keyName} (${noteText}) • ${w.keyOffsetIndex + 1}/${roundTotal}`;
    }
  }
  const metaRow = document.getElementById("warmupMetaRow");
  if (metaRow) {
    metaRow.classList.toggle("hidden", !showDeg && !showKeyBadge);
  }

  const hintEl = document.getElementById("warmupStageHint");
  if (hintEl) {
    if (w.status === "completed") {
      hintEl.textContent = tr(
        "Viel Freude beim Singen und Musizieren! Tippe unten auf Starten für eine neue Runde.",
        "Have a great rehearsal or practice session! Tap below to restart anytime."
      );
    } else if (w.hintText) {
      hintEl.textContent = w.hintText;
    } else {
      hintEl.textContent = tr(step.hintDe, step.hintEn);
    }
  }

  const manualBar = document.getElementById("warmupManualBar");
  const kbWrap = document.getElementById("warmupKeyboardWrap");
  const hideTonalTools = isBreath || w.status === "completed";
  const down = document.getElementById("warmupKeyDownBtn");
  const up = document.getElementById("warmupKeyUpBtn");
  if (down) down.disabled = tonicMidi <= 36 || w.transposeShift <= -12;
  if (up) up.disabled = tonicMidi >= 82 || w.transposeShift >= 12;
  if (manualBar) manualBar.classList.toggle("hidden", hideTonalTools);
  if (kbWrap) {
    kbWrap.classList.toggle("hidden", hideTonalTools);
    if (!hideTonalTools) {
      renderWarmupKeyboard(tonicMidi, w.activeMidis);
    }
  }

  const playBtn = document.getElementById("warmupPlayBtn");
  if (playBtn) {
    if (w.status === "running") {
      setDockActionButtonContent(playBtn, tr("⏸ Pause", "⏸ Pause"));
      playBtn.classList.add("btn-stop");
    } else if (w.status === "paused") {
      setDockActionButtonContent(playBtn, tr("▶ Weiter", "▶ Resume"));
      playBtn.classList.remove("btn-stop");
    } else if (w.status === "completed") {
      setDockActionButtonContent(playBtn, tr("Nochmal singen", "Sing Again"), { leadingIcon: DOCK_REFRESH_ICON_SVG });
      playBtn.classList.remove("btn-stop");
    } else {
      setDockActionButtonContent(playBtn, tr("▶ Singen starten", "▶ Start Singing"));
      playBtn.classList.remove("btn-stop");
    }
  }

  const prevBtn = document.getElementById("warmupPrevBtn");
  const nextBtn = document.getElementById("warmupNextBtn");
  if (prevBtn) prevBtn.disabled = w.stepIndex <= 0;
  if (nextBtn) nextBtn.disabled = safeIdx >= steps.length - 1;

  state.updateHeaderSubtext();
}

function getWarmupCueTriadMidis(tonicMidi, tonality = "major") {
  const third = tonality === "minor" ? 3 : 4;
  return [tonicMidi, tonicMidi + third, tonicMidi + 7];
}

function playWarmupTriadCue(tonicMidi, durSec, soundMode, tonality = "major") {
  const notes = getWarmupCueTriadMidis(tonicMidi, tonality).map(m => midiToNote(m));
  audioEngine.playWarmupNotes(soundMode, notes, durSec, true);
}

function playWarmupMajorTriadCue(tonicMidi, durSec, soundMode) {
  playWarmupTriadCue(tonicMidi, durSec, soundMode, "major");
}

function runCurrentWarmupRound() {
  const w = state.warmup;
  if (!w || w.status !== "running" || state.currentView !== "warmup") return;

  const steps = getWarmupStepsForPreset(w.presetId);
  if (w.stepIndex >= steps.length) {
    finishWarmupSession();
    return;
  }

  const step = steps[w.stepIndex];
  const roundCount = getWarmupStepRoundCount(step);
  if (w.keyOffsetIndex >= roundCount) {
    w.stepIndex += 1;
    w.keyOffsetIndex = 0;
    w.transposeShift = 0;
    runCurrentWarmupRound();
    return;
  }

  const token = w.token;
  const beatSec = 60 / Math.max(60, Math.min(140, w.bpm || WARMUP_DEFAULT_BPM));
  const beatMs = beatSec * 1000;
  const tonicMidi = getWarmupTonicMidi(step, w.keyOffsetIndex, w);
  const stepTonality = step.tonality === "minor" ? "minor" : "major";
  const keyInfo = getWarmupKeyNameFromMidi(tonicMidi, stepTonality);
  w.currentTonicMidi = tonicMidi;
  resetWarmupCues(w);
  w.roundBpm = w.bpm;
  w.roundStartedWallMs = Date.now();

  if (w.tickIntervalId !== null) clearInterval(w.tickIntervalId);
  w.tickIntervalId = setInterval(() => {
    if (!state.warmup || state.warmup.status !== "running" || state.warmup.token !== token) return;
    syncWarmupCountdownDisplay();
  }, 500);

  renderWarmupView();

  const advanceRoundOrStep = () => {
    if (!state.warmup || state.warmup.token !== token || state.warmup.status !== "running") return;
    if (w.singleRound) {
      pauseWarmupSession();
      return;
    }
    w.keyOffsetIndex += 1;
    resetMascotSlot("warmup");
    if (w.keyOffsetIndex >= roundCount) {
      w.stepIndex += 1;
      w.keyOffsetIndex = 0;
      w.transposeShift = 0;
    }
    runCurrentWarmupRound();
  };

  if (step.kind === "breath-orb") {
    const roundsList = Array.isArray(step.cycleRounds) && step.cycleRounds.length > 0
      ? step.cycleRounds
      : Array.from({ length: step.cycles || 3 }, () => ({
          labelDe: null,
          labelEn: null,
          phases: step.cyclePhases || []
        }));
    const breathBaseMidi = getWarmupBreathBaseMidi(tonicMidi);
    let cursorMs = 0;
    roundsList.forEach((rnd, rIdx) => {
      const roundLabel = rnd.labelDe
        ? `${tr(rnd.labelDe, rnd.labelEn)} (${rIdx + 1}/${roundsList.length})`
        : `${tr("Zyklus", "Cycle")} ${rIdx + 1}/${roundsList.length}`;
      (rnd.phases || []).forEach(p => {
        const atMs = cursorMs;
        const phaseMs = p.sec * 1000;
        cursorMs += phaseMs;
        audioEngine.registerTimer(() => {
          if (state.warmup.token !== token || state.warmup.status !== "running") return;
          w.breathCueKey = p.cue;
          w.breathCueText = tr(p.de, p.en);
          w.hintText = `${roundLabel} • ${tr(p.detailDe || step.hintDe, p.detailEn || step.hintEn)}`;
          const orb = document.getElementById("warmupBreathOrb");
          const cueEl = document.getElementById("warmupBreathCue");
          const hintEl = document.getElementById("warmupStageHint");
          if (orb) {
            orb.style.setProperty("--breath-dur", `${Math.max(0.4, p.sec * 0.94).toFixed(2)}s`);
            orb.className = "warmup-breath-orb";
            orb.classList.add(`is-${p.cue}`);
          }
          if (cueEl) cueEl.textContent = w.breathCueText;
          if (hintEl) hintEl.textContent = w.hintText;
          syncWarmupBreathLegendActive(p.cue);
          startWarmupBreathPhaseTimer(p.sec, token);
          // Eigener Klang pro Atemphase (Einatmen/Halten/Ausatmen/Lösen)
          audioEngine.playWarmupBreathCue(p.cue, breathBaseMidi, p.sec);
        }, atMs);

        // Sanfte Orientierungs-Ticks alle N Sekunden bei sehr langen Ausatem-Phasen (z. B. 8–20 s)
        if (p.tickEverySec && p.sec >= p.tickEverySec * 2) {
          for (let secMark = p.tickEverySec; secMark < p.sec - 0.5; secMark += p.tickEverySec) {
            audioEngine.registerTimer(() => {
              if (state.warmup.token !== token || state.warmup.status !== "running") return;
              audioEngine.playWarmupBreathTick(breathBaseMidi);
            }, atMs + secMark * 1000);
          }
        }
      });
    });
    scheduleWarmupCallback(advanceRoundOrStep, cursorMs + WARMUP_BREATH_RELEASE_MS, token);
    return;
  }

  if (step.kind === "breath-pulse") {
    const pulses = step.pulseCount || 4;
    const sustainBeats = step.sustainBeats || 0;
    const breathBaseMidi = getWarmupBreathBaseMidi(tonicMidi);

    for (let i = 0; i < pulses; i++) {
      audioEngine.registerTimer(() => {
        if (state.warmup.token !== token || state.warmup.status !== "running") return;
        stopWarmupBreathPhaseTimer();
        audioEngine.playWarmupBreathPulse(breathBaseMidi, i === 0);
        w.breathCueKey = "pulse";
        w.breathCueText = `${tr("Impuls", "Pulse")} ${i + 1}/${pulses}`;
        const orb = document.getElementById("warmupBreathOrb");
        const cueEl = document.getElementById("warmupBreathCue");
        const timerEl = document.getElementById("warmupBreathTimer");
        if (orb) {
          orb.className = "warmup-breath-orb is-pulse";
          setTimeout(() => orb.classList.remove("is-pulse"), Math.min(200, Math.round(beatMs * 0.4)));
        }
        if (cueEl) cueEl.textContent = w.breathCueText;
        if (timerEl) { timerEl.classList.add("hidden"); timerEl.textContent = ""; }
        syncWarmupBreathLegendActive("pulse");
      }, i * beatMs);
    }

    if (sustainBeats > 0) {
      const sustainSec = (sustainBeats * beatMs) / 1000;
      audioEngine.registerTimer(() => {
        if (state.warmup.token !== token || state.warmup.status !== "running") return;
        w.breathCueKey = "exhale";
        w.breathCueText = tr("Halten: FFF!", "Sustain: FFF!");
        const orb = document.getElementById("warmupBreathOrb");
        const cueEl = document.getElementById("warmupBreathCue");
        if (orb) {
          orb.style.setProperty("--breath-dur", `${Math.max(0.5, sustainSec * 0.94).toFixed(2)}s`);
          orb.className = "warmup-breath-orb is-exhale";
        }
        if (cueEl) cueEl.textContent = w.breathCueText;
        syncWarmupBreathLegendActive("exhale");
        startWarmupBreathPhaseTimer(sustainSec, token);
        audioEngine.playWarmupBreathCue("exhale", breathBaseMidi, sustainSec);
      }, pulses * beatMs);
    }

    audioEngine.registerTimer(() => {
      if (state.warmup.token !== token || state.warmup.status !== "running") return;
      stopWarmupBreathPhaseTimer();
      w.breathCueKey = "inhale";
      w.breathCueText = tr("Einatmen", "Breathe in");
      const cueEl = document.getElementById("warmupBreathCue");
      const orb = document.getElementById("warmupBreathOrb");
      const timerEl = document.getElementById("warmupBreathTimer");
      if (orb) {
        orb.style.setProperty("--breath-dur", `${Math.max(0.6, ((step.restBeats || 2.5) * beatMs) / 1000 * 0.85).toFixed(2)}s`);
        orb.className = "warmup-breath-orb is-inhale";
      }
      if (cueEl) cueEl.textContent = w.breathCueText;
      if (timerEl) { timerEl.classList.add("hidden"); timerEl.textContent = ""; }
      syncWarmupBreathLegendActive("inhale");
      audioEngine.playWarmupBreathCue("inhale", breathBaseMidi, ((step.restBeats || 2.5) * beatMs) / 1000);
    }, (pulses + sustainBeats) * beatMs);
    scheduleWarmupCallback(advanceRoundOrStep, (pulses + sustainBeats + (step.restBeats || 2.5)) * beatMs, token);
    return;
  }

  // Cue-Akkord + kurze Einatem-Lücke vor allen gesungenen Übungen
  const cueMs = (step.cueChordBeats || 1.25) * beatMs;
  const startVocalMs = cueMs + (step.breathGapBeats || 0.75) * beatMs;
  playWarmupTriadCue(tonicMidi, Math.max(0.55, cueMs / 1000 * 0.92), w.soundMode, stepTonality);
  w.activeMidis = getWarmupCueTriadMidis(tonicMidi, stepTonality);
  updateWarmupKeyboardHighlights(tonicMidi, w.activeMidis);

  if (step.kind === "vocal-siren") {
    const glideMs = (step.glideBeats || 6.0) * beatMs;
    const glideSec = glideMs / 1000;
    const waypoints = (step.sirenWaypoints || [{ tFrac: 0, semi: 0 }, { tFrac: 0.5, semi: 7 }, { tFrac: 1, semi: 0 }])
      .map(wp => ({ tFrac: wp.tFrac, midi: tonicMidi + (wp.semi || 0) }));

    audioEngine.registerTimer(() => {
      if (state.warmup.token !== token || state.warmup.status !== "running") return;
      audioEngine.playWarmupSirenGlide(waypoints, glideSec);
      startWarmupSirenAnimation(step, tonicMidi, glideMs, token);
    }, startVocalMs);

    const endMs = startVocalMs + glideMs + (step.postRestBeats || 0.9) * beatMs;
    scheduleWarmupCallback(advanceRoundOrStep, endMs, token);
    return;
  }

  if (step.kind === "vowel-blend") {
    const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
    const vowels = lang === "ja"
      ? step.vowelsJa
      : lang === "ko"
      ? step.vowelsKo
      : lang === "ar"
      ? (step.vowelsAr || step.vowelsEn)
      : lang === "ur"
        ? (step.vowelsUr || step.vowelsEn)
      : lang === "uk"
        ? (step.vowelsUk || step.vowelsEn)
        : lang === "tr"
          ? (step.vowelsTr || step.vowelsDe)
          : lang === "pl"
            ? (step.vowelsPl || step.vowelsEn)
          : lang === "it"
            ? (step.vowelsIt || step.vowelsDe)
            : lang === "es"
              ? (step.vowelsEs || step.vowelsDe)
              : lang === "fr"
                ? (step.vowelsFr || step.vowelsEn)
                : lang === "sv"
                  ? (step.vowelsSv || step.vowelsDe)
                  : ["da", "no"].includes(lang)
                    ? (step.vowelsNo || step.vowelsDe)
                    : lang === "nl"
                      ? (step.vowelsNl || step.vowelsDe)
                    : lang === "el"
                      ? (step.vowelsEl || step.vowelsDe)
                    : lang === "hu"
                      ? (step.vowelsHu || step.vowelsDe)
                      : (lang === "en" ? step.vowelsEn : step.vowelsDe);
    const stepMs = (step.vowelStepBeats || 1.9) * beatMs;
    const tonicNote = midiToNote(tonicMidi);
    const subDomNotes = [midiToNote(tonicMidi), midiToNote(tonicMidi + 5), midiToNote(tonicMidi + 9)];
    const homeChordNotes = [midiToNote(tonicMidi), midiToNote(tonicMidi + 4), midiToNote(tonicMidi + 7)];

    audioEngine.registerTimer(() => {
      if (state.warmup.token !== token || state.warmup.status !== "running") return;
      audioEngine.playWarmupNotes(w.soundMode, [tonicNote], (vowels.length * stepMs) / 1000 * 0.96, false);
      w.activeMidis = [tonicMidi];
      updateWarmupKeyboardHighlights(tonicMidi, [tonicMidi]);
    }, startVocalMs);

    vowels.forEach((vLabel, vIdx) => {
      audioEngine.registerTimer(() => {
        if (state.warmup.token !== token || state.warmup.status !== "running") return;
        w.vowelLabel = vLabel;
        const sylEl = document.getElementById("warmupSyllableMain");
        if (sylEl) sylEl.textContent = vLabel;
        if (w.soundMode === "voice") return;
        if (vIdx === 2) {
          audioEngine.playWarmupNotes("piano", subDomNotes, (stepMs * 2.08) / 1000, true, false, { legato: "chord" });
        } else if (vIdx === 4) {
          audioEngine.playWarmupNotes("piano", homeChordNotes, (stepMs * 1.45) / 1000, true, false, { legato: "chord" });
        }
      }, startVocalMs + vIdx * stepMs);
    });

    const endMs = startVocalMs + vowels.length * stepMs + (step.postRestBeats || 1.0) * beatMs;
    scheduleWarmupCallback(advanceRoundOrStep, endMs, token);
    return;
  }

  if (step.kind === "choir-cadence") {
    const sBeatMs = (step.stackStepBeats || 1.15) * beatMs;
    const holdMs = (step.holdBeats || 4.5) * beatMs;
    const bassMidi = getWarmupChoirBass(tonicMidi);
    const tenorMidi = bassMidi + 7;
    const altMidi = bassMidi + 12;
    const sopMidi = bassMidi + 16;

    const layers = [
      { midi: bassMidi, labelDe: "1. Bass: Grundton einstimmen",   labelEn: "1. Bass: Lock the root" },
      { midi: tenorMidi,labelDe: "2. Tenor: Reine Quinte darüber", labelEn: "2. Tenor: Pure 5th above" },
      { midi: altMidi,  labelDe: "3. Alt: Oktave einschwingen",    labelEn: "3. Alto: Blend the octave" },
      { midi: sopMidi,  labelDe: "4. Sopran: Strahlende Terz!",    labelEn: "4. Soprano: Shining major 3rd!" }
    ];

    const stackStartMs = startVocalMs;
    const accumulated = [];
    layers.forEach((layer, idx) => {
      audioEngine.registerTimer(() => {
        if (state.warmup.token !== token || state.warmup.status !== "running") return;
        accumulated.push(layer.midi);
        const isLast = idx === layers.length - 1;
        const holdNoteSec = ((layers.length - idx) * sBeatMs + holdMs) / 1000 * 0.94;
        audioEngine.playWarmupNotes(
          w.soundMode === "piano" ? "piano" : "voice",
          [midiToNote(layer.midi)],
          holdNoteSec,
          false
        );
        if (isLast && w.soundMode === "piano-voice") {
          audioEngine.playWarmupNotes(
            "piano-voice",
            accumulated.map(m => midiToNote(m)),
            holdMs / 1000 * 0.96,
            false,
            true
          );
        }
        w.activeMidis = accumulated.slice();
        w.hintText = `${tr(layer.labelDe, layer.labelEn)} (${keyInfo.keyName})`;
        const hintEl = document.getElementById("warmupStageHint");
        if (hintEl) hintEl.textContent = w.hintText;
        updateWarmupKeyboardHighlights(tonicMidi, w.activeMidis);
      }, stackStartMs + idx * sBeatMs);
    });

    const totalEndMs = stackStartMs + layers.length * sBeatMs + holdMs + (step.postRestBeats || 1.2) * beatMs;
    scheduleWarmupCallback(advanceRoundOrStep, totalEndMs, token);
    return;
  }

  // Standard vocal-pattern (Summen, Seufzer, Dreiklangs-Arpeggio, Oktav-Staccato, Cool-Down)
  const warmupBaseAudioTime = (audioEngine.getAudioTime?.() || 0) + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const warmupLookaheadMs = 85;
  let elapsedNoteMs = 0;
  const semiList = step.semitones || [];
  semiList.forEach((semi, nIdx) => {
    const isLastNote = nIdx === semiList.length - 1;
    const noteBeatDur = (step.noteBeats?.[nIdx] || 0.9) * beatMs;
    const isStaccato = Boolean(step.staccato && !isLastNote);
    const noteDurSec = isStaccato
      ? Math.max(0.20, (noteBeatDur / 1000) * 0.56)
      : Math.max(0.28, (noteBeatDur / 1000) * (isLastNote ? 1.02 : 1.07));
    const playMidi = tonicMidi + semi;
    const playAtMs = startVocalMs + elapsedNoteMs;
    const audioTimerDelayMs = Math.max(0, playAtMs - warmupLookaheadMs);
    const targetAudioTime = warmupBaseAudioTime + playAtMs / 1000;
    elapsedNoteMs += noteBeatDur;

    audioEngine.registerTimer(() => {
      if (state.warmup.token !== token || state.warmup.status !== "running") return;
      audioEngine.playWarmupNotes(w.soundMode, [midiToNote(playMidi)], noteDurSec, false, false, {
        atTime: targetAudioTime,
        legato: isStaccato ? false : "melody"
      });
    }, audioTimerDelayMs);

    audioEngine.registerTimer(() => {
      if (state.warmup.token !== token || state.warmup.status !== "running") return;
      w.patternIndex = nIdx;
      highlightWarmupDegree(nIdx);
      w.activeMidis = [playMidi];
      updateWarmupKeyboardHighlights(tonicMidi, [playMidi]);
    }, playAtMs);
  });

  const roundEndMs = startVocalMs + elapsedNoteMs + (step.postRestBeats || 0.85) * beatMs;
  scheduleWarmupCallback(advanceRoundOrStep, roundEndMs, token);
}

async function startOrResumeWarmup(singleRound = false) {
  const w = state.warmup;
  if (!w) return;
  if (w.status === "completed") {
    w.stepIndex = 0;
    w.keyOffsetIndex = 0;
    w.transposeShift = 0;
  }
  clearWarmupTimers();
  audioEngine.stopPlayback();
  prepareAudioNonBlocking();
  const entryToken = w.token;
  w.singleRound = singleRound;
  w.status = "running";

  if (!audioEngine.isInitialized) {
    renderWarmupView();
    try {
      await ensureAudioReady();
    } catch (error) {
      if (w.token === entryToken) pauseWarmupSession();
      return;
    }
  }
  if (!state.warmup || state.warmup.token !== entryToken || state.warmup.status !== "running" || state.currentView !== "warmup") {
    return;
  }
  runCurrentWarmupRound();
}

function pauseWarmupSession(options = {}) {
  const w = state.warmup;
  if (!w) return;
  clearWarmupTimers();
  if (!options.keepPlayback) {
    stopPlayback();
  }
  if (w.status === "running") {
    w.status = "paused";
  }
  resetWarmupCues(w);
  if (state.currentView === "warmup") {
    renderWarmupView();
  }
}

function finishWarmupSession() {
  clearWarmupTimers();
  stopPlayback();
  const w = state.warmup;
  w.status = "completed";
  resetWarmupCues(w);
  renderWarmupView();
  if (typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "warmup-finished", presetId: w.presetId });
  }
}

function toggleWarmupPlayPause() {
  if (state.warmup?.status === "running") {
    pauseWarmupSession();
  } else {
    startOrResumeWarmup();
  }
}

function jumpToWarmupPhase(phaseId) {
  const steps = getWarmupStepsForPreset(state.warmup.presetId);
  const idx = steps.findIndex(s => s.phaseId === phaseId);
  if (idx >= 0) selectWarmupStep(idx);
}

function stepWarmupIndex(delta) {
  const next = state.warmup.stepIndex + delta;
  if (next >= 0 && next < getWarmupStepsForPreset().length) selectWarmupStep(next);
}

function selectWarmupStep(index) {
  const w = state.warmup;
  clearWarmupTimers();
  stopPlayback();
  w.stepIndex = index;
  w.keyOffsetIndex = 0;
  w.transposeShift = 0;
  resetWarmupCues(w);
  if (w.status === "running") {
    startOrResumeWarmup(w.singleRound);
  } else {
    if (w.status === "completed") w.status = "idle";
    renderWarmupView();
  }
}

function replayWarmupRound() {
  // Im Stand das vollständige Muster einmal vorspielen, im laufenden Programm weiterzählen.
  return startOrResumeWarmup(state.warmup.status !== "running" || state.warmup.singleRound);
}

async function shiftWarmupTranspose(deltaSemitones) {
  const w = state.warmup;
  if (!w) return;
  const steps = getWarmupStepsForPreset(w.presetId);
  const step = steps[Math.max(0, Math.min(steps.length - 1, w.stepIndex))];
  const nextShift = Math.max(-12, Math.min(12, (w.transposeShift || 0) + deltaSemitones));
  const previewTonic = getWarmupTonicMidi(step, w.keyOffsetIndex, { ...w, transposeShift: nextShift });
  if (previewTonic === w.currentTonicMidi) return;
  prepareAudioNonBlocking();

  w.transposeShift = nextShift;
  if (w.status === "running") {
    clearWarmupTimers();
    stopPlayback();
    runCurrentWarmupRound();
  } else {
    renderWarmupView();
    const token = w.token;
    if (!audioEngine.isInitialized) await ensureAudioReady();
    if (w.token !== token || w.currentTonicMidi !== previewTonic || state.currentView !== "warmup") return;
    const stepTonality = step?.tonality === "minor" ? "minor" : "major";
    playWarmupTriadCue(previewTonic, 0.75, w.soundMode, stepTonality);
  }
}

function setWarmupVoiceRange(voiceId) {
  if (!WARMUP_VOICE_RANGES[voiceId]) return;
  state.warmup.voiceRange = voiceId;
  state.warmup.transposeShift = 0;
  closeTransientPopovers();
  if (state.warmup.status === "running") {
    clearWarmupTimers();
    stopPlayback();
    runCurrentWarmupRound();
  } else {
    renderWarmupView();
  }
}

function setWarmupSoundMode(soundId) {
  if (!WARMUP_SOUND_MODES[soundId]) return;
  state.warmup.soundMode = soundId;
  closeTransientPopovers();
  renderWarmupView();
}

function setWarmupBpm(bpm) {
  const clamped = Math.max(65, Math.min(135, parseInt(bpm, 10) || WARMUP_DEFAULT_BPM));
  state.warmup.bpm = clamped;
  renderWarmupView();
}

function openWarmupView(presetId = "full-5min", options = {}) {
  clearWarmupTimers();
  stopPlayback();
  const validPreset = WARMUP_PRESETS.some(p => p.id === presetId) ? presetId : "full-5min";
  state.warmupReturnView = options.returnView || "category";
  state.warmup.presetId = validPreset;
  state.warmup.status = "idle";
  state.warmup.stepIndex = 0;
  state.warmup.keyOffsetIndex = 0;
  state.warmup.transposeShift = 0;
  resetWarmupCues(state.warmup);
  switchView("warmup");
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("warmup", {
    order: 130,
    stop: () => pauseWarmupSession({ keepPlayback: false }),
    isActive: () => Boolean(typeof state !== "undefined" && state?.warmup?.status === "running")
  });
}

