// Lauscher • Wissen – copy/keys
"use strict";

// {c}, {fis} … setzt js/knowledge-figures-keys.js in der eingestellten Schreibweise ein
registerData("KEYS_REFERENCE_COPY", {
  sec1Tag: text({ de: "1. Fundament", en: "1. Core Concept" }),
  sec1Chip: text({ de: "Tonalität", en: "Tonality" }),
  sec1Title: text({ de: "Tonleiter und Tonart: Was macht eine Tonart aus?", en: "Scale and Key: What Actually Makes a Key?" }),
  sec1Lead: text({
    de: "Eine <strong>Tonleiter</strong> sortiert Töne nach ihrer Höhe. Eine <strong>Tonart</strong> legt fest, wie sie zusammengehören: welcher Ton der Ruhepol ist (<strong>Grundton</strong> oder Tonika), ob die Terz groß ist (<strong>Dur</strong>, hell und offen) oder klein (<strong>Moll</strong>, ernst und tief) und welche Töne durch <strong>Vorzeichen</strong> dauerhaft erhöht (♯) oder erniedrigt (♭) sind.",
    en: "A <strong>scale</strong> sorts notes by pitch. A <strong>key</strong> defines how they belong together: which note feels like home (the <strong>tonic</strong> or root), whether the third is large (<strong>major</strong>, bright and open) or small (<strong>minor</strong>, serious and deep), and which notes the <strong>key signature</strong> keeps raised (♯) or lowered (♭)."
  }),
  sec1WhyTitle: text({ de: "Warum es Vorzeichen braucht", en: "Why Key Signatures Exist" }),
  sec1WhyText: text({
    de: "Jede Dur-Tonleiter hat dieselben Abstände. Zwischen 3 und 4 sowie zwischen 7 und 8 liegt ein Halbton (½), sonst immer ein Ganzton (1). Probiere aus, was passiert, wenn du nur weiße Tasten nimmst.",
    en: "Every major scale has the same spacing. There is a semitone (½) between 3 and 4 and between 7 and 8, and a whole tone (1) everywhere else. Try what happens when you use white keys only."
  }),
  scaleStart: text({ de: "Tonart", en: "Key" }),
  scaleMode: text({ de: "Tasten", en: "Keys used" }),
  scaleWhite: text({ de: "Nur weiße Tasten", en: "White keys only" }),
  scaleSignature: text({ de: "Mit Vorzeichen", en: "With key signature" }),
  scaleCaptions: {
    "C": text({
      de: "Zwischen {e} und {f} sowie zwischen {h} und {c} fehlt die schwarze Taste. Von {c} aus liegen die beiden Halbtöne damit schon richtig, es braucht kein Vorzeichen.",
      en: "There is no black key between {e} and {f} or between {h} and {c}. Starting on {c}, both semitones already sit in the right place, so no signature is needed."
    }),
    "G-white": text({
      de: "Der 7. Ton {f} sitzt einen Halbton zu tief. Bis zum oberen {g} bleibt ein Ganzton, der Zug zum Grundton fehlt.",
      en: "The 7th note, {f}, sits a semitone too low. It leaves a whole tone up to {g}, so the pull toward the tonic is missing."
    }),
    "G-signature": text({
      de: "Ein ♯ macht {f} zu {fis}. Jetzt führt der 7. Ton als <strong>Leitton</strong> im Halbton zum Grundton {g}.",
      en: "One ♯ turns {f} into {fis}. Now the 7th note is a true <strong>leading tone</strong>, a semitone below the tonic {g}."
    }),
    "D-white": text({
      de: "Hier sitzen zwei Töne zu tief: {f} macht die Terz klein, und {c} ist kein Leitton.",
      en: "Two notes sit too low here: {f} makes the third minor, and {c} is not a leading tone."
    }),
    "D-signature": text({
      de: "Zwei ♯ rücken beides zurecht: {fis} ist die große Terz, {cis} der Leitton zu {d}.",
      en: "Two ♯ fix both: {fis} is the major third, {cis} is the leading tone to {d}."
    }),
    "F-white": text({
      de: "Der 4. Ton {h} sitzt einen Halbton zu hoch. Der Halbton liegt dadurch zwischen 4 und 5 statt zwischen 3 und 4.",
      en: "The 4th note, {h}, sits a semitone too high. That puts the semitone between 4 and 5 instead of between 3 and 4."
    }),
    "F-signature": text({
      de: "Ein ♭ senkt {h} zu {b}. Der Halbton liegt wieder zwischen 3 und 4.",
      en: "One ♭ lowers {h} to {b}. The semitone is back between 3 and 4."
    })
  },
  btnScale: text({ de: "▶ Tonleiter", en: "▶ Scale" }),

  sec2Tag: text({ de: "2. Vorzeichen lesen", en: "2. Reading Accidentals" }),
  sec2Chip: text({ de: "♯ und ♭ in den Noten", en: "♯ and ♭ on the staff" }),
  sec2Title: text({ de: "Generalvorzeichen oder Versetzungszeichen?", en: "Key Signature or Accidental?" }),
  sec2Lead: text({
    de: "<strong>Generalvorzeichen</strong> stehen direkt hinter dem Notenschlüssel und gehören zur Tonart. Ein <strong>Versetzungszeichen</strong> steht mitten im Takt und ist eine kurze Ausnahme.",
    en: "A <strong>key signature</strong> sits right after the clef and belongs to the key. An <strong>accidental</strong> appears inside a bar and is a brief exception."
  }),
  scopeAria: text({ de: "Ort des Vorzeichens", en: "Where the sharp is written" }),
  scopeSignature: text({ de: "Am Notenschlüssel", en: "At the clef" }),
  scopeBar: text({ de: "Im Takt", en: "Inside the bar" }),
  scopeCaptions: {
    signature: text({
      de: "Ein ♯ am Schlüssel gilt für das ganze Stück und in jeder Oktave: Jedes {f} wird zu {fis}.",
      en: "A ♯ at the clef applies to the whole piece and in every octave: each {f} becomes {fis}."
    }),
    bar: text({
      de: "Ein ♯ im Takt gilt nur für diese Oktave und nur bis zum Taktstrich. Das hohe {f} und der ganze nächste Takt bleiben, wie sie sind.",
      en: "A ♯ inside the bar applies only to this octave and only until the barline. The high {f} and the whole next bar stay as they are."
    })
  },
  sec2Jump: text({
    de: "<strong>Warum kommen ♯ und ♭ immer in derselben Reihenfolge?</strong> Das zeigt der Quintenzirkel Schritt für Schritt.",
    en: "<strong>Why do ♯ and ♭ always appear in the same order?</strong> The circle of fifths shows it step by step."
  }),
  sec2JumpBtn: text({ de: "Zum Quintenzirkel →", en: "Open Circle of Fifths →" }),

  sec3Tag: text({ de: "3. Tonarten-Atlas", en: "3. Key Atlas" }),
  sec3Chip: text({ de: "12 Zentren", en: "12 key centers" }),
  sec3Title: text({ de: "Alle Tonarten auf einen Blick", en: "All Keys at a Glance" }),
  sec3Lead: text({
    de: "Jedes Notenbild steht für zwei Tonarten: eine in Dur und ihre <strong>Paralleltonart</strong> in Moll. Den Dur-Grundton liest du an den Vorzeichen ab. Bei ♯ liegt er einen Halbton über dem letzten, bei ♭ heißt er wie das vorletzte.",
    en: "Every signature stands for two keys: a major key and its <strong>relative minor</strong>. The signature tells you the major tonic. With sharps, it is a semitone above the last one. With flats, it has the name of the second-to-last one."
  }),
  atlasSharps: text({ de: "Ohne Vorzeichen und mit ♯", en: "No signature and sharps (♯)" }),
  atlasFlats: text({ de: "Mit ♭", en: "Flats (♭)" }),
  atlasNoSignature: text({ de: "Keine Vorzeichen, nur Stammtöne", en: "No sharps or flats, white keys only" }),
  atlasChords: text({ de: "Akkorde in Dur:", en: "Chords in major:" }),
  atlasOneFlat: text({ de: "Bei nur einem ♭ gibt es kein vorletztes. Diese Tonart merkst du dir einzeln.", en: "With a single ♭ there is no second-to-last one. Just remember this key." }),
  atlasTwinB: text({ de: "Klingt genauso: Ces-Dur und as-Moll mit 7♭.", en: "Sounds the same: C♭ major and A♭ minor with 7♭." }),
  atlasTwinF: text({ de: "Klingt genauso: Ges-Dur und es-Moll mit 6♭.", en: "Sounds the same: G♭ major and E♭ minor with 6♭." }),
  atlasTwinC: text({ de: "Klingt genauso: Cis-Dur und ais-Moll mit 7♯.", en: "Sounds the same: C♯ major and A♯ minor with 7♯." }),
  atlasTwinG: text({ de: "Klingt genauso: Fis-Dur und dis-Moll mit 6♯.", en: "Sounds the same: F♯ major and D♯ minor with 6♯." }),

  sec4Tag: text({ de: "4. Drei Moll-Formen", en: "4. Three Forms of Minor" }),
  sec4Chip: text({ de: "Beispiel a-Moll", en: "Example: A minor" }),
  sec4Title: text({ de: "Natürlich, harmonisch, melodisch: Warum Moll drei Tonleitern hat", en: "Natural, Harmonic, Melodic: Why Minor Has Three Scales" }),
  sec4Lead: text({
    de: "Dur hat immer dieselbe Gestalt, Moll drei. Der Grund ist der <strong>Leitton</strong>: In natürlichem Moll ist der letzte Schritt zum Grundton ein Ganzton, und der zieht schwächer als ein Halbton.",
    en: "Major always has the same shape, minor has three. The reason is the <strong>leading tone</strong>: in natural minor the last step up to the tonic is a whole tone, which pulls less strongly than a semitone."
  }),
  minorAria: text({ de: "Moll-Form", en: "Form of minor" }),
  minorNatural: text({ de: "Natürlich", en: "Natural" }),
  minorHarmonic: text({ de: "Harmonisch", en: "Harmonic" }),
  minorMelodic: text({ de: "Melodisch", en: "Melodic" }),
  minorCaptions: {
    natural: text({
      de: "<strong>Natürliches (reines) Moll</strong> nimmt genau die Vorzeichen der parallelen Dur-Tonart. Es klingt weich, archaisch und volksliedhaft.",
      en: "<strong>Natural minor (Aeolian)</strong> uses exactly the key signature of its relative major. It sounds soft, earthy and folk-like."
    }),
    harmonic: text({
      de: "<strong>Harmonisches Moll</strong> erhöht die 7. Stufe ({g} → {gis}). Auf der V. Stufe entsteht so eine echte <strong>Dur-Dominante ({e}7)</strong>. Dafür klafft zwischen {f} und {gis} ein dramatischer Schritt von anderthalb Tönen.",
      en: "<strong>Harmonic minor</strong> raises the 7th degree ({g} → {gis}). This gives the V chord a true <strong>major dominant ({e}7)</strong>. In return, a dramatic step of one and a half tones opens up between {f} and {gis}."
    }),
    melodic: text({
      de: "<strong>Melodisches Moll</strong> erhöht auch die 6. Stufe ({f} → {fis}) und glättet so den Sprung für Gesangs- und Basslinien. Klassisch geht es abwärts meist natürlich zurück, im Jazz bleibt die erhöhte Form in beide Richtungen.",
      en: "<strong>Melodic minor</strong> raises the 6th degree too ({f} → {fis}), smoothing the leap for vocal and bass lines. Classical lines usually return to natural minor on the way down, jazz keeps the raised form in both directions."
    })
  },
  btnUpDown: text({ de: "▶ Auf und klassisch ab", en: "▶ Up and classical down" }),
  btnDominant: {
    minor: text({ de: "▶ Schluss v – i", en: "▶ Ending v – i" }),
    major: text({ de: "▶ Schluss V7 – i", en: "▶ Ending V7 – i" })
  },

  sec5Tag: text({ de: "5. Verwandtschaft", en: "5. Key Relationships" }),
  sec5Chip: text({ de: "Tonart wechseln", en: "Changing keys" }),
  sec5Title: text({ de: "Wie Tonarten zusammenhängen und ineinander übergehen", en: "How Keys Relate and Lead into Each Other" }),
  sec5Lead: text({
    de: "Je mehr Töne zwei Tonarten teilen, desto unauffälliger gelingt der Wechsel (<strong>Modulation</strong>). Je weniger, desto stärker der Effekt.",
    en: "The more notes two keys share, the smoother the change (<strong>modulation</strong>). The fewer they share, the stronger the effect."
  }),
  relationAria: text({ de: "Verwandtschaft zu C-Dur", en: "Relationship to C major" }),
  relationNames: {
    relative: text({ de: "Parallele", en: "Relative" }),
    fifth: text({ de: "Nachbar", en: "Neighbor" }),
    variant: text({ de: "Variante", en: "Parallel" }),
    mediant: text({ de: "Mediante", en: "Mediant" }),
    shift: text({ de: "Rückung", en: "Key lift" })
  },
  relationCaptions: {
    relative: text({
      de: "<strong>Paralleltonart:</strong> derselbe Tonvorrat, nur liegt der Grundton 3 Halbtöne tiefer. Oft fällt der Übergang gar nicht auf, weil sich nur der Schwerpunkt verlagert. Genauso gehören {gMajor} und {eMinor} zusammen.",
      en: "<strong>Relative key:</strong> the same set of notes, but the tonic is 3 semitones lower. The change often goes unnoticed because only the center of gravity moves. {gMajor} and {eMinor} belong together in the same way."
    }),
    fifth: text({
      de: "<strong>Quintverwandt:</strong> Nachbarn im Quintenzirkel, hier {gMajor}, auf der anderen Seite {fMajor}. Nur ein Ton ist anders. Ein gemeinsamer Akkord wie {a}m gehört zu beiden Tonarten und führt fließend hinüber.",
      en: "<strong>Closely related:</strong> neighbors on the circle of fifths, here {gMajor}, on the other side {fMajor}. Only one note differs. A shared chord such as {a}m belongs to both keys and leads across smoothly."
    }),
    variant: text({
      de: "<strong>Varianttonart:</strong> gleicher Grundton, aber Moll statt Dur. Drei Vorzeichen Unterschied trüben die Farbe deutlich ein. Umgekehrt hellt ein Dur-Schluss ein Mollstück auf (<strong>picardische Terz</strong>).",
      en: "<strong>Parallel key:</strong> the same tonic, but minor instead of major. Three flats darken the color clearly. The other way round, a major ending brightens a minor piece (<strong>Picardy third</strong>)."
    }),
    mediant: text({
      de: "<strong>Mediante:</strong> ein Sprung um eine Terz, hier nach {asMajor}, ebenso gut nach {eMajor}. Viele Vorzeichen wechseln auf einmal, das klingt nach großem Kino.",
      en: "<strong>Chromatic mediant:</strong> a leap of a third, here to {asMajor}, just as well to {eMajor}. Many accidentals change at once, which sounds like a big movie moment."
    }),
    shift: text({
      de: "<strong>Rückung:</strong> Gegen Ende eines Songs rutscht alles ohne Überleitung einen Halbton höher, manchmal auch einen Ganzton. Das steigert schlagartig die Energie.",
      en: "<strong>Key lift (truck driver’s gear change):</strong> late in a song everything moves up a semitone without preparation, sometimes a whole tone. The energy rises at once."
    })
  },
  btnChange: text({ de: "▶ Wechsel anhören", en: "▶ Hear the change" }),

  sec6Tag: text({ de: "6. Transponierende Instrumente", en: "6. Transposing Instruments" }),
  sec6Chip: text({ de: "Im Ensemble", en: "In the ensemble" }),
  sec6Title: text({ de: "Warum Bläser andere Tonarten lesen als das Klavier", en: "Why Winds Read Different Keys Than the Piano" }),
  sec6Lead: text({
    de: "Klavier, Geige und Querflöte klingen so, wie sie notiert sind (<strong>in C</strong>). Viele Blasinstrumente lesen transponiert. So bleibt derselbe Griff auf kleinen und großen Bauformen derselbe geschriebene Ton.",
    en: "Piano, violin and flute sound as written (<strong>in C</strong>, concert pitch). Many wind instruments read transposed parts. That way the same fingering stays the same written note on small and large models."
  }),
  transposingAria: text({ de: "Instrument", en: "Instrument" }),
  transposingIn: text({ de: "in {tone}", en: "in {tone}" }),
  transposingNames: {
    trumpet: text({ de: "Trompete, Klarinette", en: "Trumpet, clarinet" }),
    tenor: text({ de: "Tenorsaxophon", en: "Tenor sax" }),
    alto: text({ de: "Altsaxophon", en: "Alto sax" }),
    baritone: text({ de: "Baritonsaxophon", en: "Baritone sax" }),
    horn: text({ de: "Waldhorn, Englischhorn", en: "French horn, English horn" })
  },
  transposingWritten: text({ de: "notiert", en: "written" }),
  transposingSounding: text({ de: "klingt", en: "sounds" }),
  transposingCaptions: {
    trumpet: text({ de: "Ein geschriebenes {c} klingt als {tone}, eine große Sekunde tiefer.", en: "A written {c} sounds as {tone}, a major 2nd lower." }),
    tenor: text({ de: "Ein geschriebenes {c} klingt als {tone}, eine große None tiefer: eine Oktave und eine große Sekunde.", en: "A written {c} sounds as {tone}, a major 9th lower: an octave plus a major 2nd." }),
    alto: text({ de: "Ein geschriebenes {c} klingt als {tone}, eine große Sexte tiefer.", en: "A written {c} sounds as {tone}, a major 6th lower." }),
    baritone: text({ de: "Ein geschriebenes {c} klingt als {tone}, eine Oktave und eine große Sexte tiefer.", en: "A written {c} sounds as {tone}, an octave plus a major 6th lower." }),
    horn: text({ de: "Ein geschriebenes {c} klingt als {tone}, eine reine Quinte tiefer.", en: "A written {c} sounds as {tone}, a perfect 5th lower." })
  },
  transposingReads: text({
    de: "Spielt das Ensemble in {key} ({count}), steht die Stimme in {cMajor} ohne Vorzeichen.",
    en: "When the ensemble plays in {key} ({count}), the part is written in {cMajor} without a signature."
  }),
  sec6Color: text({
    de: "<strong>Hat jede Tonart ihren Charakter?</strong> Vor der gleichstufigen Stimmung waren Terzen und Quinten leicht ungleich, und Tonarten klangen merklich verschieden (<em>Des-Dur samtig-weich</em>, <em>D-Dur strahlend</em>). Heute haben alle zwölf dieselben Abstände. Unterschiede entstehen noch durch leere Saiten, Resonanzen, Stimmlagen und gewohnte Griffe.",
    en: "<strong>Does every key have its own character?</strong> Before equal temperament, thirds and fifths were slightly uneven and keys sounded noticeably different (<em>D♭ major velvety</em>, <em>D major radiant</em>). Today all twelve have the same spacing. Differences still come from open strings, resonances, vocal ranges and familiar voicings."
  })
});
