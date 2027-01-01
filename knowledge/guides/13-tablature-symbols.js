// Lauscher • Wissen – guides/13-tablature-symbols
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-symbols", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature",
    "fr": "Mode d’emploi • Tablature",
    "es": "Instrucciones • Tablatura",
    "it": "Istruzioni • Tablatura",
    "nl": "Handleiding • Tabulatuur",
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
    "de": "So funktionieren „Spielzeichen“",
    "en": "How “Playing Symbols” works",
    "fr": "Comment fonctionnent les « Signes de jeu »",
    "es": "Cómo funcionan los «Signos de ejecución»",
    "it": "Come funzionano i «Segni di esecuzione»",
    "nl": "Zo werkt “Speeltekens”",
    "da": "Sådan fungerer »Spilletegn«",
    "no": "Slik fungerer «Spilletegn»",
    "pl": "Jak działają „Znaki wykonawcze”",
    "cs": "Jak fungují „Značky technik“",
    "tr": "“Çalış İşaretleri” nasıl işler?",
    "uk": "Як працюють «Знаки виконання»",
    "ur": "«بجانے کی علامتیں» کیسے کام کرتی ہیں",
    "ar": "كيف يعمل تمرين «علامات العزف»",
    sv: "Så fungerar ”Speltecken”",
    el: "Πώς λειτουργούν τα «Σύμβολα παιξίματος»",
    fi: "Näin ”Soittomerkit” toimii",
    pt: "Como funciona “Sinais da tablatura”",
    ja: "「奏法記号」の仕組み",
    ko: "‘타브 기호’는 이렇게 해요",
    hu: "Így működnek a „Játékjelek”"
  }),
  lead: text({ "de": "Zahlen sagen, wo du greifst. Zeichen sagen, wie der Ton gespielt wird.", "en": "Numbers tell you where to fret. Symbols tell you how the note is played." }),
  quiz: {
    meaning: {
      name: text({ "de": "Zeichen lesen", "en": "Read a symbol" }),
      ask: text({ "de": "Was bedeutet dieses Zeichen?", "en": "What does this symbol mean?" }),
      wrong: text({ "de": "Das passt zu {sign} ({name}).", "en": "That belongs to {sign} ({name})." }),
      solved: text({ "de": "Richtig, ein Bending. Unten siehst du, wie der Ton steigt, ohne dass du neu zupfst.", "en": "Right, a bend. Below you can see the note rise without another pluck." })
    },
    hear: {
      name: text({ "de": "Nach Gehör", "en": "By ear" }),
      ask: text({ "de": "Wie kommt der zweite Ton zustande?", "en": "How is the second note made?" }),
      wrong: text({ "de": "Das wäre {name}: {clue}", "en": "That would be {name}: {clue}" }),
      solved: text({ "de": "Richtig, ein Hammer-on. Nur der erste Ton ist gezupft, der zweite springt hoch.", "en": "Right, a hammer-on. Only the first note is plucked, the second jumps up." })
    }
  },
  quizNote: text({ "de": "In der Übung geht es auch umgekehrt: Bedeutung lesen, Zeichen finden.", "en": "The exercise also works the other way round: read the meaning, find the symbol." }),
  signs: {
    sign: text({ "de": "Zeichen", "en": "Symbol" }),
    group: text({ "de": "Richtung", "en": "Direction" }),
    run: text({ "de": "Aufwärts", "en": "Going up" }),
    down: text({ "de": "Abwärts", "en": "Going down" }),
    tone: text({ "de": "Ein Ton", "en": "One note" })
  },
  legend: text({ "de": "Tabs sind nicht einheitlich. Steht eine Legende dabei, gilt die.", "en": "Tabs are not standardized. If there is a legend, it wins." })
});
