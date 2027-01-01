// Lauscher • Wissen – guides/09-warmup
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "warmup", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Singen",
    "en": "How It Works • Vocal Warmup",
    "fr": "Mode d’emploi • Échauffement vocal",
    "es": "Instrucciones • Calentamiento vocal",
    "it": "Istruzioni • Riscaldamento vocale",
    "nl": "Hoe het werkt • Stemopwarming",
    "da": "Vejledning • Sang",
    "no": "Veiledning • Sang",
    "pl": "Instrukcja • Rozgrzewka głosowa",
    "cs": "Návod • Zpěv",
    "tr": "Rehber • Ses Isıtma",
    "uk": "Як це працює • Вокальна розспівка",
    "ur": "طریقہ کار • ووکل وارم اپ",
    "ar": "كيف يعمل • الإحماء الصوتي",
    sv: "Guide • Sång",
    el: "Οδηγός • Τραγούδι",
    fi: "Näin se toimii: Laulaminen",
    pt: "Como funciona • Aquecimento vocal",
    ja: "仕組み • 発声練習",
    ko: "안내 • 노래",
    hu: "Útmutató • Éneklés"
  }),
  title: text({
    "de": "So funktioniert das Singen- & Stimmtraining",
    "en": "How the Guided Vocal Warmup Works",
    "fr": "Comment fonctionne l’échauffement vocal guidé",
    "es": "Cómo funciona el calentamiento vocal guiado",
    "it": "Come funziona il riscaldamento vocale guidato",
    "nl": "Zo werkt de begeleide stemopwarming",
    "da": "Sådan fungerer sang- og stemmetræningen",
    "no": "Slik fungerer sang- og stemmetreningen",
    "pl": "Jak przebiega prowadzona rozgrzewka głosowa",
    "cs": "Jak funguje trénink zpěvu a hlasu",
    "tr": "Rehberli ses ısıtma nasıl işler?",
    "uk": "Як проходить керована розспівка",
    "ur": "رہنمائی والا ووکل وارم اپ کیسے کام کرتا ہے",
    "ar": "كيف يعمل الإحماء الصوتي الموجَّه",
    sv: "Så fungerar sång- & rösträningen",
    el: "Πώς λειτουργεί το καθοδηγούμενο ζέσταμα φωνής",
    fi: "Näin ohjattu äänenavaus toimii",
    pt: "Como funciona o aquecimento vocal guiado",
    ja: "発声ウォーミングアップの仕組み",
    ko: "노래와 발성 연습은 이렇게 해요",
    hu: "Így működik az ének- és hangképző gyakorlat"
  }),
  lead: text({ "de": "Lauscher führt dich durchs Einsingen, vom ruhigen Atem bis zum vollen Klang.", "en": "Lauscher guides you through your warmup, from calm breathing to a full sound." }),
  phases: {
    group: text({ "de": "Phase", "en": "Phase" }),
    texts: {
      breath: text({ "de": "Atme im Tempo der Kugel, tief in den Bauch. Die Schultern bleiben locker.", "en": "Breathe at the pace of the orb, deep into your belly. Keep your shoulders loose." }),
      resonance: text({ "de": "Summen und Sirenen. Gleite ohne Stufen und ohne Druck hinauf und wieder hinab.", "en": "Humming and sirens. Glide up and back down without steps and without pressure." }),
      arpeggio: text({ "de": "Arpeggios und Tonleitern. Nach jeder Runde wandern sie einen Halbton weiter.", "en": "Arpeggios and scales. After each round they move on by a semitone." }),
      choir: text({ "de": "Vokale angleichen und einstimmen. Der Schlussakkord wächst vom Bass bis zum Sopran.", "en": "Match your vowels and tune in. The final chord grows from bass to soprano." })
    }
  },
  range: {
    group: text({ "de": "Tonumfang", "en": "Vocal range" }),
    play: text({ "de": "▶ Tiefster und höchster Ton", "en": "▶ Lowest and highest note" }),
    texts: {
      mixed: text({ "de": "Ein guter Anfang, wenn du deine Stimmlage nicht kennst. Tiefe Stimmen singen eine Oktave tiefer.", "en": "A good start if you don’t know your voice type. Low voices sing an octave lower." }),
      other: text({ "de": "Passt, wenn du beide Töne ohne Druck singen kannst.", "en": "It fits if you can sing both notes without straining." })
    },
    note: text({ "de": "Du kannst den Tonumfang jederzeit wechseln, auch mitten im Programm.", "en": "You can change the range at any time, even in the middle of a program." })
  },
  keyboard: text({ "de": "Auf der Klaviatur in der Übung spielst du einzelne Töne zum Mitsingen.", "en": "On the keyboard in the exercise you can play single notes to sing along with." })
});
