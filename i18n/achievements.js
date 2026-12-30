/**
 * Lauscher • Ko-lokalisierte Texte für Meilensteine, Musiker-Titel & Bonus-Themes (alle 12 Sprachen inkl. ar)
 * 100 % lokal, ohne Punktedruck – speist js/achievements.js und das Konto (#viewSpace).
 */

const ACHIEVEMENTS_I18N = {
  "path-first-stage": {
    title: { de: "Erste Etappe", en: "First Stage",
      fr: "Première étape", es: "Primera etapa", it: "Prima tappa", nl: "Eerste etappe", da: "Første etape", no: "Første etappe", pl: "Pierwszy etap", cs: "První etapa", tr: "İlk aşama", uk: "Перший етап", ur: "پہلا مرحلہ", ar: "المرحلة الأولى", sv: "Första etappen", el: "Πρώτο στάδιο", fi: "Ensimmäinen etappi", pt: "Primeira etapa", ja: "最初のステージ", ko: "첫 단계", hu: "Első szakasz" },
    desc: { de: "Deine erste Lernpfad-Etappe abgeschlossen.", en: "Completed your first learning path stage.",
      fr: "Tu as terminé la première étape de ton parcours.", es: "Has completado tu primera etapa de una ruta de aprendizaje.", it: "Hai completato la tua prima tappa di un percorso.", nl: "Je eerste leerpad-etappe voltooid.", da: "Du har gennemført første etape af et læringsforløb.", no: "Fullført din første etappe i en læringssti.", pl: "Twój pierwszy etap ścieżki nauki ukończony.", cs: "Dokončená první etapa výukové cesty.", tr: "İlk öğrenme yolu aşamanı tamamladın.", uk: "Ти завершив свій перший етап навчального шляху.", ur: "تم نے سیکھنے کے راستے کا پہلا مرحلہ مکمل کر لیا۔", ar: "أكملت أول مرحلة في مسار تعلّمك.", sv: "Du har klarat din första etapp på en lärstig.", el: "Ολοκλήρωσες το πρώτο σου στάδιο σε μονοπάτι μάθησης.", fi: "Ensimmäinen oppimispolun vaihe suoritettu.", pt: "Você concluiu a primeira etapa de uma trilha.", ja: "学習コースのステージをはじめて終えました。", ko: "학습 코스의 첫 단계를 마쳤어요.", hu: "Teljesítetted az első szakaszodat egy tanulási úton." }
  },
  "path-first-complete": {
    title: { de: "Am Ziel", en: "Reached the Goal",
      fr: "Objectif atteint", es: "Meta alcanzada", it: "Obiettivo raggiunto", nl: "Doel bereikt", da: "I mål", no: "I mål", pl: "U celu", cs: "V cíli", tr: "Hedefe ulaştın", uk: "Мети досягнуто", ur: "منزل پر", ar: "بلغت الهدف", sv: "Framme vid målet", el: "Στον προορισμό", fi: "Perillä", pt: "Objetivo alcançado", ja: "目標に到着", ko: "목적지 도착", hu: "Célba érve" },
    desc: { de: "Deinen ersten Lernpfad abgeschlossen.", en: "Completed your first learning path.",
      fr: "Tu as terminé ton premier parcours.", es: "Has completado tu primera ruta de aprendizaje.", it: "Hai completato il tuo primo percorso.", nl: "Je eerste leerpad voltooid.", da: "Du har gennemført dit første læringsforløb.", no: "Fullført din første læringssti.", pl: "Twoja pierwsza ścieżka nauki ukończona.", cs: "Dokončená první výuková cesta.", tr: "İlk öğrenme yolunu tamamladın.", uk: "Ти завершив свій перший навчальний шлях.", ur: "تم نے سیکھنے کا پہلا راستہ مکمل کر لیا۔", ar: "أكملت أول مسار تعلّم لك.", sv: "Du har klarat din första lärstig.", el: "Ολοκλήρωσες το πρώτο σου μονοπάτι μάθησης.", fi: "Ensimmäinen oppimispolku suoritettu.", pt: "Você concluiu sua primeira trilha de aprendizagem.", ja: "学習コースをはじめて最後まで終えました。", ko: "첫 학습 코스를 마쳤어요.", hu: "Teljesítetted az első tanulási utadat." }
  },
  "path-three-complete": {
    title: { de: "Drei Wege zum Ziel", en: "Three Paths to the Goal",
      fr: "Trois chemins vers l’objectif", es: "Tres caminos hacia la meta", it: "Tre percorsi verso l’obiettivo", nl: "Drie paden naar het doel", da: "Tre veje til målet", no: "Tre veier til målet", pl: "Trzy drogi do celu", cs: "Tři cesty k cíli", tr: "Hedefe üç yol", uk: "Три шляхи до мети", ur: "منزل کی طرف تین راستے", ar: "ثلاثة مسارات نحو الهدف", sv: "Tre vägar till målet", el: "Τρεις δρόμοι για τον στόχο", fi: "Kolme tietä perille", pt: "Três caminhos até o objetivo", ja: "3つの道のり", ko: "목적지로 가는 세 길", hu: "Három út a célhoz" },
    desc: { de: "Drei Lernpfade abgeschlossen.", en: "Completed three learning paths.",
      fr: "Tu as terminé trois parcours.", es: "Has completado tres rutas de aprendizaje.", it: "Hai completato tre percorsi.", nl: "Drie leerpaden voltooid.", da: "Du har gennemført tre læringsforløb.", no: "Fullført tre læringsstier.", pl: "Trzy ścieżki nauki ukończone.", cs: "Dokončené tři výukové cesty.", tr: "Üç öğrenme yolunu tamamladın.", uk: "Завершено три навчальні шляхи.", ur: "تم نے سیکھنے کے تین راستے مکمل کر لیے۔", ar: "أكملت ثلاثة مسارات تعلّم.", sv: "Du har klarat tre lärstigar.", el: "Ολοκλήρωσες τρία μονοπάτια μάθησης.", fi: "Kolme oppimispolkua suoritettu.", pt: "Você concluiu três trilhas de aprendizagem.", ja: "学習コースを3つ終えました。", ko: "학습 코스 세 개를 마쳤어요.", hu: "Három tanulási utat teljesítettél." }
  },

  // ===== 1. ENTDECKER =====
  "first-sound": {
    title: {
      de: "Erster Klang", en: "First Sound", fr: "Premier son", es: "Primer sonido",
      it: "Primo suono",
      nl: "Eerste klank", da: "Første klang", no: "Første klang", pl: "Pierwszy dźwięk", cs: "První zvuk", uk: "Перший звук", ur: "پہلا سُر", tr: "İlk Ses", ar: "الصوت الأول", sv: "Första klangen", el: "Ο πρώτος ήχος", fi: "Ensimmäinen sävel", pt: "Primeiro som", ja: "はじめの音", ko: "첫 울림", hu: "Első hang"
    },
    desc: {
      de: "Deine erste Übungsaufgabe in Lauscher gelöst.",
      en: "Solved your very first exercise in Lauscher.",
      fr: "Tu as résolu ton tout premier exercice dans Lauscher.",
      es: "Has resuelto tu primer ejercicio en Lauscher.",
      it: "Hai risolto il tuo primo esercizio in Lauscher.",
      nl: "Je allereerste oefening in Lauscher opgelost.",
      da: "Du har løst din første opgave i Lauscher.",
      no: "Løst din aller første øvelse i Lauscher.",
      pl: "Rozwiązano pierwsze ćwiczenie w Lauscher.",
      cs: "Vyřešená první cvičná úloha v Lauscheru.",
      uk: "Виконано першу вправу в Lauscher.",
      ur: "آپ نے Lauscher میں اپنی پہلی مشق حل کر لی۔",
      tr: "Lauscher'daki ilk alıştırma görevini çözdün.",
      ar: "أتممت أول تمرين لك في Lauscher.",
      sv: "Du har löst din första övningsuppgift i Lauscher.",
      el: "Έλυσες την πρώτη σου άσκηση στον Lauscher.",
      fi: "Ratkaisit aivan ensimmäisen harjoituksesi Lauscherissa.",
      pt: "Você resolveu seu primeiro exercício no Lauscher.",
      ja: "Lauscherで最初の問題を解きました。",
      ko: "Lauscher에서 첫 연습 문제를 풀었어요.",
      hu: "Megoldottad az első gyakorló feladatodat a Lauscherben."
    }
  },
  "category-explorer": {
    title: {
      de: "Weltenbummler", en: "Sound Explorer", fr: "Explorateur sonore", es: "Explorador sonoro",
      it: "Esploratore sonoro",
      nl: "Klankverkenner", da: "Klangudforsker", no: "Klangutforsker", pl: "Odkrywca brzmień", cs: "Světoběžník", uk: "Дослідник звуків", ur: "آواز کا کھوجی", tr: "Ses Kaşifi", ar: "مستكشف الأصوات", sv: "Upptäcktsresande", el: "Ταξίδι στους ήχους", fi: "Maailmanmatkaaja", pt: "Volta ao mundo", ja: "音の旅人", ko: "소리 여행자", hu: "Világjáró"
    },
    desc: {
      de: "In 5 verschiedene Übungskategorien hineingeschnuppert.",
      en: "Tried out 5 different exercise categories.",
      fr: "Tu as découvert 5 catégories d’exercices différentes.",
      es: "Has probado 5 categorías de ejercicios distintas.",
      it: "Hai provato 5 diverse categorie di esercizi.",
      nl: "5 verschillende oefencategorieën uitgeprobeerd.",
      da: "Du har prøvet fem forskellige øvelseskategorier.",
      no: "Prøvd ut 5 ulike øvelseskategorier.",
      pl: "Wypróbowano 5 różnych kategorii ćwiczeń.",
      cs: "Ochutnávka 5 různých kategorií cvičení.",
      uk: "Випробувано 5 різних категорій вправ.",
      ur: "5 مختلف مشقی زمروں کو آزمایا۔",
      tr: "5 farklı alıştırma kategorisine göz attın.",
      ar: "جرّبت 5 فئات مختلفة من التمارين.",
      sv: "Du har provat 5 olika övningskategorier.",
      el: "Δοκίμασες 5 διαφορετικές κατηγορίες ασκήσεων.",
      fi: "Kokeilit 5 eri harjoituskategoriaa.",
      pt: "Você experimentou 5 categorias de exercícios diferentes.",
      ja: "5つの練習カテゴリーを試しました。",
      ko: "서로 다른 연습 분야 5개를 살짝 맛봤어요.",
      hu: "Belekóstoltál 5 különböző gyakorlatkategóriába."
    }
  },
  "knowledge-reader": {
    title: {
      de: "Wissensdurst", en: "Curious Mind", fr: "Esprit curieux", es: "Mente curiosa",
      it: "Mente curiosa",
      nl: "Kennisdorst", da: "Videnstørst", no: "Kunnskapstørst", pl: "Głód wiedzy", cs: "Žízeň po vědění", uk: "Допитливий розум", ur: "متجسس ذہن", tr: "Meraklı Zihin", ar: "عقل شغوف", sv: "Vetgirig", el: "Δίψα για γνώση", fi: "Tiedonjano", pt: "Sede de saber", ja: "知りたがり", ko: "호기심 가득", hu: "Tudásszomj"
    },
    desc: {
      de: "4 verschiedene Module oder Artikel im Wissens-Hub erkundet.",
      en: "Explored 4 different modules or articles in the Knowledge Hub.",
      fr: "Tu as exploré 4 modules ou articles dans l’espace Savoir.",
      es: "Has explorado 4 módulos o artículos en el centro de Saber.",
      it: "Hai esplorato 4 moduli o articoli nella sezione Teoria.",
      nl: "4 verschillende modules of artikelen in de Kennishub verkend.",
      da: "Du har udforsket fire emner eller artikler under Viden.",
      no: "Utforsket 4 ulike moduler eller artikler i kunnskapsdelen.",
      pl: "Przejrzano 4 różne moduły lub artykuły w bazie wiedzy.",
      cs: "Prozkoumané 4 různé moduly nebo články ve Znalostech.",
      uk: "Переглянуто 4 різні розділи чи статті в базі знань.",
      ur: "معلومات کے مرکز میں 4 مختلف ابواب یا مضامین پڑھے۔",
      tr: "Bilgi merkezinde 4 farklı modül veya makale keşfettin.",
      ar: "استكشفت 4 وحدات أو مقالات مختلفة في مركز المعرفة.",
      sv: "Du har utforskat 4 olika moduler eller artiklar i kunskapsdelen.",
      el: "Εξερεύνησες 4 διαφορετικές ενότητες ή άρθρα στις Γνώσεις.",
      fi: "Tutustuit 4 eri osioon tai artikkeliin tietopankissa.",
      pt: "Você explorou 4 seções ou artigos diferentes em Conhecimento.",
      ja: "解説で4つの項目や読みものを開きました。",
      ko: "지식에서 자료나 읽을거리 4개를 둘러봤어요.",
      hu: "Felfedeztél 4 különböző modult vagy cikket a Tudástárban."
    }
  },
  "tool-explorer": {
    title: {
      de: "Werkzeugkasten", en: "Toolbox Pro", fr: "Boîte à outils", es: "Caja de herramientas",
      it: "Cassetta degli attrezzi",
      nl: "Gereedschapskist", da: "Værktøjskasse", no: "Verktøykasse", pl: "Zestaw narzędzi", cs: "Bedna s nářadím", uk: "Набір інструментів", ur: "ٹول باکس ماہر", tr: "Araç Kutusu Ustası", ar: "ماهر الأدوات", sv: "Verktygslådan", el: "Εργαλειοθήκη", fi: "Työkalupakki", pt: "Caixa de ferramentas", ja: "道具の達人", ko: "도구 상자", hu: "Szerszámosláda"
    },
    desc: {
      de: "3 verschiedene Musik-Werkzeuge geöffnet (z. B. Metronom, Stimmgerät, Griffbrett).",
      en: "Opened 3 different music tools (e.g. Metronome, Tuner, Fretboard).",
      fr: "Tu as ouvert 3 outils musicaux différents (ex. Métronome, Accordeur, Manche).",
      es: "Has abierto 3 herramientas musicales distintas (ej. Metrónomo, Afinador, Mástil).",
      it: "Hai aperto 3 strumenti diversi (es. Metronomo, Accordatore, Tastiera).",
      nl: "3 verschillende muziektools geopend (bijv. metronoom, stemapparaat, toets).",
      da: "Du har åbnet tre musikværktøjer, f.eks. metronomen, tuneren og gribebrættet.",
      no: "Åpnet 3 ulike musikkverktøy (f.eks. metronom, stemmer, gripebrett).",
      pl: "Otwarto 3 różne narzędzia muzyczne (np. Metronom, Stroik, Gryf).",
      cs: "Otevřené 3 různé hudební nástroje a pomůcky (např. metronom, ladička, hmatník).",
      uk: "Відкрито 3 різні музичні інструменти (напр. Метроном, Тюнер, Гриф).",
      ur: "3 مختلف میوزک ٹولز استعمال کیے (مثلاً میٹرونوم، ٹیونر، گٹار بورڈ)۔",
      tr: "3 farklı müzik aracını açtın (ör. Metronom, Akort Aleti, Gitar Klavyesi).",
      ar: "فتحت 3 أدوات موسيقية مختلفة (مثل المترونوم والموالِف ورقبة الجيتار).",
      sv: "Du har öppnat 3 olika musikverktyg (t.ex. metronom, stämapparat, greppbräda).",
      el: "Άνοιξες 3 διαφορετικά μουσικά εργαλεία (π.χ. μετρονόμο, κουρδιστήρι, ταστιέρα).",
      fi: "Avasit 3 eri musiikkityökalua (esim. metronomi, viritysmittari, otelauta).",
      pt: "Você abriu 3 ferramentas musicais diferentes (ex.: metrônomo, afinador, braço).",
      ja: "3つの音楽ツールを開きました（メトロノーム、チューナー、指板など）。",
      ko: "서로 다른 음악 도구 3개를 열어 봤어요(예: 메트로놈, 튜너, 지판).",
      hu: "Megnyitottál 3 különböző zenei eszközt (pl. metronóm, hangoló, fogólap)."
    }
  },
  "listen-only": {
    title: {
      de: "Entspanntes Lauschen", en: "Relaxed Listening", fr: "Écoute sereine", es: "Escucha tranquila",
      it: "Ascolto sereno",
      nl: "Ontspannen luisteren", da: "Afslappet lytning", no: "Avslappet lytting", pl: "Spokojne słuchanie", cs: "Pohodový poslech", uk: "Спокійне слухання", ur: "پُرسکون سماعت", tr: "Rahat Dinleme", ar: "استماع هادئ", sv: "Avslappnat lyssnande", el: "Χαλαρή ακρόαση", fi: "Rento kuuntelu", pt: "Escuta relaxada", ja: "ゆったり聴く", ko: "느긋하게 듣기", hu: "Laza hallgatás"
    },
    desc: {
      de: "Einmal den „Nur hören“-Modus zum entspannten Mitlauschen genutzt.",
      en: "Used Listen-Only mode for relaxed, pressure-free listening.",
      fr: "Tu as utilisé le mode « Écoute seule » pour écouter sans pression.",
      es: "Has usado el modo «Solo escuchar» para entrenar sin presión.",
      it: "Hai usato la modalità «Solo ascolto» per allenarti senza fretta.",
      nl: "De modus “Alleen luisteren” gebruikt om ontspannen mee te luisteren.",
      da: "Du har brugt »Lyt kun« til at lytte i dit eget tempo.",
      no: "Brukt «Bare lytt»-modusen for å lytte rolig og uten press.",
      pl: "Użyto trybu „Tylko słuchanie” do spokojnego osłuchiwania się.",
      cs: "Jednou použitý režim „Jen poslech“ k pohodovému naslouchání.",
      uk: "Використано режим «Лише слухання» для спокійного сприйняття.",
      ur: "بغیر دباؤ کے سننے کے لیے ’صرف سنیں‘ موڈ استعمال کیا۔",
      tr: "Baskısız ve rahat dinlemek için «Sadece Dinle» modunu kullandın.",
      ar: "استخدمت وضع «الاستماع فقط» للتدرّب بهدوء وبلا ضغط.",
      sv: "Du har använt läget Bara lyssna för att lyssna utan press.",
      el: "Άκουσες χαλαρά και χωρίς πίεση με τη «Μόνο ακρόαση».",
      fi: "Käytit Vain kuuntelu -tilaa rentoon ja paineettomaan kuunteluun.",
      pt: "Você usou o modo Só ouvir para escutar com calma, sem pressão.",
      ja: "「聴くだけ」モードで、気楽に耳を傾けました。",
      ko: "‘듣기만’ 모드로 느긋하게 들어 봤어요.",
      hu: "Egyszer használtad a „Csak hallgatás” módot kikapcsolódáshoz."
    }
  },
  "all-categories": {
    title: {
      de: "Alle Klangwelten", en: "All Sound Worlds", fr: "Tous les univers", es: "Todos los mundos",
      it: "Tutti i mondi",
      nl: "Alle klankwerelden", da: "Alle klangverdener", no: "Alle klangverdener", pl: "Wszystkie światy", cs: "Všechny světy zvuku", uk: "Усі світи звуку", ur: "تمام صوتی جہان", tr: "Tüm Ses Dünyaları", ar: "كل عوالم الصوت", sv: "Alla klangvärldar", el: "Όλοι οι κόσμοι του ήχου", fi: "Kaikki sointimaailmat", pt: "Todos os mundos sonoros", ja: "すべての音の世界", ko: "모든 소리 세계", hu: "Minden hangvilág"
    },
    desc: {
      de: "In alle 9 Übungskategorien von Lauscher hineingeschnuppert.",
      en: "Tried out all 9 exercise categories in Lauscher.",
      fr: "Tu as découvert les 9 catégories d’exercices de Lauscher.",
      es: "Has probado las 9 categorías de ejercicios de Lauscher.",
      it: "Hai provato tutte e 9 le categorie di esercizi di Lauscher.",
      nl: "Alle 9 oefencategorieën van Lauscher uitgeprobeerd.",
      da: "Du har prøvet alle ni øvelseskategorier i Lauscher.",
      no: "Prøvd ut alle 9 øvelseskategorier i Lauscher.",
      pl: "Wypróbowano wszystkie 9 kategorii ćwiczeń w Lauscher.",
      cs: "Ochutnávka všech 9 kategorií cvičení v Lauscheru.",
      uk: "Випробувано всі 9 категорій вправ у Lauscher.",
      ur: "Lauscher کے تمام 9 مشقی زمروں کو آزمایا۔",
      tr: "Lauscher’daki 9 alıştırma kategorisinin tamamına göz attın.",
      ar: "جرّبت جميع فئات التمارين التسع في Lauscher.",
      sv: "Du har provat alla 9 övningskategorier i Lauscher.",
      el: "Δοκίμασες και τις 9 κατηγορίες ασκήσεων του Lauscher.",
      fi: "Kokeilit kaikkia Lauscherin 9 harjoituskategoriaa.",
      pt: "Você experimentou todas as 9 categorias de exercícios do Lauscher.",
      ja: "Lauscherの9つの練習カテゴリーをすべて試しました。",
      ko: "Lauscher의 연습 분야 9개를 모두 맛봤어요.",
      hu: "Belekóstoltál a Lauscher mind a 9 gyakorlatkategóriájába."
    }
  },
  "all-tools": {
    title: {
      de: "Volle Werkstatt", en: "Full Workshop", fr: "Atelier complet", es: "Taller completo",
      it: "Officina completa",
      nl: "Volle werkplaats", da: "Fuldt værksted", no: "Fullt verksted", pl: "Pełny warsztat", cs: "Plná dílna", uk: "Повна майстерня", ur: "مکمل ورکشاپ", tr: "Eksiksiz Atölye", ar: "ورشة متكاملة", sv: "Full verkstad", el: "Πλήρες εργαστήριο", fi: "Täysi verstas", pt: "Oficina completa", ja: "工房まるごと", ko: "가득 찬 작업실", hu: "Teljes műhely"
    },
    desc: {
      de: "7 verschiedene Musik-Werkzeuge mindestens einmal geöffnet.",
      en: "Opened 7 different music tools at least once.",
      fr: "Tu as ouvert 7 outils musicaux différents au moins une fois.",
      es: "Has abierto 7 herramientas musicales distintas al menos una vez.",
      it: "Hai aperto 7 strumenti musicali diversi almeno una volta.",
      nl: "7 verschillende muziektools minstens één keer geopend.",
      da: "Du har åbnet syv forskellige musikværktøjer mindst én gang.",
      no: "Åpnet 7 ulike musikkverktøy minst én gang.",
      pl: "Otwarto 7 różnych narzędzi muzycznych co najmniej raz.",
      cs: "7 různých hudebních pomůcek aspoň jednou otevřených.",
      tr: "7 farklı müzik aracını en az bir kez açtın.",
      uk: "Відкрито 7 різних музичних інструментів щонайменше раз.",
      ur: "7 مختلف میوزک ٹولز کم از کم ایک بار کھولے۔",
      ar: "فتحت 7 أدوات موسيقية مختلفة مرة واحدة على الأقل.",
      sv: "Du har öppnat 7 olika musikverktyg minst en gång.",
      el: "Άνοιξες τουλάχιστον μία φορά 7 διαφορετικά μουσικά εργαλεία.",
      fi: "Avasit 7 eri musiikkityökalua ainakin kerran.",
      pt: "Você abriu 7 ferramentas musicais diferentes pelo menos uma vez.",
      ja: "7つの音楽ツールを一度は開きました。",
      ko: "서로 다른 음악 도구 7개를 한 번 이상 열어 봤어요.",
      hu: "Legalább egyszer megnyitottál 7 különböző zenei eszközt."
    }
  },
  "knowledge-scholar": {
    title: {
      de: "Theorie-Bibliothek", en: "Theory Library", fr: "Bibliothèque musicale", es: "Biblioteca teórica",
      it: "Biblioteca musicale",
      nl: "Theoriebibliotheek", da: "Teoribibliotek", no: "Teoribibliotek", pl: "Biblioteka teorii", cs: "Knihovna teorie", uk: "Бібліотека теорії", ur: "کتب خانۂ موسیقی", tr: "Teori Kütüphanesi", ar: "مكتبة النظرية", sv: "Teoribiblioteket", el: "Βιβλιοθήκη θεωρίας", fi: "Teoriakirjasto", pt: "Biblioteca de teoria", ja: "理論の本棚", ko: "이론 도서관", hu: "Elméleti könyvtár"
    },
    desc: {
      de: "12 verschiedene Artikel oder Nachschlagewerke im Wissens-Hub erkundet.",
      en: "Explored 12 different articles or references in the Knowledge Hub.",
      fr: "Tu as exploré 12 articles ou fiches dans l’espace Savoir.",
      es: "Has explorado 12 artículos o guías en el centro de Saber.",
      it: "Hai esplorato 12 articoli o riferimenti nella sezione Teoria.",
      nl: "12 verschillende artikelen of naslagwerken in de Kennishub verkend.",
      da: "Du har udforsket 12 forskellige artikler eller opslagsværker under Viden.",
      no: "Utforsket 12 ulike artikler eller oppslagsverk i kunnskapsdelen.",
      pl: "Przejrzano 12 różnych artykułów lub materiałów w bazie wiedzy.",
      cs: "Prozkoumaných 12 různých článků nebo přehledů ve Znalostech.",
      uk: "Опрацьовано 12 різних статей або довідників у базі знань.",
      ur: "معلومات کے مرکز میں 12 مختلف مضامین یا حوالے پڑھے۔",
      tr: "Bilgi merkezinde 12 farklı makale veya kaynak keşfettin.",
      ar: "استكشفت 12 مقالاً أو مرجعاً مختلفاً في مركز المعرفة.",
      sv: "Du har utforskat 12 olika artiklar eller översikter i kunskapsdelen.",
      el: "Εξερεύνησες 12 διαφορετικά άρθρα ή υλικά αναφοράς στις Γνώσεις.",
      fi: "Tutustuit 12 eri artikkeliin tai hakuteokseen tietopankissa.",
      pt: "Você explorou 12 artigos ou guias diferentes em Conhecimento.",
      ja: "解説で12の読みものやリファレンスを開きました。",
      ko: "지식에서 읽을거리나 찾아보기 자료 12개를 둘러봤어요.",
      hu: "Felfedeztél 12 különböző cikket vagy segédletet a Tudástárban."
    }
  },

  // ===== 2. HÖR- & SPIELPRAXIS =====
  "mastered-first": {
    title: {
      de: "Das sitzt",
      en: "Nailed It",
      fr: "C’est acquis",
      es: "Ya lo tienes",
      it: "Ormai è tuo",
      nl: "Onder de knie",
      da: "Det sidder",
      no: "Det sitter",
      pl: "To już umiesz",
      cs: "To sedí",
      tr: "Tam oturdu",
      uk: "Це вже твоє",
      ur: "پکا ہو گیا",
      ar: "أصبح راسخًا",
      sv: "Det sitter",
      el: "Το κατέχεις",
      fi: "Hallussa",
      pt: "Está firme",
      ja: "身につきました",
      ko: "확실해요",
      hu: "Ez már megy"
    },
    desc: {
      de: "Deine erste Stufe sitzt sicher: 17 der letzten 20 Aufgaben auf Anhieb richtig, an zwei Tagen geübt.",
      en: "Mastered your first level: 17 of the last 20 tasks right first time, practiced on two days.",
      fr: "Tu maîtrises ton premier niveau : 17 des 20 derniers exercices réussis du premier coup, en t’entraînant sur deux jours.",
      es: "Dominas tu primer nivel: 17 de los últimos 20 ejercicios bien a la primera, practicando en dos días.",
      it: "Padroneggi il tuo primo livello: 17 degli ultimi 20 compiti giusti al primo colpo, esercitandoti in due giorni.",
      nl: "Je eerste niveau goed onder de knie: 17 van de laatste 20 opgaven meteen goed, op twee dagen geoefend.",
      da: "Du mestrer dit første niveau. Du har øvet på to forskellige dage og svaret rigtigt i første forsøg på 17 af de seneste 20 opgaver.",
      no: "Ditt første nivå sitter trygt: 17 av de siste 20 oppgavene riktig på første forsøk, øvd på to ulike dager.",
      pl: "Pierwszy poziom opanowany: 17 z ostatnich 20 zadań dobrze za pierwszym razem, ćwiczono w dwa różne dni.",
      cs: "První bezpečně zvládnutá úroveň: 17 z posledních 20 úloh správně hned napoprvé, cvičení ve dvou dnech.",
      tr: "İlk seviyen oturdu: son 20 görevin 17’si ilk denemede doğru, iki ayrı günde çalıştın.",
      uk: "Перший рівень засвоєно: 17 з останніх 20 завдань правильно з першої спроби, заняття у два різні дні.",
      ur: "پہلا لیول پختہ ہو گیا: آخری 20 میں سے 17 سوال پہلی کوشش میں درست، دو مختلف دنوں میں مشق۔",
      ar: "أتقنت مستواك الأول: 17 من آخر 20 تمريناً صحيحة من المحاولة الأولى، مع التدرّب في يومين.",
      sv: "Din första nivå sitter säkert: 17 av de senaste 20 uppgifterna rätt på första försöket, övat på två dagar.",
      el: "Κατέκτησες το πρώτο σου επίπεδο: 17 από τις τελευταίες 20 ασκήσεις σωστές με την πρώτη, σε δύο μέρες.",
      fi: "Ensimmäinen taso hallussa: 17 viimeisistä 20 tehtävästä heti oikein, harjoiteltu kahtena päivänä.",
      pt: "Você dominou seu primeiro nível: 17 das últimas 20 tarefas certas de primeira, praticadas em dois dias.",
      ja: "はじめてレベルを習得しました。2日に分けて練習し、直近20問のうち17問に一度で正解しました。",
      ko: "첫 레벨을 확실히 익혔어요. 이틀에 걸쳐 연습하며 최근 20문제 가운데 17문제를 한 번에 맞혔어요.",
      hu: "Az első szinted biztosan megy: az utolsó 20 feladatból 17 elsőre helyes volt, két nap gyakorlással."
    }
  },
  "mastered-five": {
    title: {
      de: "Festes Fundament",
      en: "Solid Foundation",
      fr: "Bases solides",
      es: "Base sólida",
      it: "Basi solide",
      nl: "Stevig fundament",
      da: "Solidt grundlag",
      no: "Solid grunnlag",
      pl: "Solidny fundament",
      cs: "Pevné základy",
      tr: "Sağlam Temel",
      uk: "Міцний фундамент",
      ur: "مضبوط بنیاد",
      ar: "أساس متين",
      sv: "Stabil grund",
      el: "Γερά θεμέλια",
      fi: "Vankka perusta",
      pt: "Base sólida",
      ja: "しっかりした土台",
      ko: "튼튼한 기초",
      hu: "Szilárd alap"
    },
    desc: {
      de: "Fünf Stufen sitzen sicher.",
      en: "Mastered five levels.",
      fr: "Tu maîtrises cinq niveaux.",
      es: "Dominas cinco niveles.",
      it: "Padroneggi cinque livelli.",
      nl: "Vijf niveaus onder de knie.",
      da: "Du mestrer fem niveauer.",
      no: "Fem nivåer sitter trygt.",
      pl: "Opanowano pięć poziomów.",
      cs: "Pět bezpečně zvládnutých úrovní.",
      tr: "Beş seviye tam oturdu.",
      uk: "Засвоєно п’ять рівнів.",
      ur: "پانچ لیول پختہ ہو گئے۔",
      ar: "أتقنت خمسة مستويات.",
      sv: "Fem nivåer sitter säkert.",
      el: "Κατέκτησες πέντε επίπεδα.",
      fi: "Viisi tasoa hallussa.",
      pt: "Você dominou cinco níveis.",
      ja: "5つのレベルを習得しました。",
      ko: "레벨 다섯 개를 확실히 익혔어요.",
      hu: "Öt szint biztosan megy."
    }
  },
  "mastered-areas": {
    title: {
      de: "Vielseitiges Gehör",
      en: "Versatile Ear",
      fr: "Oreille polyvalente",
      es: "Oído versátil",
      it: "Orecchio versatile",
      nl: "Veelzijdig gehoor",
      da: "Alsidigt gehør",
      no: "Allsidig gehør",
      pl: "Wszechstronne ucho",
      cs: "Všestranný sluch",
      tr: "Çok Yönlü Kulak",
      uk: "Різнобічний слух",
      ur: "ہمہ گیر سماعت",
      ar: "أذن متعددة المهارات",
      sv: "Mångsidigt gehör",
      el: "Πολύπλευρο αυτί",
      fi: "Monipuolinen korva",
      pt: "Ouvido versátil",
      ja: "幅広い耳",
      ko: "두루 밝은 귀",
      hu: "Sokoldalú hallás"
    },
    desc: {
      de: "In 5 verschiedenen Übungskategorien sitzt je eine Stufe sicher.",
      en: "Mastered one level in each of 5 different exercise categories.",
      fr: "Tu maîtrises au moins un niveau dans 5 catégories d’exercices différentes.",
      es: "Dominas al menos un nivel en 5 categorías de ejercicios distintas.",
      it: "Padroneggi almeno un livello in 5 diverse categorie di esercizi.",
      nl: "In 5 verschillende oefencategorieën telkens één niveau onder de knie.",
      da: "Du mestrer et niveau i hver af fem forskellige øvelseskategorier.",
      no: "Ett nivå sitter trygt i 5 ulike øvelseskategorier.",
      pl: "Opanowano co najmniej jeden poziom w 5 różnych kategoriach ćwiczeń.",
      cs: "V 5 různých kategoriích cvičení po jedné bezpečně zvládnuté úrovni.",
      tr: "5 farklı alıştırma kategorisinin her birinde bir seviye oturdu.",
      uk: "Засвоєно щонайменше по одному рівню в 5 різних категоріях вправ.",
      ur: "مشقوں کی 5 مختلف اقسام میں کم از کم ایک ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى واحداً على الأقل في 5 فئات مختلفة من التمارين.",
      sv: "En nivå sitter säkert i var och en av 5 olika övningskategorier.",
      el: "Κατέκτησες από ένα επίπεδο σε 5 διαφορετικές κατηγορίες ασκήσεων.",
      fi: "Yksi taso hallussa 5 eri harjoituskategoriassa.",
      pt: "Você dominou um nível em cada uma de 5 categorias diferentes.",
      ja: "5つの練習カテゴリーで、1つずつレベルを習得しました。",
      ko: "서로 다른 연습 분야 5개에서 레벨을 하나씩 확실히 익혔어요.",
      hu: "5 különböző gyakorlatkategóriában egy-egy szint biztosan megy."
    }
  },
  "mastered-lasting": {
    title: {
      de: "Bleibt im Ohr",
      en: "Here to Stay",
      fr: "Gravé dans l’oreille",
      es: "Se queda en el oído",
      it: "Resta nell’orecchio",
      nl: "Blijft hangen",
      da: "Det hænger ved",
      no: "Blir i øret",
      pl: "Zostaje w uchu",
      cs: "Zůstává v uchu",
      tr: "Kulakta Kalır",
      uk: "Лишається на слуху",
      ur: "کانوں میں بسا ہوا",
      ar: "يبقى في الأذن",
      sv: "Stannar i örat",
      el: "Μένει στο αυτί",
      fi: "Jäi korvaan",
      pt: "Ficou no ouvido",
      ja: "耳に残る力",
      ko: "귀에 남아요",
      hu: "A fülben marad"
    },
    desc: {
      de: "Eine sichere Stufe auch 90 Tage nach der letzten Auffrischung noch gekonnt.",
      en: "Still on top of a mastered level 90 days after its last refresher.",
      fr: "Tu maîtrises encore un niveau 90 jours après sa dernière révision.",
      es: "Sigues dominando un nivel 90 días después de su último repaso.",
      it: "Padroneggi ancora un livello 90 giorni dopo l’ultimo ripasso.",
      nl: "Een beheerst niveau ook 90 dagen na de laatste opfrisbeurt nog steeds onder de knie.",
      da: "Du mestrer stadig et niveau 90 dage efter sidste genopfriskning.",
      no: "Et mestret nivå sitter fortsatt 90 dager etter siste oppfriskning.",
      pl: "Opanowany poziom nadal pewny 90 dni po ostatniej powtórce.",
      cs: "Bezpečná úroveň zvládnutá i 90 dní po posledním osvěžení.",
      tr: "Oturmuş bir seviye, son tazelemeden 90 gün sonra bile hâlâ yerinde.",
      uk: "Засвоєний рівень і через 90 днів після останнього повторення все ще вдається.",
      ur: "آخری دہرائی کے 90 دن بعد بھی ایک پختہ لیول یاد رہا۔",
      ar: "ما زلت تتقن مستوى بعد 90 يوماً من آخر مراجعة له.",
      sv: "En nivå sitter fortfarande säkert 90 dagar efter den senaste repetitionen.",
      el: "Ένα επίπεδο που κατέκτησες στέκει γερά 90 μέρες μετά την τελευταία επανάληψη.",
      fi: "Hallitsit tason vielä 90 päivää viimeisen kertauksen jälkeen.",
      pt: "Você continua dominando um nível 90 dias depois da última revisão.",
      ja: "最後の復習から90日たっても、習得したレベルが身についていました。",
      ko: "확실히 익힌 레벨을 마지막 복습에서 90일이 지난 뒤에도 해냈어요.",
      hu: "Egy biztos szintet 90 nappal az utolsó felfrissítés után is tudtál."
    }
  },
  "streak-5": {
    title: {
      de: "Im Flow", en: "In the Flow", fr: "Dans le flow", es: "En sintonía",
      it: "Nel flusso",
      nl: "In de flow", da: "Godt i gang", no: "I flytsonen", pl: "W rytmie", cs: "V proudu", uk: "У потоці", ur: "روانی میں", tr: "Akışta", ar: "في الانسجام", sv: "I flytet", el: "Σε ροή", fi: "Flow päällä", pt: "No embalo", ja: "いい流れ", ko: "흐름을 타고", hu: "Lendületben"
    },
    desc: {
      de: "5 richtige Antworten hintereinander in einer Sitzung.",
      en: "5 correct answers in a row during a single session.",
      fr: "5 bonnes réponses d’affilée au cours d’une séance.",
      es: "5 respuestas correctas seguidas en una sesión.",
      it: "5 risposte corrette consecutive in una sessione.",
      nl: "5 goede antwoorden achter elkaar in één sessie.",
      da: "5 rigtige svar i træk i samme øvesession.",
      no: "5 riktige svar på rad i én økt.",
      pl: "5 poprawnych odpowiedzi z rzędu podczas jednej sesji.",
      cs: "5 správných odpovědí za sebou v jednom cvičení.",
      uk: "5 правильних відповідей поспіль за одне заняття.",
      ur: "ایک نشست میں لگاتار 5 درست جوابات۔",
      tr: "Tek bir oturumda art arda 5 doğru yanıt.",
      ar: "5 إجابات صحيحة متتالية في جلسة واحدة.",
      sv: "5 rätta svar i rad under ett och samma pass.",
      el: "5 σωστές απαντήσεις στη σειρά μέσα σε μία εξάσκηση.",
      fi: "5 oikeaa vastausta peräkkäin yhden harjoituksen aikana.",
      pt: "5 respostas corretas seguidas em uma sessão.",
      ja: "1回の練習で5問続けて正解しました。",
      ko: "한 번에 이어서 5문제 연속으로 맞혔어요.",
      hu: "5 helyes válasz egymás után egyetlen gyakorlásban."
    }
  },
  "streak-10": {
    title: {
      de: "Ganz Ohr", en: "All Ears", fr: "Tout ouïe", es: "Todo oídos",
      it: "Tutto orecchi",
      nl: "Eén en al oor", da: "Spidse ører", no: "Spisset øre", pl: "Czujne ucho", cs: "Jedno ucho", uk: "Увесь в увазі", ur: "مکمل توجہ", tr: "Can Kulağı", ar: "كلي آذان صاغية", sv: "Idel öra", el: "Όλο αυτιά", fi: "Pelkkänä korvana", pt: "Só ouvidos", ja: "全身が耳", ko: "귀를 쫑긋", hu: "Csupa fül"
    },
    desc: {
      de: "10 richtige Antworten hintereinander in einer Sitzung.",
      en: "10 correct answers in a row during a single session.",
      fr: "10 bonnes réponses d’affilée au cours d’une séance.",
      es: "10 respuestas correctas seguidas en una sesión.",
      it: "10 risposte corrette consecutive in una sessione.",
      nl: "10 goede antwoorden achter elkaar in één sessie.",
      da: "10 rigtige svar i træk i samme øvesession.",
      no: "10 riktige svar på rad i én økt.",
      pl: "10 poprawnych odpowiedzi z rzędu podczas jednej sesji.",
      cs: "10 správných odpovědí za sebou v jednom cvičení.",
      uk: "10 правильних відповідей поспіль за одне заняття.",
      ur: "ایک نشست میں لگاتار 10 درست جوابات۔",
      tr: "Tek bir oturumda art arda 10 doğru yanıt.",
      ar: "10 إجابات صحيحة متتالية في جلسة واحدة.",
      sv: "10 rätta svar i rad under ett och samma pass.",
      el: "10 σωστές απαντήσεις στη σειρά μέσα σε μία εξάσκηση.",
      fi: "10 oikeaa vastausta peräkkäin yhden harjoituksen aikana.",
      pt: "10 respostas corretas seguidas em uma sessão.",
      ja: "1回の練習で10問続けて正解しました。",
      ko: "한 번에 이어서 10문제 연속으로 맞혔어요.",
      hu: "10 helyes válasz egymás után egyetlen gyakorlásban."
    }
  },
  "three-clefs": {
    title: {
      de: "Schlüssel-Kenner", en: "Clef Navigator", fr: "Maître des clés", es: "Dominio de claves",
      it: "Esperto di chiavi",
      nl: "Sleutelkenner", da: "Nøglekender", no: "Nøkkelkjenner", pl: "Znawca kluczy", cs: "Znalost klíčů", uk: "Знавець ключів", ur: "کلیف ماہر", tr: "Anahtar Ustası", ar: "خبير المفاتيح", sv: "Klavkännare", el: "Γνώστης των κλειδιών", fi: "Avainten tuntija", pt: "Especialista em claves", ja: "音部記号の案内人", ko: "음자리표 전문가", hu: "Kulcsok ismerője"
    },
    desc: {
      de: "Im Violin-, Bass- und Altschlüssel sitzt je eine Stufe sicher.",
      en: "Mastered one reading level each in Treble, Bass, and Alto clef.",
      fr: "Tu maîtrises un niveau en clé de Sol, un en clé de Fa et un en clé d’Ut 3.",
      es: "Dominas un nivel en clave de sol, otro en clave de fa y otro en clave de do en 3.ª.",
      it: "Padroneggi un livello in chiave di violino, uno in chiave di basso e uno in chiave di contralto.",
      nl: "In de viool-, bas- en altsleutel telkens één niveau onder de knie.",
      da: "Du mestrer et niveau i hver af de tre nøgler, G-nøglen, F-nøglen og altnøglen.",
      no: "Ett nivå sitter trygt i fiolin-, bass- og altnøkkel.",
      pl: "Opanowano po jednym poziomie w kluczu wiolinowym, basowym i altowym.",
      cs: "Po jedné bezpečně zvládnuté úrovni v houslovém, basovém a altovém klíči.",
      tr: "Sol, Fa ve Do (Alto) anahtarlarının her birinde bir seviye oturdu.",
      uk: "Засвоєно по одному рівню у скрипковому, басовому та альтовому ключах.",
      ur: "ٹریبل، باس اور آلٹو کلیف میں ایک ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في كل من مفتاح صول ومفتاح فا ومفتاح دو (ألتو).",
      sv: "En läsnivå vardera i G-klav, basklav och altklav sitter säkert.",
      el: "Κατέκτησες από ένα επίπεδο ανάγνωσης στο κλειδί του σολ, του φα και του ντο (άλτο).",
      fi: "Yksi lukutaso hallussa G-, F- ja alttoavaimella.",
      pt: "Você dominou um nível de leitura em clave de sol, um em clave de fá e um em clave de dó.",
      ja: "ト音・ヘ音・アルト記号の読譜で、1つずつレベルを習得しました。",
      ko: "높은음자리표, 낮은음자리표, 알토표에서 레벨을 하나씩 확실히 익혔어요.",
      hu: "Violin-, basszus- és altkulcsban egy-egy szint biztosan megy."
    }
  },
  "score-pilot": {
    title: {
      de: "Partitur-Lotse", en: "Score Navigator", fr: "Pilote de partition", es: "Guía de partitura",
      it: "Pilota di spartito",
      nl: "Partituurgids", da: "Partiturguide", no: "Partiturlos", pl: "Nawigator partytury", cs: "Průvodce partiturou", uk: "Штурман партитури", ur: "اسکور گائیڈ", tr: "Partisyon Rehberi", ar: "مرشد المدونة", sv: "Partiturlots", el: "Πλοηγός παρτιτούρας", fi: "Partituurin luotsi", pt: "Guia da partitura", ja: "楽譜の案内人", ko: "악보 길잡이", hu: "Partitúrakalauz"
    },
    desc: {
      de: "In „Symbole & Begriffe“ sitzt die Stufe „Ablauf & Form“ oder „Alle“ sicher.",
      en: "Mastered the “Form & Roadmaps” or “All” level in “Symbols & Markings”.",
      fr: "Tu maîtrises le niveau « Structure & reprises » ou « Tout » dans « Symboles & indications ».",
      es: "Dominas el nivel «Estructura y saltos» o «Todo» en «Símbolos e indicaciones».",
      it: "Padroneggi il livello «Struttura e ritornelli» o «Tutto» in «Simboli e indicazioni».",
      nl: "In “Symbolen & termen” het niveau “Verloop & vorm” of “Alle” onder de knie.",
      da: "Niveauet »Forløb & form« eller »Alle« sidder sikkert i »Symboler og begreber«.",
      no: "Nivået «Forløp & form» eller «Alle» sitter trygt i «Symboler og begreper».",
      pl: "Opanowano poziom „Przebieg i forma” lub „Wszystkie” w ćwiczeniu „Symbole i oznaczenia”.",
      cs: "V části „Značky a pojmy“ bezpečně zvládnutá úroveň „Průběh a forma“ nebo „Všechny“.",
      tr: "“Semboller ve İşaretler” alıştırmasında “Akış ve Form” veya “Tümü” seviyesi oturdu.",
      uk: "У вправі «Символи й позначення» засвоєно рівень «Форма й повтори» або «Усі».",
      ur: "«علامات اور ہدایات» میں «ترتیب اور علامات» یا «سب» والا لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى «التسلسل والقالب» أو «الكل» في «الرموز والعلامات».",
      sv: "Nivån ”Form och förlopp” eller ”Alla” i ”Symboler och spelanvisningar” sitter säkert.",
      el: "Κατέκτησες το επίπεδο «Μορφή και πορεία» ή «Όλα» στα «Σύμβολα και ενδείξεις».",
      fi: "Harjoituksen ”Merkit ja termit” taso ”Muoto ja kertaukset” tai ”Kaikki” hallussa.",
      pt: "Você dominou o nível “Forma e roteiros” ou “Tudo” em “Símbolos e termos”.",
      ja: "「記号と標語」で「形式と進み方」または「すべて」のレベルを習得しました。",
      ko: "‘기호와 용어’에서 ‘연주 순서와 형식’이나 ‘모두’ 레벨을 확실히 익혔어요.",
      hu: "A „Jelek és fogalmak” gyakorlatban a „Sorrend és forma” vagy a „Mind” szint biztosan megy."
    }
  },
  "sing-session": {
    title: {
      de: "Warme Stimme", en: "Warm Voice", fr: "Voix échauffée", es: "Voz en forma",
      it: "Voce calda",
      nl: "Warme stem", da: "Varm stemme", no: "Varm stemme", pl: "Rozgrzany głos", cs: "Zahřátý hlas", uk: "Теплий голос", ur: "تیار آواز", tr: "Sıcak Ses", ar: "صوت دافئ", sv: "Varm röst", el: "Ζεστή φωνή", fi: "Lämmin ääni", pt: "Voz aquecida", ja: "あたたまった声", ko: "따뜻한 목소리", hu: "Bemelegített hang"
    },
    desc: {
      de: "Ein komplettes Programm im Bereich „Singen“ abgeschlossen.",
      en: "Completed a full routine in the Singing section.",
      fr: "Tu as terminé un programme complet dans le module Chant.",
      es: "Has completado un programa entero en el módulo de Canto.",
      it: "Hai completato un programma intero nella sezione Canto.",
      nl: "Een volledig programma in het onderdeel “Zingen” voltooid.",
      da: "Du har gennemført et helt program under Sang.",
      no: "Fullført et helt program i delen «Sang».",
      pl: "Ukończono pełny program w module Śpiew.",
      cs: "Dokončený celý program v části „Zpěv“.",
      uk: "Завершено повну програму в розділі «Спів».",
      ur: "’گانا‘ ماڈیول میں ایک مکمل پروگرام پورا کیا۔",
      tr: "«Şan» bölümünde tam bir programı tamamladın.",
      ar: "أكملت برنامجاً كاملاً في وحدة «الغناء والإحماء».",
      sv: "Du har gjort ett helt pass i sångmodulen.",
      el: "Ολοκλήρωσες μια πλήρη σειρά ασκήσεων στο τραγούδι.",
      fi: "Teit kokonaisen ohjelman osiossa ”Laulaminen”.",
      pt: "Você completou uma rotina inteira na área de canto.",
      ja: "「歌う」の発声メニューを最後まで行いました。",
      ko: "‘노래’에서 프로그램 하나를 끝까지 마쳤어요.",
      hu: "Teljesítettél egy egész programot az „Éneklés” részben."
    }
  },
  "blind-groove": {
    title: {
      de: "Innerer Puls", en: "Inner Pulse", fr: "Pulsation intérieure", es: "Pulso interior",
      it: "Polso interiore",
      nl: "Innerlijke puls", da: "Indre puls", no: "Indre puls", pl: "Wewnętrzny puls", cs: "Vnitřní puls", uk: "Внутрішній пульс", ur: "اندرونی تال", tr: "İçsel Nabız", ar: "النبض الداخلي", sv: "Inre puls", el: "Εσωτερικός παλμός", fi: "Sisäinen syke", pt: "Pulso interno", ja: "内なる拍", ko: "마음속의 박", hu: "Belső lüktetés"
    },
    desc: {
      de: "Eine Blindflug-Runde beim Rhythmus-Nachklopfen gemeistert.",
      en: "Passed a blind-mode round in Rhythm Tap-Back.",
      fr: "Tu as réussi une manche à l’aveugle en rythme frappé.",
      es: "Has superado una ronda a ciegas en marcar el ritmo.",
      it: "Hai superato un giro alla cieca nel ritmo battuto.",
      nl: "Een blinde ronde bij Ritme natikken gehaald.",
      da: "Mestret en runde blindflyvning i »Klap efter gehør«.",
      no: "Mestret en runde blindflyging i «Klapp etter gehør».",
      pl: "Zaliczono rundę na ślepo w wystukiwaniu rytmu.",
      cs: "Zvládnuté kolo naslepo při vyťukávání rytmu.",
      uk: "Пройдено раунд «наосліп» у відстукуванні ритму.",
      ur: "بلائنڈ موڈ میں تال تھپکنے کا مرحلہ کامیابی سے مکمل کیا۔",
      tr: "Ritim Tekrarı alıştırmasında kör mod turunu başarıyla geçtin.",
      ar: "اجتزت جولة الوضع الأعمى في تمرين إعادة نقر الإيقاع.",
      sv: "Du har klarat en runda i blindo i Tryck efter rytmen.",
      el: "Πέρασες έναν γύρο στα τυφλά στο χτύπημα ρυθμού.",
      fi: "Selvitit sokkolentokierroksen rytmin taputuksessa.",
      pt: "Você concluiu uma rodada às cegas em “Bater o ritmo”.",
      ja: "「リズム打ち」のブラインドモードを1回成功させました。",
      ko: "리듬 따라 치기에서 블라인드 모드를 성공했어요.",
      hu: "Teljesítettél egy vakrepülés kört a ritmus visszakopogásában."
    }
  },
  "tritone-tamer": {
    title: {
      de: "Tritonus-Zähmer", en: "Tritone Tamer", fr: "Dompteur de triton", es: "Domador del tritono",
      it: "Domatore di tritono",
      nl: "Tritonustemmer", da: "Tritonustemmer", no: "Tritonustemmer", pl: "Pogromca trytonu", cs: "Krocení tritónu", uk: "Приборкувач тритону", ur: "ٹرائی ٹون ماہر", tr: "Triton Avcısı", ar: "مروّض الترايتون", sv: "Tritonustämjare", el: "Δαμαστής του τριτόνου", fi: "Tritonuksen kesyttäjä", pt: "Domador do trítono", ja: "トライトーン使い", ko: "셋온음 조련사", hu: "Tritónuszszelídítő"
    },
    desc: {
      de: "Eine Intervall-Stufe mit Tritonus sitzt sicher („Alle Intervalle“ oder „Bis zur Oktave mit Tritonus“).",
      en: "Mastered an interval level that includes the tritone (“All Intervals” or “Up to the octave with tritone”).",
      fr: "Tu maîtrises un niveau d’intervalles avec triton (« Tous les intervalles » ou « Jusqu’à l’octave avec triton »).",
      es: "Dominas un nivel de intervalos con tritono («Todos los intervalos» o «Hasta la octava con tritono»).",
      it: "Padroneggi un livello di intervalli con tritono («Tutti gli intervalli» o «Fino all’ottava con tritono»).",
      nl: "Een intervalniveau met tritonus onder de knie (“Alle intervallen” of “Tot het octaaf met tritonus”).",
      da: "Et intervalniveau med tritonus sidder sikkert (»Alle intervaller« eller »Op til oktaven med tritonus«).",
      no: "Et intervallnivå med tritonus sitter trygt («Alle intervaller» eller «Opp til oktaven med tritonus»).",
      pl: "Opanowano poziom interwałów z trytonem („Wszystkie interwały” lub „Do oktawy z trytonem”).",
      cs: "Bezpečně zvládnutá úroveň intervalů s tritónem („Všechny intervaly“ nebo „Po oktávu s tritónem“).",
      tr: "Triton içeren bir aralık seviyesi oturdu (“Tüm Aralıklar” veya “Triton dahil sekizliye kadar”).",
      uk: "Засвоєно рівень інтервалів із тритоном («Усі інтервали» або «До октави з тритоном»).",
      ur: "ٹرائی ٹون والا ایک انٹرول لیول پختہ ہو گیا («تمام انٹرولز» یا «ٹرائی ٹون سمیت آکٹیو تک»)۔",
      ar: "أتقنت مستوى مسافات يتضمّن التريتون («جميع المسافات» أو «حتى الأوكتاف مع التريتون»).",
      sv: "En intervallnivå med tritonus sitter säkert (”Alla intervall” eller ”Till oktaven med tritonus”).",
      el: "Κατέκτησες ένα επίπεδο διαστημάτων με τρίτονο («Όλα τα διαστήματα» ή «Έως την οκτάβα με τρίτονο»).",
      fi: "Hallussa intervallitaso, jossa on mukana tritonus (”Kaikki intervallit” tai ”Oktaaviin asti, myös tritonus”).",
      pt: "Você dominou um nível de intervalos com o trítono (“Todos os intervalos” ou “Até a oitava com o trítono”).",
      ja: "トライトーンを含む音程レベル（「すべての音程」または「トライトーンを含むオクターブまで」）を習得しました。",
      ko: "셋온음이 있는 음정 레벨을 확실히 익혔어요(‘모든 음정’ 또는 ‘옥타브까지 (셋온음 포함)’).",
      hu: "Egy tritónuszos hangközszint biztosan megy („Minden hangköz” vagy „Az oktávig tritónusszal”)."
    }
  },
  "streak-20": {
    title: {
      de: "Unaufhaltbar", en: "Unstoppable", fr: "Inarrêtable", es: "Imparable",
      it: "Inarrestabile",
      nl: "Niet te stoppen", da: "Ustoppelig", no: "Ustoppelig", pl: "Nie do zatrzymania", cs: "K nezastavení", uk: "Нестримний", ur: "ناقابلِ تسخیر", tr: "Durdurulamaz", ar: "لا يُوقف", sv: "Ostoppbar", el: "Ασταμάτητο αυτί", fi: "Pysäyttämätön", pt: "Imparável", ja: "止まらない", ko: "멈출 수 없어", hu: "Megállíthatatlan"
    },
    desc: {
      de: "20 richtige Antworten hintereinander in einer Sitzung.",
      en: "20 correct answers in a row during a single session.",
      fr: "20 bonnes réponses d’affilée au cours d’une même séance.",
      es: "20 respuestas correctas seguidas en una sola sesión.",
      it: "20 risposte corrette consecutive in una sola sessione.",
      nl: "20 goede antwoorden achter elkaar in één sessie.",
      da: "20 rigtige svar i træk i samme øvesession.",
      no: "20 riktige svar på rad i én økt.",
      pl: "20 poprawnych odpowiedzi z rzędu podczas jednej sesji.",
      cs: "20 správných odpovědí za sebou v jednom cvičení.",
      uk: "20 правильних відповідей поспіль за одне заняття.",
      ur: "ایک نشست میں لگاتار 20 درست جوابات۔",
      tr: "Tek bir oturumda art arda 20 doğru yanıt.",
      ar: "20 إجابة صحيحة متتالية في جلسة واحدة.",
      sv: "20 rätta svar i rad under ett och samma pass.",
      el: "20 σωστές απαντήσεις στη σειρά μέσα σε μία εξάσκηση.",
      fi: "20 oikeaa vastausta peräkkäin yhden harjoituksen aikana.",
      pt: "20 respostas corretas seguidas em uma sessão.",
      ja: "1回の練習で20問続けて正解しました。",
      ko: "한 번에 이어서 20문제 연속으로 맞혔어요.",
      hu: "20 helyes válasz egymás után egyetlen gyakorlásban."
    }
  },
  "interval-all-directions": {
    title: {
      de: "Aus jedem Winkel", en: "Every Angle", fr: "Sous tous les angles", es: "Desde cada ángulo",
      it: "Da ogni angolazione",
      nl: "Vanuit elke hoek", da: "Fra alle vinkler", no: "Fra alle vinkler", pl: "Z każdej strony", cs: "Ze všech úhlů", uk: "З усіх боків", ur: "ہر زاویے سے", tr: "Her Açıdan", ar: "من كل زاوية", sv: "Från alla håll", el: "Από κάθε γωνία", fi: "Joka kulmasta", pt: "De todos os ângulos", ja: "あらゆる角度から", ko: "모든 각도에서", hu: "Minden oldalról"
    },
    desc: {
      de: "In allen 4 Hörarten sitzt je eine Intervall-Stufe sicher (Aufwärts, Abwärts, Gleichzeitig & Grundton-Fläche).",
      en: "Mastered one interval level in each of the 4 listening modes (Ascending, Descending, Harmonic & Drone).",
      fr: "Tu maîtrises un niveau d’intervalles dans chacun des 4 modes d’écoute (ascendant, descendant, harmonique et bourdon).",
      es: "Dominas un nivel de intervalos en cada uno de los 4 modos de escucha (ascendente, descendente, armónico y bordón).",
      it: "Padroneggi un livello di intervalli in ognuna delle 4 modalità di ascolto (ascendente, discendente, armonico e bordone).",
      nl: "In alle 4 luistermodi telkens één intervalniveau onder de knie (Stijgend, Dalend, Gelijktijdig & Grondtoon-drone).",
      da: "Du mestrer samme intervalniveau i alle fire varianter. Du har genkendt intervaller opad, nedad, samtidig og over en bordun.",
      no: "Ett intervallnivå sitter trygt i alle 4 lyttemåter (stigende, synkende, samtidig og bordun).",
      pl: "Opanowano po jednym poziomie interwałów w każdym z 4 trybów słuchania (w górę, w dół, harmonicznie i z burdonem).",
      cs: "Ve všech 4 způsobech poslechu po jedné bezpečně zvládnuté úrovni intervalů (vzestupně, sestupně, současně a nad drženým základním tónem).",
      tr: "4 dinleme modunun her birinde bir aralık seviyesi oturdu (çıkıcı, inici, armonik ve dem sesi).",
      uk: "Засвоєно по одному рівню інтервалів у кожному з 4 режимів слухання (угору, вниз, гармонічно та на бурдоні).",
      ur: "سننے کے چاروں طریقوں (چڑھتے، اترتے، ہم آہنگ اور ڈرون) میں انٹرولز کا ایک ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى مسافات في كل من أوضاع الاستماع الأربعة (صاعد وهابط ومتزامن ومع النغمة الأساسية).",
      sv: "En intervallnivå i vart och ett av de 4 lyssningssätten sitter säkert (uppåt, nedåt, harmoniskt och grundtonsmatta).",
      el: "Κατέκτησες από ένα επίπεδο διαστημάτων και στους 4 τρόπους ακρόασης (ανιόντα, κατιόντα, αρμονικά και με χαλί θεμέλιου).",
      fi: "Yksi intervallitaso hallussa kaikilla 4 kuuntelutavalla (nouseva, laskeva, harmoninen ja borduna).",
      pt: "Você dominou um nível de intervalos em cada um dos 4 modos de escuta (ascendente, descendente, harmônico e sobre a tônica).",
      ja: "4つの聴き方（上行、下行、同時、主音パッド付き）それぞれで、音程のレベルを1つずつ習得しました。",
      ko: "네 가지 듣기 방식(상행, 하행, 동시에, 으뜸음 지속음) 모두에서 음정 레벨을 하나씩 확실히 익혔어요.",
      hu: "Mind a 4 hallgatási módban egy-egy hangközszint biztosan megy (felfelé, lefelé, egyszerre és kitartott alaphanggal)."
    }
  },
  "chord-inversions-pro": {
    title: {
      de: "Umkehrungs-Blick", en: "Inversion Instinct", fr: "Sens des renversements", es: "Oído de inversiones",
      it: "Senso dei rivolti",
      nl: "Oog voor omkeringen", da: "Omvendingsblik", no: "Omvendingsblikk", pl: "Wyczucie przewrotów", cs: "Cit pro obraty", uk: "Чуття обернень", ur: "اُلٹ پلٹ کی پہچان", tr: "Çevrim Sezgisi", ar: "حسّ الانقلابات", sv: "Blick för omvändningar", el: "Μάτι για αναστροφές", fi: "Käännösten vainu", pt: "Faro para inversões", ja: "転回形の勘", ko: "자리바꿈 감각", hu: "Fordítások szakértője"
    },
    desc: {
      de: "Eine Stufe in „Akkordumkehrungen“ oder „Akkordtyp + Stellung“ sitzt sicher.",
      en: "Mastered a level in “Chord Inversions” or “Chord Quality + Inversion”.",
      fr: "Tu maîtrises un niveau dans « Renversements d’accords » ou « Type d’accord + renversement ».",
      es: "Dominas un nivel en «Inversiones de acordes» o «Tipo de acorde + inversión».",
      it: "Padroneggi un livello in «Rivolti di accordi» o «Tipo di accordo + rivolto».",
      nl: "Een niveau in “Akkoordomkeringen” of “Akkoordtype + ligging” onder de knie.",
      da: "Et niveau i »Akkordomvendinger« eller »Akkordtype + omvending« sidder sikkert.",
      no: "Et nivå i «Akkordomvendinger» eller «Akkordtype + omvending» sitter trygt.",
      pl: "Opanowano poziom w ćwiczeniu „Przewroty akordów” lub „Rodzaj akordu + przewrót”.",
      cs: "Bezpečně zvládnutá úroveň v části „Obraty akordů“ nebo „Druh akordu + obrat“.",
      tr: "“Akor Çevrimleri” veya “Akor türü + çevrim” alıştırmasında bir seviye oturdu.",
      uk: "Засвоєно рівень у вправі «Обернення акордів» або «Тип акорду + обернення».",
      ur: "«کورڈ انورژنز» یا «کورڈ کی قسم + اُلٹاؤ» میں ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في «انقلابات التآلفات» أو «نوع التآلف + الانقلاب».",
      sv: "En nivå i ”Ackordomvändningar” eller ”Ackordtyp + omvändning” sitter säkert.",
      el: "Κατέκτησες ένα επίπεδο στις «Αναστροφές συγχορδιών» ή στο «Είδος συγχορδίας + αναστροφή».",
      fi: "Taso hallussa harjoituksessa ”Sointujen käännökset” tai ”Sointutyyppi + käännös”.",
      pt: "Você dominou um nível em “Inversões de acordes” ou “Tipo de acorde + inversão”.",
      ja: "「コードの転回形」または「コードの種類＋転回形」のレベルを習得しました。",
      ko: "‘코드 자리바꿈’이나 ‘화음 종류 + 자리바꿈’에서 레벨 하나를 확실히 익혔어요.",
      hu: "Az „Akkordfordítások” vagy az „Akkordtípus + helyzet” egyik szintje biztosan megy."
    }
  },
  "cadence-minor-ear": {
    title: {
      de: "Moll-Gespür", en: "Minor Nuance", fr: "Sensibilité mineure", es: "Matiz menor",
      it: "Sensibilità minore",
      nl: "Mineurgevoel", da: "Molfølelse", no: "Mollfølelse", pl: "Wyczucie molowe", cs: "Cit pro moll", uk: "Відчуття мінору", ur: "مائنر کی نزاکت", tr: "Minör Sezgisi", ar: "إحساس الصغير", sv: "Känsla för moll", el: "Αίσθηση της ελάσσονας", fi: "Mollin taju", pt: "Sensibilidade para o menor", ja: "短調の陰影", ko: "단조의 감성", hu: "Mollérzék"
    },
    desc: {
      de: "Eine Moll-Stufe in „Kadenzen“ oder „Schlussarten“ sitzt sicher.",
      en: "Mastered a minor-key level in “Cadences” or “Cadence Endings”.",
      fr: "Tu maîtrises un niveau en mineur dans « Cadences » ou « Types de cadences ».",
      es: "Dominas un nivel en modo menor de «Cadencias» o «Tipos de cadencia».",
      it: "Padroneggi un livello in minore di «Cadenze» o «Tipi di cadenza».",
      nl: "Een mineurniveau in “Cadensen” of “Slotformules” onder de knie.",
      da: "Et molniveau i »Kadencer« eller »Slutningstyper« sidder sikkert.",
      no: "Et mollnivå i «Kadenser» eller «Kadenstyper» sitter trygt.",
      pl: "Opanowano poziom molowy w ćwiczeniu „Kadencje” lub „Rodzaje kadencji”.",
      cs: "Bezpečně zvládnutá mollová úroveň v části „Kadence“ nebo „Druhy závěrů“.",
      tr: "“Kadanslar” veya “Kadans türleri” alıştırmasında bir minör seviye oturdu.",
      uk: "Засвоєно мінорний рівень у вправі «Каданси» або «Види кадансів».",
      ur: "«کیڈنسز» یا «کیڈنس کی اقسام» میں ایک مائنر لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى من السلم الصغير في «القفلات الموسيقية» أو «أنواع القفلات».",
      sv: "En mollnivå i ”Kadenser” eller ”Slutfall” sitter säkert.",
      el: "Κατέκτησες ένα επίπεδο σε ελάσσονα στις «Πτώσεις» ή στα «Είδη πτώσεων».",
      fi: "Mollitaso hallussa harjoituksessa ”Kadenssit” tai ”Lopukkeet”.",
      pt: "Você dominou um nível em tonalidade menor em “Cadências” ou “Tipos de cadência”.",
      ja: "「カデンツ」または「終止形」で、短調のレベルを習得しました。",
      ko: "‘화음 진행’이나 ‘종지’에서 단조 레벨 하나를 확실히 익혔어요.",
      hu: "A „Kadenciák” vagy a „Zárlatok” egyik moll szintje biztosan megy."
    }
  },
  "cadence-architect": {
    title: {
      de: "Harmonie-Spürsinn", en: "Harmony Sense", fr: "Sens harmonique", es: "Sentido armónico",
      it: "Senso armonico",
      nl: "Harmoniegevoel", da: "Harmonisans", no: "Harmonisans", pl: "Zmysł harmonii", cs: "Čich na harmonii", uk: "Чуття гармонії", ur: "ہم آہنگی کا احساس", tr: "Armoni Sezgisi", ar: "حسّ الهارموني", sv: "Näsa för harmonik", el: "Όσφρηση για αρμονία", fi: "Harmonian vainu", pt: "Faro para harmonia", ja: "ハーモニーの感覚", ko: "화성 탐정", hu: "Harmóniaérzék"
    },
    desc: {
      de: "Drei Stufen in „Kadenzen“ oder „Schlussarten“ sitzen sicher, in Dur oder Moll.",
      en: "Mastered three levels in “Cadences” or “Cadence Endings”, in major or minor.",
      fr: "Tu maîtrises trois niveaux dans « Cadences » ou « Types de cadences », en majeur ou en mineur.",
      es: "Dominas tres niveles de «Cadencias» o «Tipos de cadencia», en mayor o menor.",
      it: "Padroneggi tre livelli di «Cadenze» o «Tipi di cadenza», in maggiore o minore.",
      nl: "Drie niveaus in “Cadensen” of “Slotformules” onder de knie, in majeur of mineur.",
      da: "Tre niveauer i »Kadencer« eller »Slutningstyper« sidder sikkert, i dur eller mol.",
      no: "Tre nivåer i «Kadenser» eller «Kadenstyper» sitter trygt, i dur eller moll.",
      pl: "Opanowano trzy poziomy w ćwiczeniach „Kadencje” lub „Rodzaje kadencji”, w dur lub moll.",
      cs: "Tři bezpečně zvládnuté úrovně v části „Kadence“ nebo „Druhy závěrů“, v dur nebo moll.",
      tr: "“Kadanslar” veya “Kadans türleri” alıştırmalarında majör veya minör üç seviye oturdu.",
      uk: "Засвоєно три рівні у вправах «Каданси» або «Види кадансів», у мажорі чи мінорі.",
      ur: "«کیڈنسز» یا «کیڈنس کی اقسام» میں تین لیول پختہ ہو گئے، میجر یا مائنر میں۔",
      ar: "أتقنت ثلاثة مستويات في «القفلات الموسيقية» أو «أنواع القفلات»، في الكبير أو الصغير.",
      sv: "Tre nivåer i ”Kadenser” eller ”Slutfall” sitter säkert, i dur eller moll.",
      el: "Κατέκτησες τρία επίπεδα στις «Πτώσεις» ή στα «Είδη πτώσεων», σε μείζονα ή ελάσσονα.",
      fi: "Kolme tasoa hallussa harjoituksissa ”Kadenssit” tai ”Lopukkeet”, duurissa tai mollissa.",
      pt: "Você dominou três níveis em “Cadências” ou “Tipos de cadência”, em maior ou menor.",
      ja: "「カデンツ」または「終止形」で、長調・短調あわせて3つのレベルを習得しました。",
      ko: "‘화음 진행’이나 ‘종지’에서 장조든 단조든 레벨 세 개를 확실히 익혔어요.",
      hu: "A „Kadenciák” vagy a „Zárlatok” három szintje biztosan megy, dúrban vagy mollban."
    }
  },
  "modes-traveler": {
    title: {
      de: "Modi-Reisender", en: "Modal Traveler", fr: "Voyageur modal", es: "Viajero modal",
      it: "Viaggiatore modale",
      nl: "Modale reiziger", da: "På opdagelse i kirketonearterne", no: "Modusreisende", pl: "Podróżnik modalny", cs: "Cesta světem modů", uk: "Мандрівник ладами", ur: "موڈل مسافر", tr: "Mod Yolcusu", ar: "رحّالة المقامات", sv: "Modusresenär", el: "Ταξίδι στους τρόπους", fi: "Moodien matkaaja", pt: "Viajante modal", ja: "モードの旅人", ko: "선법 여행자", hu: "Móduszok utazója"
    },
    desc: {
      de: "In allen 3 Modi-Übungen sitzt je eine Stufe sicher (Tonleitern, Charakterton & Kadenzen).",
      en: "Mastered one level in each of the 3 Modes exercises (Scales, Characteristic Note & Cadences).",
      fr: "Tu maîtrises un niveau dans chacun des 3 exercices de modes (gammes, note caractéristique et cadences).",
      es: "Dominas un nivel en cada uno de los 3 ejercicios de modos (escalas, nota característica y cadencias).",
      it: "Padroneggi un livello in ognuno dei 3 esercizi sui modi (scale, nota caratteristica e cadenze).",
      nl: "In alle 3 modi-oefeningen telkens één niveau onder de knie (Toonladders, Karakteristieke toon & Cadensen).",
      da: "Du mestrer et niveau i hver af de tre øvelser med kirketonearter. Du har lyttet til skalaer, karaktertoner og kadencer.",
      no: "Ett nivå sitter trygt i alle 3 modusøvelser (skalaer, karaktertone og kadenser).",
      pl: "Opanowano po jednym poziomie w każdym z 3 ćwiczeń modalnych (skale, dźwięk charakterystyczny i kadencje).",
      cs: "Ve všech 3 cvičeních s mody po jedné bezpečně zvládnuté úrovni (stupnice, charakteristický tón a kadence).",
      tr: "3 mod alıştırmasının her birinde bir seviye oturdu (diziler, karakteristik nota ve kadanslar).",
      uk: "Засвоєно по одному рівню в кожній із 3 вправ на лади (гами, характерний звук і каданси).",
      ur: "موڈز کی تینوں مشقوں (اسکیلز، خاص سُر اور کیڈنسز) میں ایک ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في كل من تمارين الصيغ الثلاثة (السلالم والنغمة المميزة والقفلات).",
      sv: "En nivå i var och en av de 3 modusövningarna sitter säkert (skalor, karaktärston och kadenser).",
      el: "Κατέκτησες από ένα επίπεδο και στις 3 ασκήσεις τρόπων (κλίμακες, χαρακτηριστική νότα και λούπες συγχορδιών).",
      fi: "Yksi taso hallussa kaikissa 3 moodiharjoituksessa (asteikot, tunnussävel ja kadenssit).",
      pt: "Você dominou um nível em cada um dos 3 exercícios de modos (escalas, nota característica e cadências).",
      ja: "モードの3つの練習（音階、特性音、コードループ）で、1つずつレベルを習得しました。",
      ko: "세 가지 선법 연습(음계, 특징음, 코드 진행) 모두에서 레벨을 하나씩 확실히 익혔어요.",
      hu: "Mind a 3 móduszgyakorlatban egy-egy szint biztosan megy (skálák, karakterhang és kadenciák)."
    }
  },
  "melody-catcher": {
    title: {
      de: "Melodie-Fänger", en: "Melody Catcher", fr: "Capteur de mélodies", es: "Cazador de melodías",
      it: "Cattura-melodie",
      nl: "Melodievanger", da: "Melodifanger", no: "Melodifanger", pl: "Łowca melodii", cs: "Lov melodií", uk: "Ловець мелодій", ur: "دُھن شناس", tr: "Melodi Avcısı", ar: "لاقط الألحان", sv: "Melodifångare", el: "Κυνήγι μελωδιών", fi: "Melodian sieppaaja", pt: "Caçador de melodias", ja: "メロディキャッチャー", ko: "멜로디 사냥꾼", hu: "Dallamvadász"
    },
    desc: {
      de: "10 Melodie-Phrasen ohne einen falschen Ton nachgespielt.",
      en: "Played back 10 melody phrases without a single wrong note.",
      fr: "Tu as rejoué 10 phrases mélodiques sans une seule fausse note.",
      es: "Has reproducido 10 frases melódicas sin una sola nota equivocada.",
      it: "Hai riprodotto 10 frasi melodiche senza una sola nota sbagliata.",
      nl: "10 melodiefrasen nagespeeld zonder ook maar één foute noot.",
      da: "Du har gengivet ti melodiske fraser uden en eneste forkert tone.",
      no: "Spilt etter 10 melodifraser uten en eneste feil tone.",
      pl: "Odtworzono 10 fraz melodycznych bez ani jednego błędnego dźwięku.",
      cs: "10 melodických frází zahraných bez jediného chybného tónu.",
      tr: "10 melodi cümlesini tek bir yanlış nota olmadan çaldın.",
      uk: "Відтворено 10 мелодичних фраз без жодної хибної ноти.",
      ur: "10 میلوڈی فریزز ایک بھی غلط سُر کے بغیر بجا کر دکھائے۔",
      ar: "أعدت عزف 10 جُمل لحنية دون أي نغمة خاطئة.",
      sv: "Du har spelat efter 10 melodifraser utan en enda felaktig ton.",
      el: "Έπαιξες 10 μελωδικές φράσεις χωρίς ούτε μία λάθος νότα.",
      fi: "Soitit 10 melodiafraasia ilman yhtään väärää säveltä.",
      pt: "Você repetiu 10 frases melódicas sem nenhuma nota errada.",
      ja: "10のメロディを、1音もまちがえずに弾き返しました。",
      ko: "멜로디 프레이즈 10개를 한 음도 틀리지 않고 따라 연주했어요.",
      hu: "10 dallamfrázist játszottál vissza egyetlen téves hang nélkül."
    }
  },
  "solfege-deep": {
    title: {
      de: "Solfège-Kompass", en: "Solfège Compass", fr: "Boussole solfège", es: "Brújula de solfeo",
      it: "Bussola del solfeggio",
      nl: "Solfègekompas", da: "Solfègekompas", no: "Solfègekompass", pl: "Kompas solfeżu", cs: "Solmizační kompas", uk: "Компас сольфеджіо", ur: "سولفیج قطب نما", tr: "Solfej Pusulası", ar: "بوصلة الصولفيج", sv: "Solfègekompass", el: "Πυξίδα σολφέζ", fi: "Solmisaation kompassi", pt: "Bússola do solfejo", ja: "階名のコンパス", ko: "계이름 나침반", hu: "Szolmizációs iránytű"
    },
    desc: {
      de: "Drei Solfège-Stufen sitzen sicher.",
      en: "Mastered three Solfège levels.",
      fr: "Tu maîtrises trois niveaux de solfège.",
      es: "Dominas tres niveles de solfeo.",
      it: "Padroneggi tre livelli di solfeggio.",
      nl: "Drie Solfège-niveaus onder de knie.",
      da: "Du mestrer tre niveauer i solfège.",
      no: "Tre solfègenivåer sitter trygt.",
      pl: "Opanowano trzy poziomy solfeżu.",
      cs: "Tři bezpečně zvládnuté úrovně solmizace.",
      tr: "Üç solfej seviyesi oturdu.",
      uk: "Засвоєно три рівні сольфеджіо.",
      ur: "سولفیج کے تین لیول پختہ ہو گئے۔",
      ar: "أتقنت ثلاثة مستويات في الصولفيج.",
      sv: "Tre solfègenivåer sitter säkert.",
      el: "Κατέκτησες τρία επίπεδα σολφέζ.",
      fi: "Kolme solmisaatiotasoa hallussa.",
      pt: "Você dominou três níveis de solfejo.",
      ja: "階名のレベルを3つ習得しました。",
      ko: "계이름 레벨 세 개를 확실히 익혔어요.",
      hu: "Három szolmizációs szint biztosan megy."
    }
  },
  "prod-studio-ear": {
    title: {
      de: "Studio-Ohr", en: "Studio Ear", fr: "Oreille de studio", es: "Oído de estudio",
      it: "Orecchio da studio",
      nl: "Studio-oor", da: "Studioøre", no: "Studioøre", pl: "Studyjne ucho", cs: "Studiové ucho", uk: "Студійний слух", ur: "اسٹوڈیو کان", tr: "Stüdyo Kulağı", ar: "أذن الاستوديو", sv: "Studioöra", el: "Αυτί στούντιο", fi: "Studiokorva", pt: "Ouvido de estúdio", ja: "スタジオの耳", ko: "스튜디오의 귀", hu: "Stúdiófül"
    },
    desc: {
      de: "In „Frequenzen“ und in „EQ“ sitzt je eine Stufe sicher.",
      en: "Mastered one level each in “Frequencies” and “Pink Noise EQ”.",
      fr: "Tu maîtrises un niveau en « Fréquences » et un en « Égalisation bruit rose ».",
      es: "Dominas un nivel en «Frecuencias» y otro en «Ecualización en ruido rosa».",
      it: "Padroneggi un livello in «Frequenze» e uno in «EQ nel rumore rosa».",
      nl: "In “Frequenties” en in “Roze ruis-EQ” elk een niveau goed onder de knie.",
      da: "Ét niveau sidder sikkert i både »Frekvenser« og »EQ i rosa støj«.",
      no: "Ett nivå sitter trygt i både «Frekvenser» og «EQ i rosa støy».",
      pl: "Opanowano po jednym poziomie w ćwiczeniach „Częstotliwości” i „EQ w szumie różowym”.",
      cs: "V částech „Frekvence“ a „EQ“ po jedné bezpečně zvládnuté úrovni.",
      tr: "“Frekanslar” ve “Pembe Gürültü EQ” alıştırmalarının her birinde bir seviye oturdu.",
      uk: "Засвоєно по одному рівню у вправах «Частоти» та «EQ у рожевому шумі».",
      ur: "«فریکوئنسیز» اور «پنک نوائز EQ» دونوں میں ایک ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في «الترددات» وآخر في «موازن الضوضاء الوردية EQ».",
      sv: "En nivå vardera i ”Frekvenser” och ”EQ i brus” sitter säkert.",
      el: "Κατέκτησες από ένα επίπεδο στις «Συχνότητες» και στο «EQ σε ροζ θόρυβο».",
      fi: "Yksi taso hallussa harjoituksissa ”Taajuudet” ja ”Kohinan EQ”.",
      pt: "Você dominou um nível em “Frequências” e um em “EQ no ruído rosa”.",
      ja: "「周波数」と「ピンクノイズEQ」で、1つずつレベルを習得しました。",
      ko: "‘주파수’와 ‘EQ’에서 레벨을 하나씩 확실히 익혔어요.",
      hu: "A „Frekvenciák” és az „EQ” gyakorlatban egy-egy szint biztosan megy."
    }
  },
  "soundstage-ear": {
    title: {
      de: "Raumklang-Ohr", en: "Stereo Compass", fr: "Boussole stéréo", es: "Brújula estéreo",
      it: "Bussola stereo",
      nl: "Stereokompas", da: "Stereokompas", no: "Stereokompass", pl: "Kompas stereo", cs: "Ucho pro prostor", uk: "Стерео-компас", ur: "اسٹیریو قطب نما", tr: "Stereo Pusula", ar: "بوصلة الستيريو", sv: "Stereoöra", el: "Στερεοφωνική πυξίδα", fi: "Stereokompassi", pt: "Bússola estéreo", ja: "ステレオのコンパス", ko: "스테레오 나침반", hu: "Sztereóiránytű"
    },
    desc: {
      de: "Eine Stufe in „Stereobild & Panorama“ sitzt sicher.",
      en: "Mastered a level in “Soundstage & Panorama”.",
      fr: "Tu maîtrises un niveau dans « Image stéréo & Panorama ».",
      es: "Dominas un nivel de «Imagen estéreo y Panorama».",
      it: "Padroneggi un livello di «Immagine stereo e Panorama».",
      nl: "Een niveau in “Stereobeeld & Panorama” goed onder de knie.",
      da: "Et niveau i »Stereobillede & panorama« sidder sikkert.",
      no: "Et nivå i «Stereobilde & panorama» sitter trygt.",
      pl: "Opanowano poziom w ćwiczeniu „Scena stereo i Panorama”.",
      cs: "Bezpečně zvládnutá úroveň v části „Stereo obraz a panorama“.",
      tr: "“Ses Sahnesi ve Panorama” alıştırmasında bir seviye oturdu.",
      uk: "Засвоєно рівень у вправі «Стереопанорама».",
      ur: "«ساؤنڈ اسٹیج اور پینوراما» میں ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في «المجال الستيريو والبانوراما».",
      sv: "En nivå i ”Stereobild och panorama” sitter säkert.",
      el: "Κατέκτησες ένα επίπεδο στο «Ηχητικός χώρος και πανόραμα».",
      fi: "Taso hallussa harjoituksessa ”Äänikuva ja panorointi”.",
      pt: "Você dominou um nível em “Palco sonoro e panorama”.",
      ja: "「音場とパンニング」のレベルを習得しました。",
      ko: "‘스테레오 이미지와 패닝’에서 레벨 하나를 확실히 익혔어요.",
      hu: "A „Sztereókép és panoráma” egyik szintje biztosan megy."
    }
  },
  "studio-mix-console": {
    title: {
      de: "Mischpult-Gehör", en: "Mixing Desk Ear", fr: "Oreille de console", es: "Oído de mesa",
      it: "Orecchio da mixer", nl: "Mengtafelgehoor", da: "Øre for mix", no: "Miksebord-øre", pl: "Ucho realizatora", cs: "Sluch pro mixážní pult",
      uk: "Слух мікшерного пульта", ur: "مکسنگ کنسول کان", tr: "Miks Masası Kulağı",
      ar: "أذن طاولة المكساج", sv: "Mixeröra", el: "Αυτί κονσόλας",
      fi: "Miksauspöydän korva",
      pt: "Ouvido de mesa de som",
      ja: "ミキサーの耳",
      ko: "믹싱 콘솔의 귀",
      hu: "Keverőpulthallás"
    },
    desc: {
      de: "In zwei Band-Mix-Übungen (EQ, Balance, Halltiefe oder Kompression) je eine Stufe gemeistert.",
      en: "Mastered a level in two band-mix exercises (EQ, Balance, Reverb Depth, or Compression).",
      fr: "Un niveau maîtrisé dans deux exercices de mixage (EQ, Balance, Réverbération ou Compression).",
      es: "Un nivel dominado en dos ejercicios de mezcla (EQ, Balance, Reverberación o Compresión).",
      it: "Un livello padroneggiato in due esercizi di mix (EQ, Bilanciamento, Riverbero o Compressione).",
      nl: "Een niveau onder de knie in twee bandmix-oefeningen (EQ, Balans, Galm of Compressie).",
      da: "Du mestrer et niveau i to øvelser med bandmix (EQ, balance, rumklang eller kompression).",
      no: "Ett nivå mestret i to bandmiks-øvelser (EQ, Balanse, Romklang eller Kompresjon).",
      pl: "Opanowano po jednym poziomie w dwóch ćwiczeniach miksu (EQ, Balans, Pogłos lub Kompresja).",
      cs: "Ve dvou cvičeních s mixem kapely (EQ, vyvážení, hloubka dozvuku nebo komprese) po jedné zvládnuté úrovni.",
      tr: "İki grup miksi alıştırmasında (EQ, Denge, Reverb veya Kompresyon) birer seviye oturdu.",
      uk: "Засвоєно по одному рівню у двох вправах зі зведення (EQ, Баланс, Реверберація або Компресія).",
      ur: "دو بینڈ مکس مشقوں (EQ، توازن، ریورب یا کمپریشن) میں ایک ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في تمرينين من تمارين ميكس الفرقة (EQ أو التوازن أو الصدى أو الضغط).",
      sv: "En nivå klarad i två bandmixövningar (EQ, Balans, Reverbdjup eller Komprimering).",
      el: "Κατέκτησες από ένα επίπεδο σε δύο ασκήσεις μίξης μπάντας (EQ, Ισορροπία, Αντήχηση ή Συμπίεση).",
      fi: "Taso hallussa kahdessa bändimiksiharjoituksessa (EQ, tasapaino, kaiun syvyys tai kompressio).",
      pt: "Você dominou um nível em dois exercícios de mix da banda (EQ, equilíbrio, profundidade do reverb ou compressão).",
      ja: "バンドミックスの練習（EQ、音量バランス、リバーブの深さ、コンプレッション）のうち、2つでレベルを習得しました。",
      ko: "두 가지 밴드 믹스 연습(EQ, 밸런스, 리버브 깊이, 컴프레션 중)에서 레벨을 하나씩 익혔어요.",
      hu: "Két keverési gyakorlatban (EQ, egyensúly, zengésmélység vagy kompresszió) egy-egy szintet teljesítettél."
    }
  },
  "studio-mix-complete": {
    title: {
      de: "Mix-Meister", en: "Mix Master",
      fr: "Maître du mix",
      es: "Maestría en mezcla",
      it: "Maestria del mix",
      nl: "Mixmeester",
      da: "Mixmester",
      no: "Miksemester",
      pl: "Mistrzostwo miksu",
      cs: "Mistrovství mixu",
      uk: "Майстерність міксу",
      ur: "مکس ماسٹر",
      tr: "Miks Ustası",
      ar: "إتقان المكساج",
      sv: "Mixmästare",
      el: "Μαεστρία στη μίξη",
      fi: "Miksausmestari",
      pt: "Maestria no mix",
      ja: "ミックスの達人",
      ko: "믹스 마스터",
      hu: "Keverőmester"
    },
    desc: {
      de: "In allen vier Band-Mix-Übungen (EQ, Balance, Halltiefe und Kompression) sitzt je eine Stufe sicher.",
      en: "Mastered a level in all four band-mix exercises (EQ, Balance, Reverb Depth, and Compression).",
      fr: "Un niveau maîtrisé dans chacun des quatre exercices de mixage (EQ, Balance, Réverbération et Compression).",
      es: "Un nivel dominado en cada uno de los cuatro ejercicios de mezcla (EQ, Balance, Reverberación y Compresión).",
      it: "Un livello padroneggiato in tutti e quattro gli esercizi di mix (EQ, Bilanciamento, Riverbero e Compressione).",
      nl: "Een niveau onder de knie in alle vier de bandmix-oefeningen (EQ, Balans, Galm en Compressie).",
      da: "Du mestrer et niveau i alle fire øvelser med bandmix (EQ, balance, rumklang og kompression).",
      no: "Ett nivå mestret i alle fire bandmiks-øvelsene (EQ, Balanse, Romklang og Kompresjon).",
      pl: "Opanowano po jednym poziomie we wszystkich czterech ćwiczeniach miksu (EQ, Balans, Pogłos i Kompresja).",
      cs: "Ve všech čtyřech cvičeních s mixem kapely (EQ, vyvážení, hloubka dozvuku a komprese) po jedné zvládnuté úrovni.",
      uk: "Засвоєно по одному рівню в усіх чотирьох вправах зі зведення (EQ, Баланс, Реверберація та Компресія).",
      ur: "چاروں بینڈ مکس مشقوں (EQ، توازن، ریورب اور کمپریشن) میں ایک ایک لیول پختہ ہو گیا۔",
      tr: "Dört grup miksi alıştırmasının hepsinde (EQ, Denge, Reverb ve Kompresyon) birer seviye oturdu.",
      ar: "أتقنت مستوى في كل تمرين من تمارين ميكس الفرقة الأربعة (EQ والتوازن والصدى والضغط).",
      sv: "En nivå klarad i alla fyra bandmixövningarna (EQ, Balans, Reverbdjup och Komprimering).",
      el: "Κατέκτησες από ένα επίπεδο και στις τέσσερις ασκήσεις μίξης μπάντας (EQ, Ισορροπία, Αντήχηση και Συμπίεση).",
      fi: "Taso hallussa kaikissa neljässä bändimiksiharjoituksessa (EQ, tasapaino, kaiun syvyys ja kompressio).",
      pt: "Você dominou um nível em todos os quatro exercícios de mix da banda (EQ, equilíbrio, profundidade do reverb e compressão).",
      ja: "バンドミックスの練習4つすべて（EQ、音量バランス、リバーブの深さ、コンプレッション）でレベルを習得しました。",
      ko: "네 가지 밴드 믹스 연습(EQ, 밸런스, 리버브 깊이, 컴프레션) 모두에서 레벨을 하나씩 익혔어요.",
      hu: "Mind a négy keverési gyakorlatban (EQ, egyensúly, zengésmélység és kompresszió) egy-egy szintet teljesítettél."
    }
  },
  "soundstage-architect": {
    title: {
      de: "Bühnen-Architekt", en: "Stage Architect", fr: "Architecte de scène", es: "Arquitecto de escena",
      it: "Architetto del mix",
      nl: "Podiumarchitect", da: "Scenearkitekt", no: "Scenearkitekt", pl: "Architekt sceny", cs: "Architektura pódia", uk: "Архітектор сцени", ur: "مکس معمار", tr: "Sahne Mimarı", ar: "مهندس المسرح الصوتي", sv: "Scenarkitekt", el: "Αρχιτέκτονας της σκηνής", fi: "Lavan arkkitehti", pt: "Arquitetura do palco", ja: "ステージの設計者", ko: "무대 설계자", hu: "Színpadtervező"
    },
    desc: {
      de: "Auf Stufe 4 alle 3 Instrumente eines Mixes auf Anhieb exakt im Panorama eingeordnet.",
      en: "Mapped all 3 instruments of a mix on Level 4 on the first try.",
      fr: "Au niveau 4, tu as placé les 3 instruments d’un mix du premier coup.",
      es: "En el nivel 4, has situado los 3 instrumentos de una mezcla a la primera.",
      it: "Al livello 4 hai posizionato tutti e 3 gli strumenti di un mix al primo colpo.",
      nl: "Op niveau 4 alle 3 de instrumenten van een mix in één keer precies in het panorama geplaatst.",
      da: "Du har placeret alle tre instrumenter rigtigt i stereobilledet i første forsøg på niveau 4.",
      no: "Plassert alle 3 instrumenter i en miks på nivå 4 nøyaktig i panoramaet på første forsøk.",
      pl: "Na poziomie 4 bezbłędnie rozmieszczono wszystkie 3 instrumenty miksu za pierwszym razem.",
      cs: "Na úrovni 4 všechny 3 nástroje mixu přesně umístěné v panoramatu hned napoprvé.",
      uk: "На рівні 4 з першої спроби точно розміщено всі 3 інструменти міксу.",
      ur: "لیول 4 پر ایک مکس کے تینوں ساز پہلی کوشش میں درست مقام پر رکھے۔",
      tr: "4. seviyede bir miksin 3 enstrümanını da ilk denemede doğru konumlandırdın.",
      ar: "وضعت الآلات الثلاث للمزيج في المستوى 4 بدقة من المحاولة الأولى.",
      sv: "Du har placerat alla 3 instrumenten i en mix på nivå 4 rätt på första försöket.",
      el: "Τοποθέτησες σωστά με την πρώτη και τα 3 όργανα ενός μιξ στο επίπεδο 4.",
      fi: "Sijoitit miksin kaikki 3 soitinta oikein ensimmäisellä yrityksellä tasolla 4.",
      pt: "No nível 4, você localizou de primeira os 3 instrumentos de um mix.",
      ja: "レベル4のミックスで、3つの楽器の位置をすべて一度で当てました。",
      ko: "레벨 4에서 믹스의 악기 3개를 한 번에 정확한 위치에 놓았어요.",
      hu: "A 4. szinten elsőre pontosan elhelyezted egy keverék mind a 3 hangszerét a panorámában."
    }
  },
  "peak-challenge": {
    title: {
      de: "Gipfelstürmer", en: "Summit Seeker", fr: "Vers le sommet", es: "Cima musical",
      it: "In vetta",
      nl: "Topklimmer", da: "Til tops", no: "Topptur", pl: "Zdobywca szczytów", cs: "Až na vrchol", uk: "Підкорювач вершин", ur: "بلندیوں کا مسافر", tr: "Zirve Yolcusu", ar: "قاهر القمم", sv: "Toppbestigare", el: "Στην κορυφή", fi: "Huipulle kiipeäjä", pt: "Rumo ao topo", ja: "頂上へ", ko: "정상에 오르다", hu: "Csúcstámadó"
    },
    desc: {
      de: "Die höchste Stufe einer Übung sitzt sicher.",
      en: "Mastered the highest level of any exercise.",
      fr: "Tu maîtrises le niveau le plus élevé d’un exercice.",
      es: "Dominas el nivel más alto de un ejercicio.",
      it: "Padroneggi il livello più alto di un esercizio.",
      nl: "Het hoogste niveau van een oefening goed onder de knie.",
      da: "Det højeste niveau i en øvelse sidder sikkert.",
      no: "Det høyeste nivået i en øvelse sitter trygt.",
      pl: "Opanowano najwyższy poziom dowolnego ćwiczenia.",
      cs: "Bezpečně zvládnutá nejvyšší úroveň některého cvičení.",
      tr: "Bir alıştırmanın en yüksek seviyesi oturdu.",
      uk: "Засвоєно найвищий рівень будь-якої вправи.",
      ur: "کسی بھی مشق کا بلند ترین لیول پختہ ہو گیا۔",
      ar: "أتقنت أعلى مستوى في أحد التمارين.",
      sv: "Den högsta nivån i en övning sitter säkert.",
      el: "Κατέκτησες το υψηλότερο επίπεδο μιας άσκησης.",
      fi: "Jonkin harjoituksen ylin taso hallussa.",
      pt: "Você dominou o nível mais alto de um exercício.",
      ja: "いずれかの練習で、いちばん上のレベルを習得しました。",
      ko: "연습 하나의 가장 높은 레벨을 확실히 익혔어요.",
      hu: "Egy gyakorlat legmagasabb szintje biztosan megy."
    }
  },
  "comeback-ear": {
    title: {
      de: "Aus Fehlern gelernt", en: "Second-Try Triumph", fr: "Belle revanche", es: "Aprender del error",
      it: "Rivincita riuscita",
      nl: "Geleerd van fouten", da: "Lært af fejl", no: "Lært av feil", pl: "Nauka z błędów", cs: "Poučení z chyb", uk: "Урок засвоєно", ur: "غلطی سے سیکھا", tr: "Hatalardan Öğrenen", ar: "تعلّم من الخطأ", sv: "Lärt av misstagen", el: "Μάθημα από τα λάθη", fi: "Virheistä oppinut", pt: "Aprender com os erros", ja: "二度目の正直", ko: "실수에서 배우기", hu: "Hibákból tanulva"
    },
    desc: {
      de: "5 zuvor verwechselte Aufgaben beim späteren Wiederholen auf Anhieb richtig gelöst.",
      en: "Nailed 5 previously missed items on the first try when they returned.",
      fr: "Tu as réussi du premier coup 5 éléments déjà manqués lors de leur retour.",
      es: "Has acertado a la primera 5 elementos fallados cuando volvieron a aparecer.",
      it: "Hai azzeccato al primo colpo 5 elementi sbagliati prima quando sono tornati.",
      nl: "5 eerder gemiste opgaven bij het herhalen in één keer goed opgelost.",
      da: "Du har svaret rigtigt i første forsøg på fem opgaver, du tidligere havde svært ved.",
      no: "Løst 5 tidligere forvekslede oppgaver riktig på første forsøk da de kom tilbake.",
      pl: "Rozwiązano za pierwszym razem 5 wcześniej pomylonych zadań po ich powrocie.",
      cs: "5 dříve zaměněných úloh při pozdějším opakování správně hned napoprvé.",
      uk: "З першої спроби розв’язано 5 завдань, у яких раніше була помилка.",
      ur: "پہلے غلط ہونے والے 5 سوالات دوبارہ آنے پر پہلی کوشش میں درست کیے۔",
      tr: "Daha önce karıştırdığın 5 görevi tekrar geldiğinde ilk denemede doğru bildin.",
      ar: "أصبت من المحاولة الأولى 5 عناصر أخطأت فيها سابقاً عند عودتها للتدريب.",
      sv: "5 uppgifter som blev fel tidigare klarade du på första försöket när de kom tillbaka.",
      el: "5 ερωτήσεις που είχες χάσει παλιότερα, σωστές με την πρώτη όταν επέστρεψαν.",
      fi: "5 aiemmin väärin mennyttä tehtävää oikein ensimmäisellä yrityksellä, kun ne palasivat.",
      pt: "Você acertou de primeira 5 tarefas que tinha errado antes, quando elas voltaram.",
      ja: "前にまちがえた問題のうち5つに、再び出てきたとき一度で正解しました。",
      ko: "전에 헷갈렸던 문제 5개를 다시 만났을 때 한 번에 맞혔어요.",
      hu: "5 korábban összetévesztett feladatot későbbi ismétléskor elsőre helyesen megoldottál."
    }
  },

  // ===== 3. NOTATION, RHYTHMUS & AKTIV =====
  "grand-staff-reader": {
    title: {
      de: "Klavier-Partitur", en: "Grand Staff Reader", fr: "Double portée", es: "Pentagrama doble",
      it: "Doppio pentagramma",
      nl: "Dubbele notenbalk", da: "Dobbelt nodesystem", no: "Dobbelt notesystem", pl: "Wielka pięciolinia", cs: "Klavírní partitura", uk: "Фортепіанна партитура", ur: "گرینڈ اسٹاف قاری", tr: "Büyük Portre Okuru", ar: "قارئ المدرج المزدوج", sv: "Pianopartitur", el: "Παρτιτούρα πιάνου", fi: "Pianopartituuri", pt: "Partitura de piano", ja: "大譜表の読み手", ko: "큰보표 읽기", hu: "Zongorakotta-olvasó"
    },
    desc: {
      de: "Eine Stufe im Doppelsystem sitzt sicher (Violin- und Bassschlüssel gemeinsam).",
      en: "Mastered a Grand Staff level (Treble and Bass combined).",
      fr: "Tu maîtrises un niveau sur la grande portée (clés de Sol et de Fa réunies).",
      es: "Dominas un nivel del sistema de piano (claves de sol y fa juntas).",
      it: "Padroneggi un livello sul doppio pentagramma (chiave di violino e di basso insieme).",
      nl: "Een niveau met de dubbele notenbalk goed onder de knie (viool- en bassleutel samen).",
      da: "Du mestrer et niveau med både G- og F-nøgle i samme nodesystempar.",
      no: "Mestret et nivå i dobbelt notesystem (diskant- og bassnøkkel sammen).",
      pl: "Opanowano poziom w systemie fortepianowym (klucz wiolinowy i basowy razem).",
      cs: "Bezpečně zvládnutá úroveň v klavírní osnově (houslový a basový klíč společně).",
      tr: "Piyano portesinde bir seviye oturdu (Sol ve Fa anahtarları birlikte).",
      uk: "Засвоєно рівень на подвійному стані (скрипковий і басовий ключі разом).",
      ur: "گرینڈ اسٹاف (ٹریبل اور باس ملا کر) کا ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى على المدرج المزدوج (مفتاحا صول وفا معاً).",
      sv: "En nivå i dubbelsystem sitter säkert (G- och basklav tillsammans).",
      el: "Κατέκτησες ένα επίπεδο με διπλό πεντάγραμμο (κλειδί του σολ και του φα μαζί).",
      fi: "Kaksoisviivaston taso hallussa (G- ja F-avain yhdessä).",
      pt: "Você dominou um nível do sistema de piano (claves de sol e de fá juntas).",
      ja: "大譜表（ト音記号とヘ音記号）のレベルを習得しました。",
      ko: "큰보표(높은음자리표와 낮은음자리표 함께)에서 레벨 하나를 확실히 익혔어요.",
      hu: "Egy zongorakottás szint biztosan megy (violin- és basszuskulcs együtt)."
    }
  },
  "chord-sight-reader": {
    title: {
      de: "Akkorde vom Blatt", en: "Chord Sight-Reader", fr: "Accords à vue", es: "Acordes a vista",
      it: "Accordi a prima vista",
      nl: "Akkoorden van blad", da: "Akkorder fra bladet", no: "Akkorder fra bladet", pl: "Akordy z nut", cs: "Akordy z listu", uk: "Акорди з листа", ur: "نوٹیشن سے کورڈز", tr: "Notadan Akor", ar: "قراءة التآلفات", sv: "Ackord från bladet", el: "Συγχορδίες με την πρώτη ματιά", fi: "Soinnut suoraan nuoteista", pt: "Acordes à primeira vista", ja: "和音の読み手", ko: "코드 초견", hu: "Akkordok lapról"
    },
    desc: {
      de: "Eine Stufe in „Akkorde lesen“ sitzt sicher.",
      en: "Mastered a level in “Chord Reading”.",
      fr: "Tu maîtrises un niveau dans « Lire des accords ».",
      es: "Dominas un nivel de «Leer acordes».",
      it: "Padroneggi un livello di «Lettura accordi».",
      nl: "Een niveau in “Akkoorden lezen” goed onder de knie.",
      da: "Mestret et niveau i »Læse akkorder«.",
      no: "Mestret et nivå i «Lese akkorder».",
      pl: "Opanowano poziom w ćwiczeniu „Czytanie akordów”.",
      cs: "Bezpečně zvládnutá úroveň v části „Čtení akordů“.",
      tr: "“Akor Okuma” alıştırmasında bir seviye oturdu.",
      uk: "Засвоєно рівень у вправі «Читання акордів».",
      ur: "«کورڈز پڑھنا» میں ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في «قراءة التآلفات».",
      sv: "En nivå i ”Läsa ackord” sitter säkert.",
      el: "Κατέκτησες ένα επίπεδο στην «Ανάγνωση συγχορδιών».",
      fi: "Taso hallussa harjoituksessa ”Sointujen luku”.",
      pt: "Você dominou um nível em “Ler acordes”.",
      ja: "「和音を読む」のレベルを習得しました。",
      ko: "‘코드 읽기’에서 레벨 하나를 확실히 익혔어요.",
      hu: "Az „Akkordolvasás” egyik szintje biztosan megy."
    }
  },
  "odd-meter-master": {
    title: {
      de: "Ungerade Takte", en: "Odd Meter Master", fr: "Mesures impaires", es: "Compases impares",
      it: "Tempi dispari",
      nl: "Oneven maatsoorten", da: "Skæve taktarter", no: "Skjeve taktarter", pl: "Nieparzyste metra", cs: "Liché takty", uk: "Непарні розміри", ur: "طاق تال کا ماہر", tr: "Aksak Ölçüler", ar: "إيقاعات فردية", sv: "Udda taktarter", el: "Ασύμμετρα μέτρα", fi: "Vaihtojakoinen mestari", pt: "Compassos ímpares", ja: "変拍子マスター", ko: "홀수 박자 달인", hu: "Páratlan ütemek"
    },
    desc: {
      de: "Die Taktart-Stufe mit 5/4 und 7/8 sitzt sicher (Stufe 3).",
      en: "Mastered the Time Signature level with 5/4 and 7/8 (Level 3).",
      fr: "Tu maîtrises le niveau 3 de « Chiffrage de mesure », avec 5/4 et 7/8.",
      es: "Dominas el nivel 3 de «Cifrado de compás», con 5/4 y 7/8.",
      it: "Padroneggi il livello 3 di «Indicazione di tempo», con 5/4 e 7/8.",
      nl: "Het maatsoort-niveau met 5/4 en 7/8 goed onder de knie (niveau 3).",
      da: "Du mestrer niveau 3 med taktarterne 5/4 og 7/8.",
      no: "Mestret taktart-nivået med 5/4 og 7/8 (nivå 3).",
      pl: "Opanowano poziom 3 w ćwiczeniu „Metrum”, z 5/4 i 7/8.",
      cs: "Bezpečně zvládnutá úroveň druhů taktu s 5/4 a 7/8 (úroveň 3).",
      tr: "“Ölçü Birimi” alıştırmasında 5/4 ve 7/8 içeren 3. seviye oturdu.",
      uk: "Засвоєно рівень 3 у вправі «Розмір» — з 5/4 та 7/8.",
      ur: "«ٹائم سگنیچر» کا لیول 3 پختہ ہو گیا، جس میں 5/4 اور 7/8 شامل ہیں۔",
      ar: "أتقنت المستوى 3 في «الوزن الإيقاعي»، مع 5/4 و7/8.",
      sv: "Taktartsnivån med 5/4 och 7/8 sitter säkert (nivå 3).",
      el: "Κατέκτησες το επίπεδο ένδειξης μέτρου με 5/4 και 7/8 (επίπεδο 3).",
      fi: "Tahtilajitaso, jossa on 5/4 ja 7/8, hallussa (taso 3).",
      pt: "Você dominou o nível de fórmula de compasso com 5/4 e 7/8 (nível 3).",
      ja: "5/4と7/8を含む拍子のレベル（レベル3）を習得しました。",
      ko: "5/4박자와 7/8박자가 있는 박자 레벨(레벨 3)을 확실히 익혔어요.",
      hu: "Az 5/4-es és 7/8-os ütemfajtaszint biztosan megy (3. szint)."
    }
  },
  "rhythm-allrounder": {
    title: {
      de: "Rhythmus-Quartett", en: "Rhythm Quartet", fr: "Quatuor rythmique", es: "Cuarteto rítmico",
      it: "Quartetto ritmico",
      nl: "Ritmekwartet", da: "Rytmekvartet", no: "Rytmekvartett", pl: "Kwartet rytmiczny", cs: "Rytmické kvarteto", uk: "Ритмічний квартет", ur: "تال کی چوکڑی", tr: "Ritim Dörtlüsü", ar: "رباعي الإيقاع", sv: "Rytmkvartett", el: "Ρυθμικό κουαρτέτο", fi: "Rytmikvartetti", pt: "Quarteto rítmico", ja: "リズム・カルテット", ko: "리듬 사중주", hu: "Ritmuskvartett"
    },
    desc: {
      de: "In allen 4 Rhythmus-Übungen sitzt je eine Stufe sicher (Taktart, Diktat, Nachklopfen & Groove).",
      en: "Mastered one level in each of the 4 Rhythm exercises (Meter, Dictation, Tap-Back & Groove).",
      fr: "Tu maîtrises un niveau dans chacun des 4 exercices de rythme (mesure, dictée, frappé et groove).",
      es: "Dominas un nivel en cada uno de los 4 ejercicios de ritmo (compás, dictado, marcar y groove).",
      it: "Padroneggi un livello in ognuno dei 4 esercizi di ritmo (metro, dettato, battito e groove).",
      nl: "In alle 4 de ritmische oefeningen elk een niveau goed onder de knie (maatsoort, dictee, nakloppen & groove).",
      da: "Mestret ét niveau i hver af de 4 rytmeøvelser (taktart, diktat, klap efter gehør og groove).",
      no: "Mestret ett nivå i hver av de 4 rytmeøvelsene (taktart, diktat, klapp etter gehør og groove).",
      pl: "Opanowano po jednym poziomie w każdym z 4 ćwiczeń rytmicznych (metrum, dyktando, wystukiwanie i groove).",
      cs: "Ve všech 4 rytmických cvičeních po jedné bezpečně zvládnuté úrovni (druh taktu, diktát, vyťukávání a groove).",
      tr: "4 ritim alıştırmasının her birinde bir seviye oturdu (ölçü, dikte, tekrar ve groove).",
      uk: "Засвоєно по одному рівню в кожній із 4 ритмічних вправ (розмір, диктант, відстукування та грув).",
      ur: "تال کی چاروں مشقوں (میٹر، ڈکٹیشن، تھپک اور گروو) میں ایک ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في كل من تمارين الإيقاع الأربعة (الميزان والإملاء والنقر والغروف).",
      sv: "En nivå i var och en av de 4 rytmövningarna sitter säkert (taktart, diktat, tryck efter och groove).",
      el: "Κατέκτησες από ένα επίπεδο και στις 4 ασκήσεις ρυθμού (μέτρο, υπαγόρευση, χτύπημα και γκρουβ).",
      fi: "Yksi taso hallussa kaikissa 4 rytmiharjoituksessa (tahtilaji, diktaatti, taputus ja groove).",
      pt: "Você dominou um nível em cada um dos 4 exercícios de ritmo (compasso, ditado, bater o ritmo e groove).",
      ja: "4つのリズム練習（拍子、聴音、リズム打ち、グルーヴ）で、1つずつレベルを習得しました。",
      ko: "네 가지 리듬 연습(박자, 받아쓰기, 따라 치기, 그루브) 모두에서 레벨을 하나씩 확실히 익혔어요.",
      hu: "Mind a 4 ritmusgyakorlatban egy-egy szint biztosan megy (ütemfajta, diktálás, visszakopogás és groove)."
    }
  },
  "pitch-singer": {
    title: {
      de: "Ton getroffen", en: "On Pitch", fr: "Juste dans le ton", es: "En el tono",
      it: "Nota centrata",
      nl: "Precies op toon", da: "Lige på tonen", no: "Rett på tonen", pl: "Trafiony dźwięk", cs: "Přesný tón", uk: "Точно в ноту", ur: "سُر پر نشانہ", tr: "Tam İsabet Ses", ar: "في الصميم الصوتي", sv: "Mitt i tonen", el: "Στο σωστό ύψος", fi: "Sävel osui", pt: "Na nota", ja: "ぴったりの声", ko: "음에 딱", hu: "Eltalált hang"
    },
    desc: {
      de: "In einer der Nachsing-Übungen sitzt eine Stufe sicher, etwa in „Intervalle treffen“.",
      en: "Mastered a level in any sing-back exercise, such as “Match intervals”.",
      fr: "Tu maîtrises un niveau dans l’un des exercices chantés, par exemple « Chanter les intervalles ».",
      es: "Dominas un nivel en uno de los ejercicios cantados, por ejemplo «Cantar intervalos».",
      it: "Padroneggi un livello in uno degli esercizi cantati, ad esempio «Cantare gli intervalli».",
      nl: "Een niveau in een van de nazingoefeningen goed onder de knie, bijvoorbeeld in “Intervallen zingen”.",
      da: "Du mestrer et niveau i en øvelse, hvor du synger efter, f.eks. »Syng intervaller«.",
      no: "Mestret et nivå i en av ettersyngingsøvelsene, for eksempel «Syng intervaller».",
      pl: "Opanowano poziom w jednym z ćwiczeń śpiewanych, np. „Trafiaj interwały”.",
      cs: "Bezpečně zvládnutá úroveň v některém pěveckém cvičení, třeba ve „Zpívání intervalů“.",
      tr: "Söyleme alıştırmalarından birinde, örneğin “Aralıkları tuttur” alıştırmasında, bir seviye oturdu.",
      uk: "Засвоєно рівень в одній зі співочих вправ, наприклад «Влучай в інтервали».",
      ur: "گانے کی کسی ایک مشق میں ایک لیول پختہ ہو گیا، مثلاً «وقفے گا کر پکڑیں»۔",
      ar: "أتقنت مستوى في أحد تمارين الغناء، مثل «أصب الفواصل بصوتك».",
      sv: "En nivå i en eftersjungningsövning sitter säkert, till exempel ”Träffa intervall”.",
      el: "Κατέκτησες ένα επίπεδο σε κάποια άσκηση όπου τραγουδάς, όπως «Τραγούδησε διαστήματα».",
      fi: "Taso hallussa jossakin lauluharjoituksessa, esim. ”Laula intervalleja”.",
      pt: "Você dominou um nível em um exercício de canto, como “Cantar intervalos”.",
      ja: "「音程を歌う」など、歌って答える練習のレベルを習得しました。",
      ko: "‘음정 맞혀 부르기’ 같은 듣고 부르기 연습에서 레벨 하나를 확실히 익혔어요.",
      hu: "Az egyik éneklési gyakorlatban egy szint biztosan megy, például a „Hangközök eltalálása” gyakorlatban."
    }
  },
  "active-player": {
    title: {
      de: "Selbst am Instrument", en: "Hands on the Keys", fr: "Aux touches", es: "Manos al instrumento",
      it: "Mani sui tasti",
      nl: "Zelf aan het instrument", da: "Selv ved instrumentet", no: "Selv ved instrumentet", pl: "Przy instrumencie", cs: "Ruce na klávesách", uk: "Сам за інструментом", ur: "خود ساز پر", tr: "Tuşların Başında", ar: "على الآلة بنفسك", sv: "Vid instrumentet", el: "Με τα χέρια στα πλήκτρα", fi: "Omin käsin", pt: "Mãos nas teclas", ja: "鍵盤に手を置いて", ko: "직접 악기로", hu: "Saját kézzel a hangszeren"
    },
    desc: {
      de: "Eine Stufe in „Akkorde greifen“ oder „Tonleitern & Modi spielen“ sitzt sicher.",
      en: "Mastered a level in “Play chords” or “Play scales & modes”.",
      fr: "Tu maîtrises un niveau dans « Jouer des accords » ou « Jouer gammes et modes ».",
      es: "Dominas un nivel de «Tocar acordes» o «Tocar escalas y modos».",
      it: "Padroneggi un livello in «Suonare gli accordi» o «Suonare scale e modi».",
      nl: "Een niveau in “Akkoorden spelen” of “Toonladders & modi spelen” goed onder de knie.",
      da: "Mestret et niveau i »Spil akkorder« eller »Spil skalaer & kirketonearter«.",
      no: "Mestret et nivå i «Spille akkorder» eller «Spille skalaer & modi».",
      pl: "Opanowano poziom w ćwiczeniu „Chwytaj akordy” lub „Graj gamy i skale”.",
      cs: "Bezpečně zvládnutá úroveň v části „Hraní akordů“ nebo „Hraní stupnic a modů“.",
      tr: "“Akorları çal” veya “Gam ve modları çal” alıştırmasında bir seviye oturdu.",
      uk: "Засвоєно рівень у вправі «Грай акорди» або «Грай гами та лади».",
      ur: "«کورڈز بجائیں» یا «اسکیلز اور موڈز بجائیں» میں ایک لیول پختہ ہو گیا۔",
      ar: "أتقنت مستوى في «اعزف الكوردات» أو «اعزف السلالم والمقامات».",
      sv: "En nivå i ”Spela ackord” eller ”Spela skalor och modus” sitter säkert.",
      el: "Κατέκτησες ένα επίπεδο στο «Παίξε συγχορδίες» ή στο «Παίξε κλίμακες και τρόπους».",
      fi: "Taso hallussa harjoituksessa ”Soita sointuja” tai ”Soita asteikkoja ja moodeja”.",
      pt: "Você dominou um nível em “Tocar acordes” ou “Tocar escalas e modos”.",
      ja: "「コードを弾く」または「音階とモードを弾く」のレベルを習得しました。",
      ko: "‘코드 누르기’나 ‘음계와 선법 연주하기’에서 레벨 하나를 확실히 익혔어요.",
      hu: "Az „Akkordok játszása” vagy a „Skálák és móduszok játszása” egyik szintje biztosan megy."
    }
  },

  // ===== 3. PRÜFUNGEN =====
  "exam-first": {
    title: {
      de: "Feuertaufe", en: "First Exam", fr: "Premier examen", es: "Primer examen",
      it: "Primo esame",
      nl: "Vuurdoop", da: "Ilddåb", no: "Ilddåp", pl: "Pierwszy egzamin", cs: "Křest ohněm", uk: "Перший іспит", ur: "پہلا امتحان", tr: "İlk Sınav", ar: "الاختبار الأول", sv: "Elddopet", el: "Βάπτισμα του πυρός", fi: "Tulikoe", pt: "Prova de fogo", ja: "はじめてのテスト", ko: "첫 도전", hu: "Tűzkeresztség"
    },
    desc: {
      de: "Deine erste Kategorie-Prüfung mit mindestens 80 % bestanden.",
      en: "Passed your first category exam with at least 80%.",
      fr: "Tu as réussi ton premier examen de catégorie avec au moins 80 %.",
      es: "Has aprobado tu primer examen de categoría con al menos 80 %.",
      it: "Hai superato il tuo primo esame di categoria con almeno l’80%.",
      nl: "Je eerste categorie-examen met minstens 80% gehaald.",
      da: "Bestået din første kategoriprøve med mindst 80 %.",
      no: "Bestått din første kategoriprøve med minst 80 %.",
      pl: "Zdano pierwszy egzamin kategorii z wynikiem co najmniej 80%.",
      cs: "První zkouška kategorie splněná aspoň na 80 %.",
      uk: "Складено перший іспит категорії щонайменше на 80%.",
      ur: "کم از کم 80% کے ساتھ اپنا پہلا امتحان پاس کیا۔",
      tr: "İlk kategori sınavını en az %80 başarıyla geçtin.",
      ar: "نجحت في أول اختبار فئة بنسبة لا تقل عن 80%.",
      sv: "Du har klarat ditt första kategoriprov med minst 80 %.",
      el: "Πέρασες την πρώτη σου εξέταση κατηγορίας με τουλάχιστον 80 %.",
      fi: "Läpäisit ensimmäisen kategoriakokeesi vähintään tuloksella 80 %.",
      pt: "Você passou na sua primeira prova de categoria com pelo menos 80%.",
      ja: "分野別テストに80%以上ではじめて合格しました。",
      ko: "첫 분야 테스트를 80% 이상으로 통과했어요.",
      hu: "Legalább 80%-kal sikerült az első kategóriavizsgád."
    }
  },
  "exam-allrounder": {
    title: {
      de: "Allrounder", en: "All-Rounder", fr: "Polyvalent", es: "Todoterreno",
      it: "Polivalente",
      nl: "Allrounder", da: "Allrounder", no: "Allrounder", pl: "Wszechstronny", cs: "Všestrannost", uk: "Універсал", ur: "آل راؤنڈر", tr: "Çok Yönlü", ar: "متعدد المواهب", sv: "Allroundare", el: "Πολυτάλαντο αυτί", fi: "Yleisosaaja", pt: "Versatilidade", ja: "オールラウンダー", ko: "만능 재주꾼", hu: "Sokoldalú"
    },
    desc: {
      de: "Prüfungen in 3 verschiedenen Kategorien bestanden (≥ 80 %).",
      en: "Passed exams in 3 different categories (≥ 80%).",
      fr: "Tu as réussi des examens dans 3 catégories différentes (≥ 80 %).",
      es: "Has aprobado exámenes en 3 categorías distintas (≥ 80 %).",
      it: "Hai superato esami in 3 categorie diverse (≥ 80%).",
      nl: "Examens in 3 verschillende categorieën gehaald (≥ 80%).",
      da: "Bestået prøver i 3 forskellige kategorier (≥ 80 %).",
      no: "Bestått prøver i 3 ulike kategorier (≥ 80 %).",
      pl: "Zdano egzaminy w 3 różnych kategoriach (≥ 80%).",
      cs: "Splněné zkoušky ve 3 různých kategoriích (≥ 80 %).",
      uk: "Складено іспити в 3 різних категоріях (≥ 80%).",
      ur: "3 مختلف زمروں میں امتحانات پاس کیے (≥ 80%)۔",
      tr: "3 farklı kategoride sınavları geçtin (≥ %80).",
      ar: "نجحت في اختبارات 3 فئات مختلفة (≥ 80%).",
      sv: "Du har klarat prov i 3 olika kategorier (≥ 80 %).",
      el: "Πέρασες εξετάσεις σε 3 διαφορετικές κατηγορίες (≥ 80 %).",
      fi: "Kokeita läpäisty 3 eri kategoriassa (≥ 80 %).",
      pt: "Você passou em provas de 3 categorias diferentes (≥ 80%).",
      ja: "3つのカテゴリーでテストに合格しました（80%以上）。",
      ko: "서로 다른 분야 3개의 테스트를 통과했어요(80% 이상).",
      hu: "3 különböző kategóriában sikerült a vizsgád (≥ 80%)."
    }
  },
  "exam-perfect": {
    title: {
      de: "Goldenes Ohr", en: "Golden Ear", fr: "Oreille d’or", es: "Oído de oro",
      it: "Orecchio d’oro",
      nl: "Gouden oor", da: "Gyldent øre", no: "Gyllent øre", pl: "Złote ucho", cs: "Zlaté ucho", uk: "Золотий слух", ur: "سنہری کان", tr: "Altın Kulak", ar: "الأذن الذهبية", sv: "Guldöra", el: "Χρυσό αυτί", fi: "Kultakorva", pt: "Ouvido de ouro", ja: "黄金の耳", ko: "황금 귀", hu: "Arany fül"
    },
    desc: {
      de: "Eine Kategorie-Prüfung mit vollen 100 % abgeschlossen.",
      en: "Finished a category exam with a spotless 100%.",
      fr: "Tu as terminé un examen de catégorie avec 100 %.",
      es: "Has completado un examen de categoría con un 100 %.",
      it: "Hai completato un esame di categoria con il 100%.",
      nl: "Een categorie-examen met de volle 100% afgerond.",
      da: "Du har svaret rigtigt på alle spørgsmål i en kategoriprøve.",
      no: "Fullført en kategoriprøve med feilfrie 100 %.",
      pl: "Ukończono egzamin kategorii z pełnym wynikiem 100%.",
      cs: "Zkouška kategorie dokončená na plných 100 %.",
      uk: "Завершено іспит категорії з результатом 100%.",
      ur: "کسی زمرے کے امتحان میں مکمل 100% حاصل کیے۔",
      tr: "Bir kategori sınavını tam %100 ile tamamladın.",
      ar: "أتممت اختبار فئة بنتيجة كاملة 100%.",
      sv: "Du har gjort ett kategoriprov med hela 100 %.",
      el: "Ολοκλήρωσες μια εξέταση κατηγορίας με αλάνθαστο 100 %.",
      fi: "Kategoriakoe virheettä tuloksella 100 %.",
      pt: "Você terminou uma prova de categoria com 100% de acertos.",
      ja: "分野別テストで満点の100%を取りました。",
      ko: "분야 테스트 하나를 100%로 마쳤어요.",
      hu: "Teljes 100%-kal zártál egy kategóriavizsgát."
    }
  },
  "exam-notation-pro": {
    title: {
      de: "Notations-Kenner", en: "Notation Scholar", fr: "As de la notation", es: "Maestro de notación",
      it: "Maestro di notazione",
      nl: "Notatiekenner", da: "Notationskender", no: "Notasjonskjenner", pl: "Znawca notacji", cs: "Znalost notace", uk: "Майстер нотопису", ur: "نوٹیشن عالم", tr: "Nota Bilgini", ar: "عالم التدوين", sv: "Notationskännare", el: "Γνώστης της σημειογραφίας", fi: "Nuottikirjoituksen tuntija", pt: "Conhecedor da notação", ja: "楽典の学び手", ko: "기보법 전문가", hu: "Kottaszakértő"
    },
    desc: {
      de: "Die Prüfungsstufe „Symbole, Begriffe & Ablauf“ bestanden (≥ 80 %).",
      en: "Passed the “Symbols, Terms & Roadmaps” notation exam (≥ 80%).",
      fr: "Tu as réussi l’examen « Symboles, termes & structure » (≥ 80 %).",
      es: "Has aprobado el examen «Símbolos, términos y forma» (≥ 80 %).",
      it: "Hai superato l’esame «Simboli, termini e forma» (≥ 80%).",
      nl: "Het notatie-examen “Symbolen, termen & verloop” gehaald (≥ 80%).",
      da: "Bestået notationsprøven »Symboler, begreber og forløb« (≥ 80 %).",
      no: "Bestått notasjonsprøven «Symboler, begreper og forløp» (≥ 80 %).",
      pl: "Zdano egzamin „Symbole, pojęcia i przebieg” (≥ 80%).",
      cs: "Splněná zkoušková úroveň „Značky, pojmy a průběh“ (≥ 80 %).",
      uk: "Складено іспит «Символи, терміни та форма» (≥ 80%).",
      ur: "’علامات، اصطلاحات اور ترتیب‘ کا امتحان پاس کیا (≥ 80%)۔",
      tr: "«Semboller, Terimler ve Akış» nota sınavını geçtin (≥ %80).",
      ar: "نجحت في اختبار «الرموز والمصطلحات ومسار المدونة» (≥ 80%).",
      sv: "Du har klarat notationsprovet ”Symboler, begrepp och förlopp” (≥ 80 %).",
      el: "Πέρασες την εξέταση σημειογραφίας «Σύμβολα, όροι και πορεία» (≥ 80 %).",
      fi: "Läpäisit nuottikokeen ”Merkit, termit ja kertaukset” (≥ 80 %).",
      pt: "Você passou na prova de notação “Símbolos, termos e roteiros” (≥ 80%).",
      ja: "楽譜のテスト「記号・標語・進み方」に合格しました（80%以上）。",
      ko: "테스트 레벨 ‘기호, 용어, 연주 순서’를 통과했어요(80% 이상).",
      hu: "Sikerült a „Jelek, fogalmak és sorrend” vizsgaszint (≥ 80%)."
    }
  },
  "exam-five-total": {
    title: {
      de: "Prüfungs-Routine", en: "Exam Routine", fr: "Habitué des examens", es: "Rutina de examen",
      it: "Abitudine agli esami",
      nl: "Examenroutine", da: "Prøverutine", no: "Prøverutine", pl: "Egzaminacyjna rutyna", cs: "Zkoušková rutina", uk: "Іспитова впевненість", ur: "امتحانی مہارت", tr: "Sınav Rutini", ar: "خبرة الاختبارات", sv: "Provvana", el: "Ρουτίνα εξετάσεων", fi: "Koerutiini", pt: "Rotina de provas", ja: "テストに慣れました", ko: "테스트가 익숙해", hu: "Vizsgarutin"
    },
    desc: {
      de: "5 verschiedene Prüfungen bestanden (≥ 80 %).",
      en: "Passed 5 different exams (≥ 80%).",
      fr: "Tu as réussi 5 examens différents (≥ 80 %).",
      es: "Has aprobado 5 exámenes distintos (≥ 80 %).",
      it: "Hai superato 5 esami diversi (≥ 80%).",
      nl: "5 verschillende examens gehaald (≥ 80%).",
      da: "Bestået 5 forskellige prøver (≥ 80 %).",
      no: "Bestått 5 ulike prøver (≥ 80 %).",
      pl: "Zdano 5 różnych egzaminów (≥ 80%).",
      cs: "5 různých splněných zkoušek (≥ 80 %).",
      tr: "5 farklı sınavı geçtin (≥ %80).",
      uk: "Складено 5 різних іспитів (≥ 80%).",
      ur: "5 مختلف امتحانات پاس کیے (≥ 80%)۔",
      ar: "نجحت في 5 اختبارات مختلفة (≥ 80%).",
      sv: "Du har klarat 5 olika prov (≥ 80 %).",
      el: "Πέρασες 5 διαφορετικές εξετάσεις (≥ 80 %).",
      fi: "5 eri koetta läpäisty (≥ 80 %).",
      pt: "Você passou em 5 provas diferentes (≥ 80%).",
      ja: "5つのテストに合格しました（80%以上）。",
      ko: "서로 다른 테스트 5개를 통과했어요(80% 이상).",
      hu: "5 különböző vizsgád sikerült (≥ 80%)."
    }
  },
  "exam-strict-pass": {
    title: {
      de: "Prüfungsreif", en: "Exam Ready", fr: "Conditions réelles", es: "Bajo presión",
      it: "Pronto per l’esame",
      nl: "Klaar voor het examen", da: "Prøveklar", no: "Prøveklar", pl: "Gotowy na egzamin", cs: "Zralost na zkoušku", uk: "Як на справжньому іспиті", ur: "سخت امتحان میں کامیاب", tr: "Sınava Hazır", ar: "جاهز للاختبار الصارم", sv: "Redo för prov", el: "Έτοιμο για εξετάσεις", fi: "Koekunnossa", pt: "Tudo pronto para a prova", ja: "本番の準備", ko: "시험 준비 완료", hu: "Vizsgára kész"
    },
    desc: {
      de: "Eine Prüfung unter strengen Bedingungen bestanden (Feedback am Ende & max. 2× Hören).",
      en: "Passed an exam under strict rules (end-of-exam feedback & max 2 listens).",
      fr: "Tu as réussi un examen en mode strict (résultat à la fin et 2 écoutes max.).",
      es: "Has aprobado un examen estricto (corrección al final y máx. 2 escuchas).",
      it: "Hai superato un esame rigoroso (esito alla fine e max 2 ascolti).",
      nl: "Een examen onder strenge voorwaarden gehaald (feedback achteraf & max. 2× luisteren).",
      da: "Du har bestået en prøve med højst to afspilninger og først fået feedback til sidst.",
      no: "Bestått en prøve under strenge vilkår (tilbakemelding til slutt og maks 2 avspillinger).",
      pl: "Zdano egzamin w trybie ścisłym (wyniki na końcu i maks. 2 odsłuchy).",
      cs: "Zkouška splněná za přísných podmínek (zpětná vazba na konci a nejvýše 2× poslech).",
      uk: "Складено іспит у суворому режимі (перевірка в кінці та макс. 2 прослуховування).",
      ur: "سخت شرائط (آخر میں نتیجہ اور زیادہ سے زیادہ 2 بار سننا) کے تحت امتحان پاس کیا۔",
      tr: "Sıkı koşullarda (sonda geri bildirim ve en fazla 2 dinleme) bir sınavı geçtin.",
      ar: "نجحت في اختبار بشروط صارمة (تقييم في النهاية وحد أقصى مرتين للاستماع).",
      sv: "Du har klarat ett prov med strikta regler (facit först i slutet och högst 2 lyssningar).",
      el: "Πέρασες μια εξέταση με αυστηρούς κανόνες (αποτέλεσμα στο τέλος και έως 2 ακροάσεις).",
      fi: "Läpäisit kokeen tiukoilla säännöillä (palaute vasta lopussa ja enintään 2 kuuntelua).",
      pt: "Você passou em uma prova com regras rigorosas (correção só no final e no máximo 2 audições).",
      ja: "厳しいルール（答え合わせは最後、再生は2回まで）のテストに合格しました。",
      ko: "엄격한 조건(결과는 마지막에, 듣기는 최대 2번)에서 테스트를 통과했어요.",
      hu: "Sikerült egy vizsgád szigorú feltételekkel (visszajelzés a végén és legfeljebb 2× meghallgatás)."
    }
  },
  "exam-six-categories": {
    title: {
      de: "Breit aufgestellt", en: "Broad Mastery", fr: "Large maîtrise", es: "Dominio amplio",
      it: "Ampia padronanza",
      nl: "Breed onderlegd", da: "Bredt forankret", no: "Bredt forankret", pl: "Szerokie horyzonty", cs: "Široký záběr", uk: "Широка майстерність", ur: "وسیع مہارت", tr: "Geniş Uzmanlık", ar: "إتقان واسع", sv: "Bred bas", el: "Ευρύ φάσμα", fi: "Laaja osaaminen", pt: "Domínio amplo", ja: "幅広い実力", ko: "폭넓은 실력", hu: "Széles tudás"
    },
    desc: {
      de: "Prüfungen in 6 verschiedenen Kategorien bestanden (≥ 80 %).",
      en: "Passed exams in 6 different categories (≥ 80%).",
      fr: "Tu as réussi des examens dans 6 catégories différentes (≥ 80 %).",
      es: "Has aprobado exámenes en 6 categorías distintas (≥ 80 %).",
      it: "Hai superato esami in 6 categorie diverse (≥ 80%).",
      nl: "Examens in 6 verschillende categorieën gehaald (≥ 80%).",
      da: "Bestået prøver i 6 forskellige kategorier (≥ 80 %).",
      no: "Bestått prøver i 6 ulike kategorier (≥ 80 %).",
      pl: "Zdano egzaminy w 6 różnych kategoriach (≥ 80%).",
      cs: "Splněné zkoušky v 6 různých kategoriích (≥ 80 %).",
      uk: "Складено іспити в 6 різних категоріях (≥ 80%).",
      ur: "6 مختلف زمروں میں امتحانات پاس کیے (≥ 80%)۔",
      tr: "6 farklı kategoride sınavları geçtin (≥ %80).",
      ar: "نجحت في اختبارات 6 فئات مختلفة (≥ 80%).",
      sv: "Du har klarat prov i 6 olika kategorier (≥ 80 %).",
      el: "Πέρασες εξετάσεις σε 6 διαφορετικές κατηγορίες (≥ 80 %).",
      fi: "Kokeita läpäisty 6 eri kategoriassa (≥ 80 %).",
      pt: "Você passou em provas de 6 categorias diferentes (≥ 80%).",
      ja: "6つのカテゴリーでテストに合格しました（80%以上）。",
      ko: "서로 다른 분야 6개의 테스트를 통과했어요(80% 이상).",
      hu: "6 különböző kategóriában sikerült a vizsgád (≥ 80%)."
    }
  },
  "exam-complete-all": {
    title: {
      de: "Vollendete Hörbildung", en: "Complete Ear", fr: "Oreille accomplie", es: "Oído completo",
      it: "Orecchio completo",
      nl: "Compleet gehoor", da: "Hele vejen rundt", no: "Fullendt hørelære", pl: "Pełny słuch", cs: "Dokonalý sluch", uk: "Досконалий слух", ur: "مکمل سماعت", tr: "Eksiksiz Kulak", ar: "الأذن المتكاملة", sv: "Fulländat gehör", el: "Ολοκληρωμένο αυτί", fi: "Täydellinen korva", pt: "Percepção completa", ja: "完成された耳", ko: "완성된 음감", hu: "Tökéletes hallás"
    },
    desc: {
      de: "In allen 9 Kategorien mindestens eine Prüfung bestanden (≥ 80 %).",
      en: "Passed at least one exam in all 9 categories (≥ 80%).",
      fr: "Tu as réussi au moins un examen dans chacune des 9 catégories (≥ 80 %).",
      es: "Has aprobado al menos un examen en las 9 categorías (≥ 80 %).",
      it: "Hai superato almeno un esame in tutte e 9 le categorie (≥ 80%).",
      nl: "In alle 9 categorieën minstens één examen gehaald (≥ 80%).",
      da: "Bestået mindst én prøve i alle 9 kategorier (≥ 80 %).",
      no: "Bestått minst én prøve i alle 9 kategorier (≥ 80 %).",
      pl: "Zdano co najmniej jeden egzamin we wszystkich 9 kategoriach (≥ 80%).",
      cs: "Ve všech 9 kategoriích splněná aspoň jedna zkouška (≥ 80 %).",
      uk: "Складено щонайменше один іспит у всіх 9 категоріях (≥ 80%).",
      ur: "تمام 9 زمروں میں کم از کم ایک امتحان پاس کیا (≥ 80%)۔",
      tr: "9 kategorinin tamamında en az bir sınavı geçtin (≥ %80).",
      ar: "نجحت في اختبار واحد على الأقل في جميع الفئات التسع (≥ 80%).",
      sv: "Du har klarat minst ett prov i alla 9 kategorier (≥ 80 %).",
      el: "Πέρασες τουλάχιστον μία εξέταση και στις 9 κατηγορίες (≥ 80 %).",
      fi: "Vähintään yksi koe läpäisty kaikissa 9 kategoriassa (≥ 80 %).",
      pt: "Você passou em pelo menos uma prova em todas as 9 categorias (≥ 80%).",
      ja: "9つのカテゴリーすべてで、少なくとも1つのテストに合格しました（80%以上）。",
      ko: "분야 9개 모두에서 테스트를 하나 이상 통과했어요(80% 이상).",
      hu: "Mind a 9 kategóriában sikerült legalább egy vizsgád (≥ 80%)."
    }
  },

  // ===== 4. GEWOHNHEIT & STIL =====
  "days-3": {
    title: {
      de: "Drei Klangtage",
      en: "Three Days of Sound",
      fr: "Trois jours en musique",
      es: "Tres días de música",
      it: "Tre giorni in musica",
      nl: "Drie klankdagen",
      da: "Tre klangdage",
      no: "Tre klangdager",
      pl: "Trzy dni z dźwiękiem",
      cs: "Tři dny zvuku",
      tr: "Müzikle Üç Gün",
      uk: "Три дні музики",
      ur: "موسیقی کے تین دن",
      ar: "ثلاثة أيام من النغم",
      sv: "Tre klangdagar",
      el: "Τρεις μέρες με ήχο",
      fi: "Kolme soivaa päivää",
      pt: "Três dias de som",
      ja: "音の三日間",
      ko: "소리와 함께한 사흘",
      hu: "Három hangnap"
    },
    desc: {
      de: "An 3 verschiedenen Tagen geübt – ganz ohne Serien-Zwang.",
      en: "Practiced on 3 different days — with zero streak pressure.",
      fr: "Tu t’es entraîné sur 3 jours différents — sans pression de série.",
      es: "Has practicado en 3 días distintos — sin presión de rachas.",
      it: "Ti sei allenato in 3 giorni diversi — senza alcuna pressione.",
      nl: "Op 3 verschillende dagen geoefend – helemaal zonder reeksdruk.",
      da: "Du har øvet på tre forskellige dage. De behøver ikke at ligge i træk.",
      no: "Øvd på 3 ulike dager – helt uten press på ubrutt rekke.",
      pl: "Ćwiczono w 3 różne dni — bez presji codziennych serii.",
      cs: "Cvičení ve 3 různých dnech – úplně bez honby za sériemi.",
      uk: "Заняття в 3 різні дні — без жодного тиску серій.",
      ur: "بغیر کسی دباؤ کے 3 مختلف دنوں میں مشق کی۔",
      tr: "Seri baskısı olmadan 3 farklı günde çalıştın.",
      ar: "تدرّبت في 3 أيام مختلفة — بلا أي ضغط للسلاسل اليومية.",
      sv: "Du har övat på 3 olika dagar – helt utan svitkrav.",
      el: "Εξασκήθηκες σε 3 διαφορετικές μέρες, χωρίς καμία πίεση για σερί.",
      fi: "Harjoittelit 3 eri päivänä – ilman putkipaineita.",
      pt: "Você praticou em 3 dias diferentes, sem nenhuma pressão por sequência.",
      ja: "合計3日練習しました。連続していなくてもかまいません。",
      ko: "서로 다른 날 3일 동안 연습했어요. 연속일 필요는 없어요.",
      hu: "3 különböző napon gyakoroltál – sorozatkényszer nélkül."
    }
  },
  "days-7": {
    title: {
      de: "Wochen-Rhythmus", en: "Weekly Rhythm", fr: "Rythme hebdo", es: "Ritmo semanal",
      it: "Ritmo settimanale",
      nl: "Weekritme", da: "Ugerytme", no: "Ukerytme", pl: "Tygodniowy rytm", cs: "Týdenní rytmus", uk: "Тижневий ритм", ur: "ہفتہ وار روانی", tr: "Haftalık Ritim", ar: "إيقاع أسبوعي", sv: "Veckorytm", el: "Εβδομαδιαίος ρυθμός", fi: "Viikon rytmi", pt: "Ritmo semanal", ja: "週のリズム", ko: "일주일의 리듬", hu: "Heti ritmus"
    },
    desc: {
      de: "An 7 verschiedenen Tagen insgesamt geübt – Pausen unterbrechen nichts.",
      en: "Practiced on 7 different days total — breaks never reset your progress.",
      fr: "Tu t’es entraîné sur 7 jours différents — les pauses ne font rien perdre.",
      es: "Has practicado en 7 días en total — las pausas no borran nada.",
      it: "Ti sei allenato in 7 giorni in totale — le pause non azzerano nulla.",
      nl: "In totaal op 7 verschillende dagen geoefend – pauzes wissen je voortgang niet.",
      da: "Du har øvet på syv forskellige dage. Alle øvedage tæller, også når du holder pauser.",
      no: "Øvd på 7 ulike dager totalt – pauser nullstiller ingenting.",
      pl: "Ćwiczono łącznie w 7 różnych dni — przerwy niczego nie resetują.",
      cs: "Cvičení celkem v 7 různých dnech – pauzy nic nepřeruší.",
      uk: "Заняття в 7 різних днів загалом — паузи нічого не обнуляють.",
      ur: "کل 7 مختلف دنوں میں مشق کی — وقفے سے کچھ ضائع نہیں ہوتا۔",
      tr: "Toplamda 7 farklı günde çalıştın — molalar hiçbir şeyi sıfırlamaz.",
      ar: "تدرّبت في 7 أيام مختلفة إجمالاً — الاستراحات لا تصفّر تقدمك أبداً.",
      sv: "Du har övat på 7 olika dagar totalt – pauser nollställer aldrig dina framsteg.",
      el: "Εξασκήθηκες συνολικά σε 7 διαφορετικές μέρες. Τα διαλείμματα δεν μηδενίζουν ποτέ την πρόοδό σου.",
      fi: "Harjoittelit yhteensä 7 eri päivänä – tauot eivät koskaan nollaa edistymistäsi.",
      pt: "Você praticou em 7 dias diferentes no total. Pausas nunca zeram seu progresso.",
      ja: "合計7日練習しました。間があいても記録は戻りません。",
      ko: "모두 7일 동안 연습했어요. 쉬어도 기록은 끊기지 않아요.",
      hu: "Összesen 7 különböző napon gyakoroltál – a szünetek semmit sem szakítanak meg."
    }
  },
  "days-21": {
    title: {
      de: "Musik im Alltag", en: "Everyday Music", fr: "Musique au quotidien", es: "Música diaria",
      it: "Musica quotidiana",
      nl: "Dagelijkse muziek", da: "Musik i hverdagen", no: "Musikk i hverdagen", pl: "Muzyka na co dzień", cs: "Hudba všedního dne", uk: "Музика щодня", ur: "روزمرہ موسیقی", tr: "Günlük Müzik", ar: "موسيقى يومية", sv: "Musik i vardagen", el: "Μουσική στην καθημερινότητα", fi: "Musiikkia arkeen", pt: "Música no dia a dia", ja: "音楽のある毎日", ko: "일상 속 음악", hu: "Zene a mindennapokban"
    },
    desc: {
      de: "An 21 verschiedenen Tagen insgesamt mit Lauscher geübt.",
      en: "Practiced with Lauscher on 21 different days total.",
      fr: "Tu t’es entraîné avec Lauscher sur 21 jours différents.",
      es: "Has practicado con Lauscher en 21 días distintos.",
      it: "Ti sei allenato con Lauscher in 21 giorni diversi.",
      nl: "In totaal op 21 verschillende dagen met Lauscher geoefend.",
      da: "Du har øvet med Lauscher på 21 forskellige dage.",
      no: "Øvd med Lauscher på 21 ulike dager totalt.",
      pl: "Ćwiczono z Lauscher w 21 różnych dni.",
      cs: "Cvičení s Lauscherem celkem ve 21 různých dnech.",
      uk: "Заняття з Lauscher у 21 різний день.",
      ur: "Lauscher کے ساتھ کل 21 مختلف دنوں میں مشق کی۔",
      tr: "Toplamda 21 farklı günde Lauscher ile çalıştın.",
      ar: "تدرّبت مع Lauscher في 21 يوماً مختلفاً إجمالاً.",
      sv: "Du har övat med Lauscher på 21 olika dagar totalt.",
      el: "Εξασκήθηκες με τον Lauscher συνολικά σε 21 διαφορετικές μέρες.",
      fi: "Harjoittelit Lauscherilla yhteensä 21 eri päivänä.",
      pt: "Você praticou com o Lauscher em 21 dias diferentes no total.",
      ja: "合計21日、Lauscherで練習しました。",
      ko: "Lauscher와 모두 21일 동안 연습했어요.",
      hu: "Összesen 21 különböző napon gyakoroltál a Lauscherrel."
    }
  },
  "personal-style": {
    title: {
      de: "Eigener Stil", en: "Personal Touch", fr: "Touche personnelle", es: "Estilo propio",
      it: "Stile personale",
      nl: "Eigen stijl", da: "Egen stil", no: "Egen stil", pl: "Własny styl", cs: "Vlastní styl", uk: "Власний стиль", ur: "ذاتی انداز", tr: "Kendi Tarzın", ar: "لمسة شخصية", sv: "Egen stil", el: "Προσωπικό στιλ", fi: "Oma tyyli", pt: "Estilo próprio", ja: "自分らしく", ko: "나만의 스타일", hu: "Saját stílus"
    },
    desc: {
      de: "Ein eigenes Farbtheme gestaltet oder einen persönlichen Übe-Mix angelegt.",
      en: "Created a custom color theme or saved your own practice mix.",
      fr: "Tu as créé ton propre thème de couleurs ou un mix personnalisé.",
      es: "Has creado tu propio tema de colores o un mix personal.",
      it: "Hai creato un tema colori personale o un mix su misura.",
      nl: "Een eigen kleurthema gemaakt of een persoonlijke oefenmix opgeslagen.",
      da: "Du har lavet dit eget farvetema eller gemt dit eget øvelsesmix.",
      no: "Laget et eget fargetema eller lagret din egen øvingsmiks.",
      pl: "Stworzono własny motyw kolorystyczny lub osobisty miks ćwiczeń.",
      cs: "Vytvořený vlastní barevný motiv nebo osobní cvičný mix.",
      uk: "Створено власну кольорову тему або персональний мікс вправ.",
      ur: "اپنی رنگین تھیم بنائی یا ذاتی مشقی مکس محفوظ کیا۔",
      tr: "Kendi renk temanı tasarladın veya kişisel bir çalışma karışımı kaydettin.",
      ar: "صممت سمة ألوان خاصة بك أو حفظت مزيج تدريب شخصياً.",
      sv: "Du har skapat ett eget färgtema eller sparat en egen övningsmix.",
      el: "Δημιούργησες δικό σου θέμα χρωμάτων ή αποθήκευσες δικό σου μιξ εξάσκησης.",
      fi: "Loit oman väriteeman tai tallensit oman harjoitusyhdistelmän.",
      pt: "Você criou um tema de cores ou salvou seu próprio mix de estudo.",
      ja: "自分の配色テーマを作るか、練習ミックスを保存しました。",
      ko: "나만의 색상 테마를 만들거나 나만의 연습 묶음을 만들었어요.",
      hu: "Saját színvilágot készítettél, vagy összeállítottál egy személyes gyakorlómixet."
    }
  },
  "days-50": {
    title: {
      de: "Fester Klang-Begleiter", en: "Trusted Companion", fr: "Compagnon fidèle", es: "Compañero fiel",
      it: "Compagno fedele",
      nl: "Trouwe metgezel", da: "Trofast lytter", no: "Trofast klangfølger", pl: "Wierny towarzysz", cs: "Stálý průvodce zvukem", uk: "Вірний супутник", ur: "مستقل ساتھی", tr: "Sadık Yol Arkadaşı", ar: "رفيق الموسيقى", sv: "Trogen klangkamrat", el: "Σταθερή συντροφιά στον ήχο", fi: "Uskollinen kumppani", pt: "Companhia fiel", ja: "頼れる相棒", ko: "든든한 소리 친구", hu: "Hűséges hangtárs"
    },
    desc: {
      de: "An 50 verschiedenen Tagen insgesamt mit Lauscher geübt.",
      en: "Practiced with Lauscher on 50 different days total.",
      fr: "Tu t’es entraîné avec Lauscher sur 50 jours différents.",
      es: "Has practicado con Lauscher en 50 días distintos.",
      it: "Ti sei allenato con Lauscher in 50 giorni diversi.",
      nl: "In totaal op 50 verschillende dagen met Lauscher geoefend.",
      da: "Du har øvet med Lauscher på 50 forskellige dage.",
      no: "Øvd med Lauscher på 50 ulike dager totalt.",
      pl: "Ćwiczono z Lauscher w 50 różnych dni.",
      cs: "Cvičení s Lauscherem celkem v 50 různých dnech.",
      uk: "Заняття з Lauscher у 50 різних днів.",
      ur: "Lauscher کے ساتھ کل 50 مختلف دنوں میں مشق کی۔",
      tr: "Toplamda 50 farklı günde Lauscher ile çalıştın.",
      ar: "تدرّبت مع Lauscher في 50 يوماً مختلفاً إجمالاً.",
      sv: "Du har övat med Lauscher på 50 olika dagar totalt.",
      el: "Εξασκήθηκες με τον Lauscher συνολικά σε 50 διαφορετικές μέρες.",
      fi: "Harjoittelit Lauscherilla yhteensä 50 eri päivänä.",
      pt: "Você praticou com o Lauscher em 50 dias diferentes no total.",
      ja: "合計50日、Lauscherで練習しました。",
      ko: "Lauscher와 모두 50일 동안 연습했어요.",
      hu: "Összesen 50 különböző napon gyakoroltál a Lauscherrel."
    }
  },
  "day-time-15": {
    title: {
      de: "Fokus-Viertelstunde", en: "Focused Quarter Hour", fr: "Quart d’heure concentré", es: "Cuarto de hora enfocado",
      it: "Quarto d’ora concentrato",
      nl: "Geconcentreerd kwartier", da: "Fokuseret kvarter", no: "Fokusert kvarter", pl: "Skupiony kwadrans", cs: "Soustředěná čtvrthodinka", uk: "Зосереджена чверть години", ur: "یکسو پندرہ منٹ", tr: "Odaklı Çeyrek Saat", ar: "ربع ساعة بتركيز", sv: "Fokuserad kvart", el: "Ένα συγκεντρωμένο τέταρτο", fi: "Keskittynyt vartti", pt: "Quinze minutos de foco", ja: "集中の15分", ko: "집중 15분", hu: "Elmélyült negyedóra"
    },
    desc: {
      de: "An einem Tag 15 Minuten aktiv geübt.",
      en: "Practiced actively for 15 minutes in a single day.",
      fr: "Tu t’es entraîné activement 15 minutes en une journée.",
      es: "Has practicado activamente 15 minutos en un solo día.",
      it: "Ti sei allenato attivamente per 15 minuti in un solo giorno.",
      nl: "Op één dag 15 minuten actief geoefend.",
      da: "Øvet aktivt i 15 minutter på én dag.",
      no: "Øvd aktivt i 15 minutter på én dag.",
      pl: "Aktywne ćwiczenie przez 15 minut jednego dnia.",
      cs: "15 minut aktivního cvičení v jednom dni.",
      uk: "Активні заняття протягом 15 хвилин за один день.",
      ur: "ایک ہی دن میں 15 منٹ فعال مشق کی۔",
      tr: "Tek bir günde 15 dakika aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة 15 دقيقة في يوم واحد.",
      sv: "Du har övat aktivt i 15 minuter på en dag.",
      el: "Εξασκήθηκες ενεργά 15 λεπτά μέσα σε μία μέρα.",
      fi: "Harjoittelit aktiivisesti 15 minuuttia yhden päivän aikana.",
      pt: "Você praticou ativamente por 15 minutos em um único dia.",
      ja: "1日に15分練習しました。",
      ko: "하루에 15분 동안 연습했어요.",
      hu: "Egy nap alatt 15 percet gyakoroltál aktívan."
    }
  },
  "day-time-30": {
    title: {
      de: "Halbe Stunde im Flow", en: "Half an Hour in Flow", fr: "Demi-heure dans le flow", es: "Media hora en racha",
      it: "Mezz’ora nel flusso",
      nl: "Halfuur in de flow", da: "En halv times fordybelse", no: "Halvtime i flyt", pl: "Pół godziny w rytmie", cs: "Půlhodina v proudu", uk: "Пів години в потоці", ur: "آدھا گھنٹہ روانی میں", tr: "Akışta Yarım Saat", ar: "نصف ساعة من الانسجام", sv: "En halvtimme i flytet", el: "Μισή ώρα σε ροή", fi: "Puoli tuntia flow’ssa", pt: "Meia hora no embalo", ja: "没頭の30分", ko: "흐름을 탄 30분", hu: "Fél óra lendületben"
    },
    desc: {
      de: "An einem Tag 30 Minuten aktiv geübt.",
      en: "Practiced actively for 30 minutes in a single day.",
      fr: "Tu t’es entraîné activement 30 minutes en une journée.",
      es: "Has practicado activamente 30 minutos en un solo día.",
      it: "Ti sei allenato attivamente per 30 minuti in un solo giorno.",
      nl: "Op één dag 30 minuten actief geoefend.",
      da: "Øvet aktivt i 30 minutter på én dag.",
      no: "Øvd aktivt i 30 minutter på én dag.",
      pl: "Aktywne ćwiczenie przez 30 minut jednego dnia.",
      cs: "30 minut aktivního cvičení v jednom dni.",
      uk: "Активні заняття протягом 30 хвилин за один день.",
      ur: "ایک ہی دن میں 30 منٹ فعال مشق کی۔",
      tr: "Tek bir günde 30 dakika aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة 30 دقيقة في يوم واحد.",
      sv: "Du har övat aktivt i 30 minuter på en dag.",
      el: "Εξασκήθηκες ενεργά 30 λεπτά μέσα σε μία μέρα.",
      fi: "Harjoittelit aktiivisesti 30 minuuttia yhden päivän aikana.",
      pt: "Você praticou ativamente por 30 minutos em um único dia.",
      ja: "1日に30分練習しました。",
      ko: "하루에 30분 동안 연습했어요.",
      hu: "Egy nap alatt 30 percet gyakoroltál aktívan."
    }
  },
  "day-time-60": {
    title: {
      de: "Volle Übestunde", en: "Full Practice Hour", fr: "Heure complète", es: "Hora completa",
      it: "Ora piena di pratica",
      nl: "Volledig oefenuur", da: "Fuld øvningstime", no: "Full øvingstime", pl: "Pełna godzina ćwiczeń", cs: "Celá hodina cvičení", uk: "Повна година практики", ur: "مکمل مشقی گھنٹہ", tr: "Tam Bir Çalışma Saati", ar: "ساعة تدريب كاملة", sv: "En hel övningstimme", el: "Μια γεμάτη ώρα", fi: "Täysi harjoitustunti", pt: "Uma hora inteira", ja: "たっぷり1時間", ko: "꽉 채운 한 시간", hu: "Teljes gyakorlóóra"
    },
    desc: {
      de: "An einem Tag eine ganze Stunde aktiv geübt.",
      en: "Practiced actively for a full hour in a single day.",
      fr: "Tu t’es entraîné activement une heure entière en une journée.",
      es: "Has practicado activamente una hora entera en un solo día.",
      it: "Ti sei allenato attivamente per un’ora intera in un solo giorno.",
      nl: "Op één dag een heel uur actief geoefend.",
      da: "Øvet aktivt i en hel time på én dag.",
      no: "Øvd aktivt i en hel time på én dag.",
      pl: "Aktywne ćwiczenie przez pełną godzinę jednego dnia.",
      cs: "Celá hodina aktivního cvičení v jednom dni.",
      uk: "Активні заняття протягом цілої години за один день.",
      ur: "ایک ہی دن میں پورا ایک گھنٹہ فعال مشق کی۔",
      tr: "Tek bir günde tam bir saat aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة ساعة كاملة في يوم واحد.",
      sv: "Du har övat aktivt i en hel timme på en dag.",
      el: "Εξασκήθηκες ενεργά μία ολόκληρη ώρα μέσα σε μία μέρα.",
      fi: "Harjoittelit aktiivisesti kokonaisen tunnin yhden päivän aikana.",
      pt: "Você praticou ativamente por uma hora inteira em um único dia.",
      ja: "1日に1時間練習しました。",
      ko: "하루에 한 시간 동안 연습했어요.",
      hu: "Egy nap alatt egy teljes órát gyakoroltál aktívan."
    }
  },
  "day-time-120": {
    title: {
      de: "Klang-Marathon", en: "Sound Marathon", fr: "Marathon sonore", es: "Maratón sonoro",
      it: "Maratona sonora",
      nl: "Klankmarathon", da: "Klangmaraton", no: "Klangmaraton", pl: "Dźwiękowy maraton", cs: "Zvukový maraton", uk: "Звуковий марафон", ur: "صوتی میراتھن", tr: "Ses Maratonu", ar: "ماراثون الأصوات", sv: "Klangmaraton", el: "Μαραθώνιος ήχου", fi: "Sointimaraton", pt: "Maratona sonora", ja: "音のマラソン", ko: "소리 마라톤", hu: "Hangmaraton"
    },
    desc: {
      de: "An einem Tag zwei Stunden aktiv geübt.",
      en: "Practiced actively for two hours in a single day.",
      fr: "Tu t’es entraîné activement deux heures en une journée.",
      es: "Has practicado activamente dos horas en un solo día.",
      it: "Ti sei allenato attivamente per due ore in un solo giorno.",
      nl: "Op één dag twee uur actief geoefend.",
      da: "Øvet aktivt i to timer på én dag.",
      no: "Øvd aktivt i to timer på én dag.",
      pl: "Aktywne ćwiczenie przez dwie godziny jednego dnia.",
      cs: "Dvě hodiny aktivního cvičení v jednom dni.",
      uk: "Активні заняття протягом двох годин за один день.",
      ur: "ایک ہی دن میں دو گھنٹے فعال مشق کی۔",
      tr: "Tek bir günde iki saat aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة ساعتين في يوم واحد.",
      sv: "Du har övat aktivt i två timmar på en dag.",
      el: "Εξασκήθηκες ενεργά δύο ώρες μέσα σε μία μέρα.",
      fi: "Harjoittelit aktiivisesti kaksi tuntia yhden päivän aikana.",
      pt: "Você praticou ativamente por duas horas em um único dia.",
      ja: "1日に2時間練習しました。",
      ko: "하루에 두 시간 동안 연습했어요.",
      hu: "Egy nap alatt két órát gyakoroltál aktívan."
    }
  },
  "solved-50": {
    title: {
      de: "Warmgespielt", en: "Warmed Up", fr: "Bien lancé", es: "En marcha",
      it: "Ben avviato",
      nl: "Warmgespeeld", da: "Varmet op", no: "Varmet opp", pl: "Rozgrzany", cs: "Rozehřáté prsty", uk: "У гарній формі", ur: "گرما گرم آغاز", tr: "Isınma Tamam", ar: "إحماء ناجح", sv: "Uppvärmd", el: "Ζεστάθηκες", fi: "Lämmennyt", pt: "Aquecimento feito", ja: "耳がほぐれた", ko: "손 풀기 완료", hu: "Bejátszva"
    },
    desc: {
      de: "50 Übungsaufgaben insgesamt gelöst.",
      en: "Solved 50 practice exercises in total.",
      fr: "Tu as résolu 50 exercices au total.",
      es: "Has resuelto 50 ejercicios en total.",
      it: "Hai risolto 50 esercizi in totale.",
      nl: "50 oefenopgaven in totaal opgelost.",
      da: "Løst 50 øvningsopgaver totalt.",
      no: "Løst 50 øvingsoppgaver totalt.",
      pl: "Rozwiązano łącznie 50 zadań ćwiczeniowych.",
      cs: "Celkem 50 vyřešených cvičných úloh.",
      uk: "Загалом виконано 50 навчальних вправ.",
      ur: "کل 50 مشقی سوالات حل کیے۔",
      tr: "Toplamda 50 alıştırma görevini çözdün.",
      ar: "أتممت 50 تمريناً تدريبياً إجمالاً.",
      sv: "Du har löst 50 övningsuppgifter totalt.",
      el: "Έλυσες συνολικά 50 ασκήσεις.",
      fi: "50 harjoitustehtävää ratkaistu.",
      pt: "Você resolveu 50 exercícios no total.",
      ja: "合計50問を解きました。",
      ko: "연습 문제를 모두 50개 풀었어요.",
      hu: "Összesen 50 gyakorló feladatot oldottál meg."
    }
  },
  "solved-250": {
    title: {
      de: "Fleißiges Ohr", en: "Dedicated Ear", fr: "Oreille assidue", es: "Oído constante",
      it: "Orecchio allenato",
      nl: "IJverig oor", da: "Flittigt øre", no: "Flittig øre", pl: "Pilne ucho", cs: "Pilné ucho", uk: "Старанний слух", ur: "محنتی سماعت", tr: "Çalışkan Kulak", ar: "أذن مجتهدة", sv: "Flitigt öra", el: "Επιμελές αυτί", fi: "Ahkera korva", pt: "Ouvido dedicado", ja: "鍛えられた耳", ko: "부지런한 귀", hu: "Szorgalmas fül"
    },
    desc: {
      de: "250 Übungsaufgaben insgesamt gelöst.",
      en: "Solved 250 practice exercises in total.",
      fr: "Tu as résolu 250 exercices au total.",
      es: "Has resuelto 250 ejercicios en total.",
      it: "Hai risolto 250 esercizi in totale.",
      nl: "250 oefenopgaven in totaal opgelost.",
      da: "Løst 250 øvningsopgaver totalt.",
      no: "Løst 250 øvingsoppgaver totalt.",
      pl: "Rozwiązano łącznie 250 zadań ćwiczeniowych.",
      cs: "Celkem 250 vyřešených cvičných úloh.",
      uk: "Загалом виконано 250 навчальних вправ.",
      ur: "کل 250 مشقی سوالات حل کیے۔",
      tr: "Toplamda 250 alıştırma görevini çözdün.",
      ar: "أتممت 250 تمريناً تدريبياً إجمالاً.",
      sv: "Du har löst 250 övningsuppgifter totalt.",
      el: "Έλυσες συνολικά 250 ασκήσεις.",
      fi: "250 harjoitustehtävää ratkaistu.",
      pt: "Você resolveu 250 exercícios no total.",
      ja: "合計250問を解きました。",
      ko: "연습 문제를 모두 250개 풀었어요.",
      hu: "Összesen 250 gyakorló feladatot oldottál meg."
    }
  },
  "solved-1000": {
    title: {
      de: "Tausend Klänge", en: "Thousand Sounds", fr: "Mille sons", es: "Mil sonidos",
      it: "Mille suoni",
      nl: "Duizend klanken", da: "Tusind klange", no: "Tusen klanger", pl: "Tysiąc dźwięków", cs: "Tisíc zvuků", uk: "Тисяча звуків", ur: "ہزاروں سُر", tr: "Bin Ses", ar: "ألف صوت", sv: "Tusen klanger", el: "Χίλιοι ήχοι", fi: "Tuhat sointia", pt: "Mil sons", ja: "千の響き", ko: "천 개의 소리", hu: "Ezer hang"
    },
    desc: {
      de: "1.000 Übungsaufgaben insgesamt in Lauscher gelöst.",
      en: "Solved 1,000 practice exercises in Lauscher.",
      fr: "Tu as résolu 1 000 exercices dans Lauscher.",
      es: "Has resuelto 1.000 ejercicios en Lauscher.",
      it: "Hai risolto 1.000 esercizi in Lauscher.",
      nl: "In totaal 1.000 oefenopgaven in Lauscher opgelost.",
      da: "Løst 1 000 øvningsopgaver totalt i Lauscher.",
      no: "Løst 1 000 øvingsoppgaver totalt i Lauscher.",
      pl: "Rozwiązano 1000 zadań ćwiczeniowych w Lauscher.",
      cs: "Celkem 1 000 vyřešených cvičných úloh v Lauscheru.",
      uk: "Виконано 1 000 навчальних вправ у Lauscher.",
      ur: "Lauscher میں کل 1,000 مشقی سوالات حل کیے۔",
      tr: "Lauscher’da toplam 1.000 alıştırma görevini çözdün.",
      ar: "أتممت 1000 تمرين تدريبي في Lauscher.",
      sv: "Du har löst 1 000 övningsuppgifter totalt i Lauscher.",
      el: "Έλυσες 1.000 ασκήσεις στον Lauscher.",
      fi: "1 000 harjoitustehtävää ratkaistu Lauscherissa.",
      pt: "Você resolveu 1.000 exercícios no Lauscher.",
      ja: "Lauscherで合計1,000問を解きました。",
      ko: "Lauscher에서 연습 문제를 모두 1,000개 풀었어요.",
      hu: "Összesen 1000 gyakorló feladatot oldottál meg a Lauscherben."
    }
  }
};

