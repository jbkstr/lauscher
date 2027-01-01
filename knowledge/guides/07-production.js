// Lauscher • Wissen – guides/07-production
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "production", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Produktion & Mixing",
    "en": "How It Works • Production & Mixing",
    "fr": "Mode d’emploi • Production & Mixage",
    "es": "Instrucciones • Producción & mezcla",
    "it": "Istruzioni • Produzione & mix",
    "nl": "Handleiding • Productie & Mixing",
    "da": "Vejledning • Produktion og mixning",
    "no": "Veiledning • Produksjon og miksing",
    "pl": "Instrukcja • Produkcja i miks",
    "cs": "Návod • Produkce a mix",
    "tr": "Rehber • Prodüksiyon & Miks",
    "uk": "Як це працює • Продакшн і зведення",
    "ur": "طریقہ کار • پروڈکشن اور مکسنگ",
    "ar": "كيف يعمل • الإنتاج والمكساج",
    sv: "Guide • Produktion & mixning",
    el: "Οδηγός • Παραγωγή και μίξη",
    fi: "Näin se toimii: Tuotanto ja miksaus",
    pt: "Como funciona • Produção e mixagem",
    ja: "仕組み • 音楽制作とミックス",
    ko: "안내 • 프로덕션과 믹싱",
    hu: "Útmutató • Produkció és keverés"
  }),
  title: text({
    "de": "So funktioniert das Produktions- & Mixing-Training",
    "en": "How Production & Mixing Training Works",
    "fr": "Comment fonctionne l’entraînement Production & Mixage",
    "es": "Cómo funciona el entrenamiento de producción & mezcla",
    "it": "Come funziona l’allenamento di produzione & mix",
    "nl": "Zo werkt de productie- & mixingtraining",
    "da": "Sådan fungerer produktions- og mixetræningen",
    "no": "Slik fungerer produksjons- og miksetreningen",
    "pl": "Jak działa trening produkcji i miksu",
    "cs": "Jak funguje trénink produkce a mixu",
    "tr": "Prodüksiyon & Miks çalışması nasıl işler?",
    "uk": "Як працюють вправи з продакшну й зведення",
    "ur": "پروڈکشن اور مکسنگ کی تربیت کیسے کام کرتی ہے",
    "ar": "كيف يعمل تدريب الإنتاج والمكساج",
    sv: "Så fungerar produktions- & mixträningen",
    el: "Πώς λειτουργεί η εξάσκηση στην παραγωγή και τη μίξη",
    fi: "Näin tuotanto- ja miksausharjoitus toimii",
    pt: "Como funciona o treino de produção e mixagem",
    ja: "音楽制作とミックスの練習の仕組み",
    ko: "프로덕션과 믹싱 연습은 이렇게 해요",
    hu: "Így működik a produkciós és keverési gyakorlat"
  }),
  lead: text({ "de": "Höre heraus, was im Studio an einem Klang verändert wird.", "en": "Hear what changes when a sound is shaped in the studio." }),
  neutral: text({ "de": "Neutral", "en": "Neutral" }),
  withEffect: text({ "de": "Mit Effekt", "en": "With effect" }),
  note: text({ "de": "Mit Kopfhörern hörst du Seiten und Raum am besten. Stell sie nicht zu laut.", "en": "Headphones make sides and space easiest to hear. Keep the volume moderate." }),
  quiz: {
    eq: {
      name: text({ "de": "EQ", "en": "EQ" }),
      ask: text({ "de": "Erst spielt die Band neutral, dann ist ein Bereich lauter. Welcher?", "en": "The band plays neutral first, then one range gets louder. Which one?" }),
      solved: text({ "de": "Richtig. Um 2 kHz liegt der Biss der Gitarre, sie tritt jetzt hervor.", "en": "Right. The guitar's bite sits around 2 kHz, so it now stands out." })
    },
    pan: {
      name: text({ "de": "Panorama", "en": "Panorama" }),
      ask: text({ "de": "Wo steht die Gitarre zwischen links und rechts?", "en": "Where is the guitar between left and right?" }),
      solved: text({ "de": "Richtig, halb rechts. Links ist sie noch zu hören, aber leiser.", "en": "Right, half right. You still hear it on the left, only quieter." })
    },
    depth: {
      name: text({ "de": "Hall", "en": "Reverb" }),
      ask: text({ "de": "Wie weit weg klingt das Klavier?", "en": "How far away does the piano sound?" }),
      solved: text({ "de": "Richtig, hinten. Viel Hall und wenig direkter Klang schaffen Abstand.", "en": "Right, far back. Lots of reverb and little direct sound create distance." })
    },
    comp: {
      name: text({ "de": "Kompression", "en": "Compression" }),
      ask: text({ "de": "Der zweite Mix läuft durch einen Kompressor. Wie stark greift er ein?", "en": "The second mix runs through a compressor. How hard does it work?" }),
      solved: text({ "de": "Richtig, stark. Laute Schläge sind gebremst, leise Stellen rücken nach vorn.", "en": "Right, heavily. Loud hits are held back and quiet parts come forward." })
    }
  },
  exercise: text({ "de": "Übung", "en": "Exercise" }),
  exercises: {
    "prod-tone": text({ "de": "Sinus", "en": "Sine" }),
    "prod-eq-noise": text({ "de": "Pink Noise", "en": "Pink noise" }),
    "prod-soundstage": text({ "de": "Panorama", "en": "Panorama" }),
    "prod-eq-mix": text({ "de": "EQ", "en": "EQ" }),
    "prod-balance": text({ "de": "Balance", "en": "Balance" }),
    "prod-reverb": text({ "de": "Hall", "en": "Reverb" }),
    "prod-comp": text({ "de": "Kompression", "en": "Compression" })
  },
  levels: {
    "prod-tone": [
      text({ "de": "Fünf reine Töne vom Bass bis in die Höhen.", "en": "Five pure tones from bass to treble." }),
      text({ "de": "Neu: Die Töne liegen jetzt je eine Oktave auseinander.", "en": "New: the tones are now one octave apart." }),
      text({ "de": "Neu: engere Abstände und ganz oben 12 kHz.", "en": "New: closer spacing, with 12 kHz at the top." })
    ],
    "prod-eq-noise": [
      text({ "de": "Rauschen enthält alle Tonhöhen. Ein breiter Bereich wird {db} lauter.", "en": "Noise contains every pitch. One wide range gets {db} louder." }),
      text({ "de": "Neu: 63 Hz und 8 kHz. Der Bereich ist schmaler, nur noch {db}.", "en": "New: 63 Hz and 8 kHz. The range is narrower, only {db} now." }),
      text({ "de": "Noch schmaler, {db}. Dazu kommen Bereiche zwischen den Oktaven.", "en": "Narrower still, {db}. Ranges between the octaves join in." })
    ],
    "prod-eq-mix": [
      text({ "de": "Ein Bereich im ganzen Mix ist {db} lauter.", "en": "One range in the whole mix is {db} louder." }),
      text({ "de": "Neu: Der Bereich kann auch leiser sein. Hör den Unterschied bei 1 kHz.", "en": "New: the range can also be quieter. Hear the difference at 1 kHz." }),
      text({ "de": "Neu: 500 Hz und 8 kHz. Die Änderungen sind kleiner.", "en": "New: 500 Hz and 8 kHz. The changes are smaller." }),
      text({ "de": "Nur ein Instrument ist verändert, hier: {instrument}.", "en": "Only one instrument is changed, here: {instrument}." })
    ],
    "prod-soundstage": [
      text({ "de": "Fünf Plätze von ganz links bis ganz rechts, C ist die Mitte.", "en": "Five places from hard left to hard right, C is the center." }),
      text({ "de": "Neu: feinere Plätze zwischen Mitte und Rand.", "en": "New: finer places between center and edge." }),
      text({ "de": "Du stellst die Seite stufenlos ein. Bis {percent} % daneben zählt noch.", "en": "You set the side freely. Up to {percent}% off still counts." }),
      text({ "de": "Drei Instrumente zugleich an ihren Platz stellen.", "en": "Put three instruments in their places at once." })
    ],
    "prod-balance": [
      text({ "de": "Ist das Instrument lauter oder leiser als in der Referenz?", "en": "Is the instrument louder or quieter than in the reference?" }),
      text({ "de": "Neu: Unterschiede von nur {limit}.", "en": "New: differences of just {limit}." }),
      text({ "de": "Du ziehst den Fader, bis der Mix wie die Referenz klingt. Bis {limit} daneben zählt noch.", "en": "You move the fader until the mix sounds like the reference. Up to {limit} off still counts." }),
      text({ "de": "Zwei Instrumente zugleich, jedes mit eigenem Fader.", "en": "Two instruments at once, each with its own fader." })
    ],
    "prod-reverb": [
      text({ "de": "Je mehr Hall und je weniger direkter Klang, desto weiter weg.", "en": "The more reverb and the less direct sound, the farther away." }),
      text({ "de": "Jetzt vier Abstände statt drei.", "en": "Now four distances instead of three." }),
      text({ "de": "Hier zählt der Raum: Wie lange klingt der Hall nach?", "en": "Here it is about the room: how long does the reverb last?" }),
      text({ "de": "Drei Instrumente nach Entfernung ordnen.", "en": "Sort three instruments by distance." })
    ],
    "prod-comp": [
      text({ "de": "Zwei gleich laute Mixe, einer ist komprimiert. Hier ist es B.", "en": "Two equally loud mixes, one of them compressed. Here it is B." }),
      text({ "de": "Wie stark greift der Kompressor ein?", "en": "How hard does the compressor work?" }),
      text({ "de": "Attack: Greift er schnell zu, klingt der Anschlag weich. Langsam lässt er ihn knackig.", "en": "Attack: a fast one softens the hit. A slow one keeps it snappy." }),
      text({ "de": "Drei Charaktere: mit Anschlag, geglättet oder hörbar pumpend.", "en": "Three characters: punchy hits, smoothed out or audibly pumping." })
    ]
  },
  more: {
    "prod-tone": text({ "de": "Einen reinen Ton seiner Frequenz zuordnen.", "en": "Match a pure tone to its frequency." }),
    "prod-eq-noise": text({ "de": "Im Rauschen den angehobenen Bereich finden.", "en": "Find the boosted range in noise." }),
    "prod-balance": text({ "de": "Hören, wie viel lauter oder leiser ein Instrument ist.", "en": "Hear how much louder or quieter an instrument is." })
  }
});
