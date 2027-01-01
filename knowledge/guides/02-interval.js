// Lauscher • Wissen – guides/02-interval
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "interval", {
  tagClass: "tag-peach",
  tag: text({
    "de": "Anleitung • Intervalle",
    "en": "How It Works • Intervals",
    "fr": "Mode d’emploi • Intervalles",
    "es": "Instrucciones • Intervalos",
    "it": "Istruzioni • Intervalli",
    "nl": "Uitleg • Intervallen",
    "da": "Vejledning • Intervaller",
    "no": "Veiledning • Intervaller",
    "pl": "Instrukcja • Interwały",
    "cs": "Návod • Intervaly",
    "tr": "Rehber • Aralıklar",
    "uk": "Як це працює • Інтервали",
    "ur": "طریقہ کار • انٹرولز",
    "ar": "كيف يعمل • المسافات الموسيقية",
    sv: "Guide • Intervall",
    el: "Οδηγός • Διαστήματα",
    fi: "Näin se toimii: Intervallit",
    pt: "Como funciona • Intervalos",
    ja: "仕組み • 音程",
    ko: "안내 • 음정",
    hu: "Útmutató • Hangközök"
  }),
  title: text({
    "de": "So funktioniert das Intervalltraining",
    "en": "How Interval Training Works",
    "fr": "Comment fonctionne l’entraînement aux intervalles",
    "es": "Cómo funciona el entrenamiento de intervalos",
    "it": "Come funziona l’allenamento sugli intervalli",
    "nl": "Zo werkt de intervaltraining",
    "da": "Sådan fungerer intervaltræningen",
    "no": "Slik fungerer intervalltreningen",
    "pl": "Jak działają ćwiczenia z interwałów",
    "cs": "Jak funguje trénink intervalů",
    "tr": "Aralık çalışması nasıl işler?",
    "uk": "Як працюють вправи на інтервали",
    "ur": "انٹرولز کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب المسافات الموسيقية",
    sv: "Så fungerar intervallträningen",
    el: "Πώς λειτουργεί η εξάσκηση στα διαστήματα",
    fi: "Näin intervalliharjoitus toimii",
    pt: "Como funciona o treino de intervalos",
    ja: "音程の練習の仕組み",
    ko: "음정 연습은 이렇게 해요",
    hu: "Így működik a hangközgyakorlat"
  }),
  lead: text({
    "de": "Ein Intervall ist der Abstand zwischen zwei Tönen. Hier lernst du, ihn am Klang zu erkennen.",
    "en": "An interval is the distance between two notes. Here you learn to recognize it by its sound."
  }),
  quiz: {
    up: {
      name: text({ "de": "Aufwärts", "en": "Ascending" }),
      ask: text({ "de": "Zwei Töne nacheinander, der zweite liegt höher. Wie weit ist der Sprung?", "en": "Two notes one after the other, the second one is higher. How big is the leap?" }),
      solved: text({ "de": "Richtig, eine reine Quinte. Sie klingt offen und stabil.", "en": "Right, a perfect fifth. It sounds open and stable." })
    },
    down: {
      name: text({ "de": "Abwärts", "en": "Descending" }),
      ask: text({ "de": "Jetzt liegt der zweite Ton tiefer. Gemessen wird vom oberen Ton aus.", "en": "Now the second note is lower. You measure from the upper note." }),
      solved: text({ "de": "Richtig, eine große Terz. „Groß“ meint die Größe des Intervalls, nicht die Tonart.", "en": "Right, a major third. “Major” describes the size of the interval, not the key." })
    },
    together: {
      name: text({ "de": "Gleichzeitig", "en": "Together" }),
      ask: text({ "de": "Beide Töne klingen zusammen. Verschmelzen sie oder reiben sie sich?", "en": "Both notes sound together. Do they blend or clash?" }),
      solved: text({ "de": "Richtig, eine Oktave. Die beiden Töne verschmelzen fast zu einem.", "en": "Right, an octave. The two notes almost blend into one." })
    },
    pad: {
      name: text({ "de": "Über Grundton-Fläche", "en": "Over a root pad" }),
      ask: text({ "de": "Streicher halten den Grundton, darüber spielt das Klavier den gesuchten Ton. Wie laut beide sind, stellst du in der Übung ein.", "en": "Strings hold the root while the piano plays the target note above it. You can set both volumes in the exercise." }),
      solved: text({ "de": "Richtig, eine große Terz. Über dem liegenden Grundton klingt sie hell und warm.", "en": "Right, a major third. Above the sustained root it sounds bright and warm." })
    }
  },
  quizNote: text({ "de": "Aufgaben mit zwei Tönen nacheinander beginnen zuerst immer auf C. Mit etwas Übung wechselt der Ausgangston.", "en": "Tasks with two notes in a row always start on C at first. With a little practice, the starting note changes." }),
  levels: {
    kind: text({ "de": "Auswahl", "en": "Set" }),
    scope: text({ "de": "Umfang", "en": "Range" }),
    major: text({ "de": "Dur", "en": "Major" }),
    minor: text({ "de": "Moll", "en": "Minor" }),
    range: text({ "de": "Nach Umfang", "en": "By range" }),
    chromatic: text({ "de": "Chromatisch", "en": "Chromatic" }),
    triad: {
      name: text({ "de": "Einsteiger", "en": "Beginner" }),
      text: text({ "de": "Vier Töne, die man gut unterscheiden kann: Ausgangston, Terz, Quinte und Oktave.", "en": "Four notes that are easy to tell apart: starting note, third, fifth and octave." })
    },
    lower: {
      name: text({ "de": "1–4", "en": "1–4" }),
      text: text({ "de": "Die untere Hälfte der Tonleiter.", "en": "The lower half of the scale." })
    },
    upper: {
      name: text({ "de": "5–8", "en": "5–8" }),
      text: text({ "de": "Die obere Hälfte der Tonleiter.", "en": "The upper half of the scale." })
    },
    full: {
      name: text({ "de": "1–8", "en": "1–8" }),
      text: text({ "de": "Die ganze Tonleiter.", "en": "The whole scale." })
    },
    fifth: {
      name: text({ "de": "Bis zur Quinte", "en": "Up to the fifth" }),
      text: text({ "de": "Ohne Prime, wie in vielen Prüfungen.", "en": "Without the unison, as in many exams." })
    },
    octave: {
      name: text({ "de": "Bis zur Oktave", "en": "Up to the octave" }),
      text: text({ "de": "Alle Intervalle bis zur Oktave, noch ohne Tritonus.", "en": "All intervals up to the octave, still without the tritone." })
    },
    tritone: {
      name: text({ "de": "Mit Tritonus", "en": "With the tritone" }),
      text: text({ "de": "Jetzt kommt der Tritonus zwischen Quarte und Quinte dazu.", "en": "Now the tritone joins in, between the fourth and the fifth." })
    },
    all: {
      text: text({ "de": "Alles von der Prime bis zur großen None.", "en": "Everything from the unison up to the major ninth." })
    }
  },
  symbols: {
    group: text({ "de": "Kürzel", "en": "Symbol" }),
    qualities: {
      P: text({ "de": "rein", "en": "perfect" }),
      M: text({ "de": "groß", "en": "major" }),
      m: text({ "de": "klein", "en": "minor" })
    },
    P5: text({ "de": "Prime, Quarte, Quinte und Oktave heißen rein. Bei ihnen gibt es kein Groß und Klein.", "en": "Unison, fourth, fifth and octave are called perfect. They have no major or minor version." }),
    M3: text({ "de": "Der Buchstabe nennt die Größe, die Zahl zählt die Stammtöne. Start- und Zielton zählen mit.", "en": "The letter tells you the size, the number counts the letter names. The first and last note both count." }),
    m3: text({ "de": "Klein ist immer einen Halbton enger als groß.", "en": "Minor is always one semitone narrower than major." }),
    TT: text({ "de": "Der Tritonus liegt genau zwischen Quarte und Quinte.", "en": "The tritone sits exactly between the fourth and the fifth." }),
    note: text({ "de": "In den Einstellungen unter „Musikalische Schreibweise“ wechselst du zwischen deutschen Kürzeln (P, G, k) und internationalen (P, M, m).", "en": "In the settings under “Musical Notation” you can switch between international symbols (P, M, m) and German ones (P, G, k)." })
  },
  more: {
    intonation: text({ "de": "Ist der zweite Ton zu tief, sauber oder zu hoch?", "en": "Is the second note flat, in tune or sharp?" }),
    "inner-hearing": text({ "de": "Stell dir einen Ton vor und prüfe ihn dann.", "en": "Imagine a note, then check it." }),
    "notation-intervals": text({ "de": "Zwei Noten sehen und das Intervall benennen.", "en": "See two notes and name the interval." }),
    "interval-custom": text({ "de": "Grundton, Tonleiter und 2 bis 8 Intervalle selbst wählen.", "en": "Choose the root, the scale and 2 to 8 intervals yourself." }),
    "sing-interval": text({ "de": "Das angezeigte Intervall singen. Das Mikrofon hört zu.", "en": "Sing the interval shown. The microphone listens." }),
    "midi-interval": text({ "de": "Auf deinem Keyboard oder der Bildschirm-Klaviatur spielen.", "en": "Play it on your keyboard or the on-screen piano." })
  }
});
