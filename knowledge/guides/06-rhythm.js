// Lauscher • Wissen – guides/06-rhythm
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "rhythm", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Rhythmus",
    "en": "How It Works • Rhythm",
    "fr": "Mode d’emploi • Rythme",
    "es": "Instrucciones • Ritmo",
    "it": "Istruzioni • Ritmo",
    "nl": "Handleiding • Ritme",
    "da": "Vejledning • Rytme",
    "no": "Veiledning • Rytme",
    "pl": "Instrukcja • Rytm",
    "cs": "Návod • Rytmus",
    "tr": "Rehber • Ritim",
    "uk": "Як це працює • Ритм",
    "ur": "طریقہ کار • ردھم",
    "ar": "كيف يعمل • الإيقاع",
    sv: "Guide • Rytm",
    el: "Οδηγός • Ρυθμός",
    fi: "Näin se toimii: Rytmi",
    pt: "Como funciona • Ritmo",
    ja: "仕組み • リズム",
    ko: "안내 • 리듬",
    hu: "Útmutató • Ritmus"
  }),
  title: text({
    "de": "So funktioniert das Rhythmus-Training",
    "en": "How Rhythm Training Works",
    "fr": "Comment fonctionne l’entraînement rythmique",
    "es": "Cómo funciona el entrenamiento rítmico",
    "it": "Come funziona l’allenamento ritmico",
    "nl": "Zo werkt de ritmetraining",
    "da": "Sådan fungerer rytmetræningen",
    "no": "Slik fungerer rytmetreningen",
    "pl": "Jak działają ćwiczenia rytmiczne",
    "cs": "Jak funguje trénink rytmu",
    "tr": "Ritim çalışması nasıl işler?",
    "uk": "Як працюють ритмічні тренування",
    "ur": "ردھم کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب الإيقاع",
    sv: "Så fungerar rytmträningen",
    el: "Πώς λειτουργεί η εξάσκηση στον ρυθμό",
    fi: "Näin rytmiharjoitus toimii",
    pt: "Como funciona o treino de ritmo",
    ja: "リズムの練習の仕組み",
    ko: "리듬 연습은 이렇게 해요",
    hu: "Így működik a ritmusgyakorlat"
  }),
  lead: text({ "de": "Hier schulst du dein Taktgefühl: Takte erkennen, Rhythmen aufschreiben und selbst klopfen.", "en": "Here you train your sense of time: recognize meters, write down rhythms and tap them yourself." }),
  quiz: {
    meter: {
      name: text({ "de": "Taktart", "en": "Meter" }),
      ask: text({ "de": "Zwölf Schläge, einige davon betont. Welche Taktart hörst du?", "en": "Twelve beats, some of them accented. Which meter do you hear?" }),
      solved: text({ "de": "Richtig, 3/4. Auf jede betonte Eins folgen zwei leichte Schläge.", "en": "Right, 3/4. Every accented one is followed by two light beats." })
    },
    dictation: {
      name: text({ "de": "Diktat", "en": "Dictation" }),
      ask: text({ "de": "Erst vier Klicks, dann der Rhythmus. Was klingt auf Schlag 3?", "en": "First four clicks, then the rhythm. What do you hear on beat 3?" }),
      solved: text({ "de": "Richtig, zwei Achtel. Sie teilen den Schlag in zwei gleiche Hälften.", "en": "Right, two eighth notes. They split the beat into two equal halves." })
    },
    groove: {
      name: text({ "de": "Groove", "en": "Groove" }),
      ask: text({ "de": "Achte auf die Snare. Welcher Groove ist das?", "en": "Listen for the snare. Which groove is it?" }),
      solved: text({ "de": "Richtig, Backbeat. Die Snare kommt auf 2 und 4.", "en": "Right, backbeat. The snare lands on 2 and 4." })
    }
  },
  levels: {
    kind: text({ "de": "Übung", "en": "Exercise" }),
    group: text({ "de": "Stufe", "en": "Level" }),
    kinds: {
      meter: text({ "de": "Taktart", "en": "Meter" }),
      dictation: text({ "de": "Diktat", "en": "Dictation" }),
      tap: text({ "de": "Klopfen", "en": "Tapping" }),
      groove: text({ "de": "Groove", "en": "Groove" })
    },
    marked: text({ "de": "Neues ist hervorgehoben.", "en": "New ones are highlighted." }),
    texts: {
      meter: [
        text({ "de": "Vier Schläge oder drei?", "en": "Four beats or three?" }),
        text({ "de": "Dazu der knappe 2/4 und der wiegende 6/8.", "en": "Plus the brisk 2/4 and the swaying 6/8." }),
        text({ "de": "Ungerade Takte, gezählt als 3 + 2 und 2 + 2 + 3.", "en": "Odd meters, counted as 3 + 2 and 2 + 2 + 3." })
      ],
      dictation: [
        text({ "de": "Ein Takt, Schlag für Schlag.", "en": "One bar, beat by beat." }),
        text({ "de": "Der Ton auf dem „und“ und drei Töne auf einen Schlag.", "en": "The note on the “and”, and three notes to a beat." }),
        text({ "de": "Sechzehntel, allein und mit Achteln gemischt.", "en": "Sixteenth notes, alone and mixed with eighths." }),
        text({ "de": "Punktierte Noten und Synkopen.", "en": "Dotted notes and syncopation." }),
        text({ "de": "Ab hier suchst du ganze Takte, zuerst zwei im 2/4.", "en": "From here you look for whole bars, starting with two in 2/4." }),
        text({ "de": "Drei Takte im 3/4.", "en": "Three bars in 3/4." }),
        text({ "de": "Vier Takte im 6/8.", "en": "Four bars in 6/8." }),
        text({ "de": "Vier Takte im 4/4, ohne Pausen.", "en": "Four bars in 4/4, without rests." })
      ],
      tap: [
        text({ "de": "Viertel und Pausen.", "en": "Quarter notes and rests." }),
        text({ "de": "Zwei Töne auf einen Schlag, auch im 3/4-Takt.", "en": "Two notes to a beat, in 3/4 as well." }),
        text({ "de": "Offbeats und Triolen. Du musst jetzt genauer treffen.", "en": "Offbeats and triplets. You need to be more precise now." }),
        text({ "de": "Der Klick verstummt, du hältst das Tempo allein.", "en": "The click falls silent, you keep the tempo yourself." })
      ],
      groove: [
        text({ "de": "Jeder Groove betont andere Schläge.", "en": "Each groove accents different beats." }),
        text({ "de": "Eine Kuhglocke schlägt einmal an. Auf welcher Zählzeit?", "en": "A cowbell strikes once. On which count?" }),
        text({ "de": "Kommt die Snare zu früh, genau oder zu spät? Es geht um rund 55 Millisekunden.", "en": "Is the snare early, on time or late? It’s a matter of about 55 milliseconds." }),
        text({ "de": "Dasselbe mit nur rund 28 Millisekunden.", "en": "The same with just about 28 milliseconds." })
      ]
    }
  },
  more: {
    "rhythm-tap": text({ "de": "Hören und auf dem Tap-Pad oder mit der Leertaste nachklopfen.", "en": "Listen, then tap it back on the tap pad or with the space bar." }),
    "rhythm-tap-read": text({ "de": "Noten lesen und klopfen, ohne sie vorher zu hören.", "en": "Read the notes and tap them without hearing them first." }),
    "aural-pulse": text({ "de": "Im Puls mittippen, später auch zwei Takte nachklopfen.", "en": "Tap along with the pulse, later tap back two bars." })
  },
  taps: {
    group: text({ "de": "Markierung", "en": "Mark" }),
    texts: {
      exact: text({ "de": "Du hast den Schlag getroffen.", "en": "You hit the beat." }),
      close: text({ "de": "Etwas zu früh oder zu spät. Der Strich zeigt, wohin du getippt hast. Das zählt noch.", "en": "A little early or late. The line shows where you tapped. It still counts." }),
      missed: text({ "de": "Hier hat dein Tipp gefehlt.", "en": "Your tap was missing here." }),
      extra: text({ "de": "Hier hast du getippt, obwohl kein Ton dran war.", "en": "You tapped here although there was no note." })
    },
    note: text({ "de": "Im Hörbeispiel ist der Holzblock dein Tippen und der Klick das Metronom.", "en": "In the audio example, the woodblock is your tapping and the click is the metronome." })
  }
});
