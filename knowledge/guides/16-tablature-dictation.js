// Lauscher • Wissen – guides/16-tablature-dictation
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-dictation", {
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
    "de": "So funktioniert „Tab-Diktat“",
    "en": "How “Tab dictation” works",
    "fr": "Comment fonctionne « Dictée en tablature »",
    "es": "Cómo funciona «Dictado de tablatura»",
    "it": "Come funziona «Dettato in tablatura»",
    "nl": "Zo werkt “Tabdictee”",
    "da": "Sådan fungerer »Tab-diktat«",
    "no": "Slik fungerer «Tab-diktat»",
    "pl": "Jak działa „Dyktando w tabulaturze”",
    "cs": "Jak funguje „Diktát v tabulatuře“",
    "tr": "“Tab diktesi” nasıl işler?",
    "uk": "Як працює «Табулатурний диктант»",
    "ur": "«ٹیب ڈکٹیشن» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «إملاء التابلاتشر»",
    sv: "Så fungerar ”Tabbdiktat”",
    el: "Πώς λειτουργεί η «Υπαγόρευση ταμπλατούρας»",
    fi: "Näin ”Tabulatuuridiktaatti” toimii",
    pt: "Como funciona “Ditado em tablatura”",
    ja: "「タブ譜の聴音」の仕組み",
    ko: "‘타브 받아쓰기’는 이렇게 해요",
    hu: "Így működik a „Tabdiktálás”"
  }),
  lead: text({ "de": "Du hörst eine kurze Phrase und schreibst sie Ton für Ton als Tab auf.", "en": "You hear a short phrase and write it down note by note as a tab." }),
  quiz: {
    next: {
      name: text({ "de": "Nächster Ton", "en": "Next note" }),
      ask: text({ "de": "Zwei Töne stehen schon da. Wo liegt der dritte?", "en": "Two notes are already there. Where is the third?" }),
      solved: text({ "de": "Richtig, die leere {g}-Saite. Der Ton liegt höher, obwohl die Zahl kleiner ist.", "en": "Right, the open {g} string. The note is higher even though the number is smaller." })
    },
    twin: {
      name: text({ "de": "Zweite Stelle", "en": "Second spot" }),
      ask: text({ "de": "Die Phrase endet auf der leeren {h}-Saite. Wo klingt derselbe Ton noch?", "en": "The phrase ends on the open {h} string. Where else is that same note?" }),
      solved: text({ "de": "Richtig. Beide Stellen klingen gleich hoch, also zählen auch beide.", "en": "Right. Both spots sound the same pitch, so both count." })
    },
    wrongLow: text({ "de": "Dort klingt {note}, das ist zu tief.", "en": "That is {note}, which is too low." }),
    wrongHigh: text({ "de": "Dort klingt {note}, das ist zu hoch.", "en": "That is {note}, which is too high." })
  },
  levels: [
    text({ "de": "Drei oder vier Töne, der erste steht schon da.", "en": "Three or four notes, the first one is given." }),
    text({ "de": "Kleine Melodien aus fünf Tönen, der erste steht da.", "en": "Short melodies of five notes, the first one is given." }),
    text({ "de": "Ein ganzer Takt. Der Rhythmus steht unter den Linien, vier leise Schläge zählen vor.", "en": "A full bar. The rhythm is written below the lines, and four quiet beats count you in." }),
    text({ "de": "Jetzt findest du auch den ersten Ton selbst.", "en": "Now you find the first note yourself too." })
  ],
  pale: text({ "de": "Blasse Zahlen schreibst du selbst. Alle Töne liegen in den fünf Bünden, die du siehst.", "en": "You write the pale numbers yourself. Every note is within the five frets you see." })
});
