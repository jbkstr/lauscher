// Lauscher • Wissen – guides/04-melody
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "melody", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Melodien",
    "en": "How It Works • Melodies",
    "fr": "Mode d’emploi • Mélodies",
    "es": "Instrucciones • Melodías",
    "it": "Istruzioni • Melodie",
    "nl": "Uitleg • Melodieën",
    "da": "Vejledning • Melodier",
    "no": "Veiledning • Melodier",
    "pl": "Instrukcja • Melodie",
    "cs": "Návod • Melodie",
    "tr": "Rehber • Melodiler",
    "uk": "Як це працює • Мелодії",
    "ur": "طریقہ کار • دھنیں",
    "ar": "كيف يعمل • الألحان",
    sv: "Guide • Melodier",
    el: "Οδηγός • Μελωδίες",
    fi: "Näin se toimii: Melodiat",
    pt: "Como funciona • Melodias",
    ja: "仕組み • メロディ",
    ko: "안내 • 멜로디",
    hu: "Útmutató • Dallamok"
  }),
  title: text({
    "de": "So funktioniert das Melodie-Training",
    "en": "How Melody Training Works",
    "fr": "Comment fonctionne l’entraînement mélodique",
    "es": "Cómo funciona el entrenamiento melódico",
    "it": "Come funziona l’allenamento melodico",
    "nl": "Zo werkt de melodietraining",
    "da": "Sådan fungerer meloditræningen",
    "no": "Slik fungerer meloditreningen",
    "pl": "Jak działa trening melodyczny",
    "cs": "Jak funguje trénink melodií",
    "tr": "Melodi çalışması nasıl işler?",
    "uk": "Як працює мелодичне тренування",
    "ur": "دھنوں کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب الألحان",
    sv: "Så fungerar meloditräningen",
    el: "Πώς λειτουργεί η εξάσκηση στις μελωδίες",
    fi: "Näin melodiaharjoitus toimii",
    pt: "Como funciona o treino de melodias",
    ja: "メロディの練習の仕組み",
    ko: "멜로디 연습은 이렇게 해요",
    hu: "Így működik a dallamgyakorlat"
  }),
  lead: text({ "de": "Du hörst eine kurze Melodie und findest sie Ton für Ton wieder.", "en": "You hear a short melody and find it again, note by note." }),
  quiz: {
    pitch: {
      name: text({ "de": "Tonhöhe", "en": "Pitch" }),
      ask: text({ "de": "Erst die Tonart, dann ein Vorzähler, dann vier Töne. Welcher fehlt?", "en": "First the key, then a count-in, then four notes. Which one is missing?" }),
      solved: text({ "de": "Richtig, {Fa}. Von {Re} aus springt die Melodie über {Mi} hinweg.", "en": "Right, {Fa}. From {Re}, the melody leaps over {Mi}." })
    },
    value: {
      name: text({ "de": "Notenwert", "en": "Note value" }),
      ask: text({ "de": "Im Kombi-Diktat suchst du auch die Länge. Wie lang ist der erste Ton?", "en": "In the combined dictation you also look for the length. How long is the first note?" }),
      solved: text({ "de": "Richtig, eine punktierte Viertel. Der nächste Ton kommt erst nach dem zweiten Klick.", "en": "Right, a dotted quarter note. The next note only comes after the second click." })
    },
    error: {
      name: text({ "de": "Fehler finden", "en": "Find the error" }),
      ask: text({ "de": "Du hörst die Melodie zweimal. In Fassung B weicht ein Ton ab. Welcher?", "en": "You hear the melody twice. In version B, one note is different. Which one?" }),
      solved: text({ "de": "Richtig, der dritte Ton. In B liegt er eine Stufe höher.", "en": "Right, the third note. In B it is one step higher." })
    }
  },
  levels: {
    group: text({ "de": "Stufe", "en": "Level" }),
    texts: [
      text({ "de": "Vier Töne, von {Do} bis {Fa}.", "en": "Four notes, from {Do} to {Fa}." }),
      text({ "de": "Die obere Hälfte, von {Sol} bis zum hohen {Do}.", "en": "The upper half, from {Sol} to the high {Do}." }),
      text({ "de": "Alle Töne der Tonart.", "en": "All the notes of the key." }),
      text({ "de": "Harmonisch Moll. {Ti} führt zurück zum {Do}.", "en": "Harmonic minor. {Ti} leads back to {Do}." }),
      text({ "de": "Längere Melodien in Dur, mit Sprüngen wie in diesem Beispiel.", "en": "Longer melodies in major, with leaps like in this example." }),
      text({ "de": "Längere Melodien in harmonisch Moll.", "en": "Longer melodies in harmonic minor." })
    ],
    note: text({ "de": "Über den Stufen stellst du ein, ob die Tonart wechselt und ob die Melodie über mehrere Oktaven geht.", "en": "Above the levels you choose whether the key changes and whether the melody spans several octaves." })
  },
  more: {
    rhythmic: text({ "de": "Die Notenwerte stehen schon da, du suchst die Tonhöhen.", "en": "The note values are already there, you look for the pitches." }),
    "phrase-features": text({ "de": "Lauter oder leiser, gebunden oder abgesetzt, Dur oder Moll?", "en": "Louder or softer, smooth or detached, major or minor?" }),
    "aural-features": text({ "de": "Eine Melodie, zwei Fragen dazu.", "en": "One melody, two questions about it." }),
    "voice-listening": text({ "de": "Mehrere Stimmen klingen zugleich. Finde eine davon im Notenbild.", "en": "Several voices sound at once. Find one of them in the notation." }),
    "jazz-phrases": text({ "de": "Kurze Jazzmotive erkennen, ergänzen und aufschreiben.", "en": "Recognize, complete and write down short jazz motifs." }),
    "sing-melody": text({ "de": "Eine kurze Melodie nachsingen. Das Mikrofon hört zu.", "en": "Sing a short melody back. The microphone listens." }),
    "sing-voice": text({ "de": "Eine Stimme aus mehreren heraushören und singen.", "en": "Pick one voice out of several and sing it." })
  }
});
