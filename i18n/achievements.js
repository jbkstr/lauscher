/**
 * Lauscher • Ko-lokalisierte Texte für Meilensteine, Musiker-Titel & Bonus-Themes (alle 10 Sprachen inkl. ar)
 * 100 % lokal, ohne Punktedruck – speist js/achievements.js und das Konto (#viewSpace).
 */

const ACHIEVEMENTS_I18N = {
  "path-first-stage": {
    title: { de: "Erste Etappe", en: "First Stage",
      fr: "Première étape", es: "Primera etapa", it: "Prima tappa", pl: "Pierwszy etap", tr: "İlk aşama", uk: "Перший етап", ur: "پہلا مرحلہ", ar: "المرحلة الأولى" },
    desc: { de: "Deine erste Lernpfad-Etappe abgeschlossen.", en: "Completed your first learning path stage.",
      fr: "Tu as terminé la première étape de ton parcours.", es: "Has completado tu primera etapa de una ruta de aprendizaje.", it: "Hai completato la tua prima tappa di un percorso.", pl: "Twój pierwszy etap ścieżki nauki ukończony.", tr: "İlk öğrenme yolu aşamanı tamamladın.", uk: "Ти завершив свій перший етап навчального шляху.", ur: "تم نے سیکھنے کے راستے کا پہلا مرحلہ مکمل کر لیا۔", ar: "أكملت أول مرحلة في مسار تعلّمك." }
  },
  "path-first-complete": {
    title: { de: "Am Ziel", en: "Reached the Goal",
      fr: "Objectif atteint", es: "Meta alcanzada", it: "Obiettivo raggiunto", pl: "U celu", tr: "Hedefe ulaştın", uk: "Мети досягнуто", ur: "منزل پر", ar: "بلغت الهدف" },
    desc: { de: "Deinen ersten Lernpfad abgeschlossen.", en: "Completed your first learning path.",
      fr: "Tu as terminé ton premier parcours.", es: "Has completado tu primera ruta de aprendizaje.", it: "Hai completato il tuo primo percorso.", pl: "Twoja pierwsza ścieżka nauki ukończona.", tr: "İlk öğrenme yolunu tamamladın.", uk: "Ти завершив свій перший навчальний шлях.", ur: "تم نے سیکھنے کا پہلا راستہ مکمل کر لیا۔", ar: "أكملت أول مسار تعلّم لك." }
  },
  "path-three-complete": {
    title: { de: "Drei Wege zum Ziel", en: "Three Paths to the Goal",
      fr: "Trois chemins vers l’objectif", es: "Tres caminos hacia la meta", it: "Tre percorsi verso l’obiettivo", pl: "Trzy drogi do celu", tr: "Hedefe üç yol", uk: "Три шляхи до мети", ur: "منزل کی طرف تین راستے", ar: "ثلاثة مسارات نحو الهدف" },
    desc: { de: "Drei Lernpfade abgeschlossen.", en: "Completed three learning paths.",
      fr: "Tu as terminé trois parcours.", es: "Has completado tres rutas de aprendizaje.", it: "Hai completato tre percorsi.", pl: "Trzy ścieżki nauki ukończone.", tr: "Üç öğrenme yolunu tamamladın.", uk: "Завершено три навчальні шляхи.", ur: "تم نے سیکھنے کے تین راستے مکمل کر لیے۔", ar: "أكملت ثلاثة مسارات تعلّم." }
  },

  // ===== 1. ENTDECKER =====
  "first-sound": {
    title: {
      de: "Erster Klang", en: "First Sound", fr: "Premier son", es: "Primer sonido",
      it: "Primo suono", pl: "Pierwszy dźwięk", uk: "Перший звук", ur: "پہلا سُر", tr: "İlk Ses", ar: "الصوت الأول"
    },
    desc: {
      de: "Deine erste Übungsaufgabe in Lauscher gelöst.",
      en: "Solved your very first exercise in Lauscher.",
      fr: "Tu as résolu ton tout premier exercice dans Lauscher.",
      es: "Has resuelto tu primer ejercicio en Lauscher.",
      it: "Hai risolto il tuo primo esercizio in Lauscher.",
      pl: "Rozwiązano pierwsze ćwiczenie w Lauscher.",
      uk: "Виконано першу вправу в Lauscher.",
      ur: "آپ نے Lauscher میں اپنی پہلی مشق حل کر لی۔",
      tr: "Lauscher'daki ilk alıştırma görevini çözdün.",
      ar: "أتممت أول تمرين لك في Lauscher."
    }
  },
  "category-explorer": {
    title: {
      de: "Weltenbummler", en: "Sound Explorer", fr: "Explorateur sonore", es: "Explorador sonoro",
      it: "Esploratore sonoro", pl: "Odkrywca brzmień", uk: "Дослідник звуків", ur: "آواز کا کھوجی", tr: "Ses Kaşifi", ar: "مستكشف الأصوات"
    },
    desc: {
      de: "In 5 verschiedene Übungskategorien hineingeschnuppert.",
      en: "Tried out 5 different exercise categories.",
      fr: "Tu as découvert 5 catégories d’exercices différentes.",
      es: "Has probado 5 categorías de ejercicios distintas.",
      it: "Hai provato 5 diverse categorie di esercizi.",
      pl: "Wypróbowano 5 różnych kategorii ćwiczeń.",
      uk: "Випробувано 5 різних категорій вправ.",
      ur: "5 مختلف مشقی زمروں کو آزمایا۔",
      tr: "5 farklı alıştırma kategorisine göz attın.",
      ar: "جرّبت 5 فئات مختلفة من التمارين."
    }
  },
  "knowledge-reader": {
    title: {
      de: "Wissensdurst", en: "Curious Mind", fr: "Esprit curieux", es: "Mente curiosa",
      it: "Mente curiosa", pl: "Głód wiedzy", uk: "Допитливий розум", ur: "متجسس ذہن", tr: "Meraklı Zihin", ar: "عقل شغوف"
    },
    desc: {
      de: "4 verschiedene Module oder Artikel im Wissens-Hub erkundet.",
      en: "Explored 4 different modules or articles in the Knowledge Hub.",
      fr: "Tu as exploré 4 modules ou articles dans l’espace Savoir.",
      es: "Has explorado 4 módulos o artículos en el centro de Saber.",
      it: "Hai esplorato 4 moduli o articoli nella sezione Teoria.",
      pl: "Przejrzano 4 różne moduły lub artykuły w bazie wiedzy.",
      uk: "Переглянуто 4 різні розділи чи статті в базі знань.",
      ur: "معلومات کے مرکز میں 4 مختلف ابواب یا مضامین پڑھے۔",
      tr: "Bilgi merkezinde 4 farklı modül veya makale keşfettin.",
      ar: "استكشفت 4 وحدات أو مقالات مختلفة في مركز المعرفة."
    }
  },
  "tool-explorer": {
    title: {
      de: "Werkzeugkasten", en: "Toolbox Pro", fr: "Boîte à outils", es: "Caja de herramientas",
      it: "Cassetta degli attrezzi", pl: "Zestaw narzędzi", uk: "Набір інструментів", ur: "ٹول باکس ماہر", tr: "Araç Kutusu Ustası", ar: "ماهر الأدوات"
    },
    desc: {
      de: "3 verschiedene Musik-Werkzeuge geöffnet (z. B. Metronom, Tuner, Griffbrett).",
      en: "Opened 3 different music tools (e.g. Metronome, Tuner, Fretboard).",
      fr: "Tu as ouvert 3 outils musicaux différents (ex. Métronome, Accordeur, Manche).",
      es: "Has abierto 3 herramientas musicales distintas (ej. Metrónomo, Afinador, Mástil).",
      it: "Hai aperto 3 strumenti diversi (es. Metronomo, Accordatore, Tastiera).",
      pl: "Otwarto 3 różne narzędzia muzyczne (np. Metronom, Stroik, Gryf).",
      uk: "Відкрито 3 різні музичні інструменти (напр. Метроном, Тюнер, Гриф).",
      ur: "3 مختلف میوزک ٹولز استعمال کیے (مثلاً میٹرونوم، ٹیونر، گٹار بورڈ)۔",
      tr: "3 farklı müzik aracını açtın (ör. Metronom, Akort Aleti, Gitar Klavyesi).",
      ar: "فتحت 3 أدوات موسيقية مختلفة (مثل المترونوم والموالِف ورقبة الجيتار)."
    }
  },
  "listen-only": {
    title: {
      de: "Entspanntes Lauschen", en: "Relaxed Listening", fr: "Écoute sereine", es: "Escucha tranquila",
      it: "Ascolto sereno", pl: "Spokojne słuchanie", uk: "Спокійне слухання", ur: "پُرسکون سماعت", tr: "Rahat Dinleme", ar: "استماع هادئ"
    },
    desc: {
      de: "Einmal den „Nur Hören“-Modus zum entspannten Mitlauschen genutzt.",
      en: "Used Listen-Only mode for relaxed, pressure-free listening.",
      fr: "Tu as utilisé le mode « Écoute seule » pour écouter sans pression.",
      es: "Has usado el modo «Solo escuchar» para entrenar sin presión.",
      it: "Hai usato la modalità «Solo ascolto» per allenarti senza fretta.",
      pl: "Użyto trybu „Tylko słuchanie” do spokojnego osłuchiwania się.",
      uk: "Використано режим «Лише слухання» для спокійного сприйняття.",
      ur: "بغیر دباؤ کے سننے کے لیے ’صرف سنیں‘ موڈ استعمال کیا۔",
      tr: "Baskısız ve rahat dinlemek için «Sadece Dinle» modunu kullandın.",
      ar: "استخدمت وضع «الاستماع فقط» للتدرّب بهدوء وبلا ضغط."
    }
  },
  "all-categories": {
    title: {
      de: "Alle Klangwelten", en: "All Sound Worlds", fr: "Tous les univers", es: "Todos los mundos",
      it: "Tutti i mondi", pl: "Wszystkie światy", uk: "Усі світи звуку", ur: "تمام صوتی جہان", tr: "Tüm Ses Dünyaları", ar: "كل عوالم الصوت"
    },
    desc: {
      de: "In alle 9 Übungskategorien von Lauscher hineingeschnuppert.",
      en: "Tried out all 9 exercise categories in Lauscher.",
      fr: "Tu as découvert les 9 catégories d’exercices de Lauscher.",
      es: "Has probado las 9 categorías de ejercicios de Lauscher.",
      it: "Hai provato tutte e 9 le categorie di esercizi di Lauscher.",
      pl: "Wypróbowano wszystkie 9 kategorii ćwiczeń w Lauscher.",
      uk: "Випробувано всі 9 категорій вправ у Lauscher.",
      ur: "Lauscher کے تمام 9 مشقی زمروں کو آزمایا۔",
      tr: "Lauscher’daki 9 alıştırma kategorisinin tamamına göz attın.",
      ar: "جرّبت جميع فئات التمارين التسع في Lauscher."
    }
  },
  "all-tools": {
    title: {
      de: "Volle Werkstatt", en: "Full Workshop", fr: "Atelier complet", es: "Taller completo",
      it: "Officina completa", pl: "Pełny warsztat", uk: "Повна майстерня", ur: "مکمل ورکشاپ", tr: "Eksiksiz Atölye", ar: "ورشة متكاملة"
    },
    desc: {
      de: "Alle 7 Musik-Werkzeuge mindestens einmal geöffnet.",
      en: "Opened all 7 music tools at least once.",
      fr: "Tu as ouvert les 7 outils musicaux au moins une fois.",
      es: "Has abierto las 7 herramientas musicales al menos una vez.",
      it: "Hai aperto tutti e 7 gli strumenti musicali almeno una volta.",
      pl: "Otwarto wszystkie 7 narzędzi muzycznych co najmniej raz.",
      uk: "Відкрито всі 7 музичних інструментів щонайменше раз.",
      ur: "تمام 7 میوزک ٹولز کم از کم ایک بار کھولے۔",
      tr: "7 müzik aracının tamamını en az bir kez açtın.",
      ar: "فتحت جميع الأدوات الموسيقية السبع مرة واحدة على الأقل."
    }
  },
  "knowledge-scholar": {
    title: {
      de: "Theorie-Bibliothek", en: "Theory Library", fr: "Bibliothèque musicale", es: "Biblioteca teórica",
      it: "Biblioteca musicale", pl: "Biblioteka teorii", uk: "Бібліотека теорії", ur: "کتب خانۂ موسیقی", tr: "Teori Kütüphanesi", ar: "مكتبة النظرية"
    },
    desc: {
      de: "12 verschiedene Artikel oder Nachschlagewerke im Wissens-Hub erkundet.",
      en: "Explored 12 different articles or references in the Knowledge Hub.",
      fr: "Tu as exploré 12 articles ou fiches dans l’espace Savoir.",
      es: "Has explorado 12 artículos o guías en el centro de Saber.",
      it: "Hai esplorato 12 articoli o riferimenti nella sezione Teoria.",
      pl: "Przejrzano 12 różnych artykułów lub materiałów w bazie wiedzy.",
      uk: "Опрацьовано 12 різних статей або довідників у базі знань.",
      ur: "معلومات کے مرکز میں 12 مختلف مضامین یا حوالے پڑھے۔",
      tr: "Bilgi merkezinde 12 farklı makale veya kaynak keşfettin.",
      ar: "استكشفت 12 مقالاً أو مرجعاً مختلفاً في مركز المعرفة."
    }
  },

  // ===== 2. HÖR- & SPIELPRAXIS =====
  "streak-5": {
    title: {
      de: "Im Flow", en: "In the Flow", fr: "Dans le flow", es: "En sintonía",
      it: "Nel flusso", pl: "W rytmie", uk: "У потоці", ur: "روانی میں", tr: "Akışta", ar: "في الانسجام"
    },
    desc: {
      de: "5 richtige Antworten hintereinander in einer Sitzung.",
      en: "5 correct answers in a row during a single session.",
      fr: "5 bonnes réponses d’affilée au cours d’une séance.",
      es: "5 respuestas correctas seguidas en una sesión.",
      it: "5 risposte corrette consecutive in una sessione.",
      pl: "5 poprawnych odpowiedzi z rzędu podczas jednej sesji.",
      uk: "5 правильних відповідей поспіль за одне заняття.",
      ur: "ایک نشست میں لگاتار 5 درست جوابات۔",
      tr: "Tek bir oturumda art arda 5 doğru yanıt.",
      ar: "5 إجابات صحيحة متتالية في جلسة واحدة."
    }
  },
  "streak-10": {
    title: {
      de: "Ganz Ohr", en: "All Ears", fr: "Tout ouïe", es: "Todo oídos",
      it: "Tutto orecchi", pl: "Czujne ucho", uk: "Увесь в увазі", ur: "مکمل توجہ", tr: "Can Kulağı", ar: "كلي آذان صاغية"
    },
    desc: {
      de: "10 richtige Antworten hintereinander in einer Sitzung.",
      en: "10 correct answers in a row during a single session.",
      fr: "10 bonnes réponses d’affilée au cours d’une séance.",
      es: "10 respuestas correctas seguidas en una sesión.",
      it: "10 risposte corrette consecutive in una sessione.",
      pl: "10 poprawnych odpowiedzi z rzędu podczas jednej sesji.",
      uk: "10 правильних відповідей поспіль за одне заняття.",
      ur: "ایک نشست میں لگاتار 10 درست جوابات۔",
      tr: "Tek bir oturumda art arda 10 doğru yanıt.",
      ar: "10 إجابات صحيحة متتالية في جلسة واحدة."
    }
  },
  "three-clefs": {
    title: {
      de: "Schlüssel-Kenner", en: "Clef Navigator", fr: "Maître des clés", es: "Dominio de claves",
      it: "Esperto di chiavi", pl: "Znawca kluczy", uk: "Знавець ключів", ur: "کلیف ماہر", tr: "Anahtar Ustası", ar: "خبير المفاتيح"
    },
    desc: {
      de: "Noten im Violin-, Bass- und Altschlüssel erfolgreich gelesen.",
      en: "Successfully read notes in Treble, Bass, and Alto clefs.",
      fr: "Tu as lu des notes en clés de Sol, Fa et Ut 3.",
      es: "Has leído notas en claves de sol, fa y do en 3.ª.",
      it: "Hai letto note in chiave di violino, basso e contralto.",
      pl: "Odczytano nuty w kluczu wiolinowym, basowym i altowym.",
      uk: "Прочитано ноти у скрипковому, басовому та альтовому ключах.",
      ur: "ٹریبل، باس اور آلٹو تینوں کلیفس میں نوٹس پڑھے۔",
      tr: "Sol, Fa ve Do (Alto) anahtarlarında notaları başarıyla okudun.",
      ar: "قرأت النغمات بنجاح في مفاتيح صول وفا وألتو."
    }
  },
  "score-pilot": {
    title: {
      de: "Partitur-Lotse", en: "Score Navigator", fr: "Pilote de partition", es: "Guía de partitura",
      it: "Pilota di spartito", pl: "Nawigator partytury", uk: "Штурман партитури", ur: "اسکور گائیڈ", tr: "Partisyon Rehberi", ar: "مرشد المدونة"
    },
    desc: {
      de: "Eine Ablauf-Aufgabe mit Wiederholung, Segno oder Coda richtig gelöst.",
      en: "Solved a score roadmap puzzle with repeats, Segno, or Coda.",
      fr: "Tu as résolu un parcours de partition avec reprise, Segno ou Coda.",
      es: "Has resuelto un recorrido de partitura con repetición, Segno o Coda.",
      it: "Hai risolto un percorso di spartito con ritornello, Segno o Coda.",
      pl: "Rozwiązano zadanie z przebiegiem partytury (repetycja, Segno lub Coda).",
      uk: "Розв’язано задачу з маршрутом партитури (реприза, Segno або Кода).",
      ur: "دہرائی، سیگنو یا کوڈا والی ترتیب کا سوال درست حل کیا۔",
      tr: "Tekrar, Segno veya Coda içeren bir partisyon akışı görevini doğru çözdün.",
      ar: "أتممت تمرين مسار المدونة الموسيقية مع علامات التكرار أو Segno أو Coda."
    }
  },
  "sing-session": {
    title: {
      de: "Warme Stimme", en: "Warm Voice", fr: "Voix échauffée", es: "Voz en forma",
      it: "Voce calda", pl: "Rozgrzany głos", uk: "Теплий голос", ur: "تیار آواز", tr: "Sıcak Ses", ar: "صوت دافئ"
    },
    desc: {
      de: "Ein komplettes Programm im Bereich „Singen“ abgeschlossen.",
      en: "Completed a full routine in the Singing module.",
      fr: "Tu as terminé un programme complet dans le module Chant.",
      es: "Has completado un programa entero en el módulo de Canto.",
      it: "Hai completato un programma intero nella sezione Canto.",
      pl: "Ukończono pełny program w module Śpiew.",
      uk: "Завершено повну програму в розділі «Спів».",
      ur: "’گانا‘ ماڈیول میں ایک مکمل پروگرام پورا کیا۔",
      tr: "«Şan» bölümünde tam bir programı tamamladın.",
      ar: "أكملت برنامجاً كاملاً في وحدة «الغناء والإحماء»."
    }
  },
  "blind-groove": {
    title: {
      de: "Innerer Puls", en: "Inner Pulse", fr: "Pulsation intérieure", es: "Pulso interior",
      it: "Polso interiore", pl: "Wewnętrzny puls", uk: "Внутрішній пульс", ur: "اندرونی تال", tr: "İçsel Nabız", ar: "النبض الداخلي"
    },
    desc: {
      de: "Eine Blindflug-Runde beim Rhythmus-Nachklopfen gemeistert.",
      en: "Passed a blind-mode round in Rhythm Tap-Back.",
      fr: "Tu as réussi une manche à l’aveugle en rythme frappé.",
      es: "Has superado una ronda a ciegas en marcar el ritmo.",
      it: "Hai superato un giro alla cieca nel ritmo battuto.",
      pl: "Zaliczono rundę na ślepo w wystukiwaniu rytmu.",
      uk: "Пройдено раунд «наосліп» у відстукуванні ритму.",
      ur: "بلائنڈ موڈ میں تال تھپکنے کا مرحلہ کامیابی سے مکمل کیا۔",
      tr: "Ritim Tekrarı alıştırmasında kör mod turunu başarıyla geçtin.",
      ar: "اجتزت جولة الوضع الأعمى في تمرين إعادة نقر الإيقاع."
    }
  },
  "tritone-tamer": {
    title: {
      de: "Tritonus-Zähmer", en: "Tritone Tamer", fr: "Dompteur de triton", es: "Domador del tritono",
      it: "Domatore di tritono", pl: "Pogromca trytonu", uk: "Приборкувач тритону", ur: "ٹرائی ٹون ماہر", tr: "Triton Avcısı", ar: "مروّض الترايتون"
    },
    desc: {
      de: "Den spannungsgeladenen Tritonus 5× sicher erkannt.",
      en: "Recognized the tense tritone interval 5 times.",
      fr: "Tu as reconnu le triton 5 fois avec assurance.",
      es: "Has reconocido el tritono 5 veces con seguridad.",
      it: "Hai riconosciuto il tritono 5 volte con sicurezza.",
      pl: "Rozpoznano tryton 5 razy bez wahania.",
      uk: "Упевнено розпізнано тритон 5 разів.",
      ur: "ٹرائی ٹون کو 5 بار درست پہچانا۔",
      tr: "Gerilimli triton aralığını 5 kez güvenle tanıdın.",
      ar: "تعرّفت بثقة على مسافة الترايتون المشحونة بالتوتر 5 مرات."
    }
  },
  "streak-20": {
    title: {
      de: "Unaufhaltbar", en: "Unstoppable", fr: "Inarrêtable", es: "Imparable",
      it: "Inarrestabile", pl: "Nie do zatrzymania", uk: "Нестримний", ur: "ناقابلِ تسخیر", tr: "Durdurulamaz", ar: "لا يُوقف"
    },
    desc: {
      de: "20 richtige Antworten hintereinander in einer Sitzung.",
      en: "20 correct answers in a row during a single session.",
      fr: "20 bonnes réponses d’affilée au cours d’une même séance.",
      es: "20 respuestas correctas seguidas en una sola sesión.",
      it: "20 risposte corrette consecutive in una sola sessione.",
      pl: "20 poprawnych odpowiedzi z rzędu podczas jednej sesji.",
      uk: "20 правильних відповідей поспіль за одне заняття.",
      ur: "ایک نشست میں لگاتار 20 درست جوابات۔",
      tr: "Tek bir oturumda art arda 20 doğru yanıt.",
      ar: "20 إجابة صحيحة متتالية في جلسة واحدة."
    }
  },
  "interval-all-directions": {
    title: {
      de: "Aus jedem Winkel", en: "Every Angle", fr: "Sous tous les angles", es: "Desde cada ángulo",
      it: "Da ogni angolazione", pl: "Z każdej strony", uk: "З усіх боків", ur: "ہر زاویے سے", tr: "Her Açıdan", ar: "من كل زاوية"
    },
    desc: {
      de: "Intervalle in allen 4 Hörarten gelöst (Aufwärts, Abwärts, Gleichzeitig & Grundton-Fläche).",
      en: "Solved intervals in all 4 listening modes (Ascending, Descending, Harmonic & Drone).",
      fr: "Tu as réussi des intervalles dans les 4 modes (ascendant, descendant, harmonique et bourdon).",
      es: "Has resuelto intervalos en los 4 modos (ascendente, descendente, armónico y bordón).",
      it: "Hai risolto intervalli in tutte e 4 le modalità (ascendente, discendente, armonico e bordone).",
      pl: "Rozwiązano interwały we wszystkich 4 trybach (w górę, w dół, harmonicznie i z burdonem).",
      uk: "Розв’язано інтервали в усіх 4 режимах (угору, вниз, гармонічно та на бурдоні).",
      ur: "چاروں طریقوں (چڑھتے، اترتے، ہم آہنگ اور ڈرون) میں انٹرولز حل کیے۔",
      tr: "Aralıkları 4 dinleme modunun tamamında çözdün (çıkıcı, inici, armonik ve dem sesi).",
      ar: "أتممت المسافات في أوضاع الاستماع الأربعة كلها (صاعد وهابط ومتزامن ومع النغمة الأساسية)."
    }
  },
  "chord-inversions-pro": {
    title: {
      de: "Umkehrungs-Blick", en: "Inversion Instinct", fr: "Sens des renversements", es: "Oído de inversiones",
      it: "Senso dei rivolti", pl: "Wyczucie przewrotów", uk: "Чуття обернень", ur: "اُلٹ پلٹ کی پہچان", tr: "Çevrim Sezgisi", ar: "حسّ الانقلابات"
    },
    desc: {
      de: "10 Akkordumkehrungen sicher am Klang erkannt.",
      en: "Accurately identified 10 chord inversions by ear.",
      fr: "Tu as reconnu 10 renversements d’accords à l’oreille.",
      es: "Has reconocido 10 inversiones de acordes de oído.",
      it: "Hai riconosciuto 10 rivolti di accordi a orecchio.",
      pl: "Rozpoznano ze słuchu 10 przewrotów akordów.",
      uk: "Упевнено розпізнано на слух 10 обернень акордів.",
      ur: "سُن کر 10 کورڈ اِنورژنز درست پہچانے۔",
      tr: "10 akor çevrimini kulaktan güvenle tanıdın.",
      ar: "تعرّفت سماعياً على 10 انقلابات تآلفية بثقة."
    }
  },
  "cadence-minor-ear": {
    title: {
      de: "Moll-Gespür", en: "Minor Nuance", fr: "Sensibilité mineure", es: "Matiz menor",
      it: "Sensibilità minore", pl: "Wyczucie molowe", uk: "Відчуття мінору", ur: "مائنر کی نزاکت", tr: "Minör Sezgisi", ar: "إحساس الصغير"
    },
    desc: {
      de: "10 Moll-Kadenzen erfolgreich bestimmt.",
      en: "Successfully identified 10 minor-key cadences.",
      fr: "Tu as identifié 10 cadences en mineur avec succès.",
      es: "Has identificado 10 cadencias en modo menor.",
      it: "Hai riconosciuto 10 cadenze in modo minore.",
      pl: "Poprawnie rozpoznano 10 kadencji molowych.",
      uk: "Успішно визначено 10 мінорних каденцій.",
      ur: "10 مائنر کیڈینسز کامیابی سے پہچانے۔",
      tr: "10 minör kadansı başarıyla belirledin.",
      ar: "حدّدت 10 قفلات موسيقية في السلم الصغير بنجاح."
    }
  },
  "cadence-architect": {
    title: {
      de: "Harmonie-Spürsinn", en: "Harmony Sense", fr: "Sens harmonique", es: "Sentido armónico",
      it: "Senso armonico", pl: "Zmysł harmonii", uk: "Чуття гармонії", ur: "ہم آہنگی کا احساس", tr: "Armoni Sezgisi", ar: "حسّ الهارموني"
    },
    desc: {
      de: "25 Kadenzen (Dur oder Moll) erfolgreich gelöst.",
      en: "Solved 25 cadences across major or minor keys.",
      fr: "Tu as résolu 25 cadences (en majeur ou en mineur).",
      es: "Has resuelto 25 cadencias (mayores o menores).",
      it: "Hai risolto 25 cadenze (maggiori o minori).",
      pl: "Rozwiązano 25 kadencji (durowych lub molowych).",
      uk: "Розв’язано 25 каденцій (мажорних або мінорних).",
      ur: "میجر یا مائنر میں کل 25 کیڈینسز حل کیے۔",
      tr: "Majör veya minör toplam 25 kadansı başarıyla çözdün.",
      ar: "أتممت 25 قفلة موسيقية (كبيرة أو صغيرة) بنجاح."
    }
  },
  "modes-traveler": {
    title: {
      de: "Modi-Reisender", en: "Modal Traveler", fr: "Voyageur modal", es: "Viajero modal",
      it: "Viaggiatore modale", pl: "Podróżnik modalny", uk: "Мандрівник ладами", ur: "موڈل مسافر", tr: "Mod Yolcusu", ar: "رحّالة المقامات"
    },
    desc: {
      de: "Alle 3 Modi-Übungen gemeistert (Tonleitern, Charakterton & Kadenzen).",
      en: "Completed tasks in all 3 Modes exercises (Scales, Characteristic Note & Cadences).",
      fr: "Tu as réussi les 3 exercices de modes (gammes, note caractéristique et cadences).",
      es: "Has superado los 3 ejercicios de modos (escalas, nota característica y cadencias).",
      it: "Hai completato tutti e 3 gli esercizi sui modi (scale, nota caratteristica e cadenze).",
      pl: "Zaliczono wszystkie 3 ćwiczenia modalne (skale, dźwięk charakterystyczny i kadencje).",
      uk: "Пройдено всі 3 вправи на лади (гами, характерний звук і каденції).",
      ur: "موڈز کی تینوں مشقیں (اسکیلز، خاص سُر اور کیڈینسز) مکمل کیں۔",
      tr: "3 mod alıştırmasının tamamında görev çözdün (diziler, karakteristik nota ve kadanslar).",
      ar: "أتممت التمارين في جميع تدريبات الصيغ الثلاثة (السلالم والنغمة المميزة والقفلات)."
    }
  },
  "melody-catcher": {
    title: {
      de: "Melodie-Fänger", en: "Melody Catcher", fr: "Capteur de mélodies", es: "Cazador de melodías",
      it: "Cattura-melodie", pl: "Łowca melodii", uk: "Ловець мелодій", ur: "دُھن شناس", tr: "Melodi Avcısı", ar: "لاقط الألحان"
    },
    desc: {
      de: "10 Melodie-Phrasen erfolgreich nachgespielt.",
      en: "Played back 10 melody phrases accurately.",
      fr: "Tu as rejoué 10 phrases mélodiques avec justesse.",
      es: "Has reproducido 10 frases melódicas con precisión.",
      it: "Hai riprodotto 10 frasi melodiche con precisione.",
      pl: "Poprawnie odtworzono 10 fraz melodycznych.",
      uk: "Точно відтворено 10 мелодичних фраз.",
      ur: "10 میلوڈی فریزز درست بجا کر دکھائے۔",
      tr: "10 melodi cümlesini başarıyla çaldın.",
      ar: "أعدت عزف 10 جُمل لحنية بدقة."
    }
  },
  "solfege-deep": {
    title: {
      de: "Solfège-Kompass", en: "Solfège Compass", fr: "Boussole solfège", es: "Brújula de solfeo",
      it: "Bussola del solfeggio", pl: "Kompas solfeżu", uk: "Компас сольфеджіо", ur: "سولفیج قطب نما", tr: "Solfej Pusulası", ar: "بوصلة الصولفيج"
    },
    desc: {
      de: "25 Solfège-Aufgaben sicher gelöst.",
      en: "Solved 25 Solfège exercises with confidence.",
      fr: "Tu as résolu 25 exercices de solfège avec assurance.",
      es: "Has resuelto 25 ejercicios de solfeo con seguridad.",
      it: "Hai risolto 25 esercizi di solfeggio con sicurezza.",
      pl: "Rozwiązano pewnie 25 zadań z solfeżu.",
      uk: "Упевнено розв’язано 25 завдань із сольфеджіо.",
      ur: "سولفیج کی 25 مشقیں اعتماد سے حل کیں۔",
      tr: "25 solfej görevini güvenle çözdün.",
      ar: "أتممت 25 تمريناً في الصولفيج بثقة."
    }
  },
  "prod-studio-ear": {
    title: {
      de: "Studio-Ohr", en: "Studio Ear", fr: "Oreille de studio", es: "Oído de estudio",
      it: "Orecchio da studio", pl: "Studyjne ucho", uk: "Студійний слух", ur: "اسٹوڈیو کان", tr: "Stüdyo Kulağı", ar: "أذن الاستوديو"
    },
    desc: {
      de: "10 Aufgaben in Frequenzen, EQ oder Stereobild gelöst.",
      en: "Solved 10 exercises in Frequencies, EQ, or Soundstage.",
      fr: "Tu as résolu 10 exercices en fréquences, EQ ou panorama.",
      es: "Has resuelto 10 ejercicios de frecuencias, EQ o panorama.",
      it: "Hai risolto 10 esercizi di frequenze, EQ o panorama.",
      pl: "Rozwiązano 10 zadań z częstotliwości, EQ lub panoramy.",
      uk: "Розв’язано 10 завдань із частот, EQ або панорами.",
      ur: "فریکوئنسی، EQ یا ساؤنڈ اسٹیج کی 10 مشقیں حل کیں۔",
      tr: "Frekans, EQ veya Ses Sahnesi alanında 10 görev çözdün.",
      ar: "أتممت 10 تمارين في الترددات أو المعادل أو المجال الستيريو."
    }
  },
  "soundstage-ear": {
    title: {
      de: "Raumklang-Ohr", en: "Stereo Compass", fr: "Boussole stéréo", es: "Brújula estéreo",
      it: "Bussola stereo", pl: "Kompas stereo", uk: "Стерео-компас", ur: "اسٹیریو قطب نما", tr: "Stereo Pusula", ar: "بوصلة الستيريو"
    },
    desc: {
      de: "10 Aufgaben in „Stereobild & Panorama“ erfolgreich geortet.",
      en: "Accurately located instruments in 10 Soundstage & Panorama tasks.",
      fr: "Tu as localisé des instruments dans 10 exercices d’image stéréo et panorama.",
      es: "Has ubicado instrumentos en 10 tareas de imagen estéreo y panorama.",
      it: "Hai localizzato strumenti in 10 compiti di immagine stereo e panorama.",
      pl: "Zlokalizowano instrumenty w 10 zadaniach sceny dźwiękowej i panoramy.",
      uk: "Точно визначено положення інструментів у 10 завданнях стереопанорами.",
      ur: "ساؤنڈ اسٹیج اور پینوراما کی 10 مشقوں میں سازوں کی سمت درست پہچانی۔",
      tr: "Ses Sahnesi ve Panorama alanında 10 görevi başarıyla konumlandırdın.",
      ar: "حدّدت مواقع الآلات بدقة في 10 تمارين للمجال الستيريو والبانوراما."
    }
  },
  "soundstage-architect": {
    title: {
      de: "Bühnen-Architekt", en: "Stage Architect", fr: "Architecte de scène", es: "Arquitecto de escena",
      it: "Architetto del mix", pl: "Architekt sceny", uk: "Архітектор сцени", ur: "مکس معمار", tr: "Sahne Mimarı", ar: "مهندس المسرح الصوتي"
    },
    desc: {
      de: "Auf Stufe 4 alle 3 Instrumente eines Mixes auf Anhieb exakt im Panorama eingeordnet.",
      en: "Mapped all 3 instruments of a mix on Level 4 on the first try.",
      fr: "Au niveau 4, tu as placé les 3 instruments d’un mix du premier coup.",
      es: "En el nivel 4, has situado los 3 instrumentos de una mezcla a la primera.",
      it: "Al livello 4 hai posizionato tutti e 3 gli strumenti di un mix al primo colpo.",
      pl: "Na poziomie 4 bezbłędnie rozmieszczono wszystkie 3 instrumenty miksu za pierwszym razem.",
      uk: "На рівні 4 з першої спроби точно розміщено всі 3 інструменти міксу.",
      ur: "درجہ 4 پر ایک مکس کے تینوں ساز پہلی کوشش میں درست مقام پر رکھے۔",
      tr: "4. seviyede bir miksin 3 enstrümanını da ilk denemede doğru konumlandırdın.",
      ar: "وضعت الآلات الثلاث للمزيج في المستوى 4 بدقة من المحاولة الأولى."
    }
  },
  "peak-challenge": {
    title: {
      de: "Gipfelstürmer", en: "Summit Seeker", fr: "Vers le sommet", es: "Cima musical",
      it: "In vetta", pl: "Zdobywca szczytów", uk: "Підкорювач вершин", ur: "بلندیوں کا مسافر", tr: "Zirve Yolcusu", ar: "قاهر القمم"
    },
    desc: {
      de: "Eine Aufgabe auf der jeweils höchsten Stufe einer Übung gemeistert.",
      en: "Solved a task at the highest difficulty level of any exercise.",
      fr: "Tu as réussi une tâche au niveau le plus élevé d’un exercice.",
      es: "Has superado una tarea en el nivel más alto de un ejercicio.",
      it: "Hai risolto un compito al livello più alto di un esercizio.",
      pl: "Rozwiązano zadanie na najwyższym poziomie trudności ćwiczenia.",
      uk: "Виконано завдання на найвищому рівні складності вправи.",
      ur: "کسی بھی مشق کے بلند ترین درجے پر ایک سوال حل کیا۔",
      tr: "Herhangi bir alıştırmanın en yüksek seviyesinde bir görevi başardın.",
      ar: "أتممت مهمة في أعلى مستوى صعوبة لأي تمرين."
    }
  },
  "comeback-ear": {
    title: {
      de: "Aus Fehlern gelernt", en: "Second-Try Triumph", fr: "Belle revanche", es: "Aprender del error",
      it: "Rivincita riuscita", pl: "Nauka z błędów", uk: "Урок засвоєно", ur: "غلطی سے سیکھا", tr: "Hatalardan Öğrenen", ar: "تعلّم من الخطأ"
    },
    desc: {
      de: "5 zuvor verwechselte Aufgaben beim späteren Wiederholen auf Anhieb richtig gelöst.",
      en: "Nailed 5 previously missed items on the first try when they returned.",
      fr: "Tu as réussi du premier coup 5 éléments déjà manqués lors de leur retour.",
      es: "Has acertado a la primera 5 elementos fallados cuando volvieron a aparecer.",
      it: "Hai azzeccato al primo colpo 5 elementi sbagliati prima quando sono tornati.",
      pl: "Rozwiązano za pierwszym razem 5 wcześniej pomylonych zadań po ich powrocie.",
      uk: "З першої спроби розв’язано 5 завдань, у яких раніше була помилка.",
      ur: "پہلے غلط ہونے والے 5 سوالات دوبارہ آنے پر پہلی کوشش میں درست کیے۔",
      tr: "Daha önce karıştırdığın 5 görevi tekrar geldiğinde ilk denemede doğru bildin.",
      ar: "أصبت من المحاولة الأولى 5 عناصر أخطأت فيها سابقاً عند عودتها للتدريب."
    }
  },

  // ===== 3. NOTATION, RHYTHMUS & AKTIV =====
  "grand-staff-reader": {
    title: {
      de: "Klavier-Partitur", en: "Grand Staff Reader", fr: "Double portée", es: "Pentagrama doble",
      it: "Doppio pentagramma", pl: "Wielka pięciolinia", uk: "Фортепіанна партитура", ur: "گرینڈ اسٹاف قاری", tr: "Büyük Portre Okuru", ar: "قارئ المدرج المزدوج"
    },
    desc: {
      de: "10 Noten im Doppelsystem (Violin- und Bassschlüssel gemeinsam) gelesen.",
      en: "Read 10 notes across the Grand Staff (Treble and Bass combined).",
      fr: "Tu as lu 10 notes sur la double portée (clés de Sol et Fa réunies).",
      es: "Has leído 10 notas en el pentagrama doble (claves de sol y fa).",
      it: "Hai letto 10 note sul doppio pentagramma (violino e basso).",
      pl: "Odczytano 10 nut na podwójnej pięciolinii (klucz wiolinowy i basowy).",
      uk: "Прочитано 10 нот на подвійному нотоносці (скрипковий і басовий ключі).",
      ur: "گرینڈ اسٹاف (ٹریبل اور باس ملا کر) میں 10 نوٹس پڑھے۔",
      tr: "Çift portede (Sol ve Fa anahtarları birlikte) 10 nota okudun.",
      ar: "قرأت 10 نغمات على المدرج المزدوج (مفتاحا صول وفا معاً)."
    }
  },
  "chord-sight-reader": {
    title: {
      de: "Akkorde vom Blatt", en: "Chord Sight-Reader", fr: "Accords à vue", es: "Acordes a vista",
      it: "Accordi a prima vista", pl: "Akordy z nut", uk: "Акорди з листа", ur: "نوٹیشن سے کورڈز", tr: "Notadan Akor", ar: "قراءة التآلفات"
    },
    desc: {
      de: "10 notierte Akkorde im Notensystem richtig erkannt.",
      en: "Identified 10 notated chords directly from the staff.",
      fr: "Tu as reconnu 10 accords écrits sur la portée.",
      es: "Has reconocido 10 acordes escritos en el pentagrama.",
      it: "Hai riconosciuto 10 accordi scritti sul pentagramma.",
      pl: "Rozpoznano 10 akordów zapisanych na pięciolinii.",
      uk: "Розпізнано 10 акордів, записаних на нотоносці.",
      ur: "نوٹیشن پر لکھے 10 کورڈز درست پہچانے۔",
      tr: "Porte üzerinde yazılı 10 akoru doğru tanıdın.",
      ar: "تعرّفت على 10 تآلفات مدوّنة على المدرج الموسيقي."
    }
  },
  "odd-meter-master": {
    title: {
      de: "Ungerade Takte", en: "Odd Meter Master", fr: "Mesures impaires", es: "Compases impares",
      it: "Tempi dispari", pl: "Nieparzyste metra", uk: "Непарні розміри", ur: "طاق تال کا ماہر", tr: "Aksak Ölçüler", ar: "إيقاعات فردية"
    },
    desc: {
      de: "5 Aufgaben in ungeraden Taktarten (5/4 oder 7/8) sicher erkannt.",
      en: "Accurately identified 5 odd time signatures (5/4 or 7/8).",
      fr: "Tu as reconnu 5 mesures impaires (5/4 ou 7/8) avec assurance.",
      es: "Has reconocido 5 compases impares (5/4 o 7/8) con seguridad.",
      it: "Hai riconosciuto 5 tempi dispari (5/4 o 7/8) con sicurezza.",
      pl: "Pewnie rozpoznano 5 taktów nieparzystych (5/4 lub 7/8).",
      uk: "Упевнено розпізнано 5 непарних розмірів (5/4 або 7/8).",
      ur: "5 طاق تال (5/4 یا 7/8) اعتماد سے پہچانے۔",
      tr: "5 aksak ölçüyü (5/4 veya 7/8) güvenle tanıdın.",
      ar: "تعرّفت بثقة على 5 موازين إيقاعية فردية (5/4 أو 7/8)."
    }
  },
  "rhythm-allrounder": {
    title: {
      de: "Rhythmus-Quartett", en: "Rhythm Quartet", fr: "Quatuor rythmique", es: "Cuarteto rítmico",
      it: "Quartetto ritmico", pl: "Kwartet rytmiczny", uk: "Ритмічний квартет", ur: "تال کی چوکڑی", tr: "Ritim Dörtlüsü", ar: "رباعي الإيقاع"
    },
    desc: {
      de: "Alle 4 Rhythmus-Übungen gemeistert (Taktart, Diktat, Nachklopfen & Groove).",
      en: "Solved tasks in all 4 Rhythm exercises (Meter, Dictation, Tap-Back & Groove).",
      fr: "Tu as réussi les 4 exercices de rythme (mesure, dictée, frappé et groove).",
      es: "Has superado los 4 ejercicios de ritmo (compás, dictado, marcar y groove).",
      it: "Hai completato tutti e 4 gli esercizi di ritmo (metro, dettato, battito e groove).",
      pl: "Zaliczono wszystkie 4 ćwiczenia rytmiczne (metrum, dyktando, wystukiwanie i groove).",
      uk: "Пройдено всі 4 ритмічні вправи (розмір, диктант, відстукування та грув).",
      ur: "تال کی چاروں مشقیں (میٹر، ڈکٹیشن، تھپک اور گروو) مکمل کیں۔",
      tr: "4 ritim alıştırmasının tamamında görev çözdün (ölçü, dikte, tekrar ve groove).",
      ar: "أتممت المهام في جميع تمارين الإيقاع الأربعة (الميزان والإملاء والنقر والغروف)."
    }
  },
  "pitch-singer": {
    title: {
      de: "Ton getroffen", en: "On Pitch", fr: "Juste dans le ton", es: "En el tono",
      it: "Nota centrata", pl: "Trafiony dźwięk", uk: "Точно в ноту", ur: "سُر پر نشانہ", tr: "Tam İsabet Ses", ar: "في الصميم الصوتي"
    },
    desc: {
      de: "10 Nachsing-Aufgaben („Intervalle treffen“ oder „Stufen treffen“) gemeistert.",
      en: "Completed 10 sing-back tasks (“Match Intervals” or “Match Degrees”).",
      fr: "Tu as réussi 10 exercices chantés (« Chanter l’intervalle » ou « Chanter le degré »).",
      es: "Has superado 10 ejercicios cantados («Cantar intervalos» o «Cantar grados»).",
      it: "Hai completato 10 esercizi cantati («Canta l’intervallo» o «Canta il grado»).",
      pl: "Zaliczono 10 zadań wokalnych („Zaśpiewaj interwał” lub „Zaśpiewaj stopień”).",
      uk: "Виконано 10 завдань із проспівування («Влучити в інтервал» або «Влучити в ступінь»).",
      ur: "سُر ملانے (انٹرول یا درجہ گانے) کی 10 مشقیں کامیابی سے پوری کیں۔",
      tr: "10 geri söyleme görevini («Aralığı Tut» veya «Dereceyi Tut») başardın.",
      ar: "أتممت 10 مهام في تمارين الغناء الصوتي (إصابة المسافات أو الدرجات)."
    }
  },
  "active-player": {
    title: {
      de: "Selbst am Instrument", en: "Hands on the Keys", fr: "Aux touches", es: "Manos al instrumento",
      it: "Mani sui tasti", pl: "Przy instrumencie", uk: "Сам за інструментом", ur: "خود ساز پر", tr: "Tuşların Başında", ar: "على الآلة بنفسك"
    },
    desc: {
      de: "10 aktive Spielaufgaben gelöst (Intervalle, Akkorde oder Tonleitern selbst gespielt).",
      en: "Solved 10 active playing tasks (played intervals, chords, or scales yourself).",
      fr: "Tu as réussi 10 tâches de jeu actif (intervalles, accords ou gammes joués toi-même).",
      es: "Has resuelto 10 tareas tocando tú mismo (intervalos, acordes o escalas).",
      it: "Hai risolto 10 compiti suonando in prima persona (intervalli, accordi o scale).",
      pl: "Rozwiązano 10 aktywnych zadań gry (interwały, akordy lub skale zagrane samodzielnie).",
      uk: "Виконано 10 активних ігрових завдань (інтервали, акорди або гами зіграно власноруч).",
      ur: "خود بجا کر 10 مشقیں (انٹرولز، کورڈز یا اسکیلز) حل کیں۔",
      tr: "10 aktif çalma görevini (aralıklar, akorlar veya diziler) kendin çalarak çözdün.",
      ar: "أتممت 10 مهام عزف فعلي (مسافات أو تآلفات أو سلالم عزفتها بنفسك)."
    }
  },

  // ===== 3. PRÜFUNGEN =====
  "exam-first": {
    title: {
      de: "Feuertaufe", en: "First Exam", fr: "Premier examen", es: "Primer examen",
      it: "Primo esame", pl: "Pierwszy egzamin", uk: "Перший іспит", ur: "پہلا امتحان", tr: "İlk Sınav", ar: "الاختبار الأول"
    },
    desc: {
      de: "Deine erste Kategorie-Prüfung mit mindestens 80 % bestanden.",
      en: "Passed your first category exam with at least 80%.",
      fr: "Tu as réussi ton premier examen de catégorie avec au moins 80 %.",
      es: "Has aprobado tu primer examen de categoría con al menos 80 %.",
      it: "Hai superato il tuo primo esame di categoria con almeno l’80%.",
      pl: "Zdano pierwszy egzamin kategorii z wynikiem co najmniej 80%.",
      uk: "Складено перший іспит категорії щонайменше на 80%.",
      ur: "کم از کم 80% کے ساتھ اپنا پہلا امتحان پاس کیا۔",
      tr: "İlk kategori sınavını en az %80 başarıyla geçtin.",
      ar: "نجحت في أول اختبار فئة بنسبة لا تقل عن 80%."
    }
  },
  "exam-allrounder": {
    title: {
      de: "Allrounder", en: "All-Rounder", fr: "Polyvalent", es: "Todoterreno",
      it: "Polivalente", pl: "Wszechstronny", uk: "Універсал", ur: "آل راؤنڈر", tr: "Çok Yönlü", ar: "متعدد المواهب"
    },
    desc: {
      de: "Prüfungen in 3 verschiedenen Kategorien bestanden (≥ 80 %).",
      en: "Passed exams in 3 different categories (≥ 80%).",
      fr: "Tu as réussi des examens dans 3 catégories différentes (≥ 80 %).",
      es: "Has aprobado exámenes en 3 categorías distintas (≥ 80 %).",
      it: "Hai superato esami in 3 categorie diverse (≥ 80%).",
      pl: "Zdano egzaminy w 3 różnych kategoriach (≥ 80%).",
      uk: "Складено іспити в 3 різних категоріях (≥ 80%).",
      ur: "3 مختلف زمروں میں امتحانات پاس کیے (≥ 80%)۔",
      tr: "3 farklı kategoride sınavları geçtin (≥ %80).",
      ar: "نجحت في اختبارات 3 فئات مختلفة (≥ 80%)."
    }
  },
  "exam-perfect": {
    title: {
      de: "Goldenes Ohr", en: "Golden Ear", fr: "Oreille d’or", es: "Oído de oro",
      it: "Orecchio d’oro", pl: "Złote ucho", uk: "Золотий слух", ur: "سنہری کان", tr: "Altın Kulak", ar: "الأذن الذهبية"
    },
    desc: {
      de: "Eine Kategorie-Prüfung mit vollen 100 % abgeschlossen.",
      en: "Finished a category exam with a spotless 100%.",
      fr: "Tu as terminé un examen de catégorie avec 100 %.",
      es: "Has completado un examen de categoría con un 100 %.",
      it: "Hai completato un esame di categoria con il 100%.",
      pl: "Ukończono egzamin kategorii z pełnym wynikiem 100%.",
      uk: "Завершено іспит категорії з результатом 100%.",
      ur: "کسی زمرے کے امتحان میں مکمل 100% حاصل کیے۔",
      tr: "Bir kategori sınavını tam %100 ile tamamladın.",
      ar: "أتممت اختبار فئة بنتيجة كاملة 100%."
    }
  },
  "exam-notation-pro": {
    title: {
      de: "Notations-Kenner", en: "Notation Scholar", fr: "As de la notation", es: "Maestro de notación",
      it: "Maestro di notazione", pl: "Znawca notacji", uk: "Майстер нотопису", ur: "نوٹیشن عالم", tr: "Nota Bilgini", ar: "عالم التدوين"
    },
    desc: {
      de: "Die Prüfungsstufe „Symbole, Begriffe & Ablauf“ bestanden (≥ 80 %).",
      en: "Passed the “Symbols, Terms & Roadmaps” notation exam (≥ 80%).",
      fr: "Tu as réussi l’examen « Symboles, termes & structure » (≥ 80 %).",
      es: "Has aprobado el examen «Símbolos, términos y forma» (≥ 80 %).",
      it: "Hai superato l’esame «Simboli, termini e forma» (≥ 80%).",
      pl: "Zdano egzamin „Symbole, pojęcia i przebieg” (≥ 80%).",
      uk: "Складено іспит «Символи, терміни та форма» (≥ 80%).",
      ur: "’علامات، اصطلاحات اور ترتیب‘ کا امتحان پاس کیا (≥ 80%)۔",
      tr: "«Semboller, Terimler ve Akış» nota sınavını geçtin (≥ %80).",
      ar: "نجحت في اختبار «الرموز والمصطلحات ومسار المدونة» (≥ 80%)."
    }
  },
  "exam-five-total": {
    title: {
      de: "Prüfungs-Routine", en: "Exam Routine", fr: "Habitué des examens", es: "Rutina de examen",
      it: "Abitudine agli esami", pl: "Egzaminacyjna rutyna", uk: "Іспитова впевненість", ur: "امتحانی مہارت", tr: "Sınav Rutini", ar: "خبرة الاختبارات"
    },
    desc: {
      de: "Insgesamt 5 Prüfungen bestanden (≥ 80 %).",
      en: "Passed a total of 5 exams (≥ 80%).",
      fr: "Tu as réussi 5 examens au total (≥ 80 %).",
      es: "Has aprobado 5 exámenes en total (≥ 80 %).",
      it: "Hai superato 5 esami in totale (≥ 80%).",
      pl: "Zdano łącznie 5 egzaminów (≥ 80%).",
      uk: "Успішно складено 5 іспитів загалом (≥ 80%).",
      ur: "کل 5 امتحانات کامیابی سے پاس کیے (≥ 80%)۔",
      tr: "Toplamda 5 sınavı başarıyla geçtin (≥ %80).",
      ar: "نجحت في 5 اختبارات إجمالاً (≥ 80%)."
    }
  },
  "exam-strict-pass": {
    title: {
      de: "Prüfungsreif", en: "Exam Ready", fr: "Conditions réelles", es: "Bajo presión",
      it: "Pronto per l’esame", pl: "Gotowy na egzamin", uk: "Як на справжньому іспиті", ur: "سخت امتحان میں کامیاب", tr: "Sınava Hazır", ar: "جاهز للاختبار الصارم"
    },
    desc: {
      de: "Eine Prüfung unter strengen Bedingungen bestanden (Feedback am Ende & max. 2× Hören).",
      en: "Passed an exam under strict rules (end-of-exam feedback & max 2 listens).",
      fr: "Tu as réussi un examen en mode strict (résultat à la fin et 2 écoutes max.).",
      es: "Has aprobado un examen estricto (corrección al final y máx. 2 escuchas).",
      it: "Hai superato un esame rigoroso (esito alla fine e max 2 ascolti).",
      pl: "Zdano egzamin w trybie ścisłym (wyniki na końcu i maks. 2 odsłuchy).",
      uk: "Складено іспит у суворому режимі (перевірка в кінці та макс. 2 прослуховування).",
      ur: "سخت شرائط (آخر میں نتیجہ اور زیادہ سے زیادہ 2 بار سننا) کے تحت امتحان پاس کیا۔",
      tr: "Sıkı koşullarda (sonda geri bildirim ve en fazla 2 dinleme) bir sınavı geçtin.",
      ar: "نجحت في اختبار بشروط صارمة (تقييم في النهاية وحد أقصى مرتين للاستماع)."
    }
  },
  "exam-six-categories": {
    title: {
      de: "Breit aufgestellt", en: "Broad Mastery", fr: "Large maîtrise", es: "Dominio amplio",
      it: "Ampia padronanza", pl: "Szerokie horyzonty", uk: "Широка майстерність", ur: "وسیع مہارت", tr: "Geniş Uzmanlık", ar: "إتقان واسع"
    },
    desc: {
      de: "Prüfungen in 6 verschiedenen Kategorien bestanden (≥ 80 %).",
      en: "Passed exams in 6 different categories (≥ 80%).",
      fr: "Tu as réussi des examens dans 6 catégories différentes (≥ 80 %).",
      es: "Has aprobado exámenes en 6 categorías distintas (≥ 80 %).",
      it: "Hai superato esami in 6 categorie diverse (≥ 80%).",
      pl: "Zdano egzaminy w 6 różnych kategoriach (≥ 80%).",
      uk: "Складено іспити в 6 різних категоріях (≥ 80%).",
      ur: "6 مختلف زمروں میں امتحانات پاس کیے (≥ 80%)۔",
      tr: "6 farklı kategoride sınavları geçtin (≥ %80).",
      ar: "نجحت في اختبارات 6 فئات مختلفة (≥ 80%)."
    }
  },
  "exam-complete-all": {
    title: {
      de: "Vollendete Hörbildung", en: "Complete Ear", fr: "Oreille accomplie", es: "Oído completo",
      it: "Orecchio completo", pl: "Pełny słuch", uk: "Досконалий слух", ur: "مکمل سماعت", tr: "Eksiksiz Kulak", ar: "الأذن المتكاملة"
    },
    desc: {
      de: "In allen 9 Kategorien mindestens eine Prüfung bestanden (≥ 80 %).",
      en: "Passed at least one exam in all 9 categories (≥ 80%).",
      fr: "Tu as réussi au moins un examen dans chacune des 9 catégories (≥ 80 %).",
      es: "Has aprobado al menos un examen en las 9 categorías (≥ 80 %).",
      it: "Hai superato almeno un esame in tutte e 9 le categorie (≥ 80%).",
      pl: "Zdano co najmniej jeden egzamin we wszystkich 9 kategoriach (≥ 80%).",
      uk: "Складено щонайменше один іспит у всіх 9 категоріях (≥ 80%).",
      ur: "تمام 9 زمروں میں کم از کم ایک امتحان پاس کیا (≥ 80%)۔",
      tr: "9 kategorinin tamamında en az bir sınavı geçtin (≥ %80).",
      ar: "نجحت في اختبار واحد على الأقل في جميع الفئات التسع (≥ 80%)."
    }
  },

  // ===== 4. GEWOHNHEIT & STIL =====
  "days-3": {
    title: {
      de: "Dranbleiber", en: "Staying Curious", fr: "Régulier", es: "Constante",
      it: "Costante", pl: "Konsekwentny", uk: "Наполегливий", ur: "مستقل مزاج", tr: "İstikrarlı", ar: "مثابر"
    },
    desc: {
      de: "An 3 verschiedenen Tagen geübt – ganz ohne Serien-Zwang.",
      en: "Practiced on 3 different days — with zero streak pressure.",
      fr: "Tu t’es entraîné sur 3 jours différents — sans pression de série.",
      es: "Has practicado en 3 días distintos — sin presión de rachas.",
      it: "Ti sei allenato in 3 giorni diversi — senza alcuna pressione.",
      pl: "Ćwiczono w 3 różne dni — bez presji codziennych serii.",
      uk: "Заняття в 3 різні дні — без жодного тиску серій.",
      ur: "بغیر کسی دباؤ کے 3 مختلف دنوں میں مشق کی۔",
      tr: "Seri baskısı olmadan 3 farklı günde çalıştın.",
      ar: "تدرّبت في 3 أيام مختلفة — بلا أي ضغط للسلاسل اليومية."
    }
  },
  "days-7": {
    title: {
      de: "Wochen-Rhythmus", en: "Weekly Rhythm", fr: "Rythme hebdo", es: "Ritmo semanal",
      it: "Ritmo settimanale", pl: "Tygodniowy rytm", uk: "Тижневий ритм", ur: "ہفتہ وار روانی", tr: "Haftalık Ritim", ar: "إيقاع أسبوعي"
    },
    desc: {
      de: "An 7 verschiedenen Tagen insgesamt geübt – Pausen unterbrechen nichts.",
      en: "Practiced on 7 different days total — breaks never reset your progress.",
      fr: "Tu t’es entraîné sur 7 jours différents — les pauses ne font rien perdre.",
      es: "Has practicado en 7 días en total — las pausas no borran nada.",
      it: "Ti sei allenato in 7 giorni in totale — le pause non azzerano nulla.",
      pl: "Ćwiczono łącznie w 7 różnych dni — przerwy niczego nie resetują.",
      uk: "Заняття в 7 різних днів загалом — паузи нічого не обнуляють.",
      ur: "کل 7 مختلف دنوں میں مشق کی — وقفے سے کچھ ضائع نہیں ہوتا۔",
      tr: "Toplamda 7 farklı günde çalıştın — molalar hiçbir şeyi sıfırlamaz.",
      ar: "تدرّبت في 7 أيام مختلفة إجمالاً — الاستراحات لا تصفّر تقدمك أبداً."
    }
  },
  "days-21": {
    title: {
      de: "Musik im Alltag", en: "Everyday Music", fr: "Musique au quotidien", es: "Música diaria",
      it: "Musica quotidiana", pl: "Muzyka na co dzień", uk: "Музика щодня", ur: "روزمرہ موسیقی", tr: "Günlük Müzik", ar: "موسيقى يومية"
    },
    desc: {
      de: "An 21 verschiedenen Tagen insgesamt mit Lauscher geübt.",
      en: "Practiced with Lauscher on 21 different days total.",
      fr: "Tu t’es entraîné avec Lauscher sur 21 jours différents.",
      es: "Has practicado con Lauscher en 21 días distintos.",
      it: "Ti sei allenato con Lauscher in 21 giorni diversi.",
      pl: "Ćwiczono z Lauscher w 21 różnych dni.",
      uk: "Заняття з Lauscher у 21 різний день.",
      ur: "Lauscher کے ساتھ کل 21 مختلف دنوں میں مشق کی۔",
      tr: "Toplamda 21 farklı günde Lauscher ile çalıştın.",
      ar: "تدرّبت مع Lauscher في 21 يوماً مختلفاً إجمالاً."
    }
  },
  "personal-style": {
    title: {
      de: "Eigener Stil", en: "Personal Touch", fr: "Touche personnelle", es: "Estilo propio",
      it: "Stile personale", pl: "Własny styl", uk: "Власний стиль", ur: "ذاتی انداز", tr: "Kendi Tarzın", ar: "لمسة شخصية"
    },
    desc: {
      de: "Ein eigenes Farbtheme gestaltet oder einen persönlichen Übe-Mix angelegt.",
      en: "Created a custom color theme or saved your own practice mix.",
      fr: "Tu as créé ton propre thème de couleurs ou un mix personnalisé.",
      es: "Has creado tu propio tema de colores o un mix personal.",
      it: "Hai creato un tema colori personale o un mix su misura.",
      pl: "Stworzono własny motyw kolorystyczny lub osobisty miks ćwiczeń.",
      uk: "Створено власну кольорову тему або персональний мікс вправ.",
      ur: "اپنی رنگین تھیم بنائی یا ذاتی مشقی مکس محفوظ کیا۔",
      tr: "Kendi renk temanı tasarladın veya kişisel bir çalışma karışımı kaydettin.",
      ar: "صممت سمة ألوان خاصة بك أو حفظت مزيج تدريب شخصياً."
    }
  },
  "days-50": {
    title: {
      de: "Fester Klang-Begleiter", en: "Trusted Companion", fr: "Compagnon fidèle", es: "Compañero fiel",
      it: "Compagno fedele", pl: "Wierny towarzysz", uk: "Вірний супутник", ur: "مستقل ساتھی", tr: "Sadık Yol Arkadaşı", ar: "رفيق الموسيقى"
    },
    desc: {
      de: "An 50 verschiedenen Tagen insgesamt mit Lauscher geübt.",
      en: "Practiced with Lauscher on 50 different days total.",
      fr: "Tu t’es entraîné avec Lauscher sur 50 jours différents.",
      es: "Has practicado con Lauscher en 50 días distintos.",
      it: "Ti sei allenato con Lauscher in 50 giorni diversi.",
      pl: "Ćwiczono z Lauscher w 50 różnych dni.",
      uk: "Заняття з Lauscher у 50 різних днів.",
      ur: "Lauscher کے ساتھ کل 50 مختلف دنوں میں مشق کی۔",
      tr: "Toplamda 50 farklı günde Lauscher ile çalıştın.",
      ar: "تدرّبت مع Lauscher في 50 يوماً مختلفاً إجمالاً."
    }
  },
  "day-time-15": {
    title: {
      de: "Fokus-Viertelstunde", en: "Focused Quarter Hour", fr: "Quart d’heure concentré", es: "Cuarto de hora enfocado",
      it: "Quarto d’ora concentrato", pl: "Skupiony kwadrans", uk: "Зосереджена чверть години", ur: "یکسو پندرہ منٹ", tr: "Odaklı Çeyrek Saat", ar: "ربع ساعة بتركيز"
    },
    desc: {
      de: "An einem Tag 15 Minuten aktiv geübt.",
      en: "Practiced actively for 15 minutes in a single day.",
      fr: "Tu t’es entraîné activement 15 minutes en une journée.",
      es: "Has practicado activamente 15 minutos en un solo día.",
      it: "Ti sei allenato attivamente per 15 minuti in un solo giorno.",
      pl: "Aktywne ćwiczenie przez 15 minut jednego dnia.",
      uk: "Активні заняття протягом 15 хвилин за один день.",
      ur: "ایک ہی دن میں 15 منٹ فعال مشق کی۔",
      tr: "Tek bir günde 15 dakika aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة 15 دقيقة في يوم واحد."
    }
  },
  "day-time-30": {
    title: {
      de: "Halbe Stunde im Flow", en: "Half an Hour in Flow", fr: "Demi-heure dans le flow", es: "Media hora en racha",
      it: "Mezz’ora nel flusso", pl: "Pół godziny w rytmie", uk: "Пів години в потоці", ur: "آدھا گھنٹہ روانی میں", tr: "Akışta Yarım Saat", ar: "نصف ساعة من الانسجام"
    },
    desc: {
      de: "An einem Tag 30 Minuten aktiv geübt.",
      en: "Practiced actively for 30 minutes in a single day.",
      fr: "Tu t’es entraîné activement 30 minutes en une journée.",
      es: "Has practicado activamente 30 minutos en un solo día.",
      it: "Ti sei allenato attivamente per 30 minuti in un solo giorno.",
      pl: "Aktywne ćwiczenie przez 30 minut jednego dnia.",
      uk: "Активні заняття протягом 30 хвилин за один день.",
      ur: "ایک ہی دن میں 30 منٹ فعال مشق کی۔",
      tr: "Tek bir günde 30 dakika aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة 30 دقيقة في يوم واحد."
    }
  },
  "day-time-60": {
    title: {
      de: "Volle Übestunde", en: "Full Practice Hour", fr: "Heure complète", es: "Hora completa",
      it: "Ora piena di pratica", pl: "Pełna godzina ćwiczeń", uk: "Повна година практики", ur: "مکمل مشقی گھنٹہ", tr: "Tam Bir Çalışma Saati", ar: "ساعة تدريب كاملة"
    },
    desc: {
      de: "An einem Tag eine ganze Stunde aktiv geübt.",
      en: "Practiced actively for a full hour in a single day.",
      fr: "Tu t’es entraîné activement une heure entière en une journée.",
      es: "Has practicado activamente una hora entera en un solo día.",
      it: "Ti sei allenato attivamente per un’ora intera in un solo giorno.",
      pl: "Aktywne ćwiczenie przez pełną godzinę jednego dnia.",
      uk: "Активні заняття протягом цілої години за один день.",
      ur: "ایک ہی دن میں پورا ایک گھنٹہ فعال مشق کی۔",
      tr: "Tek bir günde tam bir saat aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة ساعة كاملة في يوم واحد."
    }
  },
  "day-time-120": {
    title: {
      de: "Klang-Marathon", en: "Sound Marathon", fr: "Marathon sonore", es: "Maratón sonoro",
      it: "Maratona sonora", pl: "Dźwiękowy maraton", uk: "Звуковий марафон", ur: "صوتی میراتھن", tr: "Ses Maratonu", ar: "ماراثون الأصوات"
    },
    desc: {
      de: "An einem Tag zwei Stunden aktiv geübt.",
      en: "Practiced actively for two hours in a single day.",
      fr: "Tu t’es entraîné activement deux heures en une journée.",
      es: "Has practicado activamente dos horas en un solo día.",
      it: "Ti sei allenato attivamente per due ore in un solo giorno.",
      pl: "Aktywne ćwiczenie przez dwie godziny jednego dnia.",
      uk: "Активні заняття протягом двох годин за один день.",
      ur: "ایک ہی دن میں دو گھنٹے فعال مشق کی۔",
      tr: "Tek bir günde iki saat aktif çalıştın.",
      ar: "تدرّبت بنشاط لمدة ساعتين في يوم واحد."
    }
  },
  "solved-50": {
    title: {
      de: "Warmgespielt", en: "Warmed Up", fr: "Bien lancé", es: "En marcha",
      it: "Ben avviato", pl: "Rozgrzany", uk: "У гарній формі", ur: "گرما گرم آغاز", tr: "Isınma Tamam", ar: "إحماء ناجح"
    },
    desc: {
      de: "50 Übungsaufgaben insgesamt gelöst.",
      en: "Solved 50 practice exercises in total.",
      fr: "Tu as résolu 50 exercices au total.",
      es: "Has resuelto 50 ejercicios en total.",
      it: "Hai risolto 50 esercizi in totale.",
      pl: "Rozwiązano łącznie 50 zadań ćwiczeniowych.",
      uk: "Загалом виконано 50 навчальних вправ.",
      ur: "کل 50 مشقی سوالات حل کیے۔",
      tr: "Toplamda 50 alıştırma görevini çözdün.",
      ar: "أتممت 50 تمريناً تدريبياً إجمالاً."
    }
  },
  "solved-250": {
    title: {
      de: "Fleißiges Ohr", en: "Dedicated Ear", fr: "Oreille assidue", es: "Oído constante",
      it: "Orecchio allenato", pl: "Pilne ucho", uk: "Старанний слух", ur: "محنتی سماعت", tr: "Çalışkan Kulak", ar: "أذن مجتهدة"
    },
    desc: {
      de: "250 Übungsaufgaben insgesamt gelöst.",
      en: "Solved 250 practice exercises in total.",
      fr: "Tu as résolu 250 exercices au total.",
      es: "Has resuelto 250 ejercicios en total.",
      it: "Hai risolto 250 esercizi in totale.",
      pl: "Rozwiązano łącznie 250 zadań ćwiczeniowych.",
      uk: "Загалом виконано 250 навчальних вправ.",
      ur: "کل 250 مشقی سوالات حل کیے۔",
      tr: "Toplamda 250 alıştırma görevini çözdün.",
      ar: "أتممت 250 تمريناً تدريبياً إجمالاً."
    }
  },
  "solved-1000": {
    title: {
      de: "Tausend Klänge", en: "Thousand Sounds", fr: "Mille sons", es: "Mil sonidos",
      it: "Mille suoni", pl: "Tysiąc dźwięków", uk: "Тисяча звуків", ur: "ہزاروں سُر", tr: "Bin Ses", ar: "ألف صوت"
    },
    desc: {
      de: "1.000 Übungsaufgaben insgesamt in Lauscher gelöst.",
      en: "Solved 1,000 practice exercises in Lauscher.",
      fr: "Tu as résolu 1 000 exercices dans Lauscher.",
      es: "Has resuelto 1.000 ejercicios en Lauscher.",
      it: "Hai risolto 1.000 esercizi in Lauscher.",
      pl: "Rozwiązano 1000 zadań ćwiczeniowych w Lauscher.",
      uk: "Виконано 1 000 навчальних вправ у Lauscher.",
      ur: "Lauscher میں کل 1,000 مشقی سوالات حل کیے۔",
      tr: "Lauscher’da toplam 1.000 alıştırma görevini çözdün.",
      ar: "أتممت 1000 تمرين تدريبي في Lauscher."
    }
  }
};

