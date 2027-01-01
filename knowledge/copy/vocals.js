// Lauscher • Wissen – copy/vocals
"use strict";

registerData("VOCALS_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "Menschliche Stimme",
    "en": "The Human Voice"
  }),
  sec1Chip: text({
    "de": "Das erste Instrument",
    "en": "The First Instrument"
  }),
  sec1Title: text({
    "de": "Wie funktioniert die menschliche Stimme?",
    "en": "How the Human Voice Produces Sound"
  }),
  sec1Lead: text({
    "de": "Drei Systeme arbeiten zusammen: Die Lunge liefert Luft, die Stimmlippen machen daraus Ton, der Vokaltrakt formt den Klang. Anders als bei Gitarre oder Flöte ist das „Gehäuse“ beweglich. Tonhöhe, Lautstärke, Obertöne und Sprachlaute ändern sich innerhalb von Millisekunden.",
    "en": "Three systems work together: the lungs supply air, the vocal folds turn it into tone, and the vocal tract shapes the sound. Unlike a guitar or flute, the “body” can move. Pitch, loudness, overtones and speech sounds change within milliseconds."
  }),
  pathAria: text({
    "de": "Teil der Stimme",
    "en": "Part of the voice"
  }),
  pathOptions: {
    breath: text({ "de": "Atem", "en": "Breath" }),
    folds: text({ "de": "Stimmlippen", "en": "Vocal folds" }),
    tract: text({ "de": "Vokaltrakt", "en": "Vocal tract" })
  },
  pathLabels: {
    nose: text({ "de": "Nasenraum", "en": "Nasal cavity" }),
    mouth: text({ "de": "Mundraum", "en": "Mouth" }),
    throat: text({ "de": "Rachen", "en": "Throat" }),
    larynx: text({ "de": "Kehlkopf", "en": "Larynx" }),
    lungs: text({ "de": "Lunge", "en": "Lungs" }),
    diaphragm: text({ "de": "Zwerchfell", "en": "Diaphragm" })
  },
  pathStage: text({
    "de": "Schnitt durch Kopf, Hals und Brustkorb, hervorgehoben: {part}",
    "en": "Cross-section of head, neck and chest, highlighted: {part}"
  }),
  pathCaptions: {
    breath: text({
      "de": "<strong>Der Motor.</strong> Beim Einatmen senkt sich das <em>Zwerchfell</em> (gestrichelt) und die Lunge wird weit. Beim Singen dosieren Bauch- und Zwischenrippenmuskeln den <em>subglottalen Luftdruck</em>, also den Druck unter den Stimmlippen. Das ist die „Atemstütze“. Der Hals bleibt dabei frei.",
      "en": "<strong>The power source.</strong> On the inhale the <em>diaphragm</em> drops (dashed line) and the lungs widen. While you sing, abdominal and intercostal muscles regulate the <em>subglottal air pressure</em>, the pressure below the vocal folds. That is “breath support”. The throat stays free."
    }),
    folds: text({
      "de": "<strong>Der Tonerzeuger.</strong> Im Kehlkopf liegen zwei gespannte <em>Stimmlippen</em>. Der Luftdruck drückt sie auf, ihre Spannkraft und der <em>Bernoulli-Effekt</em> schließen sie wieder, 100- bis 1000-mal pro Sekunde. Das ergibt ein Rohsignal mit vielen Obertönen.",
      "en": "<strong>The vibrator.</strong> Two stretched <em>vocal folds</em> sit inside the larynx. Air pressure pushes them open, their elasticity and the <em>Bernoulli effect</em> close them again, 100 to 1,000 times per second. The result is a raw signal rich in overtones."
    }),
    tract: text({
      "de": "<strong>Der Resonator.</strong> Rachen, Mund- und Nasenraum filtern das Rohsignal. Zunge, Kiefer, Lippen und Gaumensegel verändern diesen Raum und damit die <em>Formanten</em>, seine Resonanzgipfel. Was das bewirkt, zeigt das nächste Bild.",
      "en": "<strong>The resonator.</strong> Throat, mouth and nasal cavity filter the raw signal. Tongue, jaw, lips and soft palate reshape this space and with it the <em>formants</em>, its resonance peaks. The next picture shows what that does."
    })
  },
  vowelTitle: text({
    "de": "Vokale sind Filter",
    "en": "Vowels are filters"
  }),
  vowelAria: text({
    "de": "Vokal",
    "en": "Vowel"
  }),
  vowelRaw: text({
    "de": "Rohsignal",
    "en": "Raw signal"
  }),
  vowelNames: {
    u: text({ "de": "U", "en": "Ooh" }),
    o: text({ "de": "O", "en": "Oh" }),
    a: text({ "de": "A", "en": "Ah" }),
    e: text({ "de": "E", "en": "Eh" }),
    i: text({ "de": "I", "en": "Eee" })
  },
  vowelStageRaw: text({
    "de": "Obertöne des Rohsignals, nach oben gleichmäßig schwächer",
    "en": "Overtones of the raw signal, getting steadily weaker towards the top"
  }),
  vowelStage: text({
    "de": "Obertöne beim Vokal {vowel}, Formanten bei etwa {f1} und {f2} Hertz",
    "en": "Overtones of the vowel {vowel}, formants at about {f1} and {f2} hertz"
  }),
  vowelCaptionRaw: text({
    "de": "Jeder Balken ist ein Teilton. Ohne Vokaltrakt werden sie nach oben gleichmäßig schwächer. Tippe auf einen Vokal: <strong>Der gesungene Ton bleibt gleich</strong>, nur die Stärke der Teiltöne ändert sich.",
    "en": "Each bar is one partial. Without the vocal tract they simply get weaker towards the top. Tap a vowel: <strong>the sung note stays the same</strong>, only the strength of the partials changes."
  }),
  vowelCaptions: {
    u: text({
      "de": "Beide Formanten liegen tief, die hohen Teiltöne fehlen fast: <strong>dunkel</strong>.",
      "en": "Both formants sit low and the high partials almost vanish: <strong>dark</strong>."
    }),
    o: text({
      "de": "Etwas offener als U: Beide Formanten rücken ein Stück nach oben.",
      "en": "A little more open than “Ooh”: both formants move up a bit."
    }),
    a: text({
      "de": "Kiefer weit offen, der erste Formant liegt hoch. Die Mitte wird kräftig: <strong>offen und voll</strong>.",
      "en": "With the jaw wide open the first formant is high. The middle becomes strong: <strong>open and full</strong>."
    }),
    e: text({
      "de": "Die Zunge rückt nach vorn. Der zweite Formant springt nach oben und hellt den Klang auf.",
      "en": "The tongue moves forward. The second formant jumps up and brightens the sound."
    }),
    i: text({
      "de": "Zunge weit vorn und hoch: Der erste Formant liegt tief, der zweite sehr hoch. Das klingt <strong>hell</strong>.",
      "en": "Tongue far forward and high: the first formant is low, the second very high. That sounds <strong>bright</strong>."
    })
  },
  vowelNote: text({
    "de": "Berechneter Modellklang auf dem Ton A mit Richtwerten einer Männerstimme.",
    "en": "Calculated model sound on the note A, using typical values of a male voice."
  }),
  ringTitle: text({
    "de": "Der Sängerformant (um 3000 Hz)",
    "en": "The singer’s formant (around 3,000 Hz)"
  }),
  ringAria: text({
    "de": "Stimme vor dem Orchester",
    "en": "Voice in front of the orchestra"
  }),
  ringOff: text({ "de": "Ohne", "en": "Without" }),
  ringOn: text({ "de": "Mit Sängerformant", "en": "With singer’s formant" }),
  ringVoice: text({ "de": "Stimme", "en": "Voice" }),
  ringOrchestra: text({ "de": "Orchester", "en": "Orchestra" }),
  ringStageOff: text({
    "de": "Frequenzbild: Um 3000 Hertz liegt die Stimme unter dem Orchester",
    "en": "Frequency picture: around 3,000 hertz the voice lies below the orchestra"
  }),
  ringStageOn: text({
    "de": "Frequenzbild: Um 3000 Hertz ragt die Stimme über das Orchester hinaus",
    "en": "Frequency picture: around 3,000 hertz the voice rises above the orchestra"
  }),
  ringCaptionOff: text({
    "de": "Ein Orchester ist in den tiefen Frequenzen am lautesten und wird nach oben hin leiser. Eine gewöhnliche Stimme verschwindet darunter.",
    "en": "An orchestra is loudest at low frequencies and gets quieter towards the top. An ordinary voice disappears underneath."
  }),
  ringCaptionOn: text({
    "de": "Klassisch geschulte Stimmen weiten den tiefen Rachen und bündeln Energie bei 2,8 bis 3,2 kHz. Dort ist das Orchester schon leise. So ist eine Solostimme ohne Mikrofon neben 80 Instrumenten zu hören.",
    "en": "Classically trained voices widen the lower throat and focus energy at 2.8 to 3.2 kHz. The orchestra is already quiet there. That is how a solo voice carries over 80 instruments without a microphone."
  }),
  ringNote: text({
    "de": "Vereinfachte Kurven, keine Messung.",
    "en": "Simplified curves, not a measurement."
  }),
  btnChoir: text({
    "de": "▶ Echter Chorklang als Akkord",
    "en": "▶ Real choir, sung as a chord"
  }),

  sec2Tag: text({
    "de": "Register & Techniken",
    "en": "Registers & Techniques"
  }),
  sec2Chip: text({
    "de": "Klangfarben",
    "en": "Vocal Colors"
  }),
  sec2Title: text({
    "de": "Stimmregister & Gesangstechniken",
    "en": "Vocal Registers & Singing Techniques"
  }),
  sec2Lead: text({
    "de": "Wie dick und wie gespannt die Stimmlippen sind, bestimmt das <strong>Register</strong>: Schwingt ihre ganze Masse oder nur der feine Rand?",
    "en": "How thick and how tense the vocal folds are decides the <strong>register</strong>: does their whole mass vibrate or only the thin edge?"
  }),
  registerAria: text({
    "de": "Register",
    "en": "Register"
  }),
  registerOptions: {
    chest: text({ "de": "Bruststimme", "en": "Chest voice" }),
    head: text({ "de": "Kopfstimme", "en": "Head voice" }),
    mix: text({ "de": "Mischstimme", "en": "Mixed voice" }),
    belt: text({ "de": "Belting", "en": "Belting" })
  },
  registerLabels: {
    fold: text({ "de": "Stimmlippe", "en": "Vocal fold" }),
    air: text({ "de": "Luft", "en": "Air" }),
    low: text({ "de": "tief", "en": "low" }),
    high: text({ "de": "hoch", "en": "high" }),
    chest: text({ "de": "Brust (M1)", "en": "Chest (M1)" }),
    head: text({ "de": "Kopf (M2)", "en": "Head (M2)" }),
    passaggio: text({ "de": "Passaggio", "en": "Passaggio" })
  },
  registerStage: {
    chest: text({
      "de": "Querschnitt: dicke Stimmlippen, die ganze Masse schwingt. Lage: tief bis mittel",
      "en": "Cross-section: thick vocal folds, the whole mass vibrates. Range: low to middle"
    }),
    head: text({
      "de": "Querschnitt: dünne, lang gezogene Stimmlippen, nur der Rand schwingt. Lage: mittel bis hoch",
      "en": "Cross-section: thin, stretched vocal folds, only the edge vibrates. Range: middle to high"
    }),
    mix: text({
      "de": "Querschnitt: mittlere Dicke. Lage: am Übergang zwischen Brust und Kopf",
      "en": "Cross-section: medium thickness. Range: at the transition between chest and head"
    }),
    belt: text({
      "de": "Querschnitt: dicke Stimmlippen wie in der Bruststimme. Lage: über das Passaggio hinaus nach oben",
      "en": "Cross-section: thick vocal folds as in chest voice. Range: carried upward beyond the passaggio"
    })
  },
  registerCaptions: {
    chest: text({
      "de": "<strong>Modalregister, M1.</strong> Die ganze Masse schwingt: warm, geerdet und reich an Obertönen. So sprechen wir auch. Hier liegt die Kraft in tiefer und mittlerer Lage.",
      "en": "<strong>Modal register, M1.</strong> The whole mass vibrates: warm, grounded and rich in overtones. We also speak this way. This is the power base in low and middle range."
    }),
    head: text({
      "de": "<strong>Kopfstimme und Falsett, M2.</strong> Lang gezogen und dünn, vor allem die Ränder schwingen: leicht, schwebend, flötenähnlich. Bei Männern setzt es sich meist hörbar als <em>Falsett</em> ab, bei Frauen schließt es oft nahtlos als lyrische Kopfstimme an.",
      "en": "<strong>Head voice and falsetto, M2.</strong> Stretched and thin, mainly the edges vibrate: light, floating, flute-like. In men it usually stands apart audibly as <em>falsetto</em>, in women it often connects seamlessly as a lyrical head voice."
    }),
    mix: text({
      "de": "<strong>Mix, Voix mixte.</strong> Überbrückt das <em>Passaggio</em>, die Bruchstelle zwischen Brust- und Kopfregister. Ausgewogene Muskelspannung hält den Übergang stabil, die Stimme kippt nicht.",
      "en": "<strong>Mix, voix mixte.</strong> Bridges the <em>passaggio</em>, the break between chest and head register. Balanced muscle tension keeps the transition stable and the voice does not flip."
    }),
    belt: text({
      "de": "<strong>Pop, Musical, Gospel.</strong> Die Bruststimme behält auch weiter oben die Führung, mit starker Rumpfstütze und angepassten Vokalen: laut, direkt, präsent. Meist bis etwa d²–f² (Frauen) oder a¹–c² (Männer).",
      "en": "<strong>Pop, musical theater, gospel.</strong> Chest voice stays dominant higher up, with strong breath support and adjusted vowels: loud, direct, present. Usually up to about D5–F5 (women) or A4–C5 (men)."
    })
  },
  vibratoTitle: text({
    "de": "Vibrato",
    "en": "Vibrato"
  }),
  vibratoAria: text({
    "de": "Gehaltener Ton",
    "en": "Held note"
  }),
  vibratoOff: text({ "de": "Gerader Ton", "en": "Straight tone" }),
  vibratoOn: text({ "de": "Mit Vibrato", "en": "With vibrato" }),
  vibratoAxis: text({ "de": "Tonhöhe", "en": "Pitch" }),
  vibratoSecond: text({ "de": "1 Sekunde", "en": "1 second" }),
  vibratoStageOff: text({
    "de": "Tonhöhe über eine Sekunde: gerade Linie",
    "en": "Pitch over one second: a straight line"
  }),
  vibratoStageOn: text({
    "de": "Tonhöhe über eine Sekunde: sechs gleichmäßige Wellen",
    "en": "Pitch over one second: six even waves"
  }),
  vibratoCaption: text({
    "de": "Bei freier Kehle schwanken Tonhöhe und Lautstärke von selbst, etwa <strong>5- bis 7-mal pro Sekunde</strong>. Das gibt langen Tönen Wärme und hebt eine Stimme im Ensemble hervor.",
    "en": "With a relaxed throat, pitch and loudness waver on their own, about <strong>5 to 7 times per second</strong>. This adds warmth to long notes and lets a voice stand out in an ensemble."
  }),
  overtoneTitle: text({
    "de": "Obertongesang: zwei Töne aus einer Kehle",
    "en": "Overtone singing: two notes from one throat"
  }),
  overtoneAria: text({
    "de": "Verstärkter Teilton",
    "en": "Boosted partial"
  }),
  overtoneStage: text({
    "de": "Obertöne über dem Grundton {root}, der {n}. Teilton ({note}) ragt heraus",
    "en": "Overtones above the fundamental {root}, partial {n} ({note}) stands out"
  }),
  overtoneFundamental: text({ "de": "Grundton", "en": "Fundamental" }),
  overtoneCaption: text({
    "de": "Der Grundton {root} bleibt liegen. Der Mundraum bildet eine sehr schmale Resonanz und hebt einen einzelnen Teilton heraus, hier den {n}., ein {note}. Wandert die Resonanz, entsteht darüber eine zweite, pfeifende Melodie.",
    "en": "The fundamental {root} stays put. The mouth forms a very narrow resonance that lifts out a single partial, here number {n}, a {note}. When the resonance moves, a second, whistling melody appears on top."
  }),
  overtoneBtn: text({
    "de": "▶ Oberton-Melodie",
    "en": "▶ Overtone melody"
  }),
  scat: text({
    "de": "<strong>Scat</strong> kommt aus dem Jazz: Die Stimme ahmt mit rhythmischen Silben wie „Shoo-be-doo“ ein Bläsersolo nach.",
    "en": "<strong>Scat</strong> comes from jazz: the voice imitates a horn solo with rhythmic syllables like “shoo-be-doo”."
  }),

  sec3Tag: text({
    "de": "Chorsatz (SATB)",
    "en": "Choral Writing (SATB)"
  }),
  sec3Chip: text({
    "de": "Stimmfächer & Aufbau",
    "en": "Voice Parts & Ranges"
  }),
  sec3Title: text({
    "de": "Wie ein Chor aufgeteilt ist: SATB & Stimmlagen",
    "en": "Inside a Choir: SATB Sections & Vocal Ranges"
  }),
  sec3Lead: text({
    "de": "Gemischte Chöre singen meist in vier Stimmen: <strong>Sopran, Alt, Tenor, Bass</strong>, von oben nach unten <strong>SATB</strong>. Dazwischen liegen drei weitere Stimmfächer.",
    "en": "Mixed choirs usually sing in four parts: <strong>soprano, alto, tenor, bass</strong>, from top to bottom <strong>SATB</strong>. Three more voice types lie in between."
  }),
  rangeAria: text({
    "de": "Stimmfach",
    "en": "Voice type"
  }),
  rangeNames: {
    soprano: text({ "de": "Sopran", "en": "Soprano" }),
    mezzo: text({ "de": "Mezzosopran", "en": "Mezzo-soprano" }),
    alto: text({ "de": "Alt", "en": "Alto" }),
    counter: text({ "de": "Countertenor", "en": "Countertenor" }),
    tenor: text({ "de": "Tenor", "en": "Tenor" }),
    baritone: text({ "de": "Bariton", "en": "Baritone" }),
    bass: text({ "de": "Bass", "en": "Bass" })
  },
  rangeNotes: {
    soprano: text({ "de": "c¹–c³", "en": "C4–C6" }),
    mezzo: text({ "de": "a–a²", "en": "A3–A5" }),
    alto: text({ "de": "f–e²", "en": "F3–E5" }),
    counter: text({ "de": "f–e²", "en": "F3–E5" }),
    tenor: text({ "de": "c–a¹", "en": "C3–A4" }),
    baritone: text({ "de": "G–g¹", "en": "G2–G4" }),
    bass: text({ "de": "E–e¹", "en": "E2–E4" })
  },
  rangeMiddleC: text({ "de": "c¹", "en": "C4" }),
  rangeStage: text({
    "de": "Umfänge aller Stimmfächer über einer Klaviatur. {name}: etwa {range}",
    "en": "Ranges of all voice types above a keyboard. {name}: about {range}"
  }),
  rangeCaptions: {
    soprano: text({
      "de": "Höchste Frauen- oder Knabenstimme. Trägt meist die Hauptmelodie und gibt dem Akkord Glanz.",
      "en": "The highest female or treble voice. Usually carries the main melody and gives the chord its shine."
    }),
    mezzo: text({
      "de": "Warm, zwischen Sopran und Alt.",
      "en": "Warm, between soprano and alto."
    }),
    alto: text({
      "de": "Tiefe Frauenstimme, auch tiefe Knabenstimme oder Countertenor. Singt oft das harmonische Herz: Terzen, Septimen und Vorhalte.",
      "en": "The low female voice, also low treble or countertenor. Often sings the harmonic heart: thirds, sevenths and suspensions."
    }),
    counter: text({
      "de": "Männerstimme in Altlage, gesungen mit trainiertem Falsett.",
      "en": "A male voice in alto range, sung with trained falsetto."
    }),
    tenor: text({
      "de": "Hohe Männerstimme. Steht sie im Violinschlüssel, klingt sie eine Oktave tiefer als notiert. Verbindet tiefe und hohe Stimmen, singt Gegenmelodien und strahlende Spitzentöne.",
      "en": "The high male voice. When written in treble clef it sounds an octave lower than notated. Links low and high voices, sings counterlines and ringing high notes."
    }),
    baritone: text({
      "de": "Häufigste Männerstimme, zwischen Tenor und Bass.",
      "en": "The most common male voice, between tenor and bass."
    }),
    bass: text({
      "de": "Tiefste Männerstimme und Fundament des Chores. Intoniert der Bass sauber, finden die Stimmen darüber leichter ihren Platz.",
      "en": "The lowest male voice and the foundation of the choir. When the bass is in tune, the voices above find their place more easily."
    })
  },
  rangeBtn: text({
    "de": "▶ Alle vier Stimmen: Bass → Sopran",
    "en": "▶ All four parts: bass → soprano"
  }),
  sec3After: text({
    "de": "Große Chöre teilen jede Gruppe noch einmal in I (höher, heller) und II (tiefer, dunkler): achtstimmig, <em>SSAATTBB</em>. <strong>Frauenchöre</strong> (<em>SSAA</em>) und <strong>Männerchöre</strong> (<em>TTBB</em>, Barbershop) liegen enger zusammen, ihre Obertöne verschmelzen besonders dicht. Im <strong>A-cappella-Pop</strong> ersetzt eine Stimme das Schlagzeug (Beatbox).",
    "en": "Large choirs split each section again into I (higher, brighter) and II (lower, darker): eight parts, <em>SSAATTBB</em>. <strong>Treble choirs</strong> (<em>SSAA</em>) and <strong>men’s choirs</strong> (<em>TTBB</em>, barbershop) sing closer together, so their overtones blend very tightly. In <strong>a cappella pop</strong>, one voice replaces the drum kit (beatboxing)."
  }),

  sec4Tag: text({
    "de": "Intonation & Hören",
    "en": "Intonation & Listening"
  }),
  sec4Chip: text({
    "de": "Reine Stimmung",
    "en": "Just Intonation"
  }),
  sec4Title: text({
    "de": "Warum ein A-cappella-Chor reiner klingen kann als ein Klavier",
    "en": "Why an A Cappella Choir Can Sound Purer Than a Piano"
  }),
  sec4Lead: text({
    "de": "Ein Klavier ist <strong>gleichstufig temperiert</strong>, damit alle zwölf Tonarten spielbar sind. Dafür sind seine großen Terzen etwas zu hoch. Ein Chor ohne Instrumente ist an keine Tasten gebunden und kann Akkorde rein stimmen.",
    "en": "A piano is tuned in <strong>equal temperament</strong> so that all twelve keys are playable. The price: its major thirds are slightly sharp. A choir without instruments is not tied to any keys and can tune chords purely."
  }),
  tuningAria: text({
    "de": "Stimmung",
    "en": "Tuning"
  }),
  tuningPiano: text({ "de": "Wie am Klavier", "en": "Like a piano" }),
  tuningChoir: text({ "de": "Rein wie im Chor", "en": "Pure, like a choir" }),
  tuningParts: {
    s: text({ "de": "Sopran", "en": "Soprano" }),
    a: text({ "de": "Alt", "en": "Alto" }),
    t: text({ "de": "Tenor", "en": "Tenor" }),
    b: text({ "de": "Bass", "en": "Bass" })
  },
  tuningLow: text({ "de": "zu tief", "en": "flat" }),
  tuningPure: text({ "de": "rein", "en": "pure" }),
  tuningHigh: text({ "de": "zu hoch", "en": "sharp" }),
  tuningCents: text({ "de": "{n} Cent", "en": "{n} cents" }),
  tuningBeats: text({
    "de": "Gemeinsamer Oberton von Bass und Alt, 1 Sekunde",
    "en": "Shared overtone of bass and alto, 1 second"
  }),
  tuningStagePiano: text({
    "de": "C-Dur vierstimmig. Der Alt ist 14 Cent zu hoch, der Tenor 2 Cent zu tief. Der gemeinsame Oberton schwebt etwa fünfmal pro Sekunde",
    "en": "C major in four parts. The alto is 14 cents sharp, the tenor 2 cents flat. The shared overtone beats about five times per second"
  }),
  tuningStageChoir: text({
    "de": "C-Dur vierstimmig. Alle Stimmen sind rein, der gemeinsame Oberton bleibt gleichmäßig",
    "en": "C major in four parts. All voices are pure, the shared overtone stays steady"
  }),
  tuningCaptionPiano: text({
    "de": "Die Terz im Alt liegt <strong>14 Cent</strong> zu hoch, etwa ein Siebtel Halbton. Ihr Oberton reibt sich mit dem des Basses, der Klang <strong>schwebt</strong>.",
    "en": "The third in the alto is <strong>14 cents</strong> sharp, about a seventh of a semitone. Its overtone rubs against the one from the bass and the sound <strong>beats</strong>."
  }),
  tuningCaptionChoir: text({
    "de": "Einfache Frequenzverhältnisse: Oktave 2:1, Quinte 3:2, große Terz 5:4. Gemeinsame Obertöne verstärken sich, die Schwebung verschwindet. Der Akkord klingt <strong>ruhiger, voller und strahlender</strong>.",
    "en": "Simple frequency ratios: octave 2:1, fifth 3:2, major third 5:4. Shared overtones reinforce each other and the beating disappears. The chord sounds <strong>calmer, fuller and brighter</strong>."
  }),
  sec4BtnBuild: text({
    "de": "▶ Chor baut den Akkord auf",
    "en": "▶ Choir builds the chord"
  }),
  sec4BtnWarmup: text({
    "de": "▶ Bereich „Singen“ öffnen",
    "en": "▶ Open the “Singing” section"
  })
});
