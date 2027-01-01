// Lauscher • Wissen – guides/08-modes
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "modes", {
  tagClass: "tag-peach",
  tag: text({
    "de": "Anleitung • Tonleitern & Modi",
    "en": "How It Works • Scales & Modes",
    "fr": "Mode d’emploi • Gammes & Modes",
    "es": "Instrucciones • Escalas & modos",
    "it": "Istruzioni • Scale & modi",
    "nl": "Hoe het werkt • Toonladders & modi",
    "da": "Vejledning • Skalaer og kirketonearter",
    "no": "Veiledning • Skalaer og modi",
    "pl": "Instrukcja • Skale i tryby",
    "cs": "Návod • Stupnice a mody",
    "tr": "Rehber • Diziler & Modlar",
    "uk": "Як це працює • Лади й гами",
    "ur": "طریقہ کار • اسکیلز اور موڈز",
    "ar": "كيف يعمل • السلالم والأنماط",
    sv: "Guide • Skalor & modus",
    el: "Οδηγός • Κλίμακες και τρόποι",
    fi: "Näin se toimii: Asteikot ja moodit",
    pt: "Como funciona • Escalas e modos",
    ja: "仕組み • 音階とモード",
    ko: "안내 • 음계와 선법",
    hu: "Útmutató • Skálák és móduszok"
  }),
  title: text({
    "de": "So funktioniert das Training für Tonleitern & Modi",
    "en": "How Scales & Modes Training Works",
    "fr": "Comment fonctionne l’entraînement aux gammes & modes",
    "es": "Cómo funciona el entrenamiento de escalas & modos",
    "it": "Come funziona l’allenamento su scale & modi",
    "nl": "Zo werkt de training voor toonladders & modi",
    "da": "Sådan fungerer træningen for skalaer og kirketonearter",
    "no": "Slik fungerer treningen for skalaer og modi",
    "pl": "Jak działa trening skal i trybów",
    "cs": "Jak funguje trénink stupnic a modů",
    "tr": "Dizi & mod çalışması nasıl işler?",
    "uk": "Як працює тренування ладів і гам",
    "ur": "اسکیلز اور موڈز کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب السلالم والأنماط",
    sv: "Så fungerar skal- & modusträningen",
    el: "Πώς λειτουργεί η εξάσκηση στις κλίμακες και τους τρόπους",
    fi: "Näin asteikko- ja moodiharjoitus toimii",
    pt: "Como funciona o treino de escalas e modos",
    ja: "音階とモードの練習の仕組み",
    ko: "음계와 선법 연습은 이렇게 해요",
    hu: "Így működik a skálák és móduszok gyakorlata"
  }),
  lead: text({ "de": "Ein Modus ist eine Tonleiter mit eigener Stimmung. Hier lernst du, sie an wenigen Tönen zu erkennen.", "en": "A mode is a scale with its own mood. Here you learn to recognize it by just a few notes." }),
  quiz: {
    scale: {
      name: text({ "de": "Tonleiter", "en": "Scale" }),
      ask: text({ "de": "Zuerst Grundton und Quinte, dann die Tonleiter. Eher Dur oder eher Moll?", "en": "First the root and fifth, then the scale. Closer to major or to minor?" }),
      solved: text({ "de": "Richtig, Mixolydisch. Es klingt wie Dur, nur die Septime liegt tiefer.", "en": "Right, Mixolydian. It sounds like major, only the seventh is lower." })
    },
    char: {
      name: text({ "de": "Charakterton", "en": "Characteristic note" }),
      ask: text({ "de": "Nur eine kurze Wendung. Ein Ton darin verrät den Modus.", "en": "Just a short phrase. One note in it gives the mode away." }),
      solved: text({ "de": "Richtig, Lydisch. Die erhöhte Quarte klingt hell und schwebend.", "en": "Right, Lydian. The raised fourth sounds bright and floating." })
    },
    vamp: {
      name: text({ "de": "Akkordpendel", "en": "Chord loop" }),
      ask: text({ "de": "Jetzt verraten Akkorde die Stimmung. Welcher Modus ist es?", "en": "Now chords reveal the mood. Which mode is it?" }),
      solved: text({ "de": "Richtig, Dorisch. Auf einen Mollakkord folgt ein Durakkord auf der vierten Stufe.", "en": "Right, Dorian. A minor chord is followed by a major chord on the fourth degree." })
    }
  },
  quizNote: text({ "de": "Am Anfang beginnt alles auf C. So hörst du nur den Unterschied zwischen den Modi.", "en": "At first, everything starts on C. That way you only hear the difference between the modes." }),
  levels: {
    kind: text({ "de": "Übung", "en": "Exercise" }),
    group: text({ "de": "Stufe", "en": "Level" }),
    marked: text({ "de": "Neue Modi sind hervorgehoben.", "en": "New modes are highlighted." }),
    play: text({ "de": "▶ Neue Modi anhören", "en": "▶ Hear the new modes" }),
    texts: {
      scale: [
        text({ "de": "Die vier häufigsten. Unter dem Namen steht, was sie von Dur oder Moll unterscheidet.", "en": "The four most common ones. Below each name you see what sets it apart from major or minor." }),
        text({ "de": "Alle sieben Modi, immer ab C.", "en": "All seven modes, always starting on C." }),
        text({ "de": "Dieselben sieben. Jetzt wechselt der Grundton.", "en": "The same seven. Now the root changes." })
      ],
      char: [
        text({ "de": "Drei Modi mit großer Terz, sie klingen nach Dur.", "en": "Three modes with a major third, they sound like major." }),
        text({ "de": "Vier Modi mit kleiner Terz, sie klingen nach Moll.", "en": "Four modes with a minor third, they sound like minor." }),
        text({ "de": "Alle zusammen, dazu harmonisch Moll. Der Grundton wechselt.", "en": "All of them together, plus harmonic minor. The root changes." })
      ],
      vamp: [
        text({ "de": "Vier kurze Akkordfolgen auf C.", "en": "Four short chord progressions on C." }),
        text({ "de": "Alle sechs. Der Grundton wechselt.", "en": "All six. The root changes." })
      ]
    }
  },
  more: {
    "midi-scale": text({ "de": "Die angezeigte Tonleiter Ton für Ton spielen, auch Pentatonik.", "en": "Play the scale shown note by note, pentatonic scales included." })
  }
});