const ACHIEVEMENT_TITLES_I18N = {
  "none": {
    de: "Kein Titel", en: "No title", fr: "Aucun titre", es: "Sin título",
    it: "Nessun titolo", pl: "Bez tytułu", uk: "Без звання", ur: "کوئی لقب نہیں", tr: "Unvan yok", ar: "بلا لقب"
  },
  "title-explorer": {
    de: "Klangforscher", en: "Sound Explorer", fr: "Explorateur sonore", es: "Explorador sonoro",
    it: "Esploratore sonoro", pl: "Odkrywca brzmień", uk: "Дослідник звуку", ur: "آواز کا کھوجی", tr: "Ses Kaşifi", ar: "مستكشف الأصوات"
  },
  "title-allworlds": {
    de: "Weltenkenner", en: "World Listener", fr: "Citoyen sonore", es: "Conocedor sonoro",
    it: "Conoscitore sonoro", pl: "Znawca brzmień", uk: "Знавець світів", ur: "صوتی جہاں شناس", tr: "Ses Gezgini", ar: "عارف العوالم"
  },
  "title-scholar": {
    de: "Theorie-Kenner", en: "Theory Scholar", fr: "Érudit musical", es: "Erudito musical",
    it: "Studioso musicale", pl: "Teoretyk", uk: "Знавець теорії", ur: "عالمِ موسیقی", tr: "Teori Uzmanı", ar: "باحث موسيقي"
  },
  "title-ear": {
    de: "Feinohr", en: "Fine Ear", fr: "Oreille fine", es: "Oído fino",
    it: "Orecchio fine", pl: "Wrażliwe ucho", uk: "Тонкий слух", ur: "باریک بین سماعت", tr: "İnce Kulak", ar: "أذن مرهفة"
  },
  "title-virtuoso": {
    de: "Klang-Virtuose", en: "Sound Virtuoso", fr: "Virtuose sonore", es: "Virtuoso sonoro",
    it: "Virtuoso del suono", pl: "Wirtuoz dźwięku", uk: "Віртуоз звуку", ur: "صوتی استاد", tr: "Ses Virtüözü", ar: "بارع الصوت"
  },
  "title-harmony": {
    de: "Harmonie-Kenner", en: "Harmony Maven", fr: "Maître d’harmonie", es: "Guía armónico",
    it: "Esperto d’armonia", pl: "Znawca harmonii", uk: "Знавець гармонії", ur: "ہم آہنگی ماہر", tr: "Armoni Ustası", ar: "خبير الهارموني"
  },
  "title-modes": {
    de: "Tonarten-Wanderer", en: "Modal Nomad", fr: "Voyageur modal", es: "Viajero modal",
    it: "Nomade modale", pl: "Wędrowiec modalny", uk: "Мандрівник ладами", ur: "موڈل سیاح", tr: "Mod Gezgini", ar: "رحّالة المقامات"
  },
  "title-studio": {
    de: "Tonmeister", en: "Sound Engineer", fr: "Ingénieur du son", es: "Ingeniero de sonido",
    it: "Tecnico del suono", pl: "Reżyser dźwięku", uk: "Звукорежисер", ur: "ساؤنڈ انجینئر", tr: "Ses Mühendisi", ar: "مهندس الصوت"
  },
  "title-soundstage": {
    de: "Mix-Architekt", en: "Mix Architect", fr: "Architecte du mix", es: "Arquitecto de mezcla",
    it: "Architetto del mix", pl: "Architekt miksu", uk: "Архітектор міксу", ur: "مکس معمار", tr: "Miks Mimarı", ar: "مهندس المزيج"
  },
  "title-reader": {
    de: "Blattleser", en: "Sight-Reader", fr: "Lecteur à vue", es: "Lector a vista",
    it: "Lettore a prima vista", pl: "Czytacz a vista", uk: "Читець із листа", ur: "نوٹیشن قاری", tr: "Deşifre Ustası", ar: "قارئ النوتة"
  },
  "title-groove": {
    de: "Groove-Anker", en: "Groove Anchor", fr: "Ancre du groove", es: "Ancla del groove",
    it: "Ancora del groove", pl: "Kotwica groove’u", uk: "Опора груву", ur: "گروو اینکر", tr: "Groove Çapası", ar: "مرساة الإيقاع"
  },
  "title-meter": {
    de: "Taktmeister", en: "Timekeeper", fr: "Maître du tempo", es: "Maestro del compás",
    it: "Maestro del tempo", pl: "Mistrz taktu", uk: "Майстер ритму", ur: "تال کا استاد", tr: "Ritim Ustası", ar: "سيد الإيقاع"
  },
  "title-voice": {
    de: "Stimmkünstler", en: "Vocalist", fr: "Artiste vocal", es: "Artista vocal",
    it: "Artista vocale", pl: "Wokalista", uk: "Майстер голосу", ur: "آواز کا فنکار", tr: "Ses Sanatçısı", ar: "فنان صوتي"
  },
  "title-player": {
    de: "Tasten-Kenner", en: "Key Player", fr: "Instrumentiste", es: "Intérprete",
    it: "Strumentista", pl: "Instrumentalista", uk: "Виконавець", ur: "ساز نواز", tr: "İcracı", ar: "عازف ماهر"
  },
  "title-gold": {
    de: "Goldenes Ohr", en: "Golden Ear", fr: "Oreille d’or", es: "Oído de oro",
    it: "Orecchio d’oro", pl: "Złote ucho", uk: "Золотий слух", ur: "سنہری کان", tr: "Altın Kulak", ar: "الأذن الذهبية"
  },
  "title-allrounder": {
    de: "Allrounder", en: "All-Rounder", fr: "Polyvalent", es: "Todoterreno",
    it: "Polivalente", pl: "Wszechstronny", uk: "Універсал", ur: "آل راؤنڈر", tr: "Çok Yönlü", ar: "متعدد المواهب"
  },
  "title-master": {
    de: "Meisterschüler", en: "Honors Ear", fr: "Lauréat", es: "Estudiante distinguido",
    it: "Allievo modello", pl: "Prymus", uk: "Відмінник", ur: "ممتاز طالب علم", tr: "Onur Öğrencisi", ar: "طالب متفوق"
  },
  "title-kapellmeister": {
    de: "Kapellmeister", en: "Maestro", fr: "Chef d’orchestre", es: "Maestro",
    it: "Maestro", pl: "Kapelmistrz", uk: "Капельмейстер", ur: "مایسترو", tr: "Maestro", ar: "مايسترو"
  },
  "title-steady": {
    de: "Dranbleiber", en: "Steady Learner", fr: "Persévérant", es: "Constante",
    it: "Costante", pl: "Wytrwały", uk: "Наполегливий", ur: "مستقل مزاج", tr: "İstikrarlı", ar: "متعلم مثابر"
  },
  "title-grandmaster": {
    de: "Klang-Meister", en: "Master of Sound", fr: "Maître du son", es: "Maestro del sonido",
    it: "Maestro del suono", pl: "Mistrz dźwięku", uk: "Майстер звуку", ur: "صوت کا استاد", tr: "Ses Üstadı", ar: "أستاذ الصوت"
  }
};