const ACHIEVEMENT_TITLES_I18N = {
  "none": {
    de: "Kein Titel", en: "No title", fr: "Aucun titre", es: "Sin título",
    it: "Nessun titolo",
    nl: "Geen titel", da: "Ingen titel", no: "Ingen tittel", pl: "Bez tytułu", cs: "Žádný titul", uk: "Без звання", ur: "کوئی لقب نہیں", tr: "Unvan yok", ar: "بلا لقب", sv: "Ingen titel", el: "Χωρίς τίτλο", fi: "Ei titteliä", pt: "Sem título", ja: "称号なし", ko: "칭호 없음", hu: "Nincs cím"
  },
  "title-explorer": {
    de: "Klangforscher", en: "Sound Explorer", fr: "Explorateur sonore", es: "Explorador sonoro",
    it: "Esploratore sonoro",
    nl: "Klankverkenner", da: "Klangudforsker", no: "Klangutforsker", pl: "Odkrywca brzmień", cs: "Průzkum zvuků", uk: "Дослідник звуку", ur: "آواز کا کھوجی", tr: "Ses Kaşifi", ar: "مستكشف الأصوات", sv: "Klangforskare", el: "Εξερεύνηση του ήχου", fi: "Sointien tutkija", pt: "Explorador de sons", ja: "音の探検家", ko: "소리 탐험가", hu: "Hangkutató"
  },
  "title-allworlds": {
    de: "Weltenkenner", en: "World Listener", fr: "Citoyen sonore", es: "Conocedor sonoro",
    it: "Conoscitore sonoro",
    nl: "Wereldluisteraar", da: "Verdenslytter", no: "Verdenslytter", pl: "Znawca brzmień", cs: "Znalost světů", uk: "Знавець світів", ur: "صوتی جہاں شناس", tr: "Ses Gezgini", ar: "عارف العوالم", sv: "Världslyssnare", el: "Κόσμοι του ήχου", fi: "Maailmankuulija", pt: "Ouvinte do mundo", ja: "世界を聴く人", ko: "세계 소리 전문가", hu: "Hangvilágok ismerője"
  },
  "title-scholar": {
    de: "Theorie-Kenner", en: "Theory Scholar", fr: "Érudit musical", es: "Erudito musical",
    it: "Studioso musicale",
    nl: "Theoriekenner", da: "Teorikender", no: "Teorikjenner", pl: "Teoretyk", cs: "Znalost teorie", uk: "Знавець теорії", ur: "عالمِ موسیقی", tr: "Teori Uzmanı", ar: "باحث موسيقي", sv: "Teorikännare", el: "Βαθιά γνώση θεωρίας", fi: "Teorian tuntija", pt: "Conhecedor da teoria", ja: "理論の学び手", ko: "이론 전문가", hu: "Elméleti szakértő"
  },
  "title-ear": {
    de: "Feinohr", en: "Fine Ear", fr: "Oreille fine", es: "Oído fino",
    it: "Orecchio fine",
    nl: "Fijnoor", da: "Fint øre", no: "Finøre", pl: "Wrażliwe ucho", cs: "Jemné ucho", uk: "Тонкий слух", ur: "باریک بین سماعت", tr: "İnce Kulak", ar: "أذن مرهفة", sv: "Finöra", el: "Λεπτό αυτί", fi: "Herkkäkorva", pt: "Ouvido apurado", ja: "繊細な耳", ko: "섬세한 귀", hu: "Finom fülű"
  },
  "title-virtuoso": {
    de: "Klang-Virtuose", en: "Sound Virtuoso", fr: "Virtuose sonore", es: "Virtuoso sonoro",
    it: "Virtuoso del suono",
    nl: "Klankvirtuoos", da: "Klangvirtuos", no: "Klangvirtuos", pl: "Wirtuoz dźwięku", cs: "Zvuková virtuozita", uk: "Віртуоз звуку", ur: "صوتی استاد", tr: "Ses Virtüözü", ar: "بارع الصوت", sv: "Klangvirtuos", el: "Δεξιοτεχνία στον ήχο", fi: "Sointivirtuoosi", pt: "Virtuose do som", ja: "響きの名手", ko: "소리의 비르투오소", hu: "Hangvirtuóz"
  },
  "title-harmony": {
    de: "Harmonie-Kenner", en: "Harmony Maven", fr: "Maître d’harmonie", es: "Guía armónico",
    it: "Esperto d’armonia",
    nl: "Harmoniekenner", da: "Harmonikender", no: "Harmonikjenner", pl: "Znawca harmonii", cs: "Znalost harmonie", uk: "Знавець гармонії", ur: "ہم آہنگی ماہر", tr: "Armoni Ustası", ar: "خبير الهارموني", sv: "Harmonikännare", el: "Γνώση της αρμονίας", fi: "Harmonian tuntija", pt: "Conhecedor da harmonia", ja: "ハーモニー通", ko: "화성 전문가", hu: "Harmóniaszakértő"
  },
  "title-modes": {
    de: "Tonarten-Wanderer", en: "Modal Nomad", fr: "Voyageur modal", es: "Viajero modal",
    it: "Nomade modale",
    nl: "Toonsoortreiziger", da: "Toneartsvandrer", no: "Toneartsvandrer", pl: "Wędrowiec modalny", cs: "Putování tóninami", uk: "Мандрівник ладами", ur: "موڈل سیاح", tr: "Mod Gezgini", ar: "رحّالة المقامات", sv: "Tonartsvandrare", el: "Περιπλάνηση στις τονικότητες", fi: "Sävellajien vaeltaja", pt: "Nômade modal", ja: "モードの旅人", ko: "선법 방랑자", hu: "Hangnemvándor"
  },
  "title-studio": {
    de: "Tonmeister", en: "Sound Engineer", fr: "Ingénieur du son", es: "Ingeniero de sonido",
    it: "Tecnico del suono",
    nl: "Klankregisseur", da: "Lydtekniker", no: "Lydtekniker", pl: "Reżyser dźwięku", cs: "Zvuková režie", uk: "Звукорежисер", ur: "ساؤنڈ انجینئر", tr: "Ses Mühendisi", ar: "مهندس الصوت", sv: "Ljudtekniker", el: "Τέχνη του ηχολήπτη", fi: "Äänimestari", pt: "Engenheiro de som", ja: "サウンドエンジニア", ko: "사운드 엔지니어", hu: "Hangmérnök"
  },
  "title-soundstage": {
    de: "Mix-Architekt", en: "Mix Architect", fr: "Architecte du mix", es: "Arquitecto de mezcla",
    it: "Architetto del mix",
    nl: "Mixarchitect", da: "Mixarkitekt", no: "Miksarkitekt", pl: "Architekt miksu", cs: "Architektura mixu", uk: "Архітектор міксу", ur: "مکس معمار", tr: "Miks Mimarı", ar: "مهندس المزيج", sv: "Mixarkitekt", el: "Αρχιτεκτονική της μίξης", fi: "Miksausarkkitehti", pt: "Arquiteto do mix", ja: "ミックスの設計者", ko: "믹스 설계자", hu: "Keverőmester"
  },
  "title-reader": {
    de: "Blattleser", en: "Sight-Reader", fr: "Lecteur à vue", es: "Lector a vista",
    it: "Lettore a prima vista",
    nl: "Bladlezer", da: "Bladlæser", no: "Bladleser", pl: "Czytacz a vista", cs: "Čtení z listu", uk: "Читець із листа", ur: "نوٹیشن قاری", tr: "Deşifre Ustası", ar: "قارئ النوتة", sv: "Notläsare", el: "Πρώτη ανάγνωση", fi: "Nuotinlukija", pt: "Leitor à primeira vista", ja: "読譜の名手", ko: "초견 연주자", hu: "Laprólolvasó"
  },
  "title-groove": {
    de: "Groove-Anker", en: "Groove Anchor", fr: "Ancre du groove", es: "Ancla del groove",
    it: "Ancora del groove",
    nl: "Groove-anker", da: "Groove-anker", no: "Groove-anker", pl: "Kotwica groove’u", cs: "Kotva groovu", uk: "Опора груву", ur: "گروو اینکر", tr: "Groove Çapası", ar: "مرساة الإيقاع", sv: "Grooveankare", el: "Άγκυρα του γκρουβ", fi: "Grooven ankkuri", pt: "Âncora do groove", ja: "グルーヴの要", ko: "그루브의 닻", hu: "Groove-horgony"
  },
  "title-meter": {
    de: "Taktmeister", en: "Timekeeper", fr: "Maître du tempo", es: "Maestro del compás",
    it: "Maestro del tempo",
    nl: "Maatmeester", da: "Taktmester", no: "Taktmester", pl: "Mistrz taktu", cs: "Strážce taktu", uk: "Майстер ритму", ur: "تال کا استاد", tr: "Ritim Ustası", ar: "سيد الإيقاع", sv: "Taktmästare", el: "Κύριος του χρόνου", fi: "Tahdinpitäjä", pt: "Mestre do compasso", ja: "拍の番人", ko: "박자 지킴이", hu: "Ütemtartó"
  },
  "title-voice": {
    de: "Stimmkünstler", en: "Vocalist", fr: "Artiste vocal", es: "Artista vocal",
    it: "Artista vocale",
    nl: "Stemkunstenaar", da: "Stemmekunstner", no: "Stemmekunstner", pl: "Wokalista", cs: "Umění hlasu", uk: "Майстер голосу", ur: "آواز کا فنکار", tr: "Ses Sanatçısı", ar: "فنان صوتي", sv: "Röstkonstnär", el: "Τέχνη της φωνής", fi: "Äänitaiteilija", pt: "Artista da voz", ja: "歌い手", ko: "목소리 예술가", hu: "Énekművész"
  },
  "title-player": {
    de: "Tasten-Kenner", en: "Key Player", fr: "Instrumentiste", es: "Intérprete",
    it: "Strumentista",
    nl: "Toetsenkenner", da: "Tangentkender", no: "Tangentkjenner", pl: "Instrumentalista", cs: "Znalost kláves", uk: "Виконавець", ur: "ساز نواز", tr: "İcracı", ar: "عازف ماهر", sv: "Tangentkännare", el: "Γνώση των πλήκτρων", fi: "Koskettimien tuntija", pt: "Conhecedor das teclas", ja: "鍵盤の弾き手", ko: "건반 전문가", hu: "Billentyűk ismerője"
  },
  "title-gold": {
    de: "Goldenes Ohr", en: "Golden Ear", fr: "Oreille d’or", es: "Oído de oro",
    it: "Orecchio d’oro",
    nl: "Gouden oor", da: "Gyldent øre", no: "Gyllent øre", pl: "Złote ucho", cs: "Zlaté ucho", uk: "Золотий слух", ur: "سنہری کان", tr: "Altın Kulak", ar: "الأذن الذهبية", sv: "Guldöra", el: "Χρυσό αυτί", fi: "Kultakorva", pt: "Ouvido de ouro", ja: "黄金の耳", ko: "황금 귀", hu: "Arany fül"
  },
  "title-allrounder": {
    de: "Allrounder", en: "All-Rounder", fr: "Polyvalent", es: "Todoterreno",
    it: "Polivalente",
    nl: "Allrounder", da: "Allrounder", no: "Allrounder", pl: "Wszechstronny", cs: "Všestrannost", uk: "Універсал", ur: "آل راؤنڈر", tr: "Çok Yönlü", ar: "متعدد المواهب", sv: "Allroundare", el: "Πολυτάλαντο αυτί", fi: "Yleisosaaja", pt: "Versatilidade", ja: "オールラウンダー", ko: "만능 재주꾼", hu: "Sokoldalú"
  },
  "title-master": {
    de: "Meisterschüler", en: "Honors Ear", fr: "Lauréat", es: "Estudiante distinguido",
    it: "Allievo modello",
    nl: "Meesterleerling", da: "Mesterelev", no: "Mesterelev", pl: "Prymus", cs: "Mistrovská třída", uk: "Відмінник", ur: "ممتاز طالب علم", tr: "Onur Öğrencisi", ar: "طالب متفوق", sv: "Mästarelev", el: "Αυτί με άριστα", fi: "Mestarioppilas", pt: "Ouvido de honra", ja: "優等生の耳", ko: "우등생", hu: "Mesternövendék"
  },
  "title-kapellmeister": {
    de: "Kapellmeister", en: "Maestro", fr: "Chef d’orchestre", es: "Maestro",
    it: "Maestro",
    nl: "Kapelmeester", da: "Kapelmester", no: "Kapellmester", pl: "Kapelmistrz", cs: "Maestro", uk: "Капельмейстер", ur: "مایسترو", tr: "Maestro", ar: "مايسترو", sv: "Kapellmästare", el: "Μαέστρος", fi: "Kapellimestari", pt: "Maestro", ja: "マエストロ", ko: "마에스트로", hu: "Karmester"
  },
  "title-steady": {
    de: "Dranbleiber", en: "Steady Learner", fr: "Persévérant", es: "Constante",
    it: "Costante",
    nl: "Doorzetter", da: "Udholdende", no: "Utholdende", pl: "Wytrwały", cs: "Vytrvalost", uk: "Наполегливий", ur: "مستقل مزاج", tr: "İstikrarlı", ar: "متعلم مثابر", sv: "Uthållig", el: "Σταθερή πορεία", fi: "Sinnikäs oppija", pt: "Persistente", ja: "こつこつ学ぶ人", ko: "꾸준한 노력가", hu: "Kitartó tanuló"
  },
  "title-grandmaster": {
    de: "Klang-Meister", en: "Master of Sound", fr: "Maître du son", es: "Maestro del sonido",
    it: "Maestro del suono",
    nl: "Klankmeester", da: "Klangmester", no: "Klangmester", pl: "Mistrz dźwięku", cs: "Mistrovství zvuku", uk: "Майстер звуку", ur: "صوت کا استاد", tr: "Ses Üstadı", ar: "أستاذ الصوت", sv: "Klangmästare", el: "Μαεστρία στον ήχο", fi: "Soinnin mestari", pt: "Mestre do som", ja: "響きのマスター", ko: "소리의 달인", hu: "Hangok mestere"
  }
};

