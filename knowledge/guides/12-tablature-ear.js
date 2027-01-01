// Lauscher • Wissen – guides/12-tablature-ear
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-ear", {
  tagClass: "tag-sage",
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
    "de": "So funktioniert „Tab nach Gehör“",
    "en": "How “Tab by ear” works",
    "fr": "Comment fonctionne « Tablature à l’oreille »",
    "es": "Cómo funciona «Tablatura de oído»",
    "it": "Come funziona «Tablatura a orecchio»",
    "nl": "Zo werkt “Tab op het gehoor”",
    "da": "Sådan fungerer »Tab efter gehør«",
    "no": "Slik fungerer «Tab etter gehør»",
    "pl": "Jak działa „Tabulatura ze słuchu”",
    "cs": "Jak funguje „Tabulatura podle sluchu“",
    "tr": "“Kulaktan tab” nasıl işler?",
    "uk": "Як працює «Табулатура на слух»",
    "ur": "«سُن کر ٹیب» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «التابلاتشر بالسمع»",
    sv: "Så fungerar ”Tabb på gehör”",
    el: "Πώς λειτουργεί η «Ταμπλατούρα με το αυτί»",
    fi: "Näin ”Tabulatuuri korvakuulolta” toimii",
    pt: "Como funciona “Tablatura de ouvido”",
    ja: "「耳で選ぶタブ譜」の仕組み",
    ko: "‘귀로 찾는 타브’는 이렇게 해요",
    hu: "Így működik a „Tab hallás után”"
  }),
  lead: text({ "de": "Du hörst eine kurze Phrase und findest den Tab, der dazu passt.", "en": "You hear a short phrase and find the tab that matches it." }),
  quiz: {
    match: {
      name: text({ "de": "Tab finden", "en": "Find the tab" }),
      ask: text({ "de": "Geht die Melodie auf oder ab? Alle drei Tabs beginnen gleich.", "en": "Does the melody go up or down? All three tabs start the same." }),
      solved: text({ "de": "Richtig: {path}. Eine größere Zahl klingt nur auf derselben Saite höher.", "en": "Right: {path}. A bigger number only sounds higher on the same string." })
    },
    error: {
      name: text({ "de": "Fehler finden", "en": "Find the mistake" }),
      ask: text({ "de": "Eine Zahl stimmt nicht. Welcher Ton klingt anders, als er dasteht?", "en": "One number is wrong. Which note sounds different from what is written?" }),
      wrong: text({ "de": "Ton {n} stimmt. Lies beim Hören Zahl für Zahl mit.", "en": "Note {n} is right. Follow the numbers as you listen." }),
      solved: text({ "de": "Richtig. {mistake}", "en": "Right. {mistake}" })
    }
  },
  levels: [
    text({ "de": "Drei oder vier Töne. Achte darauf, wo die Melodie steigt und wo sie fällt.", "en": "Three or four notes. Notice where the melody rises and where it falls." }),
    text({ "de": "Fünf Töne, und die Tabs unterscheiden sich oft nur um ein bis zwei Bünde.", "en": "Five notes, and the tabs often differ by just one or two frets." }),
    text({ "de": "Ein Takt mit vier leisen Schlägen vorab. Hälse und Balken zeigen, welche Töne kurz sind.", "en": "One bar after four quiet beats. Stems and beams show which notes are short." }),
    text({ "de": "Nur ein Tab, und eine Zahl darin ist falsch. Der erste Ton stimmt immer.", "en": "Just one tab, and one number in it is wrong. The first note is always right." })
  ]
});