const ACHIEVEMENTS_UI_I18N = {
  groupAll:      { de: "Alle", en: "All", fr: "Tout", es: "Todo", it: "Tutti", pl: "Wszystkie", uk: "Усі", ur: "سب", tr: "Tümü", ar: "الكل" },
  groupExplore:  { de: "Entdecker", en: "Explorer", fr: "Découverte", es: "Exploración", it: "Scoperta", pl: "Odkrywca", uk: "Відкриття", ur: "تلاش", tr: "Keşif", ar: "الاستكشاف" },
  groupMusic:    { de: "Gehör & Harmonie", en: "Ear & Harmony", fr: "Oreille & Harmonie", es: "Oído y armonía", it: "Orecchio e armonia", pl: "Słuch i harmonia", uk: "Слух і гармонія", ur: "سماعت اور ہم آہنگی", tr: "Kulak ve Armoni", ar: "السمع والهارموني" },
  groupCraft:    { de: "Notation & Aktiv", en: "Notation & Active", fr: "Notation & Pratique", es: "Notación y práctica", it: "Notazione e pratica", pl: "Notacja i gra", uk: "Нотація та гра", ur: "نوٹیشن اور عمل", tr: "Notasyon ve Uygulama", ar: "التدوين والعزف" },
  groupExams:    { de: "Prüfungen", en: "Exams", fr: "Examens", es: "Exámenes", it: "Esami", pl: "Egzaminy", uk: "Іспити", ur: "امتحانات", tr: "Sınavlar", ar: "الاختبارات" },
  groupHabit:    { de: "Gewohnheit", en: "Habit", fr: "Habitude", es: "Hábito", it: "Abitudine", pl: "Nawyk", uk: "Звичка", ur: "عادت", tr: "Alışkanlık", ar: "العادة" },
  statusAll:     { de: "Alle", en: "All", fr: "Tous", es: "Todos", it: "Tutti", pl: "Wszystkie", uk: "Усі", ur: "سب", tr: "Tümü", ar: "الكل" },
  statusOpen:    { de: "Offen", en: "Open", fr: "En cours", es: "Pendientes", it: "Da sbloccare", pl: "Do zdobycia", uk: "Відкриті", ur: "باقی", tr: "Açık", ar: "المتبقية" },
  statusUnlocked:{ de: "Erreicht", en: "Unlocked", fr: "Obtenus", es: "Logrados", it: "Ottenuti", pl: "Zdobyte", uk: "Отримані", ur: "حاصل شدہ", tr: "Kazanılan", ar: "المكتملة" },
  nextUpHeading: { de: "Kurz vor dem Ziel", en: "Almost there", fr: "Presque atteint", es: "Casi logrado", it: "Quasi raggiunto", pl: "Już blisko", uk: "Майже біля мети", ur: "منزل کے قریب", tr: "Hedefe Çok Yakın", ar: "على وشك الإنجاز" },
  emptyFilter:   { de: "In dieser Ansicht gibt es gerade keine Einträge.", en: "No milestones match this filter right now.", fr: "Aucun jalon dans cette vue pour le moment.", es: "No hay logros en esta vista por ahora.", it: "Nessun traguardo in questa vista al momento.", pl: "Brak kamieni milowych w tym widoku.", uk: "У цьому фільтрі наразі немає досягнень.", ur: "اس منظر میں ابھی کوئی سنگِ میل نہیں۔", tr: "Bu görünümde şu an dönüm noktası yok.", ar: "لا توجد إنجازات في هذا العرض حالياً." },
  toastPrefix:   { de: "Meilenstein:", en: "Milestone:", fr: "Jalon :", es: "Logro:", it: "Traguardo:", pl: "Kamień milowy:", uk: "Досягнення:", ur: "سنگِ میل:", tr: "Dönüm noktası:", ar: "إنجاز:" },
  toastMore:     { de: "(+{n} weitere)", en: "(+{n} more)", fr: "(+{n} autres)", es: "(+{n} más)", it: "(+{n} altri)", pl: "(+{n} więcej)", uk: "(ще +{n})", ur: "(+{n} مزید)", tr: "(+{n} daha)", ar: "(+{n} أخرى)" },
  bonusToast:    { de: "Bonus-Theme freigeschaltet:", en: "Bonus theme unlocked:", fr: "Thème bonus débloqué :", es: "Tema extra desbloqueado:", it: "Tema bonus sbloccato:", pl: "Odblokowano motyw bonusowy:", uk: "Відкрито бонусну тему:", ur: "بونس تھیم کھل گئی:", tr: "Bonus tema açıldı:", ar: "تم فتح سمة إضافية:" },
  bonusHeading:  { de: "Freischaltbare Bonus-Themes", en: "Unlockable Bonus Themes", fr: "Thèmes bonus à débloquer", es: "Temas extra desbloqueables", it: "Temi bonus sbloccabili", pl: "Bonusowe motywy do odblokowania", uk: "Бонусні теми за досягнення", ur: "کھولنے کے قابل بونس تھیمز", tr: "Açılabilir Bonus Temalar", ar: "سمات إضافية قابلة للفتح" },
  lockAt:        { de: "Ab {n} Meilensteinen", en: "At {n} milestones", fr: "Dès {n} jalons", es: "Con {n} logros", it: "Con {n} traguardi", pl: "Od {n} osiągnięć", uk: "Від {n} досягнень", ur: "{n} سنگِ میل پر", tr: "{n} dönüm noktasından itibaren", ar: "عند {n} إنجازات" },
  lockNeedMore:  { de: "Noch {n} Meilensteine bis zu diesem Bonus-Theme.", en: "{n} more milestones to unlock this bonus theme.", fr: "Encore {n} jalons pour débloquer ce thème bonus.", es: "Faltan {n} logros para desbloquear este tema.", it: "Mancano {n} traguardi per sbloccare questo tema.", pl: "Jeszcze {n} osiągnięć do odblokowania tego motywu.", uk: "Ще {n} досягнень до відкриття цієї теми.", ur: "اس بونس تھیم کے لیے مزید {n} سنگِ میل درکار ہیں۔", tr: "Bu bonus tema için {n} dönüm noktası daha gerekli.", ar: "يتبقى {n} إنجازات لفتح هذه السمة الإضافية." },
  unlockedWord:  { de: "Freigeschaltet", en: "Unlocked", fr: "Débloqué", es: "Desbloqueado", it: "Sbloccato", pl: "Odblokowano", uk: "Відкрито", ur: "کھل گیا", tr: "Açıldı", ar: "مفتوحة" },
  titleLabel:    { de: "Freigeschalteter Profil-Titel", en: "Unlocked Profile Title", fr: "Titre de profil débloqué", es: "Título de perfil desbloqueado", it: "Titolo profilo sbloccato", pl: "Odblokowany tytuł profilu", uk: "Відкрите звання профілю", ur: "کھلا ہوا پروفائل لقب", tr: "Açılan Profil Unvanı", ar: "لقب الملف الشخصي المفتوح" },
  hiddenNote:    { de: "Meilensteine & Benachrichtigungen sind ausgeblendet. Du kannst sie jederzeit wieder einschalten.", en: "Milestones & notifications are hidden. You can turn them back on anytime.", fr: "Les jalons et notifications sont masqués. Tu peux les réactiver à tout moment.", es: "Los logros y avisos están ocultos. Puedes volver a activarlos cuando quieras.", it: "Traguardi e avvisi sono nascosti. Puoi riattivarli in qualsiasi momento.", pl: "Osiągnięcia i powiadomienia są ukryte. Możesz je włączyć ponownie w każdej chwili.", uk: "Досягнення та сповіщення приховано. Їх можна ввімкнути знову будь-коли.", ur: "سنگِ میل اور اطلاعات چھپائی گئی ہیں۔ آپ انہیں کسی بھی وقت دوبارہ آن کر سکتے ہیں۔", tr: "Dönüm noktaları ve bildirimler gizlendi. İstediğin zaman tekrar açabilirsin.", ar: "تم إخفاء الإنجازات والإشعارات. يمكنك إعادة تفعيلها في أي وقت." },
  nextThemeSub: { de: "Noch {n} Meilensteine bis zum nächsten Bonus-Theme", en: "{n} more milestones to the next bonus theme", fr: "Encore {n} jalons avant le prochain thème bonus", es: "Faltan {n} logros para el próximo tema extra", it: "Ancora {n} traguardi al prossimo tema bonus", pl: "Jeszcze {n} osiągnięć do następnego motywu bonusowego", uk: "Ще {n} досягнень до наступної бонусної теми", ur: "اگلی بونس تھیم تک مزید {n} سنگِ میل", tr: "Sonraki bonus temaya {n} dönüm noktası kaldı", ar: "بقي {n} إنجازات حتى السمة الإضافية التالية" },
  allThemesTitle: { de: "Alle Bonus-Themes freigeschaltet", en: "All bonus themes unlocked", fr: "Tous les thèmes bonus débloqués", es: "Todos los temas extra desbloqueados", it: "Tutti i temi bonus sbloccati", pl: "Wszystkie motywy bonusowe odblokowane", uk: "Усі бонусні теми відкрито", ur: "تمام بونس تھیمز کھل گئیں", tr: "Tüm bonus temaların kilidi açıldı", ar: "تم فتح جميع السمات الإضافية" },
  expandSummary: { de: "Sammlung anzeigen ({unlocked} / {total})", en: "Show collection ({unlocked} / {total})", fr: "Afficher la collection ({unlocked} / {total})", es: "Mostrar colección ({unlocked} / {total})", it: "Mostra raccolta ({unlocked} / {total})", pl: "Pokaż kolekcję ({unlocked} / {total})", uk: "Показати колекцію ({unlocked} / {total})", ur: "مجموعہ دیکھیں ({unlocked} / {total})", tr: "Koleksiyonu göster ({unlocked} / {total})", ar: "عرض المجموعة ({unlocked} / {total})" },
  themeConcert:  { de: "Konzertsaal", en: "Concert Hall", fr: "Salle de concert", es: "Sala de conciertos", it: "Sala da concerto", pl: "Sala koncertowa", uk: "Концертний зал", ur: "کنسرٹ ہال", tr: "Konser Salonu", ar: "قاعة الحفلات" },
  themeMidnight: { de: "Mitternachts-Jazz", en: "Midnight Jazz", fr: "Jazz de minuit", es: "Jazz de medianoche", it: "Jazz di mezzanotte", pl: "Północny jazz", uk: "Опівнічний джаз", ur: "آدھی رات جاز", tr: "Gece Yarısı Cazı", ar: "جاز منتصف الليل" },
  themeStudio:   { de: "Analog-Studio", en: "Analog Studio", fr: "Studio analogique", es: "Estudio analógico", it: "Studio analogico", pl: "Studio analogowe", uk: "Аналогова студія", ur: "اینالاگ اسٹوڈیو", tr: "Analog Stüdyo", ar: "الاستوديو التناظري" },
  themeCosmos:   { de: "Klangkosmos", en: "Sound Cosmos", fr: "Cosmos sonore", es: "Cosmos sonoro", it: "Cosmo sonoro", pl: "Kosmos dźwięku", uk: "Звуковий космос", ur: "صوتی کائنات", tr: "Ses Kozmosu", ar: "كون الصوت" },
  unlockTitle:   { de: "Neues Bonus-Theme!", en: "New bonus theme!", fr: "Nouveau thème bonus !", es: "¡Nuevo tema extra!", it: "Nuovo tema bonus!", pl: "Nowy motyw bonusowy!", uk: "Нова бонусна тема!", ur: "نئی بونس تھیم!", tr: "Yeni bonus tema!", ar: "سمة إضافية جديدة!" },
  unlockEarned:  { de: "Verdient mit {n} Meilensteinen", en: "Earned with {n} milestones", fr: "Obtenu avec {n} jalons", es: "Conseguido con {n} logros", it: "Ottenuto con {n} traguardi", pl: "Zdobyte za {n} osiągnięć", uk: "Отримано за {n} досягнень", ur: "{n} سنگِ میل سے حاصل کی", tr: "{n} dönüm noktasıyla kazanıldı", ar: "حصلت عليها بـ {n} إنجازات" },
  unlockApply:   { de: "Jetzt aktivieren", en: "Use it now", fr: "L’activer maintenant", es: "Activarlo ahora", it: "Attivalo ora", pl: "Włącz teraz", uk: "Увімкнути зараз", ur: "ابھی لگائیں", tr: "Şimdi kullan", ar: "استخدمها الآن" },
  unlockLater:   { de: "Später", en: "Later", fr: "Plus tard", es: "Más tarde", it: "Più tardi", pl: "Później", uk: "Пізніше", ur: "بعد میں", tr: "Sonra", ar: "لاحقًا" },
  taglineConcert: { de: "Polierter Klavierlack, warmes Alabaster und seidiges Champagner-Gold: die ruhige Ausstrahlung eines großen Konzertsaals.", en: "Polished piano lacquer, warm alabaster and silky champagne gold: the calm presence of a grand concert hall.", fr: "Laque de piano, albâtre chaleureux et or champagne soyeux : la sérénité d’une grande salle de concert.", es: "Laca de piano, alabastro cálido y oro champán sedoso: la serena presencia de una gran sala de conciertos.", it: "Lacca di pianoforte, alabastro caldo e oro champagne setoso: la presenza calma di una grande sala da concerto.", pl: "Lakier fortepianowy, ciepły alabaster i jedwabiste szampańskie złoto: spokojny blask wielkiej sali koncertowej.", uk: "Полірований рояльний лак, теплий алебастр і шовковисте шампанське золото: спокійна велич великої концертної зали.", ur: "پالش شدہ پیانو لیکر، گرم سنگِ مرمر اور ریشمی شیمپین سنہرا رنگ: بڑے کنسرٹ ہال کا پُرسکون وقار۔", tr: "Parlak piyano cilası, sıcak alabaster ve ipeksi şampanya altını: büyük bir konser salonunun dingin ihtişamı.", ar: "طلاء البيانو المصقول والمرمر الدافئ وذهب الشمبانيا الحريري: حضور هادئ لقاعة حفلات كبرى." },
  taglineMidnight: { de: "Neonlicht, Ziegelwand und Bernstein-Spots: Willkommen im Club nach Mitternacht.", en: "Neon lights, brick walls and amber spotlights: welcome to the club after midnight.", fr: "Néons, mur de briques et projecteurs ambrés : bienvenue au club après minuit.", es: "Neón, pared de ladrillo y focos ámbar: bienvenido al club después de medianoche.", it: "Neon, muro di mattoni e luci ambrate: benvenuto nel club dopo mezzanotte.", pl: "Neony, ceglana ściana i bursztynowe reflektory: witaj w klubie po północy.", uk: "Неон, цегляна стіна й бурштинові прожектори: ласкаво просимо до клубу після опівночі.", ur: "نیون روشنیاں، اینٹوں کی دیوار اور کہربائی اسپاٹ لائٹس: آدھی رات کے بعد کلب میں خوش آمدید۔", tr: "Neon ışıklar, tuğla duvar ve kehribar spotlar: gece yarısından sonra kulübe hoş geldin.", ar: "أضواء نيون وجدار من الطوب وأضواء كهرمانية: مرحبًا بك في النادي بعد منتصف الليل." },
  taglineStudio:   { de: "Gefrästes Aluminium, mechanische Taster, eingelassene VU-Displays und klare Signal-LEDs: Regieraum-Präzision zum Anfassen.", en: "Milled aluminium, tactile push-buttons, recessed VU displays and crisp signal LEDs: control-room precision at your fingertips.", fr: "Aluminium usiné, touches mécaniques, VU-mètres encastrés et LED de signal précises : la précision d’une régie au bout des doigts.", es: "Aluminio mecanizado, botones táctiles, vúmetros empotrados y ledes de señal nítidos: precisión de sala de control en tus manos.", it: "Alluminio fresato, tasti meccanici, VU-meter incassati e LED di segnale nitidi: precisione da regia a portata di mano.", pl: "Frezowane aluminium, mechaniczne przyciski, wpuszczone wskaźniki VU i wyraźne diody LED: precyzja reżyserki na wyciągnięcie ręki.", uk: "Фрезерований алюміній, тактильні клавіші, вбудовані VU-дисплеї та чіткі сигнальні індикатори: точність апаратної у твоїх руках.", ur: "تراشے ہوئے ایلومینیم، میکینیکل بٹن، اندر جڑے VU ڈسپلے اور واضح سگنل ایل ای ڈیز: کنٹرول روم کی درستگی آپ کے ہاتھوں میں۔", tr: "İşlenmiş alüminyum, mekanik tuşlar, gömülü VU ekranları ve net sinyal LED’leri: kontrol odası hassasiyeti parmaklarının ucunda.", ar: "ألومنيوم مصقول وأزرار ميكانيكية وشاشات قياس غائرة ومؤشرات إشارة واضحة: دقة غرفة التحكم بين يديك." },
  taglineCosmos:   { de: "Tiefes Sternen-Indigo, tanzendes Polarlicht und Sphärenharmonie unter dem Nachthimmel.", en: "Deep starlight indigo, drifting aurora light and harmony of the spheres beneath the night sky.", fr: "Indigo étoilé, aurores boréales mouvantes et harmonie des sphères sous le ciel nocturne.", es: "Índigo estrellado, auroras boreales y armonía de las esferas bajo el cielo nocturno.", it: "Indaco stellato, aurore boreali e armonia delle sfere sotto il cielo notturno.", pl: "Głęboki gwiezdny indygo, zorza polarna i harmonia sfer pod nocnym niebem.", uk: "Глибоке зоряне індиго, полярне сяйво й гармонія сфер під нічним небом.", ur: "گہرا ستاروں بھرا نیلا آسمان، قطبی روشنی اور رات کے تلے کائناتی ہم آہنگی۔", tr: "Derin yıldız çividi, süzülen kuzey ışıkları ve gece göğü altında kürelerin armonisi.", ar: "نيليّ النجوم العميق وشفق قطبي متماوج وتناغم الأفلاك تحت سماء الليل." }
};
