// Lauscher • Wissen – copy/rhythm
// Grafiken: js/knowledge-figures-rhythm.js, Seite: renderRhythmReferenceHTML (knowledge.js)
"use strict";

registerData("RHYTHM_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "1. Puls &amp; Taktarten",
    "en": "1. Beat &amp; Time Signatures",
    "fr": "1. Pulsation &amp; Mesures",
    "es": "1. Pulso &amp; compases",
    "it": "1. Pulsazione &amp; metri",
    "nl": "1. Puls &amp; maatsoorten",
    "da": "1. Puls &amp; taktarter",
    "no": "1. Puls &amp; taktarter",
    "pl": "1. Puls i metrum",
    "tr": "1. Nabız &amp; ölçüler",
    "uk": "1. Пульс і музичні розміри",
    "ur": "1. نبض (Beat) اور ٹائم سگنیچرز",
    "ar": "1. النبض والأوزان الإيقاعية",
    "sv": "1. Puls &amp; taktarter",
    "el": "1. Χτύπος και μέτρο",
    "fi": "1. Syke ja tahtilajit",
    "pt": "1. Pulso &amp; fórmula de compasso",
    "ja": "1. 拍と拍子",
    "cs": "1. Puls a druhy taktu",
    "ko": "1. 박과 박자",
    "hu": "1. Lüktetés és ütemfajták"
  }),
  sec1Chip: text({
    "de": "Metrum",
    "en": "Meter",
    "fr": "Chiffrage de mesure",
    "es": "Cifrado de compás",
    "it": "Indicazione di tempo",
    "nl": "Metrum",
    "da": "Metrum",
    "no": "Metrum",
    "pl": "Takt",
    "tr": "Ölçü birimi",
    "uk": "Метр",
    "ur": "تال / میٹر",
    "ar": "الوزن الإيقاعي",
    "sv": "Metrum",
    "el": "Μέτρο",
    "fi": "Metri",
    "pt": "Métrica",
    "ja": "拍子",
    "cs": "Metrum",
    "ko": "박자",
    "hu": "Metrum"
  }),
  sec1Title: text({
    "de": "Was ein Musikstück innerlich zusammenhält",
    "en": "What Holds Every Piece Together in Time",
    "fr": "Ce qui structure chaque morceau dans le temps",
    "es": "Lo que estructura cada pieza en el tiempo",
    "it": "Ciò che struttura ogni brano nel tempo",
    "nl": "Wat elk muziekstuk in de maat samenhoudt",
    "da": "Hvad der holder ethvert musikstykke sammen i takt",
    "no": "Hva som holder ethvert musikkstykke sammen i takt",
    "pl": "Co spaja każdy utwór w czasie",
    "tr": "Her parçayı zamanda yapılandıran şey",
    "uk": "Що тримає кожен твір у часі",
    "ur": "وہ کیا شے ہے جو پوری موسیقی کو وقت میں جوڑے رکھتی ہے",
    "ar": "ما الذي يُمسك كل قطعة موسيقية في الزمن؟",
    "sv": "Det som håller ihop ett musikstycke inifrån",
    "el": "Τι κρατά κάθε κομμάτι ενωμένο στον χρόνο",
    "fi": "Mikä pitää kappaleen ajassa koossa",
    "pt": "O que mantém qualquer peça unida no tempo",
    "ja": "どんな曲も時間でまとめているもの",
    "cs": "Co drží skladbu uvnitř pohromadě",
    "ko": "모든 곡을 시간 속에서 묶어 주는 것",
    "hu": "Mi tartja össze belülről a zenét"
  }),
  sec1Lead: text({
    "de": "Fast jede Musik hat einen gleichmäßigen Herzschlag, den <strong>Puls (Beat)</strong>. Sein Tempo misst man in <strong>BPM</strong> (<em>Beats per Minute</em>, Schläge pro Minute). Eine <strong>Taktart</strong> fasst die Schläge zu Gruppen zusammen. Meist hörst du das an der betonten <strong>Eins</strong>.",
    "en": "Almost all music has a steady heartbeat, the <strong>pulse (or beat)</strong>. Its speed is measured in <strong>BPM</strong> (<em>beats per minute</em>). A <strong>time signature</strong> groups the beats into bars. You usually hear this in the accented first beat, the <strong>downbeat</strong>."
  }),
  sec1Captions: {
    "4-4": text({
      "de": "<strong>Der Standard:</strong> das Zuhause fast aller Pop-, Rock-, Hip-Hop- und Funk-Songs. Zum Merken: „We Will Rock You“ (Queen), „Billie Jean“ (Michael Jackson).",
      "en": "<strong>Common time:</strong> the home of almost all pop, rock, hip-hop and funk. Songs to remember it by: “We Will Rock You” (Queen), “Billie Jean” (Michael Jackson)."
    }),
    "3-4": text({
      "de": "<strong>Der Walzertakt:</strong> schwungvoll und kreisend. Zum Merken: „An der schönen blauen Donau“ (Johann Strauss), „Piano Man“ (Billy Joel).",
      "en": "<strong>Waltz time:</strong> swirling and circular. Songs to remember it by: “The Blue Danube” (Johann Strauss), “Piano Man” (Billy Joel)."
    }),
    "6-8": text({
      "de": "<strong>Der Wiegetakt:</strong> sechs Achtel in zwei Dreiergruppen. Die 1 ist am stärksten, die 4 etwas leichter. Zum Merken: „Nothing Else Matters“ (Metallica), „We Are the Champions“ (Queen).",
      "en": "<strong>A rolling feel:</strong> six eighth notes in two groups of three. Beat 1 is the strongest, beat 4 a little lighter. Songs to remember it by: “Nothing Else Matters” (Metallica), “We Are the Champions” (Queen)."
    }),
    "5-4": text({
      "de": "<strong>Ein ungerades Metrum:</strong> eine Dreier- und eine Zweiergruppe, manchmal auch umgekehrt als 2 + 3. Zum Merken: „Take Five“ (Dave Brubeck), das Thema aus „Mission: Impossible“.",
      "en": "<strong>An odd meter:</strong> a group of three and a group of two, sometimes the other way round as 2 + 3. Songs to remember it by: “Take Five” (Dave Brubeck), the “Mission: Impossible” theme."
    })
  },
  sec2Tag: text({
    "de": "2. Notenwerte &amp; Subdivisions",
    "en": "2. Note Values &amp; Subdivisions",
    "fr": "2. Valeurs &amp; Subdivisions",
    "es": "2. Figuras &amp; subdivisiones",
    "it": "2. Figure &amp; suddivisioni",
    "nl": "2. Nootwaarden &amp; onderverdelingen",
    "da": "2. Nodeværdier &amp; underdelinger",
    "no": "2. Noteverdier &amp; underdelinger",
    "pl": "2. Wartości rytmiczne i podziały",
    "tr": "2. Nota değerleri &amp; alt bölümler",
    "uk": "2. Тривалості та поділи долі",
    "ur": "2. نوٹ ویلیوز اور ذیلی تقسیم",
    "ar": "2. قيم النغمات والتقسيمات",
    "sv": "2. Notvärden &amp; underdelningar",
    "el": "2. Αξίες νοτών και υποδιαιρέσεις",
    "fi": "2. Aika-arvot ja iskun jakaminen",
    "pt": "2. Figuras &amp; subdivisões",
    "ja": "2. 音符の長さと拍の分割",
    "cs": "2. Délky not a dělení dob",
    "ko": "2. 음길이와 박 나누기",
    "hu": "2. Hangértékek és felosztások"
  }),
  sec2Chip: text({
    "de": "1 · 2 · 3 · 4",
    "en": "1 · 2 · 3 · 4",
    "fr": "1 · 2 · 3 · 4",
    "es": "1 · 2 · 3 · 4",
    "it": "1 · 2 · 3 · 4",
    "nl": "1 · 2 · 3 · 4",
    "da": "1 · 2 · 3 · 4",
    "no": "1 · 2 · 3 · 4",
    "pl": "1 · 2 · 3 · 4",
    "tr": "1 · 2 · 3 · 4",
    "uk": "1 · 2 · 3 · 4",
    "ur": "1 · 2 · 3 · 4",
    "ar": "1 · 2 · 3 · 4",
    "sv": "1 · 2 · 3 · 4",
    "el": "1 · 2 · 3 · 4",
    "fi": "1 · 2 · 3 · 4",
    "pt": "1 · 2 · 3 · 4",
    "ja": "1 · 2 · 3 · 4",
    "cs": "1 · 2 · 3 · 4",
    "ko": "1 · 2 · 3 · 4",
    "hu": "1 · 2 · 3 · 4"
  }),
  sec2Title: text({
    "de": "Wie ein einzelner Herzschlag unterteilt wird",
    "en": "How a Single Heartbeat Gets Divided",
    "fr": "Comment se divise chaque battement",
    "es": "Cómo se divide cada pulsación",
    "it": "Come si divide ogni pulsazione",
    "nl": "Hoe een enkele hartslag wordt opgedeeld",
    "da": "Hvordan ét enkelt pulsslag deles op",
    "no": "Hvordan ett enkelt pulsslag deles opp",
    "pl": "Jak dzielimy jedno uderzenie pulsu",
    "tr": "Her vuruş nasıl bölünür?",
    "uk": "Як ділиться одне серцебиття",
    "ur": "ایک دل کی دھڑکن مزید حصوں میں کیسے بٹتی ہے",
    "ar": "كيف تنقسم نبضة واحدة؟",
    "sv": "Hur ett enda hjärtslag delas upp",
    "el": "Πώς μοιράζεται ένας χτύπος",
    "fi": "Miten yksi sydämenlyönti jaetaan",
    "pt": "Como um único tempo se divide",
    "ja": "1つの鼓動は、どう分けられる？",
    "cs": "Jak se dělí jediný tep",
    "ko": "맥박 하나를 어떻게 나눌까요?",
    "hu": "Hogyan osztható fel egyetlen szívdobbanás"
  }),
  sec2Lead: text({
    "de": "Die Bassdrum hält den Grundpuls, dazwischen passen immer mehr gleich lange Töne. Das nennt man <strong>Unterteilung (Subdivision)</strong>. Je kürzer der Balken, desto kürzer der Ton.",
    "en": "The kick drum keeps the main pulse while more and more equal notes fit in between. This is called <strong>subdivision</strong>. The shorter the bar, the shorter the note."
  }),
  sec2Captions: {
    whole: text({
      "de": "<strong>Ganze:</strong> Ein Ton hält vier Schläge lang aus.",
      "en": "<strong>Whole note:</strong> one note held for four beats."
    }),
    half: text({
      "de": "<strong>Halbe:</strong> Jeder Ton hält zwei Schläge lang aus.",
      "en": "<strong>Half notes:</strong> each note is held for two beats."
    }),
    quarter: text({
      "de": "<strong>Viertel:</strong> genau ein Ton pro Schlag.",
      "en": "<strong>Quarter notes:</strong> exactly one note per beat."
    }),
    eighth: text({
      "de": "<strong>Achtel:</strong> zwei gleichmäßige Töne pro Schlag, gezählt „1 und 2 und“.",
      "en": "<strong>Eighth notes:</strong> two even notes per beat, counted “1 and 2 and”."
    }),
    triplet: text({
      "de": "<strong>Achteltriolen:</strong> drei gleichmäßige Töne in der Zeit von zwei Achteln, gezählt „1-er-lei“.",
      "en": "<strong>Eighth-note triplets:</strong> three even notes in the time of two eighths, counted “1-trip-let”."
    }),
    sixteenth: text({
      "de": "<strong>Sechzehntel:</strong> vier schnelle Töne pro Schlag, gezählt „1 e und a“. Sie sind der Motor von Funk und Rap-Hi-Hats.",
      "en": "<strong>Sixteenth notes:</strong> four quick notes per beat, counted “1 e and a”. They are the engine behind funk grooves and trap hi-hats."
    })
  },
  sec2Counts: {
    eighth: text({
      "de": "+",
      "en": "+"
    }),
    triplet: text({
      "de": "er lei",
      "en": "trip let"
    }),
    sixteenth: text({
      "de": "e + a",
      "en": "e + a"
    })
  },
  sec2DotTitle: text({
    "de": "Was der Punkt hinter der Note bewirkt",
    "en": "What the Dot After a Note Does"
  }),
  sec2DotCaptions: {
    even: text({
      "de": "<strong>Ohne Punkt:</strong> Zwei Viertel sind gleich lang, beide liegen auf dem Schlag.",
      "en": "<strong>Without a dot:</strong> two quarter notes are equally long, and both fall on the beat."
    }),
    dotted: text({
      "de": "<strong>Punktierung:</strong> Der Punkt verlängert die Note um die Hälfte ihres Werts, hier eine Viertel um eine Achtel. So entstehen typische „Lang-kurz“-Motive.",
      "en": "<strong>Dotted note:</strong> the dot makes the note longer by half its value, here a quarter note by an eighth. This creates typical “long-short” patterns."
    })
  },
  sec3Tag: text({
    "de": "3. Das Rhythmus-Rad",
    "en": "3. The Rhythm Wheel",
    "fr": "3. La Roue des Rythmes",
    "es": "3. La Rueda Rítmica",
    "it": "3. La Ruota del Ritmo",
    "nl": "3. Het ritmewiel",
    "da": "3. Rytmehjulet",
    "no": "3. Rytmehjulet",
    "pl": "3. Koło Rytmiczne",
    "tr": "3. Ritim Çarkı",
    "uk": "3. Ритмічне колесо",
    "ur": "3. ردھم وہیل",
    "ar": "3. عجلة الإيقاع",
    "sv": "3. Rytmhjulet",
    "el": "3. Ο τροχός του ρυθμού",
    "fi": "3. Rytmipyörä",
    "pt": "3. A roda do ritmo",
    "ja": "3. リズムの輪",
    "cs": "3. Rytmické kolo",
    "ko": "3. 리듬 바퀴",
    "hu": "3. A ritmuskerék"
  }),
  sec3Chip: text({
    "de": "9 Figuren · 1 Schlag",
    "en": "9 Patterns · 1 Beat",
    "fr": "9 figures · 1 temps",
    "es": "9 figuras · 1 pulso",
    "it": "9 figure · 1 battito",
    "nl": "9 patronen · 1 tel",
    "da": "9 mønstre · 1 slag",
    "no": "9 mønstre · 1 slag",
    "pl": "9 figur · 1 miara",
    "tr": "9 kalıp · 1 vuruş",
    "uk": "9 фігур · 1 доля",
    "ur": "9 شکلیں · 1 بیٹ",
    "ar": "9 أشكال · نبضة واحدة",
    "sv": "9 figurer · 1 slag",
    "el": "9 μοτίβα · 1 χτύπος",
    "fi": "9 kuviota · 1 isku",
    "pt": "9 padrões · 1 tempo",
    "ja": "9つの形 · 1拍",
    "cs": "9 figur · 1 doba",
    "ko": "9가지 모양 · 한 박",
    "hu": "9 figura · 1 ütés"
  }),
  sec3Title: text({
    "de": "Alle Unterteilungen auf demselben Puls erleben",
    "en": "Hear Every Subdivision Over the Same Steady Pulse",
    "fr": "Entendre chaque subdivision sur la même pulsation",
    "es": "Escuchar cada subdivisión sobre el mismo pulso",
    "it": "Ascoltare ogni suddivisione sullo stesso impulso",
    "nl": "Hoor elke onderverdeling over dezelfde vaste puls",
    "da": "Hør hver underdeling over den samme stabile puls",
    "no": "Hør hver underdeling over den samme stødige pulsen",
    "pl": "Usłysz wszystkie podziały na tym samym pulsie",
    "tr": "Tüm alt bölümleri aynı sabit nabız üzerinde duy",
    "uk": "Почуй усі поділи на одному сталому пульсі",
    "ur": "ایک ہی مستحکم نبض پر تمام ذیلی تقسیم سنیں",
    "ar": "اسمع كل التقسيمات فوق النبض الثابت نفسه",
    "sv": "Upplev alla underdelningar över samma puls",
    "el": "Άκου κάθε υποδιαίρεση πάνω στον ίδιο σταθερό παλμό",
    "fi": "Kuuntele jokainen jako saman tasaisen sykkeen päällä",
    "pt": "Ouça cada subdivisão sobre o mesmo pulso constante",
    "ja": "同じ拍の上で、すべての分割を聴く",
    "cs": "Zažij všechna dělení na stejném pulsu",
    "ko": "같은 박 위에서 모든 분할 듣기",
    "hu": "Minden felosztás ugyanazon a lüktetésen"
  }),
  sec3Lead: text({
    "de": "In der Mitte läuft der konstante Viertelpuls. Tippe außen eine Figur an, um sie nahtlos über demselben Puls zu hören – oder starte die <strong>Auto-Tour</strong> im Uhrzeigersinn.",
    "en": "The steady quarter-note pulse sits in the center. Tap any outer pattern to switch seamlessly on the next beat – or turn on <strong>Auto-Tour</strong> clockwise.",
    "fr": "La noire au centre bat une pulsation constante. Touche une figure autour pour basculer sans coupure sur le temps suivant – ou active le <strong>Tour auto</strong> dans le sens horaire.",
    "es": "La negra del centro mantiene un pulso constante. Toca cualquier figura exterior para cambiar sin cortes en el siguiente pulso – o activa el <strong>Recorrido auto</strong> en sentido horario.",
    "it": "La semiminima al centro mantiene una pulsazione costante. Tocca una figura esterna per passare senza interruzioni sul battito successivo – oppure avvia il <strong>Tour automatico</strong> in senso orario.",
    "nl": "In het midden loopt de vaste kwartnootpuls. Tik op een willekeurig patroon aan de buitenkant om bij de volgende tel naadloos te wisselen – of zet de <strong>Auto-Tour</strong> met de klok mee aan.",
    "da": "I midten går den faste fjerdedelspuls. Tryk på et hvilket som helst mønster yderst for at bytte sømløst på næste slag – eller slå på <strong>Auto-tur</strong> med klokken.",
    "no": "I midten går den faste fjerdedelspulsen. Trykk på et hvilket som helst mønster ytterst for å bytte sømløst på neste slag – eller slå på <strong>Auto-tur</strong> med klokken.",
    "pl": "Ćwierćnuta w środku trzyma stały puls. Dotknij dowolnej figury na zewnątrz, aby płynnie przejść w kolejnym uderzeniu – lub włącz <strong>Auto-przegląd</strong> zgodnie z ruchem wskazówek zegara.",
    "tr": "Ortadaki dörtlük nota sabit nabzı tutar. Bir sonraki vuruşta kesintisiz geçmek için dıştaki herhangi bir kalıba dokun – ya da saat yönünde <strong>Oto Tur</strong>u aç.",
    "uk": "Чвертна нота в центрі тримає незмінний пульс. Торкнися будь-якої фігури по колу, щоб плавно перейти на наступній долі — або ввімкни <strong>Авто-тур</strong> за годинниковою стрілкою.",
    "ur": "درمیان میں کوارٹر نوٹ مسلسل نبض برقرار رکھتا ہے۔ اگلی بیٹ پر بغیر رکے بدلنے کے لیے باہر کسی بھی شکل پر ٹیپ کریں — یا گھڑی کی سمت <strong>آٹو ٹور</strong> شروع کریں۔",
    "ar": "تحافظ نغمة الربع في الوسط على نبض ثابت. المس أي شكل في الخارج للانتقال بسلاسة في النبضة التالية — أو شغّل <strong>الجولة التلقائية</strong> باتجاه عقارب الساعة.",
    "sv": "I mitten går den konstanta fjärdedelspulsen. Tryck på en figur i ytterringen för att höra den över samma puls utan avbrott, eller starta <strong>autoturen</strong> medurs.",
    "el": "Στη μέση βρίσκεται ο σταθερός παλμός των τετάρτων. Πάτησε ένα μοτίβο γύρω γύρω και αλλάζει ομαλά στον επόμενο χτύπο ή άνοιξε την <strong>Αυτόματη περιήγηση</strong> δεξιόστροφα.",
    "fi": "Keskellä kulkee tasainen neljäsosasyke. Napauta mitä tahansa ulkokehän kuviota, niin se vaihtuu saumattomasti seuraavalla iskulla – tai kytke päälle <strong>automaattinen kierros</strong> myötäpäivään.",
    "pt": "No centro está o pulso constante de semínimas. Toque em um padrão externo, e a troca acontece sem emendas no próximo tempo. Ou ligue o <strong>Tour automático</strong>, no sentido horário.",
    "ja": "真ん中で4分音符の拍が続きます。外側の形をタップすると、次の拍からなめらかに切り替わります。<strong>自動めぐり</strong>をオンにすると、時計回りに順番に進みます。",
    "cs": "Uprostřed běží stálý čtvrťový puls. Klepni venku na figuru a uslyšíš ji plynule nad týmž pulsem – nebo spusť <strong>automatickou prohlídku</strong> ve směru hodinových ručiček.",
    "ko": "가운데에서 4분음표 박이 이어져요. 바깥쪽 모양을 누르면 다음 박부터 매끄럽게 바뀌어요. <strong>자동으로 돌기</strong>를 켜면 시계 방향으로 차례차례 넘어가요.",
    "hu": "Középen az állandó negyedlüktetés fut. Koppints kívül egy figurára, hogy zökkenőmentesen ugyanarra a lüktetésre halld – vagy indítsd el az <strong>automatikus körutat</strong> az óramutató járása szerint."
  }),
  sec4Tag: text({
    "de": "4. Groove &amp; Timing",
    "en": "4. Groove, Backbeat &amp; Swing",
    "fr": "4. Groove, Backbeat &amp; Swing",
    "es": "4. Groove, backbeat &amp; swing",
    "it": "4. Groove, backbeat &amp; swing",
    "nl": "4. Groove, backbeat &amp; swing",
    "da": "4. Groove, backbeat &amp; swing",
    "no": "4. Groove, backbeat &amp; swing",
    "pl": "4. Groove, backbeat i swing",
    "tr": "4. Groove, backbeat &amp; swing",
    "uk": "4. Ґрув, бекбіт і свінг",
    "ur": "4. گروو، بیک بیٹ اور سوئنگ",
    "ar": "4. الغروف، الباكبيت والسوينغ",
    "sv": "4. Groove &amp; timing",
    "el": "4. Γκρουβ, backbeat και swing",
    "fi": "4. Groove, backbeat ja swing",
    "pt": "4. Groove, backbeat &amp; swing",
    "ja": "4. グルーヴ、バックビート、スウィング",
    "cs": "4. Groove a timing",
    "ko": "4. 그루브, 백비트, 스윙",
    "hu": "4. Groove és időzítés"
  }),
  sec4Chip: text({
    "de": "Onbeat vs. Offbeat",
    "en": "Onbeat vs. Offbeat",
    "fr": "Temps vs Contretemps",
    "es": "Tiempo vs. contratiempo",
    "it": "Battere vs. levare",
    "nl": "Onbeat vs. offbeat",
    "da": "På slaget vs. efterslag",
    "no": "På slaget vs. etterslag",
    "pl": "Onbeat vs. offbeat",
    "tr": "Güçlü vs. zayıf zaman",
    "uk": "Онбіт vs. офбіт",
    "ur": "آن بیٹ بمقابلہ آف بیٹ",
    "ar": "على النبضة ضد خارجها",
    "sv": "På slaget eller offbeat",
    "el": "Στον χτύπο και off-beat",
    "fi": "Iskulla vai iskujen välissä",
    "pt": "Tempo ou contratempo",
    "ja": "表拍と裏拍",
    "cs": "Onbeat vs. offbeat",
    "ko": "정박과 엇박",
    "hu": "Onbeat és offbeat"
  }),
  sec4Title: text({
    "de": "Warum derselbe 4/4-Takt völlig anders grooven kann",
    "en": "Why the Same 4/4 Bar Can Groove Night and Day",
    "fr": "Pourquoi une même mesure à 4/4 change totalement d’âme",
    "es": "Por qué un mismo compás de 4/4 cambia totalmente de alma",
    "it": "Perché lo stesso tempo di 4/4 cambia completamente anima",
    "nl": "Waarom dezelfde 4/4-maat totaal anders kan grooven",
    "da": "Hvorfor den samme 4/4-takten kan groove helt forskelligt",
    "no": "Hvorfor den samme 4/4-takten kan groove helt ulikt",
    "pl": "Dlaczego ten sam takt 4/4 może bujać zupełnie inaczej",
    "tr": "Aynı 4/4 ölçü neden bambaşka bir ruha bürünür?",
    "uk": "Чому той самий такт 4/4 може качати зовсім по-різному",
    "ur": "ایک ہی 4/4 بار کا مزاج دن رات کیسے بدل سکتا ہے",
    "ar": "لماذا يختلف إحساس مازورة 4/4 نفسها كالليل والنهار؟",
    "sv": "Varför samma 4/4-takt kan svänga helt olika",
    "el": "Γιατί το ίδιο 4/4 μπορεί να έχει εντελώς άλλο γκρουβ",
    "fi": "Miksi sama 4/4-tahti voi kuulostaa aivan erilaiselta",
    "pt": "Por que o mesmo 4/4 pode soar tão diferente",
    "ja": "同じ4/4拍子でも、ノリがまったく違うわけ",
    "cs": "Proč může tentýž 4/4 takt mít úplně jiný groove",
    "ko": "같은 4/4박자인데도 느낌이 전혀 다른 까닭",
    "hu": "Miért groove-olhat ugyanaz a 4/4 egészen másként"
  }),
  sec4Lead: text({
    "de": "Ob ein Stück schwer marschiert oder zum Kopfnicken einlädt, hängt davon ab, wo die Akzente sitzen. Die hervorgehobenen Schläge machen den Unterschied.",
    "en": "Whether a rhythm marches or makes your head nod depends on where the accents fall. The highlighted hits make the difference."
  }),
  sec4Captions: {
    march: text({
      "de": "<strong>Marsch:</strong> Die Snare betont die <strong>1 und 3</strong>. Das klingt schwer und gerade.",
      "en": "<strong>March:</strong> the snare accents beats <strong>1 and 3</strong>. It sounds heavy and straight."
    }),
    backbeat: text({
      "de": "<strong>Backbeat:</strong> Die Snare wandert auf die <strong>2 und 4</strong>. Darauf bauen moderner Pop, Rock und Soul.",
      "en": "<strong>Backbeat:</strong> the snare moves to beats <strong>2 and 4</strong>. Modern pop, rock and soul are built on it."
    }),
    syncopation: text({
      "de": "<strong>Synkope:</strong> Der Akzent rückt auf das unbetonte „und“, den <strong>Offbeat</strong>. Hier sind es der Holzblock nach der 2 und die Bassdrum nach der 3.",
      "en": "<strong>Syncopation:</strong> the accent moves to the weak “and”, the <strong>offbeat</strong>. Here it is the woodblock after beat 2 and the kick drum after beat 3."
    }),
    swing: text({
      "de": "<strong>Swing / Shuffle:</strong> Die beiden Achtel eines Schlags sind ungleich lang, etwa 2:1 statt 1:1. Das „und“ kommt später, der Rhythmus federt.",
      "en": "<strong>Swing / shuffle:</strong> the two eighth notes of a beat are uneven, roughly 2:1 instead of 1:1. The “and” comes later, and the rhythm bounces."
    })
  },
  sec5Chip: text({
    "de": "3 gegen 2",
    "en": "3 against 2",
    "fr": "3 pour 2",
    "es": "3 contra 2",
    "it": "3 contro 2",
    "nl": "3 tegen 2",
    "da": "3 mod 2",
    "no": "3 mot 2",
    "pl": "3 przeciw 2",
    "tr": "3'e karşı 2",
    "uk": "3 проти 2",
    "ur": "3 بمقابلہ 2",
    "ar": "3 ضد 2",
    "sv": "3 mot 2",
    "el": "3 εναντίον 2",
    "fi": "3 vastaan 2",
    "pt": "3 contra 2",
    "ja": "3対2",
    "cs": "3 proti 2",
    "ko": "3 대 2",
    "hu": "3 a 2 ellen"
  }),
  sec5Tag: text({
    "de": "5. Polyrhythmik",
    "en": "5. Polyrhythm"
  }),
  sec5Title: text({
    "de": "Zwei Zeitebenen gleichzeitig",
    "en": "Two Clocks at Once"
  }),
  sec5Lead: text({
    "de": "Bei der <strong>Polyrhythmik</strong> laufen zwei gegensätzliche Puls-Raster gleichzeitig. Am häufigsten ist <strong>3 gegen 2</strong>. Höre erst jede Ebene für sich, dann beide zusammen.",
    "en": "<strong>Polyrhythm</strong> layers two contrasting pulse grids at the same time. The most common one is <strong>3 against 2</strong>. Listen to each layer on its own first, then to both together."
  }),
  sec5Captions: {
    both: text({
      "de": "<strong>Beide zusammen:</strong> Im selben Zeitraum schlägt der Holzblock dreimal und die Bassdrum zweimal. Nur auf der Eins treffen sie sich.",
      "en": "<strong>Both together:</strong> in the same span of time, the woodblock plays three times and the kick drum twice. They only meet on beat 1."
    }),
    three: text({
      "de": "<strong>Nur die 3:</strong> Der Holzblock teilt den Takt in drei gleiche Teile.",
      "en": "<strong>Only the 3:</strong> the woodblock divides the bar into three equal parts."
    }),
    two: text({
      "de": "<strong>Nur die 2:</strong> Die Bassdrum teilt denselben Takt in zwei gleiche Teile.",
      "en": "<strong>Only the 2:</strong> the kick drum divides the same bar into two equal parts."
    })
  },
  sec5After: text({
    "de": "Dasselbe Verhältnis <code>3:2</code> steckt in der Klang-Physik: Als Abstand zweier Töne klingt es wie eine reine Quinte.",
    "en": "The same <code>3:2</code> ratio appears in the physics of sound: as the distance between two notes, it is a perfect fifth."
  })
});
