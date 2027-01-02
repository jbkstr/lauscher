/**
 * Lauscher • Lernpfade (js/learning-paths.js)
 *
 * Ein Lernpfad ist eine kuratierte Reihenfolge vorhandener Bausteine – keine eigene Übungstechnik:
 * - `practice`: eine Übungsstufe (Modus + Stufe, optional `options` aus LEARNING_PATH_STEP_OPTION_KEYS, z. B.
 *   Melodie-Stil oder Generalvorzeichen), erledigt, sobald sie „sicher“ sitzt (Häkchen in profile.levelStats)
 * - `exam`: eine Prüfungs-Vorlage aus EXAM_CATEGORY_LEVELS, erledigt, sobald sie bestanden ist (EXAM_PASS_PERCENT)
 * - `article`: ein Wissensartikel, erledigt, sobald er einmal geöffnet wurde (achievements.stats.knowledgeSeen)
 *
 * Der Fortschritt wird nur abgeleitet, nie gespeichert. Im Profil steht allein der aktive Pfad
 * (`profile.learningPath = { activeId, startedDay }`, Prüfung in sanitizeLearningPathState, js/profile-schema.js).
 *
 * Oberfläche (alles unter dem Reiter „Übungen“): Zeile in der Aktionskarte der Startseite (#homePathRow),
 * Einstieg unter den Kategorien (#homePathsEntry), Übersicht (#viewPaths), Pfad-Seite (#viewPathDetail),
 * Kopfzeile in der Übung (getLearningPathHeaderText) und ein Abschnitt im Konto (#spaceLearningPathWrap).
 */
"use strict";

const LEARNING_PATH_ICONS = Object.freeze({
  route: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.6"/></svg>`,
  choir: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`,
  songs: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="6" rx="1.6"/></svg>`,
  instrument: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18M3 11h18M3 15h18"/><circle cx="9" cy="15" r="2.2" fill="currentColor"/><path d="M11.2 15V5.5"/></svg>`,
  tab: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LAUSCHER_ICON_PATHS["type-tab"]}</svg>`,
  practice: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>`,
  exam: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>`,
  article: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>`
});

/** Instrumente, die im Bassschlüssel notiert sind. Wer nur andere spielt, lernt ihn freiwillig (`requiredFor`). */
const BASS_CLEF_INSTRUMENTS = Object.freeze(["Klavier", "Bass"]);

/**
 * Pfad-Katalog. Texte als Funktionen, damit sie in der aktuellen Sprache entstehen.
 * Jeder Verweis (Modus/Stufe, Prüfungs-Vorlage, Artikel) wird von einem Logik-Test geprüft.
 */
