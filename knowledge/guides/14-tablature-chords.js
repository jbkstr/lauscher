// Lauscher • Wissen – guides/14-tablature-chords
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-chords", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature",
    "fr": "Mode d’emploi • Tablature",
    "es": "Instrucciones • Tablatura",
    "it": "Istruzioni • Tablatura",
    "nl": "Uitleg • Tabulatuur",
    "da": "Vejledning • Tabulatur",
    "no": "Veiledning • Tabulatur",
    "pl": "Instrukcja • Tabulatura",
    "cs": "Návod • Tabulatura",
    "tr": "Rehber • Tablatür",
    "uk": "Як це працює • Табулатура",
    "ur": "طریقہ کار • ٹیبلیچر",
    "ar": "كيف يعمل • التابلاتشر",
    sv: "Guide • Tabulatur",
    el: "Οδηγός • Ταμπλατούρα",
    fi: "Näin se toimii: Tabulatuuri",
    pt: "Como funciona • Tablatura",
    ja: "仕組み • タブ譜",
    ko: "안내 • 타브 악보",
    hu: "Útmutató • Tabulatúra"
  }),
  title: text({
    "de": "So funktioniert „Akkorde im Tab“",
    "en": "How “Chords in tabs” works",
    "fr": "Comment fonctionne « Accords en tablature »",
    "es": "Cómo funciona «Acordes en tablatura»",
    "it": "Come funziona «Accordi in tablatura»",
    "nl": "Zo werkt “Akkoorden in tab”",
    "da": "Sådan fungerer »Akkorder i tab«",
    "no": "Slik fungerer «Akkorder i tab»",
    "pl": "Jak działają „Akordy w tabulaturze”",
    "cs": "Jak fungují „Akordy v tabulatuře“",
    "tr": "“Tabda akorlar” nasıl işler?",
    "uk": "Як працюють «Акорди в табулатурі»",
    "ur": "«ٹیب میں کورڈز» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «التآلفات في التابلاتشر»",
    sv: "Så fungerar ”Ackord i tabb”",
    el: "Πώς λειτουργούν οι «Συγχορδίες στην ταμπλατούρα»",
    fi: "Näin ”Soinnut tabulatuurina” toimii",
    pt: "Como funciona “Acordes na tablatura”",
    ja: "「タブ譜のコード」の仕組み",
    ko: "‘타브 속 코드’는 이렇게 해요",
    hu: "Így működnek az „Akkordok a tabban”"
  }),
  lead: text({ "de": "Ein Akkord steht im Tab als Zahlenbild. Hier lernst du, es auf einen Blick zu erkennen.", "en": "In a tab, a chord is a pattern of numbers. Here you learn to recognize it at a glance." }),
  quiz: {
    grip: {
      name: text({ "de": "Griff", "en": "Shape" }),
      ask: text({ "de": "Zahlen übereinander klingen zusammen. Welcher Akkord ist es?", "en": "Stacked numbers sound together. Which chord is it?" }),
      solved: text({ "de": "Richtig, {9:min}. Die unterste Zahl ist der Grundton. Dasselbe Bild eine Linie tiefer ist {4:maj}.", "en": "Right, {9:min}. The bottom number is the root. The same pattern one line lower is {4:maj}." })
    },
    third: {
      name: text({ "de": "Dur oder Moll", "en": "Major or minor" }),
      ask: text({ "de": "Eine einzige Zahl entscheidet. Welcher Akkord ist es?", "en": "A single number decides. Which chord is it?" }),
      solved: text({ "de": "Richtig, {4:maj}. Mit leerer {g}-Saite statt der 1 wäre es {4:min}.", "en": "Right, {4:maj}. With an open {g} string instead of the 1, it would be {4:min}." })
    },
    broken: {
      name: text({ "de": "Zerlegt", "en": "Broken" }),
      ask: text({ "de": "Zahlen nebeneinander klingen nacheinander. Setze sie im Kopf zum Griff zusammen.", "en": "Numbers side by side sound one after another. Put the shape together in your head." }),
      solved: text({ "de": "Richtig, {0:maj}. Auch hier ist der erste Ton der Grundton.", "en": "Right, {0:maj}. Here too, the first note is the root." })
    }
  },
  levels: [
    text({ "de": "Acht Griffe mit leeren Saiten.", "en": "Eight shapes with open strings." }),
    text({ "de": "Acht offene Griffe mit Septime. Sie bringt Spannung in den Klang.", "en": "Eight open shapes with a seventh, which adds tension to the sound." }),
    text({ "de": "Die Griffe aus Stufe 1 und 2, Ton für Ton gezupft.", "en": "The shapes from levels 1 and 2, picked note by note." }),
    text({ "de": "Die Form wandert am Hals entlang, der Name wandert mit. Ein Powerchord hat keine Terz und ist weder Dur noch Moll.", "en": "The shape moves along the neck and its name moves with it. A power chord has no third, so it is neither major nor minor." })
  ],
  places: text({ "de": "Jeden Akkord gibt es an mehreren Stellen. Mehr Griffe zeigt das Griffbrett unter „Werkzeuge“.", "en": "Every chord can be played in several places. Find more shapes in the fretboard under “Tools”." })
});
