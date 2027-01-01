// Lauscher • Wissen – copy/arranging
"use strict";

registerData("ARRANGING_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "1. Was ist Arrangieren?",
    "en": "1. What Is Arranging?"
  }),
  sec1Chip: text({
    "de": "Skizze → Gesamtwerk",
    "en": "Sketch → Full Score"
  }),
  sec1Title: text({
    "de": "Ein Lied, viele Gewänder",
    "en": "One Song, Many Outfits"
  }),
  sec1Lead: text({
    "de": "Die <strong>Komposition</strong> liefert Melodie, Akkorde und Text. Das <strong>Arrangement</strong> entscheidet: <em>Wer spielt wann was, in welcher Oktave, mit welchem Rhythmus, wie laut und in welcher Klangfarbe?</em> Melodie und Akkorde sind in allen vier Beispielen gleich:",
    "en": "The <strong>composition</strong> provides melody, chords and lyrics. The <strong>arrangement</strong> decides: <em>who plays what, when, in which octave, with which rhythm, how loud and in which tone color?</em> Melody and chords are the same in all four examples:"
  }),
  styleAria: text({
    "de": "Arrangement",
    "en": "Arrangement"
  }),
  styleOptions: {
    ballad: text({ "de": "Ballade", "en": "Ballad" }),
    funk: text({ "de": "Funk", "en": "Funk" }),
    choir: text({ "de": "Chorsatz", "en": "Choir" }),
    orchestra: text({ "de": "Orchester", "en": "Orchestra" })
  },
  parts: {
    voice: text({ "de": "Gesang", "en": "Vocals" }),
    piano: text({ "de": "Klavier", "en": "Piano" }),
    guitar: text({ "de": "Gitarre", "en": "Guitar" }),
    brass: text({ "de": "Bläser", "en": "Brass" }),
    bass: text({ "de": "Bass", "en": "Bass" }),
    drums: text({ "de": "Schlagzeug", "en": "Drums" }),
    strings: text({ "de": "Streicher", "en": "Strings" }),
    soprano: text({ "de": "Sopran", "en": "Soprano" }),
    alto: text({ "de": "Alt", "en": "Alto" }),
    tenor: text({ "de": "Tenor", "en": "Tenor" }),
    choirBass: text({ "de": "Bass", "en": "Bass" }),
    violins: text({ "de": "Violinen", "en": "Violins" }),
    lowStrings: text({ "de": "Celli und Kontrabässe", "en": "Cellos and double basses" }),
    timpani: text({ "de": "Pauken", "en": "Timpani" })
  },
  styleStage: text({
    "de": "Zeitraster mit den Spuren {parts}. Die Melodie ist in jedem Arrangement dieselbe",
    "en": "Time grid with the tracks {parts}. The melody is the same in every arrangement"
  }),
  styleCaptions: {
    ballad: text({
      "de": "Nur Stimme und ein ruhig gebrochenes Klavier: <strong>nah und zerbrechlich</strong>. Eine gezupfte Gitarre wirkt ähnlich.",
      "en": "Just a voice and calm broken chords on the piano: <strong>close and fragile</strong>. A fingerpicked guitar works in a similar way."
    }),
    funk: text({
      "de": "Kurze Noten, viel Luft dazwischen. Die Bläser setzen knappe Akzente (<em>Brass Stabs</em>): <strong>treibend, mit Punch</strong>.",
      "en": "Short notes with plenty of air in between. The horns add tight accents (<em>brass stabs</em>): <strong>driving and punchy</strong>."
    }),
    choir: text({
      "de": "Vier Stimmen ohne Instrumente. Der Sopran trägt die Melodie, Alt und Tenor füllen die Mitte, der Bass singt die Grundtöne.",
      "en": "Four voices without instruments. The soprano carries the melody, alto and tenor fill the middle, the bass sings the roots."
    }),
    orchestra: text({
      "de": "Liegende Streicher schaffen <strong>Weite</strong>, das Blech trägt die Harmonie, die Pauken markieren Anfang und Schluss.",
      "en": "Sustained strings create <strong>width</strong>, the brass carries the harmony, the timpani mark beginning and end."
    })
  },
  sec1After: text({
    "de": "Arrangieren heißt auch <strong>maßschneidern</strong>: für Schulband, Streichquartett, Chor, Big Band, Orchester oder Sologitarre, passend zu Tonumfang und Stärken der Mitspielenden.",
    "en": "Arranging also means <strong>tailoring</strong>: for school band, string quartet, choir, big band, orchestra or solo guitar, matched to the ranges and strengths of the players."
  }),

  sec2Tag: text({
    "de": "2. Form & Spannungsbogen",
    "en": "2. Form & Dramatic Arc"
  }),
  sec2Chip: text({
    "de": "Schichten auf- und abbauen",
    "en": "Adding and Removing Layers"
  }),
  sec2Title: text({
    "de": "Warum nicht immer alle spielen",
    "en": "Why Not Everyone Plays All the Time"
  }),
  sec2Lead: text({
    "de": "Spielen alle von Anfang bis Ende durch, hat sich das Ohr bald satt gehört. Gute Arrangements legen Schichten an und nehmen sie wieder weg (<em>„Zwiebel-Prinzip“</em>). Dann können auch Strophe 2 und der letzte Refrain noch überraschen.",
    "en": "If everyone plays from start to finish, the ear soon has enough. Good arrangements add layers and take them away again. That way verse 2 and the last chorus can still surprise."
  }),
  formAria: text({
    "de": "Verlauf des Songs",
    "en": "Course of the song"
  }),
  formFlat: text({ "de": "Alle durchgehend", "en": "Everyone, always" }),
  formArc: text({ "de": "Mit Schichten", "en": "With layers" }),
  formSections: [
    text({ "de": "Intro", "en": "Intro" }),
    text({ "de": "Strophe", "en": "Verse" }),
    text({ "de": "Refrain", "en": "Chorus" }),
    text({ "de": "Strophe", "en": "Verse" }),
    text({ "de": "Refrain", "en": "Chorus" }),
    text({ "de": "Bridge", "en": "Bridge" }),
    text({ "de": "Refrain", "en": "Chorus" })
  ],
  formStage: text({
    "de": "Songverlauf mit sechs Spuren. Gleichzeitig spielen: {counts}",
    "en": "Course of the song with six tracks. Playing at the same time: {counts}"
  }),
  formCaptionFlat: text({
    "de": "Jeder Teil ist gleich dicht. Ohne die Beschriftung wäre der Refrain kaum zu erkennen.",
    "en": "Every section is equally dense. Without the labels you could hardly spot the chorus."
  }),
  formCaptionArc: text({
    "de": "Das Intro beginnt klein, der Refrain wächst. In der zweiten Strophe bleiben nur Gesang, Bass und Schlagzeug. Nach der stillen Bridge wirkt der letzte Refrain am größten.",
    "en": "The intro starts small and the chorus grows. Verse 2 keeps only vocals, bass and drums. After the quiet bridge the last chorus feels biggest."
  }),
  sec2After: text({
    "de": "Für den „Klebstoff“ zwischen den Teilen sorgen Auftakte, Drum-Fills, Bass-Aufgänge, Steigerungen (<em>Crescendo, Swells</em>) und plötzliche Stopps (<em>Breaks</em>). Viele Songs schieben vor den Refrain noch einen <em>Pre-Chorus</em>, der Spannung aufbaut.",
    "en": "The “glue” between sections comes from pickup notes, drum fills, bass walk-ups, build-ups (<em>crescendos, swells</em>) and sudden stops (<em>breaks</em>). Many songs add a <em>pre-chorus</em> before the chorus to build tension."
  }),

  sec3Tag: text({
    "de": "3. Das 4-Schichten-Modell",
    "en": "3. The 4-Layer Framework"
  }),
  sec3Chip: text({
    "de": "Rollenverteilung",
    "en": "Musical Roles"
  }),
  sec3Title: text({
    "de": "Vier Aufgaben, klar verteilt",
    "en": "Four Jobs, Clearly Assigned"
  }),
  sec3Lead: text({
    "de": "Bewusst verfolgen wir höchstens <strong>2 bis 3 Ebenen</strong> gleichzeitig. Darum verteilen Pop-Produktion, Jazz-Combo und Orchester ihre Instrumente meist auf vier Aufgaben. Baue sie nacheinander auf:",
    "en": "We can consciously follow at most <strong>2 to 3 layers</strong> at once. That is why pop productions, jazz combos and orchestras usually divide their instruments into four jobs. Build them up one by one:"
  }),
  layerAria: text({
    "de": "Schicht",
    "en": "Layer"
  }),
  layerOptions: [
    text({ "de": "1 Lead", "en": "1 Lead" }),
    text({ "de": "2 Fundament", "en": "2 Foundation" }),
    text({ "de": "3 Polster", "en": "3 Pad" }),
    text({ "de": "4 Fill", "en": "4 Fill" })
  ],
  layerLanes: {
    fill: text({ "de": "Fill (Klavier)", "en": "Fill (piano)" }),
    lead: text({ "de": "Lead (Gesang)", "en": "Lead (vocals)" }),
    pad: text({ "de": "Polster (Streicher)", "en": "Pad (strings)" }),
    bass: text({ "de": "Fundament (Bass)", "en": "Foundation (bass)" }),
    drums: text({ "de": "Fundament (Schlagzeug)", "en": "Foundation (drums)" })
  },
  layerStage: text({
    "de": "Zwei Takte, es klingen: {parts}",
    "en": "Two bars, sounding: {parts}"
  }),
  layerCaptions: [
    text({
      "de": "<strong>Lead, der Vordergrund.</strong> Gesang oder Soloinstrument trägt Melodie und Gefühl. Alles andere dient dieser Linie.",
      "en": "<strong>Lead, the foreground.</strong> Vocals or a solo instrument carry melody and emotion. Everything else serves this line."
    }),
    text({
      "de": "<strong>Fundament.</strong> Bass und Schlagzeug geben Boden und Groove. Der tiefste Ton bestimmt mit, wie wir den ganzen Akkord darüber hören. Den Bass übernimmt je nach Besetzung auch Kontrabass, Tuba oder die linke Klavierhand.",
      "en": "<strong>Foundation.</strong> Bass and drums provide floor and groove. The lowest note shapes how we hear the whole chord above it. Depending on the band, the bass job goes to double bass, tuba or the pianist’s left hand."
    }),
    text({
      "de": "<strong>Harmonie-Polster.</strong> Streicher, Chor, Orgel oder Synth-Pads füllen die Mittellage mit Wärme. Rhythmisch gespielte Akkorde von Gitarre oder Klavier heißen <em>Comping</em>.",
      "en": "<strong>Harmonic pad.</strong> Strings, choir, organ or synth pads fill the middle range with warmth. Chords played rhythmically on guitar or piano are called <em>comping</em>."
    }),
    text({
      "de": "<strong>Gegenmelodie, Fills und „Ear Candy“.</strong> Kleine Antworten oder hohe Glanzpunkte. Sie sitzen fast immer dort, wo der Lead Luft holt.",
      "en": "<strong>Countermelody, fills and “ear candy”.</strong> Small answers or high sparkles. They almost always sit where the lead takes a breath."
    })
  ],

  sec4Tag: text({
    "de": "4. Register & Voicings",
    "en": "4. Register & Voicings"
  }),
  sec4Chip: text({
    "de": "Klarheit statt Matsch",
    "en": "Clarity vs. Mud"
  }),
  sec4Title: text({
    "de": "Unten weit, oben eng",
    "en": "Wide Down Low, Close Up High"
  }),
  sec4Lead: text({
    "de": "Liegen zwei Töne zu dicht beieinander, trennt das Ohr sie nicht mehr sauber: Sie fallen in dieselbe <strong>Frequenzgruppe</strong>. In der Tiefe ist diese Zone viel breiter als in der Höhe.",
    "en": "When two notes sit too close together, the ear no longer separates them cleanly: they fall into the same <strong>critical band</strong>. Down low this zone is much wider than up high."
  }),
  registerAria: text({
    "de": "Akkord",
    "en": "Chord"
  }),
  registerMuddy: text({ "de": "Eng im Bass", "en": "Tight in the bass" }),
  registerOpen: text({ "de": "Unten weit", "en": "Wide down low" }),
  registerStage: text({
    "de": "Töne {notes} mit der Breite ihrer Frequenzgruppe. Zu dicht liegen {n} Nachbarpaare",
    "en": "Notes {notes} with the width of their critical band. Neighboring pairs that are too close: {n}"
  }),
  registerLow: text({ "de": "tief", "en": "low" }),
  registerHigh: text({ "de": "hoch", "en": "high" }),
  registerCaptionMuddy: text({
    "de": "Jeder Streifen zeigt, wie weit ein Ton in seine Umgebung hineinreicht. Terzen im Bass liegen mitten in der Zone ihres Nachbarn: Der Akkord klingt <strong>trüb und dröhnt</strong> (<em>Low-Interval-Limit</em>).",
    "en": "Each strip shows how far a note reaches into its surroundings. Thirds in the bass sit right inside their neighbor’s zone: the chord sounds <strong>dull and boomy</strong> (<em>low-interval limit</em>)."
  }),
  registerCaptionOpen: text({
    "de": "Unterhalb von {c} gehören nur Grundton, Oktave und Quinte. Terz, Septime und Farbtöne (9, 11, 13) kommen in die Mitte und Höhe: Der Akkord klingt <strong>klar</strong>.",
    "en": "Below {c} use only root, octave and fifth. Third, seventh and color tones (9, 11, 13) go into the middle and high range: the chord sounds <strong>clear</strong>."
  }),
  dropTitle: text({
    "de": "Enge und weite Lage: Drop-2",
    "en": "Close and open voicing: drop 2"
  }),
  dropAria: text({
    "de": "Lage",
    "en": "Voicing"
  }),
  dropClose: text({ "de": "Enge Lage", "en": "Close voicing" }),
  dropOpen: text({ "de": "Drop-2", "en": "Drop 2" }),
  dropCaptionClose: text({
    "de": "Alle vier Töne von Cmaj7 liegen innerhalb einer Oktave: kompakt und dicht.",
    "en": "All four notes of Cmaj7 lie within one octave: compact and dense."
  }),
  dropCaptionOpen: text({
    "de": "Der zweithöchste Ton rutscht eine Oktave tiefer. Der Akkord öffnet sich, breit, warm und durchsichtig. Beliebt für Bläser, Streicher und Chor.",
    "en": "The second-highest note drops down an octave. The chord opens up, wide, warm and transparent. Popular for horns, strings and choir."
  }),
  sec4After: text({
    "de": "<strong>Der häufigste Anfängerfehler:</strong> Klavier, Gitarre und Streicher spielen volle Akkorde in derselben mittleren Oktave und verdecken die Stimme. Verteile sie auf verschiedene Lagen oder teile den Rhythmus auf: Die Streicher halten ganze Noten, die Gitarre setzt kurze Sechzehntel.",
    "en": "<strong>The most common beginner mistake:</strong> piano, guitar and strings all play full chords in the same middle octave and mask the voice. Spread them across different ranges or split the rhythm: the strings hold whole notes while the guitar adds short sixteenths."
  }),

  sec5Tag: text({
    "de": "5. Spannung & Dialog",
    "en": "5. Dynamics & Dialogue"
  }),
  sec5Chip: text({
    "de": "Call & Response • Drop",
    "en": "Call & Response • The Drop"
  }),
  sec5Title: text({
    "de": "Vier Mittel, die einen Song lebendig halten",
    "en": "Four Ways to Keep a Song Alive"
  }),
  dialogAria: text({
    "de": "Gestaltungsmittel",
    "en": "Technique"
  }),
  dialogOptions: {
    call: text({ "de": "Frage & Antwort", "en": "Call & response" }),
    counter: text({ "de": "Gegenbewegung", "en": "Contrary motion" }),
    drop: text({ "de": "Weglassen", "en": "Stripping back" }),
    wide: text({ "de": "Öffnen", "en": "Opening up" })
  },
  dialogLanes: {
    answer: text({ "de": "Antwort (Gitarre)", "en": "Response (guitar)" }),
    main: text({ "de": "Hauptmelodie", "en": "Main melody" }),
    counter: text({ "de": "Gegenstimme (Streicher)", "en": "Countermelody (strings)" }),
    span: text({ "de": "Alle Stimmen nach Tonhöhe", "en": "All parts by pitch" }),
    octave: text({ "de": "Oktave höher", "en": "Octave higher" })
  },
  dialogHeads: {
    band: text({ "de": "Alle", "en": "Full band" }),
    drop: text({ "de": "Drop", "en": "Drop" }),
    verse: text({ "de": "Strophe", "en": "Verse" }),
    chorus: text({ "de": "Refrain", "en": "Chorus" })
  },
  dialogStage: {
    call: text({
      "de": "Zwei Takte: Der Gesang singt je zwei Schläge, in seinen Pausen spielt die Gitarre",
      "en": "Two bars: the vocals sing for two beats at a time and the guitar plays in their rests"
    }),
    counter: text({
      "de": "Die Hauptmelodie steigt viermal, die Gegenstimme fällt gleichzeitig",
      "en": "The main melody rises in four steps while the countermelody falls"
    }),
    drop: text({
      "de": "Drei Takte: erst alle, dann nur Gesang und Bass, dann wieder alle",
      "en": "Three bars: first everyone, then only vocals and bass, then everyone again"
    }),
    wide: text({
      "de": "Im Refrain liegt der Bass eine Oktave tiefer und eine zusätzliche Stimme eine Oktave höher",
      "en": "In the chorus the bass is an octave lower and an extra part is an octave higher"
    })
  },
  dialogCaptions: {
    call: text({
      "de": "<strong>Call & Response:</strong> Hat der Gesang zwei Schläge Pause, antwortet genau dort ein kleines Motiv. Die Instrumente führen ein Gespräch, statt gegeneinander anzuspielen.",
      "en": "<strong>Call & response:</strong> When the vocals rest for two beats, a short motif answers right there. The instruments hold a conversation instead of competing."
    }),
    counter: text({
      "de": "<strong>Gegenmelodie:</strong> Steigt die Hauptmelodie, sinkt die zweite Stimme. Oder sie hält ruhige Töne, während die Melodie springt. So bleiben beide hörbar.",
      "en": "<strong>Countermelody:</strong> When the main melody rises, the second part falls. Or it holds calm notes while the melody leaps. Both stay audible."
    }),
    drop: text({
      "de": "<strong>Kraft durch Weglassen:</strong> Bleiben vor dem letzten Refrain oder zu Beginn von Strophe 2 plötzlich nur Bass und Gesang übrig, wirkt der nächste volle Einsatz umso stärker.",
      "en": "<strong>Power through subtraction:</strong> If suddenly only bass and vocals remain before the last chorus or at the start of verse 2, the next full entry hits all the harder."
    }),
    wide: text({
      "de": "<strong>Register öffnen:</strong> Im Refrain geht der Bass eine Oktave tiefer, oben kommt eine Oktavstimme oder ein helles Becken dazu. Der Klang wird in beide Richtungen weiter.",
      "en": "<strong>Opening the register:</strong> In the chorus the bass goes down an octave, and a high octave part or bright cymbal joins on top. The sound widens in both directions."
    })
  },

  sec6Tag: text({
    "de": "6. Reharmonisation & Praxis-Check",
    "en": "6. Reharmonization & Checklist"
  }),
  sec6Chip: text({
    "de": "Neues Licht auf gleiche Töne",
    "en": "New Light on Same Notes"
  }),
  sec6Title: text({
    "de": "Dieselbe Melodie, neue Akkorde",
    "en": "Same Melody, New Chords"
  }),
  sec6Lead: text({
    "de": "Bei der <strong>Reharmonisation</strong> bleibt die Melodie Ton für Ton gleich, nur die Akkorde darunter wechseln. Damit ändert sich die Aufgabe jedes Melodietons:",
    "en": "In <strong>reharmonization</strong> the melody stays the same note for note and only the chords underneath change. This changes the job of every melody note:"
  }),
  reharmAria: text({
    "de": "Akkorde unter der Melodie",
    "en": "Chords under the melody"
  }),
  reharmPlain: text({ "de": "Schlicht", "en": "Plain" }),
  reharmNew: text({ "de": "Reharmonisiert", "en": "Reharmonized" }),
  reharmMelody: text({ "de": "Melodie", "en": "Melody" }),
  reharmChords: text({ "de": "Akkorde", "en": "Chords" }),
  reharmStage: text({
    "de": "Melodietöne und ihre Aufgabe im Akkord: {steps}",
    "en": "Melody notes and their job in the chord: {steps}"
  }),
  reharmStep: text({
    "de": "{note} ist {degree} von {chord}",
    "en": "{note} is {degree} of {chord}"
  }),
  reharmCaptionPlain: text({
    "de": "Jeder Melodieton ist Terz, Quinte oder Grundton eines einfachen Dreiklangs (<span dir=\"ltr\">I–V–I</span>): klar und vertraut.",
    "en": "Every melody note is the third, fifth or root of a simple triad (<span dir=\"ltr\">I–V–I</span>): clear and familiar."
  }),
  reharmCaptionNew: text({
    "de": "Jetzt ist {first} die große Septime eines warmen Fmaj7 (<span dir=\"ltr\">IVmaj7</span>), {second} die Sexte eines wehmütigen Fm6 (<span dir=\"ltr\">iv6</span>) und {third} die Mollterz von Am9 (<span dir=\"ltr\">vi9</span>).",
    "en": "Now {first} is the major seventh of a warm Fmaj7 (<span dir=\"ltr\">IVmaj7</span>), {second} the sixth of a wistful Fm6 (<span dir=\"ltr\">iv6</span>) and {third} the minor third of Am9 (<span dir=\"ltr\">vi9</span>)."
  }),
  checkTitle: text({
    "de": "Fünf Fragen an dein Arrangement",
    "en": "Five Questions for Your Arrangement"
  }),
  checks: [
    text({
      "de": "<strong>Wer hat gerade das Wort?</strong> Höchstens ein Element steht im Rampenlicht.",
      "en": "<strong>Who has the floor right now?</strong> At most one element is in the spotlight."
    }),
    text({
      "de": "<strong>Wo wird geatmet?</strong> Fills und Gegenmelodien gehören in die Pausen der Hauptmelodie.",
      "en": "<strong>Where are the breaths?</strong> Fills and countermelodies belong in the rests of the main melody."
    }),
    text({
      "de": "<strong>Ist die Tiefe sauber?</strong> Unter {c} nur Grundton, Quinte und Oktave.",
      "en": "<strong>Is the low end clean?</strong> Below {c} only root, fifth and octave."
    }),
    text({
      "de": "<strong>Hört man den Refrain sofort?</strong> Nutze Kontraste in Lage, Rhythmus und Zahl der Instrumente.",
      "en": "<strong>Can you hear the chorus at once?</strong> Use contrasts in register, rhythm and number of instruments."
    }),
    text({
      "de": "<strong>Fehlt etwas ohne diese Spur?</strong> Schalte sie stumm. Vermisst du nichts, gib ihr eine klare Aufgabe oder lass sie weg.",
      "en": "<strong>Would you miss this track?</strong> Mute it. If you don’t, give it a clear job or leave it out."
    })
  ],
  sec6JumpEnsembles: text({
    "de": "Zu Orchester & Bands →",
    "en": "To Ensembles & Orchestras →"
  }),
  sec6JumpCadences: text({
    "de": "Zu Kadenzen & Harmonien →",
    "en": "To Cadences & Harmony →"
  }),
  sec6JumpPhysics: text({
    "de": "Zu Physik & Obertönen →",
    "en": "To Physics & Overtones →"
  })
});