const LEARNING_PATHS = Object.freeze([
  Object.freeze({
    id: "choir-fit",
    icon: "choir",
    accent: "sage",
    weeks: 6,
    title: () => tr("Chorsänger-Fit", "Choir Singer Ready"),
    desc: () => tr(
      "Tonleiter als Anker, saubere Intervalle und erste Noten vom Blatt – für alle, die im Chor sicherer singen möchten.",
      "The scale as your anchor, clean intervals and first steps in sight-singing – for anyone who wants to sing more confidently in a choir."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Die Tonleiter als Anker", "The scale as your anchor"),
        steps: Object.freeze([
          { kind: "practice", mode: "solfege", level: 1 },
          { kind: "practice", mode: "solfege", level: 2 },
          { kind: "article", id: "art-functional" },
          { kind: "practice", mode: "sing-degree", level: 1, optional: true },
          // Beide Schlüssel zur Wahl: Je nach Stimmlage steht „Vom Blatt singen“ im Violin- oder Bassschlüssel
          { kind: "practice", mode: "notation-treble", level: 1, optional: true },
          { kind: "practice", mode: "notation-bass", level: 1, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Schritte und Sprünge in Dur", "Steps and leaps in major"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-melodic", level: 2 },
          { kind: "practice", mode: "interval-melodic", level: 3 },
          { kind: "practice", mode: "interval-melodic-down", level: 2 },
          { kind: "practice", mode: "sing-interval", level: 2, optional: true },
          { kind: "practice", mode: "sing-sight", level: 1, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Die ganze Dur-Tonleiter", "The full major scale"),
        steps: Object.freeze([
          { kind: "practice", mode: "solfege", level: 3 },
          { kind: "practice", mode: "interval-harmonic", level: 4 },
          { kind: "exam", category: "interval", preset: "interval_l2" },
          { kind: "practice", mode: "sing-melody", level: 1, optional: true },
          { kind: "practice", mode: "sing-sight", level: 2, optional: true },
          { kind: "practice", mode: "sing-sight", level: 3, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Moll und sauberes Stimmen", "Minor and staying in tune"),
        steps: Object.freeze([
          { kind: "practice", mode: "solfege", level: 9 },
          { kind: "practice", mode: "interval-melodic", level: 6 },
          { kind: "practice", mode: "intonation", level: 1 },
          { kind: "practice", mode: "intonation", level: 2 },
          { kind: "practice", mode: "voice-listening", level: 1, optional: true },
          { kind: "practice", mode: "sing-voice", level: 1, optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "songs-by-ear",
    icon: "songs",
    accent: "peach",
    weeks: 8,
    title: () => tr("Songs nach Gehör", "Songs by Ear"),
    desc: () => tr(
      "Akkorde, Kadenzen und Melodien erkennen – damit du Lieder schneller heraushörst.",
      "Recognize chords, progressions and melodies – so you can work out songs faster."
    ),
    // Die freiwilligen Artikel am Ende der Etappen 2 bis 5 schließen mit einer Aufgabe an einem selbst gewählten Song
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Dur oder Moll?", "Major or minor?"),
        steps: Object.freeze([
          { kind: "practice", mode: "chord-arp-up", level: CHORD_ENTRY_LEVEL },
          { kind: "practice", mode: "chord-arp-up", level: 1 },
          { kind: "practice", mode: "interval-chords", level: 1 },
          { kind: "article", id: "art-song-tricks" },
          { kind: "practice", mode: "interval-melodic", level: 1, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Die vier Akkorde", "The four chords"),
        steps: Object.freeze([
          { kind: "article", id: "art-4chords" },
          { kind: "practice", mode: "cadence", level: 1 },
          { kind: "practice", mode: "cadence-minor", level: 1 },
          { kind: "article", id: "art-hearing-the-band", optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Melodien nachspüren", "Tracing melodies"),
        steps: Object.freeze([
          { kind: "practice", mode: "melody", level: "do-fa" },
          { kind: "practice", mode: "melody", level: "sol-do" },
          { kind: "practice", mode: "solfege", level: 3 },
          { kind: "article", id: "art-song-intervals", optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Rhythmus im Griff", "Getting the rhythm"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-dictation", level: 1 },
          { kind: "practice", mode: "rhythm-dictation", level: 2 },
          { kind: "article", id: "art-downbeat", optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Alles zusammen", "Putting it all together"),
        steps: Object.freeze([
          { kind: "practice", mode: "cadence", level: 2 },
          { kind: "practice", mode: "chord-arp-up", level: 2 },
          { kind: "exam", category: "cadence", preset: "cadence_l1" },
          { kind: "article", id: "art-finding-key", optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "first-year",
    icon: "instrument",
    accent: "lilac",
    weeks: 6,
    title: () => tr("Erstes Instrumentenjahr", "First Year on an Instrument"),
    desc: () => tr(
      "Noten lesen, Rhythmus fühlen und die ersten Intervalle hören – ein ruhiger Start neben dem Unterricht.",
      "Read notes, feel the rhythm and hear your first intervals – a calm start alongside your lessons."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Noten im System", "Notes on the staff"),
        steps: Object.freeze([
          { kind: "practice", mode: "notation-treble", level: 1 },
          { kind: "practice", mode: "notation-bass", level: 1, requiredFor: BASS_CLEF_INSTRUMENTS }
        ])
      }),
      Object.freeze({
        title: () => tr("Puls und Takt", "Pulse and meter"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-meter", level: 1 },
          { kind: "practice", mode: "rhythm-tap", level: 1 }
        ])
      }),
      Object.freeze({
        title: () => tr("Erste Intervalle", "First intervals"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-melodic", level: 1 },
          { kind: "practice", mode: "interval-harmonic", level: 1 },
          { kind: "practice", mode: "chord-arp-up", level: CHORD_ENTRY_LEVEL },
          { kind: "practice", mode: "chord-arp-up", level: 1, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Zeichen und Begriffe", "Signs and terms"),
        steps: Object.freeze([
          { kind: "practice", mode: "notation-symbols", level: 1 },
          { kind: "practice", mode: "notation-treble", level: 2 },
          { kind: "exam", category: "notation", preset: "notation_l1", requiredFor: BASS_CLEF_INSTRUMENTS } // fragt beide Schlüssel
        ])
      })
    ])
  }),
  Object.freeze({
    id: "reading-tabs",
    icon: "tab",
    accent: "peach",
    weeks: 5,
    welcomeInstruments: Object.freeze(["Gitarre", "Bass"]),
    title: () => tr("Tabs lesen lernen", "Learn to Read Tabs"),
    desc: () => tr(
      "Tabulatur für Gitarre und Bass lesen, und hören, ob ein Tab stimmt.",
      "Read tablature for guitar and bass, and hear whether a tab is right."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Linien und Zahlen", "Lines and numbers"),
        steps: Object.freeze([
          { kind: "practice", mode: "tab-read", level: 1 },
          { kind: "practice", mode: "tab-read", level: 2 }
        ])
      }),
      Object.freeze({
        title: () => tr("Hören, was da steht", "Hearing what is written"),
        steps: Object.freeze([
          { kind: "article", id: "art-check-tabs" },
          { kind: "practice", mode: "tab-ear", level: 1 },
          { kind: "practice", mode: "tab-ear", level: 2 },
          { kind: "practice", mode: "tab-symbols", level: 1, optional: true } // zeigt nur Gitarre
        ])
      }),
      Object.freeze({
        title: () => tr("Riffs und Fehler", "Riffs and mistakes"),
        steps: Object.freeze([
          { kind: "practice", mode: "tab-ear", level: 3 },
          { kind: "practice", mode: "tab-ear", level: 4 },
          { kind: "practice", mode: "tab-read", level: 3, optional: true },
          { kind: "practice", mode: "tab-symbols", level: 2, optional: true },
          { kind: "practice", mode: "tab-chords", level: 1, optional: true }, // zeigt nur Gitarre
          // Zum Schluss vom Lesen und Hören zum Selbermachen
          { kind: "practice", mode: "tab-place", level: 1, optional: true },
          { kind: "practice", mode: "tab-dictation", level: 1, optional: true }
        ])
      })
    ])
  }),
  // Prüfungsorientierte Pfade (Stufe 3): angelehnt an die Theorie- und Gehörprüfungen D1–D3 der Musikverbände.
  // Namen nur beschreibend; Hinweis „unabhängig, nicht offiziell“ in legal.js (Nutzungsbedingungen, Abschnitt 5).
  Object.freeze({
    id: "theory-ear-1",
    icon: "route",
    accent: "sage",
    weeks: 6,
    title: () => tr("Musiklehre & Gehör · Grundstufe", "Theory & Ear · Foundation"),
    desc: () => tr(
      "Takt, Intervalle bis zur Quinte, Noten und Fachbegriffe – angelehnt an die Theorie- und Gehörprüfung auf Bronze-Niveau (D1). Unabhängig, nicht offiziell.",
      "Meter, intervals up to the fifth, notes and musical terms – modeled on the bronze-level (D1) theory and ear exam. Independent, not official."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Puls und Takt", "Pulse and meter"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-meter", level: 1 },
          { kind: "practice", mode: "rhythm-tap", level: 1 },
          { kind: "practice", mode: "notation-meter", level: 1 },
          { kind: "practice", mode: "rhythm-dictation", level: 1 },
          { kind: "practice", mode: "rhythm-dictation", level: 5 }
        ])
      }),
      Object.freeze({
        title: () => tr("Intervalle bis zur Quinte", "Intervals up to the fifth"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-melodic", level: 1 },
          { kind: "practice", mode: "interval-melodic", level: 2 },
          { kind: "practice", mode: "interval-melodic", level: 7 },
          { kind: "practice", mode: "interval-melodic", level: 11 },
          { kind: "exam", category: "interval", preset: "interval_range_5th" }
        ])
      }),
      Object.freeze({
        title: () => tr("Noten und Zeichen", "Notes and signs"),
        steps: Object.freeze([
          { kind: "practice", mode: "notation-treble", level: 1 },
          { kind: "practice", mode: "notation-bass", level: 1 },
          { kind: "practice", mode: "notation-symbols", level: 1 },
          { kind: "practice", mode: "notation-symbols", level: 2 },
          { kind: "practice", mode: "notation-symbols", level: 3 }
        ])
      }),
      Object.freeze({
        title: () => tr("Dur-Tonarten und Dreiklang", "Major keys and triads"),
        steps: Object.freeze([
          { kind: "practice", mode: "notation-key-id", level: 1 },
          { kind: "practice", mode: "notation-scales", level: 1 },
          { kind: "practice", mode: "notation-treble", level: 2, options: { notationKeyMode: "easy" } },
          { kind: "practice", mode: "notation-interval-melodic", level: 3 },
          { kind: "practice", mode: "notation-build-melodic", level: 1, optional: true },
          { kind: "practice", mode: "notation-build-melodic", level: 2, optional: true },
          { kind: "practice", mode: "notation-chords", level: 1 },
          { kind: "article", id: "art-functional" },
          { kind: "exam", category: "mixed", preset: "mixed_d1_final", optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "theory-ear-2",
    icon: "route",
    accent: "peach",
    weeks: 8,
    title: () => tr("Musiklehre & Gehör · Aufbaustufe", "Theory & Ear · Intermediate"),
    desc: () => tr(
      "Vier Taktarten, Intervalle bis zur Oktave, Melodien und alle Tonarten – angelehnt an die Theorie- und Gehörprüfung auf Silber-Niveau (D2). Unabhängig, nicht offiziell.",
      "Four time signatures, intervals up to the octave, melodies and all keys – modeled on the silver-level (D2) theory and ear exam. Independent, not official."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Rhythmus in vier Taktarten", "Rhythm in four time signatures"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-meter", level: 2 },
          { kind: "practice", mode: "rhythm-dictation", level: 2 },
          { kind: "practice", mode: "notation-meter", level: 2 },
          { kind: "practice", mode: "rhythm-dictation", level: 5 },
          { kind: "practice", mode: "rhythm-dictation", level: 6 },
          { kind: "practice", mode: "rhythm-dictation", level: 7 },
          { kind: "practice", mode: "rhythm-tap", level: 2 }
        ])
      }),
      Object.freeze({
        title: () => tr("Intervalle bis zur Oktave", "Intervals up to the octave"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-melodic", level: 4 },
          { kind: "practice", mode: "interval-melodic-down", level: 4 },
          { kind: "practice", mode: "interval-harmonic", level: 4 },
          { kind: "practice", mode: "interval-melodic", level: 9 },
          { kind: "practice", mode: "interval-melodic", level: 12 },
          { kind: "practice", mode: "interval-melodic-down", level: 12 },
          { kind: "practice", mode: "interval-harmonic", level: 12 },
          { kind: "exam", category: "interval", preset: "interval_range_octave" }
        ])
      }),
      Object.freeze({
        title: () => tr("Melodien nachspüren", "Tracing melodies"),
        steps: Object.freeze([
          { kind: "practice", mode: "melody", level: "do-fa", options: { melodyStyle: "rhythmic" } },
          { kind: "practice", mode: "melody", level: "sol-do", options: { melodyStyle: "rhythmic" } },
          { kind: "practice", mode: "solfege", level: 18 },
          { kind: "practice", mode: "melody", level: "full", options: { melodyStyle: "dictation" } },
          { kind: "practice", mode: "notation-melody-entry", level: 1, optional: true },
          { kind: "practice", mode: "melody", level: "harmonic-minor", options: { melodyStyle: "dictation" } }
        ])
      }),
      Object.freeze({
        title: () => tr("Musiklehre", "Music theory"),
        steps: Object.freeze([
          { kind: "practice", mode: "notation-key-id", level: 2 },
          { kind: "practice", mode: "notation-key-id", level: 3 },
          { kind: "practice", mode: "notation-scales", level: 2 },
          { kind: "practice", mode: "notation-mixed", level: 2 },
          { kind: "practice", mode: "notation-interval-harmonic", level: 4 },
          { kind: "practice", mode: "notation-build-mixed", level: 3, optional: true },
          { kind: "practice", mode: "notation-build-mixed", level: 4, optional: true },
          { kind: "practice", mode: "notation-chords", level: 2 },
          { kind: "practice", mode: "notation-chord-build", level: 1, optional: true },
          { kind: "practice", mode: "notation-chord-build", level: 2, optional: true },
          { kind: "exam", category: "notation", preset: "notation_l6" },
          { kind: "exam", category: "mixed", preset: "mixed_d2_final", optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "theory-ear-3",
    icon: "route",
    accent: "lilac",
    weeks: 10,
    title: () => tr("Musiklehre & Gehör · Oberstufe", "Theory & Ear · Advanced"),
    desc: () => tr(
      "Tritonus, Dreiklänge mit Umkehrungen, Septakkorde und Melodiediktat – angelehnt an die Theorie- und Gehörprüfung auf Gold-Niveau (D3). Unabhängig, nicht offiziell.",
      "Tritone, triads with inversions, seventh chords and melody dictation – modeled on the gold-level (D3) theory and ear exam. Independent, not official."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Intervalle mit Tritonus", "Intervals with the tritone"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-melodic", level: 5 },
          { kind: "practice", mode: "interval-melodic-down", level: 5 },
          { kind: "practice", mode: "interval-harmonic", level: 5 },
          { kind: "practice", mode: "interval-melodic", level: 13 },
          { kind: "practice", mode: "interval-melodic-down", level: 13 },
          { kind: "practice", mode: "interval-harmonic", level: 13 },
          { kind: "exam", category: "interval", preset: "interval_range_tritone" }
        ])
      }),
      Object.freeze({
        title: () => tr("Dreiklänge hören", "Hearing triads"),
        steps: Object.freeze([
          { kind: "practice", mode: "chord-arp-up", level: 1 },
          { kind: "practice", mode: "interval-chords", level: 1 },
          { kind: "practice", mode: "chord-inversions", level: 1 },
          { kind: "practice", mode: "chord-inversions", level: 4 },
          { kind: "practice", mode: "chord-type-inversion", level: 1 },
          { kind: "exam", category: "chords", preset: "chords_l1" }
        ])
      }),
      Object.freeze({
        title: () => tr("Akkorde lesen", "Reading chords"),
        steps: Object.freeze([
          { kind: "practice", mode: "notation-key-id", level: 5 },
          { kind: "practice", mode: "notation-scales", level: 3 },
          { kind: "practice", mode: "notation-chords", level: 3 },
          { kind: "practice", mode: "notation-chords", level: 4 },
          { kind: "practice", mode: "notation-chord-build", level: 3, optional: true },
          { kind: "practice", mode: "notation-chord-build", level: 4, optional: true },
          { kind: "practice", mode: "notation-interval-mixed", level: 7 },
          { kind: "practice", mode: "notation-build-mixed", level: 6, optional: true },
          { kind: "practice", mode: "notation-build-mixed", level: 7, optional: true },
          { kind: "practice", mode: "chord-inversions", level: 2 }
        ])
      }),
      Object.freeze({
        title: () => tr("Rhythmus, Zeichen und Ablauf", "Rhythm, signs and roadmaps"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-meter", level: 3 },
          { kind: "practice", mode: "rhythm-dictation", level: 3 },
          { kind: "practice", mode: "notation-meter", level: 3 },
          { kind: "practice", mode: "rhythm-dictation", level: 4 },
          { kind: "practice", mode: "rhythm-dictation", level: 8 },
          { kind: "practice", mode: "notation-symbols", level: 4 }
        ])
      }),
      Object.freeze({
        title: () => tr("Melodiediktat in Dur und Moll", "Melodic dictation in major and minor"),
        steps: Object.freeze([
          { kind: "practice", mode: "phrase-errors", level: 5 },
          { kind: "practice", mode: "melody", level: "long-major", options: { melodyStyle: "dictation", melodyKeyMode: "random" } },
          { kind: "practice", mode: "notation-melody-entry", level: 3, optional: true },
          { kind: "practice", mode: "melody", level: "long-minor", options: { melodyStyle: "dictation", melodyKeyMode: "random" } },
          { kind: "practice", mode: "notation-melody-entry", level: 5, optional: true },
          { kind: "exam", category: "melody", preset: "melody_l5" },
          { kind: "exam", category: "mixed", preset: "mixed_d3_final", optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "advanced-music",
    icon: "route",
    accent: "sage",
    weeks: 10,
    title: () => tr("Gehörbildung für den Musik-Leistungskurs", "Ear training for advanced music courses"),
    desc: () => tr(
      "Diktate, Intervalle und vierstimmige Akkorde nach dem Vorbild des Leistungsfachs Musik in Baden-Württemberg. Unabhängig, nicht offiziell.",
      "Dictation, intervals and four-part chords based on the advanced music course in Baden-Württemberg. Independent, not official."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Rhythmus im Griff", "Getting the rhythm"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-dictation", level: 3 },
          { kind: "practice", mode: "rhythm-dictation", level: 4 },
          { kind: "practice", mode: "rhythm-dictation", level: 8 },
          { kind: "practice", mode: "notation-rhythm-entry", level: 4, optional: true },
          { kind: "practice", mode: "notation-rhythm-entry", level: 5, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Intervalle mit Tritonus", "Intervals with the tritone"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-harmonic", level: 13 },
          { kind: "practice", mode: "interval-melodic", level: 13, options: { intervalMelodicThenHarmonic: true } },
          { kind: "practice", mode: "interval-melodic-down", level: 13, options: { intervalMelodicThenHarmonic: true } },
          { kind: "exam", category: "interval", preset: "interval_range_tritone" }
        ])
      }),
      Object.freeze({
        title: () => tr("Melodiediktat in Dur und Moll", "Melodic dictation in major and minor"),
        steps: Object.freeze([
          { kind: "practice", mode: "solfege", level: 7 },
          { kind: "practice", mode: "solfege", level: 15 },
          { kind: "practice", mode: "solfege", level: 18 },
          { kind: "practice", mode: "melody", level: "long-major", options: { melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" } },
          { kind: "practice", mode: "notation-melody-dictation", level: 3, optional: true },
          { kind: "practice", mode: "melody", level: "long-minor", options: { melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" } },
          { kind: "practice", mode: "notation-melody-dictation", level: 5, optional: true },
          { kind: "exam", category: "melody", preset: "melody_l5" },
          { kind: "practice", mode: "notation-melody-dictation", level: 6, optional: true },
          { kind: "practice", mode: "sing-sight", level: 4, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Vierstimmige Akkorde", "Four-part chords"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-chords", level: 2 },
          { kind: "practice", mode: "interval-chords", level: 3 },
          { kind: "practice", mode: "interval-chords", level: 5 },
          { kind: "exam", category: "chords", preset: "chords_exam_spectrum" }
        ])
      }),
      Object.freeze({
        title: () => tr("Kadenzen und Schlussarten", "Cadences and endings"),
        steps: Object.freeze([
          { kind: "practice", mode: "cadence", level: 2 },
          { kind: "practice", mode: "cadence-minor", level: 2 },
          { kind: "practice", mode: "cadence-endings", level: 2 },
          { kind: "practice", mode: "cadence-endings-minor", level: 2 },
          { kind: "exam", category: "cadence", preset: "cadence_endings_three" }
        ])
      }),
      Object.freeze({
        title: () => tr("Phrasen vergleichen", "Comparing phrases"),
        steps: Object.freeze([
          { kind: "practice", mode: "phrase-errors", level: 2 },
          { kind: "practice", mode: "phrase-errors", level: 3 },
          { kind: "practice", mode: "phrase-errors", level: 4 },
          { kind: "practice", mode: "phrase-features", level: 5 },
          { kind: "exam", category: "mixed", preset: "mixed_school_final", optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "entrance-ear",
    icon: "route",
    accent: "peach",
    weeks: 12,
    title: () => tr("Hochschul-Gehörbildung · Grundlagen", "Music college ear training · Foundations"),
    desc: () => tr(
      "Intervalle, Akkordumkehrungen und Modulationen für die Aufnahmeprüfung. Die Anforderungen variieren je nach Hochschule. Unabhängig, nicht offiziell.",
      "Intervals, chord voicings and modulations for entrance exams. Requirements vary by institution. Independent, not official."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Intervalle mit Tritonus", "Intervals with the tritone"),
        steps: Object.freeze([
          { kind: "practice", mode: "interval-melodic-down", level: 5 },
          { kind: "practice", mode: "interval-harmonic", level: 5 },
          { kind: "practice", mode: "interval-melodic-down", level: 13, options: { intervalMelodicThenHarmonic: true } },
          { kind: "exam", category: "interval", preset: "interval_range_tritone" }
        ])
      }),
      Object.freeze({
        title: () => tr("Rhythmus im Griff", "Getting the rhythm"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-tap", level: 3, options: { rhythmTapReadMode: true } },
          { kind: "practice", mode: "rhythm-dictation", level: 7 },
          { kind: "practice", mode: "rhythm-dictation", level: 8 },
          { kind: "practice", mode: "notation-rhythm-entry", level: 3, optional: true },
          { kind: "practice", mode: "notation-rhythm-entry", level: 5, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Melodiediktat in Dur und Moll", "Melodic dictation in major and minor"),
        steps: Object.freeze([
          { kind: "practice", mode: "solfege", level: 8 },
          { kind: "practice", mode: "solfege", level: 16 },
          { kind: "practice", mode: "solfege", level: 18 },
          { kind: "practice", mode: "phrase-errors", level: 5 },
          { kind: "practice", mode: "melody", level: "long-major", options: { melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" } },
          { kind: "practice", mode: "notation-melody-dictation", level: 4, addedLater: true },
          { kind: "practice", mode: "melody", level: "long-minor", options: { melodyStyle: "dictation", melodyKeyMode: "random", melodyOctaveMode: "multi" } },
          { kind: "practice", mode: "notation-melody-dictation", level: 5, optional: true },
          { kind: "practice", mode: "notation-melody-dictation", level: 6, optional: true },
          { kind: "practice", mode: "sing-melody", level: 5, optional: true },
          { kind: "practice", mode: "sing-sight", level: 5, optional: true },
          { kind: "practice", mode: "voice-listening", level: 3, optional: true },
          { kind: "practice", mode: "notation-two-voice", level: 3, optional: true },
          { kind: "practice", mode: "notation-two-voice", level: 5, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Noten und Schlüssel", "Notes and clefs"),
        steps: Object.freeze([
          { kind: "practice", mode: "notation-alto", level: 3 },
          { kind: "practice", mode: "notation-tenor", level: 3 },
          { kind: "practice", mode: "notation-interval-mixed", level: 7 },
          { kind: "practice", mode: "notation-interval-mixed", level: 8 },
          { kind: "practice", mode: "notation-build-mixed", level: 8, optional: true },
          { kind: "practice", mode: "notation-chords", level: 4 },
          { kind: "practice", mode: "notation-chord-build", level: 5, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Akkorde und Umkehrungen", "Chords and inversions"),
        steps: Object.freeze([
          { kind: "practice", mode: "chord-inversions", level: 2 },
          { kind: "practice", mode: "chord-inversions", level: 3 },
          { kind: "practice", mode: "chord-inversions", level: 5 },
          { kind: "practice", mode: "chord-inversions", level: 6 },
          { kind: "practice", mode: "interval-chords", level: 3 },
          { kind: "exam", category: "chords", preset: "chords_l4" }
        ])
      }),
      Object.freeze({
        title: () => tr("Akkordtyp und Stellung", "Chord type and inversion"),
        steps: Object.freeze([
          { kind: "practice", mode: "chord-type-inversion", level: 2 },
          { kind: "practice", mode: "chord-type-inversion", level: 3 },
          { kind: "practice", mode: "chord-type-inversion", level: 4 },
          { kind: "exam", category: "chords", preset: "chords_exam_type_inv_all" }
        ])
      }),
      Object.freeze({
        title: () => tr("Kadenzen und Schlussarten", "Cadences and endings"),
        steps: Object.freeze([
          { kind: "practice", mode: "cadence", level: 3, options: { cadencePos: "random" } },
          { kind: "practice", mode: "cadence-minor", level: 3, options: { cadencePos: "random" } },
          { kind: "practice", mode: "cadence-endings", level: 4 },
          { kind: "practice", mode: "cadence-endings-minor", level: 4 },
          { kind: "exam", category: "cadence", preset: "cadence_endings_all" },
          { kind: "practice", mode: "cadence", level: 5, options: { cadencePos: "random" } },
          { kind: "practice", mode: "cadence-minor", level: 5, options: { cadencePos: "random" } },
          { kind: "exam", category: "cadence", preset: "cadence_inversions" },
          { kind: "practice", mode: "cadence-dictation", level: 4, optional: true },
          { kind: "practice", mode: "cadence-dictation", level: 5, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Tonartwechsel hören", "Hearing key changes"),
        steps: Object.freeze([
          { kind: "practice", mode: "modulation", level: 1 },
          { kind: "practice", mode: "modulation", level: 2 },
          { kind: "practice", mode: "modulation", level: 3 },
          { kind: "practice", mode: "modulation", level: 4 },
          { kind: "exam", category: "mixed", preset: "mixed_college_final", optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "jazz-ear",
    icon: "songs",
    accent: "peach",
    weeks: 8,
    title: () => tr("Jazz nach Gehör", "Jazz by Ear"),
    desc: () => tr(
      "Erkenne Jazzakkorde in wechselnden Lagen, folge der Basslinie und schreibe zum Abschluss eine gehörte Phrase auf.",
      "Recognize jazz chords in different voicings, follow the bass line and finish by writing down a phrase by ear."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Terz und Septime", "Third and seventh"),
        steps: Object.freeze([
          { kind: "practice", mode: "jazz-voicings", level: 1 },
          { kind: "practice", mode: "jazz-voicings", level: 2 },
          { kind: "article", id: "art-jazz-voicings", optional: true },
          { kind: "practice", mode: "interval-chords", level: 4, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Dur und Moll verbinden", "Progressions in major and minor"),
        steps: Object.freeze([
          { kind: "practice", mode: "jazz-voicings", level: 3 },
          { kind: "practice", mode: "jazz-progressions", level: 1 },
          { kind: "practice", mode: "jazz-progressions", level: 2 },
          { kind: "article", id: "art-jazz-progressions", optional: true },
          { kind: "practice", mode: "cadence-minor", level: 4, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Umwege zur Tonika", "Detours to the tonic"),
        steps: Object.freeze([
          { kind: "practice", mode: "jazz-voicings", level: 4 },
          { kind: "practice", mode: "jazz-progressions", level: 3 },
          { kind: "practice", mode: "jazz-progressions", level: 4 },
          { kind: "practice", mode: "cadence", level: 4, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Phrasen hören", "Listening to phrases"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-groove", level: 1 },
          { kind: "practice", mode: "jazz-phrases", level: 1 },
          { kind: "practice", mode: "jazz-phrases", level: 2 },
          { kind: "article", id: "art-jazz-phrasing", optional: true },
          { kind: "practice", mode: "rhythm-tap", level: 3, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Phrasen notieren", "Writing down phrases"),
        steps: Object.freeze([
          { kind: "practice", mode: "jazz-phrases", level: 3 },
          { kind: "practice", mode: "jazz-phrases", level: 4, optional: true }
        ])
      })
    ])
  }),
  Object.freeze({
    id: "aural-skills",
    icon: "route",
    accent: "sage",
    weeks: 12,
    title: () => tr("Musikalisches Gehör schulen", "Aural Skills"),
    desc: () => tr(
      "Vom Mittippen bis zum Tonartwechsel. Für den Abschluss zählen nur Hör- und Tippaufgaben. Gesang ist freiwillig. Du erhältst keine offizielle Prüfungsnote.",
      "From tapping along to hearing key changes. Only listening and tapping tasks count for completion. Singing is optional. There is no official exam grade."
    ),
    stages: Object.freeze([
      Object.freeze({
        title: () => tr("Puls und Echo", "Pulse and echo"),
        steps: Object.freeze([
          { kind: "practice", mode: "aural-pulse", level: 1 },
          { kind: "practice", mode: "rhythm-tap", level: 1 },
          { kind: "practice", mode: "phrase-features", level: 1 },
          { kind: "practice", mode: "phrase-features", level: 2 },
          { kind: "practice", mode: "sing-melody", level: 1, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Veränderungen hören", "Hearing changes"),
        steps: Object.freeze([
          { kind: "practice", mode: "aural-pulse", level: 2 },
          { kind: "practice", mode: "phrase-errors", level: 1 },
          { kind: "practice", mode: "phrase-errors", level: 2 },
          { kind: "practice", mode: "aural-features", level: 1 },
          { kind: "practice", mode: "sing-melody", level: 2, optional: true },
          { kind: "practice", mode: "sing-melody", level: 3, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Phrasen und Takt", "Phrases and meter"),
        steps: Object.freeze([
          { kind: "practice", mode: "rhythm-meter", level: 2 },
          { kind: "practice", mode: "phrase-errors", level: 3 },
          { kind: "practice", mode: "aural-features", level: 2 },
          { kind: "practice", mode: "sing-melody", level: 4, optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Gedächtnis und Blattlesen", "Memory and sight-reading"),
        steps: Object.freeze([
          { kind: "practice", mode: "aural-pulse", level: 3 },
          { kind: "practice", mode: "phrase-errors", level: 4 },
          { kind: "practice", mode: "phrase-errors", level: 5 },
          { kind: "practice", mode: "sing-melody", level: 5, optional: true },
          { kind: "practice", mode: "sing-sight", level: 2, optional: true },
          { kind: "practice", mode: "sing-sight", level: 3, optional: true },
          { kind: "article", id: "art-talking-about-music", optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Stimmen und Schlüsse", "Voices and endings"),
        steps: Object.freeze([
          { kind: "practice", mode: "voice-listening", level: 1 },
          { kind: "practice", mode: "voice-listening", level: 2 },
          { kind: "practice", mode: "cadence-endings", level: 1 },
          { kind: "practice", mode: "cadence-endings", level: 2 },
          { kind: "practice", mode: "aural-cadence", level: 1 },
          { kind: "practice", mode: "modulation", level: 1 },
          { kind: "practice", mode: "modulation", level: 2 },
          { kind: "practice", mode: "sing-voice", level: 1, optional: true },
          { kind: "practice", mode: "sing-voice", level: 2, optional: true },
          { kind: "practice", mode: "sing-sight", level: 4, optional: true },
          { kind: "practice", mode: "aural-features", level: 3, optional: true },
          { kind: "article", id: "art-musical-form", optional: true }
        ])
      }),
      Object.freeze({
        title: () => tr("Mehrstimmigkeit und Tonartwechsel", "Part-writing and key changes"),
        steps: Object.freeze([
          { kind: "practice", mode: "voice-listening", level: 4 },
          { kind: "practice", mode: "cadence-endings", level: 4 },
          { kind: "practice", mode: "aural-cadence", level: 2 },
          { kind: "practice", mode: "modulation", level: 4 },
          { kind: "practice", mode: "sing-voice", level: 3, optional: true },
          { kind: "practice", mode: "sing-sight", level: 5, optional: true },
          { kind: "article", id: "art-music-history", optional: true }
        ])
      })
    ])
  })
]);

// ---------- 1. KATALOG & SCHRITTE ----------

function getLearningPathById(pathId) {
  return LEARNING_PATHS.find(p => p.id === pathId) || null;
}

/** Alle Schritte eines Pfads in Reihenfolge, mit Etappen-Index */
function getLearningPathSteps(path) {
  if (!path) return [];
  const out = [];
  path.stages.forEach((stage, stageIdx) => {
    stage.steps.forEach((step, stepIdx) => out.push({ step, stageIdx, stepIdx }));
  });
  return out;
}

/**
 * Optionen, die ein Übungsschritt zusätzlich zur Stufe mitbringen darf (`options: { … }`).
 * Werte prüft sanitizeExerciseConfig (js/profile-schema.js) – wie bei gemerkten Übungen und Übe-Mixen.
 */
const LEARNING_PATH_STEP_OPTION_KEYS = Object.freeze([
  "melodyStyle", "melodyKeyMode", "melodyOctaveMode", "notationKeyMode",
  "cadencePos", "keyMode", "rhythmTapReadMode", "singIntervalDirection",
  "intervalMelodicThenHarmonic"
]);

/** Bereinigte Übungs-Konfiguration eines Schritts (Modus, Stufe, erlaubte Optionen) – Grundlage für Start & Schlüssel */
function getLearningPathStepConfig(step) {
  if (!step || step.kind !== "practice") return null;
  const raw = { mode: step.mode, level: step.level };
  const opts = step.options && typeof step.options === "object" ? step.options : {};
  LEARNING_PATH_STEP_OPTION_KEYS.forEach((key) => {
    if (opts[key] !== undefined) raw[key] = opts[key];
  });
  return typeof sanitizeExerciseConfig === "function" ? sanitizeExerciseConfig(raw) : raw;
}

/** Konfiguration zum Starten: Schritte gelten für beide Tab-Instrumente, gespielt wird das gewählte */
function getLearningPathRunConfig(step) {
  const cfg = getLearningPathStepConfig(step);
  if (hasTabInstrumentChoice(step.mode, step.level)) cfg.tabInstrument = getTabInstrument();
  return cfg;
}

/** Einstellungen, die eine Übungsstufe beim Start bekommt (Grundlage für Start & Fortschritts-Schlüssel) */
function getLearningPathStepSettings(step) {
  const cfg = getLearningPathStepConfig(step);
  if (!cfg) return null;
  const levelKey = getExerciseModeLevelSettingKey(step.mode);
  const s = { mode: step.mode, rhythmTapReadMode: Boolean(cfg.rhythmTapReadMode) };
  if (levelKey) s[levelKey] = step.level;
  if (step.mode === "cadence" || step.mode === "cadence-minor") s.cadencePos = cfg.cadencePos === "random" ? "random" : "last";
  if (step.mode === "melody") {
    s.melodyRange = step.level;
    s.melodyKeyMode = cfg.melodyKeyMode || "fixed";
    s.melodyOctaveMode = cfg.melodyOctaveMode || "single";
    s.melodyStyle = cfg.melodyStyle || "steady";
  }
  if (step.mode === "interval-melodic" || step.mode === "interval-melodic-down") {
    s.intervalMelodicThenHarmonic = Boolean(cfg.intervalMelodicThenHarmonic);
  }
  if (typeof isNotationMode === "function" && isNotationMode(step.mode)) s.notationKeyMode = cfg.notationKeyMode || "none";
  return s;
}

/** Kurzer Zusatz für Schritte mit Optionen (z. B. „Kombi-Diktat“, „Tonarten 1–2 ♯/♭“) */
function getLearningPathStepOptionLabel(step) {
  const cfg = getLearningPathStepConfig(step);
  if (!cfg) return "";
  const parts = [];
  if (cfg.melodyStyle === "rhythmic") parts.push(tr("Rhythmische Melodie", "Rhythmic Melody"));
  if (cfg.melodyStyle === "dictation") parts.push(tr("Kombi-Diktat", "Full Dictation"));
  if (cfg.melodyKeyMode === "random") parts.push(tr("Zufallstonarten", "Random keys"));
  if (cfg.melodyOctaveMode === "multi") parts.push(tr("Mehrere Okt.", "Multi-Octave"));
  if (cfg.notationKeyMode && typeof getLocalizedNotationKeyModeLabel === "function") {
    parts.push(typeof getLocalizedExerciseNotationKeyLabel === "function"
      ? getLocalizedExerciseNotationKeyLabel(cfg.mode, cfg.level, cfg.notationKeyMode, true)
      : getLocalizedNotationKeyModeLabel(cfg.notationKeyMode, true));
  }
  if (cfg.cadencePos === "random") parts.push(tr("Zufälliger Takt", "Random bar"));
  if (cfg.rhythmTapReadMode) parts.push(tr("Vom Blatt", "Sight-tap"));
  if (cfg.intervalMelodicThenHarmonic) parts.push(tr("Nacheinander + zusammen", "Melodic + harmonic"));
  return parts.join(" · ");
}

// Schlüssel hängen nur vom Schritt ab. Nach jeder gelösten Aufgabe werden alle Pfade geprüft, deshalb einmal berechnen
const _learningPathStepKeys = new WeakMap();

/** Eindeutiger Schlüssel eines Schritts (Übung: Fortschritts-Schlüssel der Stufe) */
function getLearningPathStepKey(step) {
  if (!step) return null;
  if (step.kind === "practice") {
    if (!_learningPathStepKeys.has(step)) {
      const settings = getLearningPathStepSettings(step);
      _learningPathStepKeys.set(step, settings ? getPracticeNodeKeyFromSettings(settings) : null);
    }
    return _learningPathStepKeys.get(step);
  }
  if (step.kind === "exam") return `exam:${step.category}:${step.preset}`;
  if (step.kind === "article") return `article:${step.id}`;
  return null;
}

// ---------- HÖHERE STUFE ZÄHLT MIT ----------
// Sichere Stufe → niedrigere Stufen derselben Übung, deren Stoff vollständig in ihr vorkommt: dieselbe Frage, jeder
// Akkord, jedes Intervall usw. der niedrigeren Stufe gehört auch zur höheren. Bewusst enger als beim Auffrischen
// (doesPracticeNodeCover in js/categories.js): Dort reicht „höher“, hier wird ein Schritt anerkannt. Stellt eine
// höhere Stufe andere Aufgaben (Dynamik → Tempo, 3/4 → 6/8), steht sie hier nicht. Die Mengen vergleicht ein Logik-Test.
const LEARNING_PATH_INCLUDED_LEVELS = (() => {
  const intervals = {
    4: [1, 2, 3], 5: [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13], 9: [6, 7, 8], 12: [11], 13: [11, 12]
  };
  const chords = { 1: [6], 2: [6, 1], 3: [6, 1, 2], 4: [6, 1, 2, 3], 5: [6] };
  const clefs = { 2: [1], 3: [1, 2], 4: [1, 2, 3] };
  const readIntervals = {
    2: [1], 3: [1, 2], 4: [1, 2, 3], 6: [1, 2, 3, 4, 5], 7: [1, 2, 3, 4, 5, 6]
  };
  const endings = { 2: [1], 3: [1, 2], 4: [1, 2, 3] };
  return Object.freeze({
    "interval-melodic": intervals,
    "interval-melodic-down": intervals,
    "interval-harmonic": intervals,
    "solfege": {
      3: [1, 2], 4: [1, 2, 3], 5: [1, 2, 3], 6: [1, 2, 3, 4, 5], 7: [1, 2, 3, 4], 8: [1, 2, 3, 4, 5, 6, 7],
      11: [9, 10], 12: [9, 10, 11], 13: [9, 10, 11], 14: [9, 10, 11, 12, 13], 15: [9, 10, 11, 12],
      16: [9, 10, 11, 12, 13, 14, 15]
    },
    "sing-degree": { 4: [1, 2, 3] },
    "intonation": { 2: [1] },
    "chord-arp-up": chords,
    "interval-chords": chords,
    "chord-inversions": { 2: [1], 4: [1, 2] },
    "chord-type-inversion": { 4: [2, 3] },
    "cadence": { 2: [1], 3: [1], 4: [1, 2, 3], 5: [1] },
    "cadence-minor": { 2: [1], 3: [1], 5: [1] },
    "cadence-endings": endings,
    "cadence-endings-minor": endings,
    "cadence-dictation": { 5: [4] },
    "modulation": { 2: [1], 4: [1, 2, 3] },
    "phrase-features": { 5: [1, 2, 3, 4] },
    "aural-pulse": { 2: [1] },
    "rhythm-meter": { 2: [1], 3: [1] },
    "rhythm-dictation": { 2: [1], 3: [1], 4: [1, 2] },
    "rhythm-tap": { 2: [1], 3: [1] },
    "notation-treble": clefs,
    "notation-bass": clefs,
    "notation-alto": clefs,
    "notation-tenor": clefs,
    "notation-mixed": clefs,
    "notation-interval-melodic": readIntervals,
    "notation-interval-harmonic": readIntervals,
    "notation-interval-mixed": readIntervals,
    "notation-build-melodic": readIntervals,
    "notation-build-harmonic": readIntervals,
    "notation-build-mixed": readIntervals,
    "notation-chords": { 3: [1, 2], 4: [1, 2, 3] },
    "notation-key-id": { 2: [1], 4: [3], 5: [1, 2, 3, 4] },
    "notation-scales": { 2: [1], 3: [1, 2] },
    "notation-meter": { 3: [1, 2] },
    "notation-symbols": { 5: [1, 2, 3, 4] },
    "notation-melody-entry": { 2: [1], 3: [1, 2] },
    "tab-read": { 2: [1], 3: [1, 2], 4: [1] },
    "tab-place": { 2: [1] }
  });
})();

/** Steckt der Stoff von lowerKey vollständig in higherKey? Schlüssel wie in profile.levelStats. */
function doesPathLevelInclude(higherKey, lowerKey) {
  if (!higherKey || !lowerKey || higherKey === lowerKey) return false;
  const [higherMode, higherLevel, higherVariant] = String(higherKey).split(":");
  const [lowerMode, lowerLevel, lowerVariant] = String(lowerKey).split(":");
  if (higherMode !== lowerMode) return false; // „rhythm-tap-read“ (nach Noten) und „rhythm-tap“ bleiben getrennt
  if (higherMode === "melody") return doesPracticeNodeCover(higherKey, lowerKey); // vergleicht Umfang, Tonart, Oktaven, Stil
  const mode = higherMode.replace(/-read$/, "") === "rhythm-tap" ? "rhythm-tap" : higherMode;
  const isSameLevel = higherLevel === lowerLevel;
  if (!isSameLevel && !LEARNING_PATH_INCLUDED_LEVELS[mode]?.[higherLevel]?.includes(Number(lowerLevel))) return false;
  // Zusatz im Schlüssel: Kadenz-Position (last/random) oder Generalvorzeichen (keine/easy/medium/hard/all)
  if (higherVariant === lowerVariant) return true;
  return higherVariant === "random" || higherVariant === "all" || (mode.startsWith("notation-") && !lowerVariant);
}

/** Ist eine Stufe sicher oder im Kurztest bestanden, die alles aus dieser Stufe enthält? ignoreKey: diese Stufe nicht mitzählen */
function isPathLevelIncludedInMastered(nodeKey, ignoreKey = null) {
  if (!nodeKey) return false;
  // Nur Stufen derselben Übung kommen infrage, das spart bei vielen geübten Stufen fast alle Vergleiche
  const prefix = `${nodeKey.split(":")[0]}:`;
  const includesNode = key => key.startsWith(prefix) && doesPathLevelInclude(key, nodeKey);
  return Object.keys(state?.profile?.levelStats || {}).some(key =>
    key !== ignoreKey && includesNode(key) && getPracticeNodeStatus(key) === "mastered")
    || Object.keys(getPathChecks()).some(key => isPathCheckPassed(key) && includesNode(key));
}

/** Stand eines Schritts: "done", "started" oder null. ignoreKey: so tun, als wäre diese Stufe nicht sicher */
function getLearningPathStepStatus(step, ignoreKey = null) {
  if (!step) return null;
  if (step.kind === "practice") {
    const key = getLearningPathStepKey(step);
    const status = getPracticeNodeStatus(key);
    if ((status === "mastered" && key !== ignoreKey) || isPathCheckPassed(key)) return "done";
    // Wer eine Stufe sicher kann, muss die darin enthaltenen niedrigeren nicht nachholen
    if (isPathLevelIncludedInMastered(key, ignoreKey)) return "done";
    return status === "mastered" ? "started" : status;
  }
  if (step.kind === "exam") {
    const best = typeof getCategoryBestExamPercent === "function"
      ? getCategoryBestExamPercent(step.category, step.preset)
      : null;
    const refresh = state?.profile?.examRefresh;
    const passedBefore = Boolean(refresh && typeof getExamRefreshKey === "function" && refresh[getExamRefreshKey(step.category, step.preset)]);
    if ((best !== null && isExamPassed(best)) || passedBefore) return "done";
    return best !== null ? "started" : null;
  }
  if (step.kind === "article") {
    const seen = state?.profile?.achievements?.stats?.knowledgeSeen;
    return Array.isArray(seen) && seen.includes(`article:${step.id}`) ? "done" : null;
  }
  return null;
}

/** Freiwillig ist ein Schritt auch, wenn er nur für Instrumente Pflicht ist, die man nicht spielt (`requiredFor`). */
function isLearningPathStepOptional(step) {
  if (!step.requiredFor) return Boolean(step.optional);
  const played = state?.profile?.instruments || [];
  return !step.requiredFor.some(name => played.includes(name));
}

/**
 * Fortschritt eines Pfads: Pflichtschritte führen durch die Etappen, Vertiefungen zählen separat (`entry.optional`).
 * `addedLater` macht einen Schritt nachträglich zur Pflicht. Wer alle übrigen Pflichtschritte schon geschafft hat,
 * behält den fertigen Pfad: Dann zählt der neue Schritt als Vertiefung.
 * ignoreKey: Stand ohne diese sichere Stufe, um „gerade eben geschafft“ zu erkennen.
 */
function getLearningPathProgress(path, { ignoreKey = null } = {}) {
  const entries = getLearningPathSteps(path).filter(({ step }) =>
    !step.optional || (step.kind === "practice" ? isStepAllowedInExplorer(step) :
      step.kind !== "exam" || step.category !== "mixed" || !isExplorerModeEnabled())
  );
  for (const entry of entries) {
    entry.status = getLearningPathStepStatus(entry.step, ignoreKey);
    entry.optional = isLearningPathStepOptional(entry.step);
  }
  const keepsFinish = entries.every(({ step, status, optional }) => optional || step.addedLater || status === "done");
  for (const entry of entries) {
    if (entry.step.addedLater && keepsFinish && entry.status !== "done") entry.optional = true;
  }
  const required = entries.filter(entry => !entry.optional);
  const optional = entries.filter(entry => entry.optional);
  const done = required.filter(entry => entry.status === "done").length;
  const total = required.length;
  const next = required.find(entry => entry.status !== "done") || null;
  const stageCount = path ? path.stages.length : 0;
  return {
    entries,
    done,
    total,
    optionalDone: optional.filter(entry => entry.status === "done").length,
    optionalTotal: optional.length,
    complete: total > 0 && done === total,
    next,
    stageIdx: next ? next.stageIdx : (required[total - 1]?.stageIdx ?? 0),
    stageCount,
    pct: total ? Math.round((done / total) * 100) : 0
  };
}

/** Abgeschlossene Pflicht-Etappen aller Katalogpfade, unabhängig vom aktiven Pfad. */
function countCompletedLearningPathStages() {
  let total = 0;
  for (const path of LEARNING_PATHS) {
    const required = getLearningPathProgress(path).entries.filter(entry => !entry.optional);
    for (let stageIdx = 0; stageIdx < path.stages.length; stageIdx += 1) {
      const entries = required.filter(entry => entry.stageIdx === stageIdx);
      if (entries.length > 0 && entries.every(entry => entry.status === "done")) total += 1;
    }
  }
  return total;
}

function countCompletedLearningPaths() {
  return LEARNING_PATHS.filter(path => getLearningPathProgress(path).complete).length;
}

/** Enthält der Pfad Schritte, die es für Gitarre und Bass gibt? */
function hasLearningPathTabInstrument(path) {
  return getLearningPathSteps(path).some(({ step }) => TAB_INSTRUMENT_MODES.includes(step.mode));
}

/** Im Entdecker-Modus müssen alle Pflichtübungen erlaubt sein. */
function isLearningPathAvailable(path) {
  if (!path) return false;
  if (typeof isExplorerModeEnabled !== "function" || !isExplorerModeEnabled()) return true;
  return getLearningPathSteps(path).every(({ step }) =>
    step.optional || step.kind !== "practice" || isStepAllowedInExplorer(step)
  );
}

function getAvailableLearningPaths() {
  return LEARNING_PATHS.filter(isLearningPathAvailable);
}

// ---------- 2. TEXTE ----------

function getLearningPathStepTitle(step) {
  if (!step) return "";
  if (step.kind === "practice") {
    const name = typeof getExerciseModeLocalizedName === "function"
      ? getExerciseModeLocalizedName(step.mode)
      : step.mode;
    // Richtungspfeile („Arpeggio ↗“) nie allein in die nächste Zeile rutschen lassen
    return String(name).replace(/ (?=[↗↘↑↓])/gu, "\u00a0");
  }
  if (step.kind === "exam") {
    return tf("Prüfung: {cat}", "Exam: {cat}", { cat: getCategoryTitle(step.category) });
  }
  if (step.kind === "article") {
    const art = typeof getLocalizedKnowledgeArticles === "function"
      ? getLocalizedKnowledgeArticles().find(a => a.id === step.id)
      : null;
    return art?.title || tr("Wissensartikel", "Knowledge article");
  }
  return "";
}

function getLearningPathStepSub(step) {
  if (!step) return "";
  if (step.kind === "practice") {
    const levelText = typeof getLevelDisplayForMix === "function"
      ? getLevelDisplayForMix(step.mode, step.level)
      : tf("Stufe {lvl}", "Level {lvl}", { lvl: step.level });
    const optionText = getLearningPathStepOptionLabel(step);
    return optionText ? `${levelText} · ${optionText}` : levelText;
  }
  if (step.kind === "exam") {
    const preset = typeof getExamPresetById === "function" ? getExamPresetById(step.category, step.preset) : null;
    const presetTitle = preset ? getExamPresetTitleText(preset) : "";
    const passText = tf("bestanden ab {n} %", "passed from {n} %", { n: EXAM_PASS_PERCENT });
    return presetTitle ? `${presetTitle} · ${passText}` : passText;
  }
  if (step.kind === "article") return tr("Wissen · einmal lesen", "Knowledge · read once");
  return "";
}

/**
 * Schritt mit Stufe, kurz genug für Startseite und Knöpfe („Akkord-Arpeggio (Aufwärts ↗) · Stufe 1“). Mehrere Schritte
 * hintereinander üben oft dasselbe und unterscheiden sich nur darin. Der Inhalt der Stufe in Klammern entfällt.
 */
function getLearningPathStepNextTitle(step) {
  const title = getLearningPathStepTitle(step);
  if (step?.kind !== "practice") return title;
  const level = getLevelDisplayForMix(step.mode, step.level).replace(/\s*[(（].*[)）]$/u, "").replace(/ (?=\d+$)/, "\u00a0");
  return [title, level, getLearningPathStepOptionLabel(step)].filter(Boolean).join(" · ");
}

/** Artikel aus einem Pfad geöffnet: nächster offener Pflichtschritt für die Karte am Artikelende, sonst null */
function getArticleNextPathStep(pathId, articleId) {
  const path = pathId ? getLearningPathById(pathId) : null;
  if (!path || !getLearningPathSteps(path).some(e => e.step.kind === "article" && e.step.id === articleId)) return null;
  const { next } = getLearningPathProgress(path);
  return next ? { pathId, stepKey: getLearningPathStepKey(next.step), title: getLearningPathStepNextTitle(next.step) } : null;
}

function formatLearningPathStageLine(progress) {
  if (progress.complete) return tr("Alle Etappen geschafft", "All stages complete");
  return tf("Etappe {n} von {total}", "Stage {n} of {total}", { n: progress.stageIdx + 1, total: progress.stageCount });
}

function formatLearningPathStepsLine(progress) {
  if (progress.optionalTotal > 0) {
    return tf("{done} von {total} Pflichtschritten", "{done} of {total} required steps", { done: progress.done, total: progress.total });
  }
  return tf("{done} von {total} Schritten", "{done} of {total} steps", { done: progress.done, total: progress.total });
}

// ---------- 3. AKTIVER PFAD (profile.learningPath) ----------

function getActiveLearningPath() {
  const id = state?.profile?.learningPath?.activeId;
  const path = id ? getLearningPathById(id) : null;
  return path && isLearningPathAvailable(path) ? path : null;
}

function setActiveLearningPathId(pathId, options = {}) {
  if (!state?.profile) return;
  const prev = state.profile.learningPath && typeof state.profile.learningPath === "object"
    ? { ...state.profile.learningPath }
    : { activeId: "", startedDay: 0 };
  state.profile.learningPath = pathId
    ? { activeId: pathId, startedDay: options.startedDay || getLevelStatsDay() }
    : { activeId: "", startedDay: 0 };
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  refreshLearningPathSurfaces();
  return prev;
}

/**
 * Vor der allerersten Übung zeigt und startet der Hauptknopf der Startseite den ersten offenen Pflichtschritt des
 * aktiven Pfads. Nur abgeleitet: Übungsstand und Einstellungen bleiben unberührt, bis der Schritt startet.
 */
function getHomeFirstPathStep() {
  if (state?.profile?.hasPracticed !== false || state.exam?.active) return null;
  const path = getActiveLearningPath();
  if (!path) return null;
  const { next } = getLearningPathProgress(path);
  return next ? { path, step: next.step } : null;
}

// Die ersten Übungen in Alltagsworten statt mit Übungsname und Stufe, die Fachwörter lernt man in der Übung
const HOME_FIRST_STEP_TEXTS = {
  chords: () => [tr("Dur oder Moll?", "Major or minor?"), tr("Klingt es hell oder weich?", "Does it sound bright or soft?")],
  "notation-treble": () => [tr("Erste Noten lesen", "Read your first notes"), tr("Welche Note siehst du?", "Which note do you see?")],
  solfege: () => [tr("Do, Re, Mi hören", "Hear Do, Re, Mi"), tr("Welchen Ton hörst du?", "Which note do you hear?")],
  "tab-read": () => [tr("Erste Tabs lesen", "Read your first tabs"), tr("Welche Saite ist gemeint?", "Which string is it?")]
};

/** [Titel, Satz] für „Dein Einstieg“ und „Weiter mit“, null bei allem außer den leichtesten Stufen aus HOME_FIRST_STEP_TEXTS */
function getHomeFirstStepText(pathStep) {
  if (pathStep && pathStep.kind !== "practice") return null;
  const mode = pathStep ? pathStep.mode : state.settings.mode;
  const level = pathStep ? pathStep.level : getExerciseModeCurrentLevel(mode, state.settings);
  // Mit eigener Tonart sagt nur der gewohnte Name, was geübt wird
  if (!pathStep && isNotationStaffMode(mode) && normalizeNotationKeyMode(state.settings.notationKeyMode) !== "none") return null;
  if (isChordQualityMode(mode)) return isExerciseEntryLevel(mode, level) ? HOME_FIRST_STEP_TEXTS.chords() : null;
  return Number(level) === 1 && HOME_FIRST_STEP_TEXTS[mode]?.() || null;
}

/** Zeile unter dem aktiven Pfad. Steht der nächste Schritt schon darüber auf dem Hauptknopf, genügt die Etappe. */
function getHomePathStageText(progress) {
  const stageLine = formatLearningPathStageLine(progress);
  const { step } = progress.next;
  const firstText = getHomeFirstStepText(step);
  if (getHomeFirstPathStep() || (firstText && getLearningPathStepKey(step) === getPracticeNodeKeyFromSettings())) return stageLine;
  return `${stageLine} · ${tf("Weiter: {step}", "Next: {step}", { step: firstText?.[0] ?? getLearningPathStepNextTitle(step) })}`;
}

function launchHomeFirstPathStep() {
  const first = getHomeFirstPathStep();
  return Boolean(first) && launchLearningPathStep(first.path.id, getLearningPathStepKey(first.step), { returnView: "home" });
}

/**
 * „Weiterüben“ auf der Startseite und im Android-Widget. Steht die zuletzt geübte Stufe im aktiven Pfad noch als
 * Pflichtschritt offen, läuft sie als dieser Schritt weiter: mit Etappe in der Kopfzeile und „Weiter“, sobald sie sitzt.
 * Tempo, Tonart und andere eigene Einstellungen bleiben dabei, anders als beim Start über die Pfadseite.
 */
function startHomePractice(options = {}) {
  if (launchHomeFirstPathStep()) return;
  resumeLearningPathRun();
  state.exerciseReturnView = "home";
  switchView("exercise", options);
}

function resumeLearningPathRun() {
  const path = getActiveLearningPath();
  if (!path || state.exam?.active || state.dailyRound?.active || state.practiceMix?.active) return false;
  const stepKey = getPracticeNodeKeyFromSettings();
  if (!stepKey) return false;
  const isOpenStep = getLearningPathProgress(path).entries
    .some(e => !e.optional && e.status !== "done" && getLearningPathStepKey(e.step) === stepKey);
  if (!isOpenStep) return false;
  state.learningPathRun = { pathId: path.id, stepKey };
  state.learningPathViewId = path.id;
  return true;
}

/** Pfad beenden (Rückgängig per Toast) */
function stopActiveLearningPath() {
  const path = getActiveLearningPath();
  if (!path) return;
  const prev = setActiveLearningPathId("");
  if (typeof showUndoToast === "function") {
    showUndoToast(
      tf("Lernpfad „{title}“ beendet – dein Fortschritt bleibt erhalten.", "Learning path “{title}” ended – your progress is kept.", { title: path.title() }),
      () => setActiveLearningPathId(prev.activeId, { startedDay: prev.startedDay })
    );
  }
}

/** Pfad wählen; ein anderer aktiver Pfad wird dabei abgelöst (Rückgängig per Toast) */
function chooseLearningPath(pathId) {
  const path = getLearningPathById(pathId);
  if (!path) return;
  const current = getActiveLearningPath();
  if (current?.id === pathId) return;
  const prev = setActiveLearningPathId(pathId);
  if (current && typeof showUndoToast === "function") {
    showUndoToast(
      tf("Neuer Lernpfad: „{title}“.", "New learning path: “{title}”.", { title: path.title() }),
      () => setActiveLearningPathId(prev.activeId, { startedDay: prev.startedDay })
    );
  }
}

// ---------- 4. SCHRITTE STARTEN ----------

function launchLearningPathStep(pathId, stepKey, { returnView = "path-detail" } = {}) {
  const path = getLearningPathById(pathId);
  const entry = getLearningPathSteps(path).find(e => getLearningPathStepKey(e.step) === stepKey);
  if (!entry) return false;
  const { step } = entry;

  if (step.kind === "article") {
    if (typeof openKnowledgeArticle === "function") {
      openKnowledgeArticle(step.id, { returnView, pathId: path.id });
    }
    return true;
  }

  if (step.kind === "exam") {
    if (step.category === "mixed" && isExplorerModeEnabled()) return false;
    if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
    if (typeof startCategoryExam === "function") startCategoryExam(step.category, step.preset, { returnPathId: pathId });
    return true;
  }

  if (typeof isStepAllowedInExplorer === "function" && !isStepAllowedInExplorer(step)) {
    if (typeof showAppToast === "function") {
      showAppToast(tr("Diese Übung ist im Entdecker-Modus ausgeblendet.", "This exercise is hidden in Explorer Mode."), "error");
    }
    return false;
  }
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (state.exam?.active && typeof cleanupActiveExamState === "function") {
    cleanupActiveExamState({ restoreSettings: true });
  }
  if (state.dailyRound?.active && typeof endDailyRound === "function") endDailyRound({ reason: "replaced" });
  if (state.practiceMix?.active && typeof endPracticeMix === "function") endPracticeMix({ reason: "replaced" });

  const { applied, hasCustomBpm } = applyFullExerciseConfigToState(getLearningPathRunConfig(step));
  if (!applied) return false;
  if (typeof markSessionActivity === "function") markSessionActivity();
  state.learningPathRun = { pathId: path.id, stepKey };
  state.exerciseReturnView = returnView;
  state.learningPathViewId = path.id;
  switchView("exercise", { preserveBpm: hasCustomBpm });
  return true;
}

/** Nächsten offenen Schritt des Pfads starten (macht den Pfad zum aktiven) */
function continueLearningPath(pathId) {
  const path = getLearningPathById(pathId);
  if (!path) return false;
  if (getActiveLearningPath()?.id !== pathId) chooseLearningPath(pathId);
  const progress = getLearningPathProgress(path);
  if (!progress.next) {
    openLearningPathDetail(pathId);
    return false;
  }
  return launchLearningPathStep(pathId, getLearningPathStepKey(progress.next.step));
}

// ---------- 5. LAUFENDE ÜBUNG (state.learningPathRun) ----------

/** Ist die gerade eingestellte Übung der gestartete Pfad-Schritt? */
function getCurrentLearningPathRunEntry() {
  const run = state?.learningPathRun;
  if (!run || state.exam?.active || state.dailyRound?.active || state.practiceMix?.active) return null;
  const currentKey = typeof getPracticeNodeKeyFromSettings === "function" ? getPracticeNodeKeyFromSettings() : null;
  if (!currentKey || currentKey !== run.stepKey) return null;
  const path = getLearningPathById(run.pathId);
  const entry = getLearningPathSteps(path).find(e => getLearningPathStepKey(e.step) === run.stepKey);
  return entry ? { path, entry } : null;
}

function getLearningPathHeaderText() {
  const hit = getCurrentLearningPathRunEntry();
  if (!hit) return "";
  const { path, entry } = hit;
  const required = getLearningPathProgress(path).entries.filter(e => e.stageIdx === entry.stageIdx && !e.optional).map(e => e.step);
  const position = required.includes(entry.step) ? `${required.indexOf(entry.step) + 1}/${required.length}` : tr("Optional", "Optional");
  return `${path.title()} • ${tf("Etappe {n}", "Stage {n}", { n: entry.stageIdx + 1 })} • ${position}`;
}

function clearLearningPathRun() {
  state.learningPathRun = null;
  state.pathNextHint = null;
}

// Nur im regulären Pfadschritt. Das Profil und die Wertung bleiben unverändert.
const PATH_DAY_END_ENABLED = true;
// Hörschritte mit dem Hinweis auf den zweiten Übungstag. Übungen mit eigener Auflösung (Diktate, Klopfen) erreichen ihn nicht.
const PATH_DAY_END_STEPS = Object.freeze({
  "songs-by-ear": [`chord-arp-up:${CHORD_ENTRY_LEVEL}`],
  "first-year": ["rhythm-meter:1", "interval-melodic:1", "interval-harmonic:1", `chord-arp-up:${CHORD_ENTRY_LEVEL}`],
  "theory-ear-1": ["rhythm-meter:1", "interval-melodic:1", "interval-melodic:2", "interval-melodic:7", "interval-melodic:11"]
});

/** Läuft gerade einer dieser Schritte ({ pfad: [schritt, …] }) regulär im Lernpfad, mit Fortschrittshinweisen? */
function isLearningPathStepRun(stepsByPath) {
  const run = state.learningPathRun;
  return Boolean(stepsByPath[run?.pathId]?.includes(run.stepKey))
    && state.currentView === "exercise" && isProgressHintsEnabled()
    && !state.listenOnly?.active && !state.focusDrill && Boolean(getCurrentLearningPathRunEntry());
}

/** Serienlob oder Toast noch zu sehen: Ein Fenster nach der Antwort wartet, bis man sie lesen konnte. */
function isExerciseNoticeVisible() {
  return Boolean(state.streakState?.activeNoticeMilestone)
    || !document.getElementById("appToast").classList.contains("hidden");
}

function shouldOfferPathDayEnd() {
  if (!PATH_DAY_END_ENABLED || state.pathDayEndShown || !isLearningPathStepRun(PATH_DAY_END_STEPS)) return false;
  const { entry } = getCurrentLearningPathRunEntry();
  if (getLearningPathStepStatus(entry.step) !== "started") return false;
  const stats = getPracticeNodeStats(state.learningPathRun.stepKey);
  return stats.days < NODE_MASTERED_MIN_DAYS && stats.lastDay === getLevelStatsDay()
    && getNodeMasteryProgress(stats).remaining === 0;
}

// ---------- NACHHÖREN: nach dem Üben dieselben Klänge mit „Nur hören“ weiterlaufen lassen ----------

const PATH_AFTER_LISTENING_ENABLED = true;
// So lange wie an diesem Schritt geübt, gerundet auf Minuten. Pausen zwischen zwei Aufgaben zählen nur bis zur Obergrenze.
const PATH_AFTER_LISTENING_MIN_MINUTES = 3;
const PATH_AFTER_LISTENING_MAX_MINUTES = 10;
const PATH_AFTER_LISTENING_MAX_GAP_MS = 45000;

/** Übezeit am laufenden Schritt, nur im Arbeitsspeicher und unabhängig von der freiwilligen Übungsstatistik */
function notePathPracticeTime(nodeKey, now = Date.now()) {
  const last = state.pathPracticeTime;
  state.pathPracticeTime = last?.stepKey === nodeKey
    ? { stepKey: nodeKey, ms: last.ms + Math.min(Math.max(0, now - last.at), PATH_AFTER_LISTENING_MAX_GAP_MS), at: now }
    : { stepKey: nodeKey, ms: 0, at: now };
}

function getPathAfterListeningMinutes() {
  const practiced = state.pathPracticeTime;
  const ms = practiced && practiced.stepKey === state.learningPathRun?.stepKey ? practiced.ms : 0;
  return Math.min(PATH_AFTER_LISTENING_MAX_MINUTES, Math.max(PATH_AFTER_LISTENING_MIN_MINUTES, Math.round(ms / 60000)));
}

function canOfferPathAfterListening() {
  return PATH_AFTER_LISTENING_ENABLED && !state.pathDayEnd?.listened && !isListenOnlyUnavailable();
}

function startPathAfterListening(minutes) {
  setListenOnlyMode(true);
  if (state.listenOnly?.active) state.pathAfterListening = { endsAt: Date.now() + minutes * 60000 };
}

/** Vor jeder neuen Aufgabe in „Nur hören“: Ist die Zeit um, endet das Nachhören hier, nie mitten in einem Klang. */
function finishPathAfterListeningIfDue() {
  if (!state.pathAfterListening || Date.now() < state.pathAfterListening.endsAt) return false;
  setListenOnlyMode(false);
  if (getOpenModalName() || !getCurrentLearningPathRunEntry()) {
    showAppToast(tr("Nachhören ist fertig.", "You’ve finished listening."), "success");
    return true;
  }
  state.pathDayEnd = { ex: state.currentExercise, resume: false, listened: true };
  renderPathDayEnd();
  setModalVisibility("pathDayEnd");
  pushAppHistory("pathDayEnd");
  return true;
}

function renderPathDayEnd() {
  const listened = Boolean(state.pathDayEnd?.listened);
  const canListen = canOfferPathAfterListening();
  rotateMascotSlot("pathDayEndMascot", "happy", { slot: "break", animate: false });
  document.getElementById("pathDayEndTitle").textContent = listened
    ? tr("Fertig nachgehört!", "Listening finished!")
    : state.learningPathRun?.stepKey === `chord-arp-up:${CHORD_ENTRY_LEVEL}`
      ? tr("Dur und Moll gut erkannt!", "You recognized major and minor chords!")
      : tr("Bravo!", "Great job!");
  document.getElementById("pathDayEndBody").textContent = tr(
    "Für das Häkchen fehlt dir noch ein zweiter Übungstag.",
    "You need a second day of practice to earn the checkmark."
  );
  const listenHint = document.getElementById("pathDayEndListenHint");
  listenHint.classList.toggle("hidden", !canListen);
  listenHint.textContent = canListen ? tf(
    "Tipp: Lass dieselben Klänge noch {n} Minuten nebenbei laufen. Du musst nichts antworten, es endet von selbst.",
    "Tip: Let the same sounds play in the background for {n} more minutes. No need to answer, it stops by itself.",
    { n: getPathAfterListeningMinutes() }
  ) : "";
  const listenBtn = document.getElementById("pathDayEndListen");
  listenBtn.classList.toggle("hidden", !canListen);
  listenBtn.textContent = tr("Noch nachhören", "Listen a little longer");
  document.getElementById("pathDayEndHome").textContent = tr("Für heute fertig", "Done for today");
  document.getElementById("pathDayEndPath").textContent = tr("Etwas anderes üben", "Practice something else");
  document.getElementById("pathDayEndContinue").textContent = tr("Weiterüben", "Keep practicing");
}

// Erst nach dem Antwortklang aufrufen. Auch den letzten Toast ganz ausblenden lassen.
// Derselbe abbrechbare Timer wie beim normalen Weitergehen schützt vor einem späten Dialog.
function offerPathDayEnd(ex) {
  if (state.pathDayEnd) return true;
  if (!shouldOfferPathDayEnd()) return false;
  if (getOpenModalName() || document.hidden) return true;
  if (isExerciseNoticeVisible()) {
    audioEngine.registerTimer(() => {
      if (state.currentExercise === ex) offerPathDayEnd(ex);
    }, 200);
    return true;
  }
  state.pathDayEndShown = true;
  state.pathDayEnd = { ex, resume: false };
  renderPathDayEnd();
  setModalVisibility("pathDayEnd");
  pushAppHistory("pathDayEnd");
  return true;
}

function choosePathDayEnd(target) {
  if (!state.pathDayEnd) return;
  if (target === "continue") {
    if (state.settings.autoNextAfterCorrect || state.settings.loop) prepareAudioNonBlocking();
    state.pathDayEnd.resume = true;
    closeActiveModal();
    return;
  }
  if (target === "listen") {
    prepareAudioNonBlocking();
    state.pathDayEnd.listenMinutes = getPathAfterListeningMinutes();
    closeActiveModal();
    return;
  }
  state.pathDayEnd = null;
  setModalVisibility(null);
  switchView(target, { skipHistoryPush: true });
  replaceAppHistory(null);
}

// Escape und Zurück stellen die nächste Aufgabe still bereit.
function resumeAfterPathDayEnd() {
  const pending = state.pathDayEnd;
  state.pathDayEnd = null;
  if (pending) resumeExerciseAfterDialog(pending);
}

/** Nächste Aufgabe nach einem Fenster, das den Aufgabenwechsel angehalten hat ({ ex, resume, listenMinutes? }). */
function resumeExerciseAfterDialog(pending) {
  if (state.currentView !== "exercise" || state.currentExercise !== pending.ex) return;
  generateExercise();
  if (pending.listenMinutes) startPathAfterListening(pending.listenMinutes);
  else if (pending.resume && (state.settings.autoNextAfterCorrect || state.settings.loop)) playNextExercise();
  // Die Antworttasten wurden neu aufgebaut. Gehaltenes Enter darf keine davon auslösen.
  focusViewStart(document.getElementById("centralStageCard"));
}

/**
 * Nach jeder gezählten Aufgabe (recordPracticeNodeResult): Wird die Stufe des laufenden Pfad-Schritts
 * gerade sicher, gibt es einen Toast mit „Weiter“ zum nächsten offenen Schritt. „Sitzt sicher“ steht dort nur,
 * wenn es nicht schon die Bühne sagt (isOnStage, js/stage-moments.js).
 */
function noteLearningPathNodeResult(nodeKey, wasMastered, mastered, isOnStage = false) {
  notePathPracticeTime(nodeKey);
  if (!mastered || wasMastered) return;
  const hit = getCurrentLearningPathRunEntry();
  if (!hit || getLearningPathStepKey(hit.entry.step) !== nodeKey) return;
  const progress = getLearningPathProgress(hit.path);
  const pathId = hit.path.id;
  if (typeof refreshLearningPathSurfaces === "function") refreshLearningPathSurfaces();
  if (typeof showAppToast !== "function") return;
  // Auch ein freiwilliger Schritt kann den Pfad abschließen, wenn er den letzten offenen Pflichtschritt enthält
  if (progress.complete && !getLearningPathProgress(hit.path, { ignoreKey: nodeKey }).complete) {
    showAppToast(
      tf("Lernpfad „{title}“ geschafft!", "Learning path “{title}” complete!", { title: hit.path.title() }),
      "success",
      5200
    );
    return;
  }
  const stepText = isOnStage
    ? tr("Schritt geschafft", "Step done")
    : tr("Schritt geschafft – sitzt sicher.", "Step done – you’ve got it.");
  if (!progress.next) {
    showAppToast(stepText, "success");
    return;
  }
  const hint = { stepKey: nodeKey, toast: [stepText, "success", 6500, {
    actionLabel: tr("Weiter", "Next"),
    onAction: () => continueLearningPath(pathId)
  }] };
  state.pathNextHint = hint;
  showAppToast(...hint.toast);
}

/** Lag das Fenster für ein neues Theme über „Schritt geschafft“, kommt der Hinweis mit „Weiter“ danach noch einmal. */
function repeatLearningPathNextHint() {
  const hint = state.pathNextHint;
  state.pathNextHint = null;
  if (!hint || state.currentView !== "exercise" || state.learningPathRun?.stepKey !== hint.stepKey) return;
  const toast = document.getElementById("appToast");
  // Steht er noch da, beginnt seine Zeit neu. Eine andere Meldung darf erst ausreden.
  if (toast?.classList.contains("has-action")) showAppToast(...hint.toast);
  else queueAppToast(...hint.toast);
}

// ---------- 6. ANSICHTEN ----------

function buildLearningPathTile(path, size = "node") {
  const cls = size === "account" ? `account-row-tile tile-${path.accent}` : `node-circle circle-${path.accent} node-circle-icon`;
  return `<span class="${cls}" aria-hidden="true">${LEARNING_PATH_ICONS[path.icon] || LEARNING_PATH_ICONS.route}</span>`;
}

// Wozu ein Pfad passt, für die Vorschläge im Willkommens-Assistenten unter „Ich weiß, was ich üben will“.
// Pfade ohne Eintrag (Prüfungsvorbereitung) stehen dort nur unter „Weitere Lernpfade ansehen“.
const WELCOME_PATH_FIT = Object.freeze({
  "choir-fit": { instruments: ["Gesang"], focuses: ["melody"] },
  "songs-by-ear": { instruments: ["Klavier", "Gitarre", "Gesang", "Bass", "Produktion"], focuses: ["harmony", "melody", "production"] },
  "first-year": { instruments: ["Klavier", "Gitarre", "Bass", "Percussion", "Streicher", "Bläser"], focuses: ["rhythm", "notation"] },
  "reading-tabs": { instruments: ["Gitarre", "Bass"], focuses: ["notation"] },
  "theory-ear-1": { instruments: ["Klavier", "Percussion", "Streicher", "Bläser"], focuses: ["rhythm", "notation", "modes"] },
  "theory-ear-2": { instruments: ["Klavier", "Streicher", "Bläser"], focuses: ["notation", "modes"] },
  "theory-ear-3": { instruments: [], focuses: ["harmony", "modes"] },
  "jazz-ear": { instruments: ["Klavier", "Gitarre", "Bass", "Bläser"], focuses: ["harmony"] },
  "aural-skills": { instruments: ["Gesang", "Percussion", "Streicher", "Bläser", "Produktion"], focuses: ["melody", "rhythm"] }
});
const WELCOME_PATH_LIMIT = 3;

/**
 * Ziele für „Ich fange gerade erst an“: Zeichnung (WELCOME_ART in js/welcome-blocks.js), Name des Pfads und ein Satz ohne Fachwörter. Leere ID = ohne Lernpfad.
 * Mehr als diese Auswahl überfordert am Anfang, alle Pfade stehen später auf der Startseite.
 */
const WELCOME_GOALS = Object.freeze([
  { id: "songs-by-ear", desc: () => tr("Hören, was in einem Song steckt", "Hear what’s inside a song") },
  { id: "first-year", desc: () => tr("Noten lesen und im Takt bleiben", "Read notes and keep the beat") },
  { id: "choir-fit", desc: () => tr("Beim Singen die Töne treffen", "Hit the right notes when singing") },
  { id: "reading-tabs", desc: () => tr("Zahlen statt Noten", "Numbers instead of notes") },
  {
    id: "",
    title: () => tr("Erst mal ausprobieren", "Just try it out"),
    desc: () => tr("Mit einer leichten Hörübung", "Start with an easy listening exercise")
  }
]);

/** Der Tab-Pfad steht nur dabei, wenn sein Instrument gewählt ist, und ersetzt dann den Chor, außer man singt auch. */
function getWelcomeGoals() {
  const played = state.profile?.instruments || [];
  const showsTabs = getLearningPathById("reading-tabs").welcomeInstruments.some(name => played.includes(name));
  return WELCOME_GOALS
    .filter(({ id }) => (id === "reading-tabs" ? showsTabs : id !== "choir-fit" || !showsTabs || played.includes("Gesang")))
    .map(goal => ({ title: getLearningPathById(goal.id)?.title, ...goal }));
}

/**
 * Lernpfade für den Willkommens-Assistenten: { suggested, all }, passende zuerst. Ein Schwerpunkt zählt mehr als das
 * Instrument, ohne Instrument bleibt die Stimme. Ein schon gewählter Pfad ist immer dabei, damit man ihn abwählen kann.
 */
function getWelcomePathOffer() {
  const active = getActiveLearningPath();
  const played = state.profile?.instruments?.length ? state.profile.instruments : ["Gesang"];
  const focuses = getResolvedProfileFocuses(state.profile);
  // welcomeInstruments: nur anbieten, wenn eines davon gewählt ist
  const offered = getAvailableLearningPaths().filter(path =>
    !path.welcomeInstruments || path === active || path.welcomeInstruments.some(name => played.includes(name)));
  const getScore = (path) => {
    const fit = WELCOME_PATH_FIT[path.id];
    if (!fit) return 0;
    return 2 * fit.focuses.filter(key => focuses.includes(key)).length + (fit.instruments.some(name => played.includes(name)) ? 1 : 0);
  };
  const fitting = offered.filter(path => getScore(path) > 0).sort((a, b) => getScore(b) - getScore(a));
  const best = (fitting.length ? fitting : offered).slice(0, WELCOME_PATH_LIMIT);
  const suggested = !active || best.includes(active) ? best : [...best.slice(0, WELCOME_PATH_LIMIT - 1), active];
  return { suggested, all: [...best, ...offered.filter(path => !best.includes(path))] };
}

/**
 * Willkommens-Assistent, Schritt „Wie möchtest du anfangen?“: optional gleich einen Lernpfad wählen.
 * Einfachauswahl zum An-/Abwählen; nutzt dieselbe Speicherung wie die Pfad-Seite (kein Toast).
 */
function renderWelcomePathChoices({ showAll = false } = {}) {
  const listEl = document.getElementById("welcomePathList");
  if (!listEl) return;
  const activeId = getActiveLearningPath()?.id || "";
  const { suggested, all } = getWelcomePathOffer();
  listEl.innerHTML = (showAll ? all : suggested).map((path) => {
    const isActive = path.id === activeId;
    const meta = tf("{n} Etappen · ca. {w} Wochen", "{n} stages · about {w} weeks", { n: path.stages.length, w: path.weeks });
    return `
      <button type="button" class="welcome-choice-card welcome-path-card${isActive ? " active" : ""}" data-welcome-path="${escapeHtml(path.id)}" aria-pressed="${isActive}">
        <span class="welcome-path-icon tile-${escapeHtml(path.accent)}" aria-hidden="true">${LEARNING_PATH_ICONS[path.icon] || LEARNING_PATH_ICONS.route}</span>
        <span class="welcome-path-text">
          <strong>${escapeHtml(path.title())}</strong>
          <span>${escapeHtml(path.desc())}</span>
          <span class="welcome-path-meta">${escapeHtml(meta)}</span>
        </span>
      </button>`;
  }).join("");
  listEl.querySelectorAll("[data-welcome-path]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.welcomePath;
      const current = getActiveLearningPath()?.id || "";
      setActiveLearningPathId(current === id ? "" : id);
      renderWelcomePathChoices({ showAll });
    });
  });
  const moreBtn = document.getElementById("welcomePathMoreBtn");
  if (!moreBtn) return;
  moreBtn.classList.toggle("hidden", all.length <= suggested.length);
  moreBtn.textContent = showAll ? tr("Weniger anzeigen", "Show less") : tr("Weitere Lernpfade ansehen", "See more learning paths");
}

function buildLearningPathProgressBar(pct, label) {
  return `<span class="lp-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${escapeHtml(label)}"><span style="width:${pct}%"></span></span>`;
}

function openLearningPathsOverview() {
  switchView("paths");
}

function openLearningPathDetail(pathId, { focusStageIdx } = {}) {
  if (!getLearningPathById(pathId)) return;
  clearPathCheckResult();
  state.learningPathViewId = pathId;
  if (state.currentView === "path-detail") {
    renderLearningPathDetailView();
  } else {
    switchView("path-detail");
  }
  if (Number.isInteger(focusStageIdx)) {
    const stage = document.querySelector(`#pathDetailContent [data-lp-stage="${focusStageIdx}"]`);
    if (stage) {
      stage.classList.add("is-shared");
      stage.querySelector("h3")?.focus({ preventScroll: true });
      stage.scrollIntoView({ block: "start", behavior: getScrollBehavior() });
    }
  }
}

function renderLearningPathsView() {
  const container = document.getElementById("pathsContent");
  if (!container) return;
  const active = getActiveLearningPath();
  const paths = getAvailableLearningPaths();
  const activeLabel = escapeHtml(tr("Aktiv", "Active"));
  const rows = paths.map(path => {
    const progress = getLearningPathProgress(path);
    let trail = "";
    let srState = "";
    if (progress.complete) {
      trail = `<span class="node-progress-mark is-mastered" aria-hidden="true">${NODE_MASTERED_CHECK_SVG}</span>`;
      srState = tr("Geschafft", "Complete");
    } else if (active?.id === path.id) {
      trail = `<span class="node-next-badge">${activeLabel}</span>`;
      srState = `${tr("Aktiv", "Active")}, ${formatLearningPathStepsLine(progress)}`;
    } else if (progress.done > 0) {
      trail = `<span class="lp-count-chip">${progress.done}/${progress.total}</span>`;
      srState = formatLearningPathStepsLine(progress);
    }
    const meta = tf("{n} Etappen · ca. {w} Wochen", "{n} stages · about {w} weeks", { n: path.stages.length, w: path.weeks });
    return `
      <button type="button" class="subpage-node-btn lp-path-row" data-lp-open="${escapeHtml(path.id)}">
        ${buildLearningPathTile(path)}
        <span class="node-title">${escapeHtml(path.title())}</span>
        <span class="node-sub">${escapeHtml(path.desc())}<span class="lp-path-meta">${escapeHtml(meta)}</span></span>
        <span class="lp-row-trail-src" data-trail="1">${trail}${srState ? `<span class="visually-hidden">, ${escapeHtml(srState)}</span>` : ""}</span>
      </button>`;
  }).join("");

  container.innerHTML = `
    <div class="subpage-section">
      <p class="subpage-section-desc lp-intro">${escapeHtml(tr(
        "Ein Lernpfad führt dich in Etappen zu einem Ziel. Er nutzt die Übungen, die es schon gibt – dein Fortschritt zählt automatisch mit, auch der von früher.",
        "A learning path guides you towards a goal in stages. It uses the exercises you already know – your progress counts automatically, including what you’ve done before."
      ))}</p>
      <div class="subpage-nodes-grid">${rows}</div>
    </div>`;
  finishLearningPathRows(container);
  container.querySelectorAll("[data-lp-open]").forEach(btn => {
    btn.addEventListener("click", () => openLearningPathDetail(btn.dataset.lpOpen));
  });
}

/** Zeilen ins Listen-Layout der Stufen bringen und die Fortschritts-Zeichen rechts vor den Chevron setzen */
function finishLearningPathRows(container) {
  if (typeof enhanceCategoryLevelRows === "function") enhanceCategoryLevelRows(container);
  container.querySelectorAll(".subpage-node-btn").forEach(btn => {
    const src = btn.querySelector(".lp-row-trail-src");
    const trail = btn.querySelector(".node-row-trail");
    if (!src) return;
    if (trail) trail.append(...src.childNodes);
    src.remove();
  });
}

function renderLearningPathDetailView() {
  const container = document.getElementById("pathDetailContent");
  if (!container) return;
  const path = getLearningPathById(state.learningPathViewId) || getActiveLearningPath() || LEARNING_PATHS[0];
  state.learningPathViewId = path.id;
  const checkResult = getShownPathCheckResult();
  if (checkResult) {
    renderPathCheckResult(container, path, checkResult);
    return;
  }
  const progress = getLearningPathProgress(path);
  const isActive = getActiveLearningPath()?.id === path.id;
  const nextKey = progress.next ? getLearningPathStepKey(progress.next.step) : null;

  let ctaHtml = "";
  if (progress.complete) {
    const isInDailyRound = getLearningPathSteps(path).some(({ step }) => getExerciseModeSpec(step.mode)?.dailyRoundLevels);
    ctaHtml = `<p class="lp-done-note">${escapeHtml(isInDailyRound
      ? tr(
          "Geschafft! Alle Pflichtschritte sitzen. Sichere Stufen kommen zum Auffrischen in der Tagesrunde wieder.",
          "Done! All required steps are mastered. Mastered levels come back for a refresher in your daily round."
        )
      : tr("Geschafft! Alle Pflichtschritte sitzen.", "Done! All required steps are mastered."))}</p>`;
  } else {
    const nextTitle = getLearningPathStepNextTitle(progress.next.step);
    const label = isActive
      ? tf("Weiter: {step}", "Continue: {step}", { step: nextTitle })
      : (progress.done > 0
          ? tf("Pfad fortsetzen: {step}", "Resume path: {step}", { step: nextTitle })
          : tr("Pfad starten", "Start this path"));
    ctaHtml = `<button type="button" class="btn-primary-action lp-next-btn" data-lp-continue="${escapeHtml(path.id)}">▶ ${escapeHtml(label)}</button>`;
  }

  const nextLabel = escapeHtml(tr("Als Nächstes", "Up next"));
  const stagesHtml = path.stages.map((stage, stageIdx) => {
    const rows = progress.entries.filter(e => e.stageIdx === stageIdx).map(entry => {
      const key = getLearningPathStepKey(entry.step);
      const kind = entry.step.kind;
      const tileClass = kind === "exam" ? "circle-peach" : (kind === "article" ? "circle-lilac" : "circle-sage");
      let trail = "";
      let sr = "";
      if (entry.status === "done") {
        trail = `<span class="node-progress-mark is-mastered" aria-hidden="true">${NODE_MASTERED_CHECK_SVG}</span>`;
        // „Sitzt sicher“ nur, wenn die Stufe selbst geübt ist, nicht wenn eine höhere sie enthält
        sr = kind === "practice" && getPracticeNodeStatus(key) === "mastered" ? tr("Sitzt sicher", "Mastered") : tr("Erledigt", "Done");
      } else if (entry.status === "started" && kind === "practice") {
        const mastery = getNodeMasteryProgress(getPracticeNodeStats(key));
        trail = `<span class="node-progress-mark is-started" aria-hidden="true" style="--node-progress: ${mastery.pct}%" title="${escapeHtml(mastery.label)}"></span>`;
        sr = mastery.label;
      } else if (entry.status === "started" && kind === "exam") {
        const best = getCategoryBestExamPercent(entry.step.category, entry.step.preset);
        trail = `<span class="lp-count-chip">${escapeHtml(`${best} %`)}</span>`;
        sr = tf("Bestwert {n} %", "Best {n} %", { n: best });
      }
      if (key === nextKey) {
        trail += `<span class="node-next-badge">${nextLabel}</span>`;
      }
      const title = getLearningPathStepTitle(entry.step);
      const sub = getLearningPathStepSub(entry.step);
      const optionalLabel = entry.optional ? tr("Optional", "Optional") : "";
      const ariaLabel = optionalLabel ? [title, sub, optionalLabel, sr].filter(Boolean).join(" · ") : "";
      return `
        <button type="button" class="subpage-node-btn lp-step-row${entry.status === "done" ? " is-mastered" : ""}${key === nextKey ? " is-next" : ""}" data-lp-step="${escapeHtml(key)}"${ariaLabel ? ` aria-label="${escapeHtml(ariaLabel)}"` : ""}>
          <span class="node-circle ${tileClass} node-circle-icon" aria-hidden="true">${LEARNING_PATH_ICONS[kind]}</span>
          <span class="node-title">${escapeHtml(title)}</span>
          <span class="node-sub">${escapeHtml(sub)}${optionalLabel ? ` <span class="lp-optional-badge">${escapeHtml(optionalLabel)}</span>` : ""}</span>
          <span class="lp-row-trail-src">${trail}${sr ? `<span class="visually-hidden">, ${escapeHtml(sr)}</span>` : ""}</span>
        </button>`;
    }).join("");
    if (!rows) return "";
    const isCurrent = !progress.complete && stageIdx === progress.stageIdx;
    return `
      <div class="subpage-section lp-stage${isCurrent ? " is-current" : ""}" data-lp-stage="${stageIdx}">
        <div class="subpage-section-head-row lp-stage-heading">
          <h3 class="subpage-section-title" tabindex="-1">${escapeHtml(tf("Etappe {n} · {title}", "Stage {n} · {title}", { n: stageIdx + 1, title: stage.title() }))}</h3>
          <button type="button" class="icon-btn lp-share-btn" data-lp-share="${stageIdx + 1}" aria-label="${escapeHtml(tf("Etappe teilen: {title}", "Share stage: {title}", { title: stage.title() }))}">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
              <path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M19 19h2v2"/>
            </svg>
          </button>
        </div>
        ${path.id === "songs-by-ear" && stageIdx === 0 && typeof buildLearningPathHearingComparisonHtml === "function"
          ? buildLearningPathHearingComparisonHtml("majorMinor") : ""}
        ${path.id === "theory-ear-1" && stageIdx === 1 && typeof buildLearningPathHearingComparisonHtml === "function"
          ? buildLearningPathHearingComparisonHtml("minorMajorThird") : ""}
        <div class="subpage-nodes-grid">${rows}</div>
        ${buildPathCheckEntryHtml(path, stageIdx, progress)}
        ${path.id === "aural-skills" && stageIdx === 5 ? auralSelfComparisonHtml() : ""}
        ${MUSICAL_ENCORE_ENABLED && path.id === "songs-by-ear" && stageIdx === 0
          ? `<button type="button" class="btn-secondary-action lp-encore" data-encore-topic="majorMinor">${escapeHtml(getEncoreLabel("majorMinor"))}</button>` : ""}
        ${MUSICAL_ENCORE_ENABLED && path.id === "theory-ear-1" && stageIdx === 1
          ? `<button type="button" class="btn-secondary-action lp-encore" data-encore-topic="minorMajorThird">${escapeHtml(getEncoreLabel("minorMajorThird"))}</button>` : ""}
      </div>`;
  }).join("");

  const footerRows = [
    buildPathMarksRowHtml(),
    isActive ? `
      <button type="button" class="category-footer-row" data-lp-stop="1">
        <span class="category-footer-tile t-peach" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/></svg></span>
        <span class="category-type-body">
          <span class="category-type-title">${escapeHtml(tr("Pfad beenden", "End this path"))}</span>
          <span class="category-type-desc">${escapeHtml(tr("Dein Fortschritt bleibt erhalten.", "Your progress is kept."))}</span>
        </span>
        ${CATEGORY_CHEVRON_SVG}
      </button>` : "",
    `
      <button type="button" class="category-footer-row" data-lp-overview="1">
        <span class="category-footer-tile t-lilac" aria-hidden="true">${LEARNING_PATH_ICONS.route}</span>
        <span class="category-type-body">
          <span class="category-type-title">${escapeHtml(tr("Alle Lernpfade", "All learning paths"))}</span>
        </span>
        ${CATEGORY_CHEVRON_SVG}
      </button>`
  ].join("");

  container.innerHTML = `
    <div class="subpage-section lp-hero">
      <p class="subpage-section-desc">${escapeHtml(path.desc())}</p>
      <div class="lp-hero-card">
        <div class="lp-hero-stats">
          <span class="lp-hero-stage">${escapeHtml(formatLearningPathStageLine(progress))}</span>
          <span class="lp-hero-steps">${escapeHtml(formatLearningPathStepsLine(progress))}</span>
        </div>
        ${buildLearningPathProgressBar(progress.pct, formatLearningPathStepsLine(progress))}
        ${progress.optionalTotal > 0 ? `<p class="lp-optional-summary">${escapeHtml(tf(
          "{done} von {total} optionalen Schritten", "{done} of {total} optional steps",
          { done: progress.optionalDone, total: progress.optionalTotal }
        ))}</p>` : ""}
        ${ctaHtml}
      </div>
    </div>
    ${hasLearningPathTabInstrument(path) ? `<div class="notation-key-toolbar category-tonality-toolbar lp-tab-instrument">${renderTabInstrumentSwitchHtml()}</div>` : ""}
    ${stagesHtml}
    <div class="subpage-section">
      <div class="subpage-nodes-grid lp-footer-grid">${footerRows}</div>
    </div>`;

  finishLearningPathRows(container);
  bindTabInstrumentSwitch(container, renderLearningPathDetailView);
  container.querySelectorAll("[data-hc-topic]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (typeof openHearingComparisonFromEntry === "function") {
        openHearingComparisonFromEntry(e.currentTarget, e.currentTarget.dataset.hcTopic || "majorMinor");
      }
    });
  });
  container.querySelector("[data-aural-example]")?.addEventListener("click", playAuralSelfComparison);
  container.querySelectorAll(".lp-encore").forEach(btn => {
    btn.addEventListener("click", () => openMusicalEncore(true, btn.dataset.encoreTopic || "majorMinor"));
  });
  container.querySelector("[data-lp-continue]")?.addEventListener("click", (e) => {
    continueLearningPath(e.currentTarget.dataset.lpContinue);
  });
  container.querySelectorAll("[data-lp-share]").forEach(btn => {
    btn.addEventListener("click", () => openHomeworkShareForLearningPath(path.id, Number(btn.dataset.lpShare)));
  });
  container.querySelectorAll("[data-lp-step]").forEach(btn => {
    btn.addEventListener("click", () => launchLearningPathStep(path.id, btn.dataset.lpStep));
  });
  container.querySelectorAll("[data-lp-check]").forEach(btn => {
    btn.addEventListener("click", () => startPathCheck(path.id, Number(btn.dataset.lpCheck)));
  });
  container.querySelector("[data-lp-marks]")?.addEventListener("click", openPathMarks);
  container.querySelector("[data-lp-stop]")?.addEventListener("click", () => stopActiveLearningPath());
  container.querySelector("[data-lp-overview]")?.addEventListener("click", () => openLearningPathsOverview());
  state.updateHeaderSubtext();
}

/** Kopfzeile der Pfad-Seite */
function getLearningPathDetailHeader() {
  const path = getLearningPathById(state.learningPathViewId);
  if (!path) return { title: tr("Lernpfade", "Learning paths"), sub: "" };
  const progress = getLearningPathProgress(path);
  return {
    title: path.title(),
    sub: `${formatLearningPathStageLine(progress)} • ${formatLearningPathStepsLine(progress)}`
  };
}

// ---------- 7. STARTSEITE & KONTO ----------

function renderHomeLearningPathRow() {
  const row = document.getElementById("homePathRow");
  const entry = document.getElementById("homePathsEntry");
  const active = getActiveLearningPath();
  const hasPaths = getAvailableLearningPaths().length > 0;
  if (entry) entry.classList.toggle("hidden", Boolean(active) || !hasPaths || Boolean(state.exam?.active));
  if (!row) return;
  const visible = Boolean(active) && !state.exam?.active;
  row.classList.toggle("hidden", !visible);
  if (!visible) return;
  const progress = getLearningPathProgress(active);
  const sub = progress.complete
    ? tr("Geschafft! Lust auf einen neuen Pfad?", "Done! Fancy a new path?")
    : getHomePathStageText(progress);
  const titleEl = document.getElementById("homePathTitle");
  const subEl = document.getElementById("homePathSub");
  const barEl = document.getElementById("homePathBar");
  if (titleEl) titleEl.textContent = active.title();
  if (subEl) subEl.textContent = sub;
  if (barEl) barEl.style.width = `${progress.pct}%`;
  row.classList.toggle("is-complete", progress.complete);
  row.setAttribute("aria-label", `${tr("Lernpfad", "Learning path")}: ${active.title()} – ${sub} (${formatLearningPathStepsLine(progress)})`);
}

const LEARNING_PATH_CHEVRON_SVG = `<svg class="account-row-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;

function renderSpaceLearningPathSection() {
  const wrap = document.getElementById("spaceLearningPathWrap");
  const list = document.getElementById("spaceLearningPathList");
  if (!wrap || !list) return;
  const paths = getAvailableLearningPaths();
  wrap.classList.toggle("hidden", paths.length === 0);
  if (paths.length === 0) return;
  const active = getActiveLearningPath();
  const rows = [];
  if (active) {
    const progress = getLearningPathProgress(active);
    rows.push(`
      <button type="button" class="account-row account-row-link lp-account-row" data-lp-open="${escapeHtml(active.id)}">
        ${buildLearningPathTile(active, "account")}
        <span class="account-row-text">
          <span class="account-row-title">${escapeHtml(active.title())}</span>
          <span class="account-row-sub">${escapeHtml(`${formatLearningPathStageLine(progress)} · ${formatLearningPathStepsLine(progress)}`)}</span>
          <span class="ach-next-bar" aria-hidden="true"><span style="width:${progress.pct}%"></span></span>
        </span>
        ${LEARNING_PATH_CHEVRON_SVG}
      </button>`);
  }
  paths.filter(p => p.id !== active?.id && getLearningPathProgress(p).complete).forEach(path => {
    rows.push(`
      <button type="button" class="account-row account-row-link lp-account-row" data-lp-open="${escapeHtml(path.id)}">
        ${buildLearningPathTile(path, "account")}
        <span class="account-row-text">
          <span class="account-row-title">${escapeHtml(path.title())}</span>
          <span class="account-row-sub">${escapeHtml(tr("Geschafft", "Complete"))} ✓</span>
        </span>
        ${LEARNING_PATH_CHEVRON_SVG}
      </button>`);
  });
  rows.push(`
    <button type="button" class="account-row account-row-link" data-lp-overview="1">
      <span class="account-row-tile tile-lilac" aria-hidden="true">${LEARNING_PATH_ICONS.route}</span>
      <span class="account-row-text">
        <span class="account-row-title">${escapeHtml(active ? tr("Alle Lernpfade", "All learning paths") : tr("Lernpfad wählen", "Choose a learning path"))}</span>
        ${active ? "" : `<span class="account-row-sub">${escapeHtml(tr("Geführte Wege zu einem Ziel – in Etappen.", "Guided routes to a goal – in stages."))}</span>`}
      </span>
      ${LEARNING_PATH_CHEVRON_SVG}
    </button>`);
  list.innerHTML = rows.join("");
  list.querySelectorAll("[data-lp-open]").forEach(btn => {
    btn.addEventListener("click", () => openLearningPathDetail(btn.dataset.lpOpen));
  });
  list.querySelector("[data-lp-overview]")?.addEventListener("click", () => openLearningPathsOverview());
}

/** Alle Stellen neu zeichnen, die den Pfad-Stand zeigen */
function refreshLearningPathSurfaces() {
  renderHomeLearningPathRow();
  state.updateQuickStartLabel();
  renderSpaceLearningPathSection();
  if (state.currentView === "paths") renderLearningPathsView();
  else if (state.currentView === "path-detail") renderLearningPathDetailView();
}

function initLearningPaths() {
  whenExerciseScriptsReady(() => initPathMarks());
  document.getElementById("pathDayEndHome")?.addEventListener("click", () => choosePathDayEnd("home"));
  document.getElementById("pathDayEndListen")?.addEventListener("click", () => choosePathDayEnd("listen"));
  document.getElementById("pathDayEndPath")?.addEventListener("click", () => choosePathDayEnd("path-detail"));
  document.getElementById("pathDayEndContinue")?.addEventListener("click", () => choosePathDayEnd("continue"));
  document.getElementById("homePathRow")?.addEventListener("click", () => {
    const active = getActiveLearningPath();
    if (active) openLearningPathDetail(active.id);
    else openLearningPathsOverview();
  });
  document.getElementById("homePathsEntryBtn")?.addEventListener("click", () => openLearningPathsOverview());
  renderHomeLearningPathRow();
}
