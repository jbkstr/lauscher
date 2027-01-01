// Lauscher • Wissen – copy/notation
// Grafiken: js/knowledge-figures-notation.js, Seite: renderNotationReferenceHTML (knowledge.js)
"use strict";

registerData("NOTATION_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "1. Das 5-Linien-System",
    "en": "1. The 5-Line Staff",
    "fr": "1. La portée à 5 lignes",
    "es": "1. El pentagrama de 5 líneas",
    "it": "1. Il pentagramma a 5 linee",
    "nl": "1. De 5-lijnige notenbalk",
    "da": "1. 5-linjers nodesystem",
    "no": "1. 5-linjers notesystem",
    "pl": "1. Pięciolinia",
    "tr": "1. 5 çizgili dizek (porte)",
    "uk": "1. П’ятилінійний нотний стан",
    "ur": "1. پانچ لائنوں کا اسٹاف",
    "ar": "1. المدرج الموسيقي ذو الخطوط الخمسة",
    "sv": "1. Systemet med 5 linjer",
    "el": "1. Το πεντάγραμμο",
    "fi": "1. Viisiviivainen nuottiviivasto",
    "pt": "1. O pentagrama",
    "ja": "1. 5本の線、五線",
    "cs": "1. Pětilinková osnova",
    "ko": "1. 다섯 줄, 오선",
    "hu": "1. Az ötvonalas rendszer"
  }),
  sec1Chip: text({
    "de": "Linien &amp; Zwischenräume",
    "en": "Lines &amp; Spaces",
    "fr": "Lignes &amp; Interlignes",
    "es": "Líneas &amp; espacios",
    "it": "Linee &amp; spazi",
    "nl": "Lijnen &amp; tussenruimtes",
    "da": "Linjer &amp; mellemrum",
    "no": "Linjer &amp; mellomrom",
    "pl": "Linie i pola",
    "tr": "Çizgiler &amp; aralıklar",
    "uk": "Лінійки й проміжки",
    "ur": "لائنیں اور خانے",
    "ar": "الخطوط والمسافات",
    "sv": "Linjer &amp; mellanrum",
    "el": "Γραμμές και διαστήματα",
    "fi": "Viivat ja välit",
    "pt": "Linhas &amp; espaços",
    "ja": "線と間",
    "cs": "Linky a mezery",
    "ko": "줄과 칸",
    "hu": "Vonalak és vonalközök"
  }),
  sec1Title: text({
    "de": "Wie Musik auf Papier sichtbar wird",
    "en": "How Pitch &amp; Time Are Mapped on Paper",
    "fr": "Comment la musique devient lisible sur le papier",
    "es": "Cómo la música se vuelve legible sobre el papel",
    "it": "Come la musica diventa leggibile sulla carta",
    "nl": "Hoe toonhoogte &amp; tijd op papier worden vastgelegd",
    "da": "Sådan læser du tonehøjde og rytme",
    "no": "Hvordan tonehøyde &amp; tid festes på papiret",
    "pl": "Jak muzyka zamienia się w współrzędne",
    "tr": "Müzik kâğıt üzerinde nasıl okunur hale gelir?",
    "uk": "Як музика перетворюється на координати",
    "ur": "کاغذ پر سُر اور وقت کا نقشہ کیسے بنتا ہے",
    "ar": "كيف تُقرأ الموسيقى على الورق؟",
    "sv": "Så blir musik synlig på papper",
    "el": "Πώς γράφονται στο χαρτί το ύψος και ο χρόνος",
    "fi": "Miten sävelkorkeus ja aika merkitään paperille",
    "pt": "Como altura &amp; tempo são desenhados no papel",
    "ja": "音の高さと時間は、紙の上でどう表される？",
    "cs": "Jak se hudba zviditelní na papíře",
    "ko": "음의 높이와 시간은 종이 위에 어떻게 나타날까요?",
    "hu": "Hogyan válik láthatóvá a zene papíron"
  }),
  sec1Lead: text({
    "de": "Notenschrift funktioniert wie ein Koordinatensystem: Weiter oben heißt höher, weiter unten tiefer, und von links nach rechts vergeht die Zeit. Gezählt wird immer von unten: <strong>5 Linien</strong> und dazwischen <strong>4 Zwischenräume</strong>.",
    "en": "Notation works like a graph: further up means higher, further down means lower, and time runs from left to right. You always count from the bottom: <strong>5 lines</strong> with <strong>4 spaces</strong> between them."
  }),
  sec1Captions: {
    none: text({
      "de": "<strong>Ohne Schlüssel</strong> sind Linien und Räume namenlos. Sicher ist nur: Von einer Linie zum nächsten Zwischenraum ist es genau <strong>ein Stammton</strong>.",
      "en": "<strong>Without a clef,</strong> lines and spaces have no names. All you know is that from a line to the next space is exactly <strong>one letter name</strong>."
    }),
    clef: text({
      "de": "<strong>Mit Schlüssel</strong> liegt ein Ton fest, hier {anchor} auf der {line}. Linie. Alle anderen folgen Schritt für Schritt.",
      "en": "<strong>With a clef,</strong> one note is fixed, here {anchor} on line {line}. All the others follow step by step."
    })
  },
  sec2Tag: text({
    "de": "2. Notennamen &amp; Oktaven",
    "en": "2. Note Names &amp; Octaves",
    "fr": "2. Noms de notes &amp; octaves",
    "es": "2. Nombres de notas &amp; octavas",
    "it": "2. Nomi delle note &amp; ottave",
    "nl": "2. Toonnamen &amp; octaven",
    "da": "2. Tonenavne &amp; oktaver",
    "no": "2. Tonenavn &amp; oktaver",
    "pl": "2. Nazwy dźwięków &amp; oktawy",
    "tr": "2. Nota adları &amp; oktavlar",
    "uk": "2. Назви нот &amp; октави",
    "ur": "2. نوٹ کے نام اور اوکٹیو",
    "ar": "2. أسماء النغمات والأوكتافات",
    "sv": "2. Notnamn &amp; oktaver",
    "el": "2. Ονόματα νοτών και οκτάβες",
    "fi": "2. Sävelnimet ja oktaavialat",
    "pt": "2. Nomes das notas &amp; oitavas",
    "ja": "2. 音名とオクターブ",
    "cs": "2. Názvy not a oktávy",
    "ko": "2. 음이름과 옥타브",
    "hu": "2. Hangnevek és oktávok"
  }),
  sec2Chip: text({
    "de": "C • c • c' • c''",
    "en": "C2 • C3 • C4 • C5",
    "fr": "C3 • C4 • C5",
    "es": "C3 • C4 • C5",
    "it": "C3 • C4 • C5",
    "nl": "C2 • C3 • C4 • C5",
    "da": "C2 • C3 • C4 • C5",
    "no": "C2 • C3 • C4 • C5",
    "pl": "C • c • c' • c''",
    "tr": "C3 • C4 • C5",
    "uk": "C3 • C4 • C5",
    "ur": "C3 • C4 • C5",
    "ar": "C3 • C4 • C5",
    "sv": "C • c • c' • c''",
    "el": "Ντο2 • Ντο3 • Ντο4 • Ντο5",
    "fi": "C2 • C3 • C4 • C5",
    "pt": "C2 • C3 • C4 • C5",
    "ja": "C2 • C3 • C4 • C5",
    "cs": "C • c • c' • c''",
    "ko": "C2 • C3 • C4 • C5",
    "hu": "C • c • c' • c''"
  }),
  sec2Title: text({
    "de": "Welches C ist gemeint? Groß, klein &amp; „gestrichen“",
    "en": "Which C? Octave Numbers, Middle C &amp; c'",
    "fr": "Quel do ? Numéros d’octave &amp; do central",
    "es": "¿Qué do? Números de octava &amp; do central",
    "it": "Quale do? Numeri d’ottava &amp; do centrale",
    "nl": "Welke C? Octaafnummers, centrale C &amp; c'",
    "da": "Hvilken C? Oktavnumre, enstreget C &amp; c'",
    "no": "Hvilken C? Oktavnumre, enstrøken C &amp; c'",
    "pl": "Które C? Wielka, mała &amp; oktawa „kreślna”",
    "tr": "Hangi do? Oktav numaraları &amp; orta do",
    "uk": "Яке саме до? Октави, до першої октави &amp; c'",
    "ur": "کون سا C؟ اوکٹیو نمبر اور مڈل C",
    "ar": "أيّ دو؟ أرقام الأوكتاف ودو الوسطى",
    "sv": "Vilket C menas? Stort, litet &amp; ”struket”",
    "el": "Ποιο ντο; Αριθμοί οκτάβας, μεσαίο ντο και c'",
    "fi": "Mikä C? Oktaavinumerot, keski-C ja c'",
    "pt": "Qual Dó? Números de oitava, Dó central &amp; c'",
    "ja": "どのC？ オクターブの番号、真ん中のド、一点ハ",
    "cs": "Které C se myslí? Velké, malé a „čárkované“",
    "ko": "어느 C일까요? 옥타브 번호와 가운데 도",
    "hu": "Melyik C-ről van szó? Nagy, kis és „vonalas” oktávok"
  }),
  sec2Lead: text({
    "de": "Die sieben Stammtöne <code>C D E F G A H</code> wiederholen sich über die ganze Klaviatur. „C“ sagt deshalb nicht, <em>wo</em> die Taste liegt. Erst der <strong>oktavgenaue Name</strong> legt sie fest: <code>c'</code> ist das mittlere C der Klaviatur. Jede Oktave beginnt bei C, das <code>h</code> liegt also direkt <em>unter</em> dem <code>c'</code>.",
    "en": "The seven letter names <code>C D E F G A B</code> repeat all the way across the keyboard. “C” alone does not tell you <em>where</em> the key is. Only the <strong>octave number</strong> pins it down: <code>C4</code> is middle C. Every octave starts on C, so <code>B3</code> sits directly <em>below</em> <code>C4</code>."
  }),
  sec2Octaves: [
    {
      name: text({
        "de": "Subkontraoktave",
        "en": "Octave 0 (subcontra)"
      }),
      text: text({
        "de": "Am Klavier nur die drei tiefsten Tasten ab <code>A₂</code> (27,5 Hz).",
        "en": "Only the three lowest piano keys, from <code>A0</code> (27.5 Hz)."
      })
    },
    {
      name: text({
        "de": "Kontraoktave",
        "en": "Octave 1 (contra)"
      }),
      text: text({
        "de": "Tiefste Basstöne, zum Beispiel das <code>E₁</code> von Kontrabass und E-Bass (41 Hz). <code>C₁</code> wird auch <code>,C</code> geschrieben.",
        "en": "The deepest bass notes, such as the low <code>E1</code> of the double bass and bass guitar (41 Hz)."
      })
    },
    {
      name: text({
        "de": "Große Oktave",
        "en": "Octave 2 (great)"
      }),
      text: text({
        "de": "Sie heißt so, weil man ihre Töne groß schreibt. Hier liegen die tiefe C-Saite des Cellos und das tiefe <code>E</code> der Gitarre.",
        "en": "Home of the cello’s C string and the guitar’s low <code>E2</code>. In Helmholtz notation, its notes are written as capitals."
      })
    },
    {
      name: text({
        "de": "Kleine Oktave",
        "en": "Octave 3 (small)"
      }),
      text: text({
        "de": "Ihre Töne schreibt man klein. Kernbereich der Männerstimmen, der tiefste Ton der Geige ist das <code>g</code>.",
        "en": "The core of men’s voices. The violin’s lowest note is <code>G3</code>. In Helmholtz notation, its notes are written in lowercase."
      })
    },
    {
      name: text({
        "de": "Eingestrichene Oktave",
        "en": "Octave 4 (one-line)"
      }),
      text: text({
        "de": "Ab hier bekommt jede Oktave einen Strich mehr. Hier liegen das mittlere C und der Kammerton <code>a'</code> = 440 Hz.",
        "en": "Home of middle C and concert pitch <code>A4</code> = 440 Hz. From here on, Helmholtz notation adds one mark per octave."
      })
    },
    {
      name: text({
        "de": "Zweigestrichene Oktave",
        "en": "Octave 5 (two-line)"
      }),
      text: text({
        "de": "Hohe Frauenstimmen, Flöte und Geige.",
        "en": "High women’s voices, flute and violin."
      })
    },
    {
      name: text({
        "de": "Dreigestrichene Oktave",
        "en": "Octave 6 (three-line)"
      }),
      text: text({
        "de": "Piccoloflöte und Spitzentöne im Sopran. Die Königin der Nacht singt bis <code>f'''</code>.",
        "en": "Piccolo and top soprano notes. The Queen of the Night sings up to <code>F6</code>."
      })
    },
    {
      name: text({
        "de": "Viergestrichene Oktave",
        "en": "Octave 7 (four-line)"
      }),
      text: text({
        "de": "Darüber kommt nur noch das <code>c'''''</code> (<code>C8</code>), die höchste Klaviertaste.",
        "en": "Only <code>C8</code> lies above it, the highest piano key."
      })
    }
  ],
  sec2StaffTitle: text({
    "de": "Dieselben C im Notensystem",
    "en": "The Same Cs on the Staff"
  }),
  sec2BassTitle: text({
    "de": "Bassschlüssel",
    "en": "Bass clef"
  }),
  sec2TrebleTitle: text({
    "de": "Violinschlüssel",
    "en": "Treble clef"
  }),
  sec2Notes: [
    text({
      "de": "<strong>Zwei Schreibweisen, derselbe Ton:</strong> Im deutschsprachigen Raum sind Buchstaben mit Strichen üblich (Helmholtz), international Zahlen: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>. Faustregel für kleine Buchstaben: Striche + 3 = Oktavzahl. Statt Strichen sieht man auch hochgestellte Zahlen (<code>c¹</code>, <code>c²</code>).",
      "en": "<strong>Two systems, the same note:</strong> scientific pitch notation counts octaves with numbers. German and older English texts use letters with marks (Helmholtz): <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>. Rule of thumb for lowercase letters: marks + 3 = octave number."
    }),
    text({
      "de": "<strong>So spricht man es aus:</strong> <code>g'</code> = „eingestrichenes g“, <code>fis''</code> = „zweigestrichenes fis“, <code>a</code> = „kleines a“, <code>H</code> = „großes H“, <code>E₁</code> = „Kontra-E“. Die Namen stammen aus der alten deutschen Orgeltabulatur, in der man Striche über die Buchstaben zog.",
      "en": "<strong>Where the names come from:</strong> in old German organ tablature, low notes were written as capitals and higher ones in lowercase. Each further octave got a stroke above the letter, hence “one-line” and “two-line”."
    }),
    text({
      "de": "<strong>In dieser App:</strong> Die Namen unter den Noten folgen deiner Einstellung „Notensystem“: bei „Deutsch“ <code>c'</code>, <code>fis''</code>, <code>H</code>, bei „International“ <code>C4</code>, <code>F♯5</code>, <code>B2</code>.",
      "en": "<strong>In this app:</strong> the names below the notes follow your note naming setting: <code>C4</code>, <code>F♯5</code>, <code>B2</code> for “International”, or <code>c'</code>, <code>fis''</code>, <code>H</code> for “German”."
    }),
    text({
      "de": "<strong>Achtung bei Keyboards und DAWs:</strong> Manche, zum Beispiel Ableton Live oder Yamaha-Keyboards, nennen das mittlere C nicht <code>C4</code>, sondern <code>C3</code>. Eindeutig ist die MIDI-Nummer: Das mittlere C ist immer Note 60.",
      "en": "<strong>Watch out with keyboards and DAWs:</strong> some, such as Ableton Live or Yamaha keyboards, call middle C <code>C3</code> instead of <code>C4</code>. The MIDI number is unambiguous: middle C is always note 60."
    })
  ],
  sec3Tag: text({
    "de": "3. Notenschlüssel im Überblick",
    "en": "3. The 3 Main Clefs (Plus Special Clefs)",
    "fr": "3. Les 3 clés principales (et clés spéciales)",
    "es": "3. Las 3 claves principales (y claves especiales)",
    "it": "3. Le 3 chiavi principali (e chiavi speciali)",
    "nl": "3. De 3 hoofdsleutels (plus speciale sleutels)",
    "da": "3. De 3 hovednøgler (plus specialnøgler)",
    "no": "3. De 3 hovednøklene (pluss spesialnøkler)",
    "pl": "3. Trzy główne klucze (i klucze specjalne)",
    "tr": "3. 3 ana anahtar (ve özel anahtarlar)",
    "uk": "3. 3 головні ключі (і спецключі)",
    "ur": "3. تین مرکزی کلیفس (اور خاص کلیفس)",
    "ar": "3. المفاتيح الثلاثة الرئيسية (والمفاتيح الخاصة)",
    "sv": "3. Klaverna i en överblick",
    "el": "3. Τα 3 βασικά κλειδιά (και ειδικά κλειδιά)",
    "fi": "3. Kolme pääavainta (ja erikoisavaimet)",
    "pt": "3. As 3 claves principais (mais claves especiais)",
    "ja": "3. 3つの主な音部記号（と特別な音部記号）",
    "cs": "3. Přehled notových klíčů",
    "ko": "3. 주요 음자리표 3가지 (와 특별한 음자리표)",
    "hu": "3. A kulcsok áttekintése"
  }),
  sec3Chip: text({
    "de": "Violin • Bass • Alt",
    "en": "Treble • Bass • Alto",
    "fr": "Sol • Fa • Ut 3",
    "es": "Sol • Fa • Ut 3",
    "it": "Sol • Fa • Do (3° rigo)",
    "nl": "Viool • Bas • Alt",
    "da": "Diskant • Bas • Alt",
    "no": "Diskant • Bass • Alt",
    "pl": "Wiolinowy • Basowy • Altowy",
    "tr": "Sol • Fa • Do (3. çizgi)",
    "uk": "Скрипковий • Басовий • Альтовий",
    "ur": "ٹریبل • باس • آلٹو",
    "ar": "صول • فا • دو (الألتو)",
    "sv": "G-klav • basklav • altklav",
    "el": "Σολ • Φα • Ντο",
    "fi": "G-avain • F-avain • Alttoavain",
    "pt": "Sol • Fá • Dó",
    "ja": "ト音 • ヘ音 • アルト",
    "cs": "Houslový • basový • altový",
    "ko": "높은음 • 낮은음 • 알토",
    "hu": "Violin • Basszus • Alt"
  }),
  sec3Title: text({
    "de": "Drei Perspektiven auf dieselbe Klaviatur",
    "en": "Three Windows onto the Same Keyboard",
    "fr": "Trois regards sur le même clavier",
    "es": "Tres miradas sobre el mismo teclado",
    "it": "Tre sguardi sulla stessa tastiera",
    "nl": "Drie vensters op hetzelfde klavier",
    "da": "Tre vinduer mod det samme klaviatur",
    "no": "Tre vinduer mot det samme klaviaturet",
    "pl": "Trzy spojrzenia na tę samą klawiaturę",
    "tr": "Aynı klavyeye üç farklı bakış",
    "uk": "Три погляди на ту саму клавіатуру",
    "ur": "ایک ہی کی بورڈ کو دیکھنے کی تین کھڑکیاں",
    "ar": "ثلاث نوافذ على لوحة المفاتيح نفسها",
    "sv": "Tre perspektiv på samma klaviatur",
    "el": "Τρία παράθυρα στα ίδια πλήκτρα",
    "fi": "Kolme ikkunaa samaan koskettimistoon",
    "pt": "Três janelas para o mesmo teclado",
    "ja": "同じ鍵盤をのぞく3つの窓",
    "cs": "Tři pohledy na tutéž klaviaturu",
    "ko": "같은 건반을 들여다보는 세 개의 창",
    "hu": "Három nézőpont ugyanarra a klaviatúrára"
  }),
  sec3Lead: text({
    "de": "Jeder Schlüssel legt einen <strong>Ankerton</strong> fest, hier auf der farbigen Linie. Von diesem einen Ton aus lässt sich jede andere Linie ableiten.",
    "en": "Each clef fixes one <strong>anchor note</strong>, shown here on the colored line. From that one note you can work out every other line."
  }),
  sec3Captions: {
    treble: text({
      "de": "<strong>Violinschlüssel (G-Schlüssel):</strong> Die Spirale umschließt die 2. Linie, {anchor}. Für Geige, Flöte, Trompete, Sopran, Alt und die rechte Hand am Klavier.",
      "en": "<strong>Treble clef (G clef):</strong> the spiral wraps around line 2, {anchor}. For violin, flute, trumpet, guitar, soprano, alto and the right hand on the piano."
    }),
    bass: text({
      "de": "<strong>Bassschlüssel (F-Schlüssel):</strong> Die zwei Punkte rahmen die 4. Linie ein, {anchor}. Für Cello, Kontrabass, E-Bass, Posaune, Fagott, tiefe Männerstimmen und die linke Hand am Klavier.",
      "en": "<strong>Bass clef (F clef):</strong> the two dots frame line 4, {anchor}. For cello, double bass, bass guitar, trombone, bassoon, low voices and the left hand on the piano."
    }),
    alto: text({
      "de": "<strong>Altschlüssel (C-Schlüssel):</strong> Seine Mitte zeigt auf die 3. Linie, {anchor}. Der Hauptschlüssel der Bratsche und früherer Chorsätze.",
      "en": "<strong>Alto clef (C clef):</strong> its center points to line 3, {anchor}. The main clef of the viola and of older choral scores."
    }),
    tenor: text({
      "de": "<strong>Tenorschlüssel (C-Schlüssel):</strong> dasselbe Zeichen eine Linie höher, {anchor} liegt auf der 4. Linie. Häufig für hohe Stellen von Cello, Fagott und Posaune.",
      "en": "<strong>Tenor clef (C clef):</strong> the same sign one line higher, so {anchor} is on line 4. Common for high passages of the cello, bassoon and trombone."
    })
  },
  sec3Mnemonics: {
    trebleLines: text({
      "de": "Merkspruch für die Linien: „Eine Gans Hat Dicke Füße“.",
      "en": "Memory aid for the lines: “Every Good Bird Does Fly”."
    }),
    trebleSpaces: text({
      "de": "Merkwort für die Zwischenräume: FACE.",
      "en": "Memory aid for the spaces: FACE."
    }),
    bassLines: text({
      "de": "Merkspruch für die Linien: „Gehört Hans Dieses Fahrrad Auch?“",
      "en": "Memory aid for the lines: “Good Bikes Don’t Fall Apart”."
    }),
    bassSpaces: text({
      "de": "Merkspruch für die Zwischenräume: „Alle Clowns Essen Gemüse“.",
      "en": "Memory aid for the spaces: “All Cows Eat Grass”."
    })
  },
  sec3Middle: {
    treble: text({
      "de": "<strong>Mittleres C ({anchor}) im Violinschlüssel:</strong> auf der 1. Hilfslinie unten. Wechsle den Schlüssel: Der Ton klingt gleich, nur sein Platz ändert sich.",
      "en": "<strong>Middle C ({anchor}) in treble clef:</strong> on the 1st ledger line below. Switch clefs: the note sounds the same, only its place changes."
    }),
    bass: text({
      "de": "<strong>Mittleres C ({anchor}) im Bassschlüssel:</strong> auf der 1. Hilfslinie oben. Wechsle den Schlüssel: Der Ton klingt gleich, nur sein Platz ändert sich.",
      "en": "<strong>Middle C ({anchor}) in bass clef:</strong> on the 1st ledger line above. Switch clefs: the note sounds the same, only its place changes."
    }),
    alto: text({
      "de": "<strong>Mittleres C ({anchor}) im Altschlüssel:</strong> genau in der Mitte, auf der 3. Linie. Wechsle den Schlüssel: Der Ton klingt gleich, nur sein Platz ändert sich.",
      "en": "<strong>Middle C ({anchor}) in alto clef:</strong> right in the middle, on line 3. Switch clefs: the note sounds the same, only its place changes."
    }),
    tenor: text({
      "de": "<strong>Mittleres C ({anchor}) im Tenorschlüssel:</strong> auf der 4. Linie. Wechsle den Schlüssel: Der Ton klingt gleich, nur sein Platz ändert sich.",
      "en": "<strong>Middle C ({anchor}) in tenor clef:</strong> on line 4. Switch clefs: the note sounds the same, only its place changes."
    })
  },
  sec3Octave: text({
    "de": "<strong>Oktavierende Schlüssel:</strong> Eine kleine 8 unter oder über dem Violinschlüssel verschiebt alles um eine Oktave, zum Beispiel für Gitarre oder Piccolo. Das spart Hilfslinien.",
    "en": "<strong>Octave clefs:</strong> a small 8 below or above the treble clef shifts everything by an octave, for example for guitar or piccolo. This saves ledger lines."
  }),
  sec4Tag: text({
    "de": "4. Hilfslinien sicher lesen",
    "en": "4. Reading Up to 3 Ledger Lines",
    "fr": "4. Jusqu’à 3 lignes supplémentaires",
    "es": "4. Hasta 3 líneas adicionales",
    "it": "4. Fino a 3 tagli addizionali",
    "nl": "4. Tot 3 hulplijnen lezen",
    "da": "4. Læse op til 3 hjælpelinjer",
    "no": "4. Lese opptil 3 hjelpelinjer",
    "pl": "4. Do 3 linii dodanych",
    "tr": "4. 3 ek çizgiye kadar",
    "uk": "4. До 3 додаткових лінійок",
    "ur": "4. 3 لیجر لائنز تک پڑھنا",
    "ar": "4. حتى 3 خطوط إضافية",
    "sv": "4. Läs hjälplinjer säkert",
    "el": "4. Ανάγνωση ως 3 βοηθητικές γραμμές",
    "fi": "4. Luku kolmelle apuviivalle asti",
    "pt": "4. Ler até 3 linhas suplementares",
    "ja": "4. 加線3本までを読む",
    "cs": "4. Jisté čtení pomocných linek",
    "ko": "4. 덧줄 3개까지 읽기",
    "hu": "4. Pótvonalak biztos olvasása"
  }),
  sec4Chip: text({
    "de": "Bis ±3 Hilfslinien",
    "en": "±3 Ledger Lines",
    "fr": "±3 lignes suppl.",
    "es": "±3 líneas adic.",
    "it": "±3 tagli addiz.",
    "nl": "±3 hulplijnen",
    "da": "±3 hjælpelinjer",
    "no": "±3 hjelpelinjer",
    "pl": "±3 linie dodane",
    "tr": "±3 ek çizgi",
    "uk": "±3 додаткові лінійки",
    "ur": "±3 لیجر لائنز",
    "ar": "±3 خطوط إضافية",
    "sv": "Upp till ±3 hjälplinjer",
    "el": "±3 βοηθητικές γραμμές",
    "fi": "±3 apuviivaa",
    "pt": "±3 linhas suplementares",
    "ja": "加線 ±3本",
    "cs": "Až ±3 pomocné linky",
    "ko": "덧줄 ±3개",
    "hu": "±3 pótvonalig"
  }),
  sec4Title: text({
    "de": "Raus aus dem 5-Linien-Käfig – ohne Zählen",
    "en": "Going Above &amp; Below Without Slowly Counting",
    "fr": "Lire haut et bas sans jamais compter une par une",
    "es": "Leer arriba y abajo sin contar línea a línea",
    "it": "Leggere sopra e sotto senza contare riga per riga",
    "nl": "Boven en onder de balk lezen zonder traag te tellen",
    "da": "Læse over og under systemet uden at tælle langsomt",
    "no": "Lese over og under systemet uten å telle sakte",
    "pl": "Czytaj wysoko i nisko bez powolnego liczenia po jednej linii",
    "tr": "Çizgi çizgi saymadan üstte ve altta okumak",
    "uk": "Читаємо високо й низько без повільного перерахунку",
    "ur": "اوپر اور نیچے آہستہ گننے کے بغیر تیزی سے پڑھنا",
    "ar": "القراءة أعلى وأسفل المدرج دون عدٍّ بطيء",
    "sv": "Ut ur buren med 5 linjer, utan att räkna",
    "el": "Πάνω και κάτω από το πεντάγραμμο χωρίς αργό μέτρημα",
    "fi": "Viivaston ylä- ja alapuolelle ilman hidasta laskemista",
    "pt": "Subir &amp; descer além da pauta sem contar devagar",
    "ja": "ゆっくり数えずに、五線の外を読む",
    "cs": "Ven z klece 5 linek – bez počítání",
    "ko": "천천히 세지 않고 오선 밖을 읽기",
    "hu": "Ki az ötvonalas ketrecből – számolás nélkül"
  }),
  sec4Lead: text({
    "de": "Über der 5. und unter der 1. Linie verlängern kurze <strong>Hilfslinien</strong> das System, nur für diese eine Note. In dieser App übst du bis zu <strong>3 Hilfslinien in beide Richtungen</strong>.",
    "en": "Above line 5 and below line 1, short <strong>ledger lines</strong> extend the staff, just for that one note. In this app you practice up to <strong>3 ledger lines in both directions</strong>."
  }),
  sec4Caption: text({
    "de": "<strong>Nicht abzählen:</strong> Merke dir pro Richtung zwei feste Töne als Bojen, hier farbig: {buoys}. Jeden Ton daneben liest du als Nachbarschritt.",
    "en": "<strong>Do not count:</strong> learn two fixed notes in each direction as buoys, shown in color: {buoys}. Read every note next to them as a step up or down."
  }),
  sec4DistTitle: text({
    "de": "Abstände auf einen Blick",
    "en": "Distances at a Glance"
  }),
  sec4DistCaptions: {
    line: text({
      "de": "<strong>Linie zu Linie</strong> ist immer eine <strong>Terz</strong>, wie im Dreiklang.",
      "en": "<strong>Line to line</strong> is always a <strong>third</strong>, as in a triad."
    }),
    space: text({
      "de": "<strong>Raum zu Raum</strong> ist ebenfalls immer eine <strong>Terz</strong>.",
      "en": "<strong>Space to space</strong> is always a <strong>third</strong> too."
    }),
    step: text({
      "de": "<strong>Linie zu Raum</strong> ist eine <strong>Sekunde</strong>, der direkte Nachbar.",
      "en": "<strong>Line to space</strong> is a <strong>second</strong>, the direct neighbor."
    })
  },
  sec5Tag: text({
    "de": "5. Vorzeichen &amp; Schreibweise",
    "en": "5. Accidentals &amp; Notation Systems",
    "fr": "5. Altérations &amp; Systèmes de noms",
    "es": "5. Alteraciones &amp; sistemas de nombres",
    "it": "5. Alterazioni &amp; sistemi di denominazione",
    "nl": "5. Voortekens &amp; notatiesystemen",
    "da": "5. Fortegn &amp; notationssystemer",
    "no": "5. Fortegn &amp; notasjonssystemer",
    "pl": "5. Znaki chromatyczne i systemy nazw",
    "tr": "5. Değiştiriciler &amp; adlandırma sistemleri",
    "uk": "5. Знаки альтерації та нотації",
    "ur": "5. عارضی علامتیں اور تحریری نظام",
    "ar": "5. علامات التحويل وأنظمة التسمية",
    "sv": "5. Förtecken &amp; skrivsätt",
    "el": "5. Αλλοιώσεις και συστήματα ονομάτων",
    "fi": "5. Etumerkit ja merkintätavat",
    "pt": "5. Acidentes &amp; sistemas de notação",
    "ja": "5. 臨時記号と音名の表記",
    "cs": "5. Posuvky a zápis",
    "ko": "5. 임시표와 음이름 표기",
    "hu": "5. Módosítójelek és írásmód"
  }),
  sec5Chip: text({
    "de": "♯ • ♭ • H vs. B",
    "en": "♯ • ♭ • B vs. H",
    "fr": "♯ • ♭ • B vs H",
    "es": "♯ • ♭ • B vs H",
    "it": "♯ • ♭ • B vs H",
    "nl": "♯ • ♭ • B vs. H",
    "da": "♯ • ♭ • H vs. B",
    "no": "♯ • ♭ • H vs. B",
    "pl": "♯ • ♭ • H vs B",
    "tr": "♯ • ♭ • B vs H",
    "uk": "♯ • ♭ • B vs H",
    "ur": "♯ • ♭ • B vs H",
    "ar": "♯ • ♭ • B مقابل H",
    "sv": "♯ • ♭ • B eller H",
    "el": "♯ • ♭ • B και H",
    "fi": "♯ • ♭ • H ja B",
    "pt": "♯ • ♭ • B ou H",
    "ja": "♯ • ♭ • BとH",
    "cs": "♯ • ♭ • H vs. B",
    "ko": "♯ • ♭ • B와 H",
    "hu": "♯ • ♭ • H és B"
  }),
  sec5Title: text({
    "de": "Schwarze Tasten, Enharmonik &amp; die deutsche H/B-Falle",
    "en": "Black Keys, Enharmonics &amp; International vs. German Spelling",
    "fr": "Touches noires, enharmonie &amp; particularité allemande",
    "es": "Teclas negras, enarmonía &amp; la particularidad alemana",
    "it": "Tasti neri, enarmonia &amp; la particolarità tedesca",
    "nl": "Zwarte toetsen, enharmoniek &amp; internationale vs. Duitse spelling",
    "da": "Sorte tangenter, enharmonik &amp; nordisk vs. international skrivemåde",
    "no": "Svarte tangenter, enharmonikk &amp; nordisk vs. internasjonal skrivemåte",
    "pl": "Czarne klawisze, enharmonia i tradycyjna notacja H / B",
    "tr": "Siyah tuşlar, anarmoni &amp; Almanca farkı",
    "uk": "Чорні клавіші, енгармонізм і німецька система H / B",
    "ur": "کالی کنجیاں، این ہارمونکس اور عالمی بمقابلہ جرمن نظام",
    "ar": "المفاتيح السوداء، الترادف الإنهارموني، والفارق الألماني",
    "sv": "Svarta tangenter, enharmonik &amp; B/H-fällan",
    "el": "Μαύρα πλήκτρα, εναρμόνιες νότες, διεθνή και γερμανικά ονόματα",
    "fi": "Mustat koskettimet, enharmonia sekä suomalaiset ja kansainväliset nimet",
    "pt": "Teclas pretas, enarmonia &amp; escrita internacional ou alemã",
    "ja": "黒鍵、異名同音、国際式とドイツ式の表記",
    "cs": "Černé klávesy, enharmonika a past H/B",
    "ko": "검은건반, 딴이름한소리, 국제식과 독일식 표기",
    "hu": "Fekete billentyűk, enharmónia és a H/B csapdája"
  }),
  sec5Lead: text({
    "de": "Vorzeichen verschieben einen Stammton um genau <strong>einen Halbton</strong>, am Klavier also um eine Taste.",
    "en": "Accidentals move a natural note by exactly <strong>one semitone</strong>, which is one key on the piano."
  }),
  sec5Captions: {
    sharp: text({
      "de": "<strong>Kreuz (♯) erhöht:</strong> Aus {from} wird {to}, eine Taste nach rechts.",
      "en": "<strong>A sharp (♯) raises:</strong> {from} becomes {to}, one key to the right."
    }),
    flat: text({
      "de": "<strong>Be (♭) erniedrigt:</strong> Aus {from} wird {to}, eine Taste nach links.",
      "en": "<strong>A flat (♭) lowers:</strong> {from} becomes {to}, one key to the left."
    }),
    both: text({
      "de": "<strong>Enharmonische Verwechslung:</strong> {from} und {to} teilen sich dieselbe schwarze Taste. In den Noten stehen sie auf verschiedenen Stufen, je nach Tonart.",
      "en": "<strong>Enharmonic equivalents:</strong> {from} and {to} share the same black key. On paper they sit on different steps, depending on the key."
    })
  },
  sec5NamesTitle: text({
    "de": "H oder B?",
    "en": "B or H?"
  }),
  sec5NamesText: text({
    "de": "Auf Deutsch heißen diese beiden Tasten anders als in den meisten Ländern. Umschalten kannst du das jederzeit in den <em>App-Einstellungen</em>.",
    "en": "In German, these two keys have different names than in most countries. You can switch anytime in the <em>App Settings</em>."
  }),
  sec5NamesLangs: [
    text({
      "de": "Deutsch",
      "en": "German"
    }),
    text({
      "de": "International",
      "en": "International"
    }),
    text({
      "de": "Französisch, Italienisch, Spanisch",
      "en": "French, Italian, Spanish"
    })
  ],
  sec5NamesWhite: text({
    "de": "Weiße Taste unter C",
    "en": "White key below C"
  }),
  sec5NamesBlack: text({
    "de": "Schwarze Taste links davon",
    "en": "Black key to its left"
  }),
  sec6Tag: text({
    "de": "6. Tonarten &amp; Generalvorzeichen",
    "en": "6. Key Signatures &amp; Sight-Reading",
    "fr": "6. Armures &amp; Lecture à vue",
    "es": "6. Armaduras &amp; lectura a primera vista",
    "it": "6. Armature di chiave &amp; lettura a prima vista",
    "nl": "6. Vaste voortekens &amp; van blad lezen",
    "da": "6. Faste fortegn &amp; bladlæsning",
    "no": "6. Faste fortegn &amp; bladlesing",
    "pl": "6. Tonacje i znaki przykluczowe",
    "tr": "6. Donanımlar &amp; deşifre okuma",
    "uk": "6. Тональності та ключові знаки",
    "ur": "6. کلیدیں اور کی سگنیچرز (Key Signatures)",
    "ar": "6. دليل المقام والقراءة الفورية",
    "sv": "6. Tonarter &amp; fasta förtecken",
    "el": "6. Οπλισμός και πρώτη ανάγνωση",
    "fi": "6. Etumerkinnät ja nuotinluku",
    "pt": "6. Armaduras &amp; leitura à primeira vista",
    "ja": "6. 調号と初見読譜",
    "cs": "6. Tóniny a předznamenání",
    "ko": "6. 조표와 초견",
    "hu": "6. Hangnemek és előjegyzés"
  }),
  sec6Chip: text({
    "de": "Blattspiel mit ♮",
    "en": "Global ♯/♭ + ♮",
    "fr": "Armure ♯/♭ + ♮",
    "es": "Armadura ♯/♭ + ♮",
    "it": "Armatura ♯/♭ + ♮",
    "nl": "Vaste ♯/♭ + ♮",
    "da": "Faste ♯/♭ + ♮",
    "no": "Faste ♯/♭ + ♮",
    "pl": "Czytanie a vista z ♮",
    "tr": "Donanım ♯/♭ + ♮",
    "uk": "Читання з ♮",
    "ur": "عالمی ♯/♭ + ♮",
    "ar": "دليل ♯/♭ + ♮",
    "sv": "Notläsning med ♮",
    "el": "Σταθερά ♯/♭ + ♮",
    "fi": "Yhteiset ♯/♭ + ♮",
    "pt": "♯/♭ gerais + ♮",
    "ja": "全体の♯/♭＋♮",
    "cs": "Zpěv a hra z listu s ♮",
    "ko": "전체의 ♯/♭ + ♮",
    "hu": "Lapról olvasás ♮ jellel"
  }),
  sec6Title: text({
    "de": "Wenn Vorzeichen für das ganze Stück gelten",
    "en": "When Accidentals Rule the Whole Staff",
    "fr": "Quand les altérations s’appliquent à toute la portée",
    "es": "Cuando las alteraciones se aplican a todo el pentagrama",
    "it": "Quando le alterazioni valgono per l’intero pentagramma",
    "nl": "Wanneer voortekens de hele notenbalk bepalen",
    "da": "Når fortegn styrer hele nodesystemet",
    "no": "Når fortegn styrer hele notesystemet",
    "pl": "Gdy znaki przy kluczu obowiązują w całej pięciolinii",
    "tr": "Değiştiriciler tüm dizek boyunca geçerli olduğunda",
    "uk": "Коли знаки альтерації діють на весь нотний стан",
    "ur": "جب علامتیں پورے اسٹاف پر لاگو ہوں",
    "ar": "عندما تسري علامات التحويل على المدرج بأكمله",
    "sv": "När förtecken gäller för hela stycket",
    "el": "Όταν οι αλλοιώσεις ισχύουν σε όλο το πεντάγραμμο",
    "fi": "Kun etumerkit koskevat koko viivastoa",
    "pt": "Quando os acidentes valem para a pauta inteira",
    "ja": "記号が五線全体に効くとき",
    "cs": "Když posuvky platí pro celou skladbu",
    "ko": "기호가 오선 전체에 적용될 때",
    "hu": "Ha a módosítójelek az egész darabra érvényesek"
  }),
  sec6Lead: text({
    "de": "Die festen Vorzeichen einer Tonart stehen nur einmal, direkt <strong>neben dem Notenschlüssel</strong>. Sie gelten für diesen Ton in <strong>allen Oktaven</strong>, bis ein Auflösungszeichen (<code>♮</code>) sie aufhebt.",
    "en": "The fixed accidentals of a key are written only once, right <strong>next to the clef</strong>. They apply to that note in <strong>every octave</strong> until a natural sign (<code>♮</code>) cancels them."
  }),
  sec6Captions: {
    D: text({
      "de": "<strong>D-Dur (2♯):</strong> Jedes F wird zu Fis, jedes C zu Cis. Erst das <code>♮</code> vor der letzten Note macht das F wieder weiß.<br>Reihenfolge der Kreuze: Fis, Cis, Gis, Dis, Ais, Eis.",
      "en": "<strong>D major (2♯):</strong> every F becomes F♯, every C becomes C♯. Only the <code>♮</code> before the last note makes the F white again.<br>Order of sharps: F♯, C♯, G♯, D♯, A♯, E♯."
    }),
    Eb: text({
      "de": "<strong>Es-Dur (3♭):</strong> Jedes H wird zu B, jedes E zu Es, jedes A zu As. Das <code>♮</code> vor der letzten Note löst auf: a statt as.<br>Reihenfolge der Be: B, Es, As, Des, Ges, Ces.",
      "en": "<strong>E♭ major (3♭):</strong> every B becomes B♭, every E becomes E♭, every A becomes A♭. The <code>♮</code> before the last note cancels it: A instead of A♭.<br>Order of flats: B♭, E♭, A♭, D♭, G♭, C♭."
    })
  }
});
