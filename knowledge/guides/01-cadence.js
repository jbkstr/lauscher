// Lauscher • Wissen – guides/01-cadence
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "cadence", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Kadenzen",
    "en": "How It Works • Cadences",
    "fr": "Mode d’emploi • Cadences",
    "es": "Instrucciones • Cadencias",
    "it": "Istruzioni • Cadenze",
    "nl": "Uitleg • Cadensen",
    "da": "Sådan fungerer det • Kadencer",
    "no": "Slik fungerer det • Kadenser",
    "pl": "Instrukcja • Kadencje",
    "cs": "Návod • Kadence",
    "tr": "Rehber • Kadanslar",
    "uk": "Як це працює • Каданси",
    "ur": "طریقہ کار • کیڈنسز",
    "ar": "كيف يعمل • القفلات الموسيقية",
    sv: "Guide • Kadenser",
    el: "Οδηγός • Πτώσεις",
    fi: "Näin se toimii: Kadenssit",
    pt: "Como funciona • Cadências",
    ja: "仕組み • カデンツ",
    ko: "안내 • 화음 진행",
    hu: "Útmutató • Kadenciák"
  }),
  title: text({
    "de": "So funktioniert das Kadenz-Training",
    "en": "How Cadence Training Works",
    "fr": "Comment fonctionne l’entraînement aux cadences",
    "es": "Cómo funciona el entrenamiento de cadencias",
    "it": "Come funziona l’allenamento sulle cadenze",
    "nl": "Zo werkt de cadenstraining",
    "da": "Sådan fungerer kadencetræningen",
    "no": "Slik fungerer kadenstreningen",
    "pl": "Jak działają ćwiczenia z kadencji",
    "cs": "Jak funguje trénink kadencí",
    "tr": "Kadans çalışması nasıl işler?",
    "uk": "Як влаштовані вправи на каданси",
    "ur": "کیڈنسز کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب القفلات الموسيقية",
    sv: "Så fungerar kadensträningen",
    el: "Πώς λειτουργεί η εξάσκηση στις πτώσεις",
    fi: "Näin kadenssiharjoitus toimii",
    pt: "Como funciona o treino de cadências",
    ja: "カデンツの練習の仕組み",
    ko: "화음 진행 연습은 이렇게 해요",
    hu: "Így működik a kadenciagyakorlat"
  }),
  lead: text({
    "de": "Du hörst eine kurze Akkordfolge und findest heraus, welcher Akkord fehlt oder wie sie endet.",
    "en": "You hear a short chord progression and find out which chord is missing or how it ends."
  }),
  quiz: {
    last: {
      ask: text({ "de": "Hör dir die vier Takte an. Welcher Akkord steht in Takt 4?", "en": "Listen to the four bars. Which chord is in bar 4?" }),
      solved: text({ "de": "Richtig, {V}. Die Dominante klingt offen und will zurück zur Tonika.", "en": "Right, {V}. The dominant sounds open and wants to return to the tonic." })
    },
    random: {
      ask: text({ "de": "Das Fragezeichen kann in jedem Takt stehen. Eine Tonika bleibt immer sichtbar.", "en": "The question mark can be in any bar. One tonic always stays visible." }),
      solved: text({ "de": "Richtig, {vi}. Er ist hier der einzige Mollakkord.", "en": "Right, {vi}. It is the only minor chord here." })
    },
    ending: {
      ask: text({ "de": "Die letzten zwei Takte sind verdeckt. Wie endet die Folge?", "en": "The last two bars are hidden. How does the progression end?" }),
      solved: text({ "de": "Richtig, ein Halbschluss. Die Folge bleibt auf {V} stehen und klingt offen.", "en": "Right, a half cadence. The progression stops on {V} and sounds open." })
    },
    key: {
      ask: text({ "de": "Die Musik beginnt in C-Dur und wechselt dann die Tonart. Wo kommt sie an?", "en": "The music starts in C major, then changes key. Where does it arrive?" }),
      solved: text({ "de": "Richtig, {answer}. Die letzten beiden Akkorde bestätigen die neue Tonart.", "en": "Right, {answer}. The last two chords confirm the new key." })
    },
    endings: {
      authentic: text({ "de": "So klingt der Ganzschluss: {V} → {I}, die Musik ist angekommen. Hör die Aufgabe noch einmal.", "en": "This is an authentic cadence: {V} → {I}, the music has arrived. Listen to the task again." }),
      deceptive: text({ "de": "So klingt der Trugschluss: {V} → {vi}, eine Überraschung. Hör die Aufgabe noch einmal.", "en": "This is a deceptive cadence: {V} → {vi}, a surprise. Listen to the task again." }),
      plagal: text({ "de": "So klingt der Plagalschluss: {IV} → {I}, wie ein „Amen“. Hör die Aufgabe noch einmal.", "en": "This is a plagal cadence: {IV} → {I}, like an “Amen”. Listen to the task again." })
    }
  },
  levels: {
    tonality: text({ "de": "Dur oder Moll", "en": "Major or minor" }),
    group: text({ "de": "Stufe", "en": "Level" }),
    play: text({ "de": "▶ Neue Akkorde anhören", "en": "▶ Hear the new chords" }),
    marked: text({ "de": "Neue Akkorde sind hervorgehoben.", "en": "New chords are highlighted." }),
    major: [
      text({ "de": "Die vier wichtigsten Akkorde der Tonart.", "en": "The four most important chords of the key." }),
      text({ "de": "{ii} und {iii} ergänzen die Akkorde der Tonart.", "en": "{ii} and {iii} complete the chords of the key." }),
      text({ "de": "{V7} zieht noch stärker zur Tonika. {V/V} ist die Dominante der Dominante.", "en": "{V7} pulls even harder towards the tonic. {V/V} is the dominant of the dominant." }),
      text({ "de": "{♭II7} ersetzt die Dominante und rutscht von oben in die Tonika.", "en": "{♭II7} replaces the dominant and slides down into the tonic." }),
      text({ "de": "Jetzt zählt auch, welcher Ton unten liegt. Die kleinen Zahlen nennen die Umkehrung.", "en": "Now it also matters which note is at the bottom. The small numbers name the inversion." })
    ],
    minor: [
      text({ "de": "Auch in Moll ist {V} ein Durakkord. Sein Leitton zieht zur Tonika.", "en": "Even in minor, {V} is a major chord. Its leading tone pulls towards the tonic." }),
      text({ "de": "Die übrigen Akkorde der Tonart. {v} ohne Leitton klingt weicher als {V}.", "en": "The other chords of the key. Without the leading tone, {v} sounds softer than {V}." }),
      text({ "de": "{V7} und {V/V} ziehen stärker. {N6} ist der Neapolitaner, ein Durakkord auf der tiefen zweiten Stufe.", "en": "{V7} and {V/V} pull harder. {N6} is the Neapolitan, a major chord on the lowered second degree." }),
      text({ "de": "{ii7♭5} und {♭II7} bringen Jazzfarben nach Moll.", "en": "{ii7♭5} and {♭II7} bring jazz colors to minor." }),
      text({ "de": "Jetzt zählt auch, welcher Ton unten liegt. Die kleinen Zahlen nennen die Umkehrung.", "en": "Now it also matters which note is at the bottom. The small numbers name the inversion." })
    ]
  },
  more: {
    "aural-cadence": text({ "de": "Erst die Schlussart bestimmen, dann die Akkorde.", "en": "Name the type of ending first, then the chords." }),
    "melody-chords": text({ "de": "Begleitakkorde zu einer Melodie wählen. Oft passen mehrere.", "en": "Choose chords to go with a melody. Often more than one fits." }),
    "jazz-progressions": text({ "de": "Fehlende Akkorde eintragen, von ii–V–I bis zur Tritonussubstitution.", "en": "Fill in missing chords, from ii–V–I to the tritone substitution." }),
    "cadence-dictation": text({ "de": "Vierstimmige Folgen aufschreiben, erst nur Symbole, später auch Bass und Oberstimme.", "en": "Write down four-part progressions, symbols only at first, later bass and top voice too." })
  },
  labels: text({ "de": "Statt I, IV und V kannst du über den Stufen auch T, S und D anzeigen. Eine tiefe Zahl nennt dann den Basston: T₃ heißt Terz im Bass.", "en": "Above the levels you can show T, S and D (German function symbols) instead of I, IV and V. A low number then names the bass note: T₃ means the third is in the bass." })
});
