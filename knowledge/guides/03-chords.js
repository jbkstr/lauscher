// Lauscher • Wissen – guides/03-chords
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "chords", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Akkorde",
    "en": "How It Works • Chords",
    "fr": "Mode d’emploi • Accords",
    "es": "Instrucciones • Acordes",
    "it": "Istruzioni • Accordi",
    "nl": "Uitleg • Akkoorden",
    "da": "Vejledning • Akkorder",
    "no": "Veiledning • Akkorder",
    "pl": "Instrukcja • Akordy",
    "cs": "Návod • Akordy",
    "tr": "Rehber • Akorlar",
    "uk": "Як це працює • Акорди",
    "ur": "طریقہ کار • کورڈز",
    "ar": "كيف يعمل • التآلفات",
    sv: "Guide • Ackord",
    el: "Οδηγός • Συγχορδίες",
    fi: "Näin se toimii: Soinnut",
    pt: "Como funciona • Acordes",
    ja: "仕組み • コード",
    ko: "안내 • 코드",
    hu: "Útmutató • Akkordok"
  }),
  title: text({
    "de": "So funktioniert das Akkordtraining",
    "en": "How Chord Training Works",
    "fr": "Comment fonctionne l’entraînement aux accords",
    "es": "Cómo funciona el entrenamiento de acordes",
    "it": "Come funziona l’allenamento sugli accordi",
    "nl": "Zo werkt de akkoordtraining",
    "da": "Sådan fungerer akkordtræningen",
    "no": "Slik fungerer akkordtreningen",
    "pl": "Jak działają ćwiczenia z akordów",
    "cs": "Jak funguje trénink akordů",
    "tr": "Akor çalışması nasıl işler?",
    "uk": "Як працюють вправи на акорди",
    "ur": "کورڈز کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب التآلفات",
    sv: "Så fungerar ackordträningen",
    el: "Πώς λειτουργεί η εξάσκηση στις συγχορδίες",
    fi: "Näin sointuharjoitus toimii",
    pt: "Como funciona o treino de acordes",
    ja: "コードの練習の仕組み",
    ko: "코드 연습은 이렇게 해요",
    hu: "Így működik az akkordgyakorlat"
  }),
  lead: text({ "de": "Jeder Akkordtyp hat seine eigene Farbe. Hier lernst du, sie zu erkennen und den tiefsten Ton herauszuhören.", "en": "Every type of chord has its own color. Here you learn to recognize it and to pick out the lowest note." }),
  quiz: {
    up: {
      name: text({ "de": "Aufwärts", "en": "Ascending" }),
      ask: text({ "de": "Die Töne kommen von unten nach oben. Welcher Akkord ist es?", "en": "The notes come from the bottom up. Which chord is it?" }),
      solved: text({ "de": "Richtig, Moll. Der mittlere Ton liegt einen Halbton tiefer als in Dur.", "en": "Right, minor. The middle note is one semitone lower than in major." })
    },
    down: {
      name: text({ "de": "Abwärts", "en": "Descending" }),
      ask: text({ "de": "Jetzt rollt der Akkord von oben nach unten ab.", "en": "Now the chord rolls down from the top." }),
      solved: text({ "de": "Richtig, Dur. Der größere Abstand liegt unten.", "en": "Right, major. The wider gap is at the bottom." })
    },
    together: {
      name: text({ "de": "Gleichzeitig", "en": "Together" }),
      ask: text({ "de": "Alle Töne auf einmal. Klingt es hell, weich oder gespannt?", "en": "All notes at once. Does it sound bright, soft or tense?" }),
      solved: text({ "de": "Richtig, vermindert. Zweimal drei Halbtöne klingen eng und gespannt.", "en": "Right, diminished. Three semitones twice sound narrow and tense." })
    },
    inversion: {
      name: text({ "de": "Umkehrung", "en": "Inversion" }),
      ask: text({ "de": "Ein Dur-Akkord, neu gestapelt. Welcher Akkordton liegt ganz unten?", "en": "A major chord, stacked in a new order. Which chord tone is at the bottom?" }),
      solved: text({ "de": "Richtig, die 1. Umkehrung. Die Terz liegt unten, der Grundton ist nach oben gewandert.", "en": "Right, the 1st inversion. The third is at the bottom, the root has moved to the top." })
    }
  },
  levels: {
    kind: text({ "de": "Übung", "en": "Exercise" }),
    group: text({ "de": "Stufe", "en": "Level" }),
    types: text({ "de": "Akkordtypen", "en": "Chord types" }),
    inversions: text({ "de": "Umkehrungen", "en": "Inversions" }),
    entry: text({ "de": "Einstieg", "en": "Starter" }),
    marked: text({ "de": "Neue Akkorde sind hervorgehoben.", "en": "New chords are highlighted." }),
    typeTexts: {
      entry: text({ "de": "Nur zwei Farben: Dur klingt heller, Moll weicher.", "en": "Just two colors: major sounds brighter, minor softer." }),
      "1": text({ "de": "Die vier Dreiklänge.", "en": "The four triads." }),
      "2": text({ "de": "Mit Septime klingt es voller. Beim Vorhalt ersetzt die Quarte die Terz.", "en": "A seventh makes the sound fuller. In the suspended chord, a fourth replaces the third." }),
      "3": text({ "de": "Vierklänge mit mehr Spannung, dazu der Vorhalt mit Sekunde.", "en": "Seventh chords with more tension, plus the suspended chord with a second." }),
      "4": text({ "de": "Jazzakkorde aus fünf Tönen.", "en": "Jazz chords with five notes." }),
      "5": text({ "de": "Wie in vielen Prüfungen: immer vier Stimmen in Grundstellung, auch mit großer Sexte.", "en": "As in many exams: always four voices in root position, also with an added sixth." })
    },
    inversionTexts: [
      text({ "de": "Ein Dur-Dreiklang, dreimal anders gestapelt. Der tiefste Ton gibt der Stellung ihren Namen.", "en": "One major triad, stacked three ways. The lowest note gives each position its name." }),
      text({ "de": "Dieselben Stellungen, jetzt auch in Moll.", "en": "The same positions, now in minor too." }),
      text({ "de": "Septakkorde haben vier Töne und deshalb eine dritte Umkehrung.", "en": "Seventh chords have four notes, so there is a third inversion." }),
      text({ "de": "Jetzt ist auch der verminderte Dreiklang dabei.", "en": "Now the diminished triad joins in." }),
      text({ "de": "Vier Stimmen in enger Lage. Der tiefste Ton kommt oben noch einmal vor.", "en": "Four voices close together. The lowest note appears again higher up." }),
      text({ "de": "Vier Stimmen in weiter Lage, wie im Chorsatz.", "en": "Four voices spread wide, as in choral writing." })
    ]
  },
  more: {
    "jazz-voicings": text({ "de": "Terz, Septime und Zusatztöne in wechselnden Lagen hören.", "en": "Hear thirds, sevenths and added notes in changing positions." }),
    "chord-type-inversion": text({ "de": "Akkordtyp und tiefsten Ton zugleich bestimmen.", "en": "Name the chord type and the lowest note together." }),
    "midi-chord": text({ "de": "Den angezeigten Akkord auf deinem Keyboard oder der Bildschirm-Klaviatur greifen.", "en": "Play the chord shown on your keyboard or the on-screen piano." })
  }
});
