// Lauscher • Wissen – copy/counterpoint
"use strict";

registerData("COUNTERPOINT_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "1. Was ist Kontrapunkt?",
    "en": "1. What Is Counterpoint?",
    "fr": "1. Qu’est-ce que le contrepoint ?",
    "es": "1. ¿Qué es el contrapunto?",
    "it": "1. Che cos’è il contrappunto?",
    "nl": "1. Wat is contrapunt?",
    "da": "1. Hvad er kontrapunkt?",
    "no": "1. Hva er kontrapunkt?",
    "pl": "1. Czym jest kontrapunkt?",
    "cs": "1. Co je kontrapunkt?",
    "tr": "1. Kontrpuan nedir?",
    "uk": "1. Що таке контрапункт?",
    "ur": "1. کاؤنٹرپوائنٹ کیا ہے؟",
    "ar": "1. ما هو الكونترابنط؟",
    sv: "1. Vad är kontrapunkt?",
    el: "1. Τι είναι η αντίστιξη;",
    fi: "1. Mitä kontrapunkti on?",
    pt: "1. O que é contraponto?",
    ja: "1. 対位法とは？",
    ko: "1. 대위법이란?",
    hu: "1. Mi az ellenpont?"
  }),
  sec1Chip: "Punctus contra punctum",
  sec1Title: text({
    "de": "Wenn zwei Melodien ein gleichberechtigtes Gespräch führen",
    "en": "When Two Melodies Hold an Equal Conversation",
    "fr": "Quand deux mélodies dialoguent d’égal à égal",
    "es": "Cuando dos melodías conversan de igual a igual",
    "it": "Quando due melodie dialogano alla pari",
    "nl": "Wanneer twee melodieën een gelijkwaardig gesprek voeren",
    "da": "Når to melodier fører en ligeværdig samtale",
    "no": "Når to melodier fører en likeverdig samtale",
    "pl": "Gdy dwie melodie prowadzą równorzędną rozmowę",
    "cs": "Když dvě melodie vedou rovnocenný rozhovor",
    "tr": "İki melodi eşit bir sohbete girdiğinde",
    "uk": "Коли дві мелодії ведуть рівноправний діалог",
    "ur": "جب دو دھنیں برابر کی گفتگو کرتی ہیں",
    "ar": "عندما يتحاور لحنان على قدم المساواة",
    sv: "När två melodier samtalar på lika villkor",
    el: "Όταν δύο μελωδίες συζητούν ισότιμα",
    fi: "Kun kaksi melodiaa keskustelee tasavertaisina",
    pt: "Quando duas melodias conversam de igual para igual",
    ja: "2つのメロディが対等に語り合うとき",
    ko: "두 멜로디가 나란히 나누는 대화",
    hu: "Amikor két dallam egyenrangú beszélgetést folytat"
  }),
  sec1Lead: text({
    "de": "<strong>Kontrapunkt</strong> kommt vom lateinischen <em>punctus contra punctum</em>, „Punkt gegen Punkt“ (Punkt = Note). Statt einer Melodie mit Begleitung verflechten sich <strong>zwei oder mehr eigenständige Linien</strong>. Jede bleibt für sich singbar, zusammen ergeben sie schlüssige Harmonien.",
    "en": "<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony."
  }),
  sec1Aria: text({
    "de": "Satzart",
    "en": "Texture"
  }),
  sec1Options: {
    homo: text({
      "de": "Homophonie",
      "en": "Homophony"
    }),
    poly: text({
      "de": "Kontrapunkt",
      "en": "Counterpoint"
    })
  },
  sec1Captions: {
    homo: text({
      "de": "<strong>Eine Linie führt (vertikal gedacht).</strong> Die übrigen Stimmen liegen als Akkorde darunter. Ideal, wenn der Text im Mittelpunkt steht.",
      "en": "<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage."
    }),
    poly: text({
      "de": "<strong>Zwei Linien, gleichberechtigt (horizontal gedacht, Polyphonie).</strong> Jede hat eigene Kontur und eigenen Rhythmus. Das Ohr kann einer Stimme folgen oder beiden zusammen.",
      "en": "<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."
    })
  },
  sec2Tag: text({
    "de": "2. Die 4 Stimmbewegungen",
    "en": "2. The 4 Types of Motion",
    "fr": "2. Les 4 mouvements mélodiques",
    "es": "2. Los 4 movimientos de voces",
    "it": "2. I 4 moti delle parti",
    "nl": "2. De 4 stembewegingen",
    "da": "2. De 4 stemmebevægelser",
    "no": "2. De 4 stemmebevegelsene",
    "pl": "2. 4 rodzaje ruchu głosów",
    "cs": "2. Čtyři druhy pohybu hlasů",
    "tr": "2. 4 ses hareketi türü",
    "uk": "2. 4 види руху голосів",
    "ur": "2. آوازوں کی 4 حرکات",
    "ar": "2. حركات الأصوات الأربع",
    sv: "2. De 4 stämrörelserna",
    el: "2. Τα 4 είδη κίνησης",
    fi: "2. Äänten 4 liikettä",
    pt: "2. Os 4 tipos de movimento",
    ja: "2. 4種類の進行",
    ko: "2. 성부 움직임 4가지",
    hu: "2. A 4 szólammozgás"
  }),
  sec2Chip: text({
    "de": "Das Bewegungs-ABC",
    "en": "The Voice-Leading ABC",
    "fr": "L’ABC de la conduite des voix",
    "es": "El ABC de la conducción",
    "it": "L’ABC della condotta vocale",
    "nl": "Het ABC van stemvoering",
    "da": "Stemmeføringens ABC",
    "no": "Stemmeføringens ABC",
    "pl": "Abecadło prowadzenia głosów",
    "cs": "Abeceda pohybu",
    "tr": "Ses yürüyüşünün ABC’si",
    "uk": "Абетка голосоведення",
    "ur": "آوازوں کی رہنمائی کی بنیادی باتیں",
    "ar": "أبجدية قيادة الأصوات",
    sv: "Stämföringens ABC",
    el: "Το αλφάβητο της κίνησης",
    fi: "Äänenkuljetuksen aakkoset",
    pt: "O ABC da condução de vozes",
    ja: "声部の動きの基礎",
    ko: "움직임의 기본",
    hu: "A mozgások ábécéje"
  }),
  sec2Title: text({
    "de": "Wie sich zwei Stimmen zueinander bewegen können",
    "en": "How Two Voices Can Move Relative to Each Other",
    "fr": "Comment deux voix peuvent évoluer l’une par rapport à l’autre",
    "es": "Cómo pueden moverse dos voces entre sí",
    "it": "Come due voci possono muoversi l’una rispetto all’altra",
    "nl": "Hoe twee stemmen ten opzichte van elkaar kunnen bewegen",
    "da": "Hvordan to stemmer kan bevæge sig i forhold til hinanden",
    "no": "Hvordan to stemmer kan bevege seg i forhold til hverandre",
    "pl": "Jak dwa głosy mogą poruszać się względem siebie",
    "cs": "Jak se dva hlasy mohou vůči sobě pohybovat",
    "tr": "İki ses birbirine göre nasıl hareket edebilir?",
    "uk": "Як два голоси можуть рухатися відносно один одного",
    "ur": "دو آوازیں ایک دوسرے کے مقابل کیسے حرکت کرتی ہیں",
    "ar": "كيف يمكن لصوتين أن يتحركا بالنسبة لبعضهما",
    sv: "Så kan två stämmor röra sig i förhållande till varandra",
    el: "Πώς κινούνται δύο φωνές η μία σε σχέση με την άλλη",
    fi: "Miten kaksi ääntä voi liikkua toistensa suhteen",
    pt: "Como duas vozes podem se mover uma em relação à outra",
    ja: "2つの声部の動き方",
    ko: "두 성부는 서로 어떻게 움직일 수 있을까요?",
    hu: "Hogyan mozoghat két szólam egymáshoz képest"
  }),
  sec2Lead: text({
    "de": "Gehen zwei Stimmen zum nächsten Ton, gibt es <strong>vier Bewegungsarten</strong>. Sie entscheiden, ob die Stimmen verschmelzen oder eigenständig bleiben. Die Zahlen unten nennen das Intervall: 3 ist eine Terz, 8 eine Oktave.",
    "en": "When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave."
  }),
  sec2Aria: text({
    "de": "Bewegungsart",
    "en": "Type of motion"
  }),
  sec2Options: {
    contrary: text({
      "de": "Gegenbewegung",
      "en": "Contrary"
    }),
    oblique: text({
      "de": "Seitenbewegung",
      "en": "Oblique"
    }),
    parallel: text({
      "de": "Parallelbewegung",
      "en": "Parallel"
    }),
    similar: text({
      "de": "Gerade Bewegung",
      "en": "Similar"
    })
  },
  sec2Captions: {
    contrary: text({
      "de": "<strong>Eine steigt, die andere fällt</strong> (<em>motus contrarius</em>). Das Herzstück des Kontrapunkts: größte Unabhängigkeit und Weite.",
      "en": "<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space."
    }),
    oblique: text({
      "de": "<strong>Eine bleibt liegen, die andere bewegt sich</strong> (<em>motus obliquus</em>). Das schafft Ruhe und Orientierung und ist die Grundlage für Vorhalte.",
      "en": "<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions."
    }),
    parallel: text({
      "de": "<strong>Gleiche Richtung, gleicher Abstand</strong> (<em>motus parallelus</em>). In Terzen und Sexten klingt das warm und voll, in Quinten und Oktaven verschmelzen die Stimmen zu stark.",
      "en": "<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly."
    }),
    similar: text({
      "de": "<strong>Gleiche Richtung, anderer Abstand</strong> (<em>motus rectus</em>), hier Terz und Sexte im Wechsel. Sparsam eingesetzt hält sie die Balance.",
      "en": "<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."
    })
  },
  sec3Tag: text({
    "de": "3. Konsonanz & Parallelen-Verbot",
    "en": "3. Consonance & Parallel Fifths",
    "fr": "3. Consonance & quintes parallèles",
    "es": "3. Consonancia y quintas paralelas",
    "it": "3. Consonanza e quinte parallele",
    "nl": "3. Consonantie & parallelverbod",
    "da": "3. Konsonans & parallelkvinter",
    "no": "3. Konsonans & parallellkvinter",
    "pl": "3. Konsonans i zakaz paraleli",
    "cs": "3. Konsonance a zákaz paralel",
    "tr": "3. Uyum ve paralel beşli yasağı",
    "uk": "3. Консонанс і заборона паралелей",
    "ur": "3. ہم آہنگی اور متوازی ففتھ کی ممانعت",
    "ar": "3. التآلف ومنع الخامسات المتوازية",
    sv: "3. Konsonans & parallellförbud",
    el: "3. Συμφωνία και παράλληλες πέμπτες",
    fi: "3. Konsonanssi ja rinnakkaiskvintit",
    pt: "3. Consonância e quintas paralelas",
    ja: "3. 協和と平行5度",
    ko: "3. 협화와 병행 금지",
    hu: "3. Konszonancia és a párhuzamok tilalma"
  }),
  sec3Chip: text({
    "de": "Akustik statt Bürokratie",
    "en": "Acoustics, Not Bureaucracy"
  }),
  sec3Title: text({
    "de": "Warum parallele Quinten und Oktaven im Kontrapunkt verboten sind",
    "en": "Why Parallel Fifths and Octaves Are Avoided in Counterpoint",
    "fr": "Pourquoi les quintes et octaves parallèles sont évitées",
    "es": "Por qué se evitan las quintas y octavas paralelas",
    "it": "Perché si evitano quinte e ottave parallele nel contrappunto",
    "nl": "Waarom parallelle kwinten en octaven in contrapunt worden vermeden",
    "da": "Hvorfor parallelkvinter og -oktaver undgås i kontrapunkt",
    "no": "Hvorfor parallellkvinter og -oktaver unngås i kontrapunkt",
    "pl": "Dlaczego unika się równoległych kwint i oktaw",
    "cs": "Proč jsou paralelní kvinty a oktávy v kontrapunktu zakázané",
    "tr": "Kontrpuanda paralel beşli ve oktavlardan neden kaçınılır?",
    "uk": "Чому в контрапункті уникають паралельних квінт і октав",
    "ur": "کاؤنٹرپوائنٹ میں متوازی ففتھ اور آکٹیو سے کیوں بچا جاتا ہے؟",
    "ar": "لماذا تُتجنّب الخامسات والأوكتافات المتوازية في الكونترابنط",
    sv: "Varför parallella kvinter och oktaver undviks i kontrapunkt",
    el: "Γιατί στην αντίστιξη αποφεύγονται οι παράλληλες πέμπτες και οκτάβες",
    fi: "Miksi kontrapunktissa vältetään rinnakkaisia kvinttejä ja oktaaveja",
    pt: "Por que o contraponto evita quintas e oitavas paralelas",
    ja: "対位法で平行5度と平行8度を避ける理由",
    ko: "대위법에서 병행5도와 병행8도를 피하는 까닭",
    hu: "Miért tilos az ellenpontban a kvint- és oktávpárhuzam"
  }),
  sec3Lead: text({
    "de": "Die Regeln des Kontrapunkts haben ein Ziel: <strong>Jede Stimme soll klar hörbar und selbstständig bleiben.</strong> Vergleiche zwei Oberstimmen über derselben Unterstimme.",
    "en": "The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice."
  }),
  sec3Aria: text({
    "de": "Oberstimme",
    "en": "Upper voice"
  }),
  sec3Options: {
    fifths: text({
      "de": "Parallele Quinten",
      "en": "Parallel Fifths"
    }),
    contrary: text({
      "de": "Gegenbewegung",
      "en": "Contrary Motion"
    })
  },
  sec3Captions: {
    fifths: text({
      "de": "<strong>Immer 5: Die Oberstimme wird zur Kopie.</strong> Beide Linien verschmelzen im Ohr kurzzeitig zu einer einzigen, hohl klingenden Stimme. Die Mehrstimmigkeit bricht zusammen.",
      "en": "<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses."
    }),
    contrary: text({
      "de": "<strong>Jede Linie behält ihr Gesicht.</strong> Die eine erreicht ihren höchsten Ton, während die andere am tiefsten steht. Auch der Rhythmus kann trennen: Ruht eine Stimme auf einem langen Ton, darf die andere aufblühen.",
      "en": "<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."
    })
  },
  sec3OvertoneTitle: text({
    "de": "Warum Quinten verschmelzen",
    "en": "Why Fifths Fuse"
  }),
  sec3OvertoneText: text({
    "de": "Jeder Ton trägt eine Reihe von Obertönen in sich. Je einfacher das Schwingungsverhältnis zweier Töne, desto mehr davon decken sich. Verbundene Obertöne fallen zusammen, gezeigt in reiner Stimmung über C.",
    "en": "Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C."
  }),
  sec3Groups: {
    perfect: text({
      "de": "Vollkommene Konsonanz",
      "en": "Perfect consonance"
    }),
    imperfect: text({
      "de": "Unvollkommene Konsonanz",
      "en": "Imperfect consonance"
    }),
    dissonant: text({
      "de": "Dissonanz",
      "en": "Dissonance"
    })
  },
  sec3OvertoneLabel: text({
    "de": "Obertöne von {a} und {b}: {n} der ersten {max} Obertöne von {a} fallen mit {b} zusammen",
    "en": "Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}"
  }),
  sec3OvertoneCaptions: {
    perfect: text({
      "de": "Viele Obertöne fallen zusammen, die Töne verschmelzen. Parallel geführt verlieren die Stimmen deshalb ihre Eigenständigkeit.",
      "en": "Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel."
    }),
    imperfect: text({
      "de": "Nur wenig deckt sich. Terzen und Sexten klingen warm und farbig, und beide Stimmen bleiben eigenständig. Sie sind das Rückgrat des Kontrapunkts, auch als kleine Terz und kleine Sexte.",
      "en": "Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included."
    }),
    dissonant: text({
      "de": "In diesem Bereich deckt sich nichts. Die Reibung sorgt für Leben und Vorwärtsdrang. Im strengen Satz kommt sie vorbereitet, als Durchgang oder gebundener Vorhalt, und löst sich stufenweise auf.",
      "en": "Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step."
    }),
    fourth: text({
      "de": "Ein Sonderfall: Akustisch ist die Quarte eine Konsonanz. Steht sie über dem tiefsten Ton, behandelt sie der strenge Satz trotzdem als Dissonanz.",
      "en": "A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."
    })
  },
  sec4Tag: text({
    "de": "4. Die 5 Gattungen nach Fux",
    "en": "4. The 5 Species of Fux",
    "fr": "4. Les 5 espèces de Fux",
    "es": "4. Las 5 especies de Fux",
    "it": "4. Le 5 specie di Fux",
    "nl": "4. De 5 soorten van Fux",
    "da": "4. De 5 arter hos Fux",
    "no": "4. De 5 artene hos Fux",
    "pl": "4. 5 gatunków według Fuxa",
    "cs": "4. Pět druhů kontrapunktu podle Fuxe",
    "tr": "4. Fux’un 5 türü",
    "uk": "4. 5 видів контрапункту за Фуксом",
    "ur": "4. فُکس کی 5 اقسام (Species)",
    "ar": "4. الأنواع الخمسة عند فوكس",
    sv: "4. De 5 arterna enligt Fux",
    el: "4. Τα 5 είδη του Φουξ",
    fi: "4. Fuxin 5 lajia",
    pt: "4. As 5 espécies de Fux",
    ja: "4. フックスの5つの類",
    ko: "4. 푹스의 5가지 종별 대위법",
    hu: "4. Az 5 Fux-féle szerkesztésfajta"
  }),
  sec4Chip: "Gradus ad Parnassum (1725)",
  sec4Title: text({
    "de": "Schritt für Schritt zum freien Kontrapunkt",
    "en": "Step by Step Toward Free Counterpoint",
    "fr": "Étape par étape vers le contrepoint libre",
    "es": "Paso a paso hacia el contrapunto libre",
    "it": "Passo dopo passo verso il contrappunto libero",
    "nl": "Stap voor stap naar vrij contrapunt",
    "da": "Trin for trin mod frit kontrapunkt",
    "no": "Steg for steg mot fritt kontrapunkt",
    "pl": "Krok po kroku do swobodnego kontrapunktu",
    "cs": "Krok za krokem k volnému kontrapunktu",
    "tr": "Adım adım özgür kontrpuana",
    "uk": "Крок за кроком до вільного контрапункту",
    "ur": "قدم بہ قدم آزاد کاؤنٹرپوائنٹ کی طرف",
    "ar": "خطوة بخطوة نحو الكونترابنط الحر",
    sv: "Steg för steg mot fri kontrapunkt",
    el: "Βήμα βήμα προς την ελεύθερη αντίστιξη",
    fi: "Askel askeleelta kohti vapaata kontrapunktia",
    pt: "Passo a passo até o contraponto livre",
    ja: "自由な対位法へ、一歩ずつ",
    ko: "자유로운 대위법까지 한 걸음씩",
    hu: "Lépésről lépésre a szabad ellenpontig"
  }),
  sec4Lead: text({
    "de": "Johann Joseph Fux entwickelte ein Training, mit dem schon Haydn, Mozart und Beethoven lernten. Über einer ruhigen Grundmelodie, dem <strong>Cantus firmus</strong>, wird die zweite Stimme in fünf Stufen (<em>Gattungen</em>) beweglicher. Umrandete Zahlen sind Dissonanzen.",
    "en": "Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances."
  }),
  sec4Species: [
    {
      name: text({
        "de": "1. Gattung",
        "en": "1st Species",
        "fr": "1re espèce",
        "es": "1.ª especie",
        "it": "1ª specie",
        "nl": "1e soort",
        "da": "1. art",
        "no": "1. art",
        "pl": "1. gatunek",
        "cs": "1. druh",
        "tr": "1. Tür",
        "uk": "1-й вид",
        "ur": "پہلی قسم",
        "ar": "النوع الأول",
        sv: "1:a arten",
        el: "1ο είδος",
        fi: "1. laji",
        pt: "1ª espécie",
        ja: "第1類",
        ko: "1종",
        hu: "1. fajta"
      }),
      role: text({
        "de": "1 : 1 • Note gegen Note",
        "en": "1 : 1 • Note against note",
        "fr": "1 : 1 • Note contre note",
        "es": "1 : 1 • Nota contra nota",
        "it": "1 : 1 • Nota contro nota",
        "nl": "1 : 1 • Noot tegen noot",
        "da": "1 : 1 • Node mod node",
        "no": "1 : 1 • Note mot note",
        "pl": "1 : 1 • Nuta przeciw nucie",
        "cs": "1 : 1 • Nota proti notě",
        "tr": "1 : 1 • Notaya karşı nota",
        "uk": "1 : 1 • Нота проти ноти",
        "ur": "1 : 1 • سُر کے مقابل سُر",
        "ar": "1 : 1 • نغمة مقابل نغمة",
        sv: "1 : 1 • not mot not",
        el: "1 : 1 • Νότα απέναντι σε νότα",
        fi: "1 : 1 • Nuotti nuottia vastaan",
        pt: "1 : 1 • Nota contra nota",
        ja: "1 : 1 • 1音に1音",
        ko: "1 : 1 • 음표 대 음표",
        hu: "1:1 • Hang hang ellen"
      }),
      desc: text({
        "de": "Auf jeden Ton des Cantus firmus genau ein konsonanter Ton. Schärft den Blick für Gegenbewegung und saubere Zielintervalle.",
        "en": "One consonant note against every cantus firmus note. Sharpens your feel for contrary motion and clean interval choices.",
        "fr": "Une seule note consonante face à chaque note du cantus firmus. Affûte le sens du mouvement contraire et des intervalles justes.",
        "es": "Una nota consonante frente a cada nota del cantus firmus. Afina el oído para el movimiento contrario y los intervalos limpios.",
        "it": "Una nota consonante contro ogni nota del cantus firmus. Affina il senso del moto contrario e degli intervalli puliti.",
        "nl": "Eén consonante noot tegenover elke noot van de cantus firmus. Scherpt je gevoel voor tegenbeweging en zuivere intervalkeuzes.",
        "da": "Én konsonerende tone mod hver cantus-firmus-tone. Skærper følelsen for modbevægelse og rene intervalvalg.",
        "no": "Én konsonerende tone mot hver cantus-firmus-tone. Skjerper følelsen for motbevegelse og rene intervallvalg.",
        "pl": "Jedna konsonansowa nuta na każdy dźwięk cantus firmus. Ostrzy wyczucie ruchu przeciwnego i czystych interwałów.",
        "cs": "Na každý tón cantu firmu připadá přesně jeden konsonantní tón. Cvičí smysl pro protipohyb a čisté cílové intervaly.",
        "tr": "Cantus firmustaki her notaya tek bir konsonant nota. Ters hareket ve temiz aralık seçimini keskinleştirir.",
        "uk": "Одна консонантна нота на кожен звук cantus firmus. Тренує відчуття протилежного руху й чистих інтервалів.",
        "ur": "بنیادی دھن کے ہر سُر کے مقابل ایک ہم آہنگ سُر۔ مخالف حرکت اور صاف فاصلوں کی سمجھ پختہ کرتا ہے۔",
        "ar": "نغمة متآلفة واحدة مقابل كل نغمة من اللحن الأساسي. يصقل الإحساس بالحركة العكسية والمسافات النقية.",
        sv: "En konsonant ton mot varje ton i cantus firmus. Skärper känslan för motrörelse och rena intervall.",
        el: "Μία σύμφωνη νότα για κάθε νότα του cantus firmus. Ακονίζει την αίσθηση για αντίθετη κίνηση και καθαρή επιλογή διαστημάτων.",
        fi: "Yksi konsonoiva sävel jokaista cantus firmuksen säveltä vastaan. Terävöittää vastaliikkeen ja puhtaiden intervallivalintojen tajua.",
        pt: "Uma nota consonante para cada nota do cantus firmus. Afia o senso de movimento contrário e a escolha limpa de intervalos.",
        ja: "定旋律の1音ごとに、協和する1音を重ねます。反進行と、きれいな音程の選び方の感覚を養います。",
        ko: "정선율의 음 하나마다 협화하는 음을 꼭 하나씩 놓아요. 반진행과 깨끗한 도착 음정을 보는 눈을 길러요.",
        hu: "A cantus firmus minden hangjára pontosan egy konszonáns hang jut. Élesíti a szemet az ellenmozgásra és a tiszta célhangközökre."
      })
    },
    {
      name: text({
        "de": "2. Gattung",
        "en": "2nd Species",
        "fr": "2e espèce",
        "es": "2.ª especie",
        "it": "2ª specie",
        "nl": "2e soort",
        "da": "2. art",
        "no": "2. art",
        "pl": "2. gatunek",
        "cs": "2. druh",
        "tr": "2. Tür",
        "uk": "2-й вид",
        "ur": "دوسری قسم",
        "ar": "النوع الثاني",
        sv: "2:a arten",
        el: "2ο είδος",
        fi: "2. laji",
        pt: "2ª espécie",
        ja: "第2類",
        ko: "2종",
        hu: "2. fajta"
      }),
      role: text({
        "de": "2 : 1 • Zwei gegen eine",
        "en": "2 : 1 • Two against one",
        "fr": "2 : 1 • Deux contre une",
        "es": "2 : 1 • Dos contra una",
        "it": "2 : 1 • Due contro una",
        "nl": "2 : 1 • Twee tegen één",
        "da": "2 : 1 • To mod én",
        "no": "2 : 1 • To mot én",
        "pl": "2 : 1 • Dwie przeciw jednej",
        "cs": "2 : 1 • Dvě proti jedné",
        "tr": "2 : 1 • Bire karşı iki",
        "uk": "2 : 1 • Дві проти однієї",
        "ur": "2 : 1 • ایک کے مقابل دو",
        "ar": "2 : 1 • نغمتان مقابل واحدة",
        sv: "2 : 1 • två mot en",
        el: "2 : 1 • Δύο απέναντι σε μία",
        fi: "2 : 1 • Kaksi yhtä vastaan",
        pt: "2 : 1 • Duas contra uma",
        ja: "2 : 1 • 1音に2音",
        ko: "2 : 1 • 두 음 대 한 음",
        hu: "2:1 • Kettő egy ellen"
      }),
      desc: text({
        "de": "Zwei halbe Noten pro Ton des Cantus firmus. Erstmals kommen fließende, unbetonte Durchgangsdissonanzen ins Spiel.",
        "en": "Two half notes per cantus note. Introduces flowing rhythm and smooth weak-beat passing dissonances.",
        "fr": "Deux blanches par note donnée. Introduit la fluidité rythmique et les notes de passage dissonantes sur temps faible.",
        "es": "Dos blancas por nota dada. Introduce movimiento fluido y notas de paso disonantes en tiempo débil.",
        "it": "Due minime per ogni nota data. Introduce ritmo scorrevole e note di passaggio dissonanti sul tempo debole.",
        "nl": "Twee halve noten per noot van de cantus firmus. Introduceert een vloeiend ritme en subtiele doorgangsdissonanten op lichte maatdelen.",
        "da": "To halvnoder per cantus-tone. Introducerer flydende rytme og bløde gennemgangsdissonanser på ubetonede slag.",
        "no": "To halvnoter per cantus-tone. Introduserer flytende rytme og myke gjennomgangsdissonanser på ubetonte slag.",
        "pl": "Dwie półnuty na jeden dźwięk bazy. Wprowadza płynny ruch i nieakcentowane dysonanse przejściowe.",
        "cs": "Dvě půlové noty na jeden tón cantu firmu. Poprvé přicházejí do hry plynulé nepřízvučné průchodné disonance.",
        "tr": "Her temel notaya iki ikilik nota. Akıcı ritim ve zayıf vuruşta geçit disonansları ilk kez devreye girer.",
        "uk": "Дві половинні на кожен базовий тон. Уперше з’являються плавний ритм і слабкі прохідні дисонанси.",
        "ur": "ہر بنیادی سُر پر دو آدھے سُر۔ پہلی بار رواں تال اور ہلکے عبوری سُر شامل ہوتے ہیں۔",
        "ar": "نغمتان بيضاوان مقابل كل نغمة أساسية. يُدخل سلاسة الإيقاع ونغمات العبور المتنافرة على النبض الضعيف.",
        sv: "Två halvnoter per cantuston. Här kommer flytande rytm och mjuka genomgångsdissonanser på obetonade taktdelar.",
        el: "Δύο μισά για κάθε νότα του cantus. Φέρνει ρυθμό που ρέει και ομαλές διαβατικές διαφωνίες στους ασθενείς χτύπους.",
        fi: "Kaksi puolinuottia cantuksen säveltä kohti. Tuo mukaan virtaavan rytmin ja painottomien iskujen sulavat lomadissonanssit.",
        pt: "Duas mínimas por nota do cantus. Introduz ritmo fluente e dissonâncias de passagem suaves no tempo fraco.",
        ja: "定旋律の1音に対して2分音符2つ。流れるリズムと、弱拍のなめらかな経過的不協和音を取り入れます。",
        ko: "정선율의 음 하나마다 2분음표 두 개를 놓아요. 여기서 처음으로 약한 박에 흐르는 경과적 불협화가 나와요.",
        hu: "Két félkotta a cantus firmus minden hangjára. Itt jelennek meg először a folyamatos, hangsúlytalan átmenő disszonanciák."
      })
    },
    {
      name: text({
        "de": "3. Gattung",
        "en": "3rd Species",
        "fr": "3e espèce",
        "es": "3.ª especie",
        "it": "3ª specie",
        "nl": "3e soort",
        "da": "3. art",
        "no": "3. art",
        "pl": "3. gatunek",
        "cs": "3. druh",
        "tr": "3. Tür",
        "uk": "3-й вид",
        "ur": "تیسری قسم",
        "ar": "النوع الثالث",
        sv: "3:e arten",
        el: "3ο είδος",
        fi: "3. laji",
        pt: "3ª espécie",
        ja: "第3類",
        ko: "3종",
        hu: "3. fajta"
      }),
      role: text({
        "de": "4 : 1 • Vier gegen eine",
        "en": "4 : 1 • Four against one",
        "fr": "4 : 1 • Quatre contre une",
        "es": "4 : 1 • Cuatro contra una",
        "it": "4 : 1 • Quattro contro una",
        "nl": "4 : 1 • Vier tegen één",
        "da": "4 : 1 • Fire mod én",
        "no": "4 : 1 • Fire mot én",
        "pl": "4 : 1 • Cztery przeciw jednej",
        "cs": "4 : 1 • Čtyři proti jedné",
        "tr": "4 : 1 • Bire karşı dört",
        "uk": "4 : 1 • Чотири проти однієї",
        "ur": "4 : 1 • ایک کے مقابل چار",
        "ar": "4 : 1 • أربع مقابل واحدة",
        sv: "4 : 1 • fyra mot en",
        el: "4 : 1 • Τέσσερις απέναντι σε μία",
        fi: "4 : 1 • Neljä yhtä vastaan",
        pt: "4 : 1 • Quatro contra uma",
        ja: "4 : 1 • 1音に4音",
        ko: "4 : 1 • 네 음 대 한 음",
        hu: "4:1 • Négy egy ellen"
      }),
      desc: text({
        "de": "Vier Viertel pro Ton des Cantus firmus. Lebendige Melodiebögen mit Durchgangs- und Wechselnoten entstehen.",
        "en": "Four quarter notes per cantus note. Builds lively melodic arcs with passing and neighbor tones.",
        "fr": "Quatre noires par note donnée. Fait naître des arches mélodiques vivantes avec notes de passage et broderies.",
        "es": "Cuatro negras por nota dada. Crea arcos melódicos vivos con notas de paso y bordaduras.",
        "it": "Quattro semiminime per nota data. Nascono archi melodici vivaci con note di passaggio e di volta.",
        "nl": "Vier kwartnoten per noot van de cantus firmus. Bouwt levendige melodische bogen met doorgangs- en wisselnoten.",
        "da": "Fire fjerdedelsnoder per cantus-tone. Bygger livlige melodibuer med gennemgangs- og vekseltoner.",
        "no": "Fire fjerdedelsnoter per cantus-tone. Bygger livlige melodibuer med gjennomgangs- og vekseltoner.",
        "pl": "Cztery ćwierćnuty na dźwięk bazy. Tworzy żywe łuki melodyczne z dźwiękami przejściowymi i zamiennymi.",
        "cs": "Čtyři čtvrťové noty na jeden tón cantu firmu. Vznikají živé melodické oblouky s průchodnými a střídavými tóny.",
        "tr": "Her temel notaya dört dörtlük nota. Geçit ve işleme notalarıyla canlı melodik yaylar doğar.",
        "uk": "Чотири чверті на базовий тон. Формуються жваві мелодичні дуги з прохідними й допоміжними звуками.",
        "ur": "ہر بنیادی سُر پر چار کوارٹر سُر۔ عبوری اور ہمسایہ سُروں سے جاندار قوسیں بنتی ہیں۔",
        "ar": "أربع نغمات سوداء مقابل كل نغمة أساسية. ينسج أقواسًا لحنية حيوية بنغمات عبور ومجاورة.",
        sv: "Fyra fjärdedelar per cantuston. Bygger livliga melodibågar med genomgångs- och växeltoner.",
        el: "Τέσσερα τέταρτα για κάθε νότα του cantus. Χτίζει ζωντανές μελωδικές καμπύλες με διαβατικές και ποικιλματικές νότες.",
        fi: "Neljä neljäsosanuottia cantuksen säveltä kohti. Rakentaa eläviä melodiakaaria loma- ja sivusävelillä.",
        pt: "Quatro semínimas por nota do cantus. Cria arcos melódicos vivos com notas de passagem e bordaduras.",
        ja: "定旋律の1音に対して4分音符4つ。経過音と刺繍音を使って、生き生きとした旋律の弧を描きます。",
        ko: "정선율의 음 하나마다 4분음표 네 개를 놓아요. 경과음과 보조음이 있는 생생한 멜로디 곡선이 생겨요.",
        hu: "Négy negyed a cantus firmus minden hangjára. Átmenő- és váltóhangokkal élénk dallamívek születnek."
      })
    },
    {
      name: text({
        "de": "4. Gattung",
        "en": "4th Species",
        "fr": "4e espèce",
        "es": "4.ª especie",
        "it": "4ª specie",
        "nl": "4e soort",
        "da": "4. art",
        "no": "4. art",
        "pl": "4. gatunek",
        "cs": "4. druh",
        "tr": "4. Tür",
        "uk": "4-й вид",
        "ur": "چوتھی قسم",
        "ar": "النوع الرابع",
        sv: "4:e arten",
        el: "4ο είδος",
        fi: "4. laji",
        pt: "4ª espécie",
        ja: "第4類",
        ko: "4종",
        hu: "4. fajta"
      }),
      role: text({
        "de": "Synkopen & Vorhalte",
        "en": "Syncopations & Suspensions",
        "fr": "Syncopes & Retards",
        "es": "Síncopas y retardos",
        "it": "Sincopi e ritardi",
        "nl": "Syncopen & voorhoudingen",
        "da": "Synkoper & forslag (suspensioner)",
        "no": "Synkoper & forslag (suspensjoner)",
        "pl": "Synkopy i opóźnienia",
        "cs": "Synkopy a průtahy",
        "tr": "Senkop ve geciktirmeler",
        "uk": "Синкопи й затримання",
        "ur": "سنکوپیشن اور سسپینشن",
        "ar": "السنكوب والتعليقات",
        sv: "Synkoper & förhållningar",
        el: "Συγκοπές και καθυστερήσεις",
        fi: "Synkoopit ja pidätykset",
        pt: "Síncopes e retardos",
        ja: "シンコペーションと掛留",
        ko: "당김음과 걸림음",
        hu: "Szinkópák és késleltetések"
      }),
      desc: text({
        "de": "Ein konsonanter Ton wird über den Taktstrich gehalten, reibt sich kurz als Dissonanz (z. B. 7–6 oder 4–3) und löst sich sanft abwärts auf.",
        "en": "A consonant note ties across the barline, briefly rubs as a dissonance (e.g. 7–6 or 4–3) and melts gently down by step.",
        "fr": "Une consonance tenue par-dessus la barre frotte brièvement en dissonance (ex. 7–6 ou 4–3) avant de se résoudre doucement vers le bas.",
        "es": "Una consonancia ligada cruza el compás, roza brevemente como disonancia (p. ej., 7–6 o 4–3) y resuelve bajando un paso.",
        "it": "Una consonanza legata oltre la stanghetta crea un breve attrito dissonante (es. 7–6 o 4–3) e risolve scendendo di grado.",
        "nl": "Een consonante noot wordt over de maatstreep aangehouden, schuurt even als dissonant (bijv. 7–6 of 4–3) en lost zachtjes stapsgewijs omlaag op.",
        "da": "En konsonerende tone bindes over taktstregen, gnider kort som dissonans (f.eks. 7–6 eller 4–3) og smelter blødt ét trin ned.",
        "no": "En konsonerende tone bindes over taktstreken, gnisser kort som dissonans (f.eks. 7–6 eller 4–3) og smelter mykt ett steg ned.",
        "pl": "Konsonans przetrzymany przez kreskę taktową tworzy krótkie tarcie (np. 7–6 lub 4–3) i łagodnie opada o krok.",
        "cs": "Konsonantní tón se podrží přes taktovou čáru, krátce se tře jako disonance (např. 7–6 nebo 4–3) a jemně se rozvede dolů.",
        "tr": "Ölçü çizgisini aşan bağlı bir konsonans kısa bir disonans sürtünmesi yaratır (örn. 7–6 veya 4–3) ve yumuşakça aşağı çözülür.",
        "uk": "Залигований консонанс переходить через тактову риску, створює коротке тертя (напр., 7–6 або 4–3) і м’яко розв’язується вниз.",
        "ur": "ایک ہم آہنگ سُر اگلے بار تک کھنچ کر لمحے بھر کے لیے تناؤ (جیسے 7–6 یا 4–3) پیدا کرتا ہے اور نرمی سے نیچے حل ہوتا ہے۔",
        "ar": "تُربط نغمة متآلفة عبر خط المازورة فتحدث احتكاكًا وجيزًا (مثل 7–6 أو 4–3) ثم تنحل بنعومة خطوةً إلى الأسفل.",
        sv: "En konsonant ton binds över taktstrecket, skaver kort som dissonans (t.ex. 7–6 eller 4–3) och löses mjukt ett steg nedåt.",
        el: "Μια σύμφωνη νότα κρατιέται πάνω από τη διαστολή, τρίβεται για λίγο ως διαφωνία (π.χ. 7–6 ή 4–3) και λιώνει απαλά ένα βήμα προς τα κάτω.",
        fi: "Konsonoiva sävel sidotaan tahtiviivan yli, hankaa hetken dissonanssina (esim. 7–6 tai 4–3) ja sulaa pehmeästi askeleen alaspäin.",
        pt: "Uma nota consonante é ligada por cima da barra de compasso, vira dissonância por um instante (por exemplo, 7–6 ou 4–3) e se resolve com suavidade um grau abaixo.",
        ja: "協和する音がタイで小節線を越え、短い間だけ不協和音としてぶつかり（7–6、4–3など）、一歩下へやわらかく解決します。",
        ko: "협화하는 음을 세로줄 너머로 끌고, 잠깐 불협화로 부딪친 다음(예: 7–6, 4–3) 부드럽게 아래로 해결돼요.",
        hu: "Egy konszonáns hangot átkötünk az ütemvonalon, az rövid ideig disszonanciaként súrlódik (pl. 7–6 vagy 4–3), majd lágyan lefelé oldódik."
      })
    },
    {
      name: text({
        "de": "5. Gattung",
        "en": "5th Species",
        "fr": "5e espèce",
        "es": "5.ª especie",
        "it": "5ª specie",
        "nl": "5e soort",
        "da": "5. art",
        "no": "5. art",
        "pl": "5. gatunek",
        "cs": "5. druh",
        "tr": "5. Tür",
        "uk": "5-й вид",
        "ur": "پانچویں قسم",
        "ar": "النوع الخامس",
        sv: "5:e arten",
        el: "5ο είδος",
        fi: "5. laji",
        pt: "5ª espécie",
        ja: "第5類",
        ko: "5종",
        hu: "5. fajta"
      }),
      role: text({
        "de": "Floridus • Blühend",
        "en": "Florid Counterpoint",
        "fr": "Contrepoint fleuri",
        "es": "Contrapunto florido",
        "it": "Contrappunto fiorito",
        "nl": "Bloeiend contrapunt",
        "da": "Blomstrende kontrapunkt",
        "no": "Blomstrende kontrapunkt",
        "pl": "Floridus • Kwiatowy",
        "cs": "Floridus • Kvetoucí",
        "tr": "Floridus • Çiçekli üslup",
        "uk": "Floridus • Квітучий",
        "ur": "فلوریڈس • پُربہار انداز",
        "ar": "المزهر (Floridus)",
        sv: "Floridus • blommande",
        el: "Ανθηρή αντίστιξη",
        fi: "Floridus • Kukkiva kontrapunkti",
        pt: "Contraponto florido",
        ja: "華麗対位法",
        ko: "화려한 대위법 (Floridus)",
        hu: "Floridus • Virágzó"
      }),
      desc: text({
        "de": "Verbindet alle vier Gattungen frei zu einer ausdrucksstarken, geschmeidigen Gegenmelodie – echte Musik!",
        "en": "Blends all four species freely into an expressive, supple countermelody — real living music!",
        "fr": "Mêle librement les quatre espèces en un contre-chant souple et expressif — de la vraie musique !",
        "es": "Combina libremente las cuatro especies anteriores en una contramelodía expresiva y fluida — ¡música viva!",
        "it": "Combina liberamente tutte le specie in un controcanto morbido ed espressivo — vera musica!",
        "nl": "Combineert alle vier de soorten vrij tot een expressieve, soepele tegenmelodie — echte levende muziek!",
        "da": "Blander alle fire arterne frit til en udtryksfuld, smidig modstemme – ægte, levende musik!",
        "no": "Blander alle fire artene fritt til en uttrykksfull, smidig motstemme – ekte, levende musikk!",
        "pl": "Swobodnie łączy wszystkie gatunki w śpiewną, giętką kontrmelodię — prawdziwą muzykę!",
        "cs": "Volně spojuje všechny čtyři předchozí druhy do výrazné a pružné protimelodie – opravdová hudba!",
        "tr": "Önceki dört türü özgürce birleştirerek akıcı, etkileyici bir karşı melodi kurar — gerçek müzik!",
        "uk": "Вільно поєднує всі чотири види у виразну, гнучку контрмелодію — справжню музику!",
        "ur": "پچھلی چاروں اقسام کو آزادانہ ملا کر ایک لچکدار اور پُراثر جوابی دھن بناتا ہے — اصل موسیقی!",
        "ar": "يمزج الأنواع الأربعة بحرية في لحن مضاد مرن ومعبّر — موسيقى حيّة متكاملة!",
        sv: "Blandar fritt alla fyra arterna till en uttrycksfull och smidig motstämma. Riktigt levande musik!",
        el: "Συνδυάζει ελεύθερα και τα τέσσερα είδη σε μια εκφραστική, ευέλικτη δεύτερη μελωδία. Αληθινή, ζωντανή μουσική!",
        fi: "Yhdistää kaikki neljä lajia vapaasti ilmeikkääksi, joustavaksi vastamelodiaksi – oikeaksi, eläväksi musiikiksi!",
        pt: "Mistura livremente as quatro espécies em um contracanto expressivo e flexível: música viva de verdade!",
        ja: "4つの類すべてを自由に混ぜて、表情豊かでしなやかな対旋律にします。本物の、生きた音楽です！",
        ko: "네 가지 종을 자유롭게 엮어 표현이 풍부하고 유연한 대선율을 만들어요. 진짜 음악이에요!",
        hu: "Szabadon egyesíti mind a négy fajtát egy kifejező, simulékony ellendallamban – ez már igazi zene!"
      })
    }
  ],
  sec4Aria: text({
    "de": "Gattung",
    "en": "Species"
  }),
  sec4Hint: text({
    "de": "Hör auf die kurze Reibung auf jedem neuen Basston: 7, dann 6. Dieser <strong>Vorhalts-Effekt</strong> sorgt von Palestrina über Bach bis zur Filmmusik für Gänsehaut.",
    "en": "Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores."
  }),
  sec5Tag: text({
    "de": "5. Imitation, Kanon & Fuge",
    "en": "5. Imitation, Canon & Fugue",
    "fr": "5. Imitation, Canon & Fugue",
    "es": "5. Imitación, Canon y Fuga",
    "it": "5. Imitazione, Canone e Fuga",
    "nl": "5. Imitatie, canon & fuga",
    "da": "5. Imitation, kanon & fuge",
    "no": "5. Imitasjon, kanon & fuge",
    "pl": "5. Imitacja, Kanon i Fuga",
    "cs": "5. Imitace, kánon a fuga",
    "tr": "5. Taklit, Kanon ve Füg",
    "uk": "5. Імітація, Канон і Фуга",
    "ur": "5. تقلید، کینن اور فیوگ",
    "ar": "5. التقليد والكانون والفوجا",
    sv: "5. Imitation, kanon & fuga",
    el: "5. Μίμηση, κανόνας και φούγκα",
    fi: "5. Imitaatio, kaanon ja fuuga",
    pt: "5. Imitação, cânone e fuga",
    ja: "5. 模倣、カノン、フーガ",
    ko: "5. 모방, 카논, 푸가",
    hu: "5. Imitáció, kánon és fúga"
  }),
  sec5Chip: text({
    "de": "Eine Idee, viele Stimmen",
    "en": "One Idea, Many Voices",
    "fr": "Une idée, plusieurs voix",
    "es": "Una idea, muchas voces",
    "it": "Un’idea, molte voci",
    "nl": "Eén idee, vele stemmen",
    "da": "Én idé, mange stemmer",
    "no": "Én idé, mange stemmer",
    "pl": "Jedna myśl, wiele głosów",
    "cs": "Jeden nápad, mnoho hlasů",
    "tr": "Tek fikir, çok ses",
    "uk": "Одна ідея — багато голосів",
    "ur": "ایک خیال، کئی آوازیں",
    "ar": "فكرة واحدة، أصوات متعددة",
    sv: "En idé, många stämmor",
    el: "Μία ιδέα, πολλές φωνές",
    fi: "Yksi ajatus, monta ääntä",
    pt: "Uma ideia, muitas vozes",
    ja: "1つの考えを、たくさんの声で",
    ko: "생각 하나, 여러 성부",
    hu: "Egy gondolat, sok szólam"
  }),
  sec5Title: text({
    "de": "Wenn Stimmen sich gegenseitig nachahmen und spiegeln",
    "en": "When Voices Echo and Mirror Each Other",
    "fr": "Quand les voix se répondent et se reflètent",
    "es": "Cuando las voces se imitan y se reflejan",
    "it": "Quando le voci si imitano e si rispecchiano",
    "nl": "Wanneer stemmen elkaar nabootsen en spiegelen",
    "da": "Når stemmer gentager og spejler hinanden",
    "no": "Når stemmer gjentar og speiler hverandre",
    "pl": "Gdy głosy naśladują się i odbijają jak w lustrze",
    "cs": "Když se hlasy navzájem napodobují a zrcadlí",
    "tr": "Sesler birbirini taklit edip aynaladığında",
    "uk": "Коли голоси перегукуються й віддзеркалюють один одного",
    "ur": "جب آوازیں ایک دوسرے کی نقل اور عکاسی کرتی ہیں",
    "ar": "عندما تحاكي الأصوات بعضها وتعكس لحنها كالمرآة",
    sv: "När stämmor ekar och speglar varandra",
    el: "Όταν οι φωνές γίνονται ηχώ και καθρέφτης η μία της άλλης",
    fi: "Kun äänet kaiuttavat ja peilaavat toisiaan",
    pt: "Quando as vozes ecoam e se espelham",
    ja: "声部がこだまし、映し合うとき",
    ko: "성부가 서로 따라 하고 거울처럼 비출 때",
    hu: "Amikor a szólamok utánozzák és tükrözik egymást"
  }),
  sec5Lead: text({
    "de": "Besonders dicht wird Kontrapunkt, wenn die Stimmen <strong>dasselbe Thema</strong> weiterreichen. Greift Stimme 2 kurz nach Stimme 1 dasselbe Motiv auf, heißt das <strong>Imitation</strong>, oft auf gleicher Höhe, eine Oktave tiefer oder eine Quinte höher.",
    "en": "Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher."
  }),
  sec5Aria: text({
    "de": "Form der Imitation",
    "en": "Form of imitation"
  }),
  sec5Options: {
    canon: text({
      "de": "Kanon",
      "en": "Canon"
    }),
    fugue: text({
      "de": "Fuge",
      "en": "Fugue"
    })
  },
  sec5Theme: text({
    "de": "Thema",
    "en": "Theme"
  }),
  sec5Countersubject: text({
    "de": "Kontrasubjekt",
    "en": "Countersubject"
  }),
  sec5Captions: {
    canon: text({
      "de": "<strong>Kanon: dieselbe Melodie, nur später.</strong> Die strengste Form der Imitation, das ganze Stück hindurch, wie bei „Bruder Jakob“. In Pachelbels Kanon bilden drei Violinen den Kanon über einem wiederholten Bass.",
      "en": "<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass."
    }),
    fugue: text({
      "de": "<strong>Fuge: Antwort auf der Quinte.</strong> Eine Stimme stellt das Thema (<em>Dux</em>) allein vor. Die nächste antwortet eine Quinte höher (<em>Comes</em>), während die erste eine eigene Gegenmelodie (<em>Kontrasubjekt</em>) weiterspinnt. Meisterhaft bei Johann Sebastian Bach.",
      "en": "<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."
    })
  },
  sec5TransformTitle: text({
    "de": "Ein Thema verwandeln",
    "en": "Transforming a Theme"
  }),
  sec5TransformAria: text({
    "de": "Verwandlung",
    "en": "Transformation"
  }),
  sec5TransformOptions: {
    inversion: text({
      "de": "Umkehrung",
      "en": "Inversion"
    }),
    retrograde: text({
      "de": "Krebs",
      "en": "Retrograde"
    }),
    augmentation: text({
      "de": "Augmentation",
      "en": "Augmentation"
    })
  },
  sec5TransformCaptions: {
    inversion: text({
      "de": "<strong>Auf den Kopf gestellt:</strong> Jeder Weg aufwärts wird zum gleichen Weg abwärts, gespiegelt an der gestrichelten Linie.",
      "en": "<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line."
    }),
    retrograde: text({
      "de": "<strong>Rückwärts gespielt:</strong> Der letzte Ton kommt zuerst.",
      "en": "<strong>Played backwards:</strong> The last note comes first."
    }),
    augmentation: text({
      "de": "<strong>In Zeitlupe:</strong> Alle Töne dauern doppelt so lang.",
      "en": "<strong>In slow motion:</strong> Every note lasts twice as long."
    })
  },
  sec6Tag: text({
    "de": "6. Kontrapunkt heute & Hör-Kompass",
    "en": "6. Counterpoint Today & Listening Compass",
    "fr": "6. Le contrepoint aujourd’hui & Boussole",
    "es": "6. Contrapunto hoy y brújula auditiva",
    "it": "6. Il contrappunto oggi e bussola d’ascolto",
    "nl": "6. Contrapunt vandaag & luisterkompas",
    "da": "6. Kontrapunkt i dag & lyttekompas",
    "no": "6. Kontrapunkt i dag & lyttekompass",
    "pl": "6. Kontrapunkt dziś i kompas słuchowy",
    "cs": "6. Kontrapunkt dnes a poslechový kompas",
    "tr": "6. Bugün kontrpuan ve dinleme pusulası",
    "uk": "6. Контрапункт сьогодні й слуховий компас",
    "ur": "6. آج کا کاؤنٹرپوائنٹ اور سننے کا قطب نما",
    "ar": "6. الكونترابنط اليوم وبوصلة الاستماع",
    sv: "6. Kontrapunkt i dag & lyssningskompass",
    el: "6. Η αντίστιξη σήμερα και πυξίδα ακρόασης",
    fi: "6. Kontrapunkti tänään ja kuuntelukompassi",
    pt: "6. Contraponto hoje e bússola de escuta",
    ja: "6. 今日の対位法と、聴き方の羅針盤",
    ko: "6. 오늘날의 대위법과 듣기 나침반",
    hu: "6. Az ellenpont ma és hallási iránytű"
  }),
  sec6Chip: text({
    "de": "Von Bach bis Pop & Film",
    "en": "From Bach to Pop & Film",
    "fr": "De Bach à la pop & au cinéma",
    "es": "De Bach al pop y al cine",
    "it": "Da Bach al pop e al cinema",
    "nl": "Van Bach tot pop & film",
    "da": "Fra Bach til pop & film",
    "no": "Fra Bach til pop & film",
    "pl": "Od Bacha do popu i filmu",
    "cs": "Od Bacha po pop a film",
    "tr": "Bach’tan pop ve sinemaya",
    "uk": "Від Баха до попу й кіно",
    "ur": "باخ سے پاپ اور فلم تک",
    "ar": "من باخ إلى البوب والسينما",
    sv: "Från Bach till pop & film",
    el: "Από τον Μπαχ ως την ποπ και το σινεμά",
    fi: "Bachista poppiin ja elokuviin",
    pt: "De Bach ao pop e ao cinema",
    ja: "バッハからポップス、映画まで",
    ko: "바흐에서 팝과 영화까지",
    hu: "Bachtól a popig és a filmig"
  }),
  sec6Title: text({
    "de": "Wo dir Kontrapunkt jeden Tag begegnet – und wie du ihn hörst",
    "en": "Where You Hear Counterpoint Every Day — and How to Track It",
    "fr": "Où l’on entend du contrepoint chaque jour — et comment le suivre",
    "es": "Dónde escuchas contrapunto cada día — y cómo seguirlo",
    "it": "Dove incontri il contrappunto ogni giorno — e come ascoltarlo",
    "nl": "Waar je elke dag contrapunt hoort — en hoe je het herkent",
    "da": "Hvor du hører kontrapunkt hver dag – og hvordan du følger det",
    "no": "Hvor du hører kontrapunkt hver dag – og hvordan du følger det",
    "pl": "Gdzie spotykasz kontrapunkt na co dzień — i jak go słuchać",
    "cs": "Kde se s kontrapunktem denně setkáváš – a jak ho slyšet",
    "tr": "Kontrpuanla her gün nerede karşılaşırsın — ve onu nasıl dinlersin?",
    "uk": "Де ти чуєш контрапункт щодня — і як його відстежувати",
    "ur": "آپ روزمرہ موسیقی میں کاؤنٹرپوائنٹ کہاں سنتے ہیں — اور اسے کیسے پہچانیں",
    "ar": "أين تسمع الكونترابنط كل يوم — وكيف تتبّعه بأذنك",
    sv: "Var du hör kontrapunkt varje dag, och hur du följer den",
    el: "Πού ακούς αντίστιξη κάθε μέρα και πώς την ακολουθείς",
    fi: "Missä kuulet kontrapunktia joka päivä – ja miten seuraat sitä",
    pt: "Onde você ouve contraponto todo dia e como seguir as vozes",
    ja: "毎日の音楽に対位法を見つける",
    ko: "날마다 만나는 대위법, 그리고 듣는 방법",
    hu: "Hol találkozol nap mint nap ellenponttal – és hogyan hallod meg"
  }),
  sec6Lead: text({
    "de": "Ein <strong>Walking Bass</strong> im Jazz, Paul McCartneys Basslinien bei den Beatles, zwei antwortende E-Gitarren im Rock, Gegenmelodien im Pop-Refrain oder in der Filmmusik: Überall gelten dieselben Prinzipien.",
    "en": "A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere."
  }),
  sec6Steps: [
    text({
      "de": "<strong>1. Stimmen einzeln verfolgen:</strong> Sing beim ersten Hören innerlich die höchste Linie mit, beim zweiten nur den Bass.",
      "en": "<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second."
    }),
    text({
      "de": "<strong>2. Öffnen und Schließen:</strong> Steigt die obere Linie und fällt der Bass, hörst du die Gegenbewegung aufblühen.",
      "en": "<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom."
    }),
    text({
      "de": "<strong>3. Vorhalte spüren:</strong> kurze Spannung auf betonten Schlägen, die sich einen Schritt tiefer löst.",
      "en": "<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower."
    }),
    text({
      "de": "<strong>4. Selbst nutzen:</strong> Halte eine Stimme ruhig, wenn die Melodie viel zu tun hat, und lass sie in den Atemlöchern antworten.",
      "en": "<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."
    })
  ],
  sec6JumpMelody: text({
    "de": "Zu Melodie & Songform →",
    "en": "To Melody & Song Form →",
    "fr": "Vers Mélodie & Forme →",
    "es": "Ir a Melodía y Forma →",
    "it": "Vai a Melodia e Forma →",
    "nl": "Naar Melodie & songvorm →",
    "da": "Til melodi & sangform →",
    "no": "Til melodi & sangform →",
    "pl": "Do Melodii i Formy →",
    "cs": "Na melodii a formu písně →",
    "tr": "Melodi ve Forma Git →",
    "uk": "До Мелодії та Форми →",
    "ur": "میلوڈی اور ساخت کی طرف ←",
    "ar": "إلى اللحن والصيغة ←",
    sv: "Till melodi & sångform →",
    el: "Στη μελωδία και τη μορφή τραγουδιού →",
    fi: "Melodiaan ja laulun muotoon →",
    pt: "Para Melodia e forma da canção →",
    ja: "メロディと楽曲形式へ →",
    ko: "멜로디와 노래 형식으로 가기 →",
    hu: "Dallam és dalforma →"
  }),
  sec6JumpIntervals: text({
    "de": "Zu Intervallen →",
    "en": "To Intervals →",
    "fr": "Vers les Intervalles →",
    "es": "Ir a Intervalos →",
    "it": "Vai agli Intervalli →",
    "nl": "Naar Intervallen →",
    "da": "Til intervaller →",
    "no": "Til intervaller →",
    "pl": "Do Interwałów →",
    "cs": "Na intervaly →",
    "tr": "Aralıklara Git →",
    "uk": "До Інтервалів →",
    "ur": "انٹرولز کی طرف ←",
    "ar": "إلى المسافات الموسيقية ←",
    sv: "Till intervallen →",
    el: "Στα διαστήματα →",
    fi: "Intervalleihin →",
    pt: "Para Intervalos →",
    ja: "音程へ →",
    ko: "음정으로 가기 →",
    hu: "Hangközök →"
  }),
  sec6JumpChords: text({
    "de": "Zu Akkorden →",
    "en": "To Chords →",
    "fr": "Vers les Accords →",
    "es": "Ir a Acordes →",
    "it": "Vai agli Accordi →",
    "nl": "Naar Akkoorden →",
    "da": "Til akkorder →",
    "no": "Til akkorder →",
    "pl": "Do Akordów →",
    "cs": "Na akordy →",
    "tr": "Akorlara Git →",
    "uk": "До Акордів →",
    "ur": "کورڈز کی طرف ←",
    "ar": "إلى الكوردات ←",
    sv: "Till ackorden →",
    el: "Στις συγχορδίες →",
    fi: "Sointuihin →",
    pt: "Para Acordes →",
    ja: "コードへ →",
    ko: "코드로 가기 →",
    hu: "Akkordok →"
  }),
  sec6JumpArranging: text({
    "de": "Zu Arrangieren →",
    "en": "To Arranging →",
    "fr": "Vers l’Arrangement →",
    "es": "Ir a Arreglos →",
    "it": "Vai ad Arrangiamento →",
    "nl": "Naar Arrangeren →",
    "da": "Til arrangering →",
    "no": "Til arrangering →",
    "pl": "Do Aranżacji →",
    "cs": "Na aranžování →",
    "tr": "Aranjmana Git →",
    "uk": "До Аранжування →",
    "ur": "ارینجنگ کی طرف ←",
    "ar": "إلى التوزيع الموسيقي ←",
    sv: "Till arrangering →",
    el: "Στην ενορχήστρωση →",
    fi: "Sovittamiseen →",
    pt: "Para Arranjo →",
    ja: "編曲へ →",
    ko: "편곡으로 가기 →",
    hu: "Hangszerelés →"
  })
});
