// Lauscher • Wissen – guides/10-notation
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "notation", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Notation & Notenlesen",
    "en": "How It Works • Notation & Sight-Reading",
    "fr": "Mode d’emploi • Notation & Lecture de notes",
    "es": "Instrucciones • Notación & lectura de notas",
    "it": "Istruzioni • Notazione & lettura delle note",
    "nl": "Uitleg • Notatie & noten lezen",
    "da": "Vejledning • Notation & nodelæsning",
    "no": "Veiledning • Notasjon & notelesing",
    "pl": "Instrukcja • Czytanie nut",
    "cs": "Návod • Notace a čtení not",
    "tr": "Rehber • Notasyon & Nota Okuma",
    "uk": "Як це працює • Нотна грамота",
    "ur": "طریقہ کار • نوٹیشن اور اسٹاف ریڈنگ",
    "ar": "كيف يعمل • التدوين وقراءة النوتة",
    sv: "Guide • Notation & notläsning",
    el: "Οδηγός • Σημειογραφία και ανάγνωση",
    fi: "Näin se toimii: Nuotit ja nuotinluku",
    pt: "Como funciona • Notação e leitura",
    ja: "仕組み • 楽譜と初見読譜",
    ko: "안내 • 기보와 악보 읽기",
    hu: "Útmutató • Kotta és kottaolvasás"
  }),
  title: text({
    "de": "So funktioniert das Notenlesen-Training",
    "en": "How Sight-Reading Training Works",
    "fr": "Comment fonctionne l’entraînement à la lecture de notes",
    "es": "Cómo funciona el entrenamiento de lectura de notas",
    "it": "Come funziona l’allenamento di lettura delle note",
    "nl": "Zo werkt de notenleestraining",
    "da": "Sådan fungerer nodelæsning-træningen",
    "no": "Slik fungerer notelesing-treningen",
    "pl": "Jak działa trening czytania nut",
    "cs": "Jak funguje trénink čtení not",
    "tr": "Nota okuma çalışması nasıl işler?",
    "uk": "Як працює тренування читання з листа",
    "ur": "اسٹاف ریڈنگ کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب قراءة النوتة الفورية",
    sv: "Så fungerar notläsningsträningen",
    el: "Πώς λειτουργεί η εξάσκηση στην ανάγνωση",
    fi: "Näin nuotinlukuharjoitus toimii",
    pt: "Como funciona o treino de leitura",
    ja: "初見読譜の練習の仕組み",
    ko: "악보 읽기 연습은 이렇게 해요",
    hu: "Így működik a kottaolvasó gyakorlat"
  }),
  lead: text({ "de": "Lies Noten, setze sie selbst und schreibe auf, was du hörst.", "en": "Read notes, write them yourself and notate what you hear." }),
  quiz: {
    note: {
      name: text({ "de": "Note", "en": "Note" }),
      ask: text({ "de": "Der Bogen des Violinschlüssels umkreist das {g} auf der zweiten Linie. Welche Note ist das?", "en": "The treble clef curls around {g} on the second line. Which note is this?" }),
      wrong: text({ "de": "Nicht ganz. Zähle vom {g} auf der zweiten Linie aufwärts.", "en": "Not quite. Count up from {g} on the second line." }),
      solved: text({ "de": "Richtig. Linie und Zwischenraum wechseln sich ab: {path}.", "en": "Right. Lines and spaces alternate: {path}." })
    },
    key: {
      name: text({ "de": "Vorzeichen", "en": "Key signature" }),
      ask: text({ "de": "Am Anfang stehen zwei Kreuze. Was heißt das für diese Note?", "en": "There are two sharps at the start. What does that mean for this note?" }),
      wrong: text({ "de": "Schau noch einmal, auf welchem Platz das erste Kreuz steht.", "en": "Look again at where the first sharp sits." }),
      solved: text({ "de": "Richtig, {fis}. Das Kreuz gilt für jedes {f} der Zeile, egal wie hoch.", "en": "Right, {fis}. The sharp applies to every {f} on the staff, however high." })
    },
    interval: {
      name: text({ "de": "Intervall", "en": "Interval" }),
      ask: text({ "de": "Wie weit liegen die beiden Noten auseinander?", "en": "How far apart are these two notes?" }),
      wrong: text({ "de": "Zähle beide Noten und alle Plätze dazwischen mit.", "en": "Count both notes and every position in between." }),
      solved: text({ "de": "Richtig, eine Quinte. Beide Noten zählen mit: {count}.", "en": "Right, a fifth. Both notes count: {count}." })
    },
    chord: {
      name: text({ "de": "Akkord", "en": "Chord" }),
      ask: text({ "de": "Drei Noten übereinander, unten liegt {e}. Welcher Akkord ist es?", "en": "Three stacked notes with {e} at the bottom. Which chord is it?" }),
      wrong: text({ "de": "Zähle die Halbtöne von der unteren zur mittleren Note.", "en": "Count the semitones from the bottom note to the middle one." }),
      solved: text({ "de": "Richtig, {em}. Bis zur mittleren Note sind es drei Halbtöne, also Moll.", "en": "Right, {em}. It is three semitones to the middle note, so the chord is minor." })
    }
  },
  levels: [
    text({ "de": "Linien und Zwischenräume, dazu je eine Note direkt darüber und darunter.", "en": "Lines and spaces, plus one note just above and just below." }),
    text({ "de": "Neu: Noten auf bis zu zwei Hilfslinien.", "en": "New: notes on up to two ledger lines." }),
    text({ "de": "Neu: die dritte Hilfslinie, oben und unten.", "en": "New: the third ledger line, above and below." }),
    text({ "de": "Jetzt tragen Noten auch Kreuze und Bes, mit gewählter Tonart auch Auflösungszeichen.", "en": "Now notes carry sharps and flats too, and naturals if you choose a key." })
  ],
  more: {
    "notation-mixed": text({ "de": "Der Schlüssel wechselt alle drei Noten.", "en": "The clef changes every three notes." }),
    "notation-grand": text({ "de": "Beide Hände zugleich lesen, wie am Klavier.", "en": "Read both hands at once, as at the piano." }),
    "sing-sight": text({ "de": "Startton hören, Noten singen. Das Mikrofon prüft die Höhe.", "en": "Hear the first note, then sing the rest. The microphone checks your pitch." }),
    "notation-build": text({ "de": "Die zweite Note ins System setzen.", "en": "Place the second note on the staff." }),
    "notation-chord-build": text({ "de": "Fehlende Töne über dem Bass ergänzen.", "en": "Add the missing notes above the bass." }),
    "notation-scale-build": text({ "de": "Kreuze und Bes setzen, die noch fehlen.", "en": "Add the sharps and flats that are missing." }),
    "notation-melody-entry": text({ "de": "Melodie hören und fehlende Töne eintragen.", "en": "Hear a melody and fill in the missing notes." }),
    "notation-rhythm-entry": text({ "de": "Rhythmus hören und Takt für Takt aufschreiben.", "en": "Hear a rhythm and write it down bar by bar." }),
    "notation-melody-dictation": text({ "de": "Tonhöhe und Rhythmus selbst schreiben.", "en": "Write both pitch and rhythm yourself." }),
    "notation-two-voice": text({ "de": "Zwei Stimmen hören, erst eine, dann beide notieren.", "en": "Hear two voices and write down one, later both." }),
    "notation-key-id": text({ "de": "Dur und Moll mit gleichen Vorzeichen unterscheiden.", "en": "Tell major and minor with the same signature apart." }),
    "notation-scales": text({ "de": "Den Typ an den Halbtonschritten erkennen.", "en": "Recognize the type by its half steps." }),
    "notation-meter": text({ "de": "Schläge zählen, etwa 2/2 und 4/4 unterscheiden.", "en": "Count beats and tell 2/2 from 4/4, for example." }),
    "notation-symbols": text({ "de": "Zeichen für Lautstärke, Tempo, Spielweise und Ablauf.", "en": "Signs for volume, tempo, articulation and form." }),
    "tab-read": text({ "de": "Zahlen und Griffe für Gitarre und Bass, mit eigenen Anleitungen.", "en": "Numbers and shapes for guitar and bass, with their own guides." })
  }
});
