// Lauscher • Wissen – copy/circle
"use strict";

// {d}, {fis}, {major} … setzt js/knowledge-figures-keys.js in der eingestellten Schreibweise ein
registerData("CIRCLE_REFERENCE_COPY", {
  sec1Tag: text({ de: "1. Die Grundidee", en: "1. The Big Idea" }),
  sec1Chip: text({ de: "Quinte 3:2", en: "Fifth 3:2" }),
  sec1Title: text({ de: "Was ist der Quintenzirkel und warum schließt er sich?", en: "What Is the Circle of Fifths, and Why Does It Close?" }),
  sec1Lead: text({
    de: "Nach der Oktave (2:1) ist die <strong>reine Quinte (3:2)</strong> das engste Verwandtschaftsverhältnis zweier Töne. Der Zirkel reiht die Tonarten in Quinten auf. Nach rechts geht es eine Quinte hinauf, nach links eine hinunter (oder eine Quarte hinauf). Jeder Schritt ändert genau einen Ton.",
    en: "After the octave (2:1), the <strong>perfect fifth (3:2)</strong> is the closest relationship between two notes. The circle lines up the keys in fifths. Clockwise takes you up a fifth, counter-clockwise down a fifth (or up a fourth). Each step changes exactly one note."
  }),
  stepsRight: text({ de: "Nach rechts: je ein ♯ mehr", en: "Clockwise: one more ♯ each" }),
  stepsLeft: text({ de: "Nach links: je ein ♭ mehr", en: "Counter-clockwise: one more ♭ each" }),
  stepsHome: text({
    de: "<strong>{major}</strong> und <strong>{minor}</strong> stehen auf 12 Uhr und brauchen keine Vorzeichen.",
    en: "<strong>{major}</strong> and <strong>{minor}</strong> sit at 12 o’clock and need no sharps or flats."
  }),
  stepsSharp: text({
    de: "<strong>{major}</strong> und <strong>{minor}</strong>, {signature}. Neu ist {added}, der Leitton: Einen Halbton höher liegt der Grundton {tonic}.",
    en: "<strong>{major}</strong> and <strong>{minor}</strong>, {signature}. The new note is {added}, the leading tone: the tonic {tonic} lies a semitone above it."
  }),
  stepsOneFlat: text({
    de: "<strong>{major}</strong> und <strong>{minor}</strong>, {signature}. Neu ist {added}. Diese Tonart merkst du dir einzeln.",
    en: "<strong>{major}</strong> and <strong>{minor}</strong>, {signature}. The new note is {added}. Just remember this key."
  }),
  stepsFlat: text({
    de: "<strong>{major}</strong> und <strong>{minor}</strong>, {signature}. Neu ist {added}. Das vorletzte ♭ ({hint}) nennt den Grundton.",
    en: "<strong>{major}</strong> and <strong>{minor}</strong>, {signature}. The new note is {added}. The second-to-last ♭ ({hint}) names the tonic."
  }),
  stepsMeet: text({
    de: "{sharpKey} und {flatKey} liegen auf denselben Tasten (<strong>enharmonische Verwechslung</strong>).",
    en: "{sharpKey} and {flatKey} use the same piano keys (<strong>enharmonic equivalents</strong>)."
  }),
  btnRound: text({ de: "▶ Einmal rundherum", en: "▶ Once around" }),
  sec1Close: text({
    de: "Nach zwölf Quinten bist du wieder am Anfang. Genau genommen schließt sich der Kreis nur in der <strong>gleichstufigen Stimmung</strong>: Zwölf reine Quinten sind rund 23,46 Cent höher als sieben Oktaven (<strong>pythagoreisches Komma</strong>). Heute ist dieser kleine Rest auf alle zwölf Quinten verteilt.",
    en: "After twelve fifths you are back where you started. Strictly speaking, the circle only closes in <strong>equal temperament</strong>: twelve pure fifths end up about 23.46 cents higher than seven octaves (the <strong>Pythagorean comma</strong>). Today this small remainder is spread across all twelve fifths."
  }),
  memoRightTitle: text({ de: "Rechts herum (♯)", en: "Clockwise (♯)" }),
  memoRightText: text({
    de: "Tonarten: <em>„Geh Du Alter Esel Hole Fisch“</em><br>Neue ♯, je eine Quinte höher: fis – cis – gis – dis – ais – eis<br>Der Klang öffnet sich und wird heller.",
    en: "New ♯, each a fifth higher: F♯ – C♯ – G♯ – D♯ – A♯ – E♯<br><em>Father Charles Goes Down And Ends Battle</em><br>The sound opens up and brightens."
  }),
  memoLeftTitle: text({ de: "Links herum (♭)", en: "Counter-clockwise (♭)" }),
  memoLeftText: text({
    de: "Tonarten: <em>„Frische Brötchen Essen Asse Des Gesangs“</em><br>Neue ♭, je eine Quinte tiefer: b – es – as – des – ges – ces<br>Die Farbe wird weicher und entspannter.",
    en: "New ♭, each a fifth lower: B♭ – E♭ – A♭ – D♭ – G♭ – C♭<br><em>Battle Ends And Down Goes Charles’s Father</em><br>The color becomes softer and more relaxed."
  }),

  sec2Tag: text({ de: "2. Nachbarn lesen", en: "2. Reading the Neighbors" }),
  sec2Chip: text({ de: "IV – I – V", en: "IV – I – V" }),
  sec2Title: text({ de: "Sechs Akkorde in einem Block", en: "Six Chords in One Block" }),
  sec2Lead: text({
    de: "Außen stehen die Dur-Tonarten, innen ihre <strong>Mollparallelen</strong> mit denselben sieben Tönen. Ihr Grundton ist die 6. Stufe und liegt 3 Halbtöne tiefer. Von deiner Tonika (I) aus liegt links immer die <strong>Subdominante (IV)</strong> und rechts die <strong>Dominante (V)</strong>. Zusammen mit den drei Mollakkorden darunter sind das die sechs wichtigsten Akkorde der Tonart. Unzählige Pop-, Rock- und Folkstücke kommen mit ihnen aus.",
    en: "The outer ring holds the major keys, the inner ring their <strong>relative minors</strong> with the same seven notes. Their tonic is the 6th degree, 3 semitones lower. From your tonic (I), the <strong>subdominant (IV)</strong> is always on the left and the <strong>dominant (V)</strong> on the right. Together with the three minor chords below, these are the six main chords of the key. Countless pop, rock and folk songs need nothing else."
  }),
  blockAria: text({ de: "Tonika", en: "Tonic" }),
  blockCaption: text({
    de: "I–V–vi–IV heißt in {key}: <strong>{song}</strong>. Ist dir ein Song zu hoch, schiebst du den ganzen Block weiter. Die Beziehungen bleiben gleich, auch beim Transponieren mit dem Kapodaster.",
    en: "In {key}, I–V–vi–IV is <strong>{song}</strong>. If a song is too high, slide the whole block along. The relationships stay the same, and that also works for capo math."
  }),

  sec3Tag: text({ de: "3. Wege im Zirkel", en: "3. Paths Around the Circle" }),
  sec3Chip: text({ de: "Akkordfolgen", en: "Progressions" }),
  sec3Title: text({ de: "Warum Akkorde gern nach links ziehen", en: "Why Chords Like to Move Counter-Clockwise" }),
  sec3Lead: text({
    de: "Trägst du die Grundtöne einer Akkordfolge im Zirkel ein, wird sie zu einem Weg. Ein Schritt nach links ist ein <strong>Quintfall</strong>, eine der stärksten Bewegungen der Musik.",
    en: "Mark the roots of a progression on the circle and it becomes a path. One step to the left is a <strong>falling fifth</strong>, one of the strongest moves in music."
  }),
  pathAria: text({ de: "Akkordfolge in C-Dur", en: "Progression in C major" }),
  pathNames: {
    fall: text({ de: "Quintfall", en: "Falling fifths" }),
    chain: text({ de: "Lange Kette", en: "Long chain" }),
    secondary: text({ de: "Zwischendominante", en: "Secondary dominant" }),
    colors: text({ de: "Links und rechts", en: "Left and right" })
  },
  pathCaptions: {
    fall: text({
      de: "Jeder Akkord löst sich eine Quinte tiefer in den nächsten auf, bis {c} erreicht ist.",
      en: "Each chord resolves down a fifth into the next one until it reaches {c}."
    }),
    chain: text({
      de: "Die <strong>Quintfallsequenz</strong> aus Jazz und Pop: Die Grundtöne {e} – {a} – {d} – {g} – {c} liegen Feld für Feld nebeneinander. Wer das im Ohr hat, ahnt den nächsten Akkord voraus.",
      en: "The <strong>circle progression</strong> of jazz and pop: the roots {e} – {a} – {d} – {g} – {c} sit side by side. Once your ear knows it, you can anticipate the next chord."
    }),
    secondary: text({
      de: "Aus dem ruhigen {d}m wird {d}7. Das {fis} kommt aus der rechten Nachbartonart und drängt als Leitton nach {g}. So ein Akkord heißt <strong>Dominante der Dominante (V/V)</strong>.",
      en: "The calm {d}m turns into {d}7. Its {fis} comes from the neighboring key on the right and pushes toward {g} as a leading tone. This chord is called <strong>V of V (V/V)</strong>."
    }),
    colors: text({
      de: "Nach <strong>links</strong> zur IV klingt es weicher und ruhiger, nach <strong>rechts</strong> zur V kommen Zug und Helligkeit. Das hilft auch beim Songwriting.",
      en: "Moving <strong>left</strong> to IV sounds softer and calmer, moving <strong>right</strong> to V adds drive and brightness. That helps in songwriting too."
    })
  },
  btnPath: text({ de: "▶ Weg anhören", en: "▶ Hear the path" }),

  sec4Tag: text({ de: "4. Nähe und Abstand", en: "4. Near and Far" }),
  sec4Chip: text({ de: "Modulation", en: "Modulation" }),
  sec4Title: text({ de: "Je weiter entfernt, desto weniger gemeinsame Töne", en: "The Farther Apart, the Fewer Shared Notes" }),
  sec4Lead: text({
    de: "Wie weit zwei Tonarten im Zirkel auseinanderliegen, hörst du beim Wechsel. Wähle den Abstand zu C-Dur.",
    en: "You can hear how far apart two keys are on the circle when you change between them. Choose the distance from C major."
  }),
  distanceAria: text({ de: "Schritte nach rechts", en: "Steps clockwise" }),
  distanceNear: text({
    de: "<strong>Direkte Nachbarn</strong> unterscheiden sich in einem einzigen Ton. Ideal für einen fließenden Übergang in den Refrain oder die Bridge.",
    en: "<strong>Direct neighbors</strong> differ by a single note. Ideal for a smooth move into the chorus or the bridge."
  }),
  distanceMiddle: text({
    de: "Bis {key} sind es {n} Schritte. Der Wechsel fällt schon stärker auf.",
    en: "{key} is {n} steps away. The change is already more noticeable."
  }),
  distanceFar: text({
    de: "<strong>Genau gegenüber</strong> liegt der Tritonus, der größte Abstand im Zirkel. Der Wechsel nach {key} wirkt als maximaler Kontrast. Weniger als zwei gemeinsame Töne haben zwei Dur-Tonarten nie.",
    en: "<strong>Directly opposite</strong> lies the tritone, the greatest distance on the circle. Changing to {key} gives maximum contrast. Two major keys never share fewer than two notes."
  }),
  btnChange: text({ de: "▶ Wechsel anhören", en: "▶ Hear the change" }),

  sec5Tag: text({ de: "5. Üben", en: "5. Practice" }),
  sec5Chip: text({ de: "Ausprobieren", en: "Try it" }),
  sec5Title: text({ de: "So übst du mit dem Zirkel", en: "How to Practice with the Circle" }),
  sec5Steps: [
    text({
      de: "<strong>Raus aus C und G:</strong> Spiele ein neues Lick, eine Tonleiter oder eine Kadenz jeden Tag ein Feld weiter. Nach zwölf Tagen warst du in jeder Tonart und auf dem ganzen Griffbrett oder der ganzen Klaviatur.",
      en: "<strong>Get out of C and G:</strong> play a new lick, scale or cadence one wedge further each day. After twelve days you have visited every key and the whole fretboard or keyboard."
    }),
    text({
      de: "<strong>Auf den Bass hören:</strong> Zähle bei einer Akkordfolge die Felder rückwärts bis zur Tonika. Bald hörst du den nächsten Quintfall kommen.",
      en: "<strong>Listen to the bass:</strong> in a progression, count the wedges back to the tonic. Soon you will hear the next falling fifth coming."
    }),
    text({
      de: "<strong>Farbe wählen:</strong> Setze im eigenen Song einmal einen Schritt nach links und einmal einen nach rechts und vergleiche.",
      en: "<strong>Choose a color:</strong> in your own song, try one step to the left and one to the right, and compare."
    })
  ],
  sec5ToolBtn: text({ de: "Interaktiven Zirkel öffnen →", en: "Open the interactive circle →" })
});