const ACHIEVEMENTS_UI_I18N = {
  groupAll:      { de: "Alle", en: "All", fr: "Tout", es: "Todo", it: "Tutti", nl: "Alle", da: "Alle", no: "Alle", pl: "Wszystkie", cs: "Vše", uk: "Усі", ur: "سب", tr: "Tümü", ar: "الكل", sv: "Alla", el: "Όλα", fi: "Kaikki", pt: "Todas", ja: "すべて", ko: "모두", hu: "Mind" },
  groupExplore:  { de: "Entdecker", en: "Explorer", fr: "Découverte", es: "Exploración", it: "Scoperta", nl: "Ontdekker", da: "Udforsker", no: "Utforsker", pl: "Odkrywca", cs: "Průzkum", uk: "Відкриття", ur: "تلاش", tr: "Keşif", ar: "الاستكشاف", sv: "Upptäckare", el: "Εξερεύνηση", fi: "Tutkija", pt: "Explorador", ja: "探検家", ko: "탐험가", hu: "Felfedező" },
  groupMusic:    { de: "Gehör & Harmonie", en: "Ear & Harmony", fr: "Oreille & Harmonie", es: "Oído y armonía", it: "Orecchio e armonia", nl: "Gehoor & harmonie", da: "Øre & harmoni", no: "Øre & harmoni", pl: "Słuch i harmonia", cs: "Sluch a harmonie", uk: "Слух і гармонія", ur: "سماعت اور ہم آہنگی", tr: "Kulak ve Armoni", ar: "السمع والهارموني", sv: "Gehör och harmoni", el: "Ακοή και αρμονία", fi: "Sävelkorva ja harmonia", pt: "Ouvido e harmonia", ja: "耳とハーモニー", ko: "귀와 화성", hu: "Hallás és harmónia" },
  groupCraft:    { de: "Notation & Aktiv", en: "Notation & Active", fr: "Notation & Pratique", es: "Notación y práctica", it: "Notazione e pratica", nl: "Notatie & actief", da: "Notation & aktiv", no: "Notasjon & aktiv", pl: "Notacja i gra", cs: "Notace a aktivní hra", uk: "Нотація та гра", ur: "نوٹیشن اور عمل", tr: "Notasyon ve Uygulama", ar: "التدوين والعزف", sv: "Notation och aktivt", el: "Σημειογραφία και ενεργά", fi: "Nuotit ja oma soitto", pt: "Notação e prática ativa", ja: "楽譜と実技", ko: "기보와 연주", hu: "Kotta és játék" },
  groupExams:    { de: "Prüfungen", en: "Exams", fr: "Examens", es: "Exámenes", it: "Esami", nl: "Examens", da: "Prøver", no: "Prøver", pl: "Egzaminy", cs: "Zkoušky", uk: "Іспити", ur: "امتحانات", tr: "Sınavlar", ar: "الاختبارات", sv: "Prov", el: "Εξετάσεις", fi: "Kokeet", pt: "Provas", ja: "テスト", ko: "테스트", hu: "Vizsgák" },
  groupHabit:    { de: "Gewohnheit", en: "Habit", fr: "Habitude", es: "Hábito", it: "Abitudine", nl: "Gewoonte", da: "Vane", no: "Vane", pl: "Nawyk", cs: "Zvyk", uk: "Звичка", ur: "عادت", tr: "Alışkanlık", ar: "العادة", sv: "Vana", el: "Συνήθεια", fi: "Tottumus", pt: "Hábito", ja: "習慣", ko: "습관", hu: "Szokás" },
  statusAll:     { de: "Alle", en: "All", fr: "Tous", es: "Todos", it: "Tutti", nl: "Alle", da: "Alle", no: "Alle", pl: "Wszystkie", cs: "Vše", uk: "Усі", ur: "سب", tr: "Tümü", ar: "الكل", sv: "Alla", el: "Όλα", fi: "Kaikki", pt: "Todas", ja: "すべて", ko: "모두", hu: "Mind" },
  statusOpen:    { de: "Offen", en: "Open", fr: "En cours", es: "Pendientes", it: "Da sbloccare", nl: "Open", da: "Åbn", no: "Åpne", pl: "Do zdobycia", cs: "Čeká", uk: "Відкриті", ur: "باقی", tr: "Açık", ar: "المتبقية", sv: "Öppet", el: "Ανοιχτά", fi: "Avoinna", pt: "Em aberto", ja: "未達成", ko: "남은 것", hu: "Nyitott" },
  statusUnlocked:{ de: "Erreicht", en: "Unlocked", fr: "Obtenus", es: "Logrados", it: "Ottenuti", nl: "Behaald", da: "Opnået", no: "Oppnådd", pl: "Zdobyte", cs: "Získáno", uk: "Отримані", ur: "حاصل شدہ", tr: "Kazanılan", ar: "المكتملة", sv: "Uppnådd", el: "Κατακτήθηκε", fi: "Saavutettu", pt: "Alcançadas", ja: "達成", ko: "달성", hu: "Elérve" },
  nextUpHeading: { de: "Kurz vor dem Ziel", en: "Almost there", fr: "Presque atteint", es: "Casi logrado", it: "Quasi raggiunto", nl: "Bijna daar", da: "Næsten i mål", no: "Nesten i mål", pl: "Już blisko", cs: "Těsně před cílem", uk: "Майже біля мети", ur: "منزل کے قریب", tr: "Hedefe Çok Yakın", ar: "على وشك الإنجاز", sv: "Nära målet", el: "Λίγο πριν τον στόχο", fi: "Melkein perillä", pt: "Quase lá", ja: "もう少し", ko: "거의 다 왔어요", hu: "Kis híján megvan" },
  emptyFilter:   { de: "In dieser Ansicht gibt es gerade keine Einträge.", en: "No milestones match this filter right now.", fr: "Aucun jalon dans cette vue pour le moment.", es: "No hay logros en esta vista por ahora.", it: "Nessun traguardo in questa vista al momento.", nl: "Er zijn momenteel geen mijlpalen die aan dit filter voldoen.", da: "Ingen milepæle passer dette filter præcis nu.", no: "Ingen milepæler passer dette filteret akkurat nå.", pl: "Brak osiągnięć w tym widoku.", cs: "V tomto zobrazení teď nejsou žádné položky.", uk: "У цьому фільтрі наразі немає досягнень.", ur: "اس منظر میں ابھی کوئی سنگِ میل نہیں۔", tr: "Bu görünümde şu an dönüm noktası yok.", ar: "لا توجد إنجازات في هذا العرض حالياً.", sv: "Det finns inga milstolpar i den här vyn just nu.", el: "Αυτή τη στιγμή κανένα ορόσημο δεν ταιριάζει στο φίλτρο.", fi: "Mikään saavutus ei vastaa tätä suodatinta juuri nyt.", pt: "Nenhuma conquista corresponde a este filtro agora.", ja: "今、この条件に合う実績はありません。", ko: "지금 이 화면에는 항목이 없어요.", hu: "Ebben a nézetben most nincs bejegyzés." },
  toastPrefix:   { de: "Meilenstein:", en: "Milestone:", fr: "Jalon :", es: "Logro:", it: "Traguardo:", nl: "Mijlpaal:", da: "Milepæl:", no: "Milepæl:", pl: "Osiągnięcie:", cs: "Milník:", uk: "Досягнення:", ur: "سنگِ میل:", tr: "Dönüm noktası:", ar: "إنجاز:", sv: "Milstolpe:", el: "Ορόσημο:", fi: "Saavutus:", pt: "Conquista:", ja: "実績：", ko: "이정표:", hu: "Mérföldkő:" },
  toastMore:     { de: "(+{n} weitere)", en: "(+{n} more)", fr: "(+{n} autres)", es: "(+{n} más)", it: "(+{n} altri)", nl: "(+{n} meer)", da: "(+{n} flere)", no: "(+{n} flere)", pl: "(+{n} więcej)", cs: "(+{n} další)", uk: "(ще +{n})", ur: "(+{n} مزید)", tr: "(+{n} daha)", ar: "(+{n} أخرى)", sv: "(+{n} till)", el: "(+{n} ακόμη)", fi: "(+{n} lisää)", pt: "(mais {n})", ja: "（ほか{n}件）", ko: "(그 밖에 {n}개)", hu: "(+ még {n})" },
  bonusToast:    { de: "Bonus-Theme freigeschaltet:", en: "Bonus theme unlocked:", fr: "Thème bonus débloqué :", es: "Tema extra desbloqueado:", it: "Tema bonus sbloccato:", nl: "Bonusthema vrijgespeeld:", da: "Bonustema låst op:", no: "Bonustema låst opp:", pl: "Odblokowano motyw bonusowy:", cs: "Bonusový motiv odemčen:", uk: "Відкрито бонусну тему:", ur: "بونس تھیم کھل گئی:", tr: "Bonus tema açıldı:", ar: "تم فتح سمة إضافية:", sv: "Bonustema upplåst:", el: "Ξεκλειδώθηκε πρόσθετο θέμα:", fi: "Bonusteema avattu:", pt: "Tema bônus desbloqueado:", ja: "ボーナステーマを獲得：", ko: "보너스 테마가 열렸어요:", hu: "Bónusztéma feloldva:" },
  bonusHeading:  { de: "Freischaltbare Bonus-Themes", en: "Unlockable Bonus Themes", fr: "Thèmes bonus à débloquer", es: "Temas extra desbloqueables", it: "Temi bonus sbloccabili", nl: "Vrij te spelen bonusthema's", da: "Bonustemaer som kan låses op", no: "Bonustemaer som kan låses opp", pl: "Bonusowe motywy do odblokowania", cs: "Bonusové motivy k odemčení", uk: "Бонусні теми за досягнення", ur: "کھولنے کے قابل بونس تھیمز", tr: "Açılabilir Bonus Temalar", ar: "سمات إضافية قابلة للفتح", sv: "Bonusteman att låsa upp", el: "Πρόσθετα θέματα που ξεκλειδώνουν", fi: "Avattavat bonusteemat", pt: "Temas bônus para desbloquear", ja: "獲得できるボーナステーマ", ko: "열 수 있는 보너스 테마", hu: "Feloldható bónusztémák" },
  lockAt:        { de: "Ab {n} Meilensteinen", en: "At {n} milestones", fr: "Dès {n} jalons", es: "Con {n} logros", it: "Con {n} traguardi", nl: "Vanaf {n} mijlpalen", da: "Fra {n} milepæle", no: "Fra {n} milepæler", pl: "Od {n} osiągnięć", cs: "Od {n} milníků", uk: "Від {n} досягнень", ur: "{n} سنگِ میل پر", tr: "{n} dönüm noktasından itibaren", ar: "عند {n} إنجازات", sv: "Från {n} milstolpar", el: "Από {n} ορόσημα", fi: "{n} saavutuksesta alkaen", pt: "A partir de {n} conquistas", ja: "実績{n}個で獲得", ko: "이정표 {n}개부터", hu: "{n} mérföldkőtől" },
  lockAtProduction: { de: "{done}/{n} Produktions-Meilensteine", en: "{done}/{n} production milestones", fr: "{done}/{n} jalons de production", es: "{done}/{n} logros de producción", it: "{done}/{n} traguardi di produzione", nl: "{done}/{n} productiemijlpalen", da: "{done}/{n} produktionsmilepæle", no: "{done}/{n} produksjonsmilepæler", pl: "{done}/{n} osiągnięcia z produkcji", cs: "{done}/{n} milníky z produkce", uk: "{done}/{n} досягнення з продакшну", ur: "پروڈکشن کے {done}/{n} سنگِ میل", tr: "{done}/{n} prodüksiyon dönüm noktası", ar: "{done}/{n} من إنجازات الإنتاج الصوتي", sv: "{done}/{n} produktionsmilstolpar", el: "{done}/{n} ορόσημα παραγωγής", fi: "{done}/{n} tuotantosaavutusta", pt: "{done}/{n} conquistas de produção", ja: "音楽制作の実績 {done}/{n}", ko: "프로덕션 이정표 {done}/{n}", hu: "{done}/{n} produkciós mérföldkő" },
  lockNeedMore:  { de: "Noch {n} Meilensteine bis zu diesem Bonus-Theme.", en: "{n} more milestones to unlock this bonus theme.", fr: "Encore {n} jalons pour débloquer ce thème bonus.", es: "Faltan {n} logros para desbloquear este tema.", it: "Mancano {n} traguardi per sbloccare questo tema.", nl: "Nog {n} mijlpalen tot dit bonusthema.", da: "{n} milepæle igen til dette bonustema.", no: "{n} milepæler igjen til dette bonustemaet.", pl: "Jeszcze {n} osiągnięć do odblokowania tego motywu.", cs: "K tomuto bonusovému motivu zbývá milníků: {n}.", uk: "Ще {n} досягнень до відкриття цієї теми.", ur: "اس بونس تھیم کے لیے مزید {n} سنگِ میل درکار ہیں۔", tr: "Bu bonus tema için {n} dönüm noktası daha gerekli.", ar: "يتبقى {n} إنجازات لفتح هذه السمة الإضافية.", sv: "{n} milstolpar till för att låsa upp det här bonustemat.", el: "Ορόσημα που λείπουν για αυτό το πρόσθετο θέμα: {n}.", fi: "Saavutuksia vielä jäljellä tähän bonusteemaan: {n}.", pt: "Faltam {n} conquistas para este tema bônus.", ja: "このボーナステーマまで、あと{n}個の実績です。", ko: "이 보너스 테마까지 이정표 {n}개 남았어요.", hu: "Még {n} mérföldkő ehhez a bónusztémához." },
  lockNeedMoreProduction: { de: "Dieses Theme gibt es für Meilensteine in der Produktion. Es fehlen noch: {n}.", en: "This theme is earned with production milestones. Still to go: {n}.", fr: "Ce thème s’obtient avec des jalons de production. Il en manque encore : {n}.", es: "Este tema se consigue con logros de producción. Aún faltan: {n}.", it: "Questo tema si ottiene con i traguardi di produzione. Ne mancano ancora: {n}.", nl: "Dit thema verdien je met productiemijlpalen. Nog te gaan: {n}.", da: "Dette tema får du for milepæle i produktion. Der mangler stadig: {n}.", no: "Dette temaet får du for milepæler i produksjon. Det mangler fortsatt: {n}.", pl: "Ten motyw zdobywa się za osiągnięcia z produkcji. Brakuje jeszcze: {n}.", cs: "Tento motiv se získává za milníky z produkce. Ještě chybí: {n}.", uk: "Цю тему дають за досягнення з продакшну. Ще бракує: {n}.", ur: "یہ تھیم پروڈکشن کے سنگِ میل سے ملتی ہے۔ ابھی باقی: {n}۔", tr: "Bu tema prodüksiyon dönüm noktalarıyla kazanılır. Kalan: {n}.", ar: "تحصل على هذه السمة بإنجازات الإنتاج الصوتي. المتبقي: {n}.", sv: "Det här temat får du för milstolpar i produktion. Det återstår: {n}.", el: "Αυτό το θέμα κερδίζεται με ορόσημα παραγωγής. Απομένουν: {n}.", fi: "Tämän teeman saa tuotannon saavutuksilla. Vielä puuttuu: {n}.", pt: "Este tema vem com conquistas de produção. Ainda faltam: {n}.", ja: "このテーマは音楽制作の実績で獲得できます。あと{n}個です。", ko: "이 테마는 프로덕션 이정표로 얻을 수 있어요. 남은 이정표: {n}개.", hu: "Ez a téma produkciós mérföldkövekért jár. Még hiányzik: {n}." },
  unlockedWord:  { de: "Freigeschaltet", en: "Unlocked", fr: "Débloqué", es: "Desbloqueado", it: "Sbloccato", nl: "Vrijgespeeld", da: "Låst op", no: "Låst opp", pl: "Odblokowano", cs: "Odemčeno", uk: "Відкрито", ur: "کھل گیا", tr: "Açıldı", ar: "مفتوحة", sv: "Upplåst", el: "Ξεκλειδώθηκε", fi: "Avattu", pt: "Desbloqueado", ja: "獲得済み", ko: "열림", hu: "Feloldva" },
  titleLabel:    { de: "Freigeschalteter Profil-Titel", en: "Unlocked Profile Title", fr: "Titre de profil débloqué", es: "Título de perfil desbloqueado", it: "Titolo profilo sbloccato", nl: "Vrijgespeelde profieltitel", da: "Oplåst profiltitel", no: "Opplåst profiltittel", pl: "Odblokowany tytuł profilu", cs: "Odemčený titul profilu", uk: "Відкрите звання профілю", ur: "کھلا ہوا پروفائل لقب", tr: "Açılan Profil Unvanı", ar: "لقب الملف الشخصي المفتوح", sv: "Upplåst profiltitel", el: "Τίτλος προφίλ που ξεκλειδώθηκε", fi: "Avattu profiilititteli", pt: "Título de perfil desbloqueado", ja: "獲得した称号", ko: "열린 프로필 칭호", hu: "Feloldott profilcím" },
  hiddenNote:    { de: "Meilensteine & Benachrichtigungen sind ausgeblendet. Du kannst sie jederzeit wieder einschalten.", en: "Milestones & notifications are hidden. You can turn them back on anytime.", fr: "Les jalons et notifications sont masqués. Tu peux les réactiver à tout moment.", es: "Los logros y avisos están ocultos. Puedes volver a activarlos cuando quieras.", it: "Traguardi e avvisi sono nascosti. Puoi riattivarli in qualsiasi momento.", nl: "Mijlpalen en meldingen zijn verborgen. Je kunt ze altijd weer inschakelen.", da: "Milepæle og beskeder er skjult. Du kan altid slå dem til igen.", no: "Milepæler og varsler er skjult. Du kan slå dem på igjen når som helst.", pl: "Osiągnięcia i powiadomienia są ukryte. Możesz je włączyć ponownie w każdej chwili.", cs: "Milníky a oznámení jsou skryté. Kdykoli je můžeš znovu zapnout.", uk: "Досягнення та сповіщення приховано. Їх можна ввімкнути знову будь-коли.", ur: "سنگِ میل اور اطلاعات چھپائی گئی ہیں۔ آپ انہیں کسی بھی وقت دوبارہ آن کر سکتے ہیں۔", tr: "Dönüm noktaları ve bildirimler gizlendi. İstediğin zaman tekrar açabilirsin.", ar: "تم إخفاء الإنجازات والإشعارات. يمكنك إعادة تفعيلها في أي وقت.", sv: "Milstolpar och meddelanden är dolda. Du kan slå på dem igen när som helst.", el: "Τα ορόσημα και οι ειδοποιήσεις είναι κρυμμένα. Μπορείς να τα εμφανίσεις ξανά όποτε θέλεις.", fi: "Saavutukset ja ilmoitukset on piilotettu. Voit ottaa ne takaisin käyttöön milloin tahansa.", pt: "As conquistas e os avisos estão ocultos. Você pode ativá-los de novo quando quiser.", ja: "実績とお知らせは非表示になっています。いつでも元に戻せます。", ko: "이정표와 알림이 숨겨져 있어요. 언제든 다시 켤 수 있어요.", hu: "A mérföldkövek és az értesítések el vannak rejtve. Bármikor visszakapcsolhatod őket." },
  nextThemeSub: { de: "Noch {n} Meilensteine bis zum nächsten Bonus-Theme", en: "{n} more milestones to the next bonus theme", fr: "Encore {n} jalons avant le prochain thème bonus", es: "Faltan {n} logros para el próximo tema extra", it: "Ancora {n} traguardi al prossimo tema bonus", nl: "Nog {n} mijlpalen tot het volgende bonusthema", da: "{n} milepæle igen til næste bonustema", no: "{n} milepæler igjen til neste bonustema", pl: "Jeszcze {n} osiągnięć do następnego motywu bonusowego", cs: "Do dalšího bonusového motivu zbývá milníků: {n}", uk: "Ще {n} досягнень до наступної бонусної теми", ur: "اگلی بونس تھیم تک مزید {n} سنگِ میل", tr: "Sonraki bonus temaya {n} dönüm noktası kaldı", ar: "بقي {n} إنجازات حتى السمة الإضافية التالية", sv: "{n} milstolpar till nästa bonustema", el: "Ορόσημα έως το επόμενο πρόσθετο θέμα: {n}", fi: "Saavutuksia seuraavaan bonusteemaan: {n}", pt: "Faltam {n} conquistas para o próximo tema bônus", ja: "次のボーナステーマまで、あと{n}個の実績", ko: "다음 보너스 테마까지 이정표 {n}개", hu: "Még {n} mérföldkő a következő bónusztémáig" },
  allThemesTitle: { de: "Alle Bonus-Themes freigeschaltet", en: "All bonus themes unlocked", fr: "Tous les thèmes bonus débloqués", es: "Todos los temas extra desbloqueados", it: "Tutti i temi bonus sbloccati", nl: "Alle bonusthema's vrijgespeeld", da: "Alle bonustemaer er låst op", no: "Alle bonustemaer er låst opp", pl: "Wszystkie motywy bonusowe odblokowane", cs: "Všechny bonusové motivy odemčené", uk: "Усі бонусні теми відкрито", ur: "تمام بونس تھیمز کھل گئیں", tr: "Tüm bonus temaların kilidi açıldı", ar: "تم فتح جميع السمات الإضافية", sv: "Alla bonusteman upplåsta", el: "Όλα τα πρόσθετα θέματα ξεκλειδώθηκαν", fi: "Kaikki bonusteemat avattu", pt: "Todos os temas bônus desbloqueados", ja: "ボーナステーマをすべて獲得しました", ko: "보너스 테마가 모두 열렸어요", hu: "Minden bónusztéma feloldva" },
  expandSummary: { de: "Sammlung anzeigen ({unlocked} / {total})", en: "Show collection ({unlocked} / {total})", fr: "Afficher la collection ({unlocked} / {total})", es: "Mostrar colección ({unlocked} / {total})", it: "Mostra raccolta ({unlocked} / {total})", nl: "Verzameling tonen ({unlocked} / {total})", da: "Vis samling ({unlocked} / {total})", no: "Vis samling ({unlocked} / {total})", pl: "Pokaż kolekcję ({unlocked} / {total})", cs: "Zobrazit sbírku ({unlocked} / {total})", uk: "Показати колекцію ({unlocked} / {total})", ur: "مجموعہ دیکھیں ({unlocked} / {total})", tr: "Koleksiyonu göster ({unlocked} / {total})", ar: "عرض المجموعة ({unlocked} / {total})", sv: "Visa samlingen ({unlocked} / {total})", el: "Εμφάνιση συλλογής ({unlocked} / {total})", fi: "Näytä kokoelma ({unlocked} / {total})", pt: "Mostrar coleção ({unlocked} / {total})", ja: "コレクションを表示（{unlocked} / {total}）", ko: "모음 보기 ({unlocked} / {total})", hu: "Gyűjtemény megjelenítése ({unlocked} / {total})" },
  themeConcert:  { de: "Konzertsaal", en: "Concert Hall", fr: "Salle de concert", es: "Sala de conciertos", it: "Sala da concerto", nl: "Concertzaal", da: "Koncertsal", no: "Konsertsal", pl: "Sala koncertowa", cs: "Koncertní sál", uk: "Концертний зал", ur: "کنسرٹ ہال", tr: "Konser Salonu", ar: "قاعة الحفلات", sv: "Konsertsal", el: "Αίθουσα συναυλιών", fi: "Konserttisali", pt: "Sala de concerto", ja: "コンサートホール", ko: "콘서트홀", hu: "Koncertterem" },
  themeMidnight: { de: "Mitternachts-Jazz", en: "Midnight Jazz", fr: "Jazz de minuit", es: "Jazz de medianoche", it: "Jazz di mezzanotte", nl: "Middernacht-jazz", da: "Midnatsjazz", no: "Midnattsjazz", pl: "Północny jazz", cs: "Půlnoční jazz", uk: "Опівнічний джаз", ur: "آدھی رات جاز", tr: "Gece Yarısı Cazı", ar: "جاز منتصف الليل", sv: "Midnattsjazz", el: "Τζαζ τα μεσάνυχτα", fi: "Keskiyön jazz", pt: "Jazz da meia-noite", ja: "真夜中のジャズ", ko: "미드나이트 재즈", hu: "Éjféli jazz" },
  themeStudio:   { de: "Analog-Studio", en: "Analog Studio", fr: "Studio analogique", es: "Estudio analógico", it: "Studio analogico", nl: "Analoge studio", da: "Analogt studio", no: "Analogt studio", pl: "Studio analogowe", cs: "Analogové studio", uk: "Аналогова студія", ur: "اینالاگ اسٹوڈیو", tr: "Analog Stüdyo", ar: "الاستوديو التناظري", sv: "Analog studio", el: "Αναλογικό στούντιο", fi: "Analogistudio", pt: "Estúdio analógico", ja: "アナログスタジオ", ko: "아날로그 스튜디오", hu: "Analóg stúdió" },
  themeCosmos:   { de: "Klangkosmos", en: "Sound Cosmos", fr: "Cosmos sonore", es: "Cosmos sonoro", it: "Cosmo sonoro", nl: "Klankkosmos", da: "Klangkosmos", no: "Klangkosmos", pl: "Kosmos dźwięku", cs: "Zvukový kosmos", uk: "Звуковий космос", ur: "صوتی کائنات", tr: "Ses Kozmosu", ar: "كون الصوت", sv: "Klangkosmos", el: "Κόσμος των ήχων", fi: "Sointien kosmos", pt: "Cosmos sonoro", ja: "音の宇宙", ko: "소리의 우주", hu: "Hangkozmosz" },
  unlockTitle:   { de: "Neues Bonus-Theme!", en: "New bonus theme!", fr: "Nouveau thème bonus !", es: "¡Nuevo tema extra!", it: "Nuovo tema bonus!", nl: "Nieuw bonusthema!", da: "Nyt bonustema!", no: "Nytt bonustema!", pl: "Nowy motyw bonusowy!", cs: "Nový bonusový motiv!", uk: "Нова бонусна тема!", ur: "نئی بونس تھیم!", tr: "Yeni bonus tema!", ar: "سمة إضافية جديدة!", sv: "Nytt bonustema!", el: "Νέο πρόσθετο θέμα!", fi: "Uusi bonusteema!", pt: "Novo tema bônus!", ja: "新しいボーナステーマ！", ko: "새로운 보너스 테마!", hu: "Új bónusztéma!" },
  unlockEarned:  { de: "Verdient mit {n} Meilensteinen", en: "Earned with {n} milestones", fr: "Obtenu avec {n} jalons", es: "Conseguido con {n} logros", it: "Ottenuto con {n} traguardi", nl: "Verdiend met {n} mijlpalen", da: "Fortjent med {n} milepæle", no: "Fortjent med {n} milepæler", pl: "Zdobyte za {n} osiągnięć", cs: "Získáno za {n} milníků", uk: "Отримано за {n} досягнень", ur: "{n} سنگِ میل سے حاصل کی", tr: "{n} dönüm noktasıyla kazanıldı", ar: "حصلت عليها بـ {n} إنجازات", sv: "Förtjänat med {n} milstolpar", el: "Το κέρδισες με {n} ορόσημα", fi: "Ansaittu {n} saavutuksella", pt: "Conquistado com {n} conquistas", ja: "実績{n}個で獲得しました", ko: "이정표 {n}개로 얻었어요", hu: "{n} mérföldkővel megszerezve" },
  unlockEarnedProduction: { de: "Verdient mit {n} Produktions-Meilensteinen", en: "Earned with {n} production milestones", fr: "Obtenu avec {n} jalons de production", es: "Conseguido con {n} logros de producción", it: "Ottenuto con {n} traguardi di produzione", nl: "Verdiend met {n} productiemijlpalen", da: "Fortjent med {n} produktionsmilepæle", no: "Fortjent med {n} produksjonsmilepæler", pl: "Zdobyte za {n} osiągnięcia z produkcji", cs: "Získáno za {n} milníky z produkce", uk: "Отримано за {n} досягнення з продакшну", ur: "پروڈکشن کے {n} سنگِ میل سے حاصل کی", tr: "{n} prodüksiyon dönüm noktasıyla kazanıldı", ar: "حصلت عليها بـ {n} من إنجازات الإنتاج الصوتي", sv: "Förtjänat med {n} produktionsmilstolpar", el: "Το κέρδισες με {n} ορόσημα παραγωγής", fi: "Ansaittu {n} tuotantosaavutuksella", pt: "Conquistado com {n} conquistas de produção", ja: "音楽制作の実績{n}個で獲得しました", ko: "프로덕션 이정표 {n}개로 얻었어요", hu: "{n} produkciós mérföldkővel megszerezve" },
  unlockApply:   { de: "Jetzt aktivieren", en: "Use it now", fr: "L’activer maintenant", es: "Activarlo ahora", it: "Attivalo ora", nl: "Nu activeren", da: "Aktiver nu", no: "Aktiver nå", pl: "Włącz teraz", cs: "Aktivovat teď", uk: "Увімкнути зараз", ur: "ابھی لگائیں", tr: "Şimdi kullan", ar: "استخدمها الآن", sv: "Aktivera nu", el: "Ενεργοποίηση τώρα", fi: "Ota käyttöön nyt", pt: "Usar agora", ja: "今すぐ使う", ko: "지금 쓰기", hu: "Bekapcsolom most" },
  unlockLater:   { de: "Später", en: "Later", fr: "Plus tard", es: "Más tarde", it: "Più tardi", nl: "Later", da: "Senere", no: "Senere", pl: "Później", cs: "Později", uk: "Пізніше", ur: "بعد میں", tr: "Sonra", ar: "لاحقًا", sv: "Senare", el: "Αργότερα", fi: "Myöhemmin", pt: "Depois", ja: "あとで", ko: "나중에", hu: "Később" },
  taglineConcert: { de: "Schwerer Samt, warmes Rampenlicht und der Moment, in dem sich der Vorhang öffnet.", en: "Heavy velvet, warm stage lights and the moment the curtain opens.", fr: "Velours épais, lumière chaude de la scène et l’instant où le rideau s’ouvre.", es: "Terciopelo pesado, luces cálidas de escenario y el momento en que se abre el telón.", it: "Velluto pesante, calde luci di scena e il momento in cui si apre il sipario.", nl: "Zwaar fluweel, warm toneellicht en het moment waarop het doek opengaat.", da: "Tungt fløjl, varmt scenelys og øjeblikket, hvor tæppet går op.", no: "Tung fløyel, varmt scenelys og øyeblikket når teppet går opp.", pl: "Ciężki aksamit, ciepłe światła sceny i chwila, w której kurtyna się otwiera.", cs: "Těžký samet, teplá světla jeviště a okamžik, kdy se otevře opona.", uk: "Важкий оксамит, тепле світло сцени й мить, коли відкривається завіса.", ur: "بھاری مخمل، اسٹیج کی گرم روشنیاں اور وہ لمحہ جب پردہ کھلتا ہے۔", tr: "Ağır kadife, sıcak sahne ışıkları ve perdenin açıldığı an.", ar: "مخمل ثقيل وأضواء مسرح دافئة واللحظة التي يُفتح فيها الستار.", sv: "Tung sammet, varmt scenljus och ögonblicket då ridån går upp.", el: "Βαρύ βελούδο, ζεστά φώτα σκηνής και η στιγμή που ανοίγει η αυλαία.", fi: "Raskasta samettia, lämpimiä näyttämövaloja ja hetki, jolloin esirippu avautuu.", pt: "Veludo pesado, luzes quentes de palco e o momento em que a cortina se abre.", ja: "重厚なベルベット、あたたかな舞台の光、そして幕が開く瞬間。", ko: "묵직한 벨벳, 따뜻한 무대 조명, 그리고 막이 열리는 순간.", hu: "Nehéz bársony, meleg színpadi fények és a pillanat, amikor szétnyílik a függöny." },
  taglineMidnight: { de: "Neonlicht, Ziegelwand und Bernstein-Spots: Willkommen im Club nach Mitternacht.", en: "Neon lights, brick walls and amber spotlights: welcome to the club after midnight.", fr: "Néons, mur de briques et projecteurs ambrés : bienvenue au club après minuit.", es: "Neón, pared de ladrillo y focos ámbar: bienvenido al club después de medianoche.", it: "Neon, muro di mattoni e luci ambrate: benvenuto nel club dopo mezzanotte.", nl: "Neonlicht, bakstenen muren en amberkleurige spots: welkom in de club na middernacht.", da: "Neonlys, murstensvægge og ravfarvede spotter: velkommen til klubben efter midnat.", no: "Neonlys, mursteinsvegger og ravfargede spotter: velkommen til klubben etter midnatt.", pl: "Neony, ceglana ściana i bursztynowe reflektory: witaj w klubie po północy.", cs: "Neonové světlo, cihlová zeď a jantarové reflektory: vítej v klubu po půlnoci.", uk: "Неон, цегляна стіна й бурштинові прожектори: ласкаво просимо до клубу після опівночі.", ur: "نیون روشنیاں، اینٹوں کی دیوار اور کہربائی اسپاٹ لائٹس: آدھی رات کے بعد کلب میں خوش آمدید۔", tr: "Neon ışıklar, tuğla duvar ve kehribar spotlar: gece yarısından sonra kulübe hoş geldin.", ar: "أضواء نيون وجدار من الطوب وأضواء كهرمانية: مرحبًا بك في النادي بعد منتصف الليل.", sv: "Neonljus, tegelväggar och bärnstensfärgade spotlights: välkommen till klubben efter midnatt.", el: "Φώτα νέον, τοίχοι από τούβλο και κεχριμπαρένιοι προβολείς: καλώς ήρθες στο κλαμπ μετά τα μεσάνυχτα.", fi: "Neonvaloja, tiiliseiniä ja meripihkanvärisiä kohdevaloja: tervetuloa klubille keskiyön jälkeen.", pt: "Luzes neon, paredes de tijolo e refletores âmbar: boas-vindas ao clube depois da meia-noite.", ja: "ネオンの光、れんがの壁、琥珀色のスポットライト。真夜中を過ぎたクラブへようこそ。", ko: "네온 불빛, 벽돌 벽, 호박색 조명. 자정이 지난 클럽에 온 것을 환영해요.", hu: "Neonfény, téglafal és borostyánszínű reflektorok: üdvözöl a klub éjfél után." },
  taglineStudio:   { de: "Gebürstetes Metall, weiches Licht und ein Regler, der mit sattem Klick einrastet.", en: "Brushed metal, soft light and a dial that locks in with a solid click.", fr: "Métal brossé, lumière douce et un bouton rotatif qui s’enclenche d’un clic franc.", es: "Metal cepillado, luz suave y un mando giratorio que encaja con un clic firme.", it: "Metallo spazzolato, luce morbida e una manopola che si ferma con uno scatto deciso.", nl: "Geborsteld metaal, zacht licht en een draaiknop die met een stevige klik vastklikt.", da: "Børstet metal, blødt lys og en drejeknap, der falder i hak med et solidt klik.", no: "Børstet metall, mykt lys og en dreieknott som faller på plass med et solid klikk.", pl: "Szczotkowany metal, miękkie światło i pokrętło, które wskakuje na miejsce z solidnym kliknięciem.", cs: "Kartáčovaný kov, měkké světlo a otočný ovladač, který zapadne se sytým cvaknutím.", uk: "Матований щіткою метал, м’яке світло й регулятор, що стає на місце із соковитим клацанням.", ur: "برش کی ہوئی دھات، نرم روشنی اور ایک گھومنے والا ناب جو بھرپور کلک کے ساتھ اپنی جگہ بیٹھ جاتا ہے۔", tr: "Fırçalanmış metal, yumuşak ışık ve tok bir tıkla yerine oturan bir düğme.", ar: "معدن مصقول بالفرشاة وضوء ناعم ومقبض دوّار يستقر في مكانه بنقرة واضحة.", sv: "Borstad metall, mjukt ljus och en ratt som hakar i med ett rejält klick.", el: "Βουρτσισμένο μέταλλο, απαλό φως και ένας περιστροφικός διακόπτης που κουμπώνει με ένα γερό κλικ.", fi: "Harjattua metallia, pehmeää valoa ja säädin, joka loksahtaa paikalleen napakasti.", pt: "Metal escovado, luz suave e um botão giratório que encaixa com um clique firme.", ja: "ヘアライン仕上げの金属、やわらかな光、そしてカチッと心地よく止まるつまみ。", ko: "결이 살아 있는 금속, 부드러운 빛, 그리고 묵직하게 딸깍 맞물리는 노브.", hu: "Szálcsiszolt fém, lágy fény és egy forgatógomb, amely telt kattanással ugrik a helyére." },
  taglineCosmos:   { de: "Tiefes Sternen-Indigo, tanzendes Polarlicht und Sphärenharmonie unter dem Nachthimmel.", en: "Deep starlight indigo, drifting aurora light and harmony of the spheres beneath the night sky.", fr: "Indigo étoilé, aurores boréales mouvantes et harmonie des sphères sous le ciel nocturne.", es: "Índigo estrellado, auroras boreales y armonía de las esferas bajo el cielo nocturno.", it: "Indaco stellato, aurore boreali e armonia delle sfere sotto il cielo notturno.", nl: "Diep sterrenindigo, zwevend poollicht en harmonie der sferen onder de nachthemel.", da: "Dyb stjerneindigo, dansende nordlys og sfærernes harmoni under nattehimlen.", no: "Dyp stjerneindigo, dansende nordlys og sfærenes harmoni under nattehimmelen.", pl: "Głęboki gwiezdny indygo, zorza polarna i harmonia sfer pod nocnym niebem.", cs: "Hluboké hvězdné indigo, tančící polární záře a harmonie sfér pod noční oblohou.", uk: "Глибоке зоряне індиго, полярне сяйво й гармонія сфер під нічним небом.", ur: "گہرا ستاروں بھرا نیلا آسمان، قطبی روشنی اور رات کے تلے کائناتی ہم آہنگی۔", tr: "Derin yıldız çividi, süzülen kuzey ışıkları ve gece göğü altında kürelerin armonisi.", ar: "نيليّ النجوم العميق وشفق قطبي متماوج وتناغم الأفلاك تحت سماء الليل.", sv: "Djup stjärnljusindigo, drivande norrsken och sfärernas harmoni under natthimlen.", el: "Βαθύ αστρικό ινδικό, σέλας που ταξιδεύει και αρμονία των σφαιρών κάτω από τον νυχτερινό ουρανό.", fi: "Syvää tähti-indigoa, vaeltavia revontulia ja sfäärien harmoniaa yötaivaan alla.", pt: "Índigo profundo de estrelas, aurora em movimento e a harmonia das esferas sob o céu da noite.", ja: "深い星明かりの藍、ゆらめくオーロラ、夜空に響く天球の調べ。", ko: "깊은 별빛 남색, 춤추는 오로라, 밤하늘 아래 천체의 화음.", hu: "Mély csillagindigó, táncoló sarki fény és a szférák zenéje az éjszakai égbolt alatt." }
};
