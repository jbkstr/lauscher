// Lauscher • Wissen – guides/11-tablature
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature", {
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
    "de": "So funktioniert „Tabs lesen“",
    "en": "How “Reading tabs” works",
    "fr": "Comment fonctionne « Lire des tablatures »",
    "es": "Cómo funciona «Leer tablaturas»",
    "it": "Come funziona «Leggere le tablature»",
    "nl": "Zo werkt “Tabs lezen”",
    "da": "Sådan fungerer »Læs tabulatur«",
    "no": "Slik fungerer «Lese tabs»",
    "pl": "Jak działa „Czytanie tabulatury”",
    "cs": "Jak funguje „Čtení tabulatur“",
    "tr": "“Tab okuma” nasıl işler?",
    "uk": "Як працює «Читання табулатури»",
    "ur": "«ٹیب پڑھنا» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «قراءة التابلاتشر»",
    sv: "Så fungerar ”Läsa tabbar”",
    el: "Πώς λειτουργεί η «Ανάγνωση ταμπλατούρας»",
    fi: "Näin ”Tabulatuurin luku” toimii",
    pt: "Como funciona “Ler tablaturas”",
    ja: "「タブ譜を読む」の仕組み",
    ko: "‘타브 읽기’는 이렇게 해요",
    hu: "Így működik a „Tabok olvasása”"
  }),
  lead: text({
    "de": "Ein Tab zeigt dir, wo du greifst. Hier lernst du, dazu Saite und Ton zu nennen.",
    "en": "A tab shows you where to play. Here you learn to name the string and the note.",
    "fr": "Une tablature te montre où poser les doigts. Ici, tu apprends à nommer la corde et la note.",
    "es": "Una tablatura te muestra dónde poner los dedos. Aquí aprendes a nombrar la cuerda y la nota.",
    "it": "Una tablatura ti mostra dove mettere le dita. Qui impari a dire il nome della corda e della nota.",
    "nl": "Een tab laat je zien waar je moet spelen. Hier leer je de snaar en de noot te benoemen.",
    "da": "En tab viser dig hvor du skal tage greb. Her lærer du at navngiv streng og tone.",
    "no": "En tab viser deg hvor du skal ta grep. Her lærer du å navngi streng og tone.",
    "pl": "Tabulatura pokazuje, gdzie położyć palce. Tutaj uczysz się nazywać strunę i dźwięk.",
    "cs": "Tabulatura ti ukáže, kam sáhnout. Tady se naučíš pojmenovat k tomu strunu a tón.",
    "tr": "Tab, parmaklarını nereye koyacağını gösterir. Burada teli ve notayı söylemeyi öğrenirsin.",
    "uk": "Табулатура показує, де притискати струни. Тут ти вчишся називати струну й ноту.",
    "ur": "ٹیب دکھاتا ہے کہ انگلیاں کہاں رکھنی ہیں۔ یہاں آپ تار اور سُر کا نام بتانا سیکھتے ہیں۔",
    "ar": "يريك التابلاتشر أين تضع أصابعك. هنا تتعلّم تسمية الوتر والنغمة.",
    sv: "En tabb visar var du ska spela. Här lär du dig att namnge strängen och tonen.",
    el: "Η ταμπλατούρα δείχνει πού πιάνεις. Εδώ μαθαίνεις να λες τη χορδή και τη νότα.",
    fi: "Tabulatuuri näyttää, mistä kohdasta soitat. Täällä opit nimeämään kielen ja sävelen.",
    pt: "A tablatura mostra onde tocar. Aqui você aprende a dizer o nome da corda e da nota.",
    ja: "タブ譜は、弾く場所を示します。ここでは、弦と音の名前を答えられるようになります。",
    ko: "타브는 어디를 짚는지 보여 줘요. 여기서는 그 줄과 음을 말하는 법을 배워요.",
    hu: "A tab megmutatja, hol kell lefognod. Itt megtanulod megnevezni hozzá a húrt és a hangot."
  }),
  quiz: {
    string: {
      name: text({ "de": "Saite finden", "en": "Find the string" }),
      ask: text({ "de": "Gefragt ist immer die erste, kräftige Zahl. Auf welcher Saite liegt sie?", "en": "The question is always about the first, bold number. Which string is it on?" }),
      wrong: text({ "de": "Nicht ganz. Zähl die Linien von oben: Saite 1 ist die höchste.", "en": "Not quite. Count the lines from the top: string 1 is the highest." }),
      solved: text({ "de": "Richtig, die {string}-Saite. Die höchste Saite liegt im Tab oben, auf dem Bild darunter auch.", "en": "Right, the {string} string. The highest string is at the top of the tab, and in the picture below too." })
    },
    note: {
      name: text({ "de": "Ton finden", "en": "Find the note" }),
      ask: text({ "de": "Ab Stufe 2 suchst du den Ton. Zähl von der leeren Saite aufwärts, jeder Bund ist ein Halbton.", "en": "From level 2 you look for the note. Count up from the open string, each fret is a semitone." }),
      wrong: text({ "de": "Nicht ganz. Die leere Saite heißt A, von dort sind es drei Bünde aufwärts.", "en": "Not quite. The open string is A, and from there it is three frets up." }),
      solved: text({ "de": "Richtig, {note}: {path}. Die Oktave spielt keine Rolle.", "en": "Right, {note}: {path}. The octave does not matter." })
    }
  },
  quizNote: text({ "de": "Nach einem Fehler zeigt dir die Übung den Zählweg. Dieselbe Stelle kommt später noch einmal.", "en": "After a mistake, the exercise shows you how to count. The same spot comes back later." }),
  levels: {
    group: text({ "de": "Stufe", "en": "Level" }),
    texts: [
      text({ "de": "Jede Linie ist eine Saite. Der Ton heißt wie die Saite.", "en": "Each line is a string. The note has the same name as the string." }),
      text({ "de": "Nur Stammtöne, also ohne ♯ und ♭.", "en": "Natural notes only, without ♯ or ♭." }),
      text({ "de": "Alle Töne bis zum 4. Bund. Die hellen Felder liegen zwischen zwei Stammtönen.", "en": "All notes up to fret 4. The light ones lie between two natural notes." }),
      text({ "de": "Der 5. Bund klingt wie die nächsthöhere leere Saite, auf der G-Saite schon der 4. Im 12. Bund beginnt der Name der Saite von vorn.", "en": "Fret 5 sounds like the next higher open string, on the G string it is fret 4. At fret 12 the string’s own name comes round again." })
    ],
    bass4: text({ "de": "Der 5. Bund klingt wie die nächsthöhere leere Saite. Im 12. Bund beginnt der Name der Saite von vorn.", "en": "Fret 5 sounds like the next higher open string. At fret 12 the string’s own name comes round again." })
  }
});
